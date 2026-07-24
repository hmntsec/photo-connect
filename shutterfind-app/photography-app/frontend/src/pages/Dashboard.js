import { useState } from 'react';
import { useAuth, API } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('overview');

  const mockBookings = [
    { id: 'bk1', photographer: 'Arjun Mehta', date: '2025-02-14', type: 'Wedding', status: 'confirmed', amount: 50000 },
    { id: 'bk2', photographer: 'Priya Nair', date: '2025-03-22', type: 'Nature Trip', status: 'pending', amount: 30000 },
    { id: 'bk3', photographer: 'Meera Joshi', date: '2025-01-05', type: 'Fashion', status: 'completed', amount: 45000 },
  ];

  const statusColor = { confirmed: 'success', pending: 'accent', completed: 'success', cancelled: 'danger' };

  return (
    <div style={{ paddingTop: '72px', minHeight: '100vh' }}>
      <div className="container" style={{ padding: '48px 24px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '40px', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{
              width: '72px', height: '72px', borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--accent), var(--accent-dark))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.8rem', fontWeight: 700, color: 'var(--ink)'
            }}>
              {user?.avatar ? <img src={user.avatar} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} /> : user?.name[0]}
            </div>
            <div>
              <h1 style={{ fontSize: '1.8rem' }}>Welcome back, {user?.name.split(' ')[0]}!</h1>
              <div style={{ color: 'var(--muted-light)', marginTop: '4px', fontSize: '0.9rem' }}>
                <span className={`badge badge-${user?.role === 'photographer' ? 'accent' : 'success'}`} style={{ fontSize: '0.7rem' }}>
                  {user?.role === 'photographer' ? '📸 Photographer' : '🧑 Customer'}
                </span>
                <span style={{ marginLeft: '8px' }}>{user?.email}</span>
              </div>
            </div>
          </div>
          <button onClick={logout} className="btn btn-outline" style={{ padding: '10px 20px', color: 'var(--danger)', borderColor: 'rgba(224,82,82,0.3)' }}>
            Logout
          </button>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '4px', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '32px' }}>
          {['overview', 'bookings', 'profile'].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: '10px 20px', background: 'none', border: 'none',
              color: tab === t ? 'var(--accent)' : 'var(--muted-light)',
              borderBottom: `2px solid ${tab === t ? 'var(--accent)' : 'transparent'}`,
              fontWeight: tab === t ? 600 : 400, textTransform: 'capitalize',
              cursor: 'pointer', fontSize: '0.9rem', marginBottom: '-1px', transition: 'all 0.2s'
            }}>{t}</button>
          ))}
        </div>

        {tab === 'overview' && (
          <div>
            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '40px' }}>
              {[
                { icon: '📅', label: 'Total Bookings', val: mockBookings.length },
                { icon: '✅', label: 'Completed', val: mockBookings.filter(b => b.status === 'completed').length },
                { icon: '⏳', label: 'Pending', val: mockBookings.filter(b => b.status === 'pending').length },
                { icon: '💰', label: 'Total Spent', val: `₹${(mockBookings.reduce((sum, b) => sum + b.amount, 0) / 1000).toFixed(0)}k` },
              ].map(stat => (
                <div key={stat.label} className="card" style={{ padding: '24px' }}>
                  <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>{stat.icon}</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--accent)' }}>{stat.val}</div>
                  <div style={{ color: 'var(--muted-light)', fontSize: '0.82rem', marginTop: '4px' }}>{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Quick actions */}
            <h3 style={{ marginBottom: '20px', color: 'var(--muted-light)', fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Quick Actions</h3>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button onClick={() => navigate('/browse')} className="btn btn-primary" style={{ padding: '12px 24px' }}>📸 Find Photographers</button>
              {user?.role === 'photographer' && (
                <button onClick={() => navigate('/join')} className="btn btn-ghost" style={{ padding: '12px 24px' }}>✏️ Edit Profile</button>
              )}
              <button onClick={() => setTab('bookings')} className="btn btn-outline" style={{ padding: '12px 24px' }}>📋 View Bookings</button>
            </div>
          </div>
        )}

        {tab === 'bookings' && (
          <div>
            <h2 style={{ marginBottom: '24px' }}>Your Bookings</h2>
            {mockBookings.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px', color: 'var(--muted-light)' }}>
                <div style={{ fontSize: '3rem', marginBottom: '12px' }}>📋</div>
                <p>No bookings yet</p>
                <button onClick={() => navigate('/browse')} className="btn btn-primary" style={{ marginTop: '20px' }}>Browse Photographers</button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {mockBookings.map(b => (
                  <div key={b.id} className="card" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                      <strong style={{ fontSize: '1rem' }}>{b.photographer}</strong>
                      <div style={{ color: 'var(--muted-light)', fontSize: '0.85rem', marginTop: '4px' }}>
                        📅 {new Date(b.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                        &nbsp;·&nbsp; 🎯 {b.type}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <span style={{ fontWeight: 700, color: 'var(--accent)' }}>₹{(b.amount / 1000).toFixed(0)}k</span>
                      <span className={`badge badge-${statusColor[b.status]}`}>{b.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'profile' && (
          <div style={{ maxWidth: '500px' }}>
            <h2 style={{ marginBottom: '24px' }}>Profile Settings</h2>
            <div className="card" style={{ padding: '28px' }}>
              <div style={{ display: 'grid', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', color: 'var(--muted-light)', fontSize: '0.85rem', marginBottom: '6px' }}>Full Name</label>
                  <input className="input-field" defaultValue={user?.name} readOnly style={{ opacity: 0.7 }} />
                </div>
                <div>
                  <label style={{ display: 'block', color: 'var(--muted-light)', fontSize: '0.85rem', marginBottom: '6px' }}>Email</label>
                  <input className="input-field" defaultValue={user?.email} readOnly style={{ opacity: 0.7 }} />
                </div>
                <div>
                  <label style={{ display: 'block', color: 'var(--muted-light)', fontSize: '0.85rem', marginBottom: '6px' }}>Phone</label>
                  <input className="input-field" defaultValue={user?.phone || ''} placeholder="+91 98765 43210" />
                </div>
                <button className="btn btn-primary" style={{ justifyContent: 'center' }}
                  onClick={() => toast.success('Profile updated!')}>
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
