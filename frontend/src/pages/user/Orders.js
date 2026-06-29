import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { ordersAPI } from '../../services/api';
import { getImageUrl, getCategoryImage } from '../../config/config';
import { toast } from 'react-toastify';
import { FiArrowLeft, FiPackage, FiTruck, FiCheckCircle, FiXCircle, FiClock } from 'react-icons/fi';

const STATUS_CONFIG = {
  Pending:   { color: '#b06020', bg: '#fef3e2', icon: FiClock,       label: 'Pending' },
  Shipped:   { color: '#2563eb', bg: '#eff6ff', icon: FiTruck,       label: 'Shipped' },
  Delivered: { color: '#2d6a4f', bg: '#f0fdf4', icon: FiCheckCircle, label: 'Delivered' },
  Cancelled: { color: '#b03030', bg: '#fef2f2', icon: FiXCircle,     label: 'Cancelled' },
};

const Orders = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const { id } = useParams();
  const [orders, setOrders] = useState([]);
  const [order, setOrder]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    if (id) {
      ordersAPI.getById(id)
        .then(r => setOrder(r.data))
        .catch(() => { toast.error('Order not found'); navigate('/orders'); })
        .finally(() => setLoading(false));
    } else {
      ordersAPI.getMyOrders()
        .then(r => setOrders(r.data))
        .catch(() => toast.error('Failed to fetch orders'))
        .finally(() => setLoading(false));
    }
  }, [user, id, navigate]);

  if (loading) return <div style={{ textAlign: 'center', padding: '120px 0' }}><div className="spinner" /></div>;

  /* ── Single order detail ── */
  if (id && order) {
    const sc = STATUS_CONFIG[order.orderStatus] || STATUS_CONFIG.Pending;
    const StatusIcon = sc.icon;
    return (
      <div style={{ padding: '48px 0 80px' }}>
        <div className="container" style={{ maxWidth: '860px' }}>
          <button onClick={() => navigate('/orders')} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', color: '#7a7670', fontSize: '13px', cursor: 'pointer', marginBottom: '32px', fontFamily: 'DM Sans, sans-serif' }}>
            <FiArrowLeft size={15} /> Back to Orders
          </button>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
            <div>
              <p style={eyebrow}>Order #{order._id.slice(-8).toUpperCase()}</p>
              <h1 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '36px', fontWeight: 300 }}>Order Details</h1>
              <p style={{ color: '#7a7670', fontSize: '13px', marginTop: '6px' }}>Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', padding: '8px 16px', borderRadius: '4px', background: sc.bg, color: sc.color, fontSize: '12px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              <StatusIcon size={13} /> {sc.label}
            </span>
          </div>

          {/* Items */}
          <div style={{ background: '#fff', border: '1px solid #ede9e2', borderRadius: '4px', padding: '28px', marginBottom: '20px' }}>
            <h2 style={sectionHead}>Items Ordered</h2>
            {order.orderItems.map((item, i) => {
              const img = item.image ? getImageUrl(item.image) : 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=300&q=80';
              return (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '80px 1fr auto', gap: '20px', paddingBottom: '20px', marginBottom: '20px', borderBottom: i < order.orderItems.length - 1 ? '1px solid #ede9e2' : 'none', alignItems: 'center' }}>
                  <div style={{ width: '80px', height: '90px', borderRadius: '4px', overflow: 'hidden', background: '#f5f2ed' }}>
                    <img src={img} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div>
                    <p style={{ fontSize: '15px', fontWeight: 500, color: '#111010', marginBottom: '4px' }}>{item.name}</p>
                    <p style={{ fontSize: '12px', color: '#7a7670' }}>Size: {item.size} · Color: {item.color} · Qty: {item.quantity}</p>
                  </div>
                  <p style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '20px', fontWeight: 600 }}>₹{(item.price * item.quantity).toFixed(0)}</p>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            {/* Shipping */}
            <div style={{ background: '#fff', border: '1px solid #ede9e2', borderRadius: '4px', padding: '24px' }}>
              <h2 style={sectionHead}>Shipping Address</h2>
              <p style={{ fontSize: '14px', fontWeight: 600, color: '#111010', marginBottom: '4px' }}>{order.shippingAddress.name}</p>
              <p style={{ fontSize: '13px', color: '#555', lineHeight: '1.7' }}>
                {order.shippingAddress.phone}<br />
                {order.shippingAddress.street}<br />
                {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}<br />
                {order.shippingAddress.country}
              </p>
            </div>
            {/* Payment */}
            <div style={{ background: '#fff', border: '1px solid #ede9e2', borderRadius: '4px', padding: '24px' }}>
              <h2 style={sectionHead}>Payment</h2>
              <p style={{ fontSize: '14px', color: '#555', marginBottom: '16px' }}>Method: <strong>{order.paymentMethod}</strong></p>
              <div style={{ borderTop: '1px solid #ede9e2', paddingTop: '14px' }}>
                <SRow label="Subtotal"  val={`₹${order.itemsPrice?.toFixed(0)}`} />
                <SRow label="Shipping"  val={order.shippingPrice === 0 ? 'Free' : `₹${order.shippingPrice?.toFixed(0)}`} />
                <div style={{ borderTop: '2px solid #111010', paddingTop: '12px', marginTop: '4px', display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Total</span>
                  <span style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '22px', fontWeight: 700 }}>₹{order.totalPrice?.toFixed(0)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── Orders list ── */
  return (
    <div style={{ padding: '48px 0 80px' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        <p style={eyebrow}>My Account</p>
        <h1 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '42px', fontWeight: 300, marginBottom: '40px' }}>My Orders</h1>

        {orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 20px', background: '#fff', borderRadius: '4px', border: '1px solid #ede9e2' }}>
            <FiPackage size={48} style={{ color: '#d4cfc8', marginBottom: '20px' }} />
            <p style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '28px', fontWeight: 300, marginBottom: '10px' }}>No orders yet</p>
            <p style={{ color: '#7a7670', fontSize: '14px', marginBottom: '28px' }}>When you place your first order, it will appear here.</p>
            <Link to="/products" style={{ display: 'inline-block', background: '#111010', color: '#fff', padding: '13px 32px', borderRadius: '4px', fontSize: '12px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Start Shopping</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {orders.map(o => {
              const sc = STATUS_CONFIG[o.orderStatus] || STATUS_CONFIG.Pending;
              const StatusIcon = sc.icon;
              return (
                <div key={o._id} onClick={() => navigate(`/orders/${o._id}`)}
                  style={{ background: '#fff', border: '1px solid #ede9e2', borderRadius: '4px', padding: '24px', cursor: 'pointer', transition: 'border-color 0.2s, box-shadow 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#8b6f47'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(17,16,16,0.08)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#ede9e2'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <div>
                      <p style={{ fontSize: '12px', color: '#7a7670', marginBottom: '3px' }}>Order #{o._id.slice(-8).toUpperCase()}</p>
                      <p style={{ fontSize: '13px', color: '#555' }}>{new Date(o.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                      <span style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '22px', fontWeight: 700 }}>₹{o.totalPrice.toFixed(0)}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '4px', background: sc.bg, color: sc.color, fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                        <StatusIcon size={12} /> {sc.label}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', paddingTop: '16px', borderTop: '1px solid #f5f2ed' }}>
                    {o.orderItems.slice(0, 4).map((item, i) => {
                      const img = item.image ? getImageUrl(item.image) : 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=200&q=80';
                      return (
                        <div key={i} style={{ width: '56px', height: '64px', borderRadius: '4px', overflow: 'hidden', background: '#f5f2ed', flexShrink: 0 }}>
                          <img src={img} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                      );
                    })}
                    {o.orderItems.length > 4 && (
                      <div style={{ width: '56px', height: '64px', borderRadius: '4px', background: '#f5f2ed', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', color: '#7a7670', fontWeight: 600 }}>
                        +{o.orderItems.length - 4}
                      </div>
                    )}
                    <div style={{ marginLeft: 'auto', alignSelf: 'center' }}>
                      <span style={{ fontSize: '12px', color: '#8b6f47', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>View Details →</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

const eyebrow     = { fontSize: '11px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8b6f47', marginBottom: '8px', display: 'block' };
const sectionHead = { fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '18px', fontWeight: 600, marginBottom: '16px', color: '#111010' };
const SRow = ({ label, val }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '13px' }}>
    <span style={{ color: '#7a7670' }}>{label}</span><span style={{ fontWeight: 500 }}>{val}</span>
  </div>
);

export default Orders;