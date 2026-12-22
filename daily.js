// 《进化卡包》二期扩展：确定性每日挑战、诚实静态排行榜（NPC基准+本机多账号+战绩码重放验真）、12 枚试炼成就徽章
// 纯 ESM 无 DOM 依赖，便于 Node 全量自测；后续接 Cloudflare Workers + D1/KV 仅需替换 LeaderboardAdapter

import {
  EXTINCTION_BOSSES,
  MAX_SQUAD_SIZE,
  generateTowerFloorEnemy,
  simulateBattle,
} from './trials.js';

export const LEADERBOARD_STORAGE_KEY = 'evolve_cards_daily_lb_v1';

export function getChinaDateKey(nowMs = Date.now()) {
  return new Date(nowMs + 8 * 3600 * 1000).toISOString().slice(0, 10);
}

export function fnv1a32(str) {
  let h = 0x811c9dc5;
  const s = String(str);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createSeededRng(key) {
  return mulberry32(fnv1a32(key));
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function shuffleWithRng(arr, rng) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// ---- 每日 6 种灾厄词缀 ----
export const DAILY_AFFIXES = [
  { id: 'iron_skin',    name: '铁皮护甲', icon: '🛡️', color: '#94a3b8', desc: '敌方承受的所有伤害 -15%' },
  { id: 'frenzy_tide',  name: '狂潮增压', icon: '🌊', color: '#38bdf8', desc: '敌方攻击力提升 +15%' },
  { id: 'anti_heal',    name: '枯竭瘴气', icon: '🍂', color: '#f97316', desc: '我方一切治疗与续航回复 ×0.5' },
  { id: 'glass_cannon', name: '玻璃大炮', icon: '💥', color: '#fb7185', desc: '敌我双方造成的伤害均 ×1.25' },
  { id: 'thorns_field', name: '荆棘力场', icon: '🌵', color: '#4ade80', desc: '敌方受击时反弹 8% 伤害给全体队员' },
  { id: 'swift_storm',  name: '疾风突袭', icon: '🌪️', color: '#a78bfa', desc: '第 1 回合开场全队承受额外冲击伤害' },
];

export const DAILY_AFFIX_BY_ID = Object.fromEntries(DAILY_AFFIXES.map(a => [a.id, a]));

// ---- 12 枚试炼成就徽章（Windows 全字体兼容 emoji） ----
export const ACHIEVEMENT_DEFS = [
  { id: 'first_blood',      name: '灾厄初破', icon: '⚔️', color: '#38bdf8', title: '灾厄初破', desc: '首次击败任意 1 位大灭绝 Boss' },
  { id: 'boss_hunter_4',    name: '灭绝猎手', icon: '🔥', color: '#fb7185', title: '灭绝猎手', desc: '累计首通 4 位大灭绝 Boss' },
  { id: 'extinction_lord',  name: '纪元主宰', icon: '👑', color: '#fbbf24', title: '纪元主宰', desc: '首通全部 8 位大灭绝 Boss' },
  { id: 'speed_blitz',      name: '雷霆速杀', icon: '⚡', color: '#facc15', title: '雷霆速杀', desc: '3 回合内击败任意大灭绝 Boss 或每日 Boss' },
  { id: 'flawless_win',     name: '完美无伤', icon: '🛡️', color: '#34d399', title: '完美无伤', desc: '全员存活且总血量 ≥95% 赢得任意试炼' },
  { id: 'clutch_survivor',  name: '绝境余生', icon: '❤️', color: '#f43f5e', title: '绝境余生', desc: '仅剩 1 人存活或总血量 ≤20% 险胜试炼' },
  { id: 'tower_climber_5',  name: '食物链先锋', icon: '🗼', color: '#60a5fa', title: '塔层先锋', desc: '肉鸽爬塔通关达到第 5 层' },
  { id: 'tower_apex_10',    name: '食物链顶点', icon: '🏆', color: '#f59e0b', title: '塔顶霸主', desc: '成功登顶肉鸽爬塔第 10 层' },
  { id: 'pure_blood',       name: '纯血共鸣', icon: '💎', color: '#c084fc', title: '纯血使徒', desc: '5 张同一谱系小队赢得任意试炼' },
  { id: 'rainbow_squad',    name: '多元生态', icon: '🌈', color: '#22d3ee', title: '生态统合', desc: '5 张包含 ≥5 种不同主谱系的小队赢得试炼' },
  { id: 'daily_challenger', name: '每日先驱', icon: '📅', color: '#818cf8', title: '每日先驱', desc: '完成 1 次每日挑战（Boss 或速通塔）' },
  { id: 'daily_streak_3',   name: '恒久守望', icon: '🌟', color: '#fde047', title: '恒久守望', desc: '在 3 个不同日期完成每日挑战' },
];

export const ACHIEVEMENT_BY_ID = Object.fromEntries(ACHIEVEMENT_DEFS.map(a => [a.id, a]));

export const BADGE_MILESTONE_REWARDS = [
  { count: 4,  packId: 'soup',      qty: 1, label: '原始汤卡包券 ×1' },
  { count: 8,  packId: 'eukaryote', qty: 1, label: '真核卡包券 ×1' },
  { count: 12, packId: 'cambrian',  qty: 1, label: '寒武纪卡包券 ×1' },
];

// ---- 虚拟公平试炼引擎：统一将 12 张每日池卡归一化至 S4 普通变体 1 拷贝（禁用遗物） ----
export function buildDailyVirtualEngine(poolCards, data) {
  const normCardById = {};
  for (const c of poolCards) {
    normCardById[c.id] = {
      ...c,
      stage: 4,
      rarity: 'SSR',
    };
  }
  return {
    data,
    cardById: normCardById,
    getBestOwnedVariant: () => 'normal',
    getTotalCopies: id => (normCardById[id] ? 1 : 0),
  };
}

// ---- 确定性生成当日挑战（Boss + 2 灾厄词缀 + 3 层速通塔 + 12 张公平试炼卡池） ----
export function generateDailyChallenge(dateKey, data) {
  const safeDate = /^\d{4}-\d{2}-\d{2}$/.test(String(dateKey || '')) ? dateKey : getChinaDateKey();
  const bossRng = createSeededRng(`EVO2|v1|${safeDate}|boss`);
  const baseBoss = EXTINCTION_BOSSES[Math.floor(bossRng() * EXTINCTION_BOSSES.length)];

  // 归一化至 S4 公平基准（所有玩家面对相同数值与词缀）
  const dailyBoss = {
    ...baseBoss,
    id: `daily_${baseBoss.id}`,
    name: `每日灾厄 · ${baseBoss.name}`,
    shortName: baseBoss.name,
    stage: 4,
    maxHp: 11200,
    atk: 1080,
  };

  // 抽取 2 个不互斥的灾厄词缀（避免 iron_skin + glass_cannon 语义对冲）
  const affixRng = createSeededRng(`EVO2|v1|${safeDate}|affixes`);
  const shuffledAff = shuffleWithRng(DAILY_AFFIXES, affixRng);
  const affixes = [];
  for (const af of shuffledAff) {
    if (affixes.length >= 2) break;
    if (af.id === 'glass_cannon' && affixes.some(x => x.id === 'iron_skin')) continue;
    if (af.id === 'iron_skin' && affixes.some(x => x.id === 'glass_cannon')) continue;
    affixes.push(af);
  }

  // 生成 3 层每日速通塔（基准阶数 3.8 -> 4.35 -> 4.9，拉开 3 卡对照组与克制 5 卡满分队的分数梯度）
  const towerFloors = [1, 2, 3].map(f => {
    const refSt = 3.8 + (f - 1) * 0.55;
    const foe = generateTowerFloorEnemy(f, refSt, data);
    const towerRng = createSeededRng(`EVO2|v1|${safeDate}|tower_def_${f}`);
    const counterIdx = Math.floor(towerRng() * data.affinities.length);
    return {
      ...foe,
      id: `daily_tower_f${f}`,
      name: `每日速通 ${f}/3 · ${foe.shortName}`,
      isBoss: f === 3,
      icon: f === 3 ? '👑' : f === 2 ? '🦂' : '🦖',
      maxHp: Math.round(foe.maxHp * (f === 3 ? 1.18 : 1.0)),
      atk: Math.round(foe.atk * (f === 3 ? 1.12 : 0.96)),
      counterAffs: [data.affinities[counterIdx].id],
    };
  });

  // 选出 12 张每日统一试炼卡池：6 大谱系各至少 2 张，无重复物种
  const poolRng = createSeededRng(`EVO2|v1|${safeDate}|pool`);
  const picked = [];
  const usedIds = new Set();
  for (const aff of data.affinities) {
    const primary = data.cards.filter(c => c.aff?.[0] === aff.id && !usedIds.has(c.id));
    const fallback = data.cards.filter(c => c.aff?.includes(aff.id) && !usedIds.has(c.id));
    const candidates = shuffleWithRng(primary.length >= 2 ? primary : fallback, poolRng);
    for (let i = 0; i < Math.min(2, candidates.length); i++) {
      const c = candidates[i];
      usedIds.add(c.id);
      picked.push({
        ...c,
        stage: 4,
        rarity: 'SSR',
        dailyNorm: true,
      });
    }
  }

  return {
    dateKey: safeDate,
    boss: dailyBoss,
    affixes,
    towerFloors,
    pool: picked,
  };
}

export function calcEncounterScore(battle) {
  if (!battle?.won) return 0;
  const speedBonus = 60 * clamp(12 - battle.rounds, 0, 9);
  const survBonus = Math.round(200 * (battle.survivors.length / Math.max(1, battle.teamSize || 1)));
  const counterBonus = battle.counterMatched ? 180 : 0;
  const hpBonus = Math.round(120 * ((battle.finalTeamHpPct || 0) / 100));
  return 1000 + speedBonus + survBonus + counterBonus + hpBonus;
}

export function getScoreGrade(totalScore) {
  if (totalScore >= 3600) return { grade: 'S', color: '#fbbf24' };
  if (totalScore >= 2900) return { grade: 'A', color: '#34d399' };
  if (totalScore >= 1800) return { grade: 'B', color: '#38bdf8' };
  return { grade: 'C', color: '#94a3b8' };
}

export function runDailyBossBattle(dateKey, squadIds, data) {
  const ch = generateDailyChallenge(dateKey, data);
  const poolIdSet = new Set(ch.pool.map(c => c.id));
  const cleanSquad = [...new Set((squadIds || []).filter(id => poolIdSet.has(id)))].slice(0, MAX_SQUAD_SIZE);
  if (!cleanSquad.length) throw new Error('请先从今日 12 张公平试炼卡池中编入至少 1 张卡牌');

  const vEng = buildDailyVirtualEngine(ch.pool, data);
  const rng = createSeededRng(`EVO2|v1|${ch.dateKey}|boss_battle|${cleanSquad.join(',')}`);
  const battle = simulateBattle(cleanSquad, ch.boss, {
    engine: vEng,
    affixes: ch.affixes.map(a => a.id),
    rng,
  });
  const score = calcEncounterScore(battle);
  return { dateKey: ch.dateKey, challenge: ch, squad: cleanSquad, battle, score };
}

export function runDailyTowerGauntlet(dateKey, squadIds, data) {
  const ch = generateDailyChallenge(dateKey, data);
  const poolIdSet = new Set(ch.pool.map(c => c.id));
  const cleanSquad = [...new Set((squadIds || []).filter(id => poolIdSet.has(id)))].slice(0, MAX_SQUAD_SIZE);
  if (!cleanSquad.length) throw new Error('请先从今日 12 张公平试炼卡池中编入至少 1 张卡牌');

  const vEng = buildDailyVirtualEngine(ch.pool, data);
  let hpRatios = Object.fromEntries(cleanSquad.map(id => [id, 1.0]));
  const floorResults = [];
  let rawSum = 0;
  let clearedFloors = 0;

  for (const foe of ch.towerFloors) {
    const rng = createSeededRng(`EVO2|v1|${ch.dateKey}|tower_f${foe.floor}|${cleanSquad.join(',')}`);
    const battle = simulateBattle(cleanSquad, foe, {
      engine: vEng,
      affixes: [ch.affixes[0]?.id].filter(Boolean),
      initialHpRatioMap: hpRatios,
      rng,
    });
    const floorScore = calcEncounterScore(battle);
    rawSum += floorScore;
    floorResults.push({ enemy: foe, battle, floorScore });
    if (!battle.won) break;
    clearedFloors++;
    // 防卖死：幸存保底 25% 血，阵亡 15% 血
    const nextRatios = {};
    for (const id of cleanSquad) {
      nextRatios[id] = battle.remainingHpRatioMap[id] !== undefined
        ? Math.max(0.25, battle.remainingHpRatioMap[id])
        : 0.15;
    }
    hpRatios = nextRatios;
  }

  const score = Math.round(rawSum / ch.towerFloors.length);
  return {
    dateKey: ch.dateKey,
    challenge: ch,
    squad: cleanSquad,
    clearedFloors,
    wonAll: clearedFloors === ch.towerFloors.length,
    rawSum,
    score,
    floorResults,
  };
}

// ---- 确定性 NPC 模拟基准榜 ----
const NPC_PROFILES = [
  { name: '达尔文号·基准队', avatar: '🔬', badgeIcon: '👑', strategy: 'counter_best' },
  { name: '寒武纪观测员',   avatar: '🦐', badgeIcon: '⚡', strategy: 'spark_ember' },
  { name: '深海珊瑚守望者', avatar: '🐚', badgeIcon: '🛡️', strategy: 'tide_stone' },
  { name: '原始汤炼金师',   avatar: '🧪', badgeIcon: '💎', strategy: 'verdant_astral' },
  { name: '星尘漫游样本',   avatar: '✨', badgeIcon: '🌟', strategy: 'balanced_mix' },
  { name: '新手演化对照组', avatar: '🧬', badgeIcon: '📅', strategy: 'starter_3' },
];

export function generateDailyNpcEntries(dateKey, data) {
  const ch = generateDailyChallenge(dateKey, data);
  const pool = ch.pool;
  return NPC_PROFILES.map((npc, idx) => {
    const rng = createSeededRng(`EVO2|v1|${ch.dateKey}|npc|${idx}`);
    let squad = [];
    if (npc.strategy === 'counter_best') {
      const counters = pool.filter(c => c.aff.some(a => ch.boss.counterAffs.includes(a)));
      const rest = shuffleWithRng(pool.filter(c => !counters.includes(c)), rng);
      squad = [...counters, ...rest].slice(0, 5).map(c => c.id);
    } else if (npc.strategy === 'spark_ember') {
      squad = [...pool.filter(c => c.aff.includes('spark') || c.aff.includes('ember')), ...pool].slice(0, 5).map(c => c.id);
    } else if (npc.strategy === 'tide_stone') {
      squad = [...pool.filter(c => c.aff.includes('tide') || c.aff.includes('stone')), ...pool].slice(0, 5).map(c => c.id);
    } else if (npc.strategy === 'verdant_astral') {
      squad = [...pool.filter(c => c.aff.includes('verdant') || c.aff.includes('astral')), ...pool].slice(0, 5).map(c => c.id);
    } else if (npc.strategy === 'starter_3') {
      squad = shuffleWithRng(pool, rng).slice(0, 3).map(c => c.id);
    } else {
      squad = shuffleWithRng(pool, rng).slice(0, 5).map(c => c.id);
    }
    const uniqueSquad = [...new Set(squad)].slice(0, 5);
    const bRes = runDailyBossBattle(ch.dateKey, uniqueSquad, data);
    const tRes = runDailyTowerGauntlet(ch.dateKey, uniqueSquad, data);
    const bossScore = bRes.score;
    const towerScore = tRes.score;
    const totalScore = bossScore + towerScore;
    return {
      id: `npc_${idx}`,
      dateKey: ch.dateKey,
      playerName: npc.name,
      avatar: npc.avatar,
      badgeIcon: npc.badgeIcon,
      bossSquad: uniqueSquad,
      towerSquad: uniqueSquad,
      bossScore,
      towerScore,
      totalScore,
      rounds: bRes.battle.rounds,
      source: 'npc',
      tag: '模拟基准',
      isNpc: true,
    };
  });
}

// ---- UTF-8 安全 Base64（兼容浏览器与 Node） ----
function encodeBase64Utf8(str) {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(str, 'utf8').toString('base64');
  }
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function decodeBase64Utf8(b64) {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(b64, 'base64').toString('utf8');
  }
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export function exportScoreReceipt({ dateKey, playerName, avatar = '👤', badgeIcon = '', bossSquad = [], towerSquad = [], bossScore = 0, towerScore = 0 }) {
  const payload = {
    v: 1,
    d: dateKey,
    n: String(playerName || '演化玩家').slice(0, 20),
    a: String(avatar || '👤').slice(0, 4),
    bi: String(badgeIcon || '').slice(0, 4),
    bs: [...(bossSquad || [])].slice(0, MAX_SQUAD_SIZE),
    ts: [...(towerSquad || [])].slice(0, MAX_SQUAD_SIZE),
    bp: Math.round(Number(bossScore) || 0),
    tp: Math.round(Number(towerScore) || 0),
  };
  const json = JSON.stringify(payload);
  const chk = fnv1a32(`EVO2-SCORE-SALT|${json}`).toString(16).padStart(8, '0');
  return `EVO2-SCORE-${chk}-${encodeBase64Utf8(json)}`;
}

export function verifyAndImportReceipt(code, data) {
  const raw = String(code || '').trim();
  if (!raw.startsWith('EVO2-SCORE-')) throw new Error('战绩码格式错误，需以 EVO2-SCORE- 开头');
  const parts = raw.split('-');
  if (parts.length < 4) throw new Error('战绩码结构不完整');
  const chk = parts[2];
  const b64 = parts.slice(3).join('-');
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(b64) || b64.length % 4 !== 0) {
    throw new Error('战绩码格式非法（可能包含多余字符）');
  }
  let json;
  try {
    json = decodeBase64Utf8(b64);
  } catch {
    throw new Error('战绩码解码失败，请确认粘贴完整');
  }
  const expectedChk = fnv1a32(`EVO2-SCORE-SALT|${json}`).toString(16).padStart(8, '0');
  if (chk !== expectedChk) throw new Error('战绩码校验失败（内容可能已被篡改）');

  let p;
  try {
    p = JSON.parse(json);
  } catch {
    throw new Error('战绩码 JSON 解析失败');
  }
  if (!p || p.v !== 1 || !/^\d{4}-\d{2}-\d{2}$/.test(p.d)) {
    throw new Error('战绩码版本或日期字段非法');
  }
  const bossSquad = Array.isArray(p.bs) ? p.bs : [];
  const towerSquad = Array.isArray(p.ts) ? p.ts : [];
  const actualBossScore = bossSquad.length ? runDailyBossBattle(p.d, bossSquad, data).score : 0;
  const actualTowerScore = towerSquad.length ? runDailyTowerGauntlet(p.d, towerSquad, data).score : 0;
  if (actualBossScore !== p.bp || actualTowerScore !== p.tp) {
    throw new Error(`战绩重放验分不一致（声明 ${p.bp}/${p.tp}，实算 ${actualBossScore}/${actualTowerScore}）`);
  }

  return {
    id: `friend_${fnv1a32(`${p.d}|${p.n}|${actualBossScore}|${actualTowerScore}`).toString(16)}`,
    dateKey: p.d,
    playerName: String(p.n || '好友玩家').slice(0, 20),
    avatar: String(p.a || '👤').slice(0, 4),
    badgeIcon: String(p.bi || '').slice(0, 4),
    bossSquad,
    towerSquad,
    bossScore: actualBossScore,
    towerScore: actualTowerScore,
    totalScore: actualBossScore + actualTowerScore,
    source: 'friend',
    tag: '好友战绩',
    isNpc: false,
  };
}

// ---- 诚实静态排行榜适配器（预留 Cloudflare Workers + D1/KV 替换接口） ----
export class LocalLeaderboardAdapter {
  constructor(storageKey = LEADERBOARD_STORAGE_KEY) {
    this.storageKey = storageKey;
  }

  _readAll() {
    try {
      if (typeof localStorage === 'undefined') return {};
      const raw = localStorage.getItem(this.storageKey);
      const obj = raw ? JSON.parse(raw) : {};
      return obj && typeof obj === 'object' ? obj : {};
    } catch {
      return {};
    }
  }

  _writeAll(obj) {
    try {
      if (typeof localStorage === 'undefined') return;
      // 仅保留最近 7 天，防 localStorage 膨胀
      const keys = Object.keys(obj).sort().reverse();
      const trimmed = {};
      for (const k of keys.slice(0, 7)) trimmed[k] = obj[k];
      localStorage.setItem(this.storageKey, JSON.stringify(trimmed));
    } catch {
      // ignore quota error
    }
  }

  submit(entry) {
    if (!entry?.dateKey || !entry?.id) return;
    const all = this._readAll();
    const list = Array.isArray(all[entry.dateKey]) ? all[entry.dateKey] : [];
    const idx = list.findIndex(x => x.id === entry.id);
    if (idx >= 0) {
      if (entry.totalScore >= list[idx].totalScore) {
        list[idx] = { ...list[idx], ...entry, updatedAt: Date.now() };
      }
    } else {
      list.push({ ...entry, updatedAt: Date.now() });
    }
    all[entry.dateKey] = list;
    this._writeAll(all);
  }

  list(dateKey, data, currentPlayerId = null) {
    const all = this._readAll();
    const saved = Array.isArray(all[dateKey]) ? all[dateKey] : [];
    const npcs = generateDailyNpcEntries(dateKey, data);
    const merged = [
      ...saved.map(e => ({
        ...e,
        isSelf: currentPlayerId && e.id === currentPlayerId,
        tag: (currentPlayerId && e.id === currentPlayerId) ? '我的记录' : (e.source === 'friend' ? '好友战绩' : '本机账号'),
      })),
      ...npcs.map(e => ({ ...e, isSelf: false })),
    ];
    merged.sort((a, b) => (b.totalScore - a.totalScore) || (b.bossScore - a.bossScore));
    return merged.map((e, idx) => ({ ...e, rank: idx + 1 }));
  }

  importReceipt(code, data) {
    const entry = verifyAndImportReceipt(code, data);
    this.submit(entry);
    return entry;
  }
}

export const localLeaderboard = new LocalLeaderboardAdapter();
