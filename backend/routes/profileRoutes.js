const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const {
  getProfile,
  updateProfile,
  uploadResume,
  addCertificate,
  addPortfolioItem
} = require('../controllers/profileController');

router.get('/', verifyToken, getProfile);
router.put('/', verifyToken, updateProfile);
router.post('/resume', verifyToken, upload.single('resume'), uploadResume);
router.post('/certificate', verifyToken, upload.single('certificate'), addCertificate);
router.post('/portfolio', verifyToken, addPortfolioItem);

module.exports = router;