/**
 * Wiysanyuy Carlos Portfolio Scripts
 */

// ─── Elements ────────────────────────────────────────────────────────
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.main-nav');
const revealElements = document.querySelectorAll('.reveal');
const mediaCards = document.querySelectorAll('.media-card');
const mediaModal = document.getElementById('mediaModal');
const mediaModalBody = mediaModal?.querySelector('.media-modal-body');
const mediaModalClose = document.querySelector('.media-modal-close');
const bubbleWrappers = document.querySelectorAll('.bubble-wrap');
const filterBtns = document.querySelectorAll('.filter-btn');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

// ─── Dynamic Footer Year ─────────────────────────────────────────────
const yearSpan = document.getElementById('current-year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// ─── Bubble Parallax ─────────────────────────────────────────────────
function handleBubbleMotion(event) {
  const section = event.currentTarget;
  const wrapper = section.querySelector('.bubble-wrap');
  if (!wrapper) return;
  const rect = section.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  const moveX = x * 18;
  const moveY = y * 14;
  wrapper.style.transform = `translate(${moveX}px, ${moveY}px)`;
}

function resetBubbleMotion(section) {
  const wrapper = section.querySelector('.bubble-wrap');
  if (!wrapper) return;
  wrapper.style.transform = '';
}

if (bubbleWrappers.length > 0) {
  bubbleWrappers.forEach((wrapper) => {
    const section = wrapper.closest('.section-bg, .portfolio-hero, .contact-hero');
    if (!section) return;
    section.addEventListener('mousemove', handleBubbleMotion);
    section.addEventListener('mouseleave', () => resetBubbleMotion(section));
  });
}

// ─── Scroll Reveal ───────────────────────────────────────────────────
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      const delay = Number(element.dataset.delay || 0);

      setTimeout(() => {
        element.classList.add('visible');
      }, delay);

      observer.unobserve(element);
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element, index) => {
    const delay = Number(element.dataset.delay || index * 50);
    element.style.setProperty('--reveal-delay', `${delay}ms`);
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element, index) => {
    const delay = Number(element.dataset.delay || index * 50);
    element.style.setProperty('--reveal-delay', `${delay}ms`);
    element.classList.add('visible');
  });
}

// ─── Navigation Toggle & Outside Click ────────────────────────────────
if (navToggle && navMenu) {
  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (event) => {
    if (navMenu.classList.contains('open')) {
      if (!navMenu.contains(event.target) && !navToggle.contains(event.target)) {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    }
  });
}

// ─── Portfolio Filter Tabs ───────────────────────────────────────────
if (filterBtns.length > 0) {
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      mediaCards.forEach((card) => {
        const category = card.dataset.category;
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
          // Re-trigger animation
          card.classList.add('visible');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

// ─── Inline Video Playback ────────────────────────────────────────────
mediaCards.forEach((card) => {
  const previewWrap = card.querySelector('.media-preview-wrap');
  if (!previewWrap) return;

  previewWrap.addEventListener('click', () => {
    // If already playing inline, do nothing
    if (previewWrap.classList.contains('playing')) return;

    const previewVideo = previewWrap.querySelector('video');
    const src = previewVideo?.currentSrc || card.dataset.src;
    if (!src) return;

    // Mark as playing — hides play overlay via CSS
    previewWrap.classList.add('playing');

    // Replace muted preview with a full-controls player
    previewWrap.innerHTML = '';
    const videoEl = document.createElement('video');
    videoEl.className = 'inline-video-player';
    videoEl.controls = true;
    videoEl.muted = true;
    videoEl.autoplay = true;
    videoEl.setAttribute('playsinline', '');
    videoEl.setAttribute('preload', 'auto');
    videoEl.src = src;

    videoEl.addEventListener('canplay', () => {
      videoEl.play().catch(() => {/* user interaction required */});
    });

    previewWrap.appendChild(videoEl);
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mediaModal?.classList.contains('open')) {
    closeMediaModal();
  }
});

// ─── Contact Form ────────────────────────────────────────────────────
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const subject = document.getElementById('subject')?.value.trim();
    const message = document.getElementById('message')?.value.trim();

    if (!name || !email || !message) {
      if (formStatus) {
        formStatus.className = 'form-status error';
        formStatus.textContent = 'Please fill out all required fields.';
      }
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Sending...</span>';
    }

    setTimeout(() => {
      if (formStatus) {
        formStatus.className = 'form-status success';
        formStatus.textContent = `Thank you, ${name}! Your message has been sent. You can also reach out directly via WhatsApp for faster response.`;
      }
      contactForm.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>Send Message</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>';
      }
    }, 600);
  });
}
