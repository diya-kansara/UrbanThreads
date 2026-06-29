import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('ut_cart');
    if (saved) {
      try { setCartItems(JSON.parse(saved)); } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('ut_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, size, color, quantity = 1) => {
    if (product.stock < quantity) throw new Error(`Only ${product.stock} in stock`);
    const existing = cartItems.find(
      i => i.product._id === product._id && i.size === size && i.color === color
    );
    if (existing) {
      const newQty = existing.quantity + quantity;
      if (product.stock < newQty) throw new Error(`Only ${product.stock} in stock`);
      setCartItems(cartItems.map(i =>
        i.product._id === product._id && i.size === size && i.color === color
          ? { ...i, quantity: newQty } : i
      ));
    } else {
      setCartItems([...cartItems, { product, size, color, quantity }]);
    }
  };

  const removeFromCart = (productId, size, color) => {
    setCartItems(cartItems.filter(
      i => !(i.product._id === productId && i.size === size && i.color === color)
    ));
  };

  const updateQuantity = (productId, size, color, quantity) => {
    if (quantity <= 0) { removeFromCart(productId, size, color); return; }
    const item = cartItems.find(
      i => i.product._id === productId && i.size === size && i.color === color
    );
    if (item && item.product.stock < quantity) throw new Error(`Only ${item.product.stock} in stock`);
    setCartItems(cartItems.map(i =>
      i.product._id === productId && i.size === size && i.color === color
        ? { ...i, quantity } : i
    ));
  };

  const clearCart   = () => setCartItems([]);
  const getCartTotal= () => cartItems.reduce((t, i) => t + i.product.price * i.quantity, 0);
  const getCartItemsCount = () => cartItems.reduce((t, i) => t + i.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, getCartTotal, getCartItemsCount }}>
      {children}
    </CartContext.Provider>
  );
};