import { useNavigate } from 'react-router-dom';

const renderStars = (rating) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - (half ? 1 : 0));
};

export default function PhotographerCard({ photographer }) {
  const navigate = useNavigate();
  const p = photographer;

  return (
    <div
      className="card"
      style={{ cursor: 'pointer', position: 'relative' }}
      onClick={() => navigate(`/photographer/${p._id}`)}>

      {/* Cover image */}
      <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
        <img
          src={p.coverImage || p.gallery?.[0]?.url || 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600'}
          alt={p.user?.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
          onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.target.style.transform = 'scale(1)'}
        />
        {/* Gradient */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,9,8,0.9) 0%, transparent 60%)' }} />

        {/* Verified badge */}
        {p.isVerified && (
          <div style={{
            position: 'absolute', top: '12px', right: '12px',
            background: 'rgba(76,175,125,0.2)', border: '1px solid rgba(76,175,125,0.4)',
            borderRadius: '50px', padding: '4px 10px',
            fontSize: '0.7rem', color: 'var(--success)', fontWeight: 600
          }}>✓ Verified</div>
        )}

        {/* Availability */}
        <div style={{
          position: 'absolute', top: '12px', left: '12px',
          width: '8px', height: '8px', borderRadius: '50%',
          background: p.availability ? 'var(--success)' : 'var(--muted)',
          boxShadow: p.availability ? '0 0 8px var(--success)' : 'none'
        }} />

        {/* Profile image */}
        <img
          src={p.profileImage || `https://i.pravatar.cc/100?u=${p._id}`}
          alt={p.user?.name}
          style={{
            position: 'absolute', bottom: '-20px', left: '20px',
            width: '56px', height: '56px', borderRadius: '50%',
            border: '3px solid rgba(200,145,58,0.5)',
            objectFit: 'cover'
          }}
        />
      </div>

      {/* Content */}
      <div style={{ padding: '28px 20px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '2px' }}>{p.user?.name}</h3>
            <div style={{ color: 'var(--muted-light)', fontSize: '0.8rem' }}>📍 {p.location?.city}, {p.location?.state}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ color: 'var(--accent)', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>from</div>
            <div style={{ fontWeight: 700, fontSize: '1rem' }}>₹{(p.priceRange?.min / 1000).toFixed(0)}k</div>
          </div>
        </div>

        {/* Specialties */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', margin: '12px 0' }}>
          {p.specialties?.slice(0, 3).map(s => (
            <span key={s} className="badge badge-accent" style={{ fontSize: '0.68rem' }}>{s}</span>
          ))}
        </div>

        {/* Rating & exp */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem' }}>
          <div>
            <span style={{ color: 'var(--accent)' }}>{'★'.repeat(Math.round(p.rating))}</span>
            <span style={{ color: 'var(--muted-light)', marginLeft: '4px' }}>{p.rating} ({p.reviewCount})</span>
          </div>
          <span style={{ color: 'var(--muted-light)' }}>{p.experience}y exp</span>
        </div>

        {/* CTA */}
        <button
          className="btn btn-primary"
          style={{ width: '100%', marginTop: '16px', justifyContent: 'center' }}
          onClick={e => { e.stopPropagation(); navigate(`/photographer/${p._id}`); }}>
          View Portfolio
        </button>
      </div>
    </div>
  );
}
