(() => {
  const FREE_SHIPPING_THRESHOLD = 150;
  const STANDARD_SHIPPING_COST = 12;
  const REWARD_COUPONS = [
    { code: "LAVENDER10", label: "10% off", winText: "You unlocked 10% OFF your storewide Meridian order!", type: "percent", amount: 10 },
    { code: "FREESHIP", label: "Free express shipping", winText: "You unlocked Complimentary Express Shipping on today's drop!", type: "shipping" },
    { code: "CRIMSON25", label: "25% off", winText: "You unlocked 25% OFF Crimson & Signature Drops!", type: "percent", amount: 25 },
    { code: "ATELIER20", label: "$20 instant credit", winText: "You unlocked $20 Instant Credit toward any multi-category piece!", type: "credit", amount: 20 },
    { code: "WELCOME15", label: "15% off", winText: "You unlocked 15% OFF the entire Meridian collection!", type: "percent", amount: 15 },
    { code: "GIFTBOX", label: "$15 mystery gift credit", winText: "You unlocked a $15 Mystery Gift Credit in your bag!", type: "credit", amount: 15 },
    { code: "VIP30", label: "30% off", winText: "You unlocked VIP 30% OFF curated Signature Drops!", type: "percent", amount: 30 },
    { code: "CAREPLUS", label: "Free returns", winText: "You unlocked Priority Free Returns & Size Swaps!", type: "service" }
  ];
  const REWARD_STORAGE_KEY = "meridian-rewards-v1";
  const WELCOME_STORAGE_KEY = "meridian-welcome-seen";
  const EXIT_STORAGE_KEY = "meridian-exit-thanks-seen";
  const CART_STORAGE_KEY = "velora-cart-v1";
  const WISHLIST_STORAGE_KEY = "velora-wishlist-v1";
  const SELECTED_PRODUCT_KEY = "velora-selected-product";

  const PRODUCTS = [
    {
      id: "hero-aether-iridescent",
      title: "Aether Runner 01 — Lavender Iridescent",
      category: "Footwear",
      price: 245,
      mrp: 280,
      rating: 4.9,
      reviews: 184,
      image: "images/hero-shoe-lavender.png",
      featuredObj: true,
      featuredImage: "images/featured-obj-1.png",
      altImage: "images/featured-obj-1-alt.png",
      badge: "Signature",
      description: "Translucent sculpted cushioning paired with breathable iridescent pearl-violet knit and street-ready outsole traction."
    },
    {
      id: "hero-aether-crimson",
      title: "Aether Runner 01 — Crimson Red",
      category: "Footwear",
      price: 255,
      mrp: 290,
      rating: 4.9,
      reviews: 128,
      image: "images/hero-shoe-red.png",
      badge: "Red Drop",
      description: "Limited crimson red colorway featuring translucent matte ruby overlays, sculpted cushioning, and high-contrast slate midsole."
    },
    {
      id: "hero-aether-cobalt",
      title: "Aether Runner 01 — Ocean Cobalt",
      category: "Footwear",
      price: 250,
      mrp: 285,
      rating: 4.9,
      reviews: 146,
      image: "images/hero-shoe-cobalt.png",
      badge: "Cobalt Drop",
      description: "Electric ocean cobalt knit upper paired with sculpted sapphire-tinted heel support and cushioned responsive foam."
    },
    {
      id: "hero-aether-emerald",
      title: "Aether Runner 01 — Emerald Sage",
      category: "Footwear",
      price: 250,
      mrp: 285,
      rating: 4.8,
      reviews: 119,
      image: "images/hero-shoe-emerald.png",
      badge: "Sage Capsule",
      description: "Botanical emerald sage technical weave paired with precision midsole geometry and multi-surface carbon rubber traction."
    },
    {
      id: "hero-aether-amber",
      title: "Aether Runner 01 — Sunset Amber",
      category: "Footwear",
      price: 250,
      mrp: 285,
      rating: 4.9,
      reviews: 134,
      image: "images/hero-shoe-amber.png",
      badge: "Amber Edition",
      description: "Warm apricot-gold engineered knit accented with burnished amber sole stabilizers and responsive dual-density cushioning."
    },
    {
      id: "hero-aether-graphite",
      title: "Aether Runner 01 — Obsidian Graphite",
      category: "Footwear",
      price: 245,
      mrp: 280,
      rating: 4.9,
      reviews: 176,
      image: "images/hero-shoe-graphite.png",
      badge: "Studio Carbon",
      description: "Architectural cool slate-graphite knit woven for featherweight stability atop a sculpted carbon-toned midsole."
    },
    {
      id: "hero-watch-steel",
      title: "Chrono Field Watch — 38mm Steel",
      category: "Watches",
      price: 249,
      mrp: 295,
      rating: 4.9,
      reviews: 162,
      image: "images/hero-watch-silver.png",
      featuredObj: true,
      featuredImage: "images/featured-obj-2.png",
      altImage: "images/featured-obj-2-alt.png",
      badge: "Automatic",
      description: "Bead-blasted 38mm stainless field watch with sapphire crystal, Swiss automatic movement, and ballistic nylon strap."
    },
    {
      id: "hero-watch-crimson",
      title: "Chrono Field Watch — Crimson Dial",
      category: "Watches",
      price: 259,
      mrp: 299,
      rating: 4.9,
      reviews: 88,
      image: "images/hero-watch-crimson-belt.png",
      badge: "Ruby Edition",
      description: "Anodized crimson bezel and ruby-tinted brushed steel chronograph with 10ATM water resistance."
    },
    {
      id: "hero-watch-cobalt",
      title: "Chrono Field Watch — Ocean Cobalt",
      category: "Watches",
      price: 255,
      mrp: 295,
      rating: 4.9,
      reviews: 102,
      image: "images/hero-watch-navy-belt.png",
      badge: "Cobalt Drop",
      description: "Sapphire-coated cobalt steel field timepiece paired with weather-resistant woven tactical strap."
    },
    {
      id: "hero-watch-emerald",
      title: "Chrono Field Watch — Emerald Field",
      category: "Watches",
      price: 255,
      mrp: 295,
      rating: 4.8,
      reviews: 79,
      image: "images/hero-watch-emerald-belt.png",
      badge: "Field Capsule",
      description: "Forest-toned emerald brushed steel housing with luminous hour indices and automatic movement."
    },
    {
      id: "hero-watch-amber",
      title: "Chrono Field Watch — Sunset Gold",
      category: "Watches",
      price: 265,
      mrp: 310,
      rating: 4.9,
      reviews: 95,
      image: "images/hero-watch-tan-belt.png",
      badge: "Gold Edition",
      description: "Warm sunset-gold PVD brushed stainless case paired with anti-reflective sapphire crystal."
    },
    {
      id: "hero-apparel-sand",
      title: "Everyday Overshirt — Stone",
      category: "Apparel",
      price: 235,
      mrp: 265,
      rating: 4.8,
      reviews: 114,
      image: "images/hero-apparel-stone.png",
      badge: "Everyday Essential",
      description: "A versatile stone cotton overshirt with a relaxed fit, clean lines, and considered everyday construction."
    },
    {
      id: "hero-archive-cobalt",
      title: "Everyday Overshirt — Cobalt",
      category: "Apparel",
      price: 240,
      mrp: 270,
      rating: 4.8,
      reviews: 64,
      image: "images/hero-apparel-cobalt.png",
      badge: "Cobalt Edition",
      description: "A cobalt cotton overshirt with a relaxed everyday fit and versatile, easy-care construction."
    },
    {
      id: "hero-archive-emerald",
      title: "Everyday Overshirt — Sage",
      category: "Apparel",
      price: 240,
      mrp: 270,
      rating: 4.8,
      reviews: 71,
      image: "images/hero-apparel-sage.png",
      badge: "Sage Edition",
      description: "A soft sage cotton overshirt with a relaxed silhouette and versatile layering weight."
    },
    {
      id: "hero-archive-amber",
      title: "Everyday Overshirt — Crimson",
      category: "Apparel",
      price: 245,
      mrp: 275,
      rating: 4.9,
      reviews: 83,
      image: "images/hero-apparel-crimson.png",
      badge: "Crimson Edition",
      description: "A crimson cotton overshirt with a relaxed everyday fit and versatile, easy-care construction."
    },
    {
      id: "hero-headphones-titanium",
      title: "Studio Reference Cans — Violet",
      category: "Audio",
      price: 199,
      mrp: 240,
      rating: 4.9,
      reviews: 214,
      image: "images/hero-headphones-violet.png",
      featuredObj: true,
      featuredImage: "images/featured-obj-7.png",
      altImage: "images/featured-obj-7-alt.png",
      badge: "Planar Audio",
      description: "Wireless over-ear planar magnetic headphones with a refined violet finish and memory-foam slate earcups."
    },
    {
      id: "hero-headphones-crimson",
      title: "Studio Reference Cans — Crimson Studio",
      category: "Audio",
      price: 209,
      mrp: 249,
      rating: 4.9,
      reviews: 108,
      image: "images/hero-headphones-crimson.png",
      badge: "Crimson Audio",
      description: "Brushed rose-crimson planar headphones featuring acoustic memory-foam earpads and 38-hour battery life."
    },
    {
      id: "hero-headphones-cobalt",
      title: "Studio Reference Cans — Cobalt Planar",
      category: "Audio",
      price: 205,
      mrp: 245,
      rating: 4.9,
      reviews: 92,
      image: "images/hero-headphones-cobalt.png",
      badge: "Cobalt Audio",
      description: "Cool cobalt anodized aluminum headband with 50mm studio planar drivers and lossless USB-C audio."
    },
    {
      id: "hero-headphones-emerald",
      title: "Studio Reference Cans — Emerald Acoustic",
      category: "Audio",
      price: 205,
      mrp: 245,
      rating: 4.8,
      reviews: 84,
      image: "images/hero-headphones-emerald.png",
      badge: "Emerald Audio",
      description: "Matte emerald titanium cups engineered for studio isolation and balanced low-end articulation."
    },
    {
      id: "hero-headphones-graphite",
      title: "Studio Reference Cans — Graphite",
      category: "Audio",
      price: 215,
      mrp: 255,
      rating: 4.9,
      reviews: 97,
      image: "images/hero-headphones-graphite.png",
      badge: "Graphite Edition",
      description: "Sculpted graphite-finish planar headphones tuned for reference studio monitoring and all-day comfort."
    },
    {
      id: "p-audio-03",
      title: "Prism Audio Deck",
      category: "Audio",
      price: 165,
      mrp: 195,
      rating: 4.9,
      reviews: 218,
      image: "images/showcase-item-3.png",
      featuredObj: true,
      featuredImage: "images/featured-obj-3.png",
      altImage: "images/featured-obj-3-alt.png",
      badge: "Save 15%",
      description: "Translucent polycarbonate portable hi-fi player featuring dual DAC architecture and brushed steel rotary dial."
    },
    {
      id: "p-speaker-04",
      title: "Monolith Desk Speaker",
      category: "Audio",
      price: 310,
      mrp: null,
      rating: 4.8,
      reviews: 74,
      image: "images/showcase-item-4.png",
      featuredObj: true,
      featuredImage: "images/featured-obj-4.png",
      altImage: "images/featured-obj-4-alt.png",
      badge: "Studio",
      description: "Slip-cast matte ceramic acoustic enclosure coupled with a brushed aluminum waveguide for near-field clarity."
    },
    {
      id: "hero-apex-crimson",
      title: "Apex High Crimson Archive",
      category: "Footwear",
      price: 275,
      mrp: 315,
      rating: 4.9,
      reviews: 94,
      image: "images/hero-slide-2.png",
      featuredObj: true,
      featuredImage: "images/featured-obj-5.png",
      altImage: "images/featured-obj-5-alt.png",
      badge: "Limited Run",
      description: "Numbered studio drop crafted in deep ruby suede, perforated full-grain leather, and glossy crimson midsole."
    },
    {
      id: "p-shoe-02",
      title: "Strata Knit Runner",
      category: "Footwear",
      price: 220,
      mrp: 250,
      rating: 4.7,
      reviews: 96,
      image: "images/showcase-item-2.png",
      featuredObj: true,
      featuredImage: "images/featured-obj-6.png",
      altImage: "images/featured-obj-6-alt.png",
      badge: "New",
      description: "Architectural chalk-white trainer reinforced with cobalt torsion ribs and high-traction lugged outsole."
    },
    {
      id: "p-handheld-01",
      title: "Pocket Console M1",
      category: "Audio",
      price: 189,
      mrp: 215,
      rating: 4.8,
      reviews: 142,
      image: "images/showcase-item-1.png",
      badge: "Batch 04",
      description: "CNC-milled anodized aluminum retro console with laminated IPS display and precision Hall-effect controls."
    },
    {
      id: "p-synth-07",
      title: "Tactile Macro Synth",
      category: "Apparel",
      price: 145,
      mrp: 175,
      rating: 4.8,
      reviews: 129,
      image: "images/showcase-item-7.png",
      featuredObj: true,
      featuredImage: "images/featured-obj-8.png",
      altImage: "images/featured-obj-8-alt.png",
      badge: "Deal",
      description: "Programmable 16-key aluminum synthesizer and desk controller with tactile hot-swappable linear switches."
    },
    {
      id: "p-mule-08",
      title: "Cloud Ribbed Mule",
      category: "Footwear",
      price: 135,
      mrp: 160,
      rating: 4.7,
      reviews: 112,
      image: "images/showcase-item-8.png",
      badge: "Restocked",
      description: "Single-piece injection-molded recovery mule with sculpted arch cradle and ribbed acoustic-foam texture."
    }
  ];

  const MOTION_ITEMS = [
    {
      productId: "hero-aether-iridescent",
      video: "videos/offer-motion-1.mp4",
      poster: "images/offer-item-1.png",
      code: "IRIDESCENT • 01",
      tone: "#E4DFD3",
      variants: [
        { label: "Lavender Iridescent", productId: "hero-aether-iridescent" },
        { label: "Crimson Red", productId: "hero-aether-crimson" }
      ]
    },
    {
      productId: "hero-aether-crimson",
      video: "videos/offer-motion-2.mp4",
      poster: "images/offer-item-2.png",
      code: "CRIMSON EDITION • 02",
      tone: "#B91C1C",
      variants: [
        { label: "Crimson Red", productId: "hero-aether-crimson" },
        { label: "Lavender Iridescent", productId: "hero-aether-iridescent" }
      ]
    },
    {
      productId: "hero-watch-steel",
      video: "videos/offer-motion-3.mp4",
      poster: "images/offer-item-3.png",
      code: "CHRONO STEEL • 03",
      tone: "#D4D5D7",
      variants: [
        { label: "Brushed Steel", productId: "hero-watch-steel" },
        { label: "Pocket Console M1", productId: "p-handheld-01" }
      ]
    },
    {
      productId: "hero-headphones-titanium",
      video: "videos/offer-motion-4.mp4",
      poster: "images/offer-item-4.png",
      code: "VIOLET AUDIO • 04",
      tone: "#D7D2D3",
      variants: [
        { label: "Violet Studio", productId: "hero-headphones-titanium" },
        { label: "Graphite Studio", productId: "hero-headphones-graphite" }
      ]
    },
    {
      productId: "hero-apparel-sand",
      video: "videos/offer-motion-5.mp4",
      poster: "images/offer-item-5.png",
      code: "STONE OVERSHIRT • 05",
      tone: "#CBD5E1",
      variants: [
        { label: "Stone", productId: "hero-apparel-sand" },
        { label: "Crimson", productId: "hero-archive-amber" }
      ]
    },
    {
      productId: "p-handheld-01",
      video: "videos/offer-motion-6.mp4",
      poster: "images/offer-item-6.png",
      code: "ANODIZED M1 • 06",
      tone: "#E2DDD5",
      variants: [
        { label: "Slate Blue M1", productId: "p-handheld-01" },
        { label: "Tactile Synth", productId: "p-synth-07" }
      ]
    }
  ];

  const SLIDE_DEFAULT_THEMES = ["lavender", "violet-mist", "orchid", "lavender-mist"];
  const CENTER_ANIM_CLASSES = [
    "anim-spin-pop",
    "anim-swoop-in",
    "anim-pendulum",
    "anim-glide-tilt",
    "anim-ripple-float"
  ];

  const state = {
    activeSlide: 0,
    slideProducts: [
      "hero-aether-iridescent",
      "hero-watch-steel",
      "hero-apparel-sand",
      "hero-headphones-titanium"
    ],
    slideThemes: [...SLIDE_DEFAULT_THEMES],
    spinComplete: false,
    activeOrbitalProductId: "hero-aether-iridescent",
    circleIndex: 2,
    cinemaIndex: 0,
    activeCategory: "All",
    searchQuery: "",
    dealsOnly: false,
    catalogRevealed: false,
    viewMode: "grid",
    cart: [],
    activeCoupon: "",
    unlockedCoupons: [],
    wheelRotation: 0,
    wheelSpinning: false,
    reviewIndex: 0,
    reviewTransitioning: false,
    reviewHelped: new Set(),
    activeConciergeTopic: "all",
    activeConciergeQuestion: "warranty",
    quickViewProduct: null,
    quickViewQty: 1,
    motionProduct: null,
    motionQty: 1
  };

  const el = {
    heroCarousel: document.getElementById("hero-carousel"),
    heroScrollTrack: document.getElementById("hero-scroll-track"),
    heroTimerFill: document.getElementById("hero-timer-fill"),
    heroSlides: document.querySelectorAll(".hero-slide"),
    heroDots: document.querySelectorAll(".hero-dot"),
    heroPrevBtn: document.getElementById("hero-prev-btn"),
    heroNextBtn: document.getElementById("hero-next-btn"),
    variantBtns: document.querySelectorAll("[data-slide-variant]"),
    slideBuyBtns: document.querySelectorAll("[data-slide-buy]"),
    slideQvBtns: document.querySelectorAll("[data-slide-qv]"),
    orbitalTabs: document.querySelectorAll(".orbital-tab"),
    orbitalRingStage: document.getElementById("orbital-ring-stage"),
    orbitalCenterImg: document.getElementById("orbital-center-img"),
    orbitalNodes: document.querySelectorAll(".orbit-node"),
    orbitalInfoPanel: document.getElementById("orbital-info-panel"),
    orbitalAngleBadge: document.getElementById("orbital-angle-badge"),
    orbitalProductTitle: document.getElementById("orbital-product-title"),
    orbitalProductPrice: document.getElementById("orbital-product-price"),
    orbitalOldPrice: document.getElementById("orbital-old-price"),
    orbitalProductCategory: document.getElementById("orbital-product-category"),
    orbitalProductSpecs: document.getElementById("orbital-product-specs"),
    orbitalAddBtn: document.getElementById("orbital-add-btn"),
    orbitalQvBtn: document.getElementById("orbital-qv-btn"),
    orbitalBloomToggle: document.getElementById("orbital-bloom-toggle"),
    circleStage: document.getElementById("circle-stage"),
    circleCards: document.querySelectorAll(".circle-card"),
    circlePrevBtn: document.getElementById("circle-prev-btn"),
    circleNextBtn: document.getElementById("circle-next-btn"),
    circleCaptionBar: document.getElementById("circle-caption-bar"),
    circleCaptionCategory: document.getElementById("circle-caption-category"),
    circleCaptionTitle: document.getElementById("circle-caption-title"),
    circleCaptionPrice: document.getElementById("circle-caption-price"),
    circleAddBtn: document.getElementById("circle-add-btn"),
    circleQvBtn: document.getElementById("circle-qv-btn"),
    perimeterGallery: document.getElementById("perimeter-gallery"),
    perimeterCards: document.querySelectorAll(".perimeter-card"),
    perimeterExploreBtn: document.getElementById("perimeter-explore-btn"),
    perimeterPillCategory: document.getElementById("perimeter-pill-category"),
    perimeterPillLabel: document.getElementById("perimeter-pill-label"),
    perimeterPillPrice: document.getElementById("perimeter-pill-price"),
    cinemaStage: document.getElementById("cinema-stage"),
    cinemaCards: document.querySelectorAll(".cinema-card"),
    cinemaPrevBtn: document.getElementById("cinema-prev-btn"),
    cinemaNextBtn: document.getElementById("cinema-next-btn"),
    cinemaTheaterBtn: document.getElementById("cinema-theater-btn"),
    cinemaLiveBar: document.getElementById("cinema-live-bar"),
    cinemaLiveMaterial: document.getElementById("cinema-live-material"),
    cinemaLiveTitle: document.getElementById("cinema-live-title"),
    cinemaLivePrice: document.getElementById("cinema-live-price"),
    cinemaAddBtn: document.getElementById("cinema-add-btn"),
    theaterModal: document.getElementById("cinema-theater-modal"),
    theaterCloseBtn: document.getElementById("theater-close-btn"),
    theaterStage: document.getElementById("theater-stage"),
    theaterVideoPlayer: document.getElementById("theater-video-player"),
    theaterVideoSource: document.getElementById("theater-video-source"),
    theaterFallbackImg: document.getElementById("theater-fallback-img"),
    theaterMaterial: document.getElementById("theater-material"),
    theaterTitle: document.getElementById("theater-title"),
    theaterPrice: document.getElementById("theater-price"),
    theaterAddBtn: document.getElementById("theater-add-btn"),
    motionTiles: document.querySelectorAll(".motion-tile"),
    motionModal: document.getElementById("motion-modal"),
    mmCloseBtn: document.getElementById("mm-close-btn"),
    mmVideoStage: document.getElementById("mm-video-stage"),
    mmVideoPlayer: document.getElementById("mm-video-player"),
    mmVideoSource: document.getElementById("mm-video-source"),
    mmFallbackImg: document.getElementById("mm-fallback-img"),
    mmCodeLabel: document.getElementById("mm-code-label"),
    mmCategory: document.getElementById("mm-category"),
    mmTitle: document.getElementById("mm-title"),
    mmPrice: document.getElementById("mm-price"),
    mmMrp: document.getElementById("mm-mrp"),
    mmDescription: document.getElementById("mm-description"),
    mmColorOptions: document.getElementById("mm-color-options"),
    mmQtyMinus: document.getElementById("mm-qty-minus"),
    mmQtyPlus: document.getElementById("mm-qty-plus"),
    mmQtyValue: document.getElementById("mm-qty-value"),
    mmAddBtn: document.getElementById("mm-add-btn"),
    productGrid: document.getElementById("product-grid"),
    filterTabsWrap: document.getElementById("filter-tabs"),
    filterPillIndicator: document.getElementById("filter-pill-indicator"),
    filterTabs: document.querySelectorAll(".filter-tab"),
    navFilterLinks: document.querySelectorAll("[data-nav-filter]"),
    viewGridBtn: document.getElementById("view-grid-btn"),
    viewListBtn: document.getElementById("view-list-btn"),
    statusBar: document.getElementById("catalog-status-bar"),
    statusText: document.getElementById("catalog-status-text"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    searchForm: document.getElementById("header-search-form"),
    searchInput: document.getElementById("header-search-input"),
    searchClearBtn: document.getElementById("search-clear-btn"),
    cartOpenBtn: document.getElementById("cart-open-btn"),
    cartCloseBtn: document.getElementById("cart-close-btn"),
    cartDrawer: document.getElementById("cart-drawer"),
    cartItemsBody: document.getElementById("cart-items-body"),
    cartCountBadge: document.getElementById("cart-count-badge"),
    cartDrawerCount: document.getElementById("cart-drawer-count"),
    cartSubtotal: document.getElementById("cart-subtotal"),
    cartDiscountRow: document.getElementById("cart-discount-row"),
    cartDiscountLabel: document.getElementById("cart-discount-label"),
    cartDiscountValue: document.getElementById("cart-discount-value"),
    cartTotal: document.getElementById("cart-total"),
    cartShippingLabel: document.getElementById("cart-shipping-label"),
    cartCouponForm: document.getElementById("cart-coupon-form"),
    cartCouponInput: document.getElementById("cart-coupon-input"),
    couponFeedback: document.getElementById("coupon-feedback"),
    savedCoupons: document.getElementById("saved-coupons"),
    couponClearBtn: document.getElementById("coupon-clear-btn"),
    shippingMeterText: document.getElementById("shipping-meter-text"),
    shippingFill: document.getElementById("shipping-fill"),
    checkoutBtn: document.getElementById("checkout-btn"),
    drawerBackdrop: document.getElementById("drawer-backdrop"),
    mobileMenuToggle: document.getElementById("mobile-menu-toggle"),
    mobileMenuClose: document.getElementById("mobile-menu-close"),
    mobileDrawer: document.getElementById("mobile-drawer"),
    quickViewModal: document.getElementById("quick-view-modal"),
    qvCloseBtn: document.getElementById("qv-close-btn"),
    qvImage: document.getElementById("qv-image"),
    qvCategory: document.getElementById("qv-category"),
    qvTitle: document.getElementById("qv-title"),
    qvStars: document.getElementById("qv-stars"),
    qvReviews: document.getElementById("qv-reviews"),
    qvPrice: document.getElementById("qv-price"),
    qvMrp: document.getElementById("qv-mrp"),
    qvDescription: document.getElementById("qv-description"),
    qvQtyMinus: document.getElementById("qv-qty-minus"),
    qvQtyPlus: document.getElementById("qv-qty-plus"),
    qvQtyValue: document.getElementById("qv-qty-value"),
    qvAddBtn: document.getElementById("qv-add-btn"),
    accountOpenBtn: document.getElementById("account-open-btn"),
    accountModal: document.getElementById("account-modal"),
    accountCloseBtn: document.getElementById("account-close-btn"),
    accountForm: document.getElementById("account-form"),
    accountFeedback: document.getElementById("account-feedback"),
    newsletterForm: document.getElementById("newsletter-form"),
    newsletterEmail: document.getElementById("newsletter-email"),
    newsletterFeedback: document.getElementById("newsletter-feedback"),
    welcomeModal: document.getElementById("welcome-modal"),
    welcomeCopyApplyBtn: document.getElementById("welcome-copy-apply"),
    welcomeSpinBtn: document.getElementById("welcome-spin-btn"),
    welcomeExploreBtn: document.getElementById("welcome-explore-btn"),
    wheelModal: document.getElementById("wheel-modal"),
    wheelStepSpin: document.getElementById("wheel-step-spin"),
    wheelStepWin: document.getElementById("wheel-step-win"),
    prizeWheel: document.getElementById("prize-wheel"),
    wheelSpinBtn: document.getElementById("wheel-spin-btn"),
    wheelResultTitle: document.getElementById("wheel-result-title"),
    wheelResultCode: document.getElementById("wheel-result-code"),
    wheelCopyBtn: document.getElementById("wheel-copy-btn"),
    wheelApplyShopBtn: document.getElementById("wheel-apply-shop-btn"),
    wheelSpinAgainBtn: document.getElementById("wheel-spin-again-btn"),
    wheelConfetti: document.getElementById("wheel-confetti"),
    exitThanksModal: document.getElementById("exit-thanks-modal"),
    exitThanksOpenBtn: document.getElementById("exit-thanks-open"),
    exitCouponCode: document.getElementById("exit-coupon-code"),
    exitRatingFeedback: document.getElementById("exit-rating-feedback"),
    exitContinueBtn: document.getElementById("exit-continue-btn"),
    reviewWriteModal: document.getElementById("review-write-modal"),
    reviewWriteOpenBtn: document.getElementById("review-write-open"),
    reviewWriteForm: document.getElementById("review-write-form"),
    reviewWriteFeedback: document.getElementById("review-write-feedback"),
    toastRegion: document.getElementById("toast-region")
  };

  function formatMoney(amount) {
    return `$${amount.toFixed(2)}`;
  }

  function renderStars(rating) {
    const full = Math.round(rating);
    return "\u2605".repeat(full) + "\u2606".repeat(5 - full);
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast-item";
    toast.textContent = message;
    el.toastRegion.appendChild(toast);
    window.setTimeout(() => {
      toast.remove();
    }, 2600);
  }

  function flashButtonActive(button) {
    if (!button) return;
    button.classList.add("is-active");
    window.setTimeout(() => {
      if (button.classList.contains("hero-arrow") || button.classList.contains("btn-outline-dark")) {
        button.classList.remove("is-active");
      }
    }, 320);
  }

  function applyBannerTheme(themeName) {
    el.heroCarousel.setAttribute("data-banner-theme", themeName);
  }

  let heroSpinTimeoutId = null;

  function triggerHeroSpin(slideIdx) {
    const targetSlide = el.heroSlides[slideIdx];
    if (!targetSlide) {
      state.spinComplete = true;
      return;
    }

    const spinWrapper = targetSlide.querySelector(".hero-spin-wrapper");
    if (!spinWrapper) {
      state.spinComplete = true;
      return;
    }

    state.spinComplete = false;
    resetHeroShoeTransform();
    spinWrapper.classList.remove("is-spinning");
    void spinWrapper.offsetWidth;
    spinWrapper.classList.add("is-spinning");

    if (heroSpinTimeoutId) {
      window.clearTimeout(heroSpinTimeoutId);
    }

    const finishSpin = () => {
      spinWrapper.classList.remove("is-spinning");
      state.spinComplete = true;
      if (heroSpinTimeoutId) {
        window.clearTimeout(heroSpinTimeoutId);
        heroSpinTimeoutId = null;
      }
    };

    spinWrapper.addEventListener("animationend", finishSpin, { once: true });
    heroSpinTimeoutId = window.setTimeout(finishSpin, 1300);
  }

  function setHeroSlide(nextIndex, shouldSpin = true) {
    const total = el.heroSlides.length;
    const normalized = ((nextIndex % total) + total) % total;
    const changed = normalized !== state.activeSlide;
    state.activeSlide = normalized;

    el.heroSlides.forEach((slide, idx) => {
      const active = idx === state.activeSlide;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", active ? "false" : "true");
    });

    el.heroDots.forEach((dot, idx) => {
      const active = idx === state.activeSlide;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", active ? "true" : "false");
    });

    applyBannerTheme(state.slideThemes[state.activeSlide]);
    if (shouldSpin && changed) {
      triggerHeroSpin(state.activeSlide);
    } else if (!changed) {
      resetHeroShoeTransform();
    }
  }

  function triggerColorBurst(slideIdx) {
    const targetSlide = el.heroSlides[slideIdx];
    if (!targetSlide) return;
    const burstRing = targetSlide.querySelector(".hero-burst-ring");
    if (!burstRing) return;
    burstRing.classList.remove("is-bursting");
    void burstRing.offsetWidth;
    burstRing.classList.add("is-bursting");
  }

  function selectSlideVariant(button) {
    const slideIdx = Number(button.dataset.slideVariant);
    const slideBtns = document.querySelectorAll(`[data-slide-variant="${slideIdx}"]`);
    const imgEl = document.querySelector(`[data-slide-img="${slideIdx}"]`);
    const priceEl = document.querySelector(`[data-slide-price="${slideIdx}"]`);
    const labelEl = document.querySelector(`[data-slide-label="${slideIdx}"]`);
    const specEl = document.querySelector(`[data-slide-spec="${slideIdx}"]`);

    slideBtns.forEach((btn) => {
      const active = btn === button;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    state.slideProducts[slideIdx] = button.dataset.productId;
    state.slideThemes[slideIdx] = button.dataset.theme;

    if (slideIdx === state.activeSlide) {
      applyBannerTheme(button.dataset.theme);
    }

    if (imgEl) {
      imgEl.src = button.dataset.img;
      imgEl.alt = button.dataset.alt;
    }
    if (priceEl) {
      priceEl.textContent = button.dataset.price;
    }
    if (labelEl) {
      labelEl.textContent = button.dataset.label;
    }
    if (specEl && button.dataset.spec) {
      specEl.textContent = button.dataset.spec;
    }

    if (slideIdx === state.activeSlide) {
      triggerColorBurst(slideIdx);
      triggerHeroSpin(slideIdx);
    }
  }

  function resetHeroShoeTransform() {
    el.heroCarousel.classList.remove("is-tracking");
    el.heroSlides.forEach((slide) => {
      const img = slide.querySelector(".hero-shoe-img");
      const shadow = slide.querySelector(".hero-floor-shadow");
      if (img) {
        img.style.transform = "";
        img.style.filter = "";
      }
      if (shadow) {
        shadow.style.transform = "";
      }
    });
  }

  let heroAutoTimer = null;

  function restartHeroProgressBar() {
    if (!el.heroTimerFill) return;
    el.heroTimerFill.classList.remove("is-running");
    void el.heroTimerFill.offsetWidth;
    el.heroTimerFill.classList.add("is-running");
  }

  function startHeroAutoplay() {
    if (heroAutoTimer) {
      window.clearInterval(heroAutoTimer);
    }
    restartHeroProgressBar();
    heroAutoTimer = window.setInterval(() => {
      if (el.heroCarousel && el.heroCarousel.classList.contains("is-paused")) return;
      setHeroSlide(state.activeSlide + 1, true);
    }, 4500);
  }

  function pauseHeroAutoplay(paused) {
    if (!el.heroCarousel) return;
    el.heroCarousel.classList.toggle("is-paused", paused);
  }

  function initHeroCarouselAndParallax() {
    if (!el.heroCarousel || el.heroSlides.length === 0) return;
    triggerHeroSpin(0);
    startHeroAutoplay();

    el.heroPrevBtn.addEventListener("click", () => {
      flashButtonActive(el.heroPrevBtn);
      setHeroSlide(state.activeSlide - 1, true);
      startHeroAutoplay();
    });

    el.heroNextBtn.addEventListener("click", () => {
      flashButtonActive(el.heroNextBtn);
      setHeroSlide(state.activeSlide + 1, true);
      startHeroAutoplay();
    });

    el.heroDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        setHeroSlide(Number(dot.dataset.slideTarget), true);
        startHeroAutoplay();
      });
    });

    let scrollRafId = null;
    let lastScrollSlide = 0;

    function handleHeroTrackScroll() {
      scrollRafId = null;
      if (!el.heroScrollTrack || !el.heroCarousel) return;

      const rect = el.heroScrollTrack.getBoundingClientRect();
      const stickyOffset = 76;
      const carouselHeight = el.heroCarousel.offsetHeight || 550;
      const scrollableDistance = el.heroScrollTrack.offsetHeight - carouselHeight - stickyOffset;
      if (scrollableDistance <= 0) return;

      const scrolledIntoTrack = stickyOffset - rect.top;
      if (scrolledIntoTrack < 0 || scrolledIntoTrack > scrollableDistance) return;

      const progress = Math.min(1, Math.max(0, scrolledIntoTrack / scrollableDistance));
      const slideCount = el.heroSlides.length;
      const targetSlide = Math.min(slideCount - 1, Math.floor(progress * slideCount));

      if (targetSlide !== lastScrollSlide) {
        lastScrollSlide = targetSlide;
        if (targetSlide !== state.activeSlide) {
          setHeroSlide(targetSlide, true);
          startHeroAutoplay();
        }
      }
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!scrollRafId) {
          scrollRafId = window.requestAnimationFrame(handleHeroTrackScroll);
        }
      },
      { passive: true }
    );

    el.variantBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectSlideVariant(btn);
        restartHeroProgressBar();
        pauseHeroAutoplay(true);
      });
    });

    el.slideBuyBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const slideIdx = Number(btn.dataset.slideBuy);
        const productId = state.slideProducts[slideIdx];
        const product = PRODUCTS.find((p) => p.id === productId);
        if (product) {
          addToCart(product, 1);
          openCartDrawer();
        }
      });
    });

    el.slideQvBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        flashButtonActive(btn);
        const slideIdx = Number(btn.dataset.slideQv);
        openQuickView(state.slideProducts[slideIdx]);
      });
    });

    let rafId = null;
    let pointerX = 0;
    let pointerY = 0;

    function applyShoeParallax() {
      rafId = null;
      if (!state.spinComplete) return;
      if (window.matchMedia("(max-width: 767px)").matches) return;
      const activeSlideEl = el.heroSlides[state.activeSlide];
      if (!activeSlideEl) return;
      const shoeImg = activeSlideEl.querySelector(".hero-shoe-img");
      const floorShadow = activeSlideEl.querySelector(".hero-floor-shadow");
      if (!shoeImg) return;

      const translateX = pointerX * 22;
      const translateY = pointerY * 14;
      const rotateY = pointerX * 14;
      const rotateX = pointerY * -12;
      const shadowX = pointerX * -22;
      const shadowY = 26 - pointerY * 14;

      shoeImg.style.transform = `translate3d(${translateX.toFixed(1)}px, ${translateY.toFixed(1)}px, 0) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.06)`;
      shoeImg.style.filter = `drop-shadow(${shadowX.toFixed(1)}px ${shadowY.toFixed(1)}px 34px rgba(30, 27, 75, 0.28))`;

      if (floorShadow) {
        floorShadow.style.transform = `translateX(${(pointerX * -20).toFixed(1)}px) scale(${(1 - pointerY * 0.08).toFixed(2)})`;
      }
    }

    el.heroCarousel.addEventListener("mouseenter", () => {
      pauseHeroAutoplay(true);
    });

    el.heroCarousel.addEventListener("mousemove", (event) => {
      if (!state.spinComplete) return;
      if (window.matchMedia("(max-width: 767px)").matches) return;
      const rect = el.heroCarousel.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      el.heroCarousel.classList.add("is-tracking");

      if (!rafId) {
        rafId = window.requestAnimationFrame(applyShoeParallax);
      }
    });

    el.heroCarousel.addEventListener("mouseleave", () => {
      pauseHeroAutoplay(false);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      resetHeroShoeTransform();
    });
  }

  function updateOrbitalCenter(payload, animClass, badgeLabel) {
    state.activeOrbitalProductId = payload.productId;

    el.orbitalCenterImg.classList.remove(...CENTER_ANIM_CLASSES);
    void el.orbitalCenterImg.offsetWidth;
    el.orbitalCenterImg.src = payload.imgSrc;
    el.orbitalCenterImg.alt = payload.title;
    el.orbitalCenterImg.classList.add(animClass);

    el.orbitalInfoPanel.classList.remove("is-updating");
    void el.orbitalInfoPanel.offsetWidth;
    el.orbitalInfoPanel.classList.add("is-updating");

    el.orbitalAngleBadge.textContent = badgeLabel;
    el.orbitalProductTitle.textContent = payload.title;
    el.orbitalProductPrice.textContent = payload.price;
    el.orbitalProductCategory.textContent = payload.category;
    el.orbitalProductSpecs.textContent = payload.desc;

    if (payload.oldPrice) {
      el.orbitalOldPrice.textContent = payload.oldPrice;
      el.orbitalOldPrice.hidden = false;
    } else {
      el.orbitalOldPrice.hidden = true;
    }
  }

  function initOrbitalShowcase() {
    if (!el.orbitalRingStage || el.orbitalTabs.length === 0) return;
    el.orbitalTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        el.orbitalTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        el.orbitalNodes.forEach((n) => n.classList.remove("is-selected"));

        updateOrbitalCenter(
          {
            productId: tab.dataset.productId,
            imgSrc: tab.dataset.imgSrc,
            title: tab.dataset.title,
            category: tab.dataset.category,
            price: tab.dataset.price,
            oldPrice: tab.dataset.oldPrice,
            desc: tab.dataset.desc
          },
          tab.dataset.anim || "anim-spin-pop",
          "Hover ring to bloom 8 items · Click any satellite to preview"
        );
      });
    });

    el.orbitalNodes.forEach((node) => {
      node.addEventListener("mouseenter", () => {
        el.orbitalRingStage.classList.add("is-node-hovered");
      });

      node.addEventListener("mouseleave", () => {
        el.orbitalRingStage.classList.remove("is-node-hovered");
      });

      node.addEventListener("click", (event) => {
        event.stopPropagation();
        el.orbitalNodes.forEach((n) => n.classList.remove("is-selected"));
        node.classList.add("is-selected");
        updateOrbitalCenter(
          {
            productId: node.dataset.productId,
            imgSrc: node.dataset.orbitSrc,
            title: node.dataset.title,
            category: node.dataset.category,
            price: node.dataset.price,
            oldPrice: node.dataset.oldPrice,
            desc: node.dataset.desc
          },
          node.dataset.anim || "anim-swoop-in",
          `Selected Orbit Item · ${node.dataset.category}`
        );
      });

      node.addEventListener("dblclick", (event) => {
        event.stopPropagation();
        openQuickView(node.dataset.productId);
      });
    });

    if (el.orbitalBloomToggle) {
      el.orbitalBloomToggle.addEventListener("click", () => {
        const bloomed = el.orbitalRingStage.classList.toggle("is-bloomed");
        el.orbitalBloomToggle.setAttribute("aria-expanded", bloomed ? "true" : "false");
        el.orbitalBloomToggle.classList.toggle("is-active", bloomed);
      });
    }

    el.orbitalAddBtn.addEventListener("click", () => {
      const product = PRODUCTS.find((p) => p.id === state.activeOrbitalProductId);
      if (product) {
        addToCart(product, 1);
        openCartDrawer();
      }
    });

    el.orbitalQvBtn.addEventListener("click", () => {
      openQuickView(state.activeOrbitalProductId);
    });
  }

  function setCircleIndex(nextIdx) {
    const total = el.circleCards.length;
    if (!total) return;
    const prevIdx = state.circleIndex;
    state.circleIndex = ((nextIdx % total) + total) % total;

    el.circleCards.forEach((card, idx) => {
      let diff = idx - state.circleIndex;
      if (diff > Math.floor(total / 2)) diff -= total;
      if (diff < -Math.floor(total / 2)) diff += total;
      card.setAttribute("data-circle-offset", String(diff));
      card.classList.remove("is-pulsing", "is-zoomed", "is-entering-from-left", "is-entering-from-right");
      card.setAttribute("aria-hidden", diff === 0 ? "false" : "true");
    });

    const activeCard = el.circleCards[state.circleIndex];
    if (!activeCard) return;

    if (prevIdx !== state.circleIndex && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const enteredFromRight = (state.circleIndex - prevIdx + total) % total === 1;
      void activeCard.offsetWidth;
      activeCard.classList.add("is-pulsing", enteredFromRight ? "is-entering-from-right" : "is-entering-from-left");
      const clearEntranceAnimation = (event) => {
        if (event.target !== activeCard || !event.animationName.startsWith("centerCircleEnter")) return;
        activeCard.classList.remove("is-pulsing", "is-entering-from-left", "is-entering-from-right");
        activeCard.removeEventListener("animationend", clearEntranceAnimation);
      };
      activeCard.addEventListener("animationend", clearEntranceAnimation);
    }

    if (el.circleCaptionBar) {
      el.circleCaptionBar.classList.remove("is-updating");
      void el.circleCaptionBar.offsetWidth;
      el.circleCaptionBar.classList.add("is-updating");
      el.circleCaptionCategory.textContent = activeCard.dataset.category;
      el.circleCaptionTitle.textContent = activeCard.dataset.title;
      el.circleCaptionPrice.textContent = activeCard.dataset.price;
    }
  }

  function initCircleCarousel() {
    if (!el.circleStage || el.circleCards.length === 0) return;

    el.circleCards.forEach((card, idx) => {
      card.addEventListener("click", () => {
        if (idx === state.circleIndex) {
          card.classList.toggle("is-zoomed");
        } else {
          setCircleIndex(idx);
        }
      });

      card.addEventListener("pointermove", (event) => {
        if (card.dataset.circleOffset !== "0" || event.pointerType === "touch") return;
        window.requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width;
          const y = (event.clientY - rect.top) / rect.height;
          card.style.setProperty("--circle-tilt-x", `${(0.5 - y) * 32}deg`);
          card.style.setProperty("--circle-tilt-y", `${(x - 0.5) * 32}deg`);
        });
      });

      card.addEventListener("pointerleave", () => {
        card.style.removeProperty("--circle-tilt-x");
        card.style.removeProperty("--circle-tilt-y");
      });
    });

    setCircleIndex(2);

    el.circlePrevBtn.addEventListener("click", () => {
      setCircleIndex(state.circleIndex - 1);
    });

    el.circleNextBtn.addEventListener("click", () => {
      setCircleIndex(state.circleIndex + 1);
    });

    el.circleAddBtn.addEventListener("click", () => {
      const activeCard = el.circleCards[state.circleIndex];
      if (!activeCard) return;
      const product = PRODUCTS.find((p) => p.id === activeCard.dataset.productId);
      if (product) {
        flyBadgeToCart(el.circleAddBtn);
        addToCart(product, 1);
      }
    });

    el.circleQvBtn.addEventListener("click", () => {
      const activeCard = el.circleCards[state.circleIndex];
      if (!activeCard) return;
      openQuickView(activeCard.dataset.productId);
    });

    let dragStartX = null;
    el.circleStage.addEventListener("pointerdown", (event) => {
      dragStartX = event.clientX;
    });
    el.circleStage.addEventListener("pointerup", (event) => {
      if (dragStartX === null) return;
      const deltaX = event.clientX - dragStartX;
      dragStartX = null;
      if (Math.abs(deltaX) > 38) {
        setCircleIndex(deltaX < 0 ? state.circleIndex + 1 : state.circleIndex - 1);
      }
    });
  }

  function initPerimeterGallery() {
    if (!el.perimeterGallery || el.perimeterCards.length === 0) return;

    const trackInners = Array.from(el.perimeterGallery.querySelectorAll(".perimeter-track-inner"));
    trackInners.forEach((track) => {
      Array.from(track.children).forEach((card) => {
        const clone = card.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        clone.tabIndex = -1;
        track.appendChild(clone);
      });
    });
    el.perimeterCards = el.perimeterGallery.querySelectorAll(".perimeter-card");

    let galleryIsVisible = false;
    let refreshTimer = null;

    function applyPerimeterBloomVars() {
      el.perimeterCards.forEach((card, idx) => {
        card.style.setProperty("--refresh-delay", `${idx * 28}ms`);
        card.style.setProperty("--wave-delay", `${(idx % 16) * 42}ms`);
      });
    }

    function runPerimeterRefresh() {
      window.clearTimeout(refreshTimer);
      el.perimeterGallery.classList.remove("is-refreshing");
      void el.perimeterGallery.offsetWidth;
      el.perimeterGallery.classList.add("is-refreshing");
      refreshTimer = window.setTimeout(() => {
        el.perimeterGallery.classList.remove("is-refreshing");
      }, 1400);
    }

    applyPerimeterBloomVars();

    const pRectInit = el.perimeterGallery.getBoundingClientRect();
    galleryIsVisible = pRectInit.top < window.innerHeight * 0.94 && pRectInit.bottom > 40;
    if (galleryIsVisible) {
      runPerimeterRefresh();
    }

    if ("IntersectionObserver" in window) {
      const pObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !galleryIsVisible) {
              galleryIsVisible = true;
              runPerimeterRefresh();
            } else if (!entry.isIntersecting) {
              galleryIsVisible = false;
            }
          });
        },
        { threshold: 0.08 }
      );
      pObserver.observe(el.perimeterGallery);
    } else if (!galleryIsVisible) {
      runPerimeterRefresh();
    }

    function setPerimeterLivePreview(card) {
      if (!el.perimeterExploreBtn) return;
      if (!card) {
        el.perimeterExploreBtn.classList.remove("is-previewing");
        el.perimeterPillCategory.hidden = true;
        el.perimeterPillLabel.textContent = "Explore All 16 Pieces";
        el.perimeterPillPrice.hidden = true;
        return;
      }
      el.perimeterExploreBtn.classList.add("is-previewing");
      el.perimeterPillCategory.textContent = card.dataset.category || "";
      el.perimeterPillCategory.hidden = false;
      el.perimeterPillLabel.textContent = card.dataset.name || "";
      el.perimeterPillPrice.textContent = card.dataset.price || "";
      el.perimeterPillPrice.hidden = false;
    }

    el.perimeterCards.forEach((card) => {
      card.addEventListener("mouseenter", () => {
        setPerimeterLivePreview(card);
      });

      card.addEventListener("focus", () => {
        setPerimeterLivePreview(card);
      });

      card.addEventListener("mouseleave", () => {
        const hoveredCard = Array.from(el.perimeterCards).find((item) => item.matches(":hover"));
        setPerimeterLivePreview(hoveredCard || null);
      });

      card.addEventListener("blur", () => {
        setPerimeterLivePreview(null);
      });

      card.addEventListener("click", () => {
        openQuickView(card.dataset.productId);
      });
    });

    if (el.perimeterExploreBtn) {
      el.perimeterExploreBtn.addEventListener("click", () => {
        el.perimeterCards.forEach((card) => {
          card.classList.remove("is-waving");
          void card.offsetWidth;
          card.classList.add("is-waving");
        });
        window.setTimeout(() => {
          el.perimeterCards.forEach((card) => card.classList.remove("is-waving"));
          openQuickView("hero-aether-iridescent");
        }, 680);
      });
    }

    void trackInners[0].offsetWidth;
    const trackAnimations = trackInners.flatMap((track) => track.getAnimations());
    let marqueeSpeed = 1;
    let targetMarqueeSpeed = 1;
    let lastScrollY = window.scrollY;
    let lastScrollTime = performance.now();
    let speedFrameId = null;

    function updateTrackPhase() {
      trackInners.forEach((track) => {
        const loopWidth = Math.max(1, track.scrollWidth / 2);
        const phase = (window.scrollY * 0.045) % loopWidth;
        track.style.setProperty("--scroll-phase", `${phase.toFixed(1)}px`);
      });
    }

    function animateMarqueeSpeed() {
      speedFrameId = null;
      if (performance.now() - lastScrollTime > 100) targetMarqueeSpeed = 1;
      marqueeSpeed += (targetMarqueeSpeed - marqueeSpeed) * 0.16;
      trackAnimations.forEach((animation) => {
        animation.playbackRate = marqueeSpeed;
      });
      if (Math.abs(marqueeSpeed - targetMarqueeSpeed) > 0.02) {
        speedFrameId = window.requestAnimationFrame(animateMarqueeSpeed);
      }
    }

    function handleMarqueeScroll() {
      const now = performance.now();
      const elapsed = Math.max(16, now - lastScrollTime);
      const distance = Math.abs(window.scrollY - lastScrollY);
      const velocity = distance / elapsed;
      lastScrollY = window.scrollY;
      lastScrollTime = now;
      targetMarqueeSpeed = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 1
        : 1 + Math.min(velocity / 3, 2.2);
      updateTrackPhase();
      if (!speedFrameId) speedFrameId = window.requestAnimationFrame(animateMarqueeSpeed);
    }

    updateTrackPhase();
    window.addEventListener("scroll", handleMarqueeScroll, { passive: true });
    window.addEventListener("resize", updateTrackPhase);
  }

  function initReviewConcierge() {
    const stack = document.getElementById("review-card-stack");
    const cards = Array.from(document.querySelectorAll("[data-review-card]"));
    const prevButton = document.getElementById("review-prev-btn");
    const nextButton = document.getElementById("review-next-btn");
    const counterEl = document.getElementById("review-deck-counter");
    const progressFillEl = document.getElementById("review-progress-fill");
    if (stack && cards.length > 0) {
      function updateStack() {
        cards.forEach((card, index) => {
          const depth = (index - state.reviewIndex + cards.length) % cards.length;
          const active = depth === 0;
          card.dataset.depth = String(depth);
          card.classList.toggle("is-active", active);
          card.setAttribute("aria-hidden", "false");
          const selectButton = card.querySelector("[data-review-select]");
          if (selectButton) {
            selectButton.hidden = active;
            selectButton.tabIndex = active ? -1 : 0;
          }
          const helpfulButton = card.querySelector("[data-helpful-count]");
          if (helpfulButton) helpfulButton.tabIndex = active ? 0 : -1;
        });
        if (counterEl) {
          const cur = String(state.reviewIndex + 1).padStart(2, "0");
          const tot = String(cards.length).padStart(2, "0");
          counterEl.textContent = `${cur} / ${tot}`;
        }
        if (progressFillEl) {
          progressFillEl.style.width = `${((state.reviewIndex + 1) / cards.length) * 100}%`;
        }
      }

      function setReviewNavDisabled(disabled) {
        if (nextButton) nextButton.disabled = disabled;
        if (prevButton) prevButton.disabled = disabled;
      }

      function showStory(index) {
        if (state.reviewTransitioning || cards.length < 2) return;
        const nextIndex = (index + cards.length) % cards.length;
        if (nextIndex === state.reviewIndex) return;
        const leavingCard = cards[state.reviewIndex];
        state.reviewTransitioning = true;
        setReviewNavDisabled(true);
        leavingCard.classList.add("is-leaving");
        window.setTimeout(() => {
          state.reviewIndex = nextIndex;
          updateStack();
          window.setTimeout(() => {
            leavingCard.classList.remove("is-leaving");
            state.reviewTransitioning = false;
            setReviewNavDisabled(false);
          }, 80);
        }, 360);
      }

      updateStack();
      if (prevButton) prevButton.addEventListener("click", () => showStory(state.reviewIndex - 1));
      if (nextButton) nextButton.addEventListener("click", () => showStory(state.reviewIndex + 1));
      stack.addEventListener("click", (event) => {
        const selectButton = event.target.closest("[data-review-select]");
        if (selectButton) showStory(Number(selectButton.dataset.reviewSelect));

        const helpfulButton = event.target.closest("[data-helpful-count]");
        if (!helpfulButton) return;
        const storyIndex = helpfulButton.closest("[data-story-index]").dataset.storyIndex;
        const wasHelpful = state.reviewHelped.has(storyIndex);
        const count = Number(helpfulButton.dataset.helpfulCount) + (wasHelpful ? -1 : 1);
        helpfulButton.dataset.helpfulCount = String(count);
        helpfulButton.querySelector("span").textContent = String(count);
        helpfulButton.setAttribute("aria-pressed", String(!wasHelpful));
        if (wasHelpful) state.reviewHelped.delete(storyIndex);
        else state.reviewHelped.add(storyIndex);
      });

      let pointerStartX = 0;
      stack.addEventListener("pointerdown", (event) => {
        pointerStartX = event.clientX;
      });
      stack.addEventListener("pointerup", (event) => {
        const distance = event.clientX - pointerStartX;
        if (Math.abs(distance) < 48) return;
        showStory(state.reviewIndex + (distance < 0 ? 1 : -1));
      });
    }

    const topicButtons = Array.from(document.querySelectorAll("[data-concierge-topic]"));
    const questionButtons = Array.from(document.querySelectorAll("[data-question-id]"));
    const searchInput = document.getElementById("concierge-search-input");
    const answerScreen = document.getElementById("concierge-answer-screen");
    const answerQuestion = document.getElementById("concierge-answer-question");
    const answerText = document.getElementById("concierge-answer-text");
    const answerStats = document.getElementById("concierge-answer-stats");
    const answerCopy = {
      warranty: {
        question: "What warranty is included?",
        answer: "Eligible products include a one-year limited warranty covering manufacturing defects. Product-specific terms are listed with each item.",
        stats: ["1-Year Coverage", "Serialized Guarantee"]
      },
      "footwear-care": {
        question: "How should I care for footwear?",
        answer: "Brush away dry dirt, spot-clean with a soft damp cloth, and let footwear air-dry away from direct heat. Avoid machine washing to protect the knit and cushioning.",
        stats: ["Air-Dry Only", "Soft Brush & Cloth"]
      },
      "watch-care": {
        question: "How do I care for my watch?",
        answer: "Wipe the case with a soft cloth and follow the water-resistance guidance supplied with your specific model and strap. Have seals checked by a qualified watch specialist.",
        stats: ["316L Stainless", "Annual Seal Check"]
      },
      delivery: {
        question: "How fast is express delivery?",
        answer: "Express parcels usually arrive within 1–3 business days after dispatch. Tracking is shared as soon as your order leaves the studio.",
        stats: ["1–3 Business Days", "Insured Courier"]
      },
      "size-swap": {
        question: "Can I swap shoe sizes free?",
        answer: "Yes. Request a size exchange within 30 days of delivery and our team will arrange a complimentary size swap for unworn footwear.",
        stats: ["Free Size Swap", "30-Day Window"]
      },
      "water-resistant": {
        question: "Are materials water-resistant?",
        answer: "Resistance varies by product. Check the specifications on each item page; watches include their tested rating, while footwear and apparel should be kept within their care guidance.",
        stats: ["Lab-Tested Ratings", "10ATM Watch Case"]
      }
    };

    function activateQuestion(button) {
      if (!button || !answerScreen) return;
      state.activeConciergeQuestion = button.dataset.questionId;
      questionButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      const answer = answerCopy[state.activeConciergeQuestion];
      if (!answer) return;
      answerScreen.classList.add("is-changing");
      window.setTimeout(() => {
        answerQuestion.textContent = answer.question;
        answerText.textContent = answer.answer;
        if (answerStats) {
          answerStats.replaceChildren();
          (answer.stats || []).forEach((label) => {
            const badge = document.createElement("span");
            badge.className = "concierge-stat-badge";
            badge.textContent = label;
            answerStats.append(badge);
          });
        }
        answerScreen.classList.remove("is-changing");
      }, 120);
    }

    function filterConciergeQuestions() {
      const keyword = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const visibleQuestions = questionButtons.filter((button) => {
        const matchesTopic = state.activeConciergeTopic === "all" || button.dataset.questionTopic === state.activeConciergeTopic;
        const entry = answerCopy[button.dataset.questionId];
        const haystack = `${button.textContent} ${entry ? entry.answer : ""}`.toLowerCase();
        const matchesKeyword = keyword === "" || haystack.includes(keyword);
        const visible = matchesTopic && matchesKeyword;
        button.hidden = !visible;
        return visible;
      });
      if (visibleQuestions.length > 0 && !visibleQuestions.some((button) => button.dataset.questionId === state.activeConciergeQuestion)) {
        activateQuestion(visibleQuestions[0]);
      } else if (visibleQuestions.length === 0 && answerScreen) {
        answerQuestion.textContent = "No matching FAQ found";
        answerText.textContent = "Try clearing the filter or contact our 24/7 studio specialists below.";
        if (answerStats) answerStats.replaceChildren();
      }
    }

    function activateTopic(topic) {
      state.activeConciergeTopic = topic;
      topicButtons.forEach((button) => {
        const active = button.dataset.conciergeTopic === topic;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      filterConciergeQuestions();
    }

    topicButtons.forEach((button) => button.addEventListener("click", () => activateTopic(button.dataset.conciergeTopic)));
    questionButtons.forEach((button) => button.addEventListener("click", () => activateQuestion(button)));
    if (searchInput) {
      searchInput.addEventListener("input", filterConciergeQuestions);
    }
    activateTopic(state.activeConciergeTopic);
    activateQuestion(questionButtons.find((button) => button.dataset.questionId === state.activeConciergeQuestion));
    const contactBtn = document.getElementById("concierge-contact-btn");
    if (contactBtn) {
      contactBtn.addEventListener("click", openAccountModal);
    }

    if (el.reviewWriteOpenBtn && el.reviewWriteModal) {
      el.reviewWriteOpenBtn.addEventListener("click", () => openRewardModal(el.reviewWriteModal));
      el.reviewWriteForm.addEventListener("submit", (event) => {
        event.preventDefault();
        el.reviewWriteFeedback.textContent = "Thank you. Your story has been sent to our team for verification.";
        el.reviewWriteForm.reset();
      });
    }
  }

  function openRewardModal(modal, focusSelector = "[data-close-reward]") {
    if (!modal) return;
    document.querySelectorAll(".reward-backdrop").forEach((item) => {
      item.hidden = true;
    });
    modal.hidden = false;
    document.body.classList.add("reward-modal-open");
    const focusTarget = modal.querySelector(focusSelector);
    if (focusTarget) focusTarget.focus({ preventScroll: true });
  }

  function closeRewardModal(modal) {
    if (!modal) return;
    modal.hidden = true;
    const anotherRewardOpen = Array.from(document.querySelectorAll(".reward-backdrop")).some((item) => !item.hidden);
    if (!anotherRewardOpen) document.body.classList.remove("reward-modal-open");
  }

  function readSessionFlag(key) {
    try {
      return sessionStorage.getItem(key) === "1";
    } catch (error) {
      console.warn(`Unable to read session flag "${key}".`, error);
      return false;
    }
  }

  function writeSessionFlag(key) {
    try {
      sessionStorage.setItem(key, "1");
    } catch (error) {
      console.warn(`Unable to save session flag "${key}".`, error);
    }
  }

  function fallbackCopyText(text) {
    const copyField = document.createElement("textarea");
    copyField.value = text;
    copyField.setAttribute("readonly", "");
    copyField.className = "copy-fallback-field";
    document.body.append(copyField);
    copyField.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (error) {
      console.warn("Clipboard fallback could not copy the reward code.", error);
    }
    copyField.remove();
    if (copied) showToast(`${text} copied`);
    else showToast(`Copy this reward code: ${text}`);
  }

  async function copyRewardCode(code) {
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      fallbackCopyText(code);
      return;
    }
    try {
      await navigator.clipboard.writeText(code);
      showToast(`${code} copied`);
    } catch (error) {
      console.warn("Clipboard access was denied; trying the local copy fallback.", error);
      fallbackCopyText(code);
    }
  }

  function showExitThanks() {
    const anotherRewardOpen = Array.from(document.querySelectorAll(".reward-backdrop"))
      .some((modal) => modal !== el.exitThanksModal && !modal.hidden);
    if (!el.exitThanksModal || !el.exitThanksModal.hidden || anotherRewardOpen) return;
    if (readSessionFlag(EXIT_STORAGE_KEY)) return;
    writeSessionFlag(EXIT_STORAGE_KEY);
    el.exitCouponCode.textContent = state.activeCoupon || state.unlockedCoupons[0] || "WELCOME15";
    openRewardModal(el.exitThanksModal);
  }

  function createWheelConfetti() {
    el.wheelConfetti.replaceChildren();
    for (let index = 0; index < 18; index += 1) {
      const sparkle = document.createElement("span");
      sparkle.className = "confetti-sparkle";
      sparkle.textContent = index % 2 === 0 ? "✦" : "•";
      el.wheelConfetti.append(sparkle);
    }
    window.setTimeout(() => el.wheelConfetti.replaceChildren(), 1800);
  }

  function showWheelStep(stepName) {
    if (!el.wheelStepSpin || !el.wheelStepWin) return;
    const isWin = stepName === "win";
    el.wheelStepSpin.hidden = isWin;
    el.wheelStepWin.hidden = !isWin;
  }

  function spinRewardWheel() {
    if (state.wheelSpinning || !el.prizeWheel) return;
    const couponIndex = Math.floor(Math.random() * REWARD_COUPONS.length);
    const coupon = REWARD_COUPONS[couponIndex];
    const segmentCenter = (couponIndex * 45) + 22.5;
    const currentAngle = state.wheelRotation % 360;
    const alignment = (360 - segmentCenter - currentAngle + 360) % 360;
    const fullTurns = 4 + Math.floor(Math.random() * 2);
    const spinDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 4200;

    state.wheelSpinning = true;
    el.wheelSpinBtn.disabled = true;
    el.wheelSpinBtn.textContent = "SPINNING...";
    state.wheelRotation += (fullTurns * 360) + alignment;
    el.prizeWheel.style.transform = `rotate(${state.wheelRotation}deg)`;

    window.setTimeout(() => {
      state.wheelSpinning = false;
      el.wheelSpinBtn.disabled = false;
      el.wheelSpinBtn.textContent = "SPIN NOW";
      el.wheelResultTitle.textContent = coupon.winText || `You unlocked ${coupon.label}!`;
      el.wheelResultCode.textContent = coupon.code;
      state.lastWonCoupon = coupon.code;
      unlockCoupon(coupon.code);
      applyCoupon(coupon.code, false);
      showWheelStep("win");
      createWheelConfetti();
    }, spinDuration);
  }

  function initRewardExperience() {
    restoreRewardState();
    ["WELCOME15", "LAVENDER10"].forEach((starterCode) => {
      if (!state.unlockedCoupons.includes(starterCode)) {
        state.unlockedCoupons.push(starterCode);
      }
    });
    persistRewardState();
    renderSavedCoupons();

    document.querySelectorAll("[data-open-wheel]").forEach((button) => {
      button.addEventListener("click", () => {
        closeMobileDrawer();
        showWheelStep("spin");
        openRewardModal(el.wheelModal, "#wheel-spin-btn");
      });
    });
    document.querySelectorAll("[data-open-welcome]").forEach((button) => {
      button.addEventListener("click", () => {
        closeMobileDrawer();
        openRewardModal(el.welcomeModal);
      });
    });

    if (el.welcomeCopyApplyBtn) {
      el.welcomeCopyApplyBtn.addEventListener("click", async () => {
        await copyRewardCode("WELCOME15");
        applyCoupon("WELCOME15", false);
        closeRewardModal(el.welcomeModal);
        openCartDrawer();
        showToast("Coupon WELCOME15 Applied to Your Cart!");
      });
    }
    if (el.welcomeSpinBtn) {
      el.welcomeSpinBtn.addEventListener("click", () => {
        closeRewardModal(el.welcomeModal);
        showWheelStep("spin");
        openRewardModal(el.wheelModal, "#wheel-spin-btn");
      });
    }
    if (el.welcomeExploreBtn) {
      el.welcomeExploreBtn.addEventListener("click", () => closeRewardModal(el.welcomeModal));
    }
    if (el.wheelSpinBtn) el.wheelSpinBtn.addEventListener("click", spinRewardWheel);
    if (el.wheelCopyBtn) {
      el.wheelCopyBtn.addEventListener("click", async () => {
        const code = el.wheelResultCode.textContent.trim();
        await copyRewardCode(code);
        const originalLabel = el.wheelCopyBtn.textContent;
        el.wheelCopyBtn.textContent = "Copied! ✓";
        window.setTimeout(() => {
          el.wheelCopyBtn.textContent = originalLabel;
        }, 1800);
      });
    }
    if (el.wheelApplyShopBtn) {
      el.wheelApplyShopBtn.addEventListener("click", () => {
        const code = el.wheelResultCode.textContent.trim() || state.lastWonCoupon;
        if (code) {
          applyCoupon(code, false);
        }
        closeRewardModal(el.wheelModal);
        showToast(`Coupon ${code} Applied to Your Cart!`);
      });
    }
    if (el.wheelSpinAgainBtn) {
      el.wheelSpinAgainBtn.addEventListener("click", () => {
        showWheelStep("spin");
        if (el.wheelSpinBtn) el.wheelSpinBtn.focus({ preventScroll: true });
      });
    }
    if (el.exitContinueBtn) el.exitContinueBtn.addEventListener("click", () => closeRewardModal(el.exitThanksModal));
    if (el.exitThanksOpenBtn) el.exitThanksOpenBtn.addEventListener("click", showExitThanks);

    document.querySelectorAll("[data-close-reward]").forEach((button) => {
      button.addEventListener("click", () => closeRewardModal(button.closest(".reward-backdrop")));
    });
    document.querySelectorAll(".reward-backdrop").forEach((modal) => {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) closeRewardModal(modal);
      });
    });

    document.querySelectorAll("[data-exit-rating]").forEach((button) => {
      button.addEventListener("click", () => {
        document.querySelectorAll("[data-exit-rating]").forEach((item) => item.classList.toggle("is-selected", item === button));
        if (el.exitRatingFeedback) el.exitRatingFeedback.textContent = `Thanks for sharing: ${button.dataset.exitRating}.`;
      });
    });

    document.addEventListener("mouseleave", (event) => {
      if (event.clientY <= 0) showExitThanks();
    });

    if (el.cartCouponForm) {
      el.cartCouponForm.addEventListener("submit", (event) => {
        event.preventDefault();
        applyCoupon(el.cartCouponInput.value);
      });
    }
    if (el.savedCoupons) {
      el.savedCoupons.addEventListener("click", (event) => {
        const couponButton = event.target.closest("[data-apply-coupon]");
        if (couponButton) applyCoupon(couponButton.dataset.applyCoupon);
      });
    }
    if (el.couponClearBtn) {
      el.couponClearBtn.addEventListener("click", clearCoupon);
    }

    if (el.welcomeModal && !readSessionFlag(WELCOME_STORAGE_KEY)) {
      writeSessionFlag(WELCOME_STORAGE_KEY);
      window.setTimeout(() => openRewardModal(el.welcomeModal), 600);
    }
  }

  function closeTheaterModal() {
    if (!el.theaterModal) return;
    el.theaterModal.hidden = true;
    el.theaterVideoPlayer.pause();
  }

  function openTheaterModal() {
    const activeCard = el.cinemaCards[state.cinemaIndex];
    if (!activeCard || !el.theaterModal) return;

    const srcTag = activeCard.querySelector("source");
    const vidTag = activeCard.querySelector("video");
    const fallImg = activeCard.querySelector(".cinema-kinetic-product");

    el.theaterMaterial.textContent = activeCard.dataset.material;
    el.theaterTitle.textContent = activeCard.dataset.title;
    el.theaterPrice.textContent = activeCard.dataset.price;

    if (fallImg) {
      el.theaterFallbackImg.src = fallImg.src;
    }

    el.theaterStage.classList.add("is-video-fallback");
    if (srcTag && vidTag) {
      el.theaterVideoPlayer.poster = vidTag.poster;
      el.theaterVideoSource.src = srcTag.getAttribute("src");
      el.theaterVideoPlayer.load();
      el.theaterVideoPlayer.play().catch(() => {});
    }

    el.theaterModal.hidden = false;
  }

  function setCinemaIndex(nextIdx) {
    const total = el.cinemaCards.length;
    if (!total) return;
    state.cinemaIndex = ((nextIdx % total) + total) % total;

    el.cinemaCards.forEach((card, idx) => {
      let diff = idx - state.cinemaIndex;
      if (diff > 2) diff -= total;
      if (diff < -2) diff += total;
      card.setAttribute("data-offset", String(diff));
      card.setAttribute("aria-hidden", diff === 0 ? "false" : "true");
    });

    const activeCard = el.cinemaCards[state.cinemaIndex];
    if (activeCard && el.cinemaLiveBar) {
      el.cinemaLiveBar.classList.remove("is-updating");
      void el.cinemaLiveBar.offsetWidth;
      el.cinemaLiveBar.classList.add("is-updating");
      el.cinemaLiveMaterial.textContent = activeCard.dataset.material;
      el.cinemaLiveTitle.textContent = activeCard.dataset.title;
      el.cinemaLivePrice.textContent = activeCard.dataset.price;
    }
  }

  function initCinemaCarousel() {
    if (!el.cinemaStage || el.cinemaCards.length === 0) return;

    el.cinemaCards.forEach((card, idx) => {
      bindVideoFallback(card.querySelector(".cinema-video"), card);
      card.addEventListener("click", () => {
        if (idx === state.cinemaIndex) {
          openTheaterModal();
        } else {
          setCinemaIndex(idx);
        }
      });
    });

    bindVideoFallback(el.theaterVideoPlayer, el.theaterStage);
    setCinemaIndex(0);

    el.cinemaPrevBtn.addEventListener("click", () => {
      setCinemaIndex(state.cinemaIndex - 1);
    });

    el.cinemaNextBtn.addEventListener("click", () => {
      setCinemaIndex(state.cinemaIndex + 1);
    });

    el.cinemaTheaterBtn.addEventListener("click", openTheaterModal);
    el.theaterCloseBtn.addEventListener("click", closeTheaterModal);
    el.theaterModal.addEventListener("click", (event) => {
      if (event.target === el.theaterModal) closeTheaterModal();
    });

    const addCurrentCinemaProduct = () => {
      const activeCard = el.cinemaCards[state.cinemaIndex];
      if (!activeCard) return;
      const product = PRODUCTS.find((p) => p.id === activeCard.dataset.productId);
      if (product) {
        addToCart(product, 1);
        closeTheaterModal();
        openCartDrawer();
      }
    };

    el.cinemaAddBtn.addEventListener("click", addCurrentCinemaProduct);
    el.theaterAddBtn.addEventListener("click", addCurrentCinemaProduct);

    let cinemaPaused = false;
    window.setInterval(() => {
      if (cinemaPaused || (el.theaterModal && !el.theaterModal.hidden)) return;
      setCinemaIndex(state.cinemaIndex + 1);
    }, 5500);

    el.cinemaStage.addEventListener("mouseenter", () => {
      cinemaPaused = true;
    });
    el.cinemaStage.addEventListener("mouseleave", () => {
      cinemaPaused = false;
    });

    let dragStartX = null;
    el.cinemaStage.addEventListener("pointerdown", (event) => {
      dragStartX = event.clientX;
    });
    el.cinemaStage.addEventListener("pointerup", (event) => {
      if (dragStartX === null) return;
      const deltaX = event.clientX - dragStartX;
      dragStartX = null;
      if (Math.abs(deltaX) > 42) {
        setCinemaIndex(deltaX < 0 ? state.cinemaIndex + 1 : state.cinemaIndex - 1);
      }
    });
  }

  function bindVideoFallback(videoEl, containerEl) {
    if (!videoEl || !containerEl) return;
    videoEl.addEventListener("canplay", () => {
      containerEl.classList.remove("is-video-fallback");
    });
    videoEl.addEventListener("playing", () => {
      containerEl.classList.remove("is-video-fallback");
    });
    videoEl.addEventListener("error", () => {
      containerEl.classList.add("is-video-fallback");
    });
    const srcEl = videoEl.querySelector("source");
    if (srcEl) {
      srcEl.addEventListener("error", () => {
        containerEl.classList.add("is-video-fallback");
      });
    }
  }

  function updateMotionModalProduct(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    state.motionProduct = product;
    el.mmFallbackImg.src = product.image;
    el.mmCategory.textContent = product.category;
    el.mmTitle.textContent = product.title;
    el.mmPrice.textContent = `$${product.price}`;
    if (product.mrp) {
      el.mmMrp.textContent = `$${product.mrp}`;
      el.mmMrp.hidden = false;
    } else {
      el.mmMrp.hidden = true;
    }
    el.mmDescription.textContent = product.description;
  }

  function openMotionModal(motionIdx) {
    const motionData = MOTION_ITEMS[motionIdx];
    if (!motionData) return;

    state.motionQty = 1;
    el.mmQtyValue.textContent = "1";
    el.mmCodeLabel.textContent = motionData.code;
    el.mmVideoStage.style.backgroundColor = motionData.tone;
    el.mmVideoStage.classList.add("is-video-fallback");

    el.mmVideoPlayer.poster = motionData.poster;
    el.mmVideoSource.src = motionData.video;
    el.mmVideoPlayer.load();

    updateMotionModalProduct(motionData.productId);

    el.mmColorOptions.innerHTML = motionData.variants
      .map(
        (v, idx) => `
          <button type="button" class="variant-btn ${idx === 0 ? "is-active" : ""}" data-mm-variant="${v.productId}">
            <span>${v.label}</span>
          </button>
        `
      )
      .join("");

    el.motionModal.hidden = false;
  }

  function closeMotionModal() {
    if (!el.motionModal) return;
    el.motionModal.hidden = true;
  }

  function initMotionGallery() {
    if (el.motionTiles.length === 0 || !el.motionModal) return;
    el.motionTiles.forEach((tile) => {
      const videoEl = tile.querySelector(".motion-video");
      bindVideoFallback(videoEl, tile);

      tile.addEventListener("mouseenter", () => {
        if (videoEl && !tile.classList.contains("is-video-fallback")) {
          videoEl.playbackRate = 1.25;
        }
      });

      tile.addEventListener("mouseleave", () => {
        if (videoEl && !tile.classList.contains("is-video-fallback")) {
          videoEl.playbackRate = 1.0;
        }
      });

      tile.addEventListener("click", () => {
        openMotionModal(Number(tile.dataset.motionIndex));
      });
    });

    bindVideoFallback(el.mmVideoPlayer, el.mmVideoStage);

    el.mmColorOptions.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-mm-variant]");
      if (!btn) return;
      el.mmColorOptions.querySelectorAll(".variant-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      updateMotionModalProduct(btn.dataset.mmVariant);
    });

    el.mmCloseBtn.addEventListener("click", closeMotionModal);
    el.motionModal.addEventListener("click", (event) => {
      if (event.target === el.motionModal) closeMotionModal();
    });

    el.mmQtyMinus.addEventListener("click", () => {
      state.motionQty = Math.max(1, state.motionQty - 1);
      el.mmQtyValue.textContent = String(state.motionQty);
    });

    el.mmQtyPlus.addEventListener("click", () => {
      state.motionQty = Math.min(10, state.motionQty + 1);
      el.mmQtyValue.textContent = String(state.motionQty);
    });

    el.mmAddBtn.addEventListener("click", () => {
      if (!state.motionProduct) return;
      addToCart(state.motionProduct, state.motionQty);
      closeMotionModal();
      openCartDrawer();
    });
  }

  function getFilteredProducts() {
    const query = state.searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      if (!query && !state.dealsOnly && !item.featuredObj) {
        return false;
      }
      if (state.dealsOnly && !item.mrp) {
        return false;
      }
      if (state.activeCategory !== "All" && item.category !== state.activeCategory) {
        return false;
      }
      if (query !== "") {
        const hay = `${item.title} ${item.category} ${item.description}`.toLowerCase();
        if (!hay.includes(query)) {
          return false;
        }
      }
      return true;
    });
  }

  let featuredRevealObserver = null;
  const catalogSectionEl = document.getElementById("catalog-section");

  function isCatalogInViewport() {
    if (!catalogSectionEl) return true;
    const rect = catalogSectionEl.getBoundingClientRect();
    return rect.top < window.innerHeight * 0.96 && rect.bottom > 40;
  }

  function isCatalogOutsideViewport() {
    if (!catalogSectionEl) return false;
    const rect = catalogSectionEl.getBoundingClientRect();
    return rect.top > window.innerHeight + 120 || rect.bottom < -120;
  }

  function revealFeaturedCards() {
    const cards = el.productGrid.querySelectorAll(".product-card");
    if (!cards.length) return;
    state.catalogRevealed = true;
    cards.forEach((card) => {
      card.classList.remove("is-reveal-pending", "is-revealed");
    });
    void el.productGrid.offsetWidth;
    cards.forEach((card) => {
      card.classList.add("is-revealed");
    });
  }

  function resetFeaturedCardsPending() {
    const cards = el.productGrid.querySelectorAll(".product-card");
    if (!cards.length) return;
    state.catalogRevealed = false;
    cards.forEach((card) => {
      card.classList.remove("is-revealed");
      card.classList.add("is-reveal-pending");
    });
  }

  function syncCatalogSectionReveal() {
    if (isCatalogInViewport()) {
      if (!state.catalogRevealed) {
        revealFeaturedCards();
      }
    } else if (isCatalogOutsideViewport()) {
      if (state.catalogRevealed) {
        resetFeaturedCardsPending();
      }
    }
  }

  function observeFeaturedCards() {
    const cards = el.productGrid.querySelectorAll(".product-card");
    if (!cards.length) return;

    if (isCatalogInViewport()) {
      revealFeaturedCards();
    } else {
      resetFeaturedCardsPending();
    }

    if (!featuredRevealObserver && catalogSectionEl) {
      if ("IntersectionObserver" in window) {
        featuredRevealObserver = new IntersectionObserver(
          () => {
            syncCatalogSectionReveal();
          },
          { threshold: [0, 0.05] }
        );
        featuredRevealObserver.observe(catalogSectionEl);
      }

      let catalogScrollRaf = null;
      window.addEventListener(
        "scroll",
        () => {
          if (!catalogScrollRaf) {
            catalogScrollRaf = window.requestAnimationFrame(() => {
              catalogScrollRaf = null;
              syncCatalogSectionReveal();
            });
          }
        },
        { passive: true }
      );

      window.addEventListener("hashchange", syncCatalogSectionReveal);
      window.addEventListener("load", syncCatalogSectionReveal);
    }
  }

  function renderCatalog() {
    if (!el.productGrid) return;
    const list = getFilteredProducts();
    el.productGrid.classList.toggle("is-list-view", state.viewMode === "list");

    const hasFilters = state.activeCategory !== "All" || state.dealsOnly || state.searchQuery.trim() !== "";
    el.statusBar.hidden = !hasFilters;
    if (hasFilters) {
      const parts = [];
      if (state.dealsOnly) parts.push("Deals");
      if (state.activeCategory !== "All") parts.push(state.activeCategory);
      if (state.searchQuery.trim()) parts.push(`"${state.searchQuery.trim()}"`);
      el.statusText.textContent = `Showing ${list.length} product${list.length === 1 ? "" : "s"} for ${parts.join(" · ")}`;
    }

    if (list.length === 0) {
      el.productGrid.innerHTML = `
        <div class="empty-state-card">
          <h3 class="empty-state-title">No matching objects found</h3>
          <p class="empty-state-copy">Try adjusting your category filter or clearing the search query.</p>
          <button type="button" class="btn-crimson" id="empty-reset-btn">Reset Filters</button>
        </div>
      `;
      const emptyReset = document.getElementById("empty-reset-btn");
      if (emptyReset) {
        emptyReset.addEventListener("click", resetFilters);
      }
      return;
    }

    el.productGrid.classList.add("is-reflowing");
    el.productGrid.innerHTML = list
      .map((item, idx) => {
        const mrpHtml = item.mrp ? `<span class="product-mrp">$${item.mrp}</span>` : "";
        const badgeHtml = item.badge ? `<span class="product-sale-badge">${item.badge}</span>` : "";
        const primarySrc = item.featuredImage || item.image;
        const altSrc = item.altImage || item.image;
        const colDelay = (idx % 4) * 90;
        return `
          <article class="product-card featured-obj-card" data-product-id="${item.id}" style="--col-delay: ${colDelay}ms">
            <div class="product-media" data-quick-view="${item.id}">
              <span class="product-sheen" aria-hidden="true"></span>
              ${badgeHtml}
              <img src="${primarySrc}" alt="${item.title}" class="product-card-img" loading="lazy" width="320" height="320">
              <img src="${altSrc}" alt="" class="featured-obj-alt-img" loading="lazy" width="68" height="68" aria-hidden="true">
              <div class="quick-add-bar">
                <button type="button" class="quick-add-btn" data-quick-add="${item.id}">Quick Add + &middot; $${item.price}</button>
              </div>
            </div>
            <div class="product-body">
              <span class="product-category-tag">${item.category}</span>
              <h3 class="product-title" data-quick-view="${item.id}">${item.title}</h3>
              <p class="product-list-desc">${item.description}</p>
              <div class="product-rating">
                <span class="star-rating" aria-label="Rated ${item.rating} out of 5">${renderStars(item.rating)}</span>
                <span>${item.rating} (${item.reviews})</span>
              </div>
              <div class="product-price-row">
                <span class="product-price">$${item.price}</span>
                ${mrpHtml}
                <a href="product-detail.html?id=${item.id}" class="product-detail-link" data-product-link="${item.id}">Full Specs &rarr;</a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    window.requestAnimationFrame(() => {
      el.productGrid.classList.remove("is-reflowing");
      observeFeaturedCards();
    });
  }

  function updateFilterPillIndicator() {
    if (!el.filterPillIndicator || !el.filterTabsWrap) return;
    const activeTab = el.filterTabsWrap.querySelector(".filter-tab.is-active") || el.filterTabs[0];
    if (!activeTab) return;
    el.filterPillIndicator.style.width = `${activeTab.offsetWidth}px`;
    el.filterPillIndicator.style.transform = `translateX(${activeTab.offsetLeft}px)`;
  }

  function flyBadgeToCart(sourceEl) {
    if (!sourceEl || !el.cartOpenBtn) return;
    const srcRect = sourceEl.getBoundingClientRect();
    const dstRect = el.cartOpenBtn.getBoundingClientRect();

    const dot = document.createElement("span");
    dot.className = "fly-cart-pulse";
    dot.textContent = "+1";
    dot.style.left = `${srcRect.left + srcRect.width / 2 - 12}px`;
    dot.style.top = `${srcRect.top + srcRect.height / 2 - 12}px`;
    document.body.appendChild(dot);

    const dx = dstRect.left + dstRect.width / 2 - (srcRect.left + srcRect.width / 2);
    const dy = dstRect.top + dstRect.height / 2 - (srcRect.top + srcRect.height / 2);

    window.requestAnimationFrame(() => {
      dot.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(0.45)`;
      dot.style.opacity = "0";
    });

    window.setTimeout(() => {
      dot.remove();
      el.cartOpenBtn.classList.remove("is-pulsing");
      void el.cartOpenBtn.offsetWidth;
      el.cartOpenBtn.classList.add("is-pulsing");
    }, 520);
  }

  function setCategoryFilter(category, dealsOnly = false) {
    state.activeCategory = category;
    state.dealsOnly = dealsOnly;
    el.filterTabs.forEach((tab) => {
      const active = !dealsOnly && tab.dataset.category === category;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
    updateFilterPillIndicator();
    el.navFilterLinks.forEach((link) => {
      const target = link.dataset.navFilter;
      const isActive = (dealsOnly && target === "Deals") || (!dealsOnly && target === category);
      link.classList.toggle("is-active", isActive);
    });
    renderCatalog();
  }

  function resetFilters() {
    state.searchQuery = "";
    if (el.searchInput) el.searchInput.value = "";
    if (el.searchClearBtn) el.searchClearBtn.hidden = true;
    setCategoryFilter("All", false);
  }

  function persistCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
    } catch (error) {
      console.warn("Unable to save cart.", error);
    }
  }

  function restoreCart() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        state.cart = parsed.filter((item) => item && item.id && item.qty > 0);
      }
    } catch (error) {
      console.warn("Unable to restore cart.", error);
    }
  }

  function getWishlist() {
    try {
      const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveWishlist(list) {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(list));
    } catch (error) {
      console.warn("Unable to save wishlist.", error);
    }
  }

  function isWishlisted(productId) {
    return getWishlist().includes(productId);
  }

  function toggleWishlist(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    const list = getWishlist();
    const idx = list.indexOf(productId);
    let added = false;
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.push(productId);
      added = true;
    }
    saveWishlist(list);
    if (product) {
      showToast(added ? `Saved ${product.title} to Wishlist` : `Removed ${product.title} from Wishlist`);
    }
    return added;
  }

  function addToCart(productObj, qty = 1) {
    const existing = state.cart.find((c) => c.id === productObj.id && (c.variant || "") === (productObj.variant || ""));
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        id: productObj.id,
        title: productObj.title,
        category: productObj.category,
        price: productObj.price,
        image: productObj.image,
        variant: productObj.variant || "",
        qty
      });
    }
    persistCart();
    renderCart();
    window.dispatchEvent(new CustomEvent("velora:cartchange", { detail: { cart: state.cart } }));
    showToast(`Added ${productObj.title} to your bag`);
  }

  function updateCartQty(id, delta) {
    const item = state.cart.find((c) => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((c) => c.id !== id);
    }
    persistCart();
    renderCart();
    window.dispatchEvent(new CustomEvent("velora:cartchange", { detail: { cart: state.cart } }));
  }

  function removeCartItem(id) {
    state.cart = state.cart.filter((c) => c.id !== id);
    persistCart();
    renderCart();
    window.dispatchEvent(new CustomEvent("velora:cartchange", { detail: { cart: state.cart } }));
  }

  function getRewardCoupon(code) {
    return REWARD_COUPONS.find((coupon) => coupon.code === code);
  }

  function persistRewardState() {
    const payload = JSON.stringify({
      activeCoupon: state.activeCoupon,
      unlockedCoupons: state.unlockedCoupons
    });
    try {
      sessionStorage.setItem(REWARD_STORAGE_KEY, payload);
      localStorage.setItem(REWARD_STORAGE_KEY, payload);
    } catch (error) {
      console.warn("Unable to save rewards for this browser session.", error);
    }
  }

  function restoreRewardState() {
    try {
      const saved = sessionStorage.getItem(REWARD_STORAGE_KEY) || localStorage.getItem(REWARD_STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved);
      if (!parsed || !Array.isArray(parsed.unlockedCoupons)) return;
      state.unlockedCoupons = parsed.unlockedCoupons.filter((code) => Boolean(getRewardCoupon(code)));
      state.activeCoupon = getRewardCoupon(parsed.activeCoupon) ? parsed.activeCoupon : "";
    } catch (error) {
      console.warn("Unable to restore rewards for this browser session.", error);
    }
  }

  function unlockCoupon(code) {
    if (!getRewardCoupon(code) || state.unlockedCoupons.includes(code)) return;
    state.unlockedCoupons.push(code);
    persistRewardState();
    renderSavedCoupons();
  }

  function renderSavedCoupons() {
    if (!el.savedCoupons) return;
    el.savedCoupons.replaceChildren();
    state.unlockedCoupons.forEach((code) => {
      const coupon = getRewardCoupon(code);
      if (!coupon) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "saved-coupon-pill";
      button.dataset.applyCoupon = code;
      button.textContent = code;
      button.title = coupon.label;
      button.setAttribute("aria-pressed", String(state.activeCoupon === code));
      el.savedCoupons.append(button);
    });
    if (el.couponClearBtn) {
      el.couponClearBtn.hidden = !state.activeCoupon;
    }
  }

  function clearCoupon() {
    if (!state.activeCoupon) return;
    const removed = state.activeCoupon;
    state.activeCoupon = "";
    persistRewardState();
    if (el.cartCouponInput) el.cartCouponInput.value = "";
    if (el.couponFeedback) el.couponFeedback.textContent = `Removed coupon ${removed}.`;
    renderCart();
    window.dispatchEvent(new CustomEvent("velora:cartchange", { detail: { cart: state.cart } }));
    showToast(`Coupon ${removed} removed`);
  }

  function applyCoupon(code, announce = true) {
    const normalizedCode = String(code || "").trim().toUpperCase();
    const coupon = getRewardCoupon(normalizedCode);
    if (!coupon) {
      if (el.couponFeedback) el.couponFeedback.textContent = "That code isn't in our reward list. Check the spelling and try again.";
      if (announce) showToast("Coupon code not recognized");
      return false;
    }

    state.activeCoupon = coupon.code;
    unlockCoupon(coupon.code);
    persistRewardState();
    if (el.cartCouponInput) el.cartCouponInput.value = coupon.code;
    if (el.couponFeedback) el.couponFeedback.textContent = `${coupon.code} applied: ${coupon.label}.`;
    renderCart();
    window.dispatchEvent(new CustomEvent("velora:cartchange", { detail: { cart: state.cart } }));
    if (announce) showToast(`Coupon ${coupon.code} Applied to Your Cart!`);
    return true;
  }

  function getCartTotals(subtotal) {
    const coupon = getRewardCoupon(state.activeCoupon);
    let couponSavings = 0;
    let shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : (subtotal > 0 ? STANDARD_SHIPPING_COST : 0);

    if (coupon?.type === "percent") {
      couponSavings = Math.round(subtotal * (coupon.amount / 100) * 100) / 100;
    } else if (coupon?.type === "credit") {
      couponSavings = Math.min(subtotal, coupon.amount);
    }

    if (coupon?.type === "shipping") shipping = 0;
    return {
      coupon,
      couponSavings,
      shipping,
      shippingSavings: coupon?.type === "shipping" && subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD ? STANDARD_SHIPPING_COST : 0,
      total: Math.max(0, subtotal - couponSavings) + shipping
    };
  }

  function renderCart() {
    if (!el.cartDrawer) return;
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const totals = getCartTotals(subtotal);
    const totalSavings = totals.couponSavings + totals.shippingSavings;

    el.cartCountBadge.textContent = String(totalCount);
    el.cartDrawerCount.textContent = String(totalCount);
    el.cartSubtotal.textContent = formatMoney(subtotal);
    el.cartDiscountLabel.textContent = totals.coupon ? `${totals.coupon.code} savings` : "Savings";
    el.cartDiscountValue.textContent = totals.coupon?.type === "service"
      ? "Free returns"
      : (totalSavings > 0 ? `−${formatMoney(totalSavings)}` : formatMoney(0));
    el.cartTotal.textContent = formatMoney(totals.total);
    renderSavedCoupons();

    const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
    el.shippingFill.style.width = `${progress}%`;

    if (totals.coupon?.type === "shipping" && totalCount > 0 && subtotal < FREE_SHIPPING_THRESHOLD) {
      el.shippingMeterText.textContent = "FREESHIP reward applied to this order";
      el.cartShippingLabel.textContent = "Free Express (FREESHIP)";
    } else if (subtotal >= FREE_SHIPPING_THRESHOLD) {
      el.shippingMeterText.textContent = "Unlocked: Free Express Shipping applied";
      el.cartShippingLabel.textContent = "Free Express";
    } else {
      const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
      el.shippingMeterText.textContent = `Add ${formatMoney(remaining)} more for Free Express Shipping`;
      el.cartShippingLabel.textContent = totalCount > 0 ? formatMoney(totals.shipping) + " Standard" : "Calculated at checkout";
    }

    if (state.cart.length === 0) {
      el.cartItemsBody.innerHTML = `<p class="cart-empty">Your bag is currently empty. Explore the collection to add items.</p>`;
      el.checkoutBtn.disabled = true;
      return;
    }

    el.checkoutBtn.disabled = false;
    el.cartItemsBody.innerHTML = state.cart
      .map(
        (item) => `
          <div class="cart-row" data-cart-id="${item.id}">
            <img src="${item.image}" alt="${item.title}" class="cart-thumb" width="72" height="72">
            <div class="cart-row-info">
              <div class="cart-row-title">${item.title}</div>
              <div class="cart-row-meta">${item.category} &middot; ${formatMoney(item.price)}</div>
              <div class="cart-row-controls">
                <div class="qty-stepper">
                  <button type="button" class="qty-btn" data-cart-dec="${item.id}" aria-label="Decrease quantity">&minus;</button>
                  <span class="qty-value">${item.qty}</span>
                  <button type="button" class="qty-btn" data-cart-inc="${item.id}" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="cart-remove-btn" data-cart-remove="${item.id}">Remove</button>
              </div>
            </div>
          </div>
        `
      )
      .join("");
  }

  function openCartDrawer() {
    closeMobileDrawer();
    el.drawerBackdrop.hidden = false;
    el.cartDrawer.classList.add("is-open");
    el.cartDrawer.setAttribute("aria-hidden", "false");
    el.cartOpenBtn.setAttribute("aria-expanded", "true");
  }

  function closeCartDrawer() {
    el.cartDrawer.classList.remove("is-open");
    el.cartDrawer.setAttribute("aria-hidden", "true");
    el.cartOpenBtn.setAttribute("aria-expanded", "false");
    if (!el.mobileDrawer.classList.contains("is-open")) {
      el.drawerBackdrop.hidden = true;
    }
  }

  function openMobileDrawer() {
    closeCartDrawer();
    el.drawerBackdrop.hidden = false;
    el.mobileDrawer.classList.add("is-open");
    el.mobileDrawer.setAttribute("aria-hidden", "false");
    el.mobileMenuToggle.setAttribute("aria-expanded", "true");
  }

  function closeMobileDrawer() {
    el.mobileDrawer.classList.remove("is-open");
    el.mobileDrawer.setAttribute("aria-hidden", "true");
    el.mobileMenuToggle.setAttribute("aria-expanded", "false");
    if (!el.cartDrawer.classList.contains("is-open")) {
      el.drawerBackdrop.hidden = true;
    }
  }

  function openQuickView(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product || !el.quickViewModal) return;

    try {
      localStorage.setItem(SELECTED_PRODUCT_KEY, product.id);
    } catch {
      /* storage optional */
    }
    state.quickViewProduct = product;
    state.quickViewQty = 1;
    if (el.qvImage) {
      el.qvImage.src = product.image;
      el.qvImage.alt = product.title;
    }
    if (el.qvCategory) el.qvCategory.textContent = product.category;
    if (el.qvTitle) el.qvTitle.textContent = product.title;
    if (el.qvStars) el.qvStars.textContent = renderStars(product.rating);
    if (el.qvReviews) el.qvReviews.textContent = `${product.rating} (${product.reviews} reviews)`;
    if (el.qvPrice) el.qvPrice.textContent = `$${product.price}`;
    if (el.qvMrp) {
      if (product.mrp) {
        el.qvMrp.textContent = `$${product.mrp}`;
        el.qvMrp.hidden = false;
      } else {
        el.qvMrp.hidden = true;
      }
    }
    if (el.qvDescription) el.qvDescription.textContent = product.description;
    if (el.qvQtyValue) el.qvQtyValue.textContent = "1";
    const qvDetailLink = document.getElementById("qv-detail-link");
    if (qvDetailLink) {
      qvDetailLink.href = `product-detail.html?id=${product.id}`;
    }
    el.quickViewModal.hidden = false;
  }

  function closeQuickView() {
    if (!el.quickViewModal) return;
    el.quickViewModal.hidden = true;
  }

  function openAccountModal() {
    if (!el.accountModal) return;
    if (el.accountFeedback) el.accountFeedback.textContent = "";
    el.accountModal.hidden = false;
  }

  function closeAccountModal() {
    if (!el.accountModal) return;
    el.accountModal.hidden = true;
  }

  function initCatalogEvents() {
    const mobileNav = el.mobileDrawer ? el.mobileDrawer.querySelector(".mobile-nav") : null;
    if (mobileNav && !mobileNav.querySelector(".mobile-search-form")) {
      const mobileSearchForm = document.createElement("form");
      mobileSearchForm.className = "mobile-search-form";
      mobileSearchForm.setAttribute("role", "search");
      mobileSearchForm.innerHTML = `
        <label for="mobile-search-input" class="visually-hidden">Search products</label>
        <input type="search" id="mobile-search-input" class="mobile-search-input" placeholder="Search footwear, watches, audio..." autocomplete="off">
        <button type="submit" class="mobile-search-submit" aria-label="Submit search">Go</button>
      `;
      mobileNav.prepend(mobileSearchForm);
      const mobileSearchInput = mobileSearchForm.querySelector(".mobile-search-input");
      if (mobileSearchInput && el.searchInput) {
        mobileSearchInput.value = el.searchInput.value || "";
        mobileSearchInput.addEventListener("input", () => {
          el.searchInput.value = mobileSearchInput.value;
          state.searchQuery = mobileSearchInput.value;
          if (el.searchClearBtn) el.searchClearBtn.hidden = state.searchQuery.length === 0;
          if (el.productGrid) renderCatalog();
        });
      }
      mobileSearchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const query = mobileSearchInput ? mobileSearchInput.value.trim() : "";
        if (el.searchInput) el.searchInput.value = query;
        closeMobileDrawer();
        if (el.productGrid) {
          state.searchQuery = query;
          renderCatalog();
          const catalogSection = document.getElementById("catalog-section");
          if (catalogSection) catalogSection.scrollIntoView({ behavior: "smooth" });
        } else {
          window.location.href = query ? `shop.html?q=${encodeURIComponent(query)}` : "shop.html";
        }
      });
    }

    if (el.searchInput && el.searchClearBtn) {
      el.searchInput.addEventListener("input", () => {
        state.searchQuery = el.searchInput.value;
        el.searchClearBtn.hidden = state.searchQuery.length === 0;
        if (el.productGrid) renderCatalog();
      });

      el.searchClearBtn.addEventListener("click", () => {
        state.searchQuery = "";
        el.searchInput.value = "";
        el.searchClearBtn.hidden = true;
        if (el.productGrid) renderCatalog();
      });
    }

    if (el.searchForm) {
      el.searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const query = el.searchInput ? el.searchInput.value.trim() : "";
        if (el.productGrid) {
          state.searchQuery = query;
          renderCatalog();
          const catalogSection = document.getElementById("catalog-section");
          if (catalogSection) catalogSection.scrollIntoView({ behavior: "smooth" });
        } else {
          window.location.href = query ? `shop.html?q=${encodeURIComponent(query)}` : "shop.html";
        }
      });
    }

    if (!el.productGrid) return;

    el.filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        setCategoryFilter(tab.dataset.category, false);
      });
    });

    el.navFilterLinks.forEach((link) => {
      link.addEventListener("click", () => {
        const target = link.dataset.navFilter;
        if (target === "Deals") {
          setCategoryFilter("All", true);
        } else {
          setCategoryFilter(target, false);
        }
        closeMobileDrawer();
      });
    });

    if (el.viewGridBtn && el.viewListBtn) {
      el.viewGridBtn.addEventListener("click", () => {
        state.viewMode = "grid";
        el.viewGridBtn.classList.add("is-active");
        el.viewGridBtn.setAttribute("aria-pressed", "true");
        el.viewListBtn.classList.remove("is-active");
        el.viewListBtn.setAttribute("aria-pressed", "false");
        renderCatalog();
      });

      el.viewListBtn.addEventListener("click", () => {
        state.viewMode = "list";
        el.viewListBtn.classList.add("is-active");
        el.viewListBtn.setAttribute("aria-pressed", "true");
        el.viewGridBtn.classList.remove("is-active");
        el.viewGridBtn.setAttribute("aria-pressed", "false");
        renderCatalog();
      });
    }

    if (el.resetFiltersBtn) {
      el.resetFiltersBtn.addEventListener("click", resetFilters);
    }

    el.productGrid.addEventListener("click", (event) => {
      const detailLink = event.target.closest("[data-product-link]");
      if (detailLink) {
        try {
          localStorage.setItem(SELECTED_PRODUCT_KEY, detailLink.dataset.productLink);
        } catch {
          /* storage optional */
        }
        return;
      }

      const quickAddBtn = event.target.closest("[data-quick-add]");
      if (quickAddBtn) {
        const product = PRODUCTS.find((p) => p.id === quickAddBtn.dataset.quickAdd);
        if (product) {
          flyBadgeToCart(quickAddBtn);
          addToCart(product, 1);
        }
        return;
      }

      const mediaTrigger = event.target.closest(".product-media");
      if (mediaTrigger && window.matchMedia("(max-width: 991px)").matches) {
        const parentCard = mediaTrigger.closest(".featured-obj-card");
        if (parentCard) {
          parentCard.classList.toggle("is-flipped");
        }
        return;
      }

      const quickViewTrigger = event.target.closest("[data-quick-view]");
      if (quickViewTrigger) {
        openQuickView(quickViewTrigger.dataset.quickView);
      }
    });

    el.productGrid.addEventListener("pointermove", (event) => {
      if (window.matchMedia("(max-width: 767px)").matches) return;
      const card = event.target.closest(".featured-obj-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const px = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const py = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      const rotY = px * 5;
      const rotX = py * -5;
      card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
    });

    el.productGrid.addEventListener(
      "pointerleave",
      (event) => {
        if (event.target && event.target.classList && event.target.classList.contains("featured-obj-card")) {
          event.target.style.transform = "";
        }
      },
      true
    );

    window.addEventListener("resize", updateFilterPillIndicator);
  }

  function initDrawersAndModals() {
    if (el.cartOpenBtn) el.cartOpenBtn.addEventListener("click", openCartDrawer);
    if (el.cartCloseBtn) el.cartCloseBtn.addEventListener("click", closeCartDrawer);
    if (el.mobileMenuToggle) el.mobileMenuToggle.addEventListener("click", openMobileDrawer);
    if (el.mobileMenuClose) el.mobileMenuClose.addEventListener("click", closeMobileDrawer);
    if (el.drawerBackdrop) {
      el.drawerBackdrop.addEventListener("click", () => {
        closeCartDrawer();
        closeMobileDrawer();
      });
    }

    if (el.cartItemsBody) {
      el.cartItemsBody.addEventListener("click", (event) => {
        const incBtn = event.target.closest("[data-cart-inc]");
        if (incBtn) return updateCartQty(incBtn.dataset.cartInc, 1);

        const decBtn = event.target.closest("[data-cart-dec]");
        if (decBtn) return updateCartQty(decBtn.dataset.cartDec, -1);

        const rmBtn = event.target.closest("[data-cart-remove]");
        if (rmBtn) return removeCartItem(rmBtn.dataset.cartRemove);
      });
    }

    if (el.checkoutBtn) {
      el.checkoutBtn.addEventListener("click", () => {
        if (state.cart.length === 0) return;
        persistCart();
        if (window.location.pathname.endsWith("cart-checkout.html")) {
          closeCartDrawer();
          const checkoutSection = document.getElementById("checkout-flow-section");
          if (checkoutSection) checkoutSection.scrollIntoView({ behavior: "smooth" });
        } else {
          window.location.href = "cart-checkout.html";
        }
      });
    }

    if (el.qvCloseBtn) el.qvCloseBtn.addEventListener("click", closeQuickView);
    if (el.quickViewModal) {
      el.quickViewModal.addEventListener("click", (event) => {
        if (event.target === el.quickViewModal) closeQuickView();
      });
    }

    if (el.qvQtyMinus) {
      el.qvQtyMinus.addEventListener("click", () => {
        state.quickViewQty = Math.max(1, state.quickViewQty - 1);
        if (el.qvQtyValue) el.qvQtyValue.textContent = String(state.quickViewQty);
      });
    }

    if (el.qvQtyPlus) {
      el.qvQtyPlus.addEventListener("click", () => {
        state.quickViewQty = Math.min(10, state.quickViewQty + 1);
        if (el.qvQtyValue) el.qvQtyValue.textContent = String(state.quickViewQty);
      });
    }

    if (el.qvAddBtn) {
      el.qvAddBtn.addEventListener("click", () => {
        if (!state.quickViewProduct) return;
        addToCart(state.quickViewProduct, state.quickViewQty);
        closeQuickView();
        openCartDrawer();
      });
    }

    if (el.accountOpenBtn) el.accountOpenBtn.addEventListener("click", openAccountModal);
    if (el.accountCloseBtn) el.accountCloseBtn.addEventListener("click", closeAccountModal);
    if (el.accountModal) {
      el.accountModal.addEventListener("click", (event) => {
        if (event.target === el.accountModal) closeAccountModal();
      });
    }

    if (el.accountForm) {
      el.accountForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (el.accountFeedback) {
          el.accountFeedback.textContent = "Sign-in link dispatched. Check your inbox to access VELORA ID.";
        }
      });
    }

    if (el.newsletterForm) {
      el.newsletterForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const email = el.newsletterEmail ? el.newsletterEmail.value.trim() : "";
        if (!email) return;
        if (el.newsletterFeedback) {
          el.newsletterFeedback.textContent = `Confirmed: ${email} is subscribed to VELORA Drop dispatches.`;
        }
        if (el.newsletterEmail) el.newsletterEmail.value = "";
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeQuickView();
        closeMotionModal();
        closeTheaterModal();
        closeAccountModal();
        closeCartDrawer();
        closeMobileDrawer();
        const flashDealModalEl = document.getElementById("flash-deal-modal");
        if (flashDealModalEl) flashDealModalEl.hidden = true;
        document.querySelectorAll(".reward-backdrop").forEach((modal) => closeRewardModal(modal));
      }
    });
  }

  function initSpecialOffers() {
    const offersSection = document.getElementById("special-offers");
    const cards = Array.from(document.querySelectorAll(".offer-card"));
    const fdModal = document.getElementById("flash-deal-modal");
    const fdCloseBtn = document.getElementById("fd-close-btn");
    const fdStage = document.getElementById("fd-media-stage");
    const fdVideo = document.getElementById("fd-video");
    const fdVideoSource = document.getElementById("fd-video-source");
    const fdFallbackImg = document.getElementById("fd-fallback-img");
    const fdTimerPill = document.getElementById("fd-timer-pill");
    const fdCategory = document.getElementById("fd-category");
    const fdTitle = document.getElementById("fd-title");
    const fdStars = document.getElementById("fd-stars");
    const fdReviews = document.getElementById("fd-reviews");
    const fdPrice = document.getElementById("fd-price");
    const fdMrp = document.getElementById("fd-mrp");
    const fdStock = document.getElementById("fd-stock");
    const fdOptions = document.getElementById("fd-options");
    const fdClaimBtn = document.getElementById("fd-claim-btn");
    const fdDetailLink = document.getElementById("fd-detail-link");

    let offersRevealed = false;
    let activeFlashDeal = null;
    let activeFlashVariant = "Standard Edition";

    function openFlashDealModal(card) {
      const product = PRODUCTS.find((item) => item.id === card.dataset.productId);
      if (!product || !fdModal) return;

      const salePrice = Number(card.dataset.salePrice) || product.price;
      const originalPrice = Number(card.dataset.originalPrice) || product.mrp || product.price;
      const stockLabel = card.querySelector(".offer-stock")?.textContent.trim() || "Only 4 Left";
      const videoSrcTag = card.querySelector("video source");
      const fallbackImgTag = card.querySelector(".offer-fallback-img");
      const posterSrc = fallbackImgTag ? fallbackImgTag.getAttribute("src") : product.image;

      activeFlashDeal = { ...product, price: salePrice, mrp: originalPrice };

      if (fdStage && fdVideo && fdVideoSource) {
        fdStage.classList.add("is-video-fallback");
        fdVideo.poster = posterSrc;
        fdVideoSource.src = videoSrcTag ? videoSrcTag.getAttribute("src") : "videos/offer-motion-1.mp4";
        fdVideo.load();
        bindVideoFallback(fdVideo, fdStage);
      }
      if (fdFallbackImg) {
        fdFallbackImg.src = posterSrc;
        fdFallbackImg.alt = product.title;
      }
      if (fdCategory) fdCategory.textContent = product.category;
      if (fdTitle) fdTitle.textContent = product.title;
      if (fdStars) fdStars.textContent = renderStars(product.rating);
      if (fdReviews) fdReviews.textContent = `${product.rating} (${product.reviews} reviews)`;
      if (fdPrice) fdPrice.textContent = formatMoney(salePrice);
      if (fdMrp) fdMrp.textContent = formatMoney(originalPrice);
      if (fdStock) fdStock.textContent = `${stockLabel} at This Flash Price`;
      if (fdDetailLink) fdDetailLink.href = `product-detail.html?id=${product.id}`;

      const optionChoices = product.category === "Footwear"
        ? ["US 8", "US 9", "US 10", "US 11"]
        : product.category === "Watches"
          ? ["38mm Steel", "Crimson Belt", "Navy Belt"]
          : product.category === "Apparel"
            ? ["Small", "Medium", "Large", "XL"]
            : ["Violet Studio", "Graphite Edition"];
      activeFlashVariant = optionChoices[0];
      if (fdOptions) {
        fdOptions.innerHTML = optionChoices
          .map((opt, idx) => `<button type="button" class="fd-option-pill ${idx === 0 ? "is-active" : ""}" data-fd-opt="${opt}">${opt}</button>`)
          .join("");
      }

      fdModal.hidden = false;
    }

    if (fdOptions) {
      fdOptions.addEventListener("click", (event) => {
        const pill = event.target.closest("[data-fd-opt]");
        if (!pill) return;
        activeFlashVariant = pill.dataset.fdOpt;
        fdOptions.querySelectorAll(".fd-option-pill").forEach((b) => b.classList.toggle("is-active", b === pill));
      });
    }

    if (fdClaimBtn && fdModal) {
      fdClaimBtn.addEventListener("click", () => {
        if (!activeFlashDeal) return;
        addToCart({ ...activeFlashDeal, variant: activeFlashVariant }, 1);
        fdModal.hidden = true;
        openCartDrawer();
      });
    }

    if (fdCloseBtn && fdModal) {
      fdCloseBtn.addEventListener("click", () => {
        fdModal.hidden = true;
      });
    }

    if (fdModal) {
      fdModal.addEventListener("click", (event) => {
        if (event.target === fdModal) fdModal.hidden = true;
      });
    }

    cards.forEach((card, idx) => {
      card.style.setProperty("--offer-delay", `${idx * 90}ms`);
      const video = card.querySelector(".offer-video");
      if (video) {
        video.addEventListener("playing", () => card.classList.add("is-video-playing"));
        video.addEventListener("error", () => card.classList.remove("is-video-playing"));
      }
      card.addEventListener("mouseenter", () => {
        if (video) {
          video.playbackRate = 1.35;
          video.play().catch(() => {});
        }
      });
      card.addEventListener("mouseleave", () => {
        if (video) video.playbackRate = 1;
      });

      card.addEventListener("click", (event) => {
        if (event.target.closest(".offer-claim-btn")) return;
        openFlashDealModal(card);
      });

      const claimBtn = card.querySelector(".offer-claim-btn");
      claimBtn?.addEventListener("click", (event) => {
        event.stopPropagation();
        const product = PRODUCTS.find((item) => item.id === card.dataset.productId);
        if (!product) return;
        flyBadgeToCart(claimBtn);
        addToCart({
          ...product,
          price: Number(card.dataset.salePrice),
          mrp: Number(card.dataset.originalPrice)
        });
      });
    });

    function revealOffers() {
      if (offersRevealed) return;
      offersRevealed = true;
      cards.forEach((card) => {
        card.classList.remove("is-offer-pending");
        card.classList.add("is-offer-revealed");
      });
    }

    if (offersSection && cards.length > 0) {
      const rect = offersSection.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94) {
        revealOffers();
      } else {
        cards.forEach((card) => card.classList.add("is-offer-pending"));
        if ("IntersectionObserver" in window) {
          const offerObserver = new IntersectionObserver(
            (entries) => {
              if (entries.some((entry) => entry.isIntersecting)) {
                revealOffers();
                offerObserver.disconnect();
              }
            },
            { threshold: 0.08 }
          );
          offerObserver.observe(offersSection);
        } else {
          revealOffers();
        }
      }
    }

    let remainingSeconds = (6 * 60 * 60) + (42 * 60) + 19;
    const hoursEl = document.getElementById("deal-hours");
    const minutesEl = document.getElementById("deal-minutes");
    const secondsEl = document.getElementById("deal-seconds");
    window.setInterval(() => {
      remainingSeconds = remainingSeconds > 0 ? remainingSeconds - 1 : (24 * 60 * 60);
      const hours = String(Math.floor(remainingSeconds / 3600)).padStart(2, "0");
      const minutes = String(Math.floor((remainingSeconds % 3600) / 60)).padStart(2, "0");
      const seconds = String(remainingSeconds % 60).padStart(2, "0");
      if (hoursEl) hoursEl.textContent = hours;
      if (minutesEl) minutesEl.textContent = minutes;
      if (secondsEl) secondsEl.textContent = seconds;
      if (fdTimerPill) fdTimerPill.textContent = `ENDS IN: ${hours}h : ${minutes}m : ${seconds}s`;
    }, 1000);
  }

  restoreCart();
  initHeroCarouselAndParallax();
  initOrbitalShowcase();
  initCircleCarousel();
  initPerimeterGallery();
  initReviewConcierge();
  initCinemaCarousel();
  initSpecialOffers();
  initMotionGallery();
  initCatalogEvents();
  initDrawersAndModals();
  initRewardExperience();
  renderCatalog();
  updateFilterPillIndicator();
  renderCart();

  window.VELORA = {
    PRODUCTS,
    REWARD_COUPONS,
    MOTION_ITEMS,
    FREE_SHIPPING_THRESHOLD,
    STANDARD_SHIPPING_COST,
    SELECTED_PRODUCT_KEY,
    CART_STORAGE_KEY,
    WISHLIST_STORAGE_KEY,
    state,
    formatMoney,
    renderStars,
    showToast,
    addToCart,
    updateCartQty,
    removeCartItem,
    persistCart,
    restoreCart,
    applyCoupon,
    clearCoupon,
    getRewardCoupon,
    getCartTotals,
    renderCart,
    openCartDrawer,
    closeCartDrawer,
    openQuickView,
    openAccountModal,
    getWishlist,
    toggleWishlist,
    isWishlisted,
    bindVideoFallback,
    flyBadgeToCart,
    persistRewardState
  };
})();
