function Tgx(t) {
  console.error("[EditorPanel] Failed to copy error details:", t);
}
function Egx(t) {
  return [t.editorPanelFullscreen, t.editorPanelFullscreenAllowed, t.fullscreenPromptHidden, t.sidebarVisible, t.sidebarOverlayMode];
}
function Igx(t) {
  return t.id === WMe;
}
function xgx() {}
function Agx() {
  return new rBv(nBv);
}
E(), E(), lp(), Rt(), nee(), nf(), bi(), Lk(), zx(), qOn(), oBe(), MP();
import { c as Pto } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as Rgx, memo as hKb, useEffect as Mto, useLayoutEffect as You, useRef as pKb, useState as mKb, useSyncExternalStore as fKb } from "./react-runtime/react/esm-index-production.js";
E();
function Pgx(t, e) {
  t.warmMarketplacePlugins(), vFb(e, {
    useReplica: !0
  });
}
R2(), vb(), oS(), Ss(), s_(), vT(), Rs(), yR(), Yy(), Bh(), F_(), xBe(), Av(), Bm(), GMc(), CL(), lfc(), bYe(), pu(), Tce(), vKe(), HF(), QDe(), $2t(), Uk(), E(), IR(), ax(), Yn();
import { c as Mgx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as Dgx } from "./react-runtime/react/esm-index-production.js";
function Ngx(t, e) {
  const n = Mgx(5),
    i = Qe(fC);
  let r;
  n[0] !== t || n[1] !== i ? (r = () => i.getCommandTitle(t), n[0] = t, n[1] = i, n[2] = r) : r = n[2];
  const s = r;
  let o;
  return n[3] !== i ? (o = l => {
    const c = i.onDidChangeContextKeys(l),
      u = DTe.onDidChange(l);
    return () => {
      c.dispose(), u.dispose();
    };
  }, n[3] = i, n[4] = o) : o = n[4], Dgx(o, s) ?? e;
}
F0(), lK(), KV(), IL(), kd(), Yn(), x$i(), r6(), S1(), Dw(), EL(), _I(), vv(), xce(), j3c(), Gme(), ux(), ax(), Cu(), xc(), Bb(), q$(), Mee(), iBn(), HX(), Fb(), oBn(), Xye(), Jbe(), fK(), krn(), E(), nf(), qn(), Ns(), WA(), Tce(), F0();
import { c as Xou } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { startTransition as Lgx, useEffect as Ogx, useState as gKb } from "./react-runtime/react/esm-index-production.js";
E();
import { useState as vKb } from "./react-runtime/react/esm-index-production.js";
function Fgx(t) {
  const [e, n] = vKb(!1),
    [i, r] = vKb(t);
  return Object.is(i, t) || (r(t), n(!0)), e;
}
lK(), E();
var _9 = {
  root: {
    "--ui-sidebar-row-fill-active": "glass-628nvp",
    "--ui-sidebar-row-highlight-ring": "glass-14z5vn2",
    "--ui-sidebar-item-inset": "glass-1bez23c",
    "--ui-sidebar-group-label-padding-inline-start": "glass-1fipdqz",
    "--ui-sidebar-group-label-padding-inline-end": "glass-kij0fo",
    "--ui-sidebar-group-label-font-size": "glass-v00er6",
    "--ui-sidebar-group-label-line-height": "glass-1du3zj5",
    "--ui-sidebar-group-gap": "glass-1vjjnnc",
    "--ui-sidebar-row-stack-gap": "glass-zchcmr",
    $$css: !0
  },
  backdrop: {
    kVAEAm: "glass-ixxii4",
    k87sOh: "glass-13vifvy",
    kCIrl2: "glass-3m8u43",
    krVfgx: "glass-1ey2m1c",
    kbCHJM: "glass-u96u03",
    kWkggS: "glass-aqcf8u",
    kY2c9j: "glass-f5e64p",
    kkrTdU: "glass-t0e3qv",
    kEafiO: "glass-972fbf",
    kPef9Z: "glass-1ejq31n",
    kLZC3w: "glass-1b4hy2t",
    kWqL5O: "glass-gfja2r",
    kSWEuD: "glass-11pwa6s",
    k26BEO: "glass-1ws9gjp",
    kt9PQ7: "glass-1qhh985",
    kfdmCh: "glass-1sy0etr",
    kL6WhQ: "glass-1tnzt7h",
    kZ1KPB: "glass-yj58a3",
    k4WBpm: "glass-1b16gh4",
    kaZRDh: "glass-1pjslub",
    kLKAdn: "glass-exx8yu",
    kpe85a: "glass-1xpa7k",
    kGO01o: "glass-18d9i69",
    kE3dHu: "glass-1uhho1l",
    kSiTet: "glass-g01cxk",
    kfzvcC: "glass-47corl",
    k1ekBW: "glass-19991ni glass-4wkmsb",
    kIyJzY: "glass-1bqoo3p glass-12w9bfk",
    kAMwcw: "glass-qh6bsh glass-7v8fk2",
    kIr0Dl: "glass-1ahifba glass-hj7x8a",
    $$css: !0
  },
  backdropVisible: {
    kSiTet: "glass-1hc1fzr glass-4itv7f",
    kfzvcC: "glass-67bb7w",
    $$css: !0
  },
  hostSurface: {
    kWkggS: "glass-1k74nz1",
    kWqL5O: "glass-s1s249",
    kSWEuD: "glass-32b0ac",
    k26BEO: "glass-141kqco",
    $$css: !0
  },
  docked: {
    kVAEAm: "glass-1n2onr6",
    kZKoxP: "glass-5yr21d",
    kXHlph: "glass-6ikm8r",
    kORKVm: "glass-10wlt62",
    $$css: !0
  },
  dockedCollapsed: {
    k1xSpc: "glass-1s85apg",
    $$css: !0
  },
  overlay: {
    kWkggS: "glass-qju7qh",
    kVAEAm: "glass-ixxii4",
    k87sOh: "glass-13vifvy",
    kbCHJM: "glass-u96u03",
    kZKoxP: "glass-5yr21d",
    ks0D6T: "glass-5vzb8c",
    k1xSpc: "glass-78zum5",
    kXwgrk: "glass-dt5ytf",
    kXHlph: "glass-6ikm8r",
    kORKVm: "glass-10wlt62",
    kY2c9j: "glass-a9119d",
    k3aq6I: "glass-5i6ehr",
    k1ekBW: "glass-524wuj glass-4wkmsb",
    kIyJzY: "glass-17xzknl glass-12w9bfk",
    kAMwcw: "glass-1ju32vj glass-7v8fk2",
    kIr0Dl: "glass-3qb5df glass-hj7x8a",
    k33iCy: "glass-lshs6z",
    kfzvcC: "glass-47corl",
    kY4cRS: "glass-lvsv26",
    kGVxlE: "glass-1471fjv",
    $$css: !0
  },
  overlayVisible: {
    k3aq6I: "glass-bryuvx glass-6mt36l",
    k1ekBW: "glass-524wuj glass-4wkmsb",
    kIyJzY: "glass-17xzknl glass-12w9bfk",
    kAMwcw: "glass-1ju32vj glass-7v8fk2",
    kIr0Dl: "glass-f1rc6 glass-1k6wr6r",
    k33iCy: "glass-npuxes",
    kfzvcC: "glass-67bb7w",
    $$css: !0
  },
  fitContainer: {
    ks0D6T: "glass-193iq5w",
    k7Eaqz: "glass-euugli",
    $$css: !0
  },
  topbarNavButtons: {
    k1xSpc: "glass-78zum5",
    kGNEyG: "glass-6s0dn4",
    kOIVth: "glass-p7wgfo",
    koQZXg: "glass-8x9d4c",
    $$css: !0
  },
  topbarLeadingControls: {
    k1xSpc: "glass-78zum5",
    kGNEyG: "glass-6s0dn4",
    kmuXW: "glass-2lah0s",
    kOIVth: "glass-xhr3t",
    $$css: !0
  },
  contentEndAction: {
    keoZOQ: "glass-1mdx765",
    $$css: !0
  },
  emptyWorkspacesHeader: {
    k1xSpc: "glass-1lliihq",
    kLKAdn: "glass-f6zju3",
    kwRFfy: "glass-1bjonze",
    kGO01o: "glass-cnij5n",
    kZCmMZ: "glass-1pixwil",
    k1K539: "glass-fynt6u",
    $$css: !0
  },
  headerActionsStack: {
    k1xSpc: "glass-78zum5",
    kXwgrk: "glass-dt5ytf",
    kOIVth: "glass-wrq7xb",
    $$css: !0
  },
  headerActionsSettingsInset: {
    kLKAdn: "glass-t9g0qb",
    kY4cRS: "glass-lvsv26",
    $$css: !0
  },
  headerActionsMacInset: {
    kLKAdn: "glass-13ly8rp",
    $$css: !0
  },
  actionShortcut: {
    k1xSpc: "glass-3nfvp2",
    kGNEyG: "glass-6s0dn4",
    km5ZXQ: "glass-7y29xt",
    kSiTet: "glass-g01cxk glass-8ec7da",
    $$css: !0
  },
  actionShortcutRevealed: {
    kSiTet: "glass-1hc1fzr",
    $$css: !0
  }
};
fYe();
import { jsx as qHn, Fragment as _Kb, jsxs as bKb } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Bgx = {
    kVAEAm: "glass-10l6tqk",
    k87sOh: "glass-13vifvy",
    krVfgx: "glass-1ey2m1c",
    kbCHJM: "glass-gq9j65",
    kzqmXN: "glass-n9wirt",
    kY2c9j: "glass-8knxv4",
    kWkggS: "glass-d24xlk",
    kfzvcC: "glass-47corl",
    k1ekBW: "glass-11xpdln",
    kIyJzY: "glass-1idwzty",
    kAMwcw: "glass-aq0qp3",
    $$css: !0
  },
  Ugx = {
    kbCHJM: "glass-gq9j65",
    $$css: !0
  },
  jgx = {
    k3aq6I: "glass-sqj5wx",
    kIyJzY: "glass-1k4hy14",
    $$css: !0
  },
  $gx = 40,
  yKb = "[data-sidebar-backdrop]",
  Hgx = ["button", "a[href]", "input", "textarea", "select", '[contenteditable="true"]', '[role="button"]', '[role="link"]', '[role="tab"]', '[role="menuitem"]', '[role="checkbox"]', '[role="switch"]', '[role="textbox"]', '[role="combobox"]', ".ui-prompt-input"].join(", ");
function SKb(t) {
  return Vc(t) ? t : Oyt(t) ? t.closest("svg")?.parentElement ?? void 0 : void 0;
}
function kKb(t, e) {
  if (t >= $gx) return !1;
  if (e.closest(yKb)) return !0;
  if (e.closest(Hgx)) return !1;
  const {
    cursor: n
  } = Dyt(e);
  return n !== "pointer" && n !== "text";
}
function Wgx(t, e) {
  const n = Xou(4);
  let i, r;
  n[0] !== t || n[1] !== e ? (i = s => {
    if (e) return;
    const o = l => {
        const c = SKb(l.target);
        c !== void 0 && (l.buttons === 0 && kKb(l.clientX, c) ? t.setSidebarPeek(!0) : c.closest(yKb) && t.releaseSidebarPeek());
      },
      a = l => {
        l.relatedTarget === null && t.releaseSidebarPeek();
      };
    s.add(si(Ut, "pointermove", o)), s.add(si(Ut, "pointerout", a));
  }, r = [t, e], n[0] = t, n[1] = e, n[2] = i, n[3] = r) : (i = n[2], r = n[3]), cx(i, r);
}
function Ggx(t) {
  const e = Xou(57),
    {
      children: n,
      width: i,
      isResizing: r,
      panelRef: s,
      resizeHandle: o
    } = t,
    a = JS(),
    {
      sidebarVisible: l,
      sidebarOverlayMode: c,
      sidebarAutoHidden: u,
      sidebarPeek: d
    } = WM(a, qgx);
  let h;
  e[0] !== a ? (h = () => a.setSidebarPeek(!0), e[0] = a, e[1] = h) : h = e[1];
  const p = h;
  let f;
  e[2] !== a ? (f = de => {
    const ue = SKb(de.relatedTarget);
    (ue === void 0 || !kKb(de.clientX, ue)) && a.releaseSidebarPeek();
  }, e[2] = a, e[3] = f) : f = e[3];
  const g = f,
    _ = d === "open";
  let b;
  e[4] !== a || e[5] !== _ ? (b = () => {
    _ ? a.setSidebarPeek(!1) : a.toggleSidebar("mouse");
  }, e[4] = a, e[5] = _, e[6] = b) : b = e[6];
  const y = b,
    S = c || d !== "closed",
    k = l || _,
    [w, T] = gKb(l);
  k && !w && T(!0);
  let I, A;
  e[7] !== w ? (I = () => {
    if (w) return;
    const de = _4(Ut, () => {
      Lgx(() => T(!0));
    });
    return () => de.dispose();
  }, A = [w], e[7] = w, e[8] = I, e[9] = A) : (I = e[8], A = e[9]), Ogx(I, A);
  const P = Pjb();
  Wgx(a, l);
  const M = Fgx(l),
    N = Ldt(),
    O = k ? "open" : "closed";
  let U;
  e[10] !== S || e[11] !== N || e[12] !== k || e[13] !== i ? (U = N && qHn(zgx, {
    overlay: S,
    shown: k,
    width: i
  }), e[10] = S, e[11] = N, e[12] = k, e[13] = i, e[14] = U) : U = e[14];
  const j = U;
  if (!S && !l && !u && !w && !P) {
    let de;
    return e[15] !== j ? (de = qHn(_Kb, {
      children: j
    }), e[15] = j, e[16] = de) : de = e[16], de;
  }
  const $ = S && k;
  let H;
  e[17] !== $ ? (H = Ma(_9.backdrop, $ && _9.backdropVisible), e[17] = $, e[18] = H) : H = e[18];
  const W = $ ? void 0 : !0;
  let z;
  e[19] !== y || e[20] !== H || e[21] !== W ? (z = qHn("button", {
    ...H,
    "aria-label": "Close sidebar",
    "data-sidebar-backdrop": "",
    inert: W,
    onClick: y,
    type: "button"
  }), e[19] = y, e[20] = H, e[21] = W, e[22] = z) : z = e[22];
  let K;
  e[23] !== M || e[24] !== S || e[25] !== N || e[26] !== k || e[27] !== l ? (K = Ma(_9.hostSurface, S ? _9.overlay : _9.docked, S && k && _9.overlayVisible, xq.card, xq.sidebar, !k && xq.closed, !k && xq.closedSidebar, N && !S && xq.sidebarGutters, l && M && xq.enterFromSidebarEdge, S && xq.overlay, S && k && xq.overlayOpen, S && !k && xq.overlayClosed), e[23] = M, e[24] = S, e[25] = N, e[26] = k, e[27] = l, e[28] = K) : K = e[28];
  const G = k ? void 0 : !0,
    Y = r || void 0,
    Q = k ? void 0 : !0,
    X = _ ? p : void 0,
    ee = _ ? g : void 0,
    te = c ? void 0 : s,
    ie = S ? `calc(${i}px + var(--glass-panel-sidebar-border-right))` : i;
  let re;
  e[29] !== ie ? (re = {
    width: ie
  }, e[29] = ie, e[30] = re) : re = e[30];
  let se;
  e[31] === Symbol.for("react.memo_cache_sentinel") ? (se = Ma(xq.fill, xq.clip), e[31] = se) : se = e[31];
  let oe;
  e[32] !== n ? (oe = qHn("div", {
    ...se,
    "data-floating-panel-clip": "",
    children: n
  }), e[32] = n, e[33] = oe) : oe = e[33];
  let le;
  e[34] !== r || e[35] !== c || e[36] !== N || e[37] !== o || e[38] !== l || e[39] !== i ? (le = !c && l && o && qHn(mYe, {
    gutter: N,
    isResizing: r,
    label: "Resize sidebar",
    onDoubleClick: o.onDoubleClick,
    onMouseDown: o.onMouseDown,
    position: "right",
    width: i
  }), e[34] = r, e[35] = c, e[36] = N, e[37] = o, e[38] = l, e[39] = i, e[40] = le) : le = e[40];
  let ce;
  e[41] !== O || e[42] !== K || e[43] !== G || e[44] !== Y || e[45] !== Q || e[46] !== X || e[47] !== ee || e[48] !== te || e[49] !== re || e[50] !== oe || e[51] !== le ? (ce = bKb("div", {
    ...K,
    "data-component": "switcher",
    "data-floating-panel": "left",
    "data-panel-state": O,
    "aria-hidden": G,
    "data-resizing": Y,
    inert: Q,
    onPointerEnter: X,
    onPointerLeave: ee,
    ref: te,
    style: re,
    children: [oe, le]
  }), e[41] = O, e[42] = K, e[43] = G, e[44] = Y, e[45] = Q, e[46] = X, e[47] = ee, e[48] = te, e[49] = re, e[50] = oe, e[51] = le, e[52] = ce) : ce = e[52];
  let ae;
  return e[53] !== j || e[54] !== ce || e[55] !== z ? (ae = bKb(_Kb, {
    children: [j, z, ce]
  }), e[53] = j, e[54] = ce, e[55] = z, e[56] = ae) : ae = e[56], ae;
}
function qgx(t) {
  return {
    sidebarVisible: t.sidebarVisible,
    sidebarOverlayMode: t.sidebarOverlayMode,
    sidebarAutoHidden: t.sidebarAutoHidden,
    sidebarPeek: t.sidebarPeek
  };
}
function zgx(t) {
  const e = Xou(10),
    {
      overlay: n,
      shown: i,
      width: r
    } = t,
    s = aK(),
    o = i && !n;
  let a;
  e[0] !== o || e[1] !== i ? (a = {
    shown: i,
    besideCard: o,
    sliding: !1
  }, e[0] = o, e[1] = i, e[2] = a) : a = e[2];
  const [l, c] = gKb(a);
  if (l.shown !== i || l.besideCard !== o) {
    const f = !s && l.shown !== i && l.besideCard !== o;
    c({
      shown: i,
      besideCard: o,
      sliding: f
    });
  }
  let u;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (u = () => {
    c(Vgx);
  }, e[3] = u) : u = e[3];
  const d = u;
  let h;
  e[4] !== o || e[5] !== l.sliding || e[6] !== r ? (h = Ma(Dto.fill(r), o && !l.sliding && Dto.anchored(r), !o && Dto.coveringRow(r), !l.sliding && Dto.still), e[4] = o, e[5] = l.sliding, e[6] = r, e[7] = h) : h = e[7];
  let p;
  return e[8] !== h ? (p = qHn("div", {
    ...h,
    "aria-hidden": !0,
    onTransitionEnd: d
  }), e[8] = h, e[9] = p) : p = e[9], p;
}
function Vgx(t) {
  return t.sliding ? {
    ...t,
    sliding: !1
  } : t;
}
var Dto = {
  fill: t => [Bgx, {
    "--x-left": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`calc(var(--glass-panel-gutter) + ${t}px)`)
  }],
  anchored: t => [Ugx, {
    "--x-left": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`anchor(--glass-sidebar-card right, calc(var(--glass-panel-gutter) + ${t}px))`)
  }],
  coveringRow: t => [jgx, {
    "--x-transform": `translateX(calc(-1 * (var(--glass-panel-gutter) + ${t}px)))` != null ? `translateX(calc(-1 * (var(--glass-panel-gutter) + ${t}px)))` : void 0
  }],
  still: {
    kIyJzY: "glass-1mq3mr6",
    $$css: !0
  }
};
E(), Rt(), nee(), Ns(), Ss(), Yn(), Cu(), xc(), dy();
import { c as Kgx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Ygx, useRef as Qou, useState as Xgx } from "./react-runtime/react/esm-index-production.js";
Xye(), H3c();
import { jsx as Qgx } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Zgx(t) {
  if (!("clientX" in t) || !("clientY" in t)) return;
  const {
    clientX: e,
    clientY: n
  } = t;
  if (typeof e != "number" || typeof n != "number") return;
  const i = t.target;
  let r;
  return i instanceof HTMLElement ? r = i.closest("[data-chat-link-drag-source]") ?? i : i instanceof Node && (r = i.parentElement ?? void 0), r ? {
    origin: Bzr(r, e, n),
    source: r
  } : void 0;
}
function Jgx(t) {
  const e = Kgx(31),
    {
      canMoveLocalAgentIntoCloudProject: n,
      hasPinnedSection: i,
      headers: r,
      onDropAgentOnProject: s,
      pinnedAgentIdsState: o
    } = t,
    a = Qe(el),
    l = Qe(Lc),
    c = Qe(Zr),
    u = Qou(null),
    d = jo(o.list),
    h = jo(r),
    p = jo(s),
    f = jo(n);
  let g;
  e[0] !== f || e[1] !== h ? (g = (X, ee) => {
    const te = h.current.find(se => se.id === X),
      ie = h.current.find(se => se.id === ee);
    if (!te || !ie) return "ineligible";
    const re = f.current;
    return Knu({
      agentId: X,
      projectAgentId: ee,
      agent: te,
      project: ie,
      canMoveLocalAgentIntoCloudProject: re === void 0 ? void 0 : () => re(te)
    });
  }, e[0] = f, e[1] = h, e[2] = g) : g = e[2];
  const _ = g,
    b = Qou(null),
    y = Qou(null),
    [S, k] = Xgx();
  let w;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (w = () => {
    y.current && (delete y.current.dataset.dropTarget, y.current = null);
  }, e[3] = w) : w = e[3];
  const T = w;
  let I;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (I = X => {
    if (y.current?.dataset.projectAgentDropId === X || (T(), !X)) return;
    const ee = Ut.document.querySelector(`[data-project-agent-drop-id="${Ut.CSS.escape(X)}"]`);
    ee && (ee.dataset.dropTarget = "true", y.current = ee);
  }, e[4] = I) : I = e[4];
  const A = I;
  let P;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (P = X => {
    if (b.current?.dataset.agentDropSectionId === X || (b.current && (delete b.current.dataset.dropTarget, b.current = null), !X)) return;
    const ee = Ut.document.querySelector(`[data-agent-drop-section-id="${Ut.CSS.escape(X)}"]`);
    ee && (ee.dataset.dropTarget = "true", b.current = ee);
  }, e[5] = P) : P = e[5];
  const M = P;
  let N;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (N = () => {
    M(void 0), A(void 0);
  }, e[6] = N) : N = e[6];
  const O = N;
  let U;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (U = () => {
    u.current = null, k(void 0), O();
  }, e[7] = U) : U = e[7];
  const j = U;
  let $, H;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? ($ = () => O, H = [O], e[8] = $, e[9] = H) : ($ = e[8], H = e[9]), Ygx($, H);
  let W;
  e[10] !== _ || e[11] !== i || e[12] !== d ? (W = X => {
    const ee = k5(X.active.data.current);
    if (ee?.kind !== "sidebar-agent") return;
    const te = k5(X.over?.data.current),
      ie = d.current,
      re = ie.includes(ee.agentId);
    if (te?.kind === "project-agent" && _(ee.agentId, te.projectAgentId) !== "ineligible") {
      M(void 0), A(te.projectAgentId);
      return;
    }
    if (A(void 0), te?.kind === "pinned-container" && i && ee.canPin && KHs(ie, ee.agentId) === "add") {
      M(QZi);
      return;
    }
    M(re && te?.kind === "sidebar-agent-section" ? te.sectionId : void 0);
  }, e[10] = _, e[11] = i, e[12] = d, e[13] = W) : W = e[13];
  const z = W;
  let K;
  e[14] !== d ? (K = X => {
    O();
    const ee = k5(X.active.data.current);
    if (ee?.kind === "chat-link") {
      const te = X.activatorEvent,
        ie = te ? Zgx(te) : void 0;
      ie && k(ie);
      return;
    }
    ee?.kind === "sidebar-agent" && (u.current = {
      agentId: ee.agentId,
      canPin: ee.canPin,
      startedPinned: d.current.includes(ee.agentId)
    });
  }, e[14] = d, e[15] = K) : K = e[15];
  let G;
  e[16] !== c || e[17] !== _ || e[18] !== i || e[19] !== l || e[20] !== a || e[21] !== p || e[22] !== d || e[23] !== o ? (G = X => {
    const ee = u.current;
    if (!ee) {
      k(void 0);
      return;
    }
    const te = d.current,
      ie = k5(X.over?.data.current),
      re = te.includes(ee.agentId);
    if (ie?.kind === "project-agent") {
      const se = _(ee.agentId, ie.projectAgentId);
      se === "ok" ? p.current?.(ee.agentId, ie.projectAgentId, "drag") : c.trackEvent("glass.projects.agent_add_blocked", {
        reason: se === "remote-control-unavailable" ? "remote_control_unavailable" : "not_eligible",
        entrypoint: "drag"
      }), se === "remote-control-unavailable" && WH0(a);
    } else if (ie?.kind === "pinned-container" && i && ee.canPin) {
      const se = KHs(te, ee.agentId);
      se === "add" ? o.pinAgent(ee.agentId) : se === "limit-reached" && y7l(a, l, {
        pinnedAgentCount: te.length,
        source: "drag",
        targetAgentId: ee.agentId
      });
    } else ee.startedPinned && re && (ie?.kind === "sidebar-agent-section" || ie?.kind === "sidebar-background") && o.unpinAgent(ee.agentId);
    j();
  }, e[16] = c, e[17] = _, e[18] = i, e[19] = l, e[20] = a, e[21] = p, e[22] = d, e[23] = o, e[24] = G) : G = e[24];
  let Y;
  e[25] !== z || e[26] !== K || e[27] !== G ? (Y = {
    onDragStart: K,
    onDragMove: z,
    onDragOver: z,
    onDragEnd: G,
    onDragCancel: j
  }, e[25] = z, e[26] = K, e[27] = G, e[28] = Y) : Y = e[28], TZt(Y);
  let Q;
  return e[29] !== S ? (Q = S ? Qgx(Uzr, {
    "data-sidebar-agent-drag-preview": !0,
    follow: "pointermove",
    origin: S.origin,
    source: S.source
  }) : null, e[29] = S, e[30] = Q) : Q = e[30], Q;
}
E(), Rt();
import { c as wKb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as evx, useContext as tvx } from "./react-runtime/react/esm-index-production.js";
E();
import { useState as nvx } from "./react-runtime/react/esm-index-production.js";
function ivx(t, e) {
  if (t === e) return !0;
  if (t.size !== e.size) return !1;
  for (const [n, i] of e) if (!t.has(n) || t.get(n) !== i) return !1;
  return !0;
}
function Zou(t) {
  const [e, n] = nvx(t);
  return ivx(e, t) || n(t), e;
}
import { jsx as CKb } from "./react-runtime/react/esm-jsx-runtime-production.js";
var rvx = new Map(),
  TKb = evx(rvx);
function svx(t) {
  const e = wKb(5),
    {
      children: n,
      sectionIdByAgentId: i
    } = t,
    r = Zou(i);
  let s;
  e[0] !== n ? (s = CKb($wa, {
    children: n
  }), e[0] = n, e[1] = s) : s = e[1];
  let o;
  return e[2] !== r || e[3] !== s ? (o = CKb(TKb.Provider, {
    value: r,
    children: s
  }), e[2] = r, e[3] = s, e[4] = o) : o = e[4], o;
}
function ovx(t) {
  const e = wKb(3),
    n = tvx(TKb);
  let i;
  return e[0] !== t || e[1] !== n ? (i = n.get(t), e[0] = t, e[1] = n, e[2] = i) : i = e[2], i;
}
E(), Rt(), nee();
import { c as avx } from "./react-runtime/react/esm-compiler-runtime-production.js";
E();
var EKb = "__glass_new_agent_tile__";
function lvx(t) {
  return t === EKb;
}
Xye();
import { jsx as cvx } from "./react-runtime/react/esm-jsx-runtime-production.js";
var uvx = new Hac(EKb),
  dvx = {
    dragging: {
      kkrTdU: "glass-i9pz9s",
      $$css: !0
    }
  };
function hvx(t) {
  const e = avx(16);
  let n, i;
  e[0] !== t ? ({
    stylexStyles: i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  let r;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    id: "glass-sidebar-new-agent-action",
    data: uvx
  }, e[3] = r) : r = e[3];
  const {
      isDragging: s,
      listeners: o,
      setNodeRef: a
    } = zOi(r),
    l = s || void 0,
    c = i?.root,
    u = s && dvx.dragging;
  let d;
  e[4] !== c || e[5] !== u ? (d = [c, u], e[4] = c, e[5] = u, e[6] = d) : d = e[6];
  let h;
  e[7] !== i || e[8] !== d ? (h = {
    ...i,
    root: d
  }, e[7] = i, e[8] = d, e[9] = h) : h = e[9];
  let p;
  return e[10] !== n || e[11] !== o || e[12] !== a || e[13] !== l || e[14] !== h ? (p = cvx(TB.MenuButton, {
    ...n,
    ...o,
    "data-dragging": l,
    ref: a,
    stylexStyles: h
  }), e[10] = n, e[11] = o, e[12] = a, e[13] = l, e[14] = h, e[15] = p) : p = e[15], p;
}
E(), Rt(), oBn();
import { c as pvx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as lan, jsxs as Jou } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mvx(t) {
  const e = pvx(20),
    {
      amountLabel: n,
      isTeamScoped: i,
      onDismiss: r,
      onSave: s
    } = t;
  let o;
  e[0] !== n || e[1] !== i ? (o = xrT({
    amountLabel: n,
    isTeamScoped: i
  }), e[0] = n, e[1] = i, e[2] = o) : o = e[2];
  const a = o;
  let l;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (l = lan("span", {
    className: "glass-6s0dn4 glass-1buh4up glass-1043rbw glass-78zum5 glass-l56j7k glass-ugt2tg",
    children: lan($t, {
      color: "green",
      name: "gift",
      size: "base"
    })
  }), e[3] = l) : l = e[3];
  let c;
  e[4] !== r ? (c = Jou("div", {
    className: "glass-1cy8zhl glass-78zum5 glass-1qughib",
    children: [l, lan(co, {
      "aria-label": "Dismiss cloud setup promotion",
      icon: "x",
      onClick: r,
      size: "sm",
      variant: "ghost"
    })]
  }), e[4] = r, e[5] = c) : c = e[5];
  let u;
  e[6] !== a.title ? (u = lan(Jt, {
    color: "primary",
    size: "sm",
    weight: "medium",
    children: a.title
  }), e[6] = a.title, e[7] = u) : u = e[7];
  let d;
  e[8] !== a.byline ? (d = lan(Jt, {
    color: "secondary",
    size: "sm",
    children: a.byline
  }), e[8] = a.byline, e[9] = d) : d = e[9];
  let h;
  e[10] !== u || e[11] !== d ? (h = Jou("div", {
    className: "glass-78zum5 glass-dt5ytf glass-137clkk",
    children: [u, d]
  }), e[10] = u, e[11] = d, e[12] = h) : h = e[12];
  let p;
  e[13] !== a.actionLabel || e[14] !== s ? (p = lan("span", {
    className: "glass-78zum5 glass-dt5ytf",
    children: lan(Fn, {
      tone: "success",
      onClick: s,
      rounded: !0,
      size: "md",
      variant: "primary",
      children: a.actionLabel
    })
  }), e[13] = a.actionLabel, e[14] = s, e[15] = p) : p = e[15];
  let f;
  return e[16] !== c || e[17] !== h || e[18] !== p ? (f = Jou("aside", {
    className: "glass-f1vpex glass-qz0629 glass-1m7fhj7 glass-1y0btm7 glass-mkeg23 glass-e8b6fs glass-78zum5 glass-dt5ytf glass-ehausa glass-1vnbkiq glass-yg9not glass-15wvsb0",
    children: [c, h, p]
  }), e[16] = c, e[17] = h, e[18] = p, e[19] = f) : f = e[19], f;
}
E(), Rt(), SJt(), oEe(), Yy();
import { c as fvx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useId as gvx, useRef as vvx, useState as IKb } from "./react-runtime/react/esm-index-production.js";
E();
import { c as _vx } from "./react-runtime/react/esm-compiler-runtime-production.js";
function bvx(t, e) {
  const n = _vx(2);
  let i;
  n[0] !== e ? (i = () => {
    e.current?.focus();
  }, n[0] = e, n[1] = i) : i = n[1], sqb(t, i);
}
E();
import { c as yvx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as Svx, useRef as kvx } from "./react-runtime/react/esm-index-production.js";
function wvx(t, e) {
  const n = yvx(3),
    i = kvx(e?.idToScrollTo !== void 0 || e?.scrollToSettingsLabelFullText !== void 0);
  let r, s;
  n[0] !== t ? (r = () => {
    i.current || t.current?.focus();
  }, s = [t], n[0] = t, n[1] = r, n[2] = s) : (r = n[1], s = n[2]), Svx(r, s);
}
var Cvx = new Set(["ArrowDown", "ArrowUp", "Home", "End"]);
function Tvx(t) {
  Cvx.has(t.key) && t.stopPropagation();
}
function Evx(t) {
  return t.length > 0 ? "clear" : "close";
}
Aa_(), T1e(), Yn(), Dp(), Dw(), Bb(), ks_();
import { jsx as Dre, jsxs as zHn } from "./react-runtime/react/esm-jsx-runtime-production.js";
var eau = "Search Settings",
  xKb = {
    externalIcon: {
      kmuXW: "glass-2lah0s",
      k3aq6I: "glass-738fwg",
      $$css: !0
    }
  };
function Ivx(t) {
  const e = fvx(60),
    {
      workspace: n
    } = t,
    i = Qe(Y_),
    r = YO(i.settingsOpenData),
    s = r?.openTab,
    o = ji(n, eb),
    a = ji(n, iu),
    l = Qe(ll),
    [c, u] = IKb(""),
    [d, h] = IKb(0),
    p = vvx(null);
  bvx(i.focusSettingsSearchRequest, p), wvx(p, r);
  let f;
  e[0] !== i ? (f = fe => {
    const be = i.settingsOpenData.value;
    i.setSettingsOpenData({
      ...(be ?? {}),
      openTab: fe
    });
  }, e[0] = i, e[1] = f) : f = e[1];
  const g = f;
  let _;
  e[2] !== a || e[3] !== g || e[4] !== o || e[5] !== i ? (_ = fe => {
    const be = stc.get(fe);
    if (be !== void 0) {
      o.open(be, {
        openExternal: !0
      });
      return;
    }
    const ge = jPs.get(fe);
    if (ge !== void 0) {
      fe === "vscode-settings" && i.setSettingsOpenData(void 0), a.executeCommand(ge);
      return;
    }
    g(fe);
  }, e[2] = a, e[3] = g, e[4] = o, e[5] = i, e[6] = _) : _ = e[6];
  const b = _;
  let y;
  e[7] !== o ? (y = fe => {
    o.open(rtc[fe], {
      openExternal: !0
    });
  }, e[7] = o, e[8] = y) : y = e[8];
  const S = y;
  let k;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (k = () => {
    u(""), h(0);
  }, e[9] = k) : k = e[9];
  const w = k;
  let T;
  e[10] !== c ? (T = c.trim(), e[10] = c, e[11] = T) : T = e[11];
  const I = T.length > 0;
  let A;
  e[12] !== c || e[13] !== n ? (A = {
    enabled: !0,
    onIndexLoadError: w,
    query: c,
    workspace: n
  }, e[12] = c, e[13] = n, e[14] = A) : A = e[14];
  const P = Ia_(A),
    {
      loading: M,
      nav: N,
      searchResults: O
    } = P;
  let U;
  e[15] !== N.visibleTabs || e[16] !== s ? (U = UPs(s, N.visibleTabs), e[15] = N.visibleTabs, e[16] = s, e[17] = U) : U = e[17];
  const j = U,
    $ = O?.length ?? 0;
  let H;
  e[18] !== d || e[19] !== $ ? (H = Ss_(d, $), e[18] = d, e[19] = $, e[20] = H) : H = e[20];
  const W = H;
  let z;
  e[21] !== l || e[22] !== i ? (z = fe => {
    xa_({
      result: fe,
      onBeforeOpen: w,
      uiOverlayService: i,
      commandBridgeService: l
    });
  }, e[21] = l, e[22] = i, e[23] = z) : z = e[23];
  const K = z;
  let G;
  e[24] !== O ? (G = fe => {
    !O || O.length === 0 || h(be => aIC({
      currentIndex: be,
      delta: fe,
      resultCount: O.length
    }));
  }, e[24] = O, e[25] = G) : G = e[25];
  const Y = G;
  let Q;
  e[26] !== W || e[27] !== l || e[28] !== K || e[29] !== Y || e[30] !== c || e[31] !== O ? (Q = fe => {
    if (fe.key === "Escape") {
      if (fe.preventDefault(), Evx(c) === "clear") {
        w();
        return;
      }
      l.emit({
        type: "closeConfigurationRequested"
      });
      return;
    }
    if (fe.key === "ArrowDown") {
      fe.preventDefault(), Y(1);
      return;
    }
    if (fe.key === "ArrowUp") {
      fe.preventDefault(), Y(-1);
      return;
    }
    if (fe.key === "Enter") {
      fe.preventDefault();
      const be = O?.[W];
      be && K(be);
    }
  }, e[26] = W, e[27] = l, e[28] = K, e[29] = Y, e[30] = c, e[31] = O, e[32] = Q) : Q = e[32];
  const X = Q;
  let ee;
  e[33] === Symbol.for("react.memo_cache_sentinel") ? (ee = fe => {
    u(fe.currentTarget.value), h(0);
  }, e[33] = ee) : ee = e[33];
  const te = ee,
    ie = I ? M ? "Loading settings" : O === void 0 ? "" : `${O.length} results` : "",
    re = gvx(),
    oe = (O !== void 0 && O.length > 0 ? O[W] : void 0) !== void 0 ? `${re}-result-${W}` : void 0;
  let le;
  e[34] === Symbol.for("react.memo_cache_sentinel") ? (le = {
    className: "glass-78zum5 glass-dt5ytf glass-wrq7xb glass-mz0i5r glass-6ikm8r glass-1odjw0f"
  }, e[34] = le) : le = e[34];
  const ce = I ? re : void 0;
  let ae;
  e[35] !== oe || e[36] !== X || e[37] !== c || e[38] !== I || e[39] !== ce ? (ae = Dre(ww, {
    "aria-activedescendant": oe,
    "aria-autocomplete": "list",
    "aria-controls": ce,
    "aria-expanded": I,
    "aria-label": eau,
    autoComplete: "off",
    "data-action-id": "settings-search",
    onChange: te,
    onKeyDown: X,
    placeholder: eau,
    ref: p,
    role: "combobox",
    size: "lg",
    spellCheck: !1,
    startIcon: "search",
    value: c
  }), e[35] = oe, e[36] = X, e[37] = c, e[38] = I, e[39] = ce, e[40] = ae) : ae = e[40];
  let de;
  e[41] !== ie ? (de = Dre("span", {
    className: "glass-10l6tqk glass-1i1rx1s glass-jm9jq1 glass-1717udv glass-kdpibf glass-b3r6kr glass-zpqnlu glass-uxw1ft glass-c342km",
    role: "status",
    children: ie
  }), e[41] = ie, e[42] = de) : de = e[42];
  let ue;
  e[43] !== ae || e[44] !== de ? (ue = zHn("div", {
    className: "glass-h8yej3 glass-euugli glass-198axqt",
    children: [ae, de]
  }), e[43] = ae, e[44] = de, e[45] = ue) : ue = e[45];
  let pe;
  e[46] !== W || e[47] !== j || e[48] !== S || e[49] !== K || e[50] !== b || e[51] !== M || e[52] !== N || e[53] !== re || e[54] !== O || e[55] !== I ? (pe = I ? Dre("div", {
    className: "glass-78zum5 glass-dt5ytf glass-wrq7xb",
    "aria-label": eau,
    id: re,
    role: "listbox",
    children: M ? Dre("div", {
      className: "glass-13ly8rp glass-1xlntvz glass-19aaqeu glass-1wm8ruf glass-2b8uid",
      children: "Loading settings..."
    }) : O && O.length > 0 ? O.map((fe, be) => Dre(Brt, {
      role: "presentation",
      children: Dre(cwe, {
        "aria-selected": be === W,
        compact: !0,
        icon: IOn[fe.item.tab],
        id: `${re}-result-${be}`,
        isHighlighted: be === W,
        itemId: `glass-settings-search-result-${fe.itemKey}`,
        onClick: () => K(fe),
        role: "option",
        tabIndex: -1,
        children: fe.label
      })
    }, fe.itemKey)) : Dre("div", {
      className: "glass-13ly8rp glass-1xlntvz glass-19aaqeu glass-1wm8ruf glass-2b8uid",
      children: "No results found."
    })
  }) : zHn("ul", {
    className: "glass-78zum5 glass-dt5ytf glass-wrq7xb glass-1ghz6dp glass-1717udv glass-e8uvvx",
    "aria-label": "Settings",
    onKeyDown: Tvx,
    children: [N.visibleTabs.map(fe => Dre(Brt, {
      className: N.tabsWithDividers.has(fe) ? "glass-198axqt" : void 0,
      children: Dre(cwe, {
        compact: !0,
        icon: IOn[fe],
        isActive: fe === j,
        itemId: `glass-settings-tab-${fe}`,
        onClick: () => b(fe),
        children: zHn("span", {
          className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-6s0dn4 glass-pkkfsy glass-euugli",
          children: [zHn("span", {
            className: "glass-3nfvp2 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-6s0dn4 glass-11twubx glass-euugli",
            children: [Dre("span", {
              className: "glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft",
              children: N.tabTitle(fe)
            }), stc.has(fe) || BPs(fe) ? Dre($t, {
              color: "quaternary",
              name: "arrow-right-up",
              rootStyle: xKb.externalIcon,
              size: "xs"
            }) : null]
          }), N.tabNotificationCount(fe) > 0 ? Dre("span", {
            className: "glass-8x9d4c glass-2lah0s glass-bb2bvh glass-exx8yu glass-g31tg3 glass-18d9i69 glass-43mhey glass-1pkpdue glass-y5h43f glass-13ebx5f glass-1ja60sm glass-2b8uid glass-i07v4r glass-1wd3ewq",
            children: N.tabNotificationCount(fe)
          }) : null]
        })
      })
    }, fe)), N.visibleFooterItems.map((fe, be) => Dre(Brt, {
      className: be === 0 ? "glass-1x419k1" : void 0,
      children: Dre(cwe, {
        compact: !0,
        icon: EYl[fe],
        itemId: `glass-settings-footer-${fe}`,
        onClick: () => S(fe),
        children: Dre("span", {
          className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-6s0dn4 glass-euugli",
          children: zHn("span", {
            className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-euugli",
            children: [itc[fe], Dre($t, {
              color: "quaternary",
              name: "arrow-right-up",
              rootStyle: xKb.externalIcon,
              size: "xs"
            })]
          })
        })
      })
    }, fe))]
  }), e[46] = W, e[47] = j, e[48] = S, e[49] = K, e[50] = b, e[51] = M, e[52] = N, e[53] = re, e[54] = O, e[55] = I, e[56] = pe) : pe = e[56];
  let me;
  return e[57] !== ue || e[58] !== pe ? (me = Dre("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-ehausa glass-euugli glass-2lwn1j glass-b3r6kr",
    "data-component": "glass-settings-sidebar",
    children: zHn(Cvi, {
      className: le.className,
      children: [ue, pe]
    })
  }), e[57] = ue, e[58] = pe, e[59] = me) : me = e[59], me;
}
E(), nee(), Xye();
import { c as xvx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Avx } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Rvx = "glass-pinned-agents-container",
  Pvx = new qac();
function Mvx(t) {
  const e = xvx(4),
    {
      children: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    id: Rvx,
    data: Pvx
  }, e[0] = i) : i = e[0];
  const {
    setNodeRef: r
  } = EZt(i);
  let s;
  return e[1] !== n || e[2] !== r ? (s = Avx("div", {
    ref: r,
    children: n
  }), e[1] = n, e[2] = r, e[3] = s) : s = e[3], s;
}
E(), xBe(), HM();
import { c as Dvx } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), ux(), xh(), qt();
import { c as Nvx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as tau } from "./react-runtime/react/esm-index-production.js";
Rs(), yR(), HM(), Yn(), CKe(), E();
var oLt = {
    CONNECT_SCM: "connect_scm",
    CONNECT_SLACK: "connect_slack",
    INSTALL_PLUGINS: "install_plugins"
  },
  nau = {
    [oLt.CONNECT_SCM]: {
      icon: "github",
      label: "Connect GitHub"
    },
    [oLt.CONNECT_SLACK]: {
      icon: "logo-slack",
      label: "Connect Slack"
    },
    [oLt.INSTALL_PLUGINS]: {
      icon: "plug",
      label: "Install a plugin"
    }
  };
function Lvx(t) {
  return Object.hasOwn(nau, t) ? nau[t] : void 0;
}
function iau(t) {
  return Object.hasOwn(nau, t);
}
aYe(), E(), xh(), pf();
var AKb = "glass-individual-onboarding-checklist";
function Ovx(t) {
  return [AKb, _Ks.GLASS, t];
}
var rZe = new ece({
  defaultOptions: {
    queries: {
      retry: rS(2),
      staleTime: 3e4,
      refetchOnWindowFocus: !1
    }
  }
});
function RKb() {
  rZe.invalidateQueries({
    queryKey: [AKb]
  });
}
var Fvx = 3 * 6e4,
  PKb = 0;
function MKb(t = Fvx) {
  PKb = Date.now() + t;
}