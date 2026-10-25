function faC(t) {
  const e = uqv(96),
    {
      annotation: n,
      ariaLabel: i,
      managerRef: r,
      onSubmit: s,
      onDelete: o,
      cssInspector: a
    } = t,
    l = eOs(null),
    c = eOs(null),
    u = eOs(null),
    [d, h] = dqv(null);
  let p;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    changes: null
  }, e[0] = p) : p = e[0];
  const f = eOs(p),
    g = hqv(n),
    _ = g !== void 0 && r !== void 0;
  let b;
  e[1] !== n.comment ? (b = vuc(n.comment), e[1] = n.comment, e[2] = b) : b = e[2];
  const y = b;
  let S;
  e[3] !== n.comment || e[4] !== _ ? (S = _ ? boC(n.comment) : pGv(n.comment), e[3] = n.comment, e[4] = _, e[5] = S) : S = e[5];
  const k = S,
    [w, T] = dqv(null),
    I = w ?? k.css,
    [A, P] = CYe("annotateSendImmediately");
  let M;
  e[6] !== n.comment || e[7] !== k || e[8] !== o || e[9] !== s ? (M = () => {
    const ye = u.current;
    if (!ye) return;
    const Te = yoC({
      comment: n.comment,
      card: k,
      typed: $Ge(ye),
      staged: f.current.changes
    });
    Te.trim().length === 0 ? o() : s(Te);
  }, e[6] = n.comment, e[7] = k, e[8] = o, e[9] = s, e[10] = M) : M = e[10];
  const N = M;
  let O;
  e[11] !== N ? (O = {
    onSubmitRequested: N
  }, e[11] = N, e[12] = O) : O = e[12];
  const U = Xxs(c, O),
    j = U.handleEditorChange;
  let $;
  e[13] !== k.prose || e[14] !== j || e[15] !== U.voiceOwnerId ? ($ = function (Te) {
    u.current = Te, tGv(Te, k.prose), j($Ge(Te));
    const Ce = IK0({
      isFocused: () => Te.view.hasFocus(),
      voiceOwnerId: U.voiceOwnerId
    }, Qr(Te.view.dom));
    Te.on("destroy", Ce), h(Te);
  }, e[13] = k.prose, e[14] = j, e[15] = U.voiceOwnerId, e[16] = $) : $ = e[16];
  const H = $;
  let W;
  e[17] !== j ? (W = () => {
    const ye = u.current;
    ye && j($Ge(ye));
  }, e[17] = j, e[18] = W) : W = e[18];
  const z = W,
    K = I.size > 0;
  let G, Y;
  e[19] !== d || e[20] !== K || e[21] !== o ? (G = ye => {
    const Te = l.current;
    Te && d && !K && ye.add(aoC(Te, d, () => o()));
  }, Y = [d, K, o], e[19] = d, e[20] = K, e[21] = o, e[22] = G, e[23] = Y) : (G = e[22], Y = e[23]), cx(G, Y);
  let Q;
  e[24] !== n.comment || e[25] !== d || e[26] !== K || e[27] !== U.hasContent ? (Q = d === null ? n.comment.trim().length > 0 : U.hasContent || K, e[24] = n.comment, e[25] = d, e[26] = K, e[27] = U.hasContent, e[28] = Q) : Q = e[28];
  const X = Q;
  let ee;
  e[29] !== X || e[30] !== U ? (ee = CGv({
    ...U,
    hasContent: X
  }), e[29] = X, e[30] = U, e[31] = ee) : ee = e[31];
  const te = ee,
    ie = n.kind === "region" ? n.images[0]?.file : void 0,
    re = a.snapshotFor(g?.uniqueId);
  let se;
  e[32] !== A ? (se = fnv({
    sendImmediately: A,
    isOnStack: !0
  }), e[32] = A, e[33] = se) : se = e[33];
  const oe = se;
  let le;
  e[34] === Symbol.for("react.memo_cache_sentinel") ? (le = {
    0: {},
    1: {
      className: "glass-1s85apg"
    }
  }, e[34] = le) : le = e[34];
  const ce = le[!!a.isInspecting(g?.uniqueId) << 0];
  let ae;
  e[35] !== _ || e[36] !== g || e[37] !== a ? (ae = _ ? () => a.open(g.uniqueId) : void 0, e[35] = _, e[36] = g, e[37] = a, e[38] = ae) : ae = e[38];
  let de;
  e[39] !== n.element || e[40] !== n.elements || e[41] !== n.kind || e[42] !== n.region || e[43] !== ie ? (de = n.kind === "region" ? VDe(qGv, {
    crop: ie,
    label: zGv(n.region.rect)
  }) : VDe(Ruc, {
    elements: n.kind === "element" ? n.elements : [n.element]
  }), e[39] = n.element, e[40] = n.elements, e[41] = n.kind, e[42] = n.region, e[43] = ie, e[44] = de) : de = e[44];
  let ue;
  e[45] !== o || e[46] !== ae || e[47] !== de ? (ue = VDe(EGv, {
    onDelete: o,
    onEditCss: ae,
    token: de
  }), e[45] = o, e[46] = ae, e[47] = de, e[48] = ue) : ue = e[48];
  let pe;
  e[49] !== i || e[50] !== z || e[51] !== H ? (pe = VDe(uk.Editor, {
    ariaLabel: i,
    onChange: z,
    onEditorReady: H,
    placeholder: "Describe the change",
    plainText: !0
  }), e[49] = i, e[50] = z, e[51] = H, e[52] = pe) : pe = e[52];
  let me;
  e[53] !== I ? (me = VDe(AGv, {
    changes: I
  }), e[53] = I, e[54] = me) : me = e[54];
  let fe;
  e[55] !== te.shown || e[56] !== te.showsSwitch || e[57] !== X || e[58] !== A || e[59] !== P || e[60] !== oe || e[61] !== U.handleCancelClick || e[62] !== U.handleMicClick || e[63] !== U.handleMicHoldEnd || e[64] !== U.handleMicHoldStart || e[65] !== U.handleStopClick || e[66] !== U.isActivating || e[67] !== U.isProcessing || e[68] !== U.isRecording || e[69] !== U.recordingDuration || e[70] !== U.stream ? (fe = te.shown && Duc(uk.Toolbar, {
    children: [VDe(uk.Toolbar.Left, {
      children: te.showsSwitch && VDe(Suc, {
        onSendImmediatelyChange: P,
        sendImmediately: A
      })
    }), VDe(uk.Toolbar.Right, {
      children: VDe(dWl, {
        hasContent: X,
        isActivating: U.isActivating,
        isProcessing: U.isProcessing,
        isRecording: U.isRecording,
        onCancelClick: U.handleCancelClick,
        onMicClick: U.handleMicClick,
        onMicHoldEnd: U.handleMicHoldEnd,
        onMicHoldStart: U.handleMicHoldStart,
        onStopClick: U.handleStopClick,
        primarySubmitAction: oe,
        recordingDuration: U.recordingDuration,
        stream: U.stream,
        submitTooltipShortcut: "Enter"
      })
    })]
  }), e[55] = te.shown, e[56] = te.showsSwitch, e[57] = X, e[58] = A, e[59] = P, e[60] = oe, e[61] = U.handleCancelClick, e[62] = U.handleMicClick, e[63] = U.handleMicHoldEnd, e[64] = U.handleMicHoldStart, e[65] = U.handleStopClick, e[66] = U.isActivating, e[67] = U.isProcessing, e[68] = U.isRecording, e[69] = U.recordingDuration, e[70] = U.stream, e[71] = fe) : fe = e[71];
  let be;
  e[72] !== N || e[73] !== ue || e[74] !== pe || e[75] !== me || e[76] !== fe ? (be = Duc(uk, {
    compactOverride: "toolbar",
    onSubmit: N,
    ref: c,
    stylexStyles: $Ls,
    variant: "compact",
    children: [ue, pe, me, fe]
  }), e[72] = N, e[73] = ue, e[74] = pe, e[75] = me, e[76] = fe, e[77] = be) : be = e[77];
  let ge;
  e[78] !== ce || e[79] !== be ? (ge = VDe("div", {
    ...ce,
    children: be
  }), e[78] = ce, e[79] = be, e[80] = ge) : ge = e[80];
  let _e;
  e[81] !== k.css || e[82] !== y || e[83] !== g || e[84] !== a || e[85] !== re || e[86] !== r || e[87] !== P || e[88] !== T || e[89] !== oe || e[90] !== N || e[91] !== j ? (_e = re && g && r && VDe(tqv, {
    committed: y,
    element: g,
    handoffRef: f,
    isShown: a.isShown,
    managerRef: r,
    onBack: () => {
      a.close();
      const ye = u.current;
      if (ye && f.current.changes !== null) {
        const Te = $Ge(ye),
          Ce = k.css.size === 0 && y.size > 0,
          De = mGv(Ce ? hGv(Te) : Te);
        De !== Te && (tGv(ye, De), j(De));
      }
      ye?.commands.focus("end");
    },
    onSendImmediatelyChange: P,
    onStagedChange: T,
    onSubmit: N,
    snapshot: re,
    submitAction: oe
  }), e[81] = k.css, e[82] = y, e[83] = g, e[84] = a, e[85] = re, e[86] = r, e[87] = P, e[88] = T, e[89] = oe, e[90] = N, e[91] = j, e[92] = _e) : _e = e[92];
  let Ee;
  return e[93] !== ge || e[94] !== _e ? (Ee = Duc("div", {
    ref: l,
    children: [ge, _e]
  }), e[93] = ge, e[94] = _e, e[95] = Ee) : Ee = e[95], Ee;
}
function gaC(t) {
  const e = uqv(3),
    n = maC(pqv);
  let i;
  return e[0] !== t || e[1] !== n ? (i = n(t), e[0] = t, e[1] = n, e[2] = i) : i = e[2], i;
}
var pqv,
  vaC = L({
    "design-annotation-note-field.react.js"() {
      "use strict";

      E(), Rt(), qn(), nce(), WA(), Qxs(), jLs(), xdt(), Rdt(), Adt(), hWl(), r7i(), IGv(), RGv(), cqv(), cWl(), K5n(), pqv = paC(t => VDe(faC, {
        ...t
      }));
    }
  });
import { c as _aC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as mqv } from "./react-runtime/react/esm-index-production.js";
function fqv(t) {
  const e = _aC(18),
    [n, i] = mqv(null),
    [r, s] = mqv(!1),
    o = OGv();
  let a;
  e[0] !== n ? (a = g => n !== null && n.uid === g ? n.snapshot : null, e[0] = n, e[1] = a) : a = e[1];
  const l = a;
  let c;
  e[2] !== r || e[3] !== l ? (c = g => r && l(g) !== null, e[2] = r, e[3] = l, e[4] = c) : c = e[4];
  const u = c;
  let d;
  e[5] !== o || e[6] !== u ? (d = g => u(g) && o && Jye.dockedAway, e[5] = o, e[6] = u, e[7] = d) : d = e[7];
  let h;
  e[8] !== t || e[9] !== n?.uid ? (h = g => {
    if (n?.uid === g) {
      s(!0);
      return;
    }
    const _ = t?.current;
    _ && foC(_, g).then(b => {
      b && (i({
        uid: g,
        snapshot: b
      }), s(!0));
    }, baC);
  }, e[8] = t, e[9] = n?.uid, e[10] = h) : h = e[10];
  let p;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (p = () => s(!1), e[11] = p) : p = e[11];
  let f;
  return e[12] !== u || e[13] !== r || e[14] !== l || e[15] !== d || e[16] !== h ? (f = {
    snapshotFor: l,
    isShown: r,
    isInspecting: u,
    noteFrame: d,
    open: h,
    close: p
  }, e[12] = u, e[13] = r, e[14] = l, e[15] = d, e[16] = h, e[17] = f) : f = e[17], f;
}
function baC() {}
var gqv = L({
  "use-design-css-inspector-session.react.js"() {
    "use strict";

    E(), Rdt(), xdt(), Euc();
  }
});
import { c as yaC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function vqv(t, e) {
  const n = e === 1 ? "Note not sent" : `${e} notes not sent`,
    i = e === 1 ? "The note stays in the queue." : "The notes stay in the queue.";
  switch (t.kind) {
    case "waits":
      switch (t.waitsFor) {
        case "github-connect":
          return `${n}: connect GitHub to start this agent. ${i}`;
        default:
          return t.waitsFor;
      }
    case "unavailable":
    case "not-carried":
      return `${n}: this chat can't send right now. ${i}`;
    case "failed":
      return `${n}. ${i}`;
    default:
      return t;
  }
}
function Nuc() {
  const t = yaC(4),
    e = Qe(cK),
    n = Qe(oa),
    i = Pme(dW);
  let r;
  return t[0] !== n || t[1] !== e || t[2] !== i ? (r = (s, o) => {
    const a = e.getAnnotationsToSend(s, o).length;
    if (a === 0) return Promise.resolve(!1);
    const l = async () => {
        const d = await e.requestScopedSubmit(s, o);
        return d.kind !== "submitted" && d.kind !== "cancelled" && e.reportNoteNotSent({
          agentId: s,
          reason: d,
          noteCount: a
        }), d.kind === "submitted";
      },
      c = d => {
        const h = e.prepareSubmission(d, {
          text: ""
        }, o);
        if (!h) return Promise.resolve(!1);
        const p = Moc(h.turn, {
          text: "",
          richText: void 0,
          images: [],
          context: Ly()
        });
        return h.send(() => d.submitMessage(p.text, {
          ...bFl,
          richText: p.richText,
          images: p.images,
          context: p.context,
          forceSubmit: Ugl({
            queueDefaultBehavior: i,
            promptInputForceSubmit: void 0
          }),
          modifierKeyStatus: oRi(void 0)
        })).then(SaC);
      };
    return (fle(n, s, d => d.header.source === "draft" ? l() : c(d)) ?? l()).catch(d => (Sr(d), e.reportNoteNotSent({
      agentId: s,
      reason: {
        kind: "failed"
      },
      noteCount: a
    }), !1));
  }, t[0] = n, t[1] = e, t[2] = i, t[3] = r) : r = t[3], r;
}
function SaC() {
  return !0;
}
var Luc = L({
  "use-send-design-annotation.react.js"() {
    "use strict";

    E(), ba(), bi(), ULi(), aRi(), OM(), ul(), IM(), kDe(), Yn(), hee(), mBi();
  }
});
import { c as kaC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as waC, useRef as CaC } from "./react-runtime/react/esm-index-production.js";
import { flushSync as TaC } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as _qv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function EaC(t) {
  return g7t(t) || ant(t) ? t.value.length > 0 : OXd(t) ? !0 : Vc(t) && t.isContentEditable && (t.textContent ?? "").length > 0;
}
function bqv(t) {
  t.stopPropagation();
}
function IaC(t) {
  const e = kaC(36),
    {
      agentId: n,
      annotation: i,
      left: r,
      top: s,
      managerRef: o,
      onClose: a,
      onSizeChange: l,
      onSave: c,
      marksOwnHistory: u
    } = t,
    d = Qe(cK),
    h = CaC(null),
    p = fqv(o);
  let f, g;
  e[0] !== l ? (f = () => {
    const U = h.current;
    if (!U) return;
    const j = () => ({
      width: U.offsetWidth,
      height: U.offsetHeight
    });
    l(j());
    const $ = new ResizeObserver(() => TaC(() => l(j())));
    return $.observe(U), () => $.disconnect();
  }, g = [l], e[0] = l, e[1] = f, e[2] = g) : (f = e[1], g = e[2]), waC(f, g);
  const [_] = CYe("annotateSendImmediately"),
    b = Nuc();
  let y;
  e[3] !== n || e[4] !== i.id || e[5] !== a || e[6] !== c || e[7] !== b || e[8] !== _ || e[9] !== d ? (y = U => {
    const j = U.trim();
    j && (d.dispatch(n, {
      type: "update",
      id: i.id,
      comment: j
    }), c?.(), _ && b(n, new Set([i.id])), a());
  }, e[3] = n, e[4] = i.id, e[5] = a, e[6] = c, e[7] = b, e[8] = _, e[9] = d, e[10] = y) : y = e[10];
  const S = y;
  let k;
  e[11] !== n || e[12] !== i.id || e[13] !== a || e[14] !== d ? (k = () => {
    d.dispatch(n, {
      type: "remove",
      ids: [i.id]
    }), a();
  }, e[11] = n, e[12] = i.id, e[13] = a, e[14] = d, e[15] = k) : k = e[15];
  const w = k;
  let T, I;
  e[16] !== w ? (T = U => {
    const j = h.current,
      $ = j?.parentElement,
      H = j?.ownerDocument.defaultView;
    if (!j || !$ || !H) return;
    let W = !1;
    U.add(si(H, "pointerdown", z => {
      W = !(z.target instanceof Node && $.contains(z.target));
    }, !0)), U.add(si(H, "keydown", z => {
      if (!huc(z) || z.repeat) return;
      const K = j.ownerDocument,
        G = K.activeElement,
        Y = G === K.body ? !W : !!G && $.contains(G);
      !G || !Y || j.contains(G) || EaC(G) || (z.preventDefault(), z.stopPropagation(), w());
    }, !0));
  }, I = [w], e[16] = w, e[17] = T, e[18] = I) : (T = e[17], I = e[18]), cx(T, I);
  const A = i.number;
  let P;
  e[19] !== i || e[20] !== p || e[21] !== r || e[22] !== s ? (P = Ma(Ouc.editor, Jye.frame, Ouc.frame(r, s), p.noteFrame(hqv(i)?.uniqueId)), e[19] = i, e[20] = p, e[21] = r, e[22] = s, e[23] = P) : P = e[23];
  const M = `Edit annotation ${i.number}`;
  let N;
  e[24] !== i || e[25] !== p || e[26] !== w || e[27] !== S || e[28] !== o || e[29] !== M ? (N = _qv(gaC, {
    annotation: i,
    ariaLabel: M,
    managerRef: o,
    cssInspector: p,
    onDelete: w,
    onSubmit: S
  }), e[24] = i, e[25] = p, e[26] = w, e[27] = S, e[28] = o, e[29] = M, e[30] = N) : N = e[30];
  let O;
  return e[31] !== i.number || e[32] !== u || e[33] !== N || e[34] !== P ? (O = _qv("div", {
    "data-design-annotation-editor": A,
    "data-editor-owns-history": u,
    onPointerDown: bqv,
    onWheel: bqv,
    ref: h,
    ...P,
    children: N
  }), e[31] = i.number, e[32] = u, e[33] = N, e[34] = P, e[35] = O) : O = e[35], O;
}
var Ouc,
  xaC = L({
    "design-annotation-badge-editor.react.js"() {
      "use strict";

      E(), nf(), qn(), WA(), Yn(), hee(), jLs(), Adt(), xdt(), vaC(), gqv(), Luc(), Ouc = {
        editor: {
          kVAEAm: "glass-10l6tqk",
          kfzvcC: "glass-67bb7w",
          $$css: !0
        },
        frame: (t, e) => [{
          kbCHJM: t != null ? "glass-gq9j65" : t,
          k87sOh: e != null ? "glass-jbys53" : e,
          $$css: !0
        }, {
          "--x-left": (n => typeof n == "number" ? n + "px" : n ?? void 0)(t),
          "--x-top": (n => typeof n == "number" ? n + "px" : n ?? void 0)(e)
        }]
      };
    }
  });
function yqv(t, e, n) {
  const i = t.top >= 0 && t.top < n ? n : t.top,
    r = t.left + t.width + nq;
  return r + uK <= e - nq ? {
    top: i,
    left: r,
    corner: "top-left"
  } : {
    top: i,
    left: Math.max(n + nq, t.left - nq - uK),
    corner: "top-right"
  };
}
function AaC({
  index: t,
  viewportWidth: e,
  rulerInset: n
}) {
  return {
    top: Math.max(Fuc, n + nq) + t * (uK + nq),
    left: e - uK - Fuc,
    corner: "top-right"
  };
}
function Sqv(t, e) {
  return t.left < e.left + e.width && t.left + uK > e.left && t.top < e.top + e.height && t.top + uK > e.top;
}
function RaC(t, e, n) {
  if (!Sqv(t, e)) return !1;
  const i = Math.min(n, e.width / 3),
    r = Math.min(n, e.height / 3);
  return !(t.left >= e.left + i && t.left + uK <= e.left + e.width - i && t.top >= e.top + r && t.top + uK <= e.top + e.height - r);
}
function PaC({
  badge: t,
  avoid: e,
  viewportHeight: n,
  edge: i,
  rulerInset: r
}) {
  if (!Sqv(t, e)) return t;
  const s = r + nq,
    o = e.top - nq - uK;
  if (o >= s) return {
    ...t,
    top: o
  };
  const a = e.top + e.height + nq;
  if (a + uK <= n - nq) return {
    ...t,
    top: a
  };
  const l = i + nq,
    c = e.left + l,
    u = e.left + e.width - l - uK;
  return {
    ...t,
    top: Math.max(s, e.top + l),
    left: u < c ? e.left + (e.width - uK) / 2 : Math.min(Math.max(t.left, c), u)
  };
}
function MaC(t, e, n, i) {
  const r = e.rulerInset + nq,
    s = (p, f) => p < f.top + f.height && p + i.height > f.top,
    o = (p, f) => p < f.left + f.width && p + i.width > f.left,
    a = p => p >= r && p + i.height <= e.height - nq,
    l = t.top + uK + a7i,
    c = e.width - nq - i.width;
  let u = Math.max(r, Math.min(t.left, c)),
    d = a(l) ? l : t.top - a7i - i.height;
  const h = e.height - nq - i.height;
  if (n && o(u, n) && s(d, n)) {
    const p = Math.max(n.top + n.height, t.top + uK) + a7i,
      f = t.left + uK + nq,
      g = Math.min(n.top, t.top) - a7i - i.height;
    if (a(p)) d = p;else if (a(g)) d = g;else if (f + i.width <= e.width - nq && !s(t.top, n)) {
      const _ = n.top + n.height;
      if (t.top >= _) return {
        top: Math.max(_, Math.min(t.top, h)),
        left: f
      };
      d = t.top, u = f;
    }
  }
  return {
    top: Math.max(r, Math.min(d, h)),
    left: u
  };
}
function DaC({
  badge: t,
  viewportHeight: e,
  size: n,
  rulerInset: i
}) {
  const r = i + nq,
    s = e - nq - n.height;
  return {
    top: Math.max(r, Math.min(t.top, s)),
    left: Math.max(r, t.left - nq - n.width)
  };
}
var uK,
  nq,
  Fuc,
  a7i,
  kqv,
  Buc = L({
    "pin-placement.js"() {
      "use strict";

      E(), uK = 22, nq = 4, Fuc = 8, a7i = 6, kqv = 240;
    }
  });
import { c as wqv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as NaC } from "./react-runtime/react/esm-index-production.js";
import { jsx as Mdt, jsxs as Cqv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function LaC(t) {
  const e = wqv(2),
    {
      crop: n
    } = t;
  let i;
  return e[0] !== n ? (i = n ? Mdt(Auc, {
    "aria-hidden": "true",
    "data-design-annotation-crop": "",
    file: n,
    rootStyle: etn.regionCrop,
    title: "Screenshot region"
  }) : Mdt("span", {
    "aria-hidden": "true",
    title: "Screenshot region",
    className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-gd8bvy glass-1fgtraw glass-1kogg8i glass-1lcnpwe glass-aiuaiw",
    children: Mdt($t, {
      name: "image",
      size: 14
    })
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function OaC(t) {
  t.stopPropagation(), t.preventDefault();
}
function FaC(t) {
  const e = wqv(45),
    {
      annotation: n,
      placement: i,
      detached: r,
      editorOpen: s,
      onHoverChange: o,
      onToggleEditor: a,
      passThrough: l
    } = t,
    {
      id: c,
      number: u,
      comment: d
    } = n,
    [h, p] = NaC(!1);
  s && h && p(!1);
  let f;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (f = (H, W) => {
    const {
      reason: z
    } = W;
    return p(H && z === "trigger-hover");
  }, e[0] = f) : f = e[0];
  const g = f,
    _ = `Annotation ${u}`;
  let b;
  e[1] !== d ? (b = Mdt(Jt, {
    as: "div",
    size: "md",
    children: d
  }), e[1] = d, e[2] = b) : b = e[2];
  let y;
  e[3] !== n.images || e[4] !== n.kind ? (y = n.kind === "region" && Mdt(LaC, {
    crop: n.images[0]?.file
  }), e[3] = n.images, e[4] = n.kind, e[5] = y) : y = e[5];
  let S;
  e[6] !== n ? (S = gzw(n), e[6] = n, e[7] = S) : S = e[7];
  let k;
  e[8] !== S ? (k = Mdt(Jt, {
    as: "div",
    color: "tertiary",
    size: "xs",
    truncate: !0,
    children: S
  }), e[8] = S, e[9] = k) : k = e[9];
  let w;
  e[10] !== y || e[11] !== k ? (w = Cqv("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy glass-euugli",
    children: [y, k]
  }), e[10] = y, e[11] = k, e[12] = w) : w = e[12];
  let T;
  e[13] !== r ? (T = r && Mdt(Jt, {
    as: "div",
    color: "tertiary",
    size: "xs",
    children: "Not visible at this width"
  }), e[13] = r, e[14] = T) : T = e[14];
  let I;
  e[15] !== b || e[16] !== w || e[17] !== T ? (I = Cqv("div", {
    className: "glass-78zum5 glass-dt5ytf glass-137clkk glass-euugli glass-j0a0fe",
    children: [b, w, T]
  }), e[15] = b, e[16] = w, e[17] = T, e[18] = I) : I = e[18];
  const A = i.corner === "top-left" ? "right-start" : "left-start",
    P = `Annotation ${u}: ${d}`;
  let M;
  e[19] !== c || e[20] !== a ? (M = () => a(c), e[19] = c, e[20] = a, e[21] = M) : M = e[21];
  let N, O;
  e[22] !== c || e[23] !== o ? (N = () => o(c, !0), O = () => {
    p(!1), o(c, !1);
  }, e[22] = c, e[23] = o, e[24] = N, e[25] = O) : (N = e[24], O = e[25]);
  let U;
  e[26] !== r || e[27] !== l || e[28] !== i.left || e[29] !== i.top ? (U = Ma(Gcc.chip, etn.badge, r && etn.detached, l && etn.passThrough, etn.frame(i.left, i.top, uK)), e[26] = r, e[27] = l, e[28] = i.left, e[29] = i.top, e[30] = U) : U = e[30];
  let j;
  e[31] !== u || e[32] !== P || e[33] !== M || e[34] !== N || e[35] !== O || e[36] !== U ? (j = Mdt("button", {
    "aria-label": P,
    "data-design-annotation-badge": u,
    onClick: M,
    onPointerDown: OaC,
    onPointerEnter: N,
    onPointerLeave: O,
    type: "button",
    ...U,
    children: u
  }), e[31] = u, e[32] = P, e[33] = M, e[34] = N, e[35] = O, e[36] = U, e[37] = j) : j = e[37];
  let $;
  return e[38] !== h || e[39] !== s || e[40] !== A || e[41] !== j || e[42] !== _ || e[43] !== I ? ($ = Mdt(vB, {
    "aria-label": _,
    content: I,
    disabled: s,
    onOpenChange: g,
    open: h,
    placement: A,
    surfaceStyle: etn.cardSurface,
    width: kqv,
    children: j
  }), e[38] = h, e[39] = s, e[40] = A, e[41] = j, e[42] = _, e[43] = I, e[44] = $) : $ = e[44], $;
}
var etn,
  BaC = L({
    "design-annotation-pin-badge.react.js"() {
      "use strict";

      E(), Rt(), nf(), mBi(), ILs(), K5n(), Buc(), etn = {
        badge: {
          kVAEAm: "glass-10l6tqk",
          kmVPX3: "glass-1717udv",
          kaIpWk: "glass-bp2tyj",
          kGuDYH: "glass-fifm61",
          kkrTdU: "glass-1ypdohk",
          k3aq6I: "glass-1c071of glass-1jplu5e",
          $$css: !0
        },
        detached: {
          kSiTet: "glass-wq05k6",
          $$css: !0
        },
        passThrough: {
          kfzvcC: "glass-47corl",
          $$css: !0
        },
        frame: (t, e, n) => [{
          kbCHJM: t != null ? "glass-gq9j65" : t,
          k87sOh: e != null ? "glass-jbys53" : e,
          kzqmXN: n != null ? "glass-5lhr3w" : n,
          kZKoxP: n != null ? "glass-16ye13r" : n,
          $$css: !0
        }, {
          "--x-left": (i => typeof i == "number" ? i + "px" : i ?? void 0)(t),
          "--x-top": (i => typeof i == "number" ? i + "px" : i ?? void 0)(e),
          "--x-width": (i => typeof i == "number" ? i + "px" : i ?? void 0)(n),
          "--x-height": (i => typeof i == "number" ? i + "px" : i ?? void 0)(n)
        }],
        cardSurface: {
          kfzvcC: "glass-47corl",
          $$css: !0
        },
        regionCrop: {
          kmuXW: "glass-2lah0s",
          kzqmXN: "glass-gd8bvy",
          kZKoxP: "glass-1fgtraw",
          kaIpWk: "glass-1kogg8i",
          kVIFPx: "glass-l1xv1r",
          kGVxlE: "glass-1u4eccv",
          $$css: !0
        }
      };
    }
  }),
  Y5n = L({
    "glass-motion.react.js"() {
      "use strict";

      E(), Awn();
    }
  });
function UaC(t) {
  const e = Math.max(0, String(Math.max(1, t)).length - 1);
  return Iqv + e * xqv;
}
function Tqv({
  rect: t,
  viewport: e
}) {
  const n = e.top + e.height,
    i = e.left + e.width;
  return t.top + t.height <= e.top ? "top" : t.top >= n ? "bottom" : t.left + t.width <= e.left ? "left" : t.left >= i ? "right" : t.top < e.top ? "top" : t.top + t.height > n ? "bottom" : t.left < e.left ? "left" : t.left + t.width > i ? "right" : null;
}
function jaC({
  rect: t,
  viewport: e,
  edge: n
}) {
  switch (n) {
    case "top":
      return e.top - (t.top + t.height);
    case "bottom":
      return t.top - (e.top + e.height);
    case "left":
      return e.left - (t.left + t.width);
    case "right":
      return t.left - (e.left + e.width);
  }
}
function Eqv(t, e, n) {
  return e > n ? (e + n) / 2 : Math.min(Math.max(t, e), n);
}
function $aC({
  center: t,
  half: e,
  min: n,
  max: i,
  rowTop: r,
  drawn: s
}) {
  const o = Aqv,
    a = s.filter(d => d.top < r + l7i + o && d.top + d.height > r - o),
    l = e + o,
    c = d => a.some(h => d - l < h.left + h.width && d + l > h.left);
  return [t, ...a.flatMap(d => [d.left - l, d.left + d.width + l])].filter(d => d >= n && d <= i && !c(d)).sort((d, h) => Math.abs(d - t) - Math.abs(h - t))[0] ?? t;
}
function HaC({
  rect: t,
  viewport: e,
  edge: n,
  count: i,
  drawn: r
}) {
  if (n === "top" || n === "bottom") {
    const a = UaC(i) / 2,
      l = e.left + KDe + a,
      c = e.left + e.width - KDe - a;
    return $aC({
      center: Eqv(t.left + t.width / 2, l, c),
      half: a,
      min: l,
      max: c,
      rowTop: n === "top" ? e.top + KDe : e.top + e.height - KDe - l7i,
      drawn: r
    });
  }
  const s = l7i / 2,
    o = KDe + l7i;
  return Eqv(t.top + t.height / 2, e.top + o + KDe + s, e.top + e.height - o - KDe - s);
}
function WaC({
  badges: t,
  drawn: e,
  viewport: n
}) {
  const i = t.map(r => Tqv({
    rect: r.rect,
    viewport: n
  }));
  return Rqv.flatMap(r => {
    const s = t.filter((l, c) => i[c] === r).map(l => ({
        badge: l,
        distance: jaC({
          rect: l.rect,
          viewport: n,
          edge: r
        })
      })).sort((l, c) => l.distance - c.distance || l.badge.number - c.badge.number),
      o = s[0]?.badge;
    if (!o) return [];
    const a = s.length;
    return [{
      edge: r,
      count: a,
      nearestBadgeNumber: o.number,
      centerAlongEdge: HaC({
        rect: o.rect,
        viewport: n,
        edge: r,
        count: a,
        drawn: e
      })
    }];
  });
}
function GaC(t) {
  const e = t.count === 1 ? "annotation" : "annotations";
  return `${t.count} ${e} ${Pqv[t.edge]}, scroll to nearest`;
}
var KDe,
  l7i,
  Iqv,
  xqv,
  Aqv,
  Rqv,
  Pqv,
  Mqv = L({
    "offscreen-indicators.js"() {
      "use strict";

      E(), KDe = 8, l7i = 20, Iqv = 40, xqv = 7, Aqv = 4, Rqv = ["top", "bottom", "left", "right"], Pqv = {
        top: "above",
        bottom: "below",
        left: "to the left",
        right: "to the right"
      };
    }
  });
import { c as Dqv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as c7i, jsxs as qaC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function zaC(t, {
  width: e,
  height: n
}) {
  switch (t.edge) {
    case "top":
      return {
        top: KDe,
        left: t.centerAlongEdge
      };
    case "bottom":
      return {
        top: n - KDe,
        left: t.centerAlongEdge
      };
    case "left":
      return {
        top: t.centerAlongEdge,
        left: KDe
      };
    case "right":
      return {
        top: t.centerAlongEdge,
        left: e - KDe
      };
  }
}
function VaC(t) {
  t.stopPropagation(), t.preventDefault();
}
function KaC(t) {
  const e = Dqv(20),
    {
      indicator: n,
      onSelect: i
    } = t,
    r = LHr();
  let s;
  e[0] !== n ? (s = GaC(n), e[0] = n, e[1] = s) : s = e[1];
  const o = s,
    a = n.edge;
  let l;
  e[2] !== n.nearestBadgeNumber || e[3] !== r || e[4] !== i ? (l = r ? () => i(n.nearestBadgeNumber) : void 0, e[2] = n.nearestBadgeNumber, e[3] = r, e[4] = i, e[5] = l) : l = e[5];
  const c = r ? void 0 : -1;
  let u;
  e[6] !== r ? (u = Ma(Gcc.chip, X5n.pill, !r && X5n.leaving), e[6] = r, e[7] = u) : u = e[7];
  const d = Fqv[n.edge];
  let h;
  e[8] !== d ? (h = c7i($t, {
    "aria-hidden": !0,
    name: d,
    size: 12
  }), e[8] = d, e[9] = h) : h = e[9];
  let p;
  e[10] !== n.count ? (p = c7i("span", {
    children: n.count
  }), e[10] = n.count, e[11] = p) : p = e[11];
  let f;
  return e[12] !== n.edge || e[13] !== o || e[14] !== l || e[15] !== c || e[16] !== u || e[17] !== h || e[18] !== p ? (f = qaC(iwt.button, {
    animate: Nqv,
    "aria-label": o,
    "data-design-offscreen-edge": a,
    exit: Uuc,
    initial: Uuc,
    onClick: l,
    onPointerDown: VaC,
    tabIndex: c,
    title: o,
    transition: Oqv,
    type: "button",
    whileTap: Lqv,
    ...u,
    children: [h, p]
  }), e[12] = n.edge, e[13] = o, e[14] = l, e[15] = c, e[16] = u, e[17] = h, e[18] = p, e[19] = f) : f = e[19], f;
}
function YaC(t) {
  const e = Dqv(11),
    {
      indicators: n,
      viewportWidth: i,
      viewportHeight: r,
      onSelect: s
    } = t;
  let o;
  if (e[0] !== n || e[1] !== s || e[2] !== r || e[3] !== i) {
    let l;
    e[5] !== s || e[6] !== r || e[7] !== i ? (l = c => {
      const u = zaC(c, {
        width: i,
        height: r
      });
      return c7i("div", {
        ...Ma(X5n.anchor, X5n[c.edge], X5n.at(u.top, u.left)),
        children: c7i(KaC, {
          indicator: c,
          onSelect: s
        })
      }, c.edge);
    }, e[5] = s, e[6] = r, e[7] = i, e[8] = l) : l = e[8], o = n.map(l), e[0] = n, e[1] = s, e[2] = r, e[3] = i, e[4] = o;
  } else o = e[4];
  let a;
  return e[9] !== o ? (a = c7i(nwt, {
    children: o
  }), e[9] = o, e[10] = a) : a = e[10], a;
}
var Uuc,
  Nqv,
  Lqv,
  Oqv,
  X5n,
  Fqv,
  XaC = L({
    "design-offscreen-indicators.react.js"() {
      "use strict";

      E(), Rt(), nf(), Y5n(), ILs(), Mqv(), Uuc = {
        opacity: 0,
        scale: .9
      }, Nqv = {
        opacity: 1,
        scale: 1
      }, Lqv = {
        scale: .95
      }, Oqv = {
        duration: .12,
        ease: "easeOut"
      }, X5n = {
        anchor: {
          kVAEAm: "glass-10l6tqk",
          k1xSpc: "glass-78zum5",
          kfzvcC: "glass-47corl",
          $$css: !0
        },
        top: {
          k3aq6I: "glass-1nc5ocm",
          $$css: !0
        },
        bottom: {
          k3aq6I: "glass-o88s9q",
          $$css: !0
        },
        left: {
          k3aq6I: "glass-1cdci3v",
          $$css: !0
        },
        right: {
          k3aq6I: "glass-5c49eg",
          $$css: !0
        },
        at: (t, e) => [{
          k87sOh: t != null ? "glass-jbys53" : t,
          kbCHJM: e != null ? "glass-gq9j65" : e,
          $$css: !0
        }, {
          "--x-top": (n => typeof n == "number" ? n + "px" : n ?? void 0)(t),
          "--x-left": (n => typeof n == "number" ? n + "px" : n ?? void 0)(e)
        }],
        pill: {
          kOIVth: "glass-195vfkc",
          kZKoxP: "glass-1qx5ct2",
          k7Eaqz: "glass-1fns5xo",
          kB7OPa: "glass-9f619",
          kLKAdn: "glass-exx8yu",
          kpe85a: "glass-1ug7bdz",
          kGO01o: "glass-18d9i69",
          kE3dHu: "glass-6wrskw",
          kaIpWk: "glass-1e6avla",
          kGuDYH: "glass-1j6dyjg",
          kkrTdU: "glass-1ypdohk",
          $$css: !0
        },
        leaving: {
          kfzvcC: "glass-47corl",
          $$css: !0
        }
      }, Fqv = {
        top: "chevron-up-small",
        bottom: "chevron-down-small",
        left: "chevron-left-small",
        right: "chevron-right-small"
      };
    }
  }),
  juc = L({
    "editorHost.js"() {
      "use strict";

      E(), boe(), _Re(), Vi(), IW(), A0(), u2(), n1t(), GAr(), lf(), Pm(), Ep(), Vp(), Bf(), Js(), qc(), wy(), hf(), A7t(), wPe(), b_s(), Coe(), iqt(), hCt(), Y8a(), rqt(), uSt(), cCt(), Wj(), ysc(), t8t(), Cai(), Fd(), y_(), ZI(), I9e(), Hle(), cd(), pxt();
    }
  }),
  tOs = L({
    "use-stable-callback.react.js"() {
      "use strict";

      E(), a9i();
    }
  });
import { c as QaC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as ZaC } from "./react-runtime/react/esm-index-production.js";
import { jsx as nOs, jsxs as JaC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Bqv(t) {
  const e = QaC(8),
    {
      shapes: n,
      draft: i,
      pageSize: r
    } = t,
    s = i === void 0 ? null : i,
    o = `0 0 ${r.width} ${r.height}`;
  let a;
  e[0] !== n ? (a = n.map(elC), e[0] = n, e[1] = a) : a = e[1];
  let l;
  e[2] !== s ? (l = s && nOs($uc, {
    render: "draft",
    shape: s
  }), e[2] = s, e[3] = l) : l = e[3];
  let c;
  return e[4] !== o || e[5] !== a || e[6] !== l ? (c = JaC("svg", {
    "aria-hidden": "true",
    "data-design-region-markup": "",
    preserveAspectRatio: "none",
    viewBox: o,
    className: "glass-10l6tqk glass-10a8y8t glass-h8yej3 glass-5yr21d glass-b3r6kr glass-47corl",
    children: [a, l]
  }), e[4] = o, e[5] = a, e[6] = l, e[7] = c) : c = e[7], c;
}
function elC(t, e) {
  return nOs($uc, {
    shape: t
  }, e);
}
var $uc,
  Uqv = L({
    "design-region-markup-layer.react.js"() {
      "use strict";

      E(), zen(), $uc = ZaC(function ({
        shape: e,
        render: n
      }) {
        return wWv(e, n).map((i, r) => i.paint === "fill" ? nOs("path", {
          d: i.d,
          fill: ZBi
        }, r) : nOs("path", {
          d: i.d,
          fill: "none",
          stroke: ZBi,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          strokeWidth: iuc
        }, r));
      });
    }
  });
import { c as tlC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as nlC, useEffectEvent as ilC, useLayoutEffect as jqv, useRef as iOs, useState as Huc } from "./react-runtime/react/esm-index-production.js";
import { jsx as rOs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function rlC(t) {
  return t.code === "Space" ? "Space" : t.key === "Shift" || t.key === "Alt" ? t.key : null;
}
function $qv(t, e) {
  const n = new Pt();
  return n.add(si(t, "pointermove", e.move, !0)), n.add(si(t, "pointerup", e.up, !0)), n.add(si(t, "pointercancel", e.cancel, !0)), n.add(si(t, "keydown", i => e.key(i, !0), !0)), n.add(si(t, "keyup", i => e.key(i, !1), !0)), n.add(si(t, "blur", () => e.blur())), n;
}