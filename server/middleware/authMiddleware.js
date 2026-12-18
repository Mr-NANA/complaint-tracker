// middleware/authMiddleware.js
// Authentication and authorization middleware
// - protect: verifies the Bearer JWT and attaches the user to the request
// - authorize(...roles): restricts a route to specific roles (e.g. authorize('admin'))

const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

// Verifies the token and attaches the authenticated user (without password) to req.user
const protect = async (req, res, next) => {
  try {
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ success: false, message: 'Server authentication is not configured' });
    }
    // 1. Get the token from the "Authorization: Bearer <token>" header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'Not authenticated: no token provided' });
    }

    const token = authHeader.split(' ')[1];

    // 2. Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. Load the user and attach it to the request (exclude password)
    const user = await User.findById(decoded.userId).select('-password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Not authenticated: user no longer exists' });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Not authenticated: invalid or expired token' });
  }
};

// Allows access only to the given roles, e.g. authorize('admin') or authorize('admin', 'student')
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ success: false, message: 'Forbidden: you do not have permission to do this' });
    }
    next();
  };
};

module.exports = { protect, authorize };