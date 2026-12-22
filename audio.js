// 轻量级 Web Audio 合成音效，无外部音频依赖
class SoundFX {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this._lastCrinkle = 0;
  }

  _ensure() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  }

  tone(freq, dur = 0.14, type = 'sine', gain = 0.12, delay = 0) {
    const ctx = this._ensure();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  click() {
    this.tone(520, 0.05, 'triangle', 0.07);
  }

  // 短促高频带通噪声模拟铝箔封口撕裂摩擦声（55ms 节流）
  crinkle(progress = 0.5) {
    const now = performance.now();
    if (now - this._lastCrinkle < 55) return;
    this._lastCrinkle = now;
    const ctx = this._ensure();
    if (!ctx) return;
    const len = Math.floor(ctx.sampleRate * 0.045);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.3);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    const clamped = Math.max(0, Math.min(1, progress));
    filter.frequency.setValueAtTime(2400 + clamped * 3200, ctx.currentTime);
    filter.Q.value = 2.6;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.08 + clamped * 0.05, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);
    src.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    src.start();
  }

  tear() {
    const ctx = this._ensure();
    if (!ctx) return;
    // 白噪声滤波模拟铝箔撕裂声
    const len = Math.floor(ctx.sampleRate * 0.28);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 0.7);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2200, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(4800, ctx.currentTime + 0.25);
    filter.Q.value = 1.4;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.18, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
    src.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    src.start();
    // 伴随上升能量音
    this.tone(330, 0.22, 'sine', 0.09, 0.06);
    this.tone(660, 0.26, 'triangle', 0.09, 0.14);
  }

  flip(stage = 1, variant = 'normal') {
    const base = 340 + stage * 52;
    this.tone(base, 0.11, 'triangle', 0.09);
    if (stage >= 4 || variant !== 'normal') {
      this.tone(base * 1.25, 0.18, 'sine', 0.11, 0.07);
      this.tone(base * 1.5, 0.28, 'sine', 0.12, 0.14);
    }
    if (stage >= 5 || variant === 'mutant' || variant === 'primal') {
      this.tone(base * 2, 0.36, 'triangle', 0.11, 0.21);
    }
    if (variant === 'primal' || stage >= 6) {
      [587.3, 784.0, 987.8, 1174.7, 1568.0].forEach((freq, i) => {
        this.tone(freq, 0.28, i === 4 ? 'triangle' : 'sine', 0.085, 0.09 + i * 0.055);
      });
    }
  }

  evolve(stage = 2) {
    const notes = [261.6, 329.6, 392.0, 523.3, 659.3];
    const mult = 1 + Math.min(stage, 10) * 0.04;
    notes.forEach((n, i) => {
      this.tone(n * mult, 0.26, i === notes.length - 1 ? 'triangle' : 'sine', 0.11, i * 0.065);
    });
  }

  // 清脆上升大三和弦：里程碑达成/领取
  milestone() {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      this.tone(freq, i === 3 ? 0.42 : 0.22, 'triangle', 0.105, i * 0.07);
    });
  }

  // 晶体提纯双音
  recycle() {
    this.tone(880, 0.12, 'sine', 0.085, 0);
    this.tone(1318.5, 0.2, 'triangle', 0.08, 0.065);
  }

  // 稀有卡升空烟花炸裂声（空气爆响 + 晶铃散落）
  firework(intensity = 1) {
    const ctx = this._ensure();
    if (!ctx) return;
    const len = Math.floor(ctx.sampleRate * 0.26);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900 + intensity * 400, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.25);
    const g = ctx.createGain();
    g.gain.setValueAtTime(Math.min(0.24, 0.14 * intensity), ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.26);
    src.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    src.start();
    // 高频璀璨碎星铃音
    const notes = [1046.5, 1318.5, 1568, 2093];
    notes.forEach((f, idx) => {
      this.tone(f * (0.98 + Math.random() * 0.05), 0.22, 'sine', 0.045, 0.03 + idx * 0.035);
    });
  }
}

export const sfx = new SoundFX();
