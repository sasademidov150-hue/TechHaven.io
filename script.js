const products = [...document.querySelectorAll('.product-card')];
const cart = [];
const cartDrawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('drawerOverlay');
const toast = document.getElementById('toast');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2200);
}
function updateCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => el.textContent = count);
  const items = document.getElementById('cartItems');
  if (!cart.length) {
    items.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
  } else {
    items.innerHTML = cart.map((item, index) => `
      <div class="cart-item">
        <div><strong>${item.name}</strong><small>Qty: ${item.qty} · $${(item.price * item.qty).toFixed(2)}</small></div>
        <button data-remove="${index}" aria-label="Remove ${item.name}">Remove</button>
      </div>`).join('');
  }
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById('cartTotal').textContent = '$' + total.toFixed(2);
}
function addToCart(name, price) {
  const found = cart.find(item => item.name === name);
  if (found) found.qty++;
  else cart.push({name, price: Number(price), qty: 1});
  updateCart();
  showToast(`${name} added to cart`);
}
document.querySelectorAll('.add-btn,.quick-add').forEach(btn => {
  btn.addEventListener('click', () => addToCart(btn.dataset.name, btn.dataset.price));
});
function openCart() {
  cartDrawer.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', 'false');
  overlay.classList.add('show');
}
function closeCart() {
  cartDrawer.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true');
  overlay.classList.remove('show');
}
document.querySelector('.cart-open').addEventListener('click', openCart);
document.querySelector('.cart-close').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);
document.getElementById('cartItems').addEventListener('click', e => {
  const index = e.target.dataset.remove;
  if (index !== undefined) { cart.splice(Number(index), 1); updateCart(); }
});
document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (!cart.length) return showToast('Your cart is empty');
  showToast('Demo checkout — your cart is ready!');
});
document.querySelector('.menu-toggle').addEventListener('click', e => {
  const nav = document.querySelector('.main-nav');
  const opened = nav.classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded', String(opened));
});
document.querySelectorAll('.main-nav a').forEach(a => a.addEventListener('click', () => {
  document.querySelector('.main-nav').classList.remove('open');
  document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
}));
document.querySelector('.search-toggle').addEventListener('click', () => {
  const panel = document.querySelector('.search-panel');
  panel.hidden = !panel.hidden;
  if (!panel.hidden) document.getElementById('searchInput').focus();
});
function filterProducts(category = 'all', query = '') {
  let visible = 0;
  products.forEach(card => {
    const matchesCategory = category === 'all' || card.dataset.category === category;
    const matchesQuery = card.dataset.name.toLowerCase().includes(query.toLowerCase());
    card.hidden = !(matchesCategory && matchesQuery);
    if (!card.hidden) visible++;
  });
  document.getElementById('noResults').hidden = visible !== 0;
}
document.querySelectorAll('.category').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.category').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    const chosen = button.dataset.category;
    // The first category tile is the headphones shortcut; all products remain available via View all.
    filterProducts(chosen === 'all' ? 'headphones' : chosen);
    if (chosen === 'all') showToast('Showing headphones');
  });
});
document.getElementById('viewAll').addEventListener('click', e => {
  e.preventDefault();
  document.querySelectorAll('.category').forEach(b => b.classList.remove('active'));
  filterProducts('all');
});
document.getElementById('searchInput').addEventListener('input', e => {
  document.querySelectorAll('.category').forEach(b => b.classList.remove('active'));
  filterProducts('all', e.target.value);
});
document.getElementById('newsletterForm').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('newsletterMessage').textContent = 'Thanks for subscribing!';
  e.currentTarget.reset();
});
let remaining = 2 * 86400 + 14 * 3600 + 36 * 60 + 48;
function tick() {
  const d = Math.floor(remaining / 86400);
  const h = Math.floor((remaining % 86400) / 3600);
  const m = Math.floor((remaining % 3600) / 60);
  const s = remaining % 60;
  document.getElementById('days').textContent = String(d).padStart(2, '0');
  document.getElementById('hours').textContent = String(h).padStart(2, '0');
  document.getElementById('minutes').textContent = String(m).padStart(2, '0');
  document.getElementById('seconds').textContent = String(s).padStart(2, '0');
  if (remaining > 0) remaining--;
}
tick();
setInterval(tick, 1000);
updateCart();