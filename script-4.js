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
  function handleClaimTutorialStep(stepId, sourceEl = null) {
    let lang = getLang(), isEn = lang === "en";
    try {
      let res = engine.claimTutorialStep(stepId);
      sfx.milestone(), sourceEl && !isTextMode2() && burstElement(sourceEl, { color: ["#fbbf24", "#34d399", "#38bdf8", "#fde68a", "#ffffff"], count: 32, speed: 5.2 });
      let rText = formatTutorialReward(res.reward, lang);
      toast(isEn ? `Guide reward claimed: ${rText}` : `\u5DF2\u9886\u53D6\u5F15\u5BFC\u5956\u52B1\uFF1A${rText}`, "gold"), res.allClaimed && toast(isEn ? "\u{1F389} Tutorial complete! Enjoy evolving toward Singularity!" : "\u{1F389} \u606D\u559C\u5B8C\u6210\u5168\u90E8 8 \u6B65\u65B0\u624B\u5F15\u5BFC\uFF01\u7EE7\u7EED\u5411\u5947\u70B9\u8FDB\u5316\u5427\uFF01", "good"), ui.lastTutKey = "", ui.tutorialModal.open && renderTutorialModal(), ui.tab === "packs" || ui.tab === "eco" ? renderCurrentTab() : (refreshTutorialDock(), refreshTabTip()), updateLiveMetrics();
    } catch (err) {
      toast(err.message, "warn");
    }
  }
  function bindTutorialActions(container) {
    container && (container.querySelectorAll("[data-tut-claim]").forEach((btn) => {
      btn.onclick = () => handleClaimTutorialStep(btn.dataset.tutClaim, btn);
    }), container.querySelectorAll("[data-tut-go]").forEach((btn) => {
      btn.onclick = () => executeTutorialStepAction(btn.dataset.tutGo);
    }), container.querySelectorAll("[data-tut-minimize]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), engine.setTutorialPref({ minimized: !0 }), ui.lastTutKey = "", refreshTutorialDock();
      };
    }), container.querySelectorAll("[data-tut-expand]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), engine.setTutorialPref({ minimized: !1, dismissed: !1 }), ui.lastTutKey = "", refreshTutorialDock();
      };
    }), container.querySelectorAll("[data-tut-open-modal]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), openTutorialModal(btn.dataset.tutOpenModal || "quests", 0);
      };
    }), container.querySelectorAll("[data-tut-toggle-tip]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click();
        let tab = btn.dataset.tutToggleTip, defaultOpen = !getTutorialSummary(engine, getLang()).allClaimed && tab !== "packs";
        engine.toggleTabTip(tab, defaultOpen), refreshTabTip();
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
    ui.tutorialModal.open && (ui.tutorialModal.open = !1, engine?.markTutorialWelcomeSeen?.());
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
        engine.setTutorialPref({ minimized: nextMin, dismissed: !1 }), ui.lastTutKey = "", renderTutorialModal(), refreshTutorialDock();
      };
    }), box.querySelectorAll("[data-tut-restore]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), engine.setTutorialPref({ minimized: !1, dismissed: !1 }), ui.lastTutKey = "", renderTutorialModal(), refreshTutorialDock();
      };
    }), bindTutorialActions(box));
  }
  function renderCurrentTab() {
    ui.tab === "packs" ? renderPacksView() : ui.tab === "eco" ? renderEcoView() : ui.tab === "trials" ? renderTrialsView() : ui.tab === "roadmap" ? renderRoadmapView() : ui.tab === "evolve" ? renderEvolveView() : ui.tab === "codex" ? renderCodexView() : ui.tab === "stats" && renderStatsView(), mountTutorialChrome();
  }
  function switchTab(tab) {
    ui.tab = tab, tab === "roadmap" ? engine?.markRoadmapVisited?.() : tab === "eco" && engine?.markEcoVisited?.(), document.querySelectorAll(".nav-tab[data-tab]").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab)), renderCurrentTab(), updateLiveMetrics({ full: !0 });
  }
  function bindHotkeys() {
    window.addEventListener("keydown", (e) => {
      let tag = (e.target?.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      let detailOverlay = document.getElementById("detailOverlay"), detailOpen = detailOverlay && !detailOverlay.classList.contains("hidden");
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
        s.type === "pack" && (e.preventDefault(), s.torn ? s.flipped.every(Boolean) ? engine.isPackUnlocked(s.pack.id) && engine.canAffordCost(s.pack.cost, 1) && startPackOpening(s.pack.id, { count: 1 }) : triggerFlipAll() : tearHandle?.triggerAutoTear());
      }
    });
  }
  async function boot(embeddedCardsFallback = null) {
    if (!document.getElementById("mainView")) return;
    cardsData = await loadCardsData(embeddedCardsFallback), initI18n(cardsData), accountMgr = new AccountManager(), engine = new GameEngine(cardsData, accountMgr.getActiveSaveKey());
    let urlRef = normalizeInviteCode(new URLSearchParams(location.search).get("ref"));
    if (urlRef && urlRef !== engine.state.referral.myCode && !engine.state.referral.claimedInviterCode && (ui.pendingRefCode = urlRef), hasGfs()) {
      let cloudData = await cloudLoad();
      if (cloudData && cloudData.res && cloudData.cards && saveProgressScore(cloudData) > saveProgressScore(engine.state))
        try {
          engine.importSave(JSON.stringify(cloudData)), toast("\u2601\uFE0F \u5DF2\u4ECE\u4E91\u7AEF\u540C\u6B65\u66F4\u9AD8\u8FDB\u5EA6\u7684\u5B58\u6863", "good");
        } catch {
        }
    }
    sfx.enabled = engine.state.sound !== !1, attachCardTilt(document), bindHotkeys();
    let btnLang = document.getElementById("btnLang");
    btnLang && (btnLang.textContent = getLang() === "en" ? "\u{1F310} \u4E2D\u6587" : "\u{1F310} EN", btnLang.onclick = () => {
      let next = getLang() === "en" ? "zh" : "en";
      setLang(next);
      try {
        engine?.save?.();
      } catch {
      }
      let u = new URL(location.href);
      u.pathname === "/" || u.pathname === "/zh" ? (u.pathname = next === "zh" ? "/zh" : "/", u.searchParams.delete("lang")) : u.searchParams.set("lang", next), location.href = u.toString();
    });
    let btnSound = document.getElementById("btnSound"), syncSoundBtn = () => {
      btnSound.textContent = sfx.enabled ? "\u{1F50A} \u97F3\u6548" : "\u{1F507} \u9759\u97F3";
    };
    syncSoundBtn(), btnSound.onclick = () => {
      sfx.enabled = !sfx.enabled, engine.state.sound = sfx.enabled, engine.save(), syncSoundBtn(), sfx.enabled && sfx.click();
    };
    let btnTheme = document.getElementById("btnTheme"), syncThemeBtn = () => {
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
    let btnTextMode = document.getElementById("btnTextMode"), syncTextModeBtn = () => {
      btnTextMode.textContent = isTextMode2() ? "\u{1F3A8} \u5B8C\u6574\u7248" : "\u{1F4DD} \u7EAF\u6587\u5B57";
    };
    syncTextModeBtn(), btnTextMode.onclick = () => {
      let nextText = !isTextMode2();
      nextText ? document.documentElement.dataset.textMode = "1" : delete document.documentElement.dataset.textMode;
      try {
        localStorage.setItem(TEXT_MODE_KEY, nextText ? "1" : "0");
      } catch {
      }
      destroyTear(), nextText && clearAllFx(), syncTextModeBtn(), ui.stageSession && (nextText && ui.stageSession.type === "pack" && (ui.stageSession.torn = !0, ui.stageSession.flipped = ui.stageSession.pulls.map(() => !0)), renderStageModal()), renderCurrentTab(), updateLiveMetrics(), sfx.click(), toast(nextText ? "\u5DF2\u5207\u6362\u81F3\u7EAF\u6587\u5B57\u6781\u7B80\u6A21\u5F0F\uFF08\u4E0D\u52A0\u8F7D\u56FE\u7247\u4E0E\u7279\u6548\uFF09" : "\u5DF2\u5207\u56DE\u5B8C\u6574\u89C6\u89C9\u6A21\u5F0F", "");
    };
    let btnTutorial = document.getElementById("btnTutorial");
    if (btnTutorial) {
      let badgeHtml = '<span class="tab-badge gold hidden" id="badgeTut"></span>';
      btnTutorial.innerHTML = `${getLang() === "en" ? "\u{1F4D6} Guide" : "\u{1F4D6} \u6559\u7A0B"} ${badgeHtml}`, btnTutorial.onclick = () => {
        sfx.click(), openTutorialModal((engine.state.stats?.packsOpened || 0) === 0 ? "quickstart" : "quests", 0);
      };
    }
    document.getElementById("btnAccount").onclick = () => {
      sfx.click(), openAccountModal();
    }, document.querySelectorAll(".nav-tab[data-tab]").forEach((btn) => {
      btn.onclick = () => {
        sfx.click(), switchTab(btn.dataset.tab);
      };
    }), document.getElementById("detailOverlay").onclick = (e) => {
      e.target.id === "detailOverlay" && (ui.tutorialModal.open ? closeTutorialModal() : (stopBattleReplay(), e.currentTarget.classList.add("hidden")));
    }, syncAccountButton(), buildResBar(), renderCurrentTab(), updateLiveMetrics(), getLang() === "en" && startI18nObserver(document.body), engine.offlineReport ? showOfflineModal(engine.offlineReport) : !engine.state.tutorial?.welcomeSeen && (engine.state.stats?.packsOpened || 0) === 0 && openTutorialModal("quickstart", 0), syncServerReferralOnBoot(urlRef).then(() => {
      updateLiveMetrics(), ui.tab === "packs" && renderPacksView();
    }).catch(() => {
    });
    let last = performance.now(), saveAcc = 0, cloudAcc = 0;
    setInterval(() => {
      if (document.hidden) return;
      let now = performance.now(), dt = Math.min((now - last) / 1e3, 2);
      last = now, engine.tick(dt), updateLiveMetrics({ full: !1 }), saveAcc += dt, cloudAcc += dt, saveAcc >= 8 && (saveAcc = 0, engine.save()), cloudAcc >= 30 && (cloudAcc = 0, maybeCloudSave(!1));
    }, 500), document.addEventListener("visibilitychange", () => {
      if (document.hidden)
        engine.save();
      else {
        let now = performance.now(), dt = Math.min(Math.max(0, (now - last) / 1e3), 3600);
        last = now, dt > 0.5 && engine.tick(dt), updateLiveMetrics({ full: !0 });
      }
    }), window.addEventListener("beforeunload", () => {
      engine.save(), maybeCloudSave(!0);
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
