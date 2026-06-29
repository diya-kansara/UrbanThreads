import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { FiEye, FiEyeOff } from 'react-icons/fi';

const BG = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80';

const Login = () => {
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
    if (res.success) navigate('/');
    else setError(res.message || 'Login failed');
    setLoading(false);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '100vh' }}>
      {/* Left: image */}
      <div style={{ position: 'relative', overflow: 'hidden', background: '#111010' }}>
        <img src={BG} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '48px' }}>
          <p style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '36px', color: '#fff', fontWeight: 300, lineHeight: 1.2, marginBottom: '12px' }}>
            Style is a way<br /><em>to say who you are</em>
          </p>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>— without having to speak</p>
        </div>
      </div>

      {/* Right: form */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 40px', background: '#faf8f5' }}>
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <Link to="/" style={{ display: 'block', fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '18px', color: '#111010', letterSpacing: '0.06em', marginBottom: '48px' }}>
            URBAN THREADS
          </Link>
          <h1 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '32px', fontWeight: 300, marginBottom: '8px' }}>Welcome back</h1>
          <p style={{ color: '#7a7670', fontSize: '14px', marginBottom: '36px' }}>Sign in to your account</p>

          {error && (
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '4px', padding: '12px 16px', fontSize: '13px', color: '#b03030', marginBottom: '20px' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="you@example.com" />
            </div>
            <div className="form-group" style={{ position: 'relative' }}>
              <label>Password</label>
              <input type={showPw ? 'text' : 'password'} name="password" value={form.password} onChange={handleChange} required placeholder="••••••••" style={{ paddingRight: '44px' }} />
              <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: '12px', bottom: '11px', background: 'none', border: 'none', color: '#aaa', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                {showPw ? <FiEyeOff size={16} /> : <FiEye size={16} />}
              </button>
            </div>

            <button type="submit" disabled={loading} style={{ width: '100%', padding: '14px', background: loading ? '#bbb' : '#111010', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '13px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: loading ? 'not-allowed' : 'pointer', marginTop: '8px', transition: 'background 0.2s' }}
              onMouseEnter={e => { if (!loading) e.currentTarget.style.background = '#8b6f47'; }}
              onMouseLeave={e => { if (!loading) e.currentTarget.style.background = '#111010'; }}
            >
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '28px', fontSize: '14px', color: '#7a7670' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#8b6f47', fontWeight: 600 }}>Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;