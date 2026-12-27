(function () {
  try {
    if (window.Bale && window.Bale.WebApp) {
      window.Bale.WebApp.ready();
      window.Bale.WebApp.expand();
    }
  } catch (e) {}

  let soundOn = localStorage.getItem('arabi8_sound') !== 'off';
  let audioCtx = null;
  window.playTone = function (type) {
    if (!soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain); gain.connect(audioCtx.destination);
      const now = audioCtx.currentTime;
      if (type === 'click') {
        osc.frequency.setValueAtTime(520, now); osc.frequency.exponentialRampToValueAtTime(340, now + 0.05);
        gain.gain.setValueAtTime(0.04, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now); osc.stop(now + 0.05);
      } else if (type === 'ok') {
        osc.frequency.setValueAtTime(523, now); osc.frequency.setValueAtTime(659, now + 0.07);
        gain.gain.setValueAtTime(0.05, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now); osc.stop(now + 0.18);
      } else if (type === 'bad') {
        osc.frequency.setValueAtTime(220, now); osc.frequency.linearRampToValueAtTime(160, now + 0.14);
        gain.gain.setValueAtTime(0.05, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.start(now); osc.stop(now + 0.14);
      }
    } catch (e) {}
  };

  const soundBtn = document.getElementById('btnSound');
  function syncSound() {
    if (!soundBtn) return;
    soundBtn.textContent = soundOn ? '🔊 صدا' : '🔇 بی‌صدا';
    soundBtn.classList.toggle('active', soundOn);
  }
  syncSound();
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      soundOn = !soundOn; localStorage.setItem('arabi8_sound', soundOn ? 'on' : 'off');
      syncSound(); if (soundOn) playTone('click');
    });
  }

  const modeTabs = document.querySelectorAll('.mode-tab');
  const viewSections = document.querySelectorAll('.view-section');
  window.switchMode = function (modeName) {
    modeTabs.forEach((b) => b.classList.toggle('active', b.dataset.mode === modeName));
    viewSections.forEach((s) => s.classList.toggle('active', s.id === 'view-' + modeName));
  };
  modeTabs.forEach((btn) => btn.addEventListener('click', () => { playTone('click'); switchMode(btn.dataset.mode); }));
  const initMode = new URLSearchParams(window.location.search).get('mode');
  if (initMode && document.getElementById('view-' + initMode)) switchMode(initMode);

  const slides = window.CHAPTER_SLIDES || [];
  let idx = 0;
  function renderSlide() {
    if (!slides.length) return;
    const s = slides[idx];
    document.getElementById('slideTitle').textContent = s.title;
    const sb = document.getElementById('slideBody'); sb.innerHTML = s.html; if (window.hydrateVisuals) window.hydrateVisuals(sb);
    document.getElementById('slideCounter').textContent = `اسلاید ${idx + 1} از ${slides.length}`;
    document.getElementById('slideProgressFill').style.width = `${((idx + 1) / slides.length) * 100}%`;
    const dots = document.getElementById('slideDots');
    dots.innerHTML = slides.map((_, i) => `<button class="slide-dot ${i === idx ? 'active' : ''}" data-i="${i}"></button>`).join('');
    dots.querySelectorAll('.slide-dot').forEach(d => d.addEventListener('click', () => { playTone('click'); idx = +d.dataset.i; renderSlide(); if (window.hydrateVisuals) window.hydrateVisuals(document); }));
    document.getElementById('btnPrevSlide').disabled = idx === 0;
    document.getElementById('btnNextSlide').textContent = idx === slides.length - 1 ? 'رفتن به آزمایشگاه 🔬' : 'اسلاید بعد ←';
  }
  document.getElementById('btnPrevSlide')?.addEventListener('click', () => { if (idx > 0) { playTone('click'); idx--; renderSlide(); if (window.hydrateVisuals) window.hydrateVisuals(document); } });
  document.getElementById('btnNextSlide')?.addEventListener('click', () => {
    playTone('click');
    if (idx < slides.length - 1) { idx++; renderSlide(); if (window.hydrateVisuals) window.hydrateVisuals(document); } else switchMode('lab');
  });
  document.addEventListener('keydown', (e) => {
    if (!document.getElementById('view-slides')?.classList.contains('active')) return;
    if (e.key === 'ArrowLeft' && idx < slides.length - 1) { playTone('click'); idx++; renderSlide(); if (window.hydrateVisuals) window.hydrateVisuals(document); }
    else if (e.key === 'ArrowRight' && idx > 0) { playTone('click'); idx--; renderSlide(); if (window.hydrateVisuals) window.hydrateVisuals(document); }
  });
  document.addEventListener('click', (e) => {
    const revBtn = e.target.closest('[data-reveal]');
    if (revBtn) {
      playTone('click');
      const box = revBtn.closest('.reveal-box')?.querySelector('.reveal-content');
      if (box) {
        const open = box.classList.toggle('open');
        revBtn.textContent = open ? 'پنهان کردن پاسخ' : 'نمایش پاسخ';
      }
    }
  });
  renderSlide(); if (window.hydrateVisuals) window.hydrateVisuals(document);

  const pills = document.querySelectorAll('.lab-pill');
  const panels = document.querySelectorAll('.lab-panel');
  pills.forEach(p => p.addEventListener('click', () => {
    playTone('click');
    const t = p.dataset.lab;
    pills.forEach(x => x.classList.toggle('active', x.dataset.lab === t));
    panels.forEach(x => x.classList.toggle('active', x.id === t));
  }));

  // ساخت فلش‌کارت واژگان
  window.renderFlashcards = function (containerId, list) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = list.map(([ar, fa]) => `
      <div class="fc-card" onclick="this.classList.toggle('flipped'); playTone('click');">
        <div class="fc-ar">${ar}</div>
        <div class="fc-fa">${fa}</div>
      </div>`).join('');
  };

  // نرمال‌ساز هوشمند متن عربی/فارسی (حذف اعراب و یکسان‌سازی ی/ي، ک/ك، أ/ا، ة/ه) برای تمرین‌های تایپی
  window.normAr = function (str) {
    return (str || '')
      .trim()
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // حذف اعراب و کشیده
      .replace(/[أإآ]/g, 'ا')
      .replace(/ي/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/ة/g, 'ه')
      .replace(/\s+/g, ' ');
  };


  // INTERACTIVE_SENTENCES_V1
  document.addEventListener('click', (e) => {
    const toggleAllBtn = e.target.closest('[data-toggle-all-sents]');
    if (toggleAllBtn) {
      playTone('click');
      const wrap = toggleAllBtn.closest('.slide-body') || document;
      const items = wrap.querySelectorAll('.sent-item');
      const anyClosed = Array.from(items).some(it => !it.classList.contains('open'));
      items.forEach(it => it.classList.toggle('open', anyClosed));
      toggleAllBtn.textContent = anyClosed ? 'بستن همه ترجمه‌ها ▲' : 'نمایش همه ترجمه‌ها ▾';
      return;
    }
    const sent = e.target.closest('.sent-item');
    if (sent) {
      playTone('click');
      sent.classList.toggle('open');
    }
  });
  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('sent-item')) {
      e.preventDefault();
      playTone('click');
      e.target.classList.toggle('open');
    }
  });

})();
