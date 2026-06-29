import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { FiEye, FiEyeOff, FiShield } from 'react-icons/fi';

const AdminLogin = () => {
  const { login } = useContext(AuthContext);
  const navigate  = useNavigate();
  const [form, setForm]     = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]   = useState('');

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true); setError('');
    const res = await login(form);
    if (res.success) navigate('/admin');
    else setError(res.message || 'Login failed');
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#111010', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
      <div style={{ width: '100%', maxWidth: '380px' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ width: '52px', height: '52px', background: '#8b6f47', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <FiShield size={24} color="#fff" />
          </div>
          <div style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '22px', color: '#fff', letterSpacing: '0.06em' }}>URBAN THREADS</div>
          <div style={{ fontSize: '10px', letterSpacing: '0.2em', color: '#8b6f47', textTransform: 'uppercase', marginTop: '4px' }}>Admin Panel</div>
        </div>

        <div style={{ background: '#1e1e1e', borderRadius: '8px', padding: '36px', border: '1px solid rgba(255,255,255,0.07)' }}>
          <h2 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '26px', color: '#fff', fontWeight: 300, marginBottom: '6px' }}>Sign In</h2>
          <p style={{ color: '#7a7670', fontSize: '13px', marginBottom: '28px' }}>Access the admin dashboard</p>

          {error && (
            <div style={{ background: 'rgba(176,48,48,0.15)', border: '1px solid rgba(176,48,48,0.4)', borderRadius: '4px', padding: '11px 14px', fontSize: '13px', color: '#e07070', marginBottom: '20px' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '18px' }}>
              <label style={{ display: 'block', fontSize: '10px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#7a7670', marginBottom: '8px' }}>Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="admin@example.com"
                style={{ width: '100%', padding: '11px 14px', background: '#111010', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '4px', color: '#fff', fontSize: '14px', outline: 'none', fontFamily: 'DM Sans, sans-serif', transition: 'border-color 0.18s' }}
                onFocus={e => e.target.style.borderColor = '#8b6f47'}
                onBlur={e  => e.target.style.borderColor = 'rgba(255,255,255,0.12)'}
              />
            </div>
            <div style={{ marginBottom: '28px', position: 'relative' }}>
              <label style={{ display: 'block', fontSize: '10px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#7a7670', marginBottom: '8px' }}>Password</label>
              <input type={showPw ? 'text' : 'password'} name="password" value={form.password} onChange={handleChange} required placeholder="••••••••"
                style={{ width: '100%', padding: '11px 44px 11px 14px', background: '#111010', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '4px', color: '#fff', fontSize: '14px', outline: 'none', fontFamily: 'DM Sans, sans-serif', transition: 'border-color 0.18s' }}
                onFocus={e => e.target.style.borderColor = '#8b6f47'}
                onBlur={e  => e.target.style.borderColor = 'rgba(255,255,255,0.12)'}
              />
              <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: '12px', bottom: '11px', background: 'none', border: 'none', color: '#7a7670', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                {showPw ? <FiEyeOff size={16} /> : <FiEye size={16} />}
              </button>
            </div>
            <button type="submit" disabled={loading} style={{ width: '100%', padding: '13px', background: loading ? '#5a4a35' : '#8b6f47', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: loading ? 'not-allowed' : 'pointer', transition: 'background 0.2s' }}
              onMouseEnter={e => { if (!loading) e.currentTarget.style.background = '#6a5235'; }}
              onMouseLeave={e => { if (!loading) e.currentTarget.style.background = '#8b6f47'; }}
            >
              {loading ? 'Signing in…' : 'Sign In to Admin'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;