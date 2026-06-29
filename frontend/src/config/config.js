export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
export const BASE_URL = process.env.REACT_APP_BASE_URL || 'http://localhost:5000';

export const getImageUrl = (imagePath) => {
  if (!imagePath) return 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80';
  if (imagePath.startsWith('http')) return imagePath;
  return `${BASE_URL}${imagePath}`;
};

// Fallback images by category
export const getCategoryImage = (category) => {
  const map = {
    'Shirts':      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
    'Jeans':       'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80',
    'T-Shirts':    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
    'Jackets':     'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80',
    'Accessories': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
  };
  return map[category] || 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80';
};