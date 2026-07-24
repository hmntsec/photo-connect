import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', role: 'customer' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) { toast.error('Please fill required fields'); return; }
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      const user = await register(form);
      toast.success(`Welcome to ShutterFind, ${user.name.split(' ')[0]}! 🎉`);
      navigate(form.role === 'photographer' ? '/join' : '/browse');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px',
      background: 'radial-gradient(ellipse at 50% 0%, rgba(200,145,58,0.08) 0%, transparent 60%), var(--ink)'
    }}>
      <div style={{ width: '100%', maxWidth: '460px' }} className="page-enter">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📷</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem' }}>
            Shutter<span style={{ color: 'var(--accent)' }}>Find</span>
          </h1>
          <p style={{ color: 'var(--muted-light)', marginTop: '8px' }}>Create your account</p>
        </div>

        {/* Role selector */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', background: 'rgba(255,255,255,0.04)', borderRadius: '60px', padding: '4px', border: '1px solid rgba(255,255,255,0.08)' }}>
          {['customer', 'photographer'].map(role => (
            <button key={role} onClick={() => setForm(p => ({ ...p, role }))} style={{
              flex: 1, padding: '10px', borderRadius: '50px',
              background: form.role === role ? 'var(--accent)' : 'transparent',
              color: form.role === role ? 'var(--ink)' : 'var(--muted-light)',
              fontWeight: form.role === role ? 700 : 400,
              border: 'none', cursor: 'pointer', transition: 'all 0.2s',
              fontSize: '0.88rem', textTransform: 'capitalize'
            }}>
              {role === 'customer' ? '🧑 ' : '📸 '}{role === 'customer' ? 'Find Photographers' : 'I am a Photographer'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} style={{
          background: 'rgba(20,18,16,0.9)', border: '1px solid rgba(200,145,58,0.15)',
          borderRadius: 'var(--radius-lg)', padding: '32px'
        }}>
          <div style={{ display: 'grid', gap: '18px' }}>
            <div>
              <label style={{ display: 'block', color: 'var(--muted-light)', fontSize: '0.85rem', marginBottom: '6px' }}>Full Name *</label>
              <input type="text" className="input-field" placeholder="Your full name"
                value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
            </div>
            <div>
              <label style={{ display: 'block', color: 'var(--muted-light)', fontSize: '0.85rem', marginBottom: '6px' }}>Email Address *</label>
              <input type="email" className="input-field" placeholder="you@example.com"
                value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
            </div>
            <div>
              <label style={{ display: 'block', color: 'var(--muted-light)', fontSize: '0.85rem', marginBottom: '6px' }}>Phone Number</label>
              <input type="tel" className="input-field" placeholder="+91 98765 43210"
                value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} />
            </div>
            <div>
              <label style={{ display: 'block', color: 'var(--muted-light)', fontSize: '0.85rem', marginBottom: '6px' }}>Password * (min 6 chars)</label>
              <input type="password" className="input-field" placeholder="Create a password"
                value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} />
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', marginTop: '8px' }}>
              {loading ? '⏳ Creating account...' : 'Create Account →'}
            </button>
          </div>
        </form>

        <p style={{ textAlign: 'center', color: 'var(--muted-light)', marginTop: '24px', fontSize: '0.9rem' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 600 }}>Sign in →</Link>
        </p>
      </div>
    </div>
  );
}
