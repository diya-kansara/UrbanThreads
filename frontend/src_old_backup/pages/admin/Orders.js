import React, { useState, useEffect } from 'react';
import { ordersAPI } from '../../services/api';
import { toast } from 'react-toastify';
import { FiEye } from 'react-icons/fi';
import { getImageUrl } from '../../config/config';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await ordersAPI.getAll();
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
      toast.error('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await ordersAPI.updateStatus(orderId, newStatus);
      toast.success('Order status updated');
      fetchOrders();
      if (selectedOrder && selectedOrder._id === orderId) {
        setSelectedOrder({ ...selectedOrder, orderStatus: newStatus });
      }
    } catch (error) {
      console.error('Error updating order status:', error);
      toast.error('Failed to update order status');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered':
        return '#2ecc71';
      case 'Shipped':
        return '#3498db';
      case 'Cancelled':
        return '#e74c3c';
      default:
        return '#f39c12';
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading...</div>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Orders</h1>

      <div style={{...styles.content, gridTemplateColumns: selectedOrder ? '1fr 400px' : '1fr'}}>
        <div style={styles.tableContainer}>
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>User</th>
                <th>Date</th>
                <th>Total</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan="6" style={styles.noData}>
                    No orders found
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr
                    key={order._id}
                    style={{
                      backgroundColor:
                        selectedOrder?._id === order._id ? '#f8f9fa' : 'white',
                    }}
                  >
                    <td>#{order._id.slice(-8)}</td>
                    <td>{order.user?.name || 'N/A'}</td>
                    <td>
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td>${order.totalPrice.toFixed(2)}</td>
                    <td>
                      <select
                        value={order.orderStatus}
                        onChange={(e) =>
                          handleStatusChange(order._id, e.target.value)
                        }
                        style={{
                          ...styles.statusSelect,
                          backgroundColor: getStatusColor(order.orderStatus),
                          color: 'white',
                        }}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td>
                      <button
                        onClick={() =>
                          setSelectedOrder(
                            selectedOrder?._id === order._id ? null : order
                          )
                        }
                        style={styles.viewBtn}
                      >
                        <FiEye />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {selectedOrder && (
          <div style={styles.orderDetails}>
            <h2 style={styles.detailsTitle}>Order Details</h2>
            <div style={styles.detailsSection}>
              <h3>Order Information</h3>
              <p>
                <strong>Order ID:</strong> {selectedOrder._id}
              </p>
              <p>
                <strong>User:</strong> {selectedOrder.user?.name} (
                {selectedOrder.user?.email})
              </p>
              <p>
                <strong>Date:</strong>{' '}
                {new Date(selectedOrder.createdAt).toLocaleString()}
              </p>
              <p>
                <strong>Payment Method:</strong> {selectedOrder.paymentMethod}
              </p>
            </div>

            <div style={styles.detailsSection}>
              <h3>Order Items</h3>
              {selectedOrder.orderItems?.map((item, index) => (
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
                    <p style={styles.itemName}>{item.name}</p>
                    <p>
                      Size: {item.size} | Color: {item.color} | Qty:{' '}
                      {item.quantity}
                    </p>
                    <p style={styles.itemPrice}>${item.price}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.detailsSection}>
              <h3>Shipping Address</h3>
              <p>{selectedOrder.shippingAddress?.name}</p>
              <p>{selectedOrder.shippingAddress?.phone}</p>
              <p>{selectedOrder.shippingAddress?.street}</p>
              <p>
                {selectedOrder.shippingAddress?.city},{' '}
                {selectedOrder.shippingAddress?.state}{' '}
                {selectedOrder.shippingAddress?.zipCode}
              </p>
              <p>{selectedOrder.shippingAddress?.country}</p>
            </div>

            <div style={styles.summary}>
              <div style={styles.summaryRow}>
                <span>Items Price:</span>
                <span>${selectedOrder.itemsPrice?.toFixed(2)}</span>
              </div>
              <div style={styles.summaryRow}>
                <span>Shipping:</span>
                <span>${selectedOrder.shippingPrice?.toFixed(2)}</span>
              </div>
              <div style={styles.summaryTotal}>
                <span>Total:</span>
                <span>${selectedOrder.totalPrice?.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '30px',
  },
  title: {
    fontSize: '32px',
    marginBottom: '30px',
    color: '#2c3e50',
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '1fr 400px',
    gap: '30px',
  },
  tableContainer: {
    backgroundColor: 'white',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  statusSelect: {
    padding: '5px 10px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  viewBtn: {
    padding: '8px 12px',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
  },
  orderDetails: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    height: 'fit-content',
    position: 'sticky',
    top: '20px',
    maxHeight: '90vh',
    overflow: 'auto',
  },
  detailsTitle: {
    fontSize: '24px',
    marginBottom: '20px',
    color: '#2c3e50',
  },
  detailsSection: {
    marginBottom: '25px',
    paddingBottom: '20px',
    borderBottom: '1px solid #ddd',
  },
  orderItem: {
    display: 'flex',
    gap: '15px',
    marginBottom: '15px',
  },
  itemImage: {
    width: '80px',
    height: '80px',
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
    flex: 1,
  },
  itemName: {
    fontWeight: 'bold',
    marginBottom: '5px',
  },
  itemPrice: {
    color: '#667eea',
    fontWeight: 'bold',
    marginTop: '5px',
  },
  summary: {
    marginTop: '20px',
    paddingTop: '20px',
    borderTop: '2px solid #ddd',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '10px',
  },
  summaryTotal: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '20px',
    fontWeight: 'bold',
    marginTop: '15px',
    paddingTop: '15px',
    borderTop: '1px solid #ddd',
  },
  noData: {
    textAlign: 'center',
    padding: '40px',
    color: '#999',
  },
  loading: {
    textAlign: 'center',
    padding: '100px 0',
    fontSize: '24px',
  },
};

export default Orders;

