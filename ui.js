// UI Rendering Templates for Aura Platform

// Helper: Generate Star Rating HTML
function getStarsHTML(rating) {
  let stars = '';
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  
  for (let i = 1; i <= 5; i++) {
    if (i <= fullStars) {
      stars += `<i data-lucide="star" class="star-icon fill-current"></i>`;
    } else if (i === fullStars + 1 && halfStar) {
      stars += `<i data-lucide="star-half" class="star-icon fill-current"></i>`;
    } else {
      stars += `<i data-lucide="star" class="star-icon"></i>`;
    }
  }
  return stars;
}

// 1. Render Home Page
function renderHome() {
  const featured = products.filter(p => p.isFeatured).slice(0, 4);
  
  let featuredHTML = '';
  featured.forEach(product => {
    const activePrice = product.discountPrice || product.price;
    const hasDiscount = !!product.discountPrice;
    const isWish = AppState.isInWishlist(product.id) ? 'active' : '';
    
    featuredHTML += `
      <div class="product-card animated-fade-in-up">
        <div class="card-img-wrapper">
          ${product.badge ? `<span class="card-badge badge-${product.badge.toLowerCase().replace(' ', '-')}">${product.badge}</span>` : ''}
          <button class="card-wishlist-btn ${isWish}" onclick="event.stopPropagation(); toggleWishlistFromCard('${product.id}')">
            <i data-lucide="heart" class="${isWish ? 'fill-current' : ''}"></i>
          </button>
          <img src="${product.images[0]}" alt="${product.name}" class="card-img" onclick="navigate('#/product/${product.id}')" style="cursor:pointer;">
        </div>
        <div class="card-info">
          <span class="card-category">${product.category}</span>
          <h3 class="card-title" onclick="navigate('#/product/${product.id}')" style="cursor:pointer;">${product.name}</h3>
          <div class="card-rating">
            <span class="star-rating">${getStarsHTML(product.rating)}</span>
            <span class="card-rating-text">${product.rating} (${product.reviewsCount})</span>
          </div>
          <div class="card-footer">
            <div class="card-price-group ${hasDiscount ? 'has-discount' : ''}">
              ${hasDiscount ? `<span class="price-original">₹${product.price.toLocaleString('en-IN')}</span>` : ''}
              <span class="price-active">₹${activePrice.toLocaleString('en-IN')}</span>
            </div>
            <button class="card-add-btn" onclick="AppState.addToCart('${product.id}', 1)">
              <i data-lucide="shopping-cart"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  });

  let categoriesHTML = '';
  categoriesList.filter(c => c.id !== 'all').forEach(cat => {
    let iconName = 'headphones';
    if (cat.id === 'wearables') iconName = 'watch';
    else if (cat.id === 'smarthome') iconName = 'home';
    else if (cat.id === 'workspace') iconName = 'monitor';
    else if (cat.id === 'travel') iconName = 'briefcase';
    
    categoriesHTML += `
      <div class="category-nav-card" onclick="navigate('#/shop?category=${cat.id}')" style="cursor:pointer;">
        <div class="category-icon">
          <i data-lucide="${iconName}"></i>
        </div>
        <span class="category-name">${cat.name}</span>
      </div>
    `;
  });

  const content = `
    <!-- Hero Section -->
    <section class="hero animated-fade-in">
      <div class="container">
        <div class="hero-grid">
          <div class="hero-content">
            <span class="hero-tagline">Premium Innovation</span>
            <h1 class="hero-title">Elevate Your Everyday Space</h1>
            <p class="hero-description">Experience the future of design and technology with Electronic. Curated, minimalist gadgets built for work, travel, and smart living.</p>
            <div class="hero-btns">
              <button class="btn btn-primary btn-lg" onclick="navigate('#/shop')">Explore Shop</button>
              <button class="btn btn-outline btn-lg" onclick="navigate('#/shop?category=workspace')">Workspace Gear</button>
            </div>
          </div>
          <div class="hero-img-container">
            <div class="hero-img-wrapper">
              <img src="https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&auto=format&fit=crop&q=80" alt="Mechanical Keyboard Desk Setup" class="hero-img">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories Section -->
    <section class="category-section">
      <div class="container">
        <div class="section-header">
          <div class="section-title-group">
            <h2 class="section-title">Shop by Category</h2>
            <p class="section-subtitle">Exquisite design tailored for every corner of your professional life.</p>
          </div>
        </div>
        <div class="category-nav-grid">
          ${categoriesHTML}
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="featured-section" style="padding-bottom: 80px;">
      <div class="container">
        <div class="section-header">
          <div class="section-title-group">
            <h2 class="section-title">Featured Creations</h2>
            <p class="section-subtitle">Our most popular and critically acclaimed innovations.</p>
          </div>
          <button class="btn btn-outline" onclick="navigate('#/shop')">View Catalog <i data-lucide="arrow-right"></i></button>
        </div>
        <div class="products-grid">
          ${featuredHTML}
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="testimonials-section">
      <div class="container">
        <div class="section-header" style="justify-content: center; text-align: center; margin-bottom: 50px;">
          <div class="section-title-group">
            <h2 class="section-title">What Our Collectors Say</h2>
            <p class="section-subtitle" style="margin-top: 10px;">Exceptional experiences crafted and delivered worldwide.</p>
          </div>
        </div>
        <div class="testimonial-grid">
          <div class="testimonial-card">
            <div class="testimonial-stars">${getStarsHTML(5)}</div>
            <p class="testimonial-text">"The KeyCraft MK-75 mechanical keyboard is a work of art. The keyboard sounds like rain drops, and the CNC aluminum feels indestructible."</p>
            <div class="testimonial-author">
              <div class="testimonial-avatar">JD</div>
              <div class="testimonial-info">
                <span class="testimonial-name">Johnathan D.</span>
                <span class="testimonial-title">Senior UX Designer</span>
              </div>
            </div>
          </div>
          <div class="testimonial-card">
            <div class="testimonial-stars">${getStarsHTML(5)}</div>
            <p class="testimonial-text">"My AeroSound H9 Max has changed how I fly. The noise-canceling block is stellar, and the ambient mode lets me speak to flight attendants seamlessly."</p>
            <div class="testimonial-author">
              <div class="testimonial-avatar">EM</div>
              <div class="testimonial-info">
                <span class="testimonial-name">Emma M.</span>
                <span class="testimonial-title">Frequent Traveler</span>
              </div>
            </div>
          </div>
          <div class="testimonial-card">
            <div class="testimonial-stars">${getStarsHTML(5)}</div>
            <p class="testimonial-text">"The Lumina Light completely solved my home office fatigue. Syncing light shifts with my circadian rhythm has done wonders for my productivity."</p>
            <div class="testimonial-author">
              <div class="testimonial-avatar">RK</div>
              <div class="testimonial-info">
                <span class="testimonial-name">Ryan K.</span>
                <span class="testimonial-title">Software Architect</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
  
  document.getElementById('app-content').innerHTML = content;
  lucide.createIcons();
}

// 2. Render Shop / Catalog
function renderShop(selectedCategory = 'all', searchQuery = '', sortBy = 'featured', priceMax = 600, ratingFilter = 0) {
  // Filter logic
  let filtered = products.filter(product => {
    // Category filter
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    
    // Search filter
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = product.name.toLowerCase().includes(searchLower) || 
                          product.tagline.toLowerCase().includes(searchLower) ||
                          product.description.toLowerCase().includes(searchLower) ||
                          product.category.toLowerCase().includes(searchLower);
    
    // Price filter
    const activePrice = product.discountPrice || product.price;
    const matchesPrice = activePrice <= priceMax;
    
    // Rating filter
    const matchesRating = product.rating >= ratingFilter;

    return matchesCategory && matchesSearch && matchesPrice && matchesRating;
  });

  // Sort logic
  if (sortBy === 'price-low') {
    filtered.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
  } else if (sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'newest') {
    // Treat 'badge === "New"' as priority, else default order
    filtered.sort((a, b) => (b.badge === 'New' ? 1 : 0) - (a.badge === 'New' ? 1 : 0));
  }

  // Render sidebar filters
  let sidebarCategoryItems = '';
  categoriesList.forEach(cat => {
    const count = cat.id === 'all' ? products.length : products.filter(p => p.category === cat.id).length;
    const isActive = selectedCategory === cat.id ? 'active' : '';
    sidebarCategoryItems += `
      <button class="filter-item-btn ${isActive}" onclick="filterShopCategory('${cat.id}')">
        <span>${cat.name}</span>
        <span style="font-size:0.8rem; color:var(--text-muted);">${count}</span>
      </button>
    `;
  });

  // Render active product cards
  let productsHTML = '';
  if (filtered.length === 0) {
    productsHTML = `
      <div class="empty-cart-message animated-fade-in" style="grid-column: 1 / -1; padding: 80px 0;">
        <div class="empty-cart-icon">
          <i data-lucide="package-search" style="width:100%; height:100%; color:var(--text-muted);"></i>
        </div>
        <h3>No Products Match Your Criteria</h3>
        <p>Try resetting the search terms or adjustments on price/rating filters.</p>
        <button class="btn btn-primary" onclick="resetShopFilters()">Reset All Filters</button>
      </div>
    `;
  } else {
    filtered.forEach(product => {
      const activePrice = product.discountPrice || product.price;
      const hasDiscount = !!product.discountPrice;
      const isWish = AppState.isInWishlist(product.id) ? 'active' : '';
      
      productsHTML += `
        <div class="product-card animated-fade-in-up">
          <div class="card-img-wrapper">
            ${product.badge ? `<span class="card-badge badge-${product.badge.toLowerCase().replace(' ', '-')}">${product.badge}</span>` : ''}
            <button class="card-wishlist-btn ${isWish}" onclick="event.stopPropagation(); toggleWishlistFromCard('${product.id}')">
              <i data-lucide="heart" class="${isWish ? 'fill-current' : ''}"></i>
            </button>
            <img src="${product.images[0]}" alt="${product.name}" class="card-img" onclick="navigate('#/product/${product.id}')" style="cursor:pointer;">
          </div>
          <div class="card-info">
            <span class="card-category">${product.category}</span>
            <h3 class="card-title" onclick="navigate('#/product/${product.id}')" style="cursor:pointer;">${product.name}</h3>
            <div class="card-rating">
              <span class="star-rating">${getStarsHTML(product.rating)}</span>
              <span class="card-rating-text">${product.rating} (${product.reviewsCount})</span>
            </div>
            <div class="card-footer">
              <div class="card-price-group ${hasDiscount ? 'has-discount' : ''}">
                ${hasDiscount ? `<span class="price-original">₹${product.price.toLocaleString('en-IN')}</span>` : ''}
                <span class="price-active">₹${activePrice.toLocaleString('en-IN')}</span>
              </div>
              <button class="card-add-btn" onclick="AppState.addToCart('${product.id}', 1)">
                <i data-lucide="shopping-cart"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    });
  }

  const content = `
    <div class="container">
      <div class="shop-layout">
        <!-- Sidebar filters -->
        <aside class="shop-sidebar animated-fade-in">
          <div class="filter-widget">
            <h4 class="filter-widget-title">Categories</h4>
            <div class="filter-list">
              ${sidebarCategoryItems}
            </div>
          </div>

          <div class="filter-widget">
            <h4 class="filter-widget-title">Price Range</h4>
            <div class="price-slider-group">
              <input type="range" class="price-slider-range" id="price-range-input" min="0" max="50000" step="500" value="${priceMax}" oninput="updatePriceFilterValue(this.value)" onchange="applyPriceFilter(this.value)">
              <div class="price-slider-values">
                <span>₹0</span>
                <span id="price-slider-current" style="font-weight: 700; color:var(--accent-color);">₹${priceMax.toLocaleString('en-IN')}</span>
                <span>₹50,000</span>
              </div>
            </div>
          </div>

          <div class="filter-widget">
            <h4 class="filter-widget-title">Minimum Rating</h4>
            <div class="filter-list">
              <div class="rating-filter-btn ${ratingFilter === 0 ? 'active' : ''}" onclick="applyRatingFilter(0)">
                <span>All Ratings</span>
              </div>
              <div class="rating-filter-btn ${ratingFilter === 4.5 ? 'active' : ''}" onclick="applyRatingFilter(4.5)">
                <span class="star-rating">${getStarsHTML(4.5)}</span>
                <span>4.5 & up</span>
              </div>
              <div class="rating-filter-btn ${ratingFilter === 4.8 ? 'active' : ''}" onclick="applyRatingFilter(4.8)">
                <span class="star-rating">${getStarsHTML(4.8)}</span>
                <span>4.8 & up</span>
              </div>
            </div>
          </div>
        </aside>

        <!-- Main results area -->
        <div class="shop-main-content">
          <!-- Control bar -->
          <div class="shop-controls animated-fade-in">
            <div class="search-bar-container">
              <i data-lucide="search" class="search-icon"></i>
              <input type="text" class="search-input" id="shop-search-input" placeholder="Search products..." value="${searchQuery}" oninput="handleSearchInput(this.value)" autocomplete="off">
              <div class="search-suggestions" id="search-suggestions-box"></div>
            </div>
            
            <div class="sort-select-wrapper">
              <label class="sort-label" for="shop-sort-select">Sort by</label>
              <select class="sort-select" id="shop-sort-select" onchange="applyShopSort(this.value)">
                <option value="featured" ${sortBy === 'featured' ? 'selected' : ''}>Featured</option>
                <option value="price-low" ${sortBy === 'price-low' ? 'selected' : ''}>Price: Low to High</option>
                <option value="price-high" ${sortBy === 'price-high' ? 'selected' : ''}>Price: High to Low</option>
                <option value="rating" ${sortBy === 'rating' ? 'selected' : ''}>Customer Rating</option>
                <option value="newest" ${sortBy === 'newest' ? 'selected' : ''}>Newest</option>
              </select>
            </div>
          </div>

          <!-- Product Grid -->
          <div class="products-grid">
            ${productsHTML}
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById('app-content').innerHTML = content;
  lucide.createIcons();
}

// 3. Render Product Details Page
function renderProductDetail(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) {
    document.getElementById('app-content').innerHTML = `
      <div class="container" style="padding: 100px 0; text-align: center;">
        <h2>Product Not Found</h2>
        <p>The product you are looking for does not exist.</p>
        <button class="btn btn-primary" onclick="navigate('#/shop')">Return to Shop</button>
      </div>
    `;
    return;
  }

  const activePrice = product.discountPrice || product.price;
  const hasDiscount = !!product.discountPrice;
  const isWish = AppState.isInWishlist(product.id) ? 'active' : '';

  // Render thumbnails
  let thumbnailsHTML = '';
  product.images.forEach((img, idx) => {
    thumbnailsHTML += `
      <div class="thumbnail-item ${idx === 0 ? 'active' : ''}" onclick="switchDetailImage(this, '${img}')">
        <img src="${img}" alt="${product.name} Thumbnail ${idx + 1}">
      </div>
    `;
  });

  // Render specifications
  let specsHTML = '';
  for (const [key, value] of Object.entries(product.specifications)) {
    specsHTML += `
      <tr>
        <td class="spec-name">${key}</td>
        <td class="spec-value">${value}</td>
      </tr>
    `;
  }

  // Render reviews list
  let reviewsHTML = '';
  product.reviews.forEach(review => {
    reviewsHTML += `
      <div class="testimonial-card" style="margin-bottom:16px; padding:20px;">
        <div class="testimonial-stars" style="margin-bottom:8px;">${getStarsHTML(review.rating)}</div>
        <p class="testimonial-text" style="font-size:0.9rem; margin-bottom:12px;">"${review.comment}"</p>
        <div class="testimonial-author">
          <div class="testimonial-avatar" style="width:32px; height:32px; font-size:0.8rem;">${review.user.slice(0,2)}</div>
          <div class="testimonial-info">
            <span class="testimonial-name" style="font-size:0.85rem;">${review.user}</span>
            <span class="testimonial-title" style="font-size:0.75rem;">Verified Buyer • ${review.date}</span>
          </div>
        </div>
      </div>
    `;
  });

  // Render features highlights
  let highlightsHTML = '';
  product.features.forEach(feat => {
    highlightsHTML += `
      <div class="highlight-item">
        <i data-lucide="check-circle" class="highlight-icon"></i>
        <span>${feat}</span>
      </div>
    `;
  });

  // Related products (same category, excludes current product)
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);
  let relatedHTML = '';
  related.forEach(rel => {
    const relPrice = rel.discountPrice || rel.price;
    relatedHTML += `
      <div class="product-card animated-fade-in-up">
        <div class="card-img-wrapper" style="aspect-ratio:1/1;">
          <img src="${rel.images[0]}" alt="${rel.name}" class="card-img" onclick="navigate('#/product/${rel.id}')" style="cursor:pointer;">
        </div>
        <div class="card-info" style="padding:16px;">
          <span class="card-category" style="font-size:0.7rem;">${rel.category}</span>
          <h4 class="card-title" onclick="navigate('#/product/${rel.id}')" style="cursor:pointer; font-size:0.95rem;">${rel.name}</h4>
          <div class="card-footer" style="padding-top:10px;">
            <span class="price-active" style="font-size:1rem;">₹${relPrice.toLocaleString('en-IN')}</span>
            <button class="card-add-btn" style="width:32px; height:32px;" onclick="AppState.addToCart('${rel.id}', 1)">
              <i data-lucide="shopping-cart" style="width:14px; height:14px;"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  });

  // Define some mockup options based on category
  let colorsListHTML = '';
  let sizeLabel = 'Standard';
  let sizesListHTML = '';

  if (product.category === 'audio' || product.category === 'workspace') {
    colorsListHTML = `
      <div class="color-option-btn active" style="background-color: #1e293b;" onclick="selectColor(this, 'Charcoal Black')"></div>
      <div class="color-option-btn" style="background-color: #e2e8f0;" onclick="selectColor(this, 'Platinum White')"></div>
    `;
  } else {
    colorsListHTML = `
      <div class="color-option-btn active" style="background-color: #0f172a;" onclick="selectColor(this, 'Space Grey')"></div>
    `;
  }

  if (product.category === 'workspace' || product.category === 'travel') {
    sizeLabel = 'Size Option';
    sizesListHTML = `
      <button class="size-option-btn active" onclick="selectSize(this, 'Regular')">Regular</button>
      <button class="size-option-btn" onclick="selectSize(this, 'Pro / Large')">Pro / Large</button>
    `;
  } else {
    sizesListHTML = `
      <button class="size-option-btn active" onclick="selectSize(this, 'Standard')">One Size</button>
    `;
  }

  const content = `
    <div class="container">
      <div class="product-detail-layout">
        <!-- Gallery column -->
        <div class="gallery-container animated-fade-in">
          <div class="main-image-wrapper">
            <img id="detail-main-image" src="${product.images[0]}" alt="${product.name}">
          </div>
          <div class="thumbnails-row">
            ${thumbnailsHTML}
          </div>
        </div>

        <!-- Info column -->
        <div class="product-info-panel animated-fade-in-up">
          <span class="info-badge badge-${product.badge ? product.badge.toLowerCase().replace(' ', '-') : 'new'}" style="background-color: var(--accent-color);">
            ${product.category}
          </span>
          <h1 class="info-title">${product.name}</h1>
          <p class="info-tagline">${product.tagline}</p>

          <div class="info-rating-row">
            <span class="star-rating">${getStarsHTML(product.rating)}</span>
            <span class="card-rating-text" style="font-size:0.95rem;">${product.rating} (${product.reviewsCount} customer reviews)</span>
          </div>

          <div class="info-price-row">
            <span class="info-price-active" style="color: ${hasDiscount ? 'var(--sale-color)' : 'var(--text-primary)'}">₹${activePrice.toLocaleString('en-IN')}</span>
            ${hasDiscount ? `<span class="info-price-original">₹${product.price.toLocaleString('en-IN')}</span>` : ''}
          </div>

          <p class="info-description">${product.description}</p>

          <div class="product-highlights">
            ${highlightsHTML}
          </div>

          <div class="info-divider"></div>

          <!-- Color options -->
          <div class="option-select-group">
            <span class="option-select-title">Color: <span id="selected-color-label" style="font-weight:400; color:var(--text-secondary);">Default</span></span>
            <div class="color-option-list" id="color-options-container">
              ${colorsListHTML}
            </div>
          </div>

          <!-- Size options -->
          <div class="option-select-group">
            <span class="option-select-title">${sizeLabel}: <span id="selected-size-label" style="font-weight:400; color:var(--text-secondary);">Default</span></span>
            <div class="size-option-list" id="size-options-container">
              ${sizesListHTML}
            </div>
          </div>

          <!-- Purchase Row -->
          <div class="purchase-row" style="margin-top: 30px;">
            <div class="quantity-controller">
              <button class="qty-btn" onclick="adjustDetailQty(-1)"><i data-lucide="minus" style="width:16px;"></i></button>
              <div class="qty-val" id="detail-qty-value">1</div>
              <button class="qty-btn" onclick="adjustDetailQty(1)"><i data-lucide="plus" style="width:16px;"></i></button>
            </div>
            
            <button class="btn btn-primary btn-lg" style="flex:1;" onclick="addCurrentProductToCart('${product.id}')">
              <i data-lucide="shopping-cart"></i> Add to Cart
            </button>

            <button class="btn btn-outline btn-lg btn-icon-only ${isWish}" id="detail-wishlist-btn" onclick="toggleDetailWishlist('${product.id}')">
              <i data-lucide="heart" class="${isWish ? 'fill-current text-rose-500' : ''}"></i>
            </button>
          </div>

          <!-- Stock Level -->
          <div style="margin-top: 15px; font-size:0.85rem; color:var(--text-secondary); display:flex; align-items:center; gap:6px;">
            <span style="display:inline-block; width:8px; height:8px; border-radius:50%; background-color:${product.stock > 5 ? 'var(--success-color)' : 'var(--warning-color)'}"></span>
            ${product.stock > 0 ? `${product.stock} items remaining in stock` : 'Out of stock'}
          </div>

          <div class="info-divider"></div>

          <!-- Specifications -->
          <div>
            <h3 class="option-select-title">Technical Specifications</h3>
            <table class="specifications-table">
              ${specsHTML}
            </table>
          </div>
        </div>
      </div>

      <!-- Related Products -->
      ${relatedHTML ? `
      <div class="info-divider" style="margin: 60px 0 40px;"></div>
      <section style="padding-bottom:60px;">
        <h3 class="section-title" style="font-size:1.6rem; margin-bottom:30px;">Related Products</h3>
        <div class="products-grid" style="grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));">
          ${relatedHTML}
        </div>
      </section>
      ` : ''}

      <!-- Reviews Section -->
      <div class="info-divider" style="margin: 40px 0 40px;"></div>
      <section style="padding-bottom:80px; max-width:800px;">
        <h3 class="section-title" style="font-size:1.6rem; margin-bottom:30px;">Customer Reviews</h3>
        <div class="reviews-list">
          ${reviewsHTML || '<p style="color:var(--text-secondary);">No reviews yet. Be the first to purchase!</p>'}
        </div>
      </section>
    </div>
  `;

  document.getElementById('app-content').innerHTML = content;
  
  // Set initial labels in UI
  const activeColorBtn = document.querySelector('#color-options-container .color-option-btn.active');
  const activeSizeBtn = document.querySelector('#size-options-container .size-option-btn.active');
  
  if (activeColorBtn) {
    // Default mock label setting
    document.getElementById('selected-color-label').innerText = activeColorBtn.style.backgroundColor === 'rgb(30, 41, 59)' ? 'Charcoal Black' : 'Space Grey';
  }
  if (activeSizeBtn) {
    document.getElementById('selected-size-label').innerText = activeSizeBtn.innerText;
  }

  lucide.createIcons();
  window.scrollTo(0,0);
}

// 4. Render Cart Drawer row list
function renderCartDrawerItems() {
  const itemsContainer = document.getElementById('cart-items-container');
  const badgeElement = document.getElementById('cart-badge-count');
  
  const totals = AppState.getCartTotals();
  
  // Update badge count
  if (totals.itemsCount > 0) {
    badgeElement.innerText = totals.itemsCount;
    badgeElement.style.display = 'flex';
    badgeElement.classList.add('bump');
    setTimeout(() => badgeElement.classList.remove('bump'), 300);
  } else {
    badgeElement.style.display = 'none';
  }

  if (AppState.cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="empty-cart-message animated-fade-in">
        <div class="empty-cart-icon">
          <i data-lucide="shopping-bag" style="width:100%; height:100%;"></i>
        </div>
        <h3>Your cart is empty</h3>
        <p>Discover our range of premium workspace accessories and audio gear.</p>
        <button class="btn btn-primary" onclick="closeCartDrawer(); navigate('#/shop')">Start Shopping</button>
      </div>
    `;
    
    // Disable checkout button, update text totals
    document.getElementById('cart-drawer-checkout-btn').disabled = true;
    document.getElementById('cart-drawer-subtotal').innerText = '₹0.00';
    document.getElementById('cart-drawer-discount').innerText = '₹0.00';
    document.getElementById('cart-drawer-shipping').innerText = '₹0.00';
    document.getElementById('cart-drawer-total').innerText = '₹0.00';
    document.getElementById('cart-drawer-discount-row').style.display = 'none';
    document.getElementById('applied-coupon-badge-container').innerHTML = '';
    return;
  }

  document.getElementById('cart-drawer-checkout-btn').disabled = false;

  let itemsHTML = '';
  AppState.cart.forEach(item => {
    const product = products.find(p => p.id === item.productId);
    if (!product) return;

    const activePrice = product.discountPrice || product.price;
    const rowPriceTotal = activePrice * item.quantity;
    
    itemsHTML += `
      <div class="cart-item-row animated-fade-in">
        <img src="${product.images[0]}" alt="${product.name}" class="cart-item-img">
        <div class="cart-item-details">
          <span class="cart-item-name">${product.name}</span>
          <span class="cart-item-variant">${item.color} / ${item.size}</span>
          <div class="cart-item-actions-row">
            <div class="quantity-controller" style="height:32px;">
              <button class="qty-btn" style="width:28px;" onclick="AppState.updateCartQuantity('${item.productId}', '${item.color}', '${item.size}', ${item.quantity - 1})"><i data-lucide="minus" style="width:12px;"></i></button>
              <div class="qty-val" style="width:32px; font-size:0.85rem;">${item.quantity}</div>
              <button class="qty-btn" style="width:28px;" onclick="AppState.updateCartQuantity('${item.productId}', '${item.color}', '${item.size}', ${item.quantity + 1})"><i data-lucide="plus" style="width:12px;"></i></button>
            </div>
            <button class="cart-item-remove-btn" onclick="AppState.removeFromCart('${item.productId}', '${item.color}', '${item.size}')">
              <i data-lucide="trash-2" style="width:14px;"></i> Remove
            </button>
          </div>
        </div>
        <span class="cart-item-price">₹${rowPriceTotal.toLocaleString('en-IN')}</span>
      </div>
    `;
  });

  itemsContainer.innerHTML = itemsHTML;

  // Update totals text
  document.getElementById('cart-drawer-subtotal').innerText = `₹${totals.subtotal.toLocaleString('en-IN')}`;
  document.getElementById('cart-drawer-shipping').innerText = totals.shipping === 0 ? 'FREE' : `₹${totals.shipping.toLocaleString('en-IN')}`;
  document.getElementById('cart-drawer-total').innerText = `₹${totals.total.toLocaleString('en-IN')}`;

  if (totals.discount > 0) {
    document.getElementById('cart-drawer-discount').innerText = `-₹${totals.discount.toLocaleString('en-IN')}`;
    document.getElementById('cart-drawer-discount-row').style.display = 'flex';
  } else {
    document.getElementById('cart-drawer-discount-row').style.display = 'none';
  }

  // Update applied coupon badge
  const couponContainer = document.getElementById('applied-coupon-badge-container');
  if (AppState.appliedPromo) {
    couponContainer.innerHTML = `
      <div class="coupon-badge animated-fade-in">
        <i data-lucide="tag" style="width:14px; height:14px;"></i>
        <span>Code "${AppState.appliedPromo.code}" Applied</span>
        <button onclick="AppState.removePromoCode()" style="margin-left:auto; display:flex; align-items:center; color:var(--text-muted);"><i data-lucide="x" style="width:12px; height:12px;"></i></button>
      </div>
    `;
  } else {
    couponContainer.innerHTML = '';
  }

  lucide.createIcons();
}

// 5. Render Checkout Page
let checkoutShippingDetails = {
  fullName: '', email: '', phone: '', address: '', city: '', zipCode: ''
};
let checkoutPaymentDetails = {
  method: 'card', cardName: '', cardNumber: '', cardExpiry: '', cardCVC: ''
};

function renderCheckout(step = 1) {
  const totals = AppState.getCartTotals();
  
  if (AppState.cart.length === 0 && step < 4) {
    document.getElementById('app-content').innerHTML = `
      <div class="container" style="padding: 100px 0; text-align: center;">
        <h2>Your Cart is Empty</h2>
        <p>Add items to your cart before proceeding to checkout.</p>
        <button class="btn btn-primary" onclick="navigate('#/shop')">Shop Now</button>
      </div>
    `;
    return;
  }

  // Calculate order items rows
  let summaryRowsHTML = '';
  AppState.cart.forEach(item => {
    const product = products.find(p => p.id === item.productId);
    if (product) {
      const activePrice = product.discountPrice || product.price;
      summaryRowsHTML += `
        <div class="checkout-summary-row animated-fade-in">
          <img src="${product.images[0]}" alt="${product.name}" class="checkout-summary-img">
          <div class="checkout-summary-name">
            <div>${product.name}</div>
            <div style="font-size:0.75rem; color:var(--text-muted);">${item.color} / ${item.size} × ${item.quantity}</div>
          </div>
          <span class="checkout-summary-price">₹${(activePrice * item.quantity).toLocaleString('en-IN')}</span>
        </div>
      `;
    }
  });

  const summarySectionHTML = `
    <div class="checkout-summary-panel animated-fade-in">
      <h3 class="checkout-summary-title">Order Summary</h3>
      <div class="checkout-summary-items">
        ${summaryRowsHTML}
      </div>
      
      <div class="cart-drawer-totals" style="margin-bottom:0;">
        <div class="total-summary-line">
          <span>Subtotal</span>
          <span>₹${totals.subtotal.toLocaleString('en-IN')}</span>
        </div>
        ${totals.discount > 0 ? `
        <div class="total-summary-line discount-line">
          <span>Discount</span>
          <span>-₹${totals.discount.toLocaleString('en-IN')}</span>
        </div>
        ` : ''}
        <div class="total-summary-line">
          <span>Shipping</span>
          <span>${totals.shipping === 0 ? 'FREE' : `₹${totals.shipping.toLocaleString('en-IN')}`}</span>
        </div>
        <div class="total-summary-line line-grand">
          <span>Total</span>
          <span>₹${totals.total.toLocaleString('en-IN')}</span>
        </div>
      </div>
    </div>
  `;

  let stepContentHTML = '';

  if (step === 1) {
    stepContentHTML = `
      <div class="checkout-panel animated-scale-up">
        <h3 class="checkout-panel-title">1. Shipping Address</h3>
        <form id="shipping-form" onsubmit="handleShippingSubmit(event)">
          <div class="form-group">
            <label class="form-label" for="shipping-name">Full Name</label>
            <input type="text" class="form-input" id="shipping-name" required value="${checkoutShippingDetails.fullName}" placeholder="Jane Doe">
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="shipping-email">Email Address</label>
              <input type="email" class="form-input" id="shipping-email" required value="${checkoutShippingDetails.email}" placeholder="jane@example.com">
            </div>
            <div class="form-group">
              <label class="form-label" for="shipping-phone">Phone Number</label>
              <input type="tel" class="form-input" id="shipping-phone" required value="${checkoutShippingDetails.phone}" placeholder="(555) 000-0000">
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="shipping-address">Street Address</label>
            <input type="text" class="form-input" id="shipping-address" required value="${checkoutShippingDetails.address}" placeholder="123 Smart Design Way">
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="shipping-city">City</label>
              <input type="text" class="form-input" id="shipping-city" required value="${checkoutShippingDetails.city}" placeholder="San Francisco">
            </div>
            <div class="form-group">
              <label class="form-label" for="shipping-zip">Postal / ZIP Code</label>
              <input type="text" class="form-input" id="shipping-zip" required value="${checkoutShippingDetails.zipCode}" placeholder="94103">
            </div>
          </div>
          <button type="submit" class="btn btn-primary btn-full btn-lg" style="margin-top:20px;">
            Continue to Payment <i data-lucide="arrow-right"></i>
          </button>
        </form>
      </div>
    `;
  } else if (step === 2) {
    stepContentHTML = `
      <div class="checkout-panel animated-scale-up">
        <h3 class="checkout-panel-title">2. Payment Method</h3>
        
        <div style="display:flex; gap:16px; margin-bottom:30px;">
          <button class="btn btn-outline" style="flex:1; border-color:var(--accent-color); background:rgba(var(--accent-rgb), 0.05);" onclick="selectPaymentMethod('card')">
            <i data-lucide="credit-card"></i> Credit Card
          </button>
          <button class="btn btn-outline" style="flex:1; opacity:0.6;" onclick="showToast('PayPal support is currently unavailable.', 'info')">
            <i data-lucide="wallet"></i> PayPal
          </button>
        </div>

        <form id="payment-form" onsubmit="handlePaymentSubmit(event)">
          <div class="form-group">
            <label class="form-label" for="payment-cardname">Name on Card</label>
            <input type="text" class="form-input" id="payment-cardname" required value="${checkoutPaymentDetails.cardName}" placeholder="Jane Doe">
          </div>
          
          <div class="form-group">
            <label class="form-label" for="payment-cardnumber">Card Number</label>
            <div class="card-input-wrapper">
              <input type="text" class="form-input" id="payment-cardnumber" required value="${checkoutPaymentDetails.cardNumber}" placeholder="4000 1234 5678 9010" maxlength="19" oninput="formatCardNumber(this)">
              <div class="card-brand-logo" id="card-brand-logo-container">
                <i data-lucide="credit-card"></i>
              </div>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="payment-expiry">Expiration Date</label>
              <input type="text" class="form-input" id="payment-expiry" required value="${checkoutPaymentDetails.cardExpiry}" placeholder="MM/YY" maxlength="5" oninput="formatExpiry(this)">
            </div>
            <div class="form-group">
              <label class="form-label" for="payment-cvc">CVC / CVV</label>
              <input type="password" class="form-input" id="payment-cvc" required value="${checkoutPaymentDetails.cardCVC}" placeholder="123" maxlength="4">
            </div>
          </div>

          <div style="display:flex; gap:16px; margin-top:30px;">
            <button type="button" class="btn btn-outline" style="flex:0.4;" onclick="renderCheckout(1)">
              Back
            </button>
            <button type="submit" class="btn btn-primary btn-full btn-lg" style="flex:1;">
              Place Your Order (₹${totals.total.toLocaleString('en-IN')})
            </button>
          </div>
        </form>
      </div>
    `;
  } else if (step === 3) {
    // Order success screen
    stepContentHTML = `
      <div class="order-success-screen animated-scale-up" style="grid-column: 1 / -1; width:100%; max-width:600px; margin: 0 auto; background: var(--bg-primary); border: 1px solid var(--border-color); padding: 40px; border-radius: var(--radius-lg);">
        <div class="success-checkmark">
          <i data-lucide="check"></i>
        </div>
        <h2 class="section-title" style="font-size:2rem; margin-bottom:12px;">Order Placed!</h2>
        <p style="color:var(--text-secondary); margin-bottom:30px; line-height:1.6;">Your order has been received and is currently being processed. An email invoice will be sent shortly.</p>
        
        <div style="text-align:left; background-color:var(--bg-secondary); padding:24px; border-radius:var(--radius-md); border:1px solid var(--border-color); margin-bottom:36px;">
          <div style="display:flex; justify-content:space-between; margin-bottom:12px; font-size:0.9rem;">
            <span style="color:var(--text-secondary);">Order Number:</span>
            <span style="font-weight:700;" id="success-order-number">AURA-000000</span>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom:12px; font-size:0.9rem;">
            <span style="color:var(--text-secondary);">Delivery Address:</span>
            <span style="font-weight:600; text-align:right;" id="success-order-address">123 Design Way</span>
          </div>
          <div style="display:flex; justify-content:space-between; font-size:0.9rem;">
            <span style="color:var(--text-secondary);">Total Paid:</span>
            <span style="font-weight:700; color:var(--success-color);" id="success-order-total">₹0.00</span>
          </div>
        </div>

        <div style="display:flex; gap:16px;">
          <button class="btn btn-primary" style="flex:1;" onclick="navigate('#/shop')">Continue Shopping</button>
          <button class="btn btn-outline" style="flex:1;" onclick="navigate('#/profile?tab=orders')">View Orders</button>
        </div>
      </div>
    `;
  }

  const stepperHTML = step < 3 ? `
    <div class="checkout-stepper">
      <div class="checkout-step-indicator ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}">
        <div class="checkout-step-dot">1</div>
        <span class="checkout-step-label">Shipping</span>
      </div>
      <div class="checkout-step-indicator ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}">
        <div class="checkout-step-dot">2</div>
        <span class="checkout-step-label">Payment</span>
      </div>
    </div>
  ` : '';

  const content = `
    <div class="container" style="padding-top:40px;">
      ${stepperHTML}
      <div class="checkout-layout" style="${step === 3 ? 'grid-template-columns:1fr;' : ''}">
        <!-- Form Column -->
        ${stepContentHTML}
        
        <!-- Summary Column -->
        ${step === 3 ? '' : summarySectionHTML}
      </div>
    </div>
  `;

  document.getElementById('app-content').innerHTML = content;
  lucide.createIcons();
  window.scrollTo(0,0);
}

// 6. Render User Profile
function renderProfile(activeTab = 'details') {
  let tabContentHTML = '';
  
  if (activeTab === 'details') {
    tabContentHTML = `
      <h3 class="profile-section-title">Personal Details</h3>
      <form id="profile-details-form" onsubmit="saveProfileDetails(event)">
        <div class="form-group">
          <label class="form-label">Full Name</label>
          <input type="text" class="form-input" id="profile-name" value="Jane Doe" required>
        </div>
        <div class="form-group">
          <label class="form-label">Email Address</label>
          <input type="email" class="form-input" id="profile-email" value="jane@example.com" required>
        </div>
        <div class="form-group">
          <label class="form-label">Membership Tier</label>
          <div style="background-color:rgba(79,70,229,0.05); border:1px solid rgba(79,70,229,0.1); padding:12px 16px; border-radius:var(--radius-md); font-weight:600; color:var(--accent-color); display:flex; align-items:center; gap:8px;">
            <i data-lucide="award"></i> Electronic Elite Member (10% Rewards Active)
          </div>
        </div>
        <button type="submit" class="btn btn-primary" style="margin-top:10px;">Save Profile</button>
      </form>
    `;
  } else if (activeTab === 'orders') {
    let ordersListHTML = '';
    
    if (AppState.orders.length === 0) {
      ordersListHTML = `
        <div class="empty-cart-message animated-fade-in" style="padding: 40px 0;">
          <div class="empty-cart-icon">
            <i data-lucide="package" style="width:100%; height:100%;"></i>
          </div>
          <h3>No Orders Placed Yet</h3>
          <p>Your purchase histories will appear here.</p>
          <button class="btn btn-primary" onclick="navigate('#/shop')">Explore Products</button>
        </div>
      `;
    } else {
      AppState.orders.forEach(order => {
        let orderItemsHTML = '';
        order.items.forEach(item => {
          orderItemsHTML += `
            <div class="order-item-detail">
              <img src="${item.image}" alt="${item.name}" class="order-item-img">
              <div class="order-item-name">
                <div>${item.name}</div>
                <div style="font-size:0.8rem; color:var(--text-muted);">${item.color} / ${item.size} × ${item.quantity}</div>
              </div>
              <span style="font-weight:600;">₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
            </div>
          `;
        });

        ordersListHTML += `
          <div class="order-card animated-fade-in-up">
            <div class="order-card-header">
              <div class="order-meta">
                <div class="order-meta-item">
                  ORDER ID
                  <span>#${order.id}</span>
                </div>
                <div class="order-meta-item">
                  DATE PLACED
                  <span>${order.date}</span>
                </div>
                <div class="order-meta-item">
                  TOTAL VALUE
                  <span style="color:var(--accent-color); font-weight:700;">₹${order.totals.total.toLocaleString('en-IN')}</span>
                </div>
              </div>
              <span class="order-status status-${order.status.toLowerCase()}">${order.status}</span>
            </div>
            <div class="order-card-body">
              ${orderItemsHTML}
              <div style="border-top:1px solid var(--border-color); padding-top:14px; font-size:0.85rem; color:var(--text-secondary); display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
                <span>Shipment Address: <strong>${order.shipping.address}, ${order.shipping.city}</strong></span>
                <span>Payment Mode: <strong>Card Ending in ${order.payment.cardLast4}</strong></span>
              </div>
            </div>
          </div>
        `;
      });
    }

    tabContentHTML = `
      <h3 class="profile-section-title">Order History</h3>
      <div class="orders-list">
        ${ordersListHTML}
      </div>
    `;
  } else if (activeTab === 'addresses') {
    tabContentHTML = `
      <h3 class="profile-section-title">Saved Addresses</h3>
      <div style="border:1px dashed var(--border-color); border-radius:var(--radius-md); padding:24px; text-align:center; color:var(--text-secondary);">
        <i data-lucide="map-pin" style="width:36px; height:36px; margin: 0 auto 12px; color:var(--text-muted);"></i>
        <p style="font-weight:500; font-size:0.95rem; margin-bottom:14px;">1 Saved Address</p>
        <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); text-align:left; padding:16px; border-radius:var(--radius-sm); margin-bottom:20px; font-size:0.9rem; position:relative;">
          <strong>Jane Doe</strong><br>
          123 Smart Design Way<br>
          San Francisco, CA 94103<br>
          United States
        </div>
        <button class="btn btn-outline btn-sm" onclick="showToast('Address updates disabled in demo.', 'info')">Add New Address</button>
      </div>
    `;
  }

  const content = `
    <div class="container">
      <div class="profile-layout">
        <!-- Sidebar -->
        <aside class="profile-sidebar animated-fade-in">
          <button class="profile-tab-btn ${activeTab === 'details' ? 'active' : ''}" onclick="navigate('#/profile?tab=details')">
            <i data-lucide="user"></i> Personal Details
          </button>
          <button class="profile-tab-btn ${activeTab === 'orders' ? 'active' : ''}" onclick="navigate('#/profile?tab=orders')">
            <i data-lucide="shopping-bag"></i> Order History
          </button>
          <button class="profile-tab-btn ${activeTab === 'addresses' ? 'active' : ''}" onclick="navigate('#/profile?tab=addresses')">
            <i data-lucide="map-pin"></i> Saved Addresses
          </button>
        </aside>

        <!-- Main Panel -->
        <div class="profile-panel animated-fade-in-up">
          ${tabContentHTML}
        </div>
      </div>
    </div>
  `;

  document.getElementById('app-content').innerHTML = content;
  lucide.createIcons();
}

// 7. Render Wishlist Page
function renderWishlist() {
  let itemsHTML = '';
  
  if (AppState.wishlist.length === 0) {
    itemsHTML = `
      <div class="empty-cart-message animated-fade-in" style="grid-column: 1 / -1; padding: 80px 0;">
        <div class="empty-cart-icon">
          <i data-lucide="heart" style="width:100%; height:100%; color:var(--text-muted);"></i>
        </div>
        <h3>Your wishlist is empty</h3>
        <p>Save items you like to view them here later.</p>
        <button class="btn btn-primary" onclick="navigate('#/shop')">Explore Shop</button>
      </div>
    `;
  } else {
    AppState.wishlist.forEach(productId => {
      const product = products.find(p => p.id === productId);
      if (product) {
        const activePrice = product.discountPrice || product.price;
        const hasDiscount = !!product.discountPrice;
        
        itemsHTML += `
          <div class="product-card animated-fade-in-up">
            <div class="card-img-wrapper">
              <button class="card-wishlist-btn active" onclick="event.stopPropagation(); toggleWishlistFromCard('${product.id}')">
                <i data-lucide="heart" class="fill-current"></i>
              </button>
              <img src="${product.images[0]}" alt="${product.name}" class="card-img" onclick="navigate('#/product/${product.id}')" style="cursor:pointer;">
            </div>
            <div class="card-info">
              <span class="card-category">${product.category}</span>
              <h3 class="card-title" onclick="navigate('#/product/${product.id}')" style="cursor:pointer;">${product.name}</h3>
              <div class="card-footer" style="margin-top:auto; padding-top:16px;">
                <div class="card-price-group ${hasDiscount ? 'has-discount' : ''}">
                  ${hasDiscount ? `<span class="price-original">₹${product.price.toLocaleString('en-IN')}</span>` : ''}
                  <span class="price-active">₹${activePrice.toLocaleString('en-IN')}</span>
                </div>
                <button class="btn btn-primary btn-sm" onclick="AppState.addToCart('${product.id}', 1); AppState.toggleWishlist('${product.id}')">
                  Move to Cart
                </button>
              </div>
            </div>
          </div>
        `;
      }
    });
  }

  const content = `
    <div class="container" style="padding-top:40px; padding-bottom:80px;">
      <h2 class="section-title" style="margin-bottom:10px;">Your Wishlist</h2>
      <p class="section-subtitle" style="margin-bottom:40px;">Items you've bookmarked for later consideration.</p>
      
      <div class="products-grid">
        ${itemsHTML}
      </div>
    </div>
  `;

  document.getElementById('app-content').innerHTML = content;
  lucide.createIcons();
}
