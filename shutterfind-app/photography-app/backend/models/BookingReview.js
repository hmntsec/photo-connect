const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  photographer: { type: mongoose.Schema.Types.ObjectId, ref: 'Photographer', required: true },
  package: { name: String, price: Number, duration: String },
  eventDate: { type: Date, required: true },
  eventType: String,
  location: String,
  message: String,
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'completed', 'cancelled'],
    default: 'pending'
  },
  totalAmount: Number,
  createdAt: { type: Date, default: Date.now }
});

const reviewSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  photographer: { type: mongoose.Schema.Types.ObjectId, ref: 'Photographer', required: true },
  booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, maxlength: 500 },
  createdAt: { type: Date, default: Date.now }
});

module.exports.Booking = mongoose.model('Booking', bookingSchema);
module.exports.Review = mongoose.model('Review', reviewSchema);
