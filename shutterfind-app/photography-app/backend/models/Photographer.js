const mongoose = require('mongoose');

const photographerSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  bio: { type: String, maxlength: 1000 },
  specialties: [{
    type: String,
    enum: ['Wedding', 'Portrait', 'Nature', 'Events', 'Commercial', 'Fashion', 'Sports', 'Architecture', 'Food', 'Travel', 'Street', 'Wildlife']
  }],
  location: {
    city: { type: String, required: true },
    state: { type: String, required: true },
    country: { type: String, default: 'India' },
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  priceRange: {
    min: { type: Number, default: 0 },
    max: { type: Number, default: 0 },
    currency: { type: String, default: 'INR' }
  },
  gallery: [{
    url: String,
    caption: String,
    category: String,
    uploadedAt: { type: Date, default: Date.now }
  }],
  coverImage: { type: String, default: '' },
  profileImage: { type: String, default: '' },
  experience: { type: Number, default: 0 }, // years
  equipment: [String],
  languages: [String],
  availability: { type: Boolean, default: true },
  rating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
  bookingCount: { type: Number, default: 0 },
  isVerified: { type: Boolean, default: false },
  socialLinks: {
    instagram: String,
    website: String,
    facebook: String
  },
  packages: [{
    name: String,
    description: String,
    price: Number,
    duration: String,
    includes: [String]
  }],
  createdAt: { type: Date, default: Date.now }
});

photographerSchema.index({ 'location.city': 'text', 'location.state': 'text', bio: 'text' });

module.exports = mongoose.model('Photographer', photographerSchema);
