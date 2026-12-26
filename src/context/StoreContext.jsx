import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { FALLBACK_PRODUCTS, convertToPKR } from "../data/storeData";

const StoreContext = createContext(null);

export const StoreProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [usingFallback, setUsingFallback] = useState(false);

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('bazaarpk_cart_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('bazaarpk_wishlist_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem('bazaarpk_cart_v1', JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('bazaarpk_wishlist_v1', JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  const showToast = (message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    setUsingFallback(false);
    try {
      const response = await fetch('https://fakestoreapi.com/products');
      if (!response.ok) {
        throw new Error(`Unable to connect (${response.status})`);
      }
      const data = await response.json();
      const enrichedProducts = data.map((item) => ({
        ...item,
        pricePKR: convertToPKR(item.price)
      }));
      setProducts(enrichedProducts);
    } catch (err) {
      setError(err.message || 'Unable to load products right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const loadFallbackCatalog = () => {
    const enriched = FALLBACK_PRODUCTS.map((item) => ({
      ...item,
      pricePKR: convertToPKR(item.price)
    }));
    setProducts(enriched);
    setError(null);
    setUsingFallback(true);
    showToast('Showing featured collection', 'info');
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addToCart = (product, quantity = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
    showToast(`Added "${product.title.slice(0, 26)}${product.title.length > 26 ? '...' : ''}" to cart`);
  };

  const updateQuantity = (productId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQty } : item
      )
    );
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
    showToast('Item removed from cart', 'info');
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.find((id) => id === product.id);
      if (exists) {
        showToast('Removed from saved items', 'info');
        return prev.filter((id) => id !== product.id);
      }
      showToast('Saved to wishlist');
      return [...prev, product.id];
    });
  };

  const isWishlisted = (productId) => wishlist.includes(productId);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.pricePKR * item.quantity, 0),
    [cart]
  );

  const value = {
    products,
    loading,
    error,
    usingFallback,
    fetchProducts,
    loadFallbackCatalog,
    cart,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    wishlist,
    toggleWishlist,
    isWishlisted,
    cartCount,
    cartSubtotal,
    toast,
    showToast
  };

  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
};
