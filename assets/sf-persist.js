(function () {
  const FOCUS_KEY = 'shir_fahm_desktop_view';

  // فهرست متمرکز کتاب‌ها و درس‌ها — برای افزودن درس جدید کافی است یک آیتم به این آرایه اضافه شود
  const SUBJECTS = [
    {
      id: 'riazi8',
      grade: 8,
      title: 'ریاضی هشتم',
      shortTitle: 'ریاضی',
      listLabel: 'فصل‌های ریاضی هشتم',
      dir: 'riazi8',
      storagePrefix: 'riazi8_done_ch',
      icon: 'math',
      barClass: '',
      items: [
        { n: 1, title: 'عددهای صحیح و گویا', file: 'chapter1.html' },
        { n: 2, title: 'عددهای اول', file: 'chapter2.html' },
        { n: 3, title: 'چندضلعی‌ها', file: 'chapter3.html' },
        { n: 4, title: 'جبر و معادله', file: 'chapter4.html' },
        { n: 5, title: 'بردار و مختصات', file: 'chapter5.html' },
        { n: 6, title: 'مثلث', file: 'chapter6.html' },
        { n: 7, title: 'توان و جذر', file: 'chapter7.html' },
        { n: 8, title: 'آمار و احتمال', file: 'chapter8.html' },
        { n: 9, title: 'دایره', file: 'chapter9.html' }
      ],
      extraLinks: []
    },
    {
      id: 'arabi8',
      grade: 8,
      title: 'عربی هشتم',
      shortTitle: 'عربی',
      listLabel: 'درس‌های عربی هشتم',
      dir: 'arabi8',
      storagePrefix: 'arabi8_done_ch',
      icon: 'arabi',
      barClass: 'arabi',
      items: [
        { n: 1, title: 'مُراجَعَةُ الصَّفِّ السّابِعِ', file: 'lesson1.html' },
        { n: 2, title: 'أَهَمِّيَّةُ اللُّغَةِ العَرَبِيَّةِ', file: 'lesson2.html' },
        { n: 3, title: 'مِهْنَتُكَ فِي المُسْتَقْبَلِ', file: 'lesson3.html' },
        { n: 4, title: 'التَّجْرِبَةُ الجَديدَةُ', file: 'lesson4.html' },
        { n: 5, title: 'الصَّداقَةُ', file: 'lesson5.html' },
        { n: 6, title: 'فِي السَّفَرِ', file: 'lesson6.html' },
        { n: 7, title: 'أَرضُ اللهِ واسِعَةٌ', file: 'lesson7.html' },
        { n: 8, title: 'الِاعْتِمادُ عَلَی النَّفْسِ', file: 'lesson8.html' },
        { n: 9, title: 'السَّفْرَةُ العِلْمِيَّةُ', file: 'lesson9.html' },
        { n: 10, title: 'المَراقِدُ الدّينِيَّةُ', file: 'lesson10.html' }
      ],
      extraLinks: [
        { title: 'جدول افعال عربی', shortTitle: 'افعال', href: 'index.html#verbs-table', icon: 'table' }
      ]
    },
    {
      id: 'arabi9',
      grade: 9,
      title: 'عربی نهم',
      shortTitle: 'عربی ۹',
      listLabel: 'درس‌های عربی نهم',
      dir: 'arabi9',
      storagePrefix: 'arabi9_done_ch',
      icon: 'arabi',
      barClass: 'arabi',
      items: [
        { n: 1, title: 'أَهْلاً وَ سَهْلاً بِالْخَريفِ', file: 'lesson1.html' },
        { n: 2, title: 'اَلْعُبورُ الْآمِنُ', file: 'lesson2.html' },
        { n: 3, title: 'جِسْرُ الصَّداقَةِ', file: 'lesson3.html' },
        { n: 4, title: 'سَفینَةُ الطُّلّابِ', file: 'lesson4.html' },
        { n: 5, title: 'حَیَواناتُ الْغابَةِ', file: 'lesson5.html' },
        { n: 6, title: 'مَدْرَسَةُ الْقَرْیَةِ', file: 'lesson6.html' },
        { n: 7, title: 'مُخْتَبَرُ إدیسون', file: 'lesson7.html' },
        { n: 8, title: 'مَکَّةُ الْمُکَرَّمَةُ', file: 'lesson8.html' },
        { n: 9, title: 'تَأثیرُ الْأَلوانِ', file: 'lesson9.html' },
        { n: 10, title: 'رِسالَةُ الشَّهیدِ سُلَیماني', file: 'lesson10.html' }
      ],
      extraLinks: [
        { title: 'مرجع قواعد و افعال نهم', shortTitle: 'قواعد ۹', href: 'index.html#verbs-table', icon: 'table' }
      ]
    }
  ];

  // در صورت تعریف کتاب‌های بیشتر توسط صفحات بعدی، می‌توان آن را روی window.SF_EXTRA_SUBJECTS قرار داد
  if (Array.isArray(window.SF_EXTRA_SUBJECTS)) {
    window.SF_EXTRA_SUBJECTS.forEach(s => {
      if (s && s.id && !SUBJECTS.some(x => x.id === s.id)) SUBJECTS.push(s);
    });
  }

  const ICONS = {
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10"/></svg>',
    math: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 7h8M8 12h3M15 12h1M8 16h3M15 16h1"/></svg>',
    arabi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16M4 10h12M4 15h8"/><path d="M16 14l4 4m0-4-4 4"/></svg>',
    table: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/></svg>',
    slides: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    notes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg>',
    lab: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-3.5L14 8V2"/><path d="M8.5 2h7M7 15h10"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
    expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>'
  };

  function toFa(n) {
    return String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
  }

  function getDoneSet(subject) {
    const done = new Set();
    subject.items.forEach(item => {
      if (localStorage.getItem(subject.storagePrefix + item.n) === '1') done.add(item.n);
    });
    return done;
  }

  function getProgressMap() {
    const map = {};
    let totalDone = 0;
    let totalItems = 0;
    SUBJECTS.forEach(s => {
      const done = getDoneSet(s);
      map[s.id] = done;
      totalDone += done.size;
      totalItems += s.items.length;
    });
    return { map, totalDone, totalItems };
  }

  function getPageContext() {
    const path = location.pathname;
    const body = document.body;
    const currentSubject = SUBJECTS.find(s => new RegExp(`/${s.dir}(/|$)`).test(path)) || null;
    const isLesson = body.classList.contains('ma-lesson') || body.classList.contains('ar-lesson') || Boolean(document.getElementById('view-lab'));
    const isMathLesson = body.classList.contains('ma-lesson');
    const isArabiLesson = body.classList.contains('ar-lesson');
    const isHome = body.classList.contains('ui-home') || !currentSubject;
    const ch = Number(body.dataset.ch || 0);
    const base = currentSubject ? '../' : '';
    return {
      currentSubject,
      inRiazi: currentSubject?.id === 'riazi8',
      inArabi: currentSubject?.id === 'arabi8' || currentSubject?.id === 'arabi9',
      isLesson,
      isMathLesson,
      isArabiLesson,
      isHome,
      ch,
      base
    };
  }

  function syncFocusButtons() {
    const active = document.body.classList.contains('sf-desktop-mode');
    document.querySelectorAll('[data-sf-desktop]').forEach(btn => {
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      const label = btn.querySelector('.sf-btn-label');
      if (label) label.textContent = active ? 'نمایش فهرست' : 'تمرکز';
    });
  }

  function toggleFocusMode() {
    const next = !document.body.classList.contains('sf-desktop-mode');
    document.body.classList.toggle('sf-desktop-mode', next);
    localStorage.setItem(FOCUS_KEY, next ? '1' : '0');
    syncFocusButtons();
  }

  function syncHomeAndBookProgress() {
    const { map, totalDone, totalItems } = getProgressMap();
    const mathDone = map.riazi8 || new Set();
    const arabiDone = map.arabi8 || new Set();
    const arabi9Done = map.arabi9 || new Set();

    const grade8Done = mathDone.size + arabiDone.size;
    const grade8Total = 19;
    const grade9Done = arabi9Done.size;
    const grade9Total = 10;

    document.querySelectorAll('[data-sf-math-count]').forEach(el => { el.textContent = `${toFa(mathDone.size)} از ${toFa(9)}`; });
    document.querySelectorAll('[data-sf-arabi-count]').forEach(el => { el.textContent = `${toFa(arabiDone.size)} از ${toFa(10)}`; });
    document.querySelectorAll('[data-sf-arabi9-count]').forEach(el => { el.textContent = `${toFa(arabi9Done.size)} از ${toFa(10)}`; });
    document.querySelectorAll('[data-sf-math-bar]').forEach(el => { el.style.width = `${Math.round((mathDone.size / 9) * 100)}%`; });
    document.querySelectorAll('[data-sf-arabi-bar]').forEach(el => { el.style.width = `${Math.round((arabiDone.size / 10) * 100)}%`; });
    document.querySelectorAll('[data-sf-arabi9-bar]').forEach(el => { el.style.width = `${Math.round((arabi9Done.size / 10) * 100)}%`; });

    document.querySelectorAll('[data-sf-grade8-count]').forEach(el => { el.textContent = `${toFa(grade8Done)} از ${toFa(grade8Total)}`; });
    document.querySelectorAll('[data-sf-grade8-bar]').forEach(el => { el.style.width = `${Math.round((grade8Done / grade8Total) * 100)}%`; });
    document.querySelectorAll('[data-sf-grade9-count]').forEach(el => { el.textContent = `${toFa(grade9Done)} از ${toFa(grade9Total)}`; });
    document.querySelectorAll('[data-sf-grade9-bar]').forEach(el => { el.style.width = `${Math.round((grade9Done / grade9Total) * 100)}%`; });

    document.querySelectorAll('[data-sf-total-count]').forEach(el => {
      el.textContent = `${toFa(SUBJECTS.length)} کتاب · ${toFa(totalDone)} از ${toFa(totalItems)}`;
    });

    document.querySelectorAll('[data-sf-done-math]').forEach(el => {
      el.classList.toggle('done', mathDone.has(Number(el.dataset.sfDoneMath)));
    });
    document.querySelectorAll('[data-sf-done-arabi]').forEach(el => {
      el.classList.toggle('done', arabiDone.has(Number(el.dataset.sfDoneArabi)));
    });
    document.querySelectorAll('[data-sf-done-arabi9]').forEach(el => {
      el.classList.toggle('done', arabi9Done.has(Number(el.dataset.sfDoneArabi9)));
    });

    if (document.body.classList.contains('ui-arabi')) {
      const activeArDone = /\/arabi9(\/|$)/.test(location.pathname) ? arabi9Done : arabiDone;
      document.querySelectorAll('.chapters-grid .chapter-card').forEach((card, idx) => {
        const n = idx + 1;
        if (n <= 10 && activeArDone.has(n) && !card.querySelector('.done-badge')) {
          const numEl = card.querySelector('.ch-num');
          if (numEl) {
            const b = document.createElement('span');
            b.className = 'done-badge';
            b.textContent = ' · مرور شده';
            numEl.after(b);
          }
        }
      });
    }
  }

  function buildSidebar(ctx) {
    if (document.querySelector('.sf-sidebar')) return;
    const { map } = getProgressMap();

    const renderSubjectLink = (s) => {
      const done = map[s.id];
      const active = ctx.currentSubject?.id === s.id && !ctx.isLesson;
      return `
        <a class="sf-side-link ${active ? 'active' : ''}" href="${ctx.base}${s.dir}/index.html" ${active ? 'aria-current="page"' : ''}>
          <span class="sf-side-link-main">${ICONS[s.icon] || ICONS.book}<span>${s.title}</span></span>
          <span class="sf-side-count">${toFa(done.size)}/${toFa(s.items.length)}</span>
        </a>
      `;
    };
    const grade8Subjects = SUBJECTS.filter(s => s.grade === 8);
    const grade9Subjects = SUBJECTS.filter(s => s.grade === 9);
    const otherSubjects = SUBJECTS.filter(s => s.grade !== 8 && s.grade !== 9);
    const subjectsHtml = `
      ${grade8Subjects.length ? `<p class="sf-side-label" style="margin-top:10px">پایه هشتم</p>${grade8Subjects.map(renderSubjectLink).join('')}` : ''}
      ${grade9Subjects.length ? `<p class="sf-side-label" style="margin-top:10px">پایه نهم</p>${grade9Subjects.map(renderSubjectLink).join('')}` : ''}
      ${otherSubjects.map(renderSubjectLink).join('')}
    `;

    const currentExtras = ctx.currentSubject?.extraLinks || [];
    const globalExtras = SUBJECTS.flatMap(s =>
      (s.extraLinks || []).map(link => ({ ...link, dir: s.dir, subjectId: s.id }))
    );

    const extrasHtml = globalExtras.length ? `
      <div class="sf-side-group">
        <p class="sf-side-label">ابزارها و مراجع</p>
        <nav class="sf-side-nav" aria-label="ابزارها و مراجع">
          ${globalExtras.map(link => `
            <a class="sf-side-link" href="${ctx.base}${link.dir}/${link.href}">
              <span class="sf-side-link-main">${ICONS[link.icon] || ICONS.table}<span>${link.title}</span></span>
            </a>
          `).join('')}
        </nav>
      </div>
    ` : '';

    let listHtml = '';
    if (ctx.currentSubject) {
      const s = ctx.currentSubject;
      const done = map[s.id];
      listHtml = `
        <div class="sf-side-group">
          <p class="sf-side-label">${s.listLabel}</p>
          <div class="sf-side-chapters">
            ${s.items.map(item => `
              <a class="sf-side-ch ${ctx.isLesson && ctx.ch === item.n ? 'active' : ''}" href="${item.file}">
                <span class="sf-side-ch-title">${toFa(item.n)}. ${item.title}</span>
                ${done.has(item.n) ? `<span class="sf-side-ch-check" aria-label="مرور شده">✓</span>` : ''}
              </a>
            `).join('')}
          </div>
        </div>
      `;
    }

    const progressHtml = SUBJECTS.map(s => {
      const done = map[s.id];
      const pct = s.items.length ? Math.round((done.size / s.items.length) * 100) : 0;
      return `
        <div class="sf-side-prog-row">
          <span>${s.title}</span>
          <strong class="sf-progress-num">${toFa(pct)}٪</strong>
        </div>
        <div class="sf-side-prog-track"><div class="sf-side-prog-fill ${s.barClass || ''}" style="width:${pct}%"></div></div>
      `;
    }).join('');

    const sidebar = document.createElement('aside');
    sidebar.className = 'sf-sidebar';
    sidebar.setAttribute('aria-label', 'منوی اصلی');
    sidebar.innerHTML = `
      <a class="sf-brand" href="${ctx.base}index.html">
        <span class="sf-brand-mark" aria-hidden="true">${ICONS.book}</span>
        <span class="sf-brand-text">شیرفهم</span>
      </a>

      <div class="sf-side-group">
        <p class="sf-side-label">کتاب‌ها و دروس</p>
        <nav class="sf-side-nav" aria-label="ناوبری اصلی">
          <a class="sf-side-link ${ctx.isHome ? 'active' : ''}" href="${ctx.base}index.html" ${ctx.isHome ? 'aria-current="page"' : ''}>
            <span class="sf-side-link-main">${ICONS.home}<span>صفحه اصلی</span></span>
          </a>
          ${subjectsHtml}
        </nav>
      </div>

      ${extrasHtml}
      ${listHtml}

      <div class="sf-side-progress">
        ${progressHtml}
      </div>
    `;
    document.body.prepend(sidebar);
    document.body.classList.add('sf-has-sidebar');
  }

  function buildBottomNav(ctx) {
    if (document.querySelector('.sf-bottom-nav')) return;
    const nav = document.createElement('nav');
    nav.className = 'sf-bottom-nav';
    nav.setAttribute('aria-label', 'ناوبری پایین صفحه');

    if (ctx.isLesson) {
      nav.innerHTML = `
        <a class="sf-bnav-item" href="index.html">${ICONS.list}<span>فهرست</span></a>
        <button type="button" class="sf-bnav-item active" data-sf-mode="slides">${ICONS.slides}<span>ارائه</span></button>
        <button type="button" class="sf-bnav-item" data-sf-mode="notes">${ICONS.notes}<span>درسنامه</span></button>
        <button type="button" class="sf-bnav-item" data-sf-mode="lab">${ICONS.lab}<span>آزمایشگاه</span></button>
      `;
      const syncActiveMode = () => {
        const activeBtn = document.querySelector('.mode-tab.active');
        const mode = activeBtn ? activeBtn.dataset.mode : 'slides';
        nav.querySelectorAll('[data-sf-mode]').forEach(btn => {
          btn.classList.toggle('active', btn.dataset.sfMode === mode);
          btn.setAttribute('aria-pressed', btn.dataset.sfMode === mode ? 'true' : 'false');
        });
      };
      nav.querySelectorAll('[data-sf-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          const mode = btn.dataset.mode || btn.dataset.sfMode;
          if (typeof window.switchMode === 'function') {
            window.switchMode(mode);
          } else {
            document.querySelector(`.mode-tab[data-mode="${mode}"]`)?.click();
          }
          if (typeof window.playTone === 'function') window.playTone('click');
          syncActiveMode();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
      document.querySelectorAll('.mode-tab').forEach(tab => {
        tab.addEventListener('click', () => setTimeout(syncActiveMode, 0));
      });
      syncActiveMode();
    } else {
      const items = [
        `<a class="sf-bnav-item ${ctx.isHome ? 'active' : ''}" href="${ctx.base}index.html" ${ctx.isHome ? 'aria-current="page"' : ''}>${ICONS.home}<span>خانه</span></a>`,
        ...SUBJECTS.slice(0, 3).map(s => {
          const active = ctx.currentSubject?.id === s.id;
          return `<a class="sf-bnav-item ${active ? 'active' : ''}" href="${ctx.base}${s.dir}/index.html" ${active ? 'aria-current="page"' : ''}>${ICONS[s.icon] || ICONS.book}<span>${s.shortTitle}</span></a>`;
        })
      ];
      if (items.length < 4 && SUBJECTS.some(s => (s.extraLinks || []).length)) {
        const s = SUBJECTS.find(x => (x.extraLinks || []).length);
        const link = s.extraLinks[0];
        items.push(`<a class="sf-bnav-item" href="${ctx.base}${s.dir}/${link.href}">${ICONS[link.icon] || ICONS.table}<span>${link.shortTitle}</span></a>`);
      }
      nav.innerHTML = items.join('');
    }
    document.body.appendChild(nav);
  }

  function enhanceTopbar(ctx) {
    const topbar = document.querySelector('.topbar');
    if (!topbar) return;

    topbar.querySelectorAll('.btn-home').forEach(el => {
      if (el.getAttribute('href')?.includes('index.html')) {
        el.classList.add('sf-hide-desktop');
      }
    });

    const tools = topbar.querySelector('.topbar-tools');
    if (tools && !tools.querySelector('[data-sf-desktop]') && ctx.isLesson) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'icon-btn';
      btn.setAttribute('data-sf-desktop', '1');
      btn.setAttribute('aria-label', 'تغییر حالت تمرکز');
      btn.title = 'نمایش گسترده و پنهان‌کردن فهرست کناری';
      btn.innerHTML = `${ICONS.expand.replace('<svg ', '<svg width="15" height="15" ')}<span class="sf-btn-label">تمرکز</span>`;
      btn.addEventListener('click', toggleFocusMode);
      tools.appendChild(btn);
    }

    const fsBtn = document.getElementById('btnFullscreen');
    if (fsBtn && !ctx.isLesson) {
      fsBtn.setAttribute('aria-label', 'تمام‌صفحه');
    }
    syncFocusButtons();
  }

  // افزودن ناوبری قبلی/بعدی و نمایشگر وضعیت بخش‌ها در همه آزمایشگاه‌ها
  function enhanceLabNavigation() {
    const viewLab = document.getElementById('view-lab');
    if (!viewLab || viewLab.querySelector('.sf-lab-footer')) return;

    const pillsWrap = viewLab.querySelector('.lab-pills');
    const pills = Array.from(viewLab.querySelectorAll('.lab-pill'));
    const panels = Array.from(viewLab.querySelectorAll('.lab-panel'));
    if (pills.length < 2 || !panels.length) return;

    const getActiveIndex = () => {
      const idx = pills.findIndex(p => p.classList.contains('active'));
      return idx >= 0 ? idx : 0;
    };

    const selectLab = (targetIdx, scrollIntoView = false) => {
      const clamped = Math.max(0, Math.min(pills.length - 1, targetIdx));
      const pill = pills[clamped];
      if (!pill) return;
      const targetId = pill.dataset.lab;
      pills.forEach((p, i) => {
        const active = i === clamped;
        p.classList.toggle('active', active);
        p.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      panels.forEach(panel => {
        panel.classList.toggle('active', panel.id === targetId);
      });
      if (typeof window.playTone === 'function') window.playTone('click');
      window.dispatchEvent(new Event('lab-shown'));
      syncNav();
      if (scrollIntoView) {
        const anchor = header || pillsWrap || viewLab;
        anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    // نوار خلاصه بالای تب‌ها (شمارنده بخش + دکمه‌های سریع قبلی/بعدی)
    const header = document.createElement('div');
    header.className = 'sf-lab-bar';
    header.innerHTML = `
      <div class="sf-lab-bar-info">
        <span class="sf-lab-counter" data-sf-lab-counter></span>
        <span class="sf-lab-current" data-sf-lab-title></span>
      </div>
      <div class="sf-lab-bar-btns">
        <button type="button" class="sf-lab-step-btn" data-sf-lab-prev aria-label="بخش قبلی">
          ${ICONS.prev}<span>قبلی</span>
        </button>
        <button type="button" class="sf-lab-step-btn sf-lab-step-next" data-sf-lab-next aria-label="بخش بعدی">
          <span>بعدی</span>${ICONS.next}
        </button>
      </div>
    `;
    if (pillsWrap) {
      pillsWrap.before(header);
    } else {
      viewLab.prepend(header);
    }

    // نوار ناوبری پایین آزمایشگاه (دقیقاً هماهنگ با ارائه اسلایدی)
    const footer = document.createElement('div');
    footer.className = 'sf-lab-footer';
    footer.innerHTML = `
      <button type="button" class="btn btn-secondary" data-sf-lab-prev-foot>
        ${ICONS.prev}<span>بخش قبلی</span>
      </button>
      <div class="slide-dots sf-lab-dots" role="tablist" aria-label="بخش‌های آزمایشگاه">
        ${pills.map((p, i) => `<button type="button" class="slide-dot" data-sf-lab-dot="${i}" aria-label="${p.textContent.trim()}"></button>`).join('')}
      </div>
      <button type="button" class="btn btn-primary" data-sf-lab-next-foot>
        <span>بخش بعدی</span>${ICONS.next}
      </button>
    `;
    const lastPanel = panels[panels.length - 1];
    lastPanel.after(footer);

    const counterEl = header.querySelector('[data-sf-lab-counter]');
    const titleEl = header.querySelector('[data-sf-lab-title]');
    const prevTop = header.querySelector('[data-sf-lab-prev]');
    const nextTop = header.querySelector('[data-sf-lab-next]');
    const prevFoot = footer.querySelector('[data-sf-lab-prev-foot]');
    const nextFoot = footer.querySelector('[data-sf-lab-next-foot]');
    const dots = Array.from(footer.querySelectorAll('[data-sf-lab-dot]'));

    const syncNav = () => {
      const idx = getActiveIndex();
      const total = pills.length;
      const label = (pills[idx]?.textContent || '').trim();
      if (counterEl) counterEl.textContent = `بخش ${toFa(idx + 1)} از ${toFa(total)}`;
      if (titleEl) titleEl.textContent = label;
      const isFirst = idx === 0;
      const isLast = idx === total - 1;
      prevTop.disabled = isFirst;
      prevFoot.disabled = isFirst;
      nextTop.disabled = isLast;
      nextFoot.disabled = isLast;
      dots.forEach((d, i) => {
        d.classList.toggle('active', i === idx);
        d.setAttribute('aria-selected', i === idx ? 'true' : 'false');
      });
    };

    prevTop.addEventListener('click', () => selectLab(getActiveIndex() - 1, false));
    nextTop.addEventListener('click', () => selectLab(getActiveIndex() + 1, false));
    prevFoot.addEventListener('click', () => selectLab(getActiveIndex() - 1, true));
    nextFoot.addEventListener('click', () => selectLab(getActiveIndex() + 1, true));
    dots.forEach((dot, i) => dot.addEventListener('click', () => selectLab(i, true)));

    pills.forEach(p => {
      p.addEventListener('click', () => setTimeout(syncNav, 0));
    });

    syncNav();
  }

  function trackArabicProgress(ctx) {
    if (!ctx.isArabiLesson || !ctx.ch) return;
    const key = (ctx.currentSubject?.storagePrefix || 'arabi8_done_ch') + ctx.ch;
    const checkDone = () => {
      const counter = document.getElementById('slideCounter')?.textContent || '';
      const m = counter.match(/(\d+)\s*از\s*(\d+)/);
      if (m && Number(m[1]) >= Number(m[2])) {
        localStorage.setItem(key, '1');
      }
    };
    const slideBody = document.getElementById('slideBody');
    if (slideBody) {
      new MutationObserver(checkDone).observe(slideBody, { childList: true });
      checkDone();
    }
    document.querySelectorAll('.mode-tab[data-mode="lab"], .mode-tab[data-mode="notes"]').forEach(t => {
      t.addEventListener('click', () => localStorage.setItem(key, '1'));
    });
  }

  const initCtx = getPageContext();
  if (initCtx.isLesson && localStorage.getItem(FOCUS_KEY) === '1' && window.innerWidth >= 1024) {
    document.body.classList.add('sf-desktop-mode');
  }

  window.addEventListener('DOMContentLoaded', () => {
    const ctx = getPageContext();
    buildSidebar(ctx);
    buildBottomNav(ctx);
    enhanceTopbar(ctx);
    enhanceLabNavigation();
    syncHomeAndBookProgress();
    trackArabicProgress(ctx);
  });
})();
