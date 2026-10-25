function Hqv(t) {
  const e = tlC(77),
    {
      rect: n,
      bounds: i,
      interactive: r,
      marquee: s,
      markup: o,
      markupTool: a,
      markupScale: l,
      history: c,
      onChange: u,
      onChangeEnd: d,
      onMarkupChange: h
    } = t,
    p = s === void 0 ? !1 : s,
    [f, g] = Huc("move"),
    [_, b] = Huc(null),
    [y, S] = Huc(null),
    k = iOs(null),
    w = iOs(null),
    T = iOs(null),
    I = iOs(null),
    A = r && a !== "move" ? a : null,
    P = r && (c.ownsUndo || c.ownsRedo);
  let M;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (M = () => {
    I.current?.dispose(), I.current = null, T.current && (T.current = null, S(null));
    const De = w.current;
    return w.current = null, De;
  }, e[0] = M) : M = e[0];
  const N = M;
  let O, U;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (O = () => () => void N(), U = [N], e[1] = O, e[2] = U) : (O = e[1], U = e[2]), jqv(O, U);
  let j, $;
  e[3] !== r ? (j = () => {
    r || N();
  }, $ = [r, N], e[3] = r, e[4] = j, e[5] = $) : (j = e[4], $ = e[5]), jqv(j, $), !r && (y !== null || _ !== null) && (S(null), b(null));
  let H;
  e[6] !== c || e[7] !== o || e[8] !== h ? (H = De => {
    const Re = Sxr(De);
    if (!Re || !(Re === "undo" ? c.ownsUndo : c.ownsRedo) || !lnv(De.target, Re) || w.current || T.current) return;
    const [Me, Fe] = Re === "undo" ? [o, c.undone] : [c.undone, o],
      we = Me.at(-1);
    if (!we) return;
    De.preventDefault(), De.stopPropagation();
    const $e = Me.slice(0, -1),
      Le = [...Fe, we];
    c.setUndone(Re === "undo" ? Le : $e), h?.(Re === "undo" ? $e : Le);
  }, e[6] = c, e[7] = o, e[8] = h, e[9] = H) : H = e[9];
  const W = ilC(H);
  let z;
  e[10] !== c || e[11] !== o || e[12] !== h ? (z = De => {
    const Re = CsC(o, De);
    Re !== o && (c.undone.length > 0 && c.setUndone([]), h?.(Re));
  }, e[10] = c, e[11] = o, e[12] = h, e[13] = z) : z = e[13];
  const K = su(z);
  let G;
  e[14] !== W || e[15] !== P ? (G = () => {
    const De = k.current;
    if (!P || !De) return;
    const Re = si(Qr(De), "keydown", Me => W(Me), !0);
    return () => Re.dispose();
  }, e[14] = W, e[15] = P, e[16] = G) : G = e[16];
  let Y;
  e[17] !== P ? (Y = [P], e[17] = P, e[18] = Y) : Y = e[18], nlC(G, Y);
  const Q = slC;
  let X;
  e[19] !== K || e[20] !== l ? (X = (De, Re) => {
    const Me = De.currentTarget,
      Fe = De.pointerId;
    let we = {
      clientX: De.clientX,
      clientY: De.clientY
    };
    const $e = () => {
        const Pe = Me.getBoundingClientRect();
        return {
          x: (we.clientX - Pe.left) * l,
          y: (we.clientY - Pe.top) * l
        };
      },
      Le = $e(),
      qe = Re === "pen" ? {
        kind: "pen",
        points: [Le]
      } : {
        kind: Re,
        from: Le,
        to: Le
      };
    T.current = qe, S(qe);
    const Ue = Pe => {
      const Oe = T.current;
      if (!Oe) return;
      const Je = $e();
      let it;
      if (Oe.kind === "pen") {
        const rt = SsC(Oe.points, Je);
        if (rt === Oe.points) return;
        it = {
          kind: "pen",
          points: rt
        };
      } else it = {
        kind: Oe.kind,
        from: Oe.from,
        to: Pe ? ksC({
          kind: Oe.kind,
          from: Oe.from,
          to: Je
        }) : Je
      };
      T.current = it, S(it);
    };
    I.current = $qv(Qr(Me), {
      move: Pe => {
        Pe.pointerId === Fe && (we = {
          clientX: Pe.clientX,
          clientY: Pe.clientY
        }, Ue(Pe.shiftKey));
      },
      up: Pe => {
        if (Pe.pointerId !== Fe) return;
        const Oe = T.current;
        N(), Oe && K(Oe);
      },
      cancel: Pe => {
        Pe.pointerId === Fe && N();
      },
      key: (Pe, Oe) => {
        if (Pe.key === "Escape" && Oe) {
          N();
          return;
        }
        Pe.key === "Shift" && !Pe.repeat && Ue(Oe);
      },
      blur: N
    });
  }, e[19] = K, e[20] = l, e[21] = X) : X = e[21];
  const ee = X;
  let te;
  e[22] !== i || e[23] !== A || e[24] !== r || e[25] !== u || e[26] !== d || e[27] !== n || e[28] !== ee ? (te = De => {
    if (!r || De.button !== 0 || (De.preventDefault(), De.stopPropagation(), w.current || T.current)) return;
    const Re = Q(De);
    if (Re === "move" && A !== null) {
      ee(De, A);
      return;
    }
    w.current = _sC({
      handle: Re,
      point: {
        x: De.clientX,
        y: De.clientY
      },
      rect: n,
      modifiers: {
        shiftKey: De.shiftKey,
        altKey: De.altKey
      }
    }), b(Re);
    const Me = we => {
        w.current = we, u?.(we.rect);
      },
      Fe = () => {
        const we = N();
        b(null), we && d?.(we.rect);
      };
    I.current = $qv(Qr(De.currentTarget), {
      move: we => {
        const $e = w.current;
        $e && Me(SWv($e, {
          type: "move",
          point: {
            x: we.clientX,
            y: we.clientY
          },
          shiftKey: we.shiftKey,
          altKey: we.altKey
        }, i));
      },
      up: Fe,
      cancel: Fe,
      key: (we, $e) => {
        const Le = w.current,
          qe = rlC(we);
        !Le || !qe || (qe === "Space" && we.preventDefault(), !we.repeat && Me(SWv(Le, {
          type: "key",
          key: qe,
          down: $e
        }, i)));
      },
      blur: Fe
    });
  }, e[22] = i, e[23] = A, e[24] = r, e[25] = u, e[26] = d, e[27] = n, e[28] = ee, e[29] = te) : te = e[29];
  const ie = te;
  let re;
  e[30] !== r ? (re = De => {
    r && !w.current && !T.current && g(Q(De));
  }, e[30] = r, e[31] = re) : re = e[31];
  const se = re;
  let oe;
  e[32] === Symbol.for("react.memo_cache_sentinel") ? (oe = () => {
    !w.current && !T.current && g("move");
  }, e[32] = oe) : oe = e[32];
  const le = oe;
  let ce, ae, de, ue, pe, me, fe, be, ge, _e, Ee;
  if (e[33] !== _ || e[34] !== A || e[35] !== ie || e[36] !== se || e[37] !== f || e[38] !== r || e[39] !== y || e[40] !== p || e[41] !== n.height || e[42] !== n.left || e[43] !== n.top || e[44] !== n.width) {
    const De = A !== null && _ === null && f === "move" ? "crosshair" : gsC(_ ?? f, _ !== null);
    Ee = "glass-10l6tqk glass-10a8y8t glass-b3r6kr glass-47corl", ce = r ? void 0 : "true", ae = r ? A !== null ? "Draw on screenshot region" : "Move or resize screenshot region" : void 0, de = "", ue = y ? "" : void 0, pe = ie, me = le, fe = se, be = k, ge = r ? "group" : void 0, _e = Ma(Q5n.frame, p && Q5n.marquee, r && Q5n.interactive, r && Q5n.cursor(De), Q5n.geometry(n.left, n.top, n.width, n.height)), e[33] = _, e[34] = A, e[35] = ie, e[36] = se, e[37] = f, e[38] = r, e[39] = y, e[40] = p, e[41] = n.height, e[42] = n.left, e[43] = n.top, e[44] = n.width, e[45] = ce, e[46] = ae, e[47] = de, e[48] = ue, e[49] = pe, e[50] = me, e[51] = fe, e[52] = be, e[53] = ge, e[54] = _e, e[55] = Ee;
  } else ce = e[45], ae = e[46], de = e[47], ue = e[48], pe = e[49], me = e[50], fe = e[51], be = e[52], ge = e[53], _e = e[54], Ee = e[55];
  let ye;
  e[56] !== o || e[57] !== y || e[58] !== l || e[59] !== n.height || e[60] !== n.width ? (ye = (o.length > 0 || y) && rOs("div", {
    className: "glass-10l6tqk glass-1v1xp8j glass-b3r6kr glass-47corl",
    children: rOs(Bqv, {
      draft: y,
      pageSize: {
        width: n.width * l,
        height: n.height * l
      },
      shapes: o
    })
  }), e[56] = o, e[57] = y, e[58] = l, e[59] = n.height, e[60] = n.width, e[61] = ye) : ye = e[61];
  let Te;
  e[62] !== ce || e[63] !== ae || e[64] !== de || e[65] !== ue || e[66] !== pe || e[67] !== me || e[68] !== fe || e[69] !== be || e[70] !== ge || e[71] !== _e || e[72] !== ye ? (Te = rOs("div", {
    "aria-hidden": ce,
    "aria-label": ae,
    "data-design-region-crop-frame": de,
    "data-design-markup-stroke": ue,
    onPointerDown: pe,
    onPointerLeave: me,
    onPointerMove: fe,
    ref: be,
    role: ge,
    ..._e,
    children: ye
  }), e[62] = ce, e[63] = ae, e[64] = de, e[65] = ue, e[66] = pe, e[67] = me, e[68] = fe, e[69] = be, e[70] = ge, e[71] = _e, e[72] = ye, e[73] = Te) : Te = e[73];
  let Ce;
  return e[74] !== Ee || e[75] !== Te ? (Ce = rOs("div", {
    className: Ee,
    children: Te
  }), e[74] = Ee, e[75] = Te, e[76] = Ce) : Ce = e[76], Ce;
}
function slC(t) {
  const e = t.currentTarget.getBoundingClientRect();
  return fsC({
    x: t.clientX - e.left,
    y: t.clientY - e.top
  }, {
    width: e.width,
    height: e.height
  });
}
var Q5n,
  Wqv = L({
    "design-region-crop-frame.react.js"() {
      "use strict";

      E(), nf(), qn(), Ve(), juc(), tOs(), aWl(), Uqv(), zen(), q5n(), Q5n = {
        frame: {
          kVAEAm: "glass-10l6tqk",
          kB7OPa: "glass-9f619",
          kMzoRj: "glass-dh2fpr",
          ksu8eU: "glass-1y0btm7",
          kVAM5u: "glass-188w3m",
          kWkggS: "glass-jbqb8w",
          kGVxlE: "glass-a8fj2x",
          kfzvcC: "glass-47corl",
          $$css: !0
        },
        marquee: {
          ksu8eU: "glass-bsl7fq",
          kGVxlE: "glass-1gnnqk1",
          $$css: !0
        },
        interactive: {
          kfzvcC: "glass-67bb7w",
          kFalU9: "glass-5ve5x3",
          $$css: !0
        },
        geometry: (t, e, n, i) => [{
          kbCHJM: t != null ? "glass-gq9j65" : t,
          k87sOh: e != null ? "glass-jbys53" : e,
          kzqmXN: n != null ? "glass-5lhr3w" : n,
          kZKoxP: i != null ? "glass-16ye13r" : i,
          $$css: !0
        }, {
          "--x-left": (r => typeof r == "number" ? r + "px" : r ?? void 0)(t),
          "--x-top": (r => typeof r == "number" ? r + "px" : r ?? void 0)(e),
          "--x-width": (r => typeof r == "number" ? r + "px" : r ?? void 0)(n),
          "--x-height": (r => typeof r == "number" ? r + "px" : r ?? void 0)(i)
        }],
        cursor: t => [{
          kkrTdU: t != null ? "glass-1163a87" : t,
          $$css: !0
        }, {
          "--x-cursor": t ?? void 0
        }]
      };
    }
  });
import { c as olC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as alC } from "./react-runtime/react/esm-index-production.js";
function Gqv(t) {
  const e = olC(13),
    {
      cropKey: n,
      markCount: i,
      toolHeld: r,
      noteOwnsUndo: s
    } = t;
  let o;
  e[0] !== n ? (o = {
    key: n,
    marks: sOs
  }, e[0] = n, e[1] = o) : o = e[1];
  const [a, l] = alC(o);
  a.key !== n && l({
    key: n,
    marks: sOs
  });
  const c = a.key === n ? a.marks : sOs;
  let u;
  e[2] !== n ? (u = g => l({
    key: n,
    marks: g
  }), e[2] = n, e[3] = u) : u = e[3];
  const d = u;
  let h;
  e[4] !== n || e[5] !== s || e[6] !== r ? (h = g => n !== null && ysC({
    markCount: g,
    toolHeld: r,
    noteOwnsUndo: s
  }), e[4] = n, e[5] = s, e[6] = r, e[7] = h) : h = e[7];
  const p = h;
  let f;
  if (e[8] !== i || e[9] !== p || e[10] !== d || e[11] !== c) {
    const g = p(i),
      _ = p(c.length);
    f = {
      undone: c,
      setUndone: d,
      ownsUndo: g,
      ownsRedo: _,
      owner: Ztw({
        undo: g,
        redo: _
      })
    }, e[8] = i, e[9] = p, e[10] = d, e[11] = c, e[12] = f;
  } else f = e[12];
  return f;
}
var sOs,
  qqv = L({
    "use-region-markup-history.react.js"() {
      "use strict";

      E(), aWl(), zen(), sOs = [];
    }
  });
import { c as llC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as clC, useState as Wuc } from "./react-runtime/react/esm-index-production.js";
function ulC({
  held: t,
  openAnnotation: e,
  isAttached: n,
  anchors: i
}) {
  return t === null || e?.kind !== "region" || e.id !== t.id || !n && !t.recapturing ? null : e.region.rect === t.savedRect ? t : t.staleAnchors === null ? {
    ...t,
    staleAnchors: i
  } : t.staleAnchors === i ? t : null;
}
function dlC(t) {
  const e = llC(54),
    {
      annotations: n,
      anchors: i,
      openAnnotationId: r,
      onReframeRegion: s,
      onSaveMarkup: o,
      markupTool: a,
      noteOwnsUndo: l
    } = t,
    [c, u] = Wuc(null);
  let d, h, p;
  if (e[0] !== i || e[1] !== n || e[2] !== c || e[3] !== r) {
    let oe;
    e[7] !== r ? (oe = ce => ce.id === r, e[7] = r, e[8] = oe) : oe = e[8];
    const le = n.find(oe);
    h = le?.kind === "region" ? i.get(le.id)?.rects[0] ?? null : null, d = le?.kind === "region" && h ? le : void 0, p = ulC({
      held: c,
      openAnnotation: le,
      isAttached: d !== void 0,
      anchors: i
    }), e[0] = i, e[1] = n, e[2] = c, e[3] = r, e[4] = d, e[5] = h, e[6] = p;
  } else d = e[4], h = e[5], p = e[6];
  const f = p;
  f !== c && u(f);
  const g = f?.rect ?? h,
    _ = f?.markupScale ?? (d && h ? d.region.rect.width / h.width : 1),
    b = f?.markup ?? d?.region.markup,
    y = f !== null && !f.recapturing ? f.rect : null,
    [S, k] = Wuc(0);
  let w;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (w = [], e[9] = w) : w = e[9];
  const [T, I] = Wuc(w);
  if (T.length > 0) {
    const [oe, ...le] = T;
    I(le), c === oe ? (u(null), k(S + 1)) : c?.resumes === oe && (u({
      ...c,
      resumes: null
    }), k(S + 1));
  }
  const A = a !== null && d ? `${d.id}#${S}` : null,
    P = b?.length ?? 0,
    M = a !== "move";
  let N;
  e[10] !== l || e[11] !== A || e[12] !== P || e[13] !== M ? (N = {
    cropKey: A,
    markCount: P,
    toolHeld: M,
    noteOwnsUndo: l
  }, e[10] = l, e[11] = A, e[12] = P, e[13] = M, e[14] = N) : N = e[14];
  const O = Gqv(N),
    U = clC(0);
  let j;
  e[15] !== s ? (j = oe => (U.current = U.current + 1, s(oe).finally(() => {
    U.current = U.current - 1;
  })), e[15] = s, e[16] = j) : j = e[16];
  const $ = j;
  let H;
  e[17] !== $ ? (H = oe => {
    u(oe), $({
      id: oe.id,
      rect: oe.rect,
      markup: oe.markup,
      markupScale: oe.markupScale
    }).then(le => {
      le || I(ce => [...ce, oe]);
    });
  }, e[17] = $, e[18] = H) : H = e[18];
  const W = H;
  let z;
  e[19] !== b || e[20] !== g || e[21] !== _ || e[22] !== d || e[23] !== h ? (z = (oe, le, ce) => d && h && g && b ? {
    id: d.id,
    rect: oe,
    markup: DLs({
      markup: b,
      from: g,
      to: oe,
      markupScale: _
    }),
    markupScale: _,
    savedRect: d.region.rect,
    committed: h,
    recapturing: le,
    staleAnchors: null,
    resumes: ce
  } : null, e[19] = b, e[20] = g, e[21] = _, e[22] = d, e[23] = h, e[24] = z) : z = e[24];
  const K = z;
  let G;
  e[25] !== K || e[26] !== f ? (G = oe => {
    const le = K(oe, !1, f?.recapturing ? f : f?.resumes ?? null);
    le && u(le);
  }, e[25] = K, e[26] = f, e[27] = G) : G = e[27];
  const Y = G;
  let Q;
  e[28] !== W || e[29] !== K || e[30] !== f ? (Q = oe => {
    const le = K(oe, !0, null),
      ce = oe.width < SYe || oe.height < SYe;
    if (!le || ce) {
      u(f?.resumes ?? null);
      return;
    }
    if (f === null && RLs(oe, le.committed) || RLs(oe, le.committed) && U.current === 0) {
      u(null);
      return;
    }
    k(hlC), W(le);
  }, e[28] = W, e[29] = K, e[30] = f, e[31] = Q) : Q = e[31];
  const X = Q;
  let ee;
  e[32] !== W || e[33] !== _ || e[34] !== o || e[35] !== d || e[36] !== h || e[37] !== $ || e[38] !== f ? (ee = oe => {
    if (!(!d || !h)) {
      if (f === null) {
        o(d.id, oe), $({
          id: d.id,
          rect: h,
          markup: oe,
          markupScale: _
        });
        return;
      }
      o(d.id, d.region.rect === f.savedRect ? DLs({
        markup: oe,
        from: f.rect,
        to: f.committed,
        markupScale: f.markupScale
      }) : oe), W({
        ...f,
        markup: oe,
        recapturing: !0,
        resumes: null
      });
    }
  }, e[32] = W, e[33] = _, e[34] = o, e[35] = d, e[36] = h, e[37] = $, e[38] = f, e[39] = ee) : ee = e[39];
  const te = ee;
  let ie;
  e[40] !== y || e[41] !== X ? (ie = () => {
    y !== null && X(y);
  }, e[40] = y, e[41] = X, e[42] = ie) : ie = e[42];
  const re = ie;
  let se;
  return e[43] !== Y || e[44] !== X || e[45] !== te || e[46] !== re || e[47] !== O || e[48] !== b || e[49] !== g || e[50] !== _ || e[51] !== d || e[52] !== h ? (se = {
    openRegion: d,
    openRegionRect: h,
    liveRect: g,
    liveMarkup: b,
    markupScale: _,
    history: O,
    onCropChange: Y,
    onCropChangeEnd: X,
    onMarkupChange: te,
    onSave: re
  }, e[43] = Y, e[44] = X, e[45] = te, e[46] = re, e[47] = O, e[48] = b, e[49] = g, e[50] = _, e[51] = d, e[52] = h, e[53] = se) : se = e[53], se;
}
function hlC(t) {
  return t + 1;
}
var plC = L({
  "use-open-region-editor.react.js"() {
    "use strict";

    E(), q5n(), zen(), qqv();
  }
});
import { c as mlC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as flC, useState as zqv, useSyncExternalStore as glC } from "./react-runtime/react/esm-index-production.js";
import { jsx as V2t, jsxs as Vqv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function vlC(t) {
  const e = mlC(96),
    {
      agentId: n,
      annotations: i,
      anchorStore: r,
      inert: s,
      managerRef: o,
      markupTool: a,
      noteOwnsUndo: l,
      openAnnotationId: c,
      onOpenAnnotationChange: u,
      onReframeRegion: d,
      onScrollToAnnotation: h,
      draftCropRect: p,
      rulerInset: f,
      viewportWidth: g,
      viewportHeight: _
    } = t,
    b = a === void 0 ? "move" : a,
    y = l === void 0 ? !1 : l,
    S = p === void 0 ? null : p,
    k = f === void 0 ? 0 : f,
    w = Qe(cK),
    T = glC(r.subscribe, r.getSnapshot),
    [I, A] = zqv(null),
    [P, M] = zqv(null);
  let N;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (N = we => M($e => $e?.width === we.width && $e.height === we.height ? $e : we), e[0] = N) : N = e[0];
  const O = N;
  let U;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (U = (we, $e) => {
    A(Le => $e ? we : Le === we ? null : Le);
  }, e[1] = U) : U = e[1];
  const j = U;
  let $;
  e[2] !== u || e[3] !== c ? ($ = we => {
    u(c === we ? null : we);
  }, e[2] = u, e[3] = c, e[4] = $) : $ = e[4];
  const H = $;
  let W;
  e[5] !== u ? (W = () => u(null), e[5] = u, e[6] = W) : W = e[6];
  const z = W;
  let K;
  e[7] !== u ? (K = we => {
    we.preventDefault(), we.stopPropagation(), u(null);
  }, e[7] = u, e[8] = K) : K = e[8];
  const G = K;
  let Y;
  e[9] !== n || e[10] !== w ? (Y = (we, $e) => w.dispatch(n, {
    type: "set-region-markup",
    id: we,
    markup: $e
  }), e[9] = n, e[10] = w, e[11] = Y) : Y = e[11];
  const Q = Y;
  let X;
  e[12] !== T || e[13] !== i || e[14] !== Q || e[15] !== b || e[16] !== y || e[17] !== d || e[18] !== c ? (X = {
    annotations: i,
    anchors: T,
    openAnnotationId: c,
    onReframeRegion: d,
    onSaveMarkup: Q,
    markupTool: b,
    noteOwnsUndo: y
  }, e[12] = T, e[13] = i, e[14] = Q, e[15] = b, e[16] = y, e[17] = d, e[18] = c, e[19] = X) : X = e[19];
  const {
      openRegion: ee,
      openRegionRect: te,
      liveRect: ie,
      liveMarkup: re,
      markupScale: se,
      history: oe,
      onCropChange: le,
      onCropChangeEnd: ce,
      onMarkupChange: ae,
      onSave: de
    } = dlC(X),
    ue = ee && te ? te : void 0,
    pe = ee && ie || S || void 0;
  let me, fe, be, ge, _e, Ee, ye, Te, Ce, De;
  if (e[20] !== T || e[21] !== i || e[22] !== G || e[23] !== H || e[24] !== oe || e[25] !== I || e[26] !== s || e[27] !== pe || e[28] !== re || e[29] !== ie || e[30] !== se || e[31] !== b || e[32] !== P?.height || e[33] !== P?.width || e[34] !== le || e[35] !== ce || e[36] !== ae || e[37] !== h || e[38] !== c || e[39] !== ue || e[40] !== ee || e[41] !== k || e[42] !== _ || e[43] !== g) {
    const we = {
      top: 0,
      left: 0,
      width: g,
      height: _
    };
    let $e;
    e[54] !== T ? ($e = nt => {
      const ze = T.get(nt.id);
      return ze?.badgeRect && ze.detached;
    }, e[54] = T, e[55] = $e) : $e = e[55];
    const Le = i.filter($e).map(klC).sort(SlC),
      qe = i.flatMap(nt => {
        const ze = T.get(nt.id);
        if (!ze?.badgeRect) return [];
        const ct = ze.detached,
          ht = ct ? AaC({
            index: Le.indexOf(nt.number),
            viewportWidth: g,
            rulerInset: k
          }) : ue && nt.id === ee?.id ? PaC({
            badge: yqv(ze.badgeRect, g, k),
            avoid: ue,
            viewportHeight: _,
            edge: QBi,
            rulerInset: k
          }) : yqv(ze.badgeRect, g, k);
        return [{
          annotation: nt,
          rects: ze.rects,
          detached: ct,
          placement: ht,
          badgeRect: {
            top: ht.top,
            left: ht.left,
            width: uK,
            height: uK
          }
        }];
      });
    let Ue;
    e[56] !== c ? (Ue = nt => nt.annotation.id === c, e[56] = c, e[57] = Ue) : Ue = e[57], ge = qe.find(Ue);
    const Pe = qe.filter(nt => {
      const {
        detached: ze,
        badgeRect: ct
      } = nt;
      return ze || Tqv({
        rect: ct,
        viewport: we
      }) === null;
    });
    I !== null && !Pe.some(nt => nt.annotation.id === I) && A(null);
    let Oe;
    e[58] !== I || e[59] !== c || e[60] !== ee ? (Oe = nt => {
      const {
        annotation: ze,
        rects: ct
      } = nt;
      return (ze.id === I || ze.id === c) && ze !== ee ? ct.flatMap((ht, xe) => ht ? [{
        key: `${ze.id}:${xe}`,
        number: ze.number,
        region: ze.kind === "region",
        markup: ze.kind === "region" ? {
          shapes: ze.region.markup,
          pageSize: ze.region.rect
        } : void 0,
        box: u7i.boxRect(ht.top, ht.left, ht.width, ht.height)
      }] : []) : [];
    }, e[58] = I, e[59] = c, e[60] = ee, e[61] = Oe) : Oe = e[61];
    const Je = qe.flatMap(Oe),
      it = {
        width: P?.width ?? uoC(g),
        height: P?.height ?? iGv
      };
    me = ge ? ge.detached ? DaC({
      badge: ge.placement,
      viewportHeight: _,
      size: it,
      rulerInset: k
    }) : MaC(ge.placement, {
      width: g,
      height: _,
      rulerInset: k
    }, ue, it) : null, be = WaC({
      badges: qe.flatMap(ylC),
      drawn: Pe.map(blC),
      viewport: we
    });
    let rt;
    e[62] !== i || e[63] !== h ? (rt = nt => {
      const ze = i.find(ct => ct.number === nt);
      ze && h(ze.id);
    }, e[62] = i, e[63] = h, e[64] = rt) : rt = e[64], fe = rt, _e = s || void 0, Ee = "glass-10l6tqk glass-10a8y8t glass-b3r6kr glass-47corl", e[65] !== G || e[66] !== c ? (ye = c !== null && V2t("div", {
      "aria-hidden": "true",
      "data-design-annotation-dismiss": "",
      onPointerDown: G,
      className: "glass-10l6tqk glass-10a8y8t glass-67bb7w"
    }), e[65] = G, e[66] = c, e[67] = ye) : ye = e[67], Te = Je.map(_lC), Ce = ee && ie && re && V2t(Hqv, {
      bounds: we,
      interactive: !0,
      markup: re,
      markupScale: se,
      history: oe,
      markupTool: b ?? "move",
      onChange: le,
      onChangeEnd: ce,
      onMarkupChange: ae,
      rect: ie
    }, `crop:${ee.id}`);
    let Ke;
    e[68] !== H || e[69] !== pe || e[70] !== c || e[71] !== ee?.id ? (Ke = nt => {
      const {
        annotation: ze,
        detached: ct,
        placement: ht
      } = nt;
      return V2t(FaC, {
        annotation: ze,
        detached: ct,
        editorOpen: c !== null,
        onHoverChange: j,
        onToggleEditor: H,
        passThrough: pe !== void 0 && ze.id !== ee?.id && RaC(ht, pe, QBi),
        placement: ht
      }, ze.id);
    }, e[68] = H, e[69] = pe, e[70] = c, e[71] = ee?.id, e[72] = Ke) : Ke = e[72], De = Pe.map(Ke), e[20] = T, e[21] = i, e[22] = G, e[23] = H, e[24] = oe, e[25] = I, e[26] = s, e[27] = pe, e[28] = re, e[29] = ie, e[30] = se, e[31] = b, e[32] = P?.height, e[33] = P?.width, e[34] = le, e[35] = ce, e[36] = ae, e[37] = h, e[38] = c, e[39] = ue, e[40] = ee, e[41] = k, e[42] = _, e[43] = g, e[44] = me, e[45] = fe, e[46] = be, e[47] = ge, e[48] = _e, e[49] = Ee, e[50] = ye, e[51] = Te, e[52] = Ce, e[53] = De;
  } else me = e[44], fe = e[45], be = e[46], ge = e[47], _e = e[48], Ee = e[49], ye = e[50], Te = e[51], Ce = e[52], De = e[53];
  let Re;
  e[73] !== n || e[74] !== me || e[75] !== z || e[76] !== oe || e[77] !== o || e[78] !== de || e[79] !== ge || e[80] !== ee?.id ? (Re = ge && me && V2t(IaC, {
    agentId: n,
    annotation: ge.annotation,
    left: me.left,
    managerRef: o,
    marksOwnHistory: ge.annotation.id === ee?.id ? oe.owner : void 0,
    onClose: z,
    onSizeChange: O,
    onSave: de,
    top: me.top
  }, ge.annotation.id), e[73] = n, e[74] = me, e[75] = z, e[76] = oe, e[77] = o, e[78] = de, e[79] = ge, e[80] = ee?.id, e[81] = Re) : Re = e[81];
  let Me;
  e[82] !== fe || e[83] !== be || e[84] !== _ || e[85] !== g ? (Me = V2t(YaC, {
    indicators: be,
    onSelect: fe,
    viewportHeight: _,
    viewportWidth: g
  }), e[82] = fe, e[83] = be, e[84] = _, e[85] = g, e[86] = Me) : Me = e[86];
  let Fe;
  return e[87] !== _e || e[88] !== Ee || e[89] !== ye || e[90] !== Te || e[91] !== Ce || e[92] !== De || e[93] !== Re || e[94] !== Me ? (Fe = Vqv("div", {
    inert: _e,
    className: Ee,
    children: [ye, Te, Ce, De, Re, Me]
  }), e[87] = _e, e[88] = Ee, e[89] = ye, e[90] = Te, e[91] = Ce, e[92] = De, e[93] = Re, e[94] = Me, e[95] = Fe) : Fe = e[95], Fe;
}
function _lC(t) {
  const {
    key: e,
    number: n,
    region: i,
    markup: r,
    box: s
  } = t;
  return Vqv(flC, {
    children: [V2t("div", {
      "aria-hidden": "true",
      "data-design-annotation-box": n,
      ...Ma(u7i.box, i && u7i.regionBox, s)
    }), r && r.shapes.length > 0 && V2t("div", {
      "aria-hidden": "true",
      ...Ma(u7i.boxMarkup, s),
      children: V2t(Bqv, {
        pageSize: r.pageSize,
        shapes: r.shapes
      })
    })]
  }, e);
}
function blC(t) {
  const {
    badgeRect: e
  } = t;
  return e;
}
function ylC(t) {
  const {
    annotation: e,
    detached: n,
    badgeRect: i
  } = t;
  return n ? [] : [{
    number: e.number,
    rect: i
  }];
}
function SlC(t, e) {
  return t - e;
}
function klC(t) {
  const {
    number: e
  } = t;
  return e;
}
var u7i,
  wlC = L({
    "design-annotation-layer.react.js"() {
      "use strict";

      E(), nf(), Yn(), hee(), xdt(), xaC(), BaC(), XaC(), Wqv(), Uqv(), Mqv(), Buc(), q5n(), plC(), u7i = {
        box: {
          kVAEAm: "glass-10l6tqk",
          kB7OPa: "glass-9f619",
          kMzoRj: "glass-mkeg23",
          ksu8eU: "glass-1y0btm7",
          kVAM5u: "glass-68ugyx",
          kaIpWk: "glass-1cum3z5",
          kWkggS: "glass-mtaig3",
          kSiTet: "glass-1ks1olk",
          kfzvcC: "glass-47corl",
          kKVMdj: "glass-1mk7uy6 glass-1aquc0h",
          k44tkh: "glass-12l1aco",
          kyAemX: "glass-a3vuyk",
          $$css: !0
        },
        regionBox: {
          ksu8eU: "glass-bsl7fq",
          kVAM5u: "glass-188w3m",
          $$css: !0
        },
        boxMarkup: {
          kVAEAm: "glass-10l6tqk",
          kVQacm: "glass-b3r6kr",
          kfzvcC: "glass-47corl",
          kKVMdj: "glass-kmt7h5 glass-1aquc0h",
          k44tkh: "glass-12l1aco",
          kyAemX: "glass-a3vuyk",
          $$css: !0
        },
        boxRect: (t, e, n, i) => [{
          k87sOh: t != null ? "glass-jbys53" : t,
          kbCHJM: e != null ? "glass-gq9j65" : e,
          kzqmXN: n != null ? "glass-5lhr3w" : n,
          kZKoxP: i != null ? "glass-16ye13r" : i,
          $$css: !0
        }, {
          "--x-top": (r => typeof r == "number" ? r + "px" : r ?? void 0)(t),
          "--x-left": (r => typeof r == "number" ? r + "px" : r ?? void 0)(e),
          "--x-width": (r => typeof r == "number" ? r + "px" : r ?? void 0)(n),
          "--x-height": (r => typeof r == "number" ? r + "px" : r ?? void 0)(i)
        }]
      };
    }
  });
import { c as ClC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffectEvent as TlC, useState as Kqv } from "./react-runtime/react/esm-index-production.js";
function ElC(t, e, n) {
  const i = ClC(7),
    [r, s] = Kqv(void 0);
  let o;
  i[0] !== n ? (o = f => n(f), i[0] = n, i[1] = o) : o = i[1];
  const a = TlC(o),
    l = e && t?.framed ? t : null,
    c = l !== null,
    [u, d] = Kqv(c);
  u !== c && (d(c), c || s(void 0));
  let h;
  i[2] !== a || i[3] !== l ? (h = f => {
    if (!l) return;
    const g = _ => {
      f.isDisposed || s(_);
    };
    $l(() => {
      a(l).then(_ => g(_.crop), () => g(void 0));
    }, Yqv, f);
  }, i[2] = a, i[3] = l, i[4] = h) : h = i[4];
  let p;
  return i[5] !== l ? (p = [l], i[5] = l, i[6] = p) : p = i[6], cx(h, p), r;
}
var Yqv,
  IlC = L({
    "use-region-draft-thumbnail.react.js"() {
      "use strict";

      E(), Xn(), WA(), Yqv = 200;
    }
  });
import { c as xlC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Component as AlC, createContext as Xqv } from "./react-runtime/react/esm-index-production.js";
import { jsx as oOs, Fragment as RlC, jsxs as PlC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function MlC(t) {
  const e = xlC(6),
    {
      body: n,
      children: i
    } = t;
  let r;
  e[0] !== n || e[1] !== i ? (r = Qqv.map(a => oOs(d7i.Provider, {
    value: n !== a,
    children: oOs(aOs, {
      covered: n !== a,
      children: n === a ? i : null
    })
  }, a)), e[0] = n, e[1] = i, e[2] = r) : r = e[2];
  const s = n === void 0 ? i : null;
  let o;
  return e[3] !== r || e[4] !== s ? (o = PlC(RlC, {
    children: [r, s]
  }), e[3] = r, e[4] = s, e[5] = o) : o = e[5], o;
}
var ttn,
  d7i,
  aOs,
  Qqv,
  K2t = L({
    "covered-conversation-slot.react.js"() {
      "use strict";

      E(), KTe(), ttn = Xqv(!1), d7i = Xqv(!1), aOs = class extends AlC {
        constructor() {
          super(...arguments), this.state = {
            held: null
          };
        }
        static getDerivedStateFromProps(t) {
          return t.covered ? null : {
            held: t.children
          };
        }
        render() {
          const {
              covered: t
            } = this.props,
            {
              held: e
            } = this.state;
          return e == null ? null : oOs("div", {
            ...{
              0: {
                className: "glass-jp7ctv"
              },
              1: {
                className: "glass-1s85apg"
              }
            }[!!t << 0],
            ...(t ? {
              [Eut]: ""
            } : {}),
            children: oOs(ttn.Provider, {
              value: t || this.context,
              children: e
            })
          });
        }
      }, aOs.contextType = ttn, Qqv = ["keep-alive-pool", "agent-panes", "project-panes"];
    }
  });
import { c as DlC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as Zqv, useRef as Jqv } from "./react-runtime/react/esm-index-production.js";
function NlC(t) {
  const e = DlC(10),
    {
      covered: n,
      flushDraft: i,
      readDraft: r,
      hydrate: s
    } = t,
    o = Jqv(n),
    a = Jqv(void 0);
  let l, c;
  e[0] !== n || e[1] !== i || e[2] !== r ? (l = () => {
    if (!n) return () => {
      i(), a.current = r();
    };
  }, c = [n, i, r], e[0] = n, e[1] = i, e[2] = r, e[3] = l, e[4] = c) : (l = e[3], c = e[4]), Zqv(l, c);
  let u, d;
  e[5] !== n || e[6] !== s || e[7] !== r ? (u = () => {
    if (n === o.current || (o.current = n, n)) return;
    const h = a.current;
    a.current = void 0;
    const p = r();
    h !== void 0 && p !== void 0 && h.text === p.text && h.richText === p.richText || s();
  }, d = [n, s, r], e[5] = n, e[6] = s, e[7] = r, e[8] = u, e[9] = d) : (u = e[8], d = e[9]), Zqv(u, d);
}
var LlC = L({
  "use-followup-draft-cover-sync.react.js"() {
    "use strict";

    E();
  }
});
import { createContext as OlC } from "./react-runtime/react/esm-index-production.js";
var TYe,
  Ddt = L({
    "panel-covered-context.react.js"() {
      "use strict";

      E(), TYe = OlC(!1);
    }
  }),
  Z5n,
  lOs,
  h7i = L({
    "glass-window-identity-service.js"() {
      "use strict";

      E(), Un(), kt(), Sd(), Z5n = gl("glassWindowIdentityService"), lOs = class {
        constructor(t) {
          this.isHomeWorkspace = e => e?.id === this.homeWorkspaceIdentifier.id, this.homeWorkspaceIdentifier = _w(t.getWorkspace());
        }
      }, lOs = Ae([F(0, J_)], lOs), Cn(Z5n, lOs, 1, 1);
    }
  });
function ezv(t, e) {
  return t !== void 0 && !e.isHomeWorkspace(t) && !_b(t);
}
function FlC(t) {
  return Kl(t) ? {
    id: t.id,
    uri: t.uri.toJSON()
  } : Eh(t) ? {
    id: t.id,
    configPath: t.configPath.toJSON()
  } : {
    id: t.id
  };
}
function J5n(t) {
  return lS(t) ? {
    type: "workspace",
    id: t.id,
    name: t.name,
    lastUsedAt: t.lastUsedAt,
    remoteAuthority: t.remoteAuthority,
    repoUrls: t.repoUrls,
    displayPath: t.displayPath,
    workspaceIdentifier: FlC(t.workspaceIdentifier)
  } : {
    type: "repo",
    id: t.id,
    name: t.name,
    lastUsedAt: t.lastUsedAt,
    repoUrls: [...t.repoUrls]
  };
}
function BlC(t) {
  switch (t.type) {
    case "workspace":
      return J5n(t);
    case "repo":
      return {
        ...J5n(t),
        scope: Kuc
      };
    case "cloudBucket":
      return {
        ...J5n(E4i(t)),
        scope: Yuc
      };
    case "logicalEnvironment":
      return {
        ...J5n(E4i(t)),
        scope: t.logicalEnvironmentKey
      };
  }
}
function Guc(t) {
  if (t.type === "repo") return Rle(t.repoUrls, t.lastUsedAt);
  const e = Y9(t.workspaceIdentifier);
  if (e) return hC(e, {
    lastUsedAt: t.lastUsedAt,
    remoteAuthority: t.remoteAuthority,
    repoUrls: t.repoUrls,
    displayPath: t.displayPath
  });
}
function UlC(t) {
  return t.type !== "repo" || t.scope === Kuc ? Guc(t) : t.scope === void 0 ? void 0 : l6n(t.repoUrls, t.scope === Yuc ? void 0 : t.scope);
}
function quc(t, e) {
  if (!t) return [];
  try {
    const n = JSON.parse(t);
    if (!Array.isArray(n)) return [];
    const i = [];
    for (const r of n) {
      const s = czv.safeParse(r),
        o = s.success ? e(s.data) : void 0;
      o !== void 0 && i.push(o);
    }
    return i;
  } catch {
    return [];
  }
}
function tzv(t) {
  const e = [...new Set(t.map(n => tf(n)).filter(n => n.length > 0))].sort();
  return e.length > 0 ? `repo:${e.join("|")}` : `repo:${[...t].sort().join("|")}`;
}
function jlC(t) {
  return t.type === "workspace" && Eh(t.workspaceIdentifier) ? sTs(t.workspaceIdentifier) : t.type === "repo" || t.repoUrls && t.repoUrls.length > 0 ? tzv(t.repoUrls) : sTs(t.workspaceIdentifier);
}
function nzv(t, e) {
  return P$(fKe(t)) === P$(e.workspaceIdentifier);
}
function izv(t, e) {
  const n = lTs(t),
    i = jlC(e);
  if (n === i) return !0;
  if (e.type === "workspace") {
    if (nzv(t, e)) return !0;
    const r = Fk(t.trackedGitRepos.value);
    if (e.repoUrls && e.repoUrls.length > 0) return r.length > 0 && GAt(e.repoUrls) === GAt(r);
  }
  return e.type === "repo" ? n === i : !1;
}
function $lC(t, e) {
  return e.type === "repo" ? izv(t, e) : nzv(t, e);
}
function rzv(t) {
  if (typeof t != "object" || t === null) return !1;
  const e = Object.getPrototypeOf(t);
  return e === Object.prototype || e === null;
}
function zuc(t, e) {
  if (Object.is(t, e)) return !0;
  if (st.isUri(t) || st.isUri(e)) return st.isUri(t) && st.isUri(e) && t.toString() === e.toString();
  if (Array.isArray(t) || Array.isArray(e)) return Array.isArray(t) && Array.isArray(e) && t.length === e.length && t.every((n, i) => zuc(n, e[i]));
  if (rzv(t) && rzv(e)) {
    const n = Object.keys(t);
    return n.length === Object.keys(e).length && n.every(i => Object.hasOwn(e, i) && zuc(t[i], e[i]));
  }
  return !1;
}
function szv(t, e) {
  return t.length === e.length && t.every((n, i) => zuc(n, e[i]));
}