function swx(t) {
  return t.id !== "search";
}
function owx(t) {
  return t.id;
}
function awx(t) {
  return t.id;
}
function lwx(t) {
  return {
    id: t.id,
    label: t.name.value || "New Project",
    appearance: LCe({
      appearance: t.projectAppearance?.value,
      generatedIcon: t.projectIcon?.value
    })
  };
}
function cwx(t) {
  return t.headers.map(uwx);
}
function uwx(t) {
  return t.id;
}
function dwx() {
  return new Set();
}
function hwx() {
  return !1;
}
function pwx() {
  return !1;
}
function mwx(t) {
  return t.sidebarOverlayMode;
}
var fwx = hKb(rwx),
  gwx = hKb(function (e) {
    const n = Pto(38),
      i = JS(),
      {
        leftSidebarWidth: r,
        maxLeftSidebarWidth: s
      } = WM(i, vwx),
      o = Qe(Sb),
      a = Qe(Lc);
    let l;
    n[0] !== o || n[1] !== a ? (l = Q => {
      o.writeText(Q).catch(X => {
        a.error("[GlassSidebar] Failed to copy error details:", X);
      });
    }, n[0] = o, n[1] = a, n[2] = l) : l = n[2];
    const c = l;
    let u;
    n[3] !== c ? (u = Q => h3(ceo, {
      boundaryName: "GlassSidebar",
      componentStack: Q.componentStack,
      error: Q.error,
      onCopyErrorText: c,
      reset: Q.reset
    }), n[3] = c, n[4] = u) : u = n[4];
    const d = u,
      h = pre(),
      p = h && r > 0;
    let f;
    n[5] !== r || n[6] !== p ? (f = {
      width: r,
      shown: p,
      fallback: Dye.defaultPx
    }, n[5] = r, n[6] = p, n[7] = f) : f = n[7];
    const g = vVb(f),
      _ = h ? g : r,
      b = pKb(null);
    let y;
    n[8] !== i ? (y = Q => i.onLeftSidebarResize(Q), n[8] = i, n[9] = y) : y = n[9];
    const S = y;
    let k;
    n[10] !== i ? (k = Q => i.onLeftSidebarResizeEnd(Q), n[10] = i, n[11] = k) : k = n[11];
    const w = k;
    let T;
    n[12] !== i ? (T = () => i.resetLeftSidebarWidth(), n[12] = i, n[13] = T) : T = n[13];
    const I = T;
    let A;
    n[14] === Symbol.for("react.memo_cache_sentinel") ? (A = (Q, X) => {
      X && (X.style.width = `${Q}px`), b.current && (b.current.style.width = `${Q}px`);
    }, n[14] = A) : A = n[14];
    const P = A;
    let M;
    n[15] !== _ || n[16] !== I || n[17] !== S || n[18] !== w || n[19] !== s ? (M = {
      defaultWidth: Dye.defaultPx,
      minWidth: Dye.minPx,
      maxWidth: s,
      direction: "right",
      controlledWidth: _,
      onResize: S,
      onResizeEnd: w,
      onReset: I,
      onDragFrame: P
    }, n[15] = _, n[16] = I, n[17] = S, n[18] = w, n[19] = s, n[20] = M) : M = n[20];
    const {
      width: N,
      isResizing: O,
      panelRef: U,
      handleProps: j
    } = j2t(M);
    let $, H;
    n[21] !== O ? (H = () => {
      !O && b.current && (b.current.style.width = "");
    }, $ = [O], n[21] = O, n[22] = $, n[23] = H) : ($ = n[22], H = n[23]), You(H, $);
    const W = h ? Ggx : hSx,
      z = _ !== void 0 ? j : void 0;
    let K;
    n[24] !== O || n[25] !== e || n[26] !== N ? (K = h3(fwx, {
      ...e,
      isResizing: O,
      navRef: b,
      width: N
    }), n[24] = O, n[25] = e, n[26] = N, n[27] = K) : K = n[27];
    let G;
    n[28] !== d || n[29] !== K ? (G = h3(UJ, {
      boundaryName: "GlassSidebar",
      fallback: d,
      children: K
    }), n[28] = d, n[29] = K, n[30] = G) : G = n[30];
    let Y;
    return n[31] !== W || n[32] !== O || n[33] !== U || n[34] !== z || n[35] !== G || n[36] !== N ? (Y = h3(W, {
      isResizing: O,
      panelRef: U,
      resizeHandle: z,
      width: N,
      children: G
    }), n[31] = W, n[32] = O, n[33] = U, n[34] = z, n[35] = G, n[36] = N, n[37] = Y) : Y = n[37], Y;
  });
function vwx(t) {
  return {
    leftSidebarWidth: t.leftSidebarWidth,
    maxLeftSidebarWidth: t.maxLeftSidebarWidth
  };
}
E(), Xn(), fo(), pu(), Yn(), nrn(), Stb(), GGs();
import { c as OJi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { use as sXb, useDeferredValue as oXb, useEffect as FJi, useReducer as _wx, useRef as aXb, useState as Uau, useTransition as lXb } from "./react-runtime/react/esm-index-production.js";
gWs(), JWi();
import { jsx as cXb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function bwx(t) {
  return t instanceof Error ? t : new Error(String(t));
}
async function ywx(t) {
  let e;
  try {
    e = await HGs();
  } catch {
    return {
      kind: "unloaded"
    };
  }
  const n = t.serviceFrom(e);
  try {
    const i = await n.ensure();
    return {
      kind: "confirmed",
      service: n,
      conversation: {
        harness: i.harness,
        agentId: i.agentId
      },
      look: e.mainBotLookOf(i)
    };
  } catch (i) {
    return {
      kind: "refused",
      error: bwx(i)
    };
  }
}
function uXb(t) {
  return mWs(ywx(t));
}
function dXb(t) {
  return t.kind === "confirmed" ? t.service.openTranscript(t.conversation) : void 0;
}
async function Swx(t, e) {
  const n = t.serviceFrom(await zN(HGs(), e)),
    i = t.rememberedConversation;
  i !== void 0 && n.openTranscript(i);
  const r = await zN(n.ensure(), e);
  await zN(n.openTranscript(r).initialReplay, e);
}
async function kwx(t) {
  await Promise.allSettled([t]);
}
function wwx(t) {
  const e = OJi(5),
    [, n] = _wx(Twx, 0);
  let i;
  e[0] !== t || e[1] !== n ? (i = () => {
    if (t?.status !== "pending") return;
    let s = !0;
    return t.then(() => {
      s && n();
    }, Cwx), () => {
      s = !1;
    };
  }, e[0] = t, e[1] = n, e[2] = i) : i = e[2];
  let r;
  return e[3] !== t ? (r = [t], e[3] = t, e[4] = r) : r = e[4], FJi(i, r), t?.status === "fulfilled" && t.value.kind === "confirmed" ? t.value.look : i8e;
}
function Cwx() {}
function Twx(t) {
  return t + 1;
}
function hXb(t) {
  return t?.status === "fulfilled" && dXb(t.value)?.initialReplay.status === "fulfilled";
}
function Ewx(t) {
  const e = OJi(6),
    n = aXb(null);
  let i, r;
  e[0] !== t ? (i = () => {
    t || n.current?.cancel();
  }, r = [t], e[0] = t, e[1] = i, e[2] = r) : (i = e[1], r = e[2]), FJi(i, r);
  let s, o;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (s = () => () => n.current?.dispose(!0), o = [], e[3] = s, e[4] = o) : (s = e[3], o = e[4]), FJi(s, o);
  let a;
  return e[5] === Symbol.for("react.memo_cache_sentinel") ? (a = () => (n.current?.dispose(!0), n.current = new Al(), n.current.token), e[5] = a) : a = e[5], a;
}
function Iwx(t, e, n) {
  const i = OJi(5);
  let r, s;
  i[0] !== n || i[1] !== e || i[2] !== t ? (r = () => {
    if (!(!e || n === void 0)) return () => XsE(t, n);
  }, s = [e, n, t], i[0] = n, i[1] = e, i[2] = t, i[3] = r, i[4] = s) : (r = i[3], s = i[4]), FJi(r, s);
}
function xwx(t) {
  const e = OJi(3);
  let n, i;
  e[0] !== t ? (n = () => () => QsE(t), i = [t], e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]), FJi(n, i);
}
function Awx(t) {
  const e = OJi(35),
    {
      active: n,
      children: i
    } = t,
    r = Qe(Fon);
  let s;
  e[0] !== r.rememberedConversation ? (s = () => ({
    conversation: r.rememberedConversation,
    epoch: 0
  }), e[0] = r.rememberedConversation, e[1] = s) : s = e[1];
  const [o, a] = Uau(s),
    l = _l(GZi);
  let c;
  e[2] !== n || e[3] !== l ? (c = () => l && n, e[2] = n, e[3] = l, e[4] = c) : c = e[4];
  const [u, d] = Uau(c),
    h = l && (u || n);
  h !== u && d(h);
  const [p, f] = Uau();
  n && p === void 0 ? f(() => uXb(r)) : !n && !h && p !== void 0 && f(void 0);
  const [g, _] = lXb(),
    [b, y] = lXb(),
    S = aXb(null),
    k = Ewx(n);
  let w;
  e[5] !== k || e[6] !== p || e[7] !== r ? (w = ee => {
    if (ee(), !hXb(p)) {
      const te = k();
      y(() => kwx(Swx(r, te)));
    }
  }, e[5] = k, e[6] = p, e[7] = r, e[8] = w) : w = e[8];
  const T = w,
    I = oXb(n, !1) && n || u && hXb(p);
  let A,
    P = wwx(p),
    M,
    N;
  if (I && p !== void 0) {
    const ee = sXb(p);
    if (ee.kind === "refused") M = ee.error;else if (ee.kind === "confirmed" && (A = ee.conversation, P = ee.look, aOc(A, o.conversation))) {
      let te;
      e[9] !== ee ? (te = dXb(ee), e[9] = ee, e[10] = te) : te = e[10], N = te;
    }
  }
  const O = oXb(N);
  O !== void 0 && sXb(O.initialReplay), A !== void 0 && !aOc(A, o.conversation) && a({
    conversation: A,
    epoch: o.conversation === void 0 ? o.epoch : o.epoch + 1
  }), Iwx(r, n || u, o.conversation), xwx(r);
  let U;
  e[11] !== r ? (U = async () => {
    await ZsE(r), _(() => f(uXb(r)));
  }, e[11] = r, e[12] = U) : U = e[12];
  const j = U,
    $ = !b && A !== void 0,
    H = o.conversation?.agentId,
    W = o.conversation?.harness,
    z = A?.agentId;
  let K;
  e[13] !== M || e[14] !== u || e[15] !== o.epoch || e[16] !== P || e[17] !== T || e[18] !== b || e[19] !== $ || e[20] !== j || e[21] !== g || e[22] !== H || e[23] !== W || e[24] !== z ? (K = {
    agentId: H,
    harness: W,
    confirmedAgentId: z,
    look: P,
    epoch: o.epoch,
    ensureError: M,
    retrying: g,
    retry: j,
    transcriptRef: S,
    open: T,
    opening: b,
    ready: $,
    kept: u
  }, e[13] = M, e[14] = u, e[15] = o.epoch, e[16] = P, e[17] = T, e[18] = b, e[19] = $, e[20] = j, e[21] = g, e[22] = H, e[23] = W, e[24] = z, e[25] = K) : K = e[25];
  const G = K,
    Y = u || n;
  let Q;
  e[26] !== n || e[27] !== i || e[28] !== j || e[29] !== g || e[30] !== Y ? (Q = cXb(CGI, {
    kept: Y,
    retry: j,
    retrying: g,
    visible: n,
    children: i
  }), e[26] = n, e[27] = i, e[28] = j, e[29] = g, e[30] = Y, e[31] = Q) : Q = e[31];
  let X;
  return e[32] !== Q || e[33] !== G ? (X = cXb(trn, {
    value: G,
    children: Q
  }), e[32] = Q, e[33] = G, e[34] = X) : X = e[34], X;
}
import { jsx as K8e, Fragment as Rwx, jsxs as pXb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Pwx(t) {
  const e = Aou(31),
    {
      agentPanel: n,
      focusedRef: i,
      fullscreenDraftAgentId: r,
      resolvedAgentReference: s,
      sidebarEditorPanelType: o,
      windowWorkspace: a
    } = t,
    l = JS(),
    c = WM(l, Dwx),
    [u, d] = WM(l, Mwx),
    h = pre(),
    p = `${o}:${s?.stableId ?? ""}`;
  let f;
  e[0] !== c || e[1] !== h || e[2] !== u || e[3] !== p ? (f = {
    enabled: h,
    visible: c,
    surface: p,
    historyLanding: u
  }, e[0] = c, e[1] = h, e[2] = u, e[3] = p, e[4] = f) : f = e[4];
  const g = Qhx(f);
  let _;
  e[5] !== s || e[6] !== o ? (_ = {
    resolvedAgentReference: s,
    sidebarEditorPanelType: o
  }, e[5] = s, e[6] = o, e[7] = _) : _ = e[7];
  let b;
  e[8] !== c || e[9] !== d || e[10] !== g.closing ? (b = {
    visible: c,
    closing: g.closing,
    landingHidesEditorPanel: d
  }, e[8] = c, e[9] = d, e[10] = g.closing, e[11] = b) : b = e[11];
  const {
      scope: y,
      held: S
    } = Jhx(_, b),
    k = cre();
  let w;
  e[12] !== k ? (w = O => k.getAgent(O), e[12] = k, e[13] = w) : w = e[13];
  const T = w;
  let I;
  e[14] !== T || e[15] !== s || e[16] !== y.resolvedAgentReference ? (I = {
    held: y.resolvedAgentReference,
    selected: s,
    acquire: T
  }, e[14] = T, e[15] = s, e[16] = y.resolvedAgentReference, e[17] = I) : I = e[17];
  const A = epx(I);
  if (!c && !g.closing) return null;
  let P;
  e[18] !== i || e[19] !== y.sidebarEditorPanelType || e[20] !== S || e[21] !== A || e[22] !== a ? (P = K8e(Sgx, {
    focusedRef: i,
    resolvedAgentReference: A,
    scopeHeld: S,
    sidebarEditorPanelType: y.sidebarEditorPanelType,
    windowWorkspace: a
  }), e[18] = i, e[19] = y.sidebarEditorPanelType, e[20] = S, e[21] = A, e[22] = a, e[23] = P) : P = e[23];
  let M;
  e[24] !== g || e[25] !== P ? (M = K8e(Xhx, {
    value: g,
    children: P
  }), e[24] = g, e[25] = P, e[26] = M) : M = e[26];
  let N;
  return e[27] !== n || e[28] !== r || e[29] !== M ? (N = K8e(XKT, {
    agentId: r,
    panel: n,
    children: M
  }), e[27] = n, e[28] = r, e[29] = M, e[30] = N) : N = e[30], N;
}
function Mwx(t) {
  return [t.historyLanding, t.historyLandingHidesEditorPanel];
}
function Dwx(t) {
  return t.editorPanelVisible;
}
function Nwx(t, e) {
  const n = t.firstElementChild,
    i = n instanceof HTMLElement ? n.offsetParent : null;
  if (!(n instanceof HTMLElement) || !(i instanceof HTMLElement)) return;
  const r = n.getBoundingClientRect(),
    s = i.getBoundingClientRect(),
    o = e && parseFloat(getComputedStyle(n).translate) || 0;
  return {
    left: r.left - o - s.left - i.clientLeft,
    top: r.top - s.top - i.clientTop,
    width: r.width,
    height: r.height
  };
}
function Lwx(t, e, n) {
  if (e === void 0) {
    t.style.display = "none", n.onCancel(() => t.style.removeProperty("display"));
    return;
  }
  t.style.left = `${e.left}px`, t.style.top = `${e.top}px`, t.style.width = `${e.width}px`, t.style.height = `${e.height}px`;
  const i = t.parentElement,
    r = () => {
      t.style.setProperty("visibility", "hidden"), t.style.setProperty("opacity", "0");
    };
  i?.addEventListener(Nou, r);
  const s = setTimeout(r, Sin * 5);
  n.onCancel(() => {
    i?.removeEventListener(Nou, r), clearTimeout(s), t.style.removeProperty("visibility"), t.style.removeProperty("opacity"), t.style.removeProperty("left"), t.style.removeProperty("top"), t.style.removeProperty("width"), t.style.removeProperty("height");
  });
}
function Owx(t) {
  const e = Aou(28),
    {
      agentPanel: n,
      visible: i,
      keepMounted: r
    } = t,
    s = JS(),
    o = Ldt(),
    a = vhx(null);
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = () => a.current?.inert === !0, e[0] = l) : l = e[0];
  const u = rXv(l),
    [d, h] = hVb(i);
  if (i && !d && h(!0), !d && !r) return null;
  let p;
  e[1] !== i ? (p = [i], e[1] = i, e[2] = p) : p = e[2];
  const f = p,
    g = !i || void 0,
    _ = !i;
  let b;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    0: {
      className: "glass-jp7ctv"
    },
    1: {
      className: "glass-10l6tqk glass-78zum5 glass-c8icb0"
    }
  }, e[3] = b) : b = e[3];
  const y = b[!i << 0],
    S = !i;
  let k;
  e[4] !== n || e[5] !== u ? (k = K8e(O7i, {
    value: u,
    children: n
  }), e[4] = n, e[5] = u, e[6] = k) : k = e[6];
  let w;
  e[7] !== S || e[8] !== k ? (w = K8e(TYe.Provider, {
    value: S,
    children: k
  }), e[7] = S, e[8] = k, e[9] = w) : w = e[9];
  let T;
  e[10] !== g || e[11] !== _ || e[12] !== y || e[13] !== w ? (T = K8e("div", {
    ref: a,
    "data-agent-panel-slot": "",
    "aria-hidden": g,
    inert: _,
    ...y,
    children: w
  }), e[10] = g, e[11] = _, e[12] = y, e[13] = w, e[14] = T) : T = e[14];
  let I;
  e[15] !== s || e[16] !== o || e[17] !== i ? (I = N => {
    const [O] = N,
      U = a.current;
    return O && !i && U && s.getSnapshot().editorPanelFullscreen ? Nwx(U, o) : void 0;
  }, e[15] = s, e[16] = o, e[17] = i, e[18] = I) : I = e[18];
  let A;
  e[19] !== i ? (A = (N, O) => {
    const U = a.current;
    !i && U && Lwx(U, N, O);
  }, e[19] = i, e[20] = A) : A = e[20];
  let P;
  e[21] !== I || e[22] !== A || e[23] !== f ? (P = K8e(Kjs, {
    watch: f,
    snapshot: I,
    play: A
  }), e[21] = I, e[22] = A, e[23] = f, e[24] = P) : P = e[24];
  let M;
  return e[25] !== T || e[26] !== P ? (M = pXb(Rwx, {
    children: [T, P]
  }), e[25] = T, e[26] = P, e[27] = M) : M = e[27], M;
}
function Fwx(t) {
  const e = Aou(29),
    {
      agentPanel: n,
      editorPanelFullscreen: i,
      editorPanelFocusedRef: r,
      fullscreenDraftAgentId: s,
      resolvedAgentReference: o,
      sidebar: a,
      sidebarEditorPanelType: l,
      windowWorkspace: c
    } = t,
    u = _dx(),
    d = Qe(Jp),
    h = JS(),
    p = WM(h, Bwx),
    f = pre(),
    [g, _] = hVb(!1);
  if (!u) return null;
  let b;
  e[0] !== i || e[1] !== p || e[2] !== s || e[3] !== d || e[4] !== a.activeSidebarAction || e[5] !== a.selectedAgentId ? (b = kOI({
    editorPanelFullscreen: i,
    editorPanelFullscreenAgentId: p,
    fullscreenDraftAgentId: s,
    activeSidebarAction: a.activeSidebarAction,
    selectedAgentId: a.selectedAgentId,
    skipPersistAdopt: Pon(d)
  }), e[0] = i, e[1] = p, e[2] = s, e[3] = d, e[4] = a.activeSidebarAction, e[5] = a.selectedAgentId, e[6] = b) : b = e[6];
  const y = b,
    S = !y && (!f || s !== void 0);
  f && !g && (y || S) && _(!0);
  let k = null;
  if (!f) k = y ? n : null;else if (!S) {
    let M;
    e[7] !== n || e[8] !== g || e[9] !== y ? (M = K8e(Owx, {
      agentPanel: n,
      keepMounted: g,
      visible: y
    }), e[7] = n, e[8] = g, e[9] = y, e[10] = M) : M = e[10], k = M;
  }
  const w = a.activeSidebarAction === "main-bot";
  let T;
  e[11] !== a ? (T = K8e(gwx, {
    ...a
  }), e[11] = a, e[12] = T) : T = e[12];
  let I;
  e[13] !== n || e[14] !== S || e[15] !== r || e[16] !== s || e[17] !== o || e[18] !== a.activeSidebarAction || e[19] !== l || e[20] !== c ? (I = wOI({
    activeSidebarAction: a.activeSidebarAction,
    sidebarEditorPanelType: l
  }) ? K8e(Pwx, {
    agentPanel: S ? n : null,
    focusedRef: r,
    fullscreenDraftAgentId: s,
    resolvedAgentReference: o,
    sidebarEditorPanelType: l,
    windowWorkspace: c
  }) : null, e[13] = n, e[14] = S, e[15] = r, e[16] = s, e[17] = o, e[18] = a.activeSidebarAction, e[19] = l, e[20] = c, e[21] = I) : I = e[21];
  let A;
  e[22] !== k || e[23] !== T || e[24] !== I ? (A = pXb(AqI, {
    children: [T, k, I]
  }), e[22] = k, e[23] = T, e[24] = I, e[25] = A) : A = e[25];
  let P;
  return e[26] !== w || e[27] !== A ? (P = K8e(Awx, {
    active: w,
    children: A
  }), e[26] = w, e[27] = A, e[28] = P) : P = e[28], P;
}
function Bwx(t) {
  return t.editorPanelFullscreenAgentId;
}
DWl(), X$(), wIs(), E();
import { createElement as Uwx } from "./react-runtime/react/esm-index-production.js";
var jwx = null;
function $wx(t) {
  const e = jwx;
  return e ? Uwx(e, t) : null;
}
Av(), CL(), _Yv(), k1(), bYe(), WA(), pu(), IL(), Tce(), uee(), E(), Rt(), Ve(), KKl(), wvs(), fTl(), MP(), vTl(), xCs(), ul(), gv(), YGs();
import { c as Hwx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Wwx } from "./react-runtime/react/esm-index-production.js";
bTl(), E(), Rt(), nf(), zd(), gdt(), X$(), o6(), k1(), pu(), vKe();
import { c as van } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), ba(), Ri(), u2(), Lt(), j4(), gdt(), Ntn(), q__();
import { c as Gwx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as jau } from "./react-runtime/react/esm-index-production.js";
E();
function qwx(t) {
  if (!t) return "default";
  const e = t.toLowerCase().replace(/_/g, "-");
  return e === "pseudo" ? "default" : e === "ja" || e.startsWith("ja-") ? "ja" : e === "ko" || e.startsWith("ko-") ? "ko" : e === "zh-tw" || e === "zh-hk" || e === "zh-mo" || e.includes("hant") ? "zh-Hant" : e === "zh-cn" || e === "zh-sg" || e.startsWith("zh-hans") || e === "zh" || e.startsWith("zh-") ? "zh-Hans" : "default";
}
function zwx(t, e) {
  switch (t) {
    case "mac":
      switch (e) {
        case "default":
          return "-apple-system, BlinkMacSystemFont, sans-serif";
        case "zh-Hans":
          return '-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", sans-serif';
        case "zh-Hant":
          return '-apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
        case "ja":
          return '-apple-system, BlinkMacSystemFont, "Hiragino Kaku Gothic Pro", sans-serif';
        case "ko":
          return '-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Nanum Gothic", "AppleGothic", sans-serif';
        default:
          return e;
      }
    case "windows":
      switch (e) {
        case "default":
          return '"Segoe WPC", "Segoe UI", sans-serif';
        case "zh-Hans":
          return '"Segoe WPC", "Segoe UI", "Microsoft YaHei", sans-serif';
        case "zh-Hant":
          return '"Segoe WPC", "Segoe UI", "Microsoft Jhenghei", sans-serif';
        case "ja":
          return '"Segoe WPC", "Segoe UI", "Yu Gothic UI", "Meiryo UI", sans-serif';
        case "ko":
          return '"Segoe WPC", "Segoe UI", "Malgun Gothic", "Dotom", sans-serif';
        default:
          return e;
      }
    case "linux":
      switch (e) {
        case "default":
          return 'system-ui, "Ubuntu", "Droid Sans", sans-serif';
        case "zh-Hans":
          return 'system-ui, "Ubuntu", "Droid Sans", "Source Han Sans SC", "Source Han Sans CN", "Source Han Sans", sans-serif';
        case "zh-Hant":
          return 'system-ui, "Ubuntu", "Droid Sans", "Source Han Sans TC", "Source Han Sans TW", "Source Han Sans", sans-serif';
        case "ja":
          return 'system-ui, "Ubuntu", "Droid Sans", "Source Han Sans J", "Source Han Sans JP", "Source Han Sans", sans-serif';
        case "ko":
          return 'system-ui, "Ubuntu", "Droid Sans", "Source Han Sans K", "Source Han Sans JR", "Source Han Sans", "UnDotum", "FBaekmuk Gulim", sans-serif';
        default:
          return e;
      }
    default:
      return t;
  }
}
function Vwx(t) {
  const e = zwx(t.platform, qwx(t.nlsLanguage)),
    n = t.uiFontFamily?.trim();
  return n ? `${n}, ${e}` : e;
}
kDe(), Yn();
var Kwx = 3,
  Ywx = {
    "--cursor-font-weight-normal": "418",
    "--cursor-font-weight-medium": "500",
    "--cursor-font-weight-semibold": "600"
  };
function mXb(t) {
  const e = Gwx(34),
    n = Qe(WYe);
  let i;
  e[0] !== n ? (i = P => {
    const M = n.onDidChange(P);
    return () => M.dispose();
  }, e[0] = n, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] !== n ? (s = () => n.getZoomFactor(), e[2] = n, e[3] = s) : s = e[3];
  const o = jau(r, s);
  let a;
  e[4] !== n ? (a = () => n.getFontFamily({
    type: "normal"
  }) ?? "", e[4] = n, e[5] = a) : a = e[5];
  const l = jau(r, a);
  let c;
  e[6] !== n ? (c = () => n.getFontFamily({
    type: "code"
  }) ?? "", e[6] = n, e[7] = c) : c = e[7];
  const u = jau(r, c),
    d = Pme(Efn) === !0,
    h = !t && vr ? `${Math.max(0, Uil(o) + Kwx)}px` : "0px",
    p = Msc ? `calc(${s5v}px / var(--zoom-factor, 1))` : "0px";
  let f, g, _, b, y, S, k, w;
  if (e[8] !== u || e[9] !== d || e[10] !== h || e[11] !== l || e[12] !== o) {
    const P = fei(),
      M = l.trim() || void 0;
    let N;
    e[21] !== u ? (N = u.trim() || void 0, e[21] = u, e[22] = N) : N = e[22], f = N, w = vr && M === void 0 && d, g = h, _ = h, b = p, y = String(o), S = G__, k = Vwx({
      platform: Y9i,
      nlsLanguage: P,
      uiFontFamily: M
    }), e[8] = u, e[9] = d, e[10] = h, e[11] = l, e[12] = o, e[13] = f, e[14] = g, e[15] = _, e[16] = b, e[17] = y, e[18] = S, e[19] = k, e[20] = w;
  } else f = e[13], g = e[14], _ = e[15], b = e[16], y = e[17], S = e[18], k = e[19], w = e[20];
  const T = f ? `${f}, ${W3.fontFamily}` : W3.fontFamily;
  let I;
  e[23] !== w ? (I = w ? Ywx : {}, e[23] = w, e[24] = I) : I = e[24];
  let A;
  return e[25] !== T || e[26] !== I || e[27] !== g || e[28] !== _ || e[29] !== b || e[30] !== y || e[31] !== S || e[32] !== k ? (A = {
    "--glass-traffic-lights-spacer-width": g,
    "--ui-sidebar-traffic-lights-spacer-width": _,
    "--glass-in-app-menu-bar-height": b,
    "--zoom-factor": y,
    ...S,
    "--cursor-font-family-sans": k,
    "--cursor-font-family-mono": T,
    ...I
  }, e[25] = T, e[26] = I, e[27] = g, e[28] = _, e[29] = b, e[30] = y, e[31] = S, e[32] = k, e[33] = A) : A = e[33], A;
}
kd(), Yn(), O7s(), r6(), iBn(), nX_(), Jbe(), krn(), k$i(), cTc(), E();
import { c as Xwx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as Qwx, useState as fXb } from "./react-runtime/react/esm-index-production.js";
bT();
import { jsx as gXb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Zwx(t) {
  const e = Xwx(16),
    {
      draftAgent: n,
      onAgentCreated: i
    } = t,
    r = Qwx(!1),
    [s, o] = fXb(!1),
    [a, l] = fXb(),
    c = n.header.id;
  let u;
  e[0] !== c || e[1] !== i ? (u = P => {
    P !== void 0 && P !== c && i(P);
  }, e[0] = c, e[1] = i, e[2] = u) : u = e[2];
  const d = u;
  let h;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (h = P => {
    l(mN(P)), o(!1);
  }, e[3] = h) : h = e[3];
  const p = h;
  let f;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (f = () => {
    l(void 0);
  }, e[4] = f) : f = e[4];
  const g = f;
  let _;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    onProjectSelected: p,
    errorLogTag: "GlassChatPopout"
  }, e[5] = _) : _ = e[5];
  const {
      handleCloneRepo: b,
      handleConnectSsh: y,
      handleConnectWsl: S,
      handleOpenFolder: k,
      handleOpenWorkspace: w,
      isWslConnectAvailable: T
    } = qVb(_),
    I = T ? S : void 0;
  let A;
  return e[6] !== n || e[7] !== a || e[8] !== b || e[9] !== y || e[10] !== k || e[11] !== w || e[12] !== d || e[13] !== s || e[14] !== I ? (A = gXb("div", {
    className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j",
    children: gXb(Uru, {
      draftAgent: n,
      editorPanelFocusedRef: r,
      externalTarget: a,
      onCloneRepo: b,
      onConnectSsh: y,
      onConnectWsl: I,
      onExternalTargetConsumed: g,
      onOpenFolder: k,
      onOpenWorkspace: w,
      onProjectSelectorOpenChange: o,
      onSelectAgent: d,
      projectSelectorOpen: s
    })
  }), e[6] = n, e[7] = a, e[8] = b, e[9] = y, e[10] = k, e[11] = w, e[12] = d, e[13] = s, e[14] = I, e[15] = A) : A = e[15], A;
}
E();
var JHn = {
  root: {
    kVAEAm: "glass-10l6tqk",
    k87sOh: "glass-13vifvy",
    kCIrl2: "glass-3m8u43",
    krVfgx: "glass-1ey2m1c",
    kbCHJM: "glass-u96u03",
    k1xSpc: "glass-78zum5",
    kXwgrk: "glass-dt5ytf",
    kzqmXN: "glass-h8yej3",
    kZKoxP: "glass-5yr21d",
    k3XXqK: "glass-1t137rt",
    $$css: !0
  },
  agentPanel: {
    kVAEAm: "glass-1n2onr6",
    k1xSpc: "glass-78zum5",
    kXwgrk: "glass-dt5ytf",
    kzqmXN: "glass-h8yej3",
    kZKoxP: "glass-5yr21d",
    kAzted: "glass-2lwn1j",
    kXHlph: "glass-6ikm8r",
    kORKVm: "glass-10wlt62",
    kjBf7l: "glass-9trju8",
    k3XXqK: "glass-1t137rt glass-815t2r",
    kMeerF: "glass-1jrff4x",
    kInvED: "glass-12iqurn",
    kWkggS: "glass-7jvje7",
    $$css: !0
  },
  conversation: {
    k1xSpc: "glass-78zum5",
    kXwgrk: "glass-dt5ytf",
    kzQI83: "glass-1iyjqo2",
    kmuXW: "glass-s83m0k",
    kCS8Yb: "glass-1t1x2f9",
    kAzted: "glass-2lwn1j",
    $$css: !0
  },
  header: {
    k1xSpc: "glass-78zum5",
    kmuXW: "glass-2lah0s",
    kGNEyG: "glass-6s0dn4",
    k7Eaqz: "glass-euugli",
    kZKoxP: "glass-1amy1kp",
    $$css: !0
  },
  title: {
    kzQI83: "glass-1iyjqo2",
    kmuXW: "glass-s83m0k",
    kCS8Yb: "glass-1t1x2f9",
    k7Eaqz: "glass-euugli",
    kpe85a: "glass-1yxiud8",
    kE3dHu: "glass-yab65l",
    $$css: !0
  }
};
E(), Ve(), ul(), Yn();
import { c as vXb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Jwx, useRef as eCx, useSyncExternalStore as tCx } from "./react-runtime/react/esm-index-production.js";
var nCx = {
  removed: 0,
  unlisted: 1,
  listed: 2
};
function iCx(t) {
  const e = vXb(7),
    n = Qe(oa);
  let i;
  e[0] !== n || e[1] !== t.isArchived ? (i = a => {
    const l = new Pt();
    return l.add(n.agents.onChange(a)), l.add(n.onDidChangeCloudSubagentHeaderIdentity(a)), l.add(n.onDidArchiveAgent(a)), l.add(t.isArchived.onChange(a)), () => l.dispose();
  }, e[0] = n, e[1] = t.isArchived, e[2] = i) : i = e[2];
  const r = i;
  let s;
  e[3] !== n || e[4] !== t.id || e[5] !== t.isArchived.value ? (s = () => {
    const a = n.getAgentHeader(t.id);
    return a === void 0 || a.isArchived.value || t.isArchived.value ? "removed" : n.agents.value.some(l => l.id === t.id) ? "listed" : "unlisted";
  }, e[3] = n, e[4] = t.id, e[5] = t.isArchived.value, e[6] = s) : s = e[6];
  const o = s;
  return tCx(r, o, o);
}
function _Xb(t) {
  const e = vXb(5),
    n = Qe(z1e),
    i = iCx(t),
    r = eCx(void 0);
  let s, o;
  e[0] !== n || e[1] !== t.id || e[2] !== i ? (s = () => {
    const a = nCx[i],
      l = r.current;
    l?.agentId === t.id && a < l.rank ? n.closeChatPopout(t.id) : (l?.agentId !== t.id || a > l.rank) && (r.current = {
      agentId: t.id,
      rank: a
    });
  }, o = [i, t.id, n], e[0] = n, e[1] = t.id, e[2] = i, e[3] = s, e[4] = o) : (s = e[3], o = e[4]), Jwx(s, o);
}
mee();
import { jsx as XU, jsxs as eno } from "./react-runtime/react/esm-jsx-runtime-production.js";
function rCx(t) {
  const e = van(5),
    {
      message: n,
      onClose: i
    } = t;
  let r;
  e[0] !== i ? (r = {
    label: "Close Window",
    onClick: i
  }, e[0] = i, e[1] = r) : r = e[1];
  let s;
  return e[2] !== n || e[3] !== r ? (s = XU(yp, {
    body: n,
    cta: r
  }), e[2] = n, e[3] = r, e[4] = s) : s = e[4], s;
}
function tno(t) {
  const e = van(30),
    {
      auxiliaryWindow: n,
      children: i
    } = t,
    r = ure(),
    s = jac(),
    o = _l("glass_focus_outline"),
    a = L7s(n.window),
    l = mXb(a);
  let c, u, d, h, p, f, g, _, b;
  if (e[0] !== s || e[1] !== o || e[2] !== a || e[3] !== l) {
    const T = Ma(JHn.agentPanel);
    e[13] === Symbol.for("react.memo_cache_sentinel") ? (d = Ma(JHn.root), e[13] = d) : d = e[13], h = s, p = "root", f = o || void 0, g = a ? "true" : void 0, _ = Y9i, b = l, c = T, u = pi("agent-panel", T.className), e[0] = s, e[1] = o, e[2] = a, e[3] = l, e[4] = c, e[5] = u, e[6] = d, e[7] = h, e[8] = p, e[9] = f, e[10] = g, e[11] = _, e[12] = b;
  } else c = e[4], u = e[5], d = e[6], h = e[7], p = e[8], f = e[9], g = e[10], _ = e[11], b = e[12];
  let y;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (y = nBn("chat"), e[14] = y) : y = e[14];
  let S;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (S = XU(S$i, {}), e[15] = S) : S = e[15];
  let k;
  e[16] !== i || e[17] !== c || e[18] !== u || e[19] !== r ? (k = eno("div", {
    ...c,
    className: u,
    "data-component": "agent-panel",
    "data-glass-chat-popout": "true",
    ...y,
    "data-perf-surface": "chat-popout",
    "data-theme": r,
    children: [S, i]
  }), e[16] = i, e[17] = c, e[18] = u, e[19] = r, e[20] = k) : k = e[20];
  let w;
  return e[21] !== k || e[22] !== d || e[23] !== h || e[24] !== p || e[25] !== f || e[26] !== g || e[27] !== _ || e[28] !== b ? (w = XU("div", {
    ...d,
    "data-color-bucket": h,
    "data-component": p,
    "data-focus-ring": f,
    "data-fullscreen": g,
    "data-system": _,
    style: b,
    children: k
  }), e[21] = k, e[22] = d, e[23] = h, e[24] = p, e[25] = f, e[26] = g, e[27] = _, e[28] = b, e[29] = w) : w = e[29], w;
}
function bXb() {
  const t = van(2),
    e = YAt();
  let n;
  return t[0] !== e ? (n = i => XU(ceo, {
    boundaryName: "GlassChatPopoutRoot",
    componentStack: i.componentStack,
    error: i.error,
    onCopyErrorText: e,
    reset: i.reset
  }), t[0] = e, t[1] = n) : n = t[1], n;
}
var sCx = {
  afterTab: XU(sru, {})
};
function yXb(t) {
  const e = van(12),
    {
      agentReference: n,
      auxiliaryWindow: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = Ma(JHn.header), e[0] = r) : r = e[0];
  let s;
  e[1] !== i.window ? (s = XU(Srn, {
    targetWindow: i.window,
    widthPx: n3s
  }), e[1] = i.window, e[2] = s) : s = e[2];
  let o;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (o = Ma(JHn.title), e[3] = o) : o = e[3];
  let a;
  e[4] !== n ? (a = XU("div", {
    ...o,
    children: XU(fru, {
      activeAgentReference: n,
      chrome: sCx,
      header: n.header,
      isActive: !0
    })
  }), e[4] = n, e[5] = a) : a = e[5];
  let l;
  e[6] !== i.window ? (l = XU(lTc, {
    targetWindow: i.window
  }), e[6] = i.window, e[7] = l) : l = e[7];
  let c;
  return e[8] !== s || e[9] !== a || e[10] !== l ? (c = eno("div", {
    ...r,
    children: [s, a, l]
  }), e[8] = s, e[9] = a, e[10] = l, e[11] = c) : c = e[11], c;
}
function oCx(t) {
  const e = van(16),
    {
      agentReference: n,
      auxiliaryWindow: i,
      onAgentCreated: r
    } = t;
  _Xb(n.header);
  const s = bXb();
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = Ma(JHn.conversation), e[0] = o) : o = e[0];
  let a;
  e[1] !== n || e[2] !== i ? (a = XU(yXb, {
    agentReference: n,
    auxiliaryWindow: i
  }), e[1] = n, e[2] = i, e[3] = a) : a = e[3];
  let l;
  e[4] !== n || e[5] !== r ? (l = XU(Zwx, {
    draftAgent: n,
    onAgentCreated: r
  }), e[4] = n, e[5] = r, e[6] = l) : l = e[6];
  let c;
  e[7] !== a || e[8] !== l ? (c = eno("div", {
    ...o,
    children: [a, l]
  }), e[7] = a, e[8] = l, e[9] = c) : c = e[9];
  let u;
  e[10] !== i || e[11] !== c ? (u = XU(tno, {
    auxiliaryWindow: i,
    children: c
  }), e[10] = i, e[11] = c, e[12] = u) : u = e[12];
  let d;
  return e[13] !== s || e[14] !== u ? (d = XU(UJ, {
    boundaryName: "GlassChatPopoutRoot",
    fallback: s,
    children: u
  }), e[13] = s, e[14] = u, e[15] = d) : d = e[15], d;
}
function aCx(t) {
  const e = van(21),
    {
      agentReference: n,
      auxiliaryWindow: i
    } = t,
    {
      workspace: r
    } = ox(),
    s = s6(n, Oc.Composer) ?? r,
    o = Qe(z1e);
  _Xb(n.header);
  let a;
  e[0] !== o ? (a = y => {
    o.retargetChatPopout(y.oldAgentId, y.newAgentId);
  }, e[0] = o, e[1] = a) : a = e[1], du("migrationHandoffRequested", a);
  let c;
  e[2] !== o ? (c = y => {
    o.retargetChatPopout(y.failedAgentId, y.restoredAgentId);
  }, e[2] = o, e[3] = c) : c = e[3], du("migrationRollbackRequested", c);
  const d = bXb();
  let h;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (h = Ma(JHn.conversation), e[4] = h) : h = e[4];
  let p;
  e[5] !== n || e[6] !== i ? (p = XU(yXb, {
    agentReference: n,
    auxiliaryWindow: i
  }), e[5] = n, e[6] = i, e[7] = p) : p = e[7];
  let f;
  e[8] !== n || e[9] !== s || e[10] !== i.window ? (f = XU(eX_, {
    agentReference: n,
    agentWorkspace: s,
    focusPromptOnMount: !0,
    followupSource: "popout",
    isActiveSurface: !0,
    showUsageStatusBar: !0,
    streamUiTelemetryHost: "popout",
    targetWindow: i.window
  }), e[8] = n, e[9] = s, e[10] = i.window, e[11] = f) : f = e[11];
  let g;
  e[12] !== p || e[13] !== f ? (g = eno("div", {
    ...h,
    children: [p, f]
  }), e[12] = p, e[13] = f, e[14] = g) : g = e[14];
  let _;
  e[15] !== i || e[16] !== g ? (_ = XU(tno, {
    auxiliaryWindow: i,
    children: g
  }), e[15] = i, e[16] = g, e[17] = _) : _ = e[17];
  let b;
  return e[18] !== d || e[19] !== _ ? (b = XU(UJ, {
    boundaryName: "GlassChatPopoutRoot",
    fallback: d,
    children: _
  }), e[18] = d, e[19] = _, e[20] = b) : b = e[20], b;
}
function lCx(t) {
  const e = van(21),
    {
      agentIdReactive: n,
      auxiliaryWindow: i
    } = t,
    r = zu(n),
    s = Qe(z1e),
    o = tq(r);
  let a;
  e[0] !== r || e[1] !== s ? (a = () => {
    s.closeChatPopout(r);
  }, e[0] = r, e[1] = s, e[2] = a) : a = e[2];
  const l = a;
  let c;
  e[3] !== n.value || e[4] !== s ? (c = h => {
    s.retargetChatPopout(n.value, h);
  }, e[3] = n.value, e[4] = s, e[5] = c) : c = e[5];
  const u = c;
  if (o.kind === "loading") {
    let h;
    e[6] === Symbol.for("react.memo_cache_sentinel") ? (h = XU(iJ, {
      label: "Loading chat"
    }), e[6] = h) : h = e[6];
    let p;
    return e[7] !== i ? (p = XU(tno, {
      auxiliaryWindow: i,
      children: h
    }), e[7] = i, e[8] = p) : p = e[8], p;
  }
  if (o.kind === "error") {
    let h;
    e[9] !== l ? (h = XU(rCx, {
      message: "This chat could not be loaded",
      onClose: l
    }), e[9] = l, e[10] = h) : h = e[10];
    let p;
    return e[11] !== i || e[12] !== h ? (p = XU(tno, {
      auxiliaryWindow: i,
      children: h
    }), e[11] = i, e[12] = h, e[13] = p) : p = e[13], p;
  }
  if (o.agentReference.header.source === "draft") {
    let h;
    return e[14] !== i || e[15] !== u || e[16] !== o.agentReference ? (h = XU(oCx, {
      agentReference: o.agentReference,
      auxiliaryWindow: i,
      onAgentCreated: u
    }), e[14] = i, e[15] = u, e[16] = o.agentReference, e[17] = h) : h = e[17], h;
  }
  let d;
  return e[18] !== i || e[19] !== o.agentReference ? (d = XU(aCx, {
    agentReference: o.agentReference,
    auxiliaryWindow: i
  }), e[18] = i, e[19] = o.agentReference, e[20] = d) : d = e[20], d;
}
fK(), Ugc(), DWl(), X$(), wIs(), E(), Yn(), Ntn();
import { c as cCx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as uCx } from "./react-runtime/react/esm-index-production.js";
function dCx(t) {
  const e = cCx(4),
    {
      targetWindow: n
    } = t,
    i = Qe(WYe);
  let r, s;
  return e[0] !== i || e[1] !== n ? (r = () => {
    const o = i.registerWindow(n);
    return () => o.dispose();
  }, s = [i, n], e[0] = i, e[1] = n, e[2] = r, e[3] = s) : (r = e[2], s = e[3]), uCx(r, s), null;
}
E(), Un(), kt(), YDe();