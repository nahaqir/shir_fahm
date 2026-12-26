/* =========================================================
   موتور مشترک دفترچه پژوهش ریاضی هشتم
   - ناوبری ۳ حالته (ارائه | درسنامه | آزمایشگاه)
   - کنترل اسلایدها (دکمه + کلیدهای جهت‌نما)
   - واژه‌نامه کلیکی
   - صدای ملایم تولیدی بدون فایل خارجی (Web Audio API)
   - اتصال امن به مینی‌اپ پیام‌رسان بله (Bale WebApp)
   ========================================================= */

(function () {
  // ۱. اتصال امن به مینی‌اپ بله در صورت اجرا داخل بله
  try {
    if (window.Bale && window.Bale.WebApp) {
      window.Bale.WebApp.ready();
      window.Bale.WebApp.expand();
    }
  } catch (e) {}

  // ۲. سیستم صوتی ملایم (آفلاین)
  let soundOn = localStorage.getItem('riazi8_sound') !== 'off';
  let audioCtx = null;

  window.playTone = function (type) {
    if (!soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;
      if (type === 'click') {
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.05);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now); osc.stop(now + 0.05);
      } else if (type === 'ok') {
        osc.frequency.setValueAtTime(523, now);
        osc.frequency.setValueAtTime(659, now + 0.07);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now); osc.stop(now + 0.18);
      } else if (type === 'bad') {
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(160, now + 0.14);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.start(now); osc.stop(now + 0.14);
      }
    } catch (e) {}
  };

  // دکمه صدا
  const soundBtn = document.getElementById('btnSound');
  function syncSoundBtn() {
    if (!soundBtn) return;
    soundBtn.textContent = soundOn ? '🔊 صدا' : '🔇 بی‌صدا';
    soundBtn.classList.toggle('active', soundOn);
  }
  syncSoundBtn();
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      soundOn = !soundOn;
      localStorage.setItem('riazi8_sound', soundOn ? 'on' : 'off');
      syncSoundBtn();
      if (soundOn) playTone('click');
    });
  }

  // دکمه تمام‌صفحه
  const fsBtn = document.getElementById('btnFullscreen');
  if (fsBtn) {
    fsBtn.addEventListener('click', () => {
      playTone('click');
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });
  }

  // ۳. واژه‌نامه جامع کل کتاب (فصل ۱ تا ۹)
  const GLOSSARY = {
    'عدد گویا': 'هر عددی که بتوان آن را به شکل کسر a/b نوشت به‌طوری‌که a و b عدد صحیح و مخرج b مخالف صفر باشد.',
    'معکوس': 'اگر جای صورت و مخرج یک کسر غیرصفر را عوض کنیم، معکوس آن به دست می‌آید. حاصل‌ضرب هر عدد در معکوسش برابر ۱ است. صفر معکوس ندارد.',
    'قرینه': 'عددی که فاصله‌اش تا صفر برابر است ولی علامتش برعکس است. جمع هر عدد با قرینه‌اش صفر می‌شود.',
    'شمارنده': 'عددی که عدد اصلی بدون باقی‌مانده بر آن تقسیم شود (مقسوم‌علیه). مثلاً شمارنده‌های ۶ برابرند با: ۱، ۲، ۳ و ۶.',
    'عدد اول': 'عدد طبیعی بزرگ‌تر از ۱ که دقیقاً دو شمارنده طبیعی دارد: ۱ و خودش (مثل ۲، ۳، ۵، ۷، ۱۱).',
    'عدد مرکب': 'عدد طبیعی بزرگ‌تر از ۱ که بیش از دو شمارنده دارد و می‌توان آن را به صورت ضرب دو عدد طبیعی بزرگ‌تر از ۱ نوشت.',
    'نسبت به هم اول': 'دو عدد طبیعی که بزرگ‌ترین مقسوم‌علیه مشترک (ب.م.م) آن‌ها برابر ۱ باشد؛ حتی اگر خودشان مرکب باشند (مثل ۸ و ۹).',
    'روش غربال': 'الگوریتم پیدا کردن عددهای اول تا n با خط زدن ۱ و مضرب‌های مرکب عددهای اول تا جایی که مربع عدد اول از n بیشتر شود.',
    'مرکز تقارن': 'نقطه‌ای که اگر شکل را ۱۸۰ درجه حول آن بچرخانیم، دقیقاً روی خودش بیفتد. چندضلعی‌های منتظم زوج‌ضلعی مرکز تقارن دارند.',
    'خط مورب': 'خطی که دو خط دیگر (معمولاً دو خط موازی) را قطع می‌کند و زاویه‌های مساوی و مکمل می‌سازد.',
    'چندضلعی منتظم': 'چندضلعی‌ای که هم همه ضلع‌هایش برابرند و هم همه زاویه‌های داخلی‌اش با هم مساوی‌اند.',
    'زاویه خارجی': 'زاویه‌ای که در هر رأس چندضلعی محدب بین یک ضلع و امتداد ضلع مجاور ساخته می‌شود. مجموع زوایای خارجی هر چندضلعی همیشه ۳۶۰ درجه است.',
    'جمله متشابه': 'جمله‌های جبری که قسمت حرفی و توان حروف آن‌ها دقیقاً یکسان باشد (مثل 3x²y و -5x²y). فقط جمله‌های متشابه با هم جمع می‌شوند.',
    'تجزیه': 'تبدیل جمع یا تفریق جمله‌های جبری به ضرب (فاکتورگیری از عامل مشترک)؛ دقیقاً برعکس خاصیت توزیع‌پذیری.',
    'معادله': 'تساوی جبری شامل مجهول که مثل دو کفه ترازو در تعادل است و هدف پیدا کردن مقدار مجهول است.',
    'بردار': 'پاره‌خط جهت‌داری که اندازه، راستا و جهت دارد و با مختصات [طول، عرض] نمایش داده می‌شود.',
    'بردار برآیند': 'حاصل‌جمع دو یا چند بردار؛ از ابتدای بردار اول به انتهای آخرین بردار رسم می‌شود.',
    'بردار واحد': 'بردارهای i=[1,0] روی محور افقی و j=[0,1] روی محور عمودی که هر برداری را می‌توان برحسب آن‌ها نوشت.',
    'وتر': 'بزرگ‌ترین ضلع در مثلث قائم‌الزاویه که دقیقاً روبه‌روی زاویه ۹۰ درجه قرار دارد.',
    'رابطه فیثاغورس': 'در هر مثلث قائم‌الزاویه، مربع وتر برابر مجموع مربع‌های دو ضلع قائم است: a² = b² + c².',
    'هم‌نهشت': 'دو شکلی که اگر با انتقال، دوران یا تقارن روی هم بگذاریم دقیقاً یکدیگر را بپوشانند؛ همه ضلع‌ها و زاویه‌های متناظرشان برابر است.',
    'عمودمنصف': 'خطی که از وسط یک پاره‌خط می‌گذرد و بر آن عمود است. هر نقطه روی عمودمنصف از دو سر پاره‌خط به یک فاصله است.',
    'نیمساز': 'نیم‌خطی که یک زاویه را به دو زاویه مساوی تقسیم می‌کند. هر نقطه روی نیمساز از دو ضلع زاویه به یک فاصله است.',
    'توان': 'نمایش کوتاه ضرب تکراری یک عدد در خودش؛ مثل a³ = a × a × a. در توانِ توان، توان‌ها در هم ضرب می‌شوند.',
    'جذر تقریبی': 'پیدا کردن مقدار نزدیک به ریشه دوم عددهایی که مربع کامل نیستند (مثل √34 ≈ 5.8) با محدود کردن بین دو مربع کامل.',
    'رادیکال': 'نماد √ برای نمایش ریشه دوم نامنفی یک عدد؛ در ضرب و تقسیم قابل تفکیک است ولی در جمع و تفریق هرگز!',
    'دامنه تغییرات': 'اختلاف بین بیشترین و کمترین داده در یک مجموعه آماری: بیشترین − کمترین.',
    'فراوانی': 'تعداد داده‌هایی که در یک دسته یا مقدار مشخص قرار می‌گیرند.',
    'مرکز دسته': 'میانگین حد پایین و حد بالای یک دسته؛ یعنی (حد پایین + حد بالا) ÷ ۲.',
    'حالت هم‌شانس': 'حالت‌هایی که احتمال رخ دادن همه آن‌ها دقیقاً با هم برابر باشد (مثل ۶ وجه یک تاس سالم).',
    'احتمال': 'نسبت تعداد حالت‌های مطلوب به تعداد همه حالت‌های ممکن هم‌شانس؛ عددی بین ۰ و ۱.',
    'خط مماس': 'خطی که با دایره دقیقاً یک نقطه مشترک دارد. شعاع دایره در نقطه تماس همیشه بر خط مماس عمود است.',
    'وتر دایره': 'پاره‌خطی که دو نقطه روی محیط دایره را به هم وصل می‌کند. بزرگ‌ترین وتر دایره، قطر است.',
    'زاویه مرکزی': 'زاویه‌ای که رأس آن در مرکز دایره قرار دارد. اندازه آن دقیقاً برابر اندازه کمان روبه‌رویش است.',
    'زاویه محاطی': 'زاویه‌ای که رأس آن روی دایره و ضلع‌هایش دو وتر دایره باشند. اندازه آن برابر نصف کمان روبه‌رویش است.'
  };

  function openModal(title, html) {
    let backdrop = document.getElementById('globalModal');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'globalModal';
      backdrop.className = 'modal-backdrop';
      backdrop.innerHTML = `
        <div class="modal-box" role="dialog" aria-modal="true">
          <div class="modal-head">
            <h3 id="globalModalTitle"></h3>
            <button class="icon-btn" id="globalModalClose">✕ بستن</button>
          </div>
          <div id="globalModalBody"></div>
        </div>`;
      document.body.appendChild(backdrop);
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.remove('open');
      });
      backdrop.querySelector('#globalModalClose').addEventListener('click', () => {
        backdrop.classList.remove('open');
      });
    }
    backdrop.querySelector('#globalModalTitle').textContent = title;
    backdrop.querySelector('#globalModalBody').innerHTML = html;
    backdrop.classList.add('open');
  }
  window.openModal = openModal;

  document.addEventListener('click', (e) => {
    const t = e.target.closest('.term');
    if (t) {
      playTone('click');
      const key = t.dataset.term || t.textContent.trim();
      const def = GLOSSARY[key] || 'توضیح این اصطلاح در درسنامه فصل آمده است.';
      openModal('📖 واژه‌نامه: ' + key, `<p style="font-size:1.05rem;line-height:1.9">${def}</p>`);
    }
  });

  const glossBtn = document.getElementById('btnGlossary');
  if (glossBtn) {
    glossBtn.addEventListener('click', () => {
      playTone('click');
      const items = Object.entries(GLOSSARY)
        .map(([k, v]) => `<div style="padding:8px 0;border-bottom:1px dashed var(--border)"><strong>${k}:</strong> ${v}</div>`)
        .join('');
      openModal('📖 واژه‌نامه جامع کل کتاب (فصل ۱ تا ۹)', items);
    });
  }

  // ۴. مدیریت حالت‌های ۳گانه صفحه فصل (ارائه | درسنامه | آزمایشگاه)
  const modeTabs = document.querySelectorAll('.mode-tab');
  const viewSections = document.querySelectorAll('.view-section');

  window.switchMode = function (modeName) {
    modeTabs.forEach((b) => b.classList.toggle('active', b.dataset.mode === modeName));
    viewSections.forEach((s) => s.classList.toggle('active', s.id === 'view-' + modeName));
    // به‌روزرسانی کانواس‌ها در صورت نمایش آزمایشگاه
    if (modeName === 'lab') {
      window.dispatchEvent(new Event('lab-shown'));
    }
  };

  modeTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      playTone('click');
      switchMode(btn.dataset.mode);
    });
  });

  // پشتیبانی از پارامتر ?mode=lab یا ?mode=notes در URL
  const params = new URLSearchParams(window.location.search);
  const initMode = params.get('mode');
  if (initMode && document.getElementById('view-' + initMode)) {
    switchMode(initMode);
  }

  // ۵. موتور ارائه اسلایدی
  const slidesData = window.CHAPTER_SLIDES || [];
  let slideIdx = 0;

  function renderSlide() {
    if (!slidesData.length) return;
    const s = slidesData[slideIdx];
    const titleEl = document.getElementById('slideTitle');
    const bodyEl = document.getElementById('slideBody');
    const counterEl = document.getElementById('slideCounter');
    const fillEl = document.getElementById('slideProgressFill');
    const dotsEl = document.getElementById('slideDots');
    const prevBtn = document.getElementById('btnPrevSlide');
    const nextBtn = document.getElementById('btnNextSlide');

    if (titleEl) titleEl.textContent = s.title;
    if (bodyEl) { bodyEl.innerHTML = s.html; if (window.fixBidi) window.fixBidi(bodyEl); }
    if (counterEl) counterEl.textContent = `اسلاید ${slideIdx + 1} از ${slidesData.length}`;
    if (fillEl) fillEl.style.width = `${((slideIdx + 1) / slidesData.length) * 100}%`;

    if (dotsEl) {
      dotsEl.innerHTML = slidesData
        .map((_, i) => `<button class="slide-dot ${i === slideIdx ? 'active' : ''}" data-i="${i}" aria-label="اسلاید ${i + 1}"></button>`)
        .join('');
      dotsEl.querySelectorAll('.slide-dot').forEach((d) => {
        d.addEventListener('click', () => {
          playTone('click');
          slideIdx = Number(d.dataset.i);
          renderSlide();
  const persianRegex = /[\u0600-\u06FF]/;
  window.fixBidi = function (root = document) {
    root.querySelectorAll('.math, .math-block').forEach((el) => {
      const hasFa = persianRegex.test(el.textContent || '');
      el.setAttribute('dir', hasFa ? 'rtl' : 'ltr');
      if (el.classList.contains('math-block')) el.classList.toggle('ltr', !hasFa);
      else el.classList.toggle('rtl', hasFa);
    });
  };
  window.fixBidi(document);
        });
      });
    }

    if (prevBtn) prevBtn.disabled = slideIdx === 0;
    if (nextBtn) {
      nextBtn.textContent = slideIdx === slidesData.length - 1 ? 'رفتن به آزمایشگاه 🔬' : 'اسلاید بعد ←';
    }

    // ذخیره پیشرفت فصل
    const ch = document.body.dataset.ch;
    if (ch && slideIdx === slidesData.length - 1) {
      localStorage.setItem('riazi8_done_ch' + ch, '1');
    }
  }

  const prevBtn = document.getElementById('btnPrevSlide');
  const nextBtn = document.getElementById('btnNextSlide');
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (slideIdx > 0) { playTone('click'); slideIdx--; renderSlide();
  const persianRegex = /[\u0600-\u06FF]/;
  window.fixBidi = function (root = document) {
    root.querySelectorAll('.math, .math-block').forEach((el) => {
      const hasFa = persianRegex.test(el.textContent || '');
      el.setAttribute('dir', hasFa ? 'rtl' : 'ltr');
      if (el.classList.contains('math-block')) el.classList.toggle('ltr', !hasFa);
      else el.classList.toggle('rtl', hasFa);
    });
  };
  window.fixBidi(document); }
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      playTone('click');
      if (slideIdx < slidesData.length - 1) {
        slideIdx++;
        renderSlide();
  const persianRegex = /[\u0600-\u06FF]/;
  window.fixBidi = function (root = document) {
    root.querySelectorAll('.math, .math-block').forEach((el) => {
      const hasFa = persianRegex.test(el.textContent || '');
      el.setAttribute('dir', hasFa ? 'rtl' : 'ltr');
      if (el.classList.contains('math-block')) el.classList.toggle('ltr', !hasFa);
      else el.classList.toggle('rtl', hasFa);
    });
  };
  window.fixBidi(document);
      } else {
        switchMode('lab');
      }
    });
  }

  // کلیدهای جهت‌نما برای ارائه روی نمایشگر
  document.addEventListener('keydown', (e) => {
    const slidesActive = document.getElementById('view-slides')?.classList.contains('active');
    if (!slidesActive) return;
    if (e.key === 'ArrowLeft' && slideIdx < slidesData.length - 1) {
      playTone('click'); slideIdx++; renderSlide();
  const persianRegex = /[\u0600-\u06FF]/;
  window.fixBidi = function (root = document) {
    root.querySelectorAll('.math, .math-block').forEach((el) => {
      const hasFa = persianRegex.test(el.textContent || '');
      el.setAttribute('dir', hasFa ? 'rtl' : 'ltr');
      if (el.classList.contains('math-block')) el.classList.toggle('ltr', !hasFa);
      else el.classList.toggle('rtl', hasFa);
    });
  };
  window.fixBidi(document);
    } else if (e.key === 'ArrowRight' && slideIdx > 0) {
      playTone('click'); slideIdx--; renderSlide();
  const persianRegex = /[\u0600-\u06FF]/;
  window.fixBidi = function (root = document) {
    root.querySelectorAll('.math, .math-block').forEach((el) => {
      const hasFa = persianRegex.test(el.textContent || '');
      el.setAttribute('dir', hasFa ? 'rtl' : 'ltr');
      if (el.classList.contains('math-block')) el.classList.toggle('ltr', !hasFa);
      else el.classList.toggle('rtl', hasFa);
    });
  };
  window.fixBidi(document);
    }
  });

  // دکمه‌های نمایش پاسخ/گام بعدی داخل اسلاید
  document.addEventListener('click', (e) => {
    const revBtn = e.target.closest('[data-reveal]');
    if (revBtn) {
      playTone('click');
      const box = revBtn.closest('.reveal-box')?.querySelector('.reveal-content');
      if (box) {
        const isOpen = box.classList.toggle('open');
        revBtn.textContent = isOpen ? 'پنهان کردن پاسخ' : (revBtn.dataset.label || 'نمایش گام‌به‌گام پاسخ');
      }
    }
  });

  renderSlide();
  const persianRegex = /[\u0600-\u06FF]/;
  window.fixBidi = function (root = document) {
    root.querySelectorAll('.math, .math-block').forEach((el) => {
      const hasFa = persianRegex.test(el.textContent || '');
      el.setAttribute('dir', hasFa ? 'rtl' : 'ltr');
      if (el.classList.contains('math-block')) el.classList.toggle('ltr', !hasFa);
      else el.classList.toggle('rtl', hasFa);
    });
  };
  window.fixBidi(document);

  // ۶. انتخابگر آزمایشگاه‌ها (هر بار فقط یک آزمایشگاه روی صفحه)
  const labPills = document.querySelectorAll('.lab-pill');
  const labPanels = document.querySelectorAll('.lab-panel');
  labPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      playTone('click');
      const target = pill.dataset.lab;
      labPills.forEach((p) => p.classList.toggle('active', p.dataset.lab === target));
      labPanels.forEach((p) => p.classList.toggle('active', p.id === target));
      window.dispatchEvent(new Event('lab-shown'));
    });
  });
})();
