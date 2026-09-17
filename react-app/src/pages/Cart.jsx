import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';

export const Cart = ({ setView }) => {
  const { cart, updateCartQuantity, removeFromCart, cartSubtotal, formatCurrency, showToast } = useShop();
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);

  const applyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'GHOST20') {
      setDiscountPercent(20);
      showToast('Promo GHOST20 applied! 20% discount activated.', 'success');
    } else if (promoCode.trim().toUpperCase() === 'NEO50') {
      setDiscountPercent(50);
      showToast('VIP Promo NEO50 applied! 50% discount activated.', 'success');
    } else {
      showToast('Invalid coupon code. Try "GHOST20"', 'error');
    }
  };

  const discountAmount = Math.round((cartSubtotal * discountPercent) / 100);
  const shippingFee = cartSubtotal > 999 ? 0 : 99;
  const grandTotal = cartSubtotal - discountAmount + shippingFee;

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: '5rem 1.5rem', textAlign: 'center' }}>
        <div style={{
          background: 'var(--bg-dark-card)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-xl)',
          padding: '4rem 2rem',
          maxWidth: 500,
          margin: '0 auto'
        }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🛒</div>
          <h2 style={{ marginBottom: '0.5rem' }}>Your shopping cart is empty</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.92rem' }}>
            Discover hardware, textiles, and conscious living items from independent creators.
          </p>
          <button 
            className="btn btn-primary btn-lg"
            onClick={() => setView({ name: 'products' })}
          >
            Start Exploring
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem 4rem' }}>
      <h1 style={{ fontSize: '2.2rem', marginBottom: '2rem' }}>Shopping Bag</h1>

      <div className="cart-layout">
        {/* Left: Cart Items */}
        <div className="cart-items-card">
          <h3 style={{ marginBottom: '1.25rem' }}>Items ({cart.length})</h3>

          {cart.map(item => (
            <div key={item.product.id} className="cart-item">
              <img 
                src={item.product.image} 
                alt={item.product.name} 
                className="cart-item-img"
              />

              <div className="cart-item-info">
                <div style={{ fontSize: '0.75rem', color: 'var(--color-accent)', textTransform: 'uppercase', fontWeight: 600 }}>
                  {item.product.category}
                </div>
                <h4 style={{ fontSize: '1rem', margin: '0.2rem 0 0.4rem' }}>
                  {item.product.name}
                </h4>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {formatCurrency(item.product.price)} each
                </div>
              </div>

              {/* Quantity Controls */}
              <div className="quantity-control">
                <button 
                  className="qty-btn"
                  onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                >
                  -
                </button>
                <span className="qty-val">{item.quantity}</span>
                <button 
                  className="qty-btn"
                  onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>

              {/* Line Total */}
              <div style={{ minWidth: 90, textAlign: 'right', fontWeight: 800, fontSize: '1.05rem' }}>
                {formatCurrency(item.product.price * item.quantity)}
              </div>

              {/* Remove */}
              <button 
                onClick={() => removeFromCart(item.product.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  padding: '0.4rem'
                }}
                title="Remove item"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Right: Summary */}
        <div>
          <div className="summary-card">
            <h3 style={{ marginBottom: '1.5rem' }}>Order Summary</h3>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatCurrency(cartSubtotal)}</span>
            </div>

            {discountAmount > 0 && (
              <div className="summary-row" style={{ color: 'var(--color-emerald)' }}>
                <span>Promo Discount ({discountPercent}%)</span>
                <span>-{formatCurrency(discountAmount)}</span>
              </div>
            )}

            <div className="summary-row">
              <span>Express Delivery</span>
              <span>{shippingFee === 0 ? <strong style={{ color: 'var(--color-emerald)' }}>FREE</strong> : formatCurrency(shippingFee)}</span>
            </div>

            <div className="summary-row total">
              <span>Estimated Total</span>
              <span style={{ color: 'var(--color-primary)' }}>{formatCurrency(grandTotal)}</span>
            </div>

            {/* Promo Code Input */}
            <form onSubmit={applyPromo} style={{ display: 'flex', gap: '0.5rem', margin: '1.5rem 0' }}>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Coupon code (e.g. GHOST20)"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                style={{ fontSize: '0.85rem' }}
              />
              <button type="submit" className="btn btn-outline btn-sm">Apply</button>
            </form>

            <button 
              className="btn btn-lg btn-primary"
              style={{ width: '100%' }}
              onClick={() => setView({ name: 'checkout', discountAmount, grandTotal })}
            >
              Proceed to Checkout →
            </button>

            <div style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              🔒 256-Bit SSL Encrypted & Bank Guaranteed
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
