const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

let mockBookings = [];

// POST /api/bookings
router.post('/', protect, async (req, res) => {
  try {
    const booking = {
      _id: 'bk_' + Date.now(),
      customer: req.user,
      ...req.body,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    mockBookings.push(booking);
    res.status(201).json({ booking, message: 'Booking request sent successfully!' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/bookings/my
router.get('/my', protect, async (req, res) => {
  try {
    const bookings = mockBookings.filter(b => b.customer._id === req.user._id);
    res.json({ bookings });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
