import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider, AuthContext } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';

// User Pages
import Home from './pages/user/Home';
import Products from './pages/user/Products';
import ProductDetail from './pages/user/ProductDetail';
import Cart from './pages/user/Cart';
import Checkout from './pages/user/Checkout';
import Login from './pages/user/Login';
import Register from './pages/user/Register';
import Orders from './pages/user/Orders';

// Admin Pages
import AdminLogin from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/Products';
import AdminUsers from './pages/admin/Users';
import AdminOrders from './pages/admin/Orders';

// Private Route Component for User
const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <div style={loadingStyles}>Loading...</div>;
  }

  return user ? children : <Navigate to="/login" />;
};

// Private Route Component for Admin
const AdminRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <div style={loadingStyles}>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/admin/login" />;
  }

  if (user.role !== 'admin') {
    return <Navigate to="/" />;
  }

  return children;
};

// Admin Layout Component
const AdminLayout = ({ children }) => {
  const { logout } = useContext(AuthContext);

  return (
    <div style={adminLayoutStyles.app}>
      <Sidebar onLogout={logout} />
      <main style={adminLayoutStyles.main}>
        {children}
      </main>
      <ToastContainer position="top-right" />
    </div>
  );
};

// User Layout Component
const UserLayout = ({ children }) => {
  return (
    <div className="App">
      <Navbar />
      {children}
      <Footer />
      <ToastContainer position="top-right" />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Routes>
            {/* User Routes */}
            <Route
              path="/*"
              element={
                <UserLayout>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/products/:id" element={<ProductDetail />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route
                      path="/checkout"
                      element={
                        <PrivateRoute>
                          <Checkout />
                        </PrivateRoute>
                      }
                    />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route
                      path="/orders"
                      element={
                        <PrivateRoute>
                          <Orders />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/orders/:id"
                      element={
                        <PrivateRoute>
                          <Orders />
                        </PrivateRoute>
                      }
                    />
                  </Routes>
                </UserLayout>
              }
            />

            {/* Admin Routes */}
            <Route
              path="/admin/*"
              element={
                <Routes>
                  <Route path="/login" element={<AdminLogin />} />
                  <Route
                    path="/*"
                    element={
                      <AdminRoute>
                        <AdminLayout>
                          <Routes>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/products" element={<AdminProducts />} />
                            <Route path="/users" element={<AdminUsers />} />
                            <Route path="/orders" element={<AdminOrders />} />
                            <Route path="*" element={<Navigate to="/admin" />} />
                          </Routes>
                        </AdminLayout>
                      </AdminRoute>
                    }
                  />
                </Routes>
              }
            />
          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

const loadingStyles = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '100vh',
  fontSize: '24px',
};

const adminLayoutStyles = {
  app: {
    display: 'flex',
    minHeight: '100vh',
  },
  main: {
    flex: 1,
    marginLeft: '250px',
    backgroundColor: '#f5f5f5',
  },
};

export default App;

