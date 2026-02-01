const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    completedExperiments: [{
        id: String,
        name: String,
        completedAt: { type: Date, default: Date.now },
        rank: String // e.g., 'A', 'B', 'S'
    }],
    badges: [{
        id: String,
        name: String,
        icon: String,
        earnedAt: { type: Date, default: Date.now }
    }],
    totalScore: { type: Number, default: 0 },
    stats: {
        physics: { type: Number, default: 0 },
        chemistry: { type: Number, default: 0 },
        biology: { type: Number, default: 0 }
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
