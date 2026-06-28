const User = require('../models/User');

// @desc    Show login page (redirect if already logged in)
// @route   GET /login
const getLogin = (req, res) => {
  if (req.session && req.session.userId) {
    return res.redirect('/');
  }
  res.sendFile(require('path').join(__dirname, '../../client/login.html'));
};

// @desc    Register new user
// @route   POST /api/auth/register
const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: 'All fields are required.' });
    }

    const existing = await User.findOne({ $or: [{ username }, { email }] });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Username or email already exists.' });
    }

    const user = await User.create({ username, email, password });
    req.session.userId   = user._id;
    req.session.username = user.username;
    req.session.role     = user.role;

    return res.status(201).json({
      success: true,
      message: 'Account created successfully!',
      user: { username: user.username, email: user.email, role: user.role },
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error.', error: err.message });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username and password are required.' });
    }

    const user = await User.findOne({ username: username.toLowerCase() });
    if (!user || !user.isActive) {
      return res.status(401).json({ success: false, message: 'Invalid username or password.' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid username or password.' });
    }

    req.session.userId   = user._id;
    req.session.username = user.username;
    req.session.role     = user.role;

    return res.json({
      success: true,
      message: 'Login successful!',
      user: { username: user.username, email: user.email, role: user.role },
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error.', error: err.message });
  }
};

// @desc    Logout user
// @route   POST /api/auth/logout
const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Logout failed.' });
    }
    res.clearCookie('connect.sid');
    return res.json({ success: true, message: 'Logged out successfully.' });
  });
};

// @desc    Get current session user
// @route   GET /api/auth/me
const getMe = (req, res) => {
  if (req.session && req.session.userId) {
    return res.json({
      success: true,
      loggedIn: true,
      user: { username: req.session.username, role: req.session.role },
    });
  }
  return res.json({ success: true, loggedIn: false });
};

module.exports = { getLogin, register, login, logout, getMe };
