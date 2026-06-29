import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { productsAPI } from '../../services/api';
import { getImageUrl, getCategoryImage } from '../../config/config';
import { FiArrowRight, FiStar } from 'react-icons/fi';

const HERO_IMG = 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=1600&q=90';

const categories = [
  { name: 'Shirts',      img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80' },
  { name: 'Jeans',       img: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80' },
  { name: 'T-Shirts',    img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80' },
  { name: 'Jackets',     img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80' },
];

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading]   = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    productsAPI.getAll({ featured: 'true' })
      .then(r => setFeatured(r.data.slice(0, 8)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* ── Hero ── */}
      <section style={{ position: 'relative', height: 'calc(100vh - 72px)', overflow: 'hidden', background: '#0a0a0a' }}>
        <img src={HERO_IMG} alt="hero" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.45 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(17,16,16,0.9) 40%, rgba(17,16,16,0.3))' }} />
        <div className="container" style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center' }}>
          <div style={{ maxWidth: '540px' }}>
            <p style={{ fontSize: '11px', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#8b6f47', marginBottom: '20px', fontWeight: 600 }}>
              New Season Collection
            </p>
            <h1 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: 'clamp(52px, 7vw, 90px)', fontWeight: 300, color: '#fff', lineHeight: 1.05, marginBottom: '24px' }}>
              Dressed<br />
              <em style={{ fontStyle: 'italic' }}>For Every</em><br />
              Occasion
            </h1>
            <p style={{ color: '#9a9690', fontSize: '15px', lineHeight: '1.7', marginBottom: '40px', maxWidth: '380px' }}>
              Premium men's casual wear crafted from quality fabrics. Timeless styles for the modern wardrobe.
            </p>
            <div style={{ display: 'flex', gap: '16px' }}>
              <Link to="/products" style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px',
                background: '#8b6f47', color: '#fff',
                padding: '14px 32px', borderRadius: '4px',
                fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
                transition: 'background 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.background = '#6a5235'}
                onMouseLeave={e => e.currentTarget.style.background = '#8b6f47'}
              >
                Shop Now <FiArrowRight size={15} />
              </Link>
              <Link to="/products?category=Jackets" style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px',
                border: '1px solid rgba(255,255,255,0.25)', color: '#fff',
                padding: '14px 32px', borderRadius: '4px',
                fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
                transition: 'border-color 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.6)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'}
              >
                New Arrivals
              </Link>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(17,16,16,0.7)', backdropFilter: 'blur(12px)', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'center', gap: '80px', padding: '20px 0' }}>
              {[['500+', 'Products'], ['Free', 'Shipping ₹999+'], ['Easy', 'Returns'], ['Premium', 'Quality']].map(([v, l]) => (
                <div key={l} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '20px', color: '#fff', fontWeight: 600 }}>{v}</div>
                  <div style={{ fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#7a7670', marginTop: '2px' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section style={{ padding: '96px 0 80px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px' }}>
            <div>
              <p style={eyebrow}>Browse by Category</p>
              <h2 style={sectionHead}>Shop The Collection</h2>
            </div>
            <Link to="/products" style={{ fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8b6f47', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
              View All <FiArrowRight size={14} />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
            {categories.map(cat => (
              <Link key={cat.name} to={`/products?category=${cat.name}`} style={{ position: 'relative', overflow: 'hidden', borderRadius: '4px', height: '360px', display: 'block', background: '#1e1e1e' }}
                onMouseEnter={e => { e.currentTarget.querySelector('img').style.transform = 'scale(1.06)'; e.currentTarget.querySelector('.overlay').style.opacity = '1'; }}
                onMouseLeave={e => { e.currentTarget.querySelector('img').style.transform = 'scale(1)'; e.currentTarget.querySelector('.overlay').style.opacity = '0'; }}
              >
                <img src={cat.img} alt={cat.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease', opacity: 0.75 }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(17,16,16,0.85) 0%, rgba(17,16,16,0.1) 60%)' }} />
                <div className="overlay" style={{ position: 'absolute', inset: 0, background: 'rgba(139,111,71,0.15)', opacity: 0, transition: 'opacity 0.3s' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, padding: '24px' }}>
                  <div style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '26px', color: '#fff', fontWeight: 400, marginBottom: '4px' }}>{cat.name}</div>
                  <div style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#8b6f47', fontWeight: 600 }}>Shop Now →</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Marquee banner ── */}
      <div style={{ background: '#8b6f47', padding: '14px 0', overflow: 'hidden' }}>
        <div style={{ display: 'flex', gap: '60px', animation: 'marquee 20s linear infinite', whiteSpace: 'nowrap', width: 'max-content' }}>
          {Array(8).fill(['FREE SHIPPING', 'PREMIUM QUALITY', 'EASY RETURNS', 'NEW ARRIVALS', 'MEN\'S FASHION']).flat().map((t, i) => (
            <span key={i} style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#fff', fontWeight: 600 }}>
              {t} <span style={{ color: 'rgba(255,255,255,0.4)', margin: '0 10px' }}>✦</span>
            </span>
          ))}
        </div>
        <style>{`@keyframes marquee { 0% { transform: translateX(0) } 100% { transform: translateX(-50%) } }`}</style>
      </div>

      {/* ── Featured Products ── */}
      <section style={{ padding: '96px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <p style={eyebrow}>Handpicked for you</p>
            <h2 style={sectionHead}>Featured Products</h2>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px 0' }}><div className="spinner" /></div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
              {featured.map(p => <ProductCard key={p._id} product={p} onClick={() => navigate(`/products/${p._id}`)} />)}
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: '56px' }}>
            <Link to="/products" style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              border: '1.5px solid #8b6f47', color: '#8b6f47',
              padding: '13px 36px', borderRadius: '4px',
              fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = '#8b6f47'; e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = '#8b6f47'; }}
            >
              View All Products <FiArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Brand promise ── */}
      <section style={{ background: '#1e1e1e', padding: '80px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '48px', textAlign: 'center' }}>
            {[
              ['🧵', 'Premium Fabrics', 'Every piece made from carefully sourced, durable materials that look good and feel better.'],
              ['📦', 'Fast Delivery', 'Orders dispatched within 24 hours. Track your shipment in real time.'],
              ['↩️', 'Easy Returns', '30-day hassle-free return policy. No questions asked.'],
            ].map(([icon, title, desc]) => (
              <div key={title}>
                <div style={{ fontSize: '36px', marginBottom: '16px' }}>{icon}</div>
                <div style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '20px', color: '#fff', marginBottom: '12px', fontWeight: 600 }}>{title}</div>
                <p style={{ fontSize: '13px', color: '#7a7670', lineHeight: '1.7' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export const ProductCard = ({ product, onClick }) => {
  const [hovered, setHovered] = useState(false);
  const imgSrc = product.images && product.images.length > 0
    ? getImageUrl(product.images[0])
    : getCategoryImage(product.category);

  return (
    <div onClick={onClick} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ background: '#fff', borderRadius: '4px', overflow: 'hidden', cursor: 'pointer', boxShadow: hovered ? '0 12px 40px rgba(17,16,16,0.14)' : '0 2px 12px rgba(17,16,16,0.06)', transition: 'box-shadow 0.3s, transform 0.3s', transform: hovered ? 'translateY(-4px)' : 'none' }}
    >
      <div style={{ position: 'relative', height: '320px', overflow: 'hidden', background: '#f5f2ed' }}>
        <img src={imgSrc} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s', transform: hovered ? 'scale(1.06)' : 'scale(1)' }} />
        {product.stock === 0 && (
          <div style={{ position: 'absolute', top: '12px', left: '12px', background: '#b03030', color: '#fff', fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '4px 10px', borderRadius: '2px' }}>Out of Stock</div>
        )}
        {product.featured && product.stock > 0 && (
          <div style={{ position: 'absolute', top: '12px', left: '12px', background: '#8b6f47', color: '#fff', fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '4px 10px', borderRadius: '2px' }}>Featured</div>
        )}
      </div>
      <div style={{ padding: '18px 20px' }}>
        <p style={{ fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#8b6f47', fontWeight: 600, marginBottom: '6px' }}>{product.category}</p>
        <h3 style={{ fontSize: '16px', fontWeight: 500, color: '#111010', marginBottom: '8px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{product.name}</h3>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '20px', fontWeight: 600, color: '#111010' }}>₹{product.price}</span>
          {product.rating > 0 && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#7a7670' }}>
              <FiStar size={12} style={{ color: '#8b6f47' }} /> {product.rating.toFixed(1)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

const eyebrow = { fontSize: '11px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8b6f47', marginBottom: '10px' };
const sectionHead = { fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 300, color: '#111010', lineHeight: 1.15 };

export default Home;