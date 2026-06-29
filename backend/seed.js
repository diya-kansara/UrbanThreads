const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const products = [
  {
    name: 'Classic White T-Shirt',
    description: 'Comfortable and versatile white cotton t-shirt perfect for everyday wear. Made from 100% premium cotton.',
    price: 29.99,
    category: 'T-Shirts',
    images: ['/uploads/download.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White', 'Black'],
    stock: 50,
    featured: true,
  },
  {
    name: 'Slim Fit Denim Jeans',
    description: 'Modern slim-fit jeans with stretch for comfort. Perfect for casual and semi-formal occasions.',
    price: 79.99,
    category: 'Jeans',
    images: ['/uploads/jeans.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Blue', 'Black'],
    stock: 35,
    featured: true,
  },
  {
    name: 'Casual Button-Down Shirt',
    description: 'Classic button-down shirt in a comfortable fit. Great for office or casual outings.',
    price: 59.99,
    category: 'Shirts',
    images: ['/uploads/btndwnshrt.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Navy Blue', 'Light Blue', 'White'],
    stock: 40,
    featured: true,
  },
  {
    name: 'Leather Jacket',
    description: 'Genuine leather jacket with a classic design. Durable and stylish for any season.',
    price: 199.99,
    category: 'Jackets',
    images: ['/uploads/leatherjct.jpg'],
    sizes: ['M', 'L', 'XL'],
    colors: ['Black', 'Brown'],
    stock: 20,
    featured: true,
  },
  {
    name: 'Graphic Print T-Shirt',
    description: 'Trendy graphic print t-shirt with unique designs. Made from soft cotton blend.',
    price: 34.99,
    category: 'T-Shirts',
    images: ['/uploads/grctshrt.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Gray', 'Black'],
    stock: 45,
    featured: false,
  },
  {
    name: 'Relaxed Fit Jeans',
    description: 'Comfortable relaxed-fit jeans with a classic look. Perfect for everyday wear.',
    price: 69.99,
    category: 'Jeans',
    images: ['/uploads/rlxftjns.jpg'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Blue', 'Light Blue'],
    stock: 30,
    featured: false,
  },
  {
    name: 'Formal Dress Shirt',
    description: 'Elegant formal dress shirt perfect for business and special occasions.',
    price: 64.99,
    category: 'Shirts',
    images: ['/uploads/frmlshrt.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White', 'Light Blue'],
    stock: 38,
    featured: false,
  },
  {
    name: 'Bomber Jacket',
    description: 'Stylish bomber jacket with a modern design. Lightweight and comfortable.',
    price: 89.99,
    category: 'Jackets',
    images: ['/uploads/bmbrjct.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy Blue'],
    stock: 25,
    featured: false,
  },
  {
    name: 'Cotton Polo Shirt',
    description: 'Classic polo shirt in premium cotton. Versatile for casual and smart-casual looks.',
    price: 49.99,
    category: 'T-Shirts',
    images: ['/uploads/polotshrt.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Navy Blue', 'White', 'Gray'],
    stock: 42,
    featured: false,
  },
  {
    name: 'Skinny Fit Jeans',
    description: 'Modern skinny-fit jeans with a sleek silhouette. Perfect for a contemporary look.',
    price: 74.99,
    category: 'Jeans',
    images: ['/uploads/sknyjns.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Blue'],
    stock: 28,
    featured: false,
  },
  {
    name: 'Oxford Shirt',
    description: 'Classic oxford button-down shirt. Timeless style for any occasion.',
    price: 54.99,
    category: 'Shirts',
    images: ['/uploads/oxfordshrt.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White', 'Blue', 'Pink'],
    stock: 36,
    featured: false,
  },
  {
    name: 'Denim Jacket',
    description: 'Classic denim jacket with a timeless design. Perfect for layering.',
    price: 79.99,
    category: 'Jackets',
    images: ['/uploads/denimjct.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Blue', 'Black'],
    stock: 22,
    featured: false,
  },
  {
    name: 'V-Neck T-Shirt',
    description: 'Comfortable v-neck t-shirt in soft cotton. Great for layering or wearing alone.',
    price: 27.99,
    category: 'T-Shirts',
    images: ['/uploads/vnecktshrt.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Gray', 'White'],
    stock: 48,
    featured: false,
  },
  {
    name: 'Straight Fit Jeans',
    description: 'Classic straight-fit jeans with a traditional look. Comfortable and durable.',
    price: 72.99,
    category: 'Jeans',
    images: ['/uploads/straightftjns.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Blue', 'Dark Blue'],
    stock: 33,
    featured: false,
  },
  {
    name: 'Linen Shirt',
    description: 'Breathable linen shirt perfect for warm weather. Lightweight and comfortable.',
    price: 59.99,
    category: 'Shirts',
    images: ['/uploads/linenshrt.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Beige', 'White', 'Light Blue'],
    stock: 31,
    featured: false,
  },
  {
    name: 'Hooded Jacket',
    description: 'Comfortable hooded jacket with a modern design. Perfect for casual outings.',
    price: 94.99,
    category: 'Jackets',
    images: ['/uploads/hoodedjct.jpg'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Gray', 'Navy Blue'],
    stock: 18,
    featured: false,
  },
  {
    name: 'Long Sleeve T-Shirt',
    description: 'Comfortable long sleeve t-shirt in premium cotton. Perfect for cooler weather.',
    price: 39.99,
    category: 'T-Shirts',
    images: ['/uploads/longslvtshrt.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Gray', 'Navy Blue'],
    stock: 44,
    featured: false,
  },
  {
    name: 'Bootcut Jeans',
    description: 'Classic bootcut jeans with a relaxed fit through the thigh. Timeless style.',
    price: 76.99,
    category: 'Jeans',
    images: ['/uploads/bootcutjns.jpg'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Blue', 'Dark Blue'],
    stock: 27,
    featured: false,
  },
  {
    name: 'Flannel Shirt',
    description: 'Warm and comfortable flannel shirt. Perfect for autumn and winter seasons.',
    price: 54.99,
    category: 'Shirts',
    images: ['/uploads/flannelshrt.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Red/Black', 'Blue/White', 'Green/Black'],
    stock: 29,
    featured: false,
  },
  {
    name: 'Windbreaker Jacket',
    description: 'Lightweight windbreaker jacket perfect for outdoor activities. Water-resistant.',
    price: 69.99,
    category: 'Jackets',
    images: ['/uploads/windbrkrjct.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy Blue', 'Red'],
    stock: 21,
    featured: false,
  },
];

const seedProducts = async () => {
  try {
    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert demo products
    const createdProducts = await Product.insertMany(products);
    console.log(`✅ Successfully seeded ${createdProducts.length} products!`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

// Run the seed function
seedProducts();

