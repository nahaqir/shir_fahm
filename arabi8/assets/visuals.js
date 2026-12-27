/* =========================================================
   تصاویر خمیری سه‌بعدی پاستیلی آفلاین برای عربی هشتم شیرفهم
   - کاملاً آفلاین (assets/clay3d/vis_*.jpg)
   - تفکیک رنگی واضح برای مذکر، مؤنث، مثنی، جمع و مشاغل
   ========================================================= */

window.AR_VISUALS = (function () {
  const BASE = '../assets/clay3d/';

  const BADGE_SVG = {
    shield: `<path d="M12 3l7 3v5c0 4.5-3 8.4-7 10-4-1.6-7-5.5-7-10V6l7-3z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
    bread: `<path d="M5 12c0-3.2 3-5.5 7-5.5s7 2.3 7 5.5c0 2.5-1.5 5-3.5 5h-7C6.5 17 5 14.5 5 12z" fill="#FDE68A" stroke="currentColor" stroke-width="1.8"/><path d="M9 9.5l1.5 3M12.5 9l1.5 3M15.8 10l.8 2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`,
    hammer: `<path d="M14.5 6.5l3 3-2 2-3-3z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M13 10l-7.2 7.2a1.4 1.4 0 0 0 2 2L15 12" fill="#FDBA74" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M10.5 5.5l4-1 3 3-1 2.2-3-3z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>`,
    flag: `<path d="M6 21V4" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><path d="M6 5h11l-2.3 3.5L17 12H6" fill="#BBF7D0" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>`
  };

  function clayCard(file, label, alt, color, bg, badgeKey) {
    const badge = badgeKey && BADGE_SVG[badgeKey]
      ? `<span class="ar-vis-badge" style="color:${color}" aria-hidden="true"><svg viewBox="0 0 24 24">${BADGE_SVG[badgeKey]}</svg></span>`
      : '';
    return `
      <div class="ar-vis-box" style="background:${bg};color:${color}">
        <div class="ar-vis-clay-wrap">
          <img class="ar-vis-clay" src="${BASE}${file}" alt="${alt}" loading="eager" decoding="async" referrerpolicy="no-referrer">
          ${badge}
        </div>
        ${label ? `<span class="ar-vis-label" style="color:${color}">${label}</span>` : ''}
      </div>`;
  }

  const MAP = {
    boy: () => clayCard('vis_boy.jpg', 'مفرد مذکر (۱)', 'یک پسر — مفرد مذکر', '#1D4ED8', '#EFF6FF'),
    girl: () => clayCard('vis_girl.jpg', 'مفرد مؤنث (۱)', 'یک دختر — مفرد مؤنث', '#7C3AED', '#F5F3FF'),
    two_boys: () => clayCard('vis_two_boys.jpg', 'مثنی مذکر (۲)', 'دو پسر — مثنی مذکر', '#0369A1', '#F0F9FF'),
    two_girls: () => clayCard('vis_two_girls.jpg', 'مثنی مؤنث (۲)', 'دو دختر — مثنی مؤنث', '#9333EA', '#FAF5FF'),
    boys_group: () => clayCard('vis_boys_group.jpg', 'جمع مذکر (+۳)', 'سه پسر — جمع مذکر', '#1E40AF', '#DBEAFE'),
    girls_group: () => clayCard('vis_girls_group.jpg', 'جمع مؤنث (+۳)', 'سه دختر — جمع مؤنث', '#6D28D9', '#EDE9FE'),
    boy_book: () => clayCard('vis_boy_book.jpg', 'مذکر (أَنتَ / أَنا)', 'پسر با کتاب', '#0F766E', '#F0FDFA'),
    girl_book: () => clayCard('vis_girl_book.jpg', 'مؤنث (أَنتِ / أَنا)', 'دختر با کتاب', '#BE185D', '#FDF2F8'),
    police: () => clayCard('vis_boy.jpg', 'شُرطيّ (مذکر)', 'پلیس — مذکر', '#1E3A8A', '#EFF6FF', 'shield'),
    doctor_f: () => clayCard('vis_doctor_f.jpg', 'طَبيبَة (مؤنث)', 'پزشک زن', '#7C3AED', '#F5F3FF'),
    doctor_m: () => clayCard('vis_doctor_m.jpg', 'طَبيب (مذکر)', 'پزشک مرد', '#0284C7', '#F0F9FF'),
    teacher_f: () => clayCard('vis_teacher_f.jpg', 'مُدَرِّسَة (مؤنث)', 'معلم زن', '#0F766E', '#F0FDFA'),
    baker: () => clayCard('vis_boy.jpg', 'خَبّاز (مذکر)', 'نانوا — مذکر', '#B45309', '#FFFBEB', 'bread'),
    chef_f: () => clayCard('vis_chef_f.jpg', 'طَبّاخَة (مؤنث)', 'آشپز زن', '#C2410C', '#FFF7ED'),
    carpenter: () => clayCard('vis_boy.jpg', 'نَجّار (مذکر)', 'نجار — مذکر', '#9A3412', '#FFF7ED', 'hammer'),
    farmer_f: () => clayCard('vis_farmer_f.jpg', 'فَلّاحَة (مؤنث)', 'کشاورز زن', '#15803D', '#F0FDF4'),
    soldier: () => clayCard('vis_boys_group.jpg', 'جُنود / رِجال (مذکر)', 'سربازان و مردان — جمع مذکر', '#3F6212', '#F7FEE7', 'flag'),
    nurse_f: () => clayCard('vis_nurse_f.jpg', 'مُمَرِّضَة (مؤنث)', 'پرستار زن', '#BE123C', '#FFF1F2'),
    plane: () => clayCard('vis_plane.jpg', 'بِالطّائِرَةِ', 'هواپیما', '#0284C7', '#F0F9FF'),
    bus: () => clayCard('vis_bus.jpg', 'بِالحافِلَةِ', 'اتوبوس', '#4338CA', '#EEF2FF'),
    clock: () => clayCard('vis_clock.jpg', 'السّاعَة', 'ساعت', '#0D9488', '#F0FDFA'),
    mountain: () => clayCard('vis_mountain.jpg', 'الجَبَل', 'کوه', '#C2410C', '#FFF7ED'),
    home: () => clayCard('vis_home.jpg', 'البَيت / العُشّ', 'لانه و خانه', '#059669', '#ECFDF5'),
    sparkles: () => clayCard('vis_sparkles.jpg', 'المَرقَد الشَّريف', 'حرم نورانی', '#B45309', '#FFFBEB'),
    // میان‌بُرهای تصویری درس‌های عربی ۹ (با آیکون‌های منحصربه‌فرد خود عربی ۹)
    a9_autumn: () => clayCard('arabi9_l1.jpg', 'اَلْخَريف', 'پاییز', '#C2410C', '#FFF7ED'),
    a9_traffic: () => clayCard('arabi9_l2.jpg', 'اَلْعُبورُ الْآمِنُ', 'عبور امن', '#0369A1', '#F0F9FF'),
    a9_bridge: () => clayCard('arabi9_l3.jpg', 'جِسْرُ الصَّداقَةِ', 'پل دوستی', '#0F766E', '#F0FDFA'),
    a9_ship: () => clayCard('arabi9_l4.jpg', 'السَّفينَة', 'کشتی', '#1D4ED8', '#EFF6FF'),
    a9_forest: () => clayCard('arabi9_l5.jpg', 'الْغابَة', 'جنگل', '#15803D', '#F0FDF4'),
    a9_school: () => clayCard('arabi9_l6.jpg', 'الْمَدْرَسَة', 'مدرسه', '#B45309', '#FFFBEB'),
    a9_bulb: () => clayCard('arabi9_l7.jpg', 'الْمِصْباح', 'لامپ ادیسون', '#7C3AED', '#F5F3FF'),
    a9_kaaba: () => clayCard('arabi9_l8.jpg', 'الْكَعْبَة', 'کعبه و مکه', '#9A3412', '#FFF7ED'),
    a9_colors: () => clayCard('arabi9_l9.jpg', 'الْأَلْوان', 'رنگ‌ها', '#BE185D', '#FDF2F8'),
    a9_letter: () => clayCard('arabi9_l10.jpg', 'الرِّسالَة', 'نامه', '#3F6212', '#F7FEE7')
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
