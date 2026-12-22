// 《进化卡包》核心引擎：资源产出、生态盘与6谱系羁绊、派遣委托、卡包出货/保底、变体、进化合成、离线收益与本地存档
import {
  BENCH_RATE_FACTOR,
  BENCH_LOW_STAGE_FACTOR,
  evaluateBoard,
  generateExpedition,
  evaluateExpeditionTeam,
} from './gameplay.js';
import {
  MAX_SQUAD_SIZE,
  TOWER_MAX_FLOOR,
  MAX_SYNTH_DISCOUNT,
  MAX_DOUBLE_CHANCE,
  MAX_VARIANT_BOOST,
  DAILY_BOSS_MUTAGEN_CAP,
  MUTAGEN_DEFS,
  RELIC_DEFS,
  BOSS_BY_ID,
  ROGUE_BUFF_BY_ID,
  computeRelicBonuses,
  computeCardCombatStats,
  generateTowerFloorEnemy,
  pickRogueBuffChoices,
  simulateBattle,
} from './trials.js';
import {
  getChinaDateKey,
  ACHIEVEMENT_DEFS,
  ACHIEVEMENT_BY_ID,
  BADGE_MILESTONE_REWARDS,
  generateDailyChallenge,
  runDailyBossBattle,
  runDailyTowerGauntlet,
  exportScoreReceipt,
  localLeaderboard,
} from './daily.js';
import {
  MAX_VERIFIED_REFERRALS,
  REFERRAL_MILESTONES,
  generateInviteCode,
  normalizeInviteCode,
  exportReferralAck,
  verifyReferralAck,
} from './referral.js';

function createEmptyReferralState() {
  return {
    myCode: '',
    lastDailyShareDate: '',
    claimedInviterCode: '',
    myAckCode: '',
    verifiedFriends: [],
    claimedMilestones: [],
    totalShares: 0,
  };
}

function createEmptyMutagens() {
  return { verdant: 0, spark: 0, tide: 0, ember: 0, stone: 0, astral: 0, shiny: 0 };
}

function createEmptyDailyBossClears() {
  return { date: '', bosses: {}, mutagenDrops: 0 };
}

function createEmptyDailyTowerClaimed() {
  return { date: '', floors: [] };
}

function createEmptyDailyChallengeState() {
  return {
    date: '',
    bossBest: 0,
    towerBest: 0,
    bestTotal: 0,
    bossSquad: [],
    towerSquad: [],
    bossRewarded: false,
    towerRewarded: false,
    completedDates: [],
  };
}

export const SAVE_KEY = 'evolve_cards_save_v2';
export const VARIANT_ORDER = ['normal', 'shiny', 'mutant', 'primal'];

export const MILESTONES = [
  {
    id: 'first_pack',
    title: '初次探索',
    desc: '开启第 1 个演化卡包',
    check: eng => eng.state.stats.packsOpened >= 1,
    progress: eng => `${Math.min(1, eng.state.stats.packsOpened)} / 1 包`,
    reward: { rna: 35 },
  },
  {
    id: 'soup_10',
    title: '原始汤收藏家',
    desc: '收集 10 种原始汤分子（第 1 阶）',
    check: eng => eng.getCollectionSummary().byStage[1].discovered >= 10,
    progress: eng => `${Math.min(10, eng.getCollectionSummary().byStage[1].discovered)} / 10 种`,
    reward: { rna: 180 },
  },
  {
    id: 'first_evo',
    title: '基因跃迁',
    desc: '完成首次基因合成进化',
    check: eng => eng.state.stats.evolutions >= 1,
    progress: eng => `${Math.min(1, eng.state.stats.evolutions)} / 1 次`,
    reward: { rna: 350, dna: 120 },
  },
  {
    id: 'reach_s3',
    title: '真核革命',
    desc: '解锁第 3 阶真核细胞物种',
    check: eng => eng.getCollectionSummary().byStage[3].discovered >= 1,
    progress: eng => `${Math.min(1, eng.getCollectionSummary().byStage[3].discovered)} / 1 种`,
    reward: { dna: 600 },
  },
  {
    id: 'reach_s4',
    title: '多细胞曙光',
    desc: '解锁第 4 阶多细胞生命',
    check: eng => eng.getCollectionSummary().byStage[4].discovered >= 1,
    progress: eng => `${Math.min(1, eng.getCollectionSummary().byStage[4].discovered)} / 1 种`,
    reward: { atp: 1200 },
  },
  {
    id: 'first_variant',
    title: '稀有突变',
    desc: '获得首个闪光 / 变异 / 原初变体',
    check: eng => {
      const h = eng.getCollectionSummary().variantHits;
      return (h.shiny + h.mutant + h.primal) >= 1;
    },
    progress: eng => {
      const h = eng.getCollectionSummary().variantHits;
      return `${Math.min(1, h.shiny + h.mutant + h.primal)} / 1 张`;
    },
    reward: { rna: 400, dna: 400 },
  },
  {
    id: 'codex_35',
    title: '博物学者',
    desc: '物种图鉴收集达到 35 种',
    check: eng => eng.getCollectionSummary().discovered >= 35,
    progress: eng => `${Math.min(35, eng.getCollectionSummary().discovered)} / 35 种`,
    reward: { biomass: 3000 },
  },
  {
    id: 'reach_s5',
    title: '寒武纪霸主',
    desc: '解锁第 5 阶远古海洋生物',
    check: eng => eng.getCollectionSummary().byStage[5].discovered >= 1,
    progress: eng => `${Math.min(1, eng.getCollectionSummary().byStage[5].discovered)} / 1 种`,
    reward: { biomass: 5000 },
  },
  {
    id: 'reach_s7',
    title: '智慧之火',
    desc: '通过合成解锁第 7 阶智慧部落',
    check: eng => eng.getCollectionSummary().byStage[7].discovered >= 1,
    progress: eng => `${Math.min(1, eng.getCollectionSummary().byStage[7].discovered)} / 1 种`,
    reward: { food: 120000 },
  },
  {
    id: 'singularity',
    title: '最初的火花',
    desc: '合成第 10 阶宇宙奇点「最初的火花」',
    check: eng => eng.isDiscovered('the-first-spark'),
    progress: eng => `${eng.isDiscovered('the-first-spark') ? 1 : 0} / 1 种`,
    reward: { stardust: 5000000 },
  },
];

export function createInitialState(data) {
  const res = {};
  for (const t of data.tiers) res[t.res] = 0;
  res.rna = 0; // 开局先领取免费原始汤卡包积累第一批分子产出
  return {
    v: 2,
    res,
    cards: {}, // { [id]: { normal, shiny, mutant, primal, discovered } }
    pity: {},  // { [packId]: countSinceHit }
    freePackAt: {}, // { [packId]: timestampMs }
    claimedMilestones: [],
    unlockAllPacks: false,
    board: [],
    presets: [[], [], []],
    activePreset: 0,
    expeditions: [],
    expeditionSeq: 1,
    lastExpRefreshAt: 0,
    expRefreshCount: 0,
    tickets: {},
    breedTimer: 0,
    squad: [],
    clearedBosses: [],
    relics: [],
    mutagens: createEmptyMutagens(),
    activeMutagen: null,
    tower: null,
    bestTowerFloor: 0,
    dailyBossClears: createEmptyDailyBossClears(),
    dailyTowerClaimed: createEmptyDailyTowerClaimed(),
    dailyChallenge: createEmptyDailyChallengeState(),
    achievements: [],
    claimedBadgeTiers: [],
    equippedBadge: null,
    referral: createEmptyReferralState(),
    stats: {
      packsOpened: 0,
      cardsPulled: 0,
      evolutions: 0,
      recycled: 0,
      expeditionsDone: 0,
      bredCards: 0,
      manualClicks: 0,
      trialsWon: 0,
      dailyClearedCount: 0,
      createdAt: Date.now(),
    },
    lastTick: Date.now(),
    speed: 1,
    sound: true,
  };
}

export class GameEngine {
  constructor(data, storageKey = SAVE_KEY) {
    this.data = data;
    this.storageKey = storageKey || SAVE_KEY;
    this._lastCatalyzeAt = 0;
    this.cardById = Object.fromEntries(data.cards.map(c => [c.id, c]));
    this.tierByStage = Object.fromEntries(data.tiers.map(t => [t.stage, t]));
    this.tierByRarity = Object.fromEntries(data.tiers.map(t => [t.rarity, t]));
    this.variantById = Object.fromEntries(data.variants.map(v => [v.id, v]));
    this.affById = Object.fromEntries(data.affinities.map(a => [a.id, a]));
    this.packById = Object.fromEntries(data.packs.map(p => [p.id, p]));
    this.cardsByRarity = {};
    for (const c of data.cards) {
      (this.cardsByRarity[c.rarity] ||= []).push(c);
    }
    this.resList = [];
    const seenRes = new Set();
    for (const t of data.tiers) {
      if (!seenRes.has(t.res)) {
        seenRes.add(t.res);
        this.resList.push({ id: t.res, zh: t.resZh, color: t.color, stage: t.stage });
      }
    }
    this.resById = Object.fromEntries(this.resList.map(r => [r.id, r]));

    this._breedEvents = [];
    this.state = this.load();
    this._sanitizeAndInitGameplay();
    this.offlineReport = this.applyOfflineEarnings();
  }

  _sanitizeAndInitGameplay() {
    if (!Array.isArray(this.state.board)) this.state.board = [];
    if (!Array.isArray(this.state.presets) || this.state.presets.length !== 3) {
      this.state.presets = [[], [], []];
    }
    if (!Array.isArray(this.state.expeditions)) this.state.expeditions = [];
    if (!this.state.tickets || typeof this.state.tickets !== 'object') this.state.tickets = {};
    if (!Number.isFinite(this.state.expeditionSeq)) this.state.expeditionSeq = 1;
    if (!Number.isFinite(this.state.breedTimer)) this.state.breedTimer = 0;
    if (!Array.isArray(this.state.squad)) this.state.squad = [];
    if (!Array.isArray(this.state.clearedBosses)) this.state.clearedBosses = [];
    if (!Array.isArray(this.state.relics)) this.state.relics = [];
    const baseMut = createEmptyMutagens();
    const rawMut = this.state.mutagens && typeof this.state.mutagens === 'object' ? this.state.mutagens : {};
    for (const k of Object.keys(baseMut)) {
      const v = rawMut[k];
      baseMut[k] = Number.isInteger(v) && v >= 0 && v <= 99999 ? v : 0;
    }
    this.state.mutagens = baseMut;
    if (!this.state.activeMutagen || !MUTAGEN_DEFS[this.state.activeMutagen] || this.state.mutagens[this.state.activeMutagen] <= 0) {
      this.state.activeMutagen = null;
    }
    this.state.clearedBosses = [...new Set(this.state.clearedBosses.filter(id => Boolean(BOSS_BY_ID[id])))];
    this.state.relics = [...new Set(this.state.relics.filter(id => Boolean(RELIC_DEFS[id])))];
    if (!Number.isInteger(this.state.bestTowerFloor) || this.state.bestTowerFloor < 0) {
      this.state.bestTowerFloor = 0;
    }
    if (!this.state.dailyBossClears || typeof this.state.dailyBossClears !== 'object') {
      this.state.dailyBossClears = createEmptyDailyBossClears();
    }
    if (!this.state.dailyBossClears.bosses || typeof this.state.dailyBossClears.bosses !== 'object') {
      this.state.dailyBossClears.bosses = {};
    }
    if (!Number.isInteger(this.state.dailyBossClears.mutagenDrops) || this.state.dailyBossClears.mutagenDrops < 0) {
      this.state.dailyBossClears.mutagenDrops = 0;
    }
    if (!this.state.dailyTowerClaimed || typeof this.state.dailyTowerClaimed !== 'object') {
      this.state.dailyTowerClaimed = createEmptyDailyTowerClaimed();
    }
    if (!Array.isArray(this.state.dailyTowerClaimed.floors)) {
      this.state.dailyTowerClaimed.floors = [];
    }
    if (!this.state.dailyChallenge || typeof this.state.dailyChallenge !== 'object') {
      this.state.dailyChallenge = createEmptyDailyChallengeState();
    }
    if (!Array.isArray(this.state.dailyChallenge.completedDates)) {
      this.state.dailyChallenge.completedDates = [];
    }
    this.state.achievements = Array.isArray(this.state.achievements)
      ? [...new Set(this.state.achievements.filter(id => Boolean(ACHIEVEMENT_BY_ID[id])))]
      : [];
    this.state.claimedBadgeTiers = Array.isArray(this.state.claimedBadgeTiers)
      ? [...new Set(this.state.claimedBadgeTiers.filter(n => Number.isInteger(n) && n > 0))]
      : [];
    if (!this.state.equippedBadge || !this.state.achievements.includes(this.state.equippedBadge)) {
      this.state.equippedBadge = null;
    }
    if (!this.state.referral || typeof this.state.referral !== 'object') {
      this.state.referral = createEmptyReferralState();
    }
    const ref = this.state.referral;
    ref.myCode = normalizeInviteCode(ref.myCode) || generateInviteCode(this.storageKey);
    ref.lastDailyShareDate = typeof ref.lastDailyShareDate === 'string' ? ref.lastDailyShareDate : '';
    ref.claimedInviterCode = normalizeInviteCode(ref.claimedInviterCode) || '';
    ref.myAckCode = typeof ref.myAckCode === 'string' ? ref.myAckCode : '';
    ref.verifiedFriends = Array.isArray(ref.verifiedFriends)
      ? ref.verifiedFriends.filter(f => f && normalizeInviteCode(f.friendCode)).slice(0, MAX_VERIFIED_REFERRALS)
      : [];
    ref.claimedMilestones = Array.isArray(ref.claimedMilestones)
      ? [...new Set(ref.claimedMilestones.filter(n => Number.isInteger(n) && n > 0))]
      : [];
    ref.totalShares = Number.isInteger(ref.totalShares) && ref.totalShares >= 0 ? ref.totalShares : 0;
    this._syncDailyRollover();
    if (this.state.tower && typeof this.state.tower === 'object') {
      const tw = this.state.tower;
      if (!Number.isInteger(tw.floor) || tw.floor < 1 || tw.floor > TOWER_MAX_FLOOR || !Array.isArray(tw.squad) || !tw.squad.length) {
        this.state.tower = null;
      }
    } else {
      this.state.tower = null;
    }

    // 清理小队无效或已耗尽卡牌
    const sqSeen = new Set();
    this.state.squad = this.state.squad.filter(id => {
      if (sqSeen.has(id) || !this.cardById[id] || this.getTotalCopies(id) <= 0) return false;
      sqSeen.add(id);
      return true;
    }).slice(0, MAX_SQUAD_SIZE);

    // 去重并剔除已无副本的上阵卡，限制至容量
    const cap = this.getBoardCapacity();
    const seen = new Set();
    this.state.board = this.state.board.filter(id => {
      if (seen.has(id)) return false;
      if (!this.cardById[id] || this.getTotalCopies(id) <= 0) return false;
      seen.add(id);
      return true;
    }).slice(0, cap);

    // 旧存档迁移：已有卡牌但生态盘为空时自动填满前 N 张高产卡
    const hasOwned = this.data.cards.some(c => this.getTotalCopies(c.id) > 0);
    if (hasOwned && this.state.board.length === 0) {
      this.autoBuildBoard({ silent: true });
      this.state.presets[this.state.activePreset || 0] = [...this.state.board];
    }

    // 补满 3 个常驻派遣委托
    this._ensureExpeditions();
  }

  _ensureExpeditions() {
    const high = Math.max(1, this.getHighestUnlockedStage());
    while (this.state.expeditions.length < 3) {
      const idx = this.state.expeditions.length;
      const force = idx === 0 ? 'short' : idx === 1 ? 'medium' : (high >= 2 ? 'long' : 'medium');
      this.state.expeditions.push(generateExpedition(high, this.data, this.state.expeditionSeq++, force));
    }
  }

  load() {
    const base = createInitialState(this.data);
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      return {
        ...base,
        ...parsed,
        res: { ...base.res, ...(parsed.res || {}) },
        cards: parsed.cards || {},
        pity: parsed.pity || {},
        freePackAt: parsed.freePackAt || {},
        claimedMilestones: Array.isArray(parsed.claimedMilestones) ? parsed.claimedMilestones : [],
        unlockAllPacks: Boolean(parsed.unlockAllPacks),
        board: Array.isArray(parsed.board) ? parsed.board : [],
        presets: Array.isArray(parsed.presets) && parsed.presets.length === 3 ? parsed.presets : [[], [], []],
        activePreset: Number.isInteger(parsed.activePreset) ? parsed.activePreset : 0,
        expeditions: Array.isArray(parsed.expeditions) ? parsed.expeditions : [],
        expeditionSeq: Number.isFinite(parsed.expeditionSeq) ? parsed.expeditionSeq : 1,
        lastExpRefreshAt: Number.isFinite(parsed.lastExpRefreshAt) ? parsed.lastExpRefreshAt : 0,
        expRefreshCount: Number.isInteger(parsed.expRefreshCount) && parsed.expRefreshCount >= 0 ? parsed.expRefreshCount : 0,
        tickets: parsed.tickets && typeof parsed.tickets === 'object' ? parsed.tickets : {},
        breedTimer: Number.isFinite(parsed.breedTimer) ? parsed.breedTimer : 0,
        squad: Array.isArray(parsed.squad) ? parsed.squad : [],
        clearedBosses: Array.isArray(parsed.clearedBosses) ? parsed.clearedBosses : [],
        relics: Array.isArray(parsed.relics) ? parsed.relics : [],
        mutagens: { ...createEmptyMutagens(), ...(parsed.mutagens && typeof parsed.mutagens === 'object' ? parsed.mutagens : {}) },
        activeMutagen: typeof parsed.activeMutagen === 'string' ? parsed.activeMutagen : null,
        tower: parsed.tower && typeof parsed.tower === 'object' ? parsed.tower : null,
        bestTowerFloor: Number.isInteger(parsed.bestTowerFloor) && parsed.bestTowerFloor >= 0 ? parsed.bestTowerFloor : 0,
        dailyBossClears: { ...createEmptyDailyBossClears(), ...(parsed.dailyBossClears && typeof parsed.dailyBossClears === 'object' ? parsed.dailyBossClears : {}) },
        dailyTowerClaimed: { ...createEmptyDailyTowerClaimed(), ...(parsed.dailyTowerClaimed && typeof parsed.dailyTowerClaimed === 'object' ? parsed.dailyTowerClaimed : {}) },
        dailyChallenge: { ...createEmptyDailyChallengeState(), ...(parsed.dailyChallenge && typeof parsed.dailyChallenge === 'object' ? parsed.dailyChallenge : {}) },
        achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
        claimedBadgeTiers: Array.isArray(parsed.claimedBadgeTiers) ? parsed.claimedBadgeTiers : [],
        equippedBadge: typeof parsed.equippedBadge === 'string' ? parsed.equippedBadge : null,
        referral: { ...createEmptyReferralState(), ...(parsed.referral && typeof parsed.referral === 'object' ? parsed.referral : {}) },
        stats: { ...base.stats, ...(parsed.stats || {}) },
      };
    } catch {
      return base;
    }
  }

  save() {
    this.state.lastTick = Date.now();
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.state));
    } catch {
      // ignore storage quota errors
    }
  }

  reset() {
    this.state = createInitialState(this.data);
    this._breedEvents = [];
    this._sanitizeAndInitGameplay();
    this.save();
  }

  exportSave() {
    return JSON.stringify(this.state, null, 2);
  }

  importSave(jsonStr) {
    const parsed = JSON.parse(jsonStr);
    if (!parsed || typeof parsed !== 'object' || !parsed.res || !parsed.cards) {
      throw new Error('存档格式无效');
    }
    const cleanRes = {};
    for (const [k, v] of Object.entries(parsed.res)) {
      if (typeof v !== 'number' || !Number.isFinite(v) || v < 0) {
        throw new Error(`存档资源数值非法（${k}）`);
      }
      cleanRes[k] = Math.min(v, 1e15);
    }
    const cleanCards = {};
    for (const [id, entry] of Object.entries(parsed.cards)) {
      if (!entry || typeof entry !== 'object') continue;
      const safeInt = n => (Number.isInteger(n) && n >= 0 && n <= 1e7) ? n : 0;
      cleanCards[id] = {
        normal: safeInt(entry.normal),
        shiny: safeInt(entry.shiny),
        mutant: safeInt(entry.mutant),
        primal: safeInt(entry.primal),
        discovered: Boolean(entry.discovered),
      };
    }
    const base = createInitialState(this.data);
    this.state = {
      ...base,
      ...parsed,
      res: { ...base.res, ...cleanRes },
      cards: cleanCards,
      claimedMilestones: Array.isArray(parsed.claimedMilestones) ? parsed.claimedMilestones : [],
      board: Array.isArray(parsed.board) ? parsed.board : [],
      presets: Array.isArray(parsed.presets) && parsed.presets.length === 3 ? parsed.presets : [[], [], []],
      activePreset: Number.isInteger(parsed.activePreset) ? parsed.activePreset : 0,
      expeditions: Array.isArray(parsed.expeditions) ? parsed.expeditions : [],
      tickets: parsed.tickets && typeof parsed.tickets === 'object' ? parsed.tickets : {},
      squad: Array.isArray(parsed.squad) ? parsed.squad : [],
      clearedBosses: Array.isArray(parsed.clearedBosses) ? parsed.clearedBosses : [],
      relics: Array.isArray(parsed.relics) ? parsed.relics : [],
      mutagens: { ...createEmptyMutagens(), ...(parsed.mutagens && typeof parsed.mutagens === 'object' ? parsed.mutagens : {}) },
      activeMutagen: typeof parsed.activeMutagen === 'string' ? parsed.activeMutagen : null,
      tower: parsed.tower && typeof parsed.tower === 'object' ? parsed.tower : null,
      bestTowerFloor: Number.isInteger(parsed.bestTowerFloor) && parsed.bestTowerFloor >= 0 ? Math.min(TOWER_MAX_FLOOR, parsed.bestTowerFloor) : 0,
      dailyBossClears: { ...createEmptyDailyBossClears(), ...(parsed.dailyBossClears && typeof parsed.dailyBossClears === 'object' ? parsed.dailyBossClears : {}) },
      dailyTowerClaimed: { ...createEmptyDailyTowerClaimed(), ...(parsed.dailyTowerClaimed && typeof parsed.dailyTowerClaimed === 'object' ? parsed.dailyTowerClaimed : {}) },
      dailyChallenge: { ...createEmptyDailyChallengeState(), ...(parsed.dailyChallenge && typeof parsed.dailyChallenge === 'object' ? parsed.dailyChallenge : {}) },
      achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
      claimedBadgeTiers: Array.isArray(parsed.claimedBadgeTiers) ? parsed.claimedBadgeTiers : [],
      equippedBadge: typeof parsed.equippedBadge === 'string' ? parsed.equippedBadge : null,
      referral: { ...createEmptyReferralState(), ...(parsed.referral && typeof parsed.referral === 'object' ? parsed.referral : {}) },
      stats: { ...base.stats, ...(parsed.stats || {}) },
      lastTick: Date.now(),
    };
    this._sanitizeAndInitGameplay();
    this.save();
  }

  // ---- 拥有状态与变体 ----
  getEntry(id) {
    return this.state.cards[id] || null;
  }

  getTotalCopies(id) {
    const e = this.state.cards[id];
    if (!e) return 0;
    return (e.normal || 0) + (e.shiny || 0) + (e.mutant || 0) + (e.primal || 0);
  }

  isDiscovered(id) {
    return Boolean(this.state.cards[id]?.discovered);
  }

  getBestOwnedVariant(id) {
    const e = this.state.cards[id];
    if (!e) return null;
    for (let i = VARIANT_ORDER.length - 1; i >= 0; i--) {
      const vid = VARIANT_ORDER[i];
      if ((e[vid] || 0) > 0) return vid;
    }
    return null;
  }

  addCard(id, variant = 'normal', count = 1) {
    let e = this.state.cards[id];
    const isNew = !e || !e.discovered;
    if (!e) {
      e = { normal: 0, shiny: 0, mutant: 0, primal: 0, discovered: true };
      this.state.cards[id] = e;
    }
    e[variant] = (e[variant] || 0) + count;
    e.discovered = true;
    return isNew;
  }

  // ---- 同谱系收集加成 ----
  getAffinityCounts() {
    const counts = Object.fromEntries(this.data.affinities.map(a => [a.id, 0]));
    for (const c of this.data.cards) {
      if (this.isDiscovered(c.id)) {
        for (const a of c.aff) counts[a] = (counts[a] || 0) + 1;
      }
    }
    return counts;
  }

  getCardAffinityMultiplier(card, affCounts = null) {
    const counts = affCounts || this.getAffinityCounts();
    const bonusPer = this.data.rules.affinity_bonus_per_species || 0.03;
    let totalSpecies = 0;
    for (const a of card.aff) totalSpecies += counts[a] || 0;
    return 1 + totalSpecies * bonusPer;
  }

  // ---- 永久基因遗物加成 ----
  getRelicBonuses() {
    return computeRelicBonuses(this.state.relics);
  }

  // ---- 生态盘与派遣可用份数管理 ----
  getBoardCapacity() {
    return Math.min(14, 6 + Math.max(0, this.getHighestUnlockedStage() - 1) + this.getRelicBonuses().extraBoardSlots);
  }

  isOnBoard(id) {
    return this.state.board.includes(id);
  }

  getBusyCount(id) {
    let busy = 0;
    for (const exp of this.state.expeditions || []) {
      if (exp.status === 'running' || exp.status === 'completed') {
        for (const aid of exp.assigned || []) {
          if (aid === id) busy++;
        }
      }
    }
    return busy;
  }

  getAvailableCopiesForAction(id) {
    return Math.max(0, this.getTotalCopies(id) - this.getBusyCount(id));
  }

  getAvailableForExpedition(id) {
    const protectBoard = this.isOnBoard(id) ? 1 : 0;
    return Math.max(0, this.getTotalCopies(id) - this.getBusyCount(id) - protectBoard);
  }

  getBoardEvaluation() {
    const affCounts = this.getAffinityCounts();
    return evaluateBoard(this.state.board, {
      cardById: this.cardById,
      getBestOwnedVariant: id => this.getBestOwnedVariant(id),
      variantById: this.variantById,
      getCardAffinityMultiplier: card => this.getCardAffinityMultiplier(card, affCounts),
      highestUnlockedStage: Math.max(1, this.getHighestUnlockedStage()),
    });
  }

  _syncBoardPreset() {
    this.state.presets[this.state.activePreset || 0] = [...this.state.board];
  }

  getCardRate(id, affCounts = null, boardEval = null) {
    const best = this.getBestOwnedVariant(id);
    if (!best) return 0;
    const avail = this.getAvailableCopiesForAction(id);
    if (avail <= 0) return 0;
    const ev = boardEval || this.getBoardEvaluation();
    if (ev.rateById[id] !== undefined) {
      return ev.rateById[id] * (1 + this.getRelicBonuses().boardRateBonus);
    }
    const card = this.cardById[id];
    const vMult = this.variantById[best]?.mult || 1;
    const affMult = this.getCardAffinityMultiplier(card, affCounts);
    const high = this.getHighestUnlockedStage();
    const benchFactor = (high >= 4 && card.stage <= high - 2) ? BENCH_LOW_STAGE_FACTOR : BENCH_RATE_FACTOR;
    return card.rate * vMult * affMult * benchFactor;
  }

  getProductionRates() {
    const rates = Object.fromEntries(this.resList.map(r => [r.id, 0]));
    const affCounts = this.getAffinityCounts();
    const ev = this.getBoardEvaluation();
    for (const c of this.data.cards) {
      const r = this.getCardRate(c.id, affCounts, ev);
      if (r > 0) rates[c.res] += r;
    }
    // 星辉 4/6 档溢流：将全盘等效产出按比例附加一份至当前已解锁的最高阶资源
    if (ev.astralOverflowRatio > 0) {
      const high = this.getHighestUnlockedStage();
      if (high >= 2) {
        const highRes = this.tierByStage[high]?.res;
        if (highRes && rates[highRes] !== undefined) {
          rates[highRes] += ev.totalBoardRate * (1 + this.getRelicBonuses().boardRateBonus) * ev.astralOverflowRatio;
        }
      }
    }
    return rates;
  }

  getBoardRateSummary() {
    const ev = this.getBoardEvaluation();
    const relicBoardMult = 1 + this.getRelicBonuses().boardRateBonus;
    const affCounts = this.getAffinityCounts();
    let benchTotal = 0;
    for (const c of this.data.cards) {
      if (ev.rateById[c.id] === undefined && this.getAvailableCopiesForAction(c.id) > 0) {
        benchTotal += this.getCardRate(c.id, affCounts, ev);
      }
    }
    return {
      boardTotal: ev.totalBoardRate * relicBoardMult,
      benchTotal,
      activeSynergies: ev.activeSynergies,
      capacity: this.getBoardCapacity(),
      count: ev.slots.length,
      relicBoardMult,
      eval: ev,
    };
  }

  equipCard(cardId, slotIdx = null) {
    if (!this.cardById[cardId] || this.getTotalCopies(cardId) <= 0) {
      throw new Error('尚未持有该物种卡牌');
    }
    if (this.isOnBoard(cardId)) return;
    const cap = this.getBoardCapacity();
    if (slotIdx !== null && slotIdx >= 0 && slotIdx < this.state.board.length) {
      this.state.board[slotIdx] = cardId;
    } else {
      if (this.state.board.length >= cap) {
        throw new Error(`生态盘已满（${cap}/${cap}），请先下阵一张卡牌或提升演化阶段扩容`);
      }
      this.state.board.push(cardId);
    }
    this.state.presets[this.state.activePreset || 0] = [...this.state.board];
    this.save();
  }

  unequipCard(cardId) {
    const idx = this.state.board.indexOf(cardId);
    if (idx === -1) return;
    this.state.board.splice(idx, 1);
    this.state.presets[this.state.activePreset || 0] = [...this.state.board];
    this.save();
  }

  moveBoardSlot(fromIdx, toIdx) {
    const b = this.state.board;
    if (fromIdx < 0 || fromIdx >= b.length || toIdx < 0 || toIdx >= b.length || fromIdx === toIdx) return;
    const tmp = b[fromIdx];
    b[fromIdx] = b[toIdx];
    b[toIdx] = tmp;
    this.state.presets[this.state.activePreset || 0] = [...b];
    this.save();
  }

  clearBoard() {
    this.state.board = [];
    this.state.presets[this.state.activePreset || 0] = [];
    this.save();
  }

  autoBuildBoard({ silent = false } = {}) {
    const cap = this.getBoardCapacity();
    const affCounts = this.getAffinityCounts();
    const owned = this.data.cards
      .filter(c => this.getTotalCopies(c.id) > 0)
      .map(c => {
        const best = this.getBestOwnedVariant(c.id);
        const score = c.rate * (this.variantById[best]?.mult || 1) * this.getCardAffinityMultiplier(c, affCounts);
        return { card: c, score };
      })
      .sort((a, b) => b.score - a.score);

    // 优先高产出卡，同时略微兼顾凑出 2 谱系羁绊
    const picked = [];
    const affCnt = {};
    const pool = [...owned];
    while (picked.length < cap && pool.length > 0) {
      let bestIdx = 0;
      let bestVal = -1;
      for (let i = 0; i < Math.min(pool.length, 24); i++) {
        const it = pool[i];
        let bonus = 1;
        for (const a of it.card.aff) {
          if (affCnt[a] === 1) bonus += 0.22; // 凑 2 件套
          else if (affCnt[a] === 3) bonus += 0.18; // 凑 4 件套
        }
        if (it.card.trait === 'prolific') bonus += 0.12;
        if (it.card.trait === 'vigorous') bonus += 0.08;
        const val = it.score * bonus;
        if (val > bestVal) {
          bestVal = val;
          bestIdx = i;
        }
      }
      const chosen = pool.splice(bestIdx, 1)[0];
      picked.push(chosen.card.id);
      for (const a of chosen.card.aff) affCnt[a] = (affCnt[a] || 0) + 1;
    }

    this.state.board = picked;
    this.state.presets[this.state.activePreset || 0] = [...picked];
    if (!silent) this.save();
    return [...picked];
  }

  switchPreset(idx) {
    if (idx < 0 || idx > 2) return;
    this.state.presets[this.state.activePreset || 0] = [...this.state.board];
    this.state.activePreset = idx;
    const cap = this.getBoardCapacity();
    const target = Array.isArray(this.state.presets[idx]) ? this.state.presets[idx] : [];
    const seen = new Set();
    this.state.board = target.filter(id => {
      if (seen.has(id) || !this.cardById[id] || this.getTotalCopies(id) <= 0) return false;
      seen.add(id);
      return true;
    }).slice(0, cap);
    this.save();
  }

  // ---- 派遣委托 API ----
  getExpeditions() {
    this._ensureExpeditions();
    return this.state.expeditions;
  }

  getCompletedExpeditionCount() {
    return (this.state.expeditions || []).filter(e => e.status === 'completed').length;
  }

  getExpeditionRelicSpeedMult() {
    return 1 + this.getRelicBonuses().expeditionSpeedBonus;
  }

  startExpedition(uid, cardIds) {
    const exp = this.state.expeditions.find(e => e.uid === uid);
    if (!exp || exp.status !== 'open') throw new Error('该委托当前不可出发');
    const ev = evaluateExpeditionTeam(exp, cardIds, this);
    if (!ev.ok) throw new Error(ev.reason);
    const relicSpd = this.getExpeditionRelicSpeedMult();
    const finalSpeedMult = ev.speedMult * relicSpd;
    exp.status = 'running';
    exp.assigned = [...cardIds];
    exp.elapsedSec = 0;
    exp.speedMult = finalSpeedMult;
    exp.greatChance = ev.greatChance;
    this.save();
    return { exp, eval: { ...ev, speedMult: finalSpeedMult, effectiveSec: Math.max(15, Math.ceil(exp.durationSec / finalSpeedMult)) } };
  }

  autoPickExpeditionTeam(uid) {
    const exp = this.state.expeditions.find(e => e.uid === uid);
    if (!exp || exp.status !== 'open') return [];
    const availMap = {};
    const candidates = [];
    for (const c of this.data.cards) {
      if (c.stage < exp.minStage) continue;
      const avail = this.getAvailableForExpedition(c.id);
      if (avail <= 0) continue;
      availMap[c.id] = avail;
      let score = 0;
      if (exp.reqAff && c.aff.includes(exp.reqAff)) score += 30;
      if (exp.reqTrait && c.trait === exp.reqTrait) score += 28;
      if (c.trait === 'sluggish') score += 24;
      else if (c.trait === 'balanced') score += 16;
      const best = this.getBestOwnedVariant(c.id);
      if (best === 'shiny') score += 4;
      score -= c.stage * 0.5; // 优先消耗低阶闲置卡
      for (let k = 0; k < Math.min(avail, exp.slotsNeed); k++) {
        candidates.push({ id: c.id, score: score - k * 1 });
      }
    }
    candidates.sort((a, b) => b.score - a.score);
    return candidates.slice(0, exp.slotsNeed).map(x => x.id);
  }

  _pickMissingParentCardForReward() {
    const high = Math.max(1, this.getHighestUnlockedStage());
    const targets = this.data.cards.filter(c => c.recipe && c.stage <= high + 1 && c.stage >= 2);
    const missing = [];
    for (const tc of targets) {
      for (const p of tc.recipe.parents) {
        const have = this.getTotalCopies(p.id);
        if (have < p.copies) {
          missing.push({ id: p.id, gap: p.copies - have, stage: this.cardById[p.id].stage });
        }
      }
    }
    if (missing.length) {
      missing.sort((a, b) => a.stage - b.stage || b.gap - a.gap);
      return this.cardById[missing[0].id];
    }
    const pool = this.data.cards.filter(c => c.stage <= Math.max(1, high));
    return pool[Math.floor(Math.random() * pool.length)];
  }

  claimExpedition(uid) {
    const idx = this.state.expeditions.findIndex(e => e.uid === uid);
    if (idx === -1) throw new Error('未知委托');
    const exp = this.state.expeditions[idx];
    if (exp.status !== 'completed') throw new Error('委托尚未完成');

    const isGreat = Math.random() < (exp.greatChance || 0.15);
    const resGain = Math.round(exp.rewardResAmt * (isGreat ? 1.35 : 1));
    this.state.res[exp.rewardRes] = (this.state.res[exp.rewardRes] || 0) + resGain;

    const bonusCards = [];
    let ticketGained = null;
    if (exp.rewardType === 'card') {
      const c = this._pickMissingParentCardForReward();
      const variant = isGreat && Math.random() < 0.35 ? 'shiny' : 'normal';
      const isNew = this.addCard(c.id, variant, 1);
      bonusCards.push({ card: c, variant, isNew });
      if (isGreat) {
        const c2 = this._pickMissingParentCardForReward();
        const n2 = this.addCard(c2.id, 'normal', 1);
        bonusCards.push({ card: c2, variant: 'normal', isNew: n2 });
      }
    } else if (exp.rewardType === 'ticket' && exp.rewardPackId) {
      this.state.tickets[exp.rewardPackId] = (this.state.tickets[exp.rewardPackId] || 0) + 1;
      ticketGained = { packId: exp.rewardPackId, zh: this.packById[exp.rewardPackId]?.zh || exp.rewardPackId, count: 1 };
      if (isGreat) {
        const c = this._pickMissingParentCardForReward();
        const v = Math.random() < 0.3 ? 'shiny' : 'normal';
        bonusCards.push({ card: c, variant: v, isNew: this.addCard(c.id, v, 1) });
      }
    } else if (isGreat) {
      const c = this._pickMissingParentCardForReward();
      bonusCards.push({ card: c, variant: 'normal', isNew: this.addCard(c.id, 'normal', 1) });
    }

    // 生态盘如有空位则自动补上新获取的卡，并同步当前预设
    for (const bc of bonusCards) {
      if (this.state.board.length < this.getBoardCapacity() && !this.isOnBoard(bc.card.id)) {
        this.state.board.push(bc.card.id);
      }
    }
    this._syncBoardPreset();

    this.state.stats.expeditionsDone = (this.state.stats.expeditionsDone || 0) + 1;
    const high = Math.max(1, this.getHighestUnlockedStage());
    this.state.expeditions[idx] = generateExpedition(high, this.data, this.state.expeditionSeq++, exp.kind);
    this.save();

    return {
      title: exp.title,
      isGreat,
      res: exp.rewardRes,
      resZh: this.resById[exp.rewardRes]?.zh || exp.rewardRes,
      resGain,
      bonusCards,
      ticketGained,
    };
  }

  recallExpedition(uid) {
    const exp = this.state.expeditions.find(e => e.uid === uid);
    if (!exp || exp.status !== 'running') throw new Error('该委托当前不可召回');
    exp.status = 'open';
    exp.assigned = [];
    exp.elapsedSec = 0;
    exp.speedMult = 1;
    exp.greatChance = 0.15;
    this.save();
  }

  getExpeditionRefreshCooldownMs() {
    const interval = 10 * 60 * 1000;
    return Math.max(0, (this.state.lastExpRefreshAt || 0) + interval - Date.now());
  }

  getExpeditionRefreshCost() {
    if (this.getExpeditionRefreshCooldownMs() === 0) return 0;
    const n = Math.min(6, this.state.expRefreshCount || 0);
    return Math.round(60 * Math.pow(2, n));
  }

  refreshOpenExpeditions({ free = false } = {}) {
    const cd = this.getExpeditionRefreshCooldownMs();
    if (free) {
      if (cd > 0) throw new Error('免费刷新冷却中');
      this.state.lastExpRefreshAt = Date.now();
      this.state.expRefreshCount = 0;
    } else if (cd > 0) {
      const costRna = this.getExpeditionRefreshCost();
      if ((this.state.res.rna || 0) < costRna) throw new Error(`刷新需要 ${costRna} RNA`);
      this.state.res.rna -= costRna;
      this.state.expRefreshCount = (this.state.expRefreshCount || 0) + 1;
    } else {
      this.state.lastExpRefreshAt = Date.now();
      this.state.expRefreshCount = 0;
    }
    const high = Math.max(1, this.getHighestUnlockedStage());
    for (let i = 0; i < this.state.expeditions.length; i++) {
      if (this.state.expeditions[i].status === 'open') {
        const keepKind = this.state.expeditions[i].kind;
        this.state.expeditions[i] = generateExpedition(high, this.data, this.state.expeditionSeq++, keepKind);
      }
    }
    this.save();
  }

  drainBreedEvents() {
    if (!this._breedEvents.length) return [];
    const out = [...this._breedEvents];
    this._breedEvents = [];
    return out;
  }

  getCollectionSummary() {
    let discovered = 0;
    let totalCopies = 0;
    let variantHits = { shiny: 0, mutant: 0, primal: 0 };
    const byStage = {};
    for (const t of this.data.tiers) byStage[t.stage] = { discovered: 0, total: 0 };
    for (const c of this.data.cards) {
      byStage[c.stage].total++;
      const e = this.state.cards[c.id];
      if (e?.discovered) {
        discovered++;
        byStage[c.stage].discovered++;
      }
      if (e) {
        totalCopies += this.getTotalCopies(c.id);
        variantHits.shiny += e.shiny || 0;
        variantHits.mutant += e.mutant || 0;
        variantHits.primal += e.primal || 0;
      }
    }
    return { discovered, total: this.data.cards.length, totalCopies, variantHits, byStage };
  }

  // ---- 挂机、派遣计时、生机繁衍与离线收益 ----
  tick(dtSeconds) {
    if (dtSeconds <= 0) return;
    const eff = dtSeconds * (this.state.speed || 1);
    const rates = this.getProductionRates();
    for (const [k, v] of Object.entries(rates)) {
      if (v > 0) this.state.res[k] = (this.state.res[k] || 0) + v * eff;
    }

    // 推进进行中的派遣委托
    for (const exp of this.state.expeditions || []) {
      if (exp.status === 'running') {
        exp.elapsedSec = (exp.elapsedSec || 0) + eff * (exp.speedMult || 1);
        if (exp.elapsedSec >= exp.durationSec) {
          exp.elapsedSec = exp.durationSec;
          exp.status = 'completed';
        }
      }
    }

    // 生机谱系羁绊：定时繁衍低中阶物种（限制 ≤ 最高阶 - 2 且单帧限额 3 次，防 S10 复制刷资源与事件积压）
    const ev = this.getBoardEvaluation();
    if (ev.verdantBreedInterval > 0 && ev.slots.length > 0) {
      this.state.breedTimer = (this.state.breedTimer || 0) + eff;
      const due = Math.floor(this.state.breedTimer / ev.verdantBreedInterval);
      if (due > 0) {
        this.state.breedTimer -= due * ev.verdantBreedInterval;
        const cap = Math.min(due, 3);
        const maxBreedStage = Math.max(1, this.getHighestUnlockedStage() - 2);
        let pool = ev.slots.filter(s => s.card.stage <= maxBreedStage);
        if (!pool.length) {
          const minStage = Math.min(...ev.slots.map(s => s.card.stage));
          pool = ev.slots.filter(s => s.card.stage === minStage);
        }
        for (let b = 0; b < cap; b++) {
          const chosen = pool[Math.floor(Math.random() * pool.length)];
          const variant = Math.random() < ev.verdantBreedShinyChance ? 'shiny' : 'normal';
          this.addCard(chosen.id, variant, 1);
          this.state.stats.bredCards = (this.state.stats.bredCards || 0) + 1;
          this._breedEvents.push({ card: chosen.card, variant });
        }
        if (this._breedEvents.length > 20) {
          this._breedEvents = this._breedEvents.slice(-20);
        }
      }
    }

    this.state.lastTick = Date.now();
  }

  applyOfflineEarnings() {
    const now = Date.now();
    const rawSec = Math.max(0, (now - (this.state.lastTick || now)) / 1000);
    if (rawSec < 15) return null;
    const ev = this.getBoardEvaluation();
    const capHours = (this.data.rules.offline_cap_hours || 12) + (ev.offlineExtraHours || 0);
    const capSec = capHours * 3600;
    const sec = Math.min(rawSec, capSec);

    // 离线期间同步推进派遣倒计时
    let completedOffline = 0;
    for (const exp of this.state.expeditions || []) {
      if (exp.status === 'running') {
        exp.elapsedSec = (exp.elapsedSec || 0) + sec * (exp.speedMult || 1);
        if (exp.elapsedSec >= exp.durationSec) {
          exp.elapsedSec = exp.durationSec;
          exp.status = 'completed';
          completedOffline++;
        }
      }
    }

    const rates = this.getProductionRates();
    const gained = {};
    let any = false;
    for (const [k, v] of Object.entries(rates)) {
      if (v > 0) {
        const amt = v * sec;
        this.state.res[k] = (this.state.res[k] || 0) + amt;
        gained[k] = amt;
        any = true;
      }
    }
    this.state.lastTick = now;
    if (!any && completedOffline === 0) return null;
    this.save();
    return { seconds: sec, capped: rawSec > capSec, capHours, completedOffline, gained };
  }

  getHighestUnlockedStage() {
    let maxStage = 0;
    for (const c of this.data.cards) {
      if (this.isDiscovered(c.id) && c.stage > maxStage) {
        maxStage = c.stage;
      }
    }
    return maxStage;
  }

  getMilestonesStatus() {
    const claimedSet = new Set(this.state.claimedMilestones || []);
    return MILESTONES.map(m => {
      const done = Boolean(m.check(this));
      const claimed = claimedSet.has(m.id);
      return {
        id: m.id,
        title: m.title,
        desc: m.desc,
        reward: m.reward,
        done,
        claimed,
        claimable: done && !claimed,
        progressText: m.progress(this),
      };
    });
  }

  getClaimableMilestoneCount() {
    return this.getMilestonesStatus().filter(m => m.claimable).length;
  }

  claimMilestone(id) {
    const m = MILESTONES.find(x => x.id === id);
    if (!m) throw new Error('未知里程碑');
    if (!Array.isArray(this.state.claimedMilestones)) this.state.claimedMilestones = [];
    if (this.state.claimedMilestones.includes(id)) throw new Error('该里程碑奖励已领取');
    if (!m.check(this)) throw new Error('该里程碑尚未达成');
    for (const [k, v] of Object.entries(m.reward)) {
      this.state.res[k] = (this.state.res[k] || 0) + v;
    }
    this.state.claimedMilestones.push(id);
    this.save();
    return { id: m.id, title: m.title, reward: { ...m.reward } };
  }

  getManualCatalyzeGain() {
    const ev = this.getBoardEvaluation();
    const base = Math.max(1, Math.floor((this.getProductionRates().rna || 0) * 0.06) + 1);
    return Math.round(base * (ev.catalyzeMult || 1));
  }

  manualCatalyze({ bypassCooldown = false } = {}) {
    const now = Date.now();
    if (!bypassCooldown && now - this._lastCatalyzeAt < 250) {
      return 0;
    }
    this._lastCatalyzeAt = now;
    const gain = this.getManualCatalyzeGain();
    this.state.res.rna = (this.state.res.rna || 0) + gain;
    this.state.stats.manualClicks++;
    return gain;
  }

  // ---- 安全提纯（分解多余普通卡，受晶岩羁绊加成，并保护派遣锁卡） ----
  getRecycleValue(cardId) {
    const card = this.cardById[cardId];
    if (!card) throw new Error('未知卡牌');
    const ev = this.getBoardEvaluation();
    const mult = 1 + (ev.recycleBonus || 0);
    return {
      res: card.res,
      zh: card.resZh,
      amount: Math.max(1, Math.round(card.rate * 10 * mult)),
    };
  }

  getSafeKeepCount(cardId) {
    const card = this.cardById[cardId];
    if (!card) return 1;
    let maxNeed = 0;
    for (const uid of card.usedBy || []) {
      const uc = this.cardById[uid];
      const p = uc?.recipe?.parents?.find(x => x.id === cardId);
      if (p && p.copies > maxNeed) maxNeed = p.copies;
    }
    return Math.max(1, maxNeed + 1);
  }

  recycleCard(cardId, count = 1, variant = 'normal') {
    const card = this.cardById[cardId];
    if (!card) throw new Error('未知卡牌');
    const qty = Math.floor(count);
    if (!Number.isFinite(qty) || qty < 1) throw new Error('提纯数量无效');
    if (!VARIANT_ORDER.includes(variant)) throw new Error('未知变体类型');
    const e = this.getEntry(cardId);
    const haveVariant = e?.[variant] || 0;
    const maxFreeTotal = this.getAvailableCopiesForAction(cardId);
    if (haveVariant < qty || maxFreeTotal < qty) throw new Error('可用空闲卡牌数量不足（派遣中卡牌已锁定保护）');
    const val = this.getRecycleValue(cardId);
    const total = val.amount * qty;
    e[variant] = haveVariant - qty;
    this.state.res[val.res] = (this.state.res[val.res] || 0) + total;
    this.state.stats.recycled = (this.state.stats.recycled || 0) + qty;
    if (this.getTotalCopies(cardId) <= 0) {
      this.unequipCard(cardId);
      this._pruneSquadIfZero(cardId);
    }
    this.save();
    return { res: val.res, zh: val.zh, total, count: qty };
  }

  getBatchRecyclePreview() {
    let totalCards = 0;
    const items = [];
    const gained = {};
    for (const c of this.data.cards) {
      const e = this.getEntry(c.id);
      if (!e) continue;
      const normalCnt = e.normal || 0;
      const keep = this.getSafeKeepCount(c.id);
      const maxFree = this.getAvailableCopiesForAction(c.id);
      const surplus = Math.min(normalCnt - keep, maxFree - (this.isOnBoard(c.id) ? 1 : 0));
      if (surplus > 0) {
        const val = this.getRecycleValue(c.id);
        const amt = val.amount * surplus;
        totalCards += surplus;
        items.push({ id: c.id, count: surplus, res: val.res, amount: amt });
        gained[val.res] = (gained[val.res] || 0) + amt;
      }
    }
    return { totalCards, items, gained };
  }

  batchRecycleSurplus() {
    const preview = this.getBatchRecyclePreview();
    if (preview.totalCards <= 0) {
      return { totalCards: 0, gained: {} };
    }
    for (const it of preview.items) {
      const e = this.state.cards[it.id];
      e.normal = Math.max(0, (e.normal || 0) - it.count);
      this.state.res[it.res] = (this.state.res[it.res] || 0) + it.amount;
    }
    this.state.stats.recycled = (this.state.stats.recycled || 0) + preview.totalCards;
    this.save();
    return { totalCards: preview.totalCards, gained: preview.gained };
  }

  // ---- 卡包解锁、10 阶获取路线与智能指引 ----
  getPackUnlockStatus(packId) {
    const pack = this.packById[packId];
    if (!pack) return { unlocked: false, progressText: '', hint: '未知卡包' };
    if (this.state.unlockAllPacks || !pack.unlock) {
      return { unlocked: true, progressText: '已解锁', hint: '' };
    }
    const u = pack.unlock;
    const summary = this.getCollectionSummary();
    if (u.type === 'stage1_species') {
      const s1 = summary.byStage[1].discovered;
      const hasS2 = this.getHighestUnlockedStage() >= 2;
      const unlocked = s1 >= u.count || hasS2;
      return {
        unlocked,
        progressText: hasS2 ? '已解锁第 2 阶' : `${Math.min(u.count, s1)} / ${u.count} 种原始汤`,
        hint: u.hint || '',
      };
    }
    if (u.type === 'stage') {
      const high = this.getHighestUnlockedStage();
      const targetStage = u.stage;
      const unlocked = high >= targetStage;
      const t = this.tierByStage[targetStage];
      return {
        unlocked,
        progressText: unlocked ? '已解锁' : `需先获得第 ${targetStage} 阶「${t?.eraZh || ''}」`,
        hint: u.hint || '',
      };
    }
    return { unlocked: true, progressText: '已解锁', hint: '' };
  }

  isPackUnlocked(packId) {
    return this.getPackUnlockStatus(packId).unlocked;
  }

  getStageRoadmap() {
    const summary = this.getCollectionSummary();
    const high = this.getHighestUnlockedStage();
    const nextFocusStage = Math.min(10, Math.max(1, high + 1));
    const copiesMap = this.data.rules?.copies_per_parent || {};

    return this.data.tiers.map(t => {
      const stageCards = this.data.cards.filter(c => c.stage === t.stage);
      const dropPacks = this.data.packs
        .filter(p => p.odds[t.rarity])
        .map(p => ({
          id: p.id,
          zh: p.zh,
          prob: p.odds[t.rarity],
          unlocked: this.isPackUnlocked(p.id),
        }));
      const st = summary.byStage[t.stage];
      const nextTier = this.tierByStage[t.stage + 1];
      const sampleRecipe = stageCards.find(c => c.recipe)?.recipe || null;
      const synthCostEntry = sampleRecipe ? Object.entries(sampleRecipe.cost)[0] : null;
      const prevTier = this.tierByStage[t.stage - 1];
      let synthSummary = '初始分子：通过开「原始汤卡包」直接获取';
      if (t.stage === 10) {
        synthSummary = '终局合成：需集齐全部 2 张第 9 阶星辰卡 + ' + fmtNum(synthCostEntry?.[1] || 0) + ' ' + (this.resById[synthCostEntry?.[0]]?.zh || '');
      } else if (t.stage >= 2 && synthCostEntry && prevTier) {
        const copies = copiesMap[t.stage] || 1;
        synthSummary = `2 种第 ${t.stage - 1} 阶「${prevTier.eraZh}」各 ×${copies} + ${fmtNum(synthCostEntry[1])} ${this.resById[synthCostEntry[0]]?.zh || ''}`;
      }
      return {
        stage: t.stage,
        eraZh: t.eraZh,
        rarity: t.rarity,
        rarityZh: t.rarityZh,
        color: t.color,
        res: t.res,
        resZh: t.resZh,
        nextUsage: nextTier ? `用于合成第 ${nextTier.stage} 阶「${nextTier.eraZh}」` : '终极星辰收藏资源',
        total: st.total,
        discovered: st.discovered,
        unlocked: st.discovered > 0,
        isNextFocus: t.stage === nextFocusStage && st.discovered === 0,
        dropPacks,
        canDropFromPack: dropPacks.length > 0,
        synthSummary,
        sampleCards: stageCards.slice(0, 3).map(c => ({ id: c.id, zh: c.zh, discovered: this.isDiscovered(c.id), color: c.color })),
      };
    });
  }

  getNextStepGuide() {
    const summary = this.getCollectionSummary();
    const freeRem = this.getFreePackCooldownMs('soup');
    if (this.state.stats.packsOpened === 0) {
      return {
        title: '第 1 步：撕开免费的「原始汤卡包」',
        detail: '获得最初 5 张化学分子卡并开始每秒自动产出 RNA，后续卡包和合成阶段会随收集逐步解锁。',
        actionLabel: '立即去开首包',
        actionType: 'free_soup',
        actionPayload: null,
      };
    }
    const prok = this.getPackUnlockStatus('prokaryote');
    if (!prok.unlocked) {
      return {
        title: `第 2 步：解锁「原核卡包」（${prok.progressText}）`,
        detail: `挂机积累 120 RNA 继续开「原始汤卡包」收集不同分子${freeRem === 0 ? '（当前还有 1 包免费包可领）' : ''}，集齐 6 种即解锁原核卡包。`,
        actionLabel: '查看 10 阶路线',
        actionType: 'tab',
        actionPayload: 'roadmap',
      };
    }
    const high = this.getHighestUnlockedStage();
    if (high < 2) {
      return {
        title: '第 3 步：获取第 2 阶「原核细胞」开始产 DNA',
        detail: '可以通过已解锁的「原核卡包」开出，或凑齐 2 种原始汤分子各 3 张 + 1.5K RNA 在合成页进化。',
        actionLabel: '前往合成第 2 阶',
        actionType: 'evolve_stage',
        actionPayload: 2,
      };
    }
    if (high < 6) {
      const next = high + 1;
      const nextTier = this.tierByStage[next];
      const drop = this.data.packs.filter(p => p.odds[nextTier.rarity]).map(p => p.zh);
      return {
        title: `当前目标：突破第 ${next} 阶「${nextTier.eraZh}」(${nextTier.rarity})`,
        detail: drop.length
          ? `你已进入第 ${high} 阶！可通过 ${drop.join(' / ')} 抽取，或前往合成页用第 ${high} 阶物种进化。`
          : `通过合成进化即可解锁第 ${next} 阶「${nextTier.eraZh}」。`,
        actionLabel: `查看第 ${next} 阶合成`,
        actionType: 'evolve_stage',
        actionPayload: next,
      };
    }
    if (high < 10) {
      const next = high + 1;
      const nextTier = this.tierByStage[next];
      return {
        title: `终局冲刺：合成第 ${next} 阶「${nextTier.eraZh}」(${nextTier.rarity})`,
        detail: '第 7–10 阶无法通过开包获得，必须用上一阶物种配合资源逐级合成，直至诞生「最初的火花」。',
        actionLabel: `前往合成第 ${next} 阶`,
        actionType: 'evolve_stage',
        actionPayload: next,
      };
    }
    return {
      title: '恭喜达成宇宙奇点！',
      detail: `已收集 ${summary.discovered} / ${summary.total} 种物种，可继续补齐全部全息图鉴与稀有变体。`,
      actionLabel: '查看完整图鉴',
      actionType: 'tab',
      actionPayload: 'codex',
    };
  }

  // ---- 卡包逻辑 ----
  getFreePackCooldownMs(packId) {
    const pack = this.packById[packId];
    if (!pack?.free_every_hours) return null;
    const last = this.state.freePackAt[packId] || 0;
    const ev = this.getBoardEvaluation();
    const speedFactor = 1 + (ev.freeCooldownSpeed || 0);
    const interval = (pack.free_every_hours * 3600 * 1000) / speedFactor;
    const rem = Math.max(0, last + interval - Date.now());
    return rem;
  }

  getTicketCount(packId) {
    return this.state.tickets?.[packId] || 0;
  }

  canAffordCost(cost, times = 1) {
    for (const [k, v] of Object.entries(cost)) {
      if ((this.state.res[k] || 0) < v * times) return false;
    }
    return true;
  }

  spendCost(cost, times = 1) {
    for (const [k, v] of Object.entries(cost)) {
      this.state.res[k] = Math.max(0, (this.state.res[k] || 0) - v * times);
    }
  }

  rollVariant(boost = 1) {
    const effBoost = Math.min(MAX_VARIANT_BOOST, Math.max(0.1, boost));
    const r = Math.random();
    const primal = Math.min(0.008, (this.variantById.primal.odds || 1 / 4000) * effBoost);
    const mutant = Math.min(0.05, (this.variantById.mutant.odds || 1 / 400) * effBoost);
    const shiny = Math.min(0.22, (this.variantById.shiny.odds || 1 / 40) * effBoost);
    if (r < primal) return 'primal';
    if (r < primal + mutant) return 'mutant';
    if (r < primal + mutant + shiny) return 'shiny';
    return 'normal';
  }

  rollRarity(odds, minRarity = null) {
    const minStage = minRarity ? this.tierByRarity[minRarity].stage : 0;
    const entries = Object.entries(odds).filter(([r]) => this.tierByRarity[r].stage >= minStage);
    const total = entries.reduce((s, [, p]) => s + p, 0);
    let x = Math.random() * total;
    for (const [r, p] of entries) {
      x -= p;
      if (x <= 0) return r;
    }
    return entries[entries.length - 1][0];
  }

  openPack(packId, { useFree = false, useTicket = false, count = 1 } = {}) {
    const pack = this.packById[packId];
    if (!pack) throw new Error('未知卡包');
    if (useTicket) {
      if (this.getTicketCount(packId) < 1) throw new Error('没有可用的免费卡包券');
      this.state.tickets[packId] -= 1;
      count = 1;
    } else if (useFree) {
      if (this.getFreePackCooldownMs(packId) !== 0) throw new Error('免费卡包尚未冷却完成');
      this.state.freePackAt[packId] = Date.now();
      count = 1;
    } else {
      const unlockSt = this.getPackUnlockStatus(packId);
      if (!unlockSt.unlocked) {
        throw new Error(`该卡包尚未解锁：${unlockSt.hint}`);
      }
      if (!this.canAffordCost(pack.cost, count)) throw new Error('资源不足');
      this.spendCost(pack.cost, count);
    }

    const ev = this.getBoardEvaluation();
    const relicB = this.getRelicBonuses();
    const baseVariantBoost = (ev.variantOddsMult || 1) * relicB.variantOddsMult;
    const pulls = [];
    this._lastMutagensConsumed = {};
    for (let pIdx = 0; pIdx < count; pIdx++) {
      this.state.stats.packsOpened++;
      const pityRule = pack.pity;
      let hitPityTarget = false;
      const pityBefore = this.state.pity[packId] || 0;
      const forcePity = pityRule && (pityBefore + 1 >= pityRule.packs);

      // 每包消耗 1 支激活中的定向诱变剂，耗尽即自动卸载
      let packMut = null;
      if (this.state.activeMutagen && this.getMutagenCount(this.state.activeMutagen) > 0) {
        packMut = this.state.activeMutagen;
        this.state.mutagens[packMut] -= 1;
        this._lastMutagensConsumed[packMut] = (this._lastMutagensConsumed[packMut] || 0) + 1;
        if (this.state.mutagens[packMut] <= 0) {
          this.state.activeMutagen = null;
        }
      }
      const variantBoost = Math.min(MAX_VARIANT_BOOST, baseVariantBoost * (packMut === 'shiny' ? 3.0 : 1.0));
      const targetAff = packMut && packMut !== 'shiny' ? packMut : null;

      for (let i = 0; i < pack.cards; i++) {
        const isLast = i === pack.cards - 1;
        let minRarity = null;
        if (isLast && pack.guarantee?.slot === 'last') {
          minRarity = pack.guarantee.min;
        }
        let rarity;
        if (isLast && forcePity && !hitPityTarget) {
          rarity = pityRule.min;
        } else if (pityRule && !hitPityTarget && pityBefore >= 20 && Math.random() < (pityBefore - 19) * 0.03) {
          // 软保底：寒武纪第 21 抽起每抽额外 +3% LR 概率
          rarity = pityRule.min;
        } else {
          rarity = this.rollRarity(pack.odds, minRarity);
        }
        if (pityRule && this.tierByRarity[rarity].stage >= this.tierByRarity[pityRule.min].stage) {
          hitPityTarget = true;
        }
        const pool = this.cardsByRarity[rarity];
        let card;
        if (targetAff) {
          const weights = pool.map(c => c.aff.includes(targetAff) ? 3.5 : 1.0);
          const totalW = weights.reduce((s, w) => s + w, 0);
          let r = Math.random() * totalW;
          card = pool[pool.length - 1];
          for (let j = 0; j < pool.length; j++) {
            r -= weights[j];
            if (r <= 0) { card = pool[j]; break; }
          }
        } else {
          card = pool[Math.floor(Math.random() * pool.length)];
        }
        const variant = this.rollVariant(variantBoost);
        const isNew = this.addCard(card.id, variant, 1);
        this.state.stats.cardsPulled++;
        if (this.state.board.length < this.getBoardCapacity() && !this.isOnBoard(card.id)) {
          this.state.board.push(card.id);
        }
        pulls.push({ card, variant, isNew });
      }

      if (pityRule) {
        this.state.pity[packId] = hitPityTarget ? 0 : pityBefore + 1;
      }
    }

    // 单包按稀有度升序排布，最稀有/变体压轴放最后揭示
    if (count === 1) {
      pulls.sort((a, b) => {
        if (a.card.stage !== b.card.stage) return a.card.stage - b.card.stage;
        return VARIANT_ORDER.indexOf(a.variant) - VARIANT_ORDER.indexOf(b.variant);
      });
    }

    this._syncBoardPreset();
    this.save();
    return pulls;
  }

  // ---- 进化合成（集成熔火省材、遗物加成、派遣锁卡保护与星辉双产） ----
  getRecipeStatus(cardId) {
    const card = this.cardById[cardId];
    if (!card?.recipe) return null;
    const ev = this.getBoardEvaluation();
    const relicB = this.getRelicBonuses();
    const discount = Math.min(MAX_SYNTH_DISCOUNT, (ev.synthCostDiscount || 0) + relicB.synthDiscountBonus);
    const doubleChance = Math.min(MAX_DOUBLE_CHANCE, (ev.astralDoubleChance || 0) + relicB.doubleChanceBonus);

    const parents = card.recipe.parents.map(p => {
      const have = this.getAvailableCopiesForAction(p.id);
      const totalHave = this.getTotalCopies(p.id);
      return {
        id: p.id,
        card: this.cardById[p.id],
        need: p.copies,
        have,
        busy: totalHave - have,
        ok: have >= p.copies,
      };
    });
    const costs = Object.entries(card.recipe.cost).map(([res, rawNeed]) => {
      const need = Math.max(1, Math.round(rawNeed * (1 - discount)));
      const have = this.state.res[res] || 0;
      return { res, zh: this.resById[res].zh, need, rawNeed, discounted: discount > 0, have, ok: have >= need };
    });
    const canCraft = parents.every(p => p.ok) && costs.every(c => c.ok);

    let willConsumeRareVariant = false;
    for (const p of parents) {
      const e = this.getEntry(p.id);
      if (e && (e.normal || 0) < p.need && p.have >= p.need) {
        willConsumeRareVariant = true;
      }
    }

    let maxTimes = Infinity;
    for (const p of parents) maxTimes = Math.min(maxTimes, Math.floor(p.have / p.need));
    for (const c of costs) maxTimes = Math.min(maxTimes, Math.floor(c.have / c.need));
    if (!Number.isFinite(maxTimes)) maxTimes = 0;

    const ratios = [
      ...parents.map(p => Math.min(1, p.need > 0 ? p.have / p.need : 1)),
      ...costs.map(c => Math.min(1, c.need > 0 ? c.have / c.need : 1)),
    ];
    const progress = ratios.length ? ratios.reduce((a, b) => a + b, 0) / ratios.length : 0;

    return {
      card,
      parents,
      costs,
      canCraft,
      willConsumeRareVariant,
      maxTimes,
      progress,
      discount,
      astralDoubleChance: doubleChance,
      relicDiscountBonus: relicB.synthDiscountBonus,
      relicDoubleBonus: relicB.doubleChanceBonus,
    };
  }

  getCraftableCount() {
    let n = 0;
    for (const c of this.data.cards) {
      if (c.recipe && this.getRecipeStatus(c.id).canCraft) n++;
    }
    return n;
  }

  consumeCopiesLowestFirst(id, need) {
    const e = this.state.cards[id];
    let left = need;
    let highestConsumed = 0;
    for (let i = 0; i < VARIANT_ORDER.length && left > 0; i++) {
      const v = VARIANT_ORDER[i];
      const take = Math.min(e[v] || 0, left);
      if (take > 0) {
        e[v] -= take;
        left -= take;
        highestConsumed = Math.max(highestConsumed, i);
      }
    }
    return highestConsumed;
  }

  evolveCard(cardId, times = 1) {
    const st = this.getRecipeStatus(cardId);
    if (!st || !st.canCraft || times < 1 || times > st.maxTimes) {
      throw new Error('材料或资源不足，无法合成');
    }
    const ev = this.getBoardEvaluation();
    const relicB = this.getRelicBonuses();
    const doubleChance = Math.min(MAX_DOUBLE_CHANCE, (ev.astralDoubleChance || 0) + relicB.doubleChanceBonus);
    const discountedCost = {};
    for (const c of st.costs) discountedCost[c.res] = c.need;

    const results = [];
    for (let t = 0; t < times; t++) {
      const preserved = (ev.preserveParentChance || 0) > 0 && Math.random() < ev.preserveParentChance;
      let maxParentTier = 0;
      if (!preserved) {
        for (const p of st.parents) {
          const consumedTier = this.consumeCopiesLowestFirst(p.id, p.need);
          maxParentTier = Math.max(maxParentTier, consumedTier);
          if (this.getTotalCopies(p.id) <= 0) {
            this.unequipCard(p.id);
            this._pruneSquadIfZero(p.id);
          }
        }
      }
      this.spendCost(discountedCost, 1);
      const boost = (maxParentTier === 0 ? 1 : maxParentTier === 1 ? 6 : maxParentTier === 2 ? 25 : 80) * (ev.variantOddsMult || 1) * relicB.variantOddsMult;
      const variant = this.rollVariant(boost);
      const isNew = this.addCard(cardId, variant, 1);
      const doubled = doubleChance > 0 && Math.random() < doubleChance;
      if (doubled) {
        this.addCard(cardId, 'normal', 1);
      }
      if (this.state.board.length < this.getBoardCapacity() && !this.isOnBoard(cardId)) {
        this.state.board.push(cardId);
      }
      this.state.stats.evolutions++;
      results.push({ card: st.card, variant, isNew, doubled, preserved });
    }
    this._syncBoardPreset();
    this.save();
    return results;
  }

  // ---- 定向诱变剂 ----
  getMutagenCount(id) {
    if (!MUTAGEN_DEFS[id]) return 0;
    return this.state.mutagens?.[id] || 0;
  }

  getTotalMutagens() {
    return Object.values(this.state.mutagens || {}).reduce((s, n) => s + (n || 0), 0);
  }

  addMutagen(id, count = 1) {
    if (!MUTAGEN_DEFS[id]) throw new Error(`未知诱变剂: ${id}`);
    const qty = Math.max(0, Math.floor(count));
    if (!this.state.mutagens) this.state.mutagens = createEmptyMutagens();
    this.state.mutagens[id] = (this.state.mutagens[id] || 0) + qty;
  }

  setActiveMutagen(id) {
    if (!id) {
      this.state.activeMutagen = null;
      this.save();
      return null;
    }
    if (!MUTAGEN_DEFS[id]) throw new Error('未知诱变剂');
    if (this.getMutagenCount(id) <= 0) throw new Error(`当前没有可用的「${MUTAGEN_DEFS[id].name}」`);
    this.state.activeMutagen = id;
    this.save();
    return id;
  }

  drainLastMutagensConsumed() {
    const out = this._lastMutagensConsumed || {};
    this._lastMutagensConsumed = {};
    return out;
  }

  // ---- 试炼小队与演化试炼（大灭绝编年史 + 食物链肉鸽爬塔） ----
  _pruneSquadIfZero(cardId) {
    if (!Array.isArray(this.state.squad)) return;
    this.state.squad = this.state.squad.filter(id => id !== cardId);
  }

  setSquad(cardIds) {
    if (!Array.isArray(cardIds)) throw new Error('小队数据无效');
    const seen = new Set();
    const cleaned = [];
    for (const id of cardIds) {
      if (seen.has(id)) continue;
      if (!this.cardById[id] || this.getTotalCopies(id) <= 0) continue;
      seen.add(id);
      cleaned.push(id);
      if (cleaned.length >= MAX_SQUAD_SIZE) break;
    }
    this.state.squad = cleaned;
    this.save();
    return [...cleaned];
  }

  autoBuildSquad(counterAffs = []) {
    const counterSet = new Set(counterAffs || []);
    const candidates = this.data.cards
      .filter(c => this.getTotalCopies(c.id) > 0)
      .map(c => {
        const st = computeCardCombatStats(c, this);
        const counterMatch = counterSet.size > 0 && c.aff.some(a => counterSet.has(a));
        const score = st.power * (counterMatch ? 1.28 : 1.0);
        return { id: c.id, score, aff: c.aff };
      })
      .sort((a, b) => b.score - a.score);

    const picked = [];
    const affCnt = {};
    const pool = [...candidates];
    while (picked.length < MAX_SQUAD_SIZE && pool.length > 0) {
      let bestIdx = 0;
      let bestVal = -1;
      for (let i = 0; i < Math.min(pool.length, 18); i++) {
        const it = pool[i];
        let bonus = 1;
        for (const a of it.aff) {
          if (affCnt[a] === 1) bonus += 0.14;
        }
        const v = it.score * bonus;
        if (v > bestVal) {
          bestVal = v;
          bestIdx = i;
        }
      }
      const chosen = pool.splice(bestIdx, 1)[0];
      picked.push(chosen.id);
      for (const a of chosen.aff) affCnt[a] = (affCnt[a] || 0) + 1;
    }

    this.state.squad = picked;
    this.save();
    return [...picked];
  }

  getSquadStats() {
    return (this.state.squad || [])
      .filter(id => this.cardById[id] && this.getTotalCopies(id) > 0)
      .map(id => computeCardCombatStats(this.cardById[id], this));
  }

  getSquadPower() {
    return this.getSquadStats().reduce((s, u) => s + u.power, 0);
  }

  _syncDailyRollover(nowMs = Date.now()) {
    const today = getChinaDateKey(nowMs);
    if (this.state.dailyBossClears.date !== today) {
      this.state.dailyBossClears = { date: today, bosses: {}, mutagenDrops: 0 };
    }
    if (this.state.dailyTowerClaimed.date !== today) {
      this.state.dailyTowerClaimed = { date: today, floors: [] };
    }
    if (this.state.dailyChallenge.date !== today) {
      const prevDates = Array.isArray(this.state.dailyChallenge.completedDates) ? this.state.dailyChallenge.completedDates : [];
      this.state.dailyChallenge = {
        ...createEmptyDailyChallengeState(),
        date: today,
        completedDates: prevDates,
      };
    }
    return today;
  }

  getBossDailySweepInfo(bossId) {
    this._syncDailyRollover();
    const clearsToday = this.state.dailyBossClears.bosses[bossId] || 0;
    const mutDrops = this.state.dailyBossClears.mutagenDrops || 0;
    let nextLabel = '今日首扫全奖';
    let mult = 1.0;
    if (clearsToday === 1 || clearsToday === 2) {
      nextLabel = `第 ${clearsToday + 1}/3 次 · 20% 资源`;
      mult = 0.20;
    } else if (clearsToday >= 3) {
      nextLabel = '今日已领完 · 练习模式';
      mult = 0;
    }
    return {
      clearsToday,
      remainingRewardSweeps: Math.max(0, 3 - clearsToday),
      nextMult: mult,
      nextLabel,
      mutagenDropsToday: mutDrops,
      mutagenCap: DAILY_BOSS_MUTAGEN_CAP,
      canDropMutagen: clearsToday === 0 && mutDrops < DAILY_BOSS_MUTAGEN_CAP,
    };
  }

  getTowerDailyClaimedFloors() {
    this._syncDailyRollover();
    return [...(this.state.dailyTowerClaimed.floors || [])];
  }

  challengeExtinctionBoss(bossId) {
    this._syncDailyRollover();
    const boss = BOSS_BY_ID[bossId];
    if (!boss) throw new Error('未知灭绝灾厄 Boss');
    if (!this.state.squad.length) {
      this.autoBuildSquad(boss.counterAffs);
    }
    const squadIds = this.state.squad.filter(id => this.cardById[id] && this.getTotalCopies(id) > 0);
    if (!squadIds.length) {
      throw new Error('请先开卡包获取物种卡牌，再组建试炼小队');
    }

    const battle = simulateBattle(squadIds, boss, { engine: this });
    const firstClear = battle.won && !this.state.clearedBosses.includes(bossId);
    const rewards = { res: {}, mutagens: {}, ticketPackId: null, relic: null, firstClear, practiceOnly: false, reducedSweep: false };
    let newBadges = [];

    if (battle.won) {
      this.state.stats.trialsWon = (this.state.stats.trialsWon || 0) + 1;
      if (firstClear) {
        this.state.clearedBosses.push(bossId);
        if (boss.relicId && !this.state.relics.includes(boss.relicId)) {
          this.state.relics.push(boss.relicId);
          rewards.relic = RELIC_DEFS[boss.relicId];
        }
        for (const [k, v] of Object.entries(boss.firstRewards.res || {})) {
          this.state.res[k] = (this.state.res[k] || 0) + v;
          rewards.res[k] = v;
        }
        for (const [mid, qty] of Object.entries(boss.firstRewards.mutagens || {})) {
          this.addMutagen(mid, qty);
          rewards.mutagens[mid] = qty;
        }
        if (boss.firstRewards.ticketPackId) {
          const pid = boss.firstRewards.ticketPackId;
          this.state.tickets[pid] = (this.state.tickets[pid] || 0) + 1;
          rewards.ticketPackId = pid;
        }
      } else {
        // 多模型审计修正：重复扫荡第1次全奖（诱变剂受全局日上限3支约束），第2-3次20%资源无诱变剂，第4+次纯练习
        const sweepCnt = this.state.dailyBossClears.bosses[bossId] || 0;
        this.state.dailyBossClears.bosses[bossId] = sweepCnt + 1;
        if (sweepCnt === 0) {
          for (const [k, v] of Object.entries(boss.repeatRewards.res || {})) {
            this.state.res[k] = (this.state.res[k] || 0) + v;
            rewards.res[k] = v;
          }
          if (boss.repeatRewards.mutagen && this.state.dailyBossClears.mutagenDrops < DAILY_BOSS_MUTAGEN_CAP) {
            this.addMutagen(boss.repeatRewards.mutagen, 1);
            rewards.mutagens[boss.repeatRewards.mutagen] = 1;
            this.state.dailyBossClears.mutagenDrops += 1;
          }
        } else if (sweepCnt < 3) {
          rewards.reducedSweep = true;
          for (const [k, v] of Object.entries(boss.repeatRewards.res || {})) {
            const amt = Math.max(1, Math.round(v * 0.20));
            this.state.res[k] = (this.state.res[k] || 0) + amt;
            rewards.res[k] = amt;
          }
        } else {
          rewards.practiceOnly = true;
        }
      }
      newBadges = this.evaluateAchievements({ battle, isBoss: true });
    }

    this.save();
    return { boss, battle, rewards, newBadges };
  }

  // ---- 食物链肉鸽爬塔（10 层，多模型审计后：反压阶连续指数 + 每日每层首通领奖 + 存活优于阵亡） ----
  startTowerRun(squadIds = null) {
    let team = Array.isArray(squadIds) && squadIds.length ? squadIds : this.state.squad;
    if (!team || !team.length) {
      team = this.autoBuildSquad();
    }
    team = [...new Set(team.filter(id => this.cardById[id] && this.getTotalCopies(id) > 0))].slice(0, MAX_SQUAD_SIZE);
    if (!team.length) {
      throw new Error('请先开卡包获取物种卡牌，再开始爬塔挑战');
    }
    // 反压阶公式：按指数战力均值反推等效阶，且不低于队内最高阶 - 0.6
    const avgScale = team.reduce((s, id) => s + Math.pow(2.15, (this.cardById[id].stage || 1) - 1), 0) / team.length;
    const equivStage = Math.log(avgScale) / Math.log(2.15) + 1;
    const maxStage = Math.max(...team.map(id => this.cardById[id].stage));
    const useRef = Math.max(1, Math.min(9, Number(Math.max(equivStage, maxStage - 0.6).toFixed(2))));

    const hpRatios = {};
    for (const id of team) hpRatios[id] = 1.0;

    this.state.tower = {
      floor: 1,
      clearedFloors: 0,
      refStage: useRef,
      squad: team,
      hpRatios,
      buffs: [],
      pendingChoices: null,
      bankedRes: {},
      bankedMutagens: {},
      bankedTickets: {},
      status: 'active', // 'active' | 'choose_buff' | 'won' | 'lost'
    };
    this.save();
    return this.getTowerSnapshot();
  }

  getTowerSnapshot() {
    const tw = this.state.tower;
    if (!tw) return null;
    const enemy = tw.floor <= TOWER_MAX_FLOOR ? generateTowerFloorEnemy(tw.floor, tw.refStage, this.data) : null;
    return {
      ...tw,
      maxFloor: TOWER_MAX_FLOOR,
      enemy,
    };
  }

  fightTowerFloor() {
    this._syncDailyRollover();
    const tw = this.state.tower;
    if (!tw || tw.status !== 'active') throw new Error('当前不在可战斗的爬塔层数');
    const enemy = generateTowerFloorEnemy(tw.floor, tw.refStage, this.data);
    const battle = simulateBattle(tw.squad, enemy, {
      engine: this,
      rogueBuffs: tw.buffs,
      initialHpRatioMap: tw.hpRatios,
    });

    if (battle.won) {
      this.state.stats.trialsWon = (this.state.stats.trialsWon || 0) + 1;
      tw.clearedFloors = tw.floor;
      if (tw.floor > (this.state.bestTowerFloor || 0)) {
        this.state.bestTowerFloor = tw.floor;
      }

      // 每日每层首通领奖（防反复重开刷第 5 层卡包券与诱变剂）
      const alreadyClaimed = this.state.dailyTowerClaimed.floors.includes(tw.floor);
      let rewards;
      if (!alreadyClaimed) {
        this.state.dailyTowerClaimed.floors.push(tw.floor);
        this.state.res[enemy.rewardRes] = (this.state.res[enemy.rewardRes] || 0) + enemy.rewardResAmt;
        tw.bankedRes[enemy.rewardRes] = (tw.bankedRes[enemy.rewardRes] || 0) + enemy.rewardResAmt;

        this.addMutagen(enemy.rewardMutagen, 1);
        tw.bankedMutagens[enemy.rewardMutagen] = (tw.bankedMutagens[enemy.rewardMutagen] || 0) + 1;

        let ticketPackId = null;
        if (enemy.rewardTicketPackId) {
          ticketPackId = enemy.rewardTicketPackId;
          this.state.tickets[ticketPackId] = (this.state.tickets[ticketPackId] || 0) + 1;
          tw.bankedTickets[ticketPackId] = (tw.bankedTickets[ticketPackId] || 0) + 1;
        }
        rewards = {
          res: { [enemy.rewardRes]: enemy.rewardResAmt },
          mutagens: { [enemy.rewardMutagen]: 1 },
          ticketPackId,
          alreadyClaimedToday: false,
        };
      } else {
        rewards = { res: {}, mutagens: {}, ticketPackId: null, alreadyClaimedToday: true };
      }

      // 防卖死套利：幸存单位保底 25% 血，阵亡单位仅以 15% 血进入下层
      const nextRatios = {};
      for (const id of tw.squad) {
        nextRatios[id] = battle.remainingHpRatioMap[id] !== undefined
          ? Math.max(0.25, battle.remainingHpRatioMap[id])
          : 0.15;
      }
      tw.hpRatios = nextRatios;

      if (tw.floor >= TOWER_MAX_FLOOR) {
        tw.status = 'won';
        tw.pendingChoices = null;
      } else {
        tw.floor += 1;
        tw.pendingChoices = pickRogueBuffChoices(tw.buffs, 3).map(b => b.id);
        tw.status = 'choose_buff';
      }

      const newBadges = this.evaluateAchievements({ battle, isTower: true, towerFloorCleared: tw.clearedFloors });
      this.save();
      return {
        enemy,
        battle,
        clearedFloor: tw.clearedFloors,
        rewards,
        newBadges,
        finished: tw.status === 'won',
        pendingChoices: tw.pendingChoices ? tw.pendingChoices.map(id => ROGUE_BUFF_BY_ID[id]).filter(Boolean) : null,
      };
    }

    // 挑战失利：已通关层奖励均已实时入账，本轮爬塔结束
    tw.status = 'lost';
    tw.pendingChoices = null;
    this.save();
    return {
      enemy,
      battle,
      clearedFloor: tw.clearedFloors,
      rewards: null,
      newBadges: [],
      finished: true,
      pendingChoices: null,
    };
  }

  // ---- 每日确定性挑战、排行榜与 12 枚成就徽章 ----
  getDailyChallengeStatus(nowMs = Date.now()) {
    const today = this._syncDailyRollover(nowMs);
    const challenge = generateDailyChallenge(today, this.data);
    return {
      challenge,
      state: { ...this.state.dailyChallenge },
    };
  }

  _recordDailyCompletionDate(today) {
    if (!Array.isArray(this.state.dailyChallenge.completedDates)) {
      this.state.dailyChallenge.completedDates = [];
    }
    if (!this.state.dailyChallenge.completedDates.includes(today)) {
      this.state.dailyChallenge.completedDates.push(today);
      this.state.stats.dailyClearedCount = (this.state.stats.dailyClearedCount || 0) + 1;
    }
  }

  _submitDailyToLeaderboard({ playerId, playerName, avatar }) {
    const dc = this.state.dailyChallenge;
    const badgeIcon = this.state.equippedBadge ? (ACHIEVEMENT_BY_ID[this.state.equippedBadge]?.icon || '') : '';
    const entry = {
      id: playerId || 'guest',
      dateKey: dc.date,
      playerName: playerName || '游客玩家',
      avatar: avatar || '👤',
      badgeIcon,
      bossSquad: dc.bossSquad || [],
      towerSquad: dc.towerSquad || [],
      bossScore: dc.bossBest || 0,
      towerScore: dc.towerBest || 0,
      totalScore: dc.bestTotal || 0,
      source: 'local',
      isNpc: false,
    };
    localLeaderboard.submit(entry);
    return entry;
  }

  playDailyBoss(squadIds, playerMeta = {}) {
    const today = this._syncDailyRollover();
    const res = runDailyBossBattle(today, squadIds, this.data);
    const rewards = { res: {}, mutagens: {}, ticketPackId: null, alreadyClaimedToday: false };
    let newBadges = [];

    if (res.battle.won) {
      this._recordDailyCompletionDate(today);
      const dc = this.state.dailyChallenge;
      if (res.score >= (dc.bossBest || 0)) {
        dc.bossBest = res.score;
        dc.bossSquad = [...res.squad];
      }
      dc.bestTotal = (dc.bossBest || 0) + (dc.towerBest || 0);

      if (!dc.bossRewarded) {
        dc.bossRewarded = true;
        const high = Math.max(1, this.getHighestUnlockedStage());
        const tier = this.tierByStage[Math.min(high, 6)] || this.tierByStage[1];
        const amt = Math.max(120, Math.round(tier.base * 300));
        this.state.res[tier.res] = (this.state.res[tier.res] || 0) + amt;
        rewards.res[tier.res] = amt;
        this.addMutagen('shiny', 1);
        rewards.mutagens.shiny = 1;
      } else {
        rewards.alreadyClaimedToday = true;
      }
      this._submitDailyToLeaderboard(playerMeta);
      newBadges = this.evaluateAchievements({ battle: res.battle, isBoss: true, isDaily: true });
    }
    this.save();
    return { ...res, rewards, newBadges };
  }

  playDailyTower(squadIds, playerMeta = {}) {
    const today = this._syncDailyRollover();
    const res = runDailyTowerGauntlet(today, squadIds, this.data);
    const rewards = { res: {}, mutagens: {}, ticketPackId: null, alreadyClaimedToday: false };
    let newBadges = [];

    if (res.clearedFloors > 0) {
      this._recordDailyCompletionDate(today);
      const dc = this.state.dailyChallenge;
      if (res.score >= (dc.towerBest || 0)) {
        dc.towerBest = res.score;
        dc.towerSquad = [...res.squad];
      }
      dc.bestTotal = (dc.bossBest || 0) + (dc.towerBest || 0);

      if (!dc.towerRewarded && res.wonAll) {
        dc.towerRewarded = true;
        const high = Math.max(1, this.getHighestUnlockedStage());
        const tier = this.tierByStage[Math.min(high, 6)] || this.tierByStage[1];
        const amt = Math.max(160, Math.round(tier.base * 420));
        this.state.res[tier.res] = (this.state.res[tier.res] || 0) + amt;
        rewards.res[tier.res] = amt;
        const tk = high >= 4 ? 'multicell' : high >= 3 ? 'eukaryote' : high >= 2 ? 'prokaryote' : 'soup';
        this.state.tickets[tk] = (this.state.tickets[tk] || 0) + 1;
        rewards.ticketPackId = tk;
      } else if (dc.towerRewarded) {
        rewards.alreadyClaimedToday = true;
      }
      this._submitDailyToLeaderboard(playerMeta);
      const lastWinBattle = [...res.floorResults].reverse().find(f => f.battle.won)?.battle || null;
      if (lastWinBattle) {
        newBadges = this.evaluateAchievements({ battle: lastWinBattle, isTower: true, isDaily: true });
      }
    }
    this.save();
    return { ...res, rewards, newBadges };
  }

  getMyDailyReceipt(playerMeta = {}) {
    this._syncDailyRollover();
    const dc = this.state.dailyChallenge;
    if (!dc.bestTotal || dc.bestTotal <= 0) {
      throw new Error('请先完成今日至少 1 场每日挑战后再导出战绩码');
    }
    const badgeIcon = this.state.equippedBadge ? (ACHIEVEMENT_BY_ID[this.state.equippedBadge]?.icon || '') : '';
    return exportScoreReceipt({
      dateKey: dc.date,
      playerName: playerMeta.playerName || '游客玩家',
      avatar: playerMeta.avatar || '👤',
      badgeIcon,
      bossSquad: dc.bossSquad || [],
      towerSquad: dc.towerSquad || [],
      bossScore: dc.bossBest || 0,
      towerScore: dc.towerBest || 0,
    });
  }

  getDailyLeaderboard(playerId = null) {
    const today = this._syncDailyRollover();
    return localLeaderboard.list(today, this.data, playerId || 'guest');
  }

  importFriendScoreReceipt(code) {
    return localLeaderboard.importReceipt(code, this.data);
  }

  evaluateAchievements({ battle = null, isBoss = false, isDaily = false, towerFloorCleared = 0 } = {}) {
    if (!Array.isArray(this.state.achievements)) this.state.achievements = [];
    const owned = new Set(this.state.achievements);
    const newly = [];
    const unlock = id => {
      if (!owned.has(id) && ACHIEVEMENT_BY_ID[id]) {
        owned.add(id);
        this.state.achievements.push(id);
        newly.push(ACHIEVEMENT_BY_ID[id]);
      }
    };

    const clearedCount = this.state.clearedBosses.length;
    if (clearedCount >= 1) unlock('first_blood');
    if (clearedCount >= 4) unlock('boss_hunter_4');
    if (clearedCount >= 8) unlock('extinction_lord');

    const bestTower = Math.max(this.state.bestTowerFloor || 0, towerFloorCleared || 0);
    if (bestTower >= 5) unlock('tower_climber_5');
    if (bestTower >= 10) unlock('tower_apex_10');

    const days = this.state.dailyChallenge?.completedDates?.length || 0;
    if (days >= 1 || isDaily) unlock('daily_challenger');
    if (days >= 3) unlock('daily_streak_3');

    if (battle?.won) {
      if (isBoss && battle.rounds <= 3) unlock('speed_blitz');
      if (battle.survivors.length === battle.teamSize && (battle.finalTeamHpPct || 0) >= 95) {
        unlock('flawless_win');
      }
      if (battle.survivors.length === 1 || (battle.finalTeamHpPct || 0) <= 20) {
        unlock('clutch_survivor');
      }
      if (battle.squadStats?.length >= 5) {
        const primaryAffs = battle.squadStats.map(u => u.primaryAff);
        const uniqueAffs = new Set(primaryAffs);
        if (uniqueAffs.size >= 5) unlock('rainbow_squad');
        // 纯血：全部 5 张卡都共享至少 1 个相同谱系
        const allShared = this.data.affinities.some(a => battle.squadStats.every(u => u.aff.includes(a.id)));
        if (allShared) unlock('pure_blood');
      }
    }

    return newly;
  }

  getAchievementsStatus() {
    const owned = new Set(this.state.achievements || []);
    return ACHIEVEMENT_DEFS.map(def => ({
      ...def,
      unlocked: owned.has(def.id),
      equipped: this.state.equippedBadge === def.id,
    }));
  }

  equipBadge(badgeId) {
    if (!badgeId) {
      this.state.equippedBadge = null;
      this.save();
      return null;
    }
    if (!this.state.achievements.includes(badgeId)) {
      throw new Error('尚未解锁该成就徽章');
    }
    this.state.equippedBadge = badgeId;
    this.save();
    return ACHIEVEMENT_BY_ID[badgeId];
  }

  getBadgeMilestonesStatus() {
    const unlockedCount = (this.state.achievements || []).length;
    const claimed = new Set(this.state.claimedBadgeTiers || []);
    return BADGE_MILESTONE_REWARDS.map(m => ({
      ...m,
      done: unlockedCount >= m.count,
      claimed: claimed.has(m.count),
      claimable: unlockedCount >= m.count && !claimed.has(m.count),
      progress: `${Math.min(m.count, unlockedCount)} / ${m.count}`,
    }));
  }

  claimBadgeMilestone(count) {
    const def = BADGE_MILESTONE_REWARDS.find(m => m.count === Number(count));
    if (!def) throw new Error('未知徽章里程碑');
    if (this.state.claimedBadgeTiers.includes(def.count)) throw new Error('该徽章奖励已领取');
    if (this.state.achievements.length < def.count) throw new Error(`需先解锁 ${def.count} 枚试炼徽章`);
    this.state.tickets[def.packId] = (this.state.tickets[def.packId] || 0) + def.qty;
    this.state.claimedBadgeTiers.push(def.count);
    this.save();
    return def;
  }

  chooseTowerBuff(buffId) {
    const tw = this.state.tower;
    if (!tw || tw.status !== 'choose_buff' || !Array.isArray(tw.pendingChoices)) {
      throw new Error('当前没有待选择的突变词条');
    }
    if (!tw.pendingChoices.includes(buffId)) throw new Error('无效的突变词条选项');
    const def = ROGUE_BUFF_BY_ID[buffId];
    if (!def) throw new Error('未知的突变词条');
    if (def.instantHeal) {
      for (const id of tw.squad) {
        tw.hpRatios[id] = Math.min(1, (tw.hpRatios[id] || 0.2) + def.instantHeal);
      }
    } else if (!tw.buffs.includes(buffId)) {
      tw.buffs.push(buffId);
    }
    tw.pendingChoices = null;
    tw.status = 'active';
    this.save();
    return { buff: def, tower: this.getTowerSnapshot() };
  }

  abandonTowerRun() {
    const tw = this.state.tower;
    if (!tw) return { clearedFloors: 0, bankedRes: {}, bankedMutagens: {}, bankedTickets: {} };
    const summary = {
      clearedFloors: tw.clearedFloors || 0,
      bankedRes: { ...(tw.bankedRes || {}) },
      bankedMutagens: { ...(tw.bankedMutagens || {}) },
      bankedTickets: { ...(tw.bankedTickets || {}) },
    };
    this.state.tower = null;
    this.save();
    return summary;
  }

  // ---- 好友分享送卡包（每日分享 + 受邀新人礼 + EVO2-ACK- 回执核销） ----
  getReferralStatus() {
    const today = this._syncDailyRollover();
    const ref = this.state.referral;
    const verifiedCount = ref.verifiedFriends.length;
    const claimedSet = new Set(ref.claimedMilestones);
    const milestones = REFERRAL_MILESTONES.map(m => ({
      ...m,
      done: verifiedCount >= m.count,
      claimed: claimedSet.has(m.count),
      claimable: verifiedCount >= m.count && !claimedSet.has(m.count),
      progress: `${Math.min(m.count, verifiedCount)} / ${m.count}`,
    }));
    const canClaimDailyShare = ref.lastDailyShareDate !== today;
    const pendingClaimableCount = (canClaimDailyShare ? 1 : 0) + milestones.filter(m => m.claimable).length;
    return {
      myCode: ref.myCode,
      canClaimDailyShare,
      claimedInviterCode: ref.claimedInviterCode,
      myAckCode: ref.myAckCode,
      verifiedFriends: [...ref.verifiedFriends],
      verifiedCount,
      maxVerified: MAX_VERIFIED_REFERRALS,
      totalShares: ref.totalShares || 0,
      milestones,
      pendingClaimableCount,
    };
  }

  claimDailyShareReward() {
    const today = this._syncDailyRollover();
    const ref = this.state.referral;
    ref.totalShares = (ref.totalShares || 0) + 1;
    if (ref.lastDailyShareDate === today) {
      this.save();
      return { granted: false, packId: null, packZh: '' };
    }
    ref.lastDailyShareDate = today;
    this.state.tickets.soup = (this.state.tickets.soup || 0) + 1;
    this.save();
    return {
      granted: true,
      packId: 'soup',
      packZh: this.packById.soup?.zh || '原始汤卡包',
    };
  }

  redeemInviteCode(rawInviterCode, friendName = '演化新朋友') {
    const today = this._syncDailyRollover();
    const ref = this.state.referral;
    if (ref.claimedInviterCode) {
      throw new Error(`你已绑定过邀请码 ${ref.claimedInviterCode}（每个存档终身限领 1 次新人礼）`);
    }
    const inv = normalizeInviteCode(rawInviterCode);
    if (!inv) {
      throw new Error('邀请码格式不正确（应为 EVO- 加 6 位字母/数字，不含 0/O/1/I）');
    }
    if (inv === ref.myCode) {
      throw new Error('不能使用自己的邀请码');
    }
    ref.claimedInviterCode = inv;
    this.state.tickets.soup = (this.state.tickets.soup || 0) + 2;
    this.addMutagen('shiny', 1);
    this.state.res.rna = (this.state.res.rna || 0) + 150;
    ref.myAckCode = exportReferralAck({
      inviterCode: inv,
      friendCode: ref.myCode,
      friendName,
      dateKey: today,
    });
    this.save();
    return {
      inviterCode: inv,
      ackCode: ref.myAckCode,
      rewards: { soupTickets: 2, shinyMutagen: 1, rna: 150 },
    };
  }

  redeemFriendAck(rawAckCode) {
    const ref = this.state.referral;
    if (ref.verifiedFriends.length >= MAX_VERIFIED_REFERRALS) {
      throw new Error(`已达单账号核销上限（${MAX_VERIFIED_REFERRALS} 位好友）`);
    }
    const ack = verifyReferralAck(rawAckCode, ref.myCode);
    if (ref.verifiedFriends.some(f => f.friendCode === ack.friendCode)) {
      throw new Error(`好友 ${ack.friendName}（${ack.friendCode}）已核销过，不能重复领取`);
    }
    ref.verifiedFriends.push({
      friendCode: ack.friendCode,
      friendName: ack.friendName,
      dateKey: ack.dateKey,
    });
    const high = Math.max(1, this.getHighestUnlockedStage());
    const rewardPackId = high >= 4 ? 'multicell' : high >= 3 ? 'eukaryote' : high >= 2 ? 'prokaryote' : 'soup';
    this.state.tickets[rewardPackId] = (this.state.tickets[rewardPackId] || 0) + 1;
    const affIds = this.data.affinities.map(a => a.id);
    const rewardMutagen = affIds[(ref.verifiedFriends.length - 1) % affIds.length];
    this.addMutagen(rewardMutagen, 1);
    this.save();
    return {
      friend: { friendCode: ack.friendCode, friendName: ack.friendName, dateKey: ack.dateKey },
      rewardPackId,
      rewardPackZh: this.packById[rewardPackId]?.zh || rewardPackId,
      rewardMutagen,
      verifiedCount: ref.verifiedFriends.length,
    };
  }

  claimReferralMilestone(count) {
    const target = Number(count);
    const def = REFERRAL_MILESTONES.find(m => m.count === target);
    if (!def) throw new Error('未知邀请里程碑');
    const ref = this.state.referral;
    if (ref.claimedMilestones.includes(def.count)) throw new Error('该邀请奖励已领取');
    if (ref.verifiedFriends.length < def.count) throw new Error(`需先核销 ${def.count} 位有效好友`);
    this.state.tickets[def.packId] = (this.state.tickets[def.packId] || 0) + def.qty;
    for (const [mid, qty] of Object.entries(def.mutagens || {})) {
      this.addMutagen(mid, qty);
    }
    ref.claimedMilestones.push(def.count);
    this.save();
    return def;
  }
}

export function fmtNum(n) {
  if (!Number.isFinite(n)) return '0';
  const abs = Math.abs(n);
  if (abs < 1000) {
    if (abs === 0) return '0';
    if (abs < 10) return Number(n.toFixed(2)).toString();
    if (abs < 100) return Number(n.toFixed(1)).toString();
    return Math.floor(n).toString();
  }
  const units = ['', 'K', 'M', 'B', 'T', 'Qa'];
  let u = 0;
  let v = n;
  while (Math.abs(v) >= 1000 && u < units.length - 1) {
    v /= 1000;
    u++;
  }
  return v.toFixed(v >= 100 ? 0 : v >= 10 ? 1 : 2) + units[u];
}

export function fmtDuration(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  return `${m}:${String(sec).padStart(2, '0')}`;
}
