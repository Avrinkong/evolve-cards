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
        return ev.rateById[id] * (1 + this.getRelicBonuses().boardRateBonus);
      let card = this.cardById[id], vMult = this.variantById[best]?.mult || 1, affMult = this.getCardAffinityMultiplier(card, affCounts), high = this.getHighestUnlockedStage(), benchFactor = high >= 4 && card.stage <= high - 2 ? 0.35 : 0.15;
      return card.rate * vMult * affMult * benchFactor;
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
          let highRes = this.tierByStage[high]?.res;
          highRes && rates[highRes] !== void 0 && (rates[highRes] += ev.totalBoardRate * (1 + this.getRelicBonuses().boardRateBonus) * ev.astralOverflowRatio);
        }
      }
      return this._cache.prodRates = { rev: this._rev, val: rates }, rates;
    }
    getBoardRateSummary() {
      let ev = this.getBoardEvaluation(), relicBoardMult = 1 + this.getRelicBonuses().boardRateBonus, affCounts = this.getAffinityCounts(), benchTotal = 0;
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
      return 1 + this.getRelicBonuses().expeditionSpeedBonus;
    }
    startExpedition(uid, cardIds) {
      let exp = this.state.expeditions.find((e) => e.uid === uid);
      if (!exp || exp.status !== "open") throw new Error("\u8BE5\u59D4\u6258\u5F53\u524D\u4E0D\u53EF\u51FA\u53D1");
      let ev = evaluateExpeditionTeam(exp, cardIds, this);
      if (!ev.ok) throw new Error(ev.reason);
      let relicSpd = this.getExpeditionRelicSpeedMult(), finalSpeedMult = ev.speedMult * relicSpd;
      return exp.status = "running", exp.assigned = [...cardIds], exp.elapsedSec = 0, exp.speedMult = finalSpeedMult, exp.greatChance = ev.greatChance, this.save(), { exp, eval: { ...ev, speedMult: finalSpeedMult, effectiveSec: Math.max(15, Math.ceil(exp.durationSec / finalSpeedMult)) } };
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
    _pickMissingParentCardForReward() {
      let high = Math.max(1, this.getHighestUnlockedStage()), targets = this.data.cards.filter((c) => c.recipe && c.stage <= high + 1 && c.stage >= 2), missing = [];
      for (let tc of targets)
        for (let p of tc.recipe.parents) {
          let have = this.getTotalCopies(p.id);
          have < p.copies && missing.push({ id: p.id, gap: p.copies - have, stage: this.cardById[p.id].stage });
        }
      if (missing.length)
        return missing.sort((a, b) => a.stage - b.stage || b.gap - a.gap), this.cardById[missing[0].id];
      let pool = this.data.cards.filter((c) => c.stage <= Math.max(1, high));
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
      let ev = this.getBoardEvaluation(), capHours = (this.data.rules.offline_cap_hours || 12) + (ev.offlineExtraHours || 0), capSec = capHours * 3600, sec = Math.min(rawSec, capSec), completedOffline = 0;
      for (let exp of this.state.expeditions || [])
        exp.status === "running" && (exp.elapsedSec = (exp.elapsedSec || 0) + sec * (exp.speedMult || 1), exp.elapsedSec >= exp.durationSec && (exp.elapsedSec = exp.durationSec, exp.status = "completed", completedOffline++));
      let rates = this.getProductionRates(), gained = {}, any = !1;
      for (let [k, v] of Object.entries(rates))
        if (v > 0) {
          let amt = v * sec;
          this.state.res[k] = (this.state.res[k] || 0) + amt, gained[k] = amt, any = !0;
        }
      return this.state.lastTick = now, !any && completedOffline === 0 ? null : (this.save(), { seconds: sec, capped: rawSec > capSec, capHours, completedOffline, gained });
    }
    getHighestUnlockedStage() {
      if (this._cache.highestStage?.rev === this._rev)
        return this._cache.highestStage.val;
      let maxStage = 0;
      for (let c of this.data.cards)
        this.isDiscovered(c.id) && c.stage > maxStage && (maxStage = c.stage);
      return this._cache.highestStage = { rev: this._rev, val: maxStage }, maxStage;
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
      let effBoost = Math.min(8, Math.max(0.1, boost)), r = Math.random(), primal = Math.min(8e-3, (this.variantById.primal.odds || 1 / 4e3) * effBoost), mutant = Math.min(0.05, (this.variantById.mutant.odds || 1 / 400) * effBoost), shiny = Math.min(0.22, (this.variantById.shiny.odds || 1 / 40) * effBoost);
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
        if (!this.canAffordCost(pack.cost, count)) throw new Error("\u8D44\u6E90\u4E0D\u8DB3");
        this.spendCost(pack.cost, count);
      }
      let ev = this.getBoardEvaluation(), relicB = this.getRelicBonuses(), baseVariantBoost = (ev.variantOddsMult || 1) * relicB.variantOddsMult, pulls = [];
      this._lastMutagensConsumed = {};
      for (let pIdx = 0; pIdx < count; pIdx++) {
        this.state.stats.packsOpened++;
        let pityRule = pack.pity, hitPityTarget = !1, pityBefore = this.state.pity[packId] || 0, forcePity = pityRule && pityBefore + 1 >= pityRule.packs, packMut = null;
        this.state.activeMutagen && this.getMutagenCount(this.state.activeMutagen) > 0 && (packMut = this.state.activeMutagen, this.state.mutagens[packMut] -= 1, this._lastMutagensConsumed[packMut] = (this._lastMutagensConsumed[packMut] || 0) + 1, this.state.mutagens[packMut] <= 0 && (this.state.activeMutagen = null));
        let variantBoost = Math.min(8, baseVariantBoost * (packMut === "shiny" ? 3 : 1)), targetAff = packMut && packMut !== "shiny" ? packMut : null;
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
    // ---- 进化合成（集成熔火省材、遗物加成、派遣锁卡保护与星辉双产） ----
    getRecipeStatus(cardId) {
      let card = this.cardById[cardId];
      if (!card?.recipe) return null;
      let ev = this.getBoardEvaluation(), relicB = this.getRelicBonuses(), discount = Math.min(0.6, (ev.synthCostDiscount || 0) + relicB.synthDiscountBonus), doubleChance = Math.min(0.7, (ev.astralDoubleChance || 0) + relicB.doubleChanceBonus), parents = card.recipe.parents.map((p) => {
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
      }), canCraft = parents.every((p) => p.ok) && costs.every((c) => c.ok), willConsumeRareVariant = !1;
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
        willConsumeRareVariant,
        maxTimes,
        progress,
        discount,
        astralDoubleChance: doubleChance,
        relicDiscountBonus: relicB.synthDiscountBonus,
        relicDoubleBonus: relicB.doubleChanceBonus
      };
    }
    getCraftableCount() {
      let ev = this.getBoardEvaluation(), relicB = this.getRelicBonuses(), discount = Math.min(0.6, (ev.synthCostDiscount || 0) + relicB.synthDiscountBonus), busyMap = this._getBusyMap(), res = this.state.res, n = 0;
      for (let i = 0; i < this._recipeCards.length; i++) {
        let rec = this._recipeCards[i].recipe, ok = !0;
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
      return n;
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
      if (!st || !st.canCraft || times < 1 || times > st.maxTimes)
        throw new Error("\u6750\u6599\u6216\u8D44\u6E90\u4E0D\u8DB3\uFF0C\u65E0\u6CD5\u5408\u6210");
      let ev = this.getBoardEvaluation(), relicB = this.getRelicBonuses(), doubleChance = Math.min(0.7, (ev.astralDoubleChance || 0) + relicB.doubleChanceBonus), discountedCost = {};
      for (let c of st.costs) discountedCost[c.res] = c.need;
      let results = [];
      for (let t = 0; t < times; t++) {
        let preserved = (ev.preserveParentChance || 0) > 0 && Math.random() < ev.preserveParentChance, maxParentTier = 0;
        if (!preserved)
          for (let p of st.parents) {
            let consumedTier = this.consumeCopiesLowestFirst(p.id, p.need);
            maxParentTier = Math.max(maxParentTier, consumedTier), this.getTotalCopies(p.id) <= 0 && (this.unequipCard(p.id), this._pruneSquadIfZero(p.id));
          }
        this.spendCost(discountedCost, 1);
        let boost = (maxParentTier === 0 ? 1 : maxParentTier === 1 ? 6 : maxParentTier === 2 ? 25 : 80) * (ev.variantOddsMult || 1) * relicB.variantOddsMult, variant = this.rollVariant(boost), isNew = this.addCard(cardId, variant, 1), doubled = doubleChance > 0 && Math.random() < doubleChance;
        doubled && this.addCard(cardId, "normal", 1), this.state.board.length < this.getBoardCapacity() && !this.isOnBoard(cardId) && this.state.board.push(cardId), this.state.stats.evolutions++, results.push({ card: st.card, variant, isNew, doubled, preserved });
      }
      return this._syncBoardPreset(), this.save(), results;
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
        if (!seen.has(id) && !(!this.cardById[id] || this.getTotalCopies(id) <= 0) && (seen.add(id), cleaned.push(id), cleaned.length >= 5))
          break;
      return this.state.squad = cleaned, this.save(), [...cleaned];
    }
    autoBuildSquad(counterAffs = []) {
      let counterSet = new Set(counterAffs || []), candidates = this.data.cards.filter((c) => this.getTotalCopies(c.id) > 0).map((c) => {
        let st = computeCardCombatStats(c, this), counterMatch = counterSet.size > 0 && c.aff.some((a) => counterSet.has(a)), score = st.power * (counterMatch ? 1.28 : 1);
        return { id: c.id, score, aff: c.aff };
      }).sort((a, b) => b.score - a.score), picked = [], affCnt = {}, pool = [...candidates];
      for (; picked.length < 5 && pool.length > 0; ) {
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
      if (this.state.dailyBossClears.date !== today && (this.state.dailyBossClears = { date: today, bosses: {}, mutagenDrops: 0 }), this.state.dailyTowerClaimed.date !== today && (this.state.dailyTowerClaimed = { date: today, floors: [] }), this.state.dailyChallenge.date !== today) {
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
        mutagenCap: 3,
        canDropMutagen: clearsToday === 0 && mutDrops < 3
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
            boss.repeatRewards.mutagen && this.state.dailyBossClears.mutagenDrops < 3 && (this.addMutagen(boss.repeatRewards.mutagen, 1), rewards.mutagens[boss.repeatRewards.mutagen] = 1, this.state.dailyBossClears.mutagenDrops += 1);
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
    // ---- 食物链肉鸽爬塔（10 层，多模型审计后：反压阶连续指数 + 每日每层首通领奖 + 存活优于阵亡） ----
    startTowerRun(squadIds = null) {
      let team = Array.isArray(squadIds) && squadIds.length ? squadIds : this.state.squad;
      if ((!team || !team.length) && (team = this.autoBuildSquad()), team = [...new Set(team.filter((id) => this.cardById[id] && this.getTotalCopies(id) > 0))].slice(0, 5), !team.length)
        throw new Error("\u8BF7\u5148\u5F00\u5361\u5305\u83B7\u53D6\u7269\u79CD\u5361\u724C\uFF0C\u518D\u5F00\u59CB\u722C\u5854\u6311\u6218");
      let avgScale = team.reduce((s, id) => s + Math.pow(2.15, (this.cardById[id].stage || 1) - 1), 0) / team.length, equivStage = Math.log(avgScale) / Math.log(2.15) + 1, maxStage = Math.max(...team.map((id) => this.cardById[id].stage)), useRef = Math.max(1, Math.min(9, Number(Math.max(equivStage, maxStage - 0.6).toFixed(2)))), hpRatios = {};
      for (let id of team) hpRatios[id] = 1;
      return this.state.tower = {
        floor: 1,
        clearedFloors: 0,
        refStage: useRef,
        squad: team,
        hpRatios,
        buffs: [],
        pendingChoices: null,
        bankedRes: {},
        bankedMutagens: {},
        bankedTickets: {},
        status: "active"
        // 'active' | 'choose_buff' | 'won' | 'lost'
      }, this.save(), this.getTowerSnapshot();
    }
    getTowerSnapshot() {
      let tw = this.state.tower;
      if (!tw) return null;
      let enemy = tw.floor <= 10 ? generateTowerFloorEnemy(tw.floor, tw.refStage, this.data) : null;
      return {
        ...tw,
        maxFloor: 10,
        enemy
      };
    }
    fightTowerFloor() {
      this._syncDailyRollover();
      let tw = this.state.tower;
      if (!tw || tw.status !== "active") throw new Error("\u5F53\u524D\u4E0D\u5728\u53EF\u6218\u6597\u7684\u722C\u5854\u5C42\u6570");
      let enemy = generateTowerFloorEnemy(tw.floor, tw.refStage, this.data), battle = simulateBattle(tw.squad, enemy, {
        engine: this,
        rogueBuffs: tw.buffs,
        initialHpRatioMap: tw.hpRatios
      });
      if (battle.won) {
        this.state.stats.trialsWon = (this.state.stats.trialsWon || 0) + 1, tw.clearedFloors = tw.floor, tw.floor > (this.state.bestTowerFloor || 0) && (this.state.bestTowerFloor = tw.floor);
        let alreadyClaimed = this.state.dailyTowerClaimed.floors.includes(tw.floor), rewards;
        if (alreadyClaimed)
          rewards = { res: {}, mutagens: {}, ticketPackId: null, alreadyClaimedToday: !0 };
        else {
          this.state.dailyTowerClaimed.floors.push(tw.floor), this.state.res[enemy.rewardRes] = (this.state.res[enemy.rewardRes] || 0) + enemy.rewardResAmt, tw.bankedRes[enemy.rewardRes] = (tw.bankedRes[enemy.rewardRes] || 0) + enemy.rewardResAmt, this.addMutagen(enemy.rewardMutagen, 1), tw.bankedMutagens[enemy.rewardMutagen] = (tw.bankedMutagens[enemy.rewardMutagen] || 0) + 1;
          let ticketPackId = null;
          enemy.rewardTicketPackId && (ticketPackId = enemy.rewardTicketPackId, this.state.tickets[ticketPackId] = (this.state.tickets[ticketPackId] || 0) + 1, tw.bankedTickets[ticketPackId] = (tw.bankedTickets[ticketPackId] || 0) + 1), rewards = {
            res: { [enemy.rewardRes]: enemy.rewardResAmt },
            mutagens: { [enemy.rewardMutagen]: 1 },
            ticketPackId,
            alreadyClaimedToday: !1
          };
        }
        let nextRatios = {};
        for (let id of tw.squad)
          nextRatios[id] = battle.remainingHpRatioMap[id] !== void 0 ? Math.max(0.25, battle.remainingHpRatioMap[id]) : 0.15;
        tw.hpRatios = nextRatios, tw.floor >= 10 ? (tw.status = "won", tw.pendingChoices = null) : (tw.floor += 1, tw.pendingChoices = pickRogueBuffChoices(tw.buffs, 3).map((b) => b.id), tw.status = "choose_buff");
        let newBadges = this.evaluateAchievements({ battle, isTower: !0, towerFloorCleared: tw.clearedFloors });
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
    if (timers.clear(), particles.length = 0, shockwaves.length = 0, rockets.length = 0, confetti.length = 0, beams.length = 0, bolts.length = 0, rafId && (cancelAnimationFrame(rafId), rafId = null), ctx && canvas && ctx.clearRect(0, 0, window.innerWidth, window.innerHeight), removeFlashOverlays(), typeof document < "u")
      for (let id of ["stageModal", "evolveGameRoot"]) {
        let el = document.getElementById(id);
        el && el.classList.remove(...SHAKE_CLASSES);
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
    let reduced = prefersReducedMotion(), modal = document.getElementById("stageModal"), root = document.getElementById("evolveGameRoot"), applyClass = (el, cls, ms) => {
      !el || !cls.length || (el.classList.remove(...SHAKE_CLASSES), el.offsetWidth, el.classList.add(...cls), scheduleFx(() => el.classList.remove(...cls), ms));
    };
    tier === 2 ? applyClass(modal, reduced ? ["epic-flash"] : ["shake-soft", "epic-flash"], 460) : tier === 3 ? applyClass(modal, reduced ? ["epic-flash"] : ["shake-heavy", "epic-flash"], 640) : tier === 4 ? (applyClass(modal, reduced ? ["mythic-flash"] : ["shake-quake", "mythic-flash"], 880), reduced || applyClass(root, ["shake-quake"], 880), spawnScreenFlash("mythic")) : (applyClass(modal, reduced ? ["cosmic-flash"] : ["shake-cosmic", "cosmic-flash"], 1200), reduced || applyClass(root, ["shake-cosmic"], 1200), spawnScreenFlash("cosmic"));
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
  var GFS_GAME_ID = "card-evolution";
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
    delete slim.battleLog;
    let json = JSON.stringify(slim);
    return json.length <= 15e3 || (Array.isArray(slim.referral?.verifiedFriends) && slim.referral.verifiedFriends.length > 10 && (slim.referral = { ...slim.referral, verifiedFriends: slim.referral.verifiedFriends.slice(-10) }), json = JSON.stringify(slim), json.length <= 15e3) ? slim : (Array.isArray(slim.expeditions) && (slim.expeditions = slim.expeditions.slice(0, 6)), JSON.stringify(slim).length <= 15e3 ? slim : null);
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
    \u4F59: "left"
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
    "\u96F7\u7535\u76F8\u90BB\u683C +35% \xB7 \u50AC\u5316 \xD71.5": "Adjacent Spark +35% \xB7 Catalyze \xD71.5",
    "\u96F7\u7535\u76F8\u90BB\u683C +75% \xB7 \u50AC\u5316 \xD72 \xB7 \u514D\u8D39\u5305\u51B7\u5374\u52A0\u901F 25%": "Adjacent Spark +75% \xB7 Catalyze \xD72 \xB7 Free pack CD +25% faster",
    "\u96F7\u7535\u76F8\u90BB\u683C +140% \xB7 \u50AC\u5316 \xD73 \xB7 \u514D\u8D39\u5305\u51B7\u5374\u52A0\u901F 50%": "Adjacent Spark +140% \xB7 Catalyze \xD73 \xB7 Free pack CD +50% faster",
    "\u5168\u76D8\u6309\u300C\u5DF2\u89E3\u9501\u65F6\u4EE3 \xD7 4%\u300D\u52A0\u6210\uFF08\u4E0A\u9650 +100%\uFF09": "Global +4% per unlocked era (cap +100%)",
    "\u5168\u76D8\u6309\u300C\u5DF2\u89E3\u9501\u65F6\u4EE3 \xD7 8%\u300D\u52A0\u6210\uFF08\u4E0A\u9650 +100%\uFF09": "Global +8% per unlocked era (cap +100%)",
    "\u5168\u76D8\u6309\u300C\u5DF2\u89E3\u9501\u65F6\u4EE3 \xD7 12%\u300D\u52A0\u6210\uFF08\u4E0A\u9650 +100%\uFF09": "Global +12% per unlocked era (cap +100%)",
    "\u5408\u6210\u8017\u6750 -15% \xB7 \u5F00\u5305\u53D8\u4F53\u51FA\u7387 \xD71.6": "Evolve cost -15% \xB7 Variant odds \xD71.6",
    "\u5408\u6210\u8017\u6750 -30% \xB7 \u5F00\u5305\u53D8\u4F53\u51FA\u7387 \xD72.4": "Evolve cost -30% \xB7 Variant odds \xD72.4",
    "\u5408\u6210\u8017\u6750 -45% \xB7 \u53D8\u4F53 \xD73.0 \xB7 20% \u5408\u6210\u514D\u8017\u4EB2\u4EE3": "Evolve cost -45% \xB7 Variants \xD73.0 \xB7 20% free parent",
    "\u63D0\u7EAF\u8FD4\u8FD8 +25% \xB7 \u79BB\u7EBF\u4E0A\u9650 +4h": "Recycle yield +25% \xB7 Offline cap +4h",
    "\u63D0\u7EAF\u8FD4\u8FD8 +55% \xB7 \u79BB\u7EBF\u4E0A\u9650 +12h \xB7 \u5168\u76D8 +25%": "Recycle +55% \xB7 Offline +12h \xB7 Global +25%",
    "\u63D0\u7EAF\u8FD4\u8FD8 +85% \xB7 \u79BB\u7EBF\u4E0A\u9650 +24h \xB7 \u5168\u76D8 +55%": "Recycle +85% \xB7 Offline +24h \xB7 Global +55%",
    "\u5408\u6210 18% \u89E6\u53D1\u300C\u7EF4\u5EA6\u53CC\u4EA7 \xD72\u300D": "18% chance to double-craft evolved card",
    "\u5408\u6210 35% \u53CC\u4EA7 \xB7 \u5168\u76D8 15% \u6EA2\u6D41\u81F3\u9AD8\u9636\u8D44\u6E90": "35% double-craft \xB7 15% overflow to next resource",
    "\u5408\u6210 60% \u53CC\u4EA7 \xB7 \u5168\u76D8 35% \u6EA2\u6D41\u81F3\u9AD8\u9636\u8D44\u6E90": "60% double-craft \xB7 35% overflow to next resource",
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
    "\u5408\u6210\u8017\u6750 -8%\uFF08\u4E0E\u7194\u706B\u53E0\u52A0\uFF0C\u4E0A\u9650 -60%\uFF09": "Evolve cost -8% (cap -60%)",
    "\u751F\u6001\u76D8\u5BB9\u91CF\u4E0A\u9650 +1": "Board capacity +1",
    "\u5168\u6D3E\u9063\u961F\u4F0D\u901F\u5EA6 +20%": "Expedition speed +20%",
    "\u5F00\u5305\u4E0E\u5408\u6210\u53D8\u4F53\u6982\u7387 \xD71.35": "Variant odds \xD71.35",
    "\u751F\u6001\u76D8\u5BB9\u91CF\u4E0A\u9650\u518D +1\uFF08\u603B\u4E0A\u9650 14 \u683C\uFF09": "Board capacity +1 more (max 14)",
    "\u751F\u6001\u76D8\u5168\u76D8\u4EA7\u51FA +18%": "Ecosystem output +18%",
    "\u5408\u6210\u53CC\u4EA7\u6982\u7387 +10% \xB7 \u751F\u6001\u76D8\u5168\u76D8\u4EA7\u51FA +22%\uFF08\u53CC\u4EA7\u4E0A\u9650 70%\uFF09": "Double-craft +10% \xB7 Board +22% (cap 70%)",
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
