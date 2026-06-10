const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const Profile = require('../models/Profile');

// Simple required skills per role — extendable
const ROLE_SKILLS = {
    'Software Engineer': ['Data Structures', 'Algorithms', 'React', 'Node.js', 'SQL'],
    'AI/ML Engineer': ['Python', 'Machine Learning', 'TensorFlow', 'Pandas', 'NumPy'],
    'Data Scientist': ['Python', 'Statistics', 'Pandas', 'SQL', 'Machine Learning'],
    'Frontend Developer': ['HTML', 'CSS', 'JavaScript', 'React', 'Redux']
};

router.post('/', authMiddleware, async (req, res) => {
    try {
        const role = req.body.role || 'Software Engineer';
        const profile = await Profile.findOne({ userId: req.user.id });
        const userSkills = (profile && profile.skills) ? profile.skills.map(s => s.toLowerCase()) : [];

        const required = ROLE_SKILLS[role] || ROLE_SKILLS['Software Engineer'];
        const missing = required.filter(r => !userSkills.includes(r.toLowerCase()));

        res.json({ role, missingSkills: missing, requiredSkills: required });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
