const productGrid = document.getElementById('product-grid');
const statusMsg = document.getElementById('status-msg');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-btn');

const cartToggle = document.getElementById('cart-toggle');
const closeCartBtn = document.getElementById('close-cart');
const cartDrawer = document.getElementById('cart-drawer');
const overlay = document.getElementById('overlay');
const cartItemsEl = document.getElementById('cart-items');
const cartBadge = document.getElementById('cart-badge');

const subtotalEl = document.getElementById('subtotal');
const taxEl = document.getElementById('tax');
const shippingEl = document.getElementById('shipping');
const totalEl = document.getElementById('total');
const checkoutBtn = document.getElementById('checkout-btn');

const checkoutModal = document.getElementById('checkout-modal');
const orderSummaryText = document.getElementById('order-summary-text');
const closeModalBtn = document.getElementById('close-modal');

let products = [];
let activeCategory = 'all';
let cart = JSON.parse(localStorage.getItem('datheon_cart')) || [];

function saveCart() {
  localStorage.setItem('datheon_cart', JSON.stringify(cart));
}

async function fetchProducts() {
  try {
    const res = await fetch('https://fakestoreapi.com/products');
    if (!res.ok) throw new Error('Failed to load products.');
    products = await res.json();
    statusMsg.classList.add('hidden');
    renderProducts();
  } catch (err) {
    statusMsg.textContent = err.message;
  }
}

function renderProducts() {
  const query = searchInput.value.toLowerCase().trim();
  const filtered = products.filter((p) => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(query);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = '';
    statusMsg.textContent = 'No products match your search.';
    statusMsg.classList.remove('hidden');
    return;
  }
  statusMsg.classList.add('hidden');

  productGrid.innerHTML = filtered
    .map(
      (p) => `
      <article class="product-card">
        <div class="product-img-wrap">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
        </div>
        <span class="cat-badge">${p.category}</span>
        <h3 class="product-title">${p.title}</h3>
        <div class="product-meta">
          <span class="price">$${p.price.toFixed(2)}</span>
          <span class="rating">★ ${p.rating.rate} (${p.rating.count})</span>
        </div>
        <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
      </article>
    `
    )
    .join('');
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      qty: 1,
    });
  }
  saveCart();
  renderCart();
  openDrawer();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  renderCart();
}

function updateQuantity(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  saveCart();
  renderCart();
}

function calculateTotal() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = subtotal * 0.1;
  const shipping = subtotal === 0 ? 0 : subtotal >= 100 ? 0 : 8;
  const total = subtotal + tax + shipping;
  return { subtotal, tax, shipping, total };
}

function renderCart() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  cartBadge.textContent = totalCount;
  checkoutBtn.disabled = cart.length === 0;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p style="text-align:center;color:#94a3b8;margin-top:24px;">Your cart is empty.</p>';
  } else {
    cartItemsEl.innerHTML = cart
      .map(
        (item) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.title}" />
          <div class="cart-item-info">
            <div class="cart-item-title">${item.title}</div>
            <div style="color:#4ade80;font-weight:700;font-size:0.9rem;">$${(item.price * item.qty).toFixed(2)}</div>
            <div class="qty-controls">
              <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
              <span>${item.qty}</span>
              <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
              <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
          </div>
        </div>
      `
      )
      .join('');
  }

  const { subtotal, tax, shipping, total } = calculateTotal();
  subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  taxEl.textContent = `$${tax.toFixed(2)}`;
  shippingEl.textContent = shipping === 0 && subtotal >= 100 ? 'FREE' : `$${shipping.toFixed(2)}`;
  totalEl.textContent = `$${total.toFixed(2)}`;
}

function openDrawer() {
  cartDrawer.classList.add('open');
  overlay.classList.remove('hidden');
}

function closeDrawer() {
  cartDrawer.classList.remove('open');
  overlay.classList.add('hidden');
}

cartToggle.addEventListener('click', openDrawer);
closeCartBtn.addEventListener('click', closeDrawer);
overlay.addEventListener('click', () => {
  closeDrawer();
  checkoutModal.classList.add('hidden');
});

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.category;
    renderProducts();
  });
});

searchInput.addEventListener('input', renderProducts);

checkoutBtn.addEventListener('click', () => {
  const { total } = calculateTotal();
  orderSummaryText.textContent = `Order confirmed for $${total.toFixed(2)}! Thank you for shopping with ShopHub.`;
  closeDrawer();
  overlay.classList.remove('hidden');
  checkoutModal.classList.remove('hidden');
  cart = [];
  saveCart();
  renderCart();
});

closeModalBtn.addEventListener('click', () => {
  checkoutModal.classList.add('hidden');
  overlay.classList.add('hidden');
});

fetchProducts();
renderCart();