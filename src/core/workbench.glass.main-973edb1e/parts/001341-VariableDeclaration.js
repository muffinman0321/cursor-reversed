var qBr,
  Nep = L({
    "FieldControl.js"() {
      E(), r_e(), Kv(), H8(), L1(), fB(), W8(), Uit(), u_e(), Bz(), Z6e(), BZ(), Nm(), lWe(), WS(), fM(), Kb(), qBr = Dep.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            id: s,
            name: o,
            value: a,
            disabled: l = !1,
            onValueChange: c,
            defaultValue: u,
            autoFocus: d = !1,
            style: h,
            ...p
          } = e,
          {
            state: f,
            name: g,
            disabled: _,
            setTouched: b,
            setDirty: y,
            validityData: S,
            setFocused: k,
            setFilled: w,
            validationMode: T,
            validation: I
          } = Qj(),
          {
            clearErrors: A,
            elementRef: P,
            submitCountRef: M
          } = c_e(),
          N = _ || l,
          O = g ?? o,
          U = {
            ...f,
            disabled: N
          },
          {
            labelId: j
          } = Fz(),
          $ = Q6e({
            id: s
          }),
          [H] = fne({
            controlled: a,
            default: u,
            name: "FieldControl",
            state: "value"
          }),
          W = a !== void 0,
          z = W ? H : void 0,
          K = z == null ? void 0 : String(z),
          G = Uc(() => I.inputRef.current?.value);
        Bit(I.inputRef, $, K, G, !N, o), Ru(() => {
          const ee = K ?? I.inputRef.current?.value;
          ee !== void 0 && w(ee !== "");
        }, [K, I.inputRef, w]), The(K, () => {
          K !== void 0 && (A(O), y(K !== (S.initialValue ?? "")), I.change(K));
        });
        const Y = Dep.useRef(null),
          Q = $6();
        return Ru(() => {
          d && Y.current === qY(e0(Y.current)) && k(!0);
        }, [d, k]), Dm("input", e, {
          ref: [n, Y],
          state: U,
          props: [{
            id: $,
            disabled: N,
            name: O,
            ref: I.inputRef,
            "aria-labelledby": j,
            autoFocus: d,
            ...(W ? {
              value: z
            } : {
              defaultValue: u
            }),
            onChange(ee) {
              const te = ee.currentTarget.value,
                ie = fp(ZN, ee.nativeEvent);
              c?.(te, ie), !W && (y(te !== (S.initialValue ?? "")), w(te !== ""), !ee.nativeEvent.defaultPrevented && !ie.isCanceled && (A(O), I.change(te)));
            },
            onFocus() {
              k(!0);
            },
            onBlur(ee) {
              if (b(!0), k(!1), T === "onBlur") {
                const te = ee.currentTarget.value;
                I.commit(te), W && queueMicrotask(() => {
                  const ie = I.inputRef.current?.value;
                  ie !== void 0 && ie !== te && ie !== (S.initialValue ?? "") && I.commit(ie);
                });
              }
            },
            onKeyDown(ee) {
              if (ee.currentTarget.tagName === "INPUT" && ee.key === "Enter") {
                b(!0);
                const te = ee.currentTarget.value,
                  ie = ee.currentTarget.form;
                if (ie && ie === P.current && !ee.defaultPrevented) {
                  const re = ee.currentTarget,
                    se = M.current;
                  Q.start(0, () => {
                    M.current === se && I.commit(re.value);
                  });
                } else I.commit(te);
              }
            }
          }, p, ee => I.getValidationProps(N, ee)],
          stateAttributesMapping: Uoe
        });
      }), process.env.NODE_ENV !== "production" && (qBr.displayName = "FieldControl");
    }
  });
import * as d0a from "./react-runtime/react/esm-index-production.js";
import { jsx as vtS } from "./react-runtime/react/esm-jsx-runtime-production.js";
var h0a,
  _tS = L({
    "FieldValidity.js"() {
      E(), W8(), Jka(), KRe(), h0a = function (e) {
        const {
            children: n
          } = e,
          {
            validityData: i,
            invalid: r
          } = Qj(!1),
          s = d0a.useMemo(() => jBr(i, r), [i, r]),
          o = s.state.valid === !1,
          {
            transitionStatus: a
          } = VRe(o),
          l = d0a.useMemo(() => ({
            ...s,
            validity: s.state,
            transitionStatus: a
          }), [s, a]);
        return vtS(d0a.Fragment, {
          children: n(l)
        });
      }, process.env.NODE_ENV !== "production" && (h0a.displayName = "FieldValidity");
    }
  });
import * as Lep from "./react-runtime/react/esm-index-production.js";
import { jsx as Oep } from "./react-runtime/react/esm-jsx-runtime-production.js";
var p0a,
  btS = L({
    "FieldItem.js"() {
      E(), W8(), BZ(), Nm(), evi(), G0h(), p0a = Lep.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            disabled: o = !1,
            ...a
          } = e,
          {
            state: l,
            disabled: c
          } = Qj(!1),
          u = c || o,
          d = {
            ...l,
            disabled: u
          },
          h = Lep.useMemo(() => ({
            disabled: u
          }), [u]),
          p = Dm("div", e, {
            ref: n,
            state: d,
            props: a,
            stateAttributesMapping: Uoe
          });
        return Oep(V3r, {
          children: Oep(WBr.Provider, {
            value: h,
            children: p
          })
        });
      }), process.env.NODE_ENV !== "production" && (p0a.displayName = "FieldItem");
    }
  });
import * as ytS from "./react-runtime/react/esm-index-production.js";
import { jsx as StS } from "./react-runtime/react/esm-jsx-runtime-production.js";
var m0a,
  ktS = L({
    "Input.js"() {
      E(), Nep(), m0a = ytS.forwardRef(function (e, n) {
        return StS(qBr, {
          ref: n,
          ...e
        });
      }), process.env.NODE_ENV !== "production" && (m0a.displayName = "Input");
    }
  });
import { jsx as f0a } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Fep } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as wtS, useContext as CtS } from "./react-runtime/react/esm-index-production.js";
function Bep() {
  return CtS(g0a);
}
function TtS(t) {
  const e = Fep(11),
    {
      elementProps: n,
      render: i,
      state: r
    } = t;
  let s, o;
  e[0] !== n ? ({
    ref: o,
    ...s
  } = n, e[0] = n, e[1] = s, e[2] = o) : (s = e[1], o = e[2]);
  const a = r;
  let l;
  e[3] !== s || e[4] !== o || e[5] !== i || e[6] !== a ? (l = {
    defaultTagName: "div",
    props: s,
    ref: o,
    render: i,
    state: a
  }, e[3] = s, e[4] = o, e[5] = i, e[6] = a, e[7] = l) : l = e[7];
  const c = Z8t(l);
  let u;
  return e[8] !== c || e[9] !== r ? (u = f0a(g0a.Provider, {
    value: r,
    children: c
  }), e[8] = c, e[9] = r, e[10] = u) : u = e[10], u;
}
function EtS(t) {
  const e = Fep(8);
  let n, i;
  e[0] !== t ? ({
    render: i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  let r;
  e[3] !== i ? (r = (o, a) => f0a(TtS, {
    elementProps: o,
    render: i,
    state: a
  }), e[3] = i, e[4] = r) : r = e[4];
  let s;
  return e[5] !== n || e[6] !== r ? (s = f0a(o0a, {
    ...n,
    render: r
  }), e[5] = n, e[6] = r, e[7] = s) : s = e[7], s;
}
var g0a,
  g2e,
  tvi = L({
    "Field.js"() {
      "use strict";

      E(), J8t(), htS(), btS(), _tS(), Nep(), mtS(), gtS(), ptS(), g0a = wtS(void 0), g2e = {
        Root: EtS,
        Label: l0a,
        Description: u0a,
        Error: c0a,
        Control: qBr,
        Validity: h0a,
        Item: p0a
      };
    }
  });
function zBr(t) {
  if (!(VY() ? t.metaKey : t.ctrlKey) || t.shiftKey || t.altKey) return !1;
  switch (t.key.toLowerCase()) {
    case "a":
      return t.preventDefault(), t.nativeEvent.stopImmediatePropagation(), t.currentTarget.select(), !0;
    case "c":
    case "v":
    case "x":
    case "z":
      return t.nativeEvent.stopImmediatePropagation(), !0;
    default:
      return !1;
  }
}
var VBr = L({
  "intercept-text-editing-modifier-shortcut.js"() {
    "use strict";

    E(), JRe();
  }
});
import { jsx as ItS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as xtS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Uep(t) {
  const e = xtS(25);
  let n, i, r, s, o, a, l, c;
  e[0] !== t ? ({
    className: n,
    disabled: l,
    mono: c,
    ref: s,
    rootStyle: o,
    style: a,
    onKeyDown: i,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8]);
  const u = l === void 0 ? !1 : l,
    d = c === void 0 ? !1 : c,
    h = u ? nvi.disabled : null,
    p = d ? nvi.mono : null,
    f = d ? nvi.monoInput : null;
  let g;
  e[9] !== n || e[10] !== o || e[11] !== a || e[12] !== h || e[13] !== p || e[14] !== f ? (g = yr({
    rootClass: "ui-input-group__input",
    stylexStyles: [nvi.base, h, p, f, o],
    className: n,
    style: a
  }), e[9] = n, e[10] = o, e[11] = a, e[12] = h, e[13] = p, e[14] = f, e[15] = g) : g = e[15];
  const _ = g;
  let b;
  e[16] !== i ? (b = k => {
    i?.(k), !k.defaultPrevented && zBr(k);
  }, e[16] = i, e[17] = b) : b = e[17];
  const y = b;
  let S;
  return e[18] !== u || e[19] !== y || e[20] !== _.className || e[21] !== _.style || e[22] !== r || e[23] !== s ? (S = ItS("input", {
    ref: s,
    className: _.className,
    style: _.style,
    disabled: u,
    onKeyDown: y,
    ...r
  }), e[18] = u, e[19] = y, e[20] = _.className, e[21] = _.style, e[22] = r, e[23] = s, e[24] = S) : S = e[24], S;
}
var nvi,
  jep = L({
    "InputChrome.js"() {
      "use strict";

      E(), VBr(), Zu(), nvi = {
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
import { jsx as rwe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as j$t } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as AtS, useContext as RtS, useRef as PtS, useState as MtS, useLayoutEffect as DtS } from "./react-runtime/react/esm-index-production.js";
function $$t(t) {
  const e = RtS(_0a);
  if (!e) throw new Error(`${t} must be used within InputGroup.Root`);
  return e;
}
function NtS() {
  return $$t("InputGroup.useContext");
}
function LtS() {
  return typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("field-sizing", "content");
}
function $ep(t) {
  const e = j$t(35),
    {
      variant: n,
      frame: i,
      size: r,
      shape: s,
      layout: o,
      mono: a,
      disabled: l,
      rootStyle: c,
      className: u,
      children: d
    } = t,
    h = n === void 0 ? "default" : n,
    p = i === void 0 ? "container" : i,
    f = r === void 0 ? "lg" : r,
    g = s === void 0 ? "rounded" : s,
    _ = o === void 0 ? "default" : o,
    b = a === void 0 ? !1 : a,
    y = l === void 0 ? !1 : l,
    S = Bep(),
    k = y || S?.disabled === !0,
    w = Hep[f],
    T = _ === "textarea" ? lae.layoutTextarea : null,
    I = _ === "textarea" ? Wep[f] : null,
    A = Gep[p],
    P = qep[h],
    M = h === "unfilled" ? lae.variantUnfilledSize : null,
    N = zep[g],
    O = k ? lae.disabled : null;
  let U;
  e[0] !== u || e[1] !== c || e[2] !== I || e[3] !== A || e[4] !== P || e[5] !== M || e[6] !== N || e[7] !== O || e[8] !== w || e[9] !== T ? (U = yr({
    rootClass: "ui-input-group",
    stylexStyles: [lae.base, w, T, I, A, P, M, N, O, c],
    className: u
  }), e[0] = u, e[1] = c, e[2] = I, e[3] = A, e[4] = P, e[5] = M, e[6] = N, e[7] = O, e[8] = w, e[9] = T, e[10] = U) : U = e[10];
  const j = U;
  let $;
  e[11] !== k || e[12] !== _ || e[13] !== b ? ($ = {
    disabled: k,
    layout: _,
    mono: b
  }, e[11] = k, e[12] = _, e[13] = b, e[14] = $) : $ = e[14];
  const H = Vep[f],
    W = Kep[f],
    z = Yep[f],
    K = k || void 0,
    G = g !== "rounded" ? g : void 0,
    Y = _ === "textarea" ? "textarea" : void 0,
    Q = b || void 0,
    X = k || void 0;
  let ee;
  e[15] !== d || e[16] !== p || e[17] !== j.className || e[18] !== j.style || e[19] !== f || e[20] !== G || e[21] !== Y || e[22] !== Q || e[23] !== X || e[24] !== h ? (ee = rwe("div", {
    className: j.className,
    style: j.style,
    "data-variant": h,
    "data-frame": p,
    "data-size": f,
    "data-shape": G,
    "data-layout": Y,
    "data-mono": Q,
    "data-disabled": X,
    children: d
  }), e[15] = d, e[16] = p, e[17] = j.className, e[18] = j.style, e[19] = f, e[20] = G, e[21] = Y, e[22] = Q, e[23] = X, e[24] = h, e[25] = ee) : ee = e[25];
  let te;
  e[26] !== H || e[27] !== W || e[28] !== z || e[29] !== K || e[30] !== ee ? (te = rwe(yw, {
    iconSize: H,
    iconButtonSize: W,
    buttonSize: z,
    disabled: K,
    children: ee
  }), e[26] = H, e[27] = W, e[28] = z, e[29] = K, e[30] = ee, e[31] = te) : te = e[31];
  let ie;
  return e[32] !== $ || e[33] !== te ? (ie = rwe(_0a.Provider, {
    value: $,
    children: te
  }), e[32] = $, e[33] = te, e[34] = ie) : ie = e[34], ie;
}
function OtS(t) {
  const e = j$t(17);
  let n, i, r, s, o, a;
  e[0] !== t ? ({
    className: n,
    disabled: i,
    ref: s,
    rootStyle: o,
    style: a,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6]);
  const l = $$t("InputGroup.Input"),
    c = l.disabled || i === !0;
  let u;
  e[7] !== l.mono || e[8] !== o ? (u = rwe(Uep, {
    mono: l.mono,
    rootStyle: o
  }), e[7] = l.mono, e[8] = o, e[9] = u) : u = e[9];
  let d;
  return e[10] !== n || e[11] !== c || e[12] !== r || e[13] !== s || e[14] !== a || e[15] !== u ? (d = rwe(m0a, {
    ...r,
    className: n,
    disabled: c,
    ref: s,
    render: u,
    style: a
  }), e[10] = n, e[11] = c, e[12] = r, e[13] = s, e[14] = a, e[15] = u, e[16] = d) : d = e[16], d;
}
function FtS(t) {
  const e = j$t(67);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S;
  e[0] !== t ? ({
    className: n,
    disabled: i,
    ref: h,
    rootStyle: p,
    style: g,
    onKeyDown: c,
    onInput: l,
    onFocus: a,
    onBlur: o,
    minRows: _,
    maxRows: s,
    autoResize: b,
    collapseToSingleLineWhenBlurred: y,
    rows: f,
    value: S,
    placeholder: u,
    focusedPlaceholder: r,
    ...d
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _, e[16] = b, e[17] = y, e[18] = S) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15], b = e[16], y = e[17], S = e[18]);
  const k = _ === void 0 ? 1 : _,
    w = b === void 0 ? !0 : b,
    T = y === void 0 ? !1 : y,
    I = $$t("InputGroup.Textarea"),
    A = I.disabled || i === !0,
    P = k < 1 ? 1 : k,
    M = s === void 0 ? void 0 : s < P ? P : s,
    N = w && !T,
    O = Math.min(Math.max(f ?? P, P), M ?? Number.POSITIVE_INFINITY),
    U = A ? r0t.disabled : null,
    j = I.mono ? r0t.mono : null,
    $ = T ? r0t.collapseBlur : null,
    H = N ? r0t.autoSizeContent : null,
    W = N && M !== void 0 ? r0t.autoSizeContentMaxRows : null;
  let z;
  e[19] !== n || e[20] !== O || e[21] !== M || e[22] !== p || e[23] !== N || e[24] !== g || e[25] !== U || e[26] !== j || e[27] !== $ || e[28] !== H || e[29] !== W ? (z = yr({
    rootClass: "ui-input-group__textarea",
    stylexStyles: [r0t.field, U, j, $, H, W, N ? r0t.autoSizeRows(O, M ?? O) : null, p],
    className: n,
    style: g
  }), e[19] = n, e[20] = O, e[21] = M, e[22] = p, e[23] = N, e[24] = g, e[25] = U, e[26] = j, e[27] = $, e[28] = H, e[29] = W, e[30] = z) : z = e[30];
  const K = z,
    G = PtS(null);
  let Y;
  e[31] !== h ? (Y = [G, h], e[31] = h, e[32] = Y) : Y = e[32];
  const Q = H6(Y),
    [X, ee] = MtS(!1);
  let te;
  e[33] !== w || e[34] !== M || e[35] !== P || e[36] !== f || e[37] !== N ? (te = () => {
    if (!w) return;
    const Ee = G.current;
    if (!Ee || N && Ee.style.height === "" && LtS()) return;
    if (M === P && (f === void 0 || f === P)) {
      Ee.style.height = "", Ee.style.overflowY = "auto";
      return;
    }
    Ee.style.height = "auto";
    const ye = window.getComputedStyle(Ee),
      Te = Number.parseFloat(ye.lineHeight),
      Ce = Number.parseFloat(ye.paddingTop) || 0,
      De = Number.parseFloat(ye.paddingBottom) || 0,
      Re = Number.parseFloat(ye.borderTopWidth) || 0,
      Me = Number.parseFloat(ye.borderBottomWidth) || 0,
      Fe = Ce + De + Re + Me,
      we = Number.isFinite(Te) && Te > 0 ? Fe + Te * P : 0,
      $e = M !== void 0 && Number.isFinite(Te) && Te > 0 ? Fe + Te * M : void 0,
      Le = Math.max(Ee.scrollHeight, we),
      qe = $e !== void 0 ? Math.min(Le, $e) : Le;
    Ee.style.height = `${qe}px`, Ee.style.overflowY = $e !== void 0 && Ee.scrollHeight > $e ? "auto" : "hidden";
  }, e[33] = w, e[34] = M, e[35] = P, e[36] = f, e[37] = N, e[38] = te) : te = e[38];
  const ie = te;
  let re;
  e[39] !== ie ? (re = () => {
    ie();
  }, e[39] = ie, e[40] = re) : re = e[40];
  let se;
  e[41] !== ie || e[42] !== S ? (se = [S, ie], e[41] = ie, e[42] = S, e[43] = se) : se = e[43], DtS(re, se);
  let oe;
  e[44] !== c ? (oe = Ee => {
    c?.(Ee), !Ee.defaultPrevented && zBr(Ee);
  }, e[44] = c, e[45] = oe) : oe = e[45];
  const le = oe;
  let ce;
  e[46] !== l || e[47] !== ie ? (ce = Ee => {
    l?.(Ee), Ee.defaultPrevented || ie();
  }, e[46] = l, e[47] = ie, e[48] = ce) : ce = e[48];
  const ae = ce;
  let de;
  e[49] !== a ? (de = Ee => {
    ee(!0), a?.(Ee);
  }, e[49] = a, e[50] = de) : de = e[50];
  const ue = de;
  let pe;
  e[51] !== o ? (pe = Ee => {
    ee(!1), o?.(Ee);
  }, e[51] = o, e[52] = pe) : pe = e[52];
  const me = pe,
    fe = f ?? P,
    be = X && r !== void 0 ? r : u,
    ge = T ? "" : void 0;
  let _e;
  return e[53] !== A || e[54] !== be || e[55] !== me || e[56] !== ue || e[57] !== ae || e[58] !== le || e[59] !== Q || e[60] !== d || e[61] !== fe || e[62] !== ge || e[63] !== K.className || e[64] !== K.style || e[65] !== S ? (_e = rwe("textarea", {
    ref: Q,
    className: K.className,
    style: K.style,
    disabled: A,
    onKeyDown: le,
    rows: fe,
    value: S,
    placeholder: be,
    ...d,
    "data-textarea-collapse-blur": ge,
    onInput: ae,
    onFocus: ue,
    onBlur: me
  }), e[53] = A, e[54] = be, e[55] = me, e[56] = ue, e[57] = ae, e[58] = le, e[59] = Q, e[60] = d, e[61] = fe, e[62] = ge, e[63] = K.className, e[64] = K.style, e[65] = S, e[66] = _e) : _e = e[66], _e;
}
function BtS(t) {
  const e = j$t(16);
  let n, i, r, s;
  e[0] !== t ? ({
    addonStyle: n,
    className: i,
    ref: s,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const a = $$t("InputGroup.Icon").layout === "textarea" ? H$t.textareaLayout : null;
  let l;
  e[5] !== n || e[6] !== i || e[7] !== a ? (l = yr({
    rootClass: "ui-input-group__addon",
    stylexStyles: [H$t.base, a, n],
    className: i
  }), e[5] = n, e[6] = i, e[7] = a, e[8] = l) : l = e[8];
  const c = l;
  let u;
  e[9] !== r || e[10] !== s ? (u = rwe($t, {
    ref: s,
    ...r
  }), e[9] = r, e[10] = s, e[11] = u) : u = e[11];
  let d;
  return e[12] !== c.className || e[13] !== c.style || e[14] !== u ? (d = rwe("span", {
    className: c.className,
    style: c.style,
    children: u
  }), e[12] = c.className, e[13] = c.style, e[14] = u, e[15] = d) : d = e[15], d;
}
function UtS(t) {
  const e = j$t(18);
  let n, i, r, s, o;
  e[0] !== t ? ({
    addonStyle: n,
    className: i,
    disabled: r,
    ref: o,
    ...s
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5]);
  const a = $$t("InputGroup.IconButton"),
    l = a.disabled ? !0 : r,
    c = a.layout === "textarea" ? H$t.textareaLayout : null;
  let u;
  e[6] !== n || e[7] !== i || e[8] !== c ? (u = yr({
    rootClass: "ui-input-group__addon",
    stylexStyles: [H$t.base, c, n],
    className: i
  }), e[6] = n, e[7] = i, e[8] = c, e[9] = u) : u = e[9];
  const d = u;
  let h;
  e[10] !== l || e[11] !== s || e[12] !== o ? (h = rwe(co, {
    ref: o,
    disabled: l,
    ...s
  }), e[10] = l, e[11] = s, e[12] = o, e[13] = h) : h = e[13];
  let p;
  return e[14] !== d.className || e[15] !== d.style || e[16] !== h ? (p = rwe("span", {
    className: d.className,
    style: d.style,
    children: h
  }), e[14] = d.className, e[15] = d.style, e[16] = h, e[17] = p) : p = e[17], p;
}
function jtS(t) {
  const e = j$t(18);
  let n, i, r, s, o;
  e[0] !== t ? ({
    addonStyle: n,
    className: i,
    disabled: r,
    ref: o,
    ...s
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5]);
  const a = $$t("InputGroup.Button"),
    l = a.disabled ? !0 : r,
    c = a.layout === "textarea" ? H$t.textareaLayout : null;
  let u;
  e[6] !== n || e[7] !== i || e[8] !== c ? (u = yr({
    rootClass: "ui-input-group__addon",
    stylexStyles: [H$t.base, c, n],
    className: i
  }), e[6] = n, e[7] = i, e[8] = c, e[9] = u) : u = e[9];
  const d = u;
  let h;
  e[10] !== l || e[11] !== s || e[12] !== o ? (h = rwe(Fn, {
    ref: o,
    disabled: l,
    ...s
  }), e[10] = l, e[11] = s, e[12] = o, e[13] = h) : h = e[13];
  let p;
  return e[14] !== d.className || e[15] !== d.style || e[16] !== h ? (p = rwe("span", {
    className: d.className,
    style: d.style,
    children: h
  }), e[14] = d.className, e[15] = d.style, e[16] = h, e[17] = p) : p = e[17], p;
}
function $tS(t) {
  const e = j$t(7),
    {
      className: n,
      children: i
    } = t,
    s = $$t("InputGroup.Span").mono ? v0a.mono : null;
  let o;
  e[0] !== n || e[1] !== s ? (o = yr({
    rootClass: "ui-input-group__span",
    stylexStyles: [v0a.base, s],
    className: n
  }), e[0] = n, e[1] = s, e[2] = o) : o = e[2];
  const a = o;
  let l;
  return e[3] !== i || e[4] !== a.className || e[5] !== a.style ? (l = rwe("span", {
    className: a.className,
    style: a.style,
    children: i
  }), e[3] = i, e[4] = a.className, e[5] = a.style, e[6] = l) : l = e[6], l;
}
var lae,
  r0t,
  H$t,
  v0a,
  Hep,
  Wep,
  Gep,
  qep,
  zep,
  _0a,
  Vep,
  Kep,
  Yep,
  Fu,
  Uhe = L({
    "InputGroup.js"() {
      "use strict";

      E(), W6(), Sw(), tvi(), nL(), jep(), VBr(), Zu(), uR(), ktS(), xd(), lae = {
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
      }, r0t = {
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
        autoSizeRows: (t, e) => [{
          "--ui-input-group-textarea-min-rows": String(t) != null ? "ui-so4lmt" : String(t),
          "--ui-input-group-textarea-max-rows": String(e) != null ? "ui-1554sew" : String(e),
          $$css: !0
        }, {
          "--x---ui-input-group-textarea-min-rows": String(t) != null ? String(t) : void 0,
          "--x---ui-input-group-textarea-max-rows": String(e) != null ? String(e) : void 0
        }],
        collapseBlur: {
          kskxy: "ui-1kxtfma ui-5u5ifr",
          kORKVm: "ui-10wlt62",
          $$css: !0
        }
      }, H$t = {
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
      }, v0a = {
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
      }, Hep = {
        md: lae.sizeMd,
        lg: lae.sizeLg,
        xl: lae.sizeXl
      }, Wep = {
        md: lae.layoutTextareaMd,
        lg: lae.layoutTextareaLg,
        xl: null
      }, Gep = {
        container: null,
        content: lae.frameContent
      }, qep = {
        default: lae.variantDefault,
        elevated: lae.variantElevated,
        ghost: lae.variantGhost,
        unfilled: lae.variantUnfilled
      }, zep = {
        rounded: null,
        pill: lae.shapePill
      }, _0a = AtS(null), Vep = {
        md: "sm",
        lg: "base",
        xl: "lg"
      }, Kep = {
        md: "sm",
        lg: "sm",
        xl: "sm"
      }, Yep = {
        md: "sm",
        lg: "sm",
        xl: "md"
      }, Fu = Object.assign($ep, {
        Root: $ep,
        Input: OtS,
        Textarea: FtS,
        Icon: BtS,
        IconButton: UtS,
        Button: jtS,
        Span: $tS,
        useContext: NtS
      });
    }
  });
import { jsx as ivi, jsxs as HtS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as b0a } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as Xep, useRef as WtS } from "./react-runtime/react/esm-index-production.js";
function Qep(t) {
  const e = b0a(11),
    {
      children: n,
      leading: i,
      trailing: r,
      scope: s
    } = t,
    o = `${s}-row`;
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = yn(Zep, npi, y0a.inputRow), e[0] = a) : a = e[0];
  let l;
  e[1] !== i || e[2] !== s ? (l = i != null ? ivi("span", {
    "data-component": `${s}-leading`,
    ...yn(qca),
    children: i
  }) : null, e[1] = i, e[2] = s, e[3] = l) : l = e[3];
  let c;
  e[4] !== n || e[5] !== l || e[6] !== r ? (c = HtS(Fu.Root, {
    rootStyle: y0a.inputGroup,
    size: "lg",
    variant: "unfilled",
    children: [l, n, r]
  }), e[4] = n, e[5] = l, e[6] = r, e[7] = c) : c = e[7];
  let u;
  return e[8] !== o || e[9] !== c ? (u = ivi("div", {
    "data-component": o,
    ...a,
    children: c
  }), e[8] = o, e[9] = c, e[10] = u) : u = e[10], u;
}
function GtS(t, e) {
  const n = t.closest('[data-component="menu-popup"]');
  if (!(n instanceof HTMLElement)) return;
  const i = l => Array.from(l.querySelectorAll(ttp)).filter(c => c.getAttribute("aria-disabled") !== "true"),
    r = n.querySelector('[data-component="list-popup-scroll"]'),
    s = r instanceof HTMLElement ? i(r) : [],
    o = s.length > 0 ? s : i(n);
  (e === "next" ? o[0] : o[o.length - 1])?.focus();
}
function qtS(t) {
  const e = b0a(3);
  let n, i;
  e[0] !== t ? (n = () => {
    const r = t.current,
      s = r?.closest('[data-component="menu-popup"]');
    if (r == null || !(s instanceof HTMLElement)) return;
    const {
      activeElement: o,
      body: a
    } = r.ownerDocument;
    let l = o !== null && o !== a && !s.contains(o);
    const c = () => {
        l = !1;
      },
      u = h => {
        !l || h.target === r || (l = !1, r.focus({
          preventScroll: !0
        }));
      },
      d = h => {
        if (l = !1, h.key !== "ArrowUp" && h.key !== "ArrowDown" || h.metaKey || h.ctrlKey || h.altKey || h.shiftKey || h.target === r) return;
        const p = Array.from(s.querySelectorAll(ntp)),
          f = h.key === "ArrowUp" ? p[0] : p[p.length - 1];
        f === void 0 || h.target !== f || (h.preventDefault(), h.stopPropagation(), r.focus({
          preventScroll: !0
        }));
      };
    return s.addEventListener("focusin", u), s.addEventListener("keydown", d, !0), s.addEventListener("pointerdown", c, !0), s.addEventListener("pointermove", c, !0), () => {
      s.removeEventListener("focusin", u), s.removeEventListener("keydown", d, !0), s.removeEventListener("pointerdown", c, !0), s.removeEventListener("pointermove", c, !0);
    };
  }, i = [t], e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]), Xep(n, i);
}
function ztS(t, e) {
  if (!zBr(t)) {
    if (t.key === "Enter") {
      if (t.nativeEvent.isComposing || t.nativeEvent.keyCode === 229) {
        t.stopPropagation();
        return;
      }
      t.preventDefault(), t.stopPropagation(), e?.(t.currentTarget.value);
      return;
    }
    if (t.key === "ArrowDown" || t.key === "ArrowUp") {
      t.preventDefault(), t.stopPropagation(), GtS(t.currentTarget, t.key === "ArrowDown" ? "next" : "prev");
      return;
    }
    if (etp.has(t.key) && t.currentTarget.value !== "" && !t.metaKey && !t.ctrlKey && !t.altKey) {
      t.stopPropagation();
      return;
    }
    Jep.has(t.key) || t.metaKey || t.ctrlKey || t.altKey || t.stopPropagation();
  }
}
function VtS(t) {
  const e = b0a(25),
    {
      value: n,
      defaultValue: i,
      onChange: r,
      onSubmit: s,
      placeholder: o,
      leading: a,
      trailing: l,
      "aria-label": c,
      "aria-invalid": u,
      autoFocus: d,
      inputMode: h,
      type: p,
      disabled: f,
      ref: g
    } = t,
    _ = d === void 0 ? !1 : d,
    b = p === void 0 ? "text" : p,
    y = WtS(null);
  let S;
  e[0] !== g ? (S = [y, g], e[0] = g, e[1] = S) : S = e[1];
  const k = H6(S);
  qtS(y), XeS();
  let w, T;
  e[2] !== _ ? (w = () => {
    _ && y.current?.focus({
      preventScroll: !0
    });
  }, T = [_], e[2] = _, e[3] = w, e[4] = T) : (w = e[3], T = e[4]), Xep(w, T);
  const I = c ?? o ?? "Menu input";
  let A;
  e[5] !== r ? (A = O => r?.(O.currentTarget.value), e[5] = r, e[6] = A) : A = e[6];
  let P;
  e[7] !== s ? (P = O => ztS(O, s), e[7] = s, e[8] = P) : P = e[8];
  let M;
  e[9] !== u || e[10] !== i || e[11] !== f || e[12] !== h || e[13] !== k || e[14] !== o || e[15] !== I || e[16] !== A || e[17] !== P || e[18] !== b || e[19] !== n ? (M = ivi(Fu.Input, {
    "aria-label": I,
    "aria-invalid": u,
    autoComplete: "off",
    defaultValue: i,
    disabled: f,
    inputMode: h,
    onChange: A,
    onClick: YtS,
    onKeyDown: P,
    onPointerDown: KtS,
    placeholder: o,
    ref: k,
    type: b,
    value: n
  }), e[9] = u, e[10] = i, e[11] = f, e[12] = h, e[13] = k, e[14] = o, e[15] = I, e[16] = A, e[17] = P, e[18] = b, e[19] = n, e[20] = M) : M = e[20];
  let N;
  return e[21] !== a || e[22] !== M || e[23] !== l ? (N = ivi("div", {
    "data-component": "menu-input",
    children: ivi(Qep, {
      leading: a,
      scope: "menu-input",
      trailing: l,
      children: M
    })
  }), e[21] = a, e[22] = M, e[23] = l, e[24] = N) : N = e[24], N;
}
function KtS(t) {
  return t.stopPropagation();
}
function YtS(t) {
  return t.stopPropagation();
}