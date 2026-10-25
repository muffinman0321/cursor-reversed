function tpc(t) {
  const e = CfC(90),
    {
      descriptors: n,
      remember: i,
      scopeKey: r
    } = t,
    s = i === void 0 ? !1 : i;
  let o;
  e[0] !== n ? (o = RfC(n), e[0] = n, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== a ? (l = [...a.values()], e[2] = a, e[3] = l) : l = e[3];
  const c = l,
    u = TfC();
  let d;
  e[4] !== c || e[5] !== s || e[6] !== r ? (d = () => b6s(s ? oPt(r)?.trays : void 0, r, c), e[4] = c, e[5] = s, e[6] = r, e[7] = d) : d = e[7];
  const [h, p] = EfC(xfC, void 0, d);
  let f;
  e[8] !== a || e[9] !== s || e[10] !== r ? (f = () => s ? Jhc(oPt(r)?.trays, a) : null, e[8] = a, e[9] = s, e[10] = r, e[11] = f) : f = e[11];
  const [g, _] = _6s(f);
  let b;
  e[12] !== c ? (b = AfC(c), e[12] = c, e[13] = b) : b = e[13];
  const y = b;
  let S;
  e[14] !== s || e[15] !== r || e[16] !== y ? (S = {
    remember: s,
    scopeKey: r,
    signature: y
  }, e[14] = s, e[15] = r, e[16] = y, e[17] = S) : S = e[17];
  const [k, w] = _6s(S);
  let T;
  e[18] !== s || e[19] !== r ? (T = () => s ? oPt(r)?.trays : void 0, e[18] = s, e[19] = r, e[20] = T) : T = e[20];
  const [I, A] = _6s(T),
    [P, M] = _6s(0);
  let N;
  e[21] !== s || e[22] !== r ? (N = () => s ? oPt(r)?.traysWriter : void 0, e[21] = s, e[22] = r, e[23] = N) : N = e[23];
  const O = IfC(kfC, N),
    U = s ? oPt(r) : void 0,
    j = U?.trays !== void 0 && O === void 0 && I !== U.trays;
  if (k.remember !== s || k.scopeKey !== r || k.signature !== y) {
    if (w({
      remember: s,
      scopeKey: r,
      signature: y
    }), s && (!k.remember || k.scopeKey !== r)) {
      const ye = oPt(r)?.trays;
      A(ye), M(MfC), _(Jhc(ye, a)), p({
        state: b6s(ye, r, c),
        type: "restore"
      });
    } else p({
      descriptors: c,
      scopeKey: r,
      type: "sync"
    });
  } else if (j) A(U.trays), M(PfC), _(Jhc(U.trays, a)), p({
    state: b6s(U.trays, r, c),
    type: "restore"
  });else if (g !== null) {
    const ye = h.activeTrayId === null ? void 0 : a.get(h.activeTrayId),
      Te = h.ownerId !== null || ye !== void 0 && !Udt(ye);
    (Te || a.has(g)) && (_(null), Te || p({
      state: b6s({
        ...h,
        ownerId: g
      }, r, c),
      type: "restore"
    }));
  }
  let $;
  e[24] !== s || e[25] !== r || e[26] !== u ? ($ = () => {
    s && Zhc(r, ye => ({
      ...ye,
      traysWriter: u
    }));
  }, e[24] = s, e[25] = r, e[26] = u, e[27] = $) : $ = e[27];
  const H = $;
  let W, z;
  e[28] !== H || e[29] !== r || e[30] !== u ? (W = () => (H(), () => wfC(r, u)), z = [H, r, u], e[28] = H, e[29] = r, e[30] = u, e[31] = W, e[32] = z) : (W = e[31], z = e[32]), z7i(W, z);
  let K, G;
  e[33] !== g || e[34] !== s || e[35] !== h || e[36] !== u || e[37] !== I ? (K = () => {
    if (!s) return;
    const ye = oPt(h.scopeKey),
      Te = ye?.traysWriter;
    if (ye === void 0 || Te === u || Te === void 0 && (ye.trays === void 0 || ye.trays === I)) {
      const Ce = g === null ? h : {
        ...h,
        ownerId: g
      };
      Zhc(h.scopeKey, De => ({
        ...De,
        trays: Ce,
        traysWriter: u
      }));
    }
  }, G = [g, s, h, u, I], e[33] = g, e[34] = s, e[35] = h, e[36] = u, e[37] = I, e[38] = K, e[39] = G) : (K = e[38], G = e[39]), z7i(K, G);
  let Y;
  e[40] !== a || e[41] !== h.ownerId ? (Y = h.ownerId === null ? void 0 : a.get(h.ownerId), e[40] = a, e[41] = h.ownerId, e[42] = Y) : Y = e[42];
  const Q = Y;
  let X;
  e[43] !== Q || e[44] !== h.requestedTrayIds ? (X = () => {
    Q !== void 0 && h.requestedTrayIds.has(Q.id) && y6s(Q, !0);
  }, e[43] = Q, e[44] = h.requestedTrayIds, e[45] = X) : X = e[45], z7i(X);
  const ee = tQv(P);
  let te;
  e[46] !== c || e[47] !== P || e[48] !== h.ownerId ? (te = () => {
    ee.current !== P && (ee.current = P, epc(c, h.ownerId));
  }, e[46] = c, e[47] = P, e[48] = h.ownerId, e[49] = te) : te = e[49], z7i(te);
  let ie;
  e[50] !== r || e[51] !== y ? (ie = {
    scopeKey: r,
    signature: y
  }, e[50] = r, e[51] = y, e[52] = ie) : ie = e[52];
  const re = tQv(ie);
  let se;
  e[53] !== c || e[54] !== r || e[55] !== y || e[56] !== h.ownerId ? (se = () => {
    const ye = re.current;
    ye.scopeKey === r && ye.signature === y || (re.current = {
      scopeKey: r,
      signature: y
    }, epc(c, h.ownerId));
  }, e[53] = c, e[54] = r, e[55] = y, e[56] = h.ownerId, e[57] = se) : se = e[57];
  let oe;
  e[58] !== r || e[59] !== y ? (oe = [r, y], e[58] = r, e[59] = y, e[60] = oe) : oe = e[60], z7i(se, oe);
  let le;
  e[61] !== c || e[62] !== H || e[63] !== a || e[64] !== h ? (le = ye => {
    const Te = a.get(ye);
    if (Te === void 0) return !1;
    const Ce = {
        descriptor: Te,
        descriptors: c,
        type: "open"
      },
      De = Qhc(h, Ce);
    return De === h ? !1 : (H(), epc(c, De.ownerId), p(Ce), y6s(Te, !0), !0);
  }, e[61] = c, e[62] = H, e[63] = a, e[64] = h, e[65] = le) : le = e[65];
  const ce = le;
  let ae;
  e[66] !== c || e[67] !== H || e[68] !== a || e[69] !== h.activeTrayId ? (ae = ye => {
    const Te = a.get(ye);
    return Te === void 0 || h.activeTrayId !== ye || !DXv(Te) ? !1 : (H(), p({
      descriptor: Te,
      descriptors: c,
      type: "close"
    }), y6s(Te, !1), !0);
  }, e[66] = c, e[67] = H, e[68] = a, e[69] = h.activeTrayId, e[70] = ae) : ae = e[70];
  const de = ae;
  let ue;
  e[71] !== de || e[72] !== a || e[73] !== ce || e[74] !== h.activeTrayId ? (ue = ye => a.get(ye) === void 0 ? !1 : h.activeTrayId === ye ? de(ye) : ce(ye), e[71] = de, e[72] = a, e[73] = ce, e[74] = h.activeTrayId, e[75] = ue) : ue = e[75];
  const pe = ue;
  let me, fe;
  e[76] !== c || e[77] !== de || e[78] !== h ? (me = bfC(h, c), fe = me.shown === null ? void 0 : hfC({
    close: de,
    tray: me.shown
  }), e[76] = c, e[77] = de, e[78] = h, e[79] = me, e[80] = fe) : (me = e[79], fe = e[80]);
  const be = fe,
    ge = me.shown?.id;
  let _e;
  e[81] !== ge ? (_e = ye => ye === ge, e[81] = ge, e[82] = _e) : _e = e[82];
  let Ee;
  return e[83] !== de || e[84] !== be || e[85] !== ce || e[86] !== me || e[87] !== _e || e[88] !== pe ? (Ee = {
    activeTray: me.shown,
    close: de,
    handleEscape: be,
    isShown: _e,
    open: ce,
    slot: me,
    toggle: pe
  }, e[83] = de, e[84] = be, e[85] = ce, e[86] = me, e[87] = _e, e[88] = pe, e[89] = Ee) : Ee = e[89], Ee;
}
function PfC(t) {
  return t + 1;
}
function MfC(t) {
  return t + 1;
}
var npc = L({
  "use-followup-tray-controller.react.js"() {
    "use strict";

    E(), q7i(), SfC(), hFn(), eQv();
  }
});
function nQv(t) {
  return {
    activeEdgeIds: new Set(),
    generation: 0,
    scopeKey: t,
    seenStableIds: new Set()
  };
}
function iQv(t, {
  edgeIds: e = [],
  holdEdges: n = !1,
  scopeKey: i,
  stableIds: r
}) {
  const s = t.scopeKey !== i,
    o = s ? nQv(i) : t,
    a = new Set(o.seenStableIds);
  let l = !1;
  for (const h of r) a.has(h) || (a.add(h), l = !0);
  const c = new Set(e);
  if (n) for (const h of o.activeEdgeIds) c.add(h);
  let u = !1;
  for (const h of c) o.activeEdgeIds.has(h) || (u = !0);
  const d = u || c.size !== o.activeEdgeIds.size;
  return !s && !l && !d ? t : {
    activeEdgeIds: d ? c : o.activeEdgeIds,
    generation: o.generation + (l || u ? 1 : 0),
    scopeKey: i,
    seenStableIds: l ? a : o.seenStableIds
  };
}
var DfC = L({
  "followup-tray-event-generation.js"() {
    "use strict";

    E();
  }
});
import { c as NfC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as LfC, useContext as OfC, useLayoutEffect as FfC, useState as BfC } from "./react-runtime/react/esm-index-production.js";
function tE(t) {
  const e = NfC(19),
    {
      edgeIds: n,
      prefix: i,
      scopeKey: r,
      stableIds: s
    } = t,
    o = !OfC(mFn);
  let a;
  e[0] !== i || e[1] !== r ? (a = oPt(r)?.eventGenerations.get(i), e[0] = i, e[1] = r, e[2] = a) : a = e[2];
  const l = a;
  let c;
  e[3] !== n || e[4] !== o || e[5] !== l || e[6] !== r || e[7] !== s ? (c = () => iQv(l ?? nQv(r), {
    edgeIds: n,
    holdEdges: o,
    scopeKey: r,
    stableIds: s
  }), e[3] = n, e[4] = o, e[5] = l, e[6] = r, e[7] = s, e[8] = c) : c = e[8];
  const [u, d] = BfC(c),
    h = u.scopeKey === r ? u : l ?? u;
  let p;
  e[9] !== n || e[10] !== o || e[11] !== h || e[12] !== r || e[13] !== s ? (p = iQv(h, {
    edgeIds: n,
    holdEdges: o,
    scopeKey: r,
    stableIds: s
  }), e[9] = n, e[10] = o, e[11] = h, e[12] = r, e[13] = s, e[14] = p) : p = e[14];
  const f = p;
  f !== u && d(f);
  let g, _;
  return e[15] !== f || e[16] !== i ? (g = () => {
    Zhc(f.scopeKey, b => ({
      ...b,
      eventGenerations: new Map(b.eventGenerations).set(i, f)
    }));
  }, _ = [f, i], e[15] = f, e[16] = i, e[17] = g, e[18] = _) : (g = e[17], _ = e[18]), FfC(g, _), `${i}:${r}:${f.generation}`;
}
var mFn,
  tQ = L({
    "use-followup-tray-event-key.react.js"() {
      "use strict";

      E(), DfC(), eQv(), mFn = LfC(!0);
    }
  });
import { c as V7i } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as UfC, useSyncExternalStore as jfC } from "./react-runtime/react/esm-index-production.js";
function $fC(t) {
  const e = V7i(3),
    n = Qe(W7i);
  let i;
  return e[0] !== t || e[1] !== n ? (i = r => n.show(t, r), e[0] = t, e[1] = n, e[2] = i) : i = e[2], i;
}
function HfC(t) {
  const e = V7i(16),
    n = Qe(W7i);
  let i;
  e[0] !== t || e[1] !== n ? (i = h => {
    const p = n.onDidChange(f => {
      f === t && h();
    });
    return () => p.dispose();
  }, e[0] = t, e[1] = n, e[2] = i) : i = e[2];
  const r = i;
  let s;
  e[3] !== t || e[4] !== n ? (s = () => n.get(t), e[3] = t, e[4] = n, e[5] = s) : s = e[5];
  const o = jfC(r, s);
  let a;
  e[6] !== t || e[7] !== n ? (a = () => n.dismiss(t), e[6] = t, e[7] = n, e[8] = a) : a = e[8];
  const l = a;
  let c;
  e[9] !== t || e[10] !== n ? (c = () => n.dismissForever(t), e[9] = t, e[10] = n, e[11] = c) : c = e[11];
  const u = c;
  let d;
  return e[12] !== o || e[13] !== l || e[14] !== u ? (d = {
    notice: o,
    onConfirm: l,
    onDismissForever: u
  }, e[12] = o, e[13] = l, e[14] = u, e[15] = d) : d = e[15], d;
}
function ipc(t) {
  const e = V7i(11),
    {
      agentId: n,
      scopeKey: i
    } = t,
    {
      notice: r,
      onConfirm: s,
      onDismissForever: o
    } = HfC(n);
  let a;
  e[0] !== r ? (a = r === void 0 ? [] : [String(r.appearance)], e[0] = r, e[1] = a) : a = e[1];
  let l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = [], e[2] = l) : l = e[2];
  let c;
  e[3] !== i || e[4] !== a ? (c = {
    edgeIds: a,
    prefix: "post-picker-model-warning",
    scopeKey: i,
    stableIds: l
  }, e[3] = i, e[4] = a, e[5] = c) : c = e[5];
  const u = tE(c),
    d = r?.warning;
  let h;
  return e[6] !== u || e[7] !== s || e[8] !== o || e[9] !== d ? (h = sfC({
    eventKey: u,
    onConfirm: s,
    onDismissForever: o,
    warning: d
  }), e[6] = u, e[7] = s, e[8] = o, e[9] = d, e[10] = h) : h = e[10], h;
}
function rpc(t) {
  const e = V7i(5),
    {
      agentId: n,
      isDraft: i
    } = t,
    r = Qe(W7i);
  let s, o;
  e[0] !== n || e[1] !== i || e[2] !== r ? (s = () => {
    if (i) return r.retain(n);
  }, o = [n, i, r], e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o) : (s = e[3], o = e[4]), UfC(s, o);
}
function rQv(t) {
  const e = V7i(16),
    {
      agentId: n,
      isDraft: i,
      surface: r
    } = t;
  let s;
  e[0] !== n || e[1] !== i ? (s = {
    agentId: n,
    isDraft: i
  }, e[0] = n, e[1] = i, e[2] = s) : s = e[2], rpc(s);
  const o = `${r}:${n}`;
  let a;
  e[3] !== n || e[4] !== o ? (a = {
    agentId: n,
    scopeKey: o
  }, e[3] = n, e[4] = o, e[5] = a) : a = e[5];
  const l = ipc(a);
  let c;
  e[6] !== l ? (c = [l], e[6] = l, e[7] = c) : c = e[7];
  let u;
  e[8] !== o || e[9] !== c ? (u = {
    descriptors: c,
    scopeKey: o
  }, e[8] = o, e[9] = c, e[10] = u) : u = e[10];
  const d = tpc(u);
  let h;
  e[11] !== d ? (h = UXv(d), e[11] = d, e[12] = h) : h = e[12];
  let p;
  return e[13] !== d.handleEscape || e[14] !== h ? (p = {
    tray: h,
    dismiss: d.handleEscape
  }, e[13] = d.handleEscape, e[14] = h, e[15] = p) : p = e[15], p;
}
var fFn = L({
  "use-post-picker-model-warning-notice.react.js"() {
    "use strict";

    E(), Yn(), MXv(), ofC(), jXv(), npc(), tQ();
  }
});
import { c as WfC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as GfC, useLayoutEffect as qfC } from "./react-runtime/react/esm-index-production.js";
function zfC(t) {
  return {
    kind: t.kind,
    type: t.type,
    getAsFile: () => t.file,
    getAsString: () => {},
    webkitGetAsEntry: () => t.entry
  };
}
function VfC(t) {
  return {
    dropEffect: "copy",
    effectAllowed: "all",
    files: t.files,
    items: t.items.map(zfC),
    types: ["Files"],
    clearData: () => {},
    getData: () => "",
    setData: () => {},
    setDragImage: () => {}
  };
}
function KfC(t) {
  const e = new DragEvent("drop", {
    bubbles: !0,
    cancelable: !0
  });
  return Object.defineProperty(e, "dataTransfer", {
    configurable: !0,
    value: VfC(t)
  }), e;
}
function YfC(t, e) {
  const n = WfC(11),
    i = Qe(Ece);
  let r;
  n[0] !== t ? (r = u => u.pendingFileDrop?.agentId === t ? u.pendingFileDrop : void 0, n[0] = t, n[1] = r) : r = n[1];
  const s = ZOs(r);
  let o, a;
  n[2] !== t || n[3] !== e ? (o = () => {
    if (e === null) return;
    const u = e.view.dom;
    return u.setAttribute(K7i, t), () => {
      u.getAttribute(K7i) === t && u.removeAttribute(K7i);
    };
  }, a = [t, e], n[2] = t, n[3] = e, n[4] = o, n[5] = a) : (o = n[4], a = n[5]), qfC(o, a);
  let l, c;
  n[6] !== e || n[7] !== s || n[8] !== i ? (l = () => {
    if (s === void 0 || e === null) return;
    const u = e.view.dom,
      d = H1(() => {
        u.getAttribute(K7i) === s.agentId && (i.consumePendingFileDrop(), u.dispatchEvent(KfC(s)));
      });
    return () => d.dispose();
  }, c = [e, s, i], n[6] = e, n[7] = s, n[8] = i, n[9] = l, n[10] = c) : (l = n[9], c = n[10]), GfC(l, c);
}
var K7i,
  XfC = L({
    "use-sidebar-file-drop-delivery.react.js"() {
      "use strict";

      E(), CR(), JOs(), Yn(), Ice(), K7i = "data-sidebar-file-drop-editor-agent-id";
    }
  });
import { c as QfC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ZfC(t) {
  const e = QfC(16),
    {
      imagePasteIsMostRecentActionRef: n,
      undoneImageFilesRef: i,
      onImageDrop: r
    } = t,
    s = Qe(Lc),
    o = Qe(jC);
  let a;
  e[0] !== n || e[1] !== i ? (a = () => {
    n.current = !0, i.current = [];
  }, e[0] = n, e[1] = i, e[2] = a) : a = e[2];
  const l = a;
  let c;
  e[3] !== l ? (c = _ => {
    for (const b of _) {
      const y = koe(b),
        S = y ? st.file(y) : void 0;
      if (Nzl(b, S, {
        includeConversionImageAttachments: !0,
        includeVideoAttachments: !1
      })) {
        l();
        return;
      }
    }
  }, e[3] = l, e[4] = c) : c = e[4];
  const u = c;
  let d;
  e[5] !== u || e[6] !== r ? (d = (_, b) => {
    const y = b === void 0 ? "drop" : b;
    u(_), r?.(_, y);
  }, e[5] = u, e[6] = r, e[7] = d) : d = e[7];
  const h = d;
  let p;
  e[8] !== o.isBuilt || e[9] !== s ? (p = _ => {
    o.isBuilt || s.debug(`[GlassPromptInput][Paste] ${_}`);
  }, e[8] = o.isBuilt, e[9] = s, e[10] = p) : p = e[10];
  const f = p;
  let g;
  return e[11] !== h || e[12] !== f || e[13] !== u || e[14] !== l ? (g = {
    markImageAddedByUser: l,
    markIfContainsImageFile: u,
    handleImageDropWithUndo: h,
    logDevPasteNoop: f
  }, e[11] = h, e[12] = f, e[13] = u, e[14] = l, e[15] = g) : g = e[15], g;
}
var JfC = L({
  "use-prompt-attachment-actions.react.js"() {
    "use strict";

    E(), _I(), Sn(), dO(), yRt(), Yn(), Cu();
  }
});
import { c as egC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as tgC } from "./react-runtime/react/esm-index-production.js";
function ngC(t) {
  const e = egC(7),
    {
      promptInputRef: n,
      focusOnTypeScopeRef: i,
      rootRef: r,
      readyEditor: s
    } = t,
    o = Qe(fC),
    a = tgC(null);
  let l, c;
  e[0] !== i || e[1] !== o || e[2] !== n || e[3] !== r ? (l = h => {
    const p = o.registerPromptInputFocusSource({
      getRootElement: () => n.current?.editor?.view.dom ?? i?.current ?? r.current ?? null,
      isEmpty: () => {
        const f = n.current?.editor;
        return f ? V6p(f) : !1;
      }
    });
    a.current = p, h.add(p), h.add(On(() => {
      a.current = null;
    }));
  }, c = [i, o, n, r], e[0] = i, e[1] = o, e[2] = n, e[3] = r, e[4] = l, e[5] = c) : (l = e[4], c = e[5]), P6n(l, c);
  let u;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    setFocused: h => a.current?.setFocused(h),
    setCursorInList: h => a.current?.setCursorInList(h)
  }, e[6] = u) : u = e[6];
  const d = u;
  return Uuv(s, d), d;
}
var igC = L({
  "use-prompt-keybinding-focus-source.react.js"() {
    "use strict";

    E(), Rt(), Ve(), WA(), juv(), Yn(), ax();
  }
});
import { c as rgC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function sgC(t) {
  const e = rgC(9),
    {
      isCompactLike: n,
      setCompactModeChipLabelsHidden: i,
      setCompactShortPlaceholder: r
    } = t;
  let s;
  e[0] !== n || e[1] !== i ? (s = u => {
    if (!n) {
      i(agC);
      return;
    }
    i(d => {
      const h = d ? spc + apc : spc,
        p = u < h;
      return d === p ? d : p;
    });
  }, e[0] = n, e[1] = i, e[2] = s) : s = e[2];
  const o = s;
  let a;
  e[3] !== n || e[4] !== r ? (a = u => {
    if (!n) {
      r(ogC);
      return;
    }
    r(d => {
      const h = d ? opc + apc : opc,
        p = u > 0 && u < h;
      return d === p ? d : p;
    });
  }, e[3] = n, e[4] = r, e[5] = a) : a = e[5];
  const l = a;
  let c;
  return e[6] !== o || e[7] !== l ? (c = {
    updateCompactModeChipLabels: o,
    updateCompactShortPlaceholder: l
  }, e[6] = o, e[7] = l, e[8] = c) : c = e[8], c;
}
function ogC(t) {
  return t && !1;
}
function agC(t) {
  return t && !1;
}
var spc,
  opc,
  apc,
  lgC = L({
    "use-prompt-layout-actions.react.js"() {
      "use strict";

      E(), spc = 400, opc = 120, apc = 16;
    }
  });
function cgC(t) {
  const e = {
    ownerAuthId: t.ownerAuthId
  };
  t.agentId !== void 0 && !lz(t.agentId) && (e.agentId = t.agentId);
  const n = aQv(t.workspaceIdentifier);
  return n && (e.workspaceIdentifier = n), t.isCloudIdeAgent === !0 && (e.isCloudIdeAgent = !0), e;
}
function sQv(t, e) {
  const n = t?.workspaceIdentifier;
  if (!(!n || n.id === eI.id)) return e.setPreferredWorkspaceIdentifier(n), e.addWorkspaceProject?.(n), e.seedDraftWorkspaceTarget?.(n), n;
}
function oQv(t) {
  return t !== uu.NO_STORAGE && t !== uu.UNSPECIFIED;
}
function lpc(t) {
  return t !== void 0 && typeof t.name == "string" && t.isDraft !== !0 && t.isArchived !== !0 && t.isEphemeral !== !0;
}
function ugC(t) {
  const e = new Set(),
    n = [],
    i = r => {
      r === void 0 || lz(r) || e.has(r) || (e.add(r), n.push(r));
    };
  i(t.selectedComposerId);
  for (const r of t.lastFocusedComposerIds) i(r);
  for (const r of t.selectedComposerIds) i(r);
  for (const r of n) {
    const s = t.allComposers.find(o => o.composerId === r);
    if (lpc(s)) return s.composerId;
  }
}
function dgC(t) {
  return t.ownerAuthId === void 0 || lz(t.ownerAuthId) ? {
    eligible: !1,
    canPersistCodeData: !1,
    reason: "missing_auth"
  } : oQv(t.privacyMode) ? {
    eligible: !0,
    canPersistCodeData: !0
  } : {
    eligible: !1,
    canPersistCodeData: !1,
    reason: "privacy"
  };
}
function hgC(t) {
  if (t.isCloudIdeAgent !== !0) return t.agentId;
}
function aQv(t) {
  try {
    const e = Y9(t);
    return typeof e?.id == "string" ? e : void 0;
  } catch {
    return;
  }
}
var cpc,
  S6s = L({
    "glassStartupHandoff.js"() {
      "use strict";

      E(), aI(), Da(), wr(), cpc = "cursorAuth/accessToken";
    }
  });
function pgC(t) {
  return t < 1e3 ? "lt_1s" : t < 5e3 ? "1s_5s" : t < 3e4 ? "5s_30s" : "gte_30s";
}
function lQv(t) {
  return t < 250 ? "lt_250ms" : t < 1e3 ? "250ms_1s" : t < 3e3 ? "1s_3s" : t < 1e4 ? "3s_10s" : "gte_10s";
}
function k6s(t) {
  return t.kind === "active_claimed" ? {
    access_context: t.contextSnapshot.accessContext,
    context_to_demand_bucket: t.contextToDemandBucket
  } : {};
}
function cQv(t) {
  const {
      state: e,
      event: n,
      menu: i,
      agentKind: r,
      targetId: s,
      nowMs: o,
      contextService: a,
      metricsService: l
    } = t,
    c = dQv[i];
  switch (n.kind) {
    case "access_started":
      {
        const u = a.claimContext(s, i),
          d = {
            menu: i,
            agent_kind: r,
            ...(u === void 0 ? {} : {
              access_context: u.accessContext
            })
          };
        if (l.increment({
          stat: "renderer.composer.menu_access.started",
          value: 1,
          tags: d
        }), u === void 0) return {
          kind: "active_unclaimed",
          firstRowMilestone: "none"
        };
        const h = sXv(u, o);
        return l.distribution({
          stat: "renderer.composer.menu_access.context_to_demand_ms",
          value: h,
          tags: d
        }), {
          kind: "active_claimed",
          contextSnapshot: u,
          firstRowMilestone: "none",
          contextToDemandBucket: pgC(h)
        };
      }
    case "source_available":
      {
        const u = w6s(n.source),
          d = {
            menu: i,
            agent_kind: r,
            source: n.source,
            source_class: u ? "hydrated" : "chrome",
            demand_to_usable_bucket: lQv(n.timeToFirstUsableMs),
            ...k6s(e)
          };
        return l.distribution({
          stat: "renderer.composer.menu_source_access.time_to_first_usable_ms",
          value: n.timeToFirstUsableMs,
          tags: d
        }), e.kind === "idle" || !u || e.firstRowMilestone === "data_row" ? e : (e.firstRowMilestone === "none" && (l.distribution({
          stat: "renderer.composer.menu_access.time_to_first_hydrated_ms",
          value: n.timeToFirstUsableMs,
          tags: d
        }), e.kind === "active_claimed" && l.distribution({
          stat: "renderer.composer.menu_source_access.context_to_first_usable_ms",
          value: sXv(e.contextSnapshot, o),
          tags: d
        })), c(n.source) ? (l.distribution({
          stat: "renderer.composer.menu_access.time_to_first_data_row_ms",
          value: n.timeToFirstUsableMs,
          tags: d
        }), {
          ...e,
          firstRowMilestone: "data_row"
        }) : {
          ...e,
          firstRowMilestone: "hydrated"
        });
      }
    case "typed_result":
      {
        const u = {
          menu: i,
          agent_kind: r,
          outcome: n.outcome,
          ...k6s(e)
        };
        return l.increment({
          stat: "renderer.composer.menu_access.typed_result",
          value: 1,
          tags: u
        }), n.outcome === "result" && l.distribution({
          stat: "renderer.composer.menu_access.time_to_first_typed_result_ms",
          value: n.timeSinceTypedMs,
          tags: {
            ...u,
            source: n.source,
            demand_to_usable_bucket: lQv(n.timeSinceTypedMs)
          }
        }), e;
      }
    case "access_completed":
      {
        const u = {
          menu: i,
          agent_kind: r,
          outcome: n.outcome,
          had_hydrated_row: n.availableSources.some(w6s) ? "true" : "false",
          had_data_row: n.availableSources.some(c) ? "true" : "false",
          ...k6s(e)
        };
        l.increment({
          stat: "renderer.composer.menu_access.completed",
          value: 1,
          tags: u
        }), l.distribution({
          stat: "renderer.composer.menu_access.duration_ms",
          value: n.durationMs,
          tags: u
        });
        const d = new Set(n.availableSources);
        for (const h of hQv[i]) d.has(h) || l.increment({
          stat: "renderer.composer.menu_source_access.absent_at_close",
          value: 1,
          tags: {
            menu: i,
            agent_kind: r,
            source: h,
            outcome: n.outcome,
            ...k6s(e)
          }
        });
        return {
          kind: "idle"
        };
      }
    default:
      return n;
  }
}
var uQv,
  w6s,
  dQv,
  hQv,
  mgC = L({
    "menu-access-metrics.js"() {
      "use strict";

      E(), lzl(), U7i(), uQv = new Set(["mode", "action"]), w6s = t => !uQv.has(t), dQv = {
        slash: w6s,
        mention: azl
      }, hQv = {
        slash: ["skill", "command", "subagent"],
        mention: []
      };
    }
  });
import { c as fgC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as ggC, useRef as pQv } from "./react-runtime/react/esm-index-production.js";
function vgC(t) {
  const e = fgC(25),
    {
      agentReference: n,
      analyticsService: i,
      armWindowInitialMenuAccessContext: r,
      authenticationService: s,
      menuAccessContextService: o,
      metricsService: a
    } = t;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    kind: "idle"
  }, e[0] = l) : l = e[0];
  const c = pQv(l);
  let u;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    kind: "idle"
  }, e[1] = u) : u = e[1];
  const d = pQv(u),
    h = n.composerDataHandle.data.composerId;
  let p, f;
  e[2] !== n.header.id || e[3] !== r || e[4] !== o ? (p = () => {
    r && o.armWindowInitialContext(n.header.id, performance.now());
  }, f = [n.header.id, r, o], e[2] = n.header.id, e[3] = r, e[4] = o, e[5] = p, e[6] = f) : (p = e[5], f = e[6]), ggC(p, f);
  let g;
  e[7] !== n.header.id || e[8] !== n.header.source || e[9] !== i || e[10] !== s || e[11] !== h || e[12] !== o || e[13] !== a ? (g = k => {
    const w = oQv(s.granularPrivacyModeRawEnum()),
      T = I => ({
        surface: "glass",
        sessionId: I.sessionId,
        rankerVersion: I.rankerVersion,
        menuVariant: "glass",
        itemCount: I.itemCount,
        visibleItemCount: I.visibleItemCount,
        visibleItemsJson: w ? I.visibleItemsJson : "[]",
        composerId: h
      });
    e: switch (k.kind) {
      case "access_started":
      case "source_available":
      case "access_completed":
        {
          c.current = cQv({
            state: c.current,
            event: k,
            menu: "slash",
            agentKind: _fl(n.header.source),
            targetId: n.header.id,
            nowMs: performance.now(),
            contextService: o,
            metricsService: a
          });
          break e;
        }
      case "opened":
        {
          i.trackEvent("slash_menu.opened", T(k));
          break e;
        }
      case "selected":
        {
          i.trackEvent("slash_menu.selected", {
            ...T(k),
            itemId: w ? k.itemId : "",
            itemKey: w ? k.itemKey : "",
            itemType: k.itemType,
            sectionTitle: w ? k.sectionTitle : void 0,
            rank: k.rank,
            queryLength: k.queryLength,
            queryChangeCount: k.queryChangeCount,
            timeToSelectMs: k.timeToSelectMs,
            selectionMethod: k.selectionMethod,
            slashSubjectKey: w || k.syncEligible && k.repoScopeId === void 0 ? k.slashSubjectKey : void 0,
            syncEligible: w || k.syncEligible && k.repoScopeId === void 0 ? k.syncEligible : !1,
            repoScopeId: w ? k.repoScopeId : void 0
          });
          break e;
        }
      case "abandoned":
        {
          i.trackEvent("slash_menu.abandoned", {
            ...T(k),
            queryLength: k.queryLength,
            queryChangeCount: k.queryChangeCount,
            openDurationMs: k.openDurationMs,
            availableSourcesJson: k.availableSourcesJson
          });
          break e;
        }
      default:
        return k;
    }
  }, e[7] = n.header.id, e[8] = n.header.source, e[9] = i, e[10] = s, e[11] = h, e[12] = o, e[13] = a, e[14] = g) : g = e[14];
  const _ = g;
  let b;
  e[15] !== n.header.id || e[16] !== n.header.source || e[17] !== i || e[18] !== h || e[19] !== o || e[20] !== a ? (b = k => {
    const w = T => ({
      surface: "glass",
      sessionId: T.sessionId,
      rankerVersion: T.rankerVersion,
      scope: T.scope,
      itemCount: T.itemCount,
      visibleItemCount: T.visibleItemCount,
      visibleItemTypesJson: T.visibleItemTypesJson,
      composerId: h
    });
    e: switch (k.kind) {
      case "access_started":
      case "source_available":
      case "access_completed":
      case "typed_result":
        {
          (k.kind === "access_started" || k.kind === "access_completed") && GcC(n.header.id, k.kind === "access_started"), d.current = cQv({
            state: d.current,
            event: k,
            menu: "mention",
            agentKind: _fl(n.header.source),
            targetId: n.header.id,
            nowMs: performance.now(),
            contextService: o,
            metricsService: a
          });
          break e;
        }
      case "opened":
        {
          i.trackEvent("mention_menu.opened", w(k));
          break e;
        }
      case "selected":
        {
          i.trackEvent("mention_menu.selected", {
            ...w(k),
            itemType: k.itemType,
            rank: k.rank,
            queryLength: k.queryLength,
            queryChangeCount: k.queryChangeCount,
            timeToSelectMs: k.timeToSelectMs,
            selectionMethod: k.selectionMethod
          });
          break e;
        }
      case "abandoned":
        {
          i.trackEvent("mention_menu.abandoned", {
            ...w(k),
            queryLength: k.queryLength,
            queryChangeCount: k.queryChangeCount,
            openDurationMs: k.openDurationMs,
            availableSourcesJson: k.availableSourcesJson
          });
          break e;
        }
      default:
        return k;
    }
  }, e[15] = n.header.id, e[16] = n.header.source, e[17] = i, e[18] = h, e[19] = o, e[20] = a, e[21] = b) : b = e[21];
  const y = b;
  let S;
  return e[22] !== y || e[23] !== _ ? (S = {
    handleSlashMenuTelemetry: _,
    handleMentionMenuTelemetry: y
  }, e[22] = y, e[23] = _, e[24] = S) : S = e[24], S;
}
var _gC = L({
  "use-prompt-menu-telemetry.react.js"() {
    "use strict";

    E(), S6s(), Tus(), Vzv(), mgC();
  }
});
function upc(t) {
  return (t.source === "local" || t.source === "cloud") && !jf(t) && (t.subagentParentId === void 0 || t.subagentParentId.length === 0);
}
function mQv(t) {
  return fGe(t);
}
function dpc(t) {
  const e = LCe({
    appearance: t.projectAppearance?.value,
    generatedIcon: t.projectIcon?.value
  });
  return {
    name: e.icon,
    color: e.colorId === "default" ? "secondary" : e.colorId
  };
}
var gtn = L({
  "agent-appearance.js"() {
    "use strict";

    E(), lp(), Rt(), Fb();
  }
});
import { c as Y7i } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as bgC, useState as ygC } from "./react-runtime/react/esm-index-production.js";
import { jsx as r7e, Fragment as SgC, jsxs as kgC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function fQv(t, e) {
  const n = t.payload;
  if (n?.case === "pastChatSelection") return e(n.agentId);
}
function wgC(t, e) {
  const n = Y7i(9),
    i = t.id;
  let r;
  n[0] !== i ? (r = () => gFn.has(i) ? {
    id: i,
    prompt: gFn.get(i)
  } : void 0, n[0] = i, n[1] = r) : r = n[1];
  const [s, o] = ygC(r);
  let a, l;
  n[2] !== i || n[3] !== t || n[4] !== e ? (a = () => {
    if (!e || gFn.has(i)) return;
    let d = !1,
      h,
      p = vQv;
    const f = () => {
      const g = () => {
        d || (p = p - 1, p > 0 ? h = $l(f, _Qv) : o({
          id: i,
          prompt: void 0
        }));
      };
      e(t).then(_ => {
        if (!d) {
          if (_ === void 0) {
            g();
            return;
          }
          gFn.set(i, _), o({
            id: i,
            prompt: _
          });
        }
      }).catch(g);
    };
    return f(), () => {
      d = !0, h?.dispose();
    };
  }, l = [i, t, e], n[2] = i, n[3] = t, n[4] = e, n[5] = a, n[6] = l) : (a = n[5], l = n[6]), bgC(a, l);
  let c;
  n[7] !== i ? (c = gFn.get(i), n[7] = i, n[8] = c) : c = n[8];
  const u = c;
  return u !== void 0 ? u : s?.id === i ? s.prompt : void 0;
}
function CgC(t) {
  const e = Y7i(3),
    {
      prompt: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = r7e($t, {
    color: "tertiary",
    name: "chat-bubble",
    size: "sm"
  }), e[0] = i) : i = e[0];
  let r;
  return e[1] !== n ? (r = r7e(E7l, {
    hasSecondary: !0,
    icon: i,
    children: r7e("div", {
      className: "glass-78zum5 glass-dt5ytf glass-137clkk glass-euugli glass-azqhv0",
      children: r7e(Jt, {
        as: "div",
        color: "secondary",
        rootStyle: bQv.promptText,
        size: "sm",
        children: n
      })
    })
  }), e[1] = n, e[2] = r) : r = e[2], r;
}
function gQv(t) {
  const e = Y7i(12),
    {
      title: n,
      rows: i,
      firstPrompt: r
    } = t;
  let s;
  e[0] !== r ? (s = r !== void 0 ? r7e(CgC, {
    prompt: r
  }) : void 0, e[0] = r, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== n ? (a = r7e(T7l, {
    title: n
  }), e[2] = n, e[3] = a) : a = e[3];
  const l = a;
  let c;
  e[4] !== o || e[5] !== l ? (c = o !== void 0 ? kgC(SgC, {
    children: [l, o]
  }) : l, e[4] = o, e[5] = l, e[6] = c) : c = e[6];
  const u = c;
  if (i !== void 0) {
    let h;
    return e[7] !== u || e[8] !== i ? (h = r7e(yTs, {
      detailRows: i,
      leading: u
    }), e[7] = u, e[8] = i, e[9] = h) : h = e[9], h;
  }
  let d;
  return e[10] !== u ? (d = r7e("div", {
    className: "glass-78zum5 glass-dt5ytf glass-pkkfsy",
    children: u
  }), e[10] = u, e[11] = d) : d = e[11], d;
}
function TgC(t) {
  const e = Y7i(4),
    {
      header: n,
      title: i,
      firstPrompt: r
    } = t,
    s = v7l(n);
  let o;
  return e[0] !== r || e[1] !== s || e[2] !== i ? (o = r7e(gQv, {
    firstPrompt: r,
    rows: s,
    title: i
  }), e[0] = r, e[1] = s, e[2] = i, e[3] = o) : o = e[3], o;
}
function EgC(t) {
  const e = Y7i(17),
    {
      item: n,
      resolveFirstPrompt: i
    } = t,
    r = Qe(oa),
    s = zu(r.agents),
    o = n.payload?.case === "pastChatSelection" ? n.payload.agentId : void 0;
  let a;
  e[0] !== o ? (a = o !== void 0 && wc(o) ? [o] : [], e[0] = o, e[1] = a) : a = e[1];
  const c = sZt(a, r, "header");
  let u;
  e[2] !== s || e[3] !== c ? (u = b => s.find(y => y.id === b) ?? c.headersById.get(b), e[2] = s, e[3] = c, e[4] = u) : u = e[4];
  let d;
  e[5] !== n || e[6] !== u ? (d = fQv(n, u), e[5] = n, e[6] = u, e[7] = d) : d = e[7];
  const h = d,
    p = wgC(n, i);
  let f;
  e[8] !== n.label ? (f = n.label.trim() || "Past chat", e[8] = n.label, e[9] = f) : f = e[9];
  const g = f;
  if (h === void 0) {
    let b;
    return e[10] !== p || e[11] !== g ? (b = r7e(gQv, {
      firstPrompt: p,
      rows: void 0,
      title: g
    }), e[10] = p, e[11] = g, e[12] = b) : b = e[12], b;
  }
  let _;
  return e[13] !== p || e[14] !== h || e[15] !== g ? (_ = r7e(TgC, {
    firstPrompt: p,
    header: h,
    title: g
  }), e[13] = p, e[14] = h, e[15] = g, e[16] = _) : _ = e[16], _;
}
var gFn,
  vQv,
  _Qv,
  bQv,
  IgC = L({
    "glass-past-chat-mention-tooltip.react.js"() {
      "use strict";

      E(), Rt(), Xn(), mp(), ul(), o6s(), kd(), Yn(), STs(), _7l(), gFn = new Map(), vQv = 4, _Qv = 500, bQv = {
        promptText: {
          khDVqt: "glass-126k92a",
          kHjlTd: "glass-1mzt3pk",
          $$css: !0
        }
      };
    }
  });
import { c as xgC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function vFn(t) {
  const e = xgC(8),
    n = jf(t);
  let i;
  e[0] !== t ? (i = upc(t), e[0] = t, e[1] = i) : i = e[1];
  const r = i,
    s = Gm(n || r ? t.projectAppearance : void 0),
    o = Gm(n ? t.projectIcon : void 0);
  if (n) {
    let l;
    return e[2] !== o || e[3] !== s ? (l = LCe({
      appearance: s,
      generatedIcon: o
    }), e[2] = o, e[3] = s, e[4] = l) : l = e[4], l;
  }
  let a;
  return e[5] !== r || e[6] !== s ? (a = r ? mQv(s) : void 0, e[5] = r, e[6] = s, e[7] = a) : a = e[7], a;
}
var C6s = L({
  "use-agent-leading-icon-appearance.react.js"() {
    "use strict";

    E(), lp(), gtn(), Fb(), kd();
  }
});
import { c as yQv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as T6s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hpc(t) {
  const e = yQv(2),
    {
      header: n
    } = t,
    i = vFn(n);
  let r;
  return e[0] !== i ? (r = i === void 0 ? null : T6s(Lne, {
    size: "sm",
    value: i
  }), e[0] = i, e[1] = r) : r = e[1], r;
}