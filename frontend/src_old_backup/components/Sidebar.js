import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FiHome,
  FiPackage,
  FiUsers,
  FiShoppingBag,
  FiLogOut,
} from 'react-icons/fi';

const Sidebar = ({ onLogout }) => {
  const location = useLocation();

  const menuItems = [
    { path: '/admin', icon: FiHome, label: 'Dashboard' },
    { path: '/admin/products', icon: FiPackage, label: 'Products' },
    { path: '/admin/users', icon: FiUsers, label: 'Users' },
    { path: '/admin/orders', icon: FiShoppingBag, label: 'Orders' },
  ];

  return (
    <aside style={styles.sidebar}>
      <div style={styles.logo}>
        <h2>Urban Threads</h2>
        <p style={styles.subtitle}>Admin Panel</p>
      </div>

      <nav style={styles.nav}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              style={{
                ...styles.navItem,
                ...(isActive ? styles.navItemActive : {}),
              }}
            >
              <Icon style={styles.icon} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <button onClick={onLogout} style={styles.logoutBtn}>
        <FiLogOut style={styles.icon} />
        <span>Logout</span>
      </button>
    </aside>
  );
};

const styles = {
  sidebar: {
    width: '250px',
    height: '100vh',
    backgroundColor: '#2c3e50',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    position: 'fixed',
    left: 0,
    top: 0,
    padding: '20px',
  },
  logo: {
    marginBottom: '30px',
    paddingBottom: '20px',
    borderBottom: '1px solid #34495e',
  },
  subtitle: {
    fontSize: '14px',
    color: '#bdc3c7',
    marginTop: '5px',
  },
  nav: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    padding: '15px',
    borderRadius: '5px',
    color: 'white',
    textDecoration: 'none',
    transition: 'background-color 0.3s',
  },
  navItemActive: {
    backgroundColor: '#34495e',
  },
  icon: {
    fontSize: '20px',
  },
  logoutBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    padding: '15px',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
  },
};

export default Sidebar;

