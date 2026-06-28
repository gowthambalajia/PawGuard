const mongoose = require('mongoose');

const boardingCenterSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true, trim: true },
    address:     { type: String, required: true, trim: true },
    contact:     { type: String, required: true, trim: true },
    description: { type: String, trim: true, default: '' },
    services:    { type: String, trim: true, default: '' },
    location:    { type: String, trim: true, default: 'Chennai' },
    type:        { type: String, enum: ['boarding', 'shelter', 'care_center'], default: 'boarding' },
    capacity:    { type: Number, default: 0 },
    isActive:    { type: Boolean, default: true },
    lat:         { type: Number, default: null },   // ← NEW
    lng:         { type: Number, default: null },   // ← NEW
  },
  { timestamps: true }
);

module.exports = mongoose.model('BoardingCenter', boardingCenterSchema);
