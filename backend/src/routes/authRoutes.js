const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticateUser } = require('../middlewares/authMiddleware');

// Public routes
router.post('/signup', authController.signUp);
router.post('/signin', authController.signIn);

// Protected routes
router.post('/signout', authenticateUser, authController.signOut);
router.get('/profile', authenticateUser, authController.getProfile);

module.exports = router;
