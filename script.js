// ============================================================
// NAVBAR SCROLL EFFECT
// ============================================================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 30) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
}, { passive: true });

// ============================================================
// BURGER MENU
// ============================================================
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ============================================================
// PHONE CHAT ANIMATION
// ============================================================
function runChatAnimation() {
  const typing = document.getElementById('typingMsg');
  const reply = document.getElementById('botReply');
  if (!typing || !reply) return;

  // Reset
  typing.classList.remove('hidden');
  reply.classList.add('hidden');

  // After 2.5s show reply
  setTimeout(() => {
    typing.classList.add('hidden');
    reply.classList.remove('hidden');
  }, 2500);

  // Restart loop every 6s
  setTimeout(runChatAnimation, 6000);
}
runChatAnimation();

// ============================================================
// SCROLL REVEAL
// ============================================================
const revealEls = document.querySelectorAll(
  '.step, .feature-card, .audience-card, .section-header'
);
revealEls.forEach(el => el.setAttribute('data-reveal', ''));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const idx = Array.from(revealEls).indexOf(entry.target);
      const delay = (idx % 4) * 80;
      setTimeout(() => entry.target.classList.add('revealed'), delay);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// ============================================================
// SMOOTH ANCHOR SCROLL
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ============================================================
// CTA BUTTON RIPPLE
// ============================================================
const ctaBtn = document.getElementById('ctaBtn');
if (ctaBtn) {
  ctaBtn.addEventListener('click', (e) => {
    const ripple = document.createElement('span');
    const rect = ctaBtn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `
      position:absolute;
      width:${size}px;height:${size}px;
      top:${e.clientY - rect.top - size/2}px;
      left:${e.clientX - rect.left - size/2}px;
      border-radius:50%;
      background:rgba(255,255,255,.25);
      transform:scale(0);
      animation:ripple .5s linear;
      pointer-events:none;
    `;
    ctaBtn.style.position = 'relative';
    ctaBtn.style.overflow = 'hidden';
    ctaBtn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
}

// Add ripple keyframe dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple {
    to { transform: scale(2); opacity: 0; }
  }
`;
document.head.appendChild(style);

// ============================================================
// FEATURE CARD MOUSE GLOW
// ============================================================
document.querySelectorAll('.feature-card, .step, .audience-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mouse-x', `${x}%`);
    card.style.setProperty('--mouse-y', `${y}%`);
  });
});

// ============================================================
// DEMO SECTION ANIMATION
// ============================================================
function runDemoAnimation() {
  const bar = document.getElementById('demoProgressBar');
  const status = document.getElementById('demoStatus');
  const viberMsg = document.getElementById('viberMsg');
  if (!bar || !status || !viberMsg) return;

  // Reset
  bar.classList.remove('done');
  bar.style.transition = 'none';
  bar.style.width = '0%';
  status.classList.remove('visible');
  viberMsg.classList.remove('appeared');

  // Small pause then animate
  setTimeout(() => {
    bar.style.transition = 'width 2s ease';
    bar.classList.add('done');
  }, 300);

  setTimeout(() => {
    viberMsg.classList.add('appeared');
  }, 1800);

  setTimeout(() => {
    status.classList.add('visible');
  }, 2300);
}

// Trigger when demo section enters view
const demoSection = document.getElementById('demo');
let demoStarted = false;

if (demoSection) {
  const demoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !demoStarted) {
        demoStarted = true;
        runDemoAnimation();
        // Loop every 5 seconds
        setInterval(runDemoAnimation, 5000);
      }
    });
  }, { threshold: 0.3 });
  demoObserver.observe(demoSection);
}

// Also trigger on button click
const demoBtn = document.getElementById('demoBtn');
if (demoBtn) {
  demoBtn.addEventListener('click', runDemoAnimation);
}

