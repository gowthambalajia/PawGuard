const mongoose = require('mongoose');

const petSchema = new mongoose.Schema(
  {
    petType:       { type: String, required: true, trim: true },
    image:         { type: String, default: null },
    shopName:      { type: String, required: true, trim: true },
    licenseNumber: { type: String, required: true, trim: true },
    contactNumber: { type: String, required: true, trim: true },
    address:       { type: String, required: true, trim: true },
    location:      { type: String, required: true, trim: true },
    description:   { type: String, trim: true, default: '' },
    isActive:      { type: Boolean, default: true },
    lat:           { type: Number, default: null },  // ← NEW
    lng:           { type: Number, default: null },  // ← NEW
  },
  { timestamps: true }
);

module.exports = mongoose.model('Pet', petSchema);
