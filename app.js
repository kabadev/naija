/* ==========================================================================
   NAIJA ATELIER — Multi-Page E-Commerce Application Logic
   Pages supported:
   - index.html (data-page="home")
   - products.html (data-page="products")
   - product-details.html (data-page="product-details")
   - cart.html (data-page="cart")
   - about.html (data-page="about")
   - contact.html (data-page="contact")
   ========================================================================== */

(() => {
  'use strict';

  const CURRENCIES = {
    NGN: { symbol: '₦', rate: 1 },
    USD: { symbol: '$', rate: 1 / 1600 },
    GBP: { symbol: '£', rate: 1 / 2050 }
  };

  const HERO_SLIDES = [
    {
      image: 'assets/images/hero-ankara.jpg',
      tag: 'NEW SEASON · ANKARA COUTURE',
      title: 'Vibrant Nigerian Heritage, Sculpted for Now.',
      desc: 'Handcrafted Ankara silhouettes, artisan Adire silks, and modern woven Aso-Oke designed in Lagos with seamless local & global delivery.'
    },
    {
      image: 'assets/images/adire-kaftan.jpg',
      tag: 'ABEOKUTA ARTISAN · ADIRE SILK',
      title: 'Fluid Hand-Dyed Adire for Effortless Luxury.',
      desc: 'Small-batch batik tie-dyed silk boubous crafted by master artisans in Abeokuta—breathable, luminous, and unmistakably Nigerian.'
    },
    {
      image: 'assets/images/asooke-set.jpg',
      tag: 'HERITAGE WEAVE · ASO-OKE EDIT',
      title: 'Contemporary Aso-Oke Tailored to Command.',
      desc: 'Architectural blush-pink and metallic hand-loomed Aso-Oke sets engineered for modern celebrations, galas, and statement dressing.'
    }
  ];

  const PRODUCTS = [
    {
      id: 'nj-01',
      name: 'Zaria Sculptural Ankara Dress',
      category: 'ankara',
      fabric: '100% Cotton Wax Ankara',
      badge: 'Bestseller',
      priceNGN: 85000,
      image: 'assets/images/hero-ankara.jpg',
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'Bespoke'],
      origin: 'Tailored in Victoria Island, Lagos',
      care: 'Dry clean or gentle cold hand wash',
      description: 'Architectural midi dress cut from vibrant pink, cream, and gold geometric Ankara wax print. Fully lined in breathable cotton voile with concealed side pockets.'
    },
    {
      id: 'nj-02',
      name: 'Abeokuta Rose Adire Boubou',
      category: 'adire',
      fabric: 'Hand-Dyed Adire Silk',
      badge: 'Artisan Edit',
      priceNGN: 98000,
      image: 'assets/images/adire-kaftan.jpg',
      sizes: ['S', 'M', 'L', 'XL', 'One Size'],
      origin: 'Hand-dyed in Abeokuta, Ogun State',
      care: 'Cold hand wash separately, shade dry',
      description: 'Flowing floor-grazing kaftan hand-dyed in blush rose and magenta tie-dye motifs. Lightweight mulberry silk blend ideal for resort evenings and festive gatherings.'
    },
    {
      id: 'nj-03',
      name: 'Eko Blush Aso-Oke Two-Piece',
      category: 'asooke',
      fabric: 'Hand-Loomed Aso-Oke',
      badge: 'Limited Run',
      priceNGN: 165000,
      image: 'assets/images/asooke-set.jpg',
      sizes: ['XS', 'S', 'M', 'L', 'Bespoke'],
      origin: 'Hand-loomed in Iseyin & Lagos',
      care: 'Professional dry clean only',
      description: 'Structured corset bodice paired with sweeping wide-leg trousers woven in blush pink and champagne metallic Aso-Oke thread by master weavers.'
    },
    {
      id: 'nj-04',
      name: 'Victoria Tailored Ankara Blazer Set',
      category: 'ankara',
      fabric: 'Structured Ankara Weave',
      badge: 'New In',
      priceNGN: 112000,
      image: 'assets/images/ankara-blazer.jpg',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      origin: 'Tailored in Lagos, Nigeria',
      care: 'Dry clean recommended',
      description: 'Sharp single-breasted blazer and pleated midi skirt co-ord in berry pink and ivory geometric print. Transition effortlessly from boardroom to cocktail hour.'
    },
    {
      id: 'nj-05',
      name: 'Oba Embroidered Rose Silk Gown',
      category: 'bespoke',
      fabric: 'Bespoke Silk & Threadwork',
      badge: 'Bespoke',
      priceNGN: 240000,
      image: 'assets/images/bespoke-gown.jpg',
      sizes: ['S', 'M', 'L', 'Bespoke'],
      origin: 'Custom made in Lagos Atelier',
      care: 'Specialist dry clean only',
      description: 'Regal ceremonial evening gown with tonal hand-embroidery inspired by heritage Agbada motifs. Made to order with complimentary custom measurement fitting.'
    },
    {
      id: 'nj-06',
      name: 'Ibadan Beaded Clutch & Brass Set',
      category: 'accessories',
      fabric: 'Hand-Beaded & Brass',
      badge: 'Handcrafted',
      priceNGN: 48000,
      image: 'assets/images/beaded-accessories.jpg',
      sizes: ['One Size'],
      origin: 'Handcrafted in Ibadan, Oyo State',
      care: 'Store in dust bag; wipe gently',
      description: 'Artisanal mini clutch hand-woven with rose, pearl, and gold glass beads, paired with sculptural hammered brass statement earrings.'
    },
    {
      id: 'nj-07',
      name: 'Lekki Wrap Adire Resort Dress',
      category: 'adire',
      fabric: 'Organic Cotton Adire',
      badge: 'Sale -15%',
      priceNGN: 68000,
      image: 'assets/images/adire-kaftan.jpg',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      origin: 'Hand-dyed in Abeokuta, Nigeria',
      care: 'Gentle cold wash',
      description: 'Sun-drenched wrap silhouette crafted from breathable hand-dyed cotton Adire in soft blush and berry tones. Effortless tie waist for a flattering drape.'
    },
    {
      id: 'nj-08',
      name: 'Ikoyi Heritage Aso-Oke Cape',
      category: 'bespoke',
      fabric: 'Metallic Aso-Oke',
      badge: 'Couture',
      priceNGN: 145000,
      image: 'assets/images/asooke-set.jpg',
      sizes: ['S', 'M', 'L', 'Bespoke'],
      origin: 'Hand-loomed in Southwest Nigeria',
      care: 'Dry clean only',
      description: 'Statement cropped ceremonial cape woven in blush rose and champagne gold Aso-Oke, finished with satin interior binding for structured elegance.'
    }
  ];

  const DEFAULT_ORDERS = {
    'NJ-2026-8421': {
      customer: 'Amara Okafor',
      item: 'Eko Blush Aso-Oke Two-Piece (Size M)',
      courier: 'DHL Express · Lagos → London',
      eta: 'Est. Delivery: 3 Business Days',
      stepIndex: 2
    },
    'NJ-2026-7710': {
      customer: 'Chidi Eze',
      item: 'Zaria Sculptural Ankara Dress (Bespoke)',
      courier: 'Lagos Same-Day Dispatch',
      eta: 'Out for delivery today',
      stepIndex: 3
    }
  };

  // Shared Persistent State
  const state = {
    page: document.body.dataset.page || 'home',
    currency: localStorage.getItem('nj_currency') || 'NGN',
    cart: JSON.parse(localStorage.getItem('nj_cart') || '[]'),
    wishlist: JSON.parse(localStorage.getItem('nj_wishlist') || '[]'),
    orders: Object.assign({}, DEFAULT_ORDERS, JSON.parse(localStorage.getItem('nj_orders') || '{}')),
    followingShop: localStorage.getItem('nj_follow') === 'true',
    category: 'all',
    sort: 'featured',
    promoApplied: false,
    shippingNGN: 4500,
    selectedGateway: 'Paystack'
  };

  // Helpers
  function formatPrice(ngnAmount) {
    const cfg = CURRENCIES[state.currency] || CURRENCIES.NGN;
    return `${cfg.symbol}${Math.round(ngnAmount * cfg.rate).toLocaleString()}`;
  }

  function saveState() {
    localStorage.setItem('nj_currency', state.currency);
    localStorage.setItem('nj_cart', JSON.stringify(state.cart));
    localStorage.setItem('nj_wishlist', JSON.stringify(state.wishlist));
    localStorage.setItem('nj_orders', JSON.stringify(state.orders));
    localStorage.setItem('nj_follow', String(state.followingShop));
  }

  let toastTimer;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  }

  function updateHeaderBadges() {
    const cartCountEl = document.getElementById('cartCount');
    if (cartCountEl) {
      const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
      cartCountEl.textContent = String(count);
    }

    const wishlistBadge = document.getElementById('wishlistBadge');
    if (wishlistBadge) {
      wishlistBadge.textContent = String(state.wishlist.length);
      wishlistBadge.hidden = state.wishlist.length === 0;
    }
  }

  function updateStaticPrices() {
    document.querySelectorAll('[data-price-ngn]').forEach((el) => {
      el.textContent = formatPrice(Number(el.dataset.priceNgn));
    });
  }

  function addToCart(productId, size = 'M', qty = 1) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const key = `${productId}__${size}`;
    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        key,
        id: product.id,
        name: product.name,
        priceNGN: product.priceNGN,
        image: product.image,
        size,
        qty
      });
    }
    saveState();
    updateHeaderBadges();
    showToast(`Added "${product.name}" (${size}) to your bag`);
  }

  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    const product = PRODUCTS.find((p) => p.id === productId);
    if (idx >= 0) {
      state.wishlist.splice(idx, 1);
      showToast('Removed from saved looks');
    } else {
      state.wishlist.push(productId);
      showToast(`Saved "${product ? product.name : 'piece'}" ♥`);
    }
    saveState();
    updateHeaderBadges();
    renderCurrentPage();
  }

  // Reusable Product Card HTML (links directly to product-details.html?id=...)
  function productCardHTML(product) {
    const isSaved = state.wishlist.includes(product.id);
    const detailUrl = `product-details.html?id=${encodeURIComponent(product.id)}`;
    return `
      <article class="product-card" data-id="${product.id}">
        <div class="product-media">
          <a href="${detailUrl}" aria-label="View ${product.name}">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
          </a>
          <span class="product-badge">${product.badge}</span>
          <button type="button" class="wishlist-btn ${isSaved ? 'saved' : ''}" data-action="wishlist" data-id="${product.id}" aria-label="Save ${product.name}">
            ${isSaved ? '♥' : '♡'}
          </button>
        </div>
        <div class="product-info">
          <span class="product-fabric">${product.fabric}</span>
          <a href="${detailUrl}" class="product-title">${product.name}</a>
          <div class="product-bottom">
            <span class="product-price">${formatPrice(product.priceNGN)}</span>
            <button type="button" class="add-bag-btn" data-action="add" data-id="${product.id}">
              + Add to Bag
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function bindProductGridEvents(gridEl) {
    if (!gridEl || gridEl.dataset.bound === 'true') return;
    gridEl.dataset.bound = 'true';
    gridEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const { action, id } = btn.dataset;
      if (action === 'wishlist') {
        e.preventDefault();
        toggleWishlist(id);
      } else if (action === 'add') {
        e.preventDefault();
        addToCart(id, 'M', 1);
      }
    });
  }

  // ==========================================================================
  // PAGE RENDERERS
  // ==========================================================================

  // 1. HOME PAGE
  function renderHomePage() {
    const grid = document.getElementById('featuredProductGrid');
    if (grid) {
      grid.innerHTML = PRODUCTS.slice(0, 4).map(productCardHTML).join('');
      bindProductGridEvents(grid);
    }
  }

  function initHomeHero() {
    const thumbBtns = document.querySelectorAll('.thumb-btn');
    const heroImg = document.getElementById('heroMainImg');
    const heroTag = document.getElementById('heroTag');
    const heroTitle = document.getElementById('heroTitle');
    const heroDesc = document.getElementById('heroDesc');
    if (!thumbBtns.length || !heroImg) return;

    thumbBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.slide);
        const slide = HERO_SLIDES[idx];
        if (!slide) return;
        heroImg.style.opacity = '0.35';
        setTimeout(() => {
          heroImg.src = slide.image;
          heroImg.alt = slide.title;
          heroTag.textContent = slide.tag;
          heroTitle.textContent = slide.title;
          heroDesc.textContent = slide.desc;
          heroImg.style.opacity = '1';
        }, 140);
        thumbBtns.forEach((b, i) => b.classList.toggle('active', i === idx));
      });
    });
  }

  // 2. PRODUCTS PAGE
  function renderProductsPage() {
    const grid = document.getElementById('catalogProductGrid');
    if (!grid) return;

    let list = state.category === 'all'
      ? [...PRODUCTS]
      : PRODUCTS.filter((p) => p.category === state.category);

    if (state.sort === 'price-asc') {
      list.sort((a, b) => a.priceNGN - b.priceNGN);
    } else if (state.sort === 'price-desc') {
      list.sort((a, b) => b.priceNGN - a.priceNGN);
    }

    grid.innerHTML = list.map(productCardHTML).join('');
    bindProductGridEvents(grid);
  }

  function initProductsControls() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.dataset.category;
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderProductsPage();
      });
    });

    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        state.sort = e.target.value;
        renderProductsPage();
      });
    }
  }

  // 3. PRODUCT DETAILS PAGE
  let detailSelectedSize = 'M';
  let detailQty = 1;

  function renderProductDetailsPage() {
    const container = document.getElementById('productDetailContainer');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || PRODUCTS[0].id;
    const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

    document.title = `${product.name} — NAIJA ATELIER`;
    const bc = document.getElementById('breadcrumbProduct');
    if (bc) bc.textContent = product.name;

    if (!product.sizes.includes(detailSelectedSize)) {
      detailSelectedSize = product.sizes.includes('M') ? 'M' : product.sizes[0];
    }

    const isSaved = state.wishlist.includes(product.id);

    container.innerHTML = `
      <div class="detail-grid">
        <div class="detail-gallery">
          <div class="detail-main-img" id="detailZoomWrap" title="Click to zoom fabric texture">
            <img src="${product.image}" alt="${product.name}" />
            <span class="zoom-hint glass-pill">🔍 Tap image to zoom fabric</span>
          </div>
        </div>

        <div class="detail-info">
          <span class="product-fabric">${product.fabric} · ${product.badge}</span>
          <h1>${product.name}</h1>
          <div class="detail-price">${formatPrice(product.priceNGN)}</div>
          <p class="detail-desc">${product.description}</p>

          <div>
            <p style="font-size:0.82rem;font-weight:600;color:var(--text-muted);margin-bottom:8px;">Select Size</p>
            <div class="size-row" id="detailSizes">
              ${product.sizes
                .map(
                  (sz) =>
                    `<button type="button" class="size-btn ${sz === detailSelectedSize ? 'active' : ''}" data-size="${sz}">${sz}</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="detail-actions">
            <div class="detail-qty">
              <button type="button" class="qty-btn" id="detailQtyDec" aria-label="Decrease quantity">−</button>
              <span id="detailQtyVal">${detailQty}</span>
              <button type="button" class="qty-btn" id="detailQtyInc" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="btn btn-primary btn-pill" id="detailAddBtn" style="flex:1;min-width:190px;">
              Add to Bag — ${formatPrice(product.priceNGN * detailQty)}
            </button>
            <button type="button" class="btn btn-soft btn-pill" id="detailSaveBtn">
              ${isSaved ? '♥ Saved' : '♡ Save Look'}
            </button>
          </div>

          <div class="size-guide-box">
            <strong>Nigerian &amp; Global Size Guide:</strong>
            XS (UK 6 / US 2) · S (UK 8 / US 4) · M (UK 10–12 / US 6–8) · L (UK 14 / US 10) · XL (UK 16 / US 12).
            Need custom measurements? <a href="about.html#bespoke" style="color:var(--pink-primary);font-weight:700;">Book Bespoke Tailoring →</a>
          </div>

          <div class="detail-specs">
            <div class="spec-pill">
              <strong>Craft Origin</strong>
              <span>${product.origin}</span>
            </div>
            <div class="spec-pill">
              <strong>Garment Care</strong>
              <span>${product.care}</span>
            </div>
          </div>
        </div>
      </div>
    `;

    // Interactive bindings for Product Detail controls
    const zoomWrap = document.getElementById('detailZoomWrap');
    zoomWrap.addEventListener('click', () => zoomWrap.classList.toggle('zoomed'));

    document.getElementById('detailSizes').addEventListener('click', (e) => {
      const btn = e.target.closest('.size-btn');
      if (!btn) return;
      detailSelectedSize = btn.dataset.size;
      renderProductDetailsPage();
    });

    document.getElementById('detailQtyDec').addEventListener('click', () => {
      detailQty = Math.max(1, detailQty - 1);
      renderProductDetailsPage();
    });

    document.getElementById('detailQtyInc').addEventListener('click', () => {
      detailQty += 1;
      renderProductDetailsPage();
    });

    document.getElementById('detailAddBtn').addEventListener('click', () => {
      addToCart(product.id, detailSelectedSize, detailQty);
    });

    document.getElementById('detailSaveBtn').addEventListener('click', () => {
      toggleWishlist(product.id);
    });

    // Related Products
    const relatedGrid = document.getElementById('relatedProductGrid');
    if (relatedGrid) {
      const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
      relatedGrid.innerHTML = related.map(productCardHTML).join('');
      bindProductGridEvents(relatedGrid);
    }
  }

  // 4. CART PAGE
  function getCartTotals() {
    const subtotalNGN = state.cart.reduce((sum, item) => sum + item.priceNGN * item.qty, 0);
    const discountNGN = state.promoApplied ? Math.round(subtotalNGN * 0.1) : 0;
    const shippingNGN = state.cart.length > 0 ? state.shippingNGN : 0;
    const totalNGN = Math.max(0, subtotalNGN - discountNGN + shippingNGN);
    return { subtotalNGN, discountNGN, shippingNGN, totalNGN };
  }

  function renderCartPage() {
    const itemsEl = document.getElementById('cartPageItems');
    if (!itemsEl) return;

    if (state.cart.length === 0) {
      itemsEl.innerHTML = `
        <div class="empty-state">
          <p style="font-size:1.05rem;font-weight:600;color:var(--text-dark);">Your shopping bag is currently empty.</p>
          <p style="margin:8px 0 18px;">Explore our Ankara, Adire, and Aso-Oke collections to add your favorite pieces.</p>
          <a href="products.html" class="btn btn-primary btn-pill">Browse Products</a>
        </div>
      `;
    } else {
      itemsEl.innerHTML = state.cart
        .map(
          (item) => `
            <div class="cart-page-item">
              <a href="product-details.html?id=${encodeURIComponent(item.id)}">
                <img src="${item.image}" alt="${item.name}" />
              </a>
              <div class="cart-item-info">
                <a href="product-details.html?id=${encodeURIComponent(item.id)}" class="cart-item-title">${item.name}</a>
                <span class="cart-item-meta">Size: ${item.size} · Unit: ${formatPrice(item.priceNGN)}</span>
                <div class="qty-controls">
                  <button type="button" class="qty-btn" data-cart-action="dec" data-key="${item.key}" aria-label="Decrease quantity">−</button>
                  <span style="min-width:20px;text-align:center;font-weight:700;">${item.qty}</span>
                  <button type="button" class="qty-btn" data-cart-action="inc" data-key="${item.key}" aria-label="Increase quantity">+</button>
                </div>
              </div>
              <div class="cart-page-item-actions">
                <strong>${formatPrice(item.priceNGN * item.qty)}</strong>
                <button type="button" class="remove-link-btn" data-cart-action="remove" data-key="${item.key}">Remove</button>
              </div>
            </div>
          `
        )
        .join('');
    }

    const { subtotalNGN, discountNGN, shippingNGN, totalNGN } = getCartTotals();
    const subEl = document.getElementById('cartSubtotal');
    const discRow = document.getElementById('discountRow');
    const discEl = document.getElementById('cartDiscount');
    const shipEl = document.getElementById('cartShipping');
    const totEl = document.getElementById('cartTotal');

    if (subEl) subEl.textContent = formatPrice(subtotalNGN);
    if (discRow) discRow.hidden = !state.promoApplied;
    if (discEl) discEl.textContent = `-${formatPrice(discountNGN)}`;
    if (shipEl) shipEl.textContent = formatPrice(shippingNGN);
    if (totEl) totEl.textContent = formatPrice(totalNGN);
  }

  function initCartPageControls() {
    const itemsEl = document.getElementById('cartPageItems');
    if (itemsEl) {
      itemsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-cart-action]');
        if (!btn) return;
        const { cartAction, key } = btn.dataset;
        const item = state.cart.find((i) => i.key === key);
        if (!item) return;
        if (cartAction === 'inc') item.qty += 1;
        else if (cartAction === 'dec') item.qty -= 1;
        else if (cartAction === 'remove') item.qty = 0;

        if (item.qty <= 0) {
          state.cart = state.cart.filter((i) => i.key !== key);
        }
        saveState();
        updateHeaderBadges();
        renderCartPage();
      });
    }

    const applyPromoBtn = document.getElementById('applyPromoBtn');
    const promoInput = document.getElementById('promoInput');
    if (applyPromoBtn && promoInput) {
      applyPromoBtn.addEventListener('click', () => {
        if (promoInput.value.trim().toUpperCase() === 'NAIJA10') {
          state.promoApplied = true;
          renderCartPage();
          showToast('Promo code NAIJA10 applied — 10% off!');
        } else {
          showToast('Invalid code. Try NAIJA10 for 10% off.');
        }
      });
    }

    const shippingRegion = document.getElementById('shippingRegion');
    if (shippingRegion) {
      shippingRegion.addEventListener('change', (e) => {
        state.shippingNGN = Number(e.target.value);
        renderCartPage();
      });
    }

    const paymentPills = document.getElementById('paymentPills');
    if (paymentPills) {
      paymentPills.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-gateway]');
        if (!btn) return;
        state.selectedGateway = btn.dataset.gateway;
        paymentPills.querySelectorAll('.pill-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    }

    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (state.cart.length === 0) {
          showToast('Your shopping bag is empty! Add an item first.');
          return;
        }
        const customerName = document.getElementById('chkName').value.trim();
        const orderId = `NJ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
        const summary = state.cart.map((i) => `${i.name} (${i.size} ×${i.qty})`).join(', ');

        state.orders[orderId] = {
          customer: customerName,
          item: summary,
          courier: state.shippingNGN === 48000 ? 'DHL Express Worldwide' : 'Naija Atelier Dispatch',
          eta: 'Order confirmed · Preparing for dispatch',
          stepIndex: 0
        };

        state.cart = [];
        state.promoApplied = false;
        saveState();
        updateHeaderBadges();
        renderCartPage();
        checkoutForm.reset();

        const trackInput = document.getElementById('trackInput');
        if (trackInput) trackInput.value = orderId;
        showToast(`Order ${orderId} confirmed via ${state.selectedGateway}!`);
      });
    }

    // Order Tracking Form
    const trackForm = document.getElementById('trackForm');
    const trackInput = document.getElementById('trackInput');
    const trackResult = document.getElementById('trackResult');
    if (trackForm && trackInput && trackResult) {
      trackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = trackInput.value.trim().toUpperCase();
        const order = state.orders[code];
        trackResult.hidden = false;
        if (!order) {
          trackResult.innerHTML = `<strong>No order found for "${code}".</strong> Try sample ID <code>NJ-2026-8421</code>.`;
          return;
        }
        const steps = ['Confirmed', 'Tailoring', 'Dispatched', 'Delivered'];
        trackResult.innerHTML = `
          <div><strong>${code}</strong> · ${order.customer}</div>
          <div style="margin-top:4px;color:var(--text-muted);">${order.item}</div>
          <div style="margin-top:4px;font-weight:600;color:var(--pink-text);">${order.courier} — ${order.eta}</div>
          <div class="track-steps">
            ${steps.map((s, idx) => `<span class="track-step ${idx <= order.stepIndex ? 'done' : ''}">${s}</span>`).join('')}
          </div>
        `;
      });
    }
  }

  // ==========================================================================
  // SHARED CONTROLS (Header, Currency, Search, Wishlist Modal, Forms, Footer)
  // ==========================================================================
  function setCurrency(curr) {
    if (!CURRENCIES[curr]) return;
    state.currency = curr;
    const select = document.getElementById('currencySelect');
    if (select) select.value = curr;
    const mobilePills = document.getElementById('mobileCurrencyPills');
    if (mobilePills) {
      mobilePills.querySelectorAll('.pill-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.currency === curr);
      });
    }
    saveState();
    updateStaticPrices();
    renderCurrentPage();
  }

  function renderWishlistModal() {
    const listEl = document.getElementById('wishlistList');
    if (!listEl) return;
    if (state.wishlist.length === 0) {
      listEl.innerHTML = `<div class="empty-state">You haven't saved any looks yet. Tap ♡ on any piece to save it here.</div>`;
      return;
    }
    listEl.innerHTML = state.wishlist
      .map((id) => {
        const p = PRODUCTS.find((item) => item.id === id);
        if (!p) return '';
        return `
          <div class="cart-item" style="background: var(--surface-input);">
            <a href="product-details.html?id=${encodeURIComponent(p.id)}">
              <img src="${p.image}" alt="${p.name}" />
            </a>
            <div class="cart-item-info">
              <a href="product-details.html?id=${encodeURIComponent(p.id)}" class="cart-item-title">${p.name}</a>
              <span class="cart-item-meta">${formatPrice(p.priceNGN)}</span>
              <div class="qty-controls">
                <button type="button" class="add-bag-btn" data-wl-add="${p.id}">Add to Bag</button>
                <button type="button" class="pill-btn" data-wl-remove="${p.id}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderSearchResults(query) {
    const resultsEl = document.getElementById('searchResults');
    if (!resultsEl) return;
    const q = query.trim().toLowerCase();
    const matches = q
      ? PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.fabric.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        )
      : PRODUCTS.slice(0, 4);

    if (matches.length === 0) {
      resultsEl.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">No pieces found for "${query}". Try Ankara, Adire, or Aso-Oke.</div>`;
      return;
    }

    resultsEl.innerHTML = matches
      .map(
        (p) => `
          <a href="product-details.html?id=${encodeURIComponent(p.id)}" class="search-item">
            <img src="${p.image}" alt="${p.name}" />
            <div>
              <div style="font-weight:600;font-size:0.88rem;">${p.name}</div>
              <div style="font-size:0.8rem;color:var(--pink-primary);font-weight:700;">${formatPrice(p.priceNGN)}</div>
            </div>
          </a>
        `
      )
      .join('');
  }

  function bindSharedEvents() {
    // Currency
    const currencySelect = document.getElementById('currencySelect');
    if (currencySelect) {
      currencySelect.addEventListener('change', (e) => setCurrency(e.target.value));
    }
    const mobilePills = document.getElementById('mobileCurrencyPills');
    if (mobilePills) {
      mobilePills.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-currency]');
        if (btn) setCurrency(btn.dataset.currency);
      });
    }

    // Mobile Menu
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    if (mobileMenuBtn && mobileNav) {
      mobileMenuBtn.addEventListener('click', () => {
        const isOpen = !mobileNav.hidden;
        mobileNav.hidden = isOpen;
        mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
      });
    }

    // Search Modal
    const searchToggleBtn = document.getElementById('searchToggleBtn');
    const searchModal = document.getElementById('searchModal');
    const closeSearchBtn = document.getElementById('closeSearchBtn');
    const searchInput = document.getElementById('searchInput');
    if (searchToggleBtn && searchModal && searchInput) {
      searchToggleBtn.addEventListener('click', () => {
        renderSearchResults('');
        searchModal.hidden = false;
        setTimeout(() => searchInput.focus(), 50);
      });
      closeSearchBtn.addEventListener('click', () => (searchModal.hidden = true));
      searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) searchModal.hidden = true;
      });
      searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
    }

    // Wishlist / Account Modal
    const accountBtn = document.getElementById('accountBtn');
    const accountModal = document.getElementById('accountModal');
    const closeAccountBtn = document.getElementById('closeAccountBtn');
    const wishlistList = document.getElementById('wishlistList');
    if (accountBtn && accountModal) {
      accountBtn.addEventListener('click', () => {
        renderWishlistModal();
        accountModal.hidden = false;
      });
      closeAccountBtn.addEventListener('click', () => (accountModal.hidden = true));
      accountModal.addEventListener('click', (e) => {
        if (e.target === accountModal) accountModal.hidden = true;
      });
      if (wishlistList) {
        wishlistList.addEventListener('click', (e) => {
          const addBtn = e.target.closest('[data-wl-add]');
          const remBtn = e.target.closest('[data-wl-remove]');
          if (addBtn) addToCart(addBtn.dataset.wlAdd, 'M', 1);
          if (remBtn) {
            toggleWishlist(remBtn.dataset.wlRemove);
            renderWishlistModal();
          }
        });
      }
    }

    // Footer Newsletter & Follow on Shop
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        newsletterForm.reset();
        showToast('Welcome to Naija Atelier! Use code NAIJA10 at checkout.');
      });
    }

    const followBtn = document.getElementById('followShopBtn');
    if (followBtn) {
      const syncFollow = () => {
        followBtn.textContent = state.followingShop ? '✓ Following on Shop' : '♥ Follow on Shop';
      };
      syncFollow();
      followBtn.addEventListener('click', () => {
        state.followingShop = !state.followingShop;
        saveState();
        syncFollow();
        showToast(state.followingShop ? 'You are now following Naija Atelier on Shop ♥' : 'Unfollowed Naija Atelier');
      });
    }

    // Bespoke Form (About Page)
    const bespokeForm = document.getElementById('bespokeForm');
    if (bespokeForm) {
      bespokeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const ref = `BSP-${Math.floor(1000 + Math.random() * 9000)}`;
        const name = document.getElementById('bespokeName').value.trim();
        bespokeForm.reset();
        showToast(`Thank you ${name}! Bespoke request ${ref} received.`);
      });
    }

    // Contact Form (Contact Page)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        contactForm.reset();
        showToast('Message sent! Our Lagos concierge will reply within 2 hours.');
      });
    }

    document.querySelectorAll('.social-link-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        showToast(`Opening Naija Atelier on ${btn.dataset.social}...`);
      });
    });

    // Escape closes modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (searchModal) searchModal.hidden = true;
        if (accountModal) accountModal.hidden = true;
      }
    });
  }

  function renderCurrentPage() {
    if (state.page === 'home') renderHomePage();
    else if (state.page === 'products') renderProductsPage();
    else if (state.page === 'product-details') renderProductDetailsPage();
    else if (state.page === 'cart') renderCartPage();
  }

  function init() {
    updateHeaderBadges();
    bindSharedEvents();
    if (state.page === 'home') initHomeHero();
    if (state.page === 'products') initProductsControls();
    if (state.page === 'cart') initCartPageControls();
    setCurrency(state.currency);
  }

  init();
})();
