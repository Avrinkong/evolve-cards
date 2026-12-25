  `:"");let a=document.getElementById("btnToggleRes");l.resEls={},s.querySelectorAll("[data-res-chip]").forEach(i=>{let r=i.dataset.resChip;l.resEls[r]={val:i.querySelector("[data-res-val]"),rate:i.querySelector("[data-res-rate]")}}),l.resChipCount=t.length,a&&(a.onclick=()=>{l.showAllRes=!l.showAllRes,qe()})}function U({full:s=!0}={}){if(!u)return;l.metricsTick=(l.metricsTick||0)+1;let e=u._rev!==l.lastMetricsRev,t=s||e||l.metricsTick%2===0;t&&(l.lastMetricsRev=u._rev);let a=u.getProductionRates(),i=l.resEls&&document.getElementById("resBar")?.contains(Object.values(l.resEls)[0]?.val||null)?l.resChipCount||0:-1,r=0;for(let x of u.resList)(l.showAllRes||x.id==="rna"||(u.state.res[x.id]||0)>0||(a[x.id]||0)>0)&&r++;if(i!==r)qe();else for(let x of u.resList){let v=l.resEls[x.id];if(v&&(be(v.val,W(u.state.res[x.id]||0)),v.rate)){let b=a[x.id]||0;be(v.rate,`+${W(b)}/s`),v.rate.classList.contains("zero")!==b<=0&&v.rate.classList.toggle("zero",b<=0)}}let c=u.getFreePackCooldownMs("soup"),o=c===0;if(document.getElementById("badgeFree")?.classList.toggle("hidden",!o),o&&!l.soupFreeReady&&l.tab==="packs"){l.soupFreeReady=!0,yt();return}l.soupFreeReady=o;let n=u.drainBreedEvents();if(n.length===1){let x=n[0];B(`\u{1F331} \u751F\u673A\u7F81\u7ECA\u7E41\u884D\u4E86\u300C${x.card.zh}\u300D${x.variant==="shiny"?"\uFF08\u2728\u95EA\u5149\uFF01\uFF09":""}`,"good")}else if(n.length>1){let x=n.filter(v=>v.variant==="shiny").length;B(`\u{1F331} \u751F\u673A\u7F81\u7ECA\u7E41\u884D\u4E86 ${n.length} \u5F20\u7269\u79CD\u5361${x?`\uFF08\u542B ${x} \u5F20\u95EA\u5149\uFF01\uFF09`:""}`,"good")}let d=u.drainResearchEvents();for(let x of d)B(`\u{1F52C} \u57FA\u56E0\u79D1\u6280\u300C${x.name}\u300D\u5DF2\u5347\u7EA7\u81F3 Lv.${x.level}\uFF01`,"good");if(d.length&&l.tab==="stats"&&l.statsSub==="research"){nt();return}if(l.tab==="evolve"){let x=u.getIncubationSpeedMult();for(let v of u.state.incubations||[]){let b=document.querySelector(`.inc-slot-card[data-inc-uid="${v.uid}"]`);if(b){if(v.status==="completed"&&!b.classList.contains("ready")){ma();return}if(v.status==="running"){let C=Math.max(0,(v.durationSec-v.elapsedSec)/x),M=Math.min(100,v.elapsedSec/v.durationSec*100),R=b.querySelector("[data-inc-bar]");if(R){let F=`${M.toFixed(1)}%`;R.style.width!==F&&(R.style.width=F)}be(b.querySelector("[data-inc-timer]"),fe(`\u5269\u4F59 ${Me(C*1e3)}`))}}}}if(l.tab==="stats"&&l.statsSub==="research")for(let x of u.state.research?.active||[]){let v=document.querySelector(`.research-active-card[data-res-id="${x.id}"]`);if(!v)continue;let b=Math.max(0,x.durationSec-x.elapsedSec),C=Math.min(100,x.elapsedSec/x.durationSec*100),M=v.querySelector("[data-res-bar]");if(M){let R=`${C.toFixed(1)}%`;M.style.width!==R&&(M.style.width=R)}be(v.querySelector("[data-res-timer]"),fe(`\u5269\u4F59 ${Me(b*1e3)}`))}if(l.tab==="eco")for(let x of u.getExpeditions()){let v=document.querySelector(`.exp-card[data-exp-uid="${x.uid}"]`);if(v){if(x.status==="running"){let b=Math.max(0,(x.durationSec-x.elapsedSec)/(x.speedMult||1)),C=Math.min(100,x.elapsedSec/x.durationSec*100),M=v.querySelector("[data-exp-bar]");if(M){let F=`${C.toFixed(1)}%`;M.style.width!==F&&(M.style.width=F)}let R=v.querySelector("[data-exp-timer]");be(R,fe(`\u5269\u4F59 ${Me(b*1e3)}\uFF08${x.speedMult.toFixed(1)}\xD7\u901F\uFF09`))}else if(x.status==="completed"&&!v.classList.contains("done")){Rt();return}}}let p=document.querySelector('[data-free-timer="soup"]');if(p&&be(p,fe(o?"\u514D\u8D39\u5305\u5DF2\u5C31\u7EEA\uFF01":`\u514D\u8D39\u51B7\u5374\uFF1A${Me(c)}`)),!t)return;let m=u.getCraftableCount(),g=document.getElementById("badgeCraft");g&&(be(g,String(m)),g.classList.toggle("hidden",m===0));let h=u.getCompletedExpeditionCount(),f=document.getElementById("badgeEco");f&&(be(f,String(h)),f.classList.toggle("hidden",h===0));let y=document.getElementById("badgeTrials");if(y){let x=Math.max(1,u.getHighestUnlockedStage()),v=u.getCollectionSummary().discovered>0,b=u.state.tower?.status==="choose_buff",C=v?ut.filter(R=>R.stage<=x&&!u.state.clearedBosses.includes(R.id)).length:0,M=b?"!":C>0?String(C):"";be(y,M),y.classList.toggle("hidden",!M)}let k=u.getClaimableMilestoneCount()+u.getCodexMasteryStatus().claimableCount,w=document.getElementById("badgeMilestone");w&&(be(w,String(k)),w.classList.toggle("hidden",k===0));let _=u.getCollectionSummary();be(document.getElementById("badgeCodex"),`${_.discovered}/${_.total}`),(s||e)&&Pe();let z=document.getElementById("btnCatalyze");if(z){let x=u.getPulseStatus();x.unlocked?(be(z,fe(`\u26A1 \u7EAA\u5143\u8109\u51B2 (${x.charges}/${x.maxCharges})`)),z.disabled=x.charges<1):(be(z,fe(`\u26A1 \u50AC\u5316\u539F\u59CB\u6C64 +${W(u.getManualCatalyzeGain())} RNA`)),z.disabled=!1)}let P=document.getElementById("btnPulseMenu");if(P){let x=u.getPulseStatus();P.classList.toggle("hidden",!x.unlocked);let v=x.dailyContracts||{},b=!v.claimed&&(v.evo||0)>=1&&(v.exp||0)>=1&&(v.trial||0)>=1;be(P,fe(b?"\u{1F4CB} \u5951\u7EA6\u53EF\u9886!":"\u2699"))}if(l.tab==="packs"&&l.packBuyBtns?.length)for(let x of l.packBuyBtns){if(!x.isConnected)continue;let v=x.dataset.buyPack,b=Number(x.dataset.times||1),C=x.dataset.free==="1",M=x.dataset.ticket==="1",R;if(M)R=u.getTicketCount(v)<1;else if(C)R=u.getFreePackCooldownMs(v)!==0;else{let F=u.getPackEffectiveCost(v,b);R=!u.isPackUnlocked(v)||!u.canAffordCost(F,1)}x.disabled!==R&&(x.disabled=R)}if(Bn(),l.tab==="evolve"&&!l.stageSession&&l.evoCardRefs?.length&&(e||s||l.metricsTick%3===0)){for(let v of l.evoCardRefs){if(!v.cardEl.isConnected)continue;let b=u.getRecipeStatus(v.id);if(!b)continue;if(v.cardEl.classList.toggle("ready",b.canCraft),v.progBar){let M=`${Math.round(b.progress*100)}%`;v.progBar.style.width!==M&&(v.progBar.style.width=M)}v.progTxt&&be(v.progTxt,`${Math.round(b.progress*100)}%`);let C=b.costs[0];v.costWrap&&(v.costWrap.classList.toggle("ok",C.ok),v.costWrap.classList.toggle("lack",!C.ok)),v.haveEl&&be(v.haveEl,re()==="en"?` (Have ${W(C.have)})`:`\uFF08\u73B0\u6709 ${W(C.have)}\uFF09`),v.craftBtn&&(v.craftBtn.disabled!==!b.canCraft&&(v.craftBtn.disabled=!b.canCraft),v.craftBtn.classList.toggle("good",b.canCraft))}let x=document.getElementById("btnOnlyReady");x&&be(x,fe(`${l.evolveOnlyReady?"\u2713 \u4EC5\u770B\u5F53\u524D\u53EF\u5408\u6210":"\u4EC5\u770B\u5F53\u524D\u53EF\u5408\u6210"} (${m})`))}}function yt(){if(!u)return;let s=document.getElementById("mainView"),e=u.getCollectionSummary(),t=u.getFreePackCooldownMs("soup");l.soupFreeReady=t===0;let a=u.getHighestUnlockedStage(),i=u.getNextStepGuide(),r=ra(u,re()),c=r.allClaimed||r.dismissed?`
    <div class="coach-banner">
      <div style="min-width:0;flex:1">
        <div style="font-weight:800;font-size:14px">\u{1F9ED} ${A(i.title)}</div>
        <div class="muted" style="font-size:12px;margin-top:2px">${A(i.detail)}</div>
      </div>
      <button class="primary" id="btnCoachAction">${A(i.actionLabel)}</button>
    </div>
  `:"",o=`
    <div class="era-ribbon">
      ${u.data.tiers.map(T=>{let V=e.byStage[T.stage],O=V.discovered>0,ee=T.stage===a;return`
          <div class="era-node ${O?"unlocked":""} ${ee?"current":""}" style="--rc:${T.color}" data-jump-roadmap="${T.stage}" title="\u70B9\u51FB\u67E5\u770B\u7B2C ${T.stage} \u9636\u300C${T.eraZh}\u300D\u83B7\u53D6\u6D41\u7A0B">
            <div class="era-s">S${T.stage} \xB7 ${T.rarity}</div>
            <div class="era-n">${T.eraZh}</div>
            <div class="era-c">${V.discovered}/${V.total}</div>
          </div>
        `}).join("")}
    </div>
  `,n=u.getMilestonesStatus(),d=n.find(T=>T.claimable)||n.find(T=>!T.claimed)||n[n.length-1],p=d?`
    <div class="milestone-bar ${d.claimable?"claimable":""}">
      <div style="min-width:0">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="badge ${d.claimable?"new":""}" style="${d.claimed?"background:var(--good);color:#0b0e14":""}">
            ${d.claimable?"\u{1F381} \u53EF\u9886\u53D6":d.claimed?"\u2713 \u5DF2\u5168\u90E8\u8FBE\u6210":"\u{1F3AF} \u91CC\u7A0B\u7891\u5956\u52B1"}
          </span>
          <b>${A(d.title)}</b>
          <span class="muted" style="font-size:12px">${A(d.desc)}</span>
        </div>
        <div class="muted" style="font-size:12px;margin-top:3px">
          \u8FDB\u5EA6\uFF1A<span class="mono" style="color:var(--text)">${d.progressText}</span> \xB7 \u5956\u52B1\uFF1A<span class="mono" style="color:var(--gold)">${Fe(d.reward)}</span>
        </div>
      </div>
      <div style="display:flex;gap:8px;align-items:center">
        ${d.claimable?`<button class="gold" id="btnClaimFocusMile" data-claim-mile="${d.id}">\u9886\u53D6\u5956\u52B1</button>`:`<button class="ghost" id="btnViewAllMiles" style="font-size:12px">\u5168\u90E8\u91CC\u7A0B\u7891 (${n.filter(T=>T.claimed).length}/${n.length})</button>`}
      </div>
    </div>
  `:"",m=u.data.packs.map(T=>{let V=tn[T.id]||{icon:"\u{1F3B4}",color:"#38bdf8",desc:""},O=u.getPackDailyInfo(T.id),ee=u.getPackEffectiveCost(T.id,1),D=u.getPackEffectiveCost(T.id,10),j=Object.entries(ee)[0],$=Object.entries(D)[0],S=`${W(j[1])} ${u.resById[j[0]].zh}`,L=`${W($[1])} ${u.resById[$[0]].zh}`,q=u.getPackUnlockStatus(T.id),G=Object.entries(T.odds).map(([te,ie])=>`<span class="odds-pill" style="--rc:${u.tierByRarity[te].color}">${te} ${(ie*100).toFixed(ie<.01?1:0)}%</span>`).join(""),J=u.state.pity[T.id]||0,ae=T.pity?`
      <div style="margin-top:4px">
        <div style="display:flex;justify-content:space-between;font-size:11px">
          <span>${T.pity.packs} \u5305\u5FC5\u51FA ${T.pity.min}</span>
          <span class="mono">${J} / ${T.pity.packs}</span>
        </div>
        <div class="pity-bar"><i style="width:${Math.min(100,J/T.pity.packs*100)}%"></i></div>
      </div>
    `:"",oe=T.guarantee?`<div>\u4FDD\u5E95\uFF1A\u672B\u5F20\u81F3\u5C11 <b>${T.guarantee.min}</b></div>`:"",se=T.free_every_hours?`
      <div data-free-timer="${T.id}" style="color:${t===0?"var(--good)":"var(--text-dim)"};font-weight:${t===0?700:400}">
        ${t===0?"\u514D\u8D39\u5305\u5DF2\u5C31\u7EEA\uFF01":`\u514D\u8D39\u51B7\u5374\uFF1A${Me(t)}`}
      </div>
    `:"",I=te=>te>=1e3?W(te):te>=100?String(Math.round(te)):te.toFixed(2),X=O.inSurge?(()=>{let te=u.getPackEffectiveCost(T.id,5),ie=Object.entries(te)[0],le=`${W(ie[1])} ${u.resById[ie[0]].zh}`;return`<div class="pack-quota-warn">\u4ECA\u65E5\u5DF2\u8D2D ${O.count} \u5305 \xB7 \u9AD8\u9891\u9636\u68AF \xD7${I(O.mult)}\uFF08\u6BCF\u5305 +35%\uFF0C\u8FDE\u4E70 5 \u5305\u5171\u9700 ${le}\uFF1B\u6B21\u65E5\u91CD\u7F6E\uFF0C\u5238\u4E0D\u6DA8\u4EF7\uFF09</div>`})():O.inSurgeWarn?`<div class="pack-quota-warn">\u4ECA\u65E5\u5DF2\u8D2D ${O.count} \u5305 \xB7 \u9636\u68AF\u4EF7 \xD7${I(O.mult)}\uFF08\u7B2C 31 \u5305\u8D77\u6BCF\u5305 +35%\uFF0C\u6B21\u65E5\u91CD\u7F6E\uFF0C\u5238\u4E0D\u6DA8\u4EF7\uFF09</div>`:O.escalated?`<div class="pack-quota-warn">\u4ECA\u65E5\u5DF2\u8D2D ${O.count} \u5305 \xB7 \u9636\u68AF\u4EF7 \xD7${I(O.mult)}\uFF08\u6B21\u65E5\u91CD\u7F6E\uFF0C\u5238\u4E0D\u6DA8\u4EF7\uFF09</div>`:`<div class="pack-quota-ok">\u4ECA\u65E5\u539F\u4EF7\u989D\u5EA6\uFF1A${O.remainingQuota} / ${O.quota}\uFF08\u5238\u4E0D\u6DA8\u4EF7\uFF09</div>`,he=q.unlocked&&u.canAffordCost(ee,1),ne=q.unlocked&&u.canAffordCost(D,1),Q=u.getTicketCount(T.id),N=q.unlocked||Q>0;return`
      <div class="pack-card ${N?"":"locked-pack"}" style="--pc:${V.color}">
        ${pe()?`
          <div class="pack-text-head" style="--pc:${V.color}">
            <div class="pack-text-title">${q.unlocked?"":Q>0?"[\u51ED\u5238\u53EF\u5F00] ":"[\u672A\u89E3\u9501] "}${T.zh}</div>
            <div class="pack-text-sub">${T.cards} \u5F20 / \u5305 \xB7 ${S}</div>
          </div>
        `:`
          <div class="pack-foil">
            <div class="pack-crimp top"></div>
            <div class="pack-icon">${N?V.icon:"\u{1F512}"}</div>
            <div class="pack-title">${T.zh}</div>
            <div class="pack-count">${T.cards} \u5F20 / \u5305 \xB7 ${S}</div>
            <div class="pack-crimp bot"></div>
          </div>
        `}
        <div style="font-size:12px;color:var(--text-dim)">${V.desc}</div>
        <div class="pack-odds">${G}</div>
        ${Q>0?`<div style="font-size:12px;color:var(--gold);font-weight:700">\u{1F39F}\uFE0F \u6301\u6709\u514D\u8D39\u5361\u5305\u5238 \xD7${Q}</div>`:""}
        ${q.unlocked||Q>0?`
          <div class="pack-meta">
            ${se}
            ${X}
            ${oe}
            ${ae}
          </div>
          <div class="pack-actions">
            ${Q>0?`
              <button class="gold" data-buy-pack="${T.id}" data-ticket="1" data-times="1">\u{1F39F}\uFE0F \u7528\u5238\u514D\u8D39\u5F00 (${Q})</button>
              ${Q>=10?`<button class="gold" data-buy-pack="${T.id}" data-ticket="1" data-times="10">\u{1F39F}\uFE0F \u7528\u5238\u5F00 10 \u5305 (${Q})</button>`:""}
            `:T.free_every_hours&&t===0?`
              <button class="good" data-buy-pack="${T.id}" data-free="1" data-times="1">\u514D\u8D39\u6495\u5F00</button>
            `:`
              <button class="primary" data-buy-pack="${T.id}" data-times="1" ${he?"":"disabled"}>\u5F00 1 \u5305 (${S})</button>
            `}
            ${q.unlocked?`<button class="btn-x10" data-buy-pack="${T.id}" data-times="10" ${ne?"":"disabled"} title="\u9010\u5305\u8BA1\u5165\u5F53\u65E5\u9636\u68AF\u4EF7\uFF1A${L}">\xD710 \u901F\u5F00 (${L})</button>`:""}
          </div>
        `:`
          <div class="pack-lock-box">
            <div style="font-weight:700">\u{1F512} \u672A\u89E3\u9501\uFF08${A(q.progressText)}\uFF09</div>
            <div style="margin-top:2px;opacity:0.9">${A(q.hint)}</div>
          </div>
          <div class="pack-actions">
            <button data-goto-roadmap="1">\u67E5\u770B\u83B7\u53D6\u8DEF\u7EBF</button>
          </div>
        `}
      </div>
    `}).join(""),g=Rs.filter(T=>u.getMutagenCount(T.id)>0),h=g.length?`
    <div class="mutagen-bar">
      <span style="font-weight:700">\u{1F9EA} \u5B9A\u5411\u8BF1\u53D8\u5242\u6CE8\u5165\uFF1A</span>
      ${g.map(T=>{let V=u.state.activeMutagen===T.id;return`<button class="mutagen-chip ${V?"active":""}" style="--mc:${T.color}" data-toggle-mutagen="${T.id}" title="${A(T.short)}">${T.icon} ${T.name} \xD7${u.getMutagenCount(T.id)}${V?" \xB7 \u5DF2\u6FC0\u6D3B":""}</button>`}).join("")}
      <span class="muted" id="mutagenStatusTip" style="font-size:11px;margin-left:auto">${u.state.activeMutagen?`\u4E0B\u6B21\u5F00\u5305\u5C06\u6D88\u8017 1 \u652F\u300C${we[u.state.activeMutagen]?.name||""}\u300D\uFF1A${we[u.state.activeMutagen]?.short||""}`:"\u70B9\u9009\u6FC0\u6D3B\u540E\u5F00\u5305\u81EA\u52A8\u6D88\u8017 1 \u652F"}</span>
    </div>
  `:`
    <div class="mutagen-bar">
      <span class="muted">\u{1F4A1} \u6311\u6218\u300C\u6F14\u5316\u8BD5\u70BC\u300D\u53EF\u8D62\u53D6\u6C38\u4E45\u57FA\u56E0\u9057\u7269\u4E0E\u5B9A\u5411\u8BF1\u53D8\u5242\uFF0C\u5F00\u5305\u65F6\u5B9A\u5411\u63D0\u9AD8\u76EE\u6807\u8C31\u7CFB\u6216\u95EA\u5149/\u53D8\u5F02\u51FA\u7387\u3002</span>
      <button class="ghost" id="btnMutagenGoTrials" style="margin-left:auto;font-size:12px">\u524D\u5F80\u6F14\u5316\u8BD5\u70BC \u2192</button>
    </div>
  `,f=u.getReferralStatus(),y=l.pendingRefCode&&!f.claimedInviterCode&&l.pendingRefCode!==f.myCode?l.pendingRefCode:"",k=y?`
    <div class="invite-banner">
      <div style="min-width:0;flex:1">
        <div style="font-weight:800;font-size:14px">\u{1F381} \u6536\u5230\u597D\u53CB\u9080\u8BF7\u7801 <span class="mono">${A(y)}</span>\uFF01</div>
        <div class="muted" style="font-size:12px;margin-top:2px">\u7ACB\u9886\u65B0\u4EBA\u5927\u793C\u5305\uFF1A<b>\u539F\u59CB\u6C64\u5361\u5305\u5238 \xD72 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD71 + 150 RNA</b>\uFF0C\u5E76\u81EA\u52A8\u751F\u6210\u56DE\u6267\u7801\u53D1\u56DE\u7ED9\u597D\u53CB\u9886\u5956\u3002</div>
      </div>
      <button class="gold" id="btnQuickRedeemInvite">\u7ACB\u5373\u9886\u53D6\u65B0\u4EBA\u793C\u5305</button>
    </div>
  `:"",w=!r.allClaimed&&!r.dismissed,_="";try{let T=u.state.prestige?.count||0,V=u.state.prestige?.darkMatter||0;T===0&&V>=5&&!localStorage.getItem("ce_v4_p0_starmap_dismissed")&&(_=`
        <div class="v4-starmap-tip" id="p0StarMapTip">
          <span>\u2726 0 \u8F6E\u56DE\u53EF\u7528\u661F\u56FE\uFF1A\u5F53\u524D\u6301\u6709 <b class="mono">${W(V)} DM</b>\uFF0C\u53EF\u524D\u5F80\u661F\u56FE\u70B9\u9009 \u03A90 \u6863\u5929\u8D4B\u7ACB\u5373\u63D0\u901F\uFF01</span>
          <div style="display:flex;gap:6px;align-items:center;flex-shrink:0">
            <button type="button" class="gold" id="btnGoStarMapFromPacks" style="padding:4px 10px;font-size:12px">\u524D\u5F80\u661F\u56FE \u2192</button>
            <button type="button" class="ghost" id="btnDismissP0StarMap" aria-label="\u5173\u95ED\u63D0\u793A" style="padding:4px 8px;font-size:12px">\xD7</button>
          </div>
        </div>
      `)}catch{}s.innerHTML=`
    ${k}
    ${_}
    ${c}
    ${o}
    ${p}
    <div class="starter-banner ${w?"compact":""}">
      <div>
        <div style="font-weight:700;font-size:${w?"13.5px":"15px"}">
          ${w?`\u5DF2\u6536\u96C6 ${e.discovered} / ${e.total} \u79CD \xB7 \u5DF2\u5F00 ${u.state.stats.packsOpened} \u5305 \xB7 \u5DF2\u8FDB\u5316 ${u.state.stats.evolutions} \u6B21`:e.discovered===0?"\u6B22\u8FCE\u6765\u5230\u539F\u59CB\u6D77\u6D0B\uFF01\u5148\u6495\u5F00\u514D\u8D39\u7684\u300C\u539F\u59CB\u6C64\u5361\u5305\u300D\u83B7\u53D6\u7B2C\u4E00\u6279\u5206\u5B50\u5361\u5427":`\u5F53\u524D\u5DF2\u6536\u96C6 ${e.discovered} / ${e.total} \u79CD\u751F\u547D\u5F62\u6001 \xB7 \u5DF2\u5F00 ${u.state.stats.packsOpened} \u5305 \xB7 \u5DF2\u8FDB\u5316 ${u.state.stats.evolutions} \u6B21`}
        </div>
        ${w?"":`<div class="muted" style="font-size:12px;margin-top:2px">\u7B2C 1\u20136 \u9636\u53EF\u901A\u8FC7\u5361\u5305\u9010\u9636\u89E3\u9501\u83B7\u53D6\uFF1B\u7B2C 7\u2013${u.data.tiers.length} \u9636\uFF08\u667A\u6167\u90E8\u843D \u2192 \u7EC8\u672B\u521B\u4E16\uFF09\u4EC5\u80FD\u901A\u8FC7\u5408\u6210\u8FDB\u5316\u89E3\u9501\u3002</div>`}
      </div>
      <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
        <button class="gold" id="btnCatalyze">${u.getPulseStatus().unlocked?`\u26A1 \u7EAA\u5143\u8109\u51B2 (${u.getPulseStatus().charges}/${u.getPulseStatus().maxCharges})`:`\u26A1 \u50AC\u5316\u539F\u59CB\u6C64 +${W(u.getManualCatalyzeGain())} RNA`}</button>
        <button class="ghost ${u.getPulseStatus().unlocked?"":"hidden"}" id="btnPulseMenu" title="\u8109\u51B2\u5206\u6D41\u4E0E\u65E5\u5E38\u5951\u7EA6" style="padding:8px 10px">\u2699</button>
      </div>
    </div>

    <div class="panel-header">
      <div>
        <h2>\u6F14\u5316\u5361\u5305\u5546\u5E97</h2>
        <div class="panel-sub">\u5361\u5305\u9700\u6309\u6F14\u5316\u9636\u6BB5\u9010\u4E00\u89E3\u9501\uFF1B\u4EF7\u683C\u4E0E\u4EA7\u51FA\u66F2\u7EBF\u5DF2\u8C03\u4F18\uFF0C\u5F62\u6210\u7A33\u5B9A\u7684\u6302\u673A \u2192 \u5F00\u5305 \u2192 \u5408\u6210\u95ED\u73AF</div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
        <button class="${f.pendingClaimableCount>0?"gold":"primary"}" id="btnOpenShareModal">\u{1F381} \u5206\u4EAB\u9886\u5361\u5305${f.pendingClaimableCount>0?` (${f.pendingClaimableCount})`:""}</button>
        <button class="ghost" id="btnOpenRoadmapHead">\u{1F9ED} \u67E5\u770B\u5B8C\u6574 ${u.data.tiers.length} \u9636\u83B7\u53D6\u6D41\u7A0B</button>
      </div>
    </div>

    ${h}
    <div class="packs-grid">${m}</div>
  `;let z=document.getElementById("btnGoStarMapFromPacks");z&&(z.onclick=()=>{E.click(),l.statsSub="prestige",ve("stats")});let P=document.getElementById("btnDismissP0StarMap");P&&(P.onclick=()=>{try{localStorage.setItem("ce_v4_p0_starmap_dismissed","1")}catch{}document.getElementById("p0StarMapTip")?.remove()});let x=document.getElementById("btnQuickRedeemInvite");x&&(x.onclick=async()=>{try{if(H()){let T=await ga({op:"referral_op",sub:"bind_invite",refCode:y});l.serverRef&&T?.inviterCode&&(l.serverRef.referredBy=T.inviterCode)}else{let T=At();u.redeemInviteCode(y,T.playerName)}l.pendingRefCode="",E.milestone(),pe()||ft(x,{color:["#fbbf24","#34d399","#38bdf8","#ffffff"],count:40,speed:6}),B("\u5DF2\u9886\u65B0\u4EBA\u793C\u5305\uFF1A\u539F\u59CB\u6C64\u5238 \xD72 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD71 + 150 RNA\uFF01","gold"),yt(),U(),Je()}catch(T){B(T.message,"warn")}});let v=document.getElementById("btnOpenShareModal");v&&(v.onclick=()=>{E.click(),Je()});let b=document.getElementById("btnCoachAction");b&&(b.onclick=()=>{E.click(),i.actionType==="free_soup"?Pt("soup",{useFree:!0,count:1}):i.actionType==="evolve_stage"?(l.evolveStage=i.actionPayload,l.evolveOnlyReady=!1,ve("evolve")):i.actionType==="tab"&&ve(i.actionPayload)}),document.getElementById("btnOpenRoadmapHead").onclick=()=>{E.click(),ve("roadmap")};let C=document.getElementById("btnMutagenGoTrials");C&&(C.onclick=()=>{E.click(),ve("trials")}),s.querySelectorAll("[data-toggle-mutagen]").forEach(T=>{T.onclick=()=>{let V=T.dataset.toggleMutagen;try{let O=u.state.activeMutagen===V?null:V;u.setActiveMutagen(O),H()&&Rc(O),O===null?B(`\u5DF2\u53D6\u6D88\u6FC0\u6D3B\u300C${we[V].name}\u300D`,""):B(`\u5DF2\u6FC0\u6D3B\u300C${we[V].name}\u300D\uFF0C\u4E0B\u6B21\u5F00\u5305\u751F\u6548\uFF01`,"good"),E.click(),s.querySelectorAll("[data-toggle-mutagen]").forEach(D=>{let j=D.dataset.toggleMutagen,$=we[j],S=O===j;D.classList.toggle("active",S),$&&be(D,fe(`${$.icon} ${$.name} \xD7${u.getMutagenCount(j)}${S?" \xB7 \u5DF2\u6FC0\u6D3B":""}`))});let ee=document.getElementById("mutagenStatusTip");ee&&be(ee,fe(O?`\u4E0B\u6B21\u5F00\u5305\u5C06\u6D88\u8017 1 \u652F\u300C${we[O]?.name||""}\u300D\uFF1A${we[O]?.short||""}`:"\u70B9\u9009\u6FC0\u6D3B\u540E\u5F00\u5305\u81EA\u52A8\u6D88\u8017 1 \u652F"))}catch(O){B(O.message,"warn")}}}),s.querySelectorAll("[data-jump-roadmap]").forEach(T=>{T.onclick=()=>{E.click(),l.roadmapFocusStage=Number(T.dataset.jumpRoadmap),ve("roadmap")}}),s.querySelectorAll("[data-goto-roadmap]").forEach(T=>{T.onclick=()=>{E.click(),ve("roadmap")}});let M=document.getElementById("btnClaimFocusMile");M&&(M.onclick=()=>bn(M.dataset.claimMile,M));let R=document.getElementById("btnViewAllMiles");R&&(R.onclick=()=>{E.click(),ve("stats")}),document.getElementById("btnCatalyze").onclick=async T=>{let V=T.currentTarget;if(u.getPulseStatus().unlocked){await ce(V,async()=>{try{let S=l.pulseMode||"balanced",L=H()?(await Ve(la,{ops:[{op:"era_pulse",mode:S}]}))?.results?.[0]:u.triggerEraPulse(S);if(L&&L.ok===!1)throw new Error(L.error||"\u8109\u51B2\u5931\u8D25");E.milestone();let q=Fe(L?.gainedRes||{}),G=[];L?.pushedSec&&G.push(`\u5B75\u5316/\u79D1\u7814 -${Math.round(L.pushedSec/60)}m`),L?.essBonus&&G.push(`\u7CBE\u7CB9 +${L.essBonus}`),L?.combatBuffGranted&&G.push("\u6218\u610F +8%"),B(`\u26A1 \u5171\u632F\u8109\u51B2\uFF1A${q}${G.length?` \xB7 ${G.join(" \xB7 ")}`:""}`,"good"),U({full:!0})}catch(S){B(S.message,"warn")}});return}let ee=u.manualCatalyze();if(ee<=0)return;H()&&Pc(1),E.click();let D=V.getBoundingClientRect(),j=T.clientX||D.left+D.width/2,$=T.clientY||D.top;vo(j,$-10,`+${W(ee)} RNA`,"#fbbf24"),ot(j,$,{color:["#fbbf24","#38bdf8","#ffffff"],count:10,speed:3.1,gravity:.09,size:3,decay:.03}),U({full:!1})};let F=document.getElementById("btnPulseMenu");F&&(F.onclick=()=>ir()),l.packBuyBtns=[...s.querySelectorAll("[data-buy-pack]")],l.packBuyBtns.forEach(T=>{T.onclick=()=>{let V=T.dataset.buyPack,O=T.dataset.free==="1",ee=T.dataset.ticket==="1",D=Number(T.dataset.times||1);Pt(V,{useFree:O,useTicket:ee,count:D,triggerEl:T})}})}async function ir(){let s=u.getPulseStatus(),e=s.dailyContracts||{evo:0,exp:0,trial:0,claimed:!1},t=!e.claimed&&(e.evo||0)>=1&&(e.exp||0)>=1&&(e.trial||0)>=1,a=l.pulseMode||"balanced",i=document.getElementById("detailOverlay"),r=document.getElementById("detailModal");if(!i||!r)return;r.className="box",r.style.maxWidth="500px",r.style.width="100%",r.dataset.modalKind="pulse",r.innerHTML=`
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px">
      <h3 style="margin:0">\u26A1 \u7EAA\u5143\u5171\u632F\u8109\u51B2 & \u65E5\u5E38\u5951\u7EA6</h3>
      <button type="button" class="ghost" id="btnClosePulseModal">\u5173\u95ED</button>
    </div>
    <div class="muted" style="font-size:12.5px;margin-bottom:10px">
      \u5145\u80FD\uFF1A<b>${s.charges}/${s.maxCharges}</b>\uFF08\u5951\u7EA6\u53EF\u6EA2\u51FA\u81F3 ${s.overflowCap}\uFF09\xB7 \u6BCF 4h +1 \xB7 \u4E0B\u6B21 ${s.nextSec>0?Me(s.nextSec*1e3):"\u5DF2\u6EE1"} \xB7 \u7D2F\u8BA1 ${s.totalUsed} \u6B21${s.combatBuff?' \xB7 <b style="color:var(--gold)">\u6218\u610F+8%\u5F85\u89E6\u53D1</b>':""}
    </div>
    <div style="margin-bottom:12px">
      <div style="font-weight:700;font-size:12.5px;margin-bottom:6px">\u8D44\u6E90\u5206\u6D41\u6A21\u5F0F\uFF08\u2265\u7B2C3\u9636\u751F\u6548\uFF09</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button class="pill ${a==="balanced"?"active":""}" data-pulse-mode="balanced">\u5747\u8861 70/30</button>
        <button class="pill ${a==="high"?"active":""}" data-pulse-mode="high">100% \u5F53\u524D\u9636</button>
        <button class="pill ${a==="prev"?"active":""}" data-pulse-mode="prev">100% \u4E0A\u4E00\u9636</button>
      </div>
    </div>
    <div class="box" style="margin-bottom:12px;font-size:12px;line-height:1.6">
      <b>4 \u5927\u79D1\u7814\u8054\u52A8\uFF1A</b><br>
      \u{1F9EA} \u50AC\u5316\u9176\uFF1A\u4EA7\u901F \xD7${s.bioMult.toFixed(2)} \xB7 \u2728 \u84B8\u998F\uFF1A${s.mutagenEvery3?"\u5DF2\u6FC0\u6D3B(\u6BCF3\u6B21\u8D60\u8BF1\u53D8\u5242+150\u7CBE\u7CB9)":"\u9700Lv2"}<br>
      \u23F1\uFE0F \u70ED\u573A\uFF1A${s.pushSec?`\u5DF2\u6FC0\u6D3B(\u63A8\u5B75\u5316/\u79D1\u7814 ${Math.round(s.pushSec/60)}m)`:"\u9700Lv1"} \xB7 \u2694\uFE0F \u6DF1\u6E0A\uFF1A${s.grantsCombatBuff?"\u5DF2\u6FC0\u6D3B(\u9644\u4E0B\u573A+8%\u6218\u610F)":"\u9700Lv1"}
    </div>
    <div class="box" style="font-size:12.5px">
      <div style="font-weight:700;margin-bottom:6px">\u{1F4CB} \u4ECA\u65E5\u6F14\u5316\u5951\u7EA6\uFF08\u5956\u52B1 +2 \u8109\u51B2\u5145\u80FD\uFF09</div>
      <div>${(e.evo||0)>=1?"\u2713":"\u25CB"} \u5408\u6210\u8FDB\u5316 (${e.evo||0}/1) \xB7 ${(e.exp||0)>=1?"\u2713":"\u25CB"} \u6D3E\u9063\u9886\u5956 (${e.exp||0}/1) \xB7 ${(e.trial||0)>=1?"\u2713":"\u25CB"} \u8BD5\u70BC/\u626B\u5854 (${e.trial||0}/1)</div>
      <button class="${t?"gold":""}" id="btnClaimContract" style="margin-top:8px;width:100%" ${t?"":"disabled"}>${e.claimed?"\u4ECA\u65E5\u5DF2\u9886\u53D6":t?"\u{1F381} \u9886\u53D6 +2 \u8109\u51B2\u5145\u80FD":"\u5B8C\u6210\u540E\u53EF\u9886\u53D6"}</button>
    </div>
  `,i.classList.remove("hidden"),i.onclick=o=>{o.target===i&&!l.tutorialModal.open&&r.dataset.modalKind==="pulse"&&i.classList.add("hidden")},r.querySelector("#btnClosePulseModal").onclick=()=>i.classList.add("hidden"),r.querySelectorAll("[data-pulse-mode]").forEach(o=>{o.onclick=()=>{l.pulseMode=o.dataset.pulseMode,E.click(),ir()}});let c=r.querySelector("#btnClaimContract");c&&(c.onclick=()=>ce(c,async()=>{try{let o=H()?(await Ve(la,{ops:[{op:"claim_daily_contract"}]}))?.results?.[0]:u.claimDailyContract();if(o&&o.ok===!1)throw new Error(o.error||"\u9886\u53D6\u5931\u8D25");E.milestone(),B(`\u5DF2\u9886\u53D6 +${o?.added??2} \u8109\u51B2\u5145\u80FD\uFF01\u5F53\u524D ${o?.charges??u.getPulseStatus().charges}`,"good"),U({full:!0}),ir()}catch(o){B(o.message,"warn")}}))}async function gn(){let s=u.getEssence(),e=u.state.dailyEssExch?.count||0,t=document.getElementById("detailOverlay"),a=document.getElementById("detailModal");!t||!a||(a.className="box",a.style.maxWidth="500px",a.style.width="100%",a.dataset.modalKind="distill",a.innerHTML=`
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px">
      <h3 style="margin:0">\u2697\uFE0F \u7CBE\u7CB9\u84B8\u998F\u8BF1\u53D8\u5242</h3>
      <button type="button" class="ghost" id="btnCloseDistill">\u5173\u95ED</button>
    </div>
    <div class="muted" style="font-size:12.5px;margin-bottom:10px">
      \u5F53\u524D\u57FA\u56E0\u7CBE\u7CB9\uFF1A<b style="color:var(--gold)">${W(s)}</b> \xB7 \u4ECA\u65E5\u5DF2\u84B8\u998F\uFF1A<b>${e}/2</b>\uFF08\u8DE8\u8F6E\u56DE\u5171\u4EAB\u65E5\u9650\uFF09
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(135px,1fr));gap:8px">
      ${Rs.map(i=>{let r=i.id==="shiny"?1200:500,c=e<2&&s>=r;return`<button class="${c?"primary":""}" data-distill-mut="${i.id}" ${c?"":"disabled"} style="display:flex;flex-direction:column;gap:3px;align-items:center;padding:10px">
          <span>${i.icon} ${A(i.name)}</span>
          <span class="mono" style="font-size:12px">${r} \u7CBE\u7CB9</span>
        </button>`}).join("")}
    </div>
  `,t.classList.remove("hidden"),t.onclick=i=>{i.target===t&&!l.tutorialModal.open&&a.dataset.modalKind==="distill"&&t.classList.add("hidden")},a.querySelector("#btnCloseDistill").onclick=()=>t.classList.add("hidden"),a.querySelectorAll("[data-distill-mut]").forEach(i=>{i.onclick=()=>ce(i,async()=>{try{let r=i.dataset.distillMut;H()?await za({op:"distill_mutagen",mutagenId:r}):u.distillMutagen(r),E.milestone(),B(`\u5DF2\u84B8\u998F 1 \u74F6\u300C${we[r]?.name||r}\u300D`,"good"),U({full:!0}),gn()}catch(r){B(r.message,"warn")}})}))}async function bn(s,e){if(H()){try{let t=u.claimMilestone(s);E.milestone(),e&&ft(e,{color:["#fbbf24","#fde68a","#34d399","#38bdf8","#ffffff"],count:38,speed:5.8}),B(`\u91CC\u7A0B\u7891\u300C${t.title}\u300D\u5956\u52B1\u5DF2\u9886\u53D6\uFF1A${Fe(t.reward)}`,"gold"),Te(),U({full:!0}),Tt({op:"claim_reward",kind:"milestone",id:s}).then(()=>{u&&U({full:!1})}).catch(a=>B(a.message,"warn"))}catch(t){B(t.message,"warn")}return}await ce(e,async()=>{try{let t=u.claimMilestone(s);E.milestone(),e&&ft(e,{color:["#fbbf24","#fde68a","#34d399","#38bdf8","#ffffff"],count:38,speed:5.8}),B(`\u91CC\u7A0B\u7891\u300C${t.title}\u300D\u5956\u52B1\u5DF2\u9886\u53D6\uFF1A${Fe(t.reward)}`,"gold"),Te(),U()}catch(t){B(t.message,"warn")}})}function yn(){let s=u.getBoardRateSummary(),e=s.eval,t=[];for(let i=0;i<s.capacity;i++){let r=e.slots[i];if(r){let c=va[r.card.trait];t.push(`
        <div class="eco-slot">
          <div class="slot-card-frame">${bt(r.card,{clickable:!0,showQty:!0,showRate:!1})}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;gap:4px">
            <span class="role-badge" title="${A(c?.desc||"")}">${c?.role||r.card.traitZh}</span>
            <span class="mono" style="color:var(--good);font-weight:700">+${W(r.finalRate)} ${r.card.resZh}/s</span>
          </div>
          <div class="slot-buffs">
            ${r.buffTags.map(o=>`<span class="buff-tag">${A(o)}</span>`).join("")||'<span class="muted" style="font-size:10px">\u65E0\u76F8\u90BB\u589E\u76CA</span>'}
          </div>
          <div class="slot-actions">
            <button data-move-slot="${i}" data-move-dir="-1" ${i===0?"disabled":""} title="\u5DE6\u79FB">\u2190</button>
            <button data-move-slot="${i}" data-move-dir="1" ${i===e.slots.length-1?"disabled":""} title="\u53F3\u79FB">\u2192</button>
            <button class="danger" data-unequip="${r.id}">\u4E0B\u9635</button>
          </div>
        </div>
      `)}else t.push(`
        <div class="eco-slot empty" data-open-eco-picker="${i}">
          <div style="font-size:22px">\uFF0B</div>
          <div style="font-size:12px;font-weight:700">\u69FD\u4F4D ${i+1}</div>
          <div style="font-size:11px">\u70B9\u51FB\u9009\u62E9\u5361\u724C\u4E0A\u9635</div>
        </div>
      `)}for(let i of s.dormantSlots||[]){let r=u.cardById[i.id];r&&t.push(`
      <div class="eco-slot dormant">
        <div class="slot-card-frame">${bt(r,{clickable:!0,showQty:!0,showRate:!1})}</div>
        <div class="v4-dormant-pill">\u5DF2\u8D2D\xB7\u4F11\u7720\uFF08\u8FD8\u5DEE ${i.needPrestige} \u6B21\u8F6E\u56DE\u81EA\u52A8\u6FC0\u6D3B\uFF09</div>
        <div class="muted" style="font-size:10.5px;text-align:center">\u6309\u4ED3\u5E93\u540E\u5907\u4EA7\u51FA\u7ED3\u7B97\uFF08\u4E0D\u8BA1\u5165\u76D8\u9762\u7F81\u7ECA\uFF09</div>
        <div class="slot-actions">
          <button class="danger" data-unequip="${i.id}">\u4E0B\u9635</button>
        </div>
      </div>
    `)}let a=s.activeSynergies.map(i=>{let r=!!i.activeTier,c=r?`\u5DF2\u6FC0\u6D3B(${i.activeTier.count})\uFF1A${i.activeTier.summary}`:`\u4E0B\u4E00\u6863(${i.nextTier.count})\uFF1A${i.nextTier.summary}`;return`
      <div class="synergy-chip ${r?"active":""}" style="--sc:${i.color}">
        <div class="synergy-top">
          <span>${i.icon} ${i.name}</span>
          <span class="mono">${i.count} / ${i.nextTier?i.nextTier.count:i.activeTier.count}</span>
        </div>
        <div class="synergy-desc">${A(c)}</div>
      </div>
    `}).join("");return{sum:s,html:`
      <div class="eco-section-bar">
        <div class="pill-group">
          ${[0,1,2].map(i=>`<button class="pill ${u.state.activePreset===i?"active":""}" data-preset="${i}">\u9884\u8BBE ${i+1}</button>`).join("")}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="primary" id="btnAutoBoard">\u2728 \u4E00\u952E\u6700\u4F18\u4E0A\u9635</button>
          <button id="btnClearBoard">\u6E05\u7A7A\u751F\u6001\u76D8</button>
        </div>
      </div>
      <div class="synergy-bar">${a}</div>
      <div class="eco-board-grid">${t.join("")}</div>
    `}}function vn(s){if(!s)return;s.querySelectorAll("[data-card-id]").forEach(a=>{a.onclick=()=>et(a.dataset.cardId)}),s.querySelectorAll("[data-preset]").forEach(a=>{a.onclick=()=>{E.click();let i=Number(a.dataset.preset);try{u.switchPreset(i),H()&&pa(),os(),U({full:!1})}catch(r){B(r.message,"warn")}}});let e=s.querySelector("#btnAutoBoard");e&&(e.onclick=()=>{try{u.autoBuildBoard(),H()&&pa(),E.click(),B("\u5DF2\u6309\u4EA7\u51FA\u4E0E 2/4 \u8C31\u7CFB\u7F81\u7ECA\u81EA\u52A8\u6392\u5E03\u751F\u6001\u76D8\uFF01","good"),os(),U({full:!1})}catch(a){B(a.message,"warn")}});let t=s.querySelector("#btnClearBoard");t&&(t.onclick=()=>{try{u.clearBoard(),H()&&pa(),E.click(),os(),U({full:!1})}catch(a){B(a.message,"warn")}}),s.querySelectorAll("[data-unequip]").forEach(a=>{a.onclick=()=>{try{u.unequipCard(a.dataset.unequip),H()&&pa(),E.click(),os(),U({full:!1})}catch(i){B(i.message,"warn")}}}),s.querySelectorAll("[data-move-slot]").forEach(a=>{a.onclick=()=>{let i=Number(a.dataset.moveSlot),r=Number(a.dataset.moveDir);try{u.moveBoardSlot(i,i+r),H()&&pa(),E.click(),os(),U({full:!1})}catch(c){B(c.message,"warn")}}}),s.querySelectorAll("[data-open-eco-picker]").forEach(a=>{a.onclick=()=>Nc()})}function os(){let s=document.getElementById("ecoBoardPane");if(!s||!u)return;let{sum:e,html:t}=yn();s.innerHTML=t,vn(s);let a=document.getElementById("ecoSumCount"),i=document.getElementById("ecoSumBoard"),r=document.getElementById("ecoSumBench");a&&be(a,fe(`\u69FD\u4F4D ${e.count} / ${e.capacity}`)),i&&be(i,fe(`\u76D8\u9762 ${W(e.boardTotal)}/s`)),r&&be(r,fe(`\u4ED3\u5E93 ${W(e.benchTotal)}/s`))}function Rt(){if(!u)return;let s=document.getElementById("mainView"),e=yn(),t=e.sum,a=u.getExpeditions(),i=u.getExpeditionRefreshCooldownMs(),r=a.map(o=>{let n=u.affById[o.reqAff]?.zh||o.reqAff,d=o.reqTrait?u.data.traits.find(f=>f.id===o.reqTrait)?.zh||o.reqTrait:null,p=o.rewardType==="ticket"?`\u{1F39F}\uFE0F ${u.packById[o.rewardPackId]?.zh||"\u5361\u5305"}\u5238 \xD71 + ${W(o.rewardResAmt)} ${u.resById[o.rewardRes]?.zh||""}`:o.rewardType==="card"?`\u{1F9EC} \u7F3A\u53E3\u4EB2\u4EE3\u5361 \xD71 + ${W(o.rewardResAmt)} ${u.resById[o.rewardRes]?.zh||""}`:`\u{1F4E6} ${W(o.rewardResAmt)} ${u.resById[o.rewardRes]?.zh||""}`,m=o.status==="completed"?100:o.status==="running"?Math.min(100,o.elapsedSec/o.durationSec*100):0,g=o.status==="running"?Math.max(0,(o.durationSec-o.elapsedSec)/(o.speedMult||1)):0,h=o.kind==="long"?"\u8FDC\u5F81":o.kind==="medium"?"\u91C7\u6837":"\u52D8\u63A2";return`
      <div class="exp-card ${o.status==="completed"?"done":o.status==="running"?"running":""}" data-exp-uid="${o.uid}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <div>
            <span class="badge">${h} \xB7 S${o.tierStage||1}</span>
            <b style="margin-left:4px">${A(o.title)}</b>
          </div>
          <span class="muted mono" style="font-size:11px">\u9700 ${o.slotsNeed} \u5F20</span>
        </div>
        <div class="muted" style="font-size:12px">${A(o.desc)}</div>
        <div class="exp-tags">
          <span class="exp-tag">\u5339\u914D\u8C31\u7CFB\uFF1A${n}</span>
          ${d?`<span class="exp-tag">\u52A0\u5206\u7279\u6027\uFF1A${d}</span>`:""}
          ${o.minStage>1?`<span class="exp-tag">\u2265 \u7B2C ${o.minStage} \u9636</span>`:""}
          <span class="exp-tag">\u57FA\u7840\u8017\u65F6\uFF1A${Me(o.durationSec*1e3)}</span>
        </div>
        <div style="font-size:12px"><b>\u5956\u52B1\uFF1A</b><span style="color:var(--gold)">${A(p)}</span></div>
        ${o.status==="running"?`
          <div class="exp-prog"><i data-exp-bar style="width:${m.toFixed(1)}%"></i></div>
          <div style="display:flex;justify-content:space-between;font-size:11px" class="muted mono">
            <span data-exp-timer>\u5269\u4F59 ${Me(g*1e3)}\uFF08${(o.speedMult||1).toFixed(1)}\xD7\u901F\uFF09</span>
            <span>\u5927\u6210\u529F ${Math.round((o.greatChance||.15)*100)}%</span>
          </div>
          <div class="exp-actions">
            <button disabled>\u6D3E\u9063\u4E2D\uFF1A${o.assigned.map(f=>A(u.cardById[f]?.zh||f)).join("\u3001")}</button>
            <button class="danger" style="flex:0 0 auto" data-recall-exp="${o.uid}" title="\u7ACB\u5373\u653E\u5F03\u672C\u8F6E\u5956\u52B1\u5E76\u91CA\u653E\u9501\u5B9A\u5361\u724C">\u53EC\u56DE</button>
          </div>
        `:o.status==="completed"?`
          <div class="exp-prog"><i style="width:100%"></i></div>
          <div class="exp-actions">
            <button class="gold" data-claim-exp="${o.uid}">\u{1F381} \u9886\u53D6\u5956\u52B1\uFF08\u542B\u5927\u6210\u529F\u5224\u5B9A\uFF09</button>
          </div>
        `:`
          <div class="exp-actions">
            <button class="good" data-quick-exp="${o.uid}">\u{1F916} \u667A\u80FD\u6311\u95F2\u7F6E\u5361\u51FA\u53D1</button>
            <button data-pick-exp="${o.uid}">\u624B\u52A8\u9009\u5361</button>
          </div>
        `}
      </div>
    `}).join("");s.innerHTML=`
    <div class="panel-header">
      <div>
        <h2>\u{1F9EC} \u6D3B\u8DC3\u751F\u6001\u76D8\u4E0E 6 \u8C31\u7CFB\u7F81\u7ECA</h2>
        <div class="panel-sub">\u4E0A\u9635\u5361\u4EAB\u6709 100% \u4EA7\u51FA + \u76F8\u90BB\u589E\u76CA + \u53CC\u8C31\u7CFB\u516D\u8292\u661F\uFF08\u771F\u5B9E\u22653+3\uFF0C\u5747\u8861\u6865\u52A9\u5355\u8C31\u7CFB\uFF09\uFF1B\u672A\u4E0A\u9635\u4F4E\u9636\u5361(s\u2264H-2)\u4ED3\u5E93\u4EA7\u51FA\u63D0\u5347\u81F3 35%\uFF01</div>
      </div>
      <div class="eco-summary-pills">
        <span class="badge" id="ecoSumCount" style="padding:4px 10px">\u69FD\u4F4D ${t.count} / ${t.capacity}</span>
        <span class="badge" id="ecoSumBoard" style="padding:4px 10px;color:var(--good)">\u76D8\u9762 ${W(t.boardTotal)}/s</span>
        <span class="badge" id="ecoSumBench" style="padding:4px 10px">\u4ED3\u5E93 ${W(t.benchTotal)}/s</span>
        ${t.eval?.trophicBonus>0?`<span class="badge" style="padding:4px 10px;color:var(--gold)">\u57FA\u77F3+${Math.round(t.eval.trophicBonus*100)}%</span>`:""}
        ${t.eval?.activeCombos?.length?`<span class="badge" style="padding:4px 10px;color:#38bdf8">\u53CC\u6838\xD7${t.eval.activeCombos.length}</span>`:""}
      </div>
    </div>

    <div id="ecoBoardPane">${e.html}</div>

    <div class="panel-header" style="margin-top:12px">
      <div>
        <h2>\u{1F9ED} \u95F2\u7F6E\u5361\u6F14\u5316\u6D3E\u9063\u59D4\u6258</h2>
        <div class="panel-sub">\u4F18\u5148\u6D3E\u51FA\u95F2\u7F6E\u5361\u4E0E\u591A\u4F59\u526F\u672C\uFF08\u81EA\u52A8\u4FDD\u62A4\u751F\u6001\u76D8\u6838\u5FC3 1 \u5F20\uFF09\uFF1B\u6D3E\u300C\u8FDF\u7F13\u300D\u7279\u6027\u53EF\u5927\u5E45\u52A0\u901F\uFF0C\u5339\u914D\u8C31\u7CFB/\u7279\u6027\u63D0\u5347\u5927\u6210\u529F\u7387\uFF01</div>
      </div>
      <div style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;max-width:100%">
        <select class="select-input" id="expWishlistSel" aria-label="\u6D3E\u9063\u5FC3\u613F\u5355" style="max-width:200px;min-width:0;font-size:12px;padding:6px 8px">
          <option value="">\u{1F3AF} \u81EA\u52A8\u8865\u7F3A\uFF08\u5FC3\u613F\u5355\uFF1A\u65E0\uFF09</option>
          ${u.data.cards.filter(o=>o.recipe&&o.stage<=Math.max(1,u.getHighestUnlockedStage())+1).sort((o,n)=>n.stage-o.stage||o.id.localeCompare(n.id)).map(o=>`<option value="${o.id}" ${u.state.expWishlist===o.id?"selected":""}>S${o.stage} ${A(re()==="en"&&o.name||o.zh)}</option>`).join("")}
        </select>
        <button id="btnRefreshExp">${i===0?"\u{1F504} \u514D\u8D39\u5237\u65B0\u59D4\u6258":`\u{1F504} \u5237\u65B0\u59D4\u6258 (${u.getExpeditionRefreshCost()} RNA / ${Me(i)}\u540E\u514D\u8D39)`}</button>
      </div>
    </div>

    <div class="exp-grid">${r}</div>
  `,vn(document.getElementById("ecoBoardPane"));let c=document.getElementById("expWishlistSel");c&&(c.onchange=async()=>{let o=c.value||"",n=u.state.expWishlist||"";c.disabled=!0;try{H()?await Ra({op:"exp_op",sub:"wishlist",cardId:o}):(u.state.expWishlist=o,u.save()),E.click();let d=o?u.data.cardById?.[o]:null;B(d?`\u6D3E\u9063\u5FC3\u613F\u5355\u5DF2\u8BBE\u4E3A\uFF1AS${d.stage} ${re()==="en"&&d.name||d.zh}`:"\u5DF2\u6062\u590D\u81EA\u52A8\u8865\u7F3A\u6D3E\u9063","good")}catch(d){c.value=n,B(d.message,"warn")}finally{c.disabled=!1}}),document.getElementById("btnRefreshExp").onclick=o=>ce(o.currentTarget,async()=>{try{H()?await Ra({op:"exp_op",sub:"refresh",free:i===0}):u.refreshOpenExpeditions(),E.click(),B("\u672A\u5F00\u59CB\u7684\u59D4\u6258\u5DF2\u5237\u65B0\uFF01","good"),Rt(),U()}catch(n){B(n.message,"warn")}}),s.querySelectorAll("[data-quick-exp]").forEach(o=>{o.onclick=()=>ce(o,async()=>{let n=o.dataset.quickExp,d=u.autoPickExpeditionTeam(n),p=u.getExpeditions().find(m=>m.uid===n);if(d.length<p.slotsNeed){B(`\u7A7A\u95F2\u53EF\u6D3E\u9063\u5361\u724C\u4E0D\u8DB3\uFF08\u9700\u8981 ${p.slotsNeed} \u5F20\u672A\u4E0A\u9635\u6216\u591A\u4F59\u526F\u672C\uFF0C\u5F53\u524D\u4EC5 ${d.length} \u5F20\uFF09`,"warn");return}try{let m=.15,g=p.durationSec;if(H()){let h=await Ra({op:"exp_op",sub:"start",uid:n,cardIds:d});m=h.exp?.greatChance??m,g=h.exp?h.exp.durationSec/(h.exp.speedMult||1):g}else{let h=u.startExpedition(n,d);m=h.eval.greatChance,g=h.eval.effectiveSec}ze("expedition_started",{kind:p.kind}),E.click(),B(`\u5DF2\u51FA\u53D1\uFF01\u5927\u6210\u529F\u7387 ${Math.round(m*100)}%\uFF08\u9884\u8BA1 ${Me(g*1e3)}\uFF09`,"good"),Rt(),U()}catch(m){B(m.message,"warn")}})}),s.querySelectorAll("[data-recall-exp]").forEach(o=>{o.onclick=async()=>{await Wt({title:"\u786E\u8BA4\u53EC\u56DE\u59D4\u6258\uFF1F",message:"\u5C06\u653E\u5F03\u672C\u6B21\u59D4\u6258\u8FDB\u5EA6\u4E0E\u5956\u52B1\uFF0C\u5E76\u7ACB\u5373\u91CA\u653E\u9501\u5B9A\u7684\u5361\u724C\u3002",confirmText:"\u786E\u8BA4\u53EC\u56DE",cancelText:"\u53D6\u6D88",danger:!0})&&await ce(o,async()=>{try{H()?await Ra({op:"exp_op",sub:"recall",uid:o.dataset.recallExp}):u.recallExpedition(o.dataset.recallExp),E.click(),B("\u5DF2\u53EC\u56DE\u59D4\u6258\uFF0C\u5361\u724C\u5DF2\u89E3\u9664\u9501\u5B9A",""),Rt(),U()}catch(d){B(d.message,"warn")}})}}),s.querySelectorAll("[data-pick-exp]").forEach(o=>{o.onclick=()=>Oc(o.dataset.pickExp)}),s.querySelectorAll("[data-claim-exp]").forEach(o=>{o.onclick=()=>ce(o,async()=>{try{let n;if(H()){let p=await Ra({op:"exp_op",sub:"claim",uid:o.dataset.claimExp});n={...p,resZh:u.resById[p.res]?.zh||p.res,bonusCards:(p.bonusCards||[]).map(m=>({card:u.cardById[m.cardId],variant:m.variant,isNew:m.isNew})).filter(m=>m.card)}}else n=u.claimExpedition(o.dataset.claimExp);n.isGreat?(E.milestone(),Ta(o,{stage:4,variant:"shiny",color:"#fbbf24",onBurst:()=>E.firework(.8)})):E.recycle();let d=[`+${W(n.resGain)} ${n.resZh}`];n.ticketGained&&d.push(`\u{1F39F}\uFE0F ${n.ticketGained.zh}\u5238 \xD71`);for(let p of n.bonusCards)d.push(`${p.card.zh}${p.variant==="shiny"?"(\u95EA\u5149)":""}`);B(`${n.isGreat?"\u{1F31F} \u5927\u6210\u529F\uFF01":"\u59D4\u6258\u5B8C\u6210\uFF01"}${d.join(" \xB7 ")}`,n.isGreat?"gold":"good"),Rt(),U()}catch(n){B(n.message,"warn")}})})}function Nc(){let s=document.getElementById("detailOverlay"),e=document.getElementById("detailModal");e.className="picker-modal",e.style.maxWidth="",e.style.width="";let t=u.data.cards.filter(a=>u.getTotalCopies(a.id)>0&&!u.isOnBoard(a.id)).map(a=>({card:a,rate:u.getCardRate(a.id)})).sort((a,i)=>i.rate-a.rate);e.innerHTML=`
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
      <div>
        <h3 style="margin:0">\u9009\u62E9\u4E0A\u9635\u5361\u724C</h3>
        <div class="muted" style="font-size:12px">\u70B9\u51FB\u5373\u53EF\u653E\u5165\u751F\u6001\u76D8\uFF0C\u4EAB\u6709 100% \u4EA7\u51FA\u5E76\u89E6\u53D1\u8C31\u7CFB\u7F81\u7ECA\u4E0E\u7AD9\u4F4D\u52A0\u6210</div>
      </div>
      <button class="ghost" id="btnClosePicker">\u2715</button>
    </div>
    <div class="picker-grid">
      ${t.length?t.map(({card:a})=>{let i=va[a.trait];return`
          <button class="picker-item" style="--rc:${a.color}" data-pick-board="${a.id}">
            <div style="display:flex;align-items:center;gap:8px;min-width:0">
              ${pe()?"":`<div class="picker-thumb">${wt(a)}</div>`}
              <div style="min-width:0">
                <div style="font-weight:700;font-size:13px">${A(a.zh)} <span class="badge rarity" style="--rc:${a.color}">${a.rarity}</span></div>
                <div class="muted" style="font-size:11px">${a.affZh.join("/")} \xB7 ${i?.role||a.traitZh}</div>
              </div>
            </div>
            <span class="mono" style="color:var(--good);font-size:11px;flex-shrink:0">${W(a.rate)}/s</span>
          </button>
        `}).join(""):'<div class="muted">\u6CA1\u6709\u5176\u4ED6\u53EF\u4E0A\u9635\u7684\u5361\u724C\u4E86\uFF0C\u5148\u53BB\u5F00\u5361\u5305\u5427\uFF01</div>'}
    </div>
  `,s.classList.remove("hidden"),document.getElementById("btnClosePicker").onclick=()=>s.classList.add("hidden"),e.querySelectorAll("[data-pick-board]").forEach(a=>{a.onclick=()=>{try{u.equipCard(a.dataset.pickBoard),H()&&pa(),E.click(),s.classList.add("hidden"),Rt(),U()}catch(i){B(i.message,"warn")}}})}function Oc(s){let e=u.getExpeditions().find(c=>c.uid===s);if(!e||e.status!=="open")return;let t=document.getElementById("detailOverlay"),a=document.getElementById("detailModal");a.className="picker-modal",a.style.maxWidth="",a.style.width="";let i=[],r=()=>{let c={};for(let d of i)c[d]=(c[d]||0)+1;let o=vs(e,i,u),n=u.data.cards.filter(d=>d.stage>=e.minStage&&u.getAvailableForExpedition(d.id)>0).sort((d,p)=>{let m=(e.reqAff&&d.aff.includes(e.reqAff)?10:0)+(e.reqTrait&&d.trait===e.reqTrait?8:0)+(d.trait==="sluggish"?6:0);return(e.reqAff&&p.aff.includes(e.reqAff)?10:0)+(e.reqTrait&&p.trait===e.reqTrait?8:0)+(p.trait==="sluggish"?6:0)-m||d.stage-p.stage});a.innerHTML=`
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
        <div>
          <h3 style="margin:0">\u6D3E\u9063\u9009\u5361\uFF1A${A(e.title)}\uFF08${i.length}/${e.slotsNeed}\uFF09</h3>
          <div class="muted" style="font-size:12px">\u9884\u8BA1\u5927\u6210\u529F\uFF1A<b style="color:var(--gold)">${Math.round(o.greatChance*100)}%</b> \xB7 \u901F\u5EA6\u500D\u7387\uFF1A<b>${(o.speedMult*u.getExpeditionRelicSpeedMult()).toFixed(2)}\xD7</b>${u.getExpeditionRelicSpeedMult()>1?"\uFF08\u542B\u9057\u7269\u52A0\u901F\uFF09":""}\uFF08\u4EC5\u5217\u672A\u4E0A\u9635\u6216\u591A\u4F59\u7A7A\u95F2\u526F\u672C\uFF09</div>
        </div>
        <button class="ghost" id="btnClosePicker">\u2715</button>
      </div>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:center">
        <button class="good" id="btnConfirmExp" ${o.ok?"":"disabled"}>\u786E\u8BA4\u51FA\u53D1</button>
        <button id="btnClearPick">\u6E05\u7A7A\u91CD\u9009</button>
        <span class="muted" style="font-size:12px">${o.ok?o.matchedTags.join(" \xB7 "):A(o.reason)}</span>
      </div>
      <div class="picker-grid">
        ${n.length?n.map(d=>{let p=u.getAvailableForExpedition(d.id),m=c[d.id]||0,g=va[d.trait];return`
            <button class="picker-item ${m>0?"selected":""}" style="--rc:${d.color}" data-toggle-exp="${d.id}">
              <div style="display:flex;align-items:center;gap:8px;min-width:0">
                ${pe()?"":`<div class="picker-thumb">${wt(d)}</div>`}
                <div style="min-width:0">
                  <div style="font-weight:700;font-size:13px">${A(d.zh)} <span class="badge rarity" style="--rc:${d.color}">${d.rarity}</span></div>
                  <div class="muted" style="font-size:11px">${d.affZh.join("/")} \xB7 ${g?.role||d.traitZh}</div>
                </div>
              </div>
              <span class="mono" style="font-size:11px;flex-shrink:0">\u5DF2\u9009${m}/${p}</span>
            </button>
          `}).join(""):'<div class="muted">\u5F53\u524D\u6CA1\u6709\u6EE1\u8DB3\u6761\u4EF6\u7684\u7A7A\u95F2\u5361\u724C\uFF08\u751F\u6001\u76D8\u6838\u5FC3 1 \u5F20\u5DF2\u53D7\u4FDD\u62A4\uFF09\u3002</div>'}
      </div>
    `,document.getElementById("btnClosePicker").onclick=()=>t.classList.add("hidden"),document.getElementById("btnClearPick").onclick=()=>{i.length=0,r()},document.getElementById("btnConfirmExp").onclick=d=>ce(d.currentTarget,async()=>{try{H()?await Ra({op:"exp_op",sub:"start",uid:s,cardIds:[...i]}):u.startExpedition(s,i),ze("expedition_started",{kind:e.kind}),E.click(),t.classList.add("hidden"),B(`\u300C${e.title}\u300D\u5DF2\u51FA\u53D1\uFF01`,"good"),Rt(),U()}catch(p){B(p.message,"warn")}}),a.querySelectorAll("[data-toggle-exp]").forEach(d=>{d.onclick=()=>{let p=d.dataset.toggleExp,m=u.getAvailableForExpedition(p),g=i.filter(h=>h===p).length;i.length<e.slotsNeed&&g<m?i.push(p):g>0&&i.splice(i.indexOf(p),1),r()}})};r(),t.classList.remove("hidden")}function Fc(){let s=document.getElementById("mainView"),e=u.getStageRoadmap(),t=u.getNextStepGuide();if(s.innerHTML=`
    <div class="panel-header">
      <div>
        <h2>\u{1F9ED} ${u.data.tiers.length} \u9636\u6F14\u5316\u83B7\u53D6\u6D41\u7A0B</h2>
        <div class="panel-sub">\u5B8C\u6574\u5C55\u793A\u6BCF\u4E00\u9636\u7269\u79CD\u4EA7\u51FA\u4EC0\u4E48\u8D44\u6E90\u3001\u80FD\u4ECE\u54EA\u4E9B\u5361\u5305\u6389\u843D\u3001\u4EE5\u53CA\u5408\u6210\u8FDB\u5316\u6240\u9700\u6750\u6599\uFF08\u7B2C 7\u2013${u.data.tiers.length} \u9636\u4EC5\u9650\u5408\u6210\uFF09</div>
      </div>
      <button class="primary" id="btnGuideBack">${A(t.actionLabel)}</button>
    </div>

    <div class="roadmap-list">
      ${e.map(a=>{let i=a.canDropFromPack?a.dropPacks.map(r=>`<span class="roadmap-source-tag pack">${r.unlocked?"\u2713":"\u{1F512}"} ${r.zh} ${(r.prob*100).toFixed(r.prob<.01?1:0)}%</span>`).join(""):'<span class="roadmap-source-tag synth-only">\u4EC5\u9650\u5408\u6210\u8FDB\u5316\uFF08\u5361\u5305\u65E0\u6CD5\u5F00\u51FA\uFF09</span>';return`
          <div class="roadmap-card ${a.isNextFocus?"focus":""} ${a.unlocked?"unlocked":""}" style="--rc:${a.color}" id="rm-stage-${a.stage}">
            <div>
              <div style="display:flex;align-items:center;gap:6px">
                <span class="badge rarity" style="--rc:${a.color}">${a.rarity}</span>
                <b style="font-size:15px">${a.stage}. ${a.eraZh}</b>
              </div>
              <div class="muted mono" style="font-size:12px;margin-top:4px">
                \u5DF2\u6536\u96C6 ${a.discovered} / ${a.total} \xB7 ${a.unlocked?"\u5DF2\u89E3\u9501":a.isNextFocus?"\u4E0B\u4E00\u76EE\u6807":"\u672A\u5230\u8FBE"}
              </div>
              <div class="roadmap-samples">
                ${a.sampleCards.map(r=>pe()?`<button class="text-sample-chip ${r.discovered?"":"locked"}" style="--rc:${r.color}" data-inspect="${r.id}">${r.discovered?A(r.zh):"???"}</button>`:`<div class="roadmap-sample ${r.discovered?"":"locked"}" style="--rc:${r.color}" data-inspect="${r.id}" title="${r.discovered?r.zh:"\u672A\u53D1\u73B0\u7269\u79CD"}">
                      ${r.discovered?wt(r):ni(r)}
                    </div>`).join("")}
              </div>
            </div>

            <div style="min-width:0">
              <div style="margin-bottom:4px">
                <span class="muted" style="font-size:12px">\u4EA7\u51FA\u8D44\u6E90\uFF1A</span>
                <b style="color:${a.color}">${a.resZh}</b>
                <span class="muted" style="font-size:12px">\uFF08${a.nextUsage}\uFF09</span>
              </div>
              <div style="margin-bottom:4px">
                <span class="muted" style="font-size:12px">\u5F00\u5305\u6389\u843D\uFF1A</span>${i}
              </div>
              <div style="font-size:12px">
                <span class="muted">\u5408\u6210\u516C\u5F0F\uFF1A</span><span>${A(a.synthSummary)}</span>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:6px;min-width:116px">
              ${a.canDropFromPack?'<button class="ghost" style="border-color:var(--border);font-size:12px" data-go-pack="1">\u53BB\u5F00\u5361\u5305</button>':""}
              ${a.stage>=2?`<button class="${a.isNextFocus?"primary":""}" style="font-size:12px" data-go-evo="${a.stage}">\u53BB\u5408\u6210 ${a.stage} \u9636</button>`:""}
              <button class="ghost" style="font-size:12px" data-go-codex="${a.stage}">\u770B\u56FE\u9274 (${a.discovered}/${a.total})</button>
            </div>
          </div>
        `}).join("")}
    </div>
  `,document.getElementById("btnGuideBack").onclick=()=>{E.click(),t.actionType==="free_soup"?(ve("packs"),Pt("soup",{useFree:!0,count:1})):t.actionType==="evolve_stage"?(l.evolveStage=t.actionPayload,l.evolveOnlyReady=!1,ve("evolve")):t.actionType==="tab"&&ve(t.actionPayload)},s.querySelectorAll("[data-inspect]").forEach(a=>{a.onclick=()=>et(a.dataset.inspect)}),s.querySelectorAll("[data-go-pack]").forEach(a=>{a.onclick=()=>{E.click(),ve("packs")}}),s.querySelectorAll("[data-go-evo]").forEach(a=>{a.onclick=()=>{E.click(),l.evolveStage=Number(a.dataset.goEvo),l.evolveOnlyReady=!1,ve("evolve")}}),s.querySelectorAll("[data-go-codex]").forEach(a=>{a.onclick=()=>{E.click(),l.codexStage=Number(a.dataset.goCodex),ve("codex")}}),l.roadmapFocusStage){let a=document.getElementById(`rm-stage-${l.roadmapFocusStage}`);l.roadmapFocusStage=null,a&&a.scrollIntoView({behavior:"smooth",block:"center"})}}async function Pt(s,{useFree:e=!1,useTicket:t=!1,count:a=1,triggerEl:i=null}){if(l.packOpeningBusy)return;let r=u?.packById?.[s];if(!r){B("\u672A\u77E5\u5361\u5305","warn");return}if(a===1&&!pe()&&H()){if(t){if((u.state.tickets?.[s]||0)<1){B("\u6CA1\u6709\u53EF\u7528\u7684\u514D\u8D39\u5361\u5305\u5238","warn");return}}else if(e){if(!r.free_every_hours||(u.getFreePackCooldownMs(s)||0)>0){B("\u514D\u8D39\u5361\u5305\u5C1A\u672A\u51B7\u5374\u5B8C\u6210","warn");return}}else{let o=u.getPackUnlockStatus(s);if(!o.unlocked){B(`\u8BE5\u5361\u5305\u5C1A\u672A\u89E3\u9501\uFF1A${o.hint||""}`,"warn");return}if(!u.canAffordCost(u.getPackEffectiveCost(s,1))){B("\u8D44\u6E90\u4E0D\u8DB3","warn");return}}l.packOpeningBusy=!0,E.click();let c={type:"pack",pack:r,pulls:[],loading:!0,torn:!1,flipped:[]};l.stageSession=c,vt(),ya({op:"open_pack",packId:s,useFree:!!e,useTicket:!!t,count:1}).then(o=>{let n=(o.pulls||[]).map(m=>({card:u.cardById[m.cardId],variant:m.variant,isNew:m.isNew})).filter(m=>m.card),d=o.mutagensConsumed||{};ze("pack_opened",{pack:s,via:t?"ticket":e?"free":"res",count:1});let p=Object.entries(d).filter(([,m])=>m>0);if(p.length){let m=p.map(([g,h])=>`${we[g]?.name||g} \xD7${h}`).join("\u3001");B(`\u{1F9EA} \u5DF2\u6CE8\u5165\u6D88\u8017\uFF1A${m}`,"gold")}if(Xo(n.map(m=>m.card)),l.stageSession!==c){U(),Te();return}if(c.pulls=n,c.flipped=n.map(()=>!1),c.loading=!1,c.torn)c.justTorn=!0,vt();else{let m=document.getElementById("booster3d");m&&m.style.setProperty("--peek",ln(n))}U()}).catch(o=>{l.stageSession===c&&Xe(),B(o.message,"warn")}).finally(()=>{l.packOpeningBusy=!1});return}l.packOpeningBusy=!0,await ce(i,async()=>{try{let c,o;if(H()){let d=await ya({op:"open_pack",packId:s,useFree:!!e,useTicket:!!t,count:a});c=(d.pulls||[]).map(p=>({card:u.cardById[p.cardId],variant:p.variant,isNew:p.isNew})).filter(p=>p.card),o=d.mutagensConsumed||{}}else c=u.openPack(s,{useFree:e,useTicket:t,count:a}),o=u.drainLastMutagensConsumed();ze("pack_opened",{pack:s,via:t?"ticket":e?"free":"res",count:a});let n=Object.entries(o).filter(([,d])=>d>0);if(n.length){let d=n.map(([p,m])=>`${we[p]?.name||p} \xD7${m}`).join("\u3001");B(`\u{1F9EA} \u5DF2\u6CE8\u5165\u6D88\u8017\uFF1A${d}`,"gold")}Xo(c.map(d=>d.card)),a>1?(pe()||E.tear(),l.stageSession={type:"x10",pack:r,pulls:c}):pe()?(E.click(),l.stageSession={type:"pack",pack:r,pulls:c,torn:!0,justTorn:!1,flipped:c.map(()=>!0)}):(E.click(),l.stageSession={type:"pack",pack:r,pulls:c,torn:!1,flipped:c.map(()=>!1)}),vt(),U()}catch(c){B(c.message,"warn")}finally{l.packOpeningBusy=!1}})}function rr(s,e){if(pe())return;let t=Mt(s.stage,e);document.querySelectorAll(".rare-banner").forEach(r=>r.remove());let a=document.createElement("div");a.className=`rare-banner tier-${t} ${e==="primal"?"primal":""}`,e==="primal"?a.textContent=`\u{1F308} \u539F\u521D\u53D8\u4F53 \xD730 \xB7 \u5B87\u5B99\u89C9\u9192 \xB7 ${s.zh}`:t>=5?a.textContent=`\u{1F30C} ${s.rarity} ${s.rarityZh} \u964D\u4E16 \xB7 ${s.zh}`:e==="mutant"?a.textContent=`\u{1F52E} \u53D8\u5F02\u53D8\u4F53 \xD78 \u964D\u4E34 \xB7 ${s.zh}`:t===4?a.textContent=`\u{1F525} ${s.rarity} ${s.rarityZh} \u964D\u4E34 \xB7 ${s.zh}`:e==="shiny"?a.textContent=`\u2728 \u95EA\u5149\u53D8\u4F53 \xD72.5 \xB7 ${s.zh}`:a.textContent=`\u{1F386} ${s.rarity} ${s.rarityZh} \u964D\u4E34 \xB7 ${s.zh}`,document.body.appendChild(a);let i=t>=5?3200:t>=4?2750:2250;setTimeout(()=>a.remove(),i)}function wn(s,e){if(pe())return;let{card:t,variant:a}=e,i=Mt(t.stage,a);i<=0||(s&&i>=2&&s.classList.add(`pulled-t${i}`),Ta(s,{stage:t.stage,variant:a,color:t.color,onBurst:()=>E.firework(i>=5?1.45:i>=4?1.25:1),onDrop:r=>r>=3?E.cosmicDrop():E.epicDrop(r)}),i>=2&&rr(t,a))}function Sn(s,e){if(!s||!e||e.type!=="pack")return;let t=e.flipped.every(Boolean),a=s.querySelector("#stageHeadTitle");a&&(a.textContent=t?`${e.pack.zh} \xB7 \u5F00\u5305\u7ED3\u679C\uFF08${e.pulls.length} \u5F20\uFF09`:`${e.pack.zh} \xB7 \u70B9\u51FB\u5361\u80CC\u7FFB\u5F00\uFF08${e.flipped.filter(Boolean).length} / ${e.pulls.length}\uFF09`);let i=s.querySelector("#stageHeadActions");if(i&&t){let r=ii(e.pack.id);i.innerHTML=`
      ${r.canAgain?`<button class="gold" id="btnOpenAgain">${A(r.label)}</button>`:""}
      <button class="primary" id="btnCloseStage">\u6536\u8FDB\u56FE\u9274</button>
    `;let c=document.getElementById("btnOpenAgain");c&&(c.onclick=o=>Pt(e.pack.id,{useFree:r.useFree,useTicket:r.useTicket,count:1,triggerEl:o.currentTarget})),document.getElementById("btnCloseStage").onclick=Xe}}function kn(){let s=l.stageSession;if(!s||s.type!=="pack"||!s.torn)return;let e=document.getElementById("stageModal"),t=document.getElementById("btnFlipAll");t&&(t.disabled=!0);let a=0;s.pulls.forEach((i,r)=>{if(!s.flipped[r]){let c=Mt(i.card.stage,i.variant);c>=3&&a>0&&(a+=180),setTimeout(()=>{if(l.stageSession!==s)return;s.flipped[r]=!0,E.flip(i.card.stage,i.variant);let n=e.querySelector(`[data-flip-idx="${r}"]`);if(n){n.classList.add("flipped");let d=n.querySelector(".flip-front .tcg-card");d&&d.classList.add("tiltable"),wn(n,i)}Sn(e,s)},a),a+=c>=4?260:120}})}function vt(){gs();let s=document.getElementById("stageOverlay"),e=document.getElementById("stageModal"),t=l.stageSession;if(!t){s.classList.add("hidden");return}if(s.classList.remove("hidden"),t.type==="pack"){let a=tn[t.pack.id]||{icon:"\u{1F3B4}",color:"#38bdf8"};if(pe()){let d=ii(t.pack.id);e.innerHTML=`
        <div class="stage-head">
          <h3>${t.pack.zh} \xB7 \u5F00\u5305\u7ED3\u679C\uFF08${t.pulls.length} \u5F20\uFF09</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            ${d.canAgain?`<button class="gold" id="btnOpenAgain">${A(d.label)}</button>`:""}
            <button class="primary" id="btnCloseStage">\u6536\u8FDB\u56FE\u9274</button>
          </div>
        </div>
        <div class="text-pull-list">
          ${t.pulls.map(m=>{let g=u.variantById[m.variant],h=m.card.rate*(g?.mult||1);return`
              <div class="text-pull-row" style="--rc:${m.card.color}" data-card-id="${m.card.id}">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  <span class="badge rarity">${m.card.rarity}</span>
                  <b>${A(m.card.zh)}</b>
                  ${m.isNew?'<span class="badge new">NEW</span>':""}
                  ${m.variant!=="normal"?`<span class="badge v-${m.variant}">${g.zh} \xD7${g.mult}</span>`:""}
                </div>
                <div class="text-pull-meta">
                  <span>${m.card.eraZh}</span>
                  <span>${m.card.affZh.join("/")}</span>
                  <span>${m.card.traitZh}</span>
                  <span class="mono" style="color:var(--good)">+${W(h)} ${m.card.resZh}/s</span>
                </div>
              </div>
            `}).join("")}
        </div>
      `,e.querySelectorAll("[data-card-id]").forEach(m=>{m.onclick=()=>et(m.dataset.cardId)});let p=document.getElementById("btnOpenAgain");p&&(p.onclick=()=>Pt(t.pack.id,{useFree:d.useFree,useTicket:d.useTicket,count:1})),document.getElementById("btnCloseStage").onclick=Xe;return}if(!t.torn){e.innerHTML=`
        <div class="stage-head">
          <h3>\u6495\u5F00\u300C${t.pack.zh}\u300D</h3>
          <button class="ghost" id="btnCloseStage">\u8DF3\u8FC7\u5E76\u6536\u4E0B</button>
        </div>
        <div id="tearMount" style="width:100%"></div>
      `;let d=document.getElementById("tearMount");us=Oo(d,{pack:t.pack,icon:a.icon,accentColor:a.color,peekColor:t.pulls.length?ln(t.pulls):a.color,maxTier:t.pulls.length?Math.max(0,...t.pulls.map(p=>Mt(p.card.stage,p.variant))):0,onCrinkle:p=>E.crinkle(p),onComplete:()=>{l.stageSession===t&&(E.tear(),t.torn=!0,t.justTorn=!0,vt())}}),document.getElementById("btnCloseStage").onclick=Xe;return}if(t.loading){e.innerHTML=`
        <div class="stage-head">
          <h3>${t.pack.zh} \xB7 \u6B63\u5728\u7834\u5C01\u6821\u9A8C\u2026</h3>
          <button class="ghost" id="btnCloseStage">\u5173\u95ED</button>
        </div>
        <div style="padding:46px 16px;text-align:center">
          <div class="btn-busy" style="display:inline-block;padding:8px 16px;font-weight:700;border-radius:10px;border:1px solid var(--border)">\u6B63\u5728\u5F00\u542F\u5C01\u53E3\uFF0C\u8BF7\u7A0D\u5019</div>
        </div>
      `,document.getElementById("btnCloseStage").onclick=Xe;return}let i=t.flipped.every(Boolean),r=ii(t.pack.id),c=!!t.justTorn;t.justTorn=!1,e.innerHTML=`
      <div class="stage-head">
        <h3 id="stageHeadTitle">${t.pack.zh} \xB7 \u70B9\u51FB\u5361\u80CC\u7FFB\u5F00\uFF08${t.flipped.filter(Boolean).length} / ${t.pulls.length}\uFF09</h3>
        <div id="stageHeadActions" style="display:flex;gap:8px;flex-wrap:wrap">
          ${i?"":'<button class="primary" id="btnFlipAll">\u5168\u90E8\u7FFB\u5F00</button>'}
          ${i&&r.canAgain?`<button class="gold" id="btnOpenAgain">${A(r.label)}</button>`:""}
          <button id="btnCloseStage">${i?"\u6536\u8FDB\u56FE\u9274":"\u5168\u90E8\u6536\u4E0B"}</button>
        </div>
      </div>
      <div class="reveal-grid">
        ${t.pulls.map((d,p)=>{let m=Mt(d.card.stage,d.variant),g=m>=2,h=t.flipped[p],f=m>=5?"\u5947\u70B9\u964D\u4E34":m>=4?"\u795E\u8BDD\u5171\u9E23":g?"\u9AD8\u80FD\u6CE2\u52A8":"\u70B9\u51FB\u7FFB\u5F00";return`
            <div class="flip-slot ${h?"flipped":""} ${g?"high-rarity":""} ${m>=2?`tier-${m}`:""} ${h&&m>=2?`pulled-t${m}`:""} ${c?"deal-in":""}" data-flip-idx="${p}" style="--rc:${d.card.color};${c?`animation-delay:${p*75}ms`:""}">
              <div class="flip-inner">
                <div class="flip-face flip-back">
                  <div class="flip-back-emblem">\u2726</div>
                  <div style="font-size:12px;letter-spacing:0.8px;color:var(--text-dim)">${f}</div>
                </div>
                <div class="flip-face flip-front">
                  ${bt(d.card,{variant:d.variant,isNew:d.isNew,clickable:!1,eager:!0,tiltable:h,fullArt:!0})}
                </div>
              </div>
            </div>
          `}).join("")}
      </div>
    `,e.querySelectorAll("[data-flip-idx]").forEach(d=>{d.onclick=()=>{let p=Number(d.dataset.flipIdx);if(t.flipped[p])et(t.pulls[p].card.id);else{t.flipped[p]=!0;let m=t.pulls[p];E.flip(m.card.stage,m.variant),d.classList.add("flipped");let g=d.querySelector(".flip-front .tcg-card");g&&g.classList.add("tiltable"),wn(d,m),Sn(e,t)}}});let o=document.getElementById("btnFlipAll");o&&(o.onclick=kn);let n=document.getElementById("btnOpenAgain");n&&(n.onclick=d=>Pt(t.pack.id,{useFree:r.useFree,useTicket:r.useTicket,count:1,triggerEl:d.currentTarget})),document.getElementById("btnCloseStage").onclick=Xe;return}if(t.type==="x10"){let a=[...t.pulls].sort((o,n)=>{let d=Ae.indexOf(n.variant)-Ae.indexOf(o.variant);return d!==0?d:n.card.stage!==o.card.stage?n.card.stage-o.card.stage:(n.isNew?1:0)-(o.isNew?1:0)}),i=a.filter(o=>o.isNew).length,r=a.filter(o=>o.variant!=="normal").length,c=a.filter(o=>o.card.stage>=4).length;if(e.innerHTML=`
      <div class="stage-head">
        <div>
          <h3>${t.pack.zh} \xD710 \u901F\u5F00\u7ED3\u679C\uFF08\u5171 ${a.length} \u5F20\uFF09</h3>
          <div class="muted" style="font-size:12px">\u65B0\u7269\u79CD ${i} \xB7 \u7A00\u6709\u53D8\u4F53 ${r} \xB7 SSR \u53CA\u4EE5\u4E0A ${c}\uFF08\u5DF2\u6309\u7A00\u6709\u5EA6\u6392\u5E8F\uFF09</div>
        </div>
        <button class="primary" id="btnCloseStage">\u5168\u90E8\u6536\u4E0B</button>
      </div>
      ${pe()?`
        <div class="text-pull-list">
          ${a.map(o=>{let n=u.variantById[o.variant];return`
              <div class="text-pull-row" style="--rc:${o.card.color}" data-card-id="${o.card.id}">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  <span class="badge rarity">${o.card.rarity}</span>
                  <b>${A(o.card.zh)}</b>
                  ${o.isNew?'<span class="badge new">NEW</span>':""}
                  ${o.variant!=="normal"?`<span class="badge v-${o.variant}">${n.zh} \xD7${n.mult}</span>`:""}
                </div>
                <div class="text-pull-meta">
                  <span>${o.card.eraZh}</span>
                  <span>${o.card.affZh.join("/")}</span>
                  <span>${o.card.traitZh}</span>
                </div>
              </div>
            `}).join("")}
        </div>
      `:`
        <div class="x10-grid">
          ${a.map(o=>`
            <div class="x10-slot">
              ${bt(o.card,{variant:o.variant,isNew:o.isNew,clickable:!0,showRate:!1})}
            </div>
          `).join("")}
        </div>
      `}
    `,e.querySelectorAll("[data-card-id]").forEach(o=>{o.onclick=()=>et(o.dataset.cardId)}),!pe()&&a.length){let o=a[0],n=Mt(o.card.stage,o.variant);n>=2&&setTimeout(()=>{Ta(e,{stage:o.card.stage,variant:o.variant,color:o.card.color,onBurst:()=>E.firework(n>=5?1.45:n>=4?1.25:1),onDrop:d=>d>=3?E.cosmicDrop():E.epicDrop(d)}),rr(o.card,o.variant)},120)}document.getElementById("btnCloseStage").onclick=Xe;return}if(t.type==="evolve"){let a=t.results[t.results.length-1],i=[...t.results].sort((o,n)=>Ae.indexOf(n.variant)-Ae.indexOf(o.variant))[0];if(t.phase==="merging"&&t.parents&&t.parents.length>=2){let[o,n]=t.parents,d=i?.card?.color||t.targetCard?.color||"#38bdf8";e.innerHTML=`
        <div class="stage-head"><h3>\u{1F9EC} \u57FA\u56E0\u878D\u5408\u4E2D\u2026</h3></div>
        <div class="fusion-arena" id="fusionArena">
          <div class="fusion-core" id="fusionCore"></div>
          <div class="fusion-card left">${bt(o,{clickable:!1,eager:!0,showRate:!1,tiltable:!1,fullArt:!0})}</div>
          <div class="fusion-card right">${bt(n,{clickable:!1,eager:!0,showRate:!1,tiltable:!1,fullArt:!0})}</div>
        </div>
        <div class="muted" id="fusionStatusText" style="font-size:13px">\u6B63\u5728\u878D\u5408\u4EB2\u4EE3\u57FA\u56E0\u5E8F\u5217\u4E0E\u6F14\u5316\u80FD\u91CF\u2026</div>
      `,requestAnimationFrame(()=>{let p=document.getElementById("fusionArena"),m=document.getElementById("fusionCore");p&&p.classList.add("merging"),setTimeout(()=>{m&&l.stageSession===t&&ft(m,{color:[d,"#fde68a","#38bdf8","#ffffff"],count:60,speed:7.2,size:5})},280),setTimeout(()=>{if(l.stageSession===t)if(t.mergeDone=!0,!t.loading&&t.results.length){let g=[...t.results].sort((h,f)=>Ae.indexOf(f.variant)-Ae.indexOf(h.variant))[0];t.phase="reveal",E.evolve(g.card.stage),vt()}else{let g=document.getElementById("fusionStatusText");g&&(g.textContent=fe("\u6B63\u5728\u4E0E\u670D\u52A1\u7AEF\u786E\u8BA4\u878D\u5408\u7ED3\u679C\u2026"))}},540)});return}if(pe()){let o=u.variantById[i.variant],n=t.results.some(d=>d.doubled);e.innerHTML=`
        <div class="stage-head">
          <h3>\u8FDB\u5316\u5408\u6210\u6210\u529F${t.results.length>1?`\uFF08\xD7${t.results.length}\uFF09`:""}${n?" \xB7 \u661F\u8F89\u53CC\u4EA7\uFF01":""}</h3>
          <button class="primary" id="btnCloseStage">\u6536\u8FDB\u56FE\u9274</button>
        </div>
        <div class="text-evo-summary" style="--rc:${i.card.color}">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="badge rarity">${i.card.rarity}</span>
            <b style="font-size:17px">${A(a.card.zh)}</b>
            <span class="muted">${A(a.card.name)}</span>
            ${t.results.some(d=>d.isNew)?'<span class="badge new">NEW</span>':""}
            ${n?'<span class="badge new">\u661F\u8F89\u53CC\u4EA7 \xD72</span>':""}
            ${i.variant!=="normal"?`<span class="badge v-${i.variant}">${o.zh} \xD7${o.mult}</span>`:""}
          </div>
          <div class="muted" style="font-size:13px;margin-top:8px">
            \u7B2C ${a.card.stage} \u9636 \xB7 ${a.card.eraZh} \xB7 ${a.card.affZh.join("/")} \xB7 ${a.card.traitZh} \xB7 \u5F53\u524D\u4EA7\u51FA <b style="color:var(--good)">+${W(u.getCardRate(a.card.id))} ${a.card.resZh}/\u79D2</b>
          </div>
        </div>
      `,document.getElementById("btnCloseStage").onclick=Xe;return}let r=t.results.some(o=>o.doubled);e.innerHTML=`
      <div class="stage-head">
        <h3>\u2728 \u8FDB\u5316\u5408\u6210\u6210\u529F\uFF01${t.results.length>1?`\uFF08\u5171\u5408\u6210 \xD7${t.results.length}\uFF09`:""}${r?" \xB7 \u2726 \u661F\u8F89\u53CC\u4EA7 \xD72\uFF01":""}</h3>
        <button class="primary" id="btnCloseStage">\u6536\u8FDB\u56FE\u9274</button>
      </div>
      <div class="evo-stage-row">
        <div class="evo-result-card" id="evoResultCard">
          ${bt(i.card,{variant:i.variant,isNew:t.results.some(o=>o.isNew),clickable:!1,eager:!0,fullArt:!0})}
        </div>
      </div>
      <div style="text-align:center">
        <div style="font-size:17px;font-weight:800">${A(a.card.zh)} <span class="muted" style="font-weight:500">${A(a.card.name)}</span></div>
        <div class="muted" style="font-size:13px;margin-top:4px">
          \u7B2C ${a.card.stage} \u9636 \xB7 ${a.card.eraZh} \xB7 \u5F53\u524D\u4EA7\u51FA <b style="color:var(--good)">+${W(u.getCardRate(a.card.id))} ${a.card.resZh}/\u79D2</b>
        </div>
      </div>
    `;let c=document.getElementById("evoResultCard");c&&!pe()&&setTimeout(()=>{let o=Mt(Math.max(4,i.card.stage),i.variant);c.classList.add(`pulled-t${Math.max(2,o)}`),Ta(c,{stage:Math.max(4,i.card.stage),variant:i.variant,color:i.card.color,onBurst:()=>E.firework(o>=5?1.45:i.card.stage>=6?1.25:.9),onDrop:n=>n>=3?E.cosmicDrop():E.epicDrop(n)}),o>=4&&rr(i.card,i.variant)},90),document.getElementById("btnCloseStage").onclick=Xe}}function Xe(){gs(),Ja(),l.stageSession=null,document.getElementById("stageOverlay").classList.add("hidden"),Te(),U()}function Zt(s,e=null){if(!s)return;let t=Math.max(0,s.scrollWidth-s.clientWidth);if(t<=0)return;e!==null&&Number.isFinite(e)&&(s.scrollLeft=Math.max(0,Math.min(t,e)));let a=s.querySelector(".pill.active");if(!a)return;let i=s.getBoundingClientRect(),r=a.getBoundingClientRect(),c=12;r.left<i.left+c?s.scrollLeft=Math.max(0,s.scrollLeft-(i.left+c-r.left)):r.right>i.right-c&&(s.scrollLeft=Math.min(t,s.scrollLeft+(r.right-(i.right-c))))}function ma(){let s=document.getElementById("mainView"),e=document.getElementById("evoStageGroup")?.scrollLeft??null,t=["all",...u.data.tiers.filter(b=>b.stage>=2).map(b=>b.stage)].map(b=>{let C=b==="all"?"\u5168\u90E8\u9636\u6BB5":`${b}\u9636 ${u.tierByStage[b].eraZh}`;return`<button class="pill ${l.evolveStage===b?"active":""}" data-evo-stage="${b}">${C}</button>`}).join(""),a=u.getBoardEvaluation(),i=[];a.synthCostDiscount>0&&i.push(`\u{1F525}\u7194\u706B\u7701\u6750 -${Math.round(a.synthCostDiscount*100)}%`),a.astralDoubleChance>0&&i.push(`\u2726\u661F\u8F89\u53CC\u4EA7 ${Math.round(a.astralDoubleChance*100)}%`);let r=l.evoUseMutagen&&u.getMutagenCount(l.evoUseMutagen)>0?l.evoUseMutagen:"",c='<option value="">\u4E0D\u6CE8\u5165\u8BF1\u53D8\u5242\uFF08\u4E0E\u5F00\u5305\u5206\u79BB\uFF09</option>'+Rs.filter(b=>u.getMutagenCount(b.id)>0).map(b=>`<option value="${b.id}" ${r===b.id?"selected":""}>${b.icon} ${b.name} (\u4F59${u.getMutagenCount(b.id)})</option>`).join(""),o=u.getIncubationCapacity(),n=u.getIncubationSpeedMult(),d=u.state.incubations||[],p=`
    <div class="inc-panel">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px">
        <div style="font-weight:800;font-size:14px">\u{1F95A} \u6F14\u5316\u5B75\u5316\u69FD\uFF08${d.length} / ${o} \xB7 \u901F\u5EA6 ${n.toFixed(2)}\xD7\uFF09</div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          <span class="badge" style="color:var(--gold);padding:4px 8px">\u{1F48E} \u7CBE\u7CB9 ${W(u.getEssence())}</span>
          <button class="ghost" id="btnOpenDistill" style="padding:4px 10px;font-size:12px">\u2697\uFE0F \u84B8\u998F (${u.state.dailyEssExch?.count||0}/2)</button>
        </div>
      </div>
      <div class="muted" style="font-size:12px;margin-bottom:8px">S2\u2013S6\u6D88\u8017\u4EB2\u4EE3\uFF1BS7\u2013S16\u4E3A<b>\u57FA\u56E0\u6A21\u677F\u5171\u9E23\uFF08\u6301\u6709\u4E0D\u9500\u6BC1\u4EB2\u4EE3\uFF0C\u6D88\u8017\u8D44\u6E90+\u7CBE\u7CB9\uFF09</b>\uFF1BS5\u2013S7\u4E0ES8\u2013S10\u84DD\u56FE\u590D\u523B\u77AC\u65F6\u5B8C\u6210\uFF01</div>
      ${d.length?`
        <div class="inc-grid">
          ${d.map(b=>{let C=u.cardById[b.cardId];if(!C)return"";let M=b.status==="completed",R=Math.max(0,(b.durationSec-b.elapsedSec)/n),F=Math.min(100,b.elapsedSec/b.durationSec*100);return`
              <div class="inc-slot-card ${M?"ready":""}" data-inc-uid="${b.uid}" style="--rc:${C.color}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                  <div><b>${A(C.zh)}</b> <span class="badge rarity" style="--rc:${C.color}">${C.rarity}</span></div>
                  <span class="mono" data-inc-timer style="font-size:12px;color:${M?"var(--good)":"var(--text-dim)"}">${M?"\u5DF2\u5C31\u7EEA\uFF01":`\u5269\u4F59 ${Me(R*1e3)}`}</span>
                </div>
                <div class="evo-progress" style="margin:6px 0"><i data-inc-bar style="width:${F.toFixed(1)}%"></i></div>
                ${M?`<button class="gold" data-claim-inc="${b.uid}" style="width:100%">\u2728 \u7834\u58F3\u9886\u5361</button>`:'<div class="muted" style="font-size:11.5px">\u53EF\u5728\u300C\u9762\u677F \u2192 \u57FA\u56E0\u79D1\u6280\u7814\u7A76\u9662\u300D\u5347\u7EA7\u6052\u6E29\u5B75\u5316\u8231\u6269\u5BB9\u4E0E\u52A0\u901F</div>'}
              </div>
            `}).join("")}
        </div>
      `:'<div class="muted" style="font-size:12px">\u5F53\u524D\u6CA1\u6709\u5B75\u5316\u4E2D\u7684\u9AD8\u9636\u7269\u79CD\u3002\u5347\u7EA7\u300C\u57FA\u56E0\u79D1\u6280\u7814\u7A76\u9662 \u2192 \u6052\u6E29\u5B75\u5316\u8231\u300D\u53EF\u6269\u81F3 4 \u69FD\uFF08\u542B\u661F\u56FE\u65F6\u7A7A\u5B75\u5316\u573A\u6700\u9AD8 5 \u69FD\uFF09\u3002</div>'}
    </div>
  `,m=u.getHighestUnlockedStage(),g=Object.keys(Si).map(Number).sort((b,C)=>b-C).find(b=>b>m),h=g?u.getEraGateStatus(g):null,f=h&&!h.ok?`
    <div class="era-gate-banner">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
        <div>
          <div style="font-weight:800;font-size:13.5px">\u{1F512} \u4E0B\u4E00\u7EAA\u5143\u58C1\u5792\uFF1A\u7B2C ${g} \u9636\u300C${u.tierByStage[g].eraZh}\u300D</div>
          <div class="era-gate-chips">
            ${h.requirements.map(b=>`<span class="gate-chip ${b.ok?"ok":""}">${b.ok?"\u2713":"\u25CB"} ${A(b.label)} \xB7 <b>${b.progress}</b></span>`).join("")}
          </div>
        </div>
        <button class="primary" id="btnGateGoTrials">\u524D\u5F80\u8BD5\u70BC\u7A81\u7834</button>
      </div>
    </div>
  `:"";s.innerHTML=`
    <div class="panel-header">
      <div>
        <h2>\u57FA\u56E0\u5408\u6210\u4E0E\u6F14\u5316</h2>
        <div class="panel-sub">\u6309\u300C\u53EF\u5408\u6210 \u2192 \u5B8C\u6210\u5EA6\u964D\u5E8F\u300D\u667A\u80FD\u6392\u5E8F\uFF1B\u7CFB\u7EDF\u81EA\u52A8\u4F18\u5148\u6D88\u8017\u666E\u901A\u5361\uFF0C\u6D3E\u9063\u4E2D\u7684\u5361\u5DF2\u9501\u5B9A\u4FDD\u62A4${i.length?` \xB7 <b style="color:var(--gold)">${i.join(" / ")}</b>`:""}</div>
      </div>
      <button class="pill ${l.evolveOnlyReady?"active":""}" id="btnOnlyReady">
        ${l.evolveOnlyReady?"\u2713 \u4EC5\u770B\u5F53\u524D\u53EF\u5408\u6210":"\u4EC5\u770B\u5F53\u524D\u53EF\u5408\u6210"} (${u.getCraftableCount()})
      </button>
    </div>

    ${p}
    ${f}

    <div class="filters" style="gap:8px;flex-wrap:wrap">
      <div class="pill-group" id="evoStageGroup">${t}</div>
      <select class="select-input" id="evoMutSelect" style="max-width:220px;font-size:12px">${c}</select>
    </div>

    <div class="evo-list" id="evoList"></div>
    <div id="evoPager"></div>
  `;function y({resetPage:b=!1,scrollToTop:C=!1}={}){let M=document.getElementById("evoList"),R=document.getElementById("evoPager");if(!M)return;b&&(l.evolvePage=1);let F=u.data.cards.filter(D=>D.recipe).filter(D=>l.evolveStage==="all"||D.stage===l.evolveStage).map(D=>u.getRecipeStatus(D.id)).filter(D=>!l.evolveOnlyReady||D.canCraft);F.sort((D,j)=>(j.canCraft?1:0)-(D.canCraft?1:0)||j.progress-D.progress||D.card.stage-j.card.stage);let T=nn("evolve"),V=Math.max(1,Math.ceil(F.length/T));l.evolvePage=Math.max(1,Math.min(V,l.evolvePage||1));let O=F.slice((l.evolvePage-1)*T,l.evolvePage*T),ee=O.length?O.map(D=>{let j=D.card,$=!u.isDiscovered(j.id),S=u.getTotalCopies(j.id),L=D.costs[0],[q,G]=D.parents,J=Math.round(D.progress*100),ae=D.gate&&!D.gate.ok,oe=I=>{let X=!u.isDiscovered(I.id);return`
          <div class="ing-slot ${I.ok?"ok":"lack"}" data-inspect="${I.id}" title="\u70B9\u51FB\u67E5\u770B\u4EB2\u4EE3\u83B7\u53D6\u65B9\u5F0F">
            <div class="ing-thumb ${X?"locked":""}" style="--rc:${I.card.color}">${X?ni(I.card):wt(I.card)}</div>
            <div class="ing-info">
              <div class="ing-name">${X?`\uFF1F\uFF1F\uFF1F(${I.card.rarity})`:I.card.zh}</div>
              <div class="ing-cnt ${I.ok?"ok":"lack"}">${I.have} / ${I.need} \u5F20${I.busy>0?` <span class="muted">(\u6D3E${I.busy})</span>`:""}</div>
              ${I.ok?"":`<div class="ing-src">${I.busy>0?"\u6D3E\u9063\u9501\u5B9A\u4E2D(\u53EF\u53EC\u56DE)":Ac(I.card)}</div>`}
            </div>
          </div>
        `},se=ae?`\u{1F512} \u9700\u7A81\u7834 S${j.stage}`:D.queueFull?"\u5B75\u5316\u69FD\u5DF2\u6EE1":D.incubateSec>0?`\u{1F95A} \u5B75\u5316 (${Me(D.incubateSec*1e3)})`:"\u5408\u6210\u8FDB\u5316";return`
        <div class="evo-card ${D.canCraft?"ready":""} ${ae?"gate-locked":""}" data-evo-id="${j.id}">
          <div class="evo-top">
            <div class="evo-thumb ${$?"locked":""}" style="--rc:${j.color}" data-inspect="${j.id}">
              ${$?ni(j):wt(j)}
            </div>
            <div style="min-width:0;flex:1">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                <span class="badge rarity" style="--rc:${j.color}">${j.rarity}</span>
                <b>${$?`\u672A\u53D1\u73B0 \xB7 \u7B2C ${j.stage} \u9636`:j.zh}</b>
                <span class="muted" style="font-size:12px">\u5DF2\u6301\u6709 \xD7${S}</span>
                ${D.incubateSec>0?`<span class="badge" style="font-size:11px">\u23F1 ${Me(D.incubateSec*1e3)}</span>`:""}
              </div>
              <div class="muted" style="font-size:12px;margin-top:3px">
                ${j.eraZh} \xB7 ${j.affZh.join("/")} \xB7 \u57FA\u7840\u4EA7\u51FA <span class="mono" style="color:var(--good)">${W(j.rate)} ${j.resZh}/s</span>
              </div>
            </div>
            <span class="mono muted" data-evo-prog-txt style="font-size:12px;font-weight:700">${J}%</span>
          </div>

          <div class="evo-progress"><i data-evo-prog style="width:${J}%"></i></div>

          <div class="evo-ingredients">
            ${oe(q)}
            <div class="muted" style="font-weight:800">+</div>
            ${oe(G)}
          </div>

          ${ae?`
            <div class="era-gate-inline">
              ${D.gate.requirements.map(I=>`<span class="gate-chip ${I.ok?"ok":""}">${I.ok?"\u2713":"\u{1F512}"} ${A(I.label)} (${I.progress})</span>`).join("")}
            </div>
          `:""}

          <div class="evo-foot">
            <div class="evo-cost ${L.ok&&D.essenceOk!==!1?"ok":"lack"}" data-evo-cost>
              \u6D88\u8017\uFF1A${W(L.need)} ${L.zh}${D.isResonance?` + <b style="color:var(--gold)">${W(D.essenceNeed)} \u7CBE\u7CB9</b>`:""} <span class="muted" data-evo-have data-no-i18n="1">${re()==="en"?` (Have ${W(L.have)})`:`\uFF08\u73B0\u6709 ${W(L.have)}\uFF09`}</span>
              ${D.isResonance?`<span class="badge" style="margin-left:4px;font-size:12px">${D.isBlueprint?j.stage<=10?"\u84DD\u56FE\u77AC\u65F6":"\u84DD\u56FE20%\u5B75":"\u6A21\u677F\u5171\u9E23"}</span>`:""}
            </div>
            <div style="display:flex;gap:6px">
              <button class="${D.canCraft?"good":""}" data-craft="${j.id}" data-times="1" ${D.canCraft?"":"disabled"}>
                ${se}
              </button>
              ${D.maxTimes>1&&D.incubateSec===0?`
                <button class="primary" data-craft="${j.id}" data-times="${Math.min(D.maxTimes,5)}" style="padding:8px 10px;font-size:12px">
                  \xD7${Math.min(D.maxTimes,5)}
                </button>
              `:""}
            </div>
          </div>
        </div>
      `}).join(""):'<div class="box muted" style="text-align:center;padding:36px">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6CA1\u6709\u53EF\u5408\u6210\u7684\u914D\u65B9\u3002\u5148\u53BB\u5F00\u5361\u5305\u6216\u6302\u673A\u79EF\u6512\u8D44\u6E90\u5427\uFF01</div>';M.innerHTML=ee,R&&(R.innerHTML=cn(l.evolvePage,V,F.length)),C&&M.scrollIntoView({behavior:"smooth",block:"start"}),l.evoCardRefs=[...M.querySelectorAll(".evo-card[data-evo-id]")].map(D=>({id:D.dataset.evoId,cardEl:D,progBar:D.querySelector("[data-evo-prog]"),progTxt:D.querySelector("[data-evo-prog-txt]"),costWrap:D.querySelector("[data-evo-cost]"),haveEl:D.querySelector("[data-evo-have]"),craftBtn:D.querySelector('[data-craft][data-times="1"]')}))}let k=document.getElementById("evoList");k&&k.addEventListener("click",async b=>{let C=b.target.closest("[data-craft]");if(!C||C.disabled){let D=b.target.closest("[data-inspect]");D&&et(D.dataset.inspect);return}let M=C,R=M.dataset.craft,F=Number(M.dataset.times||1),T=u.getRecipeStatus(R);if(!T)return;let V=T.incubateSec>0?1:F,O=u.willRecipeConsumeRare(R,V),ee=!1;if(O.willConsume){let D=O.details.map($=>`\u300C${$.zh}\u300D\u9700\u8981 ${$.totalNeed} \u5F20\uFF0C\u666E\u901A\u5361\u4EC5 ${$.normalHave} \u5F20\uFF08\u5C06\u6D88\u8017 ${$.rareNeed} \u5F20\u7A00\u6709\u53D8\u4F53\uFF09`);if(!await Wt({title:"\u26A0\uFE0F \u666E\u901A\u5361\u6570\u91CF\u4E0D\u8DB3",message:"\u6B64\u6B21\u5408\u6210\u5C06\u6D88\u8017\u7A00\u6709\u53D8\u4F53\uFF08\u95EA\u5149/\u53D8\u5F02/\u539F\u521D\uFF09\uFF0C\u540C\u65F6\u4F1A\u5927\u5E45\u63D0\u9AD8\u8FDB\u5316\u4EA7\u7269\u7684\u53D8\u4F53\u6982\u7387\u3002\u786E\u5B9A\u7EE7\u7EED\u5417\uFF1F",details:D,confirmText:"\u786E\u8BA4\u6D88\u8017\u5E76\u5408\u6210",cancelText:"\u53D6\u6D88",danger:!0}))return;ee=!0}await ce(M,async()=>{let D=T.parents.slice(0,2).map(j=>j.card);if(H()&&!pe()&&T.incubateSec===0&&D.length>=2){let j={type:"evolve",phase:"merging",parents:D,results:[],loading:!0,mergeDone:!1,targetCard:T.card};l.stageSession=j,vt();try{let $=l.evoUseMutagen&&T.isResonance&&u.getMutagenCount(l.evoUseMutagen)>=V?l.evoUseMutagen:null,S=await za({op:"evolve",cardId:R,times:V,allowRare:ee,...$?{useMutagen:$}:{}});if(S&&S.incubated){l.stageSession===j&&Xe(),E.click(),B(`\u{1F95A}\u300C${T.card.zh}\u300D\u5DF2\u8FDB\u5165\u5B75\u5316\u69FD\uFF0C\u9884\u8BA1 ${Me(S.effectiveSec*1e3)} \u540E\u7834\u58F3\uFF08\u79BB\u7EBF\u7167\u5E38\u8BA1\u65F6\uFF09`,"good"),U({full:!0}),ma();return}let L=(S?.results||[]).map(q=>({...q,card:u.cardById[q.cardId]})).filter(q=>q.card);if(ze("card_evolved",{stage:T.card.stage,incubated:!1}),j.results=L,j.loading=!1,l.stageSession===j&&j.mergeDone){let q=[...L].sort((G,J)=>Ae.indexOf(J.variant)-Ae.indexOf(G.variant))[0];j.phase="reveal",E.evolve(q?.card?.stage||T.card.stage),vt()}U({full:!0}),ma()}catch($){l.stageSession===j&&Xe(),B($.message,"warn")}return}try{let j;if(H()){let $=l.evoUseMutagen&&T.isResonance&&u.getMutagenCount(l.evoUseMutagen)>=V?l.evoUseMutagen:null,S=await za({op:"evolve",cardId:R,times:V,allowRare:ee,...$?{useMutagen:$}:{}});S&&S.incubated?j=S:j=(S?.results||[]).map(L=>({...L,card:u.cardById[L.cardId]})).filter(L=>L.card)}else{let $=l.evoUseMutagen&&T.isResonance&&u.getMutagenCount(l.evoUseMutagen)>=V?l.evoUseMutagen:null;j=u.evolveCard(R,F,{allowRareVariant:ee,...$?{useMutagen:$}:{}})}if(ze("card_evolved",{stage:T.card.stage,incubated:!!j?.incubated}),j&&j.incubated){E.click(),B(`\u{1F95A}\u300C${T.card.zh}\u300D\u5DF2\u8FDB\u5165\u5B75\u5316\u69FD\uFF0C\u9884\u8BA1 ${Me(j.effectiveSec*1e3)} \u540E\u7834\u58F3\uFF08\u79BB\u7EBF\u7167\u5E38\u8BA1\u65F6\uFF09`,"good"),U(),ma();return}l.stageSession={type:"evolve",phase:!pe()&&D.length>=2?"merging":"reveal",parents:D,results:j},l.stageSession.phase==="reveal"&&E.evolve(T.card.stage),vt(),U(),ma()}catch(j){B(j.message,"warn")}})});let w=document.getElementById("evoPager");w&&w.addEventListener("click",b=>{let C=b.target.closest("[data-page-delta]");!C||C.disabled||(E.click(),l.evolvePage=(l.evolvePage||1)+Number(C.dataset.pageDelta||0),y({scrollToTop:!0}))}),y();let _=document.getElementById("btnOpenDistill");_&&(_.onclick=()=>gn());let z=document.getElementById("evoMutSelect");z&&(z.onchange=()=>{l.evoUseMutagen=z.value||""});let P=document.getElementById("btnGateGoTrials");P&&(P.onclick=()=>{l.trialsSub="boss",ve("trials")}),s.querySelectorAll("[data-claim-inc]").forEach(b=>{b.onclick=()=>ce(b,async()=>{try{let C;H()?C=((await za({op:"claim_incubation",uid:b.dataset.claimInc})).results||[]).map(R=>({...R,card:u.cardById[R.cardId]})).filter(R=>R.card):C=u.claimIncubation(b.dataset.claimInc),l.stageSession={type:"evolve",phase:"reveal",parents:[],results:C},E.evolve(C[0]?.card?.stage||5),vt(),U(),ma()}catch(C){B(C.message,"warn")}})});let x=document.getElementById("btnOnlyReady");x.onclick=()=>{l.evolveOnlyReady=!l.evolveOnlyReady,E.click(),x.classList.toggle("active",l.evolveOnlyReady),x.textContent=`${l.evolveOnlyReady?"\u2713 \u4EC5\u770B\u5F53\u524D\u53EF\u5408\u6210":"\u4EC5\u770B\u5F53\u524D\u53EF\u5408\u6210"} (${u.getCraftableCount()})`,y({resetPage:!0})};let v=document.getElementById("evoStageGroup");v&&(v.querySelectorAll("[data-evo-stage]").forEach(b=>{b.onclick=()=>{let C=b.dataset.evoStage;l.evolveStage=C==="all"?"all":Number(C),E.click(),v.querySelectorAll("[data-evo-stage]").forEach(M=>M.classList.toggle("active",M===b)),Zt(v,v.scrollLeft),y({resetPage:!0})}}),Zt(v,e))}function qc(){let s=document.getElementById("mainView");s.innerHTML=`
    <div class="codex-stats" id="codexStats"></div>
    <div id="codexMasteryPanel"></div>
    <div class="filters" style="justify-content:space-between">
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
        <input class="search-input" id="codexSearch" placeholder="\u641C\u7D22\u4E2D\u6587/\u82F1\u6587/\u7A00\u6709\u5EA6\u2026" value="${A(l.codexSearch)}">
        <select class="select-input" id="codexSort">
          <option value="stage" ${l.codexSort==="stage"?"selected":""}>\u6392\u5E8F\uFF1A\u6309\u9636\u6BB5</option>
          <option value="rate" ${l.codexSort==="rate"?"selected":""}>\u6392\u5E8F\uFF1A\u6309\u4EA7\u51FA \u2193</option>
          <option value="qty" ${l.codexSort==="qty"?"selected":""}>\u6392\u5E8F\uFF1A\u6309\u5F20\u6570 \u2193</option>
          <option value="rarity" ${l.codexSort==="rarity"?"selected":""}>\u6392\u5E8F\uFF1A\u6309\u7A00\u6709\u5EA6 \u2193</option>
        </select>
        <div class="pill-group" id="codexOwnGroup"></div>
      </div>
      <button id="btnBatchRecycle" title="\u4E25\u683C\u4FDD\u7559\u6BCF\u5F20\u5361\u7684\u6302\u673A\u4EFD\u6570\u4E0E\u4E0B\u6E38\u914D\u65B9\u6700\u5927\u5355\u6B21\u9700\u6C42 + 1\uFF0C\u7EDD\u4E0D\u8BEF\u62C6\u95EA\u5149/\u53D8\u5F02/\u539F\u521D\u53D8\u4F53">\u267B \u4E00\u952E\u63D0\u7EAF\u591A\u4F59\u666E\u901A\u5361</button>
    </div>
    <div class="filters"><div class="pill-group" id="codexStageGroup"></div></div>
    <div class="filters"><div class="pill-group" id="codexAffGroup"></div></div>
    <div class="codex-grid" id="codexGrid"></div>
    <div id="codexPager"></div>
  `;let e=document.getElementById("codexSearch"),t=(r,c=!1)=>{l.codexSearch=r,l.codexSearchTimer&&(clearTimeout(l.codexSearchTimer),l.codexSearchTimer=null),c?Kt({resetPage:!0}):l.codexSearchTimer=setTimeout(()=>{l.codexSearchTimer=null,Kt({resetPage:!0})},180)};e.addEventListener("compositionstart",()=>{l.codexComposing=!0}),e.addEventListener("compositionend",r=>{l.codexComposing=!1,t(r.target.value,!0)}),e.addEventListener("input",r=>{l.codexComposing||t(r.target.value,r.target.value.trim()==="")}),e.addEventListener("keydown",r=>{r.key==="Enter"&&(r.preventDefault(),t(r.target.value,!0))}),document.getElementById("codexSort").addEventListener("change",r=>{l.codexSort=r.target.value,E.click(),Kt({resetPage:!0})});let a=document.getElementById("codexGrid");a&&a.addEventListener("click",r=>{let c=r.target.closest("[data-card-id]");c&&et(c.dataset.cardId)});let i=document.getElementById("codexPager");i&&i.addEventListener("click",r=>{let c=r.target.closest("[data-page-delta]");!c||c.disabled||(E.click(),l.codexPage=(l.codexPage||1)+Number(c.dataset.pageDelta||0),Kt({scrollToTop:!0}))}),document.getElementById("btnBatchRecycle").addEventListener("click",async()=>{let r=u.getBatchRecyclePreview();if(r.totalCards<=0){B("\u5F53\u524D\u6CA1\u6709\u53EF\u5B89\u5168\u63D0\u7EAF\u7684\u591A\u4F59\u666E\u901A\u5361","warn");return}let c=Fe(r.gained);await Wt({title:"\u786E\u8BA4\u6279\u91CF\u63D0\u7EAF\u591A\u4F59\u666E\u901A\u5361\uFF1F",message:`\u9884\u8BA1\u63D0\u7EAF ${r.totalCards} \u5F20\u591A\u4F59\u666E\u901A\u5361\uFF0C\u8FD4\u8FD8\uFF1A${c}${r.totalEss?` + ${W(r.totalEss)} \u57FA\u56E0\u7CBE\u7CB9`:""}`,details:["\u5DF2\u81EA\u52A8\u4FDD\u62A4\u5168\u90E8 S7\u2013S16 \u9AD8\u9636\u7269\u79CD\u4E0E S1\u2013S6 \u5408\u6210\u4EB2\u672C","\u7EDD\u4E0D\u6D88\u8017\u95EA\u5149 / \u53D8\u5F02 / \u539F\u521D\u53D8\u4F53"],confirmText:"\u786E\u8BA4\u63D0\u7EAF",cancelText:"\u53D6\u6D88"})&&await ce(document.getElementById("btnBatchRecycle"),async()=>{try{let n=H()?await za({op:"batch_recycle"}):u.batchRecycleSurplus();E.recycle(),ft(document.getElementById("btnBatchRecycle"),{color:["#34d399","#38bdf8","#fde68a"],count:26,speed:4.5}),B(`\u6210\u529F\u63D0\u7EAF ${n.totalCards} \u5F20\u591A\u4F59\u666E\u901A\u5361\uFF1A${Fe(n.gained)}${n.totalEss?` + ${W(n.totalEss)} \u57FA\u56E0\u7CBE\u7CB9`:""}`,"good"),Pa(),U()}catch(n){B(n.message,"warn")}})}),Pa()}function Pa(){let s=document.getElementById("codexStats");if(!s)return;let e=u.getCollectionSummary(),t=u.getAffinityCounts(),a=u.getBatchRecyclePreview(),i=u.getStarGlobalBonuses();s.innerHTML=`
    <div class="stat-mini"><div class="k">\u56FE\u9274\u5B8C\u6210\u5EA6</div><div class="v">${e.discovered} / ${e.total} <span class="muted" style="font-size:12px">(${(e.discovered/e.total*100).toFixed(1)}%)</span></div></div>
    <div class="stat-mini"><div class="k">\u6C38\u4E45 ${dt} \u56DB\u91CD\u53D8\u4F53</div><div class="v" style="color:var(--gold)">${u.getPermanentCodexSummary().total} / ${dt}</div></div>
    <div class="stat-mini"><div class="k">\u95EA\u5149 / \u53D8\u5F02 / \u539F\u521D</div><div class="v" style="font-size:15px">${e.variantHits.shiny} / ${e.variantHits.mutant} / ${e.variantHits.primal}</div></div>
    <div class="stat-mini"><div class="k">\u603B\u89C9\u9192\u661F\u7EA7 / \u6EE1\u661F</div><div class="v" style="color:var(--good)">+${i.totalStarsAdded}\u2605 / ${i.fiveStarCount}\u6EE1</div></div>
  `;let r=document.getElementById("codexMasteryPanel");if(r){let h=u.getCodexMasteryStatus(),f=h.tiers.find(y=>!y.claimed);r.innerHTML=`
      <div class="codex-mastery-box">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <div>
            <b>\u{1F3C6} ${dt} \u56DB\u91CD\u53D8\u4F53\u56FE\u9274\u5927\u5E08</b>
            <span class="muted" style="font-size:12px;margin-left:6px">\u666E\u901A ${h.normal}/${e.total} \xB7 \u95EA\u5149 ${h.shiny}/${e.total} \xB7 \u53D8\u5F02 ${h.mutant}/${e.total} \xB7 \u539F\u521D ${h.primal}/${e.total}</span>
          </div>
          <span class="mono" style="font-size:12px;color:var(--good);font-weight:700">\u8DE8\u8F6E\u56DE\u6C38\u4E45 +${Math.round(h.globalBonus*100)}% \u4EA7\u51FA</span>
        </div>
        <div class="mastery-tiers-row">
          ${h.tiers.map(y=>`
            <div class="mastery-chip ${y.claimed?"claimed":y.claimable?"claimable":""}" title="${A(y.label)}">
              <span>${y.count}</span>
              ${y.claimable?`<button class="gold" data-claim-mastery="${y.count}" style="padding:2px 7px;font-size:11px">\u9886\u53D6</button>`:`<span>${y.claimed?"\u2713":"\u{1F512}"}</span>`}
            </div>
          `).join("")}
        </div>
        ${f?`<div class="muted" style="font-size:11.5px">\u4E0B\u4E00\u6863\u76EE\u6807\uFF1A<b>${f.count} / ${dt}</b>\uFF08\u5956\u52B1\uFF1A${A(f.label)}\uFF09</div>`:""}
      </div>
    `,r.querySelectorAll("[data-claim-mastery]").forEach(y=>{y.onclick=()=>{let k=Number(y.dataset.claimMastery);if(H()){try{let w=u.claimCodexMastery(k);E.milestone?.(),B(`\u{1F3C6} \u5DF2\u9886\u53D6 ${w.count} \u53D8\u4F53\u56FE\u9274\u5927\u5E08\u5956\u52B1\uFF1A${w.label}`,"good"),U({full:!0}),Pa(),Tt({op:"claim_reward",kind:"codex_mastery",tierCount:k}).then(()=>{u&&U({full:!1})}).catch(_=>B(_.message,"warn"))}catch(w){B(w.message,"warn")}return}ce(y,async()=>{try{let w=u.claimCodexMastery(k);E.milestone?.(),B(`\u{1F3C6} \u5DF2\u9886\u53D6 ${w.count} \u53D8\u4F53\u56FE\u9274\u5927\u5E08\u5956\u52B1\uFF1A${w.label}`,"good"),U(),Pa()}catch(w){B(w.message,"warn")}})}})}let c=document.getElementById("btnBatchRecycle");c&&(a.totalCards>0?(c.disabled=!1,c.className="good",c.textContent=`\u267B \u4E00\u952E\u63D0\u7EAF ${a.totalCards} \u5F20 (${Fe(a.gained)})`):(c.disabled=!0,c.className="",c.textContent="\u267B \u6682\u65E0\u591A\u4F59\u666E\u901A\u5361"));let o=document.getElementById("codexOwnGroup"),n=document.getElementById("codexStageGroup"),d=document.getElementById("codexAffGroup"),p=o.scrollLeft,m=n.scrollLeft,g=d.scrollLeft;o.innerHTML=[["all","\u5168\u90E8"],["discovered","\u5DF2\u53D1\u73B0"],["locked","\u672A\u53D1\u73B0"],["variant","\u542B\u7A00\u6709\u53D8\u4F53"],["star","\u2B50\u53EF\u5347\u661F"]].map(([h,f])=>`<button class="pill ${l.codexOwn===h?"active":""}" data-cx-own="${h}">${f}</button>`).join(""),n.innerHTML=["all",...u.data.tiers.map(h=>h.stage)].map(h=>{if(h==="all")return`<button class="pill ${l.codexStage==="all"?"active":""}" data-cx-stage="all">\u5168\u90E8 (${e.discovered}/${e.total})</button>`;let f=u.tierByStage[h],y=e.byStage[h];return`<button class="pill ${l.codexStage===h?"active":""}" data-cx-stage="${h}">${h}\u9636 ${f.rarity} (${y.discovered}/${y.total})</button>`}).join(""),d.innerHTML=["all",...u.data.affinities.map(h=>h.id)].map(h=>{if(h==="all")return`<button class="pill ${l.codexAff==="all"?"active":""}" data-cx-aff="all">\u5168\u90E8\u8C31\u7CFB</button>`;let f=u.affById[h],y=t[h]*3;return`<button class="pill ${l.codexAff===h?"active":""}" data-cx-aff="${h}" style="border-color:${l.codexAff===h?tr[h]:""}">${f.zh} +${y}%</button>`}).join(""),o.querySelectorAll("[data-cx-own]").forEach(h=>{h.onclick=()=>{l.codexOwn=h.dataset.cxOwn,E.click(),o.querySelectorAll("[data-cx-own]").forEach(f=>f.classList.toggle("active",f===h)),Kt({resetPage:!0})}}),n.querySelectorAll("[data-cx-stage]").forEach(h=>{h.onclick=()=>{l.codexStage=h.dataset.cxStage==="all"?"all":Number(h.dataset.cxStage),E.click(),n.querySelectorAll("[data-cx-stage]").forEach(f=>f.classList.toggle("active",f===h)),Kt({resetPage:!0})}}),d.querySelectorAll("[data-cx-aff]").forEach(h=>{h.onclick=()=>{l.codexAff=h.dataset.cxAff,E.click(),d.querySelectorAll("[data-cx-aff]").forEach(f=>{let y=f===h;f.classList.toggle("active",y),f.style.borderColor=y&&f.dataset.cxAff!=="all"?tr[f.dataset.cxAff]:""}),Kt({resetPage:!0})}}),Zt(o,p),Zt(n,m),Zt(d,g),Kt()}function Kt({resetPage:s=!1,scrollToTop:e=!1}={}){let t=document.getElementById("codexGrid");if(!t||!u)return;s&&(l.codexPage=1);let a=u.getAffinityCounts(),i=l.codexSearch.trim().toLowerCase(),r=u.data.cards.filter(p=>{if(l.codexStage!=="all"&&p.stage!==l.codexStage||l.codexAff!=="all"&&!p.aff.includes(l.codexAff))return!1;let m=u.isDiscovered(p.id);if(l.codexOwn==="discovered"&&!m||l.codexOwn==="locked"&&m)return!1;if(l.codexOwn==="variant"){let g=u.getEntry(p.id);if(!g||(g.shiny||0)+(g.mutant||0)+(g.primal||0)===0)return!1}if(l.codexOwn==="star"){let g=u.getCardStarUpgradeInfo(p.id);if(!g||g.maxed||!g.canUpgrade)return!1}return!(i&&!`${p.zh} ${p.name} ${p.eraZh} ${p.rarity}`.toLowerCase().includes(i))});if(l.codexSort==="rate"){let p=new Map;for(let m of r)p.set(m.id,u.getCardRate(m.id,a));r.sort((m,g)=>p.get(g.id)-p.get(m.id)||g.rate-m.rate)}else l.codexSort==="qty"?r.sort((p,m)=>u.getTotalCopies(m.id)-u.getTotalCopies(p.id)||p.stage-m.stage):l.codexSort==="rarity"?r.sort((p,m)=>m.stage-p.stage||m.rate-p.rate):r.sort((p,m)=>p.stage-m.stage||p.id.localeCompare(m.id));let c=nn("codex"),o=Math.max(1,Math.ceil(r.length/c));l.codexPage=Math.max(1,Math.min(o,l.codexPage||1));let n=r.slice((l.codexPage-1)*c,l.codexPage*c);t.innerHTML=n.length?n.map(p=>{let m=!u.isDiscovered(p.id);return pe()?`<div>${bt(p,{locked:m,showQty:!0})}</div>`:`<div class="codex-cell" style="aspect-ratio:0.72">${bt(p,{locked:m,showQty:!0})}</div>`}).join(""):'<div class="box muted" style="grid-column:1/-1;text-align:center;padding:36px">\u6CA1\u6709\u5339\u914D\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u7684\u7269\u79CD\u3002</div>';let d=document.getElementById("codexPager");d&&(d.innerHTML=cn(l.codexPage,o,r.length)),e&&t.scrollIntoView({behavior:"smooth",block:"start"})}function et(s){let e=u.cardById[s];if(!e)return;let t=!u.isDiscovered(s),a=u.getEntry(s),i=u.getBestOwnedVariant(s),r=u.getCardAffinityMultiplier(e),c=u.getCardRate(s),o=document.getElementById("detailOverlay"),n=document.getElementById("detailModal");n.style.maxWidth="",n.style.width="";let d=u.data.packs.filter(M=>M.odds[e.rarity]).map(M=>`${M.zh} (${(M.odds[e.rarity]*100).toFixed(M.odds[e.rarity]<.01?1:0)}%)`),p=(M,R="",F=!1)=>{let T=!u.isDiscovered(M.id),V=T?ni(M):wt(M);return F?`<div class="lineage-node current ${T?"locked":""}" style="--rc:${M.color}">${V}<span><b>${T?"\uFF1F\uFF1F\uFF1F":M.zh}</b></span></div>`:`<button class="lineage-node ${T?"locked":""}" style="--rc:${M.color}" data-jump-card="${M.id}">${V}<span>${T?`${M.rarity} ???`:M.zh}${R}</span></button>`},m=e.recipe?e.recipe.parents.map(M=>{let R=u.cardById[M.id];return p(R,` (${u.getTotalCopies(M.id)}/${M.copies})`)}).join(""):'<span class="muted" style="font-size:12px">\u539F\u59CB\u5206\u5B50</span>',g=e.usedBy.length?e.usedBy.map(M=>p(u.cardById[M])).join(""):'<span class="muted" style="font-size:12px">\u7EC8\u6781\u5F62\u6001</span>',h=a?Ae.map(M=>`${u.variantById[M].zh} \xD7${a[M]||0}`).join(" \xB7 "):"\u5C1A\u672A\u6301\u6709",f=u.getRecycleValue(s),y=(a?.normal||0)>1,k=u.getSafeKeepCount(s),w=!t&&u.getTotalCopies(s)>0?u.getCardStarUpgradeInfo(s):null,_=w?`
    <div class="star-upgrade-box">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
        <div>
          <span style="font-weight:800">\u2B50 \u89C9\u9192\u661F\u7EA7\uFF1A</span>
          <span style="color:var(--gold);letter-spacing:1px">${"\u2605".repeat(w.star)}${"\u2606".repeat(5-w.star)}</span>
          <span class="muted" style="font-size:12px;margin-left:4px">\u4EA7\u51FA \xD7${w.curProdMult.toFixed(2)} \xB7 \u6218\u529B \xD7${w.curCombatMult.toFixed(2)}</span>
        </div>
        ${w.maxed?'<span class="badge new" style="background:var(--gold);color:#0b0e14">\u6EE1\u661F\u5149\u73AF +1%</span>':""}
      </div>
      ${w.maxed?`<div class="muted" style="font-size:12px;margin-top:4px">\u5DF2\u8FBE\u6700\u9AD8 5\u2605\uFF01\u6C38\u4E45\u4E3A\u300C${e.affZh.join("/")}\u300D\u8C31\u7CFB\u63D0\u4F9B +1% \u5168\u5C40\u4EA7\u51FA\u5149\u73AF\u3002</div>`:`
          <div class="muted" style="font-size:12px;margin-top:4px">
            \u5347\u81F3 ${w.nextStar}\u2605\uFF08\u4EA7\u51FA \xD7${w.nextProdMult.toFixed(2)} \xB7 \u6218\u529B \xD7${w.nextCombatMult.toFixed(2)}\uFF09\uFF1A
            \u9700\u591A\u4F59\u526F\u672C <b>${w.copyAvail}/${w.copyNeed}</b> + <b>${W(w.resAmt)} ${w.resZh}</b>\uFF08\u4FDD\u7559\u5E95\u5361\u4E0E\u53D8\u4F53\uFF09
          </div>
          <div style="margin-top:8px">
            <button class="${w.canUpgrade?"gold":""}" id="btnUpgradeStar" ${w.canUpgrade?"":"disabled"}>\u2B50 \u89C9\u9192\u5347\u661F (${w.star}\u2605 \u2192 ${w.nextStar}\u2605)</button>
          </div>
        `}
    </div>
  `:"";n.className="detail-modal",n.innerHTML=`
    ${pe()?"":`
      <div class="detail-card-wrap">
        ${bt(e,{locked:t,showQty:!0,clickable:!1,eager:!0,fullArt:!0})}
      </div>
    `}
    <div class="detail-meta">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
        <div>
          <h3>${t?`\u672A\u53D1\u73B0\u7269\u79CD\uFF08${e.rarity} ${e.eraZh}\uFF09`:`${A(e.zh)} <span class="muted" style="font-size:14px;font-weight:500">${A(e.name)}</span>`}</h3>
          <div class="muted" style="font-size:12px">\u7B2C ${e.stage} \u9636 \xB7 ${e.eraZh} \xB7 ${e.rarity} ${e.rarityZh}</div>
        </div>
        <button class="ghost" id="btnCloseDetail">\u2715</button>
      </div>

      <dl class="kv-list">
        <dt>\u6240\u5C5E\u8C31\u7CFB</dt><dd>${e.affZh.join(" / ")}\uFF08\u5F53\u524D\u8C31\u7CFB\u52A0\u6210 \xD7${r.toFixed(2)}\uFF09</dd>
        <dt>\u7279\u6027\u5B9A\u4F4D</dt><dd>${e.traitZh} \xB7 <span class="role-badge">${va[e.trait]?.role||""}</span> <span class="muted" style="font-size:12px">${va[e.trait]?.short||""}</span></dd>
        <dt>\u5F53\u524D\u5B9E\u9645\u4EA7\u51FA</dt><dd style="color:var(--good)">${i?`+${W(c)} ${e.resZh}/\u79D2\uFF08${u.isOnBoard(s)?"\u751F\u6001\u76D8\u4E3B\u529B100%+":c<=0?"\u6D3E\u9063\u9501\u5B9A\u4E2D":e.stage<=Math.max(1,u.getHighestUnlockedStage())-2?"\u4F4E\u9636\u4ED3\u5E9335%":"\u4ED3\u5E93\u95F2\u7F6E15%"} \xB7 \u53D8\u4F53\uFF1A${u.variantById[i].zh} \xD7${u.variantById[i].mult}\uFF09`:"0/\u79D2\uFF08\u5F53\u524D\u6301\u6709 0 \u5F20\uFF09"}</dd>
        <dt>\u6301\u6709\u53D8\u4F53</dt><dd class="mono" style="font-size:12px">${h}${u.getBusyCount(s)>0?`\uFF08\u6D3E\u9063\u9501\u5B9A \xD7${u.getBusyCount(s)}\uFF09`:""}</dd>
        <dt>\u5F00\u5305\u6765\u6E90</dt><dd style="font-size:12px">${d.length?d.join("\u3001"):"\u4EC5\u901A\u8FC7\u5408\u6210\u8FDB\u5316\u83B7\u5F97\uFF08\u4E0D\u53EF\u5F00\u5305\uFF09"}</dd>
      </dl>

      ${_}

      ${t?`
        <div class="detail-unlock-box" data-no-i18n="1">
          <div style="font-weight:800;font-size:13px">${re()==="en"?"\u{1F513} How to Unlock":"\u{1F513} \u5982\u4F55\u89E3\u9501\u8FD9\u5F20\u5361"}</div>
          <div class="muted" style="font-size:12px;margin-top:4px;line-height:1.5">
            ${d.length?re()==="en"?`Drops from Packs: ${A(gt(d.join(", ")))}`:`\u53EF\u901A\u8FC7\u4EE5\u4E0B\u5361\u5305\u62BD\u53D6\uFF1A${A(d.join("\u3001"))}`:re()==="en"?`Craft-Only species: fuse the 2 parent species below in Evolve (Stage ${e.stage}).`:`\u4EC5\u9650\u5408\u6210\u8FDB\u5316\uFF1A\u96C6\u9F50\u4E0B\u65B9 2 \u79CD\u4EB2\u4EE3\u7269\u79CD\u5E76\u5728\u300C\u5408\u6210\u8FDB\u5316\u300D\u7B2C ${e.stage} \u9636\u878D\u5408\u89E3\u9501\u3002`}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
            ${d.length?`<button class="primary" type="button" id="btnDetailGoPacks">${re()==="en"?"Go to Packs":"\u524D\u5F80\u5F00\u5361\u5305"}</button>`:""}
            ${e.recipe?`<button class="primary" type="button" id="btnGoEvolveTop">${re()==="en"?`Go to Evolve S${e.stage}`:`\u524D\u5F80\u7B2C ${e.stage} \u9636\u5408\u6210`}</button>`:""}
          </div>
        </div>
      `:""}

      <div style="margin-top:10px">
        <div class="muted" style="font-size:12px">\u8FDB\u5316\u8C31\u7CFB\u94FE\uFF08\u70B9\u51FB\u8282\u70B9\u8DF3\u8F6C\uFF09\uFF1A</div>
        <div class="lineage-flow">
          <div class="lineage-col">${m}</div>
          <span class="lineage-arrow">\u2192</span>
          ${p(e,"",!0)}
          <span class="lineage-arrow">\u2192</span>
          <div class="lineage-col">${g}</div>
        </div>
      </div>

      <div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">
        ${u.getTotalCopies(s)>0?u.isOnBoard(s)?'<button class="danger" id="btnDetailToggleBoard">\u4ECE\u751F\u6001\u76D8\u4E0B\u9635</button>':'<button class="good" id="btnDetailToggleBoard">\u4E0A\u9635\u5230\u751F\u6001\u76D8</button>':""}
        ${e.recipe?`<button class="primary" id="btnGoEvolve">\u524D\u5F80\u7B2C ${e.stage} \u9636\u5408\u6210\u9875\u9762</button>`:""}
        ${y?`<button id="btnRecycleOne" title="\u5B89\u5168\u6279\u91CF\u63D0\u7EAF\u4FDD\u7559\u7EBF\uFF1A${k} \u5F20">\u267B \u63D0\u7EAF 1 \u5F20\u591A\u4F59\u666E\u901A\u5361 (+${W(f.amount)} ${f.zh})</button>`:""}
      </div>
    </div>
  `,o.classList.remove("hidden"),document.getElementById("btnCloseDetail").onclick=()=>o.classList.add("hidden"),n.querySelectorAll("[data-jump-card]").forEach(M=>{M.onclick=()=>et(M.dataset.jumpCard)});let z=document.getElementById("btnDetailGoPacks");z&&(z.onclick=()=>{o.classList.add("hidden"),ve("packs")});let P=document.getElementById("btnGoEvolveTop");P&&(P.onclick=()=>{o.classList.add("hidden"),l.evolveStage=e.stage,l.evolveOnlyReady=!1,ve("evolve")});let x=document.getElementById("btnGoEvolve");x&&(x.onclick=()=>{o.classList.add("hidden"),l.evolveStage=e.stage,l.evolveOnlyReady=!1,ve("evolve")});let v=document.getElementById("btnDetailToggleBoard");v&&(v.onclick=()=>{try{u.isOnBoard(s)?(u.unequipCard(s),B(`\u5DF2\u5C06\u300C${e.zh}\u300D\u79FB\u81F3\u4ED3\u5E93\uFF0815% \u80CC\u666F\u4EA7\u51FA\uFF0C\u53EF\u6D3E\u9063\uFF09`,"")):(u.equipCard(s),B(`\u5DF2\u5C06\u300C${e.zh}\u300D\u4E0A\u9635\u5230\u751F\u6001\u76D8\uFF01`,"good")),H()&&pa(),E.click(),U(),l.tab==="eco"&&Rt(),et(s)}catch(M){B(M.message,"warn")}});let b=document.getElementById("btnRecycleOne");b&&(b.onclick=M=>ce(M.currentTarget,async()=>{try{let R;if(H()){let F=await za({op:"recycle",cardId:s,count:1,variant:"normal"});R={...F,zh:u.resById[F.res]?.zh||F.res}}else R=u.recycleCard(s,1,"normal");E.recycle(),B(`\u5DF2\u63D0\u7EAF 1 \u5F20\u300C${e.zh}\u300D\u666E\u901A\u5361\uFF1A+${W(R.total)} ${R.zh}`,"good"),U(),l.tab==="codex"&&Pa(),et(s)}catch(R){B(R.message,"warn")}}));let C=document.getElementById("btnUpgradeStar");C&&(C.onclick=M=>ce(M.currentTarget,async()=>{try{let R;if(H()){let F=await Tt({op:"upgrade_star",cardId:s});R={...F,card:u.cardById[F.cardId]||e}}else R=u.upgradeCardStar(s);ze("star_upgraded",{stage:e.stage,star:R.star}),E.evolve(Math.min(10,e.stage+1)),B(`\u2B50\u300C${R.card.zh}\u300D\u89C9\u9192\u5347\u81F3 ${R.star}\u2605\uFF01`,"good"),U(),l.tab==="codex"&&Pa(),et(s)}catch(R){B(R.message,"warn")}}))}function Je({skipRefresh:s=!1}={}){H()&&!s&&!l.serverRef&&!l.serverRefSyncing&&(l.serverRefSyncing=!0,dr("",{force:!0}).then(x=>{if(!x||!l.serverRef?.ok)return;let v=document.getElementById("detailOverlay"),b=document.getElementById("detailModal");v&&!v.classList.contains("hidden")&&b?.classList.contains("share-modal")&&Je({skipRefresh:!0})}).catch(()=>{}).finally(()=>{l.serverRefSyncing=!1}));let e=document.getElementById("detailOverlay"),t=document.getElementById("detailModal");t.className="share-modal",t.style.maxWidth="",t.style.width="";let a=u.getReferralStatus(),i=l.serverRef,r=!!(i&&i.ok),c=r&&i.code?i.code:a.myCode,o=r?Math.max(a.verifiedCount,Number(i.inviteCount)||0):a.verifiedCount,n=new Set(r&&Array.isArray(i.claimedTiers)?i.claimedTiers:[]),d=a.milestones.map(x=>{let v=x.claimed||n.has(x.count),b=o>=x.count;return{...x,done:b,claimed:v,claimable:b&&!v,progress:`${Math.min(x.count,o)} / ${x.count}`}}),p=r?i.lastShareDay!==i.serverDate&&a.canClaimDailyShare:a.canClaimDailyShare,m=_e()?Io(c,pe(),re()):c?Zr(`${location.origin}${location.pathname}`,c,pe()):`${location.origin}${location.pathname}`,g=c?_e()?Zo(m,c,u.getCollectionSummary().discovered):Yr(m,c,u.getCollectionSummary().discovered):m,h=typeof navigator<"u"&&typeof navigator.share=="function",f=l.pendingRefCode&&!a.claimedInviterCode&&l.pendingRefCode!==c?l.pendingRefCode:"",y=async x=>{if(H()){try{let b=await ga({op:"referral_op",sub:"daily_share"});if(b){if(l.serverRef={...l.serverRef||{ok:!0,code:c},lastShareDay:b.day},!b.granted){B("\u4ECA\u65E5\u5206\u4EAB\u5956\u52B1\u5DF2\u9886\u8FC7\uFF08UTC+8 \u660E\u65E5\u5237\u65B0\uFF09","");return}E.milestone(),x&&!pe()&&ft(x,{color:["#fbbf24","#34d399","#38bdf8","#ffffff"],count:36,speed:5.5});let C=u.packById[b.packId||"soup"]?.zh||"\u539F\u59CB\u6C64\u5361\u5305";B(`\u{1F381} \u6BCF\u65E5\u9996\u6B21\u5206\u4EAB\u6210\u529F\uFF01\u5DF2\u8D60\u9001 ${C} \u514D\u8D39\u5238 \xD71`,"gold"),U(),l.tab==="packs"&&yt()}}catch(b){B(b.message,"warn")}return}if(r){let b=await da({action:"daily_share",preferredCode:c});if(b&&b.ok&&(l.serverRef={...l.serverRef,lastShareDay:b.day},!b.granted)){B("\u4ECA\u65E5\u5206\u4EAB\u5956\u52B1\u5DF2\u9886\u8FC7\uFF08UTC+8 \u660E\u65E5\u5237\u65B0\uFF09","");return}}let v=u.claimDailyShareReward();v.granted&&(E.milestone(),x&&!pe()&&ft(x,{color:["#fbbf24","#34d399","#38bdf8","#ffffff"],count:36,speed:5.5}),B(`\u{1F381} \u6BCF\u65E5\u9996\u6B21\u5206\u4EAB\u6210\u529F\uFF01\u5DF2\u8D60\u9001 ${v.packZh} \u514D\u8D39\u5238 \xD71`,"gold"),U(),Ee(!0),l.tab==="packs"&&yt())},k=H();t.innerHTML=`
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:12px">
      <div>
        <h3 style="margin:0;font-size:19px">\u{1F381} \u597D\u53CB\u5206\u4EAB\u9001\u5361\u5305</h3>
        <div class="muted" style="font-size:12px;margin-top:2px">${k?"\u6BCF\u65E5\u5206\u4EAB\u7ACB\u9001 1 \u5F20\u5361\u5305\u5238 \xB7 \u597D\u53CB\u6253\u5F00\u9886 2 \u5238 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xB7 \u670D\u52A1\u7AEF\u81EA\u52A8\u6838\u9500 1/3/5/10 \u9636\u68AF\u5927\u5956":"\u6BCF\u65E5\u5206\u4EAB\u7ACB\u9001 1 \u5F20\u5361\u5305\u5238 \xB7 \u597D\u53CB\u6253\u5F00\u9886 2 \u5238 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xB7 \u6838\u9500\u597D\u53CB\u56DE\u6267\u518D\u4EAB 1/3/5/10 \u9636\u68AF\u5927\u5956"}</div>
      </div>
      <button class="ghost" id="btnCloseShare">\u2715</button>
    </div>

    <div class="box" style="margin-bottom:12px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <div>
          <span class="muted" style="font-size:12px">\u6211\u7684\u4E13\u5C5E\u9080\u8BF7\u7801\uFF1A</span>
          <b class="mono" style="font-size:17px;color:var(--gold)">${A(c||(H()?"\u540C\u6B65\u4E2D\u2026":""))}</b>
        </div>
        <span class="badge ${p?"new":""}">${p?"\u4ECA\u65E5\u5206\u4EAB\u53EF\u9886 +1 \u5238":"\u4ECA\u65E5\u5206\u4EAB\u5956\u52B1\u5DF2\u9886"}</span>
      </div>
      <input class="form-input mono" id="shareLinkBox" value="${A(m)}" readonly style="font-size:12px;margin-bottom:8px">
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="${p?"gold":"primary"}" id="btnCopyShareLink">\u{1F4CB} \u590D\u5236\u94FE\u63A5${p?"\u5E76\u9886\u4ECA\u65E5\u5361\u5305":""}</button>
        <button id="btnCopyShareText">\u{1F4DD} \u590D\u5236\u5206\u4EAB\u6587\u6848</button>
        ${h?'<button id="btnNativeShare">\u{1F4F1} \u547C\u8D77\u7CFB\u7EDF\u5206\u4EAB</button>':""}
      </div>
    </div>

    <div class="box" style="margin-bottom:12px">
      <h4 style="margin:0 0 6px;font-size:14px">\u{1F39F}\uFE0F \u53D7\u9080\u597D\u53CB\u9886\u65B0\u4EBA\u5927\u793C\u5305\uFF08\u539F\u59CB\u6C64\u5238 \xD72 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD71 + 150 RNA\uFF09</h4>
      ${a.claimedInviterCode?`
        <div class="muted" style="font-size:12px;margin-bottom:6px">
          \u2705 \u5DF2\u7ED1\u5B9A\u9080\u8BF7\u7801 <b class="mono">${A(a.claimedInviterCode)}</b>${k?"\uFF08\u670D\u52A1\u7AEF\u5DF2\u81EA\u52A8\u4E3A\u9080\u8BF7\u4EBA\u8BB0\u8D26\u53D1\u5238\uFF09":"\u3002\u8BF7\u628A\u4E0B\u65B9\u300C\u597D\u53CB\u56DE\u6267\u7801\u300D\u53D1\u7ED9\u9080\u8BF7\u4F60\u7684\u4EBA\u6838\u9500\u9886\u5305\uFF1A"}
        </div>
        ${k?"":`
          <textarea class="share-code-box" id="myAckBox" readonly>${A(a.myAckCode)}</textarea>
          <div style="margin-top:8px">
            <button class="good" id="btnCopyMyAck">\u{1F4CB} \u590D\u5236\u6211\u7684\u56DE\u6267\u7801\u53D1\u7ED9\u597D\u53CB</button>
          </div>
        `}
      `:`
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <input class="form-input mono" id="inpInviterCode" placeholder="\u8F93\u5165\u597D\u53CB\u9080\u8BF7\u7801\uFF0C\u4F8B\u5982 EVO-7K4M9P" value="${A(f)}" style="flex:1;min-width:180px">
          <button class="gold" id="btnRedeemInvite" style="flex-shrink:0">\u7ACB\u9886\u65B0\u4EBA\u793C\u5305</button>
        </div>
      `}
    </div>

    <div class="box">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <h4 style="margin:0;font-size:14px">${k?"\u2728 \u9080\u8BF7\u9636\u68AF\u5361\u5305\u5956\u52B1":"\u2728 \u6838\u9500\u597D\u53CB\u56DE\u6267 & \u9636\u68AF\u5361\u5305\u5956\u52B1"}</h4>
        <span class="mono muted" style="font-size:12px">\u5DF2\u6838\u9500\u597D\u53CB\uFF1A<b>${o}</b> / ${a.maxVerified}</span>
      </div>
      ${k?"":`
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
          <input class="form-input mono" id="inpFriendAck" placeholder="\u7C98\u8D34\u597D\u53CB\u53D1\u6765\u7684 EVO2-ACK- \u56DE\u6267\u7801\uFF0C\u6BCF\u6838\u9500 1 \u4F4D\u7ACB\u9001 1 \u5F20\u5361\u5305\u5238 + \u8BF1\u53D8\u5242" style="flex:1;min-width:200px;font-size:11.5px">
          <button class="primary" id="btnRedeemAck" style="flex-shrink:0">\u6838\u9500\u9886\u5361\u5305</button>
        </div>
      `}
      <div class="ref-ms-grid">
        ${d.map(x=>`
          <div class="ref-ms-card ${x.claimed?"claimed":x.claimable?"claimable":""}">
            <div style="font-weight:800;font-size:13px">${x.count} \u4F4D\u597D\u53CB</div>
            <div class="muted" style="font-size:11px;line-height:1.35">${A(x.label)}</div>
            <div style="margin-top:auto">
              ${x.claimable?`<button class="gold" data-claim-ref-ms="${x.count}" style="width:100%;padding:4px 8px;font-size:11.5px">\u9886\u53D6</button>`:`<span class="mono muted" style="font-size:11px">${x.claimed?"\u2705 \u5DF2\u9886\u53D6":x.progress}</span>`}
            </div>
          </div>
        `).join("")}
      </div>
      ${!k&&a.verifiedFriends.length?`
        <div class="muted" style="font-size:11.5px;margin-top:10px">
          \u5DF2\u6838\u9500\uFF1A${a.verifiedFriends.map(x=>`${A(x.friendName)}(${A(x.friendCode)})`).join("\u3001")}
        </div>
      `:""}
      <div class="muted" style="font-size:11px;margin-top:10px;line-height:1.45">
        ${k||r?"\u670D\u52A1\u7AEF\u6743\u5A01\u8BB0\u8D26\u5DF2\u5F00\u542F\uFF1A\u597D\u53CB\u901A\u8FC7\u4F60\u7684\u94FE\u63A5\u6253\u5F00\u5373\u81EA\u52A8\u4E3A\u4F60\u8BB0\u8D26\u53D1\u5238\uFF0C\u65E0\u9700\u590D\u5236\u56DE\u6267\u7801\uFF01":`\u8BF4\u660E\uFF1A\u5F53\u524D\u4E3A\u7EAF\u9759\u6001\u9632\u5237\u6A21\u5F0F\uFF0C\u6BCF\u65E5\u5206\u4EAB\u7ACB\u5F97 1 \u5238\uFF0C\u9080\u8BF7\u597D\u53CB\u901A\u8FC7 FNV \u6821\u9A8C\u56DE\u6267\u7801\u6838\u9500\uFF08\u4E0A\u9650 ${a.maxVerified} \u4EBA\uFF09\u3002`}
      </div>
    </div>
  `,e.classList.remove("hidden"),document.getElementById("btnCloseShare").onclick=()=>e.classList.add("hidden"),document.getElementById("btnCopyShareLink").onclick=x=>ce(x.currentTarget,async()=>{try{await navigator.clipboard.writeText(m),B("\u4E13\u5C5E\u5206\u4EAB\u94FE\u63A5\u5DF2\u590D\u5236\uFF01","good")}catch{document.getElementById("shareLinkBox")?.select(),B("\u8BF7\u6309 Ctrl+C \u590D\u5236\u9009\u4E2D\u94FE\u63A5","")}await y(x.currentTarget),Je({skipRefresh:!0})}),document.getElementById("btnCopyShareText").onclick=x=>ce(x.currentTarget,async()=>{try{await navigator.clipboard.writeText(g),B("\u5206\u4EAB\u6587\u6848\u5DF2\u590D\u5236\uFF0C\u53EF\u76F4\u63A5\u53D1\u5FAE\u4FE1/QQ/Discord\uFF01","good")}catch{prompt("\u590D\u5236\u4EE5\u4E0B\u5206\u4EAB\u6587\u6848\uFF1A",g)}await y(x.currentTarget),Je({skipRefresh:!0})});let w=document.getElementById("btnNativeShare");w&&(w.onclick=async x=>{try{await navigator.share({title:"\u8FDB\u5316\u5361\u5305 \xB7 Evolve Cards",text:g,url:m}),await y(x.currentTarget),Je({skipRefresh:!0})}catch{}});let _=document.getElementById("btnRedeemInvite");_&&(_.onclick=x=>ce(x.currentTarget,async()=>{let v=document.getElementById("inpInviterCode")?.value||"";try{let b=Ie(v);if(H()){if(!b)throw new Error("\u9080\u8BF7\u7801\u683C\u5F0F\u4E0D\u6B63\u786E\uFF08\u5E94\u4E3A EVO- \u52A0 6 \u4F4D\u5B57\u6BCD/\u6570\u5B57\uFF0C\u4E0D\u542B 0/O/1/I\uFF09");let C=await ga({op:"referral_op",sub:"bind_invite",refCode:b});l.serverRef={...l.serverRef||{ok:!0,code:c},referredBy:C?.inviterCode||b}}else{let C=At();if(r){if(!b)throw new Error("\u9080\u8BF7\u7801\u683C\u5F0F\u4E0D\u6B63\u786E\uFF08\u5E94\u4E3A EVO- \u52A0 6 \u4F4D\u5B57\u6BCD/\u6570\u5B57\uFF0C\u4E0D\u542B 0/O/1/I\uFF09");let M=await da({action:"bind",refCode:b,preferredCode:c,name:C.playerName});if(!M||!M.ok){let R={self_referral:"\u4E0D\u80FD\u4F7F\u7528\u81EA\u5DF1\u7684\u9080\u8BF7\u7801",already_bound:"\u4F60\u5DF2\u7ED1\u5B9A\u8FC7\u597D\u53CB\u9080\u8BF7\u7801",code_not_found:"\u672A\u627E\u5230\u8BE5\u9080\u8BF7\u7801\uFF0C\u8BF7\u6838\u5BF9\u540E\u91CD\u8BD5",invalid_code:"\u9080\u8BF7\u7801\u683C\u5F0F\u4E0D\u6B63\u786E"};throw new Error(R[M?.error]||"\u7ED1\u5B9A\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5")}l.serverRef={...l.serverRef,referredBy:M.inviterCode}}u.redeemInviteCode(v,C.playerName),Ee(!0)}l.pendingRefCode="",E.milestone(),B("\u65B0\u4EBA\u793C\u5305\u5DF2\u5230\u8D26\uFF1A\u539F\u59CB\u6C64\u5238 \xD72 + \u9AD8\u80FD\u8BF1\u53D8\u5242 \xD71 + 150 RNA\uFF01","gold"),U(),l.tab==="packs"&&yt(),Je({skipRefresh:!0})}catch(b){B(b.message,"warn")}}));let z=document.getElementById("btnCopyMyAck");z&&(z.onclick=async()=>{try{await navigator.clipboard.writeText(a.myAckCode),B("\u56DE\u6267\u7801\u5DF2\u590D\u5236\uFF0C\u53D1\u7ED9\u9080\u8BF7\u4F60\u7684\u597D\u53CB\u6838\u9500\u9886\u5361\u5305\u5427\uFF01","good")}catch{document.getElementById("myAckBox")?.select(),B("\u8BF7\u6309 Ctrl+C \u590D\u5236\u9009\u4E2D\u56DE\u6267\u7801","")}});let P=document.getElementById("btnRedeemAck");P&&(P.onclick=()=>{let x=document.getElementById("inpFriendAck")?.value||"";try{let v=u.redeemFriendAck(x);E.milestone(),B(`\u6838\u9500\u6210\u529F\uFF01\u6765\u81EA\u300C${v.friend.friendName}\u300D\uFF1A\u83B7 ${v.rewardPackZh}\u5238\xD71 + ${we[v.rewardMutagen]?.name||""}\xD71`,"gold"),U(),l.tab==="packs"&&yt(),Je({skipRefresh:!0})}catch(v){B(v.message,"warn")}}),t.querySelectorAll("[data-claim-ref-ms]").forEach(x=>{x.onclick=v=>ce(v.currentTarget,async()=>{let b=Number(x.dataset.claimRefMs);try{if(H()){let C=await ga({op:"referral_op",sub:"claim_tier",tier:b});l.serverRef={...l.serverRef||{ok:!0,code:c},claimedTiers:C?.claimedTiers||[]};let M=d.find(R=>R.count===b);E.milestone(),B(`\u5DF2\u9886\u53D6\u9080\u8BF7\u91CC\u7A0B\u7891\u5956\u52B1\uFF1A${C?.def?.label||M?.label||b}`,"gold")}else if(r){let C=await da({action:"claim_tier",tier:b,preferredCode:c});if(!C||!C.ok){let R={not_enough_invites:`\u9700\u5148\u9080\u8BF7 ${b} \u4F4D\u6709\u6548\u597D\u53CB`,already_claimed:"\u8BE5\u9080\u8BF7\u5956\u52B1\u5DF2\u9886\u53D6"};throw new Error(R[C?.error]||"\u9886\u53D6\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5")}l.serverRef={...l.serverRef,claimedTiers:C.claimedTiers};let M=d.find(R=>R.count===b);if(M&&!u.state.referral.claimedMilestones.includes(b)){u.state.tickets[M.packId]=(u.state.tickets[M.packId]||0)+M.qty;for(let[R,F]of Object.entries(M.mutagens||{}))u.addMutagen(R,F);u.state.referral.claimedMilestones.push(b),u.save(),Ee(!0)}E.milestone(),B(`\u5DF2\u9886\u53D6\u9080\u8BF7\u91CC\u7A0B\u7891\u5956\u52B1\uFF1A${M?.label||b}`,"gold")}else{let C=u.claimReferralMilestone(b);E.milestone(),B(`\u5DF2\u9886\u53D6\u9080\u8BF7\u91CC\u7A0B\u7891\u5956\u52B1\uFF1A${C.label}`,"gold")}U(),l.tab==="packs"&&yt(),Je({skipRefresh:!0})}catch(C){B(C.message,"warn")}})})}function Le(s=null){let e=document.getElementById("detailOverlay"),t=document.getElementById("detailModal"),a=Z.getCurrentUser(),i=Z.getSyncMode(),r=Z.listAccounts();s?l.accountMode=s:!a&&l.accountMode!=="register"&&l.accountMode!=="sync"&&(l.accountMode="login"),t.className="account-modal",t.style.maxWidth="",t.style.width="";let c=`
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:12px">
      <div>
        <h3 style="margin:0;font-size:19px">${a?`${a.avatar} \u8D26\u53F7\u4E2D\u5FC3\uFF1A${A(a.nickname)}`:"\u{1F464} \u8D26\u53F7\u4E0E\u5B58\u6863\u540C\u6B65"}</h3>
        <div class="muted" style="font-size:12px;margin-top:2px">${A(i.label)}</div>
      </div>
      <div style="display:flex;gap:6px;align-items:center">
        <button class="gold" id="btnAccOpenShare" style="font-size:12px;padding:5px 10px">\u{1F381} \u5206\u4EAB\u9886\u5361\u5305</button>
        <button class="ghost" id="btnCloseAccount">\u2715</button>
      </div>
    </div>
  `;if(ue()&&!a){e.classList.add("hidden"),Qe(),setTimeout(()=>{try{document.getElementById("gateLoginUser")?.focus()}catch{}},10);return}if(a&&ue()){let m=u?u.getCollectionSummary():{discovered:0,total:u?.data?.cards?.length||500},g=Z.getCloudSyncMeta(),h=g?.lastSyncedAt?new Date(g.lastSyncedAt).toLocaleString(re()==="en"?"en-US":"zh-CN",{hour12:!1}):"",f=!!l.googleAuth?.available,y=a.googleLinked?`<div style="color:var(--good);font-weight:700;font-size:13px">\u2705 \u5DF2\u7ED1\u5B9A Google \u8D26\u53F7${a.googleEmail?` <span class="muted mono" style="font-weight:400">(${A(a.googleEmail)})</span>`:""}</div>`:f?'<button type="button" class="btn-google" id="btnAccBindGoogle"><span>G</span><span>\u7ED1\u5B9A Google \u8D26\u53F7\uFF08\u4E92\u901A\u5171\u4EAB\u8FDB\u5EA6\uFF09</span></button>':'<div class="muted" style="font-size:12px">Google \u767B\u5F55\u4E92\u901A\u5C06\u5728\u7AD9\u70B9\u5B8C\u6210 OAuth \u914D\u7F6E\u540E\u81EA\u52A8\u5F00\u542F</div>',k=a.hasPassword?"":`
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
    `;t.innerHTML=`
      ${c}
      <div class="box" style="margin-bottom:14px">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <div>
            <div><b>${A(a.nickname)}</b> <span class="muted mono" style="font-size:12px">@${A(a.username)}</span></div>
            <div class="muted" style="font-size:12px">\u56FE\u9274 ${m.discovered}/${m.total} \xB7 \u5DF2\u5F00 ${u?.state?.stats?.packsOpened||0} \u5305 \xB7 \u5DF2\u8FDB\u5316 ${u?.state?.stats?.evolutions||0} \u6B21</div>
            <div class="muted" style="font-size:12px;margin-top:2px">\u2601\uFE0F ${g?.rev?`\u5DF2\u540C\u6B65\u81F3 S2 \u4E91\u7AEF \xB7 v${g.rev}`:"\u4E91\u7AEF\u8FDE\u63A5\u4E2D"}${h?` \xB7 ${A(h)}`:""}</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="ghost" id="btnCloudSyncNow">\u{1F504} \u540C\u6B65\u72B6\u6001</button>
            <button class="danger" id="btnLogoutAcc">\u9000\u51FA\u767B\u5F55</button>
          </div>
        </div>
        <div style="margin-top:12px">
          <div class="muted" style="font-size:12px;margin-bottom:6px">\u4FEE\u6539\u6635\u79F0 / \u5934\u50CF\uFF1A</div>
          <div style="display:flex;gap:8px;margin-bottom:8px">
            <input class="form-input" id="editNick" value="${A(a.nickname)}" maxlength="20">
            <button class="primary" id="btnSaveProfile" style="flex-shrink:0">\u4FDD\u5B58</button>
          </div>
          <div class="avatar-grid">
            ${Et.map(x=>`<button class="avatar-btn ${a.avatar===x?"active":""}" data-pick-av="${x}">${x}</button>`).join("")}
          </div>
        </div>
      </div>

      <div class="box">
        <h4 style="margin:0 0 8px;font-size:14px">\u{1F517} \u767B\u5F55\u65B9\u5F0F\u4E92\u901A\uFF08\u540C\u4E00\u8D26\u53F7\u6570\u636E\u5171\u4EAB\uFF09</h4>
        <div class="muted" style="font-size:12px;margin-bottom:10px;line-height:1.55">\u8FDB\u5EA6\u7531\u670D\u52A1\u7AEF\u5B9E\u65F6\u9759\u9ED8\u6258\u7BA1\uFF0C\u5DF2\u5168\u9762\u79FB\u9664\u672C\u5730\u5B58\u6863\u4E0E\u624B\u52A8\u5BFC\u5165\u5BFC\u51FA\uFF08\u5355\u8D26\u53F7\u540C\u65F6\u4EC5\u9650 1 \u53F0\u8BBE\u5907\u5728\u7EBF\uFF09\u3002</div>
        ${y}
        ${k}
      </div>
    `,e.classList.remove("hidden"),document.getElementById("btnCloseAccount").onclick=()=>e.classList.add("hidden"),document.getElementById("btnAccOpenShare").onclick=()=>{E.click(),Je()};let w=document.getElementById("btnCloudSyncNow");w&&(w.onclick=async()=>{w.disabled=!0,w.textContent=fe("\u540C\u6B65\u4E2D\u2026");try{await ya({op:"sync"}),qe(),Te(),U({full:!0}),B("\u2601\uFE0F \u670D\u52A1\u7AEF\u5DF2\u540C\u6B65\u6700\u65B0\u72B6\u6001","good"),Le()}catch(x){B(x.message,"warn")}finally{w.isConnected&&(w.disabled=!1,w.textContent=fe("\u{1F504} \u540C\u6B65\u72B6\u6001"))}}),document.getElementById("btnLogoutAcc").onclick=async()=>{try{u&&await ps()}catch{}Z.logout(),e.classList.add("hidden"),B("\u5DF2\u9000\u51FA\u767B\u5F55",""),oi("\u5DF2\u9000\u51FA\u767B\u5F55")};let _=document.getElementById("btnAccBindGoogle");_&&(_.onclick=async()=>{if(l.googleAuth?.member){_.disabled=!0;try{let x=l.googleAuth.member.email||"";try{await Z.bindGoogleAccount({email:x})}catch(v){if(v?.code==="google_bound_has_progress"){if(!await Wt({title:"\u786E\u8BA4\u6539\u7ED1 Google \u8D26\u53F7",message:`\u8BE5 Google \u8D26\u53F7\u5DF2\u7ED1\u5B9A\u4E00\u4E2A\u6709\u8FDB\u5EA6\u7684\u4E34\u65F6\u53F7\uFF08${v.meta?.otherNickname||"Google"}\uFF09\uFF0C\u6539\u7ED1\u540E\u539F\u4E34\u65F6\u53F7\u5C06\u88AB\u89E3\u7ED1\uFF0C\u4EE5\u540E Google \u767B\u5F55\u5C06\u76F4\u63A5\u8FDB\u5165\u5F53\u524D\u8D26\u53F7\u3002`,confirmText:"\u786E\u8BA4\u6539\u7ED1\u5230\u5F53\u524D\u8D26\u53F7",cancelText:"\u53D6\u6D88",danger:!0}))return;await Z.bindGoogleAccount({email:x,forceRebind:!0})}else throw v}B("Google \u8D26\u53F7\u5DF2\u7ED1\u5B9A\uFF01\u73B0\u5728\u4E24\u79CD\u65B9\u5F0F\u5171\u4EAB\u540C\u4E00\u5957\u8FDB\u5EA6\u3002","good"),Le()}catch(x){B(x.message,"warn")}finally{_.isConnected&&(_.disabled=!1)}}else{try{sessionStorage.setItem("evo_pending_google_bind","1")}catch{}B("\u6B63\u5728\u8DF3\u8F6C Google \u6388\u6743\u2026",""),Ki()}});let z=document.getElementById("accLinkExistingForm");z&&(z.onsubmit=async x=>{x.preventDefault();let v=z.querySelector('button[type="submit"]');if(!v?.disabled){v&&(v.disabled=!0);try{let b=document.getElementById("linkOldUser").value,C=document.getElementById("linkOldPass").value,M=l.googleAuth?.member?.email||a.googleEmail||"",R;try{R=await Z.linkGoogleToExistingAccount({username:b,password:C,email:M})}catch(F){if(F?.code==="current_google_has_progress"){if(!await Wt({title:"\u786E\u8BA4\u5207\u56DE\u8001\u8D26\u53F7\u5E76\u8986\u76D6\u5F53\u524D\u4E34\u65F6\u53F7",message:"\u5F53\u524D Google \u8D26\u53F7\u5DF2\u6709\u6E38\u620F\u8FDB\u5EA6\u3002\u786E\u8BA4\u540E\u5C06\u653E\u5F03\u5F53\u524D\u4E34\u65F6\u53F7\u8FDB\u5EA6\uFF0C\u5C06\u6B64 Google \u8D26\u53F7\u7ED1\u5B9A\u5230\u539F\u6CE8\u518C\u8D26\u53F7\u5E76\u6062\u590D\u8001\u53F7\u5168\u90E8\u8FDB\u5EA6\u3002",confirmText:"\u786E\u8BA4\u7ED1\u5B9A\u5E76\u6062\u590D\u8001\u53F7",cancelText:"\u53D6\u6D88",danger:!0}))return;R=await Z.linkGoogleToExistingAccount({username:b,password:C,email:M,confirmDiscardCurrent:!0})}else throw F}e.classList.add("hidden"),ms({cloudSave:R.cloudSave||null,serverNow:R.serverNow||Date.now()}),B("\u2705 \u5DF2\u7ED1\u5B9A\u8001\u8D26\u53F7\u5E76\u6062\u590D\u5168\u90E8\u8FDB\u5EA6\uFF01\u4EE5\u540E\u4E24\u79CD\u65B9\u5F0F\u767B\u5F55\u4E92\u901A","good")}catch(b){B(b.message,"warn")}finally{v?.isConnected&&(v.disabled=!1)}}});let P=document.getElementById("accBindCredsForm");P&&(P.onsubmit=async x=>{x.preventDefault();let v=P.querySelector('button[type="submit"]');if(!v?.disabled){v&&(v.disabled=!0);try{await Z.bindCredentials({username:document.getElementById("bindUser").value,password:document.getElementById("bindPass").value}),B("\u7528\u6237\u540D\u4E0E\u5BC6\u7801\u5DF2\u7ED1\u5B9A\uFF01\u73B0\u5728\u4E24\u79CD\u65B9\u5F0F\u5171\u4EAB\u540C\u4E00\u5957\u8FDB\u5EA6\u3002","good"),Pe(),Le()}catch(b){B(b.message,"warn")}finally{v?.isConnected&&(v.disabled=!1)}}}),t.querySelectorAll("[data-pick-av]").forEach(x=>{x.onclick=async()=>{try{await Z.updateProfile({avatar:x.dataset.pickAv}),Pe(),Le()}catch(v){B(v.message,"warn")}}}),document.getElementById("btnSaveProfile").onclick=async()=>{let x=document.getElementById("btnSaveProfile");x.disabled=!0;try{let v=await Z.updateProfile({nickname:document.getElementById("editNick").value});jt(v.nickname||v.username).catch(()=>{}),B("\u6635\u79F0\u5DF2\u66F4\u65B0","good"),Pe(),Le()}catch(v){B(v.message,"warn")}finally{x.isConnected&&(x.disabled=!1)}};return}if(a){let m=Z.exportSyncPassport(u.state),g=u.getCollectionSummary(),h=Z.isCloudLoggedIn(),f=Z.getCloudSyncMeta(),y=f?.lastSyncedAt?new Date(f.lastSyncedAt).toLocaleString(re()==="en"?"en-US":"zh-CN",{hour12:!1}):"";t.innerHTML=`
      ${c}
      <div class="box" style="margin-bottom:14px">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <div>
            <div><b>${A(a.nickname)}</b> <span class="muted mono" style="font-size:12px">@${A(a.username)}</span></div>
            <div class="muted" style="font-size:12px">\u56FE\u9274 ${g.discovered}/${g.total} \xB7 \u5DF2\u5F00 ${u.state.stats.packsOpened} \u5305 \xB7 \u5DF2\u8FDB\u5316 ${u.state.stats.evolutions} \u6B21</div>
            ${h?`<div class="muted" style="font-size:12px;margin-top:2px">\u2601\uFE0F ${y?`\u6700\u8FD1\u4E91\u7AEF\u540C\u6B65\uFF1A${A(y)} \xB7 v${f.rev}`:"\u5DF2\u8FDE\u63A5\u4E91\u7AEF\u5B58\u6863"}</div>`:""}
          </div>
          <button class="danger" id="btnLogoutAcc">\u9000\u51FA\u5230\u6E38\u5BA2</button>
        </div>
        ${h?`
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
            <button class="primary" id="btnCloudPushNow" style="font-size:12px;padding:6px 12px">\u2601\uFE0F \u7ACB\u5373\u4E0A\u4F20\u4E91\u7AEF</button>
            <button class="good" id="btnCloudPullNow" style="font-size:12px;padding:6px 12px">\u2B07\uFE0F \u62C9\u53D6\u4E91\u7AEF\u5B58\u6863</button>
          </div>
        `:""}
        <div style="margin-top:12px">
          <div class="muted" style="font-size:12px;margin-bottom:6px">\u4FEE\u6539\u6635\u79F0 / \u5934\u50CF\uFF1A</div>
          <div style="display:flex;gap:8px;margin-bottom:8px">
            <input class="form-input" id="editNick" value="${A(a.nickname)}" maxlength="20">
            <button class="primary" id="btnSaveProfile" style="flex-shrink:0">\u4FDD\u5B58</button>
          </div>
          <div class="avatar-grid">
            ${Et.map(z=>`<button class="avatar-btn ${a.avatar===z?"active":""}" data-pick-av="${z}">${z}</button>`).join("")}
          </div>
        </div>
      </div>

      <div class="box">
        ${h?`
          <h4 style="margin:0 0 6px;font-size:14px">\u{1F6E1}\uFE0F \u4E91\u7AEF\u8D26\u53F7\u5B89\u5168\u540C\u6B65</h4>
          <div class="muted" style="font-size:12px;line-height:1.6">\u5DF2\u542F\u7528\u4E91\u7AEF\u8D26\u53F7\u81EA\u52A8\u540C\u6B65\uFF08\u5355\u8D26\u53F7\u9650\u4E00\u53F0\u8BBE\u5907\u540C\u65F6\u5728\u7EBF\uFF0C\u6362\u8BBE\u5907\u76F4\u63A5\u767B\u5F55\u540C\u8D26\u53F7\u5373\u53EF\uFF09\u3002\u4E3A\u4FDD\u969C\u5168\u670D\u6392\u884C\u699C\u516C\u5E73\uFF0C\u7EBF\u4E0A\u5DF2\u5173\u95ED\u660E\u6587\u53E3\u4EE4\u5BFC\u5165\uFF0C\u4EC5\u4FDD\u7559\u4EE5\u4E0B\u53EA\u8BFB\u5907\u4EFD\u5BFC\u51FA\uFF1A</div>
          <textarea class="sync-code-box" id="syncExportBox" readonly style="margin-top:8px">${A(m)}</textarea>
          <div style="display:flex;gap:8px;margin-top:8px">
            <button class="good" id="btnCopySync">\u590D\u5236\u53EA\u8BFB\u5907\u4EFD\u53E3\u4EE4</button>
          </div>
        `:`
          <h4 style="margin:0 0 6px;font-size:14px">\u{1F501} \u8DE8\u8BBE\u5907\u540C\u6B65\u53E3\u4EE4\uFF08EVO2\uFF09</h4>
          <div class="muted" style="font-size:12px;margin-bottom:8px">\u4F5C\u4E3A\u79BB\u7EBF\u53CC\u91CD\u5907\u4EFD\uFF1A\u590D\u5236\u53E3\u4EE4\u5230\u624B\u673A\u6216\u53E6\u4E00\u53F0\u7535\u8111\u5BFC\u5165\uFF0C\u4E5F\u53EF\u5B8C\u6574\u5E26\u8D70\u5F53\u524D\u8D26\u53F7\u7684\u5361\u724C\u3001\u8D44\u6E90\u3001\u4FDD\u5E95\u4E0E\u91CC\u7A0B\u7891\u8FDB\u5EA6\u3002</div>
          <textarea class="sync-code-box" id="syncExportBox" readonly>${A(m)}</textarea>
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
    `,e.classList.remove("hidden"),document.getElementById("btnCloseAccount").onclick=()=>e.classList.add("hidden"),document.getElementById("btnAccOpenShare").onclick=()=>{E.click(),Je()},document.getElementById("btnLogoutAcc").onclick=()=>{u.save(),Z.logout(),B("\u5DF2\u5207\u56DE\u6E38\u5BA2\u5B58\u6863\uFF08\u4F60\u7684\u8D26\u53F7\u8FDB\u5EA6\u5DF2\u5B89\u5168\u4FDD\u7559\uFF09",""),rs(),e.classList.add("hidden")};let k=document.getElementById("btnCloudPushNow");k&&(k.onclick=async()=>{k.disabled=!0,k.textContent=fe("\u6B63\u5728\u4E0A\u4F20\u2026");try{u.save();let z=await Ee(!0,{immediate:!0,overwrite:!0});z?.ok?B("\u2601\uFE0F \u5DF2\u6210\u529F\u4E0A\u4F20\u6700\u65B0\u8FDB\u5EA6\u81F3\u4E91\u7AEF\uFF01","good"):!z?.conflict&&!z?.expired&&B("\u4E0A\u4F20\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5","warn"),Le()}finally{k.isConnected&&(k.disabled=!1,k.textContent=fe("\u2601\uFE0F \u7ACB\u5373\u4E0A\u4F20\u4E91\u7AEF"))}});let w=document.getElementById("btnCloudPullNow");w&&(w.onclick=async()=>{w.disabled=!0,w.textContent=fe("\u6B63\u5728\u62C9\u53D6\u2026");try{let z=await Z.pullSaveFromCloud();z?.ok&&z.cloudSave?.save?(u.importSave(JSON.stringify(z.cloudSave.save)),l.lastCloudSaveSig=ha(u.state),l.lastCloudPullMs=Date.now(),qe(),Te(),U({full:!0}),B("\u2601\uFE0F \u5DF2\u62C9\u53D6\u5E76\u52A0\u8F7D\u6700\u65B0\u4E91\u7AEF\u5B58\u6863\uFF01","good"),Le()):z?.ok&&!z.cloudSave?B("\u4E91\u7AEF\u6682\u65E0\u5B58\u6863\uFF0C\u53EF\u5148\u70B9\u51FB\u300C\u7ACB\u5373\u4E0A\u4F20\u4E91\u7AEF\u300D",""):z?.expired?Pe():B("\u62C9\u53D6\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5","warn")}finally{w.isConnected&&(w.disabled=!1,w.textContent=fe("\u2B07\uFE0F \u62C9\u53D6\u4E91\u7AEF\u5B58\u6863"))}}),t.querySelectorAll("[data-pick-av]").forEach(z=>{z.onclick=async()=>{try{await Z.updateProfile({avatar:z.dataset.pickAv}),Pe(),Le()}catch(P){B(P.message,"warn")}}}),document.getElementById("btnSaveProfile").onclick=async()=>{let z=document.getElementById("btnSaveProfile");z.disabled=!0;try{let P=await Z.updateProfile({nickname:document.getElementById("editNick").value});jt(P.nickname||P.username).catch(()=>{}),B("\u6635\u79F0\u5DF2\u66F4\u65B0","good"),Pe(),Le()}catch(P){B(P.message,"warn")}finally{z.isConnected&&(z.disabled=!1)}},document.getElementById("btnCopySync").onclick=async()=>{try{await navigator.clipboard.writeText(m),B("\u540C\u6B65\u53E3\u4EE4\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","good")}catch{document.getElementById("syncExportBox").select(),B("\u8BF7\u6309 Ctrl+C \u590D\u5236\u9009\u4E2D\u53E3\u4EE4","")}};let _=document.getElementById("btnApplySync");_&&(_.onclick=async()=>{let z=document.getElementById("syncImportBox").value;try{let P=Z.importSyncPassport(z);u.importSave(JSON.stringify(P.save)),rs(),Z.isCloudLoggedIn()&&await Ee(!0,{immediate:!0,overwrite:!0}),B("\u540C\u6B65\u53E3\u4EE4\u5BFC\u5165\u6210\u529F\uFF0C\u5DF2\u6062\u590D\u8FDB\u5EA6\uFF01","good"),e.classList.add("hidden")}catch(P){B(P.message,"warn")}});return}let o=!ue();!o&&l.accountMode==="sync"&&(l.accountMode="login"),t.innerHTML=`
    ${c}
    <div class="nav-tabs" style="margin-bottom:14px">
      <button class="nav-tab ${l.accountMode==="login"?"active":""}" data-acc-mode="login">\u767B\u5F55\u8D26\u53F7</button>
      <button class="nav-tab ${l.accountMode==="register"?"active":""}" data-acc-mode="register">\u6CE8\u518C\u65B0\u8D26\u53F7</button>
      ${o?`<button class="nav-tab ${l.accountMode==="sync"?"active":""}" data-acc-mode="sync">\u53E3\u4EE4\u6062\u590D</button>`:""}
    </div>
    ${l.accountMode==="login"?`
      <form id="accLoginForm">
        <div class="form-field"><label for="loginUser">\u7528\u6237\u540D</label><input class="form-input" id="loginUser" autocomplete="username" placeholder="\u8F93\u5165\u6CE8\u518C\u7528\u6237\u540D" required></div>
        <div class="form-field"><label for="loginPass">\u5BC6\u7801</label><input class="form-input" id="loginPass" type="password" autocomplete="current-password" placeholder="\u8F93\u5165\u5BC6\u7801" required></div>
        <button class="primary" type="submit" style="width:100%">\u767B\u5F55\u5E76\u52A0\u8F7D\u8BE5\u8D26\u53F7\u5B58\u6863</button>
      </form>
      ${r.length?`
        <div style="margin-top:14px">
          <div class="muted" style="font-size:12px;margin-bottom:6px">\u672C\u673A\u5DF2\u6CE8\u518C\u8D26\u53F7\uFF08\u70B9\u9009\u586B\u5165\u7528\u6237\u540D\uFF09\uFF1A</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            ${r.map(m=>`<button class="pill" data-fill-user="${A(m.username)}">${m.avatar} ${A(m.nickname)}</button>`).join("")}
          </div>
        </div>
      `:""}
    `:l.accountMode==="register"?`
      <form id="accRegForm">
        <div class="form-field"><label for="regUser">\u7528\u6237\u540D\uFF083\u201316 \u4F4D\u5B57\u6BCD/\u6570\u5B57/\u4E0B\u5212\u7EBF/\u4E2D\u6587\uFF09</label><input class="form-input" id="regUser" autocomplete="username" placeholder="\u4F8B\u5982 evo_player" required></div>
        <div class="form-field"><label for="regNick">\u663E\u793A\u6635\u79F0\uFF08\u9009\u586B\uFF09</label><input class="form-input" id="regNick" autocomplete="nickname" placeholder="\u9ED8\u8BA4\u4E0E\u7528\u6237\u540D\u4E00\u81F4"></div>
        <div class="form-field"><label for="regPass">${i.mode==="cloud"?"\u5BC6\u7801\uFF08\u81F3\u5C11 6 \u4F4D\uFF0C\u4E91\u7AEF\u52A0\u76D0\u54C8\u5E0C\u5B58\u50A8\uFF09":"\u5BC6\u7801\uFF08\u81F3\u5C11 6 \u4F4D\uFF0C\u672C\u5730\u52A0\u76D0 SHA-256 \u54C8\u5E0C\u5B58\u50A8\uFF09"}</label><input class="form-input" id="regPass" type="password" autocomplete="new-password" placeholder="\u8BBE\u7F6E\u767B\u5F55\u5BC6\u7801" minlength="6" required></div>
        <div class="form-field">
          <label>\u9009\u62E9\u5934\u50CF</label>
          <div class="avatar-grid">
            ${Et.map(m=>`<button type="button" class="avatar-btn ${l.selectedAvatar===m?"active":""}" data-reg-av="${m}">${m}</button>`).join("")}
          </div>
        </div>
        <label style="display:flex;align-items:center;gap:8px;font-size:12px;margin-bottom:14px;cursor:pointer">
          <input type="checkbox" id="regBindGuest" checked>
          <span>\u540C\u65F6\u7EE7\u627F\u5F53\u524D\u6E38\u5BA2\u6A21\u5F0F\u4E0B\u7684\u5361\u724C\u548C\u8D44\u6E90\u8FDB\u5EA6</span>
        </label>
        <button class="good" type="submit" style="width:100%">\u521B\u5EFA\u8D26\u53F7\u5E76\u767B\u5F55</button>
      </form>
    `:`
      <div class="muted" style="font-size:12px;margin-bottom:8px">\u7C98\u8D34\u4ECE\u5176\u4ED6\u8BBE\u5907\u5BFC\u51FA\u7684 <span class="mono">EVO2-</span> \u540C\u6B65\u53E3\u4EE4\uFF0C\u53EF\u76F4\u63A5\u6062\u590D\u5230\u5F53\u524D\u6E38\u5BA2\u5B58\u6863\uFF1A</div>
      <textarea class="sync-code-box" id="guestSyncBox" placeholder="\u7C98\u8D34 EVO2- \u5F00\u5934\u7684\u540C\u6B65\u53E3\u4EE4\u2026"></textarea>
      <button class="primary" id="btnGuestSyncImport" style="width:100%;margin-top:10px">\u5BFC\u5165\u5230\u5F53\u524D\u5B58\u6863</button>
    `}
  `,e.classList.remove("hidden"),document.getElementById("btnCloseAccount").onclick=()=>e.classList.add("hidden"),document.getElementById("btnAccOpenShare").onclick=()=>{E.click(),Je()},t.querySelectorAll("[data-acc-mode]").forEach(m=>{m.onclick=()=>Le(m.dataset.accMode)}),t.querySelectorAll("[data-fill-user]").forEach(m=>{m.onclick=()=>{let g=document.getElementById("loginUser");g&&(g.value=m.dataset.fillUser)}}),t.querySelectorAll("[data-reg-av]").forEach(m=>{m.onclick=()=>{l.selectedAvatar=m.dataset.regAv,t.querySelectorAll("[data-reg-av]").forEach(g=>g.classList.toggle("active",g===m))}});let n=document.getElementById("accLoginForm");n&&(n.onsubmit=async m=>{m.preventDefault();let g=n.querySelector('button[type="submit"]');if(g?.disabled)return;let h=g?g.textContent:"";g&&(g.disabled=!0,g.textContent=fe("\u6B63\u5728\u767B\u5F55\u2026")),l.authGateSubmitting=!0;try{u.save();let f=await Z.login({username:document.getElementById("loginUser").value,password:document.getElementById("loginPass").value}),y=f?.user||f,k=f?.cloudSave||null;if(k?.save)try{localStorage.setItem(Z.getSaveKeyForUser(y),JSON.stringify(k.save))}catch{}rs(),k?.save?(l.lastCloudSaveSig=ha(u.state),l.lastCloudPullMs=Date.now()):Z.isCloudLoggedIn()&&Ee(!0,{immediate:!0,overwrite:!0}).catch(()=>{}),jt(y.nickname||y.username).catch(()=>{}),B(`\u6B22\u8FCE\u56DE\u6765\uFF0C${y.nickname}\uFF01${k?.save?"\uFF08\u5DF2\u540C\u6B65\u4E91\u7AEF\u5B58\u6863\uFF09":""}`,"good"),e.classList.add("hidden")}catch(f){B(f.message,"warn")}finally{g&&g.isConnected&&(g.disabled=!1,g.textContent=h)}});let d=document.getElementById("accRegForm");d&&(d.onsubmit=async m=>{m.preventDefault();let g=d.querySelector('button[type="submit"]');if(g?.disabled)return;let h=g?g.textContent:"";g&&(g.disabled=!0,g.textContent=fe("\u6B63\u5728\u6CE8\u518C\u2026")),l.authGateSubmitting=!0;try{u.save();let f=document.getElementById("regBindGuest").checked,y=await Z.register({username:document.getElementById("regUser").value,nickname:document.getElementById("regNick").value,password:document.getElementById("regPass").value,avatar:l.selectedAvatar,bindGuestSave:f,initialSave:f?u.state:null,progressScore:f?ri(u.state):0});jt(y.nickname||y.username).catch(()=>{}),rs(),l.lastCloudSaveSig=ha(u.state),l.lastCloudSaveMs=Date.now(),B(`\u6CE8\u518C\u6210\u529F\uFF0C\u5DF2\u767B\u5F55\u4E3A ${y.nickname}\uFF01`,"good"),e.classList.add("hidden")}catch(f){B(f.message,"warn")}finally{g&&g.isConnected&&(g.disabled=!1,g.textContent=h)}});let p=document.getElementById("btnGuestSyncImport");p&&(p.onclick=()=>{try{let m=Z.importSyncPassport(document.getElementById("guestSyncBox").value);u.importSave(JSON.stringify(m.save)),B("\u540C\u6B65\u53E3\u4EE4\u5DF2\u6210\u529F\u5BFC\u5165\u5230\u5F53\u524D\u6E38\u5BA2\u5B58\u6863\uFF01","good"),rs(),e.classList.add("hidden")}catch(m){B(m.message,"warn")}})}function nt(){if(!u)return;let s=document.getElementById("mainView"),e=document.getElementById("statsSubGroup")?.scrollLeft??null,t=document.getElementById("researchBranchGroup")?.scrollLeft??null,a=u.getAffinityCounts(),i=Object.fromEntries(u.data.affinities.map(v=>[v.id,0]));for(let v of u.data.cards)for(let b of v.aff)i[b]++;let r=u.getMilestonesStatus(),c=r.filter(v=>v.claimed).length,o=Z.getCurrentUser(),n=u.getGlobalRankProfile(),d=u.getResearchBonuses(),p=u.getPrestigePreview(),m=u.getPermanentCodexSummary(),g=u.getStarGlobalBonuses(),h=`
    <div class="pill-group" id="statsSubGroup" style="margin-bottom:14px">
      <button class="pill ${l.statsSub==="overview"?"active":""}" data-stats-sub="overview">\u{1F4CA} \u603B\u89C8\u4E0E\u91CC\u7A0B\u7891 (${c}/${r.length})</button>
      <button class="pill ${l.statsSub==="research"?"active":""}" data-stats-sub="research">\u{1F52C} \u57FA\u56E0\u79D1\u6280\u7814\u7A76\u9662 (Lv.${d.totalLevel})</button>
      <button class="pill ${l.statsSub==="prestige"?"active":""}" data-stats-sub="prestige">\u{1F30C} \u5B87\u5B99\u5927\u574D\u7F29\u8F6E\u56DE${p.count>0?` (\u03A9${p.count})`:""}</button>
    </div>
  `,f="";if(l.statsSub==="research"){let v=u.getResearchSlotCapacity(),b=u.state.research?.active||[],C=u.getResearchList(),M=l.researchBranch==="all"?C:C.filter(R=>R.branch===l.researchBranch);f=`
      <div class="research-active-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px">
          <b>\u{1F52C} \u5E76\u884C\u7814\u7A76\u69FD\uFF08${b.length} / ${v}\uFF09</b>
          <span class="muted" style="font-size:12px">\u603B\u79D1\u6280\u7B49\u7EA7 <b>Lv.${d.totalLevel}</b> \xB7 \u79BB\u7EBF\u81EA\u52A8\u5B8C\u6210\u5E76\u8DE8\u8F6E\u56DE\u6C38\u4E45\u4FDD\u7559\uFF01</span>
        </div>
        ${b.length?`
          <div class="inc-grid">
            ${b.map(R=>{let F=C.find(O=>O.id===R.id),T=Math.max(0,R.durationSec-R.elapsedSec),V=Math.min(100,R.elapsedSec/R.durationSec*100);return`
                <div class="research-active-card" data-res-id="${R.id}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                    <span><b>${F?.icon||"\u{1F52C}"} ${A(F?.name||R.id)}</b> \u2192 Lv.${(F?.level||0)+1}</span>
                    <span class="mono muted" data-res-timer style="font-size:12px">\u5269\u4F59 ${Me(T*1e3)}</span>
                  </div>
                  <div class="evo-progress" style="margin-top:6px"><i data-res-bar style="width:${V.toFixed(1)}%"></i></div>
                </div>
              `}).join("")}
          </div>
        `:'<div class="muted" style="font-size:12px">\u5F53\u524D\u7814\u7A76\u69FD\u7A7A\u95F2\uFF0C\u9009\u62E9\u4E0B\u65B9\u4EFB\u610F\u79D1\u6280\u5F00\u59CB\u7814\u53D1\uFF08\u6D88\u8017 S1\u2013S15 \u591A\u9636\u8D44\u6E90\uFF09\u3002</div>'}
      </div>

      <div class="filters">
        <div class="pill-group" id="researchBranchGroup">
          <button class="pill ${l.researchBranch==="all"?"active":""}" data-res-branch="all">\u5168\u90E8\u5206\u652F (16)</button>
          ${$i.map(R=>`<button class="pill ${l.researchBranch===R.id?"active":""}" data-res-branch="${R.id}">${R.icon} ${R.name}</button>`).join("")}
        </div>
      </div>

      <div class="research-grid">
        ${M.map(R=>{let F=$i.find(V=>V.id===R.branch),T=Object.entries(R.costs||{}).map(([V,O])=>`<span class="mono" style="color:${(u.state.res[V]||0)>=O?"var(--good)":"var(--danger)"}">${W(O)} ${u.resById[V]?.zh||V}</span>`).join(" + ");return`
            <div class="research-card ${R.maxed?"maxed":R.activeJob?"running":""}" style="--rc:${F?.color||"#38bdf8"}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <div style="font-weight:800;font-size:14px">${R.icon} ${A(R.name)}</div>
                <span class="badge">Lv.${R.level} / ${R.maxLevel}</span>
              </div>
              <div class="muted" style="font-size:12px;line-height:1.45">${A(R.desc)}</div>
              ${R.maxed?'<div style="margin-top:auto;color:var(--good);font-weight:700;font-size:12px">\u2713 \u5DF2\u8FBE\u6EE1\u7EA7</div>':R.activeJob?'<div style="margin-top:auto;color:var(--gold);font-weight:700;font-size:12px">\u23F3 \u7814\u53D1\u4E2D\u2026</div>':`
                    <div class="muted" style="font-size:11.5px;margin-top:auto">\u8017\u65F6 ${Me(R.durationSec*1e3)} \xB7 ${T}</div>
                    <button class="${R.canAfford&&b.length<v?"primary":""}" data-start-research="${R.id}" ${R.canAfford&&b.length<v?"":"disabled"}>\u5F00\u59CB\u7814\u7A76 (\u2192 Lv.${R.nextLevel})</button>
                  `}
            </div>
          `}).join("")}
      </div>
    `}else if(l.statsSub==="prestige"){let v=p;f=`
      <div class="prestige-hero">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
          <div>
            <h3 style="margin:0;font-size:18px">\u{1F30C} \u5B87\u5B99\u5927\u574D\u7F29\u8F6E\u56DE\uFF08\u5F53\u524D \u03A9${v.count} \u7EAA\u5143\uFF09</h3>
            <div class="muted" style="font-size:12.5px;margin-top:4px">
              \u8FBE\u5230\u7B2C ${v.minStage} \u9636\u300C\u6587\u660E\u300D\u540E\u53EF\u4E3B\u52A8\u574D\u7F29\u5B87\u5B99\u6362\u53D6<b>\u6697\u7269\u8D28\uFF08DM\uFF09</b>\uFF0C\u672A\u82B1\u8D39\u6697\u7269\u8D28\u63D0\u4F9B\u5206\u6BB5\u88AB\u52A8\u4EA7\u51FA\u589E\u76CA\uFF08\u5F53\u524D <b>+${Math.round(v.unspentDmBonus*100)}%</b>\uFF0C\u03A9${v.count} \u4E0A\u9650 <b>+${Math.round((v.unspentDmCap||.5)*100)}%</b>\uFF09\u3002
            </div>
          </div>
          <div class="daily-score-boxes">
            <div class="daily-score-mini"><span>\u53EF\u7528\u6697\u7269\u8D28</span><b class="mono" style="color:var(--accent-2)">${W(v.darkMatter)} DM</b></div>
            <div class="daily-score-mini"><span>\u7D2F\u8BA1\u6697\u7269\u8D28</span><b class="mono">${W(v.totalDarkMatter)} DM</b></div>
            <div class="daily-score-mini total"><span>\u672C\u8F6E\u9884\u8BA1\u53EF\u83B7</span><b class="mono" style="color:var(--gold)">+${v.total} DM</b></div>
          </div>
        </div>

        <div class="prestige-split">
          <div class="prestige-col reset">
            <b>\u267B \u574D\u7F29\u5C06\u91CD\u7F6E\uFF08\u5F53\u8F6E\u8FDB\u5EA6\uFF09</b>
            <ul>
              <li>1\u2013${u.data.tiers.length-1} \u9636\u8D44\u6E90\uFF08\u5F00\u5C40\u4EAB\u300C\u521B\u4E16\u4F59\u706B\u300D\u542F\u52A8\u91D1\uFF09</li>
              <li>\u666E\u901A\u5361\u724C\u6301\u6709\u6570\u91CF\u3001\u751F\u6001\u76D8\u4E0E\u5C0F\u961F\u90E8\u7F72</li>
              <li>\u8FDB\u884C\u4E2D\u7684\u5B75\u5316/\u6D3E\u9063\u3001\u91CC\u7A0B\u7891\u4E0E\u4FDD\u5E95\u8BA1\u6570</li>
            </ul>
          </div>
          <div class="prestige-col keep">
            <b>\u{1F48E} \u8DE8\u8F6E\u56DE\u6C38\u4E45\u4FDD\u7559</b>
            <ul>
              <li>\u5168\u90E8 16 \u9879\u79D1\u6280\u300110 \u9879\u661F\u56FE\u5929\u8D4B\u3001\u57FA\u56E0\u7CBE\u7CB9\u4E0E\u8109\u51B2\u5145\u80FD</li>
              <li>\u5361\u724C\u89C9\u9192\u661F\u7EA7\uFF081\u2605\u20135\u2605\uFF09\u4E0E\u6C38\u4E45\u53D8\u4F53\u8BB0\u5FC6\uFF08\u542B\u84DD\u56FE\u89E3\u9501\u4E0E\u4EB2\u672C\u51CF\u8D1F\uFF09</li>
              <li>\u9057\u7269\u3001\u52CB\u7AE0\u53CA\u51B7\u5374\u3001\u8BF1\u53D8\u5242\u3001\u5361\u5305\u5238\u4E0E\u5F53\u65E5\u8D2D\u5305/\u626B\u5854/\u56DE\u54CD/\u84B8\u998F\u9650\u989D</li>
            </ul>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <span class="muted" style="font-size:12px">
            ${v.eligible?`\u6536\u76CA\u6784\u6210\uFF1A\u9636\u6BB5\u57FA\u7840 ${v.stageDM} + \u56FE\u9274 ${v.codexDM} + \u5347\u661F ${v.starDM} + \u6DF1\u6E0A ${v.abyssDM}${v.mult>1?` \xD7 ${v.mult.toFixed(2)}`:""}`:`\u{1F512} \u5F53\u524D\u6700\u9AD8\u7B2C ${v.highestStage} \u9636\uFF0C\u9700\u8FBE\u5230\u7B2C ${v.minStage} \u9636\u300C\u6587\u660E\u300D\u624D\u53EF\u89E6\u53D1\u8F6E\u56DE\u3002`}
          </span>
          <button class="${v.eligible?"gold":""}" id="btnTriggerPrestige" ${v.eligible?"":"disabled"}>
            ${v.eligible?`\u{1F30C} \u89E6\u53D1\u5927\u574D\u7F29 (+${v.total} DM)`:`\u9700\u8FBE\u7B2C ${v.minStage} \u9636\u89E3\u9501`}
          </button>
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin:16px 0 10px">
        <div>
          <h3 style="margin:0;font-size:15px">\u2726 \u6697\u7269\u8D28\u661F\u56FE\u5929\u8D4B\uFF0810 \u9879\u6C38\u4E45\u5F3A\u5316\uFF09</h3>
          <div class="muted" style="font-size:11.5px;margin-top:2px">\u661F\u56FE\u751F\u6548\u6863\u4F4D\uFF1A\u03A90 20% (111 DM) \xB7 \u03A91 50% (561 DM) \xB7 \u03A92+ 100% (1,694 DM)\uFF08\u5DF2\u8D2D\u8D85\u989D\u4FDD\u7559\u4F11\u7720\uFF0C\u8F6E\u56DE\u81EA\u52A8\u6FC0\u6D3B\uFF09</div>
        </div>
        ${v.canFreeReset?`<button type="button" class="gold" id="btnResetTalents" style="font-size:12px">\u267B \u514D\u8D39\u91CD\u7F6E\u661F\u56FE\uFF08\u5168\u989D\u8FD4\u8FD8 ${v.spentTalentDM} DM \xB7 \u622A\u6B62 2027-01-08\uFF09</button>`:v.freeResetUsed?'<span class="badge" style="color:var(--good)">\u2713 \u5DF2\u4F7F\u7528\u514D\u8D39\u661F\u56FE\u91CD\u7F6E</span>':""}
      </div>
      <div class="research-grid">
        ${v.talents.map(b=>`
          <div class="research-card ${b.maxed?"maxed":""}" style="--rc:#a78bfa">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
              <div style="font-weight:800;font-size:14px">${b.icon} ${A(b.name)}</div>
              <span class="badge">Lv.${b.effectiveLevel} / ${b.cap}${b.cap<b.maxLevel?`\uFF08\u6EE1\u7EA7 ${b.maxLevel}\uFF09`:""}</span>
            </div>
            <div class="muted" style="font-size:12px;line-height:1.45">${A(b.desc)}</div>
            ${b.dormantLevel>0?`<div class="v4-dormant-pill">\u5DF2\u8D2D Lv.${b.level} \xB7 \u4F11\u7720 +${b.dormantLevel}\uFF08\u8FD8\u5DEE ${Math.max(1,b.activateAllPrestige-v.count)} \u6B21\u8F6E\u56DE\u81EA\u52A8\u6FC0\u6D3B\uFF09</div>`:""}
            ${b.maxed?'<div style="margin-top:auto;color:var(--good);font-weight:700;font-size:12px">\u2713 \u5DF2\u6EE1\u7EA7</div>':b.cappedByPrestige?`<div class="muted" style="margin-top:auto;font-size:12px;color:var(--gold)">\u{1F512} \u7B2C ${b.nextUnlockPrestige} \u6B21\u8F6E\u56DE\u89E3\u9501 Lv.${b.cap+1}</div>`:`
                  ${b.canBuy&&b.netOutputDeltaPct!=null?`<div class="muted" style="margin-top:auto;font-size:11px;color:${b.netOutputDeltaPct>=0?"var(--good)":"var(--gold)"}">\u70B9\u9009\u51C0\u4EA7\u901F ${b.netOutputDeltaPct>=0?"+":""}${b.netOutputDeltaPct.toFixed(1)}%</div>`:'<div style="margin-top:auto"></div>'}
                  <button class="${b.canBuy?"gold":""}" data-buy-talent="${b.id}" ${b.canBuy?"":"disabled"}>\u5347\u7EA7 (${b.cost} DM)</button>
                `}
          </div>
        `).join("")}
      </div>
    `}else{let v=u.data.cards.map(b=>({card:b,rate:u.getCardRate(b.id,a)})).filter(b=>b.rate>0).sort((b,C)=>C.rate-b.rate).slice(0,8);f=`
      <div class="stats-grid">
        <div class="box" style="grid-column: 1 / -1">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:10px;flex-wrap:wrap">
            <h3 style="margin:0;font-size:15px">\u{1F3AF} \u6F14\u5316\u91CC\u7A0B\u7891\uFF08\u5DF2\u9886\u53D6 ${c} / ${r.length}\uFF09</h3>
          </div>
          <div>
            ${r.map(b=>`
              <div class="mile-row ${b.claimed?"claimed":""}">
                <div style="min-width:0">
                  <div><b>${A(b.title)}</b> <span class="muted" style="font-size:12px">${A(b.desc)}</span></div>
                  <div class="muted" style="font-size:12px">\u8FDB\u5EA6\uFF1A<span class="mono">${b.progressText}</span> \xB7 \u5956\u52B1\uFF1A<span class="mono" style="color:var(--gold)">${Fe(b.reward)}</span></div>
                </div>
                <div style="flex-shrink:0">
                  ${b.claimable?`<button class="gold" data-claim-mile="${b.id}">\u9886\u53D6\u5956\u52B1</button>`:b.claimed?'<span class="badge" style="background:var(--good);color:#0b0e14">\u5DF2\u9886\u53D6</span>':'<span class="badge">\u8FDB\u884C\u4E2D</span>'}
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="box">
          <h3 style="margin:0 0 10px;font-size:15px">6 \u5927\u8C31\u7CFB\u6536\u96C6\u52A0\u6210\uFF08\u6BCF\u7269\u79CD +${((u.data.rules.affinity_bonus_per_species+d.codexSpeciesBonus)*100).toFixed(1)}%\uFF09</h3>
          ${u.data.affinities.map(b=>`
            <div class="aff-row">
              <span><b style="color:${tr[b.id]}">\u25CF ${b.zh}</b> <span class="muted">(${a[b.id]} / ${i[b.id]} \u7269\u79CD)</span></span>
              <span class="mono" style="color:var(--good);font-weight:700">+${(a[b.id]*(u.data.rules.affinity_bonus_per_species+d.codexSpeciesBonus)*100).toFixed(1)}%</span>
            </div>
          `).join("")}
        </div>

        <div class="box">
          <h3 style="margin:0 0 10px;font-size:15px">\u5F53\u524D\u4E3B\u529B\u4EA7\u51FA\u5361\u724C\uFF08Top 8\uFF09</h3>
          ${v.length?v.map(b=>`
            <div class="aff-row" style="cursor:pointer" data-inspect="${b.card.id}">
              <span><span class="badge rarity" style="--rc:${b.card.color}">${b.card.rarity}</span> ${b.card.zh}</span>
              <span class="mono" style="color:var(--good)">+${W(b.rate)} ${b.card.resZh}/s</span>
            </div>
          `).join(""):'<div class="muted">\u6682\u65E0\u4EA7\u51FA\u5361\u724C\uFF0C\u5148\u53BB\u5F00\u4E00\u5305\u5427\uFF01</div>'}
        </div>

        <div class="box" style="grid-column: 1 / -1">
          <h3 style="margin:0 0 10px;font-size:15px">${ue()?"\u6218\u6597\u504F\u597D\u4E0E\u5B9E\u65F6\u4E91\u7AEF\u72B6\u6001":`\u5B58\u6863\u4E0E\u504F\u597D\u8BBE\u7F6E\uFF08\u5F53\u524D\uFF1A${o?A(o.nickname):"\u6E38\u5BA2"} \xB7 \u6BCF 8 \u79D2\u81EA\u52A8\u4FDD\u5B58\uFF09`}</h3>
          <div class="muted" style="font-size:12px;margin-bottom:10px">
            ${ue()?"\u8FDB\u5EA6\u7531\u670D\u52A1\u7AEF\u5B9E\u65F6\u9759\u9ED8\u6258\u7BA1\uFF0C\u5DF2\u5168\u9762\u79FB\u9664\u672C\u5730\u5B58\u6863\u4E0E\u624B\u52A8\u5BFC\u5165\u5BFC\u51FA\uFF08\u5355\u8D26\u53F7\u540C\u65F6\u4EC5\u9650 1 \u53F0\u8BBE\u5907\u5728\u7EBF\uFF09\u3002<br>":""}
            \u5DF2\u5F00\u5305 ${u.state.stats.packsOpened} \u6B21 \xB7 \u7D2F\u8BA1\u62BD\u5361 ${u.state.stats.cardsPulled} \u5F20 \xB7 \u8FDB\u5316 ${u.state.stats.evolutions} \u6B21 \xB7 \u63D0\u7EAF ${u.state.stats.recycled||0} \u5F20 \xB7 \u79BB\u7EBF\u4E0A\u9650 ${12+(u.getBoardEvaluation().offlineExtraHours||0)+(u.getPrestigeBonuses().offlineExtraHours||0)} \u5C0F\u65F6
          </div>
          <div class="muted" style="font-size:12px;margin-bottom:10px">
            \u{1F3C6} \u7EFC\u5408\u6F14\u5316\u79EF\u5206 <b style="color:var(--gold)">${W(n.evoScore)}</b> \xB7 \u{1F30C} \u8F6E\u56DE <b>\u03A9${p.count}</b> \xB7 \u{1F52C} \u79D1\u6280 <b>Lv.${d.totalLevel}</b> \xB7 \u2B50 \u5347\u661F <b>+${g.totalStarsAdded}\u2605</b> \xB7 \u{1F4DA} \u6C38\u4E45\u56FE\u9274 <b>${m.total}/${dt}</b> \xB7 \u2694\uFE0F \u6700\u5F3A\u6218\u529B <b style="color:var(--accent)">${W(n.power)}</b> \xB7 \u{1F5FC} \u6700\u9AD8\u5C42 <b>F${n.towerFloor}</b>
          </div>
          <div style="margin-bottom:12px">${sn()}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px">
            ${ue()?'<button class="primary" id="btnStatsManageAcc">\u7BA1\u7406\u8D26\u53F7</button>':`
              <button id="btnExport">\u590D\u5236\u5B58\u6863 JSON</button>
              <button id="btnImport">\u5BFC\u5165\u5B58\u6863</button>
              <button class="danger" id="btnResetSave">\u6E05\u7A7A\u5F53\u524D\u5B58\u6863</button>
            `}
          </div>
        </div>
      </div>
    `}s.innerHTML=`
    <div class="panel-header">
      <div>
        <h2>\u6F14\u5316\u6210\u957F\u4E2D\u67A2</h2>
        <div class="panel-sub">\u91CC\u7A0B\u7891\u5956\u52B1\u300116 \u9879\u591A\u9636\u57FA\u56E0\u79D1\u6280\u7814\u7A76\u9662\u4E0E\u5B87\u5B99\u5927\u574D\u7F29 \u03A9 \u8F6E\u56DE\u661F\u56FE\u5929\u8D4B</div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="gold" id="btnOpenGlobalRanks">\u{1F3C5} \u67E5\u770B\u5168\u670D\u603B\u699C</button>
        <button class="primary" id="btnOpenAccountPanel">${o?`${o.avatar} \u7BA1\u7406\u8D26\u53F7 (${A(o.nickname)})`:"\u{1F464} \u6CE8\u518C/\u767B\u5F55\u8D26\u53F7"}</button>
      </div>
    </div>
    ${h}
    ${f}
  `,Zt(document.getElementById("statsSubGroup"),e),Zt(document.getElementById("researchBranchGroup"),t),s.querySelectorAll("[data-stats-sub]").forEach(v=>{v.onclick=()=>{E.click(),l.statsSub=v.dataset.statsSub,nt()}}),s.querySelectorAll("[data-res-branch]").forEach(v=>{v.onclick=()=>{E.click(),l.researchBranch=v.dataset.resBranch,nt()}}),s.querySelectorAll("[data-start-research]").forEach(v=>{v.onclick=()=>ce(v,async()=>{try{let b=v.dataset.startResearch,C=H()?(await Tt({op:"start_research",techId:b}))?.job:u.startResearch(b);ze("research_started",{tech:b,level:(u.state.research?.levels?.[b]||0)+1}),E.click(),B(`\u{1F52C} \u5DF2\u542F\u52A8\u7814\u7A76\uFF0C\u9884\u8BA1 ${Me((C?.durationSec||60)*1e3)} \u540E\u81EA\u52A8\u5347\u7EA7\uFF01`,"good"),U(),nt()}catch(b){B(b.message,"warn")}})});let y=document.getElementById("btnTriggerPrestige");y&&(y.onclick=async()=>{await Wt({title:"\u{1F30C} \u786E\u8BA4\u89E6\u53D1\u300C\u5B87\u5B99\u5927\u574D\u7F29\u300D\uFF1F",message:`\u5C06\u83B7\u5F97 +${p.total} \u6697\u7269\u8D28 (DM)`,details:[`\u6C38\u4E45\u4FDD\u7559\u5168\u90E8\u79D1\u6280\u3001\u661F\u7EA7\u3001${dt} \u6C38\u4E45\u56FE\u9274\u3001\u9057\u7269\u3001\u5FBD\u7AE0\u3001\u8BF1\u53D8\u5242\u4E0E\u5361\u5305\u5238`,"\u91CD\u7F6E\u5F53\u524D\u8F6E\u6B21\u8D44\u6E90\u3001\u666E\u901A\u5361\u5E93\u5B58\u3001\u751F\u6001\u76D8\u4E0E\u5E38\u89C4\u91CC\u7A0B\u7891"],confirmText:"\u786E\u8BA4\u8F6E\u56DE",cancelText:"\u53D6\u6D88",danger:!0})&&await ce(y,async()=>{try{let b=H()?await Tt({op:"trigger_prestige"}):u.triggerPrestige();ze("cosmic_rebirth",{count:b.count,dm:b.gainedDM}),E.evolve(10),B(`\u{1F30C} \u8FDB\u5165 \u03A9${b.count} \u7EAA\u5143\uFF01\u83B7\u5F97 +${b.gainedDM} \u6697\u7269\u8D28`,"gold"),qe(),U(),nt()}catch(b){B(b.message,"warn")}})});let k=document.getElementById("btnResetTalents");k&&(k.onclick=async()=>{await Wt({title:"\u267B \u786E\u8BA4\u514D\u8D39\u91CD\u7F6E\u661F\u56FE\u5929\u8D4B\uFF1F",message:`\u5C06\u5168\u989D\u9000\u8FD8\u5B9E\u4ED8 ${p.spentTalentDM} \u6697\u7269\u8D28 (DM)`,details:["\u7D2F\u8BA1\u6697\u7269\u8D28\uFF08totalDarkMatter\uFF09\u3001\u4ECA\u65E5\u8D2D\u5305\u8BA1\u6570\u4E0E\u751F\u6001\u76D8\u9884\u8BBE\u5747\u4E0D\u53D8","\u6BCF\u8D26\u53F7\u9650 1 \u6B21\uFF0C\u622A\u6B62 2027-01-08 23:59 (UTC+8)"],confirmText:"\u786E\u8BA4\u91CD\u7F6E",cancelText:"\u53D6\u6D88",danger:!1})&&await ce(k,async()=>{try{let b=H()?await Tt({op:"reset_talents"}):u.resetPrestigeTalents();E.milestone?.(),B(`\u267B \u5DF2\u91CD\u7F6E\u661F\u56FE\u5E76\u5168\u989D\u8FD4\u8FD8 ${b.refundedDM} DM\uFF01`,"gold"),U({full:!0}),nt()}catch(b){B(b.message,"warn")}})}),s.querySelectorAll("[data-buy-talent]").forEach(v=>{v.onclick=()=>{let b=v.dataset.buyTalent;if(H()){try{let C=u.buyPrestigeTalent(b);E.milestone?.(),B(`\u2726\u300C${C.talent.name}\u300D\u5DF2\u5347\u81F3 Lv.${C.level}\uFF01`,"good"),U({full:!0}),nt(),Tt({op:"buy_talent",talentId:b}).then(()=>{u&&U({full:!1})}).catch(M=>B(M.message,"warn"))}catch(C){B(C.message,"warn")}return}ce(v,async()=>{try{let C=u.buyPrestigeTalent(b);E.milestone?.(),B(`\u2726\u300C${C.talent.name}\u300D\u5DF2\u5347\u81F3 Lv.${C.level}\uFF01`,"good"),U(),nt()}catch(C){B(C.message,"warn")}})}}),rn(s);let w=document.getElementById("btnOpenGlobalRanks");w&&(w.onclick=()=>{E.click(),l.trialsSub="ranks",ve("trials")}),document.getElementById("btnOpenAccountPanel").onclick=()=>Le(),s.querySelectorAll("[data-claim-mile]").forEach(v=>{v.onclick=()=>bn(v.dataset.claimMile,v)}),s.querySelectorAll("[data-inspect]").forEach(v=>{v.onclick=()=>et(v.dataset.inspect)});let _=document.getElementById("btnStatsManageAcc");_&&(_.onclick=()=>Le());let z=document.getElementById("btnExport");z&&(z.onclick=async()=>{try{await navigator.clipboard.writeText(u.exportSave()),B("\u5B58\u6863 JSON \u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","good")}catch{prompt("\u590D\u5236\u4EE5\u4E0B\u5B58\u6863 JSON\uFF1A",u.exportSave())}});let P=document.getElementById("btnImport");P&&(P.onclick=()=>{let v=prompt("\u7C98\u8D34\u4E4B\u524D\u5BFC\u51FA\u7684\u5B58\u6863 JSON\uFF1A");if(v)try{u.importSave(v),B("\u5B58\u6863\u5BFC\u5165\u6210\u529F\uFF01","good"),qe(),nt(),U()}catch(b){B("\u5BFC\u5165\u5931\u8D25\uFF1A"+b.message,"warn")}});let x=document.getElementById("btnResetSave");x&&(x.onclick=async()=>{await Wt({title:"\u26A0\uFE0F \u786E\u5B9A\u91CD\u7F6E\u5F53\u524D\u5B58\u6863\uFF1F",message:"\u5C06\u6E05\u7A7A\u5F53\u524D\u8D26\u53F7/\u6E38\u5BA2\u7684\u5168\u90E8\u5361\u724C\u3001\u8D44\u6E90\u548C\u7EDF\u8BA1\u8FDB\u5EA6\u91CD\u65B0\u5F00\u59CB\uFF0C\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\uFF01",confirmText:"\u786E\u8BA4\u6E05\u7A7A\u91CD\u7F6E",cancelText:"\u53D6\u6D88",danger:!0})&&(u.reset(),l.saveTampered=!1,B("\u5DF2\u91CD\u7F6E\u5B58\u6863","warn"),Z?.isCloudLoggedIn()&&Ee(!0,{immediate:!0,overwrite:!0}).catch(()=>{}),qe(),nt(),U())})}function xn(s){if(!s)return;let e=document.getElementById("detailOverlay"),t=document.getElementById("detailModal");t.className="box",t.style.maxWidth="460px",t.style.width="100%";let a=Object.entries(s.gained).map(([o,n])=>`
    <div class="aff-row">
      <span>${u.resById[o].zh}</span>
      <span class="mono" style="color:var(--good);font-weight:700">+${W(n)}</span>
    </div>
  `).join(""),i=s.completedOffline>0?`<div class="aff-row" style="color:var(--gold);font-weight:700"><span>\u{1F9ED} \u79BB\u7EBF\u5B8C\u6210\u6D3E\u9063</span><span>${s.completedOffline} \u4E2A\u53EF\u9886</span></div>`:"",r=s.completedIncubations>0?`<div class="aff-row" style="color:var(--gold);font-weight:700"><span>\u{1F95A} \u79BB\u7EBF\u5B8C\u6210\u5B75\u5316</span><span>${s.completedIncubations} \u4E2A\u53EF\u7834\u58F3</span></div>`:"",c=s.completedResearches>0?`<div class="aff-row" style="color:var(--good);font-weight:700"><span>\u{1F52C} \u79BB\u7EBF\u5B8C\u6210\u57FA\u56E0\u79D1\u6280</span><span>${s.completedResearches} \u9879\u5DF2\u5347\u7EA7</span></div>`:"";t.innerHTML=`
    <h3 style="margin:0 0 6px">\u23F3 \u6B22\u8FCE\u56DE\u6765\uFF01\u79BB\u7EBF\u6302\u673A\u6536\u76CA</h3>
    <div class="muted" style="font-size:12px;margin-bottom:12px">
      \u79BB\u7EBF\u7ED3\u7B97\u65F6\u957F\uFF1A${Me(s.seconds*1e3)}${s.capped?`\uFF08\u5DF2\u8FBE ${s.capHours||12} \u5C0F\u65F6\u4E0A\u9650\uFF09`:""}
    </div>
    ${i}
    ${r}
    ${c}
    ${a}
    <div style="margin-top:16px;text-align:right">
      <button class="primary" id="btnOkOffline">\u5168\u90E8\u6536\u4E0B</button>
    </div>
  `,e.classList.remove("hidden"),document.getElementById("btnOkOffline").onclick=()=>{t.style.maxWidth="",e.classList.add("hidden")}}function ct(){ai&&(clearTimeout(ai),ai=null)}function si(s){return Object.entries(s||{}).filter(([,e])=>e>0).map(([e,t])=>`${we[e]?.icon||"\u{1F9EA}"} ${we[e]?.name||e} \xD7${t}`).join(" \xB7 ")}function ge(){if(!u)return;let s=document.getElementById("mainView"),e=document.getElementById("trialsSubGroup")?.scrollLeft??null,t=new Set(u.state.relics||[]),a=u.getSquadStats(),i=new Set(a.flatMap($=>$.aff)),r=zi(a),c=a.reduce(($,S)=>$+S.power,0),o=u.getTowerSnapshot(),n=`
    <div class="relic-bar">
      ${Ga.map($=>{let S=t.has($.id),L=Lt[$.bossId]?.name||"";return`
          <div class="relic-chip ${S?"owned":""}" style="--rc:${$.color}" title="${A($.summary)}">
            <span class="relic-icon">${S?$.icon:"\u{1F512}"}</span>
            <div style="min-width:0">
              <div class="relic-name">${S?A($.name):"\u672A\u89E3\u9501\u9057\u7269"}</div>
              <div class="relic-desc">${S?A($.summary):`\u9996\u901A\u300C${A(L)}\u300D\u83B7\u5F97`}</div>
            </div>
          </div>
        `}).join("")}
    </div>
  `,d=[];for(let $=0;$<ke;$++){let S=a[$];if(S){let L=u.cardById[S.id],q=u.variantById[S.variant],G=o&&o.hpRatios?.[S.id]!==void 0?o.hpRatios[S.id]:1;d.push(`
        <div class="squad-slot" style="--rc:${S.color}" data-remove-squad="${S.id}" title="\u70B9\u51FB\u79FB\u51FA\u5C0F\u961F">
          <div class="squad-slot-top">
            ${pe()?"":`<div class="squad-thumb">${wt(L)}</div>`}
            <div style="min-width:0">
              <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${A(S.zh)}</div>
              <div class="muted" style="font-size:10px">${S.rarity} \xB7 ${S.roleTag}${S.variant!=="normal"?` \xB7 ${q.zh}`:""}</div>
            </div>
          </div>
          <div class="mono" style="font-size:10.5px;display:flex;justify-content:space-between">
            <span>\u2764${S.hp}</span>
            <span>\u2694${S.atk}</span>
          </div>
          ${o?`<div class="squad-hp-mini ${G<.35?"low":""}"><i style="width:${Math.round(G*100)}%"></i></div>`:""}
          <div class="muted" style="font-size:10px">${L.affZh.join("/")} \xB7 ${S.skillName}</div>
        </div>
      `)}else d.push(`
        <div class="squad-slot empty" data-open-squad-picker="1">
          <div style="font-size:18px;font-weight:700">\uFF0B</div>
          <div>\u70B9\u51FB\u7F16\u5165 (${$+1}/5)</div>
        </div>
      `)}let p=`
    <div class="squad-panel">
      <div class="eco-section-bar" style="margin-bottom:4px">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <b style="font-size:15px">\u2694\uFE0F \u8BD5\u70BC\u51FA\u6218\u5C0F\u961F\uFF08${a.length}/${ke}\uFF09</b>
          <span class="mono" style="color:var(--gold);font-weight:800">\u6218\u529B ${W(c)}</span>
          ${r.map($=>`<span class="rogue-buff-pill" style="--rc:${$.color}" title="${A($.summary)}">${$.icon} ${$.name}(${$.count})</span>`).join("")}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="primary" id="btnAutoSquad">\u2728 \u667A\u80FD\u914D\u961F</button>
          <button id="btnEditSquad">\u624B\u52A8\u9009\u5361</button>
          ${a.length?'<button class="ghost" id="btnClearSquad">\u6E05\u7A7A</button>':""}
        </div>
      </div>
      <div class="squad-grid">${d.join("")}</div>
    </div>
  `,m="",g=l.trialsSub==="boss"||l.trialsSub==="tower",h=u.getAchievementsStatus(),f=h.filter($=>$.unlocked).length;if(l.trialsSub==="boss"){let $=new Set(u.state.clearedBosses||[]),S=u.getBossDailySweepInfo(ut[0].id);m=`
      <div class="daily-info-strip">
        <span>\u{1F6E1}\uFE0F \u6BCF\u65E5\u626B\u8361\u9650\u5236\uFF1A\u6BCF\u53EA Boss \u6BCF\u65E5\u7B2C 1 \u6B21\u5168\u989D\u5956\u52B1\uFF0C\u7B2C 2\u20133 \u6B21 20% \u8D44\u6E90\uFF08\u65E0\u8BF1\u53D8\u5242\uFF09\uFF0C\u7B2C 4 \u6B21\u8D77\u4E3A\u514D\u8D39\u7EC3\u4E60\u3002</span>
        <span class="mono" style="color:var(--gold)">\u4ECA\u65E5\u626B\u8361\u8BF1\u53D8\u5242\uFF1A${S.mutagenDropsToday} / ${S.mutagenCap}</span>
      </div>
      <div class="boss-grid">
        ${ut.map(L=>{let q=$.has(L.id),G=u.getBossDailySweepInfo(L.id),J=Ga.find(ne=>ne.id===L.relicId),ae=L.counterAffs.map(ne=>{let Q=u.affById[ne],N=i.has(ne);return`<span class="counter-chip ${N?"matched":""}">${N?"\u2713 ":""}${Q?.zh||ne}</span>`}).join(""),oe=Fe(L.firstRewards.res),se=si(L.firstRewards.mutagens),I=L.firstRewards.ticketPackId?`\u{1F39F}\uFE0F ${u.packById[L.firstRewards.ticketPackId]?.zh||L.firstRewards.ticketPackId}\u5238\xD71`:"",X=Fe(L.repeatRewards.res),he=L.repeatRewards.mutagen?`${we[L.repeatRewards.mutagen]?.name||L.repeatRewards.mutagen}\xD71`:"";return`
            <div class="boss-card ${q?"cleared":""}" style="--bc:${L.color}">
              <div class="boss-head">
                <div>
                  <div class="boss-title"><span>${L.icon}</span><span>${A(L.name)}</span></div>
                  <div class="muted" style="font-size:11px">\u5EFA\u8BAE\u7B2C ${L.stage} \u9636 \xB7 ${A(L.era)}</div>
                </div>
                <span class="badge ${q?"":"rarity"}" style="${q?"background:var(--good);color:#0b0e14":`--rc:${L.color}`}">${q?"\u5DF2\u9996\u901A":`S${L.stage}`}</span>
              </div>
              <div class="boss-stats">
                <span>\u2764 \u751F\u547D ${W(L.maxHp)}</span>
                <span>\u2694 \u653B\u51FB ${W(L.atk)}</span>
              </div>
              <div style="font-size:12px;color:var(--text-dim);line-height:1.45">${A(L.mechanicDesc)}</div>
              <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center">
                <span class="muted" style="font-size:11px">\u514B\u5236\u8C31\u7CFB\uFF1A</span>${ae}
              </div>
              <div class="boss-reward-box">
                ${q?`
                  <div><b>\u4ECA\u65E5\u626B\u8361\uFF1A</b><span style="color:${G.nextMult===1?"var(--good)":G.nextMult>0?"var(--gold)":"var(--text-dim)"}">${G.nextLabel}</span></div>
                  <div class="muted">${G.nextMult===1?`${X}${G.canDropMutagen?` \xB7 ${he}`:" \xB7 \u65E5\u8BF1\u53D8\u5242\u5DF2\u6EE1"}`:G.nextMult>0?`\u9884\u8BA1\u7EA6 ${Fe(Object.fromEntries(Object.entries(L.repeatRewards.res).map(([ne,Q])=>[ne,Math.max(1,Math.round(Q*.2))])))}`:"\u53EF\u968F\u65F6\u7EC3\u4E60\u914D\u961F\u4E0E\u51B2\u51FB\u6210\u5C31"}</div>
                  <div class="muted">\u9057\u7269\u5DF2\u83B7\uFF1A${J?`${J.icon} ${J.name}`:"\u2014"}</div>
                `:`
                  <div><b>\u9996\u901A\u9057\u7269\uFF1A</b><span style="color:var(--gold);font-weight:700">${J?`${J.icon} ${J.name}\uFF08${J.summary}\uFF09`:"\u2014"}</span></div>
                  <div><b>\u9996\u901A\u7269\u8D44\uFF1A</b><span class="mono" style="color:var(--good)">${oe}</span>${se?` \xB7 ${se}`:""}${I?` \xB7 ${I}`:""}</div>
                `}
              </div>
              <div class="boss-actions">
                <button data-counter-boss="${L.id}">\u514B\u5236\u914D\u961F</button>
                <button class="${q?G.nextMult>0?"good":"ghost":"primary"}" data-fight-boss="${L.id}">${q?G.nextMult>0?"\u626B\u8361\u91CD\u6218":"\u7EC3\u4E60\u6311\u6218":"\u53D1\u8D77\u6311\u6218"}</button>
              </div>
            </div>
          `}).join("")}
      </div>
    `}else if(l.trialsSub==="tower"){let $=u.getTowerDailyClaimedFloors(),S=(u.state.bestTowerFloor||0)>=10,L=`<div class="daily-info-strip"><span>\u{1F6E1}\uFE0F \u5E38\u89C4\u5854\u5DF2\u542F\u7528\u56FA\u5B9A\u5B9E\u529B\u95E8\u69DB\uFF08\u7981\u6B62 S1 \u538B\u9636\u767D\u6253 F10\uFF09\uFF1B\u6BCF\u5C42\u6BCF\u65E5\u9996\u901A\u9886\u5956\uFF08\u4ECA\u65E5\u5DF2\u9886 ${$.length}/10 \u5C42\uFF1A${$.length?$.sort((q,G)=>q-G).join(", "):"\u65E0"}\uFF09\uFF0C\u901A\u5173 F10 \u540E\u89E3\u9501\u300C\u{1F30C} \u65E0\u5C3D\u6DF1\u6E0A (F11\u2013F${Ne})\u300D\u4EA7\u51FA\u6697\u7269\u8D28\uFF01</span></div>`;if(!o)m=`
        ${L}
        <div class="tower-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
            <div>
              <h3 style="margin:0;font-size:18px">\u{1F5FC} \u98DF\u7269\u94FE\u8089\u9E3D\u722C\u5854\uFF08F1\u2013F10\uFF09 & \u{1F30C} \u65E0\u5C3D\u6DF1\u6E0A\uFF08F11\u2013F${Ne}\uFF09</h3>
              <div class="muted" style="font-size:12.5px;margin-top:4px">
                \u5E38\u89C4\u5854\u6BCF\u5C42\u6218\u80DC\u6355\u98DF\u8005\u5373\u523B\u843D\u888B\u8D44\u6E90\u4E0E\u8BF1\u53D8\u5242\uFF0C\u5E76\u53EF\u4ECE <b>3 \u9879\u57FA\u56E0\u7A81\u53D8</b> \u4E2D\u9009\u62E9 1 \u9879\u5F3A\u5316\u672C\u8F6E\u5C0F\u961F\uFF01\u901A\u5173 F10 \u89E3\u9501\u65E0\u5C3D\u6DF1\u6E0A\u6301\u7EED\u6389\u843D\u6697\u7269\u8D28 (DM)\u3002
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <span class="badge" style="font-size:12px;padding:4px 10px">\u5E38\u89C4\u6700\u9AD8\uFF1AF${u.state.bestTowerFloor||0}/10</span>
              <span class="badge" style="font-size:12px;padding:4px 10px;border-color:rgba(167,139,250,0.45);color:#c4b5fd">\u6DF1\u6E0A\u6700\u9AD8\uFF1AF${u.state.bestAbyssFloor||0}</span>
            </div>
          </div>
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
            <button class="gold" id="btnStartTower">\u{1F5FC} \u5F00\u59CB\u5E38\u89C4\u722C\u5854 (F1\u2013F10)</button>
            ${S&&$.length<10?`<button class="good" id="btnSweepTower">\u26A1 \u4E00\u952E\u626B\u8361\u672A\u9886\u5C42 (${10-$.length})</button>`:""}
            <button class="${S?"primary":""}" id="btnStartAbyss" ${S?"":"disabled"}>${S?`\u{1F30C} \u8FDB\u5165\u65E0\u5C3D\u6DF1\u6E0A (\u4ECE F${Math.max(st,Math.floor((Math.max(st,u.state.bestAbyssFloor||st)-1)/5)*5+1)} \u8D77)`:"\u{1F512} \u65E0\u5C3D\u6DF1\u6E0A\uFF08\u9700\u901A\u5173 F10\uFF09"}</button>
          </div>
        </div>
      `;else if(o.status==="won"||o.status==="lost"){let q=Fe(o.bankedRes||{}),G=si(o.bankedMutagens||{}),J=Object.entries(o.bankedTickets||{}).filter(([,ae])=>ae>0).map(([ae,oe])=>`\u{1F39F}\uFE0F ${u.packById[ae]?.zh||ae}\u5238 \xD7${oe}`).join(" \xB7 ");m=`
        ${L}
        <div class="tower-panel">
          <h3 style="margin:0">${o.status==="won"?"\u{1F3C6} \u606D\u559C\u767B\u9876\u7B2C 10 \u5C42\u98DF\u7269\u94FE\u9876\u70B9\uFF01":`\u672C\u8F6E\u722C\u5854\u7ED3\u675F\uFF08\u6B62\u6B65\u7B2C ${o.floor} \u5C42 \xB7 \u5DF2\u901A\u5173 ${o.clearedFloors} \u5C42\uFF09`}</h3>
          <div class="boss-reward-box">
            <div><b>\u672C\u8F6E\u5DF2\u843D\u888B\u8D44\u6E90\uFF1A</b><span class="mono" style="color:var(--good)">${q||"\u6682\u65E0"}</span></div>
            <div><b>\u672C\u8F6E\u5DF2\u83B7\u8BF1\u53D8\u5242\uFF1A</b>${G||"\u6682\u65E0"}</div>
            ${J?`<div><b>\u672C\u8F6E\u5DF2\u83B7\u5361\u5305\u5238\uFF1A</b>${J}</div>`:""}
          </div>
          <div style="display:flex;gap:10px">
            <button class="gold" id="btnRestartTower">\u518D\u6765\u4E00\u8F6E</button>
            <button class="ghost" id="btnCloseTowerSummary">\u8FD4\u56DE\u722C\u5854\u9996\u9875</button>
          </div>
        </div>
      `}else{let q=(o.buffs||[]).map(se=>{let I=aa[se];return I?`<span class="rogue-buff-pill" style="--rc:${I.color}" title="${A(I.desc)}">${I.icon} ${I.name}</span>`:""}).join(""),G=o.enemy,J=`
        <div class="tower-ladder">
          ${Ii.map((se,I)=>{let X=I+1,he=X<=o.clearedFloors,ne=X===o.floor&&o.status==="active",Q=se.isBoss?"\u{1F451}":se.cardDrop?"\u{1F9EC}":se.isElite?"\u2694":se.mutCount>=2?"\u{1F9EA}":`${X}`,N=`\u7B2C ${X} \u5C42\uFF08${se.tierTag}\uFF09\uFF1A\u8D44\u6E90 \xD7${se.resMult}${se.mutCount?` \xB7 \u5B9A\u5411\u8BF1\u53D8\xD7${se.mutCount}`:""}${se.shinyBonus?` \xB7 \u9AD8\u80FD\xD7${se.shinyBonus}`:""}${se.cardDrop?" \xB7 \u7F3A\u53E3\u4EB2\u4EE3\u5361":""}${se.ticketTier?" \xB7 \u514D\u8D39\u5361\u5305\u5238":""}`;return`
              <div class="tower-step ${he?"done":ne?"current":""} ${se.isBoss?"boss":se.isElite?"elite":""}" title="${A(N)}">
                <div class="tower-step-num">F${X}</div>
                <div class="tower-step-icon">${he?"\u2713":Q}</div>
              </div>
            `}).join("")}
        </div>
      `,ae=G?[`<span class="mono" style="color:var(--good)">+${W(G.rewardResAmt)} ${u.resById[G.rewardRes]?.zh||G.rewardRes}</span>`,G.rewardDarkMatter>0?`<span class="mono" style="color:#c4b5fd">\u{1F311} +${G.rewardDarkMatter} DM</span>`:"",si(G.rewardMutagens||(G.rewardMutagen?{[G.rewardMutagen]:1}:{})),G.rewardCardDrop?"\u{1F9EC} \u7F3A\u53E3\u4EB2\u4EE3\u5361 \xD71":"",G.rewardTicketPackId?`\u{1F39F}\uFE0F ${u.packById[G.rewardTicketPackId]?.zh||G.rewardTicketPackId}\u5238\xD71`:""].filter(Boolean).join(" \xB7 "):"",oe=Number.isInteger(o.rerollsLeft)?o.rerollsLeft:0;m=`
        ${L}
        <div class="tower-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
            <div>
              <h3 style="margin:0">\u{1F5FC} \u98DF\u7269\u94FE\u722C\u5854 \xB7 \u8FDB\u5EA6\u7B2C ${o.clearedFloors} / ${o.maxFloor} \u5C42 <span class="muted mono" style="font-size:12px">\uFF08\u654C\u5B9A\u9636 ${o.refStage}\uFF09</span></h3>
              <div class="muted" style="font-size:12px">\u96BE\u5EA6\u4E0E\u5956\u52B1\u9010\u5C42\u98D9\u5347\uFF1AF3/F8/F9 \u7CBE\u82F1\u673A\u5236 \xB7 F5/F10 \u9996\u9886\u6389\u5238 \xB7 F8\u2013F10 \u989D\u5916\u6389\u7F3A\u53E3\u4EB2\u4EE3\u5361</div>
            </div>
            <button class="danger" id="btnAbandonTower">\u64A4\u79BB\u5E76\u7ED3\u675F\u672C\u8F6E</button>
          </div>
          ${J}
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
            <span class="muted" style="font-size:12px">\u672C\u8F6E\u5DF2\u83B7\u7A81\u53D8\uFF1A</span>
            ${q||'<span class="muted" style="font-size:12px">\u6682\u65E0\uFF08\u901A\u5C42\u540E 3 \u9009 1\uFF09</span>'}
          </div>

          ${o.status==="choose_buff"?`
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
                <div style="font-weight:800;color:var(--gold)">\u2728 \u7B2C ${o.clearedFloors} \u5C42\u80DC\u5229\uFF01\u8BF7\u9009\u62E9 1 \u9879\u57FA\u56E0\u7A81\u53D8\u5F3A\u5316\u5C0F\u961F\uFF1A</div>
                <button type="button" id="btnRerollTowerBuff" ${oe>0?"":"disabled"}>\u{1F3B2} \u5237\u65B0\u7A81\u53D8 (\u5269 ${oe} \u6B21)</button>
              </div>
              <div class="rogue-choices">
                ${(o.pendingChoices||[]).map(se=>{let I=aa[se];if(!I)return"";let X=I.rarity==="epic"?"\u53F2\u8BD7":I.rarity==="rare"?"\u7A00\u6709":"\u666E\u901A";return`
                    <button class="rogue-card" style="--rc:${I.color}" data-pick-buff="${I.id}">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;width:100%">
                        <span style="font-size:15px;font-weight:800">${I.icon} ${A(I.name)}</span>
                        <span class="rogue-rarity-tag ${I.rarity||"common"}">${X}</span>
                      </div>
                      <div class="muted" style="font-size:12.5px;line-height:1.45">${A(I.desc)}</div>
                      <div style="margin-top:auto;font-size:12px;font-weight:700;color:${I.color}">\u70B9\u51FB\u9009\u62E9\u6B64\u7A81\u53D8 \u2192</div>
                    </button>
                  `}).join("")}
              </div>
            </div>
          `:G?`
            <div class="tower-enemy-card ${G.isBoss?"is-boss":""}" style="--bc:${G.color}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
                <div>
                  <div style="font-size:17px;font-weight:800">${G.icon} ${A(G.name)}</div>
                  <div class="muted" style="font-size:12px;margin-top:2px">${A(G.mechanicDesc)}</div>
                </div>
                <span class="badge ${G.isBoss?"new":""}">${$.includes(G.floor)?"\u4ECA\u65E5\u5DF2\u9886\u5956":G.tierTag||`\u7B2C ${G.floor} \u5C42`}</span>
              </div>
              <div class="boss-stats" style="margin:10px 0">
                <span>\u2764 \u751F\u547D ${W(G.maxHp)}</span>
                <span>\u2694 \u653B\u51FB ${W(G.atk)}</span>
                <span>\u514B\u5236\uFF1A${G.counterAffs.map(se=>u.affById[se]?.zh||se).join("/")}</span>
              </div>
              <div class="boss-reward-box" style="margin-bottom:12px">
                ${$.includes(G.floor)?'<span class="muted">\u4ECA\u65E5\u5DF2\u9886\u53D6\u8FC7\u672C\u5C42\u5956\u52B1\uFF0C\u53EF\u7EE7\u7EED\u901A\u5173\u5237\u65B0\u7EAA\u5F55\u4E0E\u89E3\u9501\u6210\u5C31\u3002</span>':`<b>\u901A\u5C42\u5956\u52B1\uFF1A</b>${ae}`}
              </div>
              <button class="${G.isBoss?"gold":"primary"}" id="btnFightTowerFloor">\u2694\uFE0F \u8FCE\u6218\u7B2C ${G.floor} \u5C42\uFF08${G.tierTag||""}\uFF09</button>
            </div>
          `:""}
        </div>
      `}}else if(l.trialsSub==="daily"){let{challenge:$,state:S}=u.getDailyChallengeStatus();if(l.dailySquadDate!==$.dateKey){l.dailySquadDate=$.dateKey;let I=new Set($.pool.map(X=>X.id));if(l.dailySquad=(S.bossSquad||[]).filter(X=>I.has(X)).slice(0,ke),!l.dailySquad.length){let X=$.pool.filter(ne=>ne.aff.some(Q=>$.boss.counterAffs.includes(Q))),he=$.pool.filter(ne=>!X.includes(ne));l.dailySquad=[...X,...he].slice(0,ke).map(ne=>ne.id)}}let L=At(),q=u.getDailyLeaderboard(L.playerId),G=xa(S.bestTotal||0),J=new Set(l.dailySquad),ae=l.globalBoardDate===$.dateKey?l.globalBoard:null,oe=ue()||_e();oe&&l.globalBoardDate!==$.dateKey&&(l.globalBoardDate=$.dateKey,Js($.dateKey));let se=oe?`
      <div class="daily-lb-panel" style="margin-bottom:14px">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
          <div>
            <h3 style="margin:0;font-size:16px">\u{1F310} \u5168\u670D\u9A8C\u771F\u6392\u884C\u699C\uFF08${A($.dateKey)}\uFF09</h3>
            <div class="muted" style="font-size:11.5px;margin-top:2px">\u6BCF\u6761\u6210\u7EE9\u5747\u5728\u670D\u52A1\u5668\u91CD\u653E\u786E\u5B9A\u6027\u79CD\u5B50\u6218\u6597\u6838\u9A8C\uFF0C\u675C\u7EDD\u7BE1\u6539\u5206\u6570\u3002${ae?` \xB7 \u4ECA\u65E5\u5171 ${ae.players||0} \u4F4D\u73A9\u5BB6\u4E0A\u699C`:""}${ae?.me?.gap?` \xB7 \u8DDD\u4E0A\u4E00\u540D\u8FD8\u5DEE ${ae.me.gap} \u5206`:""}</div>
          </div>
          <button class="ghost" id="btnRefreshGlobalBoard" style="flex-shrink:0">\u5237\u65B0\u699C\u5355</button>
        </div>
        <div class="lb-list">
          <div class="lb-row lb-head">
            <span>#</span><span>\u73A9\u5BB6</span><span>\u6765\u6E90</span><span>Boss</span><span>\u901F\u901A\u5854</span><span>\u603B\u5206</span>
          </div>
          ${ae&&ae.entries&&ae.entries.length?ae.entries.map((I,X)=>{let he=xa(I.score),ne=ae.me&&ae.me.rank===X+1&&ae.me.score===I.score;return`
              <div class="lb-row ${ne?"self":"friend"}">
                <span class="mono" style="font-weight:800">${X<3?["\u{1F947}","\u{1F948}","\u{1F949}"][X]:X+1}</span>
                <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${A(I.meta?.avatar||"\u{1F464}")} <b>${A(I.name||"Player")}</b>${I.meta?.badge?` <span>${A(I.meta.badge)}</span>`:""}</span>
                <span><span class="lb-tag ${ne?"self":"friend"}">\u5168\u670D\u9A8C\u771F</span></span>
                <span class="mono">${I.meta?.boss??"-"}</span>
                <span class="mono">${I.meta?.tower??"-"}</span>
                <span class="mono" style="font-weight:800;color:${he.color}">${I.score} (${I.meta?.grade||he.grade})</span>
              </div>
            `}).join(""):'<div class="muted" style="padding:14px;text-align:center;font-size:12.5px">\u4ECA\u65E5\u5168\u670D\u699C\u6682\u65E0\u8BB0\u5F55\uFF0C\u5B8C\u6210\u4E00\u6B21\u6BCF\u65E5\u6311\u6218\u5373\u53EF\u62A2\u5360\u699C\u9996\uFF01</div>'}
        </div>
      </div>
    `:"";m=`
      <div class="daily-hero">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <h3 style="margin:0;font-size:18px">\u{1F3C6} \u6BCF\u65E5\u516C\u5E73\u8BD5\u70BC \xB7 ${A($.dateKey)} (UTC+8)</h3>
              <span class="badge" style="background:${G.color};color:#0b0e14">\u5F53\u524D\u8BC4\u7EA7 ${G.grade}</span>
            </div>
            <div class="muted" style="font-size:12px;margin-top:4px">
              \u5168\u5458\u5171\u7528\u5F53\u65E5\u786E\u5B9A\u6027\u79CD\u5B50\u4E0E 12 \u5F20 <b>S4 \u5F52\u4E00\u5316\u65E0\u9057\u7269\u8BD5\u70BC\u5361\u6C60</b>\uFF0C\u7EAF\u62FC\u914D\u961F\u514B\u5236\u4E0E\u8BCD\u7F00\u5E94\u5BF9\uFF01
            </div>
          </div>
          <div class="daily-score-boxes">
            <div class="daily-score-mini"><span>\u6BCF\u65E5 Boss</span><b class="mono">${S.bossBest||0}</b></div>
            <div class="daily-score-mini"><span>\u901F\u901A\u5854(3\u5C42)</span><b class="mono">${S.towerBest||0}</b></div>
            <div class="daily-score-mini total"><span>\u4ECA\u65E5\u603B\u5206</span><b class="mono" style="color:${G.color}">${S.bestTotal||0}</b></div>
          </div>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <span class="muted" style="font-size:12px">\u4ECA\u65E5\u707E\u5384\uFF1A<b>${$.boss.icon} ${A($.boss.shortName)}</b>\uFF08\u514B\u5236\uFF1A${$.boss.counterAffs.map(I=>u.affById[I]?.zh||I).join("/")}\uFF09</span>
          ${$.affixes.map(I=>`<span class="affix-pill" style="--ac:${I.color}" title="${A(I.desc)}">${I.icon} ${A(I.name)}\uFF1A${A(I.desc)}</span>`).join("")}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <span id="dailySquadCountLabel" style="font-size:12.5px;font-weight:700">\u5F53\u65E5\u516C\u5E73\u8BD5\u70BC\u5361\u6C60\uFF08\u70B9\u51FB\u9009\u62E9 5 \u5F20\u51FA\u6218\uFF1A${l.dailySquad.length}/5\uFF09</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="ghost" id="btnDailyAutoPick">\u2728 \u81EA\u52A8\u514B\u5236\u914D\u961F</button>
            <button class="primary" id="btnPlayDailyBoss" ${l.dailySquad.length?"":"disabled"}>\u2694\uFE0F \u6311\u6218\u6BCF\u65E5 Boss${S.bossRewarded?"\uFF08\u51B2\u5206\uFF09":"\uFF08\u9996\u80DC\u5956\uFF09"}</button>
            <button class="gold" id="btnPlayDailyTower" ${l.dailySquad.length?"":"disabled"}>\u{1F5FC} \u6311\u6218 3 \u5C42\u901F\u901A\u5854${S.towerRewarded?"\uFF08\u51B2\u5206\uFF09":"\uFF08\u9996\u901A\u5238\uFF09"}</button>
          </div>
        </div>

        <div class="daily-pool-grid">
          ${$.pool.map(I=>{let X=J.has(I.id),he=I.aff.some(ne=>$.boss.counterAffs.includes(ne));return`
              <button class="daily-pool-card ${X?"selected":""}" style="--rc:${I.color}" data-pick-daily="${I.id}">
                <div style="display:flex;align-items:center;gap:7px;min-width:0">
                  ${pe()?"":`<div class="squad-thumb">${wt(I)}</div>`}
                  <div style="min-width:0;text-align:left">
                    <div style="font-weight:700;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${A(I.zh)}</div>
                    <div class="muted" style="font-size:10px">${I.affZh.join("/")} \xB7 ${I.traitZh}${he?' \xB7 <span style="color:var(--good)">\u514B</span>':""}</div>
                  </div>
                </div>
                <span class="mono" style="font-size:11px;font-weight:700;color:${X?"var(--good)":"var(--text-mute)"}">${X?"\u2713":"\uFF0B"}</span>
              </button>
            `}).join("")}
        </div>
      </div>

      ${se}
      <div class="daily-lb-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
          <div>
            <h3 style="margin:0;font-size:16px">\u{1F4CA} \u4ECA\u65E5\u786E\u5B9A\u6027\u79CD\u5B50\u6392\u884C\u699C\uFF08${A($.dateKey)}\uFF09</h3>
            <div class="muted" style="font-size:11.5px;margin-top:2px">${ue()||_e()?"\u672C\u673A\u591A\u8D26\u53F7\u4E0E 6 \u652F\u56FA\u5B9A\u79CD\u5B50 NPC \u6A21\u62DF\u57FA\u51C6\u5BF9\u7167\u699C\uFF0C\u540C\u65F6\u652F\u6301\u5BFC\u5165\u597D\u53CB EVO2-SCORE- \u6218\u7EE9\u7801 PK\u3002":"\u7EAF\u9759\u6001\u6A21\u5F0F\u8BF4\u660E\uFF1A\u542B 6 \u652F\u56FA\u5B9A\u79CD\u5B50 NPC \u6A21\u62DF\u57FA\u51C6\u961F\u3001\u672C\u673A\u591A\u8D26\u53F7\u4E0E\u5DF2\u91CD\u653E\u9A8C\u771F\u7684\u597D\u53CB\u6218\u7EE9\u7801\u3002"}</div>
          </div>
          <button class="good" id="btnCopyReceipt" ${S.bestTotal>0?"":"disabled"}>\u{1F4CB} \u590D\u5236\u6211\u7684\u6218\u7EE9\u7801</button>
        </div>

        <div class="lb-list">
          <div class="lb-row lb-head">
            <span>#</span><span>\u73A9\u5BB6 / \u9635\u5BB9</span><span>\u6765\u6E90</span><span>Boss</span><span>\u901F\u901A\u5854</span><span>\u603B\u5206</span>
          </div>
          ${q.map(I=>{let X=xa(I.totalScore);return`
              <div class="lb-row ${I.isSelf?"self":I.source==="friend"?"friend":"npc"}">
                <span class="mono" style="font-weight:800">${I.rank<=3?["\u{1F947}","\u{1F948}","\u{1F949}"][I.rank-1]:I.rank}</span>
                <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${A(I.avatar||"\u{1F464}")} <b>${A(I.playerName)}</b>${I.badgeIcon?` <span title="\u4F69\u6234\u5FBD\u7AE0">${I.badgeIcon}</span>`:""}</span>
                <span><span class="lb-tag ${I.isSelf?"self":I.source}">${A(I.tag)}</span></span>
                <span class="mono">${I.bossScore}</span>
                <span class="mono">${I.towerScore}</span>
                <span class="mono" style="font-weight:800;color:${X.color}">${I.totalScore} (${X.grade})</span>
              </div>
            `}).join("")}
        </div>

        ${H()?"":`
          <div class="receipt-bar">
            <input class="form-input" id="inpFriendReceipt" placeholder="\u7C98\u8D34\u597D\u53CB\u7684 EVO2-SCORE- \u6218\u7EE9\u7801\uFF0C\u672C\u5730\u5C06\u91CD\u653E\u9A8C\u8BC1\u5206\u6570\u771F\u4F2A\u540E\u52A0\u5165\u699C\u5355\u2026">
            <button class="primary" id="btnImportReceipt" style="flex-shrink:0">\u9A8C\u5206\u5BFC\u5165 PK</button>
          </div>
        `}
      </div>
      ${(S.bestTotal||0)>0?_n({compact:!1}):""}
    `}else if(l.trialsSub==="ranks")!l.rankCache[l.rankBoard]&&!l.rankLoading&&Xs(l.rankBoard,{force:!1}),m=Ic();else{let $=u.getBadgeMilestonesStatus();m=`
      <div class="badge-ms-bar">
        <div style="font-weight:800;font-size:14px">\u{1F396}\uFE0F \u5FBD\u7AE0\u6536\u96C6\u91CC\u7A0B\u7891\uFF08\u5DF2\u89E3\u9501 ${f} / ${h.length}\uFF09</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          ${$.map(S=>`
            <div class="badge-ms-chip ${S.claimed?"claimed":S.claimable?"claimable":""}">
              <span><b>${S.count} \u679A</b> \xB7 ${A(S.label)}</span>
              ${S.claimable?`<button class="gold" data-claim-badge-ms="${S.count}" style="padding:3px 9px;font-size:11px">\u9886\u53D6</button>`:`<span class="mono muted" style="font-size:11px">${S.claimed?"\u5DF2\u9886":S.progress}</span>`}
            </div>
          `).join("")}
        </div>
      </div>
      <div class="badges-grid">
        ${h.map(S=>`
          <div class="badge-card ${S.unlocked?"unlocked":""} ${S.equipped?"equipped":""}" style="--bc:${S.color}">
            <div style="display:flex;align-items:center;gap:10px">
              <div class="badge-card-icon">${S.unlocked?S.icon:"\u{1F512}"}</div>
              <div style="min-width:0">
                <div style="font-weight:800;font-size:14px">${A(S.name)}${S.equipped?' <span class="badge new">\u4F69\u6234\u4E2D</span>':""}</div>
                <div class="muted" style="font-size:11.5px;margin-top:2px">${A(S.desc)}</div>
              </div>
            </div>
            <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;gap:6px">
              <span class="muted" style="font-size:11px">\u79F0\u53F7\uFF1A<b>${A(S.title)}</b></span>
              ${S.unlocked?`<button class="${S.equipped?"ghost":"primary"}" data-equip-badge="${S.equipped?"":S.id}" style="padding:4px 10px;font-size:11.5px">${S.equipped?"\u53D6\u6D88\u4F69\u6234":"\u4F69\u6234\u5230\u9876\u680F"}</button>`:'<span class="badge">\u672A\u89E3\u9501</span>'}
            </div>
          </div>
        `).join("")}
      </div>
    `}s.innerHTML=`
    <div class="panel-header">
      <div>
        <h2>\u2604\uFE0F \u6F14\u5316\u8BD5\u70BC</h2>
        <div class="panel-sub">\u6C38\u4E45\u57FA\u56E0\u9057\u7269 ${t.size}/${Ga.length} \xB7 \u8BF1\u53D8\u5242\u5E93\u5B58 ${u.getTotalMutagens()} \xB7 \u6700\u9AD8\u722C\u5854\u7B2C ${u.state.bestTowerFloor||0}/10 \u5C42 \xB7 \u6210\u5C31\u5FBD\u7AE0 ${f}/12</div>
      </div>
    <div class="trials-top-controls">
      <div class="pill-group" id="trialsSubGroup">
        <button class="pill ${l.trialsSub==="boss"?"active":""}" data-trials-sub="boss">\u2604\uFE0F \u5927\u706D\u7EDD (${u.state.clearedBosses.length}/${ut.length})</button>
        <button class="pill ${l.trialsSub==="tower"?"active":""}" data-trials-sub="tower">\u{1F5FC} \u8089\u9E3D\u722C\u5854</button>
        <button class="pill ${l.trialsSub==="daily"?"active":""}" data-trials-sub="daily">\u{1F3C6} \u6BCF\u65E5\u6311\u6218 & \u699C</button>
        <button class="pill ${l.trialsSub==="ranks"?"active":""}" data-trials-sub="ranks">\u{1F3C5} \u5168\u670D\u603B\u699C</button>
        <button class="pill ${l.trialsSub==="badges"?"active":""}" data-trials-sub="badges">\u{1F396}\uFE0F \u5FBD\u7AE0 (${f}/12)</button>
      </div>
      ${sn()}
    </div>
    </div>

    ${g?n:""}
    ${g?p:""}
    ${m}
  `,rn(s),Zt(document.getElementById("trialsSubGroup"),e),$n(s),s.querySelectorAll("[data-trials-sub]").forEach($=>{$.onclick=()=>{E.click(),l.trialsSub=$.dataset.trialsSub,l.trialsSub==="ranks"&&Xs(l.rankBoard,{force:!1}),ge()}}),s.querySelectorAll("[data-rank-board]").forEach($=>{$.onclick=()=>{E.click(),l.rankBoard=$.dataset.rankBoard,Xs(l.rankBoard,{force:!1}),ge()}});let y=document.getElementById("btnSyncGlobalRanks");y&&(y.onclick=async()=>{E.click(),l.rankLoading=!0,ge();try{if(ue()&&!Z?.isCloudLoggedIn()){l.rankLoading=!1,Le("login");return}let $=await ls(!0);await Xs(l.rankBoard,{force:!0}),$?.ok&&$.submitted>0?B(re()==="en"?`Synced ${$.submitted} global leaderboard(s)!`:`\u5DF2\u540C\u6B65 ${$.submitted} \u4E2A\u5168\u670D\u6392\u884C\u699C\u6218\u7EE9\uFF01`,"good"):$?.offline?B(re()==="en"?"Global sync requires the live site.":"\u672C\u5730\u9884\u89C8\u6682\u672A\u8FDE\u63A5\u5168\u670D\u699C\u5355\u3002","warn"):!$?.tampered&&u.getGlobalRankProfile().discovered===0&&B(re()==="en"?"Open your first pack to qualify for leaderboards!":"\u5148\u5F00\u7B2C 1 \u4E2A\u5361\u5305\u5373\u53EF\u4E0A\u699C\uFF01","warn")}catch{l.rankLoading=!1}l.tab==="trials"&&l.trialsSub==="ranks"&&ge()});let k=document.getElementById("btnAutoSquad");k&&(k.onclick=()=>{try{u.autoBuildSquad(),H()&&cs(),E.click(),B("\u5DF2\u81EA\u52A8\u7EC4\u5EFA\u6700\u4F18\u6218\u529B\u8BD5\u70BC\u5C0F\u961F","good"),ge()}catch($){B($.message,"warn")}});let w=document.getElementById("btnEditSquad");w&&(w.onclick=()=>en());let _=document.getElementById("btnClearSquad");_&&(_.onclick=()=>{try{u.setSquad([]),H()&&cs(),E.click(),ge()}catch($){B($.message,"warn")}}),s.querySelectorAll("[data-open-squad-picker]").forEach($=>{$.onclick=()=>en()}),s.querySelectorAll("[data-remove-squad]").forEach($=>{$.onclick=()=>{let S=$.dataset.removeSquad,L=u.state.squad.filter(q=>q!==S);try{u.setSquad(L),H()&&cs(),E.click(),ge()}catch(q){B(q.message,"warn")}}}),s.querySelectorAll("[data-counter-boss]").forEach($=>{$.onclick=()=>{let S=Lt[$.dataset.counterBoss];if(S)try{u.autoBuildSquad(S.counterAffs),H()&&cs(),E.click(),B(`\u5DF2\u9488\u5BF9\u300C${S.name}\u300D\u81EA\u52A8\u914D\u7F6E\u514B\u5236\u8C31\u7CFB\u5C0F\u961F`,"good"),ge()}catch(L){B(L.message,"warn")}}}),s.querySelectorAll("[data-fight-boss]").forEach($=>{$.onclick=()=>ce($,async()=>{let S=$.dataset.fightBoss,L=Lt[S];try{let q;if(H()){ei(`${L?.icon||"\u2694\uFE0F"} ${L?.name||"\u5927\u706D\u7EDD Boss"}`);let G=await Ye({op:"challenge_boss",bossId:S}),J=G.rewards?{...G.rewards}:null;J?.relic?.id&&(J.relic=ta[J.relic.id]||J.relic),q={...G,boss:Lt[G.bossId]||L,rewards:J}}else q=u.challengeExtinctionBoss(S);ze("trial_battle",{mode:"boss",won:!!q.battle?.won}),Qs(q.newBadges),ti({title:`${q.boss.icon} ${q.boss.name}`,enemyName:q.boss.name,battle:q.battle,rewards:q.rewards,isTower:!1}),ge(),U()}catch(q){H()&&document.getElementById("detailOverlay")?.classList.add("hidden"),B(q.message,"warn")}})});let z=document.getElementById("btnStartTower");z&&(z.onclick=$=>ce($.currentTarget,async()=>{try{H()?await Ye({op:"tower_start",abyss:!1}):u.startTowerRun(null,{abyss:!1}),E.click(),ge(),U()}catch(S){B(S.message,"warn")}}));let P=document.getElementById("btnSweepTower");P&&(P.onclick=$=>ce($.currentTarget,async()=>{try{if(!H()){B("\u626B\u8361\u9700\u8981\u767B\u5F55\u4E91\u8D26\u53F7\u6267\u884C\u6743\u5A01\u7ED3\u7B97","warn");return}let S=await Ye({op:"tower_sweep"});E.milestone(),B(`\u26A1 \u5DF2\u626B\u8361 ${S.sweepFloors?.length||0} \u5C42\uFF1A${Fe(S.res||{})}`,"good"),ge(),U({full:!0})}catch(S){B(S.message,"warn")}}));let x=document.getElementById("btnStartAbyss");x&&(x.onclick=$=>ce($.currentTarget,async()=>{try{H()?await Ye({op:"tower_start",abyss:!0}):u.startTowerRun(null,{abyss:!0}),E.click(),ge(),U()}catch(S){B(S.message,"warn")}}));let v=document.getElementById("btnRestartTower");v&&(v.onclick=$=>ce($.currentTarget,async()=>{try{H()?await Ye({op:"tower_start",abyss:!!u.state.tower?.isAbyss}):u.startTowerRun(),E.click(),ge(),U()}catch(S){B(S.message,"warn")}}));let b=document.getElementById("btnCloseTowerSummary");b&&(b.onclick=$=>ce($.currentTarget,async()=>{try{H()?await Ye({op:"tower_abandon"}):u.abandonTowerRun(),E.click(),ge(),U()}catch(S){B(S.message,"warn")}}));let C=document.getElementById("btnAbandonTower");C&&(C.onclick=$=>ce($.currentTarget,async()=>{try{let S=H()?await Ye({op:"tower_abandon"}):u.abandonTowerRun();E.click(),B(`\u5DF2\u64A4\u79BB\u722C\u5854\uFF0C\u5171\u901A\u5173 ${S.clearedFloors} \u5C42\uFF08\u5956\u52B1\u5DF2\u5168\u90E8\u4FDD\u7559\uFF09`,"gold"),ge(),U()}catch(S){B(S.message,"warn")}}));let M=document.getElementById("btnFightTowerFloor");M&&(M.onclick=$=>ce($.currentTarget,async()=>{try{let S;if(H()){let L=u.state.tower?.floor||1;ei(`\u{1F5FC} \u8FCE\u6218\u7B2C ${L} \u5C42`);let q=await Ye({op:"tower_fight"}),G=q.rewards?{...q.rewards,bonusCards:(q.rewards.bonusCards||[]).map(J=>({...J,card:J.card||u.cardById[J.cardId]})).filter(J=>J.card)}:null;S={...q,rewards:G}}else S=u.fightTowerFloor();ze("trial_battle",{mode:S.enemy?.isAbyss?"abyss":"tower",won:!!S.battle?.won}),Qs(S.newBadges),ti({title:`\u{1F5FC} ${S.enemy.name}`,enemyName:S.enemy.shortName||S.enemy.name,battle:S.battle,rewards:S.rewards,isTower:!0,towerChoicesPending:!!S.pendingChoices?.length}),ge(),U()}catch(S){H()&&document.getElementById("detailOverlay")?.classList.add("hidden"),B(S.message,"warn")}}));let R=document.getElementById("btnRerollTowerBuff");R&&(R.onclick=$=>ce($.currentTarget,async()=>{try{let S=H()?await Ye({op:"tower_reroll"}):u.rerollTowerBuffChoices();E.click(),B(`\u5DF2\u5237\u65B0\u7A81\u53D8\u5019\u9009\uFF08\u5269\u4F59 ${S.rerollsLeft} \u6B21\uFF09`,""),ge()}catch(S){B(S.message,"warn")}})),s.querySelectorAll("[data-pick-buff]").forEach($=>{$.onclick=()=>ce($,async()=>{try{let S=$.dataset.pickBuff,L=H()?await Ye({op:"tower_buff",buffId:S}):u.chooseTowerBuff(S);E.milestone(),B(`\u5DF2\u9009\u62E9\u7A81\u53D8\u300C${L.buff.name}\u300D\uFF01`,"good"),ge(),U()}catch(S){B(S.message,"warn")}})}),s.querySelectorAll("[data-pick-daily]").forEach($=>{$.onclick=()=>{let S=$.dataset.pickDaily,L=l.dailySquad.indexOf(S);if(L>=0){l.dailySquad.splice(L,1),$.classList.remove("selected");let oe=$.querySelector(":scope > span.mono");oe&&(oe.textContent="\uFF0B",oe.style.color="var(--text-mute)")}else if(l.dailySquad.length<ke){l.dailySquad.push(S),$.classList.add("selected");let oe=$.querySelector(":scope > span.mono");oe&&(oe.textContent="\u2713",oe.style.color="var(--good)")}else{B(`\u6BCF\u65E5\u5C0F\u961F\u6700\u591A\u7F16\u5165 ${ke} \u5F20\u5361\u724C`,"warn");return}let q=document.getElementById("dailySquadCountLabel");q&&be(q,fe(`\u5F53\u65E5\u516C\u5E73\u8BD5\u70BC\u5361\u6C60\uFF08\u70B9\u51FB\u9009\u62E9 5 \u5F20\u51FA\u6218\uFF1A${l.dailySquad.length}/5\uFF09`));let G=l.dailySquad.length===0,J=document.getElementById("btnPlayDailyBoss"),ae=document.getElementById("btnPlayDailyTower");J&&J.disabled!==G&&(J.disabled=G),ae&&ae.disabled!==G&&(ae.disabled=G)}});let F=document.getElementById("btnDailyAutoPick");F&&(F.onclick=()=>{let{challenge:$}=u.getDailyChallengeStatus(),S=$.pool.filter(q=>q.aff.some(G=>$.boss.counterAffs.includes(G))),L=$.pool.filter(q=>!S.includes(q));l.dailySquad=[...S,...L].slice(0,ke).map(q=>q.id),E.click(),ge()});let T=document.getElementById("btnRefreshGlobalBoard");T&&(T.onclick=()=>{E.click();let{challenge:$}=u.getDailyChallengeStatus();Js($.dateKey)});let V=async()=>{let{challenge:$,record:S}=u.getDailyChallengeStatus();if(H()){S&&(S.bestTotal||0)>0&&await Js($.dateKey);return}if(!_e()||!S||(S.bestTotal||0)<=0)return;let L=S.bossSquad?.length?S.bossSquad:l.dailySquad||[],q=S.towerSquad?.length?S.towerSquad:l.dailySquad||[],G=u.state.equippedBadge&&je[u.state.equippedBadge]?.icon||"",J=At();await jt(J.playerName);let ae=await zo({dateKey:$.dateKey,bossSquad:S.bossBest>0?L:[],towerSquad:S.towerBest>0?q:[],bossScore:S.bossBest||0,towerScore:S.towerBest||0,grade:xa(S.bestTotal||0).grade,badge:G,avatar:J.avatar||"\u{1F464}"});ae.ok&&(B(`\u{1F310} \u5DF2\u901A\u8FC7\u670D\u52A1\u7AEF\u91CD\u653E\u9A8C\u5206\uFF0C\u5168\u670D\u6392\u540D #${ae.rank??"-"}\uFF08${ae.best} \u5206\uFF09`,"good"),Js($.dateKey))},O=document.getElementById("btnPlayDailyBoss");O&&(O.onclick=$=>ce($.currentTarget,async()=>{try{H()&&ei("\u{1F3C6} \u6311\u6218\u6BCF\u65E5 Boss");let S=H()?await Jo({op:"daily_boss",squadIds:[...l.dailySquad]}):u.playDailyBoss(l.dailySquad,At());ze("trial_battle",{mode:"daily_boss",won:!!S.battle?.won}),Qs(S.newBadges),ti({title:`\u{1F3C6} ${S.challenge.boss.name}\uFF08\u5F97\u5206 ${S.score}\uFF09`,enemyName:S.challenge.boss.shortName,battle:S.battle,rewards:S.rewards,isTower:!1,scoreSummary:`\u6BCF\u65E5 Boss \u5F97\u5206\uFF1A${S.score}\uFF08${xa(S.score).grade}\uFF09`}),V(),H()||Ee(!0),ge(),U()}catch(S){H()&&document.getElementById("detailOverlay")?.classList.add("hidden"),B(S.message,"warn")}}));let ee=document.getElementById("btnPlayDailyTower");ee&&(ee.onclick=$=>ce($.currentTarget,async()=>{try{H()&&ei("\u{1F5FC} \u6BCF\u65E5 3 \u5C42\u901F\u901A\u5854");let S=H()?await Jo({op:"daily_tower",squadIds:[...l.dailySquad]}):u.playDailyTower(l.dailySquad,At());ze("trial_battle",{mode:"daily_tower",won:!!S.wonAll}),Qs(S.newBadges);let L=S.floorResults[S.floorResults.length-1],q=[];for(let G of S.floorResults){q.push({round:`F${G.enemy.floor}`,text:`=== ${G.enemy.name}\uFF08\u5C42\u5206 ${G.floorScore}\uFF09===`,tone:"info",teamHpPct:100,enemyHpPct:100});for(let J of G.battle.log)q.push(J)}ti({title:`\u{1F5FC} \u6BCF\u65E5\u901F\u901A\u5854\uFF08${S.clearedFloors}/3 \u5C42 \xB7 \u5F97\u5206 ${S.score}\uFF09`,enemyName:L?.enemy?.shortName||"\u6BCF\u65E5\u901F\u901A\u5854",battle:{won:S.wonAll,log:q},rewards:S.rewards,isTower:!1,scoreSummary:`\u901F\u901A\u5854\u6298\u7B97\u5F97\u5206\uFF1A${S.score}\uFF08\u5DF2\u901A\u5173 ${S.clearedFloors}/3 \u5C42\uFF09`}),V(),H()||Ee(!0),ge(),U()}catch(S){H()&&document.getElementById("detailOverlay")?.classList.add("hidden"),B(S.message,"warn")}}));let D=document.getElementById("btnCopyReceipt");D&&(D.onclick=async()=>{try{let $=u.getMyDailyReceipt(At());try{await navigator.clipboard.writeText($),B("EVO2-SCORE- \u6218\u7EE9\u7801\u5DF2\u590D\u5236\uFF01\u53D1\u7ED9\u597D\u53CB\u5373\u53EF\u91CD\u653E\u9A8C\u5206 PK","good")}catch{prompt("\u590D\u5236\u4F60\u7684\u6BCF\u65E5\u6218\u7EE9\u7801\uFF1A",$)}}catch($){B($.message,"warn")}});let j=document.getElementById("btnImportReceipt");j&&(j.onclick=()=>{let $=document.getElementById("inpFriendReceipt")?.value||"";try{let S=u.importFriendScoreReceipt($);E.milestone(),B(`\u9A8C\u5206\u901A\u8FC7\uFF01\u5DF2\u5BFC\u5165\u300C${S.playerName}\u300D\u6218\u7EE9\uFF08\u603B\u5206 ${S.totalScore}\uFF09`,"good"),ge()}catch(S){B(S.message,"warn")}}),s.querySelectorAll("[data-equip-badge]").forEach($=>{$.onclick=()=>{let S=$.dataset.equipBadge||null,L=u.state.equippedBadge||null;try{let q=u.equipBadge(S);E.click(),Pe(),B(q?`\u5DF2\u5728\u9876\u680F\u4F69\u6234\u5FBD\u7AE0\u300C${q.icon} ${q.title}\u300D`:"\u5DF2\u53D6\u6D88\u4F69\u6234\u5FBD\u7AE0","good"),ge(),H()&&Ye({op:"equip_badge",badgeId:S}).catch(G=>{u&&(u.state.equippedBadge=L),Pe(),l.tab==="trials"&&ge(),B(G.message,"warn")})}catch(q){B(q.message,"warn")}}}),s.querySelectorAll("[data-claim-badge-ms]").forEach($=>{$.onclick=()=>ce($,async()=>{try{let S;if(H()){let L=Number($.dataset.claimBadgeMs),q=await Ye({op:"claim_badge_tier",count:L}),G=Ua.find(J=>J.count===(q?.def?.count??L));S={...q?.def||{},label:G?.label||q?.def?.label||`${L} \u679A`}}else S=u.claimBadgeMilestone($.dataset.claimBadgeMs);E.milestone(),B(`\u5DF2\u9886\u53D6\u5FBD\u7AE0\u91CC\u7A0B\u7891\u5956\u52B1\uFF1A${S.label}`,"gold"),ge(),U()}catch(S){B(S.message,"warn")}})})}function en(){let s=document.getElementById("detailOverlay"),e=document.getElementById("detailModal");e.className="picker-modal",e.style.maxWidth="",e.style.width="";let t=[...u.state.squad||[]],a=()=>{let i=u.data.cards.filter(r=>u.getTotalCopies(r.id)>0).map(r=>({card:r,st:sa(r,u)})).sort((r,c)=>c.st.power-r.st.power);e.innerHTML=`
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
        <div>
          <h3 style="margin:0">\u7F16\u7EC4\u8BD5\u70BC\u5C0F\u961F\uFF08${t.length}/${ke}\uFF09</h3>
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
        ${i.length?i.map(({card:r,st:c})=>`
            <button class="picker-item ${t.includes(r.id)?"selected":""}" style="--rc:${r.color}" data-pick-sq="${r.id}">
              <div style="display:flex;align-items:center;gap:8px;min-width:0">
                ${pe()?"":`<div class="picker-thumb">${wt(r)}</div>`}
                <div style="min-width:0">
                  <div style="font-weight:700;font-size:13px">${A(r.zh)} <span class="badge rarity" style="--rc:${r.color}">${r.rarity}</span></div>
                  <div class="muted" style="font-size:11px">${r.affZh.join("/")} \xB7 ${c.roleTag} \xB7 \u2764${c.hp} \u2694${c.atk}</div>
                </div>
              </div>
              <span class="mono" style="font-size:11px;color:var(--gold);flex-shrink:0">${c.power}</span>
            </button>
          `).join(""):'<div class="muted">\u5C1A\u672A\u6301\u6709\u4EFB\u4F55\u5361\u724C\uFF0C\u5148\u53BB\u5F00\u514D\u8D39\u5361\u5305\u5427\uFF01</div>'}
      </div>
    `,document.getElementById("btnClosePicker").onclick=()=>s.classList.add("hidden"),document.getElementById("btnPickerClearSquad").onclick=()=>{t.length=0,a()},document.getElementById("btnPickerAutoSquad").onclick=()=>{let r=u.autoBuildSquad();t.length=0,t.push(...r),a()},document.getElementById("btnSaveSquad").onclick=()=>{try{u.setSquad(t),H()&&cs(),E.click(),s.classList.add("hidden"),ge()}catch(r){B(r.message,"warn")}},e.querySelectorAll("[data-pick-sq]").forEach(r=>{r.onclick=()=>{let c=r.dataset.pickSq,o=t.indexOf(c);o>=0?t.splice(o,1):t.length<ke?t.push(c):B(`\u5C0F\u961F\u6700\u591A\u7F16\u5165 ${ke} \u5F20\u5361\u724C`,"warn"),a()}})};a(),s.classList.remove("hidden")}function ei(s){ct();let e=document.getElementById("detailOverlay"),t=document.getElementById("detailModal");if(!e||!t)return;t.className="battle-modal",t.style.maxWidth="",t.style.width="",t.innerHTML=`
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
      <h3 style="margin:0">${A(s)}</h3>
      <button class="ghost" id="btnCloseBattleLoading">\u2715</button>
    </div>
    <div style="padding:46px 16px;text-align:center">
      <div class="btn-busy" style="display:inline-block;padding:10px 18px;font-weight:700;border-radius:10px;border:1px solid var(--border)">\u2694\uFE0F \u6B63\u5728\u63A5\u5165\u670D\u52A1\u7AEF\u6F14\u7B97\u6218\u62A5\u2026</div>
    </div>
  `;let a=document.getElementById("btnCloseBattleLoading");a&&(a.onclick=()=>e.classList.add("hidden")),e.classList.remove("hidden")}function _n({compact:s=!1}={}){let e=re()==="en",t=!1;try{t=localStorage.getItem("evo_remind_email_daily_v1")==="1"}catch{}let a=e?"Come Back Tomorrow \xB7 Daily Reminders":"\u660E\u5929\u518D\u6765 \xB7 \u5F00\u542F\u6BCF\u65E5\u63D0\u9192",i=e?"Claim free Primordial Soup packs, collect offline resources, and play today's 12-card Stage 4 fair trial (rotates daily at UTC+8).":"\u6BCF\u5929\u53EF\u9886\u514D\u8D39\u539F\u59CB\u6C64\u5361\u5305\u3001\u6536\u96C6\u79BB\u7EBF\u4EA7\u51FA\uFF0C\u5E76\u6311\u6218\u5F53\u65E5 12 \u5361 S4 \u516C\u5E73\u8BD5\u70BC\uFF08UTC+8 \u6BCF\u65E5\u5207\u6362\u79CD\u5B50\uFF09\u3002",r=e?"\u{1F514} Remind Me":"\u{1F514} \u63D0\u9192\u6211",c=e?"\u{1F4F2} Add to Home Screen":"\u{1F4F2} \u88C5\u5230\u4E3B\u5C4F\u5E55",o=e?"\u{1F4F1} iPhone / iPad: tap Share \u2192 Add to Home Screen, then open CardEvo from your home screen to enable push alerts.":"\u{1F4F1} iPhone / iPad\uFF1A\u70B9\u51FB\u6D4F\u89C8\u5668\u5206\u4EAB\u6309\u94AE \u2192\u300C\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55\u300D\uFF0C\u4ECE\u684C\u9762\u6253\u5F00\u5373\u53EF\u63A5\u6536\u6BCF\u65E5\u63A8\u9001\u3002",n=e?"Enter email for daily & update alerts\u2026":"\u8F93\u5165\u90AE\u7BB1\u63A5\u6536\u6BCF\u65E5\u8BD5\u70BC\u4E0E\u66F4\u65B0\u63D0\u9192\u2026",d=e?"Email Me":"\u90AE\u7BB1\u63D0\u9192\u6211",p=e?t?"\u2713 Email Set":"\u2709\uFE0F Email Alerts":t?"\u2713 \u5DF2\u8BA2\u9605\u90AE\u7BB1":"\u2709\uFE0F \u90AE\u7BB1\u63D0\u9192",m=e?"\u2713 Confirmation email sent! Check your inbox to confirm (one-click unsubscribe anytime).":"\u2713 \u786E\u8BA4\u90AE\u4EF6\u5DF2\u53D1\u51FA\uFF0C\u8BF7\u6253\u5F00\u90AE\u7BB1\u70B9\u51FB\u786E\u8BA4\u94FE\u63A5\u5B8C\u6210\u8BA2\u9605\uFF08\u968F\u65F6\u4E00\u952E\u9000\u8BA2\uFF09\u3002";return`
    <div class="result-remind-card ${s?"compact":""}" data-remind-card data-no-i18n="1">
      <div class="result-remind-head">
        <div class="result-remind-meta">
          <div class="result-remind-title">${A(a)}</div>
          ${s?"":`<div class="muted result-remind-desc">${A(i)}</div>`}
        </div>
        <div class="result-remind-actions">
          <button type="button" class="pill" data-remind-push aria-pressed="false" hidden>${A(r)}</button>
          <button type="button" class="pill" data-remind-install hidden>${A(c)}</button>
          ${s?`<button type="button" class="pill ${t?"active":""}" data-remind-email-toggle>${A(p)}</button>`:""}
        </div>
      </div>
      <div class="result-remind-ios" data-remind-ios hidden>${A(o)}</div>
      <form class="result-remind-form" data-remind-email-form ${s?"hidden":""}>
        <input type="email" name="email" required placeholder="${A(n)}" autocomplete="email">
        <button type="submit" class="primary">${A(d)}</button>
      </form>
      <p class="result-remind-msg" data-remind-msg ${t&&!s?"":"hidden"}>${t&&!s?A(m):""}</p>
    </div>
