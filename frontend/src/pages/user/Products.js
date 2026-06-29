import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { productsAPI } from '../../services/api';
import { ProductCard } from './Home';
import { FiSearch, FiFilter, FiX } from 'react-icons/fi';

const CATEGORIES = ['All', 'Shirts', 'Jeans', 'T-Shirts', 'Jackets', 'Accessories'];
const SIZES      = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const SORTS      = [
  { value: '',           label: 'Default' },
  { value: 'newest',     label: 'Newest First' },
  { value: 'price-low',  label: 'Price: Low → High' },
  { value: 'price-high', label: 'Price: High → Low' },
];

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [filters, setFilters]   = useState({ category: '', size: '', sort: '', minPrice: '', maxPrice: '' });
  const [filtersOpen, setFiltersOpen] = useState(true);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const cat = searchParams.get('category') || '';
    setFilters(f => ({ ...f, category: cat }));
  }, [searchParams]);

  useEffect(() => {
    fetchProducts();
  }, [filters, search]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.category) params.category = filters.category;
      if (filters.size)     params.size      = filters.size;
      if (filters.sort)     params.sort      = filters.sort;
      if (filters.minPrice) params.minPrice  = filters.minPrice;
      if (filters.maxPrice) params.maxPrice  = filters.maxPrice;
      if (search)           params.search    = search;
      const res = await productsAPI.getAll(params);
      setProducts(res.data);
    } catch {}
    finally { setLoading(false); }
  };

  const clearFilters = () => {
    setFilters({ category: '', size: '', sort: '', minPrice: '', maxPrice: '' });
    setSearch('');
  };

  const activeCount = [filters.category, filters.size, filters.sort, filters.minPrice, filters.maxPrice, search].filter(Boolean).length;

  return (
    <div style={{ padding: '48px 0 80px' }}>
      <div className="container">
        {/* Page Header */}
        <div style={{ marginBottom: '40px' }}>
          <p style={eyebrow}>Men's Collection</p>
          <h1 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '42px', fontWeight: 300, color: '#111010', lineHeight: 1.1 }}>
            {filters.category || 'All Products'}
          </h1>
          <p style={{ color: '#7a7670', fontSize: '13px', marginTop: '8px' }}>
            {loading ? '…' : `${products.length} item${products.length !== 1 ? 's' : ''}`}
          </p>
        </div>

        {/* Search + Sort bar */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', alignItems: 'center' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <FiSearch size={15} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products…"
              style={{ width: '100%', padding: '11px 14px 11px 40px', border: '1px solid #d4cfc8', borderRadius: '4px', fontSize: '14px', outline: 'none', background: '#fff', fontFamily: 'DM Sans, sans-serif' }}
              onFocus={e => e.target.style.borderColor = '#8b6f47'}
              onBlur={e  => e.target.style.borderColor = '#d4cfc8'}
            />
          </div>
          <select value={filters.sort} onChange={e => setFilters(f => ({ ...f, sort: e.target.value }))}
            style={{ padding: '11px 14px', border: '1px solid #d4cfc8', borderRadius: '4px', fontSize: '13px', background: '#fff', color: '#3a3a3a', outline: 'none', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', minWidth: '200px' }}>
            {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
          <button onClick={() => setFiltersOpen(!filtersOpen)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '11px 18px', border: '1px solid #d4cfc8', borderRadius: '4px', background: filtersOpen ? '#8b6f47' : '#fff', color: filtersOpen ? '#fff' : '#3a3a3a', fontSize: '13px', cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'DM Sans, sans-serif' }}>
            <FiFilter size={14} /> Filters {activeCount > 0 && `(${activeCount})`}
          </button>
          {activeCount > 0 && (
            <button onClick={clearFilters} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '11px 14px', border: '1px solid #e8ddd0', borderRadius: '4px', background: '#e8ddd0', color: '#8b6f47', fontSize: '12px', fontWeight: 600, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif' }}>
              <FiX size={13} /> Clear
            </button>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: filtersOpen ? '240px 1fr' : '1fr', gap: '32px' }}>
          {/* Sidebar Filters */}
          {filtersOpen && (
            <aside>
              <div style={{ background: '#fff', borderRadius: '4px', padding: '24px', border: '1px solid #ede9e2', position: 'sticky', top: '88px' }}>
                {/* Category */}
                <div style={{ marginBottom: '28px' }}>
                  <p style={filterHead}>Category</p>
                  {CATEGORIES.map(c => (
                    <button key={c} onClick={() => setFilters(f => ({ ...f, category: c === 'All' ? '' : c }))}
                      style={{ display: 'block', width: '100%', textAlign: 'left', padding: '8px 0', background: 'none', border: 'none', fontSize: '14px', cursor: 'pointer', color: (filters.category === c || (c === 'All' && !filters.category)) ? '#8b6f47' : '#555', fontWeight: (filters.category === c || (c === 'All' && !filters.category)) ? 600 : 400, fontFamily: 'DM Sans, sans-serif', borderBottom: '1px solid #f5f2ed' }}>
                      {c}
                    </button>
                  ))}
                </div>

                {/* Size */}
                <div style={{ marginBottom: '28px' }}>
                  <p style={filterHead}>Size</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {SIZES.map(s => (
                      <button key={s} onClick={() => setFilters(f => ({ ...f, size: f.size === s ? '' : s }))}
                        style={{ width: '42px', height: '36px', border: filters.size === s ? '1.5px solid #8b6f47' : '1.5px solid #d4cfc8', borderRadius: '4px', background: filters.size === s ? '#8b6f47' : '#fff', color: filters.size === s ? '#fff' : '#3a3a3a', fontSize: '12px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s', fontFamily: 'DM Sans, sans-serif' }}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div>
                  <p style={filterHead}>Price Range</p>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <input type="number" placeholder="Min" value={filters.minPrice} onChange={e => setFilters(f => ({ ...f, minPrice: e.target.value }))}
                      style={{ width: '80px', padding: '8px 10px', border: '1px solid #d4cfc8', borderRadius: '4px', fontSize: '13px', outline: 'none', fontFamily: 'DM Sans, sans-serif' }} />
                    <span style={{ color: '#aaa', fontSize: '13px' }}>–</span>
                    <input type="number" placeholder="Max" value={filters.maxPrice} onChange={e => setFilters(f => ({ ...f, maxPrice: e.target.value }))}
                      style={{ width: '80px', padding: '8px 10px', border: '1px solid #d4cfc8', borderRadius: '4px', fontSize: '13px', outline: 'none', fontFamily: 'DM Sans, sans-serif' }} />
                  </div>
                </div>
              </div>
            </aside>
          )}

          {/* Products Grid */}
          <div>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '80px 0' }}><div className="spinner" /></div>
            ) : products.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '80px 0' }}>
                <p style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '28px', color: '#7a7670', fontWeight: 300 }}>No products found</p>
                <p style={{ fontSize: '13px', color: '#aaa', marginTop: '8px' }}>Try adjusting your filters</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
                {products.map(p => <ProductCard key={p._id} product={p} onClick={() => navigate(`/products/${p._id}`)} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const eyebrow   = { fontSize: '11px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8b6f47', marginBottom: '8px' };
const filterHead= { fontSize: '10px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#3a3a3a', marginBottom: '14px' };

export default Products;