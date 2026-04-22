const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const { getUser, updateUser } = require('../controllers/userController');

// GET user profile
router.get('/me', authMiddleware, getUser);

// UPDATE user profile
router.put('/update', authMiddleware, updateUser);

module.exports = router;