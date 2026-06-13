// State Management for Aura Cart, Wishlist, and Profile Orders

const AppState = {
  cart: JSON.parse(localStorage.getItem('aura_cart')) || [],
  wishlist: JSON.parse(localStorage.getItem('aura_wishlist')) || [],
  orders: JSON.parse(localStorage.getItem('aura_orders')) || [],
  appliedPromo: JSON.parse(localStorage.getItem('aura_promo')) || null,
  
  // Promo codes configuration
  promos: {
    'WELCOME10': { type: 'percent', value: 10 },
    'SUMMER20': { type: 'percent', value: 20 },
    'FREESHIP': { type: 'shipping', value: 0 }
  },

  // Save states to local storage
  save() {
    localStorage.setItem('aura_cart', JSON.stringify(this.cart));
    localStorage.setItem('aura_wishlist', JSON.stringify(this.wishlist));
    localStorage.setItem('aura_orders', JSON.stringify(this.orders));
    localStorage.setItem('aura_promo', JSON.stringify(this.appliedPromo));
  },

  // Cart operations
  addToCart(productId, quantity = 1, color = 'Default', size = 'Standard') {
    const product = products.find(p => p.id === productId);
    if (!product) return false;

    // Check stock
    const existingIndex = this.cart.findIndex(
      item => item.productId === productId && item.color === color && item.size === size
    );

    let totalQtyRequested = quantity;
    if (existingIndex > -1) {
      totalQtyRequested += this.cart[existingIndex].quantity;
    }

    if (totalQtyRequested > product.stock) {
      showToast(`Only ${product.stock} units of ${product.name} are available.`, 'error');
      return false;
    }

    if (existingIndex > -1) {
      this.cart[existingIndex].quantity = totalQtyRequested;
    } else {
      this.cart.push({ productId, quantity, color, size });
    }

    this.save();
    showToast(`Added ${product.name} to your cart!`, 'success');
    
    // Dispatch custom event to update UI
    window.dispatchEvent(new CustomEvent('cartUpdated'));
    return true;
  },

  removeFromCart(productId, color = 'Default', size = 'Standard') {
    this.cart = this.cart.filter(
      item => !(item.productId === productId && item.color === color && item.size === size)
    );
    this.save();
    window.dispatchEvent(new CustomEvent('cartUpdated'));
    showToast('Item removed from cart.', 'info');
  },

  updateCartQuantity(productId, color = 'Default', size = 'Standard', qty) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const index = this.cart.findIndex(
      item => item.productId === productId && item.color === color && item.size === size
    );

    if (index > -1) {
      if (qty <= 0) {
        this.removeFromCart(productId, color, size);
        return;
      }

      if (qty > product.stock) {
        showToast(`Only ${product.stock} units of ${product.name} are in stock.`, 'warning');
        this.cart[index].quantity = product.stock;
      } else {
        this.cart[index].quantity = qty;
      }
      this.save();
      window.dispatchEvent(new CustomEvent('cartUpdated'));
    }
  },

  clearCart() {
    this.cart = [];
    this.appliedPromo = null;
    this.save();
    window.dispatchEvent(new CustomEvent('cartUpdated'));
  },

  // Cart total calculations
  getCartTotals() {
    let subtotal = 0;
    let itemsCount = 0;

    this.cart.forEach(item => {
      const product = products.find(p => p.id === item.productId);
      if (product) {
        const activePrice = product.discountPrice || product.price;
        subtotal += activePrice * item.quantity;
        itemsCount += item.quantity;
      }
    });

    let discount = 0;
    let shipping = subtotal > 15000 || subtotal === 0 ? 0 : 999.00;

    if (this.appliedPromo) {
      if (this.appliedPromo.type === 'percent') {
        discount = subtotal * (this.appliedPromo.value / 100);
      } else if (this.appliedPromo.type === 'shipping') {
        shipping = 0;
      }
    }

    const total = subtotal - discount + shipping;

    return {
      subtotal,
      discount,
      shipping,
      total: Math.max(0, total),
      itemsCount
    };
  },

  // Promo code operations
  applyPromoCode(code) {
    const cleanCode = code.toUpperCase().trim();
    if (this.promos[cleanCode]) {
      this.appliedPromo = {
        code: cleanCode,
        ...this.promos[cleanCode]
      };
      this.save();
      window.dispatchEvent(new CustomEvent('cartUpdated'));
      showToast(`Promo code "${cleanCode}" applied successfully!`, 'success');
      return true;
    } else {
      showToast('Invalid promo code.', 'error');
      return false;
    }
  },

  removePromoCode() {
    this.appliedPromo = null;
    this.save();
    window.dispatchEvent(new CustomEvent('cartUpdated'));
    showToast('Promo code removed.', 'info');
  },

  // Wishlist operations
  toggleWishlist(productId) {
    const index = this.wishlist.indexOf(productId);
    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (index > -1) {
      this.wishlist.splice(index, 1);
      showToast(`Removed ${product.name} from wishlist.`, 'info');
    } else {
      this.wishlist.push(productId);
      showToast(`Added ${product.name} to wishlist!`, 'success');
    }

    this.save();
    window.dispatchEvent(new CustomEvent('wishlistUpdated'));
    return index === -1; // returns true if added, false if removed
  },

  isInWishlist(productId) {
    return this.wishlist.includes(productId);
  },

  // Order placement operations
  placeOrder(shippingDetails, paymentDetails) {
    const totals = this.getCartTotals();
    if (this.cart.length === 0) return null;

    const orderId = `ELEC-${Math.floor(100000 + Math.random() * 900000)}`;
    const orderItems = this.cart.map(item => {
      const product = products.find(p => p.id === item.productId);
      return {
        productId: item.productId,
        name: product ? product.name : 'Unknown Product',
        price: product ? (product.discountPrice || product.price) : 0,
        image: product ? product.images[0] : '',
        quantity: item.quantity,
        color: item.color,
        size: item.size
      };
    });

    const newOrder = {
      id: orderId,
      date: new Date().toISOString().split('T')[0],
      items: orderItems,
      totals: {
        subtotal: totals.subtotal,
        discount: totals.discount,
        shipping: totals.shipping,
        total: totals.total,
        promoCode: this.appliedPromo ? this.appliedPromo.code : null
      },
      shipping: shippingDetails,
      payment: {
        method: paymentDetails.method,
        cardLast4: paymentDetails.cardNumber ? paymentDetails.cardNumber.slice(-4) : '••••'
      },
      status: 'Processing'
    };

    // Deduct stock
    this.cart.forEach(item => {
      const product = products.find(p => p.id === item.productId);
      if (product) {
        product.stock = Math.max(0, product.stock - item.quantity);
      }
    });

    this.orders.unshift(newOrder); // Add to beginning
    this.clearCart();
    this.save();
    
    showToast(`Order ${orderId} placed successfully!`, 'success');
    return newOrder;
  }
};
