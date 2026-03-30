const User = require('../models/User.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const signToken = (id) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined in .env');
  }
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
};

exports.register = async (req, res) => {
  try {
    console.log('Register called, body:', req.body);

    const { name, username, email, password } = req.body || {};

    // Basic validation
    if (!name || !username || !email || !password) {
      return res.status(400).json({ message: 'Missing required fields: name, username, email, password' });
    }

    // Check existing user
    const exists = await User.findOne({ $or: [{ email }, { username }] });
    if (exists) {
      return res.status(400).json({ message: 'User with that email or username already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const user = await User.create({ name, username, email, passwordHash });

    // create token (throws if JWT_SECRET missing)
    const token = signToken(user._id);

    return res.status(201).json({
      user: { id: user._id.toString(), name: user.name, username: user.username },
      token
    });
  } catch (err) {
    console.error('Register error:', err);

    // Duplicate key error (unique index)
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Duplicate field error', keyValue: err.keyValue });
    }

    // If JWT secret error
    if (err.message && err.message.includes('JWT_SECRET')) {
      return res.status(500).json({ message: err.message });
    }

    // Return stack in dev for easier debugging
    return res.status(500).json({ message: err.message || 'Server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { emailOrUsername, password } = req.body || {};
    if (!emailOrUsername || !password) {
      return res.status(400).json({ message: 'Missing emailOrUsername or password' });
    }

    const user = await User.findOne({
      $or: [{ email: emailOrUsername }, { username: emailOrUsername }]
    });

    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const token = signToken(user._id);
    res.json({ token, user: { id: user._id.toString(), name: user.name, username: user.username } });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: err.message || 'Server error' });
  }
};
