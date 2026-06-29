import React, { useEffect } from 'react';
import { FiX, FiCheckCircle, FiAlertCircle, FiInfo } from 'react-icons/fi';

const COLORS = { success: '#2d6a4f', error: '#b03030', warning: '#b06020', info: '#4a6fa5' };
const ICONS  = {
  success: <FiCheckCircle size={40} />,
  error:   <FiAlertCircle size={40} />,
  warning: <FiAlertCircle size={40} />,
  info:    <FiInfo size={40} />,
};

const Modal = ({ isOpen, onClose, type = 'info', title, message, children }) => {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;
  const color = COLORS[type] || COLORS.info;

  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, background: 'rgba(17,16,16,0.65)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 2000, backdropFilter: 'blur(4px)',
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: '#fff', borderRadius: '8px', padding: '48px 40px 36px',
        maxWidth: '420px', width: '90%', textAlign: 'center', position: 'relative',
        boxShadow: '0 24px 64px rgba(17,16,16,0.28)',
      }}>
        <button onClick={onClose} style={{
          position: 'absolute', top: '16px', right: '16px',
          background: 'none', border: 'none', color: '#aaa', cursor: 'pointer',
          display: 'flex', alignItems: 'center',
        }}><FiX size={20} /></button>

        <div style={{ color, marginBottom: '16px' }}>{ICONS[type]}</div>
        {title   && <h3 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '22px', color, marginBottom: '10px', fontWeight: 600 }}>{title}</h3>}
        {message && <p style={{ fontSize: '14px', color: '#555', lineHeight: '1.6', marginBottom: '24px' }}>{message}</p>}
        {children}
        <button onClick={onClose} style={{
          background: color, color: '#fff', border: 'none',
          padding: '11px 36px', borderRadius: '4px',
          fontSize: '12px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase',
          cursor: 'pointer', transition: 'opacity 0.2s',
        }}>OK</button>
      </div>
    </div>
  );
};

export default Modal;