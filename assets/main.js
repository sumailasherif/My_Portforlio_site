(() => {
  // 1. Initialize Lenis for buttery-smooth inertia scrolling (with native fallback)
  let lenis = null;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && typeof window.Lenis === 'function') {
    lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  // Smooth anchor scrolling for all internal hash links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      // Close mobile menu if open
      const header = document.getElementById('siteHeader');
      if (header) header.classList.remove('menu-open');

      if (lenis) {
        lenis.scrollTo(targetEl, { offset: -76, duration: 1.2 });
      } else {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // 2. Top scroll progress bar, sticky header state, floating back-to-top & subtle hero portrait parallax
  const progressBar = document.getElementById('scrollProgressBar');
  const header = document.getElementById('siteHeader');
  const floatingTopBtn = document.getElementById('floatingTopBtn');
  const heroPortraitImg = document.querySelector('.hero-portrait-card img');

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progressBar) {
      progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }
    if (header) {
      header.classList.toggle('scrolled', scrollTop > 24);
    }
    if (floatingTopBtn) {
      floatingTopBtn.classList.toggle('visible', scrollTop > 520);
    }
    if (heroPortraitImg && !prefersReducedMotion && scrollTop < 900) {
      const shift = Math.min(28, scrollTop * 0.045);
      heroPortraitImg.style.transform = `translateY(${shift}px) scale(1.03)`;
    }
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  // 3. Scroll-triggered reveal animations with subtle grid stagger
  document.querySelectorAll('.exp-grid, .projects-grid, .certs-grid, .skills-grid, .gallery-4').forEach((grid) => {
    const cards = grid.querySelectorAll('.reveal');
    cards.forEach((card, index) => {
      card.style.transitionDelay = `${(index % 4) * 65}ms`;
    });
  });

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 4. Active navigation link tracking
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  // 5. Project Category Filter
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach((card) => {
        const category = card.dataset.category;
        const show = filter === 'all' || category === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  // 6. Mobile menu toggle
  const mobileToggle = document.getElementById('mobileToggle');
  if (mobileToggle && header) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = header.classList.toggle('menu-open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 7. Contact form submission (mailto fallback + instant feedback)
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const firstName = document.getElementById('fname')?.value.trim() || '';
      const email = document.getElementById('email')?.value.trim() || '';
      const message = document.getElementById('message')?.value.trim() || '';

      if (!firstName || !message) {
        formStatus.style.color = '#fca5a5';
        formStatus.textContent = 'Please enter your name and message before sending.';
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${firstName}`);
      const body = encodeURIComponent(`Name: ${firstName}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:sumailasherif@gmail.com?subject=${subject}&body=${body}`;

      formStatus.style.color = '#86efac';
      formStatus.textContent = 'Opening your email client to send your message — thank you for reaching out!';
      contactForm.reset();
    });
  }
})();
