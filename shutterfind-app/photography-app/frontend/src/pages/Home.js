import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CITIES = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Ahmedabad'];
const SPECIALTIES = ['Wedding', 'Portrait', 'Nature', 'Events', 'Commercial', 'Fashion', 'Sports', 'Wildlife'];

const STATS = [
  { num: '2,400+', label: 'Photographers' },
  { num: '50+', label: 'Cities' },
  { num: '48,000+', label: 'Happy Clients' },
  { num: '4.8★', label: 'Avg Rating' },
];

const FEATURED_WORK = [
  { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600', label: 'Wedding' },
  { url: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600', label: 'Nature' },
  { url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600', label: 'Fashion' },
  { url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600', label: 'Sports' },
  { url: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600', label: 'Street' },
  { url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600', label: 'Food' },
];

export default function Home() {
  const [city, setCity] = useState('');
  const [specialty, setSpecialty] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (city) params.set('city', city);
    if (specialty) params.set('specialty', specialty);
    navigate(`/browse?${params.toString()}`);
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* ── Hero ── */}
      <section style={{
        position: 'relative', minHeight: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden'
      }}>
        {/* Background collage */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: 'repeat(2, 1fr)',
          gap: '2px', opacity: 0.25
        }}>
          {FEATURED_WORK.map((w, i) => (
            <div key={i} style={{
              backgroundImage: `url(${w.url})`, backgroundSize: 'cover', backgroundPosition: 'center',
              transition: 'opacity 0.3s'
            }} />
          ))}
        </div>

        {/* Gradient overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(10,9,8,0.7) 0%, rgba(10,9,8,0.85) 50%, var(--ink) 100%)'
        }} />

        {/* Hero content */}
        <div style={{ position: 'relative', textAlign: 'center', padding: '120px 24px 60px', maxWidth: '800px', margin: '0 auto' }}
             className="page-enter">
          <div className="badge badge-accent" style={{ marginBottom: '24px' }}>
            📷 India's #1 Photography Marketplace
          </div>
          <h1 style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', marginBottom: '24px', lineHeight: 1.1 }}>
            Find Your Perfect<br />
            <em style={{ color: 'var(--accent)', fontStyle: 'italic' }}>Photographer</em>
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--muted-light)', marginBottom: '48px', maxWidth: '520px', margin: '0 auto 48px' }}>
            Discover talented photographers across India. From weddings to wildlife — your story deserves the best lens.
          </p>

          {/* Search Bar */}
          <div style={{
            display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center',
            background: 'rgba(20,18,16,0.9)', backdropFilter: 'blur(20px)',
            border: '1px solid rgba(200,145,58,0.25)',
            borderRadius: '80px', padding: '8px',
            maxWidth: '600px', margin: '0 auto'
          }}>
            <select
              value={city}
              onChange={e => setCity(e.target.value)}
              style={{
                flex: 1, minWidth: '140px',
                background: 'transparent', border: 'none',
                color: city ? 'var(--paper)' : 'var(--muted-light)',
                padding: '12px 16px', fontSize: '0.95rem',
                cursor: 'pointer'
              }}>
              <option value="">📍 Any City</option>
              {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)', margin: '8px 0' }} />
            <select
              value={specialty}
              onChange={e => setSpecialty(e.target.value)}
              style={{
                flex: 1, minWidth: '140px',
                background: 'transparent', border: 'none',
                color: specialty ? 'var(--paper)' : 'var(--muted-light)',
                padding: '12px 16px', fontSize: '0.95rem',
                cursor: 'pointer'
              }}>
              <option value="">🎨 Any Style</option>
              {SPECIALTIES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <button onClick={handleSearch} className="btn btn-primary" style={{ borderRadius: '60px', padding: '12px 28px' }}>
              Search →
            </button>
          </div>

          {/* Quick tags */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '20px' }}>
            {['Wedding', 'Portrait', 'Events', 'Fashion'].map(tag => (
              <button key={tag} onClick={() => { setSpecialty(tag); navigate(`/browse?specialty=${tag}`); }}
                style={{
                  background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                  color: 'var(--muted-light)', padding: '6px 14px', borderRadius: '50px',
                  fontSize: '0.8rem', cursor: 'pointer', transition: 'all 0.2s'
                }}
                onMouseEnter={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.color = 'var(--accent)'; }}
                onMouseLeave={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.color = 'var(--muted-light)'; }}>
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
          color: 'var(--muted-light)', fontSize: '0.75rem', letterSpacing: '0.1em',
          animation: 'bounce 2s infinite'
        }}>
          <span>SCROLL</span>
          <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, var(--accent), transparent)' }} />
        </div>
        <style>{`@keyframes bounce { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(-8px)} }`}</style>
      </section>

      {/* ── Stats ── */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg, var(--ink) 0%, #111008 100%)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '32px', textAlign: 'center' }}>
            {STATS.map((s, i) => (
              <div key={i}>
                <div style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)', color: 'var(--accent)', fontWeight: 700 }}>{s.num}</div>
                <div style={{ color: 'var(--muted-light)', fontSize: '0.9rem', marginTop: '4px', letterSpacing: '0.05em' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Browse by Category ── */}
      <section style={{ padding: '80px 24px' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase' }}>EXPLORE</span>
            <h2 style={{ fontSize: '2.5rem', marginTop: '12px' }}>Browse by Style</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
            {[
              { name: 'Wedding', icon: '💍', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400', count: 340 },
              { name: 'Portrait', icon: '🎭', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400', count: 280 },
              { name: 'Nature', icon: '🌿', img: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400', count: 195 },
              { name: 'Events', icon: '🎉', img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400', count: 410 },
              { name: 'Fashion', icon: '✨', img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400', count: 167 },
              { name: 'Commercial', icon: '🏢', img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400', count: 220 },
              { name: 'Sports', icon: '⚡', img: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400', count: 143 },
              { name: 'Wildlife', icon: '🐾', img: 'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=400', count: 98 },
            ].map((cat) => (
              <button key={cat.name}
                onClick={() => navigate(`/browse?specialty=${cat.name}`)}
                style={{
                  position: 'relative', height: '180px', borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden', cursor: 'pointer', border: 'none',
                  backgroundImage: `url(${cat.img})`, backgroundSize: 'cover', backgroundPosition: 'center',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.03)'; e.currentTarget.style.boxShadow = '0 20px 60px rgba(200,145,58,0.2)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none'; }}>
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(10,9,8,0.85) 0%, rgba(10,9,8,0.2) 60%)'
                }} />
                <div style={{ position: 'absolute', bottom: '16px', left: '16px', textAlign: 'left' }}>
                  <div style={{ fontSize: '1.4rem', marginBottom: '4px' }}>{cat.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: '1rem' }}>{cat.name}</div>
                  <div style={{ color: 'var(--accent)', fontSize: '0.75rem' }}>{cat.count} photographers</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section style={{ padding: '80px 24px', background: 'rgba(200,145,58,0.04)', borderTop: '1px solid rgba(200,145,58,0.1)', borderBottom: '1px solid rgba(200,145,58,0.1)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase' }}>PROCESS</span>
          <h2 style={{ fontSize: '2.5rem', marginTop: '12px', marginBottom: '56px' }}>How ShutterFind Works</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '40px' }}>
            {[
              { step: '01', icon: '🔍', title: 'Discover', desc: 'Search by location, specialty, and budget to find the perfect match' },
              { step: '02', icon: '📸', title: 'Explore', desc: 'Browse portfolios, read reviews, and check availability' },
              { step: '03', icon: '💬', title: 'Connect', desc: 'Send a booking request and discuss your vision directly' },
              { step: '04', icon: '🎉', title: 'Celebrate', desc: 'Your photographer captures memories that last forever' },
            ].map((item) => (
              <div key={item.step} style={{ padding: '32px 24px' }}>
                <div style={{
                  width: '64px', height: '64px', borderRadius: '50%',
                  background: 'rgba(200,145,58,0.1)', border: '1.5px solid rgba(200,145,58,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.6rem', margin: '0 auto 20px'
                }}>{item.icon}</div>
                <div style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', marginBottom: '8px' }}>{item.step}</div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '12px' }}>{item.title}</h3>
                <p style={{ color: 'var(--muted-light)', fontSize: '0.9rem', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: '100px 24px', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: '20px' }}>
            Are you a Photographer?<br />
            <em style={{ color: 'var(--accent)' }}>Join & Grow with Us</em>
          </h2>
          <p style={{ color: 'var(--muted-light)', fontSize: '1.1rem', maxWidth: '480px', margin: '0 auto 40px' }}>
            Reach thousands of clients, showcase your portfolio, and build your photography business.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/join" className="btn btn-primary" style={{ fontSize: '1rem', padding: '14px 32px' }}>
              Join as Photographer →
            </a>
            <a href="/browse" className="btn btn-outline" style={{ fontSize: '1rem', padding: '14px 32px' }}>
              Browse Photographers
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid rgba(200,145,58,0.15)',
        padding: '40px 24px',
        color: 'var(--muted-light)',
        fontSize: '0.85rem',
        display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px',
        maxWidth: '1280px', margin: '0 auto'
      }}>
        <div>
          <span style={{ fontFamily: 'var(--font-display)', color: 'var(--paper)', fontSize: '1.1rem' }}>Shutter<span style={{ color: 'var(--accent)' }}>Find</span></span>
          <p style={{ marginTop: '8px' }}>© 2025 ShutterFind. All rights reserved.</p>
        </div>
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'center' }}>
          {['About', 'Privacy Policy', 'Terms', 'Support', 'Blog'].map(link => (
            <a key={link} href="#" style={{ color: 'var(--muted-light)', transition: 'color 0.2s' }}
               onMouseEnter={e => e.target.style.color = 'var(--accent)'}
               onMouseLeave={e => e.target.style.color = 'var(--muted-light)'}>{link}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}
