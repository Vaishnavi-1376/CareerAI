const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const Profile = require('../models/Profile');

router.post('/', authMiddleware, async (req, res) => {
    try {
        const profile = await Profile.findOne({ userId: req.user.id });
        if (!profile) return res.status(404).json({ error: "Profile not found" });

        const mlUrl = process.env.ML_API_URL || 'http://localhost:5001/predict';
        const ResumeAnalysis = require('../models/ResumeAnalysis');
        const resume = await ResumeAnalysis.findOne({ userId: req.user.id });

        const payload = {
            cgpa: parseFloat(profile.cgpa) || 0,
            skills: profile.skills || [],
            projects: profile.projects || [],
            internships: profile.internships || [],
            resume_score: resume ? resume.resumeScore : 0,
            skills_count: resume ? (resume.skillsCount || (profile.skills || []).length) : (profile.skills || []).length
        };

        // Try ML API first
        try {
            const resp = await fetch(mlUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (resp.ok) {
                const data = await resp.json();
                return res.json(data);
            }
        } catch (mlErr) {
            console.error('ML API call failed:', mlErr && mlErr.message ? mlErr.message : mlErr);
            // continue to heuristic fallback
        }

        // Heuristic fallback
        const skillCount = profile.skills.length;
        const projectCount = profile.projects.length;
        const cgpaScore = parseFloat(profile.cgpa) * 8 || 0;
        const rawScore = cgpaScore + (skillCount * 2) + (projectCount * 5);
        const placementProbability = Math.min(Math.round(rawScore), 99);

        let status = "Low";
        if (placementProbability > 75) status = "High";
        else if (placementProbability > 50) status = "Medium";

        res.json({ placementProbability, status });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;