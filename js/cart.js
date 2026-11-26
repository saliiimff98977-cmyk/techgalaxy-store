// js/cart.js
/* واجهة بسيطة لإدارة السلة عبر localStorage
   وظائف: addToCart(product, qty), removeFromCart(id), getCart(), clearCart()
*/

const CART_KEY = 'techgalaxy_cart_v1';

function getCart() {
  try {
    const items = JSON.parse(localStorage.getItem(CART_KEY));
    if (!Array.isArray(items)) return [];
    return items.filter(item => item && typeof item.id === 'string' && typeof item.title === 'string'
      && Number.isFinite(item.price) && item.price >= 0
      && Number.isSafeInteger(item.qty) && item.qty > 0);
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

/* product = { id, title, price, img, desc }  */
function addToCart(product, qty = 1) {
  if (!product || !product.id) return;
  const cart = getCart();
  const existing = cart.find(i => i.id === product.id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: product.id, title: product.title, price: product.price, img: product.img, qty: qty });
  }
  saveCart(cart);
  // حدث عدد السلة في الواجهة (لو عندك عنصر لعرض العدد)
  updateCartCount();
}

function removeFromCart(id) {
  let cart = getCart();
  cart = cart.filter(i => i.id !== id);
  saveCart(cart);
  updateCartCount();
}

function updateQuantity(id, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty = Math.max(1, qty);
    saveCart(cart);
    updateCartCount();
  }
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartCount();
}

function getCartTotal() {
  const cart = getCart();
  return cart.reduce((total, item) => total + Math.round(item.price * 1000) * item.qty, 0) / 1000;
}

function formatMoney(amount) {
  return `${amount.toFixed(3)} ر.ع`;
}

/* تحديث عداد السلة في الشريط العلوي إن وُجد عنصر #cartCount */
function updateCartCount() {
  const el = document.getElementById('cartCount');
  if (!el) return;
  const cart = getCart();
  const count = cart.reduce((s,i)=> s + i.qty, 0);
  el.textContent = count;
}

/* تنفيذ عند تحميل الصفحة */
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
});
