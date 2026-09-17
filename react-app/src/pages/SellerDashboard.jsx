import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';

export const SellerDashboard = ({ setView }) => {
  const { products, orders, updateOrderStatus, formatCurrency, showToast, refreshCatalog } = useShop();

  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'products' | 'orders'
  const [showAddProductModal, setShowAddProductModal] = useState(false);

  // New Product Form State
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState('Electronics');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdStock, setNewProdStock] = useState('20');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdImg, setNewProdImg] = useState('');

  // Metrics
  const totalRevenue = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  const totalOrders = orders.length;
  const sellerProducts = products.filter(p => p.vendorId === 'v1' || !p.vendorId);

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    // Add product to context (persisted in localStorage)
    addProduct({
      name: newProdName,
      category: newProdCategory,
      price: parseFloat(newProdPrice),
      stock: parseInt(newProdStock, 10) || 20,
      description: newProdDesc,
      image: newProdImg || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
      vendorId: 'v1'
    });

    // Try posting to API if available
    try {
      fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newProdName,
          category: newProdCategory,
          price: newProdPrice,
          stock: newProdStock,
          description: newProdDesc,
          image: newProdImg || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
          vendorId: 'v1'
        })
      }).catch(() => {});
    } catch (e) {}

    setShowAddProductModal(false);
    setNewProdName('');
    setNewProdPrice('');
    setNewProdDesc('');
    setNewProdImg('');
  };

  const handleDeleteProduct = (productId) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    deleteProduct(productId);
    try {
      fetch(`/api/products/${productId}`, { method: 'DELETE' }).catch(() => {});
    } catch (e) {}
  };

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem 4rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ fontSize: '0.8rem', color: 'var(--color-accent)', textTransform: 'uppercase', fontWeight: 700 }}>
            🏬 Studio Merchant Portal (TechNova Store)
          </div>
          <h1 style={{ fontSize: '2.2rem' }}>Seller Hub</h1>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button 
            className="btn btn-primary btn-sm"
            onClick={() => setShowAddProductModal(true)}
          >
            + New Product
          </button>
          <button 
            className="btn btn-outline btn-sm"
            onClick={() => setView({ name: 'home' })}
          >
            ← Storefront
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid var(--border-subtle)', marginBottom: '2rem' }}>
        <button 
          className={`btn btn-sm ${activeTab === 'overview' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => setActiveTab('overview')}
        >
          📊 Performance Overview
        </button>
        <button 
          className={`btn btn-sm ${activeTab === 'products' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => setActiveTab('products')}
        >
          📦 Catalog Management ({products.length})
        </button>
        <button 
          className={`btn btn-sm ${activeTab === 'orders' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => setActiveTab('orders')}
        >
          📑 Customer Orders ({orders.length})
        </button>
      </div>

      {/* 1. OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div>
          <div className="seller-stats-grid">
            <div className="seller-stat-card">
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Gross Marketplace Revenue</span>
              <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-primary)', marginTop: '0.3rem' }}>
                {formatCurrency(totalRevenue)}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--color-emerald)', marginTop: '0.5rem' }}>
                ↑ 14.8% vs last cycle
              </span>
            </div>

            <div className="seller-stat-card">
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Orders</span>
              <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-accent)', marginTop: '0.3rem' }}>
                {totalOrders}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                Across all rails (UPI & Cards)
              </span>
            </div>

            <div className="seller-stat-card">
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Active Catalog Items</span>
              <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.3rem' }}>
                {products.length}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                PostgreSQL Relational Storage
              </span>
            </div>

            <div className="seller-stat-card">
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Merchant Trust Score</span>
              <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-emerald)', marginTop: '0.3rem' }}>
                4.9 ★
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--color-emerald)', marginTop: '0.5rem' }}>
                Verified Tier 1 Vendor
              </span>
            </div>
          </div>

          <h3 style={{ marginBottom: '1rem' }}>Recent Incoming Orders</h3>
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Customer</th>
                  <th>Payment</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map(o => (
                  <tr key={o.id || o.orderNumber}>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--color-primary)' }}>
                      {o.orderNumber}
                    </td>
                    <td>
                      <div>{o.customerName}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{o.email}</div>
                    </td>
                    <td>{o.paymentMethod || 'UPI'}</td>
                    <td style={{ fontWeight: 700 }}>{formatCurrency(o.totalAmount)}</td>
                    <td>
                      <span className={`status-pill status-${(o.status || 'pending').toLowerCase()}`}>
                        {o.status || 'CONFIRMED'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. PRODUCTS TAB */}
      {activeTab === 'products' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3>Manage Products</h3>
            <button className="btn btn-primary btn-sm" onClick={() => setShowAddProductModal(true)}>
              + Add Product
            </button>
          </div>

          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Rating</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <img src={p.image} alt={p.name} style={{ width: 40, height: 40, borderRadius: 'var(--radius-sm)', objectFit: 'cover' }} />
                        <span style={{ fontWeight: 600 }}>{p.name}</span>
                      </div>
                    </td>
                    <td><span className="badge badge-new">{p.category}</span></td>
                    <td style={{ fontWeight: 700 }}>{formatCurrency(p.price)}</td>
                    <td>{p.stock} units</td>
                    <td>★ {p.rating}</td>
                    <td>
                      <button 
                        className="btn btn-sm btn-outline"
                        style={{ color: 'var(--color-rose)', borderColor: 'rgba(244, 63, 94, 0.3)' }}
                        onClick={() => handleDeleteProduct(p.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. ORDERS TAB */}
      {activeTab === 'orders' && (
        <div>
          <h3 style={{ marginBottom: '1.5rem' }}>Customer Orders & Fulfillment</h3>

          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Customer & Shipping</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Update Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o.id || o.orderNumber}>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--color-primary)' }}>
                      {o.orderNumber}
                    </td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{o.customerName}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{o.address}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{o.phone}</div>
                    </td>
                    <td style={{ fontWeight: 800 }}>{formatCurrency(o.totalAmount)}</td>
                    <td>
                      <span className={`status-pill status-${(o.status || 'pending').toLowerCase()}`}>
                        {o.status || 'CONFIRMED'}
                      </span>
                    </td>
                    <td>
                      <select 
                        className="sort-select"
                        value={o.status || 'CONFIRMED'}
                        onChange={(e) => updateOrderStatus(o.id || o.orderNumber, e.target.value)}
                        style={{ fontSize: '0.8rem' }}
                      >
                        <option value="PENDING">PENDING</option>
                        <option value="CONFIRMED">CONFIRMED</option>
                        <option value="SHIPPED">SHIPPED</option>
                        <option value="DELIVERED">DELIVERED</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {showAddProductModal && (
        <div className="modal-overlay" onClick={() => setShowAddProductModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3>Add Product to Marketplace</h3>
              <button 
                onClick={() => setShowAddProductModal(false)}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '1.2rem', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateProduct}>
              <div className="form-group">
                <label className="form-label">Product Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. CyberDesk Ambient Smart Lightbar"
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select 
                    className="form-select"
                    value={newProdCategory}
                    onChange={(e) => setNewProdCategory(e.target.value)}
                  >
                    <option value="Electronics">Electronics</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Home & Living">Home & Living</option>
                    <option value="Beauty">Beauty</option>
                    <option value="Sports">Sports</option>
                    <option value="Books">Books</option>
                    <option value="Grocery">Grocery</option>
                    <option value="Accessories">Accessories</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Price (INR)</label>
                  <input 
                    type="number" 
                    className="form-input" 
                    placeholder="2499"
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Stock Quantity</label>
                <input 
                  type="number" 
                  className="form-input" 
                  value={newProdStock}
                  onChange={(e) => setNewProdStock(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Image URL (Unsplash or CDN)</label>
                <input 
                  type="url" 
                  className="form-input" 
                  placeholder="https://images.unsplash.com/..."
                  value={newProdImg}
                  onChange={(e) => setNewProdImg(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea 
                  className="form-textarea" 
                  rows="3"
                  placeholder="Engineered with studio-grade materials..."
                  value={newProdDesc}
                  onChange={(e) => setNewProdDesc(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                Publish to PostgreSQL
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
