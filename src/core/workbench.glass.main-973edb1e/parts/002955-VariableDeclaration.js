var _ht,
  c1_,
  u1_,
  Hkc,
  d1_,
  h1_,
  p1_,
  m1_,
  TKC = L({
    "file-tab-header.react.js"() {
      "use strict";

      E(), Rt(), Sn(), V9i(), _ut(), ul(), gv(), Xx(), Bm(), Uk(), Yn(), Dp(), ky_(), uXe(), py_(), mJt(), xc(), dy(), Xg(), Akc(), kVC(), Nkc(), PVC(), NVC(), BVC(), a1_(), _ht = {
        treePopupSurface: {
          kB7OPa: "glass-9f619",
          k1xSpc: "glass-78zum5",
          kXwgrk: "glass-dt5ytf",
          kzqmXN: "glass-ezivpi",
          k7Eaqz: "glass-12rczxh",
          ks0D6T: "glass-1lr1uin",
          kZKoxP: "glass-1qnm7lz",
          kskxy: "glass-d6w4je",
          kAzted: "glass-2lwn1j",
          kLKAdn: "glass-exx8yu",
          kwRFfy: "glass-yri2b",
          kGO01o: "glass-18d9i69",
          kZCmMZ: "glass-1c1uobl",
          kXHlph: "glass-6ikm8r",
          kORKVm: "glass-10wlt62",
          kWkggS: "glass-1ua6jya",
          "--file-tab-workspace-header-actions-opacity": "glass-7kn1wf",
          "--file-tab-workspace-header-actions-pointer-events": "glass-1iy912z",
          $$css: !0
        },
        treePopupFileTreeRoot: {
          k1xSpc: "glass-78zum5",
          kXwgrk: "glass-dt5ytf",
          kzqmXN: "glass-h8yej3",
          k7Eaqz: "glass-euugli",
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          kAzted: "glass-2lwn1j",
          $$css: !0
        },
        treePopupFileTreeScroll: {
          kzqmXN: "glass-h8yej3",
          $$css: !0
        },
        treePopupFileTreeSpacer: {
          kLKAdn: "glass-f6zju3",
          kpe85a: "glass-g31tg3",
          kGO01o: "glass-cnij5n",
          kE3dHu: "glass-43mhey",
          $$css: !0
        },
        treePopupFileTreeSticky: {
          kbCHJM: "glass-6qt6f",
          kCIrl2: "glass-7zl9wm",
          $$css: !0
        },
        treePopupFileTreeEmpty: {
          kMwMTN: "glass-4b2ntj",
          $$css: !0
        },
        treePopupFileTreeLoading: {
          kWkggS: "glass-jbqb8w",
          kMwMTN: "glass-4b2ntj",
          $$css: !0
        }
      }, c1_ = {
        root: _ht.treePopupFileTreeRoot,
        scrollViewport: _ht.treePopupFileTreeScroll,
        scrollContent: _ht.treePopupFileTreeScroll,
        spacerContainer: _ht.treePopupFileTreeSpacer,
        stickyContainer: _ht.treePopupFileTreeSticky,
        empty: _ht.treePopupFileTreeEmpty,
        loading: _ht.treePopupFileTreeLoading
      }, u1_ = 75, Hkc = 100, d1_ = [{
        value: "rich",
        label: "Preview",
        ariaLabel: "Preview"
      }, {
        value: "raw",
        label: "Source",
        ariaLabel: "Source"
      }], h1_ = [{
        value: "preview",
        label: "Preview",
        ariaLabel: "SVG preview"
      }, {
        value: "source",
        label: "Source",
        ariaLabel: "SVG source"
      }], p1_ = [{
        value: "table",
        label: "Table",
        ariaLabel: "Table"
      }, {
        value: "raw",
        label: "Source",
        ariaLabel: "CSV source"
      }], m1_ = [{
        value: "preview",
        label: "Preview",
        ariaLabel: "LaTeX preview"
      }, {
        value: "source",
        label: "Source",
        ariaLabel: "LaTeX source"
      }];
    }
  });
function EKC(t) {
  return !Number.isFinite(t) || t < 0 ? "0 B" : t >= Wkc ? `${IKC(t / Wkc)} MB` : t >= aBs ? `${Math.round(t / aBs)} KB` : `${Math.round(t)} B`;
}
function IKC(t) {
  const e = Math.round(t * 10) / 10;
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(1);
}
var aBs,
  Wkc,
  xKC = L({
    "file-tab-large-file-gate.js"() {
      "use strict";

      E(), aBs = 1024, Wkc = aBs * 1024;
    }
  });
function AKC({
  filePath: t,
  editorType: e,
  hasMediaPreview: n,
  isWorkspaceLspEnabled: i,
  isWorkspaceLspEnabling: r,
  isWorkspaceLspDisabling: s,
  onEnableWorkspaceLsp: o,
  onDisableWorkspaceLsp: a
}) {
  const l = t !== void 0 && e === "code" && !n;
  return l ? {
    showLspToggle: l,
    isWorkspaceLspEnabled: i,
    isWorkspaceLspBusy: r || s,
    onToggleLsp: i ? a : o
  } : {
    showLspToggle: !1
  };
}
var RKC = L({
  "file-tab-workspace-lsp-toggle.js"() {
    "use strict";

    E();
  }
});
function PKC(t) {
  return t > 0 && t < v1_;
}
function MKC({
  persistedExpanded: t,
  isPaneTooNarrow: e,
  expandedWhileNarrow: n
}) {
  return t && (!e || n);
}
function f1_(t) {
  return t.getBoundingClientRect().width;
}
function DKC(t, e) {
  return t?.borderBoxSize?.[0]?.inlineSize ?? t?.contentRect.width ?? e;
}
var g1_,
  Gkc,
  b9n,
  vji,
  v1_,
  NKC = L({
    "file-tab-sidebar-auto-collapse.js"() {
      "use strict";

      E(), g1_ = 220, Gkc = 220, b9n = 180, vji = 460, v1_ = g1_ + b9n;
    }
  });
import { c as LKC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function _1_(t) {
  const e = LKC(22),
    n = Qe(Mw),
    i = FX(t, dh),
    r = Qe(ll),
    s = FX(t, SU),
    o = Qe(ts),
    a = Qe(oa),
    l = FX(t, iu),
    c = Qe(kxi),
    u = FX(t, r9),
    d = FX(t, o2n),
    h = FX(t, vRi),
    p = FX(t, a_),
    f = FX(t, J_),
    g = FX(t, _n);
  let _;
  e[0] !== a || e[1] !== r || e[2] !== l || e[3] !== o || e[4] !== n || e[5] !== i || e[6] !== s ? (_ = {
    layoutService: n,
    tabPersistenceService: i,
    commandBridgeService: r,
    workspacesService: s,
    cursorAuthenticationService: o,
    commandService: l,
    agentRepositoryService: a
  }, e[0] = a, e[1] = r, e[2] = l, e[3] = o, e[4] = n, e[5] = i, e[6] = s, e[7] = _) : _ = e[7];
  const b = _;
  let y;
  e[8] !== p || e[9] !== g || e[10] !== f ? (y = {
    fileService: p,
    workspaceContextService: f,
    instantiationService: g
  }, e[8] = p, e[9] = g, e[10] = f, e[11] = y) : y = e[11];
  let S;
  e[12] !== c || e[13] !== d || e[14] !== u || e[15] !== h || e[16] !== y ? (S = {
    agentStorePathResolutionService: c,
    pathService: u,
    composerPlanService: d,
    planStorageService: h,
    workspaceFilePathResolution: y
  }, e[12] = c, e[13] = d, e[14] = u, e[15] = h, e[16] = y, e[17] = S) : S = e[17];
  const k = S;
  let w;
  return e[18] !== p || e[19] !== b || e[20] !== k ? (w = {
    fileService: p,
    routeServices: b,
    routingServices: k
  }, e[18] = p, e[19] = b, e[20] = k, e[21] = w) : w = e[21], w;
}
var b1_ = L({
  "use-open-file-in-stable-tab-services.react.js"() {
    "use strict";

    E(), JG(), q$(), kt(), vds(), fvl(), Bbe(), ul(), Rs(), Dp(), Dw(), vv(), Oie(), dx(), Sd(), Yn();
  }
});
import { c as OKC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function FKC(t, e) {
  const n = OKC(5);
  let i;
  n[0] !== e || n[1] !== t ? (i = (o, a, l, c, u) => {
    const d = l === void 0 ? !1 : l,
      h = c === void 0 ? "" : c,
      p = u === void 0 ? "" : u;
    if (o.length === 0) {
      t.clearSearch();
      return;
    }
    t.search(o, a, d, void 0, h, p, void 0, e);
  }, n[0] = e, n[1] = t, n[2] = i) : i = n[2];
  const r = i;
  let s;
  return n[3] !== r ? (s = {
    search: r
  }, n[3] = r, n[4] = s) : s = n[4], s;
}
var BKC = L({
  "use-workspace-search.react.js"() {
    "use strict";

    E(), oN(), $xt(), $xt();
  }
});
function UKC(t, e) {
  return t ? {
    outputChannelId: t,
    outputOpenRequestId: e
  } : {};
}
function y1_(t) {
  return `files-app:${t}`;
}
function jKC(t) {
  return !t.isRestoring && t.activatedTabKind === Ot.Browser;
}
function $KC(t) {
  return t === Ot.Gallery || t === Ot.ColorReference;
}
function lBs(t) {
  if (!(t.kind !== Ot.SideChat || typeof t.props.agentId != "string")) return t.props.agentId.trim() || void 0;
}
function HKC(t, e) {
  if (!(e.isProgrammaticCloseInProgress || e.isTransfer === !0)) return lBs(t);
}
function qkc(t) {
  const e = typeof t.props.agentId == "string" ? t.props.agentId.trim() : "",
    n = typeof t.props.ownerAgentId == "string" ? t.props.ownerAgentId : void 0,
    i = e.length > 0 ? t.getAgentHeader(e)?.subagentParentId : void 0;
  return t.normalizeOwnerAgentId(n ?? i);
}
function S1_(t) {
  const e = typeof t.props.agentId == "string" ? t.props.agentId.trim() : "";
  if (!e) return !1;
  const n = t.getAgentHeader(e);
  if (n === void 0 || n.isArchived?.value === !0) return !1;
  const i = qkc(t);
  if (!i) return !1;
  const r = t.normalizeOwnerAgentId(t.activeAgentId);
  return r ? i === r : !0;
}
function WKC(t) {
  const e = new Map(),
    n = new Map();
  for (const o of t.headers) e.set(o.id, o), t.isEligibleHeader(o) ? n.set(o.id, o) : n.delete(o.id);
  const i = [],
    r = new Set();
  for (const o of t.tabs) {
    if (o.kind !== Ot.SideChat) continue;
    const a = typeof o.props.agentId == "string" ? o.props.agentId.trim() : "",
      l = a ? e.get(a) : void 0;
    if (!a || o.id !== o3i(a) || l === void 0 || l.isArchived?.value === !0) {
      i.push(o.id);
      continue;
    }
    r.add(o.id);
  }
  const s = [];
  if (t.autoOpenMissingSideChats !== !1 && t.currentParentId !== void 0) for (const o of n.values()) {
    if (o.subagentParentId !== t.currentParentId || t.dismissedSideChatAgentIds?.has(o.id) === !0) continue;
    const a = o3i(o.id);
    r.has(a) || (r.add(a), s.push({
      agentId: o.id,
      ownerAgentId: t.currentParentId,
      label: o.name.value.trim() || "Side Chat"
    }));
  }
  return {
    staleTabIds: i,
    tabsToOpen: s
  };
}
function GKC(t, e) {
  return t.outputChannelId !== e.outputChannelId || t.outputOpenRequestId !== e.outputOpenRequestId;
}
function qKC(t, e, n) {
  if (t.filePath === e) return {
    ...t,
    filePath: n,
    preview: !1,
    selection: void 0
  };
}
function zKC(t) {
  if (t.tab.props.ownerAgentId !== t.sourceAgentId) return "skip";
  const e = ORl(t.tab);
  return t.tab.kind === Ot.Browser && !e ? t.shouldRetargetLiveTabs ? "rehome" : "skip" : !t.shouldRetargetLiveTabs || e ? "migrate" : "skip";
}
function VKC(t) {
  const e = t.previousAgentId || uh,
    n = t.nextAgentId || uh;
  if (!(e === n || e === t.promotedDraftId || !tTe(e))) return e;
}
function zkc(t) {
  return t.isPreview ? t.isCrossWorkspaceHandoff || t.tabKind === Ot.Plan : !1;
}
function KKC(t, e, n = {}) {
  return u1s(t, e, n);
}
var k1_ = L({
  "glass-tab-persistence-service.types.js"() {
    "use strict";

    E(), oS(), l_(), DX(), rx();
  }
});
import { c as YKC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as XKC } from "./react-runtime/react/esm-index-production.js";
import { jsx as QKC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ZKC({
  filePath: t,
  includeTeam: e = !1,
  panelAgentId: n
}) {
  const i = hve(Dkc(t));
  if (i === void 0 || i.kind === "team" && !e) return;
  const r = i.storeSourceId ?? i.agentId;
  if (r !== void 0 && r !== n) return;
  const s = i.storeRelativePath ?? i.relativePath;
  if (s.length !== 0) return `scope:${i.kind}/${s}`;
}
function JKC(t) {
  const e = YKC(15),
    {
      active: n,
      revealPath: i
    } = t,
    {
      resolvedAgentReference: r
    } = _f(),
    s = r.header.id,
    [o, a] = XKC(n);
  n && !o && a(!0);
  const l = r.header.source === "draft";
  let c;
  e[0] !== s || e[1] !== o || e[2] !== l ? (c = {
    agentId: s,
    isDraftAgent: l,
    enabled: o
  }, e[0] = s, e[1] = o, e[2] = l, e[3] = c) : c = e[3];
  const {
      agentStore: u,
      expansion: d,
      teamStore: h,
      userStore: p
    } = Zlc(c),
    f = _l("project_agent_team_store");
  let g;
  e[4] !== u || e[5] !== f || e[6] !== h || e[7] !== p ? (g = B7v({
    agentStore: u,
    includeTeam: f,
    teamStore: h,
    userStore: p
  }), e[4] = u, e[5] = f, e[6] = h, e[7] = p, e[8] = g) : g = e[8];
  const _ = g,
    b = t7v(s);
  let y;
  return e[9] !== s || e[10] !== d || e[11] !== b || e[12] !== i || e[13] !== _ ? (y = QKC(uac, {
    expansion: d,
    onOpenFile: b,
    revealPath: i,
    roots: _,
    showModifiedTimes: !1
  }, s), e[9] = s, e[10] = d, e[11] = b, e[12] = i, e[13] = _, e[14] = y) : y = e[14], y;
}
var eYC = L({
  "file-tab-agent-store-tree.react.js"() {
    "use strict";

    E(), _a(), pu(), n7v(), hac(), Sac(), Xg(), KNs(), Nkc();
  }
});
function tYC(t, e) {
  try {
    return e.asRelativePath(t) || t.fsPath || t.path || t.toString();
  } catch {
    return t.fsPath || t.path || t.toString();
  }
}
var nYC = L({
  "workspace-display-path.js"() {
    "use strict";

    E();
  }
});
import { c as iYC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as w1_ } from "./react-runtime/react/esm-index-production.js";
function rYC(t) {
  const e = iYC(3);
  let n;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (n = {}, e[0] = n) : n = e[0];
  const [i, r] = w1_(n),
    [s, o] = w1_(t);
  s !== t && (o(t), r({}));
  let a;
  return e[1] !== i ? (a = [i, r], e[1] = i, e[2] = a) : a = e[2], a;
}
var sYC = L({
  "use-workspace-references-collapsed-files.react.js"() {
    "use strict";

    E();
  }
});
import { c as oYC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as cBs } from "./react-runtime/react/esm-index-production.js";
function aYC(t) {
  const e = oYC(16),
    {
      query: n,
      options: i,
      controlledCollapsedFiles: r,
      onCollapsedFilesChange: s,
      controlledDismissedFiles: o,
      onDismissedFilesChange: a,
      controlledDismissedMatches: l,
      onDismissedMatchesChange: c
    } = t;
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = {}, e[0] = u) : u = e[0];
  const [d, h] = cBs(u);
  let p;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (p = {}, e[1] = p) : p = e[1];
  const [f, g] = cBs(p);
  let _;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (_ = {}, e[2] = _) : _ = e[2];
  const [b, y] = cBs(_),
    S = `${i.isCaseSensitive}|${i.isRegExp}|${i.isWholeWord}|${n}`,
    [k, w] = cBs(S);
  r === void 0 && k !== S && (w(S), h({}), g({}), y({}));
  const T = r ?? d;
  let I;
  e[3] !== s ? (I = H => {
    s ? s(H) : h(H);
  }, e[3] = s, e[4] = I) : I = e[4];
  const A = I,
    P = o ?? f;
  let M;
  e[5] !== a ? (M = H => {
    a ? a(H) : g(H);
  }, e[5] = a, e[6] = M) : M = e[6];
  const N = M,
    O = l ?? b;
  let U;
  e[7] !== c ? (U = H => {
    c ? c(H) : y(H);
  }, e[7] = c, e[8] = U) : U = e[8];
  const j = U;
  let $;
  return e[9] !== T || e[10] !== P || e[11] !== O || e[12] !== A || e[13] !== N || e[14] !== j ? ($ = {
    collapsedFiles: T,
    setCollapsedFiles: A,
    dismissedFiles: P,
    setDismissedFiles: N,
    dismissedMatches: O,
    setDismissedMatches: j
  }, e[9] = T, e[10] = P, e[11] = O, e[12] = A, e[13] = N, e[14] = j, e[15] = $) : $ = e[15], $;
}
var lYC = L({
  "use-workspace-search-result-view-state.react.js"() {
    "use strict";

    E();
  }
});
function cYC(t, e) {
  return t.isCaseSensitive === e.isCaseSensitive && t.isWholeWord === e.isWholeWord && t.isRegExp === e.isRegExp;
}
function C1_(t, e, n) {
  return e.length === 0 || t.status !== "done" || t.query !== e ? !1 : cYC(t.options, n);
}
var T1_ = L({
  "workspace-search-replace-utils.js"() {
    "use strict";

    E();
  }
});
function uYC(t, e, n) {
  return `${t}:${e.lineNumber}:${e.startColumn}:${e.endColumn}:${n}`;
}
function dYC(t) {
  const {
    results: e,
    dismissedFiles: n,
    dismissedMatches: i
  } = t;
  return e.filter(r => !n[r.uriString]).map(r => {
    const s = r.matches.flatMap((o, a) => {
      const l = uYC(r.uriString, o, a);
      return i[l] ? [] : [{
        id: l,
        match: o
      }];
    });
    return {
      rawFileResult: r,
      uriString: r.uriString,
      displayPath: r.displayPath,
      matches: s
    };
  }).filter(r => r.matches.length > 0);
}
var hYC = L({
  "workspace-search-visible-results.js"() {
    "use strict";

    E();
  }
});
import { c as pYC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as Zx, useEffect as uBs, useLayoutEffect as E1_, useMemo as bht, useRef as dBs, useState as gnn, createElement as I1_ } from "./react-runtime/react/esm-index-production.js";
import { jsxs as _K, jsx as mf, Fragment as Vkc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mYC({
  stickyRowTop: t,
  scrollTop: e,
  viewportHeight: n,
  totalHeight: i,
  rowHeightPx: r
}) {
  if (n <= 0) return;
  const s = t === void 0 ? 0 : Math.max(0, Xkc + r + t),
    o = e > Qkc,
    a = e + n < Xkc + i + P1_ - Qkc;
  if (!(s <= 0 && !o && !a)) return AMa({
    stackBottom: s,
    topFade: o,
    bottomFade: a
  });
}
function fYC({
  rowCount: t,
  scrollTop: e,
  viewportHeight: n,
  rowPitch: i
}) {
  const r = Math.min(t, Math.ceil((e + n) / i) + Kkc);
  return {
    startIndex: Math.min(r, Math.max(0, Math.floor(e / i) - Kkc)),
    endIndex: r,
    totalHeight: t * i
  };
}
function gYC({
  rows: t,
  scrollTop: e,
  rowHeightPx: n,
  rowPitch: i
}) {
  if (e <= 0 || t.length === 0) return;
  const r = Math.min(t.length - 1, Math.floor(e / i));
  for (let s = r; s >= 0; s--) {
    const o = t[s];
    if (o.type === "workspace") return;
    if (o.type !== "file") continue;
    if (s * i >= e) return;
    let l = t.length;
    for (let u = s + 1; u < t.length; u++) {
      const d = t[u];
      if (d.type === "file" || d.type === "workspace") {
        l = u;
        break;
      }
    }
    const c = l * i - e;
    return {
      row: o,
      top: Math.min(0, c - n)
    };
  }
}
function x1_(t) {
  const e = t.replace(/\\/g, "/"),
    n = e.lastIndexOf("/");
  return n < 0 ? {
    fileName: e,
    directoryPath: ""
  } : {
    fileName: e.slice(n + 1),
    directoryPath: e.slice(0, n)
  };
}
function vYC(t) {
  if (!(!t.workspaceFolderUriString || !t.workspaceFolderName)) return {
    key: t.workspaceFolderUriString,
    name: t.workspaceFolderName,
    title: t.workspaceFolderUriString
  };
}
function _YC(t) {
  const {
      previewText: e,
      previewMatchStart: n,
      previewMatchEnd: i
    } = t,
    r = e.substring(0, n),
    s = mmd(r, 26, "\u2026");
  let o = e.substring(n, i),
    a = e.substring(i),
    l = M1_ - s.length;
  o = o.substring(0, l), l -= o.length, a = a.substring(0, l);
  const c = [];
  return s.length > 0 && c.push({
    text: s,
    isMatch: !1
  }), o.length > 0 && c.push({
    text: o,
    isMatch: !0
  }), a.length > 0 && c.push({
    text: a,
    isMatch: !1
  }), c.length === 0 && c.push({
    text: e,
    isMatch: !1
  }), c;
}
function bYC(t) {
  const e = pYC(3),
    {
      children: n,
      overlay: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = _K("div", {
    className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j",
    children: [n, i]
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}