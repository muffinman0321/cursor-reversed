var LDe,
  $El,
  HEl,
  B4t,
  sDi,
  CCs,
  WEl,
  TCs,
  GEl,
  ECs = W({
    "kbd.js"() {
      "use strict";

      I(), Ac(), yh(), LDe = {
        base: {
          khiITx: "ui-vmahel",
          kTUp5R: "ui-lh3980",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-pkkfsy",
          $$css: !0
        },
        inline: {
          k1xSpc: "ui-t0psk2",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          k8aIck: "ui-jlip5",
          kqG3fB: "ui-kyw5k8",
          $$css: !0
        },
        sizeSm: {
          kGuDYH: "ui-y5h43f",
          kLWn49: "ui-1ja60sm",
          $$css: !0
        },
        sizeMd: {
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-spwq11",
          $$css: !0
        },
        sizeLg: {
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-dod15v",
          $$css: !0
        },
        variantSecondary: {
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        variantTertiary: {
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        variantQuaternary: {
          kMwMTN: "ui-1e4uaio",
          $$css: !0
        }
      }, $El = {
        root: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-137clkk",
          $$css: !0
        }
      }, HEl = {
        root: {
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-1u7k74",
          kMwMTN: "ui-1e4uaio",
          $$css: !0
        }
      }, B4t = {
        base: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kB7OPa: "ui-9f619",
          krdFHd: "ui-1fqc64z",
          kfmiAY: "ui-s83zq4",
          kT0f0o: "ui-t6ovg4",
          kVL7Gh: "ui-1ru8ea5",
          kLKAdn: "ui-exx8yu",
          kGO01o: "ui-18d9i69",
          k8aIck: "ui-jlip5",
          kqG3fB: "ui-kyw5k8",
          kMwMTN: "ui-19aaqeu",
          kWkggS: "ui-flfp0o",
          $$css: !0
        },
        colorTertiary: {
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        sizeSm: {
          kzqmXN: "ui-1pwdyn5",
          kZKoxP: "ui-1vatr1o",
          kGuDYH: "ui-y5h43f",
          kLWn49: "ui-1ja60sm",
          $$css: !0
        },
        sizeMd: {
          kzqmXN: "ui-q08q9o",
          kZKoxP: "ui-jmh96e",
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-spwq11",
          $$css: !0
        },
        sizeLg: {
          kzqmXN: "ui-16bvwqk",
          kZKoxP: "ui-1a6rlst",
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-dod15v",
          $$css: !0
        }
      }, sDi = {
        sizeSm: {
          kzqmXN: "ui-14atkfc",
          k7Eaqz: "ui-80aoqz",
          kZCmMZ: "ui-149t747",
          kwRFfy: "ui-1hcev8z",
          $$css: !0
        },
        sizeMd: {
          kzqmXN: "ui-14atkfc",
          k7Eaqz: "ui-aonyeg",
          kZCmMZ: "ui-ms6hlh",
          kwRFfy: "ui-1msowdo",
          $$css: !0
        },
        sizeLg: {
          kzqmXN: "ui-14atkfc",
          k7Eaqz: "ui-cbmsab",
          kZCmMZ: "ui-1uxnm1j",
          kwRFfy: "ui-spvr14",
          $$css: !0
        }
      }, CCs = new Set(["\u2303", "\u21E7", "\u2325", "\u2318"]), WEl = {
        delete: "Del",
        del: "Del",
        insert: "Ins",
        ins: "Ins",
        pageup: "PgUp",
        pagedown: "PgDn"
      }, TCs = {
        up: "\u2191",
        uparrow: "\u2191",
        down: "\u2193",
        downarrow: "\u2193",
        left: "\u2190",
        leftarrow: "\u2190",
        right: "\u2192",
        rightarrow: "\u2192",
        tab: "\u21E5",
        backspace: "\u232B",
        enter: "\u23CE",
        return: "\u23CE",
        space: "\u2423"
      }, GEl = new Set([...CCs, ...Object.values(TCs)]);
    }
  });
import { jsx as H0e, Fragment as Bpf, jsxs as oDi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as jEl } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Children as Upf, isValidElement as $pf } from "./react-runtime/react/esm-index-production.js";
function Zh(e) {
  const t = jEl(47);
  let n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E;
  t[0] !== e ? ({
    children: i,
    content: s,
    placement: b,
    offset: h,
    openDelay: v,
    closeDelay: r,
    disabled: a,
    defaultOpen: o,
    open: f,
    "aria-label": n,
    width: E,
    minWidth: u,
    maxWidth: l,
    sameAxisOnly: y,
    onOpenChange: p,
    onOpenChangeComplete: g,
    ref: c,
    ...w
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p, t[12] = g, t[13] = f, t[14] = v, t[15] = b, t[16] = y, t[17] = w, t[18] = E) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11], g = t[12], f = t[13], v = t[14], b = t[15], y = t[16], w = t[17], E = t[18]);
  let x, A;
  if (t[19] !== i ? (x = Upf.only(i), A = $pf(x), t[19] = i, t[20] = x, t[21] = A) : (x = t[20], A = t[21]), !A) {
    let O;
    return t[22] !== i ? (O = H0e(Bpf, {
      children: i
    }), t[22] = i, t[23] = O) : O = t[23], O;
  }
  let M;
  t[24] !== x || t[25] !== c || t[26] !== w ? (M = H0e(LEl, {
    ...w,
    ref: c,
    children: x
  }), t[24] = x, t[25] = c, t[26] = w, t[27] = M) : M = t[27];
  let D;
  t[28] !== n || t[29] !== s || t[30] !== l || t[31] !== u || t[32] !== E ? (D = H0e(OEl, {
    ariaLabel: n,
    content: s,
    maxWidth: l,
    minWidth: u,
    width: E
  }), t[28] = n, t[29] = s, t[30] = l, t[31] = u, t[32] = E, t[33] = D) : D = t[33];
  let L;
  return t[34] !== r || t[35] !== o || t[36] !== a || t[37] !== h || t[38] !== p || t[39] !== g || t[40] !== f || t[41] !== v || t[42] !== b || t[43] !== y || t[44] !== M || t[45] !== D ? (L = oDi(PEl, {
    closeDelay: r,
    defaultOpen: o,
    disabled: a,
    offset: h,
    onOpenChange: p,
    onOpenChangeComplete: g,
    open: f,
    openDelay: v,
    placement: b,
    sameAxisOnly: y,
    children: [M, D]
  }), t[34] = r, t[35] = o, t[36] = a, t[37] = h, t[38] = p, t[39] = g, t[40] = f, t[41] = v, t[42] = b, t[43] = y, t[44] = M, t[45] = D, t[46] = L) : L = t[46], L;
}
function cy(e) {
  const t = jEl(26),
    {
      title: n,
      subtitle: i,
      shortcut: r,
      shortcutRows: s,
      layout: o,
      children: a
    } = e,
    c = (s?.length ?? 0) > 0,
    u = (o ?? (n && r && !c ? "inline" : "stacked")) === "inline";
  let h;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    className: "ui-78zum5 ui-dt5ytf ui-euugli ui-193iq5w ui-dj266r ui-1j8vncd"
  }, t[0] = h) : h = t[0];
  const p = h;
  let g;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    className: "ui-78zum5 ui-dt5ytf ui-137clkk"
  }, t[1] = g) : g = t[1];
  const f = g;
  let v;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (v = {
    0: {
      className: "ui-78zum5 ui-1pha0wt ui-euugli ui-j0a0fe"
    },
    1: {
      className: "ui-78zum5 ui-euugli ui-j0a0fe ui-6s0dn4 ui-1qughib ui-1oot3zn"
    }
  }, t[2] = v) : v = t[2];
  const b = v[!!u << 0];
  let y;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (y = {
    className: "ui-78zum5 ui-euugli ui-j0a0fe ui-6s0dn4 ui-1qughib ui-1oot3zn"
  }, t[3] = y) : y = t[3];
  const w = y;
  let E, x, A;
  if (t[4] !== c || t[5] !== r || t[6] !== s) {
    const H = {
      className: "ui-1wm8ruf ui-4b2ntj ui-ss6m8b ui-jlip5 ui-kyw5k8 ui-2lah0s"
    };
    let B;
    t[10] === Symbol.for("react.memo_cache_sentinel") ? (B = {
      className: "ui-euugli ui-j0a0fe"
    }, t[10] = B) : B = t[10], A = B;
    let G;
    t[11] === Symbol.for("react.memo_cache_sentinel") ? (G = {
      className: "ui-78zum5 ui-dt5ytf ui-11twubx"
    }, t[11] = G) : G = t[11];
    const j = G;
    E = VEl(r, H.className, H.style), x = c ? H0e("div", {
      className: j.className,
      style: j.style,
      children: s?.map(q => oDi("div", {
        "data-component": "tooltip-title-row",
        className: w.className,
        "data-inline": !0,
        style: w.style,
        children: [H0e($s, {
          size: "md",
          weight: "regular",
          color: "primary",
          children: q.label
        }), VEl(q.shortcut, H.className, H.style)]
      }, q.id))
    }) : null, t[4] = c, t[5] = r, t[6] = s, t[7] = E, t[8] = x, t[9] = A;
  } else E = t[7], x = t[8], A = t[9];
  const M = x;
  let D;
  t[12] !== u || t[13] !== E || t[14] !== n || t[15] !== b || t[16] !== A ? (D = n && oDi("div", {
    "data-component": "tooltip-title-row",
    className: b.className,
    "data-inline": u || void 0,
    style: b.style,
    children: [H0e($s, {
      className: A.className,
      color: "primary",
      size: "md",
      style: A.style,
      weight: "regular",
      children: n
    }), u && E]
  }), t[12] = u, t[13] = E, t[14] = n, t[15] = b, t[16] = A, t[17] = D) : D = t[17];
  let L;
  t[18] !== i ? (L = i && H0e($s, {
    size: "sm",
    color: "secondary",
    children: i
  }), t[18] = i, t[19] = L) : L = t[19];
  const O = !u && !c && E;
  let F;
  return t[20] !== a || t[21] !== M || t[22] !== D || t[23] !== L || t[24] !== O ? (F = H0e("div", {
    "data-component": "tooltip-content",
    className: p.className,
    style: p.style,
    children: oDi("div", {
      "data-component": "tooltip-body",
      className: f.className,
      style: f.style,
      children: [D, L, M, O, a]
    })
  }), t[20] = a, t[21] = M, t[22] = D, t[23] = L, t[24] = O, t[25] = F) : F = t[25], F;
}
function VEl(e, t, n) {
  return e ? typeof e == "string" ? Hpf(e) ? H0e(rDi, {
    className: t,
    shortcut: e,
    size: "sm"
  }) : H0e($s, {
    className: t,
    size: "sm",
    color: "tertiary",
    style: n,
    children: e
  }) : t ? H0e($s, {
    className: t,
    size: "sm",
    color: "tertiary",
    style: n,
    children: e
  }) : e : null;
}
function Hpf(e) {
  const t = e.trim();
  return t.length === 0 || /\sor\s/i.test(t) ? !1 : /[+\u2303\u21E7\u2325\u2318\u2190\u2192\u2191\u2193\u21E5\u232B\u23CE\u2423]/.test(t) || /^[a-z0-9]$/i.test(t) || /^[^\w\s]$/.test(t) ? !0 : /\b(ctrl|cmd|alt|option|shift|esc|escape|enter|return|tab|delete|del|insert|ins|pgup|pagedown|pgdn|up|down|left|right|space|win|windows|f\d{1,2})\b/i.test(t);
}
var C2 = W({
  "tooltip.js"() {
    "use strict";

    I(), mw(), bpf(), ECs(), (function (e) {
      e.Root = PEl, e.Trigger = LEl, e.Popup = _pf;
    })(Zh || (Zh = {}));
  }
});
import { jsx as jZe, Fragment as Wpf, jsxs as Gpf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as qEl } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as ICs, useId as jpf, Children as Vpf, isValidElement as qpf } from "./react-runtime/react/esm-index-production.js";
function zEl(e) {
  return [...e.querySelectorAll(YEl)].filter(t => t.tabIndex >= 0 && !t.hasAttribute("disabled") && t.closest("[inert]") === null);
}
function zpf(e, t) {
  if (t === null || !("relatedTarget" in e)) return !1;
  const n = e.relatedTarget;
  return n !== null && typeof n.nodeType == "number" ? t.contains(n) : !1;
}
function Kpf(e) {
  const t = qEl(81),
    {
      ariaLabel: n,
      labelledBy: i,
      close: r,
      onKeyDown: s,
      popupRef: o,
      content: a,
      contentStyle: c,
      isOpen: l,
      maxHeight: u,
      maxWidth: h,
      offset: p,
      placement: g,
      sameAxisOnly: f,
      scrollbarVisibility: v,
      surfaceClassName: b,
      surfaceStyle: y,
      width: w
    } = e,
    {
      portalLayerStyles: E
    } = Uee("tooltip", !0),
    {
      side: x,
      align: A,
      sideOffset: M,
      alignOffset: D,
      collisionAvoidance: L,
      positionMethod: O
    } = UZe(g ?? k1n, p, f);
  let F;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (F = K_t(lks), t[0] = F) : F = t[0];
  const H = F;
  let B, G, j, q, z, Y, Z, X, K, Q, te, ee, ne, oe, ce, le, ue, de, pe, fe, me, Ce, ye, ke;
  if (t[1] !== A || t[2] !== D || t[3] !== n || t[4] !== L || t[5] !== c || t[6] !== l || t[7] !== i || t[8] !== u || t[9] !== h || t[10] !== s || t[11] !== o || t[12] !== E || t[13] !== O || t[14] !== v || t[15] !== x || t[16] !== M || t[17] !== b || t[18] !== y || t[19] !== w) {
    const it = Pn(T4t, aDi.base, OZe, aDi.width(w), h !== void 0 && aDi.maxWidth(h), y);
    q = Pn(uks, KEl.base, c), j = GMi, X = A, K = D, Q = H.className, te = L, ee = 8, ne = O, oe = x, le = M, t[44] !== E ? (ue = {
      ...H.style,
      ...E
    }, t[44] = E, t[45] = ue) : ue = t[45], G = jMi, fe = n, me = i, Ce = ri("ui-preview-card", b, it.className), ye = l ? "Escape" : void 0, ke = s, z = o, Y = "dialog", Z = it.style, B = n0, de = u, pe = v, ce = ri("ui-preview-card__content", q.className), t[1] = A, t[2] = D, t[3] = n, t[4] = L, t[5] = c, t[6] = l, t[7] = i, t[8] = u, t[9] = h, t[10] = s, t[11] = o, t[12] = E, t[13] = O, t[14] = v, t[15] = x, t[16] = M, t[17] = b, t[18] = y, t[19] = w, t[20] = B, t[21] = G, t[22] = j, t[23] = q, t[24] = z, t[25] = Y, t[26] = Z, t[27] = X, t[28] = K, t[29] = Q, t[30] = te, t[31] = ee, t[32] = ne, t[33] = oe, t[34] = ce, t[35] = le, t[36] = ue, t[37] = de, t[38] = pe, t[39] = fe, t[40] = me, t[41] = Ce, t[42] = ye, t[43] = ke;
  } else B = t[20], G = t[21], j = t[22], q = t[23], z = t[24], Y = t[25], Z = t[26], X = t[27], K = t[28], Q = t[29], te = t[30], ee = t[31], ne = t[32], oe = t[33], ce = t[34], le = t[35], ue = t[36], de = t[37], pe = t[38], fe = t[39], me = t[40], Ce = t[41], ye = t[42], ke = t[43];
  let Re;
  t[46] !== r || t[47] !== a ? (Re = typeof a == "function" ? a(r) : a, t[46] = r, t[47] = a, t[48] = Re) : Re = t[48];
  let Ne;
  t[49] !== q.style || t[50] !== ce || t[51] !== Re ? (Ne = jZe("div", {
    className: ce,
    style: q.style,
    children: Re
  }), t[49] = q.style, t[50] = ce, t[51] = Re, t[52] = Ne) : Ne = t[52];
  let Ke;
  t[53] !== B || t[54] !== Ne || t[55] !== de || t[56] !== pe ? (Ke = jZe(B, {
    maxHeight: de,
    scrollbarVisibility: pe,
    children: Ne
  }), t[53] = B, t[54] = Ne, t[55] = de, t[56] = pe, t[57] = Ke) : Ke = t[57];
  let qe;
  t[58] !== G || t[59] !== z || t[60] !== Y || t[61] !== Z || t[62] !== Ke || t[63] !== fe || t[64] !== me || t[65] !== Ce || t[66] !== ye || t[67] !== ke ? (qe = jZe(G, {
    "aria-label": fe,
    "aria-labelledby": me,
    className: Ce,
    "data-block-global-shortcuts": ye,
    onKeyDown: ke,
    ref: z,
    role: Y,
    style: Z,
    children: Ke
  }), t[58] = G, t[59] = z, t[60] = Y, t[61] = Z, t[62] = Ke, t[63] = fe, t[64] = me, t[65] = Ce, t[66] = ye, t[67] = ke, t[68] = qe) : qe = t[68];
  let je;
  return t[69] !== j || t[70] !== X || t[71] !== K || t[72] !== Q || t[73] !== te || t[74] !== ee || t[75] !== ne || t[76] !== oe || t[77] !== le || t[78] !== ue || t[79] !== qe ? (je = jZe(j, {
    align: X,
    alignOffset: K,
    className: Q,
    collisionAvoidance: te,
    collisionPadding: ee,
    positionMethod: ne,
    side: oe,
    sideOffset: le,
    style: ue,
    children: qe
  }), t[69] = j, t[70] = X, t[71] = K, t[72] = Q, t[73] = te, t[74] = ee, t[75] = ne, t[76] = oe, t[77] = le, t[78] = ue, t[79] = qe, t[80] = je) : je = t[80], je;
}
function NDe(e) {
  const t = qEl(85);
  let n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D;
  t[0] !== e ? ({
    children: i,
    content: s,
    placement: g,
    sameAxisOnly: v,
    offset: b,
    openDelay: y,
    closeDelay: w,
    disabled: E,
    maxHeight: x,
    maxWidth: a,
    scrollbarVisibility: A,
    width: M,
    className: r,
    surfaceStyle: p,
    contentStyle: o,
    "aria-label": n,
    ref: h,
    defaultOpen: f,
    open: u,
    onOpenChange: c,
    onOpenChangeComplete: l,
    ...D
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p, t[12] = g, t[13] = f, t[14] = v, t[15] = b, t[16] = y, t[17] = w, t[18] = E, t[19] = x, t[20] = A, t[21] = M, t[22] = D) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11], g = t[12], f = t[13], v = t[14], b = t[15], y = t[16], w = t[17], E = t[18], x = t[19], A = t[20], M = t[21], D = t[22]);
  const L = g === void 0 ? k1n : g,
    O = v === void 0 ? !1 : v,
    F = b === void 0 ? 8 : b,
    H = y === void 0 ? Jws : y,
    B = w === void 0 ? $Ze : w,
    G = E === void 0 ? !1 : E,
    j = x === void 0 ? 300 : x,
    q = A === void 0 ? Qws : A,
    z = M === void 0 ? 280 : M,
    Y = f === void 0 ? !1 : f,
    Z = ICs(null),
    X = ICs(null),
    K = ICs(!1),
    [Q, te] = iq(u, Y, void 0, "PreviewCard"),
    ee = jpf();
  let ne, oe;
  t[23] !== i ? (ne = Vpf.only(i), oe = qpf(ne), t[23] = i, t[24] = ne, t[25] = oe) : (ne = t[24], oe = t[25]);
  const ce = oe,
    le = ce ? ne.props.id : void 0,
    ue = typeof le == "string" ? le : ee;
  let de;
  t[26] !== u ? (de = Ue => {
    Ue !== null && (Z.current?.close(), u === void 0 && Z.current?.unmount());
  }, t[26] = u, t[27] = de) : de = t[27];
  const pe = de;
  let fe;
  t[28] !== h || t[29] !== pe ? (fe = [h, pe], t[28] = h, t[29] = pe, t[30] = fe) : fe = t[30];
  const me = ce ? ne : void 0;
  let Ce;
  t[31] !== fe || t[32] !== me || t[33] !== D ? (Ce = {
    defaultTagName: "span",
    props: D,
    ref: fe,
    render: me
  }, t[31] = fe, t[32] = me, t[33] = D, t[34] = Ce) : Ce = t[34];
  const ye = i6t(Ce),
    ke = U6();
  let Re;
  t[35] === Symbol.for("react.memo_cache_sentinel") ? (Re = Ue => {
    Ue !== null && (X.current = Ue);
  }, t[35] = Re) : Re = t[35];
  const Ne = Re;
  let Ke;
  t[36] !== ue ? (Ke = () => {
    X.current?.ownerDocument.getElementById(ue)?.focus({
      preventScroll: !0
    });
  }, t[36] = ue, t[37] = Ke) : Ke = t[37];
  const qe = Ke;
  let je;
  t[38] !== G || t[39] !== qe || t[40] !== c || t[41] !== te ? (je = (Ue, mt) => {
    if (G) {
      Ue && mt.cancel();
      return;
    }
    if (mt.reason === "outside-press" || mt.reason === "trigger-press") {
      mt.cancel();
      return;
    }
    if (Ue && mt.reason === "trigger-focus" && zpf(mt.event, X.current)) {
      mt.cancel();
      return;
    }
    if (c?.(Ue, mt), !mt.isCanceled) {
      if (Ue) K.current = mt.reason === "trigger-focus" && mt.trigger?.closest(XEl) == null;else {
        K.current = !1;
        const at = X.current;
        at?.contains(at.ownerDocument.activeElement) === !0 && qe();
      }
      te(Ue);
    }
  }, t[38] = G, t[39] = qe, t[40] = c, t[41] = te, t[42] = je) : je = t[42];
  const it = je;
  let Ge;
  t[43] !== l || t[44] !== ue ? (Ge = Ue => {
    const mt = X.current;
    Ue && K.current && mt !== null && mt.ownerDocument.activeElement === mt.ownerDocument.getElementById(ue) && zEl(mt).length > 0 && mt.focus({
      preventScroll: !0
    }), l?.(Ue);
  }, t[43] = l, t[44] = ue, t[45] = Ge) : Ge = t[45];
  const Xe = Ge;
  let Be;
  t[46] === Symbol.for("react.memo_cache_sentinel") ? (Be = () => Z.current?.close(), t[46] = Be) : Be = t[46];
  const dt = Be;
  let et;
  t[47] !== qe ? (et = Ue => {
    if (Ue.key !== "Tab" || Ue.defaultPrevented) return;
    const mt = Ue.currentTarget,
      at = mt.ownerDocument.activeElement,
      Je = zEl(mt);
    (Ue.shiftKey ? at === mt || at === Je[0] : Je.length === 0 || at === Je[Je.length - 1]) && (Ue.shiftKey && Ue.preventDefault(), qe(), dt());
  }, t[47] = qe, t[48] = et) : et = t[48];
  const Qe = et;
  if (!ce) {
    let Ue;
    return t[49] !== i ? (Ue = jZe(Wpf, {
      children: i
    }), t[49] = i, t[50] = Ue) : Ue = t[50], Ue;
  }
  let lt;
  t[51] !== ne || t[52] !== B || t[53] !== G || t[54] !== ye || t[55] !== H || t[56] !== h || t[57] !== ue || t[58] !== D ? (lt = G ? ye : jZe(HMi, {
    ...D,
    closeDelay: B,
    delay: H,
    id: ue,
    ref: h,
    render: ne
  }), t[51] = ne, t[52] = B, t[53] = G, t[54] = ye, t[55] = H, t[56] = h, t[57] = ue, t[58] = D, t[59] = lt) : lt = t[59];
  let xe;
  t[60] !== n || t[61] !== r || t[62] !== s || t[63] !== o || t[64] !== G || t[65] !== Qe || t[66] !== Q || t[67] !== j || t[68] !== a || t[69] !== F || t[70] !== L || t[71] !== ke || t[72] !== O || t[73] !== q || t[74] !== p || t[75] !== ue || t[76] !== z ? (xe = G ? null : jZe($Mi, {
    container: ke ?? void 0,
    children: jZe(Kpf, {
      ariaLabel: n,
      labelledBy: n === void 0 ? ue : void 0,
      close: dt,
      onKeyDown: Qe,
      popupRef: Ne,
      content: s,
      contentStyle: o,
      isOpen: Q,
      maxHeight: j,
      maxWidth: a,
      offset: F,
      placement: L,
      sameAxisOnly: O,
      scrollbarVisibility: q,
      surfaceClassName: r,
      surfaceStyle: p,
      width: z
    })
  }), t[60] = n, t[61] = r, t[62] = s, t[63] = o, t[64] = G, t[65] = Qe, t[66] = Q, t[67] = j, t[68] = a, t[69] = F, t[70] = L, t[71] = ke, t[72] = O, t[73] = q, t[74] = p, t[75] = ue, t[76] = z, t[77] = xe) : xe = t[77];
  let rt;
  return t[78] !== Y || t[79] !== it || t[80] !== Xe || t[81] !== u || t[82] !== lt || t[83] !== xe ? (rt = Gpf(FMi, {
    actionsRef: Z,
    defaultOpen: Y,
    onOpenChange: it,
    onOpenChangeComplete: Xe,
    open: u,
    children: [lt, xe]
  }), t[78] = Y, t[79] = it, t[80] = Xe, t[81] = u, t[82] = lt, t[83] = xe, t[84] = rt) : rt = t[84], rt;
}
var aDi,
  KEl,
  YEl,
  XEl,
  lbt = W({
    "PreviewCard.js"() {
      "use strict";

      I(), Ac(), FZe(), h_e(), Tf(), rde(), sde(), JTl(), $ee(), zTl(), KTl(), RM(), r6t(), $6(), GTl(), WTl(), OTl(), aDi = {
        base: {
          kVAEAm: "ui-1n2onr6",
          kfSwDN: "ui-1hx0egp",
          kfzvcC: "ui-67bb7w",
          k3XXqK: "ui-1t137rt",
          $$css: !0
        },
        width: e => [{
          kzqmXN: e != null ? "ui-5lhr3w" : e,
          $$css: !0
        }, {
          "--x-width": (t => typeof t == "number" ? t + "px" : t ?? void 0)(e)
        }],
        maxWidth: e => [{
          ks0D6T: e != null ? "ui-f68679" : e,
          $$css: !0
        }, {
          "--x-maxWidth": (t => typeof t == "number" ? t + "px" : t ?? void 0)(e)
        }]
      }, KEl = {
        base: {
          kB7OPa: "ui-9f619",
          $$css: !0
        }
      }, YEl = 'a[href], button, input, select, textarea, [contenteditable="true"], [tabindex]', XEl = '[role="menu"], [role="menubar"], [role="listbox"], [role="grid"], [role="tree"], [role="treegrid"], [role="toolbar"], [role="tablist"], [role="radiogroup"]';
    }
  });
import { jsx as xCs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Ypf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function U4t(e) {
  const t = Ypf(27),
    {
      children: n,
      content: i,
      contentKey: r,
      targetId: s,
      disabled: o,
      openDelay: a,
      closeDelay: c,
      interactive: l,
      surfaceStyle: u
    } = e,
    h = o === void 0 ? !1 : o,
    p = a === void 0 ? 0 : a,
    g = c === void 0 ? 0 : c,
    f = l === void 0 ? !0 : l;
  if (aCs() != null) {
    let x;
    return t[0] !== n || t[1] !== g || t[2] !== i || t[3] !== r || t[4] !== h || t[5] !== p || t[6] !== u || t[7] !== s ? (x = xCs(iEl, {
      closeDelay: g,
      content: i,
      contentKey: r,
      targetId: s,
      disabled: h,
      openDelay: p,
      surfaceStyle: u,
      children: n
    }), t[0] = n, t[1] = g, t[2] = i, t[3] = r, t[4] = h, t[5] = p, t[6] = u, t[7] = s, t[8] = x) : x = t[8], x;
  }
  if (!f) {
    let x;
    return t[9] !== n || t[10] !== g || t[11] !== i || t[12] !== h || t[13] !== p ? (x = xCs(Zh, {
      closeDelay: g,
      content: i,
      disabled: h,
      offset: 6,
      openDelay: p,
      placement: "right",
      sameAxisOnly: !0,
      children: n
    }), t[9] = n, t[10] = g, t[11] = i, t[12] = h, t[13] = p, t[14] = x) : x = t[14], x;
  }
  let b;
  t[15] !== g ? (b = oCs(g), t[15] = g, t[16] = b) : b = t[16];
  let y;
  t[17] === Symbol.for("react.memo_cache_sentinel") ? (y = Yks(), t[17] = y) : y = t[17];
  let w;
  t[18] !== u ? (w = [y, u], t[18] = u, t[19] = w) : w = t[19];
  let E;
  return t[20] !== n || t[21] !== i || t[22] !== h || t[23] !== p || t[24] !== b || t[25] !== w ? (E = xCs(NDe, {
    closeDelay: b,
    content: i,
    disabled: h,
    offset: 6,
    openDelay: p,
    placement: "right",
    sameAxisOnly: !0,
    surfaceStyle: w,
    children: n
  }), t[20] = n, t[21] = i, t[22] = h, t[23] = p, t[24] = b, t[25] = w, t[26] = E) : E = t[26], E;
}
var $4t = W({
  "menu-item-tooltip-wrap.js"() {
    "use strict";

    I(), J_t(), L4t(), C2(), lbt();
  }
});
import { jsx as X3, jsxs as H4t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as cDi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as Xpf, useContext as Zpf, useId as Qpf } from "./react-runtime/react/esm-index-production.js";
function ACs() {
  const e = Zpf(RCs);
  if (!e) throw new Error("Select internals must be used within Select");
  return e;
}
function Jpf() {
  const e = cDi(28),
    t = ACs();
  let n;
  e[0] !== t.hasValue ? (n = t.hasValue ? X3(NSs, {}) : void 0, e[0] = t.hasValue, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t.ariaLabel ? (r = t.ariaLabel !== void 0 ? {
    "aria-label": t.ariaLabel
  } : {}, e[2] = t.ariaLabel, e[3] = r) : r = e[3];
  let s;
  e[4] !== t.ariaLabelledBy ? (s = t.ariaLabelledBy !== void 0 ? {
    "aria-labelledby": t.ariaLabelledBy
  } : {}, e[4] = t.ariaLabelledBy, e[5] = s) : s = e[5];
  let o;
  e[6] !== t.className || e[7] !== t.disabled || e[8] !== t.frame || e[9] !== t.hideChevron || e[10] !== t.hug || e[11] !== t.labelStyle || e[12] !== t.leading || e[13] !== t.placeholder || e[14] !== t.renderTrigger || e[15] !== t.rootStyle || e[16] !== t.shape || e[17] !== t.size || e[18] !== t.trailing || e[19] !== t.variant ? (o = t.renderTrigger ?? ((c, l) => X3(T1n, {
    ...c,
    className: ri(c.className, t.className),
    disabled: t.disabled,
    frame: t.frame,
    hug: t.hug,
    hideChevron: t.hideChevron,
    leading: t.leading,
    labelStyle: t.labelStyle,
    open: l.open,
    placeholder: t.placeholder,
    rootStyle: t.rootStyle,
    trailing: t.trailing,
    shape: t.shape,
    size: t.size,
    variant: t.variant
  })), e[6] = t.className, e[7] = t.disabled, e[8] = t.frame, e[9] = t.hideChevron, e[10] = t.hug, e[11] = t.labelStyle, e[12] = t.leading, e[13] = t.placeholder, e[14] = t.renderTrigger, e[15] = t.rootStyle, e[16] = t.shape, e[17] = t.size, e[18] = t.trailing, e[19] = t.variant, e[20] = o) : o = e[20];
  let a;
  return e[21] !== i || e[22] !== t.disabled || e[23] !== t.id || e[24] !== r || e[25] !== s || e[26] !== o ? (a = X3(LSs, {
    disabled: t.disabled,
    id: t.id,
    ...r,
    ...s,
    render: o,
    children: i
  }), e[21] = i, e[22] = t.disabled, e[23] = t.id, e[24] = r, e[25] = s, e[26] = o, e[27] = a) : a = e[27], a;
}
function emf(e) {
  const t = cDi(35),
    {
      children: n
    } = e,
    i = ACs(),
    {
      labelId: r
    } = ZY(),
    s = i.ariaLabelledBy ?? r,
    o = U6(),
    {
      zIndex: a,
      portalLayerStyles: c
    } = Uee("popover", i.open),
    l = UZe(i.placement, i.offset, !1, i.collisionSide),
    u = i.matchAnchorWidth ? "var(--anchor-width)" : i.contentWidth,
    h = o ?? void 0;
  let p;
  t[0] !== a ? (p = Pn(nMi, a !== null && iMi(a - 1)), t[0] = a, t[1] = p) : p = t[1];
  let g;
  t[2] !== p ? (g = X3(FSs, {
    "data-component": "select-backdrop",
    ...p
  }), t[2] = p, t[3] = g) : g = t[3];
  const f = l.align,
    v = l.alignOffset,
    b = l.collisionAvoidance,
    y = l.positionMethod,
    w = l.side,
    E = l.sideOffset;
  let x;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (x = K_t(Y_t, X_t), t[4] = x) : x = t[4];
  const A = i.open ? "Escape" : void 0,
    M = i.menuSize;
  let D;
  t[5] !== i.contentStyle || t[6] !== i.menuSize || t[7] !== u ? (D = Pn(ICl, OZe, xCl[i.menuSize], u !== void 0 ? ACl(u) : RCl, i.contentStyle), t[5] = i.contentStyle, t[6] = i.menuSize, t[7] = u, t[8] = D) : D = t[8];
  const L = i.menuSize,
    O = i.ariaLabel ?? (s === void 0 ? "Select an option" : void 0);
  let F;
  t[9] === Symbol.for("react.memo_cache_sentinel") ? (F = Pn(MCl), t[9] = F) : F = t[9];
  let H;
  t[10] !== n || t[11] !== s || t[12] !== O ? (H = X3(hMi, {
    children: X3(eks, {
      "aria-label": O,
      "aria-labelledby": s,
      ...F,
      children: n
    })
  }), t[10] = n, t[11] = s, t[12] = O, t[13] = H) : H = t[13];
  let B;
  t[14] !== i.menuSize || t[15] !== H ? (B = X3(LI, {
    menuSize: L,
    children: H
  }), t[14] = i.menuSize, t[15] = H, t[16] = B) : B = t[16];
  let G;
  t[17] !== i.menuSize || t[18] !== A || t[19] !== D || t[20] !== B ? (G = X3(QSs, {
    "data-block-global-shortcuts": A,
    "data-component": "select-popup",
    "data-size": M,
    ...D,
    children: B
  }), t[17] = i.menuSize, t[18] = A, t[19] = D, t[20] = B, t[21] = G) : G = t[21];
  let j;
  t[22] !== l.align || t[23] !== l.alignOffset || t[24] !== l.collisionAvoidance || t[25] !== l.positionMethod || t[26] !== l.side || t[27] !== l.sideOffset || t[28] !== G ? (j = X3(qSs, {
    align: f,
    alignItemWithTrigger: !1,
    alignOffset: v,
    collisionAvoidance: b,
    "data-component": "select-positioner",
    positionMethod: y,
    side: w,
    sideOffset: E,
    ...x,
    children: G
  }), t[22] = l.align, t[23] = l.alignOffset, t[24] = l.collisionAvoidance, t[25] = l.positionMethod, t[26] = l.side, t[27] = l.sideOffset, t[28] = G, t[29] = j) : j = t[29];
  let q;
  return t[30] !== c || t[31] !== h || t[32] !== j || t[33] !== g ? (q = H4t(OSs, {
    container: h,
    style: c,
    children: [g, j]
  }), t[30] = c, t[31] = h, t[32] = j, t[33] = g, t[34] = q) : q = t[34], q;
}
function tmf(e) {
  const t = cDi(44),
    {
      option: n
    } = e;
  ACs();
  const i = n.description !== void 0,
    r = Qpf(),
    s = `${r}-label`,
    o = `${r}-description`,
    a = i ? s : void 0,
    c = i ? o : void 0,
    l = n.disabled,
    u = typeof n.label == "string" ? n.label : void 0,
    h = n.value,
    p = i || void 0;
  let g;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (g = Pn(DCl), t[0] = g) : g = t[0];
  let f;
  t[1] !== i || t[2] !== n.leading ? (f = n.leading != null ? X3("span", {
    ...Pn(rMi, UCl, i && sMi),
    children: n.leading
  }) : null, t[1] = i, t[2] = n.leading, t[3] = f) : f = t[3];
  let v;
  t[4] !== i ? (v = Pn(PCl, i && OCl), t[4] = i, t[5] = v) : v = t[5];
  let b;
  t[6] !== n.labelMeta ? (b = Pn(n.labelMeta != null && NCl), t[6] = n.labelMeta, t[7] = b) : b = t[7];
  let y;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (y = Pn(LCl), t[8] = y) : y = t[8];
  let w;
  t[9] !== n.label ? (w = X3("span", {
    ...y,
    children: n.label
  }), t[9] = n.label, t[10] = w) : w = t[10];
  let E;
  t[11] !== n.labelMeta ? (E = n.labelMeta != null ? X3("span", {
    ...Pn(BCl),
    children: n.labelMeta
  }) : null, t[11] = n.labelMeta, t[12] = E) : E = t[12];
  let x;
  t[13] !== s || t[14] !== b || t[15] !== w || t[16] !== E ? (x = H4t(oks, {
    id: s,
    ...b,
    children: [w, E]
  }), t[13] = s, t[14] = b, t[15] = w, t[16] = E, t[17] = x) : x = t[17];
  let A;
  t[18] !== o || t[19] !== i || t[20] !== n.description ? (A = i ? X3("span", {
    id: o,
    "data-component": "select-item-description",
    ...Pn(FCl, zV.root),
    children: n.description
  }) : null, t[18] = o, t[19] = i, t[20] = n.description, t[21] = A) : A = t[21];
  let M;
  t[22] !== x || t[23] !== A || t[24] !== v ? (M = H4t("span", {
    ...v,
    children: [x, A]
  }), t[22] = x, t[23] = A, t[24] = v, t[25] = M) : M = t[25];
  let D;
  t[26] !== i || t[27] !== n.trailing ? (D = n.trailing != null ? H4t("span", {
    "data-component": "select-item-end",
    ...Pn(rMi, Iks, $Cl, i && sMi),
    children: [n.trailing, X3(XRi, {
      "data-component": "select-item-indicator",
      children: X3(ki, {
        color: "primary",
        name: "check",
        "aria-hidden": !0
      })
    })]
  }) : X3(XRi, {
    "data-component": "select-item-indicator",
    ...Pn(rMi, Iks, i && sMi),
    children: X3(ki, {
      color: "primary",
      name: "check",
      "aria-hidden": !0
    })
  }), t[26] = i, t[27] = n.trailing, t[28] = D) : D = t[28];
  let L;
  t[29] !== n.disabled || t[30] !== n.value || t[31] !== a || t[32] !== M || t[33] !== D || t[34] !== c || t[35] !== u || t[36] !== p || t[37] !== f ? (L = H4t(iks, {
    "aria-labelledby": a,
    "aria-describedby": c,
    disabled: l,
    label: u,
    value: h,
    "data-component": "select-item",
    "data-has-description": p,
    ...g,
    children: [f, M, D]
  }), t[29] = n.disabled, t[30] = n.value, t[31] = a, t[32] = M, t[33] = D, t[34] = c, t[35] = u, t[36] = p, t[37] = f, t[38] = L) : L = t[38];
  const O = L;
  if (n.tooltip == null) return O;
  let F;
  return t[39] !== O || t[40] !== n.tooltip || t[41] !== n.tooltipCloseDelay || t[42] !== n.tooltipOpenDelay ? (F = X3(U4t, {
    closeDelay: n.tooltipCloseDelay,
    content: n.tooltip,
    openDelay: n.tooltipOpenDelay,
    children: O
  }), t[39] = O, t[40] = n.tooltip, t[41] = n.tooltipCloseDelay, t[42] = n.tooltipOpenDelay, t[43] = F) : F = t[43], F;
}