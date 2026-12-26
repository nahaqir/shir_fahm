/* =========================================================
   آیکون‌های برداری استاندارد (سبک Tabler Icons) برای عربی هشتم شیرفهم
   - بهینه‌شده برای دسکتاپ و موبایل (v7)
   ========================================================= */

window.AR_VISUALS = (function () {
  function iconBox(svgPaths, label, color = '#0F766E', bg = '#F0FDFA', border = '#99F6E4') {
    return `
      <div class="ar-vis-box" style="background:${bg};border:1.5px solid ${border}">
        <svg class="ar-vis-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          ${svgPaths}
        </svg>
        ${label ? `<span class="ar-vis-label" style="color:${color}">${label}</span>` : ''}
      </div>`;
  }

  const P = {
    user: `<path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" /><path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" />`,
    users: `<path d="M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" /><path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /><path d="M21 21v-2a4 4 0 0 0 -3 -3.85" />`,
    usersGroup: `<path d="M10 13a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /><path d="M8 21v-1a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v1" /><path d="M15 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /><path d="M17 10h2a2 2 0 0 1 2 2v1" /><path d="M5 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /><path d="M3 13v-1a2 2 0 0 1 2 -2h2" />`,
    book: `<path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0" /><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0" /><path d="M3 6l0 13" /><path d="M12 6l0 13" /><path d="M21 6l0 13" />`,
    shield: `<path d="M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3" /><path d="M9 12l2 2l4 -4" />`,
    stethoscope: `<path d="M6 4h-1a2 2 0 0 0 -2 2v3.5h0a5.5 5.5 0 0 0 11 0v-3.5a2 2 0 0 0 -2 -2h-1" /><path d="M8 15a6 6 0 1 0 12 0v-3" /><path d="M11 3v2" /><path d="M6 3v2" /><path d="M20 10m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />`,
    chalkboard: `<path d="M8 19h-3a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v11a1 1 0 0 1 -1 1" /><path d="M11 16m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v1a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" />`,
    chefHat: `<path d="M12 3c1.918 0 3.52 1.35 3.91 3.151a4 4 0 0 1 2.09 7.723l0 7.126h-12v-7.126a4 4 0 1 1 2.092 -7.723a4 4 0 0 1 3.908 -3.151z" /><path d="M6.161 17.009l11.839 -.009" />`,
    bread: `<path d="M18 4a3 3 0 0 1 2 5.235v8.765a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-8.764a3 3 0 0 1 1.824 -5.231l.176 -.005h12z" />`,
    hammer: `<path d="M11.414 10l-7.383 7.418a2.091 2.091 0 0 0 0 2.967a2.11 2.11 0 0 0 2.976 0l7.407 -7.385" /><path d="M18.121 15.293l2.586 -2.586a1 1 0 0 0 0 -1.414l-7.586 -7.586a1 1 0 0 0 -1.414 0l-2.586 2.586a1 1 0 0 0 0 1.414l7.586 7.586a1 1 0 0 0 1.414 0z" />`,
    plant: `<path d="M7 15h10v4a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2v-4z" /><path d="M12 9a6 6 0 0 0 -6 -6h-3v2a6 6 0 0 0 6 6h3" /><path d="M12 11a6 6 0 0 1 6 -6h3v1a6 6 0 0 1 -6 6h-3" /><path d="M12 15l0 -6" />`,
    flag: `<path d="M5 5a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9a5 5 0 0 1 -7 0a5 5 0 0 0 -7 0v-9z" /><path d="M5 21v-7" />`,
    firstAid: `<path d="M8 8v-2a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v2" /><path d="M4 8m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" /><path d="M10 14h4" /><path d="M12 12v4" />`,
    plane: `<path d="M16 10h4a2 2 0 0 1 0 4h-4l-4 7h-3l2 -7h-4l-2 2h-3l2 -4l-2 -4h3l2 2h4l-2 -7h3z" />`,
    bus: `<path d="M6 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M18 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M4 17h-2v-11a1 1 0 0 1 1 -1h14a5 7 0 0 1 5 7v5h-2m-4 0h-8" /><path d="M16 5l1.5 7l4.5 0" /><path d="M2 10l15 0" /><path d="M7 5l0 5" /><path d="M12 5l0 5" />`,
    clock: `<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" /><path d="M12 7v5l3 3" />`,
    mountain: `<path d="M3 20h18l-6.921 -14.612a2.3 2.3 0 0 0 -4.158 0l-6.921 14.612z" /><path d="M7.5 11l2 2.5l2.5 -2.5l2 3l2.5 -2" />`,
    home: `<path d="M5 12l-2 0l9 -9l9 9l-2 0" /><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7" /><path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6" />`,
    sparkles: `<path d="M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6z" />`
  };

  const MAP = {
    boy: () => iconBox(P.user, 'مفرد مذکر (۱)', '#1D4ED8', '#EFF6FF', '#BFDBFE'),
    girl: () => iconBox(P.user, 'مفرد مؤنث (۱)', '#7C3AED', '#F5F3FF', '#DDD6FE'),
    two_boys: () => iconBox(P.users, 'مثنی مذکر (۲)', '#0369A1', '#F0F9FF', '#BAE6FD'),
    two_girls: () => iconBox(P.users, 'مثنی مؤنث (۲)', '#9333EA', '#FAF5FF', '#E9D5FF'),
    boys_group: () => iconBox(P.usersGroup, 'جمع مذکر (+۳)', '#1E40AF', '#EFF6FF', '#93C5FD'),
    girls_group: () => iconBox(P.usersGroup, 'جمع مؤنث (+۳)', '#6D28D9', '#F5F3FF', '#C4B5FD'),
    boy_book: () => iconBox(P.book, 'مذکر (أَنتَ / أَنا)', '#0F766E', '#F0FDFA', '#99F6E4'),
    girl_book: () => iconBox(P.book, 'مؤنث (أَنتِ / أَنا)', '#BE185D', '#FDF2F8', '#FBCFE8'),
    police: () => iconBox(P.shield, 'شُرطيّ (مذکر)', '#1E3A8A', '#EFF6FF', '#BFDBFE'),
    doctor_f: () => iconBox(P.stethoscope, 'طَبيبَة (مؤنث)', '#7C3AED', '#F5F3FF', '#DDD6FE'),
    doctor_m: () => iconBox(P.stethoscope, 'طَبيب (مذکر)', '#0284C7', '#F0F9FF', '#BAE6FD'),
    teacher_f: () => iconBox(P.chalkboard, 'مُدَرِّسَة (مؤنث)', '#4338CA', '#EEF2FF', '#C7D2FE'),
    baker: () => iconBox(P.bread, 'خَبّاز (مذکر)', '#B45309', '#FFFBEB', '#FDE68A'),
    chef_f: () => iconBox(P.chefHat, 'طَبّاخَة (مؤنث)', '#C2410C', '#FFF7ED', '#FED7AA'),
    carpenter: () => iconBox(P.hammer, 'نَجّار (مذکر)', '#9A3412', '#FFF7ED', '#FDBA74'),
    farmer_f: () => iconBox(P.plant, 'فَلّاحَة (مؤنث)', '#15803D', '#F0FDF4', '#BBF7D0'),
    soldier: () => iconBox(P.flag, 'جُنديّ (مذکر)', '#3F6212', '#F7FEE7', '#D9F99D'),
    nurse_f: () => iconBox(P.firstAid, 'مُمَرِّضَة (مؤنث)', '#BE123C', '#FFF1F2', '#FECDD3'),
    plane: () => iconBox(P.plane, 'بِالطّائِرَةِ', '#0284C7', '#F0F9FF', '#BAE6FD'),
    bus: () => iconBox(P.bus, 'بِالحافِلَةِ', '#4F46E5', '#EEF2FF', '#C7D2FE'),
    clock: () => iconBox(P.clock, 'السّاعَة', '#0D9488', '#F0FDFA', '#99F6E4'),
    mountain: () => iconBox(P.mountain, 'الجَبَل', '#C2410C', '#FFF7ED', '#FED7AA'),
    home: () => iconBox(P.home, 'البَيت / العُشّ', '#059669', '#ECFDF5', '#A7F3D0'),
    sparkles: () => iconBox(P.sparkles, 'المَرقَد الشَّريف', '#0F766E', '#F0FDFA', '#99F6E4')
  };

  return {
    get: function (key) { return MAP[key] ? MAP[key]() : ''; }
  };
})();

window.hydrateVisuals = function (root = document) {
  if (!window.AR_VISUALS) return;
  root.querySelectorAll('[data-vis]').forEach(el => {
    el.innerHTML = window.AR_VISUALS.get(el.getAttribute('data-vis'));
  });
};
