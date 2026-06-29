import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productsAPI } from '../../services/api';
import { getImageUrl } from '../../config/config';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await productsAPI.getAll({ featured: 'true', sort: 'newest' });
      setFeaturedProducts(response.data.slice(0, 8));
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { name: 'Shirts', image: '👔' },
    { name: 'Jeans', image: '👖' },
    { name: 'T-Shirts', image: '👕' },
    { name: 'Jackets', image: '🧥' },
  ];

  return (
    <div>
      {/* Hero Banner */}
      <section style={styles.hero}>
        <div className="container" style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Urban Threads</h1>
          <p style={styles.heroSubtitle}>Men's Casual Wear Collection</p>
          <Link to="/products" style={styles.ctaButton}>
            Shop Now
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section style={styles.section}>
        <div className="container">
          <h2 style={styles.sectionTitle}>Shop by Category</h2>
          <div style={styles.categoriesGrid}>
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/products?category=${category.name}`}
                style={styles.categoryCard}
              >
                <div style={styles.categoryIcon}>{category.image}</div>
                <h3>{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section style={styles.section}>
        <div className="container">
          <h2 style={styles.sectionTitle}>Featured Products</h2>
          {loading ? (
            <p>Loading...</p>
          ) : (
            <div style={styles.productsGrid}>
              {featuredProducts.map((product) => (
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
                    <p style={styles.productPrice}>${product.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

const styles = {
  hero: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '100px 0',
    textAlign: 'center',
  },
  heroContent: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  heroTitle: {
    fontSize: '48px',
    marginBottom: '20px',
  },
  heroSubtitle: {
    fontSize: '24px',
    marginBottom: '30px',
  },
  ctaButton: {
    display: 'inline-block',
    padding: '15px 40px',
    backgroundColor: 'white',
    color: '#667eea',
    textDecoration: 'none',
    borderRadius: '5px',
    fontWeight: 'bold',
    fontSize: '18px',
  },
  section: {
    padding: '60px 0',
  },
  sectionTitle: {
    fontSize: '32px',
    marginBottom: '40px',
    textAlign: 'center',
  },
  categoriesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '30px',
  },
  categoryCard: {
    textAlign: 'center',
    padding: '30px',
    backgroundColor: 'white',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    textDecoration: 'none',
    color: '#333',
    transition: 'transform 0.3s',
  },
  categoryIcon: {
    fontSize: '60px',
    marginBottom: '15px',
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
    marginBottom: '10px',
    fontSize: '18px',
  },
  productPrice: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#667eea',
  },
};

export default Home;

