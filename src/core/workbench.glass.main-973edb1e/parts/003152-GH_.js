function GH_(t) {
  const e = IFT(102);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w;
  e[0] !== t ? ({
    title: h,
    subtitle: d,
    currentUsage: p,
    maxUsage: f,
    usageLabel: w,
    upgradeLabel: g,
    onUpgrade: l,
    onDismiss: o,
    visible: _,
    showProgress: b,
    className: i,
    variant: y,
    amountOptions: n,
    selectedAmount: u,
    onAmountSelect: r,
    secondaryActionLabel: c,
    onSecondaryAction: a,
    customAmountValue: S,
    onCustomAmountChange: s,
    ...k
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _, e[16] = b, e[17] = y, e[18] = S, e[19] = k, e[20] = w) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15], b = e[16], y = e[17], S = e[18], k = e[19], w = e[20]);
  const T = h === void 0 ? "Usage Limit" : h,
    I = p === void 0 ? 0 : p,
    A = f === void 0 ? 0 : f,
    P = g === void 0 ? "Upgrade" : g,
    M = _ === void 0 ? !0 : _,
    N = b === void 0 ? !0 : b,
    O = y === void 0 ? "full" : y,
    U = S === void 0 ? "" : S,
    {
      run: j,
      busy: $
    } = QOl(l),
    H = u === "custom",
    W = A > 0 ? I / A : 0,
    z = I >= A;
  let K;
  e[21] !== i ? (K = ["ui-usage-limit-tray", i].filter(Boolean), e[21] = i, e[22] = K) : K = e[22];
  const G = K.join(" ");
  let Y;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (Y = {
    className: "glass-78zum5 glass-dt5ytf glass-1cy8zhl glass-ehausa glass-f6zju3 glass-1xpa7k glass-cnij5n glass-1uhho1l glass-9f619 glass-h8yej3"
  }, e[23] = Y) : Y = e[23];
  const Q = Y;
  let X;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (X = {
    className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-9f619 glass-h8yej3"
  }, e[24] = X) : X = e[24];
  const ee = X;
  let te;
  e[25] === Symbol.for("react.memo_cache_sentinel") ? (te = {
    className: "glass-jyslct glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-1m1144u glass-78zum5 glass-6s0dn4 glass-l56j7k glass-f6zju3 glass-16b7oty glass-cnij5n glass-o7x2bt glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-fegzhi glass-td3vr8 glass-141kqco glass-168fb5i glass-1h3bxu8 glass-17fyfba glass-4anaxw glass-1ywz0vy glass-1arpupx glass-1cyceph glass-18r8qyb glass-1043rbw glass-jbqb8w glass-1iuyybk glass-4fw7np glass-19aaqeu glass-n2mk8z glass-11wthnw glass-20ajya glass-1ypdohk glass-1eaenvl glass-ohsvnc glass-r1ywvz"
  }, e[25] = te) : te = e[25];
  const ie = te;
  let re;
  e[26] === Symbol.for("react.memo_cache_sentinel") ? (re = {
    className: "glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-1m1144u glass-78zum5 glass-6s0dn4 glass-11twubx glass-f6zju3 glass-16b7oty glass-cnij5n glass-o7x2bt glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-td3vr8 glass-1gse70k glass-141kqco glass-1h3bxu8 glass-olz2dy glass-17fyfba glass-1ywz0vy glass-2if0rf glass-1arpupx glass-18r8qyb glass-l3d71w glass-1043rbw glass-jbqb8w glass-4fw7np glass-9f619 glass-shfolx glass-7pq1vu glass-6ekqhr"
  }, e[26] = re) : re = e[26];
  const se = re;
  let oe;
  e[27] === Symbol.for("react.memo_cache_sentinel") ? (oe = {
    className: "glass-2lah0s glass-19aaqeu glass-11wthnw glass-o5v014 glass-87ps6o"
  }, e[27] = oe) : oe = e[27];
  const le = oe;
  let ce;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (ce = {
    className: "glass-jyslct glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-5yr21d glass-euugli glass-h8yej3 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jbqb8w glass-1wd3ewq glass-11wthnw glass-20ajya glass-1t137rt glass-ltfok3"
  }, e[28] = ce) : ce = e[28];
  const ae = ce;
  let de;
  e[29] === Symbol.for("react.memo_cache_sentinel") ? (de = {
    className: "glass-78zum5 glass-dt5ytf glass-1cy8zhl glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-9f619 glass-ehausa glass-h8yej3"
  }, e[29] = de) : de = e[29];
  const ue = de;
  let pe;
  e[30] === Symbol.for("react.memo_cache_sentinel") ? (pe = {
    className: "glass-1feg4er glass-1i4c3av glass-1u78ncy glass-13maa0u"
  }, e[30] = pe) : pe = e[30];
  const me = pe;
  let fe;
  e[31] === Symbol.for("react.memo_cache_sentinel") ? (fe = {
    className: "glass-2b8uid"
  }, e[31] = fe) : fe = e[31];
  const be = fe;
  if (O === "compact") {
    let rt;
    e[32] !== T ? (rt = BU(gi.BannerTitle, {
      children: T
    }), e[32] = T, e[33] = rt) : rt = e[33];
    let Ke;
    e[34] !== d ? (Ke = d ? BU(gi.BannerDescription, {
      children: d
    }) : null, e[34] = d, e[35] = Ke) : Ke = e[35];
    let nt;
    e[36] !== rt || e[37] !== Ke ? (nt = Jht(gi.BannerContent, {
      children: [rt, Ke]
    }), e[36] = rt, e[37] = Ke, e[38] = nt) : nt = e[38];
    let ze;
    e[39] !== a || e[40] !== j || e[41] !== c || e[42] !== $ || e[43] !== P ? (ze = j || a && c ? Jht(gi.BannerActions, {
      children: [a && c ? BU(Fn, {
        variant: "secondary",
        onClick: xe => {
          xe.stopPropagation(), a();
        },
        children: c
      }) : null, j ? BU(Fn, {
        disabled: $,
        variant: "primary",
        onClick: xe => {
          xe.stopPropagation(), j();
        },
        children: $ ? BU(Kks, {}) : P
      }) : null]
    }) : null, e[39] = a, e[40] = j, e[41] = c, e[42] = $, e[43] = P, e[44] = ze) : ze = e[44];
    let ct;
    e[45] !== nt || e[46] !== ze ? (ct = Jht(gi.Banner, {
      children: [nt, ze]
    }), e[45] = nt, e[46] = ze, e[47] = ct) : ct = e[47];
    let ht;
    return e[48] !== G || e[49] !== ct || e[50] !== k || e[51] !== M ? (ht = BU(gi.Root, {
      ...k,
      visible: M,
      maxHeight: 120,
      className: G,
      children: ct
    }), e[48] = G, e[49] = ct, e[50] = k, e[51] = M, e[52] = ht) : ht = e[52], ht;
  }
  let ge;
  e[53] !== j || e[54] !== $ || e[55] !== P ? (ge = j ? BU(Fn, {
    disabled: $,
    onClick: j,
    size: "md",
    variant: "ghost",
    children: $ ? BU(Kks, {}) : P
  }) : void 0, e[53] = j, e[54] = $, e[55] = P, e[56] = ge) : ge = e[56];
  const _e = ge;
  let Ee;
  e[57] !== a || e[58] !== c ? (Ee = a && c ? BU(Fn, {
    onClick: a,
    size: "md",
    variant: "primary",
    children: c
  }) : void 0, e[57] = a, e[58] = c, e[59] = Ee) : Ee = e[59];
  const ye = Ee;
  let Te;
  e[60] !== o || e[61] !== a || e[62] !== c ? (Te = !a && !c && o ? BU(Fn, {
    onClick: o,
    size: "md",
    variant: "ghost",
    children: "Dismiss"
  }) : void 0, e[60] = o, e[61] = a, e[62] = c, e[63] = Te) : Te = e[63];
  const De = ye ?? Te;
  let Re;
  e[64] !== T ? (Re = BU(gi.HeaderTitle, {
    children: T
  }), e[64] = T, e[65] = Re) : Re = e[65];
  let Me;
  e[66] !== d ? (Me = d ? BU(gi.HeaderDescription, {
    children: d
  }) : null, e[66] = d, e[67] = Me) : Me = e[67];
  let Fe;
  e[68] !== Re || e[69] !== Me ? (Fe = Jht(gi.HeaderContent, {
    children: [Re, Me]
  }), e[68] = Re, e[69] = Me, e[70] = Fe) : Fe = e[70];
  let we;
  e[71] !== o ? (we = o ? BU(gi.HeaderTrailing, {
    children: BU(gi.HeaderCloseButton, {
      "aria-label": "Dismiss",
      onClick: o
    })
  }) : null, e[71] = o, e[72] = we) : we = e[72];
  let $e;
  e[73] !== Fe || e[74] !== we ? ($e = Jht(gi.Header, {
    children: [Fe, we]
  }), e[73] = Fe, e[74] = we, e[75] = $e) : $e = e[75];
  let Le;
  e[76] !== n || e[77] !== U || e[78] !== H || e[79] !== r || e[80] !== s || e[81] !== a || e[82] !== u ? (Le = n && n.length > 0 && BU("div", {
    className: ee.className,
    style: ee.style,
    children: n.map(rt => rt.value === "custom" ? H ? Jht("div", {
      className: se.className,
      "data-selected": !0,
      style: se.style,
      children: [BU("span", {
        className: le.className,
        style: le.style,
        children: "$"
      }), BU("input", {
        ref: xFT,
        type: "text",
        inputMode: "numeric",
        pattern: "[0-9]*",
        className: ae.className,
        placeholder: "Amount",
        value: U,
        style: ae.style,
        onChange: Ke => {
          const nt = Ke.target.value.replace(/[^0-9]/g, "");
          s?.(nt);
        },
        onKeyDown: Ke => {
          Ke.key === "Enter" && a && (Ke.preventDefault(), a());
        }
      })]
    }, rt.value) : BU("button", {
      type: "button",
      className: ie.className,
      onClick: () => r?.(rt.value),
      style: ie.style,
      children: rt.label
    }, rt.value) : BU("button", {
      type: "button",
      className: ie.className,
      "data-selected": u === rt.value || void 0,
      onClick: () => r?.(rt.value),
      style: ie.style,
      children: rt.label
    }, rt.value))
  }), e[76] = n, e[77] = U, e[78] = H, e[79] = r, e[80] = s, e[81] = a, e[82] = u, e[83] = Le) : Le = e[83];
  let qe;
  e[84] !== z || e[85] !== W || e[86] !== N || e[87] !== w ? (qe = N && Jht("div", {
    className: ue.className,
    style: ue.style,
    children: [BU(Ig, {
      variant: "bar",
      value: W,
      color: z ? "yellow" : "primary",
      className: me.className,
      fillStyle: qH_.progressBarFill,
      style: me.style
    }), w && BU(Jt, {
      className: be.className,
      color: "tertiary",
      size: "sm",
      style: be.style,
      children: w
    })]
  }), e[84] = z, e[85] = W, e[86] = N, e[87] = w, e[88] = qe) : qe = e[88];
  let Ue;
  e[89] !== Le || e[90] !== qe ? (Ue = BU(gi.Body, {
    children: Jht("div", {
      className: Q.className,
      style: Q.style,
      children: [Le, qe]
    })
  }), e[89] = Le, e[90] = qe, e[91] = Ue) : Ue = e[91];
  const Pe = De ?? _e,
    Oe = De ? _e : void 0;
  let Je;
  e[92] !== Pe || e[93] !== Oe ? (Je = BU(gi.Footer, {
    primaryAction: Pe,
    secondaryAction: Oe
  }), e[92] = Pe, e[93] = Oe, e[94] = Je) : Je = e[94];
  let it;
  return e[95] !== G || e[96] !== $e || e[97] !== Ue || e[98] !== Je || e[99] !== k || e[100] !== M ? (it = Jht(gi.Root, {
    ...k,
    visible: M,
    maxHeight: 280,
    className: G,
    children: [$e, Ue, Je]
  }), e[95] = G, e[96] = $e, e[97] = Ue, e[98] = Je, e[99] = k, e[100] = M, e[101] = it) : it = e[101], it;
}
var qH_,
  AFT = L({
    "usage-limit-tray.react.js"() {
      "use strict";

      E(), Rt(), zct(), qH_ = {
        progressBarFill: {
          kaIpWk: "glass-1i4c3av",
          $$css: !0
        }
      };
    }
  });
import { useCallback as zH_, useEffect as RFT, useRef as PFT } from "./react-runtime/react/esm-index-production.js";
import { jsx as v1e, jsxs as VH_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function KH_({
  announcement: t,
  available: e,
  content: n,
  eventKey: i
}) {
  return {
    announcement: t,
    available: e,
    content: n,
    eventKey: i,
    id: "error",
    shortcuts: !0,
    presentation: {
      closeBehavior: {
        type: "locked"
      },
      type: "blocking"
    }
  };
}
function YH_({
  error: t,
  agentWorkspace: e,
  isTopActionableTray: n = !1,
  renderInPromptHeader: i = !0
}) {
  const r = Qe(Sb),
    s = Qe(iu),
    o = Qe(Lc),
    a = Qe(v$),
    l = zl(a, Me => Me.status()?.resetAtMs),
    c = zl(a, Me => Me.status()?.resetDaysRemaining),
    u = zl(a, Me => Me.status()),
    d = Qe(ts),
    h = zl(d, Me => Me.reactiveMembershipType() === Ur.ENTERPRISE),
    [p, f] = Yie(2e3),
    g = t.visible,
    _ = t.planChoices.length > 0 && !!t.onTierSelect,
    b = t.displayMode === "usage-limit-compact" && !_,
    y = t.displayMode === "usage-limit-full" && !_,
    S = t.onUpgrade,
    k = t.onAmountSelect,
    w = t.onCustomAmountChange,
    T = t.onDismiss,
    I = t.onSecondaryAction,
    A = t.onTierSelect,
    P = Qe(LG),
    M = g && t.displayMode === "weekly-usage-limit";
  RFT(() => {
    if (!M || !T) return;
    const Me = P.onDidPurchaseCredits(T);
    return () => {
      Me.dispose();
    };
  }, [T, M, P]);
  const N = Me => i ? Me : g ? v1e("div", {
      className: "glass-h8yej3 glass-1e66mq1",
      children: Me
    }) : null,
    O = zH_(() => {
      if (!t.requestId) return;
      const Me = [`Request ID: ${t.requestId}`];
      t.errorJson && Me.push(t.errorJson), t.detail && Me.push(t.detail), t.stackTrace ? Me.push(t.stackTrace) : t.errorMessage && t.errorMessage !== t.detail && Me.push(t.errorMessage), r.writeText(Me.join(`
`)), f();
    }, [t.requestId, t.errorJson, t.detail, t.errorMessage, t.stackTrace, r, f]),
    U = zH_(Me => {
      const Fe = Me.target;
      if (!(Fe instanceof HTMLElement)) return;
      const we = Fe.closest("a");
      if (!we) return;
      const $e = we.getAttribute("href");
      if ($e) try {
        const Le = st.parse($e);
        if (Le.scheme === "command") {
          if (Me.preventDefault(), Me.stopPropagation(), !t.allowCommandLinks) return;
          const qe = Le.query ? JSON.parse(decodeURIComponent(Le.query)) : [],
            Ue = Array.isArray(qe) ? qe : [qe];
          s.executeCommand(Le.path, ...Ue);
        }
      } catch (Le) {
        o.warn("[ErrorTray] Failed to handle command link:", $e, Le);
      }
    }, [s, t.allowCommandLinks, o]),
    $ = t.buttons.find(Me => Me.variant === "primary") ?? t.buttons[t.buttons.length - 1],
    H = t.buttons.find(Me => Me !== $ && Me.variant === "secondary"),
    W = t.buttons.find(Me => Me !== $ && Me.variant === "text"),
    z = H ?? W,
    K = !!(t.showRequestId && t.requestId),
    G = !!$?.onClick,
    Y = K && !z,
    Q = K && !!z,
    X = p ? "Copied!" : "Copy ID",
    ee = z?.label ?? (Y ? X : void 0),
    te = z?.onClick ?? (Y ? O : void 0),
    ie = Q ? v1e(Fn, {
      onClick: O,
      size: "sm",
      variant: "text",
      children: X
    }) : void 0,
    re = te ? v1e(Fn, {
      onClick: te,
      size: "sm",
      variant: "text",
      children: ee
    }) : void 0,
    se = G ? v1e(Fn, {
      onClick: $?.onClick,
      variant: "primary",
      children: $?.label ?? "OK"
    }) : void 0,
    oe = !!(ie || re || se),
    le = t.displayMode === "weekly-usage-limit",
    ce = PFT(null),
    ae = le ? () => ce.current?.primary?.() : b || y ? S : $?.onClick,
    de = le ? () => ce.current?.secondary?.() : b ? I : y ? I ?? T : oe ? te ?? T : void 0;
  du("trayPrimaryActionRequested", () => {
    !n || !g || ae?.();
  }), du("traySecondaryActionRequested", () => {
    !n || !g || de?.();
  });
  const me = t.displayMode,
    fe = me === "usage-limit-compact" || me === "usage-limit-full",
    be = t.isModelSwitchRequired,
    ge = LKe(Mpe, "group", (fe || be) && g && !h),
    _e = _l("limit_hit_ui_kill_switch"),
    Ee = PCe({
      group: ge,
      killSwitch: _e,
      isEnterprise: h
    });
  if (le) return N(v1e($H_, {
    agentWorkspace: e,
    source: t,
    trayActionsRef: ce,
    visible: g
  }));
  if (Ee && be) {
    const Me = caf({
      limitType: t.limitType,
      polled: u
    });
    return N(v1e(O$s, {
      onLimitApplied: T,
      status: Me,
      visible: g
    }));
  }
  if (Ee && fe) {
    const Me = laf({
      dismissible: !!T,
      canAdjustOnDemand: t.displayMode === "usage-limit-full",
      limitType: t.limitType,
      resetAtMs: l,
      resetDaysRemaining: c,
      polled: u
    });
    return N(v1e(O$s, {
      onLimitApplied: T,
      onUpgradeOverride: S,
      status: Me,
      visible: g
    }));
  }
  if (b) return N(v1e(GH_, {
    onSecondaryAction: I,
    onUpgrade: S,
    secondaryActionLabel: t.secondaryActionLabel,
    subtitle: t.subtitle ?? t.detail,
    title: t.title,
    upgradeLabel: t.upgradeLabel,
    variant: "compact",
    visible: g
  }));
  if (y) return N(v1e(GH_, {
    amountOptions: t.amountOptions,
    currentUsage: t.currentUsage,
    customAmountValue: t.customAmountValue,
    maxUsage: t.maxUsage,
    onAmountSelect: k,
    onCustomAmountChange: w,
    onDismiss: T,
    onSecondaryAction: I,
    onUpgrade: S,
    secondaryActionLabel: t.secondaryActionLabel,
    selectedAmount: t.selectedAmount,
    showProgress: t.maxUsage > 0,
    subtitle: t.subtitle ?? t.detail,
    title: t.title,
    upgradeLabel: t.upgradeLabel,
    usageLabel: t.usageLabel,
    variant: "full",
    visible: g
  }));
  const ye = t.buttons.filter(Me => Me !== $ && Me !== z),
    Te = t.showRequestId && t.requestId ? `${t.detail} Request ID: ${t.requestId}` : t.detail,
    Ce = t.detailParagraphs !== void 0 ? VH_("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1oot3zn",
      children: [t.detailParagraphs.map((Me, Fe) => v1e(Jt, {
        as: "p",
        color: "secondary",
        size: "sm",
        children: Me
      }, Fe)), t.showRequestId && t.requestId ? VH_(Jt, {
        as: "p",
        color: "secondary",
        size: "sm",
        children: ["Request ID: ", t.requestId]
      }) : null]
    }) : v1e("div", {
      onClick: U,
      children: v1e(hT, {
        size: "sm",
        children: Te
      })
    }),
    De = _ ? t.planChoices.map(Me => ({
      description: [Me.sublabel, Me.description].filter(Boolean).join(" \u2014 ") || void 0,
      id: Me.value,
      label: Me.label,
      selected: t.selectedTier === Me.value
    })) : void 0,
    Re = ye.length > 0 ? ye.map(Me => {
      const Fe = Me.onClick,
        we = Me.variant === "primary" ? "primary" : "outline";
      return v1e(Fn, {
        align: "left",
        onClick: Fe,
        size: "sm",
        variant: we,
        children: Me.label
      }, `${Me.label}-${Me.variant}-${Me.onClick?.name ?? "anonymous"}`);
    }) : void 0;
  return N(v1e(bCn, {
    additionalContent: Re,
    body: Ce,
    cancelAction: re,
    dismissAction: T ? {
      onClick: T,
      "aria-label": "Dismiss error"
    } : void 0,
    leadingAction: ie,
    maxHeight: 200,
    onOptionSelect: A,
    options: De,
    submitAction: se,
    title: t.title,
    visible: g
  }));
}
var XH_ = L({
  "error-tray.react.js"() {
    "use strict";

    E(), Rt(), Sn(), Hm(), LV(), Ebe(), pG(), Rs(), k1(), y7(), pu(), Yn(), zf(), _Be(), S1(), Dp(), Cu(), HH_(), WH_(), AFT();
  }
});
import { useCallback as QH_, useEffect as MFT, useRef as zMc, useState as F$s } from "./react-runtime/react/esm-index-production.js";
function DFT(t) {
  try {
    const e = JSON.parse(t),
      n = typeof e.timestamp == "number" ? e.timestamp : Date.now(),
      i = new Date(n).toLocaleTimeString(void 0, {
        hour12: !1
      }),
      r = typeof e.message == "string" ? e.message : typeof e.location == "string" ? e.location : t.trim();
    return {
      timestampLabel: i,
      message: r
    };
  } catch {
    return {
      timestampLabel: new Date().toLocaleTimeString(void 0, {
        hour12: !1
      }),
      message: t.trim()
    };
  }
}
function NFT(t, e) {
  const [n, i] = F$s([]),
    [r, s] = F$s(0),
    [o, a] = F$s(),
    l = zMc(void 0),
    c = zMc(0),
    u = zMc(!1),
    d = Np(e, a_),
    h = Np(e, r9),
    p = Np(e, J_),
    f = t && h && p ? t : void 0,
    [g, _] = F$s({
      sessionComposerId: f,
      pathService: h,
      workspaceContextService: p,
      fileService: d
    });
  (g.sessionComposerId !== f || g.pathService !== h || g.workspaceContextService !== p || g.fileService !== d) && (_({
    sessionComposerId: f,
    pathService: h,
    workspaceContextService: p,
    fileService: d
  }), i([]), s(0), a(void 0));
  const b = QH_(() => {
      i([]), s(0), c.current = 0, !(!l.current || !d) && d.writeFile(l.current, Ar.fromString("")).catch(() => {});
    }, [d]),
    y = QH_(async () => {
      const S = l.current;
      if (!(!S || !d || u.current)) {
        u.current = !0;
        try {
          if (!(await d.exists(S)) || l.current !== S) return;
          const k = (await d.readFile(S)).value.toString();
          if (l.current !== S || (c.current > k.length && (c.current = 0, s(0), i([])), k.length <= c.current)) return;
          const w = k.slice(c.current);
          c.current = k.length;
          const T = w.split(`
`).filter(I => I.trim()).map(DFT);
          if (T.length === 0) return;
          i(I => {
            const A = [...I, ...T];
            return A.length > VMc ? A.slice(A.length - VMc) : A;
          }), s(I => I + T.length);
        } catch {} finally {
          u.current = !1;
        }
      }
    }, [d]);
  return MFT(() => {
    if (!t || !h || !p) {
      l.current = void 0, c.current = 0;
      return;
    }
    let S = !1;
    l.current = void 0, c.current = 0;
    const k = T => {
        S || (l.current = T, a(T.fsPath), y());
      },
      w = p.getWorkspace().folders;
    return w.length > 0 ? k(rPf(w[0].uri, t)) : h.userHome().then(T => {
      S || k(sPf(T, t));
    }), () => {
      S = !0, l.current = void 0;
    };
  }, [t, h, p, y]), RDe(y, t && e && o ? ZH_ : null), !t || !e ? JH_ : {
    logLines: n,
    totalCount: r,
    logFilePath: o,
    clearLogs: b
  };
}
var VMc,
  ZH_,
  JH_,
  LFT = L({
    "use-debug-logs.react.js"() {
      "use strict";

      E(), q$(), za(), vv(), Sd(), Bze(), PDe(), Yn(), VMc = 100, ZH_ = 500, JH_ = {
        logLines: [],
        totalCount: 0,
        logFilePath: void 0,
        clearLogs: () => {}
      };
    }
  });
import { c as OFT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function FFT(t) {
  if (!t) return vWi;
  const e = t.data,
    n = jNi(e);
  if (!n) return vWi;
  const i = e.conversationMap[n.bubbleId]?.text;
  if (!i) return vWi;
  const r = gks(i);
  return r.found ? {
    reproSteps: r,
    sourceBubbleId: n.bubbleId
  } : vWi;
}
function BFT(t) {
  const e = OFT(15),
    {
      agentReference: n,
      onSubmit: i
    } = t,
    r = n?.composerDataHandle,
    s = zl(r, FFT),
    a = zu(n?.header.status ?? eW_) === "in_progress";
  let l;
  e: {
    if (s.reproSteps.found && s.reproSteps.isOpen && !a) {
      let b;
      e[0] !== s.reproSteps ? (b = {
        ...s.reproSteps,
        isOpen: !1
      }, e[0] = s.reproSteps, e[1] = b) : b = e[1], l = b;
      break e;
    }
    l = s.reproSteps;
  }
  const c = l,
    u = zl(r, UFT),
    d = c.found && !u;
  let h;
  e[2] !== r || e[3] !== i || e[4] !== s.sourceBubbleId ? (h = b => {
    if (!r || !s.sourceBubbleId) return;
    const y = CPg(r.data, s.sourceBubbleId, b);
    i(b, y);
  }, e[2] = r, e[3] = i, e[4] = s.sourceBubbleId, e[5] = h) : h = e[5];
  const p = h;
  let f;
  e[6] !== i ? (f = b => {
    i(b);
  }, e[6] = i, e[7] = f) : f = e[7];
  const g = f;
  let _;
  return e[8] !== a || e[9] !== g || e[10] !== p || e[11] !== s.sourceBubbleId || e[12] !== c || e[13] !== d ? (_ = {
    visible: d,
    reproSteps: c,
    isStreaming: a,
    sourceBubbleId: s.sourceBubbleId,
    onProceed: p,
    onMarkFixed: g
  }, e[8] = a, e[9] = g, e[10] = p, e[11] = s.sourceBubbleId, e[12] = c, e[13] = d, e[14] = _) : _ = e[14], _;
}
function UFT(t) {
  if (!t) return !1;
  const e = t.data.fullConversationHeadersOnly;
  for (let n = e.length - 1; n >= 0; n--) {
    const i = e[n];
    if (i.type === qr.AI) return !!t.data.conversationMap[i.bubbleId]?.errorDetails;
  }
  return !1;
}
var eW_,
  vWi,
  jFT = L({
    "use-debug-reproduction-tray.react.js"() {
      "use strict";

      E(), ju(), _3n(), kd(), zf(), eW_ = {
        value: "done",
        onChange: () => ({
          dispose: () => {}
        })
      }, vWi = {
        reproSteps: {
          found: !1,
          isOpen: !1,
          content: ""
        },
        sourceBubbleId: void 0
      };
    }
  });
import { c as KMc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as _Wi, useEffect as C7n, useMemo as tW_, useRef as YMc, useState as bWi, useSyncExternalStore as $FT } from "./react-runtime/react/esm-index-production.js";
function HFT(t, e) {
  if (!t) return ZMc;
  const n = sFv(t.data, e);
  return {
    entry: n.actionHistory.find(r => r.isActive && !r.hasSubmittedProceedFollowup) ?? null,
    readiness: n
  };
}
function XMc(t, e) {
  const n = KMc(8),
    r = zu(t?.header.status ?? nW_) === "in_progress",
    s = i5n();
  let o;
  n[0] !== e || n[1] !== s || n[2] !== r ? (o = u => e ? HFT(u, {
    generalizedEnvSetupEnabled: s,
    isAgentRunning: r
  }) : ZMc, n[0] = e, n[1] = s, n[2] = r, n[3] = o) : o = n[3];
  const a = o,
    l = O2(t?.composerDataHandle, a);
  let c;
  return n[4] !== s || n[5] !== r || n[6] !== l ? (c = {
    generalizedEnvSetupEnabled: s,
    isAgentRunning: r,
    trayData: l
  }, n[4] = s, n[5] = r, n[6] = l, n[7] = c) : c = n[7], c;
}
function WFT(t) {
  const {
    actionSignatureHash: e,
    hasIncompleteDisposition: n,
    scopeId: i
  } = t;
  return n ? [`env_setup_continue_without_unblocking_submitted:${i}:${e}`, `env_setup_continue_without_testing_submitted:${i}:${e}`] : [`env_setup_unblock_agent_submitted:${i}:${e}`, `env_setup_unlock_testing_submitted:${i}:${e}`];
}
function GFT({
  agentReference: t,
  enabled: e = !0,
  isEgressLockedByAdmin: n = !1,
  onOpenExternalAction: i,
  onOpenTarget: r,
  onSubmitError: s,
  onViewEnvironment: o
}) {
  const a = Qe(Zr),
    {
      trayData: l
    } = XMc(t, e),
    c = l.entry,
    [u, d] = bWi(() => new Set()),
    [h, p] = bWi({}),
    [f, g] = bWi(!1),
    _ = YMc(!1),
    b = YMc(null),
    y = YMc({
      generation: 0,
      cleared: new Set(),
      dispositions: {}
    }),
    [S, k] = bWi(c?.id),
    [w, T] = bWi(0);
  S !== c?.id && (k(c?.id), T(w + 1), d(new Set()), p({}));
  const I = tW_(() => c ? d$k(c.actions, {
      isEgressLockedByAdmin: n
    }) : [], [c, n]),
    A = tW_(() => I.filter($ => !u.has($.key)), [I, u]),
    P = l.readiness.hasBlockingActions && A.length > 0 && c?.hasSubmittedProceedFollowup !== !0;
  C7n(() => {
    if (!P || !t || !c) return;
    const $ = `${t.header.id}:${c.id}`;
    QMc.has($) || (QMc.add($), $rT(a, {
      actionCount: c.actions.length,
      actionRequestId: c.id,
      bcId: t.header.id,
      requestIndex: c.requestIndex
    }));
  }, [t, a, c, P]), C7n(() => {
    if (!P || !t || !c) return;
    const $ = `${t.header.id}:blocking_action_tray:${c.id}`;
    Min.has($) || (Min.add($), z7s(a, {
      bcId: t.header.id,
      surface: "blocking_action_tray"
    }));
  }, [t, a, c, P]);
  const M = _Wi(async $ => {
    if (!t) return !1;
    if (_.current) return b.current = $, !0;
    const H = m$k({
      actions: $.actions
    }, $.dispositions);
    _.current = !0, g(!0);
    try {
      await t.submitMessage(H);
      const W = Object.values($.dispositions).some(z => z !== "completed");
      for (const z of WFT({
        actionSignatureHash: $.actionSignatureHash,
        hasIncompleteDisposition: W,
        scopeId: t.header.id
      })) Ut.localStorage.setItem(z, "true");
      return !0;
    } catch (W) {
      return s?.(W instanceof Error ? W.message : "Failed to tell Cursor to continue."), !1;
    } finally {
      _.current = !1, g(!1);
    }
  }, [t, s]);
  C7n(() => {
    if (_.current) return;
    const $ = b.current;
    $ && (b.current = null, M($));
  }, [M]);
  const N = _Wi(async ($, H) => {
    if (!c) return;
    y.current.generation !== w && (y.current = {
      generation: w,
      cleared: new Set(),
      dispositions: {}
    });
    const W = y.current;
    if (W.cleared.has($)) return;
    const z = W.cleared,
      K = W.dispositions,
      G = I.find(te => te.key === $),
      Y = new Set([...W.cleared, $]),
      Q = {
        ...W.dispositions,
        [$]: H
      };
    W.cleared = Y, W.dispositions = Q, d(Y), p(Q);
    const X = I.filter(te => !Y.has(te.key)).length,
      ee = H === "completed" && G !== void 0 && t ? {
        actionRequestId: c.id,
        actionType: qrT({
          entry: c,
          item: G
        }),
        bcId: t.header.id,
        itemCount: 1,
        requestIndex: c.requestIndex
      } : void 0;
    if (X === 0) {
      const te = c.actions.filter(se => Q[Eal(se)] !== "completed").length,
        ie = te > 0;
      (await M({
        actionSignatureHash: c.actionSignatureHash,
        actions: c.actions,
        dispositions: Q
      })) && t ? (ee && b2_(a, ee), ie && (HrT(a, {
        actionRequestId: c.id,
        bcId: t.header.id,
        remainingActionCount: te,
        requestIndex: c.requestIndex
      }), WrT(a, {
        actionRequestId: c.id,
        bcId: t.header.id,
        remainingActionCount: te,
        requestIndex: c.requestIndex
      })), GrT(a, {
        actionRequestId: c.id,
        bcId: t.header.id,
        requestIndex: c.requestIndex,
        resolution: ie ? "continue_without_unblocking" : "unblock_agent"
      })) : (W.cleared = z, W.dispositions = K, d(z), p(K));
    } else ee && b2_(a, ee);
  }, [t, I, a, w, c, M]);
  eR_(Ut, WTc, $ => {
    const {
      detail: H
    } = $;
    !H?.itemKey || H.agentId !== t?.header.id || N(H.itemKey, "completed");
  });
  const O = _Wi($ => {
      const H = I.find(W => W.key === $);
      if (H) {
        if (H.target === null && H.primaryResolveDisposition === "completed" && i !== void 0) {
          i(H);
          return;
        }
        if (H.primaryResolveDisposition !== void 0) {
          N(H.key, H.primaryResolveDisposition);
          return;
        }
        H.target !== null && r(H.target);
      }
    }, [I, N, i, r]),
    U = _Wi($ => {
      N($, "completed");
    }, [N]),
    j = _Wi($ => {
      const H = I.find(W => W.key === $);
      H?.secondaryLabel && N(H.key, H.secondaryResolveDisposition ?? "skipped");
    }, [I, N]);
  return {
    isSubmittingFollowup: f,
    items: A,
    onCompleteExternalAction: U,
    onViewEnvironment: o,
    onPrimary: O,
    onSecondary: j,
    visible: P
  };
}
function qFT(t) {
  const e = KMc(18),
    {
      agentReference: n,
      enabled: i,
      onViewEnvironment: r
    } = t,
    s = i === void 0 ? !0 : i,
    o = Qe(Zr),
    {
      generalizedEnvSetupEnabled: a,
      isAgentRunning: l,
      trayData: c
    } = XMc(n, s),
    u = n?.header.id,
    {
      hasBeenSaveReady: d,
      markSaveReady: h
    } = F2_(u ?? ""),
    p = s && c.readiness.isSaveEnvironmentReady;
  let f, g;
  e[0] !== u || e[1] !== p || e[2] !== h ? (f = () => {
    u !== void 0 && p && h();
  }, g = [u, p, h], e[0] = u, e[1] = p, e[2] = h, e[3] = f, e[4] = g) : (f = e[3], g = e[4]), C7n(f, g);
  const _ = d && (a ? c.readiness.hasSuccessfulEnvironmentJsonProposal : c.readiness.hasSetupVmEnvironmentToolResult);
  let b;
  e[5] !== u ? (b = () => u !== void 0 && Din.bcIds.has(u), e[5] = u, e[6] = b) : b = e[6];
  const y = $FT(Din.subscribe, b);
  let S;
  e[7] !== u ? (S = () => {
    u !== void 0 && Din.dismiss(u);
  }, e[7] = u, e[8] = S) : S = e[8];
  const k = S,
    w = s && l && !c.readiness.hasBlockingActions && !_ && !y;
  let T, I;
  e[9] !== n || e[10] !== o || e[11] !== w ? (T = () => {
    if (!w || !n) return;
    const P = `${n.header.id}:in_progress_tray`;
    Min.has(P) || (Min.add(P), z7s(o, {
      bcId: n.header.id,
      surface: "in_progress_tray"
    }));
  }, I = [n, o, w], e[9] = n, e[10] = o, e[11] = w, e[12] = T, e[13] = I) : (T = e[12], I = e[13]), C7n(T, I);
  let A;
  return e[14] !== k || e[15] !== w || e[16] !== r ? (A = {
    onDismiss: k,
    onViewEnvironment: r,
    visible: w
  }, e[14] = k, e[15] = w, e[16] = r, e[17] = A) : A = e[17], A;
}
function zFT(t) {
  const e = KMc(34),
    {
      agentReference: n,
      enabled: i,
      onReview: r,
      onSave: s
    } = t,
    o = i === void 0 ? !0 : i,
    a = Qe(Zr),
    {
      repoUrls: l
    } = G$(n?.header),
    c = Q7s(l[0] ?? "");
  let u;
  e[0] !== c.candidateRepoUrls || e[1] !== l ? (u = D2_(l, c.candidateRepoUrls), e[0] = c.candidateRepoUrls, e[1] = l, e[2] = u) : u = e[2];
  const d = u,
    {
      generalizedEnvSetupEnabled: h,
      isAgentRunning: p,
      trayData: f
    } = XMc(n, o),
    g = o && n !== void 0;
  let _;
  e[3] !== g ? (_ = {
    enabled: g
  }, e[3] = g, e[4] = _) : _ = e[4];
  const b = _3s(n?.header.id, _),
    y = o && n !== void 0;
  let S;
  e[5] !== p || e[6] !== y ? (S = {
    enabled: y,
    isAgentRunning: p
  }, e[5] = p, e[6] = y, e[7] = S) : S = e[7];
  const k = hFv(n?.header.id, S),
    w = o && l.length > 0;
  let T;
  e[8] !== w ? (T = {
    enabled: w,
    includeEnvironmentJson: !0
  }, e[8] = w, e[9] = T) : T = e[9];
  const I = Gsc(T);
  let A;
  e[10] !== n ? (A = n?.header.id !== void 0 ? [n.header.id] : [], e[10] = n, e[11] = A) : A = e[11];
  const P = o && n !== void 0;
  let M;
  e[12] !== P ? (M = {
    enabled: P,
    usePrimary: !0
  }, e[12] = P, e[13] = M) : M = e[13];
  const N = zsc(A, M),
    O = b.data?.sourceKind,
    U = O === cPe.DATABASE_USER || O === cPe.DATABASE_TEAM;
  let j, $;
  if (e[14] !== n || e[15] !== b.data || e[16] !== I.data?.environments || e[17] !== d || e[18] !== N) {
    const te = n?.header.id === void 0 ? void 0 : N.data?.get(n.header.id),
      ie = b.data?.snapshotId ?? te?.snapshotId ?? (b.data?.environmentJson === void 0 ? void 0 : cgf(b.data.environmentJson)?.snapshotId);
    j = pas({
      environments: v3s(I.data?.environments, iV.PERSONAL),
      normalizeRepoUrl: cg,
      repoUrls: d,
      setupRunSnapshotId: ie
    }) !== void 0, $ = pas({
      environments: v3s(I.data?.environments, iV.TEAM),
      normalizeRepoUrl: cg,
      repoUrls: d,
      setupRunSnapshotId: ie
    }), e[14] = n, e[15] = b.data, e[16] = I.data?.environments, e[17] = d, e[18] = N, e[19] = j, e[20] = $;
  } else j = e[19], $ = e[20];
  const W = U || j || $ !== void 0,
    z = b.isLoading || b.isFetching || k.isLoading || k.isFetching || I.isLoading || I.isFetching || N.isLoading || N.isFetching,
    K = f.readiness.isSaveEnvironmentReady && !f.readiness.hasBlockingActions && !p && !z && !W;
  let G;
  e[21] !== k.data?.saveReadyTrayVariant || e[22] !== h ? (G = k.data?.saveReadyTrayVariant ?? rFv(void 0, {
    generalizedEnvSetupEnabled: h
  }), e[21] = k.data?.saveReadyTrayVariant, e[22] = h, e[23] = G) : G = e[23];
  const Y = G;
  let Q, X;
  e[24] !== n || e[25] !== a || e[26] !== K ? (Q = () => {
    if (!K || !n) return;
    const te = `${n.header.id}:save_ready_tray`;
    Min.has(te) || (Min.add(te), z7s(a, {
      bcId: n.header.id,
      surface: "save_ready_tray"
    }));
  }, X = [n, a, K], e[24] = n, e[25] = a, e[26] = K, e[27] = Q, e[28] = X) : (Q = e[27], X = e[28]), C7n(Q, X);
  let ee;
  return e[29] !== K || e[30] !== r || e[31] !== s || e[32] !== Y ? (ee = {
    onReview: r,
    onSave: s,
    variant: Y,
    visible: K
  }, e[29] = K, e[30] = r, e[31] = s, e[32] = Y, e[33] = ee) : ee = e[33], ee;
}
var nW_,
  QMc,
  Min,
  Din,
  iW_,
  ZMc,
  VFT = L({
    "use-environment-setup-blocked-tray.react.js"() {
      "use strict";

      E(), lp(), Hu(), Ns(), S_(), Ss(), B2_(), e5n(), i8s(), DTc(), r5n(), vdt(), tR_(), GG(), kd(), Z7s(), Yn(), zf(), nW_ = {
        value: "done",
        onChange: () => ({
          dispose: () => {}
        })
      }, QMc = new Set(), Min = new Set(), Din = {
        bcIds: new Set(),
        listeners: new Set(),
        version: 0,
        dismiss(t) {
          this.bcIds.add(t), this.version++;
          for (const e of this.listeners) e();
        },
        subscribe: t => (Din.listeners.add(t), () => {
          Din.listeners.delete(t);
        }),
        getVersion: () => Din.version
      }, iW_ = {
        actionHistory: [],
        hasBlockingActions: !1,
        isSaveEnvironmentReady: !1
      }, ZMc = {
        entry: null,
        readiness: {
          ...iW_,
          hasSetupVmEnvironmentToolResult: !1,
          hasSuccessfulEnvironmentJsonProposal: !1
        }
      };
    }
  });
function KFT(t) {
  return t.hasGeneralizedEnvironmentSetupWorkspace && !t.isDedicatedEnvironmentSetupAgent && !t.handledAgentIds.has(t.agentId);
}
function rW_(t) {
  KFT({
    agentId: t.agentId,
    handledAgentIds: JMc,
    hasGeneralizedEnvironmentSetupWorkspace: t.hasGeneralizedEnvironmentSetupWorkspace,
    isDedicatedEnvironmentSetupAgent: t.isDedicatedEnvironmentSetupAgent
  }) && t.onReveal() && JMc.add(t.agentId);
}
var JMc,
  sW_ = L({
    "generalized-environment-setup-workspace.js"() {
      "use strict";

      E(), JMc = new Set();
    }
  });
import { c as eDc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as oW_ } from "./react-runtime/react/esm-index-production.js";