// 《进化卡包》方案 A（活跃生态盘 + 6 谱系羁绊 + 5 特性定位）& 方案 C（闲置卡派遣委托）核心规则模块
// 纯 ESM 无 DOM 依赖，便于 Node 全量自测

export const BENCH_RATE_FACTOR = 0.15;
export const BENCH_LOW_STAGE_FACTOR = 0.35; // 低于最高阶 -2 的低阶闲置卡保留更高背景产出，防资源断档

export const TRAIT_ROLES = {
  sluggish: {
    role: '探险王',
    short: '派遣+40%速 / 大成功+18%',
    desc: '不适合上阵抢产出，但派去演化派遣时速度 +40%、大成功率 +18%，是最佳打工卡。',
  },
  steady: {
    role: '全盘光环',
    short: '全盘产出+5%光环',
    desc: '上阵时为整个生态盘提供 +5% 产出光环（多张可叠加）。',
  },
  balanced: {
    role: '全能补位',
    short: '派遣大成功+12%',
    desc: '属性均衡，任意派遣委托均额外提供 +12% 大成功率。',
  },
  vigorous: {
    role: '相邻拐',
    short: '左右相邻格+18%',
    desc: '上阵时为紧邻左侧与右侧的 2 个槽位各提供 +18% 产出加成。',
  },
  prolific: {
    role: '主力主C',
    short: '相邻增益放大×1.25',
    desc: '基础产出最高（×1.35），且吃左右相邻站位增益时效果额外放大 ×1.25。',
  },
};

export const SYNERGY_DEFS = {
  verdant: {
    id: 'verdant',
    name: '生机',
    icon: '🌱',
    color: '#34d399',
    tiers: [
      { count: 2, summary: '生机产出 +35% · 每 60s 繁衍 1 张场上最低阶物种', verdantBonus: 0.35, breedInterval: 60, breedShiny: 0 },
      { count: 4, summary: '生机产出 +80% · 每 35s 繁衍 1 张（15% 闪光）', verdantBonus: 0.80, breedInterval: 35, breedShiny: 0.15 },
      { count: 6, summary: '生机产出 +160% · 每 20s 繁衍 1 张（30% 闪光）', verdantBonus: 1.60, breedInterval: 20, breedShiny: 0.30 },
    ],
  },
  spark: {
    id: 'spark',
    name: '雷电',
    icon: '⚡',
    color: '#facc15',
    tiers: [
      { count: 2, summary: '雷电相邻格 +35% · 催化 ×1.5', sparkAdj: 0.35, catalyzeMult: 1.5, freeSpeed: 0 },
      { count: 4, summary: '雷电相邻格 +75% · 催化 ×2 · 免费包冷却加速 25%', sparkAdj: 0.75, catalyzeMult: 2, freeSpeed: 0.25 },
      { count: 6, summary: '雷电相邻格 +140% · 催化 ×3 · 免费包冷却加速 50%', sparkAdj: 1.40, catalyzeMult: 3, freeSpeed: 0.50 },
    ],
  },
  tide: {
    id: 'tide',
    name: '潮汐',
    icon: '🌊',
    color: '#38bdf8',
    tiers: [
      { count: 2, summary: '全盘按「已解锁时代 × 4%」加成（上限 +100%）', tidePerStage: 0.04 },
      { count: 4, summary: '全盘按「已解锁时代 × 8%」加成（上限 +100%）', tidePerStage: 0.08 },
      { count: 6, summary: '全盘按「已解锁时代 × 12%」加成（上限 +100%）', tidePerStage: 0.12 },
    ],
  },
  ember: {
    id: 'ember',
    name: '熔火',
    icon: '🔥',
    color: '#fb7185',
    tiers: [
      { count: 2, summary: '合成耗材 -15% · 开包变体出率 ×1.6', synthDiscount: 0.15, variantMult: 1.6, preserveParentChance: 0 },
      { count: 4, summary: '合成耗材 -30% · 开包变体出率 ×2.4', synthDiscount: 0.30, variantMult: 2.4, preserveParentChance: 0 },
      { count: 6, summary: '合成耗材 -45% · 变体 ×3.0 · 20% 合成免耗亲代', synthDiscount: 0.45, variantMult: 3.0, preserveParentChance: 0.20 },
    ],
  },
  stone: {
    id: 'stone',
    name: '晶岩',
    icon: '💎',
    color: '#c084fc',
    tiers: [
      { count: 2, summary: '提纯返还 +25% · 离线上限 +4h', recycleBonus: 0.25, offlineExtraHours: 4, stoneGlobal: 0 },
      { count: 4, summary: '提纯返还 +55% · 离线上限 +12h · 全盘 +25%', recycleBonus: 0.55, offlineExtraHours: 12, stoneGlobal: 0.25 },
      { count: 6, summary: '提纯返还 +85% · 离线上限 +24h · 全盘 +55%', recycleBonus: 0.85, offlineExtraHours: 24, stoneGlobal: 0.55 },
    ],
  },
  astral: {
    id: 'astral',
    name: '星辉',
    icon: '✦',
    color: '#a5b4fc',
    tiers: [
      { count: 2, summary: '合成 18% 触发「维度双产 ×2」', astralDouble: 0.18, astralOverflow: 0 },
      { count: 4, summary: '合成 35% 双产 · 全盘 15% 溢流至高阶资源', astralDouble: 0.35, astralOverflow: 0.15 },
      { count: 6, summary: '合成 60% 双产 · 全盘 35% 溢流至高阶资源', astralDouble: 0.60, astralOverflow: 0.35 },
    ],
  },
};

export const SYNERGY_LIST = Object.values(SYNERGY_DEFS);

export function evaluateBoard(boardIds, ctx) {
  const { cardById, getBestOwnedVariant, variantById, getCardAffinityMultiplier, highestUnlockedStage = 1 } = ctx;
  const activeCards = [];
  const counts = Object.fromEntries(SYNERGY_LIST.map(s => [s.id, 0]));

  for (let i = 0; i < boardIds.length; i++) {
    const id = boardIds[i];
    const card = cardById[id];
    const best = card ? getBestOwnedVariant(id) : null;
    if (!card || !best) continue;
    activeCards.push({ slotIdx: i, id, card, best });
    for (const a of card.aff) {
      if (counts[a] !== undefined) counts[a]++;
    }
  }

  // 解析 6 大谱系激活档位
  const activeSynergies = SYNERGY_LIST.map(def => {
    const cnt = counts[def.id] || 0;
    let activeTier = null;
    let nextTier = def.tiers[0];
    for (const t of def.tiers) {
      if (cnt >= t.count) {
        activeTier = t;
        nextTier = null;
      } else if (!nextTier) {
        nextTier = t;
      }
    }
    if (!activeTier) nextTier = def.tiers[0];
    else {
      const idx = def.tiers.indexOf(activeTier);
      nextTier = def.tiers[idx + 1] || null;
    }
    return {
      ...def,
      count: cnt,
      activeTier,
      nextTier,
    };
  });

  const tierOf = id => activeSynergies.find(s => s.id === id)?.activeTier || null;
  const vTier = tierOf('verdant');
  const sTier = tierOf('spark');
  const tTier = tierOf('tide');
  const eTier = tierOf('ember');
  const stTier = tierOf('stone');
  const aTier = tierOf('astral');

  const steadyCount = activeCards.filter(x => x.card.trait === 'steady').length;
  const steadyAuraBonus = steadyCount * 0.05;
  const stages = Math.max(1, highestUnlockedStage || 1);
  const tideGlobalMult = Math.min(2.0, 1 + (tTier?.tidePerStage || 0) * stages); // 封顶 +100% 防后期滚雪球失衡
  const stoneGlobalBonus = stTier?.stoneGlobal || 0;
  const sparkAdjValue = sTier?.sparkAdj || 0;
  const verdantBonus = vTier?.verdantBonus || 0;

  // 逐格计算站位与特性 Buff
  const slots = activeCards.map((entry, pos) => {
    const { id, card, best } = entry;
    const vMult = variantById[best]?.mult || 1;
    const affMult = getCardAffinityMultiplier(card);
    const baseRate = card.rate * vMult * affMult;

    let rawAdj = 0;
    const buffTags = [];
    const neighbors = [activeCards[pos - 1], activeCards[pos + 1]].filter(Boolean);
    for (const nb of neighbors) {
      if (nb.card.trait === 'vigorous') {
        rawAdj += 0.18;
        buffTags.push('🌿相邻旺盛+18%');
      }
      if (sparkAdjValue > 0 && nb.card.aff.includes('spark')) {
        rawAdj += sparkAdjValue;
        buffTags.push(`⚡雷电传导+${Math.round(sparkAdjValue * 100)}%`);
      }
    }

    const adjScale = card.trait === 'prolific' ? 1.25 : 1;
    const adjBonus = rawAdj * adjScale;
    if (card.trait === 'prolific' && rawAdj > 0) {
      buffTags.push('🔥主C放大×1.25');
    }
    if (card.trait === 'steady') {
      buffTags.push('🛡️全盘+5%光环');
    }

    const isVerdant = card.aff.includes('verdant');
    const selfVerdantMult = isVerdant ? (1 + verdantBonus) : 1;
    if (isVerdant && verdantBonus > 0) {
      buffTags.push(`🌱生机+${Math.round(verdantBonus * 100)}%`);
    }

    const globalMult = tideGlobalMult * (1 + steadyAuraBonus + stoneGlobalBonus);
    const finalRate = baseRate * (1 + adjBonus) * selfVerdantMult * globalMult;

    return {
      slotIdx: pos,
      id,
      card,
      best,
      baseRate,
      adjBonus,
      finalRate,
      buffTags,
    };
  });

  const rateById = {};
  for (const sl of slots) rateById[sl.id] = sl.finalRate;

  return {
    slots,
    rateById,
    counts,
    activeSynergies,
    steadyAuraBonus,
    tideGlobalMult,
    stoneGlobalBonus,
    synthCostDiscount: eTier?.synthDiscount || 0,
    preserveParentChance: eTier?.preserveParentChance || 0,
    variantOddsMult: eTier?.variantMult || 1,
    catalyzeMult: sTier?.catalyzeMult || 1,
    freeCooldownSpeed: sTier?.freeSpeed || 0,
    recycleBonus: stTier?.recycleBonus || 0,
    offlineExtraHours: stTier?.offlineExtraHours || 0,
    astralDoubleChance: aTier?.astralDouble || 0,
    astralOverflowRatio: aTier?.astralOverflow || 0,
    verdantBreedInterval: vTier?.breedInterval || 0,
    verdantBreedShinyChance: vTier?.breedShiny || 0,
    totalBoardRate: slots.reduce((s, x) => s + x.finalRate, 0),
  };
}

const EXP_TITLES = {
  short:  ['潮间带采样', '分子雾勘探', '热泉边缘采集', '微量成分分析'],
  medium: ['基因片段追踪', '演化分支测绘', '古老化石打捞', '深海群落调查'],
  long:   ['跨纪元远征', '寒武纪遗迹探索', '大陆漂移考察', '星尘信号追猎'],
};

const EXP_PACK_BY_STAGE = [
  { maxStage: 1, packId: 'soup' },
  { maxStage: 2, packId: 'prokaryote' },
  { maxStage: 3, packId: 'eukaryote' },
  { maxStage: 10, packId: 'multicell' },
];

export function generateExpedition(highestStage, data, seqId, forceKind = null) {
  const stage = Math.max(1, highestStage || 1);
  let kind = forceKind;
  if (!kind) {
    const r = Math.random();
    if (stage >= 2 && r < 0.30) kind = 'long';
    else if (r < 0.65) kind = 'medium';
    else kind = 'short';
  }
  if (kind === 'long' && stage < 2) kind = 'medium';

  const affList = data.affinities;
  const reqAff = affList[Math.floor(Math.random() * affList.length)].id;
  const traitPool = ['sluggish', 'balanced', 'vigorous', 'steady', 'prolific'];
  const reqTrait = Math.random() < (kind === 'short' ? 0.45 : 0.72)
    ? traitPool[Math.floor(Math.random() * traitPool.length)]
    : null;

  const targetTierIdx = Math.min(data.tiers.length - 1, Math.max(0, stage - 1));
  const targetTier = data.tiers[targetTierIdx];
  const titles = EXP_TITLES[kind];
  const title = titles[seqId % titles.length];

  if (kind === 'short') {
    const resAmt = Math.max(30, Math.round(targetTier.base * 180));
    return {
      uid: `exp_${seqId}`,
      kind,
      title,
      desc: '派出闲置低阶分子或多余副本来收集对应时代基础资源。',
      durationSec: 90,
      slotsNeed: 2,
      reqAff,
      reqTrait,
      minStage: 1,
      rewardType: 'res',
      rewardRes: targetTier.res,
      rewardResAmt: resAmt,
      rewardPackId: null,
      status: 'open',
      assigned: [],
      elapsedSec: 0,
      speedMult: 1,
      greatChance: 0.15,
    };
  }

  if (kind === 'medium') {
    const resAmt = Math.max(50, Math.round(targetTier.base * 300));
    return {
      uid: `exp_${seqId}`,
      kind,
      title,
      desc: '完成后直接带回 1 张当前阶段急需的合成亲代卡（优先补缺口）+ 资源。',
      durationSec: 180,
      slotsNeed: 3,
      reqAff,
      reqTrait,
      minStage: 1,
      rewardType: 'card',
      rewardRes: targetTier.res,
      rewardResAmt: resAmt,
      rewardPackId: null,
      status: 'open',
      assigned: [],
      elapsedSec: 0,
      speedMult: 1,
      greatChance: 0.15,
    };
  }

  const pickPack = EXP_PACK_BY_STAGE.find(x => stage <= x.maxStage)?.packId || 'soup';
  const resAmt = Math.max(80, Math.round(targetTier.base * 480));
  return {
    uid: `exp_${seqId}`,
    kind,
    title,
    desc: '高回报远征：带回 1 张免费卡包券（可 0 消耗直接开包）+ 大量资源，大成功额外赠卡！',
    durationSec: 360,
    slotsNeed: 3,
    reqAff,
    reqTrait,
    minStage: Math.min(stage, Math.max(1, stage - 1)),
    rewardType: 'ticket',
    rewardRes: targetTier.res,
    rewardResAmt: resAmt,
    rewardPackId: pickPack,
    status: 'open',
    assigned: [],
    elapsedSec: 0,
    speedMult: 1,
    greatChance: 0.15,
  };
}

export function evaluateExpeditionTeam(exp, cardIds, engine) {
  if (!exp) return { ok: false, reason: '未知委托', speedMult: 1, effectiveSec: 0, greatChance: 0, matchedTags: [] };
  if (!Array.isArray(cardIds) || cardIds.length !== exp.slotsNeed) {
    return {
      ok: false,
      reason: `需要恰好派出 ${exp.slotsNeed} 张卡牌`,
      speedMult: 1,
      effectiveSec: exp.durationSec,
      greatChance: 0.15,
      matchedTags: [],
    };
  }

  // 检查可用闲置副本计数（支持同一张卡派多份副本，如果副本够多）
  const demand = {};
  for (const id of cardIds) demand[id] = (demand[id] || 0) + 1;
  for (const [id, need] of Object.entries(demand)) {
    const avail = engine.getAvailableForExpedition(id);
    if (avail < need) {
      const c = engine.cardById[id];
      return {
        ok: false,
        reason: `「${c?.zh || id}」可用闲置副本不足（需 ${need}，余 ${avail}）`,
        speedMult: 1,
        effectiveSec: exp.durationSec,
        greatChance: 0.15,
        matchedTags: [],
      };
    }
  }

  let speedBonus = 0;
  let greatChance = 0.15;
  const matchedTags = [];
  for (const id of cardIds) {
    const c = engine.cardById[id];
    if (!c) continue;
    if (c.stage < exp.minStage) {
      return {
        ok: false,
        reason: `「${c.zh}」阶段低于要求（需第 ${exp.minStage} 阶以上）`,
        speedMult: 1,
        effectiveSec: exp.durationSec,
        greatChance: 0.15,
        matchedTags: [],
      };
    }
    if (exp.reqAff && c.aff.includes(exp.reqAff)) {
      greatChance += 0.22;
      matchedTags.push(`${engine.affById[exp.reqAff]?.zh || exp.reqAff}谱系+22%`);
    }
    if (exp.reqTrait && c.trait === exp.reqTrait) {
      greatChance += 0.20;
      matchedTags.push(`${c.traitZh}特性+20%`);
    }
    if (c.trait === 'sluggish') {
      speedBonus += 0.40;
      greatChance += 0.18;
      matchedTags.push('迟缓加速+40%');
    } else if (c.trait === 'balanced') {
      greatChance += 0.12;
      matchedTags.push('均衡大成+12%');
    }
    const best = engine.getBestOwnedVariant(id);
    if (best === 'shiny') greatChance += 0.08;
    else if (best === 'mutant') greatChance += 0.16;
    else if (best === 'primal') greatChance += 0.28;
  }

  const speedMult = Math.min(2.2, 1 + speedBonus);
  greatChance = Math.min(0.60, greatChance); // 会诊平衡：大成功率封顶 60%，避免刷资源失控
  return {
    ok: true,
    reason: '',
    speedMult,
    effectiveSec: Math.max(15, Math.ceil(exp.durationSec / speedMult)),
    greatChance,
    matchedTags,
  };
}
