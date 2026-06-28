const express = require('express');
const router  = express.Router();
const { requireLogin } = require('../middleware/auth');
const { getAllBoardingCenters, getBoardingCenterById, createBoardingCenter } = require('../controllers/boardingController');

router.get('/',    requireLogin, getAllBoardingCenters);
router.get('/:id', requireLogin, getBoardingCenterById);
router.post('/',   createBoardingCenter); // admin/seed only

module.exports = router;
