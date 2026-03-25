import React, { createContext, useContext, useState, useEffect } from 'react';
import initialProducts from "../data/products";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // --- PERSISTENCE INITIALIZATION ---
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [allUsers, setAllUsers] = useState(() => {
    const saved = localStorage.getItem('allUsers');
    return saved ? JSON.parse(saved) : [
      { name: "Admin", email: "admin@gmail.com", password: "admin123", role: "admin", status: "active" }
    ];
  });

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('storedProducts');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  // --- NEW: SEARCH STATE ---
  const [searchQuery, setSearchQuery] = useState("");

  // --- SYNC TO LOCAL STORAGE ---
  useEffect(() => {
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('orders', JSON.stringify(orders));
    localStorage.setItem('allUsers', JSON.stringify(allUsers));
    localStorage.setItem('storedProducts', JSON.stringify(products));
  }, [user, cart, orders, allUsers, products]);

  // --- ACTIONS ---
  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.map(item => 
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };
  
  const updateQty = (id, val) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, qty: Math.max(1, val) } : item
    ));
  };

  const logout = () => {
    setUser(null);
    setCart([]); // Optional: Clear cart on logout for security
    window.location.href = "/";
  };

  return (
    <AppContext.Provider value={{ 
      // States
      user, 
      setUser, 
      cart, 
      setCart, 
      orders, 
      setOrders, 
      allUsers, 
      setAllUsers, 
      products, 
      setProducts, 
      searchQuery, 
      setSearchQuery,
      
      // Actions
      addToCart, 
      removeFromCart, 
      updateQty, 
      logout 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};