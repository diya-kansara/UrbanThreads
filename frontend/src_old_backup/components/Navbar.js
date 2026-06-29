import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { FiShoppingCart, FiUser, FiLogOut } from 'react-icons/fi';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { getCartItemsCount } = useContext(CartContext);
  const navigate = useNavigate();
  const cartCount = getCartItemsCount();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={styles.navbar}>
      <div className="container" style={styles.container}>
        <Link to="/" style={styles.logo}>
          <h2>Urban Threads</h2>
        </Link>

        <div style={styles.navLinks}>
          <Link to="/products" style={styles.link}>
            Products
          </Link>
          {user ? (
            <>
              <Link to="/cart" style={styles.link}>
                <FiShoppingCart style={styles.icon} />
                Cart
                {cartCount > 0 && (
                  <span style={styles.badge}>{cartCount}</span>
                )}
              </Link>
              <Link to="/orders" style={styles.link}>
                Orders
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" style={styles.link}>
                  Admin Panel
                </Link>
              )}
              <span style={styles.userName}>
                <FiUser style={styles.icon} />
                {user.name}
              </span>
              <button onClick={handleLogout} style={styles.logoutBtn}>
                <FiLogOut /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.link}>
                Login
              </Link>
              <Link to="/register" style={styles.link}>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    backgroundColor: '#333',
    color: 'white',
    padding: '15px 0',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  },
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    color: 'white',
    textDecoration: 'none',
  },
  navLinks: {
    display: 'flex',
    gap: '20px',
    alignItems: 'center',
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    padding: '5px 10px',
    borderRadius: '5px',
    transition: 'background-color 0.3s',
  },
  icon: {
    fontSize: '18px',
  },
  badge: {
    backgroundColor: '#dc3545',
    color: 'white',
    borderRadius: '50%',
    padding: '2px 6px',
    fontSize: '12px',
    marginLeft: '5px',
  },
  userName: {
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    padding: '5px 10px',
  },
  logoutBtn: {
    backgroundColor: 'transparent',
    border: '1px solid white',
    color: 'white',
    padding: '5px 15px',
    borderRadius: '5px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
  },
};

export default Navbar;

