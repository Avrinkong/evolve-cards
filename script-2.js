            ${sum.allClaimed ? isEn ? "\u{1F389} All onboarding rewards claimed! You can still review the Quickstart or Mechanics Handbook anytime." : "\u{1F389} \u5168\u90E8\u65B0\u624B\u5956\u52B1\u5DF2\u9886\u53D6\uFF01\u968F\u65F6\u53EF\u5728\u53E6\u5916\u4E24\u4E2A\u9875\u7B7E\u91CD\u6E29\u73A9\u6CD5\u89C4\u5219\u3002" : isEn ? "Complete quests in any order and claim bonus RNA, free Pack Tickets, and a High-Energy Mutagen." : "\u53EF\u6309\u4EFB\u610F\u987A\u5E8F\u5B8C\u6210\u4EFB\u52A1\uFF0C\u9010\u6B65\u9886\u53D6 RNA\u3001\u514D\u8D39\u5361\u5305\u5238\u4E0E\u9AD8\u80FD\u8BF1\u53D8\u5242\u5956\u52B1\u3002"}
          </div>
        </div>
        ${sum.allClaimed ? "" : `
          <div class="tut-foot-btns">
            ${sum.dismissed ? `<button type="button" class="primary" data-tut-restore="1">${isEn ? "Show Quest Bar" : "\u6062\u590D\u9876\u90E8\u5F15\u5BFC\u680F"}</button>` : `<button type="button" data-tut-toggle-hide="1">${sum.minimized ? isEn ? "Expand Bar" : "\u5C55\u5F00\u5F15\u5BFC\u680F" : isEn ? "Minimize Bar" : "\u6298\u53E0\u5F15\u5BFC\u680F"}</button>`}
          </div>
        `}
      </div>
      <div class="tut-quest-list">
        ${sum.steps.map((s) => `
          <div class="tut-quest-row ${s.claimed ? "claimed" : s.claimable ? "claimable" : ""}">
            <div class="tut-quest-num">${s.claimed ? "\u2713" : s.stepNum}</div>
            <div class="tut-quest-info">
              <div class="tut-quest-head">
                <b>${escapeTutHtml(pick(s.title, lang))}</b>
                <span class="tut-progress-chip">${escapeTutHtml(s.progressText)}</span>
              </div>
              <div class="tut-quest-desc">${escapeTutHtml(pick(s.actionHint, lang))}</div>
              <div class="tut-quest-why">${isEn ? "Reward:" : "\u5956\u52B1\uFF1A"}<b>${escapeTutHtml(s.rewardText)}</b> \xB7 ${escapeTutHtml(pick(s.why, lang))}</div>
            </div>
            <div class="tut-quest-act">
              ${s.claimed ? `<span class="tut-done-tag">${isEn ? "Claimed" : "\u5DF2\u9886\u53D6"}</span>` : s.claimable ? `<button type="button" class="gold" data-tut-claim="${s.id}">${isEn ? "Claim" : "\u9886\u5956"}</button>` : `<button type="button" class="primary" data-tut-go="${s.id}">${isEn ? "Go" : "\u524D\u5F80"}</button>`}
            </div>
          </div>
        `).join("")}
      </div>
    ` : bodyHtml = `
      <div class="tut-cheat-grid">
        ${CHEAT_SHEET_SECTIONS.map((sec) => `
          <div class="tut-cheat-card">
            <div class="tut-cheat-title">${escapeTutHtml(pick(sec.title, lang))}</div>
            <div class="tut-cheat-rows">
              ${pick(sec.rows, lang).map(([k, v]) => `
                <div class="tut-cheat-row">
                  <span class="tut-cheat-k">${escapeTutHtml(k)}</span>
                  <span class="tut-cheat-v">${escapeTutHtml(v)}</span>
                </div>
              `).join("")}
            </div>
          </div>
        `).join("")}
      </div>
      <div class="tut-modal-foot">
        <a href="${escapeTutHtml(guideHref)}" target="_blank" rel="noopener" class="tut-ext-link">${isEn ? "\u{1F4C4} Open Full Strategy Guide \u2197" : "\u{1F4C4} \u6253\u5F00\u5B8C\u6574\u56FE\u6587\u653B\u7565 \u2197"}</a>
        <div class="tut-foot-btns">
          <button type="button" class="primary" data-tut-close="1">${isEn ? "Got It" : "\u6211\u77E5\u9053\u4E86"}</button>
        </div>
      </div>
    `;
    return `
    <div class="detail-modal tut-modal" data-no-i18n="1" role="dialog" aria-modal="true" aria-label="${isEn ? "Interactive Tutorial & Handbook" : "\u4E92\u52A8\u65B0\u624B\u6559\u7A0B\u4E0E\u73A9\u6CD5\u624B\u518C"}">
      <div class="tut-modal-head">
        <div>
          <h2 class="tut-modal-title">${isEn ? "\u{1F4D6} Guide & Onboarding" : "\u{1F4D6} \u65B0\u624B\u6559\u7A0B\u4E0E\u73A9\u6CD5\u624B\u518C"}</h2>
          <div class="tut-modal-sub">${isEn ? "Everything you need to evolve from Primordial Soup to Singularity." : "\u5FEB\u901F\u638C\u63E1\u4ECE\u539F\u59CB\u6C64\u5206\u5B50\u5230\u5B87\u5B99\u5947\u70B9\u7684\u5168\u90E8\u6838\u5FC3\u73A9\u6CD5\u3002"}</div>
        </div>
        <button type="button" class="ghost" data-tut-close="1" aria-label="${isEn ? "Close" : "\u5173\u95ED"}">\u2715</button>
      </div>

      <div class="tut-modal-tabs">
        <button type="button" class="pill ${tab === "quickstart" ? "active" : ""}" data-tut-tab="quickstart">${isEn ? "1. Quickstart" : "1. \u5FEB\u901F\u4E0A\u624B"}</button>
        <button type="button" class="pill ${tab === "quests" ? "active" : ""}" data-tut-tab="quests">${isEn ? `2. 8-Step Quests (${sum.claimedCount}/${sum.totalCount})` : `2. \u65B0\u624B\u4EFB\u52A1 (${sum.claimedCount}/${sum.totalCount})`}${sum.claimableCount > 0 ? ` <span class="tab-badge gold">${sum.claimableCount}</span>` : ""}</button>
        <button type="button" class="pill ${tab === "cheatsheet" ? "active" : ""}" data-tut-tab="cheatsheet">${isEn ? "3. Mechanics" : "3. \u673A\u5236\u901F\u67E5"}</button>
      </div>

      <div class="tut-modal-body">
        ${bodyHtml}
      </div>
    </div>
  `;
  }
  var activeSpotlightTimer = null, activeSpotlightEl = null;
  function spotlightElement(selector) {
    if (!selector || typeof document > "u") return null;
    activeSpotlightTimer && (clearTimeout(activeSpotlightTimer), activeSpotlightTimer = null), activeSpotlightEl && (activeSpotlightEl.classList.remove("tut-spotlight"), activeSpotlightEl = null);
    let root = document.getElementById("mainView") || document, parts = String(selector).split(",").map((s) => s.trim()).filter(Boolean), target = null;
    for (let part of parts) {
      let el = root.querySelector(part);
      if (el && el.offsetParent !== null) {
        target = el;
        break;
      }
    }
    if (!target)
      for (let part of parts) {
        let el = root.querySelector(part);
        if (el) {
          target = el;
          break;
        }
      }
    if (!target) return null;
    activeSpotlightEl = target, target.classList.add("tut-spotlight");
    try {
      target.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
    } catch {
      try {
        target.scrollIntoView();
      } catch {
      }
    }
    return activeSpotlightTimer = setTimeout(() => {
      target.classList.remove("tut-spotlight"), activeSpotlightEl === target && (activeSpotlightEl = null), activeSpotlightTimer = null;
    }, 3600), target;
  }

  // engine.js
  function normalizeTutorialState(rawTut, stats) {
    let base = createEmptyTutorialState(), hasLegacyProgress = rawTut == null && (stats?.packsOpened || 0) > 0;
    if (!rawTut || typeof rawTut != "object")
      return hasLegacyProgress && (base.welcomeSeen = !0, base.ecoVisited = !0), base;
    let claimedSet = new Set(TUTORIAL_STEPS.map((s) => s.id)), claimedSteps = Array.isArray(rawTut.claimedSteps) ? [...new Set(rawTut.claimedSteps.filter((id) => typeof id == "string" && claimedSet.has(id)))] : [], collapsedTips = {};
    if (rawTut.collapsedTips && typeof rawTut.collapsedTips == "object")
      for (let [k, v] of Object.entries(rawTut.collapsedTips))
        (v === "open" || v === "closed") && (collapsedTips[k] = v);
    return {
      welcomeSeen: !!rawTut.welcomeSeen,
      minimized: !!rawTut.minimized,
      dismissed: !!rawTut.dismissed,
      roadmapVisited: !!rawTut.roadmapVisited,
      ecoVisited: !!rawTut.ecoVisited,
      claimedSteps,
      collapsedTips
    };
  }
  function createEmptyReferralState() {
    return {
      myCode: "",
      lastDailyShareDate: "",
      claimedInviterCode: "",
      myAckCode: "",
      verifiedFriends: [],
      claimedMilestones: [],
      totalShares: 0
    };
  }
  function createEmptyMutagens() {
    return { verdant: 0, spark: 0, tide: 0, ember: 0, stone: 0, astral: 0, shiny: 0 };
  }
  function createEmptyDailyBossClears() {
    return { date: "", bosses: {}, mutagenDrops: 0 };
  }
  function createEmptyDailyTowerClaimed() {
    return { date: "", floors: [] };
  }
  function createEmptyDailyChallengeState() {
    return {
      date: "",
      bossBest: 0,
      towerBest: 0,
      bestTotal: 0,
      bossSquad: [],
      towerSquad: [],
      bossRewarded: !1,
      towerRewarded: !1,
      completedDates: []
    };
  }
  function createEmptyPrestigeState() {
    return {
      count: 0,
      darkMatter: 0,
      totalDarkMatter: 0,
      talents: {},
      bestEverStage: 0,
      bestEverAbyss: 0,
      permanentCodex: ""
    };
  }
  function createEmptyResearchState() {
    return {
      levels: {},
      active: []
    };
  }
  function createEmptyDailyPackBuys() {
    return { date: "", counts: {} };
  }
  function createEmptyDailyAbyssClaimed() {
    return { date: "", floors: [] };
  }
  var SAVE_KEY = "evolve_cards_save_v2", VARIANT_ORDER = ["normal", "shiny", "mutant", "primal"], MILESTONES = [
    {
      id: "first_pack",
      title: "\u521D\u6B21\u63A2\u7D22",
      desc: "\u5F00\u542F\u7B2C 1 \u4E2A\u6F14\u5316\u5361\u5305",
      check: (eng) => eng.state.stats.packsOpened >= 1,
      progress: (eng) => `${Math.min(1, eng.state.stats.packsOpened)} / 1 \u5305`,
      reward: { rna: 35 }
    },
    {
      id: "soup_10",
      title: "\u539F\u59CB\u6C64\u6536\u85CF\u5BB6",
      desc: "\u6536\u96C6 10 \u79CD\u539F\u59CB\u6C64\u5206\u5B50\uFF08\u7B2C 1 \u9636\uFF09",
      check: (eng) => eng.getCollectionSummary().byStage[1].discovered >= 10,
      progress: (eng) => `${Math.min(10, eng.getCollectionSummary().byStage[1].discovered)} / 10 \u79CD`,
      reward: { rna: 180 }
    },
    {
      id: "first_evo",
      title: "\u57FA\u56E0\u8DC3\u8FC1",
      desc: "\u5B8C\u6210\u9996\u6B21\u57FA\u56E0\u5408\u6210\u8FDB\u5316",
      check: (eng) => eng.state.stats.evolutions >= 1,
      progress: (eng) => `${Math.min(1, eng.state.stats.evolutions)} / 1 \u6B21`,
      reward: { rna: 350, dna: 120 }
    },
    {
      id: "reach_s3",
      title: "\u771F\u6838\u9769\u547D",
      desc: "\u89E3\u9501\u7B2C 3 \u9636\u771F\u6838\u7EC6\u80DE\u7269\u79CD",
      check: (eng) => eng.getCollectionSummary().byStage[3].discovered >= 1,
      progress: (eng) => `${Math.min(1, eng.getCollectionSummary().byStage[3].discovered)} / 1 \u79CD`,
      reward: { dna: 600 }
    },
    {
      id: "reach_s4",
      title: "\u591A\u7EC6\u80DE\u66D9\u5149",
      desc: "\u89E3\u9501\u7B2C 4 \u9636\u591A\u7EC6\u80DE\u751F\u547D",
      check: (eng) => eng.getCollectionSummary().byStage[4].discovered >= 1,
      progress: (eng) => `${Math.min(1, eng.getCollectionSummary().byStage[4].discovered)} / 1 \u79CD`,
      reward: { atp: 1200 }
    },
    {
      id: "first_variant",
      title: "\u7A00\u6709\u7A81\u53D8",
      desc: "\u83B7\u5F97\u9996\u4E2A\u95EA\u5149 / \u53D8\u5F02 / \u539F\u521D\u53D8\u4F53",
      check: (eng) => {
        let h = eng.getCollectionSummary().variantHits;
        return h.shiny + h.mutant + h.primal >= 1;
      },
      progress: (eng) => {
        let h = eng.getCollectionSummary().variantHits;
        return `${Math.min(1, h.shiny + h.mutant + h.primal)} / 1 \u5F20`;
      },
      reward: { rna: 400, dna: 400 }
    },
    {
      id: "codex_35",
      title: "\u535A\u7269\u5B66\u8005",
      desc: "\u7269\u79CD\u56FE\u9274\u6536\u96C6\u8FBE\u5230 35 \u79CD",
      check: (eng) => eng.getCollectionSummary().discovered >= 35,
      progress: (eng) => `${Math.min(35, eng.getCollectionSummary().discovered)} / 35 \u79CD`,
      reward: { biomass: 3e3 }
    },
    {
      id: "reach_s5",
      title: "\u5BD2\u6B66\u7EAA\u9738\u4E3B",
      desc: "\u89E3\u9501\u7B2C 5 \u9636\u8FDC\u53E4\u6D77\u6D0B\u751F\u7269",
      check: (eng) => eng.getCollectionSummary().byStage[5].discovered >= 1,
      progress: (eng) => `${Math.min(1, eng.getCollectionSummary().byStage[5].discovered)} / 1 \u79CD`,
      reward: { biomass: 5e3 }
    },
    {
      id: "reach_s7",
      title: "\u667A\u6167\u4E4B\u706B",
      desc: "\u901A\u8FC7\u5408\u6210\u89E3\u9501\u7B2C 7 \u9636\u667A\u6167\u90E8\u843D",
      check: (eng) => eng.getCollectionSummary().byStage[7].discovered >= 1,
      progress: (eng) => `${Math.min(1, eng.getCollectionSummary().byStage[7].discovered)} / 1 \u79CD`,
      reward: { food: 12e4 }
    },
    {
      id: "singularity",
      title: "\u6700\u521D\u7684\u706B\u82B1",
      desc: "\u5408\u6210\u7B2C 10 \u9636\u5B87\u5B99\u5947\u70B9\u300C\u6700\u521D\u7684\u706B\u82B1\u300D",
      check: (eng) => eng.isDiscovered("the-first-spark"),
      progress: (eng) => `${eng.isDiscovered("the-first-spark") ? 1 : 0} / 1 \u79CD`,
      reward: { stardust: 5e6 }
    }
  ];
  function createInitialState(data) {
    let res = {};
    for (let t of data.tiers) res[t.res] = 0;
    return res.rna = 0, {
      v: 2,
      res,
      cards: {},
      // { [id]: { normal, shiny, mutant, primal, discovered } }
      pity: {},
      // { [packId]: countSinceHit }
      freePackAt: {},
      // { [packId]: timestampMs }
      claimedMilestones: [],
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
      dailyPackBuys: createEmptyDailyPackBuys(),
      dailyAbyssClaimed: createEmptyDailyAbyssClaimed(),
      bestAbyssFloor: 0,
      cardStars: {},
      incubations: [],
      research: createEmptyResearchState(),
      prestige: createEmptyPrestigeState(),
      codexMasteryClaimed: [],
      achievements: [],
      claimedBadgeTiers: [],
      equippedBadge: null,
      referral: createEmptyReferralState(),
      tutorial: createEmptyTutorialState(),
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
        createdAt: Date.now()
      },
      lastTick: Date.now(),
      sound: !0
    };
  }
  var GameEngine = class {
    constructor(data, storageKey = SAVE_KEY) {
      var _a, _b;
      this.data = data, this.storageKey = storageKey || SAVE_KEY, this._lastCatalyzeAt = 0, this.cardById = Object.fromEntries(data.cards.map((c) => [c.id, c])), this.tierByStage = Object.fromEntries(data.tiers.map((t) => [t.stage, t])), this.tierByRarity = Object.fromEntries(data.tiers.map((t) => [t.rarity, t])), this.variantById = Object.fromEntries(data.variants.map((v) => [v.id, v])), this.affById = Object.fromEntries(data.affinities.map((a) => [a.id, a])), this.packById = Object.fromEntries(data.packs.map((p) => [p.id, p])), this.cardsByRarity = {};
      for (let c of data.cards)
        ((_a = this.cardsByRarity)[_b = c.rarity] || (_a[_b] = [])).push(c);
      this.resList = [];
      let seenRes = /* @__PURE__ */ new Set();
      for (let t of data.tiers)
        seenRes.has(t.res) || (seenRes.add(t.res), this.resList.push({ id: t.res, zh: t.resZh, color: t.color, stage: t.stage }));
      this.resById = Object.fromEntries(this.resList.map((r) => [r.id, r])), this._breedEvents = [], this._researchEvents = [], this._rev = 1, this._cache = {}, this._recipeCards = data.cards.filter((c) => c.recipe), this.state = this.load(), this._sanitizeAndInitGameplay(), this.offlineReport = this.applyOfflineEarnings();
    }
    _touch() {
      this._rev++;
    }
    _sanitizeAndInitGameplay() {
      Array.isArray(this.state.board) || (this.state.board = []), (!Array.isArray(this.state.presets) || this.state.presets.length !== 3) && (this.state.presets = [[], [], []]), Array.isArray(this.state.expeditions) || (this.state.expeditions = []), (!this.state.tickets || typeof this.state.tickets != "object") && (this.state.tickets = {}), Number.isFinite(this.state.expeditionSeq) || (this.state.expeditionSeq = 1), Number.isFinite(this.state.breedTimer) || (this.state.breedTimer = 0), Array.isArray(this.state.squad) || (this.state.squad = []), Array.isArray(this.state.clearedBosses) || (this.state.clearedBosses = []), Array.isArray(this.state.relics) || (this.state.relics = []);
      let baseMut = createEmptyMutagens(), rawMut = this.state.mutagens && typeof this.state.mutagens == "object" ? this.state.mutagens : {};
      for (let k of Object.keys(baseMut)) {
        let v = rawMut[k];
        baseMut[k] = Number.isInteger(v) && v >= 0 && v <= 99999 ? v : 0;
      }
      this.state.mutagens = baseMut, (!this.state.activeMutagen || !MUTAGEN_DEFS[this.state.activeMutagen] || this.state.mutagens[this.state.activeMutagen] <= 0) && (this.state.activeMutagen = null), this.state.clearedBosses = [...new Set(this.state.clearedBosses.filter((id) => !!BOSS_BY_ID[id]))], this.state.relics = [...new Set(this.state.relics.filter((id) => !!RELIC_DEFS[id]))], (!Number.isInteger(this.state.bestTowerFloor) || this.state.bestTowerFloor < 0) && (this.state.bestTowerFloor = 0), (!Number.isInteger(this.state.bestAbyssFloor) || this.state.bestAbyssFloor < 0) && (this.state.bestAbyssFloor = 0), (!this.state.dailyPackBuys || typeof this.state.dailyPackBuys != "object") && (this.state.dailyPackBuys = createEmptyDailyPackBuys()), (!this.state.dailyPackBuys.counts || typeof this.state.dailyPackBuys.counts != "object") && (this.state.dailyPackBuys.counts = {}), (!this.state.dailyAbyssClaimed || typeof this.state.dailyAbyssClaimed != "object") && (this.state.dailyAbyssClaimed = createEmptyDailyAbyssClaimed()), Array.isArray(this.state.dailyAbyssClaimed.floors) || (this.state.dailyAbyssClaimed.floors = []);
      let cleanStars = {};
      if (this.state.cardStars && typeof this.state.cardStars == "object")
        for (let [cid, st] of Object.entries(this.state.cardStars)) {
          let iv = Math.floor(Number(st) || 1);
          this.cardById[cid] && iv >= 2 && iv <= MAX_CARD_STAR && (cleanStars[cid] = iv);
        }
      this.state.cardStars = cleanStars, Array.isArray(this.state.incubations) || (this.state.incubations = []), this.state.incubations = this.state.incubations.filter((j) => j && j.uid && this.cardById[j.cardId] && Number.isFinite(j.durationSec) && j.durationSec > 0).slice(0, MAX_INCUBATION_SLOTS + 2), (!this.state.research || typeof this.state.research != "object") && (this.state.research = createEmptyResearchState());
      let cleanLevels = {};
      if (this.state.research.levels && typeof this.state.research.levels == "object")
        for (let def of RESEARCH_DEFS) {
          let lv = Math.floor(Number(this.state.research.levels[def.id]) || 0);
          lv > 0 && (cleanLevels[def.id] = Math.min(def.maxLevel, lv));
        }
      this.state.research.levels = cleanLevels, this.state.research.active = Array.isArray(this.state.research.active) ? this.state.research.active.filter((j) => j && RESEARCH_BY_ID[j.id] && Number.isFinite(j.durationSec) && j.durationSec > 0).slice(0, 2) : [], (!this.state.prestige || typeof this.state.prestige != "object") && (this.state.prestige = createEmptyPrestigeState());
      let pr = this.state.prestige;
      pr.count = Number.isInteger(pr.count) && pr.count >= 0 ? Math.min(999, pr.count) : 0, pr.darkMatter = Number.isFinite(pr.darkMatter) && pr.darkMatter >= 0 ? Math.floor(pr.darkMatter) : 0, pr.totalDarkMatter = Number.isFinite(pr.totalDarkMatter) && pr.totalDarkMatter >= 0 ? Math.floor(pr.totalDarkMatter) : pr.darkMatter;
      let cleanTalents = {};
      if (pr.talents && typeof pr.talents == "object")
        for (let def of PRESTIGE_TALENTS) {
          let lv = Math.floor(Number(pr.talents[def.id]) || 0);
          lv > 0 && (cleanTalents[def.id] = Math.min(def.maxLevel, lv));
        }
      pr.talents = cleanTalents, pr.bestEverStage = Number.isInteger(pr.bestEverStage) ? Math.max(0, Math.min(10, pr.bestEverStage)) : 0, pr.bestEverAbyss = Number.isInteger(pr.bestEverAbyss) ? Math.max(0, Math.min(ABYSS_MAX_FLOOR, pr.bestEverAbyss)) : 0, pr.permanentCodex = encodeCodexBitmask(this.state.cards, this.data.cards, pr.permanentCodex), this.state.codexMasteryClaimed = Array.isArray(this.state.codexMasteryClaimed) ? [...new Set(this.state.codexMasteryClaimed.filter((n) => Number.isInteger(n) && n > 0))] : [], (!this.state.dailyBossClears || typeof this.state.dailyBossClears != "object") && (this.state.dailyBossClears = createEmptyDailyBossClears()), (!this.state.dailyBossClears.bosses || typeof this.state.dailyBossClears.bosses != "object") && (this.state.dailyBossClears.bosses = {}), (!Number.isInteger(this.state.dailyBossClears.mutagenDrops) || this.state.dailyBossClears.mutagenDrops < 0) && (this.state.dailyBossClears.mutagenDrops = 0), (!this.state.dailyTowerClaimed || typeof this.state.dailyTowerClaimed != "object") && (this.state.dailyTowerClaimed = createEmptyDailyTowerClaimed()), Array.isArray(this.state.dailyTowerClaimed.floors) || (this.state.dailyTowerClaimed.floors = []), (!this.state.dailyChallenge || typeof this.state.dailyChallenge != "object") && (this.state.dailyChallenge = createEmptyDailyChallengeState()), this.state.tutorial = normalizeTutorialState(this.state.tutorial, this.state.stats), Array.isArray(this.state.dailyChallenge.completedDates) || (this.state.dailyChallenge.completedDates = []), this.state.achievements = Array.isArray(this.state.achievements) ? [...new Set(this.state.achievements.filter((id) => !!ACHIEVEMENT_BY_ID[id]))] : [], this.state.claimedBadgeTiers = Array.isArray(this.state.claimedBadgeTiers) ? [...new Set(this.state.claimedBadgeTiers.filter((n) => Number.isInteger(n) && n > 0))] : [], (!this.state.equippedBadge || !this.state.achievements.includes(this.state.equippedBadge)) && (this.state.equippedBadge = null), (!this.state.referral || typeof this.state.referral != "object") && (this.state.referral = createEmptyReferralState());
      let ref = this.state.referral;
      if (ref.myCode = normalizeInviteCode(ref.myCode) || generateInviteCode(this.storageKey), ref.lastDailyShareDate = typeof ref.lastDailyShareDate == "string" ? ref.lastDailyShareDate : "", ref.claimedInviterCode = normalizeInviteCode(ref.claimedInviterCode) || "", ref.myAckCode = typeof ref.myAckCode == "string" ? ref.myAckCode : "", ref.verifiedFriends = Array.isArray(ref.verifiedFriends) ? ref.verifiedFriends.filter((f) => f && normalizeInviteCode(f.friendCode)).slice(0, MAX_VERIFIED_REFERRALS) : [], ref.claimedMilestones = Array.isArray(ref.claimedMilestones) ? [...new Set(ref.claimedMilestones.filter((n) => Number.isInteger(n) && n > 0))] : [], ref.totalShares = Number.isInteger(ref.totalShares) && ref.totalShares >= 0 ? ref.totalShares : 0, this._syncDailyRollover(), this.state.tower && typeof this.state.tower == "object") {
        let tw = this.state.tower, maxAllowed = tw.isAbyss ? ABYSS_MAX_FLOOR : TOWER_MAX_FLOOR;
        (!Number.isInteger(tw.floor) || tw.floor < 1 || tw.floor > maxAllowed || !Array.isArray(tw.squad) || !tw.squad.length) && (this.state.tower = null);
      } else
        this.state.tower = null;
      let sqSeen = /* @__PURE__ */ new Set();
      this.state.squad = this.state.squad.filter((id) => sqSeen.has(id) || !this.cardById[id] || this.getTotalCopies(id) <= 0 ? !1 : (sqSeen.add(id), !0)).slice(0, MAX_SQUAD_SIZE);
      let cap = this.getBoardCapacity(), seen = /* @__PURE__ */ new Set();
      this.state.board = this.state.board.filter((id) => seen.has(id) || !this.cardById[id] || this.getTotalCopies(id) <= 0 ? !1 : (seen.add(id), !0)).slice(0, cap), this.data.cards.some((c) => this.getTotalCopies(c.id) > 0) && this.state.board.length === 0 && (this.autoBuildBoard({ silent: !0 }), this.state.presets[this.state.activePreset || 0] = [...this.state.board]);
      let high = Math.max(1, this.getHighestUnlockedStage());
      for (let i = 0; i < this.state.expeditions.length; i++) {
        let exp = this.state.expeditions[i];
        if (exp && exp.status === "open" && !exp.tierStage) {
          let defaultKind = i === 0 ? "short" : i === 1 ? "medium" : "long";
          this.state.expeditions[i] = generateExpedition(high, this.data, this.state.expeditionSeq++, exp.kind || defaultKind);
        }
      }
      this._ensureExpeditions();
    }
    getExpeditionSlotsLimit() {
      return 3 + (this.getPrestigeBonuses().extraExpeditionSlots || 0);
    }
    _ensureExpeditions() {
      let high = Math.max(1, this.getHighestUnlockedStage()), limit = this.getExpeditionSlotsLimit();
      for (; this.state.expeditions.length < limit; ) {
        let idx = this.state.expeditions.length, force = idx === 0 ? "short" : idx === 1 ? "medium" : idx === 2 ? "long" : "medium";
        this.state.expeditions.push(generateExpedition(high, this.data, this.state.expeditionSeq++, force));
      }
    }
    load() {
      let base = createInitialState(this.data);
      try {
        let raw = localStorage.getItem(this.storageKey);
        if (!raw) return base;
        let parsed = JSON.parse(raw), { speed: _legacySpeed, unlockAllPacks: _legacyUnlock, ...safeParsed } = parsed;
        return {
          ...base,
          ...safeParsed,
          res: { ...base.res, ...parsed.res || {} },
          cards: parsed.cards || {},
          pity: parsed.pity || {},
          freePackAt: parsed.freePackAt || {},
          claimedMilestones: Array.isArray(parsed.claimedMilestones) ? parsed.claimedMilestones : [],
          board: Array.isArray(parsed.board) ? parsed.board : [],
          presets: Array.isArray(parsed.presets) && parsed.presets.length === 3 ? parsed.presets : [[], [], []],
          activePreset: Number.isInteger(parsed.activePreset) ? parsed.activePreset : 0,
          expeditions: Array.isArray(parsed.expeditions) ? parsed.expeditions : [],
          expeditionSeq: Number.isFinite(parsed.expeditionSeq) ? parsed.expeditionSeq : 1,
          lastExpRefreshAt: Number.isFinite(parsed.lastExpRefreshAt) ? parsed.lastExpRefreshAt : 0,
          expRefreshCount: Number.isInteger(parsed.expRefreshCount) && parsed.expRefreshCount >= 0 ? parsed.expRefreshCount : 0,
          tickets: parsed.tickets && typeof parsed.tickets == "object" ? parsed.tickets : {},
          breedTimer: Number.isFinite(parsed.breedTimer) ? parsed.breedTimer : 0,
          squad: Array.isArray(parsed.squad) ? parsed.squad : [],
          clearedBosses: Array.isArray(parsed.clearedBosses) ? parsed.clearedBosses : [],
          relics: Array.isArray(parsed.relics) ? parsed.relics : [],
          mutagens: { ...createEmptyMutagens(), ...parsed.mutagens && typeof parsed.mutagens == "object" ? parsed.mutagens : {} },
          activeMutagen: typeof parsed.activeMutagen == "string" ? parsed.activeMutagen : null,
          tower: parsed.tower && typeof parsed.tower == "object" ? parsed.tower : null,
          bestTowerFloor: Number.isInteger(parsed.bestTowerFloor) && parsed.bestTowerFloor >= 0 ? parsed.bestTowerFloor : 0,
          dailyBossClears: { ...createEmptyDailyBossClears(), ...parsed.dailyBossClears && typeof parsed.dailyBossClears == "object" ? parsed.dailyBossClears : {} },
          dailyTowerClaimed: { ...createEmptyDailyTowerClaimed(), ...parsed.dailyTowerClaimed && typeof parsed.dailyTowerClaimed == "object" ? parsed.dailyTowerClaimed : {} },
          dailyChallenge: { ...createEmptyDailyChallengeState(), ...parsed.dailyChallenge && typeof parsed.dailyChallenge == "object" ? parsed.dailyChallenge : {} },
          achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
          claimedBadgeTiers: Array.isArray(parsed.claimedBadgeTiers) ? parsed.claimedBadgeTiers : [],
          equippedBadge: typeof parsed.equippedBadge == "string" ? parsed.equippedBadge : null,
          referral: { ...createEmptyReferralState(), ...parsed.referral && typeof parsed.referral == "object" ? parsed.referral : {} },
          tutorial: normalizeTutorialState(parsed.tutorial, { ...base.stats, ...parsed.stats || {} }),
          stats: { ...base.stats, ...parsed.stats || {} }
        };
      } catch {
        return base;
      }
    }
    save() {
      this.state.lastTick = Date.now(), this._touch();
      try {
        localStorage.setItem(this.storageKey, JSON.stringify(this.state));
      } catch {
      }
    }
    reset() {
      this.state = createInitialState(this.data), this._breedEvents = [], this._sanitizeAndInitGameplay(), this.save();
    }
    exportSave() {
      return JSON.stringify(this.state, null, 2);
    }
    importSave(jsonStr) {
      let parsed = JSON.parse(jsonStr);
      if (!parsed || typeof parsed != "object" || !parsed.res || !parsed.cards)
        throw new Error("\u5B58\u6863\u683C\u5F0F\u65E0\u6548");
      let cleanRes = {};
      for (let [k, v] of Object.entries(parsed.res)) {
        if (typeof v != "number" || !Number.isFinite(v) || v < 0)
          throw new Error(`\u5B58\u6863\u8D44\u6E90\u6570\u503C\u975E\u6CD5\uFF08${k}\uFF09`);
        cleanRes[k] = Math.min(v, 1e15);
      }
      let cleanCards = {};
      for (let [id, entry] of Object.entries(parsed.cards)) {
        if (!entry || typeof entry != "object") continue;
        let safeInt = (n) => Number.isInteger(n) && n >= 0 && n <= 1e7 ? n : 0;
        cleanCards[id] = {
          normal: safeInt(entry.normal),
          shiny: safeInt(entry.shiny),
          mutant: safeInt(entry.mutant),
          primal: safeInt(entry.primal),
          discovered: !!entry.discovered
        };
      }
      let base = createInitialState(this.data), { speed: _legacySpeed, unlockAllPacks: _legacyUnlock, ...safeParsed } = parsed;
      this.state = {
        ...base,
        ...safeParsed,
        res: { ...base.res, ...cleanRes },
        cards: cleanCards,
        claimedMilestones: Array.isArray(parsed.claimedMilestones) ? parsed.claimedMilestones : [],
        board: Array.isArray(parsed.board) ? parsed.board : [],
        presets: Array.isArray(parsed.presets) && parsed.presets.length === 3 ? parsed.presets : [[], [], []],
        activePreset: Number.isInteger(parsed.activePreset) ? parsed.activePreset : 0,
        expeditions: Array.isArray(parsed.expeditions) ? parsed.expeditions : [],
        tickets: parsed.tickets && typeof parsed.tickets == "object" ? parsed.tickets : {},
        squad: Array.isArray(parsed.squad) ? parsed.squad : [],
        clearedBosses: Array.isArray(parsed.clearedBosses) ? parsed.clearedBosses : [],
        relics: Array.isArray(parsed.relics) ? parsed.relics : [],
        mutagens: { ...createEmptyMutagens(), ...parsed.mutagens && typeof parsed.mutagens == "object" ? parsed.mutagens : {} },
        activeMutagen: typeof parsed.activeMutagen == "string" ? parsed.activeMutagen : null,
        tower: parsed.tower && typeof parsed.tower == "object" ? parsed.tower : null,
        bestTowerFloor: Number.isInteger(parsed.bestTowerFloor) && parsed.bestTowerFloor >= 0 ? Math.min(TOWER_MAX_FLOOR, parsed.bestTowerFloor) : 0,
        dailyBossClears: { ...createEmptyDailyBossClears(), ...parsed.dailyBossClears && typeof parsed.dailyBossClears == "object" ? parsed.dailyBossClears : {} },
        dailyTowerClaimed: { ...createEmptyDailyTowerClaimed(), ...parsed.dailyTowerClaimed && typeof parsed.dailyTowerClaimed == "object" ? parsed.dailyTowerClaimed : {} },
        dailyChallenge: { ...createEmptyDailyChallengeState(), ...parsed.dailyChallenge && typeof parsed.dailyChallenge == "object" ? parsed.dailyChallenge : {} },
        achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
        claimedBadgeTiers: Array.isArray(parsed.claimedBadgeTiers) ? parsed.claimedBadgeTiers : [],
        equippedBadge: typeof parsed.equippedBadge == "string" ? parsed.equippedBadge : null,
        referral: { ...createEmptyReferralState(), ...parsed.referral && typeof parsed.referral == "object" ? parsed.referral : {} },
        tutorial: normalizeTutorialState(parsed.tutorial, { ...base.stats, ...parsed.stats || {} }),
        stats: { ...base.stats, ...parsed.stats || {} },
        lastTick: Date.now()
      }, this._sanitizeAndInitGameplay(), this.save();
    }
    // ---- 拥有状态与变体 ----
    getEntry(id) {
      return this.state.cards[id] || null;
    }
    getTotalCopies(id) {
      let e = this.state.cards[id];
      return e ? (e.normal || 0) + (e.shiny || 0) + (e.mutant || 0) + (e.primal || 0) : 0;
    }
    isDiscovered(id) {
      return !!this.state.cards[id]?.discovered;
    }
    getBestOwnedVariant(id) {
      let e = this.state.cards[id];
      if (!e) return null;
      for (let i = VARIANT_ORDER.length - 1; i >= 0; i--) {
        let vid = VARIANT_ORDER[i];
        if ((e[vid] || 0) > 0) return vid;
      }
      return null;
    }
    addCard(id, variant = "normal", count = 1) {
      let e = this.state.cards[id], isNew = !e || !e.discovered;
      e || (e = { normal: 0, shiny: 0, mutant: 0, primal: 0, discovered: !0 }, this.state.cards[id] = e), e[variant] = (e[variant] || 0) + count, e.discovered = !0;
      let c = this.cardById[id];
      return c && this.state.prestige && (c.stage > (this.state.prestige.bestEverStage || 0) && (this.state.prestige.bestEverStage = c.stage), this.state.prestige.permanentCodex = encodeCodexBitmask(this.state.cards, this.data.cards, this.state.prestige.permanentCodex)), this._touch(), isNew;
    }
    // ---- v12 长周期：基因科技、宇宙轮回、升星光环与永久 488 图鉴大师缓存 ----
    getResearchBonuses() {
      if (this._cache.researchBonuses?.rev === this._rev)
        return this._cache.researchBonuses.val;
      let val = computeResearchBonuses(this.state.research?.levels || {});
      return this._cache.researchBonuses = { rev: this._rev, val }, val;
    }
    getPrestigeBonuses() {
      if (this._cache.prestigeBonuses?.rev === this._rev)
        return this._cache.prestigeBonuses.val;
      let pr = this.state.prestige || {}, val = computePrestigeBonuses(pr.talents || {}, pr.darkMatter || 0);
      return this._cache.prestigeBonuses = { rev: this._rev, val }, val;
    }
    getCardStar(cardId) {
      let raw = this.state.cardStars?.[cardId];
      return Number.isInteger(raw) && raw >= 2 && raw <= MAX_CARD_STAR ? raw : 1;
    }
    getStarGlobalBonuses() {
      if (this._cache.starGlobal?.rev === this._rev)
        return this._cache.starGlobal.val;
      let byAff = Object.fromEntries(this.data.affinities.map((a) => [a.id, 0])), totalStarsAdded = 0, fiveStarCount = 0;
      for (let [cid, raw] of Object.entries(this.state.cardStars || {})) {
        let st = Math.max(1, Math.min(MAX_CARD_STAR, Math.floor(Number(raw) || 1)));
        if (!(st <= 1) && (totalStarsAdded += st - 1, st >= MAX_CARD_STAR)) {
          fiveStarCount++;
          let card = this.cardById[cid];
          if (card)
            for (let a of card.aff || [])
              byAff[a] !== void 0 && (byAff[a] = Math.min(MAX_STAR_AFF_AURA, byAff[a] + 0.01));
        }
      }
      let val = { byAff, totalStarsAdded, fiveStarCount };
      return this._cache.starGlobal = { rev: this._rev, val }, val;
    }
    getPermanentCodexSummary() {
      if (this._cache.permCodex?.rev === this._rev)
        return this._cache.permCodex.val;
      let hex = this.state.prestige?.permanentCodex || "", decoded = decodeCodexBitmask(hex, this.data.cards), unlockedTiers = CODEX_MASTERY_TIERS.filter((t) => decoded.total >= t.count).length, perTierBonus = 0.03 + (this.getResearchBonuses().masteryTierExtra || 0), globalBonus = unlockedTiers * perTierBonus, val = { ...decoded, unlockedTiers, perTierBonus, globalBonus };
      return this._cache.permCodex = { rev: this._rev, val }, val;
    }
    getGlobalOutputMultiplier() {
      let rb = this.getResearchBonuses(), pb = this.getPrestigeBonuses(), pc = this.getPermanentCodexSummary();
      return (1 + rb.boardRateBonus) * (1 + pb.boardRateBonus) * (1 + pb.unspentDmBonus) * (1 + pc.globalBonus);
    }
    // ---- 同谱系收集加成 ----
    getAffinityCounts() {
      if (this._cache.affCounts?.rev === this._rev)
        return this._cache.affCounts.val;
      let counts = Object.fromEntries(this.data.affinities.map((a) => [a.id, 0]));
      for (let c of this.data.cards)
        if (this.isDiscovered(c.id))
          for (let a of c.aff) counts[a] = (counts[a] || 0) + 1;
      return this._cache.affCounts = { rev: this._rev, val: counts }, counts;
    }
    getCardAffinityMultiplier(card, affCounts = null) {
      let counts = affCounts || this.getAffinityCounts(), bonusPer = (this.data.rules.affinity_bonus_per_species || 0.03) + (this.getResearchBonuses().codexSpeciesBonus || 0), starAura = this.getStarGlobalBonuses().byAff, totalSpecies = 0, auraBonus = 0;
      for (let a of card.aff)
        totalSpecies += counts[a] || 0, auraBonus += starAura[a] || 0;
      let starProd = getStarProdMult(this.getCardStar(card.id), this.getResearchBonuses().starProdBonus || 0);
      return (1 + totalSpecies * bonusPer) * (1 + auraBonus) * starProd;
    }
    // ---- 永久基因遗物加成 ----
    getRelicBonuses() {
      if (this._cache.relicBonuses?.rev === this._rev)
        return this._cache.relicBonuses.val;
      let val = computeRelicBonuses(this.state.relics);
      return this._cache.relicBonuses = { rev: this._rev, val }, val;
    }
    // ---- 生态盘与派遣可用份数管理 ----
    getBoardCapacity() {
      return Math.min(
        18,
        6 + Math.max(0, this.getHighestUnlockedStage() - 1) + this.getRelicBonuses().extraBoardSlots + (this.getResearchBonuses().extraBoardSlots || 0) + (this.getPrestigeBonuses().extraBoardSlots || 0)
      );
    }
    isOnBoard(id) {
      return this.state.board.includes(id);
    }
    _getBusyMap() {
      if (this._cache.busyMap?.rev === this._rev)
        return this._cache.busyMap.val;
      let map = {};
      for (let exp of this.state.expeditions || [])
        if (exp.status === "running" || exp.status === "completed")
          for (let aid of exp.assigned || [])
            map[aid] = (map[aid] || 0) + 1;
      return this._cache.busyMap = { rev: this._rev, val: map }, map;
    }
    getBusyCount(id) {
      return this._getBusyMap()[id] || 0;
    }
    getAvailableCopiesForAction(id) {
      return Math.max(0, this.getTotalCopies(id) - this.getBusyCount(id));
    }
    getAvailableForExpedition(id) {
      let protectBoard = this.isOnBoard(id) ? 1 : 0;
      return Math.max(0, this.getTotalCopies(id) - this.getBusyCount(id) - protectBoard);
    }
    getBoardEvaluation() {
      if (this._cache.boardEval?.rev === this._rev)
        return this._cache.boardEval.val;
      let affCounts = this.getAffinityCounts(), val = evaluateBoard(this.state.board, {
        cardById: this.cardById,
        getBestOwnedVariant: (id) => this.getBestOwnedVariant(id),
        variantById: this.variantById,
        getCardAffinityMultiplier: (card) => this.getCardAffinityMultiplier(card, affCounts),
        highestUnlockedStage: Math.max(1, this.getHighestUnlockedStage())
      });
      return this._cache.boardEval = { rev: this._rev, val }, val;
    }
    _syncBoardPreset() {
      this.state.presets[this.state.activePreset || 0] = [...this.state.board];
    }
    getCardRate(id, affCounts = null, boardEval = null) {
      let best = this.getBestOwnedVariant(id);
      if (!best || this.getAvailableCopiesForAction(id) <= 0) return 0;
      let ev = boardEval || this.getBoardEvaluation();
      if (ev.rateById[id] !== void 0)
        return ev.rateById[id] * (1 + this.getRelicBonuses().boardRateBonus) * this.getGlobalOutputMultiplier();
      let card = this.cardById[id], vMult = this.variantById[best]?.mult || 1, affMult = this.getCardAffinityMultiplier(card, affCounts), high = this.getHighestUnlockedStage(), benchExtra = this.getResearchBonuses().benchExtra || 0, benchFactor = (high >= 4 && card.stage <= high - 2 ? 0.35 : 0.15) + benchExtra;
      return card.rate * vMult * affMult * benchFactor * this.getGlobalOutputMultiplier();
    }
    getProductionRates() {
      if (this._cache.prodRates?.rev === this._rev)
        return this._cache.prodRates.val;
      let rates = Object.fromEntries(this.resList.map((r) => [r.id, 0])), affCounts = this.getAffinityCounts(), ev = this.getBoardEvaluation();
      for (let c of this.data.cards) {
        let r = this.getCardRate(c.id, affCounts, ev);
        r > 0 && (rates[c.res] += r);
      }
      if (ev.astralOverflowRatio > 0) {
        let high = this.getHighestUnlockedStage();
        if (high >= 2) {
          let highTier = this.tierByStage[high], highRes = highTier?.res;
          if (highRes && rates[highRes] !== void 0) {
            let overflowRaw = ev.totalBoardRate * (1 + this.getRelicBonuses().boardRateBonus) * this.getGlobalOutputMultiplier() * ev.astralOverflowRatio, overflowCap = (highTier.base || 1) * 4 * this.getGlobalOutputMultiplier();
            rates[highRes] += Math.min(overflowCap, overflowRaw);
          }
        }
      }
      return this._cache.prodRates = { rev: this._rev, val: rates }, rates;
    }
    getBoardRateSummary() {
      let ev = this.getBoardEvaluation(), relicBoardMult = (1 + this.getRelicBonuses().boardRateBonus) * this.getGlobalOutputMultiplier(), affCounts = this.getAffinityCounts(), benchTotal = 0;
      for (let c of this.data.cards)
        ev.rateById[c.id] === void 0 && this.getAvailableCopiesForAction(c.id) > 0 && (benchTotal += this.getCardRate(c.id, affCounts, ev));
      return {
        boardTotal: ev.totalBoardRate * relicBoardMult,
        benchTotal,
        activeSynergies: ev.activeSynergies,
        capacity: this.getBoardCapacity(),
        count: ev.slots.length,
        relicBoardMult,
        eval: ev
      };
    }
    equipCard(cardId, slotIdx = null) {
      if (!this.cardById[cardId] || this.getTotalCopies(cardId) <= 0)
        throw new Error("\u5C1A\u672A\u6301\u6709\u8BE5\u7269\u79CD\u5361\u724C");
      if (this.isOnBoard(cardId)) return;
      let cap = this.getBoardCapacity();
      if (slotIdx !== null && slotIdx >= 0 && slotIdx < this.state.board.length)
        this.state.board[slotIdx] = cardId;
      else {
        if (this.state.board.length >= cap)
          throw new Error(`\u751F\u6001\u76D8\u5DF2\u6EE1\uFF08${cap}/${cap}\uFF09\uFF0C\u8BF7\u5148\u4E0B\u9635\u4E00\u5F20\u5361\u724C\u6216\u63D0\u5347\u6F14\u5316\u9636\u6BB5\u6269\u5BB9`);
        this.state.board.push(cardId);
      }
      this.state.presets[this.state.activePreset || 0] = [...this.state.board], this.save();
    }
    unequipCard(cardId) {
      let idx = this.state.board.indexOf(cardId);
      idx !== -1 && (this.state.board.splice(idx, 1), this.state.presets[this.state.activePreset || 0] = [...this.state.board], this.save());
    }
    moveBoardSlot(fromIdx, toIdx) {
      let b = this.state.board;
      if (fromIdx < 0 || fromIdx >= b.length || toIdx < 0 || toIdx >= b.length || fromIdx === toIdx) return;
      let tmp = b[fromIdx];
      b[fromIdx] = b[toIdx], b[toIdx] = tmp, this.state.presets[this.state.activePreset || 0] = [...b], this.save();
    }
    clearBoard() {
      this.state.board = [], this.state.presets[this.state.activePreset || 0] = [], this.save();
    }
    autoBuildBoard({ silent = !1 } = {}) {
      let cap = this.getBoardCapacity(), affCounts = this.getAffinityCounts(), owned = this.data.cards.filter((c) => this.getTotalCopies(c.id) > 0).map((c) => {
        let best = this.getBestOwnedVariant(c.id), score = c.rate * (this.variantById[best]?.mult || 1) * this.getCardAffinityMultiplier(c, affCounts);
        return { card: c, score };
      }).sort((a, b) => b.score - a.score), picked = [], affCnt = {}, pool = [...owned];
      for (; picked.length < cap && pool.length > 0; ) {
        let bestIdx = 0, bestVal = -1;
        for (let i = 0; i < Math.min(pool.length, 24); i++) {
          let it = pool[i], bonus = 1;
          for (let a of it.card.aff)
            affCnt[a] === 1 ? bonus += 0.22 : affCnt[a] === 3 && (bonus += 0.18);
          it.card.trait === "prolific" && (bonus += 0.12), it.card.trait === "vigorous" && (bonus += 0.08);
          let val = it.score * bonus;
          val > bestVal && (bestVal = val, bestIdx = i);
        }
        let chosen = pool.splice(bestIdx, 1)[0];
        picked.push(chosen.card.id);
        for (let a of chosen.card.aff) affCnt[a] = (affCnt[a] || 0) + 1;
      }
      return this.state.board = picked, this.state.presets[this.state.activePreset || 0] = [...picked], silent || this.save(), [...picked];
    }
    switchPreset(idx) {
      if (idx < 0 || idx > 2) return;
      this.state.presets[this.state.activePreset || 0] = [...this.state.board], this.state.activePreset = idx;
      let cap = this.getBoardCapacity(), target = Array.isArray(this.state.presets[idx]) ? this.state.presets[idx] : [], seen = /* @__PURE__ */ new Set();
      this.state.board = target.filter((id) => seen.has(id) || !this.cardById[id] || this.getTotalCopies(id) <= 0 ? !1 : (seen.add(id), !0)).slice(0, cap), this.save();
    }
    // ---- 派遣委托 API ----
    getExpeditions() {
      return this._ensureExpeditions(), this.state.expeditions;
    }
    getCompletedExpeditionCount() {
      return (this.state.expeditions || []).filter((e) => e.status === "completed").length;
    }
    getExpeditionRelicSpeedMult() {
      return 1 + this.getRelicBonuses().expeditionSpeedBonus + (this.getResearchBonuses().expeditionSpeedBonus || 0) + (this.getPrestigeBonuses().expeditionSpeedBonus || 0);
    }
    startExpedition(uid, cardIds) {
      let exp = this.state.expeditions.find((e) => e.uid === uid);
      if (!exp || exp.status !== "open") throw new Error("\u8BE5\u59D4\u6258\u5F53\u524D\u4E0D\u53EF\u51FA\u53D1");
      let ev = evaluateExpeditionTeam(exp, cardIds, this);
      if (!ev.ok) throw new Error(ev.reason);
      let relicSpd = this.getExpeditionRelicSpeedMult(), finalSpeedMult = ev.speedMult * relicSpd;
      return exp.status = "running", exp.assigned = [...cardIds], exp.elapsedSec = 0, exp.speedMult = finalSpeedMult, exp.greatChance = ev.greatChance, this.save(), { exp, eval: { ...ev, speedMult: finalSpeedMult, effectiveSec: Math.max(30, Math.ceil(exp.durationSec / finalSpeedMult)) } };
    }
    autoPickExpeditionTeam(uid) {
      let exp = this.state.expeditions.find((e) => e.uid === uid);
      if (!exp || exp.status !== "open") return [];
      let availMap = {}, candidates = [];
      for (let c of this.data.cards) {
        if (c.stage < exp.minStage) continue;
        let avail = this.getAvailableForExpedition(c.id);
        if (avail <= 0) continue;
        availMap[c.id] = avail;
        let score = 0;
        exp.reqAff && c.aff.includes(exp.reqAff) && (score += 30), exp.reqTrait && c.trait === exp.reqTrait && (score += 28), c.trait === "sluggish" ? score += 24 : c.trait === "balanced" && (score += 16), this.getBestOwnedVariant(c.id) === "shiny" && (score += 4), score -= c.stage * 0.5;
        for (let k = 0; k < Math.min(avail, exp.slotsNeed); k++)
          candidates.push({ id: c.id, score: score - k * 1 });
      }
      return candidates.sort((a, b) => b.score - a.score), candidates.slice(0, exp.slotsNeed).map((x) => x.id);
    }
    _pickMissingParentCardForReward({ maxStage = 5 } = {}) {
      let hardCap = Math.min(5, Math.max(1, Number(maxStage) || 5)), high = Math.min(hardCap, Math.max(1, this.getHighestUnlockedStage())), targets = this.data.cards.filter((c) => c.recipe && c.stage <= high + 1 && c.stage >= 2), missing = [];
      for (let tc of targets)
        for (let p of tc.recipe.parents) {
          let pCard = this.cardById[p.id];
          if (!pCard || pCard.stage > hardCap) continue;
          let have = this.getTotalCopies(p.id);
          have < p.copies && missing.push({ id: p.id, gap: p.copies - have, stage: pCard.stage });
        }
      if (missing.length)
        return missing.sort((a, b) => a.stage - b.stage || b.gap - a.gap), this.cardById[missing[0].id];
      let pool = this.data.cards.filter((c) => c.stage <= high);
      return pool[Math.floor(Math.random() * pool.length)];
    }
    claimExpedition(uid) {
      let idx = this.state.expeditions.findIndex((e) => e.uid === uid);
      if (idx === -1) throw new Error("\u672A\u77E5\u59D4\u6258");
      let exp = this.state.expeditions[idx];
      if (exp.status !== "completed") throw new Error("\u59D4\u6258\u5C1A\u672A\u5B8C\u6210");
      let isGreat = Math.random() < (exp.greatChance || 0.15), resGain = Math.round(exp.rewardResAmt * (isGreat ? 1.35 : 1));
      this.state.res[exp.rewardRes] = (this.state.res[exp.rewardRes] || 0) + resGain;
      let bonusCards = [], ticketGained = null;
      if (exp.rewardType === "card") {
        let c = this._pickMissingParentCardForReward(), variant = isGreat && Math.random() < 0.35 ? "shiny" : "normal", isNew = this.addCard(c.id, variant, 1);
        if (bonusCards.push({ card: c, variant, isNew }), isGreat) {
          let c2 = this._pickMissingParentCardForReward(), n2 = this.addCard(c2.id, "normal", 1);
          bonusCards.push({ card: c2, variant: "normal", isNew: n2 });
        }
      } else if (exp.rewardType === "ticket" && exp.rewardPackId) {
        if (this.state.tickets[exp.rewardPackId] = (this.state.tickets[exp.rewardPackId] || 0) + 1, ticketGained = { packId: exp.rewardPackId, zh: this.packById[exp.rewardPackId]?.zh || exp.rewardPackId, count: 1 }, isGreat) {
          let c = this._pickMissingParentCardForReward(), v = Math.random() < 0.3 ? "shiny" : "normal";
          bonusCards.push({ card: c, variant: v, isNew: this.addCard(c.id, v, 1) });
        }
      } else if (isGreat) {
        let c = this._pickMissingParentCardForReward();
        bonusCards.push({ card: c, variant: "normal", isNew: this.addCard(c.id, "normal", 1) });
      }
      for (let bc of bonusCards)
        this.state.board.length < this.getBoardCapacity() && !this.isOnBoard(bc.card.id) && this.state.board.push(bc.card.id);
      this._syncBoardPreset(), this.state.stats.expeditionsDone = (this.state.stats.expeditionsDone || 0) + 1;
      let high = Math.max(1, this.getHighestUnlockedStage());
      return this.state.expeditions[idx] = generateExpedition(high, this.data, this.state.expeditionSeq++, exp.kind), this.save(), {
        title: exp.title,
        isGreat,
        res: exp.rewardRes,
        resZh: this.resById[exp.rewardRes]?.zh || exp.rewardRes,
        resGain,
        bonusCards,
        ticketGained
      };
    }
    recallExpedition(uid) {
      let exp = this.state.expeditions.find((e) => e.uid === uid);
      if (!exp || exp.status !== "running") throw new Error("\u8BE5\u59D4\u6258\u5F53\u524D\u4E0D\u53EF\u53EC\u56DE");
      exp.status = "open", exp.assigned = [], exp.elapsedSec = 0, exp.speedMult = 1, exp.greatChance = 0.15, this.save();
    }
    getExpeditionRefreshCooldownMs() {
      return Math.max(0, (this.state.lastExpRefreshAt || 0) + 6e5 - Date.now());
    }
    getExpeditionRefreshCost() {
      if (this.getExpeditionRefreshCooldownMs() === 0) return 0;
      let n = Math.min(6, this.state.expRefreshCount || 0);
      return Math.round(60 * Math.pow(2, n));
    }
    refreshOpenExpeditions({ free = !1 } = {}) {
      let cd = this.getExpeditionRefreshCooldownMs();
      if (free) {
        if (cd > 0) throw new Error("\u514D\u8D39\u5237\u65B0\u51B7\u5374\u4E2D");
        this.state.lastExpRefreshAt = Date.now(), this.state.expRefreshCount = 0;
      } else if (cd > 0) {
        let costRna = this.getExpeditionRefreshCost();
        if ((this.state.res.rna || 0) < costRna) throw new Error(`\u5237\u65B0\u9700\u8981 ${costRna} RNA`);
        this.state.res.rna -= costRna, this.state.expRefreshCount = (this.state.expRefreshCount || 0) + 1;
      } else
        this.state.lastExpRefreshAt = Date.now(), this.state.expRefreshCount = 0;
      let high = Math.max(1, this.getHighestUnlockedStage());
      for (let i = 0; i < this.state.expeditions.length; i++)
        if (this.state.expeditions[i].status === "open") {
          let keepKind = this.state.expeditions[i].kind;
          this.state.expeditions[i] = generateExpedition(high, this.data, this.state.expeditionSeq++, keepKind);
        }
      this.save();
    }
    drainBreedEvents() {
      if (!this._breedEvents.length) return [];
      let out = [...this._breedEvents];
      return this._breedEvents = [], out;
    }
    getCollectionSummary() {
      if (this._cache.collectionSummary?.rev === this._rev)
        return this._cache.collectionSummary.val;
      let discovered = 0, totalCopies = 0, variantHits = { shiny: 0, mutant: 0, primal: 0 }, byStage = {};
      for (let t of this.data.tiers) byStage[t.stage] = { discovered: 0, total: 0 };
      for (let c of this.data.cards) {
        byStage[c.stage].total++;
        let e = this.state.cards[c.id];
        e?.discovered && (discovered++, byStage[c.stage].discovered++), e && (totalCopies += this.getTotalCopies(c.id), variantHits.shiny += e.shiny || 0, variantHits.mutant += e.mutant || 0, variantHits.primal += e.primal || 0);
      }
      let val = { discovered, total: this.data.cards.length, totalCopies, variantHits, byStage };
      return this._cache.collectionSummary = { rev: this._rev, val }, val;
    }
    // ---- 挂机、派遣计时、生机繁衍与离线收益 ----
    tick(dtSeconds) {
      if (dtSeconds <= 0) return;
      let eff = dtSeconds, rates = this.getProductionRates();
      for (let [k, v] of Object.entries(rates))
        v > 0 && (this.state.res[k] = (this.state.res[k] || 0) + v * eff);
      for (let exp of this.state.expeditions || [])
        exp.status === "running" && (exp.elapsedSec = (exp.elapsedSec || 0) + eff * (exp.speedMult || 1), exp.elapsedSec >= exp.durationSec && (exp.elapsedSec = exp.durationSec, exp.status = "completed", this._touch()));
      let incSpeed = this.getIncubationSpeedMult();
      for (let job of this.state.incubations || [])
        job.status === "running" && (job.elapsedSec = (job.elapsedSec || 0) + eff * incSpeed, job.elapsedSec >= job.durationSec && (job.elapsedSec = job.durationSec, job.status = "completed", this._touch()));
      let activeRes = this.state.research?.active || [];
      if (activeRes.length > 0) {
        let stillRunning = [], completedAny = !1;
        for (let rj of activeRes)
          if (rj.elapsedSec = (rj.elapsedSec || 0) + eff, rj.elapsedSec >= rj.durationSec) {
            let def = RESEARCH_BY_ID[rj.id];
            if (def) {
              let nextLv = Math.min(def.maxLevel, (this.state.research.levels[rj.id] || 0) + 1);
              this.state.research.levels[rj.id] = nextLv, this._researchEvents.push({ id: rj.id, name: def.name, icon: def.icon, level: nextLv });
            }
            completedAny = !0;
          } else
            stillRunning.push(rj);
        completedAny && (this.state.research.active = stillRunning, this._touch());
      }
      let ev = this.getBoardEvaluation();
      if (ev.verdantBreedInterval > 0 && ev.slots.length > 0) {
        this.state.breedTimer = (this.state.breedTimer || 0) + eff;
        let due = Math.floor(this.state.breedTimer / ev.verdantBreedInterval);
        if (due > 0) {
          this.state.breedTimer -= due * ev.verdantBreedInterval;
          let cap = Math.min(due, 3), maxBreedStage = Math.max(1, this.getHighestUnlockedStage() - 2), pool = ev.slots.filter((s) => s.card.stage <= maxBreedStage);
          if (!pool.length) {
            let minStage = Math.min(...ev.slots.map((s) => s.card.stage));
            pool = ev.slots.filter((s) => s.card.stage === minStage);
          }
          for (let b = 0; b < cap; b++) {
            let chosen = pool[Math.floor(Math.random() * pool.length)], variant = Math.random() < ev.verdantBreedShinyChance ? "shiny" : "normal";
            this.addCard(chosen.id, variant, 1), this.state.stats.bredCards = (this.state.stats.bredCards || 0) + 1, this._breedEvents.push({ card: chosen.card, variant });
          }
          this._breedEvents.length > 20 && (this._breedEvents = this._breedEvents.slice(-20));
        }
      }
      this.state.lastTick = Date.now();
    }
    applyOfflineEarnings() {
      let now = Date.now(), rawSec = Math.max(0, (now - (this.state.lastTick || now)) / 1e3);
      if (rawSec < 15) return null;
      let ev = this.getBoardEvaluation(), capHours = (this.data.rules.offline_cap_hours || 12) + (ev.offlineExtraHours || 0) + (this.getPrestigeBonuses().offlineExtraHours || 0), capSec = capHours * 3600, sec = Math.min(rawSec, capSec), completedOffline = 0;
      for (let exp of this.state.expeditions || [])
        exp.status === "running" && (exp.elapsedSec = (exp.elapsedSec || 0) + sec * (exp.speedMult || 1), exp.elapsedSec >= exp.durationSec && (exp.elapsedSec = exp.durationSec, exp.status = "completed", completedOffline++));
      let completedIncubations = 0, incSpeed = this.getIncubationSpeedMult();
      for (let job of this.state.incubations || [])
        job.status === "running" && (job.elapsedSec = (job.elapsedSec || 0) + sec * incSpeed, job.elapsedSec >= job.durationSec && (job.elapsedSec = job.durationSec, job.status = "completed", completedIncubations++));
      let completedResearches = 0, activeRes = this.state.research?.active || [];
      if (activeRes.length > 0) {
        let stillRunning = [];
        for (let rj of activeRes)
          if (rj.elapsedSec = (rj.elapsedSec || 0) + sec, rj.elapsedSec >= rj.durationSec) {
            let def = RESEARCH_BY_ID[rj.id];
            if (def) {
              let nextLv = Math.min(def.maxLevel, (this.state.research.levels[rj.id] || 0) + 1);
              this.state.research.levels[rj.id] = nextLv, this._researchEvents.push({ id: rj.id, name: def.name, icon: def.icon, level: nextLv });
            }
            completedResearches++;
          } else
            stillRunning.push(rj);
        this.state.research.active = stillRunning, completedResearches > 0 && this._touch();
      }
      let rates = this.getProductionRates(), gained = {}, any = !1;
      for (let [k, v] of Object.entries(rates))
        if (v > 0) {
          let amt = v * sec;
          this.state.res[k] = (this.state.res[k] || 0) + amt, gained[k] = amt, any = !0;
        }
      return this.state.lastTick = now, !any && completedOffline === 0 && completedIncubations === 0 && completedResearches === 0 ? null : (this.save(), { seconds: sec, capped: rawSec > capSec, capHours, completedOffline, completedIncubations, completedResearches, gained });
    }
    getHighestUnlockedStage() {
      if (this._cache.highestStage?.rev === this._rev)
        return this._cache.highestStage.val;
      let maxStage = 0;
      for (let c of this.data.cards)
        this.isDiscovered(c.id) && c.stage > maxStage && (maxStage = c.stage);
      return this._cache.highestStage = { rev: this._rev, val: maxStage }, maxStage;
    }
    // ---- 全服四大排行榜指标计算（O(1) _rev 缓存，纳入轮回/升星/科技/488永久图鉴/无尽深渊） ----
    getGlobalRankProfile() {
      if (this._cache.rankProfile?.rev === this._rev)
        return this._cache.rankProfile.val;
      let summary = this.getCollectionSummary(), permCodex = this.getPermanentCodexSummary(), researchB = this.getResearchBonuses(), starB = this.getStarGlobalBonuses(), prestigeCount = Math.max(0, Math.min(999, this.state.prestige?.count || 0)), discovered = Math.max(0, Math.min(122, summary.discovered || 0)), copies = Math.max(0, Math.min(1e7, summary.totalCopies || 0)), stage = Math.max(0, Math.min(10, Math.max(this.getHighestUnlockedStage() || 0, this.state.prestige?.bestEverStage || 0))), relics = Math.max(0, Math.min(8, (this.state.relics || []).length)), bosses = Math.max(0, Math.min(8, (this.state.clearedBosses || []).length)), towerFloor = Math.max(0, Math.min(999, Math.max(this.state.bestTowerFloor || 0, this.state.bestAbyssFloor || 0, this.state.prestige?.bestEverAbyss || 0))), bestAbyss = Math.max(0, Math.min(ABYSS_MAX_FLOOR, Math.max(this.state.bestAbyssFloor || 0, this.state.prestige?.bestEverAbyss || 0))), badges = Math.max(0, Math.min(12, (this.state.achievements || []).length)), evolutions = Math.max(0, this.state.stats?.evolutions || 0), shinyUnique = 0, mutantUnique = 0, primalUnique = 0, powers = [], leadCard = null, leadPower = -1;
      for (let c of this.data.cards) {
        let e = this.state.cards[c.id];
        if (e && ((e.shiny || 0) > 0 && shinyUnique++, (e.mutant || 0) > 0 && mutantUnique++, (e.primal || 0) > 0 && primalUnique++), this.getTotalCopies(c.id) > 0) {
          let st = computeCardCombatStats(c, this);
          powers.push(st.power), st.power > leadPower && (leadPower = st.power, leadCard = c);
        }
      }
      powers.sort((a, b) => b - a);
      let top5Power = powers.slice(0, MAX_SQUAD_SIZE).reduce((s, p) => s + p, 0), power = Math.max(0, Math.min(5e8, Math.round(top5Power))), shiny = Math.min(122, Math.max(shinyUnique, permCodex.shiny || 0)), mutant = Math.min(122, Math.max(mutantUnique, permCodex.mutant || 0)), primal = Math.min(122, Math.max(primalUnique, permCodex.primal || 0)), codexScore = Math.min(
        5e6,
        permCodex.total * 120 + discovered * 100 + shiny * 30 + mutant * 90 + primal * 300
      ), evoScore = Math.min(
        1e8,
        discovered * 100 + permCodex.total * 45 + stage * 500 + relics * 800 + bosses * 400 + towerFloor * 300 + bestAbyss * 500 + prestigeCount * 6e3 + researchB.totalLevel * 120 + starB.totalStarsAdded * 90 + badges * 250 + shiny * 40 + mutant * 180 + primal * 800 + Math.min(15e3, evolutions * 15) + Math.floor(Math.log10(Math.max(1, power)) * 600)
      ), towerScore = towerFloor > 0 ? Math.min(1e7, towerFloor * 1e3 + stage * 50 + Math.min(49, bosses * 6) + prestigeCount * 200) : 0, lead = leadCard ? String(leadCard.zh || leadCard.name || "").slice(0, 24) : "", leadEn = leadCard ? String(leadCard.name || leadCard.zh || "").slice(0, 24) : "", val = {
        power,
        codexScore,
        evoScore,
        towerScore,
        discovered,
        permCodexTotal: permCodex.total,
        copies,
        shiny,
        mutant,
        primal,
        stage,
        relics,
        bosses,
        towerFloor,
        bestAbyss,
        prestigeCount,
        researchLevel: researchB.totalLevel,
        totalStarsAdded: starB.totalStarsAdded,
        badges,
        lead,
        leadEn
      };
      return this._cache.rankProfile = { rev: this._rev, val }, val;
    }
    getMilestonesStatus() {
      let claimedSet = new Set(this.state.claimedMilestones || []);
      return MILESTONES.map((m) => {
        let done = !!m.check(this), claimed = claimedSet.has(m.id);
        return {
          id: m.id,
          title: m.title,
          desc: m.desc,
          reward: m.reward,
          done,
          claimed,
          claimable: done && !claimed,
          progressText: m.progress(this)
        };
      });
    }
    getClaimableMilestoneCount() {
      return this.getMilestonesStatus().filter((m) => m.claimable).length;
    }
    claimMilestone(id) {
      let m = MILESTONES.find((x) => x.id === id);
      if (!m) throw new Error("\u672A\u77E5\u91CC\u7A0B\u7891");
      if (Array.isArray(this.state.claimedMilestones) || (this.state.claimedMilestones = []), this.state.claimedMilestones.includes(id)) throw new Error("\u8BE5\u91CC\u7A0B\u7891\u5956\u52B1\u5DF2\u9886\u53D6");
      if (!m.check(this)) throw new Error("\u8BE5\u91CC\u7A0B\u7891\u5C1A\u672A\u8FBE\u6210");
      for (let [k, v] of Object.entries(m.reward))
        this.state.res[k] = (this.state.res[k] || 0) + v;
      return this.state.claimedMilestones.push(id), this.save(), { id: m.id, title: m.title, reward: { ...m.reward } };
    }
    // ---- 新手引导任务状态与奖励 ----
    markTutorialWelcomeSeen() {
      this.state.tutorial || (this.state.tutorial = createEmptyTutorialState()), this.state.tutorial.welcomeSeen || (this.state.tutorial.welcomeSeen = !0, this.save());
    }
    markRoadmapVisited() {
      this.state.tutorial || (this.state.tutorial = createEmptyTutorialState()), this.state.tutorial.roadmapVisited || (this.state.tutorial.roadmapVisited = !0, this.save());
    }
    markEcoVisited() {
      this.state.tutorial || (this.state.tutorial = createEmptyTutorialState()), this.state.tutorial.ecoVisited || (this.state.tutorial.ecoVisited = !0, this.save());
    }
    setTutorialPref({ minimized, dismissed } = {}) {
      this.state.tutorial || (this.state.tutorial = createEmptyTutorialState()), typeof minimized == "boolean" && (this.state.tutorial.minimized = minimized), typeof dismissed == "boolean" && (this.state.tutorial.dismissed = dismissed), this.save();
    }
    toggleTabTip(tab, defaultOpen = !1) {
      this.state.tutorial || (this.state.tutorial = createEmptyTutorialState()), (!this.state.tutorial.collapsedTips || typeof this.state.tutorial.collapsedTips != "object") && (this.state.tutorial.collapsedTips = {});
      let cur = this.state.tutorial.collapsedTips[tab], isOpen = cur === "open" ? !0 : cur === "closed" ? !1 : !!defaultOpen;
      return this.state.tutorial.collapsedTips[tab] = isOpen ? "closed" : "open", this.save(), this.state.tutorial.collapsedTips[tab] === "open";
    }
    getClaimableTutorialCount() {
      let claimed = new Set(this.state.tutorial?.claimedSteps || []);
      return TUTORIAL_STEPS.filter((s) => !claimed.has(s.id) && s.check(this)).length;
    }
    claimTutorialStep(stepId) {
      let step = TUTORIAL_STEPS.find((s) => s.id === stepId);
      if (!step) throw new Error("Unknown tutorial step");
      if (this.state.tutorial || (this.state.tutorial = createEmptyTutorialState()), Array.isArray(this.state.tutorial.claimedSteps) || (this.state.tutorial.claimedSteps = []), this.state.tutorial.claimedSteps.includes(stepId))
        throw new Error("Tutorial reward already claimed");
      if (!step.check(this))
        throw new Error("Tutorial step not completed yet");
      let reward = step.reward || {};
      for (let [k, v] of Object.entries(reward))
        if (k === "tickets" && v && typeof v == "object") {
          (!this.state.tickets || typeof this.state.tickets != "object") && (this.state.tickets = {});
          for (let [pid, qty] of Object.entries(v))
            qty > 0 && (this.state.tickets[pid] = (this.state.tickets[pid] || 0) + qty);
        } else if (k === "mutagens" && v && typeof v == "object") {
          (!this.state.mutagens || typeof this.state.mutagens != "object") && (this.state.mutagens = createEmptyMutagens());
          for (let [mid, qty] of Object.entries(v))
            qty > 0 && Object.prototype.hasOwnProperty.call(this.state.mutagens, mid) && (this.state.mutagens[mid] = (this.state.mutagens[mid] || 0) + qty);
        } else this.resById[k] && typeof v == "number" && v > 0 && (this.state.res[k] = (this.state.res[k] || 0) + v);
      return this.state.tutorial.claimedSteps.push(stepId), this.save(), {
        step,
        reward,
        allClaimed: this.state.tutorial.claimedSteps.length >= TUTORIAL_STEPS.length
      };
    }
    getManualCatalyzeGain() {
      let ev = this.getBoardEvaluation(), base = Math.max(1, Math.floor((this.getProductionRates().rna || 0) * 0.06) + 1);
      return Math.round(base * (ev.catalyzeMult || 1));
    }
    manualCatalyze({ bypassCooldown = !1 } = {}) {
      let now = Date.now();
      if (!bypassCooldown && now - this._lastCatalyzeAt < 250)
        return 0;
      this._lastCatalyzeAt = now;
      let gain = this.getManualCatalyzeGain();
      return this.state.res.rna = (this.state.res.rna || 0) + gain, this.state.stats.manualClicks++, gain;
    }
    // ---- 安全提纯（分解多余普通卡，受晶岩羁绊加成，并保护派遣锁卡） ----
    getRecycleValue(cardId) {
      let card = this.cardById[cardId];
      if (!card) throw new Error("\u672A\u77E5\u5361\u724C");
      let mult = 1 + (this.getBoardEvaluation().recycleBonus || 0);
      return {
        res: card.res,
        zh: card.resZh,
        amount: Math.max(1, Math.round(card.rate * 10 * mult))
      };
    }
    getSafeKeepCount(cardId) {
      let card = this.cardById[cardId];
      if (!card) return 1;
      let maxNeed = 0;
      for (let uid of card.usedBy || []) {
        let p = this.cardById[uid]?.recipe?.parents?.find((x) => x.id === cardId);
        p && p.copies > maxNeed && (maxNeed = p.copies);
      }
      return Math.max(1, maxNeed + 1);
    }
    recycleCard(cardId, count = 1, variant = "normal") {
      if (!this.cardById[cardId]) throw new Error("\u672A\u77E5\u5361\u724C");
      let qty = Math.floor(count);
      if (!Number.isFinite(qty) || qty < 1) throw new Error("\u63D0\u7EAF\u6570\u91CF\u65E0\u6548");
      if (!VARIANT_ORDER.includes(variant)) throw new Error("\u672A\u77E5\u53D8\u4F53\u7C7B\u578B");
      let e = this.getEntry(cardId), haveVariant = e?.[variant] || 0, maxFreeTotal = this.getAvailableCopiesForAction(cardId);
      if (haveVariant < qty || maxFreeTotal < qty) throw new Error("\u53EF\u7528\u7A7A\u95F2\u5361\u724C\u6570\u91CF\u4E0D\u8DB3\uFF08\u6D3E\u9063\u4E2D\u5361\u724C\u5DF2\u9501\u5B9A\u4FDD\u62A4\uFF09");
      let val = this.getRecycleValue(cardId), total = val.amount * qty;
      return e[variant] = haveVariant - qty, this.state.res[val.res] = (this.state.res[val.res] || 0) + total, this.state.stats.recycled = (this.state.stats.recycled || 0) + qty, this.getTotalCopies(cardId) <= 0 && (this.unequipCard(cardId), this._pruneSquadIfZero(cardId)), this.save(), { res: val.res, zh: val.zh, total, count: qty };
    }
    getBatchRecyclePreview() {
      let totalCards = 0, items = [], gained = {};
      for (let c of this.data.cards) {
        let e = this.getEntry(c.id);
        if (!e) continue;
        let normalCnt = e.normal || 0, keep = this.getSafeKeepCount(c.id), maxFree = this.getAvailableCopiesForAction(c.id), surplus = Math.min(normalCnt - keep, maxFree - (this.isOnBoard(c.id) ? 1 : 0));
        if (surplus > 0) {
          let val = this.getRecycleValue(c.id), amt = val.amount * surplus;
          totalCards += surplus, items.push({ id: c.id, count: surplus, res: val.res, amount: amt }), gained[val.res] = (gained[val.res] || 0) + amt;
        }
      }
      return { totalCards, items, gained };
    }
    batchRecycleSurplus() {
      let preview = this.getBatchRecyclePreview();
      if (preview.totalCards <= 0)
        return { totalCards: 0, gained: {} };
      for (let it of preview.items) {
        let e = this.state.cards[it.id];
        e.normal = Math.max(0, (e.normal || 0) - it.count), this.state.res[it.res] = (this.state.res[it.res] || 0) + it.amount;
      }
      return this.state.stats.recycled = (this.state.stats.recycled || 0) + preview.totalCards, this.save(), { totalCards: preview.totalCards, gained: preview.gained };
    }
    // ---- 卡包解锁、10 阶获取路线与智能指引 ----
    getPackUnlockStatus(packId) {
      let pack = this.packById[packId];
      if (!pack) return { unlocked: !1, progressText: "", hint: "\u672A\u77E5\u5361\u5305" };
      if (!pack.unlock)
        return { unlocked: !0, progressText: "\u5DF2\u89E3\u9501", hint: "" };
      let u = pack.unlock, summary = this.getCollectionSummary();
      if (u.type === "stage1_species") {
        let s1 = summary.byStage[1].discovered, hasS2 = this.getHighestUnlockedStage() >= 2;
        return {
          unlocked: s1 >= u.count || hasS2,
          progressText: hasS2 ? "\u5DF2\u89E3\u9501\u7B2C 2 \u9636" : `${Math.min(u.count, s1)} / ${u.count} \u79CD\u539F\u59CB\u6C64`,
          hint: u.hint || ""
        };
      }
      if (u.type === "stage") {
        let high = this.getHighestUnlockedStage(), targetStage = u.stage, unlocked = high >= targetStage, t = this.tierByStage[targetStage];
        return {
          unlocked,
          progressText: unlocked ? "\u5DF2\u89E3\u9501" : `\u9700\u5148\u83B7\u5F97\u7B2C ${targetStage} \u9636\u300C${t?.eraZh || ""}\u300D`,
          hint: u.hint || ""
        };
      }
      if (u.type === "cambrian_gate") {
        let high = this.getHighestUnlockedStage();
        if (high >= 6) return { unlocked: !0, progressText: "\u5DF2\u89E3\u9501", hint: "" };
        let okStage = high >= (u.stage || 4), okBoss = (this.state.clearedBosses || []).includes(u.bossId), okSpecies = summary.discovered >= (u.species || 36), unlocked = okStage && okBoss && okSpecies, parts = [];
        return okStage || parts.push(`S${u.stage || 4}`), okBoss || parts.push("\u51FB\u8D25\u6CE5\u76C6\u7EAABoss"), okSpecies || parts.push(`\u56FE\u9274${summary.discovered}/${u.species || 36}`), {
          unlocked,
          progressText: unlocked ? "\u5DF2\u89E3\u9501" : `\u5F85\u8FBE\u6210\uFF1A${parts.join(" \xB7 ")}`,
          hint: u.hint || ""
        };
      }
      return { unlocked: !0, progressText: "\u5DF2\u89E3\u9501", hint: "" };
    }
    isPackUnlocked(packId) {
      return this.getPackUnlockStatus(packId).unlocked;
    }
    getStageRoadmap() {
      let summary = this.getCollectionSummary(), high = this.getHighestUnlockedStage(), nextFocusStage = Math.min(10, Math.max(1, high + 1)), copiesMap = this.data.rules?.copies_per_parent || {};
      return this.data.tiers.map((t) => {
        let stageCards = this.data.cards.filter((c) => c.stage === t.stage), dropPacks = this.data.packs.filter((p) => p.odds[t.rarity]).map((p) => ({
          id: p.id,
          zh: p.zh,
          prob: p.odds[t.rarity],
          unlocked: this.isPackUnlocked(p.id)
        })), st = summary.byStage[t.stage], nextTier = this.tierByStage[t.stage + 1], sampleRecipe = stageCards.find((c) => c.recipe)?.recipe || null, synthCostEntry = sampleRecipe ? Object.entries(sampleRecipe.cost)[0] : null, prevTier = this.tierByStage[t.stage - 1], synthSummary = "\u521D\u59CB\u5206\u5B50\uFF1A\u901A\u8FC7\u5F00\u300C\u539F\u59CB\u6C64\u5361\u5305\u300D\u76F4\u63A5\u83B7\u53D6";
        if (t.stage === 10)
          synthSummary = "\u7EC8\u5C40\u5408\u6210\uFF1A\u9700\u96C6\u9F50\u5168\u90E8 2 \u5F20\u7B2C 9 \u9636\u661F\u8FB0\u5361 + " + fmtNum(synthCostEntry?.[1] || 0) + " " + (this.resById[synthCostEntry?.[0]]?.zh || "");
        else if (t.stage >= 2 && synthCostEntry && prevTier) {
          let copies = copiesMap[t.stage] || 1;
          synthSummary = `2 \u79CD\u7B2C ${t.stage - 1} \u9636\u300C${prevTier.eraZh}\u300D\u5404 \xD7${copies} + ${fmtNum(synthCostEntry[1])} ${this.resById[synthCostEntry[0]]?.zh || ""}`;
        }
        return {
          stage: t.stage,
          eraZh: t.eraZh,
          rarity: t.rarity,
          rarityZh: t.rarityZh,
          color: t.color,
          res: t.res,
          resZh: t.resZh,
          nextUsage: nextTier ? `\u7528\u4E8E\u5408\u6210\u7B2C ${nextTier.stage} \u9636\u300C${nextTier.eraZh}\u300D` : "\u7EC8\u6781\u661F\u8FB0\u6536\u85CF\u8D44\u6E90",
          total: st.total,
          discovered: st.discovered,
          unlocked: st.discovered > 0,
          isNextFocus: t.stage === nextFocusStage && st.discovered === 0,
          dropPacks,
          canDropFromPack: dropPacks.length > 0,
          synthSummary,
          sampleCards: stageCards.slice(0, 3).map((c) => ({ id: c.id, zh: c.zh, discovered: this.isDiscovered(c.id), color: c.color }))
        };
      });
    }
    getNextStepGuide() {
      let summary = this.getCollectionSummary(), freeRem = this.getFreePackCooldownMs("soup");
      if (this.state.stats.packsOpened === 0)
        return {
          title: "\u7B2C 1 \u6B65\uFF1A\u6495\u5F00\u514D\u8D39\u7684\u300C\u539F\u59CB\u6C64\u5361\u5305\u300D",
          detail: "\u83B7\u5F97\u6700\u521D 5 \u5F20\u5316\u5B66\u5206\u5B50\u5361\u5E76\u5F00\u59CB\u6BCF\u79D2\u81EA\u52A8\u4EA7\u51FA RNA\uFF0C\u540E\u7EED\u5361\u5305\u548C\u5408\u6210\u9636\u6BB5\u4F1A\u968F\u6536\u96C6\u9010\u6B65\u89E3\u9501\u3002",
          actionLabel: "\u7ACB\u5373\u53BB\u5F00\u9996\u5305",
          actionType: "free_soup",
          actionPayload: null
        };
      let prok = this.getPackUnlockStatus("prokaryote");
      if (!prok.unlocked)
        return {
          title: `\u7B2C 2 \u6B65\uFF1A\u89E3\u9501\u300C\u539F\u6838\u5361\u5305\u300D\uFF08${prok.progressText}\uFF09`,
          detail: `\u6302\u673A\u79EF\u7D2F 120 RNA \u7EE7\u7EED\u5F00\u300C\u539F\u59CB\u6C64\u5361\u5305\u300D\u6536\u96C6\u4E0D\u540C\u5206\u5B50${freeRem === 0 ? "\uFF08\u5F53\u524D\u8FD8\u6709 1 \u5305\u514D\u8D39\u5305\u53EF\u9886\uFF09" : ""}\uFF0C\u96C6\u9F50 6 \u79CD\u5373\u89E3\u9501\u539F\u6838\u5361\u5305\u3002`,
          actionLabel: "\u67E5\u770B 10 \u9636\u8DEF\u7EBF",
          actionType: "tab",
          actionPayload: "roadmap"
        };
      let high = this.getHighestUnlockedStage();
      if (high < 2)
        return {
          title: "\u7B2C 3 \u6B65\uFF1A\u83B7\u53D6\u7B2C 2 \u9636\u300C\u539F\u6838\u7EC6\u80DE\u300D\u5F00\u59CB\u4EA7 DNA",
          detail: "\u53EF\u4EE5\u901A\u8FC7\u5DF2\u89E3\u9501\u7684\u300C\u539F\u6838\u5361\u5305\u300D\u5F00\u51FA\uFF0C\u6216\u51D1\u9F50 2 \u79CD\u539F\u59CB\u6C64\u5206\u5B50\u5404 3 \u5F20 + 1.5K RNA \u5728\u5408\u6210\u9875\u8FDB\u5316\u3002",
          actionLabel: "\u524D\u5F80\u5408\u6210\u7B2C 2 \u9636",
          actionType: "evolve_stage",
          actionPayload: 2
        };
      if (high < 6) {
        let next = high + 1, nextTier = this.tierByStage[next], drop = this.data.packs.filter((p) => p.odds[nextTier.rarity]).map((p) => p.zh);
        return {
          title: `\u5F53\u524D\u76EE\u6807\uFF1A\u7A81\u7834\u7B2C ${next} \u9636\u300C${nextTier.eraZh}\u300D(${nextTier.rarity})`,
          detail: drop.length ? `\u4F60\u5DF2\u8FDB\u5165\u7B2C ${high} \u9636\uFF01\u53EF\u901A\u8FC7 ${drop.join(" / ")} \u62BD\u53D6\uFF0C\u6216\u524D\u5F80\u5408\u6210\u9875\u7528\u7B2C ${high} \u9636\u7269\u79CD\u8FDB\u5316\u3002` : `\u901A\u8FC7\u5408\u6210\u8FDB\u5316\u5373\u53EF\u89E3\u9501\u7B2C ${next} \u9636\u300C${nextTier.eraZh}\u300D\u3002`,
          actionLabel: `\u67E5\u770B\u7B2C ${next} \u9636\u5408\u6210`,
          actionType: "evolve_stage",
          actionPayload: next
        };
      }
      if (high < 10) {
        let next = high + 1, nextTier = this.tierByStage[next];
        return {
          title: `\u7EC8\u5C40\u51B2\u523A\uFF1A\u5408\u6210\u7B2C ${next} \u9636\u300C${nextTier.eraZh}\u300D(${nextTier.rarity})`,
          detail: "\u7B2C 7\u201310 \u9636\u65E0\u6CD5\u901A\u8FC7\u5F00\u5305\u83B7\u5F97\uFF0C\u5FC5\u987B\u7528\u4E0A\u4E00\u9636\u7269\u79CD\u914D\u5408\u8D44\u6E90\u9010\u7EA7\u5408\u6210\uFF0C\u76F4\u81F3\u8BDE\u751F\u300C\u6700\u521D\u7684\u706B\u82B1\u300D\u3002",
          actionLabel: `\u524D\u5F80\u5408\u6210\u7B2C ${next} \u9636`,
          actionType: "evolve_stage",
          actionPayload: next
        };
      }
      return {
        title: "\u606D\u559C\u8FBE\u6210\u5B87\u5B99\u5947\u70B9\uFF01",
        detail: `\u5DF2\u6536\u96C6 ${summary.discovered} / ${summary.total} \u79CD\u7269\u79CD\uFF0C\u53EF\u7EE7\u7EED\u8865\u9F50\u5168\u90E8\u5168\u606F\u56FE\u9274\u4E0E\u7A00\u6709\u53D8\u4F53\u3002`,
        actionLabel: "\u67E5\u770B\u5B8C\u6574\u56FE\u9274",
        actionType: "tab",
        actionPayload: "codex"
      };
    }
    // ---- 卡包逻辑 ----
    getFreePackCooldownMs(packId) {
      let pack = this.packById[packId];
      if (!pack?.free_every_hours) return null;
      let last = this.state.freePackAt[packId] || 0, speedFactor = 1 + (this.getBoardEvaluation().freeCooldownSpeed || 0), interval = pack.free_every_hours * 3600 * 1e3 / speedFactor;
      return Math.max(0, last + interval - Date.now());
    }
    getTicketCount(packId) {
      return this.state.tickets?.[packId] || 0;
    }
    // ---- 每日购包阶梯涨价 API ----
    getDailyPackQuota() {
      return 4 + (this.getResearchBonuses().extraPackQuota || 0);
    }
    getPackDailyInfo(packId) {
      this._syncDailyRollover();
      let count = Math.max(0, Math.floor(Number(this.state.dailyPackBuys?.counts?.[packId]) || 0)), quota = this.getDailyPackQuota(), mult = getDailyPackMultiplier(count, quota), remainingQuota = Math.max(0, quota - count);
      return { count, quota, mult, remainingQuota, escalated: mult > 1.001 };
    }
    getPackEffectiveCost(packId, batchCount = 1) {
      let pack = this.packById[packId];
      if (!pack) return {};
      this._syncDailyRollover();
      let count = Math.max(0, Math.floor(Number(this.state.dailyPackBuys?.counts?.[packId]) || 0));
      return computeBatchPackCost(pack.cost, count, batchCount, this.getDailyPackQuota());
    }
    canAffordCost(cost, times = 1) {
      for (let [k, v] of Object.entries(cost))
        if ((this.state.res[k] || 0) < v * times) return !1;
      return !0;
    }
    spendCost(cost, times = 1) {
      for (let [k, v] of Object.entries(cost))
        this.state.res[k] = Math.max(0, (this.state.res[k] || 0) - v * times);
    }
    rollVariant(boost = 1) {
      let effBoost = Math.min(MAX_VARIANT_BOOST, Math.max(0.1, boost)), r = Math.random(), primal = Math.min(8e-3, (this.variantById.primal.odds || 1 / 4e3) * effBoost), mutant = Math.min(0.05, (this.variantById.mutant.odds || 1 / 400) * effBoost), shiny = Math.min(0.22, (this.variantById.shiny.odds || 1 / 40) * effBoost);
      return r < primal ? "primal" : r < primal + mutant ? "mutant" : r < primal + mutant + shiny ? "shiny" : "normal";
    }
    rollRarity(odds, minRarity = null) {
      let minStage = minRarity ? this.tierByRarity[minRarity].stage : 0, entries = Object.entries(odds).filter(([r]) => this.tierByRarity[r].stage >= minStage), total = entries.reduce((s, [, p]) => s + p, 0), x = Math.random() * total;
      for (let [r, p] of entries)
        if (x -= p, x <= 0) return r;
      return entries[entries.length - 1][0];
    }
    openPack(packId, { useFree = !1, useTicket = !1, count = 1 } = {}) {
      let pack = this.packById[packId];
      if (!pack) throw new Error("\u672A\u77E5\u5361\u5305");
      if (useTicket) {
        if (this.getTicketCount(packId) < 1) throw new Error("\u6CA1\u6709\u53EF\u7528\u7684\u514D\u8D39\u5361\u5305\u5238");
        this.state.tickets[packId] -= 1, count = 1;
      } else if (useFree) {
        if (this.getFreePackCooldownMs(packId) !== 0) throw new Error("\u514D\u8D39\u5361\u5305\u5C1A\u672A\u51B7\u5374\u5B8C\u6210");
        this.state.freePackAt[packId] = Date.now(), count = 1;
      } else {
        let unlockSt = this.getPackUnlockStatus(packId);
        if (!unlockSt.unlocked)
          throw new Error(`\u8BE5\u5361\u5305\u5C1A\u672A\u89E3\u9501\uFF1A${unlockSt.hint}`);
        let effCost = this.getPackEffectiveCost(packId, count);
        if (!this.canAffordCost(effCost, 1)) throw new Error("\u8D44\u6E90\u4E0D\u8DB3");
        this.spendCost(effCost, 1), this._syncDailyRollover(), this.state.dailyPackBuys.counts[packId] = (this.state.dailyPackBuys.counts[packId] || 0) + count;
      }
      let ev = this.getBoardEvaluation(), relicB = this.getRelicBonuses(), rb = this.getResearchBonuses(), pb = this.getPrestigeBonuses(), baseVariantBoost = (ev.variantOddsMult || 1) * relicB.variantOddsMult * (1 + rb.variantBonus) * (1 + pb.variantBonus), pulls = [];
      this._lastMutagensConsumed = {};
      for (let pIdx = 0; pIdx < count; pIdx++) {
        this.state.stats.packsOpened++;
        let pityRule = pack.pity, hitPityTarget = !1, pityBefore = this.state.pity[packId] || 0, forcePity = pityRule && pityBefore + 1 >= pityRule.packs, packMut = null;
        this.state.activeMutagen && this.getMutagenCount(this.state.activeMutagen) > 0 && (packMut = this.state.activeMutagen, this.state.mutagens[packMut] -= 1, this._lastMutagensConsumed[packMut] = (this._lastMutagensConsumed[packMut] || 0) + 1, this.state.mutagens[packMut] <= 0 && (this.state.activeMutagen = null));
        let variantBoost = Math.min(MAX_VARIANT_BOOST, baseVariantBoost * (packMut === "shiny" ? 3 : 1)), targetAff = packMut && packMut !== "shiny" ? packMut : null;
        for (let i = 0; i < pack.cards; i++) {
          let isLast = i === pack.cards - 1, minRarity = null;
          isLast && pack.guarantee?.slot === "last" && (minRarity = pack.guarantee.min);
          let rarity;
          isLast && forcePity && !hitPityTarget || pityRule && !hitPityTarget && pityBefore >= 20 && Math.random() < (pityBefore - 19) * 0.03 ? rarity = pityRule.min : rarity = this.rollRarity(pack.odds, minRarity), pityRule && this.tierByRarity[rarity].stage >= this.tierByRarity[pityRule.min].stage && (hitPityTarget = !0);
          let pool = this.cardsByRarity[rarity], card;
          if (targetAff) {
            let weights = pool.map((c) => c.aff.includes(targetAff) ? 3.5 : 1), totalW = weights.reduce((s, w) => s + w, 0), r = Math.random() * totalW;
            card = pool[pool.length - 1];
            for (let j = 0; j < pool.length; j++)
              if (r -= weights[j], r <= 0) {
                card = pool[j];
                break;
              }
          } else
            card = pool[Math.floor(Math.random() * pool.length)];
          let variant = this.rollVariant(variantBoost), isNew = this.addCard(card.id, variant, 1);
          this.state.stats.cardsPulled++, this.state.board.length < this.getBoardCapacity() && !this.isOnBoard(card.id) && this.state.board.push(card.id), pulls.push({ card, variant, isNew });
        }
        pityRule && (this.state.pity[packId] = hitPityTarget ? 0 : pityBefore + 1);
      }
      return count === 1 && pulls.sort((a, b) => a.card.stage !== b.card.stage ? a.card.stage - b.card.stage : VARIANT_ORDER.indexOf(a.variant) - VARIANT_ORDER.indexOf(b.variant)), this._syncBoardPreset(), this.save(), pulls;
    }
    // ---- 纪元突破壁垒 & 孵化槽辅助 ----
    getEraGateStatus(stage) {
      if (this.getHighestUnlockedStage() >= stage)
        return { ok: !0, bypassed: !0, requirements: [] };
      let summary = this.getCollectionSummary();
      return {
        ...evaluateEraGate(stage, {
          clearedBosses: this.state.clearedBosses || [],
          discovered: summary.discovered,
          byStage: summary.byStage
        }),
        bypassed: !1
      };
    }
    getIncubationCapacity() {
      return Math.min(
        MAX_INCUBATION_SLOTS,
        BASE_INCUBATION_SLOTS + (this.getResearchBonuses().extraIncubationSlots || 0) + (this.getPrestigeBonuses().extraIncubationSlots || 0)
      );
    }
    getIncubationSpeedMult() {
      return Math.min(
        MAX_INCUBATION_SPEED_MULT,
        1 + (this.getResearchBonuses().incubationSpeedBonus || 0) + (this.getPrestigeBonuses().incubationSpeedBonus || 0)
      );
    }
    getEffectiveIncubationSec(stage) {
      let base = getIncubationBaseSec(stage);
      return base <= 0 ? 0 : Math.max(60, Math.round(base / this.getIncubationSpeedMult()));
    }
    getCompletedIncubationCount() {
      return (this.state.incubations || []).filter((j) => j.status === "completed").length;
    }
    claimIncubation(uid) {
      let idx = (this.state.incubations || []).findIndex((j) => j.uid === uid);
      if (idx === -1) throw new Error("\u672A\u627E\u5230\u5BF9\u5E94\u7684\u5B75\u5316\u4EFB\u52A1");
      let job = this.state.incubations[idx];
      if (job.status !== "completed") throw new Error("\u8BE5\u7269\u79CD\u4ECD\u5728\u5B75\u5316\u4E2D");
      let card = this.cardById[job.cardId];
      if (!card) throw new Error("\u672A\u77E5\u7269\u79CD\u5361\u724C");
      this.state.incubations.splice(idx, 1);
      let variant = this.rollVariant(job.variantBoost || 1), isNew = this.addCard(card.id, variant, 1);
      return job.doubled && this.addCard(card.id, "normal", 1), this.state.board.length < this.getBoardCapacity() && !this.isOnBoard(card.id) && this.state.board.push(card.id), this.state.stats.evolutions++, this._syncBoardPreset(), this.save(), [{ card, variant, isNew, doubled: !!job.doubled, preserved: !!job.preserved }];
    }
    // ---- 进化合成（集成纪元突破壁垒、S5+ 孵化队列、熔火省材、遗物加成、派遣锁卡保护与星辉双产） ----
    getRecipeStatus(cardId) {
      let card = this.cardById[cardId];
      if (!card?.recipe) return null;
      let ev = this.getBoardEvaluation(), relicB = this.getRelicBonuses(), pb = this.getPrestigeBonuses(), discount = Math.min(MAX_SYNTH_DISCOUNT, (ev.synthCostDiscount || 0) + relicB.synthDiscountBonus + (pb.synthDiscountBonus || 0)), doubleChance = Math.min(MAX_DOUBLE_CHANCE, (ev.astralDoubleChance || 0) + relicB.doubleChanceBonus), gate = this.getEraGateStatus(card.stage), incubateSec = this.getEffectiveIncubationSec(card.stage), queueFull = incubateSec > 0 && (this.state.incubations || []).length >= this.getIncubationCapacity(), parents = card.recipe.parents.map((p) => {
        let have = this.getAvailableCopiesForAction(p.id), totalHave = this.getTotalCopies(p.id);
        return {
          id: p.id,
          card: this.cardById[p.id],
          need: p.copies,
          have,
          busy: totalHave - have,
          ok: have >= p.copies
        };
      }), costs = Object.entries(card.recipe.cost).map(([res, rawNeed]) => {
        let need = Math.max(1, Math.round(rawNeed * (1 - discount))), have = this.state.res[res] || 0;
        return { res, zh: this.resById[res].zh, need, rawNeed, discounted: discount > 0, have, ok: have >= need };
      }), canCraft = gate.ok && !queueFull && parents.every((p) => p.ok) && costs.every((c) => c.ok), willConsumeRareVariant = !1;
      for (let p of parents) {
        let e = this.getEntry(p.id);
        e && (e.normal || 0) < p.need && p.have >= p.need && (willConsumeRareVariant = !0);
      }
      let maxTimes = 1 / 0;
      for (let p of parents) maxTimes = Math.min(maxTimes, Math.floor(p.have / p.need));
      for (let c of costs) maxTimes = Math.min(maxTimes, Math.floor(c.have / c.need));
      Number.isFinite(maxTimes) || (maxTimes = 0);
      let ratios = [
        ...parents.map((p) => Math.min(1, p.need > 0 ? p.have / p.need : 1)),
        ...costs.map((c) => Math.min(1, c.need > 0 ? c.have / c.need : 1))
      ], progress = ratios.length ? ratios.reduce((a, b) => a + b, 0) / ratios.length : 0;
      return {
        card,
        parents,
        costs,
        canCraft,
        gate,
        incubateSec,
        queueFull,
        willConsumeRareVariant,
        maxTimes: incubateSec > 0 ? Math.min(1, maxTimes) : maxTimes,
        progress,
        discount,
        astralDoubleChance: doubleChance,
        relicDiscountBonus: relicB.synthDiscountBonus,
        relicDoubleBonus: relicB.doubleChanceBonus
      };
    }
    getCraftableCount() {
      let ev = this.getBoardEvaluation(), relicB = this.getRelicBonuses(), pb = this.getPrestigeBonuses(), discount = Math.min(MAX_SYNTH_DISCOUNT, (ev.synthCostDiscount || 0) + relicB.synthDiscountBonus + (pb.synthDiscountBonus || 0)), busyMap = this._getBusyMap(), res = this.state.res, high = this.getHighestUnlockedStage(), incQueueFull = (this.state.incubations || []).length >= this.getIncubationCapacity(), n = 0;
      for (let i = 0; i < this._recipeCards.length; i++) {
        let c = this._recipeCards[i];
        if (c.stage > high && !this.getEraGateStatus(c.stage).ok || c.stage >= 5 && incQueueFull) continue;
        let rec = c.recipe, ok = !0;
        for (let j = 0; j < rec.parents.length; j++) {
          let p = rec.parents[j], e = this.state.cards[p.id];
          if ((e ? (e.normal || 0) + (e.shiny || 0) + (e.mutant || 0) + (e.primal || 0) : 0) - (busyMap[p.id] || 0) < p.copies) {
            ok = !1;
            break;
          }
        }
        if (ok) {
          for (let rk in rec.cost) {
            let need = Math.max(1, Math.round(rec.cost[rk] * (1 - discount)));
            if ((res[rk] || 0) < need) {
              ok = !1;
              break;
            }
          }
          ok && n++;
        }
      }
      return n + this.getCompletedIncubationCount();
    }
    consumeCopiesLowestFirst(id, need) {
      let e = this.state.cards[id], left = need, highestConsumed = 0;
      for (let i = 0; i < VARIANT_ORDER.length && left > 0; i++) {
        let v = VARIANT_ORDER[i], take = Math.min(e[v] || 0, left);
        take > 0 && (e[v] -= take, left -= take, highestConsumed = Math.max(highestConsumed, i));
      }
      return highestConsumed;
    }
    evolveCard(cardId, times = 1) {
      let st = this.getRecipeStatus(cardId);
      if (!st) throw new Error("\u672A\u77E5\u5408\u6210\u914D\u65B9");
      if (!st.gate.ok)
        throw new Error(`\u5C1A\u672A\u7A81\u7834\u7B2C ${st.card.stage} \u9636\u7EAA\u5143\u58C1\u5792`);
      if (st.queueFull)
        throw new Error(`\u6F14\u5316\u5B75\u5316\u69FD\u5DF2\u6EE1\uFF08${this.state.incubations.length}/${this.getIncubationCapacity()}\uFF09\uFF0C\u8BF7\u7B49\u5F85\u5B8C\u6210\u6216\u5347\u7EA7\u300C\u6052\u6E29\u5B75\u5316\u8231\u300D`);
      if (!st.canCraft || times < 1 || times > st.maxTimes)
        throw new Error("\u6750\u6599\u6216\u8D44\u6E90\u4E0D\u8DB3\uFF0C\u65E0\u6CD5\u5408\u6210");
      let ev = this.getBoardEvaluation(), relicB = this.getRelicBonuses(), rb = this.getResearchBonuses(), pb = this.getPrestigeBonuses(), doubleChance = Math.min(MAX_DOUBLE_CHANCE, (ev.astralDoubleChance || 0) + relicB.doubleChanceBonus), discountedCost = {};
      for (let c of st.costs) discountedCost[c.res] = c.need;
      if (st.incubateSec > 0) {
        let preserved = (ev.preserveParentChance || 0) > 0 && Math.random() < ev.preserveParentChance, maxParentTier = 0;
        if (!preserved)
          for (let p of st.parents) {
            let consumedTier = this.consumeCopiesLowestFirst(p.id, p.need);
            maxParentTier = Math.max(maxParentTier, consumedTier), this.getTotalCopies(p.id) <= 0 && (this.unequipCard(p.id), this._pruneSquadIfZero(p.id));
          }
        this.spendCost(discountedCost, 1);
        let boost = (maxParentTier === 0 ? 1 : maxParentTier === 1 ? 6 : maxParentTier === 2 ? 25 : 80) * (ev.variantOddsMult || 1) * relicB.variantOddsMult * (1 + rb.variantBonus) * (1 + pb.variantBonus), doubled = doubleChance > 0 && Math.random() < doubleChance, baseSec = getIncubationBaseSec(st.card.stage), job = {
          uid: `inc_${Date.now()}_${Math.floor(Math.random() * 1e4)}`,
          cardId: st.card.id,
          durationSec: baseSec,
          elapsedSec: 0,
          status: "running",
          variantBoost: Number(boost.toFixed(3)),
          doubled,
          preserved
        };
        return this.state.incubations.push(job), this._syncBoardPreset(), this.save(), { incubated: !0, job, effectiveSec: st.incubateSec };
      }
      let results = [];
      for (let t = 0; t < times; t++) {
        let preserved = (ev.preserveParentChance || 0) > 0 && Math.random() < ev.preserveParentChance, maxParentTier = 0;
        if (!preserved)
          for (let p of st.parents) {
            let consumedTier = this.consumeCopiesLowestFirst(p.id, p.need);
            maxParentTier = Math.max(maxParentTier, consumedTier), this.getTotalCopies(p.id) <= 0 && (this.unequipCard(p.id), this._pruneSquadIfZero(p.id));
          }
        this.spendCost(discountedCost, 1);
        let boost = (maxParentTier === 0 ? 1 : maxParentTier === 1 ? 6 : maxParentTier === 2 ? 25 : 80) * (ev.variantOddsMult || 1) * relicB.variantOddsMult * (1 + rb.variantBonus) * (1 + pb.variantBonus), variant = this.rollVariant(boost), isNew = this.addCard(cardId, variant, 1), doubled = doubleChance > 0 && Math.random() < doubleChance;
        doubled && this.addCard(cardId, "normal", 1), this.state.board.length < this.getBoardCapacity() && !this.isOnBoard(cardId) && this.state.board.push(cardId), this.state.stats.evolutions++, results.push({ card: st.card, variant, isNew, doubled, preserved });
      }
      return this._syncBoardPreset(), this.save(), results;
    }
    // ---- v12 长周期：卡牌觉醒升星 (1★→5★) ----
    getCardStarUpgradeInfo(cardId) {
      let card = this.cardById[cardId];
      if (!card) return null;
      let star = this.getCardStar(cardId), tier = this.tierByStage[card.stage], prodBonusExtra = this.getResearchBonuses().starProdBonus || 0, curProdMult = getStarProdMult(star, prodBonusExtra), curCombatMult = getStarCombatMult(star);
      if (star >= MAX_CARD_STAR)
        return { card, star, maxed: !0, curProdMult, curCombatMult, nextProdMult: curProdMult, nextCombatMult: curCombatMult };
      let copyNeed = getStarCopyCost(card.stage, star), resAmt = getStarResCost(tier?.base || 0.4, star, this.getResearchBonuses().starDiscount || 0), availForSac = Math.max(0, this.getAvailableCopiesForAction(cardId) - 1), resId = card.res, resHave = this.state.res[resId] || 0, canUpgrade = availForSac >= copyNeed && resHave >= resAmt;
      return {
        card,
        star,
        nextStar: star + 1,
        maxed: !1,
        copyNeed,
        copyAvail: availForSac,
        res: resId,
        resZh: this.resById[resId]?.zh || resId,
        resAmt,
        resHave,
        canUpgrade,
        curProdMult,
        nextProdMult: getStarProdMult(star + 1, prodBonusExtra),
        curCombatMult,
        nextCombatMult: getStarCombatMult(star + 1)
      };
    }
    upgradeCardStar(cardId) {
      let info = this.getCardStarUpgradeInfo(cardId);
      if (!info) throw new Error("\u672A\u77E5\u7269\u79CD\u5361\u724C");
      if (info.maxed) throw new Error("\u8BE5\u7269\u79CD\u5DF2\u8FBE 5\u2605 \u6EE1\u661F\u89C9\u9192");
      if (this.getTotalCopies(cardId) <= 0) throw new Error("\u5C1A\u672A\u6301\u6709\u8BE5\u7269\u79CD\u5361\u724C");
      if (info.copyAvail < info.copyNeed)
        throw new Error(`\u53EF\u7528\u91CD\u590D\u526F\u672C\u4E0D\u8DB3\uFF08\u9700\u989D\u5916 ${info.copyNeed} \u5F20\uFF0C\u4FDD\u7559\u6700\u540E 1 \u5F20\u4E0E\u6D3E\u9063\u9501\u5361\uFF0C\u5F53\u524D\u53EF\u7528 ${info.copyAvail}\uFF09`);
      if (info.resHave < info.resAmt)
        throw new Error(`${info.resZh} \u4E0D\u8DB3\uFF08\u9700\u8981 ${fmtNum(info.resAmt)}\uFF09`);
      return this.consumeCopiesLowestFirst(cardId, info.copyNeed), this.state.res[info.res] = Math.max(0, (this.state.res[info.res] || 0) - info.resAmt), this.state.cardStars[cardId] = info.nextStar, this.save(), { card: info.card, star: info.nextStar };
    }
    // ---- v12 长周期：488 永久四重变体图鉴大师 ----
    getCodexMasteryStatus() {
      let pc = this.getPermanentCodexSummary(), claimed = new Set(this.state.codexMasteryClaimed || []), tiers = CODEX_MASTERY_TIERS.map((t) => ({
        ...t,
        done: pc.total >= t.count,
        claimed: claimed.has(t.count),
        claimable: pc.total >= t.count && !claimed.has(t.count)
      }));
      return {
        ...pc,
        totalMax: CODEX_MASTERY_TOTAL,
        tiers,
        claimableCount: tiers.filter((t) => t.claimable).length
      };
    }
    claimCodexMastery(tierCount) {
      let count = Number(tierCount), def = CODEX_MASTERY_TIERS.find((t) => t.count === count);
      if (!def) throw new Error("\u672A\u77E5\u56FE\u9274\u5927\u5E08\u6863\u4F4D");
      if (this.state.codexMasteryClaimed.includes(def.count)) throw new Error("\u8BE5\u6863\u4F4D\u5956\u52B1\u5DF2\u9886\u53D6");
      if (this.getPermanentCodexSummary().total < def.count) throw new Error(`\u6C38\u4E45\u53D8\u4F53\u56FE\u9274\u5C1A\u672A\u8FBE\u5230 ${def.count}/${CODEX_MASTERY_TOTAL}`);
      if (this.state.codexMasteryClaimed.push(def.count), def.dm > 0 && (this.state.prestige.darkMatter += def.dm, this.state.prestige.totalDarkMatter += def.dm), def.mutagen && this.addMutagen(def.mutagen, def.count >= 400 ? 4 : def.count >= 200 ? 2 : 1), def.ticket) {
        let qty = def.count >= 488 ? 5 : def.count >= 430 ? 3 : def.count >= 320 ? 2 : 1;
        this.state.tickets[def.ticket] = (this.state.tickets[def.ticket] || 0) + qty;
      }
      return this.save(), def;
    }
    // ---- v12 长周期：16 项基因科技研究院 ----
    getResearchSlotCapacity() {
      return 1 + (this.getResearchBonuses().extraResearchSlots || 0);
    }
    getResearchList() {
      let activeMap = Object.fromEntries((this.state.research?.active || []).map((j) => [j.id, j]));
      return RESEARCH_DEFS.map((def) => {
        let lv = this.state.research?.levels?.[def.id] || 0, spec = getResearchUpgradeSpec(def.id, lv), activeJob = activeMap[def.id] || null, canAfford = !spec.maxed && !activeJob && Object.entries(spec.costs).every(([rk, amt]) => (this.state.res[rk] || 0) >= amt);
        return {
          ...def,
          level: lv,
          maxed: spec.maxed,
          nextLevel: spec.nextLevel || lv,
          durationSec: spec.durationSec,
          costs: spec.costs,
          activeJob,
          canAfford
        };
      });
    }
    startResearch(techId) {
      if (!RESEARCH_BY_ID[techId]) throw new Error("\u672A\u77E5\u79D1\u6280\u9879\u76EE");
      let lv = this.state.research?.levels?.[techId] || 0, spec = getResearchUpgradeSpec(techId, lv);
      if (spec.maxed) throw new Error("\u8BE5\u79D1\u6280\u5DF2\u6EE1\u7EA7");
      if (this.state.research.active.some((j) => j.id === techId)) throw new Error("\u8BE5\u79D1\u6280\u6B63\u5728\u7814\u7A76\u4E2D");
      let cap = this.getResearchSlotCapacity();
      if (this.state.research.active.length >= cap)
        throw new Error(`\u7814\u7A76\u69FD\u5DF2\u6EE1\uFF08${this.state.research.active.length}/${cap}\uFF09\uFF0C\u53EF\u89E3\u9501\u300C\u5E76\u884C\u57FA\u56E0\u5B9E\u9A8C\u5BA4\u300D\u6269\u81F3 2 \u69FD`);
      for (let [rk, amt] of Object.entries(spec.costs))
        if ((this.state.res[rk] || 0) < amt)
          throw new Error(`${this.resById[rk]?.zh || rk} \u4E0D\u8DB3\uFF08\u9700 ${fmtNum(amt)}\uFF09`);
      for (let [rk, amt] of Object.entries(spec.costs))
        this.state.res[rk] = Math.max(0, (this.state.res[rk] || 0) - amt);
      let job = { id: techId, startAt: Date.now(), elapsedSec: 0, durationSec: spec.durationSec };
      return this.state.research.active.push(job), this.save(), job;
    }
    drainResearchEvents() {
      if (!this._researchEvents.length) return [];
      let out = [...this._researchEvents];
      return this._researchEvents = [], out;
    }
    // ---- v12 长周期：宇宙大坍缩轮回 (Ω Prestige) ----
    getPrestigePreview() {
      let high = this.getHighestUnlockedStage(), summary = this.getCollectionSummary(), starB = this.getStarGlobalBonuses(), pb = this.getPrestigeBonuses();
      return {
        ...computePrestigeGain({
          highestStage: high,
          discovered: summary.discovered,
          totalStarsAdded: starB.totalStarsAdded,
          bestAbyssThisRun: Math.max(0, (this.state.bestAbyssFloor || 0) - 10),
          darkMatterBonus: pb.darkMatterBonus
        }),
        minStage: PRESTIGE_MIN_STAGE,
        highestStage: high,
        count: this.state.prestige?.count || 0,
        darkMatter: this.state.prestige?.darkMatter || 0,
        totalDarkMatter: this.state.prestige?.totalDarkMatter || 0,
        unspentDmBonus: pb.unspentDmBonus,
        talents: PRESTIGE_TALENTS.map((t) => {
          let lv = this.state.prestige?.talents?.[t.id] || 0, cost = getPrestigeTalentCost(t.id, lv);
          return {
            ...t,
            level: lv,
            maxed: lv >= t.maxLevel,
            cost,
            canBuy: lv < t.maxLevel && (this.state.prestige?.darkMatter || 0) >= cost
          };
        })
      };
    }
    triggerPrestige() {
      let preview = this.getPrestigePreview();
      if (!preview.eligible)
        throw new Error(`\u9700\u8FBE\u5230\u7B2C ${PRESTIGE_MIN_STAGE} \u9636\u300C\u6587\u660E\u300D\u540E\u624D\u53EF\u89E6\u53D1\u5B87\u5B99\u5927\u574D\u7F29\u8F6E\u56DE`);
      let pr = this.state.prestige;
      pr.permanentCodex = encodeCodexBitmask(this.state.cards, this.data.cards, pr.permanentCodex), pr.bestEverStage = Math.max(pr.bestEverStage || 0, preview.highestStage), pr.bestEverAbyss = Math.max(pr.bestEverAbyss || 0, this.state.bestAbyssFloor || 0), pr.count = (pr.count || 0) + 1, pr.darkMatter = (pr.darkMatter || 0) + preview.total, pr.totalDarkMatter = (pr.totalDarkMatter || 0) + preview.total;
      for (let t of this.data.tiers) this.state.res[t.res] = 0;
      let pb = computePrestigeBonuses(pr.talents, pr.darkMatter);
      return this.state.res.rna = pb.starterRna || 0, pb.starterSoupTickets > 0 && (this.state.tickets.soup = (this.state.tickets.soup || 0) + pb.starterSoupTickets), this.state.cards = {}, this.state.board = [], this.state.presets = [[], [], []], this.state.activePreset = 0, this.state.squad = [], this.state.incubations = [], this.state.expeditions = [], this.state.claimedMilestones = [], this.state.tower = null, this.state.bestAbyssFloor = 0, this.state.pity = {}, this.state.freePackAt = {}, this.state.breedTimer = 0, this._syncDailyRollover(), this.state.dailyPackBuys.counts = {}, this._ensureExpeditions(), this.save(), { count: pr.count, gainedDM: preview.total, totalDM: pr.darkMatter, starterRna: this.state.res.rna, starterSoupTickets: pb.starterSoupTickets || 0 };
    }
    buyPrestigeTalent(talentId) {
      let def = PRESTIGE_TALENT_BY_ID[talentId];
      if (!def) throw new Error("\u672A\u77E5\u661F\u56FE\u5929\u8D4B");
      let pr = this.state.prestige, lv = pr.talents?.[talentId] || 0;
      if (lv >= def.maxLevel) throw new Error("\u8BE5\u5929\u8D4B\u5DF2\u8FBE\u6EE1\u7EA7");
      let cost = getPrestigeTalentCost(talentId, lv);
      if ((pr.darkMatter || 0) < cost) throw new Error(`\u6697\u7269\u8D28\u4E0D\u8DB3\uFF08\u9700\u8981 ${cost} DM\uFF09`);
      return pr.darkMatter -= cost, pr.talents[talentId] = lv + 1, this._ensureExpeditions(), this.save(), { talent: def, level: lv + 1, remainingDM: pr.darkMatter };
    }
    // ---- 定向诱变剂 ----
    getMutagenCount(id) {
      return MUTAGEN_DEFS[id] && this.state.mutagens?.[id] || 0;
    }
    getTotalMutagens() {
      return Object.values(this.state.mutagens || {}).reduce((s, n) => s + (n || 0), 0);
    }
    addMutagen(id, count = 1) {
      if (!MUTAGEN_DEFS[id]) throw new Error(`\u672A\u77E5\u8BF1\u53D8\u5242: ${id}`);
      let qty = Math.max(0, Math.floor(count));
      this.state.mutagens || (this.state.mutagens = createEmptyMutagens()), this.state.mutagens[id] = (this.state.mutagens[id] || 0) + qty;
    }
    setActiveMutagen(id) {
      if (!id)
        return this.state.activeMutagen = null, this.save(), null;
      if (!MUTAGEN_DEFS[id]) throw new Error("\u672A\u77E5\u8BF1\u53D8\u5242");
      if (this.getMutagenCount(id) <= 0) throw new Error(`\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684\u300C${MUTAGEN_DEFS[id].name}\u300D`);
      return this.state.activeMutagen = id, this.save(), id;
    }
    drainLastMutagensConsumed() {
      let out = this._lastMutagensConsumed || {};
      return this._lastMutagensConsumed = {}, out;
    }
    // ---- 试炼小队与演化试炼（大灭绝编年史 + 食物链肉鸽爬塔） ----
    _pruneSquadIfZero(cardId) {
      Array.isArray(this.state.squad) && (this.state.squad = this.state.squad.filter((id) => id !== cardId));
    }
    setSquad(cardIds) {
      if (!Array.isArray(cardIds)) throw new Error("\u5C0F\u961F\u6570\u636E\u65E0\u6548");
      let seen = /* @__PURE__ */ new Set(), cleaned = [];
      for (let id of cardIds)
        if (!seen.has(id) && !(!this.cardById[id] || this.getTotalCopies(id) <= 0) && (seen.add(id), cleaned.push(id), cleaned.length >= MAX_SQUAD_SIZE))
          break;
      return this.state.squad = cleaned, this.save(), [...cleaned];
    }
    autoBuildSquad(counterAffs = []) {
      let counterSet = new Set(counterAffs || []), candidates = this.data.cards.filter((c) => this.getTotalCopies(c.id) > 0).map((c) => {
        let st = computeCardCombatStats(c, this), counterMatch = counterSet.size > 0 && c.aff.some((a) => counterSet.has(a)), score = st.power * (counterMatch ? 1.28 : 1);
        return { id: c.id, score, aff: c.aff };
      }).sort((a, b) => b.score - a.score), picked = [], affCnt = {}, pool = [...candidates];
      for (; picked.length < MAX_SQUAD_SIZE && pool.length > 0; ) {
        let bestIdx = 0, bestVal = -1;
        for (let i = 0; i < Math.min(pool.length, 18); i++) {
          let it = pool[i], bonus = 1;
          for (let a of it.aff)
            affCnt[a] === 1 && (bonus += 0.14);
          let v = it.score * bonus;
          v > bestVal && (bestVal = v, bestIdx = i);
        }
        let chosen = pool.splice(bestIdx, 1)[0];
        picked.push(chosen.id);
        for (let a of chosen.aff) affCnt[a] = (affCnt[a] || 0) + 1;
      }
      return this.state.squad = picked, this.save(), [...picked];
    }
    getSquadStats() {
      return (this.state.squad || []).filter((id) => this.cardById[id] && this.getTotalCopies(id) > 0).map((id) => computeCardCombatStats(this.cardById[id], this));
    }
    getSquadPower() {
      return this.getSquadStats().reduce((s, u) => s + u.power, 0);
    }
    _syncDailyRollover(nowMs = Date.now()) {
      let today = getChinaDateKey(nowMs);
      if (this.state.dailyBossClears.date !== today && (this.state.dailyBossClears = { date: today, bosses: {}, mutagenDrops: 0 }), this.state.dailyTowerClaimed.date !== today && (this.state.dailyTowerClaimed = { date: today, floors: [] }), this.state.dailyPackBuys.date !== today && (this.state.dailyPackBuys = { date: today, counts: {} }), this.state.dailyAbyssClaimed.date !== today && (this.state.dailyAbyssClaimed = { date: today, floors: [] }), this.state.dailyChallenge.date !== today) {
        let prevDates = Array.isArray(this.state.dailyChallenge.completedDates) ? this.state.dailyChallenge.completedDates : [];
        this.state.dailyChallenge = {
          ...createEmptyDailyChallengeState(),
          date: today,
          completedDates: prevDates
        };
      }
      return today;
    }
    getBossDailySweepInfo(bossId) {
      this._syncDailyRollover();
      let clearsToday = this.state.dailyBossClears.bosses[bossId] || 0, mutDrops = this.state.dailyBossClears.mutagenDrops || 0, nextLabel = "\u4ECA\u65E5\u9996\u626B\u5168\u5956", mult = 1;
      return clearsToday === 1 || clearsToday === 2 ? (nextLabel = `\u7B2C ${clearsToday + 1}/3 \u6B21 \xB7 20% \u8D44\u6E90`, mult = 0.2) : clearsToday >= 3 && (nextLabel = "\u4ECA\u65E5\u5DF2\u9886\u5B8C \xB7 \u7EC3\u4E60\u6A21\u5F0F", mult = 0), {
        clearsToday,
        remainingRewardSweeps: Math.max(0, 3 - clearsToday),
        nextMult: mult,
        nextLabel,
        mutagenDropsToday: mutDrops,
        mutagenCap: DAILY_BOSS_MUTAGEN_CAP,
        canDropMutagen: clearsToday === 0 && mutDrops < DAILY_BOSS_MUTAGEN_CAP
      };
    }
    getTowerDailyClaimedFloors() {
      return this._syncDailyRollover(), [...this.state.dailyTowerClaimed.floors || []];
    }
    challengeExtinctionBoss(bossId) {
      this._syncDailyRollover();
      let boss = BOSS_BY_ID[bossId];
      if (!boss) throw new Error("\u672A\u77E5\u706D\u7EDD\u707E\u5384 Boss");
      this.state.squad.length || this.autoBuildSquad(boss.counterAffs);
      let squadIds = this.state.squad.filter((id) => this.cardById[id] && this.getTotalCopies(id) > 0);
      if (!squadIds.length)
        throw new Error("\u8BF7\u5148\u5F00\u5361\u5305\u83B7\u53D6\u7269\u79CD\u5361\u724C\uFF0C\u518D\u7EC4\u5EFA\u8BD5\u70BC\u5C0F\u961F");
      let battle = simulateBattle(squadIds, boss, { engine: this }), firstClear = battle.won && !this.state.clearedBosses.includes(bossId), rewards = { res: {}, mutagens: {}, ticketPackId: null, relic: null, firstClear, practiceOnly: !1, reducedSweep: !1 }, newBadges = [];
      if (battle.won) {
        if (this.state.stats.trialsWon = (this.state.stats.trialsWon || 0) + 1, firstClear) {
          this.state.clearedBosses.push(bossId), boss.relicId && !this.state.relics.includes(boss.relicId) && (this.state.relics.push(boss.relicId), rewards.relic = RELIC_DEFS[boss.relicId]);
          for (let [k, v] of Object.entries(boss.firstRewards.res || {}))
            this.state.res[k] = (this.state.res[k] || 0) + v, rewards.res[k] = v;
          for (let [mid, qty] of Object.entries(boss.firstRewards.mutagens || {}))
            this.addMutagen(mid, qty), rewards.mutagens[mid] = qty;
          if (boss.firstRewards.ticketPackId) {
            let pid = boss.firstRewards.ticketPackId;
            this.state.tickets[pid] = (this.state.tickets[pid] || 0) + 1, rewards.ticketPackId = pid;
          }
        } else {
          let sweepCnt = this.state.dailyBossClears.bosses[bossId] || 0;
          if (this.state.dailyBossClears.bosses[bossId] = sweepCnt + 1, sweepCnt === 0) {
            for (let [k, v] of Object.entries(boss.repeatRewards.res || {}))
              this.state.res[k] = (this.state.res[k] || 0) + v, rewards.res[k] = v;
            boss.repeatRewards.mutagen && this.state.dailyBossClears.mutagenDrops < DAILY_BOSS_MUTAGEN_CAP && (this.addMutagen(boss.repeatRewards.mutagen, 1), rewards.mutagens[boss.repeatRewards.mutagen] = 1, this.state.dailyBossClears.mutagenDrops += 1);
          } else if (sweepCnt < 3) {
            rewards.reducedSweep = !0;
            for (let [k, v] of Object.entries(boss.repeatRewards.res || {})) {
              let amt = Math.max(1, Math.round(v * 0.2));
              this.state.res[k] = (this.state.res[k] || 0) + amt, rewards.res[k] = amt;
            }
          } else
            rewards.practiceOnly = !0;
        }
        newBadges = this.evaluateAchievements({ battle, isBoss: !0 });
      }
      return this.save(), { boss, battle, rewards, newBadges };
    }
    // ---- 食物链肉鸽爬塔（10 层固定实力门槛）& 无尽深渊（F11-F100+ 产出暗物质） ----
    startTowerRun(squadIds = null, { abyss = !1 } = {}) {
      if (abyss && (this.state.bestTowerFloor || 0) < TOWER_MAX_FLOOR)
        throw new Error("\u8BF7\u5148\u901A\u5173\u5E38\u89C4\u5854\u7B2C 10 \u5C42\uFF0C\u518D\u89E3\u9501\u65E0\u5C3D\u6DF1\u6E0A\uFF08F11\u2013F100+\uFF09");
      let team = Array.isArray(squadIds) && squadIds.length ? squadIds : this.state.squad;
      if ((!team || !team.length) && (team = this.autoBuildSquad()), team = [...new Set(team.filter((id) => this.cardById[id] && this.getTotalCopies(id) > 0))].slice(0, MAX_SQUAD_SIZE), !team.length)
        throw new Error("\u8BF7\u5148\u5F00\u5361\u5305\u83B7\u53D6\u7269\u79CD\u5361\u724C\uFF0C\u518D\u5F00\u59CB\u722C\u5854\u6311\u6218");
      let startFloor = abyss ? Math.max(ABYSS_START_FLOOR, Math.floor((Math.max(ABYSS_START_FLOOR, this.state.bestAbyssFloor || ABYSS_START_FLOOR) - 1) / 5) * 5 + 1) : 1, avgScale = team.reduce((s, id) => s + Math.pow(2.15, (this.cardById[id].stage || 1) - 1), 0) / team.length, equivStage = Math.log(avgScale) / Math.log(2.15) + 1, maxStage = Math.max(...team.map((id) => this.cardById[id].stage)), useRef = Math.max(1, Math.min(9, Number(Math.max(equivStage, maxStage - 0.6).toFixed(2)))), hpRatios = {};
      for (let id of team) hpRatios[id] = 1;
      return this.state.tower = {
        isAbyss: !!abyss,
        floor: startFloor,
        startFloor,
        clearedFloors: abyss ? Math.max(TOWER_MAX_FLOOR, startFloor - 1) : 0,
        refStage: useRef,
        squad: team,
        hpRatios,
        buffs: [],
        pendingChoices: null,
        rerollsLeft: 2,
        bankedRes: {},
        bankedDarkMatter: 0,
        bankedMutagens: {},
        bankedTickets: {},
        bankedCards: [],
        status: "active"
        // 'active' | 'choose_buff' | 'won' | 'lost'
      }, this.save(), this.getTowerSnapshot();
    }
    getTowerSnapshot() {
      let tw = this.state.tower;
      if (!tw) return null;
      let maxFloor = tw.isAbyss ? ABYSS_MAX_FLOOR : TOWER_MAX_FLOOR, enemy = tw.floor <= maxFloor ? generateTowerFloorEnemy(tw.floor, tw.refStage, this.data, { abyss: tw.isAbyss }) : null;
      return {
        ...tw,
        maxFloor,
        enemy
      };
    }
    fightTowerFloor() {
      this._syncDailyRollover();
      let tw = this.state.tower;
      if (!tw || tw.status !== "active") throw new Error("\u5F53\u524D\u4E0D\u5728\u53EF\u6218\u6597\u7684\u722C\u5854\u5C42\u6570");
      let isAbyss = !!tw.isAbyss, maxFloor = isAbyss ? ABYSS_MAX_FLOOR : TOWER_MAX_FLOOR, enemy = generateTowerFloorEnemy(tw.floor, tw.refStage, this.data, { abyss: isAbyss }), battle = simulateBattle(tw.squad, enemy, {
        engine: this,
        rogueBuffs: tw.buffs,
        affixes: enemy.affixes || [],
        initialHpRatioMap: tw.hpRatios,
        abyssDmgBonus: isAbyss && this.getResearchBonuses().abyssDmgBonus || 0
      });
      if (battle.won) {
        this.state.stats.trialsWon = (this.state.stats.trialsWon || 0) + 1, tw.clearedFloors = tw.floor, isAbyss ? (tw.floor > (this.state.bestAbyssFloor || 0) && (this.state.bestAbyssFloor = tw.floor), tw.floor > (this.state.prestige?.bestEverAbyss || 0) && (this.state.prestige.bestEverAbyss = tw.floor)) : tw.floor > (this.state.bestTowerFloor || 0) && (this.state.bestTowerFloor = tw.floor);
        let claimedArr = isAbyss ? this.state.dailyAbyssClaimed.floors : this.state.dailyTowerClaimed.floors, alreadyClaimed = claimedArr.includes(tw.floor), rewards;
        if (alreadyClaimed)
          rewards = { res: {}, darkMatter: 0, mutagens: {}, ticketPackId: null, bonusCards: [], alreadyClaimedToday: !0 };
        else {
          claimedArr.push(tw.floor), this.state.res[enemy.rewardRes] = (this.state.res[enemy.rewardRes] || 0) + enemy.rewardResAmt, tw.bankedRes[enemy.rewardRes] = (tw.bankedRes[enemy.rewardRes] || 0) + enemy.rewardResAmt;
          let darkMatterGain = 0;
          if (isAbyss && enemy.rewardDarkMatter > 0) {
            let dmMult = 1 + (this.getPrestigeBonuses().darkMatterBonus || 0);
            darkMatterGain = Math.max(1, Math.round(enemy.rewardDarkMatter * dmMult)), this.state.prestige.darkMatter += darkMatterGain, this.state.prestige.totalDarkMatter += darkMatterGain, tw.bankedDarkMatter = (tw.bankedDarkMatter || 0) + darkMatterGain;
          }
          let grantedMutagens = {}, mutMap = enemy.rewardMutagens || (enemy.rewardMutagen ? { [enemy.rewardMutagen]: 1 } : {});
          for (let [mid, qty] of Object.entries(mutMap))
            qty > 0 && (this.addMutagen(mid, qty), tw.bankedMutagens[mid] = (tw.bankedMutagens[mid] || 0) + qty, grantedMutagens[mid] = (grantedMutagens[mid] || 0) + qty);
          let bonusCards = [];
          if (enemy.rewardCardDrop) {
            let dropCard = this._pickMissingParentCardForReward({ maxStage: 5 }), variant = tw.floor === TOWER_MAX_FLOOR && Math.random() < 0.35 ? "shiny" : "normal", isNew = this.addCard(dropCard.id, variant, 1);
            bonusCards.push({ card: dropCard, variant, isNew }), Array.isArray(tw.bankedCards) || (tw.bankedCards = []), tw.bankedCards.push({ id: dropCard.id, zh: dropCard.zh, variant }), this.state.board.length < this.getBoardCapacity() && !this.isOnBoard(dropCard.id) && (this.state.board.push(dropCard.id), this._syncBoardPreset());
          }
          let ticketPackId = null;
          enemy.rewardTicketPackId && (ticketPackId = enemy.rewardTicketPackId, this.state.tickets[ticketPackId] = (this.state.tickets[ticketPackId] || 0) + 1, tw.bankedTickets[ticketPackId] = (tw.bankedTickets[ticketPackId] || 0) + 1), rewards = {
            res: { [enemy.rewardRes]: enemy.rewardResAmt },
            darkMatter: darkMatterGain,
            mutagens: grantedMutagens,
            ticketPackId,
            bonusCards,
            alreadyClaimedToday: !1
          };
        }
        let nextRatios = {};
        for (let id of tw.squad)
          nextRatios[id] = battle.remainingHpRatioMap[id] !== void 0 ? Math.max(0.25, battle.remainingHpRatioMap[id]) : 0.15;
        tw.hpRatios = nextRatios, tw.floor >= maxFloor ? (tw.status = "won", tw.pendingChoices = null) : (tw.floor += 1, tw.pendingChoices = pickRogueBuffChoices(tw.buffs, 3, tw.floor).map((b) => b.id), tw.status = "choose_buff");
        let newBadges = this.evaluateAchievements({ battle, isTower: !0, towerFloorCleared: isAbyss ? TOWER_MAX_FLOOR : tw.clearedFloors });
        return this.save(), {
          enemy,
          battle,
          clearedFloor: tw.clearedFloors,
          rewards,
          newBadges,
          finished: tw.status === "won",
          pendingChoices: tw.pendingChoices ? tw.pendingChoices.map((id) => ROGUE_BUFF_BY_ID[id]).filter(Boolean) : null
        };
      }
      return tw.status = "lost", tw.pendingChoices = null, this.save(), {
        enemy,
        battle,
        clearedFloor: tw.clearedFloors,
        rewards: null,
        newBadges: [],
        finished: !0,
        pendingChoices: null
      };
    }
    // ---- 每日确定性挑战、排行榜与 12 枚成就徽章 ----
    getDailyChallengeStatus(nowMs = Date.now()) {
      let today = this._syncDailyRollover(nowMs);
      return {
        challenge: generateDailyChallenge(today, this.data),
        state: { ...this.state.dailyChallenge }
      };
    }
    _recordDailyCompletionDate(today) {
      Array.isArray(this.state.dailyChallenge.completedDates) || (this.state.dailyChallenge.completedDates = []), this.state.dailyChallenge.completedDates.includes(today) || (this.state.dailyChallenge.completedDates.push(today), this.state.stats.dailyClearedCount = (this.state.stats.dailyClearedCount || 0) + 1);
    }
    _submitDailyToLeaderboard({ playerId, playerName, avatar }) {
      let dc = this.state.dailyChallenge, badgeIcon = this.state.equippedBadge && ACHIEVEMENT_BY_ID[this.state.equippedBadge]?.icon || "", entry = {
        id: playerId || "guest",
        dateKey: dc.date,
        playerName: playerName || "\u6E38\u5BA2\u73A9\u5BB6",
        avatar: avatar || "\u{1F464}",
        badgeIcon,
        bossSquad: dc.bossSquad || [],
        towerSquad: dc.towerSquad || [],
        bossScore: dc.bossBest || 0,
        towerScore: dc.towerBest || 0,
        totalScore: dc.bestTotal || 0,
        source: "local",
        isNpc: !1
      };
      return localLeaderboard.submit(entry), entry;
    }
    playDailyBoss(squadIds, playerMeta = {}) {
      let today = this._syncDailyRollover(), res = runDailyBossBattle(today, squadIds, this.data), rewards = { res: {}, mutagens: {}, ticketPackId: null, alreadyClaimedToday: !1 }, newBadges = [];
      if (res.battle.won) {
        this._recordDailyCompletionDate(today);
        let dc = this.state.dailyChallenge;
        if (res.score >= (dc.bossBest || 0) && (dc.bossBest = res.score, dc.bossSquad = [...res.squad]), dc.bestTotal = (dc.bossBest || 0) + (dc.towerBest || 0), dc.bossRewarded)
          rewards.alreadyClaimedToday = !0;
        else {
          dc.bossRewarded = !0;
          let high = Math.max(1, this.getHighestUnlockedStage()), tier = this.tierByStage[Math.min(high, 6)] || this.tierByStage[1], amt = Math.max(120, Math.round(tier.base * 300));
          this.state.res[tier.res] = (this.state.res[tier.res] || 0) + amt, rewards.res[tier.res] = amt, this.addMutagen("shiny", 1), rewards.mutagens.shiny = 1;
        }
        this._submitDailyToLeaderboard(playerMeta), newBadges = this.evaluateAchievements({ battle: res.battle, isBoss: !0, isDaily: !0 });
      }
      return this.save(), { ...res, rewards, newBadges };
    }
    playDailyTower(squadIds, playerMeta = {}) {
      let today = this._syncDailyRollover(), res = runDailyTowerGauntlet(today, squadIds, this.data), rewards = { res: {}, mutagens: {}, ticketPackId: null, alreadyClaimedToday: !1 }, newBadges = [];
      if (res.clearedFloors > 0) {
        this._recordDailyCompletionDate(today);
        let dc = this.state.dailyChallenge;
        if (res.score >= (dc.towerBest || 0) && (dc.towerBest = res.score, dc.towerSquad = [...res.squad]), dc.bestTotal = (dc.bossBest || 0) + (dc.towerBest || 0), !dc.towerRewarded && res.wonAll) {
          dc.towerRewarded = !0;
          let high = Math.max(1, this.getHighestUnlockedStage()), tier = this.tierByStage[Math.min(high, 6)] || this.tierByStage[1], amt = Math.max(160, Math.round(tier.base * 420));
          this.state.res[tier.res] = (this.state.res[tier.res] || 0) + amt, rewards.res[tier.res] = amt;
          let tk = high >= 4 ? "multicell" : high >= 3 ? "eukaryote" : high >= 2 ? "prokaryote" : "soup";
          this.state.tickets[tk] = (this.state.tickets[tk] || 0) + 1, rewards.ticketPackId = tk;
        } else dc.towerRewarded && (rewards.alreadyClaimedToday = !0);
        this._submitDailyToLeaderboard(playerMeta);
        let lastWinBattle = [...res.floorResults].reverse().find((f) => f.battle.won)?.battle || null;
        lastWinBattle && (newBadges = this.evaluateAchievements({ battle: lastWinBattle, isTower: !0, isDaily: !0 }));
      }
      return this.save(), { ...res, rewards, newBadges };
    }
    getMyDailyReceipt(playerMeta = {}) {
      this._syncDailyRollover();
      let dc = this.state.dailyChallenge;
      if (!dc.bestTotal || dc.bestTotal <= 0)
        throw new Error("\u8BF7\u5148\u5B8C\u6210\u4ECA\u65E5\u81F3\u5C11 1 \u573A\u6BCF\u65E5\u6311\u6218\u540E\u518D\u5BFC\u51FA\u6218\u7EE9\u7801");
      let badgeIcon = this.state.equippedBadge && ACHIEVEMENT_BY_ID[this.state.equippedBadge]?.icon || "";
      return exportScoreReceipt({
        dateKey: dc.date,
        playerName: playerMeta.playerName || "\u6E38\u5BA2\u73A9\u5BB6",
        avatar: playerMeta.avatar || "\u{1F464}",
        badgeIcon,
        bossSquad: dc.bossSquad || [],
        towerSquad: dc.towerSquad || [],
        bossScore: dc.bossBest || 0,
        towerScore: dc.towerBest || 0
      });
    }
    getDailyLeaderboard(playerId = null) {
      let today = this._syncDailyRollover();
      return localLeaderboard.list(today, this.data, playerId || "guest");
    }
    importFriendScoreReceipt(code) {
      return localLeaderboard.importReceipt(code, this.data);
    }
    evaluateAchievements({ battle = null, isBoss = !1, isDaily = !1, towerFloorCleared = 0 } = {}) {
      Array.isArray(this.state.achievements) || (this.state.achievements = []);
      let owned = new Set(this.state.achievements), newly = [], unlock = (id) => {
        !owned.has(id) && ACHIEVEMENT_BY_ID[id] && (owned.add(id), this.state.achievements.push(id), newly.push(ACHIEVEMENT_BY_ID[id]));
      }, clearedCount = this.state.clearedBosses.length;
      clearedCount >= 1 && unlock("first_blood"), clearedCount >= 4 && unlock("boss_hunter_4"), clearedCount >= 8 && unlock("extinction_lord");
      let bestTower = Math.max(this.state.bestTowerFloor || 0, towerFloorCleared || 0);
      bestTower >= 5 && unlock("tower_climber_5"), bestTower >= 10 && unlock("tower_apex_10");
      let days = this.state.dailyChallenge?.completedDates?.length || 0;
      if ((days >= 1 || isDaily) && unlock("daily_challenger"), days >= 3 && unlock("daily_streak_3"), battle?.won && (isBoss && battle.rounds <= 3 && unlock("speed_blitz"), battle.survivors.length === battle.teamSize && (battle.finalTeamHpPct || 0) >= 95 && unlock("flawless_win"), (battle.survivors.length === 1 || (battle.finalTeamHpPct || 0) <= 20) && unlock("clutch_survivor"), battle.squadStats?.length >= 5)) {
        let primaryAffs = battle.squadStats.map((u) => u.primaryAff);
        new Set(primaryAffs).size >= 5 && unlock("rainbow_squad"), this.data.affinities.some((a) => battle.squadStats.every((u) => u.aff.includes(a.id))) && unlock("pure_blood");
      }
      return newly;
    }
    getAchievementsStatus() {
      let owned = new Set(this.state.achievements || []);
      return ACHIEVEMENT_DEFS.map((def) => ({
        ...def,
        unlocked: owned.has(def.id),
        equipped: this.state.equippedBadge === def.id
      }));
    }
    equipBadge(badgeId) {
      if (!badgeId)
        return this.state.equippedBadge = null, this.save(), null;
      if (!this.state.achievements.includes(badgeId))
        throw new Error("\u5C1A\u672A\u89E3\u9501\u8BE5\u6210\u5C31\u5FBD\u7AE0");
      return this.state.equippedBadge = badgeId, this.save(), ACHIEVEMENT_BY_ID[badgeId];
    }
    getBadgeMilestonesStatus() {
      let unlockedCount = (this.state.achievements || []).length, claimed = new Set(this.state.claimedBadgeTiers || []);
      return BADGE_MILESTONE_REWARDS.map((m) => ({
        ...m,
        done: unlockedCount >= m.count,
        claimed: claimed.has(m.count),
        claimable: unlockedCount >= m.count && !claimed.has(m.count),
        progress: `${Math.min(m.count, unlockedCount)} / ${m.count}`
      }));
    }
    claimBadgeMilestone(count) {
      let def = BADGE_MILESTONE_REWARDS.find((m) => m.count === Number(count));
      if (!def) throw new Error("\u672A\u77E5\u5FBD\u7AE0\u91CC\u7A0B\u7891");
      if (this.state.claimedBadgeTiers.includes(def.count)) throw new Error("\u8BE5\u5FBD\u7AE0\u5956\u52B1\u5DF2\u9886\u53D6");
      if (this.state.achievements.length < def.count) throw new Error(`\u9700\u5148\u89E3\u9501 ${def.count} \u679A\u8BD5\u70BC\u5FBD\u7AE0`);
      return this.state.tickets[def.packId] = (this.state.tickets[def.packId] || 0) + def.qty, this.state.claimedBadgeTiers.push(def.count), this.save(), def;
    }
    chooseTowerBuff(buffId) {
      let tw = this.state.tower;
      if (!tw || tw.status !== "choose_buff" || !Array.isArray(tw.pendingChoices))
        throw new Error("\u5F53\u524D\u6CA1\u6709\u5F85\u9009\u62E9\u7684\u7A81\u53D8\u8BCD\u6761");
      if (!tw.pendingChoices.includes(buffId)) throw new Error("\u65E0\u6548\u7684\u7A81\u53D8\u8BCD\u6761\u9009\u9879");
      let def = ROGUE_BUFF_BY_ID[buffId];
      if (!def) throw new Error("\u672A\u77E5\u7684\u7A81\u53D8\u8BCD\u6761");
      if (def.instantHeal)
        for (let id of tw.squad)
          tw.hpRatios[id] = Math.min(1, (tw.hpRatios[id] || 0.2) + def.instantHeal);
      else tw.buffs.includes(buffId) || tw.buffs.push(buffId);
      return tw.pendingChoices = null, tw.status = "active", this.save(), { buff: def, tower: this.getTowerSnapshot() };
    }
    rerollTowerBuffChoices() {
      let tw = this.state.tower;
      if (!tw || tw.status !== "choose_buff")
        throw new Error("\u5F53\u524D\u6CA1\u6709\u53EF\u5237\u65B0\u7684\u7A81\u53D8\u9009\u9879");
      let left = Number.isInteger(tw.rerollsLeft) ? tw.rerollsLeft : 0;
      if (left <= 0)
        throw new Error("\u672C\u8F6E\u7A81\u53D8\u5237\u65B0\u6B21\u6570\u5DF2\u7528\u5B8C");
      return tw.rerollsLeft = left - 1, tw.pendingChoices = pickRogueBuffChoices(tw.buffs, 3, tw.floor).map((b) => b.id), this.save(), {
        rerollsLeft: tw.rerollsLeft,
        pendingChoices: tw.pendingChoices.map((id) => ROGUE_BUFF_BY_ID[id]).filter(Boolean)
      };
    }
    abandonTowerRun() {
      let tw = this.state.tower;
      if (!tw) return { clearedFloors: 0, bankedRes: {}, bankedMutagens: {}, bankedTickets: {} };
      let summary = {
        clearedFloors: tw.clearedFloors || 0,
        bankedRes: { ...tw.bankedRes || {} },
        bankedMutagens: { ...tw.bankedMutagens || {} },
        bankedTickets: { ...tw.bankedTickets || {} }
      };
      return this.state.tower = null, this.save(), summary;
    }
    // ---- 好友分享送卡包（每日分享 + 受邀新人礼 + EVO2-ACK- 回执核销） ----
    getReferralStatus() {
      let today = this._syncDailyRollover(), ref = this.state.referral, verifiedCount = ref.verifiedFriends.length, claimedSet = new Set(ref.claimedMilestones), milestones = REFERRAL_MILESTONES.map((m) => ({
        ...m,
        done: verifiedCount >= m.count,
        claimed: claimedSet.has(m.count),
        claimable: verifiedCount >= m.count && !claimedSet.has(m.count),
        progress: `${Math.min(m.count, verifiedCount)} / ${m.count}`
      })), canClaimDailyShare = ref.lastDailyShareDate !== today, pendingClaimableCount = (canClaimDailyShare ? 1 : 0) + milestones.filter((m) => m.claimable).length;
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
        pendingClaimableCount
      };
    }
    claimDailyShareReward() {
      let today = this._syncDailyRollover(), ref = this.state.referral;
      return ref.totalShares = (ref.totalShares || 0) + 1, ref.lastDailyShareDate === today ? (this.save(), { granted: !1, packId: null, packZh: "" }) : (ref.lastDailyShareDate = today, this.state.tickets.soup = (this.state.tickets.soup || 0) + 1, this.save(), {
        granted: !0,
        packId: "soup",
        packZh: this.packById.soup?.zh || "\u539F\u59CB\u6C64\u5361\u5305"
      });
    }
    redeemInviteCode(rawInviterCode, friendName = "\u6F14\u5316\u65B0\u670B\u53CB") {
      let today = this._syncDailyRollover(), ref = this.state.referral;
      if (ref.claimedInviterCode)
        throw new Error(`\u4F60\u5DF2\u7ED1\u5B9A\u8FC7\u9080\u8BF7\u7801 ${ref.claimedInviterCode}\uFF08\u6BCF\u4E2A\u5B58\u6863\u7EC8\u8EAB\u9650\u9886 1 \u6B21\u65B0\u4EBA\u793C\uFF09`);
      let inv = normalizeInviteCode(rawInviterCode);
      if (!inv)
        throw new Error("\u9080\u8BF7\u7801\u683C\u5F0F\u4E0D\u6B63\u786E\uFF08\u5E94\u4E3A EVO- \u52A0 6 \u4F4D\u5B57\u6BCD/\u6570\u5B57\uFF0C\u4E0D\u542B 0/O/1/I\uFF09");
      if (inv === ref.myCode)
        throw new Error("\u4E0D\u80FD\u4F7F\u7528\u81EA\u5DF1\u7684\u9080\u8BF7\u7801");
      return ref.claimedInviterCode = inv, this.state.tickets.soup = (this.state.tickets.soup || 0) + 2, this.addMutagen("shiny", 1), this.state.res.rna = (this.state.res.rna || 0) + 150, ref.myAckCode = exportReferralAck({
        inviterCode: inv,
        friendCode: ref.myCode,
        friendName,
        dateKey: today
      }), this.save(), {
        inviterCode: inv,
        ackCode: ref.myAckCode,
        rewards: { soupTickets: 2, shinyMutagen: 1, rna: 150 }
      };
    }
    redeemFriendAck(rawAckCode) {
      let ref = this.state.referral;
      if (ref.verifiedFriends.length >= MAX_VERIFIED_REFERRALS)
        throw new Error(`\u5DF2\u8FBE\u5355\u8D26\u53F7\u6838\u9500\u4E0A\u9650\uFF08${MAX_VERIFIED_REFERRALS} \u4F4D\u597D\u53CB\uFF09`);
      let ack = verifyReferralAck(rawAckCode, ref.myCode);
      if (ref.verifiedFriends.some((f) => f.friendCode === ack.friendCode))
        throw new Error(`\u597D\u53CB ${ack.friendName}\uFF08${ack.friendCode}\uFF09\u5DF2\u6838\u9500\u8FC7\uFF0C\u4E0D\u80FD\u91CD\u590D\u9886\u53D6`);
      ref.verifiedFriends.push({
        friendCode: ack.friendCode,
        friendName: ack.friendName,
        dateKey: ack.dateKey
      });
      let high = Math.max(1, this.getHighestUnlockedStage()), rewardPackId = high >= 4 ? "multicell" : high >= 3 ? "eukaryote" : high >= 2 ? "prokaryote" : "soup";
      this.state.tickets[rewardPackId] = (this.state.tickets[rewardPackId] || 0) + 1;
      let affIds = this.data.affinities.map((a) => a.id), rewardMutagen = affIds[(ref.verifiedFriends.length - 1) % affIds.length];
      return this.addMutagen(rewardMutagen, 1), this.save(), {
        friend: { friendCode: ack.friendCode, friendName: ack.friendName, dateKey: ack.dateKey },
        rewardPackId,
        rewardPackZh: this.packById[rewardPackId]?.zh || rewardPackId,
        rewardMutagen,
        verifiedCount: ref.verifiedFriends.length
      };
    }
    claimReferralMilestone(count) {
      let target = Number(count), def = REFERRAL_MILESTONES.find((m) => m.count === target);
      if (!def) throw new Error("\u672A\u77E5\u9080\u8BF7\u91CC\u7A0B\u7891");
      let ref = this.state.referral;
      if (ref.claimedMilestones.includes(def.count)) throw new Error("\u8BE5\u9080\u8BF7\u5956\u52B1\u5DF2\u9886\u53D6");
      if (ref.verifiedFriends.length < def.count) throw new Error(`\u9700\u5148\u6838\u9500 ${def.count} \u4F4D\u6709\u6548\u597D\u53CB`);
      this.state.tickets[def.packId] = (this.state.tickets[def.packId] || 0) + def.qty;
      for (let [mid, qty] of Object.entries(def.mutagens || {}))
        this.addMutagen(mid, qty);
      return ref.claimedMilestones.push(def.count), this.save(), def;
    }
  };
  function fmtNum(n) {
    if (!Number.isFinite(n)) return "0";
    let abs = Math.abs(n);
    if (abs < 1e3)
      return abs === 0 ? "0" : abs < 10 ? Number(n.toFixed(2)).toString() : abs < 100 ? Number(n.toFixed(1)).toString() : Math.floor(n).toString();
    let units = ["", "K", "M", "B", "T", "Qa"], u = 0, v = n;
    for (; Math.abs(v) >= 1e3 && u < units.length - 1; )
      v /= 1e3, u++;
    return v.toFixed(v >= 100 ? 0 : v >= 10 ? 1 : 2) + units[u];
  }
  function fmtDuration(ms) {
    let s = Math.max(0, Math.ceil(ms / 1e3)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
    return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}` : `${m}:${String(sec).padStart(2, "0")}`;
  }

  // audio.js
  var SoundFX = class {
    constructor() {
      this.ctx = null, this.enabled = !0, this._lastCrinkle = 0;
    }
    _ensure() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        let AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        this.ctx = new AC();
      }
      return this.ctx.state === "suspended" && this.ctx.resume().catch(() => {
      }), this.ctx;
    }
    tone(freq, dur = 0.14, type = "sine", gain = 0.12, delay = 0) {
      let ctx2 = this._ensure();
      if (!ctx2) return;
      let t = ctx2.currentTime + delay, osc = ctx2.createOscillator(), g = ctx2.createGain();
      osc.type = type, osc.frequency.setValueAtTime(freq, t), g.gain.setValueAtTime(1e-4, t), g.gain.exponentialRampToValueAtTime(gain, t + 0.015), g.gain.exponentialRampToValueAtTime(1e-4, t + dur), osc.connect(g), g.connect(ctx2.destination), osc.start(t), osc.stop(t + dur + 0.02);
    }
    click() {
      this.tone(520, 0.05, "triangle", 0.07);
    }
    // 短促高频带通噪声模拟铝箔封口撕裂摩擦声（55ms 节流）
    crinkle(progress = 0.5) {
      let now = performance.now();
      if (now - this._lastCrinkle < 55) return;
      this._lastCrinkle = now;
      let ctx2 = this._ensure();
      if (!ctx2) return;
      let len = Math.floor(ctx2.sampleRate * 0.045), buf = ctx2.createBuffer(1, len, ctx2.sampleRate), data = buf.getChannelData(0);
      for (let i = 0; i < len; i++)
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.3);
      let src = ctx2.createBufferSource();
      src.buffer = buf;
      let filter = ctx2.createBiquadFilter();
      filter.type = "bandpass";
      let clamped = Math.max(0, Math.min(1, progress));
      filter.frequency.setValueAtTime(2400 + clamped * 3200, ctx2.currentTime), filter.Q.value = 2.6;
      let g = ctx2.createGain();
      g.gain.setValueAtTime(0.08 + clamped * 0.05, ctx2.currentTime), g.gain.exponentialRampToValueAtTime(1e-3, ctx2.currentTime + 0.045), src.connect(filter), filter.connect(g), g.connect(ctx2.destination), src.start();
    }
    tear() {
      let ctx2 = this._ensure();
      if (!ctx2) return;
      let len = Math.floor(ctx2.sampleRate * 0.28), buf = ctx2.createBuffer(1, len, ctx2.sampleRate), data = buf.getChannelData(0);
      for (let i = 0; i < len; i++)
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 0.7);
      let src = ctx2.createBufferSource();
      src.buffer = buf;
      let filter = ctx2.createBiquadFilter();
      filter.type = "bandpass", filter.frequency.setValueAtTime(2200, ctx2.currentTime), filter.frequency.exponentialRampToValueAtTime(4800, ctx2.currentTime + 0.25), filter.Q.value = 1.4;
      let g = ctx2.createGain();
      g.gain.setValueAtTime(0.18, ctx2.currentTime), g.gain.exponentialRampToValueAtTime(1e-3, ctx2.currentTime + 0.28), src.connect(filter), filter.connect(g), g.connect(ctx2.destination), src.start(), this.tone(330, 0.22, "sine", 0.09, 0.06), this.tone(660, 0.26, "triangle", 0.09, 0.14);
    }
    flip(stage = 1, variant = "normal") {
      let base = 340 + stage * 52;
      this.tone(base, 0.11, "triangle", 0.09), (stage >= 4 || variant !== "normal") && (this.tone(base * 1.25, 0.18, "sine", 0.11, 0.07), this.tone(base * 1.5, 0.28, "sine", 0.12, 0.14)), (stage >= 5 || variant === "mutant" || variant === "primal") && this.tone(base * 2, 0.36, "triangle", 0.11, 0.21), (variant === "primal" || stage >= 6) && [587.3, 784, 987.8, 1174.7, 1568].forEach((freq, i) => {
        this.tone(freq, 0.28, i === 4 ? "triangle" : "sine", 0.085, 0.09 + i * 0.055);
      });
    }
    evolve(stage = 2) {
      let notes = [261.6, 329.6, 392, 523.3, 659.3], mult = 1 + Math.min(stage, 10) * 0.04;
      notes.forEach((n, i) => {
        this.tone(n * mult, 0.26, i === notes.length - 1 ? "triangle" : "sine", 0.11, i * 0.065);
      });
    }
    // 清脆上升大三和弦：里程碑达成/领取
    milestone() {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        this.tone(freq, i === 3 ? 0.42 : 0.22, "triangle", 0.105, i * 0.07);
      });
    }
    // 晶体提纯双音
    recycle() {
      this.tone(880, 0.12, "sine", 0.085, 0), this.tone(1318.5, 0.2, "triangle", 0.08, 0.065);
    }
    // 稀有卡升空烟花炸裂声（空气爆响 + 晶铃散落）
    firework(intensity = 1) {
      let ctx2 = this._ensure();
      if (!ctx2) return;
      let len = Math.floor(ctx2.sampleRate * 0.26), buf = ctx2.createBuffer(1, len, ctx2.sampleRate), data = buf.getChannelData(0);
      for (let i = 0; i < len; i++)
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2);
      let src = ctx2.createBufferSource();
      src.buffer = buf;
      let filter = ctx2.createBiquadFilter();
      filter.type = "lowpass", filter.frequency.setValueAtTime(900 + intensity * 400, ctx2.currentTime), filter.frequency.exponentialRampToValueAtTime(180, ctx2.currentTime + 0.25);
      let g = ctx2.createGain();
      g.gain.setValueAtTime(Math.min(0.24, 0.14 * intensity), ctx2.currentTime), g.gain.exponentialRampToValueAtTime(1e-3, ctx2.currentTime + 0.26), src.connect(filter), filter.connect(g), g.connect(ctx2.destination), src.start(), [1046.5, 1318.5, 1568, 2093].forEach((f, idx) => {
        this.tone(f * (0.98 + Math.random() * 0.05), 0.22, "sine", 0.045, 0.03 + idx * 0.035);
      });
    }
    // UR/LR/AR/GR 重低音降临震撼音效
    epicDrop(level = 1) {
      let ctx2 = this._ensure();
      if (!ctx2) return;
      let t = ctx2.currentTime, bass = ctx2.createOscillator(), bg = ctx2.createGain();
      bass.type = "sine", bass.frequency.setValueAtTime(level >= 2 ? 148 : 130, t), bass.frequency.exponentialRampToValueAtTime(34, t + 0.44), bg.gain.setValueAtTime(1e-3, t), bg.gain.exponentialRampToValueAtTime(level >= 2 ? 0.28 : 0.21, t + 0.02), bg.gain.exponentialRampToValueAtTime(1e-3, t + 0.48), bass.connect(bg), bg.connect(ctx2.destination), bass.start(t), bass.stop(t + 0.5), (level >= 2 ? [523.25, 659.25, 783.99, 1046.5, 1318.5] : [440, 554.37, 659.25, 880]).forEach((f, i) => {
        this.tone(f, 0.46, i % 2 === 0 ? "triangle" : "sine", level >= 2 ? 0.095 : 0.075, 0.05 + i * 0.045);
      });
    }
    // 顶阶 XR / SG / 原初 ×30 宇宙超新星蓄力与炸裂音效
    cosmicDrop() {
      let ctx2 = this._ensure();
      if (!ctx2) return;
      let t = ctx2.currentTime, rise = ctx2.createOscillator(), rg = ctx2.createGain();
      rise.type = "sawtooth", rise.frequency.setValueAtTime(180, t), rise.frequency.exponentialRampToValueAtTime(720, t + 0.24);
      let rf = ctx2.createBiquadFilter();
      rf.type = "lowpass", rf.frequency.setValueAtTime(600, t), rf.frequency.exponentialRampToValueAtTime(2800, t + 0.24), rg.gain.setValueAtTime(1e-3, t), rg.gain.exponentialRampToValueAtTime(0.11, t + 0.22), rg.gain.exponentialRampToValueAtTime(1e-3, t + 0.26), rise.connect(rf), rf.connect(rg), rg.connect(ctx2.destination), rise.start(t), rise.stop(t + 0.27);
      let boomT = t + 0.24, bass = ctx2.createOscillator(), bg = ctx2.createGain();
      bass.type = "sine", bass.frequency.setValueAtTime(155, boomT), bass.frequency.exponentialRampToValueAtTime(28, boomT + 0.72), bg.gain.setValueAtTime(1e-3, boomT), bg.gain.exponentialRampToValueAtTime(0.32, boomT + 0.02), bg.gain.exponentialRampToValueAtTime(1e-3, boomT + 0.78), bass.connect(bg), bg.connect(ctx2.destination), bass.start(boomT), bass.stop(boomT + 0.8), [523.25, 659.25, 783.99, 987.77, 1174.66, 1567.98, 2093].forEach((f, i) => {
        this.tone(f, 0.58, i >= 4 ? "sine" : "triangle", 0.085, 0.26 + i * 0.055);
      });
    }
  }, sfx = new SoundFX();

  // fx.js
  var canvas = null, ctx = null, rafId = null, particles = [], shockwaves = [], rockets = [], confetti = [], beams = [], bolts = [], timers = /* @__PURE__ */ new Set(), MAX_PARTICLES = 560, MAX_ROCKETS = 14, MAX_CONFETTI = 130, MAX_BEAMS = 3, MAX_BOLTS = 16, SHAKE_CLASSES = ["shake-soft", "shake-heavy", "shake-quake", "shake-cosmic", "epic-flash", "mythic-flash", "cosmic-flash", "epic-shake"];
  function getPullTier(stage = 1, variant = "normal") {
    return variant === "primal" || stage >= 9 ? 5 : stage >= 6 ? 4 : stage >= 5 || variant === "mutant" ? 3 : stage >= 4 || variant === "shiny" ? 2 : stage >= 3 ? 1 : 0;
  }
  function isTextMode() {
    return typeof document < "u" && document.documentElement?.dataset?.textMode === "1";
  }
  function prefersReducedMotion() {
    try {
      return typeof window < "u" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    } catch {
      return !1;
    }
  }
  function vibratePattern(pattern) {
    if (!isTextMode() && !(typeof navigator > "u" || typeof navigator.vibrate != "function"))
      try {
        navigator.vibrate(pattern);
      } catch {
      }
  }
  function removeFlashOverlays() {
    typeof document > "u" || document.querySelectorAll(".fx-screen-flash").forEach((el) => el.remove());
  }
  function clearAllFx() {
    for (let id of timers) clearTimeout(id);
    if (timers.clear(), particles.length = 0, shockwaves.length = 0, rockets.length = 0, confetti.length = 0, beams.length = 0, bolts.length = 0, rafId && (cancelAnimationFrame(rafId), rafId = null), ctx && canvas && ctx.clearRect(0, 0, window.innerWidth, window.innerHeight), removeFlashOverlays(), typeof document < "u") {
      for (let id of ["stageModal", "detailModal", "mainView", "evolveGameRoot"]) {
        let el = document.getElementById(id);
        el && el.classList.remove(...SHAKE_CLASSES);
      }
      let innerDetail = document.querySelector("#detailModal > div");
      innerDetail && innerDetail.classList.remove(...SHAKE_CLASSES);
    }
    vibratePattern(0);
  }
  function pushParticle(p) {
    particles.length >= MAX_PARTICLES && particles.shift(), particles.push(p);
  }
  function ensureCanvas() {
    if (canvas && ctx) return !0;
    if (typeof document > "u" || (canvas = document.getElementById("fxCanvas"), !canvas) || (ctx = canvas.getContext("2d"), !ctx)) return !1;
    let resize = () => {
      let dpr = Math.min(window.devicePixelRatio || 1, 1.5), w = window.innerWidth, h = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr)), canvas.height = Math.max(1, Math.floor(h * dpr)), canvas.style.width = w + "px", canvas.style.height = h + "px", ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    return resize(), window.addEventListener("resize", resize), !0;
  }
  function ensureLoop() {
    rafId || (rafId = requestAnimationFrame(tickAll));
  }
  function scheduleFx(fn, ms) {
    let id = setTimeout(() => {
      timers.delete(id), isTextMode() || fn();
    }, ms);
    timers.add(id);
  }
  function spawnScreenFlash(kind) {
    if (isTextMode() || typeof document > "u") return;
    removeFlashOverlays();
    let el = document.createElement("div");
    el.className = `fx-screen-flash ${kind}`, document.body.appendChild(el), scheduleFx(() => el.remove(), kind === "cosmic" ? 1150 : 780);
  }
  function triggerScreenShake(tier = 1) {
    if (isTextMode() || typeof document > "u" || tier < 2) return;
    let reduced = prefersReducedMotion(), stageOverlay = document.getElementById("stageOverlay"), detailOverlay = document.getElementById("detailOverlay"), stageVisible = stageOverlay && !stageOverlay.classList.contains("hidden"), detailVisible = detailOverlay && !detailOverlay.classList.contains("hidden"), target = stageVisible ? document.getElementById("stageModal") : detailVisible ? document.querySelector("#detailModal > div") || document.getElementById("detailModal") : document.getElementById("mainView"), applyClass = (el, cls, ms) => {
      !el || !cls.length || (el.classList.remove(...SHAKE_CLASSES), el.offsetWidth, el.classList.add(...cls), scheduleFx(() => el.classList.remove(...cls), ms));
    };
    tier === 2 ? applyClass(target, reduced ? ["epic-flash"] : ["shake-soft", "epic-flash"], 460) : tier === 3 ? applyClass(target, reduced ? ["epic-flash"] : ["shake-heavy", "epic-flash"], 640) : tier === 4 ? (applyClass(target, reduced ? ["mythic-flash"] : ["shake-quake", "mythic-flash"], 880), spawnScreenFlash("mythic")) : (applyClass(target, reduced ? ["cosmic-flash"] : ["shake-cosmic", "cosmic-flash"], 1200), spawnScreenFlash("cosmic"));
  }
  function spawnGodBeams(x, y, palette, { rayCount = 12, radius = 340, life = 1, decay = 0.015, rotSpeed = 8e-3 } = {}) {
    beams.length >= MAX_BEAMS && beams.shift(), beams.push({
      x,
      y,
      rayCount,
      radius,
      angle: Math.random() * Math.PI * 2,
      rotSpeed,
      palette,
      life,
      decay
    }), ensureLoop();
  }
  function spawnLightningBolts(cx, cy, palette, count = 8, radius = 260) {
    for (let i = 0; i < count; i++) {
      bolts.length >= MAX_BOLTS && bolts.shift();
      let baseAngle = Math.PI * 2 * i / count + (Math.random() - 0.5) * 0.35, len = radius * (0.72 + Math.random() * 0.58), segs = 7 + Math.floor(Math.random() * 4), pts = [{ x: cx, y: cy }], nx = -Math.sin(baseAngle), ny = Math.cos(baseAngle);
      for (let s = 1; s <= segs; s++) {
        let t = s / segs, jitter = s === segs ? 0 : (Math.random() - 0.5) * 44 * (1 - t * 0.35);
        pts.push({
          x: cx + Math.cos(baseAngle) * len * t + nx * jitter,
          y: cy + Math.sin(baseAngle) * len * t + ny * jitter
        });
      }
      bolts.push({
        pts,
        color: palette[i % palette.length] || "#fde68a",
        life: 1,
        decay: 0.048 + Math.random() * 0.025,
        width: 2.2 + Math.random() * 1.4
      });
    }
    ensureLoop();
  }
  function spawnImplosion(cx, cy, palette, count = 42, startRadius = 210) {
    for (let i = 0; i < count; i++) {
      let a = Math.PI * 2 * i / count + (Math.random() - 0.5) * 0.16, r = startRadius * (0.75 + Math.random() * 0.55);
      pushParticle({
        x: cx + Math.cos(a) * r,
        y: cy + Math.sin(a) * r,
        vx: 0,
        vy: 0,
        targetX: cx,
        targetY: cy,
        implode: !0,
        gravity: 0,
        size: 2.8 + Math.random() * 2.2,
        color: palette[i % palette.length],
        life: 1,
        decay: 0.055,
        glow: 16,
        shape: "diamond",
        twinkle: !0,
        trail: []
      });
    }
    ensureLoop();
  }
  function spawnFireworkBurst(x, y, palette, size = 1, onBurst = null) {
    onBurst && onBurst();
    let outerCount = Math.round(34 * size), innerCount = Math.round(16 * size);
    for (let i = 0; i < outerCount; i++) {
      let a = Math.PI * 2 * i / outerCount + (Math.random() - 0.5) * 0.14, sp = (4.8 + Math.random() * 2.4) * size;
      pushParticle({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        gravity: 0.085,
        size: 3.4 + Math.random() * 2,
        color: palette[i % palette.length],
        life: 1,
        decay: 0.012 + Math.random() * 8e-3,
        glow: 15,
        shape: "spark",
        twinkle: Math.random() < 0.48,
        trail: []
      });
    }
    for (let i = 0; i < innerCount; i++) {
      let a = Math.random() * Math.PI * 2, sp = (1.9 + Math.random() * 2.5) * size;
      pushParticle({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        gravity: 0.055,
        size: 2.8 + Math.random() * 1.4,
        color: "#ffffff",
        life: 1,
        decay: 0.017 + Math.random() * 0.01,
        glow: 18,
        shape: "diamond",
        twinkle: !0,
        trail: []
      });
    }
    shockwaves.push({
      x,
      y,
      r: 10,
      maxR: 130 * size,
      color: palette[0] || "#fde68a",
      life: 1,
      width: 3.4
    });
  }
  function tickAll() {
    if (!ctx || !canvas) {
      rafId = null;
      return;
    }
    let w = window.innerWidth, h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);
    for (let i = beams.length - 1; i >= 0; i--) {
      let b = beams[i];
      if (b.life -= b.decay, b.life <= 0) {
        beams.splice(i, 1);
        continue;
      }
      b.angle += b.rotSpeed;
      let curRadius = b.radius * (0.72 + (1 - b.life) * 0.38);
      ctx.save(), ctx.globalCompositeOperation = "lighter", ctx.translate(b.x, b.y), ctx.rotate(b.angle);
      let halfSpread = Math.PI / b.rayCount * 0.42;
      for (let r = 0; r < b.rayCount; r++) {
        let a = Math.PI * 2 * r / b.rayCount, col = b.palette[r % b.palette.length] || "#fde68a", grad = ctx.createRadialGradient(0, 0, 8, 0, 0, curRadius);
        grad.addColorStop(0, col), grad.addColorStop(0.38, col), grad.addColorStop(1, "rgba(255,255,255,0)"), ctx.globalAlpha = Math.max(0, b.life * (r % 2 === 0 ? 0.32 : 0.2)), ctx.fillStyle = grad, ctx.beginPath(), ctx.moveTo(0, 0), ctx.arc(0, 0, curRadius, a - halfSpread, a + halfSpread), ctx.closePath(), ctx.fill();
      }
      ctx.restore();
    }
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      let sw = shockwaves[i];
      if (sw.life -= 0.028, sw.life <= 0) {
        shockwaves.splice(i, 1);
        continue;
      }
      sw.r += (sw.maxR - sw.r) * 0.16, ctx.save(), ctx.globalAlpha = Math.max(0, sw.life * 0.84), ctx.strokeStyle = sw.color, ctx.lineWidth = sw.width * sw.life, ctx.shadowColor = sw.color, ctx.shadowBlur = 18, ctx.beginPath(), ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2), ctx.stroke(), ctx.restore();
    }
    for (let i = bolts.length - 1; i >= 0; i--) {
      let bt = bolts[i];
      if (bt.life -= bt.decay, bt.life <= 0) {
        bolts.splice(i, 1);
        continue;
      }
      ctx.save(), ctx.globalCompositeOperation = "lighter", ctx.lineCap = "round", ctx.lineJoin = "round", ctx.globalAlpha = Math.max(0, bt.life), ctx.strokeStyle = bt.color, ctx.lineWidth = bt.width * 2.1 * bt.life, ctx.shadowColor = bt.color, ctx.shadowBlur = 20, ctx.beginPath(), ctx.moveTo(bt.pts[0].x, bt.pts[0].y);
      for (let s = 1; s < bt.pts.length; s++) ctx.lineTo(bt.pts[s].x, bt.pts[s].y);
      ctx.stroke(), ctx.strokeStyle = "#ffffff", ctx.lineWidth = Math.max(0.8, bt.width * 0.65 * bt.life), ctx.shadowBlur = 6, ctx.stroke(), ctx.restore();
    }
    for (let i = rockets.length - 1; i >= 0; i--) {
      let rk = rockets[i];
      rk.x += rk.vx, rk.y += rk.vy, rk.life++, rk.life % 2 === 0 && pushParticle({
        x: rk.x + (Math.random() - 0.5) * 3,
        y: rk.y + 4,
        vx: (Math.random() - 0.5) * 0.6,
        vy: 1.2 + Math.random() * 0.8,
        gravity: 0.04,
        size: 2.3,
        color: "#fde68a",
        life: 0.75,
        decay: 0.045,
        glow: 8,
        shape: "circle"
      }), ctx.save(), ctx.fillStyle = "#ffffff", ctx.shadowColor = rk.colors[0], ctx.shadowBlur = 14, ctx.beginPath(), ctx.arc(rk.x, rk.y, 3.3, 0, Math.PI * 2), ctx.fill(), ctx.restore(), (rk.y <= rk.targetY || rk.life >= rk.maxLife) && (spawnFireworkBurst(rk.x, rk.y, rk.colors, rk.size, rk.onBurst), rockets.splice(i, 1));
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      let p = particles[i];
      if (p.life -= p.decay, p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      p.trail && (p.trail.push({ x: p.x, y: p.y }), p.trail.length > 5 && p.trail.shift()), p.implode ? (p.x += (p.targetX - p.x) * 0.19, p.y += (p.targetY - p.y) * 0.19) : (p.vy += p.gravity, p.vx *= 0.975, p.vy *= 0.975, p.x += p.vx, p.y += p.vy);
      let flicker = p.twinkle ? 0.55 + Math.random() * 0.5 : 1, alpha = Math.max(0, Math.min(1, p.life * flicker));
      if (p.trail && p.trail.length >= 2) {
        ctx.save(), ctx.strokeStyle = p.color, ctx.lineWidth = Math.max(1, p.size * 0.48 * p.life), ctx.globalAlpha = alpha * 0.48, ctx.beginPath(), ctx.moveTo(p.trail[0].x, p.trail[0].y);
        for (let t = 1; t < p.trail.length; t++) ctx.lineTo(p.trail[t].x, p.trail[t].y);
        ctx.lineTo(p.x, p.y), ctx.stroke(), ctx.restore();
      }
      if (ctx.save(), ctx.globalAlpha = alpha, ctx.fillStyle = p.color, ctx.shadowColor = p.color, ctx.shadowBlur = p.glow, ctx.beginPath(), p.shape === "diamond") {
        let r = p.size * (0.45 + 0.55 * p.life);
        ctx.moveTo(p.x, p.y - r), ctx.lineTo(p.x + r * 0.75, p.y), ctx.lineTo(p.x, p.y + r), ctx.lineTo(p.x - r * 0.75, p.y), ctx.closePath();
      } else
        ctx.arc(p.x, p.y, p.size * (0.35 + 0.65 * p.life), 0, Math.PI * 2);
      ctx.fill(), ctx.restore();
    }
    for (let i = confetti.length - 1; i >= 0; i--) {
      let cf = confetti[i];
      if (cf.life -= cf.decay, cf.life <= 0 || cf.y > h + 30) {
        confetti.splice(i, 1);
        continue;
      }
      cf.vx += Math.sin(cf.phase + cf.y * 0.03) * 0.06, cf.vx *= 0.98, cf.x += cf.vx, cf.y += cf.vy, cf.rot += cf.rotSpd, ctx.save(), ctx.translate(cf.x, cf.y), ctx.rotate(cf.rot), ctx.globalAlpha = Math.max(0, Math.min(1, cf.life)), ctx.fillStyle = cf.color, ctx.fillRect(-cf.w / 2, -cf.h / 2, cf.w, cf.h * Math.abs(Math.cos(cf.rot * 1.4))), ctx.restore();
    }
    particles.length > 0 || shockwaves.length > 0 || rockets.length > 0 || confetti.length > 0 || beams.length > 0 || bolts.length > 0 ? rafId = requestAnimationFrame(tickAll) : (ctx.clearRect(0, 0, w, h), rafId = null);
  }
  function burstParticles(x, y, opts = {}) {
    if (isTextMode() || !ensureCanvas()) return;
    let {
      color = ["#38bdf8", "#fbbf24", "#ffffff"],
      count = 28,
      speed = 4.8,
      spread = Math.PI * 2,
      angle = -Math.PI / 2,
      gravity = 0.11,
      size = 4.2,
      decay = 0.018,
      glow = 10
    } = opts, palette = Array.isArray(color) ? color : [color];
    for (let i = 0; i < count; i++) {
      let a = spread >= Math.PI * 2 ? Math.random() * Math.PI * 2 : angle + (Math.random() - 0.5) * spread, sp = speed * (0.35 + Math.random() * 0.9);
      pushParticle({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        gravity,
        size: size * (0.65 + Math.random() * 0.75),
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 1,
        decay: decay * (0.72 + Math.random() * 0.65),
        glow,
        shape: Math.random() > 0.45 ? "diamond" : "circle"
      });
    }
    ensureLoop();
  }
  function burstElement(el, opts = {}) {
    if (isTextMode() || !el || typeof el.getBoundingClientRect != "function") return;
    let r = el.getBoundingClientRect();
    burstParticles(r.left + r.width / 2, r.top + r.height / 2, opts);
  }
  function launchFirework(targetX, targetY, colors, { startX = null, size = 1, onBurst = null } = {}) {
    if (isTextMode() || !ensureCanvas()) return;
    let palette = Array.isArray(colors) && colors.length ? colors : ["#fbbf24", "#38bdf8", "#f472b6", "#ffffff"], sx = startX ?? targetX + (Math.random() - 0.5) * 90, sy = window.innerHeight + 10, frames = Math.max(16, Math.min(32, Math.round((sy - targetY) / 20)));
    rockets.length >= MAX_ROCKETS && rockets.shift(), rockets.push({
      x: sx,
      y: sy,
      vx: (targetX - sx) / frames,
      vy: (targetY - sy) / frames,
      targetY,
      life: 0,
      maxLife: frames + 4,
      colors: palette,
      size,
      onBurst
    }), ensureLoop();
  }
  function spawnConfettiRain(count, palette) {
    let w = window.innerWidth;
    for (let i = 0; i < count; i++)
      confetti.length >= MAX_CONFETTI && confetti.shift(), confetti.push({
        x: Math.random() * w,
        y: -15 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 2.4,
        vy: 2.3 + Math.random() * 3,
        w: 6 + Math.random() * 5.5,
        h: 9 + Math.random() * 6.5,
        rot: Math.random() * Math.PI * 2,
        rotSpd: (Math.random() - 0.5) * 0.24,
        phase: Math.random() * Math.PI * 2,
        color: palette[i % palette.length],
        life: 1,
        decay: 4e-3 + Math.random() * 3e-3
      });
    ensureLoop();
  }
  function celebrateRarePull(elOrPoint, { stage = 1, variant = "normal", color = "#38bdf8", onBurst = null, onDrop = null } = {}) {
    if (isTextMode() || !ensureCanvas()) return;
    let tier = getPullTier(stage, variant);
    if (tier <= 0) return;
    let cx = window.innerWidth / 2, cy = window.innerHeight * 0.44;
    if (elOrPoint?.getBoundingClientRect) {
      let r = elOrPoint.getBoundingClientRect();
      cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    } else elOrPoint && Number.isFinite(elOrPoint.x) && (cx = elOrPoint.x, cy = elOrPoint.y);
    let w = window.innerWidth, h = window.innerHeight, beamScale = w <= 560 ? 0.68 : 1, palette = tier >= 5 ? ["#fbbf24", "#f43f5e", "#38bdf8", "#34d399", "#c084fc", "#fde68a", "#ffffff"] : tier === 4 ? ["#fbbf24", "#fb923c", "#f43f5e", "#fde68a", "#ffffff"] : variant === "mutant" ? ["#c084fc", "#34d399", "#f472b6", "#ffffff"] : tier === 3 ? [color, "#fbbf24", "#f472b6", "#ffffff"] : variant === "shiny" ? ["#38bdf8", "#818cf8", "#e0f2fe", "#ffffff"] : [color, "#fde68a", "#ffffff"];
    if (tier === 1) {
      shockwaves.push({ x: cx, y: cy, r: 12, maxR: 118, color: palette[0], life: 1, width: 3 }), burstParticles(cx, cy, { color: palette, count: 36, speed: 5.5, size: 4.3, gravity: 0.08 }), vibratePattern(18);
      return;
    }
    if (tier === 2) {
      shockwaves.push({ x: cx, y: cy, r: 14, maxR: 170, color: palette[0], life: 1, width: 3.4 }), scheduleFx(() => shockwaves.push({ x: cx, y: cy, r: 14, maxR: 210, color: "#fde68a", life: 0.92, width: 2.8 }), 170), spawnGodBeams(cx, cy, palette, { rayCount: 8, radius: 260 * beamScale, decay: 0.019, rotSpeed: 8e-3 }), burstParticles(cx, cy, { color: palette, count: 48, speed: 6, size: 4.5, gravity: 0.08 }), launchFirework(w * 0.25, h * 0.27, palette, { size: 0.95, onBurst }), scheduleFx(() => launchFirework(w * 0.75, h * 0.24, palette, { size: 0.95, onBurst }), 210), spawnConfettiRain(36, palette), triggerScreenShake(2), vibratePattern([25, 30, 35]);
      return;
    }
    if (tier === 3) {
      onDrop && onDrop(1), shockwaves.push({ x: cx, y: cy, r: 16, maxR: 230, color: palette[0], life: 1, width: 4.2 }), scheduleFx(() => shockwaves.push({ x: cx, y: cy, r: 16, maxR: 290, color: "#fde68a", life: 0.95, width: 3.4 }), 140), scheduleFx(() => shockwaves.push({ x: cx, y: cy, r: 16, maxR: 350, color: palette[1] || "#ffffff", life: 0.9, width: 2.8 }), 300), spawnGodBeams(cx, cy, palette, { rayCount: 12, radius: 340 * beamScale, decay: 0.015, rotSpeed: 0.011 }), burstParticles(cx, cy, { color: palette, count: 72, speed: 7.4, size: 5.2, gravity: 0.075 });
      for (let i = 0; i < 4; i++)
        scheduleFx(() => {
          let tx = w * (0.16 + 0.22 * i + (Math.random() - 0.5) * 0.06), ty = h * (0.16 + Math.random() * 0.22);
          launchFirework(tx, ty, palette, { size: 1.06, onBurst });
        }, i * 170);
      spawnConfettiRain(65, palette), triggerScreenShake(3), vibratePattern([40, 35, 65, 35, 90]);
      return;
    }
    if (tier === 4) {
      onDrop && onDrop(2), triggerScreenShake(4), vibratePattern([55, 30, 80, 30, 120, 40, 60]), spawnGodBeams(cx, cy, palette, { rayCount: 18, radius: 440 * beamScale, decay: 0.012, rotSpeed: 0.015 }), spawnLightningBolts(cx, cy, palette, 8, 250 * beamScale), burstParticles(cx, cy, { color: palette, count: 95, speed: 8.6, size: 5.5, gravity: 0.072, glow: 14 });
      for (let k = 0; k < 5; k++)
        scheduleFx(() => {
          shockwaves.push({ x: cx, y: cy, r: 16, maxR: (220 + k * 60) * beamScale, color: palette[k % palette.length], life: 1, width: 4.5 - k * 0.45 });
        }, k * 110);
      for (let i = 0; i < 6; i++)
        scheduleFx(() => {
          let tx = w * (0.14 + 0.144 * i + (Math.random() - 0.5) * 0.05), ty = h * (0.14 + i % 2 * 0.14 + Math.random() * 0.06);
          launchFirework(tx, ty, palette, { size: 1.18, onBurst });
        }, i * 160);
      spawnConfettiRain(95, palette);
      return;
    }
    onDrop && onDrop(3), spawnImplosion(cx, cy, palette, 42, 220 * beamScale), vibratePattern([35, 30, 50, 30, 90, 40, 140, 45, 80, 40, 120]), scheduleFx(() => {
      triggerScreenShake(5), spawnGodBeams(cx, cy, palette, { rayCount: 24, radius: 560 * beamScale, decay: 95e-4, rotSpeed: 0.018 }), spawnLightningBolts(cx, cy, palette, 10, 320 * beamScale), scheduleFx(() => spawnLightningBolts(cx, cy, ["#ffffff", "#fde68a", "#38bdf8", "#f43f5e"], 6, 360 * beamScale), 260), burstParticles(cx, cy, { color: palette, count: 120, speed: 9.8, size: 6, gravity: 0.065, glow: 18, decay: 0.012 });
      for (let k = 0; k < 6; k++)
        scheduleFx(() => {
          shockwaves.push({
            x: cx,
            y: cy,
            r: 18,
            maxR: (260 + k * 70) * beamScale,
            color: palette[k % palette.length],
            life: 1,
            width: 5.2 - k * 0.45
          });
        }, k * 105);
      [0.16, 0.36, 0.64, 0.84].forEach((xr, i) => {
        scheduleFx(() => launchFirework(w * xr, h * (0.18 + i % 2 * 0.1), palette, { size: 1.28, onBurst }), i * 110);
      }), [0.24, 0.5, 0.76].forEach((xr, i) => {
        scheduleFx(() => launchFirework(w * xr, h * (0.15 + (i === 1 ? -0.02 : 0.09)), palette, { size: 1.38, onBurst }), 420 + i * 130);
      }), [0.18, 0.5, 0.82].forEach((xr, i) => {
        scheduleFx(() => launchFirework(w * xr, h * (0.2 + (i === 1 ? -0.05 : 0.05)), palette, { size: 1.45, onBurst }), 860 + i * 140);
      }), spawnConfettiRain(125, palette);
    }, 240);
  }
  var tiltBound = !1, activeTiltCard = null;
  function resetTilt(card) {
    card && (card.style.removeProperty("--rx"), card.style.removeProperty("--ry"), card.style.removeProperty("--mx"), card.style.removeProperty("--my"), card.classList.remove("tilting"));
  }
  function attachCardTilt(root = document) {
    if (tiltBound) return;
    tiltBound = !0;
    let tiltRaf = null, pendingTilt = null, flushTilt = () => {
      if (tiltRaf = null, !pendingTilt) return;
      let { card, clientX, clientY } = pendingTilt;
      if (pendingTilt = null, activeTiltCard && activeTiltCard !== card && (resetTilt(activeTiltCard), activeTiltCard = null), !card || !card.isConnected) return;
      activeTiltCard = card;
      let rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      let px = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width)), py = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height)), rx = (0.5 - py) * 22, ry = (px - 0.5) * 26;
      card.style.setProperty("--rx", `${rx.toFixed(2)}deg`), card.style.setProperty("--ry", `${ry.toFixed(2)}deg`), card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`), card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`), card.classList.add("tilting");
    };
    root.addEventListener("pointermove", (e) => {
      if (isTextMode()) {
        activeTiltCard && (resetTilt(activeTiltCard), activeTiltCard = null);
        return;
      }
      let card = e.target && e.target.closest ? e.target.closest(".tcg-card.tiltable") : null;
      if (!card) {
        activeTiltCard && (resetTilt(activeTiltCard), activeTiltCard = null), pendingTilt = null;
        return;
      }
      pendingTilt = { card, clientX: e.clientX, clientY: e.clientY }, tiltRaf || (tiltRaf = requestAnimationFrame(flushTilt));
    }, { passive: !0 }), root.addEventListener("pointerleave", () => {
      activeTiltCard && (resetTilt(activeTiltCard), activeTiltCard = null);
    }), root.addEventListener("pointerout", (e) => {
      activeTiltCard && (!e.relatedTarget || !activeTiltCard.contains(e.relatedTarget)) && (resetTilt(activeTiltCard), activeTiltCard = null);
    }, { passive: !0 });
  }
  function spawnFloatText(x, y, text, color = "#fbbf24") {
    if (isTextMode()) return;
    let el = document.createElement("div");
    el.className = "float-text", el.textContent = text, el.style.left = `${x}px`, el.style.top = `${y}px`, el.style.color = color, document.body.appendChild(el), setTimeout(() => el.remove(), 760);
  }

  // account.js
  var ACCOUNTS_KEY = "evolve_cards_accounts_v1", SESSION_KEY = "evolve_cards_session_v1", GUEST_SAVE_KEY = "evolve_cards_save_v2", AVATAR_CHOICES = ["\u{1F9EA}", "\u{1F9A0}", "\u{1F52C}", "\u{1FAB8}", "\u{1F990}", "\u{1F996}", "\u{1F525}", "\u{1F3D9}\uFE0F", "\u{1F6F8}", "\u2726"], USERNAME_RE = /^[a-zA-Z0-9_\u4e00-\u9fa5]{3,16}$/;
  function randomHex(bytes = 12) {
    let arr = new Uint8Array(bytes);
    if (globalThis.crypto?.getRandomValues)
      globalThis.crypto.getRandomValues(arr);
    else
      for (let i = 0; i < bytes; i++) arr[i] = Math.floor(Math.random() * 256);
    return Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("");
  }
  function fallbackDigestHex(text) {
    let h1 = 3735928559 ^ text.length, h2 = 1103547991 ^ text.length, h3 = 461845907 ^ text.length, h4 = 2246822507 ^ text.length;
    for (let i = 0; i < text.length; i++) {
      let ch = text.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761), h2 = Math.imul(h2 ^ ch, 1597334677), h3 = Math.imul(h3 ^ ch, 2246822507), h4 = Math.imul(h4 ^ ch, 3266489909);
    }
    let mix = (h) => ((h ^ h >>> 16) >>> 0).toString(16).padStart(8, "0");
    return mix(h1) + mix(h2) + mix(h3) + mix(h4) + mix(h1 ^ h3) + mix(h2 ^ h4) + mix(h1 ^ h4) + mix(h2 ^ h3);
  }
  async function hashPassword(salt, password) {
    let input = `${salt}:${password}`;
    if (globalThis.crypto?.subtle && typeof TextEncoder < "u") {
      let data = new TextEncoder().encode(input), buf = await globalThis.crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
    }
    return fallbackDigestHex(input);
  }
  function fnvChecksum(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++)
      h ^= str.charCodeAt(i), h = Math.imul(h, 16777619);
    return (h >>> 0).toString(36).toUpperCase().padStart(7, "0");
  }
  function utf8ToBase64(str) {
    if (typeof TextEncoder < "u" && typeof btoa == "function") {
      let bytes = new TextEncoder().encode(str), bin = "";
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return btoa(bin);
    }
    return Buffer.from(str, "utf8").toString("base64");
  }
  function base64ToUtf8(b64) {
    if (typeof TextDecoder < "u" && typeof atob == "function") {
      let bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder().decode(bytes);
    }
    return Buffer.from(b64, "base64").toString("utf8");
  }
  function sanitizeAccount(acc) {
    if (!acc) return null;
    let { salt, passHash, ...safe } = acc;
    return safe;
  }
  var AccountManager = class {
    constructor() {
      this._accounts = this._readJson(ACCOUNTS_KEY, {}), this._session = this._readJson(SESSION_KEY, null);
    }
    _readJson(key, fallback) {
      try {
        let raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) ?? fallback : fallback;
      } catch {
        return fallback;
      }
    }
    _writeJson(key, val) {
      try {
        val === null ? localStorage.removeItem(key) : localStorage.setItem(key, JSON.stringify(val));
      } catch {
      }
    }
    getSyncMode() {
      return typeof window < "u" && window.GF?.auth ? { mode: "cloud", label: "\u4E91\u7AEF\u8D26\u53F7\u540C\u6B65\u5DF2\u542F\u7528" } : { mode: "local", label: "\u672C\u5730\u52A0\u5BC6\u5B58\u6863 \xB7 \u652F\u6301\u540C\u6B65\u7801\u8DE8\u7AEF\u8FC1\u79FB" };
    }
    listAccounts() {
      return Object.values(this._accounts).map(sanitizeAccount).sort((a, b) => (b.lastLoginAt || 0) - (a.lastLoginAt || 0));
    }
    getCurrentUser() {
      let key = this._session?.usernameLower;
      return !key || !this._accounts[key] ? null : sanitizeAccount(this._accounts[key]);
    }
    getSaveKeyForUser(user) {
      return user?.uid ? `${GUEST_SAVE_KEY}_acc_${user.uid}` : GUEST_SAVE_KEY;
    }
    getActiveSaveKey() {
      return this.getSaveKeyForUser(this.getCurrentUser());
    }
    async register({ username, nickname = "", password, avatar = "\u{1F9EA}", bindGuestSave = !0 }) {
      let cleanUser = String(username || "").trim();
      if (!USERNAME_RE.test(cleanUser))
        throw new Error("\u7528\u6237\u540D\u9700\u4E3A 3\u201316 \u4F4D\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\u6216\u4E2D\u6587");
      let cleanPass = String(password || "");
      if (cleanPass.length < 6)
        throw new Error("\u5BC6\u7801\u957F\u5EA6\u81F3\u5C11\u9700\u8981 6 \u4F4D");
      let lower = cleanUser.toLowerCase();
      if (this._accounts[lower])
        throw new Error("\u8BE5\u7528\u6237\u540D\u5DF2\u88AB\u6CE8\u518C\uFF0C\u8BF7\u76F4\u63A5\u767B\u5F55\u6216\u66F4\u6362\u7528\u6237\u540D");
      let salt = randomHex(12), passHash = await hashPassword(salt, cleanPass), now = Date.now(), record = {
        uid: `${now.toString(36)}_${randomHex(4)}`,
        username: cleanUser,
        nickname: String(nickname || "").trim() || cleanUser,
        avatar: AVATAR_CHOICES.includes(avatar) ? avatar : AVATAR_CHOICES[0],
        salt,
        passHash,
        createdAt: now,
        lastLoginAt: now
      };
      if (this._accounts[lower] = record, this._writeJson(ACCOUNTS_KEY, this._accounts), bindGuestSave)
        try {
          let guestRaw = localStorage.getItem(GUEST_SAVE_KEY);
          guestRaw && localStorage.setItem(this.getSaveKeyForUser(record), guestRaw);
        } catch {
        }
      return this._session = { usernameLower: lower }, this._writeJson(SESSION_KEY, this._session), sanitizeAccount(record);
    }
    async login({ username, password }) {
      let lower = String(username || "").trim().toLowerCase(), record = this._accounts[lower];
      if (!record)
        throw new Error("\u8D26\u53F7\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5148\u6CE8\u518C");
      if (await hashPassword(record.salt, String(password || "")) !== record.passHash)
        throw new Error("\u5BC6\u7801\u4E0D\u6B63\u786E");
      return record.lastLoginAt = Date.now(), this._writeJson(ACCOUNTS_KEY, this._accounts), this._session = { usernameLower: lower }, this._writeJson(SESSION_KEY, this._session), sanitizeAccount(record);
    }
    logout() {
      this._session = null, this._writeJson(SESSION_KEY, null);
    }
    updateProfile({ nickname, avatar }) {
      let lower = this._session?.usernameLower;
      if (!lower || !this._accounts[lower]) throw new Error("\u5F53\u524D\u4E3A\u6E38\u5BA2\u6A21\u5F0F\uFF0C\u8BF7\u5148\u767B\u5F55\u8D26\u53F7");
      let rec = this._accounts[lower];
      if (nickname !== void 0) {
        let cleanNick = String(nickname).trim();
        if (!cleanNick || cleanNick.length > 20) throw new Error("\u6635\u79F0\u9700\u4E3A 1\u201320 \u4E2A\u5B57\u7B26");
        rec.nickname = cleanNick;
      }
      return avatar !== void 0 && AVATAR_CHOICES.includes(avatar) && (rec.avatar = avatar), this._writeJson(ACCOUNTS_KEY, this._accounts), sanitizeAccount(rec);
    }
    exportSyncPassport(engineState) {
      let user = this.getCurrentUser(), payload = {
        v: 1,
        exportedAt: Date.now(),
        account: user ? { uid: user.uid, username: user.username, nickname: user.nickname, avatar: user.avatar } : null,
        save: engineState
      }, json = JSON.stringify(payload), b64 = utf8ToBase64(json);
      return `EVO2-${fnvChecksum(b64)}-${b64}`;
    }
    importSyncPassport(code) {
      let trimmed = String(code || "").trim().replace(/\s+/g, "");
      if (!trimmed.startsWith("EVO2-"))
        throw new Error("\u540C\u6B65\u53E3\u4EE4\u683C\u5F0F\u4E0D\u6B63\u786E\uFF08\u9700\u4EE5 EVO2- \u5F00\u5934\uFF09");
      let rest = trimmed.slice(5), sep = rest.indexOf("-");
      if (sep <= 0) throw new Error("\u540C\u6B65\u53E3\u4EE4\u6821\u9A8C\u4F4D\u7F3A\u5931");
      let sum = rest.slice(0, sep).toUpperCase(), b64 = rest.slice(sep + 1);
      if (fnvChecksum(b64) !== sum)
        throw new Error("\u540C\u6B65\u53E3\u4EE4\u6821\u9A8C\u5931\u8D25\uFF0C\u53EF\u80FD\u590D\u5236\u4E0D\u5B8C\u6574\u6216\u5DF2\u88AB\u4FEE\u6539");
      let payload;
      try {
        payload = JSON.parse(base64ToUtf8(b64));
      } catch {
        throw new Error("\u540C\u6B65\u53E3\u4EE4\u89E3\u6790\u5931\u8D25");
      }
      if (!payload?.save || typeof payload.save != "object" || !payload.save.res || !payload.save.cards)
        throw new Error("\u540C\u6B65\u53E3\u4EE4\u5185\u7F3A\u5C11\u6709\u6548\u5B58\u6863\u6570\u636E");
      let cleanRes = {};
      for (let [k, v] of Object.entries(payload.save.res)) {
        if (typeof v != "number" || !Number.isFinite(v) || v < 0)
          throw new Error(`\u540C\u6B65\u53E3\u4EE4\u5185\u8D44\u6E90\u6570\u503C\u5F02\u5E38\uFF08${k}\uFF09`);
        cleanRes[k] = Math.min(v, 1e15);
      }
      let cleanCards = {};
      for (let [id, entry] of Object.entries(payload.save.cards)) {
        if (!entry || typeof entry != "object") continue;
        let safeInt = (n) => Number.isInteger(n) && n >= 0 && n <= 1e7 ? n : 0;
        cleanCards[id] = {
          normal: safeInt(entry.normal),
          shiny: safeInt(entry.shiny),
          mutant: safeInt(entry.mutant),
          primal: safeInt(entry.primal),
          discovered: !!entry.discovered
        };
      }
      return {
        account: payload.account || null,
        save: { ...payload.save, res: cleanRes, cards: cleanCards },
        exportedAt: payload.exportedAt || null
      };
    }
  };

  // pack-tear.js
  function mountPackTear(containerEl, opts = {}) {
    let {
      pack = { zh: "\u5361\u5305", cards: 5 },
      icon = "\u{1F9EA}",
      accentColor = "#38bdf8",
      peekColor = "#fde68a",
      maxTier = 0,
      onCrinkle = () => {
      },
      onComplete = () => {
      }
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
          <div class="booster-count">${pack.cards} \u5F20\u6F14\u5316\u5361\u724C</div>
          <div class="pack-crimp bot"></div>
        </div>
        <div class="booster-cap" id="boosterCap" title="\u6309\u4F4F\u6A2A\u5411\u5212\u5F00\u5C01\u53E3\uFF0C\u6216\u8F7B\u70B9\u81EA\u52A8\u6495\u5F00">
          <div class="pack-crimp top"></div>
          <div class="booster-foil-sheen" aria-hidden="true"></div>
          <div class="booster-guide-hint">
            <span class="guide-arrow">\u2702</span>
            <span>\u6309\u4F4F\u5361\u5305\u5C01\u53E3\u6A2A\u5411\u5212\u5F00</span>
            <span class="guide-sheen" aria-hidden="true"></span>
          </div>
        </div>
        <div class="tear-seam-line" id="tearSeamLine" aria-hidden="true"></div>
      </div>
      <div class="booster-tip">\u79FB\u52A8\u9F20\u6807\u8F6C\u52A8\u5361\u5305\u5149\u5F71 \xB7 \u5212\u5F00\u5C01\u53E3\u6216\u8F7B\u70B9\u76F4\u63A5\u6495\u5F00 \xB7 \u6309 <span class="mono">Space</span> \u5FEB\u6377\u6495\u5F00</div>
    </div>
  `;
    let booster = containerEl.querySelector("#booster3d"), shadow = containerEl.querySelector("#boosterShadow"), cap = containerEl.querySelector("#boosterCap"), seamLine = containerEl.querySelector("#tearSeamLine"), targetNx = 0, targetNy = 0, curNx = 0, curNy = 0, pointerMovedAt = 0, tearTarget = 0, tearCur = 0, tearDir = 1, lastSparkStep = 0, dragging = !1, dragStartX = 0, dragMoved = !1, tearing = !1, completed = !1, destroyed = !1, rafId2 = null, emitSlitSparks = (progress, count = 6, speed = 3.6) => {
      let r = booster.getBoundingClientRect(), xRatio = tearDir > 0 ? progress : 1 - progress, x = r.left + r.width * Math.max(0.05, Math.min(0.95, xRatio)), y = r.top + 56;
      burstParticles(x, y, {
        color: [peekColor, accentColor, "#fde68a", "#ffffff"],
        count,
        speed,
        angle: tearDir > 0 ? -0.45 : -Math.PI + 0.45,
        spread: 1.5,
        gravity: 0.14,
        size: 3.6,
        decay: 0.028
      });
    }, finalizeTear = () => {
      if (completed || destroyed) return;
      completed = !0;
      let r = booster.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + 56;
      burstParticles(cx, cy, {
        color: [peekColor, accentColor, "#ffffff", "#fde68a"],
        count: maxTier >= 3 ? 84 : 58,
        speed: maxTier >= 3 ? 8.2 : 7.2,
        spread: Math.PI * 2,
        gravity: 0.08,
        size: maxTier >= 3 ? 5.6 : 5,
        decay: 0.016
      }), vibratePattern(maxTier >= 4 ? [35, 25, 65] : [25, 20, 40]), booster.classList.add("cap-fly"), setTimeout(() => {
        destroyed || onComplete();
      }, 300);
    }, ensureLoop2 = () => {
      !destroyed && !rafId2 && (rafId2 = requestAnimationFrame(loop));
    }, triggerAutoTear = () => {
      tearing || destroyed || (tearing = !0, dragging = !1, tearDir = 1, tearTarget = 1, booster.classList.add("auto-tearing"), ensureLoop2());
    }, onWindowPointerMove = (e) => {
      let r = booster.getBoundingClientRect();
      if (!r.width || !r.height) return;
      let cx = r.left + r.width / 2, cy = r.top + r.height / 2, spanX = Math.max(220, window.innerWidth * 0.42), spanY = Math.max(220, window.innerHeight * 0.42);
      targetNx = Math.max(-1, Math.min(1, (e.clientX - cx) / spanX)), targetNy = Math.max(-1, Math.min(1, (e.clientY - cy) / spanY)), pointerMovedAt = performance.now(), ensureLoop2();
    }, onBoosterPointerDown = (e) => {
      if (!(tearing || completed)) {
        dragging = !0, dragMoved = !1, dragStartX = e.clientX;
        try {
          booster.setPointerCapture?.(e.pointerId);
        } catch {
        }
        booster.classList.add("dragging"), ensureLoop2();
      }
    }, onBoosterPointerMove = (e) => {
      if (!dragging || tearing || completed) return;
      let dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 8 && (dragMoved = !0), dragMoved) {
        tearDir = dx >= 0 ? 1 : -1;
        let r = booster.getBoundingClientRect(), dragSpan = Math.max(110, r.width * (window.innerWidth <= 520 ? 0.62 : 0.78));
        tearTarget = Math.max(0, Math.min(1, Math.abs(dx) / dragSpan)), e.pointerType === "touch" && (targetNx = Math.max(-0.85, Math.min(0.85, dx / dragSpan)), pointerMovedAt = performance.now()), tearTarget >= 0.65 && (dragging = !1, booster.classList.remove("dragging"), tearing = !0, tearTarget = 1), ensureLoop2();
      }
    }, onBoosterPointerUp = () => {
      dragging && (dragging = !1, booster.classList.remove("dragging"), !(tearing || completed) && (dragMoved ? tearCur >= 0.65 || tearTarget >= 0.65 ? (tearing = !0, tearTarget = 1) : (tearTarget = 0, lastSparkStep = 0) : triggerAutoTear(), ensureLoop2()));
    };
    window.addEventListener("pointermove", onWindowPointerMove, { passive: !0 }), booster.addEventListener("pointerdown", onBoosterPointerDown), booster.addEventListener("pointermove", onBoosterPointerMove), booster.addEventListener("pointerup", onBoosterPointerUp), booster.addEventListener("pointercancel", onBoosterPointerUp);
    let loop = () => {
      if (rafId2 = null, destroyed) return;
      let goalX = targetNx, goalY = targetNy;
      curNx += (goalX - curNx) * 0.14, curNy += (goalY - curNy) * 0.14, Math.abs(goalX - curNx) < 4e-3 && (curNx = goalX), Math.abs(goalY - curNy) < 4e-3 && (curNy = goalY);
      let rotY = curNx * 24, rotX = -curNy * 18, tx = curNx * 10, ty = curNy * 8 + (tearing ? 10 * tearCur : 0), scale = completed ? 0.96 : dragging ? 1.03 : 1;
      booster.style.transform = `perspective(1000px) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${scale})`, booster.style.setProperty("--mx", `${(50 + curNx * 42).toFixed(1)}%`), booster.style.setProperty("--my", `${(50 + curNy * 42).toFixed(1)}%`), shadow && (shadow.style.transform = `translate3d(${(-curNx * 18).toFixed(1)}px, 0, 0) scale(${(1 - Math.abs(curNx) * 0.1).toFixed(3)})`);
      let prevTear = tearCur, ease = tearing ? 0.24 : 0.28;
      if (tearCur += (tearTarget - tearCur) * ease, Math.abs(tearTarget - tearCur) < 3e-3 && (tearCur = tearTarget), booster.style.setProperty("--tear", tearCur.toFixed(3)), booster.style.setProperty("--dir", String(tearDir)), !completed) {
        let capShiftX = tearDir * tearCur * 56, capShiftY = -tearCur * 34, capRotZ = tearDir * tearCur * 20, capRotX = tearCur * 28;
        cap.style.transform = `translate3d(${capShiftX.toFixed(2)}px, ${capShiftY.toFixed(2)}px, 12px) rotateZ(${capRotZ.toFixed(2)}deg) rotateX(${capRotX.toFixed(2)}deg)`;
        let clipPct = Math.min(100, tearCur * 88);
        tearDir > 0 ? (cap.style.clipPath = `polygon(${clipPct.toFixed(1)}% 0%, 100% 0%, 100% 100%, ${Math.max(0, clipPct - 8).toFixed(1)}% 100%)`, seamLine.style.left = "0", seamLine.style.right = "auto") : (cap.style.clipPath = `polygon(0% 0%, ${(100 - clipPct).toFixed(1)}% 0%, ${Math.min(100, 100 - clipPct + 8).toFixed(1)}% 100%, 0% 100%)`, seamLine.style.left = "auto", seamLine.style.right = "0"), seamLine.style.width = `${(tearCur * 100).toFixed(1)}%`;
      }
      if (tearCur > prevTear + 4e-3 && tearCur > 0.04) {
        onCrinkle(tearCur);
        let step = Math.floor(tearCur / 0.07);
        step > lastSparkStep && (lastSparkStep = step, emitSlitSparks(tearCur, tearing ? 8 : 5, tearing ? 4.4 : 3.2), vibratePattern(10));
      }
      tearing && !completed && tearCur >= 0.94 && finalizeTear(), (dragging || tearing || Math.abs(targetNx - curNx) > 4e-3 || Math.abs(targetNy - curNy) > 4e-3 || Math.abs(tearTarget - tearCur) > 3e-3) && ensureLoop2();
    };
    return ensureLoop2(), {
      triggerAutoTear,
      destroy() {
        destroyed = !0, rafId2 && cancelAnimationFrame(rafId2), window.removeEventListener("pointermove", onWindowPointerMove), booster.removeEventListener("pointerdown", onBoosterPointerDown), booster.removeEventListener("pointermove", onBoosterPointerMove), booster.removeEventListener("pointerup", onBoosterPointerUp), booster.removeEventListener("pointercancel", onBoosterPointerUp);
      }
    };
  }

  // gfs-bridge.js
  var GFS_GAME_ID = "card-evolution", GLOBAL_RANK_BOARDS = {
    score: "ce-score",
    power: "ce-power",
    codex: "ce-codex",
    tower: "ce-tower"
  }, RANK_SYNC_CACHE_KEY = "evolve_cards_rank_sync_v1";
  function clampInt(v, min, max) {
    let n = Math.round(Number(v) || 0);
    return Math.max(min, Math.min(max, n));
  }
  function readRankSyncCache() {
    try {
      let raw = localStorage.getItem(RANK_SYNC_CACHE_KEY);
      if (raw) {
        let parsed = JSON.parse(raw);
        if (parsed && typeof parsed == "object") return parsed;
      }
    } catch {
    }
    return {};
  }
  function writeRankSyncCache(obj) {
    try {
      localStorage.setItem(RANK_SYNC_CACHE_KEY, JSON.stringify(obj));
    } catch {
    }
  }
  async function submitGlobalRankProfile(profile, { avatar = "\u{1F464}", badge = "", lead = "", force = !1 } = {}) {
    if (!hasGfs() || typeof GFS.score != "function" || !profile)
      return { ok: !1, offline: !0, submitted: 0 };
    let safeAvatar = String(avatar || "\u{1F464}").slice(0, 8), safeBadge = String(badge || "").slice(0, 12), safeLead = String(lead || profile.lead || "").slice(0, 24), cache = readRankSyncCache(), specs = [
      {
        key: "score",
        game: GLOBAL_RANK_BOARDS.score,
        score: clampInt(profile.evoScore, 0, 1e8),
        meta: {
          discovered: clampInt(profile.discovered, 0, 122),
          stage: clampInt(profile.stage, 0, 10),
          relics: clampInt(profile.relics, 0, 8),
          tower: clampInt(profile.towerFloor, 0, 999),
          badges: clampInt(profile.badges, 0, 12),
          power: clampInt(profile.power, 0, 5e8),
          avatar: safeAvatar,
          badge: safeBadge
        }
      },
      {
        key: "power",
        game: GLOBAL_RANK_BOARDS.power,
        score: clampInt(profile.power, 0, 5e8),
        meta: {
          stage: clampInt(profile.stage, 0, 10),
          discovered: clampInt(profile.discovered, 0, 122),
          lead: safeLead,
          avatar: safeAvatar,
          badge: safeBadge
        }
      },
      {
        key: "codex",
        game: GLOBAL_RANK_BOARDS.codex,
        score: clampInt(profile.codexScore, 0, 5e6),
        meta: {
          discovered: clampInt(profile.discovered, 0, 122),
          copies: clampInt(profile.copies, 0, 1e7),
          shiny: clampInt(profile.shiny, 0, 122),
          mutant: clampInt(profile.mutant, 0, 122),
          primal: clampInt(profile.primal, 0, 122),
          stage: clampInt(profile.stage, 0, 10),
          avatar: safeAvatar,
          badge: safeBadge
        }
      },
      {
        key: "tower",
        game: GLOBAL_RANK_BOARDS.tower,
        score: clampInt(profile.towerScore, 0, 1e7),
        meta: {
          floor: clampInt(profile.towerFloor, 0, 999),
          stage: clampInt(profile.stage, 0, 10),
          bosses: clampInt(profile.bosses, 0, 8),
          relics: clampInt(profile.relics, 0, 8),
          prestige: clampInt(profile.prestigeCount, 0, 999),
          avatar: safeAvatar,
          badge: safeBadge
        }
      }
    ], tasks = [], nextCache = { ...cache };
    for (let sp of specs) {
      if (sp.score <= 0) continue;
      let prev = Number(cache[sp.key]) || 0;
      !force && sp.score <= prev || tasks.push(
        GFS.score(sp.game, sp.score, "all", { meta: sp.meta }).then((res) => (nextCache[sp.key] = Math.max(prev, sp.score), { key: sp.key, ok: !0, res })).catch((err) => ({ key: sp.key, ok: !1, error: err?.code || err?.message || "score_failed" }))
      );
    }
    if (!tasks.length)
      return { ok: !0, submitted: 0, skipped: !0, results: [] };
    let settled = await Promise.all(tasks);
    return writeRankSyncCache(nextCache), {
      ok: settled.some((x) => x.ok),
      submitted: settled.filter((x) => x.ok).length,
      results: settled
    };
  }
  async function fetchGlobalRankBoard(boardKey, limit = 50) {
    let game = GLOBAL_RANK_BOARDS[boardKey];
    if (!game) return { ok: !1, error: "unknown_board" };
    if (!hasGfs() || typeof GFS.board != "function")
      return { ok: !1, offline: !0 };
    try {
      let res = await GFS.board(game, "all", limit);
      return !res || !Array.isArray(res.entries) ? { ok: !1, error: "bad_response" } : { ok: !0, ...res };
    } catch (err) {
      return { ok: !1, error: err?.code || err?.message || "board_failed" };
    }
  }
  function hasGfs() {
    return typeof window < "u" && !!window.GFS;
  }
  async function loadCardsData(embeddedFallback = null) {
    if (embeddedFallback && Array.isArray(embeddedFallback.cards) && embeddedFallback.cards.length > 0)
      return embeddedFallback;
    let res = await fetch("cards.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  }
  async function cloudLoad() {
    if (!hasGfs() || typeof GFS.load != "function") return null;
    try {
      let res = await GFS.load(GFS_GAME_ID);
      return res && typeof res == "object" ? res : null;
    } catch {
      return null;
    }
  }
  function compactSaveForCloud(saveObj) {
    if (!saveObj || typeof saveObj != "object") return null;
    let slim = { ...saveObj };
    if (delete slim.battleLog, slim.cards && typeof slim.cards == "object") {
      let cMin = {};
      for (let [id, e] of Object.entries(slim.cards)) {
        if (!e || typeof e != "object") continue;
        let o = {};
        e.normal && (o.normal = e.normal), e.shiny && (o.shiny = e.shiny), e.mutant && (o.mutant = e.mutant), e.primal && (o.primal = e.primal), e.discovered && (o.discovered = !0), cMin[id] = o;
      }
      slim.cards = cMin;
    }
    Array.isArray(slim.expeditions) && (slim.expeditions = slim.expeditions.map((e) => e && typeof e == "object" ? { ...e, desc: "" } : e)), slim.prestige && typeof slim.prestige == "object" && (slim.prestige = { ...slim.prestige });
    let json = JSON.stringify(slim);
    return json.length <= 15e3 || (Array.isArray(slim.referral?.verifiedFriends) && slim.referral.verifiedFriends.length > 10 && (slim.referral = { ...slim.referral, verifiedFriends: slim.referral.verifiedFriends.slice(-10) }), json = JSON.stringify(slim), json.length <= 15e3) ? slim : (Array.isArray(slim.expeditions) && (slim.expeditions = slim.expeditions.slice(0, 4).map(({ title, ...rest }) => rest)), JSON.stringify(slim).length <= 15e3 ? slim : null);
  }
  async function cloudSave(saveObj) {
    if (!hasGfs() || typeof GFS.save != "function") return { ok: !1, skipped: !0 };
    let payload = compactSaveForCloud(saveObj);
    if (!payload) return { ok: !1, error: "too_large" };
    try {
      return await GFS.save(GFS_GAME_ID, payload), { ok: !0 };
    } catch (err) {
      return err && err.queued ? { ok: !1, queued: !0, key: err.key } : { ok: !1, error: err?.code || err?.message || "save_failed" };
    }
  }
  async function syncNickname(name) {
    if (!hasGfs() || typeof GFS.setName != "function") return null;
    let clean = String(name || "").replace(/[\r\n\t<>]/g, "").trim().slice(0, 24);
    if (!clean) return null;
    try {
      return await GFS.setName(clean);
    } catch {
      return null;
    }
  }
  async function submitGlobalDailyScore({ dateKey, bossSquad = [], towerSquad = [], bossScore = 0, towerScore = 0, grade = "C", badge = "", avatar = "\u{1F464}" }) {
    if (!hasGfs() || typeof GFS.run != "function" || typeof GFS.score != "function")
      return { ok: !1, unavailable: !0 };
    try {
      let runInfo = await GFS.run(GFS_GAME_ID), total = Math.round((Number(bossScore) || 0) + (Number(towerScore) || 0)), moves = JSON.stringify({ d: dateKey, bs: bossSquad, ts: towerSquad }), meta = {
        boss: Math.max(0, Math.min(3e3, Math.round(Number(bossScore) || 0))),
        tower: Math.max(0, Math.min(3e3, Math.round(Number(towerScore) || 0))),
        grade: String(grade || "C").slice(0, 4),
        badge: String(badge || "").slice(0, 8),
        avatar: String(avatar || "\u{1F464}").slice(0, 8)
      };
      return { ok: !0, ...await GFS.score(GFS_GAME_ID, total, dateKey, {
        run: runInfo.run,
        moves,
        meta
      }) };
    } catch (err) {
      return { ok: !1, error: err?.code || err?.message || "submit_failed" };
    }
  }
  async function fetchGlobalDailyBoard(dateKey, limit = 50) {
    if (!hasGfs() || typeof GFS.board != "function") return null;
    try {
      let res = await GFS.board(GFS_GAME_ID, dateKey, limit);
      return !res || !Array.isArray(res.entries) ? null : res;
    } catch {
      return null;
    }
  }
  async function callReferralApi(payload) {
    if (!hasGfs() || typeof GFS.fn != "function") return null;
    try {
      let out = await GFS.fn("referral_api", payload);
      return out && typeof out == "object" ? out : null;
    } catch (err) {
      return { ok: !1, error: err?.code || err?.message || "fn_failed" };
    }
  }
  function buildPublicShareUrl(inviteCode, textMode = !1, lang = "en") {
    let url = `${typeof location < "u" && location.origin ? location.origin : "https://cardevolutiongame.com"}${lang === "zh" ? "/zh" : "/"}`;
    if (hasGfs() && typeof GFS.shareUrl == "function")
      try {
        url = GFS.shareUrl(url);
      } catch {
      }
    let u = new URL(url);
    return u.search = "", u.hash = "", textMode && u.searchParams.set("mode", "text"), inviteCode && u.searchParams.set("ref", inviteCode), u.toString();
  }

  // i18n-extra.js
  var EXTRA_SENTENCE_REGEX = [
    [/当前已收集\s*(\d+)\s*\/\s*(\d+)\s*种生命形态\s*·\s*已开\s*(\d+)\s*包\s*·\s*已进化\s*(\d+)\s*次/g, "Collected $1/$2 species \xB7 $3 packs opened \xB7 $4 evolutions"],
    [/当前已收集\s*(\d+)\s*\/\s*(\d+)/g, "Collected $1/$2"],
    [/🛡️\s*反压阶保护已开启（按指数战力与队内最高阶动态定阶）；每层每日首通领奖（今日已领\s*(\d+)\/10\s*层：([^）]*)），重复挑战仍可冲层刷新纪录与解锁成就。/g, (_, n, list) => `\u{1F6E1}\uFE0F Anti-scaling protection ON (matches power & max stage). First clear rewards daily (claimed ${n}/10: ${list === "\u65E0" ? "none" : list}); replays still count for best floor & badges.`],
    [/（今日已领\s*(\d+)\/10\s*层：无），重复挑战仍可冲层刷新纪录与解锁成就。/g, "(claimed $1/10 today: none); replays still count for best floor & badges."],
    [/今日已领\s*(\d+)\/10\s*层：/g, "claimed $1/10 floors: "],
    [/🔒\s*未解锁（需先获得第\s*(\d+)\s*阶「([^」]+)」）/g, '\u{1F512} Locked (Unlock Stage $1 "$2" first)'],
    [/需先获得第\s*(\d+)\s*阶「([^」]+)」/g, 'Requires Stage $1 "$2"'],
    [/需先获得第\s*(\d+)\s*阶/g, "Requires Stage $1"],
    [/建议第\s*(\d+)\s*阶/g, "Rec. Stage $1"],
    [/（用于合成第\s*(\d+)\s*阶「([^」]+)」）/g, ' (Used to craft Stage $1 "$2")'],
    [/用于合成第\s*(\d+)\s*阶「([^」]+)」/g, 'Used to craft Stage $1 "$2"'],
    [/首通「([^」]+)」获得/g, 'First clear "$1" to earn'],
    [/终局合成：需集齐全部\s*(\d+)\s*张第\s*(\d+)\s*阶星辰卡\s*\+/g, "Final Craft: Collect all $1 Stage $2 Stellar cards +"],
    [/需\s*(\d+)\s*阶合成/g, "Stage $1 Craft"],
    [/仅看当前可合成\s*\((\d+)\)/g, "Craftable Only ($1)"],
    [/^需\s*(\d+)$/g, "Need $1"],
    [/需\s*(\d+)\s*张/g, "Need $1"],
    [/释放灾厄横扫！全队承受\s*(\d+)\s*伤害/g, "unleashes AoE calamity! Squad took $1 DMG"],
    [/希克苏鲁伯撞击！全队共承受\s*(\d+)\s*点开场冲击伤害/g, "Chicxulub impact! Squad took $1 opening AoE DMG"],
    [/每日词缀「疾风突袭」！开场全队额外承受\s*(\d+)\s*点冲击伤害/g, 'Daily affix "Swift Storm"! Squad took $1 opening shock DMG'],
    [/(\d+)\s*种生命形态\s*·\s*已开\s*(\d+)\s*包\s*·\s*已进化\s*(\d+)\s*次/g, "$1 species \xB7 $2 packs opened \xB7 $3 evolutions"],
    [/已开\s*(\d+)\s*包\s*·\s*已进化\s*(\d+)\s*次/g, "$1 packs opened \xB7 $2 evolutions"],
    [/当前目标：突破第\s*(\d+)\s*阶「([^」]+)」/g, 'Current Goal: Reach Stage $1 "$2"'],
    [/历史最高：第\s*(\d+)\s*\/\s*10\s*层/g, "All-time Best: Floor $1/10"],
    [/已撤离爬塔，共通关\s*(\d+)\s*层/g, "Extracted from Tower after clearing $1 floors"],
    [/成功提纯\s*(\d+)\s*张多余普通卡：/g, "Recycled $1 surplus Common cards: "],
    [/已达单账号核销上限（(\d+)\s*位好友）/g, "Max redemptions reached ($1 friends)"],
    [/已有\s*(\d+)\s*位好友通过你的链接加入/g, "$1 friends joined via your link"],
    [/^\/?\s*10\s*层$/g, "/ 10 Floors"],
    [/^\/?\s*3\s*层）$/g, "/ 3 Floors)"],
    [/^\/?\s*1\s*包$/g, "/ 1 Pack"],
    [/^\/?\s*1\s*次$/g, "/ 1 Run"],
    [/([\d.KMBT]+)\/秒/g, "$1/s"],
    [/^([\d.]+)%（预计$/g, "$1% (Est. "],
    [/^0\/秒（当前持有\s*0\s*张）$/g, "0/s (0 owned)"],
    [/^第\s*(\d+)\s*阶以上）$/g, "Stage $1+)"],
    [/^(\d+)\s*张\s*\/\s*包\s*·$/g, "$1 cards/pack \xB7"],
    [/^(\d+)\s*张闪光！）$/g, "$1 Shiny!)"],
    [/^(\d+)\s*枚试炼徽章$/g, "$1 trial badges"],
    [/^(\d+)\s*位玩家上榜$/g, "$1 players ranked"],
    [/^(\d+)\s*位好友$/g, "$1 friends"],
    [/^(\d+)\s*位有效好友$/g, "$1 verified friends"],
    [/^(\d+)\s*个可领$/g, "$1 claimable"],
    [/^（当前谱系加成\s*×/g, "(Affinity bonus \xD7"]
  ], EXTRA_PHRASES = {
    // === 标点与片段前后缀 ===
    "%\uFF08\u9884\u8BA1": "% (Est. ",
    "(\u7597+": "(Heal +",
    "(\u76FE+": "(Shield +",
    "+ \u8C31\u7CFB\u8BF1\u53D8\u5242\uFF01": "+ Affinity Mutagen!",
    "/ 1 \u5305": "/ 1 pack",
    "/ 1 \u6B21": "/ 1 run",
    "/ 10 \u5C42": "/ 10 Floors",
    "/10 \u5C42": "/10 Floors",
    "/10 \u5C42 \xB7 \u6210\u5C31\u5FBD\u7AE0": "/10 Floors \xB7 Badges",
    "/10 \u5C42\uFF1A": "/10 Floors: ",
    "/3 \u5C42 \xB7 \u5F97\u5206": "/3 Floors \xB7 Score ",
    "/3 \u5C42\uFF09": "/3 Floors)",
    "/3 \u6B21 \xB7 20% \u8D44\u6E90": "/3 runs \xB7 20% yield",
    "/8 \xB7 \u8BF1\u53D8\u5242\u5E93\u5B58": "/8 \xB7 Mutagens ",
    "/\u79D2\uFF08": "/s (",
    "/\u79D2": "/s",
    "0/\u79D2\uFF08\u5F53\u524D\u6301\u6709 0 \u5F20\uFF09": "0/s (0 owned)",
    "3 \u9879\u57FA\u56E0\u7A81\u53D8": "3 Gene Mutations",
    "6 \u5927\u8C31\u7CFB\u6536\u96C6\u52A0\u6210\uFF08\u6BCF\u7269\u79CD +3%\uFF09": "6 Affinity Collection Bonuses (+3% per species)",
    "EVO2-SCORE- \u6218\u7EE9\u7801\u5DF2\u590D\u5236\uFF01\u53D1\u7ED9\u597D\u53CB\u5373\u53EF\u91CD\u653E\u9A8C\u5206 PK": "EVO2-SCORE- code copied! Share with friends for verified PK.",
    "S4 \u5F52\u4E00\u5316\u65E0\u9057\u7269\u8BD5\u70BC\u5361\u6C60": "S4 Normalized Relic-Free Trial Pool",
    "\\n\\n\uFF08\u5DF2\u81EA\u52A8\u4FDD\u7559\u4EA7\u51FA\u4EFD\u6570\u4E0E\u4E0B\u6E38\u5408\u6210\u6240\u9700\u5F20\u6570\uFF0C\u7EDD\u4E0D\u6D88\u8017\u95EA\u5149/\u53D8\u5F02/\u539F\u521D\u53D8\u4F53\uFF09": "\\n\\n(Keeps active & recipe copies; never consumes Shiny/Mutant/Primal)",
    "\xB7 SSR \u53CA\u4EE5\u4E0A": "\xB7 SSR+",
    "\xB7 \u2604\uFE0F \u8BD5\u70BC\u80DC\u573A": "\xB7 \u2604\uFE0F Trial Wins",
    "\xB7 \u57FA\u7840\u4EA7\u51FA": "\xB7 Base Output",
    "\xB7 \u5DF2\u5F00": "\xB7 Opened ",
    "\xB7 \u5F00\u5305\u7ED3\u679C\uFF08": "\xB7 Pull Results (",
    "\xB7 \u5F53\u524D\u4EA7\u51FA": "\xB7 Current Output",
    "\xB7 \u65E5\u8BF1\u53D8\u5242\u5DF2\u6EE1": "\xB7 Daily mutagen cap hit",
    "\xB7 \u6700\u9AD8\u722C\u5854\u7B2C": "\xB7 Best Tower Floor ",
    "\xB7 \u6BCF 5 \u79D2\u81EA\u52A8\u4FDD\u5B58\uFF09": "\xB7 auto-saves every 5s)",
    "\xB7 \u70B9\u51FB\u5361\u80CC\u7FFB\u5F00\uFF08": "\xB7 Click card backs to flip (",
    "\xB7 \u{1F5FC} \u722C\u5854\u6700\u9AD8": "\xB7 \u{1F5FC} Best Tower",
    "\xB7 \u{1F9EA} \u8BF1\u53D8\u5242\u5E93\u5B58": "\xB7 \u{1F9EA} Mutagens",
    "\xD710 \u901F\u5F00": "Open \xD710",
    "\xD710 \u901F\u5F00\u7ED3\u679C\uFF08\u5171": "\xD710 Quick Open Results (",
    "\xD7\u901F\uFF09": "\xD7 SPD)",
    "\u23F3 \u6B22\u8FCE\u56DE\u6765\uFF01\u79BB\u7EBF\u6302\u673A\u6536\u76CA": "\u23F3 Welcome Back! Offline Earnings",
    "\u2601\uFE0F \u5DF2\u4ECE\u4E91\u7AEF\u540C\u6B65\u66F4\u9AD8\u8FDB\u5EA6\u7684\u5B58\u6863": "\u2601\uFE0F Synced higher-progress save from cloud",
    "\u267B \u4E00\u952E\u63D0\u7EAF\u591A\u4F59\u666E\u901A\u5361": "\u267B Recycle Surplus Commons",
    "\u267B \u4E00\u952E\u63D0\u7EAF": "\u267B Recycle All",
    "\u267B \u63D0\u7EAF 1 \u5F20\u591A\u4F59\u666E\u901A\u5361 (+": "\u267B Recycle 1 surplus Common (+",
    "\u267B \u6682\u65E0\u591A\u4F59\u666E\u901A\u5361": "\u267B No surplus Commons",
    "\u2694\uFE0F \u8BD5\u70BC\u51FA\u6218\u5C0F\u961F\uFF08": "\u2694\uFE0F Trial Squad (",
    "\u2694\uFE0F \u8FCE\u6218\u7B2C": "\u2694\uFE0F Entering Floor ",
    "\u26A1\u96F7\u7535\u4F20\u5BFC+": "\u26A1 Spark Arc +",
    "\u2726\u661F\u8F89\u53CC\u4EA7": "\u2726 Astral 2\xD7",
    "\u2728 \u667A\u80FD\u914D\u961F": "\u2728 Auto-Squad",
    "\u2728 \u6838\u9500\u597D\u53CB\u56DE\u6267 & \u9636\u68AF\u5361\u5305\u5956\u52B1": "\u2728 Redeem Friend Receipt & Tier Rewards",
    "\u2728 \u8FDB\u5316\u5408\u6210\u6210\u529F\uFF01": "\u2728 Evolution Complete!",
    "\u3002\u8BF7\u628A\u4E0B\u65B9\u300C\u597D\u53CB\u56DE\u6267\u7801\u300D\u53D1\u7ED9\u9080\u8BF7\u4F60\u7684\u4EBA\u6838\u9500\u9886\u5305\uFF1A": ". Send this receipt code to your inviter so they can claim their pack:",
    "\u300D\u4E0A\u9635\u5230\u751F\u6001\u76D8\uFF01": '" deployed to Ecosystem Board!',
    "\u300D\u53EF\u7528\u95F2\u7F6E\u526F\u672C\u4E0D\u8DB3\uFF08\u9700": '" lacks spare idle copies (need ',
    "\u300D\u5404 \xD7": '" each \xD7',
    "\u300D\u5956\u52B1\u5DF2\u9886\u53D6\uFF1A": '" reward claimed: ',
    "\u300D\u5DF2\u51FA\u53D1\uFF01": '" dispatched!',
    "\u300D\u6218\u7EE9\uFF08\u603B\u5206": '" result (Total ',
    "\u300D\u666E\u901A\u5361\uFF1A+": '" Common card: +',
    "\u300D\u79FB\u81F3\u4ED3\u5E93\uFF0815% \u80CC\u666F\u4EA7\u51FA\uFF0C\u53EF\u6D3E\u9063\uFF09": '" moved to Bench (15% output, dispatchable)',
    "\u300D\u81EA\u52A8\u914D\u7F6E\u514B\u5236\u8C31\u7CFB\u5C0F\u961F": '" auto-built counter-affinity squad',
    "\u300D\u83B7\u53D6\u6D41\u7A0B": '" unlock guide',
    "\u300D\u83B7\u5F97": '" received ',
    "\u300D\u9020\u6210": '" dealt ',
    "\u300D\u9636\u6BB5\u4F4E\u4E8E\u8981\u6C42\uFF08\u9700\u7B2C": '" stage is too low (need S',
    "\u300D\uFF08\u53EF\u524D\u5F80\u300C\u6210\u5C31\u5FBD\u7AE0\u300D\u4F69\u6234\u81F3\u9876\u680F\uFF09": '" (equip in Badges tab)',
    "\u300D\uFF0C\u4E0B\u6B21\u5F00\u5305\u751F\u6548\uFF01": '", active on next pack!',
    "\u300D\uFF0C\u5E78\u5B58": '", survived ',
    "\u300D\uFF0C\u9020\u6210": '", dealing ',
    "\u300D\uFF1A\u83B7": '": got ',
    // === 开包 / 生态盘 / 派遣 ===
    "\u4E0A\u9635\u5361\u4EAB\u6709 100% \u4EA7\u51FA + \u76F8\u90BB\u7AD9\u4F4D\u589E\u76CA + \u7F81\u7ECA\u52A0\u6210\uFF1B\u672A\u4E0A\u9635\u95F2\u7F6E\u5361\u4EC5 15% \u4EA7\u51FA\uFF08\u4F46\u53EF\u6D3E\u53BB\u4E0B\u65B9\u59D4\u6258\u6253\u5DE5\uFF01\uFF09": "Deployed cards give 100% output + adjacency & synergy buffs; benched cards give 15% (and can run expeditions below!).",
    "\u4E0B\u4E00\u6863(": "Next (",
    \u4E0D\u5339\u914D: "Mismatch",
    \u4E0D\u80FD\u4F7F\u7528\u81EA\u5DF1\u7684\u9080\u8BF7\u7801: "You cannot use your own invite code",
    \u4E0D\u80FD\u6838\u9500\u81EA\u5DF1\u751F\u6210\u7684\u9080\u8BF7\u56DE\u6267: "You cannot redeem your own receipt",
    "\u4E13\u5C5E\u5206\u4EAB\u94FE\u63A5\u5DF2\u590D\u5236\uFF01": "Personal invite link copied!",
    "\u4E25\u683C\u4FDD\u7559\u6BCF\u5F20\u5361\u7684\u6302\u673A\u4EFD\u6570\u4E0E\u4E0B\u6E38\u914D\u65B9\u6700\u5927\u5355\u6B21\u9700\u6C42 + 1\uFF0C\u7EDD\u4E0D\u8BEF\u62C6\u95EA\u5149/\u53D8\u5F02/\u539F\u521D\u53D8\u4F53": "Keeps active & max recipe demand +1 copies; never consumes Shiny/Mutant/Primal.",
    \u4E2A\u53EF\u9886: " ready",
    "\u4E2D\u9009\u62E9 1 \u9879\u5F3A\u5316\u672C\u8F6E\u5C0F\u961F\uFF01\u7B2C 5 / 10 \u5C42\u989D\u5916\u6389\u843D\u514D\u8D39\u5361\u5305\u5238\u3002": " to boost this run! Floors 5 & 10 also drop Free Pack Tickets.",
    \u4E91\u7AEF\u8D26\u53F7\u540C\u6B65\u5DF2\u542F\u7528: "Cloud account sync enabled",
    "\u4EBA\uFF09\u3002": " players).",
    "\u4EC5\u9650\u5408\u6210\u8FDB\u5316\uFF08\u5361\u5305\u65E0\u6CD5\u5F00\u51FA\uFF09": "Craft Only (not in packs)",
    "\u4ECA\u65E5\u5168\u670D\u699C\u6682\u65E0\u8BB0\u5F55\uFF0C\u5B8C\u6210\u4E00\u6B21\u6BCF\u65E5\u6311\u6218\u5373\u53EF\u62A2\u5360\u699C\u9996\uFF01": "No global scores yet today \u2014 finish a Daily Challenge to claim #1!",
    "\u4ECA\u65E5\u5206\u4EAB\u5956\u52B1\u5DF2\u9886\u8FC7\uFF08UTC+8 \u660E\u65E5\u5237\u65B0\uFF09": "Daily share reward already claimed (resets UTC+8)",
    "\u4ECA\u65E5\u5DF2\u9886\u53D6\u8FC7\u8BE5\u5956\u52B1\uFF0C\u672C\u6B21\u6210\u7EE9\u4ECD\u8BA1\u5165\u6700\u9AD8\u5206 / \u6392\u884C\u699C / \u6210\u5C31\u5224\u5B9A\u3002": "Daily reward already claimed; this run still counts for best score, board & badges.",
    "\u4ECA\u65E5\u5DF2\u9886\u5B8C \xB7 \u7EC3\u4E60\u6A21\u5F0F": "Daily limit hit \xB7 Practice",
    "\u4ECA\u65E5\u626B\u8361\u8BF1\u53D8\u5242\uFF1A": "Daily sweep mutagen: ",
    "\u4ECA\u65E5\u707E\u5384\uFF1A": "Today\u2019s Boss: ",
    "\u4ECA\u65E5\u8BE5 Boss \u5956\u52B1\u626B\u8361\u6B21\u6570\u5DF2\u7528\u5B8C\uFF0C\u672C\u6B21\u4E3A\u514D\u8D39\u7EC3\u4E60\u6311\u6218\u3002": "Daily sweeps exhausted for this Boss; this is a free practice run.",
    \u4ECA\u65E5\u9996\u626B\u5168\u5956: "First Sweep Full Reward",
    \u4ECE\u53E3\u4EE4\u6062\u590D\u8FDB\u5EA6: "Restore from Code",
    \u4ED3\u5E93: "Bench",
    "\u4F18\u5148\u6D3E\u51FA\u95F2\u7F6E\u5361\u4E0E\u591A\u4F59\u526F\u672C\uFF08\u81EA\u52A8\u4FDD\u62A4\u751F\u6001\u76D8\u6838\u5FC3 1 \u5F20\uFF09\uFF1B\u6D3E\u300C\u8FDF\u7F13\u300D\u7279\u6027\u53EF\u5927\u5E45\u52A0\u901F\uFF0C\u5339\u914D\u8C31\u7CFB/\u7279\u6027\u63D0\u5347\u5927\u6210\u529F\u7387\uFF01": "Sends idle & spare copies first (protects 1 core copy on board). Sluggish speeds up trips; matching affinity/trait boosts great success!",
    \u4F24\u5BB3: "DMG",
    \u4F3D\u9A6C\u66B4: "Gamma Burst",
    "\u4F3D\u9A6C\u66B4\u7A7F\u900F\u91CD\u51FB\u300C": 'Gamma Burst pierced "',
    "\u4F4D\u597D\u53CB\u901A\u8FC7\u4F60\u7684\u94FE\u63A5\u52A0\u5165\uFF01\u5DF2\u81EA\u52A8\u53D1\u653E\u5361\u5305\u5238 \xD7": " friend(s) joined via your link! Granted Pack Ticket \xD7",
    "\u4F4D\u597D\u53CB\uFF09": " friends)",
    \u4F4D\u597D\u53CB: " friends",
    \u4F4D\u6709\u6548\u597D\u53CB: " verified friends",
    \u4F4D\u73A9\u5BB6\u4E0A\u699C: " ranked players",
    \u4F60\u5DF2\u7ED1\u5B9A\u8FC7\u597D\u53CB\u9080\u8BF7\u7801: "You have already bound an invite code",
    \u4F60\u5DF2\u7ED1\u5B9A\u8FC7\u9080\u8BF7\u7801: "You have already bound an invite code",
    \u4F60\u5DF2\u8FDB\u5165\u7B2C: "Entered Floor ",
    "\u4F8B\u5982 evo_player": "e.g. evo_player",
    \u4FDD\u5B58\u5C0F\u961F: "Save Squad",
    "\u4FDD\u5E95\uFF1A\u672B\u5F20\u81F3\u5C11": "Pity: last card at least ",
    "\u4FEE\u6539\u6635\u79F0 / \u5934\u50CF\uFF1A": "Edit Nickname / Avatar:",
    \u514D\u8D39\u5237\u65B0\u51B7\u5374\u4E2D: "Free refresh on cooldown",
    "\u514D\u8D39\u5238 \xD71": "Free Ticket \xD71",
    "\u514D\u8D39\u5305\u5DF2\u5C31\u7EEA\uFF01": "Free pack ready!",
    \u514D\u8D39\u5361\u5305\u5C1A\u672A\u51B7\u5374\u5B8C\u6210: "Free pack is still on cooldown",
    "\u5168\u5458\u5171\u7528\u5F53\u65E5\u786E\u5B9A\u6027\u79CD\u5B50\u4E0E 12 \u5F20": "Everyone shares today\u2019s deterministic seed & 12-card ",
    \u5168\u90E8\u6536\u4E0B: "Collect All",
    \u518D\u6765\u4E00\u8F6E: "Play Again",
    "\u518D\u751F +": "Regen +",
    "\u5206\u4EAB\u6587\u6848\u5DF2\u590D\u5236\uFF0C\u53EF\u76F4\u63A5\u53D1\u5FAE\u4FE1/QQ/Discord\uFF01": "Share message copied \u2014 ready for Discord or chat!",
    \u5206\u5B50\u96FE\u52D8\u63A2: "Molecular Mist Survey",
    "\u5206\uFF09": " pts)",
    \u521B\u5EFA\u8D26\u53F7\u5E76\u767B\u5F55: "Create Account & Sign In",
    "\u521D\u59CB\u5206\u5B50\uFF1A\u901A\u8FC7\u5F00\u300C\u539F\u59CB\u6C64\u5361\u5305\u300D\u76F4\u63A5\u83B7\u53D6": "Starter molecules: pull directly from Primordial Soup Packs",
    \u5237\u65B0\u699C\u5355: "Refresh Board",
    \u5237\u65B0\u9700\u8981: "Refresh costs ",
    "\u5238 \xD71 +": " Ticket \xD71 +",
    "\u5238 \xD71": " Ticket \xD71",
    "\u5238 \xD7": " Ticket \xD7",
    "\u5238\xD71 +": " Ticket \xD71 +",
    "\u5238\xD71": " Ticket \xD71",
    \u52D8\u63A2: "Survey",
    "\u5305 \xB7 \u5DF2\u8FDB\u5316": " packs \xB7 Evolutions: ",
    \u5305\u5FC5\u51FA: " packs to pity ",
    "\u5339\u914D\u8C31\u7CFB\uFF1A": "Match affinity: ",
    \u535A\u7269\u5B66\u8005: "Naturalist",
    "\u5361\u5305\u9700\u6309\u6F14\u5316\u9636\u6BB5\u9010\u4E00\u89E3\u9501\uFF1B\u4EF7\u683C\u4E0E\u4EA7\u51FA\u66F2\u7EBF\u5DF2\u8C03\u4F18\uFF0C\u5F62\u6210\u7A33\u5B9A\u7684\u6302\u673A \u2192 \u5F00\u5305 \u2192 \u5408\u6210\u95ED\u73AF": "Packs unlock stage by stage with tuned production \u2192 pack \u2192 evolve loops.",
    "\u5386\u53F2\u6700\u9AD8\uFF1A\u7B2C": "Best Ever: Floor ",
    \u539F\u59CB\u5206\u5B50: "Starter Molecule",
    "\u539F\u59CB\u6C64\u5361\u5305\u5238 \xD72 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD71 + 150 RNA": "Soup Pack Ticket \xD72 + Primal Mutagen \xD71 + 150 RNA",
    \u539F\u59CB\u6C64\u6536\u85CF\u5BB6: "Soup Collector",
    \u53BB\u5408\u6210: "Craft",
    \u53CD\u4F24: "Reflect",
    \u53E3\u4EE4\u6062\u590D: "Restore Code",
    \u53E4\u8001\u5316\u77F3\u6253\u635E: "Ancient Fossil Salvage",
    \u53EC\u56DE: "Recall",
    "\u53EF\u4EE5\u901A\u8FC7\u5DF2\u89E3\u9501\u7684\u300C\u539F\u6838\u5361\u5305\u300D\u5F00\u51FA\uFF0C\u6216\u51D1\u9F50 2 \u79CD\u539F\u59CB\u6C64\u5206\u5B50\u5404 3 \u5F20 + 1.5K RNA \u5728\u5408\u6210\u9875\u8FDB\u5316\u3002": "Pull from the Prokaryote Pack or craft using 2 Soup molecules (\xD73 each) + 1.5K RNA.",
    "\u53EF\u7528\u7A7A\u95F2\u5361\u724C\u6570\u91CF\u4E0D\u8DB3\uFF08\u6D3E\u9063\u4E2D\u5361\u724C\u5DF2\u9501\u5B9A\u4FDD\u62A4\uFF09": "Not enough idle cards (cards on expedition are locked)",
    \u53EF\u968F\u65F6\u7EC3\u4E60\u914D\u961F\u4E0E\u51B2\u51FB\u6210\u5C31: "Practice squads & chase badges anytime",
    "\u5408\u6210\u516C\u5F0F\uFF1A": "Recipe: ",
    "\u5408\u6210\u7B2C 10 \u9636\u5B87\u5B99\u5947\u70B9\u300C\u6700\u521D\u7684\u706B\u82B1\u300D": 'Craft Stage 10 Singularity "The First Spark"',
    \u540C\u65F6\u7EE7\u627F\u5F53\u524D\u6E38\u5BA2\u6A21\u5F0F\u4E0B\u7684\u5361\u724C\u548C\u8D44\u6E90\u8FDB\u5EA6: "Also keep current guest cards and resources",
    \u540C\u6B65\u53E3\u4EE4\u5185\u7F3A\u5C11\u6709\u6548\u5B58\u6863\u6570\u636E: "Sync code missing valid save data",
    "\u540C\u6B65\u53E3\u4EE4\u5185\u8D44\u6E90\u6570\u503C\u5F02\u5E38\uFF08": "Invalid resource value in sync code (",
    "\u540C\u6B65\u53E3\u4EE4\u5BFC\u5165\u6210\u529F\uFF0C\u5DF2\u6062\u590D\u8FDB\u5EA6\uFF01": "Sync code imported \u2014 progress restored!",
    \u540C\u6B65\u53E3\u4EE4\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F: "Sync code copied to clipboard",
    "\u540C\u6B65\u53E3\u4EE4\u5DF2\u6210\u529F\u5BFC\u5165\u5230\u5F53\u524D\u6E38\u5BA2\u5B58\u6863\uFF01": "Sync code imported into guest save!",
    \u540C\u6B65\u53E3\u4EE4\u6821\u9A8C\u4F4D\u7F3A\u5931: "Sync code checksum missing",
    "\u540C\u6B65\u53E3\u4EE4\u6821\u9A8C\u5931\u8D25\uFF0C\u53EF\u80FD\u590D\u5236\u4E0D\u5B8C\u6574\u6216\u5DF2\u88AB\u4FEE\u6539": "Sync code checksum failed (incomplete or tampered)",
    "\u540C\u6B65\u53E3\u4EE4\u683C\u5F0F\u4E0D\u6B63\u786E\uFF08\u9700\u4EE5 EVO2- \u5F00\u5934\uFF09": "Invalid sync code format (must start with EVO2-)",
    \u540C\u6B65\u53E3\u4EE4\u89E3\u6790\u5931\u8D25: "Failed to parse sync code",
    "\u540C\u6B65\u53E3\u4EE4\uFF0C\u53EF\u76F4\u63A5\u6062\u590D\u5230\u5F53\u524D\u6E38\u5BA2\u5B58\u6863\uFF1A": " sync code to restore into current guest save:",
    \u540D\u961F\u5458: " members",
    "\u540E\u514D\u8D39)": " until free)",
    \u542B\u7A00\u6709\u53D8\u4F53: "With rare variants",
    \u56DE\u6267\u7801\u5185\u5BB9\u89E3\u6790\u5931\u8D25: "Failed to parse receipt payload",
    \u56DE\u6267\u7801\u5185\u9080\u8BF7\u7801\u683C\u5F0F\u975E\u6CD5: "Invalid invite code inside receipt",
    "\u56DE\u6267\u7801\u5DF2\u590D\u5236\uFF0C\u53D1\u7ED9\u9080\u8BF7\u4F60\u7684\u597D\u53CB\u6838\u9500\u9886\u5361\u5305\u5427\uFF01": "Receipt copied \u2014 send it to your inviter!",
    "\u56DE\u6267\u7801\u6821\u9A8C\u5931\u8D25\uFF08\u5185\u5BB9\u53EF\u80FD\u5DF2\u88AB\u7BE1\u6539\uFF09": "Receipt checksum failed (possibly tampered)",
    "\u56DE\u6267\u7801\u683C\u5F0F\u9519\u8BEF\uFF0C\u9700\u4EE5 EVO2-ACK- \u5F00\u5934": "Invalid receipt format (must start with EVO2-ACK-)",
    "\u56DE\u6267\u7801\u683C\u5F0F\u975E\u6CD5\uFF08\u53EF\u80FD\u5305\u542B\u591A\u4F59\u5B57\u7B26\uFF09": "Invalid receipt format (unexpected characters)",
    \u56DE\u6267\u7801\u7248\u672C\u6216\u65E5\u671F\u5B57\u6BB5\u975E\u6CD5: "Invalid receipt version or date field",
    \u56DE\u6267\u7801\u7ED3\u6784\u4E0D\u5B8C\u6574: "Incomplete receipt structure",
    "\u56DE\u6267\u7801\u89E3\u7801\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u7C98\u8D34\u5B8C\u6574": "Receipt decode failed \u2014 please paste in full",
    "\u56DE\u653E\u4E2D\u2026": "Replaying\u2026",
    \u56FE\u9274\u5B8C\u6210\u5EA6: "Codex Completion",
    "\u5747\u8861\u5927\u6210+12%": "Balanced +12%",
    \u57FA\u56E0\u5408\u6210\u4E0E\u6F14\u5316: "Gene Synthesis & Evolution",
    \u57FA\u56E0\u7247\u6BB5\u8FFD\u8E2A: "Gene Fragment Trace",
    \u57FA\u56E0\u8DC3\u8FC1: "Genetic Leap",
    "\u57FA\u7840\u8017\u65F6\uFF1A": "Base Duration: ",
    "\u590D\u5236\u4EE5\u4E0B\u5206\u4EAB\u6587\u6848\uFF1A": "Copy share text below:",
    "\u590D\u5236\u4EE5\u4E0B\u5B58\u6863 JSON\uFF1A": "Copy save JSON below:",
    "\u590D\u5236\u4F60\u7684\u6BCF\u65E5\u6218\u7EE9\u7801\uFF1A": "Copy your daily score code:",
    "\u590D\u5236\u53E3\u4EE4\u5230\u624B\u673A\u6216\u53E6\u4E00\u53F0\u7535\u8111\u5BFC\u5165\uFF0C\u5373\u53EF\u5B8C\u6574\u5E26\u8D70\u5F53\u524D\u8D26\u53F7\u7684\u5361\u724C\u3001\u8D44\u6E90\u3001\u4FDD\u5E95\u4E0E\u91CC\u7A0B\u7891\u8FDB\u5EA6\u3002": "Copy this code to another device to transfer cards, resources, pity & milestones.",
    \u590D\u5236\u6211\u7684\u540C\u6B65\u53E3\u4EE4: "Copy My Sync Code",
    "\u591A\u7EC6\u80DE\u5361\u5305\u5238 \xD71 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD72": "Multicell Pack Ticket \xD71 + Primal Mutagen \xD72",
    \u591A\u7EC6\u80DE\u66D9\u5149: "Multicellular Dawn",
    \u5927\u6210\u529F: "Great Success",
    \u5927\u9646\u6F02\u79FB\u8003\u5BDF: "Continental Drift Survey",
    \u59D4\u6258\u5C1A\u672A\u5B8C\u6210: "Expedition not finished yet",
    "\u5B58\u6863 JSON \u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F": "Save JSON copied to clipboard",
    "\u5B58\u6863\u5BFC\u5165\u6210\u529F\uFF01": "Save imported successfully!",
    \u5B58\u6863\u683C\u5F0F\u65E0\u6548: "Invalid save format",
    "\u5B58\u6863\u7BA1\u7406\uFF08\u5F53\u524D\uFF1A": "Save Manager (Current: ",
    "\u5B58\u6863\u8D44\u6E90\u6570\u503C\u975E\u6CD5\uFF08": "Invalid save resource value (",
    "\u5B8C\u6210\u540E\u76F4\u63A5\u5E26\u56DE 1 \u5F20\u5F53\u524D\u9636\u6BB5\u6025\u9700\u7684\u5408\u6210\u4EB2\u4EE3\u5361\uFF08\u4F18\u5148\u8865\u7F3A\u53E3\uFF09+ \u8D44\u6E90\u3002": "Brings back 1 needed crafting parent card (missing first) + resources.",
    \u5B8C\u6210\u9996\u6B21\u57FA\u56E0\u5408\u6210\u8FDB\u5316: "Complete your first gene evolution",
    "\u5B8C\u6574\u5C55\u793A\u6BCF\u4E00\u9636\u7269\u79CD\u4EA7\u51FA\u4EC0\u4E48\u8D44\u6E90\u3001\u80FD\u4ECE\u54EA\u4E9B\u5361\u5305\u6389\u843D\u3001\u4EE5\u53CA\u5408\u6210\u8FDB\u5316\u6240\u9700\u6750\u6599\uFF08\u7B2C 7\u201310 \u9636\u4EC5\u9650\u5408\u6210\uFF09": "Shows each stage\u2019s resource output, pack drops, and crafting recipe (Stages 7\u201310 are craft-only).",
    "\u5B9E\u65F6\u67E5\u770B\u8C31\u7CFB\u52A0\u6210\u3001\u4E3B\u529B\u4EA7\u51FA\u6392\u884C\u300110 \u9879\u6F14\u5316\u91CC\u7A0B\u7891\u4E0E\u5B58\u6863\u7EDF\u8BA1": "View affinity bonuses, top producers, 10 evolution milestones, and save stats.",
    \u5BC6\u7801\u4E0D\u6B63\u786E: "Incorrect password",
    "\u5BC6\u7801\u957F\u5EA6\u81F3\u5C11\u9700\u8981 6 \u4F4D": "Password must be at least 6 characters",
    "\u5BC6\u7801\uFF08\u81F3\u5C11 6 \u4F4D\uFF0C\u672C\u5730\u52A0\u76D0 SHA-256 \u54C8\u5E0C\u5B58\u50A8\uFF09": "Password (6+ chars, salted SHA-256 locally)",
    "\u5BD2\u6B66\u7EAA\u5361\u5305\u5238 \xD71 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD72": "Cambrian Pack Ticket \xD71 + Primal Mutagen \xD72",
    "\u5BD2\u6B66\u7EAA\u5361\u5305\u5238 \xD72 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD73": "Cambrian Pack Ticket \xD72 + Primal Mutagen \xD73",
    \u5BD2\u6B66\u7EAA\u9057\u8FF9\u63A2\u7D22: "Cambrian Relic Expedition",
    \u5BD2\u6B66\u7EAA\u9738\u4E3B: "Cambrian Overlord",
    \u5BFC\u5165\u5230\u5F53\u524D\u5B58\u6863: "Import to Current Save",
    "\u5BFC\u5165\u5931\u8D25\uFF1A": "Import failed: ",
    "\u5C0F\u65F6\u4E0A\u9650\uFF09": "h cap)",
    \u5C0F\u961F\u6570\u636E\u65E0\u6548: "Invalid squad data",
    \u5C0F\u961F\u6700\u591A\u7F16\u5165: "Squad max size: ",
    "\u5C1A\u672A\u6301\u6709\u4EFB\u4F55\u5361\u724C\uFF0C\u5148\u53BB\u5F00\u514D\u8D39\u5361\u5305\u5427\uFF01": "No cards owned yet \u2014 open a free pack first!",
    \u5C1A\u672A\u6301\u6709\u8BE5\u7269\u79CD\u5361\u724C: "You do not own this species yet",
    \u5C1A\u672A\u6301\u6709: "Not owned",
    \u5C1A\u672A\u89E3\u9501\u8BE5\u6210\u5C31\u5FBD\u7AE0: "Badge not unlocked yet",
    "\u5C42 \xB7 \u5DF2\u901A\u5173": " \xB7 Cleared",
    "\u5C42 \xB7": " \xB7",
    "\u5C42\u80DC\u5229\uFF01\u8BF7\u9009\u62E9 1 \u9879\u57FA\u56E0\u7A81\u53D8\u5F3A\u5316\u5C0F\u961F\uFF1A": " cleared! Pick 1 gene mutation to buff your squad:",
    "\u5C42\uFF08\u5956\u52B1\u5DF2\u5168\u90E8\u4FDD\u7559\uFF09": " (all rewards kept)",
    "\u5C42\uFF09": ")",
    "\u5DF2\u4FDD\u5B58\u5728\u8FD9\u53F0\u8BBE\u5907\u4E0A\uFF0C\u8054\u7F51\u540E\u81EA\u52A8\u540C\u6B65": "Saved locally; syncs automatically when online",
    "\u5DF2\u51FA\u53D1\uFF01\u5927\u6210\u529F\u7387": " dispatched! Great success ",
    \u5DF2\u5207\u56DE\u5B8C\u6574\u89C6\u89C9\u6A21\u5F0F: "Switched to full Visual Mode",
    "\u5DF2\u5207\u56DE\u6E38\u5BA2\u5B58\u6863\uFF08\u4F60\u7684\u8D26\u53F7\u8FDB\u5EA6\u5DF2\u5B89\u5168\u4FDD\u7559\uFF09": "Switched to Guest save (your account is kept safe)",
    "\u5DF2\u5207\u6362\u81F3\u7EAF\u6587\u5B57\u6781\u7B80\u6A21\u5F0F\uFF08\u4E0D\u52A0\u8F7D\u56FE\u7247\u4E0E\u7279\u6548\uFF09": "Switched to Text-Only Mode (zero images & FX)",
    "\u5DF2\u53D1\u653E +": "Granted +",
    \u5DF2\u53D1\u73B0: "Discovered",
    \u5DF2\u53D6\u6D88\u4F69\u6234\u5FBD\u7AE0: "Badge unequipped",
    "\u5DF2\u53D6\u6D88\u6FC0\u6D3B\u300C": 'Deactivated "',
    "\u5DF2\u53EC\u56DE\u59D4\u6258\uFF0C\u5361\u724C\u5DF2\u89E3\u9664\u9501\u5B9A": "Expedition recalled; cards unlocked",
    "\u5DF2\u5728\u9876\u680F\u4F69\u6234\u5FBD\u7AE0\u300C": 'Equipped badge "',
    "\u5DF2\u5C06\u300C": 'Moved "',
    \u5DF2\u5F00\u5305: "Packs opened",
    "\u5DF2\u6301\u6709 \xD7": "Owned \xD7",
    "\u5DF2\u6309\u4EA7\u51FA\u4E0E 2/4 \u8C31\u7CFB\u7F81\u7ECA\u81EA\u52A8\u6392\u5E03\u751F\u6001\u76D8\uFF01": "Auto-deployed optimal board for output & 2/4 synergies!",
    "\u5DF2\u63D0\u7EAF 1 \u5F20\u300C": 'Recycled 1 "',
    "\u5DF2\u64A4\u79BB\u722C\u5854\uFF0C\u5171\u901A\u5173": "Extracted from Tower after ",
    "\u5DF2\u6838\u9500\u597D\u53CB\uFF1A": "Verified friend: ",
    \u5DF2\u81EA\u52A8\u7EC4\u5EFA\u6700\u4F18\u6218\u529B\u8BD5\u70BC\u5C0F\u961F: "Auto-built highest-power trial squad",
    "\u5DF2\u8FBE\u5355\u8D26\u53F7\u6838\u9500\u4E0A\u9650\uFF08": "Account redemption cap reached (",
    "\u5DF2\u9009\u62E9\u7A81\u53D8\u300C": 'Selected mutation "',
    \u5DF2\u9009: "Selected ",
    "\u5DF2\u901A\u5173\u5C42\u5956\u52B1\u5DF2\u5B9E\u65F6\u5165\u8D26\uFF0C\u5E78\u5B58\u4FDD\u5E95 25% \u8840\u3001\u9635\u4EA1 15% \u8840\u8FDB\u5165\u4E0B\u5C42": "Cleared rewards credited! Survivors enter next floor \u226525% HP, downed \u226515% HP.",
    \u5DF2\u91CD\u7F6E\u5B58\u6863: "Save reset",
    "\u5DF2\u9488\u5BF9\u300C": 'Auto-countered "',
    "\u5DF2\u9886\u53D6\u5FBD\u7AE0\u91CC\u7A0B\u7891\u5956\u52B1\uFF1A": "Claimed badge milestone reward: ",
    "\u5DF2\u9886\u53D6\u9080\u8BF7\u91CC\u7A0B\u7891\u5956\u52B1\uFF1A": "Claimed invite milestone reward: ",
    \u5DF2\u9886\u53D6: "Claimed",
    "\u5DF2\u9886\u65B0\u4EBA\u793C\u5305\uFF1A\u539F\u59CB\u6C64\u5238 \xD72 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD71 + 150 RNA\uFF01": "Welcome gift claimed: Soup Ticket \xD72 + Primal Mutagen \xD71 + 150 RNA!",
    \u5EFA\u8BAE\u7B2C: "Recommended S",
    "\u5F00 1 \u5305 (": "Open \xD71 (",
    "\u5F00\u5305\u6389\u843D\uFF1A": "Pack drops: ",
    "\u5F20 (": " cards (",
    "\u5F20 / \u5305 \xB7": " cards/pack \xB7",
    "\u5F20 \xB7 \u79BB\u7EBF\u4E0A\u9650 12 \u5C0F\u65F6": " cards \xB7 12h offline cap",
    "\u5F20 \xB7 \u8FDB\u5316": " cards \xB7 Evolutions",
    \u5F20\u5361\u724C: " cards",
    "\u5F20\u591A\u4F59\u666E\u901A\u5361\uFF1F\\n\u9884\u8BA1\u8FD4\u8FD8\uFF1A": " surplus Common cards?\\nExpected yield: ",
    "\u5F20\u591A\u4F59\u666E\u901A\u5361\uFF1A": " surplus Common cards: ",
    "\u5F20\u672A\u4E0A\u9635\u6216\u591A\u4F59\u526F\u672C\uFF0C\u5F53\u524D\u4EC5": " idle or spare copies, only ",
    \u5F20\u6F14\u5316\u5361\u724C: " evolution cards",
    \u5F20\u7269\u79CD\u5361: " species cards",
    "\u5F20\u95EA\u5149\uFF01\uFF09": " Shiny!)",
    "\u5F20\uFF09": ")",
    \u5F53\u524D\u4E0D\u5728\u53EF\u6218\u6597\u7684\u722C\u5854\u5C42\u6570: "Not on an active Tower floor",
    "\u5F53\u524D\u4E3A\u6E38\u5BA2\u6A21\u5F0F\uFF0C\u8BF7\u5148\u767B\u5F55\u8D26\u53F7": "Guest mode \u2014 please sign in first",
    "\u5F53\u524D\u4E3B\u529B\u4EA7\u51FA\u5361\u724C\uFF08Top 8\uFF09": "Top 8 Producing Cards",
    \u5F53\u524D\u5B9E\u9645\u4EA7\u51FA: "Current Output",
    \u5F53\u524D\u6301\u6709\u5361\u724C\u603B\u6570: "Total Cards Owned",
