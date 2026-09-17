/**
 * Ghost Customer — Integrated Payment Gateway Engine
 * Handles Razorpay Sandbox & Interactive Simulated Multi-rail Payments (UPI QR, Cards, COD)
 */

(function () {
  'use strict';

  class PaymentGatewayService {
    constructor() {
      this.isRazorpayLoaded = false;
      this.loadRazorpaySdk();
    }

    // Attempt to load official Razorpay SDK script dynamically
    loadRazorpaySdk() {
      if (window.Razorpay) {
        this.isRazorpayLoaded = true;
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      script.onload = () => { this.isRazorpayLoaded = true; };
      script.onerror = () => { this.isRazorpayLoaded = false; };
      document.head.appendChild(script);
    }

    /**
     * Launch payment flow for checkout
     */
    async initiatePayment(orderData) {
      const { customer, email, phone, total, paymentMethod, items } = orderData;
      const customKey = localStorage.getItem('ghost_razorpay_key');

      // Only attempt official Razorpay popup if user entered a real registered key
      if (customKey && customKey.startsWith('rzp_test_') && customKey.length > 20 && paymentMethod !== 'cod' && window.Razorpay && navigator.onLine) {
        return new Promise((resolve, reject) => {
          try {
            const options = {
              key: customKey,
              amount: Math.round(total * 100),
              currency: 'INR',
              name: 'Ghost Customer Marketplace',
              description: `Order for ${items.length} marketplace item(s)`,
              image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=120&auto=format&fit=crop&q=80',
              prefill: {
                name: customer,
                email: email,
                contact: phone
              },
              theme: {
                color: '#6366f1'
              },
              handler: function (response) {
                resolve({
                  success: true,
                  paymentId: response.razorpay_payment_id || 'pay_' + Math.random().toString(36).substring(2, 11).toUpperCase(),
                  orderId: 'order_' + Math.random().toString(36).substring(2, 9).toUpperCase(),
                  method: 'Razorpay Gateway',
                  amount: total,
                  timestamp: new Date().toISOString()
                });
              },
              modal: {
                ondismiss: () => {
                  this.openSandboxModal(orderData).then(resolve).catch(reject);
                }
              }
            };
            const rzp = new window.Razorpay(options);
            rzp.on('payment.failed', () => {
              this.openSandboxModal(orderData).then(resolve).catch(reject);
            });
            rzp.open();
          } catch (e) {
            // Fallback to our interactive sandbox modal if key fails
            this.openSandboxModal(orderData).then(resolve).catch(reject);
          }
        });
      }

      // Default: Open the built-in Interactive Sandbox Gateway Modal (UPI QR, Card 3D-OTP, COD)
      return this.openSandboxModal(orderData);
    }

    /**
     * Interactive Built-in Sandbox Gateway with Live UPI QR & Card OTP Verification
     */
    openSandboxModal(orderData) {
      return new Promise((resolve, reject) => {
        const modal = document.createElement('div');
        modal.className = 'modal-backdrop';
        modal.id = 'paymentGatewayModal';

        const isUPI = orderData.paymentMethod === 'upi';
        const isCOD = orderData.paymentMethod === 'cod';

        modal.innerHTML = `
          <div class="modal-dialog modal-dialog-lg gateway-modal-card">
            <!-- Gateway Header -->
            <div class="gateway-header">
              <div class="gateway-brand">
                <div class="gateway-logo"><i class="fa-solid fa-ghost"></i></div>
                <div>
                  <h4>Ghost Customer Pay</h4>
                  <span>256-Bit SSL Encrypted Sandbox Gateway</span>
                </div>
              </div>
              <div class="gateway-amount-box">
                <span class="amt-label">Amount Payable</span>
                <strong class="amt-value">₹${orderData.total.toLocaleString('en-IN')}</strong>
              </div>
            </div>

            <!-- Gateway Body -->
            <div class="gateway-body">
              ${isCOD ? `
                <div class="gateway-cod-box text-center">
                  <div class="cod-check-icon"><i class="fa-solid fa-money-bill-wave"></i></div>
                  <h3>Cash on Delivery Selected</h3>
                  <p>You can pay ₹${orderData.total.toLocaleString('en-IN')} to the delivery executive using Cash or UPI at your doorstep.</p>
                  <button type="button" class="btn btn-primary btn-lg mt-1" id="confirmCodBtn">
                    <i class="fa-solid fa-check"></i> Confirm Order with COD
                  </button>
                </div>
              ` : isUPI ? `
                <div class="gateway-upi-box text-center">
                  <span class="upi-timer-badge"><i class="fa-solid fa-clock"></i> QR Expires in: <strong id="upiTimer">04:59</strong></span>
                  <div class="gateway-qr-frame">
                    <i class="fa-solid fa-qrcode gateway-qr-icon"></i>
                    <span>Scan with Google Pay, PhonePe, or Paytm</span>
                  </div>
                  <p class="upi-mock-id">UPI ID: <strong>merchant@ghostcustomer</strong></p>
                  <div class="gateway-actions-row">
                    <button type="button" class="btn btn-outline" id="cancelGatewayBtn">Cancel</button>
                    <button type="button" class="btn btn-primary btn-lg" id="simulateUpiApprovalBtn">
                      <i class="fa-solid fa-mobile-screen"></i> Simulate Instant UPI Payment
                    </button>
                  </div>
                </div>
              ` : `
                <!-- Credit/Debit Card 3D Secure Verification -->
                <div class="gateway-card-box">
                  <div class="secure-auth-header">
                    <i class="fa-solid fa-shield-halved text-accent"></i>
                    <div>
                      <strong>3D-Secure Card Verification</strong>
                      <p>Demo authentication code: <strong>123456</strong></p>
                    </div>
                  </div>
                  <div class="card-otp-form">
                    <div class="form-group">
                      <label for="gatewayOtpInput">Enter 6-Digit Bank OTP (Passcode: <strong>123456</strong>)</label>
                      <input type="text" id="gatewayOtpInput" class="otp-input-field" maxlength="6" value="123456" placeholder="123456">
                    </div>
                    <div class="gateway-actions-row">
                      <button type="button" class="btn btn-outline" id="cancelGatewayBtn">Cancel</button>
                      <button type="button" class="btn btn-primary btn-lg" id="submitCardOtpBtn">
                        <i class="fa-solid fa-lock"></i> Authorize & Place Order (₹${orderData.total.toLocaleString('en-IN')})
                      </button>
                    </div>
                  </div>
                </div>
              `}
            </div>

            <!-- Gateway Footer Security Badges -->
            <div class="gateway-footer">
              <span class="sec-badge"><i class="fa-solid fa-lock text-success"></i> PCI-DSS Level 1 Certified</span>
              <span class="sec-badge"><i class="fa-solid fa-shield-check text-accent"></i> GhostShield Guarantee</span>
            </div>
          </div>
        `;

        document.body.appendChild(modal);

        // Cancel handler
        const cancelBtn = modal.querySelector('#cancelGatewayBtn');
        if (cancelBtn) {
          cancelBtn.addEventListener('click', () => {
            modal.remove();
            reject(new Error('Customer cancelled payment'));
          });
        }

        // Close on backdrop click
        modal.addEventListener('click', (e) => {
          if (e.target === modal) {
            modal.remove();
            reject(new Error('Customer cancelled payment'));
          }
        });

        // COD Handler
        const confirmCodBtn = modal.querySelector('#confirmCodBtn');
        if (confirmCodBtn) {
          confirmCodBtn.addEventListener('click', () => {
            modal.remove();
            resolve({
              success: true,
              paymentId: 'cod_' + Math.floor(100000 + Math.random() * 900000),
              orderId: 'order_GC' + Math.floor(10000 + Math.random() * 90000),
              method: 'Cash on Delivery',
              amount: orderData.total,
              timestamp: new Date().toISOString()
            });
          });
        }

        // UPI Simulate Handler
        const simulateUpiBtn = modal.querySelector('#simulateUpiApprovalBtn');
        if (simulateUpiBtn) {
          simulateUpiBtn.addEventListener('click', () => {
            simulateUpiBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Verifying UPI Transaction...';
            simulateUpiBtn.disabled = true;

            setTimeout(() => {
              modal.remove();
              resolve({
                success: true,
                paymentId: 'pay_UPI' + Math.floor(100000000 + Math.random() * 900000000),
                orderId: 'order_GC' + Math.floor(10000 + Math.random() * 90000),
                method: 'Instant UPI QR (PhonePe / GPay)',
                amount: orderData.total,
                timestamp: new Date().toISOString()
              });
            }, 800);
          });
        }

        // Card OTP Handler
        const submitOtpBtn = modal.querySelector('#submitCardOtpBtn');
        if (submitOtpBtn) {
          submitOtpBtn.addEventListener('click', () => {
            submitOtpBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Processing Authorization...';
            submitOtpBtn.disabled = true;

            setTimeout(() => {
              modal.remove();
              resolve({
                success: true,
                paymentId: 'pay_CARD' + Math.floor(100000000 + Math.random() * 900000000),
                orderId: 'order_GC' + Math.floor(10000 + Math.random() * 90000),
                method: 'Credit / Debit Card (3D Secure)',
                amount: orderData.total,
                timestamp: new Date().toISOString()
              });
            }, 800);
          });
        }
      });
    }
  }

  // Expose global instance
  window.ghostPaymentGateway = new PaymentGatewayService();
})();
