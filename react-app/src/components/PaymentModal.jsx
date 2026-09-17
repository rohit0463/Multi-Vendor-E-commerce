import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';

// Dynamically load Razorpay standard checkout script
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export const PaymentModal = ({ isOpen, onClose, totalAmount, onSuccess }) => {
  const { formatCurrency, showToast, user } = useShop();

  // Mode defaults to 'upi' for instant zero-error testing
  const [activeTab, setActiveTab] = useState('upi'); // 'upi' | 'card' | 'razorpay'
  const [processing, setProcessing] = useState(false);
  const [otpStep, setOtpStep] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const [countdown, setCountdown] = useState(120);

  // User configurable Razorpay Key ID
  const [customKeyId, setCustomKeyId] = useState(() => {
    return localStorage.getItem('ghost_razorpay_key') || '';
  });
  const [showKeyConfig, setShowKeyConfig] = useState(false);

  // Card form state
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8892');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvv, setCardCvv] = useState('741');

  useEffect(() => {
    let timer;
    if (isOpen && activeTab === 'upi') {
      setCountdown(120);
      timer = setInterval(() => {
        setCountdown(prev => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isOpen, activeTab]);

  if (!isOpen) return null;

  // 1. OFFICIAL RAZORPAY CHECKOUT HANDLER
  const handleRazorpayCheckout = async () => {
    // If user hasn't entered a personal real key, fall back gracefully to instant simulation
    if (!customKeyId || !customKeyId.startsWith('rzp_test_')) {
      showToast('No active Razorpay Key ID configured. Using instant UPI simulation!', 'info');
      setActiveTab('upi');
      return;
    }

    setProcessing(true);
    const loaded = await loadRazorpayScript();

    if (!loaded) {
      setProcessing(false);
      showToast('Could not load Razorpay SDK. Switched to Instant UPI.', 'info');
      setActiveTab('upi');
      return;
    }

    try {
      const options = {
        key: customKeyId,
        amount: Math.round(totalAmount * 100),
        currency: 'INR',
        name: 'Ghost Customer Marketplace',
        description: 'Order Checkout',
        image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=120&auto=format&fit=crop&q=80',
        handler: function (response) {
          setProcessing(false);
          showToast('Razorpay Payment Verified!', 'success');
          onSuccess({
            paymentId: response.razorpay_payment_id || `rzp_pay_${Date.now()}`,
            paymentMethod: 'Razorpay Gateway',
            signature: response.razorpay_signature,
            orderId: response.razorpay_order_id
          });
          onClose();
        },
        prefill: {
          name: user?.name || 'Rohit Yadav',
          email: user?.email || 'customer@ghost.io',
          contact: '+919876543210'
        },
        theme: {
          color: '#6366f1'
        },
        modal: {
          ondismiss: function () {
            setProcessing(false);
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (resp) {
        setProcessing(false);
        showToast('Razorpay rejected key. Switching to Instant UPI simulation.', 'error');
        setActiveTab('upi');
      });
      rzp.open();
    } catch (err) {
      setProcessing(false);
      showToast('Key not authorized. Switching to Instant UPI simulation.', 'info');
      setActiveTab('upi');
    }
  };

  // 2. INSTANT UPI QR SIMULATION
  const handleUpiPay = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      showToast('Payment verified via UPI!', 'success');
      onSuccess({
        paymentId: `pay_upi_${Date.now()}`,
        paymentMethod: 'UPI'
      });
      onClose();
    }, 800);
  };

  // 3. CARD 3D SECURE OTP SIMULATION
  const handleCardSubmit = (e) => {
    e.preventDefault();
    setOtpStep(true);
  };

  const handleOtpVerify = (e) => {
    e.preventDefault();
    if (otpValue !== '123456') {
      showToast('Invalid OTP! Please use demo OTP: 123456', 'error');
      return;
    }
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      showToast('Card payment 3D-Secure authenticated!', 'success');
      onSuccess({
        paymentId: `pay_card_${Date.now()}`,
        paymentMethod: 'Credit/Debit Card'
      });
      onClose();
    }, 800);
  };

  const handleSaveCustomKey = (key) => {
    setCustomKeyId(key);
    localStorage.setItem('ghost_razorpay_key', key);
    showToast('Saved custom Razorpay Key ID');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h3 style={{ fontSize: '1.25rem' }}>Ghost Secure Checkout</h3>
              <span style={{
                fontSize: '0.7rem',
                color: 'var(--color-emerald)',
                background: 'rgba(16, 185, 129, 0.12)',
                padding: '0.15rem 0.5rem',
                borderRadius: 'var(--radius-sm)',
                fontWeight: 700
              }}>
                ● Sandbox Ready
              </span>
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>256-Bit Encrypted Multi-Rail Payment</span>
          </div>
          <button 
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '1.2rem', cursor: 'pointer' }}
          >
            ✕
          </button>
        </div>

        {/* Amount Box */}
        <div style={{
          background: 'rgba(99, 102, 241, 0.1)',
          border: '1px solid rgba(99, 102, 241, 0.25)',
          borderRadius: 'var(--radius-md)',
          padding: '1rem',
          textAlign: 'center',
          marginBottom: '1.25rem'
        }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Total Payable Amount</div>
          <div style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--color-primary)' }}>
            {formatCurrency(totalAmount)}
          </div>
        </div>

        {/* Payment Tabs */}
        {!otpStep && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.4rem', marginBottom: '1.5rem' }}>
            <button 
              className={`btn btn-sm ${activeTab === 'upi' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setActiveTab('upi')}
              style={{ fontSize: '0.78rem' }}
            >
              ⚡ Instant UPI
            </button>
            <button 
              className={`btn btn-sm ${activeTab === 'card' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setActiveTab('card')}
              style={{ fontSize: '0.78rem' }}
            >
              💳 Card (3D-OTP)
            </button>
            <button 
              className={`btn btn-sm ${activeTab === 'razorpay' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setActiveTab('razorpay')}
              style={{ fontSize: '0.78rem' }}
            >
              🚀 Razorpay
            </button>
          </div>
        )}

        {/* 1. INSTANT UPI QR SIMULATION TAB (DEFAULT) */}
        {!otpStep && activeTab === 'upi' && (
          <div style={{ textAlign: 'center' }}>
            <div style={{
              background: '#fff',
              padding: '1rem',
              borderRadius: 'var(--radius-lg)',
              display: 'inline-block',
              margin: '0 auto 0.8rem',
              boxShadow: 'var(--shadow-md)'
            }}>
              <svg width="140" height="140" viewBox="0 0 100 100" fill="#000">
                <rect width="100" height="100" fill="#fff" />
                <path d="M10 10h30v30h-30z M15 15v20h20v-20z M20 20h10v10h-10z" />
                <path d="M60 10h30v30h-30z M65 15v20h20v-20z M70 20h10v10h-10z" />
                <path d="M10 60h30v30h-30z M15 65v20h20v-20z M20 70h10v10h-10z" />
                <rect x="45" y="15" width="10" height="25" />
                <rect x="45" y="45" width="10" height="10" />
                <rect x="60" y="45" width="25" height="10" />
                <rect x="45" y="60" width="10" height="25" />
                <rect x="60" y="65" width="15" height="15" />
                <rect x="80" y="80" width="10" height="10" />
              </svg>
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
              Scan with Google Pay, PhonePe, Paytm, or BHIM
            </p>
            <div style={{ fontSize: '0.78rem', color: 'var(--color-amber)', marginBottom: '1.25rem' }}>
              ⏱️ QR expires in {Math.floor(countdown / 60)}:{(countdown % 60).toString().padStart(2, '0')}
            </div>

            <button 
              className="btn btn-primary btn-lg"
              style={{ width: '100%' }}
              onClick={handleUpiPay}
              disabled={processing}
            >
              {processing ? 'Verifying with Bank...' : '⚡ Simulate Instant Payment Approval'}
            </button>
          </div>
        )}

        {/* 2. CARD 3D SECURE OTP TAB */}
        {!otpStep && activeTab === 'card' && (
          <form onSubmit={handleCardSubmit}>
            <div className="form-group">
              <label className="form-label">Card Number</label>
              <input 
                type="text" 
                className="form-input" 
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Expiry Date</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  placeholder="MM/YY"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">CVV</label>
                <input 
                  type="password" 
                  className="form-input" 
                  value={cardCvv}
                  onChange={(e) => setCardCvv(e.target.value)}
                  maxLength={4}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '0.5rem' }}>
              Proceed to 3D Secure OTP →
            </button>
          </form>
        )}

        {/* 3. RAZORPAY GATEWAY TAB */}
        {!otpStep && activeTab === 'razorpay' && (
          <div>
            <div style={{
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '1.2rem',
              marginBottom: '1rem',
              textAlign: 'center'
            }}>
              <span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.5rem' }}>🚀</span>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.3rem' }}>Razorpay Official Gateway</h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {customKeyId 
                  ? `Active Key: ${customKeyId.slice(0, 12)}...` 
                  : 'To open Razorpay\'s official popup, enter your free test key below, or use the Instant UPI / Card tab above!'}
              </p>
            </div>

            <button 
              className="btn btn-lg btn-primary"
              style={{ width: '100%', marginBottom: '1rem' }}
              onClick={handleRazorpayCheckout}
              disabled={processing}
            >
              {processing ? 'Connecting Gateway...' : `Launch Razorpay (${formatCurrency(totalAmount)})`}
            </button>

            {/* Key Input */}
            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.8rem' }}>
              <button 
                type="button" 
                onClick={() => setShowKeyConfig(!showKeyConfig)}
                style={{ background: 'none', border: 'none', color: 'var(--color-accent)', fontSize: '0.78rem', cursor: 'pointer' }}
              >
                ⚙️ {showKeyConfig ? 'Hide' : 'Configure'} Razorpay Key ID
              </button>

              {showKeyConfig && (
                <div style={{ marginTop: '0.6rem', padding: '0.8rem', background: 'rgba(255, 255, 255, 0.02)', borderRadius: 'var(--radius-sm)' }}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>
                    Paste your test key from dashboard.razorpay.com:
                  </label>
                  <input 
                    type="text" 
                    className="form-input" 
                    value={customKeyId} 
                    onChange={(e) => handleSaveCustomKey(e.target.value)}
                    placeholder="rzp_test_..."
                    style={{ fontSize: '0.8rem', padding: '0.4rem 0.6rem' }}
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* 4. 3D SECURE BANK OTP STEP */}
        {otpStep && (
          <form onSubmit={handleOtpVerify} style={{ textAlign: 'center' }}>
            <div style={{
              width: 50,
              height: 50,
              borderRadius: '50%',
              background: 'rgba(99, 102, 241, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem',
              color: 'var(--color-primary)'
            }}>
              🔒
            </div>

            <h4 style={{ marginBottom: '0.4rem' }}>Bank Authentication</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Enter the 6-digit one-time passcode sent to your registered mobile.
            </p>

            <div style={{
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px dashed var(--border-subtle)',
              padding: '0.5rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.78rem',
              color: 'var(--color-accent)',
              marginBottom: '1rem'
            }}>
              💡 Demo Test Passcode: <strong>123456</strong>
            </div>

            <div className="form-group">
              <input 
                type="text" 
                className="form-input" 
                placeholder="123456"
                value={otpValue}
                onChange={(e) => setOtpValue(e.target.value)}
                maxLength={6}
                style={{ textAlign: 'center', letterSpacing: '0.4em', fontSize: '1.3rem', fontWeight: 700 }}
                autoFocus
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.75rem', marginTop: '1rem' }}>
              <button 
                type="button" 
                className="btn btn-outline" 
                onClick={() => setOtpStep(false)}
              >
                Back
              </button>
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={processing}
              >
                {processing ? 'Authenticating...' : 'Confirm & Authorize'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
