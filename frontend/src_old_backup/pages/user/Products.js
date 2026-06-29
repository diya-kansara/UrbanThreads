import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productsAPI } from '../../services/api';
import { getImageUrl } from '../../config/config';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await productsAPI.getAll();
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div className="container" style={styles.wrapper}>
        <h1 style={styles.title}>All Products</h1>
        
        {loading ? (
          <div style={styles.loading}>Loading products...</div>
        ) : products.length === 0 ? (
          <div style={styles.noProducts}>No products found.</div>
        ) : (
          <div style={styles.productsGrid}>
            {products.map((product) => (
              <Link
                key={product._id}
                to={`/products/${product._id}`}
                style={styles.productCard}
              >
                <div style={styles.productImage}>
                  {product.images && product.images.length > 0 ? (
                    <img
                      src={getImageUrl(product.images[0])}
                      alt={product.name}
                      style={styles.image}
                    />
                  ) : (
                    <div style={styles.placeholder}>No Image</div>
                  )}
                </div>
                <div style={styles.productInfo}>
                  <h3 style={styles.productName}>{product.name}</h3>
                  <p style={styles.productCategory}>{product.category}</p>
                  <p style={styles.productPrice}>${product.price}</p>
                </div>
              </Link>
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
    textAlign: 'center',
  },
  loading: {
    textAlign: 'center',
    padding: '100px 0',
    fontSize: '24px',
  },
  noProducts: {
    textAlign: 'center',
    padding: '100px 0',
    fontSize: '20px',
    color: '#666',
  },
  productsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '30px',
  },
  productCard: {
    backgroundColor: 'white',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    textDecoration: 'none',
    color: '#333',
    transition: 'transform 0.3s',
  },
  productImage: {
    width: '100%',
    height: '300px',
    overflow: 'hidden',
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
  productInfo: {
    padding: '20px',
  },
  productName: {
    marginBottom: '5px',
    fontSize: '18px',
  },
  productCategory: {
    color: '#666',
    fontSize: '14px',
    marginBottom: '10px',
  },
  productPrice: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#667eea',
  },
};

export default Products;

