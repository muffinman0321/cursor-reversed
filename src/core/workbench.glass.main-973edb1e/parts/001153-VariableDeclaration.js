var yWh,
  U_a,
  j_a,
  $_a,
  H_a,
  SWh,
  W_a,
  kWh,
  wWh,
  CWh,
  TWh,
  EWh,
  G_a = L({
    "DefaultCode.js"() {
      "use strict";

      E(), Za(), j6e(), A_a(), srt(), E$1(), uWh(), N$1(), j$1(), Zu(), yWh = {
        base: {
          kGuDYH: "ui-1wm8ruf",
          k63SB2: "ui-1lfj9qp",
          kLWn49: "ui-1ja60sm",
          kWkggS: "ui-1ua6jya",
          ktR8K2: "ui-1m21r4p",
          kKi2Bq: "ui-cj37ws",
          kMv6JI: "ui-13r5tfd",
          kLKAdn: "ui-uve7l6",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-1rgtt3y",
          kZCmMZ: "ui-1c1uobl",
          "--shiki-foreground": "ui-o9w7m5",
          "--shiki-background": "ui-17ewauw",
          "--shiki-token-constant": "ui-1vakzcb",
          "--shiki-token-string": "ui-105xmc4",
          "--shiki-token-comment": "ui-1nsav61",
          "--shiki-token-keyword": "ui-1jxofbz",
          "--shiki-token-parameter": "ui-947h55",
          "--shiki-token-function": "ui-ta7kcf",
          "--shiki-token-string-expression": "ui-1iagb1a",
          "--shiki-token-punctuation": "ui-ez8t0j",
          "--shiki-token-link": "ui-i2wo5x",
          "--shiki-token-tag": "ui-1iq2d2k",
          "--shiki-token-attribute": "ui-1qoclnz",
          "--shiki-token-property": "ui-k609h7",
          "--shiki-token-type": "ui-1rqnq8e",
          "--shiki-token-variable": "ui-19gwdp1",
          "--shiki-token-class": "ui-1yfyyyg",
          "--shiki-token-language-variable": "ui-1apie5d",
          "--shiki-token-constant-variable": "ui-dcvkk1",
          $$css: !0
        }
      }, U_a = {
        base: {
          k7Eaqz: "ui-1pshirs",
          ktR8K2: "ui-awy1a7",
          $$css: !0
        },
        wordWrap: {
          kzqmXN: "ui-h8yej3",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          $$css: !0
        }
      }, j_a = {
        base: {
          k1xSpc: "ui-78zum5",
          kAzted: "ui-10fesj9",
          $$css: !0
        },
        highlighted: {
          kWkggS: "ui-ri19xs",
          $$css: !0
        }
      }, $_a = {
        base: {
          k7Eaqz: "ui-1264ykn",
          k9WMMc: "ui-p4054r",
          kwRFfy: "ui-t1q3vd",
          kMwMTN: "ui-4b2ntj",
          kcqcaj: "ui-ss6m8b",
          kGuDYH: "ui-y5h43f",
          kfSwDN: "ui-87ps6o",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        highlighted: {
          kMwMTN: "ui-1wd3ewq",
          $$css: !0
        }
      }, H_a = {
        base: {
          kUk6DE: "ui-98rzlu",
          khDVqt: "ui-1sdyfia",
          kVQacm: "ui-b3r6kr",
          kg5iWk: "ui-lyipyv",
          kZCmMZ: "ui-1iw6539",
          kMwMTN: "ui-lgbajd",
          kwRFfy: "ui-1fg0g13",
          kVAEAm: "ui-1n2onr6",
          $$css: !0
        },
        wordWrap: {
          k7Eaqz: "ui-euugli",
          khDVqt: "ui-126k92a",
          kVQacm: "ui-1rea2x4",
          kHjlTd: "ui-j0a0fe",
          kg5iWk: "ui-brixnn",
          $$css: !0
        }
      }, SWh = {
        base: {
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-13vifvy",
          krVfgx: "ui-1ey2m1c",
          kzqmXN: "ui-1i1rx1s",
          kWkggS: "ui-1m4ooaa",
          kfzvcC: "ui-47corl",
          $$css: !0
        }
      }, W_a = [], kWh = {
        kind: "unsupported",
        reason: "worker-unavailable"
      }, wWh = () => {}, CWh = 8, TWh = 1e3, EWh = $$1(function (e) {
        const n = hWh(28),
          {
            tokens: i,
            lineNumber: r,
            showLineNumbers: s,
            isHighlighted: o,
            guides: a,
            tabSize: l,
            wordWrap: c
          } = e;
        let u;
        n[0] !== o ? (u = yn(fWh(o)), n[0] = o, n[1] = u) : u = n[1];
        const d = u;
        let h;
        n[2] !== o ? (h = yn(gWh(o)), n[2] = o, n[3] = h) : h = n[3];
        const p = h;
        let f;
        n[4] !== c ? (f = yr({
          rootClass: "ui-default-code__line-content",
          stylexStyles: vWh(c)
        }), n[4] = c, n[5] = f) : f = n[5];
        const g = f;
        let _;
        n[6] === Symbol.for("react.memo_cache_sentinel") ? (_ = yn(_Wh()), n[6] = _) : _ = n[6];
        const b = _,
          y = d.className,
          S = d.style;
        let k;
        n[7] !== r || n[8] !== p || n[9] !== s ? (k = s && l$t("span", {
          className: p.className,
          style: p.style,
          children: r
        }), n[7] = r, n[8] = p, n[9] = s, n[10] = k) : k = n[10];
        const w = g.className,
          T = g.style;
        let I;
        if (n[11] !== a || n[12] !== l) {
          let N;
          n[14] !== l ? (N = O => l$t("span", {
            className: b.className,
            style: {
              ...b.style,
              left: `${O * l}ch`
            },
            "aria-hidden": "true"
          }, O), n[14] = l, n[15] = N) : N = n[15], I = a.map(N), n[11] = a, n[12] = l, n[13] = I;
        } else I = n[13];
        let A;
        n[16] !== i ? (A = i.map(Y$1), n[16] = i, n[17] = A) : A = n[17];
        let P;
        n[18] !== g.className || n[19] !== g.style || n[20] !== I || n[21] !== A ? (P = L_a("div", {
          className: w,
          style: T,
          children: [I, A]
        }), n[18] = g.className, n[19] = g.style, n[20] = I, n[21] = A, n[22] = P) : P = n[22];
        let M;
        return n[23] !== d.className || n[24] !== d.style || n[25] !== P || n[26] !== k ? (M = L_a("div", {
          className: y,
          style: S,
          children: [k, P]
        }), n[23] = d.className, n[24] = d.style, n[25] = P, n[26] = k, n[27] = M) : M = n[27], M;
      });
    }
  });
import { jsxs as vfi, jsx as qW, Fragment as X$1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as IWh } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as Q$1, useContext as Z$1, useRef as xWh, useState as J$1, useEffect as eH1, Suspense as tH1 } from "./react-runtime/react/esm-index-production.js";
async function nH1() {
  await Y_a.preload();
}
function iH1(t) {
  const e = IWh(32),
    {
      code: n,
      className: i,
      showLineNumbers: r,
      startLine: s,
      style: o,
      tokens: a,
      wordWrap: l
    } = t,
    c = r === void 0 ? !1 : r,
    u = s === void 0 ? 1 : s,
    d = l === void 0 ? !1 : l,
    p = Z$1(X_a) === "markdown-flow";
  let f;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    0: {
      className: "ui-1wm8ruf ui-1lfj9qp ui-1ja60sm ui-13r5tfd ui-o9w7m5 ui-lgbajd"
    },
    1: {
      className: "ui-1wm8ruf ui-1lfj9qp ui-1ja60sm ui-13r5tfd ui-o9w7m5 ui-lgbajd ui-uve7l6 ui-1xpa7k ui-1rgtt3y ui-1uhho1l"
    }
  }, e[0] = f) : f = e[0];
  const g = f[(!p || a !== void 0) << 0];
  let _;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    0: {
      className: "ui-1ghz6dp ui-1heor9g ui-jb2p0i ui-1qlqyl8 ui-15bjb6t ui-1sdyfia ui-16b7oty ui-wp9v23"
    },
    2: {
      className: "ui-1ghz6dp ui-1heor9g ui-jb2p0i ui-1qlqyl8 ui-15bjb6t ui-1sdyfia ui-1q57ora ui-33uob6 ui-saxbkt ui-79ra4s ui-1043rbw ui-i07v4r ui-w2csxc"
    },
    1: {
      className: "ui-1ghz6dp ui-1heor9g ui-jb2p0i ui-1qlqyl8 ui-15bjb6t ui-16b7oty ui-wp9v23 ui-126k92a ui-j0a0fe"
    },
    3: {
      className: "ui-1ghz6dp ui-1heor9g ui-jb2p0i ui-1qlqyl8 ui-15bjb6t ui-1q57ora ui-33uob6 ui-saxbkt ui-79ra4s ui-1043rbw ui-i07v4r ui-w2csxc ui-126k92a ui-j0a0fe"
    }
  }, e[1] = _) : _ = e[1];
  const b = _[!!p << 1 | !!d << 0],
    y = `ui-default-code${i ? ` ${i}` : ""}${g.className ? ` ${g.className}` : ""}`;
  let S;
  e[2] !== g.style || e[3] !== o ? (S = {
    ...g.style,
    ...o
  }, e[2] = g.style, e[3] = o, e[4] = S) : S = e[4];
  const k = S;
  if (a !== void 0) {
    let I;
    e[5] === Symbol.for("react.memo_cache_sentinel") ? (I = {
      className: "ui-13r5tfd"
    }, e[5] = I) : I = e[5];
    const A = I;
    let P;
    e[6] === Symbol.for("react.memo_cache_sentinel") ? (P = {
      className: "ui-78zum5 ui-10fesj9"
    }, e[6] = P) : P = e[6];
    const M = P;
    let N;
    e[7] === Symbol.for("react.memo_cache_sentinel") ? (N = {
      className: "ui-1264ykn ui-1jkygx ui-4b2ntj ui-y5h43f ui-1hr2gdg ui-87ps6o ui-2lah0s"
    }, e[7] = N) : N = e[7];
    const O = N;
    let U;
    e[8] === Symbol.for("react.memo_cache_sentinel") ? (U = {
      0: {
        className: "ui-1iyjqo2 ui-16b7oty ui-o7x2bt ui-1sdyfia"
      },
      1: {
        className: "ui-1iyjqo2 ui-16b7oty ui-o7x2bt ui-euugli ui-126k92a ui-j0a0fe"
      }
    }, e[8] = U) : U = e[8];
    const j = U[!!d << 0],
      $ = A.className,
      H = A.style;
    let W;
    if (e[9] !== c || e[10] !== u || e[11] !== j || e[12] !== a) {
      let G;
      e[14] !== c || e[15] !== u || e[16] !== j ? (G = (Y, Q) => vfi("div", {
        className: `ui-default-code__line ${M.className}`,
        style: M.style,
        children: [c ? qW("span", {
          className: O.className,
          style: O.style,
          children: u + Q
        }) : null, qW("div", {
          className: `ui-default-code__line-content ${j.className}`,
          style: j.style,
          children: Y.map(rH1)
        })]
      }, u + Q), e[14] = c, e[15] = u, e[16] = j, e[17] = G) : G = e[17], W = a.map(G), e[9] = c, e[10] = u, e[11] = j, e[12] = a, e[13] = W;
    } else W = e[13];
    let z;
    e[18] !== W ? (z = qW("div", {
      className: $,
      style: H,
      children: W
    }), e[18] = W, e[19] = z) : z = e[19];
    let K;
    return e[20] !== y || e[21] !== k || e[22] !== z ? (K = qW("div", {
      className: y,
      style: k,
      children: z
    }), e[20] = y, e[21] = k, e[22] = z, e[23] = K) : K = e[23], K;
  }
  let w;
  e[24] !== n || e[25] !== b.className || e[26] !== b.style ? (w = qW("pre", {
    className: b.className,
    style: b.style,
    children: n
  }), e[24] = n, e[25] = b.className, e[26] = b.style, e[27] = w) : w = e[27];
  let T;
  return e[28] !== y || e[29] !== k || e[30] !== w ? (T = qW("div", {
    className: y,
    style: k,
    children: w
  }), e[28] = y, e[29] = k, e[30] = w, e[31] = T) : T = e[31], T;
}
function rH1(t) {
  return qW("span", {
    className: t.className,
    style: {
      color: t.color,
      ...x5r(t.fontStyle)
    },
    children: t.content
  }, t.col);
}
function AWh() {
  return QFr.horizontal;
}
function q_a() {
  return [{
    "ui--default-marker": "ui--default-marker",
    $$css: !0
  }, PWh.base];
}
function sH1(t) {
  return [Q_a.base, t ? Q_a.clickable : null];
}
function oH1() {
  return [LW.root, DWh.base];
}
function aH1() {
  return [j8.root, NWh.base];
}
function z_a() {
  return LWh.base;
}
function V_a() {
  return OWh.base;
}
function K_a(t) {
  return [ZFr.base, t ? ZFr.copied : null];
}
function XFr() {
  return ZFr.plate;
}
function lH1(t) {
  const e = t.lastIndexOf(".");
  return e === -1 ? "" : t.slice(e + 1);
}
function cH1(t) {
  const e = Math.max(t.lastIndexOf("/"), t.lastIndexOf("\\"));
  return e === -1 ? t : t.slice(e + 1);
}
function Pkt(t) {
  const e = IWh(121);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I;
  e[0] !== t ? ({
    children: n,
    className: i,
    filePath: o,
    startLine: p,
    endLine: s,
    onHeaderClick: a,
    onHeaderContextMenu: l,
    copyText: r,
    copyButtonSize: _,
    showLineNumbers: b,
    showIndentGuides: y,
    scrollable: S,
    scrollMaxHeight: h,
    tokens: T,
    streaming: f,
    tokenization: w,
    scheduleWarmup: d,
    scheduleApply: u,
    wordWrap: k,
    viewport: I,
    style: g,
    ...c
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _, e[16] = b, e[17] = y, e[18] = S, e[19] = k, e[20] = w, e[21] = T, e[22] = I) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15], b = e[16], y = e[17], S = e[18], k = e[19], w = e[20], T = e[21], I = e[22]);
  const A = _ === void 0 ? "sm" : _,
    P = b === void 0 ? !1 : b,
    M = y === void 0 ? !0 : y,
    N = S === void 0 ? !0 : S,
    O = k === void 0 ? !1 : k,
    U = AWe(),
    j = xWh(null),
    [$, H] = J$1(!1),
    W = xWh(void 0);
  let z, K;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (z = () => () => clearTimeout(W.current), K = [], e[23] = z, e[24] = K) : (z = e[23], K = e[24]), eH1(z, K);
  let G = "text";
  if (i) {
    let Et;
    if (e[25] !== i) {
      let Gt;
      e[27] === Symbol.for("react.memo_cache_sentinel") ? (Gt = /language-(\S+)/, e[27] = Gt) : Gt = e[27], Et = i.match(Gt), e[25] = i, e[26] = Et;
    } else Et = e[26];
    const Tt = Et;
    Tt && (G = Tt[1]);
  }
  if (o && G === "text") {
    let Et;
    e[28] !== o ? (Et = lH1(o), e[28] = o, e[29] = Et) : Et = e[29];
    const Tt = Et;
    Tt && (G = Tt);
  }
  let Y, Q;
  e[30] !== n ? (Y = typeof n == "string" ? n.replace(/\n$/, "") : "", Q = Y ? Y.split(`
`).length : 0, e[30] = n, e[31] = Y, e[32] = Q) : (Y = e[31], Q = e[32]);
  const ee = `calc(${Q} * ${cia["--cursor-line-height-base"]} + 2 * ${pyn["--cursor-spacing-1-5"]})`,
    te = h !== void 0;
  let ie;
  e[33] !== Y || e[34] !== r ? (ie = () => {
    clearTimeout(W.current), H(!0), r?.(Y), W.current = setTimeout(() => H(!1), 2e3);
  }, e[33] = Y, e[34] = r, e[35] = ie) : ie = e[35];
  const re = ie;
  let se;
  e[36] !== a ? (se = () => {
    a && a();
  }, e[36] = a, e[37] = se) : se = e[37];
  const oe = se,
    le = !!o,
    ce = le || te ? void 0 : ee,
    ae = te ? void 0 : ee,
    de = p !== void 0 && s !== void 0 && p > 0 && s > 0,
    ue = le && !!a;
  let pe;
  e[38] !== o ? (pe = o ? cH1(o) : "", e[38] = o, e[39] = pe) : pe = e[39];
  const me = pe;
  if (!Y) {
    let Et;
    return e[40] !== n || e[41] !== i ? (Et = qW("code", {
      className: i,
      children: n
    }), e[40] = n, e[41] = i, e[42] = Et) : Et = e[42], Et;
  }
  let fe;
  e[43] !== ce || e[44] !== g ? (fe = yr({
    rootClass: "ui-code-block",
    stylexStyles: q_a(),
    style: {
      minHeight: ce,
      ...g
    }
  }), e[43] = ce, e[44] = g, e[45] = fe) : fe = e[45];
  const be = fe;
  let ge;
  e[46] !== ue ? (ge = yr({
    rootClass: "ui-code-block-header",
    stylexStyles: sH1(ue)
  }), e[46] = ue, e[47] = ge) : ge = e[47];
  const _e = ge;
  let Ee;
  e[48] === Symbol.for("react.memo_cache_sentinel") ? (Ee = yn(oH1()), e[48] = Ee) : Ee = e[48];
  const ye = Ee;
  let Te;
  e[49] === Symbol.for("react.memo_cache_sentinel") ? (Te = yn(aH1()), e[49] = Te) : Te = e[49];
  const Ce = Te;
  let De;
  e[50] !== ae ? (De = yr({
    rootClass: "ui-code-block-content",
    stylexStyles: z_a(),
    style: {
      minHeight: ae
    }
  }), e[50] = ae, e[51] = De) : De = e[51];
  const Re = De;
  let Me;
  e[52] === Symbol.for("react.memo_cache_sentinel") ? (Me = yr({
    rootClass: "ui-code-block-copy-overlay",
    stylexStyles: V_a()
  }), e[52] = Me) : Me = e[52];
  const Fe = Me;
  let we;
  e[53] !== $ ? (we = yr({
    rootClass: "ui-code-block-copy",
    stylexStyles: K_a($)
  }), e[53] = $, e[54] = we) : we = e[54];
  const $e = we;
  let Le;
  e[55] !== U || e[56] !== me ? (Le = U === "seti" ? qW(I4, {
    name: me,
    size: "sm"
  }) : qW("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1pwdyn5 ui-1vatr1o ui-2lah0s",
    children: qW(I4, {
      name: me,
      size: "sm"
    })
  }), e[55] = U, e[56] = me, e[57] = Le) : Le = e[57];
  let qe;
  e[58] !== me || e[59] !== ye.className || e[60] !== ye.style ? (qe = qW("span", {
    className: ye.className,
    style: ye.style,
    children: me
  }), e[58] = me, e[59] = ye.className, e[60] = ye.style, e[61] = qe) : qe = e[61];
  let Ue;
  e[62] !== s || e[63] !== de || e[64] !== Ce || e[65] !== p ? (Ue = de && vfi("span", {
    className: Ce.className,
    style: Ce.style,
    children: ["Ln ", p, "\u2013", s]
  }), e[62] = s, e[63] = de, e[64] = Ce, e[65] = p, e[66] = Ue) : Ue = e[66];
  let Pe;
  e[67] !== Le || e[68] !== qe || e[69] !== Ue ? (Pe = vfi(X$1, {
    children: [Le, qe, Ue]
  }), e[67] = Le, e[68] = qe, e[69] = Ue, e[70] = Pe) : Pe = e[70];
  const Oe = Pe;
  let Je;
  e[71] !== $ || e[72] !== $e || e[73] !== A || e[74] !== Fe || e[75] !== r || e[76] !== re ? (Je = r ? qW("div", {
    className: Fe.className,
    style: Fe.style,
    children: qW("div", {
      className: $e.className,
      "data-copied": $ || void 0,
      style: $e.style,
      children: qW(s2e, {
        "aria-label": $ ? "Copied" : "Copy code",
        tone: $ ? "success" : void 0,
        icon: "copy",
        onPressedChange: Et => {
          Et && re();
        },
        pressed: $,
        pressedIcon: "check",
        rootStyle: XFr(),
        size: A,
        variant: "outline"
      })
    })
  }) : null, e[71] = $, e[72] = $e, e[73] = A, e[74] = Fe, e[75] = r, e[76] = re, e[77] = Je) : Je = e[77];
  const it = Je;
  let rt;
  e[78] !== Oe || e[79] !== oe || e[80] !== le || e[81] !== _e || e[82] !== ue || e[83] !== l ? (rt = le ? ue ? qW("button", {
    type: "button",
    className: _e.className,
    style: _e.style,
    "data-clickable": !0,
    onClick: oe,
    onContextMenu: l,
    children: Oe
  }) : qW("div", {
    className: _e.className,
    style: _e.style,
    onContextMenu: l,
    children: Oe
  }) : null, e[78] = Oe, e[79] = oe, e[80] = le, e[81] = _e, e[82] = ue, e[83] = l, e[84] = rt) : rt = e[84];
  const Ke = rt,
    nt = G,
    ze = p ?? 1;
  let ct;
  e[85] !== u || e[86] !== d || e[87] !== f || e[88] !== w ? (ct = V41(w, f, d, u), e[85] = u, e[86] = d, e[87] = f, e[88] = w, e[89] = ct) : ct = e[89];
  const ht = O ? BWh : FWh;
  let xe;
  e[90] !== Y || e[91] !== G || e[92] !== M || e[93] !== P || e[94] !== ze || e[95] !== ct || e[96] !== ht || e[97] !== T || e[98] !== I || e[99] !== O ? (xe = {
    code: Y,
    language: nt,
    startLine: ze,
    showLineNumbers: P,
    showIndentGuides: M,
    tokens: T,
    ...ct,
    className: "ui-code-block-default-code",
    style: ht,
    wordWrap: O,
    viewport: I
  }, e[90] = Y, e[91] = G, e[92] = M, e[93] = P, e[94] = ze, e[95] = ct, e[96] = ht, e[97] = T, e[98] = I, e[99] = O, e[100] = xe) : xe = e[100];
  const lt = xe;
  let He;
  e[101] !== lt ? (He = qW(tH1, {
    fallback: qW(iH1, {
      ...lt
    }),
    children: qW(RWh, {
      ...lt
    })
  }), e[101] = lt, e[102] = He) : He = e[102];
  const Ne = He,
    tt = O ? "vertical" : te ? "both" : "horizontal",
    ot = N && (!O || te);
  let gt;
  e[103] !== Ne || e[104] !== tt || e[105] !== h || e[106] !== ot || e[107] !== O ? (gt = ot ? qW(Uf, {
    direction: tt,
    scrollbarVisibility: "hover",
    maxHeight: h,
    contentStyle: O ? QFr.wordWrap : tt === "horizontal" ? QFr.horizontal : void 0,
    children: Ne
  }) : Ne, e[103] = Ne, e[104] = tt, e[105] = h, e[106] = ot, e[107] = O, e[108] = gt) : gt = e[108];
  const pt = gt,
    mt = le || void 0;
  let bt;
  e[109] !== pt || e[110] !== Re.className || e[111] !== Re.style || e[112] !== it ? (bt = vfi("div", {
    className: Re.className,
    style: Re.style,
    children: [it, pt]
  }), e[109] = pt, e[110] = Re.className, e[111] = Re.style, e[112] = it, e[113] = bt) : bt = e[113];
  let It;
  return e[114] !== Ke || e[115] !== c || e[116] !== be.className || e[117] !== be.style || e[118] !== mt || e[119] !== bt ? (It = vfi("div", {
    ref: j,
    className: be.className,
    "data-has-header": mt,
    style: be.style,
    ...c,
    children: [Ke, bt]
  }), e[114] = Ke, e[115] = c, e[116] = be.className, e[117] = be.style, e[118] = mt, e[119] = bt, e[120] = It) : It = e[120], It;
}
var Y_a,
  RWh,
  PWh,
  X_a,
  MWh,
  Q_a,
  DWh,
  NWh,
  LWh,
  QFr,
  OWh,
  ZFr,
  FWh,
  BWh,
  _fi = L({
    "CodeBlock.js"() {
      "use strict";

      E(), Za(), $8(), j6e(), srt(), GFh(), qjt(), K41(), RSn(), Zu(), ort(), y2(), Y_a = $Fh(() => Promise.resolve().then(() => (G_a(), N_a)), t => t.DefaultCode), RWh = Y_a.Component, PWh = {
        base: {
          kVAEAm: "ui-1n2onr6",
          keoZOQ: "ui-1j66ri5 ui-14l7nz5",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-t4zf8z ui-zboxd6",
          koQZXg: "ui-j3b58b",
          kIxVMA: "ui-1dcy8l4",
          ksF3WI: "ui-1upd4za",
          kqGeR4: "ui-3n1r3t",
          kYm2EN: "ui-1d76mj",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-u6elxy",
          kWqL5O: "ui-s1s249",
          kSWEuD: "ui-32b0ac",
          k26BEO: "ui-r3jcmw",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-8daab9",
          kZ1KPB: "ui-e0pwq",
          k4WBpm: "ui-19ypqd9",
          kaZRDh: "ui-18ajz7i",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kWkggS: "ui-1ua6jya",
          $$css: !0
        }
      }, X_a = Q$1("plain"), MWh = X_a.Provider, Q_a = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-pkkfsy",
          kLKAdn: "ui-uve7l6",
          kpe85a: "ui-1jwyyqy",
          kGO01o: "ui-1rgtt3y",
          kE3dHu: "ui-437fdo",
          kWkggS: "ui-1ua6jya ui-1iuyybk",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-17fyfba",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          kzqmXN: "ui-h8yej3",
          k9WMMc: "ui-dpxx8g",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          kKX8nH: "ui-1t35e8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          kMwMTN: "ui-1heor9g",
          kB7OPa: "ui-9f619",
          k7Eaqz: "ui-euugli",
          k1ekBW: "ui-15406qy",
          kIyJzY: "ui-1g2r6go",
          kAMwcw: "ui-z4gly6",
          kMeerF: "ui-1k57tk5 ui-1l9t207 ui-1x65lqo",
          k3XXqK: "ui-1t137rt ui-hlp2gg ui-i5y0ii",
          $$css: !0
        },
        clickable: {
          kkrTdU: "ui-1ypdohk",
          $$css: !0
        }
      }, DWh = {
        base: {
          kMwMTN: "ui-19aaqeu",
          khDVqt: "ui-uxw1ft",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          $$css: !0
        }
      }, NWh = {
        base: {
          kMwMTN: "ui-4b2ntj",
          khDVqt: "ui-uxw1ft",
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, LWh = {
        base: {
          kVAEAm: "ui-1n2onr6",
          $$css: !0
        }
      }, QFr = {
        wordWrap: {
          kzqmXN: "ui-h8yej3",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          $$css: !0
        },
        horizontal: {
          kzqmXN: "ui-ezivpi",
          k7Eaqz: "ui-gqtt45",
          ks0D6T: "ui-1x1rfll",
          $$css: !0
        }
      }, OWh = {
        base: {
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-8hg36d",
          kCIrl2: "ui-7zl9wm",
          kY2c9j: "ui-1n327nk",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kSiTet: "ui-g01cxk ui-87vcqg ui-1euntei ui-1npyufz",
          $$css: !0
        }
      }, ZFr = {
        base: {
          k1xSpc: "ui-78zum5",
          $$css: !0
        },
        copied: {
          kMwMTN: "ui-1w5rjie",
          $$css: !0
        },
        plate: {
          kWkggS: "ui-1ua6jya",
          $$css: !0
        }
      }, FWh = {
        backgroundColor: "transparent",
        minHeight: 0,
        width: "max-content",
        minWidth: "100%"
      }, BWh = {
        backgroundColor: "transparent",
        minHeight: 0,
        width: "100%",
        minWidth: 0
      };
    }
  });
function mrt(t) {
  const e = t.trim();
  if (e === "") return;
  const n = parseInt(e, 10);
  if (!Number.isNaN(n) && n.toString() === e && Number.isSafeInteger(n)) return n;
}
function JFr(t) {
  const e = t.lastIndexOf(".");
  return e === -1 ? "" : t.slice(e + 1);
}
function u$t(t, e) {
  const n = t.indexOf("!");
  if (n === -1) return {
    value: t,
    clickable: e
  };
  const i = t.slice(n + 1);
  return {
    value: t.slice(0, n),
    clickable: i === "citation" ? !0 : e
  };
}
function uH1(t) {
  const [e, n, i, r] = t.map(c => c.trim()),
    s = mrt(n),
    o = mrt(i);
  if (s === void 0 || o === void 0) return null;
  const {
    value: a,
    clickable: l
  } = u$t(r, !0);
  return {
    language: e,
    filePath: a,
    startLine: s,
    endLine: o,
    clickable: l
  };
}
function dH1(t) {
  const [e, n, i] = t.map(o => o.trim()),
    r = mrt(e),
    s = mrt(n);
  if (r !== void 0 && s !== void 0) {
    const {
      value: o,
      clickable: a
    } = u$t(i, !0);
    return {
      language: JFr(o),
      filePath: o,
      startLine: r,
      endLine: s,
      clickable: a
    };
  }
  if (n.includes("-")) {
    const o = n.split("-");
    if (o.length === 2) {
      const a = mrt(o[0]),
        l = mrt(o[1]);
      if (a !== void 0 && l !== void 0) {
        const {
          value: c,
          clickable: u
        } = u$t(i, !0);
        return {
          language: e,
          filePath: c,
          startLine: a,
          endLine: l,
          clickable: u
        };
      }
    }
  }
  return null;
}
function hH1(t) {
  const [e, n] = t.map(o => o.trim());
  if (e.includes("-")) {
    const o = e.split("-");
    if (o.length === 2) {
      const a = mrt(o[0]),
        l = mrt(o[1]);
      if (a !== void 0 && l !== void 0) {
        const {
          value: c,
          clickable: u
        } = u$t(n, !0);
        return {
          language: JFr(c),
          filePath: c,
          startLine: a,
          endLine: l,
          clickable: u
        };
      }
    }
  }
  const i = mrt(e);
  if (i !== void 0) {
    const {
      value: o,
      clickable: a
    } = u$t(n, !0);
    return {
      language: JFr(o),
      filePath: o,
      startLine: i,
      endLine: i,
      clickable: a
    };
  }
  const {
    value: r,
    clickable: s
  } = u$t(n, !1);
  return {
    language: e,
    filePath: r,
    clickable: s
  };
}
function pH1(t) {
  const e = t.split(":");
  let n = null;
  return e.length === 4 ? n = uH1(e) : e.length === 3 ? n = dH1(e) : e.length === 2 && (n = hH1(e)), n ? {
    language: n.language,
    filePath: n.filePath,
    startLine: n.startLine,
    endLine: n.endLine,
    clickable: n.clickable
  } : null;
}
function mH1(t) {
  const {
    value: e,
    clickable: n
  } = u$t(t, !1);
  return e.includes(".") ? {
    language: JFr(e),
    filePath: e,
    startLine: void 0,
    endLine: void 0,
    clickable: n
  } : {
    language: e,
    filePath: void 0,
    startLine: void 0,
    endLine: void 0,
    clickable: n
  };
}
function Z_a(t) {
  const e = t ?? "";
  if (e.includes(":")) {
    const n = pH1(e);
    return n || {
      language: e,
      filePath: void 0,
      startLine: void 0,
      endLine: void 0,
      clickable: !1
    };
  }
  return mH1(e);
}
var J_a = L({
  "parse-fence-header.js"() {
    "use strict";

    E();
  }
});
import { jsx as fH1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as gH1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as vH1, useContext as UWh } from "./react-runtime/react/esm-index-production.js";
function e4r(t) {
  return {
    button: t.button,
    altKey: t.altKey,
    ctrlKey: t.ctrlKey,
    metaKey: t.metaKey
  };
}
function _H1(t) {
  const e = gH1(3),
    {
      navigate: n,
      children: i
    } = t,
    r = UWh(t4r),
    s = n ?? r;
  let o;
  return e[0] !== i || e[1] !== s ? (o = fH1(t4r.Provider, {
    value: s,
    children: i
  }), e[0] = i, e[1] = s, e[2] = o) : o = e[2], o;
}
function jWh() {
  return UWh(t4r);
}
var t4r,
  n4r = L({
    "LinkNavigationContext.js"() {
      "use strict";

      E(), t4r = vH1(void 0);
    }
  });
function $Wh(t) {
  return t ? "Completed task" : "Incomplete task";
}
var HWh = L({
  "taskCheckboxAccessibility.js"() {
    "use strict";

    E();
  }
});
function eba(t) {
  return t.trim();
}
function bH1(t) {
  const e = QWh.exec(t);
  if (e) return t.slice(0, e.index);
  const n = ZWh.exec(t);
  return n ? t.slice(0, n.index) : t;
}
function yH1(t) {
  return t.startsWith("git@") ? `https://${t.slice(4).replace(":", "/")}` : t.startsWith("ssh://git@") ? `https://${t.slice(10)}` : t;
}
function SH1(t) {
  const e = yH1(t);
  if (!XWh.test(e)) return !1;
  try {
    const n = new URL(e),
      i = n.protocol.toLowerCase();
    return e.includes("://") ? n.hostname.length > 0 || i === "file:" : JWh.has(i);
  } catch {
    return !1;
  }
}
function kH1(t) {
  return qWh.test(t) ? !0 : zWh.test(t) || GWh.test(t) ? !KWh.test(t) : !1;
}
function wH1(t) {
  const e = eba(t);
  return !YWh.test(e) || eGh.has(e) ? !1 : /[A-Z]/.test(e) || e.includes("_") || /\d/.test(e);
}
function i4r(t) {
  const e = eba(t);
  if (!e || SH1(e)) return !1;
  const n = bH1(e);
  return n ? WWh.test(n) || kH1(n) ? !0 : VWh.test(n) : !1;
}
function CH1(t) {
  const e = eba(t);
  if (!i4r(e)) return null;
  const n = e,
    i = Math.max(n.lastIndexOf("/"), n.lastIndexOf("\\"));
  return i < 0 ? {
    prefix: "",
    filename: n
  } : i >= n.length - 1 ? {
    prefix: n,
    filename: ""
  } : {
    prefix: n.slice(0, i + 1),
    filename: n.slice(i + 1)
  };
}
var WWh,
  GWh,
  qWh,
  zWh,
  VWh,
  KWh,
  YWh,
  XWh,
  QWh,
  ZWh,
  JWh,
  eGh,
  TH1 = L({
    "inlineCodeHeuristics.js"() {
      "use strict";

      E(), WWh = /^(?:\.{1,2}\/|~\/|\/|[A-Za-z]:\\)/, GWh = /^[A-Za-z0-9._-]+\/[A-Za-z0-9._/-]+$/, qWh = /^(?:refs\/(?:heads|tags|remotes)\/|(?:origin|upstream)\/)[A-Za-z0-9._/-]+$/, zWh = /^[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+(?:\.git)?$/, VWh = /^(?!\d+(?:\.\d+)+$)(?:\.[A-Za-z0-9_-]+|[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)+)$/, KWh = /[()[\]{}=;:+*%<>]/, YWh = /^[$_a-z][$_A-Za-z0-9]*$/, XWh = /^[a-zA-Z][a-zA-Z0-9+.-]*:/, QWh = /#L?(\d+)(?:\s*-\s*L?(\d+))?$/i, ZWh = /:(\d+)(?:\s*-\s*(\d+))?$/, JWh = new Set(["mailto:", "tel:", "sms:", "data:", "javascript:", "vbscript:", "command:"]), eGh = new Set(["true", "false", "null", "undefined", "none", "void", "this", "super", "self", "const", "let", "var", "if", "else", "for", "while", "return", "try", "catch", "throw", "import", "export", "class", "function", "new", "await", "async"]);
    }
  });
function EH1(t, e = !1) {
  return [iba.base, t === "sm" ? iba.sizeSm : null, e ? s4r.block : null];
}
function IH1(t, e, n, i = "md") {
  return [w5e.base, qH1(t), i === "sm" && !e ? w5e.sizeSm : null, e ? w5e.normalized : null, e && n === "sectioned" ? w5e.normalizedSectioned : null];
}
function xH1(t) {
  const {
    flush: e,
    singleLine: n,
    normalized: i,
    normalizedHeadingSpacing: r
  } = t;
  return [bfi.base, e ? null : bfi.contentAware, e ? bfi.flush : null, n ? s4r.block : null, i && r === "sectioned" && !e ? bfi.sectionLabel : null];
}
function AH1(t) {
  return [NWe.base, t.ordered ? NWe.ordered : t.depth === 0 ? NWe.bullet : t.depth === 1 ? NWe.bulletNested : NWe.bulletDeep, t.ordered && t.markerDigits > 2 && !t.leadsItem ? NWe.orderedWideGutter(`calc(${t.markerDigits}ch + 1em)`) : null, t.task ? NWe.task : null, t.normalized ? NWe.normalized : null, t.leadsItem ? NWe.leadsItem : null];
}
function RH1(t) {
  return [aGh, rba.base, t.task ? rba.task : null];
}
function PH1(t) {
  return [sba.root, t === "sm" ? sba.capMidCorrected : null];
}
function MH1(t) {
  return t === "primary" ? aba.primary : aba.link;
}
function tba(t, e = !1) {
  return [lGh.base, oba.base, MH1(t), e ? s4r.inlineChip : null];
}
function tGh() {
  return cGh.slot;
}
function DH1() {
  return uGh.slot;
}
function nba(t) {
  return [lba.base, t ? oba.base : null, t ? lba.clickable : null];
}
function NH1(t) {
  return [cba.base, t ? cba.normalized : null];
}
function LH1() {
  return dGh.root;
}
function nGh() {
  return hGh.root;
}
function iGh() {
  return pGh.root;
}
function rGh() {
  return fGh.root;
}
function sGh() {
  return mGh.root;
}
function r4r(t) {
  return [uba.base, t ? uba.header : null];
}
function oGh() {
  return gGh.root;
}
function OH1() {
  return vGh.root;
}
function FH1() {
  return [yfi.base, yfi.superscript];
}
function BH1() {
  return [yfi.base, yfi.subscript];
}
function UH1(t) {
  const e = t?.split(/\s+/).includes("md-local-image") ?? !1,
    n = t?.split(/\s+/).includes("md-local-image-placeholder") ?? !1;
  return [o4r.base, e ? o4r.local : null, n ? o4r.localPlaceholder : null];
}
function jH1() {
  return dba.root;
}
function $H1() {
  return dba.label;
}
function HH1() {
  return _Gh.root;
}
function WH1() {
  return bGh.root;
}
function GH1() {
  return yGh.cite;
}
function qH1(t) {
  switch (t) {
    case 1:
      return w5e.level1;
    case 2:
      return w5e.level2;
    case 3:
      return w5e.level3;
    case 4:
      return w5e.level4;
    case 5:
      return w5e.level5;
    case 6:
      return w5e.level6;
  }
}