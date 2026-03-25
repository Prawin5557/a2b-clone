import React, { createContext, useContext, useState, useEffect } from 'react';
import initialProducts from "../data/products";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // --- 1. PERSISTENCE LAYER (Lazy Initialization) ---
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
      { 
        id: "admin-master", 
        name: "Head Administrator", 
        email: "admin@gmail.com", 
        password: "admin123", 
        role: "admin", 
        status: "active" 
      }
    ];
  });

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('storedProducts');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [offers, setOffers] = useState(() => {
    const saved = localStorage.getItem('storedOffers');
    return saved ? JSON.parse(saved) : [
      { 
        id: 1, 
        title: "Tea-Time Curator", 
        detail: "15% Off Handpicked Savouries for the weekend.", 
        percentage: 15, 
        img: "/src/assets/hand2.png", 
        type: "section" 
      },
      { 
        id: 2, 
        title: "Heritage Gift", 
        detail: "Enjoy 20% OFF your very first tradition collection.", 
        percentage: 20, 
        img: "/src/assets/hand1.png", 
        type: "popup" 
      }
    ];
  });

  // --- NEW: APPLIED DISCOUNT STATE ---
  const [appliedOffer, setAppliedOffer] = useState(() => {
    const saved = localStorage.getItem('appliedOffer');
    return saved ? JSON.parse(saved) : null;
  });

  // --- 2. GLOBAL SEARCH STATE ---
  const [searchQuery, setSearchQuery] = useState("");

  // --- 3. AUTO-SYNC TO LOCAL STORAGE ---
  useEffect(() => {
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('orders', JSON.stringify(orders));
    localStorage.setItem('allUsers', JSON.stringify(allUsers));
    localStorage.setItem('storedProducts', JSON.stringify(products));
    localStorage.setItem('storedOffers', JSON.stringify(offers));
    localStorage.setItem('appliedOffer', JSON.stringify(appliedOffer)); // Sync discount
  }, [user, cart, orders, allUsers, products, offers, appliedOffer]);

  // --- 4. ACTION LOGIC ---

  // Claim Offer Action (The Discount Engine)
  const claimOffer = (offer) => {
    setAppliedOffer(offer);
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };
  
  const updateQty = (id, val) => {
    if (val < 1) return;
    setCart((prev) => 
      prev.map((item) => (item.id === id ? { ...item, qty: val } : item))
    );
  };

  // --- 5. AUTHENTICATION ---
  const login = (email, password) => {
    if (email === "admin@gmail.com" && password === "admin123") {
      const admin = allUsers.find(u => u.email === "admin@gmail.com");
      setUser(admin);
      return { success: true, role: 'admin' };
    }

    const found = allUsers.find(u => u.email === email && u.password === password);
    if (found) {
      if (found.status === "banned") return { success: false, message: "Your account has been restricted." };
      setUser(found);
      return { success: true, role: 'customer' };
    }
    return { success: false, message: "Invalid email or password credentials." };
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    setAppliedOffer(null); // Clear discount on logout
    setSearchQuery("");
    window.location.href = "/";
  };

  // --- 6. PROVIDER VALUE ---
  return (
    <AppContext.Provider value={{ 
      // States
      user, setUser, 
      cart, setCart, 
      orders, setOrders, 
      allUsers, setAllUsers, 
      products, setProducts, 
      offers, setOffers,
      appliedOffer, setAppliedOffer, // Export Discount
      searchQuery, setSearchQuery,
      
      // Functions
      addToCart, 
      removeFromCart, 
      updateQty, 
      claimOffer, // Export Claim Tool
      login,
      logout 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp error: Ensure your App.jsx is wrapped in <AppProvider>");
  }
  return context;
};