import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_PRODUCTS, INITIAL_VENDORS, INITIAL_ORDERS } from '../data/mockData';

const ShopContext = createContext(null);

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};

export const ShopProvider = ({ children }) => {
  // Initialize with the 21 products and 6 vendors directly (persisted in localStorage)
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('ghost_products');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.length) return parsed;
      }
    } catch (e) {}
    // Attach vendor object to products
    return INITIAL_PRODUCTS.map(p => ({
      ...p,
      vendor: INITIAL_VENDORS.find(v => v.id === p.vendorId) || null
    }));
  });

  const [vendors, setVendors] = useState(() => {
    try {
      const saved = localStorage.getItem('ghost_vendors');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.length) return parsed;
      }
    } catch (e) {}
    return INITIAL_VENDORS;
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('ghost_orders');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.length) return parsed;
      }
    } catch (e) {}
    return INITIAL_ORDERS;
  });

  const [loading, setLoading] = useState(false);

  // Cart state persisted in localStorage
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('ghost_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Wishlist state persisted in localStorage
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('ghost_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Active User Profile
  const [user, setUser] = useState({
    id: 'u1',
    name: 'Rohit Yadav',
    email: 'customer@ghost.io',
    role: 'CUSTOMER', // 'CUSTOMER' or 'SELLER'
    vendorId: 'v1'
  });

  // Toast Notifications
  const [toasts, setToasts] = useState([]);

  // Sync state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('ghost_products', JSON.stringify(products));
    } catch (e) {}
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('ghost_vendors', JSON.stringify(vendors));
    } catch (e) {}
  }, [vendors]);

  useEffect(() => {
    try {
      localStorage.setItem('ghost_orders', JSON.stringify(orders));
    } catch (e) {}
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem('ghost_cart', JSON.stringify(cart));
    } catch (e) {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('ghost_wishlist', JSON.stringify(wishlist));
    } catch (e) {}
  }, [wishlist]);

  // Try fetching from backend if available (optional enhancement)
  useEffect(() => {
    const syncWithBackend = async () => {
      try {
        const prodRes = await fetch('/api/products').then(r => r.json()).catch(() => null);
        if (prodRes && prodRes.data && prodRes.data.length > 0) {
          setProducts(prodRes.data);
        }
      } catch (e) {}
    };
    syncWithBackend();
  }, []);

  // Toast Helper
  const showToast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  };

  // Cart Actions
  const addToCart = (product, quantity = 1) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, quantity }];
      }
    });
    showToast(`Added "${product.name.slice(0, 24)}..." to cart!`);
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
    showToast('Item removed from cart', 'info');
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist Actions
  const toggleWishlist = (productId) => {
    setWishlist(prev => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from wishlist', 'info');
        return prev.filter(id => id !== productId);
      } else {
        showToast('Saved to wishlist!');
        return [...prev, productId];
      }
    });
  };

  const isWishlisted = (productId) => wishlist.includes(productId);

  // Cart Calculations
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  // Currency Formatter
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount || 0);
  };

  // Create Order (Works standalone & with API fallback)
  const createOrder = async (orderPayload) => {
    const newOrder = {
      id: `ord_${Date.now()}`,
      orderNumber: `GC-${Math.floor(10000 + Math.random() * 90000)}`,
      customerName: orderPayload.customerName,
      email: orderPayload.email,
      phone: orderPayload.phone,
      address: orderPayload.address,
      paymentMethod: orderPayload.paymentMethod,
      paymentId: orderPayload.paymentId || `pay_sim_${Date.now()}`,
      paymentStatus: 'Paid',
      totalAmount: orderPayload.totalAmount,
      status: 'CONFIRMED',
      createdAt: new Date().toISOString(),
      items: orderPayload.items || []
    };

    // Try sending to API in background if server exists
    try {
      fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      }).catch(() => {});
    } catch (e) {}

    // Update client state immediately
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  // Seller: Update Order Status
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev =>
      prev.map(o => (o.id === orderId || o.orderNumber === orderId ? { ...o, status: newStatus } : o))
    );
    showToast(`Order status updated to ${newStatus}`);

    try {
      fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      }).catch(() => {});
    } catch (e) {}
  };

  // Seller: Add New Product
  const addProduct = (newProd) => {
    const created = {
      id: `p${Date.now()}`,
      ...newProd,
      rating: 5.0,
      reviewsCount: 0,
      salesCount: 0,
      vendor: vendors.find(v => v.id === newProd.vendorId) || null,
      additionalImages: []
    };
    setProducts(prev => [created, ...prev]);
    showToast(`Product "${created.name}" added to catalog!`);
    return created;
  };

  // Seller: Delete Product
  const deleteProduct = (productId) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    showToast('Product removed from catalog');
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        vendors,
        orders,
        loading,
        cart,
        wishlist,
        user,
        setUser,
        toasts,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
        cartSubtotal,
        cartCount,
        formatCurrency,
        showToast,
        createOrder,
        updateOrderStatus,
        addProduct,
        deleteProduct,
        refreshCatalog: () => {}
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};
