import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';

export const Navbar = ({ currentView, setView, setSelectedProduct, setSelectedVendor }) => {
  const { cartCount, wishlist, user, setUser } = useShop();
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setView({ name: 'products', search: searchTerm });
    }
  };

  const toggleRole = () => {
    setUser(prev => ({
      ...prev,
      role: prev.role === 'CUSTOMER' ? 'SELLER' : 'CUSTOMER'
    }));
  };

  return (
    <header className="navbar">
      <div className="container navbar-container">
        {/* Brand Logo */}
        <div 
          className="brand-logo" 
          style={{ cursor: 'pointer' }}
          onClick={() => setView({ name: 'home' })}
        >
          <div className="brand-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2C6.48 2 2 6.48 2 12c0 3.31 1.61 6.24 4.09 8.04.16.12.35.18.54.18.32 0 .63-.16.78-.45.22-.4.1-.91-.28-1.18A8.006 8.006 0 0 1 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8c0 2.53-1.18 4.78-3.03 6.27-.39.31-.47.87-.19 1.28.27.41.83.51 1.25.24A9.957 9.957 0 0 0 22 12c0-5.52-4.48-10-10-10z"/>
            </svg>
          </div>
          <span style={{ fontWeight: 800 }}>GHOST<span style={{ color: 'var(--color-primary)' }}>.</span>CUSTOMER</span>
        </div>

        {/* Live Search Bar */}
        <form className="search-bar" onSubmit={handleSearchSubmit}>
          <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search electronics, streetwear, decor, books..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </form>

        {/* Navigation Links */}
        <nav>
          <ul className="nav-links">
            <li>
              <button 
                className={`nav-link ${currentView.name === 'home' ? 'active' : ''}`}
                onClick={() => setView({ name: 'home' })}
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Home
              </button>
            </li>
            <li>
              <button 
                className={`nav-link ${currentView.name === 'products' ? 'active' : ''}`}
                onClick={() => setView({ name: 'products', category: null, search: '' })}
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Products
              </button>
            </li>
            <li>
              <button 
                className={`nav-link ${currentView.name === 'vendors' ? 'active' : ''}`}
                onClick={() => setView({ name: 'vendors' })}
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Vendors
              </button>
            </li>
            <li>
              <button 
                className={`nav-link ${currentView.name.startsWith('seller') ? 'active' : ''}`}
                onClick={() => setView({ name: 'seller-dashboard' })}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-accent)' }}
              >
                Seller Hub
              </button>
            </li>
          </ul>
        </nav>

        {/* Action Buttons & Icons */}
        <div className="nav-actions">
          {/* Role Toggle Switcher */}
          <button 
            className="btn btn-sm btn-outline"
            onClick={toggleRole}
            title="Click to switch role"
            style={{ fontSize: '0.75rem', borderColor: user.role === 'SELLER' ? 'var(--color-accent)' : 'var(--border-card)' }}
          >
            {user.role === 'SELLER' ? '🏬 Seller Mode' : '👤 Customer'}
          </button>

          {/* Cart Icon */}
          <button 
            className="icon-button"
            onClick={() => setView({ name: 'cart' })}
            aria-label="View shopping cart"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
};
