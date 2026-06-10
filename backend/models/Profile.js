const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    name: { type: String, default: '' },
    avatarUrl: { type: String, default: '' },
    branch: { type: String, default: '' },
    gradYear: { type: String, default: '' },
    careerGoal: { type: String, default: '' },
    cgpa: { type: String, default: '' },
    tenth: { type: String, default: '' },
    twelfth: { type: String, default: '' },
    backlogs: { type: String, default: '' },
    skills: { type: [String], default: [] },
    certifications: { type: [{ title: String, issuer: String }], default: [] },
    projects: { type: [{ title: String, domain: String, stack: String, desc: String }], default: [] },
    experience: { type: [String], default: [] },
    codingProfiles: { type: Object, default: {} }
});

module.exports = mongoose.model('Profile', ProfileSchema);