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
      if (anchor.classList.contains('skip-link')) return;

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
  document.querySelectorAll('.projects-bento-grid, .xp-grid, .mini-grid, .impact-grid, .extra-grid, .edu-grid, .skills-grid, .conf-grid, .testimonial-grid').forEach((grid) => {
    const cards = grid.querySelectorAll('.reveal');
    cards.forEach((card, index) => {
      card.style.transitionDelay = `${(index % 4) * 70}ms`;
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
    if (!navSlider || !floatingNav || !el) return;
    const navPad = parseFloat(getComputedStyle(floatingNav).paddingLeft) || 7;
    const offsetLeft = el.offsetLeft - navPad;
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

  // Initial position, font-load sync & resize sync
  const syncActiveSlider = () => {
    const currentActive = navLinks.find((l) => l.classList.contains('active')) || navLinks[0];
    moveSliderTo(currentActive);
  };
  requestAnimationFrame(syncActiveSlider);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncActiveSlider);
  }
  window.addEventListener('resize', syncActiveSlider);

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

  // 5. Project Filter Pills with smooth animated re-entry
  const filterPills = document.querySelectorAll('.filter-pill');
  const bentoCards = Array.from(document.querySelectorAll('.bento-card'));

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const target = pill.dataset.filter;
      filterPills.forEach((p) => {
        p.classList.remove('active');
        p.setAttribute('aria-pressed', String(p === pill));
      });
      pill.classList.add('active');

      // Make sure any lazy previews are fetched now that the user is filtering
      bentoCards.forEach((card) => {
        const img = card.querySelector('img');
        if (img && img.loading === 'lazy') img.loading = 'eager';
      });

      let visibleIdx = 0;
      bentoCards.forEach((card) => {
        const match = target === 'all' || card.dataset.category === target;
        card.classList.remove('filter-enter');
        card.classList.toggle('is-hidden', !match);

        if (match) {
          card.classList.add('is-visible');
          card.style.transitionDelay = '0ms';
          card.style.animationDelay = `${visibleIdx * 55}ms`;
          // Force reflow so filter animation replays cleanly
          void card.offsetWidth;
          card.classList.add('filter-enter');
          visibleIdx += 1;
        }
      });
    });
  });

  // 5b. Project Detail Modal (Rich Case Study View + Prev/Next + Keyboard + Lenis Lock)
  const PROJECTS_DATA = [
    {
      id: 'solarskin',
      title: 'SolarSkin (GSC 2026–27)',
      context: 'Global Sustainability Challenge · 4-Country Team',
      lead: 'Public telemetry dashboard and energy-modeling platform for ventilated solar facade retrofits on multi-story apartment walls.',
      image: 'assets/img/preview-solarskin.webp',
      imageAlt: 'SolarSkin Live Sensor Dashboard',
      imageMode: 'cover',
      domain: 'global-sustainability-challengesola.vercel.app',
      liveUrl: 'https://global-sustainability-challengesola.vercel.app/',
      githubUrl: 'https://github.com/sumailasherif/solarskin-dashboard',
      tags: ['Climate Tech', 'Sensor Dashboard', 'Live Web App'],
      meta: [
        { label: 'Role', value: 'Dashboard & Energy Modeling' },
        { label: 'Team', value: '4 Countries (GSC 2026–27)' },
        { label: 'Status', value: 'Live on Vercel' },
      ],
      description: [
        'SolarSkin rethinks urban apartment exteriors by retrofitting underutilized building walls with ventilated solar panels that both generate clean electricity and reduce indoor heat gain.',
        'I designed and built the public-facing sensor dashboard and worked through the underlying emission factors and energy calculations so judges, partners, and residents can inspect real-time performance and projected carbon savings clearly.',
      ],
      highlights: [
        'Built an interactive live dashboard visualizing energy output, thermal ventilation performance, and CO₂ emission offsets.',
        'Modeled regional emission factors and kilowatt-hour yield projections across our 4-country engineering team.',
        'Integrated ESP32 sensor telemetry schemas with a clean TypeScript + React frontend deployed on Vercel.',
      ],
      stack: [
        { name: 'TypeScript', icon: 'bi-filetype-tsx' },
        { name: 'React', icon: 'bi-code-slash' },
        { name: 'ESP32 Telemetry', icon: 'bi-cpu' },
        { name: 'Energy Data Modeling', icon: 'bi-lightning-charge' },
        { name: 'Vercel', icon: 'bi-globe2' },
      ],
    },
    {
      id: 'deenflow',
      title: 'DeenFlow',
      context: 'Personal Product · Progressive Web App',
      lead: 'A calm daily planner built for Muslims to keep classes, work tasks, prayer times, Quran reading goals, and Ramadan schedules in one unified workspace.',
      image: 'assets/img/preview-deenflow.webp',
      imageAlt: 'DeenFlow Daily Planner PWA',
      imageMode: 'cover',
      domain: 'deenflow-jet.vercel.app',
      liveUrl: 'https://deenflow-jet.vercel.app',
      githubUrl: 'https://github.com/sumailasherif/deenflow',
      tags: ['Web App', 'PWA', 'Productivity'],
      meta: [
        { label: 'Role', value: 'Creator & Full-Stack Dev' },
        { label: 'Platform', value: 'Installable Web PWA' },
        { label: 'Status', value: 'Live in Production' },
      ],
      description: [
        'Balancing university coursework, internships, and spiritual habits usually meant jumping across three or four disconnected apps. I built DeenFlow to bring daily schedules, prayer windows, and Quran tracking into a single distraction-free interface.',
        'Designed as a fast Progressive Web App backed by Supabase, it works smoothly on both desktop and mobile so users can plan their day around prayer times and track Ramadan milestones consistently.',
      ],
      highlights: [
        'Unified daily task planner with live prayer time alignment, Quran reading targets, and Ramadan schedule tracking.',
        'Built with TypeScript and Vite for instant load times and offline-friendly PWA ergonomics.',
        'Backed by Supabase for persistent user data, syncing across devices cleanly.',
      ],
      stack: [
        { name: 'TypeScript', icon: 'bi-filetype-tsx' },
        { name: 'Vite', icon: 'bi-lightning' },
        { name: 'Supabase', icon: 'bi-database' },
        { name: 'PWA', icon: 'bi-phone' },
        { name: 'Vercel', icon: 'bi-globe2' },
      ],
    },
    {
      id: 'datadiaries',
      title: 'The Data Diaries With Dee',
      context: 'EdTech Community · 50+ Learners Trained',
      lead: 'Official website and structured course hub for a Ghana-based data and AI learning community where I also lead AI and entrepreneurship sessions.',
      image: 'assets/img/preview-datadiaries.webp',
      imageAlt: 'The Data Diaries With Dee Platform',
      imageMode: 'cover',
      domain: 'datadiarieswithdee.vercel.app',
      liveUrl: 'https://datadiarieswithdee.vercel.app/',
      githubUrl: 'https://github.com/sumailasherif/datadiarieswithdee',
      tags: ['Community', 'Course Hub', 'EdTech'],
      meta: [
        { label: 'Role', value: 'Web Dev & AI Lead' },
        { label: 'Reach', value: '50+ Learners Trained' },
        { label: 'Status', value: 'Live Community Hub' },
      ],
      description: [
        'The Data Diaries With Dee equips aspiring analysts and builders in Ghana with practical data literacy, applied AI skills, and entrepreneurial thinking.',
        'I helped design and ship the community website and course hub so learners can discover cohorts, access learning tracks, and stay connected with upcoming workshops.',
      ],
      highlights: [
        'Designed a clean, mobile-responsive landing experience and structured course directory for new cohorts.',
        'Connected community registration and content workflows with Supabase.',
        'Supports an active peer community of 50+ learners where I facilitate applied AI and startup sessions.',
      ],
      stack: [
        { name: 'HTML5', icon: 'bi-filetype-html' },
        { name: 'CSS3', icon: 'bi-filetype-css' },
        { name: 'JavaScript', icon: 'bi-filetype-js' },
        { name: 'Supabase', icon: 'bi-database' },
        { name: 'Vercel', icon: 'bi-globe2' },
      ],
    },
    {
      id: 'lekont',
      title: 'Lekont AI (NPCC Startups Lab)',
      context: 'NPCC National AI Startups Lab · SME FinTech',
      lead: 'Bilingual back-office assistant that parses French and English invoices and payslips, flags low-confidence fields for human review, and answers plain-language financial questions.',
      image: 'assets/img/preview-lekont.webp',
      imageAlt: 'Lekont SME Back-Office App',
      imageMode: 'cover',
      domain: 'npcclekontai.vercel.app',
      liveUrl: 'https://npcclekontai.vercel.app/',
      githubUrl: 'https://github.com/sumailasherif/npcc_lekont_ai',
      tags: ['SME Tool', 'AI Automation', 'Full-Stack'],
      meta: [
        { label: 'Program', value: 'NPCC National AI Startups Lab' },
        { label: 'Languages', value: 'English & French Docs' },
        { label: 'Status', value: 'Live Prototype' },
      ],
      description: [
        'Small and medium businesses in Mauritius routinely deal with mixed French and English invoices, receipts, and payslips scattered across folders and spreadsheets.',
        'Built during the NPCC National AI Startups Lab, Lekont automates document extraction with a human-in-the-loop safety net—flagging uncertain figures for quick verification—and lets business owners ask plain-language questions about their cash flow and expenses.',
      ],
      highlights: [
        'Extracts structured line items from bilingual (French & English) invoices and payslips via a FastAPI AI pipeline.',
        'Confidence-based human-in-the-loop review queue prevents silent accounting errors.',
        'Conversational Q&A interface lets SME owners query their numbers without writing formulas.',
      ],
      stack: [
        { name: 'Next.js', icon: 'bi-window' },
        { name: 'FastAPI', icon: 'bi-hdd-network' },
        { name: 'Supabase', icon: 'bi-database' },
        { name: 'Document AI', icon: 'bi-file-earmark-text' },
        { name: 'Vercel', icon: 'bi-globe2' },
      ],
    },
    {
      id: 'rtknits',
      title: 'RT Knits Maintenance CMMS',
      context: 'CBBR & NATEC Innovation Cup 2026 · Industrial AI',
      lead: 'Multilingual WhatsApp fault-reporting and automated urgency triage system built for a 1,700-worker textile manufacturing floor.',
      image: 'assets/img/rtknits.webp',
      imageAlt: 'RT Knits Maintenance Triage System',
      imageMode: 'cover',
      domain: '',
      liveUrl: '',
      githubUrl: 'https://github.com/sumailasherif/Rt_Knits_AI_Challenge',
      tags: ['CBBR & NATEC', 'Backend', 'Industrial AI'],
      meta: [
        { label: 'Impact', value: '1,700 Factory Workers' },
        { label: 'Channel', value: 'Multilingual WhatsApp' },
        { label: 'Type', value: 'Backend & Triage Engine' },
      ],
      description: [
        'On a busy factory floor, reporting a machine breakdown through paper forms or complex desktop portals slows down repairs and increases costly downtime.',
        'Built for the CBBR & NATEC Innovation Cup 2026 with RT Knits, this CMMS triage backend lets technicians and operators report faults directly over WhatsApp in their preferred language, automatically classifying severity and opening prioritized work orders in PostgreSQL.',
      ],
      highlights: [
        'Accepts multilingual machine fault reports directly over WhatsApp with zero app installation required for floor staff.',
        'Automated triage pipeline scores urgency, identifies affected machinery, and dispatches structured work orders.',
        'FastAPI + PostgreSQL architecture engineered for auditability, fast response tracking, and ERP integration.',
      ],
      stack: [
        { name: 'FastAPI', icon: 'bi-hdd-network' },
        { name: 'Python', icon: 'bi-filetype-py' },
        { name: 'PostgreSQL', icon: 'bi-database' },
        { name: 'WhatsApp API', icon: 'bi-whatsapp' },
        { name: 'AI Triage', icon: 'bi-cpu' },
      ],
    },
    {
      id: 'zscore',
      title: 'Z-Score Student Analyzer',
      context: 'Applied Statistics · Education Tooling',
      lead: 'Python analytics tool that computes Z-score distributions on student exam marks to identify learners needing targeted academic support.',
      image: 'assets/img/zscore.webp',
      imageAlt: 'Z-Score Student Performance Analyzer Charts',
      imageMode: 'contain',
      domain: '',
      liveUrl: '',
      githubUrl: 'https://github.com/sumailasherif/MFC_Python_Program_Project',
      tags: ['Python', 'Statistics', 'Data Visualization'],
      meta: [
        { label: 'Focus', value: 'Educational Diagnostics' },
        { label: 'Outputs', value: 'Scatter & Bar Charts' },
        { label: 'Type', value: 'Python Analytics Tool' },
      ],
      description: [
        'Drawing from four years of teaching mathematics in Ghana, I wanted a fast way for educators to move beyond raw averages and spot which students are falling significantly behind—or outperforming—their cohort.',
        'This Python tool calculates standardized Z-scores across exam datasets, flags outliers for early intervention, and generates clear Matplotlib scatter and bar charts ready for department reviews.',
      ],
      highlights: [
        'Computes cohort mean, standard deviation, and per-student Z-scores to surface academic risk early.',
        'Automatically generates clean scatter plots and comparative bar charts using Matplotlib.',
        'Designed for teachers with straightforward inputs and readable summary diagnostics.',
      ],
      stack: [
        { name: 'Python', icon: 'bi-filetype-py' },
        { name: 'Matplotlib', icon: 'bi-bar-chart-line' },
        { name: 'Statistics', icon: 'bi-calculator' },
        { name: 'Data Analysis', icon: 'bi-graph-up' },
      ],
    },
    {
      id: 'budgettracker',
      title: 'Budget Tracker CLI',
      context: 'Personal Finance · Object-Oriented Python',
      lead: 'Clean terminal application in Python for recording daily income and expenses, filtering transaction history, and printing instant category summaries.',
      image: 'assets/img/budgettracker.webp',
      imageAlt: 'Budget Tracker CLI Screenshot',
      imageMode: 'contain',
      domain: '',
      liveUrl: '',
      githubUrl: 'https://github.com/sumailasherif/budget-tracker',
      tags: ['Python', 'OOP', 'CLI'],
      meta: [
        { label: 'Architecture', value: 'Object-Oriented Python' },
        { label: 'Interface', value: 'Interactive Terminal CLI' },
        { label: 'Type', value: 'Open-Source Utility' },
      ],
      description: [
        'A lightweight, keyboard-first personal finance tracker built to practice clean object-oriented design in Python without bloated external dependencies.',
        'Users can log income and expenses in seconds, filter historical entries by date or category, and inspect net balance breakdowns directly in the terminal.',
      ],
      highlights: [
        'Structured with modular OOP classes separating transaction models, ledger logic, and terminal views.',
        'Supports fast category filtering, transaction search, and automatic balance rollups.',
        'Input validation guards against malformed amounts or dates for reliable daily logging.',
      ],
      stack: [
        { name: 'Python', icon: 'bi-filetype-py' },
        { name: 'OOP Design', icon: 'bi-boxes' },
        { name: 'CLI', icon: 'bi-terminal' },
        { name: 'File Persistence', icon: 'bi-file-earmark-code' },
      ],
    },
    {
      id: 'hotel',
      title: 'Hotel Booking System',
      context: 'Systems Engineering · Collaborative Build',
      lead: 'Modular Python room reservation and guest check-in manager that tracks real-time room availability and persists bookings via CSV storage.',
      image: 'assets/img/hotel.webp',
      imageAlt: 'Hotel Booking System Interface',
      imageMode: 'contain-dark',
      domain: '',
      liveUrl: '',
      githubUrl: 'https://github.com/Umar-Kamani/Hotel-Guest-Check-In-Room-Booking-System',
      tags: ['Python', 'Systems', 'CSV Storage'],
      meta: [
        { label: 'Architecture', value: 'Modular Python System' },
        { label: 'Storage', value: 'Structured CSV Engine' },
        { label: 'Collaboration', value: 'Team Repository' },
      ],
      description: [
        'A collaborative systems project modeling core hospitality operations: room inventory, guest registration, check-in/check-out workflows, and conflict-free booking management.',
        'Built with clean modular separation and lightweight CSV persistence so records survive restarts and can be inspected or exported easily.',
      ],
      highlights: [
        'Manages room availability states to prevent double-bookings across guest check-ins and check-outs.',
        'Persists guest profiles and reservation histories reliably in structured CSV files.',
        'Modular codebase divided into clear functional components for easy team collaboration.',
      ],
      stack: [
        { name: 'Python', icon: 'bi-filetype-py' },
        { name: 'Modular Design', icon: 'bi-diagram-3' },
        { name: 'CSV Storage', icon: 'bi-table' },
        { name: 'Git / GitHub', icon: 'bi-git' },
      ],
    },
  ];

  const modal = document.getElementById('projectModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalScrollBody = document.getElementById('modalScrollBody');
  const modalHeroStage = document.getElementById('modalHeroStage');
  const modalProjectIndex = document.getElementById('modalProjectIndex');
  const modalProjectContext = document.getElementById('modalProjectContext');
  const modalProjectImage = document.getElementById('modalProjectImage');
  const modalDomainChip = document.getElementById('modalDomainChip');
  const modalDomainText = document.getElementById('modalDomainText');
  const modalProjectTags = document.getElementById('modalProjectTags');
  const modalProjectTitle = document.getElementById('modalProjectTitle');
  const modalProjectLead = document.getElementById('modalProjectLead');
  const modalProjectActions = document.getElementById('modalProjectActions');
  const modalMetaStrip = document.getElementById('modalMetaStrip');
  const modalProjectDescription = document.getElementById('modalProjectDescription');
  const modalProjectHighlights = document.getElementById('modalProjectHighlights');
  const modalProjectStack = document.getElementById('modalProjectStack');
  const modalPrevBtn = document.getElementById('modalPrevBtn');
  const modalNextBtn = document.getElementById('modalNextBtn');
  const modalPrevTitle = document.getElementById('modalPrevTitle');
  const modalNextTitle = document.getElementById('modalNextTitle');

  let activeProjectIndex = -1;
  let lastFocusedElement = null;

  // While a dialog is open, make the rest of the page inert (blocks focus + AT access)
  const pageRegions = [
    document.querySelector('main'),
    document.getElementById('siteHeader'),
    document.getElementById('floatingTopBtn'),
  ].filter(Boolean);

  function setPageInert(isInert) {
    pageRegions.forEach((el) => {
      el.inert = isInert;
    });
  }

  function renderProjectModal(index, animateSwitch = false) {
    const total = PROJECTS_DATA.length;
    const safeIndex = ((index % total) + total) % total;
    const project = PROJECTS_DATA[safeIndex];
    const prevProject = PROJECTS_DATA[(safeIndex - 1 + total) % total];
    const nextProject = PROJECTS_DATA[(safeIndex + 1) % total];

    const applyContent = () => {
      activeProjectIndex = safeIndex;

      if (modalProjectIndex) {
        modalProjectIndex.textContent = `${String(safeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      }
      if (modalProjectContext) modalProjectContext.textContent = project.context;

      if (modalHeroStage) {
        modalHeroStage.classList.remove('is-contain', 'is-contain-dark');
        if (project.imageMode === 'contain') modalHeroStage.classList.add('is-contain');
        if (project.imageMode === 'contain-dark') modalHeroStage.classList.add('is-contain-dark');
      }

      if (modalProjectImage) {
        modalProjectImage.src = project.image;
        modalProjectImage.alt = project.imageAlt;
      }

      if (modalDomainChip && modalDomainText) {
        if (project.domain) {
          modalDomainText.textContent = project.domain;
          modalDomainChip.hidden = false;
        } else {
          modalDomainChip.hidden = true;
        }
      }

      if (modalProjectTags) {
        modalProjectTags.innerHTML = project.tags.map((t) => `<span>${t}</span>`).join('');
      }
      if (modalProjectTitle) modalProjectTitle.textContent = project.title;
      if (modalProjectLead) modalProjectLead.textContent = project.lead;

      if (modalProjectActions) {
        const actions = [];
        if (project.liveUrl) {
          actions.push(
            `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="modal-btn-primary">Open Live App <i class="bi bi-arrow-up-right"></i></a>`
          );
        }
        if (project.githubUrl) {
          actions.push(
            `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="${project.liveUrl ? 'modal-btn-secondary' : 'modal-btn-primary'}"><i class="bi bi-github"></i> View Source Code</a>`
          );
        }
        modalProjectActions.innerHTML = actions.join('');
      }

      if (modalMetaStrip) {
        modalMetaStrip.innerHTML = project.meta
          .map((m) => `<div class="modal-meta-cell"><small>${m.label}</small><strong>${m.value}</strong></div>`)
          .join('');
      }

      if (modalProjectDescription) {
        modalProjectDescription.innerHTML = project.description.map((p) => `<p>${p}</p>`).join('');
      }

      if (modalProjectHighlights) {
        modalProjectHighlights.innerHTML = project.highlights.map((item) => `<li>${item}</li>`).join('');
      }

      if (modalProjectStack) {
        modalProjectStack.innerHTML = project.stack
          .map((tech) => `<span class="modal-stack-pill"><i class="bi ${tech.icon}"></i>${tech.name}</span>`)
          .join('');
      }

      if (modalPrevTitle) modalPrevTitle.textContent = prevProject.title;
      if (modalNextTitle) modalNextTitle.textContent = nextProject.title;

      if (modalScrollBody) {
        modalScrollBody.scrollTo({ top: 0, behavior: 'instant' });
        modalScrollBody.classList.remove('is-switching');
      }
    };

    if (animateSwitch && modalScrollBody && !prefersReducedMotion) {
      modalScrollBody.classList.add('is-switching');
      setTimeout(applyContent, 150);
    } else {
      applyContent();
    }
  }

  let modalHideTimer = null;

  function openProjectModal(projectId) {
    if (!modal) return;
    const idx = PROJECTS_DATA.findIndex((p) => p.id === projectId);
    if (idx === -1) return;

    if (modalHideTimer) {
      clearTimeout(modalHideTimer);
      modalHideTimer = null;
    }

    lastFocusedElement = document.activeElement;
    renderProjectModal(idx, false);

    // Un-hide, flush styles, then add the class so the open transition still
    // plays (the native hidden attr is the no-CSS fallback).
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    setPageInert(true);
    if (lenis) lenis.stop();
    void modal.offsetWidth;
    modal.classList.add('is-open');

    if (modalCloseBtn) modalCloseBtn.focus({ preventScroll: true });
  }

  function closeProjectModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    setPageInert(false);
    if (lenis) lenis.start();

    if (modalHideTimer) clearTimeout(modalHideTimer);
    modalHideTimer = setTimeout(() => {
      if (!modal.classList.contains('is-open')) modal.hidden = true;
    }, 380);

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus({ preventScroll: true });
    }
  }

  // Keyboard + screen-reader users activate the real button inside the heading;
  // mouse/touch users can click anywhere on the card.
  document.querySelectorAll('.bento-open').forEach((btn) => {
    const card = btn.closest('.bento-card');
    if (!card) return;
    btn.addEventListener('click', () => openProjectModal(card.dataset.projectId));
  });
  bentoCards.forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.bento-open')) return;
      openProjectModal(card.dataset.projectId);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);
  if (modalPrevBtn) modalPrevBtn.addEventListener('click', () => renderProjectModal(activeProjectIndex - 1, true));
  if (modalNextBtn) modalNextBtn.addEventListener('click', () => renderProjectModal(activeProjectIndex + 1, true));

  document.addEventListener('keydown', (e) => {
    if (!modal || !modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeProjectModal();
    if (e.key === 'ArrowLeft') renderProjectModal(activeProjectIndex - 1, true);
    if (e.key === 'ArrowRight') renderProjectModal(activeProjectIndex + 1, true);
  });

  // 6. Contact form — sends via FormSubmit (AJAX) with a mailto fallback
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (contactForm && formStatus) {
    const OWNER_EMAIL = 'sumailasherif@gmail.com';
    const FORM_ENDPOINT = `https://formsubmit.co/ajax/${OWNER_EMAIL}`;
    const submitBtn = contactForm.querySelector('.form-submit');
    const defaultBtnLabel = submitBtn ? submitBtn.innerHTML : '';

    const setStatus = (message, state = 'success') => {
      formStatus.classList.remove('is-error', 'is-pending');
      if (state === 'error') formStatus.classList.add('is-error');
      if (state === 'pending') formStatus.classList.add('is-pending');
      formStatus.textContent = message;
    };

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fname = document.getElementById('fname')?.value.trim() || '';
      const lname = document.getElementById('lname')?.value.trim() || '';
      const email = document.getElementById('email')?.value.trim() || '';
      const message = document.getElementById('message')?.value.trim() || '';
      const fullName = `${fname} ${lname}`.trim();

      if (!fname || !email || !message) {
        setStatus('Please fill in your name, email, and message.', 'error');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setStatus('Please enter a valid email address so I can reply.', 'error');
        return;
      }

      const openMailClient = () => {
        const subject = encodeURIComponent(`Portfolio message from ${fullName}`);
        const body = encodeURIComponent(`${message}\n\n— ${fullName}\n${email}`);
        window.location.href = `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`;
        setStatus('Opening your email client to finish sending — thank you!');
      };

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }
      setStatus('Sending your message...', 'pending');

      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: fullName,
            email,
            message,
            _subject: `Portfolio message from ${fullName}`,
            _template: 'table',
            _captcha: 'false',
          }),
        });
        let payload = null;
        try {
          payload = await response.json();
        } catch (_) {
          payload = null;
        }
        const succeeded = response.ok && payload && String(payload.success) !== 'false';
        if (!succeeded) throw new Error('Form service unavailable');

        setStatus("Message sent — thank you! I'll reply as soon as I can.");
        contactForm.reset();
      } catch (err) {
        openMailClient();
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = defaultBtnLabel;
        }
      }
    });
  }
})();
