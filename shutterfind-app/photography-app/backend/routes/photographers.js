const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');

// ── MOCK DATA ──────────────────────────────────────────────────────────────────
const mockPhotographers = [
  {
    _id: 'ph_1',
    user: { _id: 'mock_2', name: 'Arjun Mehta', email: 'arjun@demo.com', avatar: 'https://i.pravatar.cc/150?img=33' },
    bio: 'Award-winning wedding and portrait photographer with 8+ years of experience. I believe every moment tells a story — let me tell yours.',
    specialties: ['Wedding', 'Portrait', 'Fashion'],
    location: { city: 'Mumbai', state: 'Maharashtra', country: 'India' },
    priceRange: { min: 25000, max: 80000, currency: 'INR' },
    gallery: [
      { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800', caption: 'Wedding Bliss', category: 'Wedding' },
      { url: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=800', caption: 'Bride Portrait', category: 'Portrait' },
      { url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800', caption: 'Golden Hour', category: 'Wedding' },
      { url: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800', caption: 'Fashion Shoot', category: 'Fashion' },
      { url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800', caption: 'Couple Portrait', category: 'Portrait' },
      { url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800', caption: 'Reception Night', category: 'Wedding' }
    ],
    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200',
    profileImage: 'https://i.pravatar.cc/300?img=33',
    experience: 8,
    equipment: ['Canon EOS R5', 'Sony A7IV', 'Various prime lenses'],
    languages: ['Hindi', 'English', 'Marathi'],
    availability: true,
    rating: 4.9,
    reviewCount: 127,
    bookingCount: 243,
    isVerified: true,
    socialLinks: { instagram: '@arjunmehta_photo', website: 'arjunmehta.in' },
    packages: [
      { name: 'Basic', description: 'Half day shoot', price: 25000, duration: '4 hours', includes: ['100 edited photos', 'Online gallery', '1 revisions'] },
      { name: 'Premium', description: 'Full day coverage', price: 50000, duration: '8 hours', includes: ['300 edited photos', 'Online gallery', 'Prints album', 'Drone shots'] },
      { name: 'Elite', description: 'Complete wedding', price: 80000, duration: '2 days', includes: ['500+ edited photos', 'Cinematic video', 'Premium album', 'Drone coverage'] }
    ]
  },
  {
    _id: 'ph_2',
    user: { _id: 'u_3', name: 'Priya Nair', email: 'priya@demo.com', avatar: 'https://i.pravatar.cc/150?img=47' },
    bio: 'Nature and travel photographer passionate about capturing the raw beauty of India\'s landscapes. My work has been featured in National Geographic.',
    specialties: ['Nature', 'Travel', 'Wildlife'],
    location: { city: 'Bangalore', state: 'Karnataka', country: 'India' },
    priceRange: { min: 15000, max: 45000, currency: 'INR' },
    gallery: [
      { url: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800', caption: 'Western Ghats', category: 'Nature' },
      { url: 'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=800', caption: 'Tiger at Dusk', category: 'Wildlife' },
      { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', caption: 'Mountain Peak', category: 'Travel' },
      { url: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800', caption: 'Forest Trail', category: 'Nature' },
      { url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', caption: 'Himalayan View', category: 'Travel' },
      { url: 'https://images.unsplash.com/photo-1504173010664-32509107de9f?w=800', caption: 'Elephant Herd', category: 'Wildlife' }
    ],
    coverImage: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200',
    profileImage: 'https://i.pravatar.cc/300?img=47',
    experience: 6,
    equipment: ['Nikon D850', 'Canon 600mm', 'DJI Mavic 3'],
    languages: ['English', 'Kannada', 'Tamil', 'Hindi'],
    availability: true,
    rating: 4.8,
    reviewCount: 89,
    bookingCount: 156,
    isVerified: true,
    socialLinks: { instagram: '@priyanair_wild', website: 'priyanair.com' },
    packages: [
      { name: 'Day Trek', description: 'Nature day shoot', price: 15000, duration: '6 hours', includes: ['80 edited photos', 'Digital delivery'] },
      { name: 'Safari', description: 'Wildlife safari shoot', price: 30000, duration: '2 days', includes: ['200 edited photos', 'Print set', 'RAW files'] }
    ]
  },
  {
    _id: 'ph_3',
    user: { _id: 'u_4', name: 'Karan Patel', email: 'karan@demo.com', avatar: 'https://i.pravatar.cc/150?img=68' },
    bio: 'Commercial and product photographer helping brands tell compelling visual stories. Former creative director at Ogilvy.',
    specialties: ['Commercial', 'Food', 'Architecture'],
    location: { city: 'Delhi', state: 'Delhi', country: 'India' },
    priceRange: { min: 30000, max: 120000, currency: 'INR' },
    gallery: [
      { url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800', caption: 'Food Art', category: 'Food' },
      { url: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800', caption: 'Architecture', category: 'Architecture' },
      { url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800', caption: 'Retail Space', category: 'Commercial' },
      { url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800', caption: 'Restaurant', category: 'Food' },
      { url: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800', caption: 'Product Launch', category: 'Commercial' },
      { url: 'https://images.unsplash.com/photo-1495476479092-6ece1898a101?w=800', caption: 'Building Details', category: 'Architecture' }
    ],
    coverImage: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200',
    profileImage: 'https://i.pravatar.cc/300?img=68',
    experience: 12,
    equipment: ['Phase One IQ4', 'Hasselblad X2D', 'Profoto D2'],
    languages: ['Hindi', 'English', 'Gujarati'],
    availability: false,
    rating: 4.7,
    reviewCount: 203,
    bookingCount: 387,
    isVerified: true,
    socialLinks: { instagram: '@karanpatel_studio', website: 'karanpatel.studio' },
    packages: [
      { name: 'Product', description: 'Product photography', price: 30000, duration: '4 hours', includes: ['50 retouched images', 'White background', 'Lifestyle shots'] },
      { name: 'Brand Story', description: 'Full brand shoot', price: 80000, duration: '2 days', includes: ['150+ images', 'Video clips', 'Social media cuts'] }
    ]
  },
  {
    _id: 'ph_4',
    user: { _id: 'u_5', name: 'Sunita Reddy', email: 'sunita@demo.com', avatar: 'https://i.pravatar.cc/150?img=45' },
    bio: 'Street and documentary photographer with a soulful eye for human stories. My work captures the vibrant pulse of Indian cities.',
    specialties: ['Street', 'Events', 'Portrait'],
    location: { city: 'Hyderabad', state: 'Telangana', country: 'India' },
    priceRange: { min: 12000, max: 40000, currency: 'INR' },
    gallery: [
      { url: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800', caption: 'City Life', category: 'Street' },
      { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', caption: 'Portraits', category: 'Portrait' },
      { url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800', caption: 'Festival', category: 'Events' },
      { url: 'https://images.unsplash.com/photo-1555212697-194d092e3b8f?w=800', caption: 'Market Day', category: 'Street' },
      { url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800', caption: 'Concert', category: 'Events' },
      { url: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=800', caption: 'Street Corner', category: 'Street' }
    ],
    coverImage: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200',
    profileImage: 'https://i.pravatar.cc/300?img=45',
    experience: 5,
    equipment: ['Fujifilm X-T5', 'Leica Q3'],
    languages: ['Telugu', 'Hindi', 'English'],
    availability: true,
    rating: 4.6,
    reviewCount: 67,
    bookingCount: 112,
    isVerified: false,
    socialLinks: { instagram: '@sunitareddy_lens' },
    packages: [
      { name: 'Event Coverage', description: '5-hour event shoot', price: 18000, duration: '5 hours', includes: ['120 edited photos', 'Same-day preview'] },
      { name: 'Portrait Session', description: 'Personal portfolio shoot', price: 12000, duration: '2 hours', includes: ['40 edited photos', 'Styling tips'] }
    ]
  },
  {
    _id: 'ph_5',
    user: { _id: 'u_6', name: 'Vikram Singh', email: 'vikram@demo.com', avatar: 'https://i.pravatar.cc/150?img=15' },
    bio: 'Sports and action photographer. Freezing the peak of human athletic achievement is my life\'s work.',
    specialties: ['Sports', 'Events'],
    location: { city: 'Chennai', state: 'Tamil Nadu', country: 'India' },
    priceRange: { min: 20000, max: 60000, currency: 'INR' },
    gallery: [
      { url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800', caption: 'Sprint Finish', category: 'Sports' },
      { url: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800', caption: 'Cricket Match', category: 'Sports' },
      { url: 'https://images.unsplash.com/photo-1504016798967-59a258e9d5c0?w=800', caption: 'Marathon', category: 'Sports' },
      { url: 'https://images.unsplash.com/photo-1434596922112-19c563067271?w=800', caption: 'Football', category: 'Sports' },
      { url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800', caption: 'Badminton', category: 'Sports' },
      { url: 'https://images.unsplash.com/photo-1590650153855-d9e808231d41?w=800', caption: 'Trophy Moment', category: 'Events' }
    ],
    coverImage: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200',
    profileImage: 'https://i.pravatar.cc/300?img=15',
    experience: 10,
    equipment: ['Canon EOS R3', 'Sony 400mm f/2.8', 'Monopod'],
    languages: ['Tamil', 'Hindi', 'English'],
    availability: true,
    rating: 4.8,
    reviewCount: 145,
    bookingCount: 278,
    isVerified: true,
    socialLinks: { instagram: '@vikram_sports_lens', website: 'vikramsingh.photo' },
    packages: [
      { name: 'Match Day', description: 'Single match coverage', price: 20000, duration: 'Full match', includes: ['200 action shots', 'Highlight reel'] },
      { name: 'Tournament', description: 'Full tournament coverage', price: 55000, duration: 'Multiple days', includes: ['500+ photos', 'Video highlights', 'Press-ready edits'] }
    ]
  },
  {
    _id: 'ph_6',
    user: { _id: 'u_7', name: 'Meera Joshi', email: 'meera@demo.com', avatar: 'https://i.pravatar.cc/150?img=56' },
    bio: 'Fashion and editorial photographer working with India\'s top designers. Published in Vogue India, Harper\'s Bazaar.',
    specialties: ['Fashion', 'Portrait', 'Commercial'],
    location: { city: 'Pune', state: 'Maharashtra', country: 'India' },
    priceRange: { min: 35000, max: 150000, currency: 'INR' },
    gallery: [
      { url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800', caption: 'Runway Edit', category: 'Fashion' },
      { url: 'https://images.unsplash.com/photo-1520512533396-bfa39f1e3db7?w=800', caption: 'Studio Portrait', category: 'Portrait' },
      { url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800', caption: 'Editorial', category: 'Fashion' },
      { url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800', caption: 'Campaign', category: 'Commercial' },
      { url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800', caption: 'Collection Launch', category: 'Fashion' },
      { url: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800', caption: 'Beauty Portrait', category: 'Portrait' }
    ],
    coverImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200',
    profileImage: 'https://i.pravatar.cc/300?img=56',
    experience: 9,
    equipment: ['Hasselblad H6D', 'Broncolor Scoro', 'Capture One Pro'],
    languages: ['Marathi', 'Hindi', 'English'],
    availability: true,
    rating: 4.9,
    reviewCount: 98,
    bookingCount: 189,
    isVerified: true,
    socialLinks: { instagram: '@meerajoshi_fashion', website: 'meerajoshi.in' },
    packages: [
      { name: 'Lookbook', description: 'Brand lookbook', price: 45000, duration: '6 hours', includes: ['80 hero images', 'Retouching', 'Color grading'] },
      { name: 'Editorial', description: 'Magazine editorial', price: 100000, duration: '2 days', includes: ['200 selects', 'Art direction', 'Makeup coord'] }
    ]
  }
];

let mockBookings = [];

// ── ROUTES ────────────────────────────────────────────────────────────────────

// GET /api/photographers - list with filters
router.get('/', async (req, res) => {
  try {
    const { city, specialty, minPrice, maxPrice, search, available, page = 1, limit = 12 } = req.query;

    let results = [...mockPhotographers];

    if (city) results = results.filter(p => p.location.city.toLowerCase().includes(city.toLowerCase()));
    if (specialty) results = results.filter(p => p.specialties.includes(specialty));
    if (available === 'true') results = results.filter(p => p.availability);
    if (minPrice) results = results.filter(p => p.priceRange.min >= Number(minPrice));
    if (maxPrice) results = results.filter(p => p.priceRange.max <= Number(maxPrice));
    if (search) {
      const q = search.toLowerCase();
      results = results.filter(p =>
        p.user.name.toLowerCase().includes(q) ||
        p.bio.toLowerCase().includes(q) ||
        p.location.city.toLowerCase().includes(q) ||
        p.specialties.some(s => s.toLowerCase().includes(q))
      );
    }

    const total = results.length;
    const start = (page - 1) * limit;
    const paginated = results.slice(start, start + Number(limit));

    res.json({ photographers: paginated, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/photographers/:id
router.get('/:id', async (req, res) => {
  try {
    const p = mockPhotographers.find(p => p._id === req.params.id);
    if (!p) return res.status(404).json({ message: 'Photographer not found' });
    res.json({ photographer: p });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/photographers - create profile (photographer role)
router.post('/', protect, async (req, res) => {
  try {
    const newProfile = {
      _id: 'ph_' + Date.now(),
      user: req.user,
      ...req.body,
      rating: 0,
      reviewCount: 0,
      bookingCount: 0,
      isVerified: false
    };
    mockPhotographers.push(newProfile);
    res.status(201).json({ photographer: newProfile });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/photographers/:id - update profile
router.put('/:id', protect, async (req, res) => {
  try {
    const idx = mockPhotographers.findIndex(p => p._id === req.params.id);
    if (idx === -1) return res.status(404).json({ message: 'Not found' });
    mockPhotographers[idx] = { ...mockPhotographers[idx], ...req.body };
    res.json({ photographer: mockPhotographers[idx] });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/photographers/:id/reviews
router.get('/:id/reviews', async (req, res) => {
  const mockReviews = [
    { _id: 'r1', customer: { name: 'Anjali Singh', avatar: 'https://i.pravatar.cc/50?img=44' }, rating: 5, comment: 'Absolutely stunning photos! Arjun captured every emotion of our wedding perfectly.', createdAt: '2024-11-15' },
    { _id: 'r2', customer: { name: 'Rajesh Kumar', avatar: 'https://i.pravatar.cc/50?img=12' }, rating: 5, comment: 'Professional, creative and extremely talented. Highly recommended!', createdAt: '2024-10-22' },
    { _id: 'r3', customer: { name: 'Pooja Desai', avatar: 'https://i.pravatar.cc/50?img=39' }, rating: 4, comment: 'Great work and very easy to work with. The photos were delivered on time.', createdAt: '2024-09-08' }
  ];
  res.json({ reviews: mockReviews });
});

module.exports = router;
