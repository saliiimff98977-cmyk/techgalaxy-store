// ✅ js/checkout.js
// ربط السلة بصفحة الدفع

document.addEventListener("DOMContentLoaded", () => {
  const summaryContainer = document.getElementById("order-summary");
  const totalEl = document.getElementById("order-total");

  if (!summaryContainer || !totalEl) return;

  // نحصل على محتوى السلة من localStorage
  const cart = JSON.parse(localStorage.getItem("techgalaxy_cart_v1")) || [];

  if (cart.length === 0) {
    summaryContainer.innerHTML = `<p style="text-align:center; opacity:0.7;">🛒 لا توجد منتجات في السلة.</p>`;
    totalEl.textContent = "0 ر.ع";
    return;
  }

  // نبني عناصر ملخص الطلب ديناميكياً
  let total = 0;
  summaryContainer.innerHTML = "";

  cart.forEach(item => {
    const itemRow = document.createElement("div");
    itemRow.classList.add("summary-item");
    itemRow.innerHTML = `
      <span>${item.title} × ${item.qty}</span>
      <span>${(item.price * item.qty).toFixed(2)} ر.ع</span>
    `;
    summaryContainer.appendChild(itemRow);
    total += item.price * item.qty;
  });

  totalEl.textContent = `${total.toFixed(2)} ر.ع`;
});
