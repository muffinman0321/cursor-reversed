var Z8l,
  Kxs,
  Yxs,
  Xxs,
  Zxs,
  Q8l,
  Qxs,
  J8l,
  e7l,
  t7l,
  n7l,
  i7l,
  r7l = W({
    "DefaultCode.js"() {
      "use strict";

      I(), Ac(), R6e(), Uxs(), Cbt(), BRf(), H8l(), qRf(), QRf(), yh(), Z8l = {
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
      }, Kxs = {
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
      }, Yxs = {
        base: {
          k1xSpc: "ui-78zum5",
          kAzted: "ui-10fesj9",
          $$css: !0
        },
        highlighted: {
          kWkggS: "ui-ri19xs",
          $$css: !0
        }
      }, Xxs = {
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
      }, Zxs = {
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
      }, Q8l = {
        base: {
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-13vifvy",
          krVfgx: "ui-1ey2m1c",
          kzqmXN: "ui-1i1rx1s",
          kWkggS: "ui-1m4ooaa",
          kfzvcC: "ui-47corl",
          $$css: !0
        }
      }, Qxs = [], J8l = {
        kind: "unsupported",
        reason: "worker-unavailable"
      }, e7l = () => {}, t7l = 8, n7l = 1e3, i7l = JRf(function (t) {
        const n = G8l(28),
          {
            tokens: i,
            lineNumber: r,
            showLineNumbers: s,
            isHighlighted: o,
            guides: a,
            tabSize: c,
            wordWrap: l
          } = t;
        let u;
        n[0] !== o ? (u = Pn(q8l(o)), n[0] = o, n[1] = u) : u = n[1];
        const h = u;
        let p;
        n[2] !== o ? (p = Pn(z8l(o)), n[2] = o, n[3] = p) : p = n[3];
        const g = p;
        let f;
        n[4] !== l ? (f = qr({
          rootClass: "ui-default-code__line-content",
          stylexStyles: K8l(l)
        }), n[4] = l, n[5] = f) : f = n[5];
        const v = f;
        let b;
        n[6] === Symbol.for("react.memo_cache_sentinel") ? (b = Pn(Y8l()), n[6] = b) : b = n[6];
        const y = b,
          w = h.className,
          E = h.style;
        let x;
        n[7] !== r || n[8] !== g || n[9] !== s ? (x = s && Nbt("span", {
          className: g.className,
          style: g.style,
          children: r
        }), n[7] = r, n[8] = g, n[9] = s, n[10] = x) : x = n[10];
        const A = v.className,
          M = v.style;
        let D;
        if (n[11] !== a || n[12] !== c) {
          let H;
          n[14] !== c ? (H = B => Nbt("span", {
            className: y.className,
            style: {
              ...y.style,
              left: `${B * c}ch`
            },
            "aria-hidden": "true"
          }, B), n[14] = c, n[15] = H) : H = n[15], D = a.map(H), n[11] = a, n[12] = c, n[13] = D;
        } else D = n[13];
        let L;
        n[16] !== i ? (L = i.map(cMf), n[16] = i, n[17] = L) : L = n[17];
        let O;
        n[18] !== v.className || n[19] !== v.style || n[20] !== D || n[21] !== L ? (O = Vxs("div", {
          className: A,
          style: M,
          children: [D, L]
        }), n[18] = v.className, n[19] = v.style, n[20] = D, n[21] = L, n[22] = O) : O = n[22];
        let F;
        return n[23] !== h.className || n[24] !== h.style || n[25] !== O || n[26] !== x ? (F = Vxs("div", {
          className: w,
          style: E,
          children: [x, O]
        }), n[23] = h.className, n[24] = h.style, n[25] = O, n[26] = x, n[27] = F) : F = n[27], F;
      });
    }
  });
import { jsxs as PEn, jsx as q6, Fragment as lMf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as s7l } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as uMf, useContext as dMf, useRef as o7l, useState as hMf, useEffect as pMf, Suspense as mMf } from "./react-runtime/react/esm-index-production.js";
function gMf(e) {
  const t = s7l(32),
    {
      code: n,
      className: i,
      showLineNumbers: r,
      startLine: s,
      style: o,
      tokens: a,
      wordWrap: c
    } = e,
    l = r === void 0 ? !1 : r,
    u = s === void 0 ? 1 : s,
    h = c === void 0 ? !1 : c,
    g = dMf(iAs) === "markdown-flow";
  let f;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    0: {
      className: "ui-1wm8ruf ui-1lfj9qp ui-1ja60sm ui-13r5tfd ui-o9w7m5 ui-lgbajd"
    },
    1: {
      className: "ui-1wm8ruf ui-1lfj9qp ui-1ja60sm ui-13r5tfd ui-o9w7m5 ui-lgbajd ui-uve7l6 ui-1xpa7k ui-1rgtt3y ui-1uhho1l"
    }
  }, t[0] = f) : f = t[0];
  const v = f[(!g || a !== void 0) << 0];
  let b;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (b = {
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
  }, t[1] = b) : b = t[1];
  const y = b[!!g << 1 | !!h << 0],
    w = `ui-default-code${i ? ` ${i}` : ""}${v.className ? ` ${v.className}` : ""}`;
  let E;
  t[2] !== v.style || t[3] !== o ? (E = {
    ...v.style,
    ...o
  }, t[2] = v.style, t[3] = o, t[4] = E) : E = t[4];
  const x = E;
  if (a !== void 0) {
    let D;
    t[5] === Symbol.for("react.memo_cache_sentinel") ? (D = {
      className: "ui-13r5tfd"
    }, t[5] = D) : D = t[5];
    const L = D;
    let O;
    t[6] === Symbol.for("react.memo_cache_sentinel") ? (O = {
      className: "ui-78zum5 ui-10fesj9"
    }, t[6] = O) : O = t[6];
    const F = O;
    let H;
    t[7] === Symbol.for("react.memo_cache_sentinel") ? (H = {
      className: "ui-1264ykn ui-1jkygx ui-4b2ntj ui-y5h43f ui-1hr2gdg ui-87ps6o ui-2lah0s"
    }, t[7] = H) : H = t[7];
    const B = H;
    let G;
    t[8] === Symbol.for("react.memo_cache_sentinel") ? (G = {
      0: {
        className: "ui-1iyjqo2 ui-16b7oty ui-o7x2bt ui-1sdyfia"
      },
      1: {
        className: "ui-1iyjqo2 ui-16b7oty ui-o7x2bt ui-euugli ui-126k92a ui-j0a0fe"
      }
    }, t[8] = G) : G = t[8];
    const j = G[!!h << 0],
      q = L.className,
      z = L.style;
    let Y;
    if (t[9] !== l || t[10] !== u || t[11] !== j || t[12] !== a) {
      let K;
      t[14] !== l || t[15] !== u || t[16] !== j ? (K = (Q, te) => PEn("div", {
        className: `ui-default-code__line ${F.className}`,
        style: F.style,
        children: [l ? q6("span", {
          className: B.className,
          style: B.style,
          children: u + te
        }) : null, q6("div", {
          className: `ui-default-code__line-content ${j.className}`,
          style: j.style,
          children: Q.map(fMf)
        })]
      }, u + te), t[14] = l, t[15] = u, t[16] = j, t[17] = K) : K = t[17], Y = a.map(K), t[9] = l, t[10] = u, t[11] = j, t[12] = a, t[13] = Y;
    } else Y = t[13];
    let Z;
    t[18] !== Y ? (Z = q6("div", {
      className: q,
      style: z,
      children: Y
    }), t[18] = Y, t[19] = Z) : Z = t[19];
    let X;
    return t[20] !== w || t[21] !== x || t[22] !== Z ? (X = q6("div", {
      className: w,
      style: x,
      children: Z
    }), t[20] = w, t[21] = x, t[22] = Z, t[23] = X) : X = t[23], X;
  }
  let A;
  t[24] !== n || t[25] !== y.className || t[26] !== y.style ? (A = q6("pre", {
    className: y.className,
    style: y.style,
    children: n
  }), t[24] = n, t[25] = y.className, t[26] = y.style, t[27] = A) : A = t[27];
  let M;
  return t[28] !== w || t[29] !== x || t[30] !== A ? (M = q6("div", {
    className: w,
    style: x,
    children: A
  }), t[28] = w, t[29] = x, t[30] = A, t[31] = M) : M = t[31], M;
}
function fMf(e) {
  return q6("span", {
    className: e.className,
    style: {
      color: e.color,
      ...jEs(e.fontStyle)
    },
    children: e.content
  }, e.col);
}
function a7l() {
  return dNi.horizontal;
}
function Jxs() {
  return [{
    "ui--default-marker": "ui--default-marker",
    $$css: !0
  }, u7l.base];
}
function vMf(e) {
  return [rAs.base, e ? rAs.clickable : null];
}
function _Mf() {
  return [qY.root, h7l.base];
}
function bMf() {
  return [zV.root, p7l.base];
}
function eAs() {
  return m7l.base;
}
function tAs() {
  return g7l.base;
}
function nAs(e) {
  return [hNi.base, e ? hNi.copied : null];
}
function uNi() {
  return hNi.plate;
}
function yMf(e) {
  const t = e.lastIndexOf(".");
  return t === -1 ? "" : e.slice(t + 1);
}
function SMf(e) {
  const t = Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\"));
  return t === -1 ? e : e.slice(t + 1);
}
function LEn(e) {
  const t = s7l(121);
  let n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D;
  t[0] !== e ? ({
    children: n,
    className: i,
    filePath: o,
    startLine: g,
    endLine: s,
    onHeaderClick: a,
    onHeaderContextMenu: c,
    copyText: r,
    copyButtonSize: b,
    showLineNumbers: y,
    showIndentGuides: w,
    scrollable: E,
    scrollMaxHeight: p,
    tokens: M,
    streaming: f,
    tokenization: A,
    scheduleWarmup: h,
    scheduleApply: u,
    wordWrap: x,
    viewport: D,
    style: v,
    ...l
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p, t[12] = g, t[13] = f, t[14] = v, t[15] = b, t[16] = y, t[17] = w, t[18] = E, t[19] = x, t[20] = A, t[21] = M, t[22] = D) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11], g = t[12], f = t[13], v = t[14], b = t[15], y = t[16], w = t[17], E = t[18], x = t[19], A = t[20], M = t[21], D = t[22]);
  const L = b === void 0 ? "sm" : b,
    O = y === void 0 ? !1 : y,
    F = w === void 0 ? !0 : w,
    H = E === void 0 ? !0 : E,
    B = x === void 0 ? !1 : x,
    G = iQe(),
    j = o7l(null),
    [q, z] = hMf(!1),
    Y = o7l(void 0);
  let Z, X;
  t[23] === Symbol.for("react.memo_cache_sentinel") ? (Z = () => () => clearTimeout(Y.current), X = [], t[23] = Z, t[24] = X) : (Z = t[23], X = t[24]), pMf(Z, X);
  let K = "text";
  if (i) {
    let Nn;
    if (t[25] !== i) {
      let Ni;
      t[27] === Symbol.for("react.memo_cache_sentinel") ? (Ni = /language-(\S+)/, t[27] = Ni) : Ni = t[27], Nn = i.match(Ni), t[25] = i, t[26] = Nn;
    } else Nn = t[26];
    const Ln = Nn;
    Ln && (K = Ln[1]);
  }
  if (o && K === "text") {
    let Nn;
    t[28] !== o ? (Nn = yMf(o), t[28] = o, t[29] = Nn) : Nn = t[29];
    const Ln = Nn;
    Ln && (K = Ln);
  }
  let Q, te;
  t[30] !== n ? (Q = typeof n == "string" ? n.replace(/\n$/, "") : "", te = Q ? Q.split(`
`).length : 0, t[30] = n, t[31] = Q, t[32] = te) : (Q = t[31], te = t[32]);
  const ne = `calc(${te} * ${efs["--cursor-line-height-base"]} + 2 * ${s6t["--cursor-spacing-1-5"]})`,
    oe = p !== void 0;
  let ce;
  t[33] !== Q || t[34] !== r ? (ce = () => {
    clearTimeout(Y.current), z(!0), r?.(Q), Y.current = setTimeout(() => z(!1), 2e3);
  }, t[33] = Q, t[34] = r, t[35] = ce) : ce = t[35];
  const le = ce;
  let ue;
  t[36] !== a ? (ue = () => {
    a && a();
  }, t[36] = a, t[37] = ue) : ue = t[37];
  const de = ue,
    pe = !!o,
    fe = pe || oe ? void 0 : ne,
    me = oe ? void 0 : ne,
    Ce = g !== void 0 && s !== void 0 && g > 0 && s > 0,
    ye = pe && !!a;
  let ke;
  t[38] !== o ? (ke = o ? SMf(o) : "", t[38] = o, t[39] = ke) : ke = t[39];
  const Re = ke;
  if (!Q) {
    let Nn;
    return t[40] !== n || t[41] !== i ? (Nn = q6("code", {
      className: i,
      children: n
    }), t[40] = n, t[41] = i, t[42] = Nn) : Nn = t[42], Nn;
  }
  let Ne;
  t[43] !== fe || t[44] !== v ? (Ne = qr({
    rootClass: "ui-code-block",
    stylexStyles: Jxs(),
    style: {
      minHeight: fe,
      ...v
    }
  }), t[43] = fe, t[44] = v, t[45] = Ne) : Ne = t[45];
  const Ke = Ne;
  let qe;
  t[46] !== ye ? (qe = qr({
    rootClass: "ui-code-block-header",
    stylexStyles: vMf(ye)
  }), t[46] = ye, t[47] = qe) : qe = t[47];
  const je = qe;
  let it;
  t[48] === Symbol.for("react.memo_cache_sentinel") ? (it = Pn(_Mf()), t[48] = it) : it = t[48];
  const Ge = it;
  let Xe;
  t[49] === Symbol.for("react.memo_cache_sentinel") ? (Xe = Pn(bMf()), t[49] = Xe) : Xe = t[49];
  const Be = Xe;
  let dt;
  t[50] !== me ? (dt = qr({
    rootClass: "ui-code-block-content",
    stylexStyles: eAs(),
    style: {
      minHeight: me
    }
  }), t[50] = me, t[51] = dt) : dt = t[51];
  const et = dt;
  let Qe;
  t[52] === Symbol.for("react.memo_cache_sentinel") ? (Qe = qr({
    rootClass: "ui-code-block-copy-overlay",
    stylexStyles: tAs()
  }), t[52] = Qe) : Qe = t[52];
  const lt = Qe;
  let xe;
  t[53] !== q ? (xe = qr({
    rootClass: "ui-code-block-copy",
    stylexStyles: nAs(q)
  }), t[53] = q, t[54] = xe) : xe = t[54];
  const rt = xe;
  let Ue;
  t[55] !== G || t[56] !== Re ? (Ue = G === "seti" ? q6(GDe, {
    name: Re,
    size: "sm"
  }) : q6("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1pwdyn5 ui-1vatr1o ui-2lah0s",
    children: q6(GDe, {
      name: Re,
      size: "sm"
    })
  }), t[55] = G, t[56] = Re, t[57] = Ue) : Ue = t[57];
  let mt;
  t[58] !== Re || t[59] !== Ge.className || t[60] !== Ge.style ? (mt = q6("span", {
    className: Ge.className,
    style: Ge.style,
    children: Re
  }), t[58] = Re, t[59] = Ge.className, t[60] = Ge.style, t[61] = mt) : mt = t[61];
  let at;
  t[62] !== s || t[63] !== Ce || t[64] !== Be || t[65] !== g ? (at = Ce && PEn("span", {
    className: Be.className,
    style: Be.style,
    children: ["Ln ", g, "\u2013", s]
  }), t[62] = s, t[63] = Ce, t[64] = Be, t[65] = g, t[66] = at) : at = t[66];
  let Je;
  t[67] !== Ue || t[68] !== mt || t[69] !== at ? (Je = PEn(lMf, {
    children: [Ue, mt, at]
  }), t[67] = Ue, t[68] = mt, t[69] = at, t[70] = Je) : Je = t[70];
  const ht = Je;
  let Ot;
  t[71] !== q || t[72] !== rt || t[73] !== L || t[74] !== lt || t[75] !== r || t[76] !== le ? (Ot = r ? q6("div", {
    className: lt.className,
    style: lt.style,
    children: q6("div", {
      className: rt.className,
      "data-copied": q || void 0,
      style: rt.style,
      children: q6(SUt, {
        "aria-label": q ? "Copied" : "Copy code",
        tone: q ? "success" : void 0,
        icon: "copy",
        onPressedChange: Nn => {
          Nn && le();
        },
        pressed: q,
        pressedIcon: "check",
        rootStyle: uNi(),
        size: L,
        variant: "outline"
      })
    })
  }) : null, t[71] = q, t[72] = rt, t[73] = L, t[74] = lt, t[75] = r, t[76] = le, t[77] = Ot) : Ot = t[77];
  const Tt = Ot;
  let Wt;
  t[78] !== ht || t[79] !== de || t[80] !== pe || t[81] !== je || t[82] !== ye || t[83] !== c ? (Wt = pe ? ye ? q6("button", {
    type: "button",
    className: je.className,
    style: je.style,
    "data-clickable": !0,
    onClick: de,
    onContextMenu: c,
    children: ht
  }) : q6("div", {
    className: je.className,
    style: je.style,
    onContextMenu: c,
    children: ht
  }) : null, t[78] = ht, t[79] = de, t[80] = pe, t[81] = je, t[82] = ye, t[83] = c, t[84] = Wt) : Wt = t[84];
  const Ht = Wt,
    Pt = K,
    Kt = g ?? 1;
  let gt;
  t[85] !== u || t[86] !== h || t[87] !== f || t[88] !== A ? (gt = Z0f(A, f, h, u), t[85] = u, t[86] = h, t[87] = f, t[88] = A, t[89] = gt) : gt = t[89];
  const st = B ? v7l : f7l;
  let tt;
  t[90] !== Q || t[91] !== K || t[92] !== F || t[93] !== O || t[94] !== Kt || t[95] !== gt || t[96] !== st || t[97] !== M || t[98] !== D || t[99] !== B ? (tt = {
    code: Q,
    language: Pt,
    startLine: Kt,
    showLineNumbers: O,
    showIndentGuides: F,
    tokens: M,
    ...gt,
    className: "ui-code-block-default-code",
    style: st,
    wordWrap: B,
    viewport: D
  }, t[90] = Q, t[91] = K, t[92] = F, t[93] = O, t[94] = Kt, t[95] = gt, t[96] = st, t[97] = M, t[98] = D, t[99] = B, t[100] = tt) : tt = t[100];
  const St = tt;
  let kt;
  t[101] !== St ? (kt = q6(mMf, {
    fallback: q6(gMf, {
      ...St
    }),
    children: q6(l7l, {
      ...St
    })
  }), t[101] = St, t[102] = kt) : kt = t[102];
  const bt = kt,
    Bt = B ? "vertical" : oe ? "both" : "horizontal",
    Xt = H && (!B || oe);
  let tn;
  t[103] !== bt || t[104] !== Bt || t[105] !== p || t[106] !== Xt || t[107] !== B ? (tn = Xt ? q6(n0, {
    direction: Bt,
    scrollbarVisibility: "hover",
    maxHeight: p,
    contentStyle: B ? dNi.wordWrap : Bt === "horizontal" ? dNi.horizontal : void 0,
    children: bt
  }) : bt, t[103] = bt, t[104] = Bt, t[105] = p, t[106] = Xt, t[107] = B, t[108] = tn) : tn = t[108];
  const ln = tn,
    an = pe || void 0;
  let pn;
  t[109] !== ln || t[110] !== et.className || t[111] !== et.style || t[112] !== Tt ? (pn = PEn("div", {
    className: et.className,
    style: et.style,
    children: [Tt, ln]
  }), t[109] = ln, t[110] = et.className, t[111] = et.style, t[112] = Tt, t[113] = pn) : pn = t[113];
  let In;
  return t[114] !== Ht || t[115] !== l || t[116] !== Ke.className || t[117] !== Ke.style || t[118] !== an || t[119] !== pn ? (In = PEn("div", {
    ref: j,
    className: Ke.className,
    "data-has-header": an,
    style: Ke.style,
    ...l,
    children: [Ht, pn]
  }), t[114] = Ht, t[115] = l, t[116] = Ke.className, t[117] = Ke.style, t[118] = an, t[119] = pn, t[120] = In) : In = t[120], In;
}
var c7l,
  l7l,
  u7l,
  iAs,
  d7l,
  rAs,
  h7l,
  p7l,
  m7l,
  dNi,
  g7l,
  hNi,
  f7l,
  v7l,
  NEn = W({
    "CodeBlock.js"() {
      "use strict";

      I(), Ac(), cG(), R6e(), Cbt(), vOl(), kUt(), Q0f(), wUt(), yh(), AUt(), RM(), c7l = mOl(() => Promise.resolve().then(() => (r7l(), jxs)), e => e.DefaultCode), l7l = c7l.Component, u7l = {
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
      }, iAs = uMf("plain"), d7l = iAs.Provider, rAs = {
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
      }, h7l = {
        base: {
          kMwMTN: "ui-19aaqeu",
          khDVqt: "ui-uxw1ft",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          $$css: !0
        }
      }, p7l = {
        base: {
          kMwMTN: "ui-4b2ntj",
          khDVqt: "ui-uxw1ft",
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, m7l = {
        base: {
          kVAEAm: "ui-1n2onr6",
          $$css: !0
        }
      }, dNi = {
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
      }, g7l = {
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
      }, hNi = {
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
      }, f7l = {
        backgroundColor: "transparent",
        minHeight: 0,
        width: "max-content",
        minWidth: "100%"
      }, v7l = {
        backgroundColor: "transparent",
        minHeight: 0,
        width: "100%",
        minWidth: 0
      };
    }
  });
function R4e(e) {
  const t = e.trim();
  if (t === "") return;
  const n = parseInt(t, 10);
  if (!Number.isNaN(n) && n.toString() === t && Number.isSafeInteger(n)) return n;
}
function pNi(e) {
  const t = e.lastIndexOf(".");
  return t === -1 ? "" : e.slice(t + 1);
}
function Fbt(e, t) {
  const n = e.indexOf("!");
  if (n === -1) return {
    value: e,
    clickable: t
  };
  const i = e.slice(n + 1);
  return {
    value: e.slice(0, n),
    clickable: i === "citation" ? !0 : t
  };
}
function kMf(e) {
  const [t, n, i, r] = e.map(l => l.trim()),
    s = R4e(n),
    o = R4e(i);
  if (s === void 0 || o === void 0) return null;
  const {
    value: a,
    clickable: c
  } = Fbt(r, !0);
  return {
    language: t,
    filePath: a,
    startLine: s,
    endLine: o,
    clickable: c
  };
}
function wMf(e) {
  const [t, n, i] = e.map(o => o.trim()),
    r = R4e(t),
    s = R4e(n);
  if (r !== void 0 && s !== void 0) {
    const {
      value: o,
      clickable: a
    } = Fbt(i, !0);
    return {
      language: pNi(o),
      filePath: o,
      startLine: r,
      endLine: s,
      clickable: a
    };
  }
  if (n.includes("-")) {
    const o = n.split("-");
    if (o.length === 2) {
      const a = R4e(o[0]),
        c = R4e(o[1]);
      if (a !== void 0 && c !== void 0) {
        const {
          value: l,
          clickable: u
        } = Fbt(i, !0);
        return {
          language: t,
          filePath: l,
          startLine: a,
          endLine: c,
          clickable: u
        };
      }
    }
  }
  return null;
}
function CMf(e) {
  const [t, n] = e.map(o => o.trim());
  if (t.includes("-")) {
    const o = t.split("-");
    if (o.length === 2) {
      const a = R4e(o[0]),
        c = R4e(o[1]);
      if (a !== void 0 && c !== void 0) {
        const {
          value: l,
          clickable: u
        } = Fbt(n, !0);
        return {
          language: pNi(l),
          filePath: l,
          startLine: a,
          endLine: c,
          clickable: u
        };
      }
    }
  }
  const i = R4e(t);
  if (i !== void 0) {
    const {
      value: o,
      clickable: a
    } = Fbt(n, !0);
    return {
      language: pNi(o),
      filePath: o,
      startLine: i,
      endLine: i,
      clickable: a
    };
  }
  const {
    value: r,
    clickable: s
  } = Fbt(n, !1);
  return {
    language: t,
    filePath: r,
    clickable: s
  };
}
function TMf(e) {
  const t = e.split(":");
  let n = null;
  return t.length === 4 ? n = kMf(t) : t.length === 3 ? n = wMf(t) : t.length === 2 && (n = CMf(t)), n ? {
    language: n.language,
    filePath: n.filePath,
    startLine: n.startLine,
    endLine: n.endLine,
    clickable: n.clickable
  } : null;
}
function EMf(e) {
  const {
    value: t,
    clickable: n
  } = Fbt(e, !1);
  return t.includes(".") ? {
    language: pNi(t),
    filePath: t,
    startLine: void 0,
    endLine: void 0,
    clickable: n
  } : {
    language: t,
    filePath: void 0,
    startLine: void 0,
    endLine: void 0,
    clickable: n
  };
}
function _7l(e) {
  const t = e ?? "";
  if (t.includes(":")) {
    const n = TMf(t);
    return n || {
      language: t,
      filePath: void 0,
      startLine: void 0,
      endLine: void 0,
      clickable: !1
    };
  }
  return EMf(t);
}
var b7l = W({
  "parse-fence-header.js"() {
    "use strict";

    I();
  }
});
import { jsx as IMf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as xMf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as AMf, useContext as y7l } from "./react-runtime/react/esm-index-production.js";
function mNi(e) {
  return {
    button: e.button,
    altKey: e.altKey,
    ctrlKey: e.ctrlKey,
    metaKey: e.metaKey
  };
}
function RMf(e) {
  const t = xMf(3),
    {
      navigate: n,
      children: i
    } = e,
    r = y7l(gNi),
    s = n ?? r;
  let o;
  return t[0] !== i || t[1] !== s ? (o = IMf(gNi.Provider, {
    value: s,
    children: i
  }), t[0] = i, t[1] = s, t[2] = o) : o = t[2], o;
}
function S7l() {
  return y7l(gNi);
}
var gNi,
  fNi = W({
    "LinkNavigationContext.js"() {
      "use strict";

      I(), gNi = AMf(void 0);
    }
  });
function k7l(e) {
  return e ? "Completed task" : "Incomplete task";
}
var w7l = W({
  "taskCheckboxAccessibility.js"() {
    "use strict";

    I();
  }
});
function sAs(e) {
  return e.trim();
}
function MMf(e) {
  const t = D7l.exec(e);
  if (t) return e.slice(0, t.index);
  const n = P7l.exec(e);
  return n ? e.slice(0, n.index) : e;
}
function DMf(e) {
  return e.startsWith("git@") ? `https://${e.slice(4).replace(":", "/")}` : e.startsWith("ssh://git@") ? `https://${e.slice(10)}` : e;
}
function PMf(e) {
  const t = DMf(e);
  if (!M7l.test(t)) return !1;
  try {
    const n = new URL(t),
      i = n.protocol.toLowerCase();
    return t.includes("://") ? n.hostname.length > 0 || i === "file:" : L7l.has(i);
  } catch {
    return !1;
  }
}
function LMf(e) {
  return E7l.test(e) ? !0 : I7l.test(e) || T7l.test(e) ? !A7l.test(e) : !1;
}
function NMf(e) {
  const t = sAs(e);
  return !R7l.test(t) || N7l.has(t) ? !1 : /[A-Z]/.test(t) || t.includes("_") || /\d/.test(t);
}
function vNi(e) {
  const t = sAs(e);
  if (!t || PMf(t)) return !1;
  const n = MMf(t);
  return n ? C7l.test(n) || LMf(n) ? !0 : x7l.test(n) : !1;
}
function OMf(e) {
  const t = sAs(e);
  if (!vNi(t)) return null;
  const n = t,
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
var C7l,
  T7l,
  E7l,
  I7l,
  x7l,
  A7l,
  R7l,
  M7l,
  D7l,
  P7l,
  L7l,
  N7l,
  FMf = W({
    "inlineCodeHeuristics.js"() {
      "use strict";

      I(), C7l = /^(?:\.{1,2}\/|~\/|\/|[A-Za-z]:\\)/, T7l = /^[A-Za-z0-9._-]+\/[A-Za-z0-9._/-]+$/, E7l = /^(?:refs\/(?:heads|tags|remotes)\/|(?:origin|upstream)\/)[A-Za-z0-9._/-]+$/, I7l = /^[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+(?:\.git)?$/, x7l = /^(?!\d+(?:\.\d+)+$)(?:\.[A-Za-z0-9_-]+|[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)+)$/, A7l = /[()[\]{}=;:+*%<>]/, R7l = /^[$_a-z][$_A-Za-z0-9]*$/, M7l = /^[a-zA-Z][a-zA-Z0-9+.-]*:/, D7l = /#L?(\d+)(?:\s*-\s*L?(\d+))?$/i, P7l = /:(\d+)(?:\s*-\s*(\d+))?$/, L7l = new Set(["mailto:", "tel:", "sms:", "data:", "javascript:", "vbscript:", "command:"]), N7l = new Set(["true", "false", "null", "undefined", "none", "void", "this", "super", "self", "const", "let", "var", "if", "else", "for", "while", "return", "try", "catch", "throw", "import", "export", "class", "function", "new", "await", "async"]);
    }
  });
function BMf(e, t = !1) {
  return [aAs.base, e === "sm" ? aAs.sizeSm : null, t ? _Ni.block : null];
}
function UMf(e, t, n, i = "md") {
  return [t1e.base, cDf(e), i === "sm" && !t ? t1e.sizeSm : null, t ? t1e.normalized : null, t && n === "sectioned" ? t1e.normalizedSectioned : null];
}
function $Mf(e) {
  const {
    flush: t,
    singleLine: n,
    normalized: i,
    normalizedHeadingSpacing: r
  } = e;
  return [OEn.base, t ? null : OEn.contentAware, t ? OEn.flush : null, n ? _Ni.block : null, i && r === "sectioned" && !t ? OEn.sectionLabel : null];
}
function HMf(e) {
  return [KDe.base, e.ordered ? KDe.ordered : e.depth === 0 ? KDe.bullet : e.depth === 1 ? KDe.bulletNested : KDe.bulletDeep, e.ordered && e.markerDigits > 2 && !e.leadsItem ? KDe.orderedWideGutter(`calc(${e.markerDigits}ch + 1em)`) : null, e.task ? KDe.task : null, e.normalized ? KDe.normalized : null, e.leadsItem ? KDe.leadsItem : null];
}
function WMf(e) {
  return [U7l, cAs.base, e.task ? cAs.task : null];
}
function GMf(e) {
  return [lAs.root, e === "sm" ? lAs.capMidCorrected : null];
}
function jMf(e) {
  return e === "primary" ? dAs.primary : dAs.link;
}
function oAs(e, t = !1) {
  return [$7l.base, uAs.base, jMf(e), t ? _Ni.inlineChip : null];
}
function O7l() {
  return H7l.slot;
}
function VMf() {
  return W7l.slot;
}
function F7l(e) {
  return [hAs.base, e ? uAs.base : null, e ? hAs.clickable : null];
}
function qMf(e) {
  return [pAs.base, e ? pAs.normalized : null];
}
function zMf() {
  return G7l.root;
}
function KMf() {
  return j7l.root;
}
function YMf() {
  return V7l.root;
}
function XMf() {
  return z7l.root;
}
function ZMf() {
  return q7l.root;
}
function B7l(e) {
  return [mAs.base, e ? mAs.header : null];
}
function QMf() {
  return K7l.root;
}
function JMf() {
  return Y7l.root;
}
function eDf() {
  return [FEn.base, FEn.superscript];
}
function tDf() {
  return [FEn.base, FEn.subscript];
}
function nDf(e) {
  const t = e?.split(/\s+/).includes("md-local-image") ?? !1,
    n = e?.split(/\s+/).includes("md-local-image-placeholder") ?? !1;
  return [bNi.base, t ? bNi.local : null, n ? bNi.localPlaceholder : null];
}
function iDf() {
  return gAs.root;
}
function rDf() {
  return gAs.label;
}
function sDf() {
  return X7l.root;
}
function oDf() {
  return Z7l.root;
}
function aDf() {
  return Q7l.cite;
}
function cDf(e) {
  switch (e) {
    case 1:
      return t1e.level1;
    case 2:
      return t1e.level2;
    case 3:
      return t1e.level3;
    case 4:
      return t1e.level4;
    case 5:
      return t1e.level5;
    case 6:
      return t1e.level6;
  }
}