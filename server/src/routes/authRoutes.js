const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const { register, login } = require('../validators/authValidators');

router.post('/register', register, authController.register);
router.post('/login', login, authController.login);
router.get('/me', authMiddleware, authController.me);

module.exports = router;
