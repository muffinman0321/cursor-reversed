var XOi,
  rXl = W({
    "FieldControl.js"() {
      I(), n_e(), of(), O6(), ay(), lF(), mG(), $_t(), d_e(), QY(), Y6e(), rX(), mp(), NZe(), Zy(), fN(), i_(), XOi = iXl.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            id: s,
            name: o,
            value: a,
            disabled: c = !1,
            onValueChange: l,
            defaultValue: u,
            autoFocus: h = !1,
            style: p,
            ...g
          } = t,
          {
            state: f,
            name: v,
            disabled: b,
            setTouched: y,
            setDirty: w,
            validityData: E,
            setFocused: x,
            setFilled: A,
            validationMode: M,
            validation: D
          } = nq(),
          {
            clearErrors: L,
            elementRef: O,
            submitCountRef: F
          } = u_e(),
          H = b || c,
          B = v ?? o,
          G = {
            ...f,
            disabled: H
          },
          {
            labelId: j
          } = ZY(),
          q = K6e({
            id: s
          }),
          [z] = Nee({
            controlled: a,
            default: u,
            name: "FieldControl",
            state: "value"
          }),
          Y = a !== void 0,
          Z = Y ? z : void 0,
          X = Z == null ? void 0 : String(Z),
          K = Dl(() => D.inputRef.current?.value);
        U_t(D.inputRef, q, X, K, !H, o), Bl(() => {
          const ne = X ?? D.inputRef.current?.value;
          ne !== void 0 && A(ne !== "");
        }, [X, D.inputRef, A]), nde(X, () => {
          X !== void 0 && (L(B), w(X !== (E.initialValue ?? "")), D.change(X));
        });
        const Q = iXl.useRef(null),
          te = tL();
        return Bl(() => {
          h && Q.current === eq($k(Q.current)) && x(!0);
        }, [h, x]), pp("input", t, {
          ref: [n, Q],
          state: G,
          props: [{
            id: q,
            disabled: H,
            name: B,
            ref: D.inputRef,
            "aria-labelledby": j,
            autoFocus: h,
            ...(Y ? {
              value: Z
            } : {
              defaultValue: u
            }),
            onChange(ne) {
              const oe = ne.currentTarget.value,
                ce = ih(nL, ne.nativeEvent);
              l?.(oe, ce), !Y && (w(oe !== (E.initialValue ?? "")), A(oe !== ""), !ne.nativeEvent.defaultPrevented && !ce.isCanceled && (L(B), D.change(oe)));
            },
            onFocus() {
              x(!0);
            },
            onBlur(ne) {
              if (y(!0), x(!1), M === "onBlur") {
                const oe = ne.currentTarget.value;
                D.commit(oe), Y && queueMicrotask(() => {
                  const ce = D.inputRef.current?.value;
                  ce !== void 0 && ce !== oe && ce !== (E.initialValue ?? "") && D.commit(ce);
                });
              }
            },
            onKeyDown(ne) {
              if (ne.currentTarget.tagName === "INPUT" && ne.key === "Enter") {
                y(!0);
                const oe = ne.currentTarget.value,
                  ce = ne.currentTarget.form;
                if (ce && ce === O.current && !ne.defaultPrevented) {
                  const le = ne.currentTarget,
                    ue = F.current;
                  te.start(0, () => {
                    F.current === ue && D.commit(le.value);
                  });
                } else D.commit(oe);
              }
            }
          }, g, ne => D.getValidationProps(H, ne)],
          stateAttributesMapping: Nse
        });
      }), process.env.NODE_ENV !== "production" && (XOi.displayName = "FieldControl");
    }
  });
import * as rLs from "./react-runtime/react/esm-index-production.js";
import { jsx as hUf } from "./react-runtime/react/esm-jsx-runtime-production.js";
var sLs,
  pUf = W({
    "FieldValidity.js"() {
      I(), mG(), zPs(), a_e(), sLs = function (t) {
        const {
            children: n
          } = t,
          {
            validityData: i,
            invalid: r
          } = nq(!1),
          s = rLs.useMemo(() => VOi(i, r), [i, r]),
          o = s.state.valid === !1,
          {
            transitionStatus: a
          } = o_e(o),
          c = rLs.useMemo(() => ({
            ...s,
            validity: s.state,
            transitionStatus: a
          }), [s, a]);
        return hUf(rLs.Fragment, {
          children: n(c)
        });
      }, process.env.NODE_ENV !== "production" && (sLs.displayName = "FieldValidity");
    }
  });
import * as sXl from "./react-runtime/react/esm-index-production.js";
import { jsx as oXl } from "./react-runtime/react/esm-jsx-runtime-production.js";
var oLs,
  mUf = W({
    "FieldItem.js"() {
      I(), mG(), rX(), mp(), KOi(), iyl(), oLs = sXl.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            disabled: o = !1,
            ...a
          } = t,
          {
            state: c,
            disabled: l
          } = nq(!1),
          u = l || o,
          h = {
            ...c,
            disabled: u
          },
          p = sXl.useMemo(() => ({
            disabled: u
          }), [u]),
          g = pp("div", t, {
            ref: n,
            state: h,
            props: a,
            stateAttributesMapping: Nse
          });
        return oXl(lAi, {
          children: oXl(zOi.Provider, {
            value: p,
            children: g
          })
        });
      }), process.env.NODE_ENV !== "production" && (oLs.displayName = "FieldItem");
    }
  });
import * as gUf from "./react-runtime/react/esm-index-production.js";
import { jsx as fUf } from "./react-runtime/react/esm-jsx-runtime-production.js";
var aLs,
  vUf = W({
    "Input.js"() {
      I(), rXl(), aLs = gUf.forwardRef(function (t, n) {
        return fUf(XOi, {
          ref: n,
          ...t
        });
      }), process.env.NODE_ENV !== "production" && (aLs.displayName = "Input");
    }
  });
import { jsx as cLs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as aXl } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as _Uf, useContext as bUf } from "./react-runtime/react/esm-index-production.js";
function cXl() {
  return bUf(lLs);
}
function yUf(e) {
  const t = aXl(11),
    {
      elementProps: n,
      render: i,
      state: r
    } = e;
  let s, o;
  t[0] !== n ? ({
    ref: o,
    ...s
  } = n, t[0] = n, t[1] = s, t[2] = o) : (s = t[1], o = t[2]);
  const a = r;
  let c;
  t[3] !== s || t[4] !== o || t[5] !== i || t[6] !== a ? (c = {
    defaultTagName: "div",
    props: s,
    ref: o,
    render: i,
    state: a
  }, t[3] = s, t[4] = o, t[5] = i, t[6] = a, t[7] = c) : c = t[7];
  const l = i6t(c);
  let u;
  return t[8] !== l || t[9] !== r ? (u = cLs(lLs.Provider, {
    value: r,
    children: l
  }), t[8] = l, t[9] = r, t[10] = u) : u = t[10], u;
}
function SUf(e) {
  const t = aXl(8);
  let n, i;
  t[0] !== e ? ({
    render: i,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  let r;
  t[3] !== i ? (r = (o, a) => cLs(yUf, {
    elementProps: o,
    render: i,
    state: a
  }), t[3] = i, t[4] = r) : r = t[4];
  let s;
  return t[5] !== n || t[6] !== r ? (s = cLs(QPs, {
    ...n,
    render: r
  }), t[5] = n, t[6] = r, t[7] = s) : s = t[7], s;
}
var lLs,
  v1e,
  cxn = W({
    "Field.js"() {
      "use strict";

      I(), r6t(), aUf(), mUf(), pUf(), rXl(), lUf(), dUf(), cUf(), lLs = _Uf(void 0), v1e = {
        Root: SUf,
        Label: tLs,
        Description: iLs,
        Error: nLs,
        Control: XOi,
        Validity: sLs,
        Item: oLs
      };
    }
  });
function ZOi(e) {
  if (!(uX() ? e.metaKey : e.ctrlKey) || e.shiftKey || e.altKey) return !1;
  switch (e.key.toLowerCase()) {
    case "a":
      return e.preventDefault(), e.nativeEvent.stopImmediatePropagation(), e.currentTarget.select(), !0;
    case "c":
    case "v":
    case "x":
    case "z":
      return e.nativeEvent.stopImmediatePropagation(), !0;
    default:
      return !1;
  }
}
var QOi = W({
  "intercept-text-editing-modifier-shortcut.js"() {
    "use strict";

    I(), ODe();
  }
});
import { jsx as kUf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as wUf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function lXl(e) {
  const t = wUf(25);
  let n, i, r, s, o, a, c, l;
  t[0] !== e ? ({
    className: n,
    disabled: c,
    mono: l,
    ref: s,
    rootStyle: o,
    style: a,
    onKeyDown: i,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8]);
  const u = c === void 0 ? !1 : c,
    h = l === void 0 ? !1 : l,
    p = u ? lxn.disabled : null,
    g = h ? lxn.mono : null,
    f = h ? lxn.monoInput : null;
  let v;
  t[9] !== n || t[10] !== o || t[11] !== a || t[12] !== p || t[13] !== g || t[14] !== f ? (v = qr({
    rootClass: "ui-input-group__input",
    stylexStyles: [lxn.base, p, g, f, o],
    className: n,
    style: a
  }), t[9] = n, t[10] = o, t[11] = a, t[12] = p, t[13] = g, t[14] = f, t[15] = v) : v = t[15];
  const b = v;
  let y;
  t[16] !== i ? (y = x => {
    i?.(x), !x.defaultPrevented && ZOi(x);
  }, t[16] = i, t[17] = y) : y = t[17];
  const w = y;
  let E;
  return t[18] !== u || t[19] !== w || t[20] !== b.className || t[21] !== b.style || t[22] !== r || t[23] !== s ? (E = kUf("input", {
    ref: s,
    className: b.className,
    style: b.style,
    disabled: u,
    onKeyDown: w,
    ...r
  }), t[18] = u, t[19] = w, t[20] = b.className, t[21] = b.style, t[22] = r, t[23] = s, t[24] = E) : E = t[24], E;
}
var lxn,
  uXl = W({
    "InputChrome.js"() {
      "use strict";

      I(), QOi(), yh(), lxn = {
        base: {
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          kInvED: "ui-1wfwxd8",
          kjBf7l: "ui-1uczgqu",
          kUk6DE: "ui-98rzlu",
          k7Eaqz: "ui-euugli",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          ke9TFa: "ui-10w94by",
          k8ry5P: "ui-18oe1m7",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          k2ei4v: "ui-14e42zd",
          kVhnKS: "ui-stzfhl",
          kWkggS: "ui-jbqb8w",
          kMwMTN: "ui-1wd3ewq",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-1ja60sm",
          kb6lSQ: "ui-12oo3zp",
          k8Qsv1: "ui-19ovir5",
          $$css: !0
        },
        disabled: {
          kkrTdU: "ui-1h6gzvc",
          k8Qsv1: "ui-ompknl",
          $$css: !0
        },
        mono: {
          kMv6JI: "ui-ul7cyv",
          $$css: !0
        },
        monoInput: {
          kGuDYH: "ui-pr5cyi",
          $$css: !0
        }
      };
    }
  });
import { jsx as yde } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as gyt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as CUf, useContext as TUf, useRef as EUf, useState as IUf, useLayoutEffect as xUf } from "./react-runtime/react/esm-index-production.js";
function fyt(e) {
  const t = TUf(dLs);
  if (!t) throw new Error(`${e} must be used within InputGroup.Root`);
  return t;
}
function AUf() {
  return fyt("InputGroup.useContext");
}
function RUf() {
  return typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("field-sizing", "content");
}
function dXl(e) {
  const t = gyt(35),
    {
      variant: n,
      frame: i,
      size: r,
      shape: s,
      layout: o,
      mono: a,
      disabled: c,
      rootStyle: l,
      className: u,
      children: h
    } = e,
    p = n === void 0 ? "default" : n,
    g = i === void 0 ? "container" : i,
    f = r === void 0 ? "lg" : r,
    v = s === void 0 ? "rounded" : s,
    b = o === void 0 ? "default" : o,
    y = a === void 0 ? !1 : a,
    w = c === void 0 ? !1 : c,
    E = cXl(),
    x = w || E?.disabled === !0,
    A = hXl[f],
    M = b === "textarea" ? DX.layoutTextarea : null,
    D = b === "textarea" ? pXl[f] : null,
    L = mXl[g],
    O = gXl[p],
    F = p === "unfilled" ? DX.variantUnfilledSize : null,
    H = fXl[v],
    B = x ? DX.disabled : null;
  let G;
  t[0] !== u || t[1] !== l || t[2] !== D || t[3] !== L || t[4] !== O || t[5] !== F || t[6] !== H || t[7] !== B || t[8] !== A || t[9] !== M ? (G = qr({
    rootClass: "ui-input-group",
    stylexStyles: [DX.base, A, M, D, L, O, F, H, B, l],
    className: u
  }), t[0] = u, t[1] = l, t[2] = D, t[3] = L, t[4] = O, t[5] = F, t[6] = H, t[7] = B, t[8] = A, t[9] = M, t[10] = G) : G = t[10];
  const j = G;
  let q;
  t[11] !== x || t[12] !== b || t[13] !== y ? (q = {
    disabled: x,
    layout: b,
    mono: y
  }, t[11] = x, t[12] = b, t[13] = y, t[14] = q) : q = t[14];
  const z = vXl[f],
    Y = _Xl[f],
    Z = bXl[f],
    X = x || void 0,
    K = v !== "rounded" ? v : void 0,
    Q = b === "textarea" ? "textarea" : void 0,
    te = y || void 0,
    ee = x || void 0;
  let ne;
  t[15] !== h || t[16] !== g || t[17] !== j.className || t[18] !== j.style || t[19] !== f || t[20] !== K || t[21] !== Q || t[22] !== te || t[23] !== ee || t[24] !== p ? (ne = yde("div", {
    className: j.className,
    style: j.style,
    "data-variant": p,
    "data-frame": g,
    "data-size": f,
    "data-shape": K,
    "data-layout": Q,
    "data-mono": te,
    "data-disabled": ee,
    children: h
  }), t[15] = h, t[16] = g, t[17] = j.className, t[18] = j.style, t[19] = f, t[20] = K, t[21] = Q, t[22] = te, t[23] = ee, t[24] = p, t[25] = ne) : ne = t[25];
  let oe;
  t[26] !== z || t[27] !== Y || t[28] !== Z || t[29] !== X || t[30] !== ne ? (oe = yde(LI, {
    iconSize: z,
    iconButtonSize: Y,
    buttonSize: Z,
    disabled: X,
    children: ne
  }), t[26] = z, t[27] = Y, t[28] = Z, t[29] = X, t[30] = ne, t[31] = oe) : oe = t[31];
  let ce;
  return t[32] !== q || t[33] !== oe ? (ce = yde(dLs.Provider, {
    value: q,
    children: oe
  }), t[32] = q, t[33] = oe, t[34] = ce) : ce = t[34], ce;
}
function MUf(e) {
  const t = gyt(17);
  let n, i, r, s, o, a;
  t[0] !== e ? ({
    className: n,
    disabled: i,
    ref: s,
    rootStyle: o,
    style: a,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6]);
  const c = fyt("InputGroup.Input"),
    l = c.disabled || i === !0;
  let u;
  t[7] !== c.mono || t[8] !== o ? (u = yde(lXl, {
    mono: c.mono,
    rootStyle: o
  }), t[7] = c.mono, t[8] = o, t[9] = u) : u = t[9];
  let h;
  return t[10] !== n || t[11] !== l || t[12] !== r || t[13] !== s || t[14] !== a || t[15] !== u ? (h = yde(aLs, {
    ...r,
    className: n,
    disabled: l,
    ref: s,
    render: u,
    style: a
  }), t[10] = n, t[11] = l, t[12] = r, t[13] = s, t[14] = a, t[15] = u, t[16] = h) : h = t[16], h;
}
function DUf(e) {
  const t = gyt(67);
  let n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E;
  t[0] !== e ? ({
    className: n,
    disabled: i,
    ref: p,
    rootStyle: g,
    style: v,
    onKeyDown: l,
    onInput: c,
    onFocus: a,
    onBlur: o,
    minRows: b,
    maxRows: s,
    autoResize: y,
    collapseToSingleLineWhenBlurred: w,
    rows: f,
    value: E,
    placeholder: u,
    focusedPlaceholder: r,
    ...h
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p, t[12] = g, t[13] = f, t[14] = v, t[15] = b, t[16] = y, t[17] = w, t[18] = E) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11], g = t[12], f = t[13], v = t[14], b = t[15], y = t[16], w = t[17], E = t[18]);
  const x = b === void 0 ? 1 : b,
    A = y === void 0 ? !0 : y,
    M = w === void 0 ? !1 : w,
    D = fyt("InputGroup.Textarea"),
    L = D.disabled || i === !0,
    O = x < 1 ? 1 : x,
    F = s === void 0 ? void 0 : s < O ? O : s,
    H = A && !M,
    B = Math.min(Math.max(f ?? O, O), F ?? Number.POSITIVE_INFINITY),
    G = L ? FQe.disabled : null,
    j = D.mono ? FQe.mono : null,
    q = M ? FQe.collapseBlur : null,
    z = H ? FQe.autoSizeContent : null,
    Y = H && F !== void 0 ? FQe.autoSizeContentMaxRows : null;
  let Z;
  t[19] !== n || t[20] !== B || t[21] !== F || t[22] !== g || t[23] !== H || t[24] !== v || t[25] !== G || t[26] !== j || t[27] !== q || t[28] !== z || t[29] !== Y ? (Z = qr({
    rootClass: "ui-input-group__textarea",
    stylexStyles: [FQe.field, G, j, q, z, Y, H ? FQe.autoSizeRows(B, F ?? B) : null, g],
    className: n,
    style: v
  }), t[19] = n, t[20] = B, t[21] = F, t[22] = g, t[23] = H, t[24] = v, t[25] = G, t[26] = j, t[27] = q, t[28] = z, t[29] = Y, t[30] = Z) : Z = t[30];
  const X = Z,
    K = EUf(null);
  let Q;
  t[31] !== p ? (Q = [K, p], t[31] = p, t[32] = Q) : Q = t[32];
  const te = sq(Q),
    [ee, ne] = IUf(!1);
  let oe;
  t[33] !== A || t[34] !== F || t[35] !== O || t[36] !== f || t[37] !== H ? (oe = () => {
    if (!A) return;
    const it = K.current;
    if (!it || H && it.style.height === "" && RUf()) return;
    if (F === O && (f === void 0 || f === O)) {
      it.style.height = "", it.style.overflowY = "auto";
      return;
    }
    it.style.height = "auto";
    const Ge = window.getComputedStyle(it),
      Xe = Number.parseFloat(Ge.lineHeight),
      Be = Number.parseFloat(Ge.paddingTop) || 0,
      dt = Number.parseFloat(Ge.paddingBottom) || 0,
      et = Number.parseFloat(Ge.borderTopWidth) || 0,
      Qe = Number.parseFloat(Ge.borderBottomWidth) || 0,
      lt = Be + dt + et + Qe,
      xe = Number.isFinite(Xe) && Xe > 0 ? lt + Xe * O : 0,
      rt = F !== void 0 && Number.isFinite(Xe) && Xe > 0 ? lt + Xe * F : void 0,
      Ue = Math.max(it.scrollHeight, xe),
      mt = rt !== void 0 ? Math.min(Ue, rt) : Ue;
    it.style.height = `${mt}px`, it.style.overflowY = rt !== void 0 && it.scrollHeight > rt ? "auto" : "hidden";
  }, t[33] = A, t[34] = F, t[35] = O, t[36] = f, t[37] = H, t[38] = oe) : oe = t[38];
  const ce = oe;
  let le;
  t[39] !== ce ? (le = () => {
    ce();
  }, t[39] = ce, t[40] = le) : le = t[40];
  let ue;
  t[41] !== ce || t[42] !== E ? (ue = [E, ce], t[41] = ce, t[42] = E, t[43] = ue) : ue = t[43], xUf(le, ue);
  let de;
  t[44] !== l ? (de = it => {
    l?.(it), !it.defaultPrevented && ZOi(it);
  }, t[44] = l, t[45] = de) : de = t[45];
  const pe = de;
  let fe;
  t[46] !== c || t[47] !== ce ? (fe = it => {
    c?.(it), it.defaultPrevented || ce();
  }, t[46] = c, t[47] = ce, t[48] = fe) : fe = t[48];
  const me = fe;
  let Ce;
  t[49] !== a ? (Ce = it => {
    ne(!0), a?.(it);
  }, t[49] = a, t[50] = Ce) : Ce = t[50];
  const ye = Ce;
  let ke;
  t[51] !== o ? (ke = it => {
    ne(!1), o?.(it);
  }, t[51] = o, t[52] = ke) : ke = t[52];
  const Re = ke,
    Ne = f ?? O,
    Ke = ee && r !== void 0 ? r : u,
    qe = M ? "" : void 0;
  let je;
  return t[53] !== L || t[54] !== Ke || t[55] !== Re || t[56] !== ye || t[57] !== me || t[58] !== pe || t[59] !== te || t[60] !== h || t[61] !== Ne || t[62] !== qe || t[63] !== X.className || t[64] !== X.style || t[65] !== E ? (je = yde("textarea", {
    ref: te,
    className: X.className,
    style: X.style,
    disabled: L,
    onKeyDown: pe,
    rows: Ne,
    value: E,
    placeholder: Ke,
    ...h,
    "data-textarea-collapse-blur": qe,
    onInput: me,
    onFocus: ye,
    onBlur: Re
  }), t[53] = L, t[54] = Ke, t[55] = Re, t[56] = ye, t[57] = me, t[58] = pe, t[59] = te, t[60] = h, t[61] = Ne, t[62] = qe, t[63] = X.className, t[64] = X.style, t[65] = E, t[66] = je) : je = t[66], je;
}
function PUf(e) {
  const t = gyt(16);
  let n, i, r, s;
  t[0] !== e ? ({
    addonStyle: n,
    className: i,
    ref: s,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s) : (n = t[1], i = t[2], r = t[3], s = t[4]);
  const a = fyt("InputGroup.Icon").layout === "textarea" ? vyt.textareaLayout : null;
  let c;
  t[5] !== n || t[6] !== i || t[7] !== a ? (c = qr({
    rootClass: "ui-input-group__addon",
    stylexStyles: [vyt.base, a, n],
    className: i
  }), t[5] = n, t[6] = i, t[7] = a, t[8] = c) : c = t[8];
  const l = c;
  let u;
  t[9] !== r || t[10] !== s ? (u = yde(ki, {
    ref: s,
    ...r
  }), t[9] = r, t[10] = s, t[11] = u) : u = t[11];
  let h;
  return t[12] !== l.className || t[13] !== l.style || t[14] !== u ? (h = yde("span", {
    className: l.className,
    style: l.style,
    children: u
  }), t[12] = l.className, t[13] = l.style, t[14] = u, t[15] = h) : h = t[15], h;
}
function LUf(e) {
  const t = gyt(18);
  let n, i, r, s, o;
  t[0] !== e ? ({
    addonStyle: n,
    className: i,
    disabled: r,
    ref: o,
    ...s
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5]);
  const a = fyt("InputGroup.IconButton"),
    c = a.disabled ? !0 : r,
    l = a.layout === "textarea" ? vyt.textareaLayout : null;
  let u;
  t[6] !== n || t[7] !== i || t[8] !== l ? (u = qr({
    rootClass: "ui-input-group__addon",
    stylexStyles: [vyt.base, l, n],
    className: i
  }), t[6] = n, t[7] = i, t[8] = l, t[9] = u) : u = t[9];
  const h = u;
  let p;
  t[10] !== c || t[11] !== s || t[12] !== o ? (p = yde(rp, {
    ref: o,
    disabled: c,
    ...s
  }), t[10] = c, t[11] = s, t[12] = o, t[13] = p) : p = t[13];
  let g;
  return t[14] !== h.className || t[15] !== h.style || t[16] !== p ? (g = yde("span", {
    className: h.className,
    style: h.style,
    children: p
  }), t[14] = h.className, t[15] = h.style, t[16] = p, t[17] = g) : g = t[17], g;
}
function NUf(e) {
  const t = gyt(18);
  let n, i, r, s, o;
  t[0] !== e ? ({
    addonStyle: n,
    className: i,
    disabled: r,
    ref: o,
    ...s
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5]);
  const a = fyt("InputGroup.Button"),
    c = a.disabled ? !0 : r,
    l = a.layout === "textarea" ? vyt.textareaLayout : null;
  let u;
  t[6] !== n || t[7] !== i || t[8] !== l ? (u = qr({
    rootClass: "ui-input-group__addon",
    stylexStyles: [vyt.base, l, n],
    className: i
  }), t[6] = n, t[7] = i, t[8] = l, t[9] = u) : u = t[9];
  const h = u;
  let p;
  t[10] !== c || t[11] !== s || t[12] !== o ? (p = yde(Sr, {
    ref: o,
    disabled: c,
    ...s
  }), t[10] = c, t[11] = s, t[12] = o, t[13] = p) : p = t[13];
  let g;
  return t[14] !== h.className || t[15] !== h.style || t[16] !== p ? (g = yde("span", {
    className: h.className,
    style: h.style,
    children: p
  }), t[14] = h.className, t[15] = h.style, t[16] = p, t[17] = g) : g = t[17], g;
}
function OUf(e) {
  const t = gyt(7),
    {
      className: n,
      children: i
    } = e,
    s = fyt("InputGroup.Span").mono ? uLs.mono : null;
  let o;
  t[0] !== n || t[1] !== s ? (o = qr({
    rootClass: "ui-input-group__span",
    stylexStyles: [uLs.base, s],
    className: n
  }), t[0] = n, t[1] = s, t[2] = o) : o = t[2];
  const a = o;
  let c;
  return t[3] !== i || t[4] !== a.className || t[5] !== a.style ? (c = yde("span", {
    className: a.className,
    style: a.style,
    children: i
  }), t[3] = i, t[4] = a.className, t[5] = a.style, t[6] = c) : c = t[6], c;
}
var DX,
  FQe,
  vyt,
  uLs,
  hXl,
  pXl,
  mXl,
  gXl,
  fXl,
  dLs,
  vXl,
  _Xl,
  bXl,
  m_,
  Sde = W({
    "InputGroup.js"() {
      "use strict";

      I(), G5(), pw(), cxn(), pF(), uXl(), QOi(), yh(), xM(), vUf(), ip(), DX = {
        base: {
          "--ui-input-group-border-width": "ui-1cx02xk",
          "--ui-input-group-padding-block": "ui-1we15r7",
          "--ui-input-group-padding-inline": "ui-vnd6s4",
          "--input-group-button-inset": "ui-1c59nzh",
          "--ui-input-group-stroke-rest": "ui-ja7v4d",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kB7OPa: "ui-9f619",
          kzqmXN: "ui-h8yej3",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-or0oem ui-9afaxg ui-4vz0kq",
          ke9TFa: "ui-1lun4ml",
          k8ry5P: "ui-18b5jzi",
          kBCPoo: "ui-2an0dy ui-jsivns ui-1n6ytmu",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-snjbj6 ui-illscj ui-1rfq9xa",
          k2ei4v: "ui-pilrb4",
          kVhnKS: "ui-1t7ytsu",
          kGJrpR: "ui-iui3t5 ui-16dcxar ui-ghzbfo",
          kaIpWk: "ui-1043rbw",
          kLKAdn: "ui-e8kt42",
          kwRFfy: "ui-n29lvp",
          kGO01o: "ui-1ftrzfz",
          kZCmMZ: "ui-1ecvjd7",
          kWkggS: "ui-1gwrjia",
          k1ekBW: "ui-1oy24xj",
          kIyJzY: "ui-g3p6pi ui-sagj69",
          kAMwcw: "ui-6ekqhr",
          khiITx: "ui-vmahel",
          kTUp5R: "ui-lh3980",
          $$css: !0
        },
        disabled: {
          kLZC3w: "ui-1aeic0j",
          kBCPoo: "ui-5q6521",
          kL6WhQ: "ui-17fyfba",
          kGJrpR: "ui-4n2izg",
          kkrTdU: "ui-1h6gzvc",
          kSiTet: "ui-byyjgo",
          $$css: !0
        },
        sizeMd: {
          "--ui-input-group-padding-block": "ui-174jhef",
          "--ui-input-group-padding-inline": "ui-xlcw59",
          "--input-group-button-inset": "ui-1ethuh",
          kZKoxP: "ui-1e94bgo",
          kOIVth: "ui-11twubx",
          $$css: !0
        },
        sizeLg: {
          "--ui-input-group-padding-block": "ui-174jhef",
          "--ui-input-group-padding-inline": "ui-cby3z1",
          "--input-group-button-inset": "ui-1u9w55t",
          kZKoxP: "ui-170hpbr",
          kOIVth: "ui-pkkfsy",
          $$css: !0
        },
        sizeXl: {
          "--ui-input-group-padding-block": "ui-17wxzvn",
          "--ui-input-group-padding-inline": "ui-cby3z1",
          "--input-group-button-inset": "ui-1ethuh",
          kOIVth: "ui-ehausa",
          $$css: !0
        },
        layoutTextarea: {
          kGNEyG: "ui-1cy8zhl",
          kZKoxP: "ui-t7dq6l",
          kAzted: "ui-16ry4p3",
          $$css: !0
        },
        layoutTextareaMd: {
          kAzted: "ui-t6xkjb",
          $$css: !0
        },
        layoutTextareaLg: {
          kAzted: "ui-16ry4p3",
          $$css: !0
        },
        frameContent: {
          kzqmXN: "ui-q8za26",
          kqGvvJ: "ui-1k4kybs",
          kUOVxO: "ui-d1nd0v",
          $$css: !0
        },
        variantDefault: {
          "--ui-input-group-stroke-rest": "ui-l27skc",
          $$css: !0
        },
        variantElevated: {
          kWkggS: "ui-f1vpex",
          $$css: !0
        },
        variantGhost: {
          kWkggS: "ui-jbqb8w ui-qjnua1 ui-aig341",
          kLZC3w: "ui-1v8p93f",
          kBCPoo: "ui-1o3jo1z",
          kL6WhQ: "ui-16stqrj",
          kGJrpR: "ui-v5lvn5",
          $$css: !0
        },
        variantUnfilled: {
          "--ui-input-group-border-width": "ui-qkl0tc",
          "--ui-input-group-padding-block": "ui-1we15r7",
          "--ui-input-group-padding-inline": "ui-vnd6s4",
          kWkggS: "ui-jbqb8w",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kLZC3w: "ui-1b4hy2t",
          ke9TFa: "ui-10w94by",
          k8ry5P: "ui-18oe1m7",
          kBCPoo: "ui-1273586",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kL6WhQ: "ui-1tnzt7h",
          k2ei4v: "ui-14e42zd",
          kVhnKS: "ui-stzfhl",
          kGJrpR: "ui-1mi4oqr",
          kOIVth: "ui-137clkk",
          kGVxlE: "ui-1gnnqk1 ui-15ysqaf",
          $$css: !0
        },
        variantUnfilledSize: {
          kZKoxP: "ui-t7dq6l",
          $$css: !0
        },
        shapePill: {
          kaIpWk: "ui-1i4c3av",
          $$css: !0
        }
      }, FQe = {
        field: {
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          kInvED: "ui-1wfwxd8",
          kjBf7l: "ui-1uczgqu",
          kUk6DE: "ui-98rzlu",
          k7Eaqz: "ui-euugli",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          ke9TFa: "ui-10w94by",
          k8ry5P: "ui-18oe1m7",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          k2ei4v: "ui-14e42zd",
          kVhnKS: "ui-stzfhl",
          kWkggS: "ui-jbqb8w",
          kMwMTN: "ui-1wd3ewq",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-1ja60sm",
          kb6lSQ: "ui-12oo3zp",
          kAzted: "ui-10fesj9",
          kHenm0: "ui-tt52l0",
          kORKVm: "ui-10wlt62",
          k8Qsv1: "ui-19ovir5",
          $$css: !0
        },
        disabled: {
          kkrTdU: "ui-1h6gzvc",
          k8Qsv1: "ui-ompknl",
          $$css: !0
        },
        mono: {
          kMv6JI: "ui-ul7cyv",
          $$css: !0
        },
        autoSizeContent: {
          kOwNse: "ui-i3vqlg",
          kAzted: "ui-10fesj9 ui-1mcog50",
          kORKVm: "ui-10wlt62 ui-n0h0yx",
          $$css: !0
        },
        autoSizeContentMaxRows: {
          kskxy: "ui-17r4vdi",
          $$css: !0
        },
        autoSizeRows: (e, t) => [{
          "--ui-input-group-textarea-min-rows": String(e) != null ? "ui-so4lmt" : String(e),
          "--ui-input-group-textarea-max-rows": String(t) != null ? "ui-1554sew" : String(t),
          $$css: !0
        }, {
          "--x---ui-input-group-textarea-min-rows": String(e) != null ? String(e) : void 0,
          "--x---ui-input-group-textarea-max-rows": String(t) != null ? String(t) : void 0
        }],
        collapseBlur: {
          kskxy: "ui-1kxtfma ui-5u5ifr",
          kORKVm: "ui-10wlt62",
          $$css: !0
        }
      }, vyt = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kmuXW: "ui-2lah0s",
          kMwMTN: "ui-1mh7f6w",
          keTefX: "ui-1lziwak ui-dve3mh",
          k71WvV: "ui-14z9mp ui-rybaqh",
          $$css: !0
        },
        textareaLayout: {
          kAzted: "ui-1tn5z8q",
          $$css: !0
        }
      }, uLs = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kmuXW: "ui-2lah0s",
          kMwMTN: "ui-19aaqeu",
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-1ja60sm",
          kb6lSQ: "ui-12oo3zp",
          $$css: !0
        },
        mono: {
          kMv6JI: "ui-ul7cyv",
          $$css: !0
        }
      }, hXl = {
        md: DX.sizeMd,
        lg: DX.sizeLg,
        xl: DX.sizeXl
      }, pXl = {
        md: DX.layoutTextareaMd,
        lg: DX.layoutTextareaLg,
        xl: null
      }, mXl = {
        container: null,
        content: DX.frameContent
      }, gXl = {
        default: DX.variantDefault,
        elevated: DX.variantElevated,
        ghost: DX.variantGhost,
        unfilled: DX.variantUnfilled
      }, fXl = {
        rounded: null,
        pill: DX.shapePill
      }, dLs = CUf(null), vXl = {
        md: "sm",
        lg: "base",
        xl: "lg"
      }, _Xl = {
        md: "sm",
        lg: "sm",
        xl: "sm"
      }, bXl = {
        md: "sm",
        lg: "sm",
        xl: "md"
      }, m_ = Object.assign(dXl, {
        Root: dXl,
        Input: MUf,
        Textarea: DUf,
        Icon: PUf,
        IconButton: LUf,
        Button: NUf,
        Span: OUf,
        useContext: AUf
      });
    }
  });
import { jsx as uxn, jsxs as FUf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as hLs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as yXl, useRef as BUf } from "./react-runtime/react/esm-index-production.js";
function SXl(e) {
  const t = hLs(11),
    {
      children: n,
      leading: i,
      trailing: r,
      scope: s
    } = e,
    o = `${s}-row`;
  let a;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = Pn(kXl, S1n, pLs.inputRow), t[0] = a) : a = t[0];
  let c;
  t[1] !== i || t[2] !== s ? (c = i != null ? uxn("span", {
    "data-component": `${s}-leading`,
    ...Pn(Tks),
    children: i
  }) : null, t[1] = i, t[2] = s, t[3] = c) : c = t[3];
  let l;
  t[4] !== n || t[5] !== c || t[6] !== r ? (l = FUf(m_.Root, {
    rootStyle: pLs.inputGroup,
    size: "lg",
    variant: "unfilled",
    children: [c, n, r]
  }), t[4] = n, t[5] = c, t[6] = r, t[7] = l) : l = t[7];
  let u;
  return t[8] !== o || t[9] !== l ? (u = uxn("div", {
    "data-component": o,
    ...a,
    children: l
  }), t[8] = o, t[9] = l, t[10] = u) : u = t[10], u;
}
function UUf(e, t) {
  const n = e.closest('[data-component="menu-popup"]');
  if (!(n instanceof HTMLElement)) return;
  const i = c => Array.from(c.querySelectorAll(TXl)).filter(l => l.getAttribute("aria-disabled") !== "true"),
    r = n.querySelector('[data-component="list-popup-scroll"]'),
    s = r instanceof HTMLElement ? i(r) : [],
    o = s.length > 0 ? s : i(n);
  (t === "next" ? o[0] : o[o.length - 1])?.focus();
}
function $Uf(e) {
  const t = hLs(3);
  let n, i;
  t[0] !== e ? (n = () => {
    const r = e.current,
      s = r?.closest('[data-component="menu-popup"]');
    if (r == null || !(s instanceof HTMLElement)) return;
    const {
      activeElement: o,
      body: a
    } = r.ownerDocument;
    let c = o !== null && o !== a && !s.contains(o);
    const l = () => {
        c = !1;
      },
      u = p => {
        !c || p.target === r || (c = !1, r.focus({
          preventScroll: !0
        }));
      },
      h = p => {
        if (c = !1, p.key !== "ArrowUp" && p.key !== "ArrowDown" || p.metaKey || p.ctrlKey || p.altKey || p.shiftKey || p.target === r) return;
        const g = Array.from(s.querySelectorAll(EXl)),
          f = p.key === "ArrowUp" ? g[0] : g[g.length - 1];
        f === void 0 || p.target !== f || (p.preventDefault(), p.stopPropagation(), r.focus({
          preventScroll: !0
        }));
      };
    return s.addEventListener("focusin", u), s.addEventListener("keydown", h, !0), s.addEventListener("pointerdown", l, !0), s.addEventListener("pointermove", l, !0), () => {
      s.removeEventListener("focusin", u), s.removeEventListener("keydown", h, !0), s.removeEventListener("pointerdown", l, !0), s.removeEventListener("pointermove", l, !0);
    };
  }, i = [e], t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]), yXl(n, i);
}
function HUf(e, t) {
  if (!ZOi(e)) {
    if (e.key === "Enter") {
      if (e.nativeEvent.isComposing || e.nativeEvent.keyCode === 229) {
        e.stopPropagation();
        return;
      }
      e.preventDefault(), e.stopPropagation(), t?.(e.currentTarget.value);
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(), e.stopPropagation(), UUf(e.currentTarget, e.key === "ArrowDown" ? "next" : "prev");
      return;
    }
    if (CXl.has(e.key) && e.currentTarget.value !== "" && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.stopPropagation();
      return;
    }
    wXl.has(e.key) || e.metaKey || e.ctrlKey || e.altKey || e.stopPropagation();
  }
}
function WUf(e) {
  const t = hLs(25),
    {
      value: n,
      defaultValue: i,
      onChange: r,
      onSubmit: s,
      placeholder: o,
      leading: a,
      trailing: c,
      "aria-label": l,
      "aria-invalid": u,
      autoFocus: h,
      inputMode: p,
      type: g,
      disabled: f,
      ref: v
    } = e,
    b = h === void 0 ? !1 : h,
    y = g === void 0 ? "text" : g,
    w = BUf(null);
  let E;
  t[0] !== v ? (E = [w, v], t[0] = v, t[1] = E) : E = t[1];
  const x = sq(E);
  $Uf(w), V4f();
  let A, M;
  t[2] !== b ? (A = () => {
    b && w.current?.focus({
      preventScroll: !0
    });
  }, M = [b], t[2] = b, t[3] = A, t[4] = M) : (A = t[3], M = t[4]), yXl(A, M);
  const D = l ?? o ?? "Menu input";
  let L;
  t[5] !== r ? (L = B => r?.(B.currentTarget.value), t[5] = r, t[6] = L) : L = t[6];
  let O;
  t[7] !== s ? (O = B => HUf(B, s), t[7] = s, t[8] = O) : O = t[8];
  let F;
  t[9] !== u || t[10] !== i || t[11] !== f || t[12] !== p || t[13] !== x || t[14] !== o || t[15] !== D || t[16] !== L || t[17] !== O || t[18] !== y || t[19] !== n ? (F = uxn(m_.Input, {
    "aria-label": D,
    "aria-invalid": u,
    autoComplete: "off",
    defaultValue: i,
    disabled: f,
    inputMode: p,
    onChange: L,
    onClick: jUf,
    onKeyDown: O,
    onPointerDown: GUf,
    placeholder: o,
    ref: x,
    type: y,
    value: n
  }), t[9] = u, t[10] = i, t[11] = f, t[12] = p, t[13] = x, t[14] = o, t[15] = D, t[16] = L, t[17] = O, t[18] = y, t[19] = n, t[20] = F) : F = t[20];
  let H;
  return t[21] !== a || t[22] !== F || t[23] !== c ? (H = uxn("div", {
    "data-component": "menu-input",
    children: uxn(SXl, {
      leading: a,
      scope: "menu-input",
      trailing: c,
      children: F
    })
  }), t[21] = a, t[22] = F, t[23] = c, t[24] = H) : H = t[24], H;
}
function GUf(e) {
  return e.stopPropagation();
}
function jUf(e) {
  return e.stopPropagation();
}