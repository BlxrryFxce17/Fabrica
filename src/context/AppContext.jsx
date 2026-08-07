import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const u = localStorage.getItem('user');
      return u ? JSON.parse(u) : null;
    } catch(e) { return null; }
  });
  const [role, setRole] = useState(() => {
    try {
      const u = localStorage.getItem('user');
      return u ? JSON.parse(u).role : 'buyer';
    } catch(e) { return 'buyer'; }
  });

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentView, setCurrentView] = useState('home'); // home, dashboard, product_detail
  const [theme, setTheme] = useState(() => {
    const stored = localStorage.getItem('theme');
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', next);
      return next;
    });
  };

  const openProductDetail = (product) => {
    setSelectedProduct(product);
    setCurrentView('product_detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const fetchProducts = async () => { try { const r = await fetch('/api/products'); if (r.ok) setProducts(await r.json()); } catch(e){} };
  const fetchOrders = async () => { try { const r = await fetch('/api/orders'); if (r.ok) setOrders(await r.json()); } catch(e){} };
  const fetchUsers = async () => { try { const r = await fetch('/api/auth/users'); if (r.ok) setUsers(await r.json()); } catch(e){} };

  useEffect(() => { setLoading(true); Promise.all([fetchProducts(), fetchOrders(), fetchUsers()]).then(() => setLoading(false)); }, []);

  const addToCart = (product, quantity, color) => {
    if (!currentUser) {
      setIsAuthOpen(true);
      return;
    }
    const qty = Math.max(quantity, product.moq);
    const idx = cart.findIndex(i => i.product.id === product.id && i.color === color);
    if (idx > -1) { const c = [...cart]; c[idx].quantity += qty; setCart(c); }
    else setCart([...cart, { product, quantity: qty, color: color || product.colors[0] }]);
  };

  const updateCartQty = (index, qty) => {
    const c = [...cart];
    if (qty <= 0) c.splice(index, 1);
    else { c[index].quantity = Math.max(qty, c[index].product.moq); }
    setCart(c);
  };



  const removeFromCart = (index) => { const c = [...cart]; c.splice(index, 1); setCart(c); };
  const clearCart = () => setCart([]);

  const placeOrder = async (shipping) => {
    if (!cart.length || !currentUser) return { success: false };
    
    // Group items by supplier
    const itemsBySupplier = {};
    cart.forEach(c => {
      const supId = c.product.supplierId || 'sup_vardhman';
      if (!itemsBySupplier[supId]) {
        itemsBySupplier[supId] = [];
      }
      itemsBySupplier[supId].push(c);
    });

    try {
      const newOrders = [];
      for (const [supId, supplierCart] of Object.entries(itemsBySupplier)) {
        const items = supplierCart.map(c => ({
          productId: c.product.id, title: c.product.title, quantity: c.quantity, unit: c.product.unit,
          unitPrice: c.quantity >= c.product.moq * 2 ? c.product.bulkPrice : c.product.price,
          color: c.color, supplierId: c.product.supplierId, supplierName: c.product.supplierName,
          totalPrice: (c.quantity >= c.product.moq * 2 ? c.product.bulkPrice : c.product.price) * c.quantity
        }));

        const r = await fetch('/api/orders', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            buyerId: currentUser.id,
            buyerName: currentUser.businessName || currentUser.name || 'Commercial Buyer',
            buyerEmail: currentUser.email,
            supplierId: supId,
            supplierName: items[0]?.supplierName,
            items,
            shippingAddress: shipping.address,
            orderType: 'Bulk Commercial Order'
          })
        });
        
        if (r.ok) {
          const o = await r.json();
          newOrders.push(o);
        }
      }

      if (newOrders.length > 0) {
        setOrders([...newOrders, ...orders]);
        clearCart();
        setIsCartOpen(false);
        fetchProducts();
        return { success: true, orders: newOrders };
      }
      return { success: false };
    } catch(e) { return { success: false }; }
  };

  const updateOrderStatus = async (id, status) => {
    try {
      const r = await fetch(`/api/orders/${id}/status`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) });
      if (r.ok) { const u = await r.json(); setOrders(orders.map(o => o.id === id ? u : o)); return true; }
    } catch(e) {} return false;
  };

  const submitReview = async (productId, rating, comment) => {
    if (!currentUser) return false;
    try {
      const res = await fetch(`/api/products/${productId}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: currentUser.id,
          userName: currentUser.name || currentUser.businessName,
          rating,
          comment
        })
      });
      if (res.ok) {
        const updatedProduct = await res.json();
        // Update products array
        setProducts(products.map(p => p.id === productId ? updatedProduct : p));
        // If this product is currently selected, update it
        if (selectedProduct && selectedProduct.id === productId) {
          setSelectedProduct(updatedProduct);
        }
        return true;
      }
    } catch (e) { console.error('Submit review error:', e); }
    return false;
  };

  const saveProduct = async (data) => {
    try {
      const payload = {
        ...data,
        supplierId: currentUser?.id,
        supplierName: currentUser?.businessName || currentUser?.name || 'Verified Textile Supplier',
        supplierEmail: currentUser?.email
      };
      const method = data.id ? 'PUT' : 'POST';
      const url = data.id ? `/api/products/${data.id}` : '/api/products';
      const r = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (r.ok) { fetchProducts(); return true; }
    } catch(e) {} return false;
  };

  const deleteProduct = async (id) => {
    try { const r = await fetch(`/api/products/${id}`, { method: 'DELETE' }); if (r.ok) { fetchProducts(); return true; } } catch(e) {} return false;
  };

  const deleteUser = async (id) => {
    try { const r = await fetch(`/api/auth/users/${id}`, { method: 'DELETE' }); if (r.ok) { fetchUsers(); return true; } } catch(e) {} return false;
  };

  const updateProfile = async (updatedData) => {
    try {
      const r = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(updatedData)
      });
      if (r.ok) {
        const { user } = await r.json();
        setCurrentUser(user);
        localStorage.setItem('user', JSON.stringify(user));
        return true;
      } else {
        const err = await r.json();
        console.error('Profile update failed:', err);
      }
    } catch(e) {
      console.error('Network error during profile update:', e);
    }
    return false;
  };

  const login = (user, token) => {
    setCurrentUser(user);
    setToken(token);
    setRole(user.role);
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token);
  };

  const logout = () => {
    setCurrentUser(null);
    setToken('');
    setRole('buyer');
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    clearCart();
    setCurrentView('home');
  };

  const switchRole = (r) => {
    setRole(r);
    // Do NOT overwrite logged in user credentials!
    if (currentUser) {
      setCurrentUser({ ...currentUser, role: r });
      localStorage.setItem('user', JSON.stringify({ ...currentUser, role: r }));
    }
  };

  return (
    <AppContext.Provider value={{
      role, switchRole, currentUser, login, logout, token, products, orders, users, cart, addToCart, updateCartQty, removeFromCart, clearCart,
      isCartOpen, setIsCartOpen, isAuthOpen, setIsAuthOpen, isAiOpen, setIsAiOpen,
      selectedProduct, setSelectedProduct, openProductDetail, loading, placeOrder, updateOrderStatus, saveProduct, deleteProduct, deleteUser,
      activeCategory, setActiveCategory, searchQuery, setSearchQuery, currentView, setCurrentView,
      submitReview, updateProfile, theme, toggleTheme,
      refreshData: () => { fetchProducts(); fetchOrders(); fetchUsers(); }
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
