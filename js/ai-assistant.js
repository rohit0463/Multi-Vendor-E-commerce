/**
 * Ghost Customer — Advanced Conversational AI Assistant & Shopping Concierge
 * Intelligent conversational shopping engine handling multi-dimensional user requirements,
 * budget constraints, feature extraction, policy questions, comparisons, and custom explanations.
 */

(function () {
  'use strict';

  // Initial Quick Prompt Chips
  const INITIAL_PROMPTS = [
    '🎧 Best ANC Headphones',
    '⌨️ Keyboards for coding',
    '🎁 Artisan gifts under ₹2,000',
    '📦 What is shipping policy?',
    '🏷️ Active coupon codes',
    '🖥️ Desk setup under ₹4,000'
  ];

  class GhostAIEngine {
    constructor() {
      this.chatHistory = [];
    }

    // Helper to get fresh catalog from localStorage
    getProducts() {
      try {
        return JSON.parse(localStorage.getItem('gc_products') || '[]');
      } catch (e) {
        return [];
      }
    }

    // Helper to get fresh vendors from localStorage
    getVendors() {
      try {
        return JSON.parse(localStorage.getItem('gc_vendors') || '[]');
      } catch (e) {
        return [];
      }
    }

    // Comprehensive query analyzer
    analyzeQuery(userText) {
      const text = (userText || '').toLowerCase().trim();
      const products = this.getProducts();
      const vendors = this.getVendors();

      // -------------------------------------------------------------
      // 1. BUDGET & PRICE PARSING
      // -------------------------------------------------------------
      let minBudget = null;
      let maxBudget = null;

      // Range: "between 1000 and 3000", "1000 to 3000", "2000-5000"
      const rangeMatch = text.match(/(?:between|from)?\s*(?:₹|rs\.?|inr)?\s*(\d+[\d,]*)\s*(?:and|to|-)\s*(?:₹|rs\.?|inr)?\s*(\d+[\d,]*)/i);
      if (rangeMatch) {
        minBudget = parseInt(rangeMatch[1].replace(/,/g, ''), 10);
        maxBudget = parseInt(rangeMatch[2].replace(/,/g, ''), 10);
        if (minBudget > maxBudget) [minBudget, maxBudget] = [maxBudget, minBudget];
      } else {
        // Upper bound: "under 2000", "below ₹3500", "< 4000", "max 5000"
        const maxMatch = text.match(/(?:under|below|less than|within|max|<|<=)\s*(?:₹|rs\.?|inr)?\s*(\d+[\d,]*)/i) ||
                         text.match(/(?:₹|rs\.?|inr)\s*(\d+[\d,]*)/i);
        if (maxMatch) {
          maxBudget = parseInt(maxMatch[1].replace(/,/g, ''), 10);
        }

        // Lower bound: "above 2000", "more than 3000", "> 5000"
        const minMatch = text.match(/(?:above|more than|over|greater than|>|>=)\s*(?:₹|rs\.?|inr)?\s*(\d+[\d,]*)/i);
        if (minMatch) {
          minBudget = parseInt(minMatch[1].replace(/,/g, ''), 10);
        }
      }

      const wantsCheapest = text.includes('cheap') || text.includes('cheapest') || text.includes('affordable') || text.includes('budget friendly') || text.includes('lowest price');
      const wantsPremium = text.includes('expensive') || text.includes('premium') || text.includes('luxury') || text.includes('high end') || text.includes('flagship');

      // -------------------------------------------------------------
      // 2. PRODUCT DETAILS PAGE CONTEXT
      // -------------------------------------------------------------
      if (window.location.pathname.includes('product-details.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const prodId = urlParams.get('id') || 'p1';
        const currentProd = products.find(p => p.id === prodId);

        if (currentProd && (text.includes('this') || text.includes('warranty') || text.includes('return') || text.includes('shipping') || text.includes('battery') || text.includes('spec'))) {
          if (text.includes('warranty')) {
            return {
              text: `🛡️ **Warranty Guarantee:**\n\n**${currentProd.name}** comes with a **1-Year Official Manufacturer Warranty** provided directly by **${currentProd.vendorName || 'the creator'}**. Coverage includes all manufacturing defects and hardware performance issues.`,
              products: [],
              followUps: ["What is the return policy?", "Can I apply coupon codes?", "Show similar items"]
            };
          }
          if (text.includes('return') || text.includes('refund')) {
            return {
              text: `🔄 **GhostShield 30-Day Return:**\n\nGhost Customer provides **30-day zero-hassle returns** on **${currentProd.name}**. If the item is damaged or does not match your expectations, request a free doorstep courier pickup with 2-4 hour instant refund.`,
              products: [],
              followUps: ["How long does shipping take?", "Available payment methods", "Check warranty"]
            };
          }
          if (text.includes('battery') || text.includes('spec') || text.includes('feature')) {
            return {
              text: `🔍 **Technical Specifications for ${currentProd.name}:**\n\n• **Core Specs:** ${currentProd.specs || 'Custom artisan crafted components'}\n• **Seller:** ${currentProd.vendorName || 'Verified Independent Brand'}\n• **Marketplace Price:** ₹${currentProd.price.toLocaleString('en-IN')}\n• **Stock Availability:** ${currentProd.stock || 12} units ready to dispatch.`,
              products: [],
              followUps: ["Add to shopping bag", "What payment options exist?", "View reviews"]
            };
          }
        }
      }

      // -------------------------------------------------------------
      // 3. GREETINGS
      // -------------------------------------------------------------
      if (/^(hi|hello|hey|greetings|hola|start|help)/i.test(text) && text.split(/\s+/).length <= 3) {
        return {
          text: `👋 Hello! I am **Ghost AI**, your personal shopping concierge.\n\nI can help you filter products by exact budget, recommend developer & desk setups, find gifts, compare specs, or answer store policy questions.\n\nWhat can I assist you with today?`,
          products: [],
          followUps: ["🎧 Best ANC Headphones", "⌨️ Keyboards for coding", "🎁 Gifts under ₹2000", "📦 Shipping policy"]
        };
      }

      // -------------------------------------------------------------
      // 4. PLATFORM POLICIES & INFORMATIONAL QUERIES
      // -------------------------------------------------------------

      // Shipping & Delivery
      if (text.includes('shipping') || text.includes('delivery') || text.includes('dispatch') || text.includes('courier') || text.includes('how long') || text.includes('track')) {
        return {
          text: `🚀 **Ghost Express Logistics:**\n\n` +
                `• **Free Air Delivery:** Orders above ₹999 ship 100% free with priority 2-day transit nationwide.\n` +
                `• **Standard Shipping:** Flat ₹99 for orders under ₹999.\n` +
                `• **Dispatch Window:** Packaged with eco-friendly protective materials and dispatched within 24 hours.\n` +
                `• **Live Tracking:** Instant SMS & WhatsApp tracking links are dispatched the moment your courier scans the package.`,
          products: [],
          followUps: ["What is your return policy?", "Active coupon codes", "Show headphones under ₹5000"]
        };
      }

      // Returns & Refunds
      if (text.includes('return') || text.includes('refund') || text.includes('exchange') || text.includes('cancel') || text.includes('money back') || text.includes('guarantee')) {
        return {
          text: `🛡️ **GhostShield 30-Day Zero-Hassle Return Policy:**\n\n` +
                `• **30-Day Window:** If you're not completely satisfied with quality or sizing, initiate a return within 30 days.\n` +
                `• **Free Doorstep Pickup:** Our courier partners collect the package directly from your address.\n` +
                `• **Instant Refunds:** Refunds are credited to your original payment rail (UPI/Card) in 2 to 4 hours.`,
          products: [],
          followUps: ["What coupons are active?", "How does shipping work?", "Explore community bestsellers"]
        };
      }

      // Coupons & Promo Codes
      if (text.includes('coupon') || text.includes('discount') || text.includes('promo') || text.includes('code') || text.includes('offer') || text.includes('deal') || text.includes('voucher')) {
        const discounted = products.filter(p => p.discount && p.discount >= 20).slice(0, 3);
        return {
          text: `🎉 **Active Marketplace Promotions:**\n\n` +
                `• **\`GHOST20\`**: Grants **20% OFF** sitewide with zero minimum cart value! Simply apply in your Bag or Checkout.\n` +
                `• **\`NEO50\`**: Unlocks **50% VIP Discount** on selected limited creator editions.\n` +
                `• **Free Shipping Auto-Apply:** Automatically activated on all bags totaling ₹1,000 or more.`,
          products: discounted,
          followUps: ["Show ANC headphones", "Mechanical keyboards under 3500", "Top rated products"]
        };
      }

      // Payment Options
      if (text.includes('payment') || text.includes('pay') || text.includes('upi') || text.includes('card') || text.includes('cod') || text.includes('razorpay') || text.includes('gpay') || text.includes('phonepe')) {
        return {
          text: `💳 **Multi-Rail Secure Payment Methods:**\n\n` +
                `• **Instant UPI:** Scan live dynamic QR codes via Google Pay, PhonePe, Paytm, or BHIM.\n` +
                `• **Credit / Debit Cards:** Full 3D-Secure 256-bit AES encrypted bank authentication.\n` +
                `• **Razorpay Official Gateway:** Integrated sandbox supporting all major Indian banks, NetBanking & EMI.\n` +
                `• **Cash on Delivery (COD):** Available for select physical shipments nationwide.`,
          products: [],
          followUps: ["Show community bestsellers", "Do you have mechanical keyboards?", "What is shipping policy?"]
        };
      }

      // Seller / Merchant Hub
      if (text.includes('seller') || text.includes('merchant') || text.includes('become a seller') || text.includes('sell product')) {
        return {
          text: `🏬 **Ghost Creator Hub (Merchant Portal):**\n\n` +
                `• **0% Platform Commission:** Independent studios keep 100% of their product margins during our launch phase.\n` +
                `• **Live Analytics:** Track gross revenue, order volume, and customer reviews in real-time.\n` +
                `• **Instant Catalog Publishing:** Upload product images, manage specs, and adjust inventory with 1 click in the **Seller Hub** (link in the top header).`,
          products: [],
          followUps: ["Show verified studios", "Top rated products", "TechNova creator store"]
        };
      }

      // -------------------------------------------------------------
      // 5. SPECIFIC VENDOR PROFILES
      // -------------------------------------------------------------
      const vendorMatch = vendors.find(v => text.includes(v.name.toLowerCase()) || text.includes(v.id.toLowerCase()));
      if (vendorMatch) {
        const vendorProds = products.filter(p => p.vendorId === vendorMatch.id);
        return {
          text: `🏪 **${vendorMatch.name}** (${vendorMatch.category} Studio):\n\n` +
                `• **Location:** ${vendorMatch.location || 'India'}\n` +
                `• **Reputation:** ★ ${vendorMatch.rating} (${vendorMatch.reviewsCount || 120} verified reviews) | ${vendorMatch.salesCount || '10,000+'} orders fulfilled.\n` +
                `• **Mission:** ${vendorMatch.bio || 'Crafting premium marketplace goods.'}\n\n` +
                `Here are their flagship handcrafted releases currently in stock:`,
          products: vendorProds.slice(0, 3),
          followUps: [`More products from ${vendorMatch.name}`, "Show all vendors", "View shipping policy"]
        };
      }

      // -------------------------------------------------------------
      // 6. COMPARISON QUERIES
      // -------------------------------------------------------------
      if (text.includes('compare') || text.includes('difference between') || text.includes('versus') || text.includes(' vs ')) {
        if (text.includes('headphone') || text.includes('audio') || text.includes('keyboard')) {
          const pAudio = products.find(p => p.id === 'p1');
          const pKey = products.find(p => p.id === 'p2');
          return {
            text: `⚖️ **TechNova Apex ANC Headphones vs. Quantum RGB Keyboard:**\n\n` +
                  `• **Apex ANC Studio Pro (₹4,499):** Engineered for focused listening with 38dB Hybrid ANC, 40-hour battery, and custom 40mm neodymium drivers.\n` +
                  `• **Quantum RGB Keyboard (₹3,299):** Engineered for tactile typing with hot-swappable mechanical switches, acoustic silicone dampening, and aircraft aluminum casing.\n\n` +
                  `Both are studio essentials by **TechNova Store** with 4.8★+ ratings.`,
            products: [pAudio, pKey].filter(Boolean),
            followUps: ["Add headphones to bag", "Add keyboard to bag", "Check active discounts"]
          };
        }
      }

      // -------------------------------------------------------------
      // 7. SITUATIONAL / USE-CASE QUERIES
      // -------------------------------------------------------------
      let useCaseTitle = null;
      let useCaseExplanation = null;
      let useCaseFilter = null;

      if (text.includes('programmer') || text.includes('developer') || text.includes('coding') || text.includes('coder') || text.includes('software')) {
        useCaseTitle = "Curated Developer & Software Engineering Setup";
        useCaseExplanation = "As requested for programming and software engineering, here are tools optimized for ergonomic posture, deep focus, and tactile feedback:";
        useCaseFilter = p => ['p2', 'p3', 'p9', 'p17', 'p1'].includes(p.id);
      } else if (text.includes('gift') || text.includes('present') || text.includes('birthday')) {
        useCaseTitle = "Handpicked Artisan Gift Recommendations";
        useCaseExplanation = "Here are our most gifted pieces featuring premium presentation, gift-ready packaging, and 4.9★ recipient ratings:";
        useCaseFilter = p => ['p16', 'p8', 'p10', 'p18', 'p1'].includes(p.id);
      } else if (text.includes('desk') || text.includes('office') || text.includes('workspace') || text.includes('wfh')) {
        useCaseTitle = "Ergonomic Workspace & Home Office Setup";
        useCaseExplanation = "For optimal productivity and posture during long work hours, here are our CNC-carved risers, 4K displays, and acoustic gear:";
        useCaseFilter = p => ['p9', 'p3', 'p2', 'p10', 'p4'].includes(p.id);
      } else if (text.includes('gym') || text.includes('workout') || text.includes('fitness') || text.includes('exercise') || text.includes('running')) {
        useCaseTitle = "High-Performance Active & Conditioning Gear";
        useCaseExplanation = "Tailored for athletic conditioning and workouts, featuring non-slip materials and thermal retention:";
        useCaseFilter = p => ['p13', 'p14', 'p15', 'p6'].includes(p.id);
      } else if (text.includes('winter') || text.includes('cozy') || text.includes('warm')) {
        useCaseTitle = "Heavyweight Warmth & Streetwear Essentials";
        useCaseExplanation = "Tailored for cooler temperatures using heavyweight 450 GSM organic French terry and full-grain leather:";
        useCaseFilter = p => ['p5', 'p7', 'p18', 'p19'].includes(p.id);
      } else if (text.includes('coffee') || text.includes('caffeine') || text.includes('morning')) {
        useCaseTitle = "Specialty Morning Roasts & Natural Adaptogens";
        useCaseExplanation = "Single-origin shade-grown Arabica paired with raw high-altitude Himalayan honey for a clean morning boost:";
        useCaseFilter = p => ['p18', 'p19', 'p15'].includes(p.id);
      } else if (text.includes('travel') || text.includes('commute') || text.includes('trip') || text.includes('bag')) {
        useCaseTitle = "Aerodynamic Travel & Commuting Gear";
        useCaseExplanation = "Waterproof ballistic textiles, UV400 polarized titanium optics, and vacuum-sealed hydration for on-the-go ease:";
        useCaseFilter = p => ['p20', 'p21', 'p15', 'p7'].includes(p.id);
      }

      // -------------------------------------------------------------
      // 8. MULTI-ATTRIBUTE PRODUCT SCORING
      // -------------------------------------------------------------
      const queryTokens = text.split(/[\s,.-]+/).filter(w => w.length > 2);

      const scored = products.map(p => {
        let score = 0;
        const pName = p.name.toLowerCase();
        const pDesc = (p.description || '').toLowerCase();
        const pSpecs = (p.specs || '').toLowerCase();
        const pCat = (p.category || '').toLowerCase();
        const vName = (p.vendorName || '').toLowerCase();

        // Use case boost
        if (useCaseFilter && useCaseFilter(p)) {
          score += 60;
        }

        // Direct token matches
        for (const token of queryTokens) {
          if (pName.includes(token)) score += 25;
          if (pCat.includes(token)) score += 20;
          if (pSpecs.includes(token)) score += 15;
          if (pDesc.includes(token)) score += 10;
          if (vName.includes(token)) score += 15;
        }

        // Category synonyms
        if ((text.includes('audio') || text.includes('sound') || text.includes('music') || text.includes('headphone') || text.includes('mic')) && pCat === 'electronics') score += 20;
        if ((text.includes('clothes') || text.includes('outfit') || text.includes('wear') || text.includes('fashion') || text.includes('apparel')) && pCat === 'fashion') score += 20;
        if ((text.includes('decor') || text.includes('furniture') || text.includes('lamp') || text.includes('vase')) && pCat === 'home & living') score += 20;
        if ((text.includes('skincare') || text.includes('serum') || text.includes('oil') || text.includes('cream')) && pCat === 'beauty') score += 20;
        if ((text.includes('sport') || text.includes('badminton') || text.includes('yoga') || text.includes('racket')) && pCat === 'sports') score += 20;
        if ((text.includes('book') || text.includes('reading') || text.includes('journal') || text.includes('notebook')) && pCat === 'books') score += 20;

        // Feature tokens
        if (text.includes('anc') || text.includes('noise cancel')) {
          if (pSpecs.includes('anc') || pDesc.includes('noise cancellation')) score += 50;
        }
        if (text.includes('wireless') || text.includes('bluetooth')) {
          if (pSpecs.includes('bluetooth') || pName.includes('wireless')) score += 40;
        }
        if (text.includes('mechanical') || text.includes('rgb') || text.includes('switch')) {
          if (pName.includes('keyboard')) score += 50;
        }
        if (text.includes('monitor') || text.includes('screen') || text.includes('display') || text.includes('4k')) {
          if (pName.includes('monitor')) score += 50;
        }
        if (text.includes('hoodie') && pName.includes('hoodie')) score += 50;
        if ((text.includes('cargo') || text.includes('pant')) && pName.includes('cargo')) score += 50;
        if ((text.includes('boot') || text.includes('shoe')) && pName.includes('boot')) score += 50;
        if (text.includes('hyaluronic') || text.includes('vitamin c') || text.includes('radiance')) {
          if (pCat === 'beauty') score += 50;
        }

        // Budget constraints
        if (maxBudget !== null && p.price > maxBudget) {
          score -= 100; // Penalize products exceeding user budget
        }
        if (minBudget !== null && p.price < minBudget) {
          score -= 50;
        }
        if (maxBudget !== null && p.price <= maxBudget) {
          score += 30; // Reward exact budget adherence
        }

        // Quality weights
        if (p.bestseller) score += 5;
        if (p.rating >= 4.8) score += 5;

        return { product: p, score };
      });

      let results = scored
        .filter(item => item.score > 15)
        .sort((a, b) => b.score - a.score)
        .map(item => item.product);

      // Sorting
      if (wantsCheapest) {
        results.sort((a, b) => a.price - b.price);
      } else if (wantsPremium) {
        results.sort((a, b) => b.price - a.price);
      }

      // -------------------------------------------------------------
      // 9. DYNAMIC PERSONALIZED RESPONSE GENERATOR
      // -------------------------------------------------------------
      if (results.length === 0) {
        if (maxBudget !== null) {
          const affordable = products.filter(p => p.price <= maxBudget).slice(0, 3);
          if (affordable.length > 0) {
            return {
              text: `I couldn't find an exact title match for your query under **₹${maxBudget.toLocaleString('en-IN')}**, but here are top verified marketplace pieces that **fit strictly within your ₹${maxBudget.toLocaleString('en-IN')} budget**:`,
              products: affordable,
              followUps: ["Increase budget to ₹3500", "Show all electronics", "Check active discounts"]
            };
          } else {
            const lowest = [...products].sort((a, b) => a.price - b.price).slice(0, 3);
            return {
              text: `Our catalog items start at **₹${lowest[0].price.toLocaleString('en-IN')}** (e.g. *${lowest[0].name}*). Here are our most accessible artisan products:`,
              products: lowest,
              followUps: ["Discounts with GHOST20", "Cheapest items in catalog", "Explore categories"]
            };
          }
        }

        return {
          text: `I searched our live creator catalog for **"${userText}"**. Here are our highest-rated recommendations matching modern craftsmanship:`,
          products: products.filter(p => p.rating >= 4.8).slice(0, 3),
          followUps: ["Show ANC headphones", "Mechanical keyboards", "Hoodies under ₹2000"]
        };
      }

      const selected = results.slice(0, 3);
      let responseText = "";

      if (useCaseTitle) {
        responseText = `🎯 **${useCaseTitle}:**\n\n${useCaseExplanation}\n\n`;
        selected.forEach(p => {
          responseText += `• **${p.name}** (₹${p.price.toLocaleString('en-IN')}) — *${p.specs || p.description.slice(0, 80) + '...'}*\n`;
        });
      } else if (maxBudget !== null && minBudget !== null) {
        responseText = `💰 I discovered **${selected.length} verified item${selected.length > 1 ? 's' : ''}** between **₹${minBudget.toLocaleString('en-IN')} and ₹${maxBudget.toLocaleString('en-IN')}** tailored to your request:\n\n`;
        selected.forEach(p => {
          responseText += `• **${p.name}**: ₹${p.price.toLocaleString('en-IN')} (★ ${p.rating})\n`;
        });
      } else if (maxBudget !== null) {
        responseText = `💰 Here are **${selected.length} top-tier recommendation${selected.length > 1 ? 's' : ''}** priced strictly **under ₹${maxBudget.toLocaleString('en-IN')}**:\n\n`;
        selected.forEach(p => {
          responseText += `• **${p.name}**: ₹${p.price.toLocaleString('en-IN')} (★ ${p.rating} with ${p.reviewsCount || 100}+ reviews)\n`;
        });
      } else if (wantsCheapest) {
        responseText = `🏷️ Here are our most budget-friendly, high-value selections ordered by price:\n\n`;
        selected.forEach(p => {
          responseText += `• **${p.name}**: Only ₹${p.price.toLocaleString('en-IN')} (${p.discount ? `${p.discount}% OFF` : 'Best Value'})\n`;
        });
      } else if (wantsPremium) {
        responseText = `👑 Here are our flagship architectural creations engineered without compromise:\n\n`;
        selected.forEach(p => {
          responseText += `• **${p.name}** (₹${p.price.toLocaleString('en-IN')}): ${p.specs || p.description.slice(0, 80)}\n`;
        });
      } else {
        responseText = `✨ Based on your requirement for **"${userText}"**, I selected these matches from verified independent sellers:\n\n`;
        selected.forEach(p => {
          responseText += `• **${p.name}** (₹${p.price.toLocaleString('en-IN')}) — Handcrafted by **${p.vendorName || 'Artisan Studio'}**, rated **★ ${p.rating}**.\n`;
        });
      }

      // Dynamic contextual follow-ups
      const followUps = [];
      if (selected[0]?.category) {
        followUps.push(`More in ${selected[0].category}`);
      }
      if (!maxBudget) {
        followUps.push(`Filter under ₹${Math.round(selected[0].price * 1.2)}`);
      }
      followUps.push("How does shipping work?");

      return {
        text: responseText,
        products: selected,
        followUps: followUps.slice(0, 3)
      };
    }

    async generateResponse(userMessage) {
      return this.analyzeQuery(userMessage);
    }
  }

  // Global Add to Cart Helper for AI product cards
  window.addAIToCart = function (productId) {
    if (window.ghostApp && typeof window.ghostApp.addToCart === 'function') {
      window.ghostApp.addToCart(productId, 1);
    } else {
      try {
        const products = JSON.parse(localStorage.getItem('gc_products') || '[]');
        const prod = products.find(p => p.id === productId);
        let cart = JSON.parse(localStorage.getItem('gc_cart') || '[]');
        const existing = cart.find(c => c.productId === productId);
        if (existing) {
          existing.quantity += 1;
        } else {
          cart.push({ productId, quantity: 1, product: prod });
        }
        localStorage.setItem('gc_cart', JSON.stringify(cart));
        if (window.ghostApp && typeof window.ghostApp.showToast === 'function') {
          window.ghostApp.showToast('Item added to bag!', 'success');
        } else {
          alert('Item added to your shopping bag!');
        }
      } catch (e) {
        console.error('Failed to add to cart:', e);
      }
    }
  };

  // -------------------------------------------------------------
  // UI Component & Floating Widget Injector
  // -------------------------------------------------------------
  function injectAIWidget() {
    if (document.getElementById('ghostAiWidgetRoot')) return;

    const aiEngine = new GhostAIEngine();

    const widgetRoot = document.createElement('div');
    widgetRoot.id = 'ghostAiWidgetRoot';
    widgetRoot.innerHTML = `
      <!-- Floating AI Trigger Button -->
      <button id="ghostAiTriggerBtn" class="ghost-ai-trigger" aria-label="Open Ghost AI Shopping Assistant">
        <div class="ai-trigger-icon">
          <i class="fa-solid fa-ghost"></i>
        </div>
        <span class="ai-trigger-label">Ghost AI</span>
        <span class="ai-ping-glow"></span>
      </button>

      <!-- Glassmorphic AI Chat Dialog Window -->
      <div id="ghostAiChatWindow" class="ghost-ai-window hidden">
        <!-- Chat Header -->
        <div class="ai-window-header">
          <div class="ai-header-brand">
            <div class="ai-avatar"><i class="fa-solid fa-ghost"></i></div>
            <div>
              <h4 class="ai-name">Ghost Concierge</h4>
              <span class="ai-status"><span class="status-dot"></span> AI Shopping Assistant v2.0</span>
            </div>
          </div>
          <div class="ai-header-controls" style="display: flex; align-items: center; gap: 6px;">
            <button id="aiClearBtn" class="ai-control-btn" title="Reset Conversation" style="font-size: 0.72rem; padding: 2px 8px; border-radius: 4px; background: rgba(255,255,255,0.06);">Clear</button>
            <button id="aiMinimizeBtn" class="ai-control-btn" title="Close"><i class="fa-solid fa-xmark"></i></button>
          </div>
        </div>

        <!-- Chat Stream Messages -->
        <div id="aiChatStream" class="ai-chat-stream">
          <div class="ai-msg ai-bot-msg">
            <div class="ai-msg-avatar"><i class="fa-solid fa-ghost"></i></div>
            <div class="ai-msg-bubble">
              <p>👋 Hey! I am <strong>Ghost AI</strong>. Ask me about specific budgets (e.g. <em>"keyboards under ₹4,000"</em>), developer setups, gifts, shipping policies, or promo codes!</p>
            </div>
          </div>

          <!-- Dynamic Suggestion Chips -->
          <div class="ai-chips-wrap" id="aiSuggestionChips">
            ${INITIAL_PROMPTS.map(prompt => `<button class="ai-prompt-chip" data-prompt="${prompt}">${prompt}</button>`).join('')}
          </div>
        </div>

        <!-- Chat Input Form -->
        <form id="aiChatForm" class="ai-input-form" onsubmit="event.preventDefault();">
          <div class="ai-input-wrapper">
            <input type="text" id="aiUserInput" placeholder="e.g. 'Show me keyboards for coding under ₹4000'..." autocomplete="off">
            <button type="submit" id="aiSendBtn" class="ai-send-btn" aria-label="Send message">
              <i class="fa-solid fa-arrow-up"></i>
            </button>
          </div>
          <div class="ai-footer-note">
            <span>Powered by Ghost AI • Multi-Dimensional Requirement Search</span>
          </div>
        </form>
      </div>
    `;

    document.body.appendChild(widgetRoot);

    // DOM Elements
    const triggerBtn = document.getElementById('ghostAiTriggerBtn');
    const chatWindow = document.getElementById('ghostAiChatWindow');
    const minimizeBtn = document.getElementById('aiMinimizeBtn');
    const clearBtn = document.getElementById('aiClearBtn');
    const chatStream = document.getElementById('aiChatStream');
    const chatForm = document.getElementById('aiChatForm');
    const userInput = document.getElementById('aiUserInput');

    // Toggle Chat Window
    triggerBtn.addEventListener('click', () => {
      chatWindow.classList.toggle('hidden');
      if (!chatWindow.classList.contains('hidden')) {
        userInput.focus();
      }
    });

    minimizeBtn.addEventListener('click', () => {
      chatWindow.classList.add('hidden');
    });

    // Clear Conversation
    clearBtn.addEventListener('click', () => {
      chatStream.innerHTML = `
        <div class="ai-msg ai-bot-msg">
          <div class="ai-msg-avatar"><i class="fa-solid fa-ghost"></i></div>
          <div class="ai-msg-bubble">
            <p>Conversation reset. What requirement or product can I help you find?</p>
          </div>
        </div>
        <div class="ai-chips-wrap" id="aiSuggestionChips">
          ${INITIAL_PROMPTS.map(prompt => `<button class="ai-prompt-chip" data-prompt="${prompt}">${prompt}</button>`).join('')}
        </div>
      `;
      bindChipClicks();
    });

    // Handle Chip Clicks
    function bindChipClicks() {
      const activeChips = document.querySelectorAll('.ai-prompt-chip');
      activeChips.forEach(chip => {
        chip.addEventListener('click', (e) => {
          const prompt = e.currentTarget.getAttribute('data-prompt');
          handleUserSubmit(prompt);
        });
      });
    }
    bindChipClicks();

    // Handle Submissions
    async function handleUserSubmit(messageText) {
      const text = (messageText || userInput.value).trim();
      if (!text) return;

      // Append User message to stream
      const userMsgDiv = document.createElement('div');
      userMsgDiv.className = 'ai-msg ai-user-msg';
      userMsgDiv.innerHTML = `
        <div class="ai-msg-bubble user-bubble">
          <p>${escapeHtml(text)}</p>
        </div>
      `;
      chatStream.appendChild(userMsgDiv);
      userInput.value = '';

      // Scroll to bottom
      chatStream.scrollTop = chatStream.scrollHeight;

      // Show typing indicator
      const typingDiv = document.createElement('div');
      typingDiv.className = 'ai-msg ai-bot-msg ai-typing-indicator';
      typingDiv.innerHTML = `
        <div class="ai-msg-avatar"><i class="fa-solid fa-ghost"></i></div>
        <div class="ai-msg-bubble typing-bubble">
          <span></span><span></span><span></span>
        </div>
      `;
      chatStream.appendChild(typingDiv);
      chatStream.scrollTop = chatStream.scrollHeight;

      // Simulate natural response calculation
      setTimeout(async () => {
        const response = await aiEngine.generateResponse(text);
        typingDiv.remove();

        const botMsgDiv = document.createElement('div');
        botMsgDiv.className = 'ai-msg ai-bot-msg';

        let productsHtml = '';
        if (response.products && response.products.length > 0) {
          productsHtml = `
            <div class="ai-products-deck">
              ${response.products.map(p => `
                <div class="ai-product-card">
                  <img src="${p.image}" alt="${p.name}" class="ai-prod-thumb">
                  <div class="ai-prod-details">
                    <span class="ai-prod-vendor">${p.vendorName || (p.vendor && p.vendor.name) || 'Independent Seller'}</span>
                    <h5 class="ai-prod-title"><a href="product-details.html?id=${p.id}">${p.name}</a></h5>
                    <div class="ai-prod-price-row">
                      <strong>₹${p.price.toLocaleString('en-IN')}</strong>
                      <button class="btn btn-primary btn-sm ai-add-cart-btn" onclick="window.addAIToCart('${p.id}');">
                        <i class="fa-solid fa-cart-plus"></i> Add
                      </button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          `;
        }

        botMsgDiv.innerHTML = `
          <div class="ai-msg-avatar"><i class="fa-solid fa-ghost"></i></div>
          <div class="ai-msg-bubble">
            <p>${formatMarkdown(response.text || response.reply)}</p>
            ${productsHtml}
          </div>
        `;

        chatStream.appendChild(botMsgDiv);

        // Update Suggestion Chips dynamically based on followUps
        if (response.followUps && response.followUps.length > 0) {
          const oldChips = document.getElementById('aiSuggestionChips');
          if (oldChips) oldChips.remove();

          const newChipsDiv = document.createElement('div');
          newChipsDiv.className = 'ai-chips-wrap';
          newChipsDiv.id = 'aiSuggestionChips';
          newChipsDiv.innerHTML = response.followUps.map(f => `<button class="ai-prompt-chip" data-prompt="${f}">💡 ${f}</button>`).join('');
          chatStream.appendChild(newChipsDiv);
          bindChipClicks();
        }

        chatStream.scrollTop = chatStream.scrollHeight;
      }, 350);
    }

    chatForm.addEventListener('submit', () => handleUserSubmit());
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function formatMarkdown(text) {
    if (!text) return '';
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code style="background:rgba(255,255,255,0.1);padding:1px 4px;border-radius:3px;font-size:0.85em;">$1</code>')
      .replace(/\n\n/g, '<br><br>')
      .replace(/\n/g, '<br>');
  }

  // Initialize once DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectAIWidget);
  } else {
    injectAIWidget();
  }
})();
