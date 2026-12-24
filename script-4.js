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
          let b = await sendMetaOp({ op: "referral_op", sub: "bind_invite", refCode: pendingRef });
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
        isServerAuthMode() ? await sendCoreOp({ op: "exp_op", sub: "refresh", free: refreshCd === 0 }) : engine.refreshOpenExpeditions(), sfx.click(), toast("\u672A\u5F00\u59CB\u7684\u59D4\u6258\u5DF2\u5237\u65B0\uFF01", "good"), renderEcoView(), updateLiveMetrics();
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
            let res = await sendCoreOp({ op: "exp_op", sub: "start", uid, cardIds: team });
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
            isServerAuthMode() ? await sendCoreOp({ op: "exp_op", sub: "recall", uid: b.dataset.recallExp }) : engine.recallExpedition(b.dataset.recallExp), sfx.click(), toast("\u5DF2\u53EC\u56DE\u59D4\u6258\uFF0C\u5361\u724C\u5DF2\u89E3\u9664\u9501\u5B9A", ""), renderEcoView(), updateLiveMetrics();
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
            let raw = await sendCoreOp({ op: "exp_op", sub: "claim", uid: b.dataset.claimExp });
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
          isServerAuthMode() ? await sendCoreOp({ op: "exp_op", sub: "start", uid, cardIds: [...picked] }) : engine.startExpedition(uid, picked), trackGameEvent("expedition_started", { kind: exp.kind }), sfx.click(), overlay.classList.add("hidden"), toast(`\u300C${exp.title}\u300D\u5DF2\u51FA\u53D1\uFF01`, "good"), renderEcoView(), updateLiveMetrics();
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
          isServerAuthMode() ? results = ((await sendCoreOp({ op: "claim_incubation", uid: btn.dataset.claimInc })).results || []).map((r) => ({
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
              let raw = await sendCoreOp({ op: "evolve", cardId: id, times: actualTimes, allowRare });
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
              let raw = await sendCoreOp({ op: "evolve", cardId: id, times: actualTimes, allowRare });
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
          let res = isServerAuthMode() ? await sendCoreOp({ op: "batch_recycle" }) : engine.batchRecycleSurplus();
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
          let raw = await sendCoreOp({ op: "recycle", cardId, count: 1, variant: "normal" });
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
          let sr = await sendMetaOp({ op: "referral_op", sub: "daily_share" });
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
          let b = await sendMetaOp({ op: "referral_op", sub: "bind_invite", refCode: clean });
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
            let sr = await sendMetaOp({ op: "referral_op", sub: "claim_tier", tier });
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
      <form id="accBindCredsForm" style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border)">
        <div style="font-weight:700;font-size:13px;margin-bottom:8px">\u8865\u5145\u8BBE\u7F6E\u7528\u6237\u540D\u4E0E\u5BC6\u7801\uFF08\u8D26\u53F7\u5BC6\u7801\u767B\u5F55\u4E92\u901A\uFF09</div>
        <div class="form-field"><label for="bindUser">\u7528\u6237\u540D\uFF083\u201316 \u4F4D\u5B57\u6BCD/\u6570\u5B57/\u4E0B\u5212\u7EBF/\u4E2D\u6587\uFF09</label><input class="form-input" id="bindUser" autocomplete="username" placeholder="\u8BBE\u7F6E\u767B\u5F55\u7528\u6237\u540D" required></div>
        <div class="form-field"><label for="bindPass">\u5BC6\u7801\uFF08\u81F3\u5C11 6 \u4F4D\uFF09</label><input class="form-input" id="bindPass" type="password" autocomplete="new-password" minlength="6" placeholder="\u8BBE\u7F6E\u767B\u5F55\u5BC6\u7801" required></div>
        <button class="primary" type="submit" style="width:100%">\u7ED1\u5B9A\u7528\u6237\u540D\u4E0E\u5BC6\u7801</button>
      </form>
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
            await accountMgr.bindGoogleAccount({ email: ui.googleAuth.member.email || "" }), toast("Google \u8D26\u53F7\u5DF2\u7ED1\u5B9A\uFF01\u73B0\u5728\u4E24\u79CD\u65B9\u5F0F\u5171\u4EAB\u540C\u4E00\u5957\u8FDB\u5EA6\u3002", "good"), openAccountModal();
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
