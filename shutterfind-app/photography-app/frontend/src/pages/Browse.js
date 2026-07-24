import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { API } from '../context/AuthContext';
import PhotographerCard from '../components/PhotographerCard';

const CITIES = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Surat'];
const SPECIALTIES = ['Wedding', 'Portrait', 'Nature', 'Events', 'Commercial', 'Fashion', 'Sports', 'Architecture', 'Food', 'Travel', 'Street', 'Wildlife'];

export default function Browse() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [photographers, setPhotographers] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    city: searchParams.get('city') || '',
    specialty: searchParams.get('specialty') || '',
    search: searchParams.get('search') || '',
    available: '',
    minPrice: '',
    maxPrice: '',
  });
  const [page, setPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const fetchPhotographers = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ ...filters, page, limit: 12 });
      Object.keys(filters).forEach(k => !filters[k] && params.delete(k));
      const res = await API.get(`/photographers?${params}`);
      setPhotographers(res.data.photographers);
      setTotal(res.data.total);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPhotographers(); }, [filters, page]);

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({ city: '', specialty: '', search: '', available: '', minPrice: '', maxPrice: '' });
    setPage(1);
  };

  const activeFilterCount = Object.values(filters).filter(v => v).length;

  return (
    <div style={{ paddingTop: '72px', minHeight: '100vh' }}>
      {/* Top bar */}
      <div style={{
        background: 'rgba(14,12,10,0.95)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(200,145,58,0.15)',
        padding: '16px 24px',
        display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap',
        position: 'sticky', top: '72px', zIndex: 100
      }}>
        <input
          className="input-field"
          style={{ flex: 1, minWidth: '200px', maxWidth: '320px', borderRadius: '50px', padding: '10px 18px' }}
          placeholder="🔍 Search photographers..."
          value={filters.search}
          onChange={e => updateFilter('search', e.target.value)}
        />
        <select className="input-field" style={{ width: '160px', borderRadius: '50px', padding: '10px 16px' }}
          value={filters.city} onChange={e => updateFilter('city', e.target.value)}>
          <option value="">📍 All Cities</option>
          {CITIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <select className="input-field" style={{ width: '160px', borderRadius: '50px', padding: '10px 16px' }}
          value={filters.specialty} onChange={e => updateFilter('specialty', e.target.value)}>
          <option value="">🎨 All Styles</option>
          {SPECIALTIES.map(s => <option key={s}>{s}</option>)}
        </select>
        <select className="input-field" style={{ width: '150px', borderRadius: '50px', padding: '10px 16px' }}
          value={filters.available} onChange={e => updateFilter('available', e.target.value)}>
          <option value="">⚡ Availability</option>
          <option value="true">Available Now</option>
        </select>
        {activeFilterCount > 0 && (
          <button onClick={clearFilters} style={{
            background: 'rgba(224,82,82,0.1)', border: '1px solid rgba(224,82,82,0.3)',
            color: 'var(--danger)', borderRadius: '50px', padding: '10px 16px',
            fontSize: '0.85rem', cursor: 'pointer'
          }}>✕ Clear ({activeFilterCount})</button>
        )}
        <span style={{ marginLeft: 'auto', color: 'var(--muted-light)', fontSize: '0.85rem' }}>
          {loading ? '...' : `${total} photographers`}
        </span>
      </div>

      {/* Grid */}
      <div className="container" style={{ padding: '40px 24px' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px' }}>
            <div className="spinner" />
            <p style={{ color: 'var(--muted-light)', marginTop: '16px' }}>Finding photographers...</p>
          </div>
        ) : photographers.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px' }}>
            <div style={{ fontSize: '4rem', marginBottom: '16px' }}>📷</div>
            <h3 style={{ marginBottom: '8px' }}>No photographers found</h3>
            <p style={{ color: 'var(--muted-light)' }}>Try adjusting your filters</p>
            <button onClick={clearFilters} className="btn btn-outline" style={{ marginTop: '24px' }}>Clear Filters</button>
          </div>
        ) : (
          <>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '24px',
              marginBottom: '48px'
            }}>
              {photographers.map(p => <PhotographerCard key={p._id} photographer={p} />)}
            </div>

            {/* Pagination */}
            {total > 12 && (
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
                {Array.from({ length: Math.ceil(total / 12) }, (_, i) => i + 1).map(n => (
                  <button key={n} onClick={() => setPage(n)} style={{
                    width: '40px', height: '40px', borderRadius: '50%',
                    background: n === page ? 'var(--accent)' : 'rgba(255,255,255,0.06)',
                    border: n === page ? 'none' : '1px solid rgba(255,255,255,0.1)',
                    color: n === page ? 'var(--ink)' : 'var(--paper)',
                    fontWeight: n === page ? 700 : 400,
                    cursor: 'pointer', transition: 'all 0.2s'
                  }}>{n}</button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
