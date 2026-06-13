const express = require('express');
const router = express.Router();
const Schedule = require('../models/Schedule');

// POST /api/schedule — create a new feeding slot
router.post('/', async (req, res) => {
  try {
    const { volunteerName, location, date, time, notes } = req.body;

    if (!volunteerName || !location || !date || !time) {
      return res.status(400).json({ success: false, message: 'Name, location, date and time are required.' });
    }

    const slot = new Schedule({ volunteerName, location, date, time, notes });
    await slot.save();

    res.status(201).json({ success: true, message: 'Feeding slot created successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
});

// GET /api/schedule — fetch all feeding slots
router.get('/', async (req, res) => {
  try {
    const slots = await Schedule.find().sort({ date: 1, time: 1 });
    res.json({ success: true, data: slots });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// PUT /api/schedule/:id — update status (Completed / Missed)
router.put('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const slot = await Schedule.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json({ success: true, data: slot });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;
