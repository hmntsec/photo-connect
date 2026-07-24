import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, API } from '../context/AuthContext';
import toast from 'react-hot-toast';

const SPECIALTIES = ['Wedding', 'Portrait', 'Nature', 'Events', 'Commercial', 'Fashion', 'Sports', 'Architecture', 'Food', 'Travel', 'Street', 'Wildlife'];
const CITIES = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Surat', 'Lucknow', 'Bhopal'];
const STATES = ['Maharashtra', 'Delhi', 'Karnataka', 'Telangana', 'Tamil Nadu', 'Gujarat', 'West Bengal', 'Rajasthan', 'Uttar Pradesh'];

export default function JoinAsPhotographer() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    bio: '', specialties: [],
    city: '', state: '',
    minPrice: '', maxPrice: '',
    experience: '',
    equipment: '',
    languages: '',
    instagram: '', website: '',
    packages: [{ name: 'Basic', description: '', price: '', duration: '', includes: '' }]
  });

  const toggleSpecialty = (s) => {
    setForm(prev => ({
      ...prev,
      specialties: prev.specialties.includes(s)
        ? prev.specialties.filter(x => x !== s)
        : [...prev.specialties, s]
    }));
  };

  const handleSubmit = async () => {
    if (!user) { toast.error('Please login first'); navigate('/login'); return; }
    setLoading(true);
    try {
      const payload = {
        bio: form.bio,
        specialties: form.specialties,
        location: { city: form.city, state: form.state, country: 'India' },
        priceRange: { min: Number(form.minPrice), max: Number(form.maxPrice), currency: 'INR' },
        experience: Number(form.experience),
        equipment: form.equipment.split(',').map(e => e.trim()).filter(Boolean),
        languages: form.languages.split(',').map(l => l.trim()).filter(Boolean),
        socialLinks: { instagram: form.instagram, website: form.website },
        packages: form.packages.map(p => ({
          ...p, price: Number(p.price),
          includes: p.includes.split(',').map(i => i.trim()).filter(Boolean)
        }))
      };
      await API.post('/photographers', payload);
      toast.success('Profile created! Welcome to ShutterFind 🎉');
      navigate('/browse');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create profile');
    } finally {
      setLoading(false);
    }
  };

  const STEPS = ['Basic Info', 'Specialties', 'Pricing', 'Packages'];

  return (
    <div style={{
      minHeight: '100vh', paddingTop: '72px',
      background: 'radial-gradient(ellipse at 50% 0%, rgba(200,145,58,0.06) 0%, transparent 60%), var(--ink)'
    }}>
      <div className="container" style={{ maxWidth: '720px', padding: '60px 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="badge badge-accent" style={{ marginBottom: '16px' }}>📷 Photographer Onboarding</div>
          <h1 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)' }}>Join ShutterFind</h1>
          <p style={{ color: 'var(--muted-light)', marginTop: '12px' }}>Set up your profile and start getting booked</p>
        </div>

        {/* Stepper */}
        <div style={{ display: 'flex', gap: '0', marginBottom: '48px', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '20px', left: '10%', right: '10%', height: '2px', background: 'rgba(255,255,255,0.1)', zIndex: 0 }} />
          <div style={{ position: 'absolute', top: '20px', left: '10%', height: '2px', background: 'var(--accent)', transition: 'width 0.4s', width: `${((step - 1) / 3) * 80}%`, zIndex: 1 }} />
          {STEPS.map((s, i) => (
            <div key={s} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', position: 'relative', zIndex: 2 }}>
              <div style={{
                width: '40px', height: '40px', borderRadius: '50%',
                background: i + 1 <= step ? 'var(--accent)' : 'rgba(255,255,255,0.08)',
                border: `2px solid ${i + 1 <= step ? 'var(--accent)' : 'rgba(255,255,255,0.15)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: i + 1 <= step ? 'var(--ink)' : 'var(--muted-light)',
                fontWeight: 700, fontSize: '0.85rem', transition: 'all 0.3s'
              }}>{i + 1 < step ? '✓' : i + 1}</div>
              <span style={{ fontSize: '0.75rem', color: i + 1 === step ? 'var(--accent)' : 'var(--muted-light)', fontWeight: i + 1 === step ? 600 : 400 }}>{s}</span>
            </div>
          ))}
        </div>

        {/* Step content */}
        <div style={{ background: 'rgba(20,18,16,0.9)', border: '1px solid rgba(200,145,58,0.15)', borderRadius: 'var(--radius-lg)', padding: '36px' }}>
          {step === 1 && (
            <div style={{ display: 'grid', gap: '20px' }}>
              <h2 style={{ marginBottom: '8px' }}>Basic Information</h2>
              <div>
                <label style={{ display: 'block', color: 'var(--muted-light)', fontSize: '0.85rem', marginBottom: '6px' }}>Bio / About You *</label>
                <textarea className="input-field" rows={4} placeholder="Tell clients about your photography style, experience and passion..."
                  value={form.bio} onChange={e => setForm(p => ({ ...p, bio: e.target.value }))} style={{ resize: 'vertical' }} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', color: 'var(--muted-light)', fontSize: '0.85rem', marginBottom: '6px' }}>City *</label>
                  <select className="input-field" value={form.city} onChange={e => setForm(p => ({ ...p, city: e.target.value }))}>
                    <option value="">Select city</option>
                    {CITIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', color: 'var(--muted-light)', fontSize: '0.85rem', marginBottom: '6px' }}>State *</label>
                  <select className="input-field" value={form.state} onChange={e => setForm(p => ({ ...p, state: e.target.value }))}>
                    <option value="">Select state</option>
                    {STATES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', color: 'var(--muted-light)', fontSize: '0.85rem', marginBottom: '6px' }}>Years of Experience</label>
                  <input type="number" className="input-field" placeholder="e.g. 5" min="0" max="50"
                    value={form.experience} onChange={e => setForm(p => ({ ...p, experience: e.target.value }))} />
                </div>
                <div>
                  <label style={{ display: 'block', color: 'var(--muted-light)', fontSize: '0.85rem', marginBottom: '6px' }}>Languages (comma separated)</label>
                  <input type="text" className="input-field" placeholder="Hindi, English, Tamil"
                    value={form.languages} onChange={e => setForm(p => ({ ...p, languages: e.target.value }))} />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', color: 'var(--muted-light)', fontSize: '0.85rem', marginBottom: '6px' }}>Equipment (comma separated)</label>
                <input type="text" className="input-field" placeholder="Canon EOS R5, Sony A7IV, DJI Mavic 3"
                  value={form.equipment} onChange={e => setForm(p => ({ ...p, equipment: e.target.value }))} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', color: 'var(--muted-light)', fontSize: '0.85rem', marginBottom: '6px' }}>Instagram handle</label>
                  <input type="text" className="input-field" placeholder="@yourhandle"
                    value={form.instagram} onChange={e => setForm(p => ({ ...p, instagram: e.target.value }))} />
                </div>
                <div>
                  <label style={{ display: 'block', color: 'var(--muted-light)', fontSize: '0.85rem', marginBottom: '6px' }}>Website URL</label>
                  <input type="text" className="input-field" placeholder="yoursite.com"
                    value={form.website} onChange={e => setForm(p => ({ ...p, website: e.target.value }))} />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 style={{ marginBottom: '8px' }}>Your Specialties</h2>
              <p style={{ color: 'var(--muted-light)', marginBottom: '24px', fontSize: '0.9rem' }}>Select all photography types you offer</p>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {SPECIALTIES.map(s => (
                  <button key={s} onClick={() => toggleSpecialty(s)} style={{
                    padding: '10px 18px', borderRadius: '50px',
                    background: form.specialties.includes(s) ? 'var(--accent)' : 'rgba(255,255,255,0.06)',
                    border: `1.5px solid ${form.specialties.includes(s) ? 'var(--accent)' : 'rgba(255,255,255,0.12)'}`,
                    color: form.specialties.includes(s) ? 'var(--ink)' : 'var(--muted-light)',
                    fontWeight: form.specialties.includes(s) ? 700 : 400,
                    cursor: 'pointer', transition: 'all 0.2s', fontSize: '0.88rem'
                  }}>{s}</button>
                ))}
              </div>
              {form.specialties.length > 0 && (
                <p style={{ color: 'var(--success)', marginTop: '16px', fontSize: '0.85rem' }}>
                  ✓ {form.specialties.length} specialt{form.specialties.length > 1 ? 'ies' : 'y'} selected
                </p>
              )}
            </div>
          )}

          {step === 3 && (
            <div style={{ display: 'grid', gap: '20px' }}>
              <h2 style={{ marginBottom: '8px' }}>Pricing Range</h2>
              <p style={{ color: 'var(--muted-light)', fontSize: '0.9rem', marginBottom: '8px' }}>Set your typical price range (INR). Clients will see "from ₹X"</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', color: 'var(--muted-light)', fontSize: '0.85rem', marginBottom: '6px' }}>Minimum Price (₹)</label>
                  <input type="number" className="input-field" placeholder="e.g. 15000" min="0"
                    value={form.minPrice} onChange={e => setForm(p => ({ ...p, minPrice: e.target.value }))} />
                </div>
                <div>
                  <label style={{ display: 'block', color: 'var(--muted-light)', fontSize: '0.85rem', marginBottom: '6px' }}>Maximum Price (₹)</label>
                  <input type="number" className="input-field" placeholder="e.g. 80000" min="0"
                    value={form.maxPrice} onChange={e => setForm(p => ({ ...p, maxPrice: e.target.value }))} />
                </div>
              </div>
              {form.minPrice && form.maxPrice && (
                <div style={{ background: 'rgba(200,145,58,0.1)', border: '1px solid rgba(200,145,58,0.2)', borderRadius: 'var(--radius)', padding: '16px' }}>
                  <strong style={{ color: 'var(--accent)' }}>Price Range Preview:</strong>
                  <p style={{ color: 'var(--muted-light)', marginTop: '4px', fontSize: '0.9rem' }}>
                    ₹{Number(form.minPrice).toLocaleString()} – ₹{Number(form.maxPrice).toLocaleString()} per project
                  </p>
                </div>
              )}
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 style={{ marginBottom: '8px' }}>Service Packages</h2>
              <p style={{ color: 'var(--muted-light)', marginBottom: '24px', fontSize: '0.9rem' }}>Define the packages you offer to clients</p>
              {form.packages.map((pkg, i) => (
                <div key={i} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 'var(--radius)', padding: '20px', marginBottom: '16px' }}>
                  <h4 style={{ marginBottom: '16px', color: 'var(--accent)' }}>Package {i + 1}</h4>
                  <div style={{ display: 'grid', gap: '12px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                      <input className="input-field" placeholder="Package name (e.g. Basic)" value={pkg.name}
                        onChange={e => { const pkgs = [...form.packages]; pkgs[i].name = e.target.value; setForm(p => ({ ...p, packages: pkgs })); }} />
                      <input type="number" className="input-field" placeholder="Price (₹)" value={pkg.price}
                        onChange={e => { const pkgs = [...form.packages]; pkgs[i].price = e.target.value; setForm(p => ({ ...p, packages: pkgs })); }} />
                    </div>
                    <input className="input-field" placeholder="Short description" value={pkg.description}
                      onChange={e => { const pkgs = [...form.packages]; pkgs[i].description = e.target.value; setForm(p => ({ ...p, packages: pkgs })); }} />
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                      <input className="input-field" placeholder="Duration (e.g. 4 hours)" value={pkg.duration}
                        onChange={e => { const pkgs = [...form.packages]; pkgs[i].duration = e.target.value; setForm(p => ({ ...p, packages: pkgs })); }} />
                      <input className="input-field" placeholder="What's included (comma separated)" value={pkg.includes}
                        onChange={e => { const pkgs = [...form.packages]; pkgs[i].includes = e.target.value; setForm(p => ({ ...p, packages: pkgs })); }} />
                    </div>
                  </div>
                </div>
              ))}
              {form.packages.length < 3 && (
                <button onClick={() => setForm(p => ({ ...p, packages: [...p.packages, { name: '', description: '', price: '', duration: '', includes: '' }] }))}
                  className="btn btn-outline" style={{ fontSize: '0.85rem' }}>+ Add Package</button>
              )}
            </div>
          )}

          {/* Navigation */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '32px' }}>
            {step > 1 ? (
              <button onClick={() => setStep(s => s - 1)} className="btn btn-outline">← Back</button>
            ) : <div />}
            {step < 4 ? (
              <button onClick={() => setStep(s => s + 1)} className="btn btn-primary">Next →</button>
            ) : (
              <button onClick={handleSubmit} disabled={loading} className="btn btn-primary" style={{ padding: '12px 32px' }}>
                {loading ? '⏳ Creating Profile...' : '🚀 Launch Profile'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
