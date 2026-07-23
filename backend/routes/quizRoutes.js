const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/authMiddleware');
const { getQuiz, submitQuiz } = require('../controllers/quizController');

router.get('/', verifyToken, getQuiz);
router.post('/submit', verifyToken, submitQuiz);

module.exports = router;