/* Team Alpha · Command Center — frontend logic */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const TAU = Math.PI * 2;
  const SVGNS = 'http://www.w3.org/2000/svg';

  /* ------------------------------------------------------------------ */
  /* Icons                                                               */
  /* ------------------------------------------------------------------ */
  const ICONS = {
    home: '<path d="M3.5 11.2 12 4l8.5 7.2"/><path d="M5.8 9.8V20h12.4V9.8"/>',
    business: '<rect x="4.5" y="4" width="15" height="16" rx="2"/><path d="M8.5 8.5h2.2M13.3 8.5h2.2M8.5 12h2.2M13.3 12h2.2M8.5 15.5h2.2M13.3 15.5h2.2"/>',
    marketing: '<path d="M5 19.5v-6M9.7 19.5V8M14.4 19.5v-8.2M19 19.5V4.5"/>',
    content: '<path d="M8 5.2v13.6L18.8 12 8 5.2z"/>',
    myai: '<path d="M12 4 4 19.5h16L12 4z"/><path d="M8.6 14.2h6.8"/>',
    howto: '<path d="M9 9.2a3 3 0 1 1 4.7 2.5c-.9.6-1.7 1.3-1.7 2.6"/><circle cx="12" cy="17.7" r=".9" fill="currentColor" stroke="none"/>',
    website: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.2"/><path d="M3.5 9h17M8.2 9v10.5"/>',
    todo: '<rect x="4" y="4" width="16" height="16" rx="3.6"/><path d="m8.4 12.1 2.5 2.5 4.8-5"/>',
    calling: '<path d="M12 3.6c.7 4.4 2.4 6.1 6.8 6.8-4.4.7-6.1 2.4-6.8 6.8-.7-4.4-2.4-6.1-6.8-6.8 4.4-.7 6.1-2.4 6.8-6.8z"/><path d="M18 16.4c.3 1.5.9 2.1 2.4 2.4-1.5.3-2.1.9-2.4 2.4-.3-1.5-.9-2.1-2.4-2.4 1.5-.3 2.1-.9 2.4-2.4z"/>',
    planner: '<path d="M12 3.8 20.2 12 12 20.2 3.8 12 12 3.8z"/>',
    profile: '<path d="M12 3.4 19.6 7.7v8.6L12 20.6 4.4 16.3V7.7L12 3.4z"/><circle cx="12" cy="10.2" r="2.3"/><path d="M7.8 16.1c.9-1.9 2.5-2.7 4.2-2.7s3.3.8 4.2 2.7"/>',
    news: '<circle cx="12" cy="12" r="8.2"/><path d="M3.8 12h16.4M12 3.8c2.7 2.4 4 5.1 4 8.2s-1.3 5.8-4 8.2c-2.7-2.4-4-5.1-4-8.2s1.3-5.8 4-8.2z"/>',
    star: '<path d="M12 2.8c.7 5 2.5 6.8 7.5 7.5-5 .7-6.8 2.5-7.5 7.5-.7-5-2.5-6.8-7.5-7.5 5-.7 6.8-2.5 7.5-7.5z" fill="currentColor" stroke="none"/>',
    lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2.4"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    chevDown: '<path d="m6 9 6 6 6-6"/>',
    mic: '<rect x="9" y="3.5" width="6" height="10.5" rx="3"/><path d="M5.8 11.5a6.2 6.2 0 0 0 12.4 0M12 17.7V21M9.2 21h5.6"/>',
    speaker: '<path d="M4.5 9.5v5h3.3l4.6 3.8V5.7L7.8 9.5H4.5z"/><path d="M15.6 9.3a3.8 3.8 0 0 1 0 5.4M18 7a7 7 0 0 1 0 10"/>',
    mute: '<path d="M4.5 9.5v5h3.3l4.6 3.8V5.7L7.8 9.5H4.5z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>',
    weather: '<path d="M3 8h11.5a2.8 2.8 0 1 0-2.8-2.8M3 12h16.5a2.8 2.8 0 1 1-2.8 2.8M3 16h8.5"/>',
    check: '<path d="m5 12.6 4.4 4.4L19 6.8"/>',
    copy: '<rect x="8" y="8" width="11" height="11" rx="2.4"/><path d="M16 8V6.4A2.4 2.4 0 0 0 13.6 4H6.4A2.4 2.4 0 0 0 4 6.4v7.2A2.4 2.4 0 0 0 6.4 16H8"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    phone: '<path d="M5.2 4.5h3.3l1.6 4-2 1.4a11 11 0 0 0 6 6l1.4-2 4 1.6v3.3a1.5 1.5 0 0 1-1.6 1.5C10 19.6 4.4 14 3.7 6.1a1.5 1.5 0 0 1 1.5-1.6z"/>',
    coin: '<circle cx="12" cy="12" r="8.5"/><path d="M14.8 9.3c-.5-.9-1.5-1.4-2.8-1.4-1.7 0-2.9.8-2.9 2 0 1.3 1.1 1.7 2.9 2 1.8.3 2.9.7 2.9 2 0 1.2-1.2 2-2.9 2-1.3 0-2.4-.5-2.9-1.5M12 6.4v1.5M12 16.1v1.5"/>',
    refresh: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4.5v4.2h-4.2"/>',
    log: '<path d="M5 6.5h14M5 12h14M5 17.5h9"/>',
  };
  const ic = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ------------------------------------------------------------------ */
  /* Data                                                                */
  /* ------------------------------------------------------------------ */
  const NAV = {
    left: [
      { id: 'home', label: 'Home', icon: 'home', y: 199 },
      { id: 'business', label: 'Business', icon: 'business', y: 321 },
      { id: 'marketing', label: 'Marketing', icon: 'marketing', y: 470, badge: 3 },
      { id: 'content', label: 'Content Forge', icon: 'content', y: 620 },
      { id: 'myai', label: 'My AI', icon: 'myai', y: 762 },
      { id: 'howto', label: "How To's", icon: 'howto', y: 892 },
    ],
    right: [
      { id: 'website', label: 'Website Builder', icon: 'website', y: 199 },
      { id: 'todo', label: 'To Do List', icon: 'todo', y: 321 },
      { id: 'calling', label: 'True Calling', icon: 'calling', y: 470 },
      { id: 'planner', label: 'Business Planner', icon: 'planner', y: 620 },
      { id: 'profile', label: 'My Profile', icon: 'profile', y: 762 },
      { id: 'news', label: 'News Center', icon: 'news', y: 892 },
    ],
  };

  const BOTS = {
    jervus: { name: 'Jervus', role: 'Commander', idle: 'I’m Jervus, speak to me.', type: 'Type to Jervus...' },
    atlas: { name: 'Atlas', role: 'Sales', idle: 'Atlas here. Let’s close deals.', type: 'Type to Atlas...' },
    nova: { name: 'Nova', role: 'Content', idle: 'Nova ready. What shall we create?', type: 'Type to Nova...' },
  };

  const SOCIALS = [
    ['X', 'x.com', 'https://x.com/'],
    ['Instagram', 'instagram.com', 'https://www.instagram.com/'],
    ['YouTube', 'youtube.com', 'https://www.youtube.com/'],
    ['TikTok', 'tiktok.com', 'https://www.tiktok.com/'],
    ['LinkedIn', 'linkedin.com', 'https://www.linkedin.com/'],
  ];

  const NEWS = [
    ['TECHDAILY', '2H AGO', 'AI assistants move into small business', 'New command-style dashboards put one assistant in front of every tool a small team uses.'],
    ['MARKET WATCH', '5H AGO', 'Retreat bookings climb 18% this summer', 'Mountain lodges near Lake Superior report the strongest June and July in five years.'],
    ['LAKE SHORE JOURNAL', '1D AGO', 'Summer festival returns on July 24', 'The lakeside festival brings live music, food stalls, and a night market to the harbor.'],
  ];

  const state = {
    nav: 'home',
    paneNav: null,
    mode: 'live',
    listening: false,
    sound: true,
    light: 0,
    name: 'Scott Anderson',
    bot: 'jervus',
    personality: 'calm',
    clock24: false,
    sessions: [],
    sessionId: null,
    coin: 1250,
    coinClaimed: false,
    leftOff: false,
    rightOff: false,
    campaigns: [
      { id: 'winter', name: 'Winter Escape', meta: '2,400 clicks · 148 leads', status: 'live' },
      { id: 'promo', name: 'Lake Shore Promo', meta: 'Starts Jul 18 · 3 posts', status: 'live' },
      { id: 'email', name: 'Email · July Offers', meta: 'Draft · 1,200 readers', status: 'draft' },
    ],
    todos: [
      { text: 'Confirm the Northwind proposal', done: false },
      { text: 'Review the Winter Escape campaign', done: false },
      { text: 'Record a short lodge tour reel', done: false },
      { text: 'Reply to Dana about the booking', done: true },
      { text: 'Order new fireplace logs', done: true },
    ],
    log: [],
  };

  const firstWord = () => (state.name.trim().split(/\s+/)[0] || 'Scott');

  /* ------------------------------------------------------------------ */
  /* Small utilities                                                     */
  /* ------------------------------------------------------------------ */
  function rng(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const rand = rng(20260716);

  function toast(msg, ms = 2700) {
    const host = $('#toasts');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    host.appendChild(el);
    while (host.children.length > 3) host.firstElementChild.remove();
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 280); }, ms);
  }

  let audio = null;
  function blip(freq = 920, dur = 0.06, vol = 0.035) {
    if (!state.sound) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === 'suspended') audio.resume();
      const o = audio.createOscillator(), g = audio.createGain();
      o.type = 'sine';
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, audio.currentTime);
      g.gain.linearRampToValueAtTime(vol, audio.currentTime + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + dur);
      o.connect(g); g.connect(audio.destination);
      o.start(); o.stop(audio.currentTime + dur + 0.03);
    } catch (_) { /* audio is optional */ }
  }

  async function copyText(text, okMsg) {
    try {
      await navigator.clipboard.writeText(text);
      toast(okMsg);
      blip(1180, .07, .035);
    } catch (_) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        toast(ok ? okMsg : 'Copy failed. Select the text and copy it.');
      } catch (__) { toast('Copy failed. Select the text and copy it.'); }
    }
  }

  /* The stage always fills the whole window. Its design size is at least
     1920 x 1080 and grows on the long side, so there are no black bars. */
  let SW = 1920, SH = 1080;
  let popState = null;

  function fitStage() {
    const vw = Math.max(1, window.innerWidth), vh = Math.max(1, window.innerHeight);
    const s = Math.min(vw / 1920, vh / 1080);
    SW = vw / s;
    SH = vh / s;
    const stage = $('#stage');
    stage.style.width = SW + 'px';
    stage.style.height = SH + 'px';
    stage.style.setProperty('--scale', String(s));
    const sv = document.getElementById('strings');
    if (sv) sv.setAttribute('viewBox', `0 0 ${SW} ${SH}`);
    bgResize();
    closeMenu();
    if (stringDefs.length) layoutStrings();
    if (popState) positionPop(popState.anchor, popState.width);
  }

  function toStageRect(el) {
    const st = $('#stage').getBoundingClientRect();
    const sc = st.width / SW;
    const r = el.getBoundingClientRect();
    return { x: (r.left - st.left) / sc, y: (r.top - st.top) / sc, w: r.width / sc, h: r.height / sc };
  }

  function positionPop(anchor, w = 300) {
    if (!anchor || !anchor.isConnected) return;
    const r = toStageRect(anchor);
    let left = Math.round(r.x + r.w / 2 - w / 2);
    left = Math.max(20, Math.min(SW - w - 20, left));
    paneEl.style.left = left + 'px';
    paneEl.style.top = Math.round(r.y + r.h + 10) + 'px';
    paneEl.style.right = 'auto';
    paneEl.style.width = w + 'px';
  }

  /* ------------------------------------------------------------------ */
  /* Live background scene (canvas: photo + motion layers)               */
  /* ------------------------------------------------------------------ */
  const bgFx = $('#bgFx');
  const bgCtx = bgFx.getContext('2d', { alpha: false });
  const bgImg = new Image();
  let bgReady = false, bgQ = 1, sceneT = 0;
  const bgCalm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  bgImg.onload = () => { bgReady = true; };
  bgImg.src = 'assets/img/bg.jpg';

  /* Effect positions use the photo's reference grid (1392 x 768). */
  const REF_W = 1392, REF_H = 768;
  const PANES = [ /* glass panes between the mullions: x0, y0, x1, y1 */
    [214, 204, 368, 541], [382, 204, 538, 541], [554, 204, 700, 541],
    [714, 204, 840, 541], [856, 204, 1016, 541], [1030, 204, 1180, 541],
  ];
  const GLASS = { x0: 214, y0: 204, x1: 1180, y1: 541 };
  const FIRE = { cx: 90, cy: 566, x0: 34, y0: 492, x1: 140, y1: 600 };

  const snow = Array.from({ length: 190 }, () => ({
    x: GLASS.x0 + rand() * (GLASS.x1 - GLASS.x0), y: GLASS.y0 + rand() * (GLASS.y1 - GLASS.y0), r: 0.6 + rand() * 1.1,
    vy: 12 + rand() * 22, sway: 5 + rand() * 12, w: 0.5 + rand() * 0.9,
    ph: rand() * TAU, a: 0.26 + rand() * 0.5,
  }));
  const clouds = Array.from({ length: 9 }, (_, i) => ({
    x: 230 + rand() * 980, y: 330 + rand() * 170, rx: 110 + rand() * 130, ry: 26 + rand() * 34,
    v: (6 + rand() * 14) * (i % 3 === 0 ? -1 : 1), a: 0.05 + rand() * 0.05, ph: rand() * TAU,
  }));
  const embers = Array.from({ length: 26 }, () => ({
    x: FIRE.x0 + 8 + rand() * (FIRE.x1 - FIRE.x0 - 16), y: FIRE.y1 - 12 - rand() * 20,
    vx: (rand() - 0.5) * 12, vy: -(16 + rand() * 30), r: 0.6 + rand() * 1.1,
    life: rand() * 1.5, max: 1.2 + rand() * 2.2, ph: rand() * TAU,
  }));
  const motes = Array.from({ length: 64 }, () => ({
    x: rand() * REF_W, y: rand() * REF_H, r: 0.45 + rand() * 1.0,
    vx: (rand() - 0.5) * 7, vy: -3 - rand() * 6, ph: rand() * TAU,
    tw: 0.6 + rand() * 1.6, a: 0.07 + rand() * 0.16,
  }));

  function bgResize() {
    const st = $('#stage').getBoundingClientRect();
    const s = st.width / SW || 1;
    bgQ = Math.min(1.5, Math.max(0.6, s * Math.min(window.devicePixelRatio || 1, 2)));
    const w = Math.max(1, Math.round(SW * bgQ)), h = Math.max(1, Math.round(SH * bgQ));
    if (bgFx.width !== w || bgFx.height !== h) { bgFx.width = w; bgFx.height = h; }
    bgFx.style.width = SW + 'px';
    bgFx.style.height = SH + 'px';
  }

  function drawBg(dt, t) {
    const ctx = bgCtx;
    ctx.setTransform(bgQ, 0, 0, bgQ, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#050a12';
    ctx.fillRect(0, 0, SW, SH);
    if (!bgReady) return;

    const W = bgImg.naturalWidth, H = bgImg.naturalHeight;

    /* Fit the whole photo in the stage (no crop). Any free strip is filled
       by stretching the nearest edge of the photo, so the scene always
       reaches every edge of the window. */
    const sc = Math.min(SW / W, SH / H);
    const dw = W * sc, dh = H * sc;
    const dx = (SW - dw) / 2, dy = (SH - dh) / 2;
    const eb = 6; /* edge strip height in photo px */
    if (dy > 0.5) {
      ctx.drawImage(bgImg, 0, 0, W, eb, 0, -1, SW, dy + 2);
      ctx.drawImage(bgImg, 0, H - eb, W, eb, 0, dy + dh - 1, SW, SH - (dy + dh) + 2);
    }
    if (dx > 0.5) {
      ctx.drawImage(bgImg, 0, 0, eb, H, -1, 0, dx + 2, SH);
      ctx.drawImage(bgImg, W - eb, 0, eb, H, dx + dw - 1, 0, SW - (dx + dw) + 2, SH);
    }
    ctx.drawImage(bgImg, dx, dy, dw, dh);

    const ux = (W / REF_W) * sc, uy = (H / REF_H) * sc;
    const X = (x) => dx + x * ux, Y = (y) => dy + y * uy;

    /* --- window: mist, snow, glass sheen --- */
    ctx.save();
    ctx.beginPath();
    for (const [x0, y0, x1, y1] of PANES) ctx.rect(X(x0), Y(y0), (x1 - x0) * ux, (y1 - y0) * uy);
    ctx.clip();

    ctx.globalCompositeOperation = 'screen';
    for (const c of clouds) {
      if (!bgCalm) {
        c.x += c.v * dt;
        if (c.x > 1230) c.x = 230; else if (c.x < 230) c.x = 1230;
      }
      const cx = X(c.x), cy = Y(c.y + Math.sin(t * 0.12 + c.ph) * 8);
      const rx = c.rx * ux, ry = c.ry * uy;
      const a = c.a * (0.8 + 0.2 * Math.sin(t * 0.2 + c.ph));
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, ry / rx);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      g.addColorStop(0, rgba(212, 233, 250, a));
      g.addColorStop(0.6, rgba(190, 220, 245, a * 0.5));
      g.addColorStop(1, rgba(180, 215, 245, 0));
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 0, rx, 0, TAU); ctx.fill();
      ctx.restore();
    }

    const sweep = (t * 0.055) % 1;
    const bx = X(150 + sweep * 1120), bw = 170 * ux;
    const sg = ctx.createLinearGradient(bx - bw / 2, 0, bx + bw / 2, 0);
    sg.addColorStop(0, 'rgba(200,230,255,0)');
    sg.addColorStop(0.5, 'rgba(200,230,255,0.055)');
    sg.addColorStop(1, 'rgba(200,230,255,0)');
    ctx.fillStyle = sg;
    ctx.fillRect(bx - bw / 2, Y(GLASS.y0), bw, (GLASS.y1 - GLASS.y0) * uy);

    ctx.globalCompositeOperation = 'lighter';
    for (const p of snow) {
      if (!bgCalm) {
        p.y += p.vy * dt;
        p.x += Math.sin(t * p.w + p.ph) * p.sway * dt;
        if (p.y > GLASS.y1) { p.y = GLASS.y0 - rand() * 12; p.x = GLASS.x0 + rand() * (GLASS.x1 - GLASS.x0); }
        if (p.x < GLASS.x0 - 6) p.x = GLASS.x1; else if (p.x > GLASS.x1 + 6) p.x = GLASS.x0;
      }
      const a = p.a * (0.72 + 0.28 * Math.sin(t * 1.6 + p.ph));
      ctx.fillStyle = rgba(220, 238, 255, a);
      ctx.beginPath(); ctx.arc(X(p.x), Y(p.y), Math.max(0.7, p.r * ux), 0, TAU); ctx.fill();
    }
    ctx.restore();

    /* --- fireplace: flicker, warm spill, embers --- */
    const fl = 0.72 + 0.18 * Math.sin(t * 9.3) + 0.1 * Math.sin(t * 23.7 + 1.3);
    const gx = X(FIRE.cx), gy = Y(FIRE.cy), gr = 210 * ux;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const gg = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
    gg.addColorStop(0, rgba(255, 160, 70, 0.22 * fl));
    gg.addColorStop(0.35, rgba(255, 130, 50, 0.11 * fl));
    gg.addColorStop(1, rgba(255, 110, 40, 0));
    ctx.fillStyle = gg;
    ctx.beginPath(); ctx.arc(gx, gy, gr, 0, TAU); ctx.fill();

    ctx.beginPath();
    ctx.rect(X(FIRE.x0), Y(FIRE.y0), (FIRE.x1 - FIRE.x0) * ux, (FIRE.y1 - FIRE.y0) * uy);
    ctx.clip();
    const fg = ctx.createRadialGradient(gx, Y(FIRE.cy + 12), 0, gx, Y(FIRE.cy + 12), 92 * ux);
    fg.addColorStop(0, rgba(255, 200, 120, 0.30 * fl));
    fg.addColorStop(0.5, rgba(255, 140, 50, 0.14 * fl));
    fg.addColorStop(1, rgba(255, 120, 40, 0));
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.arc(gx, Y(FIRE.cy + 12), 92 * ux, 0, TAU); ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const em of embers) {
      if (!bgCalm) {
        em.life += dt;
        em.x += (em.vx + Math.sin(t * 2.2 + em.ph) * 12) * dt;
        em.y += em.vy * dt;
        if (em.life > em.max || em.y < FIRE.y0 - 60) {
          em.x = FIRE.x0 + 8 + rand() * (FIRE.x1 - FIRE.x0 - 16);
          em.y = FIRE.y1 - 12 - rand() * 20;
          em.life = 0; em.max = 1.2 + rand() * 2.2;
          em.vx = (rand() - 0.5) * 12; em.vy = -(16 + rand() * 30);
        }
      }
      const fade = Math.max(0, 1 - em.life / em.max);
      const a = Math.max(0, fade * (0.55 + 0.45 * Math.sin(t * 9 + em.ph * 3)));
      ctx.fillStyle = rgba(255, 186, 96, a * 0.9);
      ctx.beginPath(); ctx.arc(X(em.x), Y(em.y), Math.max(0.6, em.r * ux), 0, TAU); ctx.fill();
    }
    ctx.restore();

    /* --- dust motes in the room air --- */
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const m of motes) {
      if (!bgCalm) {
        m.x += (m.vx + Math.sin(t * 0.4 + m.ph) * 3) * dt;
        m.y += m.vy * dt;
        if (m.y < -4) { m.y = REF_H + 4; m.x = rand() * REF_W; }
        if (m.x < -4) m.x = REF_W + 4; else if (m.x > REF_W + 4) m.x = -4;
      }
      const tw = 0.55 + 0.45 * Math.sin(t * m.tw + m.ph);
      ctx.fillStyle = rgba(190, 222, 255, m.a * tw);
      ctx.beginPath(); ctx.arc(X(m.x), Y(m.y), Math.max(0.5, m.r * ux), 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  /* ------------------------------------------------------------------ */
  /* Orb — live 3D particle sphere (canvas 2D, real 3D projection)       */
  /* ------------------------------------------------------------------ */
  const canvas = $('#orbCanvas');
  const octx = canvas.getContext('2d');
  const BOX = 360, CXo = 180, CYo = 180, R = 86, CAM = 440;
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = BOX * DPR;
  canvas.height = BOX * DPR;

  const orb = { energy: 1.32, target: 1.32, speed: 1.3, boost: 0, rotY: 0, rotX: 0.36, listening: false };

  function orbSetMode(mode) {
    orb.target = mode === 'live' ? 1.32 : mode === 'standby' ? 0.4 : 0.98;
    orb.speed = mode === 'live' ? 1.3 : mode === 'standby' ? 0.42 : 0.95;
  }
  function orbExcite(amount = 0.5) { orb.boost = Math.min(1, orb.boost + amount); }

  function fibSphere(n, r) {
    const pts = [], off = 2 / n, inc = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = i * off - 1 + off / 2;
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      const th = inc * i;
      pts.push([Math.cos(th) * rad * r, y * r, Math.sin(th) * rad * r]);
    }
    return pts;
  }

  const dots = fibSphere(150, R).map((p) => ({ p, size: 0.8 + rand() * 1.5, ph: rand() * TAU, tw: 1.5 + rand() * 2.5 }));
  const dust = [];
  for (let i = 0; i < 70; i++) {
    const th = rand() * TAU, ph = Math.acos(2 * rand() - 1), rr = R * (0.25 + 0.7 * Math.cbrt(rand()));
    dust.push({
      p: [Math.sin(ph) * Math.cos(th) * rr, Math.cos(ph) * rr, Math.sin(ph) * Math.sin(th) * rr],
      size: 0.6 + rand() * 1.1, ph: rand() * TAU, sp: 0.5 + rand() * 1.1, tw: 2 + rand() * 3,
    });
  }

  const grid = [];
  for (const lat of [-58, -29, 0, 29, 58]) {
    const la = lat * Math.PI / 180, rr = Math.cos(la) * R, yy = Math.sin(la) * R, pts = [];
    for (let i = 0; i <= 40; i++) { const u = i / 40 * TAU; pts.push([Math.cos(u) * rr, yy, Math.sin(u) * rr]); }
    grid.push({ pts, alpha: lat === 0 ? 0.52 : 0.32, lw: lat === 0 ? 1.1 : 0.8 });
  }
  for (let k = 0; k < 8; k++) {
    const lo = k / 8 * Math.PI, pts = [];
    for (let i = 0; i <= 40; i++) { const u = i / 40 * TAU; pts.push([Math.cos(u) * Math.cos(lo) * R, Math.sin(u) * R, Math.cos(u) * Math.sin(lo) * R]); }
    grid.push({ pts, alpha: 0.26, lw: 0.8 });
  }

  const filaments = [];
  for (let i = 0; i < 8; i++) {
    filaments.push({
      rr: R * (1.015 + rand() * 0.05),
      tiltX: (rand() - 0.5) * 2.4,
      roll: rand() * TAU,
      spin: (0.35 + rand() * 0.9) * (rand() > 0.5 ? 1 : -1),
      phase: rand() * TAU,
      span: Math.PI * (1.0 + rand() * 0.85),
      u0: rand() * TAU,
      lw: 1.1 + rand() * 1.3,
      white: i % 2 === 0,
      alpha: 0.5 + rand() * 0.35,
    });
  }
  const outerRings = [
    { rr: R * 1.17, tilt: 1.12, roll: 0.28, spin: 0.55, phase: 0.4, gap: 3, gapPh: 0.6, a: 0.55, lw: 1.6, front: true },
    { rr: R * 1.33, tilt: 1.28, roll: -0.2, spin: -0.34, phase: 2.1, gap: 5, gapPh: 1.9, a: 0.34, lw: 1.1, front: false },
    { rr: R * 0.99, tilt: 0.35, roll: 1.0, spin: 0.8, phase: 4.0, gap: 0, gapPh: 0, a: 0.38, lw: 1.0, front: false },
  ];
  const sparks = [];
  for (let i = 0; i < 22; i++) {
    sparks.push({
      rad: 104 + rand() * 42, ang: rand() * TAU, sp: (0.18 + rand() * 0.5) * (rand() > 0.75 ? -1 : 1),
      bob: rand() * TAU, bobA: 6 + rand() * 16, sz: 0.8 + rand() * 1.5, ph: rand() * TAU,
    });
  }

  const rgba = (r, g, b, a) => `rgba(${r},${g},${b},${Math.max(0, Math.min(1, a)).toFixed(3)})`;

  function projP(x, y, z, ry, rx) {
    const cy = Math.cos(ry), sy = Math.sin(ry);
    const x1 = x * cy + z * sy, z1 = z * cy - x * sy;
    const cx = Math.cos(rx), sx = Math.sin(rx);
    const y1 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
    const p = CAM / (CAM + z2);
    return [CXo + x1 * p, CYo + y1 * p, z2, p];
  }

  function drawStrip(pts, ry, rx, alpha, lw) {
    let prev = null;
    for (let i = 0; i < pts.length; i++) {
      const q = projP(pts[i][0], pts[i][1], pts[i][2], ry, rx);
      if (prev) {
        const f = Math.max(0, Math.min(1, (R - (q[2] + prev[2]) * 0.5) / (2 * R)));
        octx.strokeStyle = rgba(120, 190, 255, alpha * (0.08 + 0.92 * f * f));
        octx.lineWidth = lw;
        octx.beginPath(); octx.moveTo(prev[0], prev[1]); octx.lineTo(q[0], q[1]); octx.stroke();
      }
      prev = q;
    }
  }

  function drawRing(r, t, e) {
    const N = 96; let prev = null;
    const ang = t * r.spin + r.phase;
    const ct = Math.cos(r.tilt), st = Math.sin(r.tilt);
    const cr = Math.cos(r.roll), sr = Math.sin(r.roll);
    const ca = Math.cos(ang), sa = Math.sin(ang);
    for (let i = 0; i <= N; i++) {
      const u = i / N * TAU;
      const x = Math.cos(u) * r.rr, y0 = Math.sin(u) * r.rr, z0 = 0;
      const y1 = y0 * ct - z0 * st, z1 = y0 * st + z0 * ct;
      const x2 = x * cr - y1 * sr, y2 = x * sr + y1 * cr;
      const x3 = x2 * ca + z1 * sa, z3 = z1 * ca - x2 * sa;
      const q = projP(x3, y2, z3, 0, 0);
      if (prev) {
        const uu = u - (TAU / N) * 0.5;
        const vis = r.gap ? Math.sin(uu * r.gap + r.gapPh + r.phase) > -0.35 : 1;
        if (vis) {
          const f = Math.max(0, Math.min(1, (r.rr - (q[2] + prev[2]) * 0.5) / (2 * r.rr)));
          octx.strokeStyle = rgba(142, 202, 255, r.a * e * (0.12 + 0.88 * f));
          octx.lineWidth = r.lw;
          octx.beginPath(); octx.moveTo(prev[0], prev[1]); octx.lineTo(q[0], q[1]); octx.stroke();
        }
      }
      prev = q;
    }
  }

  function drawFilament(f, t, camRy, camRx, e) {
    const N = 48; let prev = null;
    const ang = t * f.spin + f.phase;
    const ct = Math.cos(f.tiltX), st = Math.sin(f.tiltX);
    const cr = Math.cos(f.roll), sr = Math.sin(f.roll);
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const cr_ = Math.cos(camRy), sr_ = Math.sin(camRy);
    const cx_ = Math.cos(camRx), sx_ = Math.sin(camRx);
    for (let i = 0; i <= N; i++) {
      const fp = i / N;
      const u = f.u0 + fp * f.span;
      const x = Math.cos(u) * f.rr, y0 = Math.sin(u) * f.rr, z0 = 0;
      const y1 = y0 * ct - z0 * st, z1 = y0 * st + z0 * ct;
      const x2 = x * cr - y1 * sr, y2 = x * sr + y1 * cr;
      const x3 = x2 * ca + z1 * sa, z3 = z1 * ca - x2 * sa;
      const x4 = x3 * cr_ + z3 * sr_, z4 = z3 * cr_ - x3 * sr_;
      const y4 = y2 * cx_ - z4 * sx_, z5 = y2 * sx_ + z4 * cx_;
      const p = CAM / (CAM + z5);
      const S = [CXo + x4 * p, CYo + y4 * p, z5];
      if (prev) {
        const env = Math.pow(Math.sin(Math.PI * fp), 0.7);
        const fz = Math.max(0, Math.min(1, (f.rr - (S[2] + prev[2]) * 0.5) / (2 * f.rr)));
        const a = f.alpha * e * env * (0.18 + 0.82 * fz);
        octx.strokeStyle = f.white ? rgba(200, 235, 255, a) : rgba(95, 175, 255, a);
        octx.lineWidth = f.lw * (0.45 + 0.55 * env);
        octx.beginPath(); octx.moveTo(prev[0], prev[1]); octx.lineTo(S[0], S[1]); octx.stroke();
      }
      prev = S;
    }
  }

  function drawOrb(dt, t) {
    const e = orb.energy;
    orb.rotY += dt * 0.26 * orb.speed * (1 + orb.boost * 1.4);
    orb.boost = Math.max(0, orb.boost - dt * 1.7);
    const rx = orb.rotX + Math.sin(t * 0.5) * 0.07;
    const ry = orb.rotY;
    const beat = 0.5 + 0.5 * Math.sin(t * 2.1);
    const flick = 0.5 + 0.5 * Math.sin(t * 7.3 + Math.sin(t * 3.1) * 1.4);
    const listen = orb.listening ? 0.5 + 0.5 * Math.sin(t * 8.5) : 0;
    const glow = e * (0.88 + beat * 0.16 + orb.boost * 0.55 + listen * 0.22);

    octx.setTransform(DPR, 0, 0, DPR, 0, 0);
    octx.clearRect(0, 0, BOX, BOX);
    octx.globalCompositeOperation = 'lighter';

    /* halo */
    const g = octx.createRadialGradient(CXo, CYo, 0, CXo, CYo, 176);
    g.addColorStop(0, rgba(70, 150, 255, 0.34 * glow));
    g.addColorStop(0.3, rgba(40, 105, 250, 0.18 * glow));
    g.addColorStop(0.6, rgba(22, 65, 200, 0.07 * glow));
    g.addColorStop(1, rgba(10, 30, 120, 0));
    octx.fillStyle = g;
    octx.beginPath(); octx.arc(CXo, CYo, 176, 0, TAU); octx.fill();

    /* back rings, grid, filaments */
    for (const r of outerRings) if (!r.front) drawRing(r, t, e);
    for (const gl of grid) drawStrip(gl.pts, ry, rx, gl.alpha * e, gl.lw);
    for (const f of filaments) drawFilament(f, t, ry, rx, e);

    /* particles */
    const list = [];
    for (const d of dots) {
      const q = projP(d.p[0], d.p[1], d.p[2], ry, rx);
      list.push({ x: q[0], y: q[1], z: q[2], s: d.size * (0.72 + 0.45 * q[3]), tw: 0.62 + 0.38 * Math.sin(t * d.tw + d.ph), col: [200, 232, 255] });
    }
    for (const d of dust) {
      const q = projP(d.p[0], d.p[1], d.p[2], ry * d.sp + d.ph * 0.2, rx * 0.8 + d.ph);
      list.push({ x: q[0], y: q[1], z: q[2], s: d.size * (0.7 + 0.4 * q[3]), tw: 0.55 + 0.45 * Math.sin(t * d.tw + d.ph), col: [150, 205, 255] });
    }
    for (const p of list) {
      const f = Math.max(0, Math.min(1, (R - p.z) / (2 * R)));
      p.alpha = (0.14 + 0.86 * Math.pow(f, 1.4)) * p.tw * e;
      p.size = Math.max(0.55, p.s * (0.8 + 0.45 * f));
    }
    for (const p of list) {
      if (p.z <= 0) continue;
      octx.fillStyle = rgba(120, 180, 255, p.alpha * 0.75);
      octx.beginPath(); octx.arc(p.x, p.y, p.size * 0.62, 0, TAU); octx.fill();
    }

    /* glass shell */
    const sg = octx.createRadialGradient(CXo, CYo, R * 0.1, CXo, CYo, R * 1.04);
    sg.addColorStop(0, rgba(60, 140, 255, 0.10 * e));
    sg.addColorStop(0.55, rgba(25, 80, 205, 0.16 * e));
    sg.addColorStop(0.82, rgba(60, 140, 255, 0.26 * e));
    sg.addColorStop(0.94, rgba(140, 205, 255, 0.52 * e * (0.82 + 0.18 * beat)));
    sg.addColorStop(1, rgba(160, 225, 255, 0));
    octx.fillStyle = sg;
    octx.beginPath(); octx.arc(CXo, CYo, R * 1.04, 0, TAU); octx.fill();

    /* plasma core */
    const coreR = (60 + flick * 5 + orb.boost * 16 + listen * 8) * (0.82 + 0.18 * e);
    const cg = octx.createRadialGradient(CXo, CYo, 0, CXo, CYo, coreR);
    cg.addColorStop(0, rgba(255, 255, 255, 0.95 * e));
    cg.addColorStop(0.16, rgba(212, 240, 255, 0.85 * e));
    cg.addColorStop(0.36, rgba(120, 190, 255, 0.62 * e));
    cg.addColorStop(0.62, rgba(52, 125, 250, 0.30 * e));
    cg.addColorStop(1, rgba(20, 60, 190, 0));
    octx.fillStyle = cg;
    octx.beginPath(); octx.arc(CXo, CYo, coreR, TAU * 0.999, TAU); octx.arc(CXo, CYo, coreR, 0, TAU); octx.fill();

    /* inner plasma arcs */
    octx.lineWidth = 1.2;
    for (let k = 0; k < 3; k++) {
      const a0 = t * (1.6 + k * 0.5) + k * 2.1;
      const rad = 26 + k * 9 + flick * 3;
      octx.strokeStyle = rgba(220, 244, 255, 0.5 * e * (0.6 + 0.4 * flick));
      octx.beginPath(); octx.arc(CXo, CYo, rad, a0, a0 + 1.3 + k * 0.4); octx.stroke();
    }

    /* front particles */
    for (const p of list) {
      if (p.z > 0) continue;
      octx.fillStyle = rgba(p.col[0], p.col[1], p.col[2], p.alpha);
      octx.beginPath(); octx.arc(p.x, p.y, p.size * 0.62, 0, TAU); octx.fill();
    }

    /* front ring */
    for (const r of outerRings) if (r.front) drawRing(r, t, e);

    /* sparks orbiting the sphere */
    for (const s of sparks) {
      s.ang += dt * s.sp * (0.6 + 0.4 * orb.speed);
      const px = Math.cos(s.ang) * s.rad;
      const pz = Math.sin(s.ang) * s.rad;
      const py = Math.sin(t * 0.8 + s.bob) * s.bobA;
      const q = projP(px, py, pz, 0, 0.3);
      const a = (0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.4 + s.ph))) * e;
      const sz = s.sz * (0.8 + 0.4 * q[3]);
      octx.fillStyle = rgba(190, 228, 255, a);
      octx.beginPath(); octx.arc(q[0], q[1], sz, 0, TAU); octx.fill();
      octx.fillStyle = rgba(120, 190, 255, a * 0.22);
      octx.beginPath(); octx.arc(q[0], q[1], sz * 3, 0, TAU); octx.fill();
    }

    octx.globalCompositeOperation = 'source-over';
  }

  /* ------------------------------------------------------------------ */
  /* Live wobbling strings (SVG)                                         */
  /* ------------------------------------------------------------------ */
  const svg = $('#strings');
  const stringDefs = [];

  function bez(sx, sy, c1x, c1y, c2x, c2y, ex, ey, t) {
    const m = 1 - t;
    const a = m * m * m, b = 3 * m * m * t, c = 3 * m * t * t, d = t * t * t;
    return [a * sx + b * c1x + c * c2x + d * ex, a * sy + b * c1y + c * c2y + d * ey];
  }

  function buildStrings() {
    const els = $$('[data-str]');
    for (const el of els) {
      const key = el.dataset.str;
      if (stringDefs.some((d) => d.key === key)) continue;
      const g = document.createElementNS(SVGNS, 'g');
      g.setAttribute('class', 'string');
      g.innerHTML = '<path class="s-line" d=""/><circle class="s-node" r="2"/><circle class="s-pulse" r="2.1"/><circle class="s-burst" r="2.6"/>';
      svg.appendChild(g);

      const def = {
        key, el, g,
        line: g.querySelector('.s-line'),
        node: g.querySelector('.s-node'),
        pulse: g.querySelector('.s-pulse'),
        burstC: g.querySelector('.s-burst'),
        sx: 0, sy: 0, ex: 0, ey: 0, c1x: 0, c1y: 0, c2x: 0, c2y: 0, px: 0, py: 0, sux: 0, suy: 0,
        amp: 5.5 + rand() * 7.5,
        wf: 0.55 + rand() * 0.65,
        ph: rand() * TAU,
        pphase: rand() * 1,
        pspeed: 0.07 + rand() * 0.09,
        off: false,
        burstOn: false,
        burstT: 0,
      };
      stringDefs.push(def);

      el.addEventListener('mouseenter', () => { setHot(key, true); orbExcite(0.14); });
      el.addEventListener('mouseleave', () => setHot(key, false));
      el.addEventListener('focus', () => setHot(key, true));
      el.addEventListener('blur', () => setHot(key, false));
    }
    layoutStrings();
  }

  /* Recompute all string curves from the live layout of the orb and buttons. */
  function layoutStrings() {
    const oc = toStageRect($('#orb'));
    const cx = oc.x + oc.w / 2, cy = oc.y + oc.h / 2;
    const orbR = 92;
    stringDefs.forEach((s, i) => {
      const r = toStageRect(s.el);
      const tx = r.x + r.w / 2, ty = r.y + r.h / 2;
      const dl = Math.hypot(cx - tx, cy - ty) || 1;
      const ux = (cx - tx) / dl, uy = (cy - ty) / dl;
      const hit = Math.abs(ux) * r.w / 2 + Math.abs(uy) * r.h / 2;
      const ex = tx + ux * (hit + 3), ey = ty + uy * (hit + 3);
      const rl = Math.hypot(ex - cx, ey - cy) || 1;
      const sux = (ex - cx) / rl, suy = (ey - cy) / rl;
      const sx = cx + sux * orbR, sy = cy + suy * orbR;
      const lx = ex - sx, ly = ey - sy, len = Math.hypot(lx, ly) || 1;
      const px = -ly / len, py = lx / len;
      const sign = i % 2 ? 1 : -1;
      const bow = sign * Math.min(130, len * (0.1 + ((i * 0.37) % 1) * 0.14));
      s.px = px; s.py = py; s.sux = sux; s.suy = suy;
      s.sx = sx; s.sy = sy; s.ex = ex; s.ey = ey;
      s.c1x = sx + lx * 0.32 + px * bow; s.c1y = sy + ly * 0.32 + py * bow;
      s.c2x = sx + lx * 0.72 + px * bow * 0.78; s.c2y = sy + ly * 0.72 + py * bow * 0.78;
      const navEl = s.el.closest('.nav');
      s.off = navEl ? navEl.classList.contains('off') : false;
      s.g.classList.toggle('off', s.off);
      if (s.off) { s.burstOn = false; s.burstC.style.opacity = '0'; }
      s.node.setAttribute('cx', ex.toFixed(1));
      s.node.setAttribute('cy', ey.toFixed(1));
      s.line.setAttribute('d', `M${s.sx.toFixed(1)} ${s.sy.toFixed(1)} C${s.c1x.toFixed(1)} ${s.c1y.toFixed(1)} ${s.c2x.toFixed(1)} ${s.c2y.toFixed(1)} ${s.ex.toFixed(1)} ${s.ey.toFixed(1)}`);
    });
  }

  function setHot(key, on) {
    for (const d of stringDefs) if (d.key === key) d.g.classList.toggle('hot', on);
  }

  function burstString(key) {
    for (const d of stringDefs) {
      if (d.key !== key || d.off) continue;
      d.burstT = 0.001;
      d.burstOn = true;
    }
  }

  function syncStringOff() {
    for (const d of stringDefs) {
      const navEl = d.el.closest('.nav');
      const off = navEl ? navEl.classList.contains('off') : false;
      d.off = off;
      d.g.classList.toggle('off', off);
      if (off) { d.burstOn = false; d.burstC.style.opacity = '0'; }
      d.g.classList.remove('hot');
    }
  }

  function updateStrings(t, dt) {
    for (const s of stringDefs) {
      if (s.off) continue;
      const w1 = Math.sin(t * s.wf + s.ph);
      const w2 = Math.cos(t * s.wf * 0.71 + s.ph * 2.1);
      const breath = Math.sin(t * 1.4 + s.ph) * 2.4;
      const sx = s.sx - s.sux * breath, sy = s.sy - s.suy * breath;
      const c1x = s.c1x + s.px * w1 * s.amp, c1y = s.c1y + s.py * w1 * s.amp;
      const c2x = s.c2x + s.px * w2 * s.amp * 1.25, c2y = s.c2y + s.py * w2 * s.amp * 1.25;
      s.line.setAttribute('d', `M${sx.toFixed(1)} ${sy.toFixed(1)} C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${s.ex} ${s.ey}`);

      const tt = (t * s.pspeed + s.pphase) % 1;
      const pp = bez(sx, sy, c1x, c1y, c2x, c2y, s.ex, s.ey, tt);
      s.pulse.setAttribute('cx', pp[0].toFixed(1));
      s.pulse.setAttribute('cy', pp[1].toFixed(1));

      if (s.burstOn) {
        s.burstT += dt * 1.05;
        if (s.burstT >= 1) {
          s.burstOn = false;
          s.burstC.style.opacity = '0';
          orbExcite(0.14);
        } else {
          const bp = bez(sx, sy, c1x, c1y, c2x, c2y, s.ex, s.ey, s.burstT);
          s.burstC.setAttribute('cx', bp[0].toFixed(1));
          s.burstC.setAttribute('cy', bp[1].toFixed(1));
          s.burstC.style.opacity = '0.95';
        }
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /* Navigation buttons                                                  */
  /* ------------------------------------------------------------------ */
  function buildNav() {
    for (const side of ['left', 'right']) {
      const host = $(side === 'left' ? '#navLeft' : '#navRight');
      for (const item of NAV[side]) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'nav-btn' + (item.id === state.nav ? ' active' : '');
        b.dataset.nav = item.id;
        b.dataset.side = side;
        b.dataset.str = 'nav-' + item.id;
        if (side === 'left') b.style.left = '35px'; else b.style.right = '35px';
        b.style.top = (item.y - 579) + 'px';
        b.setAttribute('aria-label', item.label);
        b.setAttribute('aria-pressed', item.id === state.nav ? 'true' : 'false');
        b.innerHTML = `<span class="nv-ic">${ic(item.icon)}</span><span class="nv-label">${item.label}</span>` +
          (item.badge ? `<span class="badge" data-badge="${item.id}">${item.badge}</span>` : '');
        host.appendChild(b);
      }
    }
  }

  function findNav(id) {
    for (const side of ['left', 'right']) {
      const it = NAV[side].find((n) => n.id === id);
      if (it) return { ...it, side };
    }
    return null;
  }

  function setActiveNav(id) {
    state.nav = id;
    $$('.nav-btn').forEach((b) => {
      const on = b.dataset.nav === id;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  function clearBadge(id) {
    const b = document.querySelector(`.badge[data-badge="${id}"]`);
    if (b) b.remove();
  }

  function toggleSide(side) {
    const isLeft = side === 'left';
    if (isLeft) state.leftOff = !state.leftOff; else state.rightOff = !state.rightOff;
    const off = isLeft ? state.leftOff : state.rightOff;
    $(isLeft ? '#navLeft' : '#navRight').classList.toggle('off', off);
    $(isLeft ? '#edgeLeft' : '#edgeRight').classList.toggle('off', off);
    $(isLeft ? '#edgeLeft' : '#edgeRight').setAttribute('aria-label', (off ? 'Show ' : 'Hide ') + (isLeft ? 'left' : 'right') + ' menu');
    syncStringOff();
    blip(off ? 520 : 760, .05, .03);
  }

  /* ------------------------------------------------------------------ */
  /* Pane system (side panels, dialogs, popovers)                        */
  /* ------------------------------------------------------------------ */
  const paneEl = $('#pane');
  const scrimEl = $('#scrim');
  let paneKey = null;
  let paneTimer = null;
  let buildInt = null;
  let callInt = null;
  let activeCall = null;

  function stopPaneTimers() {
    if (buildInt) { clearInterval(buildInt); buildInt = null; }
    if (callInt) { clearInterval(callInt); callInt = null; }
    activeCall = null;
  }

  function openPane(opts) {
    clearTimeout(paneTimer);
    stopPaneTimers();
    paneKey = opts.key;
    paneEl.className = 'pane ' + (opts.side === 'pop' ? 'pop' : (opts.side === 'left' || opts.side === 'right') ? 'side-' + opts.side : 'center');
    paneEl.innerHTML = `
      <div class="pane-head">
        <span class="pane-ic">${ic(opts.icon || 'star')}</span>
        <div class="pane-title"><h2>${opts.title}</h2>${opts.sub ? `<p>${opts.sub}</p>` : ''}</div>
        <button class="pane-x" type="button" data-action="close-pane" aria-label="Close panel">${ic('x')}</button>
      </div>
      <div class="pane-body">${typeof opts.html === 'function' ? opts.html() : (opts.html || '')}</div>`;
    if (opts.side === 'pop' && opts.anchor) {
      const w = opts.width || 300;
      popState = { anchor: opts.anchor, width: w };
      positionPop(opts.anchor, w);
    } else {
      popState = null;
      paneEl.style.left = paneEl.style.top = paneEl.style.right = paneEl.style.width = '';
    }
    paneEl.hidden = false;
    const modal = opts.side !== 'pop';
    if (modal) {
      scrimEl.hidden = false;
      requestAnimationFrame(() => scrimEl.classList.add('show'));
    } else {
      scrimEl.hidden = true;
      scrimEl.classList.remove('show');
    }
    void paneEl.offsetWidth;
    paneEl.classList.add('show');
    if (opts.mount) opts.mount(paneEl);
  }

  function closePane() {
    if (!paneKey) return;
    clearTimeout(paneTimer);
    stopPaneTimers();
    paneKey = null;
    state.paneNav = null;
    popState = null;
    paneEl.classList.remove('show');
    scrimEl.classList.remove('show');
    paneTimer = setTimeout(() => {
      paneEl.hidden = true;
      paneEl.innerHTML = '';
      scrimEl.hidden = true;
      paneEl.style.left = paneEl.style.top = paneEl.style.right = paneEl.style.width = '';
    }, 220);
  }

  function rerenderPane() {
    if (!paneKey || !paneKey.startsWith('nav:')) return;
    const sec = SECTIONS[paneKey.slice(4)];
    if (!sec) return;
    const body = paneEl.querySelector('.pane-body');
    if (!body) return;
    body.innerHTML = sec.html();
    if (sec.mount) sec.mount(paneEl);
  }

  function navClick(id) {
    const item = findNav(id);
    if (!item) return;
    blip(720, .05, .03);
    if (paneKey === 'nav:' + id) { closePane(); return; }
    closeMenu();
    setActiveNav(id);
    if (id === 'marketing') clearBadge('marketing');
    burstString('nav-' + id);
    orbExcite(0.55);
    const sec = SECTIONS[id];
    if (!sec) return;
    state.paneNav = id;
    openPane({ key: 'nav:' + id, side: item.side, title: sec.title, sub: sec.sub, icon: sec.icon, html: sec.html, mount: sec.mount, modal: true });
  }

  /* ------------------------------------------------------------------ */
  /* Section content                                                     */
  /* ------------------------------------------------------------------ */
  const SECTIONS = {
    home: {
      title: 'Home', sub: 'Operational overview', icon: 'home',
      html: () => {
        const open = state.todos.filter((t) => !t.done);
        return `
        <p class="p-lead">Welcome back, ${esc(firstWord())}. All systems are calm and clear.</p>
        <div class="stats">
          <div class="stat"><span>OPEN TASKS</span><b>${open.length}</b></div>
          <div class="stat"><span>NEW LEADS</span><b>12</b></div>
          <div class="stat"><span>DRAFTS</span><b>3</b></div>
          <div class="stat"><span>REVENUE</span><b>$12.4k</b></div>
        </div>
        <p class="sec-label">TODAY'S FOCUS</p>
        <ul class="plain">${open.slice(0, 3).map((t) => `<li>${esc(t.text)}</li>`).join('')}</ul>
        <div class="p-actions">
          <button class="btn primary" type="button" data-nav="todo">Open to do list</button>
          <button class="btn" type="button" data-action="focus-ask">Ask ${BOTS[state.bot].name}</button>
        </div>`;
      },
    },
    business: {
      title: 'Business', sub: 'Revenue & deals', icon: 'business',
      html: () => `
        <p class="p-lead">Revenue is up 18% this month. Two deals need a nudge.</p>
        <div class="big-stat"><b>$12,480</b><span>+18% vs last month</span></div>
        <div class="bar-row"><span>Monthly goal</span><b>62%</b></div>
        <div class="bar" style="margin-bottom:4px"><i style="width:62%"></i></div>
        <p class="sec-label">OPEN DEALS</p>
        <div class="rows" id="dealRows">
          <div class="row"><div><b>Northwind Retreat</b><span>Proposal sent · $12,000</span></div><em class="tag">Proposal</em></div>
          <div class="row"><div><b>Pinewood Cabins</b><span>Negotiation · $8,500</span></div><em class="tag warm">Negotiation</em></div>
          <div class="row"><div><b>Lakeside Events</b><span>Discovery · $4,200</span></div><em class="tag">Discovery</em></div>
        </div>
        <div class="p-actions">
          <button class="btn primary" type="button" data-action="new-deal">${ic('plus')}New deal</button>
          <button class="btn" type="button" data-action="draft-followup">Draft follow-up</button>
        </div>`,
    },
    marketing: {
      title: 'Marketing', sub: 'Campaigns', icon: 'marketing',
      html: () => `
        <p class="p-lead">2,400 clicks and 148 leads this week across live campaigns.</p>
        <p class="sec-label">CAMPAIGNS</p>
        <div class="rows">${state.campaigns.map((c) => {
          const tag = c.status === 'live' ? '<em class="tag green">Live</em>' : c.status === 'paused' ? '<em class="tag muted">Paused</em>' : c.status === 'sent' ? '<em class="tag green">Sent</em>' : '<em class="tag warm">Draft</em>';
          const btn = c.status === 'live' ? `<button class="btn sm" type="button" data-action="toggle-campaign" data-id="${c.id}">Pause</button>`
            : c.status === 'paused' ? `<button class="btn sm" type="button" data-action="toggle-campaign" data-id="${c.id}">Resume</button>`
            : c.status === 'draft' ? `<button class="btn sm primary" type="button" data-action="send-campaign" data-id="${c.id}">Send</button>`
            : '<button class="btn sm" type="button" disabled>Sent ✓</button>';
          return `<div class="row"><div><b>${esc(c.name)}</b><span>${esc(c.meta)}</span></div><div style="display:flex;align-items:center;gap:8px;flex:none">${tag}${btn}</div></div>`;
        }).join('')}</div>
        <div class="p-actions"><button class="btn primary" type="button" data-action="new-campaign">${ic('plus')}New campaign</button></div>`,
    },
    content: {
      title: 'Content Forge', sub: 'Drafts & generation', icon: 'content',
      html: () => {
        const drafts = ['Blog · 5 Winter Getaways', 'Reel · Behind the Lodge', 'Email · July Offers'];
        return `
        <p class="p-lead">Three drafts are waiting. ${BOTS[state.bot].name} can write the first pass for you.</p>
        <div class="rows">${drafts.map((d) => `
          <div class="row">
            <div><b>${esc(d)}</b><span>Draft · not started</span></div>
            <div style="display:flex;align-items:center;gap:8px;flex:none">
              <em class="tag muted">New</em>
              <button class="btn sm primary" type="button" data-action="forge" data-title="${esc(d)}">Generate</button>
            </div>
          </div>`).join('')}
        </div>
        <p class="center-note" style="text-align:left">Generated drafts appear in the same list, ready to edit.</p>`;
      },
    },
    myai: {
      title: 'My AI', sub: 'Assistant settings', icon: 'myai',
      html: () => {
        const b = BOTS[state.bot];
        return `
        <div class="prof" style="margin-bottom:12px">
          <span class="pane-ic" style="width:52px;height:52px;border-radius:16px">${ic('star')}</span>
          <div><b>${b.name}</b><span>${b.role} · Online</span></div>
        </div>
        <p class="sec-label">PERSONALITY</p>
        <div class="chips">
          ${['Calm', 'Sharp', 'Warm'].map((p) => `<button class="chip ${state.personality === p.toLowerCase() ? 'sel' : ''}" type="button" data-action="personality" data-p="${p.toLowerCase()}">${p.toUpperCase()}</button>`).join('')}
        </div>
        <p class="sec-label">ASSISTANT MODE</p>
        <div class="chips">
          ${['classic', 'live', 'standby'].map((m) => `<button class="chip ${state.mode === m ? 'sel' : ''}" type="button" data-mode="${m}">${m.toUpperCase()}</button>`).join('')}
        </div>
        <p class="sec-label">VOICE</p>
        <div class="rows">
          <div class="row">
            <div><b>Voice replies</b><span>${state.sound ? 'On · soft chime and blips' : 'Off · silent mode'}</span></div>
            <button class="btn sm" type="button" data-action="sound">${state.sound ? 'Turn off' : 'Turn on'}</button>
          </div>
        </div>
        <div class="p-actions">
          <button class="btn" type="button" data-action="log">${ic('log')}Open log</button>
          <button class="btn" type="button" data-action="clear-memory">Clear memory</button>
        </div>`;
      },
    },
    howto: {
      title: "How To's", sub: 'Quick guides', icon: 'howto',
      html: () => {
        const guides = [
          ['Talk to Jervus', 'Type in the bar under the orb and press Enter. You can also press the mic button to enter listening mode.'],
          ['Use the strings', 'Each button has a live string to the orb. Hover a button to light its string. Click it to send a pulse along the string.'],
          ['Claim your $BOT coin', 'Tap CLAIM $BOT COIN in the top bar, then claim your daily reward. The balance is kept for this session.'],
          ['Switch the commander', 'Open Bot Commander at the top or bottom left. Pick Jervus, Atlas, or Nova. The orb voice and the input placeholder change with it.'],
          ['Change the mode', 'Use CLASSIC, LIVE, and STANDBY under the input. STANDBY dims the orb and slows it down.'],
          ['Hide the side menus', 'Use the small arrows on the left and right edges to hide or show a menu. Strings to hidden buttons fade out.'],
        ];
        return `<p class="p-lead">Short guides for the command center.</p>` + guides.map(([t, b]) => `
          <div class="acc"><button class="acc-head" type="button" data-action="acc"><span>${t}</span>${ic('chevDown')}</button><div class="acc-body">${b}</div></div>`).join('');
      },
    },
    website: {
      title: 'Website Builder', sub: 'teamalpha.site', icon: 'website',
      html: () => `
        <div class="row" style="margin-bottom:12px">
          <div><b>teamalpha.site</b><span>Last published 2 hours ago</span></div>
          <em class="tag green" id="buildTag">Live</em>
        </div>
        <div class="bar-row"><span id="buildPctLabel">Build status</span><b id="buildPct">100%</b></div>
        <div class="bar" id="buildBar" style="margin-bottom:14px"><i style="width:100%"></i></div>
        <p class="sec-label">SITE HEALTH</p>
        <div class="rows">
          <div class="row"><div><b>Domain</b><span>teamalpha.site · connected</span></div><em class="tag green">OK</em></div>
          <div class="row"><div><b>SSL certificate</b><span>Valid for 83 more days</span></div><em class="tag green">OK</em></div>
          <div class="row"><div><b>Pages</b><span>Home, Retreats, About, Gallery, Blog, Contact</span></div><em class="tag">6 live</em></div>
        </div>
        <div class="p-actions">
          <button class="btn primary" type="button" data-action="rebuild">${ic('refresh')}Rebuild site</button>
          <button class="btn" type="button" data-action="preview-site">Preview</button>
        </div>`,
    },
    todo: {
      title: 'To Do List', sub: 'Today’s tasks', icon: 'todo',
      html: () => {
        const done = state.todos.filter((t) => t.done).length;
        const total = state.todos.length;
        const pct = total ? Math.round(done / total * 100) : 0;
        return `
        <div class="bar-row"><span><b style="font-weight:600;color:#eaf2ff">${done}</b> of ${total} done</span><b>${pct}%</b></div>
        <div class="bar" style="margin-bottom:14px"><i style="width:${pct}%"></i></div>
        <div class="todo-list">${state.todos.map((t, i) => `
          <div class="todo ${t.done ? 'done' : ''}">
            <button class="todo-check" type="button" data-action="todo" data-i="${i}" aria-pressed="${t.done}" aria-label="Toggle task">${ic('check')}</button>
            <span class="todo-txt">${esc(t.text)}</span>
          </div>`).join('')}
        </div>
        <form class="todo-new" data-form="add-todo" autocomplete="off">
          <input id="todoInput" type="text" placeholder="Add a task..." maxlength="80" aria-label="New task">
          <button class="btn primary" type="submit">Add</button>
        </form>`;
      },
    },
    calling: {
      title: 'True Calling', sub: 'Callbacks due', icon: 'calling',
      html: () => {
        const contacts = [
          ['Dana Whitfield', 'Booking · +1 (218) 555-0142'],
          ['Marcus Lee', 'Northwind Retreat · +1 (612) 555-0188'],
          ['Priya Shah', 'Lakeside Events · +1 (952) 555-0119'],
        ];
        return `
        <div class="call-box" id="callBox" hidden>
          <span class="cb-dot"></span>
          <div><b id="callWho">—</b><span>On call · <span id="callTime">00:00</span></span></div>
          <button class="btn sm" type="button" data-action="end-call">End call</button>
        </div>
        <p class="p-lead">Two callbacks are due today. Line 1 is free.</p>
        <div class="rows">${contacts.map(([name, meta]) => `
          <div class="row">
            <div><b>${name}</b><span>${meta}</span></div>
            <button class="btn sm primary" type="button" data-action="call" data-call="${name}" data-callid="1">${ic('phone')}Call</button>
          </div>`).join('')}
        </div>`;
      },
    },
    planner: {
      title: 'Business Planner', sub: 'Goals & week', icon: 'planner',
      html: () => {
        const d = new Date().getDay();
        const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
        const full = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        return `
        <div class="week">${days.map((x, i) => `<span class="${i === d ? 'today' : ''}" title="${full[i]}">${x}</span>`).join('')}</div>
        <p class="sec-label">QUARTER GOALS</p>
        <div class="goals">
          <div><div class="bar-row"><span>Revenue to $50k</span><b>62%</b></div><div class="bar"><i style="width:62%"></i></div></div>
          <div><div class="bar-row"><span>10 new partnerships</span><b>40%</b></div><div class="bar"><i style="width:40%"></i></div></div>
          <div><div class="bar-row"><span>Launch the Lakeside podcast</span><b>25%</b></div><div class="bar"><i style="width:25%"></i></div></div>
        </div>
        <div class="p-actions"><button class="btn primary" type="button" data-action="plan-week">Plan my week</button></div>`;
      },
    },
    profile: {
      title: 'My Profile', sub: 'Account', icon: 'profile',
      html: () => `
        <div class="prof"><img src="assets/img/scott.jpg" alt="${esc(state.name)}"><div><b>${esc(state.name)}</b><span>Owner · Team Alpha</span></div></div>
        <dl class="kv">
          <dt>EMAIL</dt><dd>scott@teamalpha.app</dd>
          <dt>LOCATION</dt><dd>Lake Shore, MN</dd>
          <dt>PLAN</dt><dd>Alpha Pro · renews Aug 1</dd>
          <dt>MEMBER SINCE</dt><dd>March 2024</dd>
        </dl>
        <p class="sec-label">DISPLAY NAME</p>
        <form class="todo-new" data-form="save-name" autocomplete="off" style="margin-top:0">
          <input id="nameInput" class="field" type="text" value="${esc(state.name)}" maxlength="40" aria-label="Display name" placeholder="Display name">
          <button class="btn primary" type="submit">Save</button>
        </form>
        <div class="p-actions">
          <button class="btn" type="button" data-action="copy-email">${ic('copy')}Copy email</button>
        </div>`,
    },
    news: {
      title: 'News Center', sub: 'Your feed', icon: 'news',
      html: () => `
        <div class="bar-row" style="align-items:center;margin-bottom:10px">
          <span id="newsUpd">Updated just now</span>
          <button class="btn sm" type="button" data-action="refresh-news">${ic('refresh')}Refresh</button>
        </div>
        ${NEWS.map(([src, ago, title, body]) => `
          <div class="acc article">
            <button class="acc-head" type="button" data-action="acc">
              <span><span class="acc-meta">${src} · ${ago}</span>${title}</span>
              ${ic('chevDown')}
            </button>
            <div class="acc-body">${body}</div>
          </div>`).join('')}`,
    },
    log: {
      title: 'Conversation Log', sub: 'This session', icon: 'log',
      html: () => {
        if (!state.log.length) {
          return `<p class="empty">No messages yet.<br>Say hello to ${esc(BOTS[state.bot].name)} below the orb.</p>`;
        }
        const who = (m) => m.who === 'user' ? esc(firstWord()).toUpperCase() : esc(BOTS[state.bot].name).toUpperCase();
        const time = (m) => new Date(m.at).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
        return `<div class="log-list">${state.log.map((m) => `
          <div class="log-item ${m.who === 'user' ? 'user' : ''}"><b>${who(m)} · ${time(m)}</b>${esc(m.text)}</div>`).join('')}
        </div>
        <div class="p-actions"><button class="btn" type="button" data-action="clear-log">Clear log</button></div>`;
      },
    },
  };

  /* ------------------------------------------------------------------ */
  /* Orb speech                                                          */
  /* ------------------------------------------------------------------ */
  const sayEl = $('#orbSay');
  let sayTimer = null;

  function idleSay() {
    return state.mode === 'standby' ? `${BOTS[state.bot].name} is on standby.` : BOTS[state.bot].idle;
  }
  function restoreSay() {
    clearTimeout(sayTimer);
    if (state.listening) { sayEl.textContent = 'Listening… speak freely.'; sayEl.className = 'orb-say listen'; }
    else { sayEl.textContent = idleSay(); sayEl.className = 'orb-say'; }
  }
  function setSay(text, cls = '', hold = 0) {
    clearTimeout(sayTimer);
    sayEl.textContent = text;
    sayEl.className = 'orb-say' + (cls ? ' ' + cls : '');
    if (hold) sayTimer = setTimeout(restoreSay, hold);
  }

  /* ------------------------------------------------------------------ */
  /* Commander menu                                                      */
  /* ------------------------------------------------------------------ */
  const menuEl = $('#menu');
  let menuOpen = false;
  let menuTimer = null;

  function closeMenu() {
    if (!menuOpen) return;
    menuOpen = false;
    clearTimeout(menuTimer);
    menuEl.classList.remove('show');
    menuTimer = setTimeout(() => { menuEl.hidden = true; }, 180);
    $$('[data-action="commander"]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
  }

  function openCommanderMenu(anchor) {
    if (menuOpen) { closeMenu(); return; }
    clearTimeout(menuTimer);
    menuEl.innerHTML = '<div class="menu-label">SELECT COMMANDER</div>' + Object.entries(BOTS).map(([id, b]) => `
      <button class="menu-item ${id === state.bot ? 'active' : ''}" type="button" role="menuitem" data-bot="${id}">
        <span class="mi-dot"></span>
        <span><b>${b.name}</b><span>${b.role}</span></span>
        <span class="mi-ic">${ic('check')}</span>
      </button>`).join('');
    const r = toStageRect(anchor);
    const w = 232;
    let left = Math.round(r.x + r.w / 2 - w / 2);
    left = Math.max(16, Math.min(1920 - w - 16, left));
    let top = Math.round(r.y + r.h + 8);
    if (top > 860) top = Math.round(r.y - 190);
    menuEl.style.left = left + 'px';
    menuEl.style.top = top + 'px';
    menuEl.hidden = false;
    requestAnimationFrame(() => menuEl.classList.add('show'));
    menuOpen = true;
    $$('[data-action="commander"]').forEach((b) => b.setAttribute('aria-expanded', 'true'));
  }

  function setCommander(id) {
    const b = BOTS[id];
    if (!b) return;
    state.bot = id;
    $('#askInput').placeholder = b.type;
    restoreSay();
    closeMenu();
    if (paneKey === 'nav:myai') rerenderPane();
    blip(680, .06, .035);
    burstString('bot');
    orbExcite(0.35);
    toast(`Commander switched to ${b.name} · ${b.role}`);
  }

  /* ------------------------------------------------------------------ */
  /* Dialogs & popovers                                                  */
  /* ------------------------------------------------------------------ */
  function drawQR(cv) {
    const N = 25, ctx = cv.getContext('2d');
    cv.width = N; cv.height = N;
    ctx.fillStyle = '#eaf2ff'; ctx.fillRect(0, 0, N, N);
    const r = rng(4821);
    const cells = [];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) cells[y * N + x] = r() > 0.52;
    const finder = (ox, oy) => {
      for (let y = -1; y <= 7; y++) for (let x = -1; x <= 7; x++) {
        const xx = ox + x, yy = oy + y;
        if (xx < 0 || yy < 0 || xx >= N || yy >= N) continue;
        if (x < 0 || y < 0 || x > 6 || y > 6) { cells[yy * N + xx] = false; continue; }
        const edge = x === 0 || y === 0 || x === 6 || y === 6;
        const core = x >= 2 && x <= 4 && y >= 2 && y <= 4;
        cells[yy * N + xx] = edge || core;
      }
    };
    finder(0, 0); finder(N - 7, 0); finder(0, N - 7);
    ctx.fillStyle = '#0a1526';
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (cells[y * N + x]) ctx.fillRect(x, y, 1, 1);
  }

  const DIALOGS = {
    weather: {
      side: 'center', title: 'Lake Shore, MN', sub: 'Current weather', icon: 'weather',
      html: `
        <p class="p-lead">Warm and hazy over the lake. Light wind from the south-west.</p>
        <div class="big-stat"><b>85°F</b><span>Haze · feels like 89°</span></div>
        <dl class="kv" style="margin-bottom:14px">
          <dt>HUMIDITY</dt><dd>54%</dd>
          <dt>WIND</dt><dd>8 mph SW</dd>
          <dt>VISIBILITY</dt><dd>10 mi</dd>
          <dt>SUNSET</dt><dd>8:42 PM</dd>
        </dl>
        <p class="sec-label">5-DAY FORECAST</p>
        <div class="rows">
          <div class="row"><div><b>Friday</b><span>Hazy sun</span></div><em class="tag warm">86° / 64°</em></div>
          <div class="row"><div><b>Saturday</b><span>Afternoon storms</span></div><em class="tag">82° / 61°</em></div>
          <div class="row"><div><b>Sunday</b><span>Clear and cool</span></div><em class="tag">79° / 58°</em></div>
          <div class="row"><div><b>Monday</b><span>Mostly sunny</span></div><em class="tag warm">84° / 62°</em></div>
          <div class="row"><div><b>Tuesday</b><span>Hot and bright</span></div><em class="tag warm">88° / 66°</em></div>
        </div>`,
    },
    engine: {
      side: 'pop', title: 'AI Engine', sub: 'Connection', icon: 'star', width: 300,
      html: () => `
        <div class="conn-row"><span>Engine</span><b>GPT · ONLINE</b></div>
        <div class="conn-row"><span>Latency</span><b id="engLat">42 ms</b></div>
        <div class="conn-row"><span>Assistant</span><b>${BOTS[state.bot].name.toUpperCase()}</b></div>
        <div class="conn-row"><span>Mode</span><b>${state.mode.toUpperCase()}</b></div>
        <div class="p-actions"><button class="btn sm primary" type="button" data-action="check-engine">${ic('refresh')}Check again</button></div>`,
    },
    status: {
      side: 'pop', title: 'System Status', sub: 'Services', icon: 'check', width: 300,
      html: () => `
        <div class="conn-row"><span>${BOTS[state.bot].name} core</span><b>OPERATIONAL</b></div>
        <div class="conn-row"><span>Voice link</span><b>OPERATIONAL</b></div>
        <div class="conn-row"><span>Calendar sync</span><b>OPERATIONAL</b></div>
        <div class="conn-row"><span>Payments</span><b>OPERATIONAL</b></div>
        <div class="conn-row"><span>Uptime</span><b>99.98%</b></div>`,
    },
    socials: {
      side: 'pop', title: 'Socials', sub: 'Team Alpha', icon: 'news', width: 300,
      html: `<p class="p-lead" style="margin-bottom:10px">Follow Team Alpha</p><div class="rows">${SOCIALS.map(([name, host, url]) => `
        <a class="row link" href="${url}" target="_blank" rel="noopener noreferrer"><div><b>${name}</b><span>${host}</span></div><em class="tag">Open ↗</em></a>`).join('')}</div>`,
    },
    'connect-mobile': {
      side: 'center', title: 'Connect Mobile', sub: 'Pair your phone', icon: 'phone',
      html: `
        <div class="qr-wrap">
          <div class="qr-box"><canvas id="qrCanvas" width="25" height="25"></canvas></div>
          <div class="code-row">
            <input class="field" id="linkCode" type="text" readonly value="ALPHA-4821" aria-label="Link code">
            <button class="btn primary" type="button" data-action="copy-code">${ic('copy')}Copy</button>
          </div>
        </div>
        <p class="center-note">Scan the code with your phone camera, or enter the link code in the Team Alpha mobile app.</p>`,
      mount: (root) => { const c = root.querySelector('#qrCanvas'); if (c) drawQR(c); },
    },
    invite: {
      side: 'center', title: 'Invite a Friend', sub: 'Share the command center', icon: 'plus',
      html: `
        <p class="p-lead">Share your link. When a friend joins, you both get $25 in $BOT coin.</p>
        <div class="code-row">
          <input class="field" id="inviteLink" type="text" readonly value="https://teamalpha.app/join/scott-4821" aria-label="Invite link">
          <button class="btn primary" type="button" data-action="copy-invite">${ic('copy')}Copy</button>
        </div>
        <p class="center-note">Your friend also gets 30 days of Alpha Pro free.</p>`,
    },
    'claim-coin': {
      side: 'center', title: 'Claim $BOT Coin', sub: 'Daily reward', icon: 'coin',
      html: () => `
        <div class="big-stat" style="margin-bottom:6px"><b id="coinBal">${state.coin.toLocaleString('en-US')} $BOT</b></div>
        <p class="p-lead">Daily reward: +50 $BOT. Come back every day to keep the streak.</p>
        <dl class="kv" style="margin-bottom:14px">
          <dt>STREAK</dt><dd>6 days</dd>
          <dt>NEXT REWARD</dt><dd>+50 $BOT</dd>
          <dt>RATE</dt><dd>1 $BOT = $0.042</dd>
        </dl>
        <div class="p-actions" style="margin-top:0">
          <button class="btn primary" type="button" data-action="claim-daily" ${state.coinClaimed ? 'disabled' : ''}>${state.coinClaimed ? 'Claimed today ✓' : 'Claim daily reward'}</button>
        </div>`,
    },
  };

  function openDialog(name, anchor) {
    const d = DIALOGS[name];
    if (!d) return;
    const key = (d.side === 'pop' ? 'pop:' : 'dlg:') + name;
    if (paneKey === key) { closePane(); return; }
    closeMenu();
    openPane({ ...d, key, anchor });
    blip(760, .05, .03);
  }

  /* ------------------------------------------------------------------ */
  /* Actions                                                             */
  /* ------------------------------------------------------------------ */
  function setMode(mode) {
    if (!['classic', 'live', 'standby'].includes(mode)) return;
    state.mode = mode;
    orbSetMode(mode);
    $('#stage').dataset.assistant = mode;
    $$('.modes [data-mode]').forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
    restoreSay();
    if (mode === 'live') orbExcite(0.5);
    if (mode === 'standby') burstString('mode-standby');
    if (paneKey === 'nav:myai') rerenderPane();
    blip(mode === 'standby' ? 420 : mode === 'live' ? 1040 : 820, .07, .035);
    toast('Mode: ' + mode.charAt(0).toUpperCase() + mode.slice(1));
  }

  function setListening(on) {
    state.listening = on;
    orb.listening = on;
    for (const el of [$('#micBtn'), $('#voicePill')]) {
      if (!el) continue;
      el.classList.toggle('listening', on);
      el.setAttribute('aria-pressed', String(on));
    }
    if (on) { restoreSay(); blip(1180, .08, .035); orbExcite(0.4); }
    else { restoreSay(); blip(620, .06, .03); }
  }

  function setSound(on) {
    state.sound = on;
    const btn = $('#soundBtn');
    if (btn) {
      btn.innerHTML = ic(on ? 'speaker' : 'mute');
      btn.classList.toggle('muted', !on);
      btn.setAttribute('aria-pressed', String(on));
      btn.title = on ? 'Sound on' : 'Sound off';
    }
    if (on) blip(980, .07, .035);
    if (paneKey === 'nav:myai') rerenderPane();
    toast(on ? 'Sound on' : 'Sound off');
  }

  const LIGHTS = [0, 0.32, 0.58];
  const LIGHT_NAMES = ['Bright', 'Evening', 'Night'];

  const screenTimers = {};
  function showScreen(sel, on) {
    const el = $(sel);
    clearTimeout(screenTimers[sel]);
    if (on) {
      el.hidden = false;
      requestAnimationFrame(() => el.classList.add('show'));
    } else {
      el.classList.remove('show');
      screenTimers[sel] = setTimeout(() => { el.hidden = true; }, 320);
    }
  }

  function formatCall(sec) {
    return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
  }
  function startCall(name, btn) {
    if (activeCall) return;
    const box = $('#callBox');
    if (!box) return;
    activeCall = { name, sec: 0 };
    box.hidden = false;
    $('#callWho').textContent = name;
    $('#callTime').textContent = '00:00';
    clearInterval(callInt);
    callInt = setInterval(() => {
      if (!activeCall) return;
      activeCall.sec++;
      const t = $('#callTime');
      if (t) t.textContent = formatCall(activeCall.sec);
    }, 1000);
    $$('#pane [data-action="call"]').forEach((b) => { b.disabled = true; });
    orbExcite(0.3);
    blip(980, .08, .035);
    toast('Calling ' + name + '…');
  }
  function endCall() {
    if (!activeCall) return;
    const { name, sec } = activeCall;
    activeCall = null;
    clearInterval(callInt);
    callInt = null;
    const box = $('#callBox');
    if (box) box.hidden = true;
    $$('#pane [data-action="call"]').forEach((b) => { b.disabled = false; });
    blip(540, .09, .035);
    toast(`Call with ${name} ended · ${formatCall(sec)}`);
  }

  function updateProfileName() {
    const el = $('#profileName');
    if (el) el.textContent = firstWord();
  }

  const ACTIONS = {
    'close-pane': () => closePane(),
    'focus-ask': () => { closePane(); $('#askInput').focus(); },
    'core-back': () => closeCore(),
    'core-new': () => coreNewChat(),

    orb: () => {
      if (launching) return;
      /* inside the core view the orb is the voice switch: click once for voice mode, click again to stop */
      if (coreOpen) { coreSetVoice(!coreVoice.on); return; }
      orbExcite(0.75);
      blip(1100, .09, .035);
      const lines = [`Yes, ${firstWord()}? I’m right here.`, 'I’m listening. Ask me anything.', `Ready when you are, ${firstWord()}.`];
      setSay(lines[Math.floor(Math.random() * lines.length)], '', 3800);
      burstString('bot');
      burstString('top-place');
    },
    commander: (el) => { openCommanderMenu(el); blip(700, .05, .03); },
    weather: (el) => openDialog('weather', el),
    engine: (el) => openDialog('engine', el),
    status: (el) => openDialog('status', el),
    socials: (el) => openDialog('socials', el),
    'connect-mobile': (el) => openDialog('connect-mobile', el),
    invite: (el) => openDialog('invite', el),
    'claim-coin': (el) => openDialog('claim-coin', el),
    clock: () => {
      state.clock24 = !state.clock24;
      tickClock();
      blip(720, .05, .03);
      toast(state.clock24 ? 'Clock set to 24-hour time' : 'Clock set to 12-hour time');
    },

    mic: () => setListening(!state.listening),
    sound: () => setSound(!state.sound),
    log: () => {
      const right = findNav('news').side;
      closeMenu();
      if (paneKey === 'nav:log') { closePane(); return; }
      setActiveNav('log');
      burstString('mode-log');
      openPane({ key: 'nav:log', side: right, title: SECTIONS.log.title, sub: SECTIONS.log.sub, icon: SECTIONS.log.icon, html: SECTIONS.log.html, modal: true });
      state.paneNav = 'log';
      blip(720, .05, .03);
    },
    daylight: () => {
      state.light = (state.light + 1) % LIGHTS.length;
      $('#dimmer').style.opacity = String(LIGHTS[state.light]);
      blip(760, .05, .03);
      toast('Ambient light: ' + LIGHT_NAMES[state.light]);
    },
    lock: () => {
      closePane(); closeMenu();
      blip(360, .12, .04);
      showScreen('#lockScreen', true);
    },
    unlock: () => { showScreen('#lockScreen', false); blip(980, .08, .035); toast(`Welcome back, ${firstWord()}.`); },
    minimize: () => { closePane(); closeMenu(); blip(460, .07, .035); showScreen('#minScreen', true); },
    restore: () => { showScreen('#minScreen', false); blip(860, .07, .035); },
    close: () => { closePane(); closeMenu(); blip(420, .08, .035); showScreen('#closeScreen', true); },
    reopen: () => { showScreen('#closeScreen', false); blip(980, .08, .035); toast('Command Center restored.'); },
    maximize: async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch (_) { toast('Fullscreen is not available in this preview.'); }
    },
    'toggle-left': () => toggleSide('left'),
    'toggle-right': () => toggleSide('right'),
    profile: () => navClick('profile'),

    'new-deal': () => {
      const rows = $('#dealRows');
      if (!rows) return;
      const names = ['Harbor Lights Gala', 'Summit Trail Tours', 'Cedar Point Lodge'];
      const name = names[rows.children.length % names.length];
      rows.insertAdjacentHTML('beforeend', `<div class="row new"><div><b>${name}</b><span>Discovery call · $6,000</span></div><em class="tag">Discovery</em></div>`);
      blip(980, .07, .035);
      toast('New deal added to your pipeline.');
    },
    'draft-followup': () => {
      state.log.push({ who: 'bot', text: 'Follow-up draft for Northwind Retreat is ready in Content Forge.', at: Date.now() });
      blip(900, .06, .03);
      toast('Jervus drafted a follow-up for Northwind Retreat.');
    },
    'toggle-campaign': (el) => {
      const c = state.campaigns.find((x) => x.id === el.dataset.id);
      if (!c) return;
      c.status = c.status === 'live' ? 'paused' : 'live';
      rerenderPane();
      blip(720, .05, .03);
      toast(`${c.name} is now ${c.status}.`);
    },
    'send-campaign': (el) => {
      const c = state.campaigns.find((x) => x.id === el.dataset.id);
      if (!c) return;
      c.status = 'sent';
      rerenderPane();
      blip(1080, .08, .035);
      toast('Email queued for 9:00 AM · 1,200 readers.');
    },
    'new-campaign': () => {
      state.campaigns.unshift({ id: 'c' + Date.now(), name: 'Fall Foliage Tour', meta: 'Draft · 0 clicks', status: 'draft' });
      rerenderPane();
      blip(980, .07, .035);
      toast('New campaign draft created.');
    },
    forge: (el) => {
      const title = el.dataset.title || 'draft';
      const row = el.closest('.row');
      el.disabled = true;
      el.textContent = 'Drafted ✓';
      const tag = row && row.querySelector('.tag');
      if (tag) { tag.textContent = 'Ready'; tag.className = 'tag green'; }
      const meta = row && row.querySelector('span');
      if (meta) meta.textContent = 'Draft · 680 words · ready to edit';
      if (row) row.classList.add('new');
      blip(1160, .09, .035);
      orbExcite(0.35);
      toast(`${BOTS[state.bot].name} drafted “${title}”.`);
    },
    personality: (el) => {
      state.personality = el.dataset.p;
      rerenderPane();
      blip(820, .05, .03);
      toast('Personality: ' + el.dataset.p.charAt(0).toUpperCase() + el.dataset.p.slice(1));
    },
    'clear-memory': () => {
      blip(560, .08, .035);
      toast(`Memory cleared. ${BOTS[state.bot].name} still remembers your name.`);
    },
    'clear-log': () => {
      state.log = [];
      rerenderPane();
      blip(560, .06, .03);
      toast('Conversation log cleared.');
    },
    acc: (el) => {
      const acc = el.closest('.acc');
      if (acc) acc.classList.toggle('open');
      blip(640, .04, .025);
    },
    rebuild: (el) => {
      if (el.disabled) return;
      el.disabled = true;
      el.textContent = 'Rebuilding…';
      const bar = $('#buildBar i'), pct = $('#buildPct'), tag = $('#buildTag');
      if (bar) bar.style.width = '0%';
      if (pct) pct.textContent = '0%';
      if (tag) { tag.textContent = 'Building'; tag.className = 'tag warm'; }
      let v = 0;
      clearInterval(buildInt);
      buildInt = setInterval(() => {
        v = Math.min(100, Math.round(v + 9 + Math.random() * 17));
        const b2 = $('#buildBar i'), p2 = $('#buildPct');
        if (b2) b2.style.width = v + '%';
        if (p2) p2.textContent = v + '%';
        if (v >= 100) {
          clearInterval(buildInt);
          buildInt = null;
          const btn = $('#pane [data-action="rebuild"]');
          if (btn) { btn.disabled = false; btn.innerHTML = ic('refresh') + 'Rebuild site'; }
          const t2 = $('#buildTag');
          if (t2) { t2.textContent = 'Live · just now'; t2.className = 'tag green'; }
          blip(1220, .1, .035);
          orbExcite(0.3);
          toast('Site republished at teamalpha.site');
        }
      }, 160);
    },
    'preview-site': () => {
      blip(760, .05, .03);
      toast('Preview: teamalpha.site (demo)');
    },
    todo: (el) => {
      const i = Number(el.dataset.i);
      const t = state.todos[i];
      if (!t) return;
      t.done = !t.done;
      rerenderPane();
      blip(t.done ? 1040 : 620, .05, .03);
    },
    call: (el) => startCall(el.dataset.call || 'Contact'),
    'end-call': () => endCall(),
    'plan-week': () => {
      const acts = $('#pane .p-actions');
      if (acts && !$('#pane .pill-note')) {
        acts.insertAdjacentHTML('afterend', '<div class="pill-note">Jervus blocked 3 focus blocks: Tue 9:00, Thu 14:00, Fri 10:00.</div>');
      }
      blip(980, .07, .035);
      toast('Week planned: 3 focus blocks added.');
    },
    'copy-email': () => copyText('scott@teamalpha.app', 'Email copied: scott@teamalpha.app'),
    'refresh-news': () => {
      const el = $('#newsUpd');
      if (el) el.textContent = 'Updating…';
      blip(760, .05, .03);
      setTimeout(() => {
        const e2 = $('#newsUpd');
        if (e2) e2.textContent = 'Updated just now';
        toast('Feed refreshed · 3 new stories');
      }, 550);
    },
    'copy-code': () => copyText('ALPHA-4821', 'Link code copied. Enter it in the Team Alpha mobile app.'),
    'copy-invite': () => copyText('https://teamalpha.app/join/scott-4821', 'Invite link copied. Send it to a friend.'),
    'claim-daily': (el) => {
      if (state.coinClaimed) return;
      state.coinClaimed = true;
      state.coin += 50;
      const bal = $('#coinBal');
      if (bal) bal.textContent = state.coin.toLocaleString('en-US') + ' $BOT';
      el.disabled = true;
      el.textContent = 'Claimed today ✓';
      blip(1480, .12, .04);
      orbExcite(0.5);
      burstString('bot');
      toast('+50 $BOT claimed. Balance: ' + state.coin.toLocaleString('en-US') + ' $BOT');
    },
    'check-engine': () => {
      const lat = 28 + Math.round(Math.random() * 30);
      const el = $('#engLat');
      if (el) el.textContent = lat + ' ms';
      blip(1080, .06, .03);
      toast(`Engine is online · ${lat} ms`);
    },
  };

  /* ------------------------------------------------------------------ */
  /* Ask bar + reply engine                                              */
  /* ------------------------------------------------------------------ */
  function replyFor(text) {
    const t = text.toLowerCase();
    const bot = BOTS[state.bot].name;
    if (/weather|forecast|temperature|rain|sun/.test(t)) return 'It’s 85°F and hazy in Lake Shore, MN. Clear skies by evening.';
    if (/\b(todo|to-do|task|tasks)s?\b/.test(t)) {
      const open = state.todos.filter((x) => !x.done);
      return open.length ? `You have ${open.length} open task${open.length > 1 ? 's' : ''}. First: ${open[0].text}.` : 'Your to do list is clear. Nice work.';
    }
    if (/revenue|business|sales|deal|money|profit/.test(t)) return 'Revenue is $12,480 this month, up 18%. Two deals need a follow-up.';
    if (/market|campaign|social|leads?|ads?/.test(t)) return 'Your Winter Escape campaign is live with 2,400 clicks. Want a summary?';
    if (/content|write|draft|post|reel|blog|script/.test(t)) return 'I can draft a post, email, or script. Tell me the topic and the tone.';
    if (/coin|bot\b|token|crypto/.test(t)) return 'You have ' + state.coin.toLocaleString('en-US') + ' $BOT. Claim your daily reward from the top bar.';
    if (/\btime\b|\bdate\b|what day/.test(t)) return `It’s ${$('#clockTime').textContent} on ${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}.`;
    if (/who are you|your name|what can you do|\bhelp\b/.test(t)) return `I’m ${bot}, your command center assistant. Ask me about tasks, revenue, weather, or content.`;
    if (/hello|\bhi\b|\bhey\b|\byo\b|good morning|good evening/.test(t)) return `Hello ${firstWord()}. ${bot} is ready. What shall we work on?`;
    if (/thank/.test(t)) return `Always a pleasure, ${firstWord()}.`;
    if (/joke/.test(t)) return 'Why did the AI go to the mountains? To reach a higher peak.';
    if (/call|phone/.test(t)) return 'Two callbacks are due today. Open True Calling to start a call.';
    return 'I’ve noted that. Ask me about your tasks, revenue, campaigns, weather, or content.';
  }

  function sendMessage(text) {
    const msg = String(text || '').trim();
    const input = $('#askInput');
    if (!msg) { input.focus(); return; }
    state.log.push({ who: 'user', text: msg, at: Date.now() });
    input.value = '';
    setSay('Thinking…', 'think');
    setModeSay(null);
    orbExcite(0.6);
    blip(880, .07, .035);
    if (Math.random() < 0.6) burstString('bot');
    if (paneKey === 'nav:log') rerenderPane();
    setTimeout(() => {
      const reply = replyFor(msg);
      state.log.push({ who: 'bot', text: reply, at: Date.now() });
      setSay(reply, '', 6500);
      orbExcite(0.45);
      blip(1320, .09, .03);
      if (paneKey === 'nav:log') rerenderPane();
    }, 620 + Math.random() * 480);
    input.focus();
  }
  function setModeSay() { /* hook kept for clarity */ }

  /* ------------------------------------------------------------------ */
  /* AI core view: launch from the ask bar, chat history, particle core  */
  /* ------------------------------------------------------------------ */
  const coreView = $('#coreView');
  const coreEl = {
    histList: $('#histList'),
    chatTitle: $('#chatTitle'),
    stage: $('#coreStage'),
    canvas: $('#coreCanvas'),
    orbSlot: $('#coreCore'),
    list: $('#chatList'),
    slot: $('#chatInputSlot'),
    status: $('#coreStatus'),
    hint: $('#coreHint'),
    orb: $('#orb'),
    sysState: $('#sysState'),
    sysVoice: $('#sysVoice'),
    sysMem: $('#sysMem'),
    clock: $('#coreClock'),
    date: $('#coreDate'),
  };
  let coreOpen = false, coreArmed = false, coreBusy = false, launching = false;
  const coreSleep = (ms) => new Promise((r) => setTimeout(r, ms));

  /* --- chat history store: conversations saved in localStorage --- */
  const CHAT_KEY = 'cm-chat-v1';

  function chatSave() {
    try { localStorage.setItem(CHAT_KEY, JSON.stringify({ sessions: state.sessions, sessionId: state.sessionId })); } catch (err) { /* storage off */ }
  }

  function chatLoad() {
    try {
      const d = JSON.parse(localStorage.getItem(CHAT_KEY) || 'null');
      if (d && Array.isArray(d.sessions)) {
        state.sessions = d.sessions.filter((s) => s && typeof s.id === 'string' && Array.isArray(s.msgs));
        state.sessionId = typeof d.sessionId === 'string' ? d.sessionId : null;
      }
    } catch (err) { /* storage off */ }
  }

  function chatTitleOf(text) {
    const t = String(text || '').replace(/\s+/g, ' ').trim();
    return t.length > 42 ? t.slice(0, 41) + '…' : (t || 'New chat');
  }

  function chatNew() {
    const s = { id: 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), title: 'New chat', at: Date.now(), msgs: [] };
    state.sessions.unshift(s);
    if (state.sessions.length > 40) state.sessions.length = 40;
    state.sessionId = s.id;
    return s;
  }

  function chatCur() {
    const s = state.sessions.find((x) => x.id === state.sessionId);
    return s || chatNew();
  }

  function chatStamp(at) {
    const d = new Date(at || Date.now());
    const now = new Date();
    const time = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    if (d.toDateString() === now.toDateString()) return 'Today · ' + time;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' · ' + time;
  }

  /* First open: add a few sample past chats, so the history bar is not empty. */
  function chatSeed() {
    chatLoad();
    if (state.sessions.length) return;
    const samples = [
      ['Plan my week around the lodge bookings', 3],
      ['Write a short promo for the lake tour', 27],
      ['Summarize the Winter Escape campaign', 52],
    ];
    samples.forEach(([q, hrs]) => {
      const at = Date.now() - hrs * 3600 * 1000;
      state.sessions.push({
        id: 'seed-' + hrs, title: chatTitleOf(q), at,
        msgs: [
          { who: 'user', text: q, at },
          { who: 'bot', text: replyFor(q), at: at + 1500 },
        ],
      });
    });
    state.sessionId = null;
    chatSave();
  }
  chatSeed();

  function coreRenderSidebar() {
    const list = coreEl.histList;
    list.innerHTML = '';
    const count = state.sessions.length;
    if (coreEl.sysMem) coreEl.sysMem.textContent = count + (count === 1 ? ' chat' : ' chats');
    if (!state.sessions.length) {
      const e = document.createElement('div');
      e.className = 'hist-empty';
      e.textContent = 'No saved chats yet. Send a message to start one.';
      list.appendChild(e);
      return;
    }
    state.sessions.forEach((s) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'hist-item' + (s.id === state.sessionId ? ' active' : '');
      b.dataset.session = s.id;
      b.setAttribute('aria-current', s.id === state.sessionId ? 'true' : 'false');
      const t = document.createElement('b');
      const first = s.msgs.find((m) => m.who === 'user');
      t.textContent = (s.title && s.title !== 'New chat') ? s.title : chatTitleOf(first && first.text);
      const m = document.createElement('span');
      const n = s.msgs.length;
      m.textContent = chatStamp(s.at) + ' · ' + n + (n === 1 ? ' message' : ' messages');
      b.appendChild(t);
      b.appendChild(m);
      list.appendChild(b);
    });
  }

  /* Build the WebGL core one time, on the first launch. */
  function corePrepare() {
    if (coreArmed) return;
    coreArmed = true;
    if (window.CoreFX) {
      try { window.CoreFX.init(coreEl.canvas); } catch (err) { /* fallback below */ }
      if (!window.CoreFX.ready) coreEl.stage.classList.add('fallback');
    } else {
      coreEl.stage.classList.add('fallback');
    }
  }

  function coreScroll() { coreEl.list.scrollTop = coreEl.list.scrollHeight; }

  function coreAppend(who, text, at, save = true, session = null) {
    const s = session || chatCur();
    if (save) {
      s.msgs.push({ who, text, at });
      if (s.msgs.length > 200) s.msgs.splice(0, s.msgs.length - 200);
      s.at = Date.now();
      if (who === 'user' && (!s.title || s.title === 'New chat')) s.title = chatTitleOf(text);
      chatSave();
      coreRenderSidebar();
      coreEl.chatTitle.textContent = (s.title && s.title !== 'New chat') ? s.title : 'ONGOING CONVERSATION';
    }
    const d = document.createElement('div');
    d.className = 'msg ' + who;
    const time = new Date(at || Date.now()).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    d.innerHTML = `<div class="msg-top"><span>${who === 'user' ? 'YOU' : 'JERVUS'}</span><time>${time}</time></div><div class="msg-body"></div>`;
    d.querySelector('.msg-body').textContent = text;
    coreEl.list.appendChild(d);
    coreScroll();
  }

  function coreRenderHistory() {
    const s = chatCur();
    coreEl.list.innerHTML = '';
    if (!s.msgs.length) {
      s.msgs.push({ who: 'bot', text: 'Neural link online. The particle core is listening.', at: Date.now() });
      s.at = Date.now();
      chatSave();
    }
    coreEl.chatTitle.textContent = (s.title && s.title !== 'New chat') ? s.title : 'ONGOING CONVERSATION';
    s.msgs.forEach((m) => coreAppend(m.who, m.text, m.at, false, s));
    coreRenderSidebar();
    coreScroll();
  }

  /* Open a saved conversation from the history bar. */
  function coreLoadSession(id) {
    const s = state.sessions.find((x) => x.id === id);
    if (!s || id === state.sessionId) return;
    state.sessionId = id;
    chatSave();
    coreRenderHistory();
    blip(720, .05, .03);
    if (coreOpen && !coreBusy) {
      if (coreVoice.on) coreVoiceResume();
      else coreStatus('Core online');
      coreSetState('idle');
    }
  }

  function coreNewChat() {
    if (coreBusy) { toast('Wait for the reply first.'); return; }
    chatNew();
    chatSave();
    coreRenderHistory();
    coreStatus('Core online');
    if (coreOpen) { coreSetState('idle'); if (coreVoice.on) coreVoiceResume(); }
    blip(920, .06, .03);
    const input = $('#askInput');
    if (input) input.focus({ preventScroll: true });
  }

  const CORE_STATES = { 'Core online': 'Idle', 'Thinking…': 'Thinking', 'Responding': 'Responding', 'Linking…': 'Linking', 'Listening…': 'Listening', 'Voice mode': 'Voice' };

  function coreStatus(text, cls = '') {
    coreEl.status.textContent = text;
    coreEl.status.parentElement.className = 'core-state' + (cls ? ' ' + cls : '');
    if (coreEl.sysState) coreEl.sysState.textContent = CORE_STATES[text] || text;
  }

  function coreSetState(s) {
    if (window.CoreFX && window.CoreFX.ready) window.CoreFX.setState(s);
  }

  /* ------------------------------------------------------------------ */
  /* Voice mode: click the core to talk by voice, click it again to stop */
  /* ------------------------------------------------------------------ */
  const VoiceSR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const VoiceTTS = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  const coreVoice = { on: false, blocked: false, rec: null, gen: 0, timer: 0, speaking: false, speakId: 0, speakTimer: 0 };

  function coreVoiceHint() {
    if (coreEl.hint) coreEl.hint.textContent = coreVoice.on ? 'VOICE MODE ON · CLICK THE CORE TO STOP' : 'CLICK THE CORE FOR VOICE MODE';
    if (coreEl.orb) {
      coreEl.orb.setAttribute('aria-pressed', String(coreVoice.on));
      coreEl.orb.setAttribute('aria-label', coreVoice.on ? 'Voice mode on. Click to stop.' : 'Start voice mode');
      coreEl.orb.title = coreVoice.on ? 'Voice mode on · click to stop' : 'Click for voice mode';
    }
    if (coreEl.sysVoice) coreEl.sysVoice.textContent = coreVoice.on ? (VoiceSR && !coreVoice.blocked ? 'Live · listening' : 'Live · replies aloud') : BOTS[state.bot].name;
  }

  /* show the right label and listen again, unless the mic is blocked or a reply is playing */
  function coreVoiceResume() {
    if (!coreVoice.on || !coreOpen || coreBusy || coreVoice.speaking) return;
    if (!VoiceSR || coreVoice.blocked) { coreStatus('Voice mode', 'talk'); return; }
    coreStatus('Listening…', 'listen');
    coreVoiceListen();
  }

  /* stop the microphone listener, but keep voice mode on */
  function coreVoiceAbort() {
    coreVoice.gen++;
    clearTimeout(coreVoice.timer);
    coreVoice.timer = 0;
    if (coreVoice.rec) {
      const r = coreVoice.rec;
      coreVoice.rec = null;
      r.onresult = r.onerror = r.onend = null;
      try { r.abort(); } catch (err) { /* already stopped */ }
    }
  }

  /* stop any spoken reply */
  function coreVoiceShutUp() {
    coreVoice.speakId++;
    clearTimeout(coreVoice.speakTimer);
    coreVoice.speaking = false;
    try { if (VoiceTTS) window.speechSynthesis.cancel(); } catch (err) { /* no voice engine */ }
  }

  function coreVoiceListen() {
    if (!coreVoice.on || !VoiceSR || coreVoice.blocked || coreVoice.rec || coreVoice.speaking || !coreOpen || coreBusy) return;
    clearTimeout(coreVoice.timer);
    coreVoice.timer = 0;
    const myGen = ++coreVoice.gen;
    let rec;
    try { rec = new VoiceSR(); } catch (err) { return; }
    rec.lang = 'en-US';
    rec.continuous = false;
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    coreVoice.rec = rec;
    const done = () => {
      if (coreVoice.gen !== myGen) return;
      coreVoice.rec = null;
      if (coreVoice.on && coreOpen && !coreBusy && !coreVoice.speaking) {
        coreVoice.timer = setTimeout(coreVoiceResume, 420);
      }
    };
    rec.onresult = (e) => {
      if (coreVoice.gen !== myGen) return;
      const res = e.results && e.results[0];
      const text = res && res[0] ? String(res[0].transcript || '').trim() : '';
      if (text && coreVoice.on && coreOpen && !coreBusy) coreSendFromBar(text);
    };
    rec.onerror = (e) => {
      if (coreVoice.gen !== myGen) return;
      const err = e && e.error;
      if (err === 'not-allowed' || err === 'service-not-allowed' || err === 'audio-capture') {
        /* no mic or no permission: stay in voice mode, keep speaking replies aloud */
        coreVoice.blocked = true;
        coreVoiceAbort();
        coreVoiceHint();
        coreVoiceResume();
        toast(err === 'audio-capture' ? 'No microphone found. Voice mode still plays replies aloud.' : 'Microphone is blocked. Allow it in the browser to let Jervus listen.');
      }
    };
    rec.onend = done;
    try { rec.start(); } catch (err) { coreVoice.rec = null; }
  }

  /* read a reply aloud while voice mode is on, then listen again */
  function coreVoiceSpeak(text) {
    if (!coreVoice.on || !text || !VoiceTTS) return;
    let synth;
    try { synth = window.speechSynthesis; synth.cancel(); } catch (err) { return; }
    const id = ++coreVoice.speakId;
    let u;
    try { u = new SpeechSynthesisUtterance(text); } catch (err) { return; }
    u.lang = 'en-US';
    u.rate = 1.02;
    u.pitch = 1;
    try {
      const voices = synth.getVoices() || [];
      const v = voices.find((x) => /^en(-|_)/i.test(x.lang) && /google|natural|samantha|aria|zira|david|daniel/i.test(x.name))
        || voices.find((x) => /^en(-|_)/i.test(x.lang));
      if (v) u.voice = v;
    } catch (err) { /* use the default voice */ }
    coreVoice.speaking = true;
    const after = () => {
      if (coreVoice.speakId !== id) return;
      coreVoice.speakId++;
      clearTimeout(coreVoice.speakTimer);
      coreVoice.speaking = false;
      if (coreVoice.on && coreOpen && !coreBusy) {
        clearTimeout(coreVoice.timer);
        coreVoiceResume();
      }
    };
    u.onend = after;
    u.onerror = after;
    /* some browsers never fire onend: fall back after a generous read time */
    coreVoice.speakTimer = setTimeout(after, 1600 + String(text).length * 90);
    try { synth.speak(u); } catch (err) { after(); }
  }

  function coreSetVoice(on, quiet = false) {
    on = !!on;
    if (on === coreVoice.on) return;
    coreVoice.on = on;
    coreVoice.blocked = false;
    coreEl.stage.classList.toggle('voice', on);
    coreVoiceHint();
    if (on) {
      orbExcite(0.85);
      orbSetMode('live');
      blip(1180, .09, .035);
      if (!coreBusy) { coreSetState('idle'); coreVoiceResume(); }
      toast(VoiceSR ? 'Voice mode on. Click the core again to stop.' : 'Voice mode on. Replies play aloud. This browser cannot listen to speech.');
    } else {
      coreVoiceAbort();
      coreVoiceShutUp();
      blip(620, .07, .03);
      if (coreOpen && !coreBusy) { coreStatus('Core online'); coreSetState('idle'); }
      if (!quiet) toast('Voice mode off.');
    }
  }

  /* Send one message inside the core view: thinking, then reply, then calm. */
  function coreAsk(text) {
    const msg = String(text || '').trim();
    const input = $('#askInput');
    if (!msg) { input.focus(); return; }
    if (coreBusy) { input.focus(); return; }
    coreBusy = true;
    if (coreVoice.on) coreVoiceAbort();
    const s = chatCur();
    coreAppend('user', msg, Date.now(), true, s);
    state.log.push({ who: 'user', text: msg, at: Date.now() });
    coreStatus('Thinking…', 'think');
    coreSetState('thinking');
    orbExcite(0.6);
    blip(880, .07, .035);
    const delay = 780 + Math.random() * 520;
    setTimeout(() => {
      const reply = replyFor(msg);
      state.log.push({ who: 'bot', text: reply, at: Date.now() });
      if (state.sessionId === s.id) {
        coreAppend('bot', reply, Date.now(), true, s);
      } else {
        /* the user moved to another chat while this reply was pending */
        s.msgs.push({ who: 'bot', text: reply, at: Date.now() });
        s.at = Date.now();
        chatSave();
        coreRenderSidebar();
      }
      setSay(reply, '', 6500);
      blip(1320, .09, .03);
      coreSetState('responding');
      if (coreOpen) coreStatus('Responding', 'talk');
      if (coreVoice.on) coreVoiceSpeak(reply);
      setTimeout(() => {
        coreBusy = false;
        if (!coreOpen) return;
        if (coreVoice.on) {
          /* the spoken reply resumes listening when it ends */
          coreVoiceResume();
        } else {
          coreStatus('Core online');
          coreSetState('idle');
        }
      }, 1500);
    }, delay);
    input.focus({ preventScroll: true });
  }

  function coreSendFromBar(v) {
    const input = $('#askInput');
    if (!v) { input.focus(); return; }
    if (coreBusy) { input.focus(); return; }
    input.value = '';
    coreAsk(v);
  }

  /* Dashboard ask bar submit: fly the icons in, move the orb right, open the core. */
  async function launchCore(firstMsg) {
    if (launching || coreOpen) return;
    launching = true;
    const reduce = bgCalm;
    const input = $('#askInput');
    const askEl = $('#ask');
    const orbEl = $('#orb'), auraEl = $('#orb-aura'), stageEl = $('#stage');
    closePane(); closeMenu();
    input.blur();
    input.disabled = true;
    askEl.style.pointerEvents = 'none';

    /* lay the core page out invisibly, so we can measure its input slot */
    coreView.hidden = false;
    coreView.classList.remove('on');
    coreView.classList.add('pre');
    corePrepare();
    coreRenderHistory();
    coreStatus('Linking…', 'think');
    coreSetState('idle');

    const oc = toStageRect(orbEl);
    const cx = oc.x + oc.w / 2, cy = oc.y + oc.h / 2;
    const flyAnims = [];

    /* 1. every icon on the dashboard flies into the orb */
    const sel = '.nav-btn, .top-pill, .meta-pill, .bot-title, .hud-weather, .hud-clock, .win-btn, .edge-toggle, .modes .chip, .bottom-left button, .bottom-left .signal, .brand';
    const parts = $$(sel).map((el) => {
      const r = toStageRect(el);
      return { el, r, d: Math.hypot(cx - (r.x + r.w / 2), cy - (r.y + r.h / 2)) };
    }).filter((p) => {
      const cs = getComputedStyle(p.el);
      return p.r.w > 1 && p.r.h > 1 && cs.visibility !== 'hidden' && cs.transform === 'none';
    });
    const dmax = Math.max(1, ...parts.map((p) => p.d));

    const fx = $('#fxLayer');
    const spark = (x, y, n, power = 1) => {
      for (let i = 0; i < n; i++) {
        const s = document.createElement('i');
        s.className = 'fx-spark' + (rand() < 0.38 ? ' violet' : '');
        fx.appendChild(s);
        const ang = rand() * TAU, dist = (90 + rand() * 300) * power;
        const ex = x + Math.cos(ang) * dist, ey = y + Math.sin(ang) * dist;
        const a = s.animate([
          { transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(.4)`, opacity: 0 },
          { opacity: 1, offset: 0.18 },
          { transform: `translate(${ex.toFixed(1)}px, ${ey.toFixed(1)}px) scale(.1)`, opacity: 0 },
        ], { duration: 520 + rand() * 380, delay: rand() * 130, easing: 'cubic-bezier(.2,.6,.3,1)' });
        a.onfinish = () => s.remove();
      }
    };
    const flash = () => {
      const f = document.createElement('div');
      f.className = 'fx-flash';
      f.style.left = cx + 'px'; f.style.top = cy + 'px';
      fx.appendChild(f);
      const a = f.animate([
        { transform: 'translate(-50%,-50%) scale(.35)', opacity: 0 },
        { opacity: 1, offset: 0.25 },
        { transform: 'translate(-50%,-50%) scale(2.6)', opacity: 0 },
      ], { duration: 760, easing: 'cubic-bezier(.2,.7,.2,1)' });
      a.onfinish = () => f.remove();
    };

    if (!reduce) {
      parts.forEach(({ el, r, d }) => {
        el.style.pointerEvents = 'none';
        const delay = (d / dmax) * 240 + rand() * 60;
        const dx = cx - (r.x + r.w / 2), dy = cy - (r.y + r.h / 2);
        const spin = (rand() * 2 - 1) * 200;
        const a = el.animate([
          { transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1, offset: 0 },
          { transform: `translate(${(dx * 0.45).toFixed(1)}px, ${(dy * 0.45 - 34).toFixed(1)}px) scale(.72) rotate(${(spin * 0.4).toFixed(0)}deg)`, opacity: 1, offset: 0.5 },
          { transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(.05) rotate(${spin.toFixed(0)}deg)`, opacity: 0, offset: 1 },
        ], { duration: 720, delay, easing: 'cubic-bezier(.5,.02,.3,1)', fill: 'forwards' });
        flyAnims.push(a);
      });
    }

    orbExcite(1);
    setSay('Opening the neural core…', 'think');
    blip(760, .08, .035);
    setTimeout(() => blip(1180, .1, .035), 180);
    setTimeout(() => blip(1560, .12, .035), 380);
    stringDefs.forEach((s) => { if (!s.off) { s.burstT = 0.001; s.burstOn = true; } });
    spark(cx, cy, reduce ? 0 : 30, 1.15);

    /* 2. the chat bar slides down into the chat sidebar's input slot */
    const slotR = toStageRect(coreEl.slot);
    const askR = toStageRect(askEl);
    const adx = slotR.x + slotR.w / 2 - (askR.x + askR.w / 2);
    const ady = slotR.y - askR.y;
    const asx = slotR.w / askR.w;
    const askAnim = reduce ? null : askEl.animate([
      { transform: 'translateX(-50%) translate(0,0) scaleX(1)' },
      { offset: 0.35, transform: `translateX(-50%) translate(${(adx * 0.2).toFixed(1)}px, ${(ady * 0.5).toFixed(1)}px) scaleX(${(1 + (asx - 1) * 0.35).toFixed(3)})` },
      { transform: `translateX(-50%) translate(${adx.toFixed(1)}px, ${ady.toFixed(1)}px) scaleX(${asx.toFixed(3)})` },
    ], { duration: 900, delay: 140, easing: 'cubic-bezier(.62,0,.18,1)', fill: 'forwards' });

    /* 3. the core page fades in, and the orb flies to the right side */
    await coreSleep(reduce ? 60 : 780);
    stageEl.classList.add('core-fly');
    coreView.classList.remove('pre');
    coreView.classList.add('on');
    flash();
    setTimeout(() => spark(cx, cy, reduce ? 0 : 26, 1.5), 60);
    auraEl.style.opacity = '0';

    /* the orb flies into the middle of the core stage and stays alive there */
    const sideR = toStageRect(coreEl.orbSlot);
    const tx = sideR.x + sideR.w / 2, ty = sideR.y + sideR.h / 2;
    const odx = tx - cx, ody = ty - cy;
    const oscale = Math.min(sideR.w, sideR.h) / oc.w;
    let orbAnim = null;
    if (!reduce) {
      orbAnim = orbEl.animate([
        { transform: 'translate(-50%,-50%) translate(0,0) scale(1)', opacity: 1 },
        { offset: 0.5, transform: `translate(-50%,-50%) translate(${(odx * 0.5).toFixed(1)}px, ${(ody * 0.5 - 24).toFixed(1)}px) scale(${(1 + (oscale - 1) * 0.35).toFixed(3)})`, opacity: 1 },
        { transform: `translate(-50%,-50%) translate(${odx.toFixed(1)}px, ${ody.toFixed(1)}px) scale(${oscale.toFixed(3)})`, opacity: 1 },
      ], { duration: 760, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'forwards' });
    }

    /* 4. land: start the WebGL core, drop the chat bar into its slot, park the orb in the core */
    await coreSleep(reduce ? 120 : 760);
    flash();
    coreEl.canvas.classList.add('live');
    if (window.CoreFX && window.CoreFX.ready) window.CoreFX.setActive(true);
    if (askAnim) await askAnim.finished.catch(() => {});
    coreEl.slot.appendChild(askEl);
    if (askAnim) askAnim.cancel();
    coreEl.orbSlot.appendChild(orbEl);
    if (orbAnim) orbAnim.cancel();
    await coreSleep(reduce ? 40 : 360);

    flyAnims.forEach((a) => a.cancel());
    parts.forEach(({ el }) => { el.style.pointerEvents = ''; });
    stageEl.classList.remove('core-fly');
    input.disabled = false;
    askEl.style.pointerEvents = '';
    coreOpen = true;
    launching = false;
    layoutStrings();

    const msg = String(firstMsg || '').trim();
    input.value = '';
    coreVoiceHint();
    coreStatus('Core online');
    coreSetState('responding');
    if (msg) coreAsk(msg);
    input.focus({ preventScroll: true });
    setTimeout(() => { if (coreOpen && !coreBusy) coreSetState('idle'); }, 1300);
  }

  function closeCore() {
    if (!coreOpen) return;
    if (coreVoice.on) coreSetVoice(false, true);
    else { coreVoiceAbort(); coreVoiceShutUp(); }
    coreOpen = false;
    coreBusy = false;
    launching = false;
    const askEl = $('#ask');
    const modesEl = $('.modes');
    if (modesEl) $('#stage').insertBefore(askEl, modesEl);
    /* bring the orb home from the middle of the core */
    const orbEl = $('#orb'), sayEl = $('.orb-say');
    if (orbEl && sayEl) $('#stage').insertBefore(orbEl, sayEl);
    else if (orbEl) $('#stage').appendChild(orbEl);
    const input = $('#askInput');
    input.disabled = false;
    input.value = '';
    coreEl.canvas.classList.remove('live');
    coreView.classList.remove('on');
    coreSetState('idle');
    if (window.CoreFX && window.CoreFX.ready) window.CoreFX.setActive(false);
    const auraEl = $('#orb-aura');
    if (auraEl) auraEl.style.opacity = '';
    restoreSay();
    blip(620, .08, .03);
    orbExcite(0.4);
    layoutStrings();
    setTimeout(() => {
      if (!coreOpen) coreView.hidden = true;
    }, 480);
  }

  /* ------------------------------------------------------------------ */
  /* Clock                                                               */
  /* ------------------------------------------------------------------ */
  const clockDateEl = $('#clockDate');
  function tickClock() {
    const d = new Date();
    let h = d.getHours();
    const m = d.getMinutes();
    let suffix = '';
    if (!state.clock24) {
      suffix = h >= 12 ? ' PM' : ' AM';
      h = h % 12 || 12;
    }
    $('#clockTime').textContent = `${h}:${String(m).padStart(2, '0')}${suffix}`;
    if (coreEl.clock) {
      coreEl.clock.textContent = $('#clockTime').textContent;
      coreEl.date.textContent = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).toUpperCase().replace(',', ' ·');
    }
    const ds = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).toUpperCase();
    const i = ds.lastIndexOf(', ');
    const html = i > 0 ? `${ds.slice(0, i + 1)}<br>${ds.slice(i + 2)}` : ds;
    if (clockDateEl.innerHTML !== html) clockDateEl.innerHTML = html;
  }

  /* ------------------------------------------------------------------ */
  /* Global events                                                       */
  /* ------------------------------------------------------------------ */
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    if (t.id === 'scrim') { closePane(); return; }
    if (!t.closest('#menu') && !t.closest('[data-action="commander"]')) closeMenu();
    if (paneKey && paneKey.startsWith('pop:') && !t.closest('#pane') && !t.closest('[data-str]')) closePane();

    const botEl = t.closest('[data-bot]');
    if (botEl) { setCommander(botEl.dataset.bot); return; }

    const navEl = t.closest('[data-nav]');
    if (navEl) { navClick(navEl.dataset.nav); return; }

    const modeEl = t.closest('[data-mode]');
    if (modeEl) { setMode(modeEl.dataset.mode); return; }

    const actionEl = t.closest('[data-action]');
    if (!actionEl || actionEl.disabled) return;
    const fn = ACTIONS[actionEl.dataset.action];
    if (fn) fn(actionEl, e);
  });

  document.addEventListener('submit', (e) => {
    const form = e.target instanceof Element ? e.target.closest('form[data-form]') : null;
    if (!form) return;
    e.preventDefault();
    const input = form.querySelector('input');
    const v = input ? input.value.trim() : '';
    if (form.dataset.form === 'add-todo') {
      if (!v) { if (input) input.focus(); return; }
      state.todos.push({ text: v, done: false });
      rerenderPane();
      blip(1000, .06, .03);
      toast('Task added.');
      const ni = $('#todoInput');
      if (ni) ni.focus();
    } else if (form.dataset.form === 'save-name') {
      if (!v) { if (input) input.focus(); return; }
      state.name = v.slice(0, 40);
      updateProfileName();
      rerenderPane();
      blip(1040, .07, .035);
      toast('Profile name updated.');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (launching) return;
    if (coreOpen) { closeCore(); return; }
    if (menuOpen) { closeMenu(); return; }
    if (paneKey) { closePane(); return; }
  });

  coreEl.histList.addEventListener('click', (e) => {
    const t = e.target instanceof Element ? e.target.closest('[data-session]') : null;
    if (t) coreLoadSession(t.dataset.session);
  });

  $('#ask').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('#askInput').value.trim();
    if (coreOpen) { coreSendFromBar(v); return; }
    if (launching) return;
    if (!v) { $('#askInput').focus(); return; }
    launchCore(v);
  });

  /* ------------------------------------------------------------------ */
  /* Init + render loop                                                  */
  /* ------------------------------------------------------------------ */
  buildNav();
  window.addEventListener('resize', fitStage);
  window.addEventListener('orientationchange', fitStage);
  fitStage();
  buildStrings();
  tickClock();
  setInterval(tickClock, 1000);
  updateProfileName();

  let lastT = performance.now(), orbT = 0, wobT = 0;
  function frame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
    lastT = now;
    orbT += dt;
    wobT += dt * (0.45 + 0.55 * orb.speed);
    if (!bgCalm) sceneT += dt;
    orb.energy += (orb.target - orb.energy) * Math.min(1, dt * 2.2);
    drawBg(dt, sceneT);
    drawOrb(dt, orbT);
    updateStrings(wobT, dt);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
