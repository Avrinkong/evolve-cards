import { GameEngine, fmtNum, fmtDuration, VARIANT_ORDER } from './engine.js';
import { sfx } from './audio.js';
import { burstParticles, burstElement, attachCardTilt, spawnFloatText, celebrateRarePull, clearAllFx } from './fx.js';
import { AccountManager, AVATAR_CHOICES } from './account.js';
import { mountPackTear } from './pack-tear.js';
import { TRAIT_ROLES, evaluateExpeditionTeam } from './gameplay.js';
import {
  MAX_SQUAD_SIZE,
  MUTAGEN_DEFS,
  MUTAGEN_LIST,
  RELIC_LIST,
  EXTINCTION_BOSSES,
  BOSS_BY_ID,
  ROGUE_BUFF_BY_ID,
  computeCardCombatStats,
  getSquadSynergies,
} from './trials.js';
import {
  ACHIEVEMENT_BY_ID,
  getScoreGrade,
} from './daily.js';
import {
  normalizeInviteCode,
  buildShareLink,
  buildShareCopyText,
} from './referral.js';

const PACK_META = {
  soup:       { icon: '🧪', color: '#9aa3ad', desc: '生命诞生前的原始化学汤，每 4 小时可免费领取 1 包' },
  prokaryote: { icon: '🦠', color: '#4caf50', desc: '单细胞原核时代爆发，更容易开出 R / SR 物种' },
  eukaryote:  { icon: '🔬', color: '#2196f3', desc: '真核生命与细胞器革命，末张保底至少 R 级' },
  multicell:  { icon: '🪸', color: '#9c27b0', desc: '多细胞协同演化，末张保底至少 SR 级，偶现 LR 神话' },
  cambrian:   { icon: '🦐', color: '#ff9800', desc: '寒武纪生命大爆发，末张至少 SSR，30 包必出 LR！' },
};

const THEME_KEY = 'evolve_cards_theme_v1';
const TEXT_MODE_KEY = 'evolve_cards_text_mode_v1';
const isTextMode = () => document.documentElement.dataset.textMode === '1';

const AFF_COLORS = {
  verdant: '#34d399',
  spark:   '#facc15',
  tide:    '#38bdf8',
  ember:   '#fb7185',
  stone:   '#c084fc',
  astral:  '#a5b4fc',
};

const VARIANT_BURST_COLORS = {
  shiny:  ['#38bdf8', '#818cf8', '#e0f2fe', '#ffffff'],
  mutant: ['#c084fc', '#34d399', '#f472b6', '#ffffff'],
  primal: ['#fbbf24', '#f43f5e', '#38bdf8', '#34d399', '#ffffff'],
};

const ui = {
  tab: 'packs',
  showAllRes: false,
  soupFreeReady: false,
  evolveStage: 'all',
  evolveOnlyReady: false,
  codexStage: 'all',
  codexAff: 'all',
  codexOwn: 'all',
  codexSort: 'stage',
  codexSearch: '',
  roadmapFocusStage: null,
  stageSession: null, // { type: 'pack'|'x10'|'evolve', ... }
  accountMode: 'login', // 'login'|'register'|'sync'
  selectedAvatar: '🧪',
  trialsSub: 'boss', // 'boss'|'tower'|'daily'|'badges'
  dailySquad: [],
  dailySquadDate: '',
  pendingRefCode: '',
};
let battleReplayTimer = null;

let cardsData = null;
let accountMgr = null;
let engine = null;
let tearHandle = null;

function destroyTear() {
  if (tearHandle) {
    tearHandle.destroy();
    tearHandle = null;
  }
}

function escapeHtml(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function artUrl(id) {
  return `art-webp/${id}.webp`;
}

function imgTag(card, { eager = false, alt = '' } = {}) {
  if (isTextMode()) return '';
  const safeAlt = escapeHtml(alt || card.zh);
  return `<img src="${artUrl(card.id)}" alt="${safeAlt}" ${eager ? '' : 'loading="lazy"'} onerror="this.onerror=null;this.src='art/${card.id}.png'">`;
}

function formatRewardText(reward) {
  return Object.entries(reward)
    .map(([k, v]) => `+${fmtNum(v)} ${engine.resById[k]?.zh || k}`)
    .join(' · ');
}

function getCardSourceHint(card) {
  const packs = engine.data.packs.filter(p => p.odds[card.rarity]).map(p => p.zh.replace('卡包', ''));
  if (packs.length) {
    return packs.length > 2 ? `${packs[0]}/${packs[1]}等包` : `${packs.join('/')}包`;
  }
  return `需 ${card.stage} 阶合成`;
}

function getPackPeekColor(pulls) {
  if (!pulls || !pulls.length) return '#fde68a';
  const best = [...pulls].sort((a, b) => {
    const vb = VARIANT_ORDER.indexOf(b.variant) - VARIANT_ORDER.indexOf(a.variant);
    if (vb !== 0) return vb;
    return b.card.stage - a.card.stage;
  })[0];
  if (best.variant === 'primal') return '#fbbf24';
  if (best.variant === 'mutant') return '#c084fc';
  if (best.variant === 'shiny') return '#38bdf8';
  return best.card.color || '#fde68a';
}

function toast(msg, tone = '') {
  const wrap = document.getElementById('toastWrap');
  const el = document.createElement('div');
  el.className = `toast ${tone}`;
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 2800);
}

function getPlayerMeta() {
  const user = accountMgr?.getCurrentUser();
  if (user) {
    return { playerId: `acc_${user.id || user.username}`, playerName: user.nickname || user.username, avatar: user.avatar || '👤' };
  }
  return { playerId: 'guest', playerName: '游客玩家', avatar: '👤' };
}

function toastNewBadges(newBadges) {
  if (!Array.isArray(newBadges) || !newBadges.length) return;
  for (const b of newBadges) {
    toast(`🎖️ 解锁成就徽章：${b.icon}「${b.name}」（可前往「成就徽章」佩戴至顶栏）`, 'gold');
  }
}

// ---- 账号切换与顶栏同步 ----
function syncAccountButton() {
  const btn = document.getElementById('btnAccount');
  if (!btn || !accountMgr) return;
  const user = accountMgr.getCurrentUser();
  const high = engine ? engine.getHighestUnlockedStage() : 0;
  const eraName = high > 0 ? engine.tierByStage[high]?.eraZh : '未启程';
  const eqBadge = engine?.state?.equippedBadge ? ACHIEVEMENT_BY_ID[engine.state.equippedBadge] : null;
  const badgeTail = eqBadge ? ` · ${eqBadge.icon}${eqBadge.title}` : '';
  if (user) {
    btn.className = 'account-pill logged';
    btn.textContent = `${user.avatar} ${user.nickname}${badgeTail || ` · ${eraName}`}`;
  } else {
    btn.className = 'account-pill';
    btn.textContent = `👤 游客${badgeTail || ' · 登录/注册'}`;
  }
}

function reloadEngineForCurrentAccount() {
  if (engine) engine.save();
  engine = new GameEngine(cardsData, accountMgr.getActiveSaveKey());
  const urlRef = normalizeInviteCode(new URLSearchParams(location.search).get('ref'));
  if (urlRef && urlRef !== engine.state.referral.myCode && !engine.state.referral.claimedInviterCode) {
    ui.pendingRefCode = urlRef;
  }
  sfx.enabled = engine.state.sound !== false;
  const btnSound = document.getElementById('btnSound');
  if (btnSound) btnSound.textContent = sfx.enabled ? '🔊 音效' : '🔇 静音';
  syncAccountButton();
  buildResBar();
  renderCurrentTab();
  updateLiveMetrics();
}

// ---- 渲染单张标准 TCG 卡牌 HTML ----
function renderTcgCardHtml(card, opts = {}) {
  const {
    variant = null,
    locked = false,
    showQty = false,
    isNew = false,
    clickable = true,
    eager = false,
    showRate = true,
    tiltable = !locked,
  } = opts;
  const totalCopies = engine.getTotalCopies(card.id);
  const v = variant || engine.getBestOwnedVariant(card.id) || 'normal';
  const vObj = engine.variantById[v];
  const zeroCopy = !locked && totalCopies === 0;
  const cls = [
    'tcg-card',
    locked ? 'locked' : `v-${v}`,
    zeroCopy ? 'zero-copy' : '',
    clickable ? 'clickable' : '',
    tiltable ? 'tiltable' : '',
  ].filter(Boolean).join(' ');

  const liveRate = locked ? card.rate : (engine.getCardRate(card.id) || card.rate * (vObj?.mult || 1));
  if (isTextMode()) {
    const tCls = ['tcg-card', 'text-only', locked ? 'locked' : '', zeroCopy ? 'zero-copy' : '', clickable ? 'clickable' : ''].filter(Boolean).join(' ');
    return `
      <div class="${tCls}" style="--rc:${card.color}" data-card-id="${card.id}">
        <div class="text-card-top">
          <div class="text-card-name">
            <span class="badge rarity">${card.rarity}</span>
            <span>${locked ? '？？？' : escapeHtml(card.zh)}</span>
          </div>
          <div class="text-card-badges">
            ${isNew ? '<span class="badge new">NEW</span>' : ''}
            ${!locked && v !== 'normal' ? `<span class="badge v-${v}">${vObj.zh} ×${vObj.mult}</span>` : ''}
            ${showQty && !locked ? `<span class="mono muted" style="font-size:11px">×${totalCopies}</span>` : ''}
          </div>
        </div>
        <div class="text-card-bot">
          <span>${locked ? `第 ${card.stage} 阶 · ${card.eraZh}` : `${card.eraZh} · ${card.affZh.join('/')} · ${card.traitZh}`}</span>
          ${showRate ? `<span class="tcg-rate">${locked ? '—' : `+${fmtNum(liveRate)} ${card.resZh}/s`}</span>` : ''}
        </div>
      </div>
    `;
  }

  const leftBadge = `<span class="badge rarity">${card.rarity}</span>`;
  const rightBadges = [];
  if (isNew) rightBadges.push(`<span class="badge new">NEW</span>`);
  if (!locked && v !== 'normal') {
    rightBadges.push(`<span class="badge v-${v}">${vObj.zh} ×${vObj.mult}</span>`);
  }

  return `
    <div class="${cls}" style="--rc:${card.color}" data-card-id="${card.id}">
      <div class="tcg-inner">
        <div class="tcg-art-wrap">
          ${imgTag(card, { eager })}
          <div class="card-badges">
            <div>${leftBadge}</div>
            <div style="display:flex;gap:4px">${rightBadges.join('')}</div>
          </div>
          ${showQty && !locked ? `<span class="badge qty">×${totalCopies}</span>` : ''}
        </div>
        <div class="tcg-meta">
          <div class="tcg-name">${locked ? '？？？' : escapeHtml(card.zh)}</div>
          <div class="tcg-sub">
            <span>${locked ? `${card.eraZh}` : `${card.affZh.join('/')} · ${card.traitZh}`}</span>
            ${showRate ? `<span class="tcg-rate">${locked ? '—' : `+${fmtNum(liveRate)}/s`}</span>` : ''}
          </div>
        </div>
      </div>
      ${tiltable ? '<div class="tcg-glare"></div>' : ''}
    </div>
  `;
}

// ---- 顶部资源条与徽章 ----
function buildResBar() {
  const bar = document.getElementById('resBar');
  const rates = engine.getProductionRates();
  const visible = engine.resList.filter(r =>
    ui.showAllRes || r.id === 'rna' || (engine.state.res[r.id] || 0) > 0 || (rates[r.id] || 0) > 0
  );
  bar.innerHTML = visible.map(r => `
    <div class="res-chip" style="--rc:${r.color}" data-res-chip="${r.id}">
      <span class="res-dot"></span>
      <div class="res-info">
        <div class="res-top">
          <span class="res-name">${r.zh}</span>
          <span class="res-val" data-res-val="${r.id}">${fmtNum(engine.state.res[r.id] || 0)}</span>
        </div>
        <span class="res-rate ${(rates[r.id] || 0) > 0 ? '' : 'zero'}" data-res-rate="${r.id}">
          +${fmtNum((rates[r.id] || 0) * (engine.state.speed || 1))}/s
        </span>
      </div>
    </div>
  `).join('') + (visible.length < engine.resList.length || ui.showAllRes ? `
    <button class="ghost" id="btnToggleRes" style="font-size:12px;padding:5px 10px;flex-shrink:0">
      ${ui.showAllRes ? '收起未解锁' : `展开全部 ${engine.resList.length} 种资源`}
    </button>
  ` : '');

  const btn = document.getElementById('btnToggleRes');
  if (btn) {
    btn.onclick = () => {
      ui.showAllRes = !ui.showAllRes;
      buildResBar();
    };
  }
}

function updateLiveMetrics() {
  if (!engine) return;
  const rates = engine.getProductionRates();
  const speed = engine.state.speed || 1;
  const shown = document.querySelectorAll('[data-res-chip]').length;
  const shouldShow = engine.resList.filter(r =>
    ui.showAllRes || r.id === 'rna' || (engine.state.res[r.id] || 0) > 0 || (rates[r.id] || 0) > 0
  ).length;
  if (shown !== shouldShow) {
    buildResBar();
  } else {
    for (const r of engine.resList) {
      const valEl = document.querySelector(`[data-res-val="${r.id}"]`);
      const rateEl = document.querySelector(`[data-res-rate="${r.id}"]`);
      if (valEl) valEl.textContent = fmtNum(engine.state.res[r.id] || 0);
      if (rateEl) {
        const v = (rates[r.id] || 0) * speed;
        rateEl.textContent = `+${fmtNum(v)}/s`;
        rateEl.classList.toggle('zero', v <= 0);
      }
    }
  }

  const freeRem = engine.getFreePackCooldownMs('soup');
  const isFreeReady = freeRem === 0;
  document.getElementById('badgeFree').classList.toggle('hidden', !isFreeReady);

  if (isFreeReady && !ui.soupFreeReady && ui.tab === 'packs') {
    ui.soupFreeReady = true;
    renderPacksView();
    return;
  }
  ui.soupFreeReady = isFreeReady;

  const craftable = engine.getCraftableCount();
  const badgeCraft = document.getElementById('badgeCraft');
  badgeCraft.textContent = craftable;
  badgeCraft.classList.toggle('hidden', craftable === 0);

  const doneExp = engine.getCompletedExpeditionCount();
  const badgeEco = document.getElementById('badgeEco');
  if (badgeEco) {
    badgeEco.textContent = doneExp;
    badgeEco.classList.toggle('hidden', doneExp === 0);
  }

  const badgeTrials = document.getElementById('badgeTrials');
  if (badgeTrials) {
    const high = Math.max(1, engine.getHighestUnlockedStage());
    const hasCard = engine.getCollectionSummary().discovered > 0;
    const towerPending = engine.state.tower?.status === 'choose_buff';
    const readyBosses = hasCard ? EXTINCTION_BOSSES.filter(b => b.stage <= high && !engine.state.clearedBosses.includes(b.id)).length : 0;
    const cnt = towerPending ? '!' : (readyBosses > 0 ? String(readyBosses) : '');
    badgeTrials.textContent = cnt;
    badgeTrials.classList.toggle('hidden', !cnt);
  }

  // 聚合自动繁衍通知，防 100× 调速刷屏
  const bred = engine.drainBreedEvents();
  if (bred.length === 1) {
    const ev = bred[0];
    toast(`🌱 生机羁绊繁衍了「${ev.card.zh}」${ev.variant === 'shiny' ? '（✨闪光！）' : ''}`, 'good');
  } else if (bred.length > 1) {
    const shinyCnt = bred.filter(x => x.variant === 'shiny').length;
    toast(`🌱 生机羁绊繁衍了 ${bred.length} 张物种卡${shinyCnt ? `（含 ${shinyCnt} 张闪光！）` : ''}`, 'good');
  }

  // 生态派遣页实时刷新倒计时与繁衍计时（不重建 DOM）
  if (ui.tab === 'eco') {
    const breedEl = document.getElementById('ecoBreedTimer');
    if (breedEl) {
      const ev = engine.getBoardEvaluation();
      if (ev.verdantBreedInterval > 0) {
        const rem = Math.max(0, ev.verdantBreedInterval - (engine.state.breedTimer || 0));
        breedEl.textContent = `🌱 下次繁衍：${Math.ceil(rem)}s`;
      } else {
        breedEl.textContent = '';
      }
    }
    for (const exp of engine.getExpeditions()) {
      const cardEl = document.querySelector(`.exp-card[data-exp-uid="${exp.uid}"]`);
      if (!cardEl) continue;
      if (exp.status === 'running') {
        const remSec = Math.max(0, (exp.durationSec - exp.elapsedSec) / (exp.speedMult || 1));
        const pct = Math.min(100, (exp.elapsedSec / exp.durationSec) * 100);
        const bar = cardEl.querySelector('[data-exp-bar]');
        if (bar) bar.style.width = `${pct.toFixed(1)}%`;
        const txt = cardEl.querySelector('[data-exp-timer]');
        if (txt) txt.textContent = `剩余 ${fmtDuration(remSec * 1000)}（${exp.speedMult.toFixed(1)}×速）`;
      } else if (exp.status === 'completed' && !cardEl.classList.contains('done')) {
        renderEcoView();
        return;
      }
    }
  }

  const claimableMilestones = engine.getClaimableMilestoneCount();
  const badgeMilestone = document.getElementById('badgeMilestone');
  if (badgeMilestone) {
    badgeMilestone.textContent = claimableMilestones;
    badgeMilestone.classList.toggle('hidden', claimableMilestones === 0);
  }

  const summary = engine.getCollectionSummary();
  document.getElementById('badgeCodex').textContent = `${summary.discovered}/${summary.total}`;

  const sp = document.getElementById('speedPill');
  sp.classList.toggle('hidden', speed <= 1);
  sp.textContent = `⏩ ${speed}× 调速中`;

  syncAccountButton();

  const btnCat = document.getElementById('btnCatalyze');
  if (btnCat) {
    btnCat.textContent = `⚡ 催化原始汤 +${fmtNum(engine.getManualCatalyzeGain())} RNA`;
  }

  const timerEl = document.querySelector('[data-free-timer="soup"]');
  if (timerEl) {
    timerEl.textContent = isFreeReady ? '免费包已就绪！' : `免费冷却：${fmtDuration(freeRem)}`;
  }

  document.querySelectorAll('[data-buy-pack]').forEach(btn => {
    const pid = btn.dataset.buyPack;
    const times = Number(btn.dataset.times || 1);
    const isFree = btn.dataset.free === '1';
    const pack = engine.packById[pid];
    if (isFree) {
      btn.disabled = engine.getFreePackCooldownMs(pid) !== 0;
    } else {
      btn.disabled = !engine.isPackUnlocked(pid) || !engine.canAffordCost(pack.cost, times);
    }
  });

  if (ui.tab === 'evolve') {
    let craftableNow = 0;
    document.querySelectorAll('.evo-card[data-evo-id]').forEach(cardEl => {
      const id = cardEl.dataset.evoId;
      const st = engine.getRecipeStatus(id);
      if (!st) return;
      if (st.canCraft) craftableNow++;
      cardEl.classList.toggle('ready', st.canCraft);
      const progBar = cardEl.querySelector('[data-evo-prog]');
      if (progBar) progBar.style.width = `${Math.round(st.progress * 100)}%`;
      const progTxt = cardEl.querySelector('[data-evo-prog-txt]');
      if (progTxt) progTxt.textContent = `${Math.round(st.progress * 100)}%`;
      const cost = st.costs[0];
      const costWrap = cardEl.querySelector('[data-evo-cost]');
      if (costWrap) {
        costWrap.classList.toggle('ok', cost.ok);
        costWrap.classList.toggle('lack', !cost.ok);
      }
      const haveEl = cardEl.querySelector('[data-evo-have]');
      if (haveEl) haveEl.textContent = `（现有 ${fmtNum(cost.have)}）`;
      const craftBtn = cardEl.querySelector('[data-craft][data-times="1"]');
      if (craftBtn) {
        craftBtn.disabled = !st.canCraft;
        craftBtn.classList.toggle('good', st.canCraft);
      }
    });
    const onlyReadyBtn = document.getElementById('btnOnlyReady');
    if (onlyReadyBtn) {
      onlyReadyBtn.textContent = `${ui.evolveOnlyReady ? '✓ 仅看当前可合成' : '仅看当前可合成'} (${craftable})`;
    }
  }
}

// ---- 视图 1：开卡包 ----
function renderPacksView() {
  const main = document.getElementById('mainView');
  const summary = engine.getCollectionSummary();
  const freeRem = engine.getFreePackCooldownMs('soup');
  ui.soupFreeReady = freeRem === 0;
  const highestStage = engine.getHighestUnlockedStage();
  const guide = engine.getNextStepGuide();

  // 智能下一步指引条
  const coachHtml = `
    <div class="coach-banner">
      <div style="min-width:0;flex:1">
        <div style="font-weight:800;font-size:14px">🧭 ${escapeHtml(guide.title)}</div>
        <div class="muted" style="font-size:12px;margin-top:2px">${escapeHtml(guide.detail)}</div>
      </div>
      <button class="primary" id="btnCoachAction">${escapeHtml(guide.actionLabel)}</button>
    </div>
  `;

  // 10 时代演化进度带（点击跳转演化路线定位对应阶段）
  const eraRibbonHtml = `
    <div class="era-ribbon">
      ${engine.data.tiers.map(t => {
        const st = summary.byStage[t.stage];
        const unlocked = st.discovered > 0;
        const isCurrent = t.stage === highestStage;
        return `
          <div class="era-node ${unlocked ? 'unlocked' : ''} ${isCurrent ? 'current' : ''}" style="--rc:${t.color}" data-jump-roadmap="${t.stage}" title="点击查看第 ${t.stage} 阶「${t.eraZh}」获取流程">
            <div class="era-s">S${t.stage} · ${t.rarity}</div>
            <div class="era-n">${t.eraZh}</div>
            <div class="era-c">${st.discovered}/${st.total}</div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  const milestones = engine.getMilestonesStatus();
  const focusMile = milestones.find(m => m.claimable) || milestones.find(m => !m.claimed) || milestones[milestones.length - 1];
  const milestoneHtml = focusMile ? `
    <div class="milestone-bar ${focusMile.claimable ? 'claimable' : ''}">
      <div style="min-width:0">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="badge ${focusMile.claimable ? 'new' : ''}" style="${focusMile.claimed ? 'background:var(--good);color:#0b0e14' : ''}">
            ${focusMile.claimable ? '🎁 可领取' : focusMile.claimed ? '✓ 已全部达成' : '🎯 里程碑奖励'}
          </span>
          <b>${escapeHtml(focusMile.title)}</b>
          <span class="muted" style="font-size:12px">${escapeHtml(focusMile.desc)}</span>
        </div>
        <div class="muted" style="font-size:12px;margin-top:3px">
          进度：<span class="mono" style="color:var(--text)">${focusMile.progressText}</span> · 奖励：<span class="mono" style="color:var(--gold)">${formatRewardText(focusMile.reward)}</span>
        </div>
      </div>
      <div style="display:flex;gap:8px;align-items:center">
        ${focusMile.claimable
          ? `<button class="gold" id="btnClaimFocusMile" data-claim-mile="${focusMile.id}">领取奖励</button>`
          : `<button class="ghost" id="btnViewAllMiles" style="font-size:12px">全部里程碑 (${milestones.filter(m => m.claimed).length}/${milestones.length})</button>`}
      </div>
    </div>
  ` : '';

  const packHtml = engine.data.packs.map(p => {
    const meta = PACK_META[p.id] || { icon: '🎴', color: '#38bdf8', desc: '' };
    const costEntry = Object.entries(p.cost)[0];
    const costText = `${fmtNum(costEntry[1])} ${engine.resById[costEntry[0]].zh}`;
    const unlockSt = engine.getPackUnlockStatus(p.id);
    const oddsHtml = Object.entries(p.odds).map(([r, prob]) => {
      const t = engine.tierByRarity[r];
      return `<span class="odds-pill" style="--rc:${t.color}">${r} ${(prob * 100).toFixed(prob < 0.01 ? 1 : 0)}%</span>`;
    }).join('');
    const pityCount = engine.state.pity[p.id] || 0;
    const pityHtml = p.pity ? `
      <div style="margin-top:4px">
        <div style="display:flex;justify-content:space-between;font-size:11px">
          <span>${p.pity.packs} 包必出 ${p.pity.min}</span>
          <span class="mono">${pityCount} / ${p.pity.packs}</span>
        </div>
        <div class="pity-bar"><i style="width:${Math.min(100, (pityCount / p.pity.packs) * 100)}%"></i></div>
      </div>
    ` : '';
    const guaranteeHtml = p.guarantee ? `<div>保底：末张至少 <b>${p.guarantee.min}</b></div>` : '';
    const freeHtml = p.free_every_hours ? `
      <div data-free-timer="${p.id}" style="color:${freeRem === 0 ? 'var(--good)' : 'var(--text-dim)'};font-weight:${freeRem === 0 ? 700 : 400}">
        ${freeRem === 0 ? '免费包已就绪！' : `免费冷却：${fmtDuration(freeRem)}`}
      </div>
    ` : '';

    const can1 = unlockSt.unlocked && engine.canAffordCost(p.cost, 1);
    const can10 = unlockSt.unlocked && engine.canAffordCost(p.cost, 10);
    const tickets = engine.getTicketCount(p.id);

    return `
      <div class="pack-card ${unlockSt.unlocked ? '' : 'locked-pack'}" style="--pc:${meta.color}">
        ${isTextMode() ? `
          <div class="pack-text-head" style="--pc:${meta.color}">
            <div class="pack-text-title">${unlockSt.unlocked ? '' : '[未解锁] '}${p.zh}</div>
            <div class="pack-text-sub">${p.cards} 张 / 包 · ${costText}</div>
          </div>
        ` : `
          <div class="pack-foil">
            <div class="pack-crimp top"></div>
            <div class="pack-icon">${unlockSt.unlocked ? meta.icon : '🔒'}</div>
            <div class="pack-title">${p.zh}</div>
            <div class="pack-count">${p.cards} 张 / 包 · ${costText}</div>
            <div class="pack-crimp bot"></div>
          </div>
        `}
        <div style="font-size:12px;color:var(--text-dim)">${meta.desc}</div>
        <div class="pack-odds">${oddsHtml}</div>
        ${tickets > 0 ? `<div style="font-size:12px;color:var(--gold);font-weight:700">🎟️ 持有免费卡包券 ×${tickets}</div>` : ''}
        ${unlockSt.unlocked || tickets > 0 ? `
          <div class="pack-meta">
            ${freeHtml}
            ${guaranteeHtml}
            ${pityHtml}
          </div>
          <div class="pack-actions">
            ${tickets > 0 ? `
              <button class="gold" data-buy-pack="${p.id}" data-ticket="1" data-times="1">🎟️ 用券免费开 (${tickets})</button>
            ` : p.free_every_hours && freeRem === 0 ? `
              <button class="good" data-buy-pack="${p.id}" data-free="1" data-times="1">免费撕开</button>
            ` : `
              <button class="primary" data-buy-pack="${p.id}" data-times="1" ${can1 ? '' : 'disabled'}>开 1 包 (${costText})</button>
            `}
            ${unlockSt.unlocked ? `<button class="btn-x10" data-buy-pack="${p.id}" data-times="10" ${can10 ? '' : 'disabled'}>×10 速开</button>` : ''}
          </div>
        ` : `
          <div class="pack-lock-box">
            <div style="font-weight:700">🔒 未解锁（${escapeHtml(unlockSt.progressText)}）</div>
            <div style="margin-top:2px;opacity:0.9">${escapeHtml(unlockSt.hint)}</div>
          </div>
          <div class="pack-actions">
            <button data-goto-roadmap="1">查看获取路线</button>
          </div>
        `}
      </div>
    `;
  }).join('');

  const ownedMutagens = MUTAGEN_LIST.filter(m => engine.getMutagenCount(m.id) > 0);
  const mutagenBarHtml = ownedMutagens.length ? `
    <div class="mutagen-bar">
      <span style="font-weight:700">🧪 定向诱变剂注入：</span>
      ${ownedMutagens.map(m => {
        const active = engine.state.activeMutagen === m.id;
        return `<button class="mutagen-chip ${active ? 'active' : ''}" style="--mc:${m.color}" data-toggle-mutagen="${m.id}" title="${escapeHtml(m.short)}">${m.icon} ${m.name} ×${engine.getMutagenCount(m.id)}${active ? ' · 已激活' : ''}</button>`;
      }).join('')}
      <span class="muted" style="font-size:11px;margin-left:auto">${engine.state.activeMutagen ? `下次开包将消耗 1 支「${MUTAGEN_DEFS[engine.state.activeMutagen]?.name || ''}」：${MUTAGEN_DEFS[engine.state.activeMutagen]?.short || ''}` : '点选激活后开包自动消耗 1 支'}</span>
    </div>
  ` : `
    <div class="mutagen-bar">
      <span class="muted">💡 挑战「演化试炼」可赢取永久基因遗物与定向诱变剂，开包时定向提高目标谱系或闪光/变异出率。</span>
      <button class="ghost" id="btnMutagenGoTrials" style="margin-left:auto;font-size:12px">前往演化试炼 →</button>
    </div>
  `;

  const refSt = engine.getReferralStatus();
  const pendingRef = ui.pendingRefCode && !refSt.claimedInviterCode && ui.pendingRefCode !== refSt.myCode
    ? ui.pendingRefCode
    : '';
  const inviteBannerHtml = pendingRef ? `
    <div class="invite-banner">
      <div style="min-width:0;flex:1">
        <div style="font-weight:800;font-size:14px">🎁 收到好友邀请码 <span class="mono">${escapeHtml(pendingRef)}</span>！</div>
        <div class="muted" style="font-size:12px;margin-top:2px">立领新人大礼包：<b>原始汤卡包券 ×2 + 高能诱变剂 ×1 + 150 RNA</b>，并自动生成回执码发回给好友领奖。</div>
      </div>
      <button class="gold" id="btnQuickRedeemInvite">立即领取新人礼包</button>
    </div>
  ` : '';

  main.innerHTML = `
    ${inviteBannerHtml}
    ${coachHtml}
    ${eraRibbonHtml}
    ${milestoneHtml}
    <div class="starter-banner">
      <div>
        <div style="font-weight:700;font-size:15px">
          ${summary.discovered === 0 ? '欢迎来到原始海洋！先撕开免费的「原始汤卡包」获取第一批分子卡吧' : `当前已收集 ${summary.discovered} / ${summary.total} 种生命形态 · 已开 ${engine.state.stats.packsOpened} 包 · 已进化 ${engine.state.stats.evolutions} 次`}
        </div>
        <div class="muted" style="font-size:12px;margin-top:2px">
          第 1–6 阶可通过卡包逐阶解锁获取；第 7–10 阶（智慧部落 → 奇点）仅能通过合成进化解锁。
        </div>
      </div>
      <div style="display:flex;gap:8px;align-items:center">
        <button class="gold" id="btnCatalyze">⚡ 催化原始汤 +${fmtNum(engine.getManualCatalyzeGain())} RNA</button>
      </div>
    </div>

    <div class="panel-header">
      <div>
        <h2>演化卡包商店</h2>
        <div class="panel-sub">卡包需按演化阶段逐一解锁；价格与产出曲线已调优，形成稳定的挂机 → 开包 → 合成闭环</div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
        <button class="${refSt.pendingClaimableCount > 0 ? 'gold' : 'primary'}" id="btnOpenShareModal">🎁 分享领卡包${refSt.pendingClaimableCount > 0 ? ` (${refSt.pendingClaimableCount})` : ''}</button>
        <button class="ghost" id="btnOpenRoadmapHead">🧭 查看完整 10 阶获取流程</button>
      </div>
    </div>

    ${mutagenBarHtml}
    <div class="packs-grid">${packHtml}</div>
  `;

  const btnQuickInvite = document.getElementById('btnQuickRedeemInvite');
  if (btnQuickInvite) {
    btnQuickInvite.onclick = () => {
      try {
        const meta = getPlayerMeta();
        const res = engine.redeemInviteCode(pendingRef, meta.playerName);
        ui.pendingRefCode = '';
        sfx.milestone();
        if (!isTextMode()) {
          burstElement(btnQuickInvite, { color: ['#fbbf24', '#34d399', '#38bdf8', '#ffffff'], count: 40, speed: 6 });
        }
        toast(`已领新人礼包：原始汤券 ×2 + 高能诱变剂 ×1 + 150 RNA！`, 'gold');
        renderPacksView();
        updateLiveMetrics();
        openShareModal();
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  }
  const btnShare = document.getElementById('btnOpenShareModal');
  if (btnShare) btnShare.onclick = () => { sfx.click(); openShareModal(); };

  document.getElementById('btnCoachAction').onclick = () => {
    sfx.click();
    if (guide.actionType === 'free_soup') {
      startPackOpening('soup', { useFree: true, count: 1 });
    } else if (guide.actionType === 'evolve_stage') {
      ui.evolveStage = guide.actionPayload;
      ui.evolveOnlyReady = false;
      switchTab('evolve');
    } else if (guide.actionType === 'tab') {
      switchTab(guide.actionPayload);
    }
  };
  document.getElementById('btnOpenRoadmapHead').onclick = () => { sfx.click(); switchTab('roadmap'); };
  const btnMutTrials = document.getElementById('btnMutagenGoTrials');
  if (btnMutTrials) btnMutTrials.onclick = () => { sfx.click(); switchTab('trials'); };
  main.querySelectorAll('[data-toggle-mutagen]').forEach(btn => {
    btn.onclick = () => {
      const mid = btn.dataset.toggleMutagen;
      try {
        if (engine.state.activeMutagen === mid) {
          engine.setActiveMutagen(null);
          toast(`已取消激活「${MUTAGEN_DEFS[mid].name}」`, '');
        } else {
          engine.setActiveMutagen(mid);
          toast(`已激活「${MUTAGEN_DEFS[mid].name}」，下次开包生效！`, 'good');
        }
        sfx.click();
        renderPacksView();
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  });

  main.querySelectorAll('[data-jump-roadmap]').forEach(node => {
    node.onclick = () => {
      sfx.click();
      ui.roadmapFocusStage = Number(node.dataset.jumpRoadmap);
      switchTab('roadmap');
    };
  });
  main.querySelectorAll('[data-goto-roadmap]').forEach(btn => {
    btn.onclick = () => { sfx.click(); switchTab('roadmap'); };
  });

  const btnClaim = document.getElementById('btnClaimFocusMile');
  if (btnClaim) btnClaim.onclick = () => handleClaimMilestone(btnClaim.dataset.claimMile, btnClaim);
  const btnAllMiles = document.getElementById('btnViewAllMiles');
  if (btnAllMiles) btnAllMiles.onclick = () => { sfx.click(); switchTab('stats'); };

  document.getElementById('btnCatalyze').onclick = e => {
    const gain = engine.manualCatalyze();
    if (gain <= 0) return;
    sfx.click();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || (rect.left + rect.width / 2);
    const y = e.clientY || rect.top;
    spawnFloatText(x, y - 10, `+${fmtNum(gain)} RNA`, '#fbbf24');
    burstParticles(x, y, { color: ['#fbbf24', '#38bdf8', '#ffffff'], count: 10, speed: 3.1, gravity: 0.09, size: 3, decay: 0.03 });
    updateLiveMetrics();
  };

  main.querySelectorAll('[data-buy-pack]').forEach(btn => {
    btn.onclick = () => {
      const pid = btn.dataset.buyPack;
      const isFree = btn.dataset.free === '1';
      const isTicket = btn.dataset.ticket === '1';
      const times = Number(btn.dataset.times || 1);
      startPackOpening(pid, { useFree: isFree, useTicket: isTicket, count: times });
    };
  });
}

function handleClaimMilestone(id, sourceEl) {
  try {
    const res = engine.claimMilestone(id);
    sfx.milestone();
    if (sourceEl) {
      burstElement(sourceEl, { color: ['#fbbf24', '#fde68a', '#34d399', '#38bdf8', '#ffffff'], count: 38, speed: 5.8 });
    }
    toast(`里程碑「${res.title}」奖励已领取：${formatRewardText(res.reward)}`, 'gold');
    renderCurrentTab();
    updateLiveMetrics();
  } catch (err) {
    toast(err.message, 'warn');
  }
}

// ---- 视图：生态派遣（方案 A 活跃生态盘羁绊 + 方案 C 闲置卡派遣委托） ----
function renderEcoView() {
  const main = document.getElementById('mainView');
  const sum = engine.getBoardRateSummary();
  const ev = sum.eval;
  const exps = engine.getExpeditions();
  const refreshCd = engine.getExpeditionRefreshCooldownMs();

  const slotsHtml = [];
  for (let i = 0; i < sum.capacity; i++) {
    const sl = ev.slots[i];
    if (sl) {
      const role = TRAIT_ROLES[sl.card.trait];
      slotsHtml.push(`
        <div class="eco-slot">
          <div class="slot-card-frame">${renderTcgCardHtml(sl.card, { clickable: true, showQty: true, showRate: false })}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;gap:4px">
            <span class="role-badge" title="${escapeHtml(role?.desc || '')}">${role?.role || sl.card.traitZh}</span>
            <span class="mono" style="color:var(--good);font-weight:700">+${fmtNum(sl.finalRate)} ${sl.card.resZh}/s</span>
          </div>
          <div class="slot-buffs">
            ${sl.buffTags.map(t => `<span class="buff-tag">${escapeHtml(t)}</span>`).join('') || '<span class="muted" style="font-size:10px">无相邻增益</span>'}
          </div>
          <div class="slot-actions">
            <button data-move-slot="${i}" data-move-dir="-1" ${i === 0 ? 'disabled' : ''} title="左移">←</button>
            <button data-move-slot="${i}" data-move-dir="1" ${i === ev.slots.length - 1 ? 'disabled' : ''} title="右移">→</button>
            <button class="danger" data-unequip="${sl.id}">下阵</button>
          </div>
        </div>
      `);
    } else {
      slotsHtml.push(`
        <div class="eco-slot empty" data-open-eco-picker="${i}">
          <div style="font-size:22px">＋</div>
          <div style="font-size:12px;font-weight:700">槽位 ${i + 1}</div>
          <div style="font-size:11px">点击选择卡牌上阵</div>
        </div>
      `);
    }
  }

  const synergyHtml = sum.activeSynergies.map(s => {
    const active = Boolean(s.activeTier);
    const desc = active
      ? `已激活(${s.activeTier.count})：${s.activeTier.summary}`
      : `下一档(${s.nextTier.count})：${s.nextTier.summary}`;
    return `
      <div class="synergy-chip ${active ? 'active' : ''}" style="--sc:${s.color}">
        <div class="synergy-top">
          <span>${s.icon} ${s.name}</span>
          <span class="mono">${s.count} / ${s.nextTier ? s.nextTier.count : s.activeTier.count}</span>
        </div>
        <div class="synergy-desc">${escapeHtml(desc)}</div>
      </div>
    `;
  }).join('');

  const expsHtml = exps.map(exp => {
    const affZh = engine.affById[exp.reqAff]?.zh || exp.reqAff;
    const traitZh = exp.reqTrait ? (engine.data.traits.find(t => t.id === exp.reqTrait)?.zh || exp.reqTrait) : null;
    const rewardLabel = exp.rewardType === 'ticket'
      ? `🎟️ ${engine.packById[exp.rewardPackId]?.zh || '卡包'}券 ×1 + ${fmtNum(exp.rewardResAmt)} ${engine.resById[exp.rewardRes]?.zh || ''}`
      : exp.rewardType === 'card'
        ? `🧬 缺口亲代卡 ×1 + ${fmtNum(exp.rewardResAmt)} ${engine.resById[exp.rewardRes]?.zh || ''}`
        : `📦 ${fmtNum(exp.rewardResAmt)} ${engine.resById[exp.rewardRes]?.zh || ''}`;

    const pct = exp.status === 'completed' ? 100 : exp.status === 'running' ? Math.min(100, (exp.elapsedSec / exp.durationSec) * 100) : 0;
    const remSec = exp.status === 'running' ? Math.max(0, (exp.durationSec - exp.elapsedSec) / (exp.speedMult || 1)) : 0;
    const kindZh = exp.kind === 'long' ? '远征' : exp.kind === 'medium' ? '采样' : '勘探';

    return `
      <div class="exp-card ${exp.status === 'completed' ? 'done' : exp.status === 'running' ? 'running' : ''}" data-exp-uid="${exp.uid}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <div>
            <span class="badge">${kindZh}</span>
            <b style="margin-left:4px">${escapeHtml(exp.title)}</b>
          </div>
          <span class="muted mono" style="font-size:11px">需 ${exp.slotsNeed} 张</span>
        </div>
        <div class="muted" style="font-size:12px">${escapeHtml(exp.desc)}</div>
        <div class="exp-tags">
          <span class="exp-tag">匹配谱系：${affZh}</span>
          ${traitZh ? `<span class="exp-tag">加分特性：${traitZh}</span>` : ''}
          ${exp.minStage > 1 ? `<span class="exp-tag">≥ 第 ${exp.minStage} 阶</span>` : ''}
          <span class="exp-tag">基础耗时：${fmtDuration(exp.durationSec * 1000)}</span>
        </div>
        <div style="font-size:12px"><b>奖励：</b><span style="color:var(--gold)">${escapeHtml(rewardLabel)}</span></div>
        ${exp.status === 'running' ? `
          <div class="exp-prog"><i data-exp-bar style="width:${pct.toFixed(1)}%"></i></div>
          <div style="display:flex;justify-content:space-between;font-size:11px" class="muted mono">
            <span data-exp-timer>剩余 ${fmtDuration(remSec * 1000)}（${(exp.speedMult || 1).toFixed(1)}×速）</span>
            <span>大成功 ${Math.round((exp.greatChance || 0.15) * 100)}%</span>
          </div>
          <div class="exp-actions">
            <button disabled>派遣中：${exp.assigned.map(id => escapeHtml(engine.cardById[id]?.zh || id)).join('、')}</button>
            <button class="danger" style="flex:0 0 auto" data-recall-exp="${exp.uid}" title="立即放弃本轮奖励并释放锁定卡牌">召回</button>
          </div>
        ` : exp.status === 'completed' ? `
          <div class="exp-prog"><i style="width:100%"></i></div>
          <div class="exp-actions">
            <button class="gold" data-claim-exp="${exp.uid}">🎁 领取奖励（含大成功判定）</button>
          </div>
        ` : `
          <div class="exp-actions">
            <button class="good" data-quick-exp="${exp.uid}">🤖 智能挑闲置卡出发</button>
            <button data-pick-exp="${exp.uid}">手动选卡</button>
          </div>
        `}
      </div>
    `;
  }).join('');

  main.innerHTML = `
    <div class="panel-header">
      <div>
        <h2>🧬 活跃生态盘与 6 谱系羁绊</h2>
        <div class="panel-sub">上阵卡享有 100% 产出 + 相邻站位增益 + 羁绊加成；未上阵闲置卡仅 15% 产出（但可派去下方委托打工！）</div>
      </div>
      <div class="eco-summary-pills">
        <span class="badge" style="padding:4px 10px">槽位 ${sum.count} / ${sum.capacity}</span>
        <span class="badge" style="padding:4px 10px;color:var(--good)">盘面 ${fmtNum(sum.boardTotal)}/s</span>
        <span class="badge" style="padding:4px 10px">仓库 ${fmtNum(sum.benchTotal)}/s</span>
        <span id="ecoBreedTimer" class="mono" style="font-size:12px;color:var(--good)"></span>
      </div>
    </div>

    <div class="eco-section-bar">
      <div class="pill-group">
        ${[0, 1, 2].map(i => `<button class="pill ${engine.state.activePreset === i ? 'active' : ''}" data-preset="${i}">预设 ${i + 1}</button>`).join('')}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="primary" id="btnAutoBoard">✨ 一键最优上阵</button>
        <button id="btnClearBoard">清空生态盘</button>
      </div>
    </div>

    <div class="synergy-bar">${synergyHtml}</div>
    <div class="eco-board-grid">${slotsHtml.join('')}</div>

    <div class="panel-header" style="margin-top:12px">
      <div>
        <h2>🧭 闲置卡演化派遣委托</h2>
        <div class="panel-sub">优先派出闲置卡与多余副本（自动保护生态盘核心 1 张）；派「迟缓」特性可大幅加速，匹配谱系/特性提升大成功率！</div>
      </div>
      <button id="btnRefreshExp">${refreshCd === 0 ? '🔄 免费刷新委托' : `🔄 刷新委托 (${engine.getExpeditionRefreshCost()} RNA / ${fmtDuration(refreshCd)}后免费)`}</button>
    </div>

    <div class="exp-grid">${expsHtml}</div>
  `;

  main.querySelectorAll('[data-card-id]').forEach(el => {
    el.onclick = () => openCardDetail(el.dataset.cardId);
  });
  main.querySelectorAll('[data-preset]').forEach(b => {
    b.onclick = () => { sfx.click(); engine.switchPreset(Number(b.dataset.preset)); renderEcoView(); updateLiveMetrics(); };
  });
  document.getElementById('btnAutoBoard').onclick = () => {
    engine.autoBuildBoard();
    sfx.click();
    toast('已按产出与 2/4 谱系羁绊自动排布生态盘！', 'good');
    renderEcoView();
    updateLiveMetrics();
  };
  document.getElementById('btnClearBoard').onclick = () => {
    engine.clearBoard();
    sfx.click();
    renderEcoView();
    updateLiveMetrics();
  };
  main.querySelectorAll('[data-unequip]').forEach(b => {
    b.onclick = () => { engine.unequipCard(b.dataset.unequip); sfx.click(); renderEcoView(); updateLiveMetrics(); };
  });
  main.querySelectorAll('[data-move-slot]').forEach(b => {
    b.onclick = () => {
      const from = Number(b.dataset.moveSlot);
      const dir = Number(b.dataset.moveDir);
      engine.moveBoardSlot(from, from + dir);
      sfx.click();
      renderEcoView();
      updateLiveMetrics();
    };
  });
  main.querySelectorAll('[data-open-eco-picker]').forEach(el => {
    el.onclick = () => openEcoPickerModal();
  });
  document.getElementById('btnRefreshExp').onclick = () => {
    try {
      engine.refreshOpenExpeditions();
      sfx.click();
      toast('未开始的委托已刷新！', 'good');
      renderEcoView();
      updateLiveMetrics();
    } catch (err) {
      toast(err.message, 'warn');
    }
  };
  main.querySelectorAll('[data-quick-exp]').forEach(b => {
    b.onclick = () => {
      const uid = b.dataset.quickExp;
      const team = engine.autoPickExpeditionTeam(uid);
      const exp = engine.getExpeditions().find(e => e.uid === uid);
      if (team.length < exp.slotsNeed) {
        toast(`空闲可派遣卡牌不足（需要 ${exp.slotsNeed} 张未上阵或多余副本，当前仅 ${team.length} 张）`, 'warn');
        return;
      }
      try {
        const res = engine.startExpedition(uid, team);
        sfx.click();
        toast(`已出发！大成功率 ${Math.round(res.eval.greatChance * 100)}%（预计 ${fmtDuration(res.eval.effectiveSec * 1000)}）`, 'good');
        renderEcoView();
        updateLiveMetrics();
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  });
  main.querySelectorAll('[data-recall-exp]').forEach(b => {
    b.onclick = () => {
      if (!confirm('确认召回？将放弃本次委托进度与奖励，并立即释放锁定的卡牌。')) return;
      try {
        engine.recallExpedition(b.dataset.recallExp);
        sfx.click();
        toast('已召回委托，卡牌已解除锁定', '');
        renderEcoView();
        updateLiveMetrics();
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  });
  main.querySelectorAll('[data-pick-exp]').forEach(b => {
    b.onclick = () => openExpeditionPickerModal(b.dataset.pickExp);
  });
  main.querySelectorAll('[data-claim-exp]').forEach(b => {
    b.onclick = () => {
      try {
        const rep = engine.claimExpedition(b.dataset.claimExp);
        if (rep.isGreat) {
          sfx.milestone();
          celebrateRarePull(b, { stage: 4, variant: 'shiny', color: '#fbbf24', onBurst: () => sfx.firework(0.8) });
        } else {
          sfx.recycle();
        }
        const parts = [`+${fmtNum(rep.resGain)} ${rep.resZh}`];
        if (rep.ticketGained) parts.push(`🎟️ ${rep.ticketGained.zh}券 ×1`);
        for (const bc of rep.bonusCards) parts.push(`${bc.card.zh}${bc.variant === 'shiny' ? '(闪光)' : ''}`);
        toast(`${rep.isGreat ? '🌟 大成功！' : '委托完成！'}${parts.join(' · ')}`, rep.isGreat ? 'gold' : 'good');
        renderEcoView();
        updateLiveMetrics();
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  });
}

function openEcoPickerModal() {
  const overlay = document.getElementById('detailOverlay');
  const box = document.getElementById('detailModal');
  box.className = 'picker-modal';
  box.style.maxWidth = '';
  box.style.width = '';

  const candidates = engine.data.cards
    .filter(c => engine.getTotalCopies(c.id) > 0 && !engine.isOnBoard(c.id))
    .map(c => ({ card: c, rate: engine.getCardRate(c.id) }))
    .sort((a, b) => b.rate - a.rate);

  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
      <div>
        <h3 style="margin:0">选择上阵卡牌</h3>
        <div class="muted" style="font-size:12px">点击即可放入生态盘，享有 100% 产出并触发谱系羁绊与站位加成</div>
      </div>
      <button class="ghost" id="btnClosePicker">✕</button>
    </div>
    <div class="picker-grid">
      ${candidates.length ? candidates.map(({ card: c }) => {
        const role = TRAIT_ROLES[c.trait];
        return `
          <button class="picker-item" style="--rc:${c.color}" data-pick-board="${c.id}">
            <div style="display:flex;align-items:center;gap:8px;min-width:0">
              ${isTextMode() ? '' : `<div class="picker-thumb">${imgTag(c)}</div>`}
              <div style="min-width:0">
                <div style="font-weight:700;font-size:13px">${escapeHtml(c.zh)} <span class="badge rarity" style="--rc:${c.color}">${c.rarity}</span></div>
                <div class="muted" style="font-size:11px">${c.affZh.join('/')} · ${role?.role || c.traitZh}</div>
              </div>
            </div>
            <span class="mono" style="color:var(--good);font-size:11px;flex-shrink:0">${fmtNum(c.rate)}/s</span>
          </button>
        `;
      }).join('') : '<div class="muted">没有其他可上阵的卡牌了，先去开卡包吧！</div>'}
    </div>
  `;
  overlay.classList.remove('hidden');
  document.getElementById('btnClosePicker').onclick = () => overlay.classList.add('hidden');
  box.querySelectorAll('[data-pick-board]').forEach(btn => {
    btn.onclick = () => {
      try {
        engine.equipCard(btn.dataset.pickBoard);
        sfx.click();
        overlay.classList.add('hidden');
        renderEcoView();
        updateLiveMetrics();
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  });
}

function openExpeditionPickerModal(uid) {
  const exp = engine.getExpeditions().find(e => e.uid === uid);
  if (!exp || exp.status !== 'open') return;
  const overlay = document.getElementById('detailOverlay');
  const box = document.getElementById('detailModal');
  box.className = 'picker-modal';
  box.style.maxWidth = '';
  box.style.width = '';

  const picked = [];
  const renderBody = () => {
    const pickedCount = {};
    for (const id of picked) pickedCount[id] = (pickedCount[id] || 0) + 1;
    const ev = evaluateExpeditionTeam(exp, picked, engine);
    const pool = engine.data.cards
      .filter(c => c.stage >= exp.minStage && engine.getAvailableForExpedition(c.id) > 0)
      .sort((a, b) => {
        const ma = (exp.reqAff && a.aff.includes(exp.reqAff) ? 10 : 0) + (exp.reqTrait && a.trait === exp.reqTrait ? 8 : 0) + (a.trait === 'sluggish' ? 6 : 0);
        const mb = (exp.reqAff && b.aff.includes(exp.reqAff) ? 10 : 0) + (exp.reqTrait && b.trait === exp.reqTrait ? 8 : 0) + (b.trait === 'sluggish' ? 6 : 0);
        return mb - ma || a.stage - b.stage;
      });

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
        <div>
          <h3 style="margin:0">派遣选卡：${escapeHtml(exp.title)}（${picked.length}/${exp.slotsNeed}）</h3>
          <div class="muted" style="font-size:12px">预计大成功：<b style="color:var(--gold)">${Math.round(ev.greatChance * 100)}%</b> · 速度倍率：<b>${(ev.speedMult * engine.getExpeditionRelicSpeedMult()).toFixed(2)}×</b>${engine.getExpeditionRelicSpeedMult() > 1 ? '（含遗物加速）' : ''}（仅列未上阵或多余空闲副本）</div>
        </div>
        <button class="ghost" id="btnClosePicker">✕</button>
      </div>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:center">
        <button class="good" id="btnConfirmExp" ${ev.ok ? '' : 'disabled'}>确认出发</button>
        <button id="btnClearPick">清空重选</button>
        <span class="muted" style="font-size:12px">${ev.ok ? ev.matchedTags.join(' · ') : escapeHtml(ev.reason)}</span>
      </div>
      <div class="picker-grid">
        ${pool.length ? pool.map(c => {
          const avail = engine.getAvailableForExpedition(c.id);
          const used = pickedCount[c.id] || 0;
          const role = TRAIT_ROLES[c.trait];
          return `
            <button class="picker-item ${used > 0 ? 'selected' : ''}" style="--rc:${c.color}" data-toggle-exp="${c.id}">
              <div style="display:flex;align-items:center;gap:8px;min-width:0">
                ${isTextMode() ? '' : `<div class="picker-thumb">${imgTag(c)}</div>`}
                <div style="min-width:0">
                  <div style="font-weight:700;font-size:13px">${escapeHtml(c.zh)} <span class="badge rarity" style="--rc:${c.color}">${c.rarity}</span></div>
                  <div class="muted" style="font-size:11px">${c.affZh.join('/')} · ${role?.role || c.traitZh}</div>
                </div>
              </div>
              <span class="mono" style="font-size:11px;flex-shrink:0">已选${used}/${avail}</span>
            </button>
          `;
        }).join('') : '<div class="muted">当前没有满足条件的空闲卡牌（生态盘核心 1 张已受保护）。</div>'}
      </div>
    `;

    document.getElementById('btnClosePicker').onclick = () => overlay.classList.add('hidden');
    document.getElementById('btnClearPick').onclick = () => { picked.length = 0; renderBody(); };
    document.getElementById('btnConfirmExp').onclick = () => {
      try {
        engine.startExpedition(uid, picked);
        sfx.click();
        overlay.classList.add('hidden');
        toast(`「${exp.title}」已出发！`, 'good');
        renderEcoView();
        updateLiveMetrics();
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
    box.querySelectorAll('[data-toggle-exp]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.toggleExp;
        const avail = engine.getAvailableForExpedition(id);
        const curCnt = picked.filter(x => x === id).length;
        if (picked.length < exp.slotsNeed && curCnt < avail) {
          picked.push(id);
        } else if (curCnt > 0) {
          picked.splice(picked.indexOf(id), 1);
        }
        renderBody();
      };
    });
  };

  renderBody();
  overlay.classList.remove('hidden');
}

// ---- 视图 2：10 阶演化路线图 ----
function renderRoadmapView() {
  const main = document.getElementById('mainView');
  const roadmap = engine.getStageRoadmap();
  const guide = engine.getNextStepGuide();

  main.innerHTML = `
    <div class="panel-header">
      <div>
        <h2>🧭 10 阶演化获取流程</h2>
        <div class="panel-sub">完整展示每一阶物种产出什么资源、能从哪些卡包掉落、以及合成进化所需材料（第 7–10 阶仅限合成）</div>
      </div>
      <button class="primary" id="btnGuideBack">${escapeHtml(guide.actionLabel)}</button>
    </div>

    <div class="roadmap-list">
      ${roadmap.map(row => {
        const dropHtml = row.canDropFromPack
          ? row.dropPacks.map(dp => `<span class="roadmap-source-tag pack">${dp.unlocked ? '✓' : '🔒'} ${dp.zh} ${(dp.prob * 100).toFixed(dp.prob < 0.01 ? 1 : 0)}%</span>`).join('')
          : `<span class="roadmap-source-tag synth-only">仅限合成进化（卡包无法开出）</span>`;

        return `
          <div class="roadmap-card ${row.isNextFocus ? 'focus' : ''} ${row.unlocked ? 'unlocked' : ''}" style="--rc:${row.color}" id="rm-stage-${row.stage}">
            <div>
              <div style="display:flex;align-items:center;gap:6px">
                <span class="badge rarity" style="--rc:${row.color}">${row.rarity}</span>
                <b style="font-size:15px">${row.stage}. ${row.eraZh}</b>
              </div>
              <div class="muted mono" style="font-size:12px;margin-top:4px">
                已收集 ${row.discovered} / ${row.total} · ${row.unlocked ? '已解锁' : row.isNextFocus ? '下一目标' : '未到达'}
              </div>
              <div class="roadmap-samples">
                ${row.sampleCards.map(sc => isTextMode()
                  ? `<button class="text-sample-chip ${sc.discovered ? '' : 'locked'}" style="--rc:${sc.color}" data-inspect="${sc.id}">${sc.discovered ? escapeHtml(sc.zh) : '???'}</button>`
                  : `<div class="roadmap-sample ${sc.discovered ? '' : 'locked'}" style="--rc:${sc.color}" data-inspect="${sc.id}" title="${sc.discovered ? sc.zh : '未发现物种'}">
                      <img src="${artUrl(sc.id)}" alt="${escapeHtml(sc.zh)}" loading="lazy">
                    </div>`
                ).join('')}
              </div>
            </div>

            <div style="min-width:0">
              <div style="margin-bottom:4px">
                <span class="muted" style="font-size:12px">产出资源：</span>
                <b style="color:${row.color}">${row.resZh}</b>
                <span class="muted" style="font-size:12px">（${row.nextUsage}）</span>
              </div>
              <div style="margin-bottom:4px">
                <span class="muted" style="font-size:12px">开包掉落：</span>${dropHtml}
              </div>
              <div style="font-size:12px">
                <span class="muted">合成公式：</span><span>${escapeHtml(row.synthSummary)}</span>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:6px;min-width:116px">
              ${row.canDropFromPack ? `<button class="ghost" style="border-color:var(--border);font-size:12px" data-go-pack="1">去开卡包</button>` : ''}
              ${row.stage >= 2 ? `<button class="${row.isNextFocus ? 'primary' : ''}" style="font-size:12px" data-go-evo="${row.stage}">去合成 ${row.stage} 阶</button>` : ''}
              <button class="ghost" style="font-size:12px" data-go-codex="${row.stage}">看图鉴 (${row.discovered}/${row.total})</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  document.getElementById('btnGuideBack').onclick = () => {
    sfx.click();
    if (guide.actionType === 'free_soup') {
      switchTab('packs');
      startPackOpening('soup', { useFree: true, count: 1 });
    } else if (guide.actionType === 'evolve_stage') {
      ui.evolveStage = guide.actionPayload;
      ui.evolveOnlyReady = false;
      switchTab('evolve');
    } else if (guide.actionType === 'tab') {
      switchTab(guide.actionPayload);
    }
  };
  main.querySelectorAll('[data-inspect]').forEach(el => {
    el.onclick = () => openCardDetail(el.dataset.inspect);
  });
  main.querySelectorAll('[data-go-pack]').forEach(btn => {
    btn.onclick = () => { sfx.click(); switchTab('packs'); };
  });
  main.querySelectorAll('[data-go-evo]').forEach(btn => {
    btn.onclick = () => {
      sfx.click();
      ui.evolveStage = Number(btn.dataset.goEvo);
      ui.evolveOnlyReady = false;
      switchTab('evolve');
    };
  });
  main.querySelectorAll('[data-go-codex]').forEach(btn => {
    btn.onclick = () => {
      sfx.click();
      ui.codexStage = Number(btn.dataset.goCodex);
      switchTab('codex');
    };
  });

  if (ui.roadmapFocusStage) {
    const target = document.getElementById(`rm-stage-${ui.roadmapFocusStage}`);
    ui.roadmapFocusStage = null;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
}

// ---- 撕卡包与翻卡舞台 ----
function startPackOpening(packId, { useFree = false, useTicket = false, count = 1 }) {
  try {
    const pulls = engine.openPack(packId, { useFree, useTicket, count });
    const consumedMut = engine.drainLastMutagensConsumed();
    const mutEntries = Object.entries(consumedMut).filter(([, n]) => n > 0);
    if (mutEntries.length) {
      const msg = mutEntries.map(([mid, n]) => `${MUTAGEN_DEFS[mid]?.name || mid} ×${n}`).join('、');
      toast(`🧪 已注入消耗：${msg}`, 'gold');
    }
    const pack = engine.packById[packId];
    if (count > 1) {
      if (!isTextMode()) sfx.tear();
      ui.stageSession = { type: 'x10', pack, pulls };
    } else if (isTextMode()) {
      sfx.click();
      ui.stageSession = {
        type: 'pack',
        pack,
        pulls,
        torn: true,
        justTorn: false,
        flipped: pulls.map(() => true),
      };
    } else {
      sfx.click();
      ui.stageSession = {
        type: 'pack',
        pack,
        pulls,
        torn: false,
        flipped: pulls.map(() => false),
      };
    }
    renderStageModal();
    updateLiveMetrics();
    if (ui.tab === 'packs') renderPacksView();
  } catch (err) {
    toast(err.message, 'warn');
  }
}

function showRareBanner(card, variant) {
  if (isTextMode()) return;
  const el = document.createElement('div');
  el.className = `rare-banner ${variant === 'primal' ? 'primal' : ''}`;
  if (variant === 'primal') {
    el.textContent = `🌈 原初变体 ×30 降世 · ${card.zh}`;
  } else if (variant === 'mutant') {
    el.textContent = `🔮 变异变体 ×8 降临 · ${card.zh}`;
  } else if (variant === 'shiny') {
    el.textContent = `✨ 闪光变体 ×2.5 · ${card.zh}`;
  } else {
    el.textContent = `🎆 ${card.rarity} ${card.rarityZh} 降临 · ${card.zh}`;
  }
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2250);
}

function celebrateFlip(slotEl, pull) {
  if (isTextMode()) return;
  const { card, variant } = pull;
  if (card.stage < 3 && variant === 'normal') return;
  celebrateRarePull(slotEl, {
    stage: card.stage,
    variant,
    color: card.color,
    onBurst: () => sfx.firework(variant === 'primal' ? 1.35 : 1),
  });
  if (card.stage >= 4 || variant !== 'normal') {
    const modal = document.getElementById('stageModal');
    if (modal && (card.stage >= 5 || variant === 'mutant' || variant === 'primal')) {
      modal.classList.remove('epic-flash', 'epic-shake');
      void modal.offsetWidth;
      modal.classList.add('epic-flash', 'epic-shake');
    }
    showRareBanner(card, variant);
  }
}

function triggerFlipAll() {
  const s = ui.stageSession;
  if (!s || s.type !== 'pack' || !s.torn) return;
  const modal = document.getElementById('stageModal');
  const btnAll = document.getElementById('btnFlipAll');
  if (btnAll) btnAll.disabled = true;
  let delay = 0;
  s.pulls.forEach((p, idx) => {
    if (!s.flipped[idx]) {
      setTimeout(() => {
        if (ui.stageSession !== s) return;
        s.flipped[idx] = true;
        sfx.flip(p.card.stage, p.variant);
        const el = modal.querySelector(`[data-flip-idx="${idx}"]`);
        if (el) {
          el.classList.add('flipped');
          const frontCard = el.querySelector('.flip-front .tcg-card');
          if (frontCard) frontCard.classList.add('tiltable');
          celebrateFlip(el, p);
        }
        if (s.flipped.every(Boolean)) {
          setTimeout(() => { if (ui.stageSession === s) renderStageModal(); }, 320);
        }
      }, delay);
      delay += 120;
    }
  });
}

function renderStageModal() {
  destroyTear();
  const overlay = document.getElementById('stageOverlay');
  const modal = document.getElementById('stageModal');
  const s = ui.stageSession;
  if (!s) {
    overlay.classList.add('hidden');
    return;
  }
  overlay.classList.remove('hidden');

  if (s.type === 'pack') {
    const meta = PACK_META[s.pack.id] || { icon: '🎴', color: '#38bdf8' };
    if (isTextMode()) {
      const costEntry = Object.entries(s.pack.cost)[0];
      const canAgain = engine.isPackUnlocked(s.pack.id) && engine.canAffordCost(s.pack.cost, 1);
      modal.innerHTML = `
        <div class="stage-head">
          <h3>${s.pack.zh} · 开包结果（${s.pulls.length} 张）</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            ${canAgain ? `<button class="gold" id="btnOpenAgain">再来一包 (${fmtNum(costEntry[1])} ${engine.resById[costEntry[0]].zh})</button>` : ''}
            <button class="primary" id="btnCloseStage">收进图鉴</button>
          </div>
        </div>
        <div class="text-pull-list">
          ${s.pulls.map(p => {
            const vObj = engine.variantById[p.variant];
            const rateVal = p.card.rate * (vObj?.mult || 1);
            return `
              <div class="text-pull-row" style="--rc:${p.card.color}" data-card-id="${p.card.id}">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  <span class="badge rarity">${p.card.rarity}</span>
                  <b>${escapeHtml(p.card.zh)}</b>
                  ${p.isNew ? '<span class="badge new">NEW</span>' : ''}
                  ${p.variant !== 'normal' ? `<span class="badge v-${p.variant}">${vObj.zh} ×${vObj.mult}</span>` : ''}
                </div>
                <div class="text-pull-meta">
                  <span>${p.card.eraZh}</span>
                  <span>${p.card.affZh.join('/')}</span>
                  <span>${p.card.traitZh}</span>
                  <span class="mono" style="color:var(--good)">+${fmtNum(rateVal)} ${p.card.resZh}/s</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
      modal.querySelectorAll('[data-card-id]').forEach(el => {
        el.onclick = () => openCardDetail(el.dataset.cardId);
      });
      const btnAgain = document.getElementById('btnOpenAgain');
      if (btnAgain) btnAgain.onclick = () => startPackOpening(s.pack.id, { count: 1 });
      document.getElementById('btnCloseStage').onclick = closeStage;
      return;
    }
    if (!s.torn) {
      modal.innerHTML = `
        <div class="stage-head">
          <h3>撕开「${s.pack.zh}」</h3>
          <button class="ghost" id="btnCloseStage">跳过并收下</button>
        </div>
        <div id="tearMount" style="width:100%"></div>
      `;
      const mountEl = document.getElementById('tearMount');
      tearHandle = mountPackTear(mountEl, {
        pack: s.pack,
        icon: meta.icon,
        accentColor: meta.color,
        peekColor: getPackPeekColor(s.pulls),
        onCrinkle: p => sfx.crinkle(p),
        onComplete: () => {
          if (ui.stageSession !== s) return;
          sfx.tear();
          s.torn = true;
          s.justTorn = true;
          renderStageModal();
        },
      });
      document.getElementById('btnCloseStage').onclick = closeStage;
      return;
    }

    const allFlipped = s.flipped.every(Boolean);
    const costEntry = Object.entries(s.pack.cost)[0];
    const canAgain = engine.isPackUnlocked(s.pack.id) && engine.canAffordCost(s.pack.cost, 1);
    const shouldDeal = Boolean(s.justTorn);
    s.justTorn = false;

    modal.innerHTML = `
      <div class="stage-head">
        <h3>${s.pack.zh} · 点击卡背翻开（${s.flipped.filter(Boolean).length} / ${s.pulls.length}）</h3>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${!allFlipped ? `<button class="primary" id="btnFlipAll">全部翻开</button>` : ''}
          ${allFlipped && canAgain ? `<button class="gold" id="btnOpenAgain">再来一包 (${fmtNum(costEntry[1])} ${engine.resById[costEntry[0]].zh})</button>` : ''}
          <button id="btnCloseStage">${allFlipped ? '收进图鉴' : '全部收下'}</button>
        </div>
      </div>
      <div class="reveal-grid">
        ${s.pulls.map((p, idx) => {
          const isHigh = p.card.stage >= 4 || p.variant !== 'normal';
          const isFlipped = s.flipped[idx];
          return `
            <div class="flip-slot ${isFlipped ? 'flipped' : ''} ${isHigh ? 'high-rarity' : ''} ${shouldDeal ? 'deal-in' : ''}" data-flip-idx="${idx}" style="--rc:${p.card.color};${shouldDeal ? `animation-delay:${idx * 75}ms` : ''}">
              <div class="flip-inner">
                <div class="flip-face flip-back">
                  <div class="flip-back-emblem">✦</div>
                  <div style="font-size:11px;letter-spacing:1.2px;color:var(--text-dim)">${isHigh ? '高能波动' : '点击翻开'}</div>
                </div>
                <div class="flip-face flip-front">
                  ${renderTcgCardHtml(p.card, { variant: p.variant, isNew: p.isNew, clickable: false, eager: true, tiltable: isFlipped })}
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    modal.querySelectorAll('[data-flip-idx]').forEach(slot => {
      slot.onclick = () => {
        const idx = Number(slot.dataset.flipIdx);
        if (!s.flipped[idx]) {
          s.flipped[idx] = true;
          const p = s.pulls[idx];
          sfx.flip(p.card.stage, p.variant);
          slot.classList.add('flipped');
          const frontCard = slot.querySelector('.flip-front .tcg-card');
          if (frontCard) frontCard.classList.add('tiltable');
          celebrateFlip(slot, p);
          if (s.flipped.every(Boolean)) {
            setTimeout(() => { if (ui.stageSession === s) renderStageModal(); }, 360);
          } else {
            const h3 = modal.querySelector('.stage-head h3');
            if (h3) h3.textContent = `${s.pack.zh} · 点击卡背翻开（${s.flipped.filter(Boolean).length} / ${s.pulls.length}）`;
          }
        } else {
          openCardDetail(s.pulls[idx].card.id);
        }
      };
    });

    const btnAll = document.getElementById('btnFlipAll');
    if (btnAll) btnAll.onclick = triggerFlipAll;
    const btnAgain = document.getElementById('btnOpenAgain');
    if (btnAgain) btnAgain.onclick = () => startPackOpening(s.pack.id, { count: 1 });
    document.getElementById('btnCloseStage').onclick = closeStage;
    return;
  }

  if (s.type === 'x10') {
    const sorted = [...s.pulls].sort((a, b) => {
      const vb = VARIANT_ORDER.indexOf(b.variant) - VARIANT_ORDER.indexOf(a.variant);
      if (vb !== 0) return vb;
      if (b.card.stage !== a.card.stage) return b.card.stage - a.card.stage;
      return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    });
    const newCnt = sorted.filter(x => x.isNew).length;
    const varCnt = sorted.filter(x => x.variant !== 'normal').length;
    const highCnt = sorted.filter(x => x.card.stage >= 4).length;

    modal.innerHTML = `
      <div class="stage-head">
        <div>
          <h3>${s.pack.zh} ×10 速开结果（共 ${sorted.length} 张）</h3>
          <div class="muted" style="font-size:12px">新物种 ${newCnt} · 稀有变体 ${varCnt} · SSR 及以上 ${highCnt}（已按稀有度排序）</div>
        </div>
        <button class="primary" id="btnCloseStage">全部收下</button>
      </div>
      ${isTextMode() ? `
        <div class="text-pull-list">
          ${sorted.map(p => {
            const vObj = engine.variantById[p.variant];
            return `
              <div class="text-pull-row" style="--rc:${p.card.color}" data-card-id="${p.card.id}">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  <span class="badge rarity">${p.card.rarity}</span>
                  <b>${escapeHtml(p.card.zh)}</b>
                  ${p.isNew ? '<span class="badge new">NEW</span>' : ''}
                  ${p.variant !== 'normal' ? `<span class="badge v-${p.variant}">${vObj.zh} ×${vObj.mult}</span>` : ''}
                </div>
                <div class="text-pull-meta">
                  <span>${p.card.eraZh}</span>
                  <span>${p.card.affZh.join('/')}</span>
                  <span>${p.card.traitZh}</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      ` : `
        <div class="x10-grid">
          ${sorted.map(p => `
            <div class="x10-slot">
              ${renderTcgCardHtml(p.card, { variant: p.variant, isNew: p.isNew, clickable: true, showRate: false })}
            </div>
          `).join('')}
        </div>
      `}
    `;
    modal.querySelectorAll('[data-card-id]').forEach(el => {
      el.onclick = () => openCardDetail(el.dataset.cardId);
    });
    if (!isTextMode() && sorted.length) {
      const top = sorted[0];
      if (top.card.stage >= 4 || top.variant !== 'normal') {
        setTimeout(() => {
          celebrateRarePull(modal, {
            stage: top.card.stage,
            variant: top.variant,
            color: top.card.color,
            onBurst: () => sfx.firework(top.variant === 'primal' ? 1.35 : 1),
          });
          showRareBanner(top.card, top.variant);
        }, 120);
      }
    }
    document.getElementById('btnCloseStage').onclick = closeStage;
    return;
  }

  if (s.type === 'evolve') {
    const last = s.results[s.results.length - 1];
    const bestRes = [...s.results].sort((a, b) => VARIANT_ORDER.indexOf(b.variant) - VARIANT_ORDER.indexOf(a.variant))[0];

    if (s.phase === 'merging' && s.parents && s.parents.length >= 2) {
      const [p1, p2] = s.parents;
      modal.innerHTML = `
        <div class="stage-head"><h3>🧬 基因融合中…</h3></div>
        <div class="fusion-arena" id="fusionArena">
          <div class="fusion-core" id="fusionCore"></div>
          <div class="fusion-card left">${renderTcgCardHtml(p1, { clickable: false, eager: true, showRate: false, tiltable: false })}</div>
          <div class="fusion-card right">${renderTcgCardHtml(p2, { clickable: false, eager: true, showRate: false, tiltable: false })}</div>
        </div>
        <div class="muted" style="font-size:13px">正在融合亲代基因序列与演化能量…</div>
      `;
      requestAnimationFrame(() => {
        const arena = document.getElementById('fusionArena');
        const core = document.getElementById('fusionCore');
        if (arena) arena.classList.add('merging');
        setTimeout(() => {
          if (core && ui.stageSession === s) {
            burstElement(core, { color: [bestRes.card.color, '#fde68a', '#38bdf8', '#ffffff'], count: 60, speed: 7.2, size: 5 });
          }
        }, 280);
        setTimeout(() => {
          if (ui.stageSession !== s) return;
          s.phase = 'reveal';
          sfx.evolve(bestRes.card.stage);
          renderStageModal();
        }, 540);
      });
      return;
    }

    if (isTextMode()) {
      const vObj = engine.variantById[bestRes.variant];
      const doubledAny = s.results.some(r => r.doubled);
      modal.innerHTML = `
        <div class="stage-head">
          <h3>进化合成成功${s.results.length > 1 ? `（×${s.results.length}）` : ''}${doubledAny ? ' · 星辉双产！' : ''}</h3>
          <button class="primary" id="btnCloseStage">收进图鉴</button>
        </div>
        <div class="text-evo-summary" style="--rc:${bestRes.card.color}">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="badge rarity">${bestRes.card.rarity}</span>
            <b style="font-size:17px">${escapeHtml(last.card.zh)}</b>
            <span class="muted">${escapeHtml(last.card.name)}</span>
            ${s.results.some(r => r.isNew) ? '<span class="badge new">NEW</span>' : ''}
            ${doubledAny ? '<span class="badge new">星辉双产 ×2</span>' : ''}
            ${bestRes.variant !== 'normal' ? `<span class="badge v-${bestRes.variant}">${vObj.zh} ×${vObj.mult}</span>` : ''}
          </div>
          <div class="muted" style="font-size:13px;margin-top:8px">
            第 ${last.card.stage} 阶 · ${last.card.eraZh} · ${last.card.affZh.join('/')} · ${last.card.traitZh} · 当前产出 <b style="color:var(--good)">+${fmtNum(engine.getCardRate(last.card.id))} ${last.card.resZh}/秒</b>
          </div>
        </div>
      `;
      document.getElementById('btnCloseStage').onclick = closeStage;
      return;
    }

    const doubledAny = s.results.some(r => r.doubled);
    modal.innerHTML = `
      <div class="stage-head">
        <h3>✨ 进化合成成功！${s.results.length > 1 ? `（共合成 ×${s.results.length}）` : ''}${doubledAny ? ' · ✦ 星辉双产 ×2！' : ''}</h3>
        <button class="primary" id="btnCloseStage">收进图鉴</button>
      </div>
      <div class="evo-stage-row">
        <div class="evo-result-card" id="evoResultCard">
          ${renderTcgCardHtml(bestRes.card, { variant: bestRes.variant, isNew: s.results.some(r => r.isNew), clickable: false, eager: true })}
        </div>
      </div>
      <div style="text-align:center">
        <div style="font-size:17px;font-weight:800">${escapeHtml(last.card.zh)} <span class="muted" style="font-weight:500">${escapeHtml(last.card.name)}</span></div>
        <div class="muted" style="font-size:13px;margin-top:4px">
          第 ${last.card.stage} 阶 · ${last.card.eraZh} · 当前产出 <b style="color:var(--good)">+${fmtNum(engine.getCardRate(last.card.id))} ${last.card.resZh}/秒</b>
        </div>
      </div>
    `;
    const resEl = document.getElementById('evoResultCard');
    if (resEl && !isTextMode()) {
      setTimeout(() => {
        celebrateRarePull(resEl, {
          stage: Math.max(4, bestRes.card.stage),
          variant: bestRes.variant,
          color: bestRes.card.color,
          onBurst: () => sfx.firework(bestRes.card.stage >= 6 ? 1.25 : 0.9),
        });
      }, 90);
    }
    document.getElementById('btnCloseStage').onclick = closeStage;
  }
}

function closeStage() {
  destroyTear();
  clearAllFx();
  ui.stageSession = null;
  document.getElementById('stageOverlay').classList.add('hidden');
  renderCurrentTab();
  updateLiveMetrics();
}

// ---- 视图 3：合成进化 ----
function renderEvolveView() {
  const main = document.getElementById('mainView');
  const stageBtns = ['all', 2, 3, 4, 5, 6, 7, 8, 9, 10].map(s => {
    const label = s === 'all' ? '全部阶段' : `${s}阶 ${engine.tierByStage[s].eraZh}`;
    return `<button class="pill ${ui.evolveStage === s ? 'active' : ''}" data-evo-stage="${s}">${label}</button>`;
  }).join('');

  const recipes = engine.data.cards
    .filter(c => c.recipe)
    .filter(c => ui.evolveStage === 'all' || c.stage === ui.evolveStage)
    .map(c => engine.getRecipeStatus(c.id))
    .filter(st => !ui.evolveOnlyReady || st.canCraft);

  recipes.sort((a, b) =>
    (b.canCraft ? 1 : 0) - (a.canCraft ? 1 : 0) ||
    b.progress - a.progress ||
    a.card.stage - b.card.stage
  );

  const cardsHtml = recipes.length ? recipes.map(st => {
    const c = st.card;
    const locked = !engine.isDiscovered(c.id);
    const haveTarget = engine.getTotalCopies(c.id);
    const cost = st.costs[0];
    const [p1, p2] = st.parents;
    const pct = Math.round(st.progress * 100);

    const ingHtml = p => {
      const pLocked = !engine.isDiscovered(p.id);
      return `
        <div class="ing-slot ${p.ok ? 'ok' : 'lack'}" data-inspect="${p.id}" title="点击查看亲代获取方式">
          <div class="ing-thumb ${pLocked ? 'locked' : ''}" style="--rc:${p.card.color}">${imgTag(p.card)}</div>
          <div class="ing-info">
            <div class="ing-name">${pLocked ? `？？？(${p.card.rarity})` : p.card.zh}</div>
            <div class="ing-cnt ${p.ok ? 'ok' : 'lack'}">${p.have} / ${p.need} 张${p.busy > 0 ? ` <span class="muted">(派${p.busy})</span>` : ''}</div>
            ${!p.ok ? `<div class="ing-src">${p.busy > 0 ? '派遣锁定中(可召回)' : getCardSourceHint(p.card)}</div>` : ''}
          </div>
        </div>
      `;
    };

    return `
      <div class="evo-card ${st.canCraft ? 'ready' : ''}" data-evo-id="${c.id}">
        <div class="evo-top">
          <div class="evo-thumb ${locked ? 'locked' : ''}" style="--rc:${c.color}" data-inspect="${c.id}">
            ${imgTag(c)}
          </div>
          <div style="min-width:0;flex:1">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <span class="badge rarity" style="--rc:${c.color}">${c.rarity}</span>
              <b>${locked ? `未发现 · 第 ${c.stage} 阶` : c.zh}</b>
              <span class="muted" style="font-size:12px">已持有 ×${haveTarget}</span>
            </div>
            <div class="muted" style="font-size:12px;margin-top:3px">
              ${c.eraZh} · ${c.affZh.join('/')} · 基础产出 <span class="mono" style="color:var(--good)">${fmtNum(c.rate)} ${c.resZh}/s</span>
            </div>
          </div>
          <span class="mono muted" data-evo-prog-txt style="font-size:12px;font-weight:700">${pct}%</span>
        </div>

        <div class="evo-progress"><i data-evo-prog style="width:${pct}%"></i></div>

        <div class="evo-ingredients">
          ${ingHtml(p1)}
          <div class="muted" style="font-weight:800">+</div>
          ${ingHtml(p2)}
        </div>

        <div class="evo-foot">
          <div class="evo-cost ${cost.ok ? 'ok' : 'lack'}" data-evo-cost>
            消耗：${fmtNum(cost.need)} ${cost.zh} <span class="muted" data-evo-have>（现有 ${fmtNum(cost.have)}）</span>
          </div>
          <div style="display:flex;gap:6px">
            <button class="${st.canCraft ? 'good' : ''}" data-craft="${c.id}" data-times="1" ${st.canCraft ? '' : 'disabled'}>
              合成进化
            </button>
            ${st.maxTimes > 1 ? `
              <button class="primary" data-craft="${c.id}" data-times="${Math.min(st.maxTimes, 5)}" style="padding:8px 10px;font-size:12px">
                ×${Math.min(st.maxTimes, 5)}
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }).join('') : `<div class="box muted" style="text-align:center;padding:36px">当前筛选条件下没有可合成的配方。先去开卡包或挂机积攒资源吧！</div>`;

  const evoEval = engine.getBoardEvaluation();
  const bonusTags = [];
  if (evoEval.synthCostDiscount > 0) bonusTags.push(`🔥熔火省材 -${Math.round(evoEval.synthCostDiscount * 100)}%`);
  if (evoEval.astralDoubleChance > 0) bonusTags.push(`✦星辉双产 ${Math.round(evoEval.astralDoubleChance * 100)}%`);

  main.innerHTML = `
    <div class="panel-header">
      <div>
        <h2>基因合成与演化</h2>
        <div class="panel-sub">按「可合成 → 完成度降序」智能排序；系统自动优先消耗普通卡，派遣中的卡已锁定保护${bonusTags.length ? ` · <b style="color:var(--gold)">${bonusTags.join(' / ')}</b>` : ''}</div>
      </div>
      <button class="pill ${ui.evolveOnlyReady ? 'active' : ''}" id="btnOnlyReady">
        ${ui.evolveOnlyReady ? '✓ 仅看当前可合成' : '仅看当前可合成'} (${engine.getCraftableCount()})
      </button>
    </div>

    <div class="filters">
      <div class="pill-group">${stageBtns}</div>
    </div>

    <div class="evo-list">${cardsHtml}</div>
  `;

  document.getElementById('btnOnlyReady').onclick = () => {
    ui.evolveOnlyReady = !ui.evolveOnlyReady;
    renderEvolveView();
  };
  main.querySelectorAll('[data-evo-stage]').forEach(btn => {
    btn.onclick = () => {
      const v = btn.dataset.evoStage;
      ui.evolveStage = v === 'all' ? 'all' : Number(v);
      renderEvolveView();
    };
  });
  main.querySelectorAll('[data-inspect]').forEach(el => {
    el.onclick = () => openCardDetail(el.dataset.inspect);
  });
  main.querySelectorAll('[data-craft]').forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.craft;
      const times = Number(btn.dataset.times || 1);
      const st = engine.getRecipeStatus(id);
      if (st.willConsumeRareVariant) {
        if (!confirm('当前普通卡数量不足，此次合成将消耗稀有变体（闪光/变异/原初），同时会大幅提高进化产物的变体概率。确定继续吗？')) {
          return;
        }
      }
      try {
        const parentCards = st.parents.slice(0, 2).map(p => p.card);
        const results = engine.evolveCard(id, times);
        ui.stageSession = {
          type: 'evolve',
          phase: (!isTextMode() && parentCards.length >= 2) ? 'merging' : 'reveal',
          parents: parentCards,
          results,
        };
        if (ui.stageSession.phase === 'reveal') sfx.evolve(st.card.stage);
        renderStageModal();
        updateLiveMetrics();
        renderEvolveView();
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  });
}

// ---- 视图 4：物种图鉴 ----
function renderCodexView() {
  const main = document.getElementById('mainView');
  main.innerHTML = `
    <div class="codex-stats" id="codexStats"></div>
    <div class="filters" style="justify-content:space-between">
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
        <input class="search-input" id="codexSearch" placeholder="搜索中文/英文/稀有度…" value="${escapeHtml(ui.codexSearch)}">
        <select class="select-input" id="codexSort">
          <option value="stage" ${ui.codexSort === 'stage' ? 'selected' : ''}>排序：按阶段</option>
          <option value="rate" ${ui.codexSort === 'rate' ? 'selected' : ''}>排序：按产出 ↓</option>
          <option value="qty" ${ui.codexSort === 'qty' ? 'selected' : ''}>排序：按张数 ↓</option>
          <option value="rarity" ${ui.codexSort === 'rarity' ? 'selected' : ''}>排序：按稀有度 ↓</option>
        </select>
        <div class="pill-group" id="codexOwnGroup"></div>
      </div>
      <button id="btnBatchRecycle" title="严格保留每张卡的挂机份数与下游配方最大单次需求 + 1，绝不误拆闪光/变异/原初变体">♻ 一键提纯多余普通卡</button>
    </div>
    <div class="filters"><div class="pill-group" id="codexStageGroup"></div></div>
    <div class="filters"><div class="pill-group" id="codexAffGroup"></div></div>
    <div class="codex-grid" id="codexGrid"></div>
  `;

  document.getElementById('codexSearch').addEventListener('input', e => {
    ui.codexSearch = e.target.value;
    renderCodexGrid();
  });
  document.getElementById('codexSort').addEventListener('change', e => {
    ui.codexSort = e.target.value;
    sfx.click();
    renderCodexGrid();
  });
  document.getElementById('btnBatchRecycle').addEventListener('click', () => {
    const preview = engine.getBatchRecyclePreview();
    if (preview.totalCards <= 0) {
      toast('当前没有可安全提纯的多余普通卡', 'warn');
      return;
    }
    const gainedStr = formatRewardText(preview.gained);
    if (!confirm(`确认提纯 ${preview.totalCards} 张多余普通卡？\n预计返还：${gainedStr}\n\n（已自动保留产出份数与下游合成所需张数，绝不消耗闪光/变异/原初变体）`)) {
      return;
    }
    const res = engine.batchRecycleSurplus();
    sfx.recycle();
    burstElement(document.getElementById('btnBatchRecycle'), { color: ['#34d399', '#38bdf8', '#fde68a'], count: 26, speed: 4.5 });
    toast(`成功提纯 ${res.totalCards} 张多余普通卡：${formatRewardText(res.gained)}`, 'good');
    renderCodexGrid();
    updateLiveMetrics();
  });

  renderCodexGrid();
}

function renderCodexGrid() {
  const statsEl = document.getElementById('codexStats');
  if (!statsEl) return;

  const summary = engine.getCollectionSummary();
  const affCounts = engine.getAffinityCounts();
  const preview = engine.getBatchRecyclePreview();

  statsEl.innerHTML = `
    <div class="stat-mini"><div class="k">图鉴完成度</div><div class="v">${summary.discovered} / ${summary.total} <span class="muted" style="font-size:12px">(${((summary.discovered / summary.total) * 100).toFixed(1)}%)</span></div></div>
    <div class="stat-mini"><div class="k">当前持有卡牌总数</div><div class="v">${summary.totalCopies}</div></div>
    <div class="stat-mini"><div class="k">闪光 / 变异 / 原初</div><div class="v" style="font-size:15px">${summary.variantHits.shiny} / ${summary.variantHits.mutant} / ${summary.variantHits.primal}</div></div>
    <div class="stat-mini"><div class="k">谱系最高加成</div><div class="v" style="color:var(--good)">+${Math.max(...Object.values(affCounts)) * 3}%</div></div>
  `;

  const btnBatch = document.getElementById('btnBatchRecycle');
  if (btnBatch) {
    if (preview.totalCards > 0) {
      btnBatch.disabled = false;
      btnBatch.className = 'good';
      btnBatch.textContent = `♻ 一键提纯 ${preview.totalCards} 张 (${formatRewardText(preview.gained)})`;
    } else {
      btnBatch.disabled = true;
      btnBatch.className = '';
      btnBatch.textContent = '♻ 暂无多余普通卡';
    }
  }

  const ownGroup = document.getElementById('codexOwnGroup');
  ownGroup.innerHTML = [
    ['all', '全部'],
    ['discovered', '已发现'],
    ['locked', '未发现'],
    ['variant', '含稀有变体'],
  ].map(([k, lbl]) => `<button class="pill ${ui.codexOwn === k ? 'active' : ''}" data-cx-own="${k}">${lbl}</button>`).join('');
  ownGroup.querySelectorAll('[data-cx-own]').forEach(b => {
    b.onclick = () => { ui.codexOwn = b.dataset.cxOwn; sfx.click(); renderCodexGrid(); };
  });

  const stageGroup = document.getElementById('codexStageGroup');
  stageGroup.innerHTML = ['all', ...engine.data.tiers.map(t => t.stage)].map(s => {
    if (s === 'all') return `<button class="pill ${ui.codexStage === 'all' ? 'active' : ''}" data-cx-stage="all">全部 (${summary.discovered}/${summary.total})</button>`;
    const t = engine.tierByStage[s];
    const st = summary.byStage[s];
    return `<button class="pill ${ui.codexStage === s ? 'active' : ''}" data-cx-stage="${s}">${s}阶 ${t.rarity} (${st.discovered}/${st.total})</button>`;
  }).join('');
  stageGroup.querySelectorAll('[data-cx-stage]').forEach(b => {
    b.onclick = () => { ui.codexStage = b.dataset.cxStage === 'all' ? 'all' : Number(b.dataset.cxStage); sfx.click(); renderCodexGrid(); };
  });

  const affGroup = document.getElementById('codexAffGroup');
  affGroup.innerHTML = ['all', ...engine.data.affinities.map(a => a.id)].map(a => {
    if (a === 'all') return `<button class="pill ${ui.codexAff === 'all' ? 'active' : ''}" data-cx-aff="all">全部谱系</button>`;
    const aff = engine.affById[a];
    const bonus = affCounts[a] * 3;
    return `<button class="pill ${ui.codexAff === a ? 'active' : ''}" data-cx-aff="${a}" style="border-color:${ui.codexAff === a ? AFF_COLORS[a] : ''}">${aff.zh} +${bonus}%</button>`;
  }).join('');
  affGroup.querySelectorAll('[data-cx-aff]').forEach(b => {
    b.onclick = () => { ui.codexAff = b.dataset.cxAff; sfx.click(); renderCodexGrid(); };
  });

  const q = ui.codexSearch.trim().toLowerCase();
  const list = engine.data.cards.filter(c => {
    if (ui.codexStage !== 'all' && c.stage !== ui.codexStage) return false;
    if (ui.codexAff !== 'all' && !c.aff.includes(ui.codexAff)) return false;
    const disc = engine.isDiscovered(c.id);
    if (ui.codexOwn === 'discovered' && !disc) return false;
    if (ui.codexOwn === 'locked' && disc) return false;
    if (ui.codexOwn === 'variant') {
      const e = engine.getEntry(c.id);
      if (!e || ((e.shiny || 0) + (e.mutant || 0) + (e.primal || 0) === 0)) return false;
    }
    if (q) {
      const hay = `${c.zh} ${c.name} ${c.eraZh} ${c.rarity}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (ui.codexSort === 'rate') {
    list.sort((a, b) => engine.getCardRate(b.id, affCounts) - engine.getCardRate(a.id, affCounts) || b.rate - a.rate);
  } else if (ui.codexSort === 'qty') {
    list.sort((a, b) => engine.getTotalCopies(b.id) - engine.getTotalCopies(a.id) || a.stage - b.stage);
  } else if (ui.codexSort === 'rarity') {
    list.sort((a, b) => b.stage - a.stage || b.rate - a.rate);
  } else {
    list.sort((a, b) => a.stage - b.stage || a.id.localeCompare(b.id));
  }

  const grid = document.getElementById('codexGrid');
  grid.innerHTML = list.length ? list.map(c => {
    const locked = !engine.isDiscovered(c.id);
    return isTextMode()
      ? `<div>${renderTcgCardHtml(c, { locked, showQty: true })}</div>`
      : `<div style="aspect-ratio:0.72">${renderTcgCardHtml(c, { locked, showQty: true })}</div>`;
  }).join('') : `<div class="box muted" style="grid-column:1/-1;text-align:center;padding:36px">没有匹配当前筛选条件的物种。</div>`;

  grid.querySelectorAll('[data-card-id]').forEach(el => {
    el.onclick = () => openCardDetail(el.dataset.cardId);
  });
}

// ---- 卡牌详情弹窗 ----
function openCardDetail(cardId) {
  const card = engine.cardById[cardId];
  if (!card) return;
  const locked = !engine.isDiscovered(cardId);
  const entry = engine.getEntry(cardId);
  const best = engine.getBestOwnedVariant(cardId);
  const affMult = engine.getCardAffinityMultiplier(card);
  const realRate = engine.getCardRate(cardId);
  const overlay = document.getElementById('detailOverlay');
  const box = document.getElementById('detailModal');
  box.style.maxWidth = '';
  box.style.width = '';

  const dropPacks = engine.data.packs.filter(p => p.odds[card.rarity]).map(p => `${p.zh} (${(p.odds[card.rarity] * 100).toFixed(p.odds[card.rarity] < 0.01 ? 1 : 0)}%)`);
  const nodeHtml = (c, extra = '', isCurrent = false) => {
    const cLocked = !engine.isDiscovered(c.id);
    if (isCurrent) {
      return `<div class="lineage-node current ${cLocked ? 'locked' : ''}" style="--rc:${c.color}">${imgTag(c)}<span><b>${cLocked ? '？？？' : c.zh}</b></span></div>`;
    }
    return `<button class="lineage-node ${cLocked ? 'locked' : ''}" style="--rc:${c.color}" data-jump-card="${c.id}">${imgTag(c)}<span>${cLocked ? `${c.rarity} ???` : c.zh}${extra}</span></button>`;
  };

  const parentsHtml = card.recipe
    ? card.recipe.parents.map(p => {
        const pc = engine.cardById[p.id];
        return nodeHtml(pc, ` (${engine.getTotalCopies(p.id)}/${p.copies})`);
      }).join('')
    : '<span class="muted" style="font-size:12px">原始分子</span>';

  const usedByHtml = card.usedBy.length
    ? card.usedBy.map(uid => nodeHtml(engine.cardById[uid])).join('')
    : '<span class="muted" style="font-size:12px">终极形态</span>';

  const variantsText = entry ? VARIANT_ORDER.map(v => `${engine.variantById[v].zh} ×${entry[v] || 0}`).join(' · ') : '尚未持有';
  const recycleVal = engine.getRecycleValue(cardId);
  const canRecycleOne = (entry?.normal || 0) > 1;
  const safeKeep = engine.getSafeKeepCount(cardId);

  box.className = 'detail-modal';
  box.innerHTML = `
    ${isTextMode() ? '' : `
      <div class="detail-card-wrap">
        ${renderTcgCardHtml(card, { locked, showQty: true, clickable: false, eager: true })}
      </div>
    `}
    <div class="detail-meta">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
        <div>
          <h3>${locked ? `未发现物种（${card.rarity} ${card.eraZh}）` : `${escapeHtml(card.zh)} <span class="muted" style="font-size:14px;font-weight:500">${escapeHtml(card.name)}</span>`}</h3>
          <div class="muted" style="font-size:12px">第 ${card.stage} 阶 · ${card.eraZh} · ${card.rarity} ${card.rarityZh}</div>
        </div>
        <button class="ghost" id="btnCloseDetail">✕</button>
      </div>

      <dl class="kv-list">
        <dt>所属谱系</dt><dd>${card.affZh.join(' / ')}（当前谱系加成 ×${affMult.toFixed(2)}）</dd>
        <dt>特性定位</dt><dd>${card.traitZh} · <span class="role-badge">${TRAIT_ROLES[card.trait]?.role || ''}</span> <span class="muted" style="font-size:12px">${TRAIT_ROLES[card.trait]?.short || ''}</span></dd>
        <dt>当前实际产出</dt><dd style="color:var(--good)">${best ? `+${fmtNum(realRate)} ${card.resZh}/秒（${engine.isOnBoard(cardId) ? '生态盘主力100%+' : '仓库闲置15%'} · 变体：${engine.variantById[best].zh} ×${engine.variantById[best].mult}）` : '0/秒（当前持有 0 张）'}</dd>
        <dt>持有变体</dt><dd class="mono" style="font-size:12px">${variantsText}${engine.getBusyCount(cardId) > 0 ? `（派遣锁定 ×${engine.getBusyCount(cardId)}）` : ''}</dd>
        <dt>开包来源</dt><dd style="font-size:12px">${dropPacks.length ? dropPacks.join('、') : '仅通过合成进化获得（不可开包）'}</dd>
      </dl>

      <div style="margin-top:10px">
        <div class="muted" style="font-size:12px">进化谱系链（点击节点跳转）：</div>
        <div class="lineage-flow">
          <div class="lineage-col">${parentsHtml}</div>
          <span class="lineage-arrow">→</span>
          ${nodeHtml(card, '', true)}
          <span class="lineage-arrow">→</span>
          <div class="lineage-col">${usedByHtml}</div>
        </div>
      </div>

      <div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">
        ${engine.getTotalCopies(cardId) > 0 ? (engine.isOnBoard(cardId)
          ? `<button class="danger" id="btnDetailToggleBoard">从生态盘下阵</button>`
          : `<button class="good" id="btnDetailToggleBoard">上阵到生态盘</button>`) : ''}
        ${card.recipe ? `<button class="primary" id="btnGoEvolve">前往第 ${card.stage} 阶合成页面</button>` : ''}
        ${canRecycleOne ? `<button id="btnRecycleOne" title="安全批量提纯保留线：${safeKeep} 张">♻ 提纯 1 张多余普通卡 (+${fmtNum(recycleVal.amount)} ${recycleVal.zh})</button>` : ''}
      </div>
    </div>
  `;

  overlay.classList.remove('hidden');
  document.getElementById('btnCloseDetail').onclick = () => overlay.classList.add('hidden');
  box.querySelectorAll('[data-jump-card]').forEach(btn => {
    btn.onclick = () => openCardDetail(btn.dataset.jumpCard);
  });
  const goEvo = document.getElementById('btnGoEvolve');
  if (goEvo) {
    goEvo.onclick = () => {
      overlay.classList.add('hidden');
      ui.evolveStage = card.stage;
      ui.evolveOnlyReady = false;
      switchTab('evolve');
    };
  }
  const btnToggleBoard = document.getElementById('btnDetailToggleBoard');
  if (btnToggleBoard) {
    btnToggleBoard.onclick = () => {
      try {
        if (engine.isOnBoard(cardId)) {
          engine.unequipCard(cardId);
          toast(`已将「${card.zh}」移至仓库（15% 背景产出，可派遣）`, '');
        } else {
          engine.equipCard(cardId);
          toast(`已将「${card.zh}」上阵到生态盘！`, 'good');
        }
        updateLiveMetrics();
        if (ui.tab === 'eco') renderEcoView();
        openCardDetail(cardId);
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  }
  const btnRec = document.getElementById('btnRecycleOne');
  if (btnRec) {
    btnRec.onclick = () => {
      try {
        const res = engine.recycleCard(cardId, 1, 'normal');
        sfx.recycle();
        toast(`已提纯 1 张「${card.zh}」普通卡：+${fmtNum(res.total)} ${res.zh}`, 'good');
        updateLiveMetrics();
        if (ui.tab === 'codex') renderCodexGrid();
        openCardDetail(cardId);
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  }
}

// ---- 好友分享送卡包弹窗 ----
function openShareModal() {
  const overlay = document.getElementById('detailOverlay');
  const box = document.getElementById('detailModal');
  box.className = 'share-modal';
  box.style.maxWidth = '';
  box.style.width = '';

  const st = engine.getReferralStatus();
  const baseUrl = `${location.origin}${location.pathname}`;
  const shareUrl = buildShareLink(baseUrl, st.myCode, isTextMode());
  const copyText = buildShareCopyText(shareUrl, st.myCode, engine.getCollectionSummary().discovered);
  const canWebShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';
  const defaultInvInput = ui.pendingRefCode && !st.claimedInviterCode && ui.pendingRefCode !== st.myCode ? ui.pendingRefCode : '';

  const handleDailyShareTrigger = sourceEl => {
    const res = engine.claimDailyShareReward();
    if (res.granted) {
      sfx.milestone();
      if (sourceEl && !isTextMode()) {
        burstElement(sourceEl, { color: ['#fbbf24', '#34d399', '#38bdf8', '#ffffff'], count: 36, speed: 5.5 });
      }
      toast(`🎁 每日首次分享成功！已赠送 ${res.packZh} 免费券 ×1`, 'gold');
      updateLiveMetrics();
      if (ui.tab === 'packs') renderPacksView();
    }
  };

  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:12px">
      <div>
        <h3 style="margin:0;font-size:19px">🎁 好友分享送卡包</h3>
        <div class="muted" style="font-size:12px;margin-top:2px">每日分享立送 1 张卡包券 · 好友打开领 2 券 + 高能诱变剂 · 核销好友回执再享 1/3/5/10 阶梯大奖</div>
      </div>
      <button class="ghost" id="btnCloseShare">✕</button>
    </div>

    <div class="box" style="margin-bottom:12px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <div>
          <span class="muted" style="font-size:12px">我的专属邀请码：</span>
          <b class="mono" style="font-size:17px;color:var(--gold)">${escapeHtml(st.myCode)}</b>
        </div>
        <span class="badge ${st.canClaimDailyShare ? 'new' : ''}">${st.canClaimDailyShare ? '今日分享可领 +1 券' : '今日分享奖励已领'}</span>
      </div>
      <input class="form-input mono" id="shareLinkBox" value="${escapeHtml(shareUrl)}" readonly style="font-size:12px;margin-bottom:8px">
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="${st.canClaimDailyShare ? 'gold' : 'primary'}" id="btnCopyShareLink">📋 复制链接${st.canClaimDailyShare ? '并领今日卡包' : ''}</button>
        <button id="btnCopyShareText">📝 复制分享文案</button>
        ${canWebShare ? `<button id="btnNativeShare">📱 呼起系统分享</button>` : ''}
      </div>
    </div>

    <div class="box" style="margin-bottom:12px">
      <h4 style="margin:0 0 6px;font-size:14px">🎟️ 受邀好友领新人大礼包（原始汤券 ×2 + 高能诱变剂 ×1 + 150 RNA）</h4>
      ${st.claimedInviterCode ? `
        <div class="muted" style="font-size:12px;margin-bottom:6px">
          ✅ 已绑定邀请码 <b class="mono">${escapeHtml(st.claimedInviterCode)}</b>。请把下方「好友回执码」发给邀请你的人核销领包：
        </div>
        <textarea class="share-code-box" id="myAckBox" readonly>${escapeHtml(st.myAckCode)}</textarea>
        <div style="margin-top:8px">
          <button class="good" id="btnCopyMyAck">📋 复制我的回执码发给好友</button>
        </div>
      ` : `
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <input class="form-input mono" id="inpInviterCode" placeholder="输入好友邀请码，例如 EVO-7K4M9P" value="${escapeHtml(defaultInvInput)}" style="flex:1;min-width:180px">
          <button class="gold" id="btnRedeemInvite" style="flex-shrink:0">立领新人礼包</button>
        </div>
      `}
    </div>

    <div class="box">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <h4 style="margin:0;font-size:14px">✨ 核销好友回执 & 阶梯卡包奖励</h4>
        <span class="mono muted" style="font-size:12px">已核销好友：<b>${st.verifiedCount}</b> / ${st.maxVerified}</span>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
        <input class="form-input mono" id="inpFriendAck" placeholder="粘贴好友发来的 EVO2-ACK- 回执码，每核销 1 位立送 1 张卡包券 + 诱变剂" style="flex:1;min-width:200px;font-size:11.5px">
        <button class="primary" id="btnRedeemAck" style="flex-shrink:0">核销领卡包</button>
      </div>
      <div class="ref-ms-grid">
        ${st.milestones.map(m => `
          <div class="ref-ms-card ${m.claimed ? 'claimed' : m.claimable ? 'claimable' : ''}">
            <div style="font-weight:800;font-size:13px">${m.count} 位好友</div>
            <div class="muted" style="font-size:11px;line-height:1.35">${escapeHtml(m.label)}</div>
            <div style="margin-top:auto">
              ${m.claimable
                ? `<button class="gold" data-claim-ref-ms="${m.count}" style="width:100%;padding:4px 8px;font-size:11.5px">领取</button>`
                : `<span class="mono muted" style="font-size:11px">${m.claimed ? '✅ 已领取' : m.progress}</span>`}
            </div>
          </div>
        `).join('')}
      </div>
      ${st.verifiedFriends.length ? `
        <div class="muted" style="font-size:11.5px;margin-top:10px">
          已核销：${st.verifiedFriends.map(f => `${escapeHtml(f.friendName)}(${escapeHtml(f.friendCode)})`).join('、')}
        </div>
      ` : ''}
      <div class="muted" style="font-size:11px;margin-top:10px;line-height:1.45">
        说明：当前为纯静态防刷模式，每日分享立得 1 券，邀请好友通过 FNV 校验回执码核销（上限 ${st.maxVerified} 人）；后续接入 Cloudflare Workers 后打开邀请链接即可服务端全自动记账发奖。
      </div>
    </div>
  `;

  overlay.classList.remove('hidden');
  document.getElementById('btnCloseShare').onclick = () => overlay.classList.add('hidden');

  document.getElementById('btnCopyShareLink').onclick = async e => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast('专属分享链接已复制！', 'good');
    } catch {
      document.getElementById('shareLinkBox')?.select();
      toast('请按 Ctrl+C 复制选中链接', '');
    }
    handleDailyShareTrigger(e.currentTarget);
    openShareModal();
  };
  document.getElementById('btnCopyShareText').onclick = async e => {
    try {
      await navigator.clipboard.writeText(copyText);
      toast('分享文案已复制，可直接发微信/QQ/Discord！', 'good');
    } catch {
      prompt('复制以下分享文案：', copyText);
    }
    handleDailyShareTrigger(e.currentTarget);
    openShareModal();
  };
  const btnNative = document.getElementById('btnNativeShare');
  if (btnNative) {
    btnNative.onclick = async e => {
      try {
        await navigator.share({ title: '进化卡包 · Evolve Cards', text: copyText, url: shareUrl });
        handleDailyShareTrigger(e.currentTarget);
        openShareModal();
      } catch {
        // user cancelled share sheet
      }
    };
  }
  const btnRedeemInv = document.getElementById('btnRedeemInvite');
  if (btnRedeemInv) {
    btnRedeemInv.onclick = () => {
      const code = document.getElementById('inpInviterCode')?.value || '';
      try {
        const meta = getPlayerMeta();
        engine.redeemInviteCode(code, meta.playerName);
        ui.pendingRefCode = '';
        sfx.milestone();
        toast('新人礼包已到账：原始汤券 ×2 + 高能诱变剂 ×1 + 150 RNA！', 'gold');
        updateLiveMetrics();
        if (ui.tab === 'packs') renderPacksView();
        openShareModal();
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  }
  const btnCopyAck = document.getElementById('btnCopyMyAck');
  if (btnCopyAck) {
    btnCopyAck.onclick = async () => {
      try {
        await navigator.clipboard.writeText(st.myAckCode);
        toast('回执码已复制，发给邀请你的好友核销领卡包吧！', 'good');
      } catch {
        document.getElementById('myAckBox')?.select();
        toast('请按 Ctrl+C 复制选中回执码', '');
      }
    };
  }
  document.getElementById('btnRedeemAck').onclick = () => {
    const raw = document.getElementById('inpFriendAck')?.value || '';
    try {
      const res = engine.redeemFriendAck(raw);
      sfx.milestone();
      toast(`核销成功！来自「${res.friend.friendName}」：获 ${res.rewardPackZh}券×1 + ${MUTAGEN_DEFS[res.rewardMutagen]?.name || ''}×1`, 'gold');
      updateLiveMetrics();
      if (ui.tab === 'packs') renderPacksView();
      openShareModal();
    } catch (err) {
      toast(err.message, 'warn');
    }
  };
  box.querySelectorAll('[data-claim-ref-ms]').forEach(btn => {
    btn.onclick = () => {
      try {
        const def = engine.claimReferralMilestone(btn.dataset.claimRefMs);
        sfx.milestone();
        toast(`已领取邀请里程碑奖励：${def.label}`, 'gold');
        updateLiveMetrics();
        if (ui.tab === 'packs') renderPacksView();
        openShareModal();
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  });
}

// ---- 账号弹窗（注册 / 登录 / 切号 / 跨端同步口令） ----
function openAccountModal(initialMode = null) {
  const overlay = document.getElementById('detailOverlay');
  const box = document.getElementById('detailModal');
  const user = accountMgr.getCurrentUser();
  const syncMode = accountMgr.getSyncMode();
  const accounts = accountMgr.listAccounts();
  if (initialMode) ui.accountMode = initialMode;
  else if (!user && ui.accountMode !== 'register' && ui.accountMode !== 'sync') ui.accountMode = 'login';

  box.className = 'account-modal';
  box.style.maxWidth = '';
  box.style.width = '';

  const headerHtml = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:12px">
      <div>
        <h3 style="margin:0;font-size:19px">${user ? `${user.avatar} 账号中心：${escapeHtml(user.nickname)}` : '👤 账号与存档同步'}</h3>
        <div class="muted" style="font-size:12px;margin-top:2px">${escapeHtml(syncMode.label)}</div>
      </div>
      <div style="display:flex;gap:6px;align-items:center">
        <button class="gold" id="btnAccOpenShare" style="font-size:12px;padding:5px 10px">🎁 分享领卡包</button>
        <button class="ghost" id="btnCloseAccount">✕</button>
      </div>
    </div>
  `;

  if (user) {
    const syncCode = accountMgr.exportSyncPassport(engine.state);
    const summary = engine.getCollectionSummary();
    box.innerHTML = `
      ${headerHtml}
      <div class="box" style="margin-bottom:14px">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <div>
            <div><b>${escapeHtml(user.nickname)}</b> <span class="muted mono" style="font-size:12px">@${escapeHtml(user.username)}</span></div>
            <div class="muted" style="font-size:12px">图鉴 ${summary.discovered}/${summary.total} · 已开 ${engine.state.stats.packsOpened} 包 · 已进化 ${engine.state.stats.evolutions} 次</div>
          </div>
          <button class="danger" id="btnLogoutAcc">退出到游客</button>
        </div>
        <div style="margin-top:12px">
          <div class="muted" style="font-size:12px;margin-bottom:6px">修改昵称 / 头像：</div>
          <div style="display:flex;gap:8px;margin-bottom:8px">
            <input class="form-input" id="editNick" value="${escapeHtml(user.nickname)}" maxlength="20">
            <button class="primary" id="btnSaveProfile" style="flex-shrink:0">保存</button>
          </div>
          <div class="avatar-grid">
            ${AVATAR_CHOICES.map(av => `<button class="avatar-btn ${user.avatar === av ? 'active' : ''}" data-pick-av="${av}">${av}</button>`).join('')}
          </div>
        </div>
      </div>

      <div class="box">
        <h4 style="margin:0 0 6px;font-size:14px">🔁 跨设备同步口令（EVO2）</h4>
        <div class="muted" style="font-size:12px;margin-bottom:8px">复制口令到手机或另一台电脑导入，即可完整带走当前账号的卡牌、资源、保底与里程碑进度。</div>
        <textarea class="sync-code-box" id="syncExportBox" readonly>${escapeHtml(syncCode)}</textarea>
        <div style="display:flex;gap:8px;margin:8px 0 14px">
          <button class="good" id="btnCopySync">复制我的同步口令</button>
        </div>
        <div class="muted" style="font-size:12px;margin-bottom:6px">或者粘贴同步口令覆盖恢复当前账号存档：</div>
        <textarea class="sync-code-box" id="syncImportBox" placeholder="粘贴 EVO2- 开头的同步口令…"></textarea>
        <div style="margin-top:8px">
          <button id="btnApplySync">从口令恢复进度</button>
        </div>
      </div>
    `;

    overlay.classList.remove('hidden');
    document.getElementById('btnCloseAccount').onclick = () => overlay.classList.add('hidden');
    document.getElementById('btnAccOpenShare').onclick = () => { sfx.click(); openShareModal(); };
    document.getElementById('btnLogoutAcc').onclick = () => {
      accountMgr.logout();
      toast('已切回游客存档（你的账号进度已安全保留）', '');
      reloadEngineForCurrentAccount();
      overlay.classList.add('hidden');
    };
    box.querySelectorAll('[data-pick-av]').forEach(b => {
      b.onclick = () => {
        try {
          accountMgr.updateProfile({ avatar: b.dataset.pickAv });
          syncAccountButton();
          openAccountModal();
        } catch (err) {
          toast(err.message, 'warn');
        }
      };
    });
    document.getElementById('btnSaveProfile').onclick = () => {
      try {
        accountMgr.updateProfile({ nickname: document.getElementById('editNick').value });
        toast('昵称已更新', 'good');
        syncAccountButton();
        openAccountModal();
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
    document.getElementById('btnCopySync').onclick = async () => {
      try {
        await navigator.clipboard.writeText(syncCode);
        toast('同步口令已复制到剪贴板', 'good');
      } catch {
        document.getElementById('syncExportBox').select();
        toast('请按 Ctrl+C 复制选中口令', '');
      }
    };
    document.getElementById('btnApplySync').onclick = () => {
      const code = document.getElementById('syncImportBox').value;
      try {
        const res = accountMgr.importSyncPassport(code);
        engine.importSave(JSON.stringify(res.save));
        toast('同步口令导入成功，已恢复进度！', 'good');
        reloadEngineForCurrentAccount();
        overlay.classList.add('hidden');
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
    return;
  }

  // 游客模式：登录 / 注册 / 口令恢复
  box.innerHTML = `
    ${headerHtml}
    <div class="nav-tabs" style="margin-bottom:14px">
      <button class="nav-tab ${ui.accountMode === 'login' ? 'active' : ''}" data-acc-mode="login">登录账号</button>
      <button class="nav-tab ${ui.accountMode === 'register' ? 'active' : ''}" data-acc-mode="register">注册新账号</button>
      <button class="nav-tab ${ui.accountMode === 'sync' ? 'active' : ''}" data-acc-mode="sync">口令恢复</button>
    </div>
    ${ui.accountMode === 'login' ? `
      <form id="accLoginForm">
        <div class="form-field"><label for="loginUser">用户名</label><input class="form-input" id="loginUser" autocomplete="username" placeholder="输入注册用户名" required></div>
        <div class="form-field"><label for="loginPass">密码</label><input class="form-input" id="loginPass" type="password" autocomplete="current-password" placeholder="输入密码" required></div>
        <button class="primary" type="submit" style="width:100%">登录并加载该账号存档</button>
      </form>
      ${accounts.length ? `
        <div style="margin-top:14px">
          <div class="muted" style="font-size:12px;margin-bottom:6px">本机已注册账号（点选填入用户名）：</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            ${accounts.map(a => `<button class="pill" data-fill-user="${escapeHtml(a.username)}">${a.avatar} ${escapeHtml(a.nickname)}</button>`).join('')}
          </div>
        </div>
      ` : ''}
    ` : ui.accountMode === 'register' ? `
      <form id="accRegForm">
        <div class="form-field"><label for="regUser">用户名（3–16 位字母/数字/下划线/中文）</label><input class="form-input" id="regUser" autocomplete="username" placeholder="例如 evo_player" required></div>
        <div class="form-field"><label for="regNick">显示昵称（选填）</label><input class="form-input" id="regNick" autocomplete="nickname" placeholder="默认与用户名一致"></div>
        <div class="form-field"><label for="regPass">密码（至少 6 位，本地加盐 SHA-256 哈希存储）</label><input class="form-input" id="regPass" type="password" autocomplete="new-password" placeholder="设置登录密码" minlength="6" required></div>
        <div class="form-field">
          <label>选择头像</label>
          <div class="avatar-grid">
            ${AVATAR_CHOICES.map(av => `<button type="button" class="avatar-btn ${ui.selectedAvatar === av ? 'active' : ''}" data-reg-av="${av}">${av}</button>`).join('')}
          </div>
        </div>
        <label style="display:flex;align-items:center;gap:8px;font-size:12px;margin-bottom:14px;cursor:pointer">
          <input type="checkbox" id="regBindGuest" checked>
          <span>同时继承当前游客模式下的卡牌和资源进度</span>
        </label>
        <button class="good" type="submit" style="width:100%">创建账号并登录</button>
      </form>
    ` : `
      <div class="muted" style="font-size:12px;margin-bottom:8px">粘贴从其他设备导出的 <span class="mono">EVO2-</span> 同步口令，可直接恢复到当前游客存档：</div>
      <textarea class="sync-code-box" id="guestSyncBox" placeholder="粘贴 EVO2- 开头的同步口令…"></textarea>
      <button class="primary" id="btnGuestSyncImport" style="width:100%;margin-top:10px">导入到当前存档</button>
    `}
  `;

  overlay.classList.remove('hidden');
  document.getElementById('btnCloseAccount').onclick = () => overlay.classList.add('hidden');
  document.getElementById('btnAccOpenShare').onclick = () => { sfx.click(); openShareModal(); };
  box.querySelectorAll('[data-acc-mode]').forEach(btn => {
    btn.onclick = () => openAccountModal(btn.dataset.accMode);
  });
  box.querySelectorAll('[data-fill-user]').forEach(btn => {
    btn.onclick = () => {
      const inp = document.getElementById('loginUser');
      if (inp) inp.value = btn.dataset.fillUser;
    };
  });
  box.querySelectorAll('[data-reg-av]').forEach(btn => {
    btn.onclick = () => {
      ui.selectedAvatar = btn.dataset.regAv;
      box.querySelectorAll('[data-reg-av]').forEach(b => b.classList.toggle('active', b === btn));
    };
  });

  const loginForm = document.getElementById('accLoginForm');
  if (loginForm) {
    loginForm.onsubmit = async e => {
      e.preventDefault();
      try {
        const u = await accountMgr.login({
          username: document.getElementById('loginUser').value,
          password: document.getElementById('loginPass').value,
        });
        toast(`欢迎回来，${u.nickname}！`, 'good');
        reloadEngineForCurrentAccount();
        overlay.classList.add('hidden');
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  }

  const regForm = document.getElementById('accRegForm');
  if (regForm) {
    regForm.onsubmit = async e => {
      e.preventDefault();
      try {
        engine.save();
        const u = await accountMgr.register({
          username: document.getElementById('regUser').value,
          nickname: document.getElementById('regNick').value,
          password: document.getElementById('regPass').value,
          avatar: ui.selectedAvatar,
          bindGuestSave: document.getElementById('regBindGuest').checked,
        });
        toast(`注册成功，已登录为 ${u.nickname}！`, 'good');
        reloadEngineForCurrentAccount();
        overlay.classList.add('hidden');
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  }

  const btnGuestSync = document.getElementById('btnGuestSyncImport');
  if (btnGuestSync) {
    btnGuestSync.onclick = () => {
      try {
        const res = accountMgr.importSyncPassport(document.getElementById('guestSyncBox').value);
        engine.importSave(JSON.stringify(res.save));
        toast('同步口令已成功导入到当前游客存档！', 'good');
        reloadEngineForCurrentAccount();
        overlay.classList.add('hidden');
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  }
}

// ---- 视图 5：面板、里程碑、存档与调速测试 ----
function renderStatsView() {
  const main = document.getElementById('mainView');
  const affCounts = engine.getAffinityCounts();
  const affTotals = Object.fromEntries(engine.data.affinities.map(a => [a.id, 0]));
  for (const c of engine.data.cards) {
    for (const a of c.aff) affTotals[a]++;
  }

  const topCards = engine.data.cards
    .map(c => ({ card: c, rate: engine.getCardRate(c.id, affCounts) }))
    .filter(x => x.rate > 0)
    .sort((a, b) => b.rate - a.rate)
    .slice(0, 8);

  const milestones = engine.getMilestonesStatus();
  const claimedCount = milestones.filter(m => m.claimed).length;
  const user = accountMgr.getCurrentUser();

  main.innerHTML = `
    <div class="panel-header">
      <div>
        <h2>挂机面板、里程碑与原型调速</h2>
        <div class="panel-sub">实时查看谱系加成、产出排行、10 项演化里程碑，并使用调速器验证中后期节奏</div>
      </div>
      <button class="primary" id="btnOpenAccountPanel">${user ? `${user.avatar} 管理账号 (${escapeHtml(user.nickname)})` : '👤 注册/登录账号'}</button>
    </div>

    <div class="stats-grid">
      <div class="box" style="grid-column: 1 / -1">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:10px;flex-wrap:wrap">
          <h3 style="margin:0;font-size:15px">🎯 演化里程碑（已领取 ${claimedCount} / ${milestones.length}）</h3>
        </div>
        <div>
          ${milestones.map(m => `
            <div class="mile-row ${m.claimed ? 'claimed' : ''}">
              <div style="min-width:0">
                <div><b>${escapeHtml(m.title)}</b> <span class="muted" style="font-size:12px">${escapeHtml(m.desc)}</span></div>
                <div class="muted" style="font-size:12px">进度：<span class="mono">${m.progressText}</span> · 奖励：<span class="mono" style="color:var(--gold)">${formatRewardText(m.reward)}</span></div>
              </div>
              <div style="flex-shrink:0">
                ${m.claimable
                  ? `<button class="gold" data-claim-mile="${m.id}">领取奖励</button>`
                  : m.claimed
                    ? `<span class="badge" style="background:var(--good);color:#0b0e14">已领取</span>`
                    : `<span class="badge">进行中</span>`}
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="box">
        <h3 style="margin:0 0 10px;font-size:15px">6 大谱系收集加成（每物种 +3%）</h3>
        ${engine.data.affinities.map(a => `
          <div class="aff-row">
            <span><b style="color:${AFF_COLORS[a.id]}">● ${a.zh}</b> <span class="muted">(${affCounts[a.id]} / ${affTotals[a.id]} 物种)</span></span>
            <span class="mono" style="color:var(--good);font-weight:700">+${affCounts[a.id] * 3}%</span>
          </div>
        `).join('')}
      </div>

      <div class="box">
        <h3 style="margin:0 0 10px;font-size:15px">当前主力产出卡牌（Top 8）</h3>
        ${topCards.length ? topCards.map(x => `
          <div class="aff-row" style="cursor:pointer" data-inspect="${x.card.id}">
            <span><span class="badge rarity" style="--rc:${x.card.color}">${x.card.rarity}</span> ${x.card.zh}</span>
            <span class="mono" style="color:var(--good)">+${fmtNum(x.rate)} ${x.card.resZh}/s</span>
          </div>
        `).join('') : '<div class="muted">暂无产出卡牌，先去开一包吧！</div>'}
      </div>

      <div class="box">
        <h3 style="margin:0 0 10px;font-size:15px">⚡ 原型调速与测试工具</h3>
        <div class="muted" style="font-size:12px;margin-bottom:10px">仅用于试玩与验证后期合成节奏，可随时切回 1× 正常速度</div>
        <div class="pill-group" style="margin-bottom:12px">
          ${[1, 5, 20, 100].map(sp => `<button class="pill ${engine.state.speed === sp ? 'active' : ''}" data-set-speed="${sp}">${sp}× 速度</button>`).join('')}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px">
          <button data-grant="rna" data-amt="1000">+1K RNA</button>
          <button data-grant="dna" data-amt="5000">+5K DNA</button>
          <button data-grant="atp" data-amt="15000">+15K ATP</button>
          <button data-grant="biomass" data-amt="40000">+40K 生物质</button>
          <button id="btnResetFree">重置免费包冷却</button>
        </div>
        <label style="display:flex;align-items:center;gap:8px;font-size:12px;cursor:pointer">
          <input type="checkbox" id="chkUnlockPacks" ${engine.state.unlockAllPacks ? 'checked' : ''}>
          <span>解锁全部卡包（测试用，跳过阶段前置条件）</span>
        </label>
      </div>

      <div class="box">
        <h3 style="margin:0 0 10px;font-size:15px">存档管理（当前：${user ? escapeHtml(user.nickname) : '游客'} · 每 5 秒自动保存）</h3>
        <div class="muted" style="font-size:12px;margin-bottom:10px">
          已开包 ${engine.state.stats.packsOpened} 次 · 累计抽卡 ${engine.state.stats.cardsPulled} 张 · 进化 ${engine.state.stats.evolutions} 次 · 提纯 ${engine.state.stats.recycled || 0} 张 · 离线上限 12 小时
        </div>
        <div class="muted" style="font-size:12px;margin-bottom:10px">
          🏺 基因遗物 <b style="color:var(--gold)">${engine.state.relics.length}/8</b> · ☄️ 试炼胜场 <b>${engine.state.stats.trialsWon || 0}</b> · 🗼 爬塔最高 <b>第 ${engine.state.bestTowerFloor || 0}/10 层</b> · 🧪 诱变剂库存 <b>${engine.getTotalMutagens()}</b>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          <button id="btnExport">复制存档 JSON</button>
          <button id="btnImport">导入存档</button>
          <button class="danger" id="btnResetSave">清空当前存档</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('btnOpenAccountPanel').onclick = () => openAccountModal();
  main.querySelectorAll('[data-claim-mile]').forEach(btn => {
    btn.onclick = () => handleClaimMilestone(btn.dataset.claimMile, btn);
  });
  main.querySelectorAll('[data-inspect]').forEach(el => {
    el.onclick = () => openCardDetail(el.dataset.inspect);
  });
  main.querySelectorAll('[data-set-speed]').forEach(btn => {
    btn.onclick = () => {
      engine.state.speed = Number(btn.dataset.setSpeed);
      engine.save();
      toast(`已切换挂机流速至 ${engine.state.speed}×`, 'gold');
      renderStatsView();
      updateLiveMetrics();
    };
  });
  main.querySelectorAll('[data-grant]').forEach(btn => {
    btn.onclick = () => {
      const k = btn.dataset.grant;
      const amt = Number(btn.dataset.amt);
      engine.state.res[k] = (engine.state.res[k] || 0) + amt;
      engine.save();
      toast(`已发放 +${fmtNum(amt)} ${engine.resById[k].zh}`, 'good');
      updateLiveMetrics();
    };
  });
  document.getElementById('btnResetFree').onclick = () => {
    engine.state.freePackAt.soup = 0;
    engine.save();
    toast('原始汤免费卡包冷却已重置', 'good');
    updateLiveMetrics();
  };
  document.getElementById('chkUnlockPacks').onchange = e => {
    engine.state.unlockAllPacks = e.target.checked;
    engine.save();
    toast(e.target.checked ? '已开启测试模式：全部卡包已解锁' : '已恢复正常逐阶解锁条件', 'gold');
    updateLiveMetrics();
  };
  document.getElementById('btnExport').onclick = async () => {
    try {
      await navigator.clipboard.writeText(engine.exportSave());
      toast('存档 JSON 已复制到剪贴板', 'good');
    } catch {
      prompt('复制以下存档 JSON：', engine.exportSave());
    }
  };
  document.getElementById('btnImport').onclick = () => {
    const raw = prompt('粘贴之前导出的存档 JSON：');
    if (!raw) return;
    try {
      engine.importSave(raw);
      toast('存档导入成功！', 'good');
      buildResBar();
      renderStatsView();
      updateLiveMetrics();
    } catch (err) {
      toast('导入失败：' + err.message, 'warn');
    }
  };
  document.getElementById('btnResetSave').onclick = () => {
    if (!confirm('确定清空当前账号/游客的全部卡牌、资源和统计进度重新开始吗？')) return;
    engine.reset();
    toast('已重置存档', 'warn');
    buildResBar();
    renderStatsView();
    updateLiveMetrics();
  };
}

// ---- 离线收益弹窗 ----
function showOfflineModal(rep) {
  if (!rep) return;
  const overlay = document.getElementById('detailOverlay');
  const box = document.getElementById('detailModal');
  box.className = 'box';
  box.style.maxWidth = '460px';
  box.style.width = '100%';
  const items = Object.entries(rep.gained).map(([k, v]) => `
    <div class="aff-row">
      <span>${engine.resById[k].zh}</span>
      <span class="mono" style="color:var(--good);font-weight:700">+${fmtNum(v)}</span>
    </div>
  `).join('');
  const offExpHtml = rep.completedOffline > 0
    ? `<div class="aff-row" style="color:var(--gold);font-weight:700"><span>🧭 离线完成派遣</span><span>${rep.completedOffline} 个可领</span></div>`
    : '';
  box.innerHTML = `
    <h3 style="margin:0 0 6px">⏳ 欢迎回来！离线挂机收益</h3>
    <div class="muted" style="font-size:12px;margin-bottom:12px">
      离线结算时长：${fmtDuration(rep.seconds * 1000)}${rep.capped ? `（已达 ${rep.capHours || 12} 小时上限）` : ''}
    </div>
    ${offExpHtml}
    ${items}
    <div style="margin-top:16px;text-align:right">
      <button class="primary" id="btnOkOffline">全部收下</button>
    </div>
  `;
  overlay.classList.remove('hidden');
  document.getElementById('btnOkOffline').onclick = () => {
    box.style.maxWidth = '';
    overlay.classList.add('hidden');
  };
}

// ---- 视图：演化试炼（二期：大灭绝编年史 + 食物链肉鸽爬塔 + 永久基因遗物） ----
function stopBattleReplay() {
  if (battleReplayTimer) {
    clearTimeout(battleReplayTimer);
    battleReplayTimer = null;
  }
}

function formatMutagenSummary(mutMap) {
  return Object.entries(mutMap || {})
    .filter(([, n]) => n > 0)
    .map(([mid, n]) => `${MUTAGEN_DEFS[mid]?.icon || '🧪'} ${MUTAGEN_DEFS[mid]?.name || mid} ×${n}`)
    .join(' · ');
}

function renderTrialsView() {
  const main = document.getElementById('mainView');
  const ownedRelics = new Set(engine.state.relics || []);
  const squadStats = engine.getSquadStats();
  const squadAffs = new Set(squadStats.flatMap(u => u.aff));
  const squadSynergies = getSquadSynergies(squadStats);
  const squadPower = squadStats.reduce((s, u) => s + u.power, 0);
  const tw = engine.getTowerSnapshot();

  const relicBarHtml = `
    <div class="relic-bar">
      ${RELIC_LIST.map(rel => {
        const owned = ownedRelics.has(rel.id);
        const bossName = BOSS_BY_ID[rel.bossId]?.name || '';
        return `
          <div class="relic-chip ${owned ? 'owned' : ''}" style="--rc:${rel.color}" title="${escapeHtml(rel.summary)}">
            <span class="relic-icon">${owned ? rel.icon : '🔒'}</span>
            <div style="min-width:0">
              <div class="relic-name">${owned ? escapeHtml(rel.name) : '未解锁遗物'}</div>
              <div class="relic-desc">${owned ? escapeHtml(rel.summary) : `首通「${escapeHtml(bossName)}」获得`}</div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  const squadSlotsHtml = [];
  for (let i = 0; i < MAX_SQUAD_SIZE; i++) {
    const u = squadStats[i];
    if (u) {
      const card = engine.cardById[u.id];
      const vObj = engine.variantById[u.variant];
      const hpRatio = tw && tw.hpRatios?.[u.id] !== undefined ? tw.hpRatios[u.id] : 1;
      squadSlotsHtml.push(`
        <div class="squad-slot" style="--rc:${u.color}" data-remove-squad="${u.id}" title="点击移出小队">
          <div class="squad-slot-top">
            ${isTextMode() ? '' : `<div class="squad-thumb">${imgTag(card)}</div>`}
            <div style="min-width:0">
              <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(u.zh)}</div>
              <div class="muted" style="font-size:10px">${u.rarity} · ${u.roleTag}${u.variant !== 'normal' ? ` · ${vObj.zh}` : ''}</div>
            </div>
          </div>
          <div class="mono" style="font-size:10.5px;display:flex;justify-content:space-between">
            <span>❤${u.hp}</span>
            <span>⚔${u.atk}</span>
          </div>
          ${tw ? `<div class="squad-hp-mini ${hpRatio < 0.35 ? 'low' : ''}"><i style="width:${Math.round(hpRatio * 100)}%"></i></div>` : ''}
          <div class="muted" style="font-size:10px">${card.affZh.join('/')} · ${u.skillName}</div>
        </div>
      `);
    } else {
      squadSlotsHtml.push(`
        <div class="squad-slot empty" data-open-squad-picker="1">
          <div style="font-size:18px;font-weight:700">＋</div>
          <div>点击编入 (${i + 1}/5)</div>
        </div>
      `);
    }
  }

  const squadPanelHtml = `
    <div class="squad-panel">
      <div class="eco-section-bar" style="margin-bottom:4px">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <b style="font-size:15px">⚔️ 试炼出战小队（${squadStats.length}/${MAX_SQUAD_SIZE}）</b>
          <span class="mono" style="color:var(--gold);font-weight:800">战力 ${fmtNum(squadPower)}</span>
          ${squadSynergies.map(s => `<span class="rogue-buff-pill" style="--rc:${s.color}" title="${escapeHtml(s.summary)}">${s.icon} ${s.name}(${s.count})</span>`).join('')}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="primary" id="btnAutoSquad">✨ 智能配队</button>
          <button id="btnEditSquad">手动选卡</button>
          ${squadStats.length ? `<button class="ghost" id="btnClearSquad">清空</button>` : ''}
        </div>
      </div>
      <div class="squad-grid">${squadSlotsHtml.join('')}</div>
    </div>
  `;

  let bodyHtml = '';
  const showSquadAndRelics = ui.trialsSub === 'boss' || ui.trialsSub === 'tower';
  const achievements = engine.getAchievementsStatus();
  const unlockedBadgesCount = achievements.filter(a => a.unlocked).length;

  if (ui.trialsSub === 'boss') {
    const clearedSet = new Set(engine.state.clearedBosses || []);
    const sweepMeta = engine.getBossDailySweepInfo(EXTINCTION_BOSSES[0].id);
    bodyHtml = `
      <div class="daily-info-strip">
        <span>🛡️ 每日扫荡限制：每只 Boss 每日第 1 次全额奖励，第 2–3 次 20% 资源（无诱变剂），第 4 次起为免费练习。</span>
        <span class="mono" style="color:var(--gold)">今日扫荡诱变剂：${sweepMeta.mutagenDropsToday} / ${sweepMeta.mutagenCap}</span>
      </div>
      <div class="boss-grid">
        ${EXTINCTION_BOSSES.map(b => {
          const cleared = clearedSet.has(b.id);
          const sweepInfo = engine.getBossDailySweepInfo(b.id);
          const relic = RELIC_LIST.find(r => r.id === b.relicId);
          const counterChips = b.counterAffs.map(aid => {
            const aff = engine.affById[aid];
            const matched = squadAffs.has(aid);
            return `<span class="counter-chip ${matched ? 'matched' : ''}">${matched ? '✓ ' : ''}${aff?.zh || aid}</span>`;
          }).join('');
          const firstRes = formatRewardText(b.firstRewards.res);
          const firstMut = formatMutagenSummary(b.firstRewards.mutagens);
          const firstTicket = b.firstRewards.ticketPackId ? `🎟️ ${engine.packById[b.firstRewards.ticketPackId]?.zh || b.firstRewards.ticketPackId}券×1` : '';
          const repRes = formatRewardText(b.repeatRewards.res);
          const repMut = b.repeatRewards.mutagen ? `${MUTAGEN_DEFS[b.repeatRewards.mutagen]?.name || b.repeatRewards.mutagen}×1` : '';
          return `
            <div class="boss-card ${cleared ? 'cleared' : ''}" style="--bc:${b.color}">
              <div class="boss-head">
                <div>
                  <div class="boss-title"><span>${b.icon}</span><span>${escapeHtml(b.name)}</span></div>
                  <div class="muted" style="font-size:11px">建议第 ${b.stage} 阶 · ${escapeHtml(b.era)}</div>
                </div>
                <span class="badge ${cleared ? '' : 'rarity'}" style="${cleared ? 'background:var(--good);color:#0b0e14' : `--rc:${b.color}`}">${cleared ? '已首通' : `S${b.stage}`}</span>
              </div>
              <div class="boss-stats">
                <span>❤ 生命 ${fmtNum(b.maxHp)}</span>
                <span>⚔ 攻击 ${fmtNum(b.atk)}</span>
              </div>
              <div style="font-size:12px;color:var(--text-dim);line-height:1.45">${escapeHtml(b.mechanicDesc)}</div>
              <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center">
                <span class="muted" style="font-size:11px">克制谱系：</span>${counterChips}
              </div>
              <div class="boss-reward-box">
                ${cleared ? `
                  <div><b>今日扫荡：</b><span style="color:${sweepInfo.nextMult === 1 ? 'var(--good)' : sweepInfo.nextMult > 0 ? 'var(--gold)' : 'var(--text-dim)'}">${sweepInfo.nextLabel}</span></div>
                  <div class="muted">${sweepInfo.nextMult === 1 ? `${repRes}${sweepInfo.canDropMutagen ? ` · ${repMut}` : ' · 日诱变剂已满'}` : sweepInfo.nextMult > 0 ? `预计约 ${formatRewardText(Object.fromEntries(Object.entries(b.repeatRewards.res).map(([k, v]) => [k, Math.max(1, Math.round(v * 0.2))])))}` : '可随时练习配队与冲击成就'}</div>
                  <div class="muted">遗物已获：${relic ? `${relic.icon} ${relic.name}` : '—'}</div>
                ` : `
                  <div><b>首通遗物：</b><span style="color:var(--gold);font-weight:700">${relic ? `${relic.icon} ${relic.name}（${relic.summary}）` : '—'}</span></div>
                  <div><b>首通物资：</b><span class="mono" style="color:var(--good)">${firstRes}</span>${firstMut ? ` · ${firstMut}` : ''}${firstTicket ? ` · ${firstTicket}` : ''}</div>
                `}
              </div>
              <div class="boss-actions">
                <button data-counter-boss="${b.id}">克制配队</button>
                <button class="${cleared ? (sweepInfo.nextMult > 0 ? 'good' : 'ghost') : 'primary'}" data-fight-boss="${b.id}">${cleared ? (sweepInfo.nextMult > 0 ? '扫荡重战' : '练习挑战') : '发起挑战'}</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else if (ui.trialsSub === 'tower') {
    const claimedFloorsToday = engine.getTowerDailyClaimedFloors();
    const dailyTowerNote = `<div class="daily-info-strip"><span>🛡️ 反压阶保护已开启（按指数战力与队内最高阶动态定阶）；每层每日首通领奖（今日已领 ${claimedFloorsToday.length}/10 层：${claimedFloorsToday.length ? claimedFloorsToday.sort((a, b) => a - b).join(', ') : '无'}），重复挑战仍可冲层刷新纪录与解锁成就。</span></div>`;
    // 食物链肉鸽爬塔（10 层）
    if (!tw) {
      bodyHtml = `
        ${dailyTowerNote}
        <div class="tower-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
            <div>
              <h3 style="margin:0;font-size:18px">🗼 食物链肉鸽爬塔（共 10 层）</h3>
              <div class="muted" style="font-size:12.5px;margin-top:4px">
                每层战胜捕食者即刻落袋资源与定向诱变剂，并可从 <b>3 项基因突变</b> 中选择 1 项强化本轮小队！第 5 / 10 层额外掉落免费卡包券。
              </div>
            </div>
            <span class="badge" style="font-size:12px;padding:4px 10px">历史最高：第 ${engine.state.bestTowerFloor || 0} / 10 层</span>
          </div>
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
            <button class="gold" id="btnStartTower">🗼 使用当前小队开始爬塔</button>
            <span class="muted" style="font-size:12px">敌人强度将按队内战力连续指数匹配（可随时撤离保留全部已获奖励）。</span>
          </div>
        </div>
      `;
    } else if (tw.status === 'won' || tw.status === 'lost') {
      const bankedRes = formatRewardText(tw.bankedRes || {});
      const bankedMut = formatMutagenSummary(tw.bankedMutagens || {});
      const bankedTk = Object.entries(tw.bankedTickets || {})
        .filter(([, n]) => n > 0)
        .map(([pid, n]) => `🎟️ ${engine.packById[pid]?.zh || pid}券 ×${n}`).join(' · ');
      bodyHtml = `
        ${dailyTowerNote}
        <div class="tower-panel">
          <h3 style="margin:0">${tw.status === 'won' ? '🏆 恭喜登顶第 10 层食物链顶点！' : `本轮爬塔结束（止步第 ${tw.floor} 层 · 已通关 ${tw.clearedFloors} 层）`}</h3>
          <div class="boss-reward-box">
            <div><b>本轮已落袋资源：</b><span class="mono" style="color:var(--good)">${bankedRes || '暂无'}</span></div>
            <div><b>本轮已获诱变剂：</b>${bankedMut || '暂无'}</div>
            ${bankedTk ? `<div><b>本轮已获卡包券：</b>${bankedTk}</div>` : ''}
          </div>
          <div style="display:flex;gap:10px">
            <button class="gold" id="btnRestartTower">再来一轮</button>
            <button class="ghost" id="btnCloseTowerSummary">返回爬塔首页</button>
          </div>
        </div>
      `;
    } else {
      const activeBuffPills = (tw.buffs || []).map(bid => {
        const bd = ROGUE_BUFF_BY_ID[bid];
        return bd ? `<span class="rogue-buff-pill" style="--rc:${bd.color}" title="${escapeHtml(bd.desc)}">${bd.icon} ${bd.name}</span>` : '';
      }).join('');
      const enemy = tw.enemy;
      bodyHtml = `
        ${dailyTowerNote}
        <div class="tower-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
            <div>
              <h3 style="margin:0">🗼 食物链爬塔 · 进度第 ${tw.clearedFloors} / ${tw.maxFloor} 层 <span class="muted mono" style="font-size:12px">（敌定阶 ${tw.refStage}）</span></h3>
              <div class="muted" style="font-size:12px">已通关层奖励已实时入账，幸存保底 25% 血、阵亡 15% 血进入下层</div>
            </div>
            <button class="danger" id="btnAbandonTower">撤离并结束本轮</button>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
            <span class="muted" style="font-size:12px">本轮已获突变：</span>
            ${activeBuffPills || '<span class="muted" style="font-size:12px">暂无（通层后 3 选 1）</span>'}
          </div>

          ${tw.status === 'choose_buff' ? `
            <div>
              <div style="font-weight:800;margin-bottom:10px;color:var(--gold)">✨ 第 ${tw.clearedFloors} 层胜利！请选择 1 项基因突变强化小队：</div>
              <div class="rogue-choices">
                ${(tw.pendingChoices || []).map(bid => {
                  const bd = ROGUE_BUFF_BY_ID[bid];
                  if (!bd) return '';
                  return `
                    <button class="rogue-card" style="--rc:${bd.color}" data-pick-buff="${bd.id}">
                      <div style="font-size:16px;font-weight:800">${bd.icon} ${escapeHtml(bd.name)}</div>
                      <div class="muted" style="font-size:12.5px;line-height:1.45">${escapeHtml(bd.desc)}</div>
                      <div style="margin-top:auto;font-size:12px;font-weight:700;color:${bd.color}">点击选择此突变 →</div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          ` : enemy ? `
            <div class="tower-enemy-card ${enemy.isBoss ? 'is-boss' : ''}" style="--bc:${enemy.color}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
                <div>
                  <div style="font-size:17px;font-weight:800">${enemy.icon} ${escapeHtml(enemy.name)}</div>
                  <div class="muted" style="font-size:12px;margin-top:2px">${escapeHtml(enemy.mechanicDesc)}</div>
                </div>
                <span class="badge ${enemy.isBoss ? 'new' : ''}">${claimedFloorsToday.includes(enemy.floor) ? '今日已领奖' : enemy.isBoss ? '首领层' : `第 ${enemy.floor} 层`}</span>
              </div>
              <div class="boss-stats" style="margin:10px 0">
                <span>❤ 生命 ${fmtNum(enemy.maxHp)}</span>
                <span>⚔ 攻击 ${fmtNum(enemy.atk)}</span>
                <span>克制：${enemy.counterAffs.map(a => engine.affById[a]?.zh || a).join('/')}</span>
              </div>
              <div class="boss-reward-box" style="margin-bottom:12px">
                ${claimedFloorsToday.includes(enemy.floor)
                  ? '<span class="muted">今日已领取过本层奖励，可继续通关刷新纪录与解锁成就。</span>'
                  : `<b>通层奖励：</b><span class="mono" style="color:var(--good)">+${fmtNum(enemy.rewardResAmt)} ${engine.resById[enemy.rewardRes]?.zh || enemy.rewardRes}</span> · ${MUTAGEN_DEFS[enemy.rewardMutagen]?.icon || '🧪'} ${MUTAGEN_DEFS[enemy.rewardMutagen]?.name || enemy.rewardMutagen} ×1${enemy.rewardTicketPackId ? ` · 🎟️ ${engine.packById[enemy.rewardTicketPackId]?.zh || enemy.rewardTicketPackId}券×1` : ''}`}
              </div>
              <button class="${enemy.isBoss ? 'gold' : 'primary'}" id="btnFightTowerFloor">⚔️ 迎战第 ${enemy.floor} 层</button>
            </div>
          ` : ''}
        </div>
      `;
    }
  } else if (ui.trialsSub === 'daily') {
    const { challenge: ch, state: dc } = engine.getDailyChallengeStatus();
    if (ui.dailySquadDate !== ch.dateKey) {
      ui.dailySquadDate = ch.dateKey;
      const poolIds = new Set(ch.pool.map(c => c.id));
      ui.dailySquad = (dc.bossSquad || []).filter(id => poolIds.has(id)).slice(0, MAX_SQUAD_SIZE);
      if (!ui.dailySquad.length) {
        // 默认预选 5 张含克制谱系的公平试炼卡，打开就能一键开打
        const counters = ch.pool.filter(c => c.aff.some(a => ch.boss.counterAffs.includes(a)));
        const rest = ch.pool.filter(c => !counters.includes(c));
        ui.dailySquad = [...counters, ...rest].slice(0, MAX_SQUAD_SIZE).map(c => c.id);
      }
    }
    const pMeta = getPlayerMeta();
    const lb = engine.getDailyLeaderboard(pMeta.playerId);
    const totalGrade = getScoreGrade(dc.bestTotal || 0);
    const selectedSet = new Set(ui.dailySquad);

    bodyHtml = `
      <div class="daily-hero">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <h3 style="margin:0;font-size:18px">🏆 每日公平试炼 · ${escapeHtml(ch.dateKey)} (UTC+8)</h3>
              <span class="badge" style="background:${totalGrade.color};color:#0b0e14">当前评级 ${totalGrade.grade}</span>
            </div>
            <div class="muted" style="font-size:12px;margin-top:4px">
              全员共用当日确定性种子与 12 张 <b>S4 归一化无遗物试炼卡池</b>，纯拼配队克制与词缀应对！
            </div>
          </div>
          <div class="daily-score-boxes">
            <div class="daily-score-mini"><span>每日 Boss</span><b class="mono">${dc.bossBest || 0}</b></div>
            <div class="daily-score-mini"><span>速通塔(3层)</span><b class="mono">${dc.towerBest || 0}</b></div>
            <div class="daily-score-mini total"><span>今日总分</span><b class="mono" style="color:${totalGrade.color}">${dc.bestTotal || 0}</b></div>
          </div>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <span class="muted" style="font-size:12px">今日灾厄：<b>${ch.boss.icon} ${escapeHtml(ch.boss.shortName)}</b>（克制：${ch.boss.counterAffs.map(a => engine.affById[a]?.zh || a).join('/')}）</span>
          ${ch.affixes.map(af => `<span class="affix-pill" style="--ac:${af.color}" title="${escapeHtml(af.desc)}">${af.icon} ${escapeHtml(af.name)}：${escapeHtml(af.desc)}</span>`).join('')}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <span style="font-size:12.5px;font-weight:700">当日公平试炼卡池（点击选择 5 张出战：${ui.dailySquad.length}/5）</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="ghost" id="btnDailyAutoPick">✨ 自动克制配队</button>
            <button class="primary" id="btnPlayDailyBoss" ${ui.dailySquad.length ? '' : 'disabled'}>⚔️ 挑战每日 Boss${dc.bossRewarded ? '（冲分）' : '（首胜奖）'}</button>
            <button class="gold" id="btnPlayDailyTower" ${ui.dailySquad.length ? '' : 'disabled'}>🗼 挑战 3 层速通塔${dc.towerRewarded ? '（冲分）' : '（首通券）'}</button>
          </div>
        </div>

        <div class="daily-pool-grid">
          ${ch.pool.map(c => {
            const sel = selectedSet.has(c.id);
            const isCounter = c.aff.some(a => ch.boss.counterAffs.includes(a));
            return `
              <button class="daily-pool-card ${sel ? 'selected' : ''}" style="--rc:${c.color}" data-pick-daily="${c.id}">
                <div style="display:flex;align-items:center;gap:7px;min-width:0">
                  ${isTextMode() ? '' : `<div class="squad-thumb">${imgTag(c)}</div>`}
                  <div style="min-width:0;text-align:left">
                    <div style="font-weight:700;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(c.zh)}</div>
                    <div class="muted" style="font-size:10px">${c.affZh.join('/')} · ${c.traitZh}${isCounter ? ' · <span style="color:var(--good)">克</span>' : ''}</div>
                  </div>
                </div>
                <span class="mono" style="font-size:11px;font-weight:700;color:${sel ? 'var(--good)' : 'var(--text-mute)'}">${sel ? '✓' : '＋'}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="daily-lb-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
          <div>
            <h3 style="margin:0;font-size:16px">📊 今日确定性种子排行榜（${escapeHtml(ch.dateKey)}）</h3>
            <div class="muted" style="font-size:11.5px;margin-top:2px">纯静态模式说明：含 6 支固定种子 NPC 模拟基准队、本机多账号与已重放验真的好友战绩码（非全服权威榜，后续接入 Cloudflare Workers 可一键升级全服榜）。</div>
          </div>
          <button class="good" id="btnCopyReceipt" ${dc.bestTotal > 0 ? '' : 'disabled'}>📋 复制我的战绩码</button>
        </div>

        <div class="lb-list">
          <div class="lb-row lb-head">
            <span>#</span><span>玩家 / 阵容</span><span>来源</span><span>Boss</span><span>速通塔</span><span>总分</span>
          </div>
          ${lb.map(row => {
            const g = getScoreGrade(row.totalScore);
            return `
              <div class="lb-row ${row.isSelf ? 'self' : row.source === 'friend' ? 'friend' : 'npc'}">
                <span class="mono" style="font-weight:800">${row.rank <= 3 ? ['🥇', '🥈', '🥉'][row.rank - 1] : row.rank}</span>
                <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(row.avatar || '👤')} <b>${escapeHtml(row.playerName)}</b>${row.badgeIcon ? ` <span title="佩戴徽章">${row.badgeIcon}</span>` : ''}</span>
                <span><span class="lb-tag ${row.isSelf ? 'self' : row.source}">${escapeHtml(row.tag)}</span></span>
                <span class="mono">${row.bossScore}</span>
                <span class="mono">${row.towerScore}</span>
                <span class="mono" style="font-weight:800;color:${g.color}">${row.totalScore} (${g.grade})</span>
              </div>
            `;
          }).join('')}
        </div>

        <div class="receipt-bar">
          <input class="form-input" id="inpFriendReceipt" placeholder="粘贴好友的 EVO2-SCORE- 战绩码，本地将重放验证分数真伪后加入榜单…">
          <button class="primary" id="btnImportReceipt" style="flex-shrink:0">验分导入 PK</button>
        </div>
      </div>
    `;
  } else {
    // 12 枚试炼成就徽章
    const ms = engine.getBadgeMilestonesStatus();
    bodyHtml = `
      <div class="badge-ms-bar">
        <div style="font-weight:800;font-size:14px">🎖️ 徽章收集里程碑（已解锁 ${unlockedBadgesCount} / ${achievements.length}）</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          ${ms.map(m => `
            <div class="badge-ms-chip ${m.claimed ? 'claimed' : m.claimable ? 'claimable' : ''}">
              <span><b>${m.count} 枚</b> · ${escapeHtml(m.label)}</span>
              ${m.claimable
                ? `<button class="gold" data-claim-badge-ms="${m.count}" style="padding:3px 9px;font-size:11px">领取</button>`
                : `<span class="mono muted" style="font-size:11px">${m.claimed ? '已领' : m.progress}</span>`}
            </div>
          `).join('')}
        </div>
      </div>
      <div class="badges-grid">
        ${achievements.map(a => `
          <div class="badge-card ${a.unlocked ? 'unlocked' : ''} ${a.equipped ? 'equipped' : ''}" style="--bc:${a.color}">
            <div style="display:flex;align-items:center;gap:10px">
              <div class="badge-card-icon">${a.unlocked ? a.icon : '🔒'}</div>
              <div style="min-width:0">
                <div style="font-weight:800;font-size:14px">${escapeHtml(a.name)}${a.equipped ? ' <span class="badge new">佩戴中</span>' : ''}</div>
                <div class="muted" style="font-size:11.5px;margin-top:2px">${escapeHtml(a.desc)}</div>
              </div>
            </div>
            <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;gap:6px">
              <span class="muted" style="font-size:11px">称号：<b>${escapeHtml(a.title)}</b></span>
              ${a.unlocked
                ? `<button class="${a.equipped ? 'ghost' : 'primary'}" data-equip-badge="${a.equipped ? '' : a.id}" style="padding:4px 10px;font-size:11.5px">${a.equipped ? '取消佩戴' : '佩戴到顶栏'}</button>`
                : '<span class="badge">未解锁</span>'}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  main.innerHTML = `
    <div class="panel-header">
      <div>
        <h2>☄️ 演化试炼</h2>
        <div class="panel-sub">永久基因遗物 ${ownedRelics.size}/8 · 诱变剂库存 ${engine.getTotalMutagens()} · 最高爬塔第 ${engine.state.bestTowerFloor || 0}/10 层 · 成就徽章 ${unlockedBadgesCount}/12</div>
      </div>
      <div class="pill-group">
        <button class="pill ${ui.trialsSub === 'boss' ? 'active' : ''}" data-trials-sub="boss">☄️ 大灭绝 (${engine.state.clearedBosses.length}/8)</button>
        <button class="pill ${ui.trialsSub === 'tower' ? 'active' : ''}" data-trials-sub="tower">🗼 肉鸽爬塔</button>
        <button class="pill ${ui.trialsSub === 'daily' ? 'active' : ''}" data-trials-sub="daily">🏆 每日挑战 & 榜</button>
        <button class="pill ${ui.trialsSub === 'badges' ? 'active' : ''}" data-trials-sub="badges">🎖️ 徽章 (${unlockedBadgesCount}/12)</button>
      </div>
    </div>

    ${showSquadAndRelics ? relicBarHtml : ''}
    ${showSquadAndRelics ? squadPanelHtml : ''}
    ${bodyHtml}
  `;

  main.querySelectorAll('[data-trials-sub]').forEach(btn => {
    btn.onclick = () => {
      sfx.click();
      ui.trialsSub = btn.dataset.trialsSub;
      renderTrialsView();
    };
  });
  const btnAutoSq = document.getElementById('btnAutoSquad');
  if (btnAutoSq) btnAutoSq.onclick = () => {
    try {
      engine.autoBuildSquad();
      sfx.click();
      toast('已自动组建最优战力试炼小队', 'good');
      renderTrialsView();
    } catch (err) {
      toast(err.message, 'warn');
    }
  };
  const btnEditSq = document.getElementById('btnEditSquad');
  if (btnEditSq) btnEditSq.onclick = () => openSquadPickerModal();
  const btnClearSq = document.getElementById('btnClearSquad');
  if (btnClearSq) {
    btnClearSq.onclick = () => {
      engine.setSquad([]);
      sfx.click();
      renderTrialsView();
    };
  }
  main.querySelectorAll('[data-open-squad-picker]').forEach(el => {
    el.onclick = () => openSquadPickerModal();
  });
  main.querySelectorAll('[data-remove-squad]').forEach(el => {
    el.onclick = () => {
      const id = el.dataset.removeSquad;
      engine.setSquad(engine.state.squad.filter(x => x !== id));
      sfx.click();
      renderTrialsView();
    };
  });
  main.querySelectorAll('[data-counter-boss]').forEach(btn => {
    btn.onclick = () => {
      const b = BOSS_BY_ID[btn.dataset.counterBoss];
      if (!b) return;
      engine.autoBuildSquad(b.counterAffs);
      sfx.click();
      toast(`已针对「${b.name}」自动配置克制谱系小队`, 'good');
      renderTrialsView();
    };
  });
  main.querySelectorAll('[data-fight-boss]').forEach(btn => {
    btn.onclick = () => {
      try {
        const res = engine.challengeExtinctionBoss(btn.dataset.fightBoss);
        toastNewBadges(res.newBadges);
        openBattleModal({
          title: `${res.boss.icon} ${res.boss.name}`,
          enemyName: res.boss.name,
          battle: res.battle,
          rewards: res.rewards,
          isTower: false,
        });
        renderTrialsView();
        updateLiveMetrics();
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  });

  const btnStartTower = document.getElementById('btnStartTower');
  if (btnStartTower) {
    btnStartTower.onclick = () => {
      try {
        engine.startTowerRun();
        sfx.click();
        renderTrialsView();
        updateLiveMetrics();
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  }
  const btnRestartTower = document.getElementById('btnRestartTower');
  if (btnRestartTower) {
    btnRestartTower.onclick = () => {
      try {
        engine.startTowerRun();
        sfx.click();
        renderTrialsView();
        updateLiveMetrics();
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  }
  const btnCloseSum = document.getElementById('btnCloseTowerSummary');
  if (btnCloseSum) {
    btnCloseSum.onclick = () => {
      engine.abandonTowerRun();
      sfx.click();
      renderTrialsView();
      updateLiveMetrics();
    };
  }
  const btnAbandon = document.getElementById('btnAbandonTower');
  if (btnAbandon) {
    btnAbandon.onclick = () => {
      const sum = engine.abandonTowerRun();
      sfx.click();
      toast(`已撤离爬塔，共通关 ${sum.clearedFloors} 层（奖励已全部保留）`, 'gold');
      renderTrialsView();
      updateLiveMetrics();
    };
  }
  const btnFightFloor = document.getElementById('btnFightTowerFloor');
  if (btnFightFloor) {
    btnFightFloor.onclick = () => {
      try {
        const res = engine.fightTowerFloor();
        toastNewBadges(res.newBadges);
        openBattleModal({
          title: `🗼 ${res.enemy.name}`,
          enemyName: res.enemy.shortName || res.enemy.name,
          battle: res.battle,
          rewards: res.rewards,
          isTower: true,
          towerChoicesPending: Boolean(res.pendingChoices?.length),
        });
        renderTrialsView();
        updateLiveMetrics();
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  }
  main.querySelectorAll('[data-pick-buff]').forEach(btn => {
    btn.onclick = () => {
      try {
        const res = engine.chooseTowerBuff(btn.dataset.pickBuff);
        sfx.milestone();
        toast(`已选择突变「${res.buff.name}」！`, 'good');
        renderTrialsView();
        updateLiveMetrics();
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  });

  // 每日挑战事件
  main.querySelectorAll('[data-pick-daily]').forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.pickDaily;
      const idx = ui.dailySquad.indexOf(id);
      if (idx >= 0) ui.dailySquad.splice(idx, 1);
      else if (ui.dailySquad.length < MAX_SQUAD_SIZE) ui.dailySquad.push(id);
      else toast(`每日小队最多编入 ${MAX_SQUAD_SIZE} 张卡牌`, 'warn');
      renderTrialsView();
    };
  });
  const btnDailyAuto = document.getElementById('btnDailyAutoPick');
  if (btnDailyAuto) {
    btnDailyAuto.onclick = () => {
      const { challenge: ch } = engine.getDailyChallengeStatus();
      const counters = ch.pool.filter(c => c.aff.some(a => ch.boss.counterAffs.includes(a)));
      const rest = ch.pool.filter(c => !counters.includes(c));
      ui.dailySquad = [...counters, ...rest].slice(0, MAX_SQUAD_SIZE).map(c => c.id);
      sfx.click();
      renderTrialsView();
    };
  }
  const btnDailyBoss = document.getElementById('btnPlayDailyBoss');
  if (btnDailyBoss) {
    btnDailyBoss.onclick = () => {
      try {
        const res = engine.playDailyBoss(ui.dailySquad, getPlayerMeta());
        toastNewBadges(res.newBadges);
        openBattleModal({
          title: `🏆 ${res.challenge.boss.name}（得分 ${res.score}）`,
          enemyName: res.challenge.boss.shortName,
          battle: res.battle,
          rewards: res.rewards,
          isTower: false,
          scoreSummary: `每日 Boss 得分：${res.score}（${getScoreGrade(res.score).grade}）`,
        });
        renderTrialsView();
        updateLiveMetrics();
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  }
  const btnDailyTower = document.getElementById('btnPlayDailyTower');
  if (btnDailyTower) {
    btnDailyTower.onclick = () => {
      try {
        const res = engine.playDailyTower(ui.dailySquad, getPlayerMeta());
        toastNewBadges(res.newBadges);
        const lastFloor = res.floorResults[res.floorResults.length - 1];
        const mergedLog = [];
        for (const fr of res.floorResults) {
          mergedLog.push({ round: `F${fr.enemy.floor}`, text: `=== ${fr.enemy.name}（层分 ${fr.floorScore}）===`, tone: 'info', teamHpPct: 100, enemyHpPct: 100 });
          for (const l of fr.battle.log) mergedLog.push(l);
        }
        openBattleModal({
          title: `🗼 每日速通塔（${res.clearedFloors}/3 层 · 得分 ${res.score}）`,
          enemyName: lastFloor?.enemy?.shortName || '每日速通塔',
          battle: { won: res.wonAll, log: mergedLog },
          rewards: res.rewards,
          isTower: false,
          scoreSummary: `速通塔折算得分：${res.score}（已通关 ${res.clearedFloors}/3 层）`,
        });
        renderTrialsView();
        updateLiveMetrics();
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  }
  const btnCopyRec = document.getElementById('btnCopyReceipt');
  if (btnCopyRec) {
    btnCopyRec.onclick = async () => {
      try {
        const code = engine.getMyDailyReceipt(getPlayerMeta());
        try {
          await navigator.clipboard.writeText(code);
          toast('EVO2-SCORE- 战绩码已复制！发给好友即可重放验分 PK', 'good');
        } catch {
          prompt('复制你的每日战绩码：', code);
        }
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  }
  const btnImpRec = document.getElementById('btnImportReceipt');
  if (btnImpRec) {
    btnImpRec.onclick = () => {
      const code = document.getElementById('inpFriendReceipt')?.value || '';
      try {
        const entry = engine.importFriendScoreReceipt(code);
        sfx.milestone();
        toast(`验分通过！已导入「${entry.playerName}」战绩（总分 ${entry.totalScore}）`, 'good');
        renderTrialsView();
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  }

  // 成就徽章事件
  main.querySelectorAll('[data-equip-badge]').forEach(btn => {
    btn.onclick = () => {
      try {
        const id = btn.dataset.equipBadge || null;
        const b = engine.equipBadge(id);
        sfx.click();
        syncAccountButton();
        toast(b ? `已在顶栏佩戴徽章「${b.icon} ${b.title}」` : '已取消佩戴徽章', 'good');
        renderTrialsView();
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  });
  main.querySelectorAll('[data-claim-badge-ms]').forEach(btn => {
    btn.onclick = () => {
      try {
        const def = engine.claimBadgeMilestone(btn.dataset.claimBadgeMs);
        sfx.milestone();
        toast(`已领取徽章里程碑奖励：${def.label}`, 'gold');
        renderTrialsView();
        updateLiveMetrics();
      } catch (err) {
        toast(err.message, 'warn');
      }
    };
  });
}

function openSquadPickerModal() {
  const overlay = document.getElementById('detailOverlay');
  const box = document.getElementById('detailModal');
  box.className = 'picker-modal';
  box.style.maxWidth = '';
  box.style.width = '';
  const picked = [...(engine.state.squad || [])];

  const renderBody = () => {
    const pool = engine.data.cards
      .filter(c => engine.getTotalCopies(c.id) > 0)
      .map(c => ({ card: c, st: computeCardCombatStats(c, engine) }))
      .sort((a, b) => b.st.power - a.st.power);

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
        <div>
          <h3 style="margin:0">编组试炼小队（${picked.length}/${MAX_SQUAD_SIZE}）</h3>
          <div class="muted" style="font-size:12px">点击选入或移出；同谱系 ≥2 张激活小队战斗羁绊（不会影响生态盘产出与派遣）</div>
        </div>
        <button class="ghost" id="btnClosePicker">✕</button>
      </div>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
        <button class="good" id="btnSaveSquad">保存小队</button>
        <button id="btnPickerAutoSquad">智能推荐</button>
        <button class="ghost" id="btnPickerClearSquad">清空</button>
      </div>
      <div class="picker-grid">
        ${pool.length ? pool.map(({ card: c, st }) => {
          const sel = picked.includes(c.id);
          return `
            <button class="picker-item ${sel ? 'selected' : ''}" style="--rc:${c.color}" data-pick-sq="${c.id}">
              <div style="display:flex;align-items:center;gap:8px;min-width:0">
                ${isTextMode() ? '' : `<div class="picker-thumb">${imgTag(c)}</div>`}
                <div style="min-width:0">
                  <div style="font-weight:700;font-size:13px">${escapeHtml(c.zh)} <span class="badge rarity" style="--rc:${c.color}">${c.rarity}</span></div>
                  <div class="muted" style="font-size:11px">${c.affZh.join('/')} · ${st.roleTag} · ❤${st.hp} ⚔${st.atk}</div>
                </div>
              </div>
              <span class="mono" style="font-size:11px;color:var(--gold);flex-shrink:0">${st.power}</span>
            </button>
          `;
        }).join('') : '<div class="muted">尚未持有任何卡牌，先去开免费卡包吧！</div>'}
      </div>
    `;
    document.getElementById('btnClosePicker').onclick = () => overlay.classList.add('hidden');
    document.getElementById('btnPickerClearSquad').onclick = () => { picked.length = 0; renderBody(); };
    document.getElementById('btnPickerAutoSquad').onclick = () => {
      const auto = engine.autoBuildSquad();
      picked.length = 0;
      picked.push(...auto);
      renderBody();
    };
    document.getElementById('btnSaveSquad').onclick = () => {
      engine.setSquad(picked);
      sfx.click();
      overlay.classList.add('hidden');
      renderTrialsView();
    };
    box.querySelectorAll('[data-pick-sq]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.pickSq;
        const idx = picked.indexOf(id);
        if (idx >= 0) picked.splice(idx, 1);
        else if (picked.length < MAX_SQUAD_SIZE) picked.push(id);
        else toast(`小队最多编入 ${MAX_SQUAD_SIZE} 张卡牌`, 'warn');
        renderBody();
      };
    });
  };
  renderBody();
  overlay.classList.remove('hidden');
}

function openBattleModal({ title, enemyName, battle, rewards, isTower, towerChoicesPending = false, scoreSummary = '' }) {
  stopBattleReplay();
  const overlay = document.getElementById('detailOverlay');
  const box = document.getElementById('detailModal');
  box.className = 'battle-modal';
  box.style.maxWidth = '';
  box.style.width = '';

  const textOnly = isTextMode();
  let replaySpeed = 1; // 1 = normal, 2 = fast, 0 = instant
  let cursor = textOnly ? battle.log.length : 1;

  const rewardLines = [];
  if (scoreSummary) {
    rewardLines.push(`<div><b>🏆 挑战结算：</b><span style="color:var(--gold);font-weight:800">${escapeHtml(scoreSummary)}</span></div>`);
  }
  if (rewards?.relic) {
    rewardLines.push(`<div><b>🏆 解锁永久基因遗物：</b><span style="color:var(--gold);font-weight:800">${rewards.relic.icon} ${escapeHtml(rewards.relic.name)}（${escapeHtml(rewards.relic.summary)}）</span></div>`);
  }
  if (rewards?.res && Object.keys(rewards.res).length) {
    rewardLines.push(`<div><b>资源奖励${rewards.reducedSweep ? '（20%递减）' : ''}：</b><span class="mono" style="color:var(--good)">${formatRewardText(rewards.res)}</span></div>`);
  }
  if (rewards?.mutagens && Object.keys(rewards.mutagens).length) {
    rewardLines.push(`<div><b>定向诱变剂：</b>${formatMutagenSummary(rewards.mutagens)}</div>`);
  }
  if (rewards?.ticketPackId) {
    rewardLines.push(`<div><b>卡包券奖励：</b>🎟️ ${engine.packById[rewards.ticketPackId]?.zh || rewards.ticketPackId} 免费券 ×1</div>`);
  }
  if (rewards?.practiceOnly) {
    rewardLines.push(`<div class="muted">今日该 Boss 奖励扫荡次数已用完，本次为免费练习挑战。</div>`);
  } else if (rewards?.alreadyClaimedToday) {
    rewardLines.push(`<div class="muted">今日已领取过该奖励，本次成绩仍计入最高分 / 排行榜 / 成就判定。</div>`);
  }

  const renderInner = () => {
    const visible = battle.log.slice(0, cursor);
    const lastEntry = visible[visible.length - 1] || { teamHpPct: 100, enemyHpPct: 100 };
    const finished = cursor >= battle.log.length;

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <h3 style="margin:0">${escapeHtml(title)}</h3>
          ${finished ? `<span class="badge" style="background:${battle.won ? 'var(--good)' : 'var(--danger)'};color:#0b0e14">${battle.won ? '战斗胜利' : '挑战失利'}</span>` : '<span class="badge">回放中…</span>'}
        </div>
        <div style="display:flex;gap:6px;align-items:center">
          ${!textOnly && !finished ? `
            <button class="pill ${replaySpeed === 1 ? 'active' : ''}" id="btnSpd1">1×</button>
            <button class="pill ${replaySpeed === 2 ? 'active' : ''}" id="btnSpd2">2×</button>
            <button class="pill" id="btnSpdInstant">瞬间结算</button>
          ` : ''}
          <button class="ghost" id="btnCloseBattle">✕</button>
        </div>
      </div>

      <div class="battle-arena">
        <div class="battle-side">
          <div style="display:flex;justify-content:space-between;font-size:12px"><b>我方试炼小队</b><span class="mono">${lastEntry.teamHpPct}%</span></div>
          <div class="hp-bar"><i style="width:${lastEntry.teamHpPct}%"></i></div>
        </div>
        <span class="muted mono" style="font-weight:800;font-size:12px">VS</span>
        <div class="battle-side">
          <div style="display:flex;justify-content:space-between;font-size:12px"><b>${escapeHtml(enemyName)}</b><span class="mono">${lastEntry.enemyHpPct}%</span></div>
          <div class="hp-bar enemy"><i style="width:${lastEntry.enemyHpPct}%"></i></div>
        </div>
      </div>

      <div class="battle-log" id="battleLogBox">
        ${visible.map(l => `<div class="battle-log-line ${l.tone}">[R${l.round}] ${escapeHtml(l.text)}</div>`).join('')}
      </div>

      ${finished && rewardLines.length ? `
        <div class="battle-rewards-box ${rewards?.relic ? 'relic-drop' : ''}">
          ${rewardLines.join('')}
        </div>
      ` : ''}

      <div style="display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap">
        <button class="${battle.won && isTower && towerChoicesPending ? 'gold' : 'primary'}" id="btnOkBattle">
          ${finished ? (battle.won && isTower && towerChoicesPending ? '去选择 3 选 1 突变' : '关闭战报') : '跳过并结算'}
        </button>
      </div>
    `;

    const logBox = document.getElementById('battleLogBox');
    if (logBox) logBox.scrollTop = logBox.scrollHeight;

    document.getElementById('btnCloseBattle').onclick = () => { stopBattleReplay(); overlay.classList.add('hidden'); };
    document.getElementById('btnOkBattle').onclick = () => {
      if (!finished) {
        stopBattleReplay();
        cursor = battle.log.length;
        renderInner();
        if (battle.won && !textOnly) triggerVictoryFx();
      } else {
        stopBattleReplay();
        overlay.classList.add('hidden');
      }
    };
    const b1 = document.getElementById('btnSpd1');
    if (b1) b1.onclick = () => { replaySpeed = 1; scheduleNext(); renderInner(); };
    const b2 = document.getElementById('btnSpd2');
    if (b2) b2.onclick = () => { replaySpeed = 2; scheduleNext(); renderInner(); };
    const bi = document.getElementById('btnSpdInstant');
    if (bi) bi.onclick = () => {
      stopBattleReplay();
      cursor = battle.log.length;
      renderInner();
      if (battle.won && !textOnly) triggerVictoryFx();
    };
  };

  const triggerVictoryFx = () => {
    sfx.milestone();
    if (rewards?.relic || (isTower && towerChoicesPending)) {
      celebrateRarePull(box, {
        stage: rewards?.relic ? 7 : 4,
        variant: rewards?.relic ? 'primal' : 'shiny',
        color: '#fbbf24',
        onBurst: () => sfx.firework(rewards?.relic ? 1.2 : 0.85),
      });
    }
  };

  const scheduleNext = () => {
    stopBattleReplay();
    if (textOnly || cursor >= battle.log.length) return;
    battleReplayTimer = setTimeout(() => {
      cursor = Math.min(battle.log.length, cursor + 1);
      renderInner();
      if (cursor >= battle.log.length) {
        if (battle.won) triggerVictoryFx();
      } else {
        scheduleNext();
      }
    }, replaySpeed === 2 ? 120 : 280);
  };

  overlay.classList.remove('hidden');
  renderInner();
  if (textOnly) {
    if (battle.won) sfx.milestone();
  } else {
    scheduleNext();
  }
}

// ---- Tab 切换、全局快捷键与启动 ----
function renderCurrentTab() {
  if (ui.tab === 'packs') renderPacksView();
  else if (ui.tab === 'eco') renderEcoView();
  else if (ui.tab === 'trials') renderTrialsView();
  else if (ui.tab === 'roadmap') renderRoadmapView();
  else if (ui.tab === 'evolve') renderEvolveView();
  else if (ui.tab === 'codex') renderCodexView();
  else if (ui.tab === 'stats') renderStatsView();
}

function switchTab(tab) {
  ui.tab = tab;
  document.querySelectorAll('.nav-tab[data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  renderCurrentTab();
  updateLiveMetrics();
}

function bindHotkeys() {
  window.addEventListener('keydown', e => {
    const tag = (e.target?.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    const detailOverlay = document.getElementById('detailOverlay');
    const detailOpen = detailOverlay && !detailOverlay.classList.contains('hidden');

    if (e.key === 'Escape') {
      if (detailOpen) {
        stopBattleReplay();
        detailOverlay.classList.add('hidden');
        return;
      }
      if (ui.stageSession) {
        const s = ui.stageSession;
        const canClose =
          s.type === 'x10' ||
          (s.type === 'evolve' && s.phase === 'reveal') ||
          (s.type === 'pack' && s.torn && s.flipped.every(Boolean));
        if (canClose) closeStage();
      }
      return;
    }

    if (e.key === ' ' && !detailOpen && ui.stageSession) {
      const s = ui.stageSession;
      if (s.type === 'pack') {
        e.preventDefault();
        if (!s.torn) {
          tearHandle?.triggerAutoTear();
        } else if (!s.flipped.every(Boolean)) {
          triggerFlipAll();
        } else if (engine.isPackUnlocked(s.pack.id) && engine.canAffordCost(s.pack.cost, 1)) {
          startPackOpening(s.pack.id, { count: 1 });
        }
      }
    }
  });
}

async function boot() {
  const res = await fetch('cards.json');
  cardsData = await res.json();
  accountMgr = new AccountManager();
  engine = new GameEngine(cardsData, accountMgr.getActiveSaveKey());
  const urlRef = normalizeInviteCode(new URLSearchParams(location.search).get('ref'));
  if (urlRef && urlRef !== engine.state.referral.myCode && !engine.state.referral.claimedInviterCode) {
    ui.pendingRefCode = urlRef;
  }
  sfx.enabled = engine.state.sound !== false;
  attachCardTilt(document);
  bindHotkeys();

  const btnSound = document.getElementById('btnSound');
  const syncSoundBtn = () => { btnSound.textContent = sfx.enabled ? '🔊 音效' : '🔇 静音'; };
  syncSoundBtn();
  btnSound.onclick = () => {
    sfx.enabled = !sfx.enabled;
    engine.state.sound = sfx.enabled;
    engine.save();
    syncSoundBtn();
    if (sfx.enabled) sfx.click();
  };

  const btnTheme = document.getElementById('btnTheme');
  const syncThemeBtn = () => {
    const isLight = document.documentElement.dataset.theme === 'light';
    btnTheme.textContent = isLight ? '🌙 深色' : '☀️ 明亮';
  };
  syncThemeBtn();
  btnTheme.onclick = () => {
    const nextLight = document.documentElement.dataset.theme !== 'light';
    if (nextLight) document.documentElement.dataset.theme = 'light';
    else delete document.documentElement.dataset.theme;
    try { localStorage.setItem(THEME_KEY, nextLight ? 'light' : 'dark'); } catch {}
    syncThemeBtn();
    sfx.click();
  };

  const btnTextMode = document.getElementById('btnTextMode');
  const syncTextModeBtn = () => {
    btnTextMode.textContent = isTextMode() ? '🎨 完整版' : '📝 纯文字';
  };
  syncTextModeBtn();
  btnTextMode.onclick = () => {
    const nextText = !isTextMode();
    if (nextText) document.documentElement.dataset.textMode = '1';
    else delete document.documentElement.dataset.textMode;
    try { localStorage.setItem(TEXT_MODE_KEY, nextText ? '1' : '0'); } catch {}
    destroyTear();
    if (nextText) clearAllFx();
    syncTextModeBtn();
    if (ui.stageSession) {
      if (nextText && ui.stageSession.type === 'pack') {
        ui.stageSession.torn = true;
        ui.stageSession.flipped = ui.stageSession.pulls.map(() => true);
      }
      renderStageModal();
    }
    renderCurrentTab();
    updateLiveMetrics();
    sfx.click();
    toast(nextText ? '已切换至纯文字极简模式（不加载图片与特效）' : '已切回完整视觉模式', '');
  };

  document.getElementById('btnAccount').onclick = () => {
    sfx.click();
    openAccountModal();
  };

  document.querySelectorAll('.nav-tab[data-tab]').forEach(btn => {
    btn.onclick = () => { sfx.click(); switchTab(btn.dataset.tab); };
  });

  document.getElementById('detailOverlay').onclick = e => {
    if (e.target.id === 'detailOverlay') {
      stopBattleReplay();
      e.currentTarget.classList.add('hidden');
    }
  };

  syncAccountButton();
  buildResBar();
  renderCurrentTab();
  updateLiveMetrics();
  if (engine.offlineReport) showOfflineModal(engine.offlineReport);

  let last = performance.now();
  let saveAcc = 0;
  setInterval(() => {
    const now = performance.now();
    const dt = Math.min((now - last) / 1000, 2);
    last = now;
    engine.tick(dt);
    updateLiveMetrics();
    saveAcc += dt;
    if (saveAcc >= 5) {
      saveAcc = 0;
      engine.save();
    }
  }, 200);

  window.addEventListener('beforeunload', () => engine.save());
}

boot().catch(err => {
  document.getElementById('mainView').innerHTML = `<div class="box danger">加载失败：${err.message}</div>`;
});
