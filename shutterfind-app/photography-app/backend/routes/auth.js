const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { protect } = require('../middleware/auth');

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_key';
const JWT_EXPIRE = process.env.JWT_EXPIRE || '7d';

// Mock in-memory store (used when MongoDB not available)
let mockUsers = [
  {
    _id: 'mock_1',
    name: 'Riya Sharma',
    email: 'customer@demo.com',
    password: bcrypt.hashSync('demo123', 10),
    role: 'customer',
    avatar: 'https://i.pravatar.cc/150?img=47',
    phone: '+91 98765 43210'
  },
  {
    _id: 'mock_2',
    name: 'Arjun Mehta',
    email: 'photographer@demo.com',
    password: bcrypt.hashSync('demo123', 10),
    role: 'photographer',
    avatar: 'https://i.pravatar.cc/150?img=33',
    phone: '+91 87654 32109'
  }
];

const generateToken = (id) => jwt.sign({ id }, JWT_SECRET, { expiresIn: JWT_EXPIRE });

// @POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, phone } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' });
    }

    try {
      const User = require('../models/User');
      const exists = await User.findOne({ email });
      if (exists) return res.status(400).json({ message: 'Email already registered' });

      const user = await User.create({ name, email, password, role: role || 'customer', phone });
      const token = generateToken(user._id);
      res.status(201).json({ token, user });
    } catch {
      // Mock mode
      const exists = mockUsers.find(u => u.email === email);
      if (exists) return res.status(400).json({ message: 'Email already registered' });

      const newUser = {
        _id: 'mock_' + Date.now(),
        name, email,
        password: bcrypt.hashSync(password, 10),
        role: role || 'customer',
        phone: phone || '',
        avatar: `https://i.pravatar.cc/150?u=${email}`
      };
      mockUsers.push(newUser);

      const token = generateToken(newUser._id);
      const { password: _, ...userOut } = newUser;
      res.status(201).json({ token, user: userOut });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' });
    }

    try {
      const User = require('../models/User');
      const user = await User.findOne({ email }).select('+password');
      if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      const token = generateToken(user._id);
      res.json({ token, user });
    } catch {
      // Mock mode
      const user = mockUsers.find(u => u.email === email);
      if (!user || !bcrypt.compareSync(password, user.password)) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      const token = generateToken(user._id);
      const { password: _, ...userOut } = user;
      res.json({ token, user: userOut });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @GET /api/auth/me
router.get('/me', protect, (req, res) => {
  res.json({ user: req.user });
});

// @PUT /api/auth/profile
router.put('/profile', protect, async (req, res) => {
  try {
    const { name, phone, avatar } = req.body;
    try {
      const User = require('../models/User');
      const user = await User.findByIdAndUpdate(req.user._id, { name, phone, avatar }, { new: true });
      res.json({ user });
    } catch {
      // Mock mode
      const idx = mockUsers.findIndex(u => u._id === req.user._id);
      if (idx !== -1) {
        mockUsers[idx] = { ...mockUsers[idx], name, phone, avatar };
        const { password: _, ...userOut } = mockUsers[idx];
        res.json({ user: userOut });
      } else {
        res.status(404).json({ message: 'User not found' });
      }
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
