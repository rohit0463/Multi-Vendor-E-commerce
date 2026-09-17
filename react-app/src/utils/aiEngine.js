/**
 * Ghost Customer — Advanced Conversational AI Engine
 * Handles multi-dimensional intent detection, budget constraints,
 * feature extraction, vendor insights, platform policies, and personalized explanations.
 */

export function analyzeUserQuery(query, products = [], vendors = [], context = {}) {
  const text = (query || '').toLowerCase().trim();

  // -------------------------------------------------------------
  // 1. BUDGET & PRICE PARSING
  // -------------------------------------------------------------
  let minBudget = null;
  let maxBudget = null;

  // Range match: "between 1000 and 3000", "1000 to 3000", "2000-5000"
  const rangeMatch = text.match(/(?:between|from)?\s*(?:₹|rs\.?|inr)?\s*(\d+)\s*(?:and|to|-)\s*(?:₹|rs\.?|inr)?\s*(\d+)/i);
  if (rangeMatch) {
    minBudget = parseInt(rangeMatch[1], 10);
    maxBudget = parseInt(rangeMatch[2], 10);
    if (minBudget > maxBudget) [minBudget, maxBudget] = [maxBudget, minBudget];
  } else {
    // Upper bound match: "under 2000", "below 1500", "less than 3000", "< 4000", "max 5000"
    const maxMatch = text.match(/(?:under|below|less than|within|max|<|<=)\s*(?:₹|rs\.?|inr)?\s*(\d+)/i) ||
                     text.match(/(?:₹|rs\.?|inr)\s*(\d+)/i);
    if (maxMatch) {
      maxBudget = parseInt(maxMatch[1], 10);
    }

    // Lower bound match: "above 2000", "more than 3000", "> 5000"
    const minMatch = text.match(/(?:above|more than|over|greater than|>|>=)\s*(?:₹|rs\.?|inr)?\s*(\d+)/i);
    if (minMatch) {
      minBudget = parseInt(minMatch[1], 10);
    }
  }

  const wantsCheapest = text.includes('cheap') || text.includes('cheapest') || text.includes('affordable') || text.includes('budget friendly') || text.includes('lowest price');
  const wantsPremium = text.includes('expensive') || text.includes('premium') || text.includes('luxury') || text.includes('high end') || text.includes('flagship');

  // -------------------------------------------------------------
  // 2. PLATFORM POLICIES & INFORMATIONAL QUERIES
  // -------------------------------------------------------------

  // Shipping & Delivery
  if (text.includes('shipping') || text.includes('delivery') || text.includes('dispatch') || text.includes('courier') || text.includes('how long') || text.includes('track')) {
    return {
      reply: `🚀 **Ghost Express Logistics:**\n\n` +
             `• **Free Express Air Delivery:** Orders above ₹999 ship 100% free with priority 2-day delivery across India.\n` +
             `• **Standard Shipping:** ₹99 flat rate for orders under ₹999.\n` +
             `• **Dispatch Window:** Orders are packaged with eco-friendly protective materials and dispatched within 24 hours.\n` +
             `• **Live Tracking:** Instant SMS & WhatsApp tracking links are dispatched the moment your package is with the courier.`,
      products: [],
      followUps: ["How do returns work?", "What payment options exist?", "Show hoodies under ₹2000"]
    };
  }

  // Returns, Refunds & Cancellations
  if (text.includes('return') || text.includes('refund') || text.includes('exchange') || text.includes('cancel') || text.includes('money back') || text.includes('guarantee')) {
    return {
      reply: `🛡️ **GhostShield 30-Day Zero-Hassle Return Policy:**\n\n` +
             `• **30-Day Guarantee:** If you are not completely satisfied with your item's quality or fit, initiate a return within 30 days of delivery.\n` +
             `• **Free Doorstep Pickup:** Our courier partners will inspect and collect the package directly from your address.\n` +
             `• **Instant Refunds:** Once picked up, refunds are credited back to your original payment rail (UPI/Card) in 2 to 4 hours.`,
      products: [],
      followUps: ["What coupons are available?", "Are products verified?", "Explore bestsellers"]
    };
  }

  // Coupons & Promo Codes
  if (text.includes('coupon') || text.includes('discount') || text.includes('promo') || text.includes('code') || text.includes('offer') || text.includes('deal') || text.includes('voucher')) {
    return {
      reply: `🎉 **Active Marketplace Promotions:**\n\n` +
             `• **\`GHOST20\`**: Grants **20% OFF** sitewide with zero minimum cart value! Simply enter it in your Shopping Bag.\n` +
             `• **\`NEO50\`**: Unlocks **50% VIP Discount** on selected limited creator editions.\n` +
             `• **Free Shipping Auto-Apply:** Automatically activated on all bags totaling ₹1,000 or more.`,
      products: products.filter(p => p.discount && p.discount >= 25).slice(0, 3),
      followUps: ["Top products on sale", "Mechanical keyboards under 3500", "Studio ANC headphones"]
    };
  }

  // Payment Options
  if (text.includes('payment') || text.includes('pay') || text.includes('upi') || text.includes('card') || text.includes('cod') || text.includes('razorpay') || text.includes('gpay') || text.includes('phonepe')) {
    return {
      reply: `💳 **Multi-Rail Secure Payment Options:**\n\n` +
             `• **Instant UPI:** Scan live dynamic QR codes via Google Pay, PhonePe, Paytm, or BHIM.\n` +
             `• **Credit / Debit Cards:** Full 3D-Secure 256-bit AES encrypted bank authentication.\n` +
             `• **Razorpay Official Gateway:** Integrated sandbox supporting all major Indian banks, EMI, and NetBanking.\n` +
             `• **Cash on Delivery (COD):** Available for select physical shipments nationwide.`,
      products: [],
      followUps: ["Show community bestsellers", "Do you have mechanical keyboards?", "What is shipping policy?"]
    };
  }

  // Seller / Creator Hub
  if (text.includes('seller') || text.includes('merchant') || text.includes('vendor') || text.includes('become a seller') || text.includes('sell product')) {
    return {
      reply: `🏬 **Ghost Creator Hub (Merchant Portal):**\n\n` +
             `• **0% Platform Commission:** Independent studios keep 100% of their product margins during our launch phase.\n` +
             `• **Live Analytics:** Track gross revenue, order volume, and customer reviews in real-time.\n` +
             `• **Instant Catalog Publishing:** Upload product images, manage specs, and adjust inventory with 1 click in the **Seller Hub** (accessible from the top navigation bar).`,
      products: [],
      followUps: ["Show verified studios", "Top rated products", "TechNova creator store"]
    };
  }

  // -------------------------------------------------------------
  // 3. SPECIFIC VENDOR QUERIES
  // -------------------------------------------------------------
  const vendorMatch = vendors.find(v => text.includes(v.name.toLowerCase()) || text.includes(v.id.toLowerCase()));
  if (vendorMatch) {
    const vendorProds = products.filter(p => p.vendorId === vendorMatch.id);
    return {
      reply: `🏪 **${vendorMatch.name}** (${vendorMatch.category} Studio):\n\n` +
             `• **Location:** ${vendorMatch.location}\n` +
             `• **Reputation:** ★ ${vendorMatch.rating} (${vendorMatch.reviewsCount || 120} verified reviews) | ${vendorMatch.salesCount || '10,000+'} orders fulfilled.\n` +
             `• **Mission:** ${vendorMatch.bio}\n\n` +
             `Here are their flagship handcrafted releases currently in stock:`,
      products: vendorProds.slice(0, 4),
      followUps: [`More products from ${vendorMatch.name}`, "Show all vendors", "View shipping policy"]
    };
  }

  // -------------------------------------------------------------
  // 4. COMPARISON QUERIES
  // -------------------------------------------------------------
  if (text.includes('compare') || text.includes('difference between') || text.includes('versus') || text.includes(' vs ')) {
    if (text.includes('headphone') || text.includes('audio') || text.includes('keyboard')) {
      const pAudio = products.find(p => p.id === 'p1');
      const pKey = products.find(p => p.id === 'p2');
      return {
        reply: `⚖️ **TechNova Apex ANC Headphones vs. Quantum RGB Keyboard:**\n\n` +
               `• **Apex ANC Studio Pro (₹4,499):** Built for immersive audio, featuring 38dB Hybrid Active Noise Cancelling, 40-hour battery, and custom 40mm neodymium drivers.\n` +
               `• **Quantum RGB Keyboard (₹3,299):** Engineered for tactile typing with hot-swappable switches, sound-dampening silicone foam, and aircraft-grade aluminum casing.\n\n` +
               `Both are studio essentials by **TechNova Store** with 4.8★+ ratings.`,
        products: [pAudio, pKey].filter(Boolean),
        followUps: ["Add headphones to cart", "Add keyboard to cart", "Check promo discounts"]
      };
    }
  }

  // -------------------------------------------------------------
  // 5. SITUATIONAL / USE-CASE QUERIES
  // -------------------------------------------------------------
  let useCaseTitle = null;
  let useCaseExplanation = null;
  let useCaseFilter = null;

  if (text.includes('programmer') || text.includes('developer') || text.includes('coding') || text.includes('coder') || text.includes('software')) {
    useCaseTitle = "Curated Developer & Software Engineering Setup";
    useCaseExplanation = "As requested for programming and software engineering, here are tools optimized for ergonomic posture, deep focus, and mechanical feedback:";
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
  // 6. MULTI-ATTRIBUTE PRODUCT SCORING
  // -------------------------------------------------------------
  const queryTokens = text.split(/[\s,.-]+/).filter(w => w.length > 2);

  const scoredProducts = products.map(prod => {
    let score = 0;
    const pName = prod.name.toLowerCase();
    const pDesc = prod.description.toLowerCase();
    const pSpecs = (prod.specs || '').toLowerCase();
    const pCat = prod.category.toLowerCase();
    const vName = (prod.vendor?.name || '').toLowerCase();

    // Use-case filter match
    if (useCaseFilter && useCaseFilter(prod)) {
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

    // Feature matches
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
    if (maxBudget !== null && prod.price > maxBudget) {
      score -= 100; // Penalize products exceeding user budget
    }
    if (minBudget !== null && prod.price < minBudget) {
      score -= 50;
    }
    if (maxBudget !== null && prod.price <= maxBudget) {
      score += 30; // Reward exact budget adherence
    }

    // Quality weights
    if (prod.bestseller) score += 5;
    if (prod.rating >= 4.8) score += 5;

    return { product: prod, score };
  });

  // Filter candidates
  let results = scoredProducts
    .filter(item => item.score > 15)
    .sort((a, b) => b.score - a.score)
    .map(item => item.product);

  // If sorting requested
  if (wantsCheapest) {
    results.sort((a, b) => a.price - b.price);
  } else if (wantsPremium) {
    results.sort((a, b) => b.price - a.price);
  }

  // Handle zero results gracefully
  if (results.length === 0) {
    if (maxBudget !== null) {
      const affordable = products.filter(p => p.price <= maxBudget).slice(0, 3);
      if (affordable.length > 0) {
        return {
          reply: `I couldn't find an exact match for your specific query under **₹${maxBudget.toLocaleString('en-IN')}**, but here are the top verified products that **fit within your ₹${maxBudget.toLocaleString('en-IN')} budget**:`,
          products: affordable,
          followUps: ["Increase budget to ₹3000", "Show all electronics", "What discounts are available?"]
        };
      } else {
        const lowest = [...products].sort((a, b) => a.price - b.price).slice(0, 3);
        return {
          reply: `Our catalog items start at **₹${lowest[0].price.toLocaleString('en-IN')}** (e.g. *${lowest[0].name}*). Here are our most accessible artisan products:`,
          products: lowest,
          followUps: ["Show discounts with GHOST20", "Cheapest items in catalog", "Explore categories"]
        };
      }
    }

    // Generic fallback for conversational queries
    return {
      reply: `I searched our live creator catalog for **"${query}"**. Here are the highest-rated recommendations matching modern craftsmanship:`,
      products: products.filter(p => p.rating >= 4.8).slice(0, 3),
      followUps: ["Show ANC headphones", "Mechanical keyboards", "Hoodies under ₹2000"]
    };
  }

  // Pick top 3 to 4 matches
  const selected = results.slice(0, 4);

  // -------------------------------------------------------------
  // 7. DYNAMIC PERSONALIZED RESPONSE GENERATOR
  // -------------------------------------------------------------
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
      responseText += `• **${p.name}**: ₹${p.price.toLocaleString('en-IN')} (★ ${p.rating}${p.reviewsCount ? ` with ${p.reviewsCount} reviews` : ''})\n`;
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
    // Exact requirement explanation
    responseText = `✨ Based on your requirement for **"${query}"**, I selected these matches from our creator catalog:\n\n`;
    selected.forEach(p => {
      responseText += `• **${p.name}** (₹${p.price.toLocaleString('en-IN')}) — Crafted by **${p.vendor?.name || 'Artisan Studio'}**, rated **★ ${p.rating}**.\n`;
    });
  }

  // Dynamic follow-up suggestion generator
  const followUps = [];
  if (selected[0]?.category) {
    followUps.push(`More in ${selected[0].category}`);
  }
  if (!maxBudget) {
    followUps.push(`Filter under ₹${Math.round(selected[0].price * 1.2)}`);
  }
  followUps.push("How does shipping work?");

  return {
    reply: responseText,
    products: selected,
    followUps: followUps.slice(0, 3)
  };
}
