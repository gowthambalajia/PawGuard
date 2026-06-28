const mongoose = require('mongoose');

const vetClinicSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true, trim: true },
    address:     { type: String, required: true, trim: true },
    contact:     { type: String, required: true, trim: true },
    description: { type: String, trim: true, default: '' },
    location:    { type: String, trim: true, default: 'Chennai' },
    type:        { type: String, enum: ['vet_clinic', 'pet_store'], default: 'vet_clinic' },
    timings:     { type: String, default: 'Mon–Sat: 9AM–7PM' },
    isActive:    { type: Boolean, default: true },
    lat:         { type: Number, default: null },   // ← NEW
    lng:         { type: Number, default: null },   // ← NEW
  },
  { timestamps: true }
);

module.exports = mongoose.model('VetClinic', vetClinicSchema);
