const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema({
  volunteerName: { type: String, required: true },
  location:      { type: String, required: true },
  date:          { type: String, required: true },
  time:          { type: String, required: true },
  status:        { type: String, enum: ['Pending', 'Completed', 'Missed'], default: 'Pending' },
  notes:         { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Schedule', scheduleSchema);
