document.addEventListener('DOMContentLoaded', () => {
  const FREE_SHIP_THRESHOLD = 25.0;
  const FLAT_SHIP = 4.99;
  const CART_KEY = 'butter_squishy_cart_v1';

  let selectedColor = {
    label: 'Classic Yellow',
    src: 'assets/editorial-marble.jpg',
    bg: 'assets/hero-bg.jpg',
    wash: '250, 246, 235',
    alt: 'Official Butter Squishy 4 oz slow-rising stick in Classic Yellow on white veined marble',
  };

  let selectedPack = {
    name: 'Classic 4 oz Single',
    price: 15.99,
    unit: '$15.99 / stick',
    save: 'Official Price',
  };

  // Elements
  const heroSection = document.querySelector('.hero');
  const heroImg = document.getElementById('hero-product-img');
  const heroLabel = document.getElementById('hero-swatch-label');
  const heroSwatches = Array.from(document.querySelectorAll('.swatch-dot'));

  const shopSwatches = Array.from(document.querySelectorAll('.shop-swatch'));
  const shopColorLabel = document.getElementById('shop-color-label');

  const mainImg = document.getElementById('gallery-main-img');
  const mainCaption = document.getElementById('gallery-caption-text');
  const mainCount = document.getElementById('gallery-caption-count');
  const thumbs = Array.from(document.querySelectorAll('.thumb-btn'));

  const packBtns = Array.from(document.querySelectorAll('.pack-option'));
  const priceNow = document.getElementById('price-now');
  const priceUnit = document.getElementById('price-unit');
  const saveTag = document.getElementById('save-tag');
  const shipMsg = document.getElementById('shipping-msg');
  const meterFill = document.getElementById('meter-fill');
  const addBtn = document.getElementById('add-bag-btn');

  // Cart elements
  const cartFab = document.getElementById('cart-fab');
  const cartFabCount = document.getElementById('cart-fab-count');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartBackdrop = document.getElementById('cart-backdrop');
  const cartClose = document.getElementById('cart-close');
  const cartHeadCount = document.getElementById('cart-head-count');
  const cartShipMsg = document.getElementById('cart-ship-msg');
  const cartShipFill = document.getElementById('cart-ship-fill');
  const cartItemsEl = document.getElementById('cart-items');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartShippingEl = document.getElementById('cart-shipping');
  const cartTotalEl = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('cart-checkout-btn');
  const checkoutMsg = document.getElementById('cart-checkout-msg');

  // Preload all color photos & hero backgrounds
  heroSwatches.forEach((btn) => {
    [btn.getAttribute('data-src'), btn.getAttribute('data-bg')].forEach((u) => {
      if (u) {
        const pre = new Image();
        pre.src = u;
      }
    });
  });

  // Unified color switcher: syncs Hero photo + Hero BG + Shop Color Picker + Gallery main photo
  const applyColor = (colorName) => {
    const heroBtn = heroSwatches.find((b) => b.getAttribute('data-label') === colorName);
    const shopBtn = shopSwatches.find((b) => b.getAttribute('data-color') === colorName);
    if (!heroBtn && !shopBtn) return;

    const src = (heroBtn && heroBtn.getAttribute('data-src')) || (shopBtn && shopBtn.getAttribute('data-src'));
    const bg = heroBtn ? heroBtn.getAttribute('data-bg') : null;
    const wash = heroBtn ? heroBtn.getAttribute('data-wash') || '250, 246, 235' : '250, 246, 235';
    const alt = (heroBtn && heroBtn.getAttribute('data-alt')) || `Butter Squishy in ${colorName}`;

    const hasShopColor = Boolean(shopBtn);
    if (hasShopColor) {
      selectedColor = { label: colorName, src, bg, wash, alt };
    }

    // Sync hero swatches
    heroSwatches.forEach((b) => {
      const active = b.getAttribute('data-label') === colorName;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (heroLabel) heroLabel.textContent = colorName;

    // Sync shop swatches (only switch shop color/gallery if that swatch exists in #shop)
    if (hasShopColor) {
      shopSwatches.forEach((b) => {
        const active = b.getAttribute('data-color') === colorName;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (shopColorLabel) shopColorLabel.textContent = colorName;
    }

    // Update hero photo + hero background
    if (heroSection && bg) {
      heroSection.style.backgroundColor = `rgb(${wash})`;
      heroSection.style.backgroundImage =
        `linear-gradient(90deg, rgba(${wash}, 0.88) 0%, rgba(${wash}, 0.72) 44%, rgba(${wash}, 0.28) 76%, rgba(${wash}, 0.22) 100%), url('${bg}')`;
    }
    if (heroImg && src) {
      heroImg.style.opacity = '0.6';
      setTimeout(() => {
        heroImg.src = src;
        heroImg.alt = alt;
        heroImg.style.opacity = '1';
      }, 65);
    }

    // Update main gallery image cleanly when color is available in #shop
    if (hasShopColor && mainImg && src) {
      mainImg.style.opacity = '0.45';
      setTimeout(() => {
        mainImg.src = src;
        mainImg.alt = alt;
        mainImg.classList.remove('is-contain');
        if (mainCaption) mainCaption.textContent = `${colorName}: life-size 4 oz. salted butter stick`;
        if (mainCount) mainCount.textContent = `1 / ${thumbs.length}`;
        mainImg.style.opacity = '1';
      }, 65);
      thumbs.forEach((t, i) => {
        t.classList.toggle('is-active', i === 0);
        t.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      });
    }
  };

  heroSwatches.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyColor(btn.getAttribute('data-label') || 'Classic Yellow');
    });
  });

  shopSwatches.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyColor(btn.getAttribute('data-color') || 'Classic Yellow');
    });
  });

  // Gallery thumbnails
  if (mainImg && thumbs.length) {
    thumbs.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        const src = idx === 0 ? selectedColor.src : btn.getAttribute('data-src');
        const alt = btn.getAttribute('data-alt') || '';
        const caption = idx === 0 ? `${selectedColor.label}: life-size 4 oz. salted butter stick` : btn.getAttribute('data-caption') || '';
        const fit = btn.getAttribute('data-fit') || 'cover';

        thumbs.forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');

        mainImg.style.opacity = '0.35';
        setTimeout(() => {
          mainImg.src = src;
          mainImg.alt = alt;
          mainImg.classList.toggle('is-contain', fit === 'contain');
          if (mainCaption) mainCaption.textContent = caption;
          if (mainCount) mainCount.textContent = `${idx + 1} / ${thumbs.length}`;
          mainImg.style.opacity = '1';
        }, 80);
      });
    });
  }

  // Pack selector
  const renderPack = () => {
    if (priceNow) priceNow.textContent = `$${selectedPack.price.toFixed(2)}`;
    if (priceUnit) priceUnit.textContent = selectedPack.unit;
    if (saveTag) saveTag.textContent = selectedPack.save;

    const pct = Math.min(100, (selectedPack.price / FREE_SHIP_THRESHOLD) * 100);
    if (meterFill) meterFill.style.width = `${pct}%`;

    if (shipMsg) {
      const remaining = FREE_SHIP_THRESHOLD - selectedPack.price;
      shipMsg.textContent =
        remaining <= 0.05
          ? 'Free tracked US shipping included!'
          : `Add $${remaining.toFixed(2)} for free US shipping ($${FLAT_SHIP.toFixed(2)} flat under $${FREE_SHIP_THRESHOLD})`;
    }

    if (addBtn) {
      addBtn.textContent = `Add to Cart ($${selectedPack.price.toFixed(2)})`;
    }
  };

  packBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      packBtns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');

      selectedPack = {
        name: btn.getAttribute('data-name') || 'Classic 4 oz Single',
        price: parseFloat(btn.getAttribute('data-price') || '15.99'),
        unit: btn.getAttribute('data-unit') || '$15.99 / stick',
        save: btn.getAttribute('data-save') || 'Official Price',
      };
      renderPack();
    });
  });
  renderPack();

  // Persistent Shopping Cart Drawer
  let cart = [];
  try {
    const saved = localStorage.getItem(CART_KEY);
    if (saved) cart = JSON.parse(saved);
    if (!Array.isArray(cart)) cart = [];
  } catch {
    cart = [];
  }

  const saveCart = () => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {}
  };

  const openCart = () => {
    if (!cartDrawer || !cartBackdrop) return;
    cartBackdrop.hidden = false;
    cartDrawer.classList.add('is-open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeCart = () => {
    if (!cartDrawer || !cartBackdrop) return;
    cartBackdrop.hidden = true;
    cartDrawer.classList.remove('is-open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const esc = (str) => String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const renderCart = () => {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const freeShip = subtotal >= FREE_SHIP_THRESHOLD || subtotal === 0;
    const shipping = subtotal === 0 ? 0 : freeShip ? 0 : FLAT_SHIP;
    const total = subtotal + shipping;

    if (cartHeadCount) cartHeadCount.textContent = String(count);
    if (cartFabCount) cartFabCount.textContent = String(count);
    if (cartFab) cartFab.hidden = count === 0;

    if (cartShipFill) {
      cartShipFill.style.width = `${Math.min(100, (subtotal / FREE_SHIP_THRESHOLD) * 100)}%`;
    }
    if (cartShipMsg) {
      if (subtotal >= FREE_SHIP_THRESHOLD) {
        cartShipMsg.textContent = 'Free tracked US shipping included!';
      } else {
        cartShipMsg.textContent = `Add $${(FREE_SHIP_THRESHOLD - subtotal).toFixed(2)} more for free US shipping`;
      }
    }

    if (cartSubtotalEl) cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (cartShippingEl) cartShippingEl.textContent = subtotal === 0 ? '$0.00' : freeShip ? 'FREE' : `$${FLAT_SHIP.toFixed(2)}`;
    if (cartTotalEl) cartTotalEl.textContent = `$${total.toFixed(2)}`;

    if (checkoutBtn) checkoutBtn.disabled = count === 0;
    if (checkoutMsg && count === 0) checkoutMsg.hidden = true;

    if (!cartItemsEl) return;
    if (cart.length === 0) {
      cartItemsEl.innerHTML = '<div class="cart-empty">Your cart is empty. Pick a color and pack size to get started.</div>';
      return;
    }

    cartItemsEl.innerHTML = cart
      .map(
        (item, i) => `
      <div class="cart-item">
        <img src="${esc(item.img)}" alt="${esc(item.name)}">
        <div>
          <div class="cart-item-title">${esc(item.name)}</div>
          <div class="cart-item-color">${item.meta ? esc(item.meta) : `Color: ${esc(item.color)}`}</div>
          <div class="cart-item-controls">
            <div class="qty-box">
              <button type="button" data-action="dec" data-idx="${i}" aria-label="Decrease quantity">&minus;</button>
              <span>${item.qty}</span>
              <button type="button" data-action="inc" data-idx="${i}" aria-label="Increase quantity">+</button>
            </div>
            <span class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</span>
          </div>
          <button type="button" class="cart-remove" data-action="remove" data-idx="${i}">Remove</button>
        </div>
      </div>`
      )
      .join('');

    cartItemsEl.querySelectorAll('button[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        const action = btn.getAttribute('data-action');
        if (Number.isNaN(idx) || !cart[idx]) return;
        if (action === 'inc') cart[idx].qty += 1;
        if (action === 'dec') {
          cart[idx].qty -= 1;
          if (cart[idx].qty <= 0) cart.splice(idx, 1);
        }
        if (action === 'remove') cart.splice(idx, 1);
        saveCart();
        renderCart();
      });
    });
  };

  if (addBtn) {
    addBtn.addEventListener('click', () => {
      const key = `${selectedPack.name}__${selectedColor.label}`;
      const existing = cart.find((item) => item.key === key);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({
          key,
          name: selectedPack.name,
          color: selectedColor.label,
          price: selectedPack.price,
          img: selectedColor.src,
          qty: 1,
        });
      }
      if (checkoutMsg) checkoutMsg.hidden = true;
      saveCart();
      renderCart();
      openCart();
    });
  }

  document.querySelectorAll('.product-add-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-product-name') || 'Butter Squishy';
      const price = parseFloat(btn.getAttribute('data-product-price') || '15.99');
      const img = btn.getAttribute('data-product-img') || 'assets/editorial-marble.jpg';
      const meta = btn.getAttribute('data-product-meta') || 'Original Edition';
      const key = `product__${name}`;
      const existing = cart.find((item) => item.key === key);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({
          key,
          name,
          color: meta,
          meta,
          price,
          img,
          qty: 1,
        });
      }
      if (checkoutMsg) checkoutMsg.hidden = true;
      saveCart();
      renderCart();
      openCart();
    });
  });

  if (cartFab) cartFab.addEventListener('click', openCart);
  if (cartClose) cartClose.addEventListener('click', closeCart);
  if (cartBackdrop) cartBackdrop.addEventListener('click', closeCart);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cartDrawer && cartDrawer.classList.contains('is-open')) closeCart();
  });

  if (checkoutBtn && checkoutMsg) {
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) return;
      const total = cartTotalEl ? cartTotalEl.textContent : '';
      checkoutMsg.textContent = `Order ready (${total} USD). Payment gateway connects here when you launch live checkout on butter-squishy.net.`;
      checkoutMsg.hidden = false;
    });
  }

  renderCart();

  // Lightweight click-to-play YouTube embeds for hands-on reviews
  document.querySelectorAll('.video-frame[data-yt]').forEach((frame) => {
    const playBtn = frame.querySelector('.video-play-btn');
    if (!playBtn) return;
    playBtn.addEventListener('click', () => {
      const id = frame.getAttribute('data-yt');
      const title = frame.getAttribute('data-title') || 'Butter Squishy Video Review';
      if (!id) return;
      frame.innerHTML = `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="${esc(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
    });
  });

  // Smooth anchor scrolling accounting for exact sticky header height
  const header = document.querySelector('.site-header');
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      if (id === '#top') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = header ? header.getBoundingClientRect().height : 106;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      history.replaceState(null, '', id);
    });
  });
});
