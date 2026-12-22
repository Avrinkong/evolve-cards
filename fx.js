// 轻量级 Canvas 粒子、多波升空烟花、冲击波光环、全息彩带雨、3D 卡面倾角与浮动数字反馈模块
// 纯文字模式（data-text-mode="1"）下所有视觉特效立即短路，零 CPU/Canvas 开销

let canvas = null;
let ctx = null;
let rafId = null;
const particles = [];
const shockwaves = [];
const rockets = [];
const confetti = [];
const timers = new Set();

const MAX_PARTICLES = 420;
const MAX_ROCKETS = 12;
const MAX_CONFETTI = 120;

export function clearAllFx() {
  for (const id of timers) clearTimeout(id);
  timers.clear();
  particles.length = 0;
  shockwaves.length = 0;
  rockets.length = 0;
  confetti.length = 0;
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
  if (ctx && canvas) {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

function pushParticle(p) {
  if (particles.length >= MAX_PARTICLES) particles.shift();
  particles.push(p);
}

function isTextMode() {
  return typeof document !== 'undefined' && document.documentElement?.dataset?.textMode === '1';
}

function ensureCanvas() {
  if (canvas && ctx) return true;
  canvas = document.getElementById('fxCanvas');
  if (!canvas) return false;
  ctx = canvas.getContext('2d');
  if (!ctx) return false;
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.max(1, Math.floor(w * dpr));
    canvas.height = Math.max(1, Math.floor(h * dpr));
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);
  return true;
}

function ensureLoop() {
  if (!rafId) rafId = requestAnimationFrame(tickAll);
}

function scheduleFx(fn, ms) {
  const id = setTimeout(() => {
    timers.delete(id);
    if (!isTextMode()) fn();
  }, ms);
  timers.add(id);
}

function spawnFireworkBurst(x, y, palette, size = 1, onBurst = null) {
  if (onBurst) onBurst();

  // 双环菊花星芒炸裂
  const outerCount = Math.round(32 * size);
  const innerCount = Math.round(14 * size);
  for (let i = 0; i < outerCount; i++) {
    const a = (Math.PI * 2 * i) / outerCount + (Math.random() - 0.5) * 0.14;
    const sp = (4.6 + Math.random() * 2.2) * size;
    pushParticle({
      x, y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      gravity: 0.085,
      size: 3.4 + Math.random() * 1.8,
      color: palette[i % palette.length],
      life: 1,
      decay: 0.013 + Math.random() * 0.008,
      glow: 14,
      shape: 'spark',
      twinkle: Math.random() < 0.45,
      trail: [],
    });
  }
  for (let i = 0; i < innerCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = (1.8 + Math.random() * 2.4) * size;
    pushParticle({
      x, y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      gravity: 0.06,
      size: 2.8 + Math.random() * 1.2,
      color: '#ffffff',
      life: 1,
      decay: 0.018 + Math.random() * 0.01,
      glow: 16,
      shape: 'diamond',
      twinkle: true,
      trail: [],
    });
  }
  shockwaves.push({
    x, y,
    r: 10,
    maxR: 120 * size,
    color: palette[0] || '#fde68a',
    life: 1,
    width: 3.2,
  });
}

function tickAll() {
  if (!ctx || !canvas) {
    rafId = null;
    return;
  }
  const w = window.innerWidth;
  const h = window.innerHeight;
  ctx.clearRect(0, 0, w, h);

  // 1. 冲击波光环
  for (let i = shockwaves.length - 1; i >= 0; i--) {
    const sw = shockwaves[i];
    sw.life -= 0.032;
    if (sw.life <= 0) { shockwaves.splice(i, 1); continue; }
    sw.r += (sw.maxR - sw.r) * 0.16;
    ctx.save();
    ctx.globalAlpha = Math.max(0, sw.life * 0.78);
    ctx.strokeStyle = sw.color;
    ctx.lineWidth = sw.width * sw.life;
    ctx.shadowColor = sw.color;
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // 2. 升空烟花弹
  for (let i = rockets.length - 1; i >= 0; i--) {
    const rk = rockets[i];
    rk.x += rk.vx;
    rk.y += rk.vy;
    rk.life++;
    // 升空尾迹火花
    if (rk.life % 2 === 0) {
      particles.push({
        x: rk.x + (Math.random() - 0.5) * 3,
        y: rk.y + 4,
        vx: (Math.random() - 0.5) * 0.6,
        vy: 1.2 + Math.random() * 0.8,
        gravity: 0.04,
        size: 2.3,
        color: '#fde68a',
        life: 0.75,
        decay: 0.045,
        glow: 8,
        shape: 'circle',
      });
    }
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = rk.colors[0];
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(rk.x, rk.y, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (rk.y <= rk.targetY || rk.life >= rk.maxLife) {
      spawnFireworkBurst(rk.x, rk.y, rk.colors, rk.size, rk.onBurst);
      rockets.splice(i, 1);
    }
  }

  // 3. 星芒与烟花粒子
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= p.decay;
    if (p.life <= 0) { particles.splice(i, 1); continue; }
    if (p.trail) {
      p.trail.push({ x: p.x, y: p.y });
      if (p.trail.length > 5) p.trail.shift();
    }
    p.vy += p.gravity;
    p.vx *= 0.975;
    p.vy *= 0.975;
    p.x += p.vx;
    p.y += p.vy;

    const flicker = p.twinkle ? (0.55 + Math.random() * 0.5) : 1;
    const alpha = Math.max(0, Math.min(1, p.life * flicker));

    if (p.trail && p.trail.length >= 2) {
      ctx.save();
      ctx.strokeStyle = p.color;
      ctx.lineWidth = Math.max(1, p.size * 0.45 * p.life);
      ctx.globalAlpha = alpha * 0.45;
      ctx.beginPath();
      ctx.moveTo(p.trail[0].x, p.trail[0].y);
      for (let t = 1; t < p.trail.length; t++) ctx.lineTo(p.trail[t].x, p.trail[t].y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.shadowColor = p.color;
    ctx.shadowBlur = p.glow;
    ctx.beginPath();
    if (p.shape === 'diamond') {
      const r = p.size * (0.45 + 0.55 * p.life);
      ctx.moveTo(p.x, p.y - r);
      ctx.lineTo(p.x + r * 0.75, p.y);
      ctx.lineTo(p.x, p.y + r);
      ctx.lineTo(p.x - r * 0.75, p.y);
      ctx.closePath();
    } else {
      ctx.arc(p.x, p.y, p.size * (0.35 + 0.65 * p.life), 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.restore();
  }

  // 4. 旋转飘落彩带雨
  for (let i = confetti.length - 1; i >= 0; i--) {
    const cf = confetti[i];
    cf.life -= cf.decay;
    if (cf.life <= 0 || cf.y > h + 30) { confetti.splice(i, 1); continue; }
    cf.vx += Math.sin(cf.phase + cf.y * 0.03) * 0.06;
    cf.vx *= 0.98;
    cf.x += cf.vx;
    cf.y += cf.vy;
    cf.rot += cf.rotSpd;

    ctx.save();
    ctx.translate(cf.x, cf.y);
    ctx.rotate(cf.rot);
    ctx.globalAlpha = Math.max(0, Math.min(1, cf.life));
    ctx.fillStyle = cf.color;
    ctx.fillRect(-cf.w / 2, -cf.h / 2, cf.w, cf.h * Math.abs(Math.cos(cf.rot * 1.4)));
    ctx.restore();
  }

  if (particles.length > 0 || shockwaves.length > 0 || rockets.length > 0 || confetti.length > 0) {
    rafId = requestAnimationFrame(tickAll);
  } else {
    ctx.clearRect(0, 0, w, h);
    rafId = null;
  }
}

export function burstParticles(x, y, opts = {}) {
  if (isTextMode()) return;
  if (!ensureCanvas()) return;
  const {
    color = ['#38bdf8', '#fbbf24', '#ffffff'],
    count = 28,
    speed = 4.8,
    spread = Math.PI * 2,
    angle = -Math.PI / 2,
    gravity = 0.11,
    size = 4.2,
    decay = 0.018,
    glow = 10,
  } = opts;
  const palette = Array.isArray(color) ? color : [color];

  for (let i = 0; i < count; i++) {
    const a = spread >= Math.PI * 2
      ? Math.random() * Math.PI * 2
      : angle + (Math.random() - 0.5) * spread;
    const sp = speed * (0.35 + Math.random() * 0.9);
    if (particles.length >= MAX_PARTICLES) particles.shift();
    particles.push({
      x, y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      gravity,
      size: size * (0.65 + Math.random() * 0.75),
      color: palette[Math.floor(Math.random() * palette.length)],
      life: 1,
      decay: decay * (0.72 + Math.random() * 0.65),
      glow,
      shape: Math.random() > 0.45 ? 'diamond' : 'circle',
    });
  }
  ensureLoop();
}

export function burstElement(el, opts = {}) {
  if (isTextMode()) return;
  if (!el || typeof el.getBoundingClientRect !== 'function') return;
  const r = el.getBoundingClientRect();
  burstParticles(r.left + r.width / 2, r.top + r.height / 2, opts);
}

export function launchFirework(targetX, targetY, colors, { startX = null, size = 1, onBurst = null } = {}) {
  if (isTextMode()) return;
  if (!ensureCanvas()) return;
  const palette = Array.isArray(colors) && colors.length ? colors : ['#fbbf24', '#38bdf8', '#f472b6', '#ffffff'];
  const sx = startX ?? (targetX + (Math.random() - 0.5) * 90);
  const sy = window.innerHeight + 10;
  const frames = Math.max(18, Math.min(34, Math.round((sy - targetY) / 18)));
  if (rockets.length >= MAX_ROCKETS) rockets.shift();
  rockets.push({
    x: sx,
    y: sy,
    vx: (targetX - sx) / frames,
    vy: (targetY - sy) / frames,
    targetY,
    life: 0,
    maxLife: frames + 4,
    colors: palette,
    size,
    onBurst,
  });
  ensureLoop();
}

function spawnConfettiRain(count, palette) {
  const w = window.innerWidth;
  for (let i = 0; i < count; i++) {
    if (confetti.length >= MAX_CONFETTI) confetti.shift();
    confetti.push({
      x: Math.random() * w,
      y: -15 - Math.random() * 140,
      vx: (Math.random() - 0.5) * 2.2,
      vy: 2.2 + Math.random() * 2.8,
      w: 6 + Math.random() * 5,
      h: 9 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      rotSpd: (Math.random() - 0.5) * 0.22,
      phase: Math.random() * Math.PI * 2,
      color: palette[i % palette.length],
      life: 1,
      decay: 0.0045 + Math.random() * 0.003,
    });
  }
  ensureLoop();
}

export function celebrateRarePull(elOrPoint, { stage = 1, variant = 'normal', color = '#38bdf8', onBurst = null } = {}) {
  if (isTextMode()) return;
  if (!ensureCanvas()) return;

  const isPrimal = variant === 'primal';
  const isMutant = variant === 'mutant';
  const isShiny = variant === 'shiny';
  const isEpic = stage >= 5 || isMutant || isPrimal;
  const isRare = stage >= 4 || isShiny;

  let cx = window.innerWidth / 2;
  let cy = window.innerHeight * 0.44;
  if (elOrPoint?.getBoundingClientRect) {
    const r = elOrPoint.getBoundingClientRect();
    cx = r.left + r.width / 2;
    cy = r.top + r.height / 2;
  } else if (elOrPoint && Number.isFinite(elOrPoint.x)) {
    cx = elOrPoint.x;
    cy = elOrPoint.y;
  }

  const palette = isPrimal
    ? ['#fbbf24', '#f43f5e', '#38bdf8', '#34d399', '#c084fc', '#ffffff']
    : isMutant
      ? ['#c084fc', '#34d399', '#f472b6', '#ffffff']
      : isShiny
        ? ['#38bdf8', '#818cf8', '#e0f2fe', '#ffffff']
        : [color, '#fde68a', '#ffffff'];

  // 基础冲击波 + 星芒
  shockwaves.push({
    x: cx, y: cy, r: 16,
    maxR: isEpic ? 220 : isRare ? 160 : 100,
    color: palette[0],
    life: 1,
    width: isEpic ? 4.5 : 3,
  });
  burstParticles(cx, cy, {
    color: palette,
    count: isEpic ? 62 : isRare ? 46 : 30,
    speed: isEpic ? 7.2 : 5.4,
    size: isEpic ? 5.2 : 4.2,
    gravity: 0.08,
  });

  if (isRare && !isEpic) {
    // SSR / 闪光：双光环 + 2 发升空烟花 + 少量彩带
    scheduleFx(() => {
      shockwaves.push({ x: cx, y: cy, r: 14, maxR: 190, color: '#fde68a', life: 0.9, width: 2.8 });
    }, 180);
    const w = window.innerWidth;
    launchFirework(w * 0.28, window.innerHeight * 0.28, palette, { size: 0.95, onBurst });
    scheduleFx(() => launchFirework(w * 0.72, window.innerHeight * 0.24, palette, { size: 0.95, onBurst }), 240);
    spawnConfettiRain(26, palette);
  } else if (isEpic) {
    // UR / LR / 变异 / 原初：多波烟花齐射 + 强力光环 + 全息彩带雨
    scheduleFx(() => {
      shockwaves.push({ x: cx, y: cy, r: 16, maxR: 280, color: '#fde68a', life: 1, width: 4 });
    }, 140);
    scheduleFx(() => {
      shockwaves.push({ x: cx, y: cy, r: 16, maxR: 340, color: palette[1] || '#ffffff', life: 0.95, width: 3.2 });
    }, 320);

    const w = window.innerWidth;
    const h = window.innerHeight;
    const shots = isPrimal ? 6 : 4;
    for (let i = 0; i < shots; i++) {
      scheduleFx(() => {
        const tx = w * (0.14 + (0.72 / Math.max(1, shots - 1)) * i + (Math.random() - 0.5) * 0.08);
        const ty = h * (0.16 + Math.random() * 0.24);
        launchFirework(tx, ty, palette, { size: isPrimal ? 1.25 : 1.08, onBurst });
      }, i * 190);
    }
    spawnConfettiRain(isPrimal ? 72 : 52, palette);
  }
}

let tiltBound = false;
let activeTiltCard = null;

function resetTilt(card) {
  if (!card) return;
  card.style.removeProperty('--rx');
  card.style.removeProperty('--ry');
  card.style.removeProperty('--mx');
  card.style.removeProperty('--my');
  card.classList.remove('tilting');
}

export function attachCardTilt(root = document) {
  if (tiltBound) return;
  tiltBound = true;

  root.addEventListener('pointermove', e => {
    if (isTextMode()) {
      if (activeTiltCard) {
        resetTilt(activeTiltCard);
        activeTiltCard = null;
      }
      return;
    }
    const card = e.target && e.target.closest ? e.target.closest('.tcg-card.tiltable') : null;
    if (activeTiltCard && activeTiltCard !== card) {
      resetTilt(activeTiltCard);
      activeTiltCard = null;
    }
    if (!card) return;
    activeTiltCard = card;
    const rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const rx = (0.5 - py) * 22;
    const ry = (px - 0.5) * 26;
    card.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    card.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    card.classList.add('tilting');
  }, { passive: true });

  root.addEventListener('pointerleave', () => {
    if (activeTiltCard) {
      resetTilt(activeTiltCard);
      activeTiltCard = null;
    }
  });

  root.addEventListener('pointerout', e => {
    if (!activeTiltCard) return;
    if (!e.relatedTarget || !activeTiltCard.contains(e.relatedTarget)) {
      resetTilt(activeTiltCard);
      activeTiltCard = null;
    }
  }, { passive: true });
}

export function spawnFloatText(x, y, text, color = '#fbbf24') {
  if (isTextMode()) return;
  const el = document.createElement('div');
  el.className = 'float-text';
  el.textContent = text;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.style.color = color;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 760);
}
