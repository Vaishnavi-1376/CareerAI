const express = require('express');
const router = express.Router();
const multer = require('multer');
const fs = require('fs');
const pdfParse = require('pdf-parse');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const authMiddleware = require('../middleware/authMiddleware');
const ResumeAnalysis = require('../models/ResumeAnalysis');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

if (!fs.existsSync('uploads')) {
    fs.mkdirSync('uploads');
}

const upload = multer({ dest: 'uploads/' });

router.post('/upload', authMiddleware, upload.single('resume'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

        const targetRole = req.body.role || 'Software Engineer';
        const dataBuffer = fs.readFileSync(req.file.path);

        let text = "";
        try {
            const data = await pdfParse(dataBuffer);
            text = data.text;
        } catch (err) {
            text = dataBuffer.toString('utf8');
        }

        const prompt = `You are an expert tech recruiter. Analyze this resume text for a ${targetRole} role.
        1. Calculate a resume score (0-100).
        2. Identify 3-5 missing technical skills for this role.
        Return ONLY a valid JSON object exactly like this:
        {"resumeScore": 85, "missingSkills": ["Skill 1", "Skill 2"]}
        Resume Text: ${text}`;

        let aiResponse = "";
        try {
            const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });
            const result = await model.generateContent(prompt);
            aiResponse = result.response.text();
        } catch (err1) {
            try {
                const fallbackModel = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
                const result = await fallbackModel.generateContent(prompt);
                aiResponse = result.response.text();
            } catch (err2) {
                const finalFallback = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
                const result = await finalFallback.generateContent(prompt);
                aiResponse = result.response.text();
            }
        }

        const cleanJson = aiResponse.replace(/```json/gi, '').replace(/```/g, '').trim();
        let parsedAI = null;
        try {
            parsedAI = JSON.parse(cleanJson);
        } catch (parseErr) {
            return res.status(500).json({ error: 'Failed to parse AI JSON response', details: parseErr.message });
        }

        // derive a simple skillsCount from text (unique tokens longer than 2 chars)
        const tokens = text.split(/[^A-Za-z0-9+#\-]+/).map(t => t.trim()).filter(t => t && t.length > 2);
        const uniqueTokens = Array.from(new Set(tokens.map(t => t.toLowerCase())));
        const skillsCount = Math.min(uniqueTokens.length, 200);

        // Persist analysis
        try {
            const existing = await ResumeAnalysis.findOne({ userId: req.user.id });
            if (existing) {
                existing.resumeScore = parsedAI.resumeScore || existing.resumeScore;
                existing.missingSkills = parsedAI.missingSkills || existing.missingSkills;
                existing.skillsCount = skillsCount;
                await existing.save();
            } else {
                const newAnalysis = new ResumeAnalysis({
                    userId: req.user.id,
                    resumeScore: parsedAI.resumeScore || 0,
                    missingSkills: parsedAI.missingSkills || [],
                    skillsCount
                });
                await newAnalysis.save();
            }
        } catch (dbErr) {
            console.error('Failed to save ResumeAnalysis:', dbErr.message);
        }

        res.json({ message: 'Resume analyzed successfully', analysis: parsedAI });

    } catch (err) {
        res.status(500).json({ error: "AI Processing failed: " + err.message });
    }
});

// Get saved resume analysis for authenticated user
router.get('/analysis', authMiddleware, async (req, res) => {
    try {
        const analysis = await ResumeAnalysis.findOne({ userId: req.user.id });
        if (!analysis) return res.status(404).json({ message: 'No resume analysis found' });
        res.json(analysis);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;