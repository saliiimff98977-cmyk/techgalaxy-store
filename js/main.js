// 🪐 TechGalaxy - main.js
// كود الوظائف العامة للموقع

document.addEventListener("DOMContentLoaded", () => {
  console.log("🚀 TechGalaxy Loaded Successfully");

  // 🌙 التبديل بين الوضع الليلي والفاتح
  const toggleTheme = document.getElementById("theme-toggle");
  if (toggleTheme) {
    toggleTheme.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");
      toggleTheme.textContent = document.body.classList.contains("light-mode")
        ? "🌞"
        : "🌙";
    });
  }

  // 🧭 تمرير ناعم بين الأقسام في نفس الصفحة
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", e => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });

  // 📱 فتح وإغلاق قائمة الجوال
  const menuBtn = document.querySelector(".menu-btn");
  const navMenu = document.querySelector(".navbar nav");
  if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      menuBtn.classList.toggle("open");
    });
  }

  // 💫 إظهار العناصر عند التمرير (Scroll Animation)
  const fadeElements = document.querySelectorAll(".fade-up");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.2 });
  fadeElements.forEach(el => observer.observe(el));

  // 🛒 تحديث رقم السلة في كل الصفحات
  const cartCount = document.querySelector(".cart-count");
  if (cartCount) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartCount.textContent = cart.length;
  }

  // ⚡ تأثير نبضة نيون عند الضغط على أي زر
  document.querySelectorAll("button, .btn-primary").forEach(btn => {
    btn.addEventListener("click", e => {
      const ripple = document.createElement("span");
      ripple.classList.add("ripple");
      btn.appendChild(ripple);

      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      setTimeout(() => ripple.remove(), 500);
    });
  });
});

// ⚙️ شاشة تحميل قبل ظهور الموقع
window.addEventListener("load", () => {
  const loader = document.querySelector(".preloader");
  if (loader) {
    loader.classList.add("fade-out");
    setTimeout(() => loader.remove(), 800);
  }
});