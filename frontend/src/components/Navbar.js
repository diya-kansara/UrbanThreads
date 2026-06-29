import React, { useContext, useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { FiShoppingBag, FiUser, FiMenu, FiX, FiLogOut, FiPackage } from 'react-icons/fi';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { getCartItemsCount } = useContext(CartContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [dropOpen, setDropOpen]   = useState(false);
  const cartCount = getCartItemsCount();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); setDropOpen(false); }, [location]);

  const handleLogout = () => { logout(); navigate('/'); };

  const navLinks = [
    { to: '/products', label: 'Shop' },
    { to: '/products?category=Shirts', label: 'Shirts' },
    { to: '/products?category=Jeans', label: 'Jeans' },
    { to: '/products?category=Jackets', label: 'Jackets' },
  ];

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        height: '72px',
        background: scrolled ? 'rgba(17,16,16,0.97)' : '#111010',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(255,255,255,0.08)',
        transition: 'background 0.3s, border-color 0.3s',
        display: 'flex', alignItems: 'center',
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <span style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '22px', fontWeight: 600, color: '#fff', letterSpacing: '0.06em' }}>
              URBAN THREADS
            </span>
            <span style={{ fontSize: '9px', letterSpacing: '0.22em', color: '#8b6f47', textTransform: 'uppercase', marginTop: '2px' }}>
              Men's Collection
            </span>
          </Link>

          {/* Desktop Nav */}
          <div style={{ display: 'flex', gap: '36px', alignItems: 'center' }}>
            {navLinks.map(l => (
              <Link key={l.to} to={l.to} style={{
                color: '#ccc8c0', fontSize: '12px', letterSpacing: '0.1em',
                textTransform: 'uppercase', fontWeight: 500,
                transition: 'color 0.2s',
                borderBottom: location.pathname === l.to ? '1px solid #8b6f47' : '1px solid transparent',
                paddingBottom: '2px',
              }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = '#ccc8c0'}
              >{l.label}</Link>
            ))}
          </div>

          {/* Right icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            {/* Cart */}
            <Link to="/cart" style={{ position: 'relative', color: '#ccc8c0', display: 'flex', alignItems: 'center' }}
              onMouseEnter={e => e.currentTarget.style.color = '#fff'}
              onMouseLeave={e => e.currentTarget.style.color = '#ccc8c0'}
            >
              <FiShoppingBag size={20} />
              {cartCount > 0 && (
                <span style={{
                  position: 'absolute', top: '-8px', right: '-8px',
                  background: '#8b6f47', color: '#fff',
                  borderRadius: '50%', width: '18px', height: '18px',
                  fontSize: '10px', fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{cartCount}</span>
              )}
            </Link>

            {/* User */}
            {user ? (
              <div style={{ position: 'relative' }}>
                <button onClick={() => setDropOpen(!dropOpen)} style={{
                  background: 'none', border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '4px', padding: '6px 12px',
                  color: '#ccc8c0', display: 'flex', alignItems: 'center', gap: '8px',
                  fontSize: '12px', letterSpacing: '0.04em',
                  transition: 'border-color 0.2s',
                }}>
                  <FiUser size={14} />
                  <span style={{ maxWidth: '90px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.name}</span>
                </button>
                {dropOpen && (
                  <div style={{
                    position: 'absolute', top: 'calc(100% + 10px)', right: 0,
                    background: '#1e1e1e', border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '6px', minWidth: '180px',
                    boxShadow: '0 16px 48px rgba(0,0,0,0.5)',
                    overflow: 'hidden', zIndex: 200,
                  }}>
                    {user.role === 'admin' && (
                      <Link to="/admin" style={dropItemStyle}>
                        <FiPackage size={14} /> Admin Panel
                      </Link>
                    )}
                    <Link to="/orders" style={dropItemStyle}>
                      <FiPackage size={14} /> My Orders
                    </Link>
                    <button onClick={handleLogout} style={{ ...dropItemStyle, width: '100%', textAlign: 'left', borderTop: '1px solid rgba(255,255,255,0.07)', color: '#e07070' }}>
                      <FiLogOut size={14} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <Link to="/login" style={{ color: '#ccc8c0', fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase' }}
                  onMouseEnter={e => e.target.style.color = '#fff'}
                  onMouseLeave={e => e.target.style.color = '#ccc8c0'}
                >Sign In</Link>
                <Link to="/register" style={{
                  background: '#8b6f47', color: '#fff',
                  padding: '8px 18px', borderRadius: '4px',
                  fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600,
                  transition: 'background 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = '#6a5235'}
                  onMouseLeave={e => e.currentTarget.style.background = '#8b6f47'}
                >Join</Link>
              </div>
            )}

            {/* Mobile hamburger */}
            <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: 'none', border: 'none', color: '#ccc8c0', display: 'none' }}>
              {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Click-away to close dropdown */}
      {dropOpen && (
        <div onClick={() => setDropOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 999 }} />
      )}

      {/* Spacer */}
      <div style={{ height: '72px' }} />
    </>
  );
};

const dropItemStyle = {
  display: 'flex', alignItems: 'center', gap: '10px',
  padding: '12px 16px', color: '#ccc8c0',
  fontSize: '13px', background: 'none', border: 'none',
  transition: 'background 0.15s',
  cursor: 'pointer',
};

export default Navbar;