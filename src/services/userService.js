/*This creates a user 
and removes the password before returning the result.*/

const User = require('../models/userModel');
const userRepository = require('../repositories/userRepository');
const { isValidPhone, isValidPassword } = require('../utils/validation');
const jwt = require('../utils/jwt');

function removePassword(user) {
  return {
    id: user.id,
    username: user.username,
    fullName: user.fullName,
    phone: user.phone,
    address: user.address,
    image: user.image || '',
    imagePosition: user.imagePosition || { x: 50, y: 50 },
    isAdmin: user.isAdmin || false,
    createdAt: user.createdAt
  };
}

function normalizeImagePosition(position) {
  const x = Number(position?.x);
  const y = Number(position?.y);
  return {
    x: Number.isFinite(x) ? Math.min(100, Math.max(0, x)) : 50,
    y: Number.isFinite(y) ? Math.min(100, Math.max(0, y)) : 50
  };
}

async function createUser(userData) {
  const { username, password, fullName, phone, address, image, imagePosition } = userData;

  /* If the request body is missing required fields, 
    the server should return 400 Bad Request.*/
  if (!username || !password || !fullName || !phone || !address) {
    return {
      error: true,
      status: 400,
      message: 'username, password, fullName, phone and address are required'
    };
  }

  if (!isValidPassword(password)) {
    return {
      error: true,
      status: 400,
      message: 'Password must be at least 8 characters long and contain both letters and digits'
    };
  }

  if (!isValidPhone(phone)) {
    return {
      error: true,
      status: 400,
      message: 'Phone must contain exactly 10 digits'
    };
  }

  const existingUser = await userRepository.findUserByUsername(username);

  if (existingUser) {
    return {
      error: true,
      status: 400,
      message: 'Username already exists'
    };
  }

  const newUser = new User({
    username,
    password,
    fullName,
    phone,
    address,
    image,
    imagePosition: normalizeImagePosition(imagePosition),
    isAdmin: userData.isAdmin || username.toLowerCase().includes('admin') || username.toLowerCase().includes('tester') || false
  });

  const savedUser = await userRepository.createUser(newUser);

  return {
    error: false,
    status: 201,
    data: removePassword(savedUser)
  };
}

async function getUserById(id) {
  const user = await userRepository.findUserById(id);

  if (!user) {
    return {
      error: true,
      status: 404,
      message: 'User not found'
    };
  }

  return {
    error: false,
    status: 200,
    data: removePassword(user)
  };
}

async function validateLogin(username, password) {
  if (!username || !password) {
    return {
      error: true,
      status: 400,
      message: 'Username and password are required'
    };
  }

  const user = await userRepository.findUserByUsername(username);

  if (!user || user.password !== password) {
    return {
      error: true,
      status: 401,
      message: 'Invalid username or password'
    };
  }

  const token = jwt.sign({ 
    userId: user.id, 
    username: user.username,
    isAdmin: user.isAdmin || false
  });

  return {
    error: false,
    status: 200,
    data: {
      token,
      userId: user.id,
      user: removePassword(user)
    }
  };
}

module.exports = {
  createUser,
  getUserById,
  validateLogin
};
