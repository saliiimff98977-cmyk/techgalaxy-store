// effects.js — مؤثرات تفاعلية ذكية لمتجر TechGalaxy 🌌

// ============================
// ✨ 1. توهج الأزرار والعناوين
// ============================
document.querySelectorAll('button, .btn, h1, h2, h3').forEach(el => {
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--x', `${x}px`);
    el.style.setProperty('--y', `${y}px`);
  });
});

// CSS المطلوب لهذا التأثير (ضمن style.css):
/*
button, .btn, h1, h2, h3 {
  position: relative;
  overflow: hidden;
}
button::before, .btn::before, h1::before, h2::before, h3::before {
  content: "";
  position: absolute;
  top: var(--y);
  left: var(--x);
  transform: translate(-50%, -50%);
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
  transition: width 0.3s ease, height 0.3s ease;
}
button:hover::before, .btn:hover::before, h1:hover::before, h2:hover::before, h3:hover::before {
  width: 250px;
  height: 250px;
}
*/


// ============================
// 🌌 2. خلفية نجوم متحركة
// ============================
const canvas = document.createElement('canvas');
document.body.appendChild(canvas);
const ctx = canvas.getContext('2d');
canvas.classList.add('stars-bg');

let stars = [];
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  stars = Array.from({ length: 80 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 1.5,
    speed: Math.random() * 0.5 + 0.2
  }));
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'white';
  stars.forEach(s => {
    ctx.globalAlpha = 0.8;
    ctx.fillRect(s.x, s.y, s.size, s.size);
    s.y += s.speed;
    if (s.y > canvas.height) s.y = 0;
  });
  requestAnimationFrame(animateStars);
}
animateStars();

canvas.style.position = 'fixed';
canvas.style.top = 0;
canvas.style.left = 0;
canvas.style.zIndex = -1;
canvas.style.opacity = 0.2;


// ============================
// 🎞️ 3. ظهور تدريجي عند التمرير
// ============================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// CSS المطلوب:
 /*
.fade-in {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 1s ease, transform 1s ease;
}
.fade-in.visible {
  opacity: 1;
  transform: translateY(0);
}
 */


// ============================
// 🖱️ 4. تأثير الضوء مع حركة الماوس
// ============================
document.addEventListener('mousemove', (e) => {
  const light = document.querySelector('.mouse-light');
  if (light) {
    light.style.left = `${e.clientX}px`;
    light.style.top = `${e.clientY}px`;
  }
});

// إضافة طبقة الضوء (مرّة وحدة)
const lightDiv = document.createElement('div');
lightDiv.className = 'mouse-light';
document.body.appendChild(lightDiv);

// CSS المطلوب:
 /*
.mouse-light {
  position: fixed;
  width: 250px;
  height: 250px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%);
  pointer-events: none;
  transform: translate(-50%, -50%);
  z-index: 2;
  transition: transform 0.05s linear;
}
 */


// ============================
// 💥 5. نبض عند إضافة للسلة
// ============================
function pulseCartIcon() {
  const icon = document.querySelector('.cart-icon');
  if (icon) {
    icon.classList.add('pulse');
    setTimeout(() => icon.classList.remove('pulse'), 600);
  }
}

// CSS المطلوب:
 /*
.pulse {
  animation: pulseAnim 0.6s ease;
}
@keyframes pulseAnim {
  0% { transform: scale(1); }
  50% { transform: scale(1.3); }
  100% { transform: scale(1); }
}
 */


// ============================
// ⚙️ 6. تحسين الأداء
// ============================
let motionEnabled = true;
window.addEventListener('scroll', () => {
  if (window.scrollY > 3000 && motionEnabled) {
    canvas.style.display = 'none';
    motionEnabled = false;
  } else if (window.scrollY < 3000 && !motionEnabled) {
    canvas.style.display = 'block';
    motionEnabled = true;
  }
});
