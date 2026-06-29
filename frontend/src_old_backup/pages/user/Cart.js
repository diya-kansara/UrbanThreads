import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { AuthContext } from '../../context/AuthContext';
import { FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { getImageUrl } from '../../config/config';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } =
    useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) {
      toast.error('Please login to checkout');
      navigate('/login');
      return;
    }

    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div style={styles.emptyCart}>
        <h2>Your cart is empty</h2>
        <p>Add some products to your cart to continue shopping.</p>
        <Link to="/products" style={styles.shopBtn}>
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div className="container" style={styles.wrapper}>
        <h1 style={styles.title}>Shopping Cart</h1>

        <div style={styles.cartContent}>
          {/* Cart Items */}
          <div style={styles.itemsSection}>
            {cartItems.map((item, index) => (
              <div key={index} style={styles.cartItem}>
                <div style={styles.itemImage}>
                  {item.product.images && item.product.images.length > 0 ? (
                    <img
                      src={getImageUrl(item.product.images[0])}
                      alt={item.product.name}
                      style={styles.image}
                    />
                  ) : (
                    <div style={styles.placeholder}>No Image</div>
                  )}
                </div>

                <div style={styles.itemInfo}>
                  <Link
                    to={`/products/${item.product._id}`}
                    style={styles.itemName}
                  >
                    {item.product.name}
                  </Link>
                  <p style={styles.itemDetails}>
                    Size: {item.size} | Color: {item.color}
                  </p>
                  <p style={styles.itemPrice}>${item.product.price}</p>
                </div>

                <div style={styles.itemControls}>
                  <div style={styles.quantityControls}>
                    <button
                      onClick={() => {
                        try {
                          updateQuantity(
                            item.product._id,
                            item.size,
                            item.color,
                            item.quantity - 1
                          );
                        } catch (error) {
                          toast.error(error.message || 'Failed to update quantity');
                        }
                      }}
                      style={styles.quantityBtn}
                    >
                      <FiMinus />
                    </button>
                    <span style={styles.quantity}>{item.quantity}</span>
                    <button
                      onClick={() => {
                        try {
                          updateQuantity(
                            item.product._id,
                            item.size,
                            item.color,
                            item.quantity + 1
                          );
                        } catch (error) {
                          toast.error(error.message || 'Failed to update quantity');
                        }
                      }}
                      disabled={item.quantity >= item.product.stock}
                      style={{
                        ...styles.quantityBtn,
                        opacity: item.quantity >= item.product.stock ? 0.5 : 1,
                        cursor: item.quantity >= item.product.stock ? 'not-allowed' : 'pointer',
                      }}
                    >
                      <FiPlus />
                    </button>
                  </div>
                  <p style={styles.stockInfo}>Stock: {item.product.stock}</p>

                  <p style={styles.itemTotal}>
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </p>

                  <button
                    onClick={() =>
                      removeFromCart(item.product._id, item.size, item.color)
                    }
                    style={styles.deleteBtn}
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div style={styles.summarySection}>
            <h2 style={styles.summaryTitle}>Order Summary</h2>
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

            <button onClick={handleCheckout} style={styles.checkoutBtn}>
              Proceed to Checkout
            </button>

            <Link to="/products" style={styles.continueBtn}>
              Continue Shopping
            </Link>
          </div>
        </div>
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
  cartContent: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '30px',
  },
  itemsSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  cartItem: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    display: 'grid',
    gridTemplateColumns: '150px 1fr auto',
    gap: '20px',
    alignItems: 'center',
  },
  itemImage: {
    width: '150px',
    height: '150px',
    overflow: 'hidden',
    borderRadius: '5px',
    backgroundColor: '#f5f5f5',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  placeholder: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#999',
  },
  itemInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  itemName: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#333',
    textDecoration: 'none',
  },
  itemDetails: {
    color: '#666',
    fontSize: '14px',
  },
  itemPrice: {
    fontSize: '18px',
    color: '#667eea',
    fontWeight: 'bold',
  },
  itemControls: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '15px',
  },
  quantityControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  quantityBtn: {
    width: '35px',
    height: '35px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  quantity: {
    fontSize: '18px',
    fontWeight: 'bold',
  },
  stockInfo: {
    fontSize: '14px',
    color: '#666',
    marginTop: '5px',
  },
  itemTotal: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#333',
  },
  deleteBtn: {
    padding: '8px 12px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
  },
  summarySection: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    height: 'fit-content',
    position: 'sticky',
    top: '20px',
  },
  summaryTitle: {
    fontSize: '24px',
    marginBottom: '20px',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '15px',
    fontSize: '16px',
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
  checkoutBtn: {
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
  continueBtn: {
    display: 'block',
    textAlign: 'center',
    marginTop: '15px',
    color: '#667eea',
    textDecoration: 'none',
  },
  emptyCart: {
    textAlign: 'center',
    padding: '100px 20px',
  },
  shopBtn: {
    display: 'inline-block',
    marginTop: '20px',
    padding: '15px 40px',
    backgroundColor: '#667eea',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '5px',
    fontSize: '18px',
  },
};

export default Cart;

