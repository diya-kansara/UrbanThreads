import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { ordersAPI } from '../../services/api';
import { toast } from 'react-toastify';
import { getImageUrl } from '../../config/config';

const Orders = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const { id } = useParams();
  const [orders, setOrders] = useState([]);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (id) {
      fetchOrder(id);
    } else {
      fetchOrders();
    }
  }, [user, id, navigate]);

  const fetchOrders = async () => {
    try {
      const response = await ordersAPI.getMyOrders();
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
      toast.error('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const fetchOrder = async (orderId) => {
    try {
      const response = await ordersAPI.getById(orderId);
      setOrder(response.data);
    } catch (error) {
      console.error('Error fetching order:', error);
      toast.error('Failed to fetch order');
      navigate('/orders');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading...</div>;
  }

  if (id && order) {
    return (
      <div style={styles.container}>
        <div className="container" style={styles.wrapper}>
          <button onClick={() => navigate('/orders')} style={styles.backBtn}>
            ← Back to Orders
          </button>
          <h1 style={styles.title}>Order Details</h1>

          <div style={styles.orderDetails}>
            <div style={styles.orderHeader}>
              <div>
                <p style={styles.label}>Order ID</p>
                <p style={styles.value}>{order._id}</p>
              </div>
              <div>
                <p style={styles.label}>Order Status</p>
                <p style={styles.value}>{order.orderStatus}</p>
              </div>
              <div>
                <p style={styles.label}>Order Date</p>
                <p style={styles.value}>
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div style={styles.section}>
              <h2 style={styles.sectionTitle}>Order Items</h2>
              {order.orderItems.map((item, index) => (
                <div key={index} style={styles.orderItem}>
                  <div style={styles.itemImage}>
                    {item.image ? (
                      <img
                        src={getImageUrl(item.image)}
                        alt={item.name}
                        style={styles.image}
                      />
                    ) : (
                      <div style={styles.placeholder}>No Image</div>
                    )}
                  </div>
                  <div style={styles.itemInfo}>
                    <h3>{item.name}</h3>
                    <p>Size: {item.size} | Color: {item.color}</p>
                    <p>Quantity: {item.quantity}</p>
                    <p style={styles.price}>${item.price}</p>
                  </div>
                  <div style={styles.itemTotal}>
                    <p>${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.section}>
              <h2 style={styles.sectionTitle}>Shipping Address</h2>
              <p>{order.shippingAddress.name}</p>
              <p>{order.shippingAddress.phone}</p>
              <p>{order.shippingAddress.street}</p>
              <p>
                {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
                {order.shippingAddress.zipCode}
              </p>
              <p>{order.shippingAddress.country}</p>
            </div>

            <div style={styles.summary}>
              <div style={styles.summaryRow}>
                <span>Items Price:</span>
                <span>${order.itemsPrice.toFixed(2)}</span>
              </div>
              <div style={styles.summaryRow}>
                <span>Shipping:</span>
                <span>${order.shippingPrice.toFixed(2)}</span>
              </div>
              <div style={styles.summaryTotal}>
                <span>Total:</span>
                <span>${order.totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div className="container" style={styles.wrapper}>
        <h1 style={styles.title}>My Orders</h1>

        {orders.length === 0 ? (
          <div style={styles.empty}>
            <p>You have no orders yet.</p>
            <button onClick={() => navigate('/products')} style={styles.btn}>
              Start Shopping
            </button>
          </div>
        ) : (
          <div style={styles.ordersList}>
            {orders.map((order) => (
              <div
                key={order._id}
                onClick={() => navigate(`/orders/${order._id}`)}
                style={styles.orderCard}
              >
                <div style={styles.orderCardHeader}>
                  <div>
                    <p style={styles.orderId}>Order #{order._id.slice(-8)}</p>
                    <p style={styles.orderDate}>
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div style={styles.orderStatus}>
                    <span
                      style={{
                        ...styles.statusBadge,
                        backgroundColor:
                          order.orderStatus === 'Delivered'
                            ? '#28a745'
                            : order.orderStatus === 'Shipped'
                            ? '#17a2b8'
                            : order.orderStatus === 'Cancelled'
                            ? '#dc3545'
                            : '#ffc107',
                      }}
                    >
                      {order.orderStatus}
                    </span>
                  </div>
                </div>

                <div style={styles.orderItems}>
                  {order.orderItems.slice(0, 3).map((item, index) => (
                    <div key={index} style={styles.orderItemPreview}>
                      {item.image && (
                        <img
                          src={getImageUrl(item.image)}
                          alt={item.name}
                          style={styles.previewImage}
                        />
                      )}
                      <div>
                        <p>{item.name}</p>
                        <p style={styles.previewDetails}>
                          {item.size} | {item.color} | Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                  {order.orderItems.length > 3 && (
                    <p style={styles.moreItems}>
                      +{order.orderItems.length - 3} more items
                    </p>
                  )}
                </div>

                <div style={styles.orderTotal}>
                  <span>Total: ${order.totalPrice.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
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
  loading: {
    textAlign: 'center',
    padding: '100px 0',
    fontSize: '24px',
  },
  backBtn: {
    padding: '10px 20px',
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginBottom: '20px',
  },
  orderDetails: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  orderHeader: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '20px',
    marginBottom: '30px',
    paddingBottom: '20px',
    borderBottom: '2px solid #ddd',
  },
  label: {
    color: '#666',
    fontSize: '14px',
    marginBottom: '5px',
  },
  value: {
    fontSize: '18px',
    fontWeight: 'bold',
  },
  section: {
    marginBottom: '30px',
  paddingBottom: '20px',
    borderBottom: '1px solid #ddd',
  },
  sectionTitle: {
    fontSize: '24px',
    marginBottom: '20px',
  },
  orderItem: {
    display: 'grid',
    gridTemplateColumns: '100px 1fr auto',
    gap: '20px',
    marginBottom: '20px',
    paddingBottom: '20px',
    borderBottom: '1px solid #eee',
  },
  itemImage: {
    width: '100px',
    height: '100px',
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
    fontSize: '12px',
  },
  itemInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
  },
  price: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#667eea',
  },
  itemTotal: {
    fontSize: '20px',
    fontWeight: 'bold',
  },
  summary: {
    marginTop: '30px',
    paddingTop: '20px',
    borderTop: '2px solid #ddd',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '15px',
  },
  summaryTotal: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '24px',
    fontWeight: 'bold',
    marginTop: '20px',
    paddingTop: '20px',
    borderTop: '2px solid #ddd',
  },
  ordersList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  orderCard: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    cursor: 'pointer',
    transition: 'transform 0.3s',
  },
  orderCardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    paddingBottom: '15px',
    borderBottom: '1px solid #ddd',
  },
  orderId: {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '5px',
  },
  orderDate: {
    color: '#666',
    fontSize: '14px',
  },
  orderStatus: {
    display: 'flex',
    alignItems: 'center',
  },
  statusBadge: {
    padding: '5px 15px',
    borderRadius: '20px',
    color: 'white',
    fontSize: '14px',
    fontWeight: 'bold',
  },
  orderItems: {
    marginBottom: '15px',
  },
  orderItemPreview: {
    display: 'flex',
    gap: '15px',
    marginBottom: '15px',
  },
  previewImage: {
    width: '60px',
    height: '60px',
    objectFit: 'cover',
    borderRadius: '5px',
  },
  previewDetails: {
    fontSize: '14px',
    color: '#666',
  },
  moreItems: {
    color: '#666',
    fontSize: '14px',
    fontStyle: 'italic',
  },
  orderTotal: {
    textAlign: 'right',
    fontSize: '20px',
    fontWeight: 'bold',
    paddingTop: '15px',
    borderTop: '1px solid #ddd',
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

export default Orders;

