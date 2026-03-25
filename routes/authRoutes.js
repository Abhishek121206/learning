const express = require('express');
const router = express.Router();
const { register, login, getAllUsers } = require('../controllers/authController');

// POST /api/auth/register - Register new user
router.post('/register', register);

// POST /api/auth/login - Login user
router.post('/login', login);

// GET /api/auth/users - Get all users (for testing)
router.get('/users', getAllUsers);

module.exports = router;
