import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const isHome = location.pathname === '/';

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      padding: '0 24px',
      height: '72px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      transition: 'all 0.4s ease',
      background: scrolled || !isHome ? 'rgba(10,9,8,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(200,145,58,0.15)' : 'none',
    }}>
      {/* Logo */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'linear-gradient(135deg, #c8913a, #e8c47a)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.1rem'
        }}>📷</div>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700 }}>
          Shutter<span style={{ color: 'var(--accent)' }}>Find</span>
        </span>
      </Link>

      {/* Desktop Nav */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
           className="desktop-nav">
        <Link to="/browse" style={{
          padding: '8px 16px', borderRadius: '50px',
          color: 'var(--muted-light)', fontSize: '0.9rem', fontWeight: 500,
          transition: 'color 0.2s',
        }}
        onMouseEnter={e => e.target.style.color = 'var(--paper)'}
        onMouseLeave={e => e.target.style.color = 'var(--muted-light)'}>
          Browse
        </Link>

        <Link to="/join" style={{
          padding: '8px 16px', borderRadius: '50px',
          color: 'var(--muted-light)', fontSize: '0.9rem', fontWeight: 500,
          transition: 'color 0.2s',
        }}
        onMouseEnter={e => e.target.style.color = 'var(--paper)'}
        onMouseLeave={e => e.target.style.color = 'var(--muted-light)'}>
          Join as Photographer
        </Link>

        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Link to="/dashboard" className="btn btn-ghost" style={{ padding: '8px 18px' }}>
              <span>👤</span> {user.name.split(' ')[0]}
            </Link>
            <button onClick={logout} className="btn btn-outline" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
              Logout
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Link to="/login" className="btn btn-ghost" style={{ padding: '8px 18px' }}>Login</Link>
            <Link to="/register" className="btn btn-primary" style={{ padding: '8px 20px' }}>Sign Up</Link>
          </div>
        )}
      </div>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ display: 'none', background: 'none', color: 'var(--paper)', fontSize: '1.5rem' }}
        className="mobile-menu-btn">
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: 'absolute', top: '72px', left: 0, right: 0,
          background: 'rgba(10,9,8,0.98)', backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(200,145,58,0.2)',
          padding: '20px 24px',
          display: 'flex', flexDirection: 'column', gap: '16px'
        }}>
          <Link to="/browse" onClick={() => setMenuOpen(false)} style={{ color: 'var(--paper)', padding: '8px 0' }}>Browse Photographers</Link>
          <Link to="/join" onClick={() => setMenuOpen(false)} style={{ color: 'var(--paper)', padding: '8px 0' }}>Join as Photographer</Link>
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setMenuOpen(false)} style={{ color: 'var(--accent)', padding: '8px 0' }}>Dashboard</Link>
              <button onClick={() => { logout(); setMenuOpen(false); }} style={{ color: 'var(--danger)', textAlign: 'left', background: 'none', padding: '8px 0' }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)} style={{ color: 'var(--paper)', padding: '8px 0' }}>Login</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="btn btn-primary" style={{ textAlign: 'center' }}>Sign Up</Link>
            </>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
