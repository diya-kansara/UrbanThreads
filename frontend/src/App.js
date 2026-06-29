import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './index.css';

import { AuthProvider, AuthContext } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

import Navbar  from './components/Navbar';
import Footer  from './components/Footer';
import Sidebar from './components/Sidebar';

// User pages
import Home          from './pages/user/Home';
import Products      from './pages/user/Products';
import ProductDetail from './pages/user/ProductDetail';
import Cart          from './pages/user/Cart';
import Checkout      from './pages/user/Checkout';
import Login         from './pages/user/Login';
import Register      from './pages/user/Register';
import Orders        from './pages/user/Orders';

// Admin pages
import AdminLogin    from './pages/admin/Login';
import Dashboard     from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/Products';
import AdminUsers    from './pages/admin/Users';
import AdminOrders   from './pages/admin/Orders';

/* ── Guards ── */
const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <Loader />;
  return user ? children : <Navigate to="/login" replace />;
};

const AdminRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <Loader />;
  if (!user)              return <Navigate to="/admin/login" replace />;
  if (user.role !== 'admin') return <Navigate to="/" replace />;
  return children;
};

const Loader = () => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
    <div className="spinner" />
  </div>
);

/* ── Layouts ── */
const UserLayout = ({ children }) => (
  <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
    <Navbar />
    <main style={{ flex: 1 }}>{children}</main>
    <Footer />
    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      theme="light"
      toastStyle={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px', borderRadius: '4px' }}
    />
  </div>
);

const AdminLayout = ({ children }) => {
  const { logout } = useContext(AuthContext);
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#faf8f5' }}>
      <Sidebar onLogout={logout} />
      <main style={{ flex: 1, marginLeft: '240px', minHeight: '100vh' }}>{children}</main>
      <ToastContainer position="top-right" autoClose={3000} theme="light" toastStyle={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px', borderRadius: '4px' }} />
    </div>
  );
};

/* ── App ── */
function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Routes>
            {/* User Routes */}
            <Route path="/" element={<UserLayout><Home /></UserLayout>} />
            <Route path="/products" element={<UserLayout><Products /></UserLayout>} />
            <Route path="/products/:id" element={<UserLayout><ProductDetail /></UserLayout>} />
            <Route path="/cart" element={<UserLayout><Cart /></UserLayout>} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/checkout" element={<PrivateRoute><UserLayout><Checkout /></UserLayout></PrivateRoute>} />
            <Route path="/orders" element={<PrivateRoute><UserLayout><Orders /></UserLayout></PrivateRoute>} />
            <Route path="/orders/:id" element={<PrivateRoute><UserLayout><Orders /></UserLayout></PrivateRoute>} />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminRoute><AdminLayout><Dashboard /></AdminLayout></AdminRoute>} />
            <Route path="/admin/products" element={<AdminRoute><AdminLayout><AdminProducts /></AdminLayout></AdminRoute>} />
            <Route path="/admin/users" element={<AdminRoute><AdminLayout><AdminUsers /></AdminLayout></AdminRoute>} />
            <Route path="/admin/orders" element={<AdminRoute><AdminLayout><AdminOrders /></AdminLayout></AdminRoute>} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;