// 60fps 阻尼鼠标朝向跟随 + 双向顺滑划开铝箔撕包交互组件
import { burstParticles } from './fx.js';

export function mountPackTear(containerEl, opts = {}) {
  const {
    pack = { zh: '卡包', cards: 5 },
    icon = '🧪',
    accentColor = '#38bdf8',
    peekColor = '#fde68a',
    onCrinkle = () => {},
    onComplete = () => {},
  } = opts;

  containerEl.innerHTML = `
    <div class="booster-stage" id="boosterStage">
      <div class="booster-shadow" id="boosterShadow"></div>
      <div class="booster-3d" id="booster3d" style="--pc:${accentColor};--peek:${peekColor};--tear:0;--mx:50%;--my:38%">
        <div class="booster-card-peek" aria-hidden="true"></div>
        <div class="booster-glow-slit" aria-hidden="true"></div>
        <div class="booster-body">
          <div class="booster-foil-sheen" aria-hidden="true"></div>
          <div class="booster-icon">${icon}</div>
          <div class="booster-title">${pack.zh}</div>
          <div class="booster-count">${pack.cards} 张演化卡牌</div>
          <div class="pack-crimp bot"></div>
        </div>
        <div class="booster-cap" id="boosterCap" title="按住横向划开封口，或轻点自动撕开">
          <div class="pack-crimp top"></div>
          <div class="booster-foil-sheen" aria-hidden="true"></div>
          <div class="booster-guide-hint">
            <span class="guide-arrow">✂</span>
            <span>按住卡包封口横向划开</span>
            <span class="guide-sheen" aria-hidden="true"></span>
          </div>
        </div>
        <div class="tear-seam-line" id="tearSeamLine" aria-hidden="true"></div>
      </div>
      <div class="booster-tip">移动鼠标转动卡包光影 · 划开封口或轻点直接撕开 · 按 <span class="mono">Space</span> 快捷撕开</div>
    </div>
  `;

  const booster = containerEl.querySelector('#booster3d');
  const shadow = containerEl.querySelector('#boosterShadow');
  const cap = containerEl.querySelector('#boosterCap');
  const seamLine = containerEl.querySelector('#tearSeamLine');

  // 鼠标跟随阻尼状态
  let targetNx = 0;
  let targetNy = 0;
  let curNx = 0;
  let curNy = 0;
  let pointerMovedAt = 0;

  // 撕裂物理状态
  let tearTarget = 0;
  let tearCur = 0;
  let tearDir = 1; // 1 = 左→右，-1 = 右→左
  let lastSparkStep = 0;
  let dragging = false;
  let dragStartX = 0;
  let dragMoved = false;
  let tearing = false;
  let completed = false;
  let destroyed = false;
  let rafId = null;

  const emitSlitSparks = (progress, count = 6, speed = 3.6) => {
    const r = booster.getBoundingClientRect();
    const xRatio = tearDir > 0 ? progress : (1 - progress);
    const x = r.left + r.width * Math.max(0.05, Math.min(0.95, xRatio));
    const y = r.top + 56;
    burstParticles(x, y, {
      color: [peekColor, accentColor, '#fde68a', '#ffffff'],
      count,
      speed,
      angle: tearDir > 0 ? -0.45 : -Math.PI + 0.45,
      spread: 1.5,
      gravity: 0.14,
      size: 3.6,
      decay: 0.028,
    });
  };

  const finalizeTear = () => {
    if (completed || destroyed) return;
    completed = true;
    const r = booster.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + 56;
    burstParticles(cx, cy, {
      color: [peekColor, accentColor, '#ffffff', '#fde68a'],
      count: 58,
      speed: 7.2,
      spread: Math.PI * 2,
      gravity: 0.08,
      size: 5,
      decay: 0.017,
    });
    booster.classList.add('cap-fly');
    setTimeout(() => {
      if (!destroyed) onComplete();
    }, 300);
  };

  const triggerAutoTear = () => {
    if (tearing || destroyed) return;
    tearing = true;
    dragging = false;
    tearDir = 1;
    tearTarget = 1;
    booster.classList.add('auto-tearing');
  };

  const onWindowPointerMove = e => {
    const r = booster.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const spanX = Math.max(220, window.innerWidth * 0.42);
    const spanY = Math.max(220, window.innerHeight * 0.42);
    targetNx = Math.max(-1, Math.min(1, (e.clientX - cx) / spanX));
    targetNy = Math.max(-1, Math.min(1, (e.clientY - cy) / spanY));
    pointerMovedAt = performance.now();
  };

  const onBoosterPointerDown = e => {
    if (tearing || completed) return;
    dragging = true;
    dragMoved = false;
    dragStartX = e.clientX;
    try {
      booster.setPointerCapture?.(e.pointerId);
    } catch {
      // ignore synthetic or inactive pointer events
    }
    booster.classList.add('dragging');
  };

  const onBoosterPointerMove = e => {
    if (!dragging || tearing || completed) return;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 8) dragMoved = true;
    if (dragMoved) {
      tearDir = dx >= 0 ? 1 : -1;
      const r = booster.getBoundingClientRect();
      const dragSpan = Math.max(150, r.width * 0.78);
      tearTarget = Math.max(0, Math.min(1, Math.abs(dx) / dragSpan));
      if (tearTarget >= 0.65) {
        dragging = false;
        booster.classList.remove('dragging');
        tearing = true;
        tearTarget = 1;
      }
    }
  };

  const onBoosterPointerUp = () => {
    if (!dragging) return;
    dragging = false;
    booster.classList.remove('dragging');
    if (tearing || completed) return;
    if (!dragMoved) {
      triggerAutoTear();
    } else if (tearCur >= 0.65 || tearTarget >= 0.65) {
      tearing = true;
      tearTarget = 1;
    } else {
      // 未达阈值：弹性回弹
      tearTarget = 0;
      lastSparkStep = 0;
    }
  };

  window.addEventListener('pointermove', onWindowPointerMove, { passive: true });
  booster.addEventListener('pointerdown', onBoosterPointerDown);
  booster.addEventListener('pointermove', onBoosterPointerMove);
  booster.addEventListener('pointerup', onBoosterPointerUp);
  booster.addEventListener('pointercancel', onBoosterPointerUp);

  const loop = now => {
    if (destroyed) return;

    // 无鼠标移动时加入轻微呼吸悬浮
    let goalX = targetNx;
    let goalY = targetNy;
    if (now - pointerMovedAt > 2600 && !dragging) {
      goalX = Math.sin(now * 0.0012) * 0.16;
      goalY = Math.cos(now * 0.0009) * 0.12;
    }

    // 阻尼插值鼠标朝向
    curNx += (goalX - curNx) * 0.14;
    curNy += (goalY - curNy) * 0.14;

    const rotY = curNx * 24;
    const rotX = -curNy * 18;
    const tx = curNx * 10;
    const ty = curNy * 8 + (tearing ? 10 * tearCur : 0);
    const scale = completed ? 0.96 : (dragging ? 1.03 : 1.0);

    booster.style.transform = `perspective(1000px) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${scale})`;
    booster.style.setProperty('--mx', `${(50 + curNx * 42).toFixed(1)}%`);
    booster.style.setProperty('--my', `${(50 + curNy * 42).toFixed(1)}%`);
    if (shadow) {
      shadow.style.transform = `translate3d(${(-curNx * 18).toFixed(1)}px, 0, 0) scale(${(1 - Math.abs(curNx) * 0.1).toFixed(3)})`;
    }

    // 撕裂物理推进
    const prevTear = tearCur;
    const ease = tearing ? 0.24 : 0.28;
    tearCur += (tearTarget - tearCur) * ease;
    if (Math.abs(tearTarget - tearCur) < 0.002) tearCur = tearTarget;

    booster.style.setProperty('--tear', tearCur.toFixed(3));
    booster.style.setProperty('--dir', String(tearDir));

    // 封帽卷曲掀起与裂口 clip-path
    if (!completed) {
      const capShiftX = tearDir * tearCur * 56;
      const capShiftY = -tearCur * 34;
      const capRotZ = tearDir * tearCur * 20;
      const capRotX = tearCur * 28;
      cap.style.transform = `translate3d(${capShiftX.toFixed(2)}px, ${capShiftY.toFixed(2)}px, 12px) rotateZ(${capRotZ.toFixed(2)}deg) rotateX(${capRotX.toFixed(2)}deg)`;
      const clipPct = Math.min(100, tearCur * 88);
      if (tearDir > 0) {
        cap.style.clipPath = `polygon(${clipPct.toFixed(1)}% 0%, 100% 0%, 100% 100%, ${Math.max(0, clipPct - 8).toFixed(1)}% 100%)`;
        seamLine.style.left = '0';
        seamLine.style.right = 'auto';
      } else {
        cap.style.clipPath = `polygon(0% 0%, ${(100 - clipPct).toFixed(1)}% 0%, ${Math.min(100, 100 - clipPct + 8).toFixed(1)}% 100%, 0% 100%)`;
        seamLine.style.left = 'auto';
        seamLine.style.right = '0';
      }
      seamLine.style.width = `${(tearCur * 100).toFixed(1)}%`;
    }

    // 撕裂音效与细碎火花
    if (tearCur > prevTear + 0.004 && tearCur > 0.04) {
      onCrinkle(tearCur);
      const step = Math.floor(tearCur / 0.07);
      if (step > lastSparkStep) {
        lastSparkStep = step;
        emitSlitSparks(tearCur, tearing ? 8 : 5, tearing ? 4.4 : 3.2);
      }
    }

    if (tearing && !completed && tearCur >= 0.94) {
      finalizeTear();
    }

    rafId = requestAnimationFrame(loop);
  };

  rafId = requestAnimationFrame(loop);

  return {
    triggerAutoTear,
    destroy() {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onWindowPointerMove);
      booster.removeEventListener('pointerdown', onBoosterPointerDown);
      booster.removeEventListener('pointermove', onBoosterPointerMove);
      booster.removeEventListener('pointerup', onBoosterPointerUp);
      booster.removeEventListener('pointercancel', onBoosterPointerUp);
    },
  };
}
