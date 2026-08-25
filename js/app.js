// Apex Mobile Store - Main Application Script

// Product Data Store
const products = [
  {
    id: 'p1',
    name: 'iPhone 15 Pro Max 256GB Titanium',
    brand: 'Apple',
    category: 'apple',
    price: 29990000,
    oldPrice: 34990000,
    badge: 'HOT',
    badgeClass: 'badge-sale',
    rating: 5.0,
    reviews: 248,
    image: 'assets/images/iphone_15_pro.png',
    specs: ['Apple A17 Pro 3nm', 'RAM 8GB', '6.7 inch OLED 120Hz', '4422 mAh'],
    colors: ['Titanium Tự Nhiên', 'Titanium Đen', 'Titanium Trắng', 'Titanium Xanh'],
    storages: [
      { size: '256GB', price: 29990000 },
      { size: '512GB', price: 35990000 },
      { size: '1TB', price: 41990000 }
    ],
    details: {
      screen: '6.7" Super Retina XDR OLED, 120Hz ProMotion',
      chip: 'Apple A17 Pro 6 nhân GPU',
      camera: 'Chính 48 MP & Phụ 12 MP, 12 MP (5x Optical Zoom)',
      battery: '4,422 mAh, Sạc nhanh 20W, MagSafe 15W',
      os: 'iOS 17'
    }
  },
  {
    id: 'p2',
    name: 'Samsung Galaxy S24 Ultra 5G 256GB',
    brand: 'Samsung',
    category: 'samsung',
    price: 26490000,
    oldPrice: 31990000,
    badge: 'GIẢM 17%',
    badgeClass: 'badge-sale',
    rating: 4.9,
    reviews: 189,
    image: 'assets/images/samsung_ultra.png',
    specs: ['Snapdragon 8 Gen 3', 'RAM 12GB', '6.8 inch Quad HD+', '5000 mAh'],
    colors: ['Xám Titanium', 'Đen Titanium', 'Tím Titanium', 'Vàng Titanium'],
    storages: [
      { size: '256GB', price: 26490000 },
      { size: '512GB', price: 30990000 },
      { size: '1TB', price: 36990000 }
    ],
    details: {
      screen: '6.8" Dynamic AMOLED 2X, Quad HD+, 120Hz, Galaxy AI',
      chip: 'Snapdragon 8 Gen 3 for Galaxy',
      camera: '200 MP + 50 MP + 12 MP + 10 MP, Zoom 100x',
      battery: '5,000 mAh, Sạc nhanh 45W',
      os: 'Android 14 - One UI 6.1'
    }
  },
  {
    id: 'p3',
    name: 'ASUS ROG Phone 8 Pro Gaming Edition',
    brand: 'ASUS',
    category: 'gaming',
    price: 24990000,
    oldPrice: 28500000,
    badge: 'GAMING',
    badgeClass: 'badge-new',
    rating: 4.9,
    reviews: 95,
    image: 'assets/images/gaming_phone.png',
    specs: ['Snapdragon 8 Gen 3', 'RAM 16GB', '6.78 inch 165Hz', '5500 mAh'],
    colors: ['Phantom Black'],
    storages: [
      { size: '512GB', price: 24990000 },
      { size: '1TB (24GB RAM)', price: 32990000 }
    ],
    details: {
      screen: '6.78" Samsung E6 AMOLED, 165Hz, AniMe Vision LED',
      chip: 'Snapdragon 8 Gen 3, Tản nhiệt GameCool 8',
      camera: 'Gimbal Stabilizer 50 MP + 32 MP + 13 MP',
      battery: '5,500 mAh, Sạc HyperCharge 65W',
      os: 'Android 14 ROG UI'
    }
  },
  {
    id: 'p4',
    name: 'Apex Flagship Vision Pro Ultra Phone',
    brand: 'Apex',
    category: 'flagship',
    price: 22990000,
    oldPrice: 26990000,
    badge: 'EXCLUSIVE',
    badgeClass: 'badge-hot',
    rating: 4.95,
    reviews: 310,
    image: 'assets/images/hero_phone.png',
    specs: ['Bionic Titanium Chip', 'RAM 16GB', '6.8 inch 144Hz', '5200 mAh'],
    colors: ['Nebula Titanium', 'Cosmic Black', 'Aurora White'],
    storages: [
      { size: '256GB', price: 22990000 },
      { size: '512GB', price: 26990000 }
    ],
    details: {
      screen: '6.8" Curved Crystal OLED 144Hz HDR10+',
      chip: 'Titanium AI Master Chipset',
      camera: 'Sony LYT-900 1-inch Sensor 50MP 8K Video',
      battery: '5,200 mAh, Sạc siêu tốc 100W',
      os: 'ApexOS 2.0'
    }
  },
  {
    id: 'p5',
    name: 'Xiaomi 14 Ultra Ceramic Edition 5G',
    brand: 'Xiaomi',
    category: 'xiaomi',
    price: 21990000,
    oldPrice: 24990000,
    badge: 'LEICA CAMERA',
    badgeClass: 'badge-sale',
    rating: 4.8,
    reviews: 142,
    image: 'assets/images/hero_phone.png',
    specs: ['Snapdragon 8 Gen 3', 'RAM 16GB', 'Leica Quad Camera', '5000 mAh'],
    colors: ['Đen Trầm', 'Trắng Gốm'],
    storages: [
      { size: '512GB', price: 21990000 }
    ],
    details: {
      screen: '6.73" AMOLED WQHD+ 120Hz Dolby Vision',
      chip: 'Snapdragon 8 Gen 3',
      camera: 'Bộ 4 Camera Leica 50 MP Ống kính Vario-Summilux',
      battery: '5,000 mAh, Sạc 90W có dây, 80W không dây',
      os: 'Xiaomi HyperOS'
    }
  },
  {
    id: 'p6',
    name: 'iPhone 14 Pro Max 128GB VN/A',
    brand: 'Apple',
    category: 'apple',
    price: 22890000,
    oldPrice: 26990000,
    badge: 'BÁN CHẠY',
    badgeClass: 'badge-hot',
    rating: 4.9,
    reviews: 512,
    image: 'assets/images/iphone_15_pro.png',
    specs: ['Apple A16 Bionic', 'RAM 6GB', 'Dynamic Island', '4323 mAh'],
    colors: ['Tím Deep Purple', 'Vàng Gold', 'Đen Space Black', 'Trắng Silver'],
    storages: [
      { size: '128GB', price: 22890000 },
      { size: '256GB', price: 25490000 }
    ],
    details: {
      screen: '6.7" Super Retina XDR OLED, 120Hz ProMotion',
      chip: 'Apple A16 Bionic',
      camera: 'Chính 48 MP & Phụ 12 MP, 12 MP',
      battery: '4,323 mAh, Sạc nhanh 20W',
      os: 'iOS 16 (Upgradable to iOS 17)'
    }
  }
];

// App State
let cart = JSON.parse(localStorage.getItem('apex_cart')) || [];
let activeCategory = 'all';
let currentSort = 'default';
let activeDiscount = 0;
let selectedProductForModal = null;
let currentSelectedColor = '';
let currentSelectedStorage = null;

// Currency Formatter
function formatVND(amount) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

// DOM Loaded Initialization
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartUI();
  setupEventListeners();
  startFlashSaleTimer();
});

// Render Products Grid
function renderProducts() {
  const container = document.getElementById('products-grid');
  if (!container) return;

  const searchVal = document.getElementById('search-input')?.value.toLowerCase().trim() || '';

  // Filter products
  let filtered = products.filter(p => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchVal) || p.brand.toLowerCase().includes(searchVal);
    return matchCat && matchSearch;
  });

  // Sort products
  if (currentSort === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (currentSort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-muted);">
        <i class="ri-search-line" style="font-size: 3rem; margin-bottom: 12px;"></i>
        <h3>Không tìm thấy sản phẩm phù hợp</h3>
        <p>Vui lòng thử tìm kiếm với từ khóa khác hoặc bỏ lọc.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(product => `
    <div class="product-card">
      <div class="card-top">
        <span class="badge ${product.badgeClass}">${product.badge}</span>
        <button class="favorite-btn" onclick="toggleFavorite(this, '${product.id}')" title="Yêu thích">
          <i class="ri-heart-line"></i>
        </button>
      </div>
      
      <div class="product-img-wrap" onclick="openProductModal('${product.id}')" style="cursor: pointer;">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      
      <div>
        <div class="product-brand">${product.brand}</div>
        <h3 class="product-title" onclick="openProductModal('${product.id}')" style="cursor: pointer;">
          ${product.name}
        </h3>
        
        <div class="product-specs">
          ${product.specs.map(spec => `<span class="spec-chip">${spec}</span>`).join('')}
        </div>
        
        <div class="rating-row">
          <div><i class="ri-star-fill"></i> ${product.rating}</div>
          <span class="rating-count">(${product.reviews} đánh giá)</span>
        </div>
        
        <div class="price-row">
          <span class="current-price">${formatVND(product.price)}</span>
          <span class="old-price">${formatVND(product.oldPrice)}</span>
        </div>
      </div>
      
      <div class="card-actions">
        <button class="btn btn-primary" onclick="addToCart('${product.id}')" style="width: 100%;">
          <i class="ri-shopping-cart-2-line"></i> Thêm
        </button>
        <button class="btn btn-secondary btn-icon" onclick="openProductModal('${product.id}')" title="Xem nhanh">
          <i class="ri-eye-line"></i>
        </button>
      </div>
    </div>
  `).join('');
}

// Event Listeners
function setupEventListeners() {
  // Brand Tabs
  document.querySelectorAll('.brand-item').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.brand-item').forEach(b => b.classList.remove('active'));
      e.currentTarget.classList.add('active');
      activeCategory = e.currentTarget.dataset.category;
      renderProducts();
    });
  });

  // Search Input
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', () => renderProducts());
  }

  // Sort Dropdown
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      renderProducts();
    });
  }

  // Cart Drawer Triggers
  document.getElementById('open-cart-btn')?.addEventListener('click', openCartDrawer);
  document.getElementById('close-cart-btn')?.addEventListener('click', closeCartDrawer);
  document.getElementById('cart-drawer-overlay')?.addEventListener('click', closeCartDrawer);

  // Apply Coupon
  document.getElementById('apply-coupon-btn')?.addEventListener('click', applyCoupon);

  // Checkout Triggers
  document.getElementById('checkout-btn')?.addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Giỏ hàng của bạn đang trống!', 'warning');
      return;
    }
    closeCartDrawer();
    openCheckoutModal();
  });
}

// Cart Drawer Operations
function openCartDrawer() {
  document.getElementById('cart-drawer')?.classList.add('active');
  document.getElementById('cart-drawer-overlay')?.classList.add('active');
}

function closeCartDrawer() {
  document.getElementById('cart-drawer')?.classList.remove('active');
  document.getElementById('cart-drawer-overlay')?.classList.remove('active');
}

// Add to Cart
function addToCart(productId, customColor, customStorage) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const color = customColor || product.colors[0];
  const storage = customStorage || (product.storages ? product.storages[0].size : '');
  const price = customStorage ? customStorage.price : product.price;

  const cartItemId = `${productId}_${color}_${storage}`;
  const existing = cart.find(item => item.cartItemId === cartItemId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      cartItemId,
      id: product.id,
      name: product.name,
      color,
      storage,
      price,
      image: product.image,
      qty: 1
    });
  }

  saveCart();
  updateCartUI();
  showToast(`Đã thêm <b>${product.name}</b> vào giỏ hàng!`, 'success');
}

// Update Cart UI
function updateCartUI() {
  const countBadge = document.getElementById('cart-count');
  const cartBody = document.getElementById('cart-drawer-body');
  const subtotalEl = document.getElementById('cart-subtotal');
  const discountEl = document.getElementById('cart-discount');
  const totalEl = document.getElementById('cart-total');

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  if (countBadge) countBadge.textContent = totalItems;

  if (cart.length === 0) {
    if (cartBody) {
      cartBody.innerHTML = `
        <div class="cart-empty">
          <i class="ri-shopping-bag-line"></i>
          <p>Giỏ hàng của bạn chưa có sản phẩm nào.</p>
        </div>
      `;
    }
    if (subtotalEl) subtotalEl.textContent = '0đ';
    if (discountEl) discountEl.textContent = '0đ';
    if (totalEl) totalEl.textContent = '0đ';
    return;
  }

  if (cartBody) {
    cartBody.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-info">
          <div class="cart-item-title">${item.name}</div>
          <div style="font-size: 0.78rem; color: var(--text-muted); margin-bottom: 4px;">
            Màu: ${item.color} ${item.storage ? '| dung lượng: ' + item.storage : ''}
          </div>
          <div class="cart-item-price">${formatVND(item.price)}</div>
          
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="changeQty('${item.cartItemId}', -1)">-</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty('${item.cartItemId}', 1)">+</button>
          </div>
        </div>
        <i class="ri-delete-bin-line remove-cart-item" onclick="removeCartItem('${item.cartItemId}')"></i>
      </div>
    `).join('');
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const total = Math.max(0, subtotal - activeDiscount);

  if (subtotalEl) subtotalEl.textContent = formatVND(subtotal);
  if (discountEl) discountEl.textContent = formatVND(activeDiscount);
  if (totalEl) totalEl.textContent = formatVND(total);
}

function changeQty(cartItemId, delta) {
  const item = cart.find(i => i.cartItemId === cartItemId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.cartItemId !== cartItemId);
  }

  saveCart();
  updateCartUI();
}

function removeCartItem(cartItemId) {
  cart = cart.filter(i => i.cartItemId !== cartItemId);
  saveCart();
  updateCartUI();
  showToast('Đã xóa sản phẩm khỏi giỏ hàng.', 'info');
}

function saveCart() {
  localStorage.setItem('apex_cart', JSON.stringify(cart));
}

// Coupon Discount
function applyCoupon() {
  const couponInput = document.getElementById('coupon-input')?.value.trim().toUpperCase();
  if (!couponInput) return;

  if (couponInput === 'APEX100') {
    activeDiscount = 100000;
    showToast('Đã áp dụng mã APEX100: Giảm 100.000đ!', 'success');
  } else if (couponInput === 'APEXVIP') {
    activeDiscount = 500000;
    showToast('Đã áp dụng mã APEXVIP: Giảm 500.000đ!', 'success');
  } else {
    showToast('Mã giảm giá không hợp lệ!', 'warning');
  }
  updateCartUI();
}

// Product Detail Modal
function openProductModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  selectedProductForModal = product;
  currentSelectedColor = product.colors[0];
  currentSelectedStorage = product.storages ? product.storages[0] : null;

  const modalOverlay = document.getElementById('product-modal-overlay');
  const modalBody = document.getElementById('product-modal-body');

  modalBody.innerHTML = `
    <div class="product-detail-grid">
      <div class="detail-img-box">
        <img src="${product.image}" id="modal-detail-img" alt="${product.name}">
      </div>
      
      <div class="detail-info">
        <span class="badge ${product.badgeClass}">${product.badge}</span>
        <h2 style="margin-top: 10px;">${product.name}</h2>
        <div class="rating-row" style="margin: 10px 0;">
          <i class="ri-star-fill"></i> ${product.rating} (${product.reviews} đánh giá) | <span style="color: var(--accent-emerald);">Còn hàng</span>
        </div>
        
        <div class="detail-price-box">
          <span class="current-price" id="modal-current-price">${formatVND(currentSelectedStorage ? currentSelectedStorage.price : product.price)}</span>
          <span class="old-price">${formatVND(product.oldPrice)}</span>
        </div>
        
        <!-- Color Selection -->
        <div style="margin-bottom: 16px;">
          <div class="opt-title">Màu sắc:</div>
          <div class="opt-chips">
            ${product.colors.map((col, idx) => `
              <div class="opt-chip ${idx === 0 ? 'active' : ''}" onclick="selectModalColor(this, '${col}')">
                ${col}
              </div>
            `).join('')}
          </div>
        </div>
        
        <!-- Storage Selection -->
        ${product.storages ? `
          <div style="margin-bottom: 16px;">
            <div class="opt-title">Dung lượng bộ nhớ:</div>
            <div class="opt-chips">
              ${product.storages.map((st, idx) => `
                <div class="opt-chip ${idx === 0 ? 'active' : ''}" onclick="selectModalStorage(this, '${st.size}', ${st.price})">
                  ${st.size}
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
        
        <!-- Action Buttons -->
        <div style="display: flex; gap: 12px; margin: 24px 0 16px;">
          <button class="btn btn-primary" onclick="confirmAddToCartFromModal()" style="flex: 1;">
            <i class="ri-shopping-cart-2-line"></i> Thêm Vào Giỏ Hàng
          </button>
          <button class="btn btn-secondary" onclick="buyNowFromModal()" style="flex: 1; background: linear-gradient(135deg, #10b981, #059669); color: white; border: none;">
            <i class="ri-flash-line"></i> Mua Ngay
          </button>
        </div>
        
        <!-- Specifications Table -->
        <div class="opt-title">Thông số kỹ thuật:</div>
        <table class="specs-table">
          <tr><td>Màn hình</td><td>${product.details.screen}</td></tr>
          <tr><td>Vi xử lý</td><td>${product.details.chip}</td></tr>
          <tr><td>Camera</td><td>${product.details.camera}</td></tr>
          <tr><td>Pin & Sạc</td><td>${product.details.battery}</td></tr>
          <tr><td>Hệ điều hành</td><td>${product.details.os}</td></tr>
        </table>
      </div>
    </div>
  `;

  modalOverlay.classList.add('active');
}

function closeProductModal() {
  document.getElementById('product-modal-overlay')?.classList.remove('active');
}

function selectModalColor(el, color) {
  document.querySelectorAll('#product-modal-body .opt-chip').forEach(c => {
    if (selectedProductForModal.colors.includes(c.textContent.trim())) {
      c.classList.remove('active');
    }
  });
  el.classList.add('active');
  currentSelectedColor = color;
}

function selectModalStorage(el, size, price) {
  document.querySelectorAll('#product-modal-body .opt-chip').forEach(c => {
    if (selectedProductForModal.storages.some(s => s.size === c.textContent.trim())) {
      c.classList.remove('active');
    }
  });
  el.classList.add('active');
  currentSelectedStorage = { size, price };
  const priceEl = document.getElementById('modal-current-price');
  if (priceEl) priceEl.textContent = formatVND(price);
}

function confirmAddToCartFromModal() {
  if (!selectedProductForModal) return;
  addToCart(selectedProductForModal.id, currentSelectedColor, currentSelectedStorage);
  closeProductModal();
}

function buyNowFromModal() {
  confirmAddToCartFromModal();
  openCartDrawer();
}

// Checkout Modal
function openCheckoutModal() {
  const checkoutOverlay = document.getElementById('checkout-modal-overlay');
  const checkoutBody = document.getElementById('checkout-modal-body');

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const total = Math.max(0, subtotal - activeDiscount);

  checkoutBody.innerHTML = `
    <div class="checkout-form">
      <h2 style="margin-bottom: 8px;"><i class="ri-shield-check-line" style="color: var(--accent-emerald);"></i> Xác Nhận Đơn Hàng</h2>
      <p style="color: var(--text-muted); margin-bottom: 20px; font-size: 0.9rem;">Vui lòng điền thông tin để Apex Mobile giao siêu phẩm đến tận tay bạn.</p>
      
      <form id="order-form" onsubmit="submitOrder(event)">
        <div class="form-grid">
          <div class="form-group">
            <label>Họ và Tên (*)</label>
            <input type="text" class="form-control" required placeholder="Nguyễn Văn A">
          </div>
          <div class="form-group">
            <label>Số Điện Thoại (*)</label>
            <input type="tel" class="form-control" required placeholder="0901 234 567">
          </div>
          <div class="form-group full">
            <label>Địa Chỉ Giao Hàng (*)</label>
            <input type="text" class="form-control" required placeholder="Số nhà, Tên đường, Phường/Xã, Quận/Huyện, TP.HCM">
          </div>
          <div class="form-group full">
            <label>Ghi Chú Đơn Hàng</label>
            <input type="text" class="form-control" placeholder="Ví dụ: Giao giờ hành chính, gọi trước 15 phút">
          </div>
        </div>
        
        <div class="opt-title" style="margin-bottom: 12px;">Phương Thức Thanh Toán:</div>
        <div class="payment-methods">
          <div class="payment-card active" onclick="selectPayment(this)">
            <i class="ri-money-dollar-box-line"></i>
            <div>COD (Tiền mặt)</div>
          </div>
          <div class="payment-card" onclick="selectPayment(this)">
            <i class="ri-qr-code-line"></i>
            <div>Chuyển khoản QR</div>
          </div>
          <div class="payment-card" onclick="selectPayment(this)">
            <i class="ri-bank-card-line"></i>
            <div>Trả Góp 0%</div>
          </div>
        </div>
        
        <div style="background: rgba(255,255,255,0.04); border: 1px solid var(--border-color); padding: 16px; border-radius: var(--radius-md); margin-bottom: 24px;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 0.9rem; color: var(--text-muted);">
            <span>Tổng tiền hàng (${cart.reduce((a,b)=>a+b.qty, 0)} sản phẩm):</span>
            <span>${formatVND(subtotal)}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 0.9rem; color: var(--accent-emerald);">
            <span>Miễn phí vận chuyển:</span>
            <span>0đ</span>
          </div>
          ${activeDiscount > 0 ? `
            <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 0.9rem; color: var(--accent-pink);">
              <span>Voucher giảm giá:</span>
              <span>-${formatVND(activeDiscount)}</span>
            </div>
          ` : ''}
          <div style="display: flex; justify-content: space-between; font-size: 1.25rem; font-weight: 800; border-top: 1px solid var(--border-color); padding-top: 10px; margin-top: 10px;">
            <span>Tổng Thanh Toán:</span>
            <span style="color: #38bdf8;">${formatVND(total)}</span>
          </div>
        </div>
        
        <button type="submit" class="btn btn-primary" style="width: 100%; padding: 14px; font-size: 1.05rem;">
          <i class="ri-check-double-line"></i> ĐẶT HÀNG NGAY
        </button>
      </form>
    </div>
  `;

  checkoutOverlay.classList.add('active');
}

function closeCheckoutModal() {
  document.getElementById('checkout-modal-overlay')?.classList.remove('active');
}

function selectPayment(el) {
  document.querySelectorAll('.payment-card').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
}

function submitOrder(e) {
  e.preventDefault();
  closeCheckoutModal();
  cart = [];
  activeDiscount = 0;
  saveCart();
  updateCartUI();

  showToast('🎉 Đặt hàng thành công! Nhân viên Apex Mobile sẽ gọi điện xác nhận trong 5 phút.', 'success');
}

// Flash Sale Countdown Timer
function startFlashSaleTimer() {
  let duration = 5 * 3600 + 42 * 60 + 15; // 5 hours 42 mins 15s
  const timerHours = document.getElementById('timer-h');
  const timerMins = document.getElementById('timer-m');
  const timerSecs = document.getElementById('timer-s');

  if (!timerHours || !timerMins || !timerSecs) return;

  setInterval(() => {
    if (duration <= 0) duration = 24 * 3600;
    duration--;

    const h = Math.floor(duration / 3600);
    const m = Math.floor((duration % 3600) / 60);
    const s = duration % 60;

    timerHours.textContent = h.toString().padStart(2, '0');
    timerMins.textContent = m.toString().padStart(2, '0');
    timerSecs.textContent = s.toString().padStart(2, '0');
  }, 1000);
}

// Favorite Toggle
function toggleFavorite(btn, productId) {
  btn.classList.toggle('active');
  const icon = btn.querySelector('i');
  if (btn.classList.contains('active')) {
    icon.className = 'ri-heart-fill';
    showToast('Đã thêm sản phẩm vào danh sách yêu thích', 'info');
  } else {
    icon.className = 'ri-heart-line';
  }
}

// Toast System
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';

  let iconClass = 'ri-information-line';
  if (type === 'success') iconClass = 'ri-checkbox-circle-line';
  if (type === 'warning') iconClass = 'ri-error-warning-line';

  toast.innerHTML = `
    <i class="${iconClass} toast-icon"></i>
    <div>${message}</div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
