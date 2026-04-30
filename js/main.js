// ============================================
// SCROLL ANIMATIONS
// ============================================
const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(el => observer.observe(el));

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ============================================
// ANIMATED DONUT CHART
// ============================================
function animateDonut() {
  const rings = document.querySelectorAll('.donut-ring');
  rings.forEach(ring => {
    const target = ring.dataset.target || '220';
    const total = ring.dataset.total || '251';
    ring.style.strokeDasharray = `0 ${total}`;
    setTimeout(() => {
      ring.style.strokeDasharray = `${target} ${total}`;
    }, 400);
  });
}

// Trigger donut animation when in view
const donutObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateDonut();
      donutObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

const donutWrap = document.querySelector('.donut-wrap');
if (donutWrap) donutObserver.observe(donutWrap);

// ============================================
// NEWSLETTER FORM
// ============================================
const newsletterInput = document.querySelector('.newsletter-input');
const sendBtn = document.querySelector('.btn-send');

if (sendBtn) {
  sendBtn.addEventListener('click', () => {
    const email = newsletterInput?.value?.trim();
    if (!email || !email.includes('@')) {
      newsletterInput?.classList.add('shake');
      setTimeout(() => newsletterInput?.classList.remove('shake'), 400);
      return;
    }
    sendBtn.textContent = '✓ Sent!';
    sendBtn.style.background = '#4ade80';
    newsletterInput.value = '';
    setTimeout(() => {
      sendBtn.textContent = 'Send';
      sendBtn.style.background = '';
    }, 3000);
  });
}

// ============================================
// STAT COUNTER ANIMATION
// ============================================
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1200;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(start).toLocaleString() + suffix;
  }, 16);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const balanceEl = document.querySelector('.balance-value');
      if (balanceEl) animateCounter(balanceEl, 121, '€');
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const appDemo = document.querySelector('.app-demo');
if (appDemo) statObserver.observe(appDemo);

// ============================================
// CSS SHAKE KEYFRAME (injected)
// ============================================
const style = document.createElement('style');
style.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%, 60% { transform: translateX(-6px); }
    40%, 80% { transform: translateX(6px); }
  }
  .shake { animation: shake 0.4s ease; border-color: #f87171 !important; }
`;
document.head.appendChild(style);