import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { AuthContext } from '../../context/AuthContext';
import { getImageUrl, getCategoryImage } from '../../config/config';
import { FiTrash2, FiPlus, FiMinus, FiArrowRight } from 'react-icons/fi';
import { toast } from 'react-toastify';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleQty = (item, delta) => {
    try { updateQuantity(item.product._id, item.size, item.color, item.quantity + delta); }
    catch (e) { toast.error(e.message); }
  };

  if (cartItems.length === 0) return (
    <div style={{ minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 20px', textAlign: 'center' }}>
      <div style={{ fontSize: '64px', marginBottom: '24px', opacity: 0.2 }}>🛍️</div>
      <h2 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '36px', fontWeight: 300, marginBottom: '12px' }}>Your bag is empty</h2>
      <p style={{ color: '#7a7670', fontSize: '14px', marginBottom: '36px' }}>Looks like you haven't added anything yet.</p>
      <Link to="/products" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#111010', color: '#fff', padding: '14px 32px', borderRadius: '4px', fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
        Continue Shopping <FiArrowRight size={14} />
      </Link>
    </div>
  );

  const subtotal = getCartTotal();
  const shipping  = subtotal >= 999 ? 0 : 99;
  const total     = subtotal + shipping;

  return (
    <div style={{ padding: '48px 0 80px' }}>
      <div className="container">
        <h1 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '42px', fontWeight: 300, marginBottom: '8px' }}>Shopping Bag</h1>
        <p style={{ color: '#7a7670', fontSize: '13px', marginBottom: '40px' }}>{cartItems.reduce((t, i) => t + i.quantity, 0)} item(s)</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '40px', alignItems: 'start' }}>
          {/* Items */}
          <div>
            {cartItems.map((item, idx) => {
              const img = item.product.images?.length ? getImageUrl(item.product.images[0]) : getCategoryImage(item.product.category);
              return (
                <div key={idx} style={{ display: 'grid', gridTemplateColumns: '120px 1fr auto', gap: '24px', padding: '24px 0', borderBottom: '1px solid #ede9e2', alignItems: 'center' }}>
                  <div style={{ width: '120px', height: '140px', borderRadius: '4px', overflow: 'hidden', background: '#f5f2ed' }}>
                    <img src={img} alt={item.product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div>
                    <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#8b6f47', marginBottom: '6px' }}>{item.product.category}</p>
                    <Link to={`/products/${item.product._id}`} style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '20px', fontWeight: 400, color: '#111010', display: 'block', marginBottom: '8px' }}>{item.product.name}</Link>
                    <p style={{ fontSize: '13px', color: '#7a7670', marginBottom: '16px' }}>Size: {item.size} · Color: {item.color}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <button onClick={() => handleQty(item, -1)} style={qtyBtn}><FiMinus size={12} /></button>
                      <span style={{ fontSize: '15px', fontWeight: 600, minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                      <button onClick={() => handleQty(item, 1)} disabled={item.quantity >= item.product.stock} style={{ ...qtyBtn, opacity: item.quantity >= item.product.stock ? 0.4 : 1 }}><FiPlus size={12} /></button>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '16px' }}>
                    <span style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '22px', fontWeight: 600 }}>₹{(item.product.price * item.quantity).toFixed(0)}</span>
                    <button onClick={() => removeFromCart(item.product._id, item.size, item.color)} style={{ background: 'none', border: 'none', color: '#b03030', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
                      <FiTrash2 size={14} /> Remove
                    </button>
                  </div>
                </div>
              );
            })}
            <div style={{ paddingTop: '16px', display: 'flex', justifyContent: 'space-between' }}>
              <Link to="/products" style={{ fontSize: '12px', color: '#8b6f47', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>← Continue Shopping</Link>
              <button onClick={clearCart} style={{ background: 'none', border: 'none', fontSize: '12px', color: '#b03030', cursor: 'pointer', fontWeight: 600 }}>Clear Bag</button>
            </div>
          </div>

          {/* Summary */}
          <div style={{ background: '#fff', border: '1px solid #ede9e2', borderRadius: '4px', padding: '32px', position: 'sticky', top: '88px' }}>
            <h2 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '24px', fontWeight: 600, marginBottom: '24px' }}>Order Summary</h2>
            <div style={{ borderTop: '1px solid #ede9e2', paddingTop: '20px' }}>
              <Row label="Subtotal" value={`₹${subtotal.toFixed(0)}`} />
              <Row label="Shipping" value={shipping === 0 ? 'Free' : `₹${shipping}`} />
              {shipping > 0 && <p style={{ fontSize: '11px', color: '#7a7670', marginTop: '-8px', marginBottom: '12px' }}>Add ₹{(999 - subtotal).toFixed(0)} more for free shipping</p>}
            </div>
            <div style={{ borderTop: '2px solid #111010', paddingTop: '16px', marginTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
              <span style={{ fontSize: '14px', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Total</span>
              <span style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '28px', fontWeight: 700 }}>₹{total.toFixed(0)}</span>
            </div>
            <button onClick={() => { if (!user) { navigate('/login'); return; } navigate('/checkout'); }}
              style={{ width: '100%', padding: '15px', background: '#111010', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', transition: 'background 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.background = '#8b6f47'}
              onMouseLeave={e => e.currentTarget.style.background = '#111010'}
            >
              Checkout <FiArrowRight size={15} />
            </button>
            <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '12px', color: '#7a7670' }}>🔒 Secure checkout · Free returns</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Row = ({ label, value }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px', fontSize: '14px' }}>
    <span style={{ color: '#7a7670' }}>{label}</span>
    <span style={{ fontWeight: 500 }}>{value}</span>
  </div>
);

const qtyBtn = { width: '32px', height: '32px', border: '1px solid #d4cfc8', borderRadius: '4px', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3a3a3a', transition: 'border-color 0.15s' };

export default Cart;