import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usersAPI, ordersAPI, productsAPI } from '../../services/api';
import { FiUsers, FiShoppingBag, FiPackage, FiTrendingUp, FiArrowRight, FiClock, FiCheckCircle, FiTruck } from 'react-icons/fi';

const Dashboard = () => {
  const [stats, setStats]   = useState({ users: 0, orders: 0, products: 0, revenue: 0 });
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([usersAPI.getAll(), ordersAPI.getAll(), productsAPI.getAll()])
      .then(([u, o, p]) => {
        const orders = o.data;
        setStats({
          users:    u.data.length,
          orders:   orders.length,
          products: p.data.length,
          revenue:  orders.reduce((s, x) => s + x.totalPrice, 0),
        });
        setRecent(orders.slice(0, 6));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const STATUS = {
    Pending:   { color: '#b06020', bg: '#fef3e2', icon: FiClock },
    Shipped:   { color: '#2563eb', bg: '#eff6ff', icon: FiTruck },
    Delivered: { color: '#2d6a4f', bg: '#f0fdf4', icon: FiCheckCircle },
    Cancelled: { color: '#b03030', bg: '#fef2f2', icon: FiCheckCircle },
  };

  const cards = [
    { label: 'Total Revenue',  value: `₹${stats.revenue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`, icon: FiTrendingUp, color: '#8b6f47', bg: '#faf6f0', link: '/admin/orders' },
    { label: 'Total Orders',   value: stats.orders,    icon: FiShoppingBag, color: '#2563eb', bg: '#eff6ff', link: '/admin/orders' },
    { label: 'Total Products', value: stats.products,  icon: FiPackage,     color: '#2d6a4f', bg: '#f0fdf4', link: '/admin/products' },
    { label: 'Total Users',    value: stats.users,     icon: FiUsers,       color: '#7c3aed', bg: '#f5f3ff', link: '/admin/users' },
  ];

  if (loading) return <div style={{ textAlign: 'center', padding: '120px 0' }}><div className="spinner" /></div>;

  return (
    <div style={{ padding: '40px' }}>
      <div style={{ marginBottom: '36px' }}>
        <p style={eyebrow}>Overview</p>
        <h1 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '36px', fontWeight: 300, color: '#111010' }}>Dashboard</h1>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '40px' }}>
        {cards.map(c => {
          const Icon = c.icon;
          return (
            <Link key={c.label} to={c.link} style={{ background: '#fff', border: '1px solid #ede9e2', borderRadius: '6px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', transition: 'box-shadow 0.2s, transform 0.2s', textDecoration: 'none' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 24px rgba(17,16,16,0.10)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ width: '44px', height: '44px', background: c.bg, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.color }}>
                  <Icon size={20} />
                </div>
                <FiArrowRight size={14} style={{ color: '#d4cfc8', marginTop: '4px' }} />
              </div>
              <div>
                <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#7a7670', marginBottom: '6px' }}>{c.label}</p>
                <p style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '32px', fontWeight: 700, color: '#111010', lineHeight: 1 }}>{c.value}</p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Orders */}
      <div style={{ background: '#fff', border: '1px solid #ede9e2', borderRadius: '6px', overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #ede9e2', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '20px', fontWeight: 600, color: '#111010' }}>Recent Orders</h2>
          <Link to="/admin/orders" style={{ fontSize: '12px', color: '#8b6f47', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '5px' }}>
            View All <FiArrowRight size={12} />
          </Link>
        </div>
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {recent.length === 0 ? (
              <tr><td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: '#7a7670' }}>No orders yet</td></tr>
            ) : recent.map(o => {
              const sc = STATUS[o.orderStatus] || STATUS.Pending;
              const SI = sc.icon;
              return (
                <tr key={o._id}>
                  <td style={{ fontWeight: 600, color: '#111010', fontSize: '13px' }}>#{o._id.slice(-8).toUpperCase()}</td>
                  <td style={{ color: '#555' }}>{o.user?.name || '—'}</td>
                  <td style={{ color: '#7a7670' }}>{new Date(o.createdAt).toLocaleDateString('en-IN')}</td>
                  <td style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '17px', fontWeight: 600 }}>₹{o.totalPrice.toFixed(0)}</td>
                  <td>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '4px 10px', borderRadius: '4px', background: sc.bg, color: sc.color, fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                      <SI size={11} /> {o.orderStatus}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const eyebrow = { fontSize: '11px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8b6f47', marginBottom: '6px', display: 'block' };

export default Dashboard;