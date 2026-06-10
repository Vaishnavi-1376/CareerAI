const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected Successfully!'))
    .catch((err) => console.log('Database connection error:', err));

// Routes
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

const profileRoutes = require('./routes/profile');
app.use('/api/profile', profileRoutes);

const resumeRoutes = require('./routes/resume');
app.use('/api/resume', resumeRoutes);

// New Modules ready for integration
const predictRoutes = require('./routes/predict');
app.use('/api/predict', predictRoutes);

const skillGapRoutes = require('./routes/skillgap');
app.use('/api/skill-gap', skillGapRoutes);

const recommendRoutes = require('./routes/recommend');
app.use('/api/recommend', recommendRoutes);

// Base Route
app.get('/', (req, res) => {
    res.send('AI Placement Platform Backend is running!');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});