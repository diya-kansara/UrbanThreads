import React, { useState, useEffect } from 'react';
import { productsAPI } from '../../services/api';
import { getImageUrl, getCategoryImage } from '../../config/config';
import { toast } from 'react-toastify';
import { FiEdit2, FiTrash2, FiPlus, FiSearch } from 'react-icons/fi';
import ProductForm from '../../components/ProductForm';

const AdminProducts = () => {
  const [products, setProducts]       = useState([]);
  const [filtered, setFiltered]       = useState([]);
  const [loading, setLoading]         = useState(true);
  const [search, setSearch]           = useState('');
  const [showForm, setShowForm]       = useState(false);
  const [editProduct, setEditProduct] = useState(null);

  useEffect(() => { fetchProducts(); }, []);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(products.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)));
  }, [search, products]);

  const fetchProducts = async () => {
    try {
      const res = await productsAPI.getAll();
      setProducts(res.data);
      setFiltered(res.data);
    } catch { toast.error('Failed to load products'); }
    finally { setLoading(false); }
  };

  const handleDelete = async id => {
    if (!window.confirm('Delete this product?')) return;
    try { await productsAPI.delete(id); toast.success('Product deleted'); fetchProducts(); }
    catch { toast.error('Failed to delete'); }
  };

  const handleFormClose = () => { setShowForm(false); setEditProduct(null); };
  const handleFormSuccess = () => { handleFormClose(); fetchProducts(); };

  if (loading) return <div style={{ textAlign: 'center', padding: '120px 0' }}><div className="spinner" /></div>;

  return (
    <div style={{ padding: '40px' }}>
      {showForm && <ProductForm product={editProduct} onClose={handleFormClose} onSuccess={handleFormSuccess} />}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
        <div>
          <p style={eyebrow}>Inventory</p>
          <h1 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '36px', fontWeight: 300, color: '#111010' }}>Products</h1>
          <p style={{ color: '#7a7670', fontSize: '13px', marginTop: '4px' }}>{products.length} total products</p>
        </div>
        <button onClick={() => { setEditProduct(null); setShowForm(true); }} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#111010', color: '#fff', border: 'none', borderRadius: '4px', padding: '12px 22px', fontSize: '12px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', transition: 'background 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.background = '#8b6f47'}
          onMouseLeave={e => e.currentTarget.style.background = '#111010'}
        >
          <FiPlus size={15} /> Add Product
        </button>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: '24px', maxWidth: '400px' }}>
        <FiSearch size={15} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products…"
          style={{ width: '100%', padding: '11px 14px 11px 40px', border: '1px solid #d4cfc8', borderRadius: '4px', fontSize: '14px', outline: 'none', background: '#fff', fontFamily: 'DM Sans, sans-serif' }}
          onFocus={e => e.target.style.borderColor = '#8b6f47'}
          onBlur={e  => e.target.style.borderColor = '#d4cfc8'}
        />
      </div>

      {/* Table */}
      <div style={{ background: '#fff', border: '1px solid #ede9e2', borderRadius: '6px', overflow: 'hidden' }}>
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Featured</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan="6" style={{ textAlign: 'center', padding: '48px', color: '#7a7670' }}>No products found</td></tr>
            ) : filtered.map(p => {
              const img = p.images?.length ? getImageUrl(p.images[0]) : getCategoryImage(p.category);
              return (
                <tr key={p._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <div style={{ width: '52px', height: '58px', borderRadius: '4px', overflow: 'hidden', background: '#f5f2ed', flexShrink: 0 }}>
                        <img src={img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <div>
                        <p style={{ fontSize: '14px', fontWeight: 500, color: '#111010', marginBottom: '2px' }}>{p.name}</p>
                        <p style={{ fontSize: '11px', color: '#7a7670' }}>{p.sizes?.join(', ') || '—'}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span style={{ display: 'inline-block', padding: '3px 10px', background: '#f5f2ed', borderRadius: '4px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#8b6f47' }}>{p.category}</span>
                  </td>
                  <td style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '18px', fontWeight: 600 }}>₹{p.price}</td>
                  <td>
                    <span style={{ color: p.stock === 0 ? '#b03030' : p.stock <= 5 ? '#b06020' : '#2d6a4f', fontWeight: 600, fontSize: '14px' }}>{p.stock}</span>
                  </td>
                  <td>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11px', fontWeight: 700, color: p.featured ? '#8b6f47' : '#d4cfc8' }}>
                      {p.featured ? '★ Yes' : '—'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                      <button onClick={() => { setEditProduct(p); setShowForm(true); }} style={actionBtn('#eff6ff', '#2563eb')}><FiEdit2 size={14} /></button>
                      <button onClick={() => handleDelete(p._id)} style={actionBtn('#fef2f2', '#b03030')}><FiTrash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const eyebrow   = { fontSize: '11px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8b6f47', marginBottom: '6px', display: 'block' };
const actionBtn = (bg, color) => ({ width: '34px', height: '34px', background: bg, color, border: 'none', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'opacity 0.15s' });

export default AdminProducts;