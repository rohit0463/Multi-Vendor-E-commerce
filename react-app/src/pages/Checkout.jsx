import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { PaymentModal } from '../components/PaymentModal';

export const Checkout = ({ setView, customTotal }) => {
  const { cart, cartSubtotal, formatCurrency, createOrder, showToast } = useShop();

  const [fullName, setFullName] = useState('Rohit Yadav');
  const [email, setEmail] = useState('customer@ghost.io');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [address, setAddress] = useState('Flat 402, Skyline Residency, Indiranagar');
  const [city, setCity] = useState('Bangalore');
  const [pincode, setPincode] = useState('560001');

  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [loading, setLoading] = useState(false);

  const totalPayable = customTotal || (cartSubtotal > 999 ? cartSubtotal : cartSubtotal + 99);

  const handleSubmitShipping = (e) => {
    e.preventDefault();
    if (!cart.length && !placedOrder) {
      showToast('Your cart is empty!', 'error');
      return;
    }
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = async ({ paymentId, paymentMethod }) => {
    setLoading(true);
    try {
      const orderPayload = {
        customerName: fullName,
        email,
        phone,
        address: `${address}, ${city} - ${pincode}`,
        paymentMethod,
        paymentId,
        totalAmount: totalPayable,
        items: cart.map(item => ({
          productId: item.product.id,
          name: item.product.name,
          quantity: item.quantity,
          unitPrice: item.product.price
        }))
      };

      const newOrder = await createOrder(orderPayload);
      setPlacedOrder(newOrder);
      showToast('Order confirmed and recorded in PostgreSQL!', 'success');
    } catch (err) {
      showToast('Failed to record order: ' + err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  // If order was successfully placed:
  if (placedOrder) {
    return (
      <div className="container" style={{ padding: '5rem 1.5rem', textAlign: 'center' }}>
        <div style={{
          background: 'var(--bg-dark-card)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-xl)',
          padding: '3.5rem 2rem',
          maxWidth: 600,
          margin: '0 auto',
          boxShadow: 'var(--shadow-lg)'
        }}>
          <div style={{
            width: 72,
            height: 72,
            borderRadius: '50%',
            background: 'rgba(16, 185, 129, 0.15)',
            color: 'var(--color-emerald)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2.5rem',
            margin: '0 auto 1.5rem'
          }}>
            ✓
          </div>

          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Order Confirmed!</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            Thank you for supporting independent creators. Your order has been registered in the PostgreSQL database.
          </p>

          <div style={{
            background: 'var(--bg-glass-light)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '1.25rem',
            textAlign: 'left',
            marginBottom: '2rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Order ID:</span>
              <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-primary)' }}>{placedOrder.orderNumber}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Payment Method:</span>
              <span>{placedOrder.paymentMethod} (Verified)</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Total Paid:</span>
              <strong style={{ color: 'var(--color-emerald)' }}>{formatCurrency(placedOrder.totalAmount)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Estimated Delivery:</span>
              <span>Within 48 Hours via Express Air</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button 
              className="btn btn-primary"
              onClick={() => setView({ name: 'home' })}
            >
              Back to Home
            </button>
            <button 
              className="btn btn-outline"
              onClick={() => setView({ name: 'seller-dashboard' })}
            >
              View in Seller Hub
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem 4rem' }}>
      <h1 style={{ fontSize: '2.2rem', marginBottom: '2rem' }}>Secure Checkout</h1>

      <div className="cart-layout">
        {/* Left: Shipping Details Form */}
        <form onSubmit={handleSubmitShipping} className="cart-items-card">
          <h3 style={{ marginBottom: '1.5rem' }}>Shipping & Delivery Details</h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input 
                type="text" 
                className="form-input" 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input 
                type="email" 
                className="form-input" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input 
              type="tel" 
              className="form-input" 
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Street Address</label>
            <input 
              type="text" 
              className="form-input" 
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">City</label>
              <input 
                type="text" 
                className="form-input" 
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Pincode</label>
              <input 
                type="text" 
                className="form-input" 
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-lg btn-primary"
            style={{ width: '100%', marginTop: '1rem' }}
          >
            Continue to Payment ({formatCurrency(totalPayable)}) →
          </button>
        </form>

        {/* Right: Order Summary Preview */}
        <div>
          <div className="summary-card">
            <h3 style={{ marginBottom: '1.25rem' }}>Items in Order ({cart.length})</h3>

            <div style={{ maxHeight: 280, overflowY: 'auto', marginBottom: '1.25rem' }}>
              {cart.map(item => (
                <div key={item.product.id} style={{ display: 'flex', gap: '0.8rem', alignItems: 'center', marginBottom: '0.8rem' }}>
                  <img src={item.product.image} alt={item.product.name} style={{ width: 44, height: 44, borderRadius: 'var(--radius-sm)', objectFit: 'cover' }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {item.product.name}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Qty: {item.quantity} × {formatCurrency(item.product.price)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="summary-row total">
              <span>Total Payable</span>
              <span style={{ color: 'var(--color-primary)' }}>{formatCurrency(totalPayable)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Gateway Modal */}
      <PaymentModal 
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        totalAmount={totalPayable}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
};
