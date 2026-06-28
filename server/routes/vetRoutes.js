const express = require('express');
const router  = express.Router();
const { requireLogin } = require('../middleware/auth');
const { getAllVetClinics, getVetClinicById, createVetClinic } = require('../controllers/vetController');

router.get('/',    requireLogin, getAllVetClinics);
router.get('/:id', requireLogin, getVetClinicById);
router.post('/',   createVetClinic); // admin/seed only – no login required for seeding

module.exports = router;
