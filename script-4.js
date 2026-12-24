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
