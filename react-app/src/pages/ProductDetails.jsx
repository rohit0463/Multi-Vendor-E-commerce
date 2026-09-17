import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';

export const ProductDetails = ({ product, setView, onSelectVendor, onSelectProduct }) => {
  const { addToCart, toggleWishlist, isWishlisted, formatCurrency, products } = useShop();
  const [selectedImg, setSelectedImg] = useState(product.image);
  const [qty, setQty] = useState(1);

  const wishlisted = isWishlisted(product.id);
  const allImages = [product.image, ...(product.additionalImages || [])];
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleBuyNow = () => {
    addToCart(product, qty);
    setView({ name: 'checkout' });
  };

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem 4rem' }}>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
        <span style={{ cursor: 'pointer' }} onClick={() => setView({ name: 'home' })}>Home</span>
        <span>/</span>
        <span style={{ cursor: 'pointer' }} onClick={() => setView({ name: 'products', category: product.category })}>{product.category}</span>
        <span>/</span>
        <span style={{ color: 'var(--text-primary)' }}>{product.name}</span>
      </div>

      {/* Main Details Grid */}
      <div className="product-details-grid">
        {/* Left: Gallery */}
        <div>
          <div className="gallery-main">
            <img src={selectedImg} alt={product.name} />
          </div>
          {allImages.length > 1 && (
            <div className="gallery-thumbs">
              {allImages.map((imgUrl, idx) => (
                <div 
                  key={idx} 
                  className={`gallery-thumb ${selectedImg === imgUrl ? 'active' : ''}`}
                  onClick={() => setSelectedImg(imgUrl)}
                >
                  <img src={imgUrl} alt={`Thumbnail ${idx + 1}`} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Info Panel */}
        <div className="product-info-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span className="product-category">{product.category}</span>
            {product.vendor && (
              <span 
                style={{ cursor: 'pointer', color: 'var(--text-secondary)', fontSize: '0.88rem' }}
                onClick={() => onSelectVendor(product.vendor)}
              >
                Store: <strong style={{ color: 'var(--color-primary)' }}>{product.vendor.name}</strong>
              </span>
            )}
          </div>

          <h1 style={{ fontSize: '1.9rem', marginBottom: '0.75rem', lineHeight: 1.3 }}>
            {product.name}
          </h1>

          {/* Rating & Stock */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.25rem', fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--color-amber)' }}>
              <span>★</span>
              <span style={{ fontWeight: 700 }}>{product.rating}</span>
              <span style={{ color: 'var(--text-muted)' }}>({product.reviewsCount} customer ratings)</span>
            </div>
            <span style={{
              color: 'var(--color-emerald)',
              background: 'rgba(16, 185, 129, 0.12)',
              padding: '0.2rem 0.6rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.78rem',
              fontWeight: 700
            }}>
              ✓ In Stock ({product.stock || 12} units available)
            </span>
          </div>

          {/* Price Box */}
          <div style={{
            background: 'var(--bg-glass-light)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '1.25rem',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'baseline',
            gap: '1rem'
          }}>
            <span style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && (
              <>
                <span style={{ fontSize: '1.1rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                  {formatCurrency(product.originalPrice)}
                </span>
                <span className="badge badge-discount" style={{ fontSize: '0.8rem' }}>
                  Save {product.discount}%
                </span>
              </>
            )}
          </div>

          {/* Description */}
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
            {product.description}
          </p>

          {/* Specs Box */}
          {product.specs && (
            <div className="detail-specs-box">
              <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '0.3rem' }}>
                Technical Specifications:
              </strong>
              {product.specs}
            </div>
          )}

          {/* Actions: Quantity & Add to Cart */}
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap', marginTop: 'auto' }}>
            <div className="quantity-control">
              <button 
                className="qty-btn"
                onClick={() => setQty(Math.max(1, qty - 1))}
              >
                -
              </button>
              <span className="qty-val">{qty}</span>
              <button 
                className="qty-btn"
                onClick={() => setQty(qty + 1)}
              >
                +
              </button>
            </div>

            <button 
              className="btn btn-lg btn-primary"
              style={{ flex: 1 }}
              onClick={() => addToCart(product, qty)}
            >
              Add to Cart
            </button>

            <button 
              className="btn btn-lg btn-accent"
              onClick={handleBuyNow}
            >
              ⚡ Instant Buy
            </button>

            <button 
              className={`icon-button ${wishlisted ? 'active' : ''}`}
              style={{ width: 48, height: 48 }}
              onClick={() => toggleWishlist(product.id)}
              aria-label="Wishlist"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill={wishlisted ? 'var(--color-rose)' : 'none'} stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '3rem' }}>
          <h2 style={{ fontSize: '1.6rem', marginBottom: '1.5rem' }}>Similar in {product.category}</h2>
          <div className="products-grid">
            {relatedProducts.map(rel => (
              <ProductCard 
                key={rel.id} 
                product={rel} 
                onViewDetails={onSelectProduct}
                onSelectVendor={onSelectVendor}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
