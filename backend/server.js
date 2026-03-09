require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const User = require('./models/User');
const Biodata = require('./models/Biodata');

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/shaadibio';

// Connect to MongoDB
mongoose.connect(MONGO_URI)
    .then(() => console.log('MongoDB Connected to ' + MONGO_URI))
    .catch(err => console.error('MongoDB Connection Error:', err));

// ========================
// Auth Routes (Prototype)
// ========================

// Auto-register or mock login
app.post('/api/auth/register', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        let user = await User.findOne({ email });
        if (!user) {
            user = new User({ name, email, password });
            await user.save();
        }
        res.status(200).json({ message: 'User registered successfully', userId: user._id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email, password });
        if (!user) return res.status(401).json({ error: 'Invalid credentials' });

        // In a real app we'd use JWT here
        res.status(200).json({ message: 'Login successful', userId: user._id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ========================
// Biodata Routes
// ========================

app.get('/api/biodata/:userId', async (req, res) => {
    try {
        const biodata = await Biodata.findOne({ userId: req.params.userId });
        if (!biodata) return res.status(404).json({ error: 'Biodata not found' });
        res.status(200).json(biodata);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/biodata/:userId', async (req, res) => {
    try {
        const updateData = { ...req.body, userId: req.params.userId, updatedAt: Date.now() };

        // Upsert the biodata for the user
        const biodata = await Biodata.findOneAndUpdate(
            { userId: req.params.userId },
            { $set: updateData },
            { new: true, upsert: true }
        );

        res.status(200).json({ message: 'Biodata saved successfully', data: biodata });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
