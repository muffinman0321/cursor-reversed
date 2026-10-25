function Gyx() {
  const t = han;
  han = void 0;
  const e = t === void 0 ? void 0 : gau();
  if (t === void 0 || e === void 0) return;
  const {
    elements: n,
    duplicated: i
  } = uYb(e);
  $yx(n);
  const r = [],
    s = [];
  for (const [l, {
    node: c,
    kind: u
  }] of n) {
    if (dan.has(l) || i.has(l) || t.skipped.has(l) || !fYb(c)) continue;
    const d = t.tops.get(l);
    if (d === void 0) {
      u === "row" && s.push(c);
      continue;
    }
    const h = d - dYb(c);
    if (Math.abs(h) >= Uyx) {
      const p = u === "row" && Math.abs(h) > c.offsetHeight * Byx;
      r.push({
        node: c,
        dy: h,
        crossing: p
      });
    }
  }
  if (s.length + r.filter(l => l.crossing).length > Fyx) return;
  const a = hYb();
  for (const l of s) vau(l, l.animate([{
    opacity: 0
  }, {
    opacity: 1
  }], a));
  for (const {
    node: l,
    dy: c,
    crossing: u
  } of r) vau(l, l.animate([{
    transform: `translateY(${c}px)`
  }, {
    transform: "none"
  }], a), u ? jyx(l, e) : void 0);
}
function gYb(t, e) {
  const n = e ? gau() : void 0;
  if (n === void 0 || t.length === 0) return {
    done: Promise.resolve(),
    abort: () => {}
  };
  const i = hYb(),
    r = [],
    s = [];
  for (const l of t) {
    const c = lYb(l),
      u = n.querySelector(`[${mau}="${CSS.escape(c)}"]`);
    if (!(u instanceof HTMLElement) || u.offsetHeight === 0) continue;
    const d = u.offsetHeight,
      h = mYb(u, d, i, 0);
    dan.set(c, {
      node: u,
      animation: h,
      height: d,
      timing: i
    }), r.push(c), s.push(h.finished.catch(() => {}));
  }
  const o = () => {
    for (const l of r) dan.get(l)?.animation.cancel(), dan.delete(l);
  };
  return {
    done: Promise.race([Promise.all(s), new Promise(l => setTimeout(l, i.duration + 50))]).then(() => {}),
    abort: o
  };
}
E();
import { c as qyx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as zyx } from "./react-runtime/react/esm-index-production.js";
E(), lp(), Rt(), Ss(), fY_(), kd(), Yn(), gtn();
import { c as XHn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Vyx } from "./react-runtime/react/esm-index-production.js";
import { jsx as sZe } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Kyx(t) {
  const e = XHn(4),
    {
      appearance: n,
      onAppearanceChange: i
    } = t,
    r = vl.useClose();
  let s;
  return e[0] !== n || e[1] !== r || e[2] !== i ? (s = sZe("li", {
    className: "glass-3ct3a4 glass-vqhhvk glass-1bxntau glass-1dy9ubm glass-rwqdqc",
    role: "none",
    children: sZe(Ijr, {
      onChange: i,
      onDone: r,
      value: n
    })
  }), e[0] = n, e[1] = r, e[2] = i, e[3] = s) : s = e[3], s;
}
function Yyx(t) {
  const e = XHn(5),
    {
      appearance: n,
      onAppearanceChange: i,
      onAppearanceClear: r
    } = t,
    s = vl.useClose();
  let o;
  return e[0] !== n || e[1] !== s || e[2] !== i || e[3] !== r ? (o = sZe("li", {
    className: "glass-3ct3a4 glass-vqhhvk glass-1bxntau glass-1dy9ubm glass-rwqdqc",
    role: "none",
    children: sZe(_fp, {
      onChange: i,
      onClear: r,
      onDone: s,
      value: n
    })
  }), e[0] = n, e[1] = s, e[2] = i, e[3] = r, e[4] = o) : o = e[4], o;
}
function Xyx(t) {
  const e = XHn(3),
    {
      onBack: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = sZe($t, {
    name: "arrow-left"
  }), e[0] = i) : i = e[0];
  let r;
  return e[1] !== n ? (r = sZe(vl.Section, {
    children: sZe(vl.Item, {
      closeOnSelect: !1,
      leading: i,
      onSelect: n,
      children: "Edit Icon"
    })
  }), e[1] = n, e[2] = r) : r = e[2], r;
}
function vYb(t) {
  const e = XHn(12),
    {
      appearance: n,
      appearancePanel: i,
      basePresentation: r
    } = t,
    [s, o] = Vyx("actions");
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = () => {
    o("appearance");
  }, e[0] = a) : a = e[0];
  const l = a;
  let c;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (c = () => {
    o("actions");
  }, e[1] = c) : c = e[1];
  const u = c;
  let d;
  e: {
    if (n === void 0) {
      d = r;
      break e;
    }
    let b;
    e[2] !== n || e[3] !== r ? (b = {
      ...r,
      appearance: n
    }, e[2] = n, e[3] = r, e[4] = b) : b = e[4], d = b;
  }
  const h = d;
  let p;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (p = sZe(Xyx, {
    onBack: u
  }), e[5] = p) : p = e[5];
  let f;
  e[6] !== i || e[7] !== s ? (f = {
    view: s,
    onViewChange: o,
    onEditIcon: l,
    appearanceHeader: p,
    appearancePanel: i
  }, e[6] = i, e[7] = s, e[8] = f) : f = e[8];
  const g = f;
  let _;
  return e[9] !== g || e[10] !== h ? (_ = {
    alternateMenu: g,
    presentation: h
  }, e[9] = g, e[10] = h, e[11] = _) : _ = e[11], _;
}
function Qyx(t, e) {
  const n = XHn(14),
    i = Qe(Zr),
    r = Gm(t.projectAppearance),
    s = Gm(t.projectIcon);
  let o;
  n[0] !== r || n[1] !== s ? (o = LCe({
    appearance: r,
    generatedIcon: s
  }), n[0] = r, n[1] = s, n[2] = o) : o = n[2];
  const a = o,
    l = U3c();
  let c;
  n[3] !== i || n[4] !== l || n[5] !== t ? (c = f => {
    i.trackEvent("glass.projects.appearance_changed", {
      phase: "post_create",
      source: "sidebar_context",
      icon: f.icon,
      colorId: f.colorId
    }), l(t, f);
  }, n[3] = i, n[4] = l, n[5] = t, n[6] = c) : c = n[6];
  const u = c;
  let d;
  n[7] !== a || n[8] !== u ? (d = sZe(Kyx, {
    appearance: a,
    onAppearanceChange: u
  }), n[7] = a, n[8] = u, n[9] = d) : d = n[9];
  const h = d;
  let p;
  return n[10] !== a || n[11] !== h || n[12] !== e ? (p = {
    appearance: a,
    appearancePanel: h,
    basePresentation: e
  }, n[10] = a, n[11] = h, n[12] = e, n[13] = p) : p = n[13], vYb(p);
}
function Zyx(t, e) {
  const n = XHn(21),
    i = Qe(Zr),
    r = Gm(t.projectAppearance);
  let s;
  n[0] !== r ? (s = mQv(r), n[0] = r, n[1] = s) : s = n[1];
  const o = s,
    a = t.source === "local" ? "local" : "cloud",
    l = U3c(),
    c = JzT();
  let u;
  n[2] !== a || n[3] !== i || n[4] !== o || n[5] !== l || n[6] !== t ? (u = b => {
    i.trackEvent("glass.agents.appearance_changed", {
      source: "sidebar_context",
      agentSource: a,
      hadAppearance: o !== void 0,
      icon: b.icon,
      colorId: b.colorId
    }), l(t, b);
  }, n[2] = a, n[3] = i, n[4] = o, n[5] = l, n[6] = t, n[7] = u) : u = n[7];
  const d = u;
  let h;
  n[8] !== a || n[9] !== i || n[10] !== c || n[11] !== t ? (h = () => {
    i.trackEvent("glass.agents.appearance_cleared", {
      source: "sidebar_context",
      agentSource: a
    }), c(t);
  }, n[8] = a, n[9] = i, n[10] = c, n[11] = t, n[12] = h) : h = n[12];
  const p = h;
  let f;
  n[13] !== o || n[14] !== d || n[15] !== p ? (f = sZe(Yyx, {
    appearance: o,
    onAppearanceChange: d,
    onAppearanceClear: p
  }), n[13] = o, n[14] = d, n[15] = p, n[16] = f) : f = n[16];
  const g = f;
  let _;
  return n[17] !== o || n[18] !== g || n[19] !== e ? (_ = {
    appearance: o,
    appearancePanel: g,
    basePresentation: e
  }, n[17] = o, n[18] = g, n[19] = e, n[20] = _) : _ = n[20], vYb(_);
}
E(), Rt(), nee(), Lt(), Hl(), rle(), Bh(), Xx(), Bm();
import { c as Jyx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as e1x, useCallback as b9, useEffect as t1x, useLayoutEffect as n1x, useMemo as cLt, useRef as _au, useState as Vto } from "./react-runtime/react/esm-index-production.js";
zin(), pu(), kd(), n5s(), y4_(), Uk(), Yn(), EDt(), kme(), d1e(), E();
function i1x(t) {
  return {
    "data-perf-id": t
  };
}
Fb(), mm(), Xye(), E(), Rt(), vme(), Nc(), WG();
import { useCallback as _Yb } from "./react-runtime/react/esm-index-production.js";
import { jsx as bau, jsxs as r1x } from "./react-runtime/react/esm-jsx-runtime-production.js";
var s1x = 12,
  o1x = 2,
  a1x = 2,
  l1x = 3,
  c1x = 4;
function yau({
  hiddenFromAssistiveTech: t,
  onClick: e
} = {}) {
  const n = jh(HG),
    i = _Yb(() => {
      const a = n?.getState();
      return a?.phase === "live" ? a.connectedAtMs : void 0;
    }, [n]),
    r = Lp(n?.onDidChangeState, i),
    s = _Yb(() => n?.getState().phase === "live" ? n.getLineAudio()?.speaker : void 0, [n]),
    o = Lp(n?.onDidChangeState, s);
  return r1x("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-2lah0s glass-rar8zy glass-v853mj glass-196pc8s glass-1i4c3av glass-1ske5n1 glass-70xvah glass-1wm8ruf glass-spwq11 glass-k50ysn glass-uxw1ft",
    "aria-hidden": t || void 0,
    "aria-label": "Voice chat in progress",
    "data-component": "realtime-voice-sidebar-chip",
    onClick: e,
    role: "img",
    children: [bau("span", {
      className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-1kpxq89",
      "aria-hidden": !0,
      children: bau(TTn, {
        barColor: "var(--cursor-text-invert)",
        barCount: c1x,
        barGap: a1x,
        barHeight: l1x,
        barRadius: 9999,
        barWidth: o1x,
        fadeEdges: !1,
        fallback: "simulated",
        height: s1x,
        mode: "spectrum",
        sensitivity: .8,
        ...(o === void 0 ? {} : {
          stream: o
        })
      })
    }), r === void 0 ? null : bau(fSi, {
      connectedAtMs: r
    })]
  });
}
oBe(), zO(), E();
var u1x = " \u22C5 ",
  d1x = [{
    isEnabled: t => t?.showWorkspace === !0,
    getValue: t => t.workspaceName.length > 0 ? t.workspaceName : void 0
  }, {
    isEnabled: t => t?.showEnvironment === !0,
    getValue: t => t.environmentLabel
  }, {
    isEnabled: t => t?.showBranch === !0,
    getValue: t => t.branchName
  }, {
    isEnabled: t => t?.showSource === !0,
    getValue: t => t.sourceLabel
  }];
function h1x(t, e) {
  const n = d1x.flatMap(i => {
    if (!i.isEnabled(t)) return [];
    const r = i.getValue(e)?.trim();
    return r ? [r] : [];
  });
  return n.length > 0 ? n.join(u1x) : void 0;
}
Kie(), E(), CEe();
function bYb({
  effectiveGroupBy: t,
  subtitle: e,
  sourceMetadataEnabled: n,
  isPinnedSection: i = !1
}) {
  return {
    showWorkspace: e.workspace && t !== "workspace",
    showEnvironment: t !== "environment" && e.environment === "on",
    showBranch: e.branch,
    showEnvironmentIcon: al_(t, e.environmentIcon, i ? {
      isPinnedSection: !0
    } : void 0),
    showUpdatedAt: e.timestamp,
    showSource: n && e.source && t !== "source",
    showTrailingPr: e.prState
  };
}
function p1x(t) {
  return t === void 0 || !t.showWorkspace && !t.showEnvironment && !t.showBranch && !t.showSource && !t.showTrailingPr ? t : {
    ...t,
    showWorkspace: !1,
    showEnvironment: !1,
    showBranch: !1,
    showSource: !1,
    showTrailingPr: !1
  };
}
ENn(), _Fn(), Pen();
import { jsx as GR, jsxs as RJi, Fragment as m1x } from "./react-runtime/react/esm-jsx-runtime-production.js";
var f1x = ".ui-scroll-area__viewport";
function g1x(t) {
  return t.width === 0 && t.height === 0;
}
var v1x = {
    opacity: .25,
    userSelect: "none",
    WebkitUserDrag: "none"
  },
  _1x = "var(--ui-sidebar-leading-icon-size, var(--cursor-spacing-3-5))";
function b1x(t) {
  t.stopPropagation();
}
var PJi = {
    statusAffordanceRow: {
      "--glass-sidebar-status-affordance-opacity": "glass-1l2pgl3 glass-5c9m95 glass-w8sktj glass-bp9z7n",
      $$css: !0
    },
    agentMenuButtonRoot: {
      kkrTdU: "glass-1ypdohk glass-p6jrf8",
      $$css: !0
    },
    agentMenuEnd: {
      kOIVth: "glass-h77sq6",
      kjj79g: "glass-13a6bvl",
      $$css: !0
    },
    agentMenuActions: {
      kOIVth: "glass-h77sq6",
      $$css: !0
    },
    dragPreview: {
      kXHlph: "glass-6ikm8r",
      kORKVm: "glass-10wlt62",
      kMwMTN: "glass-1wd3ewq",
      kWkggS: "glass-f1vpex",
      kKwaWg: "glass-26q4nh",
      kaIpWk: "glass-1043rbw",
      $$css: !0
    }
  },
  y1x = {
    root: [{
      "glass--default-marker": "glass--default-marker",
      $$css: !0
    }, PJi.statusAffordanceRow, PJi.agentMenuButtonRoot],
    label: xac,
    end: PJi.agentMenuEnd,
    actions: PJi.agentMenuActions
  };
function S1x(t) {
  const e = Jyx(39);
  let n, i, r, s, o, a, l, c;
  e[0] !== t ? ({
    agentId: n,
    children: i,
    data: r,
    disabled: s,
    onPointerDown: o,
    ref: a,
    style: c,
    ...l
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8]);
  let u;
  e[9] !== n ? (u = LXw(n), e[9] = n, e[10] = u) : u = e[10];
  let d;
  e[11] !== r || e[12] !== s || e[13] !== u ? (d = {
    id: u,
    data: r,
    disabled: s
  }, e[11] = r, e[12] = s, e[13] = u, e[14] = d) : d = e[14];
  const {
      isDragging: h,
      listeners: p,
      setNodeRef: f
    } = zOi(d),
    g = _au(null),
    [_, b] = Vto(null);
  let y;
  e[15] !== a || e[16] !== f ? (y = [f, a, g], e[15] = a, e[16] = f, e[17] = y) : y = e[17];
  const S = H6(y),
    k = p?.onPointerDown;
  let w;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (w = {
    className: "glass--default-marker"
  }, e[18] = w) : w = e[18];
  const T = w.className,
    I = h || void 0;
  let A;
  e[19] !== n ? (A = lYb(n), e[19] = n, e[20] = A) : A = e[20];
  let P;
  e[21] !== k || e[22] !== o ? (P = U => {
    if (o?.(U), !U.defaultPrevented) {
      const j = g.current;
      j && b({
        origin: Bzr(j, U.clientX, U.clientY),
        source: j
      }), k?.(U);
    }
  }, e[21] = k, e[22] = o, e[23] = P) : P = e[23];
  let M;
  e[24] !== h || e[25] !== c ? (M = h ? {
    ...c,
    ...v1x
  } : c, e[24] = h, e[25] = c, e[26] = M) : M = e[26];
  let N;
  e[27] !== _ || e[28] !== h ? (N = h && _ ? GR(Uzr, {
    "data-sidebar-row-drag-preview": !0,
    follow: "pointermove",
    origin: _.origin,
    source: _.source,
    stylexStyles: PJi.dragPreview
  }) : null, e[27] = _, e[28] = h, e[29] = N) : N = e[29];
  let O;
  return e[30] !== i || e[31] !== S || e[32] !== l || e[33] !== N || e[34] !== I || e[35] !== A || e[36] !== P || e[37] !== M ? (O = RJi(Brt, {
    ...l,
    className: T,
    "data-dragging": I,
    "data-sidebar-item-key": A,
    onPointerDown: P,
    ref: S,
    style: M,
    children: [i, N]
  }), e[30] = i, e[31] = S, e[32] = l, e[33] = N, e[34] = I, e[35] = A, e[36] = P, e[37] = M, e[38] = O) : O = e[38], O;
}
function k1x({
  header: t,
  isActive: e,
  isCurrent: n,
  isRemote: i,
  fallbackName: r,
  parentHeader: s,
  metadataDisplayOptions: o,
  onSelect: a,
  hasActiveBackgroundWork: l = !1,
  hasRunningSubagentWork: c,
  onSelectBeside: u,
  onArchive: d,
  onUnarchive: h,
  onArchiveBelow: p,
  onDuplicate: f,
  canCreateProjectThread: g,
  onNewProjectThread: _,
  onCopyMessages: b,
  onCopyBranch: y,
  onCopyPullRequestLink: S,
  onCopyWebLink: k,
  onCopyDeeplink: w,
  onCopyAgentId: T,
  onShareChat: I,
  onExportChat: A,
  onOpenInNewWindow: P,
  getMigrationTargets: M,
  onMigrate: N,
  getAddToProjectTargets: O,
  onAddToProject: U,
  onOpenInWeb: j,
  onRename: $,
  onMarkRead: H,
  onMarkUnread: W,
  isPinned: z,
  onPin: K,
  onUnpin: G,
  onHoverStart: Y,
  onHoverEnd: Q,
  createAgentPrewarmHandle: X,
  presentation: ee,
  alternateMenu: te,
  tilesetOtherAgentsCount: ie,
  isTilesetLinkedHover: re = !1,
  isTilesetPeerOfActiveAgent: se = !1
}) {
  const oe = Qe(tg),
    le = Qe(no),
    ce = _l(g7l),
    ae = UHb(t),
    de = $Vt({
      subagentId: t.id,
      status: ae.status,
      hasLiveActivity: l
    }) ? "in_progress" : ae.status,
    ue = jf(t),
    pe = cLt(() => ue ? p1x(o) : o, [ue, o]),
    {
      hasActionRevealIntent: me,
      isTimestampIntentVisible: fe,
      onActionBlur: be,
      onActionFocus: ge,
      onBlur: _e,
      onFocus: Ee,
      onPointerEnter: ye,
      onPointerLeave: Te
    } = _qI(),
    [Ce, De] = Vto("closed"),
    Re = Ce === "open",
    [Me, Fe] = Vto(!1),
    we = te?.view ?? "actions",
    $e = pe?.showUpdatedAt === !0,
    Le = le.getComposerDataIfLoaded(t.id)?.subagentInfo?.parentComposerId,
    qe = _l(POi),
    Ue = _l("cloud_team_projects"),
    Pe = Gm(t.sharedProjectRootId),
    Oe = GHs(t),
    Je = cLt(() => {
      const es = LHi(t, {
        interactiveProjectParentHeader: s,
        projectPinningEnabled: qe,
        subagentInfoParentComposerId: Le
      });
      return Oe ? {
        ...es,
        rename: !1
      } : es;
    }, [t, Oe, s, qe, Le]),
    it = ovx(t.id),
    rt = JJv(t.id),
    Ke = Op(lIs),
    nt = Op(SHl),
    ze = e ? Ke : void 0,
    ct = e ? nt : void 0,
    ht = _au("sidebar_double_click"),
    [xe, lt] = Vto(!1),
    He = xe && Ce === "closed",
    Ne = b9(() => {
      lt(!1);
    }, []),
    tt = r === void 0 ? ae.name : t.name.value.trim() || r,
    ot = b9(async es => {
      await $?.(t, es, ht.current);
    }, [t, $]),
    gt = b4_({
      currentValue: tt,
      enabled: $ !== void 0 && Je.rename,
      onRename: ot,
      onRenameRequestHandled: Ne,
      renameRequested: He
    }),
    {
      handleRenameBlur: pt,
      handleRenameChange: mt,
      handleRenameDoubleClick: bt,
      handleRenameFocus: It,
      handleRenameKeyDown: Et,
      isRenaming: Tt,
      renameInputRef: Gt,
      renameValue: jt,
      stopRenameEventPropagation: Ft
    } = gt,
    Wt = cLt(() => new $ac(t.id, Je.pin, it), [it, t.id, Je.pin]),
    nn = _au(null),
    tn = b9(() => a(t, void 0, ee?.selectIntent), [t, a, ee?.selectIntent]),
    {
      isShortcutRevealActive: gn,
      shortcutLabel: Tn,
      shortcutRef: In
    } = LqI({
      agentId: t.id,
      onSelect: tn
    }),
    en = H6([nn, In]),
    wn = b9(es => {
      if (!Tt) {
        if (pau(es) && P) {
          es.preventDefault(), es.stopPropagation(), P(t);
          return;
        }
        if (es.altKey && u) {
          es.preventDefault(), es.stopPropagation(), u(t);
          return;
        }
        a(t, es, ee?.selectIntent);
      }
    }, [t, Tt, P, a, u, ee?.selectIntent]),
    fn = b9(es => {
      es.stopPropagation(), d?.(t, "hover");
    }, [d, t]),
    xn = b9(es => {
      es.stopPropagation(), ee?.endAction?.onClick(t);
    }, [ee, t]),
    di = b9(es => {
      es.stopPropagation(), ee?.hoverStatusAction?.onClick(t);
    }, [t, ee]),
    Vn = b9(() => {
      ht.current = "sidebar_context", lt(!0);
    }, []),
    Ti = b9(es => {
      ht.current = "sidebar_double_click", bt(es);
    }, [bt]),
    hi = b9(() => {
      ae.hasUnreadMessages ? H?.(t) : W?.(t);
    }, [ae.hasUnreadMessages, t, H, W]),
    Ai = b9(() => {
      d?.(t, "context_menu");
    }, [d, t]),
    Ci = b9(es => {
      es.stopPropagation(), h?.(t, "hover");
    }, [h, t]),
    un = b9(() => {
      h?.(t, "context_menu");
    }, [h, t]),
    Ln = b9(() => {
      p?.(t);
    }, [p, t]),
    Jn = b9(es => {
      es.stopPropagation(), z ? G?.(t) : K?.(t);
    }, [z, K, G, t]),
    Pi = b9(() => {
      z ? G?.(t) : K?.(t);
    }, [z, K, G, t]),
    Mi = b9(() => {
      ee?.hoverStatusAction && Fe(!0), ye(), Y?.(t);
    }, [t, Y, ee, ye]),
    $n = b9(() => {
      ee?.hoverStatusAction && Fe(!1), Te(), Q?.(t);
    }, [Te, t, Q, ee]),
    Nn = b9(() => {
      f?.(t);
    }, [f, t]),
    Gn = b9(() => {
      _?.(t);
    }, [t, _]),
    Ei = b9(() => {
      I?.(t);
    }, [t, I]),
    Pn = b9(() => {
      A?.(t);
    }, [A, t]),
    An = cLt(() => {
      if (!(!Re || !M || !N)) return M(t);
    }, [M, t, Re, N]),
    zn = cLt(() => {
      if (!(!Re || !O || !U)) return O(t);
    }, [O, t, Re, U]),
    kn = b9(() => {
      j?.(t);
    }, [j, t]),
    Di = b9(() => {
      P?.(t);
    }, [t, P]);
  t1x(() => {
    if (!X) return;
    const es = X(t.id);
    return () => es.dispose();
  }, [X, t.id]), n1x(() => {
    if (!e) return;
    const es = nn.current;
    if (!es) return;
    const Si = es.closest(f1x);
    let Bs = !0;
    function Cr() {
      Bs = !1, Hr.disconnect(), Us?.disconnect();
    }
    const Hr = new IntersectionObserver(_o => {
        const Li = _o.at(-1);
        !Bs || !Li || g1x(Li.boundingClientRect) || (Cr(), Li.intersectionRatio < 1 && es.scrollIntoView({
          block: "nearest"
        }));
      }, {
        root: Si,
        threshold: 1
      }),
      Us = Si ? new IntersectionObserver(_o => {
        Bs && _o.at(-1)?.isIntersecting && (Hr.unobserve(es), Hr.observe(es));
      }) : void 0;
    return Hr.observe(es), Si && Us?.observe(Si), Cr;
  }, [e]);
  const on = t.source === "draft",
    Xt = ae.hasUnreadMessages,
    vn = Xt && !on && !ae.isArchived,
    Hn = on || ae.isArchived && !e ? "muted" : void 0,
    {
      label: Rn,
      icon: Bn
    } = u2c({
      id: t.id,
      source: t.source,
      sharedProjectRootId: Pe,
      isOwnedByDifferentTeamMember: t.isOwnedByDifferentTeamMember
    }, Ue),
    Hi = ee?.archiveActionVisibility !== "hidden",
    vi = Hi && Je.archive && d && !ae.isArchived,
    nr = Hi && Je.archive && p && !ae.isArchived,
    $i = ae.isArchived && h,
    mi = Je.pin && (K || G),
    _r = cLt(() => {
      const es = !ue && N && An ? x3c({
          targets: An,
          noTargetsReason: p7l({
            header: t,
            workspaceMetadataService: oe,
            targets: An
          }),
          onSelectTarget: Us => N(t, Us)
        }) : void 0,
        Si = U && zn ? zn.map(Us => ({
          id: Us.id,
          label: Us.label,
          iconAppearance: Us.appearance,
          onSelect: () => U(t, Us.id)
        })) : void 0,
        Bs = t.source === "cloud",
        Cr = ae.prUrl,
        Hr = Je.copyChat && b ? FHs({
          copyAgentId: T ? () => T(t) : void 0,
          copyBranch: ae.branchName && y ? () => y(t) : void 0,
          copyPullRequestLink: Cr && S ? () => S(Cr) : void 0,
          copyTranscript: () => b(t),
          copyWebLink: Bs && k ? () => k(t) : void 0,
          copyDeeplink: Bs && w ? () => w(t) : void 0
        }) : [];
      return BHs("sidebar-context", {
        capabilities: Je,
        isPinned: z,
        isArchived: ae.isArchived,
        hasUnreadMessages: ae.hasUnreadMessages,
        rename: $ ? {
          onSelect: Vn
        } : void 0,
        editProjectIcon: te ? {
          onSelect: te.onEditIcon,
          closeOnSelect: !1
        } : void 0,
        pin: mi ? {
          onSelect: Pi,
          shortcut: ze
        } : void 0,
        markReadUnread: H || W ? {
          onSelect: hi
        } : void 0,
        addToProjectItems: Si,
        moveItems: es,
        openInNewWindow: P ? {
          onSelect: Di
        } : void 0,
        fork: !ue && f ? {
          onSelect: Nn
        } : void 0,
        newProjectThread: ue && g?.(t) && _ ? {
          onSelect: Gn
        } : void 0,
        copyItems: Hr,
        share: I ? {
          onSelect: Ei
        } : void 0,
        exportAgent: A ? {
          onSelect: Pn
        } : void 0,
        openInWeb: j && t.source === "cloud" ? {
          onSelect: kn
        } : void 0,
        archive: vi ? {
          label: Rn,
          icon: Bn,
          onSelect: Ai,
          shortcut: ct
        } : void 0,
        archiveBelow: nr ? {
          onSelect: Ln
        } : void 0,
        unarchive: $i ? {
          onSelect: un
        } : void 0
      });
    }, [zn, ae.branchName, ae.hasUnreadMessages, ae.isArchived, ae.prUrl, Bn, Rn, ct, g, Ln, Ai, Nn, Pn, Gn, Di, kn, Pi, Vn, Ei, hi, un, t, z, ue, Je, An, U, y, w, T, b, S, k, f, A, H, W, N, _, P, j, $, I, ze, te, vi, nr, mi, $i, oe]),
    rs = gKe({
      header: t,
      isRemote: i ?? !1,
      forProjectSidebarRow: ue,
      showLocalEnvironmentIcon: s === void 0 && ce,
      workspaceMetadataService: oe
    }),
    As = t.createdFromLocalScheduledTask !== void 0 ? "clock" : void 0,
    Wr = As ?? (s === void 0 ? rs.icon : GWg(t, s, oe)),
    Ji = (pe?.showEnvironmentIcon !== !1 || rs.icon === "fork") && Wr !== void 0,
    gs = ONn(t.targetEnvironment),
    zs = cLt(() => DBl(t.targetEnvironment, t.environment.value, ae.repoUrls), [ae.repoUrls, t.environment.value, gs]),
    Jr = pe?.showSource === !0 ? D$g(t) : void 0,
    mo = cLt(() => h1x(pe, {
      workspaceName: zs,
      branchName: ae.branchName,
      environmentLabel: rs.inlineLabel,
      sourceLabel: Jr
    }), [ae.branchName, rs.inlineLabel, pe, Jr, zs]),
    ml = Ji && Wr !== void 0 ? GR(TB.EnvironmentIndicator, {
      envIcon: Wr,
      isActive: e,
      variant: "trailing"
    }) : null,
    Pa = pe?.showTrailingPr === !0 && Cjg({
      prUrl: ae.prUrl,
      prLifecycle: ae.prLifecycle
    }) ? GR(SGb, {
      prUrl: ae.prUrl,
      prLifecycle: ae.prLifecycle
    }) : null,
    Or = OFl(t.id) && !e,
    go = Or ? GR(yau, {}) : $e ? GR(uru, {
      header: t,
      placement: "inline"
    }) : null,
    $s = Or || $e,
    ha = Or ? GR(yau, {
      hiddenFromAssistiveTech: Tt || !me,
      onClick: wn
    }) : $e ? GR(uru, {
      header: t,
      hiddenFromAssistiveTech: Tt || !me,
      placement: "hover",
      useInlineWidth: !0
    }) : fe ? GR(uru, {
      header: t,
      hiddenFromAssistiveTech: Tt || !me,
      placement: "hover"
    }) : null,
    Jo = Pa || ml || go ? RJi(m1x, {
      children: [Pa, ml, go]
    }) : null,
    Ol = Tn === void 0 ? null : GR(deo, {
      label: Tn
    }),
    Zs = gn ? void 0 : GR("span", {
      className: "glass-jp7ctv",
      "data-no-drag": !0,
      onBlur: be,
      onFocus: ge,
      onPointerDown: es => es.stopPropagation(),
      children: RJi(bne, {
        children: [$s ? null : ha, mi ? GR(Cs, {
          content: GR(to, {
            shortcut: ze,
            title: z ? "Unpin" : "Pin"
          }),
          offset: 6,
          children: GR(co, {
            "aria-label": z ? "Unpin" : "Pin",
            tone: "tertiary",
            icon: "pin",
            iconVariant: z ? "filled" : "outline",
            onClick: Jn,
            size: "sm",
            tabIndex: -1,
            variant: "text"
          })
        }) : null, ee?.endAction ? GR(Cs, {
          content: GR(to, {
            title: ee.endAction.ariaLabel
          }),
          offset: 6,
          children: GR(co, {
            "aria-label": ee.endAction.ariaLabel,
            tone: "tertiary",
            icon: ee.endAction.icon,
            onClick: xn,
            size: "sm",
            variant: "text"
          })
        }) : null, $i ? GR(Cs, {
          content: GR(to, {
            title: "Unarchive"
          }),
          offset: 6,
          children: GR(co, {
            "aria-label": "Unarchive",
            tone: "tertiary",
            icon: "redo",
            onClick: Ci,
            size: "sm",
            tabIndex: -1,
            variant: "text"
          })
        }) : vi ? GR(Cs, {
          content: GR(to, {
            shortcut: ct,
            title: Rn
          }),
          offset: 6,
          children: GR(co, {
            "aria-label": Rn,
            tone: "tertiary",
            icon: Bn,
            onClick: fn,
            size: "sm",
            tabIndex: -1,
            variant: "text"
          })
        }) : null, $s ? ha : null]
      })
    }),
    io = gn ? Ol ?? void 0 : Jo ?? void 0,
    Yo = Tt,
    nc = GR(ppc, {
      appearance: ee?.appearance,
      hasRunningSubagentWork: c,
      hasUnreadMessages: Xt,
      header: t,
      isArchived: ae.isArchived,
      isMigrating: rt,
      status: de
    }),
    wo = ee?.hoverStatusAction ? RJi("span", {
      className: "glass-1n2onr6 glass-2lah0s glass-1h43c06 glass-1e9857e glass-14ju556",
      onDoubleClick: ue ? b1x : void 0,
      children: [GR("span", {
        "data-sidebar-row-leading-icon": "",
        ...{
          0: {
            className: "glass-10l6tqk glass-10a8y8t glass-78zum5 glass-6s0dn4 glass-l56j7k glass-1hc1fzr glass-m3ntvq"
          },
          1: {
            className: "glass-10l6tqk glass-10a8y8t glass-78zum5 glass-6s0dn4 glass-l56j7k glass-g01cxk"
          }
        }[!!Me << 0],
        children: nc
      }), GR("span", {
        ...{
          0: {
            className: "glass-10l6tqk glass-10a8y8t glass-78zum5 glass-6s0dn4 glass-l56j7k glass-g01cxk glass-137i37n glass-47corl glass-1wbyfki glass-9tu13d glass-11xpdln glass-4wkmsb glass-1bqoo3p glass-qh6bsh"
          },
          2: {
            className: "glass-10l6tqk glass-10a8y8t glass-78zum5 glass-6s0dn4 glass-l56j7k glass-9tu13d glass-11xpdln glass-4wkmsb glass-1bqoo3p glass-qh6bsh glass-1hc1fzr glass-67bb7w"
          },
          1: {
            className: "glass-10l6tqk glass-10a8y8t glass-78zum5 glass-6s0dn4 glass-l56j7k glass-g01cxk glass-137i37n glass-47corl glass-1wbyfki glass-11xpdln glass-4wkmsb glass-1bqoo3p glass-qh6bsh glass-7p49u4"
          },
          3: {
            className: "glass-10l6tqk glass-10a8y8t glass-78zum5 glass-6s0dn4 glass-l56j7k glass-11xpdln glass-4wkmsb glass-1bqoo3p glass-qh6bsh glass-1hc1fzr glass-67bb7w glass-7p49u4"
          }
        }[!!Me << 1 | !!ee.hoverStatusAction.isExpanded << 0],
        "data-disclosure-action": "",
        children: GR(co, {
          "aria-expanded": ee.hoverStatusAction.isExpanded,
          "aria-label": ee.hoverStatusAction.ariaLabel,
          icon: "chevron-down",
          iconSize: _1x,
          onClick: di,
          onPointerDown: es => es.stopPropagation(),
          size: "sm",
          tone: "tertiary",
          variant: "text"
        })
      })]
    }) : GR("span", {
      "data-sidebar-row-leading-icon": "",
      children: nc
    }),
    bl = GR(cwe, {
      ...i1x(ue ? "glass-sidebar-project-row" : "glass-sidebar-agent-row"),
      actions: Zs,
      beforeEndIcon: io,
      "data-sidebar-file-drop-agent-id": s === void 0 ? t.id : void 0,
      "data-sidebar-file-drop-parent-agent-id": s?.id,
      description: mo,
      draggable: !1,
      isActive: e,
      isCurrent: n,
      isEditing: Tt,
      isUnread: vn,
      onBlur: _e,
      onClick: wn,
      onDoubleClick: $ && Je.rename ? Ti : void 0,
      onDragStartCapture: es => {
        es.preventDefault(), es.stopPropagation();
      },
      onFocus: Ee,
      onPointerEnter: Mi,
      onPointerLeave: $n,
      ref: en,
      stylexStyles: y1x,
      tilesetState: re ? "linked-hover" : se ? "peer-active" : void 0,
      tone: Hn,
      statusIcon: wo,
      children: Tt ? GR(Ski, {
        "aria-label": D("glass.agentMenuItem.renameAgent", "Rename agent"),
        onBlur: pt,
        onChange: mt,
        onClick: Ft,
        onDoubleClick: Ft,
        onFocus: It,
        onKeyDown: Et,
        onMouseDown: Ft,
        ref: Gt,
        size: "inherit",
        sizing: "fill",
        value: jt
      }) : GR(H7v, {
        environmentDisplay: {
          icon: rs.icon,
          inlineLabel: rs.inlineLabel
        },
        environmentIconOverride: s === void 0 ? As : Wr,
        fallbackName: r,
        header: t,
        isActive: e,
        isRemote: i ?? !1,
        showInlineEnvironment: !1,
        tilesetOtherAgentsCount: ie
      })
    }),
    hl = b9(es => {
      De(es ? "open" : "closing"), es ? lt(!1) : te?.onViewChange("actions"), te?.onContextMenuOpenChange?.(es);
    }, [te]),
    Fi = es => {
      es || De("closed");
    },
    Kn = !Tt,
    Gr = _r.length > 0 || te !== void 0 ? RJi(vl, {
      onOpenChange: hl,
      onOpenChangeComplete: Fi,
      children: [GR(vl.Trigger, {
        disabled: !Kn,
        children: bl
      }), Kn ? GR(vl.Content, {
        "aria-label": "Agent actions",
        header: we === "appearance" && te ? te.appearanceHeader : void 0,
        maxWidth: kI,
        minWidth: GM,
        children: we === "appearance" && te ? te.appearancePanel : GR(aru, {
          items: _r,
          sections: jHs
        })
      }) : null]
    }) : bl;
  return GR(Bnu, {
    disabled: Yo,
    header: t,
    keepOpenOnPress: !0,
    children: GR(S1x, {
      agentId: t.id,
      data: Wt,
      disabled: Tt || s !== void 0,
      children: Gr
    })
  });
}
var Kto = e1x(k1x);
import { jsx as w1x } from "./react-runtime/react/esm-jsx-runtime-production.js";
function C1x(t) {
  const e = qyx(4),
    {
      alternateMenu: n,
      presentation: i
    } = Zyx(t.header, t.presentation);
  let r;
  return e[0] !== n || e[1] !== i || e[2] !== t ? (r = w1x(Kto, {
    ...t,
    alternateMenu: n,
    presentation: i
  }), e[0] = n, e[1] = i, e[2] = t, e[3] = r) : r = e[3], r;
}
var T1x = zyx(C1x);
E(), Rt(), nee(), zin(), Xye();
import { c as E1x } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as I1x } from "./react-runtime/react/esm-index-production.js";
import { jsx as yYb, jsxs as x1x } from "./react-runtime/react/esm-jsx-runtime-production.js";
function A1x(t) {
  const e = E1x(21);
  let n, i;
  e[0] !== t ? ({
    children: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  const {
      alternateMenu: r,
      presentation: s
    } = Qyx(i.header, i.presentation),
    o = vY_(i.header);
  let a;
  e[3] !== i.header.id ? (a = new zac(i.header.id), e[3] = i.header.id, e[4] = a) : a = e[4];
  const l = a;
  let c;
  e[5] !== i.header.id ? (c = NXw(i.header.id), e[5] = i.header.id, e[6] = c) : c = e[6];
  let u;
  e[7] !== l || e[8] !== c ? (u = {
    id: c,
    data: l
  }, e[7] = l, e[8] = c, e[9] = u) : u = e[9];
  const {
      setNodeRef: d
    } = EZt(u),
    h = o ? void 0 : r;
  let p;
  e[10] !== s || e[11] !== i || e[12] !== h ? (p = yYb(Kto, {
    ...i,
    alternateMenu: h,
    presentation: s
  }), e[10] = s, e[11] = i, e[12] = h, e[13] = p) : p = e[13];
  let f;
  e[14] !== n || e[15] !== p ? (f = x1x("div", {
    className: "glass-78zum5 glass-dt5ytf",
    children: [p, n]
  }), e[14] = n, e[15] = p, e[16] = f) : f = e[16];
  let g;
  return e[17] !== i.header.id || e[18] !== d || e[19] !== f ? (g = yYb(wvi, {
    "data-project-agent-drop-id": i.header.id,
    ref: d,
    children: f
  }), e[17] = i.header.id, e[18] = d, e[19] = f, e[20] = g) : g = e[20], g;
}
var R1x = I1x(A1x);
E();
import { Component as P1x } from "./react-runtime/react/esm-index-production.js";
var M1x = class extends P1x {
  getSnapshotBeforeUpdate(t) {
    return this.props.active && !D1x(t.layout, this.props.layout) && Hyx(), null;
  }
  componentDidUpdate() {
    this.props.active && Wyx();
  }
  render() {
    return null;
  }
};
function D1x(t, e) {
  return t.length === e.length && t.every((n, i) => Object.is(n, e[i]));
}
E(), Rt(), Ns();
import { c as SYb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as N1x, useEffect as L1x, useRef as O1x, useState as F1x } from "./react-runtime/react/esm-index-production.js";
import { jsx as MJi, jsxs as kYb, Fragment as B1x } from "./react-runtime/react/esm-jsx-runtime-production.js";
function U1x(t, e) {
  const n = [],
    i = [];
  for (const r of t) e.includes(r.id) ? i.push({
    item: r,
    after: []
  }) : (i.at(-1)?.after ?? n).push(r);
  return i.length > 0 ? {
    before: n,
    kept: i
  } : void 0;
}
function j1x(t, e) {
  if (t === void 0) return "none";
  const n = t.kept.length - 1,
    i = [t.before.length > 0 ? "before" : void 0, ...t.kept.map(({
      after: r
    }, s) => r.length > 0 || s === n && e ? `after${s}` : void 0)].filter(r => r !== void 0).join(",");
  return i === "" ? "static" : `clips:${i}`;
}