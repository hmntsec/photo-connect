import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { API } from '../context/AuthContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function PhotographerProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [photographer, setPhotographer] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('gallery');
  const [selectedImg, setSelectedImg] = useState(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [bookingData, setBookingData] = useState({ eventDate: '', eventType: '', location: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [pRes, rRes] = await Promise.all([
          API.get(`/photographers/${id}`),
          API.get(`/photographers/${id}/reviews`)
        ]);
        setPhotographer(pRes.data.photographer);
        setReviews(rRes.data.reviews);
      } catch (err) {
        toast.error('Photographer not found');
        navigate('/browse');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleBook = async () => {
    if (!user) { toast.error('Please login to book'); navigate('/login'); return; }
    if (!bookingData.eventDate) { toast.error('Please select event date'); return; }
    setSubmitting(true);
    try {
      await API.post('/bookings', {
        photographerId: photographer._id,
        package: selectedPackage,
        ...bookingData
      });
      toast.success('Booking request sent! The photographer will contact you soon.');
      setBookingOpen(false);
      setBookingData({ eventDate: '', eventType: '', location: '', message: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return (
    <div style={{ paddingTop: '72px', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div className="spinner" />
    </div>
  );

  if (!photographer) return null;
  const p = photographer;

  return (
    <div style={{ paddingTop: '72px', minHeight: '100vh' }}>
      {/* Hero cover */}
      <div style={{ position: 'relative', height: '420px', overflow: 'hidden' }}>
        <img src={p.coverImage || p.gallery?.[0]?.url} alt="cover"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--ink) 0%, rgba(10,9,8,0.4) 60%, transparent 100%)' }} />

        {/* Back button */}
        <button onClick={() => navigate('/browse')} style={{
          position: 'absolute', top: '24px', left: '24px',
          background: 'rgba(10,9,8,0.7)', backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.15)', color: 'var(--paper)',
          borderRadius: '50px', padding: '8px 16px', cursor: 'pointer', fontSize: '0.85rem'
        }}>← Back</button>
      </div>

      {/* Profile header */}
      <div className="container" style={{ marginTop: '-80px', position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-end', flexWrap: 'wrap', marginBottom: '32px' }}>
          <img src={p.profileImage} alt={p.user?.name}
            style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', border: '4px solid rgba(200,145,58,0.5)' }} />
          <div style={{ flex: 1, minWidth: '200px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <h1 style={{ fontSize: '2rem' }}>{p.user?.name}</h1>
              {p.isVerified && <span className="badge badge-success">✓ Verified</span>}
              <span className={`badge ${p.availability ? 'badge-success' : 'badge-danger'}`}>
                {p.availability ? '⚡ Available' : 'Busy'}
              </span>
            </div>
            <div style={{ color: 'var(--muted-light)', fontSize: '0.95rem', marginTop: '4px' }}>
              📍 {p.location?.city}, {p.location?.state} &nbsp;·&nbsp; 📸 {p.experience} years experience
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '10px' }}>
              {p.specialties?.map(s => <span key={s} className="badge badge-accent">{s}</span>)}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ color: 'var(--muted-light)', fontSize: '0.8rem' }}>Starting from</div>
            <div style={{ fontSize: '1.8rem', fontFamily: 'var(--font-display)', color: 'var(--accent)', fontWeight: 700 }}>
              ₹{(p.priceRange?.min / 1000).toFixed(0)}k
            </div>
            <button onClick={() => setBookingOpen(true)} className="btn btn-primary" style={{ marginTop: '8px', padding: '12px 28px' }}>
              Book Now
            </button>
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '16px', marginBottom: '40px' }}>
          {[
            { label: 'Rating', val: `${p.rating} ★` },
            { label: 'Reviews', val: p.reviewCount },
            { label: 'Projects', val: p.bookingCount },
            { label: 'Experience', val: `${p.experience} yrs` },
          ].map(stat => (
            <div key={stat.label} style={{
              background: 'rgba(200,145,58,0.06)', border: '1px solid rgba(200,145,58,0.15)',
              borderRadius: 'var(--radius)', padding: '16px', textAlign: 'center'
            }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--accent)' }}>{stat.val}</div>
              <div style={{ color: 'var(--muted-light)', fontSize: '0.8rem', marginTop: '4px' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '4px', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '32px' }}>
          {['gallery', 'about', 'packages', 'reviews'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              padding: '12px 24px', background: 'none', border: 'none',
              color: activeTab === tab ? 'var(--accent)' : 'var(--muted-light)',
              borderBottom: `2px solid ${activeTab === tab ? 'var(--accent)' : 'transparent'}`,
              fontWeight: activeTab === tab ? 600 : 400,
              textTransform: 'capitalize', transition: 'all 0.2s',
              cursor: 'pointer', fontSize: '0.95rem', marginBottom: '-1px'
            }}>{tab}</button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'gallery' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '12px', marginBottom: '60px' }}>
            {p.gallery?.map((img, i) => (
              <div key={i} onClick={() => setSelectedImg(img)}
                style={{ position: 'relative', height: '220px', overflow: 'hidden', borderRadius: 'var(--radius)', cursor: 'pointer' }}>
                <img src={img.url} alt={img.caption}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                  onMouseEnter={e => e.target.style.transform = 'scale(1.08)'}
                  onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)', opacity: 0, transition: 'opacity 0.3s' }}
                  onMouseEnter={e => e.target.style.opacity = 1}
                  onMouseLeave={e => e.target.style.opacity = 0} />
                <div style={{ position: 'absolute', bottom: '10px', left: '12px' }}>
                  <span className="badge badge-accent" style={{ fontSize: '0.65rem' }}>{img.category}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'about' && (
          <div style={{ maxWidth: '720px', marginBottom: '60px' }}>
            <p style={{ color: 'var(--muted-light)', lineHeight: 1.8, fontSize: '1.05rem', marginBottom: '32px' }}>{p.bio}</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div>
                <h4 style={{ color: 'var(--accent)', marginBottom: '12px', fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Equipment</h4>
                {p.equipment?.map(e => <div key={e} style={{ color: 'var(--muted-light)', padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.06)', fontSize: '0.9rem' }}>📷 {e}</div>)}
              </div>
              <div>
                <h4 style={{ color: 'var(--accent)', marginBottom: '12px', fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Languages</h4>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {p.languages?.map(l => <span key={l} className="badge badge-accent">{l}</span>)}
                </div>
                {p.socialLinks?.instagram && (
                  <div style={{ marginTop: '20px' }}>
                    <h4 style={{ color: 'var(--accent)', marginBottom: '12px', fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Social</h4>
                    <a href={`https://instagram.com/${p.socialLinks.instagram.replace('@','')}`} target="_blank" rel="noreferrer"
                      style={{ color: 'var(--paper)', fontSize: '0.9rem' }}>
                      📸 {p.socialLinks.instagram}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'packages' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px', marginBottom: '60px' }}>
            {p.packages?.map((pkg, i) => (
              <div key={i} className="card" style={{ padding: '28px', position: 'relative', overflow: 'visible' }}>
                {i === 1 && (
                  <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)',
                    background: 'var(--accent)', color: 'var(--ink)', padding: '4px 16px', borderRadius: '50px', fontSize: '0.7rem', fontWeight: 700 }}>
                    POPULAR
                  </div>
                )}
                <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>{pkg.name}</h3>
                <p style={{ color: 'var(--muted-light)', fontSize: '0.88rem', marginBottom: '16px' }}>{pkg.description}</p>
                <div style={{ fontSize: '1.8rem', fontFamily: 'var(--font-display)', color: 'var(--accent)', fontWeight: 700, marginBottom: '4px' }}>
                  ₹{(pkg.price / 1000).toFixed(0)}k
                </div>
                <div style={{ color: 'var(--muted-light)', fontSize: '0.8rem', marginBottom: '20px' }}>⏱ {pkg.duration}</div>
                <ul style={{ listStyle: 'none', marginBottom: '24px' }}>
                  {pkg.includes?.map(item => (
                    <li key={item} style={{ color: 'var(--muted-light)', padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.06)', fontSize: '0.85rem' }}>
                      ✓ {item}
                    </li>
                  ))}
                </ul>
                <button onClick={() => { setSelectedPackage(pkg); setBookingOpen(true); }} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Select Package
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div style={{ maxWidth: '720px', marginBottom: '60px' }}>
            {reviews.length === 0 ? (
              <p style={{ color: 'var(--muted-light)', textAlign: 'center', padding: '40px' }}>No reviews yet</p>
            ) : reviews.map(r => (
              <div key={r._id} style={{ padding: '24px 0', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <img src={r.customer?.avatar || `https://i.pravatar.cc/50?u=${r._id}`} alt=""
                    style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: '0.95rem' }}>{r.customer?.name}</strong>
                      <span style={{ color: 'var(--muted-light)', fontSize: '0.78rem' }}>{new Date(r.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</span>
                    </div>
                    <div style={{ color: 'var(--accent)', marginBottom: '8px' }}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</div>
                    <p style={{ color: 'var(--muted-light)', fontSize: '0.9rem', lineHeight: 1.6 }}>{r.comment}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {selectedImg && (
        <div onClick={() => setSelectedImg(null)} style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.92)', zIndex: 9000,
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px',
          cursor: 'zoom-out'
        }}>
          <img src={selectedImg.url} alt={selectedImg.caption}
            style={{ maxWidth: '90vw', maxHeight: '85vh', objectFit: 'contain', borderRadius: 'var(--radius)' }} />
          <div style={{ position: 'absolute', bottom: '32px', color: 'var(--muted-light)', fontSize: '0.9rem' }}>
            {selectedImg.caption} — {selectedImg.category}
          </div>
        </div>
      )}

      {/* Booking Modal */}
      {bookingOpen && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 8000,
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px'
        }} onClick={e => e.target === e.currentTarget && setBookingOpen(false)}>
          <div style={{
            background: '#151210', border: '1px solid rgba(200,145,58,0.25)',
            borderRadius: 'var(--radius-lg)', padding: '36px', width: '100%', maxWidth: '480px',
            maxHeight: '90vh', overflowY: 'auto'
          }}>
            <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: '8px' }}>Book {p.user?.name}</h2>
            {selectedPackage && (
              <div style={{ background: 'rgba(200,145,58,0.1)', border: '1px solid rgba(200,145,58,0.2)', borderRadius: 'var(--radius)', padding: '12px 16px', marginBottom: '20px' }}>
                <strong>{selectedPackage.name}</strong> — ₹{(selectedPackage.price / 1000).toFixed(0)}k · {selectedPackage.duration}
              </div>
            )}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ color: 'var(--muted-light)', fontSize: '0.85rem', display: 'block', marginBottom: '6px' }}>Event Date *</label>
                <input type="date" className="input-field" value={bookingData.eventDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={e => setBookingData(prev => ({ ...prev, eventDate: e.target.value }))} />
              </div>
              <div>
                <label style={{ color: 'var(--muted-light)', fontSize: '0.85rem', display: 'block', marginBottom: '6px' }}>Event Type</label>
                <select className="input-field" value={bookingData.eventType}
                  onChange={e => setBookingData(prev => ({ ...prev, eventType: e.target.value }))}>
                  <option value="">Select type...</option>
                  {['Wedding', 'Engagement', 'Birthday', 'Corporate', 'Fashion Shoot', 'Family Portrait', 'Product Shoot', 'Other'].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label style={{ color: 'var(--muted-light)', fontSize: '0.85rem', display: 'block', marginBottom: '6px' }}>Location</label>
                <input type="text" className="input-field" placeholder="Event location or venue" value={bookingData.location}
                  onChange={e => setBookingData(prev => ({ ...prev, location: e.target.value }))} />
              </div>
              <div>
                <label style={{ color: 'var(--muted-light)', fontSize: '0.85rem', display: 'block', marginBottom: '6px' }}>Message (Optional)</label>
                <textarea className="input-field" rows={3} placeholder="Tell the photographer about your vision..." value={bookingData.message}
                  onChange={e => setBookingData(prev => ({ ...prev, message: e.target.value }))}
                  style={{ resize: 'vertical' }} />
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                <button onClick={() => setBookingOpen(false)} className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
                <button onClick={handleBook} disabled={submitting} className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                  {submitting ? '⏳ Sending...' : '📬 Send Request'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
