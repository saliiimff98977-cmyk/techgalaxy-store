document.addEventListener('DOMContentLoaded', () => {
  const summary = document.getElementById('order-summary');
  const total = document.getElementById('order-total');
  const cart = getCart();

  if (!cart.length) {
    const message = document.createElement('p');
    message.textContent = '🛒 لا توجد منتجات في السلة.';
    summary.append(message);
  }

  for (const item of cart) {
    const row = document.createElement('div');
    row.className = 'summary-item';
    const title = document.createElement('span');
    title.textContent = `${item.title} × ${item.qty}`;
    const price = document.createElement('span');
    price.textContent = formatMoney(item.price * item.qty);
    row.append(title, price);
    summary.append(row);
  }

  total.textContent = formatMoney(getCartTotal());
});
