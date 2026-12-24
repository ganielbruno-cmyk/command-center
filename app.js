/* Nomiad · Command Center — frontend logic */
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
    max: { name: 'Max', role: 'Assistant', idle: 'I’m Max, speak to me.', type: 'Type to Max...' },
  };

  const state = {
    nav: 'home',
    paneNav: null,
    mode: 'live',
    listening: false,
    sound: true,
    light: 0,
    name: 'Michael Mihret',
    bot: 'max',
    clock24: false,
    leftOff: false,
    rightOff: false,
    todos: [],
    log: [],
  };

  const firstWord = () => (state.name.trim().split(/\s+/)[0] || 'Michael');
  const initials = () => {
    const w = state.name.trim().split(/\s+/).filter(Boolean);
    return ((w[0] || 'M')[0] + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase();
  };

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

  function stopPaneTimers() { /* no panel timers to stop */ }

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
        const focus = open.length
          ? `<ul class="plain">${open.slice(0, 3).map((t) => `<li>${esc(t.text)}</li>`).join('')}</ul>`
          : '<p class="empty" style="padding:10px 2px;text-align:left">No open tasks. Add one in the To Do List.</p>';
        return `
        <p class="p-lead">Welcome back, ${esc(firstWord())}.</p>
        <div class="stats">
          <div class="stat"><span>OPEN TASKS</span><b>${open.length}</b></div>
          <div class="stat"><span>AI CONNECTION</span><b class="sm">NONE</b></div>
        </div>
        <p class="sec-label">TODAY'S FOCUS</p>
        ${focus}
        <div class="p-actions">
          <button class="btn primary" type="button" data-nav="todo">Open to do list</button>
          <button class="btn" type="button" data-action="focus-ask">Ask ${BOTS[state.bot].name}</button>
        </div>`;
      },
    },
    business: {
      title: 'Business', sub: 'Revenue & deals', icon: 'business',
      html: () => `<p class="empty">No deals yet.<br>No sales or accounting tool is connected to this page.</p>`,
    },
    marketing: {
      title: 'Marketing', sub: 'Campaigns', icon: 'marketing',
      html: () => `<p class="empty">No campaigns yet.<br>No marketing tool is connected to this page.</p>`,
    },
    content: {
      title: 'Content Forge', sub: 'Drafts & generation', icon: 'content',
      html: () => `<p class="empty">No drafts yet.<br>Content Forge needs an AI connection. None is set up on this page.</p>`,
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
        <p class="sec-label">ASSISTANT MODE</p>
        <div class="chips">
          ${['classic', 'live', 'standby'].map((m) => `<button class="chip ${state.mode === m ? 'sel' : ''}" type="button" data-mode="${m}">${m.toUpperCase()}</button>`).join('')}
        </div>
        <p class="sec-label">SOUND</p>
        <div class="rows">
          <div class="row">
            <div><b>Interface sounds</b><span>${state.sound ? 'On · soft chimes and blips' : 'Off · silent mode'}</span></div>
            <button class="btn sm" type="button" data-action="sound">${state.sound ? 'Turn off' : 'Turn on'}</button>
          </div>
        </div>
        <div class="p-actions">
          <button class="btn" type="button" data-action="log">${ic('log')}Open log</button>
        </div>`;
      },
    },
    howto: {
      title: "How To's", sub: 'Quick guides', icon: 'howto',
      html: () => {
        const guides = [
          ['Talk to Max', 'Type in the bar under the orb and press Enter. The chat page opens with your message.'],
          ['Use voice mode', 'Click the orb in the middle of the chat page to turn voice mode on. Click it again to stop. Max listens with your microphone and reads replies aloud.'],
          ['Start a new chat', 'The left side of the chat page shows only the open conversation. Press NEW CHAT to clear it. This page keeps no chat history, and a reload clears the conversation too.'],
          ['Read the live panel', 'The cards on the right of the chat page show live data from this browser. CPU is an estimate from frame time. GPU shows ON when the 3D core is ready. Browsers cannot read temperature.'],
          ['Use the strings', 'Each button has a live string to the orb. Hover a button to light its string. Click it to send a pulse along the string.'],
          ['Change the mode', 'Use CLASSIC, LIVE, and STANDBY under the input. STANDBY dims the orb and slows it down.'],
          ['Hide the side menus', 'Use the small arrows on the left and right edges to hide or show a menu. Strings to hidden buttons fade out.'],
          ['What Max can answer', 'This page has no AI connection. Max can read the time and your open tasks.'],
        ];
        return `<p class="p-lead">Short guides for the command center.</p>` + guides.map(([t, b]) => `
          <div class="acc"><button class="acc-head" type="button" data-action="acc"><span>${t}</span>${ic('chevDown')}</button><div class="acc-body">${b}</div></div>`).join('');
      },
    },
    website: {
      title: 'Website Builder', sub: 'Sites', icon: 'website',
      html: () => `<p class="empty">No website connected yet.<br>No site builder is connected to this page.</p>`,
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
        <div class="todo-list">${total ? state.todos.map((t, i) => `
          <div class="todo ${t.done ? 'done' : ''}">
            <button class="todo-check" type="button" data-action="todo" data-i="${i}" aria-pressed="${t.done}" aria-label="Toggle task">${ic('check')}</button>
            <span class="todo-txt">${esc(t.text)}</span>
          </div>`).join('') : '<p class="empty">No tasks yet. Add your first task below.</p>'}
        </div>
        <form class="todo-new" data-form="add-todo" autocomplete="off">
          <input id="todoInput" type="text" placeholder="Add a task..." maxlength="80" aria-label="New task">
          <button class="btn primary" type="submit">Add</button>
        </form>`;
      },
    },
    calling: {
      title: 'True Calling', sub: 'Contacts', icon: 'calling',
      html: () => `<p class="empty">No contacts yet.<br>This page has no phone connection, so calls cannot be placed from here.</p>`,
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
        <p class="empty">No goals set yet.<br>Goals are not saved on this page.</p>`;
      },
    },
    profile: {
      title: 'My Profile', sub: 'Account', icon: 'profile',
      html: () => `
        <div class="prof"><span class="avatar-ini big" aria-hidden="true">${esc(initials())}</span><div><b>${esc(state.name)}</b><span>Owner · Nomiad</span></div></div>
        <p class="sec-label">DISPLAY NAME</p>
        <form class="todo-new" data-form="save-name" autocomplete="off" style="margin-top:0">
          <input id="nameInput" class="field" type="text" value="${esc(state.name)}" maxlength="40" aria-label="Display name" placeholder="Display name">
          <button class="btn primary" type="submit">Save</button>
        </form>`,
    },
    news: {
      title: 'News Center', sub: 'Your feed', icon: 'news',
      html: () => `<p class="empty">No news sources connected yet.<br>Stories will show here when a feed is added.</p>`,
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
    menuEl.innerHTML = '<div class="menu-label">ASSISTANT</div>' + Object.entries(BOTS).map(([id, b]) => `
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
    toast(`${b.name} · ${b.role}`);
  }

  /* ------------------------------------------------------------------ */
  /* Dialogs & popovers                                                  */
  /* ------------------------------------------------------------------ */
    function hasWebGL() {
    try {
      const c = document.createElement('canvas');
      return !!(c.getContext('webgl2') || c.getContext('webgl'));
    } catch (_) { return false; }
  }
  const DIALOGS = {
    status: {
      side: 'pop', title: 'System Status', sub: 'This browser', icon: 'check', width: 300,
      html: () => {
        const ok = (v) => (v ? 'READY' : 'NOT AVAILABLE');
        return `
        <div class="conn-row"><span>WebGL core</span><b>${ok(hasWebGL())}</b></div>
        <div class="conn-row"><span>Microphone input</span><b>${ok(!!VoiceSR)}</b></div>
        <div class="conn-row"><span>Speech output</span><b>${ok(!!(window.speechSynthesis && window.SpeechSynthesisUtterance))}</b></div>
        <div class="conn-row"><span>AI connection</span><b>NONE</b></div>`;
      },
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

  function updateProfileName() {
    const el = $('#profileName');
    if (el) el.textContent = firstWord();
    const ini = $('#profileIni');
    if (ini) ini.textContent = initials();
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
    },
    commander: (el) => { openCommanderMenu(el); blip(700, .05, .03); },
    status: (el) => openDialog('status', el),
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
    todo: (el) => {
      const i = Number(el.dataset.i);
      const t = state.todos[i];
      if (!t) return;
      t.done = !t.done;
      rerenderPane();
      blip(t.done ? 1040 : 620, .05, .03);
    },
  };

  /* ------------------------------------------------------------------ */
  /* Ask bar + reply engine                                              */
  /* ------------------------------------------------------------------ */
  /* Max has no AI connection. These answers only use real data on this page. */
  function replyFor(text) {
    const t = text.toLowerCase();
    const bot = BOTS[state.bot].name;
    const noAi = 'There is no AI connection on this page, so I can’t answer that.';
    if (/\btime\b|\bdate\b|what day/.test(t)) return `It’s ${$('#clockTime').textContent} on ${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}.`;
    if (/\b(todo|to-do|task|tasks)s?\b/.test(t)) {
      const open = state.todos.filter((x) => !x.done);
      return open.length ? `You have ${open.length} open task${open.length > 1 ? 's' : ''}. First: ${open[0].text}.` : 'Your to do list is empty. Add a task in the To Do List.';
    }
    if (/\b(chat|chats|history|conversation|conversations)s?\b/.test(t)) {
      return 'This page keeps no chat history. Only the open conversation on the left is here. Press NEW CHAT or reload the page to clear it.';
    }
    if (/who are you|your name|what can you do|\bhelp\b/.test(t)) return `I’m ${bot}, your assistant. I can tell you the time and your open tasks. ${noAi}`;
    if (/hello|\bhi\b|\bhey\b|\byo\b|good morning|good evening/.test(t)) return `Hello ${firstWord()}. ${bot} is ready. What do you need?`;
    if (/thank/.test(t)) return `Always a pleasure, ${firstWord()}.`;
    if (/joke/.test(t)) return 'Why did the computer go to the cold room? It had too many frozen apps.';
    return `${noAi} You can ask about the time or your tasks.`;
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
  /* AI core view: launch from the ask bar, open chat, particle core     */
  /* ------------------------------------------------------------------ */
  const coreView = $('#coreView');
  const coreEl = {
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
    clock: $('#coreClock'),
    date: $('#coreDate'),
  };
  let coreOpen = false, coreArmed = false, coreBusy = false, launching = false;
  const coreSleep = (ms) => new Promise((r) => setTimeout(r, ms));

  /* --- open conversation: kept in memory only, no chat history --- */
  let chatMsgs = [];

  /* Remove the old saved-chat history from this browser, if any. */
  try { localStorage.removeItem('cm-chat-v1'); } catch (err) { /* storage off */ }

  function chatTitleOf(text) {
    const t = String(text || '').replace(/\s+/g, ' ').trim();
    return t.length > 42 ? t.slice(0, 41) + '…' : (t || 'New chat');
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

  function coreAppend(who, text, at, keep = true) {
    if (keep) {
      const firstUser = who === 'user' && !chatMsgs.some((m) => m.who === 'user');
      chatMsgs.push({ who, text, at: at || Date.now() });
      if (chatMsgs.length > 200) chatMsgs.splice(0, chatMsgs.length - 200);
      if (firstUser) coreEl.chatTitle.textContent = chatTitleOf(text);
    }
    const d = document.createElement('div');
    d.className = 'msg ' + who;
    const time = new Date(at || Date.now()).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    d.innerHTML = `<div class="msg-top"><span>${who === 'user' ? 'YOU' : esc(BOTS[state.bot].name.toUpperCase())}</span><time>${time}</time></div><div class="msg-body"></div>`;
    d.querySelector('.msg-body').textContent = text;
    coreEl.list.appendChild(d);
    coreScroll();
  }

  function coreRenderHistory() {
    coreEl.list.innerHTML = '';
    if (!chatMsgs.length) {
      chatMsgs.push({ who: 'bot', text: 'Neural link online. The particle core is listening.', at: Date.now() });
    }
    const first = chatMsgs.find((m) => m.who === 'user');
    coreEl.chatTitle.textContent = first ? chatTitleOf(first.text) : 'ONGOING CONVERSATION';
    chatMsgs.forEach((m) => coreAppend(m.who, m.text, m.at, false));
    coreScroll();
  }

  function coreNewChat() {
    if (coreBusy) { toast('Wait for the reply first.'); return; }
    chatMsgs = [];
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
        toast(err === 'audio-capture' ? 'No microphone found. Voice mode still plays replies aloud.' : 'Microphone is blocked. Allow it in the browser to let Max listen.');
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
    coreAppend('user', msg, Date.now());
    state.log.push({ who: 'user', text: msg, at: Date.now() });
    coreStatus('Thinking…', 'think');
    coreSetState('thinking');
    orbExcite(0.6);
    blip(880, .07, .035);
    const delay = 780 + Math.random() * 520;
    setTimeout(() => {
      const reply = replyFor(msg);
      state.log.push({ who: 'bot', text: reply, at: Date.now() });
      coreAppend('bot', reply, Date.now());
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
    const sel = '.nav-btn, .meta-pill, .bot-title, .hud-clock, .edge-toggle, .modes .chip, .bottom-left button, .bottom-left .signal, .brand';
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
    telNetPaint();
    telPaint();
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
  /* Live system panel: real values from this browser                    */
  /* ------------------------------------------------------------------ */
  const telEl = {
    cpu: $('#gCpu'), mem: $('#gMem'), gpu: $('#gGpu'),
    netMs: $('#telNetMs'), chart: $('#netChart'), plot: $('#netPlot'),
    uptime: $('#telUptime'), fps: $('#telFps'), threads: $('#telThreads'),
    net: $('#telNet'), platform: $('#telPlatform'), engine: $('#telEngine'),
  };
  const GAUGE_C = 2 * Math.PI * 38;
  const GAUGE_ARC = GAUGE_C * 0.75;
  const NET_SAMPLES = 44;
  const telNet = [];                 /* recent round-trip times in ms; null = failed */
  let telFrames = 0, telWorkSum = 0, telFpsAt = performance.now(), telFps = 0, telLoad = 0;

  function gaugeSet(el, pct, text) {
    if (!el) return;
    const fill = el.querySelector('.g-fill');
    const val = el.querySelector('.g-val');
    const v = Math.max(0, Math.min(100, Number(pct) || 0));
    if (fill) {
      fill.style.strokeDasharray = GAUGE_ARC.toFixed(2) + ' ' + GAUGE_C.toFixed(2);
      fill.style.strokeDashoffset = (GAUGE_ARC * (1 - v / 100)).toFixed(2);
    }
    if (val && text != null) val.textContent = text;
  }

  function osName() {
    const ua = navigator.userAgent || '';
    const p = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
    if (/android/i.test(ua)) return 'Android';
    if (/iphone|ipad|ipod/i.test(ua)) return 'iOS';
    if (/win/i.test(p)) return 'Windows';
    if (/mac/i.test(p)) return 'macOS';
    if (/linux/i.test(p) || /linux/i.test(ua)) return 'Linux';
    return p || 'Unknown';
  }

  function engineName() {
    const ua = navigator.userAgent || '';
    let m;
    if ((m = ua.match(/Edg\/(\d+)/))) return 'Blink · Edge ' + m[1];
    if ((m = ua.match(/OPR\/(\d+)/))) return 'Blink · Opera ' + m[1];
    if ((m = ua.match(/Chrome\/(\d+)/))) return 'Blink · Chrome ' + m[1];
    if ((m = ua.match(/Firefox\/(\d+)/))) return 'Gecko · Firefox ' + m[1];
    if ((m = ua.match(/Version\/(\d+)[\d.]* .*Safari/))) return 'WebKit · Safari ' + m[1];
    return 'Unknown';
  }

  function telHeap() {
    const m = window.performance && window.performance.memory;
    return m && m.usedJSHeapSize ? m.usedJSHeapSize : null;
  }

  function telUptime() {
    const s = Math.floor(performance.now() / 1000);
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
    return [h, m, r].map((n) => String(n).padStart(2, '0')).join(':');
  }

  function telPaint() {
    /* CPU: share of a 16.7 ms (60 fps) frame that this page spends drawing */
    gaugeSet(telEl.cpu, telLoad, Math.round(telLoad) + '%');
    /* MEMORY: JavaScript heap in use; the ring is scaled to 256 MB */
    const heap = telHeap();
    if (heap == null) {
      gaugeSet(telEl.mem, 0, 'N/A');
      if (telEl.mem) telEl.mem.classList.add('off');
    } else {
      const mb = heap / 1048576;
      gaugeSet(telEl.mem, mb / 256 * 100, mb >= 1000 ? (mb / 1024).toFixed(1) + ' GB' : Math.round(mb) + ' MB');
      if (telEl.mem) telEl.mem.classList.remove('off');
    }
    if (telEl.uptime) telEl.uptime.textContent = telUptime();
    if (telEl.fps) telEl.fps.textContent = telFps ? Math.round(telFps) + ' FPS' : '-- FPS';
    const last = telNet.length ? telNet[telNet.length - 1] : null;
    if (telEl.netMs) telEl.netMs.textContent = !navigator.onLine ? 'OFFLINE' : (last != null ? last + ' ms' : '-- ms');
    if (telEl.net) telEl.net.textContent = !navigator.onLine ? 'Offline' : (last != null ? 'Online · ' + last + ' ms' : 'Online');
  }

  /* one frame from the main loop: count frames and the time spent drawing */
  function telFrame(now, work) {
    telFrames++;
    telWorkSum += work;
    const span = now - telFpsAt;
    if (span < 500) return;
    telFps = telFrames * 1000 / span;
    const load = Math.max(0, Math.min(100, (telWorkSum / telFrames) / 16.67 * 100));
    telLoad = telLoad ? telLoad + (load - telLoad) * 0.5 : load;
    telFrames = 0;
    telWorkSum = 0;
    telFpsAt = now;
    telPaint();
  }

  /* round-trip time to this site: one small file every 3 seconds */
  async function telPing() {
    if (document.visibilityState === 'hidden') return;
    const t0 = performance.now();
    let ms = null;
    try {
      const res = await fetch('assets/img/logo.svg?ping=' + Date.now(), { cache: 'no-store' });
      if (!res.ok) throw new Error('bad status');
      await res.arrayBuffer();
      ms = Math.max(1, Math.round(performance.now() - t0));
    } catch (err) { ms = null; }
    telNet.push(ms);
    if (telNet.length > NET_SAMPLES) telNet.shift();
    telNetPaint();
    telPaint();
  }

  function telNetPaint() {
    const cv = telEl.chart;
    const box = telEl.plot && telEl.plot.getBoundingClientRect();
    if (!cv || !box || box.width < 2 || box.height < 2) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = box.width, h = box.height;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
    }
    const g = cv.getContext('2d');
    if (!g) return;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    /* grid */
    g.lineWidth = 1;
    g.strokeStyle = 'rgba(160, 170, 230, .12)';
    g.setLineDash([3, 5]);
    for (let i = 1; i <= 3; i++) {
      const y = Math.round(h * i / 4) + 0.5;
      g.beginPath(); g.moveTo(6, y); g.lineTo(w - 6, y); g.stroke();
    }
    g.setLineDash([]);
    if (!telNet.length) return;
    /* scale: 0 at the bottom, at least 60 ms and a little above the peak */
    const vals = telNet.map((v) => (v == null ? 0 : v));
    const peak = Math.max(60, ...vals) * 1.18;
    const x0 = 9, x1 = w - 12, y0 = 10, y1 = h - 9;
    const step = telNet.length > 1 ? (x1 - x0) / (telNet.length - 1) : 0;
    const px = (i) => x0 + step * i;
    const py = (v) => y1 - (Math.min(v, peak) / peak) * (y1 - y0);
    /* area under the line */
    const area = g.createLinearGradient(0, y0, 0, y1);
    area.addColorStop(0, 'rgba(140, 130, 255, .38)');
    area.addColorStop(1, 'rgba(110, 160, 255, 0)');
    g.beginPath();
    g.moveTo(px(0), y1);
    g.lineTo(px(0), py(vals[0]));
    for (let i = 1; i < vals.length; i++) {
      const cx = (px(i - 1) + px(i)) / 2;
      g.bezierCurveTo(cx, py(vals[i - 1]), cx, py(vals[i]), px(i), py(vals[i]));
    }
    g.lineTo(px(vals.length - 1), y1);
    g.closePath();
    g.fillStyle = area;
    g.fill();
    /* glowing line */
    const line = g.createLinearGradient(x0, 0, x1, 0);
    line.addColorStop(0, '#8f7dff');
    line.addColorStop(0.55, '#9fb4ff');
    line.addColorStop(1, '#9ad8ff');
    g.beginPath();
    g.moveTo(px(0), py(vals[0]));
    for (let i = 1; i < vals.length; i++) {
      const cx = (px(i - 1) + px(i)) / 2;
      g.bezierCurveTo(cx, py(vals[i - 1]), cx, py(vals[i]), px(i), py(vals[i]));
    }
    g.strokeStyle = line;
    g.lineWidth = 2;
    g.lineJoin = 'round';
    g.lineCap = 'round';
    g.shadowColor = 'rgba(140, 170, 255, .9)';
    g.shadowBlur = 10;
    g.stroke();
    g.shadowBlur = 0;
    /* live dot on the newest sample */
    const lastI = vals.length - 1;
    g.beginPath(); g.arc(px(lastI), py(vals[lastI]), 3.4, 0, Math.PI * 2);
    g.fillStyle = '#eaf3ff';
    g.shadowColor = 'rgba(150, 190, 255, 1)';
    g.shadowBlur = 12;
    g.fill();
    g.shadowBlur = 0;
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

  /* live system panel: fixed values once, then live values from the page */
  const telGpuOn = hasWebGL();
  if (telEl.gpu) {
    gaugeSet(telEl.gpu, telGpuOn ? 100 : 0, telGpuOn ? 'ON' : 'N/A');
    telEl.gpu.classList.toggle('off', !telGpuOn);
  }
  if (telEl.threads) telEl.threads.textContent = navigator.hardwareConcurrency ? navigator.hardwareConcurrency + ' threads' : 'N/A';
  if (telEl.platform) telEl.platform.textContent = osName();
  if (telEl.engine) telEl.engine.textContent = engineName();
  telPaint();
  telPing();
  setInterval(telPing, 3000);
  window.addEventListener('online', telPaint);
  window.addEventListener('offline', telPaint);
  window.addEventListener('resize', telNetPaint);

  let lastT = performance.now(), orbT = 0, wobT = 0;
  function frame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
    lastT = now;
    orbT += dt;
    wobT += dt * (0.45 + 0.55 * orb.speed);
    if (!bgCalm) sceneT += dt;
    orb.energy += (orb.target - orb.energy) * Math.min(1, dt * 2.2);
    const work0 = performance.now();
    drawBg(dt, sceneT);
    drawOrb(dt, orbT);
    updateStrings(wobT, dt);
    telFrame(now, performance.now() - work0);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
