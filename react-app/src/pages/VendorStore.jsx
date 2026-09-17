import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';

export const VendorStore = ({ vendor, onSelectProduct, setView }) => {
  const { products, showToast } = useShop();
  const [following, setFollowing] = useState(false);

  const vendorProducts = products.filter(p => p.vendorId === vendor.id);

  const toggleFollow = () => {
    setFollowing(!following);
    showToast(following ? `Unfollowed ${vendor.name}` : `Following ${vendor.name}!`);
  };

  return (
    <div>
      {/* Hero Banner */}
      <div style={{ height: 280, position: 'relative', overflow: 'hidden' }}>
        <img 
          src={vendor.banner} 
          alt={vendor.name} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(9, 13, 22, 0.95) 0%, rgba(9, 13, 22, 0.4) 60%, transparent 100%)'
        }} />
      </div>

      {/* Vendor Profile Header */}
      <div className="container" style={{ marginTop: -60, position: 'relative', zIndex: 10, marginBottom: '3rem' }}>
        <div style={{
          background: 'var(--bg-dark-card)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-xl)',
          padding: '2rem',
          boxShadow: 'var(--shadow-lg)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              <div style={{
                width: 90,
                height: 90,
                borderRadius: '50%',
                overflow: 'hidden',
                border: '3px solid var(--color-primary)',
                background: '#111'
              }}>
                <img src={vendor.logo} alt={vendor.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.3rem' }}>
                  <h1 style={{ fontSize: '1.8rem' }}>{vendor.name}</h1>
                  <span style={{
                    fontSize: '0.75rem',
                    color: 'var(--color-emerald)',
                    background: 'rgba(16, 185, 129, 0.12)',
                    padding: '0.2rem 0.6rem',
                    borderRadius: 'var(--radius-sm)',
                    fontWeight: 700
                  }}>
                    ✓ Verified Store
                  </span>
                </div>
                <p style={{ color: 'var(--color-accent)', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                  {vendor.tagline || vendor.category}
                </p>
                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  <span>📍 {vendor.location}</span>
                  <span>★ {vendor.rating} ({vendor.reviewsCount || 120} reviews)</span>
                  <span>📦 {vendor.salesCount || '10,000+'} sales</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button 
                className={`btn ${following ? 'btn-outline' : 'btn-primary'}`}
                onClick={toggleFollow}
              >
                {following ? '✓ Following' : '+ Follow Store'}
              </button>
              <button 
                className="btn btn-outline"
                onClick={() => setView({ name: 'vendors' })}
              >
                ← All Stores
              </button>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-subtle)', marginTop: '1.5rem', paddingTop: '1.5rem' }}>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: 800 }}>
              {vendor.bio}
            </p>
          </div>
        </div>
      </div>

      {/* Vendor Products Catalog */}
      <div className="container" style={{ paddingBottom: '4rem' }}>
        <div className="section-header">
          <div>
            <h2 className="section-title">Catalog by {vendor.name}</h2>
            <p className="section-subtitle">Showing {vendorProducts.length} handcrafted items</p>
          </div>
        </div>

        {vendorProducts.length > 0 ? (
          <div className="products-grid">
            {vendorProducts.map(prod => (
              <ProductCard 
                key={prod.id} 
                product={prod} 
                onViewDetails={onSelectProduct}
              />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            No products currently in stock for this vendor.
          </div>
        )}
      </div>
    </div>
  );
};
