import React from 'react';
import { useShop } from '../context/ShopContext';

export const ProductCard = ({ product, onViewDetails, onSelectVendor }) => {
  const { addToCart, toggleWishlist, isWishlisted, formatCurrency } = useShop();
  const wishlisted = isWishlisted(product.id);

  return (
    <article className="product-card">
      {/* Product Image & Badges */}
      <div 
        className="product-img-wrap" 
        onClick={() => onViewDetails(product)}
        style={{ cursor: 'pointer' }}
      >
        <img 
          src={product.image} 
          alt={product.name}
          loading="lazy"
        />

        {/* Badges */}
        <div className="product-badges">
          {product.discount && (
            <span className="badge badge-discount">-{product.discount}%</span>
          )}
          {product.bestseller && (
            <span className="badge badge-bestseller">Top Rated</span>
          )}
          {product.newArrival && (
            <span className="badge badge-new">New</span>
          )}
        </div>

        {/* Wishlist Button */}
        <button 
          className={`wishlist-btn ${wishlisted ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>

      {/* Product Details Body */}
      <div className="product-body">
        <div className="product-meta">
          <span className="product-category">{product.category}</span>
          {product.vendor && (
            <span 
              className="product-vendor"
              style={{ cursor: onSelectVendor ? 'pointer' : 'default' }}
              onClick={(e) => {
                if (onSelectVendor) {
                  e.stopPropagation();
                  onSelectVendor(product.vendor);
                }
              }}
            >
              by {product.vendor.name}
            </span>
          )}
        </div>

        <h3 
          className="product-title" 
          onClick={() => onViewDetails(product)}
          style={{ cursor: 'pointer' }}
          title={product.name}
        >
          {product.name}
        </h3>

        <div className="product-rating">
          <span>★</span>
          <span style={{ fontWeight: 700 }}>{product.rating}</span>
          <span className="rating-count">({product.reviewsCount})</span>
        </div>

        <div className="product-bottom">
          <div className="price-wrap">
            <span className="price-current">{formatCurrency(product.price)}</span>
            {product.originalPrice && (
              <span className="price-original">{formatCurrency(product.originalPrice)}</span>
            )}
          </div>

          <button 
            className="btn btn-sm btn-primary"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
          >
            + Add
          </button>
        </div>
      </div>
    </article>
  );
};
