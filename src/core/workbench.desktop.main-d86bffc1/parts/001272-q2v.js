function q2v(e) {
  const t = vEu(111),
    {
      onDismiss: n,
      isTopOfStack: i,
      title: r,
      description: s,
      descriptionRenderingMode: o,
      presentation: a,
      destructiveAction: c,
      suggestedAction: l,
      normalAction: u,
      regretAction: h,
      focusRegretAction: p
    } = e,
    g = i === void 0 ? !0 : i,
    f = o === void 0 ? "plain" : o,
    v = a === void 0 ? "default" : a,
    b = p === void 0 ? !1 : p,
    [y, w] = Y8s(!0),
    [E, x] = Y8s(null),
    [A, M] = Y8s("");
  let D;
  t[0] !== n ? (D = () => {
    w(!1), n();
  }, t[0] = n, t[1] = D) : D = t[1];
  const L = D;
  let O;
  t[2] !== L ? (O = bt => ({
    dismiss: L,
    setIsLoading: Bt => {
      x(Bt ? bt : null);
    }
  }), t[2] = L, t[3] = O) : O = t[3];
  const F = O;
  let H;
  t[4] !== n ? (H = bt => {
    bt || (w(!1), n());
  }, t[4] = n, t[5] = H) : H = t[5];
  const B = H;
  let G;
  t[6] !== h ? (G = h ?? {
    label: "Cancel"
  }, t[6] = h, t[7] = G) : G = t[7];
  const j = G,
    q = c?.doubleConfirm?.text,
    z = q != null && q !== "",
    Y = _Eu(null),
    Z = _Eu(null),
    X = E !== null;
  let K;
  e: {
    if (l) {
      let bt;
      t[8] !== l ? (bt = {
        action: l,
        type: "suggested"
      }, t[8] = l, t[9] = bt) : bt = t[9], K = bt;
      break e;
    }
    if (c) {
      let bt;
      t[10] !== c ? (bt = {
        action: c,
        type: "destructive"
      }, t[10] = c, t[11] = bt) : bt = t[11], K = bt;
      break e;
    }
    if (u) {
      let bt;
      t[12] !== u ? (bt = {
        action: u,
        type: "normal"
      }, t[12] = u, t[13] = bt) : bt = t[13], K = bt;
      break e;
    }
    K = void 0;
  }
  const Q = K;
  let te;
  t[14] !== A || t[15] !== q || t[16] !== X || t[17] !== F ? (te = async (bt, Bt) => {
    if (!bt || X || q != null && q !== "" && Bt === "destructive" && A !== q) return;
    const tn = F(Bt);
    if (!bt.action) {
      tn.dismiss();
      return;
    }
    try {
      const ln = bt.action(tn);
      ln instanceof Promise && (await ln);
    } catch (ln) {
      const an = ln;
      throw tn.setIsLoading(!1), an;
    }
  }, t[14] = A, t[15] = q, t[16] = X, t[17] = F, t[18] = te) : te = t[18];
  const ee = te;
  let ne;
  t[19] !== c || t[20] !== A || t[21] !== q || t[22] !== X || t[23] !== ee ? (ne = bt => {
    bt.key !== "Enter" || bt.nativeEvent.isComposing || bt.defaultPrevented || X || !c || A !== q || (bt.preventDefault(), bt.stopPropagation(), ee(c, "destructive"));
  }, t[19] = c, t[20] = A, t[21] = q, t[22] = X, t[23] = ee, t[24] = ne) : ne = t[24];
  const oe = ne;
  let ce;
  t[25] !== b || t[26] !== z || t[27] !== y ? (ce = bt => {
    if (!(!bt || !y)) {
      if (z) {
        queueMicrotask(() => {
          Y.current?.focus({
            preventScroll: !0
          });
        });
        return;
      }
      (b ? Z.current ?? bt : bt).focus({
        preventScroll: !0
      });
    }
  }, t[25] = b, t[26] = z, t[27] = y, t[28] = ce) : ce = t[28];
  const le = ce;
  let ue, de;
  t[29] !== A || t[30] !== q || t[31] !== j || t[32] !== Q || t[33] !== b || t[34] !== X || t[35] !== y || t[36] !== g || t[37] !== ee ? (ue = () => {
    if (!y || !g) return;
    const bt = Bt => {
      if (X || Bt.defaultPrevented || Bt.key !== "Escape" && Bt.key !== "Enter") return;
      const Xt = () => {
        Bt.preventDefault(), Bt.stopPropagation(), Bt.stopImmediatePropagation(), ee(j, "regret");
      };
      if (Bt.key === "Escape") {
        Xt();
        return;
      }
      if (Bt.isComposing) return;
      const tn = Bt.target;
      if (!(tn instanceof HTMLElement && (tn.tagName === "INPUT" || tn.tagName === "TEXTAREA" || tn.tagName === "SELECT" || tn.isContentEditable || tn.closest("button, a[href], [role='button'], [role='link'], [role='menuitem']")))) {
        if (b) {
          if (tn instanceof HTMLElement && tn.closest(SEu)) return;
          Xt();
          return;
        }
        if (Q) {
          if (Q.type === "destructive") {
            const ln = q;
            if (ln != null && ln !== "" && A !== ln) return;
          }
          Bt.preventDefault(), Bt.stopPropagation(), Bt.stopImmediatePropagation(), ee(Q.action, Q.type);
        }
      }
    };
    return document.addEventListener("keydown", bt, !0), () => {
      document.removeEventListener("keydown", bt, !0);
    };
  }, de = [A, q, j, Q, b, X, y, g, ee], t[29] = A, t[30] = q, t[31] = j, t[32] = Q, t[33] = b, t[34] = X, t[35] = y, t[36] = g, t[37] = ee, t[38] = ue, t[39] = de) : (ue = t[38], de = t[39]), O2v(ue, de);
  const pe = Q !== void 0 && !b ? "\u23CE" : void 0,
    fe = u !== void 0 || c !== void 0 || l !== void 0,
    me = v === "instruction";
  let Ce;
  t[40] !== s || t[41] !== f || t[42] !== me ? (Ce = f === "markdown" && typeof s == "string" ? YX(nB, {
    customComponents: bEu,
    generatedChildStyles: me ? yEu : void 0,
    normalized: !0,
    size: "md",
    stylexStyles: me ? ehe.markdownInheritColor : void 0,
    children: s
  }) : s, t[40] = s, t[41] = f, t[42] = me, t[43] = Ce) : Ce = t[43];
  const ye = Ce;
  let ke;
  t[44] !== me ? (ke = F2v({
    instruction: me
  }), t[44] = me, t[45] = ke) : ke = t[45];
  const Re = ke;
  let Ne;
  t[46] === Symbol.for("react.memo_cache_sentinel") ? (Ne = Pn(B2v()), t[46] = Ne) : Ne = t[46];
  const Ke = Ne;
  let qe;
  t[47] === Symbol.for("react.memo_cache_sentinel") ? (qe = Pn(H2v()), t[47] = qe) : qe = t[47];
  const je = qe;
  let it;
  t[48] === Symbol.for("react.memo_cache_sentinel") ? (it = Pn(W2v()), t[48] = it) : it = t[48];
  const Ge = it;
  let Xe;
  t[49] === Symbol.for("react.memo_cache_sentinel") ? (Xe = Pn(G2v()), t[49] = Xe) : Xe = t[49];
  const Be = Xe;
  let dt;
  t[50] === Symbol.for("react.memo_cache_sentinel") ? (dt = Pn(U2v()), t[50] = dt) : dt = t[50];
  const et = dt;
  let Qe;
  t[51] === Symbol.for("react.memo_cache_sentinel") ? (Qe = Pn($2v()), t[51] = Qe) : Qe = t[51];
  const lt = Qe,
    xe = !X,
    rt = me ? "instruction" : void 0,
    Ue = z ? -1 : 0,
    mt = me ? "tertiary" : void 0;
  let at;
  t[52] !== mt || t[53] !== r ? (at = YX(Ql.Title, {
    color: mt,
    children: r
  }), t[52] = mt, t[53] = r, t[54] = at) : at = t[54];
  let Je;
  t[55] !== s || t[56] !== Re || t[57] !== me || t[58] !== ye ? (Je = !me && s != null && YX(Ql.Description, {
    rootStyle: Re,
    children: ye
  }), t[55] = s, t[56] = Re, t[57] = me, t[58] = ye, t[59] = Je) : Je = t[59];
  let ht;
  t[60] !== at || t[61] !== Je ? (ht = YX(Ql.Header, {
    children: ukt(Ql.HeaderLead, {
      children: [at, Je]
    })
  }), t[60] = at, t[61] = Je, t[62] = ht) : ht = t[62];
  let Ot;
  t[63] !== s || t[64] !== Re || t[65] !== me || t[66] !== ye ? (Ot = me && s != null && YX(Ql.Content, {
    className: Ke.className,
    style: Ke.style,
    children: YX(Ql.Description, {
      as: "div",
      rootStyle: Re,
      children: ye
    })
  }), t[63] = s, t[64] = Re, t[65] = me, t[66] = ye, t[67] = Ot) : Ot = t[67];
  let Tt;
  t[68] !== A || t[69] !== q || t[70] !== oe || t[71] !== z ? (Tt = z && ukt("div", {
    className: je.className,
    style: je.style,
    children: [YX($s, {
      color: "secondary",
      size: "md",
      children: ukt("span", {
        className: Ge.className,
        style: Ge.style,
        children: ["Please type", " ", YX("span", {
          className: Be.className,
          style: Be.style,
          children: q
        }), " ", "to confirm this operation."]
      })
    }), YX(tte, {
      "aria-label": "Confirmation input",
      onChange: bt => M(bt.target.value),
      onKeyDown: oe,
      placeholder: q,
      ref: Y,
      size: "lg",
      tabIndex: 0,
      value: A
    })]
  }), t[68] = A, t[69] = q, t[70] = oe, t[71] = z, t[72] = Tt) : Tt = t[72];
  const Wt = et.className,
    Ht = et.style;
  let Pt;
  t[73] !== j.tone ? (Pt = {
    tone: j.tone,
    variant: "ghost"
  }, t[73] = j.tone, t[74] = Pt) : Pt = t[74];
  let Kt;
  t[75] !== F ? (Kt = F("regret"), t[75] = F, t[76] = Kt) : Kt = t[76];
  const gt = E === "regret";
  let st;
  t[77] !== A || t[78] !== q || t[79] !== j || t[80] !== X || t[81] !== Pt || t[82] !== Kt || t[83] !== gt ? (st = YX(Y4i, {
    action: j,
    actionType: "regret",
    buttonProps: Pt,
    buttonRef: Z,
    doubleConfirmInput: A,
    doubleConfirmText: q,
    helpers: Kt,
    isAnyLoading: X,
    isSelfLoading: gt,
    kbs: "Esc"
  }), t[77] = A, t[78] = q, t[79] = j, t[80] = X, t[81] = Pt, t[82] = Kt, t[83] = gt, t[84] = st) : st = t[84];
  let tt;
  t[85] !== c || t[86] !== A || t[87] !== q || t[88] !== Q?.type || t[89] !== pe || t[90] !== fe || t[91] !== X || t[92] !== E || t[93] !== F || t[94] !== u || t[95] !== l ? (tt = fe && ukt("div", {
    className: lt.className,
    style: lt.style,
    children: [YX(Y4i, {
      action: u,
      actionType: "normal",
      buttonProps: {
        tone: u?.tone,
        variant: "ghost"
      },
      doubleConfirmInput: A,
      doubleConfirmText: q,
      helpers: F("normal"),
      isAnyLoading: X,
      isSelfLoading: E === "normal",
      kbs: Q?.type === "normal" ? pe : void 0
    }), YX(Y4i, {
      action: c,
      actionType: "destructive",
      buttonProps: {
        tone: c?.tone ?? "danger",
        variant: "primary"
      },
      doubleConfirmInput: A,
      doubleConfirmText: q,
      helpers: F("destructive"),
      isAnyLoading: X,
      isSelfLoading: E === "destructive",
      kbs: Q?.type === "destructive" ? pe : void 0
    }), YX(Y4i, {
      action: l,
      actionType: "suggested",
      buttonProps: j2v(l),
      doubleConfirmInput: A,
      doubleConfirmText: q,
      helpers: F("suggested"),
      isAnyLoading: X,
      isSelfLoading: E === "suggested",
      kbs: Q?.type === "suggested" ? pe : void 0
    })]
  }), t[85] = c, t[86] = A, t[87] = q, t[88] = Q?.type, t[89] = pe, t[90] = fe, t[91] = X, t[92] = E, t[93] = F, t[94] = u, t[95] = l, t[96] = tt) : tt = t[96];
  let St;
  t[97] !== st || t[98] !== tt ? (St = YX(Ql.Footer, {
    children: ukt("div", {
      className: Wt,
      style: Ht,
      children: [st, tt]
    })
  }), t[97] = st, t[98] = tt, t[99] = St) : St = t[99];
  let kt;
  return t[100] !== le || t[101] !== B || t[102] !== y || t[103] !== xe || t[104] !== rt || t[105] !== Ue || t[106] !== ht || t[107] !== Ot || t[108] !== Tt || t[109] !== St ? (kt = ukt(Ql, {
    closeOnBackdropClick: xe,
    closeOnEscape: !1,
    "data-presentation": rt,
    dialogRootTabIndex: Ue,
    initialFocus: -1,
    onOpenChange: B,
    open: y,
    ref: le,
    size: "lg",
    children: [ht, Ot, Tt, St]
  }), t[100] = le, t[101] = B, t[102] = y, t[103] = xe, t[104] = rt, t[105] = Ue, t[106] = ht, t[107] = Ot, t[108] = Tt, t[109] = St, t[110] = kt) : kt = t[110], kt;
}
var ehe,
  bEu,
  yEu,
  SEu,
  z2v = W({
    "alert-dialog.js"() {
      "use strict";

      I(), Ac(), yh(), ip(), pw(), xX(), kX(), mw(), dJe(), ehe = {
        description: {
          kGuDYH: "ui-fc7y3v",
          kLWn49: "ui-1yxxptd",
          kb6lSQ: "ui-1xte0cv",
          keoZOQ: "ui-1om1abp",
          kHjlTd: "ui-j0a0fe",
          kTgw9: "ui-13faqbe",
          khDVqt: "ui-1fj9vlw",
          $$css: !0
        },
        instructionBody: {
          kAzted: "ui-2lwn1j",
          kfSwDN: "ui-1hx0egp",
          $$css: !0
        },
        instructionDescription: {
          kMwMTN: "ui-1wd3ewq",
          khDVqt: "ui-126k92a",
          kfSwDN: "ui-1hx0egp",
          $$css: !0
        },
        markdownInheritColor: {
          kMwMTN: "ui-1heor9g",
          $$css: !0
        },
        actionLoading: {
          kVAEAm: "ui-j97n3o",
          $$css: !0
        },
        footer: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-1qughib",
          kOIVth: "ui-ehausa",
          $$css: !0
        },
        trailingActions: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-pkkfsy",
          $$css: !0
        },
        doubleConfirm: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kLKAdn: "ui-1t8xvyj",
          kpe85a: "ui-10cfkro",
          kGO01o: "ui-usxwy5",
          kE3dHu: "ui-193t4r6",
          kOIVth: "ui-ehausa",
          $$css: !0
        },
        doubleConfirmHint: {
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        doubleConfirmKeyword: {
          kMwMTN: "ui-1wd3ewq",
          k63SB2: "ui-1yl5bsf",
          $$css: !0
        }
      }, bEu = {
        img: V2v
      }, yEu = {
        p: ehe.markdownInheritColor
      }, SEu = "summary, [role='tab'], [role='checkbox'], [role='switch'], [role='option']";
    }
  });
import { createContext as K2v, useContext as Y2v } from "./react-runtime/react/esm-index-production.js";
function X2v() {
  const e = Y2v(X8s);
  if (e === null) throw new Error("useAlertDialog must be used within an <AlertDialogProvider>. Wrap a parent component with <AlertDialogProvider> to fix this.");
  return e;
}
var X8s,
  kEu = W({
    "alert-dialog-context.js"() {
      "use strict";

      I(), X8s = K2v(null);
    }
  });
import { jsx as Z2v, jsxs as Q2v } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as J2v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as eOv, useState as tOv, useEffect as nOv } from "./react-runtime/react/esm-index-production.js";
function wEu(e) {
  const t = J2v(15),
    {
      children: n,
      onStackSizeChange: i
    } = e,
    r = eOv(0);
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = [], t[0] = s) : s = t[0];
  const [o, a] = tOv(s);
  let c, l;
  t[1] !== o.length || t[2] !== i ? (c = () => {
    i?.(o.length);
  }, l = [o.length, i], t[1] = o.length, t[2] = i, t[3] = c, t[4] = l) : (c = t[3], l = t[4]), nOv(c, l);
  let u;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (u = w => {
    r.current = r.current + 1;
    const E = r.current;
    a(x => [...x, {
      id: E,
      config: w
    }]);
  }, t[5] = u) : u = t[5];
  const h = u;
  let p;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (p = () => {
    const w = {
      callbacks: null
    };
    a(E => {
      if (w.callbacks === null) {
        w.callbacks = [];
        for (let x = E.length - 1; x >= 0; x--) {
          const A = E[x].config.onDismissed;
          A && w.callbacks.push(A);
        }
      }
      return [];
    });
    for (const E of w.callbacks ?? []) E();
  }, t[6] = p) : p = t[6];
  const g = p;
  let f;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    alert: h,
    dismissAll: g
  }, t[7] = f) : f = t[7];
  const v = f;
  let b;
  if (t[8] !== o) {
    let w;
    t[10] !== o.length ? (w = (E, x) => Z2v(q2v, {
      ...E.config,
      isTopOfStack: x === o.length - 1,
      onDismiss: () => {
        E.config.onDismissed?.(), a(A => A.filter(M => M.id !== E.id));
      }
    }, E.id), t[10] = o.length, t[11] = w) : w = t[11], b = o.map(w), t[8] = o, t[9] = b;
  } else b = t[9];
  let y;
  return t[12] !== n || t[13] !== b ? (y = Q2v(X8s.Provider, {
    value: v,
    children: [b, n]
  }), t[12] = n, t[13] = b, t[14] = y) : y = t[14], y;
}
var iOv = W({
  "alert-dialog-provider.js"() {
    "use strict";

    I(), z2v(), kEu();
  }
});
import * as CEu from "./react-runtime/react/esm-index-production.js";
function TEu() {
  const e = CEu.useContext(X4i);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: AvatarRootContext is missing. Avatar parts must be placed within <Avatar.Root>." : G_(13));
  return e;
}
var X4i,
  Z8s = W({
    "AvatarRootContext.js"() {
      I(), Ey(), X4i = CEu.createContext(void 0), process.env.NODE_ENV !== "production" && (X4i.displayName = "AvatarRootContext");
    }
  }),
  Z4i,
  Q8s = W({
    "stateAttributesMapping.js"() {
      I(), Z4i = {
        imageLoadingStatus: () => null
      };
    }
  });
import * as J8s from "./react-runtime/react/esm-index-production.js";
import { jsx as rOv } from "./react-runtime/react/esm-jsx-runtime-production.js";
var e7s,
  sOv = W({
    "AvatarRoot.js"() {
      I(), mp(), Z8s(), Q8s(), e7s = J8s.forwardRef(function (t, n) {
        const {
            className: i,
            render: r,
            style: s,
            ...o
          } = t,
          [a, c] = J8s.useState("idle"),
          l = {
            imageLoadingStatus: a
          },
          u = J8s.useMemo(() => ({
            imageLoadingStatus: a,
            setImageLoadingStatus: c
          }), [a, c]),
          h = pp("span", t, {
            state: l,
            ref: n,
            props: o,
            stateAttributesMapping: Z4i
          });
        return rOv(X4i.Provider, {
          value: u,
          children: h
        });
      }), process.env.NODE_ENV !== "production" && (e7s.displayName = "AvatarRoot");
    }
  });
import * as oOv from "./react-runtime/react/esm-index-production.js";
function aOv(e, {
  referrerPolicy: t,
  crossOrigin: n,
  sizes: i,
  srcSet: r
}, s) {
  const o = oOv.useState("idle"),
    a = o[1];
  return Bl(() => {
    if (!s) return Bw;
    if (!e && !r) return a("error"), Bw;
    let c = !0;
    const l = new window.Image(),
      u = h => () => {
        c && a(h);
      };
    return a("loading"), l.onload = u("loaded"), l.onerror = u("error"), t && (l.referrerPolicy = t), l.crossOrigin = n ?? null, i && (l.sizes = i), r && (l.srcset = r), e && (l.src = e), l.complete && a(l.naturalWidth > 0 ? "loaded" : "error"), () => {
      c = !1;
    };
  }, [s, e, r, i, n, t, a]), o;
}
var cOv = W({
  "useImageLoadingStatus.js"() {
    I(), of(), e0();
  }
});
import * as t7s from "./react-runtime/react/esm-index-production.js";
var EEu,
  n7s,
  lOv = W({
    "AvatarImage.js"() {
      I(), ay(), of(), mp(), Z8s(), Q8s(), pG(), JY(), a_e(), cOv(), EEu = {
        ...Z4i,
        ...tq
      }, n7s = t7s.forwardRef(function (t, n) {
        const {
            className: i,
            render: r,
            onLoadingStatusChange: s,
            keepMounted: o = !1,
            style: a,
            sizes: c,
            srcSet: l,
            src: u,
            ...h
          } = t,
          {
            setImageLoadingStatus: p
          } = TEu(),
          [g, f] = aOv(u, t, !o),
          v = g === "loaded",
          {
            mounted: b,
            transitionStatus: y,
            setMounted: w
          } = o_e(v),
          E = t7s.useRef(null),
          x = t7s.useRef(!0);
        Bl(() => {
          if (!o) return;
          const H = x.current;
          x.current = !1;
          const B = E.current;
          if (!B) return;
          if (!B.complete) {
            f("loading");
            return;
          }
          const G = B.naturalWidth > 0 ? "loaded" : "error";
          f(G), G === "loaded" && H && w(!0);
        }, [o, u, l, c, h.crossOrigin, h.referrerPolicy, r, f, w]);
        const A = o ? {
            "data-loading": g === "loading" ? "" : void 0,
            "data-error": g === "error" ? "" : void 0,
            "aria-hidden": g !== "loaded" || void 0,
            onLoad() {
              f("loaded");
            },
            onError() {
              f("error");
            }
          } : void 0,
          M = Dl(H => {
            s?.(H), p(H);
          });
        Bl(() => {
          g !== "idle" && M(g);
        }, [g, M]), Bl(() => () => p("idle"), [p]), hG({
          enabled: !v,
          open: v,
          ref: E,
          onComplete() {
            v || w(!1);
          }
        });
        const D = {
            imageLoadingStatus: g,
            transitionStatus: o && y === "ending" ? void 0 : y
          },
          L = o || b,
          O = {};
        c !== void 0 && (O.sizes = c), l !== void 0 && (O.srcSet = l), u !== void 0 && (O.src = u);
        const F = pp("img", t, {
          state: D,
          ref: [n, E],
          props: [A, h, O],
          stateAttributesMapping: EEu,
          enabled: L
        });
        return L ? F : null;
      }), process.env.NODE_ENV !== "production" && (n7s.displayName = "AvatarImage");
    }
  });
import * as i7s from "./react-runtime/react/esm-index-production.js";
var r7s,
  uOv = W({
    "AvatarFallback.js"() {
      I(), lF(), mp(), Z8s(), Q8s(), r7s = i7s.forwardRef(function (t, n) {
        const {
            className: i,
            render: r,
            delay: s = 0,
            style: o,
            ...a
          } = t,
          {
            imageLoadingStatus: c
          } = TEu(),
          [l, u] = i7s.useState(s === 0),
          h = tL();
        return i7s.useEffect(() => (s > 0 ? h.start(s, () => u(!0)) : u(!0), h.clear), [h, s]), pp("span", t, {
          state: {
            imageLoadingStatus: c
          },
          ref: n,
          props: a,
          stateAttributesMapping: Z4i,
          enabled: c !== "loaded" && (s === 0 || l)
        });
      }), process.env.NODE_ENV !== "production" && (r7s.displayName = "AvatarFallback");
    }
  });
import { jsx as s7s, jsxs as dOv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as hOv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function IEu(e) {
  const t = hOv(26),
    {
      alt: n,
      fallback: i,
      ref: r,
      size: s,
      src: o,
      loading: a,
      decoding: c,
      srcSet: l,
      sizes: u,
      fetchPriority: h
    } = e,
    p = s === void 0 ? xEu : s,
    g = a === void 0 ? "lazy" : a,
    f = c === void 0 ? "async" : c;
  let v;
  t[0] !== p ? (v = Pn(o7s.root, o7s[p]), t[0] = p, t[1] = v) : v = t[1];
  const b = v;
  let y;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (y = {
    className: "ui-10l6tqk ui-10a8y8t ui-1lliihq ui-h8yej3 ui-5yr21d ui-l1xv1r ui-1pjcqnp"
  }, t[2] = y) : y = t[2];
  const w = y;
  let E;
  t[3] !== p ? (E = Pn(a7s.root, a7s[p]), t[3] = p, t[4] = E) : E = t[4];
  const x = E;
  let A;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (A = {
    className: "ui-1lliihq ui-68av9p"
  }, t[5] = A) : A = t[5];
  const M = A,
    D = n.length === 0,
    L = AEu[p],
    O = D ? void 0 : n,
    F = D ? void 0 : "img",
    H = u ?? `${L}px`;
  let B;
  t[6] !== f || t[7] !== h || t[8] !== g || t[9] !== L || t[10] !== o || t[11] !== l || t[12] !== H ? (B = s7s(n7s, {
    alt: "",
    "aria-hidden": !0,
    className: w.className,
    decoding: f,
    draggable: !1,
    fetchPriority: h,
    height: L,
    loading: g,
    sizes: H,
    src: o,
    srcSet: l,
    style: w.style,
    width: L
  }), t[6] = f, t[7] = h, t[8] = g, t[9] = L, t[10] = o, t[11] = l, t[12] = H, t[13] = B) : B = t[13];
  let G;
  t[14] !== i || t[15] !== x ? (G = i !== void 0 ? s7s(r7s, {
    "aria-hidden": !0,
    className: x.className,
    style: x.style,
    children: s7s("span", {
      className: M.className,
      style: M.style,
      children: i
    })
  }) : null, t[14] = i, t[15] = x, t[16] = G) : G = t[16];
  let j;
  return t[17] !== r || t[18] !== b.className || t[19] !== b.style || t[20] !== p || t[21] !== B || t[22] !== G || t[23] !== O || t[24] !== F ? (j = dOv(e7s, {
    "aria-label": O,
    className: b.className,
    "data-component": "avatar",
    "data-size": p,
    ref: r,
    role: F,
    style: b.style,
    children: [B, G]
  }), t[17] = r, t[18] = b.className, t[19] = b.style, t[20] = p, t[21] = B, t[22] = G, t[23] = O, t[24] = F, t[25] = j) : j = t[25], j;
}
var xEu,
  AEu,
  o7s,
  a7s,
  pOv = W({
    "avatar.js"() {
      "use strict";

      I(), Ac(), lOv(), uOv(), sOv(), xEu = "md", AEu = {
        xs: 12,
        sm: 16,
        md: 20,
        lg: 24,
        xl: 28,
        xxl: 32,
        xxxl: 48,
        profile: 64,
        hero: 96
      }, o7s = {
        root: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kB7OPa: "ui-9f619",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kaIpWk: "ui-1i4c3av",
          kmuXW: "ui-2lah0s",
          kXLuUW: "ui-xymvpz",
          $$css: !0
        },
        xs: {
          kzqmXN: "ui-ncpac4",
          kZKoxP: "ui-1d74i34",
          $$css: !0
        },
        sm: {
          kzqmXN: "ui-1pwdyn5",
          kZKoxP: "ui-1vatr1o",
          $$css: !0
        },
        md: {
          kzqmXN: "ui-16bvwqk",
          kZKoxP: "ui-1a6rlst",
          $$css: !0
        },
        lg: {
          kzqmXN: "ui-1eu7oa3",
          kZKoxP: "ui-1e94bgo",
          $$css: !0
        },
        xl: {
          kzqmXN: "ui-jst10v",
          kZKoxP: "ui-170hpbr",
          $$css: !0
        },
        xxl: {
          kzqmXN: "ui-mjrt60",
          kZKoxP: "ui-t8t6p",
          $$css: !0
        },
        xxxl: {
          kzqmXN: "ui-1w4v6el",
          kZKoxP: "ui-e48kcg",
          $$css: !0
        },
        profile: {
          kzqmXN: "ui-1dm551j",
          kZKoxP: "ui-1tdb84u",
          $$css: !0
        },
        hero: {
          kzqmXN: "ui-13oubkp",
          kZKoxP: "ui-jp8j0k",
          $$css: !0
        }
      }, a7s = {
        root: {
          kVAEAm: "ui-10l6tqk",
          kpwlN0: "ui-10a8y8t",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-5yr21d",
          kWkggS: "ui-i07v4r",
          kMwMTN: "ui-4b2ntj",
          kMv6JI: "ui-1acoasx",
          k63SB2: "ui-1yl5bsf",
          kLWn49: "ui-o5v014",
          kfSwDN: "ui-87ps6o",
          $$css: !0
        },
        initials: {
          k1xSpc: "ui-1lliihq",
          k9R4zC: "ui-68av9p",
          $$css: !0
        },
        xs: {
          kGuDYH: "ui-6ijxsv",
          $$css: !0
        },
        sm: {
          kGuDYH: "ui-vwhms9",
          $$css: !0
        },
        md: {
          kGuDYH: "ui-1k6wstc",
          $$css: !0
        },
        lg: {
          kGuDYH: "ui-1k6wstc",
          $$css: !0
        },
        xl: {
          kGuDYH: "ui-if65rj",
          $$css: !0
        },
        xxl: {
          kGuDYH: "ui-1j61zf2",
          $$css: !0
        },
        xxxl: {
          kGuDYH: "ui-osj86m",
          $$css: !0
        },
        profile: {
          kGuDYH: "ui-1i1m3gp",
          $$css: !0
        },
        hero: {
          kGuDYH: "ui-1s3cmhv",
          $$css: !0
        }
      };
    }
  });
import * as REu from "./react-runtime/react/esm-index-production.js";
function FUe(e) {
  const t = REu.useContext(Q4i);
  if (!e && t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: DialogRootContext is missing. Dialog parts must be placed within <Dialog.Root>." : G_(27));
  return t;
}
var Q4i,
  BUe = W({
    "DialogRootContext.js"() {
      I(), Ey(), Q4i = REu.createContext(void 0), process.env.NODE_ENV !== "production" && (Q4i.displayName = "DialogRootContext");
    }
  });
import * as mOv from "./react-runtime/react/esm-index-production.js";
var c7s,
  gOv = W({
    "DialogBackdrop.js"() {
      I(), BUe(), mp(), F6(), c7s = mOv.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            forceRender: o = !1,
            ...a
          } = t,
          c = FUe(),
          l = c.useState("open"),
          u = c.useState("nested"),
          h = c.useState("mounted"),
          p = c.useState("transitionStatus");
        return pp("div", t, {
          state: {
            open: l,
            transitionStatus: p
          },
          ref: [c.context.backdropRef, n],
          stateAttributesMapping: w_t,
          props: [{
            role: "presentation",
            hidden: !h,
            style: {
              userSelect: "none",
              WebkitUserSelect: "none"
            }
          }, a],
          enabled: o || !u
        });
      }), process.env.NODE_ENV !== "production" && (c7s.displayName = "DialogBackdrop");
    }
  });
import * as fOv from "./react-runtime/react/esm-index-production.js";
var l7s,
  vOv = W({
    "DialogClose.js"() {
      I(), BUe(), mp(), Zy(), P$(), i_(), l7s = fOv.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            disabled: o = !1,
            nativeButton: a = !0,
            ...c
          } = t,
          l = FUe(),
          u = l.useState("open"),
          {
            getButtonProps: h,
            buttonRef: p
          } = D$({
            disabled: o,
            native: a
          }),
          g = {
            disabled: o
          };
        function f(v) {
          u && l.setOpen(!1, ih(E0n, v.nativeEvent));
        }
        return pp("button", t, {
          state: g,
          ref: [n, p],
          props: [{
            onClick: f
          }, c, h]
        });
      }), process.env.NODE_ENV !== "production" && (l7s.displayName = "DialogClose");
    }
  });
import * as _Ov from "./react-runtime/react/esm-index-production.js";
var u7s,
  bOv = W({
    "DialogDescription.js"() {
      I(), BUe(), mp(), TR(), u7s = _Ov.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            id: o,
            ...a
          } = t,
          c = FUe(),
          l = CR(o);
        return c.useSyncedValueWithCleanup("descriptionElementId", l), pp("p", t, {
          ref: n,
          props: [{
            id: l
          }, a]
        });
      }), process.env.NODE_ENV !== "production" && (u7s.displayName = "DialogDescription");
    }
  });
import * as MEu from "./react-runtime/react/esm-index-production.js";
function DEu() {
  const e = MEu.useContext(J4i);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Dialog.Portal> is missing." : G_(26));
  return e;
}
var J4i,
  d7s = W({
    "DialogPortalContext.js"() {
      I(), Ey(), J4i = MEu.createContext(void 0), process.env.NODE_ENV !== "production" && (J4i.displayName = "DialogPortalContext");
    }
  }),
  PEu,
  yOv = W({
    "DialogPopupCssVars.js"() {
      I(), PEu = "--nested-dialogs";
    }
  }),
  LEu,
  SOv = W({
    "DialogPopupDataAttributes.js"() {
      I(), LEu = "data-nested-dialog-open";
    }
  }),
  h7s,
  NEu = W({
    "stateAttributesMapping.js"() {
      I(), JY(), F6(), SOv(), h7s = {
        ...SZe,
        ...tq,
        nestedDialogOpen(e) {
          return e ? {
            [LEu]: ""
          } : null;
        }
      };
    }
  });
import * as kOv from "./react-runtime/react/esm-index-production.js";
import { jsx as wOv } from "./react-runtime/react/esm-jsx-runtime-production.js";
var p7s,
  COv = W({
    "DialogPopup.js"() {
      I(), BUe(), mp(), d7s(), pG(), g1n(), yOv(), NEu(), W5(), P0n(), p7s = kOv.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            finalFocus: o,
            initialFocus: a,
            ...c
          } = t,
          l = FUe(),
          u = l.useState("descriptionElementId"),
          h = l.useState("disablePointerDismissal"),
          p = l.useState("floatingRootContext"),
          g = l.useState("popupProps"),
          f = l.useState("modal"),
          v = l.useState("mounted"),
          b = l.useState("nested"),
          y = l.useState("nestedOpenDialogCount"),
          w = l.useState("open"),
          E = l.useState("openMethod"),
          x = l.useState("titleElementId"),
          A = l.useState("transitionStatus"),
          M = l.useState("role"),
          D = p.useState("floatingId");
        DEu(), hG({
          open: w,
          ref: l.context.popupRef,
          onComplete() {
            w && l.context.onOpenChangeComplete?.(!0);
          }
        });
        const L = a === void 0 ? Dkl(l.context.popupRef) : a,
          O = y > 0,
          F = l.useStateSetter("popupElement"),
          B = pp("div", t, {
            state: {
              open: w,
              nested: b,
              transitionStatus: A,
              nestedDialogOpen: O
            },
            props: [g, {
              id: D,
              "aria-labelledby": x,
              "aria-describedby": u,
              role: M,
              ...DZe,
              hidden: !v,
              onKeyDown(G) {
                C4t.has(G.key) && G.stopPropagation();
              },
              style: {
                [PEu]: y
              }
            }, c],
            ref: [n, l.context.popupRef, F],
            stateAttributesMapping: h7s
          });
        return wOv(D0n, {
          context: p,
          openInteractionType: E,
          disabled: !v,
          closeOnFocusOut: !h,
          initialFocus: L,
          returnFocus: o,
          modal: f !== !1,
          restoreFocus: "popup",
          children: B
        });
      }), process.env.NODE_ENV !== "production" && (p7s.displayName = "DialogPopup");
    }
  });
import * as TOv from "./react-runtime/react/esm-index-production.js";
import { jsx as OEu, jsxs as EOv } from "./react-runtime/react/esm-jsx-runtime-production.js";
var m7s,
  IOv = W({
    "DialogPortal.js"() {
      I(), _4t(), BUe(), d7s(), h1n(), D_t(), m7s = TOv.forwardRef(function (t, n) {
        const {
            keepMounted: i = !1,
            ...r
          } = t,
          s = FUe(),
          o = s.useState("mounted"),
          a = s.useState("modal"),
          c = s.useState("open");
        return o || i ? OEu(J4i.Provider, {
          value: i,
          children: EOv(M_t, {
            ref: n,
            ...r,
            children: [o && a === !0 && OEu(H_t, {
              ref: s.context.internalBackdropRef,
              inert: v4t(!c)
            }), t.children]
          })
        }) : null;
      }), process.env.NODE_ENV !== "production" && (m7s.displayName = "DialogPortal");
    }
  });
import * as FEu from "./react-runtime/react/esm-index-production.js";
function xOv({
  store: e,
  parentContext: t,
  isDrawer: n
}) {
  const i = e.useState("open"),
    r = e.useState("disablePointerDismissal"),
    s = e.useState("modal"),
    o = e.useState("popupElement"),
    a = e.useState("floatingRootContext"),
    [c, l] = FEu.useState(0),
    [u, h] = FEu.useState(0),
    p = c === 0,
    g = N_t(a, {
      outsidePressEvent() {
        return e.context.internalBackdropRef.current || e.context.backdropRef.current ? "intentional" : {
          mouse: s === "trap-focus" ? "sloppy" : "intentional",
          touch: "sloppy"
        };
      },
      outsidePress(f) {
        if (!e.context.outsidePressEnabledRef.current || "button" in f && f.button !== 0) return !1;
        if ("touches" in f) {
          if (f.type === "touchend") {
            if (f.changedTouches.length !== 1 || f.touches.length !== 0) return !1;
          } else if (f.touches.length !== 1) return !1;
        }
        const v = cF(f);
        if (p && !r) {
          if (s) {
            const b = e.context.internalBackdropRef.current,
              y = e.context.backdropRef.current;
            return b || y ? b === v || y === v || Gm(v, o) && !v?.hasAttribute("data-base-ui-portal") : !0;
          }
          return !0;
        }
        return !1;
      },
      escapeKey: p
    });
  return Fwl(i && s === !0, o), e.useContextCallback("onNestedDialogOpen", (f, v) => {
    l(f), h(v);
  }), Bl(() => (t?.onNestedDialogOpen && (i ? t.onNestedDialogOpen(c + 1, u + (n ? 1 : 0)) : t.onNestedDialogOpen(0, 0)), () => {
    t?.onNestedDialogOpen && i && t.onNestedDialogOpen(0, 0);
  }), [n, i, c, u, t]), V0n(e, {
    activeTriggerProps: g.reference,
    inactiveTriggerProps: g.trigger,
    popupProps: g.floating,
    nestedOpenDialogCount: c,
    nestedOpenDrawerCount: u
  }), null;
}
var AOv = W({
  "useDialogRoot.js"() {
    I(), of(), Wwl(), O_t(), fN(), W5();
  }
});
import * as g7s from "./react-runtime/react/esm-index-production.js";
function ROv() {
  const e = new L0e();
  return new K1n(Object.freeze(BEu(void 0, e)), Object.freeze(UEu(e)), f7s);
}
function BEu(e, t, n, i = !1) {
  return {
    ...z0n(t, n, i),
    modal: !0,
    disablePointerDismissal: !1,
    viewportElement: null,
    descriptionElementId: void 0,
    titleElementId: void 0,
    openMethod: null,
    nested: !1,
    nestedOpenDialogCount: 0,
    nestedOpenDrawerCount: 0,
    role: "dialog",
    ...e
  };
}
function UEu(e) {
  return {
    popupRef: g7s.createRef(),
    backdropRef: g7s.createRef(),
    internalBackdropRef: g7s.createRef(),
    outsidePressEnabledRef: {
      current: !0
    },
    triggerElements: e,
    onOpenChange: void 0,
    onOpenChangeComplete: void 0
  };
}