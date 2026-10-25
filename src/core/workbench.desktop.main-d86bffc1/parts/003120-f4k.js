function f4k(e) {
  const t = hNa(147),
    {
      legacyScrollGutter: n,
      hostThemeType: i
    } = e,
    r = qi(Xs),
    s = qi(zs),
    o = qi(D1),
    a = qi(m1),
    c = qi(pi),
    l = qi(Gn),
    u = qi(_2e),
    {
      authId: h,
      membershipType: p,
      subscriptionStatus: g
    } = $3k(),
    f = D3k(p),
    v = R3k(h, p, g),
    b = B3k(h, p, g),
    y = O3k(h),
    w = F3k(h);
  let E, x;
  t[0] !== y.error || t[1] !== l ? (E = () => {
    y.error !== null && l.error("[PlanUsageConfig] Failed to fetch hard limit", y.error);
  }, x = [y.error, l], t[0] = y.error, t[1] = l, t[2] = E, t[3] = x) : (E = t[2], x = t[3]), a6k(E, x);
  const A = F2e("auto_spillover_ui_config", "autoTitle");
  let M;
  t[4] !== A ? (M = Ccl(A), t[4] = A, t[5] = M) : M = t[5];
  const D = M,
    L = F2e("auto_spillover_ui_config", "autoDescription");
  let O;
  t[6] !== L ? (O = tZg(L), t[6] = L, t[7] = O) : O = t[7];
  const F = O,
    H = F2e("auto_spillover_ui_config", "apiTitle");
  let B;
  t[8] !== H ? (B = Tcl(H), t[8] = H, t[9] = B) : B = t[9];
  const G = B,
    j = F2e("auto_spillover_ui_config", "apiDescription"),
    q = F2e("auto_spillover_ui_config", "autoBeyondLimitDescription");
  let z;
  t[10] !== q ? (z = nZg(q), t[10] = q, t[11] = z) : z = t[11];
  const Y = z,
    [Z, X] = bRr(!1),
    K = y.data ?? (y.isError ? P3k : void 0),
    [Q, te] = bRr(null),
    [ee, ne] = bRr("disabled"),
    [oe, ce] = bRr("");
  K !== void 0 && !m4k(Q, h, K) && (te({
    authId: h,
    hardLimit: K.hardLimit,
    inputValue: K.inputValue
  }), ne(akr(K.hardLimit)), ce(K.inputValue));
  const le = p === Ji.FREE,
    ue = !le,
    de = g === "trialing" || p === Ji.FREE_TRIAL;
  let pe;
  t[12] !== p || t[13] !== g ? (pe = koa({
    membershipType: p,
    subscriptionStatus: g
  }), t[12] = p, t[13] = g, t[14] = pe) : pe = t[14];
  const fe = pe,
    me = p === Ji.ENTERPRISE,
    Ce = p === Ji.ENTERPRISE && f.isEnterprise,
    ye = v.planInfo?.isMerged === !0 && !Ce;
  let ke, Re, Ne, Ke, qe, je, it, Ge;
  if (t[15] !== p || t[16] !== ye || t[17] !== f.hideUsageDollarAmounts || t[18] !== f.isEnterprise || t[19] !== g || t[20] !== v.nextUpgrade || t[21] !== v.planInfo || t[22] !== v.planUsage) {
    je = v.planInfo !== null ? {
      planName: v.planInfo.planName,
      includedAmount: v.planInfo.includedAmount,
      price: f.hideUsageDollarAmounts ? "" : v.planInfo.price ?? "",
      billingCycleEnd: v.planInfo.billingCycleEnd,
      includedUsagePeriod: v.planInfo.includedUsagePeriod,
      includedUsageResetsAt: v.planInfo.includedUsageResetsAt
    } : IHy({
      membershipType: p,
      subscriptionStatus: g,
      isEnterprise: f.isEnterprise
    });
    let Ni;
    if (t[31] !== p || t[32] !== ye || t[33] !== v.nextUpgrade) {
      const Qr = kHy(v.nextUpgrade, p);
      Ni = ye ? wHy(Qr) : Qr, t[31] = p, t[32] = ye, t[33] = v.nextUpgrade, t[34] = Ni;
    } else Ni = t[34];
    qe = Ni, it = v.planUsage;
    const Hi = it?.totalPercentUsed;
    let Qn;
    t[35] !== Hi ? (Qn = Soa(Hi), t[35] = Hi, t[36] = Qn) : Qn = t[36], Ke = Qn;
    const Bn = it?.autoPercentUsed;
    let Ti;
    t[37] !== Bn ? (Ti = Soa(Bn), t[37] = Bn, t[38] = Ti) : Ti = t[38], Re = Ti;
    const cr = it?.apiPercentUsed;
    let _r;
    t[39] !== cr ? (_r = Soa(cr), t[39] = cr, t[40] = _r) : _r = t[40], ke = _r, Ne = it !== null && (it.totalPercentUsed !== void 0 || it.autoPercentUsed !== void 0 || it.apiPercentUsed !== void 0), Ge = bHy(je, it?.billingCycleEnd), t[15] = p, t[16] = ye, t[17] = f.hideUsageDollarAmounts, t[18] = f.isEnterprise, t[19] = g, t[20] = v.nextUpgrade, t[21] = v.planInfo, t[22] = v.planUsage, t[23] = ke, t[24] = Re, t[25] = Ne, t[26] = Ke, t[27] = qe, t[28] = je, t[29] = it, t[30] = Ge;
  } else ke = t[23], Re = t[24], Ne = t[25], Ke = t[26], qe = t[27], je = t[28], it = t[29], Ge = t[30];
  const Xe = Ge,
    Be = v.spendLimitUsage,
    dt = Be?.used ?? 0,
    et = Be === null || Be.limit === 0 ? 0 : Math.min(Be.percentage, 100),
    Qe = K?.hardLimit ?? null;
  let lt;
  t[41] !== Qe ? (lt = akr(Qe), t[41] = Qe, t[42] = lt) : lt = t[42];
  const xe = lt;
  let rt;
  t[43] !== r || t[44] !== a || t[45] !== u ? (rt = Ni => {
    if (X(!0), Ni.kind === "dashboardAction") {
      u.runUpgradeHandOff(Ni.dashboardAction).finally(() => X(!1));
      return;
    }
    oEt(Ni.tier, {
      cursorAuthenticationService: r,
      uiOverlayService: a
    }, Hi => void r.pay(Hi, !1)).finally(() => X(!1));
  }, t[43] = r, t[44] = a, t[45] = u, t[46] = rt) : rt = t[46];
  const Ue = rt;
  let mt;
  t[47] !== p || t[48] !== g ? (mt = AHy({
    membershipType: p,
    subscriptionStatus: g,
    shouldGetTrialFromGates: h4k
  }), t[47] = p, t[48] = g, t[49] = mt) : mt = t[49];
  const at = mt;
  let Je;
  t[50] !== r || t[51] !== Ue || t[52] !== at ? (Je = () => {
    if (at !== null) {
      if (at.allowTrial) {
        r.pay(at.tier, !0);
        return;
      }
      Ue({
        kind: "checkout",
        tier: at.tier
      });
    }
  }, t[50] = r, t[51] = Ue, t[52] = at, t[53] = Je) : Je = t[53];
  const ht = Je;
  let Ot;
  t[54] !== p ? (Ot = RHy(p), t[54] = p, t[55] = Ot) : Ot = t[55];
  const Tt = Ot;
  let Wt;
  t[56] !== Ue || t[57] !== Tt.tier ? (Wt = () => {
    Ue({
      kind: "checkout",
      tier: Tt.tier
    });
  }, t[56] = Ue, t[57] = Tt.tier, t[58] = Wt) : Wt = t[58];
  const Ht = Wt;
  let Pt;
  t[59] !== p ? (Pt = VLe(p), t[59] = p, t[60] = Pt) : Pt = t[60];
  const Kt = Pt,
    gt = Kt && qe?.handOff.kind === "dashboardAction" ? qe.handOff : void 0;
  let st;
  t[61] !== o || t[62] !== Ue || t[63] !== Kt || t[64] !== s || t[65] !== ye || t[66] !== gt || t[67] !== u ? (st = () => {
    if (ye) {
      u.openUnifiedPlanPicker();
      return;
    }
    if (gt !== void 0) {
      Ue(gt);
      return;
    }
    const Ni = Kt ? d4k : u4k;
    s.open(`${o.getWebsiteUrl()}${Ni}`, {
      allowContributedOpeners: !0,
      fromUserGesture: !0
    });
  }, t[61] = o, t[62] = Ue, t[63] = Kt, t[64] = s, t[65] = ye, t[66] = gt, t[67] = u, t[68] = st) : st = t[68];
  const tt = st;
  let St;
  t[69] === Symbol.for("react.memo_cache_sentinel") ? (St = Ni => {
    ne(Ni), ce(Hi => Ni === "fixed" ? Hi === "" || Hi === "0" ? "50" : Hi : "");
  }, t[69] = St) : St = t[69];
  const kt = St;
  let bt;
  t[70] !== r || t[71] !== me || t[72] !== oe || t[73] !== ee || t[74] !== l || t[75] !== c || t[76] !== w ? (bt = () => {
    me || w.mutate({
      mode: ee,
      inputValue: oe
    }, {
      onSuccess: Ni => {
        if (!Ni.ok) {
          "errorMessage" in Ni && c.error(Ni.errorMessage);
          return;
        }
        r.getCurrentAuthId() === Ni.authId && c.info("On-demand limit saved successfully");
      },
      onError: Ni => {
        l.error("[PlanUsageConfig] Failed to save hard limit", Ni), c.error(N3k(Ni));
      }
    });
  }, t[70] = r, t[71] = me, t[72] = oe, t[73] = ee, t[74] = l, t[75] = c, t[76] = w, t[77] = bt) : bt = t[77];
  const Bt = bt,
    Xt = ye ? g4k : b4m,
    tn = b.data?.daysRemainingOnTrial;
  let ln;
  t[78] !== tt || t[79] !== Ht || t[80] !== Ue || t[81] !== Ne || t[82] !== Ke || t[83] !== le || t[84] !== Z || t[85] !== de || t[86] !== qe || t[87] !== je || t[88] !== Xe || t[89] !== ye || t[90] !== tn || t[91] !== Tt.buttonText || t[92] !== v.isLoadingUsageData ? (ln = Fje(Vv, {
    bodyBackground: "none",
    children: Fje(s4k, {
      daysRemainingOnTrial: tn,
      hasIncludedUsage: Ne,
      includedPercentage: Ke,
      isFreeUser: le,
      isHandlingUpgrade: Z,
      isLoadingUsageData: v.isLoadingUsageData,
      isTrialing: de,
      nextUpgrade: qe,
      onManagePlan: tt,
      onStartTrial: Ht,
      onUpgrade: Ue,
      planInfo: je,
      resetDateMillis: Xe,
      showsUnifiedBilling: ye,
      trialStartButtonText: Tt.buttonText
    })
  }), t[78] = tt, t[79] = Ht, t[80] = Ue, t[81] = Ne, t[82] = Ke, t[83] = le, t[84] = Z, t[85] = de, t[86] = qe, t[87] = je, t[88] = Xe, t[89] = ye, t[90] = tn, t[91] = Tt.buttonText, t[92] = v.isLoadingUsageData, t[93] = ln) : ln = t[93];
  let an;
  t[94] !== Ce || t[95] !== f.dashboardUserId || t[96] !== f.teamId ? (an = Ce ? Fje(x6k, {
    dashboardUserId: f.dashboardUserId,
    teamId: f.teamId
  }) : null, t[94] = Ce, t[95] = f.dashboardUserId, t[96] = f.teamId, t[97] = an) : an = t[97];
  let pn;
  t[98] !== Xt || t[99] !== j || t[100] !== ke || t[101] !== G || t[102] !== Y || t[103] !== F || t[104] !== Re || t[105] !== D || t[106] !== Ne || t[107] !== Ke || t[108] !== le || t[109] !== p || t[110] !== je || t[111] !== it?.apiPercentUsed || t[112] !== it?.autoPercentUsed || t[113] !== Xe || t[114] !== ue || t[115] !== ye || t[116] !== f.usesSpilloverUsageDisplay || t[117] !== v.isLoadingUsageData ? (pn = !le && (v.isLoadingUsageData || Ne) ? Fje(Xt, {
    apiDescription: j,
    apiPercentage: ke,
    apiTitle: G,
    autoBeyondLimitDescription: Y,
    autoDescription: F,
    autoPercentage: Re,
    autoTitle: D,
    hasApiBreakdown: it?.apiPercentUsed !== void 0,
    hasAutoBreakdown: it?.autoPercentUsed !== void 0,
    hasIncludedUsage: Ne,
    includedPercentage: Ke,
    includedUsagePeriod: je.includedUsagePeriod,
    isLoadingUsageData: v.isLoadingUsageData,
    planName: je.planName,
    resetDateMillis: Xe,
    shouldShowApiUsageBreakdown: ue,
    usageDisplay: EHy({
      membershipType: p,
      usesSpilloverUsageDisplay: f.usesSpilloverUsageDisplay,
      showsUnifiedBilling: ye
    })
  }) : null, t[98] = Xt, t[99] = j, t[100] = ke, t[101] = G, t[102] = Y, t[103] = F, t[104] = Re, t[105] = D, t[106] = Ne, t[107] = Ke, t[108] = le, t[109] = p, t[110] = je, t[111] = it?.apiPercentUsed, t[112] = it?.autoPercentUsed, t[113] = Xe, t[114] = ue, t[115] = ye, t[116] = f.usesSpilloverUsageDisplay, t[117] = v.isLoadingUsageData, t[118] = pn) : pn = t[118];
  let In;
  t[119] !== i ? (In = Fje(N6k, {
    hostThemeType: i
  }), t[119] = i, t[120] = In) : In = t[120];
  let Nn;
  t[121] !== fe || t[122] !== ht || t[123] !== Bt || t[124] !== y.isFetching || t[125] !== K || t[126] !== le || t[127] !== Z || t[128] !== me || t[129] !== oe || t[130] !== ee || t[131] !== et || t[132] !== at || t[133] !== dt || t[134] !== w || t[135] !== Qe || t[136] !== xe || t[137] !== ye || t[138] !== f.hideUsageDollarAmounts ? (Nn = !le && !ye && !f.hideUsageDollarAmounts && at !== null ? Fje(i4k, {
    cannotEnableOnDemand: fe,
    hasUnsavedLimitChanges: DHy({
      savedHardLimit: Qe,
      mode: ee,
      inputValue: oe
    }),
    isHandlingUpgrade: Z,
    isLoadingLimit: K === void 0 || y.isFetching,
    isSavingLimit: w.isPending,
    isTeamManagedLimit: me,
    limitInputValue: oe,
    limitMode: ee,
    onDemandPercentage: et,
    onDemandUpgradeButtonText: at.buttonText,
    onDemandUpgradeClick: ht,
    onDemandUsed: dt,
    onLimitInputChange: ce,
    onLimitModeChange: kt,
    onSaveLimit: Bt,
    savedDisplayLimit: LHy(Qe),
    savedLimitMode: xe
  }) : null, t[121] = fe, t[122] = ht, t[123] = Bt, t[124] = y.isFetching, t[125] = K, t[126] = le, t[127] = Z, t[128] = me, t[129] = oe, t[130] = ee, t[131] = et, t[132] = at, t[133] = dt, t[134] = w, t[135] = Qe, t[136] = xe, t[137] = ye, t[138] = f.hideUsageDollarAmounts, t[139] = Nn) : Nn = t[139];
  let Ln;
  return t[140] !== n || t[141] !== ln || t[142] !== an || t[143] !== pn || t[144] !== In || t[145] !== Nn ? (Ln = l4k(Cce, {
    legacyScrollGutter: n,
    title: "Plan & Usage",
    children: [ln, an, pn, In, Nn]
  }), t[140] = n, t[141] = ln, t[142] = an, t[143] = pn, t[144] = In, t[145] = Nn, t[146] = Ln) : Ln = t[146], Ln;
}
I(), rIe(), Thr(), mi(), mne(), Ec(), Rae();
import { useCallback as k4m, useSyncExternalStore as v4k } from "./react-runtime/react/esm-index-production.js";
import { jsx as ake, jsxs as w4m } from "./react-runtime/react/esm-jsx-runtime-production.js";
var _4k = Ydr.map(e => ({
    value: e.id,
    label: e.label
  })),
  b4k = Xdr.map(e => ({
    value: `${e.value}`,
    label: e.label
  })),
  y4k = r8o.map(e => ({
    value: e.id,
    label: e.label
  }));
function S4k(e, t) {
  return e.voiceModeSpeed === t.voiceModeSpeed && e.voiceModeLanguage === t.voiceModeLanguage && e.voiceModeInputDeviceId === t.voiceModeInputDeviceId;
}
function k4k({
  settingsWorkspace: e
}) {
  const t = qi(pne),
    n = mLa(e),
    i = k4m(() => t.getDefaultVoice(), [t]),
    r = zx(t.onDidChangeDefaultVoice, i),
    s = k4m(() => t.getStoredVoiceSettings(), [t]),
    {
      voiceModeSpeed: o,
      voiceModeLanguage: a,
      voiceModeInputDeviceId: c
    } = zx(t.onDidChangeStoredVoiceSettings, s, {
      isEqual: S4k
    }),
    l = idp({
      speed: o,
      language: a
    }),
    u = l.speed,
    h = tQp(u),
    p = v4k(d7o.subscribe, d7o.getSnapshot),
    g = IX_(p, c);
  return ake(Cce, {
    title: "Voice",
    children: ake(Vv, {
      children: w4m(to.Root, {
        accessibleLabel: "Voice",
        children: [ake(to.Entry, {
          description: "Default voice for voice chats. Changing the voice plays a short sample.",
          label: J5m,
          children: w4m("div", {
            className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
            children: [ake(_1, {
              onValueChange: f => {
                if (f === null) return;
                const v = tdp(f);
                t.pickDefaultVoice(v), n("voice_mode_voice", "voice_mode", v), h.play(v);
              },
              options: _4k,
              placeholder: "Choose a voice",
              placement: "bottom-end",
              value: r ?? null
            }), ake(rp, {
              "aria-label": h.sounding ? "Stop voice sample" : "Play voice sample",
              icon: h.sounding ? "stop-circle" : "speaker-waves",
              iconVariant: "outline",
              onClick: () => h.sounding ? h.stop() : h.play(r ?? gZt.voiceId),
              size: "sm"
            })]
          })
        }), ake(to.Entry, {
          description: "How quickly the voice speaks in voice chats.",
          label: "Speed",
          children: ake(_1, {
            onValueChange: f => {
              if (f === null) return;
              const v = ndp(Number.parseFloat(f));
              t.storeVoiceSetting("voiceModeSpeed", v), n("voice_mode_speed", "voice_mode", v);
            },
            options: b4k,
            placement: "bottom-end",
            value: `${u}`
          })
        }), ake(to.Entry, {
          description: "Language used in voice chats.",
          label: "Language",
          children: ake(_1, {
            onValueChange: f => {
              f !== null && (t.storeVoiceSetting("voiceModeLanguage", f), n("voice_mode_language", "voice_mode", f));
            },
            options: y4k,
            placement: "bottom-end",
            value: l.language
          })
        }), ake(to.Entry, {
          description: "Microphone used in voice chats.",
          label: "Microphone",
          children: ake(_1, {
            onValueChange: f => {
              f !== null && t.storeVoiceSetting("voiceModeInputDeviceId", f);
            },
            options: g.options,
            placement: "bottom-end",
            value: g.value
          })
        }), ake(M9m, {
          placement: "voice",
          settingsWorkspace: e
        })]
      })
    })
  });
}
import { jsx as ZQ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function w4k({
  tab: e,
  workspace: t,
  portalElement: n
}) {
  switch (e) {
    case "general":
      return ZQ(Y3k, {});
    case "plan-usage":
      return ZQ(C4k, {
        workspace: t
      });
    case "chat":
      return ZQ(i8, {
        root: n,
        children: ZQ(C2k, {
          settingsWorkspace: t
        })
      });
    case "browser":
      return ZQ(LOk, {
        settingsWorkspace: t
      });
    case "indexing":
      return ZQ(U5k, {
        settingsWorkspace: t
      });
    case "models":
      return ZQ(i8, {
        root: n,
        children: ZQ(t6k, {
          settingsWorkspace: t
        })
      });
    case "voice":
      return ZQ(i8, {
        root: n,
        children: ZQ(k4k, {
          settingsWorkspace: t
        })
      });
    case "git-prs":
      return ZQ(T4k, {});
    case "beta":
      return ZQ(Q2k, {});
    case "developer":
      return ZQ(uFk, {});
    case "background-composer":
      return ZQ(N2k, {
        workspace: t
      });
    default:
      return eN(e);
  }
}
function C4k({
  workspace: e
}) {
  const t = Ou(e, Gr),
    n = lLk(g9m(i => {
      const r = t.onDidColorThemeChange(i);
      return () => r.dispose();
    }, [t]), () => {
      const {
        type: i
      } = t.getColorTheme();
      return i === ef.DARK || i === ef.HIGH_CONTRAST_DARK;
    });
  return ZQ(p4k, {
    hostThemeType: n ? "dark" : "light"
  });
}
function T4k() {
  const e = b0($f),
    t = qi(hn),
    n = qi(Hh),
    i = g9m(r => {
      const s = t.getEditors(0).filter(({
        editor: o
      }) => o.typeId === "workbench.editor.aisettings.input");
      (async () => {
        for (const o of s) await t.closeEditor(o);
        await n.openComposer(r);
      })();
    }, [n, t]);
  return ZQ(g5k, {
    agentRepositoryService: e,
    openLinkedAgent: i
  });
}
I();
import { useLayoutEffect as E4k, useState as I4k } from "./react-runtime/react/esm-index-production.js";
I(), I();
var x4k = ".cursor-settings-cell-label, .cursor-settings-section-header-title, .ui-field-group__entry-label, .ui-section__title, .mcp-server-item-main-content-name",
  A4k = "cursor-settings-search-highlight",
  C4m = "data-search-highlight",
  T4m = "--ui-search-highlight-background",
  R4k = "var(--cursor-bg-search-match)",
  E4m = 60,
  M4k = 2e3;
function TNa(e, t) {
  const n = [],
    i = e.ownerDocument.defaultView;
  if (i) {
    let s = e.parentElement;
    for (; s;) i.getComputedStyle(s).overflowY === "hidden" && n.push({
      element: s,
      scrollTop: s.scrollTop
    }), s = s.parentElement;
  }
  const r = e.style.scrollMarginTop;
  try {
    e.style.scrollMarginTop = `${t}px`, e.scrollIntoView({
      block: "start",
      inline: "nearest",
      behavior: "auto"
    });
  } finally {
    e.style.scrollMarginTop = r;
    for (const s of n) s.element.scrollTop = s.scrollTop;
  }
}
function D4k(e, t, n) {
  if (n()) return () => {};
  const i = new t.MutationObserver(() => {
    n() && i.disconnect();
  });
  return i.observe(e, {
    childList: !0,
    subtree: !0,
    characterData: !0
  }), () => i.disconnect();
}
var P4k = 200,
  L4k = {
    background: 3100,
    border: 1700
  };
function N4k(e) {
  const t = e.document.getElementById(e.idToScrollTo);
  if (!t) return !1;
  e.skipScrollToId !== !0 && TNa(t, e.scrollPaddingTop ?? E4m);
  const n = e.highlightStyle ?? "background",
    i = t.closest(".cursor-settings-cell") ?? t,
    r = n === "border" ? "cursor-settings-item-border-highlight" : "cursor-settings-item-highlight",
    s = L4k[n];
  return e.window.setTimeout(() => {
    i.classList.add(r), e.window.setTimeout(() => {
      i.classList.remove(r);
    }, s);
  }, P4k), !0;
}
function O4k(e) {
  let t = "";
  for (const n of e.childNodes) n.nodeType === Node.TEXT_NODE && (t += n.textContent ?? "");
  return t.trim();
}
function F4k(e, t) {
  const n = e.querySelectorAll(x4k);
  let i;
  for (const r of n) {
    if (r.textContent?.trim() === t) return r;
    i === void 0 && O4k(r) === t && (i = r);
  }
  return i;
}
function B4k(e) {
  const t = F4k(e.scrollContainer, e.labelFullText);
  if (!t) return !1;
  const n = e.scrollPaddingTop ?? E4m;
  TNa(t, n);
  const i = t.closest(".cursor-settings-cell");
  i && i.focus();
  const r = e.highlightClassName ?? A4k,
    s = e.highlightRemoveDelayMs ?? M4k;
  return t.classList.add(r), t.setAttribute(C4m, "true"), t.style.setProperty(T4m, R4k), e.window.setTimeout(() => {
    t.classList.remove(r), t.removeAttribute(C4m), t.style.removeProperty(T4m);
  }, s), !0;
}
function U4k(e, t, n) {
  if (t.kind === "deepLink") return N4k({
    document: e.ownerDocument,
    idToScrollTo: t.idToScrollTo,
    skipScrollToId: t.skipScrollToId,
    highlightStyle: t.highlightStyle,
    window: n
  });
  const {
    destination: i
  } = t;
  if (i.kind === "element") {
    const r = e.ownerDocument.getElementById(i.id);
    return r === null ? !1 : (TNa(r, 60), r.closest(".cursor-settings-cell")?.focus(), !0);
  }
  return B4k({
    scrollContainer: e,
    labelFullText: i.fullText,
    window: n
  });
}
function $4k(e, t, n) {
  const [i, r] = I4k(() => n.idToScrollTo ? {
    kind: "deepLink",
    idToScrollTo: n.idToScrollTo,
    skipScrollToId: n.skipScrollToId ?? !1,
    highlightStyle: n.highlightStyle ?? "background"
  } : void 0);
  return E4k(() => {
    const s = e.current;
    if (!(i === void 0 || s === null)) return D4k(s, t, () => U4k(s, i, t));
  }, [e, i, t]), r;
}
import { jsx as mie, jsxs as don } from "./react-runtime/react/esm-jsx-runtime-production.js";
var H4k = 710;
function W4k(e) {
  const {
      targetWindow: t
    } = e,
    {
      workspace: n
    } = SHe(),
    i = qi(Wn),
    r = qi(oP),
    s = LPk(),
    o = PPk(Xns),
    a = QDk(X5m(Z => {
      const X = e.account.onDidChange(Z);
      return () => X.dispose();
    }, [e.account]), () => e.account.snapshot),
    c = MPk(),
    {
      navModel: l,
      searchRows: u
    } = DPk(a, c),
    h = Lpe(() => r.dismissedGeneralCustomizeBanner) ?? !1,
    {
      containerRef: p
    } = e,
    [g, f] = $Ar(e.defaultPane ?? XCm),
    v = UzS(g, l.visibleTabs);
  v !== g && f(v);
  const [b, y] = $Ar(!1),
    [w, E] = $Ar(!1),
    x = w && !b,
    {
      contextKeyService: A
    } = e,
    [M] = $Ar(() => e0m.bindTo(A));
  XDk(() => () => M.set(!1), [M]);
  const D = ZDk(null),
    L = X5m(Z => {
      p.current = Z;
      const X = (ee, ne) => {
        E(ee <= H4k), D.current?.style.setProperty("--cursor-settings-pane-viewport-height", `${ne}px`);
      };
      X(Z.getBoundingClientRect().width, Z.clientHeight);
      const K = new t.ResizeObserver(ee => {
        const ne = ee[0]?.contentRect;
        ne && X(ne.width, ne.height);
      });
      K.observe(Z);
      const Q = () => M.set(!0),
        te = () => M.set(!1);
      return Z.addEventListener("focusin", Q), Z.addEventListener("focusout", te), () => {
        p.current = null, K.disconnect(), Z.removeEventListener("focusin", Q), Z.removeEventListener("focusout", te);
      };
    }, [p, M, t]),
    O = $4k(p, t, e),
    F = Z => {
      e.onTabChange?.(Z), O(void 0), Z !== g && (f(Z), p.current !== null && (p.current.scrollTop = 0));
    },
    H = Z => {
      const X = QCm.get(Z);
      if (X !== void 0) {
        e.closeSettings(), i.executeCommand(X);
        return;
      }
      if (HKn(Z)) {
        e.closeSettings(), i.executeCommand(H6n);
        return;
      }
      F(Z);
    },
    B = Z => {
      const X = Z.entry.destination;
      if (X.kind === "tab") {
        H(X.tab);
        return;
      }
      if (X.kind === "command") {
        e.closeSettings(), i.executeCommand(X.commandId);
        return;
      }
      F(X.tab), O({
        kind: "search",
        destination: X
      });
    },
    G = (Z, X) => {
      const K = Z.querySelector(".cursor-settings-sidebar-cell-label");
      (x || K !== null && K.scrollWidth > K.clientWidth) && s.show(Z, X);
    },
    j = rsm({
      membershipType: a.membershipType,
      subscriptionStatus: a.subscriptionStatus,
      isEnterpriseTeam: c.isEnterprise ?? !1,
      teamName: a.teamName
    }),
    q = a.signedIn && a.email !== "" && a.signUpType !== Vq.UNKNOWN,
    z = a.signedIn && a.membershipType === Ji.FREE,
    Y = JDk({
      activeTab: v,
      dismissedGeneralCustomizeBanner: h
    });
  return mie("div", {
    className: "cursor-settings-pane-outer-wrapper outline-hidden!",
    ref: L,
    tabIndex: -1,
    children: don("div", {
      className: `cursor-settings-layout-main ${x ? "cursor-settings-layout-main-compact-sidebar" : ""}`,
      children: [don("div", {
        className: `cursor-settings-sidebar ${x ? "cursor-settings-sidebar-compact" : ""}`,
        ref: D,
        children: [q ? don("div", {
          className: "cursor-settings-sidebar-header",
          onMouseEnter: Z => {
            if (!x) return;
            const X = [a.displayEmail, j].filter(Boolean).join(`
`);
            X !== "" && s.show(Z.currentTarget, X);
          },
          onMouseLeave: s.hide,
          children: [mie("div", {
            className: "cursor-settings-sidebar-avatar",
            children: mie("p", {
              className: "cursor-settings-sidebar-avatar-initial",
              children: a.email.substring(0, 1)
            })
          }), don("div", {
            className: "cursor-settings-sidebar-header-content",
            children: [mie("p", {
              className: "cursor-settings-sidebar-header-email",
              children: a.displayEmail
            }), j ? mie("p", {
              className: "cursor-settings-sidebar-header-plan",
              children: j
            }) : null]
          })]
        }) : null, don("div", {
          className: "cursor-settings-sidebar-content",
          children: [mie(VPk, {
            currentTab: v,
            isCompactSidebar: x,
            navModel: l,
            onActivateTab: H,
            onEscape: () => p.current?.focus(),
            onItemHover: G,
            onItemHoverEnd: s.hide,
            onSearchActiveChange: y,
            onSelectSearchResult: B,
            searchPlaceholder: o === void 0 ? "Search settings" : `Search settings ${o}`,
            searchRows: u,
            targetWindow: t
          }), b ? null : mie("div", {
            className: "cursor-settings-sidebar-cta-stack",
            children: z ? mie(cLk, {
              isCompactSidebar: x
            }) : mie(i8, {
              root: e.portalElement,
              children: mie(rLk, {
                isCompactSidebar: x
              })
            })
          })]
        })]
      }), mie("div", {
        className: "cursor-settings-pane-content",
        children: mie("div", {
          className: `cursor-settings-pane-content-scroll ${x ? "cursor-settings-pane-content-scroll-compact" : ""}`,
          children: don("div", {
            className: `cursor-settings-pane-content-inner ${x ? "cursor-settings-pane-content-inner-compact" : ""} ${Y ? "cursor-settings-pane-content-inner-banner" : ""}`,
            children: [Y ? mie(nPk, {}) : null, JCm(v) ? mie(ylr, {
              boundaryName: `SettingsTabBody:${v}`,
              children: mie(w4k, {
                portalElement: e.portalElement,
                tab: v,
                workspace: n
              })
            }, v) : null]
          })
        })
      })]
    })
  });
}
function G4k({
  element: e,
  instantiationService: t,
  onClose: n,
  props: i
}) {
  const r = Ii(e),
    s = t.createInstance(rLa),
    o = YDk(),
    a = kG_(W4k, {
      ...i,
      closeSettings: () => n?.(),
      account: s,
      containerRef: o,
      contextKeyService: t.invokeFunction(l => l.get(Tn)),
      portalElement: HG.get(r) ?? r.document.body,
      targetWindow: r
    }, e, t),
    c = T_(a, s);
  return {
    focus: () => (o.current ?? e).focus(),
    dispose: () => c.dispose()
  };
}
vR();
var j4k = "workbench.editor.aisettings",
  V4k = Fi("settings-editor-label-icon", Oe.settings, "Icon of the settings editor label."),
  I4m = class GLr extends p0 {
    get typeId() {
      return GLr.ID;
    }
    get resource() {
      return Ae.from({
        scheme: ft.aiSettings,
        path: "cursor/aisettings"
      });
    }
    constructor(t, n, i, r, s) {
      super(), this.openTab = t, this.idToScrollTo = n, this.selectedPluginId = i, this.skipScrollToId = r, this.highlightStyle = s;
    }
    matches(t) {
      return super.matches(t) ? !0 : t instanceof GLr;
    }
    getName() {
      return "Cursor Settings";
    }
    getIcon() {
      return V4k;
    }
    toJSON() {
      return {
        openTab: this.openTab,
        idToScrollTo: this.idToScrollTo,
        selectedPluginId: this.selectedPluginId,
        skipScrollToId: this.skipScrollToId,
        highlightStyle: this.highlightStyle
      };
    }
    static fromJSON(t) {
      return new GLr(t.openTab, t.idToScrollTo, t.selectedPluginId, t.skipScrollToId, t.highlightStyle);
    }
  };
I4m.ID = "workbench.editor.aisettings.input";
var $Jn = I4m,
  hon = class extends jx {
    constructor(e, t, n, i, r, s) {
      super(hon.ID, e, t, n), this._instantiationService = i, this.reactiveStorageService = r, this.uiOverlayService = s, this._pane = this._register(new on());
    }
    createEditor(e) {
      e.classList.add("aichat-pane"), this.aichatContainer = Ze(e, ze(`.${H8c}`)), this.aichatContainer.tabIndex = 0, this.aichatContainer.style.outline = "none", this.aichatContainer.setAttribute("role", "document"), this.aichatContainer.style.width = "100%", this.aichatContainer.style.height = "100%", this.aichatContainer.style.backgroundColor = this.themeService.getColorTheme().getColor(NXt)?.toString() ?? "", this._register(this.themeService.onDidColorThemeChange(t => {
        this.aichatContainer && (this.aichatContainer.style.backgroundColor = this.themeService.getColorTheme().getColor(NXt)?.toString() ?? "");
      }));
    }
    render(e) {
      if (this.aichatContainer === void 0) return;
      const t = {
        ...$zS({
          openTab: e.openTab,
          idToScrollTo: e.idToScrollTo,
          skipScrollToId: e.skipScrollToId,
          highlightStyle: e.highlightStyle
        }),
        onTabChange: n => {
          e.openTab = n, e.idToScrollTo = void 0;
        }
      };
      this._pane.value = G4k({
        element: this.aichatContainer,
        instantiationService: this._instantiationService,
        props: t
      }), e.idToScrollTo = void 0, this.uiOverlayService.setSettingsOpenData(void 0);
    }
    layout(e, t) {}
    async setInput(e, t, n, i) {
      await super.setInput(e, t, n, i), this.updateInputFromStorage(e), this.render(e);
    }
    clearInput() {
      this._pane.clear();
    }
    setEditorVisible(e) {
      const t = this.input;
      this.updateInputFromStorage(t), e && t && this.render(t);
    }
    updateInputFromStorage(e) {
      if (!e) return;
      const t = this.uiOverlayService.settingsOpenData.value;
      t && (e.openTab = t.openTab, e.idToScrollTo = t.idToScrollTo, e.skipScrollToId = t.skipScrollToId, e.highlightStyle = t.highlightStyle);
    }
    focus() {
      super.focus();
      const e = this.uiOverlayService.settingsOpenData.value;
      if (e) {
        const t = this.input;
        t.openTab = e.openTab, t.idToScrollTo = e.idToScrollTo, t.skipScrollToId = e.skipScrollToId, t.highlightStyle = e.highlightStyle, this.render(t);
      }
      this._pane.value ? this._pane.value.focus() : this.aichatContainer?.focus();
    }
  };
hon.ID = j4k, hon = re([C(1, Gr), C(2, _n), C(3, wt), C(4, Co), C(5, m1)], hon);
var ENa = class {
  constructor(e) {
    this.instantiationService = e;
  }
  canSerialize(e) {
    return e instanceof $Jn;
  }
  serialize(e) {
    return JSON.stringify(e.toJSON());
  }
  deserialize(e, t) {
    const n = JSON.parse(t);
    return $Jn.fromJSON(n);
  }
};
ENa = re([C(0, wt)], ENa);
var INa = class extends Ee {
  constructor(e, t, n) {
    super(), this.aiSettingsService = e, this.editorService = t, this.editorGroupsService = n, this.aiSettingsService.addPopupListener(this.renderPopup.bind(this)), this.aiSettingsService.addClosePopupListener(this.dispose.bind(this));
  }
  renderPopup(e, t, n, i) {
    let r = this.editorGroupsService.activeGroup,
      s = this.editorGroupsService.findGroup({
        location: 1
      });
    s || (s = this.editorGroupsService.addGroup(this.editorGroupsService.activeGroup, 3)), r = s, this.editorService.openEditor(new $Jn(n, i), {
      pinned: !0
    }, r);
  }
};
INa = re([C(0, oP), C(1, hn), C(2, ys)], INa), yn.as(Mu.Workbench).registerWorkbenchContribution(INa, 3), I(), Mn(), nt(), ms(), Na(), wo(), g9(), Vn(), Sn(), Ks(), I1();
var x4m = Zu("autorunSettingsRefreshService"),
  xNa = class {
    constructor(e, t, n, i, r, s) {
      tUh(e, t, n, i, r, s);
    }
  };
xNa = re([C(0, Co), C(1, Xs), C(2, _n), C(3, qt), C(4, zr), C(5, kw)], xNa), un(x4m, xNa, 0, 1);
var HJn = class {
  constructor(e) {}
};
HJn.ID = "workbench.contrib.autorunSettings", HJn = re([C(0, x4m)], HJn), ls(HJn.ID, HJn, ds.AfterRestored), I(), fm(), we(), tr(), $u(), ms(), Xn(), V_(), wo(), LNe();
function A4m(e) {
  const t = new URLSearchParams(e.query),
    n = t.get("state")?.trim();
  if (!n) return;
  const i = $Ao(n);
  return i || (t.get("source") === "cloud" ? n : void 0);
}
function q4k(e) {
  const n = new URLSearchParams(e.query).get("code");
  if (!n) return;
  const i = e.query.match(/(?:^|&)code=([^&]*)/);
  return i ? i[1] : n;
}
function z4k(e) {
  if (!Bu.equals(e.authority, LQo) || e.path !== "/oauth/callback" || HWn(e) !== void 0) return !1;
  const t = new URLSearchParams(e.query);
  return !!(A4m(e) && t.get("code"));
}
function K4k(e) {
  if (e instanceof Wo) switch (e.code) {
    case ps.NotFound:
      return "OAuth state not found or expired. Please try connecting again.";
    case ps.InvalidArgument:
      return e.rawMessage || e.message || "Invalid MCP authentication response.";
    case ps.PermissionDenied:
      return "You are not authorized to complete this MCP authentication flow.";
    case ps.DeadlineExceeded:
      return "MCP authentication timed out. Please try again.";
  }
  return e instanceof Error ? e.message : "Failed to complete the MCP authentication flow.";
}
var ANa = class extends Ee {
  constructor(e, t, n) {
    super(), this.cursorAuthenticationService = e, this.notificationService = t, this.logService = n, this._register($Wn.registerHandler({
      canHandleURL: i => z4k(i),
      handleURL: async i => (await this.handleCloudMcpOAuthCallback(i), !0)
    }));
  }
  async handleCloudMcpOAuthCallback(e) {
    const t = A4m(e),
      n = q4k(e);
    if (!t || !n) {
      this.notificationService.error("Missing OAuth callback parameters for cloud MCP authentication.");
      return;
    }
    if (BMh(t)) {
      L9n({
        stateId: t,
        error: gnr
      }), this.notificationService.info(gnr);
      return;
    }
    OMh(t);
    try {
      await (await this.cursorAuthenticationService.dashboardClient()).completeMcpOAuth(new AVi({
        stateId: t,
        authorizationCode: n
      })), FMh(t), this.notificationService.info("MCP authorization complete.");
    } catch (i) {
      const r = K4k(i);
      this.logService.error("[CloudMcpOAuthCallbackContribution] Failed to complete cloud MCP OAuth callback", i), L9n({
        stateId: t,
        error: r
      }), this.notificationService.error(r);
    }
  }
};
ANa = re([C(0, Xs), C(1, pi), C(2, Gn)], ANa), ls("workbench.cloudMcpOAuthCallback", ANa, ds.BlockRestore, {
  disableInGlass: !0
}), Nc(), W0(), wm(), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(hon, hon.ID, "Cursor Settings"), [new uc($Jn)]), yn.as(Bh.EditorFactory).registerEditorSerializer($Jn.ID, ENa), I(), Hr(), pr(), W0(), Nc(), wm(), we(), I(), gn(), Si(), we(), hh(), Qt(), nt(), Vn(), us(), BA(), Bx(), I(), a_(), mi(), mg(), Jt(), br(), Nbe(), xo(), Ct();
import { useEffect as xRr, useMemo as Z4, useState as flt, useSyncExternalStore as R4m } from "./react-runtime/react/esm-index-production.js";
import Y4k from "./react-runtime/react-dom/esm-client-production.js";
I(), Ct(), we(), Mn(), nt();
var M4m = Zu("glassActiveWorkspaceService"),
  X4k = class extends Ee {
    constructor() {
      super(...arguments), this._onDidChangeActiveWorkspace = this._register(new be()), this._onDidChangePreferredWorkspace = this._register(new be()), this.onDidChangeActiveWorkspace = this._onDidChangeActiveWorkspace.event, this.onDidChangePreferredWorkspace = this._onDidChangePreferredWorkspace.event, this._activeLeaseId = 0;
    }
    getActiveWorkspaceIdentifier() {
      return this._activeWorkspaceIdentifier;
    }
    getPreferredWorkspaceIdentifier() {
      return this._preferredWorkspaceIdentifier;
    }
    claimActiveWorkspace(e) {
      const t = ++this._activeLeaseId,
        i = this._activeWorkspaceIdentifier?.id;
      return this._activeWorkspaceIdentifier = e, i !== e.id && this._onDidChangeActiveWorkspace.fire(e), en(() => {
        this._activeLeaseId === t && (this._activeLeaseId = 0, this._activeWorkspaceIdentifier !== void 0 && (this._activeWorkspaceIdentifier = void 0, this._onDidChangeActiveWorkspace.fire(void 0)));
      });
    }
    setPreferredWorkspaceIdentifier(e) {
      this._preferredWorkspaceIdentifier?.id !== e?.id && (this._preferredWorkspaceIdentifier = e, this._onDidChangePreferredWorkspace.fire(e));
    }
  };
un(M4m, X4k, 1, 1), N_(), QG(), I(), xo(), I();