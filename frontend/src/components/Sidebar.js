import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiGrid, FiPackage, FiUsers, FiShoppingBag, FiLogOut } from 'react-icons/fi';

const items = [
  { path: '/admin',         icon: FiGrid,       label: 'Dashboard' },
  { path: '/admin/products',icon: FiPackage,    label: 'Products' },
  { path: '/admin/users',   icon: FiUsers,      label: 'Users' },
  { path: '/admin/orders',  icon: FiShoppingBag,label: 'Orders' },
];

const Sidebar = ({ onLogout }) => {
  const { pathname } = useLocation();
  return (
    <aside style={{
      width: '240px', minHeight: '100vh',
      background: '#111010', color: '#7a7670',
      display: 'flex', flexDirection: 'column',
      position: 'fixed', left: 0, top: 0,
      borderRight: '1px solid rgba(255,255,255,0.06)',
    }}>
      <div style={{ padding: '28px 24px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '18px', color: '#fff', letterSpacing: '0.05em' }}>URBAN THREADS</div>
        <div style={{ fontSize: '9px', letterSpacing: '0.2em', color: '#8b6f47', textTransform: 'uppercase', marginTop: '3px' }}>Admin Panel</div>
      </div>

      <nav style={{ flex: 1, padding: '20px 12px' }}>
        {items.map(({ path, icon: Icon, label }) => {
          const active = pathname === path;
          return (
            <Link key={path} to={path} style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              padding: '11px 14px', borderRadius: '6px', marginBottom: '4px',
              color: active ? '#fff' : '#7a7670',
              background: active ? 'rgba(139,111,71,0.18)' : 'transparent',
              fontSize: '13px', fontWeight: active ? 600 : 400,
              transition: 'background 0.18s, color 0.18s',
              borderLeft: active ? '2px solid #8b6f47' : '2px solid transparent',
            }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.color = '#7a7670'; }}
            >
              <Icon size={16} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      <div style={{ padding: '16px 12px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <button onClick={onLogout} style={{
          display: 'flex', alignItems: 'center', gap: '12px',
          padding: '11px 14px', width: '100%', borderRadius: '6px',
          background: 'none', border: 'none', color: '#b06060',
          fontSize: '13px', cursor: 'pointer', transition: 'background 0.18s',
        }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(176,96,96,0.12)'}
          onMouseLeave={e => e.currentTarget.style.background = 'none'}
        >
          <FiLogOut size={16} /><span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;