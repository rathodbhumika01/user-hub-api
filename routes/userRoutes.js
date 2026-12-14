const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { validate, idRule, updateRules } = require('../middleware/validators');
const { asyncHandler } = require('../middleware/errorHandler');
const {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require('../controllers/userController');

const router = express.Router();

router.use(protect);

router.get('/', asyncHandler(getUsers));
router.get('/:id', idRule, validate, asyncHandler(getUserById));
router.put('/:id', updateRules, validate, asyncHandler(updateUser));
router.delete('/:id', idRule, validate, asyncHandler(deleteUser));

module.exports = router;