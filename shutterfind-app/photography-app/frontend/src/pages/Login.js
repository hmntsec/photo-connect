import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { toast.error('Please fill all fields'); return; }
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name.split(' ')[0]}!`);
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (type) => {
    if (type === 'customer') setForm({ email: 'customer@demo.com', password: 'demo123' });
    else setForm({ email: 'photographer@demo.com', password: 'demo123' });
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px',
      background: 'radial-gradient(ellipse at 50% 0%, rgba(200,145,58,0.08) 0%, transparent 60%), var(--ink)'
    }}>
      <div style={{ width: '100%', maxWidth: '420px' }} className="page-enter">
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📷</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem' }}>
            Shutter<span style={{ color: 'var(--accent)' }}>Find</span>
          </h1>
          <p style={{ color: 'var(--muted-light)', marginTop: '8px' }}>Sign in to your account</p>
        </div>

        {/* Demo buttons */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
          <button onClick={() => fillDemo('customer')} style={{
            flex: 1, padding: '10px', borderRadius: 'var(--radius)',
            background: 'rgba(76,175,125,0.1)', border: '1px solid rgba(76,175,125,0.3)',
            color: 'var(--success)', fontSize: '0.8rem', cursor: 'pointer'
          }}>🧑 Demo Customer</button>
          <button onClick={() => fillDemo('photographer')} style={{
            flex: 1, padding: '10px', borderRadius: 'var(--radius)',
            background: 'rgba(200,145,58,0.1)', border: '1px solid rgba(200,145,58,0.3)',
            color: 'var(--accent)', fontSize: '0.8rem', cursor: 'pointer'
          }}>📸 Demo Photographer</button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{
          background: 'rgba(20,18,16,0.9)', border: '1px solid rgba(200,145,58,0.15)',
          borderRadius: 'var(--radius-lg)', padding: '32px'
        }}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', color: 'var(--muted-light)', fontSize: '0.85rem', marginBottom: '8px', fontWeight: 500 }}>
              Email Address
            </label>
            <input type="email" className="input-field" placeholder="you@example.com"
              value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
          </div>

          <div style={{ marginBottom: '28px' }}>
            <label style={{ display: 'block', color: 'var(--muted-light)', fontSize: '0.85rem', marginBottom: '8px', fontWeight: 500 }}>
              Password
            </label>
            <input type="password" className="input-field" placeholder="••••••••"
              value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} />
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px' }}>
            {loading ? '⏳ Signing in...' : 'Sign In →'}
          </button>
        </form>

        <p style={{ textAlign: 'center', color: 'var(--muted-light)', marginTop: '24px', fontSize: '0.9rem' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: 'var(--accent)', fontWeight: 600 }}>Create one →</Link>
        </p>
      </div>
    </div>
  );
}
