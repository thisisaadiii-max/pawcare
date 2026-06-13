const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  location:     { type: String, required: true },
  numberOfDogs: { type: Number, required: true },
  condition:    { type: String, enum: ['Hungry', 'Injured', 'Healthy'], default: 'Hungry' },
  description:  { type: String },
  imageUrl:     { type: String }   // for future file upload support
}, { timestamps: true });

module.exports = mongoose.model('Report', reportSchema);
