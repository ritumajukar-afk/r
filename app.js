// Aura Application Logic and Router

// Global State for active Shop Filters
let activeShopCategory = 'all';
let activeShopSearch = '';
let activeShopSort = 'featured';
let activeShopPriceMax = 50000;
let activeShopRating = 0;

// Global variables for product detail view selections
let detailSelectedColor = 'Default';
let detailSelectedSize = 'Standard';
let detailSelectedQty = 1;

// 1. Toast Notification System
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-notification-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type} animated-fade-in`;
  
  let iconName = 'check-circle';
  if (type === 'error') iconName = 'alert-triangle';
  else if (type === 'warning') iconName = 'alert-circle';
  else if (type === 'info') iconName = 'info';

  toast.innerHTML = `
    <i data-lucide="${iconName}" class="toast-icon"></i>
    <span class="toast-message">${message}</span>
    <button class="toast-close" onclick="this.parentElement.remove()"><i data-lucide="x" style="width:14px; height:14px;"></i></button>
  `;

  container.appendChild(toast);
  lucide.createIcons();

  // Slide in
  setTimeout(() => toast.classList.add('show'), 50);

  // Auto-remove after 3.5s
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// 2. Hash Routing
function parseHash() {
  const hash = window.location.hash || '#/';
  const qMarkIdx = hash.indexOf('?');
  
  let route = hash;
  let queryParams = {};
  
  if (qMarkIdx > -1) {
    route = hash.substring(0, qMarkIdx);
    const qStr = hash.substring(qMarkIdx + 1);
    const pairs = qStr.split('&');
    pairs.forEach(pair => {
      const [key, val] = pair.split('=');
      if (key) {
        queryParams[decodeURIComponent(key)] = decodeURIComponent(val || '');
      }
    });
  }
  
  return { route, queryParams };
}

function router() {
  const { route, queryParams } = parseHash();
  
  // Close drawers/menus on route change
  closeCartDrawer();
  closeMobileMenu();

  // Update active links in nav
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === route) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Simple Regex check for routes
  if (route === '#/' || route === '#') {
    renderHome();
  } else if (route === '#/shop') {
    // Reset filters if category/search requested via query params
    if (queryParams.category) {
      activeShopCategory = queryParams.category;
    }
    if (queryParams.search) {
      activeShopSearch = queryParams.search;
    }
    renderShop(activeShopCategory, activeShopSearch, activeShopSort, activeShopPriceMax, activeShopRating);
  } else if (route.startsWith('#/product/')) {
    const id = route.split('/')[2];
    detailSelectedColor = 'Default';
    detailSelectedSize = 'Standard';
    detailSelectedQty = 1;
    renderProductDetail(id);
  } else if (route === '#/wishlist') {
    renderWishlist();
  } else if (route === '#/checkout') {
    renderCheckout(1);
  } else if (route === '#/profile') {
    const activeTab = queryParams.tab || 'details';
    renderProfile(activeTab);
  } else {
    // 404/Fallback to Home
    window.location.hash = '#/';
  }
}

// Navigate Helper
function navigate(hash) {
  window.location.hash = hash;
}

// 3. Theme Toggle (Light / Dark Mode)
function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('aura_theme', isDark ? 'dark' : 'light');
  
  // Update icons on toggle button
  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (toggleBtn) {
    toggleBtn.innerHTML = isDark ? '<i data-lucide="sun"></i>' : '<i data-lucide="moon"></i>';
    lucide.createIcons();
  }
  showToast(`${isDark ? 'Dark' : 'Light'} theme activated.`, 'info');
}

function initTheme() {
  const savedTheme = localStorage.getItem('aura_theme') || 'light';
  const toggleBtn = document.getElementById('theme-toggle-btn');
  
  if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark');
    if (toggleBtn) toggleBtn.innerHTML = '<i data-lucide="sun"></i>';
  } else {
    document.documentElement.classList.remove('dark');
    if (toggleBtn) toggleBtn.innerHTML = '<i data-lucide="moon"></i>';
  }
  lucide.createIcons();
}

// 4. Cart Drawer Toggle Controls
function openCartDrawer() {
  const drawer = document.getElementById('cart-drawer-backdrop-element');
  if (drawer) {
    drawer.classList.add('active');
    document.body.style.overflow = 'hidden'; // stop scroll
    renderCartDrawerItems();
  }
}

function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer-backdrop-element');
  if (drawer) {
    drawer.classList.remove('active');
    document.body.style.overflow = ''; // restore scroll
  }
}

// Mobile Menu Controls
function toggleMobileMenu() {
  const nav = document.getElementById('nav-menu-element');
  const toggle = document.getElementById('mobile-menu-toggle-btn');
  if (nav && toggle) {
    const isOpen = nav.classList.toggle('open');
    toggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
    lucide.createIcons();
  }
}

function closeMobileMenu() {
  const nav = document.getElementById('nav-menu-element');
  const toggle = document.getElementById('mobile-menu-toggle-btn');
  if (nav && toggle && nav.classList.contains('open')) {
    nav.classList.remove('open');
    toggle.innerHTML = '<i data-lucide="menu"></i>';
    lucide.createIcons();
  }
}

// 5. Catalog Filters Event Hooks
function resetShopFilters() {
  activeShopCategory = 'all';
  activeShopSearch = '';
  activeShopSort = 'featured';
  activeShopPriceMax = 50000;
  activeShopRating = 0;
  renderShop(activeShopCategory, activeShopSearch, activeShopSort, activeShopPriceMax, activeShopRating);
}

function filterShopCategory(catId) {
  activeShopCategory = catId;
  // Clear path query params
  window.history.pushState(null, '', '#/shop');
  renderShop(activeShopCategory, activeShopSearch, activeShopSort, activeShopPriceMax, activeShopRating);
}

function updatePriceFilterValue(val) {
  const label = document.getElementById('price-slider-current');
  if (label) label.innerText = `₹${parseFloat(val).toLocaleString('en-IN')}`;
}

function applyPriceFilter(val) {
  activeShopPriceMax = parseFloat(val);
  renderShop(activeShopCategory, activeShopSearch, activeShopSort, activeShopPriceMax, activeShopRating);
}

function applyRatingFilter(rating) {
  activeShopRating = rating;
  renderShop(activeShopCategory, activeShopSearch, activeShopSort, activeShopPriceMax, activeShopRating);
}

function applyShopSort(sortVal) {
  activeShopSort = sortVal;
  renderShop(activeShopCategory, activeShopSearch, activeShopSort, activeShopPriceMax, activeShopRating);
}

// live search input handler with suggestions
function handleSearchInput(val) {
  activeShopSearch = val;
  const suggestionsBox = document.getElementById('search-suggestions-box');
  
  if (!suggestionsBox) return;

  if (val.trim() === '') {
    suggestionsBox.classList.remove('active');
    return;
  }

  // Find match products
  const matches = products.filter(p => p.name.toLowerCase().includes(val.toLowerCase())).slice(0, 5);
  
  if (matches.length === 0) {
    suggestionsBox.classList.remove('active');
    return;
  }

  let suggestionsHTML = '';
  matches.forEach(m => {
    const price = m.discountPrice || m.price;
    suggestionsHTML += `
      <div class="suggestion-item" onclick="selectSuggestion('${m.id}')">
        <img class="suggestion-img" src="${m.images[0]}">
        <div class="suggestion-info">
          <span class="suggestion-name">${m.name}</span>
          <span class="suggestion-price">₹${price.toLocaleString('en-IN')}</span>
        </div>
      </div>
    `;
  });

  suggestionsBox.innerHTML = suggestionsHTML;
  suggestionsBox.classList.add('active');
}

function selectSuggestion(id) {
  const suggestionsBox = document.getElementById('search-suggestions-box');
  if (suggestionsBox) suggestionsBox.classList.remove('active');
  navigate(`#/product/${id}`);
}

// 6. Product Detail Interactions
function switchDetailImage(element, imgUrl) {
  // Update main image source
  const mainImg = document.getElementById('detail-main-image');
  if (mainImg) mainImg.src = imgUrl;

  // Active thumb border update
  document.querySelectorAll('.thumbnail-item').forEach(el => el.classList.remove('active'));
  element.classList.add('active');
}

function selectColor(element, colorLabel) {
  detailSelectedColor = colorLabel;
  document.getElementById('selected-color-label').innerText = colorLabel;
  
  // Border border toggle
  document.querySelectorAll('#color-options-container .color-option-btn').forEach(btn => btn.classList.remove('active'));
  element.classList.add('active');
}

function selectSize(element, sizeLabel) {
  detailSelectedSize = sizeLabel;
  document.getElementById('selected-size-label').innerText = sizeLabel;
  
  // Toggle selection outline
  document.querySelectorAll('#size-options-container .size-option-btn').forEach(btn => btn.classList.remove('active'));
  element.classList.add('active');
}

function adjustDetailQty(delta) {
  detailSelectedQty = Math.max(1, detailSelectedQty + delta);
  document.getElementById('detail-qty-value').innerText = detailSelectedQty;
}

function addCurrentProductToCart(productId) {
  AppState.addToCart(productId, detailSelectedQty, detailSelectedColor, detailSelectedSize);
}

function toggleDetailWishlist(productId) {
  const added = AppState.toggleWishlist(productId);
  const btn = document.getElementById('detail-wishlist-btn');
  if (btn) {
    if (added) {
      btn.classList.add('active');
      btn.innerHTML = '<i data-lucide="heart" class="fill-current text-rose-500"></i>';
    } else {
      btn.classList.remove('active');
      btn.innerHTML = '<i data-lucide="heart"></i>';
    }
    lucide.createIcons();
  }
}

function toggleWishlistFromCard(productId) {
  AppState.toggleWishlist(productId);
}

// 7. Shopping Cart Promo codes
function handleApplyCoupon() {
  const input = document.getElementById('cart-drawer-coupon-input');
  if (input && input.value) {
    AppState.applyPromoCode(input.value);
    input.value = '';
  }
}

// 8. Checkout Form Handlers
function handleShippingSubmit(event) {
  event.preventDefault();
  
  // Store shipping info
  checkoutShippingDetails.fullName = document.getElementById('shipping-name').value;
  checkoutShippingDetails.email = document.getElementById('shipping-email').value;
  checkoutShippingDetails.phone = document.getElementById('shipping-phone').value;
  checkoutShippingDetails.address = document.getElementById('shipping-address').value;
  checkoutShippingDetails.city = document.getElementById('shipping-city').value;
  checkoutShippingDetails.zipCode = document.getElementById('shipping-zip').value;

  renderCheckout(2); // Move to Step 2
}

function selectPaymentMethod(method) {
  checkoutPaymentDetails.method = method;
  showToast(`Selected payment method: Credit Card`, 'info');
}

function formatCardNumber(input) {
  let val = input.value.replace(/\D/g, '');
  let formatted = '';
  for (let i = 0; i < val.length; i++) {
    if (i > 0 && i % 4 === 0) formatted += ' ';
    formatted += val[i];
  }
  input.value = formatted;

  // Detect card type brand logo
  const brandLogo = document.getElementById('card-brand-logo-container');
  if (brandLogo) {
    if (val.startsWith('4')) {
      brandLogo.innerHTML = '<span style="color:#0f52ba; font-size: 0.8rem; font-weight:700; font-style:italic;">Visa</span>';
    } else if (/^5[1-5]/.test(val)) {
      brandLogo.innerHTML = '<span style="color:#f79e1b; font-size: 0.8rem; font-weight:700; font-style:italic;">Mastercard</span>';
    } else {
      brandLogo.innerHTML = '<i data-lucide="credit-card" style="width:18px;"></i>';
      lucide.createIcons();
    }
  }
}

function formatExpiry(input) {
  let val = input.value.replace(/\D/g, '');
  if (val.length >= 2) {
    input.value = val.slice(0, 2) + '/' + val.slice(2, 4);
  } else {
    input.value = val;
  }
}

function handlePaymentSubmit(event) {
  event.preventDefault();

  checkoutPaymentDetails.cardName = document.getElementById('payment-cardname').value;
  checkoutPaymentDetails.cardNumber = document.getElementById('payment-cardnumber').value;
  checkoutPaymentDetails.cardExpiry = document.getElementById('payment-expiry').value;
  checkoutPaymentDetails.cardCVC = document.getElementById('payment-cvc').value;

  // Simulate payment processing loader
  const submitBtn = event.target.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span class="skeleton" style="display:inline-block; width:20px; height:20px; border-radius:50%; vertical-align:middle; margin-right:8px;"></span> Processing...';

  setTimeout(() => {
    // Place order
    const order = AppState.placeOrder(checkoutShippingDetails, checkoutPaymentDetails);
    
    if (order) {
      renderCheckout(3); // Success Screen
      
      // Update success details in HTML
      setTimeout(() => {
        document.getElementById('success-order-number').innerText = `#${order.id}`;
        document.getElementById('success-order-address').innerText = `${order.shipping.address}, ${order.shipping.city}`;
        document.getElementById('success-order-total').innerText = `₹${order.totals.total.toLocaleString('en-IN')}`;
      }, 50);
    } else {
      submitBtn.disabled = false;
      submitBtn.innerText = 'Place Your Order';
      showToast('An error occurred during order creation.', 'error');
    }
  }, 1500);
}

// 9. Profile Handlers
function saveProfileDetails(event) {
  event.preventDefault();
  const name = document.getElementById('profile-name').value;
  const email = document.getElementById('profile-email').value;
  
  showToast(`Profile changes for "${name}" saved!`, 'success');
}

// 10. Initialization
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  
  // Initial routing
  router();

  // Navigation click routing helper
  window.addEventListener('hashchange', router);

  // State update listeners
  window.addEventListener('cartUpdated', () => {
    renderCartDrawerItems();
    
    // If we are on shop catalog page, re-render cards because of active counts
    const { route } = parseHash();
    if (route === '#/shop') {
      renderShop(activeShopCategory, activeShopSearch, activeShopSort, activeShopPriceMax, activeShopRating);
    }
  });

  window.addEventListener('wishlistUpdated', () => {
    const { route } = parseHash();
    if (route === '#/wishlist') {
      renderWishlist();
    } else if (route === '#/shop') {
      renderShop(activeShopCategory, activeShopSearch, activeShopSort, activeShopPriceMax, activeShopRating);
    } else if (route.startsWith('#/product/')) {
      const id = route.split('/')[2];
      renderProductDetail(id);
    }
  });

  // Sticky header class adder
  window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (header) {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  });

  // Close suggestions box on click outside
  document.addEventListener('click', (event) => {
    const suggestionsBox = document.getElementById('search-suggestions-box');
    const searchInput = document.getElementById('shop-search-input');
    if (suggestionsBox && searchInput && !suggestionsBox.contains(event.target) && event.target !== searchInput) {
      suggestionsBox.classList.remove('active');
    }
  });
});
