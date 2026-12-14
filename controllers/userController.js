const User = require('../models/User');

async function getUsers(req, res) {
  const users = await User.find().sort({ createdAt: -1 });
  res.json({ count: users.length, users });
}

async function getUserById(req, res) {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.json(user);
}

async function updateUser(req, res) {
  if (req.user._id.toString() !== req.params.id) {
    return res.status(403).json({ message: 'You can only update your own account' });
  }

  const { name, phone, city } = req.body;
  const updates = {};
  if (name) updates.name = name;
  if (phone) updates.phone = phone;
  if (city) updates.city = city;

  const user = await User.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.json({ message: 'User updated successfully', user });
}

async function deleteUser(req, res) {
  if (req.user._id.toString() !== req.params.id) {
    return res.status(403).json({ message: 'You can only delete your own account' });
  }

  const user = await User.findByIdAndDelete(req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.json({ message: 'User deleted successfully' });
}

module.exports = { getUsers, getUserById, updateUser, deleteUser };