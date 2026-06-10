const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const Profile = require('../models/Profile');

// Simple company recommendations by level
const COMPANIES = {
    beginner: ['TCS', 'Infosys', 'Wipro', 'Accenture'],
    intermediate: ['Capgemini', 'Cognizant', 'Oracle', 'Dell'],
    advanced: ['Amazon', 'Microsoft', 'Google', 'Meta']
};

const ROADMAP_TEMPLATES = {
    basic: ['Learn DSA basics', 'Practice 50 problems', 'Build 2 projects'],
    intermediate: ['Master React and Node', 'System design basics', 'Contribute to open source'],
    advanced: ['Advanced system design', 'Optimize algorithms', 'Prepare for FAANG interviews']
};

router.post('/', authMiddleware, async (req, res) => {
    try {
        const profile = await Profile.findOne({ userId: req.user.id });
        const cgpa = parseFloat(profile?.cgpa) || 0;
        const skillCount = (profile?.skills || []).length;

        let tier = 'beginner';
        if (cgpa >= 8.0 && skillCount >= 5) tier = 'advanced';
        else if (cgpa >= 7.0 && skillCount >= 3) tier = 'intermediate';

        const recommendedCompanies = COMPANIES[tier];
        const learningRoadmap = tier === 'beginner' ? ROADMAP_TEMPLATES.basic : (tier === 'intermediate' ? ROADMAP_TEMPLATES.intermediate : ROADMAP_TEMPLATES.advanced);

        res.json({ recommendedCompanies, learningRoadmap, tier });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
