const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const User = require('./models/User');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/science_lab";
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

console.log("------------------------------------------");
console.log("INITIALIZING LAB SERVER...");
console.log("PORT:", PORT);

if (process.env.MONGO_URI) {
    console.log("✅ MONGO_URI DETECTED (Length:", process.env.MONGO_URI.length, ")");
    if (process.env.MONGO_URI.startsWith('mongodb+srv')) {
        console.log("📡 TARGET: MONGODB ATLAS CLOUD");
    } else {
        console.log("🏠 TARGET: LOCAL MONGODB");
    }
} else {
    console.log("❌ NO MONGO_URI IN ENV - FALLING BACK TO LOCALHOST");
}
console.log("------------------------------------------");

// Database Connection
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('🚀 SUCCESS: Connected to MongoDB'))
    .catch(err => {
        console.error('💥 ERROR: Database Connection Failed');
        console.error('DETAILED MSG:', err.message);
    });

// Auth Routes
app.post('/api/auth/signup', async (req, res) => {
    try {
        const { username, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ username, password: hashedPassword });
        await user.save();
        const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1d' });
        res.status(201).json({ token, user: { username, _id: user._id } });
    } catch (err) {
        res.status(400).json({ error: 'Signup failed. User might already exist.' });
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1d' });
        res.json({
            token, user: {
                username: user.username,
                _id: user._id,
                completedExperiments: user.completedExperiments,
                badges: user.badges
            }
        });
    } catch (err) {
        res.status(500).json({ error: 'Login failed' });
    }
});

// Progress Routes
app.post('/api/user/progress', async (req, res) => {
    try {
        const { userId, experimentId, experimentName, rank, badge } = req.body;
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ error: 'User not found' });

        // Derive subject from experimentId prefix
        let subject = 'physics';
        if (experimentId.startsWith('chem-')) subject = 'chemistry';
        if (experimentId.startsWith('bio-')) subject = 'biology';

        // Add experiment if not already there
        if (!user.completedExperiments.some(ex => ex.id === experimentId)) {
            user.completedExperiments.push({ id: experimentId, name: experimentName, rank });

            // Increment stats for the subject (50% per experiment since there are 2 per subject)
            if (user.stats && user.stats[subject] !== undefined) {
                user.stats[subject] = Math.min(100, (user.stats[subject] || 0) + 50);
            }
        }

        // Add badge if provided and not already there
        if (badge && !user.badges.some(b => b.id === badge.id)) {
            user.badges.push(badge);
        }

        await user.save();
        res.json({ success: true, user });
    } catch (err) {
        console.error("Progress save error:", err);
        res.status(500).json({ error: 'Failed to update progress' });
    }
});

app.get('/api/user/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ error: 'User not found' });
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: 'Fetch failed' });
    }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
