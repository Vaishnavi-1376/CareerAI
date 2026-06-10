const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const Profile = require('../models/Profile');
const multer = require('multer');
const fs = require('fs');

// ensure avatar upload dir
if (!fs.existsSync('uploads/avatars')) fs.mkdirSync('uploads/avatars', { recursive: true });

const avatarStorage = multer.diskStorage({
    destination: function (req, file, cb) { cb(null, 'uploads/avatars'); },
    filename: function (req, file, cb) { cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '-')); }
});
const avatarUpload = multer({ storage: avatarStorage });

router.get('/', authMiddleware, async (req, res) => {
    try {
        let profile = await Profile.findOne({ userId: req.user.id });
        if (!profile) {
            return res.json({
                name: '', avatarUrl: '', branch: '', gradYear: '', careerGoal: '',
                cgpa: '', tenth: '', twelfth: '', backlogs: '',
                skills: [], certifications: [], projects: [], experience: [], codingProfiles: {}
            });
        }
        res.json(profile);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/', authMiddleware, async (req, res) => {
    try {
        const {
            name, avatarUrl, branch, gradYear, careerGoal,
            cgpa, tenth, twelfth, backlogs,
            skills, certifications, projects, experience, codingProfiles
        } = req.body;

        // Basic validation
        if (cgpa && isNaN(parseFloat(cgpa))) return res.status(400).json({ error: 'Invalid cgpa' });
        if (gradYear && (typeof gradYear !== 'string' || gradYear.length > 6)) return res.status(400).json({ error: 'Invalid gradYear' });
        if (skills && !Array.isArray(skills)) return res.status(400).json({ error: 'Skills must be an array' });

        let profile = await Profile.findOne({ userId: req.user.id });

        if (profile) {
            profile.name = name || profile.name;
            profile.avatarUrl = avatarUrl || profile.avatarUrl;
            profile.branch = branch || profile.branch;
            profile.gradYear = gradYear || profile.gradYear;
            profile.careerGoal = careerGoal || profile.careerGoal;
            profile.cgpa = cgpa || profile.cgpa;
            profile.tenth = tenth || profile.tenth;
            profile.twelfth = twelfth || profile.twelfth;
            profile.backlogs = backlogs || profile.backlogs;
            profile.skills = Array.isArray(skills) ? skills : (profile.skills || []);
            profile.certifications = Array.isArray(certifications) ? certifications : (profile.certifications || []);
            profile.projects = Array.isArray(projects) ? projects : (profile.projects || []);
            profile.experience = Array.isArray(experience) ? experience : (profile.experience || []);
            profile.codingProfiles = codingProfiles || profile.codingProfiles || {};
            await profile.save();
            return res.json(profile);
        }

        profile = new Profile({
            userId: req.user.id,
            name, avatarUrl, branch, gradYear, careerGoal,
            cgpa, tenth, twelfth, backlogs,
            skills: Array.isArray(skills) ? skills : [],
            certifications: Array.isArray(certifications) ? certifications : [],
            projects: Array.isArray(projects) ? projects : [],
            experience: Array.isArray(experience) ? experience : [],
            codingProfiles: codingProfiles || {}
        });
        await profile.save();
        res.json(profile);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;

// Avatar upload endpoint
router.post('/avatar', authMiddleware, avatarUpload.single('avatar'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
        const profile = await Profile.findOne({ userId: req.user.id });
        const relativePath = `/uploads/avatars/${req.file.filename}`;
        if (profile) {
            profile.avatarUrl = relativePath;
            await profile.save();
            return res.json({ avatarUrl: relativePath });
        }
        const newProfile = new Profile({ userId: req.user.id, avatarUrl: relativePath });
        await newProfile.save();
        res.json({ avatarUrl: relativePath });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});