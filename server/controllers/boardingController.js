const BoardingCenter = require('../models/BoardingCenter');

// @desc    Get all boarding centers (read-only for users), optional location filter
// @route   GET /api/boarding
const getAllBoardingCenters = async (req, res) => {
  try {
    const { type, location } = req.query;
    const filter = { isActive: true };
    if (type && ['boarding', 'shelter', 'care_center'].includes(type)) filter.type = type;
    if (location && location !== 'all') filter.location = { $regex: location, $options: 'i' };
    const centers = await BoardingCenter.find(filter).sort({ name: 1 });
    res.status(200).json({ success: true, count: centers.length, data: centers });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

// @desc    Get single boarding center
// @route   GET /api/boarding/:id
const getBoardingCenterById = async (req, res) => {
  try {
    const center = await BoardingCenter.findById(req.params.id);
    if (!center || !center.isActive)
      return res.status(404).json({ success: false, message: 'Boarding center not found' });
    res.status(200).json({ success: true, data: center });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

// @desc    Create boarding center (admin / seed only)
// @route   POST /api/boarding
const createBoardingCenter = async (req, res) => {
  try {
    const { name, address, contact, description, type, capacity, services, location } = req.body;
    if (!name || !address || !contact)
      return res.status(400).json({ success: false, message: 'Name, address, and contact are required' });
    const center = await BoardingCenter.create({ name, address, contact, description, type, capacity, services, location });
    res.status(201).json({ success: true, message: 'Boarding center added successfully', data: center });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

module.exports = { getAllBoardingCenters, getBoardingCenterById, createBoardingCenter };
