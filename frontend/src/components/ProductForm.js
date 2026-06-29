import React, { useState, useEffect } from 'react';
import { productsAPI } from '../services/api';
import { toast } from 'react-toastify';
import { FiX, FiPlus } from 'react-icons/fi';

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const ProductForm = ({ product, onClose, onSuccess }) => {
  const [form, setForm] = useState({
    name: '', description: '', price: '', category: 'Shirts',
    sizes: [], colors: [], stock: '', featured: false,
  });
  const [colorInput, setColorInput] = useState('');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || '', description: product.description || '',
        price: product.price || '', category: product.category || 'Shirts',
        sizes: product.sizes || [], colors: product.colors || [],
        stock: product.stock || '', featured: product.featured || false,
      });
    }
  }, [product]);

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const toggleSize = size => {
    setForm(f => ({
      ...f, sizes: f.sizes.includes(size) ? f.sizes.filter(s => s !== size) : [...f.sizes, size],
    }));
  };

  const addColor = () => {
    const v = colorInput.trim();
    if (v && !form.colors.includes(v)) {
      setForm(f => ({ ...f, colors: [...f.colors, v] }));
      setColorInput('');
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      data.append('name', form.name);
      data.append('description', form.description);
      data.append('price', form.price);
      data.append('category', form.category);
      data.append('stock', form.stock);
      data.append('featured', form.featured);
      form.sizes.forEach(s => data.append('sizes', s));
      form.colors.forEach(c => data.append('colors', c));
      images.forEach(img => data.append('images', img));

      if (product) { await productsAPI.update(product._id, data); toast.success('Product updated'); }
      else          { await productsAPI.create(data);             toast.success('Product created'); }
      onSuccess();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(17,16,16,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
      <div style={{ background: '#fff', borderRadius: '8px', width: '90%', maxWidth: '600px', maxHeight: '90vh', overflow: 'auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 28px', borderBottom: '1px solid #ede9e2' }}>
          <h2 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '22px', fontWeight: 600 }}>
            {product ? 'Edit Product' : 'Add Product'}
          </h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#aaa', cursor: 'pointer' }}><FiX size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '24px 28px' }}>
          <div className="form-group">
            <label>Product Name *</label>
            <input name="name" value={form.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Description *</label>
            <textarea name="description" value={form.description} onChange={handleChange} required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>Price (₹) *</label>
              <input type="number" name="price" value={form.price} onChange={handleChange} min="0" step="0.01" required />
            </div>
            <div className="form-group">
              <label>Stock *</label>
              <input type="number" name="stock" value={form.stock} onChange={handleChange} min="0" required />
            </div>
          </div>
          <div className="form-group">
            <label>Category *</label>
            <select name="category" value={form.category} onChange={handleChange}>
              {['Shirts','Jeans','T-Shirts','Jackets','Accessories'].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>

          {/* Sizes */}
          <div className="form-group">
            <label>Sizes</label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {SIZES.map(s => (
                <button key={s} type="button" onClick={() => toggleSize(s)} style={{
                  padding: '7px 14px', borderRadius: '4px', fontSize: '13px', fontWeight: 600,
                  border: form.sizes.includes(s) ? '1.5px solid #8b6f47' : '1.5px solid #d4cfc8',
                  background: form.sizes.includes(s) ? '#8b6f47' : '#fff',
                  color: form.sizes.includes(s) ? '#fff' : '#3a3a3a',
                  cursor: 'pointer', transition: 'all 0.15s',
                }}>{s}</button>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div className="form-group">
            <label>Colors</label>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
              <input
                value={colorInput} onChange={e => setColorInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addColor(); } }}
                placeholder="e.g. Navy Blue" style={{ flex: 1, padding: '9px 12px', border: '1px solid #d4cfc8', borderRadius: '4px', fontSize: '14px', outline: 'none' }}
              />
              <button type="button" onClick={addColor} style={{ background: '#8b6f47', color: '#fff', border: 'none', borderRadius: '4px', padding: '9px 14px', cursor: 'pointer' }}><FiPlus size={16} /></button>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {form.colors.map(c => (
                <span key={c} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 10px', background: '#ede9e2', borderRadius: '4px', fontSize: '12px', fontWeight: 500 }}>
                  {c}
                  <button type="button" onClick={() => setForm(f => ({ ...f, colors: f.colors.filter(x => x !== c) }))} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#888', lineHeight: 1, padding: 0, fontSize: '14px' }}>×</button>
                </span>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Product Images</label>
            <input type="file" multiple accept="image/*" onChange={e => setImages(Array.from(e.target.files))} style={{ padding: '8px 0', border: 'none', background: 'none' }} />
            {product && <p style={{ fontSize: '12px', color: '#888', marginTop: '4px' }}>Leave empty to keep existing images</p>}
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', cursor: 'pointer', marginBottom: '24px' }}>
            <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} />
            <span>Feature this product on homepage</span>
          </label>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
            <button type="button" onClick={onClose} style={{ padding: '11px 24px', background: 'none', border: '1px solid #d4cfc8', borderRadius: '4px', fontSize: '13px', color: '#555', cursor: 'pointer' }}>Cancel</button>
            <button type="submit" disabled={loading} style={{ padding: '11px 28px', background: loading ? '#bba880' : '#8b6f47', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '13px', fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', letterSpacing: '0.04em' }}>
              {loading ? 'Saving…' : product ? 'Update Product' : 'Create Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;