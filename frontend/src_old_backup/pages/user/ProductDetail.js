import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productsAPI } from '../../services/api';
import { CartContext } from '../../context/CartContext';
import { AuthContext } from '../../context/AuthContext';
import Modal from '../../components/Modal';
import { getImageUrl } from '../../config/config';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [modal, setModal] = useState({ isOpen: false, type: 'info', title: '', message: '' });

  useEffect(() => {
    fetchProduct();
    fetchRelatedProducts();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await productsAPI.getById(id);
      setProduct(response.data);
      if (response.data.sizes && response.data.sizes.length > 0) {
        setSelectedSize(response.data.sizes[0]);
      }
      if (response.data.colors && response.data.colors.length > 0) {
        setSelectedColor(response.data.colors[0]);
      }
    } catch (error) {
      console.error('Error fetching product:', error);
      setModal({
        isOpen: true,
        type: 'error',
        title: 'Error',
        message: 'Product not found',
      });
      setTimeout(() => {
        navigate('/products');
      }, 2000);
    } finally {
      setLoading(false);
    }
  };

  const fetchRelatedProducts = async () => {
    try {
      const response = await productsAPI.getRelated(id);
      setRelatedProducts(response.data);
    } catch (error) {
      console.error('Error fetching related products:', error);
    }
  };

  const handleAddToCart = () => {
    if (!user) {
      setModal({
        isOpen: true,
        type: 'error',
        title: 'Login Required',
        message: 'Please login to add items to cart',
      });
      setTimeout(() => {
        navigate('/login');
      }, 2000);
      return;
    }

    if (!selectedSize) {
      setModal({
        isOpen: true,
        type: 'error',
        title: 'Validation Error',
        message: 'Please select a size',
      });
      return;
    }

    if (!selectedColor) {
      setModal({
        isOpen: true,
        type: 'error',
        title: 'Validation Error',
        message: 'Please select a color',
      });
      return;
    }

    if (product.stock < quantity) {
      setModal({
        isOpen: true,
        type: 'error',
        title: 'Stock Error',
        message: `Insufficient stock. Available: ${product.stock}`,
      });
      return;
    }

    try {
      addToCart(product, selectedSize, selectedColor, quantity);
      setModal({
        isOpen: true,
        type: 'success',
        title: 'Success',
        message: 'Product added to cart!',
      });
    } catch (error) {
      setModal({
        isOpen: true,
        type: 'error',
        title: 'Error',
        message: error.message || 'Failed to add product to cart',
      });
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading...</div>;
  }

  if (!product) {
    return null;
  }

  return (
    <>
      <Modal
        isOpen={modal.isOpen}
        onClose={() => setModal({ ...modal, isOpen: false })}
        type={modal.type}
        title={modal.title}
        message={modal.message}
      />
      <div style={styles.container}>
        <div className="container" style={styles.wrapper}>
        {/* Product Images */}
        <div style={styles.imagesSection}>
          <div style={styles.mainImage}>
            {product.images && product.images.length > 0 ? (
              <img
                src={getImageUrl(product.images[selectedImage])}
                alt={product.name}
                style={styles.image}
              />
            ) : (
              <div style={styles.placeholder}>No Image</div>
            )}
          </div>
          {product.images && product.images.length > 1 && (
            <div style={styles.thumbnailContainer}>
              {product.images.map((img, index) => (
                <img
                  key={index}
                  src={getImageUrl(img)}
                  alt={`${product.name} ${index + 1}`}
                  style={{
                    ...styles.thumbnail,
                    border: selectedImage === index ? '2px solid #667eea' : 'none',
                  }}
                  onClick={() => setSelectedImage(index)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div style={styles.infoSection}>
          <h1 style={styles.name}>{product.name}</h1>
          <p style={styles.category}>{product.category}</p>
          <p style={styles.price}>${product.price}</p>
          <p style={styles.description}>{product.description}</p>

          {/* Size Selection */}
          {product.sizes && product.sizes.length > 0 && (
            <div style={styles.optionGroup}>
              <label style={styles.label}>Size:</label>
              <div style={styles.options}>
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    style={{
                      ...styles.optionBtn,
                      backgroundColor: selectedSize === size ? '#667eea' : 'white',
                      color: selectedSize === size ? 'white' : '#333',
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color Selection */}
          {product.colors && product.colors.length > 0 && (
            <div style={styles.optionGroup}>
              <label style={styles.label}>Color:</label>
              <div style={styles.options}>
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    style={{
                      ...styles.optionBtn,
                      backgroundColor: selectedColor === color ? '#667eea' : 'white',
                      color: selectedColor === color ? 'white' : '#333',
                    }}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div style={styles.optionGroup}>
            <label style={styles.label}>Quantity:</label>
            <div style={styles.quantityControls}>
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                style={styles.quantityBtn}
              >
                -
              </button>
              <span style={styles.quantity}>{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                style={styles.quantityBtn}
              >
                +
              </button>
            </div>
            <p style={styles.stock}>Stock: {product.stock}</p>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            style={{
              ...styles.addToCartBtn,
              opacity: product.stock === 0 ? 0.5 : 1,
            }}
          >
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section style={styles.relatedSection}>
          <div className="container">
            <h2 style={styles.sectionTitle}>Related Products</h2>
            <div style={styles.relatedGrid}>
              {relatedProducts.map((relatedProduct) => (
                <div
                  key={relatedProduct._id}
                  onClick={() => navigate(`/products/${relatedProduct._id}`)}
                  style={styles.relatedCard}
                >
                  <div style={styles.relatedImage}>
                    {relatedProduct.images && relatedProduct.images.length > 0 ? (
                      <img
                        src={getImageUrl(relatedProduct.images[0])}
                        alt={relatedProduct.name}
                        style={styles.image}
                      />
                    ) : (
                      <div style={styles.placeholder}>No Image</div>
                    )}
                  </div>
                  <div style={styles.relatedInfo}>
                    <h3>{relatedProduct.name}</h3>
                    <p>${relatedProduct.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      </div>
    </>
  );
};

const styles = {
  container: {
    padding: '40px 0',
    minHeight: '80vh',
  },
  wrapper: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '50px',
    marginBottom: '50px',
  },
  imagesSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  mainImage: {
    width: '100%',
    height: '500px',
    backgroundColor: '#f5f5f5',
    borderRadius: '10px',
    overflow: 'hidden',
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
  thumbnailContainer: {
    display: 'flex',
    gap: '10px',
  },
  thumbnail: {
    width: '80px',
    height: '80px',
    objectFit: 'cover',
    borderRadius: '5px',
    cursor: 'pointer',
    border: '2px solid transparent',
  },
  infoSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  name: {
    fontSize: '32px',
    marginBottom: '10px',
  },
  category: {
    color: '#666',
    fontSize: '18px',
  },
  price: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#667eea',
  },
  description: {
    fontSize: '16px',
    lineHeight: '1.6',
    color: '#555',
  },
  optionGroup: {
    marginTop: '20px',
  },
  label: {
    display: 'block',
    marginBottom: '10px',
    fontWeight: '500',
  },
  options: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
  },
  optionBtn: {
    padding: '10px 20px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
  quantityControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  quantityBtn: {
    width: '40px',
    height: '40px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '20px',
    backgroundColor: 'white',
  },
  quantity: {
    fontSize: '18px',
    fontWeight: 'bold',
  },
  stock: {
    marginTop: '10px',
    color: '#666',
  },
  addToCartBtn: {
    padding: '15px 40px',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '18px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '20px',
  },
  relatedSection: {
    padding: '60px 0',
    backgroundColor: '#f9f9f9',
  },
  sectionTitle: {
    fontSize: '28px',
    marginBottom: '30px',
    textAlign: 'center',
  },
  relatedGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '30px',
  },
  relatedCard: {
    backgroundColor: 'white',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    cursor: 'pointer',
    transition: 'transform 0.3s',
  },
  relatedImage: {
    width: '100%',
    height: '250px',
    overflow: 'hidden',
    backgroundColor: '#f5f5f5',
  },
  relatedInfo: {
    padding: '15px',
  },
  loading: {
    textAlign: 'center',
    padding: '100px 0',
    fontSize: '24px',
  },
};

export default ProductDetail;

