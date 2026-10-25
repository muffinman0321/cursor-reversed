function R7T(t) {
  const e = EWi(114),
    {
      pendingQuestionnaire: n,
      composerId: i,
      agentId: r,
      notificationService: s,
      sourceAgentName: o,
      onSaveDraft: a,
      onSubmit: l,
      onSkip: c,
      onMarkdownLinkClick: u,
      isTopActionableTray: d,
      isActiveSurface: h,
      visible: p
    } = t;
  let f;
  e[0] !== n.initialSelections ? (f = () => n.initialSelections, e[0] = n.initialSelections, e[1] = f) : f = e[1];
  const [g, _] = E7n(f);
  let b;
  e[2] !== n.initialFreeformTexts ? (b = () => n.initialFreeformTexts, e[2] = n.initialFreeformTexts, e[3] = b) : b = e[3];
  const [y, S] = E7n(b);
  let k;
  e[4] !== n.initialFreeformRichTexts ? (k = () => n.initialFreeformRichTexts, e[4] = n.initialFreeformRichTexts, e[5] = k) : k = e[5];
  const [w, T] = E7n(k);
  let I;
  e[6] !== n.initialSelections || e[7] !== n.params.questions ? (I = () => $Pf(n.params.questions ?? [], n.initialSelections), e[6] = n.initialSelections, e[7] = n.params.questions, e[8] = I) : I = e[8];
  const [A, P] = E7n(I),
    [M, N] = E7n(!1),
    O = Fin(!1),
    U = Fin(null),
    j = Op(Vev);
  let $;
  e[9] !== n.params.questions ? ($ = n.params.questions ?? [], e[9] = n.params.questions, e[10] = $) : $ = e[10];
  const H = $;
  let W;
  e[11] !== s || e[12] !== l ? (W = (ht, xe, lt) => {
    O.current || (O.current = !0, N(!0), l(ht, xe, lt).then(He => {
      He || s.error("Could not submit the questionnaire. Please try again.");
    }).catch(() => {
      s.error("Could not submit the questionnaire. Please try again.");
    }).finally(() => {
      O.current = !1, N(!1);
    }));
  }, e[11] = s, e[12] = l, e[13] = W) : W = e[13];
  const z = W,
    K = G7i();
  let G;
  e[14] !== s || e[15] !== c ? (G = () => {
    O.current || (O.current = !0, N(!0), c().catch(() => {
      s.error("Could not skip the questionnaire. Please try again.");
    }).finally(() => {
      O.current = !1, N(!1);
    }));
  }, e[14] = s, e[15] = c, e[16] = G) : G = e[16];
  const Y = G;
  let Q;
  e[17] !== a ? (Q = (ht, xe, lt) => {
    O.current || (_(ht), S(xe), T(lt), a(ht, xe, lt));
  }, e[17] = a, e[18] = Q) : Q = e[18];
  const X = Q;
  let ee;
  e[19] !== A || e[20] !== H || e[21] !== z ? (ee = (ht, xe, lt) => {
    const He = H[A],
      Ne = Avl(H, He?.id, ht);
    switch (Ne.type) {
      case "submit":
        {
          z(ht, xe, lt);
          return;
        }
      case "advance":
        {
          P(Ne.nextStepIndex);
          return;
        }
      case "none":
        return;
      default:
        return;
    }
  }, e[19] = A, e[20] = H, e[21] = z, e[22] = ee) : ee = e[22];
  const te = ee;
  let ie;
  e[23] !== A || e[24] !== w || e[25] !== y || e[26] !== H || e[27] !== g || e[28] !== X ? (ie = (ht, xe, lt) => {
    if (O.current) return;
    const He = g[ht] ?? [],
      Ne = He.includes(xe),
      ot = H[A]?.id === ht,
      gt = UPf(He, xe, lt),
      pt = {
        ...g,
        [ht]: gt
      };
    if (X(pt, y, w), ot && !lt && !Ne && xe !== kX) {
      const mt = Avl(H, ht, pt);
      mt.type === "advance" && P(mt.nextStepIndex);
    }
  }, e[23] = A, e[24] = w, e[25] = y, e[26] = H, e[27] = g, e[28] = X, e[29] = ie) : ie = e[29];
  const re = ie;
  let se;
  e[30] !== w || e[31] !== y || e[32] !== g || e[33] !== X ? (se = (ht, xe, lt) => {
    if (O.current) return;
    const He = {
      ...w
    };
    if (lt && lt.length > 0 ? He[ht] = lt : delete He[ht], !(g[ht] ?? []).includes(kX)) {
      X({
        ...g,
        [ht]: [...(g[ht] ?? []), kX]
      }, {
        ...y,
        [ht]: xe
      }, He);
      return;
    }
    X(g, {
      ...y,
      [ht]: xe
    }, He);
  }, e[30] = w, e[31] = y, e[32] = g, e[33] = X, e[34] = se) : se = e[34];
  const oe = se;
  let le;
  e[35] !== te || e[36] !== w || e[37] !== y || e[38] !== g ? (le = () => {
    te(g, y, w);
  }, e[35] = te, e[36] = w, e[37] = y, e[38] = g, e[39] = le) : le = e[39];
  const ce = le;
  let ae;
  e[40] !== te || e[41] !== w || e[42] !== y || e[43] !== g || e[44] !== X ? (ae = ht => {
    const {
        questionId: xe,
        text: lt,
        richText: He
      } = ht,
      Ne = g[xe] ?? [],
      tt = Ne.includes(kX) ? g : {
        ...g,
        [xe]: [...Ne, kX]
      },
      ot = {
        ...y,
        [xe]: lt
      },
      gt = {
        ...w
      };
    He && He.length > 0 ? gt[xe] = He : delete gt[xe], X(tt, ot, gt), te(tt, ot, gt);
  }, e[40] = te, e[41] = w, e[42] = y, e[43] = g, e[44] = X, e[45] = ae) : ae = e[45];
  const de = ae;
  let ue;
  e[46] !== ce || e[47] !== d ? (ue = () => {
    if (!d) return;
    const ht = U.current,
      xe = jG_(ht, ht?.ownerDocument.activeElement ?? null);
    if (xe.kind !== "continue") {
      xe.target.click();
      return;
    }
    ce();
  }, e[46] = ce, e[47] = d, e[48] = ue) : ue = e[48], du("trayPrimaryActionRequested", ue);
  let me;
  e[49] !== d || e[50] !== Y ? (me = () => {
    d && Y();
  }, e[49] = d, e[50] = Y, e[51] = me) : me = e[51], du("traySecondaryActionRequested", me);
  let be;
  e[52] !== h || e[53] !== d || e[54] !== p ? (be = {
    visible: p,
    isTopActionableTray: d,
    isActiveSurface: h
  }, e[52] = h, e[53] = d, e[54] = p, e[55] = be) : be = e[55], $G_(U, be);
  let ge, _e;
  e[56] !== r || e[57] !== i || e[58] !== d || e[59] !== p ? (ge = () => {
    const ht = U.current,
      xe = ht?.ownerDocument.defaultView;
    if (!(!i || !r || !ht || !xe || !p || !d)) return b6i(i, "questionnaire", {
      agentId: r,
      focus: () => X$s(ht),
      isFocused: () => {
        const lt = ht.ownerDocument.activeElement;
        return lt !== null && ht.contains(lt);
      }
    }, xe);
  }, _e = [i, r, p, d], e[56] = r, e[57] = i, e[58] = d, e[59] = p, e[60] = ge, e[61] = _e) : (ge = e[60], _e = e[61]), Q$s(ge, _e);
  const Ee = Fin(A);
  let ye, Te;
  e[62] !== A ? (ye = () => {
    const ht = Ee.current;
    if (Ee.current = A, ht === A || !y$s(U.current) || y$s(j$r(U.current))) return;
    const xe = H1(() => {
      X$s(U.current);
    });
    return () => xe.dispose();
  }, Te = [A], e[62] = A, e[63] = ye, e[64] = Te) : (ye = e[63], Te = e[64]), Q$s(ye, Te);
  let Ce;
  e[65] !== i ? (Ce = ht => {
    if (!T7T(ht)) return;
    ht.preventDefault();
    const xe = ht.currentTarget.ownerDocument.defaultView;
    i && xe && mEs(i, xe)?.cycleMode?.();
  }, e[65] = i, e[66] = Ce) : Ce = e[66];
  const De = Ce,
    Re = H[A]?.id;
  let Me;
  e[67] !== H || e[68] !== g || e[69] !== Re ? (Me = Avl(H, Re, g), e[67] = H, e[68] = g, e[69] = Re, e[70] = Me) : Me = e[70];
  const Fe = Me,
    we = M || Fe.type === "none",
    $e = Math.max(H.length, 1);
  let Le;
  e[71] !== H.length || e[72] !== o ? (Le = GG_(H.length, o), e[71] = H.length, e[72] = o, e[73] = Le) : Le = e[73];
  let qe;
  e[74] !== Le ? (qe = jU(gi.HeaderContent, {
    children: jU(gi.HeaderTitle, {
      tone: "muted",
      children: Le
    })
  }), e[74] = Le, e[75] = qe) : qe = e[75];
  let Ue;
  e[76] === Symbol.for("react.memo_cache_sentinel") ? (Ue = jU(gi.HeaderTrailing, {
    children: jU(yEe, {})
  }), e[76] = Ue) : Ue = e[76];
  let Pe;
  e[77] !== qe ? (Pe = Z$s(gi.Header, {
    paddingBottom: !1,
    children: [qe, Ue]
  }), e[77] = qe, e[78] = Pe) : Pe = e[78];
  let Oe;
  e[79] !== w || e[80] !== y || e[81] !== de || e[82] !== u || e[83] !== H || e[84] !== g || e[85] !== re || e[86] !== oe ? (Oe = H.map((ht, xe) => {
    const lt = g[ht.id] ?? [],
      He = Ads(ht.options),
      Ne = ht.allowMultiple ?? !1,
      tt = y[ht.id] ?? "",
      ot = w[ht.id];
    return Z$s(gi.Step, {
      id: ht.id,
      scrollBlock: "start",
      stepIndex: xe,
      title: jU(hT, {
        normalized: !0,
        onLinkClick: u,
        size: "md",
        children: ht.prompt
      }),
      children: [He.map((gt, pt) => jU(w7T, {
        allowMultiple: Ne,
        option: gt,
        optionIdx: pt,
        questionId: ht.id,
        selected: lt.includes(gt.id),
        toggleOption: re
      }, gt.id)), jU(E7T, {
        allowMultiple: Ne,
        freeformRichText: ot,
        freeformValue: tt,
        index: He.length,
        onSubmitFreeform: de,
        questionId: ht.id,
        selected: lt.includes(kX),
        trayAnchorRef: U,
        toggleOption: re,
        updateFreeformText: oe
      }, `${ht.id}-${kX}`)]
    }, ht.id);
  }), e[79] = w, e[80] = y, e[81] = de, e[82] = u, e[83] = H, e[84] = g, e[85] = re, e[86] = oe, e[87] = Oe) : Oe = e[87];
  let Je;
  e[88] !== Oe ? (Je = jU(gi.Body, {
    children: jU(gi.Steps, {
      children: Oe
    })
  }), e[88] = Oe, e[89] = Je) : Je = e[89];
  const it = Fe.type === "advance" ? "Next" : "Continue";
  let rt;
  e[90] !== j || e[91] !== ce || e[92] !== we || e[93] !== it ? (rt = jU(A7T, {
    disabled: we,
    keybindingLabel: j,
    label: it,
    onClick: ce
  }), e[90] = j, e[91] = ce, e[92] = we, e[93] = it, e[94] = rt) : rt = e[94];
  let Ke;
  e[95] !== M || e[96] !== Y ? (Ke = jU(Fn, {
    disabled: M,
    onClick: Y,
    children: "Skip"
  }), e[95] = M, e[96] = Y, e[97] = Ke) : Ke = e[97];
  let nt;
  e[98] !== H.length ? (nt = H.length > 1 ? jU(gi.Stepper, {}) : null, e[98] = H.length, e[99] = nt) : nt = e[99];
  let ze;
  e[100] !== rt || e[101] !== Ke || e[102] !== nt ? (ze = jU(gi.Footer, {
    primaryAction: rt,
    secondaryAction: Ke,
    tertiaryAction: nt
  }), e[100] = rt, e[101] = Ke, e[102] = nt, e[103] = ze) : ze = e[103];
  let ct;
  return e[104] !== K || e[105] !== A || e[106] !== ce || e[107] !== De || e[108] !== $e || e[109] !== Pe || e[110] !== Je || e[111] !== ze || e[112] !== p ? (ct = Z$s(gi.Root, {
    className: "glass-questionnaire-tray",
    currentStepIndex: A,
    enableKeyboardNavigation: !0,
    maxHeight: 320,
    onCancel: K,
    onKeyDown: De,
    onStepChange: P,
    onSubmit: ce,
    ref: U,
    tabIndex: -1,
    totalSteps: $e,
    visible: p,
    children: [Pe, Je, ze]
  }), e[104] = K, e[105] = A, e[106] = ce, e[107] = De, e[108] = $e, e[109] = Pe, e[110] = Je, e[111] = ze, e[112] = p, e[113] = ct) : ct = e[113], ct;
}
var P7T = L({
  "questionnaire-tray.react.js"() {
    "use strict";

    E(), Rt(), CR(), Lt(), Pzl(), FAs(), KI(), Y2i(), Bm(), nce(), k1(), Uk(), f7T(), Yn(), ax(), xc(), cWi(), k7T(), $hc(), HG_(), Ace();
  }
});
function qG_(t, e, n) {
  if (!e || !n) return null;
  const i = t.indexOf(e),
    r = t.indexOf(n);
  return i < 0 || r < 0 || i === r ? null : {
    boundaryIndex: i < r ? r + 1 : r,
    targetItemId: n,
    isInsertAfter: i < r
  };
}
var M7T = L({
  "queue-tray-drag-utils.js"() {
    "use strict";

    E();
  }
});
import { useEffect as D7T, useState as N7T } from "./react-runtime/react/esm-index-production.js";
function L7T(t, e) {
  const n = Qe(a_),
    [i, r] = N7T(void 0);
  return D7T(() => {
    let s = !1,
      o;
    return (async () => {
      try {
        const a = await n.readFile(st.file(t));
        if (s) return;
        const l = a.value.buffer,
          c = new Blob([l.slice()], e ? {
            type: e
          } : void 0);
        o = URL.createObjectURL(c), r(o);
      } catch {}
    })(), () => {
      s = !0, o && URL.revokeObjectURL(o);
    };
  }, [n, t, e]), i;
}
var O7T = L({
  "use-image-src.react.js"() {
    "use strict";

    E(), Sn(), vv(), Yn();
  }
});
import { c as kDt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as F7T, useEffect as zG_, useId as B7T, useRef as U7T, useState as IWi } from "./react-runtime/react/esm-index-production.js";
import { Fragment as j7T, jsx as px, jsxs as Z7e } from "./react-runtime/react/esm-jsx-runtime-production.js";
function $7T(t) {
  const e = kDt(16),
    {
      agentId: n,
      count: i
    } = t;
  let r;
  e[0] !== n || e[1] !== i ? (r = {
    agentId: n,
    count: i,
    open: !1
  }, e[0] = n, e[1] = i, e[2] = r) : r = e[2];
  const [s, o] = IWi(r);
  let a = s;
  if (s.agentId !== n || s.count !== i) {
    let u;
    e[3] !== n || e[4] !== i || e[5] !== s.agentId || e[6] !== s.count || e[7] !== s.open ? (u = s.agentId === n && u8C({
      open: s.open,
      previousCount: s.count,
      nextCount: i
    }), e[3] = n, e[4] = i, e[5] = s.agentId, e[6] = s.count, e[7] = s.open, e[8] = u) : u = e[8];
    let d;
    e[9] !== n || e[10] !== i || e[11] !== u ? (d = {
      agentId: n,
      count: i,
      open: u
    }, e[9] = n, e[10] = i, e[11] = u, e[12] = d) : d = e[12], a = d, o(a);
  }
  let l;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (l = u => o(d => ({
    ...d,
    open: u
  })), e[13] = l) : l = e[13];
  let c;
  return e[14] !== a.open ? (c = {
    onOpenChange: l,
    open: a.open
  }, e[14] = a.open, e[15] = c) : c = e[15], c;
}
function H7T({
  anchor: t,
  available: e,
  content: n,
  eventKey: i,
  onOpenChange: r,
  open: s
}) {
  return {
    available: e,
    content: n,
    eventKey: i,
    id: "queue",
    presentation: {
      anchor: t,
      openRequest: {
        requested: s,
        onRequestChange: r
      },
      type: "anchored"
    }
  };
}
function VG_(t, e) {
  return `${t}-option-${e}`;
}
function KG_(t) {
  const e = kDt(4),
    {
      segments: n
    } = t;
  let i;
  e[0] !== n ? (i = n.map(W7T), e[0] = n, e[1] = i) : i = e[1];
  let r;
  return e[2] !== i ? (r = px(j7T, {
    children: i
  }), e[2] = i, e[3] = r) : r = e[3], r;
}
function W7T(t, e) {
  const n = `${t.kind}-${e}`;
  return t.kind === "command" ? px("span", {
    className: "glass-1izesbo",
    children: t.text
  }, n) : t.kind === "mention" ? px("span", {
    className: "glass-l1v4ol",
    children: t.text
  }, n) : px(F7T, {
    children: t.text
  }, n);
}
function G7T(t) {
  const e = kDt(2),
    {
      imagePath: n
    } = t,
    i = L7T(n);
  if (!i) return null;
  let r;
  return e[0] !== i ? (r = px("img", {
    alt: "",
    draggable: !1,
    src: i,
    className: "glass-1kky2od glass-lup9mm glass-1bl94mz glass-l1xv1r glass-2lah0s"
  }), e[0] = i, e[1] = r) : r = e[1], r;
}
function q7T(t) {
  return Gp.uriToBrowserUri(st.file(t)).toString();
}
function z7T(t) {
  const e = kDt(7),
    {
      video: n
    } = t;
  let i;
  e[0] !== n.path ? (i = q7T(n.path), e[0] = n.path, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] !== r ? (s = px("video", {
    "aria-hidden": !0,
    className: "glass-1lliihq glass-h8yej3 glass-5yr21d glass-l1xv1r",
    muted: !0,
    playsInline: !0,
    preload: "metadata",
    src: r
  }), e[2] = r, e[3] = s) : s = e[3];
  let o;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (o = px("span", {
    "aria-hidden": !0,
    className: "glass-10l6tqk glass-wa60dl glass-1nrll8i glass-11lhmoz glass-78zum5 glass-6s0dn4 glass-l56j7k glass-ci0xqf glass-1hagigm glass-16rqkct glass-20rimb glass-1lj49mi",
    children: px("svg", {
      fill: "currentColor",
      viewBox: "0 0 24 24",
      className: "glass-1f9tj09 glass-b8htw9 glass-166svh4",
      children: px("path", {
        d: "M8 5v14l11-7z"
      })
    })
  }), e[4] = o) : o = e[4];
  let a;
  return e[5] !== s ? (a = Z7e("span", {
    className: "glass-1n2onr6 glass-3nfvp2 glass-1kky2od glass-lup9mm glass-2lah0s glass-b3r6kr glass-1bl94mz glass-i07v4r",
    children: [s, o]
  }), e[5] = s, e[6] = a) : a = e[6], a;
}
function YG_(t) {
  const e = kDt(16),
    {
      imagePaths: n,
      videos: i
    } = t;
  let r, s, o, a, l, c;
  if (e[0] !== n || e[1] !== i) {
    a = Symbol.for("react.early_return_sentinel");
    e: {
      const h = n.slice(0, bDc),
        p = i.slice(0, bDc - h.length);
      if (c = h.length + p.length, l = n.length + i.length, l === 0) {
        a = null;
        break e;
      }
      r = "glass-3nfvp2 glass-6s0dn4 glass-195vfkc glass-2lah0s", s = h.map(K7T), o = p.map(V7T);
    }
    e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l, e[7] = c;
  } else r = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7];
  if (a !== Symbol.for("react.early_return_sentinel")) return a;
  let u;
  e[8] !== l || e[9] !== c ? (u = l > c && Z7e("span", {
    className: "glass-vwhms9 glass-4b2ntj glass-1x5zllk",
    children: ["+", l - c]
  }), e[8] = l, e[9] = c, e[10] = u) : u = e[10];
  let d;
  return e[11] !== r || e[12] !== s || e[13] !== o || e[14] !== u ? (d = Z7e("span", {
    className: r,
    children: [s, o, u]
  }), e[11] = r, e[12] = s, e[13] = o, e[14] = u, e[15] = d) : d = e[15], d;
}
function V7T(t) {
  return px(z7T, {
    video: t
  }, t.path);
}
function K7T(t) {
  return px(G7T, {
    imagePath: t
  }, t);
}
function Y7T() {
  return {
    x: 0,
    y: 0,
    scaleX: 1,
    scaleY: 1
  };
}
function X7T(t) {
  const e = kDt(35),
    {
      item: n,
      isEditing: i,
      isActive: r,
      isFocused: s,
      isDragActive: o,
      isDropIndicatorBefore: a,
      isDropIndicatorAfter: l,
      hoverActions: c,
      optionId: u,
      onClick: d,
      onDoubleClick: h,
      onPointerFocus: p,
      suppressPointerHoverHighlight: f
    } = t,
    g = f === void 0 ? !1 : f;
  let _;
  e[0] !== n.id ? (_ = {
    id: n.id
  }, e[0] = n.id, e[1] = _) : _ = e[1];
  const {
    attributes: b,
    listeners: y,
    setNodeRef: S,
    isDragging: k
  } = aMs(_);
  let w;
  if (e[2] !== b) {
    const {
      role: ee,
      ...te
    } = b;
    w = te, e[2] = b, e[3] = w;
  } else w = e[3];
  const T = c && c.length > 0 && !i;
  let I;
  e[4] !== n.imagePaths || e[5] !== n.videos ? (I = n.imagePaths.length > 0 || n.videos.length > 0 ? px(YG_, {
    imagePaths: n.imagePaths,
    videos: n.videos
  }) : void 0, e[4] = n.imagePaths, e[5] = n.videos, e[6] = I) : I = e[6];
  const A = I,
    P = n.label || void 0,
    M = k || void 0,
    N = a ? "before" : l ? "after" : void 0,
    O = i || void 0,
    U = g && s ? !0 : void 0,
    j = r || void 0,
    $ = i || s,
    H = T ? c : void 0,
    W = g ? Lee.focusedActionsRowActions : void 0;
  let z;
  e[7] !== n.segments ? (z = px(KG_, {
    segments: n.segments
  }), e[7] = n.segments, e[8] = z) : z = e[8];
  const K = i ? "Editing" : void 0,
    G = o ? Lee.rowDragActive : null,
    Y = g ? Lee.focusedActionsRow : null;
  let Q;
  e[9] !== G || e[10] !== Y ? (Q = [Lee.row, Lee.rowDraggable, G, Y], e[9] = G, e[10] = Y, e[11] = Q) : Q = e[11];
  let X;
  return e[12] !== r || e[13] !== n.id || e[14] !== A || e[15] !== y || e[16] !== d || e[17] !== h || e[18] !== p || e[19] !== u || e[20] !== w || e[21] !== S || e[22] !== $ || e[23] !== H || e[24] !== W || e[25] !== z || e[26] !== K || e[27] !== Q || e[28] !== P || e[29] !== M || e[30] !== N || e[31] !== O || e[32] !== U || e[33] !== j ? (X = px(gi.Row, {
    "aria-label": P,
    "aria-selected": r,
    contentStyle: Lee.rowContent,
    "data-draggable": "true",
    "data-dragging": M,
    "data-drop-indicator": N,
    "data-editing": O,
    "data-focused": U,
    "data-keyboard-focused": j,
    "data-queue-item-id": n.id,
    "data-queue-row": "true",
    highlighted: $,
    hoverActions: H,
    hoverActionsStyle: W,
    id: u,
    label: z,
    labelStyle: Lee.rowLabel,
    leading: A,
    onClick: d,
    onDoubleClick: h,
    onPointerMove: p,
    ref: S,
    role: "option",
    statusText: K,
    stylexStyles: Q,
    ...w,
    ...y,
    tabIndex: -1
  }), e[12] = r, e[13] = n.id, e[14] = A, e[15] = y, e[16] = d, e[17] = h, e[18] = p, e[19] = u, e[20] = w, e[21] = S, e[22] = $, e[23] = H, e[24] = W, e[25] = z, e[26] = K, e[27] = Q, e[28] = P, e[29] = M, e[30] = N, e[31] = O, e[32] = U, e[33] = j, e[34] = X) : X = e[34], X;
}
function Q7T(t) {
  const e = kDt(27),
    {
      item: n,
      isEditing: i,
      isActive: r,
      isFocused: s,
      isDragActive: o,
      isDropIndicatorBefore: a,
      isDropIndicatorAfter: l,
      hoverActions: c,
      optionId: u,
      onClick: d,
      onDoubleClick: h,
      onPointerFocus: p,
      suppressPointerHoverHighlight: f
    } = t,
    g = f === void 0 ? !1 : f,
    _ = c && c.length > 0 && !i;
  let b;
  e[0] !== n.imagePaths || e[1] !== n.videos ? (b = n.imagePaths.length > 0 || n.videos.length > 0 ? px(YG_, {
    imagePaths: n.imagePaths,
    videos: n.videos
  }) : void 0, e[0] = n.imagePaths, e[1] = n.videos, e[2] = b) : b = e[2];
  const y = b,
    S = n.label || void 0,
    k = a ? "before" : l ? "after" : void 0,
    w = i || void 0,
    T = g && s ? !0 : void 0,
    I = r || void 0,
    A = i || s,
    P = _ ? c : void 0,
    M = g ? Lee.focusedActionsRowActions : void 0;
  let N;
  e[3] !== n.segments ? (N = px(KG_, {
    segments: n.segments
  }), e[3] = n.segments, e[4] = N) : N = e[4];
  const O = i ? "Editing" : void 0,
    U = o ? Lee.rowDragActive : null,
    j = g ? Lee.focusedActionsRow : null;
  let $;
  e[5] !== U || e[6] !== j ? ($ = [Lee.row, U, j], e[5] = U, e[6] = j, e[7] = $) : $ = e[7];
  let H;
  return e[8] !== r || e[9] !== n.id || e[10] !== y || e[11] !== d || e[12] !== h || e[13] !== p || e[14] !== u || e[15] !== M || e[16] !== N || e[17] !== O || e[18] !== $ || e[19] !== S || e[20] !== k || e[21] !== w || e[22] !== T || e[23] !== I || e[24] !== A || e[25] !== P ? (H = px(gi.Row, {
    "aria-label": S,
    "aria-selected": r,
    contentStyle: Lee.rowContent,
    "data-drop-indicator": k,
    "data-editing": w,
    "data-focused": T,
    "data-keyboard-focused": I,
    "data-queue-item-id": n.id,
    "data-queue-row": "true",
    highlighted: A,
    hoverActions: P,
    hoverActionsStyle: M,
    id: u,
    label: N,
    labelStyle: Lee.rowLabel,
    leading: y,
    onClick: d,
    onDoubleClick: h,
    onPointerMove: p,
    role: "option",
    statusText: O,
    stylexStyles: $,
    tabIndex: -1
  }), e[8] = r, e[9] = n.id, e[10] = y, e[11] = d, e[12] = h, e[13] = p, e[14] = u, e[15] = M, e[16] = N, e[17] = O, e[18] = $, e[19] = S, e[20] = k, e[21] = w, e[22] = T, e[23] = I, e[24] = A, e[25] = P, e[26] = H) : H = e[26], H;
}
function Z7T(t) {
  const e = kDt(143),
    {
      items: n,
      handleRemove: i,
      handleSubmitItem: r,
      handleSteerItem: s,
      canSteer: o,
      steerEnabled: a,
      handleMoveItemToNewChat: l,
      steerNuxOpen: c,
      onOpenSteerSettings: u,
      onDismissSteerNux: d,
      handleEditItem: h,
      handleReorder: p,
      isDragEnabled: f,
      isProjectAgent: g,
      editingItemId: _,
      keyboardFocused: b,
      activeItemId: y,
      focusContainerRef: S,
      onActiveItemChange: k,
      onQueueContainerFocusChange: w,
      onStartMultitasking: T,
      isStartingMultitasking: I,
      showSendKeyHint: A,
      isLocked: P
    } = t,
    M = o === void 0 ? !1 : o,
    N = a === void 0 ? !1 : a,
    O = c === void 0 ? !1 : c,
    U = b === void 0 ? !1 : b,
    j = A === void 0 ? !1 : A,
    $ = P === void 0 ? !1 : P,
    H = B7T(),
    W = _l("agent_context_injection"),
    [z, K] = IWi(void 0),
    G = Op(Jev),
    Y = Op(etv),
    Q = Op(ttv);
  let X;
  e[0] !== n ? (X = n.map(t8T), e[0] = n, e[1] = X) : X = e[1];
  const ee = X;
  let te;
  e[2] !== ee || e[3] !== z ? (te = ee.includes(z ?? "") ? z : void 0, e[2] = ee, e[3] = z, e[4] = te) : te = e[4];
  const ie = te;
  let re;
  e: {
    if (!W) {
      re = U ? y : void 0;
      break e;
    }
    if (ie !== void 0) {
      re = ie;
      break e;
    }
    if (U) {
      re = y;
      break e;
    }
    re = j && n.length > 1 ? n[0]?.id : void 0;
  }
  const se = re;
  let oe;
  e: {
    if (W || Y === void 0 || Y === "") {
      oe = void 0;
      break e;
    }
    const Xt = !j,
      vn = j ? !0 : void 0;
    let Hn;
    e[5] !== Y ? (Hn = D("glass.queueTray.sendKeyHint", "{0} to Send", Y), e[5] = Y, e[6] = Hn) : Hn = e[6];
    let Rn;
    e[7] !== Xt || e[8] !== vn || e[9] !== Hn ? (Rn = px(Jt, {
      "aria-hidden": Xt,
      className: "ui-tray-header__queue-send-key-hint",
      color: "quaternary",
      "data-visible": vn,
      rootStyle: Lee.sendKeyHint,
      size: "sm",
      children: Hn
    }), e[7] = Xt, e[8] = vn, e[9] = Hn, e[10] = Rn) : Rn = e[10], oe = Rn;
  }
  const le = oe;
  let ce;
  e[11] !== y || e[12] !== H ? (ce = y !== void 0 ? VG_(H, y) : void 0, e[11] = y, e[12] = H, e[13] = ce) : ce = e[13];
  const ae = ce,
    [de, ue] = IWi(null),
    [pe, me] = IWi(null);
  let fe;
  e[14] !== de || e[15] !== ee || e[16] !== pe ? (fe = qG_(ee, de, pe), e[14] = de, e[15] = ee, e[16] = pe, e[17] = fe) : fe = e[17];
  const be = fe;
  let ge;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (ge = {
    activationConstraint: {
      distance: 5
    }
  }, e[18] = ge) : ge = e[18];
  const _e = L7l(N7l(rLn, ge));
  let Ee;
  e[19] !== T ? (Ee = Xt => {
    Xt.stopPropagation(), T?.();
  }, e[19] = T, e[20] = Ee) : Ee = e[20];
  const ye = Ee;
  let Te;
  e[21] !== y || e[22] !== U || e[23] !== k ? (Te = Xt => {
    Xt === y && U || k?.(Xt);
  }, e[21] = y, e[22] = U, e[23] = k, e[24] = Te) : Te = e[24];
  const Ce = Te;
  let De;
  e[25] !== Ce ? (De = Xt => () => Ce(Xt), e[25] = Ce, e[26] = De) : De = e[26];
  const Re = De;
  let Me;
  e[27] !== h || e[28] !== $ ? (Me = Xt => vn => {
    vn.preventDefault(), !$ && h(Xt);
  }, e[27] = h, e[28] = $, e[29] = Me) : Me = e[29];
  const Fe = Me;
  let we;
  e[30] !== y || e[31] !== U || e[32] !== k ? (we = Xt => {
    U && Xt !== y && k?.(Xt);
  }, e[30] = y, e[31] = U, e[32] = k, e[33] = we) : we = e[33];
  const $e = we;
  let Le;
  e[34] !== $e ? (Le = Xt => () => $e(Xt), e[34] = $e, e[35] = Le) : Le = e[35];
  const qe = Le;
  let Ue;
  e[36] === Symbol.for("react.memo_cache_sentinel") ? (Ue = Xt => vn => {
    K(Hn => vn ? Xt : Hn === Xt ? void 0 : Hn);
  }, e[36] = Ue) : Ue = e[36];
  const Pe = Ue,
    Oe = JBe();
  let Je;
  e[37] !== Oe ? (Je = () => {
    Oe({
      openTab: "chat",
      idToScrollTo: tYt
    });
  }, e[37] = Oe, e[38] = Je) : Je = e[38];
  const it = Je,
    [rt, Ke] = IWi(e8T);
  let nt, ze;
  e[39] === Symbol.for("react.memo_cache_sentinel") ? (nt = () => {
    const Xt = Pve.getInstance(),
      vn = () => {
        const Rn = Xt.keyStatus,
          Bn = vNn(Rn);
        Ke(Hi => Hi === Bn ? Hi : Bn);
      };
    vn();
    const Hn = Xt.event(vn);
    return () => Hn.dispose();
  }, ze = [], e[39] = nt, e[40] = ze) : (nt = e[39], ze = e[40]), zG_(nt, ze);
  const ct = M && s !== void 0;
  let ht;
  e[41] !== rt || e[42] !== ct || e[43] !== N ? (ht = VLi({
    canSteer: ct,
    steerEnabled: N,
    oppositeRequested: rt
  }), e[41] = rt, e[42] = ct, e[43] = N, e[44] = ht) : ht = e[44];
  const xe = ht;
  let lt;
  e[45] !== w ? (lt = Xt => {
    const vn = Xt.relatedTarget;
    pMc(Xt.currentTarget, vn) || w?.(!0);
  }, e[45] = w, e[46] = lt) : lt = e[46];
  const He = lt;
  let Ne;
  e[47] !== w ? (Ne = Xt => {
    const vn = Xt.relatedTarget;
    pMc(Xt.currentTarget, vn) || w?.(!1);
  }, e[47] = w, e[48] = Ne) : Ne = e[48];
  const tt = Ne;
  let ot;
  e[49] !== G || e[50] !== h || e[51] !== l || e[52] !== it || e[53] !== i || e[54] !== s || e[55] !== r || e[56] !== $ || e[57] !== rt || e[58] !== Q || e[59] !== xe || e[60] !== Y || e[61] !== W || e[62] !== ie ? (ot = Xt => $ ? [] : [...(W ? [{
    label: !rt && Y !== void 0 && Y !== "" ? `${xe.label} ${Y}` : xe.label,
    variant: "ghost",
    onClick: () => xe.effectiveMode === "steer" && s !== void 0 ? s(Xt) : r(Xt),
    "aria-label": xe.label,
    tooltip: xe.tooltip,
    dataAttributes: {
      "data-queue-action": xe.effectiveMode === "steer" ? "steer" : "send"
    }
  }] : []), {
    icon: "pencil",
    onClick: () => h(Xt),
    "aria-label": "Edit",
    shortcut: G,
    dataAttributes: {
      "data-queue-action": "edit"
    }
  }, ...(W ? [] : [{
    icon: "arrow-up",
    onClick: () => r(Xt),
    "aria-label": "Send now",
    shortcut: Y,
    dataAttributes: {
      "data-queue-action": "send"
    }
  }]), {
    icon: "trash",
    onClick: () => i(Xt),
    "aria-label": "Remove",
    shortcut: Q,
    dataAttributes: {
      "data-queue-action": "remove"
    }
  }, ...(W ? [{
    key: "more",
    render: Z7e(mn, {
      onOpenChange: Pe(Xt),
      open: ie === Xt,
      children: [px(mn.Trigger, {
        children: px(co, {
          "aria-label": "More actions",
          "data-queue-action": "more",
          icon: "ellipsis",
          onClick: J7T,
          size: "sm"
        })
      }), Z7e(mn.Content, {
        "aria-label": "Queued message actions",
        minWidth: 220,
        placement: "top-end",
        children: [l !== void 0 ? px(mn.Item, {
          onSelect: () => l(Xt),
          children: "Move to Side Chat"
        }) : null, xe.oppositeMode !== void 0 ? px(mn.Item, {
          description: xe.oppositeDescription,
          onSelect: () => xe.oppositeMode === "steer" && s !== void 0 ? s(Xt) : r(Xt),
          children: xe.oppositeLabel
        }) : null, l !== void 0 || xe.oppositeMode !== void 0 ? px(mn.Separator, {}) : null, px(mn.Item, {
          onSelect: it,
          trailing: px($t, {
            name: "arrow-right-up",
            size: "sm"
          }),
          children: "New Message Settings"
        })]
      })]
    }, "more")
  }] : [])], e[49] = G, e[50] = h, e[51] = l, e[52] = it, e[53] = i, e[54] = s, e[55] = r, e[56] = $, e[57] = rt, e[58] = Q, e[59] = xe, e[60] = Y, e[61] = W, e[62] = ie, e[63] = ot) : ot = e[63];
  const gt = ot,
    pt = U7T(void 0);
  let mt, bt;
  e[64] !== ae || e[65] !== S || e[66] !== U ? (mt = () => {
    if (!U || !ae) {
      pt.current = void 0;
      return;
    }
    if (pt.current === ae) return;
    const Xt = S.current?.ownerDocument.getElementById(ae);
    Xt && (pt.current = ae, Xt.scrollIntoView({
      block: "nearest"
    }));
  }, bt = [ae, S, U], e[64] = ae, e[65] = S, e[66] = U, e[67] = mt, e[68] = bt) : (mt = e[67], bt = e[68]), zG_(mt, bt);
  let It;
  e[69] === Symbol.for("react.memo_cache_sentinel") ? (It = () => {
    ue(null), me(null);
  }, e[69] = It) : It = e[69];
  const Et = It;
  let Tt;
  e[70] === Symbol.for("react.memo_cache_sentinel") ? (Tt = Xt => {
    const vn = String(Xt.active.id);
    ue(vn), me(vn);
  }, e[70] = Tt) : Tt = e[70];
  const Gt = Tt;
  let jt;
  e[71] === Symbol.for("react.memo_cache_sentinel") ? (jt = Xt => {
    me(vn => Xt.over?.id ? String(Xt.over.id) : vn);
  }, e[71] = jt) : jt = e[71];
  const Ft = jt;
  let Wt;
  e[72] !== p || e[73] !== ee ? (Wt = Xt => {
    const vn = qG_(ee, String(Xt.active.id), Xt.over?.id ? String(Xt.over.id) : null);
    Et(), vn && p(String(Xt.active.id), vn.targetItemId, vn.isInsertAfter);
  }, e[72] = p, e[73] = ee, e[74] = Wt) : Wt = e[74];
  const nn = Wt;
  let tn;
  e[75] === Symbol.for("react.memo_cache_sentinel") ? (tn = () => {
    Et();
  }, e[75] = tn) : tn = e[75];
  const gn = tn;
  let Tn;
  if (e[76] !== y || e[77] !== gt || e[78] !== Re || e[79] !== Fe || e[80] !== qe || e[81] !== de || e[82] !== be?.isInsertAfter || e[83] !== be?.targetItemId || e[84] !== _ || e[85] !== se || e[86] !== f || e[87] !== $ || e[88] !== H || e[89] !== W) {
    const Xt = vn => {
      const Hn = vn.id === _,
        Rn = vn.id === y,
        Bn = vn.id === se,
        Hi = be?.targetItemId === vn.id,
        vi = Hi && be?.isInsertAfter === !1,
        nr = Hi && be?.isInsertAfter === !0,
        $i = Hn ? void 0 : gt(vn.id);
      return px(f && !$ ? X7T : Q7T, {
        hoverActions: $i,
        isActive: Rn,
        isDragActive: de !== null,
        isDropIndicatorAfter: nr,
        isDropIndicatorBefore: vi,
        isEditing: Hn,
        isFocused: Bn,
        item: vn,
        onClick: Re(vn.id),
        onDoubleClick: Fe(vn.id),
        onPointerFocus: qe(vn.id),
        optionId: VG_(H, vn.id),
        suppressPointerHoverHighlight: W
      }, vn.id);
    };
    Tn = vn => vn.map(Hn => Xt(Hn)), e[76] = y, e[77] = gt, e[78] = Re, e[79] = Fe, e[80] = qe, e[81] = de, e[82] = be?.isInsertAfter, e[83] = be?.targetItemId, e[84] = _, e[85] = se, e[86] = f, e[87] = $, e[88] = H, e[89] = W, e[90] = Tn;
  } else Tn = e[90];
  const In = Tn;
  let en;
  e[91] !== nn || e[92] !== f || e[93] !== $ || e[94] !== ee || e[95] !== n || e[96] !== In || e[97] !== _e ? (en = f && !$ ? px(OTs, {
    collisionDetection: JAt,
    onDragCancel: gn,
    onDragEnd: nn,
    onDragOver: Ft,
    onDragStart: Gt,
    sensors: _e,
    children: px(oMs, {
      items: ee,
      strategy: Y7T,
      children: In(n)
    })
  }) : In(n), e[91] = nn, e[92] = f, e[93] = $, e[94] = ee, e[95] = n, e[96] = In, e[97] = _e, e[98] = en) : en = e[98];
  const wn = en,
    fn = W && O && u !== void 0 && d !== void 0;
  let xn;
  e[99] !== u ? (xn = () => {
    u?.();
  }, e[99] = u, e[100] = xn) : xn = e[100];
  const di = xn;
  let Vn;
  e[101] !== d ? (Vn = () => {
    d?.();
  }, e[101] = d, e[102] = Vn) : Vn = e[102];
  const Ti = Vn;
  let hi;
  e[103] !== Ti || e[104] !== di || e[105] !== fn ? (hi = fn ? px(T7g, {
    onKeepQueuing: Ti,
    onOpenSettings: di
  }) : null, e[103] = Ti, e[104] = di, e[105] = fn, e[106] = hi) : hi = e[106];
  const Ai = hi;
  let Ci;
  e[107] !== ye || e[108] !== $ || e[109] !== g || e[110] !== I || e[111] !== T ? (Ci = g ? null : I ? px(Fn, {
    className: "queue-tray__start-multitasking-button",
    disabled: !0,
    rootStyle: Lee.startMultitaskingButton,
    size: "sm",
    variant: "text",
    children: Z7e("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx",
      children: [px(Ig, {
        indeterminate: !0,
        size: "xs",
        variant: "ring"
      }), "Starting Multitask"]
    })
  }) : T && !$ ? px(Cs, {
    content: px(to, {
      title: "Run tasks in parallel"
    }),
    children: px(Fn, {
      className: "queue-tray__start-multitasking-button",
      onClick: ye,
      rootStyle: Lee.startMultitaskingButton,
      size: "sm",
      variant: "text",
      children: "Start Multitasking"
    })
  }) : null, e[107] = ye, e[108] = $, e[109] = g, e[110] = I, e[111] = T, e[112] = Ci) : Ci = e[112];
  const un = Ci;
  let Ln;
  e[113] !== n.length ? (Ln = _in(n.length, "Queued"), e[113] = n.length, e[114] = Ln) : Ln = e[114];
  const Jn = Ln;
  let Pi;
  e[115] !== Jn ? (Pi = px("span", {
    children: Jn
  }), e[115] = Jn, e[116] = Pi) : Pi = e[116];
  let Mi;
  e[117] !== le || e[118] !== Pi ? (Mi = px(gi.HeaderContent, {
    children: Z7e(gi.HeaderTitle, {
      tone: "muted",
      children: [Pi, le]
    })
  }), e[117] = le, e[118] = Pi, e[119] = Mi) : Mi = e[119];
  let $n;
  e[120] === Symbol.for("react.memo_cache_sentinel") ? ($n = px(yEe, {}), e[120] = $n) : $n = e[120];
  let Nn;
  e[121] !== un ? (Nn = Z7e(gi.HeaderTrailing, {
    children: [un, $n]
  }), e[121] = un, e[122] = Nn) : Nn = e[122];
  let Gn;
  e[123] !== Mi || e[124] !== Nn ? (Gn = Z7e(gi.Header, {
    paddingBottom: !1,
    children: [Mi, Nn]
  }), e[123] = Mi, e[124] = Nn, e[125] = Gn) : Gn = e[125];
  const Ei = de !== null ? "true" : void 0,
    Pn = W || void 0,
    An = U || void 0,
    zn = W ? Lee.queueRowsPalette : void 0;
  let kn;
  e[126] !== ae || e[127] !== S || e[128] !== tt || e[129] !== He || e[130] !== wn || e[131] !== n.length || e[132] !== Ei || e[133] !== Pn || e[134] !== An || e[135] !== zn ? (kn = px(gi.Rows, {
    "aria-activedescendant": ae,
    "aria-label": "Queued messages",
    "data-dragging-active": Ei,
    "data-focused-actions": Pn,
    "data-keyboard-focused": An,
    "data-queue-count": n.length,
    onBlur: tt,
    onFocus: He,
    ref: S,
    role: "listbox",
    rootStyle: zn,
    tabIndex: -1,
    children: wn
  }), e[126] = ae, e[127] = S, e[128] = tt, e[129] = He, e[130] = wn, e[131] = n.length, e[132] = Ei, e[133] = Pn, e[134] = An, e[135] = zn, e[136] = kn) : kn = e[136];
  let Di;
  e[137] !== Gn || e[138] !== kn ? (Di = Z7e(gi.Root, {
    enableKeyboardNavigation: !1,
    maxHeight: 200,
    children: [Gn, kn]
  }), e[137] = Gn, e[138] = kn, e[139] = Di) : Di = e[139];
  let on;
  return e[140] !== Ai || e[141] !== Di ? (on = Z7e("div", {
    className: "glass-1a2a7pz glass-78zum5 glass-dt5ytf glass-ehausa",
    children: [Ai, Di]
  }), e[140] = Ai, e[141] = Di, e[142] = on) : on = e[142], on;
}
function J7T(t) {
  return t.stopPropagation();
}
function e8T() {
  return vNn(Pve.getInstance().keyStatus);
}
function t8T(t) {
  return t.id;
}