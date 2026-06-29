import React from 'react';
import { FiX, FiCheckCircle, FiAlertCircle, FiInfo } from 'react-icons/fi';

const Modal = ({ isOpen, onClose, type = 'info', title, message, children }) => {
  if (!isOpen) return null;

  const icons = {
    success: <FiCheckCircle style={{ color: '#2ecc71', fontSize: '48px' }} />,
    error: <FiAlertCircle style={{ color: '#e74c3c', fontSize: '48px' }} />,
    warning: <FiAlertCircle style={{ color: '#f39c12', fontSize: '48px' }} />,
    info: <FiInfo style={{ color: '#3498db', fontSize: '48px' }} />,
  };

  const colors = {
    success: '#2ecc71',
    error: '#e74c3c',
    warning: '#f39c12',
    info: '#3498db',
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button style={styles.closeBtn} onClick={onClose}>
          <FiX />
        </button>
        <div style={styles.content}>
          <div style={styles.iconContainer}>{icons[type]}</div>
          {title && <h2 style={{ ...styles.title, color: colors[type] }}>{title}</h2>}
          {message && <p style={styles.message}>{message}</p>}
          {children}
        </div>
        <div style={styles.footer}>
          <button
            style={{ ...styles.button, backgroundColor: colors[type] }}
            onClick={onClose}
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modal: {
    backgroundColor: 'white',
    borderRadius: '10px',
    padding: '30px',
    maxWidth: '500px',
    width: '90%',
    maxHeight: '90vh',
    overflow: 'auto',
    position: 'relative',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
  },
  closeBtn: {
    position: 'absolute',
    top: '15px',
    right: '15px',
    background: 'none',
    border: 'none',
    fontSize: '24px',
    cursor: 'pointer',
    color: '#666',
    padding: '5px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    textAlign: 'center',
    padding: '20px 0',
  },
  iconContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '20px',
  },
  title: {
    fontSize: '24px',
    marginBottom: '15px',
    fontWeight: 'bold',
  },
  message: {
    fontSize: '16px',
    color: '#666',
    lineHeight: '1.6',
    marginBottom: '20px',
  },
  footer: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '20px',
  },
  button: {
    padding: '12px 40px',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'opacity 0.3s',
  },
};

export default Modal;

