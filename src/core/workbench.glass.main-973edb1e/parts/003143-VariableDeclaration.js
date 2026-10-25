var n$s,
  UPc = L({
    "collapsed-apps-rail-layout.react.js"() {
      "use strict";

      E(), Rt(), KTe(), RU_(), ZU_(), n$s = hDT({
        canExpand: !1,
        compactHidden: !1,
        iconOnly: !1,
        minimized: !1,
        onMinimizedChange: () => {},
        setCompactHidden: () => {},
        sidecarLayout: LPc
      });
    }
  });
import { c as gDT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as tj_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as i$s, jsxs as nj_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function vDT(t) {
  const e = gDT(34),
    {
      row: n,
      trigger: i,
      tooltip: r,
      renderEntry: s
    } = t,
    [o, a] = tj_(!1),
    [l, c] = tj_(""),
    u = n.submenu ?? rj_,
    d = n.submenuSearch;
  let h;
  e[0] !== l || e[1] !== d ? (h = d ? l.trim() : "", e[0] = l, e[1] = d, e[2] = h) : h = e[2];
  const p = h;
  let f;
  e: {
    if (!p) {
      f = u;
      break e;
    }
    let M;
    if (e[3] !== u || e[4] !== p) {
      const N = new Map(u.map(bDT));
      M = Qjs(p, u.map(_DT), u.length).flatMap(O => N.get(O.planId) ?? []), e[3] = u, e[4] = p, e[5] = M;
    } else M = e[5];
    f = M;
  }
  const g = f,
    _ = n.kind !== "terminals";
  let b;
  e[6] !== p ? (b = (M, N) => {
    if (M) {
      a(!0);
      return;
    }
    if (N.reason === "trigger-hover" && p) {
      N.cancel();
      return;
    }
    a(!1), c("");
  }, e[6] = p, e[7] = b) : b = e[7];
  let y;
  e[8] !== o || e[9] !== r || e[10] !== i ? (y = r === void 0 ? i : i$s(Cs, {
    content: o ? null : r,
    offset: 6,
    placement: "left",
    children: i
  }), e[8] = o, e[9] = r, e[10] = i, e[11] = y) : y = e[11];
  let S;
  e[12] !== y ? (S = i$s(mn.Trigger, {
    openOnHover: !0,
    children: y
  }), e[12] = y, e[13] = S) : S = e[13];
  const k = n.label;
  let w;
  e[14] !== l || e[15] !== d ? (w = d ? i$s(mn.Input, {
    "aria-label": d.label,
    autoFocus: !0,
    onChange: c,
    placeholder: d.placeholder,
    value: l
  }) : void 0, e[14] = l, e[15] = d, e[16] = w) : w = e[16];
  let T;
  e[17] !== s || e[18] !== g ? (T = g.map(s), e[17] = s, e[18] = g, e[19] = T) : T = e[19];
  let I;
  e[20] !== d || e[21] !== g.length ? (I = d && g.length === 0 ? i$s(mn.EmptyState, {
    children: d.emptyLabel
  }) : null, e[20] = d, e[21] = g.length, e[22] = I) : I = e[22];
  let A;
  e[23] !== n.label || e[24] !== I || e[25] !== w || e[26] !== T ? (A = nj_(mn.Content, {
    "aria-label": k,
    header: w,
    maxHeight: Scc,
    placement: "right-start",
    width: ij_,
    children: [T, I]
  }), e[23] = n.label, e[24] = I, e[25] = w, e[26] = T, e[27] = A) : A = e[27];
  let P;
  return e[28] !== o || e[29] !== A || e[30] !== _ || e[31] !== b || e[32] !== S ? (P = nj_(mn, {
    closeOnSelect: _,
    onOpenChange: b,
    open: o,
    children: [S, A]
  }), e[28] = o, e[29] = A, e[30] = _, e[31] = b, e[32] = S, e[33] = P) : P = e[33], P;
}
function _DT(t) {
  return {
    planId: t.id,
    title: t.label
  };
}
function bDT(t) {
  return [t.id, t];
}
var ij_,
  rj_,
  yDT = L({
    "collapsed-apps-rail-row-flyout.react.js"() {
      "use strict";

      E(), Rt(), Xx(), Zjs(), ij_ = 320, rj_ = [];
    }
  });
function SDT(t) {
  return t.type === "activateTab" ? oj_[t.tabKind] ?? {
    action: "open_tab",
    section: "openTabs"
  } : sj_[t.type];
}
function kDT(t, e) {
  t.trackEvent("glass.collapsed_apps_rail.action", SDT(e));
}
function wDT(t, e) {
  t.trackEvent("glass.collapsed_apps_rail.toggled", e);
}
function CDT(t, e) {
  t.trackEvent("glass.collapsed_apps_rail.section_toggled", e);
}
var sj_,
  oj_,
  TDT = L({
    "glass-collapsed-apps-rail-analytics.js"() {
      "use strict";

      E(), l_(), sj_ = {
        openSideChat: {
          action: "open_side_chat",
          section: "sideChats"
        },
        openChanges: {
          action: "open_changes",
          section: "changes"
        },
        showPr: {
          action: "open_pr",
          section: "prs"
        },
        openDesktop: {
          action: "open_desktop",
          section: "desktop"
        },
        openEnvironmentSetup: {
          action: "open_environment",
          section: "environment"
        },
        openMachine: {
          action: "open_machine",
          section: "machine"
        },
        openWeb: {
          action: "open_browser",
          section: "browsers"
        },
        openFiles: {
          action: "open_file",
          section: "files"
        },
        openTerminalApp: {
          action: "open_terminal",
          section: "terminals"
        },
        openTerminal: {
          action: "open_terminal",
          section: "terminals"
        }
      }, oj_ = {
        [Ot.File]: {
          action: "open_file",
          section: "files"
        },
        [Ot.Browser]: {
          action: "open_browser",
          section: "browsers"
        },
        [Ot.Terminal]: {
          action: "open_terminal",
          section: "terminals"
        },
        [Ot.Canvas]: {
          action: "open_canvas",
          section: "canvases"
        },
        [Ot.Plan]: {
          action: "open_plan",
          section: "plans"
        },
        [Ot.SideChat]: {
          action: "open_side_chat",
          section: "sideChats"
        },
        [Ot.Vnc]: {
          action: "open_desktop",
          section: "desktop"
        },
        [Ot.AgentVnc]: {
          action: "open_desktop",
          section: "desktop"
        }
      };
    }
  });
function EDT(t) {
  const e = t.ownerAgentId.trim();
  if (!e) return [];
  const n = o => {
      const a = o?.trim();
      if (a) return L9e(a, l => t.headers.find(c => c.id === l));
    },
    i = new Map(),
    r = new Map();
  for (const o of t.headers) {
    if (!LAt(o) || n(o.subagentParentId) !== e) continue;
    r.set(o.id, o.lastUpdatedAt?.value || o.createdAt || 0);
    const l = o.name.value.trim() || "Side Chat";
    i.set(o.id, {
      agentId: o.id,
      tabId: o3i(o.id),
      label: l,
      isOpen: !1,
      active: !1
    });
  }
  for (const o of t.openTabs) {
    if (o.kind !== Ot.SideChat || t.isOpenTabVisible !== void 0 && !t.isOpenTabVisible(o, e)) continue;
    const a = typeof o.props.agentId == "string" ? o.props.agentId.trim() : "";
    if (!a) continue;
    const l = n(typeof o.props.ownerAgentId == "string" ? o.props.ownerAgentId : void 0),
      c = i.get(a);
    if (!c && l !== void 0 && l !== e) continue;
    const u = o.label?.trim() || c?.label || "Side Chat";
    i.set(a, {
      agentId: a,
      tabId: o.id,
      label: u,
      isOpen: !0,
      active: t.activeTabId === o.id
    });
  }
  const s = (o, a) => t.order === "recency" ? (r.get(a.agentId) ?? 0) - (r.get(o.agentId) ?? 0) : 0;
  return [...i.values()].sort((o, a) => s(o, a) || o.label.localeCompare(a.label) || o.agentId.localeCompare(a.agentId));
}
var IDT = L({
  "agent-side-chat-inventory.js"() {
    "use strict";

    E(), rx(), l_(), DX(), RR();
  }
});
import { c as xDT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as ADT, useSyncExternalStore as RDT } from "./react-runtime/react/esm-index-production.js";
function aj_(t, e, n) {
  const i = xDT(11),
    r = n === void 0 ? "label" : n,
    s = jh(oa);
  let o;
  i[0] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    key: "",
    tabs: []
  }, i[0] = o) : o = i[0];
  const a = ADT(o);
  let l;
  i[1] !== e || i[2] !== s || i[3] !== r || i[4] !== t?.manager ? (l = h => {
    const p = t?.manager.subscribeAll(h) ?? MDT,
      f = new Pt(),
      g = () => {
        if (f.clear(), r !== "recency" || !s) return;
        const b = S => s.getAgentHeader(S),
          y = L9e(e, b);
        for (const S of s.agents.value) LAt(S) && S.subagentParentId !== void 0 && L9e(S.subagentParentId, b) === y && f.add(S.lastUpdatedAt.onChange(h));
      };
    g();
    const _ = s?.agents.onChange(() => {
      g(), h();
    });
    return () => {
      p(), _?.dispose(), f.dispose();
    };
  }, i[1] = e, i[2] = s, i[3] = r, i[4] = t?.manager, i[5] = l) : l = i[5];
  const c = l;
  let u;
  i[6] !== e || i[7] !== s || i[8] !== r || i[9] !== t ? (u = () => {
    if (!t || !s) return a.current = {
      key: "",
      tabs: jPc
    }, jPc;
    const h = t.manager.getGroup(Ds),
      p = EDT({
        ownerAgentId: L9e(e, g => s.getAgentHeader(g)),
        headers: s.agents.value,
        openTabs: t.manager.getAllTabs(),
        activeTabId: h?.activeTabId,
        isOpenTabVisible: (g, _) => t.isTabVisibleForAgent(g, _),
        order: r
      }),
      f = p.map(PDT).join("|");
    return f !== a.current.key && (a.current = {
      key: f,
      tabs: p
    }), a.current.tabs;
  }, i[6] = e, i[7] = s, i[8] = r, i[9] = t, i[10] = u) : u = i[10];
  const d = u;
  return RDT(c, d, d);
}
function PDT(t) {
  return `${t.agentId}\0${t.tabId}\0${t.active}\0${t.isOpen}\0${t.label}`;
}
function MDT() {}
var jPc,
  lj_ = L({
    "use-agent-side-chat-tabs.react.js"() {
      "use strict";

      E(), Ve(), ul(), Yn(), rx(), IDT(), RR(), DX(), jPc = [];
    }
  });
import { c as DDT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as NDT, useSyncExternalStore as LDT } from "./react-runtime/react/esm-index-production.js";
function ODT(t, e) {
  const n = t.kind === "entry" ? t : void 0,
    i = n?.status;
  return {
    authorLogin: i?.authorLogin,
    baseBranch: i?.baseBranch,
    branchName: n?.branchName.trim() || void 0,
    isClosed: i?.isClosed,
    isDraft: i?.isDraft,
    isMerged: i?.isMerged,
    membership: i === void 0 ? void 0 : {
      parentId: i.stackParentId,
      position: i.stackPosition,
      prId: i.prId,
      source: i.stackSource,
      stackId: i.stackId
    },
    prTitle: e,
    prUrl: t.prUrl,
    updatedAtMs: t.recencyAtMs
  };
}
function FDT(t, e) {
  return e === void 0 ? void 0 : t.length;
}
function BDT(t) {
  const {
      agentId: e,
      descriptors: n,
      openPrTabs: i,
      getMetadataTitle: r
    } = t,
    s = new Map();
  for (const l of i) {
    const c = ap(l.identityUrl);
    c && !s.has(c) && s.set(c, l);
  }
  const o = [],
    a = new Set();
  for (const l of n) {
    if (e !== void 0 && !a3w(l, e)) continue;
    const c = ap(l.prUrl);
    if (!c || a.has(c)) continue;
    a.add(c);
    const u = s.get(c),
      d = l.kind === "entry" ? l : void 0,
      h = r?.(l.prUrl) ?? l.prTitle;
    o.push({
      active: u?.isActive === !0,
      branchName: d?.branchName.trim() || void 0,
      createdAtMs: l.createdAtMs,
      icon: l.prStatusIcon,
      label: l.label,
      prNumber: sV(l.prUrl),
      prTitle: h,
      prUrl: l.prUrl,
      recencyAtMs: l.recencyAtMs,
      repoPath: d?.repoPath.trim() || void 0,
      seed: ODT(l, h),
      status: d?.status,
      tabId: u?.id
    });
  }
  return o;
}
function UDT(t) {
  const {
      tabPersistenceService: e,
      agentId: n
    } = t,
    i = e.getActiveTabId();
  return e.manager.findAllTabsByKind(Ot.Pr).filter(r => r.type === "tab").map(r => r.instance).filter(r => n === void 0 || e.isTabVisibleForAgent(r, n)).map(r => ({
    id: r.id,
    identityUrl: VRt(r),
    isActive: i === r.id
  }));
}
function $Pc(t) {
  const e = DDT(7),
    {
      agentId: n,
      tabPersistenceService: i,
      metadataTitles: r
    } = t;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    key: "",
    items: []
  }, e[0] = s) : s = e[0];
  const o = NDT(s);
  let a;
  e[1] !== i ? (a = d => {
    if (!i) return $DT;
    const h = i.perBranchPrTabDescriptors.onChange(d),
      p = i.manager.subscribeAll(d);
    return d(), () => {
      h.dispose(), p();
    };
  }, e[1] = i, e[2] = a) : a = e[2];
  const l = a;
  let c;
  e[3] !== n || e[4] !== r || e[5] !== i ? (c = () => {
    if (!i) return o.current = {
      key: "",
      items: HPc
    }, HPc;
    const d = BDT({
        agentId: n,
        descriptors: i.perBranchPrTabDescriptors.value,
        openPrTabs: UDT({
          tabPersistenceService: i,
          agentId: n
        }),
        getMetadataTitle: r ? p => r.get(p) : void 0
      }),
      h = d.map(jDT).join("|");
    return h !== o.current.key && (o.current = {
      key: h,
      items: d
    }), o.current.items;
  }, e[3] = n, e[4] = r, e[5] = i, e[6] = c) : c = e[6];
  const u = c;
  return LDT(l, u, u);
}
function jDT(t) {
  return `${t.prUrl}\0${t.tabId ?? ""}\0${t.active}\0${t.icon}\0${t.label}\0${t.prTitle ?? ""}\0${t.branchName ?? ""}\0${t.recencyAtMs ?? ""}\0${t.createdAtMs ?? ""}\0${t.repoPath ?? ""}\0${JSON.stringify(t.status)}`;
}
function $DT() {}
var HPc,
  WPc = L({
    "visible-pr-list.react.js"() {
      "use strict";

      E(), nS(), zo(), l_(), tK(), HPc = [];
    }
  });
import { c as cj_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as HDT, useState as uj_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as WDT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function r$s(t) {
  const e = cj_(14),
    n = pre();
  let i;
  e[0] !== n || e[1] !== t ? (i = {
    shown: t,
    floatingPanels: n,
    armed: !1
  }, e[0] = n, e[1] = t, e[2] = i) : i = e[2];
  const [r, s] = uj_(i);
  (r.shown !== t || r.floatingPanels !== n) && s({
    shown: t,
    floatingPanels: n,
    armed: n && r.floatingPanels && (r.armed || r.shown !== t)
  });
  const o = r.armed;
  let a;
  e[3] !== t ? (a = {
    shown: t,
    active: !1,
    entrance: 0
  }, e[3] = t, e[4] = a) : a = e[4];
  const [l, c] = uj_(a);
  l.shown !== t && c({
    shown: t,
    active: !t,
    entrance: t && l.active ? l.entrance + 1 : l.entrance
  });
  let u;
  e[5] !== l.active ? (u = () => {
    if (!l.active) return;
    const _ = setTimeout(() => c(GDT), hj_);
    return () => clearTimeout(_);
  }, e[5] = l.active, e[6] = u) : u = e[6];
  let d;
  e[7] !== l ? (d = [l], e[7] = l, e[8] = d) : d = e[8], HDT(u, d);
  const h = o && !t && l.active,
    {
      entrance: p
    } = l,
    f = t || h;
  let g;
  return e[9] !== o || e[10] !== p || e[11] !== h || e[12] !== f ? (g = {
    mounted: f,
    exiting: h,
    armed: o,
    entrance: p
  }, e[9] = o, e[10] = p, e[11] = h, e[12] = f, e[13] = g) : g = e[13], g;
}
function GDT(t) {
  return {
    ...t,
    active: !1
  };
}
function s$s(t) {
  return t ? {
    "data-glide-exit": !0,
    inert: !0
  } : {};
}
function dj_(t) {
  const e = cj_(4),
    {
      handoff: n,
      children: i
    } = t,
    {
      armed: r,
      entrance: s
    } = n;
  if (!pre()) return i;
  const a = r || void 0;
  let l;
  return e[0] !== i || e[1] !== s || e[2] !== a ? (l = WDT("span", {
    className: "glass-jp7ctv",
    "data-glass-panel-handoff": a,
    children: i
  }, s), e[0] = i, e[1] = s, e[2] = a, e[3] = l) : l = e[3], l;
}
var hj_,
  pj_,
  mj_,
  m7n = L({
    "glass-panel-handoff.react.js"() {
      "use strict";

      E(), Tce(), h7n(), hj_ = Math.max(Sin, d7n), pj_ = {
        entering: {
          kSiTet: "glass-4itv7f",
          k1ekBW: "glass-19991ni",
          kIyJzY: "glass-1k4hy14",
          kAMwcw: "glass-aq0qp3",
          kIr0Dl: "glass-nlx1m7",
          $$css: !0
        }
      }, mj_ = {
        mounted: !0,
        exiting: !1,
        armed: !1,
        entrance: 0
      };
    }
  });
import { c as qDT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useContext as zDT, useState as VDT, useSyncExternalStore as GPc } from "./react-runtime/react/esm-index-production.js";
import { jsx as BR, jsxs as qht, Fragment as fj_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function KDT(t) {
  return L5n(t.staticTitle, t, {
    fallbackLabel: `Terminal ${t.instanceId}`,
    truncatePath: !0
  });
}
function YDT(t) {
  const e = qDT(120),
    {
      agentReference: n,
      workspace: i,
      agentId: r,
      handoff: s
    } = t,
    o = s === void 0 ? mj_ : s,
    a = JS(),
    l = Np(i, dh),
    c = Np(i, iq),
    u = Np(i, dre),
    d = aK(),
    h = Qe(Zr),
    p = Qe(iu),
    f = LIc(i),
    {
      canExpand: g,
      compactHidden: _,
      iconOnly: b,
      onMinimizedChange: y
    } = zDT(n$s),
    S = zu(n.header.environment);
  let k;
  e[0] !== S ? (k = bA(S), e[0] = S, e[1] = k) : k = e[1];
  const w = k,
    {
      repoUrls: T
    } = G$(n.header);
  let I;
  e[2] !== n.header.targetEnvironment || e[3] !== S || e[4] !== T ? (I = DBl(n.header.targetEnvironment, S, T), e[2] = n.header.targetEnvironment, e[3] = S, e[4] = T, e[5] = I) : I = e[5];
  const A = I,
    P = !b,
    [M, N] = VDT(!0);
  let O;
  e[6] !== h || e[7] !== y ? (O = tn => {
    wDT(h, {
      isExpanded: !tn
    }), y(tn);
  }, e[6] = h, e[7] = y, e[8] = O) : O = e[8];
  const U = O;
  let j;
  e[9] !== h || e[10] !== M ? (j = () => {
    const tn = !M;
    CDT(h, {
      section: "sideChats",
      isExpanded: tn
    }), N(tn);
  }, e[9] = h, e[10] = M, e[11] = j) : j = e[11];
  const $ = j;
  let H;
  e[12] !== l ? (H = tn => l ? l.manager.subscribeAll(tn) : t3T, e[12] = l, e[13] = H) : H = e[13];
  const W = H;
  let z;
  e[14] !== r || e[15] !== l ? (z = () => l ? l.manager.getAllTabs().filter(gn => lDT(gn) ? r === void 0 ? !0 : l.isTabVisibleForAgent(gn, r) : !1) : [], e[14] = r, e[15] = l, e[16] = z) : z = e[16];
  const K = z;
  let G;
  e[17] !== K ? (G = () => nDT(K().map(e3T)), e[17] = K, e[18] = G) : G = e[18];
  const Y = G,
    Q = GPc(W, Y, Y);
  let X;
  e[19] !== Q ? (X = iDT(Q), e[19] = Q, e[20] = X) : X = e[20];
  const ee = X,
    te = aj_(l, r ?? "", "recency");
  let ie;
  e[21] !== l ? (ie = () => l?.canActivateEnvironmentSetupTab() ?? !1, e[21] = l, e[22] = ie) : ie = e[22];
  const re = ie;
  let se;
  e[23] !== W ? (se = tn => {
    const gn = W(tn),
      Tn = Ezw(tn);
    return () => {
      gn(), Tn();
    };
  }, e[23] = W, e[24] = se) : se = e[24];
  const le = GPc(se, re, re),
    ae = Vdc(P && !w ? c : void 0),
    de = c !== void 0,
    ue = ae?.additions ?? 0,
    pe = ae?.deletions ?? 0;
  let me;
  e[25] !== u ? (me = tn => {
    if (!u) return JDT;
    const gn = [u.onDidChangeInstances(tn), u.onAnyInstanceTitleChange(tn)];
    return () => {
      for (const Tn of gn) Tn.dispose();
    };
  }, e[25] = u, e[26] = me) : me = e[26];
  const fe = me;
  let be;
  e[27] !== l || e[28] !== u ? (be = () => {
    if (!u) return [];
    const tn = l?.getTerminalWorkspaceTarget().key;
    return InC(u).filter(gn => tn === void 0 || ccc(gn) === tn);
  }, e[27] = l, e[28] = u, e[29] = be) : be = e[29];
  const ge = be;
  let _e;
  e[30] !== ge ? (_e = () => rDT(ge().map(ZDT)), e[30] = ge, e[31] = _e) : _e = e[31];
  const Ee = _e,
    ye = GPc(fe, Ee, Ee);
  let Te;
  e[32] !== ye ? (Te = sDT(ye), e[32] = ye, e[33] = Te) : Te = e[33];
  const Ce = Te;
  let De;
  e[34] !== r || e[35] !== l ? (De = {
    agentId: r,
    tabPersistenceService: l
  }, e[34] = r, e[35] = l, e[36] = De) : De = e[36];
  const Re = $Pc(De);
  let Me;
  e[37] !== Re ? (Me = Re.map(QDT), e[37] = Re, e[38] = Me) : Me = e[38];
  const Fe = Me,
    we = vHv(wc(n.header.id) ? n.header.id : void 0);
  let $e;
  e[39] !== n.header || e[40] !== we ? ($e = wc(n.header.id) && (LNn(n.header) || rrl(we)), e[39] = n.header, e[40] = we, e[41] = $e) : $e = e[41];
  let Le;
  e[42] !== $e ? (Le = {
    enabled: $e,
    watchWorkerDesktop: !0
  }, e[42] = $e, e[43] = Le) : Le = e[43];
  const qe = gYe(i, wc(n.header.id) ? n.header.id : void 0, Le);
  let Ue;
  e[44] !== n.workspaceIdentifier || e[45] !== qe.workerDesktopAvailable || e[46] !== i ? (Ue = CHg(n.workspaceIdentifier, i?.workspaceIdentifier, qe.workerDesktopAvailable) || i === void 0 && _b(n.workspaceIdentifier), e[44] = n.workspaceIdentifier, e[45] = qe.workerDesktopAvailable, e[46] = i, e[47] = Ue) : Ue = e[47];
  const Pe = Ue,
    Je = _l(U1r) && n.header.source === "cloud" && r !== void 0,
    it = hU_(Je ? r : void 0),
    rt = hMT(Je ? r : void 0);
  let Ke;
  e[48] !== n.header || e[49] !== rt ? (Ke = rt ?? (LNn(n.header) ? "host" : "pod"), e[48] = n.header, e[49] = rt, e[50] = Ke) : Ke = e[50];
  let nt;
  e[51] !== Ke ? (nt = uPc(Ke), e[51] = Ke, e[52] = nt) : nt = e[52];
  const ze = nt;
  let ct;
  e[53] !== ue || e[54] !== Pe || e[55] !== le || e[56] !== Je || e[57] !== pe || e[58] !== de || e[59] !== w || e[60] !== it || e[61] !== ee || e[62] !== Fe || e[63] !== te || e[64] !== Ce || e[65] !== A ? (ct = dDT({
    openTabs: ee,
    sideChats: te,
    changes: w ? void 0 : {
      additions: ue,
      deletions: pe,
      countsKnown: de
    },
    prs: Fe,
    desktop: Pe,
    environmentSetup: le,
    machine: Je ? {
      pressure: it === "high"
    } : void 0,
    terminals: Ce,
    workspaceName: A
  }), e[53] = ue, e[54] = Pe, e[55] = le, e[56] = Je, e[57] = pe, e[58] = de, e[59] = w, e[60] = it, e[61] = ee, e[62] = Fe, e[63] = te, e[64] = Ce, e[65] = A, e[66] = ct) : ct = e[66];
  const ht = ct;
  let xe;
  e[67] !== r || e[68] !== h || e[69] !== p || e[70] !== a || e[71] !== f || e[72] !== l ? (xe = (tn, gn) => {
    if (kDT(h, tn), tn.type === "showPr" && gn?.preferExternalPr) {
      f !== void 0 && A8s(f, {
        prUrl: tn.prUrl,
        analyticsSource: "glass_collapsed_apps_rail"
      });
      return;
    }
    if (tn.type === "openChanges") {
      Jm_({
        commandService: p,
        layoutService: a
      });
      return;
    }
    if (a.setEditorPanelVisibility({
      source: "local-user-intent",
      visible: !0
    }), !l) return;
    const Tn = r ? {
      agentId: r
    } : void 0;
    switch (tn.type) {
      case "activateTab":
        {
          l.manager.setActive({
            groupId: Ds,
            tabId: tn.tabId,
            force: !0
          });
          return;
        }
      case "openSideChat":
        {
          l.openSideChatTab({
            agentId: tn.agentId,
            ...(r ? {
              ownerAgentId: r
            } : {}),
            label: tn.label
          });
          return;
        }
      case "showPr":
        {
          l.showPullRequestTab(tn.prUrl, {
            preview: !0
          });
          return;
        }
      case "openDesktop":
        {
          l.activateDesktopTab();
          return;
        }
      case "openEnvironmentSetup":
        {
          l.activateEnvironmentSetupTab();
          return;
        }
      case "openMachine":
        {
          r !== void 0 && l.openMachineTab({
            bcId: r,
            ownerAgentId: r
          });
          return;
        }
      case "openWeb":
        {
          l.activateApp("browser", Tn);
          return;
        }
      case "openFiles":
        {
          l.activateApp("file", Tn);
          return;
        }
      case "openTerminalApp":
        {
          l.activateApp("terminal", Tn);
          return;
        }
      case "openTerminal":
        {
          l.activateTerminalResource({
            terminalId: tn.terminalId
          });
          return;
        }
      default:
    }
  }, e[67] = r, e[68] = h, e[69] = p, e[70] = a, e[71] = f, e[72] = l, e[73] = xe) : xe = e[73];
  const lt = xe;
  let He;
  e[74] !== lt ? (He = tn => tn ? gn => lt(tn, {
    preferExternalPr: hPc(gn)
  }) : void 0, e[74] = lt, e[75] = He) : He = e[75];
  const Ne = He;
  let tt;
  e[76] !== lt ? (tt = tn => tn?.type === "showPr" ? iU_(() => lt(tn, {
    preferExternalPr: !0
  })) : {}, e[76] = lt, e[77] = tt) : tt = e[77];
  const ot = tt;
  let gt;
  e[78] !== ot || e[79] !== lt ? (gt = (tn, gn, Tn) => BR(vDT, {
    tooltip: Tn,
    renderEntry: In => BR(mn.Item, {
      leading: BR($t, {
        color: In.iconTint,
        name: In.icon
      }),
      onSelect: en => lt(In.action, {
        preferExternalPr: Wte(en.nativeEvent) && hPc(en.nativeEvent)
      }),
      ...ot(In.action),
      children: In.label
    }, In.id),
    row: tn,
    trigger: gn
  }), e[78] = ot, e[79] = lt, e[80] = gt) : gt = e[80];
  const pt = gt;
  let mt;
  e[81] !== ze || e[82] !== Ne || e[83] !== ot || e[84] !== pt ? (mt = tn => tn.submenu ? pt(tn, qht(Fn, {
    align: "left",
    className: "glass-h8yej3",
    onClick: Ne(tn.action),
    size: "lg",
    variant: "ghost",
    children: [BR($t, {
      color: tn.iconTint ?? "secondary",
      name: tn.icon,
      size: f7n
    }), BR("span", {
      className: "glass-1c4vz4f glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-1cea8gx glass-120slrl",
      children: tn.label
    }), BR($t, {
      className: "glass-2lah0s glass-vc5jky",
      color: "secondary",
      name: "chevron-right",
      size: f7n
    })]
  })) : qht(Fn, {
    align: "left",
    className: "glass-h8yej3",
    onClick: Ne(tn.action),
    size: "lg",
    variant: "ghost",
    ...ot(tn.action),
    children: [BR($t, {
      color: tn.iconTint ?? "secondary",
      name: tn.icon,
      size: f7n
    }), BR("span", {
      className: "glass-1c4vz4f glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-1cea8gx glass-120slrl",
      children: tn.label
    }), tn.pressureDot ? BR(Cs, {
      content: ze,
      offset: 6,
      placement: "left",
      children: BR("span", {
        "aria-label": ze,
        role: "img",
        className: "glass-1rg5ohu glass-2lah0s glass-19j8p08 glass-1feg4er glass-1i4c3av glass-1lrqy4w"
      })
    }) : null, tn.badge ? BR(mMT, {
      additions: tn.badge.additions,
      deletions: tn.badge.deletions
    }) : null]
  }), e[81] = ze, e[82] = Ne, e[83] = ot, e[84] = pt, e[85] = mt) : mt = e[85];
  const bt = mt;
  let It;
  e[86] !== ze || e[87] !== Ne || e[88] !== ot || e[89] !== pt ? (It = tn => {
    if (tn.submenu) return pt(tn, BR(co, {
      "aria-label": tn.label,
      icon: BR($t, {
        color: tn.iconTint,
        name: tn.icon,
        size: f7n
      }),
      onClick: Ne(tn.action),
      size: "md"
    }), tn.label);
    const gn = tn.pressureDot ? `${tn.label} \xB7 ${ze}` : tn.label,
      Tn = BR(co, {
        "aria-label": gn,
        icon: BR($t, {
          color: tn.iconTint,
          name: tn.icon,
          size: f7n
        }),
        onClick: Ne(tn.action),
        size: "md",
        ...ot(tn.action)
      });
    return BR(Cs, {
      content: gn,
      offset: 6,
      placement: "left",
      children: tn.pressureDot ? qht("span", {
        className: "glass-1n2onr6 glass-3nfvp2",
        children: [Tn, BR("span", {
          "aria-hidden": "true",
          className: "glass-1rg5ohu glass-2lah0s glass-19j8p08 glass-1feg4er glass-1i4c3av glass-1lrqy4w glass-10l6tqk glass-8hg36d glass-7zl9wm glass-47corl"
        })]
      }) : Tn
    });
  }, e[86] = ze, e[87] = Ne, e[88] = ot, e[89] = pt, e[90] = It) : It = e[90];
  const Et = It;
  if (_) return null;
  const Tt = ht.openTabRows.length > 0;
  let Gt;
  e[91] !== o.armed || e[92] !== o.exiting ? (Gt = Ma(gj_, vj_.rail, o.armed && !o.exiting && pj_.entering), e[91] = o.armed, e[92] = o.exiting, e[93] = Gt) : Gt = e[93];
  let jt;
  e[94] !== o.exiting ? (jt = s$s(o.exiting), e[94] = o.exiting, e[95] = jt) : jt = e[95];
  let Ft;
  e[96] !== g || e[97] !== U || e[98] !== b || e[99] !== P || e[100] !== d ? (Ft = P || g ? BR("div", {
    ...{
      0: {
        className: "glass-10l6tqk glass-8hg36d glass-a6qrhg glass-1vjfegm glass-g01cxk glass-7io9iq glass-1euntei glass-19991ni glass-7pq1vu glass-6ekqhr"
      },
      2: {
        className: "glass-10l6tqk glass-8hg36d glass-a6qrhg glass-1vjfegm glass-19991ni glass-7pq1vu glass-6ekqhr glass-1hc1fzr"
      },
      1: {
        className: "glass-10l6tqk glass-8hg36d glass-a6qrhg glass-1vjfegm glass-g01cxk glass-7io9iq glass-1euntei glass-13b0p5u glass-1mq3mr6 glass-wji4o3 glass-1ahifba"
      },
      3: {
        className: "glass-10l6tqk glass-8hg36d glass-a6qrhg glass-1vjfegm glass-1hc1fzr glass-13b0p5u glass-1mq3mr6 glass-wji4o3 glass-1ahifba"
      }
    }[!!b << 1 | !!d << 0],
    children: BR(Cs, {
      content: P ? "Collapse" : "Expand",
      offset: 6,
      placement: "left",
      children: BR(co, {
        "aria-label": P ? "Collapse" : "Expand",
        tone: "tertiary",
        icon: P ? "chevrons-right" : "chevrons-left",
        onClick: () => U(P),
        size: "md",
        iconSize: "base"
      })
    })
  }) : null, e[96] = g, e[97] = U, e[98] = b, e[99] = P, e[100] = d, e[101] = Ft) : Ft = e[101];
  let Wt;
  e[102] !== g || e[103] !== $ || e[104] !== Tt || e[105] !== b || e[106] !== ht.appRows || e[107] !== ht.openTabRows || e[108] !== ht.sectionHeaderLabel || e[109] !== ht.sideChatRows || e[110] !== ht.sideChatStripRow || e[111] !== Et || e[112] !== bt || e[113] !== M ? (Wt = b ? BR(bne, {
    delay: _j_,
    children: qht("div", {
      "data-component": "collapsed-apps-rail-strip",
      className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-5cdhqx glass-ezivpi glass-8nignz glass-f6zju3 glass-g31tg3 glass-cnij5n glass-43mhey glass-7jvje7 glass-1m7fhj7 glass-u624df",
      children: [g ? BR("div", {
        "aria-hidden": "true",
        className: "glass-2lah0s glass-1eu7oa3 glass-1e94bgo"
      }) : null, ht.appRows.map(tn => BR("div", {
        children: Et(tn)
      }, tn.id)), ht.sideChatStripRow ? BR("div", {
        children: Et(ht.sideChatStripRow)
      }) : null]
    })
  }) : BR("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1hfn5x7 glass-mz0i5r glass-1m7fhj7 glass-b3r6kr",
    children: qht("div", {
      className: "glass-78zum5 glass-dt5ytf glass-2lwn1j glass-1odjw0f glass-8nignz glass-f6zju3 glass-g31tg3 glass-cnij5n glass-43mhey",
      children: [Tt ? qht(fj_, {
        children: [BR("div", {
          className: "glass-exx8yu glass-yab65l glass-4b2ntj glass-1wm8ruf glass-152skdk glass-uxw1ft glass-b3r6kr glass-lyipyv glass-1x419k1 glass-14l7nz5 glass-78zum5 glass-6s0dn4 glass-2lah0s glass-1e94bgo glass-1yxiud8 glass-1gla4jh glass-1grshao glass-18d9i69",
          children: BR("span", {
            "data-component": "collapsed-apps-rail-top-label-text",
            className: "glass-1lliihq glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft",
            children: "Open Tabs"
          })
        }), ht.openTabRows.map(tn => BR("div", {
          children: bt(tn)
        }, tn.id))]
      }) : null, BR("div", {
        ...{
          0: {
            className: "glass-exx8yu glass-1yxiud8 glass-cnij5n glass-yab65l glass-4b2ntj glass-1wm8ruf glass-152skdk glass-uxw1ft glass-b3r6kr glass-lyipyv glass-1x419k1 glass-14l7nz5"
          },
          1: {
            className: "glass-exx8yu glass-yab65l glass-4b2ntj glass-1wm8ruf glass-152skdk glass-uxw1ft glass-b3r6kr glass-lyipyv glass-1x419k1 glass-14l7nz5 glass-78zum5 glass-6s0dn4 glass-2lah0s glass-1e94bgo glass-1yxiud8 glass-1gla4jh glass-1grshao glass-18d9i69"
          }
        }[!Tt << 0],
        children: BR("span", {
          "data-component": Tt ? void 0 : "collapsed-apps-rail-top-label-text",
          className: "glass-1lliihq glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft",
          children: ht.sectionHeaderLabel
        })
      }), ht.appRows.filter(XDT).map(tn => BR("div", {
        children: bt(tn)
      }, tn.id)), ht.sideChatRows.length > 0 ? qht(fj_, {
        children: [qht("button", {
          "aria-controls": qPc,
          "aria-expanded": M,
          onClick: $,
          type: "button",
          className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-h8yej3 glass-exx8yu glass-1yxiud8 glass-cnij5n glass-yab65l glass-c342km glass-ng3xce glass-1r7ld26 glass-jbqb8w glass-18o3ruo glass-4b2ntj glass-xs50az glass-1wm8ruf glass-152skdk glass-dpxx8g glass-1ypdohk glass-lvsv26 glass-1x419k1 glass-14l7nz5",
          children: [BR("span", {
            className: "glass-1c4vz4f glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft",
            children: "Side chats"
          }), BR($t, {
            className: "glass-2lah0s",
            name: M ? "chevron-down" : "chevron-right",
            size: "sm"
          })]
        }), M ? BR("div", {
          "aria-label": "Side chats",
          id: qPc,
          role: "region",
          children: ht.sideChatRows.map(tn => BR("div", {
            children: bt(tn)
          }, tn.id))
        }) : null]
      }) : null]
    })
  }), e[102] = g, e[103] = $, e[104] = Tt, e[105] = b, e[106] = ht.appRows, e[107] = ht.openTabRows, e[108] = ht.sectionHeaderLabel, e[109] = ht.sideChatRows, e[110] = ht.sideChatStripRow, e[111] = Et, e[112] = bt, e[113] = M, e[114] = Wt) : Wt = e[114];
  let nn;
  return e[115] !== Gt || e[116] !== jt || e[117] !== Ft || e[118] !== Wt ? (nn = qht("div", {
    "aria-label": "Apps",
    ...Gt,
    "data-glide": "end",
    ...jt,
    children: [Ft, Wt]
  }), e[115] = Gt, e[116] = jt, e[117] = Ft, e[118] = Wt, e[119] = nn) : nn = e[119], nn;
}
function XDT(t) {
  return t.iconStripOnly !== !0;
}
function QDT(t) {
  return {
    prUrl: t.prUrl,
    label: t.label,
    prTitle: t.prTitle,
    statusIcon: t.icon
  };
}
function ZDT(t) {
  return {
    id: t.instanceId,
    title: KDT(t)
  };
}
function JDT() {}
function e3T(t) {
  return {
    id: t.id,
    kind: t.kind,
    label: t.label ?? ""
  };
}
function t3T() {}
var gj_,
  vj_,
  _j_,
  f7n,
  qPc,
  zPc = L({
    "collapsed-apps-rail.react.js"() {
      "use strict";

      E(), gEe(), Rt(), nf(), _a(), qn(), mp(), Sd(), QHi(), fVt(), Ss(), pu(), GG(), F0(), OIc(), lK(), kd(), Yn(), Dp(), eQ(), JX(), rx(), a3(), R8s(), rU_(), Wen(), mm(), x2t(), Tdt(), pU_(), ef_(), fMT(), UPc(), yDT(), ZU_(), TDT(), lj_(), WPc(), m7n(), UPc(), gj_ = {
        "glass--default-marker": "glass--default-marker",
        $$css: !0
      }, vj_ = {
        rail: {
          kVAEAm: "glass-1n2onr6",
          k1xSpc: "glass-78zum5",
          kXwgrk: "glass-dt5ytf",
          kY4cRS: "glass-lvsv26",
          kfSwDN: "glass-87ps6o",
          $$css: !0
        }
      }, _j_ = 300, f7n = "base", qPc = "collapsed-apps-rail-side-chats";
    }
  });
import { c as n3T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as i3T } from "./react-runtime/react/esm-index-production.js";
function bj_() {
  return {
    [g7n]: new WeakMap()
  };
}
function yj_(t, e) {
  const n = t[g7n].get(e);
  if (n) return n;
  const i = {
    initialized: !1,
    observedIds: new Set(),
    pending: null
  };
  return t[g7n].set(e, i), i;
}
function r3T(t, {
  initialArtifactIds: e,
  artifact: n,
  canOpen: i
}) {
  const r = new Set(t.observedIds);
  let s = t.pending;
  if (!t.initialized) for (const a of e) r.add(a);
  n && (n.eligible ? (!r.has(n.id) || s?.id === n.id) && (r.add(n.id), s = {
    id: n.id,
    value: n.value
  }) : (r.add(n.id), s?.id === n.id && (s = null)));
  const o = i ? s : null;
  return o && (s = null), {
    state: {
      initialized: !0,
      observedIds: r,
      pending: s
    },
    delivery: o
  };
}
function Sj_(t) {
  const e = n3T(12),
    {
      consumer: n,
      owner: i,
      isReady: r,
      initialArtifactIds: s,
      artifact: o,
      canOpen: a,
      openArtifact: l
    } = t;
  let c, u;
  e[0] !== o || e[1] !== a || e[2] !== n || e[3] !== s || e[4] !== r || e[5] !== l || e[6] !== i ? (c = () => {
    if (!i || !r) return;
    const h = yj_(n, i),
      p = r3T(h, {
        initialArtifactIds: s,
        artifact: o,
        canOpen: a
      });
    n[g7n].set(i, p.state), p.delivery && l(p.delivery.value);
  }, u = [o, a, n, s, r, l, i], e[0] = o, e[1] = a, e[2] = n, e[3] = s, e[4] = r, e[5] = l, e[6] = i, e[7] = c, e[8] = u) : (c = e[7], u = e[8]), i3T(c, u);
  let d;
  return e[9] !== n || e[10] !== i ? (d = h => {
    if (!i) return;
    const p = yj_(n, i);
    n[g7n].set(i, {
      ...p,
      observedIds: new Set(p.observedIds).add(h),
      pending: p.pending?.id === h ? null : p.pending
    });
  }, e[9] = n, e[10] = i, e[11] = d) : d = e[11], d;
}
var g7n,
  kj_ = L({
    "use-auto-open-agent-artifact-once.react.js"() {
      "use strict";

      E(), g7n = Symbol("autoOpenArtifactConsumerStates");
    }
  });
import { c as s3T } from "./react-runtime/react/esm-compiler-runtime-production.js";
function o3T(t) {
  if (!t) return {
    kind: "unavailable"
  };
  const e = new Map();
  for (const n of t.data.newlyCreatedFiles) {
    const i = n.uri.fsPath;
    i.toLowerCase().endsWith(ARe) && e.set(pSt(i), {
      canvasPath: i,
      sourceResource: n.uri.toString()
    });
  }
  return {
    kind: "ready",
    activeCanvasPath: vhe(t.data.activeCanvas)?.path,
    createdCanvasesByKey: e,
    initialArtifactIds: [...e.keys()]
  };
}