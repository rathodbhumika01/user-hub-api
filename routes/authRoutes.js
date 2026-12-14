const express = require('express');
const { register, login } = require('../controllers/authController');
const { validate, registerRules, loginRules } = require('../middleware/validators');
const { asyncHandler } = require('../middleware/errorHandler');

const router = express.Router();

router.post('/register', registerRules, validate, asyncHandler(register));
router.post('/login', loginRules, validate, asyncHandler(login));

module.exports = router;