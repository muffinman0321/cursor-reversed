function j$w(t) {
  const e = rsc(147),
    {
      legacyScrollGutter: n,
      hostThemeType: i
    } = t,
    r = Qe(ts),
    s = Qe(oc),
    o = Qe(Fv),
    a = Qe(Y_),
    l = Qe($r),
    c = Qe(Ni),
    u = Qe(LG),
    {
      authId: d,
      membershipType: h,
      subscriptionStatus: p
    } = $7w(),
    f = L7w(h),
    g = D7w(d, h, p),
    _ = U7w(d, h, p),
    b = F7w(d),
    y = B7w(d);
  let S, k;
  e[0] !== b.error || e[1] !== c ? (S = () => {
    b.error !== null && c.error("[PlanUsageConfig] Failed to fetch hard limit", b.error);
  }, k = [b.error, c], e[0] = b.error, e[1] = c, e[2] = S, e[3] = k) : (S = e[2], k = e[3]), O$w(S, k);
  const w = DR("auto_spillover_ui_config", "autoTitle");
  let T;
  e[4] !== w ? (T = yNo(w), e[4] = w, e[5] = T) : T = e[5];
  const I = T,
    A = DR("auto_spillover_ui_config", "autoDescription");
  let P;
  e[6] !== A ? (P = XJy(A), e[6] = A, e[7] = P) : P = e[7];
  const M = P,
    N = DR("auto_spillover_ui_config", "apiTitle");
  let O;
  e[8] !== N ? (O = SNo(N), e[8] = N, e[9] = O) : O = e[9];
  const U = O,
    j = DR("auto_spillover_ui_config", "apiDescription"),
    $ = DR("auto_spillover_ui_config", "autoBeyondLimitDescription");
  let H;
  e[10] !== $ ? (H = QJy($), e[10] = $, e[11] = H) : H = e[11];
  const W = H,
    [z, K] = zDs(!1),
    G = b.data ?? (b.isError ? ANv : void 0),
    [Y, Q] = zDs(null),
    [X, ee] = zDs("disabled"),
    [te, ie] = zDs("");
  G !== void 0 && !B$w(Y, d, G) && (Q({
    authId: d,
    hardLimit: G.hardLimit,
    inputValue: G.inputValue
  }), ee(zws(G.hardLimit)), ie(G.inputValue));
  const re = h === Ur.FREE,
    se = !re,
    oe = p === "trialing" || h === Ur.FREE_TRIAL;
  let le;
  e[12] !== h || e[13] !== p ? (le = j4l({
    membershipType: h,
    subscriptionStatus: p
  }), e[12] = h, e[13] = p, e[14] = le) : le = e[14];
  const ce = le,
    ae = h === Ur.ENTERPRISE,
    de = h === Ur.ENTERPRISE && f.isEnterprise,
    ue = g.planInfo?.isMerged === !0 && !de;
  let pe, me, fe, be, ge, _e, Ee, ye;
  if (e[15] !== h || e[16] !== ue || e[17] !== f.hideUsageDollarAmounts || e[18] !== f.isEnterprise || e[19] !== p || e[20] !== g.nextUpgrade || e[21] !== g.planInfo || e[22] !== g.planUsage) {
    _e = g.planInfo !== null ? {
      planName: g.planInfo.planName,
      includedAmount: g.planInfo.includedAmount,
      price: f.hideUsageDollarAmounts ? "" : g.planInfo.price ?? "",
      billingCycleEnd: g.planInfo.billingCycleEnd,
      includedUsagePeriod: g.planInfo.includedUsagePeriod,
      includedUsageResetsAt: g.planInfo.includedUsageResetsAt
    } : X40({
      membershipType: h,
      subscriptionStatus: p,
      isEnterprise: f.isEnterprise
    });
    let Gt;
    if (e[31] !== h || e[32] !== ue || e[33] !== g.nextUpgrade) {
      const Tn = q40(g.nextUpgrade, h);
      Gt = ue ? z40(Tn) : Tn, e[31] = h, e[32] = ue, e[33] = g.nextUpgrade, e[34] = Gt;
    } else Gt = e[34];
    ge = Gt, Ee = g.planUsage;
    const jt = Ee?.totalPercentUsed;
    let Ft;
    e[35] !== jt ? (Ft = U4l(jt), e[35] = jt, e[36] = Ft) : Ft = e[36], be = Ft;
    const Wt = Ee?.autoPercentUsed;
    let nn;
    e[37] !== Wt ? (nn = U4l(Wt), e[37] = Wt, e[38] = nn) : nn = e[38], me = nn;
    const tn = Ee?.apiPercentUsed;
    let gn;
    e[39] !== tn ? (gn = U4l(tn), e[39] = tn, e[40] = gn) : gn = e[40], pe = gn, fe = Ee !== null && (Ee.totalPercentUsed !== void 0 || Ee.autoPercentUsed !== void 0 || Ee.apiPercentUsed !== void 0), ye = H40(_e, Ee?.billingCycleEnd), e[15] = h, e[16] = ue, e[17] = f.hideUsageDollarAmounts, e[18] = f.isEnterprise, e[19] = p, e[20] = g.nextUpgrade, e[21] = g.planInfo, e[22] = g.planUsage, e[23] = pe, e[24] = me, e[25] = fe, e[26] = be, e[27] = ge, e[28] = _e, e[29] = Ee, e[30] = ye;
  } else pe = e[23], me = e[24], fe = e[25], be = e[26], ge = e[27], _e = e[28], Ee = e[29], ye = e[30];
  const Te = ye,
    Ce = g.spendLimitUsage,
    De = Ce?.used ?? 0,
    Re = Ce === null || Ce.limit === 0 ? 0 : Math.min(Ce.percentage, 100),
    Me = G?.hardLimit ?? null;
  let Fe;
  e[41] !== Me ? (Fe = zws(Me), e[41] = Me, e[42] = Fe) : Fe = e[42];
  const we = Fe;
  let $e;
  e[43] !== r || e[44] !== a || e[45] !== u ? ($e = Gt => {
    if (K(!0), Gt.kind === "dashboardAction") {
      u.runUpgradeHandOff(Gt.dashboardAction).finally(() => K(!1));
      return;
    }
    nXt(Gt.tier, {
      cursorAuthenticationService: r,
      uiOverlayService: a
    }, jt => void r.pay(jt, !1)).finally(() => K(!1));
  }, e[43] = r, e[44] = a, e[45] = u, e[46] = $e) : $e = e[46];
  const Le = $e;
  let qe;
  e[47] !== h || e[48] !== p ? (qe = Z40({
    membershipType: h,
    subscriptionStatus: p,
    shouldGetTrialFromGates: BOv
  }), e[47] = h, e[48] = p, e[49] = qe) : qe = e[49];
  const Ue = qe;
  let Pe;
  e[50] !== r || e[51] !== Le || e[52] !== Ue ? (Pe = () => {
    if (Ue !== null) {
      if (Ue.allowTrial) {
        r.pay(Ue.tier, !0);
        return;
      }
      Le({
        kind: "checkout",
        tier: Ue.tier
      });
    }
  }, e[50] = r, e[51] = Le, e[52] = Ue, e[53] = Pe) : Pe = e[53];
  const Oe = Pe;
  let Je;
  e[54] !== h ? (Je = J40(h), e[54] = h, e[55] = Je) : Je = e[55];
  const it = Je;
  let rt;
  e[56] !== Le || e[57] !== it.tier ? (rt = () => {
    Le({
      kind: "checkout",
      tier: it.tier
    });
  }, e[56] = Le, e[57] = it.tier, e[58] = rt) : rt = e[58];
  const Ke = rt;
  let nt;
  e[59] !== h ? (nt = GFe(h), e[59] = h, e[60] = nt) : nt = e[60];
  const ze = nt,
    ct = ze && ge?.handOff.kind === "dashboardAction" ? ge.handOff : void 0;
  let ht;
  e[61] !== o || e[62] !== Le || e[63] !== ze || e[64] !== s || e[65] !== ue || e[66] !== ct || e[67] !== u ? (ht = () => {
    if (ue) {
      u.openUnifiedPlanPicker();
      return;
    }
    if (ct !== void 0) {
      Le(ct);
      return;
    }
    const Gt = ze ? FOv : OOv;
    s.open(`${o.getWebsiteUrl()}${Gt}`, {
      allowContributedOpeners: !0,
      fromUserGesture: !0
    });
  }, e[61] = o, e[62] = Le, e[63] = ze, e[64] = s, e[65] = ue, e[66] = ct, e[67] = u, e[68] = ht) : ht = e[68];
  const xe = ht;
  let lt;
  e[69] === Symbol.for("react.memo_cache_sentinel") ? (lt = Gt => {
    ee(Gt), ie(jt => Gt === "fixed" ? jt === "" || jt === "0" ? "50" : jt : "");
  }, e[69] = lt) : lt = e[69];
  const He = lt;
  let Ne;
  e[70] !== r || e[71] !== ae || e[72] !== te || e[73] !== X || e[74] !== c || e[75] !== l || e[76] !== y ? (Ne = () => {
    ae || y.mutate({
      mode: X,
      inputValue: te
    }, {
      onSuccess: Gt => {
        if (!Gt.ok) {
          "errorMessage" in Gt && l.error(Gt.errorMessage);
          return;
        }
        r.getCurrentAuthId() === Gt.authId && l.info("On-demand limit saved successfully");
      },
      onError: Gt => {
        c.error("[PlanUsageConfig] Failed to save hard limit", Gt), l.error(O7w(Gt));
      }
    });
  }, e[70] = r, e[71] = ae, e[72] = te, e[73] = X, e[74] = c, e[75] = l, e[76] = y, e[77] = Ne) : Ne = e[77];
  const tt = Ne,
    ot = ue ? U$w : COv,
    gt = _.data?.daysRemainingOnTrial;
  let pt;
  e[78] !== xe || e[79] !== Ke || e[80] !== Le || e[81] !== fe || e[82] !== be || e[83] !== re || e[84] !== z || e[85] !== oe || e[86] !== ge || e[87] !== _e || e[88] !== Te || e[89] !== ue || e[90] !== gt || e[91] !== it.buttonText || e[92] !== g.isLoadingUsageData ? (pt = mdt(Cg, {
    bodyBackground: "none",
    children: mdt(P$w, {
      daysRemainingOnTrial: gt,
      hasIncludedUsage: fe,
      includedPercentage: be,
      isFreeUser: re,
      isHandlingUpgrade: z,
      isLoadingUsageData: g.isLoadingUsageData,
      isTrialing: oe,
      nextUpgrade: ge,
      onManagePlan: xe,
      onStartTrial: Ke,
      onUpgrade: Le,
      planInfo: _e,
      resetDateMillis: Te,
      showsUnifiedBilling: ue,
      trialStartButtonText: it.buttonText
    })
  }), e[78] = xe, e[79] = Ke, e[80] = Le, e[81] = fe, e[82] = be, e[83] = re, e[84] = z, e[85] = oe, e[86] = ge, e[87] = _e, e[88] = Te, e[89] = ue, e[90] = gt, e[91] = it.buttonText, e[92] = g.isLoadingUsageData, e[93] = pt) : pt = e[93];
  let mt;
  e[94] !== de || e[95] !== f.dashboardUserId || e[96] !== f.teamId ? (mt = de ? mdt(s$w, {
    dashboardUserId: f.dashboardUserId,
    teamId: f.teamId
  }) : null, e[94] = de, e[95] = f.dashboardUserId, e[96] = f.teamId, e[97] = mt) : mt = e[97];
  let bt;
  e[98] !== ot || e[99] !== j || e[100] !== pe || e[101] !== U || e[102] !== W || e[103] !== M || e[104] !== me || e[105] !== I || e[106] !== fe || e[107] !== be || e[108] !== re || e[109] !== h || e[110] !== _e || e[111] !== Ee?.apiPercentUsed || e[112] !== Ee?.autoPercentUsed || e[113] !== Te || e[114] !== se || e[115] !== ue || e[116] !== f.usesSpilloverUsageDisplay || e[117] !== g.isLoadingUsageData ? (bt = !re && (g.isLoadingUsageData || fe) ? mdt(ot, {
    apiDescription: j,
    apiPercentage: pe,
    apiTitle: U,
    autoBeyondLimitDescription: W,
    autoDescription: M,
    autoPercentage: me,
    autoTitle: I,
    hasApiBreakdown: Ee?.apiPercentUsed !== void 0,
    hasAutoBreakdown: Ee?.autoPercentUsed !== void 0,
    hasIncludedUsage: fe,
    includedPercentage: be,
    includedUsagePeriod: _e.includedUsagePeriod,
    isLoadingUsageData: g.isLoadingUsageData,
    planName: _e.planName,
    resetDateMillis: Te,
    shouldShowApiUsageBreakdown: se,
    usageDisplay: Y40({
      membershipType: h,
      usesSpilloverUsageDisplay: f.usesSpilloverUsageDisplay,
      showsUnifiedBilling: ue
    })
  }) : null, e[98] = ot, e[99] = j, e[100] = pe, e[101] = U, e[102] = W, e[103] = M, e[104] = me, e[105] = I, e[106] = fe, e[107] = be, e[108] = re, e[109] = h, e[110] = _e, e[111] = Ee?.apiPercentUsed, e[112] = Ee?.autoPercentUsed, e[113] = Te, e[114] = se, e[115] = ue, e[116] = f.usesSpilloverUsageDisplay, e[117] = g.isLoadingUsageData, e[118] = bt) : bt = e[118];
  let It;
  e[119] !== i ? (It = mdt(h$w, {
    hostThemeType: i
  }), e[119] = i, e[120] = It) : It = e[120];
  let Et;
  e[121] !== ce || e[122] !== Oe || e[123] !== tt || e[124] !== b.isFetching || e[125] !== G || e[126] !== re || e[127] !== z || e[128] !== ae || e[129] !== te || e[130] !== X || e[131] !== Re || e[132] !== Ue || e[133] !== De || e[134] !== y || e[135] !== Me || e[136] !== we || e[137] !== ue || e[138] !== f.hideUsageDollarAmounts ? (Et = !re && !ue && !f.hideUsageDollarAmounts && Ue !== null ? mdt(A$w, {
    cannotEnableOnDemand: ce,
    hasUnsavedLimitChanges: t90({
      savedHardLimit: Me,
      mode: X,
      inputValue: te
    }),
    isHandlingUpgrade: z,
    isLoadingLimit: G === void 0 || b.isFetching,
    isSavingLimit: y.isPending,
    isTeamManagedLimit: ae,
    limitInputValue: te,
    limitMode: X,
    onDemandPercentage: Re,
    onDemandUpgradeButtonText: Ue.buttonText,
    onDemandUpgradeClick: Oe,
    onDemandUsed: De,
    onLimitInputChange: ie,
    onLimitModeChange: He,
    onSaveLimit: tt,
    savedDisplayLimit: i90(Me),
    savedLimitMode: we
  }) : null, e[121] = ce, e[122] = Oe, e[123] = tt, e[124] = b.isFetching, e[125] = G, e[126] = re, e[127] = z, e[128] = ae, e[129] = te, e[130] = X, e[131] = Re, e[132] = Ue, e[133] = De, e[134] = y, e[135] = Me, e[136] = we, e[137] = ue, e[138] = f.hideUsageDollarAmounts, e[139] = Et) : Et = e[139];
  let Tt;
  return e[140] !== n || e[141] !== pt || e[142] !== mt || e[143] !== bt || e[144] !== It || e[145] !== Et ? (Tt = F$w(rK, {
    legacyScrollGutter: n,
    title: "Plan & Usage",
    children: [pt, mt, bt, It, Et]
  }), e[140] = n, e[141] = pt, e[142] = mt, e[143] = bt, e[144] = It, e[145] = Et, e[146] = Tt) : Tt = e[146], Tt;
}
var OOv,
  FOv,
  BOv,
  UOv = L({
    "plan-usage-config.react.js"() {
      "use strict";

      E(), _a(), Rt(), xh(), Hm(), WTe(), nMn(), Rs(), Yy(), LV(), l$w(), f$w(), I$w(), R$w(), N$w(), L$w(), qye(), IDs(), Yrc(), hOn(), Nc(), Xi(), Gs(), kc(), s_(), OOv = "/dashboard/spending?modal=plan-selection", FOv = "/dashboard/billing", BOv = !1;
    }
  });
import { useCallback as jOv, useSyncExternalStore as $$w } from "./react-runtime/react/esm-index-production.js";
import { jsx as GDe, jsxs as $Ov } from "./react-runtime/react/esm-jsx-runtime-production.js";
function H$w(t, e) {
  return t.voiceModeSpeed === e.voiceModeSpeed && t.voiceModeLanguage === e.voiceModeLanguage && t.voiceModeInputDeviceId === e.voiceModeInputDeviceId;
}
function HOv({
  settingsWorkspace: t
}) {
  const e = Qe(HG),
    n = hic(t),
    i = jOv(() => e.getDefaultVoice(), [e]),
    r = Lp(e.onDidChangeDefaultVoice, i),
    s = jOv(() => e.getStoredVoiceSettings(), [e]),
    {
      voiceModeSpeed: o,
      voiceModeLanguage: a,
      voiceModeInputDeviceId: l
    } = Lp(e.onDidChangeStoredVoiceSettings, s, {
      isEqual: H$w
    }),
    c = zLg({
      speed: o,
      language: a
    }),
    u = c.speed,
    d = b9g(u),
    h = $$w(hFl.subscribe, hFl.getSnapshot),
    p = NO0(h, l);
  return GDe(rK, {
    title: "Voice",
    children: GDe(Cg, {
      children: $Ov(Ys.Root, {
        accessibleLabel: "Voice",
        children: [GDe(Ys.Entry, {
          description: "Default voice for voice chats. Changing the voice plays a short sample.",
          label: aic,
          children: $Ov("div", {
            className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
            children: [GDe(F1, {
              onValueChange: f => {
                if (f === null) return;
                const g = GLg(f);
                e.pickDefaultVoice(g), n("voice_mode_voice", "voice_mode", g), d.play(g);
              },
              options: WOv,
              placeholder: "Choose a voice",
              placement: "bottom-end",
              value: r ?? null
            }), GDe(co, {
              "aria-label": d.sounding ? "Stop voice sample" : "Play voice sample",
              icon: d.sounding ? "stop-circle" : "speaker-waves",
              iconVariant: "outline",
              onClick: () => d.sounding ? d.stop() : d.play(r ?? q3n.voiceId),
              size: "sm"
            })]
          })
        }), GDe(Ys.Entry, {
          description: "How quickly the voice speaks in voice chats.",
          label: "Speed",
          children: GDe(F1, {
            onValueChange: f => {
              if (f === null) return;
              const g = qLg(Number.parseFloat(f));
              e.storeVoiceSetting("voiceModeSpeed", g), n("voice_mode_speed", "voice_mode", g);
            },
            options: GOv,
            placement: "bottom-end",
            value: `${u}`
          })
        }), GDe(Ys.Entry, {
          description: "Language used in voice chats.",
          label: "Language",
          children: GDe(F1, {
            onValueChange: f => {
              f !== null && (e.storeVoiceSetting("voiceModeLanguage", f), n("voice_mode_language", "voice_mode", f));
            },
            options: qOv,
            placement: "bottom-end",
            value: c.language
          })
        }), GDe(Ys.Entry, {
          description: "Microphone used in voice chats.",
          label: "Microphone",
          children: GDe(F1, {
            onValueChange: f => {
              f !== null && e.storeVoiceSetting("voiceModeInputDeviceId", f);
            },
            options: p.options,
            placement: "bottom-end",
            value: p.value
          })
        }), GDe(YDv, {
          placement: "voice",
          settingsWorkspace: t
        })]
      })
    })
  });
}
var WOv,
  GOv,
  qOv,
  zOv = L({
    "voiceSettingsTab.react.js"() {
      "use strict";

      E(), rBe(), Z0s(), Rt(), vme(), Nc(), WG(), y9g(), lic(), qye(), pic(), ZDv(), WOv = k0s.map(t => ({
        value: t.id,
        label: t.label
      })), GOv = w0s.map(t => ({
        value: `${t.value}`,
        label: t.label
      })), qOv = s5l.map(t => ({
        value: t.id,
        label: t.label
      }));
    }
  });
function W$w(t) {
  const e = t.cloneNode(!0);
  return e.querySelectorAll(KOv).forEach(n => n.remove()), e.textContent?.trim() ?? "";
}
function VOv(t, e, n, i) {
  const r = t.querySelectorAll(ssc),
    s = [],
    o = n(e),
    a = o.toLowerCase().includes("beta");
  return s.push({
    fullNodeText: o,
    formattedLabel: o,
    tab: e,
    isBeta: a,
    isTabTitle: !0,
    ...(i === void 0 || i.length === 0 ? {} : {
      searchAliases: [...i]
    })
  }), r.forEach(l => {
    const c = l.closest(YOv);
    if (c?.classList.contains("settings-model-item")) return;
    const u = c?.querySelector(XOv),
      d = c?.getAttribute("data-search-aliases")?.split(`
`).map(k => k.trim()).filter(k => k.length > 0),
      h = l.textContent?.trim(),
      p = W$w(l),
      f = u?.textContent?.trim();
    if (!p || !h) return;
    const g = p.toLowerCase().endsWith("beta"),
      _ = l.querySelector(".cursor-badge") !== null || g,
      b = g ? p.slice(0, -4) : p,
      y = {
        fullNodeText: h,
        formattedLabel: b.trim(),
        tab: e,
        isBeta: _,
        additionalText: f,
        searchAliases: d
      },
      S = s.findIndex(k => k.isTabTitle !== !0 && k.fullNodeText === h);
    S === -1 ? s.push(y) : c !== null && (s[S] = y);
  }), s;
}
var ssc,
  KOv,
  YOv,
  XOv,
  QOv = L({
    "searchIndex.js"() {
      "use strict";

      E(), ssc = ".cursor-settings-cell-label, .cursor-settings-section-header-title, .ui-field-group__entry-label, .ui-section__title, .mcp-server-item-main-content-name", KOv = '.cursor-badge, .cursor-settings-help-icon, .ui-progress, [role="presentation"]', YOv = ".cursor-settings-cell, .ui-field-group__entry", XOv = ".cursor-settings-cell-description, .ui-field-group__entry-description";
    }
  });
function osc(t, e) {
  const n = [],
    i = t.ownerDocument.defaultView;
  if (i) {
    let s = t.parentElement;
    for (; s;) i.getComputedStyle(s).overflowY === "hidden" && n.push({
      element: s,
      scrollTop: s.scrollTop
    }), s = s.parentElement;
  }
  const r = t.style.scrollMarginTop;
  try {
    t.style.scrollMarginTop = `${e}px`, t.scrollIntoView({
      block: "start",
      inline: "nearest",
      behavior: "auto"
    });
  } finally {
    t.style.scrollMarginTop = r;
    for (const s of n) s.element.scrollTop = s.scrollTop;
  }
}
function G$w(t, e, n) {
  if (n()) return () => {};
  const i = new e.MutationObserver(() => {
    n() && i.disconnect();
  });
  return i.observe(t, {
    childList: !0,
    subtree: !0,
    characterData: !0
  }), () => i.disconnect();
}
function ZOv(t) {
  const e = t.document.getElementById(t.idToScrollTo);
  if (!e) return !1;
  t.skipScrollToId !== !0 && osc(e, t.scrollPaddingTop ?? csc);
  const n = t.highlightStyle ?? "background",
    i = e.closest(".cursor-settings-cell") ?? e,
    r = n === "border" ? "cursor-settings-item-border-highlight" : "cursor-settings-item-highlight",
    s = r6v[n];
  return t.window.setTimeout(() => {
    i.classList.add(r), t.window.setTimeout(() => {
      i.classList.remove(r);
    }, s);
  }, i6v), !0;
}
function q$w(t) {
  let e = "";
  for (const n of t.childNodes) n.nodeType === Node.TEXT_NODE && (e += n.textContent ?? "");
  return e.trim();
}
function z$w(t, e) {
  const n = t.querySelectorAll(ssc);
  let i;
  for (const r of n) {
    if (r.textContent?.trim() === e) return r;
    i === void 0 && q$w(r) === e && (i = r);
  }
  return i;
}
function JOv(t) {
  const e = z$w(t.scrollContainer, t.labelFullText);
  if (!e) return !1;
  const n = t.scrollPaddingTop ?? csc;
  osc(e, n);
  const i = e.closest(".cursor-settings-cell");
  i && i.focus();
  const r = t.highlightClassName ?? e6v,
    s = t.highlightRemoveDelayMs ?? n6v;
  return e.classList.add(r), e.setAttribute(asc, "true"), e.style.setProperty(lsc, t6v), t.window.setTimeout(() => {
    e.classList.remove(r), e.removeAttribute(asc), e.style.removeProperty(lsc);
  }, s), !0;
}
var e6v,
  asc,
  lsc,
  t6v,
  csc,
  n6v,
  i6v,
  r6v,
  s6v = L({
    "searchScroll.js"() {
      "use strict";

      E(), QOv(), e6v = "cursor-settings-search-highlight", asc = "data-search-highlight", lsc = "--ui-search-highlight-background", t6v = "var(--cursor-bg-search-match)", csc = 60, n6v = 2e3, i6v = 200, r6v = {
        background: 3100,
        border: 1700
      };
    }
  }),
  $me,
  o6v,
  dEe = L({
    "glass-active-workspace-service.js"() {
      "use strict";

      E(), qt(), Ve(), Un(), kt(), $me = gl("glassActiveWorkspaceService"), o6v = class extends at {
        constructor() {
          super(...arguments), this._onDidChangeActiveWorkspace = this._register(new Ze()), this._onDidChangePreferredWorkspace = this._register(new Ze()), this.onDidChangeActiveWorkspace = this._onDidChangeActiveWorkspace.event, this.onDidChangePreferredWorkspace = this._onDidChangePreferredWorkspace.event, this._activeLeaseId = 0;
        }
        getActiveWorkspaceIdentifier() {
          return this._activeWorkspaceIdentifier;
        }
        getPreferredWorkspaceIdentifier() {
          return this._preferredWorkspaceIdentifier;
        }
        claimActiveWorkspace(t) {
          const e = ++this._activeLeaseId,
            i = this._activeWorkspaceIdentifier?.id;
          return this._activeWorkspaceIdentifier = t, i !== t.id && this._onDidChangeActiveWorkspace.fire(t), On(() => {
            this._activeLeaseId === e && (this._activeLeaseId = 0, this._activeWorkspaceIdentifier !== void 0 && (this._activeWorkspaceIdentifier = void 0, this._onDidChangeActiveWorkspace.fire(void 0)));
          });
        }
        setPreferredWorkspaceIdentifier(t) {
          this._preferredWorkspaceIdentifier?.id !== t?.id && (this._preferredWorkspaceIdentifier = t, this._onDidChangePreferredWorkspace.fire(t));
        }
      }, Cn($me, o6v, 1, 1);
    }
  }),
  usc,
  dsc,
  a6v,
  l6v,
  VDs,
  hsc,
  c6v,
  v2t = L({
    "agent-panel-constants.js"() {
      "use strict";

      E(), usc = 16, dsc = 12, a6v = 8, l6v = 44, VDs = 780, hsc = 480, c6v = 600;
    }
  });
function V$w(t) {
  return qni(t) || t.policyValue !== void 0 || t.memoryValue !== void 0;
}
function u6v(t, e) {
  const n = e ? a6v * 2 : 0,
    i = t.inspect(e6e);
  if (!V$w(i)) return VDs + n;
  const r = t.getValue(e6e);
  return typeof r != "number" || !Number.isFinite(r) || r <= 0 ? VDs + n : Math.round(r) + n;
}
function K$w(t) {
  return Math.max(0, t - usc);
}
function Y$w(t) {
  return `${K$w(t)}px`;
}
var d6v = L({
  "glass-chat-max-width.js"() {
    "use strict";

    E(), ba(), KO(), v2t();
  }
});
import { c as X$w } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as G9i, jsxs as q9i } from "./react-runtime/react/esm-jsx-runtime-production.js";
function KDs(t) {
  const e = X$w(25),
    {
      title: n,
      description: i,
      leading: r,
      action: s,
      onDismiss: o,
      dismissLabel: a,
      ariaLabel: l
    } = t,
    c = a === void 0 ? "Dismiss" : a,
    u = s !== void 0 ? "region" : "status";
  let d;
  e[0] !== r ? (d = r !== void 0 ? G9i("span", {
    "aria-hidden": !0,
    className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k",
    children: r
  }) : null, e[0] = r, e[1] = d) : d = e[1];
  let h;
  e[2] !== n ? (h = G9i("div", {
    className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-11wthnw glass-1j61x8r glass-o1l8bm glass-1ja60sm glass-1wd3ewq",
    children: n
  }), e[2] = n, e[3] = h) : h = e[3];
  let p;
  e[4] !== i ? (p = G9i("div", {
    className: "glass-11wthnw glass-1j61x8r glass-o1l8bm glass-1ja60sm glass-19aaqeu glass-1mzt3pk",
    children: i
  }), e[4] = i, e[5] = p) : p = e[5];
  let f;
  e[6] !== h || e[7] !== p ? (f = q9i("div", {
    className: "glass-78zum5 glass-dt5ytf glass-12mrbbr glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-euugli",
    children: [h, p]
  }), e[6] = h, e[7] = p, e[8] = f) : f = e[8];
  let g;
  e[9] !== d || e[10] !== f ? (g = q9i("div", {
    className: "glass-78zum5 glass-1q0g3np glass-6s0dn4 glass-ehausa glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-9vhyun glass-euugli",
    children: [d, f]
  }), e[9] = d, e[10] = f, e[11] = g) : g = e[11];
  let _;
  e[12] !== c || e[13] !== o ? (_ = o !== void 0 ? G9i(Fn, {
    "aria-label": c,
    "data-action": "dismiss",
    onClick: o,
    size: "md",
    variant: "text",
    children: c
  }) : null, e[12] = c, e[13] = o, e[14] = _) : _ = e[14];
  let b;
  e[15] !== s ? (b = s !== void 0 ? q9i(Fn, {
    "aria-label": s.ariaLabel ?? s.label,
    onClick: s.onClick,
    size: "md",
    variant: "outline",
    children: [s.label, s.trailingArrow !== !1 ? G9i($t, {
      "aria-hidden": !0,
      name: "arrow-right",
      size: "sm"
    }) : null]
  }) : null, e[15] = s, e[16] = b) : b = e[16];
  let y;
  e[17] !== _ || e[18] !== b ? (y = q9i("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-8x9d4c glass-187m5qt",
    children: [_, b]
  }), e[17] = _, e[18] = b, e[19] = y) : y = e[19];
  let S;
  return e[20] !== l || e[21] !== y || e[22] !== u || e[23] !== g ? (S = q9i("div", {
    className: "glass-78zum5 glass-1q0g3np glass-6s0dn4 glass-kh2ocl glass-1a02dak glass-1qqbgdy glass-12h1iku glass-1t8xvyj glass-1yraood glass-usxwy5 glass-1jpuwqu glass-1pkpdue glass-1ccqatf glass-mkeg23 glass-1y0btm7 glass-4a3e25",
    "aria-label": l,
    "data-component": "settings-inline-banner",
    role: u,
    children: [g, y]
  }), e[20] = l, e[21] = y, e[22] = u, e[23] = g, e[24] = S) : S = e[24], S;
}
var psc = L({
  "settings-inline-banner.react.js"() {
    "use strict";

    E(), Rt();
  }
});
async function Q$w(t, e) {
  const {
    cursorAuthenticationService: n,
    productService: i
  } = t;
  if (!n.isAuthenticated()) return;
  const r = await n.dashboardClient(),
    a = ((await r.getAvailableMcpServers({})).servers ?? []).map(Ffl).flatMap(u => u.enabled && u.type === "streamableHttp" && typeof u.url == "string" && u.url.trim().length > 0 && (e?.serverFilter === void 0 || e.serverFilter({
      id: u.id,
      name: u.name
    })) ? [{
      ...u,
      url: u.url
    }] : []);
  if (a.length === 0) return [];
  const l = await r.checkHttpMcpStatus({
      serverIds: a.map(u => u.id),
      oauthRedirectUri: llt(i.urlProtocol, !1)
    }),
    c = new Map((l.statuses ?? []).map(u => [u.id, u]));
  return a.map(u => {
    const d = c.get(u.id);
    return d === void 0 ? {
      serverId: u.id,
      serverName: u.name,
      serverUrl: u.url,
      requiresAuth: !0,
      hasValidToken: !1,
      authUrl: void 0
    } : {
      serverId: u.id,
      serverName: u.name,
      serverUrl: u.url,
      requiresAuth: d.requiresAuth === !0,
      hasValidToken: d.hasValidToken === !0,
      authUrl: d.authUrl?.trim() || void 0
    };
  });
}
async function Z$w(t) {
  const {
      entry: e,
      services: n,
      continuation: i,
      forceReauth: r
    } = t,
    {
      cursorAuthenticationService: s,
      productService: o,
      openerService: a
    } = n;
  let l = r === !0 || i !== void 0 ? void 0 : e.authUrl;
  if ((l === void 0 || l.length === 0) && (l = (await (await s.dashboardClient()).checkHttpMcpStatus({
    serverIds: [e.serverId],
    oauthRedirectUri: i !== void 0 ? i.portalCallbackUrl : llt(o.urlProtocol, !1),
    ...(i !== void 0 ? {
      postAuthReturnUrl: i.postAuthReturnUrl
    } : {}),
    ...(r === !0 ? {
      forceReauth: !0
    } : {})
  })).statuses[0]?.authUrl?.trim()), l === void 0 || l.length === 0) throw new Error("Authentication URL unavailable for this MCP server.");
  await Aml({
    authUrl: l,
    serverUrl: e.serverUrl,
    serverId: e.serverId,
    openerService: a,
    rewriteStateForDeepLink: i === void 0
  });
}
var msc = L({
    "cloudMcpFlowAuth.js"() {
      "use strict";

      E(), xEf(), zAi();
    }
  }),
  fsc,
  h6v = L({
    "agentWindowPendingIntent.js"() {
      "use strict";

      E(), kt(), fsc = gl("glassPendingIntentService");
    }
  }),
  J$w = L({
    "switch.css"() {}
  }),
  p6v,
  z9i,
  gsc = L({
    "switch.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), J$w(), p6v = Ct("<div><div>"), z9i = t => {
        const e = n => t.size === void 0 || t.size === "regular" ? "" : `${n}-${t.size}`;
        return (() => {
          var n = p6v(),
            i = n.firstChild;
          return n.addEventListener("mouseleave", r => t.onMouseLeave?.(r)), n.addEventListener("mouseenter", r => t.onMouseEnter?.(r)), n.addEventListener("keydown", r => {
            t.ariaLabel && (r.key === "Enter" || r.key === " ") && (r.preventDefault(), r.currentTarget.click());
          }), n.addEventListener("click", r => {
            t.onToggle(r);
          }), Wn(r => {
            var s = t.ariaLabel ? t.value : void 0,
              o = t.ariaLabel,
              a = `solid-switch ${e("solid-switch")} ${t.onColor === "blue" ? "solid-switch-on-blue" : ""}`,
              l = t.ariaLabel ? "switch" : void 0,
              c = t.style,
              u = t.ariaLabel ? 0 : void 0,
              d = t.value ? "On" : "Off",
              h = `solid-switch-toggle ${t.value ? "on" : "off"} ${e("solid-switch-toggle")}`;
            return s !== r.e && So(n, "aria-checked", r.e = s), o !== r.t && So(n, "aria-label", r.t = o), a !== r.a && Lr(n, r.a = a), l !== r.o && So(n, "role", r.o = l), r.i = Ka(n, c, r.i), u !== r.n && So(n, "tabindex", r.n = u), d !== r.s && So(n, "title", r.s = d), h !== r.h && Lr(i, r.h = h), r;
          }, {
            e: void 0,
            t: void 0,
            a: void 0,
            o: void 0,
            i: void 0,
            n: void 0,
            s: void 0,
            h: void 0
          }), n;
        })();
      };
    }
  }),
  eHw = L({
    "login.css"() {}
  });
function tHw(t) {
  const e = "Please login to continue using Cursor.",
    [n, i] = Yt(e);
  jn(() => {
    t.message && i(t.message);
  });
  const r = as(),
    s = r?.cursorAuthenticationService,
    [o, a] = Yt(!1),
    l = h => async p => {
      p.preventDefault();
      const f = await s.loginLink(h);
      if (f) {
        const g = h === "signup" ? "sign up" : "sign in",
          _ = h === "signup" ? "Sign up link copied to clipboard" : "Sign in link copied to clipboard",
          b = new rl(h === "signup" ? "copySignUpLink" : "copySignInLink", `Copy ${g} link`, void 0, !0, async () => {
            try {
              await r.clipboardService.writeText(f), r.notificationService.info(_);
            } catch (y) {
              console.error("Failed to copy to clipboard:", y), r.notificationService.error("Failed to copy link to clipboard");
            }
          });
        r.contextMenuService.showContextMenu({
          getAnchor: () => ({
            x: p.clientX,
            y: p.clientY
          }),
          getActions: () => [b]
        });
      }
    },
    c = l("login"),
    u = l("signup"),
    d = {
      "font-size": "14px",
      padding: "8px 12px",
      "border-radius": "6px",
      width: "200px"
    };
  return (() => {
    var h = g6v(),
      p = h.firstChild,
      f = p.nextSibling;
    return h.style.setProperty("text-align", "center"), h.style.setProperty("margin-bottom", "24px"), p.style.setProperty("gap", "6px"), p.style.setProperty("align-items", "center"), je(p, Ie(Xp, {
      onClick: () => {
        s.login();
      },
      type: "primary",
      title: "Log In",
      get extras() {
        return {
          style: {
            ...d,
            border: "1px solid transparent"
          },
          onContextMenu: c
        };
      }
    }), null), je(p, Ie(Xp, {
      onClick: () => {
        s.signup();
      },
      type: "secondary",
      title: "Sign Up",
      get extras() {
        return {
          style: {
            ...d,
            border: "1px solid var(--vscode-settings-dropdownBorder)"
          },
          onContextMenu: u
        };
      }
    }), null), f.style.setProperty("margin-top", "8px"), je(f, Ie(o2, {
      get children() {
        return [Ie(Up, {
          get when() {
            return !o();
          },
          get children() {
            return [Kr(() => n()), " ", Ie(Bt, {
              get when() {
                return t.skipForNowCallback;
              },
              get children() {
                var g = m6v();
                return g.addEventListener("click", () => {
                  a(!0);
                }), g.style.setProperty("cursor", "pointer"), g.style.setProperty("text-decoration", "underline"), g;
              }
            })];
          }
        }), Ie(Up, {
          get when() {
            return o() && t.skipForNowCallback;
          },
          get children() {
            return ["Are you sure you want to skip login? You can log in later, but it takes less than a minute now, and without it, you won't be able to use any of the AI features.", " ", (() => {
              var g = f6v();
              return g.addEventListener("click", () => {
                t.skipForNowCallback?.();
              }), g.style.setProperty("cursor", "pointer"), g.style.setProperty("text-decoration", "underline"), g;
            })()];
          }
        }), Ie(Up, {
          when: !0,
          get children() {
            return n();
          }
        })];
      }
    })), h;
  })();
}
var m6v,
  f6v,
  g6v,
  nHw = L({
    "login.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), _i(), gu(), eHw(), Vo(), u5(), m6v = Ct("<span>Skip for now."), f6v = Ct("<span>Yes, skip login."), g6v = Ct('<div><div class=settings__buttons></div><div class="settings__item_description subheading">');
    }
  }),
  iHw = L({
    "errorPopup.css"() {}
  });
function v6v(t) {
  const e = vt(() => {
    if (t.error instanceof T$) {
      const n = t.error;
      return n.error === ko.FREE_USER_USAGE_LIMIT && (n.model.startsWith("gpt-4") || n.model.startsWith("claude-3.5-sonnet"));
    }
    return !1;
  });
  return Ie(o2, {
    get children() {
      return [Ie(Up, {
        get when() {
          return e();
        },
        get children() {
          return Ie(b6v, {
            get closePopup() {
              return t.closePopup;
            },
            get model() {
              return t.error.model;
            },
            get error() {
              return t.error;
            },
            get variant() {
              return t.variant;
            }
          });
        }
      }), Ie(Up, {
        get when() {
          return !e();
        },
        get children() {
          return (() => {
            const n = vt(() => t.error instanceof T$ ? sHw(t.error) : "Error"),
              i = vt(() => Ie(o2, {
                get children() {
                  return Ie(Up, {
                    get when() {
                      return t.error instanceof T$;
                    },
                    get children() {
                      return Ie(oHw, {
                        get error() {
                          return t.error;
                        },
                        get closePopup() {
                          return t.closePopup;
                        }
                      });
                    }
                  });
                }
              }));
            return Ie(rHw, {
              get closePopup() {
                return t.closePopup;
              },
              get title() {
                return n();
              },
              get content() {
                return i();
              },
              get variant() {
                return t.variant;
              }
            });
          })();
        }
      })];
    }
  });
}
function rHw(t) {
  const e = vt(() => ni.asClassName(yt.error));
  return Ie(TAt, {
    get variant() {
      return t.variant ?? "modal";
    },
    get icon() {
      return e();
    },
    get title() {
      return t.title;
    },
    get onDismiss() {
      return t.closePopup;
    },
    get children() {
      return t.content;
    }
  });
}
function sHw(t) {
  return t.error === ko.PRO_USER_USAGE_LIMIT ? "Many Slow Requests" : t.error === ko.FREE_USER_USAGE_LIMIT && t.model.startsWith("gpt-4") || t.error === ko.FREE_USER_USAGE_LIMIT && t.model.startsWith("gpt-3") || t.error === ko.FREE_USER_RATE_LIMIT_EXCEEDED || t.error === ko.PRO_USER_RATE_LIMIT_EXCEEDED ? "Limit Reached" : t.error === ko.NOT_LOGGED_IN ? "Login" : t.error === ko.BAD_API_KEY ? "Invalid API Key" : t.error === ko.BAD_MODEL_NAME ? "Invalid Model" : "Error";
}