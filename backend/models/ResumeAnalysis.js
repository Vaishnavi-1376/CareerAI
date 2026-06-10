const mongoose = require('mongoose');

const ResumeAnalysisSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    resumeScore: {
        type: Number,
        default: 0
    },
    skillsCount: {
        type: Number,
        default: 0
    },
    missingSkills: {
        type: [String],
        default: []
    }
});

module.exports = mongoose.model('ResumeAnalysis', ResumeAnalysisSchema);