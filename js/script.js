(function () {
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const navLinks = primaryNav ? primaryNav.querySelectorAll('a[href^="#"]') : [];
  const yearEl = document.getElementById('current-year');

  // Footer year
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Sticky header style on scroll
  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // Mobile navigation toggle
  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open navigation menu');
      });
    });

    document.addEventListener('click', (e) => {
      if (!primaryNav.classList.contains('open')) return;
      if (!primaryNav.contains(e.target) && !navToggle.contains(e.target)) {
        primaryNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open navigation menu');
      }
    });
  }

  // Smooth scroll with header offset for in-page links
  function smoothScrollTo(targetId) {
    const target = document.querySelector(targetId);
    if (!target) return;
    const headerOffset = header ? header.offsetHeight - 4 : 80;
    const targetPos = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
    window.scrollTo({ top: targetPos, behavior: 'smooth' });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#' || href.length < 2) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      smoothScrollTo(href);
      history.pushState(null, '', href);
    });
  });

  // Fade-in reveal on scroll
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('in-view'));
  }

  // Testimonial slider
  const track = document.getElementById('testimonial-track');
  const slides = track ? Array.from(track.children) : [];
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  const dotsContainer = document.getElementById('testimonial-dots');
  let currentSlide = 0;
  let sliderTimer;

  function goToSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    if (dotsContainer) {
      dotsContainer.querySelectorAll('button').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
        dot.setAttribute('aria-current', i === currentSlide ? 'true' : 'false');
      });
    }
  }

  function nextSlide() { goToSlide(currentSlide + 1); }
  function prevSlide() { goToSlide(currentSlide - 1); }

  function startSlider() {
    stopSlider();
    if (slides.length > 1) {
      sliderTimer = setInterval(nextSlide, 5000);
    }
  }
  function stopSlider() {
    if (sliderTimer) clearInterval(sliderTimer);
  }

  if (slides.length && track) {
    slides.forEach((_, i) => {
      if (!dotsContainer) return;
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
      dot.addEventListener('click', () => { goToSlide(i); startSlider(); });
      dotsContainer.appendChild(dot);
    });
    goToSlide(0);
    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startSlider(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startSlider(); });

    const slider = document.querySelector('.testimonial-slider');
    if (slider) {
      slider.addEventListener('mouseenter', stopSlider);
      slider.addEventListener('mouseleave', startSlider);
      slider.addEventListener('focusin', stopSlider);
      slider.addEventListener('focusout', startSlider);
    }
    startSlider();
  }

  // Gallery lightbox
  const galleryItems = Array.from(document.querySelectorAll('#gallery-grid .gallery-item img'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  let lightboxIndex = 0;

  function openLightbox(index) {
    if (!lightbox || !galleryItems.length) return;
    lightboxIndex = index;
    const img = galleryItems[lightboxIndex];
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt || 'Gallery image';
    if (lightboxCaption) lightboxCaption.textContent = img.alt || '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function showLightboxImage(delta) {
    if (!galleryItems.length) return;
    lightboxIndex = (lightboxIndex + delta + galleryItems.length) % galleryItems.length;
    const img = galleryItems[lightboxIndex];
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt || 'Gallery image';
    if (lightboxCaption) lightboxCaption.textContent = img.alt || '';
  }

  galleryItems.forEach((img, index) => {
    img.addEventListener('click', () => openLightbox(index));
    img.setAttribute('tabindex', '0');
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(index);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => showLightboxImage(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => showLightboxImage(1));
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightboxImage(-1);
    if (e.key === 'ArrowRight') showLightboxImage(1);
  });
})();
