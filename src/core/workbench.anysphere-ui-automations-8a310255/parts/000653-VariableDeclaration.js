var CCr,
  xzt,
  Czt,
  Szt,
  Ezt,
  SCr,
  Azt,
  ECr,
  ACr,
  TCr,
  $Cr,
  ICr,
  iSi = Te({
    "DefaultCode.tsx"() {
      "use strict";

      zo(), Li(), $me(), eCr(), VB(), tSi(), sCr(), nSi(), rSi(), CCr = {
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
      }, xzt = {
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
      }, Czt = {
        base: {
          k1xSpc: "ui-78zum5",
          kAzted: "ui-10fesj9",
          $$css: !0
        },
        highlighted: {
          kWkggS: "ui-ri19xs",
          $$css: !0
        }
      }, Szt = {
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
      }, Ezt = {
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
      }, SCr = {
        base: {
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-13vifvy",
          krVfgx: "ui-1ey2m1c",
          kzqmXN: "ui-1i1rx1s",
          kWkggS: "ui-1m4ooaa",
          kfzvcC: "ui-47corl",
          $$css: !0
        }
      }, i(gzt, "defaultCodeRootStyleForProps"), i(bzt, "defaultCodeContentStyleForProps"), i(yzt, "defaultCodeLineStyleForProps"), i(wzt, "defaultCodeLineNumberStyleForProps"), i(_zt, "defaultCodeLineContentStyleForProps"), i(vzt, "defaultCodeIndentGuideStyleForProps"), Azt = [], ECr = {
        kind: "unsupported",
        reason: "worker-unavailable"
      }, ACr = i(() => {}, "NOTHING_TO_RELEASE"), i(hCr, "offThreadSupport"), i(gCr, "getIndentLevel"), i(bCr, "isBlankLine"), i(LPe, "lineNumbersBetween"), TCr = 8, $Cr = 1e3, i(DPe, "advanceWindowPrefix"), i(kzt, "readWindowTokens"), ICr = Dfi(i(function (e) {
        const a = SVn(28),
          {
            tokens: s,
            lineNumber: l,
            showLineNumbers: u,
            isHighlighted: p,
            guides: m,
            tabSize: b,
            wordWrap: g
          } = e;
        let _;
        a[0] !== p ? (_ = _n(yzt(p)), a[0] = p, a[1] = _) : _ = a[1];
        const k = _;
        let x;
        a[2] !== p ? (x = _n(wzt(p)), a[2] = p, a[3] = x) : x = a[3];
        const C = x;
        let E;
        a[4] !== g ? (E = Ne({
          rootClass: "ui-default-code__line-content",
          stylexStyles: _zt(g)
        }), a[4] = g, a[5] = E) : E = a[5];
        const A = E;
        let $;
        a[6] === Symbol.for("react.memo_cache_sentinel") ? ($ = _n(vzt()), a[6] = $) : $ = a[6];
        const I = $,
          R = k.className,
          M = k.style;
        let P;
        a[7] !== l || a[8] !== C || a[9] !== u ? (P = u && Iz("span", {
          className: C.className,
          style: C.style,
          children: l
        }), a[7] = l, a[8] = C, a[9] = u, a[10] = P) : P = a[10];
        const j = A.className,
          L = A.style;
        let z;
        if (a[11] !== m || a[12] !== b) {
          let H;
          a[14] !== b ? (H = i(Z => Iz("span", {
            className: I.className,
            style: {
              ...I.style,
              left: `${Z * b}ch`
            },
            "aria-hidden": "true"
          }, Z), "t11"), a[14] = b, a[15] = H) : H = a[15], z = m.map(H), a[11] = m, a[12] = b, a[13] = z;
        } else z = a[13];
        let B;
        a[16] !== s ? (B = s.map(xCr), a[16] = s, a[17] = B) : B = a[17];
        let F;
        a[18] !== A.className || a[19] !== A.style || a[20] !== z || a[21] !== B ? (F = R8t("div", {
          className: j,
          style: L,
          children: [z, B]
        }), a[18] = A.className, a[19] = A.style, a[20] = z, a[21] = B, a[22] = F) : F = a[22];
        let q;
        return a[23] !== k.className || a[24] !== k.style || a[25] !== F || a[26] !== P ? (q = R8t("div", {
          className: R,
          style: M,
          children: [P, F]
        }), a[23] = k.className, a[24] = k.style, a[25] = F, a[26] = P, a[27] = q) : q = a[27], q;
      }, "CodeLine")), i(yCr, "DefaultCode"), i(wCr, "_temp5"), i(_Cr, "_temp4"), i(vCr, "_temp3"), i(kCr, "_temp2"), i(xCr, "_temp");
    }
  });
function NCr(r) {
  const e = EVn(32),
    {
      code: a,
      className: s,
      showLineNumbers: l,
      startLine: u,
      style: p,
      tokens: m,
      wordWrap: b
    } = r,
    g = l === void 0 ? !1 : l,
    _ = u === void 0 ? 1 : u,
    k = b === void 0 ? !1 : b,
    C = zfi(Izt) === "markdown-flow";
  let E;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (E = {
    0: {
      className: "ui-1wm8ruf ui-1lfj9qp ui-1ja60sm ui-13r5tfd ui-o9w7m5 ui-lgbajd"
    },
    1: {
      className: "ui-1wm8ruf ui-1lfj9qp ui-1ja60sm ui-13r5tfd ui-o9w7m5 ui-lgbajd ui-uve7l6 ui-1xpa7k ui-1rgtt3y ui-1uhho1l"
    }
  }, e[0] = E) : E = e[0];
  const A = E[(!C || m !== void 0) << 0];
  let $;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? ($ = {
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
  }, e[1] = $) : $ = e[1];
  const I = $[!!C << 1 | !!k << 0],
    R = `ui-default-code${s ? ` ${s}` : ""}${A.className ? ` ${A.className}` : ""}`;
  let M;
  e[2] !== A.style || e[3] !== p ? (M = {
    ...A.style,
    ...p
  }, e[2] = A.style, e[3] = p, e[4] = M) : M = e[4];
  const P = M;
  if (m !== void 0) {
    let z;
    e[5] === Symbol.for("react.memo_cache_sentinel") ? (z = {
      className: "ui-13r5tfd"
    }, e[5] = z) : z = e[5];
    const B = z;
    let F;
    e[6] === Symbol.for("react.memo_cache_sentinel") ? (F = {
      className: "ui-78zum5 ui-10fesj9"
    }, e[6] = F) : F = e[6];
    const q = F;
    let H;
    e[7] === Symbol.for("react.memo_cache_sentinel") ? (H = {
      className: "ui-1264ykn ui-1jkygx ui-4b2ntj ui-y5h43f ui-1hr2gdg ui-87ps6o ui-2lah0s"
    }, e[7] = H) : H = e[7];
    const Z = H;
    let V;
    e[8] === Symbol.for("react.memo_cache_sentinel") ? (V = {
      0: {
        className: "ui-1iyjqo2 ui-16b7oty ui-o7x2bt ui-1sdyfia"
      },
      1: {
        className: "ui-1iyjqo2 ui-16b7oty ui-o7x2bt ui-euugli ui-126k92a ui-j0a0fe"
      }
    }, e[8] = V) : V = e[8];
    const K = V[!!k << 0],
      X = B.className,
      J = B.style;
    let te;
    if (e[9] !== g || e[10] !== _ || e[11] !== K || e[12] !== m) {
      let W;
      e[14] !== g || e[15] !== _ || e[16] !== K ? (W = i((oe, le) => Cpe("div", {
        className: `ui-default-code__line ${q.className}`,
        style: q.style,
        children: [g ? Wh("span", {
          className: Z.className,
          style: Z.style,
          children: _ + le
        }) : null, Wh("div", {
          className: `ui-default-code__line-content ${K.className}`,
          style: K.style,
          children: oe.map(RCr)
        })]
      }, _ + le), "t14"), e[14] = g, e[15] = _, e[16] = K, e[17] = W) : W = e[17], te = m.map(W), e[9] = g, e[10] = _, e[11] = K, e[12] = m, e[13] = te;
    } else te = e[13];
    let ne;
    e[18] !== te ? (ne = Wh("div", {
      className: X,
      style: J,
      children: te
    }), e[18] = te, e[19] = ne) : ne = e[19];
    let ie;
    return e[20] !== R || e[21] !== P || e[22] !== ne ? (ie = Wh("div", {
      className: R,
      style: P,
      children: ne
    }), e[20] = R, e[21] = P, e[22] = ne, e[23] = ie) : ie = e[23], ie;
  }
  let j;
  e[24] !== a || e[25] !== I.className || e[26] !== I.style ? (j = Wh("pre", {
    className: I.className,
    style: I.style,
    children: a
  }), e[24] = a, e[25] = I.className, e[26] = I.style, e[27] = j) : j = e[27];
  let L;
  return e[28] !== R || e[29] !== P || e[30] !== j ? (L = Wh("div", {
    className: R,
    style: P,
    children: j
  }), e[28] = R, e[29] = P, e[30] = j, e[31] = L) : L = e[31], L;
}
function RCr(r) {
  return Wh("span", {
    className: r.className,
    style: {
      color: r.color,
      ...gMe(r.fontStyle)
    },
    children: r.content
  }, r.col);
}
function Tzt() {
  return qPe.horizontal;
}
function FPe() {
  return [{
    "ui--default-marker": "ui--default-marker",
    $$css: !0
  }, zCr.base];
}
function MCr(r) {
  return [Nzt.base, r ? Nzt.clickable : null];
}
function PCr() {
  return [hw.root, qCr.base];
}
function jCr() {
  return [Fy.root, UCr.base];
}
function OPe() {
  return GCr.base;
}
function zPe() {
  return WCr.base;
}
function BPe(r) {
  return [UPe.base, r ? UPe.copied : null];
}
function uge() {
  return UPe.plate;
}
function LCr(r) {
  const e = r.lastIndexOf(".");
  return e === -1 ? "" : r.slice(e + 1);
}
function DCr(r) {
  const e = Math.max(r.lastIndexOf("/"), r.lastIndexOf("\\"));
  return e === -1 ? r : r.slice(e + 1);
}
function $zt(r) {
  const e = EVn(121);
  let a, s, l, u, p, m, b, g, _, k, x, C, E, A, $, I, R, M, P, j, L, z;
  e[0] !== r ? ({
    children: a,
    className: s,
    filePath: p,
    startLine: C,
    endLine: u,
    onHeaderClick: m,
    onHeaderContextMenu: b,
    copyText: l,
    copyButtonSize: $,
    showLineNumbers: I,
    showIndentGuides: R,
    scrollable: M,
    scrollMaxHeight: x,
    tokens: L,
    streaming: E,
    tokenization: j,
    scheduleWarmup: k,
    scheduleApply: _,
    wordWrap: P,
    viewport: z,
    style: A,
    ...g
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g, e[9] = _, e[10] = k, e[11] = x, e[12] = C, e[13] = E, e[14] = A, e[15] = $, e[16] = I, e[17] = R, e[18] = M, e[19] = P, e[20] = j, e[21] = L, e[22] = z) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7], g = e[8], _ = e[9], k = e[10], x = e[11], C = e[12], E = e[13], A = e[14], $ = e[15], I = e[16], R = e[17], M = e[18], P = e[19], j = e[20], L = e[21], z = e[22]);
  const B = $ === void 0 ? "sm" : $,
    F = I === void 0 ? !1 : I,
    q = R === void 0 ? !0 : R,
    H = M === void 0 ? !0 : M,
    Z = P === void 0 ? !1 : P,
    V = bMe(),
    K = AVn(null),
    [X, J] = qfi(!1),
    te = AVn(void 0);
  let ne, ie;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (ne = i(() => () => clearTimeout(te.current), "t6"), ie = [], e[23] = ne, e[24] = ie) : (ne = e[23], ie = e[24]), Bfi(ne, ie);
  let W = "text";
  if (s) {
    let Ke;
    if (e[25] !== s) {
      let Dr;
      e[27] === Symbol.for("react.memo_cache_sentinel") ? (Dr = /language-(\S+)/, e[27] = Dr) : Dr = e[27], Ke = s.match(Dr), e[25] = s, e[26] = Ke;
    } else Ke = e[26];
    const $r = Ke;
    $r && (W = $r[1]);
  }
  if (p && W === "text") {
    let Ke;
    e[28] !== p ? (Ke = LCr(p), e[28] = p, e[29] = Ke) : Ke = e[29];
    const $r = Ke;
    $r && (W = $r);
  }
  let oe, le;
  e[30] !== a ? (oe = typeof a == "string" ? a.replace(/\n$/, "") : "", le = oe ? oe.split(`
`).length : 0, e[30] = a, e[31] = oe, e[32] = le) : (oe = e[31], le = e[32]);
  const ce = `calc(${le} * ${ATt["--cursor-line-height-base"]} + 2 * ${Tme["--cursor-spacing-1-5"]})`,
    de = x !== void 0;
  let pe;
  e[33] !== oe || e[34] !== l ? (pe = i(() => {
    clearTimeout(te.current), J(!0), l?.(oe), te.current = setTimeout(() => J(!1), 2e3);
  }, "t9"), e[33] = oe, e[34] = l, e[35] = pe) : pe = e[35];
  const ye = pe;
  let ue;
  e[36] !== m ? (ue = i(() => {
    m && m();
  }, "t10"), e[36] = m, e[37] = ue) : ue = e[37];
  const ge = ue,
    we = !!p,
    Ce = we || de ? void 0 : ce,
    Ae = de ? void 0 : ce,
    Se = C !== void 0 && u !== void 0 && C > 0 && u > 0,
    je = we && !!m;
  let He;
  e[38] !== p ? (He = p ? DCr(p) : "", e[38] = p, e[39] = He) : He = e[39];
  const Ue = He;
  if (!oe) {
    let Ke;
    return e[40] !== a || e[41] !== s ? (Ke = Wh("code", {
      className: s,
      children: a
    }), e[40] = a, e[41] = s, e[42] = Ke) : Ke = e[42], Ke;
  }
  let et;
  e[43] !== Ce || e[44] !== A ? (et = Ne({
    rootClass: "ui-code-block",
    stylexStyles: FPe(),
    style: {
      minHeight: Ce,
      ...A
    }
  }), e[43] = Ce, e[44] = A, e[45] = et) : et = e[45];
  const ut = et;
  let nt;
  e[46] !== je ? (nt = Ne({
    rootClass: "ui-code-block-header",
    stylexStyles: MCr(je)
  }), e[46] = je, e[47] = nt) : nt = e[47];
  const Ve = nt;
  let Ie;
  e[48] === Symbol.for("react.memo_cache_sentinel") ? (Ie = _n(PCr()), e[48] = Ie) : Ie = e[48];
  const De = Ie;
  let Ze;
  e[49] === Symbol.for("react.memo_cache_sentinel") ? (Ze = _n(jCr()), e[49] = Ze) : Ze = e[49];
  const Ge = Ze;
  let at;
  e[50] !== Ae ? (at = Ne({
    rootClass: "ui-code-block-content",
    stylexStyles: OPe(),
    style: {
      minHeight: Ae
    }
  }), e[50] = Ae, e[51] = at) : at = e[51];
  const Me = at;
  let We;
  e[52] === Symbol.for("react.memo_cache_sentinel") ? (We = Ne({
    rootClass: "ui-code-block-copy-overlay",
    stylexStyles: zPe()
  }), e[52] = We) : We = e[52];
  const re = We;
  let Je;
  e[53] !== X ? (Je = Ne({
    rootClass: "ui-code-block-copy",
    stylexStyles: BPe(X)
  }), e[53] = X, e[54] = Je) : Je = e[54];
  const rt = Je;
  let lt;
  e[55] !== V || e[56] !== Ue ? (lt = V === "seti" ? Wh(vMe, {
    name: Ue,
    size: "sm"
  }) : Wh("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1pwdyn5 ui-1vatr1o ui-2lah0s",
    children: Wh(vMe, {
      name: Ue,
      size: "sm"
    })
  }), e[55] = V, e[56] = Ue, e[57] = lt) : lt = e[57];
  let Fe;
  e[58] !== Ue || e[59] !== De.className || e[60] !== De.style ? (Fe = Wh("span", {
    className: De.className,
    style: De.style,
    children: Ue
  }), e[58] = Ue, e[59] = De.className, e[60] = De.style, e[61] = Fe) : Fe = e[61];
  let ze;
  e[62] !== u || e[63] !== Se || e[64] !== Ge || e[65] !== C ? (ze = Se && Cpe("span", {
    className: Ge.className,
    style: Ge.style,
    children: ["Ln ", C, "\u2013", u]
  }), e[62] = u, e[63] = Se, e[64] = Ge, e[65] = C, e[66] = ze) : ze = e[66];
  let Re;
  e[67] !== lt || e[68] !== Fe || e[69] !== ze ? (Re = Cpe(Ufi, {
    children: [lt, Fe, ze]
  }), e[67] = lt, e[68] = Fe, e[69] = ze, e[70] = Re) : Re = e[70];
  const vt = Re;
  let Rt;
  e[71] !== X || e[72] !== rt || e[73] !== B || e[74] !== re || e[75] !== l || e[76] !== ye ? (Rt = l ? Wh("div", {
    className: re.className,
    style: re.style,
    children: Wh("div", {
      className: rt.className,
      "data-copied": X || void 0,
      style: rt.style,
      children: Wh(kMe, {
        "aria-label": X ? "Copied" : "Copy code",
        tone: X ? "success" : void 0,
        icon: "copy",
        onPressedChange: Ke => {
          Ke && ye();
        },
        pressed: X,
        pressedIcon: "check",
        rootStyle: uge(),
        size: B,
        variant: "outline"
      })
    })
  }) : null, e[71] = X, e[72] = rt, e[73] = B, e[74] = re, e[75] = l, e[76] = ye, e[77] = Rt) : Rt = e[77];
  const ht = Rt;
  let wt;
  e[78] !== vt || e[79] !== ge || e[80] !== we || e[81] !== Ve || e[82] !== je || e[83] !== b ? (wt = we ? je ? Wh("button", {
    type: "button",
    className: Ve.className,
    style: Ve.style,
    "data-clickable": !0,
    onClick: ge,
    onContextMenu: b,
    children: vt
  }) : Wh("div", {
    className: Ve.className,
    style: Ve.style,
    onContextMenu: b,
    children: vt
  }) : null, e[78] = vt, e[79] = ge, e[80] = we, e[81] = Ve, e[82] = je, e[83] = b, e[84] = wt) : wt = e[84];
  const dn = wt,
    Vt = W,
    bn = C ?? 1;
  let St;
  e[85] !== _ || e[86] !== k || e[87] !== E || e[88] !== j ? (St = D2r(j, E, k, _), e[85] = _, e[86] = k, e[87] = E, e[88] = j, e[89] = St) : St = e[89];
  const qt = Z ? VCr : HCr;
  let fn;
  e[90] !== oe || e[91] !== W || e[92] !== q || e[93] !== F || e[94] !== bn || e[95] !== St || e[96] !== qt || e[97] !== L || e[98] !== z || e[99] !== Z ? (fn = {
    code: oe,
    language: Vt,
    startLine: bn,
    showLineNumbers: F,
    showIndentGuides: q,
    tokens: L,
    ...St,
    className: "ui-code-block-default-code",
    style: qt,
    wordWrap: Z,
    viewport: z
  }, e[90] = oe, e[91] = W, e[92] = q, e[93] = F, e[94] = bn, e[95] = St, e[96] = qt, e[97] = L, e[98] = z, e[99] = Z, e[100] = fn) : fn = e[100];
  const Rn = fn;
  let Hn;
  e[101] !== Rn ? (Hn = Wh(Ofi, {
    fallback: Wh(NCr, {
      ...Rn
    }),
    children: Wh(OCr, {
      ...Rn
    })
  }), e[101] = Rn, e[102] = Hn) : Hn = e[102];
  const Gt = Hn,
    vn = Z ? "vertical" : de ? "both" : "horizontal",
    On = H && (!Z || de);
  let Bn;
  e[103] !== Gt || e[104] !== vn || e[105] !== x || e[106] !== On || e[107] !== Z ? (Bn = On ? Wh(z4, {
    direction: vn,
    scrollbarVisibility: "hover",
    maxHeight: x,
    contentStyle: Z ? qPe.wordWrap : vn === "horizontal" ? qPe.horizontal : void 0,
    children: Gt
  }) : Gt, e[103] = Gt, e[104] = vn, e[105] = x, e[106] = On, e[107] = Z, e[108] = Bn) : Bn = e[108];
  const pr = Bn,
    on = we || void 0;
  let zn;
  e[109] !== pr || e[110] !== Me.className || e[111] !== Me.style || e[112] !== ht ? (zn = Cpe("div", {
    className: Me.className,
    style: Me.style,
    children: [ht, pr]
  }), e[109] = pr, e[110] = Me.className, e[111] = Me.style, e[112] = ht, e[113] = zn) : zn = e[113];
  let gn;
  return e[114] !== dn || e[115] !== g || e[116] !== ut.className || e[117] !== ut.style || e[118] !== on || e[119] !== zn ? (gn = Cpe("div", {
    ref: K,
    className: ut.className,
    "data-has-header": on,
    style: ut.style,
    ...g,
    children: [dn, zn]
  }), e[114] = dn, e[115] = g, e[116] = ut.className, e[117] = ut.style, e[118] = on, e[119] = zn, e[120] = gn) : gn = e[120], gn;
}
var FCr,
  OCr,
  zCr,
  Izt,
  BCr,
  Nzt,
  qCr,
  UCr,
  GCr,
  qPe,
  WCr,
  UPe,
  HCr,
  VCr,
  ZCr = Te({
    "CodeBlock.tsx"() {
      "use strict";

      zo(), g1(), Li(), $me(), VB(), ZCi(), P2r(), BT(), dDt(), r7i(), FCr = Zyr(() => Promise.resolve().then(() => (iSi(), fCr)), r => r.DefaultCode), OCr = FCr.Component, zCr = {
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
      }, Izt = Ffi("plain"), BCr = Izt.Provider, i(NCr, "DefaultCodeFallback"), i(RCr, "_temp"), Nzt = {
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
      }, qCr = {
        base: {
          kMwMTN: "ui-19aaqeu",
          khDVqt: "ui-uxw1ft",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          $$css: !0
        }
      }, UCr = {
        base: {
          kMwMTN: "ui-4b2ntj",
          khDVqt: "ui-uxw1ft",
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, GCr = {
        base: {
          kVAEAm: "ui-1n2onr6",
          $$css: !0
        }
      }, qPe = {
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
      }, i(Tzt, "codeBlockHorizontalScrollContentStyleForProps"), WCr = {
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
      }, UPe = {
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
      }, i(FPe, "codeBlockRootStyleForProps"), i(MCr, "codeBlockHeaderStyleForProps"), i(PCr, "codeBlockFilenameStyleForProps"), i(jCr, "codeBlockLineRangeStyleForProps"), i(OPe, "codeBlockContentStyleForProps"), i(zPe, "codeBlockCopyOverlayStyleForProps"), i(BPe, "codeBlockCopyButtonStyleForProps"), i(uge, "codeBlockCopyButtonPlateStyleForProps"), HCr = {
        backgroundColor: "transparent",
        minHeight: 0,
        width: "max-content",
        minWidth: "100%"
      }, VCr = {
        backgroundColor: "transparent",
        minHeight: 0,
        width: "100%",
        minWidth: 0
      }, i(LCr, "getFileExtension"), i(DCr, "getFileName"), i($zt, "CodeBlock");
    }
  });
function KCr(r) {
  if ("default" in r) return r.default;
  var e = r.type,
    a = Array.isArray(e) ? e[0] : e;
  if (typeof a != "string") return a.enum[0];
  switch (a) {
    case "boolean":
      return !1;
    case "string":
      return "";
    case "number":
      return 0;
    case "object":
      return {};
  }
}
function XCr(r) {
  for (var e = 0; e < QPe.length; e++) for (var a = QPe[e], s = 0; s < a.blocks.length; s++) {
    var l = a.blocks[s];
    if (r >= l[0] && r <= l[1]) return a.name;
  }
  return null;
}
function Rzt(r) {
  for (var e = 0; e < bge.length; e += 2) if (r >= bge[e] && r <= bge[e + 1]) return !0;
  return !1;
}
function YCr(r) {
  if (r instanceof ov) return r;
  throw new Error("Expected symbolNode but got " + String(r) + ".");
}
function JCr(r) {
  if (r instanceof dq) return r;
  throw new Error("Expected span<HtmlDomNode> but got " + String(r) + ".");
}
function QCr(r, e) {
  PC[r] = e;
}
function GPe(r, e, a) {
  if (!PC[e]) throw new Error("Font metrics not found for font: " + e + ".");
  var s = r.charCodeAt(0),
    l = PC[e][s];
  if (!l && r[0] in nBt && (s = nBt[r[0]].charCodeAt(0), l = PC[e][s]), !l && a === "text" && Rzt(s) && (l = PC[e][77]), l) return {
    depth: l[0],
    height: l[1],
    italic: l[2],
    skew: l[3],
    width: l[4]
  };
}
function e7r(r) {
  var e;
  if (r >= 5 ? e = 0 : r >= 3 ? e = 1 : e = 2, !nje[e]) {
    var a = nje[e] = {
      cssEmPerMu: wge.quad[e] / 18
    };
    for (var s in wge) wge.hasOwnProperty(s) && (a[s] = wge[s][e]);
  }
  return nje[e];
}
function Ee(r, e, a, s, l, u) {
  mm[r][l] = {
    font: e,
    group: a,
    replace: s
  }, u && s && (mm[r][s] = mm[r][l]);
}
function ka(r) {
  for (var {
      type: e,
      names: a,
      props: s,
      handler: l,
      htmlBuilder: u,
      mathmlBuilder: p
    } = r, m = {
      type: e,
      numArgs: s.numArgs,
      argTypes: s.argTypes,
      allowedInArgument: !!s.allowedInArgument,
      allowedInText: !!s.allowedInText,
      allowedInMath: s.allowedInMath === void 0 ? !0 : s.allowedInMath,
      numOptionalArgs: s.numOptionalArgs || 0,
      infix: !!s.infix,
      primitive: !!s.primitive,
      handler: l
    }, b = 0; b < a.length; ++b) mBt[a[b]] = m;
  e && (u && (Age[e] = u), p && (Tge[e] = p));
}
function PP(r) {
  var {
    type: e,
    htmlBuilder: a,
    mathmlBuilder: s
  } = r;
  ka({
    type: e,
    names: [],
    props: {
      numArgs: 0
    },
    handler() {
      throw new Error("Should never be called.");
    },
    htmlBuilder: a,
    mathmlBuilder: s
  });
}
function dge(r, e) {
  var a = _i(["base"], r, e),
    s = _i(["strut"]);
  return s.style.height = Wi(a.height + a.depth), a.depth && (s.style.verticalAlign = Wi(-a.depth)), a.children.unshift(s), a;
}
function WPe(r, e) {
  var a = null;
  r.length === 1 && r[0].type === "tag" && (a = r[0].tag, r = r[0].body);
  var s = Dg(r, e, "root"),
    l;
  s.length === 2 && s[1].hasClass("tag") && (l = s.pop());
  for (var u = [], p = [], m = 0; m < s.length; m++) if (p.push(s[m]), s[m].hasClass("mbin") || s[m].hasClass("mrel") || s[m].hasClass("allowbreak")) {
    for (var b = !1; m < s.length - 1 && s[m + 1].hasClass("mspace") && !s[m + 1].hasClass("newline");) m++, p.push(s[m]), s[m].hasClass("nobreak") && (b = !0);
    b || (u.push(dge(p, e)), p = []);
  } else s[m].hasClass("newline") && (p.pop(), p.length > 0 && (u.push(dge(p, e)), p = []), u.push(s[m]));
  p.length > 0 && u.push(dge(p, e));
  var g;
  a ? (g = dge(Dg(a, e, !0), e), g.classes = ["tag"], u.push(g)) : l && u.push(l);
  var _ = _i(["katex-html"], u);
  if (_.setAttribute("aria-hidden", "true"), g) {
    var k = g.children[0];
    k.style.height = Wi(_.height + _.depth), _.depth && (k.style.verticalAlign = Wi(-_.depth));
  }
  return _;
}
function Mzt(r) {
  return new uq(r);
}
function HPe(r) {
  if (!r) return !1;
  if (r.type === "mi" && r.children.length === 1) {
    var e = r.children[0];
    return e instanceof tg && e.text === ".";
  } else if (r.type === "mo" && r.children.length === 1 && r.getAttribute("separator") === "true" && r.getAttribute("lspace") === "0em" && r.getAttribute("rspace") === "0em") {
    var a = r.children[0];
    return a instanceof tg && a.text === ",";
  } else return !1;
}
function Pzt(r, e, a, s, l) {
  var u = cv(r, a),
    p;
  u.length === 1 && u[0] instanceof Ri && U7r.has(u[0].type) ? p = u[0] : p = new Ri("mrow", u);
  var m = new Ri("annotation", [new tg(e)]);
  m.setAttribute("encoding", "application/x-tex");
  var b = new Ri("semantics", [p, m]),
    g = new Ri("math", [b]);
  g.setAttribute("xmlns", "http://www.w3.org/1998/Math/MathML"), s && g.setAttribute("display", "block");
  var _ = l ? "katex" : "katex-mathml";
  return _i([_], [g]);
}
function jc(r, e) {
  if (!r || r.type !== e) throw new Error("Expected node of type " + e + ", but got " + (r ? "node of type " + r.type : String(r)));
  return r;
}
function pge(r) {
  var e = mge(r);
  if (!e) throw new Error("Expected node of symbol group type, but got " + (r ? "node of type " + r.type : String(r)));
  return e;
}
function mge(r) {
  return r && (r.type === "atom" || I7r.hasOwnProperty(r.type)) ? r : null;
}
function jzt(r, e) {
  var a = Dg(r.body, e, !0);
  return _i([r.mclass], a, e);
}
function Lzt(r, e) {
  var a,
    s = cv(r.body, e);
  return r.mclass === "minner" ? a = new Ri("mpadded", s) : r.mclass === "mord" ? r.isCharacterBox ? (a = s[0], a.type = "mi") : a = new Ri("mi", s) : (r.isCharacterBox ? (a = s[0], a.type = "mo") : a = new Ri("mo", s), r.mclass === "mbin" ? (a.attributes.lspace = "0.22em", a.attributes.rspace = "0.22em") : r.mclass === "mpunct" ? (a.attributes.lspace = "0em", a.attributes.rspace = "0.17em") : r.mclass === "mopen" || r.mclass === "mclose" ? (a.attributes.lspace = "0em", a.attributes.rspace = "0em") : r.mclass === "minner" && (a.attributes.lspace = "0.0556em", a.attributes.width = "+0.1111em")), a;
}
function t7r(r, e, a) {
  var s = J7r[r];
  switch (s) {
    case "\\\\cdrightarrow":
    case "\\\\cdleftarrow":
      return a.callFunction(s, [e[0]], [e[1]]);
    case "\\uparrow":
    case "\\downarrow":
      {
        var l = a.callFunction("\\\\cdleft", [e[0]], []),
          u = {
            type: "atom",
            text: s,
            mode: "math",
            family: "rel"
          },
          p = a.callFunction("\\Big", [u], []),
          m = a.callFunction("\\\\cdright", [e[1]], []),
          b = {
            type: "ordgroup",
            mode: "math",
            body: [l, p, m]
          };
        return a.callFunction("\\\\cdparent", [b], []);
      }
    case "\\\\cdlongequal":
      return a.callFunction("\\\\cdlongequal", [], []);
    case "\\Vert":
      {
        var g = {
          type: "textord",
          text: "\\Vert",
          mode: "math"
        };
        return a.callFunction("\\Big", [g], []);
      }
    default:
      return {
        type: "textord",
        text: " ",
        mode: "math"
      };
  }
}
function n7r(r) {
  var e = [];
  for (r.gullet.beginGroup(), r.gullet.macros.set("\\cr", "\\\\\\relax"), r.gullet.beginGroup();;) {
    e.push(r.parseExpression(!1, "\\\\")), r.gullet.endGroup(), r.gullet.beginGroup();
    var a = r.fetch().text;
    if (a === "&" || a === "\\\\") r.consume();else if (a === "\\end") {
      e[e.length - 1].length === 0 && e.pop();
      break;
    } else throw new Fi("Expected \\\\ or \\cr or \\end", r.nextToken);
  }
  for (var s = [], l = [s], u = 0; u < e.length; u++) {
    for (var p = e[u], m = ABt(), b = 0; b < p.length; b++) if (!TBt(p[b])) m.body.push(p[b]);else {
      s.push(m), b += 1;
      var g = pge(p[b]).text,
        _ = new Array(2);
      if (_[0] = {
        type: "ordgroup",
        mode: "math",
        body: []
      }, _[1] = {
        type: "ordgroup",
        mode: "math",
        body: []
      }, !"=|.".includes(g)) if ("<>AV".includes(g)) for (var k = 0; k < 2; k++) {
        for (var x = !0, C = b + 1; C < p.length; C++) {
          if (Q7r(p[C], g)) {
            x = !1, b = C;
            break;
          }
          if (TBt(p[C])) throw new Fi("Missing a " + g + " character to complete a CD arrow.", p[C]);
          _[k].body.push(p[C]);
        }
        if (x) throw new Fi("Missing a " + g + " character to complete a CD arrow.", p[b]);
      } else throw new Fi('Expected one of "<>AV=|." after @', p[b]);
      var E = t7r(g, _, r),
        A = {
          type: "styling",
          body: [E],
          mode: "math",
          style: "display"
        };
      s.push(A), m = ABt();
    }
    u % 2 === 0 ? s.push(m) : s.shift(), s = [], l.push(s);
  }
  r.gullet.endGroup(), r.gullet.endGroup();
  var $ = new Array(l[0].length).fill({
    type: "align",
    align: "c",
    pregap: .25,
    postgap: .25
  });
  return {
    type: "array",
    mode: "math",
    body: l,
    arraystretch: 1,
    addJot: !0,
    rowGaps: [null],
    cols: $,
    colSeparationType: "CD",
    hLinesBeforeRow: new Array(l.length + 1).fill([])
  };
}
function fge(r, e) {
  var a = mge(r);
  if (a && u9r.has(a.text)) return a;
  throw a ? new Fi("Invalid delimiter '" + a.text + "' after '" + e.funcName + "'", r) : new Fi("Invalid delimiter type '" + r.type + "'", r);
}
function Dzt(r) {
  if (!r.body) throw new Error("Bug: The leftright ParseNode wasn't fully parsed.");
}
function RC(r) {
  for (var {
      type: e,
      names: a,
      props: s,
      handler: l,
      htmlBuilder: u,
      mathmlBuilder: p
    } = r, m = {
      type: e,
      numArgs: s.numArgs || 0,
      allowedInText: !1,
      numOptionalArgs: 0,
      handler: l
    }, b = 0; b < a.length; ++b) qBt[a[b]] = m;
  u && (Age[e] = u), p && (Tge[e] = p);
}
function gt(r, e) {
  UBt[r] = e;
}
function Fzt(r) {
  var e = [];
  r.consumeSpaces();
  var a = r.fetch().text;
  for (a === "\\relax" && (r.consume(), r.consumeSpaces(), a = r.fetch().text); a === "\\hline" || a === "\\hdashline";) r.consume(), e.push(a === "\\hdashline"), r.consumeSpaces(), a = r.fetch().text;
  return e;
}
function VPe(r) {
  if (!r.includes("ed")) return !r.includes("*");
}