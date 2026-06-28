const VetClinic = require('../models/VetClinic');

// @desc    Get all vet clinics (read-only for users), optional location filter
// @route   GET /api/vets
const getAllVetClinics = async (req, res) => {
  try {
    const { type, location } = req.query;
    const filter = { isActive: true };
    if (type && ['vet_clinic', 'pet_store'].includes(type)) filter.type = type;
    if (location && location !== 'all') filter.location = { $regex: location, $options: 'i' };
    const clinics = await VetClinic.find(filter).sort({ name: 1 });
    res.status(200).json({ success: true, count: clinics.length, data: clinics });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

// @desc    Get single vet clinic
// @route   GET /api/vets/:id
const getVetClinicById = async (req, res) => {
  try {
    const clinic = await VetClinic.findById(req.params.id);
    if (!clinic || !clinic.isActive)
      return res.status(404).json({ success: false, message: 'Vet clinic not found' });
    res.status(200).json({ success: true, data: clinic });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

// @desc    Create vet clinic (admin / seed only)
// @route   POST /api/vets
const createVetClinic = async (req, res) => {
  try {
    const { name, address, contact, description, type, timings, location } = req.body;
    if (!name || !address || !contact)
      return res.status(400).json({ success: false, message: 'Name, address, and contact are required' });
    const clinic = await VetClinic.create({ name, address, contact, description, type, timings, location });
    res.status(201).json({ success: true, message: 'Vet clinic added successfully', data: clinic });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

module.exports = { getAllVetClinics, getVetClinicById, createVetClinic };
