import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { productsAPI } from '../../services/api';
import { CartContext } from '../../context/CartContext';
import { AuthContext } from '../../context/AuthContext';
import Modal from '../../components/Modal';
import { getImageUrl, getCategoryImage } from '../../config/config';
import { FiShoppingBag, FiArrowLeft, FiCheck } from 'react-icons/fi';
import { ProductCard } from './Home';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [product, setProduct]       = useState(null);
  const [related, setRelated]       = useState([]);
  const [loading, setLoading]       = useState(true);
  const [selSize, setSelSize]       = useState('');
  const [selColor, setSelColor]     = useState('');
  const [selImg, setSelImg]         = useState(0);
  const [qty, setQty]               = useState(1);
  const [added, setAdded]           = useState(false);
  const [modal, setModal]           = useState({ isOpen: false, type: 'info', title: '', message: '' });

  useEffect(() => {
    setLoading(true);
    setSelImg(0); setSelSize(''); setSelColor(''); setQty(1); setAdded(false);
    productsAPI.getById(id)
      .then(r => {
        setProduct(r.data);
        if (r.data.sizes?.length)  setSelSize(r.data.sizes[0]);
        if (r.data.colors?.length) setSelColor(r.data.colors[0]);
      })
      .catch(() => navigate('/products'))
      .finally(() => setLoading(false));
    productsAPI.getRelated(id).then(r => setRelated(r.data)).catch(() => {});
  }, [id, navigate]);

  const handleAddToCart = () => {
    if (!user) { navigate('/login'); return; }
    if (!selSize)  { setModal({ isOpen: true, type: 'error', title: 'Select a Size', message: 'Please choose a size before adding to cart.' }); return; }
    if (!selColor) { setModal({ isOpen: true, type: 'error', title: 'Select a Color', message: 'Please choose a color before adding to cart.' }); return; }
    try {
      addToCart(product, selSize, selColor, qty);
      setAdded(true);
      setTimeout(() => setAdded(false), 2500);
    } catch (err) {
      setModal({ isOpen: true, type: 'error', title: 'Error', message: err.message });
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '120px 0' }}><div className="spinner" /></div>;
  if (!product) return null;

  const imgSrc = (idx) => {
    if (product.images && product.images.length > idx) return getImageUrl(product.images[idx]);
    return getCategoryImage(product.category);
  };

  return (
    <>
      <Modal isOpen={modal.isOpen} onClose={() => setModal(m => ({ ...m, isOpen: false }))} type={modal.type} title={modal.title} message={modal.message} />

      <div style={{ padding: '40px 0 80px' }}>
        <div className="container">
          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '40px', fontSize: '12px', color: '#7a7670' }}>
            <Link to="/" style={{ color: '#7a7670' }}>Home</Link>
            <span>/</span>
            <Link to="/products" style={{ color: '#7a7670' }}>Shop</Link>
            <span>/</span>
            <Link to={`/products?category=${product.category}`} style={{ color: '#7a7670' }}>{product.category}</Link>
            <span>/</span>
            <span style={{ color: '#111010' }}>{product.name}</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'start' }}>
            {/* Images */}
            <div>
              <div style={{ position: 'relative', height: '560px', background: '#f5f2ed', borderRadius: '4px', overflow: 'hidden', marginBottom: '12px' }}>
                <img src={imgSrc(selImg)} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                {product.stock === 0 && (
                  <div style={{ position: 'absolute', top: '16px', left: '16px', background: '#b03030', color: '#fff', padding: '5px 12px', borderRadius: '2px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Out of Stock</div>
                )}
              </div>
              {product.images && product.images.length > 1 && (
                <div style={{ display: 'flex', gap: '10px' }}>
                  {product.images.map((_, i) => (
                    <button key={i} onClick={() => setSelImg(i)} style={{ width: '80px', height: '80px', overflow: 'hidden', borderRadius: '4px', border: selImg === i ? '2px solid #8b6f47' : '2px solid transparent', padding: 0, cursor: 'pointer', background: 'none', transition: 'border-color 0.2s' }}>
                      <img src={imgSrc(i)} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div style={{ position: 'sticky', top: '88px' }}>
              <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8b6f47', marginBottom: '10px' }}>{product.category}</p>
              <h1 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '38px', fontWeight: 300, color: '#111010', lineHeight: 1.1, marginBottom: '16px' }}>{product.name}</h1>
              <p style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '32px', fontWeight: 600, color: '#111010', marginBottom: '24px' }}>₹{product.price}</p>
              <p style={{ fontSize: '14px', color: '#555', lineHeight: '1.75', marginBottom: '32px', borderTop: '1px solid #ede9e2', paddingTop: '24px' }}>{product.description}</p>

              {/* Size */}
              {product.sizes?.length > 0 && (
                <div style={{ marginBottom: '24px' }}>
                  <p style={optLabel}>Select Size</p>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {product.sizes.map(s => (
                      <button key={s} onClick={() => setSelSize(s)} style={{ width: '52px', height: '44px', border: selSize === s ? '1.5px solid #111010' : '1.5px solid #d4cfc8', borderRadius: '4px', background: selSize === s ? '#111010' : '#fff', color: selSize === s ? '#fff' : '#3a3a3a', fontSize: '13px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s', fontFamily: 'DM Sans, sans-serif' }}>{s}</button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color */}
              {product.colors?.length > 0 && (
                <div style={{ marginBottom: '24px' }}>
                  <p style={optLabel}>Color — <span style={{ fontWeight: 400, color: '#555' }}>{selColor}</span></p>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {product.colors.map(c => (
                      <button key={c} onClick={() => setSelColor(c)} style={{ padding: '8px 16px', border: selColor === c ? '1.5px solid #111010' : '1.5px solid #d4cfc8', borderRadius: '4px', background: selColor === c ? '#111010' : '#fff', color: selColor === c ? '#fff' : '#3a3a3a', fontSize: '13px', cursor: 'pointer', transition: 'all 0.15s', fontFamily: 'DM Sans, sans-serif' }}>{c}</button>
                    ))}
                  </div>
                </div>
              )}

              {/* Qty */}
              <div style={{ marginBottom: '32px' }}>
                <p style={optLabel}>Quantity</p>
                <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid #d4cfc8', borderRadius: '4px', overflow: 'hidden' }}>
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: '44px', height: '44px', background: '#f5f2ed', border: 'none', fontSize: '18px', cursor: 'pointer', color: '#3a3a3a', fontFamily: 'DM Sans, sans-serif' }}>−</button>
                  <span style={{ width: '56px', textAlign: 'center', fontSize: '15px', fontWeight: 600 }}>{qty}</span>
                  <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} disabled={qty >= product.stock} style={{ width: '44px', height: '44px', background: '#f5f2ed', border: 'none', fontSize: '18px', cursor: qty >= product.stock ? 'not-allowed' : 'pointer', color: qty >= product.stock ? '#bbb' : '#3a3a3a', fontFamily: 'DM Sans, sans-serif' }}>+</button>
                </div>
                <span style={{ marginLeft: '14px', fontSize: '12px', color: product.stock <= 5 ? '#b06020' : '#7a7670' }}>
                  {product.stock === 0 ? 'Out of stock' : product.stock <= 5 ? `Only ${product.stock} left` : `${product.stock} in stock`}
                </span>
              </div>

              {/* Add to Cart */}
              <button onClick={handleAddToCart} disabled={product.stock === 0} style={{
                width: '100%', padding: '16px 24px',
                background: added ? '#2d6a4f' : (product.stock === 0 ? '#d4cfc8' : '#111010'),
                color: '#fff', border: 'none', borderRadius: '4px',
                fontSize: '13px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
                cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                transition: 'background 0.3s',
              }}>
                {added ? <><FiCheck size={16} /> Added to Bag</> : <><FiShoppingBag size={16} /> {product.stock === 0 ? 'Out of Stock' : 'Add to Bag'}</>}
              </button>

              <div style={{ marginTop: '24px', padding: '16px', background: '#f5f2ed', borderRadius: '4px', fontSize: '12px', color: '#7a7670', display: 'flex', gap: '24px' }}>
                <span>🚚 Free shipping on orders ₹999+</span>
                <span>↩️ 30-day returns</span>
              </div>
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div style={{ marginTop: '80px' }}>
              <div style={{ borderTop: '1px solid #ede9e2', paddingTop: '56px', marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                  <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8b6f47', marginBottom: '8px' }}>You May Also Like</p>
                  <h2 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '32px', fontWeight: 300 }}>Related Products</h2>
                </div>
                <Link to={`/products?category=${product.category}`} style={{ fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8b6f47', fontWeight: 600 }}>View All →</Link>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
                {related.map(p => <ProductCard key={p._id} product={p} onClick={() => navigate(`/products/${p._id}`)} />)}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

const optLabel = { fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#3a3a3a', marginBottom: '12px' };

export default ProductDetail;