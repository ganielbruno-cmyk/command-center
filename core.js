/* Jervus particle core — GPU particle system built with Three.js / WebGL.
   Thousands of tiny metallic particles orbit many invisible axes, morph,
   ripple, break away and rejoin. It reacts to the mouse and to the
   assistant state (idle / thinking / responding).

   This file is an ES module. It loads its own copy of Three.js from
   assets/vendor, so the page also works offline. */
import * as THREE from './assets/vendor/three.module.min.js';

const VERT = /* glsl */`
uniform float uTime;
uniform float uDpr;
uniform float uThink;
uniform float uRespond;
uniform vec2 uMouse;
uniform float uSize;

attribute vec3 aAxis;
attribute vec4 aSeed;
attribute float aSpeed;
attribute float aPhase;
attribute float aRad;

varying float vAlpha;
varying float vLight;
varying float vHot;
varying float vPurple;

vec3 rotAxis(vec3 v, vec3 k, float a) {
  float c = cos(a), s = sin(a);
  return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c);
}

void main() {
  float t = uTime;
  float r0 = aRad;
  vec3 p = position * r0;

  /* primary orbit: every particle travels along its own tilted stream */
  p = rotAxis(p, aAxis, aPhase + t * aSpeed);
  /* slow shared precession tilts the whole structure in space */
  p = rotAxis(p, normalize(vec3(0.25, 1.0, 0.18)), t * 0.19 + 0.35 * sin(t * 0.11));

  float ph = aSeed.x * 6.2831;

  /* some particles break away, circle wide and rejoin */
  float edge = smoothstep(0.95, 1.0, aSeed.z);
  float detach = edge * (0.26 + 0.34 * sin(t * (0.15 + aSeed.w * 0.09) + ph));

  /* whole cloud breathes and morphs with slow traveling ripples */
  float breath = 1.0 + 0.04 * sin(t * 0.5 + ph) + 0.028 * sin(t * 0.86 + aSeed.y * 6.2831);
  breath += 0.05 * sin(dot(position, vec3(1.7, 2.3, 1.1)) + t * 0.62);
  p *= breath * (1.0 + detach);

  /* fluid-like turbulence, stronger while the AI thinks */
  float tf = 1.0 + uThink * 1.7;
  vec3 q = p * 2.7;
  vec3 turb = vec3(
    sin(q.y + t * 1.27 * tf + ph),
    sin(q.z + t * 1.09 * tf + ph * 1.7),
    sin(q.x + t * 0.91 * tf + ph * 2.3)
  );
  p += turb * (0.018 + 0.045 * uThink) * (0.5 + 0.8 * aSeed.w);

  /* gentle waves sweep the structure while the AI responds */
  p *= 1.0 + uRespond * 0.085 * sin(p.y * 5.2 - t * 4.4 + aSeed.y * 3.0);

  /* mouse: soft tilt of the whole cloud plus a local bulge toward the pointer */
  p = rotAxis(p, vec3(0.0, 1.0, 0.0), uMouse.x * 0.34);
  p = rotAxis(p, vec3(1.0, 0.0, 0.0), -uMouse.y * 0.24);
  vec3 np = normalize(p + vec3(0.00001));
  vec3 mdir = normalize(vec3(uMouse.x * 0.95, uMouse.y * 0.95, 1.0));
  float facing = max(dot(np, mdir), 0.0);
  p += np * facing * facing * (0.05 + 0.05 * sin(t * 1.9 + ph));

  vec4 mv = modelViewMatrix * vec4(p * 1.02, 1.0);
  gl_Position = projectionMatrix * mv;
  float dist = max(0.2, -mv.z);
  gl_PointSize = clamp(uSize * (0.55 + aSeed.w * 1.15) * uDpr * (4.25 / dist), 1.2 * uDpr, 8.0 * uDpr);

  /* metallic lighting: diffuse + specular from a fixed light */
  vec3 n = np;
  vec3 L = normalize(vec3(-0.42, 0.62, 0.72));
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  vLight = max(dot(n, L), 0.0);
  vHot = pow(max(dot(n, H), 0.0), 20.0);
  float band = sin(ph * 2.0 + t * 0.8 + r0 * 4.0) * 0.5 + 0.5;
  vPurple = smoothstep(0.74, 1.0, band) * (0.35 + 0.65 * vHot) + uThink * 0.24 + uRespond * 0.3;
  vAlpha = clamp((1.12 - smoothstep(0.3, 1.15, r0) * 0.5) * (4.25 / dist), 0.2, 1.0);
}
`;

const FRAG = /* glsl */`
uniform vec3 uGraphite;
uniform vec3 uSilver;
uniform vec3 uPurple;
uniform float uGain;

varying float vAlpha;
varying float vLight;
varying float vHot;
varying float vPurple;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  float body = smoothstep(0.5, 0.24, r);
  vec3 base = mix(uGraphite, uSilver, clamp(vLight * 1.15, 0.0, 1.0));
  vec3 col = base * (0.36 + 0.6 * body);
  float hi = smoothstep(0.3, 0.0, length(c - vec2(-0.13, -0.15)));
  col += vec3(0.86, 0.9, 1.0) * hi * (0.35 + 0.95 * vHot);
  col += uPurple * clamp(vPurple, 0.0, 1.3) * (0.2 + 0.42 * body);
  gl_FragColor = vec4(col * uGain, vAlpha * body);
}
`;

let renderer = null, scene = null, camera = null, points = null, uniforms = null;
let raf = 0, lastT = 0, time = 0, think = 0, thinkT = 0, respond = 0;
let ptr = { x: 0, y: 0, tx: 0, ty: 0 };
let ro = null;
let canvasEl = null;
let totalCount = 0, drawCount = 0, slowT = 0, slowFrames = 0, quality = 0;

const CoreFX = {
  ready: false,
  failed: false,
  active: false,
  state: 'idle',
  init,
  setActive,
  setState,
  resize,
};

function randUnit() {
  const u = Math.random() * 2 - 1;
  const th = Math.random() * Math.PI * 2;
  const s = Math.sqrt(Math.max(0, 1 - u * u));
  return [s * Math.cos(th), u, s * Math.sin(th)];
}

function cross3(a, b) {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}

function norm3(a) {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
}

function buildGeometry(count) {
  const pos = new Float32Array(count * 3);
  const axis = new Float32Array(count * 3);
  const seed = new Float32Array(count * 4);
  const speed = new Float32Array(count);
  const phase = new Float32Array(count);
  const rad = new Float32Array(count);

  /* Swirl streams: each stream is a thin tilted band that circles its own
     axis in its own direction, at its own radius, speed and thickness.
     Many streams crossing at different depths give the nanobot-swarm look. */
  const bands = [];
  let bandW = 0;
  for (let b = 0; b < 28; b++) {
    const a = randUnit();
    const u = norm3(cross3(a, randUnit()));
    const v = cross3(a, u);
    const w = 0.2 + Math.pow(Math.random(), 2.2) * 2.4;   /* some streams are much denser */
    bandW += w;
    bands.push({
      a, u, v, w, cum: bandW,
      sp: (0.15 + Math.random() * 0.55) * (Math.random() < 0.45 ? -1 : 1),
      thick: 0.005 + Math.pow(Math.random(), 2.6) * 0.04,
      rBase: 0.5 + Math.pow(Math.random(), 0.85) * 0.54,
      rSpan: 0.02 + Math.random() * 0.07,
      arm: Math.random() < 0.3 ? 2 + Math.floor(Math.random() * 3) : 1,
    });
  }
  const pickBand = () => {
    const x = Math.random() * bandW;
    for (let b = 0; b < bands.length; b++) if (x <= bands[b].cum) return bands[b];
    return bands[bands.length - 1];
  };

  for (let i = 0; i < count; i++) {
    /* orbit axis, direction and phase */
    const kind = Math.random();
    let r, dir, ax, sp, ph;

    if (kind < 0.04) {
      /* tiny hot core */
      r = 0.05 + Math.random() * 0.28;
      dir = randUnit();
      ax = randUnit();
      sp = (0.25 + Math.random() * 0.5) * (Math.random() < 0.5 ? 1 : -1);
      ph = Math.random() * Math.PI * 2;
    } else if (kind < 0.11) {
      /* loose halo strays */
      r = 0.42 + Math.random() * 0.62;
      dir = randUnit();
      ax = randUnit();
      sp = (0.12 + Math.random() * 0.5) * (Math.random() < 0.5 ? 1 : -1);
      ph = Math.random() * Math.PI * 2;
    } else {
      /* stream particle: lies on a thin band, orbits along it */
      const bd = pickBand();
      r = bd.rBase + (Math.random() - 0.5) * bd.rSpan;
      ph = Math.random() * Math.PI * 2;
      const arm = bd.arm;
      const ring = Math.floor(Math.random() * arm) / arm * Math.PI * 2;
      const phi = ph + ring;
      const g = (Math.random() + Math.random() + Math.random() - 1.5) * 0.9;
      const off = g * bd.thick * r;
      dir = norm3([
        (bd.u[0] * Math.cos(phi) + bd.v[0] * Math.sin(phi)) * r + bd.a[0] * off,
        (bd.u[1] * Math.cos(phi) + bd.v[1] * Math.sin(phi)) * r + bd.a[1] * off,
        (bd.u[2] * Math.cos(phi) + bd.v[2] * Math.sin(phi)) * r + bd.a[2] * off,
      ]);
      ax = bd.a;
      sp = bd.sp * (0.93 + Math.random() * 0.14);
    }

    pos[i * 3] = dir[0];
    pos[i * 3 + 1] = dir[1];
    pos[i * 3 + 2] = dir[2];
    axis[i * 3] = ax[0];
    axis[i * 3 + 1] = ax[1];
    axis[i * 3 + 2] = ax[2];
    rad[i] = r;
    speed[i] = sp;
    phase[i] = ph;

    seed[i * 4] = Math.random();
    seed[i * 4 + 1] = Math.random();
    seed[i * 4 + 2] = Math.random();
    seed[i * 4 + 3] = Math.random();
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aAxis', new THREE.BufferAttribute(axis, 3));
  g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4));
  g.setAttribute('aSpeed', new THREE.BufferAttribute(speed, 1));
  g.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));
  g.setAttribute('aRad', new THREE.BufferAttribute(rad, 1));
  return g;
}

function init(canvas) {
  if (CoreFX.ready || CoreFX.failed) return;
  try {
    canvasEl = canvas;
    const small = Math.min(window.innerWidth, window.innerHeight) < 720 ||
      (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
    const COUNT = small ? 34000 : 82000;

    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
    renderer.setClearColor(0x000000, 0);
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.6);
    renderer.setPixelRatio(dpr);

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
    camera.position.set(0, 0, 4.25);

    uniforms = {
      uTime: { value: 0 },
      uDpr: { value: dpr },
      uThink: { value: 0 },
      uRespond: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uSize: { value: small ? 2.8 : 2.35 },
      uGraphite: { value: new THREE.Color(0.11, 0.12, 0.15) },
      uSilver: { value: new THREE.Color(0.72, 0.75, 0.82) },
      uPurple: { value: new THREE.Color(0.42, 0.24, 0.95) },
      uGain: { value: 0.68 },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
    });

    totalCount = COUNT;
    drawCount = COUNT;
    points = new THREE.Points(buildGeometry(COUNT), material);
    points.frustumCulled = false;
    scene.add(points);

    resize();
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => resize());
      ro.observe(canvas);
    }
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', (e) => {
      ptr.tx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      ptr.ty = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    }, { passive: true });

    CoreFX.ready = true;
  } catch (err) {
    CoreFX.failed = true;
    if (window.console) console.warn('Particle core failed to start:', err);
  }
}

function resize() {
  if (!renderer || !canvasEl) return;
  const w = canvasEl.clientWidth, h = canvasEl.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  if (camera) {
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
}

function loop(now) {
  if (!CoreFX.active) { raf = 0; return; }
  raf = requestAnimationFrame(loop);
  const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
  lastT = now;

  /* adaptive quality: if the device runs slow, draw fewer particles */
  slowT += dt; slowFrames++;
  if (slowT > 1.6) {
    const fps = slowFrames / slowT;
    slowT = 0; slowFrames = 0;
    if (fps < 30) {
      if (quality === 0) { quality = 1; drawCount = Math.floor(totalCount * 0.6); points.geometry.setDrawRange(0, drawCount); }
      else if (quality === 1) { quality = 2; drawCount = Math.floor(totalCount * 0.42); points.geometry.setDrawRange(0, drawCount); renderer.setPixelRatio(Math.min(renderer.getPixelRatio(), 1)); resize(); }
    }
  }

  think += (thinkT - think) * Math.min(1, dt * 2.4);
  respond *= Math.exp(-dt * 1.15);
  const speed = 1 + think * 1.5 + respond * 0.22;
  time += dt * speed;
  const k = Math.min(1, dt * 3.2);
  ptr.x += (ptr.tx - ptr.x) * k;
  ptr.y += (ptr.ty - ptr.y) * k;
  uniforms.uTime.value = time;
  uniforms.uThink.value = think;
  uniforms.uRespond.value = respond;
  uniforms.uMouse.value.set(ptr.x, ptr.y);
  /* slow camera sway adds depth */
  camera.position.x = Math.sin(time * 0.11) * 0.16 - ptr.x * 0.12;
  camera.position.y = Math.cos(time * 0.09) * 0.1 - ptr.y * 0.08;
  camera.lookAt(0, 0, 0);
  renderer.render(scene, camera);
}

function setActive(on) {
  CoreFX.active = !!on;
  if (CoreFX.active) {
    lastT = performance.now();
    if (!raf && CoreFX.ready) raf = requestAnimationFrame(loop);
  } else if (raf) {
    cancelAnimationFrame(raf);
    raf = 0;
  }
}

function setState(s) {
  CoreFX.state = s;
  if (s === 'thinking') {
    thinkT = 1;
  } else if (s === 'responding') {
    thinkT = 0;
    respond = Math.max(respond, 1.1);
  } else {
    thinkT = 0;
  }
}

window.CoreFX = CoreFX;
