// 1. Floating Cursed Energy Particles (Electric Blue & Cyan)
(function initBlueEnergyParticles() {
  const canvas = document.getElementById('dust-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  const particleCount = Math.min(46, Math.floor((width * height) / 28000));
  const particles = Array.from({ length: particleCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.7 + 0.5,
    vx: (Math.random() - 0.5) * 0.24,
    vy: -Math.random() * 0.32 - 0.08,
    alpha: Math.random() * 0.5 + 0.15,
    isCyan: Math.random() > 0.45
  }));

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.isCyan
        ? `rgba(139, 233, 255, ${p.alpha})`
        : `rgba(102, 153, 255, ${p.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(animate);
  }
  animate();
})();

// 2. Mobile Slide-Out Drawer Controls
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileCloseBtn = document.getElementById('mobile-close-btn');
const mobileDrawer = document.getElementById('mobile-drawer');
const mobileBackdrop = document.getElementById('mobile-drawer-backdrop');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

function openDrawer() {
  if (!mobileBackdrop || !mobileDrawer) return;
  mobileBackdrop.classList.remove('hidden');
  requestAnimationFrame(() => {
    mobileBackdrop.classList.remove('opacity-0');
    mobileDrawer.classList.remove('translate-x-full');
  });
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  if (!mobileBackdrop || !mobileDrawer) return;
  mobileBackdrop.classList.add('opacity-0');
  mobileDrawer.classList.add('translate-x-full');
  setTimeout(() => {
    mobileBackdrop.classList.add('hidden');
  }, 300);
  document.body.style.overflow = '';
}

if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openDrawer);
if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeDrawer);
if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeDrawer);
mobileNavLinks.forEach(link => link.addEventListener('click', closeDrawer));

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDrawer();
  }
});

// 3. Scroll Reveal Observer & Active Navigation Highlight
const revealItems = document.querySelectorAll('.reveal-item');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach(el => revealObserver.observe(el));

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = 'home';
  const scrollY = window.scrollY + 180;
  sections.forEach(section => {
    if (scrollY >= section.offsetTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.nav === current);
  });
}, { passive: true });

// 4. Toast Notification & Clipboard Copy with Subtle Button Feedback
let toastTimeout = null;
function showToast(msg) {
  const toast = document.getElementById('tactical-toast');
  const toastMsg = document.getElementById('toast-message');
  if (!toast || !toastMsg) return;
  toastMsg.textContent = msg;
  toast.classList.remove('translate-y-24', 'opacity-0');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add('translate-y-24', 'opacity-0');
  }, 3000);
}

function setCopiedButtonState() {
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-btn-label');
  if (!copyBtn || !copyLabel) return;

  copyLabel.textContent = 'COPIED ✓';
  copyBtn.classList.add('border-cyanEnergy', 'text-cyanEnergy');

  setTimeout(() => {
    copyLabel.textContent = 'COPY';
    copyBtn.classList.remove('border-cyanEnergy', 'text-cyanEnergy');
  }, 2200);
}

function copyEmail() {
  const email = 'kevin0412it@gmail.com';

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(email)
      .then(() => {
        setCopiedButtonState();
        showToast('EMAIL COPIED TO CLIPBOARD');
      })
      .catch(() => {
        fallbackCopyText(email);
      });
  } else {
    fallbackCopyText(email);
  }
}

function fallbackCopyText(text) {
  const tempInput = document.createElement('input');
  tempInput.value = text;
  tempInput.setAttribute('readonly', '');
  tempInput.style.position = 'fixed';
  tempInput.style.opacity = '0';
  document.body.appendChild(tempInput);
  tempInput.select();
  tempInput.setSelectionRange(0, 99999);
  try {
    document.execCommand('copy');
    setCopiedButtonState();
    showToast('EMAIL COPIED TO CLIPBOARD');
  } catch (err) {
    showToast('COPY FAILED // SELECT MANUALLY');
  }
  document.body.removeChild(tempInput);
}

// 5. Contact Form Handler (Launches mailto compose to kevin0412it@gmail.com)
const transmissionForm = document.getElementById('transmission-form');
if (transmissionForm) {
  transmissionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sender-name').value.trim();
    const email = document.getElementById('sender-email').value.trim();
    const subject = document.getElementById('mission-subject').value.trim();
    const message = document.getElementById('mission-message').value.trim();

    const mailtoBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailtoUrl = `mailto:kevin0412it@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

    showToast('OPENING EMAIL CLIENT...');
    window.location.href = mailtoUrl;
  });
}

// 6. Font Verification & Adaptive Italic Overhang Guard
(function verifyActiveFonts() {
  if (!document.fonts) return;

  const isCCBackupActive = Array.from(document.styleSheets).some((sheet) => {
    try {
      return sheet.href && sheet.href.includes('style-cc-backup.css');
    } catch (e) {
      return false;
    }
  });

  if (isCCBackupActive) {
    document.fonts.load('italic 16px "CC Wild Words Italic"').then((loaded) => {
      if (loaded.length > 0) {
        document.documentElement.classList.add('cc-font-loaded');
      } else {
        console.warn('CC Wild Words Italic did not load from assets/CC.(woff2|woff|ttf).');
      }
    });
  } else {
    document.fonts.ready.then(() => {
      document.documentElement.classList.add('fonts-ready');
    });
  }
})();