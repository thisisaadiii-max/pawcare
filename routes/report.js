const express = require('express');
const router = express.Router();
const Report = require('../models/Report');

// POST /api/report - Submit a dog report
router.post('/', async (req, res) => {
  try {
    const { location, numberOfDogs, condition, description } = req.body;

    if (!location || !numberOfDogs) {
      return res.status(400).json({ success: false, message: 'Location and number of dogs are required.' });
    }

    const report = new Report({ location, numberOfDogs, condition, description });
    await report.save();

    res.status(201).json({ success: true, message: 'Dog report submitted successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
});

// GET /api/report - Get all reports (admin use)
router.get('/', async (req, res) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 });
    res.json({ success: true, data: reports });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;
