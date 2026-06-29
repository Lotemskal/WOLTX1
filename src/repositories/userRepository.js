const User = require('../models/userModel');

async function createUser(user) {
  return await user.save();
}

async function findUserById(id) {
  return await User.findById(id);
}

async function findUserByUsername(username) {
  return await User.findOne({ username });
}

module.exports = {
  createUser,
  findUserById,
  findUserByUsername
};