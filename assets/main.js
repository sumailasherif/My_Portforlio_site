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
      const header = document.getElementById('siteHeader');
      if (header) header.classList.remove('menu-open');

      if (lenis) {
        lenis.scrollTo(targetEl, { offset: -76, duration: 1.2 });
      } else {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // 2. Scroll progress bar, sticky header state, floating back-to-top & hero portrait parallax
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
      const shift = Math.min(26, scrollTop * 0.04);
      heroPortraitImg.style.transform = `translateY(${shift}px) scale(1.03)`;
    }
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  // 3. Staggered scroll-triggered reveal animations
  document.querySelectorAll('.projects-grid, .mini-grid, .impact-grid, .extra-grid, .edu-grid, .skills-grid, .conf-grid, .testimonial-grid').forEach((grid) => {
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
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 4. Floating pill navbar sliding indicator + active section tracking
  const sections = document.querySelectorAll('section[id]');
  const navLinks = Array.from(document.querySelectorAll('.nav-pill-item'));
  const navSlider = document.getElementById('navSlider');
  const floatingNav = document.getElementById('floatingNav');

  function moveSliderTo(el) {
    if (!navSlider || !el) return;
    const offsetLeft = el.offsetLeft - 7;
    navSlider.style.width = `${el.offsetWidth}px`;
    navSlider.style.transform = `translateX(${offsetLeft}px)`;
  }

  function setActiveNavById(id) {
    const match = navLinks.find((link) => link.getAttribute('href') === `#${id}`);
    if (!match) return;
    navLinks.forEach((link) => link.classList.toggle('active', link === match));
    moveSliderTo(match);
  }

  // Hover preview + snap back to active item
  navLinks.forEach((link) => {
    link.addEventListener('mouseenter', () => moveSliderTo(link));
    link.addEventListener('click', () => {
      navLinks.forEach((l) => l.classList.toggle('active', l === link));
      moveSliderTo(link);
    });
  });

  if (floatingNav) {
    floatingNav.addEventListener('mouseleave', () => {
      const currentActive = navLinks.find((l) => l.classList.contains('active')) || navLinks[0];
      moveSliderTo(currentActive);
    });
  }

  // Initial position & resize sync
  const initActive = navLinks.find((l) => l.classList.contains('active')) || navLinks[0];
  requestAnimationFrame(() => moveSliderTo(initActive));
  window.addEventListener('resize', () => {
    const currentActive = navLinks.find((l) => l.classList.contains('active')) || navLinks[0];
    moveSliderTo(currentActive);
  });

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNavById(entry.target.getAttribute('id'));
          }
        });
      },
      { rootMargin: '-32% 0px -56% 0px' }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  // 5. Project Filter Pills
  const filterPills = document.querySelectorAll('.filter-pill');
  const workCards = document.querySelectorAll('.work-card');
  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const target = pill.dataset.filter;
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');

      workCards.forEach((card) => {
        const match = target === 'all' || card.dataset.category === target;
        card.classList.toggle('is-hidden', !match);
        if (match) card.classList.add('is-visible');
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

  // 6. Copy email button
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('sumailasherif@gmail.com').then(() => {
        copyBtn.innerHTML = '<i class="bi bi-check2"></i> <span>Copied</span>';
        setTimeout(() => {
          copyBtn.innerHTML = '<i class="bi bi-clipboard"></i> <span>Copy</span>';
        }, 2000);
      });
    });
  }

  // 7. Contact form mailto submission with instant feedback
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fname = document.getElementById('fname')?.value.trim() || '';
      const lname = document.getElementById('lname')?.value.trim() || '';
      const msg = document.getElementById('subject')?.value.trim() || '';

      if (!fname || !msg) {
        formStatus.style.color = '#fca5a5';
        formStatus.textContent = 'Please enter your name and message before sending.';
        return;
      }

      const subject = encodeURIComponent(`Portfolio message from ${fname} ${lname}`.trim());
      const body = encodeURIComponent(msg);
      window.location.href = `mailto:sumailasherif@gmail.com?subject=${subject}&body=${body}`;

      formStatus.style.color = '#86efac';
      formStatus.textContent = 'Opening your email client to send your message — thank you!';
      contactForm.reset();
    });
  }
})();
