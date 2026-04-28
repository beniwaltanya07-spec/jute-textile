/* ============================================================
   JUTEART — script.js
   JavaScript functionality: navbar, filters, modal, counter,
   scroll effects, cart toast, contact form, newsletter
   ============================================================ */

// ── Navbar scroll effect ─────────────────────────────────────
const navbar  = document.getElementById('navbar');
const backTop = document.getElementById('back-to-top-btn');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    backTop.classList.add('visible');
  } else {
    navbar.classList.remove('scrolled');
    backTop.classList.remove('visible');
  }
  highlightNavLink();
});

// ── Highlight active nav link on scroll ──────────────────────
function highlightNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
}

// ── Hamburger menu ───────────────────────────────────────────
const hamburger = document.getElementById('hamburger-btn');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ── Product filter tabs ──────────────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    productCards.forEach((card, i) => {
      const cat = card.dataset.category;
      if (filter === 'all' || cat === filter) {
        card.classList.remove('hidden');
        card.style.animationDelay = (i * 0.08) + 's';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ── Modal data ───────────────────────────────────────────────
const modalData = {
  carpet: {
    img: 'images/jute_carpet_1777350464469.png',
    title: 'Artisan Woven Carpet',
    desc: `Hand-woven by master artisans using traditional Bengal loom techniques, this carpet features intricate geometric patterns inspired by centuries-old Mughal designs. 
    <br><br>
    <strong>Dimensions:</strong> 4×6 ft, 5×8 ft, 6×9 ft available.<br>
    <strong>Material:</strong> 100% natural jute fiber, undyed or naturally dyed.<br>
    <strong>Care:</strong> Vacuum regularly; spot clean with mild soap.<br>
    <strong>Price:</strong> ₹2,499 onwards.`
  },
  runner: {
    img: 'images/jute_runner_1777350557518.png',
    title: 'Geometric Table Runner',
    desc: `A refined dining table runner woven with bold geometric patterns in natural-toned jute yarn. The contrast between undyed and earth-toned threads creates a sophisticated, artisanal look.
    <br><br>
    <strong>Dimensions:</strong> 14×72 inches standard.<br>
    <strong>Material:</strong> 100% natural jute fiber.<br>
    <strong>Care:</strong> Gently hand wash in cold water.<br>
    <strong>Price:</strong> ₹899 onwards.`
  },
  bag: {
    img: 'images/jute_bag_1777350490995.png',
    title: 'Premium Jute Tote Bag',
    desc: `Your sustainable everyday companion — this premium tote bag is crafted from the finest jute fibers with reinforced handles for durability. Ideal for grocery shopping, picnics, or gifting.
    <br><br>
    <strong>Capacity:</strong> 15 litres. Handles up to 12 kg.<br>
    <strong>Material:</strong> 100% natural jute, cotton lining optional.<br>
    <strong>Customisation:</strong> Available with screen printing.<br>
    <strong>Price:</strong> ₹599 onwards.`
  },
  handbag: {
    img: 'images/jute_bag_1777350490995.png',
    title: 'Embroidered Jute Handbag',
    desc: `A showstopper piece blending artisanal embroidery with sturdy jute construction. Traditional floral and paisley motifs are hand-stitched in vibrant thread colors onto the natural jute base.
    <br><br>
    <strong>Size:</strong> 13×11 inches with zip closure.<br>
    <strong>Embroidery:</strong> Hand-stitched, takes 3–4 hours per bag.<br>
    <strong>Price:</strong> ₹1,199.`
  },
  basket: {
    img: 'images/jute_basket_1777350528413.png',
    title: 'Handcrafted Storage Basket',
    desc: `Multi-purpose storage basket handwoven from thick jute rope. Perfect for organizing towels, toys, magazines, or home décor. The snug-fitting lid keeps contents dust-free.
    <br><br>
    <strong>Size:</strong> Small (8" dia), Medium (12" dia), Large (16" dia).<br>
    <strong>Material:</strong> Twisted jute rope, hand-coiled.<br>
    <strong>Price:</strong> ₹749 onwards.`
  },
  wallart: {
    img: 'images/jute_wall_art_1777350541144.png',
    title: 'Macramé Wall Hanging',
    desc: `A bohemian statement piece handknotted using traditional macramé techniques with premium jute rope. Each piece is unique — no two are exactly alike, making it a truly artisanal treasure.
    <br><br>
    <strong>Size:</strong> Approx. 18" wide × 36" tall.<br>
    <strong>Hanging:</strong> Driftwood dowel included.<br>
    <strong>Made to order:</strong> 7–10 days production.<br>
    <strong>Price:</strong> ₹1,349.`
  }
};

// ── Open Modal ───────────────────────────────────────────────
function openModal(key) {
  const data = modalData[key];
  if (!data) return;
  document.getElementById('modal-img').src = data.img;
  document.getElementById('modal-img').alt = data.title;
  document.getElementById('modal-info').innerHTML =
    `<h2>${data.title}</h2><p>${data.desc}</p>`;
  document.getElementById('modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

// ── Close Modal ──────────────────────────────────────────────
function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ── Add to Cart Toast ─────────────────────────────────────────
function addToCart(btn, name) {
  btn.classList.add('added');
  btn.textContent = '✓ Added!';
  setTimeout(() => {
    btn.classList.remove('added');
    btn.textContent = 'Add to Cart';
  }, 2000);

  const toast   = document.getElementById('cart-toast');
  const toastMsg = document.getElementById('cart-toast-msg');
  toastMsg.textContent = `🛒 "${name}" added to cart!`;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// ── Counter Animation ─────────────────────────────────────────
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target, 10);
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { counter.textContent = target; clearInterval(timer); }
      else counter.textContent = Math.floor(current);
    }, 16);
  });
}

// Trigger counter only once when stats section enters view
let counterDone = false;
const statsObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !counterDone) {
      counterDone = true;
      animateCounters();
    }
  });
}, { threshold: 0.4 });

const statsSection = document.getElementById('stats-section');
if (statsSection) statsObs.observe(statsSection);

// ── Scroll-in Animations ──────────────────────────────────────
const animateElements = document.querySelectorAll(
  '.feature-card, .product-card, .ref-card, .process-step, .gallery-item, .contact-item'
);

const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

animateElements.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = `opacity 0.55s ease ${i * 0.06}s, transform 0.55s ease ${i * 0.06}s`;
  revealObs.observe(el);
});

// ── Contact Form ──────────────────────────────────────────────
function handleSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('contact-submit-btn');
  const msg = document.getElementById('form-success-msg');
  btn.textContent = 'Sending…';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Send Message 🌿';
    btn.disabled = false;
    msg.style.display = 'block';
    e.target.reset();
    setTimeout(() => { msg.style.display = 'none'; }, 5000);
  }, 1200);
}

// ── Newsletter Form ───────────────────────────────────────────
function handleNewsletter(e) {
  e.preventDefault();
  const msg = document.getElementById('newsletter-msg');
  msg.style.display = 'block';
  e.target.reset();
  setTimeout(() => { msg.style.display = 'none'; }, 4000);
}

// ── Smooth scroll for all anchor links ───────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offsetTop = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  });
});
