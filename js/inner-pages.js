(() => {
  const V = window.VELORA;
  if (!V) return;

  const ORDERS_STORAGE_KEY = "velora-orders-v1";
  const PROFILE_STORAGE_KEY = "velora-profile-v1";
  const REVIEWS_STORAGE_KEY = "velora-custom-reviews-v1";

  const VARIANT_FAMILIES = {
    Footwear: [
      { id: "hero-aether-iridescent", label: "Lavender Iridescent", hex: "#A78BFA" },
      { id: "hero-aether-crimson", label: "Crimson Red", hex: "#DC2626" },
      { id: "hero-aether-cobalt", label: "Ocean Cobalt", hex: "#2563EB" },
      { id: "hero-aether-emerald", label: "Emerald Sage", hex: "#16A34A" },
      { id: "hero-aether-amber", label: "Sunset Amber", hex: "#D97706" },
      { id: "hero-aether-graphite", label: "Obsidian Graphite", hex: "#334155" }
    ],
    Watches: [
      { id: "hero-watch-steel", label: "Brushed Silver Belt", hex: "#CBD5E1" },
      { id: "hero-watch-crimson", label: "Crimson Belt", hex: "#DC2626" },
      { id: "hero-watch-cobalt", label: "Navy Belt", hex: "#1D4ED8" },
      { id: "hero-watch-emerald", label: "Emerald Belt", hex: "#15803D" },
      { id: "hero-watch-amber", label: "Sunset Tan Belt", hex: "#B45309" }
    ],
    Apparel: [
      { id: "hero-apparel-sand", label: "Stone", hex: "#D6D3D1" },
      { id: "hero-archive-amber", label: "Crimson", hex: "#DC2626" },
      { id: "hero-archive-cobalt", label: "Cobalt", hex: "#2563EB" },
      { id: "hero-archive-emerald", label: "Sage", hex: "#4D7C5D" }
    ],
    Audio: [
      { id: "hero-headphones-titanium", label: "Violet Studio", hex: "#7C3AED" },
      { id: "hero-headphones-crimson", label: "Crimson Studio", hex: "#DC2626" },
      { id: "hero-headphones-cobalt", label: "Cobalt Planar", hex: "#2563EB" },
      { id: "hero-headphones-emerald", label: "Emerald Acoustic", hex: "#16A34A" },
      { id: "hero-headphones-graphite", label: "Graphite", hex: "#334155" }
    ]
  };

  const CATEGORY_META = {
    Footwear: {
      sizes: ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"],
      material: "Technical Knit",
      bannerImage: "images/hero-shoe-lavender.png",
      specs: [
        ["Upper Construction", "Single-piece breathable engineered filament knit with translucent TPU lock"],
        ["Cushioning Architecture", "Dual-density Pebax energy core with 8mm heel-to-toe drop"],
        ["Outsole Compound", "High-abrasion multi-directional studio rubber lug pattern"],
        ["Weight", "268g per shoe (US 9 reference)"]
      ],
      care: "Remove surface dust with a dry soft bristle brush. Wipe translucent pods with a damp cloth and mild soap; air dry away from direct heat. Covered by VELORA 1-Year Sole & Seam Assurance."
    },
    Watches: {
      sizes: ["36mm Case", "38mm Case", "40mm Case"],
      material: "316L Steel",
      bannerImage: "images/hero-watch-silver.png",
      specs: [
        ["Case Material", "Bead-blasted 316L surgical-grade stainless steel"],
        ["Crystal", "Domed sapphire with dual-layer anti-reflective internal coating"],
        ["Movement", "Swiss automatic caliber, 42-hour power reserve, hacking seconds"],
        ["Water Resistance", "10 ATM / 100 meters tested seal rating"]
      ],
      care: "Rinse ballistic strap with fresh water after saltwater exposure and wipe steel lugs dry. VELORA provides annual complimentary pressure-seal inspections and a 2-Year Movement Warranty."
    },
    Apparel: {
      sizes: ["XS", "S", "M", "L", "XL"],
      material: "Washed Cotton",
      bannerImage: "images/hero-apparel-stone.png",
      specs: [
        ["Textile", "290 GSM enzyme-washed organic combed cotton twill"],
        ["Hardware", "Concealed anodized horn-finish buttons & twin gusset chest pockets"],
        ["Silhouette", "Relaxed architectural drape with articulated shoulder pitch"],
        ["Stitch Density", "14 stitches per inch with reinforced bartack stress points"]
      ],
      care: "Machine wash cold inside out on gentle cycle with similar tones. Hang dry on wide wooden hanger; warm iron inside out if desired."
    },
    Audio: {
      sizes: ["Standard Studio", "Deep Cushion Pack"],
      material: "Anodized Alloy",
      bannerImage: "images/hero-headphones-violet.png",
      specs: [
        ["Acoustic Transducer", "50mm custom planar magnetic diaphragm (10Hz – 45kHz)"],
        ["Wireless & Wired", "Bluetooth 5.3 aptX Adaptive + lossless 24-bit/96kHz USB-C DAC"],
        ["Battery Autonomy", "Up to 38 hours continuous studio playback; 10-min quick charge = 6h"],
        ["Chassis", "CNC-machined anodized aluminum yoke with memory-foam lambskin cups"]
      ],
      care: "Store in the molded travel shell after extended studio use. Wipe earpads with an alcohol-free microfiber cloth; battery & driver warranty runs 1 year."
    }
  };

  function getProductMeta(product) {
    const titleLower = product.title.toLowerCase();
    let color = "Lavender";
    if (titleLower.includes("crimson") || titleLower.includes("ruby") || titleLower.includes("red")) color = "Crimson";
    else if (titleLower.includes("cobalt") || titleLower.includes("ocean") || titleLower.includes("slate blue")) color = "Cobalt";
    else if (titleLower.includes("emerald") || titleLower.includes("sage")) color = "Emerald";
    else if (titleLower.includes("amber") || titleLower.includes("gold") || titleLower.includes("sunset")) color = "Amber";
    else if (titleLower.includes("graphite") || titleLower.includes("obsidian") || titleLower.includes("steel")) color = "Graphite";
    else if (titleLower.includes("stone") || titleLower.includes("chalk")) color = "Stone";

    const catMeta = CATEGORY_META[product.category] || CATEGORY_META.Footwear;
    return {
      color,
      material: catMeta.material,
      inStock: product.id !== "p-speaker-04" ? true : true,
      bannerImage: catMeta.bannerImage,
      specs: catMeta.specs,
      care: catMeta.care,
      sizes: catMeta.sizes
    };
  }

  function syncActiveNav() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get("category") || "";
    const filterParam = params.get("filter") || "";

    document.querySelectorAll(".primary-nav .nav-link, .mobile-nav .mobile-nav-link").forEach((link) => {
      const href = link.getAttribute("href") || "";
      let active = false;
      if (path === "shop.html") {
        if (catParam && href.includes(`category=${catParam}`)) active = true;
        else if (filterParam === "offers" && href.includes("filter=offers")) active = true;
        else if (!catParam && !filterParam && href === "shop.html") active = true;
      } else if (path === "offers.html" && href.includes("offers.html")) {
        active = true;
      } else if (path === "about-craft.html" && href.includes("about-craft.html")) {
        active = true;
      } else if (path === "support-faq.html" && href.includes("support-faq.html")) {
        active = true;
      }
      link.classList.toggle("is-active", active);
    });
  }

  function readJsonStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  }

  function writeJsonStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn("Unable to write localStorage key", key, error);
    }
  }

  function renderInteractiveProductCard(item, idx = 0) {
    const mrpHtml = item.mrp ? `<span class="product-mrp">$${item.mrp}</span>` : "";
    const badgeHtml = item.badge ? `<span class="product-sale-badge">${item.badge}</span>` : "";
    const primarySrc = item.featuredImage || item.image;
    const altSrc = item.altImage || item.image;
    const colDelay = (idx % 3) * 80;
    const saved = V.isWishlisted(item.id);

    return `
      <article class="product-card featured-obj-card is-revealed" data-product-id="${item.id}" style="--col-delay: ${colDelay}ms">
        <div class="product-media">
          <span class="product-sheen" aria-hidden="true"></span>
          ${badgeHtml}
          <button type="button" class="card-wishlist-btn ${saved ? "is-saved" : ""}" data-wishlist-toggle="${item.id}" aria-label="${saved ? "Remove from Wishlist" : "Save to Wishlist"}" aria-pressed="${saved}">&#9829;</button>
          <a href="product-detail.html?id=${item.id}" class="product-media-link" data-product-link="${item.id}" aria-label="View ${item.title}">
            <img src="${primarySrc}" alt="${item.title}" class="product-card-img" loading="lazy" width="320" height="320">
            <img src="${altSrc}" alt="" class="featured-obj-alt-img" loading="lazy" width="68" height="68" aria-hidden="true">
          </a>
          <div class="quick-add-bar">
            <button type="button" class="quick-add-btn" data-quick-add="${item.id}">Quick Add + &middot; $${item.price}</button>
          </div>
        </div>
        <div class="product-body">
          <div class="product-body-top">
            <span class="product-category-tag">${item.category}</span>
            <button type="button" class="card-qv-mini-btn" data-quick-view="${item.id}">Quick View</button>
          </div>
          <h3 class="product-title"><a href="product-detail.html?id=${item.id}" data-product-link="${item.id}">${item.title}</a></h3>
          <p class="product-list-desc">${item.description}</p>
          <div class="product-rating">
            <span class="star-rating" aria-label="Rated ${item.rating} out of 5">${V.renderStars(item.rating)}</span>
            <span>${item.rating} (${item.reviews})</span>
          </div>
          <div class="product-price-row">
            <span class="product-price">$${item.price}</span>
            ${mrpHtml}
            <a href="product-detail.html?id=${item.id}" class="product-detail-link" data-product-link="${item.id}">Explore &rarr;</a>
          </div>
        </div>
      </article>
    `;
  }

  function bindCatalogDelegation(containerEl, onWishlistUpdate) {
    if (!containerEl) return;
    containerEl.addEventListener("click", (event) => {
      const wishBtn = event.target.closest("[data-wishlist-toggle]");
      if (wishBtn) {
        const added = V.toggleWishlist(wishBtn.dataset.wishlistToggle);
        wishBtn.classList.toggle("is-saved", added);
        wishBtn.setAttribute("aria-pressed", String(added));
        if (typeof onWishlistUpdate === "function") onWishlistUpdate();
        return;
      }

      const quickAddBtn = event.target.closest("[data-quick-add]");
      if (quickAddBtn) {
        const product = V.PRODUCTS.find((p) => p.id === quickAddBtn.dataset.quickAdd);
        if (product) {
          V.flyBadgeToCart(quickAddBtn);
          V.addToCart(product, 1);
        }
        return;
      }

      const quickViewBtn = event.target.closest("[data-quick-view]");
      if (quickViewBtn) {
        V.openQuickView(quickViewBtn.dataset.quickView);
        return;
      }

      const linkEl = event.target.closest("[data-product-link]");
      if (linkEl) {
        try {
          localStorage.setItem(V.SELECTED_PRODUCT_KEY, linkEl.dataset.productLink);
        } catch {
          /* storage optional */
        }
      }
    });
  }

  function initShopPage() {
    const grid = document.getElementById("shop-grid");
    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    const shopState = {
      category: params.get("category") || "All",
      offersOnly: params.get("filter") === "offers",
      search: params.get("q") || "",
      colors: new Set(),
      materials: new Set(),
      maxPrice: 350,
      inStockOnly: false,
      sort: "featured",
      view: "grid"
    };

    const heroTitle = document.getElementById("shop-hero-title");
    const heroCopy = document.getElementById("shop-hero-copy");
    const heroCount = document.getElementById("shop-hero-count");
    const heroImg = document.getElementById("shop-hero-img");
    const breadcrumbCurrent = document.getElementById("shop-breadcrumb-current");
    const toolbarCount = document.getElementById("shop-result-count");
    const chipsWrap = document.getElementById("shop-active-chips");
    const priceRange = document.getElementById("shop-price-range");
    const priceValue = document.getElementById("shop-price-value");
    const sortSelect = document.getElementById("shop-sort-select");
    const viewGridBtn = document.getElementById("shop-view-grid");
    const viewListBtn = document.getElementById("shop-view-list");
    const inStockToggle = document.getElementById("shop-instock-toggle");
    const clearAllBtn = document.getElementById("shop-clear-all");
    const sidebar = document.getElementById("shop-sidebar");
    const filterOpenBtn = document.getElementById("shop-filter-open");
    const filterCloseBtn = document.getElementById("shop-filter-close");
    const headerSearchInput = document.getElementById("header-search-input");

    if (headerSearchInput && shopState.search) {
      headerSearchInput.value = shopState.search;
    }

    function syncControlsToState() {
      document.querySelectorAll("[data-shop-category]").forEach((radio) => {
        radio.checked = radio.value === shopState.category;
      });
      document.querySelectorAll("[data-shop-offers]").forEach((box) => {
        box.checked = shopState.offersOnly;
      });
      document.querySelectorAll("[data-shop-color]").forEach((btn) => {
        const active = shopState.colors.has(btn.dataset.shopColor);
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      document.querySelectorAll("[data-shop-material]").forEach((box) => {
        box.checked = shopState.materials.has(box.value);
      });
      if (priceRange) priceRange.value = String(shopState.maxPrice);
      if (priceValue) priceValue.textContent = `Up to $${shopState.maxPrice}`;
      if (inStockToggle) inStockToggle.checked = shopState.inStockOnly;
    }

    function updateBanner() {
      const cat = shopState.category;
      const meta = CATEGORY_META[cat];
      if (heroImg && meta) {
        heroImg.src = meta.bannerImage;
      } else if (heroImg) {
        heroImg.src = "images/hero-shoe-lavender.png";
      }

      if (shopState.offersOnly) {
        if (heroTitle) heroTitle.textContent = "Archive Offers & Limited Drops";
        if (heroCopy) heroCopy.textContent = "Curated studio releases with temporary archive pricing across all four VELORA pillars.";
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = "Special Offers";
      } else if (cat !== "All") {
        if (heroTitle) heroTitle.textContent = `VELORA ${cat} Collection`;
        if (heroCopy) heroCopy.textContent = `Precision-engineered ${cat.toLowerCase()} pieces crafted in signature palettes and studio-tested materials.`;
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = cat;
      } else {
        if (heroTitle) heroTitle.textContent = "Explore the Complete Collection";
        if (heroCopy) heroCopy.textContent = "Every tactile sneaker, chronograph timepiece, overshirt, and reference audio drop from the VELORA atelier.";
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = "Shop All";
      }
    }

    function getFilteredItems() {
      const query = shopState.search.trim().toLowerCase();
      let items = V.PRODUCTS.filter((item) => {
        const meta = getProductMeta(item);
        if (shopState.category !== "All" && item.category !== shopState.category) return false;
        if (shopState.offersOnly && !item.mrp) return false;
        if (item.price > shopState.maxPrice) return false;
        if (shopState.inStockOnly && !meta.inStock) return false;
        if (shopState.colors.size > 0 && !shopState.colors.has(meta.color)) return false;
        if (shopState.materials.size > 0 && !shopState.materials.has(meta.material)) return false;
        if (query) {
          const hay = `${item.title} ${item.category} ${item.description} ${item.badge || ""}`.toLowerCase();
          if (!hay.includes(query)) return false;
        }
        return true;
      });

      if (shopState.sort === "price-asc") {
        items = [...items].sort((a, b) => a.price - b.price);
      } else if (shopState.sort === "price-desc") {
        items = [...items].sort((a, b) => b.price - a.price);
      } else if (shopState.sort === "rating") {
        items = [...items].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      }
      return items;
    }

    function renderChips() {
      if (!chipsWrap) return;
      const chips = [];
      if (shopState.category !== "All") chips.push({ key: "category", val: shopState.category, label: `Category: ${shopState.category}` });
      if (shopState.offersOnly) chips.push({ key: "offers", val: "1", label: "Offers & Sale Only" });
      if (shopState.search.trim()) chips.push({ key: "search", val: shopState.search, label: `"${shopState.search.trim()}"` });
      if (shopState.maxPrice < 350) chips.push({ key: "price", val: String(shopState.maxPrice), label: `Max $${shopState.maxPrice}` });
      shopState.colors.forEach((c) => chips.push({ key: "color", val: c, label: `Tone: ${c}` }));
      shopState.materials.forEach((m) => chips.push({ key: "material", val: m, label: m }));

      if (chips.length === 0) {
        chipsWrap.innerHTML = "";
        return;
      }

      chipsWrap.innerHTML = chips
        .map((ch) => `<button type="button" class="filter-chip-btn" data-remove-chip="${ch.key}" data-chip-val="${ch.val}">${ch.label} &times;</button>`)
        .join("") + `<button type="button" class="filter-chip-clear" id="shop-chips-clear">Clear All</button>`;
    }

    function renderShop() {
      syncControlsToState();
      updateBanner();
      const items = getFilteredItems();
      grid.classList.toggle("is-list-view", shopState.view === "list");

      if (heroCount) heroCount.textContent = `${items.length} Object${items.length === 1 ? "" : "s"}`;
      if (toolbarCount) toolbarCount.textContent = `Showing ${items.length} of ${V.PRODUCTS.length} pieces`;

      renderChips();

      if (items.length === 0) {
        grid.innerHTML = `
          <div class="empty-state-card">
            <h3 class="empty-state-title">No matching collection pieces</h3>
            <p class="empty-state-copy">Adjust your colorway, price cap, or category selection to view available VELORA objects.</p>
            <button type="button" class="btn-crimson" id="shop-empty-reset">Reset All Filters</button>
          </div>
        `;
        const resetBtn = document.getElementById("shop-empty-reset");
        if (resetBtn) resetBtn.addEventListener("click", resetAllFilters);
        return;
      }

      grid.innerHTML = items.map((item, idx) => renderInteractiveProductCard(item, idx)).join("");
    }

    function resetAllFilters() {
      shopState.category = "All";
      shopState.offersOnly = false;
      shopState.search = "";
      shopState.colors.clear();
      shopState.materials.clear();
      shopState.maxPrice = 350;
      shopState.inStockOnly = false;
      if (headerSearchInput) headerSearchInput.value = "";
      renderShop();
    }

    document.querySelectorAll("[data-shop-category]").forEach((radio) => {
      radio.addEventListener("change", () => {
        shopState.category = radio.value;
        renderShop();
      });
    });

    document.querySelectorAll("[data-shop-offers]").forEach((box) => {
      box.addEventListener("change", () => {
        shopState.offersOnly = box.checked;
        renderShop();
      });
    });

    document.querySelectorAll("[data-shop-color]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const col = btn.dataset.shopColor;
        if (shopState.colors.has(col)) shopState.colors.delete(col);
        else shopState.colors.add(col);
        renderShop();
      });
    });

    document.querySelectorAll("[data-shop-material]").forEach((box) => {
      box.addEventListener("change", () => {
        if (box.checked) shopState.materials.add(box.value);
        else shopState.materials.delete(box.value);
        renderShop();
      });
    });

    if (priceRange) {
      priceRange.addEventListener("input", () => {
        shopState.maxPrice = Number(priceRange.value);
        if (priceValue) priceValue.textContent = `Up to $${shopState.maxPrice}`;
      });
      priceRange.addEventListener("change", renderShop);
    }

    if (inStockToggle) {
      inStockToggle.addEventListener("change", () => {
        shopState.inStockOnly = inStockToggle.checked;
        renderShop();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        shopState.sort = sortSelect.value;
        renderShop();
      });
    }

    if (viewGridBtn && viewListBtn) {
      viewGridBtn.addEventListener("click", () => {
        shopState.view = "grid";
        viewGridBtn.classList.add("is-active");
        viewGridBtn.setAttribute("aria-pressed", "true");
        viewListBtn.classList.remove("is-active");
        viewListBtn.setAttribute("aria-pressed", "false");
        renderShop();
      });
      viewListBtn.addEventListener("click", () => {
        shopState.view = "list";
        viewListBtn.classList.add("is-active");
        viewListBtn.setAttribute("aria-pressed", "true");
        viewGridBtn.classList.remove("is-active");
        viewGridBtn.setAttribute("aria-pressed", "false");
        renderShop();
      });
    }

    if (chipsWrap) {
      chipsWrap.addEventListener("click", (event) => {
        if (event.target.closest("#shop-chips-clear")) {
          resetAllFilters();
          return;
        }
        const chip = event.target.closest("[data-remove-chip]");
        if (!chip) return;
        const { removeChip, chipVal } = chip.dataset;
        if (removeChip === "category") shopState.category = "All";
        else if (removeChip === "offers") shopState.offersOnly = false;
        else if (removeChip === "search") {
          shopState.search = "";
          if (headerSearchInput) headerSearchInput.value = "";
        } else if (removeChip === "price") shopState.maxPrice = 350;
        else if (removeChip === "color") shopState.colors.delete(chipVal);
        else if (removeChip === "material") shopState.materials.delete(chipVal);
        renderShop();
      });
    }

    if (clearAllBtn) clearAllBtn.addEventListener("click", resetAllFilters);

    if (filterOpenBtn && sidebar) {
      filterOpenBtn.addEventListener("click", () => sidebar.classList.add("is-open"));
    }
    if (filterCloseBtn && sidebar) {
      filterCloseBtn.addEventListener("click", () => sidebar.classList.remove("is-open"));
    }

    if (headerSearchInput) {
      headerSearchInput.addEventListener("input", () => {
        shopState.search = headerSearchInput.value;
        renderShop();
      });
    }

    bindCatalogDelegation(grid);
    renderShop();
  }

  function initProductDetailPage() {
    const mainImg = document.getElementById("pd-main-img");
    if (!mainImg) return;

    const params = new URLSearchParams(window.location.search);
    const paramId = params.get("id");
    let storedId = "";
    try {
      storedId = localStorage.getItem(V.SELECTED_PRODUCT_KEY) || "";
    } catch {
      storedId = "";
    }

    let currentProduct =
      V.PRODUCTS.find((p) => p.id === paramId) ||
      V.PRODUCTS.find((p) => p.id === storedId) ||
      V.PRODUCTS[0];

    const stage = document.getElementById("pd-stage");
    const haloBg = stage ? stage.querySelector(".pd-halo-bg") : null;
    const zoomLens = document.getElementById("pd-zoom-lens");
    const thumbsWrap = document.getElementById("pd-thumbs");
    const videoBox = document.getElementById("pd-video-box");
    const videoEl = document.getElementById("pd-video-player");
    const videoFallbackImg = document.getElementById("pd-video-fallback-img");
    const spinTrigger = document.getElementById("pd-spin-trigger");

    const bcCategory = document.getElementById("pd-bc-category");
    const bcTitle = document.getElementById("pd-bc-title");
    const badgeEl = document.getElementById("pd-badge");
    const catEl = document.getElementById("pd-category");
    const titleEl = document.getElementById("pd-title");
    const starsEl = document.getElementById("pd-stars");
    const reviewsCountEl = document.getElementById("pd-review-count");
    const priceEl = document.getElementById("pd-price");
    const mrpEl = document.getElementById("pd-mrp");
    const savingsEl = document.getElementById("pd-savings");
    const descEl = document.getElementById("pd-description");
    const swatchesWrap = document.getElementById("pd-swatches");
    const activeVariantName = document.getElementById("pd-variant-label");
    const sizePillsWrap = document.getElementById("pd-size-pills");
    const qtyMinus = document.getElementById("pd-qty-minus");
    const qtyPlus = document.getElementById("pd-qty-plus");
    const qtyValEl = document.getElementById("pd-qty-value");
    const addBtn = document.getElementById("pd-add-btn");
    const buyBtn = document.getElementById("pd-buy-btn");
    const wishBtn = document.getElementById("pd-wishlist-btn");
    const specsBody = document.getElementById("pd-specs-table");
    const craftCopy = document.getElementById("pd-overview-copy");
    const careCopy = document.getElementById("pd-care-copy");
    const reviewsListEl = document.getElementById("pd-reviews-list");
    const reviewForm = document.getElementById("pd-review-form");
    const relatedGrid = document.getElementById("pd-related-grid");
    const sizeModal = document.getElementById("size-guide-modal");
    const sizeOpenBtn = document.getElementById("pd-size-guide-btn");
    const sizeCloseBtn = document.getElementById("sg-close-btn");

    let selectedQty = 1;
    let selectedSize = "";
    let activeMediaMode = "image";

    function showMediaImage(src, flipped = false) {
      activeMediaMode = "image";
      if (videoBox) videoBox.hidden = true;
      if (haloBg) haloBg.hidden = false;
      mainImg.hidden = false;
      mainImg.src = src;
      mainImg.alt = currentProduct.title;
      mainImg.classList.toggle("is-flipped-view", flipped);
      if (zoomLens) zoomLens.style.backgroundImage = `url('${src}')`;
    }

    function showMediaVideo() {
      activeMediaMode = "video";
      mainImg.hidden = true;
      if (haloBg) haloBg.hidden = true;
      if (videoBox) {
        videoBox.hidden = false;
        if (videoFallbackImg) videoFallbackImg.src = currentProduct.image;
        V.bindVideoFallback(videoEl, videoBox);
      }
    }

    function renderThumbnails() {
      if (!thumbsWrap) return;
      const altImg = currentProduct.altImage || currentProduct.featuredImage || currentProduct.image;
      const primaryImg = currentProduct.image;
      const items = [
        { type: "image", src: primaryImg, label: "Front Studio", flipped: false },
        { type: "image", src: primaryImg, label: "Reverse Angle", flipped: true },
        { type: "image", src: altImg, label: "Macro Detail", flipped: false },
        { type: "video", src: primaryImg, label: "360 Motion", flipped: false }
      ];

      thumbsWrap.innerHTML = items
        .map(
          (thumb, idx) => `
          <button type="button" class="pd-thumb-btn ${idx === 0 ? "is-active" : ""}" data-thumb-idx="${idx}" data-thumb-type="${thumb.type}" data-thumb-src="${thumb.src}" data-thumb-flip="${thumb.flipped}">
            <img src="${thumb.src}" alt="${thumb.label}" class="${thumb.flipped ? "is-flipped-view" : ""}" width="72" height="72">
            <span>${thumb.label}</span>
          </button>
        `
        )
        .join("");
    }

    function renderSwatches() {
      if (!swatchesWrap) return;
      const family = VARIANT_FAMILIES[currentProduct.category] || VARIANT_FAMILIES.Footwear;
      const inFamily = family.some((f) => f.id === currentProduct.id);
      if (!inFamily) {
        swatchesWrap.innerHTML = `<span class="pd-single-variant-pill">Atelier Limited Release</span>`;
        if (activeVariantName) activeVariantName.textContent = currentProduct.badge || "Signature Edition";
        return;
      }

      const activeVar = family.find((f) => f.id === currentProduct.id);
      if (activeVariantName && activeVar) activeVariantName.textContent = activeVar.label;

      swatchesWrap.innerHTML = family
        .map(
          (variant) => `
          <button type="button" class="pd-swatch-btn ${variant.id === currentProduct.id ? "is-active" : ""}" data-variant-id="${variant.id}" title="${variant.label}" aria-label="Select ${variant.label}">
            <span class="pd-swatch-dot" style="background-color: ${variant.hex}"></span>
            <span>${variant.label}</span>
          </button>
        `
        )
        .join("");
    }

    function renderSizes(meta) {
      if (!sizePillsWrap) return;
      selectedSize = meta.sizes[1] || meta.sizes[0];
      sizePillsWrap.innerHTML = meta.sizes
        .map(
          (size) => `
          <button type="button" class="pd-size-pill ${size === selectedSize ? "is-active" : ""}" data-size-val="${size}" aria-pressed="${size === selectedSize}">${size}</button>
        `
        )
        .join("");
    }

    function renderProductReviews() {
      if (!reviewsListEl) return;
      const custom = readJsonStorage(REVIEWS_STORAGE_KEY, []).filter((r) => r.productId === currentProduct.id);
      const baseReviews = [
        {
          name: "Priya S.",
          rating: 5,
          title: "Balanced finish and daily comfort",
          body: `The build precision on the ${currentProduct.title} stands out immediately. Clean seams, true sizing, and zero break-in friction.`,
          date: "Verified Studio Buyer"
        },
        {
          name: "Daniel K.",
          rating: 5,
          title: "Material depth looks even sharper in person",
          body: "Ordered alongside an atelier coupon and received next-day courier tracking. Packaging felt genuinely thoughtful.",
          date: "Verified Repeat Collector"
        }
      ];
      const all = [...custom, ...baseReviews];
      reviewsListEl.innerHTML = all
        .map(
          (r) => `
          <article class="pd-review-item">
            <div class="pd-review-head">
              <strong>${r.name}</strong>
              <span class="star-rating">${V.renderStars(r.rating)}</span>
            </div>
            <h4 class="pd-review-title">${r.title}</h4>
            <p class="pd-review-body">${r.body}</p>
            <span class="pd-review-meta">${r.date}</span>
          </article>
        `
        )
        .join("");
    }

    function syncProduct(product, spinStage = false) {
      currentProduct = product;
      try {
        localStorage.setItem(V.SELECTED_PRODUCT_KEY, product.id);
      } catch {
        /* storage optional */
      }

      const meta = getProductMeta(product);
      document.title = `${product.title} — VELORA`;
      if (bcCategory) {
        bcCategory.textContent = product.category;
        bcCategory.href = `shop.html?category=${encodeURIComponent(product.category)}`;
      }
      if (bcTitle) bcTitle.textContent = product.title;
      if (badgeEl) badgeEl.textContent = product.badge || "VELORA Edition";
      if (catEl) catEl.textContent = product.category;
      if (titleEl) titleEl.textContent = product.title;
      if (starsEl) starsEl.textContent = V.renderStars(product.rating);
      if (reviewsCountEl) reviewsCountEl.textContent = `${product.rating} · ${product.reviews} Verified Reviews`;
      if (priceEl) priceEl.textContent = V.formatMoney(product.price);

      if (mrpEl && savingsEl) {
        if (product.mrp && product.mrp > product.price) {
          mrpEl.textContent = V.formatMoney(product.mrp);
          mrpEl.hidden = false;
          const pct = Math.round(((product.mrp - product.price) / product.mrp) * 100);
          savingsEl.textContent = `Save ${pct}%`;
          savingsEl.hidden = false;
        } else {
          mrpEl.hidden = true;
          savingsEl.hidden = true;
        }
      }

      if (descEl) descEl.textContent = product.description;
      if (craftCopy) {
        craftCopy.innerHTML = `
          <p>${product.description}</p>
          <p>Developed in the VELORA studio under the ${product.category} program, every component is tested for longevity, tactile finish, and balanced ergonomics across daily city wear.</p>
        `;
      }
      if (specsBody) {
        specsBody.innerHTML = meta.specs
          .map(([k, val]) => `<div class="pd-spec-row"><span>${k}</span><strong>${val}</strong></div>`)
          .join("");
      }
      if (careCopy) careCopy.textContent = meta.care;

      showMediaImage(product.image, false);
      renderThumbnails();
      renderSwatches();
      renderSizes(meta);
      renderProductReviews();

      if (wishBtn) {
        const saved = V.isWishlisted(product.id);
        wishBtn.classList.toggle("is-saved", saved);
        wishBtn.setAttribute("aria-pressed", String(saved));
        wishBtn.textContent = saved ? "Saved to Wishlist" : "Save to Wishlist";
      }

      if (spinStage && mainImg) {
        mainImg.classList.remove("is-spinning-360");
        void mainImg.offsetWidth;
        mainImg.classList.add("is-spinning-360");
      }

      if (relatedGrid) {
        const related = V.PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category).slice(0, 4);
        relatedGrid.innerHTML = related.map((item, idx) => renderInteractiveProductCard(item, idx)).join("");
      }
    }

    if (stage) {
      stage.addEventListener("pointermove", (event) => {
        if (activeMediaMode !== "image" || window.matchMedia("(max-width: 991px)").matches) return;
        const rect = stage.getBoundingClientRect();
        const xPct = ((event.clientX - rect.left) / rect.width) * 100;
        const yPct = ((event.clientY - rect.top) / rect.height) * 100;
        const tiltY = ((xPct - 50) / 50) * 8;
        const tiltX = ((50 - yPct) / 50) * 8;
        mainImg.style.transform = `perspective(900px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale(1.03)`;
        if (zoomLens) {
          stage.classList.add("is-zooming");
          zoomLens.style.backgroundPosition = `${xPct.toFixed(1)}% ${yPct.toFixed(1)}%`;
        }
      });

      stage.addEventListener("pointerleave", () => {
        mainImg.style.transform = "";
        if (stage) stage.classList.remove("is-zooming");
      });
    }

    if (spinTrigger) {
      spinTrigger.addEventListener("click", () => {
        showMediaImage(currentProduct.image, false);
        mainImg.classList.remove("is-spinning-360");
        void mainImg.offsetWidth;
        mainImg.classList.add("is-spinning-360");
      });
    }

    if (thumbsWrap) {
      thumbsWrap.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-thumb-idx]");
        if (!btn) return;
        thumbsWrap.querySelectorAll(".pd-thumb-btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        if (btn.dataset.thumbType === "video") {
          showMediaVideo();
        } else {
          showMediaImage(btn.dataset.thumbSrc, btn.dataset.thumbFlip === "true");
        }
      });
    }

    if (swatchesWrap) {
      swatchesWrap.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-variant-id]");
        if (!btn) return;
        const target = V.PRODUCTS.find((p) => p.id === btn.dataset.variantId);
        if (target) syncProduct(target, true);
      });
    }

    if (sizePillsWrap) {
      sizePillsWrap.addEventListener("click", (event) => {
        const pill = event.target.closest("[data-size-val]");
        if (!pill) return;
        selectedSize = pill.dataset.sizeVal;
        sizePillsWrap.querySelectorAll(".pd-size-pill").forEach((p) => {
          const active = p === pill;
          p.classList.toggle("is-active", active);
          p.setAttribute("aria-pressed", String(active));
        });
      });
    }

    if (qtyMinus && qtyPlus && qtyValEl) {
      qtyMinus.addEventListener("click", () => {
        selectedQty = Math.max(1, selectedQty - 1);
        qtyValEl.textContent = String(selectedQty);
      });
      qtyPlus.addEventListener("click", () => {
        selectedQty = Math.min(10, selectedQty + 1);
        qtyValEl.textContent = String(selectedQty);
      });
    }

    if (addBtn) {
      addBtn.addEventListener("click", () => {
        V.flyBadgeToCart(addBtn);
        V.addToCart({ ...currentProduct, variant: selectedSize }, selectedQty);
        V.openCartDrawer();
      });
    }

    if (buyBtn) {
      buyBtn.addEventListener("click", () => {
        V.addToCart({ ...currentProduct, variant: selectedSize }, selectedQty);
        window.location.href = "cart-checkout.html";
      });
    }

    if (wishBtn) {
      wishBtn.addEventListener("click", () => {
        const saved = V.toggleWishlist(currentProduct.id);
        wishBtn.classList.toggle("is-saved", saved);
        wishBtn.setAttribute("aria-pressed", String(saved));
        wishBtn.textContent = saved ? "Saved to Wishlist" : "Save to Wishlist";
      });
    }

    document.querySelectorAll("[data-pd-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.pdTab;
        document.querySelectorAll("[data-pd-tab]").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        document.querySelectorAll("[data-pd-panel]").forEach((panel) => {
          panel.hidden = panel.dataset.pdPanel !== key;
        });
      });
    });

    if (reviewForm) {
      reviewForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const nameInput = document.getElementById("pd-rev-name");
        const titleInput = document.getElementById("pd-rev-title");
        const bodyInput = document.getElementById("pd-rev-body");
        if (!nameInput || !bodyInput) return;
        const list = readJsonStorage(REVIEWS_STORAGE_KEY, []);
        list.unshift({
          productId: currentProduct.id,
          name: nameInput.value.trim(),
          rating: 5,
          title: titleInput ? titleInput.value.trim() : "Studio Review",
          body: bodyInput.value.trim(),
          date: "Just now"
        });
        writeJsonStorage(REVIEWS_STORAGE_KEY, list);
        reviewForm.reset();
        renderProductReviews();
        V.showToast("Thank you — your review is now live on this product.");
      });
    }

    if (sizeOpenBtn && sizeModal) {
      sizeOpenBtn.addEventListener("click", () => {
        sizeModal.hidden = false;
      });
    }
    if (sizeCloseBtn && sizeModal) {
      sizeCloseBtn.addEventListener("click", () => {
        sizeModal.hidden = true;
      });
    }
    if (sizeModal) {
      sizeModal.addEventListener("click", (event) => {
        if (event.target === sizeModal) sizeModal.hidden = true;
      });
    }

    if (relatedGrid) bindCatalogDelegation(relatedGrid);
    syncProduct(currentProduct, false);
  }

  function initOffersPage() {
    const bundleGrid = document.getElementById("offers-bundle-grid");
    const bundlesSection = document.getElementById("offers-bundles-section");
    if (!bundleGrid) return;

    document.querySelectorAll("[data-offer-filter]").forEach((tab) => {
      tab.addEventListener("click", () => {
        const mode = tab.dataset.offerFilter;
        document.querySelectorAll("[data-offer-filter]").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-pressed", String(active));
        });

        const cards = document.querySelectorAll("#offers-flash-grid .offer-card");
        cards.forEach((card) => {
          const sale = Number(card.dataset.salePrice) || 0;
          const orig = Number(card.dataset.originalPrice) || sale || 1;
          const pct = Math.round(((orig - sale) / orig) * 100);
          const stockNum = parseInt(card.querySelector(".offer-stock")?.textContent.replace(/\D/g, "") || "6", 10);

          let show = true;
          if (mode === "max30") show = pct >= 28;
          else if (mode === "lastchance") show = stockNum <= 4;
          else if (mode === "bundles") show = true;
          card.hidden = !show;
        });

        if (mode === "bundles" && bundlesSection) {
          bundlesSection.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    document.querySelectorAll("[data-offer-coupon]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.dataset.offerCoupon;
        V.applyCoupon(code, true);
        V.openCartDrawer();
      });
    });

    bundleGrid.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-add-bundle]");
      if (!btn) return;
      const ids = (btn.dataset.addBundle || "").split(",").map((s) => s.trim()).filter(Boolean);
      ids.forEach((id) => {
        const prod = V.PRODUCTS.find((p) => p.id === id);
        if (prod) V.addToCart(prod, 1);
      });
      V.applyCoupon("ATELIER20", false);
      V.openCartDrawer();
      V.showToast("Bundle Kit added + ATELIER20 applied!");
    });
  }

  function initCartCheckoutPage() {
    const bagList = document.getElementById("checkout-cart-list");
    if (!bagList) return;

    const shipMeterText = document.getElementById("co-shipping-text");
    const shipMeterFill = document.getElementById("co-shipping-fill");
    const couponVault = document.getElementById("co-coupon-vault");
    const couponForm = document.getElementById("co-coupon-form");
    const couponInput = document.getElementById("co-coupon-input");
    const couponClear = document.getElementById("co-coupon-clear");
    const couponFeedback = document.getElementById("co-coupon-feedback");
    const subtotalEl = document.getElementById("co-subtotal");
    const discountLabelEl = document.getElementById("co-discount-label");
    const discountValEl = document.getElementById("co-discount-value");
    const shippingEl = document.getElementById("co-shipping-cost");
    const totalEl = document.getElementById("co-total");

    const stepBtns = Array.from(document.querySelectorAll("[data-co-step-btn]"));
    const stepPanels = Array.from(document.querySelectorAll("[data-co-step-panel]"));
    const shippingForm = document.getElementById("co-shipping-form");
    const deliveryForm = document.getElementById("co-delivery-form");
    const paymentForm = document.getElementById("co-payment-form");
    const confirmCard = document.getElementById("co-confirmation-card");
    const confirmOrderId = document.getElementById("co-order-id");
    const confirmSummary = document.getElementById("co-confirm-summary");

    let activeStep = 1;
    let deliveryUpgrade = 0;

    function setStep(step) {
      activeStep = step;
      stepBtns.forEach((btn) => {
        const s = Number(btn.dataset.coStepBtn);
        btn.classList.toggle("is-active", s === step);
        btn.classList.toggle("is-completed", s < step);
      });
      stepPanels.forEach((panel) => {
        panel.hidden = Number(panel.dataset.coStepPanel) !== step;
      });
    }

    function renderCheckoutSummary() {
      const subtotal = V.state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
      const totals = V.getCartTotals(subtotal);
      const effectiveShipping = subtotal === 0 ? 0 : (deliveryUpgrade > 0 ? deliveryUpgrade : totals.shipping);
      const finalTotal = Math.max(0, subtotal - totals.couponSavings) + effectiveShipping;
      const totalSavings = totals.couponSavings + (deliveryUpgrade === 0 ? totals.shippingSavings : 0);

      if (subtotalEl) subtotalEl.textContent = V.formatMoney(subtotal);
      if (discountLabelEl) discountLabelEl.textContent = totals.coupon ? `${totals.coupon.code} savings` : "Coupon Savings";
      if (discountValEl) {
        discountValEl.textContent = totals.coupon?.type === "service"
          ? "Free returns"
          : (totalSavings > 0 ? `−${V.formatMoney(totalSavings)}` : "$0.00");
      }
      if (shippingEl) {
        shippingEl.textContent = subtotal === 0 ? "$0.00" : (effectiveShipping === 0 ? "Free Express" : V.formatMoney(effectiveShipping));
      }
      if (totalEl) totalEl.textContent = V.formatMoney(finalTotal);

      const pct = Math.min(100, Math.round((subtotal / V.FREE_SHIPPING_THRESHOLD) * 100));
      if (shipMeterFill) shipMeterFill.style.width = `${pct}%`;
      if (shipMeterText) {
        if (subtotal >= V.FREE_SHIPPING_THRESHOLD || totals.coupon?.type === "shipping") {
          shipMeterText.textContent = "Complimentary Express Courier Unlocked";
        } else {
          shipMeterText.textContent = `Add ${V.formatMoney(V.FREE_SHIPPING_THRESHOLD - subtotal)} more for Free Express Shipping`;
        }
      }

      if (couponClear) couponClear.hidden = !V.state.activeCoupon;

      if (couponVault) {
        const vaultCodes = ["WELCOME15", "LAVENDER10", "CRIMSON25", "ATELIER20", "VIP30", "FREESHIP"];
        couponVault.innerHTML = vaultCodes
          .map((code) => {
            const c = V.getRewardCoupon(code);
            if (!c) return "";
            const isApplied = V.state.activeCoupon === code;
            return `<button type="button" class="saved-coupon-pill ${isApplied ? "is-applied" : ""}" data-co-apply="${code}" aria-pressed="${isApplied}">${code} &middot; ${c.label}</button>`;
          })
          .join("");
      }

      if (V.state.cart.length === 0) {
        bagList.innerHTML = `
          <div class="empty-state-card">
            <h3 class="empty-state-title">Your VELORA Bag is Empty</h3>
            <p class="empty-state-copy">Add crafted footwear, timepieces, apparel, or audio pieces to begin checkout.</p>
            <a href="shop.html" class="btn-crimson">Explore Collection</a>
          </div>
        `;
        return;
      }

      bagList.innerHTML = V.state.cart
        .map(
          (item) => `
          <article class="co-bag-item" data-co-id="${item.id}">
            <a href="product-detail.html?id=${item.id}" class="co-bag-thumb-link">
              <img src="${item.image}" alt="${item.title}" class="co-bag-thumb" width="96" height="96">
            </a>
            <div class="co-bag-info">
              <span class="product-category-tag">${item.category}</span>
              <h3 class="co-bag-title"><a href="product-detail.html?id=${item.id}">${item.title}</a></h3>
              <p class="co-bag-meta">${item.variant ? `Option: ${item.variant} · ` : ""}${V.formatMoney(item.price)} each</p>
              <div class="co-bag-actions">
                <div class="qty-stepper">
                  <button type="button" class="qty-btn" data-co-dec="${item.id}" aria-label="Decrease quantity">&minus;</button>
                  <span class="qty-value">${item.qty}</span>
                  <button type="button" class="qty-btn" data-co-inc="${item.id}" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="cart-remove-btn" data-co-remove="${item.id}">Remove</button>
              </div>
            </div>
            <div class="co-bag-line-total">${V.formatMoney(item.price * item.qty)}</div>
          </article>
        `
        )
        .join("");
    }

    bagList.addEventListener("click", (event) => {
      const inc = event.target.closest("[data-co-inc]");
      if (inc) return V.updateCartQty(inc.dataset.coInc, 1);
      const dec = event.target.closest("[data-co-dec]");
      if (dec) return V.updateCartQty(dec.dataset.coDec, -1);
      const rm = event.target.closest("[data-co-remove]");
      if (rm) return V.removeCartItem(rm.dataset.coRemove);
    });

    if (couponVault) {
      couponVault.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-co-apply]");
        if (!btn) return;
        const ok = V.applyCoupon(btn.dataset.coApply, true);
        if (ok && couponFeedback) couponFeedback.textContent = `${btn.dataset.coApply} applied to your order.`;
        renderCheckoutSummary();
      });
    }

    if (couponForm) {
      couponForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const code = couponInput ? couponInput.value : "";
        const ok = V.applyCoupon(code, true);
        if (couponFeedback) {
          couponFeedback.textContent = ok
            ? `${code.trim().toUpperCase()} active.`
            : "Unrecognized coupon code. Try WELCOME15 or CRIMSON25.";
        }
        renderCheckoutSummary();
      });
    }

    if (couponClear) {
      couponClear.addEventListener("click", () => {
        V.clearCoupon();
        if (couponFeedback) couponFeedback.textContent = "Coupon removed.";
        renderCheckoutSummary();
      });
    }

    document.querySelectorAll("[data-co-prev]").forEach((btn) => {
      btn.addEventListener("click", () => setStep(Number(btn.dataset.coPrev)));
    });

    document.querySelectorAll('input[name="co-delivery-method"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        deliveryUpgrade = radio.value === "overnight" ? 18 : 0;
        renderCheckoutSummary();
      });
    });

    if (shippingForm) {
      shippingForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (V.state.cart.length === 0) {
          V.showToast("Add items to your bag before continuing.");
          return;
        }
        setStep(2);
      });
    }

    if (deliveryForm) {
      deliveryForm.addEventListener("submit", (event) => {
        event.preventDefault();
        setStep(3);
      });
    }

    if (paymentForm) {
      paymentForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (V.state.cart.length === 0) {
          V.showToast("Your bag is empty.");
          return;
        }
        const subtotal = V.state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
        const totals = V.getCartTotals(subtotal);
        const effShipping = deliveryUpgrade > 0 ? deliveryUpgrade : totals.shipping;
        const orderTotal = Math.max(0, subtotal - totals.couponSavings) + effShipping;
        const orderId = `VLR-${Math.floor(10000 + Math.random() * 89999)}`;

        const fullName = document.getElementById("co-full-name")?.value.trim() || "VELORA Guest";
        const email = document.getElementById("co-email")?.value.trim() || "studio@velora.com";

        const orders = readJsonStorage(ORDERS_STORAGE_KEY, []);
        orders.unshift({
          id: orderId,
          date: "Today",
          status: "Preparing in Studio",
          total: orderTotal,
          recipient: fullName,
          email,
          items: V.state.cart.map((i) => ({ id: i.id, title: i.title, qty: i.qty, price: i.price, image: i.image }))
        });
        writeJsonStorage(ORDERS_STORAGE_KEY, orders);

        if (confirmOrderId) confirmOrderId.textContent = orderId;
        if (confirmSummary) {
          confirmSummary.textContent = `Confirmed for ${fullName} (${email}) — Total charged: ${V.formatMoney(orderTotal)}. View tracking anytime under Wishlist & Account.`;
        }
        stepPanels.forEach((p) => (p.hidden = true));
        if (confirmCard) confirmCard.hidden = false;

        V.state.cart = [];
        V.persistCart();
        V.renderCart();
        renderCheckoutSummary();
        V.showToast(`Order ${orderId} confirmed!`);
      });
    }

    window.addEventListener("velora:cartchange", renderCheckoutSummary);
    setStep(1);
    renderCheckoutSummary();
  }

  function initWishlistAccountPage() {
    const wishGrid = document.getElementById("account-wishlist-grid");
    if (!wishGrid) return;

    const ordersList = document.getElementById("account-orders-list");
    const couponsGrid = document.getElementById("account-coupons-grid");
    const profileForm = document.getElementById("account-profile-form");
    const profileFeedback = document.getElementById("account-profile-feedback");
    const wishCountStat = document.getElementById("acc-stat-wish");
    const orderCountStat = document.getElementById("acc-stat-orders");
    const couponCountStat = document.getElementById("acc-stat-coupons");

    const savedProfile = readJsonStorage(PROFILE_STORAGE_KEY, {
      name: "Alex Mercer",
      email: "alex@velora.studio",
      city: "Portland, OR"
    });
    const nameField = document.getElementById("acc-name");
    const emailField = document.getElementById("acc-email");
    const cityField = document.getElementById("acc-city");
    if (nameField) nameField.value = savedProfile.name || "";
    if (emailField) emailField.value = savedProfile.email || "";
    if (cityField) cityField.value = savedProfile.city || "";

    function renderWishlist() {
      const ids = V.getWishlist();
      if (wishCountStat) wishCountStat.textContent = String(ids.length);
      const items = V.PRODUCTS.filter((p) => ids.includes(p.id));
      if (items.length === 0) {
        wishGrid.innerHTML = `
          <div class="empty-state-card">
            <h3 class="empty-state-title">No saved items yet</h3>
            <p class="empty-state-copy">Tap the heart icon on any collection piece to keep it queued in your VELORA wishlist.</p>
            <a href="shop.html" class="btn-crimson">Browse Collection</a>
          </div>
        `;
        return;
      }
      wishGrid.innerHTML = items.map((item, idx) => renderInteractiveProductCard(item, idx)).join("");
    }

    function renderOrders() {
      const savedOrders = readJsonStorage(ORDERS_STORAGE_KEY, []);
      const orders = savedOrders.length > 0
        ? savedOrders
        : [
            {
              id: "VLR-84920",
              date: "Archive Dispatch",
              status: "Delivered · Signed",
              total: 245,
              recipient: savedProfile.name,
              items: [{ id: "hero-aether-iridescent", title: "Aether Runner 01 — Lavender Iridescent", qty: 1, price: 245, image: "images/hero-shoe-lavender.png" }]
            }
          ];
      if (orderCountStat) orderCountStat.textContent = String(orders.length);

      if (ordersList) {
        ordersList.innerHTML = orders
          .map(
            (ord) => {
              const delivered = ord.status.toLowerCase().includes("delivered");
              const stepCount = delivered ? 4 : 2;
              return `
            <article class="acc-order-card">
              <div class="acc-order-top">
                <div>
                  <span class="product-category-tag">Order ${ord.id}</span>
                  <h3 class="acc-order-status">${ord.status}</h3>
                </div>
                <div class="acc-order-meta">
                  <span>${ord.date}</span>
                  <strong>${V.formatMoney(ord.total)}</strong>
                </div>
              </div>
              <div class="acc-order-items">
                ${ord.items.map((it) => `<span>${it.qty}&times; ${it.title}</span>`).join(" &bull; ")}
              </div>
              <div class="acc-tracker" aria-label="4-step order fulfillment progress">
                <span class="acc-track-step ${stepCount >= 1 ? "is-done" : ""}">01 Order Placed</span>
                <span class="acc-track-step ${stepCount >= 2 ? "is-done" : ""}">02 Studio Check</span>
                <span class="acc-track-step ${stepCount >= 3 ? "is-done" : ""}">03 Express Air</span>
                <span class="acc-track-step ${stepCount >= 4 ? "is-done" : ""}">04 Delivered</span>
              </div>
            </article>
          `;
            }
          )
          .join("");
      }
    }

    function renderAccountCoupons() {
      if (!couponsGrid) return;
      const codes = V.state.unlockedCoupons.length > 0 ? V.state.unlockedCoupons : ["WELCOME15", "LAVENDER10", "CRIMSON25"];
      if (couponCountStat) couponCountStat.textContent = String(codes.length);
      couponsGrid.innerHTML = codes
        .map((code) => {
          const coupon = V.getRewardCoupon(code);
          if (!coupon) return "";
          const active = V.state.activeCoupon === code;
          return `
            <article class="acc-coupon-card ${active ? "is-active" : ""}">
              <span class="acc-coupon-code">${coupon.code}</span>
              <strong class="acc-coupon-label">${coupon.label}</strong>
              <p class="acc-coupon-copy">${coupon.winText}</p>
              <button type="button" class="btn-crimson btn-full" data-acc-apply="${coupon.code}">${active ? "Applied to Bag" : "Apply to Bag"}</button>
            </article>
          `;
        })
        .join("");
    }

    if (couponsGrid) {
      couponsGrid.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-acc-apply]");
        if (!btn) return;
        V.applyCoupon(btn.dataset.accApply, true);
        renderAccountCoupons();
        V.openCartDrawer();
      });
    }

    if (profileForm) {
      profileForm.addEventListener("submit", (event) => {
        event.preventDefault();
        writeJsonStorage(PROFILE_STORAGE_KEY, {
          name: nameField ? nameField.value.trim() : "",
          email: emailField ? emailField.value.trim() : "",
          city: cityField ? cityField.value.trim() : ""
        });
        if (profileFeedback) profileFeedback.textContent = "Member profile preferences saved locally.";
        V.showToast("VELORA Member Profile updated");
      });
    }

    document.querySelectorAll("[data-acc-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.accTab;
        document.querySelectorAll("[data-acc-tab]").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        document.querySelectorAll("[data-acc-panel]").forEach((panel) => {
          panel.hidden = panel.dataset.accPanel !== key;
        });
      });
    });

    bindCatalogDelegation(wishGrid, renderWishlist);
    renderWishlist();
    renderOrders();
    renderAccountCoupons();
  }

  function initSupportFaqPage() {
    const form = document.getElementById("support-inquiry-form");
    if (!form) return;

    const feedback = document.getElementById("support-inquiry-feedback");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (feedback) {
        feedback.textContent = "Concierge ticket logged (#VLR-HELP). A VELORA specialist will reply within 2 hours.";
      }
      form.reset();
      V.showToast("Concierge inquiry dispatched");
    });

    document.querySelectorAll("[data-sg-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.sgTab;
        document.querySelectorAll("[data-sg-tab]").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-pressed", String(active));
        });
        document.querySelectorAll("[data-sg-panel]").forEach((panel) => {
          panel.hidden = panel.dataset.sgPanel !== key;
        });
      });
    });

    const fitCalcForm = document.getElementById("fit-calc-form");
    const fitCalcResult = document.getElementById("fit-calc-result");
    if (fitCalcForm && fitCalcResult) {
      fitCalcForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const cat = document.getElementById("fit-cat")?.value || "footwear";
        const val = Number(document.getElementById("fit-measure")?.value) || 0;
        let msg = "";
        if (cat === "footwear") {
          const us = val <= 25.5 ? "US 7.5" : val <= 26.5 ? "US 8.5" : val <= 27.5 ? "US 9.5" : val <= 28.5 ? "US 10.5" : "US 11.5";
          msg = `Recommended Aether Runner Size: ${us} (based on ${val} cm foot length).`;
        } else if (cat === "watches") {
          const dia = val < 16 ? "36mm Studio Case (18mm strap)" : val <= 18.5 ? "38mm Chrono Case (20mm strap)" : "40mm Sport Case (20mm strap)";
          msg = `Recommended Chrono Case & Strap: ${dia} for a ${val} cm wrist.`;
        } else {
          const sz = val < 38 ? "Small (S)" : val <= 41 ? "Medium (M)" : val <= 44 ? "Large (L)" : "Extra Large (XL)";
          msg = `Recommended Everyday Overshirt Fit: ${sz} for a ${val}" chest.`;
        }
        fitCalcResult.textContent = msg;
        fitCalcResult.hidden = false;
      });
    }
  }

  syncActiveNav();
  initShopPage();
  initProductDetailPage();
  initOffersPage();
  initCartCheckoutPage();
  initWishlistAccountPage();
  initSupportFaqPage();
})();
