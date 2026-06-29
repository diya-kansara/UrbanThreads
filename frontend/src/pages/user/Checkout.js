import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { AuthContext } from '../../context/AuthContext';
import { ordersAPI } from '../../services/api';
import { toast } from 'react-toastify';
import { getImageUrl, getCategoryImage } from '../../config/config';
import { FiLock, FiCheck } from 'react-icons/fi';

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.name || '', phone: user?.phone || '',
    street: user?.address?.street || '', city: user?.address?.city || '',
    state: user?.address?.state || '', zipCode: user?.address?.zipCode || '',
    country: user?.address?.country || 'India', paymentMethod: 'COD',
  });
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1=address, 2=payment

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const subtotal = getCartTotal();
  const shipping  = subtotal >= 999 ? 0 : 99;
  const total     = subtotal + shipping;

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const orderData = {
        orderItems: cartItems.map(i => ({
          product: i.product._id, name: i.product.name,
          image: i.product.images?.[0] || '',
          price: i.product.price, quantity: i.quantity, size: i.size, color: i.color,
        })),
        shippingAddress: { name: form.name, phone: form.phone, street: form.street, city: form.city, state: form.state, zipCode: form.zipCode, country: form.country },
        paymentMethod: form.paymentMethod,
        itemsPrice: subtotal, shippingPrice: shipping, totalPrice: total,
      };
      const res = await ordersAPI.create(orderData);
      clearCart();
      toast.success('Order placed successfully!');
      navigate(`/orders/${res.data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally { setLoading(false); }
  };

  if (cartItems.length === 0) {
    navigate('/products'); return null;
  }

  return (
    <div style={{ padding: '48px 0 80px', background: '#faf8f5', minHeight: '100vh' }}>
      <div className="container">
        <h1 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '42px', fontWeight: 300, marginBottom: '8px' }}>Checkout</h1>
        <p style={{ color: '#7a7670', fontSize: '13px', marginBottom: '48px', display: 'flex', alignItems: 'center', gap: '6px' }}><FiLock size={12} /> Secure checkout</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '48px', alignItems: 'start' }}>
          {/* Form */}
          <form onSubmit={handleSubmit}>
            {/* Shipping */}
            <div style={{ background: '#fff', borderRadius: '4px', padding: '32px', marginBottom: '20px', border: '1px solid #ede9e2' }}>
              <h2 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '22px', fontWeight: 600, marginBottom: '24px' }}>Shipping Address</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ gridColumn: '1/-1' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>Full Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} required />
                  </div>
                </div>
                <div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>Phone *</label>
                    <input name="phone" value={form.phone} onChange={handleChange} required />
                  </div>
                </div>
                <div style={{ gridColumn: '1/-1', marginTop: '16px' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>Street Address *</label>
                    <input name="street" value={form.street} onChange={handleChange} required />
                  </div>
                </div>
                <div style={{ marginTop: '16px' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>City *</label>
                    <input name="city" value={form.city} onChange={handleChange} required />
                  </div>
                </div>
                <div style={{ marginTop: '16px' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>State *</label>
                    <input name="state" value={form.state} onChange={handleChange} required />
                  </div>
                </div>
                <div style={{ marginTop: '16px' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>PIN Code *</label>
                    <input name="zipCode" value={form.zipCode} onChange={handleChange} required />
                  </div>
                </div>
                <div style={{ marginTop: '16px' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>Country *</label>
                    <input name="country" value={form.country} onChange={handleChange} required />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment */}
            <div style={{ background: '#fff', borderRadius: '4px', padding: '32px', border: '1px solid #ede9e2', marginBottom: '24px' }}>
              <h2 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '22px', fontWeight: 600, marginBottom: '24px' }}>Payment Method</h2>
              {[['COD', 'Cash on Delivery', 'Pay when your order arrives at your door.'], ['Online', 'Online Payment', 'Pay securely via UPI, card or net banking. (Demo)']].map(([val, label, desc]) => (
                <label key={val} onClick={() => setForm(f => ({ ...f, paymentMethod: val }))}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', padding: '16px', borderRadius: '4px', border: form.paymentMethod === val ? '1.5px solid #111010' : '1.5px solid #ede9e2', marginBottom: '12px', cursor: 'pointer', background: form.paymentMethod === val ? '#faf8f5' : '#fff', transition: 'all 0.18s' }}>
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: form.paymentMethod === val ? '6px solid #111010' : '2px solid #d4cfc8', marginTop: '1px', flexShrink: 0, transition: 'all 0.18s' }} />
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: '#111010', marginBottom: '3px' }}>{label}</div>
                    <div style={{ fontSize: '12px', color: '#7a7670' }}>{desc}</div>
                  </div>
                </label>
              ))}
            </div>

            <button type="submit" disabled={loading} style={{
              width: '100%', padding: '16px', background: loading ? '#bbb' : '#111010', color: '#fff', border: 'none', borderRadius: '4px',
              fontSize: '13px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase',
              cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
              transition: 'background 0.2s',
            }}
              onMouseEnter={e => { if (!loading) e.currentTarget.style.background = '#8b6f47'; }}
              onMouseLeave={e => { if (!loading) e.currentTarget.style.background = '#111010'; }}
            >
              {loading ? 'Placing Order…' : <><FiCheck size={15} /> Confirm Order — ₹{total.toFixed(0)}</>}
            </button>
          </form>

          {/* Order Summary */}
          <div style={{ position: 'sticky', top: '88px' }}>
            <div style={{ background: '#fff', border: '1px solid #ede9e2', borderRadius: '4px', padding: '28px' }}>
              <h3 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '20px', fontWeight: 600, marginBottom: '20px' }}>
                Order Summary <span style={{ fontSize: '14px', color: '#7a7670', fontFamily: 'DM Sans, sans-serif', fontWeight: 400 }}>({cartItems.reduce((t, i) => t + i.quantity, 0)} items)</span>
              </h3>
              <div style={{ maxHeight: '260px', overflowY: 'auto', marginBottom: '20px' }}>
                {cartItems.map((item, i) => {
                  const img = item.product.images?.length ? getImageUrl(item.product.images[0]) : getCategoryImage(item.product.category);
                  return (
                    <div key={i} style={{ display: 'flex', gap: '12px', marginBottom: '16px', alignItems: 'center' }}>
                      <div style={{ width: '56px', height: '64px', borderRadius: '4px', overflow: 'hidden', background: '#f5f2ed', flexShrink: 0 }}>
                        <img src={img} alt={item.product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: '13px', fontWeight: 500, color: '#111010', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.product.name}</p>
                        <p style={{ fontSize: '11px', color: '#7a7670' }}>{item.size} · {item.color} · Qty: {item.quantity}</p>
                      </div>
                      <span style={{ fontSize: '14px', fontWeight: 600, flexShrink: 0 }}>₹{(item.product.price * item.quantity).toFixed(0)}</span>
                    </div>
                  );
                })}
              </div>
              <div style={{ borderTop: '1px solid #ede9e2', paddingTop: '16px' }}>
                <SRow label="Subtotal" val={`₹${subtotal.toFixed(0)}`} />
                <SRow label="Shipping" val={shipping === 0 ? 'Free' : `₹${shipping}`} />
                <div style={{ borderTop: '2px solid #111010', paddingTop: '14px', marginTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Total</span>
                  <span style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '24px', fontWeight: 700 }}>₹{total.toFixed(0)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SRow = ({ label, val }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '13px' }}>
    <span style={{ color: '#7a7670' }}>{label}</span><span style={{ fontWeight: 500 }}>{val}</span>
  </div>
);

export default Checkout;