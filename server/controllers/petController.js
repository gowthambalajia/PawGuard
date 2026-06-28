const Pet = require('../models/Pet');

// @desc    Get all active vendor pet listings (with optional location filter)
// @route   GET /api/pets
const getAllPets = async (req, res) => {
  try {
    const { location } = req.query;
    const filter = { isActive: true };
    if (location && location !== 'all') {
      filter.location = { $regex: location, $options: 'i' };
    }
    const pets = await Pet.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: pets.length, data: pets });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

// @desc    Get single pet
// @route   GET /api/pets/:id
const getPetById = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet || !pet.isActive)
      return res.status(404).json({ success: false, message: 'Pet listing not found' });
    res.status(200).json({ success: true, data: pet });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

// @desc    Create vendor pet listing (requires login)
// @route   POST /api/pets
const createPet = async (req, res) => {
  try {
    const { petType, shopName, licenseNumber, contactNumber, address, location, description } = req.body;
    if (!petType || !shopName || !licenseNumber || !contactNumber || !address || !location) {
      return res.status(400).json({ success: false, message: 'All required fields must be filled.' });
    }
    const petData = { petType, shopName, licenseNumber, contactNumber, address, location, description };
    if (req.file) {
      petData.image = `/uploads/${req.file.filename}`;
    }
    const pet = await Pet.create(petData);
    res.status(201).json({ success: true, message: 'Pet listing created successfully', data: pet });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

// @desc    Soft-delete pet
// @route   DELETE /api/pets/:id
const deletePet = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet) return res.status(404).json({ success: false, message: 'Pet listing not found' });
    pet.isActive = false;
    await pet.save();
    res.status(200).json({ success: true, message: 'Pet listing removed' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

module.exports = { getAllPets, getPetById, createPet, deletePet };
