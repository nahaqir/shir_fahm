
(function () {
  const KEY = 'shir_fahm_desktop_view';
  const saved = localStorage.getItem(KEY) === '1';
  if (saved) document.body.classList.add('sf-desktop-mode');

  function syncButtons() {
    const active = document.body.classList.contains('sf-desktop-mode');
    document.querySelectorAll('#btnFullscreen, [data-sf-desktop]').forEach(btn => {
      btn.classList.toggle('active', active);
    });
  }

  function toggleDesktopMode(e) {
    if (e && e.target && e.target.closest('#btnFullscreen')) {
      try {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen?.().catch(() => {});
        }
      } catch (_) {}
    }
    const next = !document.body.classList.contains('sf-desktop-mode');
    document.body.classList.toggle('sf-desktop-mode', next);
    localStorage.setItem(KEY, next ? '1' : '0');
    syncButtons();
  }

  window.addEventListener('DOMContentLoaded', () => {
    const tools = document.querySelector('.topbar-tools');
    if (tools && !tools.querySelector('[data-sf-desktop]')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'icon-btn';
      btn.setAttribute('data-sf-desktop', '1');
      btn.title = 'حالت نمایش دسکتاپ/پروژکتور بین درس‌ها';
      btn.textContent = '🖥 دسکتاپ';
      btn.addEventListener('click', toggleDesktopMode);
      tools.appendChild(btn);
    }
    const fsBtn = document.getElementById('btnFullscreen');
    if (fsBtn) {
      fsBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        toggleDesktopMode(ev);
      }, true);
    }
    syncButtons();

    // Remove any duplicate bottom pagers first
    document.querySelectorAll('.sf-bottom-pager').forEach((el, i) => { if (i > 0) el.remove(); });

    const nav = document.querySelector('.topbar-tools .ui-nav') || document.querySelector('.ui-nav');
    if (nav && !document.querySelector('.sf-bottom-pager')) {
      const items = [...nav.children];
      const prevEl = items[0];
      const homeEl = items[1];
      const nextEl = items[2];

      const pager = document.createElement('div');
      pager.className = 'sf-bottom-pager';
      pager.setAttribute('aria-label', 'پیمایش پایین صفحه');

      const makeLink = (src, cls, fallbackText) => {
        if (!src) return `<span class="sf-pg-btn off">${fallbackText}</span>`;
        if (src.tagName === 'A') {
          return `<a class="sf-pg-btn ${cls}" href="${src.getAttribute('href')}">→ درس/فصل</a>`;
        }
        return `<span class="sf-pg-btn off ${cls}">${fallbackText}</span>`;
      };

      const homeHref = homeEl && homeEl.getAttribute('href') ? homeEl.getAttribute('href') : 'index.html';
      const hasSlides = !!document.getElementById('btnPrevSlide') && !!document.getElementById('btnNextSlide');

      const prevHtml = prevEl && prevEl.tagName === 'A'
        ? `<a class="sf-pg-btn" href="${prevEl.getAttribute('href')}">→ قبلی</a>`
        : `<span class="sf-pg-btn off">→ قبلی</span>`;
      const nextHtml = nextEl && nextEl.tagName === 'A'
        ? `<a class="sf-pg-btn" href="${nextEl.getAttribute('href')}">بعدی ←</a>`
        : `<span class="sf-pg-btn off">بعدی ←</span>`;

      pager.innerHTML = `
        ${prevHtml}
        <div class="sf-pg-center">
          <a class="sf-pg-home" href="${homeHref}" title="فهرست">🏠</a>
          ${hasSlides ? `<button type="button" class="sf-pg-btn" id="sfSlidePrev">اسلاید ←</button><button type="button" class="sf-pg-btn primary" id="sfSlideNext">→ اسلاید</button>` : ''}
        </div>
        ${nextHtml}
      `;
      document.body.appendChild(pager);

      const syncSlideBtns = () => {
        const pBtn = document.getElementById('btnPrevSlide');
        const nBtn = document.getElementById('btnNextSlide');
        const sfP = document.getElementById('sfSlidePrev');
        const sfN = document.getElementById('sfSlideNext');
        if (sfP && pBtn) sfP.disabled = pBtn.disabled;
        if (sfN && nBtn) sfN.textContent = nBtn.textContent;
      };

      document.getElementById('sfSlidePrev')?.addEventListener('click', () => {
        document.getElementById('btnPrevSlide')?.click();
        syncSlideBtns();
      });
      document.getElementById('sfSlideNext')?.addEventListener('click', () => {
        document.getElementById('btnNextSlide')?.click();
        syncSlideBtns();
      });

      const slideBody = document.getElementById('slideBody');
      if (slideBody) {
        new MutationObserver(syncSlideBtns).observe(slideBody, { childList: true });
        syncSlideBtns();
      }
    }
  });
})();
