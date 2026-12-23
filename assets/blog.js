(() => {
  const POSTS = [
    {
      id: 'software-factory-floor',
      featured: true,
      category: 'Tech',
      title: 'Building software that survives the factory floor',
      excerpt: 'What interning on ERP systems and building a WhatsApp maintenance bot for 1,700 workers taught me about shipping tools people actually use.',
      date: '20 Dec 2026',
      readTime: '6 min read',
      image: 'assets/img/rtknits.webp',
      body: [
        'In computer science class, software usually breaks because of a missing semicolon, an unhandled null value, or an edge case you forgot to test. On a real factory floor, software fails for a much quieter reason: nobody has time to open it.',
        'When we built a maintenance triage tool for RT Knits during the CBBR & NATEC Innovation Cup, we were designing for a knitting facility with around 1,700 workers and hundreds of machines running across shifts. One maintenance coordinator was juggling calls, paper slips, and verbal reports all day. At first, our instinct as students was to design a sleek web dashboard with login screens, dropdowns, and asset ID forms.',
        'That idea lasted about ten minutes once we pictured a technician standing next to a loud, stopped knitting machine with grease on his hands.',
        '<h3>Meet people where they already type</h3>',
        'Every worker on the floor already knew how to send a WhatsApp message. They did not need another password to remember or another app to install. So we flipped the design: let workers send a quick message in English, French, or Mauritian Creole describing the fault, let a FastAPI backend parse the machine, rank the severity on a three-tier scale, and open a clean work order in PostgreSQL automatically.',
        '<blockquote>The best interface for a busy operations team is often no new interface at all.</blockquote>',
        '<h3>Why boring reliability beats clever demos</h3>',
        'Now, interning on-site with the ERP team at RT Knits, I see the same principle every morning. Production teams do not care which trendy framework powers a screen. They care whether the numbers match inventory, whether the page loads fast on a warehouse tablet, and whether there is a clear audit trail when something looks off.',
        'We used the same lesson when building Lekont for the NPCC National AI Startups Lab. Instead of pretending an AI model is 100% accurate on French and English invoices, we explicitly flagged low-confidence fields for a human to review in one click. Trust in operational software comes from honesty about uncertainty.',
        '<h3>The takeaway I keep in my notebook</h3>',
        'Before writing the first line of code on any project now, I ask two questions: what is the person holding in their hands when this problem happens, and what is the fewest number of taps it takes for them to move on with their day? If you get those two right, half the engineering battle is already won.'
      ]
    },
    {
      id: 'deenflow-prayers-deadlines',
      featured: false,
      category: 'Islam',
      title: 'Planning my day around Salah instead of squeezing Salah into my day',
      excerpt: 'Why I built DeenFlow as a CS student trying to balance exams, startups, and five daily prayers without burning out.',
      date: '15 Dec 2026',
      readTime: '5 min read',
      image: 'assets/img/preview-deenflow.webp',
      body: [
        'For most of my first year at university, my life lived in three separate places. My assignments and startup tasks sat in one app, my prayer times sat in another, and my Quran reading goals lived in a notebook I only remembered to open on Fridays.',
        'You can probably guess what happened whenever midterms or a pitch deadline hit. The task app screamed the loudest, so I kept telling myself I would pray in ten minutes, or catch up on my reading after finishing one more bug fix. By Isha, I was tired and frustrated with myself.',
        '<h3>Five natural anchors built into every day</h3>',
        'One evening it clicked that the five daily prayers were never meant to be interruptions to productive work — they are the rhythm that holds a day together. Between Fajr and sunrise is the quietest deep-work window on earth. Between Dhuhr and Asr is your main execution block. Between Maghrib and Isha is when you wrap up, reflect, and review.',
        '<blockquote>When you anchor your schedule to what matters most, the rest of the day stops feeling frantic.</blockquote>',
        '<h3>Building DeenFlow for myself first</h3>',
        'I built DeenFlow with TypeScript, Vite, and Supabase so I could see my classes, coding tasks, prayer windows, Quran targets, and Ramadan schedule on one calm screen. No ads, no bloated social feed, just a clean daily view that respects both your deen and your responsibilities.',
        'The funny thing is that protecting those five pauses actually made me get more done, not less. Stepping away from a broken piece of code to make wudu and pray for five minutes resets your head better than staring at the terminal for another hour ever will.'
      ]
    },
    {
      id: 'electric-delivery-unit-economics',
      featured: false,
      category: 'Business',
      title: 'What running a 100% electric delivery startup taught me about unit economics',
      excerpt: 'Lessons from founding Grabbit Express in Mauritius: battery range, rider schedules, B2B contracts, and why steady volume beats hype.',
      date: '06 Dec 2026',
      readTime: '6 min read',
      image: 'assets/img/blog-electric-delivery.webp',
      body: [
        'When you tell people you started a 100% electric last-mile delivery company in Mauritius, the first reaction is always excitement about sustainability. People love the zero-carbon story. And I genuinely care about UN SDGs 7 and 11 — that is why we chose electric bikes from day one.',
        'But on a rainy Tuesday afternoon, climate slogans do not pay for brake pads, rider wages, or battery swaps. Unit economics do.',
        '<h3>Every empty kilometer eats your margin</h3>',
        'Early on at Grabbit Express, we learned quickly that scattered one-off deliveries across opposite sides of the island look busy on paper while quietly draining both battery range and profit. A single poorly routed trip can wipe out the margin of three good deliveries.',
        'Inside the ALU Ventures Lab incubator, I spent weeks stripping our spreadsheet down to the basics: average distance per drop, battery range per charge, rider utilization per hour, and true cost per completed parcel.',
        '<h3>Why one steady B2B partner beats twenty random orders</h3>',
        'The real shift came when we focused on recurring SME partnerships — becoming the official delivery partner for Jamaa Digital Ventures (jamaastore.com) and working directly with local merchants. Predictable daily pickups let us batch routes cleanly and promise reliable turnaround times without burning out our riders.',
        '<blockquote>A startup is not real when the logo is finished. It is real when a customer gets annoyed if you show up ten minutes late.</blockquote>',
        '<h3>Advice to other student founders</h3>',
        'Do not spend three months perfecting a pitch deck before delivering your first twenty orders yourself. Nothing teaches you pricing, customer trust, and operations faster than actually carrying the package, dealing with a late vendor, and reconciling the cash at the end of the week.'
      ]
    },
    {
      id: 'solarskin-ventilated-walls',
      featured: false,
      category: 'Science',
      title: 'Ventilated solar walls: turning apartment heat into clean energy',
      excerpt: 'Behind the physics, ESP32 sensor data, and emission math from our 4-country SolarSkin team in the Global Sustainability Challenge.',
      date: '27 Nov 2026',
      readTime: '5 min read',
      image: 'assets/img/preview-solarskin.webp',
      body: [
        'Whenever clean energy for cities comes up, almost everyone points to rooftops. That works well for standalone houses, but walk through any dense city and look up: tall apartment blocks have tiny roofs and massive concrete walls baking in the sun all afternoon.',
        'That observation became the starting point for SolarSkin, our 4-country project for the Global Sustainability Challenge 2026-27.',
        '<h3>Two problems solved by one air gap</h3>',
        'Mounting solar panels directly flush against a wall traps heat, which lowers panel efficiency and bakes the building. By mounting ventilated solar panels with a deliberate air gap off the facade, warm air rises naturally through the channel behind the panel. The wall stays shaded — cutting indoor cooling demand — while the panels stay cooler and generate cleaner electricity.',
        '<h3>Turning raw sensor data into something people understand</h3>',
        'My role on the team was building the public React and TypeScript sensor dashboard and working through the emission factors and energy statistics. Connecting ESP32 sensor readings to real grid emission factors taught me something important about applied science: numbers in a CSV file rarely convince anyone on their own.',
        '<blockquote>Good engineering needs good translation. If a resident cannot understand the impact in ten seconds, the dashboard is not done yet.</blockquote>',
        'Working across four time zones with teammates from different disciplines also reminded me that climate engineering is never just hardware or just software — it lives at the intersection of physics, economics, and human comfort.'
      ]
    },
    {
      id: 'four-years-teaching-math',
      featured: false,
      category: 'Motivation',
      title: 'Four years of teaching math before university was never wasted time',
      excerpt: 'What waiting, teaching in Ghana, and watching 70% of my students hit BECE excellence taught me about patience and mastery.',
      date: '16 Nov 2026',
      readTime: '5 min read',
      image: 'assets/img/blog-classroom-math.webp',
      body: [
        'After finishing high school in Ghana, I did not walk straight into a university lecture hall. For four years, I went back to my alma mater — the African American Islamic Institute — and later Great Eagle Nest Academy, teaching mathematics and computing to junior high students.',
        'If I am being completely honest, there were evenings when watching peers post graduation photos while I was still marking exercise books stung a little. It is easy to convince yourself that you are falling behind when your timeline does not match everyone else’s.',
        '<h3>Teaching strips away fake understanding</h3>',
        'Standing in front of a room full of teenagers who have already decided they are "not math people" is the toughest communication bootcamp you can ask for. You cannot hide behind big words. If a student still looks confused after you explain fractions twice, the problem is your explanation, not their brain.',
        'Over those years, we turned math skeptics into confident problem-solvers, and 70% of my students achieved excellence in the national BECE examinations. Along the way, I earned a full scholarship to study Computer Science at ALCHE in Mauritius.',
        '<blockquote>Detours are rarely wasted time if you stay useful where you are planted.</blockquote>',
        '<h3>Why I still feel like a teacher when I code</h3>',
        'Those four years gave me patience when debugging, clarity when pitching investors, and empathy when mentoring younger students through Beta Mentor Africa and ALX Ghana. Whatever season you are stuck in right now, treat it seriously — the skills you build while waiting are usually the exact ones you will need when the door finally opens.'
      ]
    },
    {
      id: 'feynman-technique-loudicles',
      featured: false,
      category: 'Tech',
      title: 'Why passive studying fails — and how we are building Loudicles around the Feynman technique',
      excerpt: 'Highlighting lecture slides feels productive until exam day. Here is why active explanation changes how you learn.',
      date: '04 Nov 2026',
      readTime: '5 min read',
      image: 'assets/img/blog-study-notes.webp',
      body: [
        'Almost every university student knows the illusion of competence: you read a chapter twice, highlight half the page in bright yellow, nod along to a YouTube video, and walk into the exam hall feeling ready — only to freeze on the very first open-ended question.',
        'Recognition is not understanding. Seeing a formula and saying "oh yeah, I remember that" uses a completely different mental muscle than reconstructing the idea from scratch.',
        '<h3>The Feynman rule</h3>',
        'Physicist Richard Feynman had a simple test: take a blank sheet of paper and explain the concept as if you were teaching it to a twelve-year-old. Every time you reach for jargon or start hand-waving, you have just uncovered a gap in your own thinking.',
        '<h3>Turning a study habit into a product</h3>',
        'That is what pushed my co-founder and me to start Loudicles. Instead of feeding students another endless deck of static flashcards, we want an AI-assisted study loop that asks you to explain a topic in your own words, listens for where your logic gets fuzzy, and nudges you right back to the exact concept you missed.',
        '<blockquote>If a learning tool makes studying feel effortless, check whether it is actually making you think.</blockquote>',
        'Building EdTech as a student has one unfair advantage: we test every feature on our own toughest computer science courses the night before real quizzes.'
      ]
    },
    {
      id: 'barakah-small-consistent-habits',
      featured: false,
      category: 'Islam',
      title: 'Barakah in small, consistent habits',
      excerpt: 'Why steady daily effort beats 3 a.m. burnout sprints in both faith and software engineering.',
      date: '22 Oct 2026',
      readTime: '4 min read',
      image: 'assets/img/blog-morning-habits.webp',
      body: [
        'Tech and startup culture loves dramatic stories about 24-hour hackathons and sleeping under desks. I have pulled my share of late nights before pitch deadlines, and I can tell you from experience: most of the code you write at 3 a.m. ends up getting rewritten at 10 a.m.',
        'What actually builds skill, character, and peace of mind is far quieter.',
        '<h3>The most beloved deeds are the consistent ones</h3>',
        'There is a prophetic teaching I come back to almost every week: the most beloved deeds to Allah are those done consistently, even if they are small. That single sentence cuts straight through perfectionism.',
        'You do not need a four-hour burst of inspiration to stay close to the Quran — two focused pages after Fajr every single day will carry you further than a rare marathon session once a month. The exact same rule applies to learning Python, lifting a business off the ground, or checking in on your parents.',
        '<blockquote>Consistency compounds quietly until one day people call it talent.</blockquote>',
        'When I feel overwhelmed by everything on my plate — classes, RT Knits, Grabbit Express, Hult Prize — I shrink the goal down to the smallest honest step I can repeat tomorrow without burning out. Barakah lives in that steadiness.'
      ]
    },
    {
      id: 'hult-prize-student-pitches',
      featured: false,
      category: 'Business',
      title: 'Directing Hult Prize on campus: five things that make a student pitch actually land',
      excerpt: 'Notes from running a 5-session masterclass series and mentoring student founders at ALCHE.',
      date: '10 Oct 2026',
      readTime: '5 min read',
      image: 'assets/img/blog-student-pitch.webp',
      body: [
        'Serving as Campus Director for Hult Prize at ALCHE this year has put me in the room with dozens of ambitious student teams. Watching teams move from a rough hallway idea to standing in front of judges has made a few patterns painfully clear.',
        '<h3>1. Talk to ten real users before touching Figma</h3>',
        'The strongest teams walk into a pitch with direct quotes from people who actually experience the problem. Judges can spot in thirty seconds whether a team talked to real customers or just invented a persona in their dorm room.',
        '<h3>2. Know your one ugly number</h3>',
        'Every early business has a hard constraint — delivery cost, customer acquisition, regulation, or supply chain. Do not hide it. Name it clearly and explain how you plan to test your way around it. Honesty builds instant credibility.',
        '<h3>3. Drop the buzzwords</h3>',
        'Saying "we are leveraging AI to revolutionize the ecosystem" tells a judge nothing. Saying "we cut invoice reconciliation time for small Mauritian shops from four hours to twenty minutes" makes everyone lean forward.',
        '<blockquote>Clarity is the rarest competitive advantage in a pitch room.</blockquote>',
        'Organizing our 5-session masterclass series and Entrepreneurs Connect with Anzisha reminded me how much talent is sitting on African campuses right now — most teams just need honest feedback and a push to test in the real world earlier.'
      ]
    },
    {
      id: 'bias-credit-scoring-models',
      featured: false,
      category: 'Science',
      title: 'Why 92% accuracy can still be unfair: notes on algorithmic bias in credit scoring',
      excerpt: 'Exploring why model evaluation is never finished when the loss curve flattens, and how statistical checks expose hidden gaps.',
      date: '29 Sep 2026',
      readTime: '6 min read',
      image: 'assets/img/blog-analytics-charts.webp',
      body: [
        'When you train your first machine learning classifier, it is tempting to celebrate the moment your test accuracy crosses 90%. In a toy dataset, that number feels like victory. In credit scoring, that single number can hide serious harm.',
        'While researching algorithmic bias in credit scoring — and exploring African AI policy with Divas in AI — I started looking closely at how historical lending data quietly encodes old inequalities.',
        '<h3>Proxy features sneak through the back door</h3>',
        'You can delete gender or ethnicity from a dataset and still end up with a biased model. Postal codes, device types, or informal income patterns often act as proxies for the very attributes you removed. If a group was historically under-lent to, the training labels themselves reflect past gatekeeping rather than true repayment ability.',
        '<h3>Look at who the errors fall on</h3>',
        'Even simpler statistical tools — like the Z-score student performance analyzer I built in Python — teach a useful habit: never stop at the class average. Inspect the tails, check the distribution, and ask which subgroups carry the false negatives.',
        '<blockquote>An accurate average is cold comfort to the person stuck inside the model’s blind spot.</blockquote>',
        'As AI spreads into banking, hiring, and education across Africa, we need engineers who treat fairness checks as standard engineering hygiene — right alongside unit tests and security reviews.'
      ]
    }
  ];

  // State
  let activeCategory = 'All';
  let searchQuery = '';
  let visibleCount = 6;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const BASE_TITLE = document.title;

  const featuredContainer = document.getElementById('featuredPost');
  const postsGrid = document.getElementById('postsGrid');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const searchInput = document.getElementById('blogSearch');
  const topicPills = document.querySelectorAll('.topic-pill');

  // Reader modal elements
  const readerOverlay = document.getElementById('readerOverlay');
  const readerCloseBtn = document.getElementById('readerCloseBtn');
  const readerCategory = document.getElementById('readerCategory');
  const readerDate = document.getElementById('readerDate');
  const readerReadTime = document.getElementById('readerReadTime');
  const readerTitle = document.getElementById('readerTitle');
  const readerCover = document.getElementById('readerCover');
  const readerContent = document.getElementById('readerContent');

  // While the reader is open, make the rest of the page inert (focus trap + AT)
  const pageRegions = [
    document.querySelector('header.site-header'),
    document.querySelector('main'),
    document.getElementById('floatingTopBtn'),
  ].filter(Boolean);

  function setPageInert(isInert) {
    pageRegions.forEach((el) => {
      el.inert = isInert;
    });
  }

  let lastFocusedElement = null;
  let readerHideTimer = null;
  const FALLBACK_FOCUS = () => featuredContainer?.querySelector('.card-open') || searchInput || null;

  function postHash(id) {
    return `#post/${id}`;
  }

  function getPostIdFromLocation() {
    const match = window.location.hash.match(/^#post\/([a-z0-9-]+)$/i);
    if (!match) return null;
    const id = match[1].toLowerCase();
    return POSTS.some((p) => p.id === id) ? id : null;
  }

  function renderReaderContent(post) {
    readerCategory.textContent = post.category;
    readerDate.textContent = post.date;
    readerReadTime.textContent = post.readTime;
    readerTitle.textContent = post.title;
    readerCover.src = post.image;
    readerCover.alt = post.title;
    // Only trusted, hard-coded post bodies are ever inserted as HTML
    readerContent.innerHTML = post.body
      .map((block) => (block.startsWith('<') ? block : `<p>${block}</p>`))
      .join('');
  }

  function openReader(postId, options = {}) {
    const fromHistory = Boolean(options.fromHistory);
    const post = POSTS.find((p) => p.id === postId);
    if (!post || !readerOverlay) return;

    const wasOpen = readerOverlay.classList.contains('open');
    renderReaderContent(post);

    if (!wasOpen) {
      if (readerHideTimer) {
        clearTimeout(readerHideTimer);
        readerHideTimer = null;
      }
      lastFocusedElement = fromHistory ? null : document.activeElement;
      // Un-hide first, flush styles, then add the class so the sheet can still animate
      readerOverlay.hidden = false;
      void readerOverlay.offsetWidth;
      readerOverlay.classList.add('open');
      readerOverlay.setAttribute('aria-hidden', 'false');
      readerOverlay.scrollTop = 0;
      document.body.style.overflow = 'hidden';
      setPageInert(true);
    }

    const targetHash = postHash(post.id);
    if (window.location.hash !== targetHash) {
      if (fromHistory) {
        window.history.replaceState({ postId: post.id }, '', targetHash);
      } else {
        window.history.pushState({ postId: post.id }, '', targetHash);
      }
    }

    document.title = `${post.title} | Sherif Mohammed Sumaila`;
    requestAnimationFrame(() => {
      if (readerCloseBtn) readerCloseBtn.focus({ preventScroll: true });
    });
  }

  function closeReader(options = {}) {
    const fromHistory = Boolean(options.fromHistory);
    if (!readerOverlay || !readerOverlay.classList.contains('open')) return;

    readerOverlay.classList.remove('open');
    readerOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setPageInert(false);
    document.title = BASE_TITLE;

    if (readerHideTimer) clearTimeout(readerHideTimer);
    readerHideTimer = setTimeout(() => {
      if (!readerOverlay.classList.contains('open')) readerOverlay.hidden = true;
    }, 300);

    const isDeepLinked = Boolean(getPostIdFromLocation());
    if (!fromHistory && window.history.state && window.history.state.postId) {
      // Pop our own pushed entry; popstate/hashchange then cleans up the URL.
      window.history.back();
    } else if (isDeepLinked) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }

    const focusTarget = lastFocusedElement && document.contains(lastFocusedElement)
      ? lastFocusedElement
      : FALLBACK_FOCUS();
    lastFocusedElement = null;
    if (focusTarget && typeof focusTarget.focus === 'function') {
      focusTarget.focus({ preventScroll: true });
    }
  }

  function syncReaderWithLocation() {
    const id = getPostIdFromLocation();
    const isOpen = Boolean(readerOverlay && readerOverlay.classList.contains('open'));
    if (id && !isOpen) {
      openReader(id, { fromHistory: true });
    } else if (!id && isOpen) {
      closeReader({ fromHistory: true });
    }
  }

  if (readerCloseBtn) readerCloseBtn.addEventListener('click', () => closeReader());
  if (readerOverlay) {
    readerOverlay.setAttribute('aria-hidden', 'true');
    readerOverlay.addEventListener('click', (e) => {
      if (e.target === readerOverlay) closeReader();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeReader();
  });
  window.addEventListener('popstate', syncReaderWithLocation);
  window.addEventListener('hashchange', syncReaderWithLocation);

  function bindCardButtons(container) {
    if (!container) return;
    container.querySelectorAll('.card-open').forEach((btn) => {
      btn.addEventListener('click', () => openReader(btn.dataset.postId));
    });
  }

  // Render Featured Post
  function renderFeatured() {
    const featured = POSTS.find((p) => p.featured) || POSTS[0];
    if (!featured || !featuredContainer) return;

    featuredContainer.innerHTML = `
      <article class="featured-card">
        <img src="${featured.image}" alt="${featured.title}" decoding="async" fetchpriority="high">
        <div class="featured-scrim" aria-hidden="true"></div>
        <div class="featured-content">
          <div class="featured-text">
            <div class="featured-eyebrow">
              <span class="pill-live">Featured</span>
              <span>${featured.category} &bull; ${featured.date} &bull; ${featured.readTime}</span>
            </div>
            <h1 class="featured-title"><button type="button" class="card-open featured-open" data-post-id="${featured.id}" aria-haspopup="dialog">${featured.title}</button></h1>
            <p class="featured-excerpt">${featured.excerpt}</p>
          </div>
          <span class="featured-arrow" aria-hidden="true"><i class="bi bi-arrow-right"></i></span>
        </div>
      </article>
    `;

    bindCardButtons(featuredContainer);

    const featuredCard = featuredContainer.querySelector('.featured-card');
    if (featuredCard) {
      featuredCard.addEventListener('click', (e) => {
        if (e.target.closest('.card-open')) return;
        openReader(featured.id);
      });
    }
  }

  // Render Posts Grid
  function renderGrid() {
    if (!postsGrid) return;

    const query = searchQuery.trim().toLowerCase();
    const filtered = POSTS.filter((post) => {
      const catMatch = activeCategory === 'All' || post.category === activeCategory;
      const textMatch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query);
      return catMatch && textMatch;
    });

    if (filtered.length === 0) {
      postsGrid.innerHTML = '';
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = `No posts matched "${searchQuery.trim()}". Try another topic or keyword.`;
      postsGrid.appendChild(empty);
      if (loadMoreBtn) loadMoreBtn.classList.add('hidden');
      return;
    }

    const toShow = filtered.slice(0, visibleCount);
    postsGrid.innerHTML = toShow
      .map(
        (post) => `
        <article class="post-card">
          <div class="post-thumb">
            <img src="${post.image}" alt="${post.title}" loading="lazy" decoding="async">
            <span class="post-cat-tag">${post.category}</span>
          </div>
          <div class="post-body">
            <div class="post-title-row">
              <h3 class="post-title"><button type="button" class="card-open post-open" data-post-id="${post.id}" aria-haspopup="dialog">${post.title}</button></h3>
              <i class="bi bi-arrow-up-right post-title-arrow" aria-hidden="true"></i>
            </div>
            <p class="post-excerpt">${post.excerpt}</p>
            <div class="post-meta">
              <img src="assets/img/sherif-portrait-smile.webp" alt="" width="900" height="900" loading="lazy" decoding="async" class="post-avatar">
              <span class="post-author-name">Sherif Sumaila</span>
              <span>&bull;</span>
              <span>${post.date}</span>
              <span>&bull;</span>
              <span>${post.readTime}</span>
            </div>
          </div>
        </article>
      `
      )
      .join('');

    bindCardButtons(postsGrid);

    if (loadMoreBtn) {
      loadMoreBtn.classList.toggle('hidden', filtered.length <= visibleCount);
    }
  }

  function setActiveTopic(topic) {
    activeCategory = topic;
    topicPills.forEach((p) => {
      const isActive = p.dataset.topic === topic;
      p.classList.toggle('active', isActive);
      p.setAttribute('aria-pressed', String(isActive));
    });
  }

  // Filter Pills
  topicPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      setActiveTopic(pill.dataset.topic || 'All');
      visibleCount = 6;
      renderGrid();
    });
  });

  // Footer topic jump buttons
  document.querySelectorAll('[data-jump-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveTopic(btn.dataset.jumpTopic);
      visibleCount = 9;
      renderGrid();
      document.getElementById('recentPosts')?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  });

  // Search Input
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      visibleCount = 9;
      renderGrid();
    });
  }

  // Load More
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      visibleCount += 6;
      renderGrid();
    });
  }

  // Newsletter form — sends via FormSubmit (AJAX)
  const newsletterForm = document.getElementById('blogNewsletterForm');
  const newsletterEmail = document.getElementById('blogNewsletterEmail');
  const newsletterMsg = document.getElementById('blogNewsletterMsg');
  if (newsletterForm && newsletterEmail && newsletterMsg) {
    const subscribeBtn = newsletterForm.querySelector('.btn-subscribe');
    const defaultBtnLabel = subscribeBtn ? subscribeBtn.textContent : 'Subscribe';

    newsletterForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const val = newsletterEmail.value.trim();
      if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        newsletterMsg.style.color = '#fca5a5';
        newsletterMsg.textContent = 'Please enter a valid email address.';
        return;
      }

      if (subscribeBtn) {
        subscribeBtn.disabled = true;
        subscribeBtn.textContent = 'Subscribing...';
      }
      newsletterMsg.style.color = '#d4d4d8';
      newsletterMsg.textContent = 'Adding you to the list...';

      try {
        const response = await fetch('https://formsubmit.co/ajax/sumailasherif@gmail.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            email: val,
            _subject: 'New blog newsletter subscriber',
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
        if (!(response.ok && payload && String(payload.success) !== 'false')) {
          throw new Error('Subscription service unavailable');
        }
        newsletterMsg.style.color = '#b4f488';
        newsletterMsg.textContent = 'Thanks for subscribing — occasional posts only, no spam.';
        newsletterEmail.value = '';
      } catch (err) {
        newsletterMsg.style.color = '#fca5a5';
        newsletterMsg.textContent = "Couldn't subscribe right now — email sumailasherif@gmail.com and I'll add you.";
      } finally {
        if (subscribeBtn) {
          subscribeBtn.disabled = false;
          subscribeBtn.textContent = defaultBtnLabel;
        }
      }
    });
  }

  renderFeatured();
  renderGrid();

  // Open a post directly when arriving via a shared #post/<id> link
  const initialPostId = getPostIdFromLocation();
  if (initialPostId) openReader(initialPostId, { fromHistory: true });
})();
