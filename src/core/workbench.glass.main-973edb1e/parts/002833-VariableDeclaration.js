var MZv,
  DZv,
  NZv,
  E_C = L({
    "use-design-mode-annotation.react.js"() {
      "use strict";

      E(), Rt(), ice(), R_(), qn(), Ns(), Xn(), fo(), Ri(), h7(), Zpe(), iS(), Zie(), KI(), LJ(), ul(), oS(), Ss(), qf(), BT(), q5n(), WvC(), VvC(), r7i(), n8i(), Luc(), WA(), xc(), dy(), Adt(), O6s(), Dp(), Dw(), d5n(), hee(), ree(), Oie(), Cu(), e3e(), dx(), y_C(), Sut(), Rdt(), I2t(), EZv(), O3s(), Sdt(), S_C(), k_C(), I6s(), Rpc(), tVl(), Yn(), MZv = 150, DZv = 500, NZv = {
        parent: "cursor-design-select-parent",
        "first-child": "cursor-design-select-first-child",
        "next-sibling": "cursor-design-select-next-sibling",
        "previous-sibling": "cursor-design-select-previous-sibling"
      };
    }
  });
function LZv(t, e) {
  return {
    top: t.top * e,
    left: t.left * e,
    width: t.width * e,
    height: t.height * e
  };
}
var OZv,
  I_C = L({
    "design-annotation-anchor-store.js"() {
      "use strict";

      E(), OZv = class {
        constructor() {
          this.snapshot = new Map(), this.report = [], this.scale = 1, this.listeners = new Set(), this.subscribe = t => (this.listeners.add(t), () => {
            this.listeners.delete(t);
          }), this.getSnapshot = () => this.snapshot;
        }
        clear() {
          this.apply([], 1);
        }
        apply(t, e) {
          this.report = t, this.scale = e;
          const n = new Map();
          for (const i of t) {
            const r = i.rects.map(o => o ? LZv(o, e) : null),
              s = r.find(o => o !== null) ?? null;
            n.set(i.id, {
              rects: r,
              badgeRect: s ?? (i.lastKnownRect ? LZv(i.lastKnownRect, e) : null),
              detached: s === null
            });
          }
          this.snapshot = n;
          for (const i of this.listeners) i();
        }
        rescale(t) {
          t !== this.scale && this.apply(this.report, t);
        }
      };
    }
  });
import { c as x_C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as FZv, useLayoutEffect as Mpc, useRef as Dpc, useState as BZv, useSyncExternalStore as UZv } from "./react-runtime/react/esm-index-production.js";
function Npc(t, e) {
  guc(t, {
    slot: "queue",
    edits: voC(e)
  }).catch(() => {}), pzw(t, hzw(e)).catch(() => {});
}
function A_C(t) {
  const e = x_C(61),
    {
      agentId: n,
      browserId: i,
      enabled: r,
      openOverDraft: s,
      documentVersion: o,
      isPickerInitializing: a,
      managerRef: l,
      pageScale: c,
      annotationAnchorsRef: u
    } = t,
    d = Qe(cK),
    h = rZv(n);
  let p;
  e[0] !== i || e[1] !== r || e[2] !== h ? (p = r ? h.filter(le => le.browserId === i) : [], e[0] = i, e[1] = r, e[2] = h, e[3] = p) : p = e[3];
  const f = p,
    [g] = BZv(F_C),
    [_, b] = BZv(null);
  let y;
  e[4] !== g || e[5] !== _ ? (y = () => _ === null || !!g.getSnapshot().get(_)?.badgeRect, e[4] = g, e[5] = _, e[6] = y) : y = e[6];
  const S = UZv(g.subscribe, y);
  _ !== null && (!S || !f.some(le => le.id === _)) && b(null);
  const k = Dpc(o);
  let w, T;
  e[7] !== g || e[8] !== o ? (w = () => {
    k.current !== o && (k.current = o, g.clear());
  }, T = [g, o], e[7] = g, e[8] = o, e[9] = w, e[10] = T) : (w = e[9], T = e[10]), Mpc(w, T);
  const I = Dpc(a);
  let A, P;
  e[11] !== a ? (A = () => {
    I.current = a;
  }, P = [a], e[11] = a, e[12] = A, e[13] = P) : (A = e[12], P = e[13]), Mpc(A, P);
  let M, N;
  e[14] !== n || e[15] !== g || e[16] !== u || e[17] !== l || e[18] !== c || e[19] !== d ? (M = () => {
    if (u) return u.current = le => {
      if (I.current) return;
      const ce = l.current,
        ae = d.getQueue(n).items,
        de = le.map(pe => {
          const me = ae.find(be => be.id === pe.id);
          if (me?.kind !== "region") return pe;
          const fe = be => be ? lzw(me.region, be) : null;
          return {
            ...pe,
            rects: pe.rects.length > 0 ? [fe(pe.rects[0])] : [],
            lastKnownRect: fe(pe.lastKnownRect)
          };
        }),
        ue = c ? 1 / c.get() : ce ? h5n(ce) : 1;
      g.apply(de, ue);
    }, () => {
      u.current = O_C;
    };
  }, N = [n, g, u, l, c, d], e[14] = n, e[15] = g, e[16] = u, e[17] = l, e[18] = c, e[19] = d, e[20] = M, e[21] = N) : (M = e[20], N = e[21]), Mpc(M, N);
  let O, U;
  e[22] !== g || e[23] !== c ? (U = le => {
    c && le.add(lF(c, ce => g.rescale(1 / ce)));
  }, O = [g, c], e[22] = g, e[23] = c, e[24] = O, e[25] = U) : (O = e[24], U = e[25]), cx(U, O);
  const j = Dpc(!1);
  let $, H;
  e[26] !== f || e[27] !== r || e[28] !== a || e[29] !== l ? ($ = () => {
    const le = l.current;
    if (!(!le || a)) {
      if (!r) {
        j.current && (j.current = !1, Npc(le, []), EU(le, {
          type: "set-annotation-anchors",
          anchors: []
        }).catch(L_C));
        return;
      }
      j.current = !0, EU(le, {
        type: "set-annotation-anchors",
        anchors: f.map(D_C)
      }).catch(M_C), Npc(le, f);
    }
  }, H = [f, r, a, l], e[26] = f, e[27] = r, e[28] = a, e[29] = l, e[30] = $, e[31] = H) : ($ = e[30], H = e[31]), FZv($, H);
  let W, z;
  e[32] !== l ? (W = () => () => {
    const le = l.current;
    le && j.current && Npc(le, []);
  }, z = [l], e[32] = l, e[33] = W, e[34] = z) : (W = e[33], z = e[34]), FZv(W, z);
  let K;
  e[35] !== n || e[36] !== l || e[37] !== d ? (K = (le, ce) => {
    const ae = l.current;
    if (!ae) return;
    const de = d.getQueue(n).items.find(pe => pe.id === le),
      ue = de?.kind === "region" ? z4v(de.region) : void 0;
    EU(ae, {
      type: "scroll-annotation-into-view",
      id: le,
      behavior: ce,
      regionOffset: ue
    }).catch(P_C);
  }, e[35] = n, e[36] = l, e[37] = d, e[38] = K) : K = e[38];
  const G = K;
  let Y;
  e[39] !== s || e[40] !== G ? (Y = le => s(() => G(le, "smooth")), e[39] = s, e[40] = G, e[41] = Y) : Y = e[41];
  const Q = Y;
  let X;
  e[42] !== g || e[43] !== f ? (X = () => f.filter(le => {
    const ce = g.getSnapshot().get(le.id);
    return !!ce?.badgeRect && !ce.detached;
  }).map(R_C).join(" "), e[42] = g, e[43] = f, e[44] = X) : X = e[44];
  const ee = UZv(g.subscribe, X);
  let te, ie;
  e[45] !== n || e[46] !== r || e[47] !== s || e[48] !== ee || e[49] !== G || e[50] !== d ? (te = le => {
    if (!r) return;
    const ce = new Set(ee === "" ? [] : ee.split(" "));
    le.add(d.registerRevealTarget({
      agentId: n,
      pinnedIds: ce
    })), le.add(d.onDidRequestReveal(ae => {
      ae.agentId !== n || !ce.has(ae.id) || s(() => {
        G(ae.id, "instant"), b(ae.id);
      });
    }));
  }, ie = [n, r, s, ee, G, d], e[45] = n, e[46] = r, e[47] = s, e[48] = ee, e[49] = G, e[50] = d, e[51] = te, e[52] = ie) : (te = e[51], ie = e[52]), cx(te, ie);
  let re;
  e[53] !== s ? (re = le => {
    if (le === null) {
      b(null);
      return;
    }
    s(() => b(le));
  }, e[53] = s, e[54] = re) : re = e[54];
  const se = re;
  let oe;
  return e[55] !== g || e[56] !== f || e[57] !== se || e[58] !== _ || e[59] !== Q ? (oe = {
    annotations: f,
    anchorStore: g,
    openAnnotationId: _,
    openAnnotation: se,
    scrollToAnnotation: Q
  }, e[55] = g, e[56] = f, e[57] = se, e[58] = _, e[59] = Q, e[60] = oe) : oe = e[60], oe;
}
function R_C(t) {
  return t.id;
}
function P_C() {}
function M_C() {}
function D_C(t) {
  return {
    id: t.id,
    elements: q4v(t).map(N_C)
  };
}
function N_C(t) {
  return {
    uid: t.uniqueId,
    tagName: t.tagName,
    id: t.id,
    className: t.className,
    innerText: t.innerText
  };
}
function L_C() {}
function O_C() {}
function F_C() {
  return new OZv();
}
var B_C = L({
  "use-design-annotation-pins.react.js"() {
    "use strict";

    E(), Qc(), WA(), Yn(), d5n(), hee(), U3s(), Rdt(), I2t(), Sdt(), I_C(), n8i();
  }
});
import { c as U_C } from "./react-runtime/react/esm-compiler-runtime-production.js";
function j_C(t, e) {
  const n = U_C(21),
    {
      annotateChrome: i,
      annotationAnchorsRef: r,
      browserId: s,
      hasLoadError: o,
      isPageLoading: a,
      managerRef: l,
      pageDocument: c,
      promptContext: u,
      pageScale: d
    } = t,
    h = a === !0 || o === !0;
  let p;
  n[0] !== i || n[1] !== s || n[2] !== l || n[3] !== d || n[4] !== u || n[5] !== h || n[6] !== e ? (p = {
    ...e,
    browserId: s,
    managerRef: l,
    pageScale: d,
    promptContext: u,
    annotateChrome: i,
    isPageSuspended: h
  }, n[0] = i, n[1] = s, n[2] = l, n[3] = d, n[4] = u, n[5] = h, n[6] = e, n[7] = p) : p = n[7];
  const f = T_C(p),
    g = i !== void 0 && o !== !0;
  let _;
  n[8] !== r || n[9] !== s || n[10] !== f.openOverDraft || n[11] !== l || n[12] !== c.isPickerInitializing || n[13] !== c.version || n[14] !== d || n[15] !== g || n[16] !== e.agentReference.header.id ? (_ = {
    agentId: e.agentReference.header.id,
    browserId: s,
    enabled: g,
    openOverDraft: f.openOverDraft,
    documentVersion: c.version,
    isPickerInitializing: c.isPickerInitializing,
    managerRef: l,
    pageScale: d,
    annotationAnchorsRef: r
  }, n[8] = r, n[9] = s, n[10] = f.openOverDraft, n[11] = l, n[12] = c.isPickerInitializing, n[13] = c.version, n[14] = d, n[15] = g, n[16] = e.agentReference.header.id, n[17] = _) : _ = n[17];
  const b = A_C(_);
  let y;
  return n[18] !== f || n[19] !== b ? (y = {
    draft: f,
    pins: b
  }, n[18] = f, n[19] = b, n[20] = y) : y = n[20], y;
}
var $_C = L({
  "use-browser-design-mode-annotate.react.js"() {
    "use strict";

    E(), E_C(), B_C();
  }
});
function H_C(t) {
  const e = r => t.annotateChrome && Vc(t.target) && t.target.closest(r) !== null,
    n = e($Zv),
    i = n || e(jZv);
  return t.queueOwnsEscape || n ? "pass-through" : t.markupStrokeActive ? "cancel-stroke" : t.markupToolHeld ? "put-down-tool" : t.textEditing && !i ? "revert-text-edit" : t.draftOpen ? "cancel-draft" : t.editorOpen ? "close-editor" : i ? "pass-through" : "exit";
}
var jZv,
  $Zv,
  W_C = L({
    "design-mode-escape.js"() {
      "use strict";

      E(), qn(), jZv = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])', $Zv = '[role="menu"], [role="listbox"], [role="dialog"], [role="alertdialog"], [aria-expanded="true"], [data-design-owns-escape], [data-block-global-shortcuts=""], [data-block-global-shortcuts~="Escape"]';
    }
  });
import { c as G_C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as q_C, useEffectEvent as z_C } from "./react-runtime/react/esm-index-production.js";
function V_C(t) {
  const e = G_C(21),
    {
      enabled: n,
      rootRef: i,
      markupToolHeld: r,
      textEditing: s,
      editorOpen: o,
      draftOpen: a,
      annotateChromeOn: l,
      onPutDownMarkupTool: c,
      onRevertTextEdit: u,
      onCloseEditor: d,
      onCancelDraft: h,
      onExit: p
    } = t;
  let f;
  e[0] !== l || e[1] !== a || e[2] !== o || e[3] !== r || e[4] !== h || e[5] !== d || e[6] !== p || e[7] !== c || e[8] !== u || e[9] !== i || e[10] !== s ? (f = y => {
    const S = H_C({
      queueOwnsEscape: l && Qr(i.current).document.querySelector(HZv) !== null,
      markupStrokeActive: (i.current?.querySelector(WZv) ?? null) !== null,
      markupToolHeld: r,
      textEditing: s,
      editorOpen: o,
      draftOpen: a,
      annotateChrome: l,
      target: y.target
    });
    if (S === "pass-through" || (y.preventDefault(), y.stopPropagation(), S === "cancel-stroke")) return;
    ({
      "put-down-tool": c,
      "revert-text-edit": u,
      "close-editor": d,
      "cancel-draft": h,
      exit: p
    })[S]();
  }, e[0] = l, e[1] = a, e[2] = o, e[3] = r, e[4] = h, e[5] = d, e[6] = p, e[7] = c, e[8] = u, e[9] = i, e[10] = s, e[11] = f) : f = e[11];
  const g = z_C(f);
  let _;
  e[12] !== l || e[13] !== n || e[14] !== g || e[15] !== i ? (_ = () => {
    if (!n) return;
    const y = k => {
        k.key !== "Escape" || k.defaultPrevented || k.isComposing || k.keyCode === 229 || g(k);
      },
      S = l ? Qr(i.current) : Ut;
    return S.addEventListener("keydown", y, {
      capture: !0
    }), () => S.removeEventListener("keydown", y, {
      capture: !0
    });
  }, e[12] = l, e[13] = n, e[14] = g, e[15] = i, e[16] = _) : _ = e[16];
  let b;
  e[17] !== l || e[18] !== n || e[19] !== i ? (b = [l, n, i], e[17] = l, e[18] = n, e[19] = i, e[20] = b) : b = e[20], q_C(_, b);
}
var HZv,
  WZv,
  K_C = L({
    "use-design-mode-escape.react.js"() {
      "use strict";

      E(), qn(), Ns(), W_C(), HZv = "[data-design-annotation-queue]", WZv = "[data-design-markup-stroke]";
    }
  });
import { c as Y_C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as X_C, useEffectEvent as Q_C } from "./react-runtime/react/esm-index-production.js";
function Z_C(t) {
  const e = Y_C(9),
    {
      enabled: n,
      rootRef: i,
      traverseHover: r
    } = t;
  let s;
  e[0] !== r ? (s = c => {
    c.key !== "ArrowUp" && c.key !== "ArrowDown" || c.defaultPrevented || c.altKey || c.ctrlKey || c.metaKey || c.shiftKey || Vc(c.target) && MIr({
      element: c.target,
      includeContentEditable: !0
    }) || r(c.key === "ArrowUp" ? "up" : "down") && c.preventDefault();
  }, e[0] = r, e[1] = s) : s = e[1];
  const o = Q_C(s);
  let a;
  e[2] !== n || e[3] !== o || e[4] !== i ? (a = () => {
    if (!n) return;
    const c = Qr(i.current);
    return c.addEventListener("keydown", o), () => c.removeEventListener("keydown", o);
  }, e[2] = n, e[3] = o, e[4] = i, e[5] = a) : a = e[5];
  let l;
  e[6] !== n || e[7] !== i ? (l = [n, i], e[6] = n, e[7] = i, e[8] = l) : l = e[8], X_C(a, l);
}
var J_C = L({
  "use-design-mode-hover-traversal.react.js"() {
    "use strict";

    E(), qn();
  }
});
import { c as Lpc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as ebC, useLayoutEffect as GZv, useRef as tbC, useState as nbC } from "./react-runtime/react/esm-index-production.js";
import { jsx as qZv, jsxs as ibC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function zZv(t) {
  const e = t.trim();
  return e.endsWith("ms") ? Number.parseFloat(e) : e.endsWith("s") ? Number.parseFloat(e) * 1e3 : 0;
}
function rbC(t) {
  const e = t.ownerDocument.defaultView?.getComputedStyle(t);
  if (!e) return 0;
  const n = e.transitionDuration.split(","),
    i = e.transitionDelay.split(","),
    r = Math.max(n.length, i.length);
  let s = 0;
  for (let o = 0; o < r; o++) {
    const a = zZv(n[o % n.length] ?? "0s"),
      l = zZv(i[o % i.length] ?? "0s");
    s = Math.max(s, a + l);
  }
  return s;
}
function VZv(t) {
  return t.ownerDocument.visibilityState === "hidden" || t.getClientRects().length === 0 || rbC(t) === 0;
}
function sbC(t, e, n) {
  const i = Lpc(12),
    r = tbC(!1);
  let s;
  i[0] !== n ? (s = () => {
    r.current || (r.current = !0, n());
  }, i[0] = n, i[1] = s) : s = i[1];
  const o = s;
  let a, l;
  i[2] !== t || i[3] !== e || i[4] !== o ? (a = () => {
    if (t !== "exiting") {
      r.current = !1;
      return;
    }
    const h = e.current;
    if (!h || VZv(h)) {
      o();
      return;
    }
    const p = h.ownerDocument,
      f = () => {
        VZv(h) && o();
      },
      g = new (Qr(h).ResizeObserver)(f);
    return g.observe(h), p.addEventListener("visibilitychange", f), () => {
      g.disconnect(), p.removeEventListener("visibilitychange", f);
    };
  }, l = [t, e, o], i[2] = t, i[3] = e, i[4] = o, i[5] = a, i[6] = l) : (a = i[5], l = i[6]), ebC(a, l);
  let c;
  i[7] !== t || i[8] !== o ? (c = h => {
    t === "exiting" && h.target === h.currentTarget && h.nativeEvent.propertyName === "opacity" && o();
  }, i[7] = t, i[8] = o, i[9] = c) : c = i[9];
  const u = c;
  let d;
  return i[10] !== u ? (d = {
    onTransitionEnd: u,
    onTransitionCancel: u
  }, i[10] = u, i[11] = d) : d = i[11], d;
}
function KZv(t) {
  if (!t.parentElement || t.ownerDocument.visibilityState === "hidden" || t.getClientRects().length === 0) return;
  const e = Qr(t),
    n = t.ownerDocument.createElement("div");
  Object.assign(n.style, {
    position: "absolute",
    left: `${t.offsetLeft}px`,
    top: `${t.offsetTop}px`,
    width: `${t.offsetWidth}px`,
    height: `${t.offsetHeight}px`,
    zIndex: e.getComputedStyle(t).zIndex,
    cursor: "default"
  }), t.after(n), e.requestAnimationFrame(() => e.requestAnimationFrame(() => n.remove()));
}
function obC(t, e) {
  const n = Lpc(7);
  let i, r;
  n[0] !== t || n[1] !== e ? (i = () => {
    t === "exiting" && e.current && KZv(e.current);
  }, r = [t, e], n[0] = t, n[1] = e, n[2] = i, n[3] = r) : (i = n[2], r = n[3]), GZv(i, r);
  let s, o;
  n[4] !== e ? (s = () => {
    const a = e.current;
    return () => {
      a && Qr(a).getComputedStyle(a).pointerEvents !== "none" && KZv(a);
    };
  }, o = [e], n[4] = e, n[5] = s, n[6] = o) : (s = n[5], o = n[6]), GZv(s, o);
}
function abC(t) {
  const e = Lpc(25);
  let n, i, r, s, o, a;
  e[0] !== t ? ({
    phase: o,
    rootRef: a,
    onExitComplete: s,
    cssDock: i,
    children: n,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6]);
  const l = sbC(o, a, s);
  obC(o, a);
  const [c, u] = nbC(null);
  let d;
  e[7] !== i ? (d = i ?? {}, e[7] = i, e[8] = d) : d = e[8];
  const {
    width: h,
    height: p,
    onHoverSuppressedChange: f
  } = d;
  let g;
  e[9] !== c || e[10] !== p || e[11] !== f || e[12] !== h ? (g = c && h !== void 0 && p !== void 0 && f ? {
    element: c,
    width: h,
    height: p,
    onHoverSuppressedChange: f
  } : null, e[9] = c, e[10] = p, e[11] = f, e[12] = h, e[13] = g) : g = e[13];
  const _ = g;
  let b;
  e[14] !== n || e[15] !== _ ? (b = qZv(ZLs, {
    value: _,
    children: n
  }), e[14] = n, e[15] = _, e[16] = b) : b = e[16];
  let y;
  e[17] !== i ? (y = i && qZv("div", {
    ref: u,
    className: "glass-10l6tqk glass-10a8y8t glass-1of6sz5 glass-47corl"
  }), e[17] = i, e[18] = y) : y = e[18];
  let S;
  return e[19] !== r || e[20] !== l || e[21] !== a || e[22] !== b || e[23] !== y ? (S = ibC("div", {
    ...r,
    ...l,
    ref: a,
    children: [b, y]
  }), e[19] = r, e[20] = l, e[21] = a, e[22] = b, e[23] = y, e[24] = S) : S = e[24], S;
}
var lbC = L({
  "design-overlay-root.react.js"() {
    "use strict";

    E(), qn(), Euc();
  }
});
import { c as cbC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as o8i, useLayoutEffect as Opc, useRef as Fpc, useState as EFn } from "./react-runtime/react/esm-index-production.js";
import { createPortal as ubC } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as c7e, jsxs as G6s, Fragment as YZv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function IFn(t, e) {
  return t ? (t.current = e, () => {
    t.current = () => {};
  }) : () => {};
}