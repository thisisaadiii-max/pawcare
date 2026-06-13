const express = require('express');
const router = express.Router();
const Volunteer = require('../models/Volunteer');

// POST /api/volunteer - Register a new volunteer
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, location, availability, reason } = req.body;

    if (!name || !email || !phone || !location) {
      return res.status(400).json({ success: false, message: 'Please fill all required fields.' });
    }

    const volunteer = new Volunteer({ name, email, phone, location, availability, reason });
    await volunteer.save();

    res.status(201).json({ success: true, message: 'Volunteer registered successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
});

// GET /api/volunteer - Get all volunteers (admin use)
router.get('/', async (req, res) => {
  try {
    const volunteers = await Volunteer.find().sort({ createdAt: -1 });
    res.json({ success: true, data: volunteers });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;
