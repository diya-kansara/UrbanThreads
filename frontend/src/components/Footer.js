import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer style={{ background: '#111010', color: '#7a7670', paddingTop: '64px', marginTop: '80px' }}>
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '48px', paddingBottom: '64px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div>
          <div style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '20px', color: '#fff', letterSpacing: '0.06em', marginBottom: '6px' }}>URBAN THREADS</div>
          <div style={{ fontSize: '10px', letterSpacing: '0.22em', color: '#8b6f47', textTransform: 'uppercase', marginBottom: '20px' }}>Men's Collection</div>
          <p style={{ fontSize: '13px', lineHeight: '1.8', maxWidth: '280px' }}>
            Curated men's casual wear built for the modern wardrobe. Quality fabrics, precise fits, everyday confidence.
          </p>
        </div>
        <div>
          <div style={colHead}>Shop</div>
          {['Shirts', 'Jeans', 'T-Shirts', 'Jackets', 'Accessories'].map(c => (
            <Link key={c} to={`/products?category=${c}`} style={footLink}>{c}</Link>
          ))}
        </div>
        <div>
          <div style={colHead}>Account</div>
          {[['Sign In', '/login'], ['Register', '/register'], ['My Orders', '/orders'], ['Cart', '/cart']].map(([l, to]) => (
            <Link key={l} to={to} style={footLink}>{l}</Link>
          ))}
        </div>
        <div>
          <div style={colHead}>Info</div>
          {['About Us', 'Size Guide', 'Returns Policy', 'Privacy Policy', 'Contact'].map(l => (
            <span key={l} style={{ ...footLink, display: 'block', cursor: 'default' }}>{l}</span>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 0', fontSize: '12px' }}>
        <span>© {new Date().getFullYear()} Urban Threads. All rights reserved.</span>
        <span style={{ letterSpacing: '0.06em' }}>Premium Men's Casual Wear</span>
      </div>
    </div>
  </footer>
);

const colHead = { fontSize: '10px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#fff', marginBottom: '16px' };
const footLink = { display: 'block', fontSize: '13px', color: '#7a7670', marginBottom: '10px', transition: 'color 0.2s', cursor: 'pointer' };

export default Footer;