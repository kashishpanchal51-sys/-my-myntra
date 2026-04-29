// ===== PRODUCT DATA =====
const products = [
  { id:1, brand:"Libas", name:"Women Ethnic Printed Kurta", price:799, original:1599, discount:50, rating:4.4, reviews:12872, category:"women", img:"https://images.unsplash.com/photo-1594938298603-c8148c4b4aed?w=400&q=80", badge:"BESTSELLER" },
  { id:2, brand:"H&M", name:"Slim Fit Oxford Shirt", price:1299, original:2599, discount:50, rating:4.3, reviews:8721, category:"men", img:"https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400&q=80", badge:"NEW" },
  { id:3, brand:"Nike", name:"Air Max 270 Sneakers", price:6999, original:11999, discount:42, rating:4.7, reviews:31205, category:"footwear", img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", badge:"HOT" },
  { id:4, brand:"Lakme", name:"Absolute Matte Lipstick", price:349, original:699, discount:50, rating:4.5, reviews:15634, category:"beauty", img:"https://images.unsplash.com/photo-1586495777744-4e6232bf4b68?w=400&q=80", badge:"SALE" },
  { id:5, brand:"Biba", name:"Printed Anarkali Kurta Set", price:1799, original:3599, discount:50, rating:4.6, reviews:9283, category:"women", img:"https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&q=80", badge:"TRENDING" },
  { id:6, brand:"Allen Solly", name:"Regular Fit Chinos", price:1499, original:2999, discount:50, rating:4.3, reviews:6741, category:"men", img:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&q=80", badge:"" },
  { id:7, brand:"Puma", name:"Velocity Kids Sneakers", price:1799, original:3499, discount:49, rating:4.4, reviews:5432, category:"kids", img:"https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=400&q=80", badge:"KIDS" },
  { id:8, brand:"MAC", name:"Matte Foundation SPF 15", price:2450, original:3900, discount:37, rating:4.6, reviews:18920, category:"beauty", img:"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&q=80", badge:"" },
  { id:9, brand:"Zara", name:"Floral Wrap Midi Dress", price:2499, original:4999, discount:50, rating:4.5, reviews:7823, category:"women", img:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80", badge:"HOT" },
  { id:10, brand:"Levi's", name:"511 Slim Fit Jeans", price:2249, original:3999, discount:44, rating:4.6, reviews:24510, category:"men", img:"https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80", badge:"ICONIC" },
  { id:11, brand:"Adidas", name:"Ultraboost Running Shoes", price:8999, original:14999, discount:40, rating:4.8, reviews:42003, category:"footwear", img:"https://images.unsplash.com/photo-1608231387042-66d1773d3028?w=400&q=80", badge:"TOP PICK" },
  { id:12, brand:"Only", name:"Girls Tie-Dye Printed Dress", price:999, original:1999, discount:50, rating:4.3, reviews:4201, category:"kids", img:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&q=80", badge:"" },
];

let visibleCount = 8;
let currentFilter = 'all';
const wishlisted = new Set();

// ===== RENDER PRODUCTS =====
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const filtered = currentFilter === 'all' ? products : products.filter(p => p.category === currentFilter);
  const toShow = filtered.slice(0, visibleCount);
  grid.innerHTML = toShow.map(p => `
    <div class="product-card" id="product-${p.id}">
      <div class="product-img-wrap">
        <img src="${p.img}" alt="${p.brand} ${p.name}" loading="lazy"/>
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <button class="wishlist-btn ${wishlisted.has(p.id)?'active':''}" onclick="toggleWishlist(${p.id}, this)">
          ${wishlisted.has(p.id) ? '❤️' : '🤍'}
        </button>
        <div class="quick-add" onclick="addToCart('${p.brand}', ${p.price})">+ Quick Add to Bag</div>
      </div>
      <div class="product-info">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-price">
          <span class="price-current">₹${p.price.toLocaleString('en-IN')}</span>
          <span class="price-original">₹${p.original.toLocaleString('en-IN')}</span>
          <span class="price-discount">(${p.discount}% OFF)</span>
        </div>
        <div class="product-rating">
          <span class="rating-stars">⭐ ${p.rating}</span>
          <span class="rating-count">(${p.reviews.toLocaleString('en-IN')})</span>
        </div>
      </div>
    </div>
  `).join('');
  const btn = document.getElementById('loadMoreBtn');
  btn.style.display = filtered.length <= visibleCount ? 'none' : 'inline-block';
}

function filterProducts(cat, el) {
  currentFilter = cat;
  visibleCount = 8;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  renderProducts();
}

function loadMore() {
  visibleCount += 4;
  renderProducts();
}

// ===== WISHLIST =====
function toggleWishlist(id, btn) {
  if (wishlisted.has(id)) {
    wishlisted.delete(id);
    btn.innerHTML = '🤍';
    btn.classList.remove('active');
    showToast('Removed from Wishlist');
  } else {
    wishlisted.add(id);
    btn.innerHTML = '❤️';
    btn.classList.add('active');
    showToast('Added to Wishlist ❤️');
  }
}

// ===== CART =====
function addToCart(brand, price) {
  showToast(`✅ ${brand} added to Bag!`);
}

function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('open');
}

document.querySelector('.cart-icon').addEventListener('click', function(e) {
  e.preventDefault();
  toggleCart();
});

// ===== HERO SLIDER =====
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function goToSlide(n) {
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (n + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function changeSlide(dir) { goToSlide(currentSlide + dir); }

// Auto-play
let autoPlay = setInterval(() => changeSlide(1), 5000);
document.querySelector('.hero').addEventListener('mouseenter', () => clearInterval(autoPlay));
document.querySelector('.hero').addEventListener('mouseleave', () => { autoPlay = setInterval(() => changeSlide(1), 5000); });

// ===== BACK TO TOP =====
window.addEventListener('scroll', () => {
  const btn = document.getElementById('backToTop');
  btn.classList.toggle('visible', window.scrollY > 400);
  // Sticky navbar shadow
  const nav = document.getElementById('navbar');
  nav.style.boxShadow = window.scrollY > 10 ? '0 2px 20px rgba(0,0,0,0.12)' : '0 1px 0 #e9e9eb';
});

// ===== TOAST =====
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

// ===== SEARCH =====
document.getElementById('searchInput').addEventListener('keydown', function(e) {
  if (e.key === 'Enter' && this.value.trim()) {
    showToast(`🔍 Searching for "${this.value.trim()}"...`);
    this.value = '';
  }
});

// ===== NEWSLETTER =====
function subscribe() {
  const input = document.getElementById('emailInput');
  const email = input.value.trim();
  if (!email || !email.includes('@')) { showToast('⚠️ Please enter a valid email'); return; }
  showToast('🎉 Subscribed successfully! Get ready for exclusive deals!');
  input.value = '';
}

// ===== INIT =====
renderProducts();
