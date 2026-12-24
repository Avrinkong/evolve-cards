(() => {
  // gefei/site-shell.js
  function initSiteShell() {
    let frame = document.querySelector("[data-gf-frame]");
    if (!frame) return;
    let baseSrc = frame.getAttribute("data-gf-src") || "";
    if (!baseSrc) return;
    let params = new URLSearchParams(location.search), safeRef = (params.get("ref") || "").trim().toUpperCase(), hasValidRef = /^EVO-[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{6}$/.test(safeRef), modeParam = (params.get("mode") || "").toLowerCase(), textParam = params.get("text"), wantText = modeParam === "text" || textParam === "1", applySrcParams = (extra = {}) => {
      try {
        let u = new URL(baseSrc, location.origin);
        hasValidRef && u.searchParams.set("ref", safeRef), wantText || extra.mode === "text" ? u.searchParams.set("mode", "text") : modeParam === "visual" && u.searchParams.set("mode", "visual"), frame.setAttribute("data-gf-src", u.toString());
      } catch {
      }
    };
    applySrcParams();
    let refBanner = document.getElementById("siteRefBanner");
    if (hasValidRef && refBanner) {
      let codeSlot = document.getElementById("siteRefCode");
      codeSlot && (codeSlot.textContent = safeRef), refBanner.hidden = !1;
    }
    let btnTextPlay = document.getElementById("btnTextOnlyPlay");
    btnTextPlay && btnTextPlay.addEventListener("click", () => {
      applySrcParams({ mode: "text" });
      let playTrigger = frame.querySelector("[data-gf-play]");
      playTrigger && playTrigger.click();
    });
    let slowTip = document.getElementById("siteFrameSlow"), showSlow = () => {
      slowTip && (slowTip.hidden = !1);
    };
    frame.addEventListener("gf:frame-timeout", showSlow), frame.addEventListener("gf:frame-error", showSlow), frame.addEventListener("gf:frame-loaded", () => {
      slowTip && (slowTip.hidden = !0);
    }), document.querySelectorAll(".site-faq details").forEach((det) => {
      det.addEventListener("toggle", () => {
        det.open ? det.setAttribute("data-open", "1") : det.removeAttribute("data-open");
      });
    });
  }

  // gefei/cards-gefei.json
  var cards_gefei_default = { version: 2, generated: "2026-12-21T06:43:23.823Z", tiers: [{ stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", base: 0.4, color: "#9aa3ad", res: "rna", resZh: "RNA" }, { stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", base: 1.6, color: "#4caf50", res: "dna", resZh: "DNA" }, { stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", base: 6, color: "#2196f3", res: "atp", resZh: "ATP" }, { stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", base: 22, color: "#9c27b0", res: "biomass", resZh: "\u751F\u7269\u8D28" }, { stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", base: 80, color: "#ff9800", res: "nutrient", resZh: "\u517B\u5206" }, { stage: 6, era: "land", eraZh: "\u767B\u9646", rarity: "LR", rarityZh: "\u795E\u8BDD", base: 300, color: "#f44336", res: "food", resZh: "\u98DF\u7269" }, { stage: 7, era: "tribe", eraZh: "\u667A\u6167\u90E8\u843D", rarity: "AR", rarityZh: "\u8FDC\u53E4", base: 1100, color: "#e91e63", res: "knowledge", resZh: "\u77E5\u8BC6" }, { stage: 8, era: "civ", eraZh: "\u6587\u660E", rarity: "GR", rarityZh: "\u521B\u4E16", base: 4e3, color: "#00e5ff", res: "energy", resZh: "\u80FD\u91CF" }, { stage: 9, era: "stellar", eraZh: "\u661F\u9645", rarity: "XR", rarityZh: "\u661F\u8FB0", base: 15e3, color: "#b388ff", res: "stardust", resZh: "\u661F\u5C18" }, { stage: 10, era: "singularity", eraZh: "\u5947\u70B9", rarity: "SG", rarityZh: "\u5947\u70B9", base: 6e4, color: "#ffffff", res: "stardust", resZh: "\u661F\u5C18" }], affinities: [{ id: "verdant", zh: "\u751F\u673A", palette: "emerald green and gold" }, { id: "spark", zh: "\u96F7\u7535", palette: "electric yellow and cyan" }, { id: "tide", zh: "\u6F6E\u6C50", palette: "deep blue and pearl white" }, { id: "ember", zh: "\u7194\u706B", palette: "crimson red and molten orange" }, { id: "stone", zh: "\u6676\u5CA9", palette: "amber and crystal purple" }, { id: "astral", zh: "\u661F\u8F89", palette: "violet and silver starlight" }], traits: [{ id: "sluggish", zh: "\u8FDF\u7F13", mult: 0.75 }, { id: "steady", zh: "\u7A33\u5B9A", mult: 0.9 }, { id: "balanced", zh: "\u5747\u8861", mult: 1 }, { id: "vigorous", zh: "\u65FA\u76DB", mult: 1.15 }, { id: "prolific", zh: "\u591A\u4EA7", mult: 1.35 }], variants: [{ id: "normal", zh: "\u666E\u901A", odds: 1, mult: 1 }, { id: "shiny", zh: "\u95EA\u5149", odds: 0.025, mult: 2.5 }, { id: "mutant", zh: "\u53D8\u5F02", odds: 25e-4, mult: 8 }, { id: "primal", zh: "\u539F\u521D", odds: 25e-5, mult: 30 }], packs: [{ id: "soup", zh: "\u539F\u59CB\u6C64\u5361\u5305", cards: 5, cost: { rna: 120 }, free_every_hours: 4, odds: { N: 0.85, R: 0.14, SR: 0.01 } }, { id: "prokaryote", zh: "\u539F\u6838\u5361\u5305", cards: 5, cost: { rna: 1200 }, unlock: { type: "stage1_species", count: 6, hint: "\u6536\u96C6 6 \u79CD\u539F\u59CB\u6C64\u5206\u5B50\uFF08\u6216\u89E3\u9501\u4EFB\u610F\u7B2C 2 \u9636\u5361\uFF09\u540E\u5F00\u653E" }, odds: { N: 0.6, R: 0.3, SR: 0.09, SSR: 0.01 } }, { id: "eukaryote", zh: "\u771F\u6838\u5361\u5305", cards: 5, cost: { dna: 2400 }, unlock: { type: "stage", stage: 2, hint: "\u5148\u901A\u8FC7\u539F\u6838\u5361\u5305\u6216\u5408\u6210\u83B7\u5F97\u4EFB\u610F\u7B2C 2 \u9636\u300C\u539F\u6838\u7EC6\u80DE\u300D\u4EA7\u51FA DNA" }, odds: { N: 0.3, R: 0.4, SR: 0.22, SSR: 0.075, UR: 5e-3 }, guarantee: { slot: "last", min: "R" } }, { id: "multicell", zh: "\u591A\u7EC6\u80DE\u5361\u5305", cards: 6, cost: { atp: 6e3 }, unlock: { type: "stage", stage: 3, hint: "\u5148\u83B7\u5F97\u4EFB\u610F\u7B2C 3 \u9636\u300C\u771F\u6838\u7EC6\u80DE\u300D\u5F00\u59CB\u4EA7\u51FA ATP" }, odds: { R: 0.3, SR: 0.4, SSR: 0.22, UR: 0.075, LR: 5e-3 }, guarantee: { slot: "last", min: "SR" } }, { id: "cambrian", zh: "\u5BD2\u6B66\u7EAA\u5927\u7206\u53D1", cards: 6, cost: { biomass: 18e3 }, unlock: { type: "stage", stage: 4, hint: "\u5148\u83B7\u5F97\u4EFB\u610F\u7B2C 4 \u9636\u300C\u591A\u7EC6\u80DE\u300D\u5F00\u59CB\u4EA7\u51FA\u751F\u7269\u8D28" }, odds: { SR: 0.35, SSR: 0.4, UR: 0.2, LR: 0.05 }, guarantee: { slot: "last", min: "SSR" }, pity: { packs: 30, min: "LR" } }], rules: { copies_per_parent: { "2": 3, "3": 3, "4": 2, "5": 2, "6": 2, "7": 2, "8": 1, "9": 1, "10": 1 }, affinity_bonus_per_species: 0.03, offline_cap_hours: 12, rate_formula: "\u6BCF\u79D2\u4EA7\u51FA = rate \xD7 \u53D8\u4F53\u500D\u7387 \xD7 (1 + \u540C\u8C31\u7CFB\u5DF2\u6536\u96C6\u7269\u79CD\u6570 \xD7 3%)", pack_max_stage: 6 }, cards: [{ id: "glycine-mote", name: "Glycine Mote", zh: "\u7518\u6C28\u9178", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "rna", resZh: "RNA", rate: 0.3, recipe: null, usedBy: ["rna-strand"], art: "/_a/glycine-mote.6926f0deec.webp", w: 640, h: 700 }, { id: "alanine-twin", name: "Alanine Twin", zh: "\u4E19\u6C28\u9178\u53CC\u5B50", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "rna", resZh: "RNA", rate: 0.54, recipe: null, usedBy: ["rna-strand", "ribozyme"], art: "/_a/alanine-twin.f7a7a05f25.webp", w: 640, h: 676 }, { id: "ribose-ring", name: "Ribose Ring", zh: "\u6838\u7CD6\u73AF", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "rna", resZh: "RNA", rate: 0.36, recipe: null, usedBy: ["ribozyme", "cyanobacterium"], art: "/_a/ribose-ring.a1157c3824.webp", w: 640, h: 700 }, { id: "peptide-thread", name: "Peptide Thread", zh: "\u80BD\u94FE", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "rna", resZh: "RNA", rate: 0.36, recipe: null, usedBy: ["cyanobacterium", "stromatolite-mat"], art: "/_a/peptide-thread.7cff6f124f.webp", w: 640, h: 681 }, { id: "porphyrin-ring", name: "Porphyrin Ring", zh: "\u535F\u5549\u73AF", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "rna", resZh: "RNA", rate: 0.46, recipe: null, usedBy: ["stromatolite-mat", "protocell-spark"], art: "/_a/porphyrin-ring.cac6383a26.webp", w: 640, h: 700 }, { id: "miller-spark", name: "Miller Spark", zh: "\u7C73\u52D2\u7535\u706B\u82B1", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "rna", resZh: "RNA", rate: 0.54, recipe: null, usedBy: ["protocell-spark", "atp-spinner"], art: "/_a/miller-spark.8ab9c4a8fd.webp", w: 640, h: 700 }, { id: "phosphate-flicker", name: "Phosphate Flicker", zh: "\u78F7\u9178\u95EA\u5149", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "rna", resZh: "RNA", rate: 0.46, recipe: null, usedBy: ["atp-spinner"], art: "/_a/phosphate-flicker.87b62f9b26.webp", w: 640, h: 676 }, { id: "electron-drifter", name: "Electron Drifter", zh: "\u6E38\u79BB\u7535\u5B50", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "rna", resZh: "RNA", rate: 0.3, recipe: null, usedBy: ["flagellum-darter"], art: "/_a/electron-drifter.ab52243de7.webp", w: 640, h: 677 }, { id: "ion-pair", name: "Ion Pair", zh: "\u79BB\u5B50\u5BF9", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "rna", resZh: "RNA", rate: 0.46, recipe: null, usedBy: ["flagellum-darter", "geobacter-wire"], art: "/_a/ion-pair.10d3e9fc72.webp", w: 640, h: 700 }, { id: "iron-sulfur-spark", name: "Iron-Sulfur Spark", zh: "\u94C1\u786B\u7C07", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "rna", resZh: "RNA", rate: 0.54, recipe: null, usedBy: ["geobacter-wire", "vesicle-protocell"], art: "/_a/iron-sulfur-spark.6f8ee697c1.webp", w: 640, h: 700 }, { id: "lipid-bubble", name: "Lipid Bubble", zh: "\u8102\u8D28\u6CE1", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "rna", resZh: "RNA", rate: 0.46, recipe: null, usedBy: ["vesicle-protocell", "membrane-sac"], art: "/_a/lipid-bubble.bd3dc8f1d5.webp", w: 640, h: 700 }, { id: "brine-droplet", name: "Brine Droplet", zh: "\u76D0\u6C34\u6EF4", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "rna", resZh: "RNA", rate: 0.36, recipe: null, usedBy: ["membrane-sac", "halobacterium"], art: "/_a/brine-droplet.4938e7581e.webp", w: 640, h: 700 }, { id: "foam-vesicle", name: "Foam Vesicle", zh: "\u6CE1\u6CAB\u5C0F\u56CA", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "rna", resZh: "RNA", rate: 0.46, recipe: null, usedBy: ["halobacterium", "glow-vibrio"], art: "/_a/foam-vesicle.467747b3fc.webp", w: 640, h: 700 }, { id: "tidepool-drop", name: "Tidepool Drop", zh: "\u6F6E\u6C60\u6C34\u6EF4", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "rna", resZh: "RNA", rate: 0.46, recipe: null, usedBy: ["glow-vibrio"], art: "/_a/tidepool-drop.4a1973ec4b.webp", w: 640, h: 700 }, { id: "micelle-swirl", name: "Micelle Swirl", zh: "\u80F6\u675F\u6F29\u6DA1", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "rna", resZh: "RNA", rate: 0.46, recipe: null, usedBy: ["thermophile"], art: "/_a/micelle-swirl.0ab6b96968.webp", w: 640, h: 679 }, { id: "vent-plume", name: "Vent Plume", zh: "\u70ED\u6CC9\u70DF\u67F1", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "balanced", traitZh: "\u5747\u8861", res: "rna", resZh: "RNA", rate: 0.4, recipe: null, usedBy: ["thermophile", "sulfur-archaeon"], art: "/_a/vent-plume.0c3aecc2b4.webp", w: 640, h: 700 }, { id: "sulfur-globule", name: "Sulfur Globule", zh: "\u786B\u78FA\u7403", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "rna", resZh: "RNA", rate: 0.36, recipe: null, usedBy: ["sulfur-archaeon", "methanogen"], art: "/_a/sulfur-globule.1aa62e7823.webp", w: 640, h: 700 }, { id: "methane-wisp", name: "Methane Wisp", zh: "\u7532\u70F7\u6C14\u56E2", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "rna", resZh: "RNA", rate: 0.3, recipe: null, usedBy: ["methanogen", "vent-bacterium"], art: "/_a/methane-wisp.176e5a2e96.webp", w: 640, h: 700 }, { id: "cyanide-flame", name: "Cyanide Flame", zh: "\u6C30\u5316\u6C22\u706B\u82D7", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "rna", resZh: "RNA", rate: 0.54, recipe: null, usedBy: ["vent-bacterium", "iron-bacterium"], art: "/_a/cyanide-flame.b69286c3ce.webp", w: 640, h: 700 }, { id: "ammonia-haze", name: "Ammonia Haze", zh: "\u6C28\u6C14\u96FE", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "balanced", traitZh: "\u5747\u8861", res: "rna", resZh: "RNA", rate: 0.4, recipe: null, usedBy: ["iron-bacterium", "magnetotactic-chain"], art: "/_a/ammonia-haze.7ba5de8fd0.webp", w: 640, h: 700 }, { id: "clay-crystal", name: "Clay Crystal", zh: "\u9ECF\u571F\u6676\u7247", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "rna", resZh: "RNA", rate: 0.54, recipe: null, usedBy: ["magnetotactic-chain"], art: "/_a/clay-crystal.ca3df90074.webp", w: 640, h: 700 }, { id: "pyrite-grain", name: "Pyrite Grain", zh: "\u9EC4\u94C1\u77FF\u7C92", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "rna", resZh: "RNA", rate: 0.54, recipe: null, usedBy: ["clay-replicator"], art: "/_a/pyrite-grain.6ad8abd70a.webp", w: 640, h: 700 }, { id: "silica-bead", name: "Silica Bead", zh: "\u7845\u77F3\u73E0", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "balanced", traitZh: "\u5747\u8861", res: "rna", resZh: "RNA", rate: 0.4, recipe: null, usedBy: ["clay-replicator", "endolith"], art: "/_a/silica-bead.b04def89bc.webp", w: 640, h: 700 }, { id: "mineral-pore", name: "Mineral Pore", zh: "\u77FF\u7269\u5B54\u6D1E", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "rna", resZh: "RNA", rate: 0.3, recipe: null, usedBy: ["endolith", "panspermia-spore"], art: "/_a/mineral-pore.0e40465c4d.webp", w: 640, h: 700 }, { id: "meteorite-amino", name: "Meteorite Amino", zh: "\u9668\u77F3\u6C28\u57FA\u9178", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "balanced", traitZh: "\u5747\u8861", res: "rna", resZh: "RNA", rate: 0.4, recipe: null, usedBy: ["panspermia-spore", "deinococcus-shield"], art: "/_a/meteorite-amino.584b3dbd2f.webp", w: 640, h: 700 }, { id: "comet-ice-shard", name: "Comet Ice Shard", zh: "\u5F57\u661F\u51B0\u5C51", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "balanced", traitZh: "\u5747\u8861", res: "rna", resZh: "RNA", rate: 0.4, recipe: null, usedBy: ["deinococcus-shield", "comet-microbe"], art: "/_a/comet-ice-shard.073afdabb7.webp", w: 640, h: 700 }, { id: "stardust-grain", name: "Stardust Grain", zh: "\u661F\u5C18\u9897\u7C92", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "rna", resZh: "RNA", rate: 0.3, recipe: null, usedBy: ["comet-microbe", "archaea-nomad"], art: "/_a/stardust-grain.8a1249313e.webp", w: 640, h: 700 }, { id: "cosmic-ray-mote", name: "Cosmic Ray Mote", zh: "\u5B87\u5B99\u5C04\u7EBF\u7C92\u5B50", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "rna", resZh: "RNA", rate: 0.36, recipe: null, usedBy: ["archaea-nomad"], art: "/_a/cosmic-ray-mote.becc077b22.webp", w: 640, h: 700 }, { id: "rna-strand", name: "RNA Strand", zh: "RNA \u94FE", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "dna", resZh: "DNA", rate: 2.16, recipe: { parents: [{ id: "glycine-mote", copies: 3 }, { id: "alanine-twin", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["chloroplast-cell"], art: "/_a/rna-strand.5c08d456b9.webp", w: 640, h: 700 }, { id: "ribozyme", name: "Ribozyme", zh: "\u6838\u9176", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "dna", resZh: "DNA", rate: 1.84, recipe: { parents: [{ id: "alanine-twin", copies: 3 }, { id: "ribose-ring", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["chloroplast-cell", "green-alga"], art: "/_a/ribozyme.a6e1fc081c.webp", w: 640, h: 700 }, { id: "cyanobacterium", name: "Cyanobacterium", zh: "\u84DD\u7EC6\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "dna", resZh: "DNA", rate: 1.44, recipe: { parents: [{ id: "ribose-ring", copies: 3 }, { id: "peptide-thread", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["green-alga", "euglena"], art: "/_a/cyanobacterium.38e774e3cd.webp", w: 640, h: 700 }, { id: "stromatolite-mat", name: "Stromatolite Mat", zh: "\u53E0\u5C42\u77F3\u83CC\u6BEF", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "dna", resZh: "DNA", rate: 1.84, recipe: { parents: [{ id: "peptide-thread", copies: 3 }, { id: "porphyrin-ring", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["euglena", "mitochondrion-engine"], art: "/_a/stromatolite-mat.b2f294592e.webp", w: 640, h: 700 }, { id: "protocell-spark", name: "Protocell Spark", zh: "\u539F\u59CB\u7EC6\u80DE", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "dna", resZh: "DNA", rate: 1.2, recipe: { parents: [{ id: "porphyrin-ring", copies: 3 }, { id: "miller-spark", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["mitochondrion-engine", "paramecium-dart"], art: "/_a/protocell-spark.2aa15ce631.webp", w: 640, h: 427 }, { id: "atp-spinner", name: "ATP Spinner", zh: "ATP \u5408\u6210\u9176", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "dna", resZh: "DNA", rate: 1.44, recipe: { parents: [{ id: "miller-spark", copies: 3 }, { id: "phosphate-flicker", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["paramecium-dart"], art: "/_a/atp-spinner.9af32d679c.webp", w: 640, h: 699 }, { id: "flagellum-darter", name: "Flagellum Darter", zh: "\u97AD\u6BDB\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "dna", resZh: "DNA", rate: 1.44, recipe: { parents: [{ id: "electron-drifter", copies: 3 }, { id: "ion-pair", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["dinoflagellate-spark"], art: "/_a/flagellum-darter.31192c5288.webp", w: 640, h: 427 }, { id: "geobacter-wire", name: "Geobacter Wire", zh: "\u5730\u6746\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "balanced", traitZh: "\u5747\u8861", res: "dna", resZh: "DNA", rate: 1.6, recipe: { parents: [{ id: "ion-pair", copies: 3 }, { id: "iron-sulfur-spark", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["dinoflagellate-spark", "amoeba"], art: "/_a/geobacter-wire.dd155fd132.webp", w: 640, h: 700 }, { id: "vesicle-protocell", name: "Vesicle Protocell", zh: "\u56CA\u6CE1\u539F\u7EC6\u80DE", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "dna", resZh: "DNA", rate: 1.44, recipe: { parents: [{ id: "iron-sulfur-spark", copies: 3 }, { id: "lipid-bubble", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["amoeba", "diatom"], art: "/_a/vesicle-protocell.f3431daa68.webp", w: 640, h: 427 }, { id: "membrane-sac", name: "Membrane Sac", zh: "\u819C\u56CA", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "balanced", traitZh: "\u5747\u8861", res: "dna", resZh: "DNA", rate: 1.6, recipe: { parents: [{ id: "lipid-bubble", copies: 3 }, { id: "brine-droplet", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["diatom", "vorticella-bell"], art: "/_a/membrane-sac.7ea749af56.webp", w: 640, h: 700 }, { id: "halobacterium", name: "Halobacterium", zh: "\u55DC\u76D0\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "dna", resZh: "DNA", rate: 1.84, recipe: { parents: [{ id: "brine-droplet", copies: 3 }, { id: "foam-vesicle", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["vorticella-bell", "red-alga-ember"], art: "/_a/halobacterium.d3d925ae6b.webp", w: 640, h: 700 }, { id: "glow-vibrio", name: "Glow Vibrio", zh: "\u53D1\u5149\u5F27\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "dna", resZh: "DNA", rate: 1.44, recipe: { parents: [{ id: "foam-vesicle", copies: 3 }, { id: "tidepool-drop", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["red-alga-ember"], art: "/_a/glow-vibrio.78677318b0.webp", w: 640, h: 700 }, { id: "thermophile", name: "Thermophile", zh: "\u55DC\u70ED\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "dna", resZh: "DNA", rate: 1.44, recipe: { parents: [{ id: "micelle-swirl", copies: 3 }, { id: "vent-plume", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["nucleus-forge"], art: "/_a/thermophile.dde07a0169.webp", w: 640, h: 661 }, { id: "sulfur-archaeon", name: "Sulfur Archaeon", zh: "\u786B\u53E4\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "balanced", traitZh: "\u5747\u8861", res: "dna", resZh: "DNA", rate: 1.6, recipe: { parents: [{ id: "vent-plume", copies: 3 }, { id: "sulfur-globule", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["nucleus-forge", "furnace-ciliate"], art: "/_a/sulfur-archaeon.b1f3ef26dd.webp", w: 640, h: 680 }, { id: "methanogen", name: "Methanogen", zh: "\u4EA7\u7532\u70F7\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "dna", resZh: "DNA", rate: 1.2, recipe: { parents: [{ id: "sulfur-globule", copies: 3 }, { id: "methane-wisp", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["furnace-ciliate", "radiolarian-lattice"], art: "/_a/methanogen.a897a467df.webp", w: 640, h: 700 }, { id: "vent-bacterium", name: "Vent Bacterium", zh: "\u70ED\u6CC9\u7EC6\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "balanced", traitZh: "\u5747\u8861", res: "dna", resZh: "DNA", rate: 1.6, recipe: { parents: [{ id: "methane-wisp", copies: 3 }, { id: "cyanide-flame", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["radiolarian-lattice", "coccolithophore"], art: "/_a/vent-bacterium.6b1b46e19c.webp", w: 640, h: 700 }, { id: "iron-bacterium", name: "Iron Bacterium", zh: "\u94C1\u7EC6\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "dna", resZh: "DNA", rate: 1.44, recipe: { parents: [{ id: "cyanide-flame", copies: 3 }, { id: "ammonia-haze", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["coccolithophore", "foraminifera-shell"], art: "/_a/iron-bacterium.afd0eb3ecb.webp", w: 640, h: 677 }, { id: "magnetotactic-chain", name: "Magnetotactic Chain", zh: "\u8D8B\u78C1\u7EC6\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "dna", resZh: "DNA", rate: 1.84, recipe: { parents: [{ id: "ammonia-haze", copies: 3 }, { id: "clay-crystal", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["foraminifera-shell"], art: "/_a/magnetotactic-chain.7d7a54c5b0.webp", w: 640, h: 700 }, { id: "clay-replicator", name: "Clay Replicator", zh: "\u9ECF\u571F\u590D\u5236\u5B50", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "dna", resZh: "DNA", rate: 1.2, recipe: { parents: [{ id: "pyrite-grain", copies: 3 }, { id: "silica-bead", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["testate-amoeba"], art: "/_a/clay-replicator.1c3100f620.webp", w: 640, h: 700 }, { id: "endolith", name: "Endolith", zh: "\u77F3\u5185\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "dna", resZh: "DNA", rate: 1.44, recipe: { parents: [{ id: "silica-bead", copies: 3 }, { id: "mineral-pore", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["testate-amoeba", "slime-mold-web"], art: "/_a/endolith.d571a578f6.webp", w: 640, h: 680 }, { id: "panspermia-spore", name: "Panspermia Spore", zh: "\u80DA\u79CD\u5B62\u5B50", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "dna", resZh: "DNA", rate: 1.2, recipe: { parents: [{ id: "mineral-pore", copies: 3 }, { id: "meteorite-amino", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["slime-mold-web", "choanoflagellate"], art: "/_a/panspermia-spore.5290f72de9.webp", w: 640, h: 700 }, { id: "deinococcus-shield", name: "Deinococcus Shield", zh: "\u8010\u8F90\u5C04\u7403\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "balanced", traitZh: "\u5747\u8861", res: "dna", resZh: "DNA", rate: 1.6, recipe: { parents: [{ id: "meteorite-amino", copies: 3 }, { id: "comet-ice-shard", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["choanoflagellate", "yeast-bud"], art: "/_a/deinococcus-shield.dae98d40e0.webp", w: 640, h: 427 }, { id: "comet-microbe", name: "Comet Microbe", zh: "\u5F57\u661F\u5FAE\u751F\u7269", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "dna", resZh: "DNA", rate: 1.2, recipe: { parents: [{ id: "comet-ice-shard", copies: 3 }, { id: "stardust-grain", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["yeast-bud", "stentor-trumpet"], art: "/_a/comet-microbe.8400c0fa03.webp", w: 640, h: 700 }, { id: "archaea-nomad", name: "Archaea Nomad", zh: "\u6E38\u8361\u53E4\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "balanced", traitZh: "\u5747\u8861", res: "dna", resZh: "DNA", rate: 1.6, recipe: { parents: [{ id: "stardust-grain", copies: 3 }, { id: "cosmic-ray-mote", copies: 3 }], cost: { rna: 1500 } }, usedBy: ["stentor-trumpet"], art: "/_a/archaea-nomad.8f6f50700e.webp", w: 640, h: 681 }, { id: "chloroplast-cell", name: "Chloroplast Cell", zh: "\u53F6\u7EFF\u4F53\u7EC6\u80DE", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "balanced", traitZh: "\u5747\u8861", res: "atp", resZh: "ATP", rate: 6, recipe: { parents: [{ id: "rna-strand", copies: 3 }, { id: "ribozyme", copies: 3 }], cost: { dna: 6500 } }, usedBy: ["volvox-sphere"], art: "/_a/chloroplast-cell.e6cbd9bedc.webp", w: 640, h: 700 }, { id: "green-alga", name: "Green Alga", zh: "\u8863\u85FB", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "atp", resZh: "ATP", rate: 8.1, recipe: { parents: [{ id: "ribozyme", copies: 3 }, { id: "cyanobacterium", copies: 3 }], cost: { dna: 6500 } }, usedBy: ["volvox-sphere", "kelp-frond"], art: "/_a/green-alga.023bb79a88.webp", w: 640, h: 680 }, { id: "euglena", name: "Euglena", zh: "\u773C\u866B", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "atp", resZh: "ATP", rate: 4.5, recipe: { parents: [{ id: "cyanobacterium", copies: 3 }, { id: "stromatolite-mat", copies: 3 }], cost: { dna: 6500 } }, usedBy: ["kelp-frond", "lichen-crust"], art: "/_a/euglena.6a144e5765.webp", w: 640, h: 960 }, { id: "mitochondrion-engine", name: "Mitochondrion Engine", zh: "\u7EBF\u7C92\u4F53\u5F15\u64CE", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "atp", resZh: "ATP", rate: 4.5, recipe: { parents: [{ id: "stromatolite-mat", copies: 3 }, { id: "protocell-spark", copies: 3 }], cost: { dna: 6500 } }, usedBy: ["lichen-crust", "comb-jelly"], art: "/_a/mitochondrion-engine.5fea1da183.webp", w: 640, h: 700 }, { id: "paramecium-dart", name: "Paramecium Dart", zh: "\u8349\u5C65\u866B", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "atp", resZh: "ATP", rate: 8.1, recipe: { parents: [{ id: "protocell-spark", copies: 3 }, { id: "atp-spinner", copies: 3 }], cost: { dna: 6500 } }, usedBy: ["comb-jelly"], art: "/_a/paramecium-dart.e5dba636dd.webp", w: 640, h: 853 }, { id: "dinoflagellate-spark", name: "Dinoflagellate Spark", zh: "\u7532\u85FB", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "atp", resZh: "ATP", rate: 6.9, recipe: { parents: [{ id: "flagellum-darter", copies: 3 }, { id: "geobacter-wire", copies: 3 }], cost: { dna: 6500 } }, usedBy: ["hydra"], art: "/_a/dinoflagellate-spark.9a785b8c65.webp", w: 640, h: 700 }, { id: "amoeba", name: "Amoeba", zh: "\u53D8\u5F62\u866B", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "atp", resZh: "ATP", rate: 8.1, recipe: { parents: [{ id: "geobacter-wire", copies: 3 }, { id: "vesicle-protocell", copies: 3 }], cost: { dna: 6500 } }, usedBy: ["hydra", "rotifer-wheel"], art: "/_a/amoeba.6a84bba4bc.webp", w: 640, h: 700 }, { id: "diatom", name: "Diatom", zh: "\u7845\u85FB", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "balanced", traitZh: "\u5747\u8861", res: "atp", resZh: "ATP", rate: 6, recipe: { parents: [{ id: "vesicle-protocell", copies: 3 }, { id: "membrane-sac", copies: 3 }], cost: { dna: 6500 } }, usedBy: ["rotifer-wheel", "sea-sponge"], art: "/_a/diatom.20794248b2.webp", w: 640, h: 700 }, { id: "vorticella-bell", name: "Vorticella Bell", zh: "\u949F\u5F62\u866B", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "atp", resZh: "ATP", rate: 4.5, recipe: { parents: [{ id: "membrane-sac", copies: 3 }, { id: "halobacterium", copies: 3 }], cost: { dna: 6500 } }, usedBy: ["sea-sponge", "placozoan-disk"], art: "/_a/vorticella-bell.8388b83994.webp", w: 640, h: 700 }, { id: "red-alga-ember", name: "Red Alga Ember", zh: "\u7EA2\u85FB", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "balanced", traitZh: "\u5747\u8861", res: "atp", resZh: "ATP", rate: 6, recipe: { parents: [{ id: "halobacterium", copies: 3 }, { id: "glow-vibrio", copies: 3 }], cost: { dna: 6500 } }, usedBy: ["placozoan-disk"], art: "/_a/red-alga-ember.5b4270ab2c.webp", w: 640, h: 700 }, { id: "nucleus-forge", name: "Nucleus Forge", zh: "\u7EC6\u80DE\u6838\u7194\u7089", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "balanced", traitZh: "\u5747\u8861", res: "atp", resZh: "ATP", rate: 6, recipe: { parents: [{ id: "thermophile", copies: 3 }, { id: "sulfur-archaeon", copies: 3 }], cost: { dna: 6500 } }, usedBy: ["sea-pen"], art: "/_a/nucleus-forge.f791898212.webp", w: 640, h: 700 }, { id: "furnace-ciliate", name: "Furnace Ciliate", zh: "\u7194\u7089\u7EA4\u6BDB\u866B", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "atp", resZh: "ATP", rate: 8.1, recipe: { parents: [{ id: "sulfur-archaeon", copies: 3 }, { id: "methanogen", copies: 3 }], cost: { dna: 6500 } }, usedBy: ["sea-pen", "fire-coral-polyp"], art: "/_a/furnace-ciliate.a7dfb1a94e.webp", w: 640, h: 700 }, { id: "radiolarian-lattice", name: "Radiolarian Lattice", zh: "\u653E\u5C04\u866B", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "atp", resZh: "ATP", rate: 4.5, recipe: { parents: [{ id: "methanogen", copies: 3 }, { id: "vent-bacterium", copies: 3 }], cost: { dna: 6500 } }, usedBy: ["fire-coral-polyp", "ember-flatworm"], art: "/_a/radiolarian-lattice.b4f09cb7e0.webp", w: 640, h: 700 }, { id: "coccolithophore", name: "Coccolithophore", zh: "\u9897\u77F3\u85FB", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "atp", resZh: "ATP", rate: 6.9, recipe: { parents: [{ id: "vent-bacterium", copies: 3 }, { id: "iron-bacterium", copies: 3 }], cost: { dna: 6500 } }, usedBy: ["ember-flatworm", "dickinsonia-quilt"], art: "/_a/coccolithophore.2474d68306.webp", w: 640, h: 640 }, { id: "foraminifera-shell", name: "Foraminifera Shell", zh: "\u6709\u5B54\u866B", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "atp", resZh: "ATP", rate: 8.1, recipe: { parents: [{ id: "iron-bacterium", copies: 3 }, { id: "magnetotactic-chain", copies: 3 }], cost: { dna: 6500 } }, usedBy: ["dickinsonia-quilt"], art: "/_a/foraminifera-shell.ace853acaf.webp", w: 640, h: 681 }, { id: "testate-amoeba", name: "Testate Amoeba", zh: "\u6709\u58F3\u53D8\u5F62\u866B", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "atp", resZh: "ATP", rate: 6.9, recipe: { parents: [{ id: "clay-replicator", copies: 3 }, { id: "endolith", copies: 3 }], cost: { dna: 6500 } }, usedBy: ["charnia-frond"], art: "/_a/testate-amoeba.c2278f702c.webp", w: 640, h: 700 }, { id: "slime-mold-web", name: "Slime Mold Web", zh: "\u9ECF\u83CC\u7F51\u7EDC", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "balanced", traitZh: "\u5747\u8861", res: "atp", resZh: "ATP", rate: 6, recipe: { parents: [{ id: "endolith", copies: 3 }, { id: "panspermia-spore", copies: 3 }], cost: { dna: 6500 } }, usedBy: ["charnia-frond", "kimberella"], art: "/_a/slime-mold-web.52fe41b46b.webp", w: 640, h: 700 }, { id: "choanoflagellate", name: "Choanoflagellate", zh: "\u9886\u97AD\u6BDB\u866B", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "atp", resZh: "ATP", rate: 4.5, recipe: { parents: [{ id: "panspermia-spore", copies: 3 }, { id: "deinococcus-shield", copies: 3 }], cost: { dna: 6500 } }, usedBy: ["kimberella", "mycelium-web"], art: "/_a/choanoflagellate.74fb0b87c7.webp", w: 640, h: 700 }, { id: "yeast-bud", name: "Yeast Bud", zh: "\u9175\u6BCD\u82BD", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "atp", resZh: "ATP", rate: 4.5, recipe: { parents: [{ id: "deinococcus-shield", copies: 3 }, { id: "comet-microbe", copies: 3 }], cost: { dna: 6500 } }, usedBy: ["mycelium-web", "glowing-nematode"], art: "/_a/yeast-bud.53539f6d05.webp", w: 640, h: 677 }, { id: "stentor-trumpet", name: "Stentor Trumpet", zh: "\u5587\u53ED\u866B", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "atp", resZh: "ATP", rate: 8.1, recipe: { parents: [{ id: "comet-microbe", copies: 3 }, { id: "archaea-nomad", copies: 3 }], cost: { dna: 6500 } }, usedBy: ["glowing-nematode"], art: "/_a/stentor-trumpet.cfbe0892c0.webp", w: 640, h: 700 }, { id: "volvox-sphere", name: "Volvox Sphere", zh: "\u56E2\u85FB", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 25.3, recipe: { parents: [{ id: "chloroplast-cell", copies: 2 }, { id: "green-alga", copies: 2 }], cost: { atp: 3e4 } }, usedBy: ["crinoid-lily"], art: "/_a/volvox-sphere.8ba6166b6b.webp", w: 640, h: 655 }, { id: "kelp-frond", name: "Kelp Frond", zh: "\u6D77\u5E26\u53F6", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 19.8, recipe: { parents: [{ id: "green-alga", copies: 2 }, { id: "euglena", copies: 2 }], cost: { atp: 3e4 } }, usedBy: ["crinoid-lily", "kelpwyrm"], art: "/_a/kelp-frond.13d2febbd5.webp", w: 640, h: 700 }, { id: "lichen-crust", name: "Lichen Crust", zh: "\u5730\u8863", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "balanced", traitZh: "\u5747\u8861", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 22, recipe: { parents: [{ id: "euglena", copies: 2 }, { id: "mitochondrion-engine", copies: 2 }], cost: { atp: 3e4 } }, usedBy: ["kelpwyrm", "electric-ray"], art: "/_a/lichen-crust.cd26382de5.webp", w: 640, h: 700 }, { id: "comb-jelly", name: "Comb Jelly", zh: "\u6809\u6C34\u6BCD", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 16.5, recipe: { parents: [{ id: "mitochondrion-engine", copies: 2 }, { id: "paramecium-dart", copies: 2 }], cost: { atp: 3e4 } }, usedBy: ["electric-ray"], art: "/_a/comb-jelly.039ac67dc7.webp", w: 640, h: 700 }, { id: "hydra", name: "Hydra", zh: "\u6C34\u8785", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 19.8, recipe: { parents: [{ id: "dinoflagellate-spark", copies: 2 }, { id: "amoeba", copies: 2 }], cost: { atp: 3e4 } }, usedBy: ["lantern-jellyfish"], art: "/_a/hydra.c1a546f069.webp", w: 640, h: 700 }, { id: "rotifer-wheel", name: "Rotifer Wheel", zh: "\u8F6E\u866B", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "balanced", traitZh: "\u5747\u8861", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 22, recipe: { parents: [{ id: "amoeba", copies: 2 }, { id: "diatom", copies: 2 }], cost: { atp: 3e4 } }, usedBy: ["lantern-jellyfish", "nautilus"], art: "/_a/rotifer-wheel.194ad6a5b9.webp", w: 640, h: 700 }, { id: "sea-sponge", name: "Sea Sponge", zh: "\u6D77\u7EF5", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 25.3, recipe: { parents: [{ id: "diatom", copies: 2 }, { id: "vorticella-bell", copies: 2 }], cost: { atp: 3e4 } }, usedBy: ["nautilus", "coelacanth"], art: "/_a/sea-sponge.2d935ca3bb.webp", w: 640, h: 700 }, { id: "placozoan-disk", name: "Placozoan Disk", zh: "\u6241\u76D8\u52A8\u7269", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 29.7, recipe: { parents: [{ id: "vorticella-bell", copies: 2 }, { id: "red-alga-ember", copies: 2 }], cost: { atp: 3e4 } }, usedBy: ["coelacanth"], art: "/_a/placozoan-disk.424e335420.webp", w: 640, h: 655 }, { id: "sea-pen", name: "Sea Pen", zh: "\u6D77\u9CC3", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 16.5, recipe: { parents: [{ id: "nucleus-forge", copies: 2 }, { id: "furnace-ciliate", copies: 2 }], cost: { atp: 3e4 } }, usedBy: ["anomalocaris"], art: "/_a/sea-pen.720c96c30a.webp", w: 640, h: 853 }, { id: "fire-coral-polyp", name: "Fire Coral Polyp", zh: "\u706B\u73CA\u745A", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 29.7, recipe: { parents: [{ id: "furnace-ciliate", copies: 2 }, { id: "radiolarian-lattice", copies: 2 }], cost: { atp: 3e4 } }, usedBy: ["anomalocaris", "sea-scorpion"], art: "/_a/fire-coral-polyp.774ced3fc2.webp", w: 640, h: 700 }, { id: "ember-flatworm", name: "Ember Flatworm", zh: "\u706B\u7130\u6241\u866B", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 29.7, recipe: { parents: [{ id: "radiolarian-lattice", copies: 2 }, { id: "coccolithophore", copies: 2 }], cost: { atp: 3e4 } }, usedBy: ["sea-scorpion", "trilobite"], art: "/_a/ember-flatworm.d299718723.webp", w: 640, h: 700 }, { id: "dickinsonia-quilt", name: "Dickinsonia Quilt", zh: "\u72C4\u66F4\u900A\u6C34\u6BCD", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 29.7, recipe: { parents: [{ id: "coccolithophore", copies: 2 }, { id: "foraminifera-shell", copies: 2 }], cost: { atp: 3e4 } }, usedBy: ["trilobite"], art: "/_a/dickinsonia-quilt.ae565bf2fe.webp", w: 640, h: 700 }, { id: "charnia-frond", name: "Charnia Frond", zh: "\u6070\u5C3C\u866B", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 19.8, recipe: { parents: [{ id: "testate-amoeba", copies: 2 }, { id: "slime-mold-web", copies: 2 }], cost: { atp: 3e4 } }, usedBy: ["ammonite"], art: "/_a/charnia-frond.3ea11d8166.webp", w: 640, h: 700 }, { id: "kimberella", name: "Kimberella", zh: "\u91D1\u4F2F\u62C9\u866B", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 16.5, recipe: { parents: [{ id: "slime-mold-web", copies: 2 }, { id: "choanoflagellate", copies: 2 }], cost: { atp: 3e4 } }, usedBy: ["ammonite", "opabinia"], art: "/_a/kimberella.5ac675c579.webp", w: 640, h: 427 }, { id: "mycelium-web", name: "Mycelium Web", zh: "\u83CC\u4E1D\u7F51\u7EDC", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 25.3, recipe: { parents: [{ id: "choanoflagellate", copies: 2 }, { id: "yeast-bud", copies: 2 }], cost: { atp: 3e4 } }, usedBy: ["opabinia", "hallucigenia"], art: "/_a/mycelium-web.686e9c1a83.webp", w: 640, h: 700 }, { id: "glowing-nematode", name: "Glowing Nematode", zh: "\u53D1\u5149\u7EBF\u866B", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 16.5, recipe: { parents: [{ id: "yeast-bud", copies: 2 }, { id: "stentor-trumpet", copies: 2 }], cost: { atp: 3e4 } }, usedBy: ["hallucigenia"], art: "/_a/glowing-nematode.3df1f6cc62.webp", w: 640, h: 700 }, { id: "crinoid-lily", name: "Crinoid Lily", zh: "\u6D77\u767E\u5408", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "balanced", traitZh: "\u5747\u8861", res: "nutrient", resZh: "\u517B\u5206", rate: 80, recipe: { parents: [{ id: "volvox-sphere", copies: 2 }, { id: "kelp-frond", copies: 2 }], cost: { biomass: 165e3 } }, usedBy: ["canopy-titan"], art: "/_a/crinoid-lily.bcbc034f04.webp", w: 640, h: 700 }, { id: "kelpwyrm", name: "Kelpwyrm", zh: "\u5DE8\u85FB\u6D77\u86C7", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "nutrient", resZh: "\u517B\u5206", rate: 72, recipe: { parents: [{ id: "kelp-frond", copies: 2 }, { id: "lichen-crust", copies: 2 }], cost: { biomass: 165e3 } }, usedBy: ["canopy-titan", "meganeura"], art: "/_a/kelpwyrm.448e672da3.webp", w: 640, h: 700 }, { id: "electric-ray", name: "Electric Ray", zh: "\u7535\u9CD0", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "nutrient", resZh: "\u517B\u5206", rate: 72, recipe: { parents: [{ id: "lichen-crust", copies: 2 }, { id: "comb-jelly", copies: 2 }], cost: { biomass: 165e3 } }, usedBy: ["meganeura", "thunder-raptor"], art: "/_a/electric-ray.d0b209d97f.webp", w: 640, h: 700 }, { id: "lantern-jellyfish", name: "Lantern Jellyfish", zh: "\u706F\u7B3C\u6C34\u6BCD", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "nutrient", resZh: "\u517B\u5206", rate: 92, recipe: { parents: [{ id: "hydra", copies: 2 }, { id: "rotifer-wheel", copies: 2 }], cost: { biomass: 165e3 } }, usedBy: ["thunder-raptor"], art: "/_a/lantern-jellyfish.7473c525ba.webp", w: 640, h: 674 }, { id: "nautilus", name: "Nautilus", zh: "\u9E66\u9E49\u87BA", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "nutrient", resZh: "\u517B\u5206", rate: 92, recipe: { parents: [{ id: "rotifer-wheel", copies: 2 }, { id: "sea-sponge", copies: 2 }], cost: { biomass: 165e3 } }, usedBy: ["tiktaalik"], art: "/_a/nautilus.ffdc4ddedf.webp", w: 640, h: 681 }, { id: "coelacanth", name: "Coelacanth", zh: "\u8154\u68D8\u9C7C", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "balanced", traitZh: "\u5747\u8861", res: "nutrient", resZh: "\u517B\u5206", rate: 80, recipe: { parents: [{ id: "sea-sponge", copies: 2 }, { id: "placozoan-disk", copies: 2 }], cost: { biomass: 165e3 } }, usedBy: ["tiktaalik", "dimetrodon"], art: "/_a/coelacanth.b3b0b97ff9.webp", w: 640, h: 681 }, { id: "anomalocaris", name: "Anomalocaris", zh: "\u5947\u867E", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "nutrient", resZh: "\u517B\u5206", rate: 108, recipe: { parents: [{ id: "sea-pen", copies: 2 }, { id: "fire-coral-polyp", copies: 2 }], cost: { biomass: 165e3 } }, usedBy: ["dimetrodon", "sabertooth"], art: "/_a/anomalocaris.83707d436a.webp", w: 640, h: 700 }, { id: "sea-scorpion", name: "Sea Scorpion", zh: "\u677F\u8DB3\u9C8E", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "nutrient", resZh: "\u517B\u5206", rate: 108, recipe: { parents: [{ id: "fire-coral-polyp", copies: 2 }, { id: "ember-flatworm", copies: 2 }], cost: { biomass: 165e3 } }, usedBy: ["sabertooth"], art: "/_a/sea-scorpion.5393a88aa9.webp", w: 640, h: 700 }, { id: "trilobite", name: "Trilobite", zh: "\u4E09\u53F6\u866B", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "nutrient", resZh: "\u517B\u5206", rate: 60, recipe: { parents: [{ id: "ember-flatworm", copies: 2 }, { id: "dickinsonia-quilt", copies: 2 }], cost: { biomass: 165e3 } }, usedBy: ["shieldhorn"], art: "/_a/trilobite.c89046e539.webp", w: 640, h: 700 }, { id: "ammonite", name: "Ammonite", zh: "\u83CA\u77F3", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "nutrient", resZh: "\u517B\u5206", rate: 108, recipe: { parents: [{ id: "charnia-frond", copies: 2 }, { id: "kimberella", copies: 2 }], cost: { biomass: 165e3 } }, usedBy: ["shieldhorn", "archaeopteryx"], art: "/_a/ammonite.4dfafcaad7.webp", w: 640, h: 679 }, { id: "opabinia", name: "Opabinia", zh: "\u6B27\u5DF4\u5BBE\u6D77\u874E", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "nutrient", resZh: "\u517B\u5206", rate: 92, recipe: { parents: [{ id: "kimberella", copies: 2 }, { id: "mycelium-web", copies: 2 }], cost: { biomass: 165e3 } }, usedBy: ["archaeopteryx", "starwing-pterosaur"], art: "/_a/opabinia.cc2869f5a8.webp", w: 640, h: 700 }, { id: "hallucigenia", name: "Hallucigenia", zh: "\u602A\u8BDE\u866B", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "nutrient", resZh: "\u517B\u5206", rate: 72, recipe: { parents: [{ id: "mycelium-web", copies: 2 }, { id: "glowing-nematode", copies: 2 }], cost: { biomass: 165e3 } }, usedBy: ["starwing-pterosaur"], art: "/_a/hallucigenia.924919fd11.webp", w: 640, h: 700 }, { id: "canopy-titan", name: "Canopy Titan", zh: "\u5DE8\u51A0\u8725\u811A\u9F99", stage: 6, era: "land", eraZh: "\u767B\u9646", rarity: "LR", rarityZh: "\u795E\u8BDD", color: "#f44336", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "food", resZh: "\u98DF\u7269", rate: 270, recipe: { parents: [{ id: "crinoid-lily", copies: 2 }, { id: "kelpwyrm", copies: 2 }], cost: { nutrient: 92e4 } }, usedBy: ["grove-druids"], art: "/_a/canopy-titan.232280ceec.webp", w: 640, h: 700 }, { id: "meganeura", name: "Meganeura", zh: "\u5DE8\u8109\u873B\u8713", stage: 6, era: "land", eraZh: "\u767B\u9646", rarity: "LR", rarityZh: "\u795E\u8BDD", color: "#f44336", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "balanced", traitZh: "\u5747\u8861", res: "food", resZh: "\u98DF\u7269", rate: 300, recipe: { parents: [{ id: "kelpwyrm", copies: 2 }, { id: "electric-ray", copies: 2 }], cost: { nutrient: 92e4 } }, usedBy: ["grove-druids", "storm-callers"], art: "/_a/meganeura.efa5b3dc9a.webp", w: 640, h: 700 }, { id: "thunder-raptor", name: "Thunder Raptor", zh: "\u96F7\u9706\u8FC5\u731B\u9F99", stage: 6, era: "land", eraZh: "\u767B\u9646", rarity: "LR", rarityZh: "\u795E\u8BDD", color: "#f44336", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "food", resZh: "\u98DF\u7269", rate: 405, recipe: { parents: [{ id: "electric-ray", copies: 2 }, { id: "lantern-jellyfish", copies: 2 }], cost: { nutrient: 92e4 } }, usedBy: ["storm-callers"], art: "/_a/thunder-raptor.0fcd861095.webp", w: 640, h: 700 }, { id: "tiktaalik", name: "Tiktaalik", zh: "\u63D0\u5854\u5229\u514B\u9C7C", stage: 6, era: "land", eraZh: "\u767B\u9646", rarity: "LR", rarityZh: "\u795E\u8BDD", color: "#f44336", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "food", resZh: "\u98DF\u7269", rate: 270, recipe: { parents: [{ id: "nautilus", copies: 2 }, { id: "coelacanth", copies: 2 }], cost: { nutrient: 92e4 } }, usedBy: ["reef-nomads"], art: "/_a/tiktaalik.bf1c8a8120.webp", w: 640, h: 700 }, { id: "dimetrodon", name: "Dimetrodon", zh: "\u5F02\u9F7F\u9F99", stage: 6, era: "land", eraZh: "\u767B\u9646", rarity: "LR", rarityZh: "\u795E\u8BDD", color: "#f44336", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "food", resZh: "\u98DF\u7269", rate: 345, recipe: { parents: [{ id: "coelacanth", copies: 2 }, { id: "anomalocaris", copies: 2 }], cost: { nutrient: 92e4 } }, usedBy: ["reef-nomads", "fire-keepers"], art: "/_a/dimetrodon.5ea829b6a9.webp", w: 640, h: 427 }, { id: "sabertooth", name: "Sabertooth", zh: "\u5251\u9F7F\u864E", stage: 6, era: "land", eraZh: "\u767B\u9646", rarity: "LR", rarityZh: "\u795E\u8BDD", color: "#f44336", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "food", resZh: "\u98DF\u7269", rate: 225, recipe: { parents: [{ id: "anomalocaris", copies: 2 }, { id: "sea-scorpion", copies: 2 }], cost: { nutrient: 92e4 } }, usedBy: ["fire-keepers"], art: "/_a/sabertooth.932868e215.webp", w: 640, h: 700 }, { id: "shieldhorn", name: "Shieldhorn", zh: "\u76FE\u89D2\u9F99", stage: 6, era: "land", eraZh: "\u767B\u9646", rarity: "LR", rarityZh: "\u795E\u8BDD", color: "#f44336", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "balanced", traitZh: "\u5747\u8861", res: "food", resZh: "\u98DF\u7269", rate: 300, recipe: { parents: [{ id: "trilobite", copies: 2 }, { id: "ammonite", copies: 2 }], cost: { nutrient: 92e4 } }, usedBy: ["stone-builders"], art: "/_a/shieldhorn.91a9e1d9ce.webp", w: 640, h: 661 }, { id: "archaeopteryx", name: "Archaeopteryx", zh: "\u59CB\u7956\u9E1F", stage: 6, era: "land", eraZh: "\u767B\u9646", rarity: "LR", rarityZh: "\u795E\u8BDD", color: "#f44336", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "food", resZh: "\u98DF\u7269", rate: 345, recipe: { parents: [{ id: "ammonite", copies: 2 }, { id: "opabinia", copies: 2 }], cost: { nutrient: 92e4 } }, usedBy: ["stone-builders", "star-watchers"], art: "/_a/archaeopteryx.56f8756a6d.webp", w: 640, h: 679 }, { id: "starwing-pterosaur", name: "Starwing Pterosaur", zh: "\u661F\u7FFC\u7FFC\u9F99", stage: 6, era: "land", eraZh: "\u767B\u9646", rarity: "LR", rarityZh: "\u795E\u8BDD", color: "#f44336", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "food", resZh: "\u98DF\u7269", rate: 270, recipe: { parents: [{ id: "opabinia", copies: 2 }, { id: "hallucigenia", copies: 2 }], cost: { nutrient: 92e4 } }, usedBy: ["star-watchers"], art: "/_a/starwing-pterosaur.7823fe87d6.webp", w: 640, h: 700 }, { id: "grove-druids", name: "Grove Druids", zh: "\u6797\u8BED\u5FB7\u9C81\u4F0A", stage: 7, era: "tribe", eraZh: "\u667A\u6167\u90E8\u843D", rarity: "AR", rarityZh: "\u8FDC\u53E4", color: "#e91e63", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "balanced", traitZh: "\u5747\u8861", res: "knowledge", resZh: "\u77E5\u8BC6", rate: 1100, recipe: { parents: [{ id: "canopy-titan", copies: 2 }, { id: "meganeura", copies: 2 }], cost: { food: 56e5 } }, usedBy: ["arcology-garden"], art: "/_a/grove-druids.5ed5008926.webp", w: 640, h: 700 }, { id: "storm-callers", name: "Storm Callers", zh: "\u5524\u96F7\u90E8\u65CF", stage: 7, era: "tribe", eraZh: "\u667A\u6167\u90E8\u843D", rarity: "AR", rarityZh: "\u8FDC\u53E4", color: "#e91e63", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "knowledge", resZh: "\u77E5\u8BC6", rate: 825, recipe: { parents: [{ id: "meganeura", copies: 2 }, { id: "thunder-raptor", copies: 2 }], cost: { food: 56e5 } }, usedBy: ["arcology-garden", "lightning-empire"], art: "/_a/storm-callers.2d91b2a757.webp", w: 640, h: 700 }, { id: "reef-nomads", name: "Reef Nomads", zh: "\u73CA\u745A\u6E38\u6C11", stage: 7, era: "tribe", eraZh: "\u667A\u6167\u90E8\u843D", rarity: "AR", rarityZh: "\u8FDC\u53E4", color: "#e91e63", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "balanced", traitZh: "\u5747\u8861", res: "knowledge", resZh: "\u77E5\u8BC6", rate: 1100, recipe: { parents: [{ id: "tiktaalik", copies: 2 }, { id: "dimetrodon", copies: 2 }], cost: { food: 56e5 } }, usedBy: ["lightning-empire"], art: "/_a/reef-nomads.9ae1cd5e94.webp", w: 640, h: 700 }, { id: "fire-keepers", name: "Fire Keepers", zh: "\u5B88\u706B\u8005", stage: 7, era: "tribe", eraZh: "\u667A\u6167\u90E8\u843D", rarity: "AR", rarityZh: "\u8FDC\u53E4", color: "#e91e63", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "balanced", traitZh: "\u5747\u8861", res: "knowledge", resZh: "\u77E5\u8BC6", rate: 1100, recipe: { parents: [{ id: "dimetrodon", copies: 2 }, { id: "sabertooth", copies: 2 }], cost: { food: 56e5 } }, usedBy: ["crystal-metropolis"], art: "/_a/fire-keepers.e15aebde6a.webp", w: 640, h: 700 }, { id: "stone-builders", name: "Stone Builders", zh: "\u5DE8\u77F3\u5EFA\u9020\u8005", stage: 7, era: "tribe", eraZh: "\u667A\u6167\u90E8\u843D", rarity: "AR", rarityZh: "\u8FDC\u53E4", color: "#e91e63", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "knowledge", resZh: "\u77E5\u8BC6", rate: 1485, recipe: { parents: [{ id: "shieldhorn", copies: 2 }, { id: "archaeopteryx", copies: 2 }], cost: { food: 56e5 } }, usedBy: ["crystal-metropolis", "observatory-state"], art: "/_a/stone-builders.207f566a7d.webp", w: 640, h: 700 }, { id: "star-watchers", name: "Star Watchers", zh: "\u89C2\u661F\u8005", stage: 7, era: "tribe", eraZh: "\u667A\u6167\u90E8\u843D", rarity: "AR", rarityZh: "\u8FDC\u53E4", color: "#e91e63", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "knowledge", resZh: "\u77E5\u8BC6", rate: 1265, recipe: { parents: [{ id: "archaeopteryx", copies: 2 }, { id: "starwing-pterosaur", copies: 2 }], cost: { food: 56e5 } }, usedBy: ["observatory-state"], art: "/_a/star-watchers.6d525a3360.webp", w: 640, h: 700 }, { id: "arcology-garden", name: "Arcology Garden", zh: "\u751F\u6001\u7A79\u9876\u57CE", stage: 8, era: "civ", eraZh: "\u6587\u660E", rarity: "GR", rarityZh: "\u521B\u4E16", color: "#00e5ff", aff: ["verdant", "tide"], affZh: ["\u751F\u673A", "\u6F6E\u6C50"], trait: "balanced", traitZh: "\u5747\u8861", res: "energy", resZh: "\u80FD\u91CF", rate: 4e3, recipe: { parents: [{ id: "grove-druids", copies: 1 }, { id: "storm-callers", copies: 1 }], cost: { knowledge: 32e6 } }, usedBy: ["galactic-ark"], art: "/_a/arcology-garden.e0d6b57004.webp", w: 640, h: 360 }, { id: "lightning-empire", name: "Lightning Empire", zh: "\u96F7\u9706\u5E1D\u56FD", stage: 8, era: "civ", eraZh: "\u6587\u660E", rarity: "GR", rarityZh: "\u521B\u4E16", color: "#00e5ff", aff: ["spark", "ember"], affZh: ["\u96F7\u7535", "\u7194\u706B"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "energy", resZh: "\u80FD\u91CF", rate: 3600, recipe: { parents: [{ id: "storm-callers", copies: 1 }, { id: "reef-nomads", copies: 1 }], cost: { knowledge: 32e6 } }, usedBy: ["galactic-ark"], art: "/_a/lightning-empire.46c26a7320.webp", w: 640, h: 360 }, { id: "crystal-metropolis", name: "Crystal Metropolis", zh: "\u6676\u7C07\u90FD\u5E02", stage: 8, era: "civ", eraZh: "\u6587\u660E", rarity: "GR", rarityZh: "\u521B\u4E16", color: "#00e5ff", aff: ["stone", "verdant"], affZh: ["\u6676\u5CA9", "\u751F\u673A"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "energy", resZh: "\u80FD\u91CF", rate: 4600, recipe: { parents: [{ id: "fire-keepers", copies: 1 }, { id: "stone-builders", copies: 1 }], cost: { knowledge: 32e6 } }, usedBy: ["dyson-swarm"], art: "/_a/crystal-metropolis.20253b929c.webp", w: 640, h: 360 }, { id: "observatory-state", name: "Observatory State", zh: "\u5929\u6587\u57CE\u90A6", stage: 8, era: "civ", eraZh: "\u6587\u660E", rarity: "GR", rarityZh: "\u521B\u4E16", color: "#00e5ff", aff: ["astral", "tide"], affZh: ["\u661F\u8F89", "\u6F6E\u6C50"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "energy", resZh: "\u80FD\u91CF", rate: 3600, recipe: { parents: [{ id: "stone-builders", copies: 1 }, { id: "star-watchers", copies: 1 }], cost: { knowledge: 32e6 } }, usedBy: ["dyson-swarm"], art: "/_a/observatory-state.9fd28e590b.webp", w: 640, h: 360 }, { id: "dyson-swarm", name: "Dyson Swarm", zh: "\u6234\u68EE\u4E91", stage: 9, era: "stellar", eraZh: "\u661F\u9645", rarity: "XR", rarityZh: "\u661F\u8FB0", color: "#b388ff", aff: ["spark", "ember", "stone"], affZh: ["\u96F7\u7535", "\u7194\u706B", "\u6676\u5CA9"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "stardust", resZh: "\u661F\u5C18", rate: 17250, recipe: { parents: [{ id: "crystal-metropolis", copies: 1 }, { id: "observatory-state", copies: 1 }], cost: { energy: 195e6 } }, usedBy: ["the-first-spark"], art: "/_a/dyson-swarm.6b1764e28b.webp", w: 640, h: 700 }, { id: "galactic-ark", name: "Galactic Ark", zh: "\u661F\u6CB3\u65B9\u821F", stage: 9, era: "stellar", eraZh: "\u661F\u9645", rarity: "XR", rarityZh: "\u661F\u8FB0", color: "#b388ff", aff: ["verdant", "tide", "astral"], affZh: ["\u751F\u673A", "\u6F6E\u6C50", "\u661F\u8F89"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "stardust", resZh: "\u661F\u5C18", rate: 13500, recipe: { parents: [{ id: "arcology-garden", copies: 1 }, { id: "lightning-empire", copies: 1 }], cost: { energy: 195e6 } }, usedBy: ["the-first-spark"], art: "/_a/galactic-ark.72e1a6246b.webp", w: 640, h: 427 }, { id: "the-first-spark", name: "The First Spark", zh: "\u6700\u521D\u7684\u706B\u82B1", stage: 10, era: "singularity", eraZh: "\u5947\u70B9", rarity: "SG", rarityZh: "\u5947\u70B9", color: "#ffffff", aff: ["verdant", "spark", "tide", "ember", "stone", "astral"], affZh: ["\u751F\u673A", "\u96F7\u7535", "\u6F6E\u6C50", "\u7194\u706B", "\u6676\u5CA9", "\u661F\u8F89"], trait: "balanced", traitZh: "\u5747\u8861", res: "stardust", resZh: "\u661F\u5C18", rate: 6e4, recipe: { parents: [{ id: "galactic-ark", copies: 1 }, { id: "dyson-swarm", copies: 1 }], cost: { stardust: 12e8 } }, usedBy: [], art: "/_a/the-first-spark.bfd8466a3c.webp", w: 640, h: 700 }], cover: "/_a/card-evolution-cover.406cecdfa8.png" };

  // gameplay.js
  var TRAIT_ROLES = {
    sluggish: {
      role: "\u63A2\u9669\u738B",
      short: "\u6D3E\u9063+40%\u901F / \u5927\u6210\u529F+18%",
      desc: "\u4E0D\u9002\u5408\u4E0A\u9635\u62A2\u4EA7\u51FA\uFF0C\u4F46\u6D3E\u53BB\u6F14\u5316\u6D3E\u9063\u65F6\u901F\u5EA6 +40%\u3001\u5927\u6210\u529F\u7387 +18%\uFF0C\u662F\u6700\u4F73\u6253\u5DE5\u5361\u3002"
    },
    steady: {
      role: "\u5168\u76D8\u5149\u73AF",
      short: "\u5168\u76D8\u4EA7\u51FA+5%\u5149\u73AF",
      desc: "\u4E0A\u9635\u65F6\u4E3A\u6574\u4E2A\u751F\u6001\u76D8\u63D0\u4F9B +5% \u4EA7\u51FA\u5149\u73AF\uFF08\u591A\u5F20\u53EF\u53E0\u52A0\uFF09\u3002"
    },
    balanced: {
      role: "\u5168\u80FD\u8865\u4F4D",
      short: "\u6D3E\u9063\u5927\u6210\u529F+12%",
      desc: "\u5C5E\u6027\u5747\u8861\uFF0C\u4EFB\u610F\u6D3E\u9063\u59D4\u6258\u5747\u989D\u5916\u63D0\u4F9B +12% \u5927\u6210\u529F\u7387\u3002"
    },
    vigorous: {
      role: "\u76F8\u90BB\u62D0",
      short: "\u5DE6\u53F3\u76F8\u90BB\u683C+18%",
      desc: "\u4E0A\u9635\u65F6\u4E3A\u7D27\u90BB\u5DE6\u4FA7\u4E0E\u53F3\u4FA7\u7684 2 \u4E2A\u69FD\u4F4D\u5404\u63D0\u4F9B +18% \u4EA7\u51FA\u52A0\u6210\u3002"
    },
    prolific: {
      role: "\u4E3B\u529B\u4E3BC",
      short: "\u76F8\u90BB\u589E\u76CA\u653E\u5927\xD71.25",
      desc: "\u57FA\u7840\u4EA7\u51FA\u6700\u9AD8\uFF08\xD71.35\uFF09\uFF0C\u4E14\u5403\u5DE6\u53F3\u76F8\u90BB\u7AD9\u4F4D\u589E\u76CA\u65F6\u6548\u679C\u989D\u5916\u653E\u5927 \xD71.25\u3002"
    }
  }, SYNERGY_DEFS = {
    verdant: {
      id: "verdant",
      name: "\u751F\u673A",
      icon: "\u{1F331}",
      color: "#34d399",
      tiers: [
        { count: 2, summary: "\u751F\u673A\u4EA7\u51FA +35% \xB7 \u6BCF 60s \u7E41\u884D 1 \u5F20\u573A\u4E0A\u6700\u4F4E\u9636\u7269\u79CD", verdantBonus: 0.35, breedInterval: 60, breedShiny: 0 },
        { count: 4, summary: "\u751F\u673A\u4EA7\u51FA +80% \xB7 \u6BCF 35s \u7E41\u884D 1 \u5F20\uFF0815% \u95EA\u5149\uFF09", verdantBonus: 0.8, breedInterval: 35, breedShiny: 0.15 },
        { count: 6, summary: "\u751F\u673A\u4EA7\u51FA +160% \xB7 \u6BCF 20s \u7E41\u884D 1 \u5F20\uFF0830% \u95EA\u5149\uFF09", verdantBonus: 1.6, breedInterval: 20, breedShiny: 0.3 }
      ]
    },
    spark: {
      id: "spark",
      name: "\u96F7\u7535",
      icon: "\u26A1",
      color: "#facc15",
      tiers: [
        { count: 2, summary: "\u96F7\u7535\u76F8\u90BB\u683C +35% \xB7 \u50AC\u5316 \xD71.5", sparkAdj: 0.35, catalyzeMult: 1.5, freeSpeed: 0 },
        { count: 4, summary: "\u96F7\u7535\u76F8\u90BB\u683C +75% \xB7 \u50AC\u5316 \xD72 \xB7 \u514D\u8D39\u5305\u51B7\u5374\u52A0\u901F 25%", sparkAdj: 0.75, catalyzeMult: 2, freeSpeed: 0.25 },
        { count: 6, summary: "\u96F7\u7535\u76F8\u90BB\u683C +140% \xB7 \u50AC\u5316 \xD73 \xB7 \u514D\u8D39\u5305\u51B7\u5374\u52A0\u901F 50%", sparkAdj: 1.4, catalyzeMult: 3, freeSpeed: 0.5 }
      ]
    },
    tide: {
      id: "tide",
      name: "\u6F6E\u6C50",
      icon: "\u{1F30A}",
      color: "#38bdf8",
      tiers: [
        { count: 2, summary: "\u5168\u76D8\u6309\u300C\u5DF2\u89E3\u9501\u65F6\u4EE3 \xD7 4%\u300D\u52A0\u6210\uFF08\u4E0A\u9650 +100%\uFF09", tidePerStage: 0.04 },
        { count: 4, summary: "\u5168\u76D8\u6309\u300C\u5DF2\u89E3\u9501\u65F6\u4EE3 \xD7 8%\u300D\u52A0\u6210\uFF08\u4E0A\u9650 +100%\uFF09", tidePerStage: 0.08 },
        { count: 6, summary: "\u5168\u76D8\u6309\u300C\u5DF2\u89E3\u9501\u65F6\u4EE3 \xD7 12%\u300D\u52A0\u6210\uFF08\u4E0A\u9650 +100%\uFF09", tidePerStage: 0.12 }
      ]
    },
    ember: {
      id: "ember",
      name: "\u7194\u706B",
      icon: "\u{1F525}",
      color: "#fb7185",
      tiers: [
        { count: 2, summary: "\u5408\u6210\u8017\u6750 -15% \xB7 \u5F00\u5305\u53D8\u4F53\u51FA\u7387 \xD71.6", synthDiscount: 0.15, variantMult: 1.6, preserveParentChance: 0 },
        { count: 4, summary: "\u5408\u6210\u8017\u6750 -30% \xB7 \u5F00\u5305\u53D8\u4F53\u51FA\u7387 \xD72.4", synthDiscount: 0.3, variantMult: 2.4, preserveParentChance: 0 },
        { count: 6, summary: "\u5408\u6210\u8017\u6750 -45% \xB7 \u53D8\u4F53 \xD73.0 \xB7 20% \u5408\u6210\u514D\u8017\u4EB2\u4EE3", synthDiscount: 0.45, variantMult: 3, preserveParentChance: 0.2 }
      ]
    },
    stone: {
      id: "stone",
      name: "\u6676\u5CA9",
      icon: "\u{1F48E}",
      color: "#c084fc",
      tiers: [
        { count: 2, summary: "\u63D0\u7EAF\u8FD4\u8FD8 +25% \xB7 \u79BB\u7EBF\u4E0A\u9650 +4h", recycleBonus: 0.25, offlineExtraHours: 4, stoneGlobal: 0 },
        { count: 4, summary: "\u63D0\u7EAF\u8FD4\u8FD8 +55% \xB7 \u79BB\u7EBF\u4E0A\u9650 +12h \xB7 \u5168\u76D8 +25%", recycleBonus: 0.55, offlineExtraHours: 12, stoneGlobal: 0.25 },
        { count: 6, summary: "\u63D0\u7EAF\u8FD4\u8FD8 +85% \xB7 \u79BB\u7EBF\u4E0A\u9650 +24h \xB7 \u5168\u76D8 +55%", recycleBonus: 0.85, offlineExtraHours: 24, stoneGlobal: 0.55 }
      ]
    },
    astral: {
      id: "astral",
      name: "\u661F\u8F89",
      icon: "\u2726",
      color: "#a5b4fc",
      tiers: [
        { count: 2, summary: "\u5408\u6210 18% \u89E6\u53D1\u300C\u7EF4\u5EA6\u53CC\u4EA7 \xD72\u300D", astralDouble: 0.18, astralOverflow: 0 },
        { count: 4, summary: "\u5408\u6210 35% \u53CC\u4EA7 \xB7 \u5168\u76D8 15% \u6EA2\u6D41\u81F3\u9AD8\u9636\u8D44\u6E90", astralDouble: 0.35, astralOverflow: 0.15 },
        { count: 6, summary: "\u5408\u6210 60% \u53CC\u4EA7 \xB7 \u5168\u76D8 35% \u6EA2\u6D41\u81F3\u9AD8\u9636\u8D44\u6E90", astralDouble: 0.6, astralOverflow: 0.35 }
      ]
    }
  }, SYNERGY_LIST = Object.values(SYNERGY_DEFS);
  function evaluateBoard(boardIds, ctx2) {
    let { cardById, getBestOwnedVariant, variantById, getCardAffinityMultiplier, highestUnlockedStage = 1 } = ctx2, activeCards = [], counts = Object.fromEntries(SYNERGY_LIST.map((s) => [s.id, 0]));
    for (let i = 0; i < boardIds.length; i++) {
      let id = boardIds[i], card = cardById[id], best = card ? getBestOwnedVariant(id) : null;
      if (!(!card || !best)) {
        activeCards.push({ slotIdx: i, id, card, best });
        for (let a of card.aff)
          counts[a] !== void 0 && counts[a]++;
      }
    }
    let activeSynergies = SYNERGY_LIST.map((def) => {
      let cnt = counts[def.id] || 0, activeTier = null, nextTier = def.tiers[0];
      for (let t of def.tiers)
        cnt >= t.count ? (activeTier = t, nextTier = null) : nextTier || (nextTier = t);
      if (!activeTier) nextTier = def.tiers[0];
      else {
        let idx = def.tiers.indexOf(activeTier);
        nextTier = def.tiers[idx + 1] || null;
      }
      return {
        ...def,
        count: cnt,
        activeTier,
        nextTier
      };
    }), tierOf = (id) => activeSynergies.find((s) => s.id === id)?.activeTier || null, vTier = tierOf("verdant"), sTier = tierOf("spark"), tTier = tierOf("tide"), eTier = tierOf("ember"), stTier = tierOf("stone"), aTier = tierOf("astral"), steadyAuraBonus = activeCards.filter((x) => x.card.trait === "steady").length * 0.05, stages = Math.max(1, highestUnlockedStage || 1), tideGlobalMult = Math.min(2, 1 + (tTier?.tidePerStage || 0) * stages), stoneGlobalBonus = stTier?.stoneGlobal || 0, sparkAdjValue = sTier?.sparkAdj || 0, verdantBonus = vTier?.verdantBonus || 0, slots = activeCards.map((entry, pos) => {
      let { id, card, best } = entry, vMult = variantById[best]?.mult || 1, affMult = getCardAffinityMultiplier(card), baseRate = card.rate * vMult * affMult, rawAdj = 0, buffTags = [], neighbors = [activeCards[pos - 1], activeCards[pos + 1]].filter(Boolean);
      for (let nb of neighbors)
        nb.card.trait === "vigorous" && (rawAdj += 0.18, buffTags.push("\u{1F33F}\u76F8\u90BB\u65FA\u76DB+18%")), sparkAdjValue > 0 && nb.card.aff.includes("spark") && (rawAdj += sparkAdjValue, buffTags.push(`\u26A1\u96F7\u7535\u4F20\u5BFC+${Math.round(sparkAdjValue * 100)}%`));
      let adjScale = card.trait === "prolific" ? 1.25 : 1, adjBonus = rawAdj * adjScale;
      card.trait === "prolific" && rawAdj > 0 && buffTags.push("\u{1F525}\u4E3BC\u653E\u5927\xD71.25"), card.trait === "steady" && buffTags.push("\u{1F6E1}\uFE0F\u5168\u76D8+5%\u5149\u73AF");
      let isVerdant = card.aff.includes("verdant"), selfVerdantMult = isVerdant ? 1 + verdantBonus : 1;
      isVerdant && verdantBonus > 0 && buffTags.push(`\u{1F331}\u751F\u673A+${Math.round(verdantBonus * 100)}%`);
      let globalMult = tideGlobalMult * (1 + steadyAuraBonus + stoneGlobalBonus), finalRate = baseRate * (1 + adjBonus) * selfVerdantMult * globalMult;
      return {
        slotIdx: pos,
        id,
        card,
        best,
        baseRate,
        adjBonus,
        finalRate,
        buffTags
      };
    }), rateById = {};
    for (let sl of slots) rateById[sl.id] = sl.finalRate;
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
      totalBoardRate: slots.reduce((s, x) => s + x.finalRate, 0)
    };
  }
  var EXP_TITLES = {
    short: ["\u6F6E\u95F4\u5E26\u91C7\u6837", "\u5206\u5B50\u96FE\u52D8\u63A2", "\u70ED\u6CC9\u8FB9\u7F18\u91C7\u96C6", "\u5FAE\u91CF\u6210\u5206\u5206\u6790"],
    medium: ["\u57FA\u56E0\u7247\u6BB5\u8FFD\u8E2A", "\u6F14\u5316\u5206\u652F\u6D4B\u7ED8", "\u53E4\u8001\u5316\u77F3\u6253\u635E", "\u6DF1\u6D77\u7FA4\u843D\u8C03\u67E5"],
    long: ["\u8DE8\u7EAA\u5143\u8FDC\u5F81", "\u5BD2\u6B66\u7EAA\u9057\u8FF9\u63A2\u7D22", "\u5927\u9646\u6F02\u79FB\u8003\u5BDF", "\u661F\u5C18\u4FE1\u53F7\u8FFD\u730E"]
  }, SHORT_DUR_BY_STAGE = [180, 300, 480, 720, 900, 1200], MEDIUM_DUR_BY_STAGE = [480, 900, 1500, 2400, 3600, 5400], EXP_PACK_BY_STAGE = [
    { maxStage: 1, packId: "soup", durationSec: 1200 },
    // 20m -> 原始汤卡包券
    { maxStage: 2, packId: "prokaryote", durationSec: 2700 },
    // 45m -> 原核卡包券
    { maxStage: 3, packId: "eukaryote", durationSec: 5400 },
    // 1h30m -> 真核卡包券
    { maxStage: 5, packId: "multicell", durationSec: 9e3 },
    // 2h30m -> 多细胞卡包券
    { maxStage: 10, packId: "cambrian", durationSec: 14400 }
    // 4h -> 寒武纪大爆发券
  ];
  function generateExpedition(highestStage, data, seqId, forceKind = null) {
    let stage = Math.max(1, highestStage || 1), kind = forceKind;
    if (!kind) {
      let r = Math.random();
      r < 0.3 ? kind = "long" : r < 0.65 ? kind = "medium" : kind = "short";
    }
    let sIdx = Math.min(5, Math.max(0, stage - 1)), affList = data.affinities, reqAff = affList[Math.floor(Math.random() * affList.length)].id, traitPool = ["sluggish", "balanced", "vigorous", "steady", "prolific"], reqTrait = Math.random() < (kind === "short" ? 0.45 : 0.72) ? traitPool[Math.floor(Math.random() * traitPool.length)] : null, targetTierIdx = Math.min(data.tiers.length - 1, Math.max(0, stage - 1)), targetTier = data.tiers[targetTierIdx], titles = EXP_TITLES[kind], title = titles[seqId % titles.length];
    if (kind === "short") {
      let durationSec2 = SHORT_DUR_BY_STAGE[sIdx], resAmt2 = Math.max(45, Math.round(targetTier.base * durationSec2 * 2.2));
      return {
        uid: `exp_${seqId}`,
        kind,
        tierStage: stage,
        title,
        desc: "\u77ED\u9014\u52D8\u63A2\uFF1A\u6D3E\u51FA\u95F2\u7F6E\u4F4E\u9636\u5206\u5B50\u6216\u591A\u4F59\u526F\u672C\u6765\u6536\u96C6\u5BF9\u5E94\u65F6\u4EE3\u57FA\u7840\u8D44\u6E90\u3002",
        durationSec: durationSec2,
        slotsNeed: 2,
        reqAff,
        reqTrait,
        minStage: 1,
        rewardType: "res",
        rewardRes: targetTier.res,
        rewardResAmt: resAmt2,
        rewardPackId: null,
        status: "open",
        assigned: [],
        elapsedSec: 0,
        speedMult: 1,
        greatChance: 0.15
      };
    }
    if (kind === "medium") {
      let durationSec2 = MEDIUM_DUR_BY_STAGE[sIdx], resAmt2 = Math.max(80, Math.round(targetTier.base * durationSec2 * 1.5));
      return {
        uid: `exp_${seqId}`,
        kind,
        tierStage: stage,
        title,
        desc: "\u4E2D\u7A0B\u91C7\u6837\uFF1A\u5B8C\u6210\u540E\u76F4\u63A5\u5E26\u56DE 1 \u5F20\u6025\u9700\u7684\u5408\u6210\u4EB2\u4EE3\u5361\uFF08\u4F18\u5148\u8865\u7F3A\u53E3\uFF09+ \u4E30\u539A\u8D44\u6E90\u3002",
        durationSec: durationSec2,
        slotsNeed: 3,
        reqAff,
        reqTrait,
        minStage: 1,
        rewardType: "card",
        rewardRes: targetTier.res,
        rewardResAmt: resAmt2,
        rewardPackId: null,
        status: "open",
        assigned: [],
        elapsedSec: 0,
        speedMult: 1,
        greatChance: 0.15
      };
    }
    let longConf = EXP_PACK_BY_STAGE.find((x) => stage <= x.maxStage) || EXP_PACK_BY_STAGE[EXP_PACK_BY_STAGE.length - 1], durationSec = longConf.durationSec, resAmt = Math.max(120, Math.round(targetTier.base * durationSec * 1.1));
    return {
      uid: `exp_${seqId}`,
      kind,
      tierStage: stage,
      title,
      desc: "\u9AD8\u56DE\u62A5\u8FDC\u5F81\uFF1A\u8017\u65F6\u968F\u5361\u5305\u5C42\u7EA7\u9012\u589E\uFF0C\u5E26\u56DE 1 \u5F20\u514D\u8D39\u5361\u5305\u5238 + \u5927\u91CF\u8D44\u6E90\uFF08\u5927\u6210\u529F\u989D\u5916\u8D60\u5361\uFF09\u3002",
      durationSec,
      slotsNeed: 3,
      reqAff,
      reqTrait,
      minStage: stage >= 3 ? Math.max(1, stage - 2) : 1,
      rewardType: "ticket",
      rewardRes: targetTier.res,
      rewardResAmt: resAmt,
      rewardPackId: longConf.packId,
      status: "open",
      assigned: [],
      elapsedSec: 0,
      speedMult: 1,
      greatChance: 0.15
    };
  }
  function evaluateExpeditionTeam(exp, cardIds, engine2) {
    if (!exp) return { ok: !1, reason: "\u672A\u77E5\u59D4\u6258", speedMult: 1, effectiveSec: 0, greatChance: 0, matchedTags: [] };
    if (!Array.isArray(cardIds) || cardIds.length !== exp.slotsNeed)
      return {
        ok: !1,
        reason: `\u9700\u8981\u6070\u597D\u6D3E\u51FA ${exp.slotsNeed} \u5F20\u5361\u724C`,
        speedMult: 1,
        effectiveSec: exp.durationSec,
        greatChance: 0.15,
        matchedTags: []
      };
    let demand = {};
    for (let id of cardIds) demand[id] = (demand[id] || 0) + 1;
    for (let [id, need] of Object.entries(demand)) {
      let avail = engine2.getAvailableForExpedition(id);
      if (avail < need)
        return {
          ok: !1,
          reason: `\u300C${engine2.cardById[id]?.zh || id}\u300D\u53EF\u7528\u95F2\u7F6E\u526F\u672C\u4E0D\u8DB3\uFF08\u9700 ${need}\uFF0C\u4F59 ${avail}\uFF09`,
          speedMult: 1,
          effectiveSec: exp.durationSec,
          greatChance: 0.15,
          matchedTags: []
        };
    }
    let speedBonus = 0, greatChance = 0.15, matchedTags = [];
    for (let id of cardIds) {
      let c = engine2.cardById[id];
      if (!c) continue;
      if (c.stage < exp.minStage)
        return {
          ok: !1,
          reason: `\u300C${c.zh}\u300D\u9636\u6BB5\u4F4E\u4E8E\u8981\u6C42\uFF08\u9700\u7B2C ${exp.minStage} \u9636\u4EE5\u4E0A\uFF09`,
          speedMult: 1,
          effectiveSec: exp.durationSec,
          greatChance: 0.15,
          matchedTags: []
        };
      exp.reqAff && c.aff.includes(exp.reqAff) && (greatChance += 0.22, matchedTags.push(`${engine2.affById[exp.reqAff]?.zh || exp.reqAff}\u8C31\u7CFB+22%`)), exp.reqTrait && c.trait === exp.reqTrait && (greatChance += 0.2, matchedTags.push(`${c.traitZh}\u7279\u6027+20%`)), c.trait === "sluggish" ? (speedBonus += 0.4, greatChance += 0.18, matchedTags.push("\u8FDF\u7F13\u52A0\u901F+40%")) : c.trait === "balanced" && (greatChance += 0.12, matchedTags.push("\u5747\u8861\u5927\u6210+12%"));
      let best = engine2.getBestOwnedVariant(id);
      best === "shiny" ? greatChance += 0.08 : best === "mutant" ? greatChance += 0.16 : best === "primal" && (greatChance += 0.28);
    }
    let speedMult = Math.min(2.2, 1 + speedBonus);
    return greatChance = Math.min(0.6, greatChance), {
      ok: !0,
      reason: "",
      speedMult,
      effectiveSec: Math.max(30, Math.ceil(exp.durationSec / speedMult)),
      greatChance,
      matchedTags
    };
  }

  // trials.js
  var MUTAGEN_DEFS = {
    verdant: { id: "verdant", name: "\u751F\u673A\u8BF1\u53D8\u5242", icon: "\u{1F331}", color: "#34d399", kind: "aff", short: "\u5F00\u5305\u751F\u673A\u8C31\u7CFB\u6743\u91CD \xD73.5" },
    spark: { id: "spark", name: "\u96F7\u7535\u8BF1\u53D8\u5242", icon: "\u26A1", color: "#facc15", kind: "aff", short: "\u5F00\u5305\u96F7\u7535\u8C31\u7CFB\u6743\u91CD \xD73.5" },
    tide: { id: "tide", name: "\u6F6E\u6C50\u8BF1\u53D8\u5242", icon: "\u{1F30A}", color: "#38bdf8", kind: "aff", short: "\u5F00\u5305\u6F6E\u6C50\u8C31\u7CFB\u6743\u91CD \xD73.5" },
    ember: { id: "ember", name: "\u7194\u706B\u8BF1\u53D8\u5242", icon: "\u{1F525}", color: "#fb7185", kind: "aff", short: "\u5F00\u5305\u7194\u706B\u8C31\u7CFB\u6743\u91CD \xD73.5" },
    stone: { id: "stone", name: "\u6676\u5CA9\u8BF1\u53D8\u5242", icon: "\u{1F48E}", color: "#c084fc", kind: "aff", short: "\u5F00\u5305\u6676\u5CA9\u8C31\u7CFB\u6743\u91CD \xD73.5" },
    astral: { id: "astral", name: "\u661F\u8F89\u8BF1\u53D8\u5242", icon: "\u2726", color: "#a5b4fc", kind: "aff", short: "\u5F00\u5305\u661F\u8F89\u8C31\u7CFB\u6743\u91CD \xD73.5" },
    shiny: { id: "shiny", name: "\u9AD8\u80FD\u8BF1\u53D8\u5242", icon: "\u2728", color: "#fbbf24", kind: "variant", short: "\u5F00\u5305\u95EA\u5149/\u53D8\u5F02/\u539F\u521D\u6982\u7387 \xD73.0" }
  }, MUTAGEN_LIST = Object.values(MUTAGEN_DEFS), RELIC_DEFS = {
    anaerobic_film: {
      id: "anaerobic_film",
      name: "\u538C\u6C27\u751F\u7269\u819C",
      icon: "\u{1F4A7}",
      color: "#38bdf8",
      bossId: "great_oxidation",
      summary: "\u751F\u6001\u76D8\u5168\u76D8\u4EA7\u51FA +10%",
      effects: { boardRateBonus: 0.1 }
    },
    geothermal_core: {
      id: "geothermal_core",
      name: "\u5730\u70ED\u7ED3\u6676\u6838",
      icon: "\u{1F30B}",
      color: "#fb7185",
      bossId: "snowball_earth",
      summary: "\u5408\u6210\u8017\u6750 -8%\uFF08\u4E0E\u7194\u706B\u53E0\u52A0\uFF0C\u4E0A\u9650 -60%\uFF09",
      effects: { synthDiscountBonus: 0.08 }
    },
    abyssal_bunker: {
      id: "abyssal_bunker",
      name: "\u6DF1\u6D77\u907F\u96BE\u8231",
      icon: "\u{1F41A}",
      color: "#818cf8",
      bossId: "ordovician_gamma",
      summary: "\u751F\u6001\u76D8\u5BB9\u91CF\u4E0A\u9650 +1",
      effects: { extraBoardSlots: 1 }
    },
    turbo_mito: {
      id: "turbo_mito",
      name: "\u8D85\u5BFC\u9176\u539F\u6838",
      icon: "\u26A1",
      color: "#34d399",
      bossId: "devonian_anoxia",
      summary: "\u5168\u6D3E\u9063\u961F\u4F0D\u901F\u5EA6 +20%",
      effects: { expeditionSpeedBonus: 0.2 }
    },
    basalt_shell: {
      id: "basalt_shell",
      name: "\u7384\u6B66\u91CD\u7532\u58F3",
      icon: "\u{1F6E1}\uFE0F",
      color: "#c084fc",
      bossId: "permian_volcano",
      summary: "\u5F00\u5305\u4E0E\u5408\u6210\u53D8\u4F53\u6982\u7387 \xD71.35",
      effects: { variantOddsMult: 1.35 }
    },
    cenozoic_dawn: {
      id: "cenozoic_dawn",
      name: "\u65B0\u751F\u4EE3\u66D9\u5149",
      icon: "\u2604\uFE0F",
      color: "#fbbf24",
      bossId: "cretaceous_impact",
      summary: "\u751F\u6001\u76D8\u5BB9\u91CF\u4E0A\u9650\u518D +1\uFF08\u603B\u4E0A\u9650 14 \u683C\uFF09",
      effects: { extraBoardSlots: 1 }
    },
    dyson_resonator: {
      id: "dyson_resonator",
      name: "\u6234\u68EE\u8C10\u632F\u5668",
      icon: "\u{1F6F0}\uFE0F",
      color: "#facc15",
      bossId: "dyson_entropy",
      summary: "\u751F\u6001\u76D8\u5168\u76D8\u4EA7\u51FA +18%",
      effects: { boardRateBonus: 0.18 }
    },
    eternal_spark: {
      id: "eternal_spark",
      name: "\u6C38\u6052\u5947\u70B9\u79CD",
      icon: "\u{1F31F}",
      color: "#f472b6",
      bossId: "cosmic_heat_death",
      summary: "\u5408\u6210\u53CC\u4EA7\u6982\u7387 +10% \xB7 \u751F\u6001\u76D8\u5168\u76D8\u4EA7\u51FA +22%\uFF08\u53CC\u4EA7\u4E0A\u9650 70%\uFF09",
      effects: { doubleChanceBonus: 0.1, boardRateBonus: 0.22 }
    }
  }, RELIC_LIST = Object.values(RELIC_DEFS);
  function computeRelicBonuses(relicIds = []) {
    let boardRateBonus = 0, synthDiscountBonus = 0, extraBoardSlots = 0, expeditionSpeedBonus = 0, variantOddsMult = 1, doubleChanceBonus = 0, seen = /* @__PURE__ */ new Set();
    for (let id of relicIds || []) {
      if (seen.has(id)) continue;
      seen.add(id);
      let def = RELIC_DEFS[id];
      if (!def) continue;
      let ef = def.effects;
      ef.boardRateBonus && (boardRateBonus += ef.boardRateBonus), ef.synthDiscountBonus && (synthDiscountBonus += ef.synthDiscountBonus), ef.extraBoardSlots && (extraBoardSlots += ef.extraBoardSlots), ef.expeditionSpeedBonus && (expeditionSpeedBonus += ef.expeditionSpeedBonus), ef.variantOddsMult && (variantOddsMult *= ef.variantOddsMult), ef.doubleChanceBonus && (doubleChanceBonus += ef.doubleChanceBonus);
    }
    return {
      boardRateBonus,
      synthDiscountBonus,
      extraBoardSlots,
      expeditionSpeedBonus,
      variantOddsMult,
      doubleChanceBonus
    };
  }
  var EXTINCTION_BOSSES = [
    {
      id: "great_oxidation",
      name: "\u5927\u6C27\u5316\u5371\u673A",
      era: "24 \u4EBF\u5E74\u524D \xB7 \u539F\u59CB\u6C64 / \u539F\u6838",
      stage: 1,
      icon: "\u{1F32B}\uFE0F",
      color: "#38bdf8",
      maxHp: 640,
      atk: 78,
      mechanic: "poison_aoe",
      mechanicDesc: "\u6BCF 2 \u56DE\u5408\u91CA\u653E\u300C\u6D3B\u6027\u6C27\u6BD2\u96FE\u300D\uFF0C\u5BF9\u5168\u4F53\u961F\u5458\u9020\u6210\u6BD2\u7D20\u4F24\u5BB3\u3002",
      counterAffs: ["tide", "verdant"],
      relicId: "anaerobic_film",
      firstRewards: { res: { rna: 220 }, mutagens: { verdant: 1, tide: 1 }, ticketPackId: "soup" },
      repeatRewards: { res: { rna: 90 }, mutagen: "verdant" }
    },
    {
      id: "snowball_earth",
      name: "\u96EA\u7403\u5730\u7403\u51B0\u671F",
      era: "7 \u4EBF\u5E74\u524D \xB7 \u539F\u6838\u65F6\u4EE3",
      stage: 2,
      icon: "\u2744\uFE0F",
      color: "#60a5fa",
      maxHp: 1750,
      atk: 205,
      mechanic: "freeze_debuff",
      mechanicDesc: "\u6BCF 2 \u56DE\u5408\u89E6\u53D1\u300C\u6781\u5BD2\u5C01\u51BB\u300D\uFF0C\u964D\u4F4E\u6211\u65B9\u4E0B\u56DE\u5408\u8F93\u51FA 25%\u3002",
      counterAffs: ["ember", "stone"],
      relicId: "geothermal_core",
      firstRewards: { res: { dna: 850 }, mutagens: { ember: 1, stone: 1 }, ticketPackId: "prokaryote" },
      repeatRewards: { res: { dna: 320 }, mutagen: "ember" }
    },
    {
      id: "ordovician_gamma",
      name: "\u5965\u9676\u7EAA\u4F3D\u9A6C\u66B4",
      era: "4.4 \u4EBF\u5E74\u524D \xB7 \u771F\u6838\u65F6\u4EE3",
      stage: 3,
      icon: "\u2604\uFE0F",
      color: "#a78bfa",
      maxHp: 4100,
      atk: 465,
      mechanic: "gamma_burst",
      mechanicDesc: "\u6BCF 3 \u56DE\u5408\u91CA\u653E\u300C\u9AD8\u80FD\u4F3D\u9A6C\u5C04\u7EBF\u300D\uFF0C\u9020\u6210 1.65\xD7 \u5355\u4F53\u7A7F\u900F\u91CD\u51FB\u3002",
      counterAffs: ["astral", "tide"],
      relicId: "abyssal_bunker",
      firstRewards: { res: { atp: 2400 }, mutagens: { astral: 1, shiny: 1 }, ticketPackId: "eukaryote" },
      repeatRewards: { res: { atp: 900 }, mutagen: "astral" }
    },
    {
      id: "devonian_anoxia",
      name: "\u6CE5\u76C6\u7EAA\u6DF1\u6D77\u7F3A\u6C27",
      era: "3.7 \u4EBF\u5E74\u524D \xB7 \u591A\u7EC6\u80DE\u65F6\u4EE3",
      stage: 4,
      icon: "\u{1F30A}",
      color: "#34d399",
      maxHp: 9400,
      atk: 990,
      mechanic: "anoxia_regen",
      mechanicDesc: "\u6BCF 2 \u56DE\u5408\u541E\u566C\u6D77\u5E8A\u517B\u5206\u56DE\u590D 6% \u6700\u5927\u751F\u547D\uFF08\u514B\u5236\u8C31\u7CFB\u53EF\u91CD\u521B\u6291\u5236\u81F3 2%\uFF09\u3002",
      counterAffs: ["verdant", "spark"],
      relicId: "turbo_mito",
      firstRewards: { res: { biomass: 7e3 }, mutagens: { spark: 1, verdant: 1 }, ticketPackId: "multicell" },
      repeatRewards: { res: { biomass: 2600 }, mutagen: "spark" }
    },
    {
      id: "permian_volcano",
      name: "\u4E8C\u53E0\u7EAA\u5927\u706B\u5C71",
      era: "2.5 \u4EBF\u5E74\u524D \xB7 \u8FDC\u53E4\u6D77\u6D0B",
      stage: 5,
      icon: "\u{1F30B}",
      color: "#fb7185",
      maxHp: 21500,
      atk: 2200,
      mechanic: "burn_aoe",
      mechanicDesc: "\u6BCF 2 \u56DE\u5408\u55B7\u6D8C\u300C\u897F\u4F2F\u5229\u4E9A\u7384\u6B66\u5CA9\u706B\u96E8\u300D\uFF0C\u707C\u70E7\u5168\u4F53\u961F\u5458\u3002",
      counterAffs: ["stone", "ember"],
      relicId: "basalt_shell",
      firstRewards: { res: { nutrient: 22e3 }, mutagens: { stone: 2, shiny: 1 }, ticketPackId: "multicell" },
      repeatRewards: { res: { nutrient: 8500 }, mutagen: "stone" }
    },
    {
      id: "cretaceous_impact",
      name: "\u767D\u57A9\u7EAA\u5C0F\u884C\u661F",
      era: "6600 \u4E07\u5E74\u524D \xB7 \u767B\u9646\u65F6\u4EE3",
      stage: 6,
      icon: "\u{1F4A5}",
      color: "#fbbf24",
      maxHp: 48e3,
      atk: 4900,
      mechanic: "meteor_opening",
      mechanicDesc: "\u7B2C 1 \u56DE\u5408\u7ACB\u5373\u7838\u843D\u300C\u5E0C\u514B\u82CF\u9C81\u4F2F\u649E\u51FB\u300D\uFF0C\u9020\u6210\u9AD8\u989D\u5F00\u573A\u7FA4\u4F53\u51B2\u51FB\u3002",
      counterAffs: ["astral", "verdant"],
      relicId: "cenozoic_dawn",
      firstRewards: { res: { food: 75e3 }, mutagens: { astral: 2, shiny: 1 }, ticketPackId: "cambrian" },
      repeatRewards: { res: { food: 28e3 }, mutagen: "tide" }
    },
    {
      id: "dyson_entropy",
      name: "\u6234\u68EE\u71B5\u589E\u98CE\u66B4",
      era: "\u661F\u9645\u524D\u591C \xB7 \u667A\u6167\u90E8\u843D",
      stage: 7,
      icon: "\u{1F6F0}\uFE0F",
      color: "#facc15",
      maxHp: 82e3,
      atk: 7800,
      mechanic: "enrage_stack",
      mechanicDesc: "\u6BCF\u7ECF\u8FC7 2 \u56DE\u5408\u653B\u51FB\u6C38\u4E45\u63D0\u5347 +10%\uFF08\u9700\u901F\u6218\u7206\u53D1\u7A81\u7834\uFF09\u3002",
      counterAffs: ["spark", "astral"],
      relicId: "dyson_resonator",
      firstRewards: { res: { knowledge: 22e4 }, mutagens: { spark: 2, astral: 2, shiny: 1 }, ticketPackId: "cambrian" },
      repeatRewards: { res: { knowledge: 8e4 }, mutagen: "shiny" }
    },
    {
      id: "cosmic_heat_death",
      name: "\u5B87\u5B99\u70ED\u5BC2\u5947\u70B9",
      era: "\u7EC8\u7109\u8BD5\u70BC \xB7 \u661F\u9645\u7EAA\u5143",
      stage: 9,
      icon: "\u{1F573}\uFE0F",
      color: "#f472b6",
      maxHp: 46e4,
      atk: 42e3,
      mechanic: "heat_death",
      mechanicDesc: "\u5168\u80FD\u7EC8\u7109\u707E\u5384\uFF1A\u6BCF 2 \u56DE\u5408\u540C\u65F6\u65BD\u653E\u7FA4\u4F53\u5F15\u529B\u5D29\u7F29\u5E76\u6C38\u4E45\u589E\u4F24 +8%\u3002",
      counterAffs: ["verdant", "spark", "tide", "ember", "stone", "astral"],
      relicId: "eternal_spark",
      firstRewards: { res: { stardust: 25e5 }, mutagens: { shiny: 3, astral: 2, ember: 1 }, ticketPackId: "cambrian" },
      repeatRewards: { res: { stardust: 9e5 }, mutagen: "shiny" }
    }
  ], BOSS_BY_ID = Object.fromEntries(EXTINCTION_BOSSES.map((b) => [b.id, b])), SQUAD_SYNERGIES = [
    { id: "verdant", name: "\u751F\u673A\u5171\u9E23", icon: "\u{1F331}", color: "#34d399", need: 2, summary: "\u6BCF\u56DE\u5408\u5168\u4F53\u56DE\u590D 4% \u6700\u5927\u751F\u547D" },
    { id: "spark", name: "\u96F7\u7535\u8D85\u9891", icon: "\u26A1", color: "#facc15", need: 2, summary: "\u666E\u653B\u9644\u52A0 15% \u611F\u7535\u771F\u5B9E\u8FFD\u4F24" },
    { id: "tide", name: "\u6F6E\u6C50\u7F13\u51B2", icon: "\u{1F30A}", color: "#38bdf8", need: 2, summary: "\u53D7\u5230\u7684\u4F24\u5BB3\u51CF\u514D 18%" },
    { id: "ember", name: "\u7194\u706B\u72C2\u70ED", icon: "\u{1F525}", color: "#fb7185", need: 2, summary: "\u66B4\u51FB\u7387 +12% \xB7 \u66B4\u51FB\u4F24\u5BB3 +25%" },
    { id: "stone", name: "\u6676\u5CA9\u62A4\u4F53", icon: "\u{1F48E}", color: "#c084fc", need: 2, summary: "\u5F00\u6218\u83B7\u5F97 22% \u6700\u5927\u751F\u547D\u62A4\u76FE" },
    { id: "astral", name: "\u661F\u8F89\u589E\u5E45", icon: "\u2726", color: "#a5b4fc", need: 2, summary: "\u6240\u6709\u4E3B\u52A8\u6280\u80FD\u4F24\u5BB3 +22%" }
  ], ROGUE_BUFFS = [
    { id: "arc_splash", rarity: "common", name: "\u96F7\u7535\u5F27\u5149", icon: "\u26A1", color: "#facc15", desc: "\u5168\u961F\u6BCF\u6B21\u884C\u52A8\u989D\u5916\u89E6\u53D1 20% \u771F\u5B9E\u8FDE\u9501\u7535\u4F24\u3002" },
    { id: "chlorophyll_drain", rarity: "common", name: "\u53F6\u7EFF\u5438\u8840", icon: "\u{1F33F}", color: "#34d399", desc: "\u5168\u961F\u9020\u6210\u4F24\u5BB3\u7684 10% \u8F6C\u5316\u4E3A\u751F\u547D\u56DE\u590D\u3002" },
    { id: "magma_fury", rarity: "rare", name: "\u7194\u6838\u72C2\u6012", icon: "\u{1F525}", color: "#fb7185", desc: "\u66B4\u51FB\u7387 +15%\uFF0C\u66B4\u51FB\u4F24\u5BB3 +40%\u3002" },
    { id: "obsidian_bastion", rarity: "common", name: "\u9ED1\u66DC\u58C1\u5792", icon: "\u{1F6E1}\uFE0F", color: "#c084fc", desc: "\u6BCF\u5C42\u5F00\u6218\u989D\u5916\u83B7\u5F97 25% \u6700\u5927\u751F\u547D\u62A4\u76FE\u3002" },
    { id: "quantum_charge", rarity: "rare", name: "\u91CF\u5B50\u5145\u80FD", icon: "\u2726", color: "#a5b4fc", desc: "\u5168\u961F\u4E3B\u52A8\u6280\u80FD\u6548\u679C\u4E0E\u4F24\u5BB3 +45%\u3002" },
    { id: "primal_echo", rarity: "rare", name: "\u53D8\u4F53\u5171\u9E23", icon: "\u2728", color: "#fbbf24", desc: "\u95EA\u5149 / \u53D8\u5F02 / \u539F\u521D\u53D8\u4F53\u5361\u653B\u9632\u989D\u5916 +35%\u3002" },
    { id: "underdog_fang", rarity: "common", name: "\u9006\u5883\u53CD\u566C", icon: "\u{1F9B7}", color: "#f97316", desc: "\u4F4E\u4E8E\u961F\u5185\u6700\u9AD8\u9636\u7684\u7269\u79CD\u4F24\u5BB3 +45%\u3002" },
    { id: "triage_pulse", rarity: "common", name: "\u5E94\u6025\u8109\u51B2", icon: "\u{1F48A}", color: "#22d3ee", desc: "\u7ACB\u5373\u56DE\u590D\u5168\u961F 45% \u6700\u5927\u751F\u547D\uFF08\u53EF\u91CD\u590D\u9009\uFF09\u3002", instantHeal: 0.45, repeatable: !0 },
    { id: "thorn_carapace", rarity: "common", name: "\u8346\u68D8\u7532\u58F3", icon: "\u{1F335}", color: "#4ade80", desc: "\u53D7\u5230\u654C\u65B9\u653B\u51FB\u65F6\u53CD\u5F39 25% \u539F\u59CB\u4F24\u5BB3\u3002" },
    { id: "tidal_barrier", rarity: "rare", name: "\u6F6E\u6C50\u62A4\u819C", icon: "\u{1F30A}", color: "#38bdf8", desc: "\u51CF\u514D 18% \u4F24\u5BB3\uFF0C\u6BCF\u56DE\u5408\u989D\u5916\u51C0\u5316\u56DE\u590D 5% \u751F\u547D\u3002" },
    { id: "symbiotic_swarm", rarity: "rare", name: "\u591A\u8C31\u5171\u9E23", icon: "\u{1F308}", color: "#38bdf8", desc: "\u961F\u5185\u6BCF\u6709 1 \u79CD\u4E0D\u540C\u8C31\u7CFB\uFF0C\u5168\u961F\u4F24\u5BB3 +7%\u3002" },
    { id: "apex_frenzy", rarity: "epic", minFloor: 3, name: "\u9876\u70B9\u72C2\u5316", icon: "\u{1FA78}", color: "#f43f5e", desc: "\u6BCF\u56DE\u5408\u5168\u961F\u653B\u51FB\u9012\u589E +8%\uFF08\u6700\u591A\u53E0 8 \u5C42\uFF09\u3002" },
    { id: "gene_overdrive", rarity: "epic", minFloor: 4, name: "\u57FA\u56E0\u8D85\u9891", icon: "\u{1F9EC}", color: "#a855f7", desc: "\u4E3B\u52A8\u6280\u80FD\u89E6\u53D1\u52A0\u5FEB\u81F3\u6BCF 2 \u56DE\u5408 1 \u6B21\u3002" },
    { id: "phoenix_membrane", rarity: "epic", minFloor: 4, name: "\u6D85\u69C3\u80DE\u819C", icon: "\u{1F525}", color: "#fbbf24", desc: "\u6BCF\u5C42\u5F00\u6218\u56DE\u590D 35% \u751F\u547D\u5E76\u83B7\u5F97 15% \u62A4\u76FE\u3002" }
  ], ROGUE_BUFF_BY_ID = Object.fromEntries(ROGUE_BUFFS.map((b) => [b.id, b])), VARIANT_COMBAT_MULT = {
    normal: 1,
    shiny: 1.35,
    mutant: 1.75,
    primal: 2.3
  }, AFF_SKILL_NAME = {
    verdant: "\u751F\u547D\u8109\u51B2",
    spark: "\u7535\u5F27\u7A81\u523A",
    tide: "\u6F6E\u6C50\u5C4F\u969C",
    ember: "\u7194\u5CA9\u7206\u88C2",
    stone: "\u6676\u7532\u91CD\u649E",
    astral: "\u661F\u8F89\u5760\u51FB"
  };
  function computeCardCombatStats(card, engine2) {
    let S = Math.pow(2.15, Math.max(0, (card.stage || 1) - 1)), best = engine2.getBestOwnedVariant(card.id) || "normal", vMult = VARIANT_COMBAT_MULT[best] || 1, totalCopies = engine2.getTotalCopies(card.id), dupBonus = 1 + Math.min(0.3, Math.max(0, totalCopies - 1) * 0.03), hp = 105 * S, atk = 22 * S, spd = 10, crit = 0.08, critDmg = 1.55, def = 0, regen = 0, hasteAura = 0, roleTag = "\u5747\u8861";
    switch (card.trait) {
      case "sluggish":
        hp *= 1.45, atk *= 0.85, spd *= 0.85, def = 0.16, roleTag = "\u539A\u7532";
        break;
      case "steady":
        hp *= 1.22, atk *= 0.94, regen = 0.06, roleTag = "\u7EED\u822A";
        break;
      case "balanced":
        hp *= 1.05, atk *= 1.05, crit += 0.08, roleTag = "\u7A81\u51FB";
        break;
      case "vigorous":
        hp *= 0.95, atk *= 1.08, spd *= 1.28, hasteAura = 0.08, roleTag = "\u5148\u624B";
        break;
      case "prolific":
        hp *= 0.88, atk *= 1.28, crit += 0.05, critDmg += 0.25, roleTag = "\u4E3BC";
        break;
      default:
        break;
    }
    hp = Math.round(hp * vMult * dupBonus), atk = Math.round(atk * vMult * dupBonus);
    let primaryAff = card.aff?.[0] || "verdant", power = Math.round(hp * 0.35 + atk * 3.8 * (1 + crit * (critDmg - 1)));
    return {
      id: card.id,
      zh: card.zh,
      stage: card.stage,
      rarity: card.rarity,
      color: card.color,
      aff: [...card.aff || []],
      primaryAff,
      skillName: AFF_SKILL_NAME[primaryAff] || "\u57FA\u56E0\u5171\u9E23",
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
      power
    };
  }
  function getSquadSynergies(cardStatsList) {
    let counts = {};
    for (let st of cardStatsList)
      for (let a of st.aff) counts[a] = (counts[a] || 0) + 1;
    return SQUAD_SYNERGIES.filter((s) => (counts[s.id] || 0) >= s.need).map((s) => ({
      ...s,
      count: counts[s.id]
    }));
  }
  function pickRogueBuffChoices(ownedBuffIds = [], count = 3, floor = 1) {
    let owned = new Set(ownedBuffIds || []), f = Math.max(1, Number(floor) || 1), eligible = ROGUE_BUFFS.filter((b) => (!b.minFloor || f >= b.minFloor) && (b.repeatable || !owned.has(b.id))), src = eligible.length >= count ? [...eligible] : [...ROGUE_BUFFS.filter((b) => !b.minFloor || f >= b.minFloor)], out = [];
    if (f >= 4) {
      let hiIdx = src.findIndex((b) => b.rarity === "epic" || b.rarity === "rare"), hiPool = src.filter((b) => b.rarity === "epic" || b.rarity === "rare");
      if (hiIdx >= 0 && hiPool.length > 0) {
        let picked = hiPool[Math.floor(Math.random() * hiPool.length)];
        out.push(picked);
        let rm = src.indexOf(picked);
        rm >= 0 && src.splice(rm, 1);
      }
    }
    for (; out.length < count && src.length > 0; ) {
      let idx = Math.floor(Math.random() * src.length);
      out.push(src.splice(idx, 1)[0]);
    }
    return out;
  }
  var TOWER_FOE_NAMES = [
    "\u5FAE\u56CA\u6355\u98DF\u7FA4",
    "\u55DC\u9178\u97AD\u6BDB\u8D3C",
    "\u88C2\u9699\u7EA4\u6BDB\u4F53",
    "\u7532\u58F3\u5171\u751F\u4F53",
    "\u6DF1\u6E0A\u76F2\u9CD7\u9886\u4E3B",
    "\u9AA8\u677F\u4E09\u53F6\u730E\u624B",
    "\u7194\u5CA9\u7FBD\u9CDE\u9F99",
    "\u96F7\u66B4\u89D2\u9CC4\u7FA4",
    "\u8F68\u9053\u5B88\u536B\u6838",
    "\u98DF\u7269\u94FE\u9876\u70B9\xB7\u539F\u521D\u9738\u4E3B"
  ], TOWER_FLOOR_CONFIG = [
    { scale: 0.54, tierTag: "\u6D45\u5C42", isElite: !1, isBoss: !1, hpMult: 1, atkMult: 0.94, mechanic: "none", mechanicDesc: "\u6D45\u5C42\u6355\u98DF\u8005\uFF0C\u65E0\u989D\u5916\u673A\u5236\uFF0C\u9002\u5408\u70ED\u8EAB\u53E0\u7A81\u53D8\u3002", resMult: 1, mutCount: 1, shinyBonus: 0, cardDrop: !1 },
    { scale: 0.72, tierTag: "\u6D45\u5C42", isElite: !1, isBoss: !1, hpMult: 1, atkMult: 0.96, mechanic: "none", mechanicDesc: "\u653B\u51FB\u7565\u589E\u7684\u7FA4\u5C45\u730E\u624B\uFF0C\u7A33\u6B65\u63A8\u8FDB\u5373\u53EF\u3002", resMult: 1.35, mutCount: 1, shinyBonus: 0, cardDrop: !1 },
    { scale: 0.92, tierTag: "\u7CBE\u82F1", isElite: !0, isBoss: !1, hpMult: 1.02, atkMult: 0.98, mechanic: "anoxia_regen", mechanicDesc: "\u7CBE\u82F1\u5C42\uFF1A\u6BCF 2 \u56DE\u5408\u56DE\u590D 5% \u751F\u547D\uFF08\u9700\u7206\u53D1\u538B\u5236\uFF09\u3002", resMult: 1.85, mutCount: 1, shinyBonus: 0, cardDrop: !1 },
    { scale: 1.12, tierTag: "\u6DF1\u6E0A", isElite: !1, isBoss: !1, hpMult: 1.02, atkMult: 1, mechanic: "frost_chill", mechanicDesc: "\u6DF1\u6E0A\u5BD2\u6D41\uFF1A\u6BCF 2 \u56DE\u5408\u51BB\u7ED3\u964D\u4F4E\u5168\u961F\u653B\u51FB -25%\u3002", resMult: 2.4, mutCount: 1, shinyBonus: 0, cardDrop: !1 },
    { scale: 1.42, tierTag: "\u534A\u7A0B Boss", isElite: !1, isBoss: !0, hpMult: 1.12, atkMult: 1.06, mechanic: "enrage_stack", mechanicDesc: "\u534A\u7A0B\u9996\u9886\uFF1A\u6BCF 2 \u56DE\u5408\u6C38\u4E45\u653B\u51FB +10%\uFF0C\u901A\u5173\u6389\u5361\u5305\u5238\uFF01", resMult: 4.2, mutCount: 1, shinyBonus: 1, ticketTier: "mid", cardDrop: !1 },
    { scale: 1.65, tierTag: "\u4E2D\u6DF1\u5C42", isElite: !1, isBoss: !1, hpMult: 1.04, atkMult: 1.02, mechanic: "gamma_pierce", mechanicDesc: "\u5C04\u7EBF\u6E17\u900F\uFF1A\u5B9A\u671F\u65E0\u89C6\u90E8\u5206\u62A4\u76FE\u7A7F\u900F\u6253\u51FB\u5355\u4F53\u3002", resMult: 4.8, mutCount: 2, shinyBonus: 0, cardDrop: !1 },
    { scale: 1.92, tierTag: "\u9AD8\u5371", isElite: !1, isBoss: !1, hpMult: 1.05, atkMult: 1.04, mechanic: "burn_aoe", mechanicDesc: "\u7194\u5CA9\u55B7\u53D1\uFF1A\u6BCF 2 \u56DE\u5408\u6A2A\u626B\u5168\u961F\u9020\u6210\u707C\u70E7\u4F24\u5BB3\u3002", resMult: 6.2, mutCount: 2, shinyBonus: 0, cardDrop: !1 },
    { scale: 2.24, tierTag: "\u7CBE\u82F1", isElite: !0, isBoss: !1, hpMult: 1.08, atkMult: 1.06, mechanic: "enrage_stack", mechanicDesc: "\u8346\u68D8\u7CBE\u82F1\uFF1A\u6FC0\u6012\u9012\u589E + 8% \u8346\u68D8\u53CD\u4F24\uFF0C\u901A\u5173\u6389\u7F3A\u53E3\u5361\uFF01", resMult: 8.4, mutCount: 1, shinyBonus: 1, affixes: ["thorns_field"], cardDrop: !0 },
    { scale: 2.6, tierTag: "\u5B88\u95E8\u9738\u4E3B", isElite: !0, isBoss: !1, hpMult: 1.1, atkMult: 1.08, mechanic: "heat_death", mechanicDesc: "\u7EC8\u5C40\u5B88\u95E8\uFF1A\u7FA4\u4F53\u5D29\u7F29 + \u6C38\u4E45\u589E\u4F24\uFF0C\u901A\u5173\u6389\u7F3A\u53E3\u5361\u4E0E\u9AD8\u80FD\u8BF1\u53D8\u5242\uFF01", resMult: 11.5, mutCount: 1, shinyBonus: 1, cardDrop: !0 },
    { scale: 3.1, tierTag: "\u7EC8\u7109\u9876\u70B9", isElite: !1, isBoss: !0, hpMult: 1.22, atkMult: 1.14, mechanic: "heat_death", mechanicDesc: "\u5854\u9876\u9738\u4E3B\uFF1A\u7EC8\u7109\u5D29\u7F29\u6A2A\u626B\uFF0C\u767B\u9876\u72C2\u6389\u5361\u5305\u5238 + 3 \u9AD8\u80FD\u8BF1\u53D8\u5242 + \u95EA\u5149\u6982\u7387\u5361\uFF01", resMult: 18, mutCount: 0, shinyBonus: 3, ticketTier: "top", cardDrop: !0 }
  ];
  function generateTowerFloorEnemy(floor, refStage, data) {
    let f = Math.max(1, Math.min(10, floor)), st = Math.max(1, Math.min(9, Number.isFinite(refStage) ? refStage : 1)), S = Math.pow(2.15, Math.max(0, st - 1)), cfg = TOWER_FLOOR_CONFIG[f - 1], affList = data.affinities, aff = affList[(f + Math.floor(st)) % affList.length], tierIdx = Math.min(data.tiers.length - 1, Math.max(0, Math.floor(st) - 1)), tier = data.tiers[tierIdx], baseResAmt = Math.max(40, Math.round(tier.base * 140 * cfg.resMult)), rewardMutagens = {};
    cfg.mutCount > 0 && (rewardMutagens[aff.id] = cfg.mutCount), cfg.shinyBonus > 0 && (rewardMutagens.shiny = (rewardMutagens.shiny || 0) + cfg.shinyBonus);
    let rewardTicketPackId = null;
    return cfg.ticketTier === "mid" ? rewardTicketPackId = st >= 4 ? "multicell" : st >= 3 ? "eukaryote" : st >= 2 ? "prokaryote" : "soup" : cfg.ticketTier === "top" && (rewardTicketPackId = st >= 6 ? "cambrian" : st >= 4 ? "multicell" : st >= 3 ? "eukaryote" : st >= 2 ? "prokaryote" : "soup"), {
      id: `tower_f${f}`,
      name: `\u7B2C ${f} \u5C42 \xB7 ${TOWER_FOE_NAMES[f - 1]}`,
      shortName: TOWER_FOE_NAMES[f - 1],
      floor: f,
      stage: st,
      tierTag: cfg.tierTag,
      isElite: !!cfg.isElite,
      isBoss: !!cfg.isBoss,
      affixes: cfg.affixes ? [...cfg.affixes] : [],
      icon: cfg.isBoss ? f === 10 ? "\u{1F451}" : "\u{1F982}" : cfg.isElite ? "\u{1F479}" : "\u{1F996}",
      color: data.tiers[tierIdx].color,
      maxHp: Math.round(420 * S * cfg.scale * cfg.hpMult),
      atk: Math.round(38 * S * cfg.scale * cfg.atkMult),
      mechanic: cfg.mechanic,
      mechanicDesc: cfg.mechanicDesc,
      counterAffs: [aff.id],
      rewardRes: tier.res,
      rewardResAmt: baseResAmt,
      rewardMutagen: cfg.shinyBonus > 0 && cfg.mutCount === 0 ? "shiny" : aff.id,
      rewardMutagens,
      rewardMutagenCount: cfg.mutCount,
      rewardShinyCount: cfg.shinyBonus,
      rewardCardDrop: !!cfg.cardDrop,
      rewardTicketPackId
    };
  }
  function simulateBattle(squadIds, enemy, { engine: engine2, rogueBuffs = [], affixes = [], initialHpRatioMap = null, rng = Math.random } = {}) {
    if (!Array.isArray(squadIds) || squadIds.length === 0)
      throw new Error("\u8BF7\u5148\u81F3\u5C11\u4E0A\u9635 1 \u5F20\u7269\u79CD\u5361\u724C\u5230\u8BD5\u70BC\u5C0F\u961F");
    let buffSet = new Set(rogueBuffs || []), affixSet = new Set(affixes || []), enemyDmgMult = (affixSet.has("frenzy_tide") ? 1.15 : 1) * (affixSet.has("glass_cannon") ? 1.25 : 1), playerDmgTakenMult = affixSet.has("iron_skin") ? 0.85 : 1, playerGlassMult = affixSet.has("glass_cannon") ? 1.25 : 1, healMult = affixSet.has("anti_heal") ? 0.5 : 1, thornsField = affixSet.has("thorns_field"), rawUnits = squadIds.filter((id) => engine2.cardById[id] && engine2.getTotalCopies(id) > 0).slice(0, 5).map((id) => computeCardCombatStats(engine2.cardById[id], engine2));
    if (!rawUnits.length)
      throw new Error("\u8BD5\u70BC\u5C0F\u961F\u4E2D\u6CA1\u6709\u6709\u6548\u6301\u6709\u7684\u5361\u724C");
    let maxSquadStage = Math.max(...rawUnits.map((u) => u.stage)), synergies = getSquadSynergies(rawUnits), synSet = new Set(synergies.map((s) => s.id)), hasteBonus = rawUnits.reduce((s, u) => s + (u.hasteAura || 0), 0), counterHits = enemy.counterAffs?.length ? rawUnits.filter((u) => u.aff.some((a) => enemy.counterAffs.includes(a))).length : 0, counterDmgMult = counterHits >= 2 ? 1.35 : counterHits === 1 ? 1.2 : 1, counterReduce = counterHits >= 1 ? 0.6 : 1, squadPower = 0, units = rawUnits.map((u) => {
      let isVariant = u.variant !== "normal", echoMult = buffSet.has("primal_echo") && isVariant ? 1.35 : 1, maxHp = Math.round(u.hp * echoMult), atk = Math.round(u.atk * echoMult * (1 + Math.min(0.24, hasteBonus))), ratio = initialHpRatioMap && initialHpRatioMap[u.id] !== void 0 ? Math.max(0.05, Math.min(1, initialHpRatioMap[u.id])) : 1, hp = Math.max(1, Math.round(maxHp * ratio)), crit = Math.min(0.85, u.crit + (synSet.has("ember") ? 0.12 : 0) + (buffSet.has("magma_fury") ? 0.15 : 0)), critDmg = u.critDmg + (synSet.has("ember") ? 0.25 : 0) + (buffSet.has("magma_fury") ? 0.4 : 0);
      return squadPower += u.power, {
        ...u,
        maxHp,
        hp,
        atk,
        crit,
        critDmg,
        alive: !0
      };
    }), teamMaxHp = units.reduce((s, u) => s + u.maxHp, 0);
    if (buffSet.has("phoenix_membrane"))
      for (let u of units)
        u.hp = Math.min(u.maxHp, u.hp + Math.round(u.maxHp * 0.35 * healMult));
    let shield = 0;
    synSet.has("stone") && (shield += Math.round(teamMaxHp * 0.22)), buffSet.has("obsidian_bastion") && (shield += Math.round(teamMaxHp * 0.25)), buffSet.has("phoenix_membrane") && (shield += Math.round(teamMaxHp * 0.15));
    let distinctAffCount = new Set(units.flatMap((u) => u.aff || [])).size, swarmMult = buffSet.has("symbiotic_swarm") ? 1 + distinctAffCount * 0.07 : 1, enemyHp = Math.round(enemy.maxHp), enemyMaxHp = enemyHp, enemyAtk = Math.round(enemy.atk), totalDamage = 0, frozenNextTurn = !1, teamHpTotal = () => units.reduce((s, u) => s + Math.max(0, u.hp), 0), snapPct = () => ({
      teamHpPct: Math.max(0, Math.min(100, Math.round(teamHpTotal() / Math.max(1, teamMaxHp) * 100))),
      enemyHpPct: Math.max(0, Math.min(100, Math.round(Math.max(0, enemyHp) / Math.max(1, enemyMaxHp) * 100)))
    }), log = [], pushLog = (round, text, tone = "") => {
      let p = snapPct();
      log.push({ round, text, tone, teamHpPct: p.teamHpPct, enemyHpPct: p.enemyHpPct });
    };
    pushLog(
      0,
      `\u906D\u9047\u300C${enemy.name}\u300D\uFF08\u751F\u547D ${enemyMaxHp} / \u653B\u51FB ${enemyAtk}\uFF09${counterHits > 0 ? ` \xB7 \u8C31\u7CFB\u514B\u5236\u6FC0\u6D3B\uFF08\u4F24\u5BB3 \xD7${counterDmgMult.toFixed(2)}\uFF09` : ""}${affixSet.size ? ` \xB7 \u707E\u5384\u8BCD\u7F00 \xD7${affixSet.size}` : ""}${shield > 0 ? ` \xB7 \u5F00\u6218\u62A4\u76FE +${shield}` : ""}`,
      "info"
    );
    let applyEnemyDamageToUnit = (target, rawDmg, round, label) => {
      let dmg = Math.max(1, Math.round(rawDmg * enemyDmgMult));
      synSet.has("tide") && (dmg = Math.round(dmg * 0.82)), buffSet.has("tidal_barrier") && (dmg = Math.round(dmg * 0.82)), target.def > 0 && (dmg = Math.round(dmg * (1 - target.def)));
      let thornDmg = buffSet.has("thorn_carapace") ? Math.round(dmg * 0.25) : 0;
      if (shield > 0) {
        let abs = Math.min(shield, dmg);
        shield -= abs, dmg -= abs;
      }
      return target.hp = Math.max(0, target.hp - dmg), target.hp === 0 && (target.alive = !1), thornDmg > 0 && enemyHp > 0 && (enemyHp = Math.max(0, enemyHp - thornDmg), totalDamage += thornDmg), { taken: dmg, killed: !target.alive, thornDmg, label };
    };
    if (affixSet.has("swift_storm")) {
      let living = units.filter((u) => u.alive), each = enemyAtk * 0.22 / Math.max(1, living.length * 0.65), sumTaken = 0;
      for (let u of living) sumTaken += applyEnemyDamageToUnit(u, each, 1, "\u75BE\u98CE").taken;
      pushLog(1, `\u{1F32A}\uFE0F \u6BCF\u65E5\u8BCD\u7F00\u300C\u75BE\u98CE\u7A81\u88AD\u300D\uFF01\u5F00\u573A\u5168\u961F\u989D\u5916\u627F\u53D7 ${sumTaken} \u70B9\u51B2\u51FB\u4F24\u5BB3`, "warn");
    }
    if (enemy.mechanic === "meteor_opening") {
      let living = units.filter((u) => u.alive), each = enemyAtk * 0.42 * counterReduce / Math.max(1, living.length * 0.65), sumTaken = 0;
      for (let u of living) sumTaken += applyEnemyDamageToUnit(u, each, 1, "\u9668\u77F3").taken;
      pushLog(1, `\u{1F4A5} \u5E0C\u514B\u82CF\u9C81\u4F2F\u649E\u51FB\uFF01\u5168\u961F\u5171\u627F\u53D7 ${sumTaken} \u70B9\u5F00\u573A\u51B2\u51FB\u4F24\u5BB3`, "bad");
    }
    let rounds = 0;
    for (let r = 1; r <= 25; r++) {
      rounds = r;
      let livingBefore = units.filter((u) => u.alive);
      if (!livingBefore.length || enemyHp <= 0) break;
      let order = [...livingBefore].sort((a, b) => b.spd - a.spd), roundDmg = 0, roundCrit = 0, skillsCast = [];
      for (let u of order) {
        if (enemyHp <= 0) break;
        let freezeMult = frozenNextTurn ? 0.75 : 1, underdogMult = buffSet.has("underdog_fang") && u.stage < maxSquadStage ? 1.45 : 1, frenzyMult = buffSet.has("apex_frenzy") ? 1 + Math.min(8, r - 1) * 0.08 : 1, isCrit = rng() < u.crit, dmg = u.atk * (0.94 + rng() * 0.14) * freezeMult * underdogMult * frenzyMult * swarmMult * counterDmgMult * (isCrit ? u.critDmg : 1);
        isCrit && roundCrit++;
        let skillEvery = synSet.has("astral") || buffSet.has("gene_overdrive") ? 2 : 3;
        if (r % skillEvery === 0) {
          let skMult = (synSet.has("astral") ? 1.22 : 1) * (buffSet.has("quantum_charge") ? 1.45 : 1);
          if (u.primaryAff === "ember")
            dmg *= 1.45 * skMult, skillsCast.push(`${u.zh}\xB7${u.skillName}`);
          else if (u.primaryAff === "spark")
            dmg *= 1.32 * skMult, skillsCast.push(`${u.zh}\xB7${u.skillName}`);
          else if (u.primaryAff === "stone") {
            let addSh = Math.round(u.maxHp * 0.35 * skMult);
            shield += addSh, dmg *= 1.15, skillsCast.push(`${u.zh}\xB7${u.skillName}(\u76FE+${addSh})`);
          } else if (u.primaryAff === "tide") {
            let addSh = Math.round(teamMaxHp * 0.08 * skMult);
            shield += addSh, skillsCast.push(`${u.zh}\xB7${u.skillName}(\u76FE+${addSh})`);
          } else if (u.primaryAff === "verdant") {
            let healAmt = Math.round(teamMaxHp * 0.07 * skMult * healMult);
            for (let ally of units)
              ally.alive && (ally.hp = Math.min(ally.maxHp, ally.hp + Math.round(healAmt / Math.max(1, livingBefore.length))));
            skillsCast.push(`${u.zh}\xB7${u.skillName}(\u7597+${healAmt})`);
          } else u.primaryAff === "astral" && (dmg *= 1.5 * skMult, skillsCast.push(`${u.zh}\xB7${u.skillName}`));
        }
        synSet.has("spark") && (dmg += u.atk * 0.15), buffSet.has("arc_splash") && (dmg += u.atk * 0.2);
        let finalDmg = Math.max(1, Math.round(dmg * playerDmgTakenMult * playerGlassMult));
        enemyHp = Math.max(0, enemyHp - finalDmg), roundDmg += finalDmg, totalDamage += finalDmg;
      }
      frozenNextTurn = !1;
      let fieldReflected = 0;
      if (thornsField && roundDmg > 0) {
        let aliveRef = units.filter((u) => u.alive);
        if (aliveRef.length) {
          let eachRef = roundDmg * 0.08 / aliveRef.length;
          for (let a of aliveRef)
            fieldReflected += applyEnemyDamageToUnit(a, eachRef, r, "\u53CD\u4F24").taken;
        }
      }
      let healSum = 0;
      if (buffSet.has("chlorophyll_drain") && roundDmg > 0) {
        let totalDrain = Math.round(roundDmg * 0.1 * healMult), aliveNow = units.filter((u) => u.alive), per = Math.max(1, Math.round(totalDrain / Math.max(1, aliveNow.length)));
        for (let a of aliveNow) {
          let before = a.hp;
          a.hp = Math.min(a.maxHp, a.hp + per), healSum += a.hp - before;
        }
      }
      let passivePct = (synSet.has("verdant") ? 0.04 : 0) + (buffSet.has("tidal_barrier") ? 0.05 : 0);
      for (let a of units) {
        if (!a.alive) continue;
        let selfPct = passivePct + (a.regen || 0);
        if (selfPct > 0) {
          let before = a.hp;
          a.hp = Math.min(a.maxHp, a.hp + Math.round(a.maxHp * selfPct * healMult)), healSum += a.hp - before;
        }
      }
      if (pushLog(
        r,
        `\u6211\u65B9\u9F50\u5C04\u9020\u6210 ${roundDmg} \u4F24\u5BB3${roundCrit ? `\uFF08\u66B4\u51FB \xD7${roundCrit}\uFF09` : ""}${skillsCast.length ? ` \xB7 \u6280\u80FD\uFF1A${skillsCast.slice(0, 3).join("\u3001")}` : ""}${healSum > 0 ? ` \xB7 \u56DE\u590D +${healSum}` : ""}${fieldReflected > 0 ? ` \xB7 \u906D\u53CD\u4F24 ${fieldReflected}` : ""}`,
        "good"
      ), enemyHp <= 0) break;
      let living = units.filter((u) => u.alive);
      if (!living.length) break;
      let target = [...living].sort((a, b) => b.def - a.def || b.hp - a.hp)[0], foeLog = "";
      if (enemy.mechanic === "enrage_stack" && r % 2 === 0 && (enemyAtk = Math.round(enemyAtk * 1.1), foeLog += `\u72C2\u66B4\u589E\u4F24\uFF08\u5F53\u524D\u653B ${enemyAtk}\uFF09 \xB7 `), enemy.mechanic === "heat_death" && r % 2 === 0 && (enemyAtk = Math.round(enemyAtk * 1.08), foeLog += "\u70ED\u5BC2\u589E\u538B \xB7 "), enemy.mechanic === "anoxia_regen" && r % 2 === 0) {
        let pct = counterHits > 0 ? 0.02 : 0.06, reg = Math.round(enemyMaxHp * pct);
        enemyHp = Math.min(enemyMaxHp, enemyHp + reg), foeLog += `\u518D\u751F +${reg} \xB7 `;
      }
      let isAoE = (enemy.mechanic === "poison_aoe" || enemy.mechanic === "burn_aoe" || enemy.mechanic === "heat_death") && r % 2 === 0, isGamma = enemy.mechanic === "gamma_burst" && r % 3 === 0;
      if (isAoE) {
        let eachRaw = enemyAtk * 0.56 * counterReduce / Math.max(1, living.length * 0.62), takenTotal = 0, thornTotal = 0, fallen = [];
        for (let u of living) {
          let res = applyEnemyDamageToUnit(u, eachRaw, r, "AoE");
          takenTotal += res.taken, thornTotal += res.thornDmg, res.killed && fallen.push(u.zh);
        }
        pushLog(
          r,
          `${enemy.icon} ${foeLog}${enemy.shortName || enemy.name} \u91CA\u653E\u707E\u5384\u6A2A\u626B\uFF01\u5168\u961F\u627F\u53D7 ${takenTotal} \u4F24\u5BB3${thornTotal ? `\uFF08\u53CD\u4F24 ${thornTotal}\uFF09` : ""}${fallen.length ? ` \xB7 \u5012\u4E0B\uFF1A${fallen.join("\u3001")}` : ""}`,
          "bad"
        );
      } else if (isGamma) {
        let raw = enemyAtk * 1.65 * counterReduce, res = applyEnemyDamageToUnit(target, raw, r, "\u4F3D\u9A6C\u66B4");
        pushLog(
          r,
          `${enemy.icon} ${foeLog}\u4F3D\u9A6C\u66B4\u7A7F\u900F\u91CD\u51FB\u300C${target.zh}\u300D\uFF0C\u9020\u6210 ${res.taken} \u4F24\u5BB3${res.thornDmg ? `\uFF08\u53CD\u4F24 ${res.thornDmg}\uFF09` : ""}${res.killed ? " \xB7 \u5DF2\u5012\u4E0B\uFF01" : ""}`,
          "bad"
        );
      } else {
        let raw = enemyAtk * (0.94 + rng() * 0.14), res = applyEnemyDamageToUnit(target, raw, r, "\u666E\u653B"), extra = "";
        enemy.mechanic === "freeze_debuff" && r % 2 === 0 && (counterHits === 0 || rng() < 0.5) && (frozenNextTurn = !0, extra = " \xB7 \u89E6\u53D1\u6781\u5BD2\u5C01\u51BB\uFF08\u4E0B\u56DE\u5408\u653B -25%\uFF09"), pushLog(
          r,
          `${enemy.icon} ${foeLog}\u653B\u51FB\u300C${target.zh}\u300D\u9020\u6210 ${res.taken} \u4F24\u5BB3${res.thornDmg ? `\uFF08\u53CD\u4F24 ${res.thornDmg}\uFF09` : ""}${res.killed ? " \xB7 \u5DF2\u5012\u4E0B\uFF01" : ""}${extra}`,
          res.killed ? "bad" : "warn"
        );
      }
    }
    let won = enemyHp <= 0, remainingHpRatioMap = {};
    for (let u of units)
      u.alive && (remainingHpRatioMap[u.id] = Math.max(0.05, Math.min(1, u.hp / Math.max(1, u.maxHp))));
    let survivors = units.filter((u) => u.alive).map((u) => u.id), finalTeamHpPct = snapPct().teamHpPct;
    return won ? pushLog(rounds, `\u{1F3C6} \u6218\u6597\u80DC\u5229\uFF01\u7B2C ${rounds} \u56DE\u5408\u51FB\u8D25\u300C${enemy.name}\u300D\uFF0C\u5E78\u5B58 ${survivors.length}/${units.length} \u540D\u961F\u5458`, "good") : pushLog(rounds, `\u{1F480} \u6311\u6218\u5931\u5229\uFF08\u654C\u65B9\u5269\u4F59 ${Math.max(0, enemyHp)} / ${enemyMaxHp} \u751F\u547D\uFF09\uFF0C\u53EF\u5F3A\u5316\u5361\u724C\u6216\u8C03\u6574\u514B\u5236\u8C31\u7CFB\u540E\u518D\u6218`, "bad"), {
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
      counterMatched: counterHits > 0
    };
  }

  // daily.js
  var LEADERBOARD_STORAGE_KEY = "evolve_cards_daily_lb_v1";
  function getChinaDateKey(nowMs = Date.now()) {
    return new Date(nowMs + 8 * 3600 * 1e3).toISOString().slice(0, 10);
  }
  function fnv1a32(str) {
    let h = 2166136261, s = String(str);
    for (let i = 0; i < s.length; i++)
      h ^= s.charCodeAt(i), h = Math.imul(h, 16777619);
    return h >>> 0;
  }
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function() {
      a = a + 1831565813 >>> 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      return t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t, ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function createSeededRng(key) {
    return mulberry32(fnv1a32(key));
  }
  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }
  function shuffleWithRng(arr, rng) {
    let out = [...arr];
    for (let i = out.length - 1; i > 0; i--) {
      let j = Math.floor(rng() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }
  var DAILY_AFFIXES = [
    { id: "iron_skin", name: "\u94C1\u76AE\u62A4\u7532", icon: "\u{1F6E1}\uFE0F", color: "#94a3b8", desc: "\u654C\u65B9\u627F\u53D7\u7684\u6240\u6709\u4F24\u5BB3 -15%" },
    { id: "frenzy_tide", name: "\u72C2\u6F6E\u589E\u538B", icon: "\u{1F30A}", color: "#38bdf8", desc: "\u654C\u65B9\u653B\u51FB\u529B\u63D0\u5347 +15%" },
    { id: "anti_heal", name: "\u67AF\u7AED\u7634\u6C14", icon: "\u{1F342}", color: "#f97316", desc: "\u6211\u65B9\u4E00\u5207\u6CBB\u7597\u4E0E\u7EED\u822A\u56DE\u590D \xD70.5" },
    { id: "glass_cannon", name: "\u73BB\u7483\u5927\u70AE", icon: "\u{1F4A5}", color: "#fb7185", desc: "\u654C\u6211\u53CC\u65B9\u9020\u6210\u7684\u4F24\u5BB3\u5747 \xD71.25" },
    { id: "thorns_field", name: "\u8346\u68D8\u529B\u573A", icon: "\u{1F335}", color: "#4ade80", desc: "\u654C\u65B9\u53D7\u51FB\u65F6\u53CD\u5F39 8% \u4F24\u5BB3\u7ED9\u5168\u4F53\u961F\u5458" },
    { id: "swift_storm", name: "\u75BE\u98CE\u7A81\u88AD", icon: "\u{1F32A}\uFE0F", color: "#a78bfa", desc: "\u7B2C 1 \u56DE\u5408\u5F00\u573A\u5168\u961F\u627F\u53D7\u989D\u5916\u51B2\u51FB\u4F24\u5BB3" }
  ], DAILY_AFFIX_BY_ID = Object.fromEntries(DAILY_AFFIXES.map((a) => [a.id, a])), ACHIEVEMENT_DEFS = [
    { id: "first_blood", name: "\u707E\u5384\u521D\u7834", icon: "\u2694\uFE0F", color: "#38bdf8", title: "\u707E\u5384\u521D\u7834", desc: "\u9996\u6B21\u51FB\u8D25\u4EFB\u610F 1 \u4F4D\u5927\u706D\u7EDD Boss" },
    { id: "boss_hunter_4", name: "\u706D\u7EDD\u730E\u624B", icon: "\u{1F525}", color: "#fb7185", title: "\u706D\u7EDD\u730E\u624B", desc: "\u7D2F\u8BA1\u9996\u901A 4 \u4F4D\u5927\u706D\u7EDD Boss" },
    { id: "extinction_lord", name: "\u7EAA\u5143\u4E3B\u5BB0", icon: "\u{1F451}", color: "#fbbf24", title: "\u7EAA\u5143\u4E3B\u5BB0", desc: "\u9996\u901A\u5168\u90E8 8 \u4F4D\u5927\u706D\u7EDD Boss" },
    { id: "speed_blitz", name: "\u96F7\u9706\u901F\u6740", icon: "\u26A1", color: "#facc15", title: "\u96F7\u9706\u901F\u6740", desc: "3 \u56DE\u5408\u5185\u51FB\u8D25\u4EFB\u610F\u5927\u706D\u7EDD Boss \u6216\u6BCF\u65E5 Boss" },
    { id: "flawless_win", name: "\u5B8C\u7F8E\u65E0\u4F24", icon: "\u{1F6E1}\uFE0F", color: "#34d399", title: "\u5B8C\u7F8E\u65E0\u4F24", desc: "\u5168\u5458\u5B58\u6D3B\u4E14\u603B\u8840\u91CF \u226595% \u8D62\u5F97\u4EFB\u610F\u8BD5\u70BC" },
    { id: "clutch_survivor", name: "\u7EDD\u5883\u4F59\u751F", icon: "\u2764\uFE0F", color: "#f43f5e", title: "\u7EDD\u5883\u4F59\u751F", desc: "\u4EC5\u5269 1 \u4EBA\u5B58\u6D3B\u6216\u603B\u8840\u91CF \u226420% \u9669\u80DC\u8BD5\u70BC" },
    { id: "tower_climber_5", name: "\u98DF\u7269\u94FE\u5148\u950B", icon: "\u{1F5FC}", color: "#60a5fa", title: "\u5854\u5C42\u5148\u950B", desc: "\u8089\u9E3D\u722C\u5854\u901A\u5173\u8FBE\u5230\u7B2C 5 \u5C42" },
    { id: "tower_apex_10", name: "\u98DF\u7269\u94FE\u9876\u70B9", icon: "\u{1F3C6}", color: "#f59e0b", title: "\u5854\u9876\u9738\u4E3B", desc: "\u6210\u529F\u767B\u9876\u8089\u9E3D\u722C\u5854\u7B2C 10 \u5C42" },
    { id: "pure_blood", name: "\u7EAF\u8840\u5171\u9E23", icon: "\u{1F48E}", color: "#c084fc", title: "\u7EAF\u8840\u4F7F\u5F92", desc: "5 \u5F20\u540C\u4E00\u8C31\u7CFB\u5C0F\u961F\u8D62\u5F97\u4EFB\u610F\u8BD5\u70BC" },
    { id: "rainbow_squad", name: "\u591A\u5143\u751F\u6001", icon: "\u{1F308}", color: "#22d3ee", title: "\u751F\u6001\u7EDF\u5408", desc: "5 \u5F20\u5305\u542B \u22655 \u79CD\u4E0D\u540C\u4E3B\u8C31\u7CFB\u7684\u5C0F\u961F\u8D62\u5F97\u8BD5\u70BC" },
    { id: "daily_challenger", name: "\u6BCF\u65E5\u5148\u9A71", icon: "\u{1F4C5}", color: "#818cf8", title: "\u6BCF\u65E5\u5148\u9A71", desc: "\u5B8C\u6210 1 \u6B21\u6BCF\u65E5\u6311\u6218\uFF08Boss \u6216\u901F\u901A\u5854\uFF09" },
    { id: "daily_streak_3", name: "\u6052\u4E45\u5B88\u671B", icon: "\u{1F31F}", color: "#fde047", title: "\u6052\u4E45\u5B88\u671B", desc: "\u5728 3 \u4E2A\u4E0D\u540C\u65E5\u671F\u5B8C\u6210\u6BCF\u65E5\u6311\u6218" }
  ], ACHIEVEMENT_BY_ID = Object.fromEntries(ACHIEVEMENT_DEFS.map((a) => [a.id, a])), BADGE_MILESTONE_REWARDS = [
    { count: 4, packId: "soup", qty: 1, label: "\u539F\u59CB\u6C64\u5361\u5305\u5238 \xD71" },
    { count: 8, packId: "eukaryote", qty: 1, label: "\u771F\u6838\u5361\u5305\u5238 \xD71" },
    { count: 12, packId: "cambrian", qty: 1, label: "\u5BD2\u6B66\u7EAA\u5361\u5305\u5238 \xD71" }
  ];
  function buildDailyVirtualEngine(poolCards, data) {
    let normCardById = {};
    for (let c of poolCards)
      normCardById[c.id] = {
        ...c,
        stage: 4,
        rarity: "SSR"
      };
    return {
      data,
      cardById: normCardById,
      getBestOwnedVariant: () => "normal",
      getTotalCopies: (id) => normCardById[id] ? 1 : 0
    };
  }
  function generateDailyChallenge(dateKey, data) {
    let safeDate = /^\d{4}-\d{2}-\d{2}$/.test(String(dateKey || "")) ? dateKey : getChinaDateKey(), bossRng = createSeededRng(`EVO2|v1|${safeDate}|boss`), baseBoss = EXTINCTION_BOSSES[Math.floor(bossRng() * EXTINCTION_BOSSES.length)], dailyBoss = {
      ...baseBoss,
      id: `daily_${baseBoss.id}`,
      name: `\u6BCF\u65E5\u707E\u5384 \xB7 ${baseBoss.name}`,
      shortName: baseBoss.name,
      stage: 4,
      maxHp: 11200,
      atk: 1080
    }, affixRng = createSeededRng(`EVO2|v1|${safeDate}|affixes`), shuffledAff = shuffleWithRng(DAILY_AFFIXES, affixRng), affixes = [];
    for (let af of shuffledAff) {
      if (affixes.length >= 2) break;
      af.id === "glass_cannon" && affixes.some((x) => x.id === "iron_skin") || af.id === "iron_skin" && affixes.some((x) => x.id === "glass_cannon") || affixes.push(af);
    }
    let towerFloors = [1, 2, 3].map((f) => {
      let refSt = 3.8 + (f - 1) * 0.55, foe = generateTowerFloorEnemy(f, refSt, data), towerRng = createSeededRng(`EVO2|v1|${safeDate}|tower_def_${f}`), counterIdx = Math.floor(towerRng() * data.affinities.length);
      return {
        ...foe,
        id: `daily_tower_f${f}`,
        name: `\u6BCF\u65E5\u901F\u901A ${f}/3 \xB7 ${foe.shortName}`,
        isBoss: f === 3,
        icon: f === 3 ? "\u{1F451}" : f === 2 ? "\u{1F982}" : "\u{1F996}",
        maxHp: Math.round(foe.maxHp * (f === 3 ? 1.18 : 1)),
        atk: Math.round(foe.atk * (f === 3 ? 1.12 : 0.96)),
        counterAffs: [data.affinities[counterIdx].id]
      };
    }), poolRng = createSeededRng(`EVO2|v1|${safeDate}|pool`), picked = [], usedIds = /* @__PURE__ */ new Set();
    for (let aff of data.affinities) {
      let primary = data.cards.filter((c) => c.aff?.[0] === aff.id && !usedIds.has(c.id)), fallback = data.cards.filter((c) => c.aff?.includes(aff.id) && !usedIds.has(c.id)), candidates = shuffleWithRng(primary.length >= 2 ? primary : fallback, poolRng);
      for (let i = 0; i < Math.min(2, candidates.length); i++) {
        let c = candidates[i];
        usedIds.add(c.id), picked.push({
          ...c,
          stage: 4,
          rarity: "SSR",
          dailyNorm: !0
        });
      }
    }
    return {
      dateKey: safeDate,
      boss: dailyBoss,
      affixes,
      towerFloors,
      pool: picked
    };
  }
  function calcEncounterScore(battle) {
    if (!battle?.won) return 0;
    let speedBonus = 60 * clamp(12 - battle.rounds, 0, 9), survBonus = Math.round(200 * (battle.survivors.length / Math.max(1, battle.teamSize || 1))), counterBonus = battle.counterMatched ? 180 : 0, hpBonus = Math.round(120 * ((battle.finalTeamHpPct || 0) / 100));
    return 1e3 + speedBonus + survBonus + counterBonus + hpBonus;
  }
  function getScoreGrade(totalScore) {
    return totalScore >= 3600 ? { grade: "S", color: "#fbbf24" } : totalScore >= 2900 ? { grade: "A", color: "#34d399" } : totalScore >= 1800 ? { grade: "B", color: "#38bdf8" } : { grade: "C", color: "#94a3b8" };
  }
  function runDailyBossBattle(dateKey, squadIds, data) {
    let ch = generateDailyChallenge(dateKey, data), poolIdSet = new Set(ch.pool.map((c) => c.id)), cleanSquad = [...new Set((squadIds || []).filter((id) => poolIdSet.has(id)))].slice(0, 5);
    if (!cleanSquad.length) throw new Error("\u8BF7\u5148\u4ECE\u4ECA\u65E5 12 \u5F20\u516C\u5E73\u8BD5\u70BC\u5361\u6C60\u4E2D\u7F16\u5165\u81F3\u5C11 1 \u5F20\u5361\u724C");
    let vEng = buildDailyVirtualEngine(ch.pool, data), rng = createSeededRng(`EVO2|v1|${ch.dateKey}|boss_battle|${cleanSquad.join(",")}`), battle = simulateBattle(cleanSquad, ch.boss, {
      engine: vEng,
      affixes: ch.affixes.map((a) => a.id),
      rng
    }), score = calcEncounterScore(battle);
    return { dateKey: ch.dateKey, challenge: ch, squad: cleanSquad, battle, score };
  }
  function runDailyTowerGauntlet(dateKey, squadIds, data) {
    let ch = generateDailyChallenge(dateKey, data), poolIdSet = new Set(ch.pool.map((c) => c.id)), cleanSquad = [...new Set((squadIds || []).filter((id) => poolIdSet.has(id)))].slice(0, 5);
    if (!cleanSquad.length) throw new Error("\u8BF7\u5148\u4ECE\u4ECA\u65E5 12 \u5F20\u516C\u5E73\u8BD5\u70BC\u5361\u6C60\u4E2D\u7F16\u5165\u81F3\u5C11 1 \u5F20\u5361\u724C");
    let vEng = buildDailyVirtualEngine(ch.pool, data), hpRatios = Object.fromEntries(cleanSquad.map((id) => [id, 1])), floorResults = [], rawSum = 0, clearedFloors = 0;
    for (let foe of ch.towerFloors) {
      let rng = createSeededRng(`EVO2|v1|${ch.dateKey}|tower_f${foe.floor}|${cleanSquad.join(",")}`), battle = simulateBattle(cleanSquad, foe, {
        engine: vEng,
        affixes: [ch.affixes[0]?.id].filter(Boolean),
        initialHpRatioMap: hpRatios,
        rng
      }), floorScore = calcEncounterScore(battle);
      if (rawSum += floorScore, floorResults.push({ enemy: foe, battle, floorScore }), !battle.won) break;
      clearedFloors++;
      let nextRatios = {};
      for (let id of cleanSquad)
        nextRatios[id] = battle.remainingHpRatioMap[id] !== void 0 ? Math.max(0.25, battle.remainingHpRatioMap[id]) : 0.15;
      hpRatios = nextRatios;
    }
    let score = Math.round(rawSum / ch.towerFloors.length);
    return {
      dateKey: ch.dateKey,
      challenge: ch,
      squad: cleanSquad,
      clearedFloors,
      wonAll: clearedFloors === ch.towerFloors.length,
      rawSum,
      score,
      floorResults
    };
  }
  var NPC_PROFILES = [
    { name: "\u8FBE\u5C14\u6587\u53F7\xB7\u57FA\u51C6\u961F", avatar: "\u{1F52C}", badgeIcon: "\u{1F451}", strategy: "counter_best" },
    { name: "\u5BD2\u6B66\u7EAA\u89C2\u6D4B\u5458", avatar: "\u{1F990}", badgeIcon: "\u26A1", strategy: "spark_ember" },
    { name: "\u6DF1\u6D77\u73CA\u745A\u5B88\u671B\u8005", avatar: "\u{1F41A}", badgeIcon: "\u{1F6E1}\uFE0F", strategy: "tide_stone" },
    { name: "\u539F\u59CB\u6C64\u70BC\u91D1\u5E08", avatar: "\u{1F9EA}", badgeIcon: "\u{1F48E}", strategy: "verdant_astral" },
    { name: "\u661F\u5C18\u6F2B\u6E38\u6837\u672C", avatar: "\u2728", badgeIcon: "\u{1F31F}", strategy: "balanced_mix" },
    { name: "\u65B0\u624B\u6F14\u5316\u5BF9\u7167\u7EC4", avatar: "\u{1F9EC}", badgeIcon: "\u{1F4C5}", strategy: "starter_3" }
  ];
  function generateDailyNpcEntries(dateKey, data) {
    let ch = generateDailyChallenge(dateKey, data), pool = ch.pool;
    return NPC_PROFILES.map((npc, idx) => {
      let rng = createSeededRng(`EVO2|v1|${ch.dateKey}|npc|${idx}`), squad = [];
      if (npc.strategy === "counter_best") {
        let counters = pool.filter((c) => c.aff.some((a) => ch.boss.counterAffs.includes(a))), rest = shuffleWithRng(pool.filter((c) => !counters.includes(c)), rng);
        squad = [...counters, ...rest].slice(0, 5).map((c) => c.id);
      } else npc.strategy === "spark_ember" ? squad = [...pool.filter((c) => c.aff.includes("spark") || c.aff.includes("ember")), ...pool].slice(0, 5).map((c) => c.id) : npc.strategy === "tide_stone" ? squad = [...pool.filter((c) => c.aff.includes("tide") || c.aff.includes("stone")), ...pool].slice(0, 5).map((c) => c.id) : npc.strategy === "verdant_astral" ? squad = [...pool.filter((c) => c.aff.includes("verdant") || c.aff.includes("astral")), ...pool].slice(0, 5).map((c) => c.id) : npc.strategy === "starter_3" ? squad = shuffleWithRng(pool, rng).slice(0, 3).map((c) => c.id) : squad = shuffleWithRng(pool, rng).slice(0, 5).map((c) => c.id);
      let uniqueSquad = [...new Set(squad)].slice(0, 5), bRes = runDailyBossBattle(ch.dateKey, uniqueSquad, data), tRes = runDailyTowerGauntlet(ch.dateKey, uniqueSquad, data), bossScore = bRes.score, towerScore = tRes.score, totalScore = bossScore + towerScore;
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
        source: "npc",
        tag: "\u6A21\u62DF\u57FA\u51C6",
        isNpc: !0
      };
    });
  }
  function encodeBase64Utf8(str) {
    if (typeof Buffer < "u")
      return Buffer.from(str, "utf8").toString("base64");
    let bytes = new TextEncoder().encode(str), bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function decodeBase64Utf8(b64) {
    if (typeof Buffer < "u")
      return Buffer.from(b64, "base64").toString("utf8");
    let bin = atob(b64), bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function exportScoreReceipt({ dateKey, playerName, avatar = "\u{1F464}", badgeIcon = "", bossSquad = [], towerSquad = [], bossScore = 0, towerScore = 0 }) {
    let payload = {
      v: 1,
      d: dateKey,
      n: String(playerName || "\u6F14\u5316\u73A9\u5BB6").slice(0, 20),
      a: String(avatar || "\u{1F464}").slice(0, 4),
      bi: String(badgeIcon || "").slice(0, 4),
      bs: [...bossSquad || []].slice(0, 5),
      ts: [...towerSquad || []].slice(0, 5),
      bp: Math.round(Number(bossScore) || 0),
      tp: Math.round(Number(towerScore) || 0)
    }, json = JSON.stringify(payload);
    return `EVO2-SCORE-${fnv1a32(`EVO2-SCORE-SALT|${json}`).toString(16).padStart(8, "0")}-${encodeBase64Utf8(json)}`;
  }
  function verifyAndImportReceipt(code, data) {
    let raw = String(code || "").trim();
    if (!raw.startsWith("EVO2-SCORE-")) throw new Error("\u6218\u7EE9\u7801\u683C\u5F0F\u9519\u8BEF\uFF0C\u9700\u4EE5 EVO2-SCORE- \u5F00\u5934");
    let parts = raw.split("-");
    if (parts.length < 4) throw new Error("\u6218\u7EE9\u7801\u7ED3\u6784\u4E0D\u5B8C\u6574");
    let chk = parts[2], b64 = parts.slice(3).join("-");
    if (!/^[A-Za-z0-9+/]+={0,2}$/.test(b64) || b64.length % 4 !== 0)
      throw new Error("\u6218\u7EE9\u7801\u683C\u5F0F\u975E\u6CD5\uFF08\u53EF\u80FD\u5305\u542B\u591A\u4F59\u5B57\u7B26\uFF09");
    let json;
    try {
      json = decodeBase64Utf8(b64);
    } catch {
      throw new Error("\u6218\u7EE9\u7801\u89E3\u7801\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u7C98\u8D34\u5B8C\u6574");
    }
    let expectedChk = fnv1a32(`EVO2-SCORE-SALT|${json}`).toString(16).padStart(8, "0");
    if (chk !== expectedChk) throw new Error("\u6218\u7EE9\u7801\u6821\u9A8C\u5931\u8D25\uFF08\u5185\u5BB9\u53EF\u80FD\u5DF2\u88AB\u7BE1\u6539\uFF09");
    let p;
    try {
      p = JSON.parse(json);
    } catch {
      throw new Error("\u6218\u7EE9\u7801 JSON \u89E3\u6790\u5931\u8D25");
    }
    if (!p || p.v !== 1 || !/^\d{4}-\d{2}-\d{2}$/.test(p.d))
      throw new Error("\u6218\u7EE9\u7801\u7248\u672C\u6216\u65E5\u671F\u5B57\u6BB5\u975E\u6CD5");
    let bossSquad = Array.isArray(p.bs) ? p.bs : [], towerSquad = Array.isArray(p.ts) ? p.ts : [], actualBossScore = bossSquad.length ? runDailyBossBattle(p.d, bossSquad, data).score : 0, actualTowerScore = towerSquad.length ? runDailyTowerGauntlet(p.d, towerSquad, data).score : 0;
    if (actualBossScore !== p.bp || actualTowerScore !== p.tp)
      throw new Error(`\u6218\u7EE9\u91CD\u653E\u9A8C\u5206\u4E0D\u4E00\u81F4\uFF08\u58F0\u660E ${p.bp}/${p.tp}\uFF0C\u5B9E\u7B97 ${actualBossScore}/${actualTowerScore}\uFF09`);
    return {
      id: `friend_${fnv1a32(`${p.d}|${p.n}|${actualBossScore}|${actualTowerScore}`).toString(16)}`,
      dateKey: p.d,
      playerName: String(p.n || "\u597D\u53CB\u73A9\u5BB6").slice(0, 20),
      avatar: String(p.a || "\u{1F464}").slice(0, 4),
      badgeIcon: String(p.bi || "").slice(0, 4),
      bossSquad,
      towerSquad,
      bossScore: actualBossScore,
      towerScore: actualTowerScore,
      totalScore: actualBossScore + actualTowerScore,
      source: "friend",
      tag: "\u597D\u53CB\u6218\u7EE9",
      isNpc: !1
    };
  }
  var LocalLeaderboardAdapter = class {
    constructor(storageKey = LEADERBOARD_STORAGE_KEY) {
      this.storageKey = storageKey;
    }
    _readAll() {
      try {
        if (typeof localStorage > "u") return {};
        let raw = localStorage.getItem(this.storageKey), obj = raw ? JSON.parse(raw) : {};
        return obj && typeof obj == "object" ? obj : {};
      } catch {
        return {};
      }
    }
    _writeAll(obj) {
      try {
        if (typeof localStorage > "u") return;
        let keys = Object.keys(obj).sort().reverse(), trimmed = {};
        for (let k of keys.slice(0, 7)) trimmed[k] = obj[k];
        localStorage.setItem(this.storageKey, JSON.stringify(trimmed));
      } catch {
      }
    }
    submit(entry) {
      if (!entry?.dateKey || !entry?.id) return;
      let all = this._readAll(), list = Array.isArray(all[entry.dateKey]) ? all[entry.dateKey] : [], idx = list.findIndex((x) => x.id === entry.id);
      idx >= 0 ? entry.totalScore >= list[idx].totalScore && (list[idx] = { ...list[idx], ...entry, updatedAt: Date.now() }) : list.push({ ...entry, updatedAt: Date.now() }), all[entry.dateKey] = list, this._writeAll(all);
    }
    list(dateKey, data, currentPlayerId = null) {
      let all = this._readAll(), saved = Array.isArray(all[dateKey]) ? all[dateKey] : [], npcs = generateDailyNpcEntries(dateKey, data), merged = [
        ...saved.map((e) => ({
          ...e,
          isSelf: currentPlayerId && e.id === currentPlayerId,
          tag: currentPlayerId && e.id === currentPlayerId ? "\u6211\u7684\u8BB0\u5F55" : e.source === "friend" ? "\u597D\u53CB\u6218\u7EE9" : "\u672C\u673A\u8D26\u53F7"
        })),
        ...npcs.map((e) => ({ ...e, isSelf: !1 }))
      ];
      return merged.sort((a, b) => b.totalScore - a.totalScore || b.bossScore - a.bossScore), merged.map((e, idx) => ({ ...e, rank: idx + 1 }));
    }
    importReceipt(code, data) {
      let entry = verifyAndImportReceipt(code, data);
      return this.submit(entry), entry;
    }
  }, localLeaderboard = new LocalLeaderboardAdapter();

  // referral.js
  var MAX_VERIFIED_REFERRALS = 10, REFERRAL_MILESTONES = [
    { count: 1, packId: "eukaryote", qty: 1, mutagens: {}, label: "\u771F\u6838\u5361\u5305\u5238 \xD71" },
    { count: 3, packId: "multicell", qty: 1, mutagens: { shiny: 2 }, label: "\u591A\u7EC6\u80DE\u5361\u5305\u5238 \xD71 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD72" },
    { count: 5, packId: "cambrian", qty: 1, mutagens: { shiny: 2 }, label: "\u5BD2\u6B66\u7EAA\u5361\u5305\u5238 \xD71 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD72" },
    { count: 10, packId: "cambrian", qty: 2, mutagens: { shiny: 3 }, label: "\u5BD2\u6B66\u7EAA\u5361\u5305\u5238 \xD72 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD73" }
  ], CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", INVITE_CODE_RE = /^EVO-[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{6}$/;
  function generateInviteCode(seedStr = "") {
    let h = fnv1a32(`EVO-REF|${seedStr}|${Date.now()}|${Math.random()}`), body = "";
    for (let i = 0; i < 6; i++)
      body += CODE_ALPHABET[h % CODE_ALPHABET.length], h = fnv1a32(`${h}|${i}|${seedStr}`);
    return `EVO-${body}`;
  }
  function normalizeInviteCode(raw) {
    let clean = String(raw || "").trim().toUpperCase().replace(/\s+/g, "");
    return INVITE_CODE_RE.test(clean) ? clean : "";
  }
  function buildShareLink(baseUrl, inviteCode, textMode = !1) {
    let code = normalizeInviteCode(inviteCode);
    if (!code) throw new Error("\u65E0\u6548\u7684\u9080\u8BF7\u7801");
    let url = new URL(baseUrl);
    return url.search = "", url.hash = "", textMode && url.searchParams.set("mode", "text"), url.searchParams.set("ref", code), url.toString();
  }
  function buildShareCopyText(shareLink, inviteCode, discoveredCount = 0) {
    return [
      "\u{1F9EA}\u300A\u8FDB\u5316\u5361\u5305 Evolve Cards\u300B\u2014 \u4ECE\u539F\u59CB\u6C64\u5316\u5B66\u5206\u5B50\u4E00\u8DEF\u5408\u6210\u5230\u5B87\u5B99\u5947\u70B9\uFF01",
      `${discoveredCount > 0 ? `\u6211\u5DF2\u6536\u96C6 ${discoveredCount}/122 \u79CD\u6F14\u5316\u7269\u79CD` : "\u6211\u521A\u5F00\u59CB\u73A9\u8FD9\u6B3E\u8D85\u4E0A\u5934\u7684\u5361\u724C\u6F14\u5316\u6E38\u620F"}\uFF0C\u6765\u4E00\u8D77\u6495\u5361\u5305\u3001\u6253\u5927\u706D\u7EDD Boss \u722C\u5854\uFF01`,
      "\u{1F381} \u7528\u6211\u7684\u4E13\u5C5E\u94FE\u63A5\u6253\u5F00\u5373\u9886\uFF1A\u539F\u59CB\u6C64\u5361\u5305\u5238 \xD72 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD71 + 150 RNA",
      `\u9080\u8BF7\u7801\uFF1A${inviteCode}`,
      `\u76F4\u8FBE\u94FE\u63A5\uFF1A${shareLink}`
    ].join(`
`);
  }
  function encodeBase64Utf82(str) {
    if (typeof Buffer < "u")
      return Buffer.from(str, "utf8").toString("base64");
    let bytes = new TextEncoder().encode(str), bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function decodeBase64Utf82(b64) {
    if (typeof Buffer < "u")
      return Buffer.from(b64, "base64").toString("utf8");
    let bin = atob(b64), bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function exportReferralAck({ inviterCode, friendCode, friendName = "\u6F14\u5316\u65B0\u670B\u53CB", dateKey }) {
    let inv = normalizeInviteCode(inviterCode), fri = normalizeInviteCode(friendCode);
    if (!inv || !fri) throw new Error("\u9080\u8BF7\u7801\u6216\u597D\u53CB\u7801\u683C\u5F0F\u975E\u6CD5");
    if (inv === fri) throw new Error("\u65E0\u6CD5\u4E3A\u81EA\u5DF1\u7684\u9080\u8BF7\u7801\u751F\u6210\u56DE\u6267");
    let payload = {
      v: 1,
      i: inv,
      f: fri,
      n: String(friendName || "\u6F14\u5316\u65B0\u670B\u53CB").slice(0, 20),
      d: String(dateKey || "")
    }, json = JSON.stringify(payload);
    return `EVO2-ACK-${fnv1a32(`EVO2-ACK-SALT|${json}`).toString(16).padStart(8, "0")}-${encodeBase64Utf82(json)}`;
  }
  function verifyReferralAck(rawCode, expectedInviterCode) {
    let expected = normalizeInviteCode(expectedInviterCode);
    if (!expected) throw new Error("\u672C\u5730\u9080\u8BF7\u7801\u65E0\u6548");
    let raw = String(rawCode || "").trim();
    if (!raw.startsWith("EVO2-ACK-")) throw new Error("\u56DE\u6267\u7801\u683C\u5F0F\u9519\u8BEF\uFF0C\u9700\u4EE5 EVO2-ACK- \u5F00\u5934");
    let parts = raw.split("-");
    if (parts.length < 4) throw new Error("\u56DE\u6267\u7801\u7ED3\u6784\u4E0D\u5B8C\u6574");
    let chk = parts[2], b64 = parts.slice(3).join("-");
    if (!/^[A-Za-z0-9+/]+={0,2}$/.test(b64) || b64.length % 4 !== 0)
      throw new Error("\u56DE\u6267\u7801\u683C\u5F0F\u975E\u6CD5\uFF08\u53EF\u80FD\u5305\u542B\u591A\u4F59\u5B57\u7B26\uFF09");
    let json;
    try {
      json = decodeBase64Utf82(b64);
    } catch {
      throw new Error("\u56DE\u6267\u7801\u89E3\u7801\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u7C98\u8D34\u5B8C\u6574");
    }
    let expectedChk = fnv1a32(`EVO2-ACK-SALT|${json}`).toString(16).padStart(8, "0");
    if (chk !== expectedChk) throw new Error("\u56DE\u6267\u7801\u6821\u9A8C\u5931\u8D25\uFF08\u5185\u5BB9\u53EF\u80FD\u5DF2\u88AB\u7BE1\u6539\uFF09");
    let p;
    try {
      p = JSON.parse(json);
    } catch {
      throw new Error("\u56DE\u6267\u7801\u5185\u5BB9\u89E3\u6790\u5931\u8D25");
    }
    if (!p || p.v !== 1 || !/^\d{4}-\d{2}-\d{2}$/.test(String(p.d || "")))
      throw new Error("\u56DE\u6267\u7801\u7248\u672C\u6216\u65E5\u671F\u5B57\u6BB5\u975E\u6CD5");
    let inv = normalizeInviteCode(p.i), fri = normalizeInviteCode(p.f);
    if (!inv || !fri) throw new Error("\u56DE\u6267\u7801\u5185\u9080\u8BF7\u7801\u683C\u5F0F\u975E\u6CD5");
    if (inv !== expected) throw new Error(`\u8BE5\u56DE\u6267\u7801\u5C5E\u4E8E\u9080\u8BF7\u7801 ${inv}\uFF0C\u4E0E\u4F60\u7684 ${expected} \u4E0D\u5339\u914D`);
    if (fri === expected) throw new Error("\u4E0D\u80FD\u6838\u9500\u81EA\u5DF1\u751F\u6210\u7684\u9080\u8BF7\u56DE\u6267");
    return {
      inviterCode: inv,
      friendCode: fri,
      friendName: String(p.n || "\u6F14\u5316\u65B0\u670B\u53CB").slice(0, 20),
      dateKey: String(p.d)
    };
  }

  // tutorial.js
  function createEmptyTutorialState() {
    return {
      welcomeSeen: !1,
      minimized: !1,
      dismissed: !1,
      roadmapVisited: !1,
      ecoVisited: !1,
      claimedSteps: [],
      collapsedTips: {}
    };
  }
  function escapeTutHtml(s) {
    return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function pick(obj, lang) {
    return obj ? typeof obj == "string" ? obj : lang === "en" ? obj.en ?? obj.zh ?? "" : obj.zh ?? obj.en ?? "" : "";
  }
  function safeDiscoveredCount(engine2) {
    try {
      return engine2?.getCollectionSummary?.().discovered || 0;
    } catch {
      return 0;
    }
  }
  var TUTORIAL_STEPS = [
    {
      id: "open_first_pack",
      stepNum: 1,
      targetTab: "packs",
      actionType: "free_soup",
      spotlight: '[data-buy-pack="soup"]',
      title: {
        zh: "\u6495\u5F00\u9996\u5305\u514D\u8D39\u300C\u539F\u59CB\u6C64\u5361\u5305\u300D",
        en: "Tear Your Free First Primordial Soup Pack"
      },
      actionHint: {
        zh: "\u70B9\u51FB\u7EFF\u8272\u300C\u514D\u8D39\u6495\u5F00\u300D\u6309\u94AE\uFF0C\u5728\u94DD\u7B94\u5C01\u53E3\u4E0A\u5DE6\u53F3\u5212\u5F00\uFF08\u6216\u70B9\u4E00\u4E0B/\u6309 Space\uFF09\uFF0C\u7FFB\u5F00\u5168\u90E8 5 \u5F20\u521D\u59CB\u5206\u5B50\u5361\u3002",
        en: "Tap the green Free Tear button on Primordial Soup Pack, swipe/click across the foil seal (or press Space), and flip all 5 starter molecules."
      },
      why: {
        zh: "\u6BCF 4 \u5C0F\u65F6\u53EF\u514D\u8D39\u9886 1 \u5305\u539F\u59CB\u6C64\u3002\u5F00\u5305\u662F\u542F\u52A8\u8D44\u6E90\u4EA7\u51FA\u3001\u6536\u96C6\u8FDB\u5316\u6750\u6599\u7684\u7B2C\u4E00\u6B65\u3002",
        en: "You get 1 free Soup Pack every 4 hours. Pulling molecules kickstarts your passive resource income and crafting materials."
      },
      ctaLabel: {
        zh: "\u7ACB\u5373\u514D\u8D39\u6495\u5305",
        en: "Open Free Pack"
      },
      reward: { rna: 60 },
      check: (eng) => (eng.state.stats?.packsOpened || 0) >= 1,
      progress: (eng, lang) => {
        let v = Math.min(1, eng.state.stats?.packsOpened || 0);
        return lang === "en" ? `${v} / 1 pack` : `${v} / 1 \u5305`;
      }
    },
    {
      id: "deploy_board",
      stepNum: 2,
      targetTab: "eco",
      actionType: "tab",
      spotlight: "#btnAutoBoard",
      title: {
        zh: "\u5C06\u5361\u724C\u90E8\u7F72\u5230\u300C\u751F\u6001\u76D8\u300D",
        en: "Deploy Cards onto the Ecosystem Board"
      },
      actionHint: {
        zh: "\u70B9\u51FB\u524D\u5F80\u300C\u751F\u6001\u6D3E\u9063\u300D\u9875\u7B7E\uFF0C\u67E5\u770B\u5DF2\u81EA\u52A8\u4E0A\u9635\u7684\u4E3B\u529B\u5361\u4E0E 2/4/6 \u8C31\u7CFB\u7F81\u7ECA\uFF0C\u4E5F\u53EF\u70B9\u300C\u2728 \u4E00\u952E\u6700\u4F18\u4E0A\u9635\u300D\u4F18\u5316\u6392\u5E03\u3002",
        en: "Open the Ecosystem tab to inspect your auto-deployed cards and 2/4/6 Affinity synergies, then tap \u2728 Auto-Build Board to optimize."
      },
      why: {
        zh: "\u7559\u5728\u4ED3\u5E93\u91CC\u7684\u5361\u53EA\u6709 15%\u201335% \u4EA7\u51FA\uFF01\u653E\u4E0A\u751F\u6001\u76D8\u53EF\u62FF 100% \u4EA7\u51FA + \u76F8\u90BB\u7AD9\u4F4D\u589E\u76CA + \u8C31\u7CFB\u7F81\u7ECA\uFF08\u65B0\u624B\u9996\u5305\u4F1A\u81EA\u52A8\u586B\u8865\u7A7A\u4F4D\uFF09\u3002",
        en: "Benched cards only produce 15\u201335% output! Deployed cards get 100% rate, neighbor buffs & synergies (starter pulls auto-fill empty slots)."
      },
      ctaLabel: {
        zh: "\u53BB\u751F\u6001\u76D8\u67E5\u770B",
        en: "Go to Ecosystem"
      },
      reward: { rna: 90 },
      check: (eng) => {
        let need = Math.min(3, Math.max(1, safeDiscoveredCount(eng)));
        return (eng.state.stats?.packsOpened || 0) >= 1 && !!eng.state.tutorial?.ecoVisited && (eng.state.board || []).length >= need;
      },
      progress: (eng, lang) => {
        let need = Math.min(3, Math.max(1, safeDiscoveredCount(eng))), v = Math.min(need, (eng.state.board || []).length), vis = !!eng.state.tutorial?.ecoVisited;
        return lang === "en" ? `${v}/${need} board \xB7 ${vis ? "visited" : "visit tab"}` : `${v}/${need} \u5F20 \xB7 ${vis ? "\u5DF2\u67E5\u770B" : "\u5F85\u524D\u5F80"}`;
      }
    },
    {
      id: "catalyze_rna",
      stepNum: 3,
      targetTab: "packs",
      actionType: "tab",
      spotlight: "#btnCatalyze",
      title: {
        zh: "\u624B\u52A8\u50AC\u5316 3 \u6B21\u539F\u59CB\u6C64",
        en: "Catalyze Primordial Soup 3 Times"
      },
      actionHint: {
        zh: "\u56DE\u5230\u300C\u5F00\u5361\u5305\u300D\u9875\u7B7E\uFF0C\u70B9\u51FB\u91D1\u8272\u300C\u26A1 \u50AC\u5316\u539F\u59CB\u6C64\u300D\u6309\u94AE 3 \u6B21\uFF0C\u83B7\u53D6\u5373\u65F6 RNA \u7206\u53D1\u3002",
        en: "Return to the Packs tab and tap the golden \u26A1 Catalyze button 3 times for instant RNA bursts."
      },
      why: {
        zh: "\u6BCF\u6B21\u50AC\u5316\u6536\u76CA\u90FD\u4F1A\u968F\u4F60\u7684 RNA/s \u81EA\u52A8\u653E\u5927\uFF08\u5E26 250ms \u51B7\u5374\uFF09\uFF0C\u662F\u524D\u671F\u8865\u8DB3\u5F00\u5305\u5DEE\u989D\u7684\u5FEB\u6377\u624B\u6BB5\u3002",
        en: "Each tap scales with your RNA/s (250ms cooldown), making it the fastest way to top up RNA for your next pack."
      },
      ctaLabel: {
        zh: "\u53BB\u70B9\u50AC\u5316\u6309\u94AE",
        en: "Go to Catalyze"
      },
      reward: { rna: 80 },
      check: (eng) => (eng.state.stats?.manualClicks || 0) >= 3,
      progress: (eng, lang) => {
        let v = Math.min(3, eng.state.stats?.manualClicks || 0);
        return lang === "en" ? `${v} / 3 taps` : `${v} / 3 \u6B21`;
      }
    },
    {
      id: "open_second_pack",
      stepNum: 4,
      targetTab: "packs",
      actionType: "tab",
      spotlight: '[data-buy-pack="soup"]',
      title: {
        zh: "\u518D\u5F00\u7B2C 2 \u5305\u539F\u59CB\u6C64",
        en: "Open a 2nd Primordial Soup Pack"
      },
      actionHint: {
        zh: "\u9886\u53D6\u524D 3 \u6B65\u5956\u52B1\u540E\u4F60\u5DF2\u6512\u591F 120 RNA\uFF0C\u518D\u4E70 1 \u5305\u300C\u539F\u59CB\u6C64\u5361\u5305\u300D\u6269\u5145\u7269\u79CD\u5E93\u3002",
        en: "With your first 3 quest rewards you can afford 120 RNA \u2014 buy another Primordial Soup Pack to grow your roster."
      },
      why: {
        zh: "\u96C6\u9F50 6 \u79CD\u539F\u59CB\u6C64\u5206\u5B50\u5373\u53EF\u89E3\u9501\u300C\u539F\u6838\u5361\u5305\u300D\uFF1B\u591A\u4F59\u91CD\u590D\u5361\u8FD8\u80FD\u7528\u4E8E\u6D3E\u9063\u6253\u5DE5\u548C\u5408\u6210\u8FDB\u5316\u3002",
        en: "Discovering 6 unique Soup molecules unlocks Prokaryote Pack, and duplicate copies fuel Expeditions & Evolution."
      },
      ctaLabel: {
        zh: "\u53BB\u5F00\u7B2C 2 \u5305",
        en: "Go to Packs"
      },
      reward: { tickets: { soup: 1 } },
      check: (eng) => (eng.state.stats?.packsOpened || 0) >= 2,
      progress: (eng, lang) => {
        let v = Math.min(2, eng.state.stats?.packsOpened || 0);
        return lang === "en" ? `${v} / 2 packs` : `${v} / 2 \u5305`;
      }
    },
    {
      id: "start_expedition",
      stepNum: 5,
      targetTab: "eco",
      actionType: "tab",
      spotlight: "[data-quick-exp], .exp-grid",
      title: {
        zh: "\u6D3E\u51FA\u9996\u6B21\u300C\u6F14\u5316\u6D3E\u9063\u59D4\u6258\u300D",
        en: "Dispatch Your First Idle Expedition"
      },
      actionHint: {
        zh: "\u524D\u5F80\u300C\u751F\u6001\u6D3E\u9063\u300D\u4E0B\u65B9\u59D4\u6258\u533A\uFF0C\u70B9\u51FB\u300C\u26A1 \u4E00\u952E\u51FA\u53D1\u300D\u3002\u82E5\u7A7A\u95F2\u5361\u4E0D\u8DB3\uFF0C\u53EF\u5148\u7528\u7B2C 4 \u6B65\u9001\u7684\u514D\u8D39\u5238\u518D\u5F00 1 \u5305\uFF01",
        en: "Scroll to Idle Expeditions on Ecosystem and click \u26A1 Quick Dispatch. Use your Step 4 free Soup Ticket first if you need spare cards!"
      },
      why: {
        zh: "\u6D3E\u9063\u53EA\u7528\u672A\u4E0A\u9635\u6216\u591A\u4F59\u526F\u672C\uFF08\u81EA\u52A8\u4FDD\u62A4\u751F\u6001\u76D8\u4E3B\u529B\uFF09\u3002\u6D3E\u300C\u8FDF\u7F13\u300D\u7279\u6027\u52A0\u901F +40%\uFF0C\u8FD8\u80FD\u5E26\u56DE\u7F3A\u53E3\u4EB2\u4EE3\u5361\u548C\u514D\u8D39\u5361\u5305\u5238\uFF01",
        en: "Expeditions only send spare/benched cards (Board cards stay safe). Sluggish cards speed them up +40% and return missing parents & free Tickets!"
      },
      ctaLabel: {
        zh: "\u53BB\u6D3E\u9063\u59D4\u6258",
        en: "Go to Expeditions"
      },
      reward: { rna: 160 },
      check: (eng) => (eng.state.stats?.expeditionsDone || 0) >= 1 || (eng.state.expeditions || []).some((e) => e.status === "running" || e.status === "completed"),
      progress: (eng, lang) => {
        let ok = (eng.state.stats?.expeditionsDone || 0) >= 1 || (eng.state.expeditions || []).some((e) => e.status === "running" || e.status === "completed");
        return lang === "en" ? `${ok ? 1 : 0} / 1 dispatched` : `${ok ? 1 : 0} / 1 \u6B21`;
      }
    },
    {
      id: "visit_roadmap",
      stepNum: 6,
      targetTab: "roadmap",
      actionType: "tab",
      spotlight: ".roadmap-stage-card, .roadmap-list",
      title: {
        zh: "\u6D4F\u89C8\u300C10 \u9636\u6F14\u5316\u8DEF\u7EBF\u300D",
        en: "Inspect the 10-Stage Evolution Roadmap"
      },
      actionHint: {
        zh: "\u70B9\u51FB\u9876\u680F\u300C\u6F14\u5316\u8DEF\u7EBF\u300D\u9875\u7B7E\uFF0C\u67E5\u770B\u7B2C 1 \u9636\u5230\u7B2C 10 \u9636\u5947\u70B9\u7684\u5B8C\u6574\u83B7\u53D6\u6765\u6E90\u3002",
        en: "Open the Roadmap tab to see how every stage from S1 Molecules to S10 Singularity is obtained."
      },
      why: {
        zh: "\u8BB0\u4F4F\u5173\u952E\u89C4\u5219\uFF1A\u7B2C 1\u20136 \u9636\u53EF\u7531\u5361\u5305\u9010\u9636\u89E3\u9501\uFF1B\u7B2C 7\u201310 \u9636\uFF08\u90E8\u843D \u2192 \u6587\u660E \u2192 \u661F\u9645 \u2192 \u5947\u70B9\uFF09\u53EA\u80FD\u9760\u5408\u6210\u8FDB\u5316\u89E3\u9501\uFF01",
        en: "Key rule: Stages 1\u20136 unlock through Packs, while Stages 7\u201310 (Tribe \u2192 Civilization \u2192 Interstellar \u2192 Singularity) are Craft-Only!"
      },
      ctaLabel: {
        zh: "\u67E5\u770B\u6F14\u5316\u8DEF\u7EBF",
        en: "Open Roadmap"
      },
      reward: { rna: 120 },
      check: (eng) => !!eng.state.tutorial?.roadmapVisited,
      progress: (eng, lang) => {
        let ok = !!eng.state.tutorial?.roadmapVisited;
        return lang === "en" ? `${ok ? 1 : 0} / 1 visited` : `${ok ? 1 : 0} / 1 \u5DF2\u67E5\u9605`;
      }
    },
    {
      id: "build_trial_squad",
      stepNum: 7,
      targetTab: "trials",
      actionType: "tab",
      spotlight: "#btnAutoSquad",
      title: {
        zh: "\u7EC4\u5EFA\u300C\u6F14\u5316\u8BD5\u70BC\u300D\u51FA\u6218\u5C0F\u961F",
        en: "Assemble an Extinction Trials Squad"
      },
      actionHint: {
        zh: "\u524D\u5F80\u300C\u6F14\u5316\u8BD5\u70BC\u300D\uFF0C\u70B9\u51FB\u300C\u2728 \u667A\u80FD\u914D\u961F\u300D\u7F16\u5165\u51FA\u6218\u5361\u724C\uFF0C\u4E4B\u540E\u5C31\u80FD\u6311\u6218\u5927\u706D\u7EDD Boss \u548C\u6BCF\u65E5\u516C\u5E73\u6311\u6218\u3002",
        en: "Open the Trials tab and click \u2728 Auto-Build Squad to assemble your 5-card team for Bosses and the Fair Daily Challenge."
      },
      why: {
        zh: "\u9996\u901A 8 \u4F4D\u706D\u7EDD Boss \u6389\u843D\u6C38\u4E45\u57FA\u56E0\u9057\u7269\u4E0E\u5B9A\u5411\u8BF1\u53D8\u5242\uFF0C\u6BCF\u65E5\u516C\u5E73\u699C\u8FD8\u8BA9\u5168\u670D\u5728\u540C\u4E00\u5F52\u4E00\u5316\u5361\u6C60\u91CC\u6BD4\u62FC\u7B56\u7565\uFF01",
        en: "Defeating the 8 extinction Bosses grants permanent Relics & targeted Mutagens, while Daily Seed tests pure strategy on a fair 12-card pool."
      },
      ctaLabel: {
        zh: "\u53BB\u8BD5\u70BC\u914D\u961F",
        en: "Go to Trials"
      },
      reward: { mutagens: { shiny: 1 } },
      check: (eng) => {
        let need = Math.min(3, Math.max(1, safeDiscoveredCount(eng)));
        return (eng.state.squad || []).length >= need || (eng.state.stats?.trialsWon || 0) >= 1 || (eng.state.clearedBosses || []).length >= 1;
      },
      progress: (eng, lang) => {
        let need = Math.min(3, Math.max(1, safeDiscoveredCount(eng))), v = (eng.state.stats?.trialsWon || 0) >= 1 || (eng.state.clearedBosses || []).length >= 1 ? need : Math.min(need, (eng.state.squad || []).length);
        return lang === "en" ? `${v} / ${need} ready` : `${v} / ${need} \u540D\u5C31\u7EEA`;
      }
    },
    {
      id: "first_evolution",
      stepNum: 8,
      targetTab: "evolve",
      actionType: "tab",
      spotlight: ".evo-card.ready [data-craft], .evo-card",
      title: {
        zh: "\u5B8C\u6210\u9996\u6B21\u300C\u53CC\u4EB2\u4EE3\u5408\u6210\u8FDB\u5316\u300D",
        en: "Craft Your First Dual-Parent Evolution"
      },
      actionHint: {
        zh: "\u524D\u5F80\u300C\u5408\u6210\u8FDB\u5316\u300D\u627E\u5230\u9876\u90E8\u7684\u7EFF\u8272 100% \u53EF\u5408\u6210\u914D\u65B9\uFF08\u7F3A\u5361\u53EF\u5148\u5F00\u514D\u8D39\u5238/\u6D3E\u9063\u91C7\u6837\u8865\u9F50\uFF09\uFF0C\u70B9\u51FB\u300C\u5408\u6210\u8FDB\u5316\u300D\u8DC3\u8FC1\u81F3\u7B2C 2 \u9636\uFF01",
        en: "Open Evolve, pick any green 100% recipe at the top (open packs or run sampling expeditions if missing a parent), and evolve into Stage 2!"
      },
      why: {
        zh: "\u6BCF\u5F20\u9AD8\u9636\u5361\u90FD\u7531 2 \u79CD\u6307\u5B9A\u4EB2\u4EE3 + \u8D44\u6E90\u878D\u5408\u800C\u6210\uFF1B\u7CFB\u7EDF\u9ED8\u8BA4\u4F18\u5148\u6D88\u8017\u666E\u901A\u5361\uFF0C\u6C38\u8FDC\u4FDD\u62A4\u4F60\u7684\u95EA\u5149/\u53D8\u5F02/\u539F\u521D\u53D8\u4F53\uFF01",
        en: "Every higher species fuses 2 exact parents + resources. Evolution consumes Normal copies first to automatically protect your rare variants!"
      },
      ctaLabel: {
        zh: "\u524D\u5F80\u5408\u6210\u8FDB\u5316",
        en: "Go to Evolve"
      },
      reward: { tickets: { prokaryote: 1 }, rna: 300 },
      check: (eng) => (eng.state.stats?.evolutions || 0) >= 1,
      progress: (eng, lang) => {
        let v = Math.min(1, eng.state.stats?.evolutions || 0);
        return lang === "en" ? `${v} / 1 evolution` : `${v} / 1 \u6B21\u8FDB\u5316`;
      }
    }
  ], WELCOME_SLIDES = [
    {
      id: "loop",
      badge: { zh: "\u7B2C 1 / 4 \u6B65 \xB7 \u6838\u5FC3\u5FAA\u73AF", en: "Step 1 / 4 \xB7 Core Loop" },
      title: {
        zh: "\u6B22\u8FCE\u6765\u5230\u300A\u8FDB\u5316\u5361\u5305\u300B\uFF1A4 \u6B65\u4ECE\u5206\u5B50\u6F14\u5316\u5230\u5947\u70B9",
        en: "Welcome to Card Evolution: 4 Steps from Molecules to Singularity"
      },
      intro: {
        zh: "\u8FD9\u4E0D\u53EA\u662F\u4E00\u6B3E\u7EAF\u62BD\u5361\u6302\u673A\u6E38\u620F\u2014\u2014\u6BCF\u4E00\u5F20\u62BD\u5230\u7684\u5206\u5B50\u3001\u91CD\u590D\u5361\u548C\u51B7\u95E8\u7279\u6027\uFF0C\u5728\u751F\u6001\u76D8\u3001\u6D3E\u9063\u548C\u8BD5\u70BC\u91CC\u90FD\u6709\u660E\u786E\u7528\u9014\u3002",
        en: "This is not a passive pull-only idler \u2014 every molecule, duplicate, and trait has a real job across your Board, Expeditions, and Trials."
      },
      cards: [
        {
          icon: "\u{1F3B4}",
          step: "01",
          title: { zh: "\u6495\u5361\u5305\u6536\u96C6", en: "Tear Packs" },
          desc: {
            zh: "\u6BCF 4 \u5C0F\u65F6\u514D\u8D39\u9886 1 \u5305\u539F\u59CB\u6C64\uFF0C\u5DE6\u53F3\u5212\u5F00\u5C01\u53E3\u6536\u96C6 122 \u79CD\u539F\u521B\u751F\u547D\u3002",
            en: "Grab a free Primordial Soup pack every 4h, swipe to tear, and pull 122 original species."
          }
        },
        {
          icon: "\u{1F9E9}",
          step: "02",
          title: { zh: "\u751F\u6001\u76D8 & \u6D3E\u9063", en: "Board & Dispatch" },
          desc: {
            zh: "\u4E3B\u529B\u5361\u4E0A\u9635\u62FF 100% \u4EA7\u51FA\u548C\u7F81\u7ECA\uFF1B\u95F2\u7F6E\u5361\u6D3E\u53BB\u59D4\u6258\u5E26\u56DE\u7F3A\u53E3\u4EB2\u4EE3\u4E0E\u5361\u5305\u5238\u3002",
            en: "Deploy carries for 100% output & synergies; send spares on expeditions for parents & tickets."
          }
        },
        {
          icon: "\u{1F9EC}",
          step: "03",
          title: { zh: "\u53CC\u4EB2\u4EE3\u8FDB\u5316", en: "Dual-Parent Evolve" },
          desc: {
            zh: "\u7528 2 \u79CD\u6307\u5B9A\u4EB2\u4EE3 + \u8D44\u6E90\u5411\u7B2C 10 \u9636\u5947\u70B9\u8DC3\u8FC1\uFF1B\u7CFB\u7EDF\u81EA\u52A8\u4FDD\u62A4\u7A00\u6709\u53D8\u4F53\u3002",
            en: "Fuse 2 exact parents + resources up to Stage 10 Singularity with rare variant protection."
          }
        },
        {
          icon: "\u2694\uFE0F",
          step: "04",
          title: { zh: "\u8BD5\u70BC & \u6BCF\u65E5\u699C", en: "Trials & Daily Seed" },
          desc: {
            zh: "\u6311\u6218 8 \u4F4D\u706D\u7EDD Boss \u4E0E 10 \u5C42\u722C\u5854\u62FF\u6C38\u4E45\u9057\u7269\uFF0C\u8FD8\u80FD\u53C2\u52A0\u5168\u670D\u516C\u5E73\u6BCF\u65E5\u699C\u3002",
            en: "Beat 8 extinction Bosses & 10-floor Tower for Relics, plus the fair server-verified Daily."
          }
        }
      ]
    },
    {
      id: "cards",
      badge: { zh: "\u7B2C 2 / 4 \u6B65 \xB7 \u5361\u724C\u4EF7\u503C", en: "Step 2 / 4 \xB7 Make Every Card Work" },
      title: {
        zh: "\u62BD\u5230\u7684\u6BCF\u5F20\u5361\u90FD\u5F88\u6709\u7528\uFF1A\u4E0A\u9635\u3001\u7279\u6027\u4E0E 6 \u5927\u7F81\u7ECA",
        en: "Every Card Matters: Deployment, Traits & 6 Synergies"
      },
      intro: {
        zh: "\u653E\u4ED3\u5E93\u53EA\u4F1A\u4EA7\u51FA 15%\u201335%\u3002\u5B66\u4F1A\u533A\u5206\u6BCF\u5F20\u5361\u7684\u300C\u7279\u6027\u300D\u548C\u300C\u8C31\u7CFB\u300D\uFF0C\u6548\u7387\u80FD\u7FFB\u597D\u51E0\u500D\uFF1A",
        en: "Benched cards only produce 15\u201335%. Matching each card\u2019s Trait and Affinity multiplies your speed dramatically:"
      },
      pillars: [
        {
          icon: "\u{1F331}",
          title: { zh: "5 \u79CD\u7279\u6027\u5404\u53F8\u5176\u804C", en: "5 Traits with Distinct Roles" },
          items: {
            zh: [
              "\u591A\u4EA7\uFF08\xD71.35\uFF09\uFF1A\u4E3B\u529B\u4E3B C\uFF0C\u653E\u5927\u5403\u5230\u7684\u76F8\u90BB\u52A0\u901F\u589E\u76CA",
              "\u65FA\u76DB\uFF08\xD71.15\uFF09\uFF1A\u8F85\u52A9\u5149\u73AF\uFF0C\u7ED9\u5DE6\u53F3\u76F8\u90BB\u69FD\u4F4D +18% \u4EA7\u51FA",
              "\u7A33\u5B9A\uFF08\xD70.90\uFF09\uFF1A\u5168\u76D8\u5149\u73AF\uFF0C\u63D0\u5347\u6574\u5757\u751F\u6001\u76D8 +5% \u4EA7\u51FA",
              "\u8FDF\u7F13\uFF08\xD70.75\uFF09\uFF1A\u522B\u5206\u89E3\uFF01\u5B83\u662F\u6D3E\u9063\u738B\uFF0C\u901F\u5EA6 +40%\u3001\u5927\u6210\u529F +18%",
              "\u5747\u8861\uFF08\xD71.00\uFF09\uFF1A\u6D3E\u9063\u5927\u6210\u529F\u989D\u5916 +12%\uFF0C\u524D\u671F\u767E\u642D\u4E07\u91D1\u6CB9"
            ],
            en: [
              "Prolific (\xD71.35): Main Carry \u2014 amplifies neighbor speed buffs \xD71.25",
              "Vigorous (\xD71.15): Buffer \u2014 boosts left & right neighbors by +18%",
              "Steady (\xD70.90): Aura \u2014 boosts your entire Ecosystem Board by +5%",
              "Sluggish (\xD70.75): Keep it! Expedition King (+40% speed, +18% great)",
              "Balanced (\xD71.00): Versatile filler with +12% expedition great odds"
            ]
          }
        },
        {
          icon: "\u{1F517}",
          title: { zh: "6 \u5927\u8C31\u7CFB\uFF082/4/6 \u6FC0\u6D3B\u8D28\u53D8\uFF09", en: "6 Affinities (2 / 4 / 6 Tiers)" },
          items: {
            zh: [
              "\u751F\u673A\uFF1A\u5B9A\u671F\u81EA\u52A8\u7E41\u884D\u4F4E\u4E2D\u9636\u7269\u79CD\uFF0C\u7701\u4E0B\u5F00\u5305\u94B1",
              "\u96F7\u7535\uFF1A\u76F8\u90BB\u52A0\u901F + \u624B\u52A8\u50AC\u5316\u500D\u589E + \u7F29\u77ED\u514D\u8D39\u51B7\u5374",
              "\u6F6E\u6C50\uFF1A\u6309\u5DF2\u89E3\u9501\u6700\u9AD8\u65F6\u4EE3\u53E0\u52A0\u5168\u76D8\u4EA7\u51FA\u500D\u7387",
              "\u7194\u706B\uFF1A\u5408\u6210\u7701\u6750 + \u63D0\u53D8\u4F53\u7387 + 6 \u6863\u6982\u7387\u514D\u8017\u4EB2\u4EE3",
              "\u6676\u5CA9\uFF1A\u63D0\u5347\u591A\u4F59\u5361\u63D0\u7EAF\u6536\u76CA + \u5EF6\u957F\u79BB\u7EBF\u6302\u673A\u4E0A\u9650",
              "\u661F\u8F89\uFF1A\u5408\u6210\u6982\u7387\u53CC\u500D\u4EA7\u5361 + \u6EA2\u6D41\u9AD8\u9636\u7A00\u6709\u8D44\u6E90"
            ],
            en: [
              "Verdant: Periodically breeds low/mid species automatically",
              "Spark: Adjacent boost + catalyze multiplier + shorter cooldown",
              "Tide: Scales total board output by your highest unlocked era",
              "Ember: Synth discount + variant boost + chance to save parents",
              "Stone: Higher recycle yields + extended offline cap",
              "Astral: Double-card synth chance + higher-tier overflow drops"
            ]
          }
        }
      ]
    },
    {
      id: "ladder",
      badge: { zh: "\u7B2C 3 / 4 \u6B65 \xB7 \u9636\u6BB5\u4E0E\u7A00\u6709", en: "Step 3 / 4 \xB7 Ladder & Rarity" },
      title: {
        zh: "10 \u9636\u8FDB\u5316\u5929\u68AF\u3001\u53D8\u4F53\u4FDD\u62A4\u4E0E\u5B9A\u5411\u8BF1\u53D8\u5242",
        en: "10-Stage Ladder, Rare Variants & Mutagens"
      },
      intro: {
        zh: "\u770B\u61C2\u4E0B\u9762 3 \u6761\u89C4\u5219\uFF0C\u4F60\u6C38\u8FDC\u4E0D\u4F1A\u56F0\u60D1\u300C\u540E\u7EED\u9AD8\u9636\u5361\u600E\u4E48\u83B7\u5F97\u300D\u6216\u62C5\u5FC3\u8BEF\u5220\u7A00\u6709\u5361\uFF1A",
        en: "Keep these 3 rules in mind and you will never wonder how to reach late-game stages or lose a rare pull:"
      },
      rules: [
        {
          icon: "\u{1F4E6}",
          tag: { zh: "\u7B2C 1\u20136 \u9636 \xB7 \u9010\u9636\u89E3\u9501\u5361\u5305", en: "Stages 1\u20136 \xB7 Unlockable Packs" },
          desc: {
            zh: "\u539F\u59CB\u6C64 \u2192 \u539F\u6838\uFF08\u96C6\u9F50 6 \u79CD\u539F\u59CB\u6C64\uFF09\u2192 \u771F\u6838\uFF08\u8FBE S2\uFF09\u2192 \u591A\u7EC6\u80DE\uFF08\u8FBE S3\uFF09\u2192 \u5BD2\u6B66\u7EAA\u5927\u7206\u53D1\uFF08\u8FBE S4\uFF0C30 \u5305\u5FC5\u51FA LR \u795E\u8BDD\uFF01\uFF09\u3002",
            en: "Soup \u2192 Prokaryote (6 Soup species) \u2192 Eukaryote (reach S2) \u2192 Multicellular (S3) \u2192 Cambrian Explosion (S4, 30-pack LR pity!)."
          }
        },
        {
          icon: "\u{1F6E0}\uFE0F",
          tag: { zh: "\u7B2C 7\u201310 \u9636 \xB7 \u4EC5\u9650\u5408\u6210\u8FDB\u5316", en: "Stages 7\u201310 \xB7 Craft-Only" },
          desc: {
            zh: "\u667A\u6167\u90E8\u843D\uFF08AR\uFF09\u3001\u6587\u660E\uFF08GR\uFF09\u3001\u661F\u9645\uFF08XR\uFF09\u4E0E\u7EC8\u5C40\u300C\u6700\u521D\u7684\u706B\u82B1\u300D\uFF08SG\uFF09\u6C38\u4E0D\u8FDB\u5361\u5305\uFF0C\u5FC5\u987B\u4E00\u8DEF\u53CC\u4EB2\u4EE3\u5408\u6210\u7A81\u7834\u3002",
            en: "Tribe (AR), Civilization (GR), Interstellar (XR), and The First Spark (SG) never drop in packs \u2014 craft them step by step."
          }
        },
        {
          icon: "\u2728",
          tag: { zh: "\u53D8\u4F53\u4FDD\u62A4 & \u8BF1\u53D8\u5242", en: "Rare Variant Shield & Mutagens" },
          desc: {
            zh: "\u95EA\u5149\uFF08\xD72.5\uFF09/ \u53D8\u5F02\uFF08\xD78\uFF09/ \u539F\u521D\uFF08\xD730\uFF09\u5728\u8FDB\u5316\u548C\u4E00\u952E\u63D0\u7EAF\u65F6\u90FD\u4F1A\u81EA\u52A8\u4FDD\u7559\uFF1B\u6253\u8BD5\u70BC\u6389\u843D\u7684\u8BF1\u53D8\u5242\u53EF\u6CE8\u5165\u4E0B\u4E00\u6B21\u5F00\u5305\u5B9A\u5411\u63D0\u5347\u76EE\u6807\u8C31\u7CFB\u6216\u95EA\u5149\u7387\uFF01",
            en: "Shiny (\xD72.5), Mutant (\xD78), and Primal (\xD730) copies are shielded during evolution & recycling. Trial Mutagens boost target affinities or shiny odds on your next pack!"
          }
        }
      ]
    },
    {
      id: "start",
      badge: { zh: "\u7B2C 4 / 4 \u6B65 \xB7 \u5F00\u5C40\u4E09\u4EF6\u4E8B", en: "Step 4 / 4 \xB7 First 3 Minutes" },
      title: {
        zh: "\u63A5\u4E0B\u6765 3 \u5206\u949F\u7167\u7740\u505A\u5C31\u7A33\u6B65\u8D77\u98DE\uFF01",
        en: "Follow This 3-Minute Launch Checklist"
      },
      intro: {
        zh: "\u5173\u6389\u5F39\u7A97\u540E\uFF0C\u9875\u9762\u9876\u90E8\u4F1A\u663E\u793A\u4E00\u4E2A\u53EF\u968F\u65F6\u6700\u5C0F\u5316\u7684\u300C8 \u6B65\u65B0\u624B\u5F15\u5BFC\u4EFB\u52A1\u680F\u300D\uFF0C\u6BCF\u5B8C\u6210\u4E00\u6B65\u90FD\u80FD\u9886\u771F\u5B9E\u8D44\u6E90\u3001\u514D\u8D39\u5361\u5305\u5238\u548C\u9AD8\u80FD\u8BF1\u53D8\u5242\uFF1A",
        en: "Once you begin, a compact 8-Step Guided Quest bar at the top tracks your progress with bonus RNA, free Pack Tickets, and a High-Energy Mutagen:"
      },
      checklist: {
        zh: [
          "1\uFE0F\u20E3 \u70B9\u51FB\u4E0B\u9762\u6309\u94AE\uFF0C\u514D\u8D39\u6495\u5F00\u4F60\u7684\u7B2C 1 \u5305\u300C\u539F\u59CB\u6C64\u5361\u5305\u300D\uFF08\u5956\u52B1 +60 RNA\uFF09",
          "2\uFE0F\u20E3 \u53BB\u300C\u751F\u6001\u6D3E\u9063\u300D\u70B9\u300C\u2728 \u4E00\u952E\u6700\u4F18\u4E0A\u9635\u300D\uFF0C\u8BA9\u5206\u5B50\u5F00\u59CB 100% \u5168\u529B\u4EA7\u51FA",
          "3\uFE0F\u20E3 \u56DE\u6765\u70B9 3 \u6B21\u91D1\u8272\u300C\u26A1 \u50AC\u5316\u539F\u59CB\u6C64\u300D\u518D\u5F00\u7B2C 2 \u5305\uFF0C\u5F00\u542F\u6D3E\u9063\u4E0E\u5408\u6210\u8FDB\u5316\u4E4B\u8DEF"
        ],
        en: [
          "1\uFE0F\u20E3 Tap the button below to tear your Free 1st Primordial Soup Pack (+60 RNA reward)",
          "2\uFE0F\u20E3 Open Ecosystem and click \u2728 Auto-Build Board for 100% active output",
          "3\uFE0F\u20E3 Tap golden \u26A1 Catalyze 3\xD7, pull Pack #2, then unlock Expeditions & Evolution"
        ]
      },
      note: {
        zh: "\u63D0\u793A\uFF1A\u53F3\u4E0A\u89D2\u300C\u{1F4D6} \u6559\u7A0B\u300D\u968F\u65F6\u53EF\u91CD\u5F00\u672C\u624B\u518C\uFF1B\u82E5\u5361\u987F\u6216\u60F3\u4E13\u6CE8\u7B56\u7565\uFF0C\u53EF\u70B9\u300C\u{1F4DD} \u7EAF\u6587\u5B57\u300D\u5207\u6362\u96F6\u56FE\u7247\u6A21\u5F0F\uFF1B\u952E\u76D8 Space \u53EF\u5FEB\u6495/\u5168\u7FFB\u5F00\uFF0CEsc \u5173\u95ED\u5F39\u7A97\u3002",
        en: "Tip: Reopen this anytime from \u{1F4D6} Guide in the top bar. Toggle \u{1F4DD} Text Only for zero-image strategy mode. Use Space to tear/flip fast and Esc to close modals."
      }
    }
  ], TAB_TIPS = {
    packs: {
      title: { zh: "\u5F00\u5361\u5305\u9875\u73A9\u6CD5\u63D0\u793A", en: "Packs Tab Tips" },
      bullets: {
        zh: [
          "\u5361\u5305\u53F3\u4FA7\u4F1A\u6807\u51FA\u89E3\u9501\u6761\u4EF6\uFF08\u5982\u96C6\u9F50 6 \u79CD\u539F\u59CB\u6C64\u89E3\u9501\u539F\u6838\u5305\uFF09\uFF1B\u6301\u6709\u514D\u8D39\u5361\u5305\u5238\u65F6\u53EF 0 \u6D88\u8017\u76F4\u63A5\u6495\u5F00\u3002",
          "\u91D1\u8272\u300C\u26A1 \u50AC\u5316\u539F\u59CB\u6C64\u300D\u6536\u76CA\u968F\u5F53\u524D RNA/s \u81EA\u52A8\u653E\u5927\uFF1B\u83B7\u5F97\u8BD5\u70BC\u8BF1\u53D8\u5242\u540E\u53EF\u5728\u672C\u9875\u9876\u90E8\u70B9\u9009\u6CE8\u5165\u4E0B\u6B21\u5F00\u5305\u3002",
          "\u5B8C\u6574\u7248\u652F\u6301\u6309\u4F4F\u5C01\u53E3\u5DE6\u53F3\u5212\u5F00\u5E76\u5E26 3D \u503E\u89D2\uFF1B\u60F3\u7701\u6D41\u91CF\u6216\u4E13\u6CE8\u8BA1\u7B97\uFF0C\u53F3\u4E0A\u89D2\u5207\u300C\u7EAF\u6587\u5B57\u300D\u53EF\u5373\u65F6\u51FA\u8868\u3002"
        ],
        en: [
          "Each locked pack displays its exact unlock milestone. Free Pack Tickets let you tear packs at zero resource cost.",
          "The golden \u26A1 Catalyze button scales with your RNA/s. Mutagens earned in Trials can be injected right above the pack grid.",
          "Swipe across the foil seal to tear in visual mode (or press Space); switch to Text Only anytime for instant tables."
        ]
      }
    },
    eco: {
      title: { zh: "\u751F\u6001\u6D3E\u9063\u9875\u73A9\u6CD5\u63D0\u793A", en: "Ecosystem & Expeditions Tips" },
      bullets: {
        zh: [
          "\u70B9\u51FB\u300C\u2728 \u4E00\u952E\u6700\u4F18\u4E0A\u9635\u300D\u5FEB\u901F\u586B\u6EE1\u69FD\u4F4D\uFF1B\u60F3\u624B\u52A8\u7CBE\u8C03\uFF0C\u628A\u300C\u65FA\u76DB\u300D\u5361\u653E\u4E3B\u529B\uFF08\u591A\u4EA7\uFF09\u65C1\u8FB9\u5403 +18% \u52A0\u901F\uFF01",
          "\u51D1\u9F50 2 / 4 / 6 \u5F20\u540C\u8C31\u7CFB\u5373\u53EF\u6FC0\u6D3B\u9876\u90E8\u7F81\u7ECA\uFF08\u5982\u751F\u673A\u81EA\u52A8\u7E41\u884D\u3001\u7194\u706B\u5408\u6210\u7701\u6750\u3001\u96F7\u7535\u7F29\u77ED\u51B7\u5374\uFF09\u3002",
          "\u4E0B\u65B9\u6D3E\u9063\u59D4\u6258\u81EA\u52A8\u4FDD\u62A4\u76D8\u9762\u6838\u5FC3 1 \u5F20\uFF1B\u4F18\u5148\u6D3E\u300C\u8FDF\u7F13\u300D\u4E0E\u591A\u4F59\u526F\u672C\uFF0C\u80FD\u5E26\u56DE\u7F3A\u5931\u7684\u5408\u6210\u4EB2\u4EE3\u548C\u514D\u8D39\u5361\u5305\u5238\u3002"
        ],
        en: [
          "Click \u2728 Auto-Build Board to fill slots fast, or place Vigorous buffers beside Prolific carries for +18% neighbor output!",
          "Hit 2 / 4 / 6 matching Affinities to trigger powerful passive synergies (auto-breeding, synth discounts, cooldown cuts).",
          "Expeditions protect your Board copies automatically \u2014 send Sluggish spares to farm missing parent cards & free Pack Tickets."
        ]
      }
    },
    trials: {
      title: { zh: "\u6F14\u5316\u8BD5\u70BC\u9875\u73A9\u6CD5\u63D0\u793A", en: "Extinction Trials Tips" },
      bullets: {
        zh: [
          "\u5148\u70B9\u300C\u2728 \u667A\u80FD\u914D\u961F\u300D\u7F16\u6EE1 5 \u5F20\u51FA\u6218\u5361\uFF0C\u4F18\u5148\u6311\u6218\u89E3\u9501\u7684\u300C\u5927\u706D\u7EDD Boss\u300D\u83B7\u53D6\u6C38\u4E45\u57FA\u56E0\u9057\u7269\u4E0E\u5B9A\u5411\u8BF1\u53D8\u5242\u3002",
          "\u300C\u8089\u9E3D\u722C\u5854\u300D\u6BCF\u8FC7\u4E00\u5C42\u9009 1 \u4E2A\u57FA\u56E0\u5F3A\u5316\uFF08\u56DE\u8840/\u66B4\u51FB/\u8C31\u7CFB\u8054\u52A8\uFF09\uFF0C\u6BCF\u5468\u53EF\u51B2\u523A\u6700\u9AD8\u7B2C 10 \u5C42\u62FF\u5361\u5305\u5238\u5956\u52B1\u3002",
          "\u300C\u6BCF\u65E5\u516C\u5E73\u6311\u6218\u300D\u5168\u670D\u5171\u7528\u540C\u4E00\u5957 12 \u5F20 S4 \u5361\u6C60\uFF08\u7981\u7528\u9057\u7269\uFF09\uFF0C\u6253\u5B8C\u53EF\u63D0\u4EA4\u670D\u52A1\u7AEF\u91CD\u653E\u9A8C\u5206\u4E0A\u699C\uFF01"
        ],
        en: [
          "Click \u2728 Auto-Build Squad to fill 5 slots, then clear Extinction Bosses for permanent Relics and targeted Mutagens.",
          "In the 10-floor Rogue Tower, pick 1 buff per floor to push deeper for bonus Tickets and Mutagens.",
          "The Fair Daily Challenge gives everyone the same 12 normalized Stage 4 cards (zero relics) with server-verified rankings!"
        ]
      }
    },
    roadmap: {
      title: { zh: "\u6F14\u5316\u8DEF\u7EBF\u9875\u73A9\u6CD5\u63D0\u793A", en: "Roadmap Tab Tips" },
      bullets: {
        zh: [
          "\u7B2C 1\u20136 \u9636\u53EF\u901A\u8FC7\u9010\u9636\u89E3\u9501\u7684\u5361\u5305\u62BD\u53D6\uFF0C\u52A0\u5FEB\u51D1\u9F50\u8FDB\u5316\u6750\u6599\uFF1B\u7B2C 7\u201310 \u9636\u4EC5\u80FD\u901A\u8FC7\u5408\u6210\u8FDB\u5316\u83B7\u5F97\u3002",
          "\u70B9\u51FB\u4EFB\u610F\u9636\u6BB5\u6216\u7F29\u7565\u56FE\u53EF\u5B9A\u4F4D\u8BE6\u60C5\uFF0C\u67E5\u770B\u8BE5\u7269\u79CD\u7684\u6389\u843D\u5305\u3001\u4EA7\u51FA\u8D44\u6E90\u4E0E\u4E0B\u6E38\u5408\u6210\u65B9\u5411\u3002"
        ],
        en: [
          "Stages 1\u20136 drop from unlockable packs to speed up collection; Stages 7\u201310 are strictly Craft-Only.",
          "Tap any stage node or species thumbnail to inspect drop sources, resource types, and evolution links."
        ]
      }
    },
    evolve: {
      title: { zh: "\u5408\u6210\u8FDB\u5316\u9875\u73A9\u6CD5\u63D0\u793A", en: "Evolve Tab Tips" },
      bullets: {
        zh: [
          "\u914D\u65B9\u9ED8\u8BA4\u6309\u300C\u53EF\u5408\u6210\u4F18\u5148 \u2192 \u5B8C\u6210\u5EA6\u964D\u5E8F\u300D\u6392\u5217\uFF1B\u7EFF\u8272\u8FDB\u5EA6\u6EE1 100% \u5373\u53EF\u70B9\u51FB\u878D\u5408\u8DC3\u8FC1\u5230\u4E0B\u4E00\u9636\u3002",
          "\u82E5\u67D0\u4E2A\u4EB2\u4EE3\u5361\u663E\u793A\u4E0D\u8DB3\uFF0C\u70B9\u51FB\u8BE5\u4EB2\u4EE3\u7F29\u7565\u56FE\u53EF\u67E5\u770B\u6765\u6E90\uFF0C\u6216\u53BB\u300C\u751F\u6001\u6D3E\u9063\u300D\u505A\u91C7\u6837\u59D4\u6258\u5B9A\u5411\u8865\u7F3A\u3002",
          "\u5408\u6210\u9ED8\u8BA4\u5148\u6D88\u8017\u666E\u901A\u526F\u672C\uFF0C\u95EA\u5149 / \u53D8\u5F02 / \u539F\u521D\u53D8\u4F53\u4F1A\u88AB\u4FDD\u62A4\uFF1B\u732E\u796D\u7A00\u6709\u53D8\u4F53\u53CD\u800C\u4F1A\u5927\u5E45\u63D0\u5347\u4EA7\u7269\u53D8\u4F53\u7387\uFF01"
        ],
        en: [
          "Recipes sort automatically by Ready First \u2192 Completion %. Green 100% cards are ready to fuse immediately.",
          "Tap any missing parent icon to check where it drops, or run Sampling Expeditions to farm missing parents.",
          "Normal copies are always consumed first to protect Shiny / Mutant / Primal variants unless you choose to boost output."
        ]
      }
    },
    codex: {
      title: { zh: "\u7269\u79CD\u56FE\u9274\u9875\u73A9\u6CD5\u63D0\u793A", en: "Codex Tab Tips" },
      bullets: {
        zh: [
          "\u6BCF\u53D1\u73B0\u4E00\u4E2A\u540C\u8C31\u7CFB\u65B0\u7269\u79CD\uFF0C\u8BE5\u8C31\u7CFB\u6240\u6709\u5361\u724C\u4EA7\u51FA\u6C38\u4E45 +3%\uFF1B\u526A\u5F71\u4EE3\u8868\u5C1A\u672A\u89E3\u9501\uFF0C\u70B9\u51FB\u53EF\u770B\u83B7\u53D6\u9014\u5F84\u3002",
          "\u91CD\u590D\u5361\u592A\u591A\u65F6\u70B9\u300C\u267B \u4E00\u952E\u63D0\u7EAF\u591A\u4F59\u666E\u901A\u5361\u300D\uFF1A\u7CFB\u7EDF\u4E25\u683C\u4FDD\u7559\u4EA7\u51FA\u4EFD\u6570\u4E0E\u4E0B\u6E38\u6700\u5927\u9700\u6C42 + 1\uFF0C\u7EDD\u4E0D\u8BEF\u62C6\u7A00\u6709\u53D8\u4F53\uFF01"
        ],
        en: [
          "Every newly discovered species permanently adds +3% output to all cards of its Affinity. Tap silhouettes to see sources.",
          "Use \u267B Recycle Surplus Normals safely \u2014 it always keeps active + max recipe demand + 1 and never touches rare variants."
        ]
      }
    },
    stats: {
      title: { zh: "\u9762\u677F\u4E0E\u6210\u5C31\u9875\u73A9\u6CD5\u63D0\u793A", en: "Dashboard Tab Tips" },
      bullets: {
        zh: [
          "\u8FD9\u91CC\u6C47\u603B\u5168\u90E8 10 \u9879\u91CC\u7A0B\u7891\u5956\u52B1\u300112 \u679A\u53EF\u4F69\u6234\u6210\u5C31\u5FBD\u7AE0\uFF0C\u4EE5\u53CA\u672C\u5730\u5B58\u6863 JSON \u5BFC\u5165/\u5BFC\u51FA\u5907\u4EFD\u3002",
          "\u82E5\u60F3\u968F\u65F6\u91CD\u6E29\u65B0\u624B\u6559\u7A0B\u6216\u67E5\u770B\u6570\u503C\u673A\u5236\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u{1F4D6} \u6559\u7A0B\u300D\u6309\u94AE\u3002"
        ],
        en: [
          "Claim all 10 Milestones, equip your 12 unlocked Achievement Badges, and export/import JSON save backups here.",
          "Reopen the full interactive tutorial & mechanics cheat sheet anytime from \u{1F4D6} Guide in the top bar."
        ]
      }
    }
  }, CHEAT_SHEET_SECTIONS = [
    {
      id: "affinities",
      title: { zh: "\u{1F517} 6 \u5927\u8C31\u7CFB\u7F81\u7ECA\uFF08\u751F\u6001\u76D8 2 / 4 / 6 \u6863\uFF09", en: "\u{1F517} 6 Affinity Synergies (Board 2 / 4 / 6)" },
      rows: {
        zh: [
          ["\u{1F331} \u751F\u673A", "\u5B9A\u671F\u81EA\u52A8\u7E41\u884D\u5DF2\u53D1\u73B0\u7684\u4F4E\u4E2D\u9636\u7269\u79CD\uFF0C\u8282\u7701\u5F00\u5305\u6210\u672C"],
          ["\u26A1 \u96F7\u7535", "\u589E\u5F3A\u76F8\u90BB\u589E\u76CA + \u624B\u52A8\u50AC\u5316\u500D\u7387\uFF08\xD71.5/2/3\uFF09+ \u7F29\u77ED\u514D\u8D39\u5305\u51B7\u5374"],
          ["\u{1F30A} \u6F6E\u6C50", "\u6309\u5DF2\u89E3\u9501\u6700\u9AD8\u9636\u6BB5\u53E0\u52A0\u5168\u76D8\u4EA7\u51FA\u500D\u7387\uFF08\u5C01\u9876 +100%\uFF09"],
          ["\u{1F525} \u7194\u706B", "\u5408\u6210\u8D44\u6E90\u6D88\u8017\u964D\u4F4E + \u63D0\u5347\u53D8\u4F53\u6982\u7387 + 6 \u6863\u6982\u7387\u514D\u8017\u4EB2\u4EE3"],
          ["\u{1F48E} \u6676\u5CA9", "\u63D0\u5347\u63D0\u7EAF\u8FD4\u8FD8\uFF08+25/+55/+85%\uFF09+ \u5EF6\u957F\u79BB\u7EBF\u6536\u76CA\u4E0A\u9650"],
          ["\u2726 \u661F\u8F89", "\u5408\u6210\u6982\u7387\u53CC\u500D\u4EA7\u5361 + \u6EA2\u6D41\u4EA7\u51FA\u9AD8\u9636\u7A00\u6709\u8D44\u6E90"]
        ],
        en: [
          ["\u{1F331} Verdant", "Periodically breeds discovered low/mid species automatically"],
          ["\u26A1 Spark", "Neighbor boost + catalyze mult (\xD71.5/2/3) + faster free pack"],
          ["\u{1F30A} Tide", "Global board output bonus scaling with highest era (cap +100%)"],
          ["\u{1F525} Ember", "Lower synth cost + higher variant odds + 6-pc parent save chance"],
          ["\u{1F48E} Stone", "Higher recycle yield (+25/+55/+85%) + longer offline cap"],
          ["\u2726 Astral", "Double-card evolution chance + higher-tier overflow resources"]
        ]
      }
    },
    {
      id: "traits",
      title: { zh: "\u{1F9EC} 5 \u79CD\u4E2A\u4F53\u7279\u6027\u5B9A\u4F4D\uFF08\u5343\u4E07\u522B\u53EA\u770B\u500D\u7387\uFF09", en: "\u{1F9EC} 5 Card Traits (More Than Raw Rate)" },
      rows: {
        zh: [
          ["\u591A\u4EA7 (\xD71.35)", "\u751F\u6001\u76D8\u4E3B\u529B C \u4F4D\uFF0C\u5403\u5230\u7684\u76F8\u90BB\u589E\u76CA\u6548\u679C\u518D\u653E\u5927 \xD71.25"],
          ["\u65FA\u76DB (\xD71.15)", "\u751F\u6001\u76D8\u6838\u5FC3\u8F85\u52A9\uFF0C\u7ED9\u5DE6\u53F3\u76F8\u90BB\u69FD\u4F4D +18% \u4EA7\u51FA"],
          ["\u7A33\u5B9A (\xD70.90)", "\u5168\u76D8\u5149\u73AF\uFF0C\u63D0\u5347\u6574\u5757\u751F\u6001\u76D8 +5% \u603B\u4EA7\u51FA"],
          ["\u5747\u8861 (\xD71.00)", "\u6D3E\u9063\u5927\u6210\u529F\u6982\u7387\u989D\u5916 +12%\uFF0C\u65B0\u624B\u4E07\u91D1\u6CB9"],
          ["\u8FDF\u7F13 (\xD70.75)", "\u6700\u5F3A\u6D3E\u9063\u738B\uFF01\u59D4\u6D3E\u901F\u5EA6 +40%\u3001\u5927\u6210\u529F\u7387 +18%"]
        ],
        en: [
          ["Prolific (\xD71.35)", "Board main carry \u2014 neighbor buffs apply at \xD71.25 strength"],
          ["Vigorous (\xD71.15)", "Board buffer \u2014 gives left & right neighbor slots +18% output"],
          ["Steady (\xD70.90)", "Team aura \u2014 grants +5% output to the entire board"],
          ["Balanced (\xD71.00)", "Adds +12% Great Success odds on Expeditions"],
          ["Sluggish (\xD70.75)", "Expedition King \u2014 +40% dispatch speed & +18% Great Success"]
        ]
      }
    },
    {
      id: "variants",
      title: { zh: "\u2728 4 \u79CD\u7A00\u6709\u53D8\u4F53\u4E0E\u5B89\u5168\u4FDD\u62A4", en: "\u2728 4 Rare Variants & Protection" },
      rows: {
        zh: [
          ["\u666E\u901A Normal", "\xD71 \u4EA7\u51FA \xB7 \u8FDB\u5316\u4E0E\u4E00\u952E\u63D0\u7EAF\u65F6\u4F18\u5148\u6D88\u8017"],
          ["\u95EA\u5149 Shiny", "\u57FA\u7840 1/40 \xB7 \xD72.5 \u4EA7\u51FA \xB7 \u81EA\u52A8\u4FDD\u62A4\u9632\u8BEF\u62C6"],
          ["\u53D8\u5F02 Mutant", "\u57FA\u7840 1/400 \xB7 \xD78 \u4EA7\u51FA \xB7 \u89E6\u53D1\u9AD8\u9636\u70DF\u82B1\u4E0E\u9707\u5C4F\u6F14\u51FA"],
          ["\u539F\u521D Primal", "\u57FA\u7840 1/4000 \xB7 \xD730 \u4EA7\u51FA \xB7 \u89E6\u53D1\u6700\u9AD8\u7EA7\u8D85\u65B0\u661F\u5168\u5C4F\u7279\u6548"]
        ],
        en: [
          ["Normal", "\xD71 output \xB7 consumed first in evolution & recycling"],
          ["Shiny", "1/40 base \xB7 \xD72.5 output \xB7 auto-protected from recycling"],
          ["Mutant", "1/400 base \xB7 \xD78 output \xB7 epic firework & shake reveal"],
          ["Primal", "1/4000 base \xB7 \xD730 output \xB7 supernova finale reveal"]
        ]
      }
    },
    {
      id: "progression",
      title: { zh: "\u{1F9ED} \u9636\u6BB5\u89E3\u9501\u3001\u4FDD\u5E95\u4E0E\u5FEB\u6377\u952E", en: "\u{1F9ED} Unlock Rules, Pity & Controls" },
      rows: {
        zh: [
          ["\u5361\u5305\u89E3\u9501", "\u539F\u59CB\u6C64(\u521D\u59CB) \u2192 \u539F\u6838(6\u539F\u59CB\u6C64) \u2192 \u771F\u6838(S2) \u2192 \u591A\u7EC6\u80DE(S3) \u2192 \u5BD2\u6B66\u7EAA(S4)"],
          ["\u4EC5\u9650\u5408\u6210", "\u7B2C 7\u201310 \u9636\uFF08AR \u90E8\u843D / GR \u6587\u660E / XR \u661F\u9645 / SG \u5947\u70B9\uFF09\u6C38\u4E0D\u8FDB\u5361\u5305"],
          ["\u4FDD\u5E95\u673A\u5236", "\u539F\u59CB\u6C64\u6BCF 4h \u514D\u8D39 1 \u5305\uFF1B\u5BD2\u6B66\u7EAA\u7B2C 21 \u62BD\u8D77\u8F6F\u4FDD\u5E95\uFF0C30 \u5305\u5FC5\u51FA LR \u795E\u8BDD"],
          ["\u5FEB\u6377\u952E", "Space\uFF1A\u6495\u5305 / \u5168\u7FFB\u5F00 / \u8FDE\u5F00\uFF1BEsc\uFF1A\u5173\u95ED\u5F53\u524D\u5F39\u7A97\u6216\u6F14\u51FA\u821E\u53F0"],
          ["\u6A21\u5F0F\u5207\u6362", "\u53F3\u4E0A\u89D2\u652F\u6301 \u6DF1\u8272/\u660E\u4EAE\u3001\u5B8C\u6574\u7248/\u7EAF\u6587\u5B57\uFF080 \u56FE 0 \u7279\u6548\uFF09\u3001\u4E2D/\u82F1\u6587"]
        ],
        en: [
          ["Pack Unlocks", "Soup (Start) \u2192 Prokaryote (6 Soup) \u2192 Eukaryote (S2) \u2192 Multicellular (S3) \u2192 Cambrian (S4)"],
          ["Craft-Only", "Stages 7\u201310 (AR Tribe / GR Civ / XR Interstellar / SG Singularity) never drop in packs"],
          ["Pity & Free", "Free Soup pack every 4h; Cambrian soft pity from pack 21, guaranteed LR at 30"],
          ["Hotkeys", "Space: tear / flip all / next pack; Esc: close active modal or stage"],
          ["View Modes", "Top bar toggles Dark/Light, Visual/Text-Only (0 images), and EN/ZH"]
        ]
      }
    }
  ];
  function formatTutorialReward(reward, lang = "zh") {
    if (!reward) return "";
    let parts = [];
    if (reward.rna && parts.push(`+${reward.rna} RNA`), reward.dna && parts.push(`+${reward.dna} DNA`), reward.atp && parts.push(`+${reward.atp} ATP`), reward.tickets)
      for (let [pid, qty] of Object.entries(reward.tickets))
        qty && (pid === "soup" ? parts.push(lang === "en" ? `Soup Pack Ticket \xD7${qty}` : `\u539F\u59CB\u6C64\u5361\u5305\u5238 \xD7${qty}`) : pid === "prokaryote" ? parts.push(lang === "en" ? `Prokaryote Pack Ticket \xD7${qty}` : `\u539F\u6838\u5361\u5305\u5238 \xD7${qty}`) : parts.push(lang === "en" ? `${pid} Ticket \xD7${qty}` : `${pid}\u5361\u5305\u5238 \xD7${qty}`));
    if (reward.mutagens)
      for (let [mid, qty] of Object.entries(reward.mutagens))
        qty && (mid === "shiny" ? parts.push(lang === "en" ? `High-Energy Mutagen \xD7${qty}` : `\u9AD8\u80FD\u8BF1\u53D8\u5242 \xD7${qty}`) : parts.push(lang === "en" ? `${mid} Mutagen \xD7${qty}` : `${mid} \u8BF1\u53D8\u5242 \xD7${qty}`));
    return parts.join(" + ");
  }
  function getTutorialSummary(engine2, lang = "zh") {
    let tut = engine2?.state?.tutorial || createEmptyTutorialState(), claimedSet = new Set(Array.isArray(tut.claimedSteps) ? tut.claimedSteps : []), steps = TUTORIAL_STEPS.map((s) => {
      let claimed = claimedSet.has(s.id), done = claimed || !!s.check(engine2);
      return {
        ...s,
        claimed,
        done,
        claimable: !claimed && done,
        progressText: s.progress(engine2, lang),
        rewardText: formatTutorialReward(s.reward, lang)
      };
    }), claimedCount = steps.filter((s) => s.claimed).length, claimableCount = steps.filter((s) => s.claimable).length, activeStep = steps.find((s) => s.claimable) || steps.find((s) => !s.claimed) || null, allClaimed = claimedCount === steps.length;
    return {
      steps,
      activeStep,
      claimedCount,
      claimableCount,
      totalCount: steps.length,
      allClaimed,
      minimized: !!tut.minimized,
      dismissed: !!tut.dismissed
    };
  }
  function renderTutorialDockHtml(engine2, lang = "zh", currentTab = "packs") {
    let sum = getTutorialSummary(engine2, lang);
    if (sum.allClaimed || sum.dismissed) return "";
    let isEn = lang === "en", cur = sum.activeStep;
    if (!cur) return "";
    if (sum.minimized)
      return `
      <div class="tut-dock minimized ${cur.claimable ? "claimable" : ""}" data-no-i18n="1">
        <div class="tut-min-row">
          <span class="tut-pill">${isEn ? `Guide ${sum.claimedCount}/${sum.totalCount}` : `\u65B0\u624B\u4EFB\u52A1 ${sum.claimedCount}/${sum.totalCount}`}</span>
          <span class="tut-min-title">
            ${cur.claimable ? isEn ? `\u{1F381} Ready: Step ${cur.stepNum} (${escapeTutHtml(cur.rewardText)})` : `\u{1F381} \u7B2C ${cur.stepNum} \u6B65\u53EF\u9886\u5956\uFF08${escapeTutHtml(cur.rewardText)}\uFF09` : `${cur.stepNum}. ${escapeTutHtml(pick(cur.title, lang))} \xB7 ${escapeTutHtml(cur.progressText)}`}
          </span>
        </div>
        <div class="tut-actions">
          ${cur.claimable ? `<button class="gold" type="button" data-tut-claim="${cur.id}">${isEn ? "Claim" : "\u9886\u5956"}</button>` : `<button class="primary" type="button" data-tut-go="${cur.id}">${escapeTutHtml(pick(cur.ctaLabel, lang))}</button>`}
          <button type="button" data-tut-expand="1">${isEn ? "Expand" : "\u5C55\u5F00"}</button>
        </div>
      </div>
    `;
    let dotsHtml = sum.steps.map((s) => `<button type="button" class="tut-step-dot ${s.claimed ? "done" : s.claimable ? "ready" : s.id === cur.id ? "active" : ""}" data-tut-open-modal="quests" title="${escapeTutHtml(`${s.stepNum}. ${pick(s.title, lang)}`)}">${s.claimed ? "\u2713" : s.stepNum}</button>`).join(""), sameTab = currentTab === cur.targetTab, goLabel = cur.actionType === "free_soup" && engine2.getFreePackCooldownMs("soup") === 0 ? pick(cur.ctaLabel, lang) : sameTab ? isEn ? "Show Me Where" : "\u9AD8\u4EAE\u5F15\u5BFC\u4F4D\u7F6E" : pick(cur.ctaLabel, lang);
    return `
    <section class="tut-dock ${cur.claimable ? "claimable" : ""}" data-no-i18n="1" aria-label="${isEn ? "New player tutorial" : "\u65B0\u624B\u5F15\u5BFC\u4EFB\u52A1"}">
      <div class="tut-dock-top">
        <div class="tut-head-left">
          <span class="tut-pill ${cur.claimable ? "gold" : ""}">
            ${isEn ? `\u{1F393} Guide ${cur.stepNum}/${sum.totalCount}` : `\u{1F393} \u65B0\u624B\u5F15\u5BFC ${cur.stepNum}/${sum.totalCount}`}
          </span>
          <strong class="tut-title">${escapeTutHtml(pick(cur.title, lang))}</strong>
          <span class="tut-progress-chip">${escapeTutHtml(cur.progressText)}</span>
        </div>
        <div class="tut-dots">${dotsHtml}</div>
      </div>

      <div class="tut-dock-body">
        <div class="tut-copy">
          <div class="tut-how">${escapeTutHtml(pick(cur.actionHint, lang))}</div>
          <div class="tut-why">
            ${isEn ? "Why:" : "\u8BF4\u660E\uFF1A"}${escapeTutHtml(pick(cur.why, lang))}
            <span class="tut-reward-inline">\u{1F381} ${isEn ? "Reward:" : "\u5956\u52B1\uFF1A"}${escapeTutHtml(cur.rewardText)}</span>
          </div>
        </div>
        <div class="tut-actions">
          ${cur.claimable ? `<button class="gold" type="button" data-tut-claim="${cur.id}">${isEn ? `\u{1F381} Claim ${escapeTutHtml(cur.rewardText)}` : `\u{1F381} \u9886\u53D6 ${escapeTutHtml(cur.rewardText)}`}</button>` : `<button class="primary" type="button" data-tut-go="${cur.id}">${escapeTutHtml(goLabel)}</button>`}
          <button type="button" data-tut-open-modal="quests">${isEn ? "All 8 Steps" : "\u5168\u90E8 8 \u6B65"}</button>
          <button type="button" class="ghost" data-tut-minimize="1" title="${isEn ? "Minimize quest bar" : "\u6298\u53E0\u4E3A\u5355\u884C"}">${isEn ? "Hide" : "\u6536\u8D77"}</button>
        </div>
      </div>
    </section>
  `;
  }
  function renderTabTipHtml(engine2, lang = "zh", currentTab = "packs") {
    let tip = TAB_TIPS[currentTab];
    if (!tip) return "";
    let sum = getTutorialSummary(engine2, lang), pref = engine2?.state?.tutorial?.collapsedTips?.[currentTab], isOpen = pref === "open" ? !0 : pref === "closed" ? !1 : !sum.allClaimed && currentTab !== "packs", isEn = lang === "en", bullets = pick(tip.bullets, lang) || [];
    return `
    <div class="tut-tab-tip ${isOpen ? "open" : "closed"}" data-no-i18n="1">
      <button type="button" class="tut-tip-toggle" data-tut-toggle-tip="${escapeTutHtml(currentTab)}" aria-expanded="${isOpen ? "true" : "false"}">
        <span class="tut-tip-label">\u{1F4A1} ${escapeTutHtml(pick(tip.title, lang))}</span>
        <span class="tut-tip-state">${isOpen ? isEn ? "Hide \u25B2" : "\u6536\u8D77 \u25B2" : isEn ? "How it works \u25BC" : "\u67E5\u770B\u672C\u9875\u73A9\u6CD5 \u25BC"}</span>
      </button>
      ${isOpen ? `
        <ul class="tut-tip-list">
          ${bullets.map((b) => `<li>${escapeTutHtml(b)}</li>`).join("")}
        </ul>
      ` : ""}
    </div>
  `;
  }
  function renderTutorialModalHtml(engine2, lang = "zh", { tab = "quickstart", slide = 0, guideHref = "/guide" } = {}) {
    let isEn = lang === "en", sum = getTutorialSummary(engine2, lang), clampedSlide = Math.max(0, Math.min(WELCOME_SLIDES.length - 1, Number(slide) || 0)), curSlide = WELCOME_SLIDES[clampedSlide], freeReady = engine2.getFreePackCooldownMs("soup") === 0, isFirstVisit = (engine2.state.stats?.packsOpened || 0) === 0, bodyHtml = "";
    if (tab === "quickstart") {
      let slideContent = "";
      curSlide.cards ? slideContent = `
        <div class="tut-loop-grid">
          ${curSlide.cards.map((c) => `
            <div class="tut-loop-card">
              <div class="tut-loop-top">
                <span class="tut-loop-icon">${c.icon}</span>
                <span class="tut-loop-num">${c.step}</span>
              </div>
              <div class="tut-loop-title">${escapeTutHtml(pick(c.title, lang))}</div>
              <div class="tut-loop-desc">${escapeTutHtml(pick(c.desc, lang))}</div>
            </div>
          `).join("")}
        </div>
      ` : curSlide.pillars ? slideContent = `
        <div class="tut-pillar-grid">
          ${curSlide.pillars.map((p) => `
            <div class="tut-pillar-card">
              <div class="tut-loop-title">${p.icon} ${escapeTutHtml(pick(p.title, lang))}</div>
              <ul class="tut-bullet-list">
                ${pick(p.items, lang).map((item) => `<li>${escapeTutHtml(item)}</li>`).join("")}
              </ul>
            </div>
          `).join("")}
        </div>
      ` : curSlide.rules ? slideContent = `
        <div class="tut-rule-list">
          ${curSlide.rules.map((r) => `
            <div class="tut-rule-card">
              <div class="tut-rule-head">${r.icon} <b>${escapeTutHtml(pick(r.tag, lang))}</b></div>
              <div class="tut-loop-desc">${escapeTutHtml(pick(r.desc, lang))}</div>
            </div>
          `).join("")}
        </div>
      ` : curSlide.checklist && (slideContent = `
        <div class="tut-launch-box">
          ${pick(curSlide.checklist, lang).map((line) => `<div class="tut-launch-item">${escapeTutHtml(line)}</div>`).join("")}
        </div>
        <div class="tut-note-box">${escapeTutHtml(pick(curSlide.note, lang))}</div>
      `);
      let slideDots = WELCOME_SLIDES.map((s, idx) => `
      <button type="button" class="tut-slide-dot ${idx === clampedSlide ? "active" : ""}" data-tut-slide="${idx}" aria-label="Slide ${idx + 1}"></button>
    `).join("");
      bodyHtml = `
      <div class="tut-slide">
        <div class="tut-slide-badge">${escapeTutHtml(pick(curSlide.badge, lang))}</div>
        <h3 class="tut-slide-title">${escapeTutHtml(pick(curSlide.title, lang))}</h3>
        <p class="tut-slide-intro">${escapeTutHtml(pick(curSlide.intro, lang))}</p>
        ${slideContent}
      </div>
      <div class="tut-modal-foot">
        <div class="tut-slide-dots">${slideDots}</div>
        <div class="tut-foot-btns">
          ${clampedSlide > 0 ? `<button type="button" data-tut-slide="${clampedSlide - 1}">${isEn ? "\u2190 Back" : "\u2190 \u4E0A\u4E00\u6B65"}</button>` : ""}
          ${clampedSlide < WELCOME_SLIDES.length - 1 ? `<button type="button" class="primary" data-tut-slide="${clampedSlide + 1}">${isEn ? "Next \u2192" : "\u4E0B\u4E00\u6B65 \u2192"}</button>` : `<button type="button" class="gold" data-tut-start="1">${freeReady && isFirstVisit ? isEn ? "\u{1F381} Start Now: Open Free First Pack" : "\u{1F381} \u7ACB\u5373\u5F00\u59CB\uFF1A\u514D\u8D39\u6495\u5F00\u7B2C 1 \u5305" : isEn ? "Start Playing" : "\u5F00\u59CB\u6E38\u73A9"}</button>`}
        </div>
      </div>
    `;
    } else tab === "quests" ? bodyHtml = `
      <div class="tut-quest-meta">
        <div>
          <b>${isEn ? `8-Step Onboarding Progress: ${sum.claimedCount} / ${sum.totalCount}` : `8 \u6B65\u65B0\u624B\u5F15\u5BFC\u8FDB\u5EA6\uFF1A${sum.claimedCount} / ${sum.totalCount}`}</b>
          <div class="tut-quest-sub">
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
      this.resById = Object.fromEntries(this.resList.map((r) => [r.id, r])), this._breedEvents = [], this._rev = 1, this._cache = {}, this._recipeCards = data.cards.filter((c) => c.recipe), this.state = this.load(), this._sanitizeAndInitGameplay(), this.offlineReport = this.applyOfflineEarnings();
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
      this.state.mutagens = baseMut, (!this.state.activeMutagen || !MUTAGEN_DEFS[this.state.activeMutagen] || this.state.mutagens[this.state.activeMutagen] <= 0) && (this.state.activeMutagen = null), this.state.clearedBosses = [...new Set(this.state.clearedBosses.filter((id) => !!BOSS_BY_ID[id]))], this.state.relics = [...new Set(this.state.relics.filter((id) => !!RELIC_DEFS[id]))], (!Number.isInteger(this.state.bestTowerFloor) || this.state.bestTowerFloor < 0) && (this.state.bestTowerFloor = 0), (!this.state.dailyBossClears || typeof this.state.dailyBossClears != "object") && (this.state.dailyBossClears = createEmptyDailyBossClears()), (!this.state.dailyBossClears.bosses || typeof this.state.dailyBossClears.bosses != "object") && (this.state.dailyBossClears.bosses = {}), (!Number.isInteger(this.state.dailyBossClears.mutagenDrops) || this.state.dailyBossClears.mutagenDrops < 0) && (this.state.dailyBossClears.mutagenDrops = 0), (!this.state.dailyTowerClaimed || typeof this.state.dailyTowerClaimed != "object") && (this.state.dailyTowerClaimed = createEmptyDailyTowerClaimed()), Array.isArray(this.state.dailyTowerClaimed.floors) || (this.state.dailyTowerClaimed.floors = []), (!this.state.dailyChallenge || typeof this.state.dailyChallenge != "object") && (this.state.dailyChallenge = createEmptyDailyChallengeState()), this.state.tutorial = normalizeTutorialState(this.state.tutorial, this.state.stats), Array.isArray(this.state.dailyChallenge.completedDates) || (this.state.dailyChallenge.completedDates = []), this.state.achievements = Array.isArray(this.state.achievements) ? [...new Set(this.state.achievements.filter((id) => !!ACHIEVEMENT_BY_ID[id]))] : [], this.state.claimedBadgeTiers = Array.isArray(this.state.claimedBadgeTiers) ? [...new Set(this.state.claimedBadgeTiers.filter((n) => Number.isInteger(n) && n > 0))] : [], (!this.state.equippedBadge || !this.state.achievements.includes(this.state.equippedBadge)) && (this.state.equippedBadge = null), (!this.state.referral || typeof this.state.referral != "object") && (this.state.referral = createEmptyReferralState());
      let ref = this.state.referral;
      if (ref.myCode = normalizeInviteCode(ref.myCode) || generateInviteCode(this.storageKey), ref.lastDailyShareDate = typeof ref.lastDailyShareDate == "string" ? ref.lastDailyShareDate : "", ref.claimedInviterCode = normalizeInviteCode(ref.claimedInviterCode) || "", ref.myAckCode = typeof ref.myAckCode == "string" ? ref.myAckCode : "", ref.verifiedFriends = Array.isArray(ref.verifiedFriends) ? ref.verifiedFriends.filter((f) => f && normalizeInviteCode(f.friendCode)).slice(0, MAX_VERIFIED_REFERRALS) : [], ref.claimedMilestones = Array.isArray(ref.claimedMilestones) ? [...new Set(ref.claimedMilestones.filter((n) => Number.isInteger(n) && n > 0))] : [], ref.totalShares = Number.isInteger(ref.totalShares) && ref.totalShares >= 0 ? ref.totalShares : 0, this._syncDailyRollover(), this.state.tower && typeof this.state.tower == "object") {
        let tw = this.state.tower;
        (!Number.isInteger(tw.floor) || tw.floor < 1 || tw.floor > 10 || !Array.isArray(tw.squad) || !tw.squad.length) && (this.state.tower = null);
      } else
        this.state.tower = null;
      let sqSeen = /* @__PURE__ */ new Set();
      this.state.squad = this.state.squad.filter((id) => sqSeen.has(id) || !this.cardById[id] || this.getTotalCopies(id) <= 0 ? !1 : (sqSeen.add(id), !0)).slice(0, 5);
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
    _ensureExpeditions() {
      let high = Math.max(1, this.getHighestUnlockedStage());
      for (; this.state.expeditions.length < 3; ) {
        let idx = this.state.expeditions.length, force = idx === 0 ? "short" : idx === 1 ? "medium" : "long";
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
