/* =============================================
   TRENDVOGUE – SCRIPT.JS
   Clothing Website Interactive JavaScript
   ============================================= */

"use strict";

/* ===================================================
   1. PRODUCTS DATA
   =================================================== */
const PRODUCTS = [
  // ── JEANS ──
  {
    id: 1, category: "jeans",
    name: "Classic Slim Fit", desc: "Stretch denim, 5-pocket style",
    price: 1299, originalPrice: 1799, emoji: "👖",
    colors: ["#1e40af","#374151","#7c3aed"],
    sizes: ["XS","S","M","L","XL","XXL"],
    rating: 4.7, reviews: 328, badge: "best-seller",
    isNew: false, isSale: true
  },
  {
    id: 2, category: "jeans",
    name: "Wide Leg Denim", desc: "Relaxed vintage silhouette",
    price: 1599, originalPrice: 2199, emoji: "👖",
    colors: ["#60a5fa","#1e3a8a","#e5e7eb"],
    sizes: ["XS","S","M","L","XL"],
    rating: 4.5, reviews: 214, badge: "trending",
    isNew: false, isSale: true
  },
  {
    id: 3, category: "jeans",
    name: "High Rise Skinny", desc: "Ultra-flattering high-waist cut",
    price: 1499, originalPrice: 1499, emoji: "👖",
    colors: ["#1d4ed8","#111827","#9ca3af"],
    sizes: ["XS","S","M","L","XL","XXL"],
    rating: 4.8, reviews: 512, badge: "new",
    isNew: true, isSale: false
  },
  {
    id: 4, category: "jeans",
    name: "Boyfriend Baggy", desc: "Relaxed casual everyday denim",
    price: 1399, originalPrice: 1899, emoji: "👖",
    colors: ["#2563eb","#6b7280","#d1fae5"],
    sizes: ["S","M","L","XL","XXL"],
    rating: 4.4, reviews: 178, badge: "sale",
    isNew: false, isSale: true
  },
  {
    id: 5, category: "jeans",
    name: "Cropped Straight", desc: "Ankle-length modern cut",
    price: 1249, originalPrice: 1699, emoji: "👖",
    colors: ["#3b82f6","#1f2937","#fbbf24"],
    sizes: ["XS","S","M","L","XL"],
    rating: 4.6, reviews: 267, badge: "hot",
    isNew: false, isSale: true
  },

  // ── TOPS ──
  {
    id: 6, category: "tops",
    name: "Flowy Chiffon Top", desc: "Lightweight and breathable fabric",
    price: 799, originalPrice: 1099, emoji: "👗",
    colors: ["#eff6ff","#bfdbfe","#93c5fd"],
    sizes: ["XS","S","M","L","XL"],
    rating: 4.6, reviews: 421, badge: "trending",
    isNew: false, isSale: true
  },
  {
    id: 7, category: "tops",
    name: "Puff Sleeve Blouse", desc: "Romantic puff sleeves, ruffle hem",
    price: 949, originalPrice: 949, emoji: "👚",
    colors: ["#fff","#dbeafe","#fce7f3"],
    sizes: ["XS","S","M","L","XL","XXL"],
    rating: 4.8, reviews: 305, badge: "new",
    isNew: true, isSale: false
  },
  {
    id: 8, category: "tops",
    name: "Stripe Polo Tee", desc: "Crafted cotton, classic stripes",
    price: 699, originalPrice: 999, emoji: "👕",
    colors: ["#1d4ed8","#fff","#f97316"],
    sizes: ["S","M","L","XL","XXL"],
    rating: 4.4, reviews: 189, badge: "sale",
    isNew: false, isSale: true
  },
  {
    id: 9, category: "tops",
    name: "Crop Corset Top", desc: "Structured silhouette, boning detail",
    price: 1099, originalPrice: 1499, emoji: "👗",
    colors: ["#1e3a8a","#111827","#dc2626"],
    sizes: ["XS","S","M","L"],
    rating: 4.7, reviews: 396, badge: "hot",
    isNew: false, isSale: true
  },
  {
    id: 10, category: "tops",
    name: "Oversized Graphic", desc: "Street-style drop-shoulder tee",
    price: 799, originalPrice: 799, emoji: "👕",
    colors: ["#1f2937","#fff","#7c3aed"],
    sizes: ["S","M","L","XL","XXL","XXXL"],
    rating: 4.5, reviews: 611, badge: "new",
    isNew: true, isSale: false
  },
  {
    id: 11, category: "tops",
    name: "Off-Shoulder Ruffle", desc: "Breezy vacation-ready look",
    price: 849, originalPrice: 1199, emoji: "👗",
    colors: ["#bfdbfe","#fce7f3","#d1fae5"],
    sizes: ["XS","S","M","L","XL"],
    rating: 4.6, reviews: 244, badge: "trending",
    isNew: false, isSale: true
  },

  // ── KURTIS ──
  {
    id: 12, category: "kurtis",
    name: "Floral Anarkali", desc: "Full flared, vibrant block print",
    price: 1099, originalPrice: 1599, emoji: "🥻",
    colors: ["#1d4ed8","#7c3aed","#dc2626"],
    sizes: ["XS","S","M","L","XL","XXL"],
    rating: 4.8, reviews: 537, badge: "best-seller",
    isNew: false, isSale: true
  },
  {
    id: 13, category: "kurtis",
    name: "Straight Kurta Set", desc: "Palazzo set with dupatta, ethnic",
    price: 1799, originalPrice: 2499, emoji: "🥻",
    colors: ["#1e40af","#1f2937","#fbbf24"],
    sizes: ["S","M","L","XL","XXL"],
    rating: 4.7, reviews: 289, badge: "sale",
    isNew: false, isSale: true
  },
  {
    id: 14, category: "kurtis",
    name: "Embroidered Kurti", desc: "Thread embroidery, cotton silk blend",
    price: 1499, originalPrice: 1499, emoji: "🥻",
    colors: ["#7c3aed","#2563eb","#16a34a"],
    sizes: ["XS","S","M","L","XL","XXL","XXXL"],
    rating: 4.9, reviews: 712, badge: "new",
    isNew: true, isSale: false
  },
  {
    id: 15, category: "kurtis",
    name: "Short Jacket Kurti", desc: "Western fusion, detachable jacket",
    price: 1299, originalPrice: 1799, emoji: "🥻",
    colors: ["#0e7490","#1e40af","#111827"],
    sizes: ["S","M","L","XL","XXL"],
    rating: 4.5, reviews: 198, badge: "hot",
    isNew: false, isSale: true
  },
  {
    id: 16, category: "kurtis",
    name: "Chikankari Kurti", desc: "Lucknowi hand embroidery, georgette",
    price: 1899, originalPrice: 2599, emoji: "🥻",
    colors: ["#fff","#fce7f3","#eff6ff"],
    sizes: ["XS","S","M","L","XL"],
    rating: 5.0, reviews: 423, badge: "trending",
    isNew: false, isSale: true
  },
];

/* ===================================================
   2. STATE
   =================================================== */
let state = {
  cart: JSON.parse(localStorage.getItem("tv_cart") || "[]"),
  wishlist: JSON.parse(localStorage.getItem("tv_wishlist") || "[]"),
  filter: "all",
  sort: "default",
  search: "",
  visibleCount: 8,
  selectedSizes: {},
};

/* ===================================================
   3. HELPERS
   =================================================== */
const $ = (id) => document.getElementById(id);
const saveCart = () => localStorage.setItem("tv_cart", JSON.stringify(state.cart));
const saveWishlist = () => localStorage.setItem("tv_wishlist", JSON.stringify(state.wishlist));

function formatPrice(n) {
  return "₹" + n.toLocaleString("en-IN");
}

function calcOff(orig, curr) {
  if (orig <= curr) return null;
  return Math.round(((orig - curr) / orig) * 100) + "% off";
}

function getStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(empty);
}

function badgeHTML(p) {
  if (p.isNew) return `<span class="product-badge badge-new">New</span>`;
  if (p.isSale) return `<span class="product-badge badge-sale">Sale</span>`;
  if (p.badge === "trending") return `<span class="product-badge badge-trending">Trending</span>`;
  if (p.badge === "hot") return `<span class="product-badge badge-hot">Hot</span>`;
  return "";
}

/* ===================================================
   4. TOAST
   =================================================== */
function showToast(msg, type = "info") {
  const tc = $("toastContainer");
  const t = document.createElement("div");
  t.className = `toast ${type}`;
  t.innerHTML = `<span>${type === "success" ? "✅" : type === "error" ? "❌" : "ℹ️"}</span> ${msg}`;
  tc.appendChild(t);
  setTimeout(() => {
    t.classList.add("leaving");
    setTimeout(() => t.remove(), 300);
  }, 3000);
}

/* ===================================================
   5. CART
   =================================================== */
function addToCart(productId, size = null) {
  const p = PRODUCTS.find((x) => x.id === productId);
  if (!p) return;
  const selectedSize = size || state.selectedSizes[productId] || p.sizes[2] || p.sizes[0];
  const key = `${p.id}_${selectedSize}`;
  const existing = state.cart.find((i) => i.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ key, id: p.id, name: p.name, price: p.price, emoji: p.emoji, size: selectedSize, qty: 1 });
  }
  saveCart();
  updateCartUI();
  updateCartCount();
  showToast(`${p.name} added to cart! 🛒`, "success");
}

function removeFromCart(key) {
  state.cart = state.cart.filter((i) => i.key !== key);
  saveCart();
  updateCartUI();
  updateCartCount();
}

function changeQty(key, delta) {
  const item = state.cart.find((i) => i.key === key);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  updateCartUI();
  updateCartCount();
}

function updateCartCount() {
  const total = state.cart.reduce((s, i) => s + i.qty, 0);
  $("cartCount").textContent = total;
  $("cartCount").style.transform = "scale(1.3)";
  setTimeout(() => ($("cartCount").style.transform = "scale(1)"), 200);
}

function updateCartUI() {
  const container = $("cartItems");
  const footer = $("cartFooter");
  const empty = $("cartEmpty");

  if (state.cart.length === 0) {
    empty.style.display = "flex";
    footer.style.display = "none";
    container.innerHTML = "";
    container.appendChild(empty);
    return;
  }

  empty.style.display = "none";
  footer.style.display = "block";

  const itemsHTML = state.cart.map((item) => `
    <div class="cart-item">
      <div class="cart-item-emoji">${item.emoji}</div>
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div style="font-size:.75rem;color:var(--text-muted);margin-bottom:4px">Size: ${item.size}</div>
        <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:center;gap:8px">
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty('${item.key}', -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.key}', 1)">+</button>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart('${item.key}')">🗑 Remove</button>
      </div>
    </div>
  `).join("");

  container.innerHTML = itemsHTML;
  container.appendChild(empty);

  const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  $("cartTotal").textContent = formatPrice(total);
}

/* ===================================================
   6. WISHLIST
   =================================================== */
function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  if (idx === -1) {
    state.wishlist.push(productId);
    showToast("Added to wishlist ❤️", "success");
  } else {
    state.wishlist.splice(idx, 1);
    showToast("Removed from wishlist", "info");
  }
  saveWishlist();
  updateWishlistCount();
  renderProducts();
}

function updateWishlistCount() {
  $("wishlistCount").textContent = state.wishlist.length;
}

/* ===================================================
   7. PRODUCTS RENDER
   =================================================== */
function getFilteredProducts() {
  let list = [...PRODUCTS];

  // Category filter
  if (state.filter !== "all") {
    list = list.filter((p) => p.category === state.filter);
  }

  // Search filter
  if (state.search) {
    const q = state.search.toLowerCase();
    list = list.filter((p) =>
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  // Sort
  switch (state.sort) {
    case "price-low":  list.sort((a, b) => a.price - b.price); break;
    case "price-high": list.sort((a, b) => b.price - a.price); break;
    case "popular":    list.sort((a, b) => b.reviews - a.reviews); break;
    case "newest":     list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
  }

  return list;
}

function renderProducts() {
  const grid = $("productGrid");
  const filtered = getFilteredProducts();
  const visible = filtered.slice(0, state.visibleCount);

  if (visible.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:80px 20px;color:var(--text-muted)">
        <div style="font-size:3rem;margin-bottom:16px">🔍</div>
        <h3 style="font-size:1.2rem;margin-bottom:8px;color:var(--text-secondary)">No products found</h3>
        <p>Try a different search term or filter</p>
      </div>`;
    $("loadMoreBtn").style.display = "none";
    return;
  }

  grid.innerHTML = visible.map((p) => {
    const offText = calcOff(p.originalPrice, p.price);
    const isWished = state.wishlist.includes(p.id);
    return `
    <div class="product-card fade-in" data-id="${p.id}" onclick="openModal(${p.id})" id="product-${p.id}">
      <div class="product-image-wrap">
        ${badgeHTML(p)}
        <div class="product-emoji-display">
          <div class="product-main-emoji">${p.emoji}</div>
          <div class="product-color-dots">
            ${p.colors.map(c => `<div class="color-dot" style="background:${c}"></div>`).join("")}
          </div>
        </div>
        <div class="product-actions">
          <button class="action-btn" title="${isWished ? "Remove from wishlist" : "Add to wishlist"}"
            onclick="event.stopPropagation(); toggleWishlist(${p.id})"
            id="wish-${p.id}">
            ${isWished ? "❤️" : "🤍"}
          </button>
          <button class="action-btn" title="Quick view"
            onclick="event.stopPropagation(); openModal(${p.id})">👁</button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-category">${p.category.toUpperCase()}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-rating">
          <span class="stars">${getStars(p.rating)}</span>
          <span class="rating-count">${p.rating} (${p.reviews})</span>
        </div>
        <div class="product-footer">
          <div class="product-price">
            <span class="price-current">${formatPrice(p.price)}</span>
            ${p.originalPrice > p.price ? `<span class="price-original">${formatPrice(p.originalPrice)}</span>` : ""}
            ${offText ? `<span class="price-off">${offText}</span>` : ""}
          </div>
          <button class="add-to-cart-btn" title="Add to cart"
            onclick="event.stopPropagation(); addToCart(${p.id})"
            id="cart-${p.id}">+</button>
        </div>
      </div>
    </div>`;
  }).join("");

  // Load More button
  const btn = $("loadMoreBtn");
  if (filtered.length > state.visibleCount) {
    btn.style.display = "inline-flex";
    btn.textContent = `Load More (${filtered.length - state.visibleCount} left)`;
  } else {
    btn.style.display = "none";
  }
}

/* ===================================================
   8. PRODUCT MODAL
   =================================================== */
function openModal(productId) {
  const p = PRODUCTS.find((x) => x.id === productId);
  if (!p) return;

  const offText = calcOff(p.originalPrice, p.price);
  const isWished = state.wishlist.includes(p.id);

  $("modalContent").innerHTML = `
    <div class="modal-grid">
      <div class="modal-image">${p.emoji}</div>
      <div class="modal-details">
        <div class="modal-cat">${p.category.toUpperCase()}</div>
        <h2 class="modal-name">${p.name}</h2>
        <p class="modal-desc">${p.desc}. Premium quality fabric with attention to fit and comfort. Perfect for everyday styling.</p>
        <div class="modal-price-row">
          <span class="modal-price">${formatPrice(p.price)}</span>
          ${p.originalPrice > p.price ? `<span class="modal-orig">${formatPrice(p.originalPrice)}</span>` : ""}
          ${offText ? `<span class="modal-off">${offText}</span>` : ""}
        </div>
        <div class="modal-rating" style="display:flex;align-items:center;gap:8px;margin-bottom:20px">
          <span style="color:#f59e0b;font-size:1.1rem">${getStars(p.rating)}</span>
          <span style="color:var(--text-secondary);font-size:.85rem">${p.rating} · ${p.reviews} reviews</span>
        </div>
        <div class="modal-sizes">
          <label>Select Size</label>
          <div class="size-btns">
            ${p.sizes.map((s, i) => `
              <button class="size-btn ${i === 2 ? "selected" : ""}" 
                onclick="selectSize(event, ${p.id},'${s}')">${s}</button>
            `).join("")}
          </div>
        </div>
        <div class="modal-colors" style="margin-bottom:20px">
          <label style="font-size:.85rem;font-weight:700;display:block;margin-bottom:10px;color:var(--text-primary)">Colors</label>
          <div style="display:flex;gap:10px">
            ${p.colors.map((c, i) => `
              <div style="width:28px;height:28px;background:${c};border-radius:50%;
                border:3px solid ${i===0?"var(--blue-500)":"var(--border)"};
                cursor:pointer;transition:var(--transition);
                box-shadow:0 2px 6px rgba(0,0,0,.15)"></div>
            `).join("")}
          </div>
        </div>
        <div class="modal-actions">
          <button class="btn btn-primary" style="flex:1" onclick="addToCart(${p.id}); closeModal()">
            🛒 Add to Cart
          </button>
          <button class="btn btn-outline" onclick="toggleWishlist(${p.id}); closeModal()">
            ${isWished ? "❤️" : "🤍"} Wishlist
          </button>
        </div>
        <div style="margin-top:20px;padding:14px;background:var(--blue-50);border-radius:var(--radius-md);border:1px solid var(--blue-100)">
          <div style="display:flex;gap:16px;flex-wrap:wrap">
            <span style="font-size:.8rem;color:var(--text-secondary)">🚚 Free delivery above ₹999</span>
            <span style="font-size:.8rem;color:var(--text-secondary)">🔄 30-day returns</span>
            <span style="font-size:.8rem;color:var(--text-secondary)">✅ Authentic product</span>
          </div>
        </div>
      </div>
    </div>`;

  $("modalOverlay").classList.add("visible");
  document.body.style.overflow = "hidden";
}

function selectSize(e, productId, size) {
  e.currentTarget.closest(".size-btns").querySelectorAll(".size-btn").forEach(b => b.classList.remove("selected"));
  e.currentTarget.classList.add("selected");
  state.selectedSizes[productId] = size;
}

function closeModal() {
  $("modalOverlay").classList.remove("visible");
  document.body.style.overflow = "";
}

/* ===================================================
   9. CART SIDEBAR TOGGLE
   =================================================== */
function openCart() {
  $("cartSidebar").classList.add("open");
  $("cartOverlay").classList.add("visible");
  document.body.style.overflow = "hidden";
}
function closeCartSidebar() {
  $("cartSidebar").classList.remove("open");
  $("cartOverlay").classList.remove("visible");
  document.body.style.overflow = "";
}

/* ===================================================
   10. NEWSLETTER
   =================================================== */
function handleNewsletter(e) {
  e.preventDefault();
  const email = $("nlEmail").value;
  const msg = $("nlMessage");
  msg.textContent = `🎉 Thank you! ${email} has been subscribed. Welcome to TrendVogue!`;
  $("nlEmail").value = "";
  setTimeout(() => (msg.textContent = ""), 5000);
}

/* ===================================================
   11. CONTACT FORM
   =================================================== */
function handleContact(e) {
  e.preventDefault();
  const btn = $("contactSubmit");
  btn.textContent = "Sending…";
  btn.disabled = true;
  setTimeout(() => {
    $("contactMsg").textContent = "✅ Message sent! We'll get back to you within 24 hours.";
    document.getElementById("contactForm").reset();
    btn.textContent = "Send Message";
    btn.disabled = false;
    setTimeout(() => ($("contactMsg").textContent = ""), 5000);
  }, 1200);
}

/* ===================================================
   12. NAVBAR SCROLL + HAMBURGER
   =================================================== */
function initNavbar() {
  const navbar = $("navbar");
  const hamburger = $("hamburger");
  const navLinks = $("navLinks");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
    $("backToTop").classList.toggle("visible", window.scrollY > 400);
  });

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("mobile-open");
  });

  // Close mobile nav on link click
  navLinks.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("open");
      navLinks.classList.remove("mobile-open");
    });
  });
}

/* ===================================================
   13. SEARCH
   =================================================== */
function initSearch() {
  const toggle = $("searchToggle");
  const bar = $("searchBar");
  const input = $("searchInput");
  const clear = $("searchClear");

  toggle.addEventListener("click", () => {
    bar.classList.toggle("visible");
    if (bar.classList.contains("visible")) input.focus();
  });

  input.addEventListener("input", () => {
    state.search = input.value.trim();
    state.visibleCount = 8;
    renderProducts();
  });

  clear.addEventListener("click", () => {
    input.value = "";
    state.search = "";
    renderProducts();
    bar.classList.remove("visible");
  });
}

/* ===================================================
   14. FILTERS + SORT
   =================================================== */
function initFilters() {
  // Tab filters
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".filter-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      state.filter = tab.dataset.filter;
      state.visibleCount = 8;
      renderProducts();
    });
  });

  // Sort
  $("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  // Load more
  $("loadMoreBtn").addEventListener("click", () => {
    state.visibleCount += 4;
    renderProducts();
  });
}

/* ===================================================
   15. CATEGORY CARDS CLICK
   =================================================== */
function initCategories() {
  document.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("click", () => {
      const cat = card.dataset.category;
      state.filter = cat;
      state.visibleCount = 8;
      // Activate correct filter tab
      document.querySelectorAll(".filter-tab").forEach((t) => t.classList.remove("active"));
      document.querySelector(`.filter-tab[data-filter="${cat}"]`).classList.add("active");
      renderProducts();
      // Scroll to products
      document.getElementById("products").scrollIntoView({ behavior: "smooth" });
    });
  });
}

/* ===================================================
   16. OFFER LINKS
   =================================================== */
function initOfferLinks() {
  const filterAndScroll = (cat) => {
    state.filter = cat;
    state.visibleCount = 8;
    document.querySelectorAll(".filter-tab").forEach((t) => t.classList.remove("active"));
    document.querySelector(`.filter-tab[data-filter="${cat}"]`).classList.add("active");
    renderProducts();
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  };

  const kurti = $("offer-kurti-link");
  if (kurti) kurti.addEventListener("click", (e) => { e.preventDefault(); filterAndScroll("kurtis"); });

  const denim = $("offer-denim-link");
  if (denim) denim.addEventListener("click", (e) => { e.preventDefault(); filterAndScroll("jeans"); });
}

/* ===================================================
   17. BACK TO TOP
   =================================================== */
function initBackToTop() {
  $("backToTop").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ===================================================
   18. INTERSECTION OBSERVER - Animate on scroll
   =================================================== */
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = "running";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".category-card, .offer-card, .contact-item").forEach((el) => {
    el.style.animationPlayState = "paused";
    observer.observe(el);
  });
}

/* ===================================================
   19. CHECKOUT BUTTON
   =================================================== */
function initCheckout() {
  $("checkoutBtn").addEventListener("click", () => {
    if (state.cart.length === 0) return;
    showToast("Redirecting to checkout… 🛍️", "info");
    setTimeout(() => {
      closeCartSidebar();
      // Simulate checkout (in real app, redirect to checkout page)
      showToast("This is a demo — checkout is not implemented.", "info");
    }, 1500);
  });
}

/* ===================================================
   20. GLOBAL EVENT LISTENERS
   =================================================== */
function initEventListeners() {
  // Cart open/close
  $("cartBtn").addEventListener("click", openCart);
  $("closeCart").addEventListener("click", closeCartSidebar);
  $("cartOverlay").addEventListener("click", closeCartSidebar);
  $("startShoppingBtn")?.addEventListener("click", closeCartSidebar);

  // Modal close
  $("closeModal").addEventListener("click", closeModal);
  $("modalOverlay").addEventListener("click", (e) => {
    if (e.target === $("modalOverlay")) closeModal();
  });

  // Close modal on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeCartSidebar();
    }
  });
}

/* ===================================================
   21. INIT
   =================================================== */
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartUI();
  updateCartCount();
  updateWishlistCount();

  initNavbar();
  initSearch();
  initFilters();
  initCategories();
  initOfferLinks();
  initBackToTop();
  initScrollAnimations();
  initEventListeners();
  initCheckout();

  // Welcome toast
  setTimeout(() => showToast("👗 Welcome to TrendVogue! Free shipping above ₹999", "info"), 800);
});
