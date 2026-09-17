/**
 * Ghost Customer — The Modern Multi-Vendor Marketplace
 * Clean, Modular Frontend Engine & Abstracted API Service
 */

(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. Realistic Mock Data Seed (21 Products & 6 Vendors)
  // --------------------------------------------------------------------------
  const INITIAL_VENDORS = [
    {
      id: 'v1',
      name: 'TechNova Store',
      category: 'Electronics',
      rating: 4.9,
      reviewsCount: 1840,
      productsCount: 84,
      salesCount: '48,000+',
      location: 'Bangalore, India',
      bio: 'Innovating high-performance electronics, tactile mechanical keyboards, and precision studio audio gear crafted for creators.',
      banner: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1600&auto=format&fit=crop&q=80',
      logo: 'https://images.unsplash.com/photo-1534972195531-a756b1126f24?w=200&auto=format&fit=crop&q=80',
      verified: true,
      followers: 24500,
      joined: 'March 2023',
      email: 'support@technova.com',
      phone: '+91 80 4912 3456',
      tagline: 'Precision Electronics & Creator Hardware'
    },
    {
      id: 'v2',
      name: 'Aura Apparel',
      category: 'Fashion',
      rating: 4.7,
      reviewsCount: 1420,
      productsCount: 120,
      salesCount: '32,400+',
      location: 'Mumbai, India',
      bio: 'Contemporary streetwear and minimalist essentials tailored with organic heavyweight textiles and modern silhouettes.',
      banner: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&auto=format&fit=crop&q=80',
      logo: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&auto=format&fit=crop&q=80',
      verified: true,
      followers: 18900,
      joined: 'January 2024',
      email: 'hello@auraapparel.in',
      phone: '+91 22 2640 9811',
      tagline: 'Modern Textiles & Minimalist Everyday Wear'
    },
    {
      id: 'v3',
      name: 'Nordic Nest Living',
      category: 'Home & Living',
      rating: 4.9,
      reviewsCount: 960,
      productsCount: 65,
      salesCount: '19,200+',
      location: 'New Delhi, India',
      bio: 'Scandinavian minimalist furniture, handcrafted ceramic decor, and ambient lighting crafted for peaceful modern dwellings.',
      banner: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&auto=format&fit=crop&q=80',
      logo: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&auto=format&fit=crop&q=80',
      verified: true,
      followers: 14200,
      joined: 'June 2023',
      email: 'care@nordicnest.in',
      phone: '+91 11 4102 7789',
      tagline: 'Scandinavian Aesthetics & Sustainable Home Goods'
    },
    {
      id: 'v4',
      name: 'GlowLab Botanicals',
      category: 'Beauty',
      rating: 4.6,
      reviewsCount: 880,
      productsCount: 42,
      salesCount: '16,500+',
      location: 'Pune, India',
      bio: 'Clean, cruelty-free clinical skincare powered by cold-pressed adaptogens, hyaluronic acid, and botanical botanicals.',
      banner: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1600&auto=format&fit=crop&q=80',
      logo: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=200&auto=format&fit=crop&q=80',
      verified: true,
      followers: 11800,
      joined: 'September 2023',
      email: 'info@glowlab.co',
      phone: '+91 20 2567 4321',
      tagline: 'Adaptogenic Skincare & Conscious Beauty'
    },
    {
      id: 'v5',
      name: 'Apex Athletics',
      category: 'Sports',
      rating: 4.8,
      reviewsCount: 1100,
      productsCount: 58,
      salesCount: '27,000+',
      location: 'Hyderabad, India',
      bio: 'Professional athletic equipment, carbon-composite rackets, ergonomic training accessories, and high-performance active gear.',
      banner: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=1600&auto=format&fit=crop&q=80',
      logo: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=200&auto=format&fit=crop&q=80',
      verified: true,
      followers: 16400,
      joined: 'November 2023',
      email: 'team@apexathletics.in',
      phone: '+91 40 2311 8899',
      tagline: 'Elite Sporting Goods & Conditioning Gear'
    },
    {
      id: 'v6',
      name: 'Chronicle & Quill',
      category: 'Books',
      rating: 4.9,
      reviewsCount: 750,
      productsCount: 95,
      salesCount: '12,800+',
      location: 'Kolkata, India',
      bio: 'Archival leatherbound journals, brass writing pens, timeless classics, and hard-to-find computational science treatises.',
      banner: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=1600&auto=format&fit=crop&q=80',
      logo: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=200&auto=format&fit=crop&q=80',
      verified: true,
      followers: 9200,
      joined: 'February 2024',
      email: 'books@chroniclequill.com',
      phone: '+91 33 2289 1234',
      tagline: 'Curated Literature & Heritage Writing Tools'
    }
  ];

  const INITIAL_PRODUCTS = [
    {
      id: 'p1',
      name: 'TechNova Apex Wireless Studio Pro ANC',
      category: 'Electronics',
      price: 4499,
      originalPrice: 5999,
      discount: 25,
      rating: 4.9,
      reviewsCount: 284,
      vendorId: 'v1',
      vendorName: 'TechNova Store',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
      additionalImages: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&auto=format&fit=crop&q=80'
      ],
      description: 'Engineered with studio-grade hybrid active noise cancellation up to 38dB, custom-tuned 40mm neodymium dynamic drivers, and ultra low-latency Bluetooth 5.3.',
      specs: 'Bluetooth 5.3, 40h Battery Life, USB-C Fast Charge, 38dB Hybrid ANC',
      stock: 14,
      salesCount: 1420,
      featured: true,
      bestseller: true,
      newArrival: false
    },
    {
      id: 'p2',
      name: 'TechNova Quantum RGB Mechanical Keyboard',
      category: 'Electronics',
      price: 3299,
      originalPrice: 4299,
      discount: 23,
      rating: 4.8,
      reviewsCount: 198,
      vendorId: 'v1',
      vendorName: 'TechNova Store',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80',
      additionalImages: [
        'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&auto=format&fit=crop&q=80'
      ],
      description: 'Hot-swappable tactile pre-lubed switches, per-key dynamic RGB backlighting, sound-dampening silicone foam, and aircraft-grade aluminum top plate.',
      specs: 'Gateron Yellow Switches, Hot-swap PCB, PBT Double-shot Keycaps, 2.4GHz/BT/Type-C',
      stock: 8,
      salesCount: 890,
      featured: true,
      bestseller: true,
      newArrival: false
    },
    {
      id: 'p3',
      name: 'TechNova UltraView 27" 4K Creator Monitor',
      category: 'Electronics',
      price: 24999,
      originalPrice: 29999,
      discount: 17,
      rating: 4.7,
      reviewsCount: 86,
      vendorId: 'v1',
      vendorName: 'TechNova Store',
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80',
      additionalImages: [
        'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80'
      ],
      description: 'Stunning 4K IPS display calibrated to 99% DCI-P3 color accuracy. Features 65W USB-C Power Delivery and height-adjustable pivot stand.',
      specs: '3840x2160 UHD, 60Hz, HDR400, 65W USB-C PD, Delta E < 2',
      stock: 4,
      salesCount: 310,
      featured: false,
      bestseller: false,
      newArrival: true
    },
    {
      id: 'p4',
      name: 'TechNova StreamCast Pro Dynamic USB Microphone',
      category: 'Electronics',
      price: 5499,
      originalPrice: 6999,
      discount: 21,
      rating: 4.8,
      reviewsCount: 112,
      vendorId: 'v1',
      vendorName: 'TechNova Store',
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=80',
      additionalImages: [
        'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=80'
      ],
      description: 'Broadcast-quality dynamic capsule microphone with onboard DSP, headphone monitoring, and cardioid pickup pattern for podcasting and streaming.',
      specs: '24-bit/96kHz, Cardioid, XLR + USB-C Dual Output, Built-in Pop Filter',
      stock: 12,
      salesCount: 520,
      featured: true,
      bestseller: false,
      newArrival: true
    },
    {
      id: 'p5',
      name: 'Aura Heavyweight French Terry Hoodie',
      category: 'Fashion',
      price: 1899,
      originalPrice: 2599,
      discount: 27,
      rating: 4.8,
      reviewsCount: 340,
      vendorId: 'v2',
      vendorName: 'Aura Apparel',
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80',
      additionalImages: [
        'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=800&auto=format&fit=crop&q=80'
      ],
      description: 'Luxurious 450 GSM organic French terry cotton with relaxed dropped shoulders, double-stitched kangaroo pocket, and ribbed cuffs.',
      specs: '100% Organic Combed Cotton, 450 GSM, Preshrunk, Pre-washed Matte Finish',
      stock: 22,
      salesCount: 1890,
      featured: true,
      bestseller: true,
      newArrival: false
    },
    {
      id: 'p6',
      name: 'Aura Urban Cargo Utility Pants',
      category: 'Fashion',
      price: 2199,
      originalPrice: 2999,
      discount: 26,
      rating: 4.6,
      reviewsCount: 165,
      vendorId: 'v2',
      vendorName: 'Aura Apparel',
      image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80',
      additionalImages: [
        'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80'
      ],
      description: 'Engineered tactical cargo trousers featuring 6 functional utility pockets, adjustable ankle cinch cords, and durable ripstop stretch blend.',
      specs: 'Cotton-Elastane Ripstop Blend, Water-repellent Coating, YKK Zippers',
      stock: 18,
      salesCount: 760,
      featured: false,
      bestseller: false,
      newArrival: true
    },
    {
      id: 'p7',
      name: 'Aura Minimalist Leather Chelsea Boots',
      category: 'Fashion',
      price: 3799,
      originalPrice: 4999,
      discount: 24,
      rating: 4.9,
      reviewsCount: 94,
      vendorId: 'v2',
      vendorName: 'Aura Apparel',
      image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=800&auto=format&fit=crop&q=80',
      additionalImages: [
        'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=800&auto=format&fit=crop&q=80'
      ],
      description: 'Handcrafted full-grain leather boots with elastic side gussets, cushioned memory foam insole, and Goodyear-welted rubber lug sole.',
      specs: 'Full-grain Calf Leather, Goodyear Welted, Ortholite Insole, Anti-slip Outsole',
      stock: 9,
      salesCount: 410,
      featured: true,
      bestseller: true,
      newArrival: false
    },
    {
      id: 'p8',
      name: 'Nordic Ribbed Matte Ceramic Vase Set',
      category: 'Home & Living',
      price: 1299,
      originalPrice: 1799,
      discount: 28,
      rating: 4.9,
      reviewsCount: 142,
      vendorId: 'v3',
      vendorName: 'Nordic Nest Living',
      image: 'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?w=800&auto=format&fit=crop&q=80',
      additionalImages: [
        'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?w=800&auto=format&fit=crop&q=80'
      ],
      description: 'Set of 2 handcrafted ceramic stoneware vases featuring Scandinavian ribbed textures and non-reflective matte earth tones.',
      specs: 'High-fire Stoneware, Set of 2 (Height 22cm & 16cm), Waterproof Interior Glaze',
      stock: 16,
      salesCount: 880,
      featured: true,
      bestseller: true,
      newArrival: false
    },
    {
      id: 'p9',
      name: 'Nordic Ergonomic Solid Walnut Laptop Stand',
      category: 'Home & Living',
      price: 2499,
      originalPrice: 3299,
      discount: 24,
      rating: 4.8,
      reviewsCount: 89,
      vendorId: 'v3',
      vendorName: 'Nordic Nest Living',
      image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80',
      additionalImages: [
        'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80'
      ],
      description: 'CNC-sculpted solid American walnut laptop riser angled at 15 degrees for spine-friendly ergonomics and maximum heat ventilation.',
      specs: 'FSC-Certified American Walnut, Non-slip Wool Felt Padding, Fits 13-16" Laptops',
      stock: 7,
      salesCount: 540,
      featured: false,
      bestseller: false,
      newArrival: true
    },
    {
      id: 'p10',
      name: 'Nordic Ambient Sunset Projection Lamp',
      category: 'Home & Living',
      price: 1199,
      originalPrice: 1599,
      discount: 25,
      rating: 4.7,
      reviewsCount: 210,
      vendorId: 'v3',
      vendorName: 'Nordic Nest Living',
      image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&auto=format&fit=crop&q=80',
      additionalImages: [
        'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&auto=format&fit=crop&q=80'
      ],
      description: '360-degree rotating optical glass crystal lamp projecting atmospheric golden hour hues across walls and ceilings. USB powered.',
      specs: '10W COB LED, Optical Glass Lens, 360-degree Aluminum Gimbal, 1.5m USB Cable',
      stock: 20,
      salesCount: 1120,
      featured: false,
      bestseller: true,
      newArrival: false
    },
    {
      id: 'p11',
      name: 'GlowLab Multi-Molecular Hyaluronic Serum',
      category: 'Beauty',
      price: 899,
      originalPrice: 1299,
      discount: 31,
      rating: 4.8,
      reviewsCount: 310,
      vendorId: 'v4',
      vendorName: 'GlowLab Botanicals',
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=80',
      additionalImages: [
        'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=80'
      ],
      description: 'Ultra-pure 2% multi-depth hyaluronic acid paired with Provitamin B5 to replenish cellular moisture barrier and plump fine lines.',
      specs: '30ml Glass Dropper, Paraben-Free, Fragrance-Free, 100% Vegan & Cruelty-Free',
      stock: 35,
      salesCount: 2200,
      featured: true,
      bestseller: true,
      newArrival: false
    },
    {
      id: 'p12',
      name: 'GlowLab Botanical Vitamin C Radiance Oil',
      category: 'Beauty',
      price: 1149,
      originalPrice: 1599,
      discount: 28,
      rating: 4.7,
      reviewsCount: 185,
      vendorId: 'v4',
      vendorName: 'GlowLab Botanicals',
      image: 'https://images.unsplash.com/photo-1608248597359-598971f114ea?w=800&auto=format&fit=crop&q=80',
      additionalImages: [
        'https://images.unsplash.com/photo-1608248597359-598971f114ea?w=800&auto=format&fit=crop&q=80'
      ],
      description: '15% stabilized Vitamin C complex enriched with cold-pressed rosehip seed oil and squalane for luminous, radiant morning skin.',
      specs: '30ml UV-Protected Amber Bottle, THD Ascorbate, Organic Rosehip Oil',
      stock: 18,
      salesCount: 940,
      featured: false,
      bestseller: false,
      newArrival: true
    },
    {
      id: 'p13',
      name: 'Apex Pro Carbon Fiber Badminton Racket',
      category: 'Sports',
      price: 3499,
      originalPrice: 4699,
      discount: 25,
      rating: 4.9,
      reviewsCount: 140,
      vendorId: 'v5',
      vendorName: 'Apex Athletics',
      image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&auto=format&fit=crop&q=80',
      additionalImages: [
        'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&auto=format&fit=crop&q=80'
      ],
      description: 'Toray High Modulus 40T carbon graphite frame weighing just 82g (4U) with isometric head shape for explosive smashes and pinpoint control.',
      specs: '4U (80-84g), G5 Grip, 30 lbs Max Tension, Isometric Head, Full Cover Included',
      stock: 11,
      salesCount: 680,
      featured: true,
      bestseller: true,
      newArrival: false
    },
    {
      id: 'p14',
      name: 'Apex High-Density Textured Yoga Mat',
      category: 'Sports',
      price: 1499,
      originalPrice: 1999,
      discount: 25,
      rating: 4.8,
      reviewsCount: 220,
      vendorId: 'v5',
      vendorName: 'Apex Athletics',
      image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&auto=format&fit=crop&q=80',
      additionalImages: [
        'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&auto=format&fit=crop&q=80'
      ],
      description: 'Eco-friendly biodegradable TPE workout mat with alignment grid lines, 6mm joint cushion, and sweat-resistant non-slip texture.',
      specs: '183cm x 61cm, 6mm Thickness, Dual-side Grip, Free Carry Strap Included',
      stock: 24,
      salesCount: 1350,
      featured: false,
      bestseller: false,
      newArrival: true
    },
    {
      id: 'p15',
      name: 'Apex Smart Water Bottle with Temperature LED',
      category: 'Sports',
      price: 1299,
      originalPrice: 1799,
      discount: 28,
      rating: 4.6,
      reviewsCount: 175,
      vendorId: 'v5',
      vendorName: 'Apex Athletics',
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&auto=format&fit=crop&q=80',
      additionalImages: [
        'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&auto=format&fit=crop&q=80'
      ],
      description: 'Vacuum insulated double-wall stainless steel bottle with capacitive touch LED temperature display and 24h cold / 12h hot retention.',
      specs: '500ml Capacity, 304 Food-grade Steel, IPX7 Waterproof Lid, No Charging Needed',
      stock: 19,
      salesCount: 890,
      featured: false,
      bestseller: true,
      newArrival: false
    },
    {
      id: 'p16',
      name: 'Chronicle Leather-Bound Dotted Journal Set',
      category: 'Books',
      price: 849,
      originalPrice: 1199,
      discount: 29,
      rating: 4.9,
      reviewsCount: 310,
      vendorId: 'v6',
      vendorName: 'Chronicle & Quill',
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80',
      additionalImages: [
        'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80'
      ],
      description: 'Supple vegan leather journal filled with 160 GSM bleedproof bamboo paper, expandable back pocket, dual ribbon bookmarks, and solid brass pen.',
      specs: 'A5 Size (14.8 x 21cm), 160 GSM Bleed-resistant Paper, 192 Numbered Pages',
      stock: 28,
      salesCount: 2100,
      featured: true,
      bestseller: true,
      newArrival: false
    },
    {
      id: 'p17',
      name: 'Designing Data-Intensive Applications Hardcover',
      category: 'Books',
      price: 1699,
      originalPrice: 2299,
      discount: 26,
      rating: 5.0,
      reviewsCount: 480,
      vendorId: 'v6',
      vendorName: 'Chronicle & Quill',
      image: 'https://images.unsplash.com/photo-1532012164546-f432f2e3edd7?w=800&auto=format&fit=crop&q=80',
      additionalImages: [
        'https://images.unsplash.com/photo-1532012164546-f432f2e3edd7?w=800&auto=format&fit=crop&q=80'
      ],
      description: 'The definitive architectural guide by Martin Kleppmann navigating distributed systems, databases, streams, and scalable batch pipelines.',
      specs: 'Hardcover Collector Edition, 616 Pages, English, O\'Reilly Publishing',
      stock: 15,
      salesCount: 1640,
      featured: false,
      bestseller: true,
      newArrival: false
    },
    {
      id: 'p18',
      name: 'UrbanRoast Artisanal Arabica Whole Beans (250g)',
      category: 'Grocery',
      price: 599,
      originalPrice: 799,
      discount: 25,
      rating: 4.8,
      reviewsCount: 230,
      vendorId: 'v3',
      vendorName: 'Nordic Nest Living',
      image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&auto=format&fit=crop&q=80',
      additionalImages: [
        'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&auto=format&fit=crop&q=80'
      ],
      description: 'Single-origin specialty shade-grown Arabica harvested from high-elevation Chikmagalur estates. Notes of dark cacao and caramelized hazelnut.',
      specs: '250g Whole Beans, Medium-Dark Roast, Altitude 1400m, Roasted Weekly',
      stock: 30,
      salesCount: 1450,
      featured: true,
      bestseller: false,
      newArrival: true
    },
    {
      id: 'p19',
      name: 'Himalayan Forest Raw Organic Honey (500g)',
      category: 'Grocery',
      price: 699,
      originalPrice: 899,
      discount: 22,
      rating: 4.9,
      reviewsCount: 160,
      vendorId: 'v4',
      vendorName: 'GlowLab Botanicals',
      image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800&auto=format&fit=crop&q=80',
      additionalImages: [
        'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800&auto=format&fit=crop&q=80'
      ],
      description: 'Unheated, unfiltered wild multi-flora raw honey ethically harvested from Himalayan pine forests. Naturally rich in pollens and live enzymes.',
      specs: '500g Hexagonal Glass Jar, Zero Added Sugar, NMR Tested 100% Pure',
      stock: 22,
      salesCount: 890,
      featured: false,
      bestseller: false,
      newArrival: true
    },
    {
      id: 'p20',
      name: 'TechNova Voyager Water-Resistant Laptop Backpack',
      category: 'Accessories',
      price: 2899,
      originalPrice: 3899,
      discount: 26,
      rating: 4.8,
      reviewsCount: 175,
      vendorId: 'v1',
      vendorName: 'TechNova Store',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80',
      additionalImages: [
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80'
      ],
      description: 'Aerodynamic travel pack featuring 900D waterproof ballistic nylon, hidden anti-theft RFID pocket, luggage pass-through strap, and padded 16" laptop cradle.',
      specs: '24L Capacity, Ballistic Nylon 900D, YKK Weatherproof Zippers, USB Charge Port',
      stock: 10,
      salesCount: 920,
      featured: true,
      bestseller: true,
      newArrival: false
    },
    {
      id: 'p21',
      name: 'Aura Polarized Titanium Aviator Sunglasses',
      category: 'Accessories',
      price: 1799,
      originalPrice: 2499,
      discount: 28,
      rating: 4.7,
      reviewsCount: 145,
      vendorId: 'v2',
      vendorName: 'Aura Apparel',
      image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80',
      additionalImages: [
        'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80'
      ],
      description: 'Ultralight aerospace-grade titanium frame with Category 3 polarized UV400 lenses and anti-glare scratch-resistant hydrophobic coating.',
      specs: 'Titanium Frame (19g), UV400 Polarized TAC Lens, Leather Hard Case Included',
      stock: 14,
      salesCount: 710,
      featured: false,
      bestseller: false,
      newArrival: true
    }
  ];

  const INITIAL_ORDERS = [
    {
      id: 'GC-89412',
      customer: 'Rohit Yadav',
      email: 'rohit@example.com',
      phone: '+91 98765 43210',
      address: 'Flat 402, Skyline Residency, Bangalore, 560001',
      items: [
        { id: 'p1', name: 'TechNova Apex Wireless Studio Pro ANC', qty: 1, price: 4499 },
        { id: 'p20', name: 'TechNova Voyager Laptop Backpack', qty: 1, price: 2899 }
      ],
      total: 7398,
      date: 'Today, 11:30 AM',
      paymentMethod: 'UPI / Verified',
      paymentStatus: 'Paid',
      status: 'Pending'
    },
    {
      id: 'GC-89390',
      customer: 'Priya Sharma',
      email: 'priya.s@gmail.com',
      phone: '+91 98112 34567',
      address: '34, Greenwood Villas, Indiranagar, Bangalore, 560038',
      items: [
        { id: 'p2', name: 'TechNova Quantum RGB Mechanical Keyboard', qty: 1, price: 3299 }
      ],
      total: 3299,
      date: 'Yesterday, 04:15 PM',
      paymentMethod: 'Credit Card',
      paymentStatus: 'Paid',
      status: 'Confirmed'
    },
    {
      id: 'GC-89355',
      customer: 'Arjun Mehta',
      email: 'arjun.m@outlook.com',
      phone: '+91 97234 56789',
      address: 'Plot 12, Jubilee Hills, Hyderabad, 500033',
      items: [
        { id: 'p4', name: 'TechNova StreamCast Pro Dynamic USB Microphone', qty: 1, price: 5499 }
      ],
      total: 5499,
      date: '15 Sep 2026',
      paymentMethod: 'NetBanking',
      paymentStatus: 'Paid',
      status: 'Shipped'
    },
    {
      id: 'GC-89312',
      customer: 'Ananya Roy',
      email: 'ananya.roy@gmail.com',
      phone: '+91 99001 23456',
      address: '5B, Park Circus, Kolkata, 700017',
      items: [
        { id: 'p1', name: 'TechNova Apex Wireless Studio Pro ANC', qty: 2, price: 4499 }
      ],
      total: 8998,
      date: '14 Sep 2026',
      paymentMethod: 'Credit Card',
      paymentStatus: 'Paid',
      status: 'Delivered'
    }
  ];

  // --------------------------------------------------------------------------
  // 2. Storage & Service Layer (Decoupled ApiService ready for Spring Boot)
  // --------------------------------------------------------------------------
  const Storage = {
    get: (key, fallback) => {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : fallback;
      } catch (e) {
        return fallback;
      }
    },
    set: (key, val) => {
      try {
        localStorage.setItem(key, JSON.stringify(val));
      } catch (e) {
        console.error('Storage quota error', e);
      }
    }
  };

  // Seed storage initially if empty
  if (!Storage.get('gc_products')) Storage.set('gc_products', INITIAL_PRODUCTS);
  if (!Storage.get('gc_vendors')) Storage.set('gc_vendors', INITIAL_VENDORS);
  if (!Storage.get('gc_orders')) Storage.set('gc_orders', INITIAL_ORDERS);
  if (!Storage.get('gc_cart')) Storage.set('gc_cart', []);
  if (!Storage.get('gc_wishlist')) Storage.set('gc_wishlist', []);
  if (!Storage.get('gc_user')) {
    Storage.set('gc_user', {
      isLoggedIn: true,
      name: 'Rohit Yadav',
      email: 'rohit@example.com',
      role: 'seller', // default to seller for seamless portfolio evaluation
      storeId: 'v1'
    });
  }

  // API Service Layer (All returns are standard Promises, making backend migration seamless)
  const ApiService = {
    async getProducts(filterCriteria = {}) {
      let list = Storage.get('gc_products', INITIAL_PRODUCTS);

      if (filterCriteria.category && filterCriteria.category !== 'all') {
        list = list.filter(p => p.category.toLowerCase() === filterCriteria.category.toLowerCase());
      }
      if (filterCriteria.vendorId) {
        list = list.filter(p => p.vendorId === filterCriteria.vendorId);
      }
      if (filterCriteria.search) {
        const q = filterCriteria.search.toLowerCase();
        list = list.filter(p =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.vendorName.toLowerCase().includes(q) ||
          (p.description && p.description.toLowerCase().includes(q))
        );
      }
      if (filterCriteria.maxPrice) {
        list = list.filter(p => p.price <= filterCriteria.maxPrice);
      }
      if (filterCriteria.minRating) {
        list = list.filter(p => p.rating >= filterCriteria.minRating);
      }
      if (filterCriteria.minDiscount) {
        list = list.filter(p => p.discount >= filterCriteria.minDiscount);
      }
      if (filterCriteria.wishlistOnly) {
        const wishlist = Storage.get('gc_wishlist', []);
        list = list.filter(p => wishlist.includes(p.id));
      }
      if (filterCriteria.featuredOnly) {
        list = list.filter(p => p.featured);
      }

      // Sort
      if (filterCriteria.sortBy) {
        switch (filterCriteria.sortBy) {
          case 'price-low':
            list.sort((a, b) => a.price - b.price);
            break;
          case 'price-high':
            list.sort((a, b) => b.price - a.price);
            break;
          case 'rating':
            list.sort((a, b) => b.rating - a.rating);
            break;
          case 'newest':
            list.sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0));
            break;
          case 'popularity':
          default:
            list.sort((a, b) => (b.salesCount || 0) - (a.salesCount || 0));
            break;
        }
      }

      return list;
    },

    async getProductById(id) {
      const list = Storage.get('gc_products', INITIAL_PRODUCTS);
      return list.find(p => p.id === id) || list[0];
    },

    async getVendors(filterCategory = 'all') {
      let list = Storage.get('gc_vendors', INITIAL_VENDORS);
      if (filterCategory && filterCategory !== 'all') {
        list = list.filter(v => v.category.toLowerCase() === filterCategory.toLowerCase());
      }
      return list;
    },

    async getVendorById(id) {
      const list = Storage.get('gc_vendors', INITIAL_VENDORS);
      return list.find(v => v.id === id) || list[0];
    },

    async createProduct(productData) {
      const list = Storage.get('gc_products', INITIAL_PRODUCTS);
      const newProd = {
        id: 'p_' + Date.now(),
        rating: 5.0,
        reviewsCount: 1,
        salesCount: 0,
        featured: false,
        bestseller: false,
        newArrival: true,
        vendorId: 'v1',
        vendorName: 'TechNova Store',
        additionalImages: [productData.image],
        ...productData
      };
      list.unshift(newProd);
      Storage.set('gc_products', list);
      return newProd;
    },

    async updateProduct(id, productData) {
      const list = Storage.get('gc_products', INITIAL_PRODUCTS);
      const idx = list.findIndex(p => p.id === id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...productData };
        Storage.set('gc_products', list);
        return list[idx];
      }
      return null;
    },

    async deleteProduct(id) {
      let list = Storage.get('gc_products', INITIAL_PRODUCTS);
      list = list.filter(p => p.id !== id);
      Storage.set('gc_products', list);
      return true;
    },

    async getOrders() {
      return Storage.get('gc_orders', INITIAL_ORDERS);
    },

    async updateOrderStatus(orderId, newStatus) {
      const orders = Storage.get('gc_orders', INITIAL_ORDERS);
      const order = orders.find(o => o.id === orderId);
      if (order) {
        order.status = newStatus;
        Storage.set('gc_orders', orders);
        return order;
      }
      return null;
    },

    async placeOrder(orderData) {
      const orders = Storage.get('gc_orders', INITIAL_ORDERS);
      const newOrder = {
        id: 'GC-' + Math.floor(10000 + Math.random() * 90000),
        date: 'Just Now',
        status: 'Pending',
        paymentStatus: orderData.paymentMethod === 'cod' ? 'Pending (COD)' : 'Paid',
        ...orderData
      };
      orders.unshift(newOrder);
      Storage.set('gc_orders', orders);
      Storage.set('gc_cart', []); // empty cart
      return newOrder;
    }
  };

  // --------------------------------------------------------------------------
  // 3. UI Helpers & Toast Notification System
  // --------------------------------------------------------------------------
  function formatCurrency(amount) {
    return '₹' + Number(amount).toLocaleString('en-IN');
  }

  function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast-item ${type}`;

    let icon = 'fa-solid fa-circle-check';
    if (type === 'error') icon = 'fa-solid fa-circle-exclamation';
    if (type === 'info') icon = 'fa-solid fa-circle-info';

    toast.innerHTML = `
      <i class="${icon}"></i>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  // --------------------------------------------------------------------------
  // 4. Cart & Wishlist Operations
  // --------------------------------------------------------------------------
  function updateNavBadges() {
    const cart = Storage.get('gc_cart', []);
    const wishlist = Storage.get('gc_wishlist', []);

    const cartCount = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);
    const wishlistCount = wishlist.length;

    document.querySelectorAll('.cart-count').forEach(el => el.textContent = cartCount);
    document.querySelectorAll('.wishlist-count').forEach(el => el.textContent = wishlistCount);
  }

  async function addToCart(productId, quantity = 1) {
    const product = await ApiService.getProductById(productId);
    if (!product) return;

    const cart = Storage.get('gc_cart', []);
    const existingIndex = cart.findIndex(item => item.id === productId);

    if (existingIndex > -1) {
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        vendorName: product.vendorName,
        vendorId: product.vendorId,
        quantity: quantity
      });
    }

    Storage.set('gc_cart', cart);
    updateNavBadges();
    showToast(`Added "${product.name.slice(0, 24)}..." to cart!`, 'success');
  }

  function toggleWishlist(productId) {
    const wishlist = Storage.get('gc_wishlist', []);
    const index = wishlist.indexOf(productId);

    if (index > -1) {
      wishlist.splice(index, 1);
      Storage.set('gc_wishlist', wishlist);
      updateNavBadges();
      showToast('Removed item from Wishlist.', 'info');
      return false;
    } else {
      wishlist.push(productId);
      Storage.set('gc_wishlist', wishlist);
      updateNavBadges();
      showToast('Saved item to Wishlist!', 'success');
      return true;
    }
  }

  // --------------------------------------------------------------------------
  // 5. Component Renderers: Product & Vendor Cards
  // --------------------------------------------------------------------------
  function renderProductCard(p) {
    const wishlist = Storage.get('gc_wishlist', []);
    const isWishlisted = wishlist.includes(p.id);

    return `
      <article class="product-card" data-id="${p.id}">
        <div class="product-thumb-wrap">
          <img src="${p.image}" alt="${p.name}" class="product-card-img" loading="lazy">
          ${p.discount ? `<span class="discount-badge-pill">-${p.discount}%</span>` : ''}
          <button class="product-wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="window.ghostApp.handleWishlistToggle('${p.id}', this);" title="Save to Wishlist" aria-label="Save to Wishlist">
            <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
        </div>
        <div class="product-card-body">
          <a href="vendor-store.html?vendor=${p.vendorId}" class="product-vendor-link">
            <i class="fa-solid fa-shield-check"></i> ${p.vendorName}
          </a>
          <h3 class="product-card-title">
            <a href="product-details.html?id=${p.id}">${p.name}</a>
          </h3>
          <div class="product-rating-line">
            <span class="rating-stars"><i class="fa-solid fa-star"></i> ${p.rating}</span>
            <span class="rating-count">(${p.reviewsCount})</span>
            <span class="meta-divider">•</span>
            <span class="stock-mini text-muted">${p.stock > 0 ? (p.stock < 6 ? `Only ${p.stock} left` : 'In Stock') : 'Sold Out'}</span>
          </div>
          <div class="product-card-footer">
            <div class="price-stack">
              <span class="price-current">${formatCurrency(p.price)}</span>
              ${p.originalPrice ? `<span class="price-original">${formatCurrency(p.originalPrice)}</span>` : ''}
            </div>
            <button class="btn-card-add" onclick="window.ghostApp.addToCart('${p.id}', 1);" title="Add to Cart" aria-label="Add to Cart">
              <i class="fa-solid fa-cart-plus"></i>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderVendorCard(v) {
    return `
      <article class="vendor-card" data-vendor-id="${v.id}">
        <div class="vendor-card-banner">
          <img src="${v.banner}" alt="${v.name} Cover" class="vendor-banner-img" loading="lazy">
        </div>
        <div class="vendor-card-body">
          <div class="vendor-logo-wrapper">
            <img src="${v.logo}" alt="${v.name} Logo" class="vendor-logo-img">
          </div>
          <div class="vendor-card-top">
            <h3 class="vendor-name">
              ${v.name}
              ${v.verified ? `<i class="fa-solid fa-circle-check verified-icon" title="Verified Store"></i>` : ''}
            </h3>
            <span class="vendor-rating-chip"><i class="fa-solid fa-star"></i> ${v.rating}</span>
          </div>
          <p class="vendor-bio">${v.bio}</p>
          <div class="vendor-stats-row">
            <div class="vendor-stat-item">
              <strong>${v.productsCount}</strong>
              <span>Products</span>
            </div>
            <div class="vendor-stat-item">
              <strong>${v.salesCount}</strong>
              <span>Orders</span>
            </div>
            <div class="vendor-stat-item">
              <strong>${v.location.split(',')[0]}</strong>
              <span>Location</span>
            </div>
          </div>
          <div class="vendor-card-action">
            <a href="vendor-store.html?vendor=${v.id}" class="btn btn-outline btn-block">
              Visit Store <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  // --------------------------------------------------------------------------
  // 6. Navigation, Search & Mobile Menu Drawer
  // --------------------------------------------------------------------------
  function setupNavigation() {
    updateNavBadges();

    // Mobile Menu Drawer
    const mobileToggle = document.getElementById('mobileMenuToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const drawerClose = document.getElementById('drawerClose');

    if (mobileToggle && mobileDrawer) {
      const toggleMenu = (open) => {
        mobileDrawer.classList.toggle('active', open);
        if (mobileOverlay) mobileOverlay.classList.toggle('active', open);
      };

      mobileToggle.addEventListener('click', () => toggleMenu(true));
      if (drawerClose) drawerClose.addEventListener('click', () => toggleMenu(false));
      if (mobileOverlay) mobileOverlay.addEventListener('click', () => toggleMenu(false));
    }

    // Search bar auto-suggest
    const searchInput = document.getElementById('globalSearchInput');
    const searchDropdown = document.getElementById('searchSuggestions');

    if (searchInput && searchDropdown) {
      searchInput.addEventListener('input', async (e) => {
        const query = e.target.value.trim().toLowerCase();
        if (query.length < 2) {
          searchDropdown.classList.add('hidden');
          searchDropdown.innerHTML = '';
          return;
        }

        const products = await ApiService.getProducts({ search: query });
        if (products.length === 0) {
          searchDropdown.innerHTML = `<div class="search-suggestion-item"><span>No products found for "${query}"</span></div>`;
        } else {
          searchDropdown.innerHTML = products.slice(0, 5).map(p => `
            <a href="product-details.html?id=${p.id}" class="search-suggestion-item">
              <img src="${p.image}" alt="${p.name}" class="search-sugg-thumb">
              <div class="search-sugg-info">
                <strong>${p.name}</strong>
                <span>${p.category} • ${formatCurrency(p.price)}</span>
              </div>
            </a>
          `).join('');
        }
        searchDropdown.classList.remove('hidden');
      });

      document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchDropdown.contains(e.target)) {
          searchDropdown.classList.add('hidden');
        }
      });
    }

    // Auth nav profile state
    const authNavContainer = document.getElementById('authNavContainer');
    const currentUser = Storage.get('gc_user');
    if (authNavContainer && currentUser && currentUser.isLoggedIn) {
      authNavContainer.innerHTML = `
        <a href="${currentUser.role === 'seller' ? 'seller-dashboard.html' : 'products.html'}" class="btn btn-outline btn-sm" title="My Account">
          <i class="fa-solid fa-user-circle"></i>
          <span>${currentUser.name.split(' ')[0]}</span>
        </a>
      `;
    }
  }

  // --------------------------------------------------------------------------
  // 7. Page: Homepage (index.html)
  // --------------------------------------------------------------------------
  async function initHomepage() {
    const featuredContainer = document.getElementById('homepageFeaturedProducts');
    if (featuredContainer) {
      const featured = await ApiService.getProducts({ featuredOnly: true });
      featuredContainer.innerHTML = featured.slice(0, 8).map(renderProductCard).join('');
    }

    const vendorsContainer = document.getElementById('homepagePopularVendors');
    if (vendorsContainer) {
      const vendors = await ApiService.getVendors('all');
      vendorsContainer.innerHTML = vendors.slice(0, 3).map(renderVendorCard).join('');
    }
  }

  // --------------------------------------------------------------------------
  // 8. Page: Marketplace Products Catalog (products.html)
  // --------------------------------------------------------------------------
  async function initProductsPage() {
    const grid = document.getElementById('catalogProductsGrid');
    if (!grid) return;

    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    const searchParam = urlParams.get('search');
    const wishlistParam = urlParams.get('wishlist') === 'true';

    // Elements
    const searchInput = document.getElementById('filterSearchInput');
    const priceSlider = document.getElementById('priceRangeSlider');
    const priceDisplay = document.getElementById('priceRangeDisplay');
    const sortSelect = document.getElementById('catalogSortSelect');
    const chipsContainer = document.getElementById('activeFilterChips');
    const resetBtn = document.getElementById('resetFiltersBtn');
    const countBadge = document.getElementById('visibleProductsCount');
    const emptyState = document.getElementById('noProductsFoundState');
    const mobileFilterBtn = document.getElementById('mobileFilterToggle');
    const sidebar = document.getElementById('filterSidebar');
    const closeFilterBtn = document.getElementById('closeFilterBtn');

    // Mobile sidebar toggle
    if (mobileFilterBtn && sidebar) {
      mobileFilterBtn.addEventListener('click', () => sidebar.classList.add('active'));
      if (closeFilterBtn) closeFilterBtn.addEventListener('click', () => sidebar.classList.remove('active'));
    }

    // Populate category checkboxes dynamically with counts
    const categoryContainer = document.getElementById('categoryFilterList');
    const allProducts = await ApiService.getProducts();
    const categories = ['Electronics', 'Fashion', 'Home & Living', 'Beauty', 'Sports', 'Books', 'Grocery', 'Accessories'];

    if (categoryContainer) {
      categoryContainer.innerHTML = categories.map(cat => {
        const count = allProducts.filter(p => p.category === cat).length;
        const checked = categoryParam && categoryParam.toLowerCase() === cat.toLowerCase() ? 'checked' : '';
        return `
          <label class="custom-checkbox">
            <input type="checkbox" name="categoryFilter" value="${cat}" ${checked}>
            <span class="checkmark"></span>
            <span class="label-text">${cat} (${count})</span>
          </label>
        `;
      }).join('');
    }

    // Populate vendor checkboxes
    const vendorContainer = document.getElementById('vendorFilterList');
    const vendors = await ApiService.getVendors();
    if (vendorContainer) {
      vendorContainer.innerHTML = vendors.map(v => `
        <label class="custom-checkbox">
          <input type="checkbox" name="vendorFilter" value="${v.id}">
          <span class="checkmark"></span>
          <span class="label-text">${v.name}</span>
        </label>
      `).join('');
    }

    // Initial values
    if (searchParam && searchInput) searchInput.value = searchParam;

    async function applyFilters() {
      const searchVal = searchInput ? searchInput.value.trim() : '';
      const maxPrice = priceSlider ? Number(priceSlider.value) : 30000;
      const sortBy = sortSelect ? sortSelect.value : 'popularity';

      // Selected categories
      const selectedCats = Array.from(document.querySelectorAll('input[name="categoryFilter"]:checked')).map(el => el.value);

      // Selected vendors
      const selectedVendors = Array.from(document.querySelectorAll('input[name="vendorFilter"]:checked')).map(el => el.value);

      // Rating
      const ratingRadio = document.querySelector('input[name="ratingFilter"]:checked');
      const minRating = ratingRadio && ratingRadio.value !== 'all' ? parseFloat(ratingRadio.value) : 0;

      // Discount
      const discountRadio = document.querySelector('input[name="discountFilter"]:checked');
      const minDiscount = discountRadio ? parseInt(discountRadio.value) : 0;

      let filtered = await ApiService.getProducts({
        search: searchVal,
        maxPrice: maxPrice,
        minRating: minRating,
        minDiscount: minDiscount,
        sortBy: sortBy,
        wishlistOnly: wishlistParam
      });

      if (selectedCats.length > 0) {
        filtered = filtered.filter(p => selectedCats.includes(p.category));
      }
      if (selectedVendors.length > 0) {
        filtered = filtered.filter(p => selectedVendors.includes(p.vendorId));
      }

      // Update UI
      if (countBadge) countBadge.textContent = filtered.length;

      if (filtered.length === 0) {
        grid.innerHTML = '';
        if (emptyState) emptyState.classList.remove('hidden');
      } else {
        if (emptyState) emptyState.classList.add('hidden');
        grid.innerHTML = filtered.map(renderProductCard).join('');
      }

      // Render active chips
      if (chipsContainer) {
        let chips = [];
        if (searchVal) chips.push(`Keyword: "${searchVal}"`);
        selectedCats.forEach(c => chips.push(c));
        if (maxPrice < 30000) chips.push(`Under ₹${maxPrice}`);
        if (minRating > 0) chips.push(`${minRating}★ & above`);
        if (minDiscount > 0) chips.push(`${minDiscount}%+ off`);

        chipsContainer.innerHTML = chips.map(c => `
          <span class="filter-chip">
            ${c}
          </span>
        `).join('');
      }
    }

    // Attach listeners
    if (searchInput) searchInput.addEventListener('input', applyFilters);
    if (priceSlider && priceDisplay) {
      priceSlider.addEventListener('input', (e) => {
        priceDisplay.textContent = `Up to ${formatCurrency(e.target.value)}`;
        applyFilters();
      });
    }
    if (sortSelect) sortSelect.addEventListener('change', applyFilters);

    document.querySelectorAll('input[name="categoryFilter"], input[name="vendorFilter"], input[name="ratingFilter"], input[name="discountFilter"]').forEach(el => {
      el.addEventListener('change', applyFilters);
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        if (priceSlider) {
          priceSlider.value = 30000;
          priceDisplay.textContent = 'Up to ₹30,000';
        }
        document.querySelectorAll('input[type="checkbox"]').forEach(c => c.checked = false);
        document.querySelector('input[name="ratingFilter"][value="all"]').checked = true;
        document.querySelector('input[name="discountFilter"][value="0"]').checked = true;
        applyFilters();
      });
    }

    const emptyResetBtn = document.getElementById('emptyStateResetBtn');
    if (emptyResetBtn && resetBtn) {
      emptyResetBtn.addEventListener('click', () => resetBtn.click());
    }

    applyFilters();
  }

  // --------------------------------------------------------------------------
  // 9. Page: Product Details (product-details.html)
  // --------------------------------------------------------------------------
  async function initProductDetailsPage() {
    const titleEl = document.getElementById('detailTitle');
    if (!titleEl) return;

    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id') || 'p1';
    const product = await ApiService.getProductById(productId);
    const vendor = await ApiService.getVendorById(product.vendorId);

    // Populate Headings & Meta
    titleEl.textContent = product.name;
    document.title = `${product.name} | Ghost Customer`;
    document.getElementById('detailBreadcrumbTitle').textContent = product.name;
    document.getElementById('detailBreadcrumbCategory').textContent = product.category;
    document.getElementById('detailCategory').textContent = product.category;
    document.getElementById('detailRating').textContent = product.rating;
    document.getElementById('detailReviewCount').textContent = product.reviewsCount;
    document.getElementById('tabReviewCount').textContent = product.reviewsCount;
    document.getElementById('detailShortDesc').textContent = product.description;

    // Price
    document.getElementById('detailPrice').textContent = formatCurrency(product.price);
    if (product.originalPrice) {
      document.getElementById('detailOriginalPrice').textContent = formatCurrency(product.originalPrice);
      document.getElementById('detailSavings').textContent = `You save ${formatCurrency(product.originalPrice - product.price)} (${product.discount}%)`;
    }
    if (product.discount) {
      document.getElementById('detailDiscountBadge').textContent = `-${product.discount}% OFF`;
    }

    // Main Image & Thumbnails
    const mainImg = document.getElementById('detailMainImage');
    mainImg.src = product.image;

    const thumbsRow = document.getElementById('detailThumbsRow');
    const images = product.additionalImages && product.additionalImages.length > 0 ? product.additionalImages : [product.image];
    thumbsRow.innerHTML = images.map((img, idx) => `
      <div class="gallery-thumb ${idx === 0 ? 'active' : ''}" onclick="window.ghostApp.switchMainImage('${img}', this)">
        <img src="${img}" alt="Thumbnail ${idx}">
      </div>
    `).join('');

    // Seller Box
    document.getElementById('detailSellerName').textContent = vendor.name;
    document.getElementById('detailSellerAvatar').textContent = vendor.name.slice(0, 2).toUpperCase();
    document.getElementById('detailSellerLocation').innerHTML = `<i class="fa-solid fa-location-dot"></i> ${vendor.location}`;
    document.getElementById('detailVisitSellerBtn').href = `vendor-store.html?vendor=${vendor.id}`;

    // Specs Table
    document.getElementById('specModel').textContent = product.name;
    document.getElementById('specBrand').textContent = vendor.name;
    document.getElementById('specCategory').textContent = product.category;

    // Quantity selector steppers
    const qtyInput = document.getElementById('detailQuantityInput');
    const minusBtn = document.getElementById('qtyMinusBtn');
    const plusBtn = document.getElementById('qtyPlusBtn');

    if (qtyInput && minusBtn && plusBtn) {
      minusBtn.addEventListener('click', () => {
        let val = parseInt(qtyInput.value) || 1;
        if (val > 1) qtyInput.value = val - 1;
      });
      plusBtn.addEventListener('click', () => {
        let val = parseInt(qtyInput.value) || 1;
        if (val < (product.stock || 10)) qtyInput.value = val + 1;
      });
    }

    // Add to cart & Buy now
    const addBtn = document.getElementById('detailAddToCartBtn');
    const buyBtn = document.getElementById('detailBuyNowBtn');

    if (addBtn) {
      addBtn.addEventListener('click', () => {
        const qty = parseInt(qtyInput.value) || 1;
        addToCart(product.id, qty);
      });
    }

    if (buyBtn) {
      buyBtn.addEventListener('click', () => {
        const qty = parseInt(qtyInput.value) || 1;
        addToCart(product.id, qty);
        window.location.href = 'checkout.html';
      });
    }

    // Wishlist float button
    const wishBtn = document.getElementById('detailWishlistBtn');
    if (wishBtn) {
      const wishlist = Storage.get('gc_wishlist', []);
      if (wishlist.includes(product.id)) wishBtn.classList.add('active');
      wishBtn.addEventListener('click', () => {
        const active = toggleWishlist(product.id);
        wishBtn.classList.toggle('active', active);
      });
    }

    // Tabs switching
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        tabPanels.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const target = document.getElementById(btn.getAttribute('data-tab'));
        if (target) target.classList.add('active');
      });
    });

    // Sample reviews feed
    const reviewsList = document.getElementById('detailReviewsList');
    if (reviewsList) {
      reviewsList.innerHTML = `
        <div class="review-item-card">
          <div class="review-item-header">
            <div class="reviewer-info">
              <strong>Karan Johar</strong>
              <span class="verified-buyer-tag"><i class="fa-solid fa-circle-check"></i> Verified Buyer</span>
            </div>
            <span class="review-date">3 days ago</span>
          </div>
          <div class="star-rating-pill mb-1" style="display:inline-flex; padding: 2px 8px; font-size:0.75rem;">
            <i class="fa-solid fa-star"></i> 5.0 Rating
          </div>
          <p class="review-comment">Exceptional build quality! Surpassed my expectations in finish and delivery speed. TechNova and Ghost Customer have nailed this experience.</p>
        </div>
        <div class="review-item-card">
          <div class="review-item-header">
            <div class="reviewer-info">
              <strong>Simran Kaur</strong>
              <span class="verified-buyer-tag"><i class="fa-solid fa-circle-check"></i> Verified Buyer</span>
            </div>
            <span class="review-date">1 week ago</span>
          </div>
          <div class="star-rating-pill mb-1" style="display:inline-flex; padding: 2px 8px; font-size:0.75rem;">
            <i class="fa-solid fa-star"></i> 5.0 Rating
          </div>
          <p class="review-comment">Authentic product. Packaging was pristine with the official manufacturer warranty card included. Highly recommended!</p>
        </div>
      `;
    }

    // Related Products
    const relatedContainer = document.getElementById('relatedProductsGrid');
    if (relatedContainer) {
      const allRelated = await ApiService.getProducts({ category: product.category });
      const filtered = allRelated.filter(p => p.id !== product.id).slice(0, 4);
      relatedContainer.innerHTML = filtered.map(renderProductCard).join('');
    }
  }

  // --------------------------------------------------------------------------
  // 10. Page: Vendor Directory (vendors.html)
  // --------------------------------------------------------------------------
  async function initVendorsPage() {
    const grid = document.getElementById('vendorsDirectoryGrid');
    if (!grid) return;

    const searchInput = document.getElementById('vendorSearchInput');
    const pills = document.querySelectorAll('.pill-filter-btn');
    const emptyState = document.getElementById('noVendorsFound');

    let activeCategory = 'all';

    async function filterAndRender() {
      let list = await ApiService.getVendors(activeCategory);
      const query = searchInput ? searchInput.value.trim().toLowerCase() : '';

      if (query) {
        list = list.filter(v =>
          v.name.toLowerCase().includes(query) ||
          v.bio.toLowerCase().includes(query) ||
          v.location.toLowerCase().includes(query) ||
          v.category.toLowerCase().includes(query)
        );
      }

      if (list.length === 0) {
        grid.innerHTML = '';
        if (emptyState) emptyState.classList.remove('hidden');
      } else {
        if (emptyState) emptyState.classList.add('hidden');
        grid.innerHTML = list.map(renderVendorCard).join('');
      }
    }

    if (searchInput) searchInput.addEventListener('input', filterAndRender);

    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        pills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        activeCategory = pill.getAttribute('data-category');
        filterAndRender();
      });
    });

    filterAndRender();
  }

  // --------------------------------------------------------------------------
  // 11. Page: Individual Vendor Storefront (vendor-store.html)
  // --------------------------------------------------------------------------
  async function initVendorStorePage() {
    const titleEl = document.getElementById('vendorStoreTitle');
    if (!titleEl) return;

    const urlParams = new URLSearchParams(window.location.search);
    const vendorId = urlParams.get('vendor') || 'v1';
    const vendor = await ApiService.getVendorById(vendorId);

    // Header Info
    titleEl.textContent = vendor.name;
    document.title = `${vendor.name} Storefront | Ghost Customer`;
    document.getElementById('storeBreadcrumbName').textContent = vendor.name;
    document.getElementById('vendorCategoryTag').textContent = vendor.category;
    document.getElementById('vendorStoreDesc').textContent = vendor.bio;
    document.getElementById('vendorStoreRating').textContent = vendor.rating;
    document.getElementById('vendorLocation').textContent = vendor.location;
    document.getElementById('vendorBannerImg').src = vendor.banner;
    document.getElementById('vendorLogoImg').src = vendor.logo;

    // Follow toggle button
    const followBtn = document.getElementById('btnFollowVendor');
    let isFollowing = false;
    if (followBtn) {
      followBtn.addEventListener('click', () => {
        isFollowing = !isFollowing;
        followBtn.innerHTML = isFollowing ?
          `<i class="fa-solid fa-check text-success"></i> <span>Following</span>` :
          `<i class="fa-solid fa-plus"></i> <span>Follow Store</span>`;
        followBtn.classList.toggle('btn-primary', isFollowing);
        followBtn.classList.toggle('btn-outline', !isFollowing);
        showToast(isFollowing ? `You are now following ${vendor.name}!` : `Unfollowed ${vendor.name}`, 'info');
      });
    }

    // Contact modal
    const contactModal = document.getElementById('contactSellerModal');
    const contactBtn = document.getElementById('btnContactVendor');
    const closeContactBtn = document.getElementById('closeContactModal');
    const cancelContactBtn = document.getElementById('cancelContactBtn');

    if (contactBtn && contactModal) {
      contactBtn.addEventListener('click', () => contactModal.classList.remove('hidden'));
      if (closeContactBtn) closeContactBtn.addEventListener('click', () => contactModal.classList.add('hidden'));
      if (cancelContactBtn) cancelContactBtn.addEventListener('click', () => contactModal.classList.add('hidden'));
    }

    // Tabs for All, Bestsellers, New Arrivals
    const tabs = document.querySelectorAll('.vendor-tab');
    const grid = document.getElementById('vendorProductsGrid');

    async function loadStoreProducts(tab = 'all') {
      let prods = await ApiService.getProducts({ vendorId: vendor.id });
      document.getElementById('storeProductsCount').textContent = prods.length;

      if (tab === 'bestsellers') {
        prods = prods.filter(p => p.bestseller || p.salesCount > 800);
      } else if (tab === 'new') {
        prods = prods.filter(p => p.newArrival);
      }

      grid.innerHTML = prods.map(renderProductCard).join('');
    }

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        loadStoreProducts(tab.getAttribute('data-tab'));
      });
    });

    loadStoreProducts('all');
  }

  // --------------------------------------------------------------------------
  // 12. Page: Shopping Cart (cart.html)
  // --------------------------------------------------------------------------
  function initCartPage() {
    const container = document.getElementById('cartItemsContainer');
    if (!container) return;

    let appliedDiscountPercent = 0;

    function renderCart() {
      const cart = Storage.get('gc_cart', []);
      const activeLayout = document.getElementById('cartActiveLayout');
      const emptyView = document.getElementById('emptyCartView');
      const countEl = document.getElementById('cartHeaderItemsCount');

      if (countEl) countEl.textContent = `${cart.length} Items`;

      if (cart.length === 0) {
        if (activeLayout) activeLayout.classList.add('hidden');
        if (emptyView) emptyView.classList.remove('hidden');
        return;
      }

      if (activeLayout) activeLayout.classList.remove('hidden');
      if (emptyView) emptyView.classList.add('hidden');

      container.innerHTML = cart.map(item => `
        <div class="cart-item-row" data-id="${item.id}">
          <div class="cart-item-product">
            <img src="${item.image}" alt="${item.name}" class="cart-item-thumb">
            <div>
              <h4 class="cart-item-name"><a href="product-details.html?id=${item.id}">${item.name}</a></h4>
              <span class="cart-item-vendor"><i class="fa-solid fa-store"></i> ${item.vendorName}</span>
            </div>
          </div>
          <div class="cart-item-price">
            ${formatCurrency(item.price)}
          </div>
          <div class="cart-item-quantity">
            <div class="quantity-stepper">
              <button type="button" class="stepper-btn" onclick="window.ghostApp.changeCartQty('${item.id}', -1)"><i class="fa-solid fa-minus"></i></button>
              <input type="text" value="${item.quantity}" readonly>
              <button type="button" class="stepper-btn" onclick="window.ghostApp.changeCartQty('${item.id}', 1)"><i class="fa-solid fa-plus"></i></button>
            </div>
          </div>
          <div class="cart-item-subtotal">
            <strong>${formatCurrency(item.price * item.quantity)}</strong>
          </div>
          <div>
            <button class="cart-remove-btn" onclick="window.ghostApp.removeCartItem('${item.id}')" title="Remove Item">
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </div>
        </div>
      `).join('');

      // Calculations
      const subtotal = cart.reduce((acc, it) => acc + (it.price * it.quantity), 0);
      const discount = Math.round(subtotal * (appliedDiscountPercent / 100));
      const shipping = subtotal > 999 || appliedDiscountPercent === 100 ? 0 : 99;
      const grandTotal = Math.max(0, subtotal - discount + shipping);

      document.getElementById('summarySubtotal').textContent = formatCurrency(subtotal);
      document.getElementById('summaryDiscount').textContent = `- ${formatCurrency(discount)}`;
      document.getElementById('summaryShipping').textContent = shipping === 0 ? 'FREE' : formatCurrency(shipping);
      document.getElementById('summaryGrandTotal').textContent = formatCurrency(grandTotal);
    }

    // Coupon button
    const applyCouponBtn = document.getElementById('btnApplyCoupon');
    const couponInput = document.getElementById('cartCouponInput');
    const couponMsg = document.getElementById('couponFeedbackMsg');

    if (applyCouponBtn && couponInput) {
      applyCouponBtn.addEventListener('click', () => {
        const code = couponInput.value.trim().toUpperCase();
        if (code === 'GHOST10') {
          appliedDiscountPercent = 10;
          couponMsg.className = 'coupon-feedback-msg success';
          couponMsg.textContent = '🎉 Coupon GHOST10 applied! 10% discount deducted.';
          couponMsg.classList.remove('hidden');
          renderCart();
        } else if (code === 'FREESHIP') {
          appliedDiscountPercent = 0;
          couponMsg.className = 'coupon-feedback-msg success';
          couponMsg.textContent = '🚚 Free shipping unlocked!';
          couponMsg.classList.remove('hidden');
          renderCart();
        } else {
          couponMsg.className = 'coupon-feedback-msg error';
          couponMsg.textContent = 'Invalid promo code. Try "GHOST10"';
          couponMsg.classList.remove('hidden');
        }
      });
    }

    // Clear cart button
    const clearBtn = document.getElementById('btnClearCart');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear your shopping cart?')) {
          Storage.set('gc_cart', []);
          updateNavBadges();
          renderCart();
          showToast('Cart cleared.', 'info');
        }
      });
    }

    renderCart();
  }

  // --------------------------------------------------------------------------
  // 13. Page: Checkout Flow (checkout.html)
  // --------------------------------------------------------------------------
  function initCheckoutPage() {
    const listEl = document.getElementById('checkoutItemsList');
    if (!listEl) return;

    const cart = Storage.get('gc_cart', []);
    if (cart.length === 0) {
      window.location.href = 'cart.html';
      return;
    }

    listEl.innerHTML = cart.map(item => `
      <div class="checkout-mini-item">
        <img src="${item.image}" alt="${item.name}" class="checkout-mini-thumb">
        <div class="checkout-mini-info">
          <strong>${item.name}</strong>
          <span>Qty: ${item.quantity} • ${item.vendorName}</span>
        </div>
        <strong>${formatCurrency(item.price * item.quantity)}</strong>
      </div>
    `).join('');

    const subtotal = cart.reduce((acc, it) => acc + (it.price * it.quantity), 0);
    const shipping = subtotal > 999 ? 0 : 99;
    const total = subtotal + shipping;

    document.getElementById('checkoutSubtotal').textContent = formatCurrency(subtotal);
    document.getElementById('checkoutShipping').textContent = shipping === 0 ? 'FREE' : formatCurrency(shipping);
    document.getElementById('checkoutGrandTotal').textContent = formatCurrency(total);
    document.getElementById('btnTotalText').textContent = formatCurrency(total);

    // Payment method tabs switcher
    const paymentRadios = document.querySelectorAll('input[name="paymentMethod"]');
    paymentRadios.forEach(radio => {
      radio.addEventListener('change', () => {
        document.querySelectorAll('.payment-tab-label').forEach(lbl => lbl.classList.remove('active'));
        radio.closest('.payment-tab-label').classList.add('active');

        document.querySelectorAll('.payment-panel-detail').forEach(p => p.classList.add('hidden'));
        if (radio.value === 'card') document.getElementById('panelCard').classList.remove('hidden');
        if (radio.value === 'upi') document.getElementById('panelUPI').classList.remove('hidden');
        if (radio.value === 'cod') document.getElementById('panelCOD').classList.remove('hidden');
      });
    });
  }

  // --------------------------------------------------------------------------
  // 14. Page: Auth (login.html & register.html)
  // --------------------------------------------------------------------------
  function initAuthPages() {
    // Demo Credentials Autofill
    const demoCustBtn = document.getElementById('demoCustomerBtn');
    const demoSellerBtn = document.getElementById('demoSellerBtn');

    if (demoCustBtn) {
      demoCustBtn.addEventListener('click', () => {
        document.getElementById('loginEmail').value = 'customer@ghost.com';
        document.getElementById('loginPassword').value = 'password123';
        showToast('Filled Customer credentials. Click Sign In!', 'info');
      });
    }

    if (demoSellerBtn) {
      demoSellerBtn.addEventListener('click', () => {
        document.getElementById('loginEmail').value = 'seller@technova.com';
        document.getElementById('loginPassword').value = 'password123';
        showToast('Filled Seller credentials. Click Sign In!', 'info');
      });
    }

    // Toggle password visibility
    const togglePassBtn = document.getElementById('togglePasswordBtn');
    if (togglePassBtn) {
      togglePassBtn.addEventListener('click', () => {
        const passInput = document.getElementById('loginPassword');
        const isPass = passInput.type === 'password';
        passInput.type = isPass ? 'text' : 'password';
        togglePassBtn.innerHTML = isPass ? '<i class="fa-regular fa-eye-slash"></i>' : '<i class="fa-regular fa-eye"></i>';
      });
    }

    // Registration Role Switcher
    const roleCustBtn = document.getElementById('roleCustomerBtn');
    const roleSellerBtn = document.getElementById('roleSellerBtn');
    const sellerFields = document.getElementById('sellerFieldsContainer');
    const selectedRoleInput = document.getElementById('selectedRole');
    const regBtnText = document.getElementById('registerBtnText');

    if (roleCustBtn && roleSellerBtn) {
      const urlParams = new URLSearchParams(window.location.search);
      const initialRole = urlParams.get('role');

      const setRole = (role) => {
        if (role === 'seller') {
          roleCustBtn.classList.remove('active');
          roleSellerBtn.classList.add('active');
          sellerFields.classList.remove('hidden');
          selectedRoleInput.value = 'seller';
          regBtnText.textContent = 'Register as Verified Seller';
        } else {
          roleSellerBtn.classList.remove('active');
          roleCustBtn.classList.add('active');
          sellerFields.classList.add('hidden');
          selectedRoleInput.value = 'customer';
          regBtnText.textContent = 'Create Customer Account';
        }
      };

      roleCustBtn.addEventListener('click', () => setRole('customer'));
      roleSellerBtn.addEventListener('click', () => setRole('seller'));

      if (initialRole === 'seller') setRole('seller');
    }
  }

  // --------------------------------------------------------------------------
  // 15. Seller Management Pages
  // --------------------------------------------------------------------------
  function setupSellerSidebar() {
    const collapseBtn = document.getElementById('sidebarCollapseBtn');
    const sidebar = document.getElementById('dashboardSidebar');
    const mobileToggle = document.getElementById('dashMobileToggle');
    const overlay = document.getElementById('sidebarMobileOverlay');

    if (mobileToggle && sidebar) {
      mobileToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
        if (overlay) overlay.classList.toggle('active');
      });
    }
    if (overlay) {
      overlay.addEventListener('click', () => {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
      });
    }
    if (collapseBtn && sidebar) {
      collapseBtn.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
      });
    }
  }

  async function initSellerDashboard() {
    const chartCanvas = document.getElementById('salesOverviewChart');
    if (!chartCanvas) return;

    setupSellerSidebar();

    const orders = await ApiService.getOrders();
    const products = await ApiService.getProducts();

    // Calculate Dynamic KPIs
    const totalSales = orders.reduce((sum, o) => sum + (o.total || 0), 0) + 245000;
    const pendingOrders = orders.filter(o => o.status === 'Pending').length;

    document.getElementById('kpiTotalSales').textContent = formatCurrency(totalSales);
    document.getElementById('kpiTotalOrders').textContent = (orders.length + 1240).toLocaleString();
    document.getElementById('kpiTotalProducts').textContent = products.length;
    document.getElementById('kpiPendingOrders').textContent = pendingOrders;
    document.getElementById('kpiNetRevenue').textContent = formatCurrency(Math.round(totalSales * 0.9));

    // Recent orders table
    const ordersTbody = document.getElementById('dashRecentOrdersBody');
    if (ordersTbody) {
      ordersTbody.innerHTML = orders.slice(0, 5).map(o => `
        <tr>
          <td><strong>${o.id}</strong></td>
          <td>${o.customer}</td>
          <td>${o.items ? o.items.length : 1} item(s)</td>
          <td><strong>${formatCurrency(o.total)}</strong></td>
          <td class="text-muted">${o.date}</td>
          <td><span class="badge-status ${o.status.toLowerCase()}">${o.status}</span></td>
        </tr>
      `).join('');
    }

    // Top selling products
    const topProdsContainer = document.getElementById('dashTopProductsList');
    if (topProdsContainer) {
      const sortedProds = [...products].sort((a, b) => b.salesCount - a.salesCount).slice(0, 4);
      topProdsContainer.innerHTML = sortedProds.map(p => `
        <div class="top-product-row">
          <img src="${p.image}" alt="${p.name}" class="top-prod-thumb">
          <div class="top-prod-info">
            <strong>${p.name}</strong>
            <span>${p.category} • ${formatCurrency(p.price)}</span>
          </div>
          <div class="top-prod-sales">${p.salesCount} sold</div>
        </div>
      `).join('');
    }

    // Low stock alert list
    const lowStockContainer = document.getElementById('dashLowStockList');
    if (lowStockContainer) {
      const lowItems = products.filter(p => p.stock <= 8).slice(0, 3);
      lowStockContainer.innerHTML = lowItems.map(it => `
        <div class="low-stock-item">
          <span>${it.name.slice(0, 24)}...</span>
          <strong class="text-warning">${it.stock} units left</strong>
        </div>
      `).join('');
    }

    // Render HTML5 Canvas Sales Chart
    renderSalesChart(chartCanvas);
  }

  function renderSalesChart(canvas) {
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const values = [28000, 42000, 35000, 58000, 64000, 89000, 78000];
    const maxVal = 100000;

    const padding = 40;
    const chartW = width - padding * 2;
    const chartH = height - padding * 2;

    // Draw grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padding + (chartH / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
    }

    // Gradient fill under curve
    const step = chartW / (labels.length - 1);
    const gradient = ctx.createLinearGradient(0, padding, 0, height - padding);
    gradient.addColorStop(0, 'rgba(99, 102, 241, 0.45)');
    gradient.addColorStop(1, 'rgba(6, 182, 212, 0.0)');

    ctx.beginPath();
    labels.forEach((lbl, idx) => {
      const x = padding + idx * step;
      const y = height - padding - (values[idx] / maxVal) * chartH;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });

    ctx.lineTo(padding + (labels.length - 1) * step, height - padding);
    ctx.lineTo(padding, height - padding);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // Draw main stroke line
    ctx.beginPath();
    labels.forEach((lbl, idx) => {
      const x = padding + idx * step;
      const y = height - padding - (values[idx] / maxVal) * chartH;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Draw points & labels
    ctx.fillStyle = '#ffffff';
    ctx.font = '12px Plus Jakarta Sans, sans-serif';
    ctx.textAlign = 'center';

    labels.forEach((lbl, idx) => {
      const x = padding + idx * step;
      const y = height - padding - (values[idx] / maxVal) * chartH;

      // Circle
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#06b6d4';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Bottom X Label
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(lbl, x, height - 15);
    });
  }

  // Seller Products Management
  async function initSellerProducts() {
    const tableBody = document.getElementById('sellerProductsTableBody');
    if (!tableBody) return;

    setupSellerSidebar();

    const searchInput = document.getElementById('sellerProductSearchInput');
    const categorySelect = document.getElementById('sellerCategoryFilter');
    const stockSelect = document.getElementById('sellerStockFilter');
    const modal = document.getElementById('productModal');
    const openModalBtn = document.getElementById('btnOpenAddProductModal');
    const closeModalBtn = document.getElementById('closeProductModal');
    const cancelModalBtn = document.getElementById('btnCancelProductModal');
    const modalImgInput = document.getElementById('modalProdImage');
    const modalImgPreview = document.getElementById('modalImagePreview');

    if (openModalBtn) {
      openModalBtn.addEventListener('click', () => {
        document.getElementById('productModalTitle').innerHTML = '<i class="fa-solid fa-box-open"></i> Add New Product';
        document.getElementById('modalProductId').value = '';
        document.getElementById('productForm').reset();
        modal.classList.remove('hidden');
      });
    }

    if (closeModalBtn) closeModalBtn.addEventListener('click', () => modal.classList.add('hidden'));
    if (cancelModalBtn) cancelModalBtn.addEventListener('click', () => modal.classList.add('hidden'));

    if (modalImgInput && modalImgPreview) {
      modalImgInput.addEventListener('input', (e) => {
        modalImgPreview.src = e.target.value.trim() || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&auto=format&fit=crop&q=80';
      });
    }

    async function loadTable() {
      let prods = await ApiService.getProducts();
      const q = searchInput ? searchInput.value.trim().toLowerCase() : '';
      const cat = categorySelect ? categorySelect.value : 'all';
      const stock = stockSelect ? stockSelect.value : 'all';

      if (q) {
        prods = prods.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
      }
      if (cat !== 'all') {
        prods = prods.filter(p => p.category === cat);
      }
      if (stock === 'low_stock') {
        prods = prods.filter(p => p.stock <= 5);
      } else if (stock === 'in_stock') {
        prods = prods.filter(p => p.stock > 5);
      }

      document.getElementById('sellerProductsCountDisplay').textContent = prods.length;

      tableBody.innerHTML = prods.map(p => `
        <tr>
          <td>
            <div style="display:flex; align-items:center; gap: 0.75rem;">
              <img src="${p.image}" alt="${p.name}" style="width:44px; height:44px; border-radius:6px; object-fit:cover;">
              <div>
                <strong>${p.name}</strong>
                <span class="text-muted" style="display:block; font-size:0.75rem;">SKU: ${p.id.toUpperCase()}</span>
              </div>
            </div>
          </td>
          <td><span class="chip-category">${p.category}</span></td>
          <td><strong>${formatCurrency(p.price)}</strong></td>
          <td>
            <span class="chip-stock ${p.stock <= 5 ? 'text-warning' : 'in-stock'}">
              ${p.stock} units
            </span>
          </td>
          <td>${p.salesCount || 0}</td>
          <td><span class="badge-status delivered">Active</span></td>
          <td>
            <div style="display:flex; gap:0.5rem;">
              <button class="btn btn-outline btn-sm" onclick="window.ghostApp.editProductModal('${p.id}')" title="Edit Product"><i class="fa-solid fa-pen"></i></button>
              <button class="btn btn-outline btn-sm text-danger" onclick="window.ghostApp.deleteProductConfirm('${p.id}')" title="Delete Product"><i class="fa-solid fa-trash"></i></button>
              <a href="product-details.html?id=${p.id}" target="_blank" class="btn btn-outline btn-sm" title="View in Store"><i class="fa-solid fa-eye"></i></a>
            </div>
          </td>
        </tr>
      `).join('');
    }

    if (searchInput) searchInput.addEventListener('input', loadTable);
    if (categorySelect) categorySelect.addEventListener('change', loadTable);
    if (stockSelect) stockSelect.addEventListener('change', loadTable);

    loadTable();
  }

  // Seller Orders Management
  async function initSellerOrders() {
    const tableBody = document.getElementById('sellerOrdersTableBody');
    if (!tableBody) return;

    setupSellerSidebar();

    const searchInput = document.getElementById('sellerOrderSearchInput');
    const tabs = document.querySelectorAll('.order-tab-btn');
    let activeStatus = 'all';

    async function loadOrders() {
      const orders = await ApiService.getOrders();

      // Update counters
      document.getElementById('statTotalOrdersCount').textContent = orders.length;
      document.getElementById('statPendingCount').textContent = orders.filter(o => o.status === 'Pending').length;
      document.getElementById('statConfirmedCount').textContent = orders.filter(o => o.status === 'Confirmed').length;
      document.getElementById('statShippedCount').textContent = orders.filter(o => o.status === 'Shipped').length;
      document.getElementById('statDeliveredCount').textContent = orders.filter(o => o.status === 'Delivered').length;

      let list = [...orders];
      const q = searchInput ? searchInput.value.trim().toLowerCase() : '';

      if (q) {
        list = list.filter(o => o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q) || (o.email && o.email.toLowerCase().includes(q)));
      }
      if (activeStatus !== 'all') {
        list = list.filter(o => o.status.toLowerCase() === activeStatus.toLowerCase());
      }

      tableBody.innerHTML = list.map(o => `
        <tr>
          <td><strong>${o.id}</strong></td>
          <td>
            <strong>${o.customer}</strong>
            <span class="text-muted" style="display:block; font-size:0.75rem;">${o.email || 'customer@ghost.com'}</span>
          </td>
          <td>${o.items ? o.items[0].name.slice(0, 22) + (o.items.length > 1 ? ` +${o.items.length - 1} more` : '') : 'Item'}</td>
          <td>${o.items ? o.items.reduce((s, it) => s + (it.qty || 1), 0) : 1}</td>
          <td><strong>${formatCurrency(o.total)}</strong></td>
          <td class="text-muted">${o.date}</td>
          <td><span class="badge-status delivered">${o.paymentStatus || 'Paid'}</span></td>
          <td>
            <select class="custom-select" style="padding: 4px 8px; font-size: 0.8rem;" onchange="window.ghostApp.changeOrderStatus('${o.id}', this.value)">
              <option value="Pending" ${o.status === 'Pending' ? 'selected' : ''}>Pending</option>
              <option value="Confirmed" ${o.status === 'Confirmed' ? 'selected' : ''}>Confirmed</option>
              <option value="Shipped" ${o.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
              <option value="Delivered" ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
              <option value="Cancelled" ${o.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
            </select>
          </td>
          <td>
            <button class="btn btn-outline btn-sm" onclick="window.ghostApp.viewOrderReceipt('${o.id}')"><i class="fa-solid fa-file-invoice"></i></button>
          </td>
        </tr>
      `).join('');
    }

    if (searchInput) searchInput.addEventListener('input', loadOrders);

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeStatus = tab.getAttribute('data-status');
        loadOrders();
      });
    });

    const modal = document.getElementById('orderDetailModal');
    const closeModal = document.getElementById('closeOrderModal');
    const doneModal = document.getElementById('btnCloseOrderModal');
    if (closeModal && modal) closeModal.addEventListener('click', () => modal.classList.add('hidden'));
    if (doneModal && modal) doneModal.addEventListener('click', () => modal.classList.add('hidden'));

    loadOrders();
  }

  // Seller Profile Management
  function initSellerProfile() {
    const form = document.getElementById('sellerProfileForm');
    if (!form) return;

    setupSellerSidebar();

    const bannerInput = document.getElementById('profileBannerInput');
    const bannerPreview = document.getElementById('profileBannerImgPreview');
    const logoInput = document.getElementById('profileLogoInput');
    const logoPreview = document.getElementById('profileLogoImgPreview');

    if (bannerInput && bannerPreview) {
      bannerInput.addEventListener('input', (e) => bannerPreview.src = e.target.value.trim());
    }
    if (logoInput && logoPreview) {
      logoInput.addEventListener('input', (e) => logoPreview.src = e.target.value.trim());
    }
  }

  // --------------------------------------------------------------------------
  // 16. Global App Controller Exposed to Window
  // --------------------------------------------------------------------------
  window.ghostApp = {
    addToCart,
    showToast,
    formatCurrency,

    handleWishlistToggle(id, btn) {
      const active = toggleWishlist(id);
      btn.classList.toggle('active', active);
      const icon = btn.querySelector('i');
      if (icon) {
        icon.className = active ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
      }
    },

    switchMainImage(src, thumbEl) {
      document.getElementById('detailMainImage').src = src;
      document.querySelectorAll('.gallery-thumb').forEach(el => el.classList.remove('active'));
      thumbEl.classList.add('active');
    },

    checkPincode() {
      const input = document.getElementById('pincodeInput');
      const result = document.getElementById('pincodeResult');
      if (!input || !result) return;

      const pin = input.value.trim();
      if (pin.length === 6) {
        result.className = 'pincode-result-msg success';
        result.innerHTML = `<i class="fa-solid fa-check"></i> Standard Delivery available to <strong>${pin}</strong>. Estimated arrival: <strong>Within 48 Hours</strong>.`;
        result.classList.remove('hidden');
      } else {
        result.className = 'pincode-result-msg error';
        result.textContent = 'Please enter a valid 6-digit postal PIN code.';
        result.classList.remove('hidden');
      }
    },

    changeCartQty(id, delta) {
      const cart = Storage.get('gc_cart', []);
      const item = cart.find(it => it.id === id);
      if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
          this.removeCartItem(id);
          return;
        }
        Storage.set('gc_cart', cart);
        updateNavBadges();
        initCartPage();
      }
    },

    removeCartItem(id) {
      let cart = Storage.get('gc_cart', []);
      cart = cart.filter(it => it.id !== id);
      Storage.set('gc_cart', cart);
      updateNavBadges();
      initCartPage();
      showToast('Item removed from cart.', 'info');
    },

    async handlePlaceOrder() {
      const cart = Storage.get('gc_cart', []);
      if (cart.length === 0) {
        showToast('Your shopping cart is empty!', 'error');
        return;
      }

      const fullName = document.getElementById('checkoutFullName').value;
      const email = document.getElementById('checkoutEmail').value;
      const phone = document.getElementById('checkoutPhone').value;
      const address = document.getElementById('checkoutAddress').value;
      const city = document.getElementById('checkoutCity').value;
      const pincode = document.getElementById('checkoutPincode').value;
      const paymentMethodRadio = document.querySelector('input[name="paymentMethod"]:checked');
      const paymentMethod = paymentMethodRadio ? paymentMethodRadio.value : 'card';

      const subtotal = cart.reduce((acc, it) => acc + (it.price * it.quantity), 0);
      const shipping = subtotal > 999 ? 0 : 99;
      const total = subtotal + shipping;

      try {
        let paymentId = 'pay_MOCK' + Math.floor(100000 + Math.random() * 900000);
        let gatewayMethodName = paymentMethod === 'upi' ? 'UPI QR (Instant)' : paymentMethod === 'cod' ? 'Cash on Delivery' : 'Credit/Debit Card';

        if (window.ghostPaymentGateway) {
          const payResult = await window.ghostPaymentGateway.initiatePayment({
            customer: fullName,
            email,
            phone,
            address: `${address}, ${city} - ${pincode}`,
            paymentMethod,
            total,
            items: cart
          });
          paymentId = payResult.paymentId;
          gatewayMethodName = payResult.method;
        }

        const order = await ApiService.placeOrder({
          customer: fullName,
          email,
          phone,
          address: `${address}, ${city} - ${pincode}`,
          paymentMethod: gatewayMethodName,
          paymentId: paymentId,
          total,
          items: cart
        });

        updateNavBadges();

        // Show receipt modal with transaction details
        document.getElementById('receiptOrderId').textContent = order.id;
        document.getElementById('receiptCustomer').textContent = order.customer;
        document.getElementById('receiptAmount').textContent = formatCurrency(order.total);
        const receiptPayment = document.getElementById('receiptPayment');
        if (receiptPayment) {
          receiptPayment.textContent = `Paid (${paymentId.slice(0, 14)}...)`;
        }
        document.getElementById('orderSuccessModal').classList.remove('hidden');
        showToast('Payment successful! Order confirmed.', 'success');
      } catch (err) {
        console.warn('Payment not completed:', err);
        showToast(err.message || 'Payment was cancelled.', 'info');
      }
    },

    handleLogin() {
      const email = document.getElementById('loginEmail').value.trim();
      const isSeller = email.includes('seller') || email.includes('technova');

      Storage.set('gc_user', {
        isLoggedIn: true,
        name: isSeller ? 'TechNova Merchant' : 'Rohit Customer',
        email: email,
        role: isSeller ? 'seller' : 'customer'
      });

      showToast(`Welcome back, ${isSeller ? 'Seller' : 'Customer'}!`, 'success');
      setTimeout(() => {
        window.location.href = isSeller ? 'seller-dashboard.html' : 'index.html';
      }, 700);
    },

    handleRegister() {
      const role = document.getElementById('selectedRole').value;
      const name = document.getElementById('regFullName').value;
      const email = document.getElementById('regEmail').value;

      Storage.set('gc_user', {
        isLoggedIn: true,
        name: name,
        email: email,
        role: role
      });

      showToast(`Account created successfully as ${role}!`, 'success');
      setTimeout(() => {
        window.location.href = role === 'seller' ? 'seller-dashboard.html' : 'index.html';
      }, 700);
    },

    handleLogout(e) {
      if (e) e.preventDefault();
      Storage.set('gc_user', { isLoggedIn: false });
      showToast('Logged out successfully.', 'info');
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 500);
    },

    socialLoginMock(provider) {
      showToast(`Signing in via ${provider} OAuth...`, 'info');
      setTimeout(() => {
        this.handleLogin();
      }, 800);
    },

    submitSellerContact() {
      document.getElementById('contactSellerModal').classList.add('hidden');
      showToast('Your message has been sent to the store owner!', 'success');
    },

    async editProductModal(id) {
      const product = await ApiService.getProductById(id);
      if (!product) return;

      document.getElementById('productModalTitle').innerHTML = '<i class="fa-solid fa-pen-to-square"></i> Edit Product';
      document.getElementById('modalProductId').value = product.id;
      document.getElementById('modalProdName').value = product.name;
      document.getElementById('modalProdCategory').value = product.category;
      document.getElementById('modalProdPrice').value = product.price;
      document.getElementById('modalProdOriginalPrice').value = product.originalPrice || '';
      document.getElementById('modalProdStock').value = product.stock;
      document.getElementById('modalProdImage').value = product.image;
      document.getElementById('modalImagePreview').src = product.image;
      document.getElementById('modalProdDescription').value = product.description;
      document.getElementById('modalProdSpecs').value = product.specs || '';

      document.getElementById('productModal').classList.remove('hidden');
    },

    async saveSellerProduct() {
      const id = document.getElementById('modalProductId').value;
      const data = {
        name: document.getElementById('modalProdName').value,
        category: document.getElementById('modalProdCategory').value,
        price: Number(document.getElementById('modalProdPrice').value),
        originalPrice: Number(document.getElementById('modalProdOriginalPrice').value) || null,
        stock: Number(document.getElementById('modalProdStock').value),
        image: document.getElementById('modalProdImage').value,
        description: document.getElementById('modalProdDescription').value,
        specs: document.getElementById('modalProdSpecs').value
      };

      if (id) {
        await ApiService.updateProduct(id, data);
        showToast('Product updated successfully!', 'success');
      } else {
        await ApiService.createProduct(data);
        showToast('New product listed on marketplace!', 'success');
      }

      document.getElementById('productModal').classList.add('hidden');
      initSellerProducts();
    },

    async deleteProductConfirm(id) {
      if (confirm('Are you sure you want to remove this product from the marketplace?')) {
        await ApiService.deleteProduct(id);
        showToast('Product deleted from inventory.', 'info');
        initSellerProducts();
      }
    },

    async changeOrderStatus(orderId, newStatus) {
      await ApiService.updateOrderStatus(orderId, newStatus);
      showToast(`Order ${orderId} updated to ${newStatus}`, 'success');
    },

    async viewOrderReceipt(orderId) {
      const orders = await ApiService.getOrders();
      const order = orders.find(o => o.id === orderId);
      if (!order) return;

      const modalBody = document.getElementById('orderModalBody');
      modalBody.innerHTML = `
        <div class="order-receipt-box">
          <div class="receipt-row"><span>Order ID:</span><strong>${order.id}</strong></div>
          <div class="receipt-row"><span>Customer:</span><span>${order.customer} (${order.email || 'N/A'})</span></div>
          <div class="receipt-row"><span>Shipping Address:</span><span>${order.address}</span></div>
          <div class="receipt-row"><span>Payment:</span><span>${order.paymentStatus} (${order.paymentMethod})</span></div>
          <div class="receipt-row"><span>Fulfillment:</span><span class="badge-status ${order.status.toLowerCase()}">${order.status}</span></div>
          <div class="receipt-row"><span>Date:</span><span>${order.date}</span></div>
          <div class="receipt-row"><span>Total Amount:</span><strong class="text-accent">${formatCurrency(order.total)}</strong></div>
        </div>
        <h4 style="margin-bottom:0.75rem;">Dispatched Items</h4>
        <div>
          ${(order.items || []).map(it => `
            <div style="display:flex; justify-content:space-between; padding:0.4rem 0; border-bottom:1px solid rgba(255,255,255,0.05); font-size:0.88rem;">
              <span>${it.name} (x${it.qty || 1})</span>
              <strong>${formatCurrency(it.price * (it.qty || 1))}</strong>
            </div>
          `).join('')}
        </div>
      `;
      document.getElementById('orderDetailModal').classList.remove('hidden');
    },

    saveSellerProfile() {
      showToast('Store branding and settings saved successfully!', 'success');
    }
  };

  // --------------------------------------------------------------------------
  // 17. Initialization on DOMContentLoaded
  // --------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();

    const path = window.location.pathname;

    if (path.endsWith('index.html') || path.endsWith('/') || path === '') {
      initHomepage();
    }
    if (path.includes('products.html')) {
      initProductsPage();
    }
    if (path.includes('product-details.html')) {
      initProductDetailsPage();
    }
    if (path.includes('vendors.html')) {
      initVendorsPage();
    }
    if (path.includes('vendor-store.html')) {
      initVendorStorePage();
    }
    if (path.includes('cart.html')) {
      initCartPage();
    }
    if (path.includes('checkout.html')) {
      initCheckoutPage();
    }
    if (path.includes('login.html') || path.includes('register.html')) {
      initAuthPages();
    }
    if (path.includes('seller-dashboard.html')) {
      initSellerDashboard();
    }
    if (path.includes('seller-products.html')) {
      initSellerProducts();
    }
    if (path.includes('seller-orders.html')) {
      initSellerOrders();
    }
    if (path.includes('seller-profile.html')) {
      initSellerProfile();
    }
  });
})();
