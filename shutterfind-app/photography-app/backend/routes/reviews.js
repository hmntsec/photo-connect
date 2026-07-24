const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

let mockReviews = [];

router.post('/', protect, async (req, res) => {
  try {
    const review = { _id: 'rv_' + Date.now(), customer: req.user, ...req.body, createdAt: new Date().toISOString() };
    mockReviews.push(review);
    res.status(201).json({ review });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
