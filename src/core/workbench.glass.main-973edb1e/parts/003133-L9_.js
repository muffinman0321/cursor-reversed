function L9_(t, e) {
  t.setPendingSlashCommand({
    command: {
      id: "canvas",
      name: "canvas",
      type: "skill",
      content: ""
    },
    ...(e?.replaceExistingContent ? {
      replaceExistingContent: !0
    } : {}),
    ...(e?.trailingText ? {
      trailingText: e.trailingText
    } : {}),
    ...(e?.targetComposerId ? {
      targetComposerId: e.targetComposerId
    } : {})
  });
}
var O9_,
  QTT = L({
    "request-new-canvas.js"() {
      "use strict";

      E(), O9_ = "Make me a canvas that ";
    }
  });
function ZTT(t, e) {
  const n = t.getTab(e);
  if (n?.kind !== Ot.Canvas) return;
  const i = e.title?.trim() || void 0;
  n.props.cloudCanvasTitle !== i && t.replace({
    groupId: e.groupId,
    tabId: e.tabId,
    kind: Ot.Canvas,
    props: {
      ...n.props,
      cloudCanvasTitle: i
    }
  });
  const r = i ?? "Canvas";
  n.label !== r && t.setLabel({
    ...e,
    label: r
  });
}
var JTT = L({
  "sync-cloud-canvas-tab-title.js"() {
    "use strict";

    E(), l_();
  }
});
import { c as eET } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as tET } from "./react-runtime/react/esm-index-production.js";
function F9_(t) {
  const e = eET(8),
    {
      agentId: n,
      canvasService: i,
      enabled: r,
      sourceDirectory: s
    } = t;
  let o;
  e: {
    if (!r || s === void 0) {
      o = void 0;
      break e;
    }
    let h;
    e[0] !== n || e[1] !== i || e[2] !== s ? (h = i.getCloudCanvasIndex({
      ownerAgentId: n,
      sourceDirectory: s
    }), e[0] = n, e[1] = i, e[2] = s, e[3] = h) : h = e[3], o = h;
  }
  const a = o;
  let l;
  e[4] !== a ? (l = h => {
    if (a === void 0) return nET;
    const p = a.onDidChange(h);
    return () => p.dispose();
  }, e[4] = a, e[5] = l) : l = e[5];
  const c = l;
  let u;
  e[6] !== a ? (u = () => a?.getSnapshot() ?? a9e, e[6] = a, e[7] = u) : u = e[7];
  const d = u;
  return tET(c, d, d);
}
function nET() {}
var B9_ = L({
    "use-cloud-canvas-index.react.js"() {
      "use strict";

      E(), JYt();
    }
  }),
  U9_ = {};
fa(U9_, {
  CanvasTabContent: () => bET
});
import { c as QUs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as PHi, useRef as min, useState as fin, useSyncExternalStore as iET } from "./react-runtime/react/esm-index-production.js";
import { jsx as xXe, jsxs as j9_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function MHi(t) {
  return typeof t == "object" && t !== null ? t : void 0;
}
function rET(t) {
  const e = MHi(t);
  if (!e) return;
  const n = "element" in e,
    i = n ? e.element : t;
  if (!yKe(i)) return;
  const r = Array.isArray(e.multiSelectPayloads) ? e.multiSelectPayloads : void 0;
  if (!(r !== void 0 && (r.length > yut || !r.every(yKe)))) return {
    element: i,
    altKey: n && e.altKey === !0,
    isNavigation: n && e.isNavigation === !0,
    requestId: n && typeof e.requestId == "number" ? e.requestId : void 0,
    shiftKey: n && e.shiftKey === !0,
    multiSelectPayloads: r,
    appendToOverlay: n && e.appendToOverlay === !0
  };
}
function sET(t) {
  const e = MHi(t),
    n = MHi(e?.rect);
  if (!n) return null;
  const {
    top: i,
    left: r,
    width: s,
    height: o
  } = n;
  return typeof i == "number" && typeof r == "number" && typeof s == "number" && typeof o == "number" ? {
    top: i,
    left: r,
    width: s,
    height: o
  } : null;
}
function oET(t) {
  const e = QUs(53),
    {
      canvasPath: n,
      designModeShortcut: i,
      isActive: r,
      logService: s,
      analyticsService: o,
      tabPersistenceService: a
    } = t;
  let l;
  e[0] !== n ? (l = () => ({
    canvasPath: n,
    isActive: !1
  }), e[0] = n, e[1] = l) : l = e[1];
  const [c, u] = fin(l),
    [d, h] = fin(null);
  let p;
  e[2] !== d?.tabState ? (p = () => d?.tabState, e[2] = d?.tabState, e[3] = p) : p = e[3];
  const f = $M(p);
  let g;
  e[4] !== d ? (g = d ? Z4v(d) : void 0, e[4] = d, e[5] = g) : g = e[5];
  const _ = g,
    b = f?.isLoading ?? !1,
    [y, S] = fin(!1),
    k = min(null),
    w = min(0),
    T = min(hET),
    I = min(dET),
    A = min(uET),
    P = min(cET),
    M = min(lET),
    N = c.canvasPath === n && c.isActive;
  let O;
  e[6] !== y || e[7] !== N ? (O = {
    isDesignModeActive: N,
    hasError: y,
    waitsForPickerEachEntry: !1
  }, e[6] = y, e[7] = N, e[8] = O) : O = e[8];
  const U = o__(d, O),
    {
      pageDocument: j
    } = U;
  let $;
  e[9] !== n ? ($ = {
    surface: xLn.Canvas,
    canvasPath: n
  }, e[9] = n, e[10] = $) : $ = e[10];
  const H = $;
  let W;
  e[11] !== o || e[12] !== n ? (W = ue => {
    u({
      canvasPath: n,
      isActive: ue
    }), ue && o.trackEvent("glass.design_mode.entered", {
      source: "toggle",
      surface: "canvas"
    });
  }, e[11] = o, e[12] = n, e[13] = W) : W = e[13];
  const z = W;
  let K;
  e[14] !== n ? (K = () => {
    u({
      canvasPath: n,
      isActive: !1
    });
  }, e[14] = n, e[15] = K) : K = e[15];
  const G = K;
  let Y;
  e[16] !== o || e[17] !== n || e[18] !== N ? (Y = () => {
    if (!k.current) return;
    const ue = !N;
    ue && o.trackEvent("glass.design_mode.entered", {
      source: "command",
      surface: "canvas"
    }), u({
      canvasPath: n,
      isActive: ue
    });
  }, e[16] = o, e[17] = n, e[18] = N, e[19] = Y) : Y = e[19];
  const Q = Y;
  let X;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (X = (ue, pe) => {
    k.current = ue, h(ue), S(!1), ue || u(aET);
  }, e[20] = X) : X = e[20];
  const ee = X;
  let te, ie;
  e[21] !== d || e[22] !== r || e[23] !== a ? (te = () => {
    if (!d) return;
    const ue = be => {
        S(be);
      },
      pe = d.onDidFinishLoad(() => {
        ue(!1);
      }),
      me = d.onDidFailLoad(() => {
        ue(!0);
      }),
      fe = d.onIpcMessage(be => {
        const {
          channel: ge,
          args: _e
        } = be;
        if (ge === "keyboard-shortcut") MHi(_e[0])?.shortcut === "close-browser-tab" && r && a.closeActiveTab();else if (ge === "element-picked") {
          const Ee = rET(_e[0]);
          Ee && T.current(Ee);
        } else if (ge === "selection-resynced") {
          const Ee = MHi(_e[0]),
            ye = Array.isArray(Ee?.multiSelectPayloads) ? Ee.multiSelectPayloads : void 0;
          ye !== void 0 && ye.length <= yut && ye.every(yKe) && I.current(ye);
        } else if (ge === "selection-restored") {
          const Ee = MKg(_e[0]);
          Ee && P.current(Ee);
        } else ge === "element-hovered" && M.current(sET(_e[0]));
      });
    return () => {
      pe.dispose(), me.dispose(), fe.dispose();
    };
  }, ie = [d, r, a], e[21] = d, e[22] = r, e[23] = a, e[24] = te, e[25] = ie) : (te = e[24], ie = e[25]), PHi(te, ie);
  let re;
  e[26] !== s ? (re = {
    lastRunVersionRef: w,
    restoreSelectionRef: A,
    logService: s,
    logLabel: "CanvasDesignMode",
    disableUninjected: !1
  }, e[26] = s, e[27] = re) : re = e[27];
  let se;
  e[28] !== y || e[29] !== N || e[30] !== re ? (se = {
    isDesignModeActive: N,
    hasError: y,
    host: re
  }, e[28] = y, e[29] = N, e[30] = re, e[31] = se) : se = e[31], a__(d, U, se);
  let oe;
  e[32] !== d || e[33] !== i || e[34] !== z || e[35] !== N ? (oe = ue => {
    const {
      hasSession: pe,
      isLoading: me
    } = ue;
    return xXe(hg_, {
      active: N,
      disabled: !pe || me || !d,
      onActiveChange: z,
      shortcut: i
    });
  }, e[32] = d, e[33] = i, e[34] = z, e[35] = N, e[36] = oe) : oe = e[36];
  let le;
  e[37] !== y || e[38] !== d || e[39] !== _ || e[40] !== G || e[41] !== b || e[42] !== N || e[43] !== j || e[44] !== H ? (le = ue => {
    const {
      browserId: pe,
      hasSession: me
    } = ue;
    return !N || !me || !pe || !d ? null : xXe(XZv, {
      browserId: pe,
      elementHoveredRef: M,
      elementPickedRef: T,
      hasLoadError: y,
      isPageLoading: b || j.isPickerInitializing,
      managerRef: k,
      onExit: G,
      pageDocument: j,
      promptContext: H,
      restoreSelectionRef: A,
      selectionResyncedRef: I,
      selectionRestoredRef: P,
      pageScale: _
    });
  }, e[37] = y, e[38] = d, e[39] = _, e[40] = G, e[41] = b, e[42] = N, e[43] = j, e[44] = H, e[45] = le) : le = e[45];
  let ce;
  e[46] !== oe || e[47] !== le ? (ce = {
    onManagerChange: ee,
    renderToggle: oe,
    renderOverlay: le
  }, e[46] = oe, e[47] = le, e[48] = ce) : ce = e[48];
  const ae = ce;
  let de;
  return e[49] !== d || e[50] !== ae || e[51] !== Q ? (de = {
    slots: ae,
    toggleDesignMode: Q,
    canvasManager: d
  }, e[49] = d, e[50] = ae, e[51] = Q, e[52] = de) : de = e[52], de;
}
function aET(t) {
  return {
    ...t,
    isActive: !1
  };
}
function lET() {}
function cET() {}
function uET() {}
function dET() {}
function hET() {}
function pET(t, e) {
  const n = QUs(6);
  let i;
  n[0] !== t.manager || n[1] !== t.panes.tilingManager ? (i = a => {
    const l = t.manager.subscribeAll(a),
      c = t.panes.tilingManager.subscribeAll(a);
    return () => {
      l(), c();
    };
  }, n[0] = t.manager, n[1] = t.panes.tilingManager, n[2] = i) : i = n[2];
  const r = i;
  let s;
  return n[3] !== e || n[4] !== t ? (s = () => t.getActiveTabId() === e, n[3] = e, n[4] = t, n[5] = s) : s = n[5], iET(r, s);
}
function mET(t) {
  function e(n) {
    const i = t.userHome({
      preferLocal: !0
    });
    return n?.preferLocal ? i : Promise.resolve(i);
  }
  return {
    userHome: e
  };
}
function fET(t) {
  const e = QUs(224),
    {
      canvasPath: n,
      ownerAgentId: i,
      sourceAgentId: r,
      sourceResource: s,
      local: o,
      cloudCanvasTitle: a,
      previewEpoch: l
    } = t,
    {
      isActive: c,
      tabId: u,
      manager: d,
      groupId: h
    } = o$(),
    {
      workspace: p,
      resolvedAgentReference: f,
      designModeShortcut: g
    } = _f(),
    _ = sSc(),
    b = ji(p, a5),
    y = Qe(a5),
    S = Qe($C),
    k = Qe(QS),
    w = Qe(Xb),
    T = ji(p, xYe),
    I = ji(p, a_),
    A = ji(p, r9);
  let P;
  e[0] !== A ? (P = mET(A), e[0] = A, e[1] = P) : P = e[1];
  const M = P,
    N = ji(p, J_),
    O = Qe(Pr),
    U = Qe(fb),
    j = ji(p, p3e),
    $ = ji(p, iu),
    H = Qe(r0),
    W = Qe(Ece),
    z = Qe(ts),
    K = ji(p, el),
    G = Qe(Sb),
    Y = ji(p, Zr),
    Q = ji(p, Lc),
    X = ji(p, dh),
    ee = Qe(eb),
    te = Qe(fC),
    ie = JS(),
    re = WM(ie, _ET);
  let se;
  e[2] !== n ? (se = n !== void 0 ? yTe(n) : void 0, e[2] = n, e[3] = se) : se = e[3];
  const oe = se;
  let le;
  e[4] !== n ? (le = n !== void 0 ? s9e(n) : void 0, e[4] = n, e[5] = le) : le = e[5];
  const ce = le,
    ae = f.header.source === "cloud",
    de = o !== !0 && (r !== void 0 || ae),
    ue = o === !0 && ae,
    pe = oe !== void 0,
    me = ce !== void 0,
    fe = pe || me,
    be = r ?? i ?? f.header.id;
  let ge;
  e[6] !== i || e[7] !== f.header.id || e[8] !== r || e[9] !== u || e[10] !== X ? (ge = X.isTabVisibleForAgent({
    id: u,
    kind: Ot.Canvas,
    props: {
      ownerAgentId: i,
      sourceAgentId: r
    }
  }, f.header.id), e[6] = i, e[7] = f.header.id, e[8] = r, e[9] = u, e[10] = X, e[11] = ge) : ge = e[11];
  const _e = ge;
  let Ee;
  e: {
    if (s === void 0) {
      Ee = void 0;
      break e;
    }
    try {
      let Is;
      e[12] !== s ? (Is = st.parse(s), e[12] = s, e[13] = Is) : Is = e[13], Ee = Is;
    } catch {
      Ee = void 0;
    }
  }
  const ye = Ee;
  let Te;
  e[14] !== n || e[15] !== de || e[16] !== r || e[17] !== ye ? (Te = de ? ye !== void 0 ? Dc(ye) : r !== void 0 && n !== void 0 ? Dc(y4l({
    ownerAgentId: r,
    sourcePath: n
  })) : void 0 : void 0, e[14] = n, e[15] = de, e[16] = r, e[17] = ye, e[18] = Te) : Te = e[18];
  const Ce = Te,
    De = de && Ce === void 0,
    Re = De ? be : void 0,
    [Me, Fe] = fin(void 0),
    we = Me !== void 0 && Re !== void 0 && Me.key === Re ? Me.directory : void 0;
  let $e, Le;
  e[19] !== De || e[20] !== A || e[21] !== Re || e[22] !== N ? ($e = () => {
    const Is = Re;
    if (!De || Is === void 0) return;
    let Ls = !1;
    return REt(N.getWorkspace(), A).then(xa => {
      Ls || Fe({
        key: Is,
        directory: xa
      });
    }), () => {
      Ls = !0;
    };
  }, Le = [De, A, Re, N], e[19] = De, e[20] = A, e[21] = Re, e[22] = N, e[23] = $e, e[24] = Le) : ($e = e[23], Le = e[24]), PHi($e, Le);
  const qe = Ce ?? we,
    Ue = de && c && re && _e;
  let Pe;
  e[25] !== be || e[26] !== qe || e[27] !== y || e[28] !== Ue ? (Pe = {
    agentId: be,
    canvasService: y,
    enabled: Ue,
    sourceDirectory: qe
  }, e[25] = be, e[26] = qe, e[27] = y, e[28] = Ue, e[29] = Pe) : Pe = e[29];
  const Oe = F9_(Pe),
    Je = (de || fe) && c && re && _e;
  let it;
  e[30] !== y || e[31] !== Je ? (it = {
    canvasService: y,
    enabled: Je
  }, e[30] = y, e[31] = Je, e[32] = it) : it = e[32];
  const rt = gnc(it);
  let Ke;
  e: {
    if (Oe.status === "unavailable") {
      Ke = rt;
      break e;
    }
    let Is;
    e[33] !== Oe || e[34] !== rt ? (Is = TCl(Oe, rt), e[33] = Oe, e[34] = rt, e[35] = Is) : Is = e[35], Ke = Is;
  }
  const nt = Ke,
    [ze, ct] = fin(0),
    ht = pe ? oe : void 0,
    xe = l ?? 0;
  let lt;
  e[36] !== O || e[37] !== ze || e[38] !== y || e[39] !== ht || e[40] !== xe ? (lt = {
    address: ht,
    canvasService: y,
    experimentService: O,
    previewEpoch: xe,
    retryEpoch: ze
  }, e[36] = O, e[37] = ze, e[38] = y, e[39] = ht, e[40] = xe, e[41] = lt) : lt = e[41];
  const He = jPv(lt),
    Ne = pe && c && re && _e;
  let tt;
  e[42] !== y ? (tt = () => {
    y.requestUserCanvasIndexRefresh();
  }, e[42] = y, e[43] = tt) : tt = e[43];
  let ot;
  e[44] !== S || e[45] !== Ne || e[46] !== tt ? (ot = {
    hostService: S,
    enabled: Ne,
    intervalMs: 5e3,
    tick: tt
  }, e[44] = S, e[45] = Ne, e[46] = tt, e[47] = ot) : ot = e[47], CJt(ot);
  const gt = de || fe || ue ? y : b;
  let pt;
  e[48] !== n || e[49] !== Oe.entries || e[50] !== Oe.status || e[51] !== de ? (pt = !de || n === void 0 || Oe.status !== "ready" ? void 0 : Oe.entries.find(Is => xRe(Is.file.path, n))?.file, e[48] = n, e[49] = Oe.entries, e[50] = Oe.status, e[51] = de, e[52] = pt) : pt = e[52];
  const mt = pt;
  let bt;
  e: {
    if (!me || n === void 0) {
      bt = void 0;
      break e;
    }
    let Is;
    e[53] !== n || e[54] !== nt.entries || e[55] !== nt.status ? (Is = nt.status === "ready" ? nt.entries.find(pa => xRe(pa.file.path, n))?.file : void 0, e[53] = n, e[54] = nt.entries, e[55] = nt.status, e[56] = Is) : Is = e[56];
    const Ls = Is;
    if (Ls !== void 0) {
      bt = Ls;
      break e;
    }
    let xa;
    if (e[57] !== n) {
      const pa = st.file(n);
      xa = oyn(pa, {
        kind: "bundle",
        resource: js(Dc(pa), Ugs)
      }), e[57] = n, e[58] = xa;
    } else xa = e[58];
    bt = xa;
  }
  const It = bt,
    Et = He?.status === "ready" ? He.bundle.file : void 0,
    Tt = me ? It : pe ? Et : mt;
  let Gt;
  e: {
    if (!me || n === void 0) {
      Gt = void 0;
      break e;
    }
    if (rt.status === "ready") {
      let Is;
      e[59] !== n || e[60] !== rt.entries ? (Is = rt.entries.find(xa => xRe(xa.file.path, n))?.name.trim(), e[59] = n, e[60] = rt.entries, e[61] = Is) : Is = e[61];
      const Ls = Is;
      if (Ls !== void 0 && Ls.length > 0) {
        Gt = Ls;
        break e;
      }
    }
    Gt = a;
  }
  const jt = Gt;
  let Ft;
  e[62] !== a || e[63] !== me || e[64] !== pe || e[65] !== jt || e[66] !== He ? (Ft = me ? jt : pe ? He?.status === "ready" && He.bundle.title?.trim() || a : void 0, e[62] = a, e[63] = me, e[64] = pe, e[65] = jt, e[66] = He, e[67] = Ft) : Ft = e[67];
  const Wt = Ft,
    nn = me ? jt !== void 0 : He?.status === "ready",
    tn = !me && (de || pe),
    gn = me || !fe && (!de || mt !== void 0);
  let Tn, In;
  e[68] !== h || e[69] !== fe || e[70] !== nn || e[71] !== d || e[72] !== Wt || e[73] !== u ? (Tn = () => {
    !fe || !nn || ZTT(d, {
      groupId: h,
      tabId: u,
      title: Wt
    });
  }, In = [h, nn, fe, d, Wt, u], e[68] = h, e[69] = fe, e[70] = nn, e[71] = d, e[72] = Wt, e[73] = u, e[74] = Tn, e[75] = In) : (Tn = e[74], In = e[75]), PHi(Tn, In);
  let en;
  e: {
    if (!pe || oe === void 0) {
      en = void 0;
      break e;
    }
    if (He === void 0) {
      let fr;
      e[76] === Symbol.for("react.memo_cache_sentinel") ? (fr = xXe(e6, {
        ariaLabel: "Loading Canvas",
        label: "Loading Canvas"
      }), e[76] = fr) : fr = e[76], en = fr;
      break e;
    }
    if (He.status !== "error") {
      en = void 0;
      break e;
    }
    let Is;
    e[77] !== He.reason ? (Is = $Pv(He.reason), e[77] = He.reason, e[78] = Is) : Is = e[78];
    let Ls;
    e[79] !== Is ? (Ls = xXe(yp.Header, {
      children: xXe(yp.Description, {
        children: Is
      })
    }), e[79] = Is, e[80] = Ls) : Ls = e[80];
    let xa;
    e[81] === Symbol.for("react.memo_cache_sentinel") ? (xa = xXe(Fn, {
      onClick: () => ct(vET),
      variant: "outline",
      children: "Retry"
    }), e[81] = xa) : xa = e[81];
    let pa;
    e[82] !== ee || e[83] !== oe ? (pa = j9_(yp.Content, {
      children: [xa, xXe(Fn, {
        onClick: () => {
          ee.open(Des(oe), {
            openExternal: !0
          });
        },
        variant: "outline",
        children: "Open in browser"
      })]
    }), e[82] = ee, e[83] = oe, e[84] = pa) : pa = e[84];
    let yl;
    e[85] !== Ls || e[86] !== pa ? (yl = j9_(yp.Root, {
      children: [Ls, pa]
    }), e[85] = Ls, e[86] = pa, e[87] = yl) : yl = e[87], en = yl;
  }
  const wn = en;
  let fn;
  e[88] === Symbol.for("react.memo_cache_sentinel") ? (fn = {
    key: Uh.EDITOR_PREFERENCES,
    defaultValue: jle,
    decode: pye
  }, e[88] = fn) : fn = e[88];
  const [xn, di] = bN(fn),
    [Vn, Ti] = fin(LMs);
  let hi;
  e[89] === Symbol.for("react.memo_cache_sentinel") ? (hi = Is => {
    Ti(Math.max(Cnc, Math.min(Tnc, Is)));
  }, e[89] = hi) : hi = e[89];
  let Ai;
  e[90] !== Vn ? (Ai = {
    defaultWidth: LMs,
    minWidth: Cnc,
    maxWidth: Tnc,
    direction: "left",
    controlledWidth: Vn,
    onResizeEnd: hi
  }, e[90] = Vn, e[91] = Ai) : Ai = e[91];
  const Ci = j2t(Ai);
  let un;
  e[92] !== j || e[93] !== u ? (un = j.createHandle(u, {
    forceAutoSave: !0
  }), e[92] = j, e[93] = u, e[94] = un) : un = e[94];
  const Ln = un;
  let Jn, Pi;
  e[95] !== Ln || e[96] !== tn ? (Jn = () => (Ln.setReadOnly(tn), () => {
    Ln.setReadOnly(!1);
  }), Pi = [Ln, tn], e[95] = Ln, e[96] = tn, e[97] = Jn, e[98] = Pi) : (Jn = e[97], Pi = e[98]), PHi(Jn, Pi);
  let Mi;
  e[99] !== Ln ? (Mi = {
    containerRef: Is => Ln.containerRef(Is),
    setFile: Is => {
      Ln.setFile(Is);
    }
  }, e[99] = Ln, e[100] = Mi) : Mi = e[100];
  const $n = Mi;
  let Nn;
  e[101] !== di ? (Nn = () => {
    di(gET);
  }, e[101] = di, e[102] = Nn) : Nn = e[102];
  const Gn = Nn;
  let Ei;
  e[103] !== gt || e[104] !== Oe || e[105] !== nt || e[106] !== be || e[107] !== de || e[108] !== o ? (Ei = Is => {
    const Ls = de ? nt : Oe,
      xa = Ls.status === "ready" ? Ls.entries.find(yl => xRe(yl.file.path, Is))?.file : void 0,
      pa = xa?.resource.scheme === Fgs || xa !== void 0 && s9e(xa.path) !== void 0;
    gt.openCanvasPath(Is, {
      ownerAgentId: de && !pa ? be : void 0,
      sourceResource: pa ? void 0 : xa?.resource,
      local: o
    });
  }, e[103] = gt, e[104] = Oe, e[105] = nt, e[106] = be, e[107] = de, e[108] = o, e[109] = Ei) : Ei = e[109];
  const Pn = Ei;
  let An;
  e[110] !== Y || e[111] !== n || e[112] !== gt || e[113] !== w || e[114] !== T || e[115] !== I || e[116] !== h || e[117] !== d || e[118] !== H || e[119] !== u ? (An = async Is => {
    const {
      file: Ls
    } = Is;
    return (Is.origin === "cloud" ? await QPv(Is, {
      canvasService: gt,
      dialogService: T,
      fileService: I,
      prettyDialogService: H
    }) : await XPv(Ls, {
      dialogService: T,
      fileService: I,
      prettyDialogService: H
    })) ? (Y.trackEvent("canvas_deleted", {
      viewMode: "glass",
      cloud: Ogs(Ls.path)
    }), n !== void 0 && (xRe(n, Ls.path) || o9e(n) !== void 0 && o9e(n) === o9e(Ls.path)) && d.close({
      groupId: h,
      tabId: u
    }), w.fireDidDeleteCanvasFile({
      resource: Ls.resource
    }), !0) : !1;
  }, e[110] = Y, e[111] = n, e[112] = gt, e[113] = w, e[114] = T, e[115] = I, e[116] = h, e[117] = d, e[118] = H, e[119] = u, e[120] = An) : An = e[120];
  const zn = An;
  let kn;
  e[121] !== de || e[122] !== rt ? (kn = Is => Is.origin !== "cloud" || !de ? !0 : Lb0(rt, Is), e[121] = de, e[122] = rt, e[123] = kn) : kn = e[123];
  const Di = kn;
  let on;
  e[124] !== W ? (on = () => {
    L9_(W);
  }, e[124] = W, e[125] = on) : on = e[125];
  const Xt = on;
  let vn;
  e[126] !== W || e[127] !== f.composerDataHandle.composerId ? (vn = () => {
    L9_(W, {
      replaceExistingContent: !0,
      trailingText: O9_,
      targetComposerId: f.composerDataHandle.composerId
    });
  }, e[126] = W, e[127] = f.composerDataHandle.composerId, e[128] = vn) : vn = e[128];
  const Hn = vn;
  let Rn;
  e[129] !== w || e[130] !== f.composerDataHandle ? (Rn = Is => {
    const Ls = f.composerDataHandle;
    Am(() => {
      Ls.setData("text", Is), Ls.setData("richText", "");
    }), w.fireShouldForceText({
      composerId: Ls.composerId
    });
  }, e[129] = w, e[130] = f.composerDataHandle, e[131] = Rn) : Rn = e[131];
  const Bn = Rn;
  let Hi;
  e[132] !== W ? (Hi = Is => {
    W.setPendingSlashCommand({
      command: {
        id: Is,
        name: Is,
        type: "skill",
        content: ""
      }
    });
  }, e[132] = W, e[133] = Hi) : Hi = e[133];
  const vi = Hi;
  let nr;
  e[134] !== $ ? (nr = (Is, Ls) => $.executeCommand(cMr, Is, Ls), e[134] = $, e[135] = nr) : nr = e[135];
  const $i = nr;
  let mi;
  e[136] !== gt || e[137] !== K ? (mi = async Is => {
    await qPv({
      canvasService: gt,
      notificationService: K,
      shareId: Is
    });
  }, e[136] = gt, e[137] = K, e[138] = mi) : mi = e[138];
  const _r = mi;
  let rs;
  e[139] !== G || e[140] !== K ? (rs = async Is => {
    await Pnc({
      clipboardService: G,
      notificationService: K,
      shareUrl: Is
    });
  }, e[139] = G, e[140] = K, e[141] = rs) : rs = e[141];
  const As = rs;
  let Wr;
  e[142] !== p ? (Wr = {
    fallback: !1,
    ownerWorkspace: p
  }, e[142] = p, e[143] = Wr) : Wr = e[143];
  const Ji = Bcc(Txn, Wr);
  let gs;
  e[144] !== U || e[145] !== z || e[146] !== O ? (gs = {
    adminSettingsService: U,
    cursorAuthenticationService: z,
    experimentService: O
  }, e[144] = U, e[145] = z, e[146] = O, e[147] = gs) : gs = e[147];
  const zs = F6w(gs),
    Jr = Ji && zs;
  let mo;
  e[148] !== Y || e[149] !== n || e[150] !== g || e[151] !== c || e[152] !== Q || e[153] !== X ? (mo = {
    canvasPath: n,
    designModeShortcut: g,
    isActive: c,
    logService: Q,
    analyticsService: Y,
    tabPersistenceService: X
  }, e[148] = Y, e[149] = n, e[150] = g, e[151] = c, e[152] = Q, e[153] = X, e[154] = mo) : mo = e[154];
  const {
    slots: ml,
    toggleDesignMode: Pa,
    canvasManager: Or
  } = oET(mo);
  let go;
  e[155] !== c ? (go = {
    enabled: c
  }, e[155] = c, e[156] = go) : go = e[156], du("toggleDesignModeRequested", Pa, go);
  const $s = pET(X, u),
    [ha, Jo] = fin("rendered");
  let Ol, Zs;
  e[157] !== Or || e[158] !== $s || e[159] !== te || e[160] !== ha ? (Ol = () => {
    $s && te.setContext(kRl.key, ha === "rendered" && Or !== null);
  }, Zs = [Or, $s, te, ha], e[157] = Or, e[158] = $s, e[159] = te, e[160] = ha, e[161] = Ol, e[162] = Zs) : (Ol = e[161], Zs = e[162]), PHi(Ol, Zs);
  let io;
  e[163] !== Or || e[164] !== ha ? (io = Is => {
    const {
      action: Ls
    } = Is;
    Or && ha === "rendered" && den(Or, Ls);
  }, e[163] = Or, e[164] = ha, e[165] = io) : io = e[165];
  const Yo = io;
  let nc;
  e[166] !== $s ? (nc = {
    enabled: $s
  }, e[166] = $s, e[167] = nc) : nc = e[167], du("canvasZoomRequested", Yo, nc);
  const wo = Op(Ltv),
    bl = Op(Otv),
    hl = Op(Ftv);
  let Fi;
  e[168] !== hl || e[169] !== wo || e[170] !== bl ? (Fi = {
    zoomIn: wo,
    zoomOut: bl,
    resetZoom: hl
  }, e[168] = hl, e[169] = wo, e[170] = bl, e[171] = Fi) : Fi = e[171];
  const Kn = Fi;
  let dr;
  try {
    let Is;
    e[172] !== O ? (Is = O.checkFeatureGate(CMe, {
      disableExposureLog: !0
    }), e[172] = O, e[173] = Is) : Is = e[173], dr = Is;
  } catch {
    dr = !1;
  }
  let Gr;
  e[174] !== n ? (Gr = n !== void 0 ? Yqf(n) : void 0, e[174] = n, e[175] = Gr) : Gr = e[175];
  const es = Gr,
    Si = !de && es === void 0 && Jr;
  let Bs;
  e[176] !== h || e[177] !== d || e[178] !== u ? (Bs = Is => {
    const Ls = d.getTab({
      groupId: h,
      tabId: u
    });
    if (Ls?.kind !== Ot.Canvas) return;
    const xa = Is?.trim() || void 0;
    Ls.props.canvasShareUrl !== xa && d.replace({
      groupId: h,
      tabId: u,
      kind: Ot.Canvas,
      props: {
        ...Ls.props,
        canvasShareUrl: xa
      }
    });
  }, e[176] = h, e[177] = d, e[178] = u, e[179] = Bs) : Bs = e[179];
  const Cr = Bs,
    Hr = de ? nt : void 0;
  let Us;
  e[180] !== n || e[181] !== G || e[182] !== dr || e[183] !== es || e[184] !== K || e[185] !== ee || e[186] !== y ? (Us = es !== void 0 && dr ? xXe(xnc, {
    canvasService: y,
    clipboardService: G,
    notificationService: K,
    openerService: ee,
    target: es
  }, n) : void 0, e[180] = n, e[181] = G, e[182] = dr, e[183] = es, e[184] = K, e[185] = ee, e[186] = y, e[187] = Us) : Us = e[187];
  const _o = fe ? Wt ?? "Canvas" : void 0,
    Li = xn.canvasSidebarExpanded ?? !1,
    cr = de ? be : i;
  let ar;
  e[188] !== _ ? (ar = () => {
    _({
      respectFocusScope: !1
    });
  }, e[188] = _, e[189] = ar) : ar = e[189];
  const Ki = ue ? M : A,
    _s = gn ? $n : void 0;
  let Hs;
  return e[190] !== Tt || e[191] !== k || e[192] !== Di || e[193] !== n || e[194] !== gt || e[195] !== ml || e[196] !== O || e[197] !== h || e[198] !== Cr || e[199] !== As || e[200] !== Xt || e[201] !== Hn || e[202] !== zn || e[203] !== _r || e[204] !== vi || e[205] !== Pn || e[206] !== Bn || e[207] !== $i || e[208] !== Gn || e[209] !== c || e[210] !== Si || e[211] !== tn || e[212] !== Ci || e[213] !== Hr || e[214] !== Us || e[215] !== _o || e[216] !== Li || e[217] !== cr || e[218] !== ar || e[219] !== Ki || e[220] !== _s || e[221] !== wn || e[222] !== Kn ? (Hs = xXe(wnc, {
    ResizeHandleComponent: mYe,
    browserViewStore: k,
    canvasFile: Tt,
    canvasIndexSnapshotOverride: Hr,
    canvasPath: n,
    canvasService: gt,
    cloudShareMenu: Us,
    contentHostKey: h,
    designModeSlots: ml,
    displayName: _o,
    experimentService: O,
    isActive: c,
    isReadOnlyPreview: tn,
    isShareEnabled: Si,
    isSidebarOpen: Li,
    canDeleteEntry: Di,
    onCopyCanvasShareLink: As,
    onCreateCanvas: Xt,
    onDeleteCanvas: zn,
    onDeleteCanvasShare: _r,
    onFixWithAgent: Bn,
    onInsertSkillMention: vi,
    onOpenCanvas: Pn,
    onSendPrompt: Bn,
    ownerAgentId: cr,
    onCanvasShareUrlChange: Cr,
    onShareCanvas: $i,
    onCreateCanvasFromEmptyState: Hn,
    onToggleSidebar: Gn,
    onViewModeChange: Jo,
    onWebviewFocus: ar,
    pathService: Ki,
    previewFallback: wn,
    resizeState: Ci,
    sourceView: _s,
    zoomShortcuts: Kn
  }), e[190] = Tt, e[191] = k, e[192] = Di, e[193] = n, e[194] = gt, e[195] = ml, e[196] = O, e[197] = h, e[198] = Cr, e[199] = As, e[200] = Xt, e[201] = Hn, e[202] = zn, e[203] = _r, e[204] = vi, e[205] = Pn, e[206] = Bn, e[207] = $i, e[208] = Gn, e[209] = c, e[210] = Si, e[211] = tn, e[212] = Ci, e[213] = Hr, e[214] = Us, e[215] = _o, e[216] = Li, e[217] = cr, e[218] = ar, e[219] = Ki, e[220] = _s, e[221] = wn, e[222] = Kn, e[223] = Hs) : Hs = e[223], Hs;
}
function gET(t) {
  return {
    ...t,
    canvasSidebarExpanded: !(t.canvasSidebarExpanded ?? !1)
  };
}
function vET(t) {
  return t + 1;
}
function _ET(t) {
  return t.editorPanelVisible;
}
function bET(t) {
  const e = QUs(3),
    n = t.canvasPath ?? t.cloudCanvasAddress;
  let i;
  return e[0] !== t || e[1] !== n ? (i = xXe(fET, {
    ...t,
    canvasPath: n
  }), e[0] = t, e[1] = n, e[2] = i) : i = e[2], i;
}
var yET = L({
  "canvas-tab-content.react.js"() {
    "use strict";

    E(), Rt(), zo(), _i(), Rr(), Sn(), h7(), MTt(), JYt(), Mnc(), Enc(), tMv(), YQt(), Mle(), Anc(), GPv(), MMs(), _nc(), KPv(), ID(), STe(), D$(), iS(), Zie(), OE(), Ss(), Jy(), Rs(), bs(), TJt(), A2(), F_(), Av(), Bm(), k1(), bYe(), HF(), $2t(), Uk(), F0(), Yn(), S1(), Dp(), EL(), mMt(), fme(), vv(), ux(), ax(), Cu(), xc(), Bb(), q$(), Ice(), a3(), Sd(), l_(), Sut(), I2t(), fYe(), QZv(), l__(), gg_(), y9s(), Xg(), gce(), QTT(), JTT(), B9_();
  }
});
import { c as SET } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as $9_, use as kET, useContext as wET } from "./react-runtime/react/esm-index-production.js";
import { jsx as CET } from "./react-runtime/react/esm-jsx-runtime-production.js";
function DHi(t) {
  const e = SET(3),
    {
      value: n,
      children: i
    } = t;
  let r;
  return e[0] !== i || e[1] !== n ? (r = CET(QRc.Provider, {
    value: n,
    children: i
  }), e[0] = i, e[1] = n, e[2] = r) : r = e[2], r;
}
function uDt() {
  const t = wET(ZRc) ?? kET(QRc);
  if (t === void 0) throw new Error("useGlassFollowupChrome must be used within a GlassFollowupChromeProvider");
  return t;
}
function H9_() {
  const t = uDt();
  return t.hostKind === "panel" ? t.panelSurfaceState : void 0;
}
function W9_() {
  return uDt().hostKind === "panel";
}
var QRc,
  ZRc,
  AXe = L({
    "followup-chrome-context.react.js"() {
      "use strict";

      E(), QRc = $9_(void 0), ZRc = $9_(void 0);
    }
  });
import { c as G9_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as q9_ } from "./react-runtime/react/esm-index-production.js";
function TET(t, e) {
  return t ? {
    editorPanelVisible: t,
    isBrowserSurfaceOpen: e === Ot.Browser,
    isCanvasSurfaceOpen: e === Ot.Canvas,
    isReviewSurfaceOpen: _bC({
      editorPanelVisible: t,
      activeEditorTabKind: e
    }),
    isPlanSurfaceOpen: e === Ot.Plan,
    isEnvironmentSetupSurfaceOpen: e === Ot.EnvironmentSetup
  } : JRc;
}
function EET(t) {
  const e = G9_(7);
  let n;
  e[0] !== t ? (n = c => t ? t.manager.subscribeAll(c) : IET, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t ? (r = () => t?.getActiveTabId() ?? null, e[2] = t, e[3] = r) : r = e[3];
  const o = q9_(i, r);
  let a;
  return e[4] !== o || e[5] !== t ? (a = () => !t || !o ? null : t.manager.getTab({
    groupId: Ds,
    tabId: o
  })?.kind ?? null, e[4] = o, e[5] = t, e[6] = a) : a = e[6], q9_(i, a);
}
function IET() {}
function z9_(t, e) {
  const n = G9_(3),
    i = EET(t);
  let r;
  return n[0] !== i || n[1] !== e ? (r = TET(e, i), n[0] = i, n[1] = e, n[2] = r) : r = n[2], r;
}
var JRc,
  e2c = L({
    "use-editor-surfaces.react.js"() {
      "use strict";

      E(), rx(), l_(), Bpc(), JRc = {
        editorPanelVisible: !1,
        isBrowserSurfaceOpen: !1,
        isCanvasSurfaceOpen: !1,
        isReviewSurfaceOpen: !1,
        isPlanSurfaceOpen: !1,
        isEnvironmentSetupSurfaceOpen: !1
      };
    }
  });
import { c as xET } from "./react-runtime/react/esm-compiler-runtime-production.js";
function t2c(t) {
  const e = xET(18),
    {
      agentReference: n,
      chatWorkspace: i,
      layout: r,
      editorSurfaces: s
    } = t,
    o = r === void 0 ? "panel" : r,
    a = s === void 0 ? JRc : s,
    l = Qe(oa),
    c = Qe(Kce),
    u = Qe(ts),
    d = Qe(Fv),
    h = FX(i, Zr),
    p = FX(i, eb),
    f = FX(i, Vu);
  let g;
  e[0] !== h || e[1] !== u || e[2] !== d || e[3] !== p || e[4] !== f ? (g = {
    analyticsService: h,
    cursorAuthenticationService: u,
    cursorCredsService: d,
    openerService: p,
    storageService: f
  }, e[0] = h, e[1] = u, e[2] = d, e[3] = p, e[4] = f, e[5] = g) : g = e[5];
  const _ = d6l(g),
    b = zu(l.agents),
    y = zAt(),
    S = JBe(),
    k = Gm(n.pullRequestState)?.value,
    T = !!k?.prUrl && k?.isMerged !== !0 && k?.isClosed !== !0 && k?.isDraft !== !0;
  let I;
  e[6] !== c ? (I = M => Xuc({
    ...M,
    glassAgentMigrationService: c
  }), e[6] = c, e[7] = I) : I = e[7];
  const A = I;
  let P;
  return e[8] !== b || e[9] !== _ || e[10] !== i || e[11] !== a || e[12] !== T || e[13] !== o || e[14] !== S || e[15] !== y || e[16] !== A ? (P = {
    hostKind: "standalone",
    panelWorkspace: i,
    layout: o,
    editorSurfaces: a,
    allAgentHeaders: b,
    recentProjects: y,
    openGlassSettings: S,
    hasOpenNonDraftPr: T,
    billingStatus: _,
    startExternalMigration: A
  }, e[8] = b, e[9] = _, e[10] = i, e[11] = a, e[12] = T, e[13] = o, e[14] = S, e[15] = y, e[16] = A, e[17] = P) : P = e[17], P;
}
var n2c = L({
  "use-glass-chat-chrome-context-value.react.js"() {
    "use strict";

    E(), O3n(), Ss(), s_(), Rs(), ul(), e7e(), kd(), $X(), Yn(), C1e(), Bb(), fu(), Y2t(), e2c();
  }
});
function AET(t) {
  const e = t.length === 1 ? t[0] : "The dropped folders",
    n = t.length === 1 ? "has" : "have";
  return `${e} ${n} more than ${ZUs} files. Only the first ${ZUs} were added.`;
}
var V9_,
  K9_,
  Y9_,
  ZUs,
  i2c,
  X9_ = L({
    "glass-cloud-prompt-attachments.js"() {
      "use strict";

      E(), Axt(), V9_ = Math.round(oRl / 1024 / 1024), K9_ = `This file can't be attached to a cloud agent. Files must be ${V9_} MB or smaller.`, Y9_ = "This file can't be attached to a cloud agent.", ZUs = 20, i2c = 5e3;
    }
  });
function RET(t) {
  const e = t?.trim();
  return e && e.length > 0 ? e : "Browser Tab";
}
function Q9_(t) {
  const e = t.trim();
  if (e.length === 0) return;
  const n = URL.parse(e);
  return n !== null && (n.protocol === "http:" || n.protocol === "https:") ? n.href : void 0;
}
function PET(t) {
  const e = t.types.includes("text/uri-list") ? t.getData("text/uri-list").split(/\r?\n/).filter(r => !r.trimStart().startsWith("#")) : [],
    n = e.length === 0 && t.types.includes("text/plain") ? t.getData("text/plain").split(/\s+/) : [],
    i = new Set();
  for (const r of [...e, ...n]) {
    const s = Q9_(r);
    s !== void 0 && i.add(s);
  }
  return [...i];
}
function MET(t, e = `external-link:${xi()}`) {
  const n = Q9_(t);
  if (n === void 0) return;
  const r = new URL(n).hostname || n;
  return {
    id: e,
    label: r,
    rawText: n,
    type: "browser",
    description: n,
    secondaryText: n,
    payload: xIf({
      browserId: e,
      url: n,
      pageTitle: r
    })
  };
}
function DET(t, e) {
  if (t.kind !== "browser") return;
  const n = t.props.browserId;
  if (typeof n != "string") return;
  const i = e.getView(n),
    r = i?.getURL().trim(),
    s = r && r.length > 0 ? r : "",
    o = RET(i?.getTabState()?.pageTitle);
  return {
    id: `browser:${n}`,
    label: o,
    rawText: o,
    type: "browser",
    description: s || void 0,
    secondaryText: s || void 0,
    payload: xIf({
      browserId: n,
      url: s,
      pageTitle: o
    })
  };
}
function NET(t) {
  if (t.kind !== "file") return;
  const e = t.props.filePath;
  if (typeof e != "string" || e.length === 0) return;
  let n;
  try {
    n = st.parse(e);
  } catch {
    return;
  }
  return {
    id: `file:${n.toString()}`,
    label: Ta(n),
    rawText: n.fsPath,
    type: "file",
    description: Dc(n).fsPath,
    payload: {
      case: "fileSelection",
      uri: EV(n.toJSON())
    }
  };
}
function LET(t, e) {
  if (t.kind === "browser") return DET(t, e);
  if (t.kind === "file") return NET(t);
}
var OET = L({
  "browser-tab-drop-mentions.js"() {
    "use strict";

    E(), Rr(), Sn(), ta(), Vml(), N4e();
  }
});
function Z9_(t) {
  const e = [],
    n = [],
    i = [];
  for (const r of t) Hut(r) || (_Dn(r) || r.size === 0 ? i.push(r) : r.size <= oRl ? e.push(r) : n.push(r));
  return {
    eligibleDocuments: e,
    rejectedFiles: n,
    unsupportedFiles: i
  };
}
function J9_(t) {
  return t?.isDirectory === !0;
}
function FET(t) {
  return t.isFile;
}
function BET(t) {
  const e = [],
    n = [];
  for (const i of Array.from(t?.items ?? [])) {
    if (i.kind !== "file") continue;
    const r = i.webkitGetAsEntry(),
      s = i.getAsFile();
    J9_(r) ? n.push(r) : s !== null && e.push(s);
  }
  return {
    files: e,
    folders: n
  };
}
async function UET(t) {
  const e = t.createReader(),
    n = [];
  try {
    for (;;) {
      const i = await new Promise((r, s) => e.readEntries(r, s));
      if (i.length === 0) return n;
      n.push(...i);
    }
  } catch {
    return n;
  }
}