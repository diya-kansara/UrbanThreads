import React, { useState, useEffect } from 'react';
import { ordersAPI } from '../../services/api';
import { getImageUrl } from '../../config/config';
import { toast } from 'react-toastify';
import { FiEye, FiX, FiClock, FiTruck, FiCheckCircle, FiXCircle, FiSearch } from 'react-icons/fi';

const STATUS_CONFIG = {
  Pending:   { color: '#b06020', bg: '#fef3e2', icon: FiClock },
  Shipped:   { color: '#2563eb', bg: '#eff6ff', icon: FiTruck },
  Delivered: { color: '#2d6a4f', bg: '#f0fdf4', icon: FiCheckCircle },
  Cancelled: { color: '#b03030', bg: '#fef2f2', icon: FiXCircle },
};

const AdminOrders = () => {
  const [orders, setOrders]           = useState([]);
  const [filtered, setFiltered]       = useState([]);
  const [search, setSearch]           = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selected, setSelected]       = useState(null);
  const [loading, setLoading]         = useState(true);

  useEffect(() => { fetchOrders(); }, []);
  useEffect(() => {
    let res = orders;
    if (search) { const q = search.toLowerCase(); res = res.filter(o => o._id.toLowerCase().includes(q) || o.user?.name?.toLowerCase().includes(q)); }
    if (statusFilter) res = res.filter(o => o.orderStatus === statusFilter);
    setFiltered(res);
  }, [search, statusFilter, orders]);

  const fetchOrders = async () => {
    try { const r = await ordersAPI.getAll(); setOrders(r.data); setFiltered(r.data); }
    catch { toast.error('Failed to load orders'); }
    finally { setLoading(false); }
  };

  const handleStatus = async (id, status) => {
    try {
      await ordersAPI.updateStatus(id, status);
      toast.success('Status updated');
      fetchOrders();
      if (selected?._id === id) setSelected(o => ({ ...o, orderStatus: status }));
    } catch { toast.error('Failed to update status'); }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '120px 0' }}><div className="spinner" /></div>;

  return (
    <div style={{ padding: '40px', display: 'grid', gridTemplateColumns: selected ? '1fr 400px' : '1fr', gap: '28px', alignItems: 'start' }}>
      {/* Left */}
      <div>
        <div style={{ marginBottom: '28px' }}>
          <p style={eyebrow}>Management</p>
          <h1 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '36px', fontWeight: 300, color: '#111010' }}>Orders</h1>
          <p style={{ color: '#7a7670', fontSize: '13px', marginTop: '4px' }}>{orders.length} total orders</p>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <FiSearch size={14} style={{ position: 'absolute', left: '13px', top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by order ID or customer…"
              style={{ width: '100%', padding: '10px 14px 10px 38px', border: '1px solid #d4cfc8', borderRadius: '4px', fontSize: '13px', outline: 'none', fontFamily: 'DM Sans, sans-serif' }}
              onFocus={e => e.target.style.borderColor = '#8b6f47'}
              onBlur={e  => e.target.style.borderColor = '#d4cfc8'}
            />
          </div>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
            style={{ padding: '10px 14px', border: '1px solid #d4cfc8', borderRadius: '4px', fontSize: '13px', outline: 'none', fontFamily: 'DM Sans, sans-serif', background: '#fff', color: '#3a3a3a', minWidth: '160px', cursor: 'pointer' }}>
            <option value="">All Statuses</option>
            {Object.keys(STATUS_CONFIG).map(s => <option key={s}>{s}</option>)}
          </select>
        </div>

        <div style={{ background: '#fff', border: '1px solid #ede9e2', borderRadius: '6px', overflow: 'hidden' }}>
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan="7" style={{ textAlign: 'center', padding: '48px', color: '#7a7670' }}>No orders found</td></tr>
              ) : filtered.map(o => {
                const sc = STATUS_CONFIG[o.orderStatus] || STATUS_CONFIG.Pending;
                const SI = sc.icon;
                const isSelected = selected?._id === o._id;
                return (
                  <tr key={o._id} style={{ background: isSelected ? '#faf8f5' : '#fff' }}>
                    <td style={{ fontWeight: 600, fontSize: '13px', fontFamily: 'monospace' }}>#{o._id.slice(-8).toUpperCase()}</td>
                    <td style={{ fontSize: '13px', color: '#555' }}>{o.user?.name || '—'}</td>
                    <td style={{ fontSize: '12px', color: '#7a7670' }}>{new Date(o.createdAt).toLocaleDateString('en-IN')}</td>
                    <td style={{ fontSize: '13px', color: '#555' }}>{o.orderItems.length}</td>
                    <td style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '17px', fontWeight: 600 }}>₹{o.totalPrice.toFixed(0)}</td>
                    <td>
                      <select value={o.orderStatus} onChange={e => handleStatus(o._id, e.target.value)}
                        style={{ padding: '5px 10px', border: `1.5px solid ${sc.color}`, borderRadius: '4px', background: sc.bg, color: sc.color, fontSize: '11px', fontWeight: 700, cursor: 'pointer', outline: 'none', fontFamily: 'DM Sans, sans-serif' }}>
                        {Object.keys(STATUS_CONFIG).map(s => <option key={s}>{s}</option>)}
                      </select>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button onClick={() => setSelected(isSelected ? null : o)}
                        style={{ width: '34px', height: '34px', background: isSelected ? '#faf6f0' : '#f5f2ed', color: isSelected ? '#8b6f47' : '#555', border: 'none', borderRadius: '4px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                        {isSelected ? <FiX size={14} /> : <FiEye size={14} />}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Panel */}
      {selected && (
        <div style={{ background: '#fff', border: '1px solid #ede9e2', borderRadius: '6px', overflow: 'hidden', position: 'sticky', top: '24px', maxHeight: '90vh', overflowY: 'auto' }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid #ede9e2', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#8b6f47' }}>Order Detail</p>
              <p style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '18px', fontWeight: 600, marginTop: '2px' }}>#{selected._id.slice(-8).toUpperCase()}</p>
            </div>
            <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', color: '#aaa', cursor: 'pointer', display: 'flex' }}><FiX size={18} /></button>
          </div>

          <div style={{ padding: '20px 24px' }}>
            {/* Customer */}
            <p style={detailHead}>Customer</p>
            <p style={{ fontSize: '14px', fontWeight: 500, color: '#111010' }}>{selected.user?.name}</p>
            <p style={{ fontSize: '13px', color: '#7a7670', marginBottom: '20px' }}>{selected.user?.email}</p>

            {/* Items */}
            <p style={detailHead}>Items</p>
            {selected.orderItems?.map((item, i) => {
              const img = item.image ? getImageUrl(item.image) : 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=200&q=80';
              return (
                <div key={i} style={{ display: 'flex', gap: '12px', marginBottom: '14px', alignItems: 'center' }}>
                  <div style={{ width: '52px', height: '60px', borderRadius: '4px', overflow: 'hidden', background: '#f5f2ed', flexShrink: 0 }}>
                    <img src={img} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: '13px', fontWeight: 500, color: '#111010', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</p>
                    <p style={{ fontSize: '11px', color: '#7a7670' }}>{item.size} · {item.color} · Qty {item.quantity}</p>
                  </div>
                  <p style={{ fontSize: '14px', fontWeight: 600, flexShrink: 0 }}>₹{(item.price * item.quantity).toFixed(0)}</p>
                </div>
              );
            })}

            {/* Shipping */}
            <div style={{ borderTop: '1px solid #ede9e2', paddingTop: '16px', marginTop: '8px', marginBottom: '16px' }}>
              <p style={detailHead}>Shipping Address</p>
              <p style={{ fontSize: '13px', color: '#555', lineHeight: '1.7' }}>
                {selected.shippingAddress?.name}<br />
                {selected.shippingAddress?.phone}<br />
                {selected.shippingAddress?.street}, {selected.shippingAddress?.city}<br />
                {selected.shippingAddress?.state} {selected.shippingAddress?.zipCode}<br />
                {selected.shippingAddress?.country}
              </p>
            </div>

            {/* Totals */}
            <div style={{ borderTop: '1px solid #ede9e2', paddingTop: '16px' }}>
              <p style={detailHead}>Payment · {selected.paymentMethod}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '8px' }}>
                <span style={{ color: '#7a7670' }}>Subtotal</span><span>₹{selected.itemsPrice?.toFixed(0)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '12px' }}>
                <span style={{ color: '#7a7670' }}>Shipping</span><span>{selected.shippingPrice === 0 ? 'Free' : `₹${selected.shippingPrice?.toFixed(0)}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, borderTop: '2px solid #111010', paddingTop: '12px' }}>
                <span style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Total</span>
                <span style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '20px' }}>₹{selected.totalPrice?.toFixed(0)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const eyebrow    = { fontSize: '11px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8b6f47', marginBottom: '6px', display: 'block' };
const detailHead = { fontSize: '10px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#7a7670', marginBottom: '8px' };

export default AdminOrders;