const jwt = require('jsonwebtoken');

// In-memory users for mock mode (no MongoDB)
const mockUsers = [
  { _id: '1', name: 'Demo Customer', email: 'customer@demo.com', password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQyCMc7YVOhFXJBaXFdLHXiAe', role: 'customer' },
  { _id: '2', name: 'Demo Photographer', email: 'photographer@demo.com', password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQyCMc7YVOhFXJBaXFdLHXiAe', role: 'photographer' }
];

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Not authorized, no token' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'dev_secret_key');

    // Try MongoDB first, fallback to mock
    try {
      const User = require('../models/User');
      req.user = await User.findById(decoded.id).select('-password');
    } catch {
      req.user = mockUsers.find(u => u._id === decoded.id);
    }

    if (!req.user) {
      return res.status(401).json({ message: 'User not found' });
    }

    next();
  } catch (error) {
    res.status(401).json({ message: 'Token invalid or expired' });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied: insufficient permissions' });
    }
    next();
  };
};

module.exports = { protect, authorize };
