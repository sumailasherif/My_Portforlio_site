(() => {
  const POSTS = [
    {
      id: 'software-factory-floor',
      featured: true,
      category: 'Tech',
      title: 'Building software that survives the factory floor',
      excerpt: 'What interning on ERP systems and building a WhatsApp maintenance bot for 1,700 workers taught me about shipping tools people actually use.',
      date: '18 Dec 2026',
      readTime: '5 min read',
      image: 'assets/img/rtknits.png',
      body: [
        'In class, software usually fails because of a syntax bug or a missed edge case in a test file. On a real factory floor, software fails for a much simpler reason: nobody has time to open a dashboard when a knitting machine just stopped.',
        'When we built our maintenance triage tool for RT Knits, the biggest shift was meeting workers where they already were — on WhatsApp, typing quick voice or text notes in whatever language came easiest in the moment.',
        '<h3>Keep the input effortless</h3>',
        'If reporting a broken machine takes six form fields and a login screen, people will just walk over and shout at the nearest technician. Let them send one plain message, parse the severity on the backend, and create the work order automatically.',
        '<blockquote>The best interface for a busy team is often no new interface at all.</blockquote>',
        '<h3>What I am carrying into my ERP internship</h3>',
        'Watching operations up close has made me far more respectful of boring, reliable software. Clear audit trails, fast load times, and human fallback checks beat clever demos every single day.'
      ]
    },
    {
      id: 'deenflow-prayers-deadlines',
      featured: false,
      category: 'Islam',
      title: 'Why I built DeenFlow to keep prayers and deadlines in one place',
      excerpt: 'Balancing computer science exams, a startup, and five daily prayers without treating faith like a separate calendar.',
      date: '12 Dec 2026',
      readTime: '4 min read',
      image: 'assets/img/preview-deenflow.png',
      body: [
        'For a long time I used one app for assignments, another for prayer times, and a notebook for Quran targets. The problem was obvious: whenever a week got busy, my task list won and everything else got pushed to "later tonight."',
        'I built DeenFlow so my day could be planned around Salah instead of squeezing Salah around my day.',
        '<h3>Structure protects sincerity</h3>',
        'Putting Fajr, Dhuhr, Asr, Maghrib, and Isha on the same timeline as coding sprints and classes changes how you see time. Suddenly a 90-minute block between Asr and Maghrib becomes a focused deep-work session instead of vague scrolling.',
        '<blockquote>When you anchor your schedule to what matters most, the rest of the day stops feeling frantic.</blockquote>',
        'It started as a tool just for myself, and seeing other students use it during Ramadan has been one of the most rewarding things I have shipped.'
      ]
    },
    {
      id: 'electric-delivery-unit-economics',
      featured: false,
      category: 'Business',
      title: 'What 100% electric delivery taught me about unit economics in Mauritius',
      excerpt: 'Running Grabbit Express from scratch: battery range, rider schedules, SME contracts, and why lean beats flashy.',
      date: '04 Dec 2026',
      readTime: '6 min read',
      image: 'assets/img/ventureslab.jpg',
      body: [
        'When you pitch a zero-carbon delivery startup, everyone loves the climate story. When you actually run it on a Tuesday afternoon in Mauritius, the only thing that keeps the bikes moving is whether each drop covers its cost.',
        'Starting Grabbit Express forced me to learn unit economics the practical way — tracking charge cycles, delivery density per neighborhood, and how many stops a rider can realistically make before peak traffic.',
        '<h3>Partnerships beat random one-off orders</h3>',
        'Our biggest turning point was signing steady B2B and SME delivery partners like Jamaa Digital Ventures. Predictable daily volume lets you plan routes cleanly instead of burning battery chasing scattered pickups.',
        'If you are building a student venture, get one paying partner who relies on you every week before you spend a single rupee on fancy branding.'
      ]
    },
    {
      id: 'solarskin-ventilated-walls',
      featured: false,
      category: 'Science',
      title: 'Ventilated solar walls: turning apartment heat into clean energy',
      excerpt: 'Notes from our 4-country SolarSkin team on emission factors, ESP32 sensors, and designing retrofits for dense cities.',
      date: '26 Nov 2026',
      readTime: '5 min read',
      image: 'assets/img/preview-solarskin.png',
      body: [
        'Most solar conversations focus on rooftops, which leaves out millions of people living in tall apartment blocks with tiny roof footprints and huge sunlit facades.',
        'With our 4-country Global Sustainability Challenge team, we explored ventilated solar wall retrofits — panels mounted with an air gap that both generate electricity and shade the concrete wall behind them.',
        '<h3>From hardware readings to clear numbers</h3>',
        'My part was building the public sensor dashboard and working through the emission factors and energy math. Turning raw ESP32 readings into something a city planner or resident can read in ten seconds taught me that good science still needs clear communication.'
      ]
    },
    {
      id: 'four-years-teaching-math',
      featured: false,
      category: 'Motivation',
      title: 'Four years of teaching math before university changed how I learn',
      excerpt: 'Staying patient when your path takes longer than planned, and why teaching in Ghana made me a sharper engineer.',
      date: '15 Nov 2026',
      readTime: '4 min read',
      image: 'assets/img/reading.jpg',
      body: [
        'Watching friends head straight into university while you wait and work is humbling. For four years after high school, I taught mathematics and computing back at my old school in Ghana.',
        'Looking back, those four years were not a delay — they were the foundation for everything I am doing today.',
        '<h3>If you cannot explain it simply, you do not own it yet</h3>',
        'Standing in front of junior high students who are convinced they are "bad at math" forces you to strip away jargon and find what actually clicks. Seeing 70% of them earn excellence marks in the national BECE exams taught me that consistency and belief outperform raw talent.',
        '<blockquote>Detours are rarely wasted time if you stay useful where you are planted.</blockquote>'
      ]
    },
    {
      id: 'feynman-technique-loudicles',
      featured: false,
      category: 'Tech',
      title: 'Using the Feynman technique to build Loudicles',
      excerpt: 'Why rereading lecture slides feels productive but fails in exams, and how active explanation exposes every gap.',
      date: '02 Nov 2026',
      readTime: '5 min read',
      image: 'assets/img/devconference.jpg',
      body: [
        'Every student knows the trap: you highlight three chapters, feel confident, and then blank out the second a tough question shows up.',
        'Richard Feynman had a simple fix — try explaining the topic out loud as if you were teaching a beginner. Wherever you stutter or hand-wave, that is the exact spot you do not understand yet.',
        'With Loudicles, my co-founder and I are turning that habit into a lightweight study loop that listens to your explanation and points straight to the missing piece.'
      ]
    },
    {
      id: 'barakah-small-consistent-habits',
      featured: false,
      category: 'Islam',
      title: 'Barakah in small, consistent habits',
      excerpt: 'A short reflection on why steady daily effort beats burnt-out all-nighters in both faith and engineering.',
      date: '21 Oct 2026',
      readTime: '3 min read',
      image: 'assets/img/maison.jpg',
      body: [
        'Student culture glorifies 3 a.m. grind sessions, but the work I am proudest of almost always came from quiet, repeatable 45-minute blocks done every day.',
        'In Islam, there is deep wisdom in the reminder that the most beloved deeds are those done consistently, even if they are small. One page of Quran a day, one clean commit a day, one honest check-in with family — over a year, those small bricks build a house.'
      ]
    },
    {
      id: 'hult-prize-student-pitches',
      featured: false,
      category: 'Business',
      title: 'Running Hult Prize on campus: what makes a student pitch land',
      excerpt: 'Five things I noticed watching teams move from rough slide decks to real customer conversations.',
      date: '09 Oct 2026',
      readTime: '5 min read',
      image: 'assets/img/bold.jpg',
      body: [
        'Directing Hult Prize at ALCHE has given me a front-row seat to dozens of student ideas. The difference between a team that stalls and a team that wins rarely comes down to who has the prettiest slides.',
        '<h3>Talk to ten real users before writing code</h3>',
        'The strongest teams walk into the room knowing the exact price a customer will pay, what workaround people currently use, and why the problem hurts enough to solve now. Everything else is just noise.'
      ]
    },
    {
      id: 'bias-credit-scoring-models',
      featured: false,
      category: 'Science',
      title: 'Spotting bias in credit scoring models before they ship',
      excerpt: 'Why high accuracy scores can still hide unfair outcomes, and how statistical checks help catch them early.',
      date: '28 Sep 2026',
      readTime: '6 min read',
      image: 'assets/img/zscore.png',
      body: [
        'A credit model can hit 92% accuracy on paper and still quietly lock out whole groups of reliable borrowers because of proxy features buried in historical data.',
        'Exploring algorithmic fairness alongside statistical tools like Z-score analysis made one thing clear to me: model evaluation is not finished when the loss curve flattens. You have to inspect who the errors fall on, not just how many errors exist.'
      ]
    }
  ];

  // State
  let activeCategory = 'All';
  let searchQuery = '';
  let visibleCount = 6;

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

  function openReader(postId) {
    const post = POSTS.find((p) => p.id === postId);
    if (!post || !readerOverlay) return;

    readerCategory.textContent = post.category;
    readerDate.textContent = post.date;
    readerReadTime.textContent = post.readTime;
    readerTitle.textContent = post.title;
    readerCover.src = post.image;
    readerCover.alt = post.title;
    readerContent.innerHTML = post.body
      .map((block) => (block.startsWith('<') ? block : `<p>${block}</p>`))
      .join('');

    readerOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeReader() {
    if (!readerOverlay) return;
    readerOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (readerCloseBtn) readerCloseBtn.addEventListener('click', closeReader);
  if (readerOverlay) {
    readerOverlay.addEventListener('click', (e) => {
      if (e.target === readerOverlay) closeReader();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeReader();
  });

  // Render Featured Post
  function renderFeatured() {
    const featured = POSTS.find((p) => p.featured) || POSTS[0];
    if (!featured || !featuredContainer) return;

    featuredContainer.innerHTML = `
      <article class="featured-card" data-post-id="${featured.id}" tabindex="0" role="button" aria-label="Read featured post: ${featured.title}">
        <img src="${featured.image}" alt="${featured.title}">
        <div class="featured-scrim" aria-hidden="true"></div>
        <div class="featured-content">
          <div class="featured-text">
            <div class="featured-eyebrow">
              <span class="pill-live">Featured</span>
              <span>${featured.category} &bull; ${featured.date} &bull; ${featured.readTime}</span>
            </div>
            <h1 class="featured-title">${featured.title}</h1>
            <p class="featured-excerpt">${featured.excerpt}</p>
          </div>
          <span class="featured-arrow" aria-hidden="true"><i class="bi bi-arrow-right"></i></span>
        </div>
      </article>
    `;

    const card = featuredContainer.querySelector('.featured-card');
    card.addEventListener('click', () => openReader(featured.id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openReader(featured.id);
      }
    });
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
      postsGrid.innerHTML = `<div class="empty-state">No posts matched "${searchQuery}". Try another topic or keyword.</div>`;
      if (loadMoreBtn) loadMoreBtn.classList.add('hidden');
      return;
    }

    const toShow = filtered.slice(0, visibleCount);
    postsGrid.innerHTML = toShow
      .map(
        (post) => `
        <article class="post-card" data-post-id="${post.id}" tabindex="0" role="button" aria-label="Read ${post.title}">
          <div class="post-thumb">
            <img src="${post.image}" alt="${post.title}" loading="lazy">
            <span class="post-cat-tag">${post.category}</span>
          </div>
          <div class="post-body">
            <div class="post-title-row">
              <h3 class="post-title">${post.title}</h3>
              <i class="bi bi-arrow-up-right post-title-arrow" aria-hidden="true"></i>
            </div>
            <p class="post-excerpt">${post.excerpt}</p>
            <div class="post-meta">
              <img src="assets/img/sherif-portrait-smile.jpg" alt="Sherif Sumaila" class="post-avatar">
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

    postsGrid.querySelectorAll('.post-card').forEach((card) => {
      const id = card.dataset.postId;
      card.addEventListener('click', () => openReader(id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openReader(id);
        }
      });
    });

    if (loadMoreBtn) {
      loadMoreBtn.classList.toggle('hidden', filtered.length <= visibleCount);
    }
  }

  // Filter Pills
  topicPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      activeCategory = pill.dataset.topic || 'All';
      visibleCount = 6;
      topicPills.forEach((p) => p.classList.toggle('active', p === pill));
      renderGrid();
    });
  });

  // Footer topic jump buttons
  document.querySelectorAll('[data-jump-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const topic = btn.dataset.jumpTopic;
      activeCategory = topic;
      visibleCount = 9;
      topicPills.forEach((p) => p.classList.toggle('active', p.dataset.topic === topic));
      renderGrid();
      document.getElementById('recentPosts')?.scrollIntoView({ behavior: 'smooth' });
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

  // Newsletter form
  const newsletterForm = document.getElementById('blogNewsletterForm');
  const newsletterEmail = document.getElementById('blogNewsletterEmail');
  const newsletterMsg = document.getElementById('blogNewsletterMsg');
  if (newsletterForm && newsletterEmail && newsletterMsg) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = newsletterEmail.value.trim();
      if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        newsletterMsg.style.color = '#fca5a5';
        newsletterMsg.textContent = 'Please enter a valid email address.';
        return;
      }
      newsletterMsg.style.color = '#b4f488';
      newsletterMsg.textContent = 'You are on the list — thanks for reading!';
      newsletterEmail.value = '';
    });
  }

  renderFeatured();
  renderGrid();
})();
