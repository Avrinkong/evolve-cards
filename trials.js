// 《进化卡包》二期：演化试炼核心规则模块（大灭绝编年史 + 食物链肉鸽爬塔 + 8 大永久基因遗物 + 定向诱变剂）
// 纯 ESM 无 DOM 依赖，便于 Node 全量自测

export const MAX_SQUAD_SIZE = 5;
export const TOWER_MAX_FLOOR = 10;
export const MAX_SYNTH_DISCOUNT = 0.60;
export const MAX_DOUBLE_CHANCE = 0.70;
export const MAX_VARIANT_BOOST = 8.0;
export const DAILY_BOSS_MUTAGEN_CAP = 3;

export const MUTAGEN_DEFS = {
  verdant: { id: 'verdant', name: '生机诱变剂', icon: '🌱', color: '#34d399', kind: 'aff', short: '开包生机谱系权重 ×3.5' },
  spark:   { id: 'spark',   name: '雷电诱变剂', icon: '⚡', color: '#facc15', kind: 'aff', short: '开包雷电谱系权重 ×3.5' },
  tide:    { id: 'tide',    name: '潮汐诱变剂', icon: '🌊', color: '#38bdf8', kind: 'aff', short: '开包潮汐谱系权重 ×3.5' },
  ember:   { id: 'ember',   name: '熔火诱变剂', icon: '🔥', color: '#fb7185', kind: 'aff', short: '开包熔火谱系权重 ×3.5' },
  stone:   { id: 'stone',   name: '晶岩诱变剂', icon: '💎', color: '#c084fc', kind: 'aff', short: '开包晶岩谱系权重 ×3.5' },
  astral:  { id: 'astral',  name: '星辉诱变剂', icon: '✦',  color: '#a5b4fc', kind: 'aff', short: '开包星辉谱系权重 ×3.5' },
  shiny:   { id: 'shiny',   name: '高能诱变剂', icon: '✨', color: '#fbbf24', kind: 'variant', short: '开包闪光/变异/原初概率 ×3.0' },
};

export const MUTAGEN_LIST = Object.values(MUTAGEN_DEFS);

export const RELIC_DEFS = {
  anaerobic_film: {
    id: 'anaerobic_film',
    name: '厌氧生物膜',
    icon: '💧',
    color: '#38bdf8',
    bossId: 'great_oxidation',
    summary: '生态盘全盘产出 +10%',
    effects: { boardRateBonus: 0.10 },
  },
  geothermal_core: {
    id: 'geothermal_core',
    name: '地热结晶核',
    icon: '🌋',
    color: '#fb7185',
    bossId: 'snowball_earth',
    summary: '合成耗材 -8%（与熔火叠加，上限 -60%）',
    effects: { synthDiscountBonus: 0.08 },
  },
  abyssal_bunker: {
    id: 'abyssal_bunker',
    name: '深海避难舱',
    icon: '🐚',
    color: '#818cf8',
    bossId: 'ordovician_gamma',
    summary: '生态盘容量上限 +1',
    effects: { extraBoardSlots: 1 },
  },
  turbo_mito: {
    id: 'turbo_mito',
    name: '超导酶原核',
    icon: '⚡',
    color: '#34d399',
    bossId: 'devonian_anoxia',
    summary: '全派遣队伍速度 +20%',
    effects: { expeditionSpeedBonus: 0.20 },
  },
  basalt_shell: {
    id: 'basalt_shell',
    name: '玄武重甲壳',
    icon: '🛡️',
    color: '#c084fc',
    bossId: 'permian_volcano',
    summary: '开包与合成变体概率 ×1.35',
    effects: { variantOddsMult: 1.35 },
  },
  cenozoic_dawn: {
    id: 'cenozoic_dawn',
    name: '新生代曙光',
    icon: '☄️',
    color: '#fbbf24',
    bossId: 'cretaceous_impact',
    summary: '生态盘容量上限再 +1（总上限 14 格）',
    effects: { extraBoardSlots: 1 },
  },
  dyson_resonator: {
    id: 'dyson_resonator',
    name: '戴森谐振器',
    icon: '🛰️',
    color: '#facc15',
    bossId: 'dyson_entropy',
    summary: '生态盘全盘产出 +18%',
    effects: { boardRateBonus: 0.18 },
  },
  eternal_spark: {
    id: 'eternal_spark',
    name: '永恒奇点种',
    icon: '🌟',
    color: '#f472b6',
    bossId: 'cosmic_heat_death',
    summary: '合成双产概率 +10% · 生态盘全盘产出 +22%（双产上限 70%）',
    effects: { doubleChanceBonus: 0.10, boardRateBonus: 0.22 },
  },
};

export const RELIC_LIST = Object.values(RELIC_DEFS);

export function computeRelicBonuses(relicIds = []) {
  let boardRateBonus = 0;
  let synthDiscountBonus = 0;
  let extraBoardSlots = 0;
  let expeditionSpeedBonus = 0;
  let variantOddsMult = 1;
  let doubleChanceBonus = 0;
  const seen = new Set();
  for (const id of relicIds || []) {
    if (seen.has(id)) continue;
    seen.add(id);
    const def = RELIC_DEFS[id];
    if (!def) continue;
    const ef = def.effects;
    if (ef.boardRateBonus) boardRateBonus += ef.boardRateBonus;
    if (ef.synthDiscountBonus) synthDiscountBonus += ef.synthDiscountBonus;
    if (ef.extraBoardSlots) extraBoardSlots += ef.extraBoardSlots;
    if (ef.expeditionSpeedBonus) expeditionSpeedBonus += ef.expeditionSpeedBonus;
    if (ef.variantOddsMult) variantOddsMult *= ef.variantOddsMult;
    if (ef.doubleChanceBonus) doubleChanceBonus += ef.doubleChanceBonus;
  }
  return {
    boardRateBonus,
    synthDiscountBonus,
    extraBoardSlots,
    expeditionSpeedBonus,
    variantOddsMult,
    doubleChanceBonus,
  };
}

export const EXTINCTION_BOSSES = [
  {
    id: 'great_oxidation',
    name: '大氧化危机',
    era: '24 亿年前 · 原始汤 / 原核',
    stage: 1,
    icon: '🌫️',
    color: '#38bdf8',
    maxHp: 640,
    atk: 78,
    mechanic: 'poison_aoe',
    mechanicDesc: '每 2 回合释放「活性氧毒雾」，对全体队员造成毒素伤害。',
    counterAffs: ['tide', 'verdant'],
    relicId: 'anaerobic_film',
    firstRewards: { res: { rna: 220 }, mutagens: { verdant: 1, tide: 1 }, ticketPackId: 'soup' },
    repeatRewards: { res: { rna: 90 }, mutagen: 'verdant' },
  },
  {
    id: 'snowball_earth',
    name: '雪球地球冰期',
    era: '7 亿年前 · 原核时代',
    stage: 2,
    icon: '❄️',
    color: '#60a5fa',
    maxHp: 1750,
    atk: 205,
    mechanic: 'freeze_debuff',
    mechanicDesc: '每 2 回合触发「极寒封冻」，降低我方下回合输出 25%。',
    counterAffs: ['ember', 'stone'],
    relicId: 'geothermal_core',
    firstRewards: { res: { dna: 850 }, mutagens: { ember: 1, stone: 1 }, ticketPackId: 'prokaryote' },
    repeatRewards: { res: { dna: 320 }, mutagen: 'ember' },
  },
  {
    id: 'ordovician_gamma',
    name: '奥陶纪伽马暴',
    era: '4.4 亿年前 · 真核时代',
    stage: 3,
    icon: '☄️',
    color: '#a78bfa',
    maxHp: 4100,
    atk: 465,
    mechanic: 'gamma_burst',
    mechanicDesc: '每 3 回合释放「高能伽马射线」，造成 1.65× 单体穿透重击。',
    counterAffs: ['astral', 'tide'],
    relicId: 'abyssal_bunker',
    firstRewards: { res: { atp: 2400 }, mutagens: { astral: 1, shiny: 1 }, ticketPackId: 'eukaryote' },
    repeatRewards: { res: { atp: 900 }, mutagen: 'astral' },
  },
  {
    id: 'devonian_anoxia',
    name: '泥盆纪深海缺氧',
    era: '3.7 亿年前 · 多细胞时代',
    stage: 4,
    icon: '🌊',
    color: '#34d399',
    maxHp: 9400,
    atk: 990,
    mechanic: 'anoxia_regen',
    mechanicDesc: '每 2 回合吞噬海床养分回复 6% 最大生命（克制谱系可重创抑制至 2%）。',
    counterAffs: ['verdant', 'spark'],
    relicId: 'turbo_mito',
    firstRewards: { res: { biomass: 7000 }, mutagens: { spark: 1, verdant: 1 }, ticketPackId: 'multicell' },
    repeatRewards: { res: { biomass: 2600 }, mutagen: 'spark' },
  },
  {
    id: 'permian_volcano',
    name: '二叠纪大火山',
    era: '2.5 亿年前 · 远古海洋',
    stage: 5,
    icon: '🌋',
    color: '#fb7185',
    maxHp: 21500,
    atk: 2200,
    mechanic: 'burn_aoe',
    mechanicDesc: '每 2 回合喷涌「西伯利亚玄武岩火雨」，灼烧全体队员。',
    counterAffs: ['stone', 'ember'],
    relicId: 'basalt_shell',
    firstRewards: { res: { nutrient: 22000 }, mutagens: { stone: 2, shiny: 1 }, ticketPackId: 'multicell' },
    repeatRewards: { res: { nutrient: 8500 }, mutagen: 'stone' },
  },
  {
    id: 'cretaceous_impact',
    name: '白垩纪小行星',
    era: '6600 万年前 · 登陆时代',
    stage: 6,
    icon: '💥',
    color: '#fbbf24',
    maxHp: 48000,
    atk: 4900,
    mechanic: 'meteor_opening',
    mechanicDesc: '第 1 回合立即砸落「希克苏鲁伯撞击」，造成高额开场群体冲击。',
    counterAffs: ['astral', 'verdant'],
    relicId: 'cenozoic_dawn',
    firstRewards: { res: { food: 75000 }, mutagens: { astral: 2, shiny: 1 }, ticketPackId: 'cambrian' },
    repeatRewards: { res: { food: 28000 }, mutagen: 'tide' },
  },
  {
    id: 'dyson_entropy',
    name: '戴森熵增风暴',
    era: '星际前夜 · 智慧部落',
    stage: 7,
    icon: '🛰️',
    color: '#facc15',
    maxHp: 82000,
    atk: 7800,
    mechanic: 'enrage_stack',
    mechanicDesc: '每经过 2 回合攻击永久提升 +10%（需速战爆发突破）。',
    counterAffs: ['spark', 'astral'],
    relicId: 'dyson_resonator',
    firstRewards: { res: { knowledge: 220000 }, mutagens: { spark: 2, astral: 2, shiny: 1 }, ticketPackId: 'cambrian' },
    repeatRewards: { res: { knowledge: 80000 }, mutagen: 'shiny' },
  },
  {
    id: 'cosmic_heat_death',
    name: '宇宙热寂奇点',
    era: '终焉试炼 · 星际纪元',
    stage: 9,
    icon: '🕳️',
    color: '#f472b6',
    maxHp: 460000,
    atk: 42000,
    mechanic: 'heat_death',
    mechanicDesc: '全能终焉灾厄：每 2 回合同时施放群体引力崩缩并永久增伤 +8%。',
    counterAffs: ['verdant', 'spark', 'tide', 'ember', 'stone', 'astral'],
    relicId: 'eternal_spark',
    firstRewards: { res: { stardust: 2500000 }, mutagens: { shiny: 3, astral: 2, ember: 1 }, ticketPackId: 'cambrian' },
    repeatRewards: { res: { stardust: 900000 }, mutagen: 'shiny' },
  },
];

export const BOSS_BY_ID = Object.fromEntries(EXTINCTION_BOSSES.map(b => [b.id, b]));

export const SQUAD_SYNERGIES = [
  { id: 'verdant', name: '生机共鸣', icon: '🌱', color: '#34d399', need: 2, summary: '每回合全体回复 4% 最大生命' },
  { id: 'spark',   name: '雷电超频', icon: '⚡', color: '#facc15', need: 2, summary: '普攻附加 15% 感电真实追伤' },
  { id: 'tide',    name: '潮汐缓冲', icon: '🌊', color: '#38bdf8', need: 2, summary: '受到的伤害减免 18%' },
  { id: 'ember',   name: '熔火狂热', icon: '🔥', color: '#fb7185', need: 2, summary: '暴击率 +12% · 暴击伤害 +25%' },
  { id: 'stone',   name: '晶岩护体', icon: '💎', color: '#c084fc', need: 2, summary: '开战获得 22% 最大生命护盾' },
  { id: 'astral',  name: '星辉增幅', icon: '✦',  color: '#a5b4fc', need: 2, summary: '所有主动技能伤害 +22%' },
];

export const ROGUE_BUFFS = [
  { id: 'arc_splash',        name: '雷电弧光', icon: '⚡', color: '#facc15', desc: '全队每次行动额外触发 20% 真实连锁电伤。' },
  { id: 'chlorophyll_drain', name: '叶绿吸血', icon: '🌿', color: '#34d399', desc: '全队造成伤害的 10% 转化为生命回复。' },
  { id: 'magma_fury',        name: '熔核狂怒', icon: '🔥', color: '#fb7185', desc: '暴击率 +15%，暴击伤害 +40%。' },
  { id: 'obsidian_bastion',  name: '黑曜壁垒', icon: '🛡️', color: '#c084fc', desc: '每层开战额外获得 25% 最大生命护盾。' },
  { id: 'quantum_charge',    name: '量子充能', icon: '✦',  color: '#a5b4fc', desc: '全队主动技能效果与伤害 +45%。' },
  { id: 'primal_echo',       name: '变体共鸣', icon: '✨', color: '#fbbf24', desc: '闪光 / 变异 / 原初变体卡攻防额外 +35%。' },
  { id: 'underdog_fang',     name: '逆境反噬', icon: '🦷', color: '#f97316', desc: '低于队内最高阶的物种伤害 +45%。' },
  { id: 'triage_pulse',      name: '应急脉冲', icon: '💊', color: '#22d3ee', desc: '立即回复全队 45% 最大生命（可重复选）。', instantHeal: 0.45, repeatable: true },
  { id: 'thorn_carapace',    name: '荆棘甲壳', icon: '🌵', color: '#4ade80', desc: '受到敌方攻击时反弹 25% 原始伤害。' },
  { id: 'tidal_barrier',     name: '潮汐护膜', icon: '🌊', color: '#38bdf8', desc: '减免 18% 伤害，每回合额外净化回复 5% 生命。' },
];

export const ROGUE_BUFF_BY_ID = Object.fromEntries(ROGUE_BUFFS.map(b => [b.id, b]));

const VARIANT_COMBAT_MULT = {
  normal: 1.0,
  shiny: 1.35,
  mutant: 1.75,
  primal: 2.30,
};

const AFF_SKILL_NAME = {
  verdant: '生命脉冲',
  spark: '电弧突刺',
  tide: '潮汐屏障',
  ember: '熔岩爆裂',
  stone: '晶甲重撞',
  astral: '星辉坠击',
};

export function computeCardCombatStats(card, engine) {
  const S = Math.pow(2.15, Math.max(0, (card.stage || 1) - 1));
  const best = engine.getBestOwnedVariant(card.id) || 'normal';
  const vMult = VARIANT_COMBAT_MULT[best] || 1.0;
  const totalCopies = engine.getTotalCopies(card.id);
  const dupBonus = 1 + Math.min(0.30, Math.max(0, totalCopies - 1) * 0.03);

  let hp = 105 * S;
  let atk = 22 * S;
  let spd = 10;
  let crit = 0.08;
  let critDmg = 1.55;
  let def = 0;
  let regen = 0;
  let hasteAura = 0;
  let roleTag = '均衡';

  switch (card.trait) {
    case 'sluggish':
      hp *= 1.45; atk *= 0.85; spd *= 0.85; def = 0.16; roleTag = '厚甲';
      break;
    case 'steady':
      hp *= 1.22; atk *= 0.94; regen = 0.06; roleTag = '续航';
      break;
    case 'balanced':
      hp *= 1.05; atk *= 1.05; crit += 0.08; roleTag = '突击';
      break;
    case 'vigorous':
      hp *= 0.95; atk *= 1.08; spd *= 1.28; hasteAura = 0.08; roleTag = '先手';
      break;
    case 'prolific':
      hp *= 0.88; atk *= 1.28; crit += 0.05; critDmg += 0.25; roleTag = '主C';
      break;
    default:
      break;
  }

  hp = Math.round(hp * vMult * dupBonus);
  atk = Math.round(atk * vMult * dupBonus);
  const primaryAff = card.aff?.[0] || 'verdant';
  const power = Math.round(hp * 0.35 + atk * 3.8 * (1 + crit * (critDmg - 1)));

  return {
    id: card.id,
    zh: card.zh,
    stage: card.stage,
    rarity: card.rarity,
    color: card.color,
    aff: [...(card.aff || [])],
    primaryAff,
    skillName: AFF_SKILL_NAME[primaryAff] || '基因共鸣',
    trait: card.trait,
    traitZh: card.traitZh,
    roleTag,
    variant: best,
    hp,
    atk,
    spd: Math.round(spd * 10) / 10,
    crit,
    critDmg,
    def,
    regen,
    hasteAura,
    power,
  };
}

export function getSquadSynergies(cardStatsList) {
  const counts = {};
  for (const st of cardStatsList) {
    for (const a of st.aff) counts[a] = (counts[a] || 0) + 1;
  }
  return SQUAD_SYNERGIES.filter(s => (counts[s.id] || 0) >= s.need).map(s => ({
    ...s,
    count: counts[s.id],
  }));
}

export function pickRogueBuffChoices(ownedBuffIds = [], count = 3) {
  const owned = new Set(ownedBuffIds || []);
  const pool = ROGUE_BUFFS.filter(b => b.repeatable || !owned.has(b.id));
  const src = pool.length >= count ? [...pool] : [...ROGUE_BUFFS];
  const out = [];
  while (out.length < count && src.length > 0) {
    const idx = Math.floor(Math.random() * src.length);
    out.push(src.splice(idx, 1)[0]);
  }
  return out;
}

const TOWER_FOE_NAMES = [
  '微囊捕食群', '嗜酸鞭毛贼', '裂隙纤毛体', '甲壳共生体', '深渊盲鳗领主',
  '骨板三叶猎手', '熔岩羽鳞龙', '雷暴角鳄群', '轨道守卫核', '食物链顶点·原初霸主',
];

export function generateTowerFloorEnemy(floor, refStage, data) {
  const f = Math.max(1, Math.min(TOWER_MAX_FLOOR, floor));
  const st = Math.max(1, Math.min(9, Number.isFinite(refStage) ? refStage : 1));
  const S = Math.pow(2.15, Math.max(0, st - 1));
  const scale = 0.56 + (f - 1) * 0.16 + (f === 5 ? 0.18 : 0) + (f === 10 ? 0.35 : 0);
  const affList = data.affinities;
  const aff = affList[(f + Math.floor(st)) % affList.length];
  const isBoss = f === 5 || f === 10;
  const tierIdx = Math.min(data.tiers.length - 1, Math.max(0, Math.floor(st) - 1));
  const tier = data.tiers[tierIdx];

  const baseResAmt = Math.max(35, Math.round(tier.base * (110 + f * 48) * (isBoss ? 1.5 : 1)));
  let mechanic = 'none';
  let mechanicDesc = '常规捕食者，无额外灾厄机制。';
  if (f === 5) {
    mechanic = 'enrage_stack';
    mechanicDesc = '中层守卫：每 2 回合攻击 +10%。';
  } else if (f === 10) {
    mechanic = 'burn_aoe';
    mechanicDesc = '塔顶霸主：每 2 回合横扫全队。';
  } else if (f % 3 === 0) {
    mechanic = 'anoxia_regen';
    mechanicDesc = '精英层：每 2 回合回复 5% 生命。';
  }

  return {
    id: `tower_f${f}`,
    name: `第 ${f} 层 · ${TOWER_FOE_NAMES[f - 1]}`,
    shortName: TOWER_FOE_NAMES[f - 1],
    floor: f,
    stage: st,
    isBoss,
    icon: isBoss ? (f === 10 ? '👑' : '🦂') : '🦖',
    color: data.tiers[tierIdx].color,
    maxHp: Math.round(420 * S * scale),
    atk: Math.round(38 * S * scale * (isBoss ? 1.08 : 0.96)),
    mechanic,
    mechanicDesc,
    counterAffs: [aff.id],
    rewardRes: tier.res,
    rewardResAmt: baseResAmt,
    rewardMutagen: isBoss ? 'shiny' : aff.id,
    rewardTicketPackId: f === 5 ? (st >= 3 ? 'eukaryote' : 'soup') : f === 10 ? (st >= 4 ? 'multicell' : st >= 2 ? 'prokaryote' : 'soup') : null,
  };
}

// 伪随机辅助：默认 Math.random，支持测试与每日挑战注入确定性 rng
export function simulateBattle(squadIds, enemy, { engine, rogueBuffs = [], affixes = [], initialHpRatioMap = null, rng = Math.random } = {}) {
  if (!Array.isArray(squadIds) || squadIds.length === 0) {
    throw new Error('请先至少上阵 1 张物种卡牌到试炼小队');
  }
  const buffSet = new Set(rogueBuffs || []);
  const affixSet = new Set(affixes || []);
  const enemyDmgMult = (affixSet.has('frenzy_tide') ? 1.15 : 1.0) * (affixSet.has('glass_cannon') ? 1.25 : 1.0);
  const playerDmgTakenMult = affixSet.has('iron_skin') ? 0.85 : 1.0;
  const playerGlassMult = affixSet.has('glass_cannon') ? 1.25 : 1.0;
  const healMult = affixSet.has('anti_heal') ? 0.50 : 1.0;
  const thornsField = affixSet.has('thorns_field');
  const rawUnits = squadIds
    .filter(id => engine.cardById[id] && engine.getTotalCopies(id) > 0)
    .slice(0, MAX_SQUAD_SIZE)
    .map(id => computeCardCombatStats(engine.cardById[id], engine));

  if (!rawUnits.length) {
    throw new Error('试炼小队中没有有效持有的卡牌');
  }

  const maxSquadStage = Math.max(...rawUnits.map(u => u.stage));
  const synergies = getSquadSynergies(rawUnits);
  const synSet = new Set(synergies.map(s => s.id));
  const hasteBonus = rawUnits.reduce((s, u) => s + (u.hasteAura || 0), 0);

  const counterHits = enemy.counterAffs?.length
    ? rawUnits.filter(u => u.aff.some(a => enemy.counterAffs.includes(a))).length
    : 0;
  const counterDmgMult = counterHits >= 2 ? 1.35 : counterHits === 1 ? 1.20 : 1.0;
  const counterReduce = counterHits >= 1 ? 0.60 : 1.0;

  let squadPower = 0;
  const units = rawUnits.map(u => {
    const isVariant = u.variant !== 'normal';
    const echoMult = (buffSet.has('primal_echo') && isVariant) ? 1.35 : 1.0;
    const maxHp = Math.round(u.hp * echoMult);
    const atk = Math.round(u.atk * echoMult * (1 + Math.min(0.24, hasteBonus)));
    const ratio = initialHpRatioMap && initialHpRatioMap[u.id] !== undefined
      ? Math.max(0.05, Math.min(1, initialHpRatioMap[u.id]))
      : 1;
    const hp = Math.max(1, Math.round(maxHp * ratio));
    const crit = Math.min(0.85, u.crit + (synSet.has('ember') ? 0.12 : 0) + (buffSet.has('magma_fury') ? 0.15 : 0));
    const critDmg = u.critDmg + (synSet.has('ember') ? 0.25 : 0) + (buffSet.has('magma_fury') ? 0.40 : 0);
    squadPower += u.power;
    return {
      ...u,
      maxHp,
      hp,
      atk,
      crit,
      critDmg,
      alive: true,
    };
  });

  const teamMaxHp = units.reduce((s, u) => s + u.maxHp, 0);
  let shield = 0;
  if (synSet.has('stone')) shield += Math.round(teamMaxHp * 0.22);
  if (buffSet.has('obsidian_bastion')) shield += Math.round(teamMaxHp * 0.25);

  let enemyHp = Math.round(enemy.maxHp);
  const enemyMaxHp = enemyHp;
  let enemyAtk = Math.round(enemy.atk);
  let totalDamage = 0;
  let frozenNextTurn = false;

  const teamHpTotal = () => units.reduce((s, u) => s + Math.max(0, u.hp), 0);
  const snapPct = () => ({
    teamHpPct: Math.max(0, Math.min(100, Math.round((teamHpTotal() / Math.max(1, teamMaxHp)) * 100))),
    enemyHpPct: Math.max(0, Math.min(100, Math.round((Math.max(0, enemyHp) / Math.max(1, enemyMaxHp)) * 100))),
  });

  const log = [];
  const pushLog = (round, text, tone = '') => {
    const p = snapPct();
    log.push({ round, text, tone, teamHpPct: p.teamHpPct, enemyHpPct: p.enemyHpPct });
  };

  pushLog(
    0,
    `遭遇「${enemy.name}」（生命 ${enemyMaxHp} / 攻击 ${enemyAtk}）${counterHits > 0 ? ` · 谱系克制激活（伤害 ×${counterDmgMult.toFixed(2)}）` : ''}${affixSet.size ? ` · 灾厄词缀 ×${affixSet.size}` : ''}${shield > 0 ? ` · 开战护盾 +${shield}` : ''}`,
    'info',
  );

  // 白垩纪开场陨石
  const applyEnemyDamageToUnit = (target, rawDmg, round, label) => {
    let dmg = Math.max(1, Math.round(rawDmg * enemyDmgMult));
    if (synSet.has('tide')) dmg = Math.round(dmg * 0.82);
    if (buffSet.has('tidal_barrier')) dmg = Math.round(dmg * 0.82);
    if (target.def > 0) dmg = Math.round(dmg * (1 - target.def));
    const thornDmg = buffSet.has('thorn_carapace') ? Math.round(dmg * 0.25) : 0;

    if (shield > 0) {
      const abs = Math.min(shield, dmg);
      shield -= abs;
      dmg -= abs;
    }
    target.hp = Math.max(0, target.hp - dmg);
    if (target.hp === 0) target.alive = false;
    if (thornDmg > 0 && enemyHp > 0) {
      enemyHp = Math.max(0, enemyHp - thornDmg);
      totalDamage += thornDmg;
    }
    return { taken: dmg, killed: !target.alive, thornDmg, label };
  };

  if (affixSet.has('swift_storm')) {
    const living = units.filter(u => u.alive);
    const each = (enemyAtk * 0.22) / Math.max(1, living.length * 0.65);
    let sumTaken = 0;
    for (const u of living) sumTaken += applyEnemyDamageToUnit(u, each, 1, '疾风').taken;
    pushLog(1, `🌪️ 每日词缀「疾风突袭」！开场全队额外承受 ${sumTaken} 点冲击伤害`, 'warn');
  }

  if (enemy.mechanic === 'meteor_opening') {
    const living = units.filter(u => u.alive);
    const each = (enemyAtk * 0.42 * counterReduce) / Math.max(1, living.length * 0.65);
    let sumTaken = 0;
    for (const u of living) sumTaken += applyEnemyDamageToUnit(u, each, 1, '陨石').taken;
    pushLog(1, `💥 希克苏鲁伯撞击！全队共承受 ${sumTaken} 点开场冲击伤害`, 'bad');
  }

  let rounds = 0;
  for (let r = 1; r <= 25; r++) {
    rounds = r;
    const livingBefore = units.filter(u => u.alive);
    if (!livingBefore.length || enemyHp <= 0) break;

    // 我方行动（按速度排序）
    const order = [...livingBefore].sort((a, b) => b.spd - a.spd);
    let roundDmg = 0;
    let roundCrit = 0;
    const skillsCast = [];

    for (const u of order) {
      if (enemyHp <= 0) break;
      const freezeMult = frozenNextTurn ? 0.75 : 1.0;
      const underdogMult = (buffSet.has('underdog_fang') && u.stage < maxSquadStage) ? 1.45 : 1.0;
      const isCrit = rng() < u.crit;
      let dmg = u.atk * (0.94 + rng() * 0.14) * freezeMult * underdogMult * counterDmgMult * (isCrit ? u.critDmg : 1);
      if (isCrit) roundCrit++;

      // 星辉 ≥2 羁绊将主动技冷却从每 3 回合缩短至每 2 回合
      const skillEvery = synSet.has('astral') ? 2 : 3;
      if (r % skillEvery === 0) {
        const skMult = (synSet.has('astral') ? 1.22 : 1.0) * (buffSet.has('quantum_charge') ? 1.45 : 1.0);
        if (u.primaryAff === 'ember') {
          dmg *= 1.45 * skMult;
          skillsCast.push(`${u.zh}·${u.skillName}`);
        } else if (u.primaryAff === 'spark') {
          dmg *= 1.32 * skMult;
          skillsCast.push(`${u.zh}·${u.skillName}`);
        } else if (u.primaryAff === 'stone') {
          const addSh = Math.round(u.maxHp * 0.35 * skMult);
          shield += addSh;
          dmg *= 1.15;
          skillsCast.push(`${u.zh}·${u.skillName}(盾+${addSh})`);
        } else if (u.primaryAff === 'tide') {
          const addSh = Math.round(teamMaxHp * 0.08 * skMult);
          shield += addSh;
          skillsCast.push(`${u.zh}·${u.skillName}(盾+${addSh})`);
        } else if (u.primaryAff === 'verdant') {
          const healAmt = Math.round(teamMaxHp * 0.07 * skMult * healMult);
          for (const ally of units) {
            if (ally.alive) ally.hp = Math.min(ally.maxHp, ally.hp + Math.round(healAmt / Math.max(1, livingBefore.length)));
          }
          skillsCast.push(`${u.zh}·${u.skillName}(疗+${healAmt})`);
        } else if (u.primaryAff === 'astral') {
          dmg *= 1.50 * skMult;
          skillsCast.push(`${u.zh}·${u.skillName}`);
        }
      }

      if (synSet.has('spark')) dmg += u.atk * 0.15;
      if (buffSet.has('arc_splash')) dmg += u.atk * 0.20;

      const finalDmg = Math.max(1, Math.round(dmg * playerDmgTakenMult * playerGlassMult));
      enemyHp = Math.max(0, enemyHp - finalDmg);
      roundDmg += finalDmg;
      totalDamage += finalDmg;
    }

    frozenNextTurn = false;

    // 每日词缀：荆棘力场（敌受击反弹 8% 给在场单位均摊）
    let fieldReflected = 0;
    if (thornsField && roundDmg > 0) {
      const aliveRef = units.filter(u => u.alive);
      if (aliveRef.length) {
        const eachRef = (roundDmg * 0.08) / aliveRef.length;
        for (const a of aliveRef) {
          fieldReflected += applyEnemyDamageToUnit(a, eachRef, r, '反伤').taken;
        }
      }
    }

    // 吸血与回合续航
    let healSum = 0;
    if (buffSet.has('chlorophyll_drain') && roundDmg > 0) {
      const totalDrain = Math.round(roundDmg * 0.10 * healMult);
      const aliveNow = units.filter(u => u.alive);
      const per = Math.max(1, Math.round(totalDrain / Math.max(1, aliveNow.length)));
      for (const a of aliveNow) {
        const before = a.hp;
        a.hp = Math.min(a.maxHp, a.hp + per);
        healSum += (a.hp - before);
      }
    }
    const passivePct = (synSet.has('verdant') ? 0.04 : 0) + (buffSet.has('tidal_barrier') ? 0.05 : 0);
    for (const a of units) {
      if (!a.alive) continue;
      const selfPct = passivePct + (a.regen || 0);
      if (selfPct > 0) {
        const before = a.hp;
        a.hp = Math.min(a.maxHp, a.hp + Math.round(a.maxHp * selfPct * healMult));
        healSum += (a.hp - before);
      }
    }

    pushLog(
      r,
      `我方齐射造成 ${roundDmg} 伤害${roundCrit ? `（暴击 ×${roundCrit}）` : ''}${skillsCast.length ? ` · 技能：${skillsCast.slice(0, 3).join('、')}` : ''}${healSum > 0 ? ` · 回复 +${healSum}` : ''}${fieldReflected > 0 ? ` · 遭反伤 ${fieldReflected}` : ''}`,
      'good',
    );

    if (enemyHp <= 0) break;

    // 敌方行动与灾厄机制
    const living = units.filter(u => u.alive);
    if (!living.length) break;

    // 优先打最肉的坦克/前排
    const target = [...living].sort((a, b) => (b.def - a.def) || (b.hp - a.hp))[0];
    let foeLog = '';

    if (enemy.mechanic === 'enrage_stack' && r % 2 === 0) {
      enemyAtk = Math.round(enemyAtk * 1.10);
      foeLog += `狂暴增伤（当前攻 ${enemyAtk}） · `;
    }
    if (enemy.mechanic === 'heat_death' && r % 2 === 0) {
      enemyAtk = Math.round(enemyAtk * 1.08);
      foeLog += `热寂增压 · `;
    }
    if (enemy.mechanic === 'anoxia_regen' && r % 2 === 0) {
      const pct = counterHits > 0 ? 0.02 : 0.06;
      const reg = Math.round(enemyMaxHp * pct);
      enemyHp = Math.min(enemyMaxHp, enemyHp + reg);
      foeLog += `再生 +${reg} · `;
    }

    const isAoE = (enemy.mechanic === 'poison_aoe' || enemy.mechanic === 'burn_aoe' || enemy.mechanic === 'heat_death') && r % 2 === 0;
    const isGamma = enemy.mechanic === 'gamma_burst' && r % 3 === 0;

    if (isAoE) {
      const eachRaw = (enemyAtk * 0.56 * counterReduce) / Math.max(1, living.length * 0.62);
      let takenTotal = 0;
      let thornTotal = 0;
      const fallen = [];
      for (const u of living) {
        const res = applyEnemyDamageToUnit(u, eachRaw, r, 'AoE');
        takenTotal += res.taken;
        thornTotal += res.thornDmg;
        if (res.killed) fallen.push(u.zh);
      }
      pushLog(
        r,
        `${enemy.icon} ${foeLog}${enemy.shortName || enemy.name} 释放灾厄横扫！全队承受 ${takenTotal} 伤害${thornTotal ? `（反伤 ${thornTotal}）` : ''}${fallen.length ? ` · 倒下：${fallen.join('、')}` : ''}`,
        'bad',
      );
    } else if (isGamma) {
      const raw = enemyAtk * 1.65 * counterReduce;
      const res = applyEnemyDamageToUnit(target, raw, r, '伽马暴');
      pushLog(
        r,
        `${enemy.icon} ${foeLog}伽马暴穿透重击「${target.zh}」，造成 ${res.taken} 伤害${res.thornDmg ? `（反伤 ${res.thornDmg}）` : ''}${res.killed ? ' · 已倒下！' : ''}`,
        'bad',
      );
    } else {
      const raw = enemyAtk * (0.94 + rng() * 0.14);
      const res = applyEnemyDamageToUnit(target, raw, r, '普攻');
      let extra = '';
      if (enemy.mechanic === 'freeze_debuff' && r % 2 === 0) {
        if (counterHits === 0 || rng() < 0.5) {
          frozenNextTurn = true;
          extra = ' · 触发极寒封冻（下回合攻 -25%）';
        }
      }
      pushLog(
        r,
        `${enemy.icon} ${foeLog}攻击「${target.zh}」造成 ${res.taken} 伤害${res.thornDmg ? `（反伤 ${res.thornDmg}）` : ''}${res.killed ? ' · 已倒下！' : ''}${extra}`,
        res.killed ? 'bad' : 'warn',
      );
    }
  }

  const won = enemyHp <= 0;
  const remainingHpRatioMap = {};
  for (const u of units) {
    if (u.alive) {
      remainingHpRatioMap[u.id] = Math.max(0.05, Math.min(1, u.hp / Math.max(1, u.maxHp)));
    }
  }
  const survivors = units.filter(u => u.alive).map(u => u.id);
  const finalTeamHpPct = snapPct().teamHpPct;

  if (won) {
    pushLog(rounds, `🏆 战斗胜利！第 ${rounds} 回合击败「${enemy.name}」，幸存 ${survivors.length}/${units.length} 名队员`, 'good');
  } else {
    pushLog(rounds, `💀 挑战失利（敌方剩余 ${Math.max(0, enemyHp)} / ${enemyMaxHp} 生命），可强化卡牌或调整克制谱系后再战`, 'bad');
  }

  return {
    won,
    rounds,
    log,
    survivors,
    teamSize: units.length,
    finalTeamHpPct,
    remainingHpRatioMap,
    enemyRemainingHp: Math.max(0, enemyHp),
    enemyMaxHp,
    totalDamage,
    squadStats: units,
    squadPower,
    teamMaxHp,
    squadSynergies: synergies,
    counterMatched: counterHits > 0,
  };
}
