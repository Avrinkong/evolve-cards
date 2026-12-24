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
  var cards_gefei_default = { version: 2, generated: "2026-12-24T04:20:49.828Z", tiers: [{ stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", base: 0.4, color: "#9aa3ad", res: "rna", resZh: "RNA" }, { stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", base: 1.6, color: "#4caf50", res: "dna", resZh: "DNA" }, { stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", base: 6, color: "#2196f3", res: "atp", resZh: "ATP" }, { stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", base: 22, color: "#9c27b0", res: "biomass", resZh: "\u751F\u7269\u8D28" }, { stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", base: 80, color: "#ff9800", res: "nutrient", resZh: "\u517B\u5206" }, { stage: 6, era: "land", eraZh: "\u767B\u9646", rarity: "LR", rarityZh: "\u795E\u8BDD", base: 300, color: "#f44336", res: "food", resZh: "\u98DF\u7269" }, { stage: 7, era: "tribe", eraZh: "\u667A\u6167\u90E8\u843D", rarity: "AR", rarityZh: "\u8FDC\u53E4", base: 1100, color: "#e91e63", res: "knowledge", resZh: "\u77E5\u8BC6" }, { stage: 8, era: "civ", eraZh: "\u6587\u660E", rarity: "GR", rarityZh: "\u521B\u4E16", base: 4e3, color: "#00e5ff", res: "energy", resZh: "\u80FD\u91CF" }, { stage: 9, era: "stellar", eraZh: "\u661F\u9645", rarity: "XR", rarityZh: "\u661F\u8FB0", base: 15e3, color: "#b388ff", res: "stardust", resZh: "\u661F\u5C18" }, { stage: 10, era: "singularity", eraZh: "\u5947\u70B9", rarity: "SG", rarityZh: "\u5947\u70B9", base: 6e4, color: "#ffffff", res: "stardust", resZh: "\u661F\u5C18" }], affinities: [{ id: "verdant", zh: "\u751F\u673A", palette: "emerald green and gold" }, { id: "spark", zh: "\u96F7\u7535", palette: "electric yellow and cyan" }, { id: "tide", zh: "\u6F6E\u6C50", palette: "deep blue and pearl white" }, { id: "ember", zh: "\u7194\u706B", palette: "crimson red and molten orange" }, { id: "stone", zh: "\u6676\u5CA9", palette: "amber and crystal purple" }, { id: "astral", zh: "\u661F\u8F89", palette: "violet and silver starlight" }], traits: [{ id: "sluggish", zh: "\u8FDF\u7F13", mult: 0.75 }, { id: "steady", zh: "\u7A33\u5B9A", mult: 0.9 }, { id: "balanced", zh: "\u5747\u8861", mult: 1 }, { id: "vigorous", zh: "\u65FA\u76DB", mult: 1.15 }, { id: "prolific", zh: "\u591A\u4EA7", mult: 1.35 }], variants: [{ id: "normal", zh: "\u666E\u901A", odds: 1, mult: 1 }, { id: "shiny", zh: "\u95EA\u5149", odds: 0.025, mult: 2.5 }, { id: "mutant", zh: "\u53D8\u5F02", odds: 25e-4, mult: 8 }, { id: "primal", zh: "\u539F\u521D", odds: 25e-5, mult: 30 }], packs: [{ id: "soup", zh: "\u539F\u59CB\u6C64\u5361\u5305", cards: 5, cost: { rna: 120 }, free_every_hours: 4, odds: { N: 0.85, R: 0.14, SR: 0.01 } }, { id: "prokaryote", zh: "\u539F\u6838\u5361\u5305", cards: 5, cost: { rna: 1200 }, unlock: { type: "stage1_species", count: 6, hint: "\u6536\u96C6 6 \u79CD\u539F\u59CB\u6C64\u5206\u5B50\uFF08\u6216\u89E3\u9501\u4EFB\u610F\u7B2C 2 \u9636\u5361\uFF09\u540E\u5F00\u653E" }, odds: { N: 0.62, R: 0.31, SR: 0.07 } }, { id: "eukaryote", zh: "\u771F\u6838\u5361\u5305", cards: 5, cost: { dna: 2800 }, unlock: { type: "stage", stage: 2, hint: "\u5148\u901A\u8FC7\u539F\u6838\u5361\u5305\u6216\u5408\u6210\u83B7\u5F97\u4EFB\u610F\u7B2C 2 \u9636\u300C\u539F\u6838\u7EC6\u80DE\u300D\u4EA7\u51FA DNA" }, odds: { N: 0.3, R: 0.42, SR: 0.24, SSR: 0.04 }, guarantee: { slot: "last", min: "R" } }, { id: "multicell", zh: "\u591A\u7EC6\u80DE\u5361\u5305", cards: 6, cost: { atp: 9e3 }, unlock: { type: "stage", stage: 3, hint: "\u5148\u83B7\u5F97\u4EFB\u610F\u7B2C 3 \u9636\u300C\u771F\u6838\u7EC6\u80DE\u300D\u5F00\u59CB\u4EA7\u51FA ATP" }, odds: { R: 0.3, SR: 0.42, SSR: 0.23, UR: 0.05 }, guarantee: { slot: "last", min: "SR" } }, { id: "cambrian", zh: "\u5BD2\u6B66\u7EAA\u5927\u7206\u53D1", cards: 6, cost: { biomass: 36e3 }, unlock: { type: "cambrian_gate", stage: 4, bossId: "devonian_anoxia", species: 36, hint: "\u9700\u89E3\u9501\u7B2C 4 \u9636\u3001\u51FB\u8D25\u300C\u6CE5\u76C6\u7EAA\u6DF1\u6D77\u7F3A\u6C27\u300D\u4E14\u56FE\u9274\u8FBE 36 \u79CD" }, odds: { SR: 0.36, SSR: 0.42, UR: 0.19, LR: 0.03 }, guarantee: { slot: "last", min: "SSR" }, pity: { packs: 30, min: "LR" } }], rules: { copies_per_parent: { "2": 3, "3": 3, "4": 3, "5": 3, "6": 2, "7": 2, "8": 2, "9": 2, "10": 1 }, affinity_bonus_per_species: 0.03, offline_cap_hours: 12, rate_formula: "\u6BCF\u79D2\u4EA7\u51FA = rate \xD7 \u53D8\u4F53\u500D\u7387 \xD7 (1 + \u540C\u8C31\u7CFB\u5DF2\u6536\u96C6\u7269\u79CD\u6570 \xD7 3%)", pack_max_stage: 6 }, cards: [{ id: "glycine-mote", name: "Glycine Mote", zh: "\u7518\u6C28\u9178", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "rna", resZh: "RNA", rate: 0.3, recipe: null, usedBy: ["rna-strand"], art: "/_a/glycine-mote.6926f0deec.webp", w: 640, h: 700 }, { id: "alanine-twin", name: "Alanine Twin", zh: "\u4E19\u6C28\u9178\u53CC\u5B50", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "rna", resZh: "RNA", rate: 0.54, recipe: null, usedBy: ["rna-strand", "ribozyme"], art: "/_a/alanine-twin.f7a7a05f25.webp", w: 640, h: 676 }, { id: "ribose-ring", name: "Ribose Ring", zh: "\u6838\u7CD6\u73AF", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "rna", resZh: "RNA", rate: 0.36, recipe: null, usedBy: ["ribozyme", "cyanobacterium"], art: "/_a/ribose-ring.a1157c3824.webp", w: 640, h: 700 }, { id: "peptide-thread", name: "Peptide Thread", zh: "\u80BD\u94FE", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "rna", resZh: "RNA", rate: 0.36, recipe: null, usedBy: ["cyanobacterium", "stromatolite-mat"], art: "/_a/peptide-thread.7cff6f124f.webp", w: 640, h: 681 }, { id: "porphyrin-ring", name: "Porphyrin Ring", zh: "\u535F\u5549\u73AF", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "rna", resZh: "RNA", rate: 0.46, recipe: null, usedBy: ["stromatolite-mat", "protocell-spark"], art: "/_a/porphyrin-ring.cac6383a26.webp", w: 640, h: 700 }, { id: "miller-spark", name: "Miller Spark", zh: "\u7C73\u52D2\u7535\u706B\u82B1", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "rna", resZh: "RNA", rate: 0.54, recipe: null, usedBy: ["protocell-spark", "atp-spinner"], art: "/_a/miller-spark.8ab9c4a8fd.webp", w: 640, h: 700 }, { id: "phosphate-flicker", name: "Phosphate Flicker", zh: "\u78F7\u9178\u95EA\u5149", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "rna", resZh: "RNA", rate: 0.46, recipe: null, usedBy: ["atp-spinner"], art: "/_a/phosphate-flicker.87b62f9b26.webp", w: 640, h: 676 }, { id: "electron-drifter", name: "Electron Drifter", zh: "\u6E38\u79BB\u7535\u5B50", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "rna", resZh: "RNA", rate: 0.3, recipe: null, usedBy: ["flagellum-darter"], art: "/_a/electron-drifter.ab52243de7.webp", w: 640, h: 677 }, { id: "ion-pair", name: "Ion Pair", zh: "\u79BB\u5B50\u5BF9", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "rna", resZh: "RNA", rate: 0.46, recipe: null, usedBy: ["flagellum-darter", "geobacter-wire"], art: "/_a/ion-pair.10d3e9fc72.webp", w: 640, h: 700 }, { id: "iron-sulfur-spark", name: "Iron-Sulfur Spark", zh: "\u94C1\u786B\u7C07", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "rna", resZh: "RNA", rate: 0.54, recipe: null, usedBy: ["geobacter-wire", "vesicle-protocell"], art: "/_a/iron-sulfur-spark.6f8ee697c1.webp", w: 640, h: 700 }, { id: "lipid-bubble", name: "Lipid Bubble", zh: "\u8102\u8D28\u6CE1", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "rna", resZh: "RNA", rate: 0.46, recipe: null, usedBy: ["vesicle-protocell", "membrane-sac"], art: "/_a/lipid-bubble.bd3dc8f1d5.webp", w: 640, h: 700 }, { id: "brine-droplet", name: "Brine Droplet", zh: "\u76D0\u6C34\u6EF4", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "rna", resZh: "RNA", rate: 0.36, recipe: null, usedBy: ["membrane-sac", "halobacterium"], art: "/_a/brine-droplet.4938e7581e.webp", w: 640, h: 700 }, { id: "foam-vesicle", name: "Foam Vesicle", zh: "\u6CE1\u6CAB\u5C0F\u56CA", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "rna", resZh: "RNA", rate: 0.46, recipe: null, usedBy: ["halobacterium", "glow-vibrio"], art: "/_a/foam-vesicle.467747b3fc.webp", w: 640, h: 700 }, { id: "tidepool-drop", name: "Tidepool Drop", zh: "\u6F6E\u6C60\u6C34\u6EF4", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "rna", resZh: "RNA", rate: 0.46, recipe: null, usedBy: ["glow-vibrio"], art: "/_a/tidepool-drop.4a1973ec4b.webp", w: 640, h: 700 }, { id: "micelle-swirl", name: "Micelle Swirl", zh: "\u80F6\u675F\u6F29\u6DA1", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "rna", resZh: "RNA", rate: 0.46, recipe: null, usedBy: ["thermophile"], art: "/_a/micelle-swirl.0ab6b96968.webp", w: 640, h: 679 }, { id: "vent-plume", name: "Vent Plume", zh: "\u70ED\u6CC9\u70DF\u67F1", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "balanced", traitZh: "\u5747\u8861", res: "rna", resZh: "RNA", rate: 0.4, recipe: null, usedBy: ["thermophile", "sulfur-archaeon"], art: "/_a/vent-plume.0c3aecc2b4.webp", w: 640, h: 700 }, { id: "sulfur-globule", name: "Sulfur Globule", zh: "\u786B\u78FA\u7403", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "rna", resZh: "RNA", rate: 0.36, recipe: null, usedBy: ["sulfur-archaeon", "methanogen"], art: "/_a/sulfur-globule.1aa62e7823.webp", w: 640, h: 700 }, { id: "methane-wisp", name: "Methane Wisp", zh: "\u7532\u70F7\u6C14\u56E2", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "rna", resZh: "RNA", rate: 0.3, recipe: null, usedBy: ["methanogen", "vent-bacterium"], art: "/_a/methane-wisp.176e5a2e96.webp", w: 640, h: 700 }, { id: "cyanide-flame", name: "Cyanide Flame", zh: "\u6C30\u5316\u6C22\u706B\u82D7", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "rna", resZh: "RNA", rate: 0.54, recipe: null, usedBy: ["vent-bacterium", "iron-bacterium"], art: "/_a/cyanide-flame.b69286c3ce.webp", w: 640, h: 700 }, { id: "ammonia-haze", name: "Ammonia Haze", zh: "\u6C28\u6C14\u96FE", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "balanced", traitZh: "\u5747\u8861", res: "rna", resZh: "RNA", rate: 0.4, recipe: null, usedBy: ["iron-bacterium", "magnetotactic-chain"], art: "/_a/ammonia-haze.7ba5de8fd0.webp", w: 640, h: 700 }, { id: "clay-crystal", name: "Clay Crystal", zh: "\u9ECF\u571F\u6676\u7247", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "rna", resZh: "RNA", rate: 0.54, recipe: null, usedBy: ["magnetotactic-chain"], art: "/_a/clay-crystal.ca3df90074.webp", w: 640, h: 700 }, { id: "pyrite-grain", name: "Pyrite Grain", zh: "\u9EC4\u94C1\u77FF\u7C92", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "rna", resZh: "RNA", rate: 0.54, recipe: null, usedBy: ["clay-replicator"], art: "/_a/pyrite-grain.6ad8abd70a.webp", w: 640, h: 700 }, { id: "silica-bead", name: "Silica Bead", zh: "\u7845\u77F3\u73E0", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "balanced", traitZh: "\u5747\u8861", res: "rna", resZh: "RNA", rate: 0.4, recipe: null, usedBy: ["clay-replicator", "endolith"], art: "/_a/silica-bead.b04def89bc.webp", w: 640, h: 700 }, { id: "mineral-pore", name: "Mineral Pore", zh: "\u77FF\u7269\u5B54\u6D1E", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "rna", resZh: "RNA", rate: 0.3, recipe: null, usedBy: ["endolith", "panspermia-spore"], art: "/_a/mineral-pore.0e40465c4d.webp", w: 640, h: 700 }, { id: "meteorite-amino", name: "Meteorite Amino", zh: "\u9668\u77F3\u6C28\u57FA\u9178", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "balanced", traitZh: "\u5747\u8861", res: "rna", resZh: "RNA", rate: 0.4, recipe: null, usedBy: ["panspermia-spore", "deinococcus-shield"], art: "/_a/meteorite-amino.584b3dbd2f.webp", w: 640, h: 700 }, { id: "comet-ice-shard", name: "Comet Ice Shard", zh: "\u5F57\u661F\u51B0\u5C51", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "balanced", traitZh: "\u5747\u8861", res: "rna", resZh: "RNA", rate: 0.4, recipe: null, usedBy: ["deinococcus-shield", "comet-microbe"], art: "/_a/comet-ice-shard.073afdabb7.webp", w: 640, h: 700 }, { id: "stardust-grain", name: "Stardust Grain", zh: "\u661F\u5C18\u9897\u7C92", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "rna", resZh: "RNA", rate: 0.3, recipe: null, usedBy: ["comet-microbe", "archaea-nomad"], art: "/_a/stardust-grain.8a1249313e.webp", w: 640, h: 700 }, { id: "cosmic-ray-mote", name: "Cosmic Ray Mote", zh: "\u5B87\u5B99\u5C04\u7EBF\u7C92\u5B50", stage: 1, era: "soup", eraZh: "\u539F\u59CB\u6C64", rarity: "N", rarityZh: "\u666E\u901A", color: "#9aa3ad", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "rna", resZh: "RNA", rate: 0.36, recipe: null, usedBy: ["archaea-nomad"], art: "/_a/cosmic-ray-mote.becc077b22.webp", w: 640, h: 700 }, { id: "rna-strand", name: "RNA Strand", zh: "RNA \u94FE", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "dna", resZh: "DNA", rate: 2.16, recipe: { parents: [{ id: "glycine-mote", copies: 3 }, { id: "alanine-twin", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["chloroplast-cell"], art: "/_a/rna-strand.5c08d456b9.webp", w: 640, h: 700 }, { id: "ribozyme", name: "Ribozyme", zh: "\u6838\u9176", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "dna", resZh: "DNA", rate: 1.84, recipe: { parents: [{ id: "alanine-twin", copies: 3 }, { id: "ribose-ring", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["chloroplast-cell", "green-alga"], art: "/_a/ribozyme.a6e1fc081c.webp", w: 640, h: 700 }, { id: "cyanobacterium", name: "Cyanobacterium", zh: "\u84DD\u7EC6\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "dna", resZh: "DNA", rate: 1.44, recipe: { parents: [{ id: "ribose-ring", copies: 3 }, { id: "peptide-thread", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["green-alga", "euglena"], art: "/_a/cyanobacterium.38e774e3cd.webp", w: 640, h: 700 }, { id: "stromatolite-mat", name: "Stromatolite Mat", zh: "\u53E0\u5C42\u77F3\u83CC\u6BEF", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "dna", resZh: "DNA", rate: 1.84, recipe: { parents: [{ id: "peptide-thread", copies: 3 }, { id: "porphyrin-ring", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["euglena", "mitochondrion-engine"], art: "/_a/stromatolite-mat.b2f294592e.webp", w: 640, h: 700 }, { id: "protocell-spark", name: "Protocell Spark", zh: "\u539F\u59CB\u7EC6\u80DE", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "dna", resZh: "DNA", rate: 1.2, recipe: { parents: [{ id: "porphyrin-ring", copies: 3 }, { id: "miller-spark", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["mitochondrion-engine", "paramecium-dart"], art: "/_a/protocell-spark.2aa15ce631.webp", w: 640, h: 427 }, { id: "atp-spinner", name: "ATP Spinner", zh: "ATP \u5408\u6210\u9176", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "dna", resZh: "DNA", rate: 1.44, recipe: { parents: [{ id: "miller-spark", copies: 3 }, { id: "phosphate-flicker", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["paramecium-dart"], art: "/_a/atp-spinner.9af32d679c.webp", w: 640, h: 699 }, { id: "flagellum-darter", name: "Flagellum Darter", zh: "\u97AD\u6BDB\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "dna", resZh: "DNA", rate: 1.44, recipe: { parents: [{ id: "electron-drifter", copies: 3 }, { id: "ion-pair", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["dinoflagellate-spark"], art: "/_a/flagellum-darter.31192c5288.webp", w: 640, h: 427 }, { id: "geobacter-wire", name: "Geobacter Wire", zh: "\u5730\u6746\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "balanced", traitZh: "\u5747\u8861", res: "dna", resZh: "DNA", rate: 1.6, recipe: { parents: [{ id: "ion-pair", copies: 3 }, { id: "iron-sulfur-spark", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["dinoflagellate-spark", "amoeba"], art: "/_a/geobacter-wire.dd155fd132.webp", w: 640, h: 700 }, { id: "vesicle-protocell", name: "Vesicle Protocell", zh: "\u56CA\u6CE1\u539F\u7EC6\u80DE", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "dna", resZh: "DNA", rate: 1.44, recipe: { parents: [{ id: "iron-sulfur-spark", copies: 3 }, { id: "lipid-bubble", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["amoeba", "diatom"], art: "/_a/vesicle-protocell.f3431daa68.webp", w: 640, h: 427 }, { id: "membrane-sac", name: "Membrane Sac", zh: "\u819C\u56CA", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "balanced", traitZh: "\u5747\u8861", res: "dna", resZh: "DNA", rate: 1.6, recipe: { parents: [{ id: "lipid-bubble", copies: 3 }, { id: "brine-droplet", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["diatom", "vorticella-bell"], art: "/_a/membrane-sac.7ea749af56.webp", w: 640, h: 700 }, { id: "halobacterium", name: "Halobacterium", zh: "\u55DC\u76D0\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "dna", resZh: "DNA", rate: 1.84, recipe: { parents: [{ id: "brine-droplet", copies: 3 }, { id: "foam-vesicle", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["vorticella-bell", "red-alga-ember"], art: "/_a/halobacterium.d3d925ae6b.webp", w: 640, h: 700 }, { id: "glow-vibrio", name: "Glow Vibrio", zh: "\u53D1\u5149\u5F27\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "dna", resZh: "DNA", rate: 1.44, recipe: { parents: [{ id: "foam-vesicle", copies: 3 }, { id: "tidepool-drop", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["red-alga-ember"], art: "/_a/glow-vibrio.78677318b0.webp", w: 640, h: 700 }, { id: "thermophile", name: "Thermophile", zh: "\u55DC\u70ED\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "dna", resZh: "DNA", rate: 1.44, recipe: { parents: [{ id: "micelle-swirl", copies: 3 }, { id: "vent-plume", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["nucleus-forge"], art: "/_a/thermophile.dde07a0169.webp", w: 640, h: 661 }, { id: "sulfur-archaeon", name: "Sulfur Archaeon", zh: "\u786B\u53E4\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "balanced", traitZh: "\u5747\u8861", res: "dna", resZh: "DNA", rate: 1.6, recipe: { parents: [{ id: "vent-plume", copies: 3 }, { id: "sulfur-globule", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["nucleus-forge", "furnace-ciliate"], art: "/_a/sulfur-archaeon.b1f3ef26dd.webp", w: 640, h: 680 }, { id: "methanogen", name: "Methanogen", zh: "\u4EA7\u7532\u70F7\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "dna", resZh: "DNA", rate: 1.2, recipe: { parents: [{ id: "sulfur-globule", copies: 3 }, { id: "methane-wisp", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["furnace-ciliate", "radiolarian-lattice"], art: "/_a/methanogen.a897a467df.webp", w: 640, h: 700 }, { id: "vent-bacterium", name: "Vent Bacterium", zh: "\u70ED\u6CC9\u7EC6\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "balanced", traitZh: "\u5747\u8861", res: "dna", resZh: "DNA", rate: 1.6, recipe: { parents: [{ id: "methane-wisp", copies: 3 }, { id: "cyanide-flame", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["radiolarian-lattice", "coccolithophore"], art: "/_a/vent-bacterium.6b1b46e19c.webp", w: 640, h: 700 }, { id: "iron-bacterium", name: "Iron Bacterium", zh: "\u94C1\u7EC6\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "dna", resZh: "DNA", rate: 1.44, recipe: { parents: [{ id: "cyanide-flame", copies: 3 }, { id: "ammonia-haze", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["coccolithophore", "foraminifera-shell"], art: "/_a/iron-bacterium.afd0eb3ecb.webp", w: 640, h: 677 }, { id: "magnetotactic-chain", name: "Magnetotactic Chain", zh: "\u8D8B\u78C1\u7EC6\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "dna", resZh: "DNA", rate: 1.84, recipe: { parents: [{ id: "ammonia-haze", copies: 3 }, { id: "clay-crystal", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["foraminifera-shell"], art: "/_a/magnetotactic-chain.7d7a54c5b0.webp", w: 640, h: 700 }, { id: "clay-replicator", name: "Clay Replicator", zh: "\u9ECF\u571F\u590D\u5236\u5B50", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "dna", resZh: "DNA", rate: 1.2, recipe: { parents: [{ id: "pyrite-grain", copies: 3 }, { id: "silica-bead", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["testate-amoeba"], art: "/_a/clay-replicator.1c3100f620.webp", w: 640, h: 700 }, { id: "endolith", name: "Endolith", zh: "\u77F3\u5185\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "dna", resZh: "DNA", rate: 1.44, recipe: { parents: [{ id: "silica-bead", copies: 3 }, { id: "mineral-pore", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["testate-amoeba", "slime-mold-web"], art: "/_a/endolith.d571a578f6.webp", w: 640, h: 680 }, { id: "panspermia-spore", name: "Panspermia Spore", zh: "\u80DA\u79CD\u5B62\u5B50", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "dna", resZh: "DNA", rate: 1.2, recipe: { parents: [{ id: "mineral-pore", copies: 3 }, { id: "meteorite-amino", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["slime-mold-web", "choanoflagellate"], art: "/_a/panspermia-spore.5290f72de9.webp", w: 640, h: 700 }, { id: "deinococcus-shield", name: "Deinococcus Shield", zh: "\u8010\u8F90\u5C04\u7403\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "balanced", traitZh: "\u5747\u8861", res: "dna", resZh: "DNA", rate: 1.6, recipe: { parents: [{ id: "meteorite-amino", copies: 3 }, { id: "comet-ice-shard", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["choanoflagellate", "yeast-bud"], art: "/_a/deinococcus-shield.dae98d40e0.webp", w: 640, h: 427 }, { id: "comet-microbe", name: "Comet Microbe", zh: "\u5F57\u661F\u5FAE\u751F\u7269", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "dna", resZh: "DNA", rate: 1.2, recipe: { parents: [{ id: "comet-ice-shard", copies: 3 }, { id: "stardust-grain", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["yeast-bud", "stentor-trumpet"], art: "/_a/comet-microbe.8400c0fa03.webp", w: 640, h: 700 }, { id: "archaea-nomad", name: "Archaea Nomad", zh: "\u6E38\u8361\u53E4\u83CC", stage: 2, era: "prokaryote", eraZh: "\u539F\u6838\u7EC6\u80DE", rarity: "R", rarityZh: "\u4F18\u79C0", color: "#4caf50", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "balanced", traitZh: "\u5747\u8861", res: "dna", resZh: "DNA", rate: 1.6, recipe: { parents: [{ id: "stardust-grain", copies: 3 }, { id: "cosmic-ray-mote", copies: 3 }], cost: { rna: 1800 } }, usedBy: ["stentor-trumpet"], art: "/_a/archaea-nomad.8f6f50700e.webp", w: 640, h: 681 }, { id: "chloroplast-cell", name: "Chloroplast Cell", zh: "\u53F6\u7EFF\u4F53\u7EC6\u80DE", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "balanced", traitZh: "\u5747\u8861", res: "atp", resZh: "ATP", rate: 6, recipe: { parents: [{ id: "rna-strand", copies: 3 }, { id: "ribozyme", copies: 3 }], cost: { dna: 11e3 } }, usedBy: ["volvox-sphere"], art: "/_a/chloroplast-cell.e6cbd9bedc.webp", w: 640, h: 700 }, { id: "green-alga", name: "Green Alga", zh: "\u8863\u85FB", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "atp", resZh: "ATP", rate: 8.1, recipe: { parents: [{ id: "ribozyme", copies: 3 }, { id: "cyanobacterium", copies: 3 }], cost: { dna: 11e3 } }, usedBy: ["volvox-sphere", "kelp-frond"], art: "/_a/green-alga.023bb79a88.webp", w: 640, h: 680 }, { id: "euglena", name: "Euglena", zh: "\u773C\u866B", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "atp", resZh: "ATP", rate: 4.5, recipe: { parents: [{ id: "cyanobacterium", copies: 3 }, { id: "stromatolite-mat", copies: 3 }], cost: { dna: 11e3 } }, usedBy: ["kelp-frond", "lichen-crust"], art: "/_a/euglena.6a144e5765.webp", w: 640, h: 960 }, { id: "mitochondrion-engine", name: "Mitochondrion Engine", zh: "\u7EBF\u7C92\u4F53\u5F15\u64CE", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "atp", resZh: "ATP", rate: 4.5, recipe: { parents: [{ id: "stromatolite-mat", copies: 3 }, { id: "protocell-spark", copies: 3 }], cost: { dna: 11e3 } }, usedBy: ["lichen-crust", "comb-jelly"], art: "/_a/mitochondrion-engine.5fea1da183.webp", w: 640, h: 700 }, { id: "paramecium-dart", name: "Paramecium Dart", zh: "\u8349\u5C65\u866B", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "atp", resZh: "ATP", rate: 8.1, recipe: { parents: [{ id: "protocell-spark", copies: 3 }, { id: "atp-spinner", copies: 3 }], cost: { dna: 11e3 } }, usedBy: ["comb-jelly"], art: "/_a/paramecium-dart.e5dba636dd.webp", w: 640, h: 853 }, { id: "dinoflagellate-spark", name: "Dinoflagellate Spark", zh: "\u7532\u85FB", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "atp", resZh: "ATP", rate: 6.9, recipe: { parents: [{ id: "flagellum-darter", copies: 3 }, { id: "geobacter-wire", copies: 3 }], cost: { dna: 11e3 } }, usedBy: ["hydra"], art: "/_a/dinoflagellate-spark.9a785b8c65.webp", w: 640, h: 700 }, { id: "amoeba", name: "Amoeba", zh: "\u53D8\u5F62\u866B", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "atp", resZh: "ATP", rate: 8.1, recipe: { parents: [{ id: "geobacter-wire", copies: 3 }, { id: "vesicle-protocell", copies: 3 }], cost: { dna: 11e3 } }, usedBy: ["hydra", "rotifer-wheel"], art: "/_a/amoeba.6a84bba4bc.webp", w: 640, h: 700 }, { id: "diatom", name: "Diatom", zh: "\u7845\u85FB", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "balanced", traitZh: "\u5747\u8861", res: "atp", resZh: "ATP", rate: 6, recipe: { parents: [{ id: "vesicle-protocell", copies: 3 }, { id: "membrane-sac", copies: 3 }], cost: { dna: 11e3 } }, usedBy: ["rotifer-wheel", "sea-sponge"], art: "/_a/diatom.20794248b2.webp", w: 640, h: 700 }, { id: "vorticella-bell", name: "Vorticella Bell", zh: "\u949F\u5F62\u866B", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "atp", resZh: "ATP", rate: 4.5, recipe: { parents: [{ id: "membrane-sac", copies: 3 }, { id: "halobacterium", copies: 3 }], cost: { dna: 11e3 } }, usedBy: ["sea-sponge", "placozoan-disk"], art: "/_a/vorticella-bell.8388b83994.webp", w: 640, h: 700 }, { id: "red-alga-ember", name: "Red Alga Ember", zh: "\u7EA2\u85FB", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "balanced", traitZh: "\u5747\u8861", res: "atp", resZh: "ATP", rate: 6, recipe: { parents: [{ id: "halobacterium", copies: 3 }, { id: "glow-vibrio", copies: 3 }], cost: { dna: 11e3 } }, usedBy: ["placozoan-disk"], art: "/_a/red-alga-ember.5b4270ab2c.webp", w: 640, h: 700 }, { id: "nucleus-forge", name: "Nucleus Forge", zh: "\u7EC6\u80DE\u6838\u7194\u7089", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "balanced", traitZh: "\u5747\u8861", res: "atp", resZh: "ATP", rate: 6, recipe: { parents: [{ id: "thermophile", copies: 3 }, { id: "sulfur-archaeon", copies: 3 }], cost: { dna: 11e3 } }, usedBy: ["sea-pen"], art: "/_a/nucleus-forge.f791898212.webp", w: 640, h: 700 }, { id: "furnace-ciliate", name: "Furnace Ciliate", zh: "\u7194\u7089\u7EA4\u6BDB\u866B", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "atp", resZh: "ATP", rate: 8.1, recipe: { parents: [{ id: "sulfur-archaeon", copies: 3 }, { id: "methanogen", copies: 3 }], cost: { dna: 11e3 } }, usedBy: ["sea-pen", "fire-coral-polyp"], art: "/_a/furnace-ciliate.a7dfb1a94e.webp", w: 640, h: 700 }, { id: "radiolarian-lattice", name: "Radiolarian Lattice", zh: "\u653E\u5C04\u866B", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "atp", resZh: "ATP", rate: 4.5, recipe: { parents: [{ id: "methanogen", copies: 3 }, { id: "vent-bacterium", copies: 3 }], cost: { dna: 11e3 } }, usedBy: ["fire-coral-polyp", "ember-flatworm"], art: "/_a/radiolarian-lattice.b4f09cb7e0.webp", w: 640, h: 700 }, { id: "coccolithophore", name: "Coccolithophore", zh: "\u9897\u77F3\u85FB", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "atp", resZh: "ATP", rate: 6.9, recipe: { parents: [{ id: "vent-bacterium", copies: 3 }, { id: "iron-bacterium", copies: 3 }], cost: { dna: 11e3 } }, usedBy: ["ember-flatworm", "dickinsonia-quilt"], art: "/_a/coccolithophore.2474d68306.webp", w: 640, h: 640 }, { id: "foraminifera-shell", name: "Foraminifera Shell", zh: "\u6709\u5B54\u866B", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "atp", resZh: "ATP", rate: 8.1, recipe: { parents: [{ id: "iron-bacterium", copies: 3 }, { id: "magnetotactic-chain", copies: 3 }], cost: { dna: 11e3 } }, usedBy: ["dickinsonia-quilt"], art: "/_a/foraminifera-shell.ace853acaf.webp", w: 640, h: 681 }, { id: "testate-amoeba", name: "Testate Amoeba", zh: "\u6709\u58F3\u53D8\u5F62\u866B", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "atp", resZh: "ATP", rate: 6.9, recipe: { parents: [{ id: "clay-replicator", copies: 3 }, { id: "endolith", copies: 3 }], cost: { dna: 11e3 } }, usedBy: ["charnia-frond"], art: "/_a/testate-amoeba.c2278f702c.webp", w: 640, h: 700 }, { id: "slime-mold-web", name: "Slime Mold Web", zh: "\u9ECF\u83CC\u7F51\u7EDC", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "balanced", traitZh: "\u5747\u8861", res: "atp", resZh: "ATP", rate: 6, recipe: { parents: [{ id: "endolith", copies: 3 }, { id: "panspermia-spore", copies: 3 }], cost: { dna: 11e3 } }, usedBy: ["charnia-frond", "kimberella"], art: "/_a/slime-mold-web.52fe41b46b.webp", w: 640, h: 700 }, { id: "choanoflagellate", name: "Choanoflagellate", zh: "\u9886\u97AD\u6BDB\u866B", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "atp", resZh: "ATP", rate: 4.5, recipe: { parents: [{ id: "panspermia-spore", copies: 3 }, { id: "deinococcus-shield", copies: 3 }], cost: { dna: 11e3 } }, usedBy: ["kimberella", "mycelium-web"], art: "/_a/choanoflagellate.74fb0b87c7.webp", w: 640, h: 700 }, { id: "yeast-bud", name: "Yeast Bud", zh: "\u9175\u6BCD\u82BD", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "atp", resZh: "ATP", rate: 4.5, recipe: { parents: [{ id: "deinococcus-shield", copies: 3 }, { id: "comet-microbe", copies: 3 }], cost: { dna: 11e3 } }, usedBy: ["mycelium-web", "glowing-nematode"], art: "/_a/yeast-bud.53539f6d05.webp", w: 640, h: 677 }, { id: "stentor-trumpet", name: "Stentor Trumpet", zh: "\u5587\u53ED\u866B", stage: 3, era: "eukaryote", eraZh: "\u771F\u6838\u7EC6\u80DE", rarity: "SR", rarityZh: "\u7A00\u6709", color: "#2196f3", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "atp", resZh: "ATP", rate: 8.1, recipe: { parents: [{ id: "comet-microbe", copies: 3 }, { id: "archaea-nomad", copies: 3 }], cost: { dna: 11e3 } }, usedBy: ["glowing-nematode"], art: "/_a/stentor-trumpet.cfbe0892c0.webp", w: 640, h: 700 }, { id: "volvox-sphere", name: "Volvox Sphere", zh: "\u56E2\u85FB", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 25.3, recipe: { parents: [{ id: "chloroplast-cell", copies: 3 }, { id: "green-alga", copies: 3 }], cost: { atp: 75e3 } }, usedBy: ["crinoid-lily"], art: "/_a/volvox-sphere.8ba6166b6b.webp", w: 640, h: 655 }, { id: "kelp-frond", name: "Kelp Frond", zh: "\u6D77\u5E26\u53F6", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 19.8, recipe: { parents: [{ id: "green-alga", copies: 3 }, { id: "euglena", copies: 3 }], cost: { atp: 75e3 } }, usedBy: ["crinoid-lily", "kelpwyrm"], art: "/_a/kelp-frond.13d2febbd5.webp", w: 640, h: 700 }, { id: "lichen-crust", name: "Lichen Crust", zh: "\u5730\u8863", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "balanced", traitZh: "\u5747\u8861", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 22, recipe: { parents: [{ id: "euglena", copies: 3 }, { id: "mitochondrion-engine", copies: 3 }], cost: { atp: 75e3 } }, usedBy: ["kelpwyrm", "electric-ray"], art: "/_a/lichen-crust.cd26382de5.webp", w: 640, h: 700 }, { id: "comb-jelly", name: "Comb Jelly", zh: "\u6809\u6C34\u6BCD", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 16.5, recipe: { parents: [{ id: "mitochondrion-engine", copies: 3 }, { id: "paramecium-dart", copies: 3 }], cost: { atp: 75e3 } }, usedBy: ["electric-ray"], art: "/_a/comb-jelly.039ac67dc7.webp", w: 640, h: 700 }, { id: "hydra", name: "Hydra", zh: "\u6C34\u8785", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 19.8, recipe: { parents: [{ id: "dinoflagellate-spark", copies: 3 }, { id: "amoeba", copies: 3 }], cost: { atp: 75e3 } }, usedBy: ["lantern-jellyfish"], art: "/_a/hydra.c1a546f069.webp", w: 640, h: 700 }, { id: "rotifer-wheel", name: "Rotifer Wheel", zh: "\u8F6E\u866B", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "balanced", traitZh: "\u5747\u8861", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 22, recipe: { parents: [{ id: "amoeba", copies: 3 }, { id: "diatom", copies: 3 }], cost: { atp: 75e3 } }, usedBy: ["lantern-jellyfish", "nautilus"], art: "/_a/rotifer-wheel.194ad6a5b9.webp", w: 640, h: 700 }, { id: "sea-sponge", name: "Sea Sponge", zh: "\u6D77\u7EF5", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 25.3, recipe: { parents: [{ id: "diatom", copies: 3 }, { id: "vorticella-bell", copies: 3 }], cost: { atp: 75e3 } }, usedBy: ["nautilus", "coelacanth"], art: "/_a/sea-sponge.2d935ca3bb.webp", w: 640, h: 700 }, { id: "placozoan-disk", name: "Placozoan Disk", zh: "\u6241\u76D8\u52A8\u7269", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 29.7, recipe: { parents: [{ id: "vorticella-bell", copies: 3 }, { id: "red-alga-ember", copies: 3 }], cost: { atp: 75e3 } }, usedBy: ["coelacanth"], art: "/_a/placozoan-disk.424e335420.webp", w: 640, h: 655 }, { id: "sea-pen", name: "Sea Pen", zh: "\u6D77\u9CC3", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 16.5, recipe: { parents: [{ id: "nucleus-forge", copies: 3 }, { id: "furnace-ciliate", copies: 3 }], cost: { atp: 75e3 } }, usedBy: ["anomalocaris"], art: "/_a/sea-pen.720c96c30a.webp", w: 640, h: 853 }, { id: "fire-coral-polyp", name: "Fire Coral Polyp", zh: "\u706B\u73CA\u745A", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 29.7, recipe: { parents: [{ id: "furnace-ciliate", copies: 3 }, { id: "radiolarian-lattice", copies: 3 }], cost: { atp: 75e3 } }, usedBy: ["anomalocaris", "sea-scorpion"], art: "/_a/fire-coral-polyp.774ced3fc2.webp", w: 640, h: 700 }, { id: "ember-flatworm", name: "Ember Flatworm", zh: "\u706B\u7130\u6241\u866B", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 29.7, recipe: { parents: [{ id: "radiolarian-lattice", copies: 3 }, { id: "coccolithophore", copies: 3 }], cost: { atp: 75e3 } }, usedBy: ["sea-scorpion", "trilobite"], art: "/_a/ember-flatworm.d299718723.webp", w: 640, h: 700 }, { id: "dickinsonia-quilt", name: "Dickinsonia Quilt", zh: "\u72C4\u66F4\u900A\u6C34\u6BCD", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 29.7, recipe: { parents: [{ id: "coccolithophore", copies: 3 }, { id: "foraminifera-shell", copies: 3 }], cost: { atp: 75e3 } }, usedBy: ["trilobite"], art: "/_a/dickinsonia-quilt.ae565bf2fe.webp", w: 640, h: 700 }, { id: "charnia-frond", name: "Charnia Frond", zh: "\u6070\u5C3C\u866B", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 19.8, recipe: { parents: [{ id: "testate-amoeba", copies: 3 }, { id: "slime-mold-web", copies: 3 }], cost: { atp: 75e3 } }, usedBy: ["ammonite"], art: "/_a/charnia-frond.3ea11d8166.webp", w: 640, h: 700 }, { id: "kimberella", name: "Kimberella", zh: "\u91D1\u4F2F\u62C9\u866B", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 16.5, recipe: { parents: [{ id: "slime-mold-web", copies: 3 }, { id: "choanoflagellate", copies: 3 }], cost: { atp: 75e3 } }, usedBy: ["ammonite", "opabinia"], art: "/_a/kimberella.5ac675c579.webp", w: 640, h: 427 }, { id: "mycelium-web", name: "Mycelium Web", zh: "\u83CC\u4E1D\u7F51\u7EDC", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 25.3, recipe: { parents: [{ id: "choanoflagellate", copies: 3 }, { id: "yeast-bud", copies: 3 }], cost: { atp: 75e3 } }, usedBy: ["opabinia", "hallucigenia"], art: "/_a/mycelium-web.686e9c1a83.webp", w: 640, h: 700 }, { id: "glowing-nematode", name: "Glowing Nematode", zh: "\u53D1\u5149\u7EBF\u866B", stage: 4, era: "multicell", eraZh: "\u591A\u7EC6\u80DE", rarity: "SSR", rarityZh: "\u53F2\u8BD7", color: "#9c27b0", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "biomass", resZh: "\u751F\u7269\u8D28", rate: 16.5, recipe: { parents: [{ id: "yeast-bud", copies: 3 }, { id: "stentor-trumpet", copies: 3 }], cost: { atp: 75e3 } }, usedBy: ["hallucigenia"], art: "/_a/glowing-nematode.3df1f6cc62.webp", w: 640, h: 700 }, { id: "crinoid-lily", name: "Crinoid Lily", zh: "\u6D77\u767E\u5408", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "balanced", traitZh: "\u5747\u8861", res: "nutrient", resZh: "\u517B\u5206", rate: 80, recipe: { parents: [{ id: "volvox-sphere", copies: 3 }, { id: "kelp-frond", copies: 3 }], cost: { biomass: 55e4 } }, usedBy: ["canopy-titan"], art: "/_a/crinoid-lily.bcbc034f04.webp", w: 640, h: 700 }, { id: "kelpwyrm", name: "Kelpwyrm", zh: "\u5DE8\u85FB\u6D77\u86C7", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "nutrient", resZh: "\u517B\u5206", rate: 72, recipe: { parents: [{ id: "kelp-frond", copies: 3 }, { id: "lichen-crust", copies: 3 }], cost: { biomass: 55e4 } }, usedBy: ["canopy-titan", "meganeura"], art: "/_a/kelpwyrm.448e672da3.webp", w: 640, h: 700 }, { id: "electric-ray", name: "Electric Ray", zh: "\u7535\u9CD0", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "nutrient", resZh: "\u517B\u5206", rate: 72, recipe: { parents: [{ id: "lichen-crust", copies: 3 }, { id: "comb-jelly", copies: 3 }], cost: { biomass: 55e4 } }, usedBy: ["meganeura", "thunder-raptor"], art: "/_a/electric-ray.d0b209d97f.webp", w: 640, h: 700 }, { id: "lantern-jellyfish", name: "Lantern Jellyfish", zh: "\u706F\u7B3C\u6C34\u6BCD", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "nutrient", resZh: "\u517B\u5206", rate: 92, recipe: { parents: [{ id: "hydra", copies: 3 }, { id: "rotifer-wheel", copies: 3 }], cost: { biomass: 55e4 } }, usedBy: ["thunder-raptor"], art: "/_a/lantern-jellyfish.7473c525ba.webp", w: 640, h: 674 }, { id: "nautilus", name: "Nautilus", zh: "\u9E66\u9E49\u87BA", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "nutrient", resZh: "\u517B\u5206", rate: 92, recipe: { parents: [{ id: "rotifer-wheel", copies: 3 }, { id: "sea-sponge", copies: 3 }], cost: { biomass: 55e4 } }, usedBy: ["tiktaalik"], art: "/_a/nautilus.ffdc4ddedf.webp", w: 640, h: 681 }, { id: "coelacanth", name: "Coelacanth", zh: "\u8154\u68D8\u9C7C", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "balanced", traitZh: "\u5747\u8861", res: "nutrient", resZh: "\u517B\u5206", rate: 80, recipe: { parents: [{ id: "sea-sponge", copies: 3 }, { id: "placozoan-disk", copies: 3 }], cost: { biomass: 55e4 } }, usedBy: ["tiktaalik", "dimetrodon"], art: "/_a/coelacanth.b3b0b97ff9.webp", w: 640, h: 681 }, { id: "anomalocaris", name: "Anomalocaris", zh: "\u5947\u867E", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "nutrient", resZh: "\u517B\u5206", rate: 108, recipe: { parents: [{ id: "sea-pen", copies: 3 }, { id: "fire-coral-polyp", copies: 3 }], cost: { biomass: 55e4 } }, usedBy: ["dimetrodon", "sabertooth"], art: "/_a/anomalocaris.83707d436a.webp", w: 640, h: 700 }, { id: "sea-scorpion", name: "Sea Scorpion", zh: "\u677F\u8DB3\u9C8E", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "nutrient", resZh: "\u517B\u5206", rate: 108, recipe: { parents: [{ id: "fire-coral-polyp", copies: 3 }, { id: "ember-flatworm", copies: 3 }], cost: { biomass: 55e4 } }, usedBy: ["sabertooth"], art: "/_a/sea-scorpion.5393a88aa9.webp", w: 640, h: 700 }, { id: "trilobite", name: "Trilobite", zh: "\u4E09\u53F6\u866B", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "nutrient", resZh: "\u517B\u5206", rate: 60, recipe: { parents: [{ id: "ember-flatworm", copies: 3 }, { id: "dickinsonia-quilt", copies: 3 }], cost: { biomass: 55e4 } }, usedBy: ["shieldhorn"], art: "/_a/trilobite.c89046e539.webp", w: 640, h: 700 }, { id: "ammonite", name: "Ammonite", zh: "\u83CA\u77F3", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "nutrient", resZh: "\u517B\u5206", rate: 108, recipe: { parents: [{ id: "charnia-frond", copies: 3 }, { id: "kimberella", copies: 3 }], cost: { biomass: 55e4 } }, usedBy: ["shieldhorn", "archaeopteryx"], art: "/_a/ammonite.4dfafcaad7.webp", w: 640, h: 679 }, { id: "opabinia", name: "Opabinia", zh: "\u6B27\u5DF4\u5BBE\u6D77\u874E", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "nutrient", resZh: "\u517B\u5206", rate: 92, recipe: { parents: [{ id: "kimberella", copies: 3 }, { id: "mycelium-web", copies: 3 }], cost: { biomass: 55e4 } }, usedBy: ["archaeopteryx", "starwing-pterosaur"], art: "/_a/opabinia.cc2869f5a8.webp", w: 640, h: 700 }, { id: "hallucigenia", name: "Hallucigenia", zh: "\u602A\u8BDE\u866B", stage: 5, era: "ocean", eraZh: "\u8FDC\u53E4\u6D77\u6D0B", rarity: "UR", rarityZh: "\u4F20\u8BF4", color: "#ff9800", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "nutrient", resZh: "\u517B\u5206", rate: 72, recipe: { parents: [{ id: "mycelium-web", copies: 3 }, { id: "glowing-nematode", copies: 3 }], cost: { biomass: 55e4 } }, usedBy: ["starwing-pterosaur"], art: "/_a/hallucigenia.924919fd11.webp", w: 640, h: 700 }, { id: "canopy-titan", name: "Canopy Titan", zh: "\u5DE8\u51A0\u8725\u811A\u9F99", stage: 6, era: "land", eraZh: "\u767B\u9646", rarity: "LR", rarityZh: "\u795E\u8BDD", color: "#f44336", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "food", resZh: "\u98DF\u7269", rate: 270, recipe: { parents: [{ id: "crinoid-lily", copies: 2 }, { id: "kelpwyrm", copies: 2 }], cost: { nutrient: 42e5 } }, usedBy: ["grove-druids"], art: "/_a/canopy-titan.232280ceec.webp", w: 640, h: 700 }, { id: "meganeura", name: "Meganeura", zh: "\u5DE8\u8109\u873B\u8713", stage: 6, era: "land", eraZh: "\u767B\u9646", rarity: "LR", rarityZh: "\u795E\u8BDD", color: "#f44336", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "balanced", traitZh: "\u5747\u8861", res: "food", resZh: "\u98DF\u7269", rate: 300, recipe: { parents: [{ id: "kelpwyrm", copies: 2 }, { id: "electric-ray", copies: 2 }], cost: { nutrient: 42e5 } }, usedBy: ["grove-druids", "storm-callers"], art: "/_a/meganeura.efa5b3dc9a.webp", w: 640, h: 700 }, { id: "thunder-raptor", name: "Thunder Raptor", zh: "\u96F7\u9706\u8FC5\u731B\u9F99", stage: 6, era: "land", eraZh: "\u767B\u9646", rarity: "LR", rarityZh: "\u795E\u8BDD", color: "#f44336", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "food", resZh: "\u98DF\u7269", rate: 405, recipe: { parents: [{ id: "electric-ray", copies: 2 }, { id: "lantern-jellyfish", copies: 2 }], cost: { nutrient: 42e5 } }, usedBy: ["storm-callers"], art: "/_a/thunder-raptor.0fcd861095.webp", w: 640, h: 700 }, { id: "tiktaalik", name: "Tiktaalik", zh: "\u63D0\u5854\u5229\u514B\u9C7C", stage: 6, era: "land", eraZh: "\u767B\u9646", rarity: "LR", rarityZh: "\u795E\u8BDD", color: "#f44336", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "food", resZh: "\u98DF\u7269", rate: 270, recipe: { parents: [{ id: "nautilus", copies: 2 }, { id: "coelacanth", copies: 2 }], cost: { nutrient: 42e5 } }, usedBy: ["reef-nomads"], art: "/_a/tiktaalik.bf1c8a8120.webp", w: 640, h: 700 }, { id: "dimetrodon", name: "Dimetrodon", zh: "\u5F02\u9F7F\u9F99", stage: 6, era: "land", eraZh: "\u767B\u9646", rarity: "LR", rarityZh: "\u795E\u8BDD", color: "#f44336", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "food", resZh: "\u98DF\u7269", rate: 345, recipe: { parents: [{ id: "coelacanth", copies: 2 }, { id: "anomalocaris", copies: 2 }], cost: { nutrient: 42e5 } }, usedBy: ["reef-nomads", "fire-keepers"], art: "/_a/dimetrodon.5ea829b6a9.webp", w: 640, h: 427 }, { id: "sabertooth", name: "Sabertooth", zh: "\u5251\u9F7F\u864E", stage: 6, era: "land", eraZh: "\u767B\u9646", rarity: "LR", rarityZh: "\u795E\u8BDD", color: "#f44336", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "food", resZh: "\u98DF\u7269", rate: 225, recipe: { parents: [{ id: "anomalocaris", copies: 2 }, { id: "sea-scorpion", copies: 2 }], cost: { nutrient: 42e5 } }, usedBy: ["fire-keepers"], art: "/_a/sabertooth.932868e215.webp", w: 640, h: 700 }, { id: "shieldhorn", name: "Shieldhorn", zh: "\u76FE\u89D2\u9F99", stage: 6, era: "land", eraZh: "\u767B\u9646", rarity: "LR", rarityZh: "\u795E\u8BDD", color: "#f44336", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "balanced", traitZh: "\u5747\u8861", res: "food", resZh: "\u98DF\u7269", rate: 300, recipe: { parents: [{ id: "trilobite", copies: 2 }, { id: "ammonite", copies: 2 }], cost: { nutrient: 42e5 } }, usedBy: ["stone-builders"], art: "/_a/shieldhorn.91a9e1d9ce.webp", w: 640, h: 661 }, { id: "archaeopteryx", name: "Archaeopteryx", zh: "\u59CB\u7956\u9E1F", stage: 6, era: "land", eraZh: "\u767B\u9646", rarity: "LR", rarityZh: "\u795E\u8BDD", color: "#f44336", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "food", resZh: "\u98DF\u7269", rate: 345, recipe: { parents: [{ id: "ammonite", copies: 2 }, { id: "opabinia", copies: 2 }], cost: { nutrient: 42e5 } }, usedBy: ["stone-builders", "star-watchers"], art: "/_a/archaeopteryx.56f8756a6d.webp", w: 640, h: 679 }, { id: "starwing-pterosaur", name: "Starwing Pterosaur", zh: "\u661F\u7FFC\u7FFC\u9F99", stage: 6, era: "land", eraZh: "\u767B\u9646", rarity: "LR", rarityZh: "\u795E\u8BDD", color: "#f44336", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "food", resZh: "\u98DF\u7269", rate: 270, recipe: { parents: [{ id: "opabinia", copies: 2 }, { id: "hallucigenia", copies: 2 }], cost: { nutrient: 42e5 } }, usedBy: ["star-watchers"], art: "/_a/starwing-pterosaur.7823fe87d6.webp", w: 640, h: 700 }, { id: "grove-druids", name: "Grove Druids", zh: "\u6797\u8BED\u5FB7\u9C81\u4F0A", stage: 7, era: "tribe", eraZh: "\u667A\u6167\u90E8\u843D", rarity: "AR", rarityZh: "\u8FDC\u53E4", color: "#e91e63", aff: ["verdant"], affZh: ["\u751F\u673A"], trait: "balanced", traitZh: "\u5747\u8861", res: "knowledge", resZh: "\u77E5\u8BC6", rate: 1100, recipe: { parents: [{ id: "canopy-titan", copies: 2 }, { id: "meganeura", copies: 2 }], cost: { food: 36e6 } }, usedBy: ["arcology-garden"], art: "/_a/grove-druids.5ed5008926.webp", w: 640, h: 700 }, { id: "storm-callers", name: "Storm Callers", zh: "\u5524\u96F7\u90E8\u65CF", stage: 7, era: "tribe", eraZh: "\u667A\u6167\u90E8\u843D", rarity: "AR", rarityZh: "\u8FDC\u53E4", color: "#e91e63", aff: ["spark"], affZh: ["\u96F7\u7535"], trait: "sluggish", traitZh: "\u8FDF\u7F13", res: "knowledge", resZh: "\u77E5\u8BC6", rate: 825, recipe: { parents: [{ id: "meganeura", copies: 2 }, { id: "thunder-raptor", copies: 2 }], cost: { food: 36e6 } }, usedBy: ["arcology-garden", "lightning-empire"], art: "/_a/storm-callers.2d91b2a757.webp", w: 640, h: 700 }, { id: "reef-nomads", name: "Reef Nomads", zh: "\u73CA\u745A\u6E38\u6C11", stage: 7, era: "tribe", eraZh: "\u667A\u6167\u90E8\u843D", rarity: "AR", rarityZh: "\u8FDC\u53E4", color: "#e91e63", aff: ["tide"], affZh: ["\u6F6E\u6C50"], trait: "balanced", traitZh: "\u5747\u8861", res: "knowledge", resZh: "\u77E5\u8BC6", rate: 1100, recipe: { parents: [{ id: "tiktaalik", copies: 2 }, { id: "dimetrodon", copies: 2 }], cost: { food: 36e6 } }, usedBy: ["lightning-empire"], art: "/_a/reef-nomads.9ae1cd5e94.webp", w: 640, h: 700 }, { id: "fire-keepers", name: "Fire Keepers", zh: "\u5B88\u706B\u8005", stage: 7, era: "tribe", eraZh: "\u667A\u6167\u90E8\u843D", rarity: "AR", rarityZh: "\u8FDC\u53E4", color: "#e91e63", aff: ["ember"], affZh: ["\u7194\u706B"], trait: "balanced", traitZh: "\u5747\u8861", res: "knowledge", resZh: "\u77E5\u8BC6", rate: 1100, recipe: { parents: [{ id: "dimetrodon", copies: 2 }, { id: "sabertooth", copies: 2 }], cost: { food: 36e6 } }, usedBy: ["crystal-metropolis"], art: "/_a/fire-keepers.e15aebde6a.webp", w: 640, h: 700 }, { id: "stone-builders", name: "Stone Builders", zh: "\u5DE8\u77F3\u5EFA\u9020\u8005", stage: 7, era: "tribe", eraZh: "\u667A\u6167\u90E8\u843D", rarity: "AR", rarityZh: "\u8FDC\u53E4", color: "#e91e63", aff: ["stone"], affZh: ["\u6676\u5CA9"], trait: "prolific", traitZh: "\u591A\u4EA7", res: "knowledge", resZh: "\u77E5\u8BC6", rate: 1485, recipe: { parents: [{ id: "shieldhorn", copies: 2 }, { id: "archaeopteryx", copies: 2 }], cost: { food: 36e6 } }, usedBy: ["crystal-metropolis", "observatory-state"], art: "/_a/stone-builders.207f566a7d.webp", w: 640, h: 700 }, { id: "star-watchers", name: "Star Watchers", zh: "\u89C2\u661F\u8005", stage: 7, era: "tribe", eraZh: "\u667A\u6167\u90E8\u843D", rarity: "AR", rarityZh: "\u8FDC\u53E4", color: "#e91e63", aff: ["astral"], affZh: ["\u661F\u8F89"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "knowledge", resZh: "\u77E5\u8BC6", rate: 1265, recipe: { parents: [{ id: "archaeopteryx", copies: 2 }, { id: "starwing-pterosaur", copies: 2 }], cost: { food: 36e6 } }, usedBy: ["observatory-state"], art: "/_a/star-watchers.6d525a3360.webp", w: 640, h: 700 }, { id: "arcology-garden", name: "Arcology Garden", zh: "\u751F\u6001\u7A79\u9876\u57CE", stage: 8, era: "civ", eraZh: "\u6587\u660E", rarity: "GR", rarityZh: "\u521B\u4E16", color: "#00e5ff", aff: ["verdant", "tide"], affZh: ["\u751F\u673A", "\u6F6E\u6C50"], trait: "balanced", traitZh: "\u5747\u8861", res: "energy", resZh: "\u80FD\u91CF", rate: 4e3, recipe: { parents: [{ id: "grove-druids", copies: 2 }, { id: "storm-callers", copies: 2 }], cost: { knowledge: 32e7 } }, usedBy: ["galactic-ark"], art: "/_a/arcology-garden.e0d6b57004.webp", w: 640, h: 360 }, { id: "lightning-empire", name: "Lightning Empire", zh: "\u96F7\u9706\u5E1D\u56FD", stage: 8, era: "civ", eraZh: "\u6587\u660E", rarity: "GR", rarityZh: "\u521B\u4E16", color: "#00e5ff", aff: ["spark", "ember"], affZh: ["\u96F7\u7535", "\u7194\u706B"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "energy", resZh: "\u80FD\u91CF", rate: 3600, recipe: { parents: [{ id: "storm-callers", copies: 2 }, { id: "reef-nomads", copies: 2 }], cost: { knowledge: 32e7 } }, usedBy: ["galactic-ark"], art: "/_a/lightning-empire.46c26a7320.webp", w: 640, h: 360 }, { id: "crystal-metropolis", name: "Crystal Metropolis", zh: "\u6676\u7C07\u90FD\u5E02", stage: 8, era: "civ", eraZh: "\u6587\u660E", rarity: "GR", rarityZh: "\u521B\u4E16", color: "#00e5ff", aff: ["stone", "verdant"], affZh: ["\u6676\u5CA9", "\u751F\u673A"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "energy", resZh: "\u80FD\u91CF", rate: 4600, recipe: { parents: [{ id: "fire-keepers", copies: 2 }, { id: "stone-builders", copies: 2 }], cost: { knowledge: 32e7 } }, usedBy: ["dyson-swarm"], art: "/_a/crystal-metropolis.20253b929c.webp", w: 640, h: 360 }, { id: "observatory-state", name: "Observatory State", zh: "\u5929\u6587\u57CE\u90A6", stage: 8, era: "civ", eraZh: "\u6587\u660E", rarity: "GR", rarityZh: "\u521B\u4E16", color: "#00e5ff", aff: ["astral", "tide"], affZh: ["\u661F\u8F89", "\u6F6E\u6C50"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "energy", resZh: "\u80FD\u91CF", rate: 3600, recipe: { parents: [{ id: "stone-builders", copies: 2 }, { id: "star-watchers", copies: 2 }], cost: { knowledge: 32e7 } }, usedBy: ["dyson-swarm"], art: "/_a/observatory-state.9fd28e590b.webp", w: 640, h: 360 }, { id: "dyson-swarm", name: "Dyson Swarm", zh: "\u6234\u68EE\u4E91", stage: 9, era: "stellar", eraZh: "\u661F\u9645", rarity: "XR", rarityZh: "\u661F\u8FB0", color: "#b388ff", aff: ["spark", "ember", "stone"], affZh: ["\u96F7\u7535", "\u7194\u706B", "\u6676\u5CA9"], trait: "vigorous", traitZh: "\u65FA\u76DB", res: "stardust", resZh: "\u661F\u5C18", rate: 17250, recipe: { parents: [{ id: "crystal-metropolis", copies: 2 }, { id: "observatory-state", copies: 2 }], cost: { energy: 28e8 } }, usedBy: ["the-first-spark"], art: "/_a/dyson-swarm.6b1764e28b.webp", w: 640, h: 700 }, { id: "galactic-ark", name: "Galactic Ark", zh: "\u661F\u6CB3\u65B9\u821F", stage: 9, era: "stellar", eraZh: "\u661F\u9645", rarity: "XR", rarityZh: "\u661F\u8FB0", color: "#b388ff", aff: ["verdant", "tide", "astral"], affZh: ["\u751F\u673A", "\u6F6E\u6C50", "\u661F\u8F89"], trait: "steady", traitZh: "\u7A33\u5B9A", res: "stardust", resZh: "\u661F\u5C18", rate: 13500, recipe: { parents: [{ id: "arcology-garden", copies: 2 }, { id: "lightning-empire", copies: 2 }], cost: { energy: 28e8 } }, usedBy: ["the-first-spark"], art: "/_a/galactic-ark.72e1a6246b.webp", w: 640, h: 427 }, { id: "the-first-spark", name: "The First Spark", zh: "\u6700\u521D\u7684\u706B\u82B1", stage: 10, era: "singularity", eraZh: "\u5947\u70B9", rarity: "SG", rarityZh: "\u5947\u70B9", color: "#ffffff", aff: ["verdant", "spark", "tide", "ember", "stone", "astral"], affZh: ["\u751F\u673A", "\u96F7\u7535", "\u6F6E\u6C50", "\u7194\u706B", "\u6676\u5CA9", "\u661F\u8F89"], trait: "balanced", traitZh: "\u5747\u8861", res: "stardust", resZh: "\u661F\u5C18", rate: 6e4, recipe: { parents: [{ id: "galactic-ark", copies: 1 }, { id: "dyson-swarm", copies: 1 }], cost: { stardust: 24e9 } }, usedBy: [], art: "/_a/the-first-spark.bfd8466a3c.webp", w: 640, h: 700 }], cover: "/_a/card-evolution-cover.406cecdfa8.png" };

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
        { count: 2, summary: "\u96F7\u7535\u76F8\u90BB\u683C +25% \xB7 \u50AC\u5316 \xD71.5", sparkAdj: 0.25, catalyzeMult: 1.5, freeSpeed: 0 },
        { count: 4, summary: "\u96F7\u7535\u76F8\u90BB\u683C +55% \xB7 \u50AC\u5316 \xD72 \xB7 \u514D\u8D39\u5305\u51B7\u5374\u52A0\u901F 25%", sparkAdj: 0.55, catalyzeMult: 2, freeSpeed: 0.25 },
        { count: 6, summary: "\u96F7\u7535\u76F8\u90BB\u683C +95% \xB7 \u50AC\u5316 \xD73 \xB7 \u514D\u8D39\u5305\u51B7\u5374\u52A0\u901F 50%", sparkAdj: 0.95, catalyzeMult: 3, freeSpeed: 0.5 }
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
        { count: 2, summary: "\u5408\u6210\u8017\u6750 -10% \xB7 \u5F00\u5305\u53D8\u4F53\u51FA\u7387 \xD71.35", synthDiscount: 0.1, variantMult: 1.35, preserveParentChance: 0 },
        { count: 4, summary: "\u5408\u6210\u8017\u6750 -20% \xB7 \u5F00\u5305\u53D8\u4F53\u51FA\u7387 \xD71.85", synthDiscount: 0.2, variantMult: 1.85, preserveParentChance: 0 },
        { count: 6, summary: "\u5408\u6210\u8017\u6750 -30% \xB7 \u53D8\u4F53 \xD72.35 \xB7 12% \u5408\u6210\u514D\u8017\u4EB2\u4EE3", synthDiscount: 0.3, variantMult: 2.35, preserveParentChance: 0.12 }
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
        { count: 2, summary: "\u5408\u6210 10% \u89E6\u53D1\u300C\u7EF4\u5EA6\u53CC\u4EA7 \xD72\u300D", astralDouble: 0.1, astralOverflow: 0 },
        { count: 4, summary: "\u5408\u6210 18% \u53CC\u4EA7 \xB7 \u5168\u76D8 8% \u6EA2\u6D41\u81F3\u9AD8\u9636\u8D44\u6E90", astralDouble: 0.18, astralOverflow: 0.08 },
        { count: 6, summary: "\u5408\u6210 28% \u53CC\u4EA7 \xB7 \u5168\u76D8 16% \u6EA2\u6D41\u81F3\u9AD8\u9636\u8D44\u6E90", astralDouble: 0.28, astralOverflow: 0.16 }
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

  // endgame.js
  function getDailyPackMultiplier(paidCountToday, freeQuota = 4) {
    let n = Math.max(0, Math.floor(Number(paidCountToday) || 0)), q = Math.max(1, Math.floor(Number(freeQuota) || 4));
    return n < q ? 1 : Math.min(12, Math.pow(1.18, n - q + 1));
  }
  function computeBatchPackCost(baseCostObj, paidCountToday, batchCount = 1, freeQuota = 4) {
    let cnt = Math.max(1, Math.floor(Number(batchCount) || 1)), start = Math.max(0, Math.floor(Number(paidCountToday) || 0)), totals = {};
    for (let [res, raw] of Object.entries(baseCostObj || {})) {
      let sum = 0;
      for (let i = 0; i < cnt; i++) {
        let m = getDailyPackMultiplier(start + i, freeQuota);
        sum += Math.max(1, Math.round(raw * m));
      }
      totals[res] = sum;
    }
    return totals;
  }
  var ERA_GATES = {
    6: {
      stage: 6,
      bossId: "permian_volcano",
      bossName: "\u4E8C\u53E0\u7EAA\u5927\u706B\u5C71",
      minDiscovered: 42
    },
    7: {
      stage: 7,
      bossId: "cretaceous_impact",
      bossName: "\u767D\u57A9\u7EAA\u5C0F\u884C\u661F",
      prevStage: 6,
      minPrevStageSpecies: 4
    },
    8: {
      stage: 8,
      bossId: "dyson_entropy",
      bossName: "\u6234\u68EE\u71B5\u589E\u98CE\u66B4",
      prevStage: 7,
      minPrevStageSpecies: 4
    },
    9: {
      stage: 9,
      prevStage: 8,
      minPrevStageSpecies: 4,
      minDiscovered: 75
    },
    10: {
      stage: 10,
      bossId: "cosmic_heat_death",
      bossName: "\u5B87\u5B99\u70ED\u5BC2\u5947\u70B9",
      prevStage: 9,
      minPrevStageSpecies: 2,
      minDiscovered: 85
    }
  };
  function evaluateEraGate(stage, ctx2 = {}) {
    let gate = ERA_GATES[stage];
    if (!gate) return { ok: !0, requirements: [] };
    let clearedBosses = new Set(ctx2.clearedBosses || []), discovered = Math.max(0, Number(ctx2.discovered) || 0), byStage = ctx2.byStage || {}, requirements = [];
    if (gate.bossId) {
      let ok = clearedBosses.has(gate.bossId);
      requirements.push({
        type: "boss",
        bossId: gate.bossId,
        label: `\u51FB\u8D25\u706D\u7EDD Boss\u300C${gate.bossName}\u300D`,
        ok,
        progress: ok ? "\u5DF2\u5B8C\u6210" : "\u672A\u51FB\u8D25"
      });
    }
    if (gate.prevStage && gate.minPrevStageSpecies) {
      let have = byStage[gate.prevStage]?.discovered || 0, need = gate.minPrevStageSpecies;
      requirements.push({
        type: "stage_species",
        stage: gate.prevStage,
        label: `\u6536\u96C6\u7B2C ${gate.prevStage} \u9636\u7269\u79CD \u2265 ${need} \u79CD`,
        ok: have >= need,
        progress: `${Math.min(need, have)} / ${need}`
      });
    }
    if (gate.minDiscovered) {
      let need = gate.minDiscovered;
      requirements.push({
        type: "discovered",
        label: `\u603B\u56FE\u9274\u6536\u96C6 \u2265 ${need} \u79CD`,
        ok: discovered >= need,
        progress: `${Math.min(need, discovered)} / ${need}`
      });
    }
    return {
      ok: requirements.every((r) => r.ok),
      requirements
    };
  }
  var INCUBATION_SEC_BY_STAGE = {
    5: 600,
    // 10m
    6: 1500,
    // 25m
    7: 3600,
    // 1h
    8: 7200,
    // 2h
    9: 16200,
    // 4.5h
    10: 28800
    // 8h
  }, BASE_INCUBATION_SLOTS = 1, MAX_INCUBATION_SLOTS = 4, MAX_INCUBATION_SPEED_MULT = 2;
  function getIncubationBaseSec(stage) {
    return INCUBATION_SEC_BY_STAGE[stage] || 0;
  }
  var MAX_CARD_STAR = 5, STAR_COPY_COSTS_NORMAL = [0, 3, 6, 12, 20], STAR_COPY_COSTS_HIGH = [0, 1, 2, 3, 5], STAR_RES_MULT = [0, 180, 750, 3200, 14e3], MAX_STAR_AFF_AURA = 0.3;
  function getStarCopyCost(stage, currentStar) {
    let s = Math.max(1, Math.min(MAX_CARD_STAR - 1, Math.floor(currentStar) || 1));
    return stage >= 7 ? STAR_COPY_COSTS_HIGH[s] : STAR_COPY_COSTS_NORMAL[s];
  }
  function getStarResCost(tierBase, currentStar, starDiscount = 0) {
    let s = Math.max(1, Math.min(MAX_CARD_STAR - 1, Math.floor(currentStar) || 1)), raw = Math.max(20, Math.round((Number(tierBase) || 0.4) * STAR_RES_MULT[s])), disc = Math.max(0, Math.min(0.45, Number(starDiscount) || 0));
    return Math.max(10, Math.round(raw * (1 - disc)));
  }
  function getStarProdMult(star, extraPerStar = 0) {
    return 1 + (Math.max(1, Math.min(MAX_CARD_STAR, Math.floor(star) || 1)) - 1) * (0.25 + (Number(extraPerStar) || 0));
  }
  function getStarCombatMult(star) {
    return 1 + (Math.max(1, Math.min(MAX_CARD_STAR, Math.floor(star) || 1)) - 1) * 0.22;
  }
  var CODEX_MASTERY_TOTAL = 488, VARIANT_BITS = { normal: 1, shiny: 2, mutant: 4, primal: 8 };
  function encodeCodexBitmask(cardsObj = {}, cardList = [], prevHex = "") {
    let prev = typeof prevHex == "string" ? prevHex : "", hex = "";
    for (let i = 0; i < cardList.length; i++) {
      let id = cardList[i].id, prevNib = i < prev.length && parseInt(prev[i], 16) || 0, e = cardsObj?.[id], nib = prevNib;
      e && (((e.normal || 0) > 0 || e.discovered) && (nib |= VARIANT_BITS.normal), (e.shiny || 0) > 0 && (nib |= VARIANT_BITS.shiny), (e.mutant || 0) > 0 && (nib |= VARIANT_BITS.mutant), (e.primal || 0) > 0 && (nib |= VARIANT_BITS.primal)), hex += (nib & 15).toString(16);
    }
    return hex;
  }
  function decodeCodexBitmask(hex = "", cardList = []) {
    let s = typeof hex == "string" ? hex : "", normal = 0, shiny = 0, mutant = 0, primal = 0, byId = {};
    for (let i = 0; i < cardList.length; i++) {
      let nib = i < s.length && parseInt(s[i], 16) || 0, id = cardList[i].id, mask = nib & 15;
      mask && (byId[id] = mask), mask & 1 && normal++, mask & 2 && shiny++, mask & 4 && mutant++, mask & 8 && primal++;
    }
    return {
      normal,
      shiny,
      mutant,
      primal,
      total: normal + shiny + mutant + primal,
      max: cardList.length * 4,
      byId
    };
  }
  var CODEX_MASTERY_TIERS = [
    { count: 25, dm: 3, mutagen: null, ticket: "soup", label: "\u6697\u7269\u8D28 \xD73 + \u539F\u59CB\u6C64\u5238 \xD71" },
    { count: 50, dm: 6, mutagen: "shiny", ticket: "prokaryote", label: "\u6697\u7269\u8D28 \xD76 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD71 + \u539F\u6838\u5238 \xD71" },
    { count: 90, dm: 10, mutagen: "shiny", ticket: "eukaryote", label: "\u6697\u7269\u8D28 \xD710 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD71 + \u771F\u6838\u5238 \xD71" },
    { count: 140, dm: 16, mutagen: "shiny", ticket: "multicell", label: "\u6697\u7269\u8D28 \xD716 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD72 + \u591A\u7EC6\u80DE\u5238 \xD71" },
    { count: 200, dm: 24, mutagen: "shiny", ticket: "cambrian", label: "\u6697\u7269\u8D28 \xD724 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD72 + \u5BD2\u6B66\u7EAA\u5238 \xD71" },
    { count: 260, dm: 36, mutagen: "shiny", ticket: "cambrian", label: "\u6697\u7269\u8D28 \xD736 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD73 + \u5BD2\u6B66\u7EAA\u5238 \xD71" },
    { count: 320, dm: 50, mutagen: "shiny", ticket: "cambrian", label: "\u6697\u7269\u8D28 \xD750 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD73 + \u5BD2\u6B66\u7EAA\u5238 \xD72" },
    { count: 380, dm: 70, mutagen: "shiny", ticket: "cambrian", label: "\u6697\u7269\u8D28 \xD770 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD74 + \u5BD2\u6B66\u7EAA\u5238 \xD72" },
    { count: 430, dm: 100, mutagen: "shiny", ticket: "cambrian", label: "\u6697\u7269\u8D28 \xD7100 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD75 + \u5BD2\u6B66\u7EAA\u5238 \xD73" },
    { count: 488, dm: 200, mutagen: "shiny", ticket: "cambrian", label: "\u6697\u7269\u8D28 \xD7200 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD78 + \u5BD2\u6B66\u7EAA\u5238 \xD75" }
  ], RESEARCH_BRANCHES = [
    { id: "eco", name: "\u751F\u6001\u589E\u5E45", icon: "\u{1F33F}", color: "#34d399" },
    { id: "pack", name: "\u62BD\u5361\u53D8\u4F53", icon: "\u{1F3B4}", color: "#38bdf8" },
    { id: "synth", name: "\u5408\u6210\u6D3E\u9063", icon: "\u{1F9EC}", color: "#fbbf24" },
    { id: "trial", name: "\u8BD5\u70BC\u6DF1\u6E0A", icon: "\u2694\uFE0F", color: "#fb7185" }
  ], RESEARCH_DEFS = [
    // 生态增幅
    { id: "bio_catalysis", branch: "eco", icon: "\u{1F9EA}", name: "\u751F\u7269\u50AC\u5316\u9176", maxLevel: 5, baseSec: 120, baseCosts: { rna: 600, dna: 180 }, desc: "\u5168\u751F\u6001\u76D8\u4EA7\u51FA +8% / \u7EA7", effect: (lv) => ({ boardRateBonus: lv * 0.08 }) },
    { id: "symbiotic_matrix", branch: "eco", icon: "\u{1F517}", name: "\u5171\u751F\u77E9\u9635\u8BBA", maxLevel: 5, baseSec: 300, baseCosts: { dna: 1200, atp: 450 }, desc: "\u8C31\u7CFB\u56FE\u9274\u6536\u96C6\u52A0\u6210\u6BCF\u7269\u79CD\u989D\u5916 +0.4% / \u7EA7", effect: (lv) => ({ codexSpeciesBonus: lv * 4e-3 }) },
    { id: "deep_bench", branch: "eco", icon: "\u{1F5C4}\uFE0F", name: "\u4F11\u7720\u4ED3\u5E93\u6FC0\u6D3B", maxLevel: 5, baseSec: 420, baseCosts: { atp: 2200, biomass: 600 }, desc: "\u4ED3\u5E93\u95F2\u7F6E\u5361\u57FA\u7840\u4EA7\u51FA\u989D\u5916 +4% / \u7EA7", effect: (lv) => ({ benchExtra: lv * 0.04 }) },
    { id: "biosphere_grid", branch: "eco", icon: "\u{1F310}", name: "\u751F\u7269\u5708\u6269\u5BB9\u7F51", maxLevel: 2, baseSec: 1800, baseCosts: { biomass: 28e3, nutrient: 8500 }, desc: "\u751F\u6001\u76D8\u69FD\u4F4D\u4E0A\u9650 +1 / \u7EA7\uFF08\u6700\u9AD8 +2\uFF09", effect: (lv) => ({ extraBoardSlots: lv }) },
    // 抽卡变体
    { id: "pack_bulk_deal", branch: "pack", icon: "\u{1F4E6}", name: "\u914D\u989D\u534F\u5546\u534F\u8BAE", maxLevel: 5, baseSec: 240, baseCosts: { rna: 1200, atp: 350 }, desc: "\u6BCF\u65E5\u539F\u4EF7\u8D2D\u5305\u989D\u5EA6 +1 / \u7EA7", effect: (lv) => ({ extraPackQuota: lv }) },
    { id: "mutagen_distill", branch: "pack", icon: "\u2728", name: "\u53D8\u4F53\u84B8\u998F\u8403\u53D6", maxLevel: 5, baseSec: 600, baseCosts: { dna: 4500, biomass: 1800 }, desc: "\u5F00\u5305\u4E0E\u5408\u6210\u53D8\u4F53\u6982\u7387\u989D\u5916 +12% / \u7EA7", effect: (lv) => ({ variantBonus: lv * 0.12 }) },
    { id: "star_forge", branch: "pack", icon: "\u2B50", name: "\u661F\u6838\u953B\u9020\u7089", maxLevel: 5, baseSec: 900, baseCosts: { atp: 9500, nutrient: 3200 }, desc: "\u89C9\u9192\u5347\u661F\u8D44\u6E90\u6D88\u8017 -6% / \u7EA7\uFF08\u4E0A\u9650 -30%\uFF09", effect: (lv) => ({ starDiscount: lv * 0.06 }) },
    { id: "codex_archive", branch: "pack", icon: "\u{1F4DA}", name: "\u56DB\u91CD\u56FE\u9274\u6863\u6848", maxLevel: 5, baseSec: 1200, baseCosts: { biomass: 22e3, food: 6500 }, desc: "\u6BCF\u6863 488 \u56FE\u9274\u5927\u5E08\u989D\u5916 +1% \u4EA7\u51FA / \u7EA7", effect: (lv) => ({ masteryTierExtra: lv * 0.01 }) },
    // 合成派遣
    { id: "incubator_bay", branch: "synth", icon: "\u{1F95A}", name: "\u6052\u6E29\u5B75\u5316\u8231", maxLevel: 3, baseSec: 900, baseCosts: { atp: 8e3, biomass: 3600 }, desc: "Lv.1/Lv.3 \u5404\u6269\u5BB9 +1 \u4E2A\u6F14\u5316\u5B75\u5316\u69FD", effect: (lv) => ({ extraIncubationSlots: lv >= 3 ? 2 : lv >= 1 ? 1 : 0 }) },
    { id: "thermal_accel", branch: "synth", icon: "\u23F1\uFE0F", name: "\u70ED\u573A\u50AC\u5316\u52A0\u901F", maxLevel: 5, baseSec: 600, baseCosts: { biomass: 14e3, nutrient: 5500 }, desc: "\u6F14\u5316\u5B75\u5316\u901F\u5EA6 +12% / \u7EA7", effect: (lv) => ({ incubationSpeedBonus: lv * 0.12 }) },
    { id: "dispatch_radar", branch: "synth", icon: "\u{1F9ED}", name: "\u6F14\u5316\u6D3E\u9063\u4FE1\u6807", maxLevel: 5, baseSec: 480, baseCosts: { dna: 3200, nutrient: 1800 }, desc: "\u5168\u6D3E\u9063\u961F\u4F0D\u901F\u5EA6 +10% / \u7EA7", effect: (lv) => ({ expeditionSpeedBonus: lv * 0.1 }) },
    { id: "parallel_lab", branch: "synth", icon: "\u{1F52C}", name: "\u5E76\u884C\u57FA\u56E0\u5B9E\u9A8C\u5BA4", maxLevel: 1, baseSec: 3600, baseCosts: { nutrient: 95e3, food: 35e3 }, desc: "\u89E3\u9501\u7B2C 2 \u4E2A\u5E76\u53D1\u57FA\u56E0\u79D1\u6280\u7814\u7A76\u69FD", effect: (lv) => ({ extraResearchSlots: lv >= 1 ? 1 : 0 }) },
    // 试炼深渊
    { id: "predator_genes", branch: "trial", icon: "\u{1F9B7}", name: "\u63A0\u98DF\u8005\u57FA\u56E0\u6BB5", maxLevel: 5, baseSec: 480, baseCosts: { dna: 3800, atp: 2400 }, desc: "\u8BD5\u70BC\u5168\u5458\u653B\u51FB +10% / \u7EA7", effect: (lv) => ({ squadAtkBonus: lv * 0.1 }) },
    { id: "chitin_armor", branch: "trial", icon: "\u{1F6E1}\uFE0F", name: "\u7532\u58F3\u6297\u538B\u5C42", maxLevel: 5, baseSec: 600, baseCosts: { atp: 6800, biomass: 3200 }, desc: "\u8BD5\u70BC\u5168\u5458\u751F\u547D +12% / \u7EA7", effect: (lv) => ({ squadHpBonus: lv * 0.12 }) },
    { id: "abyss_protocol", branch: "trial", icon: "\u{1F30C}", name: "\u6DF1\u6E0A\u538B\u5236\u534F\u8BAE", maxLevel: 5, baseSec: 1500, baseCosts: { food: 48e3, knowledge: 14e3 }, desc: "\u65E0\u5C3D\u6DF1\u6E0A (F11+) \u989D\u5916\u4F24\u5BB3 +10% / \u7EA7", effect: (lv) => ({ abyssDmgBonus: lv * 0.1 }) },
    { id: "singularity_lens", branch: "trial", icon: "\u{1F52D}", name: "\u5947\u70B9\u89C2\u6D4B\u900F\u955C", maxLevel: 3, baseSec: 3600, baseCosts: { knowledge: 18e4, energy: 45e3 }, desc: "\u5347\u661F\u989D\u5916\u4EA7\u51FA\u52A0\u6210 +5% / \u7EA7\uFF08\u4E0A\u9650 +15%\uFF09", effect: (lv) => ({ starProdBonus: lv * 0.05 }) }
  ], RESEARCH_BY_ID = Object.fromEntries(RESEARCH_DEFS.map((r) => [r.id, r]));
  function getResearchUpgradeSpec(techId, currentLevel = 0) {
    let def = RESEARCH_BY_ID[techId];
    if (!def) return null;
    let lv = Math.max(0, Math.floor(Number(currentLevel) || 0));
    if (lv >= def.maxLevel) return { maxed: !0, durationSec: 0, costs: {} };
    let durMult = Math.pow(2.1, lv), costMult = Math.pow(2.4, lv), costs = {};
    for (let [res, amt] of Object.entries(def.baseCosts))
      costs[res] = Math.max(10, Math.round(amt * costMult));
    return {
      maxed: !1,
      nextLevel: lv + 1,
      durationSec: Math.max(60, Math.round(def.baseSec * durMult)),
      costs
    };
  }
  function computeResearchBonuses(levels = {}) {
    let out = {
      boardRateBonus: 0,
      codexSpeciesBonus: 0,
      benchExtra: 0,
      extraBoardSlots: 0,
      extraPackQuota: 0,
      variantBonus: 0,
      starDiscount: 0,
      masteryTierExtra: 0,
      extraIncubationSlots: 0,
      incubationSpeedBonus: 0,
      expeditionSpeedBonus: 0,
      extraResearchSlots: 0,
      squadAtkBonus: 0,
      squadHpBonus: 0,
      abyssDmgBonus: 0,
      starProdBonus: 0,
      totalLevel: 0
    };
    for (let def of RESEARCH_DEFS) {
      let lv = Math.max(0, Math.min(def.maxLevel, Math.floor(Number(levels?.[def.id]) || 0)));
      if (lv <= 0) continue;
      out.totalLevel += lv;
      let ef = def.effect(lv);
      for (let [k, v] of Object.entries(ef))
        out[k] !== void 0 && (out[k] += v);
    }
    return out;
  }
  var PRESTIGE_MIN_STAGE = 8, PRESTIGE_TALENTS = [
    { id: "cosmic_output", icon: "\u2600\uFE0F", name: "\u5B87\u5B99\u80FD\u6D41", maxLevel: 10, baseCost: 5, stepCost: 5, desc: "\u5168\u751F\u6001\u76D8\u4EA7\u51FA\u6C38\u4E45 +20% / \u7EA7", effect: (lv) => ({ boardRateBonus: lv * 0.2 }) },
    { id: "variant_resonance", icon: "\u2728", name: "\u91CF\u5B50\u53D8\u4F53\u5F8B", maxLevel: 6, baseCost: 8, stepCost: 8, desc: "\u5F00\u5305\u4E0E\u5408\u6210\u53D8\u4F53\u6982\u7387\u6C38\u4E45 +18% / \u7EA7", effect: (lv) => ({ variantBonus: lv * 0.18 }) },
    { id: "chrono_incubator", icon: "\u23F3", name: "\u65F6\u7A7A\u5B75\u5316\u573A", maxLevel: 5, baseCost: 10, stepCost: 10, desc: "\u5B75\u5316\u901F\u5EA6 +10%/\u7EA7\uFF1BLv.3 \u6C38\u4E45 +1 \u5B75\u5316\u69FD", effect: (lv) => ({ incubationSpeedBonus: lv * 0.1, extraIncubationSlots: lv >= 3 ? 1 : 0 }) },
    { id: "expanded_biosphere", icon: "\u{1F30D}", name: "\u661F\u73AF\u751F\u6001\u5E26", maxLevel: 3, baseCost: 16, stepCost: 16, desc: "\u751F\u6001\u76D8\u5BB9\u91CF\u6C38\u4E45 +1 / \u7EA7\uFF08\u6700\u9AD8 +3\uFF09", effect: (lv) => ({ extraBoardSlots: lv }) },
    { id: "warp_expedition", icon: "\u{1F680}", name: "\u66F2\u7387\u8FDC\u5F81\u961F", maxLevel: 5, baseCost: 10, stepCost: 9, desc: "\u6D3E\u9063\u901F\u5EA6 +15%/\u7EA7\uFF1BLv.3 \u6C38\u4E45\u89E3\u9501\u7B2C 4 \u59D4\u6258\u69FD", effect: (lv) => ({ expeditionSpeedBonus: lv * 0.15, extraExpeditionSlots: lv >= 3 ? 1 : 0 }) },
    { id: "genesis_spark", icon: "\u{1F525}", name: "\u521B\u4E16\u4F59\u706B", maxLevel: 5, baseCost: 6, stepCost: 6, desc: "\u6BCF\u6B21\u8F6E\u56DE\u5F00\u5C40\u5373\u8D60 400\xD7\u7B49\u7EA7 RNA + 1\xD7\u7B49\u7EA7 \u6C64\u5238", effect: (lv) => ({ starterRna: lv * 400, starterSoupTickets: lv }) },
    { id: "apex_combat", icon: "\u2694\uFE0F", name: "\u661F\u8FB0\u6218\u9B42", maxLevel: 8, baseCost: 8, stepCost: 7, desc: "\u8BD5\u70BC\u4E0E\u6DF1\u6E0A\u5168\u5458\u653B\u8840\u6C38\u4E45 +15% / \u7EA7", effect: (lv) => ({ squadStatBonus: lv * 0.15 }) },
    { id: "synth_mastery", icon: "\u{1F9EC}", name: "\u71B5\u51CF\u5408\u6210\u5B66", maxLevel: 5, baseCost: 12, stepCost: 12, desc: "\u5408\u6210\u8D44\u6E90\u8017\u6750\u6C38\u4E45 -3% / \u7EA7\uFF08\u4E0E\u7194\u706B/\u9057\u7269\u5C01\u9876\uFF09", effect: (lv) => ({ synthDiscountBonus: lv * 0.03 }) },
    { id: "dark_harvest", icon: "\u{1F311}", name: "\u6697\u7269\u8D28\u8679\u5438", maxLevel: 5, baseCost: 15, stepCost: 14, desc: "\u8F6E\u56DE\u4E0E\u6DF1\u6E0A\u6697\u7269\u8D28\u6536\u76CA +15% / \u7EA7", effect: (lv) => ({ darkMatterBonus: lv * 0.15 }) },
    { id: "eternal_offline", icon: "\u{1F319}", name: "\u6C38\u6052\u4F11\u7720\u8231", maxLevel: 4, baseCost: 12, stepCost: 12, desc: "\u79BB\u7EBF\u6302\u673A\u4E0A\u9650\u6C38\u4E45 +6 \u5C0F\u65F6 / \u7EA7", effect: (lv) => ({ offlineExtraHours: lv * 6 }) }
  ], PRESTIGE_TALENT_BY_ID = Object.fromEntries(PRESTIGE_TALENTS.map((t) => [t.id, t]));
  function getPrestigeTalentCost(talentId, currentLevel = 0) {
    let def = PRESTIGE_TALENT_BY_ID[talentId];
    if (!def) return 1 / 0;
    let lv = Math.max(0, Math.floor(Number(currentLevel) || 0));
    return lv >= def.maxLevel ? 1 / 0 : def.baseCost + lv * def.stepCost;
  }
  function computePrestigeBonuses(talents = {}, unspentDM = 0) {
    let out = {
      boardRateBonus: 0,
      unspentDmBonus: Math.min(1.5, Math.sqrt(Math.max(0, Number(unspentDM) || 0)) * 0.04),
      variantBonus: 0,
      incubationSpeedBonus: 0,
      extraIncubationSlots: 0,
      extraBoardSlots: 0,
      expeditionSpeedBonus: 0,
      extraExpeditionSlots: 0,
      starterRna: 0,
      starterSoupTickets: 0,
      squadStatBonus: 0,
      synthDiscountBonus: 0,
      darkMatterBonus: 0,
      offlineExtraHours: 0
    };
    for (let def of PRESTIGE_TALENTS) {
      let lv = Math.max(0, Math.min(def.maxLevel, Math.floor(Number(talents?.[def.id]) || 0)));
      if (lv <= 0) continue;
      let ef = def.effect(lv);
      for (let [k, v] of Object.entries(ef))
        out[k] !== void 0 && (out[k] += v);
    }
    return out;
  }
  function computePrestigeGain({ highestStage = 0, discovered = 0, totalStarsAdded = 0, bestAbyssThisRun = 0, darkMatterBonus = 0 } = {}) {
    let st = Math.max(0, Math.floor(Number(highestStage) || 0));
    if (st < PRESTIGE_MIN_STAGE)
      return { eligible: !1, total: 0, stageDM: 0, codexDM: 0, starDM: 0, abyssDM: 0, mult: 1 };
    let stageDM = st >= 10 ? 120 : st === 9 ? 35 : 12, codexDM = Math.floor(Math.max(0, Number(discovered) || 0) / 5) * 2, starDM = Math.floor(Math.max(0, Number(totalStarsAdded) || 0) / 4) * 3, abyssDM = Math.max(0, Math.floor(Number(bestAbyssThisRun) || 0)) * 5, mult = 1 + Math.max(0, Number(darkMatterBonus) || 0);
    return { eligible: !0, total: Math.max(1, Math.round((stageDM + codexDM + starDM + abyssDM) * mult)), stageDM, codexDM, starDM, abyssDM, mult };
  }
  var TOWER_FLOOR_MIN_STAGES = [1, 1.5, 2.2, 3, 3.8, 4.6, 5.4, 6.2, 7, 7.8], ABYSS_START_FLOOR = 11, ABYSS_MAX_FLOOR = 100;

  // trials.js
  var MAX_SQUAD_SIZE = 5, TOWER_MAX_FLOOR = 10, MAX_SYNTH_DISCOUNT = 0.48, MAX_DOUBLE_CHANCE = 0.4, MAX_VARIANT_BOOST = 8, DAILY_BOSS_MUTAGEN_CAP = 3;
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
      summary: "\u5408\u6210\u8017\u6750 -8%\uFF08\u4E0E\u7194\u706B\u53E0\u52A0\uFF0C\u4E0A\u9650 -48%\uFF09",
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
      summary: "\u751F\u6001\u76D8\u5BB9\u91CF\u4E0A\u9650\u518D +1\uFF08\u53E0\u79D1\u6280/\u8F6E\u56DE\u6700\u9AD8 18 \u683C\uFF09",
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
      summary: "\u5408\u6210\u53CC\u4EA7\u6982\u7387 +10% \xB7 \u751F\u6001\u76D8\u5168\u76D8\u4EA7\u51FA +22%\uFF08\u53CC\u4EA7\u4E0A\u9650 40%\uFF09",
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
    { id: "apex_frenzy", rarity: "epic", minFloor: 3, name: "\u9876\u70B9\u72C2\u5316", icon: "\u{1F4A2}", color: "#f43f5e", desc: "\u6BCF\u56DE\u5408\u5168\u961F\u653B\u51FB\u9012\u589E +8%\uFF08\u6700\u591A\u53E0 8 \u5C42\uFF09\u3002" },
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
    let S = Math.pow(2.15, Math.max(0, (card.stage || 1) - 1)), best = engine2.getBestOwnedVariant(card.id) || "normal", vMult = VARIANT_COMBAT_MULT[best] || 1, totalCopies = engine2.getTotalCopies(card.id), dupBonus = 1 + Math.min(0.3, Math.max(0, totalCopies - 1) * 0.03), star = typeof engine2.getCardStar == "function" ? engine2.getCardStar(card.id) : 1, starMult = getStarCombatMult(star), researchB = typeof engine2.getResearchBonuses == "function" ? engine2.getResearchBonuses() : null, prestigeB = typeof engine2.getPrestigeBonuses == "function" ? engine2.getPrestigeBonuses() : null, hpExtra = 1 + (researchB?.squadHpBonus || 0) + (prestigeB?.squadStatBonus || 0), atkExtra = 1 + (researchB?.squadAtkBonus || 0) + (prestigeB?.squadStatBonus || 0), hp = 105 * S, atk = 22 * S, spd = 10, crit = 0.08, critDmg = 1.55, def = 0, regen = 0, hasteAura = 0, roleTag = "\u5747\u8861";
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
    hp = Math.round(hp * vMult * dupBonus * starMult * hpExtra), atk = Math.round(atk * vMult * dupBonus * starMult * atkExtra);
    let primaryAff = card.aff?.[0] || "verdant", power = Math.round(hp * 0.35 + atk * 3.8 * (1 + crit * (critDmg - 1)));
    return {
      id: card.id,
      zh: card.zh,
      stage: card.stage,
      star,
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
  ], ABYSS_FOE_NAMES = [
    "\u865A\u7A7A\u88C2\u9699\u4F53",
    "\u6697\u7269\u8D28\u730E\u624B",
    "\u661F\u9AB8\u541E\u566C\u8005",
    "\u71B5\u5BC2\u7F16\u7EC7\u8005",
    "\u6DF1\u6E0A\u53E4\u795E\u5316\u8EAB"
  ], ABYSS_AFFIX_POOL = ["iron_skin", "frenzy_tide", "anti_heal", "glass_cannon", "thorns_field", "swift_storm"];
  function generateTowerFloorEnemy(floor, refStage, data, { abyss = !1 } = {}) {
    if (!!abyss || floor >= ABYSS_START_FLOOR) {
      let f2 = Math.max(ABYSS_START_FLOOR, Math.min(ABYSS_MAX_FLOOR, Math.floor(floor))), depth = f2 - TOWER_MAX_FLOOR, isBoss = f2 % 5 === 0, isElite = !isBoss && f2 % 3 === 0, baseS = Math.pow(2.15, 6.8), hpScale = 3.2 * Math.pow(1.2, depth) * (isBoss ? 1.18 : 1), atkScale = 3 * Math.pow(1.15, depth) * (isBoss ? 1.1 : 1), affList2 = data.affinities, aff2 = affList2[(f2 * 3 + 1) % affList2.length], aff22 = affList2[(f2 * 5 + 2) % affList2.length], counterAffs = aff2.id === aff22.id ? [aff2.id] : [aff2.id, aff22.id], tierIdx2 = Math.min(data.tiers.length - 1, Math.min(8, 6 + Math.floor(depth / 12))), tier2 = data.tiers[tierIdx2], wantAffixCnt = depth >= 20 ? 3 : 2, affixes = [];
      for (let k = 0; k < ABYSS_AFFIX_POOL.length && affixes.length < wantAffixCnt; k++) {
        let idx = (f2 * 7 + k * 5) % ABYSS_AFFIX_POOL.length, af = ABYSS_AFFIX_POOL[idx];
        affixes.includes(af) || af === "glass_cannon" && affixes.includes("iron_skin") || af === "iron_skin" && affixes.includes("glass_cannon") || affixes.push(af);
      }
      let baseDm = 1 + Math.floor(depth / 5), rewardDarkMatter = isBoss ? baseDm * 2 : baseDm, rewardMutagens2 = isBoss ? { shiny: 1, [aff2.id]: 1 } : isElite ? { [aff2.id]: 1 } : {}, foeName = ABYSS_FOE_NAMES[(f2 - 1) % ABYSS_FOE_NAMES.length], mechanic = isBoss ? "heat_death" : f2 % 4 === 0 ? "enrage_stack" : f2 % 2 === 0 ? "burn_aoe" : "gamma_pierce";
      return {
        id: `abyss_f${f2}`,
        name: `\u6DF1\u6E0A\u7B2C ${f2} \u5C42 \xB7 ${foeName}`,
        shortName: foeName,
        floor: f2,
        stage: Math.min(10, 7 + Math.floor(depth / 10)),
        tierTag: isBoss ? "\u6DF1\u6E0A\u53E4\u795E" : isElite ? "\u6DF1\u6E0A\u7CBE\u82F1" : "\u65E0\u5C3D\u6DF1\u6E0A",
        isAbyss: !0,
        isElite,
        isBoss,
        affixes,
        icon: isBoss ? "\u{1F573}\uFE0F" : isElite ? "\u{1F441}\uFE0F" : "\u{1F47E}",
        color: isBoss ? "#f472b6" : "#a78bfa",
        maxHp: Math.round(420 * baseS * hpScale),
        atk: Math.round(38 * baseS * atkScale),
        mechanic,
        mechanicDesc: isBoss ? "\u6DF1\u6E0A\u53E4\u795E\uFF1A\u6BCF 2 \u56DE\u5408\u5D29\u7F29\u6A2A\u626B\u5E76\u6C38\u4E45\u589E\u4F24 +8%\uFF0C\u9996\u901A\u5FC5\u6389\u53CC\u500D\u6697\u7269\u8D28\u4E0E\u9AD8\u80FD\u8BF1\u53D8\u5242\uFF01" : `\u65E0\u5C3D\u6DF1\u6E0A\u7B2C ${f2} \u5C42\uFF08\u8BCD\u7F00 \xD7${affixes.length}\uFF09\uFF0C\u6BCF\u65E5\u9996\u901A\u4EA7\u51FA\u6697\u7269\u8D28 \xD7${rewardDarkMatter}\u3002`,
        counterAffs,
        rewardRes: tier2.res,
        rewardResAmt: Math.round(tier2.base * 220 * (1 + depth * 0.25)),
        rewardDarkMatter,
        rewardMutagen: isBoss ? "shiny" : aff2.id,
        rewardMutagens: rewardMutagens2,
        rewardMutagenCount: isBoss || isElite ? 1 : 0,
        rewardShinyCount: isBoss ? 1 : 0,
        rewardCardDrop: !1,
        rewardTicketPackId: null
      };
    }
    let f = Math.max(1, Math.min(TOWER_MAX_FLOOR, floor)), minSt = TOWER_FLOOR_MIN_STAGES[f - 1] || 1, rawSt = Number.isFinite(refStage) ? refStage : 1, st = Math.max(minSt, Math.min(rawSt, minSt + 1.1)), S = Math.pow(2.15, Math.max(0, st - 1)), cfg = TOWER_FLOOR_CONFIG[f - 1], affList = data.affinities, aff = affList[(f + Math.floor(st)) % affList.length], tierIdx = Math.min(data.tiers.length - 1, Math.max(0, Math.floor(st) - 1)), tier = data.tiers[tierIdx], baseResAmt = Math.max(40, Math.round(tier.base * 140 * cfg.resMult)), rewardMutagens = {};
    cfg.mutCount > 0 && (rewardMutagens[aff.id] = cfg.mutCount), cfg.shinyBonus > 0 && (rewardMutagens.shiny = (rewardMutagens.shiny || 0) + cfg.shinyBonus);
    let rewardTicketPackId = null;
    return cfg.ticketTier === "mid" ? rewardTicketPackId = st >= 4 ? "multicell" : st >= 3 ? "eukaryote" : st >= 2 ? "prokaryote" : "soup" : cfg.ticketTier === "top" && (rewardTicketPackId = st >= 6 ? "cambrian" : st >= 4 ? "multicell" : st >= 3 ? "eukaryote" : st >= 2 ? "prokaryote" : "soup"), {
      id: `tower_f${f}`,
      name: `\u7B2C ${f} \u5C42 \xB7 ${TOWER_FOE_NAMES[f - 1]}`,
      shortName: TOWER_FOE_NAMES[f - 1],
      floor: f,
      minStage: minSt,
      stage: Number(st.toFixed(1)),
      tierTag: cfg.tierTag,
      isAbyss: !1,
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
      rewardDarkMatter: 0,
      rewardMutagen: cfg.shinyBonus > 0 && cfg.mutCount === 0 ? "shiny" : aff.id,
      rewardMutagens,
      rewardMutagenCount: cfg.mutCount,
      rewardShinyCount: cfg.shinyBonus,
      rewardCardDrop: !!cfg.cardDrop,
      rewardTicketPackId
    };
  }
  function simulateBattle(squadIds, enemy, { engine: engine2, rogueBuffs = [], affixes = [], initialHpRatioMap = null, abyssDmgBonus = 0, rng = Math.random } = {}) {
    if (!Array.isArray(squadIds) || squadIds.length === 0)
      throw new Error("\u8BF7\u5148\u81F3\u5C11\u4E0A\u9635 1 \u5F20\u7269\u79CD\u5361\u724C\u5230\u8BD5\u70BC\u5C0F\u961F");
    let buffSet = new Set(rogueBuffs || []), affixSet = new Set(affixes || []), enemyDmgMult = (affixSet.has("frenzy_tide") ? 1.15 : 1) * (affixSet.has("glass_cannon") ? 1.25 : 1), playerDmgTakenMult = affixSet.has("iron_skin") ? 0.85 : 1, playerGlassMult = (affixSet.has("glass_cannon") ? 1.25 : 1) * (enemy.isAbyss && abyssDmgBonus > 0 ? 1 + abyssDmgBonus : 1), healMult = affixSet.has("anti_heal") ? 0.5 : 1, thornsField = affixSet.has("thorns_field"), rawUnits = squadIds.filter((id) => engine2.cardById[id] && engine2.getTotalCopies(id) > 0).slice(0, MAX_SQUAD_SIZE).map((id) => computeCardCombatStats(engine2.cardById[id], engine2));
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
    let ch = generateDailyChallenge(dateKey, data), poolIdSet = new Set(ch.pool.map((c) => c.id)), cleanSquad = [...new Set((squadIds || []).filter((id) => poolIdSet.has(id)))].slice(0, MAX_SQUAD_SIZE);
    if (!cleanSquad.length) throw new Error("\u8BF7\u5148\u4ECE\u4ECA\u65E5 12 \u5F20\u516C\u5E73\u8BD5\u70BC\u5361\u6C60\u4E2D\u7F16\u5165\u81F3\u5C11 1 \u5F20\u5361\u724C");
    let vEng = buildDailyVirtualEngine(ch.pool, data), rng = createSeededRng(`EVO2|v1|${ch.dateKey}|boss_battle|${cleanSquad.join(",")}`), battle = simulateBattle(cleanSquad, ch.boss, {
      engine: vEng,
      affixes: ch.affixes.map((a) => a.id),
      rng
    }), score = calcEncounterScore(battle);
    return { dateKey: ch.dateKey, challenge: ch, squad: cleanSquad, battle, score };
  }
  function runDailyTowerGauntlet(dateKey, squadIds, data) {
    let ch = generateDailyChallenge(dateKey, data), poolIdSet = new Set(ch.pool.map((c) => c.id)), cleanSquad = [...new Set((squadIds || []).filter((id) => poolIdSet.has(id)))].slice(0, MAX_SQUAD_SIZE);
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
      bs: [...bossSquad || []].slice(0, MAX_SQUAD_SIZE),
      ts: [...towerSquad || []].slice(0, MAX_SQUAD_SIZE),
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
        ${'<a href="' + escapeTutHtml(guideHref) + '" target="_blank" rel="noopener" class="tut-ext-link">' + (isEn ? "\u{1F4C4} Open Full Strategy Guide \u2197" : "\u{1F4C4} \u6253\u5F00\u5B8C\u6574\u56FE\u6587\u653B\u7565 \u2197") + "</a>"}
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
      season: 1,
      seasonCompBanner: null,
      lastTick: Date.now(),
      sound: !0
    };
  }
  var GameEngine = class {
    constructor(data, storageKey = SAVE_KEY, opts = {}) {
      var _a, _b;
      this.data = data, this.storageKey = storageKey || SAVE_KEY, this.memoryOnly = !!opts?.memoryOnly, this.onDirty = typeof opts?.onDirty == "function" ? opts.onDirty : null, this._initialState = opts?.initialState && typeof opts.initialState == "object" ? opts.initialState : null, this._serverNow = Number(opts?.serverNow) || 0, this._lastCatalyzeAt = 0, this.cardById = Object.fromEntries(data.cards.map((c) => [c.id, c])), this.tierByStage = Object.fromEntries(data.tiers.map((t) => [t.stage, t])), this.tierByRarity = Object.fromEntries(data.tiers.map((t) => [t.rarity, t])), this.variantById = Object.fromEntries(data.variants.map((v) => [v.id, v])), this.affById = Object.fromEntries(data.affinities.map((a) => [a.id, a])), this.packById = Object.fromEntries(data.packs.map((p) => [p.id, p])), this.cardsByRarity = {};
      for (let c of data.cards)
        ((_a = this.cardsByRarity)[_b = c.rarity] || (_a[_b] = [])).push(c);
      this.resList = [];
      let seenRes = /* @__PURE__ */ new Set();
      for (let t of data.tiers)
        seenRes.has(t.res) || (seenRes.add(t.res), this.resList.push({ id: t.res, zh: t.resZh, color: t.color, stage: t.stage }));
      this.resById = Object.fromEntries(this.resList.map((r) => [r.id, r])), this._breedEvents = [], this._researchEvents = [], this._rev = 1, this._cache = {}, this._recipeCards = data.cards.filter((c) => c.recipe), this.state = this.load(), this._sanitizeAndInitGameplay(), this.offlineReport = this.applyOfflineEarnings(this._serverNow || null);
    }
    _touch() {
      this._rev++;
    }
    _sanitizeAndInitGameplay({ preserveEmptyBoard = !1, skipAutoExpeditions = !1 } = {}) {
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
      this.state.board = this.state.board.filter((id) => seen.has(id) || !this.cardById[id] || this.getTotalCopies(id) <= 0 ? !1 : (seen.add(id), !0)).slice(0, cap), preserveEmptyBoard || this.data.cards.some((c) => this.getTotalCopies(c.id) > 0) && this.state.board.length === 0 && (this.autoBuildBoard({ silent: !0 }), this.state.presets[this.state.activePreset || 0] = [...this.state.board]);
      let high = Math.max(1, this.getHighestUnlockedStage());
      for (let i = 0; i < this.state.expeditions.length; i++) {
        let exp = this.state.expeditions[i];
        if (exp && exp.status === "open" && !exp.tierStage) {
          let defaultKind = i === 0 ? "short" : i === 1 ? "medium" : "long";
          this.state.expeditions[i] = generateExpedition(high, this.data, this.state.expeditionSeq++, exp.kind || defaultKind);
        }
      }
      (!skipAutoExpeditions || this.state.expeditions.length === 0) && this._ensureExpeditions();
    }
    hydrateFromServer(rawState, serverNow = Date.now()) {
      let base = createInitialState(this.data);
      this.state = this._normalizeParsedState(rawState, base), this._sanitizeAndInitGameplay({
        preserveEmptyBoard: Array.isArray(rawState?.board),
        skipAutoExpeditions: Array.isArray(rawState?.expeditions) && rawState.expeditions.length > 0
      });
      let now = Date.now();
      return this.state.lastTick = now, this._serverNowOffset = (Number(serverNow) || now) - now, this._cache = {}, this._touch(), this.state;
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
    _normalizeParsedState(parsed, base) {
      let { speed: _legacySpeed, unlockAllPacks: _legacyUnlock, _sig: _oldSig, ...safeParsed } = parsed || {}, stats = { ...base.stats, ...parsed?.stats && typeof parsed.stats == "object" ? parsed.stats : {} };
      return {
        ...base,
        ...safeParsed,
        season: Number.isInteger(parsed?.season) ? parsed.season : 1,
        seasonCompBanner: parsed?.seasonCompBanner && typeof parsed.seasonCompBanner == "object" ? parsed.seasonCompBanner : null,
        res: { ...base.res, ...parsed?.res || {} },
        cards: parsed?.cards && typeof parsed.cards == "object" ? parsed.cards : {},
        pity: parsed?.pity && typeof parsed.pity == "object" ? parsed.pity : {},
        freePackAt: parsed?.freePackAt && typeof parsed.freePackAt == "object" ? parsed.freePackAt : {},
        claimedMilestones: Array.isArray(parsed?.claimedMilestones) ? parsed.claimedMilestones : [],
        board: Array.isArray(parsed?.board) ? parsed.board : [],
        presets: Array.isArray(parsed?.presets) && parsed.presets.length === 3 ? parsed.presets : [[], [], []],
        activePreset: Number.isInteger(parsed?.activePreset) ? parsed.activePreset : 0,
        expeditions: Array.isArray(parsed?.expeditions) ? parsed.expeditions : [],
        expeditionSeq: Number.isFinite(parsed?.expeditionSeq) ? parsed.expeditionSeq : 1,
        lastExpRefreshAt: Number.isFinite(parsed?.lastExpRefreshAt) ? parsed.lastExpRefreshAt : 0,
        expRefreshCount: Number.isInteger(parsed?.expRefreshCount) && parsed.expRefreshCount >= 0 ? parsed.expRefreshCount : 0,
        tickets: parsed?.tickets && typeof parsed.tickets == "object" ? parsed.tickets : {},
        breedTimer: Number.isFinite(parsed?.breedTimer) ? parsed.breedTimer : 0,
        squad: Array.isArray(parsed?.squad) ? parsed.squad : [],
        clearedBosses: Array.isArray(parsed?.clearedBosses) ? parsed.clearedBosses : [],
        relics: Array.isArray(parsed?.relics) ? parsed.relics : [],
        mutagens: { ...createEmptyMutagens(), ...parsed?.mutagens && typeof parsed.mutagens == "object" ? parsed.mutagens : {} },
        activeMutagen: typeof parsed?.activeMutagen == "string" ? parsed.activeMutagen : null,
        tower: parsed?.tower && typeof parsed.tower == "object" ? parsed.tower : null,
        bestTowerFloor: Number.isInteger(parsed?.bestTowerFloor) && parsed.bestTowerFloor >= 0 ? parsed.bestTowerFloor : 0,
        dailyBossClears: { ...createEmptyDailyBossClears(), ...parsed?.dailyBossClears && typeof parsed.dailyBossClears == "object" ? parsed.dailyBossClears : {} },
        dailyTowerClaimed: { ...createEmptyDailyTowerClaimed(), ...parsed?.dailyTowerClaimed && typeof parsed.dailyTowerClaimed == "object" ? parsed.dailyTowerClaimed : {} },
        dailyChallenge: { ...createEmptyDailyChallengeState(), ...parsed?.dailyChallenge && typeof parsed.dailyChallenge == "object" ? parsed.dailyChallenge : {} },
        achievements: Array.isArray(parsed?.achievements) ? parsed.achievements : [],
        claimedBadgeTiers: Array.isArray(parsed?.claimedBadgeTiers) ? parsed.claimedBadgeTiers : [],
        equippedBadge: typeof parsed?.equippedBadge == "string" ? parsed.equippedBadge : null,
        referral: { ...createEmptyReferralState(), ...parsed?.referral && typeof parsed.referral == "object" ? parsed.referral : {} },
        tutorial: normalizeTutorialState(parsed?.tutorial, stats),
        stats
      };
    }
    load() {
      let base = createInitialState(this.data);
      if (this._localTampered = !1, this.memoryOnly)
        return this._initialState ? this._normalizeParsedState(this._initialState, base) : base;
      try {
        let raw = localStorage.getItem(this.storageKey);
        if (!raw) return base;
        let parsed = JSON.parse(raw);
        if (parsed && typeof parsed._sig == "string") {
          let expected = this._computeSaveSig(parsed);
          parsed._sig !== expected && (this._localTampered = !0);
        }
        return this._normalizeParsedState(parsed, base);
      } catch {
        return base;
      }
    }
    _computeSaveSig(obj) {
      if (!obj || typeof obj != "object") return "";
      let { _sig: _drop, ...rest } = obj, s = JSON.stringify(rest), h1 = 2166136261, h2 = 2654435769;
      for (let i = 0; i < s.length; i++) {
        let c = s.charCodeAt(i);
        h1 = Math.imul(h1 ^ c, 16777619), h2 = Math.imul(h2 ^ c, 2246822507);
      }
      return ((h1 >>> 0).toString(36) + (h2 >>> 0).toString(36)).slice(0, 16);
    }
    _serializeSignedState() {
      let sig = this._computeSaveSig(this.state), { _sig: _old, ...rest } = this.state;
      return JSON.stringify({ ...rest, _sig: sig });
    }
    save() {
      if (this.state.lastTick = Date.now(), this._touch(), this.memoryOnly) {
        this.onDirty && this.onDirty("save");
        return;
      }
      try {
        localStorage.setItem(this.storageKey, this._serializeSignedState());
      } catch {
      }
    }
    // 定时自动存档专用：只写盘，不作废计算缓存（避免每 8 秒全量重算产出/羁绊/配方）
    persist() {
      if (this.state.lastTick = Date.now(), this.memoryOnly) {
        this.onDirty && this.onDirty("persist");
        return;
      }
      try {
        localStorage.setItem(this.storageKey, this._serializeSignedState());
      } catch {
      }
    }
    reset() {
      this.state = createInitialState(this.data), this._localTampered = !1, this._breedEvents = [], this._sanitizeAndInitGameplay(), this.save();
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
      let base = createInitialState(this.data), { speed: _legacySpeed, unlockAllPacks: _legacyUnlock, _sig: _oldSig, ...safeParsed } = parsed, minLaunchMs = Date.UTC(2026, 11, 20), rawStats = { ...base.stats, ...parsed.stats && typeof parsed.stats == "object" ? parsed.stats : {} };
      rawStats.createdAt = Math.max(minLaunchMs, Math.min(Date.now(), Number(rawStats.createdAt) || Date.now()));
      let rawPr = parsed.prestige && typeof parsed.prestige == "object" ? parsed.prestige : {}, cleanPrestige = {
        count: Number.isInteger(rawPr.count) && rawPr.count >= 0 ? Math.min(999, rawPr.count) : 0,
        darkMatter: Number.isFinite(Number(rawPr.darkMatter)) && Number(rawPr.darkMatter) >= 0 ? Math.min(1e9, Math.floor(Number(rawPr.darkMatter))) : 0,
        totalDarkMatter: Number.isFinite(Number(rawPr.totalDarkMatter)) && Number(rawPr.totalDarkMatter) >= 0 ? Math.min(1e9, Math.floor(Number(rawPr.totalDarkMatter))) : 0,
        talents: {},
        bestEverStage: Number.isInteger(rawPr.bestEverStage) && rawPr.bestEverStage >= 0 ? Math.min(10, rawPr.bestEverStage) : 0,
        bestEverAbyss: Number.isInteger(rawPr.bestEverAbyss) && rawPr.bestEverAbyss >= 0 ? Math.min(ABYSS_MAX_FLOOR, rawPr.bestEverAbyss) : 0,
        permanentCodex: typeof rawPr.permanentCodex == "string" && /^[0-9a-f]{0,122}$/i.test(rawPr.permanentCodex) ? rawPr.permanentCodex.toLowerCase() : ""
      };
      if (rawPr.talents && typeof rawPr.talents == "object")
        for (let def of PRESTIGE_TALENTS) {
          let lv = Math.floor(Number(rawPr.talents[def.id]) || 0);
          lv > 0 && (cleanPrestige.talents[def.id] = Math.min(def.maxLevel, lv));
        }
      this.state = {
        ...base,
        ...safeParsed,
        res: { ...base.res, ...cleanRes },
        cards: cleanCards,
        prestige: cleanPrestige,
        bestAbyssFloor: Number.isInteger(parsed.bestAbyssFloor) && parsed.bestAbyssFloor >= 0 ? Math.min(ABYSS_MAX_FLOOR, parsed.bestAbyssFloor) : 0,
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
        tutorial: normalizeTutorialState(parsed.tutorial, rawStats),
        stats: rawStats,
        lastTick: Date.now()
      }, this._localTampered = !1, this._sanitizeAndInitGameplay(), this.save();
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
    applyOfflineEarnings(nowOverride = null) {
      let now = Number(nowOverride) > 0 ? Number(nowOverride) : Date.now(), rawSec = Math.max(0, (now - (this.state.lastTick || now)) / 1e3);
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
        let qty = Math.max(1, Math.min(10, Math.floor(Number(count) || 1)));
        if (this.getTicketCount(packId) < qty)
          throw new Error(qty > 1 ? `\u514D\u8D39\u5361\u5305\u5238\u4E0D\u8DB3\uFF08\u9700\u8981 ${qty} \u5F20\uFF09` : "\u6CA1\u6709\u53EF\u7528\u7684\u514D\u8D39\u5361\u5305\u5238");
        this.state.tickets[packId] -= qty, count = qty;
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
    willRecipeConsumeRare(cardId, times = 1) {
      let card = this.cardById[cardId];
      if (!card?.recipe) return { willConsume: !1, details: [] };
      let t = Math.max(1, Math.floor(Number(times) || 1)), details = [];
      for (let p of card.recipe.parents) {
        let totalNeed = p.copies * t, normalHave = this.getEntry(p.id)?.normal || 0, avail = this.getAvailableCopiesForAction(p.id);
        normalHave < totalNeed && avail >= totalNeed && details.push({
          id: p.id,
          zh: this.cardById[p.id]?.zh || p.id,
          totalNeed,
          normalHave,
          rareNeed: totalNeed - normalHave
        });
      }
      return { willConsume: details.length > 0, details };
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
    evolveCard(cardId, times = 1, opts = {}) {
      let st = this.getRecipeStatus(cardId);
      if (!st) throw new Error("\u672A\u77E5\u5408\u6210\u914D\u65B9");
      if (!st.gate.ok)
        throw new Error(`\u5C1A\u672A\u7A81\u7834\u7B2C ${st.card.stage} \u9636\u7EAA\u5143\u58C1\u5792`);
      if (st.queueFull)
        throw new Error(`\u6F14\u5316\u5B75\u5316\u69FD\u5DF2\u6EE1\uFF08${this.state.incubations.length}/${this.getIncubationCapacity()}\uFF09\uFF0C\u8BF7\u7B49\u5F85\u5B8C\u6210\u6216\u5347\u7EA7\u300C\u6052\u6E29\u5B75\u5316\u8231\u300D`);
      if (!st.canCraft || times < 1 || times > st.maxTimes)
        throw new Error("\u6750\u6599\u6216\u8D44\u6E90\u4E0D\u8DB3\uFF0C\u65E0\u6CD5\u5408\u6210");
      let actualTimes = st.incubateSec > 0 ? 1 : times, allowRareVariant = !!opts?.allowRareVariant;
      if (this.willRecipeConsumeRare(cardId, actualTimes).willConsume && !allowRareVariant)
        throw new Error("\u666E\u901A\u5361\u6570\u91CF\u4E0D\u8DB3\uFF0C\u5DF2\u4E2D\u6B62\u5408\u6210\u4EE5\u4FDD\u62A4\u95EA\u5149/\u53D8\u5F02/\u539F\u521D\u53D8\u4F53");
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
  var canvas = null, ctx = null, rafId = null, particles = [], shockwaves = [], rockets = [], confetti = [], beams = [], bolts = [], timers = /* @__PURE__ */ new Set(), MAX_PARTICLES = 360, MAX_ROCKETS = 12, MAX_CONFETTI = 110, MAX_BEAMS = 3, MAX_BOLTS = 16, softwareRenderer = null;
  function isSoftwareRenderer() {
    if (softwareRenderer !== null) return softwareRenderer;
    softwareRenderer = !1;
    try {
      let c = document.createElement("canvas"), gl = c.getContext("webgl") || c.getContext("experimental-webgl");
      if (!gl)
        softwareRenderer = !0;
      else {
        let ext = gl.getExtension("WEBGL_debug_renderer_info"), name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || "") : "";
        softwareRenderer = /swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i.test(name);
        let lose = gl.getExtension("WEBGL_lose_context");
        lose && lose.loseContext();
      }
    } catch {
      softwareRenderer = !1;
    }
    return softwareRenderer;
  }
  function detectBaseQuality() {
    if (typeof window > "u") return 1;
    let q = 1, cores = navigator.hardwareConcurrency || 4, mem = navigator.deviceMemory || 4;
    return (cores <= 4 || mem <= 4) && (q = 0.75), window.innerWidth <= 560 && (q = Math.min(q, 0.7)), isSoftwareRenderer() && (q = 0.45), prefersReducedMotion() && (q = Math.min(q, 0.5)), q;
  }
  var baseQuality = null, quality = 1, frameEma = 16.7, frameCount = 0, lastTs = 0;
  function initQuality() {
    baseQuality === null && (baseQuality = detectBaseQuality(), quality = baseQuality, syncLiteClass());
  }
  function syncLiteClass() {
    typeof document > "u" || document.documentElement.classList.toggle("fx-lite", quality <= 0.55);
  }
  function qn(n) {
    return Math.max(1, Math.round(n * quality));
  }
  var spriteCache = /* @__PURE__ */ new Map();
  function hexToRgba(hex, a) {
    let h = String(hex || "").replace("#", "");
    if (h.length === 3 && (h = h.split("").map((ch) => ch + ch).join("")), !/^[0-9a-f]{6}$/i.test(h)) return `rgba(255,255,255,${a})`;
    let n = parseInt(h, 16);
    return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`;
  }
  function getGlowSprite(color) {
    let s = spriteCache.get(color);
    if (s) return s;
    s = document.createElement("canvas"), s.width = 64, s.height = 64;
    let g = s.getContext("2d"), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    return gr.addColorStop(0, "rgba(255,255,255,1)"), gr.addColorStop(0.16, hexToRgba(color, 1)), gr.addColorStop(0.4, hexToRgba(color, 0.42)), gr.addColorStop(1, hexToRgba(color, 0)), g.fillStyle = gr, g.fillRect(0, 0, 64, 64), spriteCache.set(color, s), s;
  }
  var SHAKE_CLASSES = ["shake-soft", "shake-heavy", "shake-quake", "shake-cosmic", "epic-flash", "mythic-flash", "cosmic-flash", "epic-shake"];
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
    if (initQuality(), canvas && ctx) return !0;
    if (typeof document > "u" || (canvas = document.getElementById("fxCanvas"), !canvas) || (ctx = canvas.getContext("2d"), !ctx)) return !1;
    let resize = () => {
      let w = window.innerWidth, h = window.innerHeight, dpr = Math.min(window.devicePixelRatio || 1, baseQuality < 0.7 ? 1 : 1.5);
      w * h * dpr * dpr > 24e5 && (dpr = 1), canvas.width = Math.max(1, Math.floor(w * dpr)), canvas.height = Math.max(1, Math.floor(h * dpr)), canvas.style.width = w + "px", canvas.style.height = h + "px", ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    return resize(), window.addEventListener("resize", resize), !0;
  }
  function ensureLoop() {
    rafId || (lastTs = 0, rafId = requestAnimationFrame(tickAll));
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
    el.className = `fx-screen-flash ${kind}`, document.body.appendChild(el), scheduleFx(() => el.remove(), kind === "cosmic" ? 1150 : kind === "epic" ? 620 : 780);
  }
  function triggerScreenShake(tier = 1) {
    if (isTextMode() || typeof document > "u" || tier < 2) return;
    let reduced = prefersReducedMotion(), stageOverlay = document.getElementById("stageOverlay"), detailOverlay = document.getElementById("detailOverlay"), stageVisible = stageOverlay && !stageOverlay.classList.contains("hidden"), detailVisible = detailOverlay && !detailOverlay.classList.contains("hidden"), target = stageVisible ? document.getElementById("stageModal") : detailVisible ? document.querySelector("#detailModal > div") || document.getElementById("detailModal") : document.getElementById("mainView"), applyClass = (el, cls, ms) => {
      !el || !cls.length || (el.classList.remove(...SHAKE_CLASSES), el.offsetWidth, el.classList.add(...cls), scheduleFx(() => el.classList.remove(...cls), ms));
    };
    tier === 2 ? (applyClass(target, reduced ? ["epic-flash"] : ["shake-soft", "epic-flash"], 460), spawnScreenFlash("epic")) : tier === 3 ? (applyClass(target, reduced ? ["epic-flash"] : ["shake-heavy", "epic-flash"], 640), spawnScreenFlash("epic")) : tier === 4 ? (applyClass(target, reduced ? ["mythic-flash"] : ["shake-quake", "mythic-flash"], 880), spawnScreenFlash("mythic")) : (applyClass(target, reduced ? ["cosmic-flash"] : ["shake-cosmic", "cosmic-flash"], 1200), spawnScreenFlash("cosmic"));
  }
  function spawnGodBeams(x, y, palette, { rayCount = 12, radius = 340, life = 1, decay = 0.015, rotSpeed = 8e-3 } = {}) {
    beams.length >= MAX_BEAMS && beams.shift(), beams.push({
      x,
      y,
      rayCount: Math.max(6, Math.round(rayCount * Math.max(0.6, quality))),
      grads: null,
      radius,
      angle: Math.random() * Math.PI * 2,
      rotSpeed,
      palette,
      life,
      decay
    }), ensureLoop();
  }
  function spawnLightningBolts(cx, cy, palette, count = 8, radius = 260) {
    count = qn(count);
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
    count = qn(count);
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
    let outerCount = qn(30 * size), innerCount = qn(12 * size);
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
  function tickAll(ts) {
    if (!ctx || !canvas) {
      rafId = null;
      return;
    }
    let now = ts || performance.now(), elapsed = lastTs ? now - lastTs : 16.7;
    lastTs = now;
    let k = Math.min(2.5, Math.max(0.5, elapsed / 16.7));
    if (frameEma = frameEma * 0.9 + Math.min(elapsed, 120) * 0.1, frameCount++, frameCount % 20 === 0) {
      let prev = quality;
      if (frameEma > 24 ? quality = Math.max(0.35, quality - 0.12) : frameEma < 18 && quality < baseQuality && (quality = Math.min(baseQuality, quality + 0.05)), prev !== quality) {
        syncLiteClass();
        let cap = Math.round(MAX_PARTICLES * Math.max(quality, 0.4));
        particles.length > cap && particles.splice(0, particles.length - cap);
      }
    }
    let w = window.innerWidth, h = window.innerHeight;
    ctx.clearRect(0, 0, w, h), ctx.globalAlpha = 1, ctx.globalCompositeOperation = "source-over";
    for (let i = beams.length - 1; i >= 0; i--) {
      let b = beams[i];
      if (b.life -= b.decay * k, b.life <= 0) {
        beams.splice(i, 1);
        continue;
      }
      b.angle += b.rotSpeed * k, b.grads || (b.grads = b.palette.map((col) => {
        let g = ctx.createRadialGradient(0, 0, 0.02, 0, 0, 1);
        return g.addColorStop(0, col), g.addColorStop(0.38, col), g.addColorStop(1, "rgba(255,255,255,0)"), g;
      }));
      let curRadius = b.radius * (0.72 + (1 - b.life) * 0.38);
      ctx.save(), ctx.globalCompositeOperation = "lighter", ctx.translate(b.x, b.y), ctx.rotate(b.angle), ctx.scale(curRadius, curRadius);
      let halfSpread = Math.PI / b.rayCount * 0.42;
      for (let r = 0; r < b.rayCount; r++) {
        let a = Math.PI * 2 * r / b.rayCount;
        ctx.globalAlpha = Math.max(0, b.life * (r % 2 === 0 ? 0.32 : 0.2)), ctx.fillStyle = b.grads[r % b.grads.length], ctx.beginPath(), ctx.moveTo(0, 0), ctx.arc(0, 0, 1, a - halfSpread, a + halfSpread), ctx.closePath(), ctx.fill();
      }
      ctx.restore();
    }
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      let sw = shockwaves[i];
      if (sw.life -= 0.028 * k, sw.life <= 0) {
        shockwaves.splice(i, 1);
        continue;
      }
      sw.r += (sw.maxR - sw.r) * Math.min(1, 0.16 * k), ctx.strokeStyle = sw.color, ctx.beginPath(), ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2), ctx.globalAlpha = Math.max(0, sw.life * 0.26), ctx.lineWidth = sw.width * sw.life * 4 + 4, ctx.stroke(), ctx.globalAlpha = Math.max(0, sw.life * 0.86), ctx.lineWidth = Math.max(0.8, sw.width * sw.life), ctx.stroke();
    }
    if (bolts.length) {
      ctx.globalCompositeOperation = "lighter", ctx.lineCap = "round", ctx.lineJoin = "round";
      for (let i = bolts.length - 1; i >= 0; i--) {
        let bt = bolts[i];
        if (bt.life -= bt.decay * k, bt.life <= 0) {
          bolts.splice(i, 1);
          continue;
        }
        ctx.beginPath(), ctx.moveTo(bt.pts[0].x, bt.pts[0].y);
        for (let s = 1; s < bt.pts.length; s++) ctx.lineTo(bt.pts[s].x, bt.pts[s].y);
        ctx.strokeStyle = bt.color, ctx.globalAlpha = Math.max(0, bt.life * 0.28), ctx.lineWidth = bt.width * 5 * bt.life, ctx.stroke(), ctx.globalAlpha = Math.max(0, bt.life), ctx.lineWidth = bt.width * 1.8 * bt.life, ctx.stroke(), ctx.strokeStyle = "#ffffff", ctx.lineWidth = Math.max(0.8, bt.width * 0.6 * bt.life), ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
    }
    if (rockets.length) {
      ctx.globalCompositeOperation = "lighter";
      for (let i = rockets.length - 1; i >= 0; i--) {
        let rk = rockets[i];
        rk.x += rk.vx * k, rk.y += rk.vy * k, rk.life += k, rk.emit = (rk.emit || 0) + k, rk.emit >= 2 && (rk.emit -= 2, pushParticle({
          x: rk.x + (Math.random() - 0.5) * 3,
          y: rk.y + 4,
          vx: (Math.random() - 0.5) * 0.6,
          vy: 1.2 + Math.random() * 0.8,
          gravity: 0.04,
          size: 2.3,
          color: "#fde68a",
          life: 0.75,
          decay: 0.045,
          shape: "circle"
        })), ctx.globalAlpha = 1, ctx.drawImage(getGlowSprite(rk.colors[0]), rk.x - 13, rk.y - 13, 26, 26), (rk.y <= rk.targetY || rk.life >= rk.maxLife) && (spawnFireworkBurst(rk.x, rk.y, rk.colors, rk.size, rk.onBurst), rockets.splice(i, 1));
      }
      ctx.globalCompositeOperation = "source-over";
    }
    if (particles.length) {
      let drawTrails = quality > 0.6, damp = Math.pow(0.975, k), pull = 1 - Math.pow(0.81, k);
      ctx.globalCompositeOperation = "lighter", ctx.lineCap = "round";
      for (let i = particles.length - 1; i >= 0; i--) {
        let p = particles[i];
        if (p.life -= p.decay * k, p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        p.trail && drawTrails && (p.trail.push(p.x, p.y), p.trail.length > 8 && p.trail.splice(0, 2)), p.implode ? (p.x += (p.targetX - p.x) * pull, p.y += (p.targetY - p.y) * pull) : (p.vy += p.gravity * k, p.vx *= damp, p.vy *= damp, p.x += p.vx * k, p.y += p.vy * k);
        let flicker = p.twinkle ? 0.6 + Math.random() * 0.45 : 1, alpha = Math.max(0, Math.min(1, p.life * flicker));
        if (drawTrails && p.trail && p.trail.length >= 4) {
          ctx.strokeStyle = p.color, ctx.lineWidth = Math.max(1, p.size * 0.5 * p.life), ctx.globalAlpha = alpha * 0.4, ctx.beginPath(), ctx.moveTo(p.trail[0], p.trail[1]);
          for (let t = 2; t < p.trail.length; t += 2) ctx.lineTo(p.trail[t], p.trail[t + 1]);
          ctx.lineTo(p.x, p.y), ctx.stroke();
        }
        let s = p.size * (0.4 + 0.6 * p.life) * 3.6;
        ctx.globalAlpha = alpha, ctx.drawImage(getGlowSprite(p.color), p.x - s / 2, p.y - s / 2, s, s);
      }
      ctx.globalCompositeOperation = "source-over";
    }
    let dpr = canvas.width / Math.max(1, w);
    for (let i = confetti.length - 1; i >= 0; i--) {
      let cf = confetti[i];
      if (cf.life -= cf.decay * k, cf.life <= 0 || cf.y > h + 30) {
        confetti.splice(i, 1);
        continue;
      }
      cf.vx += Math.sin(cf.phase + cf.y * 0.03) * 0.06 * k, cf.vx *= Math.pow(0.98, k), cf.x += cf.vx * k, cf.y += cf.vy * k, cf.rot += cf.rotSpd * k;
      let c = Math.cos(cf.rot), sn = Math.sin(cf.rot);
      ctx.setTransform(dpr * c, dpr * sn, -dpr * sn, dpr * c, dpr * cf.x, dpr * cf.y), ctx.globalAlpha = Math.max(0, Math.min(1, cf.life)), ctx.fillStyle = cf.color, ctx.fillRect(-cf.w / 2, -cf.h / 2, cf.w, cf.h * Math.abs(Math.cos(cf.rot * 1.4)));
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0), ctx.globalAlpha = 1, particles.length > 0 || shockwaves.length > 0 || rockets.length > 0 || confetti.length > 0 || beams.length > 0 || bolts.length > 0 ? rafId = requestAnimationFrame(tickAll) : (ctx.clearRect(0, 0, w, h), rafId = null, lastTs = 0);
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
    } = opts, palette = Array.isArray(color) ? color : [color], n = qn(count);
    for (let i = 0; i < n; i++) {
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
    count = qn(count);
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
    if (hasAccountCloud())
      return { ok: !0, submitted: 0, viaCloud: !0 };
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
  async function fetchGlobalRankBoard(boardKey, limit = 50, token = "") {
    if (hasAccountCloud()) {
      let payload = { action: "rank_board", board: boardKey, limit };
      token && (payload.token = token);
      let out = await callAccountApi(payload);
      return out && typeof out == "object" ? out : { ok: !1, error: "board_failed" };
    }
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
  function hasAccountCloud() {
    return hasGfs() && typeof GFS.fn == "function";
  }
  async function getGoogleAuthState() {
    if (typeof window > "u" || !window.GF || typeof GF.me != "function")
      return { available: !1, member: null, loginUrl: "" };
    try {
      let info = await GF.me(), member = info && info.member && !info.member.guest ? info.member : null, loginUrl = info && info.login_url ? String(info.login_url) : "";
      return {
        available: !!(member || loginUrl),
        member,
        loginUrl
      };
    } catch {
      return { available: !1, member: null, loginUrl: "" };
    }
  }
  function triggerGoogleLogin() {
    try {
      if (typeof window < "u" && window.GF && typeof GF.login == "function")
        return GF.login(), !0;
    } catch {
    }
    return !1;
  }
  async function triggerGoogleLogout() {
    try {
      if (typeof window < "u" && window.GF && typeof GF.logout == "function")
        return await GF.logout(), !0;
    } catch {
    }
    return !1;
  }
  async function callAccountApi(payload) {
    if (!hasAccountCloud()) return { ok: !1, offline: !0, error: "offline" };
    try {
      let out = await GFS.fn("account_api", payload);
      return out && typeof out == "object" ? out : { ok: !1, error: "bad_response" };
    } catch (err) {
      return { ok: !1, networkError: !0, error: err?.code || err?.message || "fn_failed" };
    }
  }
  async function callGameCore(payload) {
    if (!hasAccountCloud()) return { ok: !1, offline: !0, error: "offline" };
    try {
      let out = await GFS.fn("game_core_api", payload);
      return out && typeof out == "object" ? out : { ok: !1, error: "bad_response" };
    } catch (err) {
      return { ok: !1, networkError: !0, error: err?.code || err?.message || "fn_failed" };
    }
  }
  async function callGameEvo(payload) {
    if (!hasAccountCloud()) return { ok: !1, offline: !0, error: "offline" };
    try {
      let out = await GFS.fn("game_evo_api", payload);
      return out && typeof out == "object" ? out : { ok: !1, error: "bad_response" };
    } catch (err) {
      return { ok: !1, networkError: !0, error: err?.code || err?.message || "fn_failed" };
    }
  }
  async function callGameExp(payload) {
    if (!hasAccountCloud()) return { ok: !1, offline: !0, error: "offline" };
    try {
      let out = await GFS.fn("game_exp_api", payload);
      return out && typeof out == "object" ? out : { ok: !1, error: "bad_response" };
    } catch (err) {
      return { ok: !1, networkError: !0, error: err?.code || err?.message || "fn_failed" };
    }
  }
  async function callGameSocial(payload) {
    if (!hasAccountCloud()) return { ok: !1, offline: !0, error: "offline" };
    try {
      let out = await GFS.fn("game_social_api", payload);
      return out && typeof out == "object" ? out : { ok: !1, error: "bad_response" };
    } catch (err) {
      return { ok: !1, networkError: !0, error: err?.code || err?.message || "fn_failed" };
    }
  }
  async function callGameMeta(payload) {
    if (!hasAccountCloud()) return { ok: !1, offline: !0, error: "offline" };
    try {
      let out = await GFS.fn("game_meta_api", payload);
      return out && typeof out == "object" ? out : { ok: !1, error: "bad_response" };
    } catch (err) {
      return { ok: !1, networkError: !0, error: err?.code || err?.message || "fn_failed" };
    }
  }
  async function callGameTrial(payload) {
    if (!hasAccountCloud()) return { ok: !1, offline: !0, error: "offline" };
    try {
      let out = await GFS.fn("game_trial_api", payload);
      return out && typeof out == "object" ? out : { ok: !1, error: "bad_response" };
    } catch (err) {
      return { ok: !1, networkError: !0, error: err?.code || err?.message || "fn_failed" };
    }
  }
  async function callGameDaily(payload) {
    if (!hasAccountCloud()) return { ok: !1, offline: !0, error: "offline" };
    try {
      let out = await GFS.fn("game_daily_api", payload);
      return out && typeof out == "object" ? out : { ok: !1, error: "bad_response" };
    } catch (err) {
      return { ok: !1, networkError: !0, error: err?.code || err?.message || "fn_failed" };
    }
  }
  function trackGameEvent(name, props = {}) {
    try {
      typeof window < "u" && typeof window.pvuv == "function" && window.pvuv("event", String(name), props);
    } catch {
    }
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
  function compactSaveForCloud(saveObj, maxBytes = 15e3) {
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
    return json.length <= maxBytes || (Array.isArray(slim.referral?.verifiedFriends) && slim.referral.verifiedFriends.length > 10 && (slim.referral = { ...slim.referral, verifiedFriends: slim.referral.verifiedFriends.slice(-10) }), json = JSON.stringify(slim), json.length <= maxBytes) ? slim : (Array.isArray(slim.expeditions) && (slim.expeditions = slim.expeditions.slice(0, 4).map(({ title, ...rest }) => rest)), JSON.stringify(slim).length <= maxBytes ? slim : null);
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

  // account.js
  var CURRENT_SEASON = 1, ACCOUNTS_KEY = "evolve_cards_accounts_v1", SESSION_KEY = "evolve_cards_session_v1", GUEST_SAVE_KEY = "evolve_cards_save_v2", AVATAR_CHOICES = ["\u{1F9EA}", "\u{1F9A0}", "\u{1F52C}", "\u{1FAB8}", "\u{1F990}", "\u{1F996}", "\u{1F525}", "\u{1F3D9}\uFE0F", "\u{1F6F8}", "\u2726"], USERNAME_RE = /^[a-zA-Z0-9_\u4e00-\u9fa5]{3,16}$/;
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
  function cloudErrorMessage(code) {
    switch (code) {
      case "bad_username":
        return "\u7528\u6237\u540D\u9700\u4E3A 3\u201316 \u4F4D\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\u6216\u4E2D\u6587";
      case "bad_password":
        return "\u5BC6\u7801\u957F\u5EA6\u81F3\u5C11\u9700\u8981 6 \u4F4D";
      case "username_taken":
        return "\u8BE5\u7528\u6237\u540D\u5DF2\u88AB\u6CE8\u518C\uFF0C\u8BF7\u76F4\u63A5\u767B\u5F55\u6216\u66F4\u6362\u7528\u6237\u540D";
      case "wrong_password":
        return "\u5BC6\u7801\u4E0D\u6B63\u786E";
      case "locked":
        return "\u5BC6\u7801\u8FDE\u7EED\u9519\u8BEF\u8FC7\u591A\uFF0C\u8BF7 5 \u5206\u949F\u540E\u518D\u8BD5";
      case "not_found":
        return "\u4E91\u7AEF\u672A\u627E\u5230\u8BE5\u8D26\u53F7\uFF1A\u82E5\u8FD9\u662F\u6B64\u524D\u5728\u7535\u8111\u4E0A\u6CE8\u518C\u7684\u65E7\u672C\u5730\u8D26\u53F7\uFF0C\u8BF7\u5148\u5728\u539F\u7535\u8111\u5237\u65B0\u4E00\u6B21\u6E38\u620F\u9875\u9762\u5373\u53EF\u81EA\u52A8\u540C\u6B65\u4E0A\u4E91\uFF0C\u7136\u540E\u56DE\u624B\u673A\u76F4\u63A5\u767B\u5F55\uFF1B\u65B0\u73A9\u5BB6\u8BF7\u5207\u6362\u300C\u6CE8\u518C\u65B0\u8D26\u53F7\u300D\u3002";
      case "unauthorized":
        return "\u767B\u5F55\u72B6\u6001\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u4E91\u7AEF\u8D26\u53F7";
      case "session_replaced":
        return "\u8BE5\u8D26\u53F7\u5DF2\u5728\u5176\u4ED6\u8BBE\u5907\u767B\u5F55\uFF0C\u5F53\u524D\u8BBE\u5907\u5DF2\u4E0B\u7EBF";
      case "season_mismatch":
        return "S1 \u65B0\u8D5B\u5B63\u5DF2\u5F00\u542F\uFF0C\u8BF7\u5237\u65B0\u5E76\u91CD\u65B0\u767B\u5F55";
      case "google_auth_required":
        return "\u8BF7\u5148\u5B8C\u6210 Google \u8D26\u53F7\u6388\u6743\u540E\u518D\u8BD5";
      case "google_already_bound":
        return "\u8BE5 Google \u8D26\u53F7\u5DF2\u7ED1\u5B9A\u5176\u4ED6\u6E38\u620F\u8D26\u53F7";
      case "google_bound_has_progress":
        return "\u8BE5 Google \u8D26\u53F7\u5DF2\u7ED1\u5B9A\u4E00\u4E2A\u6709\u8FDB\u5EA6\u7684\u4E34\u65F6\u53F7\uFF0C\u8BF7\u786E\u8BA4\u662F\u5426\u6539\u7ED1\u5230\u5F53\u524D\u8D26\u53F7";
      case "current_google_has_progress":
        return "\u5F53\u524D Google \u8D26\u53F7\u5DF2\u6709\u6E38\u620F\u8FDB\u5EA6\uFF0C\u8BF7\u786E\u8BA4\u662F\u5426\u653E\u5F03\u5F53\u524D\u8FDB\u5EA6\u5E76\u5207\u56DE\u8001\u8D26\u53F7";
      case "same_account":
        return "\u8FD9\u5C31\u662F\u5F53\u524D\u6B63\u5728\u4F7F\u7528\u7684\u8D26\u53F7";
      case "account_already_bound":
        return "\u5F53\u524D\u6E38\u620F\u8D26\u53F7\u5DF2\u7ED1\u5B9A\u5176\u4ED6 Google \u8D26\u53F7";
      case "already_has_password":
        return "\u5F53\u524D\u8D26\u53F7\u5DF2\u8BBE\u7F6E\u7528\u6237\u540D\u4E0E\u5BC6\u7801";
      case "tampered_save":
        return "\u68C0\u6D4B\u5230\u5B58\u6863\u6570\u503C\u5F02\u5E38\uFF0C\u4E91\u7AEF\u5DF2\u62D2\u7EDD\u540C\u6B65\uFF08\u5982\u9700\u6062\u590D\u4E0A\u699C\u8BF7\u6E05\u7A7A\u5B58\u6863\u540E\u6B63\u5E38\u6E38\u73A9\uFF09";
      case "save_too_large":
        return "\u5B58\u6863\u4F53\u79EF\u8D85\u51FA\u4E91\u7AEF\u4E0A\u9650";
      case "save_write_failed":
        return "\u4E91\u7AEF\u5B58\u6863\u5199\u5165\u5931\u8D25\uFF0C\u64CD\u4F5C\u672A\u751F\u6548\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5";
      case "concurrent_op":
        return "\u64CD\u4F5C\u8FC7\u4E8E\u9891\u7E41\uFF0C\u8BF7\u7A0D\u5019\u7247\u523B\u518D\u8BD5";
      case "disabled_server_authoritative":
        return "\u65E7\u7248\u5B58\u6863\u540C\u6B65\u5DF2\u505C\u7528\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u4F7F\u7528\u6700\u65B0\u7248\u672C";
      default:
        return "\u7F51\u7EDC\u6216\u670D\u52A1\u6682\u65F6\u7E41\u5FD9\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5";
    }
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
      return hasAccountCloud() ? { mode: "cloud", label: "\u4E91\u7AEF\u8D26\u53F7\u540C\u6B65\u5DF2\u542F\u7528 \xB7 \u7535\u8111\u624B\u673A\u901A\u7528" } : { mode: "local", label: "\u672C\u5730\u52A0\u5BC6\u5B58\u6863 \xB7 \u652F\u6301\u540C\u6B65\u7801\u8DE8\u7AEF\u8FC1\u79FB" };
    }
    isCloudLoggedIn() {
      return !!(hasAccountCloud() && this._session?.cloud && this._session?.token);
    }
    getSessionToken() {
      return this.isCloudLoggedIn() ? String(this._session.token) : "";
    }
    handleServerAuthError(res) {
      return this._handleAuthError(res);
    }
    updateCloudRev(rev, savedAt = Date.now()) {
      this._session?.cloud && (Number.isFinite(Number(rev)) && Number(rev) > 0 && (this._session.rev = Math.max(Number(this._session.rev) || 0, Number(rev))), this._session.lastSyncedAt = Number(savedAt) || Date.now(), this._writeJson(SESSION_KEY, this._session));
    }
    // 会话失效（过期、被其他设备顶掉、新赛季重置）时清除本机云会话，并通知界面
    _handleAuthError(res) {
      let code = res?.error;
      if (code !== "unauthorized" && code !== "session_replaced" && code !== "season_mismatch" && code !== "disabled_server_authoritative") return null;
      let replaced = code === "session_replaced", seasonReset = code === "season_mismatch" || code === "disabled_server_authoritative";
      if (this._session?.cloud) {
        this._session = null, this._writeJson(SESSION_KEY, null);
        try {
          typeof this.onSessionLost == "function" && this.onSessionLost({ replaced, seasonReset });
        } catch {
        }
      }
      return { ok: !1, expired: !0, replaced, seasonReset };
    }
    // 清除浏览器遗留的本地游戏存档 JSON（S1 起纯服务端托管）
    purgeLegacyLocalSaves() {
      try {
        let toRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
          let k = localStorage.key(i);
          k && (k.startsWith("evolve_cards_save_") || k === ACCOUNTS_KEY || k === "evolve_cards_rank_sync_v1" || k === "evolve_cards_daily_lb_v1") && toRemove.push(k);
        }
        for (let k of toRemove) localStorage.removeItem(k);
      } catch {
      }
      this._accounts = {};
    }
    async bootstrap() {
      if (!hasAccountCloud()) return { ok: !1, offline: !0 };
      let tok = this.getSessionToken(), res = await this._call({ action: "bootstrap", ...tok ? { token: tok } : {} });
      if (res?.sessionError && this._session?.cloud && this._handleAuthError({ error: res.sessionError }), res?.ok && res.user && this._session?.cloud && this._session?.token) {
        let rev = Number(res.cloudSave?.rev) || Number(this._session.rev) || 0, savedAt = Number(res.cloudSave?.savedAt) || Number(this._session.lastSyncedAt) || 0;
        this._saveCloudSession(res.user, this._session.token, rev, savedAt);
      }
      return res && typeof res == "object" ? res : { ok: !1, error: "bootstrap_failed" };
    }
    async loginWithGoogle({ name = "", email = "" } = {}) {
      let res = await this._call({ action: "google_session", name, email });
      if (!res?.ok) throw new Error(cloudErrorMessage(res?.error));
      let rev = Number(res.cloudSave?.rev) || 0, savedAt = Number(res.cloudSave?.savedAt) || 0;
      return this._saveCloudSession(res.user, res.token, rev, savedAt), {
        user: res.user,
        cloudSave: res.cloudSave || null,
        saveError: res.saveError || "",
        isNew: !!res.isNew,
        serverNow: Number(res.serverNow) || Date.now(),
        announcement: res.announcement || null
      };
    }
    async bindGoogleAccount({ email = "", forceRebind = !1 } = {}) {
      if (!this.isCloudLoggedIn()) throw new Error("\u8BF7\u5148\u767B\u5F55\u8D26\u53F7");
      let res = await this._call({ action: "google_bind", token: this._session.token, email, forceRebind });
      if (!res?.ok) {
        this._handleAuthError(res);
        let err = new Error(cloudErrorMessage(res?.error));
        throw err.code = res?.error, err.meta = res, err;
      }
      return this._saveCloudSession(res.user, this._session.token, this._session.rev, this._session.lastSyncedAt), res.user;
    }
    async linkGoogleToExistingAccount({ username, password, email = "", confirmDiscardCurrent = !1 } = {}) {
      if (!this.isCloudLoggedIn()) throw new Error("\u8BF7\u5148\u767B\u5F55\u8D26\u53F7");
      let cleanUser = String(username || "").trim(), cleanPass = String(password || "");
      if (!cleanUser || !cleanPass) throw new Error("\u8BF7\u8F93\u5165\u539F\u8D26\u53F7\u7528\u6237\u540D\u548C\u5BC6\u7801");
      let res = await this._call({
        action: "google_link_existing",
        token: this._session.token,
        username: cleanUser,
        password: cleanPass,
        email,
        confirmDiscardCurrent
      });
      if (!res?.ok) {
        this._handleAuthError(res);
        let err = new Error(cloudErrorMessage(res?.error));
        throw err.code = res?.error, err.meta = res, err;
      }
      let rev = Number(res.cloudSave?.rev) || 0, savedAt = Number(res.cloudSave?.savedAt) || 0;
      return this._saveCloudSession(res.user, res.token, rev, savedAt), {
        user: res.user,
        cloudSave: res.cloudSave || null,
        saveError: res.saveError || "",
        serverNow: Number(res.serverNow) || Date.now(),
        announcement: res.announcement || null
      };
    }
    async bindCredentials({ username, password }) {
      if (!this.isCloudLoggedIn()) throw new Error("\u8BF7\u5148\u767B\u5F55\u8D26\u53F7");
      let cleanUser = String(username || "").trim();
      if (!USERNAME_RE.test(cleanUser)) throw new Error("\u7528\u6237\u540D\u9700\u4E3A 3\u201316 \u4F4D\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\u6216\u4E2D\u6587");
      let cleanPass = String(password || "");
      if (cleanPass.length < 6) throw new Error("\u5BC6\u7801\u957F\u5EA6\u81F3\u5C11\u9700\u8981 6 \u4F4D");
      let res = await this._call({
        action: "bind_credentials",
        token: this._session.token,
        username: cleanUser,
        password: cleanPass
      });
      if (!res?.ok)
        throw this._handleAuthError(res), new Error(cloudErrorMessage(res?.error));
      return this._saveCloudSession(res.user, this._session.token, this._session.rev, this._session.lastSyncedAt), res.user;
    }
    async _call(payload) {
      return this._lastCallMs = Date.now(), await callAccountApi(payload);
    }
    // 轻量校验当前会话是否仍是该账号唯一在线的会话
    async checkSession({ minIntervalMs = 0 } = {}) {
      if (!this.isCloudLoggedIn()) return { ok: !1, skipped: !0 };
      if (minIntervalMs && Date.now() - (this._lastCallMs || 0) < minIntervalMs) return { ok: !0, skipped: !0 };
      let res = await this._call({ action: "me", token: this._session.token });
      return res?.ok ? { ok: !0 } : this._handleAuthError(res) || { ok: !1, error: res?.error || "check_failed" };
    }
    getCloudSyncMeta() {
      return this.isCloudLoggedIn() ? {
        rev: Number(this._session?.rev) || 0,
        lastSyncedAt: Number(this._session?.lastSyncedAt) || 0
      } : null;
    }
    listAccounts() {
      return Object.values(this._accounts).map(sanitizeAccount).sort((a, b) => (b.lastLoginAt || 0) - (a.lastLoginAt || 0));
    }
    getCurrentUser() {
      if (this._session?.cloud && this._session?.token && this._session?.uid)
        return {
          uid: this._session.uid,
          username: this._session.username,
          nickname: this._session.nickname || this._session.username,
          avatar: this._session.avatar || "\u{1F9EA}",
          googleLinked: !!this._session.googleLinked,
          googleEmail: this._session.googleEmail || "",
          hasPassword: this._session.hasPassword !== !1,
          season: Number(this._session.season) || CURRENT_SEASON,
          compMulticell: Number(this._session.compMulticell) || 0,
          cloud: !0
        };
      let key = this._session?.usernameLower;
      return !key || !this._accounts[key] ? null : sanitizeAccount(this._accounts[key]);
    }
    getSaveKeyForUser(user) {
      return user?.uid ? `${GUEST_SAVE_KEY}_acc_${user.uid}` : GUEST_SAVE_KEY;
    }
    getActiveSaveKey() {
      return this.getSaveKeyForUser(this.getCurrentUser());
    }
    _cacheSafeUser(user) {
      if (hasAccountCloud() || !user?.username) return;
      let lower = user.username.toLowerCase(), prev = this._accounts[lower] || {};
      this._accounts[lower] = {
        ...prev,
        uid: user.uid,
        username: user.username,
        nickname: user.nickname || user.username,
        avatar: user.avatar || "\u{1F9EA}",
        lastLoginAt: Date.now(),
        migratedToCloud: !0
      }, this._writeJson(ACCOUNTS_KEY, this._accounts);
    }
    _saveCloudSession(user, token, rev = 0, lastSyncedAt = 0) {
      let lower = user.username.toLowerCase();
      this._session = {
        usernameLower: lower,
        token,
        uid: user.uid,
        username: user.username,
        nickname: user.nickname || user.username,
        avatar: user.avatar || "\u{1F9EA}",
        googleLinked: !!user.googleLinked,
        googleEmail: user.googleEmail || "",
        hasPassword: user.hasPassword !== !1,
        season: Number(user.season) || CURRENT_SEASON,
        compMulticell: Number(user.compMulticell) || 0,
        cloud: !0,
        rev: Number(rev) || 0,
        lastSyncedAt: Number(lastSyncedAt) || 0
      }, this._writeJson(SESSION_KEY, this._session), this._cacheSafeUser(user);
    }
    async register({ username, nickname = "", password, avatar = "\u{1F9EA}", bindGuestSave = !0, initialSave = null, progressScore = 0 }) {
      let cleanUser = String(username || "").trim();
      if (!USERNAME_RE.test(cleanUser))
        throw new Error("\u7528\u6237\u540D\u9700\u4E3A 3\u201316 \u4F4D\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\u6216\u4E2D\u6587");
      let cleanPass = String(password || "");
      if (cleanPass.length < 6)
        throw new Error("\u5BC6\u7801\u957F\u5EA6\u81F3\u5C11\u9700\u8981 6 \u4F4D");
      let safeAv = AVATAR_CHOICES.includes(avatar) ? avatar : AVATAR_CHOICES[0];
      if (hasAccountCloud()) {
        let res = await this._call({
          action: "register",
          username: cleanUser,
          nickname: String(nickname || "").trim() || cleanUser,
          password: cleanPass,
          avatar: safeAv
        });
        if (!res?.ok)
          throw new Error(cloudErrorMessage(res?.error));
        return this._saveCloudSession(res.user, res.token, 0, 0), {
          user: res.user,
          cloudSave: null,
          serverNow: Number(res.serverNow) || Date.now(),
          announcement: res.announcement || null
        };
      }
      let lower = cleanUser.toLowerCase();
      if (this._accounts[lower])
        throw new Error("\u8BE5\u7528\u6237\u540D\u5DF2\u88AB\u6CE8\u518C\uFF0C\u8BF7\u76F4\u63A5\u767B\u5F55\u6216\u66F4\u6362\u7528\u6237\u540D");
      let salt = randomHex(12), passHash = await hashPassword(salt, cleanPass), now = Date.now(), record = {
        uid: `${now.toString(36)}_${randomHex(4)}`,
        username: cleanUser,
        nickname: String(nickname || "").trim() || cleanUser,
        avatar: safeAv,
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
    async _tryMigrateLocalOnLogin(lower, record, cleanPass) {
      if (!record?.salt || !record?.passHash || await hashPassword(record.salt, cleanPass) !== record.passHash) return null;
      let parsedSave = null, oldSaveKey = this.getSaveKeyForUser(record);
      try {
        let raw = localStorage.getItem(oldSaveKey);
        raw && (parsedSave = JSON.parse(raw));
      } catch {
      }
      let compactSave = parsedSave ? compactSaveForCloud(parsedSave, 24e3) : null, mig = await callAccountApi({
        action: "migrate_legacy",
        username: record.username,
        nickname: record.nickname,
        avatar: record.avatar,
        legacySalt: record.salt,
        legacyHash: record.passHash,
        save: compactSave,
        progressScore: 0,
        issueSession: !0
      });
      if (!mig?.ok || !mig.token || !mig.user) return null;
      let newSaveKey = this.getSaveKeyForUser(mig.user);
      if (parsedSave && newSaveKey !== oldSaveKey)
        try {
          localStorage.setItem(newSaveKey, JSON.stringify(parsedSave));
        } catch {
        }
      return delete this._accounts[lower].salt, delete this._accounts[lower].passHash, this._accounts[lower].migratedToCloud = !0, this._saveCloudSession(mig.user, mig.token, mig.rev || 0, mig.savedAt || Date.now()), { user: mig.user, cloudSave: parsedSave ? { save: parsedSave, rev: mig.rev || 1, savedAt: mig.savedAt || Date.now() } : null };
    }
    async login({ username, password }) {
      let cleanUser = String(username || "").trim(), cleanPass = String(password || ""), lower = cleanUser.toLowerCase();
      if (hasAccountCloud()) {
        let res = await this._call({
          action: "login",
          username: cleanUser,
          password: cleanPass
        });
        if (res?.ok && res.token && res.user) {
          let rev = res.cloudSave?.rev || 0, savedAt = res.cloudSave?.savedAt || 0;
          return this._saveCloudSession(res.user, res.token, rev, savedAt), {
            user: res.user,
            cloudSave: res.cloudSave || null,
            saveError: res.saveError || "",
            serverNow: Number(res.serverNow) || Date.now(),
            announcement: res.announcement || null
          };
        }
        throw res?.error === "not_found" ? new Error("\u8D26\u53F7\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5148\u6CE8\u518C\u6216\u4F7F\u7528 Google \u8D26\u53F7\u767B\u5F55") : new Error(cloudErrorMessage(res?.error));
      }
      let record = this._accounts[lower];
      if (!record)
        throw new Error("\u8D26\u53F7\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5148\u6CE8\u518C");
      if (await hashPassword(record.salt, cleanPass) !== record.passHash)
        throw new Error("\u5BC6\u7801\u4E0D\u6B63\u786E");
      return record.lastLoginAt = Date.now(), this._writeJson(ACCOUNTS_KEY, this._accounts), this._session = { usernameLower: lower }, this._writeJson(SESSION_KEY, this._session), { user: sanitizeAccount(record), cloudSave: null };
    }
    logout() {
      if (this.isCloudLoggedIn()) {
        let token = this._session.token, wasGoogle = !!this._session.googleLinked;
        callAccountApi({ action: "logout", token }).catch(() => {
        });
        try {
          sessionStorage.setItem("evo_skip_auto_google", "1");
        } catch {
        }
        wasGoogle && triggerGoogleLogout().catch(() => {
        });
      }
      this._session = null, this._writeJson(SESSION_KEY, null);
    }
    async updateProfile({ nickname, avatar }) {
      if (this.isCloudLoggedIn()) {
        let payload = { action: "profile_update", token: this._session.token };
        if (nickname !== void 0) {
          let cleanNick = String(nickname).trim();
          if (!cleanNick || cleanNick.length > 20) throw new Error("\u6635\u79F0\u9700\u4E3A 1\u201320 \u4E2A\u5B57\u7B26");
          payload.nickname = cleanNick;
        }
        avatar !== void 0 && AVATAR_CHOICES.includes(avatar) && (payload.avatar = avatar);
        let res = await this._call(payload);
        if (!res?.ok)
          throw this._handleAuthError(res), new Error(cloudErrorMessage(res?.error));
        return this._saveCloudSession(res.user, this._session.token, this._session.rev, this._session.lastSyncedAt), res.user;
      }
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
    async syncSaveToCloud(rawState, { force = !1, progressScore = 0 } = {}) {
      if (hasAccountCloud()) return { ok: !1, error: "season_mismatch" };
      if (!this.isCloudLoggedIn()) return { ok: !1, skipped: !0 };
      let save = compactSaveForCloud(rawState, 24e3);
      if (!save) return { ok: !1, error: "save_too_large" };
      let res = await this._call({
        action: "save_put",
        token: this._session.token,
        season: CURRENT_SEASON,
        save,
        baseRev: Number(this._session.rev) || 0,
        force: !!force,
        progressScore: Number(progressScore) || 0
      });
      if (res?.ok)
        return this._session.rev = Number(res.rev) || (Number(this._session.rev) || 0) + 1, this._session.lastSyncedAt = Number(res.savedAt) || Date.now(), this._writeJson(SESSION_KEY, this._session), res;
      if (res?.conflict && res.cloudSave?.rev)
        return this._session.rev = Number(res.cloudSave.rev) || this._session.rev, this._writeJson(SESSION_KEY, this._session), res;
      if (res?.error === "tampered_save")
        return { ok: !1, tampered: !0, reasons: Array.isArray(res.reasons) ? res.reasons : [] };
      {
        let lost = this._handleAuthError(res);
        if (lost) return lost;
      }
      return res || { ok: !1, error: "sync_failed" };
    }
    async pullSaveFromCloud() {
      if (!this.isCloudLoggedIn()) return { ok: !1, skipped: !0 };
      let res = await this._call({
        action: "save_get",
        token: this._session.token
      });
      if (res?.ok)
        return res.cloudSave?.rev && (this._session.rev = Math.max(Number(this._session.rev) || 0, Number(res.cloudSave.rev) || 0), this._session.lastSyncedAt = Number(res.cloudSave.savedAt) || this._session.lastSyncedAt, this._writeJson(SESSION_KEY, this._session)), res;
      {
        let lost = this._handleAuthError(res);
        if (lost) return lost;
      }
      return res || { ok: !1, error: "pull_failed" };
    }
    async fetchAuthoritativeRankBoard(boardKey = "score", limit = 50) {
      if (!hasAccountCloud()) return { ok: !1, offline: !0 };
      let payload = { action: "rank_board", board: boardKey, limit }, tok = this.getSessionToken();
      tok && (payload.token = tok);
      let res = await callAccountApi(payload);
      return res?.sessionError && this._handleAuthError({ error: res.sessionError }), res && typeof res == "object" ? res : { ok: !1, error: "board_failed" };
    }
    async migrateLegacyLocalAccounts(scoreFn = () => 0) {
      if (!hasAccountCloud()) return { migrated: 0, activeUpgraded: !1 };
      let migrated = 0, activeUpgraded = !1, entries = Object.entries(this._accounts);
      for (let [lower, rec] of entries) {
        if (!rec || !rec.salt || !rec.passHash || rec.migratedToCloud) continue;
        let isActive = !this._session?.cloud && this._session?.usernameLower === lower, oldSaveKey = this.getSaveKeyForUser(rec), parsedSave = null;
        try {
          let raw = localStorage.getItem(oldSaveKey);
          raw && (parsedSave = JSON.parse(raw));
        } catch {
        }
        let compactSave = parsedSave ? compactSaveForCloud(parsedSave, 24e3) : null, res = await callAccountApi({
          action: "migrate_legacy",
          username: rec.username,
          nickname: rec.nickname || rec.username,
          avatar: rec.avatar || "\u{1F9EA}",
          legacySalt: rec.salt,
          legacyHash: rec.passHash,
          save: compactSave,
          progressScore: parsedSave && Number(scoreFn(parsedSave)) || 0,
          issueSession: isActive
        });
        if (res?.ok) {
          if (res.alreadyExists) {
            rec.migratedToCloud = !0, this._writeJson(ACCOUNTS_KEY, this._accounts);
            continue;
          }
          if (migrated++, rec.migratedToCloud = !0, isActive && res.token && res.user) {
            let newSaveKey = this.getSaveKeyForUser(res.user);
            if (parsedSave && newSaveKey !== oldSaveKey)
              try {
                localStorage.setItem(newSaveKey, JSON.stringify(parsedSave));
              } catch {
              }
            delete rec.salt, delete rec.passHash, this._saveCloudSession(res.user, res.token, res.rev || 0, res.savedAt || Date.now()), activeUpgraded = !0;
          } else
            delete rec.salt, delete rec.passHash, this._writeJson(ACCOUNTS_KEY, this._accounts);
        }
      }
      return { migrated, activeUpgraded };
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
      <div class="booster-3d" id="booster3d" style="--pc:${accentColor};--peek:${peekColor};--tear:0">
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
    let booster = containerEl.querySelector("#booster3d"), shadow = containerEl.querySelector("#boosterShadow"), cap = containerEl.querySelector("#boosterCap"), seamLine = containerEl.querySelector("#tearSeamLine"), sheens = [...containerEl.querySelectorAll(".booster-foil-sheen")], cachedRect = null, refreshRect = () => {
      cachedRect = booster.getBoundingClientRect();
    }, getRect = () => cachedRect || (refreshRect(), cachedRect), onViewportChange = () => {
      cachedRect = null;
    };
    window.addEventListener("resize", onViewportChange, { passive: !0 }), window.addEventListener("scroll", onViewportChange, { passive: !0, capture: !0 });
    let targetNx = 0, targetNy = 0, curNx = 0, curNy = 0, pointerMovedAt = 0, tearTarget = 0, tearCur = 0, tearDir = 1, lastSparkStep = 0, dragging = !1, dragStartX = 0, dragMoved = !1, tearing = !1, completed = !1, destroyed = !1, rafId2 = null, emitSlitSparks = (progress, count = 6, speed = 3.6) => {
      let r = getRect(), xRatio = tearDir > 0 ? progress : 1 - progress, x = r.left + r.width * Math.max(0.05, Math.min(0.95, xRatio)), y = r.top + 56;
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
      let r = getRect(), cx = r.left + r.width / 2, cy = r.top + 56;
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
      }, 360);
    }, ensureLoop2 = () => {
      !destroyed && !rafId2 && (rafId2 = requestAnimationFrame(loop));
    }, triggerAutoTear = () => {
      tearing || destroyed || (tearing = !0, dragging = !1, tearDir = 1, tearTarget = 1, booster.classList.add("auto-tearing"), ensureLoop2());
    }, onWindowPointerMove = (e) => {
      let r = getRect();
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
        let r = getRect(), dragSpan = Math.max(110, r.width * (window.innerWidth <= 520 ? 0.62 : 0.78));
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
      booster.style.transform = `perspective(1000px) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${scale})`;
      let sheenT = `translate3d(${(curNx * 19).toFixed(2)}%, ${(curNy * 19 - 5).toFixed(2)}%, 0)`;
      for (let sh of sheens) sh.style.transform = sheenT;
      shadow && (shadow.style.transform = `translate3d(${(-curNx * 18).toFixed(1)}px, 0, 0) scale(${(1 - Math.abs(curNx) * 0.1).toFixed(3)})`);
      let prevTear = tearCur, ease = tearing ? 0.17 : 0.28;
      if (tearCur += (tearTarget - tearCur) * ease, Math.abs(tearTarget - tearCur) < 3e-3 && (tearCur = tearTarget), booster.style.setProperty("--tear", tearCur.toFixed(3)), booster.style.setProperty("--dir", String(tearDir)), !completed) {
        let capShiftX = tearDir * tearCur * 56, capShiftY = -tearCur * 34, capRotZ = tearDir * tearCur * 20, capRotX = tearCur * 28;
        cap.style.transform = `translate3d(${capShiftX.toFixed(2)}px, ${capShiftY.toFixed(2)}px, 12px) rotateZ(${capRotZ.toFixed(2)}deg) rotateX(${capRotX.toFixed(2)}deg)`;
        let clipPct = Math.min(100, tearCur * 88);
        tearDir > 0 ? (cap.style.clipPath = `polygon(${clipPct.toFixed(1)}% 0%, 100% 0%, 100% 100%, ${Math.max(0, clipPct - 8).toFixed(1)}% 100%)`, seamLine.style.transformOrigin = "left center") : (cap.style.clipPath = `polygon(0% 0%, ${(100 - clipPct).toFixed(1)}% 0%, ${Math.min(100, 100 - clipPct + 8).toFixed(1)}% 100%, 0% 100%)`, seamLine.style.transformOrigin = "right center"), seamLine.style.transform = `scaleX(${tearCur.toFixed(3)})`;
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
        destroyed = !0, rafId2 && cancelAnimationFrame(rafId2), window.removeEventListener("pointermove", onWindowPointerMove), window.removeEventListener("resize", onViewportChange), window.removeEventListener("scroll", onViewportChange, { capture: !0 }), booster.removeEventListener("pointerdown", onBoosterPointerDown), booster.removeEventListener("pointermove", onBoosterPointerMove), booster.removeEventListener("pointerup", onBoosterPointerUp), booster.removeEventListener("pointercancel", onBoosterPointerUp);
      }
    };
  }

  // i18n-extra.js
  var EXTRA_SENTENCE_REGEX = [
    // === v12 参数化整句规则（置顶优先匹配完整长句，避免局部词汇先替换） ===
    [/🥚\s*演化孵化槽（(\d+)\s*\/\s*(\d+)\s*·\s*速度\s*([\d.]+)×）/g, "\u{1F95A} Evolution Incubators ($1 / $2 \xB7 Speed $3\xD7)"],
    [/第\s*1–4\s*阶瞬时合成；第\s*5–10\s*阶进入恒温孵化，离线照常倒计时！/g, "Stages 1\u20134 craft instantly; Stages 5\u201310 incubate (counts offline!)."],
    [/🥚\s*孵化\s*\(([\d:]+)\)/g, "\u{1F95A} Incubate ($1)"],
    [/🔒\s*需突破\s*S(\d+)/g, "\u{1F512} Gate S$1"],
    [/击败灭绝\s*Boss「([^」]+)」/g, 'Defeat Boss "$1"'],
    [/收集第\s*(\d+)\s*阶物种\s*≥\s*(\d+)\s*种/g, "Collect \u2265$2 Stage $1 species"],
    [/总图鉴收集\s*≥\s*(\d+)\s*种/g, "Collect \u2265$1 total species"],
    [/待达成：/g, "Remaining: "],
    [/击败泥盆纪Boss/g, "Defeat Devonian Boss"],
    [/需解锁第\s*4\s*阶、击败「泥盆纪深海缺氧」且图鉴达\s*36\s*种/g, "Unlock S4, defeat Devonian Anoxia & reach 36 species"],
    [/常规塔已启用固定实力门槛（禁止\s*S1\s*压阶白打\s*F10）；每层每日首通领奖（今日已领\s*(\d+)\/10\s*层：([^）]*)），通关\s*F10\s*后解锁「🌌\s*无尽深渊\s*\(F11–F100\+\)」产出暗物质！/g, (_, n, list) => `Fixed stage floors active (no S1 F10 scaling). First clear daily rewards (claimed ${n}/10: ${list === "\u65E0" ? "none" : list}); clear F10 to unlock Endless Abyss (F11\u2013F100+) for Dark Matter!`],
    [/进入无尽深渊\s*\(从\s*F(\d+)\s*起\)/g, "Enter Endless Abyss (from F$1)"],
    [/🔒\s*无尽深渊（需通关\s*F10）/g, "\u{1F512} Endless Abyss (Clear F10 first)"],
    [/常规最高：F(\d+)\/10/g, "Tower Best: F$1/10"],
    [/深渊最高：F(\d+)/g, "Abyss Best: F$1"],
    [/升级\s*\((\d+)\s*DM\)/g, "Upgrade ($1 DM)"],
    [/需达第\s*(\d+)\s*阶解锁/g, "Unlock at S$1"],
    [/🔒\s*当前最高第\s*(\d+)\s*阶，需达到第\s*(\d+)\s*阶「([^」]+)」才可触发轮回。/g, '\u{1F512} Highest stage S$1 \u2014 reach S$2 "$3" to trigger Rebirth.'],
    [/宇宙大坍缩轮回（当前\s*Ω(\d+)\s*纪元）/g, "Cosmic Rebirth (\u03A9$1)"],
    [/达到第\s*(\d+)\s*阶「([^」]+)」后可主动坍缩宇宙换取(?:暗物质|DM)[（(]DM[)）]，每颗未花费(?:暗物质|DM)也提供被动(?:产出|Output)增益[（(]当前\s*\+(\d+)%[)）]。/g, 'Reach S$1 "$2" to collapse for Dark Matter (DM). Unspent DM also grants passive output (+$3%).'],
    [/达到#\s*(\d+)\s*"([^"]+)"后可主动坍缩宇宙换取DM\s*\(DM\),\s*每颗未花费DM也提供被动Output增益\s*\(当前\s*\+(\d+)%[)）]。?/g, 'Reach S$1 "$2" to collapse for Dark Matter (DM). Unspent DM also grants passive output (+$3%).'],
    [/下一档目标[：:]\s*(\d+)\s*\/\s*488[（(](?:奖励|Reward)[：:]([^）)]+)[）)]/g, "Next milestone: $1 / 488 (Reward: $2)"],
    [/收益构成：阶段基础\s*(\d+)\s*\+\s*图鉴\s*(\d+)\s*\+\s*升星\s*(\d+)\s*\+\s*深渊\s*(\d+)/g, "Breakdown: Stage $1 + Codex $2 + Stars $3 + Abyss $4"],
    [/耗时\s*([\d:]+)/g, "Time $1"],
    [/下一档目标：(\d+)\s*\/\s*488（奖励：([^）]+)）/g, "Next milestone: $1 / 488 (Reward: $2)"],
    [/暗物质\s*×(\d+)/g, "DM \xD7$1"],
    [/6\s*大谱系收集加成（每物种\s*\+([\d.]+)%\s*）/g, "6 Affinity Collection Bonuses (+$1% per species)"],
    [/存档与偏好设置（当前：(.+?)\s*·\s*每\s*8\s*秒自动保存）/g, "Save & Preferences (Current: $1 \xB7 Autosaves every 8s)"],
    [/\+(\d+)★\s*\/\s*(\d+)满/g, "+$1\u2605 / $2 maxed"],
    [/🏆\s*综合演化积分\s*([\w.]+)\s*·\s*🌌\s*轮回\s*Ω(\d+)\s*·\s*🔬\s*科技\s*Lv\.(\d+)\s*·\s*⭐\s*升星\s*\+(\d+)★\s*·\s*📚\s*永久图鉴\s*(\d+\/\d+)\s*·\s*⚔️\s*最强战力\s*([\w.]+)\s*·\s*🗼\s*最高层\s*F(\d+)/g, "\u{1F3C6} Score $1 \xB7 \u{1F30C} \u03A9$2 \xB7 \u{1F52C} Tech Lv.$3 \xB7 \u2B50 +$4\u2605 \xB7 \u{1F4DA} Perm $5 \xB7 \u2694\uFE0F Power $6 \xB7 \u{1F5FC} Best F$7"],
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
    [/^（当前谱系加成\s*×/g, "(Affinity bonus \xD7"],
    [/🎟️\s*用券再来一包\s*\((\d+)\)/g, "\u{1F39F}\uFE0F Open Again with Ticket ($1)"],
    [/🎟️\s*用券开\s*10\s*包\s*\((\d+)\)/g, "\u{1F39F}\uFE0F Open 10 (Tickets: $1)"],
    [/已同步至\s*S1\s*云端\s*·\s*v(\d+)/g, "Synced to S1 Cloud \xB7 v$1"],
    [/·\s*今日([\d.]+)([×x])/g, "\xB7 Today $1\xD7"],
    [/「([^」]+)」需要\s*(\d+)\s*张，普通卡仅\s*(\d+)\s*张（将消耗\s*(\d+)\s*张稀有变体）/g, '"$1" needs $2 copies, only $3 Common (uses $4 rare variant)'],
    [/预计提纯\s*(\d+)\s*张多余普通卡，返还：/g, "Recycle $1 surplus Common cards for: "],
    [/将获得\s*\+(\d+)\s*暗物质\s*\(DM\)/g, "Gain +$1 Dark Matter (DM)"]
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
    "\u5F53\u524D\u666E\u901A\u5361\u6570\u91CF\u4E0D\u8DB3\uFF0C\u6B64\u6B21\u5408\u6210\u5C06\u6D88\u8017\u7A00\u6709\u53D8\u4F53\uFF08\u95EA\u5149/\u53D8\u5F02/\u539F\u521D\uFF09\uFF0C\u540C\u65F6\u4F1A\u5927\u5E45\u63D0\u9AD8\u8FDB\u5316\u4EA7\u7269\u7684\u53D8\u4F53\u6982\u7387\u3002\u786E\u5B9A\u7EE7\u7EED\u5417\uFF1F": "Not enough Common copies \u2014 evolving will consume rare variants (Shiny/Mutant/Primal), greatly boosting output variant odds. Continue?",
    \u5F53\u524D\u6CA1\u6709\u53EF\u5B89\u5168\u63D0\u7EAF\u7684\u591A\u4F59\u666E\u901A\u5361: "No safe surplus Common cards to recycle",
    "\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684\u300C": 'No available "',
    \u5F53\u524D\u6CA1\u6709\u5F85\u9009\u62E9\u7684\u7A81\u53D8\u8BCD\u6761: "No mutation choices pending",
    "\u5F53\u524D\u6CA1\u6709\u6EE1\u8DB3\u6761\u4EF6\u7684\u7A7A\u95F2\u5361\u724C\uFF08\u751F\u6001\u76D8\u6838\u5FC3 1 \u5F20\u5DF2\u53D7\u4FDD\u62A4\uFF09\u3002": "No eligible idle cards (1 core copy on board is protected).",
    "\u5F53\u524D\u76EE\u6807\uFF1A\u7A81\u7834\u7B2C": "Goal: Reach Stage ",
    "\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6CA1\u6709\u53EF\u5408\u6210\u7684\u914D\u65B9\u3002\u5148\u53BB\u5F00\u5361\u5305\u6216\u6302\u673A\u79EF\u6512\u8D44\u6E90\u5427\uFF01": "No craftable recipes match this filter. Open packs or idle to gather materials!",
    \u5F53\u524D\u8BC4\u7EA7: "Current Grade",
    "\u5F53\u65E5\u516C\u5E73\u8BD5\u70BC\u5361\u6C60\uFF08\u70B9\u51FB\u9009\u62E9 5 \u5F20\u51FA\u6218\uFF1A": "Today\u2019s Fair Pool (pick 5 cards: ",
    \u5FAE\u91CF\u6210\u5206\u5206\u6790: "Trace Compound Analysis",
    \u5FEB\u6377\u6495\u5F00: "Quick Tear",
    "\u606D\u559C\u8FBE\u6210\u5B87\u5B99\u5947\u70B9\uFF01": "Cosmic Singularity Achieved!",
    \u6210\u529F\u63D0\u7EAF: "Recycled ",
    \u6211\u521A\u5F00\u59CB\u73A9\u8FD9\u6B3E\u8D85\u4E0A\u5934\u7684\u5361\u724C\u6F14\u5316\u6E38\u620F: "I just started this cosmic card evolution game",
    \u6211\u5DF2\u6536\u96C6: "I have collected ",
    \u6211\u65B9\u8BD5\u70BC\u5C0F\u961F: "Your Trial Squad",
    \u6211\u65B9\u9F50\u5C04\u9020\u6210: "Squad volley dealt ",
    "\u6211\u7684\u4E13\u5C5E\u9080\u8BF7\u7801\uFF1A": "My Invite Code: ",
    "\u6216\u8005\u7C98\u8D34\u540C\u6B65\u53E3\u4EE4\u8986\u76D6\u6062\u590D\u5F53\u524D\u8D26\u53F7\u5B58\u6863\uFF1A": "Or paste a sync code to restore over this account:",
    \u6240\u5C5E\u8C31\u7CFB: "Affinity",
    \u624B\u52A8\u9009\u5361: "Pick Cards",
    "\u62BD\u53D6\uFF0C\u6216\u524D\u5F80\u5408\u6210\u9875\u7528\u7B2C": " pulls, or evolve using Stage ",
    \u6301\u6709\u53D8\u4F53: "Variants Owned",
    "\u6302\u673A\u79EF\u7D2F 120 RNA \u7EE7\u7EED\u5F00\u300C\u539F\u59CB\u6C64\u5361\u5305\u300D\u6536\u96C6\u4E0D\u540C\u5206\u5B50": "Gather 120 RNA to open more Primordial Soup Packs.",
    \u6F14\u5316\u9762\u677F\u4E0E\u91CC\u7A0B\u7891: "Evolution Dashboard & Milestones",
    "\u6309\u300C\u53EF\u5408\u6210 \u2192 \u5B8C\u6210\u5EA6\u964D\u5E8F\u300D\u667A\u80FD\u6392\u5E8F\uFF1B\u7CFB\u7EDF\u81EA\u52A8\u4F18\u5148\u6D88\u8017\u666E\u901A\u5361\uFF0C\u6D3E\u9063\u4E2D\u7684\u5361\u5DF2\u9501\u5B9A\u4FDD\u62A4": "Sorted by Craftable \u2192 Completion; uses Commons first and protects dispatched cards.",
    \u6309\u4F4F\u5361\u5305\u5C01\u53E3\u6A2A\u5411\u5212\u5F00: "Swipe across the seal to tear open",
    "\u6309\u4F4F\u6A2A\u5411\u5212\u5F00\u5C01\u53E3\uFF0C\u6216\u8F7B\u70B9\u81EA\u52A8\u6495\u5F00": "Drag across seal or click to tear open",
    "\u6392\u5E8F\uFF1A\u6309\u4EA7\u51FA \u2193": "Sort: Output \u2193",
    "\u6392\u5E8F\uFF1A\u6309\u5F20\u6570 \u2193": "Sort: Copies \u2193",
    "\u6392\u5E8F\uFF1A\u6309\u7A00\u6709\u5EA6 \u2193": "Sort: Rarity \u2193",
    "\u6392\u5E8F\uFF1A\u6309\u9636\u6BB5": "Sort: Stage",
    \u63D0\u7EAF\u6570\u91CF\u65E0\u6548: "Invalid recycle amount",
    "\u641C\u7D22\u4E2D\u6587/\u82F1\u6587/\u7A00\u6709\u5EA6\u2026": "Search name / rarity\u2026",
    "\u6495\u5F00\u300C": 'Open "',
    \u64A4\u79BB\u5E76\u7ED3\u675F\u672C\u8F6E: "Extract & End Run",
    \u6536\u8FDB\u56FE\u9274: "Store in Codex",
    "\u654C\u4EBA\u5F3A\u5EA6\u5C06\u6309\u961F\u5185\u6218\u529B\u8FDE\u7EED\u6307\u6570\u5339\u914D\uFF08\u53EF\u968F\u65F6\u64A4\u79BB\u4FDD\u7559\u5168\u90E8\u5DF2\u83B7\u5956\u52B1\uFF09\u3002": "Enemies scale smoothly with squad power (extract anytime keeping all rewards).",
    "\u65B0\u4EBA\u793C\u5305\u5DF2\u5230\u8D26\uFF1A\u539F\u59CB\u6C64\u5238 \xD72 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD71 + 150 RNA\uFF01": "Welcome gift received: Soup Ticket \xD72 + Primal Mutagen \xD71 + 150 RNA!",
    \u65B0\u7269\u79CD: "New Species",
    \u65E0\u6548\u7684\u7A81\u53D8\u8BCD\u6761\u9009\u9879: "Invalid mutation choice",
    \u65E0\u6548\u7684\u9080\u8BF7\u7801: "Invalid invite code",
    \u65E0\u6CD5\u4E3A\u81EA\u5DF1\u7684\u9080\u8BF7\u7801\u751F\u6210\u56DE\u6267: "Cannot generate receipt for own code",
    \u65E0\u76F8\u90BB\u589E\u76CA: "No adjacency buff",
    \u661F\u5C18\u4FE1\u53F7\u8FFD\u730E: "Stardust Signal Hunt",
    \u6635\u79F0\u5DF2\u66F4\u65B0: "Nickname updated",
    "\u6635\u79F0\u9700\u4E3A 1\u201320 \u4E2A\u5B57\u7B26": "Nickname must be 1\u201320 characters",
    "\u663E\u793A\u6635\u79F0\uFF08\u9009\u586B\uFF09": "Display name (optional)",
    \u666E\u653B: "Attack",
    \u667A\u6167\u4E4B\u706B: "Spark of Wisdom",
    \u667A\u80FD\u63A8\u8350: "Auto-Pick",
    "\u6682\u65E0\u4EA7\u51FA\u5361\u724C\uFF0C\u5148\u53BB\u5F00\u4E00\u5305\u5427\uFF01": "No producing cards yet \u2014 open a pack!",
    "\u672A\u5F00\u59CB\u7684\u59D4\u6258\u5DF2\u5237\u65B0\uFF01": "Idle expeditions refreshed!",
    "\u672A\u627E\u5230\u8BE5\u9080\u8BF7\u7801\uFF0C\u8BF7\u6838\u5BF9\u540E\u91CD\u8BD5": "Invite code not found \u2014 double-check it",
    \u672A\u77E5\u5361\u5305: "Unknown Pack",
    \u672A\u77E5\u5361\u724C: "Unknown Card",
    \u672A\u77E5\u53D8\u4F53\u7C7B\u578B: "Unknown Variant",
    \u672A\u77E5\u59D4\u6258: "Unknown Expedition",
    \u672A\u77E5\u5FBD\u7AE0\u91CC\u7A0B\u7891: "Unknown Badge Milestone",
    "\u672A\u77E5\u706D\u7EDD\u707E\u5384 Boss": "Unknown Extinction Boss",
    \u672A\u77E5\u7684\u7A81\u53D8\u8BCD\u6761: "Unknown Mutation",
    "\u672A\u77E5\u8BF1\u53D8\u5242:": "Unknown Mutagen:",
    \u672A\u77E5\u8BF1\u53D8\u5242: "Unknown Mutagen",
    \u672A\u77E5\u9080\u8BF7\u91CC\u7A0B\u7891: "Unknown Invite Milestone",
    \u672A\u77E5\u91CC\u7A0B\u7891: "Unknown Milestone",
    "\u672C\u5730\u52A0\u5BC6\u5B58\u6863 \xB7 \u652F\u6301\u540C\u6B65\u7801\u8DE8\u7AEF\u8FC1\u79FB": "Local encrypted save \xB7 Sync code transfer",
    \u672C\u5730\u9080\u8BF7\u7801\u65E0\u6548: "Invalid local invite code",
    "\u672C\u8F6E\u5DF2\u83B7\u7A81\u53D8\uFF1A": "Mutations gained: ",
    "\u672C\u8F6E\u5DF2\u83B7\u8BF1\u53D8\u5242\uFF1A": "Mutagens gained: ",
    "\u672C\u8F6E\u5DF2\u843D\u888B\u8D44\u6E90\uFF1A": "Resources banked: ",
    "\u6750\u6599\u6216\u8D44\u6E90\u4E0D\u8DB3\uFF0C\u65E0\u6CD5\u5408\u6210": "Insufficient materials or resources",
    \u679A\u8BD5\u70BC\u5FBD\u7AE0: " trial badges",
    "\u67E5\u770B 10 \u9636\u8DEF\u7EBF": "View Roadmap",
    \u67E5\u770B\u5B8C\u6574\u56FE\u9274: "View Codex",
    \u67E5\u770B\u8BBE\u8BA1\u6570\u503C\u8868: "View Guide",
    "\u6838\u9500\u6210\u529F\uFF01\u6765\u81EA\u300C": 'Redeemed! From "',
    \u6838\u9500\u9886\u5361\u5305: "Redeem",
    \u69FD\u4F4D: "Slot",
    "\u6B21 \xB7 \u63D0\u7EAF": "\xD7 \xB7 Recycled ",
    "\u6B21 \xB7 \u7D2F\u8BA1\u62BD\u5361": "\xD7 \xB7 Total pulls ",
    "\u6B22\u8FCE\u56DE\u6765\uFF0C": "Welcome back, ",
    "\u6B63\u5728\u878D\u5408\u4EB2\u4EE3\u57FA\u56E0\u5E8F\u5217\u4E0E\u6F14\u5316\u80FD\u91CF\u2026": "Fusing parent genomes and evolutionary energy\u2026",
    "\u6BCF\u5C42\u6218\u80DC\u6355\u98DF\u8005\u5373\u523B\u843D\u888B\u8D44\u6E90\u4E0E\u5B9A\u5411\u8BF1\u53D8\u5242\uFF0C\u5E76\u53EF\u4ECE": "Each win banks resources & mutagens, plus pick 1 of ",
    "\u6BCF\u65E5\u5206\u4EAB\u7ACB\u9001 1 \u5F20\u5361\u5305\u5238 \xB7 \u597D\u53CB\u6253\u5F00\u9886 2 \u5238 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xB7 \u6838\u9500\u597D\u53CB\u56DE\u6267\u518D\u4EAB 1/3/5/10 \u9636\u68AF\u5927\u5956": "Daily share gives 1 Pack Ticket \xB7 Friends get 2 Tickets + Primal Mutagen \xB7 Redeem receipts for 1/3/5/10 tiers",
    \u6BCF\u65E5\u5C0F\u961F\u6700\u591A\u7F16\u5165: "Daily squad max size: ",
    \u6BCF\u65E5\u901F\u901A\u5854: "Daily Gauntlet",
    "\u6BCF\u6761\u6210\u7EE9\u5747\u5728\u670D\u52A1\u5668\u91CD\u653E\u786E\u5B9A\u6027\u79CD\u5B50\u6218\u6597\u6838\u9A8C\uFF0C\u675C\u7EDD\u7BE1\u6539\u5206\u6570\u3002": "Every score is deterministically replayed on the server to prevent tampering.",
    "\u6CA1\u6709\u5176\u4ED6\u53EF\u4E0A\u9635\u7684\u5361\u724C\u4E86\uFF0C\u5148\u53BB\u5F00\u5361\u5305\u5427\uFF01": "No other cards available to deploy \u2014 open more packs!",
    "\u6CA1\u6709\u5339\u914D\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u7684\u7269\u79CD\u3002": "No species match this filter.",
    \u6CA1\u6709\u53EF\u7528\u7684\u514D\u8D39\u5361\u5305\u5238: "No Free Pack Tickets available",
    "\u6CE8\u518C\u6210\u529F\uFF0C\u5DF2\u767B\u5F55\u4E3A": "Registered! Signed in as ",
    \u6CE8\u518C\u65B0\u8D26\u53F7: "Create Account",
    "\u6D3E\u51FA\u95F2\u7F6E\u4F4E\u9636\u5206\u5B50\u6216\u591A\u4F59\u526F\u672C\u6765\u6536\u96C6\u5BF9\u5E94\u65F6\u4EE3\u57FA\u7840\u8D44\u6E90\u3002": "Send idle molecules or spare copies to gather era resources.",
    "\u6D3E\u9063\u9009\u5361\uFF1A": "Pick Team: ",
    \u6DF1\u6D77\u7FA4\u843D\u8C03\u67E5: "Abyssal Colony Survey",
    \u6E05\u7A7A\u5F53\u524D\u5B58\u6863: "Reset Save",
    \u6E05\u7A7A\u751F\u6001\u76D8: "Clear Board",
    \u6E05\u7A7A\u91CD\u9009: "Clear Selection",
    \u6E38\u5BA2\u73A9\u5BB6: "Guest Player",
    \u6F14\u5316\u5206\u652F\u6D4B\u7ED8: "Evolution Branch Mapping",
    \u6F14\u5316\u65B0\u670B\u53CB: "New Evolution Friend",
    \u6F6E\u95F4\u5E26\u91C7\u6837: "Intertidal Sampling",
    \u70B9\u5F00\u573A\u51B2\u51FB\u4F24\u5BB3: " opening shock DMG",
    \u70B9\u51B2\u51FB\u4F24\u5BB3: " shock DMG",
    "\u70B9\u51FB\u5373\u53EF\u653E\u5165\u751F\u6001\u76D8\uFF0C\u4EAB\u6709 100% \u4EA7\u51FA\u5E76\u89E6\u53D1\u8C31\u7CFB\u7F81\u7ECA\u4E0E\u7AD9\u4F4D\u52A0\u6210": "Click to deploy onto Ecosystem Board for 100% output, synergies & adjacency buffs.",
    \u70B9\u51FB\u67E5\u770B\u4EB2\u4EE3\u83B7\u53D6\u65B9\u5F0F: "Click to see how to get parents",
    \u70B9\u51FB\u67E5\u770B\u7B2C: "Click to view Stage ",
    \u70B9\u51FB\u79FB\u51FA\u5C0F\u961F: "Click to remove",
    "\u70B9\u51FB\u7F16\u5165 (": "Click to add (",
    "\u70B9\u51FB\u9009\u5165\u6216\u79FB\u51FA\uFF1B\u540C\u8C31\u7CFB \u22652 \u5F20\u6FC0\u6D3B\u5C0F\u961F\u6218\u6597\u7F81\u7ECA\uFF08\u4E0D\u4F1A\u5F71\u54CD\u751F\u6001\u76D8\u4EA7\u51FA\u4E0E\u6D3E\u9063\uFF09": "Click to toggle; 2+ same affinity triggers combat synergy (independent of Ecosystem Board).",
    \u70B9\u51FB\u9009\u62E9\u5361\u724C\u4E0A\u9635: "Click to deploy a card",
    "\u70B9\u51FB\u9009\u62E9\u6B64\u7A81\u53D8 \u2192": "Pick this mutation \u2192",
    "\u70B9\u9009\u6FC0\u6D3B\u540E\u5F00\u5305\u81EA\u52A8\u6D88\u8017 1 \u652F": "Click to activate (uses 1 per pack)",
    \u70ED\u6CC9\u8FB9\u7F18\u91C7\u96C6: "Hydrothermal Vent Harvest",
    "\u7269\u79CD\u56FE\u9274\u6536\u96C6\u8FBE\u5230 35 \u79CD": "Discover 35 species in the Codex",
    \u7279\u6027\u5B9A\u4F4D: "Trait Role",
    "\u72C2\u66B4\u589E\u4F24\uFF08\u5F53\u524D\u653B": "Enrage (ATK ",
    \u73A9\u5BB6: "Player",
    "\u751F\u547D\uFF09\uFF0C\u53EF\u5F3A\u5316\u5361\u724C\u6216\u8C03\u6574\u514B\u5236\u8C31\u7CFB\u540E\u518D\u6218": " HP left) \u2014 upgrade cards or counter affinity",
    "\u751F\u6001\u76D8\u5DF2\u6EE1\uFF08": "Board full (",
    \u7528\u4E8E\u5408\u6210\u7B2C: "Used to craft Stage ",
    "\u7528\u6237\u540D\u9700\u4E3A 3\u201316 \u4F4D\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\u6216\u4E2D\u6587": "Username: 3\u201316 letters, numbers, or underscores",
    "\u7528\u6237\u540D\uFF083\u201316 \u4F4D\u5B57\u6BCD/\u6570\u5B57/\u4E0B\u5212\u7EBF/\u4E2D\u6587\uFF09": "Username (3\u201316 chars)",
    \u75BE\u98CE: "Swift Storm",
    \u76D8\u9762: "Board",
    "\u76F4\u8FBE\u94FE\u63A5\uFF1A": "Play link: ",
    "\u770B\u56FE\u9274 (": "Codex (",
    "\u771F\u6838\u5361\u5305\u5238 \xD71": "Eukaryote Pack Ticket \xD71",
    \u771F\u6838\u9769\u547D: "Eukaryotic Revolution",
    \u77AC\u95F4\u7ED3\u7B97: "Instant",
    "\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u8D26\u53F7/\u6E38\u5BA2\u7684\u5168\u90E8\u5361\u724C\u3001\u8D44\u6E90\u548C\u7EDF\u8BA1\u8FDB\u5EA6\u91CD\u65B0\u5F00\u59CB\u5417\uFF1F": "Reset all cards, resources, and progress for this save?",
    \u786E\u8BA4\u51FA\u53D1: "Confirm Dispatch",
    "\u786E\u8BA4\u53EC\u56DE\uFF1F\u5C06\u653E\u5F03\u672C\u6B21\u59D4\u6258\u8FDB\u5EA6\u4E0E\u5956\u52B1\uFF0C\u5E76\u7ACB\u5373\u91CA\u653E\u9501\u5B9A\u7684\u5361\u724C\u3002": "Recall expedition? You forfeit this run\u2019s progress/rewards and unlock all cards.",
    "\u79BB\u7EBF\u7ED3\u7B97\u65F6\u957F\uFF1A": "Offline duration: ",
    \u79CD\u539F\u59CB\u6C64: " Soup species",
    "\u79CD\u7269\u79CD\uFF0C\u53EF\u7EE7\u7EED\u8865\u9F50\u5168\u90E8\u5168\u606F\u56FE\u9274\u4E0E\u7A00\u6709\u53D8\u4F53\u3002": " species \u2014 keep collecting variants!",
    "\u79CD\u751F\u547D\u5F62\u6001 \xB7 \u5DF2\u5F00": " species \xB7 Opened ",
    "\u79FB\u52A8\u9F20\u6807\u8F6C\u52A8\u5361\u5305\u5149\u5F71 \xB7 \u5212\u5F00\u5C01\u53E3\u6216\u8F7B\u70B9\u76F4\u63A5\u6495\u5F00 \xB7 \u6309": "Move cursor to tilt foil \xB7 Swipe seal or click to tear \xB7 Press ",
    \u7A00\u6709\u7A81\u53D8: "Rare Mutation",
    "\u7A7A\u95F2\u53EF\u6D3E\u9063\u5361\u724C\u4E0D\u8DB3\uFF08\u9700\u8981": "Not enough idle cards (need ",
    \u7ACB\u5373\u653E\u5F03\u672C\u8F6E\u5956\u52B1\u5E76\u91CA\u653E\u9501\u5B9A\u5361\u724C: "Forfeit run rewards and unlock cards",
    \u7ACB\u5373\u9886\u53D6\u65B0\u4EBA\u793C\u5305: "Claim Welcome Gift",
    "\u7ACB\u9886\u65B0\u4EBA\u5927\u793C\u5305\uFF1A": "Claim Welcome Bundle: ",
    \u7ACB\u9886\u65B0\u4EBA\u793C\u5305: "Claim Gift",
    "\u7B2C 1\u20136 \u9636\u53EF\u901A\u8FC7\u5361\u5305\u9010\u9636\u89E3\u9501\u83B7\u53D6\uFF1B\u7B2C 7\u201310 \u9636\uFF08\u667A\u6167\u90E8\u843D \u2192 \u5947\u70B9\uFF09\u4EC5\u80FD\u901A\u8FC7\u5408\u6210\u8FDB\u5316\u89E3\u9501\u3002": "Stages 1\u20136 drop from packs; Stages 7\u201310 (Tribe \u2192 Singularity) are craft-only.",
    "\u7B2C 2 \u6B65\uFF1A\u89E3\u9501\u300C\u539F\u6838\u5361\u5305\u300D\uFF08": "Step 2: Unlock Prokaryote Pack (",
    "\u7B2C 3 \u6B65\uFF1A\u83B7\u53D6\u7B2C 2 \u9636\u300C\u539F\u6838\u7EC6\u80DE\u300D\u5F00\u59CB\u4EA7 DNA": "Step 3: Get any Stage 2 Prokaryote to produce DNA",
    "\u7B2C 7\u201310 \u9636\u65E0\u6CD5\u901A\u8FC7\u5F00\u5305\u83B7\u5F97\uFF0C\u5FC5\u987B\u7528\u4E0A\u4E00\u9636\u7269\u79CD\u914D\u5408\u8D44\u6E90\u9010\u7EA7\u5408\u6210\uFF0C\u76F4\u81F3\u8BDE\u751F\u300C\u6700\u521D\u7684\u706B\u82B1\u300D\u3002": "Stages 7\u201310 cannot drop from packs \u2014 craft tier by tier until The First Spark.",
    \u7B49\u5305: " packs",
    "\u7BA1\u7406\u8D26\u53F7 (": "Account (",
    "\u7C98\u8D34 EVO2- \u5F00\u5934\u7684\u540C\u6B65\u53E3\u4EE4\u2026": "Paste EVO2- sync code\u2026",
    "\u7C98\u8D34\u4E4B\u524D\u5BFC\u51FA\u7684\u5B58\u6863 JSON\uFF1A": "Paste exported save JSON:",
    \u7C98\u8D34\u4ECE\u5176\u4ED6\u8BBE\u5907\u5BFC\u51FA\u7684: "Paste exported ",
    "\u7C98\u8D34\u597D\u53CB\u53D1\u6765\u7684 EVO2-ACK- \u56DE\u6267\u7801\uFF0C\u6BCF\u6838\u9500 1 \u4F4D\u7ACB\u9001 1 \u5F20\u5361\u5305\u5238 + \u8BF1\u53D8\u5242": "Paste friend\u2019s EVO2-ACK- receipt for 1 Pack Ticket + Mutagen each",
    "\u7EC8\u5C40\u51B2\u523A\uFF1A\u5408\u6210\u7B2C": "Final Push: Craft Stage ",
    "\u7EC8\u5C40\u5408\u6210\uFF1A\u9700\u96C6\u9F50\u5168\u90E8 2 \u5F20\u7B2C 9 \u9636\u661F\u8FB0\u5361 +": "Final Craft: both Stage 9 Stellar cards + ",
    \u7EC8\u6781\u5F62\u6001: "Final Form",
    \u7EC8\u6781\u661F\u8FB0\u6536\u85CF\u8D44\u6E90: "Endgame stellar resource",
    "\u7ED1\u5B9A\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5": "Binding failed \u2014 please try again later",
    "\u7F16\u7EC4\u8BD5\u70BC\u5C0F\u961F\uFF08": "Edit Trial Squad (",
    "\u83B7\u5F97\u6700\u521D 5 \u5F20\u5316\u5B66\u5206\u5B50\u5361\u5E76\u5F00\u59CB\u6BCF\u79D2\u81EA\u52A8\u4EA7\u51FA RNA\uFF0C\u540E\u7EED\u5361\u5305\u548C\u5408\u6210\u9636\u6BB5\u4F1A\u968F\u6536\u96C6\u9010\u6B65\u89E3\u9501\u3002": "Pull your first 5 molecules to generate RNA/s and unlock higher packs and crafting.",
    "\u83B7\u5F97\u9996\u4E2A\u95EA\u5149 / \u53D8\u5F02 / \u539F\u521D\u53D8\u4F53": "Pull your first Shiny / Mutant / Primal variant",
    "\u89E3\u9501\u7B2C 3 \u9636\u771F\u6838\u7EC6\u80DE\u7269\u79CD": "Unlock a Stage 3 Eukaryote species",
    "\u89E3\u9501\u7B2C 4 \u9636\u591A\u7EC6\u80DE\u751F\u547D": "Unlock a Stage 4 Multicellular species",
    "\u89E3\u9501\u7B2C 5 \u9636\u8FDC\u53E4\u6D77\u6D0B\u751F\u7269": "Unlock a Stage 5 Ancient Ocean species",
    \u8BBE\u7F6E\u767B\u5F55\u5BC6\u7801: "Set password",
    \u8BD5\u70BC\u5C0F\u961F\u4E2D\u6CA1\u6709\u6709\u6548\u6301\u6709\u7684\u5361\u724C: "No owned cards in trial squad",
    "\u8BE5\u5361\u5305\u5C1A\u672A\u89E3\u9501\uFF1A": "Pack locked: ",
    \u8BE5\u56DE\u6267\u7801\u5C5E\u4E8E\u9080\u8BF7\u7801: "That is an invite code, not a receipt",
    \u8BE5\u59D4\u6258\u5F53\u524D\u4E0D\u53EF\u51FA\u53D1: "Expedition cannot start right now",
    \u8BE5\u59D4\u6258\u5F53\u524D\u4E0D\u53EF\u53EC\u56DE: "Expedition cannot be recalled right now",
    \u8BE5\u5FBD\u7AE0\u5956\u52B1\u5DF2\u9886\u53D6: "Badge reward already claimed",
    "\u8BE5\u7528\u6237\u540D\u5DF2\u88AB\u6CE8\u518C\uFF0C\u8BF7\u76F4\u63A5\u767B\u5F55\u6216\u66F4\u6362\u7528\u6237\u540D": "Username already taken \u2014 sign in or pick another",
    \u8BE5\u9080\u8BF7\u5956\u52B1\u5DF2\u9886\u53D6: "Invite reward already claimed",
    \u8BE5\u91CC\u7A0B\u7891\u5956\u52B1\u5DF2\u9886\u53D6: "Milestone reward already claimed",
    \u8BE5\u91CC\u7A0B\u7891\u5C1A\u672A\u8FBE\u6210: "Milestone not reached yet",
    "\u8BF7\u5148\u5B8C\u6210\u4ECA\u65E5\u81F3\u5C11 1 \u573A\u6BCF\u65E5\u6311\u6218\u540E\u518D\u5BFC\u51FA\u6218\u7EE9\u7801": "Finish at least 1 Daily Challenge today before copying code",
    "\u8BF7\u5148\u5F00\u5361\u5305\u83B7\u53D6\u7269\u79CD\u5361\u724C\uFF0C\u518D\u5F00\u59CB\u722C\u5854\u6311\u6218": "Open a pack to get cards before starting the Tower",
    "\u8BF7\u5148\u5F00\u5361\u5305\u83B7\u53D6\u7269\u79CD\u5361\u724C\uFF0C\u518D\u7EC4\u5EFA\u8BD5\u70BC\u5C0F\u961F": "Open a pack to get cards before building a squad",
    "\u8BF7\u5148\u81F3\u5C11\u4E0A\u9635 1 \u5F20\u7269\u79CD\u5361\u724C\u5230\u8BD5\u70BC\u5C0F\u961F": "Deploy at least 1 card to your trial squad",
    "\u8BF7\u6309 Ctrl+C \u590D\u5236\u9009\u4E2D\u53E3\u4EE4": "Press Ctrl+C to copy sync code",
    "\u8BF7\u6309 Ctrl+C \u590D\u5236\u9009\u4E2D\u56DE\u6267\u7801": "Press Ctrl+C to copy receipt code",
    "\u8BF7\u6309 Ctrl+C \u590D\u5236\u9009\u4E2D\u94FE\u63A5": "Press Ctrl+C to copy link",
    \u8C31\u7CFB\u6700\u9AD8\u52A0\u6210: "Top Affinity Bonus",
    "\u8D26\u53F7\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5148\u6CE8\u518C": "Account not found \u2014 please register first",
    "\u8D26\u53F7\u4E2D\u5FC3\uFF1A": "Account: ",
    \u8D44\u6E90\u4E0D\u8DB3: "Insufficient resources",
    \u8DE8\u7EAA\u5143\u8FDC\u5F81: "Cross-Era Expedition",
    \u8DF3\u8FC7\u5E76\u6536\u4E0B: "Skip & Collect",
    "\u8F93\u5165\u597D\u53CB\u9080\u8BF7\u7801\uFF0C\u4F8B\u5982 EVO-7K4M9P": "Enter friend code, e.g. EVO-7K4M9P",
    \u8FD4\u56DE\u722C\u5854\u9996\u9875: "Back to Tower",
    "\u8FDB\u5316\u5361\u5305 \xB7 Evolve Cards \u539F\u578B": "Card Evolution Game",
    \u8FDB\u5316\u5408\u6210\u6210\u529F: "Evolution Successful",
    "\u8FDB\u5316\u8C31\u7CFB\u94FE\uFF08\u70B9\u51FB\u8282\u70B9\u8DF3\u8F6C\uFF09\uFF1A": "Evolution Chain (click node):",
    \u8FDC\u5F81: "Expedition",
    "\u8FDF\u7F13\u52A0\u901F+40%": "Sluggish +40% SPD",
    \u9000\u51FA\u5230\u6E38\u5BA2: "Switch to Guest",
    \u9009\u62E9\u4E0A\u9635\u5361\u724C: "Select Card to Deploy",
    \u9009\u62E9\u5934\u50CF: "Choose Avatar",
    "\u901A\u8FC7\u5408\u6210\u89E3\u9501\u7B2C 7 \u9636\u667A\u6167\u90E8\u843D": "Craft a Stage 7 Tribe species",
    \u901A\u8FC7\u5408\u6210\u8FDB\u5316\u5373\u53EF\u89E3\u9501\u7B2C: "Evolve to unlock Stage ",
    "\u901F\u901A\u5854(3\u5C42)": "Gauntlet (3F)",
    "\u901F\u901A\u5854\u6298\u7B97\u5F97\u5206\uFF1A": "Gauntlet Score: ",
    "\u9057\u7269\u5DF2\u83B7\uFF1A": "Relics earned: ",
    "\u906D\u9047\u300C": 'Encountered "',
    \u9080\u8BF7\u7801\u6216\u597D\u53CB\u7801\u683C\u5F0F\u975E\u6CD5: "Invalid invite or friend code format",
    "\u9080\u8BF7\u7801\u683C\u5F0F\u4E0D\u6B63\u786E\uFF08\u5E94\u4E3A EVO- \u52A0 6 \u4F4D\u5B57\u6BCD/\u6570\u5B57\uFF0C\u4E0D\u542B 0/O/1/I\uFF09": "Invalid code format (EVO- + 6 chars, no 0/O/1/I)",
    \u9080\u8BF7\u7801\u683C\u5F0F\u4E0D\u6B63\u786E: "Invalid invite code format",
    "\u9080\u8BF7\u7801\uFF1A": "Invite Code: ",
    \u91C7\u6837: "Sample",
    "\u91CA\u653E\u707E\u5384\u6A2A\u626B\uFF01\u5168\u961F\u627F\u53D7": "unleashed AoE calamity! Squad took ",
    "\u91CC\u7A0B\u7891\u300C": 'Milestone "',
    "\u9636 \xB7": " \xB7",
    "\u9636\u300C": ' "',
    "\u9636\u4EE5\u4E0A\uFF09": "+)",
    \u9636\u5408\u6210\u9875\u9762: " crafting tab",
    \u9636\u5408\u6210: " crafting",
    "\u9636\u7269\u79CD\u8FDB\u5316\u3002": " species.",
    "\u9636\uFF01\u53EF\u901A\u8FC7": "! Obtain via ",
    "\u964D\u4E34 \xB7": " \xB7",
    \u9668\u77F3: "Meteor",
    \u9700\u5148\u6838\u9500: "Redeem ",
    \u9700\u5148\u83B7\u5F97\u7B2C: "Unlock Stage ",
    \u9700\u5148\u89E3\u9501: "Unlock ",
    \u9700\u5148\u9080\u8BF7: "Invite ",
    \u9700\u8981\u6070\u597D\u6D3E\u51FA: "Requires exactly ",
    "\u9884\u8BA1\u5927\u6210\u529F\uFF1A": "Est. Great Success: ",
    \u9884\u8BA1\u7EA6: "Est. ",
    "\u9886\u53D6\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5": "Claim failed \u2014 please try again later",
    "\u9996\u901A\u7269\u8D44\uFF1A": "First-Clear Loot: ",
    "\u9996\u901A\u9057\u7269\uFF1A": "First-Clear Relic: ",
    "\u9A8C\u5206\u901A\u8FC7\uFF01\u5DF2\u5BFC\u5165\u300C": 'Verified! Imported "',
    "\u9AD8\u56DE\u62A5\u8FDC\u5F81\uFF1A\u5E26\u56DE 1 \u5F20\u514D\u8D39\u5361\u5305\u5238\uFF08\u53EF 0 \u6D88\u8017\u76F4\u63A5\u5F00\u5305\uFF09+ \u5927\u91CF\u8D44\u6E90\uFF0C\u5927\u6210\u529F\u989D\u5916\u8D60\u5361\uFF01": "High-yield trip: 1 Free Pack Ticket + rich resources; bonus card on great success!",
    \u9ED8\u8BA4\u4E0E\u7528\u6237\u540D\u4E00\u81F4: "Defaults to username",
    "\u{1F308} \u539F\u521D\u53D8\u4F53 \xD730 \u964D\u4E16 \xB7": "\u{1F308} Primal \xD730 \xB7",
    "\u{1F310} \u5DF2\u901A\u8FC7\u670D\u52A1\u7AEF\u91CD\u653E\u9A8C\u5206\uFF0C\u5168\u670D\u6392\u540D #": "\u{1F310} Server-verified! Global Rank #",
    "\u{1F32A}\uFE0F \u6BCF\u65E5\u8BCD\u7F00\u300C\u75BE\u98CE\u7A81\u88AD\u300D\uFF01\u5F00\u573A\u5168\u961F\u989D\u5916\u627F\u53D7": '\u{1F32A}\uFE0F Daily affix "Swift Storm"! Extra opening shock DMG: ',
    "\u{1F331} \u4E0B\u6B21\u7E41\u884D\uFF1A": "\u{1F331} Next breed: ",
    "\u{1F331} \u751F\u673A\u7F81\u7ECA\u7E41\u884D\u4E86\u300C": '\u{1F331} Verdant synergy bred "',
    "\u{1F331} \u751F\u673A\u7F81\u7ECA\u7E41\u884D\u4E86": "\u{1F331} Verdant synergy bred ",
    "\u{1F33F}\u76F8\u90BB\u65FA\u76DB+18%": "\u{1F33F} Adjacent +18%",
    "\u{1F381} \u5DF2\u81EA\u52A8\u7ED1\u5B9A\u597D\u53CB": "\u{1F381} Auto-bound friend ",
    "\u{1F381} \u6536\u5230\u597D\u53CB\u9080\u8BF7\u7801": "\u{1F381} Invite code detected: ",
    "\u{1F381} \u6709": "\u{1F381} ",
    "\u{1F381} \u6BCF\u65E5\u9996\u6B21\u5206\u4EAB\u6210\u529F\uFF01\u5DF2\u8D60\u9001": "\u{1F381} Daily share bonus! Granted ",
    "\u{1F381} \u7528\u6211\u7684\u4E13\u5C5E\u94FE\u63A5\u6253\u5F00\u5373\u9886\uFF1A\u539F\u59CB\u6C64\u5361\u5305\u5238 \xD72 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD71 + 150 RNA": "\u{1F381} Open via my link for: Soup Ticket \xD72 + Primal Mutagen \xD71 + 150 RNA",
    "\u{1F381} \u9886\u53D6\u5956\u52B1\uFF08\u542B\u5927\u6210\u529F\u5224\u5B9A\uFF09": "\u{1F381} Claim Reward",
    "\u{1F396}\uFE0F \u89E3\u9501\u6210\u5C31\u5FBD\u7AE0\uFF1A": "\u{1F396}\uFE0F Badge Unlocked: ",
    "\u{1F39F}\uFE0F \u53D7\u9080\u597D\u53CB\u9886\u65B0\u4EBA\u5927\u793C\u5305\uFF08\u539F\u59CB\u6C64\u5238 \xD72 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD71 + 150 RNA\uFF09": "\u{1F39F}\uFE0F Invited Friend Gift (Soup Ticket \xD72 + Primal Mutagen \xD71 + 150 RNA)",
    "\u{1F39F}\uFE0F \u7528\u5238\u514D\u8D39\u5F00 (": "\u{1F39F}\uFE0F Use Ticket (",
    "\u{1F3AF} \u6F14\u5316\u91CC\u7A0B\u7891\uFF08\u5DF2\u9886\u53D6": "\u{1F3AF} Milestones (Claimed ",
    "\u{1F3C6} \u6311\u6218\u7ED3\u7B97\uFF1A": "\u{1F3C6} Battle Result: ",
    "\u{1F3C6} \u6BCF\u65E5\u516C\u5E73\u8BD5\u70BC \xB7": "\u{1F3C6} Daily Fair Trial \xB7",
    "\u{1F3C6} \u89E3\u9501\u6C38\u4E45\u57FA\u56E0\u9057\u7269\uFF1A": "\u{1F3C6} Relic Unlocked: ",
    "\u{1F3FA} \u57FA\u56E0\u9057\u7269": "\u{1F3FA} Relics",
    "\u{1F464} \u8D26\u53F7\u4E0E\u5B58\u6863\u540C\u6B65": "\u{1F464} Account & Sync",
    "\u{1F480} \u6311\u6218\u5931\u5229\uFF08\u654C\u65B9\u5269\u4F59": "\u{1F480} Defeat (Enemy left ",
    "\u{1F4A1} \u6311\u6218\u300C\u6F14\u5316\u8BD5\u70BC\u300D\u53EF\u8D62\u53D6\u6C38\u4E45\u57FA\u56E0\u9057\u7269\u4E0E\u5B9A\u5411\u8BF1\u53D8\u5242\uFF0C\u5F00\u5305\u65F6\u5B9A\u5411\u63D0\u9AD8\u76EE\u6807\u8C31\u7CFB\u6216\u95EA\u5149/\u53D8\u5F02\u51FA\u7387\u3002": "\u{1F4A1} Win Extinction Trials for permanent relics & targeted mutagens that boost pack odds.",
    "\u{1F4A5} \u5E0C\u514B\u82CF\u9C81\u4F2F\u649E\u51FB\uFF01\u5168\u961F\u5171\u627F\u53D7": "\u{1F4A5} Chicxulub impact! Total opening AoE DMG: ",
    "\u{1F4CA} \u4ECA\u65E5\u786E\u5B9A\u6027\u79CD\u5B50\u6392\u884C\u699C\uFF08": "\u{1F4CA} Today\u2019s Verified Seed Board (",
    "\u{1F4CB} \u590D\u5236\u6211\u7684\u56DE\u6267\u7801\u53D1\u7ED9\u597D\u53CB": "\u{1F4CB} Copy Receipt Code",
    "\u{1F4CB} \u590D\u5236\u94FE\u63A5": "\u{1F4CB} Copy Link",
    "\u{1F501} \u8DE8\u8BBE\u5907\u540C\u6B65\u53E3\u4EE4\uFF08EVO2\uFF09": "\u{1F501} Cross-Device Sync Code (EVO2)",
    "\u{1F525}\u4E3BC\u653E\u5927\xD71.25": "\u{1F525} Carry \xD71.25",
    "\u{1F525}\u7194\u706B\u7701\u6750 -": "\u{1F525} Ember Cost -",
    "\u{1F52E} \u53D8\u5F02\u53D8\u4F53 \xD78 \u964D\u4E34 \xB7": "\u{1F52E} Mutant \xD78 \xB7",
    "\u{1F5FC} \u4F7F\u7528\u5F53\u524D\u5C0F\u961F\u5F00\u59CB\u722C\u5854": "\u{1F5FC} Start Tower with Squad",
    "\u{1F5FC} \u6BCF\u65E5\u901F\u901A\u5854\uFF08": "\u{1F5FC} Daily Gauntlet (",
    "\u{1F5FC} \u98DF\u7269\u94FE\u722C\u5854 \xB7 \u8FDB\u5EA6\u7B2C": "\u{1F5FC} Rogue Tower \xB7 Floor ",
    "\u{1F5FC} \u98DF\u7269\u94FE\u8089\u9E3D\u722C\u5854\uFF08\u5171 10 \u5C42\uFF09": "\u{1F5FC} Food-Chain Rogue Tower (10 Floors)",
    "\u{1F6E1}\uFE0F \u53CD\u538B\u9636\u4FDD\u62A4\u5DF2\u5F00\u542F\uFF08\u6309\u6307\u6570\u6218\u529B\u4E0E\u961F\u5185\u6700\u9AD8\u9636\u52A8\u6001\u5B9A\u9636\uFF09\uFF1B\u6BCF\u5C42\u6BCF\u65E5\u9996\u901A\u9886\u5956\uFF08\u4ECA\u65E5\u5DF2\u9886": "\u{1F6E1}\uFE0F Anti-scaling protection ON (matches power & max stage). First clear rewards daily (claimed ",
    "\u{1F6E1}\uFE0F \u6BCF\u65E5\u626B\u8361\u9650\u5236\uFF1A\u6BCF\u53EA Boss \u6BCF\u65E5\u7B2C 1 \u6B21\u5168\u989D\u5956\u52B1\uFF0C\u7B2C 2\u20133 \u6B21 20% \u8D44\u6E90\uFF08\u65E0\u8BF1\u53D8\u5242\uFF09\uFF0C\u7B2C 4 \u6B21\u8D77\u4E3A\u514D\u8D39\u7EC3\u4E60\u3002": "\u{1F6E1}\uFE0F Sweep limits: 1st run 100%, 2nd\u20133rd 20% (no mutagen), 4th+ free practice.",
    "\u{1F6E1}\uFE0F\u5168\u76D8+5%\u5149\u73AF": "\u{1F6E1}\uFE0F +5% Board Aura",
    "\u{1F916} \u667A\u80FD\u6311\u95F2\u7F6E\u5361\u51FA\u53D1": "\u{1F916} Auto-Pick & Dispatch",
    "\u{1F9EA} \u5B9A\u5411\u8BF1\u53D8\u5242\u6CE8\u5165\uFF1A": "\u{1F9EA} Infuse Mutagen: ",
    "\u{1F9EA} \u5DF2\u6CE8\u5165\u6D88\u8017\uFF1A": "\u{1F9EA} Infused & spent: ",
    "\u{1F9EA}\u300A\u8FDB\u5316\u5361\u5305 Evolve Cards\u300B\u2014 \u4ECE\u539F\u59CB\u6C64\u5316\u5B66\u5206\u5B50\u4E00\u8DEF\u5408\u6210\u5230\u5B87\u5B99\u5947\u70B9\uFF01": "\u{1F9EA} Card Evolution Game \u2014 evolve from primordial molecules to cosmic singularity!",
    "\u{1F9EC} \u57FA\u56E0\u878D\u5408\u4E2D\u2026": "\u{1F9EC} Fusing genomes\u2026",
    "\u{1F9EC} \u6D3B\u8DC3\u751F\u6001\u76D8\u4E0E 6 \u8C31\u7CFB\u7F81\u7ECA": "\u{1F9EC} Ecosystem Board & 6 Synergies",
    "\u{1F9EC} \u7F3A\u53E3\u4EB2\u4EE3\u5361 \xD71 +": "\u{1F9EC} Missing Parent \xD71 +",
    "\u{1F9ED} 10 \u9636\u6F14\u5316\u83B7\u53D6\u6D41\u7A0B": "\u{1F9ED} 10-Stage Evolution Roadmap",
    "\u{1F9ED} \u67E5\u770B\u5B8C\u6574 10 \u9636\u83B7\u53D6\u6D41\u7A0B": "\u{1F9ED} Full 10-Stage Roadmap",
    "\u{1F9ED} \u79BB\u7EBF\u5B8C\u6210\u6D3E\u9063": "\u{1F9ED} Expeditions finished offline",
    "\u{1F9ED} \u95F2\u7F6E\u5361\u6F14\u5316\u6D3E\u9063\u59D4\u6258": "\u{1F9ED} Idle Card Expeditions",
    "\uFF01\u65B0\u4EBA\u793C\u5305\u5DF2\u5230\u8D26\uFF1A\u539F\u59CB\u6C64\u5238 \xD72 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD71 + 150 RNA": "! Welcome gift received: Soup Ticket \xD72 + Primal Mutagen \xD71 + 150 RNA",
    "\uFF08\u4EC5\u5217\u672A\u4E0A\u9635\u6216\u591A\u4F59\u7A7A\u95F2\u526F\u672C\uFF09": "(benched & spare copies only)",
    "\uFF08\u5C42\u5206": "(Floor pts ",
    "\uFF08\u5DF2\u6309\u7A00\u6709\u5EA6\u6392\u5E8F\uFF09": "(sorted by rarity)",
    "\uFF08\u5F53\u524D\u8C31\u7CFB\u52A0\u6210 \xD7": "(Affinity bonus \xD7",
    "\uFF08\u654C\u5B9A\u9636": "(Enemy S",
    "\uFF08\u6BCF\u4E2A\u5B58\u6863\u7EC8\u8EAB\u9650\u9886 1 \u6B21\u65B0\u4EBA\u793C\uFF09": "(1 welcome gift per save)",
    "\uFF08\u73B0\u6709": "(Owned ",
    "\uFF09\u5DF2\u6838\u9500\u8FC7\uFF0C\u4E0D\u80FD\u91CD\u590D\u9886\u53D6": ") already redeemed",
    "\uFF09\uFF0C\u8BF7\u5148\u4E0B\u9635\u4E00\u5F20\u5361\u724C\u6216\u63D0\u5347\u6F14\u5316\u9636\u6BB5\u6269\u5BB9": ") \u2014 remove a card or advance era to expand",
    "\uFF09\uFF0C\u91CD\u590D\u6311\u6218\u4ECD\u53EF\u51B2\u5C42\u5237\u65B0\u7EAA\u5F55\u4E0E\u89E3\u9501\u6210\u5C31\u3002": "); replays still count for best floor & badges.",
    "\uFF0C\u4E0E\u4F60\u7684": ", paired with your ",
    "\uFF0C\u5E76\u81EA\u52A8\u751F\u6210\u56DE\u6267\u7801\u53D1\u56DE\u7ED9\u597D\u53CB\u9886\u5956\u3002": " and auto-generate a receipt code for your friend.",
    "\uFF0C\u6765\u4E00\u8D77\u6495\u5361\u5305\u3001\u6253\u5927\u706D\u7EDD Boss \u722C\u5854\uFF01": " \u2014 come open packs and fight Extinction Bosses!",
    "\uFF0C\u7EAF\u62FC\u914D\u961F\u514B\u5236\u4E0E\u8BCD\u7F00\u5E94\u5BF9\uFF01": " \u2014 pure squad synergy & counter play!",
    "\uFF0C\u96C6\u9F50 6 \u79CD\u5373\u89E3\u9501\u539F\u6838\u5361\u5305\u3002": " \u2014 collect 6 species to unlock Prokaryote Pack.",
    // === v3 实测补漏 ===
    "\u52A0\u5206\u7279\u6027\uFF1A": "Bonus Trait: ",
    \u672A\u89E3\u9501\u9057\u7269: "Locked Relic",
    \u53D1\u8D77\u6311\u6218: "Challenge",
    \u4E0B\u4E00\u76EE\u6807: "Next Goal",
    \u672A\u5230\u8FBE: "Not Reached",
    \u53BB\u5F00\u5361\u5305: "Open Packs",
    \u4EC5\u770B\u5F53\u524D\u53EF\u5408\u6210: "Craftable Only",
    "\u539F\u59CB\u6C64/\u539F\u6838\u5305": "Soup / Prokaryote Packs",
    "\u539F\u6838/\u771F\u6838\u5305": "Prokaryote / Eukaryote Packs",
    "\u771F\u6838/\u591A\u7EC6\u80DE\u5305": "Eukaryote / Multicell Packs",
    "\u591A\u7EC6\u80DE/\u5BD2\u6B66\u7EAA\u5305": "Multicell / Cambrian Packs",
    \u5BD2\u6B66\u7EAA\u5305: "Cambrian Pack",
    \u591A\u7EC6\u80DE\u5305: "Multicell Pack",
    \u771F\u6838\u5305: "Eukaryote Pack",
    \u539F\u6838\u5305: "Prokaryote Pack",
    \u539F\u59CB\u6C64\u5305: "Soup Pack",
    // === v4 清除最后 9 处英文残词 ===
    "\u514D\u8D39\u51B7\u5374\uFF1A": "Free CD: ",
    "\u2694\uFE0F \u6311\u6218\u6BCF\u65E5 Boss\uFF08\u9996\u80DC\u5956\uFF09": "\u2694\uFE0F Fight Daily Boss (1st Win)",
    "\u2694\uFE0F \u6311\u6218\u6BCF\u65E5 Boss\uFF08\u51B2\u5206\uFF09": "\u2694\uFE0F Fight Daily Boss (Score)",
    "\u{1F5FC} \u6311\u6218 3 \u5C42\u901F\u901A\u5854\uFF08\u9996\u901A\u5238\uFF09": "\u{1F5FC} Run 3-Floor Gauntlet (1st Ticket)",
    "\u{1F5FC} \u6311\u6218 3 \u5C42\u901F\u901A\u5854\uFF08\u51B2\u5206\uFF09": "\u{1F5FC} Run 3-Floor Gauntlet (Score)",
    "\u672C\u673A\u591A\u8D26\u53F7\u4E0E 6 \u652F\u56FA\u5B9A\u79CD\u5B50 NPC \u6A21\u62DF\u57FA\u51C6\u5BF9\u7167\u699C\uFF0C\u540C\u65F6\u652F\u6301\u5BFC\u5165\u597D\u53CB EVO2-SCORE- \u6218\u7EE9\u7801 PK\u3002": "Local saves & 6 seeded NPC benchmark squads \u2014 also supports verified friend EVO2-SCORE- imports.",
    "\u7EAF\u9759\u6001\u6A21\u5F0F\u8BF4\u660E\uFF1A\u542B 6 \u652F\u56FA\u5B9A\u79CD\u5B50 NPC \u6A21\u62DF\u57FA\u51C6\u961F\u3001\u672C\u673A\u591A\u8D26\u53F7\u4E0E\u5DF2\u91CD\u653E\u9A8C\u771F\u7684\u597D\u53CB\u6218\u7EE9\u7801\u3002": "Includes 6 seeded NPC benchmark squads, local saves, and replay-verified friend score codes.",
    "\u591A\u7EC6\u80DE/\u5BD2\u6B66\u7EAA\u5927\u7206\u53D1\u5305": "Multicell / Cambrian Packs",
    "\u539F\u59CB\u6C64/\u539F\u6838\u7B49\u5305": "Soup / Prokaryote Packs",
    "\u539F\u6838/\u771F\u6838\u7B49\u5305": "Prokaryote / Eukaryote Packs",
    "\u771F\u6838/\u591A\u7EC6\u80DE\u7B49\u5305": "Eukaryote / Multicell Packs",
    "\u591A\u7EC6\u80DE/\u5BD2\u6B66\u7EAA\u7B49\u5305": "Multicell / Cambrian Packs",
    \u5BD2\u6B66\u7EAA\u5361\u5305\u5238: "Cambrian Pack Ticket",
    \u591A\u7EC6\u80DE\u5361\u5305\u5238: "Multicell Pack Ticket",
    \u539F\u6838\u5361\u5305\u5238: "Prokaryote Pack Ticket",
    \u539F\u59CB\u6C64\u5361\u5305\u5238: "Soup Pack Ticket",
    \u5BD2\u6B66\u7EAA\u5361\u5305: "Cambrian Pack",
    \u539F\u6838: "Prokaryote",
    \u771F\u6838: "Eukaryote",
    \u5BD2\u6B66\u7EAA: "Cambrian",
    // === v6 稀有卡 5 档横幅/悬念词条 + 账号按钮修复 ===
    "\u{1F464} \u6CE8\u518C/\u767B\u5F55\u8D26\u53F7": "\u{1F464} Register / Sign In",
    \u9AD8\u80FD\u6CE2\u52A8: "High Energy",
    \u795E\u8BDD\u5171\u9E23: "Mythic Aura",
    \u5947\u70B9\u964D\u4E34: "Cosmic Surge",
    \u70B9\u51FB\u7FFB\u5F00: "Tap to Flip",
    "\u{1F308} \u539F\u521D\u53D8\u4F53 \xD730 \xB7 \u5B87\u5B99\u89C9\u9192 \xB7": "\u{1F308} PRIMAL \xD730 \xB7 COSMIC AWAKENING \xB7",
    "\u964D\u4E16 \xB7": "DESCENDS \xB7",
    "\u5B87\u5B99\u89C9\u9192 \xB7": "COSMIC AWAKENING \xB7",
    \u67E5\u770B\u83B7\u53D6\u8DEF\u7EBF: "Unlock Guide",
    // === 单字精确标签（Layer 0 精确匹配，不参与子串替换） ===
    "\uFF0C\u4F59": ", left ",
    \u83B7\u5F97\u6700\u521D: "Pull your first ",
    "\u5F20\u5316\u5B66\u5206\u5B50\u5361\u5E76\u5F00\u59CB\u6BCF\u79D2\u81EA\u52A8\u4EA7\u51FA RNA": " molecule cards to start producing RNA/s",
    \u5F53\u524D\u5DF2\u6536\u96C6: "Collected so far ",
    \u9700: "Need",
    \u5206: "pts",
    \u5C42: "F",
    \u4F59: "left",
    // === v10 派遣分档、外置战斗速度与阶梯肉鸽爬塔 ===
    "\u6218\u6597\u901F\u5EA6\uFF1A": "Battle Speed: ",
    \u77AC\u95F4: "Instant",
    "\u77ED\u9014\u52D8\u63A2\uFF1A\u6D3E\u51FA\u95F2\u7F6E\u4F4E\u9636\u5206\u5B50\u6216\u591A\u4F59\u526F\u672C\u6765\u6536\u96C6\u5BF9\u5E94\u65F6\u4EE3\u57FA\u7840\u8D44\u6E90\u3002": "Short Survey: Send idle low-tier cards to gather era resources.",
    "\u4E2D\u7A0B\u91C7\u6837\uFF1A\u5B8C\u6210\u540E\u76F4\u63A5\u5E26\u56DE 1 \u5F20\u6025\u9700\u7684\u5408\u6210\u4EB2\u4EE3\u5361\uFF08\u4F18\u5148\u8865\u7F3A\u53E3\uFF09+ \u4E30\u539A\u8D44\u6E90\u3002": "Sampling Run: Brings back 1 missing parent card plus rich resources.",
    "\u9AD8\u56DE\u62A5\u8FDC\u5F81\uFF1A\u8017\u65F6\u968F\u5361\u5305\u5C42\u7EA7\u9012\u589E\uFF0C\u5E26\u56DE 1 \u5F20\u514D\u8D39\u5361\u5305\u5238 + \u5927\u91CF\u8D44\u6E90\uFF08\u5927\u6210\u529F\u989D\u5916\u8D60\u5361\uFF09\u3002": "Deep Expedition: Duration scales with pack tier; awards a free Pack Ticket + huge resources.",
    \u5B58\u6863\u4E0E\u504F\u597D\u8BBE\u7F6E: "Save & Preferences",
    "\u6BCF 8 \u79D2\u81EA\u52A8\u4FDD\u5B58": "Autosaves every 8s",
    "\u96BE\u5EA6\u4E0E\u5956\u52B1\u9010\u5C42\u98D9\u5347\uFF1AF3/F8/F9 \u7CBE\u82F1\u673A\u5236 \xB7 F5/F10 \u9996\u9886\u6389\u5238 \xB7 F8\u2013F10 \u989D\u5916\u6389\u7F3A\u53E3\u4EB2\u4EE3\u5361": "Escalating risk & rewards: Elites at F3/F8/F9 \xB7 Boss Tickets at F5/F10 \xB7 Parent cards at F8\u2013F10",
    \u6D45\u5C42: "Shallow",
    \u7CBE\u82F1: "Elite",
    \u6DF1\u6E0A: "Abyss",
    "\u534A\u7A0B Boss": "Mid-Boss",
    \u4E2D\u6DF1\u5C42: "Deep",
    \u9AD8\u5371: "Hazard",
    \u5B88\u95E8\u9738\u4E3B: "Gatekeeper",
    \u7EC8\u7109\u9876\u70B9: "Apex Boss",
    "\u6D45\u5C42\u6355\u98DF\u8005\uFF0C\u65E0\u989D\u5916\u673A\u5236\uFF0C\u9002\u5408\u70ED\u8EAB\u53E0\u7A81\u53D8\u3002": "Shallow predator with no special mechanic \u2014 great for warming up.",
    "\u653B\u51FB\u7565\u589E\u7684\u7FA4\u5C45\u730E\u624B\uFF0C\u7A33\u6B65\u63A8\u8FDB\u5373\u53EF\u3002": "Slightly stronger pack hunter \u2014 push forward steadily.",
    "\u7CBE\u82F1\u5C42\uFF1A\u6BCF 2 \u56DE\u5408\u56DE\u590D 5% \u751F\u547D\uFF08\u9700\u7206\u53D1\u538B\u5236\uFF09\u3002": "Elite: Heals 5% HP every 2 rounds (burst it down).",
    "\u6DF1\u6E0A\u5BD2\u6D41\uFF1A\u6BCF 2 \u56DE\u5408\u51BB\u7ED3\u964D\u4F4E\u5168\u961F\u653B\u51FB -25%\u3002": "Abyss Chill: Freezes squad (-25% ATK) every 2 rounds.",
    "\u534A\u7A0B\u9996\u9886\uFF1A\u6BCF 2 \u56DE\u5408\u6C38\u4E45\u653B\u51FB +10%\uFF0C\u901A\u5173\u6389\u5361\u5305\u5238\uFF01": "Mid-Boss: Gains +10% ATK every 2 rounds \u2014 drops a Pack Ticket!",
    "\u5C04\u7EBF\u6E17\u900F\uFF1A\u5B9A\u671F\u65E0\u89C6\u90E8\u5206\u62A4\u76FE\u7A7F\u900F\u6253\u51FB\u5355\u4F53\u3002": "Gamma Pierce: Periodically bypasses shield on one target.",
    "\u7194\u5CA9\u55B7\u53D1\uFF1A\u6BCF 2 \u56DE\u5408\u6A2A\u626B\u5168\u961F\u9020\u6210\u707C\u70E7\u4F24\u5BB3\u3002": "Magma Surge: Scorches the entire squad every 2 rounds.",
    "\u8346\u68D8\u7CBE\u82F1\uFF1A\u6FC0\u6012\u9012\u589E + 8% \u8346\u68D8\u53CD\u4F24\uFF0C\u901A\u5173\u6389\u7F3A\u53E3\u5361\uFF01": "Thorns Elite: Enrages + reflects 8% DMG \u2014 drops a parent card!",
    "\u7EC8\u5C40\u5B88\u95E8\uFF1A\u7FA4\u4F53\u5D29\u7F29 + \u6C38\u4E45\u589E\u4F24\uFF0C\u901A\u5173\u6389\u7F3A\u53E3\u5361\u4E0E\u9AD8\u80FD\u8BF1\u53D8\u5242\uFF01": "Gatekeeper: AoE collapse + enrage \u2014 drops parent card & High-Energy Mutagen!",
    "\u5854\u9876\u9738\u4E3B\uFF1A\u7EC8\u7109\u5D29\u7F29\u6A2A\u626B\uFF0C\u767B\u9876\u72C2\u6389\u5361\u5305\u5238 + 3 \u9AD8\u80FD\u8BF1\u53D8\u5242 + \u95EA\u5149\u6982\u7387\u5361\uFF01": "Apex Boss: Drops top Pack Ticket, 3 High-Energy Mutagens & shiny-chance card!",
    \u591A\u8C31\u5171\u9E23: "Prism Swarm",
    "\u961F\u5185\u6BCF\u6709 1 \u79CD\u4E0D\u540C\u8C31\u7CFB\uFF0C\u5168\u961F\u4F24\u5BB3 +7%\u3002": "+7% team DMG per unique Affinity in squad.",
    \u9876\u70B9\u72C2\u5316: "Apex Frenzy",
    "\u6BCF\u56DE\u5408\u5168\u961F\u653B\u51FB\u9012\u589E +8%\uFF08\u6700\u591A\u53E0 8 \u5C42\uFF09\u3002": "Squad ATK ramps +8% each round (up to 8 stacks).",
    \u57FA\u56E0\u8D85\u9891: "Gene Overdrive",
    "\u4E3B\u52A8\u6280\u80FD\u89E6\u53D1\u52A0\u5FEB\u81F3\u6BCF 2 \u56DE\u5408 1 \u6B21\u3002": "Active skills cast every 2 rounds instead of 3.",
    \u6D85\u69C3\u80DE\u819C: "Phoenix Membrane",
    "\u6BCF\u5C42\u5F00\u6218\u56DE\u590D 35% \u751F\u547D\u5E76\u83B7\u5F97 15% \u62A4\u76FE\u3002": "Start each floor healing 35% HP with a 15% shield.",
    \u666E\u901A: "Common",
    \u7A00\u6709: "Rare",
    \u53F2\u8BD7: "Epic",
    \u5237\u65B0\u7A81\u53D8: "Reroll Buffs",
    "\u4EB2\u4EE3\u7269\u79CD\u6389\u843D\uFF1A": "Parent Card Drop: ",
    "\u7F3A\u53E3\u4EB2\u4EE3\u5361 \xD71": "Missing Parent \xD71",
    "\u901A\u5C42\u5956\u52B1\uFF1A": "Floor Reward: ",
    \u8FCE\u6218\u7B2C: "Fight F",
    \u5DF2\u5237\u65B0\u7A81\u53D8\u5019\u9009: "Rerolled mutation choices",
    \u672C\u8F6E\u7A81\u53D8\u5237\u65B0\u6B21\u6570\u5DF2\u7528\u5B8C: "No buff rerolls left this run",
    \u5F53\u524D\u6CA1\u6709\u53EF\u5237\u65B0\u7684\u7A81\u53D8\u9009\u9879: "No buff choices to reroll right now",
    \u5168\u670D\u603B\u699C: "Global Ranks",
    \u67E5\u770B\u5168\u670D\u603B\u699C: "Global Ranks",
    \u7EFC\u5408\u6F14\u5316\u79EF\u5206: "Evolution Score",
    "\u6700\u5F3A 5 \u5361\u6218\u529B": "Top-5 Combat Power",
    // === v11 遗留爬塔短词补全 ===
    "\u6682\u65E0\uFF08\u901A\u5C42\u540E 3 \u9009 1\uFF09": "None (pick 1 of 3 after clearing)",
    \u901A\u5C42\u540E: "After clear:",
    \u5269: "left:",
    \u9009: "pick",
    // === v12 长周期深度扩展与反速通重平衡 ===
    \u6F14\u5316\u6210\u957F\u4E2D\u67A2: "Evolution Growth Hub",
    "\u91CC\u7A0B\u7891\u5956\u52B1\u300116 \u9879\u591A\u9636\u57FA\u56E0\u79D1\u6280\u7814\u7A76\u9662\u4E0E\u5B87\u5B99\u5927\u574D\u7F29 \u03A9 \u8F6E\u56DE\u661F\u56FE\u5929\u8D4B": "Milestones, 16-node Gene Research Lab & Cosmic Rebirth \u03A9 talents",
    \u603B\u89C8\u4E0E\u91CC\u7A0B\u7891: "Overview & Milestones",
    \u57FA\u56E0\u79D1\u6280\u7814\u7A76\u9662: "Gene Research Lab",
    \u5B87\u5B99\u5927\u574D\u7F29\u8F6E\u56DE: "Cosmic Rebirth (\u03A9)",
    \u5E76\u884C\u7814\u7A76\u69FD: "Research Slots",
    "\u5168\u90E8\u5206\u652F (16)": "All Branches (16)",
    \u751F\u6001\u589E\u5E45: "Eco Output",
    \u62BD\u5361\u53D8\u4F53: "Packs & Variants",
    \u5408\u6210\u6D3E\u9063: "Synth & Dispatch",
    \u8BD5\u70BC\u6DF1\u6E0A: "Trials & Abyss",
    \u5F00\u59CB\u7814\u7A76: "Start Research",
    "\u7814\u53D1\u4E2D\u2026": "Researching\u2026",
    \u5DF2\u8FBE\u6EE1\u7EA7: "MAXED",
    \u5DF2\u6EE1\u7EA7: "MAXED",
    \u5B75\u5316\u69FD\u5DF2\u6EE1: "Incubator Full",
    \u6F14\u5316\u5B75\u5316\u69FD: "Evolution Incubators",
    \u7834\u58F3\u9886\u5361: "Hatch & Claim",
    "\u5DF2\u5C31\u7EEA\uFF01": "Ready!",
    \u4E0B\u4E00\u7EAA\u5143\u58C1\u5792: "Next Era Breakthrough Gate",
    \u524D\u5F80\u8BD5\u70BC\u7A81\u7834: "Go to Trials",
    \u89C9\u9192\u5347\u661F: "Awaken Star",
    "\u89C9\u9192\u661F\u7EA7\uFF1A": "Star Level:",
    \u53EF\u5347\u661F: "Upgradeable",
    "488 \u56DB\u91CD\u53D8\u4F53\u56FE\u9274\u5927\u5E08": "488 Quad-Variant Codex Mastery",
    "\u6C38\u4E45 488 \u56DB\u91CD\u53D8\u4F53": "Permanent 488 Codex",
    "\u603B\u89C9\u9192\u661F\u7EA7 / \u6EE1\u661F": "Total Stars / 5\u2605",
    \u8DE8\u8F6E\u56DE\u6C38\u4E45: "Permanent across Rebirth",
    "\u6EE1\u661F\u5149\u73AF +1%": "5\u2605 Aura +1%",
    \u65E0\u5C3D\u6DF1\u6E0A: "Endless Abyss",
    "\u5F00\u59CB\u5E38\u89C4\u722C\u5854 (F1\u2013F10)": "Start Tower (F1\u2013F10)",
    \u89E6\u53D1\u5927\u574D\u7F29: "Trigger Rebirth",
    "\u6697\u7269\u8D28\u661F\u56FE\u5929\u8D4B\uFF0810 \u9879\u6C38\u4E45\u5F3A\u5316\uFF09": "Dark Matter Star Map (10 Permanent Talents)",
    \u53EF\u7528\u6697\u7269\u8D28: "Available DM",
    \u7D2F\u8BA1\u6697\u7269\u8D28: "Lifetime DM",
    \u672C\u8F6E\u9884\u8BA1\u53EF\u83B7: "Pending DM",
    "\u574D\u7F29\u5C06\u91CD\u7F6E\uFF08\u5F53\u8F6E\u8FDB\u5EA6\uFF09": "Resets on Rebirth (This Run)",
    \u8DE8\u8F6E\u56DE\u6C38\u4E45\u4FDD\u7559: "Kept Forever Across Rebirths",
    \u79BB\u7EBF\u5B8C\u6210\u5B75\u5316: "Offline Incubations Ready",
    \u79BB\u7EBF\u5B8C\u6210\u57FA\u56E0\u79D1\u6280: "Offline Research Completed",
    "\u4ECA\u65E5\u539F\u4EF7\u989D\u5EA6\uFF1A": "Daily Base Quota: ",
    "\uFF08\u5238\u4E0D\u6DA8\u4EF7\uFF09": " (tickets exempt)",
    "\uFF08\u6B21\u65E5\u91CD\u7F6E\uFF0C\u5238\u4E0D\u6DA8\u4EF7\uFF09": " (resets daily; tickets exempt)",
    // === v12 孵化槽 / 纪元壁垒 / 爬塔无尽深渊 ===
    \u672A\u51FB\u8D25: "Not defeated",
    \u5DF2\u5B8C\u6210: "Done",
    "\u5F53\u524D\u6CA1\u6709\u5B75\u5316\u4E2D\u7684\u9AD8\u9636\u7269\u79CD\u3002\u5347\u7EA7\u300C\u57FA\u56E0\u79D1\u6280\u7814\u7A76\u9662 \u2192 \u6052\u6E29\u5B75\u5316\u8231\u300D\u6700\u9AD8\u53EF\u6269\u81F3 4 \u69FD\u3002": "No high-stage species incubating. Upgrade Incubator Bay in Gene Research Lab for up to 4 slots.",
    "\u98DF\u7269\u94FE\u8089\u9E3D\u722C\u5854\uFF08F1\u2013F10\uFF09 & \u{1F30C} \u65E0\u5C3D\u6DF1\u6E0A\uFF08F11\u2013F100\uFF09": "Rogue Tower (F1\u2013F10) & \u{1F30C} Endless Abyss (F11\u2013F100)",
    "\u5E38\u89C4\u5854\u6BCF\u5C42\u6218\u80DC\u6355\u98DF\u8005\u5373\u523B\u843D\u888B\u8D44\u6E90\u4E0E\u8BF1\u53D8\u5242\uFF0C\u5E76\u53EF\u4ECE": "Each Tower floor grants instant resources & Mutagens, plus pick 1 of ",
    "\u4E2D\u9009\u62E9 1 \u9879\u5F3A\u5316\u672C\u8F6E\u5C0F\u961F\uFF01\u901A\u5173 F10 \u89E3\u9501\u65E0\u5C3D\u6DF1\u6E0A\u6301\u7EED\u6389\u843D\u6697\u7269\u8D28 (DM)\u3002": " to boost this run! Clear F10 to unlock Endless Abyss for Dark Matter (DM).",
    "\u8DE8\u8F6E\u56DE\u6C38\u4E45\u4FDD\u7559\uFF01": "Kept forever across Rebirths!",
    \u603B\u79D1\u6280\u7B49\u7EA7: "Total Tech Level",
    \u79BB\u7EBF\u81EA\u52A8\u5B8C\u6210\u5E76: "Auto-completes offline & ",
    "\u5F53\u524D\u7814\u7A76\u69FD\u7A7A\u95F2\uFF0C\u9009\u62E9\u4E0B\u65B9\u4EFB\u610F\u79D1\u6280\u5F00\u59CB\u7814\u53D1\uFF08\u6D88\u8017 S1\u2013S9 \u591A\u9636\u8D44\u6E90\uFF09\u3002": "Research slots idle \u2014 pick any tech below (uses S1\u2013S9 resources).",
    \u5F53\u524D\u6CA1\u6709\u591A\u4F59\u53EF\u5347\u7EA7\u9879: "No upgrades available",
    \u8F6E\u56DE: "Rebirth",
    \u79D1\u6280: "Tech",
    \u7EAA\u5143: "Era",
    \u6697\u7269\u8D28: "DM",
    \u6EE1: "maxed",
    "\u5956\u52B1\uFF1A": "Reward: ",
    \u7EA7: "Lv",
    \u69FD: "slot",
    \u5305: " pack",
    \u6B21: "x",
    \u8FBE: "reach ",
    \u7B2C: "S",
    \u672A: "Not ",
    // === v12 16 项基因科技名称与描述 ===
    \u751F\u7269\u50AC\u5316\u9176: "Bio-Catalysis Enzyme",
    "\u5168\u751F\u6001\u76D8\u4EA7\u51FA +8% / \u7EA7": "All board output +8% / Lv",
    \u5171\u751F\u77E9\u9635\u8BBA: "Symbiotic Matrix",
    "\u8C31\u7CFB\u56FE\u9274\u6536\u96C6\u52A0\u6210\u6BCF\u7269\u79CD\u989D\u5916 +0.4% / \u7EA7": "Affinity bonus +0.4% per species / Lv",
    \u4F11\u7720\u4ED3\u5E93\u6FC0\u6D3B: "Deep Bench Activation",
    "\u4ED3\u5E93\u95F2\u7F6E\u5361\u57FA\u7840\u4EA7\u51FA\u989D\u5916 +4% / \u7EA7": "Benched card output +4% / Lv",
    \u751F\u7269\u5708\u6269\u5BB9\u7F51: "Biosphere Grid",
    "\u751F\u6001\u76D8\u69FD\u4F4D\u4E0A\u9650 +1 / \u7EA7\uFF08\u6700\u9AD8 +2\uFF09": "Board slot cap +1 / Lv (max +2)",
    \u914D\u989D\u534F\u5546\u534F\u8BAE: "Pack Bulk Deal",
    "\u6BCF\u65E5\u539F\u4EF7\u8D2D\u5305\u989D\u5EA6 +1 / \u7EA7": "Daily base-price pack quota +1 / Lv",
    \u53D8\u4F53\u84B8\u998F\u8403\u53D6: "Mutagen Distillation",
    "\u5F00\u5305\u4E0E\u5408\u6210\u53D8\u4F53\u6982\u7387\u989D\u5916 +12% / \u7EA7": "Pack & craft variant odds +12% / Lv",
    \u661F\u6838\u953B\u9020\u7089: "Star Core Forge",
    "\u89C9\u9192\u5347\u661F\u8D44\u6E90\u6D88\u8017 -6% / \u7EA7\uFF08\u4E0A\u9650 -30%\uFF09": "Star-up resource cost -6% / Lv (max -30%)",
    \u56DB\u91CD\u56FE\u9274\u6863\u6848: "Quad-Codex Archive",
    "\u6BCF\u6863 488 \u56FE\u9274\u5927\u5E08\u989D\u5916 +1% \u4EA7\u51FA / \u7EA7": "Each 488 Codex tier +1% extra output / Lv",
    \u6052\u6E29\u5B75\u5316\u8231: "Incubator Bay",
    "Lv.1/Lv.3 \u5404\u6269\u5BB9 +1 \u4E2A\u6F14\u5316\u5B75\u5316\u69FD": "+1 Incubator slot at Lv.1 and Lv.3",
    \u70ED\u573A\u50AC\u5316\u52A0\u901F: "Thermal Accelerator",
    "\u6F14\u5316\u5B75\u5316\u901F\u5EA6 +12% / \u7EA7": "Incubation speed +12% / Lv",
    \u6F14\u5316\u6D3E\u9063\u4FE1\u6807: "Dispatch Beacon",
    "\u5168\u6D3E\u9063\u961F\u4F0D\u901F\u5EA6 +10% / \u7EA7": "All expedition speed +10% / Lv",
    \u5E76\u884C\u57FA\u56E0\u5B9E\u9A8C\u5BA4: "Parallel Gene Lab",
    "\u89E3\u9501\u7B2C 2 \u4E2A\u5E76\u53D1\u57FA\u56E0\u79D1\u6280\u7814\u7A76\u69FD": "Unlock 2nd parallel research slot",
    \u63A0\u98DF\u8005\u57FA\u56E0\u6BB5: "Predator Genes",
    "\u8BD5\u70BC\u5168\u5458\u653B\u51FB +10% / \u7EA7": "Trial squad ATK +10% / Lv",
    \u7532\u58F3\u6297\u538B\u5C42: "Chitin Armor",
    "\u8BD5\u70BC\u5168\u5458\u751F\u547D +12% / \u7EA7": "Trial squad HP +12% / Lv",
    \u6DF1\u6E0A\u538B\u5236\u534F\u8BAE: "Abyss Protocol",
    "\u65E0\u5C3D\u6DF1\u6E0A (F11+) \u989D\u5916\u4F24\u5BB3 +10% / \u7EA7": "Endless Abyss (F11+) bonus DMG +10% / Lv",
    \u5947\u70B9\u89C2\u6D4B\u900F\u955C: "Singularity Lens",
    "\u5347\u661F\u989D\u5916\u4EA7\u51FA\u52A0\u6210 +5% / \u7EA7\uFF08\u4E0A\u9650 +15%\uFF09": "Star-up extra output +5% / Lv (max +15%)",
    // === v12 宇宙大坍缩轮回说明与 10 项暗物质星图天赋 ===
    "1\u20139 \u9636\u8D44\u6E90\uFF08\u5F00\u5C40\u4EAB\u300C\u521B\u4E16\u4F59\u706B\u300D\u542F\u52A8\u91D1\uFF09": "S1\u2013S9 resources (Genesis Spark starter kept)",
    "\u666E\u901A\u5361\u724C\u6301\u6709\u6570\u91CF\u3001\u751F\u6001\u76D8\u4E0E\u5C0F\u961F\u90E8\u7F72": "Normal card counts, Board & Trial squad",
    "\u8FDB\u884C\u4E2D\u7684\u5B75\u5316/\u6D3E\u9063\u3001\u91CC\u7A0B\u7891\u4E0E\u5F53\u65E5\u8D2D\u5305\u6B21\u6570": "Active incubators/expeditions, milestones & daily buy counts",
    "\u5168\u90E8 16 \u9879\u57FA\u56E0\u79D1\u6280\u7B49\u7EA7 & 10 \u9879\u6697\u7269\u8D28\u661F\u56FE\u5929\u8D4B": "All 16 Gene Tech levels & 10 Dark Matter talents",
    "\u5168\u90E8\u5361\u724C\u89C9\u9192\u661F\u7EA7\uFF081\u2605\u20135\u2605\uFF09\u4E0E 488 \u6C38\u4E45\u53D8\u4F53\u56FE\u9274": "All card Star levels (1\u2605\u20135\u2605) & 488 permanent Codex",
    "8 \u5927\u706D\u7EDD Boss \u9996\u901A\u9057\u7269\u3001\u6210\u5C31\u5FBD\u7AE0\u3001\u8BF1\u53D8\u5242\u4E0E\u5361\u5305\u5238": "All 8 Boss Relics, Badges, Mutagens & Pack Tickets",
    \u5B87\u5B99\u80FD\u6D41: "Cosmic Output",
    "\u5168\u751F\u6001\u76D8\u4EA7\u51FA\u6C38\u4E45 +20% / \u7EA7": "Permanent board output +20% / Lv",
    \u91CF\u5B50\u53D8\u4F53\u5F8B: "Quantum Variant Resonance",
    "\u5F00\u5305\u4E0E\u5408\u6210\u53D8\u4F53\u6982\u7387\u6C38\u4E45 +18% / \u7EA7": "Permanent variant odds +18% / Lv",
    \u65F6\u7A7A\u5B75\u5316\u573A: "Chrono Incubator",
    "\u5B75\u5316\u901F\u5EA6 +10%/\u7EA7\uFF1BLv.3 \u6C38\u4E45 +1 \u5B75\u5316\u69FD": "Incubation speed +10%/Lv; +1 slot at Lv.3",
    \u661F\u73AF\u751F\u6001\u5E26: "Expanded Biosphere",
    "\u751F\u6001\u76D8\u5BB9\u91CF\u6C38\u4E45 +1 / \u7EA7\uFF08\u6700\u9AD8 +3\uFF09": "Permanent board cap +1 / Lv (max +3)",
    \u66F2\u7387\u8FDC\u5F81\u961F: "Warp Expedition",
    "\u6D3E\u9063\u901F\u5EA6 +15%/\u7EA7\uFF1BLv.3 \u6C38\u4E45\u89E3\u9501\u7B2C 4 \u59D4\u6258\u69FD": "Dispatch speed +15%/Lv; 4th slot at Lv.3",
    \u521B\u4E16\u4F59\u706B: "Genesis Spark",
    "\u6BCF\u6B21\u8F6E\u56DE\u5F00\u5C40\u5373\u8D60 400\xD7\u7B49\u7EA7 RNA + 1\xD7\u7B49\u7EA7 \u6C64\u5238": "Start each run with 400\xD7Lv RNA + Lv Soup Tickets",
    \u661F\u8FB0\u6218\u9B42: "Apex Combat Spirit",
    "\u8BD5\u70BC\u4E0E\u6DF1\u6E0A\u5168\u5458\u653B\u8840\u6C38\u4E45 +15% / \u7EA7": "Permanent Trial & Abyss ATK/HP +15% / Lv",
    \u71B5\u51CF\u5408\u6210\u5B66: "Entropy Synth Mastery",
    "\u5408\u6210\u8D44\u6E90\u8017\u6750\u6C38\u4E45 -3% / \u7EA7\uFF08\u4E0E\u7194\u706B/\u9057\u7269\u5C01\u9876\uFF09": "Permanent synth cost -3%/Lv (capped)",
    \u6697\u7269\u8D28\u8679\u5438: "Dark Matter Harvest",
    "\u8F6E\u56DE\u4E0E\u6DF1\u6E0A\u6697\u7269\u8D28\u6536\u76CA +15% / \u7EA7": "Rebirth & Abyss DM gain +15% / Lv",
    \u6C38\u6052\u4F11\u7720\u8231: "Eternal Offline Pod",
    "\u79BB\u7EBF\u6302\u673A\u4E0A\u9650\u6C38\u4E45 +6 \u5C0F\u65F6 / \u7EA7": "Offline cap +6h / Lv",
    \u5347\u7EA7: "Upgrade",
    // === v13/v14 清除最后 4 处 EN 拼接碎片 ===
    "\u4E0B\u4E00\u6863\u76EE\u6807\uFF1A": "Next milestone: ",
    "\uFF08\u5956\u52B1\uFF1A": " (Reward: ",
    \u5347\u661F: "Stars",
    \u6C38\u4E45\u56FE\u9274: "Perm Codex",
    \u6700\u5F3A\u6218\u529B: "Top Power",
    \u6700\u9AD8\u5C42: "Best Floor",
    "\xB7 \u{1F30C} \u8F6E\u56DE": "\xB7 \u{1F30C} Rebirth",
    "\xB7 \u{1F52C} \u79D1\u6280": "\xB7 \u{1F52C} Tech",
    "\xB7 \u2B50 \u5347\u661F": "\xB7 \u2B50 Stars",
    "\xB7 \u{1F4DA} \u6C38\u4E45\u56FE\u9274": "\xB7 \u{1F4DA} Perm Codex",
    "\xB7 \u2694\uFE0F \u6700\u5F3A\u6218\u529B": "\xB7 \u2694\uFE0F Top Power",
    "\xB7 \u{1F5FC} \u6700\u9AD8\u5C42": "\xB7 \u{1F5FC} Best Floor",
    \u540E\u53EF\u4E3B\u52A8\u574D\u7F29\u5B87\u5B99\u6362\u53D6: " to collapse for ",
    \u4E5F\u63D0\u4F9B\u88AB\u52A8: " also boosts ",
    "\uFF0C\u6BCF\u9897\u672A\u82B1\u8D39": ". Unspent ",
    "\u589E\u76CA\uFF08\u5F53\u524D": " (+",
    \u8FBE\u5230: "Reach ",
    \u53EF\u4E3B\u52A8\u574D\u7F29\u5B87\u5B99\u6362\u53D6: "collapse for ",
    \u771F\u6838\u5361\u5305\u5238: "Eukaryote Pack Ticket",
    // === v16 跨端云账号与存档同步 ===
    "\u4E91\u7AEF\u8D26\u53F7\u540C\u6B65\u5DF2\u542F\u7528 \xB7 \u7535\u8111\u624B\u673A\u901A\u7528": "Cloud account sync enabled \xB7 Works on PC & mobile",
    "\u5BC6\u7801\uFF08\u81F3\u5C11 6 \u4F4D\uFF0C\u4E91\u7AEF\u52A0\u76D0\u54C8\u5E0C\u5B58\u50A8\uFF09": "Password (6+ chars, salted PBKDF2 hash in cloud)",
    "\u6B63\u5728\u767B\u5F55\u2026": "Signing in\u2026",
    "\u6B63\u5728\u6CE8\u518C\u2026": "Creating account\u2026",
    "\u6B63\u5728\u4E0A\u4F20\u2026": "Uploading\u2026",
    "\u6B63\u5728\u62C9\u53D6\u2026": "Pulling\u2026",
    "\u2601\uFE0F \u7ACB\u5373\u4E0A\u4F20\u4E91\u7AEF": "\u2601\uFE0F Upload to Cloud",
    "\u2B07\uFE0F \u62C9\u53D6\u4E91\u7AEF\u5B58\u6863": "\u2B07\uFE0F Pull Cloud Save",
    \u5DF2\u8FDE\u63A5\u4E91\u7AEF\u5B58\u6863: "Cloud save connected",
    "\u6700\u8FD1\u4E91\u7AEF\u540C\u6B65\uFF1A": "Last cloud sync: ",
    "\u4F5C\u4E3A\u79BB\u7EBF\u53CC\u91CD\u5907\u4EFD\uFF1A\u590D\u5236\u53E3\u4EE4\u5230\u624B\u673A\u6216\u53E6\u4E00\u53F0\u7535\u8111\u5BFC\u5165\uFF0C\u4E5F\u53EF\u5B8C\u6574\u5E26\u8D70\u5F53\u524D\u8D26\u53F7\u7684\u5361\u724C\u3001\u8D44\u6E90\u3001\u4FDD\u5E95\u4E0E\u91CC\u7A0B\u7891\u8FDB\u5EA6\u3002": "Offline backup: copy this code to migrate or back up cards, resources, pity & milestones.",
    "\u4E91\u7AEF\u672A\u627E\u5230\u8BE5\u8D26\u53F7\uFF1A\u82E5\u8FD9\u662F\u6B64\u524D\u5728\u7535\u8111\u4E0A\u6CE8\u518C\u7684\u65E7\u672C\u5730\u8D26\u53F7\uFF0C\u8BF7\u5148\u5728\u539F\u7535\u8111\u5237\u65B0\u4E00\u6B21\u6E38\u620F\u9875\u9762\u5373\u53EF\u81EA\u52A8\u540C\u6B65\u4E0A\u4E91\uFF0C\u7136\u540E\u56DE\u624B\u673A\u76F4\u63A5\u767B\u5F55\uFF1B\u65B0\u73A9\u5BB6\u8BF7\u5207\u6362\u300C\u6CE8\u518C\u65B0\u8D26\u53F7\u300D\u3002": "Account not found in cloud. If created locally on PC earlier, refresh the game once on that PC to auto-sync it to the cloud, then sign in here. New players can register.",
    "\u5BC6\u7801\u8FDE\u7EED\u9519\u8BEF\u8FC7\u591A\uFF0C\u8BF7 5 \u5206\u949F\u540E\u518D\u8BD5": "Too many failed attempts. Please wait 5 minutes.",
    "\u767B\u5F55\u72B6\u6001\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u4E91\u7AEF\u8D26\u53F7": "Session expired. Please sign in again.",
    "\u767B\u5F55\u72B6\u6001\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u4E91\u7AEF\u8D26\u53F7\uFF08\u672C\u5730\u8FDB\u5EA6\u5DF2\u5B89\u5168\u4FDD\u7559\uFF09": "Session expired. Please sign in again (local progress preserved).",
    "\u8BE5\u8D26\u53F7\u5DF2\u5728\u5176\u4ED6\u8BBE\u5907\u767B\u5F55\uFF0C\u5F53\u524D\u8BBE\u5907\u5DF2\u4E0B\u7EBF\uFF08\u672C\u5730\u8FDB\u5EA6\u5DF2\u4FDD\u7559\uFF09": "This account signed in on another device, so this device was signed out (local progress kept).",
    "\u8BE5\u8D26\u53F7\u5DF2\u5728\u5176\u4ED6\u8BBE\u5907\u767B\u5F55\uFF0C\u5F53\u524D\u8BBE\u5907\u5DF2\u4E0B\u7EBF": "This account signed in on another device, so this device was signed out.",
    \u5B58\u6863\u4F53\u79EF\u8D85\u51FA\u4E91\u7AEF\u4E0A\u9650: "Save exceeds cloud size limit.",
    "\u7F51\u7EDC\u6216\u670D\u52A1\u6682\u65F6\u7E41\u5FD9\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5": "Network or service busy. Please try again.",
    "\u2601\uFE0F \u5DF2\u6210\u529F\u4E0A\u4F20\u6700\u65B0\u8FDB\u5EA6\u81F3\u4E91\u7AEF\uFF01": "\u2601\uFE0F Latest progress uploaded to cloud!",
    "\u4E0A\u4F20\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5": "Upload failed. Please retry.",
    "\u2601\uFE0F \u5DF2\u62C9\u53D6\u5E76\u52A0\u8F7D\u6700\u65B0\u4E91\u7AEF\u5B58\u6863\uFF01": "\u2601\uFE0F Latest cloud save loaded!",
    "\u4E91\u7AEF\u6682\u65E0\u5B58\u6863\uFF0C\u53EF\u5148\u70B9\u51FB\u300C\u7ACB\u5373\u4E0A\u4F20\u4E91\u7AEF\u300D": "No cloud save yet. Click Upload to Cloud first.",
    "\u62C9\u53D6\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5": "Pull failed. Please retry.",
    "\uFF08\u5DF2\u540C\u6B65\u4E91\u7AEF\u5B58\u6863\uFF09": " (cloud save synced)",
    "\u2601\uFE0F \u68C0\u6D4B\u5230\u53E6\u4E00\u53F0\u8BBE\u5907\u6709\u66F4\u65B0\u8FDB\u5EA6\uFF0C\u5DF2\u81EA\u52A8\u540C\u6B65\u6700\u65B0\u4E91\u7AEF\u5B58\u6863": "\u2601\uFE0F Newer progress found on another device \u2014 synced latest cloud save.",
    "\u2601\uFE0F \u5DF2\u81EA\u52A8\u5C06\u672C\u673A\u65E7\u8D26\u53F7\u540C\u6B65\u4E0A\u4E91\uFF0C\u73B0\u5728\u53EF\u5728\u624B\u673A/\u5176\u4ED6\u8BBE\u5907\u76F4\u63A5\u767B\u5F55\uFF01": "\u2601\uFE0F Legacy local account auto-migrated to cloud! You can now sign in on mobile/other devices.",
    "\u2601\uFE0F \u5DF2\u81EA\u52A8\u5C06\u672C\u673A\u65E7\u8D26\u53F7\u540C\u6B65\u4E0A\u4E91\uFF0C\u5176\u4ED6\u8BBE\u5907\u73B0\u5728\u53EF\u4EE5\u76F4\u63A5\u767B\u5F55": "\u2601\uFE0F Legacy local account auto-migrated to cloud.",
    "\u2601\uFE0F \u5DF2\u4ECE\u4E91\u7AEF\u8D26\u53F7\u540C\u6B65\u6700\u65B0\u8FDB\u5EA6": "\u2601\uFE0F Synced latest progress from cloud account.",
    "\u2601\uFE0F \u5DF2\u81EA\u52A8\u540C\u6B65\u5176\u4ED6\u8BBE\u5907\u7684\u6700\u65B0\u4E91\u7AEF\u5B58\u6863": "\u2601\uFE0F Auto-synced newer cloud save from another device.",
    // === v17 自研确认弹窗 & 再来一包阶梯价 & 稀有变体保护 ===
    \u8BF7\u786E\u8BA4\u64CD\u4F5C: "Confirm Action",
    \u786E\u8BA4\u7EE7\u7EED: "Confirm",
    \u514D\u8D39\u518D\u6765\u4E00\u5305: "Open Another Free",
    "\u666E\u901A\u5361\u6570\u91CF\u4E0D\u8DB3\uFF0C\u5DF2\u4E2D\u6B62\u5408\u6210\u4EE5\u4FDD\u62A4\u95EA\u5149/\u53D8\u5F02/\u539F\u521D\u53D8\u4F53": "Not enough Common copies \u2014 cancelled to protect rare variants.",
    "\u786E\u8BA4\u53EC\u56DE\u59D4\u6258\uFF1F": "Recall Expedition?",
    "\u5C06\u653E\u5F03\u672C\u6B21\u59D4\u6258\u8FDB\u5EA6\u4E0E\u5956\u52B1\uFF0C\u5E76\u7ACB\u5373\u91CA\u653E\u9501\u5B9A\u7684\u5361\u724C\u3002": "This forfeits current progress/rewards and unlocks all assigned cards.",
    \u786E\u8BA4\u53EC\u56DE: "Recall",
    "\u26A0\uFE0F \u666E\u901A\u5361\u6570\u91CF\u4E0D\u8DB3": "\u26A0\uFE0F Not Enough Common Copies",
    "\u6B64\u6B21\u5408\u6210\u5C06\u6D88\u8017\u7A00\u6709\u53D8\u4F53\uFF08\u95EA\u5149/\u53D8\u5F02/\u539F\u521D\uFF09\uFF0C\u540C\u65F6\u4F1A\u5927\u5E45\u63D0\u9AD8\u8FDB\u5316\u4EA7\u7269\u7684\u53D8\u4F53\u6982\u7387\u3002\u786E\u5B9A\u7EE7\u7EED\u5417\uFF1F": "Evolving will consume rare variants (Shiny/Mutant/Primal), greatly boosting output variant odds. Continue?",
    \u786E\u8BA4\u6D88\u8017\u5E76\u5408\u6210: "Consume & Evolve",
    "\u786E\u8BA4\u6279\u91CF\u63D0\u7EAF\u591A\u4F59\u666E\u901A\u5361\uFF1F": "Recycle Surplus Common Cards?",
    \u5DF2\u81EA\u52A8\u4FDD\u7559\u4EA7\u51FA\u4EFD\u6570\u4E0E\u4E0B\u6E38\u5408\u6210\u6240\u9700\u5F20\u6570: "Active board copies and recipe demands are protected",
    "\u7EDD\u4E0D\u6D88\u8017\u95EA\u5149 / \u53D8\u5F02 / \u539F\u521D\u53D8\u4F53": "Never consumes Shiny / Mutant / Primal variants",
    \u786E\u8BA4\u63D0\u7EAF: "Recycle",
    "\u{1F30C} \u786E\u8BA4\u89E6\u53D1\u300C\u5B87\u5B99\u5927\u574D\u7F29\u300D\uFF1F": "\u{1F30C} Trigger Cosmic Rebirth?",
    "\u6C38\u4E45\u4FDD\u7559\u5168\u90E8\u79D1\u6280\u3001\u661F\u7EA7\u3001488 \u6C38\u4E45\u56FE\u9274\u3001\u9057\u7269\u3001\u5FBD\u7AE0\u3001\u8BF1\u53D8\u5242\u4E0E\u5361\u5305\u5238": "Keeps all Tech, Stars, 488 Codex, Relics, Badges, Mutagens & Tickets",
    "\u91CD\u7F6E\u5F53\u524D\u8F6E\u6B21\u8D44\u6E90\u3001\u666E\u901A\u5361\u5E93\u5B58\u3001\u751F\u6001\u76D8\u4E0E\u5E38\u89C4\u91CC\u7A0B\u7891": "Resets current run resources, normal copies, board & milestones",
    \u786E\u8BA4\u8F6E\u56DE: "Rebirth",
    "\u26A0\uFE0F \u786E\u5B9A\u91CD\u7F6E\u5F53\u524D\u5B58\u6863\uFF1F": "\u26A0\uFE0F Reset Current Save?",
    "\u5C06\u6E05\u7A7A\u5F53\u524D\u8D26\u53F7/\u6E38\u5BA2\u7684\u5168\u90E8\u5361\u724C\u3001\u8D44\u6E90\u548C\u7EDF\u8BA1\u8FDB\u5EA6\u91CD\u65B0\u5F00\u59CB\uFF0C\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\uFF01": "This permanently wipes all cards, resources and progress for this save!",
    \u786E\u8BA4\u6E05\u7A7A\u91CD\u7F6E: "Reset Save",
    // === v19 服务端验真权威榜单与防篡改 ===
    "\u68C0\u6D4B\u5230\u5B58\u6863\u6570\u503C\u5F02\u5E38\uFF0C\u4E91\u7AEF\u5DF2\u62D2\u7EDD\u540C\u6B65\uFF08\u5982\u9700\u6062\u590D\u4E0A\u699C\u8BF7\u6E05\u7A7A\u5B58\u6863\u540E\u6B63\u5E38\u6E38\u73A9\uFF09": "Abnormal save values detected \u2014 cloud sync rejected (reset save and play normally to rejoin rankings).",
    "\u26A0\uFE0F \u68C0\u6D4B\u5230\u5B58\u6863\u6570\u503C\u5F02\u5E38\uFF0C\u65E0\u6CD5\u540C\u6B65\u81F3\u4E91\u7AEF\u4E0E\u6392\u884C\u699C\uFF1B\u5982\u9700\u6062\u590D\u6B63\u5E38\u6392\u884C\u8BF7\u91CD\u7F6E\u5B58\u6863": "\u26A0\uFE0F Abnormal save values detected \u2014 cannot sync to cloud or leaderboards. Reset save to rejoin.",
    "\u68C0\u6D4B\u5230\u672C\u5730\u5B58\u6863\u88AB\u4FEE\u6539\uFF0C\u5DF2\u81EA\u52A8\u6062\u590D\u4E91\u7AEF\u5B58\u6863": "Local save tampering detected \u2014 restored verified cloud save.",
    "\u{1F6E1}\uFE0F \u4E91\u7AEF\u8D26\u53F7\u5B89\u5168\u540C\u6B65": "\u{1F6E1}\uFE0F Verified Cloud Sync",
    "\u5DF2\u542F\u7528\u4E91\u7AEF\u8D26\u53F7\u81EA\u52A8\u540C\u6B65\uFF08\u5355\u8D26\u53F7\u9650\u4E00\u53F0\u8BBE\u5907\u540C\u65F6\u5728\u7EBF\uFF0C\u6362\u8BBE\u5907\u76F4\u63A5\u767B\u5F55\u540C\u8D26\u53F7\u5373\u53EF\uFF09\u3002\u4E3A\u4FDD\u969C\u5168\u670D\u6392\u884C\u699C\u516C\u5E73\uFF0C\u7EBF\u4E0A\u5DF2\u5173\u95ED\u660E\u6587\u53E3\u4EE4\u5BFC\u5165\uFF0C\u4EC5\u4FDD\u7559\u4EE5\u4E0B\u53EA\u8BFB\u5907\u4EFD\u5BFC\u51FA\uFF1A": "Automatic cloud sync enabled (1 active device per account; signing in elsewhere signs out the previous device). Plaintext import is disabled online to keep leaderboards fair \u2014 read-only backup export only:",
    \u590D\u5236\u53EA\u8BFB\u5907\u4EFD\u53E3\u4EE4: "Copy Read-Only Backup Code",
    // === v20 S1 新赛季 / 强制登录 / 谷歌互通 / 公告 ===
    "S1 \u65B0\u8D5B\u5B63\u5DF2\u5F00\u542F\uFF0C\u8BF7\u5237\u65B0\u5E76\u91CD\u65B0\u767B\u5F55": "Season 1 has begun \u2014 please refresh and sign in again.",
    "\u8BF7\u5148\u5B8C\u6210 Google \u8D26\u53F7\u6388\u6743\u540E\u518D\u8BD5": "Please authorize with Google first.",
    "\u8BE5 Google \u8D26\u53F7\u5DF2\u7ED1\u5B9A\u5176\u4ED6\u6E38\u620F\u8D26\u53F7": "This Google account is already linked to another player account.",
    "\u5F53\u524D\u6E38\u620F\u8D26\u53F7\u5DF2\u7ED1\u5B9A\u5176\u4ED6 Google \u8D26\u53F7": "This account is already linked to another Google account.",
    \u5F53\u524D\u8D26\u53F7\u5DF2\u8BBE\u7F6E\u7528\u6237\u540D\u4E0E\u5BC6\u7801: "This account already has a username and password.",
    "\u8D26\u53F7\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5148\u6CE8\u518C\u6216\u4F7F\u7528 Google \u8D26\u53F7\u767B\u5F55": "Account not found. Please register or sign in with Google.",
    \u516C\u544A: "Notice",
    \u67E5\u770B\u8BE6\u60C5: "Details",
    \u6536\u8D77: "Dismiss",
    \u5168\u670D\u516C\u544A: "Announcement",
    \u6211\u77E5\u9053\u4E86: "Got It",
    "S1 \u516C\u5E73\u65B0\u8D5B\u5B63": "Season 1 Fair Launch",
    \u767B\u5F55\u8D26\u53F7: "Sign In",
    "\u4F7F\u7528 Google \u8D26\u53F7\u767B\u5F55": "Continue with Google",
    \u6216\u4F7F\u7528\u8D26\u53F7\u5BC6\u7801: "Or use username & password",
    \u8F93\u5165\u6CE8\u518C\u7528\u6237\u540D: "Enter username",
    \u8F93\u5165\u5BC6\u7801: "Enter password",
    \u767B\u5F55\u8FDB\u5165\u6E38\u620F: "Sign In & Play",
    \u521B\u5EFA\u8D26\u53F7\u5E76\u8FDB\u5165\u6E38\u620F: "Create Account & Play",
    "\u4EC5\u9650\u6CE8\u518C\u8D26\u53F7\u6E38\u73A9\uFF08\u5DF2\u5173\u95ED\u6E38\u5BA2\u8BD5\u73A9\u4E0E\u672C\u5730\u5B58\u6863\uFF09\xB7 \u8FDB\u5EA6\u5168\u670D\u52A1\u7AEF\u5B9E\u65F6\u6258\u7BA1 \xB7 \u5355\u8D26\u53F7\u540C\u65F6\u9650 1 \u53F0\u8BBE\u5907\u5728\u7EBF": "Account required (no guest mode or local saves) \xB7 Server-verified cloud progress \xB7 1 active device per account",
    \u9000\u51FA\u767B\u5F55: "Sign Out",
    \u5DF2\u9000\u51FA\u767B\u5F55: "Signed out.",
    "\u7ED1\u5B9A Google \u8D26\u53F7\uFF08\u4E92\u901A\u5171\u4EAB\u8FDB\u5EA6\uFF09": "Link Google Account (Shared Progress)",
    "\u5DF2\u7ED1\u5B9A Google \u8D26\u53F7": "Google Account Linked",
    "\u{1F517} \u5DF2\u6709\u65E7\u6CE8\u518C\u8D26\u53F7\uFF1F\u7ED1\u5B9A\u6B64 Google \u5E76\u5207\u56DE\u8001\u53F7\u8FDB\u5EA6": "\u{1F517} Already have an account? Link Google & restore progress",
    "\u8F93\u5165\u6B64\u524D\u6CE8\u518C\u7684\u7528\u6237\u540D\u548C\u5BC6\u7801\uFF0C\u5C06\u5F53\u524D Google \u7ED1\u5B9A\u5230\u8BE5\u8001\u8D26\u53F7\u5E76\u7ACB\u5373\u6062\u590D\u8001\u53F7\u5168\u90E8\u8FDB\u5EA6\uFF08\u5F53\u524D\u65B0\u53F7\u5C06\u88AB\u66FF\u4EE3\uFF09\u3002": "Sign in with your existing username & password to link this Google account and restore all your previous progress.",
    \u539F\u6CE8\u518C\u7528\u6237\u540D: "Existing Username",
    \u539F\u8D26\u53F7\u5BC6\u7801: "Existing Password",
    \u5173\u8054\u8001\u8D26\u53F7\u5E76\u6062\u590D\u8FDB\u5EA6: "Link Existing Account & Restore Progress",
    "\u6CA1\u6709\u8001\u8D26\u53F7\uFF1F\u4E3A\u5F53\u524D Google \u53F7\u8865\u5145\u8BBE\u7F6E\u65B0\u7528\u6237\u540D\u4E0E\u5BC6\u7801": "New player? Add a new username & password for this Google account",
    "\u2705 \u5DF2\u7ED1\u5B9A\u8001\u8D26\u53F7\u5E76\u6062\u590D\u5168\u90E8\u8FDB\u5EA6\uFF01\u4EE5\u540E\u4E24\u79CD\u65B9\u5F0F\u767B\u5F55\u4E92\u901A": "Linked to your existing account and restored progress! Both logins now share the same save.",
    "\u8865\u5145\u8BBE\u7F6E\u7528\u6237\u540D\u4E0E\u5BC6\u7801\uFF08\u8D26\u53F7\u5BC6\u7801\u767B\u5F55\u4E92\u901A\uFF09": "Add Username & Password (Shared Login)",
    \u7ED1\u5B9A\u7528\u6237\u540D\u4E0E\u5BC6\u7801: "Link Username & Password",
    "Google \u767B\u5F55\u4E92\u901A\u5C06\u5728\u7AD9\u70B9\u5B8C\u6210 OAuth \u914D\u7F6E\u540E\u81EA\u52A8\u5F00\u542F": "Google Sign-In linking activates automatically once site OAuth is configured.",
    "Google \u8D26\u53F7\u5DF2\u7ED1\u5B9A\uFF01\u73B0\u5728\u4E24\u79CD\u65B9\u5F0F\u5171\u4EAB\u540C\u4E00\u5957\u8FDB\u5EA6\u3002": "Google account linked! Both logins now share the same progress.",
    "\u7528\u6237\u540D\u4E0E\u5BC6\u7801\u5DF2\u7ED1\u5B9A\uFF01\u73B0\u5728\u4E24\u79CD\u65B9\u5F0F\u5171\u4EAB\u540C\u4E00\u5957\u8FDB\u5EA6\u3002": "Username & password linked! Both logins now share the same progress.",
    \u6218\u6597\u504F\u597D\u4E0E\u5B9E\u65F6\u4E91\u7AEF\u72B6\u6001: "Battle Preferences & Live Cloud Status",
    "\u8FDB\u5EA6\u7531\u670D\u52A1\u7AEF\u5B9E\u65F6\u9759\u9ED8\u6258\u7BA1\uFF0C\u5DF2\u5168\u9762\u79FB\u9664\u672C\u5730\u5B58\u6863\u4E0E\u624B\u52A8\u5BFC\u5165\u5BFC\u51FA\uFF08\u5355\u8D26\u53F7\u540C\u65F6\u4EC5\u9650 1 \u53F0\u8BBE\u5907\u5728\u7EBF\uFF09\u3002": "Progress is stored silently on our server. Local saves and manual import/export are disabled (1 active device per account).",
    \u7BA1\u7406\u8D26\u53F7: "Manage Account",
    "\u7528\u5238\u5F00 10 \u5305": "Open 10 (Tickets)",
    "\u{1F381} S1 \u65B0\u8D5B\u5B63\u8865\u507F\u5DF2\u5230\u8D26": "\u{1F381} Season 1 Compensation Delivered",
    "\u5DF2\u4E3A\u4F60\u53D1\u653E\u3010\u591A\u7EC6\u80DE\u5361\u5305\u5238 \xD7100\u3011\uFF0C\u524D\u5F80\u300C\u5F00\u5361\u5305\u300D\u5373\u53EF\u5355\u62BD\u6216\u4E00\u952E\u5341\u8FDE\u4F7F\u7528\uFF01": "100x Multicellular Pack Tickets are ready in Packs \u2014 open 1 or 10 at a time!",
    \u524D\u5F80\u5F00\u5305\u4F7F\u7528: "Open Packs",
    "\u6B63\u5728\u540C\u6B65\u4E91\u7AEF\u8FDB\u5EA6\u2026": "Syncing cloud progress\u2026",
    "\u5DF2\u540C\u6B65\u81F3 S1 \u4E91\u7AEF": "Synced to S1 Cloud",
    \u4E91\u7AEF\u8FDE\u63A5\u4E2D: "Connecting to Cloud",
    "\u6B63\u5728\u8DF3\u8F6C Google \u6388\u6743\u2026": "Redirecting to Google Sign-In\u2026",
    "Google \u8D26\u53F7\u5DF2\u6388\u6743\uFF01\u6B63\u5728\u81EA\u52A8\u540C\u6B65\u2026": "Google authorized \u2014 signing you in\u2026",
    "\u64CD\u4F5C\u8FC7\u4E8E\u9891\u7E41\uFF0C\u8BF7\u7A0D\u5019\u7247\u523B\u518D\u8BD5": "Too many rapid actions \u2014 please try again in a moment.",
    "\u65E7\u7248\u5B58\u6863\u540C\u6B65\u5DF2\u505C\u7528\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u4F7F\u7528\u6700\u65B0\u7248\u672C": "Legacy save sync has been retired \u2014 please refresh to use the latest version.",
    "\u2601\uFE0F \u670D\u52A1\u7AEF\u5DF2\u540C\u6B65\u6700\u65B0\u72B6\u6001": "\u2601\uFE0F Synced latest state from server",
    "\u6B63\u5728\u540C\u6B65\u670D\u52A1\u7AEF\u72B6\u6001\u2026": "Syncing with server\u2026"
  };

  // i18n.js
  var LANG_STORAGE_KEY = "evolve_cards_lang_v1";
  function detectLang() {
    try {
      let ql = (new URLSearchParams(location.search).get("lang") || "").toLowerCase();
      if (ql === "en" || ql === "zh" || ql === "zh-cn") return ql.startsWith("zh") ? "zh" : "en";
      let dl = (document.getElementById("evolveGameRoot")?.dataset?.lang || "").toLowerCase();
      if (dl === "en" || dl === "zh" || dl === "zh-cn") return dl.startsWith("zh") ? "zh" : "en";
      let htmlLang = (document.documentElement.lang || "").toLowerCase();
      if (htmlLang.startsWith("zh")) return "zh";
      if (htmlLang.startsWith("en")) return "en";
      let saved = (localStorage.getItem(LANG_STORAGE_KEY) || "").toLowerCase();
      if (saved === "en" || saved === "zh") return saved;
    } catch {
    }
    return "en";
  }
  var currentLang = "zh", exactMap = /* @__PURE__ */ new Map(), phraseEntries = [], cardNameMap = /* @__PURE__ */ new Map(), trCache = /* @__PURE__ */ new Map(), PHRASES = {
    // === 开卡包页完整句式（防拆节点与短词误伤） ===
    "\u7B2C 1 \u6B65\uFF1A\u6495\u5F00\u514D\u8D39\u7684\u300C\u539F\u59CB\u6C64\u5361\u5305\u300D": "Step 1: Tear open your free Primordial Soup Pack",
    "\u83B7\u5F97\u6700\u521D 5 \u5F20\u5316\u5B66\u5206\u5B50\u5361\u5E76\u5F00\u59CB\u6BCF\u79D2\u81EA\u52A8\u4EA7\u51FA RNA\uFF0C\u540E\u7EED\u5361\u5305\u548C\u8FDB\u5316\u9636\u6BB5\u4F1A\u968F\u6536\u96C6\u9010\u6B65\u89E3\u9501\u3002": "Pull your first 5 prebiotic molecules to start generating RNA/s and unlock higher packs and evolution tiers.",
    \u7ACB\u5373\u53BB\u5F00\u9996\u5305: "Open First Pack",
    \u91CC\u7A0B\u7891\u5956\u52B1: "Milestone Reward",
    \u521D\u6B21\u63A2\u7D22: "First Discovery",
    "\u5F00\u542F\u7B2C 1 \u4E2A\u6F14\u5316\u5361\u5305": "Open your 1st evolution pack",
    \u5168\u90E8\u91CC\u7A0B\u7891: "All Milestones",
    "\u6B22\u8FCE\u6765\u5230\u539F\u59CB\u6D77\u6D0B\uFF01\u5148\u6495\u5F00\u514D\u8D39\u7684\u300C\u539F\u59CB\u6C64\u5361\u5305\u300D\u83B7\u53D6\u7B2C\u4E00\u6279\u5206\u5B50\u5361\u5427": "Welcome to the primordial ocean! Tear open your free Primordial Soup Pack to collect your first molecules.",
    "1\u20136 \u9636\u53EF\u901A\u8FC7\u5361\u5305\u9010\u9636\u89E3\u9501\u83B7\u53D6\uFF1B7\u201310 \u9636\uFF08\u667A\u6167\u90E8\u843D \u2192 \u5947\u70B9\uFF09\u4EC5\u80FD\u901A\u8FC7\u5408\u6210\u8FDB\u5316\u89E3\u9501\u3002": "Stages 1\u20136 drop from progressively unlocked packs; Stages 7\u201310 (Tribe \u2192 Singularity) are craft-only.",
    "\u50AC\u5316\u539F\u59CB\u6C64 +1 RNA": "Catalyze Soup +1 RNA",
    \u6F14\u5316\u5361\u5305\u5546\u5E97: "Evolution Pack Shop",
    "\u5361\u5305\u9700\u6309\u6F14\u5316\u9636\u6BB5\u9010\u4E00\u89E3\u9501\uFF1B\u4EF7\u683C\u4E0E\u4EA7\u51FA\u66F2\u7EBF\u5DF2\u8C03\u4F18\uFF0C\u5F62\u6210\u7A33\u5B9A\u7684\u6302\u673A \u2192 \u5F00\u5305 \u2192 \u8FDB\u5316\u95ED\u73AF": "Packs unlock stage by stage with tuned production and crafting loops.",
    "\u67E5\u770B\u5B8C\u6574 S10 \u83B7\u53D6\u6D41\u7A0B": "View Full S10 Roadmap",
    "\u6311\u6218\u300C\u6F14\u5316\u8BD5\u70BC\u300D\u53EF\u8D62\u53D6\u6C38\u4E45\u57FA\u56E0\u9057\u7269\u4E0E\u5B9A\u5411\u8BF1\u53D8\u5242\uFF0C\u5F00\u5361\u5305\u65F6\u5B9A\u5411\u63D0\u9AD8\u76EE\u6807\u8C31\u7CFB\u6216\u95EA\u5149/\u53D8\u5F02\u51FA\u7387\u3002": "Conquer Extinction Trials for permanent relics and targeted mutagens that boost pack affinity or variant odds.",
    "\u524D\u5F80\u6F14\u5316\u8BD5\u70BC \u2192": "Go to Trials \u2192",
    "\u751F\u547D\u8BDE\u751F\u524D\u7684\u539F\u59CB\u5316\u5B66\u6C64\uFF0C\u6BCF 4 \u5C0F\u65F6\u53EF\u514D\u8D39\u9886\u53D6 1 \u5305": "Prebiotic chemical soup \u2014 1 free pack every 4 hours.",
    "\u5355\u7EC6\u80DE\u539F\u6838\u65F6\u4EE3\u7206\u53D1\uFF0C\u66F4\u5BB9\u6613\u5F00\u51FA R / SR \u7269\u79CD": "Prokaryote era boom with higher R / SR drop rates.",
    "\u771F\u6838\u751F\u547D\u4E0E\u7EC6\u80DE\u5668\u9769\u547D\uFF0C\u672B\u5F20\u4FDD\u5E95\u81F3\u5C11 R \u7EA7": "Organelle revolution \u2014 last card guaranteed R or higher.",
    "\u591A\u7EC6\u80DE\u534F\u540C\u6F14\u5316\uFF0C\u672B\u5F20\u4FDD\u5E95\u81F3\u5C11 SR \u7EA7\uFF0C\u5076\u73B0 LR \u795E\u8BDD": "Multicellular synergy \u2014 last card guaranteed SR+, rare LR drops.",
    "\u5BD2\u6B66\u7EAA\u751F\u547D\u5927\u7206\u53D1\uFF0C\u672B\u5F20\u81F3\u5C11 SSR\uFF0C30 \u5305\u5FC5\u51FA LR\uFF01": "Cambrian explosion \u2014 last card SSR+, guaranteed LR within 30 packs!",
    "\u6536\u96C6 6 \u79CD\u539F\u59CB\u6C64\u5206\u5B50\uFF08\u6216\u89E3\u9501\u4EFB\u610F\u7B2C 2 \u9636\u5361\uFF09\u540E\u5F00\u653E": "Collect 6 Soup molecules (or any Stage 2 card) to unlock",
    "\u5148\u901A\u8FC7\u539F\u6838\u5361\u5305\u6216\u5408\u6210\u83B7\u5F97\u4EFB\u610F\u7B2C 2 \u9636\u300C\u539F\u6838\u7EC6\u80DE\u300D\u4EA7\u51FA DNA": "Obtain any Stage 2 Prokaryote card to produce DNA",
    "\u5148\u83B7\u5F97\u4EFB\u610F\u7B2C 3 \u9636\u300C\u771F\u6838\u7EC6\u80DE\u300D\u5F00\u59CB\u4EA7\u51FA ATP": "Obtain any Stage 3 Eukaryote card to produce ATP",
    "\u5148\u83B7\u5F97\u4EFB\u610F\u7B2C 4 \u9636\u300C\u591A\u7EC6\u80DE\u300D\u5F00\u59CB\u4EA7\u51FA\u751F\u7269\u8D28": "Obtain any Stage 4 Multicell card to produce Biomass",
    \u83B7\u53D6\u8DEF\u7EBF: "How to Unlock",
    "\u5C55\u5F00\u5168\u90E8 9 \u79CD\u8D44\u6E90": "Show all 9 resources",
    \u6536\u8D77\u8D44\u6E90: "Hide resources",
    \u5C55\u5F00\u5168\u90E8: "Show all",
    \u79CD\u8D44\u6E90: " resources",
    "\u5F20/\u5305": " cards/pack",
    \u5DF2\u5C31\u7EEA: "Ready",
    \u7ACB\u5373\u901F\u5F00: "Quick Open",
    \u7EAF\u6587\u5B57\u901F\u5F00: "Text Quick Open",
    \u514D\u8D39\u9886\u53D6: "Claim Free",
    \u514D\u8D39\u5F00\u5305: "Open Free",
    \u518D\u5F00\u4E00\u5305: "Open Another",
    \u751F\u547D\u8BDE\u751F\u524D: "Prebiotic",
    \u5C55\u5F00: "Expand",
    \u6F14\u5316\u5361\u5305: "Evolution Pack",
    \u5361\u5305\u5546\u5E97: "Pack Shop",
    \u5206\u5B50\u5361: "molecules",
    \u8FDB\u5316\u9636\u6BB5: "evolution tiers",
    \u8FDB\u5316\u95ED\u73AF: "evolution loop",
    \u5B8C\u6574\u6D41\u7A0B: "full roadmap",
    "\u8FDB\u5EA6\uFF1A": "Progress: ",
    "\u8FDB\u5EA6:": "Progress:",
    \u5F00\u5305: "open packs",
    \u9996\u5305: "first pack",
    \u7ACB\u5373: "Now ",
    \u70B9\u51FB\u6495\u5F00: "Click to Tear",
    \u6ED1\u52A8\u6495\u5F00: "Swipe to Tear",
    // === 品牌与顶栏 ===
    \u6F14\u5316: "Evolution",
    \u8FDB\u5316\u5361\u5305: "Card Evolution",
    \u53EF\u73A9\u539F\u578B: "Online Game",
    "\u4ECE\u539F\u59CB\u6C64\u5316\u5B66\u5206\u5B50\u8FDB\u5316\u81F3\u5B87\u5B99\u5947\u70B9 \xB7 122 \u79CD\u5168\u606F\u5361\u724C": "From primordial chemistry to cosmic singularity \xB7 122 holographic cards",
    \u5F00\u5361\u5305: "Packs",
    \u514D\u8D39: "Free",
    \u751F\u6001\u6D3E\u9063: "Ecosystem",
    \u6F14\u5316\u8BD5\u70BC: "Trials",
    \u6F14\u5316\u8DEF\u7EBF: "Roadmap",
    \u5408\u6210\u8FDB\u5316: "Evolve",
    \u7269\u79CD\u56FE\u9274: "Codex",
    \u9762\u677F: "Dashboard",
    \u6E38\u5BA2: "Guest",
    "\u767B\u5F55/\u6CE8\u518C": "Sign In",
    "\u767B\u5F55 / \u6CE8\u518C": "Sign In",
    \u660E\u4EAE: "Light",
    \u6DF1\u8272: "Dark",
    \u7EAF\u6587\u5B57: "Text Only",
    \u5B8C\u6574\u7248: "Visual",
    \u97F3\u6548: "Sound",
    \u9759\u97F3: "Muted",
    \u6570\u503C\u8868: "Guide",
    "\u6B63\u5728\u52A0\u8F7D 122 \u5F20\u5361\u724C\u6570\u636E\u4E0E\u6F14\u5316\u56FE\u8C31\u2026": "Loading 122 species cards and evolution tree\u2026",
    "\u5207\u6362\u660E\u4EAE / \u6DF1\u8272\u6A21\u5F0F": "Toggle Light / Dark theme",
    "\u5207\u6362\u7EAF\u6587\u5B57\u6781\u7B80\u6A21\u5F0F\uFF08\u4E0D\u52A0\u8F7D\u56FE\u7247\uFF0C\u5173\u95ED\u5168\u90E8\u7C92\u5B50\u4E0E\u52A8\u753B\u7279\u6548\uFF09": "Toggle zero-image text-only mode (no particles or animations)",
    \u5207\u6362\u97F3\u6548: "Toggle sound effects",
    "\u8D26\u53F7\u6CE8\u518C\u3001\u767B\u5F55\u4E0E\u8DE8\u8BBE\u5907\u540C\u6B65\u53E3\u4EE4": "Account, cloud sync and transfer codes",
    // === 资源与时代 ===
    \u539F\u59CB\u6C64: "Primordial Soup",
    \u539F\u6838\u7EC6\u80DE: "Prokaryote",
    \u771F\u6838\u7EC6\u80DE: "Eukaryote",
    \u591A\u7EC6\u80DE: "Multicellular",
    \u8FDC\u53E4\u6D77\u6D0B: "Ancient Ocean",
    \u767B\u9646: "Landfall",
    \u667A\u6167\u90E8\u843D: "Tribe",
    \u6587\u660E: "Civilization",
    \u661F\u9645: "Interstellar",
    \u5947\u70B9: "Singularity",
    \u751F\u7269\u8D28: "Biomass",
    \u517B\u5206: "Nutrients",
    \u98DF\u7269: "Food",
    \u77E5\u8BC6: "Knowledge",
    \u80FD\u91CF: "Energy",
    \u661F\u5C18: "Stardust",
    \u672A\u542F\u7A0B: "Starting",
    // === 稀有度 ===
    \u666E\u901A: "Common",
    \u4F18\u79C0: "Uncommon",
    \u7A00\u6709: "Rare",
    \u53F2\u8BD7: "Epic",
    \u4F20\u8BF4: "Legendary",
    \u795E\u8BDD: "Mythic",
    \u8FDC\u53E4: "Ancient",
    \u521B\u4E16: "Genesis",
    \u661F\u8FB0: "Stellar",
    // === 6 大谱系 ===
    \u751F\u673A: "Verdant",
    \u96F7\u7535: "Spark",
    \u6F6E\u6C50: "Tide",
    \u7194\u706B: "Ember",
    \u6676\u5CA9: "Stone",
    \u661F\u8F89: "Astral",
    // === 5 种特性与定位 ===
    \u8FDF\u7F13: "Sluggish",
    \u7A33\u5B9A: "Steady",
    \u5747\u8861: "Balanced",
    \u65FA\u76DB: "Vigorous",
    \u591A\u4EA7: "Prolific",
    \u63A2\u9669\u738B: "Explorer",
    \u5168\u76D8\u5149\u73AF: "Board Aura",
    \u5168\u80FD\u8865\u4F4D: "All-Rounder",
    \u76F8\u90BB\u62D0: "Buffer",
    \u4E3B\u529B\u4E3BC: "Main Carry",
    \u539A\u7532: "Tank",
    \u7EED\u822A: "Sustain",
    \u7A81\u51FB: "Striker",
    \u5148\u624B: "Vanguard",
    \u4E3BC: "Carry",
    "\u6D3E\u9063+40%\u901F / \u5927\u6210\u529F+18%": "Expedition +40% SPD / Great +18%",
    "\u5168\u76D8\u4EA7\u51FA+5%\u5149\u73AF": "Board output +5% aura",
    "\u6D3E\u9063\u5927\u6210\u529F+12%": "Expedition Great +12%",
    "\u5DE6\u53F3\u76F8\u90BB\u683C+18%": "Adjacent slots +18%",
    "\u76F8\u90BB\u589E\u76CA\u653E\u5927\xD71.25": "Adjacent buffs \xD71.25",
    "\u4E0D\u9002\u5408\u4E0A\u9635\u62A2\u4EA7\u51FA\uFF0C\u4F46\u6D3E\u53BB\u6F14\u5316\u6D3E\u9063\u65F6\u901F\u5EA6 +40%\u3001\u5927\u6210\u529F\u7387 +18%\uFF0C\u662F\u6700\u4F73\u6253\u5DE5\u5361\u3002": "Weak on board output, but +40% speed and +18% great-success rate on expeditions.",
    "\u4E0A\u9635\u65F6\u4E3A\u6574\u4E2A\u751F\u6001\u76D8\u63D0\u4F9B +5% \u4EA7\u51FA\u5149\u73AF\uFF08\u591A\u5F20\u53EF\u53E0\u52A0\uFF09\u3002": "Grants +5% output aura to the entire ecosystem board (stacks).",
    "\u5C5E\u6027\u5747\u8861\uFF0C\u4EFB\u610F\u6D3E\u9063\u59D4\u6258\u5747\u989D\u5916\u63D0\u4F9B +12% \u5927\u6210\u529F\u7387\u3002": "Balanced stats, grants +12% great-success rate on any expedition.",
    "\u4E0A\u9635\u65F6\u4E3A\u7D27\u90BB\u5DE6\u4FA7\u4E0E\u53F3\u4FA7\u7684 2 \u4E2A\u69FD\u4F4D\u5404\u63D0\u4F9B +18% \u4EA7\u51FA\u52A0\u6210\u3002": "Boosts the 2 immediately adjacent slots by +18% each.",
    "\u57FA\u7840\u4EA7\u51FA\u6700\u9AD8\uFF08\xD71.35\uFF09\uFF0C\u4E14\u5403\u5DE6\u53F3\u76F8\u90BB\u7AD9\u4F4D\u589E\u76CA\u65F6\u6548\u679C\u989D\u5916\u653E\u5927 \xD71.25\u3002": "Highest base output (\xD71.35) and amplifies adjacent slot buffs by \xD71.25.",
    // === 变体 ===
    \u95EA\u5149: "Shiny",
    \u53D8\u5F02: "Mutant",
    \u539F\u521D: "Primal",
    // === 5 种卡包 ===
    \u539F\u59CB\u6C64\u5361\u5305: "Primordial Soup Pack",
    \u539F\u6838\u5361\u5305: "Prokaryote Pack",
    \u771F\u6838\u5361\u5305: "Eukaryote Pack",
    \u591A\u7EC6\u80DE\u5361\u5305: "Multicell Pack",
    \u5BD2\u6B66\u7EAA\u5927\u7206\u53D1: "Cambrian Explosion Pack",
    \u5DF2\u9501\u5B9A: "Locked",
    \u672A\u89E3\u9501: "Locked",
    \u5DF2\u89E3\u9501: "Unlocked",
    \u4FDD\u5E95: "Pity",
    \u514D\u8D39\u6495\u5F00: "Open Free",
    \u7528\u5238\u5F00\u5305: "Use Ticket",
    \u7ACB\u5373\u5F00\u542F: "Open Pack",
    "\u5F00\u542F 1 \u5305": "Open \xD71",
    \u5341\u8FDE\u901F\u5F00: "Open \xD710",
    \u624B\u52A8\u50AC\u5316: "Catalyze",
    \u50AC\u5316: "Catalyze",
    "\u70B9\u51FB\u6216\u6309\u7A7A\u683C\u624B\u52A8\u5408\u6210 RNA": "Click or press Space to synthesize RNA",
    \u597D\u53CB\u5206\u4EAB\u9001\u5361\u5305: "Share for Free Packs",
    \u5206\u4EAB\u9886\u5361\u5305: "Share for Packs",
    \u9080\u8BF7\u597D\u53CB: "Invite Friends",
    \u514D\u8D39\u5361\u5305\u5238: "Free Pack Tickets",
    \u5361\u5305\u5238: "Pack Ticket",
    \u5B9A\u5411\u8BF1\u53D8\u5242: "Targeted Mutagens",
    "\u70B9\u51FB\u6FC0\u6D3B\u540E\u6BCF\u5305\u81EA\u52A8\u6D88\u8017 1 \u652F": "Click to infuse; consumes 1 per pack",
    \u5DF2\u6FC0\u6D3B: "Active",
    \u5DF2\u5378\u4E0B: "Removed",
    \u65E0\u6CE8\u5165: "None",
    \u6CE8\u5165\u4E2D: "Infused",
    "\u5F53\u524D\u65E0\u53EF\u7528\u8BF1\u53D8\u5242\uFF08\u51FB\u8D25\u5927\u706D\u7EDD Boss \u6216\u722C\u5854\u83B7\u53D6\uFF09": "No mutagens owned yet (earn from Extinction Bosses & Tower).",
    \u5F00\u5361\u5305\u4E0E\u63A2\u7D22: "Card Packs & Discovery",
    "\u7EAF\u6587\u5B57\u6781\u7B80\u5F00\u5305\uFF08\u4E0D\u52A0\u8F7D\u56FE\u7247\u4E0E\u7C92\u5B50\u52A8\u753B\uFF09": "Text-only instant pack opener (zero images & animations)",
    // === 生态盘 & 派遣 ===
    \u6D3B\u8DC3\u751F\u6001\u76D8: "Ecosystem Board",
    \u95F2\u7F6E\u5361\u6D3E\u9063: "Expeditions",
    \u6F14\u5316\u6D3E\u9063\u59D4\u6258: "Evolution Expeditions",
    \u751F\u6001\u76D8\u7F81\u7ECA: "Board Synergies",
    \u4E00\u952E\u6700\u4F18\u4E0A\u9635: "Auto-Optimal",
    \u6E05\u7A7A\u69FD\u4F4D: "Clear Board",
    \u9884\u8BBE: "Preset",
    \u4FDD\u5B58\u5F53\u524D\u4E3A\u9884\u8BBE: "Save Preset",
    \u7A7A\u69FD\u4F4D: "Empty Slot",
    \u70B9\u51FB\u4E0A\u9635: "Click to Deploy",
    \u4E0B\u9635: "Remove",
    \u5DE6\u79FB: "Move Left",
    \u53F3\u79FB: "Move Right",
    \u5207\u6362: "Swap",
    \u6D3E\u9063\u4E2D: "On Expedition",
    \u5DF2\u5B8C\u6210: "Complete",
    \u9886\u53D6\u5956\u52B1: "Claim Reward",
    \u7ACB\u5373\u53EC\u56DE: "Recall",
    \u653E\u5F03\u53EC\u56DE: "Recall",
    \u667A\u80FD\u6311\u5361: "Auto-Pick",
    \u51FA\u53D1\u6D3E\u9063: "Dispatch",
    \u5237\u65B0\u59D4\u6258: "Refresh Board",
    \u5DF2\u9886\u5956: "Claimed",
    \u8FDB\u884C\u4E2D: "In Progress",
    \u7A7A\u95F2: "Idle",
    \u9884\u8BA1\u5927\u6210\u529F\u7387: "Est. Great Success",
    \u6D3E\u9063\u961F\u4F0D: "Expedition Team",
    \u95F2\u7F6E\u5361\u57FA\u7840\u4EA7\u51FA: "Bench output",
    "\u751F\u673A\u4EA7\u51FA +35% \xB7 \u6BCF 60s \u7E41\u884D 1 \u5F20\u573A\u4E0A\u6700\u4F4E\u9636\u7269\u79CD": "Verdant +35% \xB7 Breeds lowest active species every 60s",
    "\u751F\u673A\u4EA7\u51FA +80% \xB7 \u6BCF 35s \u7E41\u884D 1 \u5F20\uFF0815% \u95EA\u5149\uFF09": "Verdant +80% \xB7 Breeds every 35s (15% Shiny)",
    "\u751F\u673A\u4EA7\u51FA +160% \xB7 \u6BCF 20s \u7E41\u884D 1 \u5F20\uFF0830% \u95EA\u5149\uFF09": "Verdant +160% \xB7 Breeds every 20s (30% Shiny)",
    "\u96F7\u7535\u76F8\u90BB\u683C +25% \xB7 \u50AC\u5316 \xD71.5": "Adjacent Spark +25% \xB7 Catalyze \xD71.5",
    "\u96F7\u7535\u76F8\u90BB\u683C +55% \xB7 \u50AC\u5316 \xD72 \xB7 \u514D\u8D39\u5305\u51B7\u5374\u52A0\u901F 25%": "Adjacent Spark +55% \xB7 Catalyze \xD72 \xB7 Free pack CD +25% faster",
    "\u96F7\u7535\u76F8\u90BB\u683C +95% \xB7 \u50AC\u5316 \xD73 \xB7 \u514D\u8D39\u5305\u51B7\u5374\u52A0\u901F 50%": "Adjacent Spark +95% \xB7 Catalyze \xD73 \xB7 Free pack CD +50% faster",
    "\u5168\u76D8\u6309\u300C\u5DF2\u89E3\u9501\u65F6\u4EE3 \xD7 4%\u300D\u52A0\u6210\uFF08\u4E0A\u9650 +100%\uFF09": "Global +4% per unlocked era (cap +100%)",
    "\u5168\u76D8\u6309\u300C\u5DF2\u89E3\u9501\u65F6\u4EE3 \xD7 8%\u300D\u52A0\u6210\uFF08\u4E0A\u9650 +100%\uFF09": "Global +8% per unlocked era (cap +100%)",
    "\u5168\u76D8\u6309\u300C\u5DF2\u89E3\u9501\u65F6\u4EE3 \xD7 12%\u300D\u52A0\u6210\uFF08\u4E0A\u9650 +100%\uFF09": "Global +12% per unlocked era (cap +100%)",
    "\u5408\u6210\u8017\u6750 -10% \xB7 \u5F00\u5305\u53D8\u4F53\u51FA\u7387 \xD71.35": "Evolve cost -10% \xB7 Variant odds \xD71.35",
    "\u5408\u6210\u8017\u6750 -20% \xB7 \u5F00\u5305\u53D8\u4F53\u51FA\u7387 \xD71.85": "Evolve cost -20% \xB7 Variant odds \xD71.85",
    "\u5408\u6210\u8017\u6750 -30% \xB7 \u53D8\u4F53 \xD72.35 \xB7 12% \u5408\u6210\u514D\u8017\u4EB2\u4EE3": "Evolve cost -30% \xB7 Variants \xD72.35 \xB7 12% free parent",
    "\u63D0\u7EAF\u8FD4\u8FD8 +25% \xB7 \u79BB\u7EBF\u4E0A\u9650 +4h": "Recycle yield +25% \xB7 Offline cap +4h",
    "\u63D0\u7EAF\u8FD4\u8FD8 +55% \xB7 \u79BB\u7EBF\u4E0A\u9650 +12h \xB7 \u5168\u76D8 +25%": "Recycle +55% \xB7 Offline +12h \xB7 Global +25%",
    "\u63D0\u7EAF\u8FD4\u8FD8 +85% \xB7 \u79BB\u7EBF\u4E0A\u9650 +24h \xB7 \u5168\u76D8 +55%": "Recycle +85% \xB7 Offline +24h \xB7 Global +55%",
    "\u5408\u6210 10% \u89E6\u53D1\u300C\u7EF4\u5EA6\u53CC\u4EA7 \xD72\u300D": "10% chance to double-craft evolved card",
    "\u5408\u6210 18% \u53CC\u4EA7 \xB7 \u5168\u76D8 8% \u6EA2\u6D41\u81F3\u9AD8\u9636\u8D44\u6E90": "18% double-craft \xB7 8% overflow to next resource",
    "\u5408\u6210 28% \u53CC\u4EA7 \xB7 \u5168\u76D8 16% \u6EA2\u6D41\u81F3\u9AD8\u9636\u8D44\u6E90": "28% double-craft \xB7 16% overflow to next resource",
    "\u6BCF\u56DE\u5408\u5168\u4F53\u56DE\u590D 4% \u6700\u5927\u751F\u547D": "Heal entire squad 4% max HP each turn",
    "\u666E\u653B\u9644\u52A0 15% \u611F\u7535\u771F\u5B9E\u8FFD\u4F24": "Basic attacks deal +15% true arc damage",
    "\u53D7\u5230\u7684\u4F24\u5BB3\u51CF\u514D 18%": "Reduce incoming damage by 18%",
    "\u66B4\u51FB\u7387 +12% \xB7 \u66B4\u51FB\u4F24\u5BB3 +25%": "Crit rate +12% \xB7 Crit DMG +25%",
    "\u5F00\u6218\u83B7\u5F97 22% \u6700\u5927\u751F\u547D\u62A4\u76FE": "Start battle with 22% max HP shield",
    "\u6240\u6709\u4E3B\u52A8\u6280\u80FD\u4F24\u5BB3 +22%": "Active skill effects & DMG +22%",
    \u751F\u673A\u5171\u9E23: "Verdant Resonance",
    \u96F7\u7535\u8D85\u9891: "Spark Overclock",
    \u6F6E\u6C50\u7F13\u51B2: "Tide Buffer",
    \u7194\u706B\u72C2\u70ED: "Ember Fury",
    \u6676\u5CA9\u62A4\u4F53: "Stone Guard",
    \u661F\u8F89\u589E\u5E45: "Astral Amp",
    // === 诱变剂 / 遗物 / Boss / 突变 / 词缀 / 徽章 ===
    \u751F\u673A\u8BF1\u53D8\u5242: "Verdant Mutagen",
    \u96F7\u7535\u8BF1\u53D8\u5242: "Spark Mutagen",
    \u6F6E\u6C50\u8BF1\u53D8\u5242: "Tide Mutagen",
    \u7194\u706B\u8BF1\u53D8\u5242: "Ember Mutagen",
    \u6676\u5CA9\u8BF1\u53D8\u5242: "Stone Mutagen",
    \u661F\u8F89\u8BF1\u53D8\u5242: "Astral Mutagen",
    \u9AD8\u80FD\u8BF1\u53D8\u5242: "Primal Mutagen",
    "\u5F00\u5305\u751F\u673A\u8C31\u7CFB\u6743\u91CD \xD73.5": "Pack Verdant weight \xD73.5",
    "\u5F00\u5305\u96F7\u7535\u8C31\u7CFB\u6743\u91CD \xD73.5": "Pack Spark weight \xD73.5",
    "\u5F00\u5305\u6F6E\u6C50\u8C31\u7CFB\u6743\u91CD \xD73.5": "Pack Tide weight \xD73.5",
    "\u5F00\u5305\u7194\u706B\u8C31\u7CFB\u6743\u91CD \xD73.5": "Pack Ember weight \xD73.5",
    "\u5F00\u5305\u6676\u5CA9\u8C31\u7CFB\u6743\u91CD \xD73.5": "Pack Stone weight \xD73.5",
    "\u5F00\u5305\u661F\u8F89\u8C31\u7CFB\u6743\u91CD \xD73.5": "Pack Astral weight \xD73.5",
    "\u5F00\u5305\u95EA\u5149/\u53D8\u5F02/\u539F\u521D\u6982\u7387 \xD73.0": "Variant pull odds \xD73.0",
    \u538C\u6C27\u751F\u7269\u819C: "Anaerobic Film",
    \u5730\u70ED\u7ED3\u6676\u6838: "Geothermal Core",
    \u6DF1\u6D77\u907F\u96BE\u8231: "Abyssal Bunker",
    \u8D85\u5BFC\u9176\u539F\u6838: "Superconducting Enzyme",
    \u7384\u6B66\u91CD\u7532\u58F3: "Basalt Carapace",
    \u65B0\u751F\u4EE3\u66D9\u5149: "Cenozoic Dawn",
    \u6234\u68EE\u8C10\u632F\u5668: "Dyson Resonator",
    \u6C38\u6052\u5947\u70B9\u79CD: "Eternal Spark Seed",
    "\u751F\u6001\u76D8\u5168\u76D8\u4EA7\u51FA +10%": "Ecosystem output +10%",
    "\u5408\u6210\u8017\u6750 -8%\uFF08\u4E0E\u7194\u706B\u53E0\u52A0\uFF0C\u4E0A\u9650 -48%\uFF09": "Evolve cost -8% (cap -48%)",
    "\u751F\u6001\u76D8\u5BB9\u91CF\u4E0A\u9650 +1": "Board capacity +1",
    "\u5168\u6D3E\u9063\u961F\u4F0D\u901F\u5EA6 +20%": "Expedition speed +20%",
    "\u5F00\u5305\u4E0E\u5408\u6210\u53D8\u4F53\u6982\u7387 \xD71.35": "Variant odds \xD71.35",
    "\u751F\u6001\u76D8\u5BB9\u91CF\u4E0A\u9650\u518D +1\uFF08\u53E0\u79D1\u6280/\u8F6E\u56DE\u6700\u9AD8 18 \u683C\uFF09": "Board capacity +1 more (max 18 with tech/rebirth)",
    "\u751F\u6001\u76D8\u5168\u76D8\u4EA7\u51FA +18%": "Ecosystem output +18%",
    "\u5408\u6210\u53CC\u4EA7\u6982\u7387 +10% \xB7 \u751F\u6001\u76D8\u5168\u76D8\u4EA7\u51FA +22%\uFF08\u53CC\u4EA7\u4E0A\u9650 40%\uFF09": "Double-craft +10% \xB7 Board +22% (cap 40%)",
    \u5927\u6C27\u5316\u5371\u673A: "Great Oxidation Event",
    \u96EA\u7403\u5730\u7403\u51B0\u671F: "Snowball Earth",
    \u5965\u9676\u7EAA\u4F3D\u9A6C\u66B4: "Ordovician Gamma Burst",
    \u6CE5\u76C6\u7EAA\u6DF1\u6D77\u7F3A\u6C27: "Devonian Anoxia",
    \u4E8C\u53E0\u7EAA\u5927\u706B\u5C71: "Permian Great Dying",
    \u767D\u57A9\u7EAA\u5C0F\u884C\u661F: "Cretaceous Impact",
    \u6234\u68EE\u71B5\u589E\u98CE\u66B4: "Dyson Entropy Storm",
    \u5B87\u5B99\u70ED\u5BC2\u5947\u70B9: "Cosmic Heat Death",
    "24 \u4EBF\u5E74\u524D \xB7 \u539F\u59CB\u6C64 / \u539F\u6838": "2.4B yrs ago \xB7 Soup / Prokaryote",
    "7 \u4EBF\u5E74\u524D \xB7 \u539F\u6838\u65F6\u4EE3": "700M yrs ago \xB7 Prokaryote",
    "4.4 \u4EBF\u5E74\u524D \xB7 \u771F\u6838\u65F6\u4EE3": "440M yrs ago \xB7 Eukaryote",
    "3.7 \u4EBF\u5E74\u524D \xB7 \u591A\u7EC6\u80DE\u65F6\u4EE3": "370M yrs ago \xB7 Multicell",
    "2.5 \u4EBF\u5E74\u524D \xB7 \u8FDC\u53E4\u6D77\u6D0B": "250M yrs ago \xB7 Ancient Ocean",
    "6600 \u4E07\u5E74\u524D \xB7 \u767B\u9646\u65F6\u4EE3": "66M yrs ago \xB7 Landfall",
    "\u661F\u9645\u524D\u591C \xB7 \u667A\u6167\u90E8\u843D": "Eve of Stars \xB7 Tribe",
    "\u7EC8\u7109\u8BD5\u70BC \xB7 \u661F\u9645\u7EAA\u5143": "Final Trial \xB7 Interstellar",
    "\u6BCF 2 \u56DE\u5408\u91CA\u653E\u300C\u6D3B\u6027\u6C27\u6BD2\u96FE\u300D\uFF0C\u5BF9\u5168\u4F53\u961F\u5458\u9020\u6210\u6BD2\u7D20\u4F24\u5BB3\u3002": "Every 2 turns unleashes toxic oxygen AoE across the squad.",
    "\u6BCF 2 \u56DE\u5408\u89E6\u53D1\u300C\u6781\u5BD2\u5C01\u51BB\u300D\uFF0C\u964D\u4F4E\u6211\u65B9\u4E0B\u56DE\u5408\u8F93\u51FA 25%\u3002": "Every 2 turns freezes squad, reducing next-turn DMG by 25%.",
    "\u6BCF 3 \u56DE\u5408\u91CA\u653E\u300C\u9AD8\u80FD\u4F3D\u9A6C\u5C04\u7EBF\u300D\uFF0C\u9020\u6210 1.65\xD7 \u5355\u4F53\u7A7F\u900F\u91CD\u51FB\u3002": "Every 3 turns fires a 1.65\xD7 piercing gamma beam at one target.",
    "\u6BCF 2 \u56DE\u5408\u541E\u566C\u6D77\u5E8A\u517B\u5206\u56DE\u590D 6% \u6700\u5927\u751F\u547D\uFF08\u514B\u5236\u8C31\u7CFB\u53EF\u91CD\u521B\u6291\u5236\u81F3 2%\uFF09\u3002": "Every 2 turns regenerates 6% max HP (2% if countered).",
    "\u6BCF 2 \u56DE\u5408\u55B7\u6D8C\u300C\u897F\u4F2F\u5229\u4E9A\u7384\u6B66\u5CA9\u706B\u96E8\u300D\uFF0C\u707C\u70E7\u5168\u4F53\u961F\u5458\u3002": "Every 2 turns rains basalt fire AoE across the squad.",
    "\u7B2C 1 \u56DE\u5408\u7ACB\u5373\u7838\u843D\u300C\u5E0C\u514B\u82CF\u9C81\u4F2F\u649E\u51FB\u300D\uFF0C\u9020\u6210\u9AD8\u989D\u5F00\u573A\u7FA4\u4F53\u51B2\u51FB\u3002": "Deals massive opening AoE meteor impact on Turn 1.",
    "\u6BCF\u7ECF\u8FC7 2 \u56DE\u5408\u653B\u51FB\u6C38\u4E45\u63D0\u5347 +10%\uFF08\u9700\u901F\u6218\u7206\u53D1\u7A81\u7834\uFF09\u3002": "Permanently gains +10% ATK every 2 turns.",
    "\u5168\u80FD\u7EC8\u7109\u707E\u5384\uFF1A\u6BCF 2 \u56DE\u5408\u540C\u65F6\u65BD\u653E\u7FA4\u4F53\u5F15\u529B\u5D29\u7F29\u5E76\u6C38\u4E45\u589E\u4F24 +8%\u3002": "Final calamity: AoE collapse + permanent +8% ATK every 2 turns.",
    \u94C1\u76AE\u62A4\u7532: "Iron Skin",
    \u72C2\u6F6E\u589E\u538B: "Frenzy Tide",
    \u67AF\u7AED\u7634\u6C14: "Anti-Heal Miasma",
    \u73BB\u7483\u5927\u70AE: "Glass Cannon",
    \u8346\u68D8\u529B\u573A: "Thorns Field",
    \u75BE\u98CE\u7A81\u88AD: "Swift Storm",
    "\u654C\u65B9\u627F\u53D7\u7684\u6240\u6709\u4F24\u5BB3 -15%": "Enemies take 15% less damage",
    "\u654C\u65B9\u653B\u51FB\u529B\u63D0\u5347 +15%": "Enemy ATK +15%",
    "\u6211\u65B9\u4E00\u5207\u6CBB\u7597\u4E0E\u7EED\u822A\u56DE\u590D \xD70.5": "All squad healing \xD70.5",
    "\u654C\u6211\u53CC\u65B9\u9020\u6210\u7684\u4F24\u5BB3\u5747 \xD71.25": "Both sides deal \xD71.25 damage",
    "\u654C\u65B9\u53D7\u51FB\u65F6\u53CD\u5F39 8% \u4F24\u5BB3\u7ED9\u5168\u4F53\u961F\u5458": "Enemies reflect 8% damage to squad",
    "\u7B2C 1 \u56DE\u5408\u5F00\u573A\u5168\u961F\u627F\u53D7\u989D\u5916\u51B2\u51FB\u4F24\u5BB3": "Squad takes opening shock damage on Turn 1",
    \u96F7\u7535\u5F27\u5149: "Arc Splash",
    \u53F6\u7EFF\u5438\u8840: "Chlorophyll Drain",
    \u7194\u6838\u72C2\u6012: "Magma Fury",
    \u9ED1\u66DC\u58C1\u5792: "Obsidian Bastion",
    \u91CF\u5B50\u5145\u80FD: "Quantum Charge",
    \u53D8\u4F53\u5171\u9E23: "Variant Echo",
    \u9006\u5883\u53CD\u566C: "Underdog Fang",
    \u5E94\u6025\u8109\u51B2: "Triage Pulse",
    \u8346\u68D8\u7532\u58F3: "Thorn Carapace",
    \u6F6E\u6C50\u62A4\u819C: "Tidal Barrier",
    "\u5168\u961F\u6BCF\u6B21\u884C\u52A8\u989D\u5916\u89E6\u53D1 20% \u771F\u5B9E\u8FDE\u9501\u7535\u4F24\u3002": "Each action triggers +20% true chain arc damage.",
    "\u5168\u961F\u9020\u6210\u4F24\u5BB3\u7684 10% \u8F6C\u5316\u4E3A\u751F\u547D\u56DE\u590D\u3002": "Convert 10% of squad damage dealt into healing.",
    "\u66B4\u51FB\u7387 +15%\uFF0C\u66B4\u51FB\u4F24\u5BB3 +40%\u3002": "Crit rate +15%, Crit DMG +40%.",
    "\u6BCF\u5C42\u5F00\u6218\u989D\u5916\u83B7\u5F97 25% \u6700\u5927\u751F\u547D\u62A4\u76FE\u3002": "Gain 25% max HP shield at the start of each floor.",
    "\u5168\u961F\u4E3B\u52A8\u6280\u80FD\u6548\u679C\u4E0E\u4F24\u5BB3 +45%\u3002": "Active skill effects & DMG +45%.",
    "\u95EA\u5149 / \u53D8\u5F02 / \u539F\u521D\u53D8\u4F53\u5361\u653B\u9632\u989D\u5916 +35%\u3002": "Shiny/Mutant/Primal variants gain +35% HP & ATK.",
    "\u4F4E\u4E8E\u961F\u5185\u6700\u9AD8\u9636\u7684\u7269\u79CD\u4F24\u5BB3 +45%\u3002": "Species below squad max stage deal +45% DMG.",
    "\u7ACB\u5373\u56DE\u590D\u5168\u961F 45% \u6700\u5927\u751F\u547D\uFF08\u53EF\u91CD\u590D\u9009\uFF09\u3002": "Instantly heal entire squad 45% max HP (repeatable).",
    "\u53D7\u5230\u654C\u65B9\u653B\u51FB\u65F6\u53CD\u5F39 25% \u539F\u59CB\u4F24\u5BB3\u3002": "Reflect 25% of raw incoming enemy damage.",
    "\u51CF\u514D 18% \u4F24\u5BB3\uFF0C\u6BCF\u56DE\u5408\u989D\u5916\u51C0\u5316\u56DE\u590D 5% \u751F\u547D\u3002": "Reduce DMG taken by 18% and heal 5% HP each turn.",
    \u707E\u5384\u521D\u7834: "First Blood",
    \u706D\u7EDD\u730E\u624B: "Extinction Hunter",
    \u7EAA\u5143\u4E3B\u5BB0: "Era Sovereign",
    \u96F7\u9706\u901F\u6740: "Blitz Victory",
    \u5B8C\u7F8E\u65E0\u4F24: "Flawless",
    \u7EDD\u5883\u4F59\u751F: "Clutch Survivor",
    \u98DF\u7269\u94FE\u5148\u950B: "Tower Pioneer",
    \u98DF\u7269\u94FE\u9876\u70B9: "Apex Predator",
    \u5361\u6C60: "Pool",
    \u51FB\u8D25: "Defeat",
    \u7EAF\u8840\u5171\u9E23: "Pure Blood",
    \u591A\u5143\u751F\u6001: "Rainbow Squad",
    \u6BCF\u65E5\u5148\u9A71: "Daily Pioneer",
    \u6052\u4E45\u5B88\u671B: "Everwatch",
    \u7EAF\u8840\u4F7F\u5F92: "Purist",
    \u751F\u6001\u7EDF\u5408: "Integrator",
    \u5854\u5C42\u5148\u950B: "Climber",
    \u5854\u9876\u9738\u4E3B: "Apex",
    "\u9996\u6B21\u51FB\u8D25\u4EFB\u610F 1 \u4F4D\u5927\u706D\u7EDD Boss": "Defeat any Extinction Boss for the first time",
    "\u7D2F\u8BA1\u9996\u901A 4 \u4F4D\u5927\u706D\u7EDD Boss": "Defeat 4 distinct Extinction Bosses",
    "\u9996\u901A\u5168\u90E8 8 \u4F4D\u5927\u706D\u7EDD Boss": "Defeat all 8 Extinction Bosses",
    "3 \u56DE\u5408\u5185\u51FB\u8D25\u4EFB\u610F\u5927\u706D\u7EDD Boss \u6216\u6BCF\u65E5 Boss": "Defeat an Extinction or Daily Boss in \u22643 turns",
    "\u5168\u5458\u5B58\u6D3B\u4E14\u603B\u8840\u91CF \u226595% \u8D62\u5F97\u4EFB\u610F\u8BD5\u70BC": "Win any trial with all alive & \u226595% HP",
    "\u4EC5\u5269 1 \u4EBA\u5B58\u6D3B\u6216\u603B\u8840\u91CF \u226420% \u9669\u80DC\u8BD5\u70BC": "Win with 1 survivor or \u226420% team HP",
    "\u8089\u9E3D\u722C\u5854\u901A\u5173\u8FBE\u5230\u7B2C 5 \u5C42": "Reach Floor 5 in the Rogue Tower",
    "\u6210\u529F\u767B\u9876\u8089\u9E3D\u722C\u5854\u7B2C 10 \u5C42": "Clear Floor 10 of the Rogue Tower",
    "5 \u5F20\u540C\u4E00\u8C31\u7CFB\u5C0F\u961F\u8D62\u5F97\u4EFB\u610F\u8BD5\u70BC": "Win a trial with 5 cards of the same affinity",
    "5 \u5F20\u5305\u542B \u22655 \u79CD\u4E0D\u540C\u4E3B\u8C31\u7CFB\u7684\u5C0F\u961F\u8D62\u5F97\u8BD5\u70BC": "Win with 5 cards of \u22655 distinct affinities",
    "\u5B8C\u6210 1 \u6B21\u6BCF\u65E5\u6311\u6218\uFF08Boss \u6216\u901F\u901A\u5854\uFF09": "Complete 1 Daily Challenge run",
    "\u5728 3 \u4E2A\u4E0D\u540C\u65E5\u671F\u5B8C\u6210\u6BCF\u65E5\u6311\u6218": "Complete Daily Challenge on 3 distinct days",
    // === 每日榜 & NPC & UI 按钮 ===
    "\u8FBE\u5C14\u6587\u53F7\xB7\u57FA\u51C6\u961F": "Darwin Baseline",
    \u5BD2\u6B66\u7EAA\u89C2\u6D4B\u5458: "Cambrian Watcher",
    \u6DF1\u6D77\u73CA\u745A\u5B88\u671B\u8005: "Coral Sentinel",
    \u539F\u59CB\u6C64\u70BC\u91D1\u5E08: "Soup Alchemist",
    \u661F\u5C18\u6F2B\u6E38\u6837\u672C: "Stardust Nomad",
    \u65B0\u624B\u6F14\u5316\u5BF9\u7167\u7EC4: "Rookie Control",
    \u6A21\u62DF\u57FA\u51C6: "NPC Bench",
    \u6211\u7684\u8BB0\u5F55: "You",
    \u597D\u53CB\u6218\u7EE9: "Friend",
    \u672C\u673A\u8D26\u53F7: "Local",
    \u5168\u670D\u9A8C\u771F: "Verified",
    \u5168\u670D\u9A8C\u771F\u6392\u884C\u699C: "Global Verified Leaderboard",
    \u4ECA\u65E5\u516C\u5E73\u8BD5\u70BC: "Daily Fair Trial",
    \u5927\u706D\u7EDD: "Bosses",
    \u8089\u9E3D\u722C\u5854: "Rogue Tower",
    "\u6BCF\u65E5\u6311\u6218 & \u699C": "Daily & Board",
    \u5FBD\u7AE0: "Badges",
    \u914D\u961F: "Squad",
    \u81EA\u52A8\u914D\u961F: "Auto-Squad",
    \u81EA\u52A8\u514B\u5236\u914D\u961F: "Auto-Counter",
    \u7F16\u8F91\u5C0F\u961F: "Edit Squad",
    \u6E05\u7A7A: "Clear",
    \u6311\u6218: "Fight",
    \u626B\u8361: "Sweep",
    \u7EC3\u4E60: "Practice",
    \u5F00\u59CB\u722C\u5854: "Start Tower",
    \u91CD\u65B0\u5F00\u59CB: "Restart",
    \u7EE7\u7EED\u6500\u767B: "Next Floor",
    \u64A4\u79BB\u9886\u5956: "Extract & Keep",
    \u81EA\u52A8\u514B\u5236\u586B\u6EE1: "Auto-Fill Counters",
    "\u6311\u6218\u4ECA\u65E5 Boss": "Challenge Daily Boss",
    "\u6311\u6218 3 \u5C42\u901F\u901A\u5854": "Run 3-Floor Gauntlet",
    \u590D\u5236\u6211\u7684\u6218\u7EE9\u7801: "Copy Score Code",
    "\u9A8C\u5206\u5BFC\u5165 PK": "Verify & Import",
    \u4F69\u6234\u5230\u9876\u680F: "Equip",
    \u53D6\u6D88\u4F69\u6234: "Unequip",
    \u4F69\u6234\u4E2D: "Equipped",
    \u9886\u53D6: "Claim",
    \u5DF2\u9886: "Claimed",
    \u5173\u95ED: "Close",
    \u786E\u8BA4: "Confirm",
    \u53D6\u6D88: "Cancel",
    \u8FD4\u56DE: "Back",
    \u5408\u6210: "Evolve",
    \u4E00\u952E\u5408\u6210: "Batch Evolve",
    \u4EC5\u770B\u53EF\u5408\u6210: "Craftable Only",
    \u63D0\u7EAF: "Recycle",
    \u4E00\u952E\u63D0\u7EAF\u6EA2\u51FA\u666E\u901A\u5361: "Recycle Surplus Commons",
    \u5168\u90E8: "All",
    \u5DF2\u62E5\u6709: "Owned",
    \u672A\u53D1\u73B0: "Undiscovered",
    \u672A\u62E5\u6709: "Unowned",
    \u6309\u9636\u6BB5: "By Stage",
    \u6309\u4EA7\u51FA: "By Output",
    \u6309\u6570\u91CF: "By Copies",
    \u6309\u53D8\u4F53: "By Variant",
    "\u641C\u7D22\u7269\u79CD\u540D\u2026": "Search species\u2026",
    \u5168\u90E8\u9636\u6BB5: "All Stages",
    \u5168\u90E8\u8C31\u7CFB: "All Affinities",
    \u5168\u7FFB\u5F00: "Reveal All",
    \u6536\u8D77: "Collect",
    \u7ACB\u5373\u6495\u5F00: "Tear Now",
    \u5411\u53F3\u6ED1\u52A8\u6495\u5F00\u5C01\u53E3: "Swipe across seal to tear open",
    \u6216\u76F4\u63A5\u70B9\u51FB\u5361\u5305\u81EA\u52A8\u6495\u5F00: "or click pack to tear automatically",
    \u590D\u5236\u9080\u8BF7\u94FE\u63A5: "Copy Invite Link",
    \u590D\u5236\u5206\u4EAB\u6587\u6848: "Copy Share Text",
    \u7CFB\u7EDF\u5206\u4EAB: "System Share",
    \u7ACB\u5373\u9886\u53D6\u65B0\u624B\u793C\u5305: "Claim Welcome Gift",
    \u6838\u9500\u597D\u53CB\u56DE\u6267: "Redeem Receipt",
    \u5BFC\u51FA\u5B58\u6863: "Export Save",
    \u5BFC\u5165\u5B58\u6863: "Import Save",
    \u91CD\u7F6E\u5B58\u6863: "Reset Save",
    \u767B\u5F55: "Sign In",
    \u6CE8\u518C: "Register",
    \u9000\u51FA\u767B\u5F55: "Sign Out",
    \u540C\u6B65\u7801: "Sync Code",
    \u751F\u6210\u540C\u6B65\u7801: "Generate Code",
    \u5BFC\u5165\u540C\u6B65\u7801: "Import Code",
    \u79BB\u7EBF\u6536\u76CA: "Offline Earnings",
    \u70B9\u51FB\u9886\u5956: "Claim Rewards",
    \u524D\u5F80: "Go",
    \u67E5\u770B: "View",
    \u8BE6\u60C5: "Details",
    \u4E0B\u4E00\u6B65: "Next Step",
    \u8BD5\u70BC\u5C0F\u961F: "Trial Squad",
    "\u73A9\u5BB6 / \u9635\u5BB9": "Player",
    \u6765\u6E90: "Source",
    \u901F\u901A\u5854: "Tower",
    \u603B\u5206: "Total",
    "\u79F0\u53F7\uFF1A": "Title: ",
    \u6BCF\u65E5\u707E\u5384: "Daily Boss",
    \u6BCF\u65E5\u901F\u901A: "Daily Tower",
    \u5DF2\u901A\u5173: "Cleared",
    \u9996\u901A\u5956\u52B1: "First-Clear",
    \u4ECA\u65E5\u626B\u8361: "Daily Sweep",
    \u514D\u8D39\u7EC3\u4E60: "Practice",
    \u6682\u505C: "Pause",
    \u7EE7\u7EED: "Resume",
    \u518D\u6218: "Rematch",
    \u6218\u62A5: "Battle Log",
    \u80DC\u5229: "Victory",
    \u5931\u5229: "Defeat",
    \u56DE\u5408: "Turn",
    \u751F\u547D: "HP",
    \u653B\u51FB: "ATK",
    \u62A4\u76FE: "Shield",
    \u6218\u529B: "Power",
    \u514B\u5236: "Counter",
    \u514B: "CTR",
    \u6C38\u4E45\u57FA\u56E0\u9057\u7269: "Permanent Relics",
    \u6210\u5C31\u5FBD\u7AE0: "Badges",
    \u5FBD\u7AE0\u6536\u96C6\u91CC\u7A0B\u7891: "Badge Milestones",
    \u5168\u670D\u699C: "Global Board",
    \u672C\u673A\u4E0E\u597D\u53CB: "Local & Friends",
    \u590D\u5236\u9080\u8BF7\u7801: "Copy Code",
    \u4E13\u5C5E\u9080\u8BF7\u7801: "Your Invite Code",
    \u4E91\u7AEF\u81EA\u52A8\u8BB0\u8D26\u5DF2\u5F00\u542F: "Auto Server Tracking Active",
    "\u597D\u53CB\u901A\u8FC7\u94FE\u63A5\u6253\u5F00\u5373\u81EA\u52A8\u4E3A\u4F60\u8BB0\u8D26\u53D1\u5238\uFF0C\u65E0\u9700\u590D\u5236\u56DE\u6267\u7801\uFF01": "Friends opening your link automatically credit your account \u2014 no receipt code needed!",
    "\u597D\u53CB\u901A\u8FC7\u4F60\u7684\u94FE\u63A5\u6253\u5F00\u540E\uFF0C\u70B9\u51FB\u9886\u53D6\u65B0\u624B\u793C\u5E76\u81EA\u52A8\u4E3A\u4F60\u8BB0\u8D26\uFF01": "When friends open your link and claim their gift, your rewards credit automatically!",
    "\u7C98\u8D34\u597D\u53CB\u7684 EVO2-SCORE- \u6218\u7EE9\u7801\uFF0C\u672C\u5730\u5C06\u91CD\u653E\u9A8C\u8BC1\u5206\u6570\u771F\u4F2A\u540E\u52A0\u5165\u699C\u5355\u2026": "Paste friend EVO2-SCORE- code to verify and add to board\u2026",
    "\u7EAF\u9759\u6001\u6A21\u5F0F\u8BF4\u660E\uFF1A\u542B 6 \u652F\u56FA\u5B9A\u79CD\u5B50 NPC \u6A21\u62DF\u57FA\u51C6\u961F\u3001\u672C\u673A\u591A\u8D26\u53F7\u4E0E\u5DF2\u91CD\u653E\u9A8C\u771F\u7684\u597D\u53CB\u6218\u7EE9\u7801\uFF08\u975E\u5168\u670D\u6743\u5A01\u699C\uFF0C\u540E\u7EED\u63A5\u5165 Cloudflare Workers \u53EF\u4E00\u952E\u5347\u7EA7\u5168\u670D\u699C\uFF09\u3002": "Verified Global Board: every score is deterministically replayed on the server against today\u2019s 12-card fair pool (no relics or variants).",
    \u5FAE\u56CA\u6355\u98DF\u7FA4: "Microcapsule Swarm",
    \u55DC\u9178\u97AD\u6BDB\u8D3C: "Acid Flagellate",
    \u88C2\u9699\u7EA4\u6BDB\u4F53: "Rift Ciliate",
    \u7532\u58F3\u5171\u751F\u4F53: "Carapace Symbiont",
    \u6DF1\u6E0A\u76F2\u9CD7\u9886\u4E3B: "Abyssal Hagfish",
    \u9AA8\u677F\u4E09\u53F6\u730E\u624B: "Armored Trilohunter",
    \u7194\u5CA9\u7FBD\u9CDE\u9F99: "Magma Wyvern",
    \u96F7\u66B4\u89D2\u9CC4\u7FA4: "Storm Crocs",
    \u8F68\u9053\u5B88\u536B\u6838: "Orbital Sentinel",
    "\u98DF\u7269\u94FE\u9876\u70B9\xB7\u539F\u521D\u9738\u4E3B": "Apex Sovereign",
    \u751F\u547D\u8109\u51B2: "Vital Pulse",
    \u7535\u5F27\u7A81\u523A: "Arc Thrust",
    \u6F6E\u6C50\u5C4F\u969C: "Tide Barrier",
    \u7194\u5CA9\u7206\u88C2: "Lava Burst",
    \u6676\u7532\u91CD\u649E: "Crystal Slam",
    \u661F\u8F89\u5760\u51FB: "Starfall",
    \u57FA\u56E0\u5171\u9E23: "Gene Pulse",
    "\u5E38\u89C4\u6355\u98DF\u8005\uFF0C\u65E0\u989D\u5916\u707E\u5384\u673A\u5236\u3002": "Standard predator with no extra calamity.",
    "\u4E2D\u5C42\u5B88\u536B\uFF1A\u6BCF 2 \u56DE\u5408\u653B\u51FB +10%\u3002": "Mid-floor guardian: +10% ATK every 2 turns.",
    "\u5854\u9876\u9738\u4E3B\uFF1A\u6BCF 2 \u56DE\u5408\u6A2A\u626B\u5168\u961F\u3002": "Apex sovereign: AoE sweep every 2 turns.",
    "\u7CBE\u82F1\u5C42\uFF1A\u6BCF 2 \u56DE\u5408\u56DE\u590D 5% \u751F\u547D\u3002": "Elite floor: regenerates 5% HP every 2 turns.",
    // === 常见里程碑与阶段描述 ===
    \u521D\u6D89\u751F\u547D\u6C64: "First Soup Pull",
    \u539F\u6838\u89C9\u9192: "Prokaryotic Dawn",
    \u771F\u6838\u98DE\u8DC3: "Eukaryotic Leap",
    \u591A\u7EC6\u80DE\u96C6\u7ED3: "Multicellular Surge",
    \u5BD2\u6B66\u7EAA\u4E4B\u738B: "Cambrian Ruler",
    \u767B\u9646\u5148\u950B: "Landfall Pioneer",
    \u6587\u660E\u66D9\u5149: "Dawn of Civilization",
    \u661F\u9645\u5F81\u9014: "Interstellar Voyage",
    \u89E6\u53CA\u5947\u70B9: "Touch the Singularity",
    \u5168\u7269\u79CD\u5927\u5E08: "Master Collector",
    \u5B58\u6863\u7BA1\u7406: "Save Management",
    \u9636\u6BB5\u91CC\u7A0B\u7891: "Era Milestones",
    \u5168\u90E8\u9886\u53D6: "Claim All",
    \u53EF\u9886\u53D6: "Ready",
    \u6F14\u5316\u8DEF\u7EBF\u56FE: "Evolution Roadmap",
    \u4EC5\u9650\u5408\u6210: "Craft Only",
    \u5408\u6210\u914D\u65B9: "Recipe",
    \u4E0B\u6E38\u8FDB\u5316: "Evolves Into",
    \u4EA7\u51FA\u901F\u5EA6: "Output/s",
    \u62E5\u6709\u6570\u91CF: "Copies Owned",
    \u6700\u4F73\u53D8\u4F53: "Best Variant",
    \u4E2A\u4F53\u7279\u6027: "Trait",
    // === 从短词正则迁入 PHRASES 的多字词条（仅在长句之后执行） ===
    \u70ED\u5BC2\u589E\u538B: "Entropy surge",
    \u72C2\u66B4\u589E\u4F24: "Enrage",
    \u5168\u961F\u56DE\u590D: "Team heal",
    \u53EF\u91CD\u590D\u9009: "repeatable",
    \u5148\u901A\u8FC7: "Unlock via ",
    \u540E\u5F00\u653E: "",
    \u5DF2\u6536\u96C6: "Collected",
    \u5F53\u524D\u6301\u6709: "Owned",
    \u5269\u4F59: "Left",
    \u5B8C\u6210: "Done",
    \u6682\u65E0: "None",
    \u52A0\u8F7D\u4E2D: "Loading",
    \u9700\u8981: "Requires",
    \u6D88\u8017: "Cost",
    \u4EA7\u51FA: "Output",
    \u52A0\u6210: "Bonus",
    \u500D\u7387: "Mult",
    \u6982\u7387: "Odds",
    \u786E\u5B9A: "OK",
    \u63D0\u793A: "Tip",
    \u8BF4\u660E: "Info",
    \u5956\u52B1: "Reward",
    \u51B7\u5374: "CD",
    \u4ECA\u65E5: "Today",
    \u6BCF\u65E5: "Daily",
    \u6628\u5929: "Yesterday",
    \u597D\u53CB: "Friend",
    \u9080\u8BF7: "Invite",
    \u5206\u4EAB: "Share",
    \u5DF2\u590D\u5236: "Copied",
    \u590D\u5236: "Copy",
    \u5BFC\u51FA: "Export",
    \u5BFC\u5165: "Import",
    \u7C98\u8D34: "Paste",
    \u4FDD\u5B58: "Save",
    \u5220\u9664: "Delete",
    \u5F00\u542F: "Open",
    \u6D3E\u9063: "Expedition",
    \u4E0A\u9635: "Deploy",
    \u5F00\u59CB: "Start",
    \u7ED3\u675F: "End",
    \u4E0B\u4E00\u5C42: "Next Floor",
    \u9000\u51FA: "Sign Out",
    \u8D26\u53F7: "Account",
    \u7528\u6237\u540D: "Username",
    \u6635\u79F0: "Nickname",
    \u5BC6\u7801: "Password",
    \u5934\u50CF: "Avatar",
    \u5B58\u6863: "Save",
    \u5361\u5305: "Pack",
    \u5361\u724C: "Card",
    \u7269\u79CD: "Species",
    \u56FE\u9274: "Codex",
    \u8C31\u7CFB: "Affinity",
    \u7279\u6027: "Trait",
    \u53D8\u4F53: "Variant",
    \u9636\u6BB5: "Stage",
    \u65F6\u4EE3: "Era",
    \u7A00\u6709\u5EA6: "Rarity",
    \u914D\u65B9: "Recipe",
    \u6750\u6599: "Materials",
    \u8D44\u6E90: "Resources",
    \u5F97\u5206: "Score",
    \u6392\u540D: "Rank",
    "\u5012\u4E0B\uFF1A": "Down: ",
    "\u6280\u80FD\uFF1A": "Skills: ",
    // === 单字精确标签（仅 Layer 0 精确匹配，绝不参与子串替换） ===
    \u65E0: "None",
    \u662F: "Yes",
    \u5426: "No",
    \u5F20: "cards",
    \u679A: "badges",
    \u652F: "\xD7",
    \u5305: "packs",
    \u9636: "Stage",
    \u6B21: "\xD7",
    \u5C0F\u65F6: "h",
    \u5206\u949F: "m",
    \u79D2: "s"
  }, SENTENCE_REGEX_RULES = [
    ...EXTRA_SENTENCE_REGEX,
    [/(\d+)\s*张\s*\/\s*包/g, "$1 cards/pack"],
    [/展开全部\s*(\d+)\s*种资源/g, "Show all $1 resources"],
    [/催化原始汤\s*\+([\d.KMBT]+)\s*RNA/g, "Catalyze Soup +$1 RNA"],
    [/进度：\s*(\d+)\s*\/\s*(\d+)\s*包/g, "Progress: $1 / $2 packs"],
    [/打开\s*(\d+)\s*个演化卡包/g, "Open $1 evolution packs"],
    [/开启第\s*(\d+)\s*个演化卡包/g, "Open your #$1 evolution pack"],
    [/第\s*(\d+)\s*步：撕开免费的「原始汤卡包」/g, "Step $1: Tear open your free Primordial Soup Pack"],
    [/收集\s*(\d+)\s*种原始汤分子/g, "Collect $1 Soup molecules"],
    [/今日确定性种子排行榜（([^）]+)）/g, "Today's Verified Seed Board ($1)"],
    [/今日公平试炼卡池（([^）]+)）/g, "Today's 12-Card Fair Pool ($1)"],
    [/已解锁\s*(\d+)\s*\/\s*(\d+)/g, "$1 / $2 unlocked"],
    [/永久基因遗物\s*(\d+)\s*\/\s*8/g, "Relics $1/8"],
    [/诱变剂库存\s*(\d+)/g, "Mutagens $1"],
    [/最高爬塔第\s*(\d+)\s*\/\s*10\s*层/g, "Best Tower Floor $1/10"],
    [/成就徽章\s*(\d+)\s*\/\s*12/g, "Badges $1/12"],
    [/第\s*(\d+)\s*层\s*·\s*/g, "Floor $1 \xB7 "],
    [/(\d+)\s*回合内击败/g, "Defeat in $1 turns"],
    [/第\s*(\d+)\s*回合击败「([^」]+)」/g, "Defeated $2 on Turn $1"],
    [/遭遇「([^」]+)」/g, "Encountered $1"],
    [/我方齐射造成\s*(\d+)\s*伤害/g, "Squad dealt $1 DMG"],
    [/全队承受\s*(\d+)\s*伤害/g, "Squad took $1 DMG"],
    [/战斗胜利！/g, "Victory! "],
    [/挑战失利/g, "Defeat"],
    [/（生命\s*(\d+)\s*\/\s*攻击\s*(\d+)）/g, " (HP $1 / ATK $2)"],
    [/幸存\s*(\d+)\s*\/\s*(\d+)\s*名队员/g, "$1/$2 survived"],
    [/暴击\s*×(\d+)/g, "Crit \xD7$1"],
    [/回复\s*\+(\d+)/g, "Heal +$1"],
    [/谱系克制激活（伤害\s*×([\d.]+)）/g, "Counter active (\xD7$1 DMG)"],
    [/灾厄词缀\s*×(\d+)/g, "Affixes \xD7$1"],
    [/开战护盾\s*\+(\d+)/g, "Start Shield +$1"],
    [/每\s*(\d+)\s*小时免费一包/g, "1 free pack every $1h"],
    [/还需\s*(\d+)\s*张/g, "Need $1 more"],
    [/缺\s*(\d+)\s*张/g, "Missing $1"],
    [/可合成\s*(\d+)\s*种/g, "$1 craftable"],
    [/已收集\s*(\d+)\s*\/\s*(\d+)/g, "Collected $1/$2"],
    [/再开\s*(\d+)\s*包必出/g, "$1 packs to pity"],
    [/距离保底还剩\s*(\d+)\s*包/g, "$1 packs until pity"],
    [/×\s*(\d+)\s*包/g, "\xD7$1 packs"],
    [/（当前攻\s*(\d+)）/g, "(ATK $1)"],
    [/遭受反伤\s*(\d+)/g, "Reflected $1"],
    [/遭反伤\s*(\d+)/g, "Reflected $1"],
    [/反伤\s*(\d+)/g, "Refl $1"],
    [/再生\s*\+(\d+)/g, "Regen +$1"],
    [/触发极寒封冻（下回合攻\s*-25%）/g, "Frozen (-25% ATK next turn)"],
    [/释放灾厄横扫！/g, "unleashes AoE calamity! "],
    [/伽马暴穿透重击「([^」]+)」，造成\s*(\d+)\s*伤害/g, "Gamma burst pierced $1 for $2 DMG"],
    [/攻击「([^」]+)」造成\s*(\d+)\s*伤害/g, "hit $1 for $2 DMG"],
    [/希克苏鲁伯撞击！全队共承受\s*(\d+)\s*点开场冲击伤害/g, "Meteor impact dealt $1 opening AoE DMG"],
    [/每日词缀「疾风突袭」！开场全队额外承受\s*(\d+)\s*点冲击伤害/g, "Swift Storm dealt $1 opening shock DMG"],
    [/（敌方剩余\s*(\d+)\s*\/\s*(\d+)\s*生命），可强化卡牌或调整克制谱系后再战/g, "(Enemy $1/$2 HP left) \u2014 upgrade cards or counter affinity"],
    [/已倒下！/g, " knocked out!"],
    [/·\s*已领奖/g, "\xB7 Claimed"]
  ], UNIT_AND_FALLBACK_REGEX_RULES = [
    [/生命\s*(\d+)/g, "HP $1"],
    [/攻击\s*(\d+)/g, "ATK $1"],
    [/(\d+)\s*秒后/g, "in $1s"],
    [/(\d+)\s*秒/g, "$1s"],
    [/(\d+)\s*分钟/g, "$1m"],
    [/(\d+)\s*小时/g, "$1h"],
    [/第\s*(\d+)\s*阶/g, "Stage $1"],
    [/(\d+)\s*阶/g, "S$1"],
    [/(\d+)\s*枚/g, "$1"],
    [/(\d+)\s*种/g, "$1"],
    [/(\d+)\s*张/g, "$1"],
    [/第\s*(\d+)\s*名/g, "#$1"],
    [/第/g, "#"],
    [/名/g, ""],
    [/：/g, ": "],
    [/，/g, ", "],
    [/。/g, "."],
    [/；/g, "; "],
    [/（/g, " ("],
    [/）/g, ")"],
    [/「/g, '"'],
    [/」/g, '"'],
    [/、/g, ", "]
  ];
  function initI18n(cardsData2, lang = null) {
    currentLang = lang || detectLang(), trCache.clear(), typeof document < "u" && document.documentElement && (document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en"), cardNameMap = /* @__PURE__ */ new Map();
    let dict = { ...PHRASES, ...EXTRA_PHRASES };
    if (cardsData2?.cards)
      for (let c of cardsData2.cards)
        c.zh && c.name && (dict[c.zh] = c.name, cardNameMap.set(c.zh, c.name));
    return exactMap = new Map(Object.entries(dict)), phraseEntries = Object.entries(dict).filter(([zh]) => zh.length >= 2).sort((a, b) => b[0].length - a[0].length), currentLang;
  }
  function getLang() {
    return currentLang;
  }
  function setLang(lang) {
    currentLang = lang === "zh" ? "zh" : "en", trCache.clear();
    try {
      localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    } catch {
    }
    typeof document < "u" && document.documentElement && (document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en");
  }
  function tr(text) {
    if (currentLang !== "en" || text == null) return String(text ?? "");
    let raw = String(text);
    if (!/[\u4e00-\u9fff]/.test(raw)) return raw;
    if (trCache.has(raw)) return trCache.get(raw);
    let out = raw, wsMatch = out.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (wsMatch && exactMap.has(wsMatch[2])) {
      let exactRes = wsMatch[1] + exactMap.get(wsMatch[2]) + wsMatch[3];
      return cacheTr(raw, exactRes), exactRes;
    }
    for (let [re, rep] of SENTENCE_REGEX_RULES)
      re.test(out) && (re.lastIndex = 0, out = out.replace(re, rep));
    if (/[\u4e00-\u9fff]/.test(out))
      for (let [zh, en] of phraseEntries)
        out.includes(zh) && (out = out.split(zh).join(en));
    if (/[\u4e00-\u9fff]/.test(out))
      for (let [re, rep] of UNIT_AND_FALLBACK_REGEX_RULES)
        re.test(out) && (re.lastIndex = 0, out = out.replace(re, rep));
    out = out.replace(/：/g, ": ").replace(/，/g, ", ").replace(/。/g, ". ").replace(/；/g, "; ").replace(/！/g, "! ").replace(/（/g, " (").replace(/）/g, ")").replace(/「/g, '"').replace(/」/g, '"').replace(/、/g, ", ").replace(/\s{2,}/g, " ").replace(/\s+([,.;:!?])/g, "$1").replace(/\(\s+/g, "(").replace(/\s+\)/g, ")");
    let leadWs = wsMatch ? wsMatch[1] : "", trailWs = wsMatch ? wsMatch[3] : "", finalRes = leadWs + out.trim() + trailWs;
    return cacheTr(raw, finalRes), finalRes;
  }
  function cacheTr(raw, val) {
    if (trCache.size >= 6e3) {
      let n = 0;
      for (let k of trCache.keys())
        if (trCache.delete(k), ++n >= 3e3) break;
    }
    trCache.set(raw, val);
  }
  function translateShareText(shareLink, inviteCode, discoveredCount = 0) {
    return currentLang === "zh" ? [
      "\u{1F9EA}\u300A\u8FDB\u5316\u5361\u5305 Evolve Cards\u300B\u2014 \u4ECE\u539F\u59CB\u6C64\u5316\u5B66\u5206\u5B50\u4E00\u8DEF\u5408\u6210\u5230\u5B87\u5B99\u5947\u70B9\uFF01",
      `${discoveredCount > 0 ? `\u6211\u5DF2\u6536\u96C6 ${discoveredCount}/122 \u79CD\u6F14\u5316\u7269\u79CD` : "\u6211\u521A\u5F00\u59CB\u73A9\u8FD9\u6B3E\u8D85\u4E0A\u5934\u7684\u5361\u724C\u6F14\u5316\u6E38\u620F"}\uFF0C\u6765\u4E00\u8D77\u6495\u5361\u5305\u3001\u6253\u5927\u706D\u7EDD Boss \u722C\u5854\uFF01`,
      "\u{1F381} \u7528\u6211\u7684\u4E13\u5C5E\u94FE\u63A5\u6253\u5F00\u5373\u9886\uFF1A\u539F\u59CB\u6C64\u5361\u5305\u5238 \xD72 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD71 + 150 RNA",
      `\u9080\u8BF7\u7801\uFF1A${inviteCode}`,
      `\u76F4\u8FBE\u94FE\u63A5\uFF1A${shareLink}`
    ].join(`
`) : [
      "\u{1F9EA} Card Evolution Game \u2014 Evolve from primordial soup molecules to the cosmic singularity!",
      `${discoveredCount > 0 ? `I have discovered ${discoveredCount}/122 species` : "I just started this cosmic card evolution game"}. Tear open packs, build ecosystem synergies, and climb Extinction Trials!`,
      "\u{1F381} Open via my link for: Soup Pack Ticket \xD72 + Primal Mutagen \xD71 + 150 RNA",
      `Invite Code: ${inviteCode}`,
      `Play now: ${shareLink}`
    ].join(`
`);
  }
  function isProtectedFromI18n(node) {
    let el = node?.nodeType === 1 ? node : node?.parentElement;
    return !!(el && typeof el.closest == "function" && el.closest("#btnLang, [data-no-i18n]"));
  }
  function translateTreeToEn(root) {
    if (currentLang !== "en" || !root || isProtectedFromI18n(root)) return;
    let mayHaveProtected = typeof root.querySelector == "function" && !!root.querySelector("#btnLang, [data-no-i18n]"), walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), node;
    for (; node = walker.nextNode(); ) {
      if (mayHaveProtected && isProtectedFromI18n(node)) continue;
      let val = node.nodeValue;
      if (val && /[\u4e00-\u9fff]/.test(val)) {
        let parentTag = node.parentNode?.nodeName;
        if (parentTag === "SCRIPT" || parentTag === "STYLE") continue;
        let next = tr(val);
        next !== val && (node.nodeValue = next);
      }
    }
    (root.querySelectorAll ? root.querySelectorAll("[title], [placeholder], [aria-label]") : []).forEach((el) => {
      if (!isProtectedFromI18n(el))
        for (let attr of ["title", "placeholder", "aria-label"]) {
          let val = el.getAttribute(attr);
          val && /[\u4e00-\u9fff]/.test(val) && el.setAttribute(attr, tr(val));
        }
    });
  }
  var i18nObserver = null;
  function startI18nObserver(root = document.body) {
    i18nObserver && i18nObserver.disconnect(), !(currentLang !== "en" || !root || typeof MutationObserver > "u") && (translateTreeToEn(root), i18nObserver = new MutationObserver((mutations) => {
      if (currentLang === "en")
        for (let m of mutations)
          if (m.type === "characterData") {
            let val = m.target.nodeValue;
            if (!val || !/[\u4e00-\u9fff]/.test(val) || isProtectedFromI18n(m.target)) continue;
            let next = tr(val);
            next !== val && (m.target.nodeValue = next);
          } else m.type === "childList" && m.addedNodes.forEach((n) => {
            if (!isProtectedFromI18n(n)) {
              if (n.nodeType === 1) translateTreeToEn(n);
              else if (n.nodeType === 3 && n.nodeValue && /[\u4e00-\u9fff]/.test(n.nodeValue)) {
                let next = tr(n.nodeValue);
                next !== n.nodeValue && (n.nodeValue = next);
              }
            }
          });
    }), i18nObserver.observe(root, { childList: !0, subtree: !0, characterData: !0 }));
  }

  // app.js
  var PACK_META = {
    soup: { icon: "\u{1F9EA}", color: "#9aa3ad", desc: "\u751F\u547D\u8BDE\u751F\u524D\u7684\u539F\u59CB\u5316\u5B66\u6C64\uFF0C\u6BCF 4 \u5C0F\u65F6\u53EF\u514D\u8D39\u9886\u53D6 1 \u5305" },
    prokaryote: { icon: "\u{1F9A0}", color: "#4caf50", desc: "\u5355\u7EC6\u80DE\u539F\u6838\u65F6\u4EE3\u7206\u53D1\uFF0C\u66F4\u5BB9\u6613\u5F00\u51FA R / SR \u7269\u79CD" },
    eukaryote: { icon: "\u{1F52C}", color: "#2196f3", desc: "\u771F\u6838\u751F\u547D\u4E0E\u7EC6\u80DE\u5668\u9769\u547D\uFF0C\u672B\u5F20\u4FDD\u5E95\u81F3\u5C11 R \u7EA7" },
    multicell: { icon: "\u{1F419}", color: "#9c27b0", desc: "\u591A\u7EC6\u80DE\u534F\u540C\u6F14\u5316\uFF0C\u672B\u5F20\u4FDD\u5E95\u81F3\u5C11 SR \u7EA7\uFF0C\u5076\u73B0 LR \u795E\u8BDD" },
    cambrian: { icon: "\u{1F990}", color: "#ff9800", desc: "\u5BD2\u6B66\u7EAA\u751F\u547D\u5927\u7206\u53D1\uFF0C\u672B\u5F20\u81F3\u5C11 SSR\uFF0C30 \u5305\u5FC5\u51FA LR\uFF01" }
  }, THEME_KEY = "evolve_cards_theme_v1", TEXT_MODE_KEY = "evolve_cards_text_mode_v1", BATTLE_SPEED_KEY = "evolve_cards_battle_speed_v1", ANN_DISMISSED_KEY = "evolve_cards_ann_dismissed_v1", isTextMode2 = () => document.documentElement.dataset.textMode === "1";
  function readBattleSpeed() {
    try {
      let raw = localStorage.getItem(BATTLE_SPEED_KEY);
      if (raw === "0" || raw === "1" || raw === "2" || raw === "4") return Number(raw);
    } catch {
    }
    return 1;
  }
  function setBattleSpeed(spd) {
    let valid = spd === 0 || spd === 1 || spd === 2 || spd === 4 ? spd : 1;
    ui.battleSpeed = valid;
    try {
      localStorage.setItem(BATTLE_SPEED_KEY, String(valid));
    } catch {
    }
    document.querySelectorAll("[data-set-battle-speed]").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.setBattleSpeed) === valid);
    });
  }
  function renderBattleSpeedBarHtml() {
    let spd = ui.battleSpeed, isEn = getLang() === "en";
    return `
    <div class="battle-speed-bar" data-no-i18n="1">
      <span class="battle-speed-label">${isEn ? "\u23E9 Battle Speed:" : "\u23E9 \u6218\u6597\u901F\u5EA6\uFF1A"}</span>
      <div class="battle-speed-pills">
        ${[
      [1, "1\xD7"],
      [2, "2\xD7"],
      [4, "4\xD7"],
      [0, isEn ? "Instant" : "\u77AC\u95F4"]
    ].map(([v, lbl]) => `<button type="button" class="pill ${spd === v ? "active" : ""}" data-set-battle-speed="${v}">${lbl}</button>`).join("")}
      </div>
    </div>
  `;
  }
  function bindBattleSpeedControls(container) {
    container && container.querySelectorAll("[data-set-battle-speed]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), setBattleSpeed(Number(btn.dataset.setBattleSpeed));
      };
    });
  }
  var AFF_COLORS = {
    verdant: "#34d399",
    spark: "#facc15",
    tide: "#38bdf8",
    ember: "#fb7185",
    stone: "#c084fc",
    astral: "#a5b4fc"
  };
  var ui = {
    tab: "packs",
    showAllRes: !1,
    soupFreeReady: !1,
    evolveStage: "all",
    evolveOnlyReady: !1,
    codexStage: "all",
    codexAff: "all",
    codexOwn: "all",
    codexSort: "stage",
    codexSearch: "",
    roadmapFocusStage: null,
    stageSession: null,
    // { type: 'pack'|'x10'|'evolve', ... }
    accountMode: "login",
    // 'login'|'register'|'sync'
    selectedAvatar: "\u{1F9EA}",
    trialsSub: "boss",
    // 'boss'|'tower'|'daily'|'ranks'|'badges'
    statsSub: "overview",
    // 'overview'|'research'|'prestige'
    researchBranch: "all",
    dailySquad: [],
    tutorialModal: { open: !1, tab: "quickstart", slide: 0 },
    lastTutKey: "",
    lastMetricsRev: -1,
    metricsTick: 0,
    battleSpeed: readBattleSpeed(),
    rankBoard: "score",
    rankCache: {},
    rankLoading: !1,
    lastRankSyncAt: 0,
    dailySquadDate: "",
    pendingRefCode: "",
    globalBoard: null,
    globalBoardDate: "",
    serverRef: null,
    lastCloudSaveMs: 0,
    lastCloudSaveSig: "",
    lastCloudPullMs: 0,
    hiddenAtMs: 0,
    confirmOpen: !1,
    announcement: null,
    googleAuth: { available: !1, member: null, loginUrl: "" },
    gateAlert: "",
    loopTimer: null,
    dirtyCloudTimer: null,
    saveTampered: !1,
    serverOpQueue: Promise.resolve(),
    pendingCatalyze: 0,
    pendingMutagen: void 0,
    pendingBoard: null,
    pendingSquad: null,
    pendingPrefs: null,
    flushTimer: null,
    boardFlushTimer: null,
    squadFlushTimer: null,
    refBootTimer: null,
    lastServerOpOkMs: 0,
    packBuyBtns: [],
    evoCardRefs: [],
    clientOptGen: 0,
    packOpeningBusy: !1
  }, battleReplayTimer = null, cardsData = null, accountMgr = null, engine = null, tearHandle = null;
  function destroyTear() {
    tearHandle && (tearHandle.destroy(), tearHandle = null);
  }
  function openConfirmModal({
    title = "\u8BF7\u786E\u8BA4\u64CD\u4F5C",
    message = "",
    details = [],
    confirmText = "\u786E\u8BA4\u7EE7\u7EED",
    cancelText = "\u53D6\u6D88",
    danger = !1
  } = {}) {
    return ui.confirmOpen ? Promise.resolve(!1) : (ui.confirmOpen = !0, new Promise((resolve) => {
      let overlay = document.getElementById("confirmOverlay");
      overlay || (overlay = document.createElement("div"), overlay.id = "confirmOverlay", overlay.className = "confirm-overlay", document.body.appendChild(overlay));
      let detailHtml = Array.isArray(details) && details.length ? `<ul class="confirm-list">${details.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}</ul>` : "";
      overlay.innerHTML = `
      <div class="confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="confirmTitle">
        <div class="confirm-title" id="confirmTitle">${escapeHtml(title)}</div>
        ${message ? `<div class="confirm-msg">${escapeHtml(message)}</div>` : ""}
        ${detailHtml}
        <div class="confirm-actions">
          <button type="button" class="ghost" id="btnConfirmCancel">${escapeHtml(cancelText)}</button>
          <button type="button" class="${danger ? "danger" : "primary"}" id="btnConfirmOk">${escapeHtml(confirmText)}</button>
        </div>
      </div>
    `, overlay.classList.remove("hidden");
      let done = !1, finish = (result) => {
        done || (done = !0, window.removeEventListener("keydown", onKey, !0), overlay.classList.add("hidden"), overlay.innerHTML = "", ui.confirmOpen = !1, resolve(!!result));
      }, onKey = (e) => {
        e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), finish(!1));
      };
      window.addEventListener("keydown", onKey, !0), overlay.onclick = (e) => {
        e.target === overlay && finish(!1);
      };
      let btnCancel = overlay.querySelector("#btnConfirmCancel"), btnOk = overlay.querySelector("#btnConfirmOk");
      btnCancel && (btnCancel.onclick = () => finish(!1), setTimeout(() => {
        try {
          btnCancel.focus();
        } catch {
        }
      }, 10)), btnOk && (btnOk.onclick = () => finish(!0));
    }));
  }
  function getOpenAgainSpec(packId) {
    let pack = engine.packById[packId];
    if (!pack) return { canAgain: !1, useTicket: !1, useFree: !1, label: "" };
    let tickets = engine.getTicketCount(packId);
    if (tickets > 0)
      return { canAgain: !0, useTicket: !0, useFree: !1, label: `\u{1F39F}\uFE0F \u7528\u5238\u518D\u6765\u4E00\u5305 (${tickets})` };
    if (pack.free_every_hours && engine.getFreePackCooldownMs(packId) === 0)
      return { canAgain: !0, useTicket: !1, useFree: !0, label: "\u514D\u8D39\u518D\u6765\u4E00\u5305" };
    let effCost = engine.getPackEffectiveCost(packId, 1), daily = engine.getPackDailyInfo(packId), costEntry = Object.entries(effCost)[0], canAgain = engine.isPackUnlocked(packId) && engine.canAffordCost(effCost, 1), multTag = daily.escalated ? ` \xB7 \u4ECA\u65E5${daily.mult.toFixed(2).replace(/\.00$/, "")}\xD7` : "";
    return {
      canAgain,
      useTicket: !1,
      useFree: !1,
      effCost,
      daily,
      label: `\u518D\u6765\u4E00\u5305 (${fmtNum(costEntry[1])} ${engine.resById[costEntry[0]].zh}${multTag})`
    };
  }
  function escapeHtml(s) {
    return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function artUrl(cardOrId) {
    let isObj = !!(cardOrId && typeof cardOrId == "object"), id = String(isObj ? cardOrId.id || "" : cardOrId || ""), src = (isObj ? cardOrId.art : null) || engine?.cardById?.[id]?.art || "";
    return src && (src.startsWith("/") || src.startsWith("https://")) ? src : `art-webp/${id}.webp`;
  }
  function imgTag(card, { eager = !1, alt = "" } = {}) {
    if (isTextMode2()) return "";
    let src = artUrl(card), label = getLang() === "en" && card.name || card.zh, safeAlt = escapeHtml(alt || label), isRemote = src.startsWith("/") || src.startsWith("https://"), dims = card.w && card.h ? `width="${card.w}" height="${card.h}"` : 'width="640" height="700"', fallbackAttr = isRemote ? "" : ` onerror="this.onerror=null;this.src='art/${card.id}.png'"`;
    return '<img src="' + src + '" alt="' + safeAlt + '" ' + dims + ' decoding="async" ' + (eager ? "" : 'loading="lazy"') + fallbackAttr + ">";
  }
  var artPreloadCache = /* @__PURE__ */ new Map();
  function preloadCardArt(cards) {
    if (!(isTextMode2() || typeof Image > "u"))
      for (let card of cards) {
        if (!card) continue;
        let src = artUrl(card);
        if (artPreloadCache.has(src)) continue;
        let im = new Image();
        im.decoding = "async", im.src = src, typeof im.decode == "function" && im.decode().catch(() => {
        }), artPreloadCache.set(src, im), artPreloadCache.size > 160 && artPreloadCache.delete(artPreloadCache.keys().next().value);
      }
  }
  function formatRewardText(reward) {
    return Object.entries(reward).map(([k, v]) => `+${fmtNum(v)} ${engine.resById[k]?.zh || k}`).join(" \xB7 ");
  }
  function getCardSourceHint(card) {
    let packs = engine.data.packs.filter((p) => p.odds[card.rarity]).map((p) => p.zh);
    return packs.length ? packs.length > 2 ? `${packs[0]} / ${packs[1]}` : packs.join(" / ") : `\u9700 ${card.stage} \u9636\u5408\u6210`;
  }
  function getPackPeekColor(pulls) {
    if (!pulls || !pulls.length) return "#fde68a";
    let best = [...pulls].sort((a, b) => {
      let vb = VARIANT_ORDER.indexOf(b.variant) - VARIANT_ORDER.indexOf(a.variant);
      return vb !== 0 ? vb : b.card.stage - a.card.stage;
    })[0];
    return best.variant === "primal" ? "#fbbf24" : best.variant === "mutant" ? "#c084fc" : best.variant === "shiny" ? "#38bdf8" : best.card.color || "#fde68a";
  }
  function toast(msg, tone = "") {
    let wrap = document.getElementById("toastWrap");
    if (!wrap) return;
    let el = document.createElement("div");
    el.className = `toast ${tone}`, el.textContent = tr(msg), wrap.appendChild(el), setTimeout(() => {
      el.style.opacity = "0", el.style.transition = "opacity 0.25s ease", setTimeout(() => el.remove(), 260);
    }, 2800);
  }
  function saveProgressScore(st) {
    if (!st || typeof st != "object") return 0;
    let disc = 0, copies = 0;
    if (st.cards && typeof st.cards == "object")
      for (let e of Object.values(st.cards))
        !e || typeof e != "object" || ((e.discovered || e.normal || e.shiny || e.mutant || e.primal) && disc++, copies += (Number(e.normal) || 0) + (Number(e.shiny) || 0) + (Number(e.mutant) || 0) + (Number(e.primal) || 0));
    let packs = Number(st.stats?.packsOpened ?? st.totalPacks ?? 0) || 0, evolved = Number(st.stats?.evolutions ?? st.totalEvolved ?? 0) || 0, prestige = Number(st.prestige?.count || 0) || 0, relics = Array.isArray(st.relics) ? st.relics.length : 0, resLevels = st.research?.levels && typeof st.research.levels == "object" ? Object.values(st.research.levels).reduce((s, v) => s + (Number(v) || 0), 0) : 0, starsAdded = st.stars && typeof st.stars == "object" ? Object.values(st.stars).reduce((s, v) => s + Math.max(0, (Number(v) || 1) - 1), 0) : 0, maskBits = 0;
    if (typeof st.codexMask == "string")
      for (let i = 0; i < st.codexMask.length; i++) {
        let n = parseInt(st.codexMask[i], 16) || 0;
        for (; n; )
          maskBits += n & 1, n >>= 1;
      }
    return prestige * 5e5 + maskBits * 400 + resLevels * 300 + starsAdded * 200 + relics * 500 + disc * 100 + evolved * 25 + packs * 10 + Math.min(copies, 1e5);
  }
  function getCloudSaveSig(st) {
    if (!st || typeof st != "object") return "";
    let disc = st.cards ? Object.keys(st.cards).length : 0, packs = Number(st.stats?.packsOpened || 0), evolved = Number(st.stats?.evolutions || 0), prestige = Number(st.prestige?.count || 0), resLv = st.research?.levels ? Object.values(st.research.levels).reduce((s, v) => s + (Number(v) || 0), 0) : 0, stars = st.cardStars ? Object.values(st.cardStars).reduce((s, v) => s + (Number(v) || 1), 0) : 0, rnaB = Math.floor((Number(st.res?.rna) || 0) / 50);
    return `${packs}|${evolved}|${disc}|${prestige}|${resLv}|${stars}|${rnaB}`;
  }
  function isServerAuthMode() {
    return !!(hasAccountCloud() && accountMgr?.isCloudLoggedIn());
  }
  function enqueueServerOp(fn) {
    let run = ui.serverOpQueue.then(fn, fn);
    return ui.serverOpQueue = run.then(() => {
    }, () => {
    }), run;
  }
  function peekPendingOps() {
    ui.flushTimer && (clearTimeout(ui.flushTimer), ui.flushTimer = null), ui.boardFlushTimer && (clearTimeout(ui.boardFlushTimer), ui.boardFlushTimer = null);
    let ops = [], snap = {
      boardRef: ui.pendingBoard || null,
      hasMut: ui.pendingMutagen !== void 0,
      mutGen: ui.pendingMutagenGen || 0,
      prefsRef: ui.pendingPrefs || null,
      catN: 0,
      mutIdx: -1,
      boardIdx: -1,
      prefsIdx: -1
    };
    if (ui.pendingCatalyze > 0) {
      let n = Math.min(40, ui.pendingCatalyze);
      ui.pendingCatalyze = Math.max(0, ui.pendingCatalyze - n), snap.catN = n, ops.push({ op: "catalyze", n });
    }
    return snap.hasMut && (snap.mutIdx = ops.length, ops.push({ op: "set_active_mutagen", id: ui.pendingMutagen })), snap.boardRef && (snap.boardIdx = ops.length, ops.push({ op: "set_board", cardIds: [...snap.boardRef.cardIds], activePreset: snap.boardRef.activePreset })), snap.prefsRef && Object.keys(snap.prefsRef).length > 0 ? (snap.prefsIdx = ops.length, ops.push({ op: "set_pref", ...snap.prefsRef })) : snap.prefsRef = null, { ops, snap };
  }
  function ackPendingOps(snap, res = null) {
    if (!snap) return;
    let r = Array.isArray(res?.results) ? res.results : null, okAt = (idx) => !r || idx < 0 || r[idx]?.ok !== !1;
    snap.boardRef && ui.pendingBoard === snap.boardRef && okAt(snap.boardIdx) && (ui.pendingBoard = null), snap.hasMut && (ui.pendingMutagenGen || 0) === snap.mutGen && okAt(snap.mutIdx) && (ui.pendingMutagen = void 0), snap.prefsRef && ui.pendingPrefs === snap.prefsRef && okAt(snap.prefsIdx) && (ui.pendingPrefs = null);
  }
  function restorePendingCatalyze(snap, err) {
    if (!snap?.catN || err?.ambiguous) return;
    let msg = String(err?.message || "");
    (msg === "concurrent_op" || msg === "save_write_failed" || msg === "save_too_large" || msg === "save_corrupt" || err?.beforeFetch) && (ui.pendingCatalyze = Math.min(40, (ui.pendingCatalyze || 0) + snap.catN));
  }
  function scheduleFlushBatch(delayMs = 4e3) {
    ui.flushTimer && clearTimeout(ui.flushTimer), ui.flushTimer = setTimeout(() => {
      ui.flushTimer = null, flushPendingBatch().catch(() => {
      });
    }, delayMs);
  }
  function scheduleBoardFlush(delayMs = 1500) {
    ui.boardFlushTimer && clearTimeout(ui.boardFlushTimer), ui.boardFlushTimer = setTimeout(() => {
      ui.boardFlushTimer = null, flushPendingBatch().catch(() => {
      });
    }, delayMs);
  }
  function scheduleSquadFlush(delayMs = 1500) {
    ui.squadFlushTimer && clearTimeout(ui.squadFlushTimer), ui.squadFlushTimer = setTimeout(() => {
      ui.squadFlushTimer = null, flushSquadPending().catch(() => {
      });
    }, delayMs);
  }
  function queueOptimisticBoard() {
    !isServerAuthMode() || !engine || (ui.clientOptGen += 1, ui.pendingBoard = {
      cardIds: [...engine.state.board || []],
      activePreset: Number(engine.state.activePreset) || 0
    }, scheduleBoardFlush(1500));
  }
  function queueOptimisticMutagen(nextId) {
    isServerAuthMode() && (ui.clientOptGen += 1, ui.pendingMutagenGen = (ui.pendingMutagenGen || 0) + 1, ui.pendingMutagen = nextId ?? null, scheduleBoardFlush(1e3));
  }
  function queueOptimisticSquad() {
    !isServerAuthMode() || !engine || (ui.clientOptGen += 1, ui.pendingSquad = {
      cardIds: [...engine.state.squad || []]
    }, scheduleSquadFlush(1500));
  }
  function applyDirtyOverlays(serverState) {
    if (!serverState || typeof serverState != "object" || !(ui.pendingBoard || ui.pendingMutagen !== void 0 || ui.pendingSquad || ui.pendingPrefs)) return serverState;
    let merged = { ...serverState }, ownedOk = (id) => {
      let c = merged.cards?.[id];
      return !!(c && (c.normal || 0) + (c.shiny || 0) + (c.mutant || 0) + (c.primal || 0) > 0);
    };
    if (ui.pendingBoard) {
      let filtered = ui.pendingBoard.cardIds.filter(ownedOk), pIdx = Math.max(0, Math.min(2, Number(ui.pendingBoard.activePreset) || 0));
      merged.board = filtered, merged.activePreset = pIdx;
      let nextPresets = Array.isArray(merged.presets) && merged.presets.length === 3 ? merged.presets.map((p) => Array.isArray(p) ? [...p] : []) : [[], [], []];
      nextPresets[pIdx] = [...filtered], merged.presets = nextPresets;
    }
    if (ui.pendingMutagen !== void 0) {
      let mid = ui.pendingMutagen;
      merged.activeMutagen = mid && (merged.mutagens?.[mid] || 0) > 0 ? mid : null;
    }
    if (ui.pendingSquad && (merged.squad = ui.pendingSquad.cardIds.filter(ownedOk)), ui.pendingPrefs) {
      let p = ui.pendingPrefs;
      typeof p.sound == "boolean" && (merged.sound = p.sound), merged.tutorial = { ...merged.tutorial || {} }, p.welcomeSeen === !0 && (merged.tutorial.welcomeSeen = !0), p.roadmapVisited === !0 && (merged.tutorial.roadmapVisited = !0), p.ecoVisited === !0 && (merged.tutorial.ecoVisited = !0), typeof p.minimized == "boolean" && (merged.tutorial.minimized = p.minimized), typeof p.dismissed == "boolean" && (merged.tutorial.dismissed = p.dismissed), p.tabTip && typeof p.tabTip == "object" && (merged.tutorial.collapsedTips = { ...merged.tutorial.collapsedTips || {}, ...p.tabTip });
    }
    return merged;
  }
  async function withBusyButton(btn, fn) {
    if (btn && btn.dataset?.busy === "1") return;
    let prevDisabled = btn ? !!btn.disabled : !1;
    btn && (btn.dataset.busy = "1", btn.disabled = !0, btn.classList.add("btn-busy"));
    try {
      return await fn();
    } finally {
      btn && (delete btn.dataset.busy, btn.classList.remove("btn-busy"), btn.disabled = prevDisabled);
    }
  }
  function queueServerCatalyze(n = 1) {
    isServerAuthMode() && (ui.pendingCatalyze = Math.min(40, (ui.pendingCatalyze || 0) + Math.max(1, Math.floor(Number(n) || 1))), scheduleFlushBatch(4e3));
  }
  function queueServerPref(patch) {
    if (!isServerAuthMode() || !patch || typeof patch != "object") return;
    ui.clientOptGen += 1;
    let cur = ui.pendingPrefs ? { ...ui.pendingPrefs } : {};
    for (let [k, v] of Object.entries(patch))
      k === "tabTip" && v && typeof v == "object" ? cur.tabTip = { ...cur.tabTip || {}, ...v } : cur[k] = v;
    ui.pendingPrefs = cur, scheduleFlushBatch(1e4);
  }
  async function runServerOp(apiFn, payload, { isSync = !1, onAck = null } = {}) {
    let token = accountMgr?.getSessionToken?.() || "";
    if (!token) {
      exitToAuthGate("\u767B\u5F55\u72B6\u6001\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55");
      let e = new Error("\u767B\u5F55\u72B6\u6001\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55");
      throw e.beforeFetch = !0, e;
    }
    let res = await apiFn({ ...payload, token });
    for (let delay of [260, 520]) {
      if (res?.error !== "concurrent_op") break;
      await new Promise((r) => setTimeout(r, delay)), res = await apiFn({ ...payload, token });
    }
    let authErr = accountMgr?.handleServerAuthError?.(res);
    if (authErr) {
      let msg = authErr.seasonReset ? "S1 \u65B0\u8D5B\u5B63\u5DF2\u5F00\u542F\uFF0C\u8BF7\u5237\u65B0\u5E76\u91CD\u65B0\u767B\u5F55" : authErr.replaced ? "\u8BE5\u8D26\u53F7\u5DF2\u5728\u5176\u4ED6\u8BBE\u5907\u767B\u5F55\uFF0C\u5F53\u524D\u8BBE\u5907\u5DF2\u4E0B\u7EBF" : "\u767B\u5F55\u72B6\u6001\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u4E91\u7AEF\u8D26\u53F7";
      throw engine && exitToAuthGate(msg), new Error(msg);
    }
    if (res?.ok) {
      if (ui.lastServerOpOkMs = Date.now(), typeof onAck == "function" && onAck(res), res.unchanged && !res.state)
        return accountMgr?.updateCloudRev?.(res.rev, res.serverNow), res;
      res.state && engine && (engine.hydrateFromServer(applyDirtyOverlays(res.state), res.serverNow), accountMgr?.updateCloudRev?.(res.rev, res.serverNow));
    }
    if (!res?.ok) {
      !isSync && !res?.networkError && !res?.offline && res?.error !== "offline" && res?.error !== "save_corrupt" && enqueueServerOp(() => runServerOp(callGameCore, { ops: [{ op: "sync" }] }, { isSync: !0 })).then(() => {
        engine && (renderCurrentTab(), updateLiveMetrics({ full: !0 }));
      }).catch(() => {
      });
      let err = new Error(res?.error || "\u670D\u52A1\u7AEF\u64CD\u4F5C\u5931\u8D25");
      throw err.ambiguous = !!res?.ambiguous, err;
    }
    return res;
  }
  function flushPendingBatch() {
    return isServerAuthMode() ? enqueueServerOp(async () => {
      let { ops, snap } = peekPendingOps();
      if (!ops.length) return null;
      try {
        let res = await runServerOp(callGameCore, { ops }, { isSync: !0, onAck: (r) => ackPendingOps(snap, r) });
        return engine && updateLiveMetrics({ full: !1 }), res;
      } catch (err) {
        return restorePendingCatalyze(snap, err), engine && isServerAuthMode() && (ui.pendingBoard || ui.pendingMutagen !== void 0 || ui.pendingPrefs || ui.pendingCatalyze > 0) && scheduleFlushBatch(5e3), null;
      }
    }) : Promise.resolve(null);
  }
  function flushSquadPending() {
    return isServerAuthMode() ? (ui.squadFlushTimer && (clearTimeout(ui.squadFlushTimer), ui.squadFlushTimer = null), enqueueServerOp(async () => {
      let squadRef = ui.pendingSquad;
      if (!squadRef) return null;
      let cardIds = [...squadRef.cardIds];
      try {
        return await runServerOp(callGameTrial, { op: "set_squad", cardIds }, {
          isSync: !0,
          onAck: () => {
            ui.pendingSquad === squadRef && (ui.pendingSquad = null);
          }
        });
      } catch {
        return null;
      }
    })) : Promise.resolve(null);
  }
  function sendCoreOp(opPayload) {
    return enqueueServerOp(async () => {
      let { ops: pending, snap } = peekPendingOps(), ops = [...pending, opPayload], isSync = opPayload?.op === "sync" && pending.length === 0, res;
      try {
        res = await runServerOp(callGameCore, { ops }, { isSync, onAck: (r) => ackPendingOps(snap, r) });
      } catch (err) {
        throw restorePendingCatalyze(snap, err), err;
      }
      let results = Array.isArray(res.results) ? res.results : [], last = results[results.length - 1];
      if (last && last.ok === !1)
        throw renderCurrentTab(), updateLiveMetrics({ full: !0 }), new Error(last.error || "\u64CD\u4F5C\u5931\u8D25");
      return last || { ok: !0 };
    });
  }
  async function flushPendingInsideQueue({ strict = !1 } = {}) {
    let { ops, snap } = peekPendingOps();
    if (ops.length)
      try {
        await runServerOp(callGameCore, { ops }, { isSync: !0, onAck: (r) => ackPendingOps(snap, r) });
      } catch (err) {
        if (restorePendingCatalyze(snap, err), strict) throw err;
      }
  }
  function sendEvoOp(opPayload) {
    return enqueueServerOp(async () => ((ui.pendingCatalyze > 0 || ui.pendingBoard) && await flushPendingInsideQueue({ strict: !0 }), (await runServerOp(callGameEvo, opPayload)).result));
  }
  function sendExpOp(opPayload) {
    return enqueueServerOp(async () => ((ui.pendingCatalyze > 0 || ui.pendingBoard) && await flushPendingInsideQueue({ strict: !0 }), (await runServerOp(callGameExp, opPayload)).result));
  }
  function sendSocialOp(opPayload) {
    return enqueueServerOp(async () => (await runServerOp(callGameSocial, opPayload)).result);
  }
  function sendMetaOp(opPayload) {
    return enqueueServerOp(async () => {
      let op = opPayload?.op;
      return (op === "trigger_prestige" || op === "claim_reward" && opPayload?.kind === "tutorial" || (op === "upgrade_star" || op === "start_research") && (ui.pendingCatalyze > 0 || ui.pendingBoard)) && await flushPendingInsideQueue({ strict: op === "trigger_prestige" }), (await runServerOp(callGameMeta, opPayload)).result;
    });
  }
  function sendTrialOp(opPayload) {
    return enqueueServerOp(async () => {
      let payload = opPayload, squadRef = null;
      return (payload?.op === "challenge_boss" || payload?.op === "tower_start") && ui.pendingSquad && (ui.squadFlushTimer && (clearTimeout(ui.squadFlushTimer), ui.squadFlushTimer = null), squadRef = ui.pendingSquad, (!Array.isArray(payload.squadIds) || !payload.squadIds.length) && (payload = { ...payload, squadIds: [...squadRef.cardIds] })), (await runServerOp(callGameTrial, payload, {
        onAck: squadRef ? () => {
          ui.pendingSquad === squadRef && (ui.pendingSquad = null);
        } : null
      })).result;
    });
  }
  function sendDailyOp(opPayload) {
    return enqueueServerOp(async () => (await runServerOp(callGameDaily, opPayload)).result);
  }
  async function syncGlobalRanks(force = !1) {
    if (!hasGfs() || !engine) return null;
    if (ui.syncingRanks) return { ok: !1, skipped: !0 };
    if (hasAccountCloud()) {
      if (!accountMgr?.isCloudLoggedIn())
        return { ok: !1, needLogin: !0, submitted: 0 };
      try {
        return await sendCoreOp({ op: "sync" }), trackGameEvent("rank_synced", { board: ui.rankBoard || "score" }), { ok: !0, submitted: 1 };
      } catch (err) {
        return { ok: !1, submitted: 0, error: err?.message || "sync_failed" };
      }
    }
    let now = Date.now();
    if (!force && now - (ui.lastRankSyncAt || 0) < 3e4) return null;
    ui.lastRankSyncAt = now, ui.syncingRanks = !0;
    try {
      let prof = engine.getGlobalRankProfile(), pMeta = getPlayerMeta(), eqBadge = engine?.state?.equippedBadge ? ACHIEVEMENT_BY_ID[engine.state.equippedBadge] : null, pCount = engine?.state?.prestige?.count || 0, badgeStr = `${eqBadge ? eqBadge.icon : ""}${pCount > 0 ? `\u03A9${pCount}` : ""}`.slice(0, 12);
      (force || pMeta.playerName && pMeta.playerName !== "\u6E38\u5BA2\u73A9\u5BB6" && pMeta.playerName !== "Guest") && await syncNickname(pMeta.playerName);
      let lead = getLang() === "en" && prof.leadEn || prof.lead, out = await submitGlobalRankProfile(prof, {
        avatar: pMeta.avatar || "\u{1F464}",
        badge: badgeStr,
        lead,
        force
      });
      return out?.ok && out.submitted > 0 && trackGameEvent("rank_synced", { board: ui.rankBoard || "score" }), out;
    } finally {
      ui.syncingRanks = !1;
    }
  }
  async function refreshGlobalRankBoardView(boardKey = ui.rankBoard, { force = !1 } = {}) {
    let key = boardKey || "score";
    if (!hasGfs() && !hasAccountCloud()) {
      ui.rankCache[key] = { data: { ok: !1, offline: !0 }, fetchedAt: Date.now() };
      return;
    }
    let cached = ui.rankCache[key];
    if (!force && cached && Date.now() - cached.fetchedAt < 25e3 && cached.data?.ok) return;
    ui.rankLoading = !0, engine && ui.tab === "trials" && ui.trialsSub === "ranks" && renderTrialsView();
    let res = hasAccountCloud() ? await accountMgr.fetchAuthoritativeRankBoard(key, 50) : await fetchGlobalRankBoard(key, 50);
    ui.rankLoading = !1, ui.rankCache[key] = { data: res, fetchedAt: Date.now() }, engine && ui.tab === "trials" && ui.trialsSub === "ranks" && renderTrialsView();
  }
  function renderGlobalRanksSectionHtml() {
    let isEn = getLang() === "en", prof = engine.getGlobalRankProfile(), curKey = ui.rankBoard || "score", boardData = ui.rankCache[curKey]?.data || null, boards = [
      { key: "score", icon: "\u{1F3C6}", zh: "\u7EFC\u5408\u6F14\u5316\u79EF\u5206", en: "Evolution Score", unit: "PTS", val: prof.evoScore },
      { key: "power", icon: "\u2694\uFE0F", zh: "\u8BD5\u70BC\u6218\u529B\u699C", en: "Combat Power", unit: "PWR", val: prof.power },
      { key: "codex", icon: "\u{1F4DA}", zh: "\u56FE\u9274\u6536\u96C6\u699C", en: "Codex Collection", unit: "PTS", val: prof.codexScore },
      { key: "tower", icon: "\u{1F5FC}", zh: "\u722C\u5854\u8363\u8000\u699C", en: "Rogue Tower", unit: "PTS", val: prof.towerScore }
    ], activeMeta = boards.find((b) => b.key === curKey) || boards[0], isCloudMode = hasAccountCloud(), isCloudUser = !!accountMgr?.isCloudLoggedIn(), myRankText = boardData?.ok && boardData.me?.flagged ? isEn ? "Flagged (excluded)" : "\u5B58\u6863\u5F02\u5E38\u672A\u5165\u699C" : boardData?.ok && boardData.me?.rank ? isEn ? `#${boardData.me.rank} / ${boardData.players || 0} players` : `\u7B2C ${boardData.me.rank} \u540D / \u5171 ${boardData.players || 0} \u4EBA` : boardData?.offline ? isEn ? "Local Preview Mode" : "\u672C\u5730\u9884\u89C8\u6A21\u5F0F" : isCloudMode && !isCloudUser ? isEn ? "Sign in to rank" : "\u767B\u5F55\u4E91\u8D26\u53F7\u4E0A\u699C" : activeMeta.val <= 0 ? isEn ? "Play to qualify" : "\u8FBE\u6210\u79EF\u5206\u540E\u4E0A\u699C" : ui.rankLoading ? isEn ? "Loading..." : "\u52A0\u8F7D\u4E2D\u2026" : isEn ? "Sync to rank" : "\u70B9\u51FB\u540C\u6B65\u4E0A\u699C", gapText = boardData?.ok && boardData.me?.gap > 0 ? isEn ? ` \xB7 ${fmtNum(boardData.me.gap)} behind next` : ` \xB7 \u8DDD\u4E0A\u4E00\u540D\u5DEE ${fmtNum(boardData.me.gap)}` : "", rowsHtml = ui.rankLoading && !boardData?.ok ? `<div class="muted" style="padding:20px;text-align:center">${isEn ? "Loading global leaderboard\u2026" : "\u6B63\u5728\u52A0\u8F7D\u5168\u670D\u6392\u884C\u699C\u2026"}</div>` : boardData?.offline ? `<div class="muted" style="padding:20px;text-align:center">${isEn ? "Live global rankings are available on cardevolutiongame.com." : "\u5168\u670D\u8054\u7F51\u603B\u699C\u4EC5\u5728\u6B63\u5F0F\u7AD9\u70B9 cardevolutiongame.com \u5B9E\u65F6\u540C\u6B65\u3002"}</div>` : !boardData?.ok || !boardData.entries?.length ? `<div class="muted" style="padding:20px;text-align:center">${isEn ? "No ranked entries yet \u2014 click Sync & Refresh to claim #1!" : "\u5F53\u524D\u699C\u5355\u6682\u65E0\u8BB0\u5F55\uFF0C\u70B9\u51FB\u300C\u540C\u6B65\u6218\u7EE9\u5E76\u5237\u65B0\u300D\u62A2\u5360\u699C\u9996\uFF01"}</div>` : boardData.entries.map((row, idx) => {
      let m = row.meta || {}, isMe = !!(boardData.me && boardData.me.rank === idx + 1 && boardData.me.score === row.score), medal = idx === 0 ? "\u{1F947}" : idx === 1 ? "\u{1F948}" : idx === 2 ? "\u{1F949}" : String(idx + 1), avatar = escapeHtml(m.avatar || "\u{1F464}"), badge = m.badge ? ` ${escapeHtml(m.badge)}` : "", name = escapeHtml(row.name || (isEn ? "Player" : "\u73A9\u5BB6")), stageChip = m.stage ? `S${m.stage}` : "S1", detail = "";
      if (curKey === "score")
        detail = isEn ? `Codex ${m.discovered || 0}/122 \xB7 Relics ${m.relics || 0}/8 \xB7 Tower F${m.tower || 0}` : `\u56FE\u9274 ${m.discovered || 0}/122 \xB7 \u9057\u7269 ${m.relics || 0}/8 \xB7 \u722C\u5854 F${m.tower || 0}`;
      else if (curKey === "power") {
        let leadName = isEn ? m.leadEn || m.lead || "\u2014" : m.lead || m.leadEn || "\u2014";
        detail = isEn ? `Lead: ${escapeHtml(leadName)} \xB7 Codex ${m.discovered || 0}/122` : `\u4E3B\u529B\uFF1A${escapeHtml(leadName)} \xB7 \u56FE\u9274 ${m.discovered || 0}/122`;
      } else if (curKey === "codex")
        detail = isEn ? `${m.discovered || 0}/122 \xB7 \u2728${m.shiny || 0} / \u{1F9EC}${m.mutant || 0} / \u{1F308}${m.primal || 0}` : `${m.discovered || 0}/122 \u79CD \xB7 \u2728${m.shiny || 0} / \u{1F9EC}${m.mutant || 0} / \u{1F308}${m.primal || 0}`;
      else {
        let pTag = m.prestige > 0 ? ` \xB7 \u03A9${m.prestige}` : "";
        detail = isEn ? `Floor ${m.floor || 0}${m.floor > 10 ? " (Abyss)" : "/10"} \xB7 Bosses ${m.bosses || 0}/8${pTag}` : `\u7B2C ${m.floor || 0}${m.floor > 10 ? " \u5C42\uFF08\u6DF1\u6E0A\uFF09" : "/10 \u5C42"} \xB7 \u9996\u9886 ${m.bosses || 0}/8${pTag}`;
      }
      return `
        <div class="rank-row ${isMe ? "self" : ""}">
          <span class="rank-pos">${medal}</span>
          <div class="rank-player">
            <span class="rank-name">${avatar} ${name}${badge}</span>
            <span class="rank-detail">${detail}</span>
          </div>
          <span class="rank-stage">${stageChip}</span>
          <span class="rank-score">${fmtNum(row.score)} <small>${activeMeta.unit}</small></span>
        </div>
      `;
    }).join(""), formulaText = isEn ? "Score formulas \u2014 Evolution Score: species \xD7100 + stage \xD7500 + relics \xD7800 + bosses \xD7400 + tower \xD7300 + badges \xD7250 + unique rare variants + log10(power)\xD7600. Combat Power: top 5 owned cards. Codex: species \xD7100 + shiny \xD715 + mutant \xD760 + primal \xD7250. Tower: floor \xD71000 + stage \xD750." : "\u8BA1\u5206\u516C\u5F0F \u2014 \u7EFC\u5408\u6F14\u5316\u79EF\u5206\uFF1A\u56FE\u9274\xD7100 + \u6700\u9AD8\u9636\xD7500 + \u9057\u7269\xD7800 + Boss\xD7400 + \u722C\u5854\u5C42\xD7300 + \u5FBD\u7AE0\xD7250 + \u7A00\u6709\u53D8\u4F53 + log10(\u6218\u529B)\xD7600\u3002\u8BD5\u70BC\u6218\u529B\uFF1A\u6301\u6709\u6700\u5F3A 5 \u5361\u6218\u529B\u4E4B\u548C\u3002\u56FE\u9274\u6536\u96C6\uFF1A\u7269\u79CD\xD7100 + \u95EA\u5149\xD715 + \u53D8\u5F02\xD760 + \u539F\u521D\xD7250\u3002\u722C\u5854\u8363\u8000\uFF1A\u5C42\u6570\xD71000 + \u6700\u9AD8\u9636\xD750\u3002";
    return `
    <div class="rank-panel" data-no-i18n="1">
      <div class="rank-hero-grid">
        ${boards.map((b) => `
          <button type="button" class="rank-stat-box ${curKey === b.key ? "active" : ""}" data-rank-board="${b.key}">
            <div class="rank-stat-label">${b.icon} ${isEn ? b.en : b.zh}</div>
            <div class="rank-stat-val">${b.key === "codex" ? `${prof.discovered}/122` : b.key === "tower" ? `F${prof.towerFloor}/10` : fmtNum(b.val)}</div>
            <div class="rank-stat-sub">${b.key === "codex" ? `${fmtNum(b.val)} PTS` : b.key === "tower" ? `${fmtNum(b.val)} PTS` : b.unit}</div>
          </button>
        `).join("")}
      </div>

      <div class="rank-toolbar">
        <div class="rank-my-status">
          <b>${activeMeta.icon} ${isEn ? activeMeta.en : activeMeta.zh}</b>
          <span class="rank-my-pill">${myRankText}${gapText}</span>
          ${isCloudMode ? `<span class="rank-my-pill" style="opacity:0.9">${isEn ? "\u{1F6E1}\uFE0F Server-Verified \xB7 1 Slot / Account" : "\u{1F6E1}\uFE0F \u670D\u52A1\u7AEF\u9A8C\u771F \xB7 \u4E00\u8D26\u53F7\u4E00\u5E2D"}</span>` : ""}
        </div>
        <button type="button" class="gold" id="btnSyncGlobalRanks" ${ui.rankLoading ? "disabled" : ""}>
          ${ui.rankLoading ? isEn ? "Syncing\u2026" : "\u540C\u6B65\u4E2D\u2026" : isCloudMode && !isCloudUser ? isEn ? "\u{1F464} Sign In to Rank" : "\u{1F464} \u767B\u5F55\u4E91\u8D26\u53F7\u4E0A\u699C" : isEn ? "\u{1F4E4} Sync & Refresh" : "\u{1F4E4} \u540C\u6B65\u6218\u7EE9\u5E76\u5237\u65B0"}
        </button>
      </div>
      ${boardData?.ok && boardData.me?.flagged ? `<div class="box danger" style="margin:0 0 10px;padding:10px 12px;font-size:12px">${isEn ? "\u26A0\uFE0F This account was excluded from the public leaderboard due to abnormal save values. Reset your save and play normally to re-enter." : "\u26A0\uFE0F \u5F53\u524D\u8D26\u53F7\u68C0\u6D4B\u5230\u5B58\u6863\u6570\u503C\u5F02\u5E38\uFF0C\u6682\u672A\u5217\u5165\u516C\u5F00\u6392\u884C\u699C\uFF1B\u5982\u9700\u6062\u590D\u6B63\u5E38\u6392\u884C\uFF0C\u8BF7\u5728\u9762\u677F\u4E2D\u6E05\u7A7A\u5B58\u6863\u540E\u6B63\u5E38\u6E38\u73A9\u3002"}</div>` : ""}

      <div class="rank-formula">${escapeHtml(formulaText)}</div>

      <div class="rank-list">
        <div class="rank-row rank-head">
          <span>#</span>
          <span>${isEn ? "Player & Progress" : "\u73A9\u5BB6\u4E0E\u8FDB\u5EA6"}</span>
          <span>${isEn ? "Era" : "\u9636\u4F4D"}</span>
          <span style="text-align:right">${isEn ? "Score" : "\u5206\u503C"}</span>
        </div>
        ${rowsHtml}
      </div>
    </div>
  `;
  }
  function scheduleCloudSave(reason = "save") {
    if (hasAccountCloud() || !accountMgr?.isCloudLoggedIn() || !engine || reason !== "save") return;
    ui.dirtyCloudTimer && clearTimeout(ui.dirtyCloudTimer);
    let elapsed = Date.now() - (ui.lastCloudSaveMs || 0), delay = Math.max(5e3, 1e4 - elapsed);
    ui.dirtyCloudTimer = setTimeout(() => {
      ui.dirtyCloudTimer = null, maybeCloudSave(!0, { immediate: !0 }).catch(() => {
      });
    }, delay);
  }
  function ensureAnnouncementDom() {
    let btnAcc = document.getElementById("btnAccount");
    if (btnAcc && btnAcc.parentElement && !document.getElementById("btnAnnouncement")) {
      let btnAnn = document.createElement("button");
      btnAnn.id = "btnAnnouncement", btnAnn.type = "button", btnAnn.className = "ghost hidden", btnAnn.textContent = "\u{1F4E2} \u516C\u544A", btnAnn.onclick = () => {
        sfx.click(), openAnnouncementModal();
      }, btnAcc.parentElement.insertBefore(btnAnn, btnAcc);
    }
    if (!document.getElementById("globalAnnouncementBar")) {
      let hdr = document.querySelector("header.topbar") || document.querySelector("header"), bar = document.createElement("div");
      if (bar.id = "globalAnnouncementBar", bar.className = "ann-banner hidden", hdr && hdr.parentElement)
        hdr.parentElement.insertBefore(bar, hdr.nextSibling);
      else {
        let mv = document.getElementById("mainView");
        mv && mv.parentElement && mv.parentElement.insertBefore(bar, mv);
      }
    }
  }
  function renderAnnouncementBar() {
    ensureAnnouncementDom();
    let btn = document.getElementById("btnAnnouncement"), bar = document.getElementById("globalAnnouncementBar"), ann = ui.announcement;
    if (!ann) {
      btn && btn.classList.add("hidden"), bar && (bar.classList.add("hidden"), bar.innerHTML = "");
      return;
    }
    if (btn && (btn.classList.remove("hidden"), setTextIfChanged(btn, locText("\u{1F4E2} \u516C\u544A"))), !bar) return;
    let dismissedVer = "";
    try {
      dismissedVer = localStorage.getItem(ANN_DISMISSED_KEY) || "";
    } catch {
    }
    if (dismissedVer === String(ann.version)) {
      bar.classList.add("hidden");
      return;
    }
    let isEn = getLang() === "en", title = isEn ? ann.titleEn || ann.titleZh : ann.titleZh || ann.titleEn;
    bar.className = `ann-banner tone-${escapeHtml(ann.tone || "good")}`, bar.innerHTML = `
    <div class="ann-banner-title">${escapeHtml(title)}</div>
    <div class="ann-banner-actions">
      <button type="button" class="ghost" id="btnAnnDetails">${isEn ? "Details" : "\u67E5\u770B\u8BE6\u60C5"}</button>
      <button type="button" class="ghost" id="btnAnnDismiss">${isEn ? "Dismiss" : "\u6536\u8D77"}</button>
    </div>
  `;
    let btnDetails = bar.querySelector("#btnAnnDetails");
    btnDetails && (btnDetails.onclick = () => {
      sfx.click(), openAnnouncementModal();
    });
    let btnDismiss = bar.querySelector("#btnAnnDismiss");
    btnDismiss && (btnDismiss.onclick = () => {
      sfx.click();
      try {
        localStorage.setItem(ANN_DISMISSED_KEY, String(ann.version));
      } catch {
      }
      bar.classList.add("hidden");
    });
  }
  function openAnnouncementModal() {
    let ann = ui.announcement;
    if (!ann) return;
    let overlay = document.getElementById("detailOverlay"), box = document.getElementById("detailModal");
    if (!overlay || !box) return;
    let isEn = getLang() === "en", title = isEn ? ann.titleEn || ann.titleZh : ann.titleZh || ann.titleEn, body = isEn ? ann.bodyEn || ann.bodyZh : ann.bodyZh || ann.bodyEn;
    box.className = "box", box.style.maxWidth = "540px", box.style.width = "100%", box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px">
      <h3 style="margin:0;font-size:18px">\u{1F4E2} ${isEn ? "Announcement" : "\u5168\u670D\u516C\u544A"}</h3>
      <button type="button" class="ghost" id="btnCloseAnnModal">\u2715</button>
    </div>
    <div style="font-weight:800;font-size:15px;margin-bottom:10px;line-height:1.45">${escapeHtml(title)}</div>
    <div class="ann-body-text">${escapeHtml(body)}</div>
    <div style="display:flex;justify-content:flex-end;margin-top:16px">
      <button type="button" class="primary" id="btnAnnGotIt">${isEn ? "Got It" : "\u6211\u77E5\u9053\u4E86"}</button>
    </div>
  `, overlay.classList.remove("hidden");
    let close = () => overlay.classList.add("hidden"), b1 = box.querySelector("#btnCloseAnnModal"), b2 = box.querySelector("#btnAnnGotIt");
    b1 && (b1.onclick = close), b2 && (b2.onclick = close);
  }
  function setGameChromeVisible(visible) {
    let nav = document.querySelector(".nav-tabs");
    nav && nav.classList.toggle("hidden", !visible);
    let resBar = document.getElementById("resBar");
    resBar && resBar.classList.toggle("hidden", !visible);
    let btnTut = document.getElementById("btnTutorial");
    btnTut && btnTut.classList.toggle("hidden", !visible);
    let tutDock = document.getElementById("tutorialDockHost");
    tutDock && tutDock.classList.toggle("hidden", !visible);
    let tabTip = document.getElementById("tabTipHost");
    tabTip && tabTip.classList.toggle("hidden", !visible);
  }
  function showSeasonCompModal(banner) {
    if (!banner) return;
    let overlay = document.getElementById("detailOverlay"), box = document.getElementById("detailModal");
    if (!overlay || !box) return;
    let qty = Number(banner.qty) || 100;
    box.className = "box", box.style.maxWidth = "480px", box.style.width = "100%", box.innerHTML = `
    <div style="text-align:center;padding:8px 4px">
      <div style="font-size:42px;margin-bottom:8px">\u{1F381}</div>
      <h3 style="margin:0 0 8px;font-size:20px">\u{1F381} S1 \u65B0\u8D5B\u5B63\u8865\u507F\u5DF2\u5230\u8D26</h3>
      <div class="muted" style="font-size:13.5px;line-height:1.65;margin-bottom:16px">
        \u5DF2\u4E3A\u4F60\u53D1\u653E\u3010\u591A\u7EC6\u80DE\u5361\u5305\u5238 \xD7${qty}\u3011\uFF0C\u524D\u5F80\u300C\u5F00\u5361\u5305\u300D\u5373\u53EF\u5355\u62BD\u6216\u4E00\u952E\u5341\u8FDE\u4F7F\u7528\uFF01
      </div>
      <button type="button" class="gold" id="btnCompGoPacks" style="width:100%">\u524D\u5F80\u5F00\u5305\u4F7F\u7528</button>
    </div>
  `, overlay.classList.remove("hidden");
    let goBtn = box.querySelector("#btnCompGoPacks");
    goBtn && (goBtn.onclick = async () => {
      if (sfx.milestone(), isServerAuthMode())
        try {
          await sendMetaOp({ op: "claim_reward", kind: "season_comp_seen" });
        } catch (err) {
          toast(err.message, "warn");
        }
      else engine?.state?.seasonCompBanner && (engine.state.seasonCompBanner.seen = !0, engine.save(), maybeCloudSave(!0, { immediate: !0, overwrite: !0 }).catch(() => {
      }));
      overlay.classList.add("hidden"), switchTab("packs");
    });
  }
  function renderAuthGateView() {
    setGameChromeVisible(!1);
    let resBar = document.getElementById("resBar");
    resBar && (resBar.innerHTML = "");
    let main = document.getElementById("mainView");
    if (!main) return;
    ui.accountMode !== "login" && ui.accountMode !== "register" && (ui.accountMode = "login");
    let showGoogle = !!ui.googleAuth?.available, alertHtml = ui.gateAlert ? `<div class="auth-gate-alert">${escapeHtml(ui.gateAlert)}</div>` : "";
    main.innerHTML = `
    <div class="auth-gate">
      <div class="auth-gate-head">
        <div class="auth-gate-badge">S1 \u516C\u5E73\u65B0\u8D5B\u5B63</div>
        <h2>${getLang() === "en" ? "Card Evolution Game" : "\u8FDB\u5316\u5361\u5305"}</h2>
        <div class="muted" style="font-size:12.5px;line-height:1.6">
          \u4EC5\u9650\u6CE8\u518C\u8D26\u53F7\u6E38\u73A9\uFF08\u5DF2\u5173\u95ED\u6E38\u5BA2\u8BD5\u73A9\u4E0E\u672C\u5730\u5B58\u6863\uFF09\xB7 \u8FDB\u5EA6\u5168\u670D\u52A1\u7AEF\u5B9E\u65F6\u6258\u7BA1 \xB7 \u5355\u8D26\u53F7\u540C\u65F6\u9650 1 \u53F0\u8BBE\u5907\u5728\u7EBF
        </div>
      </div>
      ${alertHtml}
      ${showGoogle ? `
        <button type="button" class="btn-google" id="btnGateGoogle">
          <span>G</span><span>\u4F7F\u7528 Google \u8D26\u53F7\u767B\u5F55</span>
        </button>
        <div class="auth-divider">\u6216\u4F7F\u7528\u8D26\u53F7\u5BC6\u7801</div>
      ` : ""}
      <div class="nav-tabs" style="margin-bottom:14px">
        <button type="button" class="nav-tab ${ui.accountMode === "login" ? "active" : ""}" data-gate-mode="login">\u767B\u5F55\u8D26\u53F7</button>
        <button type="button" class="nav-tab ${ui.accountMode === "register" ? "active" : ""}" data-gate-mode="register">\u6CE8\u518C\u65B0\u8D26\u53F7</button>
      </div>
      ${ui.accountMode === "login" ? `
        <form id="gateLoginForm">
          <div class="form-field"><label for="gateLoginUser">\u7528\u6237\u540D</label><input class="form-input" id="gateLoginUser" autocomplete="username" placeholder="\u8F93\u5165\u6CE8\u518C\u7528\u6237\u540D" required></div>
          <div class="form-field"><label for="gateLoginPass">\u5BC6\u7801</label><input class="form-input" id="gateLoginPass" type="password" autocomplete="current-password" placeholder="\u8F93\u5165\u5BC6\u7801" required></div>
          <button class="primary" type="submit" style="width:100%">\u767B\u5F55\u8FDB\u5165\u6E38\u620F</button>
        </form>
      ` : `
        <form id="gateRegForm">
          <div class="form-field"><label for="gateRegUser">\u7528\u6237\u540D\uFF083\u201316 \u4F4D\u5B57\u6BCD/\u6570\u5B57/\u4E0B\u5212\u7EBF/\u4E2D\u6587\uFF09</label><input class="form-input" id="gateRegUser" autocomplete="username" placeholder="\u4F8B\u5982 evo_player" required></div>
          <div class="form-field"><label for="gateRegNick">\u663E\u793A\u6635\u79F0\uFF08\u9009\u586B\uFF09</label><input class="form-input" id="gateRegNick" autocomplete="nickname" placeholder="\u9ED8\u8BA4\u4E0E\u7528\u6237\u540D\u4E00\u81F4"></div>
          <div class="form-field"><label for="gateRegPass">\u5BC6\u7801\uFF08\u81F3\u5C11 6 \u4F4D\uFF0C\u4E91\u7AEF\u52A0\u76D0\u54C8\u5E0C\u5B58\u50A8\uFF09</label><input class="form-input" id="gateRegPass" type="password" autocomplete="new-password" placeholder="\u8BBE\u7F6E\u767B\u5F55\u5BC6\u7801" minlength="6" required></div>
          <div class="form-field">
            <label>\u9009\u62E9\u5934\u50CF</label>
            <div class="avatar-grid">
              ${AVATAR_CHOICES.map((av) => `<button type="button" class="avatar-btn ${ui.selectedAvatar === av ? "active" : ""}" data-gate-av="${av}">${av}</button>`).join("")}
            </div>
          </div>
          <button class="good" type="submit" style="width:100%">\u521B\u5EFA\u8D26\u53F7\u5E76\u8FDB\u5165\u6E38\u620F</button>
        </form>
      `}
    </div>
  `;
    let btnGoogle = document.getElementById("btnGateGoogle");
    btnGoogle && (btnGoogle.onclick = () => {
      try {
        sessionStorage.removeItem("evo_skip_auto_google");
      } catch {
      }
      toast("\u6B63\u5728\u8DF3\u8F6C Google \u6388\u6743\u2026", ""), triggerGoogleLogin();
    }), main.querySelectorAll("[data-gate-mode]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), ui.accountMode = btn.dataset.gateMode, renderAuthGateView();
      };
    }), main.querySelectorAll("[data-gate-av]").forEach((btn) => {
      btn.onclick = () => {
        ui.selectedAvatar = btn.dataset.gateAv, main.querySelectorAll("[data-gate-av]").forEach((b) => b.classList.toggle("active", b === btn));
      };
    });
    let loginForm = document.getElementById("gateLoginForm");
    loginForm && (loginForm.onsubmit = async (e) => {
      e.preventDefault();
      let submitBtn = loginForm.querySelector('button[type="submit"]');
      if (submitBtn?.disabled) return;
      let orig = submitBtn ? submitBtn.textContent : "";
      submitBtn && (submitBtn.disabled = !0, submitBtn.textContent = locText("\u6B63\u5728\u767B\u5F55\u2026"));
      try {
        let res = await accountMgr.login({
          username: document.getElementById("gateLoginUser").value,
          password: document.getElementById("gateLoginPass").value
        });
        if (res?.announcement && (ui.announcement = res.announcement, renderAnnouncementBar()), res?.saveError === "save_corrupt") {
          ui.gateAlert = "\u4E91\u7AEF\u5B58\u6863\u8BFB\u53D6\u5F02\u5E38\uFF0C\u8BF7\u7A0D\u540E\u5237\u65B0\u91CD\u8BD5\uFF08\u60A8\u7684\u5B58\u6863\u672A\u88AB\u8986\u76D6\uFF09", toast(ui.gateAlert, "warn"), renderAuthGateView();
          return;
        }
        let u = res?.user || res;
        toast(`\u6B22\u8FCE\u56DE\u6765\uFF0C${u.nickname}\uFF01`, "good"), enterGameSession({ cloudSave: res?.cloudSave || null, serverNow: res?.serverNow || Date.now() });
      } catch (err) {
        ui.gateAlert = err.message || "\u767B\u5F55\u5931\u8D25", toast(ui.gateAlert, "warn"), renderAuthGateView();
      } finally {
        submitBtn?.isConnected && (submitBtn.disabled = !1, submitBtn.textContent = orig);
      }
    });
    let regForm = document.getElementById("gateRegForm");
    regForm && (regForm.onsubmit = async (e) => {
      e.preventDefault();
      let submitBtn = regForm.querySelector('button[type="submit"]');
      if (submitBtn?.disabled) return;
      let orig = submitBtn ? submitBtn.textContent : "";
      submitBtn && (submitBtn.disabled = !0, submitBtn.textContent = locText("\u6B63\u5728\u6CE8\u518C\u2026"));
      try {
        let res = await accountMgr.register({
          username: document.getElementById("gateRegUser").value,
          nickname: document.getElementById("gateRegNick").value,
          password: document.getElementById("gateRegPass").value,
          avatar: ui.selectedAvatar,
          bindGuestSave: !1
        });
        res?.announcement && (ui.announcement = res.announcement, renderAnnouncementBar());
        let u = res?.user || res;
        toast(`\u6CE8\u518C\u6210\u529F\uFF0C\u5DF2\u767B\u5F55\u4E3A ${u.nickname}\uFF01`, "good"), enterGameSession({ cloudSave: null, serverNow: res?.serverNow || Date.now() });
      } catch (err) {
        ui.gateAlert = err.message || "\u6CE8\u518C\u5931\u8D25", toast(ui.gateAlert, "warn"), renderAuthGateView();
      } finally {
        submitBtn?.isConnected && (submitBtn.disabled = !1, submitBtn.textContent = orig);
      }
    });
  }
  function enterGameSession({ cloudSave: cs = null, serverNow = 0 } = {}) {
    ui.loopTimer && (clearInterval(ui.loopTimer), ui.loopTimer = null), ui.dirtyCloudTimer && (clearTimeout(ui.dirtyCloudTimer), ui.dirtyCloudTimer = null), ui.gateAlert = "", ui.saveTampered = !1, ui.stageSession = null, destroyTear(), clearAllFx(), engine = new GameEngine(cardsData, null, {
      memoryOnly: !0,
      initialState: cs?.save || null,
      serverNow: Number(serverNow) || Date.now(),
      onDirty: hasAccountCloud() ? null : scheduleCloudSave
    });
    let urlRef = normalizeInviteCode(new URLSearchParams(location.search).get("ref"));
    urlRef && urlRef !== engine.state.referral.myCode && !engine.state.referral.claimedInviterCode && (ui.pendingRefCode = urlRef), sfx.enabled = engine.state.sound !== !1;
    let btnSound = document.getElementById("btnSound");
    btnSound && (btnSound.textContent = sfx.enabled ? "\u{1F50A} \u97F3\u6548" : "\u{1F507} \u9759\u97F3"), ui.lastCloudSaveSig = getCloudSaveSig(engine.state), ui.lastCloudSaveMs = Date.now(), ui.lastCloudPullMs = Date.now(), ui.flushTimer && (clearTimeout(ui.flushTimer), ui.flushTimer = null), ui.boardFlushTimer && (clearTimeout(ui.boardFlushTimer), ui.boardFlushTimer = null), ui.squadFlushTimer && (clearTimeout(ui.squadFlushTimer), ui.squadFlushTimer = null), ui.pendingCatalyze = 0, ui.pendingMutagen = void 0, ui.pendingMutagenGen = 0, ui.pendingBoard = null, ui.pendingSquad = null, ui.pendingPrefs = null, !cs?.save && isServerAuthMode() ? sendCoreOp({ op: "sync" }).then(() => {
      engine && (buildResBar(), renderCurrentTab(), updateLiveMetrics({ full: !0 }));
    }).catch(() => {
    }) : cs?.save || maybeCloudSave(!0, { immediate: !0, overwrite: !0 }).catch(() => {
    }), setGameChromeVisible(!0), renderAnnouncementBar(), syncAccountButton(), buildResBar(), renderCurrentTab(), updateLiveMetrics({ full: !0 });
    let u = accountMgr?.getCurrentUser();
    u && !isServerAuthMode() && syncNickname(u.nickname || u.username).catch(() => {
    }), ui.refBootTimer && (clearTimeout(ui.refBootTimer), ui.refBootTimer = null), ui.refBootTimer = setTimeout(() => {
      ui.refBootTimer = null, engine && syncServerReferralOnBoot(urlRef).then(() => {
        engine && updateLiveMetrics({ full: !1 }), engine && ui.tab === "packs" && urlRef && renderPacksView();
      }).catch(() => {
      });
    }, urlRef ? 1200 : 8e3);
    let last = performance.now(), cloudAcc = 0, sessAcc = 0;
    ui.loopTimer = setInterval(() => {
      if (document.hidden || !engine) return;
      let now = performance.now(), dt = Math.min((now - last) / 1e3, 2);
      last = now, engine.tick(dt), updateLiveMetrics({ full: !1 }), sessAcc += dt, sessAcc >= 60 && (sessAcc = 0, accountMgr?.isCloudLoggedIn() && accountMgr.checkSession({ minIntervalMs: 1e5 }).catch(() => {
      })), cloudAcc += dt, cloudAcc >= 300 && (cloudAcc = 0, isServerAuthMode() ? Date.now() - (ui.lastServerOpOkMs || 0) >= 12e4 && sendCoreOp({ op: "sync" }).then(() => {
        engine && updateLiveMetrics({ full: !1 });
      }).catch(() => {
      }) : maybeCloudSave(!1).catch(() => {
      }));
    }, 1e3), engine.state.seasonCompBanner && !engine.state.seasonCompBanner.seen ? showSeasonCompModal(engine.state.seasonCompBanner) : engine.offlineReport ? showOfflineModal(engine.offlineReport) : !engine.state.tutorial?.welcomeSeen && (engine.state.stats?.packsOpened || 0) === 0 && openTutorialModal("quickstart", 0);
  }
  function exitToAuthGate(alertMsg = "") {
    ui.loopTimer && (clearInterval(ui.loopTimer), ui.loopTimer = null), ui.dirtyCloudTimer && (clearTimeout(ui.dirtyCloudTimer), ui.dirtyCloudTimer = null), ui.refBootTimer && (clearTimeout(ui.refBootTimer), ui.refBootTimer = null), ui.flushTimer && (clearTimeout(ui.flushTimer), ui.flushTimer = null), ui.boardFlushTimer && (clearTimeout(ui.boardFlushTimer), ui.boardFlushTimer = null), ui.squadFlushTimer && (clearTimeout(ui.squadFlushTimer), ui.squadFlushTimer = null), ui.pendingCatalyze = 0, ui.pendingMutagen = void 0, ui.pendingMutagenGen = 0, ui.pendingBoard = null, ui.pendingSquad = null, ui.pendingPrefs = null, stopBattleReplay(), destroyTear(), clearAllFx(), ui.stageSession = null;
    let stageOv = document.getElementById("stageOverlay");
    stageOv && stageOv.classList.add("hidden");
    let detailOv = document.getElementById("detailOverlay");
    detailOv && detailOv.classList.add("hidden"), ui.tutorialModal.open = !1, engine = null, ui.lastCloudSaveSig = "", ui.gateAlert = alertMsg || "", ui.accountMode = "login", syncAccountButton(), renderAnnouncementBar(), renderAuthGateView();
  }
  async function maybeCloudSave(force = !1, opts = {}) {
    if (!hasGfs() || !engine) return { ok: !1, skipped: !0 };
    if (ui.syncingRanks) return { ok: !1, skipped: !0 };
    if (isServerAuthMode()) return { ok: !0, skipped: !0 };
    let now = Date.now(), immediate = !!opts?.immediate, overwrite = !!opts?.overwrite;
    if (accountMgr?.isCloudLoggedIn()) {
      let sig = getCloudSaveSig(engine.state);
      if (!overwrite && sig === ui.lastCloudSaveSig && !force)
        return syncGlobalRanks(!1).catch(() => {
        }), { ok: !1, skipped: !0 };
      if (!overwrite && sig === ui.lastCloudSaveSig && immediate && ui.lastCloudSaveMs > 0)
        return { ok: !1, skipped: !0 };
      if (!immediate)
        if (force) {
          if (now - (ui.lastCloudSaveMs || 0) < 4e3)
            return { ok: !1, skipped: !0 };
        } else {
          if (now - (ui.lastCloudSaveMs || 0) < 6e4) return { ok: !1, skipped: !0 };
          if (sig === ui.lastCloudSaveSig && now - (ui.lastCloudSaveMs || 0) < 9e4)
            return syncGlobalRanks(!1).catch(() => {
            }), { ok: !1, skipped: !0 };
        }
      ui.lastCloudSaveMs = now;
      let r2 = await accountMgr.syncSaveToCloud(engine.state, {
        force: overwrite,
        progressScore: saveProgressScore(engine.state)
      });
      if (!engine) return r2;
      if (r2?.ok)
        ui.lastCloudSaveSig = sig;
      else if (r2?.conflict && r2.cloudSave?.save)
        try {
          engine.importSave(JSON.stringify(r2.cloudSave.save)), ui.lastCloudSaveSig = getCloudSaveSig(engine.state), buildResBar(), renderCurrentTab(), updateLiveMetrics({ full: !0 }), toast("\u2601\uFE0F \u68C0\u6D4B\u5230\u53E6\u4E00\u53F0\u8BBE\u5907\u6709\u66F4\u65B0\u8FDB\u5EA6\uFF0C\u5DF2\u81EA\u52A8\u540C\u6B65\u6700\u65B0\u4E91\u7AEF\u5B58\u6863", "good");
        } catch {
        }
      else r2?.tampered ? ui.saveTampered || (ui.saveTampered = !0, toast("\u26A0\uFE0F \u68C0\u6D4B\u5230\u5B58\u6863\u6570\u503C\u5F02\u5E38\uFF0C\u65E0\u6CD5\u540C\u6B65\u81F3\u4E91\u7AEF\u4E0E\u6392\u884C\u699C\uFF1B\u5982\u9700\u6062\u590D\u6B63\u5E38\u6392\u884C\u8BF7\u91CD\u7F6E\u5B58\u6863", "warn")) : r2?.error === "disabled_server_authoritative" ? (accountMgr?.handleServerAuthError?.(r2), syncAccountButton()) : (r2?.expired || r2?.seasonReset) && syncAccountButton();
      return syncGlobalRanks(!1).catch(() => {
      }), r2;
    }
    if (!immediate && !force && now - (ui.lastCloudSaveMs || 0) < 12e3) return { ok: !1, skipped: !0 };
    ui.lastCloudSaveMs = now;
    let r = await cloudSave(engine.state);
    return r.queued && force && toast("\u5DF2\u4FDD\u5B58\u5728\u8FD9\u53F0\u8BBE\u5907\u4E0A\uFF0C\u8054\u7F51\u540E\u81EA\u52A8\u540C\u6B65", ""), syncGlobalRanks(!1).catch(() => {
    }), r;
  }
  async function refreshGlobalDailyBoard(dateKey) {
    if (!hasGfs()) return;
    let res = await fetchGlobalDailyBoard(dateKey, 50);
    res && (ui.globalBoard = res, ui.globalBoardDate = dateKey, engine && ui.tab === "trials" && ui.trialsSub === "daily" && renderTrialsView());
  }
  async function syncServerReferralOnBoot(urlRefCode) {
    if (!hasGfs() || !engine) return;
    if (isServerAuthMode()) {
      try {
        let res2 = await sendSocialOp({ op: "referral_op", sub: "init" });
        if (!res2) return;
        if (ui.serverRef = {
          ok: !0,
          code: res2.code,
          referredBy: res2.referredBy,
          inviteCount: res2.inviteCount,
          pendingRewards: res2.pendingRewards,
          claimedTiers: res2.claimedTiers,
          lastShareDay: res2.lastShareDay,
          serverDate: res2.serverDate
        }, urlRefCode && !res2.referredBy && urlRefCode !== res2.code)
          try {
            let b = await sendSocialOp({ op: "referral_op", sub: "bind_invite", refCode: urlRefCode });
            b?.inviterCode && (ui.serverRef.referredBy = b.inviterCode, ui.pendingRefCode = "", toast(`\u{1F381} \u5DF2\u81EA\u52A8\u7ED1\u5B9A\u597D\u53CB ${b.inviterName || b.inviterCode}\uFF01\u65B0\u4EBA\u793C\u5305\u5DF2\u5230\u8D26\uFF1A\u539F\u59CB\u6C64\u5238 \xD72 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD71 + 150 RNA`, "gold"));
          } catch {
          }
        if ((res2.pendingRewards || 0) > 0)
          try {
            let cl = await sendSocialOp({ op: "referral_op", sub: "claim_pending" });
            cl?.newlyClaimed > 0 && (ui.serverRef.claimedTiers = cl.claimedTiers || ui.serverRef.claimedTiers, sfx.milestone(), toast(`\u{1F381} \u6709 ${cl.newlyClaimed} \u4F4D\u597D\u53CB\u901A\u8FC7\u4F60\u7684\u94FE\u63A5\u52A0\u5165\uFF01\u5DF2\u81EA\u52A8\u53D1\u653E\u5361\u5305\u5238 \xD7${cl.newlyClaimed} + \u9AD8\u80FD\u8BF1\u53D8\u5242\uFF01`, "gold"));
          } catch {
          }
      } catch {
      }
      return;
    }
    let pMeta = getPlayerMeta(), res = await callReferralApi({
      action: "init",
      preferredCode: engine.state.referral.myCode,
      name: pMeta.playerName
    });
    if (!(!res || !res.ok)) {
      if (ui.serverRef = res, res.code && res.code !== engine.state.referral.myCode && (engine.state.referral.myCode = res.code), res.referredBy && !engine.state.referral.claimedInviterCode && (engine.state.referral.claimedInviterCode = res.referredBy), urlRefCode && !res.referredBy && urlRefCode !== res.code) {
        let b = await callReferralApi({
          action: "bind",
          refCode: urlRefCode,
          preferredCode: res.code,
          name: pMeta.playerName
        });
        b && b.ok && b.bound && (engine.state.referral.claimedInviterCode = b.inviterCode, engine.state.tickets.soup = (engine.state.tickets.soup || 0) + 2, engine.addMutagen("shiny", 1), engine.state.res.rna = (engine.state.res.rna || 0) + 150, ui.pendingRefCode = "", engine.save(), maybeCloudSave(!0), toast(`\u{1F381} \u5DF2\u81EA\u52A8\u7ED1\u5B9A\u597D\u53CB ${b.inviterName}\uFF01\u65B0\u4EBA\u793C\u5305\u5DF2\u5230\u8D26\uFF1A\u539F\u59CB\u6C64\u5238 \xD72 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD71 + 150 RNA`, "gold"));
      }
      if ((res.pendingRewards || 0) > 0) {
        let cl = await callReferralApi({ action: "claim_pending", preferredCode: res.code });
        if (cl && cl.ok && cl.newlyClaimed > 0) {
          let high = Math.max(1, engine.getHighestUnlockedStage()), rewardPackId = high >= 4 ? "multicell" : high >= 3 ? "eukaryote" : high >= 2 ? "prokaryote" : "soup";
          engine.state.tickets[rewardPackId] = (engine.state.tickets[rewardPackId] || 0) + cl.newlyClaimed;
          let affIds = engine.data.affinities.map((a) => a.id);
          for (let i = 0; i < cl.newlyClaimed; i++)
            engine.addMutagen(affIds[i % affIds.length], 1);
          engine.save(), maybeCloudSave(!0), sfx.milestone(), toast(`\u{1F381} \u6709 ${cl.newlyClaimed} \u4F4D\u597D\u53CB\u901A\u8FC7\u4F60\u7684\u94FE\u63A5\u52A0\u5165\uFF01\u5DF2\u81EA\u52A8\u53D1\u653E\u5361\u5305\u5238 \xD7${cl.newlyClaimed} + \u8C31\u7CFB\u8BF1\u53D8\u5242\uFF01`, "gold");
        }
      }
    }
  }
  function getPlayerMeta() {
    let user = accountMgr?.getCurrentUser();
    return user ? { playerId: `acc_${user.id || user.username}`, playerName: user.nickname || user.username, avatar: user.avatar || "\u{1F464}" } : { playerId: "guest", playerName: "\u6E38\u5BA2\u73A9\u5BB6", avatar: "\u{1F464}" };
  }
  function toastNewBadges(newBadges) {
    if (!(!Array.isArray(newBadges) || !newBadges.length))
      for (let raw of newBadges) {
        let b = typeof raw == "string" ? ACHIEVEMENT_BY_ID[raw] : raw;
        b && toast(`\u{1F396}\uFE0F \u89E3\u9501\u6210\u5C31\u5FBD\u7AE0\uFF1A${b.icon}\u300C${b.name || b.title}\u300D\uFF08\u53EF\u524D\u5F80\u300C\u6210\u5C31\u5FBD\u7AE0\u300D\u4F69\u6234\u81F3\u9876\u680F\uFF09`, "gold");
      }
  }
  function setTextIfChanged(el, text) {
    el && el.textContent !== text && (el.textContent = text);
  }
  function locText(zh) {
    return getLang() === "en" ? tr(zh) : zh;
  }
  function renderLockedMiniBackHtml(card) {
    return `<div class="card-back-mini" style="--rc:${card.color}" aria-hidden="true"><span class="card-back-sigil"></span></div>`;
  }
  function renderLockedCardBackHtml(card, { clickable = !0 } = {}) {
    let isEn = getLang() === "en", eraText = isEn ? tr(card.eraZh) : card.eraZh;
    return `
    <div class="tcg-card locked tcg-card-back ${clickable ? "clickable" : ""}" style="--rc:${card.color}" data-card-id="${card.id}">
      <div class="card-back-inner">
        <div class="card-back-frame">
          <div class="card-back-top">
            <span class="badge rarity">${card.rarity}</span>
            <span class="card-back-stage">S${card.stage}</span>
          </div>
          <div class="card-back-crest" aria-hidden="true">
            <span class="card-back-sigil"></span>
          </div>
          <div class="card-back-foot">
            <div class="card-back-q">${isEn ? "Undiscovered" : "\u672A\u53D1\u73B0"}</div>
            <div class="card-back-era">${escapeHtml(eraText)}</div>
          </div>
        </div>
      </div>
    </div>
  `;
  }
  function syncAccountButton() {
    let btn = document.getElementById("btnAccount");
    if (!btn || !accountMgr) return;
    let user = accountMgr.getCurrentUser(), high = engine ? engine.getHighestUnlockedStage() : 0, eraName = high > 0 ? engine.tierByStage[high]?.eraZh : "\u672A\u542F\u7A0B", eqBadge = engine?.state?.equippedBadge ? ACHIEVEMENT_BY_ID[engine.state.equippedBadge] : null, badgeTail = eqBadge ? ` \xB7 ${eqBadge.icon}${eqBadge.title}` : "";
    user ? (btn.className !== "account-pill logged" && (btn.className = "account-pill logged"), setTextIfChanged(btn, locText(`${user.avatar} ${user.nickname}${badgeTail || ` \xB7 ${eraName}`}`))) : hasAccountCloud() ? (btn.className !== "account-pill" && (btn.className = "account-pill"), setTextIfChanged(btn, locText("\u{1F464} \u767B\u5F55 / \u6CE8\u518C"))) : (btn.className !== "account-pill" && (btn.className = "account-pill"), setTextIfChanged(btn, locText(`\u{1F464} \u6E38\u5BA2${badgeTail || " \xB7 \u767B\u5F55/\u6CE8\u518C"}`)));
  }
  function reloadEngineForCurrentAccount() {
    engine && engine.save(), engine = new GameEngine(cardsData, accountMgr.getActiveSaveKey());
    let urlRef = normalizeInviteCode(new URLSearchParams(location.search).get("ref"));
    urlRef && urlRef !== engine.state.referral.myCode && !engine.state.referral.claimedInviterCode && (ui.pendingRefCode = urlRef), sfx.enabled = engine.state.sound !== !1;
    let btnSound = document.getElementById("btnSound");
    btnSound && (btnSound.textContent = sfx.enabled ? "\u{1F50A} \u97F3\u6548" : "\u{1F507} \u9759\u97F3"), syncAccountButton(), buildResBar(), renderCurrentTab(), updateLiveMetrics();
  }
  function renderTcgCardHtml(card, opts = {}) {
    let {
      variant = null,
      locked = !1,
      showQty = !1,
      isNew = !1,
      clickable = !0,
      eager = !1,
      showRate = !0,
      tiltable = !locked
    } = opts, totalCopies = engine.getTotalCopies(card.id), v = variant || engine.getBestOwnedVariant(card.id) || "normal", vObj = engine.variantById[v], zeroCopy = !locked && totalCopies === 0, cls = [
      "tcg-card",
      locked ? "locked" : `v-${v}`,
      zeroCopy ? "zero-copy" : "",
      clickable ? "clickable" : "",
      tiltable ? "tiltable" : ""
    ].filter(Boolean).join(" "), liveRate = locked ? card.rate : engine.getCardRate(card.id) || card.rate * (vObj?.mult || 1), star = locked ? 1 : engine.getCardStar(card.id), starBadgeText = star >= 2 ? "\u2605".repeat(star) : "";
    if (isTextMode2())
      return `
      <div class="${["tcg-card", "text-only", locked ? "locked" : "", zeroCopy ? "zero-copy" : "", clickable ? "clickable" : ""].filter(Boolean).join(" ")}" style="--rc:${card.color}" data-card-id="${card.id}">
        <div class="text-card-top">
          <div class="text-card-name">
            <span class="badge rarity">${card.rarity}</span>
            <span>${locked ? "\uFF1F\uFF1F\uFF1F" : escapeHtml(card.zh)}</span>
            ${starBadgeText ? `<span class="star-pill-inline">${starBadgeText}</span>` : ""}
          </div>
          <div class="text-card-badges">
            ${isNew ? '<span class="badge new">NEW</span>' : ""}
            ${!locked && v !== "normal" ? `<span class="badge v-${v}">${vObj.zh} \xD7${vObj.mult}</span>` : ""}
            ${showQty && !locked ? `<span class="mono muted" style="font-size:11px">\xD7${totalCopies}</span>` : ""}
          </div>
        </div>
        <div class="text-card-bot">
          <span>${locked ? `\u7B2C ${card.stage} \u9636 \xB7 ${card.eraZh}` : `${card.eraZh} \xB7 ${card.affZh.join("/")} \xB7 ${card.traitZh}`}</span>
          ${showRate ? `<span class="tcg-rate">${locked ? "\u2014" : `+${fmtNum(liveRate)} ${card.resZh}/s`}</span>` : ""}
        </div>
      </div>
    `;
    if (locked)
      return renderLockedCardBackHtml(card, { clickable });
    let leftBadge = `<span class="badge rarity">${card.rarity}</span>`, rightBadges = [];
    return isNew && rightBadges.push('<span class="badge new">NEW</span>'), !locked && v !== "normal" && rightBadges.push(`<span class="badge v-${v}">${vObj.zh} \xD7${vObj.mult}</span>`), `
    <div class="${cls}" style="--rc:${card.color}" data-card-id="${card.id}">
      <div class="tcg-inner">
        <div class="tcg-art-wrap">
          ${imgTag(card, { eager })}
          <div class="card-badges">
            <div>${leftBadge}</div>
            <div style="display:flex;gap:4px">${rightBadges.join("")}</div>
          </div>
          ${starBadgeText ? `<span class="card-star-badge" title="${star}\u2605">${starBadgeText}</span>` : ""}
          ${showQty && !locked ? `<span class="badge qty">\xD7${totalCopies}</span>` : ""}
        </div>
        <div class="tcg-meta">
          <div class="tcg-name">${locked ? "\uFF1F\uFF1F\uFF1F" : escapeHtml(card.zh)}</div>
          <div class="tcg-sub">
            <span title="${escapeHtml(locked ? card.eraZh : `${card.affZh.join("/")} \xB7 ${card.traitZh}`)}">${locked ? `${card.eraZh}` : `${card.affZh.join("/")} \xB7 ${card.traitZh}`}</span>
            ${showRate ? `<span class="tcg-rate">${locked ? "\u2014" : `+${fmtNum(liveRate)}/s`}</span>` : ""}
          </div>
        </div>
      </div>
      ${tiltable ? '<div class="tcg-glare"></div>' : ""}
    </div>
  `;
  }
  function buildResBar() {
    let bar = document.getElementById("resBar"), rates = engine.getProductionRates(), visible = engine.resList.filter(
      (r) => ui.showAllRes || r.id === "rna" || (engine.state.res[r.id] || 0) > 0 || (rates[r.id] || 0) > 0
    );
    bar.innerHTML = visible.map((r) => `
    <div class="res-chip" style="--rc:${r.color}" data-res-chip="${r.id}">
      <span class="res-dot"></span>
      <div class="res-info">
        <div class="res-top">
          <span class="res-name">${r.zh}</span>
          <span class="res-val" data-res-val="${r.id}">${fmtNum(engine.state.res[r.id] || 0)}</span>
        </div>
        <span class="res-rate ${(rates[r.id] || 0) > 0 ? "" : "zero"}" data-res-rate="${r.id}">
          +${fmtNum(rates[r.id] || 0)}/s
        </span>
      </div>
    </div>
  `).join("") + (visible.length < engine.resList.length || ui.showAllRes ? `
    <button class="ghost" id="btnToggleRes" style="font-size:12px;padding:5px 10px;flex-shrink:0">
      ${ui.showAllRes ? "\u6536\u8D77\u672A\u89E3\u9501" : `\u5C55\u5F00\u5168\u90E8 ${engine.resList.length} \u79CD\u8D44\u6E90`}
    </button>
  ` : "");
    let btn = document.getElementById("btnToggleRes");
    ui.resEls = {}, bar.querySelectorAll("[data-res-chip]").forEach((chip) => {
      let id = chip.dataset.resChip;
      ui.resEls[id] = { val: chip.querySelector("[data-res-val]"), rate: chip.querySelector("[data-res-rate]") };
    }), ui.resChipCount = visible.length, btn && (btn.onclick = () => {
      ui.showAllRes = !ui.showAllRes, buildResBar();
    });
  }
  function updateLiveMetrics({ full = !0 } = {}) {
    if (!engine) return;
    ui.metricsTick = (ui.metricsTick || 0) + 1;
    let revChanged = engine._rev !== ui.lastMetricsRev, doHeavy = full || revChanged || ui.metricsTick % 2 === 0;
    doHeavy && (ui.lastMetricsRev = engine._rev);
    let rates = engine.getProductionRates(), shown = ui.resEls && document.getElementById("resBar")?.contains(Object.values(ui.resEls)[0]?.val || null) ? ui.resChipCount || 0 : -1, shouldShow = 0;
    for (let r of engine.resList)
      (ui.showAllRes || r.id === "rna" || (engine.state.res[r.id] || 0) > 0 || (rates[r.id] || 0) > 0) && shouldShow++;
    if (shown !== shouldShow)
      buildResBar();
    else
      for (let r of engine.resList) {
        let refs = ui.resEls[r.id];
        if (refs && (setTextIfChanged(refs.val, fmtNum(engine.state.res[r.id] || 0)), refs.rate)) {
          let v = rates[r.id] || 0;
          setTextIfChanged(refs.rate, `+${fmtNum(v)}/s`), refs.rate.classList.contains("zero") !== v <= 0 && refs.rate.classList.toggle("zero", v <= 0);
        }
      }
    let freeRem = engine.getFreePackCooldownMs("soup"), isFreeReady = freeRem === 0;
    if (document.getElementById("badgeFree")?.classList.toggle("hidden", !isFreeReady), isFreeReady && !ui.soupFreeReady && ui.tab === "packs") {
      ui.soupFreeReady = !0, renderPacksView();
      return;
    }
    ui.soupFreeReady = isFreeReady;
    let bred = engine.drainBreedEvents();
    if (bred.length === 1) {
      let ev = bred[0];
      toast(`\u{1F331} \u751F\u673A\u7F81\u7ECA\u7E41\u884D\u4E86\u300C${ev.card.zh}\u300D${ev.variant === "shiny" ? "\uFF08\u2728\u95EA\u5149\uFF01\uFF09" : ""}`, "good");
    } else if (bred.length > 1) {
      let shinyCnt = bred.filter((x) => x.variant === "shiny").length;
      toast(`\u{1F331} \u751F\u673A\u7F81\u7ECA\u7E41\u884D\u4E86 ${bred.length} \u5F20\u7269\u79CD\u5361${shinyCnt ? `\uFF08\u542B ${shinyCnt} \u5F20\u95EA\u5149\uFF01\uFF09` : ""}`, "good");
    }
    let doneRes = engine.drainResearchEvents();
    for (let ev of doneRes)
      toast(`\u{1F52C} \u57FA\u56E0\u79D1\u6280\u300C${ev.name}\u300D\u5DF2\u5347\u7EA7\u81F3 Lv.${ev.level}\uFF01`, "good");
    if (doneRes.length && ui.tab === "stats" && ui.statsSub === "research") {
      renderStatsView();
      return;
    }
    if (ui.tab === "evolve") {
      let incSpeed = engine.getIncubationSpeedMult();
      for (let job of engine.state.incubations || []) {
        let el = document.querySelector(`.inc-slot-card[data-inc-uid="${job.uid}"]`);
        if (el) {
          if (job.status === "completed" && !el.classList.contains("ready")) {
            renderEvolveView();
            return;
          }
          if (job.status === "running") {
            let remSec = Math.max(0, (job.durationSec - job.elapsedSec) / incSpeed), pct = Math.min(100, job.elapsedSec / job.durationSec * 100), bar = el.querySelector("[data-inc-bar]");
            if (bar) {
              let w = `${pct.toFixed(1)}%`;
              bar.style.width !== w && (bar.style.width = w);
            }
            setTextIfChanged(el.querySelector("[data-inc-timer]"), locText(`\u5269\u4F59 ${fmtDuration(remSec * 1e3)}`));
          }
        }
      }
    }
    if (ui.tab === "stats" && ui.statsSub === "research")
      for (let job of engine.state.research?.active || []) {
        let el = document.querySelector(`.research-active-card[data-res-id="${job.id}"]`);
        if (!el) continue;
        let remSec = Math.max(0, job.durationSec - job.elapsedSec), pct = Math.min(100, job.elapsedSec / job.durationSec * 100), bar = el.querySelector("[data-res-bar]");
        if (bar) {
          let w = `${pct.toFixed(1)}%`;
          bar.style.width !== w && (bar.style.width = w);
        }
        setTextIfChanged(el.querySelector("[data-res-timer]"), locText(`\u5269\u4F59 ${fmtDuration(remSec * 1e3)}`));
      }
    if (ui.tab === "eco") {
      let breedEl = document.getElementById("ecoBreedTimer");
      if (breedEl) {
        let ev = engine.getBoardEvaluation();
        if (ev.verdantBreedInterval > 0) {
          let rem = Math.max(0, ev.verdantBreedInterval - (engine.state.breedTimer || 0));
          setTextIfChanged(breedEl, locText(`\u{1F331} \u4E0B\u6B21\u7E41\u884D\uFF1A${Math.ceil(rem)}s`));
        } else
          setTextIfChanged(breedEl, "");
      }
      for (let exp of engine.getExpeditions()) {
        let cardEl = document.querySelector(`.exp-card[data-exp-uid="${exp.uid}"]`);
        if (cardEl) {
          if (exp.status === "running") {
            let remSec = Math.max(0, (exp.durationSec - exp.elapsedSec) / (exp.speedMult || 1)), pct = Math.min(100, exp.elapsedSec / exp.durationSec * 100), bar = cardEl.querySelector("[data-exp-bar]");
            if (bar) {
              let w = `${pct.toFixed(1)}%`;
              bar.style.width !== w && (bar.style.width = w);
            }
            let txt = cardEl.querySelector("[data-exp-timer]");
            setTextIfChanged(txt, locText(`\u5269\u4F59 ${fmtDuration(remSec * 1e3)}\uFF08${exp.speedMult.toFixed(1)}\xD7\u901F\uFF09`));
          } else if (exp.status === "completed" && !cardEl.classList.contains("done")) {
            renderEcoView();
            return;
          }
        }
      }
    }
    let timerEl = document.querySelector('[data-free-timer="soup"]');
    if (timerEl && setTextIfChanged(timerEl, locText(isFreeReady ? "\u514D\u8D39\u5305\u5DF2\u5C31\u7EEA\uFF01" : `\u514D\u8D39\u51B7\u5374\uFF1A${fmtDuration(freeRem)}`)), !doHeavy) return;
    let craftable = engine.getCraftableCount(), badgeCraft = document.getElementById("badgeCraft");
    badgeCraft && (setTextIfChanged(badgeCraft, String(craftable)), badgeCraft.classList.toggle("hidden", craftable === 0));
    let doneExp = engine.getCompletedExpeditionCount(), badgeEco = document.getElementById("badgeEco");
    badgeEco && (setTextIfChanged(badgeEco, String(doneExp)), badgeEco.classList.toggle("hidden", doneExp === 0));
    let badgeTrials = document.getElementById("badgeTrials");
    if (badgeTrials) {
      let high = Math.max(1, engine.getHighestUnlockedStage()), hasCard = engine.getCollectionSummary().discovered > 0, towerPending = engine.state.tower?.status === "choose_buff", readyBosses = hasCard ? EXTINCTION_BOSSES.filter((b) => b.stage <= high && !engine.state.clearedBosses.includes(b.id)).length : 0, cnt = towerPending ? "!" : readyBosses > 0 ? String(readyBosses) : "";
      setTextIfChanged(badgeTrials, cnt), badgeTrials.classList.toggle("hidden", !cnt);
    }
    let claimableMilestones = engine.getClaimableMilestoneCount() + engine.getCodexMasteryStatus().claimableCount, badgeMilestone = document.getElementById("badgeMilestone");
    badgeMilestone && (setTextIfChanged(badgeMilestone, String(claimableMilestones)), badgeMilestone.classList.toggle("hidden", claimableMilestones === 0));
    let summary = engine.getCollectionSummary();
    setTextIfChanged(document.getElementById("badgeCodex"), `${summary.discovered}/${summary.total}`), (full || revChanged) && syncAccountButton();
    let btnCat = document.getElementById("btnCatalyze");
    if (btnCat && setTextIfChanged(btnCat, locText(`\u26A1 \u50AC\u5316\u539F\u59CB\u6C64 +${fmtNum(engine.getManualCatalyzeGain())} RNA`)), ui.tab === "packs" && ui.packBuyBtns?.length)
      for (let btn of ui.packBuyBtns) {
        if (!btn.isConnected) continue;
        let pid = btn.dataset.buyPack, times = Number(btn.dataset.times || 1), isFree = btn.dataset.free === "1", isTicket = btn.dataset.ticket === "1", dis;
        if (isTicket)
          dis = engine.getTicketCount(pid) < 1;
        else if (isFree)
          dis = engine.getFreePackCooldownMs(pid) !== 0;
        else {
          let effCost = engine.getPackEffectiveCost(pid, times);
          dis = !engine.isPackUnlocked(pid) || !engine.canAffordCost(effCost, 1);
        }
        btn.disabled !== dis && (btn.disabled = dis);
      }
    if (syncTutorialBadgeAndDock(), ui.tab === "evolve" && !ui.stageSession && ui.evoCardRefs?.length && (revChanged || full || ui.metricsTick % 3 === 0)) {
      for (let ref of ui.evoCardRefs) {
        if (!ref.cardEl.isConnected) continue;
        let st = engine.getRecipeStatus(ref.id);
        if (!st) continue;
        if (ref.cardEl.classList.toggle("ready", st.canCraft), ref.progBar) {
          let w = `${Math.round(st.progress * 100)}%`;
          ref.progBar.style.width !== w && (ref.progBar.style.width = w);
        }
        ref.progTxt && setTextIfChanged(ref.progTxt, `${Math.round(st.progress * 100)}%`);
        let cost = st.costs[0];
        ref.costWrap && (ref.costWrap.classList.toggle("ok", cost.ok), ref.costWrap.classList.toggle("lack", !cost.ok)), ref.haveEl && setTextIfChanged(ref.haveEl, locText(`\uFF08\u73B0\u6709 ${fmtNum(cost.have)}\uFF09`)), ref.craftBtn && (ref.craftBtn.disabled !== !st.canCraft && (ref.craftBtn.disabled = !st.canCraft), ref.craftBtn.classList.toggle("good", st.canCraft));
      }
      let onlyReadyBtn = document.getElementById("btnOnlyReady");
      onlyReadyBtn && setTextIfChanged(onlyReadyBtn, locText(`${ui.evolveOnlyReady ? "\u2713 \u4EC5\u770B\u5F53\u524D\u53EF\u5408\u6210" : "\u4EC5\u770B\u5F53\u524D\u53EF\u5408\u6210"} (${craftable})`));
    }
  }
  function renderPacksView() {
    if (!engine) return;
    let main = document.getElementById("mainView"), summary = engine.getCollectionSummary(), freeRem = engine.getFreePackCooldownMs("soup");
    ui.soupFreeReady = freeRem === 0;
    let highestStage = engine.getHighestUnlockedStage(), guide = engine.getNextStepGuide(), tutSum = getTutorialSummary(engine, getLang()), coachHtml = tutSum.allClaimed || tutSum.dismissed ? `
    <div class="coach-banner">
      <div style="min-width:0;flex:1">
        <div style="font-weight:800;font-size:14px">\u{1F9ED} ${escapeHtml(guide.title)}</div>
        <div class="muted" style="font-size:12px;margin-top:2px">${escapeHtml(guide.detail)}</div>
      </div>
      <button class="primary" id="btnCoachAction">${escapeHtml(guide.actionLabel)}</button>
    </div>
  ` : "", eraRibbonHtml = `
    <div class="era-ribbon">
      ${engine.data.tiers.map((t) => {
      let st = summary.byStage[t.stage], unlocked = st.discovered > 0, isCurrent = t.stage === highestStage;
      return `
          <div class="era-node ${unlocked ? "unlocked" : ""} ${isCurrent ? "current" : ""}" style="--rc:${t.color}" data-jump-roadmap="${t.stage}" title="\u70B9\u51FB\u67E5\u770B\u7B2C ${t.stage} \u9636\u300C${t.eraZh}\u300D\u83B7\u53D6\u6D41\u7A0B">
            <div class="era-s">S${t.stage} \xB7 ${t.rarity}</div>
            <div class="era-n">${t.eraZh}</div>
            <div class="era-c">${st.discovered}/${st.total}</div>
          </div>
        `;
    }).join("")}
    </div>
  `, milestones = engine.getMilestonesStatus(), focusMile = milestones.find((m) => m.claimable) || milestones.find((m) => !m.claimed) || milestones[milestones.length - 1], milestoneHtml = focusMile ? `
    <div class="milestone-bar ${focusMile.claimable ? "claimable" : ""}">
      <div style="min-width:0">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="badge ${focusMile.claimable ? "new" : ""}" style="${focusMile.claimed ? "background:var(--good);color:#0b0e14" : ""}">
            ${focusMile.claimable ? "\u{1F381} \u53EF\u9886\u53D6" : focusMile.claimed ? "\u2713 \u5DF2\u5168\u90E8\u8FBE\u6210" : "\u{1F3AF} \u91CC\u7A0B\u7891\u5956\u52B1"}
          </span>
          <b>${escapeHtml(focusMile.title)}</b>
          <span class="muted" style="font-size:12px">${escapeHtml(focusMile.desc)}</span>
        </div>
        <div class="muted" style="font-size:12px;margin-top:3px">
          \u8FDB\u5EA6\uFF1A<span class="mono" style="color:var(--text)">${focusMile.progressText}</span> \xB7 \u5956\u52B1\uFF1A<span class="mono" style="color:var(--gold)">${formatRewardText(focusMile.reward)}</span>
        </div>
      </div>
      <div style="display:flex;gap:8px;align-items:center">
        ${focusMile.claimable ? `<button class="gold" id="btnClaimFocusMile" data-claim-mile="${focusMile.id}">\u9886\u53D6\u5956\u52B1</button>` : `<button class="ghost" id="btnViewAllMiles" style="font-size:12px">\u5168\u90E8\u91CC\u7A0B\u7891 (${milestones.filter((m) => m.claimed).length}/${milestones.length})</button>`}
      </div>
    </div>
  ` : "", packHtml = engine.data.packs.map((p) => {
      let meta = PACK_META[p.id] || { icon: "\u{1F3B4}", color: "#38bdf8", desc: "" }, dailyInfo = engine.getPackDailyInfo(p.id), eff1 = engine.getPackEffectiveCost(p.id, 1), eff10 = engine.getPackEffectiveCost(p.id, 10), costEntry = Object.entries(eff1)[0], cost10Entry = Object.entries(eff10)[0], costText = `${fmtNum(costEntry[1])} ${engine.resById[costEntry[0]].zh}`, cost10Text = `${fmtNum(cost10Entry[1])} ${engine.resById[cost10Entry[0]].zh}`, unlockSt = engine.getPackUnlockStatus(p.id), oddsHtml = Object.entries(p.odds).map(([r, prob]) => `<span class="odds-pill" style="--rc:${engine.tierByRarity[r].color}">${r} ${(prob * 100).toFixed(prob < 0.01 ? 1 : 0)}%</span>`).join(""), pityCount = engine.state.pity[p.id] || 0, pityHtml = p.pity ? `
      <div style="margin-top:4px">
        <div style="display:flex;justify-content:space-between;font-size:11px">
          <span>${p.pity.packs} \u5305\u5FC5\u51FA ${p.pity.min}</span>
          <span class="mono">${pityCount} / ${p.pity.packs}</span>
        </div>
        <div class="pity-bar"><i style="width:${Math.min(100, pityCount / p.pity.packs * 100)}%"></i></div>
      </div>
    ` : "", guaranteeHtml = p.guarantee ? `<div>\u4FDD\u5E95\uFF1A\u672B\u5F20\u81F3\u5C11 <b>${p.guarantee.min}</b></div>` : "", freeHtml = p.free_every_hours ? `
      <div data-free-timer="${p.id}" style="color:${freeRem === 0 ? "var(--good)" : "var(--text-dim)"};font-weight:${freeRem === 0 ? 700 : 400}">
        ${freeRem === 0 ? "\u514D\u8D39\u5305\u5DF2\u5C31\u7EEA\uFF01" : `\u514D\u8D39\u51B7\u5374\uFF1A${fmtDuration(freeRem)}`}
      </div>
    ` : "", dailyPriceTag = dailyInfo.escalated ? `<div class="pack-quota-warn">\u4ECA\u65E5\u5DF2\u8D2D ${dailyInfo.count} \u5305 \xB7 \u9636\u68AF\u4EF7 \xD7${dailyInfo.mult.toFixed(2)}\uFF08\u6B21\u65E5\u91CD\u7F6E\uFF0C\u5238\u4E0D\u6DA8\u4EF7\uFF09</div>` : `<div class="pack-quota-ok">\u4ECA\u65E5\u539F\u4EF7\u989D\u5EA6\uFF1A${dailyInfo.remainingQuota} / ${dailyInfo.quota}\uFF08\u5238\u4E0D\u6DA8\u4EF7\uFF09</div>`, can1 = unlockSt.unlocked && engine.canAffordCost(eff1, 1), can10 = unlockSt.unlocked && engine.canAffordCost(eff10, 1), tickets = engine.getTicketCount(p.id);
      return `
      <div class="pack-card ${unlockSt.unlocked ? "" : "locked-pack"}" style="--pc:${meta.color}">
        ${isTextMode2() ? `
          <div class="pack-text-head" style="--pc:${meta.color}">
            <div class="pack-text-title">${unlockSt.unlocked ? "" : "[\u672A\u89E3\u9501] "}${p.zh}</div>
            <div class="pack-text-sub">${p.cards} \u5F20 / \u5305 \xB7 ${costText}</div>
          </div>
        ` : `
          <div class="pack-foil">
            <div class="pack-crimp top"></div>
            <div class="pack-icon">${unlockSt.unlocked ? meta.icon : "\u{1F512}"}</div>
            <div class="pack-title">${p.zh}</div>
            <div class="pack-count">${p.cards} \u5F20 / \u5305 \xB7 ${costText}</div>
            <div class="pack-crimp bot"></div>
          </div>
        `}
        <div style="font-size:12px;color:var(--text-dim)">${meta.desc}</div>
        <div class="pack-odds">${oddsHtml}</div>
        ${tickets > 0 ? `<div style="font-size:12px;color:var(--gold);font-weight:700">\u{1F39F}\uFE0F \u6301\u6709\u514D\u8D39\u5361\u5305\u5238 \xD7${tickets}</div>` : ""}
        ${unlockSt.unlocked || tickets > 0 ? `
          <div class="pack-meta">
            ${freeHtml}
            ${dailyPriceTag}
            ${guaranteeHtml}
            ${pityHtml}
          </div>
          <div class="pack-actions">
            ${tickets > 0 ? `
              <button class="gold" data-buy-pack="${p.id}" data-ticket="1" data-times="1">\u{1F39F}\uFE0F \u7528\u5238\u514D\u8D39\u5F00 (${tickets})</button>
              ${tickets >= 10 ? `<button class="gold" data-buy-pack="${p.id}" data-ticket="1" data-times="10">\u{1F39F}\uFE0F \u7528\u5238\u5F00 10 \u5305 (${tickets})</button>` : ""}
            ` : p.free_every_hours && freeRem === 0 ? `
              <button class="good" data-buy-pack="${p.id}" data-free="1" data-times="1">\u514D\u8D39\u6495\u5F00</button>
            ` : `
              <button class="primary" data-buy-pack="${p.id}" data-times="1" ${can1 ? "" : "disabled"}>\u5F00 1 \u5305 (${costText})</button>
            `}
            ${unlockSt.unlocked ? `<button class="btn-x10" data-buy-pack="${p.id}" data-times="10" ${can10 ? "" : "disabled"} title="\u9010\u5305\u8BA1\u5165\u5F53\u65E5\u9636\u68AF\u4EF7\uFF1A${cost10Text}">\xD710 \u901F\u5F00 (${cost10Text})</button>` : ""}
          </div>
        ` : `
          <div class="pack-lock-box">
            <div style="font-weight:700">\u{1F512} \u672A\u89E3\u9501\uFF08${escapeHtml(unlockSt.progressText)}\uFF09</div>
            <div style="margin-top:2px;opacity:0.9">${escapeHtml(unlockSt.hint)}</div>
          </div>
          <div class="pack-actions">
            <button data-goto-roadmap="1">\u67E5\u770B\u83B7\u53D6\u8DEF\u7EBF</button>
          </div>
        `}
      </div>
    `;
    }).join(""), ownedMutagens = MUTAGEN_LIST.filter((m) => engine.getMutagenCount(m.id) > 0), mutagenBarHtml = ownedMutagens.length ? `
    <div class="mutagen-bar">
      <span style="font-weight:700">\u{1F9EA} \u5B9A\u5411\u8BF1\u53D8\u5242\u6CE8\u5165\uFF1A</span>
      ${ownedMutagens.map((m) => {
      let active = engine.state.activeMutagen === m.id;
      return `<button class="mutagen-chip ${active ? "active" : ""}" style="--mc:${m.color}" data-toggle-mutagen="${m.id}" title="${escapeHtml(m.short)}">${m.icon} ${m.name} \xD7${engine.getMutagenCount(m.id)}${active ? " \xB7 \u5DF2\u6FC0\u6D3B" : ""}</button>`;
    }).join("")}
      <span class="muted" id="mutagenStatusTip" style="font-size:11px;margin-left:auto">${engine.state.activeMutagen ? `\u4E0B\u6B21\u5F00\u5305\u5C06\u6D88\u8017 1 \u652F\u300C${MUTAGEN_DEFS[engine.state.activeMutagen]?.name || ""}\u300D\uFF1A${MUTAGEN_DEFS[engine.state.activeMutagen]?.short || ""}` : "\u70B9\u9009\u6FC0\u6D3B\u540E\u5F00\u5305\u81EA\u52A8\u6D88\u8017 1 \u652F"}</span>
    </div>
  ` : `
    <div class="mutagen-bar">
      <span class="muted">\u{1F4A1} \u6311\u6218\u300C\u6F14\u5316\u8BD5\u70BC\u300D\u53EF\u8D62\u53D6\u6C38\u4E45\u57FA\u56E0\u9057\u7269\u4E0E\u5B9A\u5411\u8BF1\u53D8\u5242\uFF0C\u5F00\u5305\u65F6\u5B9A\u5411\u63D0\u9AD8\u76EE\u6807\u8C31\u7CFB\u6216\u95EA\u5149/\u53D8\u5F02\u51FA\u7387\u3002</span>
      <button class="ghost" id="btnMutagenGoTrials" style="margin-left:auto;font-size:12px">\u524D\u5F80\u6F14\u5316\u8BD5\u70BC \u2192</button>
    </div>
  `, refSt = engine.getReferralStatus(), pendingRef = ui.pendingRefCode && !refSt.claimedInviterCode && ui.pendingRefCode !== refSt.myCode ? ui.pendingRefCode : "", inviteBannerHtml = pendingRef ? `
    <div class="invite-banner">
      <div style="min-width:0;flex:1">
        <div style="font-weight:800;font-size:14px">\u{1F381} \u6536\u5230\u597D\u53CB\u9080\u8BF7\u7801 <span class="mono">${escapeHtml(pendingRef)}</span>\uFF01</div>
        <div class="muted" style="font-size:12px;margin-top:2px">\u7ACB\u9886\u65B0\u4EBA\u5927\u793C\u5305\uFF1A<b>\u539F\u59CB\u6C64\u5361\u5305\u5238 \xD72 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD71 + 150 RNA</b>\uFF0C\u5E76\u81EA\u52A8\u751F\u6210\u56DE\u6267\u7801\u53D1\u56DE\u7ED9\u597D\u53CB\u9886\u5956\u3002</div>
      </div>
      <button class="gold" id="btnQuickRedeemInvite">\u7ACB\u5373\u9886\u53D6\u65B0\u4EBA\u793C\u5305</button>
    </div>
  ` : "", showCompactStarter = !tutSum.allClaimed && !tutSum.dismissed;
    main.innerHTML = `
    ${inviteBannerHtml}
    ${coachHtml}
    ${eraRibbonHtml}
    ${milestoneHtml}
    <div class="starter-banner ${showCompactStarter ? "compact" : ""}">
      <div>
        <div style="font-weight:700;font-size:${showCompactStarter ? "13.5px" : "15px"}">
          ${showCompactStarter ? `\u5DF2\u6536\u96C6 ${summary.discovered} / ${summary.total} \u79CD \xB7 \u5DF2\u5F00 ${engine.state.stats.packsOpened} \u5305 \xB7 \u5DF2\u8FDB\u5316 ${engine.state.stats.evolutions} \u6B21` : summary.discovered === 0 ? "\u6B22\u8FCE\u6765\u5230\u539F\u59CB\u6D77\u6D0B\uFF01\u5148\u6495\u5F00\u514D\u8D39\u7684\u300C\u539F\u59CB\u6C64\u5361\u5305\u300D\u83B7\u53D6\u7B2C\u4E00\u6279\u5206\u5B50\u5361\u5427" : `\u5F53\u524D\u5DF2\u6536\u96C6 ${summary.discovered} / ${summary.total} \u79CD\u751F\u547D\u5F62\u6001 \xB7 \u5DF2\u5F00 ${engine.state.stats.packsOpened} \u5305 \xB7 \u5DF2\u8FDB\u5316 ${engine.state.stats.evolutions} \u6B21`}
        </div>
        ${showCompactStarter ? "" : '<div class="muted" style="font-size:12px;margin-top:2px">\u7B2C 1\u20136 \u9636\u53EF\u901A\u8FC7\u5361\u5305\u9010\u9636\u89E3\u9501\u83B7\u53D6\uFF1B\u7B2C 7\u201310 \u9636\uFF08\u667A\u6167\u90E8\u843D \u2192 \u5947\u70B9\uFF09\u4EC5\u80FD\u901A\u8FC7\u5408\u6210\u8FDB\u5316\u89E3\u9501\u3002</div>'}
      </div>
      <div style="display:flex;gap:8px;align-items:center">
        <button class="gold" id="btnCatalyze">\u26A1 \u50AC\u5316\u539F\u59CB\u6C64 +${fmtNum(engine.getManualCatalyzeGain())} RNA</button>
      </div>
    </div>

    <div class="panel-header">
      <div>
        <h2>\u6F14\u5316\u5361\u5305\u5546\u5E97</h2>
        <div class="panel-sub">\u5361\u5305\u9700\u6309\u6F14\u5316\u9636\u6BB5\u9010\u4E00\u89E3\u9501\uFF1B\u4EF7\u683C\u4E0E\u4EA7\u51FA\u66F2\u7EBF\u5DF2\u8C03\u4F18\uFF0C\u5F62\u6210\u7A33\u5B9A\u7684\u6302\u673A \u2192 \u5F00\u5305 \u2192 \u5408\u6210\u95ED\u73AF</div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
        <button class="${refSt.pendingClaimableCount > 0 ? "gold" : "primary"}" id="btnOpenShareModal">\u{1F381} \u5206\u4EAB\u9886\u5361\u5305${refSt.pendingClaimableCount > 0 ? ` (${refSt.pendingClaimableCount})` : ""}</button>
        <button class="ghost" id="btnOpenRoadmapHead">\u{1F9ED} \u67E5\u770B\u5B8C\u6574 10 \u9636\u83B7\u53D6\u6D41\u7A0B</button>
      </div>
    </div>

    ${mutagenBarHtml}
    <div class="packs-grid">${packHtml}</div>
  `;
    let btnQuickInvite = document.getElementById("btnQuickRedeemInvite");
    btnQuickInvite && (btnQuickInvite.onclick = async () => {
      try {
        if (isServerAuthMode()) {
          let b = await sendSocialOp({ op: "referral_op", sub: "bind_invite", refCode: pendingRef });
          ui.serverRef && b?.inviterCode && (ui.serverRef.referredBy = b.inviterCode);
        } else {
          let meta = getPlayerMeta();
          engine.redeemInviteCode(pendingRef, meta.playerName);
        }
        ui.pendingRefCode = "", sfx.milestone(), isTextMode2() || burstElement(btnQuickInvite, { color: ["#fbbf24", "#34d399", "#38bdf8", "#ffffff"], count: 40, speed: 6 }), toast("\u5DF2\u9886\u65B0\u4EBA\u793C\u5305\uFF1A\u539F\u59CB\u6C64\u5238 \xD72 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD71 + 150 RNA\uFF01", "gold"), renderPacksView(), updateLiveMetrics(), openShareModal();
      } catch (err) {
        toast(err.message, "warn");
      }
    });
    let btnShare = document.getElementById("btnOpenShareModal");
    btnShare && (btnShare.onclick = () => {
      sfx.click(), openShareModal();
    });
    let btnCoachAction = document.getElementById("btnCoachAction");
    btnCoachAction && (btnCoachAction.onclick = () => {
      sfx.click(), guide.actionType === "free_soup" ? startPackOpening("soup", { useFree: !0, count: 1 }) : guide.actionType === "evolve_stage" ? (ui.evolveStage = guide.actionPayload, ui.evolveOnlyReady = !1, switchTab("evolve")) : guide.actionType === "tab" && switchTab(guide.actionPayload);
    }), document.getElementById("btnOpenRoadmapHead").onclick = () => {
      sfx.click(), switchTab("roadmap");
    };
    let btnMutTrials = document.getElementById("btnMutagenGoTrials");
    btnMutTrials && (btnMutTrials.onclick = () => {
      sfx.click(), switchTab("trials");
    }), main.querySelectorAll("[data-toggle-mutagen]").forEach((btn) => {
      btn.onclick = () => {
        let mid = btn.dataset.toggleMutagen;
        try {
          let nextId = engine.state.activeMutagen === mid ? null : mid;
          engine.setActiveMutagen(nextId), isServerAuthMode() && queueOptimisticMutagen(nextId), nextId === null ? toast(`\u5DF2\u53D6\u6D88\u6FC0\u6D3B\u300C${MUTAGEN_DEFS[mid].name}\u300D`, "") : toast(`\u5DF2\u6FC0\u6D3B\u300C${MUTAGEN_DEFS[mid].name}\u300D\uFF0C\u4E0B\u6B21\u5F00\u5305\u751F\u6548\uFF01`, "good"), sfx.click(), main.querySelectorAll("[data-toggle-mutagen]").forEach((b) => {
            let id = b.dataset.toggleMutagen, m = MUTAGEN_DEFS[id], active = nextId === id;
            b.classList.toggle("active", active), m && setTextIfChanged(b, locText(`${m.icon} ${m.name} \xD7${engine.getMutagenCount(id)}${active ? " \xB7 \u5DF2\u6FC0\u6D3B" : ""}`));
          });
          let tip = document.getElementById("mutagenStatusTip");
          tip && setTextIfChanged(tip, locText(nextId ? `\u4E0B\u6B21\u5F00\u5305\u5C06\u6D88\u8017 1 \u652F\u300C${MUTAGEN_DEFS[nextId]?.name || ""}\u300D\uFF1A${MUTAGEN_DEFS[nextId]?.short || ""}` : "\u70B9\u9009\u6FC0\u6D3B\u540E\u5F00\u5305\u81EA\u52A8\u6D88\u8017 1 \u652F"));
        } catch (err) {
          toast(err.message, "warn");
        }
      };
    }), main.querySelectorAll("[data-jump-roadmap]").forEach((node) => {
      node.onclick = () => {
        sfx.click(), ui.roadmapFocusStage = Number(node.dataset.jumpRoadmap), switchTab("roadmap");
      };
    }), main.querySelectorAll("[data-goto-roadmap]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), switchTab("roadmap");
      };
    });
    let btnClaim = document.getElementById("btnClaimFocusMile");
    btnClaim && (btnClaim.onclick = () => handleClaimMilestone(btnClaim.dataset.claimMile, btnClaim));
    let btnAllMiles = document.getElementById("btnViewAllMiles");
    btnAllMiles && (btnAllMiles.onclick = () => {
      sfx.click(), switchTab("stats");
    }), document.getElementById("btnCatalyze").onclick = (e) => {
      let gain = engine.manualCatalyze();
      if (gain <= 0) return;
      isServerAuthMode() && queueServerCatalyze(1), sfx.click();
      let rect = e.currentTarget.getBoundingClientRect(), x = e.clientX || rect.left + rect.width / 2, y = e.clientY || rect.top;
      spawnFloatText(x, y - 10, `+${fmtNum(gain)} RNA`, "#fbbf24"), burstParticles(x, y, { color: ["#fbbf24", "#38bdf8", "#ffffff"], count: 10, speed: 3.1, gravity: 0.09, size: 3, decay: 0.03 }), updateLiveMetrics({ full: !1 });
    }, ui.packBuyBtns = [...main.querySelectorAll("[data-buy-pack]")], ui.packBuyBtns.forEach((btn) => {
      btn.onclick = () => {
        let pid = btn.dataset.buyPack, isFree = btn.dataset.free === "1", isTicket = btn.dataset.ticket === "1", times = Number(btn.dataset.times || 1);
        startPackOpening(pid, { useFree: isFree, useTicket: isTicket, count: times, triggerEl: btn });
      };
    });
  }
  async function handleClaimMilestone(id, sourceEl) {
    if (isServerAuthMode()) {
      try {
        let res = engine.claimMilestone(id);
        sfx.milestone(), sourceEl && burstElement(sourceEl, { color: ["#fbbf24", "#fde68a", "#34d399", "#38bdf8", "#ffffff"], count: 38, speed: 5.8 }), toast(`\u91CC\u7A0B\u7891\u300C${res.title}\u300D\u5956\u52B1\u5DF2\u9886\u53D6\uFF1A${formatRewardText(res.reward)}`, "gold"), renderCurrentTab(), updateLiveMetrics({ full: !0 }), sendMetaOp({ op: "claim_reward", kind: "milestone", id }).then(() => {
          engine && updateLiveMetrics({ full: !1 });
        }).catch((err) => toast(err.message, "warn"));
      } catch (err) {
        toast(err.message, "warn");
      }
      return;
    }
    await withBusyButton(sourceEl, async () => {
      try {
        let res = engine.claimMilestone(id);
        sfx.milestone(), sourceEl && burstElement(sourceEl, { color: ["#fbbf24", "#fde68a", "#34d399", "#38bdf8", "#ffffff"], count: 38, speed: 5.8 }), toast(`\u91CC\u7A0B\u7891\u300C${res.title}\u300D\u5956\u52B1\u5DF2\u9886\u53D6\uFF1A${formatRewardText(res.reward)}`, "gold"), renderCurrentTab(), updateLiveMetrics();
      } catch (err) {
        toast(err.message, "warn");
      }
    });
  }
  function buildEcoBoardPaneHtml() {
    let sum = engine.getBoardRateSummary(), ev = sum.eval, slotsHtml = [];
    for (let i = 0; i < sum.capacity; i++) {
      let sl = ev.slots[i];
      if (sl) {
        let role = TRAIT_ROLES[sl.card.trait];
        slotsHtml.push(`
        <div class="eco-slot">
          <div class="slot-card-frame">${renderTcgCardHtml(sl.card, { clickable: !0, showQty: !0, showRate: !1 })}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;gap:4px">
            <span class="role-badge" title="${escapeHtml(role?.desc || "")}">${role?.role || sl.card.traitZh}</span>
            <span class="mono" style="color:var(--good);font-weight:700">+${fmtNum(sl.finalRate)} ${sl.card.resZh}/s</span>
          </div>
          <div class="slot-buffs">
            ${sl.buffTags.map((t) => `<span class="buff-tag">${escapeHtml(t)}</span>`).join("") || '<span class="muted" style="font-size:10px">\u65E0\u76F8\u90BB\u589E\u76CA</span>'}
          </div>
          <div class="slot-actions">
            <button data-move-slot="${i}" data-move-dir="-1" ${i === 0 ? "disabled" : ""} title="\u5DE6\u79FB">\u2190</button>
            <button data-move-slot="${i}" data-move-dir="1" ${i === ev.slots.length - 1 ? "disabled" : ""} title="\u53F3\u79FB">\u2192</button>
            <button class="danger" data-unequip="${sl.id}">\u4E0B\u9635</button>
          </div>
        </div>
      `);
      } else
        slotsHtml.push(`
        <div class="eco-slot empty" data-open-eco-picker="${i}">
          <div style="font-size:22px">\uFF0B</div>
          <div style="font-size:12px;font-weight:700">\u69FD\u4F4D ${i + 1}</div>
          <div style="font-size:11px">\u70B9\u51FB\u9009\u62E9\u5361\u724C\u4E0A\u9635</div>
        </div>
      `);
    }
    let synergyHtml = sum.activeSynergies.map((s) => {
      let active = !!s.activeTier, desc = active ? `\u5DF2\u6FC0\u6D3B(${s.activeTier.count})\uFF1A${s.activeTier.summary}` : `\u4E0B\u4E00\u6863(${s.nextTier.count})\uFF1A${s.nextTier.summary}`;
      return `
      <div class="synergy-chip ${active ? "active" : ""}" style="--sc:${s.color}">
        <div class="synergy-top">
          <span>${s.icon} ${s.name}</span>
          <span class="mono">${s.count} / ${s.nextTier ? s.nextTier.count : s.activeTier.count}</span>
        </div>
        <div class="synergy-desc">${escapeHtml(desc)}</div>
      </div>
    `;
    }).join("");
    return {
      sum,
      html: `
      <div class="eco-section-bar">
        <div class="pill-group">
          ${[0, 1, 2].map((i) => `<button class="pill ${engine.state.activePreset === i ? "active" : ""}" data-preset="${i}">\u9884\u8BBE ${i + 1}</button>`).join("")}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="primary" id="btnAutoBoard">\u2728 \u4E00\u952E\u6700\u4F18\u4E0A\u9635</button>
          <button id="btnClearBoard">\u6E05\u7A7A\u751F\u6001\u76D8</button>
        </div>
      </div>
      <div class="synergy-bar">${synergyHtml}</div>
      <div class="eco-board-grid">${slotsHtml.join("")}</div>
    `
    };
  }
  function bindEcoBoardPaneActions(pane) {
    if (!pane) return;
    pane.querySelectorAll("[data-card-id]").forEach((el) => {
      el.onclick = () => openCardDetail(el.dataset.cardId);
    }), pane.querySelectorAll("[data-preset]").forEach((b) => {
      b.onclick = () => {
        sfx.click();
        let idx = Number(b.dataset.preset);
        try {
          engine.switchPreset(idx), isServerAuthMode() && queueOptimisticBoard(), renderEcoBoardPane(), updateLiveMetrics({ full: !1 });
        } catch (err) {
          toast(err.message, "warn");
        }
      };
    });
    let btnAuto = pane.querySelector("#btnAutoBoard");
    btnAuto && (btnAuto.onclick = () => {
      try {
        engine.autoBuildBoard(), isServerAuthMode() && queueOptimisticBoard(), sfx.click(), toast("\u5DF2\u6309\u4EA7\u51FA\u4E0E 2/4 \u8C31\u7CFB\u7F81\u7ECA\u81EA\u52A8\u6392\u5E03\u751F\u6001\u76D8\uFF01", "good"), renderEcoBoardPane(), updateLiveMetrics({ full: !1 });
      } catch (err) {
        toast(err.message, "warn");
      }
    });
    let btnClear = pane.querySelector("#btnClearBoard");
    btnClear && (btnClear.onclick = () => {
      try {
        engine.clearBoard(), isServerAuthMode() && queueOptimisticBoard(), sfx.click(), renderEcoBoardPane(), updateLiveMetrics({ full: !1 });
      } catch (err) {
        toast(err.message, "warn");
      }
    }), pane.querySelectorAll("[data-unequip]").forEach((b) => {
      b.onclick = () => {
        try {
          engine.unequipCard(b.dataset.unequip), isServerAuthMode() && queueOptimisticBoard(), sfx.click(), renderEcoBoardPane(), updateLiveMetrics({ full: !1 });
        } catch (err) {
          toast(err.message, "warn");
        }
      };
    }), pane.querySelectorAll("[data-move-slot]").forEach((b) => {
      b.onclick = () => {
        let from = Number(b.dataset.moveSlot), dir = Number(b.dataset.moveDir);
        try {
          engine.moveBoardSlot(from, from + dir), isServerAuthMode() && queueOptimisticBoard(), sfx.click(), renderEcoBoardPane(), updateLiveMetrics({ full: !1 });
        } catch (err) {
          toast(err.message, "warn");
        }
      };
    }), pane.querySelectorAll("[data-open-eco-picker]").forEach((el) => {
      el.onclick = () => openEcoPickerModal();
    });
  }
  function renderEcoBoardPane() {
    let pane = document.getElementById("ecoBoardPane");
    if (!pane || !engine) return;
    let { sum, html } = buildEcoBoardPaneHtml();
    pane.innerHTML = html, bindEcoBoardPaneActions(pane);
    let cEl = document.getElementById("ecoSumCount"), bEl = document.getElementById("ecoSumBoard"), bnEl = document.getElementById("ecoSumBench");
    cEl && setTextIfChanged(cEl, locText(`\u69FD\u4F4D ${sum.count} / ${sum.capacity}`)), bEl && setTextIfChanged(bEl, locText(`\u76D8\u9762 ${fmtNum(sum.boardTotal)}/s`)), bnEl && setTextIfChanged(bnEl, locText(`\u4ED3\u5E93 ${fmtNum(sum.benchTotal)}/s`));
  }
  function renderEcoView() {
    if (!engine) return;
    let main = document.getElementById("mainView"), boardBuilt = buildEcoBoardPaneHtml(), sum = boardBuilt.sum, exps = engine.getExpeditions(), refreshCd = engine.getExpeditionRefreshCooldownMs(), expsHtml = exps.map((exp) => {
      let affZh = engine.affById[exp.reqAff]?.zh || exp.reqAff, traitZh = exp.reqTrait ? engine.data.traits.find((t) => t.id === exp.reqTrait)?.zh || exp.reqTrait : null, rewardLabel = exp.rewardType === "ticket" ? `\u{1F39F}\uFE0F ${engine.packById[exp.rewardPackId]?.zh || "\u5361\u5305"}\u5238 \xD71 + ${fmtNum(exp.rewardResAmt)} ${engine.resById[exp.rewardRes]?.zh || ""}` : exp.rewardType === "card" ? `\u{1F9EC} \u7F3A\u53E3\u4EB2\u4EE3\u5361 \xD71 + ${fmtNum(exp.rewardResAmt)} ${engine.resById[exp.rewardRes]?.zh || ""}` : `\u{1F4E6} ${fmtNum(exp.rewardResAmt)} ${engine.resById[exp.rewardRes]?.zh || ""}`, pct = exp.status === "completed" ? 100 : exp.status === "running" ? Math.min(100, exp.elapsedSec / exp.durationSec * 100) : 0, remSec = exp.status === "running" ? Math.max(0, (exp.durationSec - exp.elapsedSec) / (exp.speedMult || 1)) : 0, kindZh = exp.kind === "long" ? "\u8FDC\u5F81" : exp.kind === "medium" ? "\u91C7\u6837" : "\u52D8\u63A2";
      return `
      <div class="exp-card ${exp.status === "completed" ? "done" : exp.status === "running" ? "running" : ""}" data-exp-uid="${exp.uid}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <div>
            <span class="badge">${kindZh} \xB7 S${exp.tierStage || 1}</span>
            <b style="margin-left:4px">${escapeHtml(exp.title)}</b>
          </div>
          <span class="muted mono" style="font-size:11px">\u9700 ${exp.slotsNeed} \u5F20</span>
        </div>
        <div class="muted" style="font-size:12px">${escapeHtml(exp.desc)}</div>
        <div class="exp-tags">
          <span class="exp-tag">\u5339\u914D\u8C31\u7CFB\uFF1A${affZh}</span>
          ${traitZh ? `<span class="exp-tag">\u52A0\u5206\u7279\u6027\uFF1A${traitZh}</span>` : ""}
          ${exp.minStage > 1 ? `<span class="exp-tag">\u2265 \u7B2C ${exp.minStage} \u9636</span>` : ""}
          <span class="exp-tag">\u57FA\u7840\u8017\u65F6\uFF1A${fmtDuration(exp.durationSec * 1e3)}</span>
        </div>
        <div style="font-size:12px"><b>\u5956\u52B1\uFF1A</b><span style="color:var(--gold)">${escapeHtml(rewardLabel)}</span></div>
        ${exp.status === "running" ? `
          <div class="exp-prog"><i data-exp-bar style="width:${pct.toFixed(1)}%"></i></div>
          <div style="display:flex;justify-content:space-between;font-size:11px" class="muted mono">
            <span data-exp-timer>\u5269\u4F59 ${fmtDuration(remSec * 1e3)}\uFF08${(exp.speedMult || 1).toFixed(1)}\xD7\u901F\uFF09</span>
            <span>\u5927\u6210\u529F ${Math.round((exp.greatChance || 0.15) * 100)}%</span>
          </div>
          <div class="exp-actions">
            <button disabled>\u6D3E\u9063\u4E2D\uFF1A${exp.assigned.map((id) => escapeHtml(engine.cardById[id]?.zh || id)).join("\u3001")}</button>
            <button class="danger" style="flex:0 0 auto" data-recall-exp="${exp.uid}" title="\u7ACB\u5373\u653E\u5F03\u672C\u8F6E\u5956\u52B1\u5E76\u91CA\u653E\u9501\u5B9A\u5361\u724C">\u53EC\u56DE</button>
          </div>
        ` : exp.status === "completed" ? `
          <div class="exp-prog"><i style="width:100%"></i></div>
          <div class="exp-actions">
            <button class="gold" data-claim-exp="${exp.uid}">\u{1F381} \u9886\u53D6\u5956\u52B1\uFF08\u542B\u5927\u6210\u529F\u5224\u5B9A\uFF09</button>
          </div>
        ` : `
          <div class="exp-actions">
            <button class="good" data-quick-exp="${exp.uid}">\u{1F916} \u667A\u80FD\u6311\u95F2\u7F6E\u5361\u51FA\u53D1</button>
            <button data-pick-exp="${exp.uid}">\u624B\u52A8\u9009\u5361</button>
          </div>
        `}
      </div>
    `;
    }).join("");
    main.innerHTML = `
    <div class="panel-header">
      <div>
        <h2>\u{1F9EC} \u6D3B\u8DC3\u751F\u6001\u76D8\u4E0E 6 \u8C31\u7CFB\u7F81\u7ECA</h2>
        <div class="panel-sub">\u4E0A\u9635\u5361\u4EAB\u6709 100% \u4EA7\u51FA + \u76F8\u90BB\u7AD9\u4F4D\u589E\u76CA + \u7F81\u7ECA\u52A0\u6210\uFF1B\u672A\u4E0A\u9635\u95F2\u7F6E\u5361\u4EC5 15% \u4EA7\u51FA\uFF08\u4F46\u53EF\u6D3E\u53BB\u4E0B\u65B9\u59D4\u6258\u6253\u5DE5\uFF01\uFF09</div>
      </div>
      <div class="eco-summary-pills">
        <span class="badge" id="ecoSumCount" style="padding:4px 10px">\u69FD\u4F4D ${sum.count} / ${sum.capacity}</span>
        <span class="badge" id="ecoSumBoard" style="padding:4px 10px;color:var(--good)">\u76D8\u9762 ${fmtNum(sum.boardTotal)}/s</span>
        <span class="badge" id="ecoSumBench" style="padding:4px 10px">\u4ED3\u5E93 ${fmtNum(sum.benchTotal)}/s</span>
        <span id="ecoBreedTimer" class="mono" style="font-size:12px;color:var(--good)"></span>
      </div>
    </div>

    <div id="ecoBoardPane">${boardBuilt.html}</div>

    <div class="panel-header" style="margin-top:12px">
      <div>
        <h2>\u{1F9ED} \u95F2\u7F6E\u5361\u6F14\u5316\u6D3E\u9063\u59D4\u6258</h2>
        <div class="panel-sub">\u4F18\u5148\u6D3E\u51FA\u95F2\u7F6E\u5361\u4E0E\u591A\u4F59\u526F\u672C\uFF08\u81EA\u52A8\u4FDD\u62A4\u751F\u6001\u76D8\u6838\u5FC3 1 \u5F20\uFF09\uFF1B\u6D3E\u300C\u8FDF\u7F13\u300D\u7279\u6027\u53EF\u5927\u5E45\u52A0\u901F\uFF0C\u5339\u914D\u8C31\u7CFB/\u7279\u6027\u63D0\u5347\u5927\u6210\u529F\u7387\uFF01</div>
      </div>
      <button id="btnRefreshExp">${refreshCd === 0 ? "\u{1F504} \u514D\u8D39\u5237\u65B0\u59D4\u6258" : `\u{1F504} \u5237\u65B0\u59D4\u6258 (${engine.getExpeditionRefreshCost()} RNA / ${fmtDuration(refreshCd)}\u540E\u514D\u8D39)`}</button>
    </div>

    <div class="exp-grid">${expsHtml}</div>
  `, bindEcoBoardPaneActions(document.getElementById("ecoBoardPane")), document.getElementById("btnRefreshExp").onclick = (e) => withBusyButton(e.currentTarget, async () => {
      try {
        isServerAuthMode() ? await sendExpOp({ op: "exp_op", sub: "refresh", free: refreshCd === 0 }) : engine.refreshOpenExpeditions(), sfx.click(), toast("\u672A\u5F00\u59CB\u7684\u59D4\u6258\u5DF2\u5237\u65B0\uFF01", "good"), renderEcoView(), updateLiveMetrics();
      } catch (err) {
        toast(err.message, "warn");
      }
    }), main.querySelectorAll("[data-quick-exp]").forEach((b) => {
      b.onclick = () => withBusyButton(b, async () => {
        let uid = b.dataset.quickExp, team = engine.autoPickExpeditionTeam(uid), exp = engine.getExpeditions().find((e) => e.uid === uid);
        if (team.length < exp.slotsNeed) {
          toast(`\u7A7A\u95F2\u53EF\u6D3E\u9063\u5361\u724C\u4E0D\u8DB3\uFF08\u9700\u8981 ${exp.slotsNeed} \u5F20\u672A\u4E0A\u9635\u6216\u591A\u4F59\u526F\u672C\uFF0C\u5F53\u524D\u4EC5 ${team.length} \u5F20\uFF09`, "warn");
          return;
        }
        try {
          let gc = 0.15, effSec = exp.durationSec;
          if (isServerAuthMode()) {
            let res = await sendExpOp({ op: "exp_op", sub: "start", uid, cardIds: team });
            gc = res.exp?.greatChance ?? gc, effSec = res.exp ? res.exp.durationSec / (res.exp.speedMult || 1) : effSec;
          } else {
            let res = engine.startExpedition(uid, team);
            gc = res.eval.greatChance, effSec = res.eval.effectiveSec;
          }
          trackGameEvent("expedition_started", { kind: exp.kind }), sfx.click(), toast(`\u5DF2\u51FA\u53D1\uFF01\u5927\u6210\u529F\u7387 ${Math.round(gc * 100)}%\uFF08\u9884\u8BA1 ${fmtDuration(effSec * 1e3)}\uFF09`, "good"), renderEcoView(), updateLiveMetrics();
        } catch (err) {
          toast(err.message, "warn");
        }
      });
    }), main.querySelectorAll("[data-recall-exp]").forEach((b) => {
      b.onclick = async () => {
        await openConfirmModal({
          title: "\u786E\u8BA4\u53EC\u56DE\u59D4\u6258\uFF1F",
          message: "\u5C06\u653E\u5F03\u672C\u6B21\u59D4\u6258\u8FDB\u5EA6\u4E0E\u5956\u52B1\uFF0C\u5E76\u7ACB\u5373\u91CA\u653E\u9501\u5B9A\u7684\u5361\u724C\u3002",
          confirmText: "\u786E\u8BA4\u53EC\u56DE",
          cancelText: "\u53D6\u6D88",
          danger: !0
        }) && await withBusyButton(b, async () => {
          try {
            isServerAuthMode() ? await sendExpOp({ op: "exp_op", sub: "recall", uid: b.dataset.recallExp }) : engine.recallExpedition(b.dataset.recallExp), sfx.click(), toast("\u5DF2\u53EC\u56DE\u59D4\u6258\uFF0C\u5361\u724C\u5DF2\u89E3\u9664\u9501\u5B9A", ""), renderEcoView(), updateLiveMetrics();
          } catch (err) {
            toast(err.message, "warn");
          }
        });
      };
    }), main.querySelectorAll("[data-pick-exp]").forEach((b) => {
      b.onclick = () => openExpeditionPickerModal(b.dataset.pickExp);
    }), main.querySelectorAll("[data-claim-exp]").forEach((b) => {
      b.onclick = () => withBusyButton(b, async () => {
        try {
          let rep;
          if (isServerAuthMode()) {
            let raw = await sendExpOp({ op: "exp_op", sub: "claim", uid: b.dataset.claimExp });
            rep = {
              ...raw,
              resZh: engine.resById[raw.res]?.zh || raw.res,
              bonusCards: (raw.bonusCards || []).map((bc) => ({
                card: engine.cardById[bc.cardId],
                variant: bc.variant,
                isNew: bc.isNew
              })).filter((bc) => bc.card)
            };
          } else
            rep = engine.claimExpedition(b.dataset.claimExp);
          rep.isGreat ? (sfx.milestone(), celebrateRarePull(b, { stage: 4, variant: "shiny", color: "#fbbf24", onBurst: () => sfx.firework(0.8) })) : sfx.recycle();
          let parts = [`+${fmtNum(rep.resGain)} ${rep.resZh}`];
          rep.ticketGained && parts.push(`\u{1F39F}\uFE0F ${rep.ticketGained.zh}\u5238 \xD71`);
          for (let bc of rep.bonusCards) parts.push(`${bc.card.zh}${bc.variant === "shiny" ? "(\u95EA\u5149)" : ""}`);
          toast(`${rep.isGreat ? "\u{1F31F} \u5927\u6210\u529F\uFF01" : "\u59D4\u6258\u5B8C\u6210\uFF01"}${parts.join(" \xB7 ")}`, rep.isGreat ? "gold" : "good"), renderEcoView(), updateLiveMetrics();
        } catch (err) {
          toast(err.message, "warn");
        }
      });
    });
  }
  function openEcoPickerModal() {
    let overlay = document.getElementById("detailOverlay"), box = document.getElementById("detailModal");
    box.className = "picker-modal", box.style.maxWidth = "", box.style.width = "";
    let candidates = engine.data.cards.filter((c) => engine.getTotalCopies(c.id) > 0 && !engine.isOnBoard(c.id)).map((c) => ({ card: c, rate: engine.getCardRate(c.id) })).sort((a, b) => b.rate - a.rate);
    box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
      <div>
        <h3 style="margin:0">\u9009\u62E9\u4E0A\u9635\u5361\u724C</h3>
        <div class="muted" style="font-size:12px">\u70B9\u51FB\u5373\u53EF\u653E\u5165\u751F\u6001\u76D8\uFF0C\u4EAB\u6709 100% \u4EA7\u51FA\u5E76\u89E6\u53D1\u8C31\u7CFB\u7F81\u7ECA\u4E0E\u7AD9\u4F4D\u52A0\u6210</div>
      </div>
      <button class="ghost" id="btnClosePicker">\u2715</button>
    </div>
    <div class="picker-grid">
      ${candidates.length ? candidates.map(({ card: c }) => {
      let role = TRAIT_ROLES[c.trait];
      return `
          <button class="picker-item" style="--rc:${c.color}" data-pick-board="${c.id}">
            <div style="display:flex;align-items:center;gap:8px;min-width:0">
              ${isTextMode2() ? "" : `<div class="picker-thumb">${imgTag(c)}</div>`}
              <div style="min-width:0">
                <div style="font-weight:700;font-size:13px">${escapeHtml(c.zh)} <span class="badge rarity" style="--rc:${c.color}">${c.rarity}</span></div>
                <div class="muted" style="font-size:11px">${c.affZh.join("/")} \xB7 ${role?.role || c.traitZh}</div>
              </div>
            </div>
            <span class="mono" style="color:var(--good);font-size:11px;flex-shrink:0">${fmtNum(c.rate)}/s</span>
          </button>
        `;
    }).join("") : '<div class="muted">\u6CA1\u6709\u5176\u4ED6\u53EF\u4E0A\u9635\u7684\u5361\u724C\u4E86\uFF0C\u5148\u53BB\u5F00\u5361\u5305\u5427\uFF01</div>'}
    </div>
  `, overlay.classList.remove("hidden"), document.getElementById("btnClosePicker").onclick = () => overlay.classList.add("hidden"), box.querySelectorAll("[data-pick-board]").forEach((btn) => {
      btn.onclick = () => {
        try {
          engine.equipCard(btn.dataset.pickBoard), isServerAuthMode() && queueOptimisticBoard(), sfx.click(), overlay.classList.add("hidden"), renderEcoView(), updateLiveMetrics();
        } catch (err) {
          toast(err.message, "warn");
        }
      };
    });
  }
  function openExpeditionPickerModal(uid) {
    let exp = engine.getExpeditions().find((e) => e.uid === uid);
    if (!exp || exp.status !== "open") return;
    let overlay = document.getElementById("detailOverlay"), box = document.getElementById("detailModal");
    box.className = "picker-modal", box.style.maxWidth = "", box.style.width = "";
    let picked = [], renderBody = () => {
      let pickedCount = {};
      for (let id of picked) pickedCount[id] = (pickedCount[id] || 0) + 1;
      let ev = evaluateExpeditionTeam(exp, picked, engine), pool = engine.data.cards.filter((c) => c.stage >= exp.minStage && engine.getAvailableForExpedition(c.id) > 0).sort((a, b) => {
        let ma = (exp.reqAff && a.aff.includes(exp.reqAff) ? 10 : 0) + (exp.reqTrait && a.trait === exp.reqTrait ? 8 : 0) + (a.trait === "sluggish" ? 6 : 0);
        return (exp.reqAff && b.aff.includes(exp.reqAff) ? 10 : 0) + (exp.reqTrait && b.trait === exp.reqTrait ? 8 : 0) + (b.trait === "sluggish" ? 6 : 0) - ma || a.stage - b.stage;
      });
      box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
        <div>
          <h3 style="margin:0">\u6D3E\u9063\u9009\u5361\uFF1A${escapeHtml(exp.title)}\uFF08${picked.length}/${exp.slotsNeed}\uFF09</h3>
          <div class="muted" style="font-size:12px">\u9884\u8BA1\u5927\u6210\u529F\uFF1A<b style="color:var(--gold)">${Math.round(ev.greatChance * 100)}%</b> \xB7 \u901F\u5EA6\u500D\u7387\uFF1A<b>${(ev.speedMult * engine.getExpeditionRelicSpeedMult()).toFixed(2)}\xD7</b>${engine.getExpeditionRelicSpeedMult() > 1 ? "\uFF08\u542B\u9057\u7269\u52A0\u901F\uFF09" : ""}\uFF08\u4EC5\u5217\u672A\u4E0A\u9635\u6216\u591A\u4F59\u7A7A\u95F2\u526F\u672C\uFF09</div>
        </div>
        <button class="ghost" id="btnClosePicker">\u2715</button>
      </div>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:center">
        <button class="good" id="btnConfirmExp" ${ev.ok ? "" : "disabled"}>\u786E\u8BA4\u51FA\u53D1</button>
        <button id="btnClearPick">\u6E05\u7A7A\u91CD\u9009</button>
        <span class="muted" style="font-size:12px">${ev.ok ? ev.matchedTags.join(" \xB7 ") : escapeHtml(ev.reason)}</span>
      </div>
      <div class="picker-grid">
        ${pool.length ? pool.map((c) => {
        let avail = engine.getAvailableForExpedition(c.id), used = pickedCount[c.id] || 0, role = TRAIT_ROLES[c.trait];
        return `
            <button class="picker-item ${used > 0 ? "selected" : ""}" style="--rc:${c.color}" data-toggle-exp="${c.id}">
              <div style="display:flex;align-items:center;gap:8px;min-width:0">
                ${isTextMode2() ? "" : `<div class="picker-thumb">${imgTag(c)}</div>`}
                <div style="min-width:0">
                  <div style="font-weight:700;font-size:13px">${escapeHtml(c.zh)} <span class="badge rarity" style="--rc:${c.color}">${c.rarity}</span></div>
                  <div class="muted" style="font-size:11px">${c.affZh.join("/")} \xB7 ${role?.role || c.traitZh}</div>
                </div>
              </div>
              <span class="mono" style="font-size:11px;flex-shrink:0">\u5DF2\u9009${used}/${avail}</span>
            </button>
          `;
      }).join("") : '<div class="muted">\u5F53\u524D\u6CA1\u6709\u6EE1\u8DB3\u6761\u4EF6\u7684\u7A7A\u95F2\u5361\u724C\uFF08\u751F\u6001\u76D8\u6838\u5FC3 1 \u5F20\u5DF2\u53D7\u4FDD\u62A4\uFF09\u3002</div>'}
      </div>
    `, document.getElementById("btnClosePicker").onclick = () => overlay.classList.add("hidden"), document.getElementById("btnClearPick").onclick = () => {
        picked.length = 0, renderBody();
      }, document.getElementById("btnConfirmExp").onclick = (e) => withBusyButton(e.currentTarget, async () => {
        try {
          isServerAuthMode() ? await sendExpOp({ op: "exp_op", sub: "start", uid, cardIds: [...picked] }) : engine.startExpedition(uid, picked), trackGameEvent("expedition_started", { kind: exp.kind }), sfx.click(), overlay.classList.add("hidden"), toast(`\u300C${exp.title}\u300D\u5DF2\u51FA\u53D1\uFF01`, "good"), renderEcoView(), updateLiveMetrics();
        } catch (err) {
          toast(err.message, "warn");
        }
      }), box.querySelectorAll("[data-toggle-exp]").forEach((btn) => {
        btn.onclick = () => {
          let id = btn.dataset.toggleExp, avail = engine.getAvailableForExpedition(id), curCnt = picked.filter((x) => x === id).length;
          picked.length < exp.slotsNeed && curCnt < avail ? picked.push(id) : curCnt > 0 && picked.splice(picked.indexOf(id), 1), renderBody();
        };
      });
    };
    renderBody(), overlay.classList.remove("hidden");
  }
  function renderRoadmapView() {
    let main = document.getElementById("mainView"), roadmap = engine.getStageRoadmap(), guide = engine.getNextStepGuide();
    if (main.innerHTML = `
    <div class="panel-header">
      <div>
        <h2>\u{1F9ED} 10 \u9636\u6F14\u5316\u83B7\u53D6\u6D41\u7A0B</h2>
        <div class="panel-sub">\u5B8C\u6574\u5C55\u793A\u6BCF\u4E00\u9636\u7269\u79CD\u4EA7\u51FA\u4EC0\u4E48\u8D44\u6E90\u3001\u80FD\u4ECE\u54EA\u4E9B\u5361\u5305\u6389\u843D\u3001\u4EE5\u53CA\u5408\u6210\u8FDB\u5316\u6240\u9700\u6750\u6599\uFF08\u7B2C 7\u201310 \u9636\u4EC5\u9650\u5408\u6210\uFF09</div>
      </div>
      <button class="primary" id="btnGuideBack">${escapeHtml(guide.actionLabel)}</button>
    </div>

    <div class="roadmap-list">
      ${roadmap.map((row) => {
      let dropHtml = row.canDropFromPack ? row.dropPacks.map((dp) => `<span class="roadmap-source-tag pack">${dp.unlocked ? "\u2713" : "\u{1F512}"} ${dp.zh} ${(dp.prob * 100).toFixed(dp.prob < 0.01 ? 1 : 0)}%</span>`).join("") : '<span class="roadmap-source-tag synth-only">\u4EC5\u9650\u5408\u6210\u8FDB\u5316\uFF08\u5361\u5305\u65E0\u6CD5\u5F00\u51FA\uFF09</span>';
      return `
          <div class="roadmap-card ${row.isNextFocus ? "focus" : ""} ${row.unlocked ? "unlocked" : ""}" style="--rc:${row.color}" id="rm-stage-${row.stage}">
            <div>
              <div style="display:flex;align-items:center;gap:6px">
                <span class="badge rarity" style="--rc:${row.color}">${row.rarity}</span>
                <b style="font-size:15px">${row.stage}. ${row.eraZh}</b>
              </div>
              <div class="muted mono" style="font-size:12px;margin-top:4px">
                \u5DF2\u6536\u96C6 ${row.discovered} / ${row.total} \xB7 ${row.unlocked ? "\u5DF2\u89E3\u9501" : row.isNextFocus ? "\u4E0B\u4E00\u76EE\u6807" : "\u672A\u5230\u8FBE"}
              </div>
              <div class="roadmap-samples">
                ${row.sampleCards.map(
        (sc) => isTextMode2() ? `<button class="text-sample-chip ${sc.discovered ? "" : "locked"}" style="--rc:${sc.color}" data-inspect="${sc.id}">${sc.discovered ? escapeHtml(sc.zh) : "???"}</button>` : `<div class="roadmap-sample ${sc.discovered ? "" : "locked"}" style="--rc:${sc.color}" data-inspect="${sc.id}" title="${sc.discovered ? sc.zh : "\u672A\u53D1\u73B0\u7269\u79CD"}">
                      ${sc.discovered ? '<img src="' + artUrl(sc) + '" alt="' + escapeHtml(getLang() === "en" && sc.name || sc.zh) + '" width="' + (sc.w || 640) + '" height="' + (sc.h || 700) + '" loading="lazy">' : renderLockedMiniBackHtml(sc)}
                    </div>`
      ).join("")}
              </div>
            </div>

            <div style="min-width:0">
              <div style="margin-bottom:4px">
                <span class="muted" style="font-size:12px">\u4EA7\u51FA\u8D44\u6E90\uFF1A</span>
                <b style="color:${row.color}">${row.resZh}</b>
                <span class="muted" style="font-size:12px">\uFF08${row.nextUsage}\uFF09</span>
              </div>
              <div style="margin-bottom:4px">
                <span class="muted" style="font-size:12px">\u5F00\u5305\u6389\u843D\uFF1A</span>${dropHtml}
              </div>
              <div style="font-size:12px">
                <span class="muted">\u5408\u6210\u516C\u5F0F\uFF1A</span><span>${escapeHtml(row.synthSummary)}</span>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:6px;min-width:116px">
              ${row.canDropFromPack ? '<button class="ghost" style="border-color:var(--border);font-size:12px" data-go-pack="1">\u53BB\u5F00\u5361\u5305</button>' : ""}
              ${row.stage >= 2 ? `<button class="${row.isNextFocus ? "primary" : ""}" style="font-size:12px" data-go-evo="${row.stage}">\u53BB\u5408\u6210 ${row.stage} \u9636</button>` : ""}
              <button class="ghost" style="font-size:12px" data-go-codex="${row.stage}">\u770B\u56FE\u9274 (${row.discovered}/${row.total})</button>
            </div>
          </div>
        `;
    }).join("")}
    </div>
  `, document.getElementById("btnGuideBack").onclick = () => {
      sfx.click(), guide.actionType === "free_soup" ? (switchTab("packs"), startPackOpening("soup", { useFree: !0, count: 1 })) : guide.actionType === "evolve_stage" ? (ui.evolveStage = guide.actionPayload, ui.evolveOnlyReady = !1, switchTab("evolve")) : guide.actionType === "tab" && switchTab(guide.actionPayload);
    }, main.querySelectorAll("[data-inspect]").forEach((el) => {
      el.onclick = () => openCardDetail(el.dataset.inspect);
    }), main.querySelectorAll("[data-go-pack]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), switchTab("packs");
      };
    }), main.querySelectorAll("[data-go-evo]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), ui.evolveStage = Number(btn.dataset.goEvo), ui.evolveOnlyReady = !1, switchTab("evolve");
      };
    }), main.querySelectorAll("[data-go-codex]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), ui.codexStage = Number(btn.dataset.goCodex), switchTab("codex");
      };
    }), ui.roadmapFocusStage) {
      let target = document.getElementById(`rm-stage-${ui.roadmapFocusStage}`);
      ui.roadmapFocusStage = null, target && target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
  async function startPackOpening(packId, { useFree = !1, useTicket = !1, count = 1, triggerEl = null }) {
    if (ui.packOpeningBusy) return;
    let pack = engine?.packById?.[packId];
    if (!pack) {
      toast("\u672A\u77E5\u5361\u5305", "warn");
      return;
    }
    if (count === 1 && !isTextMode2() && isServerAuthMode()) {
      if (useTicket) {
        if ((engine.state.tickets?.[packId] || 0) < 1) {
          toast("\u6CA1\u6709\u53EF\u7528\u7684\u514D\u8D39\u5361\u5305\u5238", "warn");
          return;
        }
      } else if (useFree) {
        if (!pack.free_every_hours || (engine.getFreePackCooldownMs(packId) || 0) > 0) {
          toast("\u514D\u8D39\u5361\u5305\u5C1A\u672A\u51B7\u5374\u5B8C\u6210", "warn");
          return;
        }
      } else {
        let unlockSt = engine.getPackUnlockStatus(packId);
        if (!unlockSt.unlocked) {
          toast(`\u8BE5\u5361\u5305\u5C1A\u672A\u89E3\u9501\uFF1A${unlockSt.hint || ""}`, "warn");
          return;
        }
        if (!engine.canAffordCost(engine.getPackEffectiveCost(packId, 1))) {
          toast("\u8D44\u6E90\u4E0D\u8DB3", "warn");
          return;
        }
      }
      ui.packOpeningBusy = !0, sfx.click();
      let session = {
        type: "pack",
        pack,
        pulls: [],
        loading: !0,
        torn: !1,
        flipped: []
      };
      ui.stageSession = session, renderStageModal(), sendCoreOp({ op: "open_pack", packId, useFree: !!useFree, useTicket: !!useTicket, count: 1 }).then((res) => {
        let pulls = (res.pulls || []).map((p) => ({ card: engine.cardById[p.cardId], variant: p.variant, isNew: p.isNew })).filter((p) => p.card), consumedMut = res.mutagensConsumed || {};
        trackGameEvent("pack_opened", { pack: packId, via: useTicket ? "ticket" : useFree ? "free" : "res", count: 1 });
        let mutEntries = Object.entries(consumedMut).filter(([, n]) => n > 0);
        if (mutEntries.length) {
          let msg = mutEntries.map(([mid, n]) => `${MUTAGEN_DEFS[mid]?.name || mid} \xD7${n}`).join("\u3001");
          toast(`\u{1F9EA} \u5DF2\u6CE8\u5165\u6D88\u8017\uFF1A${msg}`, "gold");
        }
        if (preloadCardArt(pulls.map((p) => p.card)), ui.stageSession !== session) {
          updateLiveMetrics(), renderCurrentTab();
          return;
        }
        if (session.pulls = pulls, session.flipped = pulls.map(() => !1), session.loading = !1, session.torn)
          session.justTorn = !0, renderStageModal();
        else {
          let boosterEl = document.getElementById("booster3d");
          boosterEl && boosterEl.style.setProperty("--peek", getPackPeekColor(pulls));
        }
        updateLiveMetrics();
      }).catch((err) => {
        ui.stageSession === session && closeStage(), toast(err.message, "warn");
      }).finally(() => {
        ui.packOpeningBusy = !1;
      });
      return;
    }
    ui.packOpeningBusy = !0, await withBusyButton(triggerEl, async () => {
      try {
        let pulls, consumedMut;
        if (isServerAuthMode()) {
          let res = await sendCoreOp({ op: "open_pack", packId, useFree: !!useFree, useTicket: !!useTicket, count });
          pulls = (res.pulls || []).map((p) => ({ card: engine.cardById[p.cardId], variant: p.variant, isNew: p.isNew })).filter((p) => p.card), consumedMut = res.mutagensConsumed || {};
        } else
          pulls = engine.openPack(packId, { useFree, useTicket, count }), consumedMut = engine.drainLastMutagensConsumed();
        trackGameEvent("pack_opened", { pack: packId, via: useTicket ? "ticket" : useFree ? "free" : "res", count });
        let mutEntries = Object.entries(consumedMut).filter(([, n]) => n > 0);
        if (mutEntries.length) {
          let msg = mutEntries.map(([mid, n]) => `${MUTAGEN_DEFS[mid]?.name || mid} \xD7${n}`).join("\u3001");
          toast(`\u{1F9EA} \u5DF2\u6CE8\u5165\u6D88\u8017\uFF1A${msg}`, "gold");
        }
        preloadCardArt(pulls.map((p) => p.card)), count > 1 ? (isTextMode2() || sfx.tear(), ui.stageSession = { type: "x10", pack, pulls }) : isTextMode2() ? (sfx.click(), ui.stageSession = {
          type: "pack",
          pack,
          pulls,
          torn: !0,
          justTorn: !1,
          flipped: pulls.map(() => !0)
        }) : (sfx.click(), ui.stageSession = {
          type: "pack",
          pack,
          pulls,
          torn: !1,
          flipped: pulls.map(() => !1)
        }), renderStageModal(), updateLiveMetrics();
      } catch (err) {
        toast(err.message, "warn");
      } finally {
        ui.packOpeningBusy = !1;
      }
    });
  }
  function showRareBanner(card, variant) {
    if (isTextMode2()) return;
    let tier = getPullTier(card.stage, variant);
    document.querySelectorAll(".rare-banner").forEach((b) => b.remove());
    let el = document.createElement("div");
    el.className = `rare-banner tier-${tier} ${variant === "primal" ? "primal" : ""}`, variant === "primal" ? el.textContent = `\u{1F308} \u539F\u521D\u53D8\u4F53 \xD730 \xB7 \u5B87\u5B99\u89C9\u9192 \xB7 ${card.zh}` : tier >= 5 ? el.textContent = `\u{1F30C} ${card.rarity} ${card.rarityZh} \u964D\u4E16 \xB7 ${card.zh}` : variant === "mutant" ? el.textContent = `\u{1F52E} \u53D8\u5F02\u53D8\u4F53 \xD78 \u964D\u4E34 \xB7 ${card.zh}` : tier === 4 ? el.textContent = `\u{1F525} ${card.rarity} ${card.rarityZh} \u964D\u4E34 \xB7 ${card.zh}` : variant === "shiny" ? el.textContent = `\u2728 \u95EA\u5149\u53D8\u4F53 \xD72.5 \xB7 ${card.zh}` : el.textContent = `\u{1F386} ${card.rarity} ${card.rarityZh} \u964D\u4E34 \xB7 ${card.zh}`, document.body.appendChild(el);
    let ttl = tier >= 5 ? 3200 : tier >= 4 ? 2750 : 2250;
    setTimeout(() => el.remove(), ttl);
  }
  function celebrateFlip(slotEl, pull) {
    if (isTextMode2()) return;
    let { card, variant } = pull, tier = getPullTier(card.stage, variant);
    tier <= 0 || (slotEl && tier >= 2 && slotEl.classList.add(`pulled-t${tier}`), celebrateRarePull(slotEl, {
      stage: card.stage,
      variant,
      color: card.color,
      onBurst: () => sfx.firework(tier >= 5 ? 1.45 : tier >= 4 ? 1.25 : 1),
      onDrop: (lvl) => lvl >= 3 ? sfx.cosmicDrop() : sfx.epicDrop(lvl)
    }), tier >= 2 && showRareBanner(card, variant));
  }
  function syncPackRevealHeader(modal, s) {
    if (!modal || !s || s.type !== "pack") return;
    let allFlipped = s.flipped.every(Boolean), titleEl = modal.querySelector("#stageHeadTitle");
    titleEl && (titleEl.textContent = allFlipped ? `${s.pack.zh} \xB7 \u5F00\u5305\u7ED3\u679C\uFF08${s.pulls.length} \u5F20\uFF09` : `${s.pack.zh} \xB7 \u70B9\u51FB\u5361\u80CC\u7FFB\u5F00\uFF08${s.flipped.filter(Boolean).length} / ${s.pulls.length}\uFF09`);
    let actionsEl = modal.querySelector("#stageHeadActions");
    if (actionsEl && allFlipped) {
      let again = getOpenAgainSpec(s.pack.id);
      actionsEl.innerHTML = `
      ${again.canAgain ? `<button class="gold" id="btnOpenAgain">${escapeHtml(again.label)}</button>` : ""}
      <button class="primary" id="btnCloseStage">\u6536\u8FDB\u56FE\u9274</button>
    `;
      let btnAgain = document.getElementById("btnOpenAgain");
      btnAgain && (btnAgain.onclick = (e) => startPackOpening(s.pack.id, { useFree: again.useFree, useTicket: again.useTicket, count: 1, triggerEl: e.currentTarget })), document.getElementById("btnCloseStage").onclick = closeStage;
    }
  }
  function triggerFlipAll() {
    let s = ui.stageSession;
    if (!s || s.type !== "pack" || !s.torn) return;
    let modal = document.getElementById("stageModal"), btnAll = document.getElementById("btnFlipAll");
    btnAll && (btnAll.disabled = !0);
    let delay = 0;
    s.pulls.forEach((p, idx) => {
      if (!s.flipped[idx]) {
        let tier = getPullTier(p.card.stage, p.variant);
        tier >= 3 && delay > 0 && (delay += 180), setTimeout(() => {
          if (ui.stageSession !== s) return;
          s.flipped[idx] = !0, sfx.flip(p.card.stage, p.variant);
          let el = modal.querySelector(`[data-flip-idx="${idx}"]`);
          if (el) {
            el.classList.add("flipped");
            let frontCard = el.querySelector(".flip-front .tcg-card");
            frontCard && frontCard.classList.add("tiltable"), celebrateFlip(el, p);
          }
          syncPackRevealHeader(modal, s);
        }, delay), delay += tier >= 4 ? 260 : 120;
      }
    });
  }
  function renderStageModal() {
    destroyTear();
    let overlay = document.getElementById("stageOverlay"), modal = document.getElementById("stageModal"), s = ui.stageSession;
    if (!s) {
      overlay.classList.add("hidden");
      return;
    }
    if (overlay.classList.remove("hidden"), s.type === "pack") {
      let meta = PACK_META[s.pack.id] || { icon: "\u{1F3B4}", color: "#38bdf8" };
      if (isTextMode2()) {
        let again2 = getOpenAgainSpec(s.pack.id);
        modal.innerHTML = `
        <div class="stage-head">
          <h3>${s.pack.zh} \xB7 \u5F00\u5305\u7ED3\u679C\uFF08${s.pulls.length} \u5F20\uFF09</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            ${again2.canAgain ? `<button class="gold" id="btnOpenAgain">${escapeHtml(again2.label)}</button>` : ""}
            <button class="primary" id="btnCloseStage">\u6536\u8FDB\u56FE\u9274</button>
          </div>
        </div>
        <div class="text-pull-list">
          ${s.pulls.map((p) => {
          let vObj = engine.variantById[p.variant], rateVal = p.card.rate * (vObj?.mult || 1);
          return `
              <div class="text-pull-row" style="--rc:${p.card.color}" data-card-id="${p.card.id}">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  <span class="badge rarity">${p.card.rarity}</span>
                  <b>${escapeHtml(p.card.zh)}</b>
                  ${p.isNew ? '<span class="badge new">NEW</span>' : ""}
                  ${p.variant !== "normal" ? `<span class="badge v-${p.variant}">${vObj.zh} \xD7${vObj.mult}</span>` : ""}
                </div>
                <div class="text-pull-meta">
                  <span>${p.card.eraZh}</span>
                  <span>${p.card.affZh.join("/")}</span>
                  <span>${p.card.traitZh}</span>
                  <span class="mono" style="color:var(--good)">+${fmtNum(rateVal)} ${p.card.resZh}/s</span>
                </div>
              </div>
            `;
        }).join("")}
        </div>
      `, modal.querySelectorAll("[data-card-id]").forEach((el) => {
          el.onclick = () => openCardDetail(el.dataset.cardId);
        });
        let btnAgain2 = document.getElementById("btnOpenAgain");
        btnAgain2 && (btnAgain2.onclick = () => startPackOpening(s.pack.id, { useFree: again2.useFree, useTicket: again2.useTicket, count: 1 })), document.getElementById("btnCloseStage").onclick = closeStage;
        return;
      }
      if (!s.torn) {
        modal.innerHTML = `
        <div class="stage-head">
          <h3>\u6495\u5F00\u300C${s.pack.zh}\u300D</h3>
          <button class="ghost" id="btnCloseStage">\u8DF3\u8FC7\u5E76\u6536\u4E0B</button>
        </div>
        <div id="tearMount" style="width:100%"></div>
      `;
        let mountEl = document.getElementById("tearMount");
        tearHandle = mountPackTear(mountEl, {
          pack: s.pack,
          icon: meta.icon,
          accentColor: meta.color,
          peekColor: s.pulls.length ? getPackPeekColor(s.pulls) : meta.color,
          maxTier: s.pulls.length ? Math.max(0, ...s.pulls.map((p) => getPullTier(p.card.stage, p.variant))) : 0,
          onCrinkle: (p) => sfx.crinkle(p),
          onComplete: () => {
            ui.stageSession === s && (sfx.tear(), s.torn = !0, s.justTorn = !0, renderStageModal());
          }
        }), document.getElementById("btnCloseStage").onclick = closeStage;
        return;
      }
      if (s.loading) {
        modal.innerHTML = `
        <div class="stage-head">
          <h3>${s.pack.zh} \xB7 \u6B63\u5728\u7834\u5C01\u6821\u9A8C\u2026</h3>
          <button class="ghost" id="btnCloseStage">\u5173\u95ED</button>
        </div>
        <div style="padding:46px 16px;text-align:center">
          <div class="btn-busy" style="display:inline-block;padding:8px 16px;font-weight:700;border-radius:10px;border:1px solid var(--border)">\u6B63\u5728\u5F00\u542F\u5C01\u53E3\uFF0C\u8BF7\u7A0D\u5019</div>
        </div>
      `, document.getElementById("btnCloseStage").onclick = closeStage;
        return;
      }
      let allFlipped = s.flipped.every(Boolean), again = getOpenAgainSpec(s.pack.id), shouldDeal = !!s.justTorn;
      s.justTorn = !1, modal.innerHTML = `
      <div class="stage-head">
        <h3 id="stageHeadTitle">${s.pack.zh} \xB7 \u70B9\u51FB\u5361\u80CC\u7FFB\u5F00\uFF08${s.flipped.filter(Boolean).length} / ${s.pulls.length}\uFF09</h3>
        <div id="stageHeadActions" style="display:flex;gap:8px;flex-wrap:wrap">
          ${allFlipped ? "" : '<button class="primary" id="btnFlipAll">\u5168\u90E8\u7FFB\u5F00</button>'}
          ${allFlipped && again.canAgain ? `<button class="gold" id="btnOpenAgain">${escapeHtml(again.label)}</button>` : ""}
          <button id="btnCloseStage">${allFlipped ? "\u6536\u8FDB\u56FE\u9274" : "\u5168\u90E8\u6536\u4E0B"}</button>
        </div>
      </div>
      <div class="reveal-grid">
        ${s.pulls.map((p, idx) => {
        let tier = getPullTier(p.card.stage, p.variant), isHigh = tier >= 2, isFlipped = s.flipped[idx], backHint = tier >= 5 ? "\u5947\u70B9\u964D\u4E34" : tier >= 4 ? "\u795E\u8BDD\u5171\u9E23" : isHigh ? "\u9AD8\u80FD\u6CE2\u52A8" : "\u70B9\u51FB\u7FFB\u5F00";
        return `
            <div class="flip-slot ${isFlipped ? "flipped" : ""} ${isHigh ? "high-rarity" : ""} ${tier >= 2 ? `tier-${tier}` : ""} ${isFlipped && tier >= 2 ? `pulled-t${tier}` : ""} ${shouldDeal ? "deal-in" : ""}" data-flip-idx="${idx}" style="--rc:${p.card.color};${shouldDeal ? `animation-delay:${idx * 75}ms` : ""}">
              <div class="flip-inner">
                <div class="flip-face flip-back">
                  <div class="flip-back-emblem">\u2726</div>
                  <div style="font-size:12px;letter-spacing:0.8px;color:var(--text-dim)">${backHint}</div>
                </div>
                <div class="flip-face flip-front">
                  ${renderTcgCardHtml(p.card, { variant: p.variant, isNew: p.isNew, clickable: !1, eager: !0, tiltable: isFlipped })}
                </div>
              </div>
            </div>
          `;
      }).join("")}
      </div>
    `, modal.querySelectorAll("[data-flip-idx]").forEach((slot) => {
        slot.onclick = () => {
          let idx = Number(slot.dataset.flipIdx);
          if (s.flipped[idx])
            openCardDetail(s.pulls[idx].card.id);
          else {
            s.flipped[idx] = !0;
            let p = s.pulls[idx];
            sfx.flip(p.card.stage, p.variant), slot.classList.add("flipped");
            let frontCard = slot.querySelector(".flip-front .tcg-card");
            frontCard && frontCard.classList.add("tiltable"), celebrateFlip(slot, p), syncPackRevealHeader(modal, s);
          }
        };
      });
      let btnAll = document.getElementById("btnFlipAll");
      btnAll && (btnAll.onclick = triggerFlipAll);
      let btnAgain = document.getElementById("btnOpenAgain");
      btnAgain && (btnAgain.onclick = (e) => startPackOpening(s.pack.id, { useFree: again.useFree, useTicket: again.useTicket, count: 1, triggerEl: e.currentTarget })), document.getElementById("btnCloseStage").onclick = closeStage;
      return;
    }
    if (s.type === "x10") {
      let sorted = [...s.pulls].sort((a, b) => {
        let vb = VARIANT_ORDER.indexOf(b.variant) - VARIANT_ORDER.indexOf(a.variant);
        return vb !== 0 ? vb : b.card.stage !== a.card.stage ? b.card.stage - a.card.stage : (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      }), newCnt = sorted.filter((x) => x.isNew).length, varCnt = sorted.filter((x) => x.variant !== "normal").length, highCnt = sorted.filter((x) => x.card.stage >= 4).length;
      if (modal.innerHTML = `
      <div class="stage-head">
        <div>
          <h3>${s.pack.zh} \xD710 \u901F\u5F00\u7ED3\u679C\uFF08\u5171 ${sorted.length} \u5F20\uFF09</h3>
          <div class="muted" style="font-size:12px">\u65B0\u7269\u79CD ${newCnt} \xB7 \u7A00\u6709\u53D8\u4F53 ${varCnt} \xB7 SSR \u53CA\u4EE5\u4E0A ${highCnt}\uFF08\u5DF2\u6309\u7A00\u6709\u5EA6\u6392\u5E8F\uFF09</div>
        </div>
        <button class="primary" id="btnCloseStage">\u5168\u90E8\u6536\u4E0B</button>
      </div>
      ${isTextMode2() ? `
        <div class="text-pull-list">
          ${sorted.map((p) => {
        let vObj = engine.variantById[p.variant];
        return `
              <div class="text-pull-row" style="--rc:${p.card.color}" data-card-id="${p.card.id}">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  <span class="badge rarity">${p.card.rarity}</span>
                  <b>${escapeHtml(p.card.zh)}</b>
                  ${p.isNew ? '<span class="badge new">NEW</span>' : ""}
                  ${p.variant !== "normal" ? `<span class="badge v-${p.variant}">${vObj.zh} \xD7${vObj.mult}</span>` : ""}
                </div>
                <div class="text-pull-meta">
                  <span>${p.card.eraZh}</span>
                  <span>${p.card.affZh.join("/")}</span>
                  <span>${p.card.traitZh}</span>
                </div>
              </div>
            `;
      }).join("")}
        </div>
      ` : `
        <div class="x10-grid">
          ${sorted.map((p) => `
            <div class="x10-slot">
              ${renderTcgCardHtml(p.card, { variant: p.variant, isNew: p.isNew, clickable: !0, showRate: !1 })}
            </div>
          `).join("")}
        </div>
      `}
    `, modal.querySelectorAll("[data-card-id]").forEach((el) => {
        el.onclick = () => openCardDetail(el.dataset.cardId);
      }), !isTextMode2() && sorted.length) {
        let top = sorted[0], topTier = getPullTier(top.card.stage, top.variant);
        topTier >= 2 && setTimeout(() => {
          celebrateRarePull(modal, {
            stage: top.card.stage,
            variant: top.variant,
            color: top.card.color,
            onBurst: () => sfx.firework(topTier >= 5 ? 1.45 : topTier >= 4 ? 1.25 : 1),
            onDrop: (lvl) => lvl >= 3 ? sfx.cosmicDrop() : sfx.epicDrop(lvl)
          }), showRareBanner(top.card, top.variant);
        }, 120);
      }
      document.getElementById("btnCloseStage").onclick = closeStage;
      return;
    }
    if (s.type === "evolve") {
      let last = s.results[s.results.length - 1], bestRes = [...s.results].sort((a, b) => VARIANT_ORDER.indexOf(b.variant) - VARIANT_ORDER.indexOf(a.variant))[0];
      if (s.phase === "merging" && s.parents && s.parents.length >= 2) {
        let [p1, p2] = s.parents, accentColor = bestRes?.card?.color || s.targetCard?.color || "#38bdf8";
        modal.innerHTML = `
        <div class="stage-head"><h3>\u{1F9EC} \u57FA\u56E0\u878D\u5408\u4E2D\u2026</h3></div>
        <div class="fusion-arena" id="fusionArena">
          <div class="fusion-core" id="fusionCore"></div>
          <div class="fusion-card left">${renderTcgCardHtml(p1, { clickable: !1, eager: !0, showRate: !1, tiltable: !1 })}</div>
          <div class="fusion-card right">${renderTcgCardHtml(p2, { clickable: !1, eager: !0, showRate: !1, tiltable: !1 })}</div>
        </div>
        <div class="muted" id="fusionStatusText" style="font-size:13px">\u6B63\u5728\u878D\u5408\u4EB2\u4EE3\u57FA\u56E0\u5E8F\u5217\u4E0E\u6F14\u5316\u80FD\u91CF\u2026</div>
      `, requestAnimationFrame(() => {
          let arena = document.getElementById("fusionArena"), core = document.getElementById("fusionCore");
          arena && arena.classList.add("merging"), setTimeout(() => {
            core && ui.stageSession === s && burstElement(core, { color: [accentColor, "#fde68a", "#38bdf8", "#ffffff"], count: 60, speed: 7.2, size: 5 });
          }, 280), setTimeout(() => {
            if (ui.stageSession === s)
              if (s.mergeDone = !0, !s.loading && s.results.length) {
                let top = [...s.results].sort((a, b) => VARIANT_ORDER.indexOf(b.variant) - VARIANT_ORDER.indexOf(a.variant))[0];
                s.phase = "reveal", sfx.evolve(top.card.stage), renderStageModal();
              } else {
                let txt = document.getElementById("fusionStatusText");
                txt && (txt.textContent = locText("\u6B63\u5728\u4E0E\u670D\u52A1\u7AEF\u786E\u8BA4\u878D\u5408\u7ED3\u679C\u2026"));
              }
          }, 540);
        });
        return;
      }
      if (isTextMode2()) {
        let vObj = engine.variantById[bestRes.variant], doubledAny2 = s.results.some((r) => r.doubled);
        modal.innerHTML = `
        <div class="stage-head">
          <h3>\u8FDB\u5316\u5408\u6210\u6210\u529F${s.results.length > 1 ? `\uFF08\xD7${s.results.length}\uFF09` : ""}${doubledAny2 ? " \xB7 \u661F\u8F89\u53CC\u4EA7\uFF01" : ""}</h3>
          <button class="primary" id="btnCloseStage">\u6536\u8FDB\u56FE\u9274</button>
        </div>
        <div class="text-evo-summary" style="--rc:${bestRes.card.color}">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="badge rarity">${bestRes.card.rarity}</span>
            <b style="font-size:17px">${escapeHtml(last.card.zh)}</b>
            <span class="muted">${escapeHtml(last.card.name)}</span>
            ${s.results.some((r) => r.isNew) ? '<span class="badge new">NEW</span>' : ""}
            ${doubledAny2 ? '<span class="badge new">\u661F\u8F89\u53CC\u4EA7 \xD72</span>' : ""}
            ${bestRes.variant !== "normal" ? `<span class="badge v-${bestRes.variant}">${vObj.zh} \xD7${vObj.mult}</span>` : ""}
          </div>
          <div class="muted" style="font-size:13px;margin-top:8px">
            \u7B2C ${last.card.stage} \u9636 \xB7 ${last.card.eraZh} \xB7 ${last.card.affZh.join("/")} \xB7 ${last.card.traitZh} \xB7 \u5F53\u524D\u4EA7\u51FA <b style="color:var(--good)">+${fmtNum(engine.getCardRate(last.card.id))} ${last.card.resZh}/\u79D2</b>
          </div>
        </div>
      `, document.getElementById("btnCloseStage").onclick = closeStage;
        return;
      }
      let doubledAny = s.results.some((r) => r.doubled);
      modal.innerHTML = `
      <div class="stage-head">
        <h3>\u2728 \u8FDB\u5316\u5408\u6210\u6210\u529F\uFF01${s.results.length > 1 ? `\uFF08\u5171\u5408\u6210 \xD7${s.results.length}\uFF09` : ""}${doubledAny ? " \xB7 \u2726 \u661F\u8F89\u53CC\u4EA7 \xD72\uFF01" : ""}</h3>
        <button class="primary" id="btnCloseStage">\u6536\u8FDB\u56FE\u9274</button>
      </div>
      <div class="evo-stage-row">
        <div class="evo-result-card" id="evoResultCard">
          ${renderTcgCardHtml(bestRes.card, { variant: bestRes.variant, isNew: s.results.some((r) => r.isNew), clickable: !1, eager: !0 })}
        </div>
      </div>
      <div style="text-align:center">
        <div style="font-size:17px;font-weight:800">${escapeHtml(last.card.zh)} <span class="muted" style="font-weight:500">${escapeHtml(last.card.name)}</span></div>
        <div class="muted" style="font-size:13px;margin-top:4px">
          \u7B2C ${last.card.stage} \u9636 \xB7 ${last.card.eraZh} \xB7 \u5F53\u524D\u4EA7\u51FA <b style="color:var(--good)">+${fmtNum(engine.getCardRate(last.card.id))} ${last.card.resZh}/\u79D2</b>
        </div>
      </div>
    `;
      let resEl = document.getElementById("evoResultCard");
      resEl && !isTextMode2() && setTimeout(() => {
        let evoTier = getPullTier(Math.max(4, bestRes.card.stage), bestRes.variant);
        resEl.classList.add(`pulled-t${Math.max(2, evoTier)}`), celebrateRarePull(resEl, {
          stage: Math.max(4, bestRes.card.stage),
          variant: bestRes.variant,
          color: bestRes.card.color,
          onBurst: () => sfx.firework(evoTier >= 5 ? 1.45 : bestRes.card.stage >= 6 ? 1.25 : 0.9),
          onDrop: (lvl) => lvl >= 3 ? sfx.cosmicDrop() : sfx.epicDrop(lvl)
        }), evoTier >= 4 && showRareBanner(bestRes.card, bestRes.variant);
      }, 90), document.getElementById("btnCloseStage").onclick = closeStage;
    }
  }
  function closeStage() {
    destroyTear(), clearAllFx(), ui.stageSession = null, document.getElementById("stageOverlay").classList.add("hidden"), renderCurrentTab(), updateLiveMetrics();
  }
  function renderEvolveView() {
    let main = document.getElementById("mainView"), stageBtns = ["all", 2, 3, 4, 5, 6, 7, 8, 9, 10].map((s) => {
      let label = s === "all" ? "\u5168\u90E8\u9636\u6BB5" : `${s}\u9636 ${engine.tierByStage[s].eraZh}`;
      return `<button class="pill ${ui.evolveStage === s ? "active" : ""}" data-evo-stage="${s}">${label}</button>`;
    }).join(""), recipes = engine.data.cards.filter((c) => c.recipe).filter((c) => ui.evolveStage === "all" || c.stage === ui.evolveStage).map((c) => engine.getRecipeStatus(c.id)).filter((st) => !ui.evolveOnlyReady || st.canCraft);
    recipes.sort(
      (a, b) => (b.canCraft ? 1 : 0) - (a.canCraft ? 1 : 0) || b.progress - a.progress || a.card.stage - b.card.stage
    );
    let cardsHtml = recipes.length ? recipes.map((st) => {
      let c = st.card, locked = !engine.isDiscovered(c.id), haveTarget = engine.getTotalCopies(c.id), cost = st.costs[0], [p1, p2] = st.parents, pct = Math.round(st.progress * 100), gateBlocked = st.gate && !st.gate.ok, ingHtml = (p) => {
        let pLocked = !engine.isDiscovered(p.id);
        return `
        <div class="ing-slot ${p.ok ? "ok" : "lack"}" data-inspect="${p.id}" title="\u70B9\u51FB\u67E5\u770B\u4EB2\u4EE3\u83B7\u53D6\u65B9\u5F0F">
          <div class="ing-thumb ${pLocked ? "locked" : ""}" style="--rc:${p.card.color}">${pLocked ? renderLockedMiniBackHtml(p.card) : imgTag(p.card)}</div>
          <div class="ing-info">
            <div class="ing-name">${pLocked ? `\uFF1F\uFF1F\uFF1F(${p.card.rarity})` : p.card.zh}</div>
            <div class="ing-cnt ${p.ok ? "ok" : "lack"}">${p.have} / ${p.need} \u5F20${p.busy > 0 ? ` <span class="muted">(\u6D3E${p.busy})</span>` : ""}</div>
            ${p.ok ? "" : `<div class="ing-src">${p.busy > 0 ? "\u6D3E\u9063\u9501\u5B9A\u4E2D(\u53EF\u53EC\u56DE)" : getCardSourceHint(p.card)}</div>`}
          </div>
        </div>
      `;
      }, btnLabel = gateBlocked ? `\u{1F512} \u9700\u7A81\u7834 S${c.stage}` : st.queueFull ? "\u5B75\u5316\u69FD\u5DF2\u6EE1" : st.incubateSec > 0 ? `\u{1F95A} \u5B75\u5316 (${fmtDuration(st.incubateSec * 1e3)})` : "\u5408\u6210\u8FDB\u5316";
      return `
      <div class="evo-card ${st.canCraft ? "ready" : ""} ${gateBlocked ? "gate-locked" : ""}" data-evo-id="${c.id}">
        <div class="evo-top">
          <div class="evo-thumb ${locked ? "locked" : ""}" style="--rc:${c.color}" data-inspect="${c.id}">
            ${locked ? renderLockedMiniBackHtml(c) : imgTag(c)}
          </div>
          <div style="min-width:0;flex:1">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <span class="badge rarity" style="--rc:${c.color}">${c.rarity}</span>
              <b>${locked ? `\u672A\u53D1\u73B0 \xB7 \u7B2C ${c.stage} \u9636` : c.zh}</b>
              <span class="muted" style="font-size:12px">\u5DF2\u6301\u6709 \xD7${haveTarget}</span>
              ${st.incubateSec > 0 ? `<span class="badge" style="font-size:11px">\u23F1 ${fmtDuration(st.incubateSec * 1e3)}</span>` : ""}
            </div>
            <div class="muted" style="font-size:12px;margin-top:3px">
              ${c.eraZh} \xB7 ${c.affZh.join("/")} \xB7 \u57FA\u7840\u4EA7\u51FA <span class="mono" style="color:var(--good)">${fmtNum(c.rate)} ${c.resZh}/s</span>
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

        ${gateBlocked ? `
          <div class="era-gate-inline">
            ${st.gate.requirements.map((r) => `<span class="gate-chip ${r.ok ? "ok" : ""}">${r.ok ? "\u2713" : "\u{1F512}"} ${escapeHtml(r.label)} (${r.progress})</span>`).join("")}
          </div>
        ` : ""}

        <div class="evo-foot">
          <div class="evo-cost ${cost.ok ? "ok" : "lack"}" data-evo-cost>
            \u6D88\u8017\uFF1A${fmtNum(cost.need)} ${cost.zh} <span class="muted" data-evo-have>\uFF08\u73B0\u6709 ${fmtNum(cost.have)}\uFF09</span>
          </div>
          <div style="display:flex;gap:6px">
            <button class="${st.canCraft ? "good" : ""}" data-craft="${c.id}" data-times="1" ${st.canCraft ? "" : "disabled"}>
              ${btnLabel}
            </button>
            ${st.maxTimes > 1 && st.incubateSec === 0 ? `
              <button class="primary" data-craft="${c.id}" data-times="${Math.min(st.maxTimes, 5)}" style="padding:8px 10px;font-size:12px">
                \xD7${Math.min(st.maxTimes, 5)}
              </button>
            ` : ""}
          </div>
        </div>
      </div>
    `;
    }).join("") : '<div class="box muted" style="text-align:center;padding:36px">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6CA1\u6709\u53EF\u5408\u6210\u7684\u914D\u65B9\u3002\u5148\u53BB\u5F00\u5361\u5305\u6216\u6302\u673A\u79EF\u6512\u8D44\u6E90\u5427\uFF01</div>', evoEval = engine.getBoardEvaluation(), bonusTags = [];
    evoEval.synthCostDiscount > 0 && bonusTags.push(`\u{1F525}\u7194\u706B\u7701\u6750 -${Math.round(evoEval.synthCostDiscount * 100)}%`), evoEval.astralDoubleChance > 0 && bonusTags.push(`\u2726\u661F\u8F89\u53CC\u4EA7 ${Math.round(evoEval.astralDoubleChance * 100)}%`);
    let incCap = engine.getIncubationCapacity(), incSpeed = engine.getIncubationSpeedMult(), incJobs = engine.state.incubations || [], incPanelHtml = `
    <div class="inc-panel">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px">
        <div style="font-weight:800;font-size:14px">\u{1F95A} \u6F14\u5316\u5B75\u5316\u69FD\uFF08${incJobs.length} / ${incCap} \xB7 \u901F\u5EA6 ${incSpeed.toFixed(2)}\xD7\uFF09</div>
        <span class="muted" style="font-size:12px">\u7B2C 1\u20134 \u9636\u77AC\u65F6\u5408\u6210\uFF1B\u7B2C 5\u201310 \u9636\u8FDB\u5165\u6052\u6E29\u5B75\u5316\uFF0C\u79BB\u7EBF\u7167\u5E38\u5012\u8BA1\u65F6\uFF01</span>
      </div>
      ${incJobs.length ? `
        <div class="inc-grid">
          ${incJobs.map((job) => {
      let jc = engine.cardById[job.cardId];
      if (!jc) return "";
      let done = job.status === "completed", remSec = Math.max(0, (job.durationSec - job.elapsedSec) / incSpeed), pct = Math.min(100, job.elapsedSec / job.durationSec * 100);
      return `
              <div class="inc-slot-card ${done ? "ready" : ""}" data-inc-uid="${job.uid}" style="--rc:${jc.color}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                  <div><b>${escapeHtml(jc.zh)}</b> <span class="badge rarity" style="--rc:${jc.color}">${jc.rarity}</span></div>
                  <span class="mono" data-inc-timer style="font-size:12px;color:${done ? "var(--good)" : "var(--text-dim)"}">${done ? "\u5DF2\u5C31\u7EEA\uFF01" : `\u5269\u4F59 ${fmtDuration(remSec * 1e3)}`}</span>
                </div>
                <div class="evo-progress" style="margin:6px 0"><i data-inc-bar style="width:${pct.toFixed(1)}%"></i></div>
                ${done ? `<button class="gold" data-claim-inc="${job.uid}" style="width:100%">\u2728 \u7834\u58F3\u9886\u5361</button>` : '<div class="muted" style="font-size:11.5px">\u53EF\u5728\u300C\u9762\u677F \u2192 \u57FA\u56E0\u79D1\u6280\u7814\u7A76\u9662\u300D\u5347\u7EA7\u6052\u6E29\u5B75\u5316\u8231\u6269\u5BB9\u4E0E\u52A0\u901F</div>'}
              </div>
            `;
    }).join("")}
        </div>
      ` : '<div class="muted" style="font-size:12px">\u5F53\u524D\u6CA1\u6709\u5B75\u5316\u4E2D\u7684\u9AD8\u9636\u7269\u79CD\u3002\u5347\u7EA7\u300C\u57FA\u56E0\u79D1\u6280\u7814\u7A76\u9662 \u2192 \u6052\u6E29\u5B75\u5316\u8231\u300D\u6700\u9AD8\u53EF\u6269\u81F3 4 \u69FD\u3002</div>'}
    </div>
  `, highStage = engine.getHighestUnlockedStage(), nextGateStage = [6, 7, 8, 9, 10].find((s) => s > highStage), nextGate = nextGateStage ? engine.getEraGateStatus(nextGateStage) : null, gateBannerHtml = nextGate && !nextGate.ok ? `
    <div class="era-gate-banner">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
        <div>
          <div style="font-weight:800;font-size:13.5px">\u{1F512} \u4E0B\u4E00\u7EAA\u5143\u58C1\u5792\uFF1A\u7B2C ${nextGateStage} \u9636\u300C${engine.tierByStage[nextGateStage].eraZh}\u300D</div>
          <div class="era-gate-chips">
            ${nextGate.requirements.map((r) => `<span class="gate-chip ${r.ok ? "ok" : ""}">${r.ok ? "\u2713" : "\u25CB"} ${escapeHtml(r.label)} \xB7 <b>${r.progress}</b></span>`).join("")}
          </div>
        </div>
        <button class="primary" id="btnGateGoTrials">\u524D\u5F80\u8BD5\u70BC\u7A81\u7834</button>
      </div>
    </div>
  ` : "";
    main.innerHTML = `
    <div class="panel-header">
      <div>
        <h2>\u57FA\u56E0\u5408\u6210\u4E0E\u6F14\u5316</h2>
        <div class="panel-sub">\u6309\u300C\u53EF\u5408\u6210 \u2192 \u5B8C\u6210\u5EA6\u964D\u5E8F\u300D\u667A\u80FD\u6392\u5E8F\uFF1B\u7CFB\u7EDF\u81EA\u52A8\u4F18\u5148\u6D88\u8017\u666E\u901A\u5361\uFF0C\u6D3E\u9063\u4E2D\u7684\u5361\u5DF2\u9501\u5B9A\u4FDD\u62A4${bonusTags.length ? ` \xB7 <b style="color:var(--gold)">${bonusTags.join(" / ")}</b>` : ""}</div>
      </div>
      <button class="pill ${ui.evolveOnlyReady ? "active" : ""}" id="btnOnlyReady">
        ${ui.evolveOnlyReady ? "\u2713 \u4EC5\u770B\u5F53\u524D\u53EF\u5408\u6210" : "\u4EC5\u770B\u5F53\u524D\u53EF\u5408\u6210"} (${engine.getCraftableCount()})
      </button>
    </div>

    ${incPanelHtml}
    ${gateBannerHtml}

    <div class="filters">
      <div class="pill-group">${stageBtns}</div>
    </div>

    <div class="evo-list">${cardsHtml}</div>
  `, ui.evoCardRefs = [...main.querySelectorAll(".evo-card[data-evo-id]")].map((cardEl) => ({
      id: cardEl.dataset.evoId,
      cardEl,
      progBar: cardEl.querySelector("[data-evo-prog]"),
      progTxt: cardEl.querySelector("[data-evo-prog-txt]"),
      costWrap: cardEl.querySelector("[data-evo-cost]"),
      haveEl: cardEl.querySelector("[data-evo-have]"),
      craftBtn: cardEl.querySelector('[data-craft][data-times="1"]')
    }));
    let btnGateTrials = document.getElementById("btnGateGoTrials");
    btnGateTrials && (btnGateTrials.onclick = () => {
      ui.trialsSub = "boss", switchTab("trials");
    }), main.querySelectorAll("[data-claim-inc]").forEach((btn) => {
      btn.onclick = () => withBusyButton(btn, async () => {
        try {
          let results;
          isServerAuthMode() ? results = ((await sendEvoOp({ op: "claim_incubation", uid: btn.dataset.claimInc })).results || []).map((r) => ({
            ...r,
            card: engine.cardById[r.cardId]
          })).filter((r) => r.card) : results = engine.claimIncubation(btn.dataset.claimInc), ui.stageSession = { type: "evolve", phase: "reveal", parents: [], results }, sfx.evolve(results[0]?.card?.stage || 5), renderStageModal(), updateLiveMetrics(), renderEvolveView();
        } catch (err) {
          toast(err.message, "warn");
        }
      });
    }), document.getElementById("btnOnlyReady").onclick = () => {
      ui.evolveOnlyReady = !ui.evolveOnlyReady, renderEvolveView();
    }, main.querySelectorAll("[data-evo-stage]").forEach((btn) => {
      btn.onclick = () => {
        let v = btn.dataset.evoStage;
        ui.evolveStage = v === "all" ? "all" : Number(v), renderEvolveView();
      };
    }), main.querySelectorAll("[data-inspect]").forEach((el) => {
      el.onclick = () => openCardDetail(el.dataset.inspect);
    }), main.querySelectorAll("[data-craft]").forEach((btn) => {
      btn.onclick = async () => {
        let id = btn.dataset.craft, times = Number(btn.dataset.times || 1), st = engine.getRecipeStatus(id);
        if (!st) return;
        let actualTimes = st.incubateSec > 0 ? 1 : times, rareCheck = engine.willRecipeConsumeRare(id, actualTimes), allowRare = !1;
        if (rareCheck.willConsume) {
          let details = rareCheck.details.map(
            (d) => `\u300C${d.zh}\u300D\u9700\u8981 ${d.totalNeed} \u5F20\uFF0C\u666E\u901A\u5361\u4EC5 ${d.normalHave} \u5F20\uFF08\u5C06\u6D88\u8017 ${d.rareNeed} \u5F20\u7A00\u6709\u53D8\u4F53\uFF09`
          );
          if (!await openConfirmModal({
            title: "\u26A0\uFE0F \u666E\u901A\u5361\u6570\u91CF\u4E0D\u8DB3",
            message: "\u6B64\u6B21\u5408\u6210\u5C06\u6D88\u8017\u7A00\u6709\u53D8\u4F53\uFF08\u95EA\u5149/\u53D8\u5F02/\u539F\u521D\uFF09\uFF0C\u540C\u65F6\u4F1A\u5927\u5E45\u63D0\u9AD8\u8FDB\u5316\u4EA7\u7269\u7684\u53D8\u4F53\u6982\u7387\u3002\u786E\u5B9A\u7EE7\u7EED\u5417\uFF1F",
            details,
            confirmText: "\u786E\u8BA4\u6D88\u8017\u5E76\u5408\u6210",
            cancelText: "\u53D6\u6D88",
            danger: !0
          })) return;
          allowRare = !0;
        }
        await withBusyButton(btn, async () => {
          let parentCards = st.parents.slice(0, 2).map((p) => p.card);
          if (isServerAuthMode() && !isTextMode2() && st.incubateSec === 0 && parentCards.length >= 2) {
            let session = {
              type: "evolve",
              phase: "merging",
              parents: parentCards,
              results: [],
              loading: !0,
              mergeDone: !1,
              targetCard: st.card
            };
            ui.stageSession = session, renderStageModal();
            try {
              let raw = await sendEvoOp({ op: "evolve", cardId: id, times: actualTimes, allowRare });
              if (raw && raw.incubated) {
                ui.stageSession === session && closeStage(), sfx.click(), toast(`\u{1F95A}\u300C${st.card.zh}\u300D\u5DF2\u8FDB\u5165\u5B75\u5316\u69FD\uFF0C\u9884\u8BA1 ${fmtDuration(raw.effectiveSec * 1e3)} \u540E\u7834\u58F3\uFF08\u79BB\u7EBF\u7167\u5E38\u8BA1\u65F6\uFF09`, "good"), updateLiveMetrics({ full: !0 }), renderEvolveView();
                return;
              }
              let res = (raw?.results || []).map((r) => ({ ...r, card: engine.cardById[r.cardId] })).filter((r) => r.card);
              if (trackGameEvent("card_evolved", { stage: st.card.stage, incubated: !1 }), session.results = res, session.loading = !1, ui.stageSession === session && session.mergeDone) {
                let top = [...res].sort((a, b) => VARIANT_ORDER.indexOf(b.variant) - VARIANT_ORDER.indexOf(a.variant))[0];
                session.phase = "reveal", sfx.evolve(top?.card?.stage || st.card.stage), renderStageModal();
              }
              updateLiveMetrics({ full: !0 }), renderEvolveView();
            } catch (err) {
              ui.stageSession === session && closeStage(), toast(err.message, "warn");
            }
            return;
          }
          try {
            let res;
            if (isServerAuthMode()) {
              let raw = await sendEvoOp({ op: "evolve", cardId: id, times: actualTimes, allowRare });
              raw && raw.incubated ? res = raw : res = (raw?.results || []).map((r) => ({
                ...r,
                card: engine.cardById[r.cardId]
              })).filter((r) => r.card);
            } else
              res = engine.evolveCard(id, times, { allowRareVariant: allowRare });
            if (trackGameEvent("card_evolved", { stage: st.card.stage, incubated: !!res?.incubated }), res && res.incubated) {
              sfx.click(), toast(`\u{1F95A}\u300C${st.card.zh}\u300D\u5DF2\u8FDB\u5165\u5B75\u5316\u69FD\uFF0C\u9884\u8BA1 ${fmtDuration(res.effectiveSec * 1e3)} \u540E\u7834\u58F3\uFF08\u79BB\u7EBF\u7167\u5E38\u8BA1\u65F6\uFF09`, "good"), updateLiveMetrics(), renderEvolveView();
              return;
            }
            ui.stageSession = {
              type: "evolve",
              phase: !isTextMode2() && parentCards.length >= 2 ? "merging" : "reveal",
              parents: parentCards,
              results: res
            }, ui.stageSession.phase === "reveal" && sfx.evolve(st.card.stage), renderStageModal(), updateLiveMetrics(), renderEvolveView();
          } catch (err) {
            toast(err.message, "warn");
          }
        });
      };
    });
  }
  function renderCodexView() {
    let main = document.getElementById("mainView");
    main.innerHTML = `
    <div class="codex-stats" id="codexStats"></div>
    <div id="codexMasteryPanel"></div>
    <div class="filters" style="justify-content:space-between">
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
        <input class="search-input" id="codexSearch" placeholder="\u641C\u7D22\u4E2D\u6587/\u82F1\u6587/\u7A00\u6709\u5EA6\u2026" value="${escapeHtml(ui.codexSearch)}">
        <select class="select-input" id="codexSort">
          <option value="stage" ${ui.codexSort === "stage" ? "selected" : ""}>\u6392\u5E8F\uFF1A\u6309\u9636\u6BB5</option>
          <option value="rate" ${ui.codexSort === "rate" ? "selected" : ""}>\u6392\u5E8F\uFF1A\u6309\u4EA7\u51FA \u2193</option>
          <option value="qty" ${ui.codexSort === "qty" ? "selected" : ""}>\u6392\u5E8F\uFF1A\u6309\u5F20\u6570 \u2193</option>
          <option value="rarity" ${ui.codexSort === "rarity" ? "selected" : ""}>\u6392\u5E8F\uFF1A\u6309\u7A00\u6709\u5EA6 \u2193</option>
        </select>
        <div class="pill-group" id="codexOwnGroup"></div>
      </div>
      <button id="btnBatchRecycle" title="\u4E25\u683C\u4FDD\u7559\u6BCF\u5F20\u5361\u7684\u6302\u673A\u4EFD\u6570\u4E0E\u4E0B\u6E38\u914D\u65B9\u6700\u5927\u5355\u6B21\u9700\u6C42 + 1\uFF0C\u7EDD\u4E0D\u8BEF\u62C6\u95EA\u5149/\u53D8\u5F02/\u539F\u521D\u53D8\u4F53">\u267B \u4E00\u952E\u63D0\u7EAF\u591A\u4F59\u666E\u901A\u5361</button>
    </div>
    <div class="filters"><div class="pill-group" id="codexStageGroup"></div></div>
    <div class="filters"><div class="pill-group" id="codexAffGroup"></div></div>
    <div class="codex-grid" id="codexGrid"></div>
  `, document.getElementById("codexSearch").addEventListener("input", (e) => {
      ui.codexSearch = e.target.value, renderCodexGrid();
    }), document.getElementById("codexSort").addEventListener("change", (e) => {
      ui.codexSort = e.target.value, sfx.click(), renderCodexGrid();
    }), document.getElementById("btnBatchRecycle").addEventListener("click", async () => {
      let preview = engine.getBatchRecyclePreview();
      if (preview.totalCards <= 0) {
        toast("\u5F53\u524D\u6CA1\u6709\u53EF\u5B89\u5168\u63D0\u7EAF\u7684\u591A\u4F59\u666E\u901A\u5361", "warn");
        return;
      }
      let gainedStr = formatRewardText(preview.gained);
      await openConfirmModal({
        title: "\u786E\u8BA4\u6279\u91CF\u63D0\u7EAF\u591A\u4F59\u666E\u901A\u5361\uFF1F",
        message: `\u9884\u8BA1\u63D0\u7EAF ${preview.totalCards} \u5F20\u591A\u4F59\u666E\u901A\u5361\uFF0C\u8FD4\u8FD8\uFF1A${gainedStr}`,
        details: ["\u5DF2\u81EA\u52A8\u4FDD\u7559\u4EA7\u51FA\u4EFD\u6570\u4E0E\u4E0B\u6E38\u5408\u6210\u6240\u9700\u5F20\u6570", "\u7EDD\u4E0D\u6D88\u8017\u95EA\u5149 / \u53D8\u5F02 / \u539F\u521D\u53D8\u4F53"],
        confirmText: "\u786E\u8BA4\u63D0\u7EAF",
        cancelText: "\u53D6\u6D88"
      }) && await withBusyButton(document.getElementById("btnBatchRecycle"), async () => {
        try {
          let res = isServerAuthMode() ? await sendEvoOp({ op: "batch_recycle" }) : engine.batchRecycleSurplus();
          sfx.recycle(), burstElement(document.getElementById("btnBatchRecycle"), { color: ["#34d399", "#38bdf8", "#fde68a"], count: 26, speed: 4.5 }), toast(`\u6210\u529F\u63D0\u7EAF ${res.totalCards} \u5F20\u591A\u4F59\u666E\u901A\u5361\uFF1A${formatRewardText(res.gained)}`, "good"), renderCodexGrid(), updateLiveMetrics();
        } catch (err) {
          toast(err.message, "warn");
        }
      });
    }), renderCodexGrid();
  }
  function renderCodexGrid() {
    let statsEl = document.getElementById("codexStats");
    if (!statsEl) return;
    let summary = engine.getCollectionSummary(), affCounts = engine.getAffinityCounts(), preview = engine.getBatchRecyclePreview(), starB = engine.getStarGlobalBonuses();
    statsEl.innerHTML = `
    <div class="stat-mini"><div class="k">\u56FE\u9274\u5B8C\u6210\u5EA6</div><div class="v">${summary.discovered} / ${summary.total} <span class="muted" style="font-size:12px">(${(summary.discovered / summary.total * 100).toFixed(1)}%)</span></div></div>
    <div class="stat-mini"><div class="k">\u6C38\u4E45 488 \u56DB\u91CD\u53D8\u4F53</div><div class="v" style="color:var(--gold)">${engine.getPermanentCodexSummary().total} / ${CODEX_MASTERY_TOTAL}</div></div>
    <div class="stat-mini"><div class="k">\u95EA\u5149 / \u53D8\u5F02 / \u539F\u521D</div><div class="v" style="font-size:15px">${summary.variantHits.shiny} / ${summary.variantHits.mutant} / ${summary.variantHits.primal}</div></div>
    <div class="stat-mini"><div class="k">\u603B\u89C9\u9192\u661F\u7EA7 / \u6EE1\u661F</div><div class="v" style="color:var(--good)">+${starB.totalStarsAdded}\u2605 / ${starB.fiveStarCount}\u6EE1</div></div>
  `;
    let masteryEl = document.getElementById("codexMasteryPanel");
    if (masteryEl) {
      let ms = engine.getCodexMasteryStatus(), nextTier = ms.tiers.find((t) => !t.claimed);
      masteryEl.innerHTML = `
      <div class="codex-mastery-box">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <div>
            <b>\u{1F3C6} 488 \u56DB\u91CD\u53D8\u4F53\u56FE\u9274\u5927\u5E08</b>
            <span class="muted" style="font-size:12px;margin-left:6px">\u666E\u901A ${ms.normal}/122 \xB7 \u95EA\u5149 ${ms.shiny}/122 \xB7 \u53D8\u5F02 ${ms.mutant}/122 \xB7 \u539F\u521D ${ms.primal}/122</span>
          </div>
          <span class="mono" style="font-size:12px;color:var(--good);font-weight:700">\u8DE8\u8F6E\u56DE\u6C38\u4E45 +${Math.round(ms.globalBonus * 100)}% \u4EA7\u51FA</span>
        </div>
        <div class="mastery-tiers-row">
          ${ms.tiers.map((t) => `
            <div class="mastery-chip ${t.claimed ? "claimed" : t.claimable ? "claimable" : ""}" title="${escapeHtml(t.label)}">
              <span>${t.count}</span>
              ${t.claimable ? `<button class="gold" data-claim-mastery="${t.count}" style="padding:2px 7px;font-size:11px">\u9886</button>` : `<span>${t.claimed ? "\u2713" : "\u{1F512}"}</span>`}
            </div>
          `).join("")}
        </div>
        ${nextTier ? `<div class="muted" style="font-size:11.5px">\u4E0B\u4E00\u6863\u76EE\u6807\uFF1A<b>${nextTier.count} / ${CODEX_MASTERY_TOTAL}</b>\uFF08\u5956\u52B1\uFF1A${escapeHtml(nextTier.label)}\uFF09</div>` : ""}
      </div>
    `, masteryEl.querySelectorAll("[data-claim-mastery]").forEach((btn) => {
        btn.onclick = () => {
          let tierCount = Number(btn.dataset.claimMastery);
          if (isServerAuthMode()) {
            try {
              let def = engine.claimCodexMastery(tierCount);
              sfx.milestone?.(), toast(`\u{1F3C6} \u5DF2\u9886\u53D6 ${def.count} \u53D8\u4F53\u56FE\u9274\u5927\u5E08\u5956\u52B1\uFF1A${def.label}`, "good"), updateLiveMetrics({ full: !0 }), renderCodexGrid(), sendMetaOp({ op: "claim_reward", kind: "codex_mastery", tierCount }).then(() => {
                engine && updateLiveMetrics({ full: !1 });
              }).catch((err) => toast(err.message, "warn"));
            } catch (err) {
              toast(err.message, "warn");
            }
            return;
          }
          withBusyButton(btn, async () => {
            try {
              let def = engine.claimCodexMastery(tierCount);
              sfx.milestone?.(), toast(`\u{1F3C6} \u5DF2\u9886\u53D6 ${def.count} \u53D8\u4F53\u56FE\u9274\u5927\u5E08\u5956\u52B1\uFF1A${def.label}`, "good"), updateLiveMetrics(), renderCodexGrid();
            } catch (err) {
              toast(err.message, "warn");
            }
          });
        };
      });
    }
    let btnBatch = document.getElementById("btnBatchRecycle");
    btnBatch && (preview.totalCards > 0 ? (btnBatch.disabled = !1, btnBatch.className = "good", btnBatch.textContent = `\u267B \u4E00\u952E\u63D0\u7EAF ${preview.totalCards} \u5F20 (${formatRewardText(preview.gained)})`) : (btnBatch.disabled = !0, btnBatch.className = "", btnBatch.textContent = "\u267B \u6682\u65E0\u591A\u4F59\u666E\u901A\u5361"));
    let ownGroup = document.getElementById("codexOwnGroup");
    ownGroup.innerHTML = [
      ["all", "\u5168\u90E8"],
      ["discovered", "\u5DF2\u53D1\u73B0"],
      ["locked", "\u672A\u53D1\u73B0"],
      ["variant", "\u542B\u7A00\u6709\u53D8\u4F53"],
      ["star", "\u2B50\u53EF\u5347\u661F"]
    ].map(([k, lbl]) => `<button class="pill ${ui.codexOwn === k ? "active" : ""}" data-cx-own="${k}">${lbl}</button>`).join(""), ownGroup.querySelectorAll("[data-cx-own]").forEach((b) => {
      b.onclick = () => {
        ui.codexOwn = b.dataset.cxOwn, sfx.click(), renderCodexGrid();
      };
    });
    let stageGroup = document.getElementById("codexStageGroup");
    stageGroup.innerHTML = ["all", ...engine.data.tiers.map((t) => t.stage)].map((s) => {
      if (s === "all") return `<button class="pill ${ui.codexStage === "all" ? "active" : ""}" data-cx-stage="all">\u5168\u90E8 (${summary.discovered}/${summary.total})</button>`;
      let t = engine.tierByStage[s], st = summary.byStage[s];
      return `<button class="pill ${ui.codexStage === s ? "active" : ""}" data-cx-stage="${s}">${s}\u9636 ${t.rarity} (${st.discovered}/${st.total})</button>`;
    }).join(""), stageGroup.querySelectorAll("[data-cx-stage]").forEach((b) => {
      b.onclick = () => {
        ui.codexStage = b.dataset.cxStage === "all" ? "all" : Number(b.dataset.cxStage), sfx.click(), renderCodexGrid();
      };
    });
    let affGroup = document.getElementById("codexAffGroup");
    affGroup.innerHTML = ["all", ...engine.data.affinities.map((a) => a.id)].map((a) => {
      if (a === "all") return `<button class="pill ${ui.codexAff === "all" ? "active" : ""}" data-cx-aff="all">\u5168\u90E8\u8C31\u7CFB</button>`;
      let aff = engine.affById[a], bonus = affCounts[a] * 3;
      return `<button class="pill ${ui.codexAff === a ? "active" : ""}" data-cx-aff="${a}" style="border-color:${ui.codexAff === a ? AFF_COLORS[a] : ""}">${aff.zh} +${bonus}%</button>`;
    }).join(""), affGroup.querySelectorAll("[data-cx-aff]").forEach((b) => {
      b.onclick = () => {
        ui.codexAff = b.dataset.cxAff, sfx.click(), renderCodexGrid();
      };
    });
    let q = ui.codexSearch.trim().toLowerCase(), list = engine.data.cards.filter((c) => {
      if (ui.codexStage !== "all" && c.stage !== ui.codexStage || ui.codexAff !== "all" && !c.aff.includes(ui.codexAff)) return !1;
      let disc = engine.isDiscovered(c.id);
      if (ui.codexOwn === "discovered" && !disc || ui.codexOwn === "locked" && disc) return !1;
      if (ui.codexOwn === "variant") {
        let e = engine.getEntry(c.id);
        if (!e || (e.shiny || 0) + (e.mutant || 0) + (e.primal || 0) === 0) return !1;
      }
      if (ui.codexOwn === "star") {
        let up = engine.getCardStarUpgradeInfo(c.id);
        if (!up || up.maxed || !up.canUpgrade) return !1;
      }
      return !(q && !`${c.zh} ${c.name} ${c.eraZh} ${c.rarity}`.toLowerCase().includes(q));
    });
    ui.codexSort === "rate" ? list.sort((a, b) => engine.getCardRate(b.id, affCounts) - engine.getCardRate(a.id, affCounts) || b.rate - a.rate) : ui.codexSort === "qty" ? list.sort((a, b) => engine.getTotalCopies(b.id) - engine.getTotalCopies(a.id) || a.stage - b.stage) : ui.codexSort === "rarity" ? list.sort((a, b) => b.stage - a.stage || b.rate - a.rate) : list.sort((a, b) => a.stage - b.stage || a.id.localeCompare(b.id));
    let grid = document.getElementById("codexGrid");
    grid.innerHTML = list.length ? list.map((c) => {
      let locked = !engine.isDiscovered(c.id);
      return isTextMode2() ? `<div>${renderTcgCardHtml(c, { locked, showQty: !0 })}</div>` : `<div class="codex-cell" style="aspect-ratio:0.72">${renderTcgCardHtml(c, { locked, showQty: !0 })}</div>`;
    }).join("") : '<div class="box muted" style="grid-column:1/-1;text-align:center;padding:36px">\u6CA1\u6709\u5339\u914D\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u7684\u7269\u79CD\u3002</div>', grid.querySelectorAll("[data-card-id]").forEach((el) => {
      el.onclick = () => openCardDetail(el.dataset.cardId);
    });
  }
  function openCardDetail(cardId) {
    let card = engine.cardById[cardId];
    if (!card) return;
    let locked = !engine.isDiscovered(cardId), entry = engine.getEntry(cardId), best = engine.getBestOwnedVariant(cardId), affMult = engine.getCardAffinityMultiplier(card), realRate = engine.getCardRate(cardId), overlay = document.getElementById("detailOverlay"), box = document.getElementById("detailModal");
    box.style.maxWidth = "", box.style.width = "";
    let dropPacks = engine.data.packs.filter((p) => p.odds[card.rarity]).map((p) => `${p.zh} (${(p.odds[card.rarity] * 100).toFixed(p.odds[card.rarity] < 0.01 ? 1 : 0)}%)`), nodeHtml = (c, extra = "", isCurrent = !1) => {
      let cLocked = !engine.isDiscovered(c.id), thumb = cLocked ? renderLockedMiniBackHtml(c) : imgTag(c);
      return isCurrent ? `<div class="lineage-node current ${cLocked ? "locked" : ""}" style="--rc:${c.color}">${thumb}<span><b>${cLocked ? "\uFF1F\uFF1F\uFF1F" : c.zh}</b></span></div>` : `<button class="lineage-node ${cLocked ? "locked" : ""}" style="--rc:${c.color}" data-jump-card="${c.id}">${thumb}<span>${cLocked ? `${c.rarity} ???` : c.zh}${extra}</span></button>`;
    }, parentsHtml = card.recipe ? card.recipe.parents.map((p) => {
      let pc = engine.cardById[p.id];
      return nodeHtml(pc, ` (${engine.getTotalCopies(p.id)}/${p.copies})`);
    }).join("") : '<span class="muted" style="font-size:12px">\u539F\u59CB\u5206\u5B50</span>', usedByHtml = card.usedBy.length ? card.usedBy.map((uid) => nodeHtml(engine.cardById[uid])).join("") : '<span class="muted" style="font-size:12px">\u7EC8\u6781\u5F62\u6001</span>', variantsText = entry ? VARIANT_ORDER.map((v) => `${engine.variantById[v].zh} \xD7${entry[v] || 0}`).join(" \xB7 ") : "\u5C1A\u672A\u6301\u6709", recycleVal = engine.getRecycleValue(cardId), canRecycleOne = (entry?.normal || 0) > 1, safeKeep = engine.getSafeKeepCount(cardId), starInfo = !locked && engine.getTotalCopies(cardId) > 0 ? engine.getCardStarUpgradeInfo(cardId) : null, starHtml = starInfo ? `
    <div class="star-upgrade-box">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
        <div>
          <span style="font-weight:800">\u2B50 \u89C9\u9192\u661F\u7EA7\uFF1A</span>
          <span style="color:var(--gold);letter-spacing:1px">${"\u2605".repeat(starInfo.star)}${"\u2606".repeat(5 - starInfo.star)}</span>
          <span class="muted" style="font-size:12px;margin-left:4px">\u4EA7\u51FA \xD7${starInfo.curProdMult.toFixed(2)} \xB7 \u6218\u529B \xD7${starInfo.curCombatMult.toFixed(2)}</span>
        </div>
        ${starInfo.maxed ? '<span class="badge new" style="background:var(--gold);color:#0b0e14">\u6EE1\u661F\u5149\u73AF +1%</span>' : ""}
      </div>
      ${starInfo.maxed ? `<div class="muted" style="font-size:12px;margin-top:4px">\u5DF2\u8FBE\u6700\u9AD8 5\u2605\uFF01\u6C38\u4E45\u4E3A\u300C${card.affZh.join("/")}\u300D\u8C31\u7CFB\u63D0\u4F9B +1% \u5168\u5C40\u4EA7\u51FA\u5149\u73AF\u3002</div>` : `
          <div class="muted" style="font-size:12px;margin-top:4px">
            \u5347\u81F3 ${starInfo.nextStar}\u2605\uFF08\u4EA7\u51FA \xD7${starInfo.nextProdMult.toFixed(2)} \xB7 \u6218\u529B \xD7${starInfo.nextCombatMult.toFixed(2)}\uFF09\uFF1A
            \u9700\u591A\u4F59\u526F\u672C <b>${starInfo.copyAvail}/${starInfo.copyNeed}</b> + <b>${fmtNum(starInfo.resAmt)} ${starInfo.resZh}</b>\uFF08\u4FDD\u7559\u5E95\u5361\u4E0E\u53D8\u4F53\uFF09
          </div>
          <div style="margin-top:8px">
            <button class="${starInfo.canUpgrade ? "gold" : ""}" id="btnUpgradeStar" ${starInfo.canUpgrade ? "" : "disabled"}>\u2B50 \u89C9\u9192\u5347\u661F (${starInfo.star}\u2605 \u2192 ${starInfo.nextStar}\u2605)</button>
          </div>
        `}
    </div>
  ` : "";
    box.className = "detail-modal", box.innerHTML = `
    ${isTextMode2() ? "" : `
      <div class="detail-card-wrap">
        ${renderTcgCardHtml(card, { locked, showQty: !0, clickable: !1, eager: !0 })}
      </div>
    `}
    <div class="detail-meta">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
        <div>
          <h3>${locked ? `\u672A\u53D1\u73B0\u7269\u79CD\uFF08${card.rarity} ${card.eraZh}\uFF09` : `${escapeHtml(card.zh)} <span class="muted" style="font-size:14px;font-weight:500">${escapeHtml(card.name)}</span>`}</h3>
          <div class="muted" style="font-size:12px">\u7B2C ${card.stage} \u9636 \xB7 ${card.eraZh} \xB7 ${card.rarity} ${card.rarityZh}</div>
        </div>
        <button class="ghost" id="btnCloseDetail">\u2715</button>
      </div>

      <dl class="kv-list">
        <dt>\u6240\u5C5E\u8C31\u7CFB</dt><dd>${card.affZh.join(" / ")}\uFF08\u5F53\u524D\u8C31\u7CFB\u52A0\u6210 \xD7${affMult.toFixed(2)}\uFF09</dd>
        <dt>\u7279\u6027\u5B9A\u4F4D</dt><dd>${card.traitZh} \xB7 <span class="role-badge">${TRAIT_ROLES[card.trait]?.role || ""}</span> <span class="muted" style="font-size:12px">${TRAIT_ROLES[card.trait]?.short || ""}</span></dd>
        <dt>\u5F53\u524D\u5B9E\u9645\u4EA7\u51FA</dt><dd style="color:var(--good)">${best ? `+${fmtNum(realRate)} ${card.resZh}/\u79D2\uFF08${engine.isOnBoard(cardId) ? "\u751F\u6001\u76D8\u4E3B\u529B100%+" : "\u4ED3\u5E93\u95F2\u7F6E15%"} \xB7 \u53D8\u4F53\uFF1A${engine.variantById[best].zh} \xD7${engine.variantById[best].mult}\uFF09` : "0/\u79D2\uFF08\u5F53\u524D\u6301\u6709 0 \u5F20\uFF09"}</dd>
        <dt>\u6301\u6709\u53D8\u4F53</dt><dd class="mono" style="font-size:12px">${variantsText}${engine.getBusyCount(cardId) > 0 ? `\uFF08\u6D3E\u9063\u9501\u5B9A \xD7${engine.getBusyCount(cardId)}\uFF09` : ""}</dd>
        <dt>\u5F00\u5305\u6765\u6E90</dt><dd style="font-size:12px">${dropPacks.length ? dropPacks.join("\u3001") : "\u4EC5\u901A\u8FC7\u5408\u6210\u8FDB\u5316\u83B7\u5F97\uFF08\u4E0D\u53EF\u5F00\u5305\uFF09"}</dd>
      </dl>

      ${starHtml}

      ${locked ? `
        <div class="detail-unlock-box" data-no-i18n="1">
          <div style="font-weight:800;font-size:13px">${getLang() === "en" ? "\u{1F513} How to Unlock" : "\u{1F513} \u5982\u4F55\u89E3\u9501\u8FD9\u5F20\u5361"}</div>
          <div class="muted" style="font-size:12px;margin-top:4px;line-height:1.5">
            ${dropPacks.length ? getLang() === "en" ? `Drops from Packs: ${escapeHtml(tr(dropPacks.join(", ")))}` : `\u53EF\u901A\u8FC7\u4EE5\u4E0B\u5361\u5305\u62BD\u53D6\uFF1A${escapeHtml(dropPacks.join("\u3001"))}` : getLang() === "en" ? `Craft-Only species: fuse the 2 parent species below in Evolve (Stage ${card.stage}).` : `\u4EC5\u9650\u5408\u6210\u8FDB\u5316\uFF1A\u96C6\u9F50\u4E0B\u65B9 2 \u79CD\u4EB2\u4EE3\u7269\u79CD\u5E76\u5728\u300C\u5408\u6210\u8FDB\u5316\u300D\u7B2C ${card.stage} \u9636\u878D\u5408\u89E3\u9501\u3002`}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
            ${dropPacks.length ? `<button class="primary" type="button" id="btnDetailGoPacks">${getLang() === "en" ? "Go to Packs" : "\u524D\u5F80\u5F00\u5361\u5305"}</button>` : ""}
            ${card.recipe ? `<button class="primary" type="button" id="btnGoEvolveTop">${getLang() === "en" ? `Go to Evolve S${card.stage}` : `\u524D\u5F80\u7B2C ${card.stage} \u9636\u5408\u6210`}</button>` : ""}
          </div>
        </div>
      ` : ""}

      <div style="margin-top:10px">
        <div class="muted" style="font-size:12px">\u8FDB\u5316\u8C31\u7CFB\u94FE\uFF08\u70B9\u51FB\u8282\u70B9\u8DF3\u8F6C\uFF09\uFF1A</div>
        <div class="lineage-flow">
          <div class="lineage-col">${parentsHtml}</div>
          <span class="lineage-arrow">\u2192</span>
          ${nodeHtml(card, "", !0)}
          <span class="lineage-arrow">\u2192</span>
          <div class="lineage-col">${usedByHtml}</div>
        </div>
      </div>

      <div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">
        ${engine.getTotalCopies(cardId) > 0 ? engine.isOnBoard(cardId) ? '<button class="danger" id="btnDetailToggleBoard">\u4ECE\u751F\u6001\u76D8\u4E0B\u9635</button>' : '<button class="good" id="btnDetailToggleBoard">\u4E0A\u9635\u5230\u751F\u6001\u76D8</button>' : ""}
        ${card.recipe ? `<button class="primary" id="btnGoEvolve">\u524D\u5F80\u7B2C ${card.stage} \u9636\u5408\u6210\u9875\u9762</button>` : ""}
        ${canRecycleOne ? `<button id="btnRecycleOne" title="\u5B89\u5168\u6279\u91CF\u63D0\u7EAF\u4FDD\u7559\u7EBF\uFF1A${safeKeep} \u5F20">\u267B \u63D0\u7EAF 1 \u5F20\u591A\u4F59\u666E\u901A\u5361 (+${fmtNum(recycleVal.amount)} ${recycleVal.zh})</button>` : ""}
      </div>
    </div>
  `, overlay.classList.remove("hidden"), document.getElementById("btnCloseDetail").onclick = () => overlay.classList.add("hidden"), box.querySelectorAll("[data-jump-card]").forEach((btn) => {
      btn.onclick = () => openCardDetail(btn.dataset.jumpCard);
    });
    let goPacks = document.getElementById("btnDetailGoPacks");
    goPacks && (goPacks.onclick = () => {
      overlay.classList.add("hidden"), switchTab("packs");
    });
    let goEvoTop = document.getElementById("btnGoEvolveTop");
    goEvoTop && (goEvoTop.onclick = () => {
      overlay.classList.add("hidden"), ui.evolveStage = card.stage, ui.evolveOnlyReady = !1, switchTab("evolve");
    });
    let goEvo = document.getElementById("btnGoEvolve");
    goEvo && (goEvo.onclick = () => {
      overlay.classList.add("hidden"), ui.evolveStage = card.stage, ui.evolveOnlyReady = !1, switchTab("evolve");
    });
    let btnToggleBoard = document.getElementById("btnDetailToggleBoard");
    btnToggleBoard && (btnToggleBoard.onclick = () => {
      try {
        engine.isOnBoard(cardId) ? (engine.unequipCard(cardId), toast(`\u5DF2\u5C06\u300C${card.zh}\u300D\u79FB\u81F3\u4ED3\u5E93\uFF0815% \u80CC\u666F\u4EA7\u51FA\uFF0C\u53EF\u6D3E\u9063\uFF09`, "")) : (engine.equipCard(cardId), toast(`\u5DF2\u5C06\u300C${card.zh}\u300D\u4E0A\u9635\u5230\u751F\u6001\u76D8\uFF01`, "good")), isServerAuthMode() && queueOptimisticBoard(), sfx.click(), updateLiveMetrics(), ui.tab === "eco" && renderEcoView(), openCardDetail(cardId);
      } catch (err) {
        toast(err.message, "warn");
      }
    });
    let btnRec = document.getElementById("btnRecycleOne");
    btnRec && (btnRec.onclick = (e) => withBusyButton(e.currentTarget, async () => {
      try {
        let res;
        if (isServerAuthMode()) {
          let raw = await sendEvoOp({ op: "recycle", cardId, count: 1, variant: "normal" });
          res = { ...raw, zh: engine.resById[raw.res]?.zh || raw.res };
        } else
          res = engine.recycleCard(cardId, 1, "normal");
        sfx.recycle(), toast(`\u5DF2\u63D0\u7EAF 1 \u5F20\u300C${card.zh}\u300D\u666E\u901A\u5361\uFF1A+${fmtNum(res.total)} ${res.zh}`, "good"), updateLiveMetrics(), ui.tab === "codex" && renderCodexGrid(), openCardDetail(cardId);
      } catch (err) {
        toast(err.message, "warn");
      }
    }));
    let btnStar = document.getElementById("btnUpgradeStar");
    btnStar && (btnStar.onclick = (e) => withBusyButton(e.currentTarget, async () => {
      try {
        let res;
        if (isServerAuthMode()) {
          let raw = await sendMetaOp({ op: "upgrade_star", cardId });
          res = { ...raw, card: engine.cardById[raw.cardId] || card };
        } else
          res = engine.upgradeCardStar(cardId);
        trackGameEvent("star_upgraded", { stage: card.stage, star: res.star }), sfx.evolve(Math.min(10, card.stage + 1)), toast(`\u2B50\u300C${res.card.zh}\u300D\u89C9\u9192\u5347\u81F3 ${res.star}\u2605\uFF01`, "good"), updateLiveMetrics(), ui.tab === "codex" && renderCodexGrid(), openCardDetail(cardId);
      } catch (err) {
        toast(err.message, "warn");
      }
    }));
  }
  function openShareModal() {
    isServerAuthMode() && !ui.serverRef && syncServerReferralOnBoot("").then(() => {
      let ov = document.getElementById("detailOverlay"), bx = document.getElementById("detailModal");
      ov && !ov.classList.contains("hidden") && bx?.classList.contains("share-modal") && openShareModal();
    }).catch(() => {
    });
    let overlay = document.getElementById("detailOverlay"), box = document.getElementById("detailModal");
    box.className = "share-modal", box.style.maxWidth = "", box.style.width = "";
    let st = engine.getReferralStatus(), sRef = ui.serverRef, serverActive = !!(sRef && sRef.ok), myCode = serverActive && sRef.code ? sRef.code : st.myCode, effectiveVerified = serverActive ? Math.max(st.verifiedCount, Number(sRef.inviteCount) || 0) : st.verifiedCount, serverClaimedTiers = new Set(serverActive && Array.isArray(sRef.claimedTiers) ? sRef.claimedTiers : []), effectiveMilestones = st.milestones.map((m) => {
      let claimed = m.claimed || serverClaimedTiers.has(m.count), done = effectiveVerified >= m.count;
      return {
        ...m,
        done,
        claimed,
        claimable: done && !claimed,
        progress: `${Math.min(m.count, effectiveVerified)} / ${m.count}`
      };
    }), canClaimDaily = serverActive ? sRef.lastShareDay !== sRef.serverDate && st.canClaimDailyShare : st.canClaimDailyShare, shareUrl = hasGfs() ? buildPublicShareUrl(myCode, isTextMode2(), getLang()) : buildShareLink(`${location.origin}${location.pathname}`, myCode, isTextMode2()), copyText = hasGfs() ? translateShareText(shareUrl, myCode, engine.getCollectionSummary().discovered) : buildShareCopyText(shareUrl, myCode, engine.getCollectionSummary().discovered), canWebShare = typeof navigator < "u" && typeof navigator.share == "function", defaultInvInput = ui.pendingRefCode && !st.claimedInviterCode && ui.pendingRefCode !== myCode ? ui.pendingRefCode : "", handleDailyShareTrigger = async (sourceEl) => {
      if (isServerAuthMode()) {
        try {
          let sr = await sendSocialOp({ op: "referral_op", sub: "daily_share" });
          if (sr) {
            if (ui.serverRef = { ...ui.serverRef || { ok: !0, code: myCode }, lastShareDay: sr.day }, !sr.granted) {
              toast("\u4ECA\u65E5\u5206\u4EAB\u5956\u52B1\u5DF2\u9886\u8FC7\uFF08UTC+8 \u660E\u65E5\u5237\u65B0\uFF09", "");
              return;
            }
            sfx.milestone(), sourceEl && !isTextMode2() && burstElement(sourceEl, { color: ["#fbbf24", "#34d399", "#38bdf8", "#ffffff"], count: 36, speed: 5.5 });
            let pZh = engine.packById[sr.packId || "soup"]?.zh || "\u539F\u59CB\u6C64\u5361\u5305";
            toast(`\u{1F381} \u6BCF\u65E5\u9996\u6B21\u5206\u4EAB\u6210\u529F\uFF01\u5DF2\u8D60\u9001 ${pZh} \u514D\u8D39\u5238 \xD71`, "gold"), updateLiveMetrics(), ui.tab === "packs" && renderPacksView();
          }
        } catch (err) {
          toast(err.message, "warn");
        }
        return;
      }
      if (serverActive) {
        let sr = await callReferralApi({ action: "daily_share", preferredCode: myCode });
        if (sr && sr.ok && (ui.serverRef = { ...ui.serverRef, lastShareDay: sr.day }, !sr.granted)) {
          toast("\u4ECA\u65E5\u5206\u4EAB\u5956\u52B1\u5DF2\u9886\u8FC7\uFF08UTC+8 \u660E\u65E5\u5237\u65B0\uFF09", "");
          return;
        }
      }
      let res = engine.claimDailyShareReward();
      res.granted && (sfx.milestone(), sourceEl && !isTextMode2() && burstElement(sourceEl, { color: ["#fbbf24", "#34d399", "#38bdf8", "#ffffff"], count: 36, speed: 5.5 }), toast(`\u{1F381} \u6BCF\u65E5\u9996\u6B21\u5206\u4EAB\u6210\u529F\uFF01\u5DF2\u8D60\u9001 ${res.packZh} \u514D\u8D39\u5238 \xD71`, "gold"), updateLiveMetrics(), maybeCloudSave(!0), ui.tab === "packs" && renderPacksView());
    }, serverAuth = isServerAuthMode();
    box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:12px">
      <div>
        <h3 style="margin:0;font-size:19px">\u{1F381} \u597D\u53CB\u5206\u4EAB\u9001\u5361\u5305</h3>
        <div class="muted" style="font-size:12px;margin-top:2px">${serverAuth ? "\u6BCF\u65E5\u5206\u4EAB\u7ACB\u9001 1 \u5F20\u5361\u5305\u5238 \xB7 \u597D\u53CB\u6253\u5F00\u9886 2 \u5238 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xB7 \u670D\u52A1\u7AEF\u81EA\u52A8\u6838\u9500 1/3/5/10 \u9636\u68AF\u5927\u5956" : "\u6BCF\u65E5\u5206\u4EAB\u7ACB\u9001 1 \u5F20\u5361\u5305\u5238 \xB7 \u597D\u53CB\u6253\u5F00\u9886 2 \u5238 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xB7 \u6838\u9500\u597D\u53CB\u56DE\u6267\u518D\u4EAB 1/3/5/10 \u9636\u68AF\u5927\u5956"}</div>
      </div>
      <button class="ghost" id="btnCloseShare">\u2715</button>
    </div>

    <div class="box" style="margin-bottom:12px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <div>
          <span class="muted" style="font-size:12px">\u6211\u7684\u4E13\u5C5E\u9080\u8BF7\u7801\uFF1A</span>
          <b class="mono" style="font-size:17px;color:var(--gold)">${escapeHtml(myCode)}</b>
        </div>
        <span class="badge ${canClaimDaily ? "new" : ""}">${canClaimDaily ? "\u4ECA\u65E5\u5206\u4EAB\u53EF\u9886 +1 \u5238" : "\u4ECA\u65E5\u5206\u4EAB\u5956\u52B1\u5DF2\u9886"}</span>
      </div>
      <input class="form-input mono" id="shareLinkBox" value="${escapeHtml(shareUrl)}" readonly style="font-size:12px;margin-bottom:8px">
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="${canClaimDaily ? "gold" : "primary"}" id="btnCopyShareLink">\u{1F4CB} \u590D\u5236\u94FE\u63A5${canClaimDaily ? "\u5E76\u9886\u4ECA\u65E5\u5361\u5305" : ""}</button>
        <button id="btnCopyShareText">\u{1F4DD} \u590D\u5236\u5206\u4EAB\u6587\u6848</button>
        ${canWebShare ? '<button id="btnNativeShare">\u{1F4F1} \u547C\u8D77\u7CFB\u7EDF\u5206\u4EAB</button>' : ""}
      </div>
    </div>

    <div class="box" style="margin-bottom:12px">
      <h4 style="margin:0 0 6px;font-size:14px">\u{1F39F}\uFE0F \u53D7\u9080\u597D\u53CB\u9886\u65B0\u4EBA\u5927\u793C\u5305\uFF08\u539F\u59CB\u6C64\u5238 \xD72 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD71 + 150 RNA\uFF09</h4>
      ${st.claimedInviterCode ? `
        <div class="muted" style="font-size:12px;margin-bottom:6px">
          \u2705 \u5DF2\u7ED1\u5B9A\u9080\u8BF7\u7801 <b class="mono">${escapeHtml(st.claimedInviterCode)}</b>${serverAuth ? "\uFF08\u670D\u52A1\u7AEF\u5DF2\u81EA\u52A8\u4E3A\u9080\u8BF7\u4EBA\u8BB0\u8D26\u53D1\u5238\uFF09" : "\u3002\u8BF7\u628A\u4E0B\u65B9\u300C\u597D\u53CB\u56DE\u6267\u7801\u300D\u53D1\u7ED9\u9080\u8BF7\u4F60\u7684\u4EBA\u6838\u9500\u9886\u5305\uFF1A"}
        </div>
        ${serverAuth ? "" : `
          <textarea class="share-code-box" id="myAckBox" readonly>${escapeHtml(st.myAckCode)}</textarea>
          <div style="margin-top:8px">
            <button class="good" id="btnCopyMyAck">\u{1F4CB} \u590D\u5236\u6211\u7684\u56DE\u6267\u7801\u53D1\u7ED9\u597D\u53CB</button>
          </div>
        `}
      ` : `
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <input class="form-input mono" id="inpInviterCode" placeholder="\u8F93\u5165\u597D\u53CB\u9080\u8BF7\u7801\uFF0C\u4F8B\u5982 EVO-7K4M9P" value="${escapeHtml(defaultInvInput)}" style="flex:1;min-width:180px">
          <button class="gold" id="btnRedeemInvite" style="flex-shrink:0">\u7ACB\u9886\u65B0\u4EBA\u793C\u5305</button>
        </div>
      `}
    </div>

    <div class="box">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <h4 style="margin:0;font-size:14px">${serverAuth ? "\u2728 \u9080\u8BF7\u9636\u68AF\u5361\u5305\u5956\u52B1" : "\u2728 \u6838\u9500\u597D\u53CB\u56DE\u6267 & \u9636\u68AF\u5361\u5305\u5956\u52B1"}</h4>
        <span class="mono muted" style="font-size:12px">\u5DF2\u6838\u9500\u597D\u53CB\uFF1A<b>${effectiveVerified}</b> / ${st.maxVerified}</span>
      </div>
      ${serverAuth ? "" : `
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
          <input class="form-input mono" id="inpFriendAck" placeholder="\u7C98\u8D34\u597D\u53CB\u53D1\u6765\u7684 EVO2-ACK- \u56DE\u6267\u7801\uFF0C\u6BCF\u6838\u9500 1 \u4F4D\u7ACB\u9001 1 \u5F20\u5361\u5305\u5238 + \u8BF1\u53D8\u5242" style="flex:1;min-width:200px;font-size:11.5px">
          <button class="primary" id="btnRedeemAck" style="flex-shrink:0">\u6838\u9500\u9886\u5361\u5305</button>
        </div>
      `}
      <div class="ref-ms-grid">
        ${effectiveMilestones.map((m) => `
          <div class="ref-ms-card ${m.claimed ? "claimed" : m.claimable ? "claimable" : ""}">
            <div style="font-weight:800;font-size:13px">${m.count} \u4F4D\u597D\u53CB</div>
            <div class="muted" style="font-size:11px;line-height:1.35">${escapeHtml(m.label)}</div>
            <div style="margin-top:auto">
              ${m.claimable ? `<button class="gold" data-claim-ref-ms="${m.count}" style="width:100%;padding:4px 8px;font-size:11.5px">\u9886\u53D6</button>` : `<span class="mono muted" style="font-size:11px">${m.claimed ? "\u2705 \u5DF2\u9886\u53D6" : m.progress}</span>`}
            </div>
          </div>
        `).join("")}
      </div>
      ${!serverAuth && st.verifiedFriends.length ? `
        <div class="muted" style="font-size:11.5px;margin-top:10px">
          \u5DF2\u6838\u9500\uFF1A${st.verifiedFriends.map((f) => `${escapeHtml(f.friendName)}(${escapeHtml(f.friendCode)})`).join("\u3001")}
        </div>
      ` : ""}
      <div class="muted" style="font-size:11px;margin-top:10px;line-height:1.45">
        ${serverAuth || serverActive ? "\u670D\u52A1\u7AEF\u6743\u5A01\u8BB0\u8D26\u5DF2\u5F00\u542F\uFF1A\u597D\u53CB\u901A\u8FC7\u4F60\u7684\u94FE\u63A5\u6253\u5F00\u5373\u81EA\u52A8\u4E3A\u4F60\u8BB0\u8D26\u53D1\u5238\uFF0C\u65E0\u9700\u590D\u5236\u56DE\u6267\u7801\uFF01" : `\u8BF4\u660E\uFF1A\u5F53\u524D\u4E3A\u7EAF\u9759\u6001\u9632\u5237\u6A21\u5F0F\uFF0C\u6BCF\u65E5\u5206\u4EAB\u7ACB\u5F97 1 \u5238\uFF0C\u9080\u8BF7\u597D\u53CB\u901A\u8FC7 FNV \u6821\u9A8C\u56DE\u6267\u7801\u6838\u9500\uFF08\u4E0A\u9650 ${st.maxVerified} \u4EBA\uFF09\u3002`}
      </div>
    </div>
  `, overlay.classList.remove("hidden"), document.getElementById("btnCloseShare").onclick = () => overlay.classList.add("hidden"), document.getElementById("btnCopyShareLink").onclick = async (e) => {
      try {
        await navigator.clipboard.writeText(shareUrl), toast("\u4E13\u5C5E\u5206\u4EAB\u94FE\u63A5\u5DF2\u590D\u5236\uFF01", "good");
      } catch {
        document.getElementById("shareLinkBox")?.select(), toast("\u8BF7\u6309 Ctrl+C \u590D\u5236\u9009\u4E2D\u94FE\u63A5", "");
      }
      await handleDailyShareTrigger(e.currentTarget), openShareModal();
    }, document.getElementById("btnCopyShareText").onclick = async (e) => {
      try {
        await navigator.clipboard.writeText(copyText), toast("\u5206\u4EAB\u6587\u6848\u5DF2\u590D\u5236\uFF0C\u53EF\u76F4\u63A5\u53D1\u5FAE\u4FE1/QQ/Discord\uFF01", "good");
      } catch {
        prompt("\u590D\u5236\u4EE5\u4E0B\u5206\u4EAB\u6587\u6848\uFF1A", copyText);
      }
      await handleDailyShareTrigger(e.currentTarget), openShareModal();
    };
    let btnNative = document.getElementById("btnNativeShare");
    btnNative && (btnNative.onclick = async (e) => {
      try {
        await navigator.share({ title: "\u8FDB\u5316\u5361\u5305 \xB7 Evolve Cards", text: copyText, url: shareUrl }), await handleDailyShareTrigger(e.currentTarget), openShareModal();
      } catch {
      }
    });
    let btnRedeemInv = document.getElementById("btnRedeemInvite");
    btnRedeemInv && (btnRedeemInv.onclick = async () => {
      let code = document.getElementById("inpInviterCode")?.value || "";
      try {
        let clean = normalizeInviteCode(code);
        if (isServerAuthMode()) {
          if (!clean) throw new Error("\u9080\u8BF7\u7801\u683C\u5F0F\u4E0D\u6B63\u786E\uFF08\u5E94\u4E3A EVO- \u52A0 6 \u4F4D\u5B57\u6BCD/\u6570\u5B57\uFF0C\u4E0D\u542B 0/O/1/I\uFF09");
          let b = await sendSocialOp({ op: "referral_op", sub: "bind_invite", refCode: clean });
          ui.serverRef = { ...ui.serverRef || { ok: !0, code: myCode }, referredBy: b?.inviterCode || clean };
        } else {
          let meta = getPlayerMeta();
          if (serverActive) {
            if (!clean) throw new Error("\u9080\u8BF7\u7801\u683C\u5F0F\u4E0D\u6B63\u786E\uFF08\u5E94\u4E3A EVO- \u52A0 6 \u4F4D\u5B57\u6BCD/\u6570\u5B57\uFF0C\u4E0D\u542B 0/O/1/I\uFF09");
            let b = await callReferralApi({
              action: "bind",
              refCode: clean,
              preferredCode: myCode,
              name: meta.playerName
            });
            if (!b || !b.ok) {
              let errMap = {
                self_referral: "\u4E0D\u80FD\u4F7F\u7528\u81EA\u5DF1\u7684\u9080\u8BF7\u7801",
                already_bound: "\u4F60\u5DF2\u7ED1\u5B9A\u8FC7\u597D\u53CB\u9080\u8BF7\u7801",
                code_not_found: "\u672A\u627E\u5230\u8BE5\u9080\u8BF7\u7801\uFF0C\u8BF7\u6838\u5BF9\u540E\u91CD\u8BD5",
                invalid_code: "\u9080\u8BF7\u7801\u683C\u5F0F\u4E0D\u6B63\u786E"
              };
              throw new Error(errMap[b?.error] || "\u7ED1\u5B9A\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5");
            }
            ui.serverRef = { ...ui.serverRef, referredBy: b.inviterCode };
          }
          engine.redeemInviteCode(code, meta.playerName), maybeCloudSave(!0);
        }
        ui.pendingRefCode = "", sfx.milestone(), toast("\u65B0\u4EBA\u793C\u5305\u5DF2\u5230\u8D26\uFF1A\u539F\u59CB\u6C64\u5238 \xD72 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD71 + 150 RNA\uFF01", "gold"), updateLiveMetrics(), ui.tab === "packs" && renderPacksView(), openShareModal();
      } catch (err) {
        toast(err.message, "warn");
      }
    });
    let btnCopyAck = document.getElementById("btnCopyMyAck");
    btnCopyAck && (btnCopyAck.onclick = async () => {
      try {
        await navigator.clipboard.writeText(st.myAckCode), toast("\u56DE\u6267\u7801\u5DF2\u590D\u5236\uFF0C\u53D1\u7ED9\u9080\u8BF7\u4F60\u7684\u597D\u53CB\u6838\u9500\u9886\u5361\u5305\u5427\uFF01", "good");
      } catch {
        document.getElementById("myAckBox")?.select(), toast("\u8BF7\u6309 Ctrl+C \u590D\u5236\u9009\u4E2D\u56DE\u6267\u7801", "");
      }
    });
    let btnRedeemAck = document.getElementById("btnRedeemAck");
    btnRedeemAck && (btnRedeemAck.onclick = () => {
      let raw = document.getElementById("inpFriendAck")?.value || "";
      try {
        let res = engine.redeemFriendAck(raw);
        sfx.milestone(), toast(`\u6838\u9500\u6210\u529F\uFF01\u6765\u81EA\u300C${res.friend.friendName}\u300D\uFF1A\u83B7 ${res.rewardPackZh}\u5238\xD71 + ${MUTAGEN_DEFS[res.rewardMutagen]?.name || ""}\xD71`, "gold"), updateLiveMetrics(), ui.tab === "packs" && renderPacksView(), openShareModal();
      } catch (err) {
        toast(err.message, "warn");
      }
    }), box.querySelectorAll("[data-claim-ref-ms]").forEach((btn) => {
      btn.onclick = async () => {
        let tier = Number(btn.dataset.claimRefMs);
        try {
          if (isServerAuthMode()) {
            let sr = await sendSocialOp({ op: "referral_op", sub: "claim_tier", tier });
            ui.serverRef = { ...ui.serverRef || { ok: !0, code: myCode }, claimedTiers: sr?.claimedTiers || [] };
            let def = effectiveMilestones.find((x) => x.count === tier);
            sfx.milestone(), toast(`\u5DF2\u9886\u53D6\u9080\u8BF7\u91CC\u7A0B\u7891\u5956\u52B1\uFF1A${sr?.def?.label || def?.label || tier}`, "gold");
          } else if (serverActive) {
            let sr = await callReferralApi({ action: "claim_tier", tier, preferredCode: myCode });
            if (!sr || !sr.ok) {
              let m = { not_enough_invites: `\u9700\u5148\u9080\u8BF7 ${tier} \u4F4D\u6709\u6548\u597D\u53CB`, already_claimed: "\u8BE5\u9080\u8BF7\u5956\u52B1\u5DF2\u9886\u53D6" };
              throw new Error(m[sr?.error] || "\u9886\u53D6\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5");
            }
            ui.serverRef = { ...ui.serverRef, claimedTiers: sr.claimedTiers };
            let def = effectiveMilestones.find((x) => x.count === tier);
            if (def && !engine.state.referral.claimedMilestones.includes(tier)) {
              engine.state.tickets[def.packId] = (engine.state.tickets[def.packId] || 0) + def.qty;
              for (let [mid, qty] of Object.entries(def.mutagens || {}))
                engine.addMutagen(mid, qty);
              engine.state.referral.claimedMilestones.push(tier), engine.save(), maybeCloudSave(!0);
            }
            sfx.milestone(), toast(`\u5DF2\u9886\u53D6\u9080\u8BF7\u91CC\u7A0B\u7891\u5956\u52B1\uFF1A${def?.label || tier}`, "gold");
          } else {
            let def = engine.claimReferralMilestone(tier);
            sfx.milestone(), toast(`\u5DF2\u9886\u53D6\u9080\u8BF7\u91CC\u7A0B\u7891\u5956\u52B1\uFF1A${def.label}`, "gold");
          }
          updateLiveMetrics(), ui.tab === "packs" && renderPacksView(), openShareModal();
        } catch (err) {
          toast(err.message, "warn");
        }
      };
    });
  }
  function openAccountModal(initialMode = null) {
    let overlay = document.getElementById("detailOverlay"), box = document.getElementById("detailModal"), user = accountMgr.getCurrentUser(), syncMode = accountMgr.getSyncMode(), accounts = accountMgr.listAccounts();
    initialMode ? ui.accountMode = initialMode : !user && ui.accountMode !== "register" && ui.accountMode !== "sync" && (ui.accountMode = "login"), box.className = "account-modal", box.style.maxWidth = "", box.style.width = "";
    let headerHtml = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:12px">
      <div>
        <h3 style="margin:0;font-size:19px">${user ? `${user.avatar} \u8D26\u53F7\u4E2D\u5FC3\uFF1A${escapeHtml(user.nickname)}` : "\u{1F464} \u8D26\u53F7\u4E0E\u5B58\u6863\u540C\u6B65"}</h3>
        <div class="muted" style="font-size:12px;margin-top:2px">${escapeHtml(syncMode.label)}</div>
      </div>
      <div style="display:flex;gap:6px;align-items:center">
        <button class="gold" id="btnAccOpenShare" style="font-size:12px;padding:5px 10px">\u{1F381} \u5206\u4EAB\u9886\u5361\u5305</button>
        <button class="ghost" id="btnCloseAccount">\u2715</button>
      </div>
    </div>
  `;
    if (hasAccountCloud() && !user) {
      overlay.classList.add("hidden"), renderAuthGateView(), setTimeout(() => {
        try {
          document.getElementById("gateLoginUser")?.focus();
        } catch {
        }
      }, 10);
      return;
    }
    if (user && hasAccountCloud()) {
      let summary = engine ? engine.getCollectionSummary() : { discovered: 0, total: 122 }, syncMeta = accountMgr.getCloudSyncMeta(), syncTimeText = syncMeta?.lastSyncedAt ? new Date(syncMeta.lastSyncedAt).toLocaleString(getLang() === "en" ? "en-US" : "zh-CN", { hour12: !1 }) : "", googleAvailable = !!ui.googleAuth?.available, googleSectionHtml = user.googleLinked ? `<div style="color:var(--good);font-weight:700;font-size:13px">\u2705 \u5DF2\u7ED1\u5B9A Google \u8D26\u53F7${user.googleEmail ? ` <span class="muted mono" style="font-weight:400">(${escapeHtml(user.googleEmail)})</span>` : ""}</div>` : googleAvailable ? '<button type="button" class="btn-google" id="btnAccBindGoogle"><span>G</span><span>\u7ED1\u5B9A Google \u8D26\u53F7\uFF08\u4E92\u901A\u5171\u4EAB\u8FDB\u5EA6\uFF09</span></button>' : '<div class="muted" style="font-size:12px">Google \u767B\u5F55\u4E92\u901A\u5C06\u5728\u7AD9\u70B9\u5B8C\u6210 OAuth \u914D\u7F6E\u540E\u81EA\u52A8\u5F00\u542F</div>', pwdBindHtml = user.hasPassword ? "" : `
      <form id="accLinkExistingForm" style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border)">
        <div style="font-weight:700;font-size:13px;margin-bottom:4px">\u{1F517} \u5DF2\u6709\u65E7\u6CE8\u518C\u8D26\u53F7\uFF1F\u7ED1\u5B9A\u6B64 Google \u5E76\u5207\u56DE\u8001\u53F7\u8FDB\u5EA6</div>
        <div class="muted" style="font-size:12px;margin-bottom:8px;line-height:1.5">\u8F93\u5165\u6B64\u524D\u6CE8\u518C\u7684\u7528\u6237\u540D\u548C\u5BC6\u7801\uFF0C\u5C06\u5F53\u524D Google \u7ED1\u5B9A\u5230\u8BE5\u8001\u8D26\u53F7\u5E76\u7ACB\u5373\u6062\u590D\u8001\u53F7\u5168\u90E8\u8FDB\u5EA6\uFF08\u5F53\u524D\u65B0\u53F7\u5C06\u88AB\u66FF\u4EE3\uFF09\u3002</div>
        <div class="form-field"><label for="linkOldUser">\u539F\u6CE8\u518C\u7528\u6237\u540D</label><input class="form-input" id="linkOldUser" autocomplete="username" placeholder="\u8F93\u5165\u6CE8\u518C\u7528\u6237\u540D" required></div>
        <div class="form-field"><label for="linkOldPass">\u539F\u8D26\u53F7\u5BC6\u7801</label><input class="form-input" id="linkOldPass" type="password" autocomplete="current-password" placeholder="\u8F93\u5165\u5BC6\u7801" required></div>
        <button class="primary" type="submit" style="width:100%">\u5173\u8054\u8001\u8D26\u53F7\u5E76\u6062\u590D\u8FDB\u5EA6</button>
      </form>
      <details style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border)">
        <summary style="cursor:pointer;font-size:12.5px;color:var(--text-dim);font-weight:600">\u6CA1\u6709\u8001\u8D26\u53F7\uFF1F\u4E3A\u5F53\u524D Google \u53F7\u8865\u5145\u8BBE\u7F6E\u65B0\u7528\u6237\u540D\u4E0E\u5BC6\u7801</summary>
        <form id="accBindCredsForm" style="margin-top:10px">
          <div class="form-field"><label for="bindUser">\u7528\u6237\u540D\uFF083\u201316 \u4F4D\u5B57\u6BCD/\u6570\u5B57/\u4E0B\u5212\u7EBF/\u4E2D\u6587\uFF09</label><input class="form-input" id="bindUser" autocomplete="username" placeholder="\u8BBE\u7F6E\u767B\u5F55\u7528\u6237\u540D" required></div>
          <div class="form-field"><label for="bindPass">\u5BC6\u7801\uFF08\u81F3\u5C11 6 \u4F4D\uFF09</label><input class="form-input" id="bindPass" type="password" autocomplete="new-password" minlength="6" placeholder="\u8BBE\u7F6E\u767B\u5F55\u5BC6\u7801" required></div>
          <button class="ghost" type="submit" style="width:100%">\u7ED1\u5B9A\u7528\u6237\u540D\u4E0E\u5BC6\u7801</button>
        </form>
      </details>
    `;
      box.innerHTML = `
      ${headerHtml}
      <div class="box" style="margin-bottom:14px">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <div>
            <div><b>${escapeHtml(user.nickname)}</b> <span class="muted mono" style="font-size:12px">@${escapeHtml(user.username)}</span></div>
            <div class="muted" style="font-size:12px">\u56FE\u9274 ${summary.discovered}/${summary.total} \xB7 \u5DF2\u5F00 ${engine?.state?.stats?.packsOpened || 0} \u5305 \xB7 \u5DF2\u8FDB\u5316 ${engine?.state?.stats?.evolutions || 0} \u6B21</div>
            <div class="muted" style="font-size:12px;margin-top:2px">\u2601\uFE0F ${syncMeta?.rev ? `\u5DF2\u540C\u6B65\u81F3 S1 \u4E91\u7AEF \xB7 v${syncMeta.rev}` : "\u4E91\u7AEF\u8FDE\u63A5\u4E2D"}${syncTimeText ? ` \xB7 ${escapeHtml(syncTimeText)}` : ""}</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="ghost" id="btnCloudSyncNow">\u{1F504} \u540C\u6B65\u72B6\u6001</button>
            <button class="danger" id="btnLogoutAcc">\u9000\u51FA\u767B\u5F55</button>
          </div>
        </div>
        <div style="margin-top:12px">
          <div class="muted" style="font-size:12px;margin-bottom:6px">\u4FEE\u6539\u6635\u79F0 / \u5934\u50CF\uFF1A</div>
          <div style="display:flex;gap:8px;margin-bottom:8px">
            <input class="form-input" id="editNick" value="${escapeHtml(user.nickname)}" maxlength="20">
            <button class="primary" id="btnSaveProfile" style="flex-shrink:0">\u4FDD\u5B58</button>
          </div>
          <div class="avatar-grid">
            ${AVATAR_CHOICES.map((av) => `<button class="avatar-btn ${user.avatar === av ? "active" : ""}" data-pick-av="${av}">${av}</button>`).join("")}
          </div>
        </div>
      </div>

      <div class="box">
        <h4 style="margin:0 0 8px;font-size:14px">\u{1F517} \u767B\u5F55\u65B9\u5F0F\u4E92\u901A\uFF08\u540C\u4E00\u8D26\u53F7\u6570\u636E\u5171\u4EAB\uFF09</h4>
        <div class="muted" style="font-size:12px;margin-bottom:10px;line-height:1.55">\u8FDB\u5EA6\u7531\u670D\u52A1\u7AEF\u5B9E\u65F6\u9759\u9ED8\u6258\u7BA1\uFF0C\u5DF2\u5168\u9762\u79FB\u9664\u672C\u5730\u5B58\u6863\u4E0E\u624B\u52A8\u5BFC\u5165\u5BFC\u51FA\uFF08\u5355\u8D26\u53F7\u540C\u65F6\u4EC5\u9650 1 \u53F0\u8BBE\u5907\u5728\u7EBF\uFF09\u3002</div>
        ${googleSectionHtml}
        ${pwdBindHtml}
      </div>
    `, overlay.classList.remove("hidden"), document.getElementById("btnCloseAccount").onclick = () => overlay.classList.add("hidden"), document.getElementById("btnAccOpenShare").onclick = () => {
        sfx.click(), openShareModal();
      };
      let btnSyncNow = document.getElementById("btnCloudSyncNow");
      btnSyncNow && (btnSyncNow.onclick = async () => {
        btnSyncNow.disabled = !0, btnSyncNow.textContent = locText("\u540C\u6B65\u4E2D\u2026");
        try {
          await sendCoreOp({ op: "sync" }), buildResBar(), renderCurrentTab(), updateLiveMetrics({ full: !0 }), toast("\u2601\uFE0F \u670D\u52A1\u7AEF\u5DF2\u540C\u6B65\u6700\u65B0\u72B6\u6001", "good"), openAccountModal();
        } catch (err) {
          toast(err.message, "warn");
        } finally {
          btnSyncNow.isConnected && (btnSyncNow.disabled = !1, btnSyncNow.textContent = locText("\u{1F504} \u540C\u6B65\u72B6\u6001"));
        }
      }), document.getElementById("btnLogoutAcc").onclick = async () => {
        try {
          engine && await flushPendingBatch();
        } catch {
        }
        accountMgr.logout(), overlay.classList.add("hidden"), toast("\u5DF2\u9000\u51FA\u767B\u5F55", ""), exitToAuthGate("\u5DF2\u9000\u51FA\u767B\u5F55");
      };
      let btnBindGoogle = document.getElementById("btnAccBindGoogle");
      btnBindGoogle && (btnBindGoogle.onclick = async () => {
        if (ui.googleAuth?.member) {
          btnBindGoogle.disabled = !0;
          try {
            let gEmail = ui.googleAuth.member.email || "";
            try {
              await accountMgr.bindGoogleAccount({ email: gEmail });
            } catch (err) {
              if (err?.code === "google_bound_has_progress") {
                if (!await openConfirmModal({
                  title: "\u786E\u8BA4\u6539\u7ED1 Google \u8D26\u53F7",
                  message: `\u8BE5 Google \u8D26\u53F7\u5DF2\u7ED1\u5B9A\u4E00\u4E2A\u6709\u8FDB\u5EA6\u7684\u4E34\u65F6\u53F7\uFF08${err.meta?.otherNickname || "Google"}\uFF09\uFF0C\u6539\u7ED1\u540E\u539F\u4E34\u65F6\u53F7\u5C06\u88AB\u89E3\u7ED1\uFF0C\u4EE5\u540E Google \u767B\u5F55\u5C06\u76F4\u63A5\u8FDB\u5165\u5F53\u524D\u8D26\u53F7\u3002`,
                  confirmText: "\u786E\u8BA4\u6539\u7ED1\u5230\u5F53\u524D\u8D26\u53F7",
                  cancelText: "\u53D6\u6D88",
                  danger: !0
                })) return;
                await accountMgr.bindGoogleAccount({ email: gEmail, forceRebind: !0 });
              } else
                throw err;
            }
            toast("Google \u8D26\u53F7\u5DF2\u7ED1\u5B9A\uFF01\u73B0\u5728\u4E24\u79CD\u65B9\u5F0F\u5171\u4EAB\u540C\u4E00\u5957\u8FDB\u5EA6\u3002", "good"), openAccountModal();
          } catch (err) {
            toast(err.message, "warn");
          } finally {
            btnBindGoogle.isConnected && (btnBindGoogle.disabled = !1);
          }
        } else {
          try {
            sessionStorage.setItem("evo_pending_google_bind", "1");
          } catch {
          }
          toast("\u6B63\u5728\u8DF3\u8F6C Google \u6388\u6743\u2026", ""), triggerGoogleLogin();
        }
      });
      let linkExistingForm = document.getElementById("accLinkExistingForm");
      linkExistingForm && (linkExistingForm.onsubmit = async (e) => {
        e.preventDefault();
        let sb = linkExistingForm.querySelector('button[type="submit"]');
        if (!sb?.disabled) {
          sb && (sb.disabled = !0);
          try {
            let username = document.getElementById("linkOldUser").value, password = document.getElementById("linkOldPass").value, email = ui.googleAuth?.member?.email || user.googleEmail || "", res;
            try {
              res = await accountMgr.linkGoogleToExistingAccount({ username, password, email });
            } catch (err) {
              if (err?.code === "current_google_has_progress") {
                if (!await openConfirmModal({
                  title: "\u786E\u8BA4\u5207\u56DE\u8001\u8D26\u53F7\u5E76\u8986\u76D6\u5F53\u524D\u4E34\u65F6\u53F7",
                  message: "\u5F53\u524D Google \u8D26\u53F7\u5DF2\u6709\u6E38\u620F\u8FDB\u5EA6\u3002\u786E\u8BA4\u540E\u5C06\u653E\u5F03\u5F53\u524D\u4E34\u65F6\u53F7\u8FDB\u5EA6\uFF0C\u5C06\u6B64 Google \u8D26\u53F7\u7ED1\u5B9A\u5230\u539F\u6CE8\u518C\u8D26\u53F7\u5E76\u6062\u590D\u8001\u53F7\u5168\u90E8\u8FDB\u5EA6\u3002",
                  confirmText: "\u786E\u8BA4\u7ED1\u5B9A\u5E76\u6062\u590D\u8001\u53F7",
                  cancelText: "\u53D6\u6D88",
                  danger: !0
                })) return;
                res = await accountMgr.linkGoogleToExistingAccount({ username, password, email, confirmDiscardCurrent: !0 });
              } else
                throw err;
            }
            overlay.classList.add("hidden"), enterGameSession({ cloudSave: res.cloudSave || null, serverNow: res.serverNow || Date.now() }), toast("\u2705 \u5DF2\u7ED1\u5B9A\u8001\u8D26\u53F7\u5E76\u6062\u590D\u5168\u90E8\u8FDB\u5EA6\uFF01\u4EE5\u540E\u4E24\u79CD\u65B9\u5F0F\u767B\u5F55\u4E92\u901A", "good");
          } catch (err) {
            toast(err.message, "warn");
          } finally {
            sb?.isConnected && (sb.disabled = !1);
          }
        }
      });
      let bindCredsForm = document.getElementById("accBindCredsForm");
      bindCredsForm && (bindCredsForm.onsubmit = async (e) => {
        e.preventDefault();
        let sb = bindCredsForm.querySelector('button[type="submit"]');
        if (!sb?.disabled) {
          sb && (sb.disabled = !0);
          try {
            await accountMgr.bindCredentials({
              username: document.getElementById("bindUser").value,
              password: document.getElementById("bindPass").value
            }), toast("\u7528\u6237\u540D\u4E0E\u5BC6\u7801\u5DF2\u7ED1\u5B9A\uFF01\u73B0\u5728\u4E24\u79CD\u65B9\u5F0F\u5171\u4EAB\u540C\u4E00\u5957\u8FDB\u5EA6\u3002", "good"), syncAccountButton(), openAccountModal();
          } catch (err) {
            toast(err.message, "warn");
          } finally {
            sb?.isConnected && (sb.disabled = !1);
          }
        }
      }), box.querySelectorAll("[data-pick-av]").forEach((b) => {
        b.onclick = async () => {
          try {
            await accountMgr.updateProfile({ avatar: b.dataset.pickAv }), syncAccountButton(), openAccountModal();
          } catch (err) {
            toast(err.message, "warn");
          }
        };
      }), document.getElementById("btnSaveProfile").onclick = async () => {
        let btn = document.getElementById("btnSaveProfile");
        btn.disabled = !0;
        try {
          let updated = await accountMgr.updateProfile({ nickname: document.getElementById("editNick").value });
          syncNickname(updated.nickname || updated.username).catch(() => {
          }), toast("\u6635\u79F0\u5DF2\u66F4\u65B0", "good"), syncAccountButton(), openAccountModal();
        } catch (err) {
          toast(err.message, "warn");
        } finally {
          btn.isConnected && (btn.disabled = !1);
        }
      };
      return;
    }
    if (user) {
      let syncCode = accountMgr.exportSyncPassport(engine.state), summary = engine.getCollectionSummary(), isCloud = accountMgr.isCloudLoggedIn(), syncMeta = accountMgr.getCloudSyncMeta(), syncTimeText = syncMeta?.lastSyncedAt ? new Date(syncMeta.lastSyncedAt).toLocaleString(getLang() === "en" ? "en-US" : "zh-CN", { hour12: !1 }) : "";
      box.innerHTML = `
      ${headerHtml}
      <div class="box" style="margin-bottom:14px">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <div>
            <div><b>${escapeHtml(user.nickname)}</b> <span class="muted mono" style="font-size:12px">@${escapeHtml(user.username)}</span></div>
            <div class="muted" style="font-size:12px">\u56FE\u9274 ${summary.discovered}/${summary.total} \xB7 \u5DF2\u5F00 ${engine.state.stats.packsOpened} \u5305 \xB7 \u5DF2\u8FDB\u5316 ${engine.state.stats.evolutions} \u6B21</div>
            ${isCloud ? `<div class="muted" style="font-size:12px;margin-top:2px">\u2601\uFE0F ${syncTimeText ? `\u6700\u8FD1\u4E91\u7AEF\u540C\u6B65\uFF1A${escapeHtml(syncTimeText)} \xB7 v${syncMeta.rev}` : "\u5DF2\u8FDE\u63A5\u4E91\u7AEF\u5B58\u6863"}</div>` : ""}
          </div>
          <button class="danger" id="btnLogoutAcc">\u9000\u51FA\u5230\u6E38\u5BA2</button>
        </div>
        ${isCloud ? `
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
            <button class="primary" id="btnCloudPushNow" style="font-size:12px;padding:6px 12px">\u2601\uFE0F \u7ACB\u5373\u4E0A\u4F20\u4E91\u7AEF</button>
            <button class="good" id="btnCloudPullNow" style="font-size:12px;padding:6px 12px">\u2B07\uFE0F \u62C9\u53D6\u4E91\u7AEF\u5B58\u6863</button>
          </div>
        ` : ""}
        <div style="margin-top:12px">
          <div class="muted" style="font-size:12px;margin-bottom:6px">\u4FEE\u6539\u6635\u79F0 / \u5934\u50CF\uFF1A</div>
          <div style="display:flex;gap:8px;margin-bottom:8px">
            <input class="form-input" id="editNick" value="${escapeHtml(user.nickname)}" maxlength="20">
            <button class="primary" id="btnSaveProfile" style="flex-shrink:0">\u4FDD\u5B58</button>
          </div>
          <div class="avatar-grid">
            ${AVATAR_CHOICES.map((av) => `<button class="avatar-btn ${user.avatar === av ? "active" : ""}" data-pick-av="${av}">${av}</button>`).join("")}
          </div>
        </div>
      </div>

      <div class="box">
        ${isCloud ? `
          <h4 style="margin:0 0 6px;font-size:14px">\u{1F6E1}\uFE0F \u4E91\u7AEF\u8D26\u53F7\u5B89\u5168\u540C\u6B65</h4>
          <div class="muted" style="font-size:12px;line-height:1.6">\u5DF2\u542F\u7528\u4E91\u7AEF\u8D26\u53F7\u81EA\u52A8\u540C\u6B65\uFF08\u5355\u8D26\u53F7\u9650\u4E00\u53F0\u8BBE\u5907\u540C\u65F6\u5728\u7EBF\uFF0C\u6362\u8BBE\u5907\u76F4\u63A5\u767B\u5F55\u540C\u8D26\u53F7\u5373\u53EF\uFF09\u3002\u4E3A\u4FDD\u969C\u5168\u670D\u6392\u884C\u699C\u516C\u5E73\uFF0C\u7EBF\u4E0A\u5DF2\u5173\u95ED\u660E\u6587\u53E3\u4EE4\u5BFC\u5165\uFF0C\u4EC5\u4FDD\u7559\u4EE5\u4E0B\u53EA\u8BFB\u5907\u4EFD\u5BFC\u51FA\uFF1A</div>
          <textarea class="sync-code-box" id="syncExportBox" readonly style="margin-top:8px">${escapeHtml(syncCode)}</textarea>
          <div style="display:flex;gap:8px;margin-top:8px">
            <button class="good" id="btnCopySync">\u590D\u5236\u53EA\u8BFB\u5907\u4EFD\u53E3\u4EE4</button>
          </div>
        ` : `
          <h4 style="margin:0 0 6px;font-size:14px">\u{1F501} \u8DE8\u8BBE\u5907\u540C\u6B65\u53E3\u4EE4\uFF08EVO2\uFF09</h4>
          <div class="muted" style="font-size:12px;margin-bottom:8px">\u4F5C\u4E3A\u79BB\u7EBF\u53CC\u91CD\u5907\u4EFD\uFF1A\u590D\u5236\u53E3\u4EE4\u5230\u624B\u673A\u6216\u53E6\u4E00\u53F0\u7535\u8111\u5BFC\u5165\uFF0C\u4E5F\u53EF\u5B8C\u6574\u5E26\u8D70\u5F53\u524D\u8D26\u53F7\u7684\u5361\u724C\u3001\u8D44\u6E90\u3001\u4FDD\u5E95\u4E0E\u91CC\u7A0B\u7891\u8FDB\u5EA6\u3002</div>
          <textarea class="sync-code-box" id="syncExportBox" readonly>${escapeHtml(syncCode)}</textarea>
          <div style="display:flex;gap:8px;margin:8px 0 14px">
            <button class="good" id="btnCopySync">\u590D\u5236\u6211\u7684\u540C\u6B65\u53E3\u4EE4</button>
          </div>
          <div class="muted" style="font-size:12px;margin-bottom:6px">\u6216\u8005\u7C98\u8D34\u540C\u6B65\u53E3\u4EE4\u8986\u76D6\u6062\u590D\u5F53\u524D\u8D26\u53F7\u5B58\u6863\uFF1A</div>
          <textarea class="sync-code-box" id="syncImportBox" placeholder="\u7C98\u8D34 EVO2- \u5F00\u5934\u7684\u540C\u6B65\u53E3\u4EE4\u2026"></textarea>
          <div style="margin-top:8px">
            <button id="btnApplySync">\u4ECE\u53E3\u4EE4\u6062\u590D\u8FDB\u5EA6</button>
          </div>
        `}
      </div>
    `, overlay.classList.remove("hidden"), document.getElementById("btnCloseAccount").onclick = () => overlay.classList.add("hidden"), document.getElementById("btnAccOpenShare").onclick = () => {
        sfx.click(), openShareModal();
      }, document.getElementById("btnLogoutAcc").onclick = () => {
        engine.save(), accountMgr.logout(), toast("\u5DF2\u5207\u56DE\u6E38\u5BA2\u5B58\u6863\uFF08\u4F60\u7684\u8D26\u53F7\u8FDB\u5EA6\u5DF2\u5B89\u5168\u4FDD\u7559\uFF09", ""), reloadEngineForCurrentAccount(), overlay.classList.add("hidden");
      };
      let btnPush = document.getElementById("btnCloudPushNow");
      btnPush && (btnPush.onclick = async () => {
        btnPush.disabled = !0, btnPush.textContent = locText("\u6B63\u5728\u4E0A\u4F20\u2026");
        try {
          engine.save();
          let r = await maybeCloudSave(!0, { immediate: !0, overwrite: !0 });
          r?.ok ? toast("\u2601\uFE0F \u5DF2\u6210\u529F\u4E0A\u4F20\u6700\u65B0\u8FDB\u5EA6\u81F3\u4E91\u7AEF\uFF01", "good") : !r?.conflict && !r?.expired && toast("\u4E0A\u4F20\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5", "warn"), openAccountModal();
        } finally {
          btnPush.isConnected && (btnPush.disabled = !1, btnPush.textContent = locText("\u2601\uFE0F \u7ACB\u5373\u4E0A\u4F20\u4E91\u7AEF"));
        }
      });
      let btnPull = document.getElementById("btnCloudPullNow");
      btnPull && (btnPull.onclick = async () => {
        btnPull.disabled = !0, btnPull.textContent = locText("\u6B63\u5728\u62C9\u53D6\u2026");
        try {
          let r = await accountMgr.pullSaveFromCloud();
          r?.ok && r.cloudSave?.save ? (engine.importSave(JSON.stringify(r.cloudSave.save)), ui.lastCloudSaveSig = getCloudSaveSig(engine.state), ui.lastCloudPullMs = Date.now(), buildResBar(), renderCurrentTab(), updateLiveMetrics({ full: !0 }), toast("\u2601\uFE0F \u5DF2\u62C9\u53D6\u5E76\u52A0\u8F7D\u6700\u65B0\u4E91\u7AEF\u5B58\u6863\uFF01", "good"), openAccountModal()) : r?.ok && !r.cloudSave ? toast("\u4E91\u7AEF\u6682\u65E0\u5B58\u6863\uFF0C\u53EF\u5148\u70B9\u51FB\u300C\u7ACB\u5373\u4E0A\u4F20\u4E91\u7AEF\u300D", "") : r?.expired ? syncAccountButton() : toast("\u62C9\u53D6\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5", "warn");
        } finally {
          btnPull.isConnected && (btnPull.disabled = !1, btnPull.textContent = locText("\u2B07\uFE0F \u62C9\u53D6\u4E91\u7AEF\u5B58\u6863"));
        }
      }), box.querySelectorAll("[data-pick-av]").forEach((b) => {
        b.onclick = async () => {
          try {
            await accountMgr.updateProfile({ avatar: b.dataset.pickAv }), syncAccountButton(), openAccountModal();
          } catch (err) {
            toast(err.message, "warn");
          }
        };
      }), document.getElementById("btnSaveProfile").onclick = async () => {
        let btn = document.getElementById("btnSaveProfile");
        btn.disabled = !0;
        try {
          let updated = await accountMgr.updateProfile({ nickname: document.getElementById("editNick").value });
          syncNickname(updated.nickname || updated.username).catch(() => {
          }), toast("\u6635\u79F0\u5DF2\u66F4\u65B0", "good"), syncAccountButton(), openAccountModal();
        } catch (err) {
          toast(err.message, "warn");
        } finally {
          btn.isConnected && (btn.disabled = !1);
        }
      }, document.getElementById("btnCopySync").onclick = async () => {
        try {
          await navigator.clipboard.writeText(syncCode), toast("\u540C\u6B65\u53E3\u4EE4\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F", "good");
        } catch {
          document.getElementById("syncExportBox").select(), toast("\u8BF7\u6309 Ctrl+C \u590D\u5236\u9009\u4E2D\u53E3\u4EE4", "");
        }
      };
      let btnApplySync = document.getElementById("btnApplySync");
      btnApplySync && (btnApplySync.onclick = async () => {
        let code = document.getElementById("syncImportBox").value;
        try {
          let res = accountMgr.importSyncPassport(code);
          engine.importSave(JSON.stringify(res.save)), reloadEngineForCurrentAccount(), accountMgr.isCloudLoggedIn() && await maybeCloudSave(!0, { immediate: !0, overwrite: !0 }), toast("\u540C\u6B65\u53E3\u4EE4\u5BFC\u5165\u6210\u529F\uFF0C\u5DF2\u6062\u590D\u8FDB\u5EA6\uFF01", "good"), overlay.classList.add("hidden");
        } catch (err) {
          toast(err.message, "warn");
        }
      });
      return;
    }
    let allowOfflineSync = !hasAccountCloud();
    !allowOfflineSync && ui.accountMode === "sync" && (ui.accountMode = "login"), box.innerHTML = `
    ${headerHtml}
    <div class="nav-tabs" style="margin-bottom:14px">
      <button class="nav-tab ${ui.accountMode === "login" ? "active" : ""}" data-acc-mode="login">\u767B\u5F55\u8D26\u53F7</button>
      <button class="nav-tab ${ui.accountMode === "register" ? "active" : ""}" data-acc-mode="register">\u6CE8\u518C\u65B0\u8D26\u53F7</button>
      ${allowOfflineSync ? `<button class="nav-tab ${ui.accountMode === "sync" ? "active" : ""}" data-acc-mode="sync">\u53E3\u4EE4\u6062\u590D</button>` : ""}
    </div>
    ${ui.accountMode === "login" ? `
      <form id="accLoginForm">
        <div class="form-field"><label for="loginUser">\u7528\u6237\u540D</label><input class="form-input" id="loginUser" autocomplete="username" placeholder="\u8F93\u5165\u6CE8\u518C\u7528\u6237\u540D" required></div>
        <div class="form-field"><label for="loginPass">\u5BC6\u7801</label><input class="form-input" id="loginPass" type="password" autocomplete="current-password" placeholder="\u8F93\u5165\u5BC6\u7801" required></div>
        <button class="primary" type="submit" style="width:100%">\u767B\u5F55\u5E76\u52A0\u8F7D\u8BE5\u8D26\u53F7\u5B58\u6863</button>
      </form>
      ${accounts.length ? `
        <div style="margin-top:14px">
          <div class="muted" style="font-size:12px;margin-bottom:6px">\u672C\u673A\u5DF2\u6CE8\u518C\u8D26\u53F7\uFF08\u70B9\u9009\u586B\u5165\u7528\u6237\u540D\uFF09\uFF1A</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            ${accounts.map((a) => `<button class="pill" data-fill-user="${escapeHtml(a.username)}">${a.avatar} ${escapeHtml(a.nickname)}</button>`).join("")}
          </div>
        </div>
      ` : ""}
    ` : ui.accountMode === "register" ? `
      <form id="accRegForm">
        <div class="form-field"><label for="regUser">\u7528\u6237\u540D\uFF083\u201316 \u4F4D\u5B57\u6BCD/\u6570\u5B57/\u4E0B\u5212\u7EBF/\u4E2D\u6587\uFF09</label><input class="form-input" id="regUser" autocomplete="username" placeholder="\u4F8B\u5982 evo_player" required></div>
        <div class="form-field"><label for="regNick">\u663E\u793A\u6635\u79F0\uFF08\u9009\u586B\uFF09</label><input class="form-input" id="regNick" autocomplete="nickname" placeholder="\u9ED8\u8BA4\u4E0E\u7528\u6237\u540D\u4E00\u81F4"></div>
        <div class="form-field"><label for="regPass">${syncMode.mode === "cloud" ? "\u5BC6\u7801\uFF08\u81F3\u5C11 6 \u4F4D\uFF0C\u4E91\u7AEF\u52A0\u76D0\u54C8\u5E0C\u5B58\u50A8\uFF09" : "\u5BC6\u7801\uFF08\u81F3\u5C11 6 \u4F4D\uFF0C\u672C\u5730\u52A0\u76D0 SHA-256 \u54C8\u5E0C\u5B58\u50A8\uFF09"}</label><input class="form-input" id="regPass" type="password" autocomplete="new-password" placeholder="\u8BBE\u7F6E\u767B\u5F55\u5BC6\u7801" minlength="6" required></div>
        <div class="form-field">
          <label>\u9009\u62E9\u5934\u50CF</label>
          <div class="avatar-grid">
            ${AVATAR_CHOICES.map((av) => `<button type="button" class="avatar-btn ${ui.selectedAvatar === av ? "active" : ""}" data-reg-av="${av}">${av}</button>`).join("")}
          </div>
        </div>
        <label style="display:flex;align-items:center;gap:8px;font-size:12px;margin-bottom:14px;cursor:pointer">
          <input type="checkbox" id="regBindGuest" checked>
          <span>\u540C\u65F6\u7EE7\u627F\u5F53\u524D\u6E38\u5BA2\u6A21\u5F0F\u4E0B\u7684\u5361\u724C\u548C\u8D44\u6E90\u8FDB\u5EA6</span>
        </label>
        <button class="good" type="submit" style="width:100%">\u521B\u5EFA\u8D26\u53F7\u5E76\u767B\u5F55</button>
      </form>
    ` : `
      <div class="muted" style="font-size:12px;margin-bottom:8px">\u7C98\u8D34\u4ECE\u5176\u4ED6\u8BBE\u5907\u5BFC\u51FA\u7684 <span class="mono">EVO2-</span> \u540C\u6B65\u53E3\u4EE4\uFF0C\u53EF\u76F4\u63A5\u6062\u590D\u5230\u5F53\u524D\u6E38\u5BA2\u5B58\u6863\uFF1A</div>
      <textarea class="sync-code-box" id="guestSyncBox" placeholder="\u7C98\u8D34 EVO2- \u5F00\u5934\u7684\u540C\u6B65\u53E3\u4EE4\u2026"></textarea>
      <button class="primary" id="btnGuestSyncImport" style="width:100%;margin-top:10px">\u5BFC\u5165\u5230\u5F53\u524D\u5B58\u6863</button>
    `}
  `, overlay.classList.remove("hidden"), document.getElementById("btnCloseAccount").onclick = () => overlay.classList.add("hidden"), document.getElementById("btnAccOpenShare").onclick = () => {
      sfx.click(), openShareModal();
    }, box.querySelectorAll("[data-acc-mode]").forEach((btn) => {
      btn.onclick = () => openAccountModal(btn.dataset.accMode);
    }), box.querySelectorAll("[data-fill-user]").forEach((btn) => {
      btn.onclick = () => {
        let inp = document.getElementById("loginUser");
        inp && (inp.value = btn.dataset.fillUser);
      };
    }), box.querySelectorAll("[data-reg-av]").forEach((btn) => {
      btn.onclick = () => {
        ui.selectedAvatar = btn.dataset.regAv, box.querySelectorAll("[data-reg-av]").forEach((b) => b.classList.toggle("active", b === btn));
      };
    });
    let loginForm = document.getElementById("accLoginForm");
    loginForm && (loginForm.onsubmit = async (e) => {
      e.preventDefault();
      let submitBtn = loginForm.querySelector('button[type="submit"]');
      if (submitBtn?.disabled) return;
      let origText = submitBtn ? submitBtn.textContent : "";
      submitBtn && (submitBtn.disabled = !0, submitBtn.textContent = locText("\u6B63\u5728\u767B\u5F55\u2026"));
      try {
        engine.save();
        let res = await accountMgr.login({
          username: document.getElementById("loginUser").value,
          password: document.getElementById("loginPass").value
        }), u = res?.user || res, cloudSave2 = res?.cloudSave || null;
        if (cloudSave2?.save)
          try {
            localStorage.setItem(accountMgr.getSaveKeyForUser(u), JSON.stringify(cloudSave2.save));
          } catch {
          }
        reloadEngineForCurrentAccount(), cloudSave2?.save ? (ui.lastCloudSaveSig = getCloudSaveSig(engine.state), ui.lastCloudPullMs = Date.now()) : accountMgr.isCloudLoggedIn() && maybeCloudSave(!0, { immediate: !0, overwrite: !0 }).catch(() => {
        }), syncNickname(u.nickname || u.username).catch(() => {
        }), toast(`\u6B22\u8FCE\u56DE\u6765\uFF0C${u.nickname}\uFF01${cloudSave2?.save ? "\uFF08\u5DF2\u540C\u6B65\u4E91\u7AEF\u5B58\u6863\uFF09" : ""}`, "good"), overlay.classList.add("hidden");
      } catch (err) {
        toast(err.message, "warn");
      } finally {
        submitBtn && submitBtn.isConnected && (submitBtn.disabled = !1, submitBtn.textContent = origText);
      }
    });
    let regForm = document.getElementById("accRegForm");
    regForm && (regForm.onsubmit = async (e) => {
      e.preventDefault();
      let submitBtn = regForm.querySelector('button[type="submit"]');
      if (submitBtn?.disabled) return;
      let origText = submitBtn ? submitBtn.textContent : "";
      submitBtn && (submitBtn.disabled = !0, submitBtn.textContent = locText("\u6B63\u5728\u6CE8\u518C\u2026"));
      try {
        engine.save();
        let bindGuest = document.getElementById("regBindGuest").checked, u = await accountMgr.register({
          username: document.getElementById("regUser").value,
          nickname: document.getElementById("regNick").value,
          password: document.getElementById("regPass").value,
          avatar: ui.selectedAvatar,
          bindGuestSave: bindGuest,
          initialSave: bindGuest ? engine.state : null,
          progressScore: bindGuest ? saveProgressScore(engine.state) : 0
        });
        syncNickname(u.nickname || u.username).catch(() => {
        }), reloadEngineForCurrentAccount(), ui.lastCloudSaveSig = getCloudSaveSig(engine.state), ui.lastCloudSaveMs = Date.now(), toast(`\u6CE8\u518C\u6210\u529F\uFF0C\u5DF2\u767B\u5F55\u4E3A ${u.nickname}\uFF01`, "good"), overlay.classList.add("hidden");
      } catch (err) {
        toast(err.message, "warn");
      } finally {
        submitBtn && submitBtn.isConnected && (submitBtn.disabled = !1, submitBtn.textContent = origText);
      }
    });
    let btnGuestSync = document.getElementById("btnGuestSyncImport");
    btnGuestSync && (btnGuestSync.onclick = () => {
      try {
        let res = accountMgr.importSyncPassport(document.getElementById("guestSyncBox").value);
        engine.importSave(JSON.stringify(res.save)), toast("\u540C\u6B65\u53E3\u4EE4\u5DF2\u6210\u529F\u5BFC\u5165\u5230\u5F53\u524D\u6E38\u5BA2\u5B58\u6863\uFF01", "good"), reloadEngineForCurrentAccount(), overlay.classList.add("hidden");
      } catch (err) {
        toast(err.message, "warn");
      }
    });
  }
  function renderStatsView() {
    if (!engine) return;
    let main = document.getElementById("mainView"), affCounts = engine.getAffinityCounts(), affTotals = Object.fromEntries(engine.data.affinities.map((a) => [a.id, 0]));
    for (let c of engine.data.cards)
      for (let a of c.aff) affTotals[a]++;
    let milestones = engine.getMilestonesStatus(), claimedCount = milestones.filter((m) => m.claimed).length, user = accountMgr.getCurrentUser(), rankProf = engine.getGlobalRankProfile(), researchB = engine.getResearchBonuses(), prestigePreview = engine.getPrestigePreview(), permCodex = engine.getPermanentCodexSummary(), starB = engine.getStarGlobalBonuses(), subTabsHtml = `
    <div class="pill-group" style="margin-bottom:14px">
      <button class="pill ${ui.statsSub === "overview" ? "active" : ""}" data-stats-sub="overview">\u{1F4CA} \u603B\u89C8\u4E0E\u91CC\u7A0B\u7891 (${claimedCount}/${milestones.length})</button>
      <button class="pill ${ui.statsSub === "research" ? "active" : ""}" data-stats-sub="research">\u{1F52C} \u57FA\u56E0\u79D1\u6280\u7814\u7A76\u9662 (Lv.${researchB.totalLevel})</button>
      <button class="pill ${ui.statsSub === "prestige" ? "active" : ""}" data-stats-sub="prestige">\u{1F30C} \u5B87\u5B99\u5927\u574D\u7F29\u8F6E\u56DE${prestigePreview.count > 0 ? ` (\u03A9${prestigePreview.count})` : ""}</button>
    </div>
  `, bodyHtml = "";
    if (ui.statsSub === "research") {
      let cap = engine.getResearchSlotCapacity(), activeJobs = engine.state.research?.active || [], list = engine.getResearchList(), filtered = ui.researchBranch === "all" ? list : list.filter((x) => x.branch === ui.researchBranch);
      bodyHtml = `
      <div class="research-active-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px">
          <b>\u{1F52C} \u5E76\u884C\u7814\u7A76\u69FD\uFF08${activeJobs.length} / ${cap}\uFF09</b>
          <span class="muted" style="font-size:12px">\u603B\u79D1\u6280\u7B49\u7EA7 <b>Lv.${researchB.totalLevel}</b> \xB7 \u79BB\u7EBF\u81EA\u52A8\u5B8C\u6210\u5E76\u8DE8\u8F6E\u56DE\u6C38\u4E45\u4FDD\u7559\uFF01</span>
        </div>
        ${activeJobs.length ? `
          <div class="inc-grid">
            ${activeJobs.map((j) => {
        let def = list.find((x) => x.id === j.id), remSec = Math.max(0, j.durationSec - j.elapsedSec), pct = Math.min(100, j.elapsedSec / j.durationSec * 100);
        return `
                <div class="research-active-card" data-res-id="${j.id}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                    <span><b>${def?.icon || "\u{1F52C}"} ${escapeHtml(def?.name || j.id)}</b> \u2192 Lv.${(def?.level || 0) + 1}</span>
                    <span class="mono muted" data-res-timer style="font-size:12px">\u5269\u4F59 ${fmtDuration(remSec * 1e3)}</span>
                  </div>
                  <div class="evo-progress" style="margin-top:6px"><i data-res-bar style="width:${pct.toFixed(1)}%"></i></div>
                </div>
              `;
      }).join("")}
          </div>
        ` : '<div class="muted" style="font-size:12px">\u5F53\u524D\u7814\u7A76\u69FD\u7A7A\u95F2\uFF0C\u9009\u62E9\u4E0B\u65B9\u4EFB\u610F\u79D1\u6280\u5F00\u59CB\u7814\u53D1\uFF08\u6D88\u8017 S1\u2013S9 \u591A\u9636\u8D44\u6E90\uFF09\u3002</div>'}
      </div>

      <div class="filters">
        <div class="pill-group">
          <button class="pill ${ui.researchBranch === "all" ? "active" : ""}" data-res-branch="all">\u5168\u90E8\u5206\u652F (16)</button>
          ${RESEARCH_BRANCHES.map((b) => `<button class="pill ${ui.researchBranch === b.id ? "active" : ""}" data-res-branch="${b.id}">${b.icon} ${b.name}</button>`).join("")}
        </div>
      </div>

      <div class="research-grid">
        ${filtered.map((item) => {
        let br = RESEARCH_BRANCHES.find((x) => x.id === item.branch), costHtml = Object.entries(item.costs || {}).map(([rk, amt]) => `<span class="mono" style="color:${(engine.state.res[rk] || 0) >= amt ? "var(--good)" : "var(--danger)"}">${fmtNum(amt)} ${engine.resById[rk]?.zh || rk}</span>`).join(" + ");
        return `
            <div class="research-card ${item.maxed ? "maxed" : item.activeJob ? "running" : ""}" style="--rc:${br?.color || "#38bdf8"}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <div style="font-weight:800;font-size:14px">${item.icon} ${escapeHtml(item.name)}</div>
                <span class="badge">Lv.${item.level} / ${item.maxLevel}</span>
              </div>
              <div class="muted" style="font-size:12px;line-height:1.45">${escapeHtml(item.desc)}</div>
              ${item.maxed ? '<div style="margin-top:auto;color:var(--good);font-weight:700;font-size:12px">\u2713 \u5DF2\u8FBE\u6EE1\u7EA7</div>' : item.activeJob ? '<div style="margin-top:auto;color:var(--gold);font-weight:700;font-size:12px">\u23F3 \u7814\u53D1\u4E2D\u2026</div>' : `
                    <div class="muted" style="font-size:11.5px;margin-top:auto">\u8017\u65F6 ${fmtDuration(item.durationSec * 1e3)} \xB7 ${costHtml}</div>
                    <button class="${item.canAfford && activeJobs.length < cap ? "primary" : ""}" data-start-research="${item.id}" ${item.canAfford && activeJobs.length < cap ? "" : "disabled"}>\u5F00\u59CB\u7814\u7A76 (\u2192 Lv.${item.nextLevel})</button>
                  `}
            </div>
          `;
      }).join("")}
      </div>
    `;
    } else if (ui.statsSub === "prestige") {
      let pv = prestigePreview;
      bodyHtml = `
      <div class="prestige-hero">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
          <div>
            <h3 style="margin:0;font-size:18px">\u{1F30C} \u5B87\u5B99\u5927\u574D\u7F29\u8F6E\u56DE\uFF08\u5F53\u524D \u03A9${pv.count} \u7EAA\u5143\uFF09</h3>
            <div class="muted" style="font-size:12.5px;margin-top:4px">
              \u8FBE\u5230\u7B2C ${pv.minStage} \u9636\u300C\u6587\u660E\u300D\u540E\u53EF\u4E3B\u52A8\u574D\u7F29\u5B87\u5B99\u6362\u53D6<b>\u6697\u7269\u8D28\uFF08DM\uFF09</b>\uFF0C\u6BCF\u9897\u672A\u82B1\u8D39\u6697\u7269\u8D28\u4E5F\u63D0\u4F9B\u88AB\u52A8\u4EA7\u51FA\u589E\u76CA\uFF08\u5F53\u524D <b>+${Math.round(pv.unspentDmBonus * 100)}%</b>\uFF09\u3002
            </div>
          </div>
          <div class="daily-score-boxes">
            <div class="daily-score-mini"><span>\u53EF\u7528\u6697\u7269\u8D28</span><b class="mono" style="color:var(--accent-2)">${fmtNum(pv.darkMatter)} DM</b></div>
            <div class="daily-score-mini"><span>\u7D2F\u8BA1\u6697\u7269\u8D28</span><b class="mono">${fmtNum(pv.totalDarkMatter)} DM</b></div>
            <div class="daily-score-mini total"><span>\u672C\u8F6E\u9884\u8BA1\u53EF\u83B7</span><b class="mono" style="color:var(--gold)">+${pv.total} DM</b></div>
          </div>
        </div>

        <div class="prestige-split">
          <div class="prestige-col reset">
            <b>\u267B \u574D\u7F29\u5C06\u91CD\u7F6E\uFF08\u5F53\u8F6E\u8FDB\u5EA6\uFF09</b>
            <ul>
              <li>1\u20139 \u9636\u8D44\u6E90\uFF08\u5F00\u5C40\u4EAB\u300C\u521B\u4E16\u4F59\u706B\u300D\u542F\u52A8\u91D1\uFF09</li>
              <li>\u666E\u901A\u5361\u724C\u6301\u6709\u6570\u91CF\u3001\u751F\u6001\u76D8\u4E0E\u5C0F\u961F\u90E8\u7F72</li>
              <li>\u8FDB\u884C\u4E2D\u7684\u5B75\u5316/\u6D3E\u9063\u3001\u91CC\u7A0B\u7891\u4E0E\u5F53\u65E5\u8D2D\u5305\u6B21\u6570</li>
            </ul>
          </div>
          <div class="prestige-col keep">
            <b>\u{1F48E} \u8DE8\u8F6E\u56DE\u6C38\u4E45\u4FDD\u7559</b>
            <ul>
              <li>\u5168\u90E8 16 \u9879\u57FA\u56E0\u79D1\u6280\u7B49\u7EA7 & 10 \u9879\u6697\u7269\u8D28\u661F\u56FE\u5929\u8D4B</li>
              <li>\u5168\u90E8\u5361\u724C\u89C9\u9192\u661F\u7EA7\uFF081\u2605\u20135\u2605\uFF09\u4E0E 488 \u6C38\u4E45\u53D8\u4F53\u56FE\u9274</li>
              <li>8 \u5927\u706D\u7EDD Boss \u9996\u901A\u9057\u7269\u3001\u6210\u5C31\u5FBD\u7AE0\u3001\u8BF1\u53D8\u5242\u4E0E\u5361\u5305\u5238</li>
            </ul>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <span class="muted" style="font-size:12px">
            ${pv.eligible ? `\u6536\u76CA\u6784\u6210\uFF1A\u9636\u6BB5\u57FA\u7840 ${pv.stageDM} + \u56FE\u9274 ${pv.codexDM} + \u5347\u661F ${pv.starDM} + \u6DF1\u6E0A ${pv.abyssDM}${pv.mult > 1 ? ` \xD7 ${pv.mult.toFixed(2)}` : ""}` : `\u{1F512} \u5F53\u524D\u6700\u9AD8\u7B2C ${pv.highestStage} \u9636\uFF0C\u9700\u8FBE\u5230\u7B2C ${pv.minStage} \u9636\u300C\u6587\u660E\u300D\u624D\u53EF\u89E6\u53D1\u8F6E\u56DE\u3002`}
          </span>
          <button class="${pv.eligible ? "gold" : ""}" id="btnTriggerPrestige" ${pv.eligible ? "" : "disabled"}>
            ${pv.eligible ? `\u{1F30C} \u89E6\u53D1\u5927\u574D\u7F29 (+${pv.total} DM)` : `\u9700\u8FBE\u7B2C ${pv.minStage} \u9636\u89E3\u9501`}
          </button>
        </div>
      </div>

      <h3 style="margin:16px 0 10px;font-size:15px">\u2726 \u6697\u7269\u8D28\u661F\u56FE\u5929\u8D4B\uFF0810 \u9879\u6C38\u4E45\u5F3A\u5316\uFF09</h3>
      <div class="research-grid">
        ${pv.talents.map((t) => `
          <div class="research-card ${t.maxed ? "maxed" : ""}" style="--rc:#a78bfa">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <div style="font-weight:800;font-size:14px">${t.icon} ${escapeHtml(t.name)}</div>
              <span class="badge">Lv.${t.level} / ${t.maxLevel}</span>
            </div>
            <div class="muted" style="font-size:12px;line-height:1.45">${escapeHtml(t.desc)}</div>
            ${t.maxed ? '<div style="margin-top:auto;color:var(--good);font-weight:700;font-size:12px">\u2713 \u5DF2\u6EE1\u7EA7</div>' : `<button class="${t.canBuy ? "gold" : ""}" data-buy-talent="${t.id}" ${t.canBuy ? "" : "disabled"} style="margin-top:auto">\u5347\u7EA7 (${t.cost} DM)</button>`}
          </div>
        `).join("")}
      </div>
    `;
    } else {
      let topCards = engine.data.cards.map((c) => ({ card: c, rate: engine.getCardRate(c.id, affCounts) })).filter((x) => x.rate > 0).sort((a, b) => b.rate - a.rate).slice(0, 8);
      bodyHtml = `
      <div class="stats-grid">
        <div class="box" style="grid-column: 1 / -1">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:10px;flex-wrap:wrap">
            <h3 style="margin:0;font-size:15px">\u{1F3AF} \u6F14\u5316\u91CC\u7A0B\u7891\uFF08\u5DF2\u9886\u53D6 ${claimedCount} / ${milestones.length}\uFF09</h3>
          </div>
          <div>
            ${milestones.map((m) => `
              <div class="mile-row ${m.claimed ? "claimed" : ""}">
                <div style="min-width:0">
                  <div><b>${escapeHtml(m.title)}</b> <span class="muted" style="font-size:12px">${escapeHtml(m.desc)}</span></div>
                  <div class="muted" style="font-size:12px">\u8FDB\u5EA6\uFF1A<span class="mono">${m.progressText}</span> \xB7 \u5956\u52B1\uFF1A<span class="mono" style="color:var(--gold)">${formatRewardText(m.reward)}</span></div>
                </div>
                <div style="flex-shrink:0">
                  ${m.claimable ? `<button class="gold" data-claim-mile="${m.id}">\u9886\u53D6\u5956\u52B1</button>` : m.claimed ? '<span class="badge" style="background:var(--good);color:#0b0e14">\u5DF2\u9886\u53D6</span>' : '<span class="badge">\u8FDB\u884C\u4E2D</span>'}
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="box">
          <h3 style="margin:0 0 10px;font-size:15px">6 \u5927\u8C31\u7CFB\u6536\u96C6\u52A0\u6210\uFF08\u6BCF\u7269\u79CD +${((engine.data.rules.affinity_bonus_per_species + researchB.codexSpeciesBonus) * 100).toFixed(1)}%\uFF09</h3>
          ${engine.data.affinities.map((a) => `
            <div class="aff-row">
              <span><b style="color:${AFF_COLORS[a.id]}">\u25CF ${a.zh}</b> <span class="muted">(${affCounts[a.id]} / ${affTotals[a.id]} \u7269\u79CD)</span></span>
              <span class="mono" style="color:var(--good);font-weight:700">+${(affCounts[a.id] * (engine.data.rules.affinity_bonus_per_species + researchB.codexSpeciesBonus) * 100).toFixed(1)}%</span>
            </div>
          `).join("")}
        </div>

        <div class="box">
          <h3 style="margin:0 0 10px;font-size:15px">\u5F53\u524D\u4E3B\u529B\u4EA7\u51FA\u5361\u724C\uFF08Top 8\uFF09</h3>
          ${topCards.length ? topCards.map((x) => `
            <div class="aff-row" style="cursor:pointer" data-inspect="${x.card.id}">
              <span><span class="badge rarity" style="--rc:${x.card.color}">${x.card.rarity}</span> ${x.card.zh}</span>
              <span class="mono" style="color:var(--good)">+${fmtNum(x.rate)} ${x.card.resZh}/s</span>
            </div>
          `).join("") : '<div class="muted">\u6682\u65E0\u4EA7\u51FA\u5361\u724C\uFF0C\u5148\u53BB\u5F00\u4E00\u5305\u5427\uFF01</div>'}
        </div>

        <div class="box" style="grid-column: 1 / -1">
          <h3 style="margin:0 0 10px;font-size:15px">${hasAccountCloud() ? "\u6218\u6597\u504F\u597D\u4E0E\u5B9E\u65F6\u4E91\u7AEF\u72B6\u6001" : `\u5B58\u6863\u4E0E\u504F\u597D\u8BBE\u7F6E\uFF08\u5F53\u524D\uFF1A${user ? escapeHtml(user.nickname) : "\u6E38\u5BA2"} \xB7 \u6BCF 8 \u79D2\u81EA\u52A8\u4FDD\u5B58\uFF09`}</h3>
          <div class="muted" style="font-size:12px;margin-bottom:10px">
            ${hasAccountCloud() ? "\u8FDB\u5EA6\u7531\u670D\u52A1\u7AEF\u5B9E\u65F6\u9759\u9ED8\u6258\u7BA1\uFF0C\u5DF2\u5168\u9762\u79FB\u9664\u672C\u5730\u5B58\u6863\u4E0E\u624B\u52A8\u5BFC\u5165\u5BFC\u51FA\uFF08\u5355\u8D26\u53F7\u540C\u65F6\u4EC5\u9650 1 \u53F0\u8BBE\u5907\u5728\u7EBF\uFF09\u3002<br>" : ""}
            \u5DF2\u5F00\u5305 ${engine.state.stats.packsOpened} \u6B21 \xB7 \u7D2F\u8BA1\u62BD\u5361 ${engine.state.stats.cardsPulled} \u5F20 \xB7 \u8FDB\u5316 ${engine.state.stats.evolutions} \u6B21 \xB7 \u63D0\u7EAF ${engine.state.stats.recycled || 0} \u5F20 \xB7 \u79BB\u7EBF\u4E0A\u9650 ${12 + (engine.getBoardEvaluation().offlineExtraHours || 0) + (engine.getPrestigeBonuses().offlineExtraHours || 0)} \u5C0F\u65F6
          </div>
          <div class="muted" style="font-size:12px;margin-bottom:10px">
            \u{1F3C6} \u7EFC\u5408\u6F14\u5316\u79EF\u5206 <b style="color:var(--gold)">${fmtNum(rankProf.evoScore)}</b> \xB7 \u{1F30C} \u8F6E\u56DE <b>\u03A9${prestigePreview.count}</b> \xB7 \u{1F52C} \u79D1\u6280 <b>Lv.${researchB.totalLevel}</b> \xB7 \u2B50 \u5347\u661F <b>+${starB.totalStarsAdded}\u2605</b> \xB7 \u{1F4DA} \u6C38\u4E45\u56FE\u9274 <b>${permCodex.total}/${CODEX_MASTERY_TOTAL}</b> \xB7 \u2694\uFE0F \u6700\u5F3A\u6218\u529B <b style="color:var(--accent)">${fmtNum(rankProf.power)}</b> \xB7 \u{1F5FC} \u6700\u9AD8\u5C42 <b>F${rankProf.towerFloor}</b>
          </div>
          <div style="margin-bottom:12px">${renderBattleSpeedBarHtml()}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px">
            ${hasAccountCloud() ? '<button class="primary" id="btnStatsManageAcc">\u7BA1\u7406\u8D26\u53F7</button>' : `
              <button id="btnExport">\u590D\u5236\u5B58\u6863 JSON</button>
              <button id="btnImport">\u5BFC\u5165\u5B58\u6863</button>
              <button class="danger" id="btnResetSave">\u6E05\u7A7A\u5F53\u524D\u5B58\u6863</button>
            `}
          </div>
        </div>
      </div>
    `;
    }
    main.innerHTML = `
    <div class="panel-header">
      <div>
        <h2>\u6F14\u5316\u6210\u957F\u4E2D\u67A2</h2>
        <div class="panel-sub">\u91CC\u7A0B\u7891\u5956\u52B1\u300116 \u9879\u591A\u9636\u57FA\u56E0\u79D1\u6280\u7814\u7A76\u9662\u4E0E\u5B87\u5B99\u5927\u574D\u7F29 \u03A9 \u8F6E\u56DE\u661F\u56FE\u5929\u8D4B</div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="gold" id="btnOpenGlobalRanks">\u{1F3C5} \u67E5\u770B\u5168\u670D\u603B\u699C</button>
        <button class="primary" id="btnOpenAccountPanel">${user ? `${user.avatar} \u7BA1\u7406\u8D26\u53F7 (${escapeHtml(user.nickname)})` : "\u{1F464} \u6CE8\u518C/\u767B\u5F55\u8D26\u53F7"}</button>
      </div>
    </div>
    ${subTabsHtml}
    ${bodyHtml}
  `, main.querySelectorAll("[data-stats-sub]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), ui.statsSub = btn.dataset.statsSub, renderStatsView();
      };
    }), main.querySelectorAll("[data-res-branch]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), ui.researchBranch = btn.dataset.resBranch, renderStatsView();
      };
    }), main.querySelectorAll("[data-start-research]").forEach((btn) => {
      btn.onclick = () => withBusyButton(btn, async () => {
        try {
          let techId = btn.dataset.startResearch, job = isServerAuthMode() ? (await sendMetaOp({ op: "start_research", techId }))?.job : engine.startResearch(techId);
          trackGameEvent("research_started", { tech: techId, level: (engine.state.research?.levels?.[techId] || 0) + 1 }), sfx.click(), toast(`\u{1F52C} \u5DF2\u542F\u52A8\u7814\u7A76\uFF0C\u9884\u8BA1 ${fmtDuration((job?.durationSec || 60) * 1e3)} \u540E\u81EA\u52A8\u5347\u7EA7\uFF01`, "good"), updateLiveMetrics(), renderStatsView();
        } catch (err) {
          toast(err.message, "warn");
        }
      });
    });
    let btnTrigPrestige = document.getElementById("btnTriggerPrestige");
    btnTrigPrestige && (btnTrigPrestige.onclick = async () => {
      await openConfirmModal({
        title: "\u{1F30C} \u786E\u8BA4\u89E6\u53D1\u300C\u5B87\u5B99\u5927\u574D\u7F29\u300D\uFF1F",
        message: `\u5C06\u83B7\u5F97 +${prestigePreview.total} \u6697\u7269\u8D28 (DM)`,
        details: [
          "\u6C38\u4E45\u4FDD\u7559\u5168\u90E8\u79D1\u6280\u3001\u661F\u7EA7\u3001488 \u6C38\u4E45\u56FE\u9274\u3001\u9057\u7269\u3001\u5FBD\u7AE0\u3001\u8BF1\u53D8\u5242\u4E0E\u5361\u5305\u5238",
          "\u91CD\u7F6E\u5F53\u524D\u8F6E\u6B21\u8D44\u6E90\u3001\u666E\u901A\u5361\u5E93\u5B58\u3001\u751F\u6001\u76D8\u4E0E\u5E38\u89C4\u91CC\u7A0B\u7891"
        ],
        confirmText: "\u786E\u8BA4\u8F6E\u56DE",
        cancelText: "\u53D6\u6D88",
        danger: !0
      }) && await withBusyButton(btnTrigPrestige, async () => {
        try {
          let res = isServerAuthMode() ? await sendMetaOp({ op: "trigger_prestige" }) : engine.triggerPrestige();
          trackGameEvent("cosmic_rebirth", { count: res.count, dm: res.gainedDM }), sfx.evolve(10), toast(`\u{1F30C} \u8FDB\u5165 \u03A9${res.count} \u7EAA\u5143\uFF01\u83B7\u5F97 +${res.gainedDM} \u6697\u7269\u8D28`, "gold"), buildResBar(), updateLiveMetrics(), renderStatsView();
        } catch (err) {
          toast(err.message, "warn");
        }
      });
    }), main.querySelectorAll("[data-buy-talent]").forEach((btn) => {
      btn.onclick = () => {
        let talentId = btn.dataset.buyTalent;
        if (isServerAuthMode()) {
          try {
            let res = engine.buyPrestigeTalent(talentId);
            sfx.milestone?.(), toast(`\u2726\u300C${res.talent.name}\u300D\u5DF2\u5347\u81F3 Lv.${res.level}\uFF01`, "good"), updateLiveMetrics({ full: !0 }), renderStatsView(), sendMetaOp({ op: "buy_talent", talentId }).then(() => {
              engine && updateLiveMetrics({ full: !1 });
            }).catch((err) => toast(err.message, "warn"));
          } catch (err) {
            toast(err.message, "warn");
          }
          return;
        }
        withBusyButton(btn, async () => {
          try {
            let res = engine.buyPrestigeTalent(talentId);
            sfx.milestone?.(), toast(`\u2726\u300C${res.talent.name}\u300D\u5DF2\u5347\u81F3 Lv.${res.level}\uFF01`, "good"), updateLiveMetrics(), renderStatsView();
          } catch (err) {
            toast(err.message, "warn");
          }
        });
      };
    }), bindBattleSpeedControls(main);
    let btnOpenRanks = document.getElementById("btnOpenGlobalRanks");
    btnOpenRanks && (btnOpenRanks.onclick = () => {
      sfx.click(), ui.trialsSub = "ranks", switchTab("trials");
    }), document.getElementById("btnOpenAccountPanel").onclick = () => openAccountModal(), main.querySelectorAll("[data-claim-mile]").forEach((btn) => {
      btn.onclick = () => handleClaimMilestone(btn.dataset.claimMile, btn);
    }), main.querySelectorAll("[data-inspect]").forEach((el) => {
      el.onclick = () => openCardDetail(el.dataset.inspect);
    });
    let btnStatsManageAcc = document.getElementById("btnStatsManageAcc");
    btnStatsManageAcc && (btnStatsManageAcc.onclick = () => openAccountModal());
    let btnExp = document.getElementById("btnExport");
    btnExp && (btnExp.onclick = async () => {
      try {
        await navigator.clipboard.writeText(engine.exportSave()), toast("\u5B58\u6863 JSON \u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F", "good");
      } catch {
        prompt("\u590D\u5236\u4EE5\u4E0B\u5B58\u6863 JSON\uFF1A", engine.exportSave());
      }
    });
    let btnImp = document.getElementById("btnImport");
    btnImp && (btnImp.onclick = () => {
      let raw = prompt("\u7C98\u8D34\u4E4B\u524D\u5BFC\u51FA\u7684\u5B58\u6863 JSON\uFF1A");
      if (raw)
        try {
          engine.importSave(raw), toast("\u5B58\u6863\u5BFC\u5165\u6210\u529F\uFF01", "good"), buildResBar(), renderStatsView(), updateLiveMetrics();
        } catch (err) {
          toast("\u5BFC\u5165\u5931\u8D25\uFF1A" + err.message, "warn");
        }
    });
    let btnRst = document.getElementById("btnResetSave");
    btnRst && (btnRst.onclick = async () => {
      await openConfirmModal({
        title: "\u26A0\uFE0F \u786E\u5B9A\u91CD\u7F6E\u5F53\u524D\u5B58\u6863\uFF1F",
        message: "\u5C06\u6E05\u7A7A\u5F53\u524D\u8D26\u53F7/\u6E38\u5BA2\u7684\u5168\u90E8\u5361\u724C\u3001\u8D44\u6E90\u548C\u7EDF\u8BA1\u8FDB\u5EA6\u91CD\u65B0\u5F00\u59CB\uFF0C\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\uFF01",
        confirmText: "\u786E\u8BA4\u6E05\u7A7A\u91CD\u7F6E",
        cancelText: "\u53D6\u6D88",
        danger: !0
      }) && (engine.reset(), ui.saveTampered = !1, toast("\u5DF2\u91CD\u7F6E\u5B58\u6863", "warn"), accountMgr?.isCloudLoggedIn() && maybeCloudSave(!0, { immediate: !0, overwrite: !0 }).catch(() => {
      }), buildResBar(), renderStatsView(), updateLiveMetrics());
    });
  }
  function showOfflineModal(rep) {
    if (!rep) return;
    let overlay = document.getElementById("detailOverlay"), box = document.getElementById("detailModal");
    box.className = "box", box.style.maxWidth = "460px", box.style.width = "100%";
    let items = Object.entries(rep.gained).map(([k, v]) => `
    <div class="aff-row">
      <span>${engine.resById[k].zh}</span>
      <span class="mono" style="color:var(--good);font-weight:700">+${fmtNum(v)}</span>
    </div>
  `).join(""), offExpHtml = rep.completedOffline > 0 ? `<div class="aff-row" style="color:var(--gold);font-weight:700"><span>\u{1F9ED} \u79BB\u7EBF\u5B8C\u6210\u6D3E\u9063</span><span>${rep.completedOffline} \u4E2A\u53EF\u9886</span></div>` : "", offIncHtml = rep.completedIncubations > 0 ? `<div class="aff-row" style="color:var(--gold);font-weight:700"><span>\u{1F95A} \u79BB\u7EBF\u5B8C\u6210\u5B75\u5316</span><span>${rep.completedIncubations} \u4E2A\u53EF\u7834\u58F3</span></div>` : "", offResHtml = rep.completedResearches > 0 ? `<div class="aff-row" style="color:var(--good);font-weight:700"><span>\u{1F52C} \u79BB\u7EBF\u5B8C\u6210\u57FA\u56E0\u79D1\u6280</span><span>${rep.completedResearches} \u9879\u5DF2\u5347\u7EA7</span></div>` : "";
    box.innerHTML = `
    <h3 style="margin:0 0 6px">\u23F3 \u6B22\u8FCE\u56DE\u6765\uFF01\u79BB\u7EBF\u6302\u673A\u6536\u76CA</h3>
    <div class="muted" style="font-size:12px;margin-bottom:12px">
      \u79BB\u7EBF\u7ED3\u7B97\u65F6\u957F\uFF1A${fmtDuration(rep.seconds * 1e3)}${rep.capped ? `\uFF08\u5DF2\u8FBE ${rep.capHours || 12} \u5C0F\u65F6\u4E0A\u9650\uFF09` : ""}
    </div>
    ${offExpHtml}
    ${offIncHtml}
    ${offResHtml}
    ${items}
    <div style="margin-top:16px;text-align:right">
      <button class="primary" id="btnOkOffline">\u5168\u90E8\u6536\u4E0B</button>
    </div>
  `, overlay.classList.remove("hidden"), document.getElementById("btnOkOffline").onclick = () => {
      box.style.maxWidth = "", overlay.classList.add("hidden");
    };
  }
  function stopBattleReplay() {
    battleReplayTimer && (clearTimeout(battleReplayTimer), battleReplayTimer = null);
  }
  function formatMutagenSummary(mutMap) {
    return Object.entries(mutMap || {}).filter(([, n]) => n > 0).map(([mid, n]) => `${MUTAGEN_DEFS[mid]?.icon || "\u{1F9EA}"} ${MUTAGEN_DEFS[mid]?.name || mid} \xD7${n}`).join(" \xB7 ");
  }
  function renderTrialsView() {
    if (!engine) return;
    let main = document.getElementById("mainView"), ownedRelics = new Set(engine.state.relics || []), squadStats = engine.getSquadStats(), squadAffs = new Set(squadStats.flatMap((u) => u.aff)), squadSynergies = getSquadSynergies(squadStats), squadPower = squadStats.reduce((s, u) => s + u.power, 0), tw = engine.getTowerSnapshot(), relicBarHtml = `
    <div class="relic-bar">
      ${RELIC_LIST.map((rel) => {
      let owned = ownedRelics.has(rel.id), bossName = BOSS_BY_ID[rel.bossId]?.name || "";
      return `
          <div class="relic-chip ${owned ? "owned" : ""}" style="--rc:${rel.color}" title="${escapeHtml(rel.summary)}">
            <span class="relic-icon">${owned ? rel.icon : "\u{1F512}"}</span>
            <div style="min-width:0">
              <div class="relic-name">${owned ? escapeHtml(rel.name) : "\u672A\u89E3\u9501\u9057\u7269"}</div>
              <div class="relic-desc">${owned ? escapeHtml(rel.summary) : `\u9996\u901A\u300C${escapeHtml(bossName)}\u300D\u83B7\u5F97`}</div>
            </div>
          </div>
        `;
    }).join("")}
    </div>
  `, squadSlotsHtml = [];
    for (let i = 0; i < MAX_SQUAD_SIZE; i++) {
      let u = squadStats[i];
      if (u) {
        let card = engine.cardById[u.id], vObj = engine.variantById[u.variant], hpRatio = tw && tw.hpRatios?.[u.id] !== void 0 ? tw.hpRatios[u.id] : 1;
        squadSlotsHtml.push(`
        <div class="squad-slot" style="--rc:${u.color}" data-remove-squad="${u.id}" title="\u70B9\u51FB\u79FB\u51FA\u5C0F\u961F">
          <div class="squad-slot-top">
            ${isTextMode2() ? "" : `<div class="squad-thumb">${imgTag(card)}</div>`}
            <div style="min-width:0">
              <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(u.zh)}</div>
              <div class="muted" style="font-size:10px">${u.rarity} \xB7 ${u.roleTag}${u.variant !== "normal" ? ` \xB7 ${vObj.zh}` : ""}</div>
            </div>
          </div>
          <div class="mono" style="font-size:10.5px;display:flex;justify-content:space-between">
            <span>\u2764${u.hp}</span>
            <span>\u2694${u.atk}</span>
          </div>
          ${tw ? `<div class="squad-hp-mini ${hpRatio < 0.35 ? "low" : ""}"><i style="width:${Math.round(hpRatio * 100)}%"></i></div>` : ""}
          <div class="muted" style="font-size:10px">${card.affZh.join("/")} \xB7 ${u.skillName}</div>
        </div>
      `);
      } else
        squadSlotsHtml.push(`
        <div class="squad-slot empty" data-open-squad-picker="1">
          <div style="font-size:18px;font-weight:700">\uFF0B</div>
          <div>\u70B9\u51FB\u7F16\u5165 (${i + 1}/5)</div>
        </div>
      `);
    }
    let squadPanelHtml = `
    <div class="squad-panel">
      <div class="eco-section-bar" style="margin-bottom:4px">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <b style="font-size:15px">\u2694\uFE0F \u8BD5\u70BC\u51FA\u6218\u5C0F\u961F\uFF08${squadStats.length}/${MAX_SQUAD_SIZE}\uFF09</b>
          <span class="mono" style="color:var(--gold);font-weight:800">\u6218\u529B ${fmtNum(squadPower)}</span>
          ${squadSynergies.map((s) => `<span class="rogue-buff-pill" style="--rc:${s.color}" title="${escapeHtml(s.summary)}">${s.icon} ${s.name}(${s.count})</span>`).join("")}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="primary" id="btnAutoSquad">\u2728 \u667A\u80FD\u914D\u961F</button>
          <button id="btnEditSquad">\u624B\u52A8\u9009\u5361</button>
          ${squadStats.length ? '<button class="ghost" id="btnClearSquad">\u6E05\u7A7A</button>' : ""}
        </div>
      </div>
      <div class="squad-grid">${squadSlotsHtml.join("")}</div>
    </div>
  `, bodyHtml = "", showSquadAndRelics = ui.trialsSub === "boss" || ui.trialsSub === "tower", achievements = engine.getAchievementsStatus(), unlockedBadgesCount = achievements.filter((a) => a.unlocked).length;
    if (ui.trialsSub === "boss") {
      let clearedSet = new Set(engine.state.clearedBosses || []), sweepMeta = engine.getBossDailySweepInfo(EXTINCTION_BOSSES[0].id);
      bodyHtml = `
      <div class="daily-info-strip">
        <span>\u{1F6E1}\uFE0F \u6BCF\u65E5\u626B\u8361\u9650\u5236\uFF1A\u6BCF\u53EA Boss \u6BCF\u65E5\u7B2C 1 \u6B21\u5168\u989D\u5956\u52B1\uFF0C\u7B2C 2\u20133 \u6B21 20% \u8D44\u6E90\uFF08\u65E0\u8BF1\u53D8\u5242\uFF09\uFF0C\u7B2C 4 \u6B21\u8D77\u4E3A\u514D\u8D39\u7EC3\u4E60\u3002</span>
        <span class="mono" style="color:var(--gold)">\u4ECA\u65E5\u626B\u8361\u8BF1\u53D8\u5242\uFF1A${sweepMeta.mutagenDropsToday} / ${sweepMeta.mutagenCap}</span>
      </div>
      <div class="boss-grid">
        ${EXTINCTION_BOSSES.map((b) => {
        let cleared = clearedSet.has(b.id), sweepInfo = engine.getBossDailySweepInfo(b.id), relic = RELIC_LIST.find((r) => r.id === b.relicId), counterChips = b.counterAffs.map((aid) => {
          let aff = engine.affById[aid], matched = squadAffs.has(aid);
          return `<span class="counter-chip ${matched ? "matched" : ""}">${matched ? "\u2713 " : ""}${aff?.zh || aid}</span>`;
        }).join(""), firstRes = formatRewardText(b.firstRewards.res), firstMut = formatMutagenSummary(b.firstRewards.mutagens), firstTicket = b.firstRewards.ticketPackId ? `\u{1F39F}\uFE0F ${engine.packById[b.firstRewards.ticketPackId]?.zh || b.firstRewards.ticketPackId}\u5238\xD71` : "", repRes = formatRewardText(b.repeatRewards.res), repMut = b.repeatRewards.mutagen ? `${MUTAGEN_DEFS[b.repeatRewards.mutagen]?.name || b.repeatRewards.mutagen}\xD71` : "";
        return `
            <div class="boss-card ${cleared ? "cleared" : ""}" style="--bc:${b.color}">
              <div class="boss-head">
                <div>
                  <div class="boss-title"><span>${b.icon}</span><span>${escapeHtml(b.name)}</span></div>
                  <div class="muted" style="font-size:11px">\u5EFA\u8BAE\u7B2C ${b.stage} \u9636 \xB7 ${escapeHtml(b.era)}</div>
                </div>
                <span class="badge ${cleared ? "" : "rarity"}" style="${cleared ? "background:var(--good);color:#0b0e14" : `--rc:${b.color}`}">${cleared ? "\u5DF2\u9996\u901A" : `S${b.stage}`}</span>
              </div>
              <div class="boss-stats">
                <span>\u2764 \u751F\u547D ${fmtNum(b.maxHp)}</span>
                <span>\u2694 \u653B\u51FB ${fmtNum(b.atk)}</span>
              </div>
              <div style="font-size:12px;color:var(--text-dim);line-height:1.45">${escapeHtml(b.mechanicDesc)}</div>
              <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center">
                <span class="muted" style="font-size:11px">\u514B\u5236\u8C31\u7CFB\uFF1A</span>${counterChips}
              </div>
              <div class="boss-reward-box">
                ${cleared ? `
                  <div><b>\u4ECA\u65E5\u626B\u8361\uFF1A</b><span style="color:${sweepInfo.nextMult === 1 ? "var(--good)" : sweepInfo.nextMult > 0 ? "var(--gold)" : "var(--text-dim)"}">${sweepInfo.nextLabel}</span></div>
                  <div class="muted">${sweepInfo.nextMult === 1 ? `${repRes}${sweepInfo.canDropMutagen ? ` \xB7 ${repMut}` : " \xB7 \u65E5\u8BF1\u53D8\u5242\u5DF2\u6EE1"}` : sweepInfo.nextMult > 0 ? `\u9884\u8BA1\u7EA6 ${formatRewardText(Object.fromEntries(Object.entries(b.repeatRewards.res).map(([k, v]) => [k, Math.max(1, Math.round(v * 0.2))])))}` : "\u53EF\u968F\u65F6\u7EC3\u4E60\u914D\u961F\u4E0E\u51B2\u51FB\u6210\u5C31"}</div>
                  <div class="muted">\u9057\u7269\u5DF2\u83B7\uFF1A${relic ? `${relic.icon} ${relic.name}` : "\u2014"}</div>
                ` : `
                  <div><b>\u9996\u901A\u9057\u7269\uFF1A</b><span style="color:var(--gold);font-weight:700">${relic ? `${relic.icon} ${relic.name}\uFF08${relic.summary}\uFF09` : "\u2014"}</span></div>
                  <div><b>\u9996\u901A\u7269\u8D44\uFF1A</b><span class="mono" style="color:var(--good)">${firstRes}</span>${firstMut ? ` \xB7 ${firstMut}` : ""}${firstTicket ? ` \xB7 ${firstTicket}` : ""}</div>
                `}
              </div>
              <div class="boss-actions">
                <button data-counter-boss="${b.id}">\u514B\u5236\u914D\u961F</button>
                <button class="${cleared ? sweepInfo.nextMult > 0 ? "good" : "ghost" : "primary"}" data-fight-boss="${b.id}">${cleared ? sweepInfo.nextMult > 0 ? "\u626B\u8361\u91CD\u6218" : "\u7EC3\u4E60\u6311\u6218" : "\u53D1\u8D77\u6311\u6218"}</button>
              </div>
            </div>
          `;
      }).join("")}
      </div>
    `;
    } else if (ui.trialsSub === "tower") {
      let claimedFloorsToday = engine.getTowerDailyClaimedFloors(), abyssUnlocked = (engine.state.bestTowerFloor || 0) >= 10, dailyTowerNote = `<div class="daily-info-strip"><span>\u{1F6E1}\uFE0F \u5E38\u89C4\u5854\u5DF2\u542F\u7528\u56FA\u5B9A\u5B9E\u529B\u95E8\u69DB\uFF08\u7981\u6B62 S1 \u538B\u9636\u767D\u6253 F10\uFF09\uFF1B\u6BCF\u5C42\u6BCF\u65E5\u9996\u901A\u9886\u5956\uFF08\u4ECA\u65E5\u5DF2\u9886 ${claimedFloorsToday.length}/10 \u5C42\uFF1A${claimedFloorsToday.length ? claimedFloorsToday.sort((a, b) => a - b).join(", ") : "\u65E0"}\uFF09\uFF0C\u901A\u5173 F10 \u540E\u89E3\u9501\u300C\u{1F30C} \u65E0\u5C3D\u6DF1\u6E0A (F11\u2013F100+)\u300D\u4EA7\u51FA\u6697\u7269\u8D28\uFF01</span></div>`;
      if (!tw)
        bodyHtml = `
        ${dailyTowerNote}
        <div class="tower-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
            <div>
              <h3 style="margin:0;font-size:18px">\u{1F5FC} \u98DF\u7269\u94FE\u8089\u9E3D\u722C\u5854\uFF08F1\u2013F10\uFF09 & \u{1F30C} \u65E0\u5C3D\u6DF1\u6E0A\uFF08F11\u2013F${ABYSS_MAX_FLOOR}\uFF09</h3>
              <div class="muted" style="font-size:12.5px;margin-top:4px">
                \u5E38\u89C4\u5854\u6BCF\u5C42\u6218\u80DC\u6355\u98DF\u8005\u5373\u523B\u843D\u888B\u8D44\u6E90\u4E0E\u8BF1\u53D8\u5242\uFF0C\u5E76\u53EF\u4ECE <b>3 \u9879\u57FA\u56E0\u7A81\u53D8</b> \u4E2D\u9009\u62E9 1 \u9879\u5F3A\u5316\u672C\u8F6E\u5C0F\u961F\uFF01\u901A\u5173 F10 \u89E3\u9501\u65E0\u5C3D\u6DF1\u6E0A\u6301\u7EED\u6389\u843D\u6697\u7269\u8D28 (DM)\u3002
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <span class="badge" style="font-size:12px;padding:4px 10px">\u5E38\u89C4\u6700\u9AD8\uFF1AF${engine.state.bestTowerFloor || 0}/10</span>
              <span class="badge" style="font-size:12px;padding:4px 10px;border-color:rgba(167,139,250,0.45);color:#c4b5fd">\u6DF1\u6E0A\u6700\u9AD8\uFF1AF${engine.state.bestAbyssFloor || 0}</span>
            </div>
          </div>
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
            <button class="gold" id="btnStartTower">\u{1F5FC} \u5F00\u59CB\u5E38\u89C4\u722C\u5854 (F1\u2013F10)</button>
            <button class="${abyssUnlocked ? "primary" : ""}" id="btnStartAbyss" ${abyssUnlocked ? "" : "disabled"}>${abyssUnlocked ? `\u{1F30C} \u8FDB\u5165\u65E0\u5C3D\u6DF1\u6E0A (\u4ECE F${Math.max(ABYSS_START_FLOOR, Math.floor((Math.max(ABYSS_START_FLOOR, engine.state.bestAbyssFloor || ABYSS_START_FLOOR) - 1) / 5) * 5 + 1)} \u8D77)` : "\u{1F512} \u65E0\u5C3D\u6DF1\u6E0A\uFF08\u9700\u901A\u5173 F10\uFF09"}</button>
          </div>
        </div>
      `;
      else if (tw.status === "won" || tw.status === "lost") {
        let bankedRes = formatRewardText(tw.bankedRes || {}), bankedMut = formatMutagenSummary(tw.bankedMutagens || {}), bankedTk = Object.entries(tw.bankedTickets || {}).filter(([, n]) => n > 0).map(([pid, n]) => `\u{1F39F}\uFE0F ${engine.packById[pid]?.zh || pid}\u5238 \xD7${n}`).join(" \xB7 ");
        bodyHtml = `
        ${dailyTowerNote}
        <div class="tower-panel">
          <h3 style="margin:0">${tw.status === "won" ? "\u{1F3C6} \u606D\u559C\u767B\u9876\u7B2C 10 \u5C42\u98DF\u7269\u94FE\u9876\u70B9\uFF01" : `\u672C\u8F6E\u722C\u5854\u7ED3\u675F\uFF08\u6B62\u6B65\u7B2C ${tw.floor} \u5C42 \xB7 \u5DF2\u901A\u5173 ${tw.clearedFloors} \u5C42\uFF09`}</h3>
          <div class="boss-reward-box">
            <div><b>\u672C\u8F6E\u5DF2\u843D\u888B\u8D44\u6E90\uFF1A</b><span class="mono" style="color:var(--good)">${bankedRes || "\u6682\u65E0"}</span></div>
            <div><b>\u672C\u8F6E\u5DF2\u83B7\u8BF1\u53D8\u5242\uFF1A</b>${bankedMut || "\u6682\u65E0"}</div>
            ${bankedTk ? `<div><b>\u672C\u8F6E\u5DF2\u83B7\u5361\u5305\u5238\uFF1A</b>${bankedTk}</div>` : ""}
          </div>
          <div style="display:flex;gap:10px">
            <button class="gold" id="btnRestartTower">\u518D\u6765\u4E00\u8F6E</button>
            <button class="ghost" id="btnCloseTowerSummary">\u8FD4\u56DE\u722C\u5854\u9996\u9875</button>
          </div>
        </div>
      `;
      } else {
        let activeBuffPills = (tw.buffs || []).map((bid) => {
          let bd = ROGUE_BUFF_BY_ID[bid];
          return bd ? `<span class="rogue-buff-pill" style="--rc:${bd.color}" title="${escapeHtml(bd.desc)}">${bd.icon} ${bd.name}</span>` : "";
        }).join(""), enemy = tw.enemy, ladderHtml = `
        <div class="tower-ladder">
          ${TOWER_FLOOR_CONFIG.map((cfg, idx) => {
          let fl = idx + 1, done = fl <= tw.clearedFloors, cur = fl === tw.floor && tw.status === "active", icon = cfg.isBoss ? "\u{1F451}" : cfg.cardDrop ? "\u{1F9EC}" : cfg.isElite ? "\u2694" : cfg.mutCount >= 2 ? "\u{1F9EA}" : `${fl}`, tip = `\u7B2C ${fl} \u5C42\uFF08${cfg.tierTag}\uFF09\uFF1A\u8D44\u6E90 \xD7${cfg.resMult}${cfg.mutCount ? ` \xB7 \u5B9A\u5411\u8BF1\u53D8\xD7${cfg.mutCount}` : ""}${cfg.shinyBonus ? ` \xB7 \u9AD8\u80FD\xD7${cfg.shinyBonus}` : ""}${cfg.cardDrop ? " \xB7 \u7F3A\u53E3\u4EB2\u4EE3\u5361" : ""}${cfg.ticketTier ? " \xB7 \u514D\u8D39\u5361\u5305\u5238" : ""}`;
          return `
              <div class="tower-step ${done ? "done" : cur ? "current" : ""} ${cfg.isBoss ? "boss" : cfg.isElite ? "elite" : ""}" title="${escapeHtml(tip)}">
                <div class="tower-step-num">F${fl}</div>
                <div class="tower-step-icon">${done ? "\u2713" : icon}</div>
              </div>
            `;
        }).join("")}
        </div>
      `, rewardPreview = enemy ? [
          `<span class="mono" style="color:var(--good)">+${fmtNum(enemy.rewardResAmt)} ${engine.resById[enemy.rewardRes]?.zh || enemy.rewardRes}</span>`,
          enemy.rewardDarkMatter > 0 ? `<span class="mono" style="color:#c4b5fd">\u{1F311} +${enemy.rewardDarkMatter} DM</span>` : "",
          formatMutagenSummary(enemy.rewardMutagens || (enemy.rewardMutagen ? { [enemy.rewardMutagen]: 1 } : {})),
          enemy.rewardCardDrop ? "\u{1F9EC} \u7F3A\u53E3\u4EB2\u4EE3\u5361 \xD71" : "",
          enemy.rewardTicketPackId ? `\u{1F39F}\uFE0F ${engine.packById[enemy.rewardTicketPackId]?.zh || enemy.rewardTicketPackId}\u5238\xD71` : ""
        ].filter(Boolean).join(" \xB7 ") : "", rerollsLeft = Number.isInteger(tw.rerollsLeft) ? tw.rerollsLeft : 0;
        bodyHtml = `
        ${dailyTowerNote}
        <div class="tower-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
            <div>
              <h3 style="margin:0">\u{1F5FC} \u98DF\u7269\u94FE\u722C\u5854 \xB7 \u8FDB\u5EA6\u7B2C ${tw.clearedFloors} / ${tw.maxFloor} \u5C42 <span class="muted mono" style="font-size:12px">\uFF08\u654C\u5B9A\u9636 ${tw.refStage}\uFF09</span></h3>
              <div class="muted" style="font-size:12px">\u96BE\u5EA6\u4E0E\u5956\u52B1\u9010\u5C42\u98D9\u5347\uFF1AF3/F8/F9 \u7CBE\u82F1\u673A\u5236 \xB7 F5/F10 \u9996\u9886\u6389\u5238 \xB7 F8\u2013F10 \u989D\u5916\u6389\u7F3A\u53E3\u4EB2\u4EE3\u5361</div>
            </div>
            <button class="danger" id="btnAbandonTower">\u64A4\u79BB\u5E76\u7ED3\u675F\u672C\u8F6E</button>
          </div>
          ${ladderHtml}
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
            <span class="muted" style="font-size:12px">\u672C\u8F6E\u5DF2\u83B7\u7A81\u53D8\uFF1A</span>
            ${activeBuffPills || '<span class="muted" style="font-size:12px">\u6682\u65E0\uFF08\u901A\u5C42\u540E 3 \u9009 1\uFF09</span>'}
          </div>

          ${tw.status === "choose_buff" ? `
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
                <div style="font-weight:800;color:var(--gold)">\u2728 \u7B2C ${tw.clearedFloors} \u5C42\u80DC\u5229\uFF01\u8BF7\u9009\u62E9 1 \u9879\u57FA\u56E0\u7A81\u53D8\u5F3A\u5316\u5C0F\u961F\uFF1A</div>
                <button type="button" id="btnRerollTowerBuff" ${rerollsLeft > 0 ? "" : "disabled"}>\u{1F3B2} \u5237\u65B0\u7A81\u53D8 (\u5269 ${rerollsLeft} \u6B21)</button>
              </div>
              <div class="rogue-choices">
                ${(tw.pendingChoices || []).map((bid) => {
          let bd = ROGUE_BUFF_BY_ID[bid];
          if (!bd) return "";
          let rarLabel = bd.rarity === "epic" ? "\u53F2\u8BD7" : bd.rarity === "rare" ? "\u7A00\u6709" : "\u666E\u901A";
          return `
                    <button class="rogue-card" style="--rc:${bd.color}" data-pick-buff="${bd.id}">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;width:100%">
                        <span style="font-size:15px;font-weight:800">${bd.icon} ${escapeHtml(bd.name)}</span>
                        <span class="rogue-rarity-tag ${bd.rarity || "common"}">${rarLabel}</span>
                      </div>
                      <div class="muted" style="font-size:12.5px;line-height:1.45">${escapeHtml(bd.desc)}</div>
                      <div style="margin-top:auto;font-size:12px;font-weight:700;color:${bd.color}">\u70B9\u51FB\u9009\u62E9\u6B64\u7A81\u53D8 \u2192</div>
                    </button>
                  `;
        }).join("")}
              </div>
            </div>
          ` : enemy ? `
            <div class="tower-enemy-card ${enemy.isBoss ? "is-boss" : ""}" style="--bc:${enemy.color}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
                <div>
                  <div style="font-size:17px;font-weight:800">${enemy.icon} ${escapeHtml(enemy.name)}</div>
                  <div class="muted" style="font-size:12px;margin-top:2px">${escapeHtml(enemy.mechanicDesc)}</div>
                </div>
                <span class="badge ${enemy.isBoss ? "new" : ""}">${claimedFloorsToday.includes(enemy.floor) ? "\u4ECA\u65E5\u5DF2\u9886\u5956" : enemy.tierTag || `\u7B2C ${enemy.floor} \u5C42`}</span>
              </div>
              <div class="boss-stats" style="margin:10px 0">
                <span>\u2764 \u751F\u547D ${fmtNum(enemy.maxHp)}</span>
                <span>\u2694 \u653B\u51FB ${fmtNum(enemy.atk)}</span>
                <span>\u514B\u5236\uFF1A${enemy.counterAffs.map((a) => engine.affById[a]?.zh || a).join("/")}</span>
              </div>
              <div class="boss-reward-box" style="margin-bottom:12px">
                ${claimedFloorsToday.includes(enemy.floor) ? '<span class="muted">\u4ECA\u65E5\u5DF2\u9886\u53D6\u8FC7\u672C\u5C42\u5956\u52B1\uFF0C\u53EF\u7EE7\u7EED\u901A\u5173\u5237\u65B0\u7EAA\u5F55\u4E0E\u89E3\u9501\u6210\u5C31\u3002</span>' : `<b>\u901A\u5C42\u5956\u52B1\uFF1A</b>${rewardPreview}`}
              </div>
              <button class="${enemy.isBoss ? "gold" : "primary"}" id="btnFightTowerFloor">\u2694\uFE0F \u8FCE\u6218\u7B2C ${enemy.floor} \u5C42\uFF08${enemy.tierTag || ""}\uFF09</button>
            </div>
          ` : ""}
        </div>
      `;
      }
    } else if (ui.trialsSub === "daily") {
      let { challenge: ch, state: dc } = engine.getDailyChallengeStatus();
      if (ui.dailySquadDate !== ch.dateKey) {
        ui.dailySquadDate = ch.dateKey;
        let poolIds = new Set(ch.pool.map((c) => c.id));
        if (ui.dailySquad = (dc.bossSquad || []).filter((id) => poolIds.has(id)).slice(0, MAX_SQUAD_SIZE), !ui.dailySquad.length) {
          let counters = ch.pool.filter((c) => c.aff.some((a) => ch.boss.counterAffs.includes(a))), rest = ch.pool.filter((c) => !counters.includes(c));
          ui.dailySquad = [...counters, ...rest].slice(0, MAX_SQUAD_SIZE).map((c) => c.id);
        }
      }
      let pMeta = getPlayerMeta(), lb = engine.getDailyLeaderboard(pMeta.playerId), totalGrade = getScoreGrade(dc.bestTotal || 0), selectedSet = new Set(ui.dailySquad), gb = ui.globalBoardDate === ch.dateKey ? ui.globalBoard : null;
      hasGfs() && ui.globalBoardDate !== ch.dateKey && (ui.globalBoardDate = ch.dateKey, refreshGlobalDailyBoard(ch.dateKey));
      let globalBoardHtml = hasGfs() ? `
      <div class="daily-lb-panel" style="margin-bottom:14px">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
          <div>
            <h3 style="margin:0;font-size:16px">\u{1F310} \u5168\u670D\u9A8C\u771F\u6392\u884C\u699C\uFF08${escapeHtml(ch.dateKey)}\uFF09</h3>
            <div class="muted" style="font-size:11.5px;margin-top:2px">\u6BCF\u6761\u6210\u7EE9\u5747\u5728\u670D\u52A1\u5668\u91CD\u653E\u786E\u5B9A\u6027\u79CD\u5B50\u6218\u6597\u6838\u9A8C\uFF0C\u675C\u7EDD\u7BE1\u6539\u5206\u6570\u3002${gb ? ` \xB7 \u4ECA\u65E5\u5171 ${gb.players || 0} \u4F4D\u73A9\u5BB6\u4E0A\u699C` : ""}${gb?.me?.gap ? ` \xB7 \u8DDD\u4E0A\u4E00\u540D\u8FD8\u5DEE ${gb.me.gap} \u5206` : ""}</div>
          </div>
          <button class="ghost" id="btnRefreshGlobalBoard" style="flex-shrink:0">\u5237\u65B0\u699C\u5355</button>
        </div>
        <div class="lb-list">
          <div class="lb-row lb-head">
            <span>#</span><span>\u73A9\u5BB6</span><span>\u6765\u6E90</span><span>Boss</span><span>\u901F\u901A\u5854</span><span>\u603B\u5206</span>
          </div>
          ${gb && gb.entries && gb.entries.length ? gb.entries.map((row, idx) => {
        let g = getScoreGrade(row.score), isMe = gb.me && gb.me.rank === idx + 1 && gb.me.score === row.score;
        return `
              <div class="lb-row ${isMe ? "self" : "friend"}">
                <span class="mono" style="font-weight:800">${idx < 3 ? ["\u{1F947}", "\u{1F948}", "\u{1F949}"][idx] : idx + 1}</span>
                <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(row.meta?.avatar || "\u{1F464}")} <b>${escapeHtml(row.name || "Player")}</b>${row.meta?.badge ? ` <span>${escapeHtml(row.meta.badge)}</span>` : ""}</span>
                <span><span class="lb-tag ${isMe ? "self" : "friend"}">\u5168\u670D\u9A8C\u771F</span></span>
                <span class="mono">${row.meta?.boss ?? "-"}</span>
                <span class="mono">${row.meta?.tower ?? "-"}</span>
                <span class="mono" style="font-weight:800;color:${g.color}">${row.score} (${row.meta?.grade || g.grade})</span>
              </div>
            `;
      }).join("") : '<div class="muted" style="padding:14px;text-align:center;font-size:12.5px">\u4ECA\u65E5\u5168\u670D\u699C\u6682\u65E0\u8BB0\u5F55\uFF0C\u5B8C\u6210\u4E00\u6B21\u6BCF\u65E5\u6311\u6218\u5373\u53EF\u62A2\u5360\u699C\u9996\uFF01</div>'}
        </div>
      </div>
    ` : "";
      bodyHtml = `
      <div class="daily-hero">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <h3 style="margin:0;font-size:18px">\u{1F3C6} \u6BCF\u65E5\u516C\u5E73\u8BD5\u70BC \xB7 ${escapeHtml(ch.dateKey)} (UTC+8)</h3>
              <span class="badge" style="background:${totalGrade.color};color:#0b0e14">\u5F53\u524D\u8BC4\u7EA7 ${totalGrade.grade}</span>
            </div>
            <div class="muted" style="font-size:12px;margin-top:4px">
              \u5168\u5458\u5171\u7528\u5F53\u65E5\u786E\u5B9A\u6027\u79CD\u5B50\u4E0E 12 \u5F20 <b>S4 \u5F52\u4E00\u5316\u65E0\u9057\u7269\u8BD5\u70BC\u5361\u6C60</b>\uFF0C\u7EAF\u62FC\u914D\u961F\u514B\u5236\u4E0E\u8BCD\u7F00\u5E94\u5BF9\uFF01
            </div>
          </div>
          <div class="daily-score-boxes">
            <div class="daily-score-mini"><span>\u6BCF\u65E5 Boss</span><b class="mono">${dc.bossBest || 0}</b></div>
            <div class="daily-score-mini"><span>\u901F\u901A\u5854(3\u5C42)</span><b class="mono">${dc.towerBest || 0}</b></div>
            <div class="daily-score-mini total"><span>\u4ECA\u65E5\u603B\u5206</span><b class="mono" style="color:${totalGrade.color}">${dc.bestTotal || 0}</b></div>
          </div>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <span class="muted" style="font-size:12px">\u4ECA\u65E5\u707E\u5384\uFF1A<b>${ch.boss.icon} ${escapeHtml(ch.boss.shortName)}</b>\uFF08\u514B\u5236\uFF1A${ch.boss.counterAffs.map((a) => engine.affById[a]?.zh || a).join("/")}\uFF09</span>
          ${ch.affixes.map((af) => `<span class="affix-pill" style="--ac:${af.color}" title="${escapeHtml(af.desc)}">${af.icon} ${escapeHtml(af.name)}\uFF1A${escapeHtml(af.desc)}</span>`).join("")}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <span id="dailySquadCountLabel" style="font-size:12.5px;font-weight:700">\u5F53\u65E5\u516C\u5E73\u8BD5\u70BC\u5361\u6C60\uFF08\u70B9\u51FB\u9009\u62E9 5 \u5F20\u51FA\u6218\uFF1A${ui.dailySquad.length}/5\uFF09</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="ghost" id="btnDailyAutoPick">\u2728 \u81EA\u52A8\u514B\u5236\u914D\u961F</button>
            <button class="primary" id="btnPlayDailyBoss" ${ui.dailySquad.length ? "" : "disabled"}>\u2694\uFE0F \u6311\u6218\u6BCF\u65E5 Boss${dc.bossRewarded ? "\uFF08\u51B2\u5206\uFF09" : "\uFF08\u9996\u80DC\u5956\uFF09"}</button>
            <button class="gold" id="btnPlayDailyTower" ${ui.dailySquad.length ? "" : "disabled"}>\u{1F5FC} \u6311\u6218 3 \u5C42\u901F\u901A\u5854${dc.towerRewarded ? "\uFF08\u51B2\u5206\uFF09" : "\uFF08\u9996\u901A\u5238\uFF09"}</button>
          </div>
        </div>

        <div class="daily-pool-grid">
          ${ch.pool.map((c) => {
        let sel = selectedSet.has(c.id), isCounter = c.aff.some((a) => ch.boss.counterAffs.includes(a));
        return `
              <button class="daily-pool-card ${sel ? "selected" : ""}" style="--rc:${c.color}" data-pick-daily="${c.id}">
                <div style="display:flex;align-items:center;gap:7px;min-width:0">
                  ${isTextMode2() ? "" : `<div class="squad-thumb">${imgTag(c)}</div>`}
                  <div style="min-width:0;text-align:left">
                    <div style="font-weight:700;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(c.zh)}</div>
                    <div class="muted" style="font-size:10px">${c.affZh.join("/")} \xB7 ${c.traitZh}${isCounter ? ' \xB7 <span style="color:var(--good)">\u514B</span>' : ""}</div>
                  </div>
                </div>
                <span class="mono" style="font-size:11px;font-weight:700;color:${sel ? "var(--good)" : "var(--text-mute)"}">${sel ? "\u2713" : "\uFF0B"}</span>
              </button>
            `;
      }).join("")}
        </div>
      </div>

      ${globalBoardHtml}
      <div class="daily-lb-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
          <div>
            <h3 style="margin:0;font-size:16px">\u{1F4CA} \u4ECA\u65E5\u786E\u5B9A\u6027\u79CD\u5B50\u6392\u884C\u699C\uFF08${escapeHtml(ch.dateKey)}\uFF09</h3>
            <div class="muted" style="font-size:11.5px;margin-top:2px">${hasGfs() ? "\u672C\u673A\u591A\u8D26\u53F7\u4E0E 6 \u652F\u56FA\u5B9A\u79CD\u5B50 NPC \u6A21\u62DF\u57FA\u51C6\u5BF9\u7167\u699C\uFF0C\u540C\u65F6\u652F\u6301\u5BFC\u5165\u597D\u53CB EVO2-SCORE- \u6218\u7EE9\u7801 PK\u3002" : "\u7EAF\u9759\u6001\u6A21\u5F0F\u8BF4\u660E\uFF1A\u542B 6 \u652F\u56FA\u5B9A\u79CD\u5B50 NPC \u6A21\u62DF\u57FA\u51C6\u961F\u3001\u672C\u673A\u591A\u8D26\u53F7\u4E0E\u5DF2\u91CD\u653E\u9A8C\u771F\u7684\u597D\u53CB\u6218\u7EE9\u7801\u3002"}</div>
          </div>
          <button class="good" id="btnCopyReceipt" ${dc.bestTotal > 0 ? "" : "disabled"}>\u{1F4CB} \u590D\u5236\u6211\u7684\u6218\u7EE9\u7801</button>
        </div>

        <div class="lb-list">
          <div class="lb-row lb-head">
            <span>#</span><span>\u73A9\u5BB6 / \u9635\u5BB9</span><span>\u6765\u6E90</span><span>Boss</span><span>\u901F\u901A\u5854</span><span>\u603B\u5206</span>
          </div>
          ${lb.map((row) => {
        let g = getScoreGrade(row.totalScore);
        return `
              <div class="lb-row ${row.isSelf ? "self" : row.source === "friend" ? "friend" : "npc"}">
                <span class="mono" style="font-weight:800">${row.rank <= 3 ? ["\u{1F947}", "\u{1F948}", "\u{1F949}"][row.rank - 1] : row.rank}</span>
                <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(row.avatar || "\u{1F464}")} <b>${escapeHtml(row.playerName)}</b>${row.badgeIcon ? ` <span title="\u4F69\u6234\u5FBD\u7AE0">${row.badgeIcon}</span>` : ""}</span>
                <span><span class="lb-tag ${row.isSelf ? "self" : row.source}">${escapeHtml(row.tag)}</span></span>
                <span class="mono">${row.bossScore}</span>
                <span class="mono">${row.towerScore}</span>
                <span class="mono" style="font-weight:800;color:${g.color}">${row.totalScore} (${g.grade})</span>
              </div>
            `;
      }).join("")}
        </div>

        ${isServerAuthMode() ? "" : `
          <div class="receipt-bar">
            <input class="form-input" id="inpFriendReceipt" placeholder="\u7C98\u8D34\u597D\u53CB\u7684 EVO2-SCORE- \u6218\u7EE9\u7801\uFF0C\u672C\u5730\u5C06\u91CD\u653E\u9A8C\u8BC1\u5206\u6570\u771F\u4F2A\u540E\u52A0\u5165\u699C\u5355\u2026">
            <button class="primary" id="btnImportReceipt" style="flex-shrink:0">\u9A8C\u5206\u5BFC\u5165 PK</button>
          </div>
        `}
      </div>
    `;
    } else if (ui.trialsSub === "ranks")
      !ui.rankCache[ui.rankBoard] && !ui.rankLoading && refreshGlobalRankBoardView(ui.rankBoard, { force: !1 }), bodyHtml = renderGlobalRanksSectionHtml();
    else {
      let ms = engine.getBadgeMilestonesStatus();
      bodyHtml = `
      <div class="badge-ms-bar">
        <div style="font-weight:800;font-size:14px">\u{1F396}\uFE0F \u5FBD\u7AE0\u6536\u96C6\u91CC\u7A0B\u7891\uFF08\u5DF2\u89E3\u9501 ${unlockedBadgesCount} / ${achievements.length}\uFF09</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          ${ms.map((m) => `
            <div class="badge-ms-chip ${m.claimed ? "claimed" : m.claimable ? "claimable" : ""}">
              <span><b>${m.count} \u679A</b> \xB7 ${escapeHtml(m.label)}</span>
              ${m.claimable ? `<button class="gold" data-claim-badge-ms="${m.count}" style="padding:3px 9px;font-size:11px">\u9886\u53D6</button>` : `<span class="mono muted" style="font-size:11px">${m.claimed ? "\u5DF2\u9886" : m.progress}</span>`}
            </div>
          `).join("")}
        </div>
      </div>
      <div class="badges-grid">
        ${achievements.map((a) => `
          <div class="badge-card ${a.unlocked ? "unlocked" : ""} ${a.equipped ? "equipped" : ""}" style="--bc:${a.color}">
            <div style="display:flex;align-items:center;gap:10px">
              <div class="badge-card-icon">${a.unlocked ? a.icon : "\u{1F512}"}</div>
              <div style="min-width:0">
                <div style="font-weight:800;font-size:14px">${escapeHtml(a.name)}${a.equipped ? ' <span class="badge new">\u4F69\u6234\u4E2D</span>' : ""}</div>
                <div class="muted" style="font-size:11.5px;margin-top:2px">${escapeHtml(a.desc)}</div>
              </div>
            </div>
            <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;gap:6px">
              <span class="muted" style="font-size:11px">\u79F0\u53F7\uFF1A<b>${escapeHtml(a.title)}</b></span>
              ${a.unlocked ? `<button class="${a.equipped ? "ghost" : "primary"}" data-equip-badge="${a.equipped ? "" : a.id}" style="padding:4px 10px;font-size:11.5px">${a.equipped ? "\u53D6\u6D88\u4F69\u6234" : "\u4F69\u6234\u5230\u9876\u680F"}</button>` : '<span class="badge">\u672A\u89E3\u9501</span>'}
            </div>
          </div>
        `).join("")}
      </div>
    `;
    }
    main.innerHTML = `
    <div class="panel-header">
      <div>
        <h2>\u2604\uFE0F \u6F14\u5316\u8BD5\u70BC</h2>
        <div class="panel-sub">\u6C38\u4E45\u57FA\u56E0\u9057\u7269 ${ownedRelics.size}/8 \xB7 \u8BF1\u53D8\u5242\u5E93\u5B58 ${engine.getTotalMutagens()} \xB7 \u6700\u9AD8\u722C\u5854\u7B2C ${engine.state.bestTowerFloor || 0}/10 \u5C42 \xB7 \u6210\u5C31\u5FBD\u7AE0 ${unlockedBadgesCount}/12</div>
      </div>
    <div class="trials-top-controls">
      <div class="pill-group">
        <button class="pill ${ui.trialsSub === "boss" ? "active" : ""}" data-trials-sub="boss">\u2604\uFE0F \u5927\u706D\u7EDD (${engine.state.clearedBosses.length}/8)</button>
        <button class="pill ${ui.trialsSub === "tower" ? "active" : ""}" data-trials-sub="tower">\u{1F5FC} \u8089\u9E3D\u722C\u5854</button>
        <button class="pill ${ui.trialsSub === "daily" ? "active" : ""}" data-trials-sub="daily">\u{1F3C6} \u6BCF\u65E5\u6311\u6218 & \u699C</button>
        <button class="pill ${ui.trialsSub === "ranks" ? "active" : ""}" data-trials-sub="ranks">\u{1F3C5} \u5168\u670D\u603B\u699C</button>
        <button class="pill ${ui.trialsSub === "badges" ? "active" : ""}" data-trials-sub="badges">\u{1F396}\uFE0F \u5FBD\u7AE0 (${unlockedBadgesCount}/12)</button>
      </div>
      ${renderBattleSpeedBarHtml()}
    </div>
    </div>

    ${showSquadAndRelics ? relicBarHtml : ""}
    ${showSquadAndRelics ? squadPanelHtml : ""}
    ${bodyHtml}
  `, bindBattleSpeedControls(main), main.querySelectorAll("[data-trials-sub]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), ui.trialsSub = btn.dataset.trialsSub, ui.trialsSub === "ranks" && refreshGlobalRankBoardView(ui.rankBoard, { force: !1 }), renderTrialsView();
      };
    }), main.querySelectorAll("[data-rank-board]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), ui.rankBoard = btn.dataset.rankBoard, refreshGlobalRankBoardView(ui.rankBoard, { force: !1 }), renderTrialsView();
      };
    });
    let btnSyncRanks = document.getElementById("btnSyncGlobalRanks");
    btnSyncRanks && (btnSyncRanks.onclick = async () => {
      sfx.click(), ui.rankLoading = !0, renderTrialsView();
      try {
        if (hasAccountCloud() && !accountMgr?.isCloudLoggedIn()) {
          ui.rankLoading = !1, openAccountModal("login");
          return;
        }
        let res = await syncGlobalRanks(!0);
        await refreshGlobalRankBoardView(ui.rankBoard, { force: !0 }), res?.ok && res.submitted > 0 ? toast(getLang() === "en" ? `Synced ${res.submitted} global leaderboard(s)!` : `\u5DF2\u540C\u6B65 ${res.submitted} \u4E2A\u5168\u670D\u6392\u884C\u699C\u6218\u7EE9\uFF01`, "good") : res?.offline ? toast(getLang() === "en" ? "Global sync requires the live site." : "\u672C\u5730\u9884\u89C8\u6682\u672A\u8FDE\u63A5\u5168\u670D\u699C\u5355\u3002", "warn") : !res?.tampered && engine.getGlobalRankProfile().discovered === 0 && toast(getLang() === "en" ? "Open your first pack to qualify for leaderboards!" : "\u5148\u5F00\u7B2C 1 \u4E2A\u5361\u5305\u5373\u53EF\u4E0A\u699C\uFF01", "warn");
      } catch {
        ui.rankLoading = !1;
      }
      ui.tab === "trials" && ui.trialsSub === "ranks" && renderTrialsView();
    });
    let btnAutoSq = document.getElementById("btnAutoSquad");
    btnAutoSq && (btnAutoSq.onclick = () => {
      try {
        engine.autoBuildSquad(), isServerAuthMode() && queueOptimisticSquad(), sfx.click(), toast("\u5DF2\u81EA\u52A8\u7EC4\u5EFA\u6700\u4F18\u6218\u529B\u8BD5\u70BC\u5C0F\u961F", "good"), renderTrialsView();
      } catch (err) {
        toast(err.message, "warn");
      }
    });
    let btnEditSq = document.getElementById("btnEditSquad");
    btnEditSq && (btnEditSq.onclick = () => openSquadPickerModal());
    let btnClearSq = document.getElementById("btnClearSquad");
    btnClearSq && (btnClearSq.onclick = () => {
      try {
        engine.setSquad([]), isServerAuthMode() && queueOptimisticSquad(), sfx.click(), renderTrialsView();
      } catch (err) {
        toast(err.message, "warn");
      }
    }), main.querySelectorAll("[data-open-squad-picker]").forEach((el) => {
      el.onclick = () => openSquadPickerModal();
    }), main.querySelectorAll("[data-remove-squad]").forEach((el) => {
      el.onclick = () => {
        let id = el.dataset.removeSquad, next = engine.state.squad.filter((x) => x !== id);
        try {
          engine.setSquad(next), isServerAuthMode() && queueOptimisticSquad(), sfx.click(), renderTrialsView();
        } catch (err) {
          toast(err.message, "warn");
        }
      };
    }), main.querySelectorAll("[data-counter-boss]").forEach((btn) => {
      btn.onclick = () => {
        let b = BOSS_BY_ID[btn.dataset.counterBoss];
        if (b)
          try {
            engine.autoBuildSquad(b.counterAffs), isServerAuthMode() && queueOptimisticSquad(), sfx.click(), toast(`\u5DF2\u9488\u5BF9\u300C${b.name}\u300D\u81EA\u52A8\u914D\u7F6E\u514B\u5236\u8C31\u7CFB\u5C0F\u961F`, "good"), renderTrialsView();
          } catch (err) {
            toast(err.message, "warn");
          }
      };
    }), main.querySelectorAll("[data-fight-boss]").forEach((btn) => {
      btn.onclick = () => withBusyButton(btn, async () => {
        let bossId = btn.dataset.fightBoss, bMeta = BOSS_BY_ID[bossId];
        try {
          let res;
          if (isServerAuthMode()) {
            openBattleLoadingModal(`${bMeta?.icon || "\u2694\uFE0F"} ${bMeta?.name || "\u5927\u706D\u7EDD Boss"}`);
            let raw = await sendTrialOp({ op: "challenge_boss", bossId }), rewards = raw.rewards ? { ...raw.rewards } : null;
            rewards?.relic?.id && (rewards.relic = RELIC_DEFS[rewards.relic.id] || rewards.relic), res = { ...raw, boss: BOSS_BY_ID[raw.bossId] || bMeta, rewards };
          } else
            res = engine.challengeExtinctionBoss(bossId);
          trackGameEvent("trial_battle", { mode: "boss", won: !!res.battle?.won }), toastNewBadges(res.newBadges), openBattleModal({
            title: `${res.boss.icon} ${res.boss.name}`,
            enemyName: res.boss.name,
            battle: res.battle,
            rewards: res.rewards,
            isTower: !1
          }), renderTrialsView(), updateLiveMetrics();
        } catch (err) {
          isServerAuthMode() && document.getElementById("detailOverlay")?.classList.add("hidden"), toast(err.message, "warn");
        }
      });
    });
    let btnStartTower = document.getElementById("btnStartTower");
    btnStartTower && (btnStartTower.onclick = (e) => withBusyButton(e.currentTarget, async () => {
      try {
        isServerAuthMode() ? await sendTrialOp({ op: "tower_start", abyss: !1 }) : engine.startTowerRun(null, { abyss: !1 }), sfx.click(), renderTrialsView(), updateLiveMetrics();
      } catch (err) {
        toast(err.message, "warn");
      }
    }));
    let btnStartAbyss = document.getElementById("btnStartAbyss");
    btnStartAbyss && (btnStartAbyss.onclick = (e) => withBusyButton(e.currentTarget, async () => {
      try {
        isServerAuthMode() ? await sendTrialOp({ op: "tower_start", abyss: !0 }) : engine.startTowerRun(null, { abyss: !0 }), sfx.click(), renderTrialsView(), updateLiveMetrics();
      } catch (err) {
        toast(err.message, "warn");
      }
    }));
    let btnRestartTower = document.getElementById("btnRestartTower");
    btnRestartTower && (btnRestartTower.onclick = (e) => withBusyButton(e.currentTarget, async () => {
      try {
        isServerAuthMode() ? await sendTrialOp({ op: "tower_start", abyss: !!engine.state.tower?.isAbyss }) : engine.startTowerRun(), sfx.click(), renderTrialsView(), updateLiveMetrics();
      } catch (err) {
        toast(err.message, "warn");
      }
    }));
    let btnCloseSum = document.getElementById("btnCloseTowerSummary");
    btnCloseSum && (btnCloseSum.onclick = (e) => withBusyButton(e.currentTarget, async () => {
      try {
        isServerAuthMode() ? await sendTrialOp({ op: "tower_abandon" }) : engine.abandonTowerRun(), sfx.click(), renderTrialsView(), updateLiveMetrics();
      } catch (err) {
        toast(err.message, "warn");
      }
    }));
    let btnAbandon = document.getElementById("btnAbandonTower");
    btnAbandon && (btnAbandon.onclick = (e) => withBusyButton(e.currentTarget, async () => {
      try {
        let sum = isServerAuthMode() ? await sendTrialOp({ op: "tower_abandon" }) : engine.abandonTowerRun();
        sfx.click(), toast(`\u5DF2\u64A4\u79BB\u722C\u5854\uFF0C\u5171\u901A\u5173 ${sum.clearedFloors} \u5C42\uFF08\u5956\u52B1\u5DF2\u5168\u90E8\u4FDD\u7559\uFF09`, "gold"), renderTrialsView(), updateLiveMetrics();
      } catch (err) {
        toast(err.message, "warn");
      }
    }));
    let btnFightFloor = document.getElementById("btnFightTowerFloor");
    btnFightFloor && (btnFightFloor.onclick = (e) => withBusyButton(e.currentTarget, async () => {
      try {
        let res;
        if (isServerAuthMode()) {
          let fNum = engine.state.tower?.floor || 1;
          openBattleLoadingModal(`\u{1F5FC} \u8FCE\u6218\u7B2C ${fNum} \u5C42`);
          let raw = await sendTrialOp({ op: "tower_fight" }), rewards = raw.rewards ? {
            ...raw.rewards,
            bonusCards: (raw.rewards.bonusCards || []).map((bc) => ({
              ...bc,
              card: bc.card || engine.cardById[bc.cardId]
            })).filter((bc) => bc.card)
          } : null;
          res = { ...raw, rewards };
        } else
          res = engine.fightTowerFloor();
        trackGameEvent("trial_battle", { mode: res.enemy?.isAbyss ? "abyss" : "tower", won: !!res.battle?.won }), toastNewBadges(res.newBadges), openBattleModal({
          title: `\u{1F5FC} ${res.enemy.name}`,
          enemyName: res.enemy.shortName || res.enemy.name,
          battle: res.battle,
          rewards: res.rewards,
          isTower: !0,
          towerChoicesPending: !!res.pendingChoices?.length
        }), renderTrialsView(), updateLiveMetrics();
      } catch (err) {
        isServerAuthMode() && document.getElementById("detailOverlay")?.classList.add("hidden"), toast(err.message, "warn");
      }
    }));
    let btnRerollBuff = document.getElementById("btnRerollTowerBuff");
    btnRerollBuff && (btnRerollBuff.onclick = (e) => withBusyButton(e.currentTarget, async () => {
      try {
        let res = isServerAuthMode() ? await sendTrialOp({ op: "tower_reroll" }) : engine.rerollTowerBuffChoices();
        sfx.click(), toast(`\u5DF2\u5237\u65B0\u7A81\u53D8\u5019\u9009\uFF08\u5269\u4F59 ${res.rerollsLeft} \u6B21\uFF09`, ""), renderTrialsView();
      } catch (err) {
        toast(err.message, "warn");
      }
    })), main.querySelectorAll("[data-pick-buff]").forEach((btn) => {
      btn.onclick = () => withBusyButton(btn, async () => {
        try {
          let buffId = btn.dataset.pickBuff, res = isServerAuthMode() ? await sendTrialOp({ op: "tower_buff", buffId }) : engine.chooseTowerBuff(buffId);
          sfx.milestone(), toast(`\u5DF2\u9009\u62E9\u7A81\u53D8\u300C${res.buff.name}\u300D\uFF01`, "good"), renderTrialsView(), updateLiveMetrics();
        } catch (err) {
          toast(err.message, "warn");
        }
      });
    }), main.querySelectorAll("[data-pick-daily]").forEach((btn) => {
      btn.onclick = () => {
        let id = btn.dataset.pickDaily, idx = ui.dailySquad.indexOf(id);
        if (idx >= 0) {
          ui.dailySquad.splice(idx, 1), btn.classList.remove("selected");
          let mark = btn.querySelector(":scope > span.mono");
          mark && (mark.textContent = "\uFF0B", mark.style.color = "var(--text-mute)");
        } else if (ui.dailySquad.length < MAX_SQUAD_SIZE) {
          ui.dailySquad.push(id), btn.classList.add("selected");
          let mark = btn.querySelector(":scope > span.mono");
          mark && (mark.textContent = "\u2713", mark.style.color = "var(--good)");
        } else {
          toast(`\u6BCF\u65E5\u5C0F\u961F\u6700\u591A\u7F16\u5165 ${MAX_SQUAD_SIZE} \u5F20\u5361\u724C`, "warn");
          return;
        }
        let lbl = document.getElementById("dailySquadCountLabel");
        lbl && setTextIfChanged(lbl, locText(`\u5F53\u65E5\u516C\u5E73\u8BD5\u70BC\u5361\u6C60\uFF08\u70B9\u51FB\u9009\u62E9 5 \u5F20\u51FA\u6218\uFF1A${ui.dailySquad.length}/5\uFF09`));
        let empty = ui.dailySquad.length === 0, b1 = document.getElementById("btnPlayDailyBoss"), b2 = document.getElementById("btnPlayDailyTower");
        b1 && b1.disabled !== empty && (b1.disabled = empty), b2 && b2.disabled !== empty && (b2.disabled = empty);
      };
    });
    let btnDailyAuto = document.getElementById("btnDailyAutoPick");
    btnDailyAuto && (btnDailyAuto.onclick = () => {
      let { challenge: ch } = engine.getDailyChallengeStatus(), counters = ch.pool.filter((c) => c.aff.some((a) => ch.boss.counterAffs.includes(a))), rest = ch.pool.filter((c) => !counters.includes(c));
      ui.dailySquad = [...counters, ...rest].slice(0, MAX_SQUAD_SIZE).map((c) => c.id), sfx.click(), renderTrialsView();
    });
    let btnRefGb = document.getElementById("btnRefreshGlobalBoard");
    btnRefGb && (btnRefGb.onclick = () => {
      sfx.click();
      let { challenge: ch } = engine.getDailyChallengeStatus();
      refreshGlobalDailyBoard(ch.dateKey);
    });
    let submitCurrentDailyToCloud = async () => {
      if (!hasGfs()) return;
      let { challenge: ch, record: rec } = engine.getDailyChallengeStatus();
      if (!rec || (rec.bestTotal || 0) <= 0) return;
      let bossSq = rec.bossSquad?.length ? rec.bossSquad : ui.dailySquad || [], towerSq = rec.towerSquad?.length ? rec.towerSquad : ui.dailySquad || [], eqBadge = engine.state.equippedBadge && ACHIEVEMENT_BY_ID[engine.state.equippedBadge]?.icon || "", pMeta = getPlayerMeta();
      await syncNickname(pMeta.playerName);
      let out = await submitGlobalDailyScore({
        dateKey: ch.dateKey,
        bossSquad: rec.bossBest > 0 ? bossSq : [],
        towerSquad: rec.towerBest > 0 ? towerSq : [],
        bossScore: rec.bossBest || 0,
        towerScore: rec.towerBest || 0,
        grade: getScoreGrade(rec.bestTotal || 0).grade,
        badge: eqBadge,
        avatar: pMeta.avatar || "\u{1F464}"
      });
      out.ok && (toast(`\u{1F310} \u5DF2\u901A\u8FC7\u670D\u52A1\u7AEF\u91CD\u653E\u9A8C\u5206\uFF0C\u5168\u670D\u6392\u540D #${out.rank ?? "-"}\uFF08${out.best} \u5206\uFF09`, "good"), refreshGlobalDailyBoard(ch.dateKey));
    }, btnDailyBoss = document.getElementById("btnPlayDailyBoss");
    btnDailyBoss && (btnDailyBoss.onclick = (e) => withBusyButton(e.currentTarget, async () => {
      try {
        isServerAuthMode() && openBattleLoadingModal("\u{1F3C6} \u6311\u6218\u6BCF\u65E5 Boss");
        let res = isServerAuthMode() ? await sendDailyOp({ op: "daily_boss", squadIds: [...ui.dailySquad] }) : engine.playDailyBoss(ui.dailySquad, getPlayerMeta());
        trackGameEvent("trial_battle", { mode: "daily_boss", won: !!res.battle?.won }), toastNewBadges(res.newBadges), openBattleModal({
          title: `\u{1F3C6} ${res.challenge.boss.name}\uFF08\u5F97\u5206 ${res.score}\uFF09`,
          enemyName: res.challenge.boss.shortName,
          battle: res.battle,
          rewards: res.rewards,
          isTower: !1,
          scoreSummary: `\u6BCF\u65E5 Boss \u5F97\u5206\uFF1A${res.score}\uFF08${getScoreGrade(res.score).grade}\uFF09`
        }), submitCurrentDailyToCloud(), isServerAuthMode() || maybeCloudSave(!0), renderTrialsView(), updateLiveMetrics();
      } catch (err) {
        isServerAuthMode() && document.getElementById("detailOverlay")?.classList.add("hidden"), toast(err.message, "warn");
      }
    }));
    let btnDailyTower = document.getElementById("btnPlayDailyTower");
    btnDailyTower && (btnDailyTower.onclick = (e) => withBusyButton(e.currentTarget, async () => {
      try {
        isServerAuthMode() && openBattleLoadingModal("\u{1F5FC} \u6BCF\u65E5 3 \u5C42\u901F\u901A\u5854");
        let res = isServerAuthMode() ? await sendDailyOp({ op: "daily_tower", squadIds: [...ui.dailySquad] }) : engine.playDailyTower(ui.dailySquad, getPlayerMeta());
        trackGameEvent("trial_battle", { mode: "daily_tower", won: !!res.wonAll }), toastNewBadges(res.newBadges);
        let lastFloor = res.floorResults[res.floorResults.length - 1], mergedLog = [];
        for (let fr of res.floorResults) {
          mergedLog.push({ round: `F${fr.enemy.floor}`, text: `=== ${fr.enemy.name}\uFF08\u5C42\u5206 ${fr.floorScore}\uFF09===`, tone: "info", teamHpPct: 100, enemyHpPct: 100 });
          for (let l of fr.battle.log) mergedLog.push(l);
        }
        openBattleModal({
          title: `\u{1F5FC} \u6BCF\u65E5\u901F\u901A\u5854\uFF08${res.clearedFloors}/3 \u5C42 \xB7 \u5F97\u5206 ${res.score}\uFF09`,
          enemyName: lastFloor?.enemy?.shortName || "\u6BCF\u65E5\u901F\u901A\u5854",
          battle: { won: res.wonAll, log: mergedLog },
          rewards: res.rewards,
          isTower: !1,
          scoreSummary: `\u901F\u901A\u5854\u6298\u7B97\u5F97\u5206\uFF1A${res.score}\uFF08\u5DF2\u901A\u5173 ${res.clearedFloors}/3 \u5C42\uFF09`
        }), submitCurrentDailyToCloud(), isServerAuthMode() || maybeCloudSave(!0), renderTrialsView(), updateLiveMetrics();
      } catch (err) {
        isServerAuthMode() && document.getElementById("detailOverlay")?.classList.add("hidden"), toast(err.message, "warn");
      }
    }));
    let btnCopyRec = document.getElementById("btnCopyReceipt");
    btnCopyRec && (btnCopyRec.onclick = async () => {
      try {
        let code = engine.getMyDailyReceipt(getPlayerMeta());
        try {
          await navigator.clipboard.writeText(code), toast("EVO2-SCORE- \u6218\u7EE9\u7801\u5DF2\u590D\u5236\uFF01\u53D1\u7ED9\u597D\u53CB\u5373\u53EF\u91CD\u653E\u9A8C\u5206 PK", "good");
        } catch {
          prompt("\u590D\u5236\u4F60\u7684\u6BCF\u65E5\u6218\u7EE9\u7801\uFF1A", code);
        }
      } catch (err) {
        toast(err.message, "warn");
      }
    });
    let btnImpRec = document.getElementById("btnImportReceipt");
    btnImpRec && (btnImpRec.onclick = () => {
      let code = document.getElementById("inpFriendReceipt")?.value || "";
      try {
        let entry = engine.importFriendScoreReceipt(code);
        sfx.milestone(), toast(`\u9A8C\u5206\u901A\u8FC7\uFF01\u5DF2\u5BFC\u5165\u300C${entry.playerName}\u300D\u6218\u7EE9\uFF08\u603B\u5206 ${entry.totalScore}\uFF09`, "good"), renderTrialsView();
      } catch (err) {
        toast(err.message, "warn");
      }
    }), main.querySelectorAll("[data-equip-badge]").forEach((btn) => {
      btn.onclick = () => {
        let id = btn.dataset.equipBadge || null, prevBadge = engine.state.equippedBadge || null;
        try {
          let b = engine.equipBadge(id);
          sfx.click(), syncAccountButton(), toast(b ? `\u5DF2\u5728\u9876\u680F\u4F69\u6234\u5FBD\u7AE0\u300C${b.icon} ${b.title}\u300D` : "\u5DF2\u53D6\u6D88\u4F69\u6234\u5FBD\u7AE0", "good"), renderTrialsView(), isServerAuthMode() && sendTrialOp({ op: "equip_badge", badgeId: id }).catch((err) => {
            engine && (engine.state.equippedBadge = prevBadge), syncAccountButton(), ui.tab === "trials" && renderTrialsView(), toast(err.message, "warn");
          });
        } catch (err) {
          toast(err.message, "warn");
        }
      };
    }), main.querySelectorAll("[data-claim-badge-ms]").forEach((btn) => {
      btn.onclick = () => withBusyButton(btn, async () => {
        try {
          let def;
          if (isServerAuthMode()) {
            let count = Number(btn.dataset.claimBadgeMs), raw = await sendTrialOp({ op: "claim_badge_tier", count }), metaDef = BADGE_MILESTONE_REWARDS.find((m) => m.count === (raw?.def?.count ?? count));
            def = { ...raw?.def || {}, label: metaDef?.label || raw?.def?.label || `${count} \u679A` };
          } else
            def = engine.claimBadgeMilestone(btn.dataset.claimBadgeMs);
          sfx.milestone(), toast(`\u5DF2\u9886\u53D6\u5FBD\u7AE0\u91CC\u7A0B\u7891\u5956\u52B1\uFF1A${def.label}`, "gold"), renderTrialsView(), updateLiveMetrics();
        } catch (err) {
          toast(err.message, "warn");
        }
      });
    });
  }
  function openSquadPickerModal() {
    let overlay = document.getElementById("detailOverlay"), box = document.getElementById("detailModal");
    box.className = "picker-modal", box.style.maxWidth = "", box.style.width = "";
    let picked = [...engine.state.squad || []], renderBody = () => {
      let pool = engine.data.cards.filter((c) => engine.getTotalCopies(c.id) > 0).map((c) => ({ card: c, st: computeCardCombatStats(c, engine) })).sort((a, b) => b.st.power - a.st.power);
      box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
        <div>
          <h3 style="margin:0">\u7F16\u7EC4\u8BD5\u70BC\u5C0F\u961F\uFF08${picked.length}/${MAX_SQUAD_SIZE}\uFF09</h3>
          <div class="muted" style="font-size:12px">\u70B9\u51FB\u9009\u5165\u6216\u79FB\u51FA\uFF1B\u540C\u8C31\u7CFB \u22652 \u5F20\u6FC0\u6D3B\u5C0F\u961F\u6218\u6597\u7F81\u7ECA\uFF08\u4E0D\u4F1A\u5F71\u54CD\u751F\u6001\u76D8\u4EA7\u51FA\u4E0E\u6D3E\u9063\uFF09</div>
        </div>
        <button class="ghost" id="btnClosePicker">\u2715</button>
      </div>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
        <button class="good" id="btnSaveSquad">\u4FDD\u5B58\u5C0F\u961F</button>
        <button id="btnPickerAutoSquad">\u667A\u80FD\u63A8\u8350</button>
        <button class="ghost" id="btnPickerClearSquad">\u6E05\u7A7A</button>
      </div>
      <div class="picker-grid">
        ${pool.length ? pool.map(({ card: c, st }) => `
            <button class="picker-item ${picked.includes(c.id) ? "selected" : ""}" style="--rc:${c.color}" data-pick-sq="${c.id}">
              <div style="display:flex;align-items:center;gap:8px;min-width:0">
                ${isTextMode2() ? "" : `<div class="picker-thumb">${imgTag(c)}</div>`}
                <div style="min-width:0">
                  <div style="font-weight:700;font-size:13px">${escapeHtml(c.zh)} <span class="badge rarity" style="--rc:${c.color}">${c.rarity}</span></div>
                  <div class="muted" style="font-size:11px">${c.affZh.join("/")} \xB7 ${st.roleTag} \xB7 \u2764${st.hp} \u2694${st.atk}</div>
                </div>
              </div>
              <span class="mono" style="font-size:11px;color:var(--gold);flex-shrink:0">${st.power}</span>
            </button>
          `).join("") : '<div class="muted">\u5C1A\u672A\u6301\u6709\u4EFB\u4F55\u5361\u724C\uFF0C\u5148\u53BB\u5F00\u514D\u8D39\u5361\u5305\u5427\uFF01</div>'}
      </div>
    `, document.getElementById("btnClosePicker").onclick = () => overlay.classList.add("hidden"), document.getElementById("btnPickerClearSquad").onclick = () => {
        picked.length = 0, renderBody();
      }, document.getElementById("btnPickerAutoSquad").onclick = () => {
        let auto = engine.autoBuildSquad();
        picked.length = 0, picked.push(...auto), renderBody();
      }, document.getElementById("btnSaveSquad").onclick = () => {
        try {
          engine.setSquad(picked), isServerAuthMode() && queueOptimisticSquad(), sfx.click(), overlay.classList.add("hidden"), renderTrialsView();
        } catch (err) {
          toast(err.message, "warn");
        }
      }, box.querySelectorAll("[data-pick-sq]").forEach((btn) => {
        btn.onclick = () => {
          let id = btn.dataset.pickSq, idx = picked.indexOf(id);
          idx >= 0 ? picked.splice(idx, 1) : picked.length < MAX_SQUAD_SIZE ? picked.push(id) : toast(`\u5C0F\u961F\u6700\u591A\u7F16\u5165 ${MAX_SQUAD_SIZE} \u5F20\u5361\u724C`, "warn"), renderBody();
        };
      });
    };
    renderBody(), overlay.classList.remove("hidden");
  }
  function openBattleLoadingModal(title) {
    stopBattleReplay();
    let overlay = document.getElementById("detailOverlay"), box = document.getElementById("detailModal");
    if (!overlay || !box) return;
    box.className = "battle-modal", box.style.maxWidth = "", box.style.width = "", box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
      <h3 style="margin:0">${escapeHtml(title)}</h3>
      <button class="ghost" id="btnCloseBattleLoading">\u2715</button>
    </div>
    <div style="padding:46px 16px;text-align:center">
      <div class="btn-busy" style="display:inline-block;padding:10px 18px;font-weight:700;border-radius:10px;border:1px solid var(--border)">\u2694\uFE0F \u6B63\u5728\u63A5\u5165\u670D\u52A1\u7AEF\u6F14\u7B97\u6218\u62A5\u2026</div>
    </div>
  `;
    let btn = document.getElementById("btnCloseBattleLoading");
    btn && (btn.onclick = () => overlay.classList.add("hidden")), overlay.classList.remove("hidden");
  }
  function openBattleModal({ title, enemyName, battle, rewards, isTower, towerChoicesPending = !1, scoreSummary = "" }) {
    stopBattleReplay();
    let overlay = document.getElementById("detailOverlay"), box = document.getElementById("detailModal");
    box.className = "battle-modal", box.style.maxWidth = "", box.style.width = "";
    let textOnly = isTextMode2(), replaySpeed = ui.battleSpeed, instantStart = textOnly || replaySpeed === 0, cursor = instantStart ? battle.log.length : 1, rewardLines = [];
    if (scoreSummary && rewardLines.push(`<div><b>\u{1F3C6} \u6311\u6218\u7ED3\u7B97\uFF1A</b><span style="color:var(--gold);font-weight:800">${escapeHtml(scoreSummary)}</span></div>`), rewards?.relic && rewardLines.push(`<div><b>\u{1F3C6} \u89E3\u9501\u6C38\u4E45\u57FA\u56E0\u9057\u7269\uFF1A</b><span style="color:var(--gold);font-weight:800">${rewards.relic.icon} ${escapeHtml(rewards.relic.name)}\uFF08${escapeHtml(rewards.relic.summary)}\uFF09</span></div>`), rewards?.res && Object.keys(rewards.res).length && rewardLines.push(`<div><b>\u8D44\u6E90\u5956\u52B1${rewards.reducedSweep ? "\uFF0820%\u9012\u51CF\uFF09" : ""}\uFF1A</b><span class="mono" style="color:var(--good)">${formatRewardText(rewards.res)}</span></div>`), rewards?.mutagens && Object.keys(rewards.mutagens).length && rewardLines.push(`<div><b>\u5B9A\u5411\u8BF1\u53D8\u5242\uFF1A</b>${formatMutagenSummary(rewards.mutagens)}</div>`), rewards?.bonusCards?.length) {
      let cList = rewards.bonusCards.map((bc) => `${bc.card.zh}${bc.variant === "shiny" ? "(\u2728\u95EA\u5149)" : ""}${bc.isNew ? "[NEW]" : ""}`).join("\u3001");
      rewardLines.push(`<div><b>\u{1F9EC} \u4EB2\u4EE3\u7269\u79CD\u6389\u843D\uFF1A</b><span style="color:var(--accent)">${escapeHtml(cList)}</span></div>`);
    }
    rewards?.ticketPackId && rewardLines.push(`<div><b>\u5361\u5305\u5238\u5956\u52B1\uFF1A</b>\u{1F39F}\uFE0F ${engine.packById[rewards.ticketPackId]?.zh || rewards.ticketPackId} \u514D\u8D39\u5238 \xD71</div>`), rewards?.practiceOnly ? rewardLines.push('<div class="muted">\u4ECA\u65E5\u8BE5 Boss \u5956\u52B1\u626B\u8361\u6B21\u6570\u5DF2\u7528\u5B8C\uFF0C\u672C\u6B21\u4E3A\u514D\u8D39\u7EC3\u4E60\u6311\u6218\u3002</div>') : rewards?.alreadyClaimedToday && rewardLines.push('<div class="muted">\u4ECA\u65E5\u5DF2\u9886\u53D6\u8FC7\u8BE5\u5956\u52B1\uFF0C\u672C\u6B21\u6210\u7EE9\u4ECD\u8BA1\u5165\u6700\u9AD8\u5206 / \u6392\u884C\u699C / \u6210\u5C31\u5224\u5B9A\u3002</div>');
    let renderInner = () => {
      let visible = battle.log.slice(0, cursor), lastEntry = visible[visible.length - 1] || { teamHpPct: 100, enemyHpPct: 100 }, finished = cursor >= battle.log.length;
      box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <h3 style="margin:0">${escapeHtml(title)}</h3>
          ${finished ? `<span class="badge" style="background:${battle.won ? "var(--good)" : "var(--danger)"};color:#0b0e14">${battle.won ? "\u6218\u6597\u80DC\u5229" : "\u6311\u6218\u5931\u5229"}</span>` : '<span class="badge">\u56DE\u653E\u4E2D\u2026</span>'}
        </div>
        <div style="display:flex;gap:6px;align-items:center">
          ${!textOnly && !finished ? `
            <button class="pill ${replaySpeed === 1 ? "active" : ""}" id="btnSpd1">1\xD7</button>
            <button class="pill ${replaySpeed === 2 ? "active" : ""}" id="btnSpd2">2\xD7</button>
            <button class="pill ${replaySpeed === 4 ? "active" : ""}" id="btnSpd4">4\xD7</button>
            <button class="pill ${replaySpeed === 0 ? "active" : ""}" id="btnSpdInstant">\u77AC\u95F4</button>
          ` : ""}
          <button class="ghost" id="btnCloseBattle">\u2715</button>
        </div>
      </div>

      <div class="battle-arena">
        <div class="battle-side">
          <div style="display:flex;justify-content:space-between;font-size:12px"><b>\u6211\u65B9\u8BD5\u70BC\u5C0F\u961F</b><span class="mono">${lastEntry.teamHpPct}%</span></div>
          <div class="hp-bar"><i style="width:${lastEntry.teamHpPct}%"></i></div>
        </div>
        <span class="muted mono" style="font-weight:800;font-size:12px">VS</span>
        <div class="battle-side">
          <div style="display:flex;justify-content:space-between;font-size:12px"><b>${escapeHtml(enemyName)}</b><span class="mono">${lastEntry.enemyHpPct}%</span></div>
          <div class="hp-bar enemy"><i style="width:${lastEntry.enemyHpPct}%"></i></div>
        </div>
      </div>

      <div class="battle-log" id="battleLogBox">
        ${visible.map((l) => `<div class="battle-log-line ${l.tone}">[R${l.round}] ${escapeHtml(l.text)}</div>`).join("")}
      </div>

      ${finished && rewardLines.length ? `
        <div class="battle-rewards-box ${rewards?.relic ? "relic-drop" : ""}">
          ${rewardLines.join("")}
        </div>
      ` : ""}

      <div style="display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap">
        <button class="${battle.won && isTower && towerChoicesPending ? "gold" : "primary"}" id="btnOkBattle">
          ${finished ? battle.won && isTower && towerChoicesPending ? "\u53BB\u9009\u62E9 3 \u9009 1 \u7A81\u53D8" : "\u5173\u95ED\u6218\u62A5" : "\u8DF3\u8FC7\u5E76\u7ED3\u7B97"}
        </button>
      </div>
    `;
      let logBox = document.getElementById("battleLogBox");
      logBox && (logBox.scrollTop = logBox.scrollHeight), document.getElementById("btnCloseBattle").onclick = () => {
        stopBattleReplay(), overlay.classList.add("hidden");
      }, document.getElementById("btnOkBattle").onclick = () => {
        finished ? (stopBattleReplay(), overlay.classList.add("hidden")) : (stopBattleReplay(), cursor = battle.log.length, renderInner(), battle.won && !textOnly && triggerVictoryFx());
      };
      let b1 = document.getElementById("btnSpd1");
      b1 && (b1.onclick = () => {
        replaySpeed = 1, setBattleSpeed(1), scheduleNext(), renderInner();
      });
      let b2 = document.getElementById("btnSpd2");
      b2 && (b2.onclick = () => {
        replaySpeed = 2, setBattleSpeed(2), scheduleNext(), renderInner();
      });
      let b4 = document.getElementById("btnSpd4");
      b4 && (b4.onclick = () => {
        replaySpeed = 4, setBattleSpeed(4), scheduleNext(), renderInner();
      });
      let bi = document.getElementById("btnSpdInstant");
      bi && (bi.onclick = () => {
        stopBattleReplay(), replaySpeed = 0, setBattleSpeed(0), cursor = battle.log.length, renderInner(), battle.won && !textOnly && triggerVictoryFx();
      });
    }, triggerVictoryFx = () => {
      sfx.milestone(), (rewards?.relic || isTower && towerChoicesPending) && celebrateRarePull(box, {
        stage: rewards?.relic ? 7 : 4,
        variant: rewards?.relic ? "primal" : "shiny",
        color: "#fbbf24",
        onBurst: () => sfx.firework(rewards?.relic ? 1.2 : 0.85)
      });
    }, scheduleNext = () => {
      stopBattleReplay(), !(textOnly || replaySpeed === 0 || cursor >= battle.log.length) && (battleReplayTimer = setTimeout(() => {
        cursor = Math.min(battle.log.length, cursor + 1), renderInner(), cursor >= battle.log.length ? battle.won && triggerVictoryFx() : scheduleNext();
      }, replaySpeed === 4 ? 45 : replaySpeed === 2 ? 120 : 280));
    };
    overlay.classList.remove("hidden"), renderInner(), instantStart ? battle.won && !textOnly ? triggerVictoryFx() : battle.won && sfx.milestone() : scheduleNext();
  }
  function getGuidePageHref() {
    return location.hostname === "127.0.0.1" || location.hostname === "localhost" ? "preview.html" : getLang() === "zh" ? "/zh/guide" : "/guide";
  }
  function syncTutorialBadgeAndDock() {
    if (!engine) return;
    let lang = getLang(), sum = getTutorialSummary(engine, lang), badge = document.getElementById("badgeTut");
    badge && (badge.textContent = sum.claimableCount > 0 ? String(sum.claimableCount) : "", badge.classList.toggle("hidden", sum.claimableCount === 0));
    let key = `${ui.tab}|${lang}|${sum.claimedCount}|${sum.claimableCount}|${sum.activeStep?.id || ""}|${sum.activeStep?.done ? 1 : 0}|${sum.activeStep?.progressText || ""}|${sum.minimized ? 1 : 0}|${sum.dismissed ? 1 : 0}`;
    key !== ui.lastTutKey && (ui.lastTutKey = key, refreshTutorialDock());
  }
  function executeTutorialStepAction(stepId) {
    let step = TUTORIAL_STEPS.find((s) => s.id === stepId);
    if (step) {
      if (sfx.click(), ui.tutorialModal.open && closeTutorialModal(), step.actionType === "free_soup" && engine.getFreePackCooldownMs("soup") === 0) {
        ui.tab !== "packs" && switchTab("packs"), startPackOpening("soup", { useFree: !0, count: 1 });
        return;
      }
      ui.tab !== step.targetTab && switchTab(step.targetTab), requestAnimationFrame(() => {
        setTimeout(() => spotlightElement(step.spotlight), 60);
      });
    }
  }
  async function handleClaimTutorialStep(stepId, sourceEl = null) {
    let lang = getLang(), isEn = lang === "en";
    if (isServerAuthMode()) {
      try {
        let res = engine.claimTutorialStep(stepId);
        sfx.milestone(), sourceEl && !isTextMode2() && burstElement(sourceEl, { color: ["#fbbf24", "#34d399", "#38bdf8", "#fde68a", "#ffffff"], count: 32, speed: 5.2 });
        let rText = formatTutorialReward(res.reward, lang);
        toast(isEn ? `Guide reward claimed: ${rText}` : `\u5DF2\u9886\u53D6\u5F15\u5BFC\u5956\u52B1\uFF1A${rText}`, "gold"), res.allClaimed && toast(isEn ? "\u{1F389} Tutorial complete! Enjoy evolving toward Singularity!" : "\u{1F389} \u606D\u559C\u5B8C\u6210\u5168\u90E8 8 \u6B65\u65B0\u624B\u5F15\u5BFC\uFF01\u7EE7\u7EED\u5411\u5947\u70B9\u8FDB\u5316\u5427\uFF01", "good"), ui.lastTutKey = "", ui.tutorialModal.open && renderTutorialModal(), ui.tab === "packs" || ui.tab === "eco" ? renderCurrentTab() : (refreshTutorialDock(), refreshTabTip()), updateLiveMetrics({ full: !0 }), sendMetaOp({ op: "claim_reward", kind: "tutorial", id: stepId }).then(() => {
          engine && updateLiveMetrics({ full: !1 });
        }).catch((err) => toast(err.message, "warn"));
      } catch (err) {
        toast(err.message, "warn");
      }
      return;
    }
    await withBusyButton(sourceEl, async () => {
      try {
        let res = engine.claimTutorialStep(stepId);
        sfx.milestone(), sourceEl && !isTextMode2() && burstElement(sourceEl, { color: ["#fbbf24", "#34d399", "#38bdf8", "#fde68a", "#ffffff"], count: 32, speed: 5.2 });
        let rText = formatTutorialReward(res.reward, lang);
        toast(isEn ? `Guide reward claimed: ${rText}` : `\u5DF2\u9886\u53D6\u5F15\u5BFC\u5956\u52B1\uFF1A${rText}`, "gold"), res.allClaimed && toast(isEn ? "\u{1F389} Tutorial complete! Enjoy evolving toward Singularity!" : "\u{1F389} \u606D\u559C\u5B8C\u6210\u5168\u90E8 8 \u6B65\u65B0\u624B\u5F15\u5BFC\uFF01\u7EE7\u7EED\u5411\u5947\u70B9\u8FDB\u5316\u5427\uFF01", "good"), ui.lastTutKey = "", ui.tutorialModal.open && renderTutorialModal(), ui.tab === "packs" || ui.tab === "eco" ? renderCurrentTab() : (refreshTutorialDock(), refreshTabTip()), updateLiveMetrics();
      } catch (err) {
        toast(err.message, "warn");
      }
    });
  }
  function bindTutorialActions(container) {
    container && (container.querySelectorAll("[data-tut-claim]").forEach((btn) => {
      btn.onclick = () => handleClaimTutorialStep(btn.dataset.tutClaim, btn);
    }), container.querySelectorAll("[data-tut-go]").forEach((btn) => {
      btn.onclick = () => executeTutorialStepAction(btn.dataset.tutGo);
    }), container.querySelectorAll("[data-tut-minimize]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), engine.setTutorialPref({ minimized: !0 }), isServerAuthMode() && queueServerPref({ minimized: !0 }), ui.lastTutKey = "", refreshTutorialDock();
      };
    }), container.querySelectorAll("[data-tut-expand]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), engine.setTutorialPref({ minimized: !1, dismissed: !1 }), isServerAuthMode() && queueServerPref({ minimized: !1, dismissed: !1 }), ui.lastTutKey = "", refreshTutorialDock();
      };
    }), container.querySelectorAll("[data-tut-open-modal]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), openTutorialModal(btn.dataset.tutOpenModal || "quests", 0);
      };
    }), container.querySelectorAll("[data-tut-toggle-tip]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click();
        let tab = btn.dataset.tutToggleTip, defaultOpen = !getTutorialSummary(engine, getLang()).allClaimed && tab !== "packs";
        engine.toggleTabTip(tab, defaultOpen);
        let nextVal = engine.state.tutorial?.collapsedTips?.[tab];
        isServerAuthMode() && (nextVal === "open" || nextVal === "closed") && queueServerPref({ tabTip: { [tab]: nextVal } }), refreshTabTip();
      };
    }));
  }
  function ensureTutorialHosts() {
    let main = document.getElementById("mainView");
    if (!main || !main.parentNode) return { dockHost: null, tipHost: null };
    let chrome = document.getElementById("tutChrome");
    chrome ? chrome.nextElementSibling !== main && main.parentNode.insertBefore(chrome, main) : (chrome = document.createElement("div"), chrome.id = "tutChrome", chrome.className = "tut-chrome", main.parentNode.insertBefore(chrome, main));
    let dockHost = document.getElementById("tutDockHost");
    dockHost ? dockHost.parentNode !== chrome && chrome.appendChild(dockHost) : (dockHost = document.createElement("div"), dockHost.id = "tutDockHost", chrome.appendChild(dockHost));
    let tipHost = document.getElementById("tutTipHost");
    return tipHost ? tipHost.parentNode !== chrome && chrome.appendChild(tipHost) : (tipHost = document.createElement("div"), tipHost.id = "tutTipHost", chrome.appendChild(tipHost)), { dockHost, tipHost };
  }
  function refreshTutorialDock() {
    let { dockHost } = ensureTutorialHosts();
    !dockHost || !engine || (dockHost.innerHTML = renderTutorialDockHtml(engine, getLang(), ui.tab), bindTutorialActions(dockHost));
  }
  function refreshTabTip() {
    let { tipHost } = ensureTutorialHosts();
    !tipHost || !engine || (tipHost.innerHTML = renderTabTipHtml(engine, getLang(), ui.tab), bindTutorialActions(tipHost));
  }
  function mountTutorialChrome() {
    ensureTutorialHosts(), ui.lastTutKey = "", refreshTutorialDock(), refreshTabTip(), syncTutorialBadgeAndDock();
  }
  function closeTutorialModal() {
    if (ui.tutorialModal.open) {
      ui.tutorialModal.open = !1;
      let wasSeen = !!engine?.state?.tutorial?.welcomeSeen;
      engine?.markTutorialWelcomeSeen?.(), !wasSeen && isServerAuthMode() && queueServerPref({ welcomeSeen: !0 });
    }
    let overlay = document.getElementById("detailOverlay");
    overlay && overlay.classList.add("hidden");
  }
  function openTutorialModal(tab = "quickstart", slide = 0) {
    stopBattleReplay(), ui.tutorialModal = { open: !0, tab, slide };
    let overlay = document.getElementById("detailOverlay");
    overlay && (overlay.classList.remove("hidden"), renderTutorialModal());
  }
  function renderTutorialModal() {
    let box = document.getElementById("detailModal");
    !box || !engine || (box.innerHTML = renderTutorialModalHtml(engine, getLang(), {
      tab: ui.tutorialModal.tab,
      slide: ui.tutorialModal.slide,
      guideHref: getGuidePageHref()
    }), box.querySelectorAll("[data-tut-close]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), closeTutorialModal();
      };
    }), box.querySelectorAll("[data-tut-tab]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), ui.tutorialModal.tab = btn.dataset.tutTab, renderTutorialModal();
      };
    }), box.querySelectorAll("[data-tut-slide]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), ui.tutorialModal.slide = Number(btn.dataset.tutSlide || 0), renderTutorialModal();
      };
    }), box.querySelectorAll("[data-tut-start]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click();
        let firstOpenFree = engine.getFreePackCooldownMs("soup") === 0 && (engine.state.stats?.packsOpened || 0) === 0;
        closeTutorialModal(), firstOpenFree ? (ui.tab !== "packs" && switchTab("packs"), startPackOpening("soup", { useFree: !0, count: 1 })) : (ui.tab !== "packs" && switchTab("packs"), requestAnimationFrame(() => setTimeout(() => spotlightElement('[data-buy-pack="soup"]'), 60)));
      };
    }), box.querySelectorAll("[data-tut-toggle-hide]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click();
        let nextMin = !engine.state.tutorial?.minimized;
        engine.setTutorialPref({ minimized: nextMin, dismissed: !1 }), isServerAuthMode() && queueServerPref({ minimized: nextMin, dismissed: !1 }), ui.lastTutKey = "", renderTutorialModal(), refreshTutorialDock();
      };
    }), box.querySelectorAll("[data-tut-restore]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), engine.setTutorialPref({ minimized: !1, dismissed: !1 }), isServerAuthMode() && queueServerPref({ minimized: !1, dismissed: !1 }), ui.lastTutKey = "", renderTutorialModal(), refreshTutorialDock();
      };
    }), bindTutorialActions(box));
  }
  function renderCurrentTab() {
    if (!engine) {
      renderAuthGateView();
      return;
    }
    ui.tab === "packs" ? renderPacksView() : ui.tab === "eco" ? renderEcoView() : ui.tab === "trials" ? renderTrialsView() : ui.tab === "roadmap" ? renderRoadmapView() : ui.tab === "evolve" ? renderEvolveView() : ui.tab === "codex" ? renderCodexView() : ui.tab === "stats" && renderStatsView(), mountTutorialChrome();
  }
  function switchTab(tab) {
    if (engine) {
      if (ui.tab = tab, tab === "roadmap") {
        let wasVisited = !!engine?.state?.tutorial?.roadmapVisited;
        engine?.markRoadmapVisited?.(), !wasVisited && isServerAuthMode() && queueServerPref({ roadmapVisited: !0 });
      } else if (tab === "eco") {
        let wasVisited = !!engine?.state?.tutorial?.ecoVisited;
        engine?.markEcoVisited?.(), !wasVisited && isServerAuthMode() && queueServerPref({ ecoVisited: !0 });
      }
      document.querySelectorAll(".nav-tab[data-tab]").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab)), renderCurrentTab(), updateLiveMetrics({ full: !0 });
    }
  }
  function bindHotkeys() {
    window.addEventListener("keydown", (e) => {
      let tag = (e.target?.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      let detailOverlay = document.getElementById("detailOverlay"), detailOpen = detailOverlay && !detailOverlay.classList.contains("hidden");
      if (!ui.confirmOpen) {
        if (e.key === "Escape") {
          if (detailOpen) {
            ui.tutorialModal.open ? closeTutorialModal() : (stopBattleReplay(), detailOverlay.classList.add("hidden"));
            return;
          }
          if (ui.stageSession) {
            let s = ui.stageSession;
            (s.type === "x10" || s.type === "evolve" && s.phase === "reveal" || s.type === "pack" && s.torn && s.flipped.every(Boolean)) && closeStage();
          }
          return;
        }
        if (e.key === " " && !detailOpen && ui.stageSession) {
          let s = ui.stageSession;
          if (s.type === "pack")
            if (e.preventDefault(), !s.torn)
              tearHandle?.triggerAutoTear();
            else if (!s.flipped.every(Boolean))
              triggerFlipAll();
            else {
              let again = getOpenAgainSpec(s.pack.id);
              again.canAgain && startPackOpening(s.pack.id, { useFree: again.useFree, useTicket: again.useTicket, count: 1 });
            }
        }
      }
    });
  }
  async function boot(embeddedCardsFallback = null) {
    if (!document.getElementById("mainView")) return;
    cardsData = await loadCardsData(embeddedCardsFallback), initI18n(cardsData), accountMgr = new AccountManager(), ensureAnnouncementDom(), attachCardTilt(document), bindHotkeys();
    let btnLang = document.getElementById("btnLang");
    btnLang && (btnLang.textContent = getLang() === "en" ? "\u{1F310} \u4E2D\u6587" : "\u{1F310} EN", btnLang.onclick = () => {
      let next = getLang() === "en" ? "zh" : "en";
      setLang(next);
      try {
        engine && engine.save();
      } catch {
      }
      let u = new URL(location.href);
      u.pathname === "/" || u.pathname === "/zh" ? (u.pathname = next === "zh" ? "/zh" : "/", u.searchParams.delete("lang")) : u.searchParams.set("lang", next), location.href = u.toString();
    });
    let btnSound = document.getElementById("btnSound"), syncSoundBtn = () => {
      btnSound && (btnSound.textContent = sfx.enabled ? "\u{1F50A} \u97F3\u6548" : "\u{1F507} \u9759\u97F3");
    };
    btnSound && (syncSoundBtn(), btnSound.onclick = () => {
      sfx.enabled = !sfx.enabled, engine && (engine.state.sound = sfx.enabled, isServerAuthMode() ? queueServerPref({ sound: sfx.enabled }) : engine.save()), syncSoundBtn(), sfx.enabled && sfx.click();
    });
    let btnTheme = document.getElementById("btnTheme");
    if (btnTheme) {
      let syncThemeBtn = () => {
        let isLight = document.documentElement.dataset.theme === "light";
        btnTheme.textContent = isLight ? "\u{1F319} \u6DF1\u8272" : "\u2600\uFE0F \u660E\u4EAE";
      };
      syncThemeBtn(), btnTheme.onclick = () => {
        let nextLight = document.documentElement.dataset.theme !== "light";
        nextLight ? document.documentElement.dataset.theme = "light" : delete document.documentElement.dataset.theme;
        try {
          localStorage.setItem(THEME_KEY, nextLight ? "light" : "dark");
        } catch {
        }
        syncThemeBtn(), sfx.click();
      };
    }
    let btnTextMode = document.getElementById("btnTextMode");
    if (btnTextMode) {
      let syncTextModeBtn = () => {
        btnTextMode.textContent = isTextMode2() ? "\u{1F3A8} \u5B8C\u6574\u7248" : "\u{1F4DD} \u7EAF\u6587\u5B57";
      };
      syncTextModeBtn(), btnTextMode.onclick = () => {
        let nextText = !isTextMode2();
        nextText ? document.documentElement.dataset.textMode = "1" : delete document.documentElement.dataset.textMode;
        try {
          localStorage.setItem(TEXT_MODE_KEY, nextText ? "1" : "0");
        } catch {
        }
        destroyTear(), nextText && clearAllFx(), syncTextModeBtn(), engine && ui.stageSession && (nextText && ui.stageSession.type === "pack" && (ui.stageSession.torn = !0, ui.stageSession.flipped = ui.stageSession.pulls.map(() => !0)), renderStageModal()), engine ? (renderCurrentTab(), updateLiveMetrics()) : (renderAnnouncementBar(), renderAuthGateView()), sfx.click(), toast(nextText ? "\u5DF2\u5207\u6362\u81F3\u7EAF\u6587\u5B57\u6781\u7B80\u6A21\u5F0F\uFF08\u4E0D\u52A0\u8F7D\u56FE\u7247\u4E0E\u7279\u6548\uFF09" : "\u5DF2\u5207\u56DE\u5B8C\u6574\u89C6\u89C9\u6A21\u5F0F", "");
      };
    }
    let btnTutorial = document.getElementById("btnTutorial");
    if (btnTutorial) {
      let badgeHtml = '<span class="tab-badge gold hidden" id="badgeTut"></span>';
      btnTutorial.innerHTML = `${getLang() === "en" ? "\u{1F4D6} Guide" : "\u{1F4D6} \u6559\u7A0B"} ${badgeHtml}`, btnTutorial.onclick = () => {
        engine && (sfx.click(), openTutorialModal((engine.state.stats?.packsOpened || 0) === 0 ? "quickstart" : "quests", 0));
      };
    }
    let btnAcc = document.getElementById("btnAccount");
    btnAcc && (btnAcc.onclick = () => {
      sfx.click(), openAccountModal();
    }), document.querySelectorAll(".nav-tab[data-tab]").forEach((btn) => {
      btn.onclick = () => {
        engine && (sfx.click(), switchTab(btn.dataset.tab));
      };
    });
    let detailOv = document.getElementById("detailOverlay");
    if (detailOv && (detailOv.onclick = (e) => {
      e.target.id === "detailOverlay" && (ui.tutorialModal.open ? closeTutorialModal() : (stopBattleReplay(), e.currentTarget.classList.add("hidden")));
    }), hasAccountCloud()) {
      accountMgr.purgeLegacyLocalSaves(), accountMgr.onSessionLost = ({ replaced, seasonReset }) => {
        let msg = seasonReset ? "S1 \u65B0\u8D5B\u5B63\u5DF2\u5F00\u542F\uFF0C\u8BF7\u5237\u65B0\u5E76\u91CD\u65B0\u767B\u5F55" : replaced ? "\u8BE5\u8D26\u53F7\u5DF2\u5728\u5176\u4ED6\u8BBE\u5907\u767B\u5F55\uFF0C\u5F53\u524D\u8BBE\u5907\u5DF2\u4E0B\u7EBF" : "\u767B\u5F55\u72B6\u6001\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u4E91\u7AEF\u8D26\u53F7";
        toast(msg, "warn"), exitToAuthGate(msg);
      };
      let [bootRes, gState] = await Promise.all([
        accountMgr.bootstrap().catch(() => ({ ok: !1 })),
        getGoogleAuthState().catch(() => ({ available: !1, member: null, loginUrl: "" }))
      ]);
      if (ui.announcement = bootRes?.announcement || null, ui.googleAuth = gState || { available: !1, member: null, loginUrl: "" }, renderAnnouncementBar(), gState?.member && accountMgr.isCloudLoggedIn()) {
        let pendingBind = !1;
        try {
          pendingBind = sessionStorage.getItem("evo_pending_google_bind") === "1";
        } catch {
        }
        if (pendingBind) {
          try {
            sessionStorage.removeItem("evo_pending_google_bind");
          } catch {
          }
          try {
            await accountMgr.bindGoogleAccount({ email: gState.member.email || "" }), toast("Google \u8D26\u53F7\u5DF2\u7ED1\u5B9A\uFF01\u73B0\u5728\u4E24\u79CD\u65B9\u5F0F\u5171\u4EAB\u540C\u4E00\u5957\u8FDB\u5EA6\u3002", "good");
          } catch (err) {
            toast(err.message, "warn");
          }
        }
      }
      let entered = !1;
      if (!accountMgr.isCloudLoggedIn() && gState?.member) {
        let skipAuto = !1;
        try {
          skipAuto = sessionStorage.getItem("evo_skip_auto_google") === "1";
        } catch {
        }
        if (!skipAuto)
          try {
            toast("Google \u8D26\u53F7\u5DF2\u6388\u6743\uFF01\u6B63\u5728\u81EA\u52A8\u540C\u6B65\u2026", "");
            let gr = await accountMgr.loginWithGoogle({
              name: gState.member.name || "",
              email: gState.member.email || ""
            });
            gr?.saveError === "save_corrupt" ? ui.gateAlert = "\u4E91\u7AEF\u5B58\u6863\u8BFB\u53D6\u5F02\u5E38\uFF0C\u8BF7\u7A0D\u540E\u5237\u65B0\u91CD\u8BD5\uFF08\u60A8\u7684\u5B58\u6863\u672A\u88AB\u8986\u76D6\uFF09" : (gr?.announcement && (ui.announcement = gr.announcement, renderAnnouncementBar()), enterGameSession({ cloudSave: gr.cloudSave || null, serverNow: gr.serverNow || Date.now() }), entered = !0);
          } catch (err) {
            ui.gateAlert = err.message || "Google \u767B\u5F55\u5931\u8D25";
          }
      }
      entered || (accountMgr.isCloudLoggedIn() && bootRes?.user ? bootRes?.saveError === "save_corrupt" ? (ui.gateAlert = "\u4E91\u7AEF\u5B58\u6863\u8BFB\u53D6\u5F02\u5E38\uFF0C\u8BF7\u7A0D\u540E\u5237\u65B0\u91CD\u8BD5\uFF08\u60A8\u7684\u5B58\u6863\u672A\u88AB\u8986\u76D6\uFF09", syncAccountButton(), renderAuthGateView()) : enterGameSession({ cloudSave: bootRes.cloudSave || null, serverNow: bootRes.serverNow || Date.now() }) : (bootRes?.sessionError === "season_mismatch" ? ui.gateAlert = "S1 \u65B0\u8D5B\u5B63\u5DF2\u5F00\u542F\uFF0C\u8BF7\u5237\u65B0\u5E76\u91CD\u65B0\u767B\u5F55" : bootRes?.sessionError === "session_replaced" && (ui.gateAlert = "\u8BE5\u8D26\u53F7\u5DF2\u5728\u5176\u4ED6\u8BBE\u5907\u767B\u5F55\uFF0C\u5F53\u524D\u8BBE\u5907\u5DF2\u4E0B\u7EBF"), syncAccountButton(), renderAuthGateView())), getLang() === "en" && startI18nObserver(document.body), trackGameEvent("game_loaded", { mode: isTextMode2() ? "text" : "visual", lang: getLang(), season: 1 });
      let hiddenLast = performance.now();
      document.addEventListener("visibilitychange", () => {
        if (engine)
          if (document.hidden)
            ui.hiddenAtMs = Date.now(), hiddenLast = performance.now(), isServerAuthMode() ? (flushPendingBatch().catch(() => {
            }), flushSquadPending().catch(() => {
            })) : maybeCloudSave(!0, { immediate: !0 }).catch(() => {
            });
          else {
            let now = performance.now(), dt = Math.min(Math.max(0, (now - hiddenLast) / 1e3), 3600);
            hiddenLast = now, dt > 0.5 && engine.tick(dt), updateLiveMetrics({ full: !0 });
            let awayMs = ui.hiddenAtMs ? Date.now() - ui.hiddenAtMs : 0;
            if (isServerAuthMode() && awayMs >= 45e3 && Date.now() - (ui.lastCloudPullMs || 0) >= 45e3)
              ui.lastCloudPullMs = Date.now(), sendCoreOp({ op: "sync" }).then(() => {
                engine && (buildResBar(), renderCurrentTab(), updateLiveMetrics({ full: !0 }));
              }).catch(() => {
              });
            else if (accountMgr?.isCloudLoggedIn() && awayMs >= 45e3 && Date.now() - (ui.lastCloudPullMs || 0) >= 45e3) {
              let localRev = Number(accountMgr.getCloudSyncMeta()?.rev) || 0;
              ui.lastCloudPullMs = Date.now(), accountMgr.pullSaveFromCloud().then((r) => {
                if (engine && r?.ok && r.cloudSave?.save && (Number(r.cloudSave.rev) || 0) > localRev)
                  try {
                    engine.importSave(JSON.stringify(r.cloudSave.save)), ui.lastCloudSaveSig = getCloudSaveSig(engine.state), buildResBar(), renderCurrentTab(), updateLiveMetrics({ full: !0 }), toast("\u2601\uFE0F \u5DF2\u81EA\u52A8\u540C\u6B65\u5176\u4ED6\u8BBE\u5907\u7684\u6700\u65B0\u4E91\u7AEF\u5B58\u6863", "good");
                  } catch {
                  }
              }).catch(() => {
              });
            } else accountMgr?.isCloudLoggedIn() && accountMgr.checkSession({ minIntervalMs: 1e4 }).catch(() => {
            });
          }
      });
      let flushOnExit = () => {
        engine && (isServerAuthMode() ? (flushPendingBatch().catch(() => {
        }), flushSquadPending().catch(() => {
        })) : maybeCloudSave(!0, { immediate: !0 }).catch(() => {
        }));
      };
      window.addEventListener("pagehide", flushOnExit), window.addEventListener("beforeunload", flushOnExit);
      return;
    }
    accountMgr.onSessionLost = ({ replaced }) => {
      ui.lastCloudSaveSig = null;
      try {
        syncAccountButton();
      } catch {
      }
      toast(replaced ? "\u8BE5\u8D26\u53F7\u5DF2\u5728\u5176\u4ED6\u8BBE\u5907\u767B\u5F55\uFF0C\u5F53\u524D\u8BBE\u5907\u5DF2\u4E0B\u7EBF\uFF08\u672C\u5730\u8FDB\u5EA6\u5DF2\u4FDD\u7559\uFF09" : "\u767B\u5F55\u72B6\u6001\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u4E91\u7AEF\u8D26\u53F7\uFF08\u672C\u5730\u8FDB\u5EA6\u5DF2\u5B89\u5168\u4FDD\u7559\uFF09", "warn"), setTimeout(() => {
        try {
          openAccountModal("login");
        } catch {
        }
      }, 0);
    }, engine = new GameEngine(cardsData, accountMgr.getActiveSaveKey());
    let urlRef = normalizeInviteCode(new URLSearchParams(location.search).get("ref"));
    if (urlRef && urlRef !== engine.state.referral.myCode && !engine.state.referral.claimedInviterCode && (ui.pendingRefCode = urlRef), hasGfs()) {
      let cloudData = await cloudLoad();
      if (cloudData && cloudData.res && cloudData.cards && saveProgressScore(cloudData) > saveProgressScore(engine.state))
        try {
          engine.importSave(JSON.stringify(cloudData)), toast("\u2601\uFE0F \u5DF2\u4ECE\u4E91\u7AEF\u540C\u6B65\u66F4\u9AD8\u8FDB\u5EA6\u7684\u5B58\u6863", "good");
        } catch {
        }
    }
    sfx.enabled = engine.state.sound !== !1, syncSoundBtn(), syncAccountButton(), buildResBar(), renderCurrentTab(), updateLiveMetrics(), getLang() === "en" && startI18nObserver(document.body), trackGameEvent("game_loaded", { mode: isTextMode2() ? "text" : "visual", lang: getLang() }), engine.offlineReport ? showOfflineModal(engine.offlineReport) : !engine.state.tutorial?.welcomeSeen && (engine.state.stats?.packsOpened || 0) === 0 && openTutorialModal("quickstart", 0), syncServerReferralOnBoot(urlRef).then(() => {
      engine && updateLiveMetrics(), engine && ui.tab === "packs" && renderPacksView();
    }).catch(() => {
    });
    let last = performance.now(), saveAcc = 0, cloudAcc = 0;
    ui.loopTimer = setInterval(() => {
      if (document.hidden || !engine) return;
      let now = performance.now(), dt = Math.min((now - last) / 1e3, 2);
      last = now, engine.tick(dt), updateLiveMetrics({ full: !1 }), saveAcc += dt, cloudAcc += dt, saveAcc >= 8 && (saveAcc = 0, engine.persist()), cloudAcc >= 30 && (cloudAcc = 0, maybeCloudSave(!1));
    }, 1e3), document.addEventListener("visibilitychange", () => {
      if (engine)
        if (document.hidden)
          ui.hiddenAtMs = Date.now(), engine.persist(), maybeCloudSave(!0, { immediate: !0 });
        else {
          let now = performance.now(), dt = Math.min(Math.max(0, (now - last) / 1e3), 3600);
          last = now, dt > 0.5 && engine.tick(dt), updateLiveMetrics({ full: !0 });
        }
    }), window.addEventListener("beforeunload", () => {
      engine && (engine.persist(), maybeCloudSave(!0, { immediate: !0 }));
    });
  }
  typeof document < "u" && document.getElementById("mainView") && !document.getElementById("evolveGameRoot") && !document.body.classList.contains("is-site-body") && !window.__EVOLVE_MANUAL_BOOT__ && boot().catch((err) => {
    let mv = document.getElementById("mainView");
    mv && (mv.innerHTML = `<div class="box danger">${escapeHtml(tr("\u52A0\u8F7D\u5931\u8D25"))}\uFF1A${escapeHtml(err.message)}</div>`);
  });

  // gefei/entry.js
  if (document.getElementById("evolveGameRoot")) {
    try {
      localStorage.getItem("evolve_cards_theme_v1") === "light" && (document.documentElement.dataset.theme = "light");
      let p = new URLSearchParams(location.search), m = p.get("mode"), t = p.get("text");
      (m === "text" || t === "1" || m !== "visual" && t !== "0" && localStorage.getItem("evolve_cards_text_mode_v1") === "1") && (document.documentElement.dataset.textMode = "1");
    } catch {
    }
    boot(cards_gefei_default).catch((err) => {
      let mv = document.getElementById("mainView");
      mv && (mv.innerHTML = `<div class="box danger">Failed to load game: ${String(err?.message || err)}</div>`);
    });
  } else
    document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", initSiteShell) : initSiteShell();
})();
