(() => {
  const $ = (sel) => [...document.querySelectorAll(sel)];

  // نوار پیشرفت اسکرول
  const bar = document.createElement('div');
  bar.className = 'ui-bar';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  // دکمه بازگشت به بالا
  const topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'ui-top';
  topBtn.textContent = '↑';
  topBtn.hidden = true;
  topBtn.setAttribute('aria-label', 'بازگشت به بالای صفحه');
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(topBtn);

  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
    topBtn.hidden = window.scrollY < 380;
  }, { passive: true });

  // جستجوی زنده در فهرست فصل‌ها و درس‌ها
  const grid = document.querySelector('.chapters-grid');
  if (grid) {
    const cards = [...grid.querySelectorAll('.chapter-card')];
    const normalizeFa = (str) =>
      (str || '')
        .replace(/[\u064B-\u065F\u0670]/g, '')
        .replace(/ي/g, 'ی')
        .replace(/ك/g, 'ک')
        .replace(/[أإآ]/g, 'ا')
        .toLowerCase();

    const toolbar = document.createElement('div');
    toolbar.className = 'sf-book-toolbar';
    toolbar.innerHTML = `
      <div class="sf-search-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
        </svg>
        <input type="text" class="ui-search" placeholder="جستجو در عنوان یا مبحث..." aria-label="جستجو در فهرست">
        <button type="button" class="sf-search-clear" aria-label="پاک کردن جستجو">×</button>
      </div>
      <span class="sf-book-count">${cards.length.toLocaleString('fa-IR')} مورد</span>
    `;

    const emptyBox = document.createElement('div');
    emptyBox.className = 'sf-empty-search';
    emptyBox.textContent = 'موردی مطابق جستجوی شما پیدا نشد.';

    grid.before(toolbar);
    grid.after(emptyBox);

    const input = toolbar.querySelector('.ui-search');
    const clearBtn = toolbar.querySelector('.sf-search-clear');
    const countEl = toolbar.querySelector('.sf-book-count');

    const applyFilter = () => {
      const q = normalizeFa(input.value.trim());
      clearBtn.classList.toggle('visible', q.length > 0);
      let visible = 0;
      cards.forEach((card) => {
        const match = !q || normalizeFa(card.textContent).includes(q);
        card.style.display = match ? '' : 'none';
        if (match) visible += 1;
      });
      countEl.textContent = `${visible.toLocaleString('fa-IR')} مورد`;
      emptyBox.classList.toggle('visible', visible === 0);
    };

    input.addEventListener('input', applyFilter);
    clearBtn.addEventListener('click', () => {
      input.value = '';
      applyFilter();
      input.focus();
    });
  }

  // مرتب‌سازی سلسله‌مراتب متادیتا در کارت‌های فصول
  $('.chapters-grid .chapter-card').forEach((card) => {
    const chNum = card.querySelector('.ch-num');
    const done = card.querySelector('.done-badge');
    if (chNum && !chNum.parentElement.classList.contains('chapter-card-meta')) {
      const meta = document.createElement('div');
      meta.className = 'chapter-card-meta';
      chNum.before(meta);
      meta.appendChild(chNum);
      if (done) meta.appendChild(done);
    }
  });
})();
