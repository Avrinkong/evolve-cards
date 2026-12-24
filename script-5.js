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
            gr?.announcement && (ui.announcement = gr.announcement, renderAnnouncementBar()), enterGameSession({ cloudSave: gr.cloudSave || null, serverNow: gr.serverNow || Date.now() }), entered = !0;
          } catch (err) {
            ui.gateAlert = err.message || "Google \u767B\u5F55\u5931\u8D25";
          }
      }
      entered || (accountMgr.isCloudLoggedIn() && bootRes?.user ? enterGameSession({ cloudSave: bootRes.cloudSave || null, serverNow: bootRes.serverNow || Date.now() }) : (bootRes?.sessionError === "season_mismatch" ? ui.gateAlert = "S1 \u65B0\u8D5B\u5B63\u5DF2\u5F00\u542F\uFF0C\u8BF7\u5237\u65B0\u5E76\u91CD\u65B0\u767B\u5F55" : bootRes?.sessionError === "session_replaced" && (ui.gateAlert = "\u8BE5\u8D26\u53F7\u5DF2\u5728\u5176\u4ED6\u8BBE\u5907\u767B\u5F55\uFF0C\u5F53\u524D\u8BBE\u5907\u5DF2\u4E0B\u7EBF"), syncAccountButton(), renderAuthGateView())), getLang() === "en" && startI18nObserver(document.body), trackGameEvent("game_loaded", { mode: isTextMode2() ? "text" : "visual", lang: getLang(), season: 1 });
      let hiddenLast = performance.now();
      document.addEventListener("visibilitychange", () => {
        if (engine)
          if (document.hidden)
            ui.hiddenAtMs = Date.now(), hiddenLast = performance.now(), maybeCloudSave(!0, { immediate: !0 }).catch(() => {
            });
          else {
            let now = performance.now(), dt = Math.min(Math.max(0, (now - hiddenLast) / 1e3), 3600);
            hiddenLast = now, dt > 0.5 && engine.tick(dt), updateLiveMetrics({ full: !0 });
            let awayMs = ui.hiddenAtMs ? Date.now() - ui.hiddenAtMs : 0;
            if (accountMgr?.isCloudLoggedIn() && awayMs >= 15e3 && Date.now() - (ui.lastCloudPullMs || 0) >= 3e4) {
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
        engine && maybeCloudSave(!0, { immediate: !0 }).catch(() => {
        });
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
    }, 500), document.addEventListener("visibilitychange", () => {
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
