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
