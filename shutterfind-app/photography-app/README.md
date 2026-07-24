# 📷 ShutterFind — Photography Marketplace

A full-stack photography marketplace inspired by Zomato/Swiggy — where customers discover and book photographers, and photographers showcase their work.

---

## 🏗️ Tech Stack

| Layer    | Technology |
|----------|-----------|
| Frontend | React 18, React Router 6, Axios |
| Backend  | Node.js, Express.js |
| Database | MongoDB (Mongoose) — optional, mock data works without it |
| Auth     | JWT (JSON Web Tokens) + bcryptjs |
| Styling  | Pure CSS with CSS variables — no framework |

---

## ✨ Features

### For Customers
- 🔍 Browse photographers by city, specialty, price, availability
- 👁️ View full portfolio galleries with lightbox viewer
- ⭐ Read ratings and reviews
- 📦 Compare service packages
- 📅 Send booking requests
- 👤 Personal dashboard with booking history

### For Photographers
- 🎨 4-step onboarding profile builder
- 🖼️ Gallery showcase with category filters
- 💼 Customizable packages (Basic / Premium / Elite)
- 📍 Location-based discovery
- ✅ Verified badge system

---

## 🚀 Getting Started

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env — MONGODB_URI is optional, mock data works without it
node server.js
```

Backend runs on **http://localhost:5000**

### 2. Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs on **http://localhost:3000**

---

## 🧪 Demo Accounts

| Role         | Email                   | Password  |
|--------------|-------------------------|-----------|
| Customer     | customer@demo.com       | demo123   |
| Photographer | photographer@demo.com   | demo123   |

These work without MongoDB — the backend uses in-memory mock data.

---

## 📂 Project Structure

```
photography-app/
├── backend/
│   ├── server.js               # Entry point
│   ├── middleware/auth.js      # JWT middleware
│   ├── models/
│   │   ├── User.js             # User schema
│   │   ├── Photographer.js     # Photographer profile schema
│   │   └── BookingReview.js    # Booking & Review schemas
│   └── routes/
│       ├── auth.js             # Register, Login, Me
│       ├── photographers.js    # CRUD + search/filter
│       ├── bookings.js         # Create & list bookings
│       └── reviews.js          # Create reviews
└── frontend/
    ├── public/index.html
    └── src/
        ├── App.js              # Router + providers
        ├── index.css           # Global dark theme styles
        ├── context/
        │   └── AuthContext.js  # Auth state + API client
        ├── components/
        │   ├── Navbar.js
        │   └── PhotographerCard.js
        └── pages/
            ├── Home.js                 # Hero + categories + how it works
            ├── Browse.js               # Search + filter grid
            ├── PhotographerProfile.js  # Gallery, packages, booking modal
            ├── Login.js
            ├── Register.js
            ├── JoinAsPhotographer.js   # 4-step onboarding
            └── Dashboard.js            # User dashboard
```

---

## 🔌 API Endpoints

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| GET  | /api/auth/me | Get current user |
| PUT  | /api/auth/profile | Update profile |

### Photographers
| Method | Route | Description |
|--------|-------|-------------|
| GET    | /api/photographers | List with filters |
| GET    | /api/photographers/:id | Get profile |
| POST   | /api/photographers | Create profile |
| PUT    | /api/photographers/:id | Update profile |
| GET    | /api/photographers/:id/reviews | Get reviews |

### Bookings
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/bookings | Create booking request |
| GET  | /api/bookings/my | Get my bookings |

---

## 🎨 Design System

The UI uses a warm dark theme (inspired by editorial photography):

- **Background**: Near-black `#0a0908`
- **Accent**: Warm gold `#c8913a`
- **Text**: Off-white `#faf9f7`
- **Typography**: Playfair Display (serif display) + DM Sans (body)
- **Motif**: Grain overlay, radial gradients, glass morphism cards

---

## 🔮 Future Enhancements

- [ ] Real-time chat between customer & photographer
- [ ] Payment gateway integration (Razorpay)
- [ ] Image upload to Cloudinary
- [ ] Google Maps location picker
- [ ] Push notifications for booking updates
- [ ] AI-powered photographer recommendations
- [ ] Admin panel for verification & moderation
