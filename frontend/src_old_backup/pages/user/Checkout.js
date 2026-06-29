import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { AuthContext } from '../../context/AuthContext';
import { ordersAPI } from '../../services/api';
import { toast } from 'react-toastify';

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zipCode: user?.address?.zipCode || '',
    country: user?.address?.country || 'USA',
    paymentMethod: 'COD',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderItems = cartItems.map((item) => ({
        product: item.product._id,
        name: item.product.name,
        image: item.product.images[0] || '',
        price: item.product.price,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
      }));

      const shippingPrice = 10;
      const itemsPrice = getCartTotal();
      const totalPrice = itemsPrice + shippingPrice;

      const orderData = {
        orderItems,
        shippingAddress: {
          name: formData.name,
          phone: formData.phone,
          street: formData.street,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country,
        },
        paymentMethod: formData.paymentMethod,
        itemsPrice,
        shippingPrice,
        totalPrice,
      };

      const response = await ordersAPI.create(orderData);
      
      clearCart();
      toast.success('Order placed successfully!');
      navigate(`/orders/${response.data._id}`);
    } catch (error) {
      console.error('Error creating order:', error);
      toast.error(error.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div style={styles.empty}>
        <h2>Your cart is empty</h2>
        <p>Add some products to your cart to checkout.</p>
        <button onClick={() => navigate('/products')} style={styles.btn}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div className="container" style={styles.wrapper}>
        <h1 style={styles.title}>Checkout</h1>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGrid}>
            {/* Shipping Address */}
            <div style={styles.section}>
              <h2 style={styles.sectionTitle}>Shipping Address</h2>

              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Street Address *</label>
                <input
                  type="text"
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                  required
                />
              </div>

              <div style={styles.row}>
                <div className="form-group" style={styles.half}>
                  <label>City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group" style={styles.half}>
                  <label>State *</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div style={styles.row}>
                <div className="form-group" style={styles.half}>
                  <label>Zip Code *</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group" style={styles.half}>
                  <label>Country *</label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div style={styles.summarySection}>
              <h2 style={styles.sectionTitle}>Order Summary</h2>

              <div style={styles.orderItems}>
                {cartItems.map((item, index) => (
                  <div key={index} style={styles.orderItem}>
                    <div style={styles.orderItemInfo}>
                      <p style={styles.orderItemName}>{item.product.name}</p>
                      <p style={styles.orderItemDetails}>
                        {item.size} | {item.color} | Qty: {item.quantity}
                      </p>
                    </div>
                    <p style={styles.orderItemPrice}>
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div style={styles.summaryRow}>
                <span>Subtotal:</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
              <div style={styles.summaryRow}>
                <span>Shipping:</span>
                <span>$10.00</span>
              </div>
              <div style={styles.summaryTotal}>
                <span>Total:</span>
                <span>${(getCartTotal() + 10).toFixed(2)}</span>
              </div>

              {/* Payment Method */}
              <div style={styles.paymentSection}>
                <h3 style={styles.paymentTitle}>Payment Method</h3>
                <div className="form-group">
                  <label>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="COD"
                      checked={formData.paymentMethod === 'COD'}
                      onChange={handleChange}
                    />
                    Cash on Delivery (COD)
                  </label>
                </div>
                <div className="form-group">
                  <label>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Online"
                      checked={formData.paymentMethod === 'Online'}
                      onChange={handleChange}
                    />
                    Online Payment (Demo)
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                style={styles.submitBtn}
              >
                {loading ? 'Placing Order...' : 'Confirm Order'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px 0',
    minHeight: '80vh',
  },
  wrapper: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  },
  title: {
    fontSize: '32px',
    marginBottom: '30px',
  },
  form: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 400px',
    gap: '40px',
  },
  section: {
    marginBottom: '30px',
  },
  sectionTitle: {
    fontSize: '24px',
    marginBottom: '20px',
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
  },
  half: {
    marginBottom: '20px',
  },
  summarySection: {
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '10px',
    height: 'fit-content',
    position: 'sticky',
    top: '20px',
  },
  orderItems: {
    marginBottom: '20px',
    maxHeight: '300px',
    overflowY: 'auto',
  },
  orderItem: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '15px',
    paddingBottom: '15px',
    borderBottom: '1px solid #ddd',
  },
  orderItemInfo: {
    flex: 1,
  },
  orderItemName: {
    fontWeight: 'bold',
    marginBottom: '5px',
  },
  orderItemDetails: {
    fontSize: '14px',
    color: '#666',
  },
  orderItemPrice: {
    fontWeight: 'bold',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '15px',
  },
  summaryTotal: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '20px',
    paddingTop: '20px',
    borderTop: '2px solid #ddd',
    fontSize: '20px',
    fontWeight: 'bold',
  },
  paymentSection: {
    marginTop: '30px',
    paddingTop: '30px',
    borderTop: '2px solid #ddd',
  },
  paymentTitle: {
    marginBottom: '15px',
  },
  submitBtn: {
    width: '100%',
    padding: '15px',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '18px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '20px',
  },
  empty: {
    textAlign: 'center',
    padding: '100px 20px',
  },
  btn: {
    padding: '15px 40px',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '18px',
    cursor: 'pointer',
    marginTop: '20px',
  },
};

export default Checkout;

