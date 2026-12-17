/* =========================================================
   Sir. Ahmed Samir — Exams site scripts
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Icons ---------- */
  const IC = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4C2.7 15.6 2.2 13.8 2.2 12 2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.8 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8zM20.4 3.6C18.2 1.3 15.2 0 12 0 5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12 0-3.2-1.3-6.2-3.6-8.3z"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.88v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z"/></svg>',
    call: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><path d="M2 2l20 20"/></svg>',
    print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>',
    tg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9.8 15.3l-.4 5.3c.6 0 .8-.3 1.1-.5l2.6-2.5 5.4 4c1 .6 1.7.3 2-.9l3.6-17c.3-1.5-.6-2.1-1.6-1.7L1.4 9.6C0 10.2 0 11 1.2 11.4l5.4 1.7L19.1 5.2c.6-.4 1.1-.2.7.2z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.2 2.3h3.4l-7.4 8.4 8.7 11.5h-6.8l-5.3-7-6.1 7H1.3l7.9-9L.8 2.3h7l4.8 6.4 5.6-6.4zm-1.2 17.9h1.9L7 4.2H5z"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="19" cy="12" r="2.2"/></svg>'
  };
  window.IC = IC;

  /* ---------- Helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const pd = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const dayName = (s) => DAYS[pd(s).getDay()];
  const dateLong = (s) => { const d = pd(s); return `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`; };
  const dateShort = (s) => { const d = pd(s); return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`; };
  const fmtTime = (t) => {
    const [h, m] = t.split(':').map(Number);
    const pm = h >= 12;
    const h12 = h > 12 ? h - 12 : h;
    return `${h12}:${String(m).padStart(2, '0')} ${pm ? 'م' : 'ص'}`;
  };
  const durText = (a, b) => {
    const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
    const d = toMin(b) - toMin(a);
    return ({ 60: 'ساعة', 90: 'ساعة ونصف', 120: 'ساعتان', 150: 'ساعتان ونصف', 180: 'ثلاث ساعات', 240: 'أربع ساعات' })[d] || `${d} دقيقة`;
  };
  const itDur = (it) => it.dur || durText(it.from, it.to);
  const todayKey = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };

  /* ---------- Governorates ---------- */
  const govById = (id) => GOVS.find((g) => g.id === id);
  let GOV = govById(store.get('gov')) || govById(SITE.defaultGov) || GOVS[0];
  const setGov = (id) => { const g = govById(id); if (g) { GOV = g; store.set('gov', id); } return GOV; };
  const findGroup = (id) => {
    for (const gv of GOVS) for (const s of gv.stages) { const g = s.groups.find((x) => x.id === id); if (g) return { gov: gv, stage: s, group: g }; }
    return null;
  };
  const allGroups = (gov = GOV) => gov.stages.flatMap((s) => s.groups.map((g) => ({ ...g, stage: s, gov })));
  const mainRows = (g, shift = 'morning') => (Array.isArray(g.main) ? g.main : g.main[shift] || g.main.morning);
  const extraRows = (g, shift = 'morning') => (!g.extra ? [] : Array.isArray(g.extra) ? g.extra : g.extra[shift] || g.extra.morning);
  const firstExam = (g) => mainRows(g)[0];
  const englishExam = (g, shift = 'morning') => {
    const row = mainRows(g, shift).find((r) => r.items.some((i) => i.en));
    if (!row) return null;
    const it = row.items.find((i) => i.en);
    return { date: row.date, from: it.from, name: it.name };
  };
  const statusBadge = (gov) => `<span class="status-badge ${gov.statusTone}">${gov.statusTone === 'ok' ? '✔' : '⚠'} ${gov.status}</span>`;
  const waLink = (msg) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
  window.waLink = waLink;

  function toast(msg) {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove('show'), 2600);
  }

  /* ---------- Countdown ---------- */
  function diffParts(target) {
    let ms = target - Date.now();
    if (ms < 0) return null;
    const d = Math.floor(ms / 864e5); ms -= d * 864e5;
    const h = Math.floor(ms / 36e5); ms -= h * 36e5;
    const m = Math.floor(ms / 6e4); ms -= m * 6e4;
    const s = Math.floor(ms / 1e3);
    return { d, h, m, s };
  }
  const timers = new Set();
  function startTimer(fn) { fn(); const id = setInterval(fn, 1000); timers.add(id); return id; }

  /* ---------- Common UI: nav, fabs, modal ---------- */
  function initNav() {
    const btn = $('.nav-toggle');
    const links = $('.nav-links');
    if (btn) btn.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
      btn.textContent = open ? '✕' : '☰';
    });
  }

  function initFabs() {
    const stack = document.createElement('div');
    stack.className = 'fab-stack no-print';
    stack.innerHTML = `
      <button class="fab music" type="button" aria-label="تشغيل الموسيقى">${IC.music}<span class="tip">موسيقى العيد</span></button>
      <button class="fab shot" type="button" aria-label="لقطة شاشة">${IC.camera}<span class="tip">لقطة شاشة</span></button>
      <button class="fab share" type="button" aria-label="مشاركة الموقع">${IC.share}<span class="tip">شارك الموقع</span></button>
      <a class="fab wa" href="${waLink('مرحباً مستر أحمد سمير 👋\nحابب أستفسر عن المذكرات / المراجعات النهائية / الاختبارات.')}" target="_blank" rel="noopener" aria-label="واتساب">${IC.wa}<span class="tip">كلمني واتساب</span></a>`;
    document.body.appendChild(stack);
    $('.fab.share', stack).addEventListener('click', () => openShare());
    $('.fab.shot', stack).addEventListener('click', () => screenshotViewport());
    const mb = $('.fab.music', stack);
    const paint = (on) => {
      mb.classList.toggle('on', on);
      mb.setAttribute('aria-label', on ? 'كتم الموسيقى' : 'تشغيل الموسيقى');
      mb.innerHTML = `${on ? IC.music : IC.mute}<span class="tip">${on ? 'كتم الصوت 🔇' : 'تشغيل الموسيقى 🎶'}</span>`;
    };
    paint(false);
    mb.addEventListener('click', () => {
      const on = Music.toggle();
      store.set('muted', on ? '0' : '1');
      paint(on);
      toast(on ? '🎶 Happy New Year!' : '🔇 تم كتم الموسيقى');
    });
    // تشغيل تلقائي مع أول لمسة/ضغطة (المتصفحات تمنع الصوت قبل أي تفاعل)
    if (store.get('muted') !== '1') {
      const evs = ['pointerdown', 'keydown', 'touchend'];
      const first = (e) => {
        evs.forEach((t) => window.removeEventListener(t, first, true));
        if (e.target && e.target.closest && e.target.closest('.fab.music')) return; // زرار الموسيقى بيتعامل لوحده
        if (!Music.playing()) { const on = Music.toggle(); paint(on); }
      };
      evs.forEach((t) => window.addEventListener(t, first, true));
    }
  }

  function buildShareModal() {
    const url = location.href.split('#')[0];
    const text = `📅 جدول امتحانات نصف العام ${SITE.year} لكل الصفوف + تقويم يناير 2027\nمع ${SITE.teacher} 🎄`;
    const m = document.createElement('div');
    m.className = 'modal no-print';
    m.id = 'shareModal';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    m.innerHTML = `
      <div class="modal-box">
        <button class="modal-close" type="button" aria-label="إغلاق">✕</button>
        <h3>📣 شارك الموقع مع زمايلك</h3>
        <div class="share-grid">
          <a target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}"><span class="si" style="background:#1877f2">${IC.fb}</span>فيسبوك</a>
          <a target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(text + '\n' + url)}"><span class="si" style="background:#25d366">${IC.wa}</span>واتساب</a>
          <a target="_blank" rel="noopener" href="https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}"><span class="si" style="background:#229ed9">${IC.tg}</span>تليجرام</a>
          <a target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}"><span class="si" style="background:#111">${IC.x}</span>X</a>
          <button type="button" data-act="copy"><span class="si" style="background:#b8861b">${IC.link}</span>نسخ الرابط</button>
          <button type="button" data-act="native"><span class="si" style="background:#5a111f">${IC.more}</span>تطبيقات أخرى</button>
        </div>
      </div>`;
    document.body.appendChild(m);
    const close = () => m.classList.remove('open');
    m.addEventListener('click', (e) => { if (e.target === m) close(); });
    $('.modal-close', m).addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    $('[data-act="copy"]', m).addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(url); toast('✅ تم نسخ الرابط'); }
      catch (e) { prompt('انسخ الرابط:', url); }
    });
    const nat = $('[data-act="native"]', m);
    if (!navigator.share) nat.style.display = 'none';
    nat.addEventListener('click', () => navigator.share({ title: document.title, text, url }).catch(() => {}));
  }
  function openShare() { $('#shareModal').classList.add('open'); }
  window.openShare = openShare;

  /* ---------- Screenshot / save as image ---------- */
  let libPromise = null;
  function loadLib() {
    if (window.htmlToImage) return Promise.resolve(window.htmlToImage);
    if (!libPromise) {
      libPromise = new Promise((res, rej) => {
        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js';
        s.onload = () => res(window.htmlToImage);
        s.onerror = () => { libPromise = null; rej(new Error('lib')); };
        document.head.appendChild(s);
      });
    }
    return libPromise;
  }
  function download(dataUrl, name) {
    const a = document.createElement('a');
    a.href = dataUrl; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
  }
  const skip = (node) => !(node.classList && (node.classList.contains('fab-stack') || node.classList.contains('toast') || node.classList.contains('modal') || node.classList.contains('no-capture'))) && node.id !== 'snow';

  async function capture(el, opts) {
    const lib = await loadLib();
    try { return await lib.toPng(el, opts); }
    catch (e) { return await lib.toPng(el, { ...opts, skipFonts: true }); }
  }

  async function saveElementImage(el, name) {
    toast('⏳ جاري تجهيز الصورة...');
    try {
      const url = await capture(el, { pixelRatio: 2, backgroundColor: '#fffdf7', filter: skip, cacheBust: true });
      download(url, name);
      toast('✅ تم حفظ الصورة');
    } catch (e) {
      toast('تعذر حفظ الصورة، جرّب لقطة شاشة من الجهاز');
    }
  }
  window.saveElementImage = saveElementImage;

  async function screenshotViewport() {
    toast('📸 جاري أخذ لقطة الشاشة...');
    try {
      const w = document.documentElement.clientWidth, h = window.innerHeight, y = window.scrollY;
      const url = await capture(document.body, {
        width: w, height: h, pixelRatio: Math.min(2, window.devicePixelRatio || 1),
        backgroundColor: '#1c0509', filter: skip,
        style: { transform: `translateY(-${y}px)`, transformOrigin: 'top left' }
      });
      download(url, `screenshot-sir-ahmed-samir-${Date.now()}.png`);
      toast('✅ تم حفظ لقطة الشاشة');
    } catch (e) {
      toast('تعذر أخذ اللقطة، استخدم زر لقطة الشاشة في جهازك');
    }
  }

  /* ---------- Music (Web Audio, Jingle Bells – public domain) ---------- */
  const Music = (() => {
    let ctx = null, gain = null, playing = false, timer = null;
    const F = { C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, C4: 261.63, G4: 392.0, F4: 349.23 };
    const A = [['E5', 1], ['E5', 1], ['E5', 2], ['E5', 1], ['E5', 1], ['E5', 2], ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', .5], ['E5', 4],
      ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', .5], ['F5', 1], ['E5', 1], ['E5', 1], ['E5', .5], ['E5', .5]];
    const seq = [...A, ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2],
      ...A, ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4]];
    const beat = 0.36;
    function bell(freq, t, dur) {
      [[1, .55], [2, .18], [3, .06]].forEach(([mul, vol]) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = freq * mul;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(vol, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0008, t + Math.max(.35, dur * 1.4));
        o.connect(g); g.connect(gain);
        o.start(t); o.stop(t + dur * 1.5 + .1);
      });
    }
    function schedule() {
      let t = ctx.currentTime + 0.1;
      seq.forEach(([n, b]) => { bell(F[n], t, b * beat); t += b * beat; });
      timer = setTimeout(() => { if (playing) schedule(); }, (t - ctx.currentTime + 0.8) * 1000);
    }
    return {
      playing() { return playing; },
      toggle() {
        if (!ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return false;
          ctx = new AC(); gain = ctx.createGain(); gain.gain.value = 0.12; gain.connect(ctx.destination);
        }
        if (playing) { playing = false; clearTimeout(timer); gain.gain.setTargetAtTime(0, ctx.currentTime, .05); return false; }
        playing = true; ctx.resume(); gain.gain.setTargetAtTime(0.12, ctx.currentTime, .05); schedule(); return true;
      }
    };
  })();

  /* ---------- Snow ---------- */
  function initSnow() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = document.createElement('canvas');
    c.id = 'snow'; document.body.prepend(c);
    const x = c.getContext('2d');
    let W, H, flakes;
    const N = window.innerWidth < 700 ? 45 : 95;
    function size() { W = c.width = window.innerWidth; H = c.height = window.innerHeight; }
    function mk(top) { return { x: Math.random() * W, y: top ? -10 : Math.random() * H, r: Math.random() * 2.6 + .8, s: Math.random() * .8 + .35, w: Math.random() * 2 * Math.PI, g: Math.random() < .18 }; }
    size(); flakes = Array.from({ length: N }, () => mk(false));
    window.addEventListener('resize', size);
    (function tick() {
      x.clearRect(0, 0, W, H);
      for (const f of flakes) {
        f.y += f.s; f.w += .012; f.x += Math.sin(f.w) * .45;
        if (f.y > H + 5) Object.assign(f, mk(true));
        x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283);
        x.fillStyle = f.g ? 'rgba(255,226,154,.85)' : 'rgba(255,255,255,.8)';
        x.fill();
      }
      requestAnimationFrame(tick);
    })();
  }

  function initReveal() {
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12 });
    els.forEach((e) => io.observe(e));
  }

  /* =========================================================
     Governorate switcher (shared)
     ========================================================= */
  function govSwitchHTML(compact) {
    return `<div class="gov-switch ${compact ? 'compact' : ''}" role="tablist" aria-label="اختر المحافظة">
      ${GOVS.map((g) => `<button type="button" class="gov-btn" role="tab" data-gov="${g.id}" aria-selected="${g.id === GOV.id}" style="--gc:${g.color}">
        <span class="gov-ico">${g.icon}</span>
        <span class="gov-txt"><small>محافظة</small><b>${g.name}</b></span>
        ${statusBadge(g)}
      </button>`).join('')}
    </div>`;
  }

  /* =========================================================
     Wishes (click on poster)
     ========================================================= */
  const WISHES = [
    { ar: 'أتمنالك سنة كلها نجاح وتفوق، وتقفل امتحاناتك كلها الدرجة النهائية 💯', en: 'May 2027 be your best year ever!' },
    { ar: 'سنة جديدة = بداية جديدة. ذاكر بذكاء، ونام كويس، وثق في نفسك 💪', en: 'New year, new goals, new wins.' },
    { ar: 'أمنيتي ليك: إن اسمك يكون أول اسم في كشف الأوائل السنة دي 🏆', en: 'Dream big. Work hard. Shine bright.' },
    { ar: 'ربنا يجعل 2027 سنة فرح ليك ولأهلك، ويحقق كل اللي في بالك 🤲', en: 'Wishing you joy, health and success.' },
    { ar: 'الإنجليزي هيبقى أسهل مادة عندك السنة دي.. وعد مني 😉', en: 'English will be your superpower this year!' },
    { ar: 'كل ورقة امتحان هتمسكها السنة دي هتكون "Exam Time" بس بابتسامة 😄', en: 'Smile — you are ready for this!' },
    { ar: 'أتمنالك تحقق حلمك خطوة بخطوة.. وأول خطوة امتحان نصف العام 🚀', en: 'Every small step counts. Keep going!' },
    { ar: 'سنة سعيدة يا بطل! خلي 2027 سنة "أنا قدها" 🔥', en: 'You can do it — believe in yourself!' },
    { ar: 'أتمنالك راحة البال، وتركيز عالي، وذاكرة حديد قبل الامتحانات 🧠', en: 'Stay focused, stay calm, stay awesome.' },
    { ar: 'حبايب قلبي السقعانين.. كل سنة وانتم طيبين ودايماً متفوقين ❄️❤️', en: 'Happy New Year, my brilliant students!' },
    { ar: 'أمنيتي إنك تفرّح بابا وماما بالنتيجة.. وتفرّحني أنا كمان 😍', en: 'Make your family proud!' },
    { ar: 'السنة دي هتكون سنة الـ Full Mark في الإنجليزي إن شاء الله ⭐', en: 'Aim for the full mark!' },
    { ar: 'أتمنالك أصحاب حلوين، وأيام حلوة، ونتيجة أحلى 🎉', en: 'Good friends, good days, great results.' },
    { ar: 'متخافش من الامتحان.. الامتحان هو اللي يخاف منك السنة دي 😎', en: 'Fear nothing. You have got this!' },
    { ar: 'كل سنة وانت أقرب لحلمك.. وأنا معاك لحد ما توصله 🤝', en: 'I am always here to help you succeed.' }
  ];
  function nextWish() {
    let bag = [];
    try { bag = JSON.parse(store.get('wishBag') || '[]'); } catch (e) { bag = []; }
    if (!bag.length) {
      bag = WISHES.map((_, i) => i);
      for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; }
      const last = Number(store.get('wishLast'));
      if (bag[0] === last && bag.length > 1) bag.push(bag.shift());
    }
    const i = bag.shift();
    store.set('wishBag', JSON.stringify(bag)); store.set('wishLast', String(i));
    return WISHES[i];
  }
  function confetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = document.createElement('div'); box.className = 'confetti'; document.body.appendChild(box);
    const colors = ['#f2c14e', '#c8102e', '#1f8a63', '#fff', '#ffe29a'];
    for (let i = 0; i < 60; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + 'vw';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = Math.random() * .5 + 's';
      p.style.animationDuration = 1.6 + Math.random() * 1.4 + 's';
      p.style.transform = `rotate(${Math.random() * 360}deg)`;
      box.appendChild(p);
    }
    setTimeout(() => box.remove(), 3600);
  }
  function initWishes() {
    const trigger = $('#posterWish');
    if (!trigger) return;
    const m = document.createElement('div');
    m.className = 'modal no-print'; m.id = 'wishModal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    m.innerHTML = `<div class="modal-box wish-box">
      <button class="modal-close" type="button" aria-label="إغلاق">✕</button>
      <div class="wish-top"><span class="wish-avatar"></span><div><b class="en">Sir. Ahmed Samir</b><small>بيتمنالك في العام الجديد 🎄</small></div></div>
      <div class="wish-bubble"><p class="wish-ar"></p><p class="wish-en en"></p></div>
      <div class="wish-actions">
        <button class="btn btn-gold btn-sm" type="button" data-act="again">🎁 أمنية تانية</button>
        <button class="btn btn-ghost-dark btn-sm" type="button" data-act="share">${IC.share} ابعتها لصاحبك</button>
      </div>
    </div>`;
    document.body.appendChild(m);
    const show = () => {
      const w = nextWish();
      $('.wish-ar', m).textContent = w.ar; $('.wish-en', m).textContent = w.en;
      const b = $('.wish-bubble', m); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
      m.classList.add('open'); confetti();
      m._w = w;
    };
    const close = () => m.classList.remove('open');
    trigger.addEventListener('click', show);
    trigger.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(); } });
    m.addEventListener('click', (e) => { if (e.target === m) close(); });
    $('.modal-close', m).addEventListener('click', close);
    $('[data-act="again"]', m).addEventListener('click', show);
    $('[data-act="share"]', m).addEventListener('click', () => {
      const t = `🎄 أمنية العام الجديد من ${SITE.teacher}:\n${m._w.ar}\n${m._w.en}\n\nاعرف أمنيتك وجدول امتحاناتك 👇\n${location.href.split('#')[0]}`;
      window.open(`https://wa.me/?text=${encodeURIComponent(t)}`, '_blank', 'noopener');
    });
  }

  /* =========================================================
     PAGE: Home
     ========================================================= */
  function pageHome() {
    const gate = $('#govGate');
    const sel = $('#cdTarget');
    const box = $('#countdown');
    const info = $('#cdInfo');

    function renderGate() {
      gate.innerHTML = GOVS.map((g) => `<button type="button" class="gov-card ${g.id === GOV.id ? 'active' : ''}" data-gov="${g.id}" style="--gc:${g.color}" aria-pressed="${g.id === GOV.id}">
        <span class="gov-big">${g.icon}</span>
        <span class="gov-name"><small>محافظة</small>${g.name}</span>
        ${statusBadge(g)}
        <span class="gov-meta">${allGroups(g).length} جداول · آخر تحديث ${dateShort(g.updated)}</span>
        <span class="gov-cta">${g.id === GOV.id ? '✔ محافظتك' : 'اختار المحافظة'}</span>
      </button>`).join('');
    }
    function renderCdOptions() {
      sel.innerHTML = '<option value="start">بداية امتحانات نصف العام</option>';
      allGroups().forEach((g) => {
        if (!englishExam(g)) return;
        const o = document.createElement('option');
        o.value = g.id; o.textContent = `امتحان English — ${g.stage.short}: ${g.tab}`;
        sel.appendChild(o);
      });
      const saved = store.get('cdTarget');
      sel.value = saved && [...sel.options].some((o) => o.value === saved) ? saved : 'start';
    }
    function target() {
      if (sel.value === 'start') return { t: new Date(SITE.examsStart), label: `بداية امتحانات نصف العام — السبت 9 يناير 2027 (محافظة ${GOV.name})` };
      const g = allGroups().find((x) => x.id === sel.value);
      const en = englishExam(g);
      const [hh, mm] = en.from.split(':').map(Number);
      const d = pd(en.date); d.setHours(hh, mm);
      return { t: d, label: `${dateLong(en.date)} — ${fmtTime(en.from)}${g.shifts ? ' (الفترة الصباحية)' : ''}` };
    }
    function renderCd() {
      const { t, label } = target();
      info.textContent = label;
      const p = diffParts(t);
      if (!p) { box.innerHTML = '<div class="cd-box" style="grid-column:1/-1"><b>بالتوفيق 🎉</b><small>الامتحان بدأ — ربنا ينجحكم</small></div>'; return; }
      box.innerHTML = [['d', 'يوم'], ['h', 'ساعة'], ['m', 'دقيقة'], ['s', 'ثانية']].map(([k, l]) => `<div class="cd-box"><b>${p[k]}</b><small>${l}</small></div>`).join('');
    }
    function renderGrades() {
      $('#gradesGovName').textContent = GOV.name;
      $('#gradesStatus').innerHTML = statusBadge(GOV);
      $('#gradeGrid').innerHTML = allGroups().map((g) => {
        const f = firstExam(g), en = englishExam(g);
        return `<a class="grade-card reveal in" href="schedules.html#${GOV.id}/${g.id}">
          <span class="emoji">${g.stage.icon}</span>
          <span class="stage-chip">${g.stage.name}</span>
          <h3>${g.tab}</h3>
          <p>أول امتحان: <b>${dateLong(f.date)}</b></p>
          ${en ? `<p class="en-date">🇬🇧 English: ${dayName(en.date)} ${pd(en.date).getDate()} يناير</p>` : ''}
          <span class="go">اعرض الجدول ←</span>
        </a>`;
      }).join('');
    }
    gate.addEventListener('click', (e) => {
      const b = e.target.closest('.gov-card'); if (!b) return;
      setGov(b.dataset.gov); store.set('cdTarget', 'start');
      renderGate(); renderCdOptions(); renderCd(); renderGrades();
      toast(`${GOV.icon} تم اختيار محافظة ${GOV.name}`);
      $('#grades').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    sel.addEventListener('change', () => { store.set('cdTarget', sel.value); renderCd(); });
    renderGate(); renderCdOptions(); renderGrades();
    startTimer(renderCd);
    initWishes();
  }

  /* =========================================================
     PAGE: Schedules
     ========================================================= */
  function subjectHTML(it) {
    return `<div class="subject ${it.en ? 'en-sub' : ''}">
      <div>
        <div class="sname">${it.name}${it.note ? ` <span class="pill note">${it.note}</span>` : ''}</div>
        ${it.en ? `<span class="en-badge">★ <span class="en">English with Sir. Ahmed Samir</span></span>` : ''}
      </div>
      <div class="stime">
        <span class="pill time">🕗 ${fmtTime(it.from)} ← ${fmtTime(it.to)}</span>
        <span class="pill dur">⏱ ${itDur(it)}</span>
      </div>
    </div>`;
  }
  function daysHTML(rows) {
    const tk = todayKey();
    return `<div class="days">${rows.map((r) => {
      const d = pd(r.date);
      const cls = ['day'];
      if (r.items.some((i) => i.en)) cls.push('has-en');
      if (r.date < tk) cls.push('past');
      if (r.date === tk) cls.push('today');
      return `<div class="${cls.join(' ')}">
        <div class="day-date"><span class="dname">${DAYS[d.getDay()]}</span><span class="dnum">${d.getDate()}</span><span class="dmon">${MONTHS[d.getMonth()]} ${d.getFullYear()}</span></div>
        <div class="subjects">${r.items.map(subjectHTML).join('')}</div>
      </div>`;
    }).join('')}</div>`;
  }

  function pageSchedules() {
    const root = $('#scheduleApp');
    const state = { stage: GOV.stages[0].id, group: GOV.stages[0].groups[0].id, shift: store.get('shift') || 'morning' };
    const fromHash = () => {
      const raw = decodeURIComponent(location.hash.replace('#', ''));
      if (!raw) return;
      const [a, b] = raw.split('/');
      let key = a;
      if (govById(a)) { setGov(a); key = b; }
      if (!key) { state.stage = GOV.stages[0].id; state.group = GOV.stages[0].groups[0].id; return; }
      const st = GOV.stages.find((s) => s.id === key);
      if (st) { state.stage = st.id; state.group = st.groups[0].id; return; }
      const f = findGroup(key);
      if (f) { setGov(f.gov.id); state.stage = f.stage.id; state.group = f.group.id; }
    };
    fromHash();
    window.addEventListener('hashchange', () => { fromHash(); render(); });
    let cdTimer = null;

    function render() {
      const stage = GOV.stages.find((s) => s.id === state.stage) || GOV.stages[0];
      state.stage = stage.id;
      const g = stage.groups.find((x) => x.id === state.group) || stage.groups[0];
      state.group = g.id;
      const shift = g.shifts ? state.shift : 'morning';
      const rows = mainRows(g, shift);
      const xrows = extraRows(g, shift);
      const en = (() => {
        const row = rows.find((r) => r.items.some((i) => i.en));
        if (!row) return null;
        return { date: row.date, it: row.items.find((i) => i.en) };
      })();
      const setHash = () => history.replaceState(null, '', `#${GOV.id}/${state.group}`);

      root.innerHTML = `
        ${govSwitchHTML(true)}
        <div class="stage-tabs" role="tablist" aria-label="المراحل الدراسية">
          ${GOV.stages.map((s) => `<button class="stage-tab" role="tab" aria-selected="${s.id === stage.id}" data-stage="${s.id}"><span class="ico">${s.icon}</span>${s.name}</button>`).join('')}
        </div>
        <div class="grade-tabs" role="tablist" aria-label="الصفوف">
          ${stage.groups.map((x) => `<button class="grade-tab" role="tab" aria-selected="${x.id === g.id}" data-group="${x.id}">${x.tab}</button>`).join('')}
        </div>

        <article class="sheet" id="sheet">
          <div class="sheet-head">
            <div>
              <div class="meta">محافظة ${GOV.name} · مديرية التربية والتعليم · ${stage.name}</div>
              <h2>جدول امتحان ${g.title}</h2>
              <span class="term">نصف العام ${SITE.year}</span>
              ${g.shifts ? `<span class="term" style="background:var(--wine-700)">${shift === 'morning' ? '☀️ الفترة الصباحية' : '🌙 الفترة المسائية'}</span>` : ''}
              ${statusBadge(GOV)}
            </div>
            <div class="sheet-sign">Sir. Ahmed Samir<small>English Teacher · ${SITE.phones[0]}</small></div>
          </div>

          <div class="sheet-tools no-capture">
            ${g.shifts ? `<div class="shift-switch" role="group" aria-label="الفترة">
              <button type="button" data-shift="morning" aria-pressed="${shift === 'morning'}">☀️ صباحي</button>
              <button type="button" data-shift="evening" aria-pressed="${shift === 'evening'}">🌙 مسائي</button>
            </div>` : '<span style="margin-inline-end:auto"></span>'}
            <button class="tool-btn hot" type="button" data-act="mine">🪪 جدولي باسمي</button>
            <button class="tool-btn" type="button" data-act="print">${IC.print} طباعة</button>
            <button class="tool-btn" type="button" data-act="img">${IC.image} حفظ كصورة</button>
            <button class="tool-btn" type="button" data-act="share">${IC.share} مشاركة</button>
          </div>

          ${GOV.statusTone === 'warn' ? `<div class="warn-note">⚠️ هذا الجدول <b>مقترح</b> من مديرية التربية والتعليم بمحافظة ${GOV.name} وقابل للتعديل — آخر تحديث للموقع: ${dateShort(GOV.updated)}</div>` : ''}

          ${en ? `<div class="en-countdown">
            <span class="flag">🇬🇧</span>
            <div><strong>امتحان الإنجليزي:</strong> ${dateLong(en.date)} — ${fmtTime(en.it.from)}</div>
            <div class="mini-cd" id="miniCd"></div>
          </div>` : ''}

          <h3 class="block-title"><span class="dot"></span>المواد الأساسية (المضافة للمجموع)</h3>
          ${daysHTML(rows)}

          ${xrows.length ? `<h3 class="block-title alt"><span class="dot"></span>${g.extraTitle || 'المواد العملية والمواد التي لا تضاف للمجموع'}</h3>${daysHTML(xrows)}` : ''}

          ${g.pre && g.pre.length ? `<h3 class="block-title alt"><span class="dot"></span>امتحانات تسبق الجدول (عملي / شفوي / تقييم)</h3>
            <ul class="pre-list">${g.pre.map((p) => `<li><span class="pdate">${dayName(p.date)} ${pd(p.date).getDate()}/${pd(p.date).getMonth() + 1}/${pd(p.date).getFullYear()}</span><span>${p.text}</span></li>`).join('')}</ul>` : ''}

          ${g.notes && g.notes.length ? `<h3 class="block-title"><span class="dot"></span>ملاحظات</h3><ul class="notes">${g.notes.map((n) => `<li>${n}</li>`).join('')}</ul>` : ''}

          <div class="sheet-foot">
            <p>📚 مذكرات · مراجعات نهائية · اختبارات — واتساب: <span class="en">${SITE.phones[0]}</span> · <span class="en">${SITE.phones[1]}</span></p>
            <span class="src">المصدر: ${GOV.source} · آخر تحديث ${dateShort(GOV.updated)}</span>
          </div>
        </article>

        ${stage.id === 'secondary' ? `<div class="sec3-note reveal in">
          <div><b style="color:var(--gold-light)">🎓 الصف الثالث الثانوي؟</b><br><span style="opacity:.85">مش موجود في جدول نصف العام — جهّز نفسك من دلوقتي بالمراجعات النهائية لامتحان الثانوية العامة.</span></div>
          <a class="btn btn-gold btn-sm" href="services.html#order">اطلب المراجعة النهائية</a>
        </div>` : ''}
      `;

      $$('.gov-btn', root).forEach((b) => b.addEventListener('click', () => {
        if (b.dataset.gov === GOV.id) return;
        setGov(b.dataset.gov);
        const st = GOV.stages.find((s) => s.id === state.stage) || GOV.stages[0];
        state.stage = st.id; state.group = st.groups[0].id;
        setHash(); render(); toast(`${GOV.icon} جداول محافظة ${GOV.name}`);
      }));
      $$('.stage-tab', root).forEach((b) => b.addEventListener('click', () => {
        state.stage = b.dataset.stage; state.group = GOV.stages.find((s) => s.id === state.stage).groups[0].id;
        setHash(); render();
      }));
      $$('.grade-tab', root).forEach((b) => b.addEventListener('click', () => { state.group = b.dataset.group; setHash(); render(); }));
      $$('[data-shift]', root).forEach((b) => b.addEventListener('click', () => { state.shift = b.dataset.shift; store.set('shift', state.shift); render(); }));
      $('[data-act="print"]', root).addEventListener('click', () => window.print());
      $('[data-act="share"]', root).addEventListener('click', () => openShare());
      $('[data-act="img"]', root).addEventListener('click', () => saveElementImage($('#sheet'), `جدول-${GOV.name}-${g.tab.replace(/\s+/g, '-')}${g.shifts ? (shift === 'evening' ? '-مسائي' : '-صباحي') : ''}.png`));
      $('[data-act="mine"]', root).addEventListener('click', () => openMyCard(g, stage, shift));

      if (cdTimer) { clearInterval(cdTimer); timers.delete(cdTimer); }
      if (en) {
        const [hh, mm] = en.it.from.split(':').map(Number);
        const t = pd(en.date); t.setHours(hh, mm);
        const el = $('#miniCd');
        cdTimer = startTimer(() => {
          const p = diffParts(t);
          el.innerHTML = p ? `<span>${p.d}<small>يوم</small></span><span>${p.h}<small>س</small></span><span>${p.m}<small>د</small></span><span>${p.s}<small>ث</small></span>` : '<span>بالتوفيق 🎉</span>';
        });
      }
    }
    render();
  }

  /* =========================================================
     "My schedule" personal card
     ========================================================= */
  function openMyCard(g, stage, shift) {
    let m = $('#myModal');
    if (!m) {
      m = document.createElement('div');
      m.className = 'modal no-print'; m.id = 'myModal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
      m.innerHTML = `<div class="modal-box my-box">
        <button class="modal-close" type="button" aria-label="إغلاق">✕</button>
        <h3>🪪 اعمل جدولك باسمك</h3>
        <label class="my-label" for="myName">اكتب اسمك</label>
        <input id="myName" class="my-input" maxlength="30" placeholder="مثال: يوسف محمد" autocomplete="name">
        <div class="my-preview"><div id="myCard"></div></div>
        <div class="wish-actions">
          <button class="btn btn-gold btn-sm" type="button" data-act="save">${IC.image} حفظ صورة</button>
          <button class="btn btn-wa btn-sm" type="button" data-act="share">${IC.share} شارك الكارت</button>
        </div>
      </div>`;
      document.body.appendChild(m);
      const close = () => m.classList.remove('open');
      m.addEventListener('click', (e) => { if (e.target === m) close(); });
      $('.modal-close', m).addEventListener('click', close);
      $('#myName', m).addEventListener('input', (e) => { store.set('myName', e.target.value); m._render(); });
      $('[data-act="save"]', m).addEventListener('click', () => {
        if (!$('#myName', m).value.trim()) { toast('اكتب اسمك الأول ✍️'); $('#myName', m).focus(); return; }
        saveElementImage($('#myCard', m).firstElementChild, `جدول-${$('#myName', m).value.trim()}.png`);
      });
      $('[data-act="share"]', m).addEventListener('click', () => shareMyCard(m));
    }
    m._render = () => {
      const name = ($('#myName', m).value || '').trim() || 'اسمك هنا';
      const rows = mainRows(g, shift);
      $('#myCard', m).innerHTML = `<div class="my-card">
        <div class="mc-top">
          <div class="mc-brand en">Sir. Ahmed Samir</div>
          <div class="mc-year">🎄 2027</div>
        </div>
        <div class="mc-hello">جدول امتحانات</div>
        <div class="mc-name">${name.replace(/[<>&"]/g, '')}</div>
        <div class="mc-meta">${stage.icon} ${g.tab} · محافظة ${GOV.name}${g.shifts ? ` · ${shift === 'morning' ? '☀️ صباحي' : '🌙 مسائي'}` : ''}</div>
        <div class="mc-list">
          ${rows.map((r) => `<div class="mc-row ${r.items.some((i) => i.en) ? 'is-en' : ''}">
            <div class="mc-d"><b>${pd(r.date).getDate()}</b><small>${dayName(r.date)}</small></div>
            <div class="mc-s">${r.items.map((i) => `<div>${i.en ? '★ ' : ''}${i.name}${i.note ? ` (${i.note})` : ''}<span>${fmtTime(i.from)} - ${fmtTime(i.to)}</span></div>`).join('')}</div>
          </div>`).join('')}
        </div>
        <div class="mc-foot">
          <div>بالتوفيق يا بطل 💪<br><small>مذكرات · مراجعات · اختبارات</small></div>
          <div class="en mc-ph">${SITE.phones[0]}<br>${SITE.phones[1]}</div>
        </div>
        ${GOV.statusTone === 'warn' ? '<div class="mc-warn">* جدول مقترح وقابل للتعديل</div>' : ''}
      </div>`;
    };
    $('#myName', m).value = store.get('myName') || '';
    m._render();
    m.classList.add('open');
    setTimeout(() => $('#myName', m).focus(), 50);
  }
  async function shareMyCard(m) {
    if (!$('#myName', m).value.trim()) { toast('اكتب اسمك الأول ✍️'); return; }
    toast('⏳ جاري تجهيز الكارت...');
    try {
      const url = await capture($('#myCard', m).firstElementChild, { pixelRatio: 2, backgroundColor: '#2a0810', filter: skip });
      const blob = await (await fetch(url)).blob();
      const file = new File([blob], 'my-exams-2027.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'جدول امتحاناتي', text: `جدول امتحاناتي 2027 مع ${SITE.teacher} 🎄 ${location.href.split('#')[0]}` });
      } else {
        download(url, 'my-exams-2027.png');
        toast('✅ اتحفظت الصورة — شيّرها على الستوري');
      }
    } catch (e) { if (e && e.name !== 'AbortError') toast('تعذر المشاركة، جرّب حفظ صورة'); }
  }

  /* =========================================================
     PAGE: Calendar (January 2027)
     ========================================================= */
  function pageCalendar() {
    const filter = $('#calFilter');
    const govBox = $('#calGov');
    let current = store.get('calGroup') || 'all';
    let selected = null;
    const groups = () => allGroups();

    function renderFilter() {
      govBox.innerHTML = govSwitchHTML(true);
      if (current !== 'all' && !groups().some((g) => g.id === current)) current = 'all';
      filter.innerHTML = `<button class="chip" data-g="all">🗓 كل الصفوف</button>` +
        groups().map((g) => `<button class="chip" data-g="${g.id}">${g.stage.icon} ${g.tab}</button>`).join('');
      $$('.gov-btn', govBox).forEach((b) => b.addEventListener('click', () => {
        setGov(b.dataset.gov); current = 'all'; selected = null; renderFilter(); renderGrid();
        toast(`${GOV.icon} تقويم محافظة ${GOV.name}`);
      }));
    }

    function events() {
      const map = {};
      const add = (date, ev) => { (map[date] = map[date] || []).push(ev); };
      groups().filter((g) => current === 'all' || g.id === current).forEach((g) => {
        const pair = (rowsM, rowsE, kind) => rowsM.forEach((r) => r.items.forEach((it) => {
          let eve = null;
          if (g.shifts && rowsE) {
            const er = rowsE.find((x) => x.date === r.date);
            eve = er ? er.items.find((x) => x.name === it.name) : null;
          }
          add(r.date, { g, it, kind, eve });
        }));
        pair(mainRows(g, 'morning'), g.shifts ? mainRows(g, 'evening') : null, 'main');
        pair(extraRows(g, 'morning'), g.shifts && g.extra && !Array.isArray(g.extra) ? extraRows(g, 'evening') : null, 'extra');
      });
      return map;
    }

    function renderGrid() {
      $$('.chip', filter).forEach((c) => c.setAttribute('aria-pressed', c.dataset.g === current));
      $('#calGovName').textContent = `محافظة ${GOV.name}`;
      const map = events();
      const cal = $('#calGrid');
      const dows = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
      let html = dows.map((d, i) => `<div class="cal-dow ${i === 6 ? 'fri' : ''}">${d}</div>`).join('');
      const offset = (new Date(2027, 0, 1).getDay() + 1) % 7;
      for (let i = 0; i < offset; i++) html += '<div class="cal-cell empty"></div>';
      const tk = todayKey();
      for (let d = 1; d <= 31; d++) {
        const key = `2027-01-${String(d).padStart(2, '0')}`;
        const dt = new Date(2027, 0, d);
        const evs = map[key] || [];
        const cls = ['cal-cell'];
        if (dt.getDay() === 5) cls.push('fri');
        if (HOLIDAYS[key]) cls.push('holiday');
        if (evs.length) cls.push('exam');
        if (evs.some((e) => e.it.en && e.kind === 'main')) cls.push('en-day');
        if (key === tk) cls.push('today');
        if (key === selected) cls.push('selected');
        const shown = evs.slice(0, 2).map((e) => `<span class="tag ${e.it.en ? 'en' : ''} ${e.kind === 'extra' ? 'extra' : ''}">${e.it.en ? '★ ' : ''}${e.it.name.split(' (')[0].split(' - ')[0]}</span>`).join('');
        const more = evs.length > 2 ? `<span class="more" data-n="+${evs.length - 2}">+${evs.length - 2} أخرى</span>` : '';
        const hol = HOLIDAYS[key] ? `<span class="tag hol">🎉 ${HOLIDAYS[key]}</span>` : '';
        const tagName = evs.length ? 'button' : 'div';
        html += `<${tagName} ${evs.length ? 'type="button"' : ''} class="${cls.join(' ')}" data-date="${key}" ${evs.length ? `aria-label="${dateLong(key)}: ${evs.length} امتحان"` : ''}><span class="n">${d}</span>${shown}${more}${hol}</${tagName}>`;
      }
      cal.innerHTML = html;
      $$('.cal-cell.exam', cal).forEach((c) => c.addEventListener('click', () => { selected = c.dataset.date; renderGrid(); if (window.innerWidth < 980) $('#dayPanel').scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
      renderPanel(map);
      renderPre();
    }

    function renderPanel(map) {
      const p = $('#dayPanel');
      if (!selected || !map[selected]) {
        const keys = Object.keys(map).sort();
        selected = keys.find((k) => k >= todayKey()) || keys[0] || null;
        $$('.cal-cell').forEach((c) => c.classList.toggle('selected', c.dataset.date === selected));
      }
      if (!selected) { p.innerHTML = '<h3>اختر يوماً</h3><p class="hint">لا توجد امتحانات لهذا الاختيار في يناير.</p>'; return; }
      const evs = map[selected];
      p.innerHTML = `<h3>📅 ${dateLong(selected)}</h3>
        <p class="hint">${evs.length} امتحان · محافظة ${GOV.name} ${statusBadge(GOV)}</p>
        ${evs.map((e) => `<div class="dp-item ${e.it.en ? 'en-sub' : ''}">
          <div class="g">${e.g.stage.icon} ${e.g.stage.short} — ${e.g.tab}${e.kind === 'extra' ? ' · لا تضاف للمجموع' : ''}</div>
          <div class="s">${e.it.en ? '🇬🇧 ' : ''}${e.it.name}${e.it.note ? ` (${e.it.note})` : ''}</div>
          <div style="margin-top:.3rem;display:flex;gap:.4rem;flex-wrap:wrap">
            <span class="pill time">${e.eve ? '☀️ ' : '🕗 '}${fmtTime(e.it.from)} ← ${fmtTime(e.it.to)}</span>
            ${e.eve ? `<span class="pill time">🌙 ${fmtTime(e.eve.from)} ← ${fmtTime(e.eve.to)}</span>` : ''}
            <span class="pill dur">⏱ ${itDur(e.it)}</span>
          </div>
        </div>`).join('')}
        <a class="btn btn-red btn-sm" style="margin-top:1rem;width:100%" href="schedules.html#${GOV.id}/${current === 'all' ? evs[0].g.id : current}">عرض الجدول الكامل</a>`;
    }

    function renderPre() {
      const box = $('#preBox');
      const list = groups().filter((g) => current === 'all' || g.id === current)
        .flatMap((g) => (g.pre || []).map((p) => ({ ...p, g })))
        .sort((a, b) => a.date.localeCompare(b.date));
      box.innerHTML = list.length ? `<h4>🎄 امتحانات عملية/شفوية/تقييم قبل يناير (ديسمبر 2026)</h4>
        <ul class="pre-list">${list.map((p) => `<li style="background:rgba(255,248,236,.92);color:var(--ink)"><span class="pdate">${dayName(p.date)} ${pd(p.date).getDate()}/12</span><span><b>${p.g.tab}:</b> ${p.text}</span></li>`).join('')}</ul>` : '';
    }

    filter.addEventListener('click', (e) => {
      const b = e.target.closest('.chip'); if (!b) return;
      current = b.dataset.g; store.set('calGroup', current); selected = null; renderGrid();
    });
    $('#calImg').addEventListener('click', () => saveElementImage($('#calendarCard'), `تقويم-يناير-2027-${GOV.name}.png`));
    renderFilter();
    renderGrid();
  }

  /* =========================================================
     PAGE: Services (+ order form)
     ========================================================= */
  function pageServices() {
    $$('.svc').forEach((card) => {
      let stage = 'ابتدائي';
      const btns = $$('.stage-pick button', card);
      btns.forEach((b) => b.addEventListener('click', () => {
        stage = b.textContent.trim();
        btns.forEach((x) => x.setAttribute('aria-pressed', x === b));
      }));
      $('.order-btn', card).addEventListener('click', () => {
        const svc = card.dataset.service;
        window.open(waLink(`مرحباً مستر أحمد سمير 👋\nعايز أطلب: ${svc}\nالمرحلة: ${stage}\nمن فضلك ابعتلي التفاصيل والسعر.`), '_blank', 'noopener');
      });
    });

    const GR = {
      'ابتدائي': ['الصف الأول', 'الصف الثاني', 'الصف الثالث', 'الصف الرابع', 'الصف الخامس', 'الصف السادس'],
      'إعدادي': ['الصف الأول', 'الصف الثاني', 'الصف الثالث'],
      'ثانوي': ['الصف الأول', 'الصف الثاني', 'الصف الثالث']
    };
    const f = $('#orderForm');
    if (!f) return;
    const st = $('#oStage', f), gr = $('#oGrade', f);
    const og = $('#oGov', f);
    if (og) { og.innerHTML = GOVS.map((g) => `<option>${g.name}</option>`).join('') + '<option>محافظة أخرى</option>'; og.value = GOV.name; }
    const fill = () => { gr.innerHTML = GR[st.value].map((g) => `<option>${g} ${st.value === 'ابتدائي' ? 'الابتدائي' : st.value === 'إعدادي' ? 'الإعدادي' : 'الثانوي'}</option>`).join(''); };
    st.addEventListener('change', fill); fill();
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const svcs = $$('input[name="svc"]:checked', f).map((i) => i.value);
      if (!svcs.length) { toast('اختار خدمة واحدة على الأقل ✋'); return; }
      const name = $('#oName', f).value.trim();
      const phone = $('#oPhone', f).value.trim();
      const school = $('#oSchool', f).value;
      const notes = $('#oNotes', f).value.trim();
      const gov = $('#oGov', f) ? $('#oGov', f).value : '';
      const msg = `📚 طلب جديد — ${SITE.teacher}\n\n👤 الاسم: ${name}\n📞 الموبايل: ${phone || '-'}\n📍 المحافظة: ${gov || '-'}\n🏫 المرحلة: ${st.value} — ${gr.value}\n🏷 نوع المدرسة: ${school}\n✅ المطلوب: ${svcs.join(' + ')}${notes ? `\n📝 ملاحظات: ${notes}` : ''}`;
      window.open(waLink(msg), '_blank', 'noopener');
    });
  }

  /* =========================================================
     PWA: service worker + install button
     ========================================================= */
  function initPWA() {
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
    const btns = $$('[data-install], [data-install-cta]');
    let deferred = null;
    const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    if (standalone) { btns.forEach((b) => b.remove()); const ab = $('.app-band'); if (ab) ab.remove(); return; }
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault(); deferred = e;
      btns.forEach((b) => b.hidden = false);
    });
    if (isIOS) btns.forEach((b) => b.hidden = false);
    btns.forEach((b) => b.addEventListener('click', async () => {
      if (deferred) {
        deferred.prompt();
        const r = await deferred.userChoice;
        if (r.outcome === 'accepted') { toast('🎉 تم تثبيت التطبيق'); btns.forEach((x) => x.hidden = true); }
        deferred = null;
      } else if (isIOS) {
        toast('من سفاري: اضغط زرار المشاركة ⬆️ ثم "إضافة إلى الشاشة الرئيسية"');
      } else {
        toast('من قائمة المتصفح ⋮ اختار "تثبيت التطبيق" أو "إضافة للشاشة الرئيسية"');
      }
    }));
    window.addEventListener('appinstalled', () => btns.forEach((x) => x.hidden = true));
  }

  /* =========================================================
     Init
     ========================================================= */
  document.addEventListener('DOMContentLoaded', () => {
    initSnow();
    initNav();
    initFabs();
    buildShareModal();
    const page = document.body.dataset.page;
    if (page === 'home') pageHome();
    if (page === 'schedules') pageSchedules();
    if (page === 'calendar') pageCalendar();
    if (page === 'services') pageServices();
    $$('[data-share]').forEach((b) => b.addEventListener('click', openShare));
    initReveal();
    initPWA();
  });
})();
