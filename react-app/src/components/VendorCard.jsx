import React from 'react';

export const VendorCard = ({ vendor, onSelectVendor }) => {
  return (
    <div 
      className="vendor-card"
      onClick={() => onSelectVendor(vendor)}
      style={{ cursor: 'pointer' }}
    >
      <div className="vendor-banner">
        <img src={vendor.banner} alt={vendor.name} loading="lazy" />
        <div className="vendor-avatar">
          <img src={vendor.logo} alt={vendor.name} />
        </div>
      </div>

      <div className="vendor-content">
        <div className="vendor-name-row">
          <h3 className="vendor-name">{vendor.name}</h3>
          <span style={{
            fontSize: '0.75rem',
            color: 'var(--color-emerald)',
            background: 'rgba(16, 185, 129, 0.1)',
            padding: '0.2rem 0.5rem',
            borderRadius: 'var(--radius-sm)',
            fontWeight: 700
          }}>
            ✓ Verified
          </span>
        </div>

        <p className="vendor-bio">{vendor.bio}</p>

        <div className="vendor-stats-row">
          <div>
            <div className="vendor-stat-val">★ {vendor.rating}</div>
            <div className="vendor-stat-lbl">Rating</div>
          </div>
          <div>
            <div className="vendor-stat-val">{vendor.productsCount || 24}+</div>
            <div className="vendor-stat-lbl">Products</div>
          </div>
          <div>
            <div className="vendor-stat-val">{vendor.salesCount || '10k+'}</div>
            <div className="vendor-stat-lbl">Orders</div>
          </div>
        </div>
      </div>
    </div>
  );
};
