function rKt(r) {
  const e = vEt(54);
  let a, s, l, u, p, m, b, g, _, k, x, C, E, A, $, I, R, M, P;
  if (e[0] !== r) {
    const {
      children: Ce,
      checked: Ae,
      disabled: Se,
      closeOnSelect: je,
      description: He,
      priority: Ue,
      label: et,
      onChange: ut,
      indicator: nt,
      tooltip: Ve,
      tooltipDisabled: Ie,
      tooltipOpenDelay: De,
      tooltipSurface: Ze,
      ref: Ge,
      onAuxClick: at,
      onAuxClickCapture: Me,
      onMouseDown: We,
      part: re,
      leading: Je,
      trailing: rt,
      indicatorPosition: lt,
      ...Fe
    } = r;
    s = Ce, a = Ae, C = Se, E = je, l = He, A = Ue, u = et, g = ut, $ = nt, R = Ve, I = Ie, M = De, P = Ze, x = Ge, m = at, b = Me, _ = We, k = re, p = Fe, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g, e[9] = _, e[10] = k, e[11] = x, e[12] = C, e[13] = E, e[14] = A, e[15] = $, e[16] = I, e[17] = R, e[18] = M, e[19] = P;
  } else a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7], g = e[8], _ = e[9], k = e[10], x = e[11], C = e[12], E = e[13], A = e[14], $ = e[15], I = e[16], R = e[17], M = e[18], P = e[19];
  const j = C === void 0 ? !1 : C,
    L = E === void 0 ? !1 : E,
    z = A === void 0 ? "primary" : A,
    B = $ === void 0 ? "checkbox" : $,
    F = I === void 0 ? !1 : I,
    {
      indicatorPosition: q,
      leading: H,
      trailing: Z
    } = iOr(r);
  let V;
  e[20] !== m || e[21] !== b || e[22] !== _ ? (V = {
    onAuxClick: m,
    onAuxClickCapture: b,
    onMouseDown: _
  }, e[20] = m, e[21] = b, e[22] = _, e[23] = V) : V = e[23];
  const {
      isChecked: K,
      handleAuxClick: X,
      handleAuxClickCapture: J,
      handleClick: te,
      handleChange: ne,
      handleMouseDown: ie
    } = rOr(a, g, k, V),
    W = HZt({
      indicatorPosition: q,
      indicator: mFr(B, K, j),
      leading: H,
      trailing: Z
    }),
    oe = B === "switch" && q === "trailing" ? "switch" : void 0;
  let le;
  e[24] !== s || e[25] !== l || e[26] !== W.leading || e[27] !== W.trailing || e[28] !== oe ? (le = GX(HC, {
    leading: W.leading,
    trailing: W.trailing,
    trailingKind: oe,
    description: l,
    children: s
  }), e[24] = s, e[25] = l, e[26] = W.leading, e[27] = W.trailing, e[28] = oe, e[29] = le) : le = e[29];
  const Q = le,
    ce = B === "switch" ? "menu-toggle-row" : "menu-row",
    de = l != null || void 0,
    pe = z === "tertiary" ? z : void 0;
  let ye;
  e[30] !== Q || e[31] !== R || e[32] !== F || e[33] !== M || e[34] !== P ? (ye = R == null ? void 0 : GX(VQ, {
    content: R,
    disabled: F,
    openDelay: M,
    surface: P ?? "default",
    children: GX("div", {
      children: Q
    })
  }), e[30] = Q, e[31] = R, e[32] = F, e[33] = M, e[34] = P, e[35] = ye) : ye = e[35];
  let ue;
  e[36] === Symbol.for("react.memo_cache_sentinel") ? (ue = _n(XP), e[36] = ue) : ue = e[36];
  const ge = R == null ? Q : void 0;
  let we;
  return e[37] !== L || e[38] !== j || e[39] !== X || e[40] !== J || e[41] !== ne || e[42] !== te || e[43] !== ie || e[44] !== K || e[45] !== u || e[46] !== p || e[47] !== x || e[48] !== pe || e[49] !== ye || e[50] !== ge || e[51] !== ce || e[52] !== de ? (we = GX(gh.CheckboxItem, {
    ...p,
    ref: x,
    checked: K,
    closeOnClick: L,
    "data-component": ce,
    "data-has-description": de,
    "data-priority": pe,
    disabled: j,
    label: u,
    onAuxClick: X,
    onAuxClickCapture: J,
    onClick: te,
    onCheckedChange: ne,
    onMouseDown: ie,
    render: ye,
    ...ue,
    children: ge
  }), e[37] = L, e[38] = j, e[39] = X, e[40] = J, e[41] = ne, e[42] = te, e[43] = ie, e[44] = K, e[45] = u, e[46] = p, e[47] = x, e[48] = pe, e[49] = ye, e[50] = ge, e[51] = ce, e[52] = de, e[53] = we) : we = e[53], we;
}
i(rKt, "MenuToggleRow");
function aOr(r) {
  const e = vEt(2);
  let a;
  return e[0] !== r ? (a = GX(rKt, {
    ...r,
    part: "CheckboxItem"
  }), e[0] = r, e[1] = a) : a = e[1], a;
}
i(aOr, "MenuCheckboxItem");
function oOr(r) {
  const e = vEt(3),
    a = r.indicator ?? "switch";
  let s;
  return e[0] !== r || e[1] !== a ? (s = GX(rKt, {
    ...r,
    indicator: a,
    part: "SwitchItem"
  }), e[0] = r, e[1] = a, e[2] = s) : s = e[2], s;
}
i(oOr, "MenuSwitchItem");
function sOr(r) {
  const e = K8t(34);
  let a, s, l, u, p, m, b, g;
  e[0] !== r ? ({
    children: a,
    closeOnSelect: s,
    returnFocusOnSelect: m,
    defaultOpen: g,
    open: p,
    onOpenChange: l,
    onOpenChangeComplete: u,
    ...b
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7], g = e[8]);
  const _ = g === void 0 ? !1 : g,
    [k] = Lgi(cOr);
  let x;
  e[9] !== k ? (x = i(() => {
    k.store.set("activeIndex", null);
  }, "t2"), e[9] = k, e[10] = x) : x = e[10];
  const C = x;
  let E;
  e[11] !== C || e[12] !== s || e[13] !== _ || e[14] !== l || e[15] !== p || e[16] !== m ? (E = {
    componentName: "Menu.Root",
    controlledOpen: p,
    defaultOpen: _,
    closeOnSelect: s,
    returnFocusOnSelect: m,
    onOpenChange: l,
    clearHighlight: C
  }, e[11] = C, e[12] = s, e[13] = _, e[14] = l, e[15] = p, e[16] = m, e[17] = E) : E = e[17];
  const {
    actionsRef: A,
    contextValue: $,
    handleOpenChange: I,
    handleOpenChangeComplete: R
  } = vLr(E);
  let M;
  e[18] !== R || e[19] !== u ? (M = i(B => {
    R(B), u?.(B);
  }, "t4"), e[18] = R, e[19] = u, e[20] = M) : M = e[20];
  const P = M,
    j = p === void 0 ? void 0 : $.defaultTriggerId;
  let L;
  e[21] !== A || e[22] !== a || e[23] !== _ || e[24] !== k || e[25] !== I || e[26] !== P || e[27] !== p || e[28] !== b || e[29] !== j ? (L = GTe(gh.Root, {
    ...b,
    actionsRef: A,
    defaultOpen: _,
    handle: k,
    loopFocus: !1,
    modal: !1,
    onOpenChange: I,
    onOpenChangeComplete: P,
    open: p,
    triggerId: j,
    children: a
  }), e[21] = A, e[22] = a, e[23] = _, e[24] = k, e[25] = I, e[26] = P, e[27] = p, e[28] = b, e[29] = j, e[30] = L) : L = e[30];
  let z;
  return e[31] !== $ || e[32] !== L ? (z = GTe(kLr.Provider, {
    value: $,
    children: L
  }), e[31] = $, e[32] = L, e[33] = z) : z = e[33], z;
}
i(sOr, "MenuRoot");
function cOr() {
  return gh.createHandle();
}
i(cOr, "_temp");
function lOr(r) {
  const e = K8t(7),
    {
      children: a,
      disabled: s,
      openOnHover: l,
      delay: u,
      closeDelay: p,
      nativeButton: m
    } = r;
  if (!jgi(a)) return a;
  let b;
  return e[0] !== a || e[1] !== p || e[2] !== u || e[3] !== s || e[4] !== m || e[5] !== l ? (b = GTe(EZt, {
    closeDelay: p,
    delay: u,
    disabled: s,
    nativeButton: m,
    openOnHover: l,
    children: a
  }), e[0] = a, e[1] = p, e[2] = u, e[3] = s, e[4] = m, e[5] = l, e[6] = b) : b = e[6], b;
}
i(lOr, "MenuTrigger");
function uOr(r) {
  const e = K8t(2);
  let a;
  return e[0] !== r ? (a = GTe(SZt, {
    ...r
  }), e[0] = r, e[1] = a) : a = e[1], a;
}
i(uOr, "MenuContent");
var ln = Object.assign(sOr, {
    Trigger: lOr,
    Content: uOr,
    Input: DDr,
    Item: OLr,
    LinkItem: zLr,
    CheckboxItem: aOr,
    SwitchItem: oOr,
    RadioGroup: gFr,
    RadioItem: yFr,
    Separator: KLr,
    EmptyState: XFr,
    LoadingState: YFr,
    Section: XLr,
    SubMenu: nKt,
    SubMenuTrigger: eOr,
    SubMenuContent: tOr
  }),
  BAi = {
    "data-rootownerid": ""
  };
function iKt(r) {
  const e = hZn(17),
    {
      item: a
    } = r;
  let s;
  e[0] !== a.destructive ? (s = a.destructive === !0 ? {
    className: "ui-1jh5svw"
  } : void 0, e[0] = a.destructive, e[1] = s) : s = e[1];
  const l = s;
  let u;
  e[2] !== l || e[3] !== a.icon ? (u = a.icon !== void 0 ? l !== void 0 ? xT("span", {
    className: l.className,
    style: l.style,
    children: a.icon
  }) : a.icon : void 0, e[2] = l, e[3] = a.icon, e[4] = u) : u = e[4];
  const p = u;
  let m;
  e[5] !== p ? (m = p !== void 0 ? {
    leading: p
  } : {}, e[5] = p, e[6] = m) : m = e[6];
  let b;
  e[7] !== l || e[8] !== a.label ? (b = l !== void 0 ? xT("span", {
    className: l.className,
    style: l.style,
    children: a.label
  }) : a.label, e[7] = l, e[8] = a.label, e[9] = b) : b = e[9];
  let g;
  return e[10] !== a.disabled || e[11] !== a.label || e[12] !== a.onSelect || e[13] !== a.tooltip || e[14] !== m || e[15] !== b ? (g = xT(ln.Item, {
    disabled: a.disabled,
    onSelect: a.onSelect,
    tooltip: a.tooltip,
    ...m,
    children: b
  }, a.label), e[10] = a.disabled, e[11] = a.label, e[12] = a.onSelect, e[13] = a.tooltip, e[14] = m, e[15] = b, e[16] = g) : g = e[16], g;
}
i(iKt, "AutomationRowActionMenuItem");
function s1e(r) {
  const e = hZn(33),
    {
      items: a,
      separatorBeforeIndex: s,
      triggerSize: l,
      surfaceStyle: u,
      triggerClassName: p
    } = r,
    m = l === void 0 ? "sm" : l;
  let b;
  e[0] !== a || e[1] !== s ? (b = s !== void 0 ? a.slice(0, s) : a, e[0] = a, e[1] = s, e[2] = b) : b = e[2];
  const g = b;
  let _, k, x, C, E, A, $;
  if (e[3] !== a || e[4] !== s || e[5] !== u || e[6] !== g || e[7] !== p || e[8] !== m) {
    const M = s !== void 0 ? a.slice(s) : [];
    k = ln, e[16] !== p || e[17] !== m ? ($ = xT(ln.Trigger, {
      children: xT($b, {
        icon: "dots-3-horizontal",
        variant: "ghost",
        size: m,
        "aria-label": "More actions",
        className: p,
        onClick: hOr,
        onMouseDown: fOr,
        onKeyDown: mOr
      })
    }), e[16] = p, e[17] = m, e[18] = $) : $ = e[18], _ = ln.Content, x = "Row actions", C = u;
    let P;
    e[19] !== g ? (P = g.map(pOr), e[19] = g, e[20] = P) : P = e[20], e[21] !== P ? (E = xT(ln.Section, {
      children: P
    }), e[21] = P, e[22] = E) : E = e[22], A = M.length > 0 && xT(ln.Section, {
      children: M.map(dOr)
    }), e[3] = a, e[4] = s, e[5] = u, e[6] = g, e[7] = p, e[8] = m, e[9] = _, e[10] = k, e[11] = x, e[12] = C, e[13] = E, e[14] = A, e[15] = $;
  } else _ = e[9], k = e[10], x = e[11], C = e[12], E = e[13], A = e[14], $ = e[15];
  let I;
  e[23] !== _ || e[24] !== x || e[25] !== C || e[26] !== E || e[27] !== A ? (I = MKn(_, {
    "aria-label": x,
    surfaceStyle: C,
    children: [E, A]
  }), e[23] = _, e[24] = x, e[25] = C, e[26] = E, e[27] = A, e[28] = I) : I = e[28];
  let R;
  return e[29] !== k || e[30] !== $ || e[31] !== I ? (R = MKn(k, {
    children: [$, I]
  }), e[29] = k, e[30] = $, e[31] = I, e[32] = R) : R = e[32], R;
}
i(s1e, "AutomationRowActions");
function dOr(r) {
  return xT(iKt, {
    item: r
  }, r.label);
}
i(dOr, "_temp5");
function pOr(r) {
  return xT(iKt, {
    item: r
  }, r.label);
}
i(pOr, "_temp4");
function mOr(r) {
  return r.stopPropagation();
}
i(mOr, "_temp3");
function fOr(r) {
  return r.stopPropagation();
}
i(fOr, "_temp2");
function hOr(r) {
  return r.stopPropagation();
}
i(hOr, "_temp"), gB();
async function aKt(r) {
  return window.confirm(`Are you sure you want to delete \u201C${r}\u201D? This cannot be undone.`);
}
i(aKt, "confirmBrowserDeleteAutomation");
var gOr = {
    writeClipboardText: i(r => navigator.clipboard.writeText(r), "writeClipboardText"),
    confirmDeleteAutomation: aKt,
    getAutomationShareUrl: i(r => new URL(`${DJn}/${encodeURIComponent(r)}`, window.location.origin).toString(), "getAutomationShareUrl"),
    createClientId: i(() => crypto.randomUUID(), "createClientId"),
    scrollToSection: i(r => {
      requestAnimationFrame(() => {
        const e = document.getElementById(r);
        e !== null && (e.scrollIntoView({
          behavior: "smooth",
          block: "center"
        }), (e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement) && e.focus());
      });
    }, "scrollToSection")
  },
  bOr = {
    writeClipboardText: i(r => navigator.clipboard.writeText(r), "writeClipboardText"),
    confirmDeleteAutomation: aKt
  },
  oKt = xEt(null),
  yOr = xEt(() => {
    throw new Error("useAutomationsGate must be used inside <AutomationsGatesProvider>");
  });
function sKt(r) {
  const e = kEt(3),
    {
      useGate: a,
      children: s
    } = r;
  let l;
  return e[0] !== s || e[1] !== a ? (l = CEt(yOr.Provider, {
    value: a,
    children: s
  }), e[0] = s, e[1] = a, e[2] = l) : l = e[2], l;
}
i(sKt, "AutomationsGatesProvider");
function Ew(r) {
  return WTe(yOr)(r);
}
i(Ew, "useAutomationsGate");
var wOr = xEt(null);
function cKt(r) {
  const e = kEt(3),
    {
      navigateTo: a,
      children: s
    } = r;
  let l;
  return e[0] !== s || e[1] !== a ? (l = CEt(wOr.Provider, {
    value: a,
    children: s
  }), e[0] = s, e[1] = a, e[2] = l) : l = e[2], l;
}
i(cKt, "AutomationsNavProvider");
function c1e() {
  const r = WTe(wOr);
  if (r === null) throw new Error("useAutomationsNavigate must be used inside <AutomationsNavProvider>");
  return r;
}
i(c1e, "useAutomationsNavigate");
function lKt(r) {
  const e = kEt(3),
    {
      value: a,
      children: s
    } = r;
  let l;
  return e[0] !== s || e[1] !== a ? (l = CEt(oKt.Provider, {
    value: a,
    children: s
  }), e[0] = s, e[1] = a, e[2] = l) : l = e[2], l;
}
i(lKt, "AutomationsRuntimeProvider");
function L0() {
  const r = WTe(oKt);
  if (r === null) throw new Error("useAutomationsRuntime must be used inside <AutomationsRuntimeProvider>");
  return r;
}
i(L0, "useAutomationsRuntime");
function _Or() {
  return WTe(oKt);
}
i(_Or, "useOptionalAutomationsRuntime"), Y3i(), J3i(), xTt(), aIe(), jY(), Q3i(), oIe(), sIe(), yB(), Aa(), Li(), $me();
function vOr(r) {
  return r.workflow?.actions.flatMap(e => {
    const a = e.kind === "unknown" ? e.wireCase : e.kind;
    return a === void 0 ? [] : [a];
  }) ?? [];
}
i(vOr, "getActionCases");
function kOr(r, e) {
  return vOr(r).some(a => e.has(a));
}
i(kOr, "hasActionCase");
function xOr(r) {
  return `${r.id} ${r.name} ${r.description}`.toLowerCase();
}
i(xOr, "templateText");
function QQ(r, e) {
  return e.has(r.id);
}
i(QQ, "hasId");
var qAi = new Set(["assign-pr-reviewers", "autofix-pr-review-comments", "find-vulnerabilities", "add-test-coverage", "find-bugs", "monitor-engineering-invariants"]),
  UAi = new Set(["prComment", "requestReviewers", "approvePr", "resolveReviewThreads"]),
  GAi = new Set(["scan-codebase-vulnerabilities", "find-vulnerabilities", "remediate-dependency-vulnerabilities"]),
  WAi = new Set(["ci-autofix", "triage-github-workflow-failures", "pagerduty-incident-investigation", "investigate-datadog-errors", "fix-slack-bugs", "linear-issue-triage", "investigate-sentry-issues"]),
  HAi = new Set(["daily-digest", "slack-digest-agent", "product-analytics-agent", "product-finance-agent", "product-faq-agent", "customer-health-monitoring-agent"]),
  VAi = new Set(["environment-doctor", "build-healthcheck"]),
  uKt = [{
    value: "popular",
    label: "Popular",
    matches: i(r => r.featuredIndex !== void 0 && r.featuredIndex !== 0, "matches")
  }, {
    value: "code-review",
    label: "Code Review",
    matches: i(r => QQ(r, qAi) || kOr(r, UAi), "matches")
  }, {
    value: "security",
    label: "Security",
    matches: i(r => QQ(r, GAi) || /\b(security|vulnerab)\b/.test(xOr(r)), "matches")
  }, {
    value: "incidents-triage",
    label: "Incidents & Triage",
    matches: i(r => QQ(r, WAi), "matches")
  }, {
    value: "data-research",
    label: "Data & Research",
    matches: i(r => QQ(r, HAi), "matches")
  }, {
    value: "environment",
    label: "Environment",
    matches: i(r => QQ(r, VAi), "matches")
  }];
function dKt(r, e) {
  return e === void 0 ? r : r.filter(a => e.matches(a));
}
i(dKt, "filterTemplates");
function COr(r) {
  return [...r].sort((e, a) => {
    const s = e.featuredIndex,
      l = a.featuredIndex;
    return s !== void 0 && l !== void 0 ? s - l : s !== void 0 ? -1 : l !== void 0 ? 1 : e.name.localeCompare(a.name);
  });
}
i(COr, "sortTemplatesForCategory");
var pKt = [{
    bg: zu["--cursor-bg-blue-secondary"],
    icon: zu["--cursor-icon-blue-primary"]
  }, {
    bg: zu["--cursor-bg-accent-tertiary"],
    icon: zu["--cursor-icon-accent-primary"]
  }, {
    bg: zu["--cursor-bg-cyan-secondary"],
    icon: zu["--cursor-icon-cyan-primary"]
  }, {
    bg: zu["--cursor-bg-purple-secondary"],
    icon: zu["--cursor-icon-purple-primary"]
  }, {
    bg: zu["--cursor-bg-magenta-secondary"],
    icon: zu["--cursor-icon-magenta-primary"]
  }, {
    bg: zu["--cursor-bg-orange-secondary"],
    icon: zu["--cursor-icon-orange-primary"]
  }, {
    bg: zu["--cursor-bg-purple-tertiary"],
    icon: zu["--cursor-icon-purple-primary"]
  }, {
    bg: zu["--cursor-bg-accent-secondary"],
    icon: zu["--cursor-icon-accent-primary"]
  }],
  SOr = {
    popular: {
      bg: zu["--cursor-bg-accent-tertiary"],
      icon: zu["--cursor-icon-accent-primary"]
    },
    "code-review": {
      bg: zu["--cursor-bg-blue-secondary"],
      icon: zu["--cursor-icon-blue-primary"]
    },
    security: {
      bg: zu["--cursor-bg-purple-secondary"],
      icon: zu["--cursor-icon-purple-primary"]
    },
    "incidents-triage": {
      bg: zu["--cursor-bg-cyan-secondary"],
      icon: zu["--cursor-icon-cyan-primary"]
    },
    "data-research": {
      bg: zu["--cursor-bg-magenta-secondary"],
      icon: zu["--cursor-icon-magenta-primary"]
    },
    environment: {
      bg: zu["--cursor-bg-green-secondary"],
      icon: zu["--cursor-icon-green-primary"]
    }
  },
  ZAi = {
    bg: zu["--cursor-bg-orange-secondary"],
    icon: zu["--cursor-icon-orange-primary"]
  };
function XDe(r) {
  let e = 0;
  for (let a = 0; a < r.length; a++) e = e * 31 + r.charCodeAt(a) | 0;
  return Math.abs(e) % pKt.length;
}
i(XDe, "getTemplateColorIndex");
function EOr(r) {
  return pKt[XDe(r)];
}
i(EOr, "getTemplateColor");
function mKt(r, e) {
  if (e !== void 0 && e !== "" && e !== "popular") {
    const a = SOr[e];
    if (a !== void 0) return a;
  }
  for (const a of uKt) if (a.value !== "popular" && a.matches(r)) {
    const s = SOr[a.value];
    if (s !== void 0) return s;
  }
  return ZAi;
}
i(mKt, "getTemplateGalleryCategoryColor");
var fKt = {
    "draft-opened": "Draft opened",
    "pr-opened": "PR opened",
    "pr-pushed": "PR pushed",
    "pr-merged": "PR merged",
    "pr-commented": "PR commented"
  },
  l1e = {
    issue_created: "Issue created",
    status_changed: "Status changed",
    end_of_cycle: "End of cycle"
  },
  Mq = {
    incident_triggered: "Incident triggered",
    incident_acknowledged: "Incident acknowledged",
    incident_resolved: "Incident resolved",
    incident_escalated: "Incident escalated",
    incident_any: "Any incident event"
  },
  QP = {
    issue_created: "Issue created",
    issue_resolved: "Issue resolved",
    issue_assigned: "Issue assigned",
    issue_archived: "Issue archived",
    issue_unresolved: "Issue unresolved",
    issue_any: "Any issue event"
  },
  KAi = "__securitybot_metadata__",
  XAi = "__approval_agent_metadata__",
  YAi = "PR_APPROVAL",
  JAi = new Set(["SECURITY_REVIEWER", "VULNERABILITY_SCANNER"]),
  ej = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
function YDe(r) {
  const e = new Date();
  return e.setUTCHours(r, 0, 0, 0), e.getHours();
}
i(YDe, "utcHourToLocal");
function AOr(r) {
  const e = new Date();
  return e.setHours(r, 0, 0, 0), e.getUTCHours();
}
i(AOr, "localHourToUtc");
function TOr(r, e) {
  const a = new Date();
  return a.setHours(r, e, 0, 0), {
    utcMinute: a.getUTCMinutes(),
    utcHour: a.getUTCHours()
  };
}
i(TOr, "localDailySlotToUtcCronFields");
function hKt(r, e) {
  const a = new Date();
  return a.setUTCHours(e, r, 0, 0), {
    hourLocal: a.getHours(),
    minuteLocal: a.getMinutes()
  };
}
i(hKt, "utcDailyCronToLocalWallClock");
function gKt(r, e, a) {
  const s = new Date();
  return s.setDate(s.getDate() + (r - s.getDay() + 7) % 7), s.setHours(e, a, 0, 0), {
    utcMinute: s.getUTCMinutes(),
    utcHour: s.getUTCHours(),
    utcDow: s.getUTCDay()
  };
}
i(gKt, "localWeeklySlotToUtcCronFields");
function bKt(r, e, a) {
  const s = new Date();
  return s.setUTCDate(s.getUTCDate() + (a - s.getUTCDay() + 7) % 7), s.setUTCHours(e, r, 0, 0), {
    dayOfWeek: s.getDay(),
    hourLocal: s.getHours(),
    minuteLocal: s.getMinutes()
  };
}
i(bKt, "utcWeeklyCronToLocalWallClock");
function $Or(r, e, a) {
  const s = new Date(),
    l = s.getFullYear(),
    u = s.getMonth(),
    p = new Date(l, u + 1, 0).getDate(),
    m = Math.min(Math.max(1, r), p),
    b = new Date(l, u, m, e, a, 0, 0);
  return {
    utcMinute: b.getUTCMinutes(),
    utcHour: b.getUTCHours(),
    utcDayOfMonth: b.getUTCDate()
  };
}
i($Or, "localMonthlySlotToUtcCronFields");
function IOr(r, e, a) {
  const s = new Date(),
    l = s.getFullYear(),
    u = s.getMonth(),
    p = new Date(l, u + 1, 0).getDate(),
    m = Math.min(Math.max(1, a), p),
    b = new Date(Date.UTC(l, u, m, e, r, 0, 0));
  return {
    dayOfMonthLocal: b.getDate(),
    hourLocal: b.getHours(),
    minuteLocal: b.getMinutes()
  };
}
i(IOr, "utcMonthlyCronToLocalWallClock");
var Lb = /^\d+$/;
function yKt(r, e, a, s, l) {
  return e !== "*" || a !== "*" || s !== "*" || l !== "*" || !Lb.test(r) ? !1 : parseInt(r, 10) <= 59;
}
i(yKt, "isHourlyCron");
function wKt() {
  return `${new Date().getUTCMinutes()} * * * *`;
}
i(wKt, "newHourlyCronExpression");
function Pq(r) {
  if (r === "" || r.trim() === "") return "every-hour";
  const e = r.trim().split(/\s+/);
  if (e.length !== 5) return "custom";
  const [a, s, l, u, p] = e;
  return yKt(a, s, l, u, p) ? "every-hour" : Lb.test(a) && Lb.test(s) && l === "*" && u === "*" && p === "*" ? "every-day" : Lb.test(a) && Lb.test(s) && l === "*" && u === "*" && Lb.test(p) ? "every-week" : "custom";
}
i(Pq, "parseScheduleType");
function JDe(r) {
  const e = r.trim().split(/\s+/);
  if (e.length !== 5) return {
    hour: 9,
    dayOfWeek: 1,
    minute: 0
  };
  const [a, s, l, u, p] = e,
    m = parseInt(s, 10),
    b = parseInt(p, 10),
    g = parseInt(a, 10);
  if (Lb.test(a) && Lb.test(s) && l === "*" && u === "*" && p === "*" && !Number.isNaN(m) && !Number.isNaN(g)) {
    const _ = hKt(g, m);
    return {
      hour: _.hourLocal,
      dayOfWeek: 1,
      minute: _.minuteLocal
    };
  }
  if (Lb.test(a) && Lb.test(s) && l === "*" && u === "*" && Lb.test(p) && !Number.isNaN(m) && !Number.isNaN(b) && !Number.isNaN(g)) {
    const _ = bKt(g, m, b);
    return {
      hour: _.hourLocal,
      dayOfWeek: _.dayOfWeek,
      minute: _.minuteLocal
    };
  }
  return {
    hour: !Number.isNaN(m) && m !== -1 ? YDe(m) : 9,
    dayOfWeek: Number.isNaN(b) ? 1 : b,
    minute: 0
  };
}
i(JDe, "parseCronForDisplay");
function tj(r, e, a, s, l, u) {
  switch (r) {
    case "every-hour":
      return "0 * * * *";
    case "every-day":
      {
        const p = TOr(e, a);
        return `${p.utcMinute} ${p.utcHour} * * *`;
      }
    case "every-week":
      {
        const p = u.minute,
          m = typeof p == "number" && p >= 0 && p <= 59 ? p : 0,
          b = gKt(s, l, m);
        return `${b.utcMinute} ${b.utcHour} * * ${b.utcDow}`;
      }
    case "custom":
      if (u.mode === "weekly") {
        const p = gKt(u.dayOfWeek, u.hourLocal, u.minute);
        return `${p.utcMinute} ${p.utcHour} * * ${p.utcDow}`;
      } else {
        const p = $Or(u.dayOfMonth, u.hourLocal, u.minute);
        return `${p.utcMinute} ${p.utcHour} ${p.utcDayOfMonth} * *`;
      }
  }
}
i(tj, "generateCronExpression");
var QAi = /^(?:(?:\*|[A-Za-z]{3}|\d+)(?:-(?:[A-Za-z]{3}|\d+))?)(?:\/\d+)?(?:,(?:(?:\*|[A-Za-z]{3}|\d+)(?:-(?:[A-Za-z]{3}|\d+))?)(?:\/\d+)?)*$/,
  eTi = new Set(["@yearly", "@annually", "@monthly", "@weekly", "@daily", "@midnight", "@hourly"]);
function u1e(r) {
  const e = r.trim();
  if (e === "") return "Cron expression is required";
  if (e.startsWith("@")) {
    const u = e.split(/\s/)[0].toLowerCase();
    return !eTi.has(u) && !u.startsWith("@every") ? `Invalid cron shorthand: ${u}` : void 0;
  }
  let a = e;
  if (a.startsWith("CRON_TZ=") || a.startsWith("TZ=")) {
    const u = a.indexOf(" ");
    if (u === -1) return "Cron expression has timezone prefix but no schedule fields";
    a = a.slice(u + 1).trim();
  }
  const s = a.indexOf("#");
  s !== -1 && (a = a.slice(0, s).trim());
  const l = a.split(/\s+/).filter(u => u.length > 0);
  if (l.length < 5 || l.length > 7) return `Expected 5-7 fields (min hour day month weekday), got ${l.length}`;
  for (const u of l) if (!QAi.test(u)) return `Invalid field "${u}"`;
}
i(u1e, "validateCronExpression");
function _Kt(r) {
  const a = {
    type: "custom",
    dailyHourLocal: 9,
    dailyMinuteLocal: 0,
    weeklyDay: 1,
    weeklyHourLocal: 9,
    custom: {
      mode: "weekly",
      hourLocal: 9,
      minute: 0,
      dayOfWeek: 1,
      dayOfMonth: 1
    }
  };
  if (r === "" || r.trim() === "") return {
    ...a,
    type: "every-hour"
  };
  const s = r.trim().split(/\s+/);
  if (s.length !== 5) return a;
  const [l, u, p, m, b] = s;
  if (yKt(l, u, p, m, b)) return {
    ...a,
    type: "every-hour"
  };
  if (p === "*" && m === "*" && b === "*" && Lb.test(l) && Lb.test(u)) {
    const A = parseInt(u, 10),
      $ = parseInt(l, 10);
    if (!Number.isNaN(A) && A >= 0 && A <= 23 && !Number.isNaN($) && $ >= 0 && $ <= 59) {
      const I = hKt($, A);
      return {
        ...a,
        type: "every-day",
        dailyHourLocal: I.hourLocal,
        dailyMinuteLocal: I.minuteLocal
      };
    }
  }
  const g = parseInt(l, 10),
    _ = parseInt(u, 10),
    k = parseInt(p, 10),
    x = parseInt(b, 10),
    C = p !== "*" && b === "*";
  let E = {
    mode: C ? "monthly" : "weekly",
    hourLocal: Number.isNaN(_) ? 9 : YDe(_),
    minute: Number.isNaN(g) ? 0 : g,
    dayOfWeek: !Number.isNaN(x) && x >= 0 && x <= 6 ? x : 1,
    dayOfMonth: !Number.isNaN(k) && k >= 1 && k <= 31 ? k : 1
  };
  if (C && m === "*" && Lb.test(l) && Lb.test(u) && Lb.test(p) && !Number.isNaN(_) && _ >= 0 && _ <= 23 && !Number.isNaN(k) && k >= 1 && k <= 31 && !Number.isNaN(g) && g >= 0 && g <= 59) {
    const A = IOr(g, _, k);
    return E = {
      mode: "monthly",
      hourLocal: A.hourLocal,
      minute: A.minuteLocal,
      dayOfWeek: 1,
      dayOfMonth: A.dayOfMonthLocal
    }, {
      ...a,
      type: "custom",
      custom: E
    };
  }
  if (!C && p === "*" && m === "*" && Lb.test(b) && !Number.isNaN(_) && _ >= 0 && _ <= 23 && !Number.isNaN(x) && x >= 0 && x <= 6 && !Number.isNaN(g) && g >= 0 && g <= 59 && Lb.test(l) && Lb.test(u)) {
    const A = bKt(g, _, x);
    return E = {
      ...E,
      mode: "weekly",
      hourLocal: A.hourLocal,
      minute: A.minuteLocal,
      dayOfWeek: A.dayOfWeek
    }, {
      ...a,
      type: "every-week",
      weeklyDay: A.dayOfWeek,
      weeklyHourLocal: A.hourLocal,
      custom: E
    };
  }
  return {
    ...a,
    type: "custom",
    custom: E
  };
}
i(_Kt, "parseScheduleFromCron");
var tTi = {
    jan: 1,
    feb: 2,
    mar: 3,
    apr: 4,
    may: 5,
    jun: 6,
    jul: 7,
    aug: 8,
    sep: 9,
    oct: 10,
    nov: 11,
    dec: 12
  },
  nTi = {
    sun: 0,
    mon: 1,
    tue: 2,
    wed: 3,
    thu: 4,
    fri: 5,
    sat: 6
  },
  rTi = {
    "@yearly": "0 0 1 1 *",
    "@annually": "0 0 1 1 *",
    "@monthly": "0 0 1 * *",
    "@weekly": "0 0 * * 0",
    "@daily": "0 0 * * *",
    "@midnight": "0 0 * * *",
    "@hourly": "0 * * * *"
  };
function QDe(r, e) {
  if (r === "") return null;
  if (e !== void 0 && r in e) return e[r] ?? null;
  if (!/^\d+$/.test(r)) return null;
  const a = Number.parseInt(r, 10);
  return Number.isNaN(a) ? null : a;
}
i(QDe, "resolveCronToken");
function nj(r, e, a, s) {
  const l = new Set(),
    u = r.toLowerCase().split(",");
  for (const p of u) {
    if (p === "") return null;
    const m = p.split("/");
    if (m.length > 2) return null;
    const b = m[0] ?? "";
    let g = 1;
    if (m.length === 2) {
      const x = m[1] ?? "";
      if (!/^\d+$/.test(x) || (g = Number.parseInt(x, 10), Number.isNaN(g) || g <= 0)) return null;
    }
    let _, k;
    if (b === "*" || b === "") _ = e, k = a;else if (b.includes("-")) {
      const [x, C, ...E] = b.split("-");
      if (E.length > 0 || x === void 0 || C === void 0) return null;
      const A = QDe(x, s),
        $ = QDe(C, s);
      if (A === null || $ === null) return null;
      _ = A, k = $;
    } else {
      const x = QDe(b, s);
      if (x === null) return null;
      _ = x, k = m.length === 2 ? a : x;
    }
    if (_ < e || k > a || _ > k) return null;
    for (let x = _; x <= k; x += g) l.add(x);
  }
  return l;
}
i(nj, "parseCronField");
function vKt(r) {
  const e = r.trim();
  if (e === "") return null;
  if (e.startsWith("@")) {
    const j = e.toLowerCase().split(/\s+/)[0] ?? "",
      L = rTi[j];
    return L !== void 0 ? vKt(L) : null;
  }
  let a = e;
  if (a.startsWith("CRON_TZ=") || a.startsWith("TZ=")) {
    const P = a.indexOf(" ");
    if (P === -1) return null;
    const j = a.slice(a.indexOf("=") + 1, P).trim();
    if (j.toUpperCase() !== "UTC" && j !== "Etc/UTC") return null;
    a = a.slice(P + 1).trim();
  }
  const s = a.indexOf("#");
  s !== -1 && (a = a.slice(0, s).trim());
  const l = a.split(/\s+/).filter(P => P.length > 0);
  let u = null,
    p,
    m,
    b,
    g,
    _,
    k = null;
  if (l.length === 5) [p, m, b, g, _] = l;else if (l.length === 6) [u, p, m, b, g, _] = l;else if (l.length === 7) [u, p, m, b, g, _, k] = l;else return null;
  const x = u === null ? null : nj(u, 0, 59),
    C = nj(p, 0, 59),
    E = nj(m, 0, 23),
    A = nj(b, 1, 31),
    $ = nj(g, 1, 12, tTi),
    I = nj(_, 0, 7, nTi),
    R = k === null ? null : nj(k, 1970, 3e3);
  if (C === null || E === null || A === null || $ === null || I === null || u !== null && x === null || k !== null && R === null) return null;
  const M = new Set();
  for (const P of I) M.add(P === 7 ? 0 : P);
  return {
    seconds: x,
    minutes: C,
    hours: E,
    daysOfMonth: A,
    months: $,
    daysOfWeek: M,
    years: R,
    domRestricted: b !== "*",
    dowRestricted: _ !== "*"
  };
}
i(vKt, "parseCronSpec");
function NOr(r, e) {
  return r.domRestricted && r.dowRestricted ? r.daysOfMonth.has(e.getUTCDate()) || r.daysOfWeek.has(e.getUTCDay()) : r.domRestricted ? r.daysOfMonth.has(e.getUTCDate()) : r.dowRestricted ? r.daysOfWeek.has(e.getUTCDay()) : !0;
}
i(NOr, "cronDayMatches");
function ROr(r, e) {
  const a = r.seconds !== null;
  let s;
  a ? (s = new Date(e.getTime() + 1e3), s.setUTCMilliseconds(0)) : (s = new Date(e.getTime() + 6e4), s.setUTCSeconds(0, 0));
  const l = e.getUTCFullYear() + 5;
  for (let u = 0; u < 5e6; u++) {
    const p = s.getUTCFullYear();
    if (p > l) return null;
    if (r.years !== null && !r.years.has(p)) {
      s = new Date(Date.UTC(p + 1, 0, 1, 0, 0, 0, 0));
      continue;
    }
    const m = s.getUTCMonth();
    if (!r.months.has(m + 1)) {
      s = new Date(Date.UTC(p, m + 1, 1, 0, 0, 0, 0));
      continue;
    }
    if (!NOr(r, s)) {
      s = new Date(Date.UTC(p, m, s.getUTCDate() + 1, 0, 0, 0, 0));
      continue;
    }
    const b = s.getUTCHours();
    if (!r.hours.has(b)) {
      s = new Date(Date.UTC(p, m, s.getUTCDate(), b + 1, 0, 0, 0));
      continue;
    }
    const g = s.getUTCMinutes();
    if (!r.minutes.has(g)) {
      s = new Date(Date.UTC(p, m, s.getUTCDate(), b, g + 1, 0, 0));
      continue;
    }
    if (a && r.seconds !== null) {
      const _ = s.getUTCSeconds();
      if (!r.seconds.has(_)) {
        s = new Date(s.getTime() + 1e3);
        continue;
      }
    }
    return s;
  }
  return null;
}
i(ROr, "computeNextRunAfter");
function kKt(r, e) {
  const a = Math.max(0, e?.count ?? 1);
  if (a === 0) return [];
  const s = e?.from ?? new Date(),
    l = vKt(r);
  if (l === null) return [];
  const u = [];
  let p = s;
  for (let m = 0; m < a; m++) {
    const b = ROr(l, p);
    if (b === null) break;
    u.push(b), p = b;
  }
  return u;
}
i(kKt, "getNextRunTimes");
function xKt(r, e) {
  try {
    return new Intl.DateTimeFormat(e?.locale, {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short",
      ...(e?.timeZone !== void 0 ? {
        timeZone: e.timeZone
      } : {})
    }).format(r);
  } catch {
    return r.toUTCString();
  }
}
i(xKt, "formatNextRunTime"), B4();
var MOr = 60,
  POr = 3600,
  eFe = 86400,
  jOr = 30 * eFe,
  LOr = 365 * eFe;
function jq(r, e) {
  return e ? `${r} ago` : r;
}
i(jq, "withAgo");
function DOr(r, {
  includeSeconds: e = !1,
  includeAgo: a = !1,
  longDateAfterDays: s,
  nowLabel: l = "now"
} = {}) {
  if (typeof r == "string") return r;
  const u = Math.max(0, Math.floor((Date.now() - r.getTime()) / 1e3));
  if (u < MOr) return e ? jq(`${u}s`, a) : l;
  if (u < POr) return jq(`${Math.floor(u / MOr)}m`, a);
  if (u < eFe) return jq(`${Math.floor(u / POr)}h`, a);
  const p = Math.floor(u / eFe);
  return s !== void 0 && p >= s ? r.toLocaleDateString([], {
    month: "short",
    day: "numeric"
  }) : u < jOr ? jq(`${p}d`, a) : u < LOr ? jq(`${Math.floor(u / jOr)}mo`, a) : jq(`${Math.floor(u / LOr)}y`, a);
}
i(DOr, "formatRelativeTime"), B4(), B4();
var CKt = "origin::";
function SKt(r, e) {
  return `${CKt}${r}/${e}`;
}
i(SKt, "buildOriginRepoNodeId");
function tFe(r, e) {
  return `https://${YY}${eNt({
    owner: r,
    name: e
  })}.git`;
}
i(tFe, "buildOriginRepoCloneUrl");
function d1e(r) {
  return r?.startsWith(CKt) === !0;
}
i(d1e, "isOriginRepoNodeId");
function Pf(r) {
  return Lir(r);
}
i(Pf, "mirrorPairKey");
function nFe(r, e = !0, a = !1) {
  const s = r.owner.trim(),
    l = r.name.trim(),
    u = s && l ? `${s}/${l}` : l || s || "Untitled",
    p = e ? u : l || s || "Untitled";
  return a ? `[origin] ${p}` : p;
}
i(nFe, "formatOriginRepoPickerDisplayName");
function FOr(r) {
  const e = bNe(r);
  return e === void 0 ? void 0 : EKt(e.owner, e.name);
}
i(FOr, "buildOriginRepoPickerRowFromCloneUrl");
function EKt(r, e) {
  return {
    repoNodeId: SKt(r, e),
    owner: r,
    name: e,
    htmlUrl: tFe(r, e),
    installationId: "0",
    archived: !1
  };
}
i(EKt, "buildOriginRepoPickerRow");
function OOr(r) {
  try {
    const e = new URL(r.htmlUrl);
    return `${e.host}${e.pathname}`.replace(/\/$/, "");
  } catch {
    return `github.com/${r.owner}/${r.name}`;
  }
}
i(OOr, "sanitizeRepoUrl");
var iTi = {
  gitPr: "Pull Request",
  prComment: "PR Comment",
  slack: "Send Slack Message",
  microsoftTeams: "Send Microsoft Teams Message",
  requestReviewers: "Reviewers",
  readSlack: "Read Slack",
  readMicrosoftTeams: "Read Microsoft Teams"
};
function zOr(r) {
  const e = [];
  for (const a of r) if (a.kind === "mcp") {
    const s = a.server?.name;
    e.push(s !== void 0 && s !== "" ? s : "MCP");
  } else a.kind === "unknown" ? a.wireCase !== void 0 && e.push(a.wireCase) : e.push(iTi[a.kind]);
  return e;
}
i(zOr, "getWorkflowDraftActionLabels");
function AKt(r) {
  return r <= 0 ? "\u2014" : DOr(new Date(r * 1e3), {
    longDateAfterDays: 30
  });
}
i(AKt, "formatRelativeTime");
function BOr(r) {
  const a = new Date().getTime() - r.getTime(),
    s = Math.floor(a / 6e4),
    l = Math.floor(a / 36e5),
    u = Math.floor(a / 864e5);
  return s < 1 ? "Now" : s < 60 ? `${s}m ago` : l < 24 ? `${l}h ago` : u < 7 ? `${u}d ago` : r.toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
i(BOr, "formatRunTimestamp");
function a6(r) {
  if (r === void 0) return "";
  const e = r.htmlUrl?.trim();
  return e !== void 0 && e !== "" && /^https?:\/\//i.test(e) ? e.replace(/\/+$/, "") : `${r.owner}/${r.name}`;
}
i(a6, "formatRepoFullName");
function p1e(r) {
  const e = new URL(r);
  return `${e.protocol}//${e.host}${e.pathname}`.replace(/\/+$/, "");
}
i(p1e, "normalizeRepoUrl");
function TKt(r) {
  const e = r.trim().replace(/\/+$/, "");
  if (e === "") return "";
  if (e.startsWith("http://") || e.startsWith("https://")) try {
    return p1e(e).toLowerCase();
  } catch {
    return e.toLowerCase();
  }
  return e.toLowerCase();
}
i(TKt, "normalizeStoredRepoValue");
function C3(r, e) {
  const a = TKt(e);
  if (a === "") return !1;
  if (`${r.owner}/${r.name}`.toLowerCase() === a) return !0;
  const s = Sfe(e.trim());
  if (s !== void 0 && Sfe(r.htmlUrl) === s || r.repoNodeId !== void 0 && TKt(r.repoNodeId) === a) return !0;
  if (d1e(r.repoNodeId)) {
    try {
      const l = tFe(r.owner, r.name);
      if (p1e(l).toLowerCase() === a) return !0;
    } catch {}
    try {
      if (p1e(`https://github.com/${r.owner}/${r.name}`).toLowerCase() === a) return !0;
    } catch {}
  }
  if (OOr({
    htmlUrl: r.htmlUrl ?? "",
    owner: r.owner,
    name: r.name
  }).toLowerCase() === a) return !0;
  if (!r.htmlUrl) return !1;
  try {
    return p1e(r.htmlUrl).toLowerCase() === a;
  } catch {
    return !1;
  }
}
i(C3, "repoMatchesStored");
function y8(r, e) {
  return r.find(a => C3(e, a)) ?? a6(e);
}
i(y8, "findStoredRepoSelectionValue");