function suv(e) {
  switch (e) {
    case "primary":
      return TG.hoverPrimary;
    case "secondary":
      return TG.hoverSecondary;
    case "yellow":
      return TG.hoverYellow;
    case "red":
      return TG.hoverRed;
    case "green":
      return TG.hoverGreen;
    case "cyan":
      return TG.hoverCyan;
    case "blue":
      return TG.hoverBlue;
    case "magenta":
      return TG.hoverMagenta;
    case "orange":
      return TG.hoverOrange;
    case "purple":
      return TG.hoverPurple;
    case "git-added":
      return TG.hoverGitAdded;
    case "git-removed":
      return TG.hoverGitRemoved;
    case "brand":
      return TG.hoverBrand;
  }
}
function Ode(e) {
  const t = Qlv(114);
  let n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F;
  t[0] !== e ? ({
    children: n,
    variant: w,
    color: E,
    appearance: x,
    emphasis: A,
    iconOnly: M,
    size: D,
    onClick: p,
    onClose: g,
    closeReveal: L,
    closeLabel: r,
    selected: v,
    icon: o,
    leadingContent: l,
    supplemental: y,
    keyboardHint: a,
    disabled: O,
    title: F,
    className: i,
    style: b,
    rootStyle: f,
    leadingStyle: u,
    labelStyle: c,
    ref: s,
    ...h
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p, t[12] = g, t[13] = f, t[14] = v, t[15] = b, t[16] = y, t[17] = w, t[18] = E, t[19] = x, t[20] = A, t[21] = M, t[22] = D, t[23] = L, t[24] = O, t[25] = F) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11], g = t[12], f = t[13], v = t[14], b = t[15], y = t[16], w = t[17], E = t[18], x = t[19], A = t[20], M = t[21], D = t[22], L = t[23], O = t[24], F = t[25]);
  const H = w === void 0 ? "ghost" : w,
    B = E === void 0 ? "primary" : E,
    G = x === void 0 ? "default" : x,
    j = A === void 0 ? "fill" : A,
    q = M === void 0 ? !1 : M,
    z = D === void 0 ? "md" : D,
    Y = L === void 0 ? "static" : L,
    Z = O === void 0 ? !1 : O;
  let X;
  t[26] !== g ? (X = et => {
    et.stopPropagation(), g?.();
  }, t[26] = g, t[27] = X) : X = t[27];
  const K = X;
  let Q;
  t[28] !== h || t[29] !== g ? (Q = et => {
    h.onKeyDown?.(et), !(et.defaultPrevented || !g || et.key !== "Backspace" && et.key !== "Delete") && (et.preventDefault(), g());
  }, t[28] = h, t[29] = g, t[30] = Q) : Q = t[30];
  const te = Q,
    ee = !!p,
    ne = H === "ghost" && j === "border",
    oe = !!g && Y === "hover-swap",
    ce = oe ? "hover-swap" : "static",
    le = z === "sm" ? NI.sizeSm : NI.sizeMd,
    ue = H === "ghost" ? NI.variantGhost : NI.variantFilled;
  let de;
  t[31] !== G || t[32] !== i || t[33] !== B || t[34] !== Z || t[35] !== q || t[36] !== ne || t[37] !== ee || t[38] !== oe || t[39] !== g || t[40] !== f || t[41] !== v || t[42] !== z || t[43] !== b || t[44] !== le || t[45] !== ue || t[46] !== H ? (de = qr({
    rootClass: "ui-pill",
    stylexStyles: [NI.base, le, ue, H === "filled" ? ruv(B) : null, H === "ghost" && ee && !Z ? NI.ghostInteractive : null, H === "ghost" && ee && v && !ne ? NI.ghostSelected : null, H === "filled" && ee && !Z ? NI.filledInteractive : null, ne ? Z ? NI.emphasisBorderDisabled : NI.emphasisBorder : null, ne && ee && v ? NI.emphasisBorderSelectedText : null, G === "success" ? NI.appearanceSuccess : null, G === "primary" ? NI.appearancePrimary : null, g && !oe && !q ? NI.withClose : null, oe && !q ? [Wuu, NI.closeRevealSwapRoot] : null, q ? [NI.iconOnly, z === "sm" ? NI.iconOnlySm : NI.iconOnlyMd] : null, Z ? NI.disabled : null, f],
    className: i,
    style: b
  }), t[31] = G, t[32] = i, t[33] = B, t[34] = Z, t[35] = q, t[36] = ne, t[37] = ee, t[38] = oe, t[39] = g, t[40] = f, t[41] = v, t[42] = z, t[43] = b, t[44] = le, t[45] = ue, t[46] = H, t[47] = de) : de = t[47];
  const pe = de;
  let fe, me, Ce, ye, ke, Re, Ne;
  if (t[48] !== n || t[49] !== r || t[50] !== B || t[51] !== ce || t[52] !== K || t[53] !== o || t[54] !== q || t[55] !== ee || t[56] !== a || t[57] !== c || t[58] !== l || t[59] !== u || t[60] !== g || t[61] !== z || t[62] !== y || t[63] !== H) {
    const et = Pn(Jlv()),
      Qe = Pn(euv(), u),
      lt = Pn(tuv(), c),
      xe = {
        className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx ui-2lah0s ui-4b2ntj"
      },
      rt = Pn(nuv(H, ce)),
      Ue = Pn(iuv({
        color: B,
        size: z,
        reveal: ce
      }));
    fe = o && RPe(ki, {
      name: o,
      size: "sm",
      className: ri("ui-pill__icon", et.className),
      style: et.style,
      "aria-hidden": !0
    }), me = l && RPe("span", {
      className: ri("ui-pill__leading", Qe.className),
      style: Qe.style,
      children: l
    }), Ce = !q && y?.placement === "leading" ? RPe("span", {
      className: ri("ui-pill__supplemental", xe.className),
      "data-placement": "leading",
      style: xe.style,
      children: y.content
    }) : null, ye = q ? null : RPe("span", {
      className: ri("ui-pill__label", lt.className),
      style: lt.style,
      children: n
    }), ke = !q && y?.placement === "trailing" ? RPe("span", {
      className: ri("ui-pill__supplemental", xe.className),
      "data-placement": "trailing",
      style: xe.style,
      children: y.content
    }) : null, Re = !q && a && RPe("span", {
      className: ri("ui-pill__hint", rt.className),
      style: rt.style,
      children: a
    }), Ne = !q && g && RPe("button", {
      type: "button",
      className: ri("ui-pill__close", Ue.className),
      style: Ue.style,
      tabIndex: ee ? -1 : void 0,
      onMouseDown: ouv,
      onClick: K,
      "aria-label": r ?? `Remove ${typeof n == "string" ? n : "item"}`,
      children: RPe(ki, {
        name: "close",
        size: "sm",
        "aria-hidden": !0
      })
    }), t[48] = n, t[49] = r, t[50] = B, t[51] = ce, t[52] = K, t[53] = o, t[54] = q, t[55] = ee, t[56] = a, t[57] = c, t[58] = l, t[59] = u, t[60] = g, t[61] = z, t[62] = y, t[63] = H, t[64] = fe, t[65] = me, t[66] = Ce, t[67] = ye, t[68] = ke, t[69] = Re, t[70] = Ne;
  } else fe = t[64], me = t[65], Ce = t[66], ye = t[67], ke = t[68], Re = t[69], Ne = t[70];
  let Ke;
  t[71] !== fe || t[72] !== me || t[73] !== Ce || t[74] !== ye || t[75] !== ke || t[76] !== Re || t[77] !== Ne ? (Ke = Xlv(Zlv, {
    children: [fe, me, Ce, ye, ke, Re, Ne]
  }), t[71] = fe, t[72] = me, t[73] = Ce, t[74] = ye, t[75] = ke, t[76] = Re, t[77] = Ne, t[78] = Ke) : Ke = t[78];
  const qe = Ke;
  if (ee) {
    const et = h["aria-expanded"] === void 0 ? v ?? h["aria-pressed"] : h["aria-pressed"],
      Qe = v === void 0 ? h["data-selected"] : v || void 0,
      lt = G === "default" ? void 0 : G,
      xe = ne ? "border" : void 0,
      rt = q || void 0,
      Ue = oe && !q ? "hover-swap" : void 0,
      mt = Z || void 0;
    let at;
    return t[79] !== B || t[80] !== qe || t[81] !== Z || t[82] !== s || t[83] !== te || t[84] !== h || t[85] !== p || t[86] !== pe.className || t[87] !== pe.style || t[88] !== z || t[89] !== et || t[90] !== Qe || t[91] !== lt || t[92] !== xe || t[93] !== rt || t[94] !== Ue || t[95] !== mt || t[96] !== F || t[97] !== H ? (at = RPe("button", {
      ...h,
      "aria-pressed": et,
      className: pe.className,
      style: pe.style,
      "data-selected": Qe,
      "data-variant": H,
      "data-color": B,
      "data-appearance": lt,
      "data-emphasis": xe,
      "data-icon-only": rt,
      "data-pill-close-reveal": Ue,
      "data-size": z,
      title: F,
      type: "button",
      onClick: p,
      onKeyDown: te,
      disabled: Z,
      "data-disabled": mt,
      ref: s,
      children: qe
    }), t[79] = B, t[80] = qe, t[81] = Z, t[82] = s, t[83] = te, t[84] = h, t[85] = p, t[86] = pe.className, t[87] = pe.style, t[88] = z, t[89] = et, t[90] = Qe, t[91] = lt, t[92] = xe, t[93] = rt, t[94] = Ue, t[95] = mt, t[96] = F, t[97] = H, t[98] = at) : at = t[98], at;
  }
  const je = G === "default" ? void 0 : G,
    it = ne ? "border" : void 0,
    Ge = q || void 0,
    Xe = oe && !q ? "hover-swap" : void 0,
    Be = Z || void 0;
  let dt;
  return t[99] !== B || t[100] !== qe || t[101] !== s || t[102] !== h || t[103] !== pe.className || t[104] !== pe.style || t[105] !== z || t[106] !== je || t[107] !== it || t[108] !== Ge || t[109] !== Xe || t[110] !== Be || t[111] !== F || t[112] !== H ? (dt = RPe("span", {
    ...h,
    className: pe.className,
    style: pe.style,
    "data-variant": H,
    "data-color": B,
    "data-appearance": je,
    "data-emphasis": it,
    "data-icon-only": Ge,
    "data-pill-close-reveal": Xe,
    "data-size": z,
    "data-disabled": Be,
    title: F,
    ref: s,
    children: qe
  }), t[99] = B, t[100] = qe, t[101] = s, t[102] = h, t[103] = pe.className, t[104] = pe.style, t[105] = z, t[106] = je, t[107] = it, t[108] = Ge, t[109] = Xe, t[110] = Be, t[111] = F, t[112] = H, t[113] = dt) : dt = t[113], dt;
}
function ouv(e) {
  e.preventDefault();
}
var Wuu,
  NI,
  Guu,
  juu,
  Vuu,
  r5i,
  TG,
  quu = W({
    "Pill.js"() {
      "use strict";

      I(), Ac(), mIi(), Tf(), yh(), ip(), Wuu = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, NI = {
        base: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kIxVMA: "ui-c8ce4q",
          ksF3WI: "ui-j5toj7",
          kYm2EN: "ui-16ti9za",
          kqGeR4: "ui-11hym3f",
          kB7OPa: "ui-9f619",
          kMv6JI: "ui-1acoasx",
          khDVqt: "ui-uxw1ft",
          k3XXqK: "ui-1t137rt",
          kfSwDN: "ui-87ps6o",
          khiITx: "ui-vmahel",
          kTUp5R: "ui-lh3980",
          $$css: !0
        },
        sizeSm: {
          kZKoxP: "ui-rar8zy",
          kE3dHu: "ui-yab65l",
          kpe85a: "ui-1yxiud8",
          kOIVth: "ui-11twubx",
          kGuDYH: "ui-1wm8ruf",
          $$css: !0
        },
        sizeMd: {
          kZKoxP: "ui-1m1144u",
          kE3dHu: "ui-yab65l",
          kpe85a: "ui-1yxiud8",
          kOIVth: "ui-11twubx",
          kGuDYH: "ui-11wthnw",
          $$css: !0
        },
        variantFilled: {
          kkrTdU: "ui-t0e3qv",
          $$css: !0
        },
        filledInteractive: {
          kkrTdU: "ui-1ypdohk",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          kKwaWg: "ui-18o3ruo ui-1h0tdrh",
          kMeerF: "ui-784prv",
          k3XXqK: "ui-1t137rt ui-9v5kkp",
          kjBf7l: "ui-1725o6r",
          kInvED: "ui-13iak60",
          $$css: !0
        },
        variantGhost: {
          kZKoxP: "ui-t7dq6l",
          kWkggS: "ui-jbqb8w",
          kMwMTN: "ui-19aaqeu",
          kEafiO: "ui-178xt8z",
          kWqL5O: "ui-s1s249",
          kt9PQ7: "ui-so031l",
          kZ1KPB: "ui-e0pwq",
          kPef9Z: "ui-13fuv20",
          kSWEuD: "ui-32b0ac",
          kfdmCh: "ui-1q0q8m5",
          k4WBpm: "ui-19ypqd9",
          kLZC3w: "ui-2kampu",
          k26BEO: "ui-hnkhp4",
          kL6WhQ: "ui-1jfuf7k",
          kaZRDh: "ui-1l09f48",
          kLKAdn: "ui-uve7l6",
          kGO01o: "ui-1rgtt3y",
          kE3dHu: "ui-o7x2bt",
          kpe85a: "ui-16b7oty",
          kOIVth: "ui-pkkfsy",
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-spwq11",
          k1ekBW: "ui-11xpdln",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-6tor67",
          kMeerF: "ui-784prv",
          k3XXqK: "ui-1t137rt ui-9v5kkp",
          kjBf7l: "ui-1725o6r",
          kInvED: "ui-13iak60",
          $$css: !0
        },
        ghostInteractive: {
          kkrTdU: "ui-1ypdohk",
          kWkggS: "ui-jbqb8w ui-1iuyybk",
          kMwMTN: "ui-19aaqeu ui-7gh5u8",
          kLZC3w: "ui-2kampu ui-fegzhi",
          k26BEO: "ui-hnkhp4 ui-168fb5i",
          kL6WhQ: "ui-1jfuf7k ui-4anaxw",
          kaZRDh: "ui-1l09f48 ui-1cyceph",
          k3aq6I: "ui-1c071of ui-1ado7jb ui-b93eig",
          $$css: !0
        },
        ghostSelected: {
          kWkggS: "ui-i07v4r",
          kMwMTN: "ui-1wd3ewq",
          kLZC3w: "ui-2kampu",
          k26BEO: "ui-hnkhp4",
          kL6WhQ: "ui-1jfuf7k",
          kaZRDh: "ui-1l09f48",
          $$css: !0
        },
        emphasisBorder: {
          kWkggS: null,
          kLZC3w: "ui-1aeic0j ui-fegzhi ui-qwkfv6 ui-1f42tlc ui-kyxzwk",
          k26BEO: "ui-141kqco ui-168fb5i ui-uevc4y ui-11wwgq3 ui-i53c11",
          kL6WhQ: "ui-17fyfba ui-4anaxw ui-azushb ui-sbfv97 ui-120uod5",
          kaZRDh: "ui-1arpupx ui-1cyceph ui-kmj9nt ui-bnlwhx ui-1ie8k9q",
          $$css: !0
        },
        emphasisBorderDisabled: {
          kLZC3w: "ui-1aeic0j",
          k26BEO: "ui-141kqco",
          kL6WhQ: "ui-17fyfba",
          kaZRDh: "ui-1arpupx",
          $$css: !0
        },
        emphasisBorderSelectedText: {
          kMwMTN: "ui-1wd3ewq",
          $$css: !0
        },
        closeRevealSwapRoot: {
          kVAEAm: "ui-1n2onr6",
          $$css: !0
        },
        appearanceSuccess: {
          kKwaWg: "ui-18o3ruo ui-n3cpwa",
          kWkggS: "ui-18wk26n ui-1xzgymm",
          kMwMTN: "ui-1w5rjie ui-16nzax1",
          kLZC3w: "ui-1v8p93f ui-1mys3cw",
          k26BEO: "ui-he5wa1 ui-3juqzo",
          kL6WhQ: "ui-16stqrj ui-1hhos8t",
          kaZRDh: "ui-1g4hjc ui-p0bt7o",
          $$css: !0
        },
        appearancePrimary: {
          kKwaWg: "ui-18o3ruo ui-n3cpwa",
          kWkggS: "ui-mak4db ui-1b0w63",
          kMwMTN: "ui-70xvah ui-19c5d5r",
          kLZC3w: "ui-1v8p93f ui-1mys3cw",
          k26BEO: "ui-he5wa1 ui-3juqzo",
          kL6WhQ: "ui-16stqrj ui-1hhos8t",
          kaZRDh: "ui-1g4hjc ui-p0bt7o",
          $$css: !0
        },
        withClose: {
          kpe85a: "ui-g31tg3",
          $$css: !0
        },
        iconOnly: {
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kOIVth: "ui-xhr3t",
          kOBAk4: "ui-1plog1",
          $$css: !0
        },
        iconOnlySm: {
          kzqmXN: "ui-1f0ij18",
          k7Eaqz: "ui-12jfd30",
          kZKoxP: "ui-rar8zy",
          kAzted: "ui-10v4ep9",
          $$css: !0
        },
        iconOnlyMd: {
          kzqmXN: "ui-6anfts",
          k7Eaqz: "ui-1ecxwyt",
          kZKoxP: "ui-1m1144u",
          kAzted: "ui-3zvfii",
          $$css: !0
        },
        colorPrimary: {
          kWkggS: "ui-i07v4r",
          kMwMTN: "ui-1wd3ewq",
          $$css: !0
        },
        colorSecondary: {
          kWkggS: "ui-i07v4r",
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        colorYellow: {
          kWkggS: "ui-t9f1jb",
          kMwMTN: "ui-1izesbo",
          $$css: !0
        },
        colorRed: {
          kWkggS: "ui-qhj6il",
          kMwMTN: "ui-1jh5svw",
          $$css: !0
        },
        colorGreen: {
          kWkggS: "ui-18wk26n",
          kMwMTN: "ui-1w5rjie",
          $$css: !0
        },
        colorCyan: {
          kWkggS: "ui-118nwij",
          kMwMTN: "ui-1d0l12",
          $$css: !0
        },
        colorBlue: {
          kWkggS: "ui-162gavy",
          kMwMTN: "ui-9mox06",
          $$css: !0
        },
        colorMagenta: {
          kWkggS: "ui-1u8ew47",
          kMwMTN: "ui-xjecij",
          $$css: !0
        },
        colorOrange: {
          kWkggS: "ui-16tgz1k",
          kMwMTN: "ui-11pqmr",
          $$css: !0
        },
        colorPurple: {
          kWkggS: "ui-f7e430",
          kMwMTN: "ui-169g1at",
          $$css: !0
        },
        colorGitAdded: {
          kWkggS: "ui-18wk26n",
          kMwMTN: "ui-t1zr94",
          $$css: !0
        },
        colorGitRemoved: {
          kWkggS: "ui-qhj6il",
          kMwMTN: "ui-r243le",
          $$css: !0
        },
        colorBrand: {
          kWkggS: "ui-19ekdza",
          kMwMTN: "ui-v3vxec",
          $$css: !0
        },
        disabled: {
          kkrTdU: "ui-1h6gzvc",
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        }
      }, Guu = {
        base: {
          kmuXW: "ui-2lah0s",
          kMwMTN: "ui-1heor9g",
          $$css: !0
        }
      }, juu = {
        base: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, Vuu = {
        base: {
          kmuXW: "ui-2lah0s",
          kMwMTN: "ui-1heor9g",
          $$css: !0
        }
      }, r5i = {
        base: {
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        variantGhost: {
          kMwMTN: "ui-eou788",
          $$css: !0
        },
        swapFade: {
          kSiTet: "ui-10imczk",
          k1ekBW: "ui-19991ni",
          kIyJzY: "ui-gdialr",
          kAMwcw: "ui-6ekqhr",
          $$css: !0
        }
      }, TG = {
        base: {
          kysU6D: "ui-jyslct",
          kWkggS: "ui-jbqb8w",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          kMwMTN: "ui-1heor9g",
          kkrTdU: "ui-1ypdohk",
          kB7OPa: "ui-9f619",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kIxVMA: "ui-c8ce4q",
          ksF3WI: "ui-j5toj7",
          kYm2EN: "ui-16ti9za",
          kqGeR4: "ui-11hym3f",
          k1ekBW: "ui-15406qy",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-6ekqhr",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        sizeSm: {
          kzqmXN: "ui-ek66a6",
          kZKoxP: "ui-1q5geii",
          $$css: !0
        },
        sizeMd: {
          kzqmXN: "ui-1pwdyn5",
          kZKoxP: "ui-1vatr1o",
          $$css: !0
        },
        hoverPrimary: {
          kWkggS: "ui-jbqb8w ui-1gwpfvk",
          $$css: !0
        },
        hoverSecondary: {
          kWkggS: "ui-jbqb8w ui-1iuyybk",
          $$css: !0
        },
        hoverYellow: {
          kWkggS: "ui-jbqb8w ui-irx7kj",
          ku685b: "ui-1spsku0",
          $$css: !0
        },
        hoverRed: {
          kWkggS: "ui-jbqb8w ui-1uds484",
          ku685b: "ui-1spsku0",
          $$css: !0
        },
        hoverGreen: {
          kWkggS: "ui-jbqb8w ui-8ghs3l",
          ku685b: "ui-1spsku0",
          $$css: !0
        },
        hoverCyan: {
          kWkggS: "ui-jbqb8w ui-1n539p5",
          ku685b: "ui-1spsku0",
          $$css: !0
        },
        hoverBlue: {
          kWkggS: "ui-jbqb8w ui-8glhz7",
          ku685b: "ui-1spsku0",
          $$css: !0
        },
        hoverMagenta: {
          kWkggS: "ui-jbqb8w ui-1i9qtiz",
          ku685b: "ui-1spsku0",
          $$css: !0
        },
        hoverOrange: {
          kWkggS: "ui-jbqb8w ui-1yo4qme",
          ku685b: "ui-1spsku0",
          $$css: !0
        },
        hoverPurple: {
          kWkggS: "ui-jbqb8w ui-1ir8tl1",
          ku685b: "ui-1spsku0",
          $$css: !0
        },
        hoverGitAdded: {
          kWkggS: "ui-jbqb8w ui-8ghs3l",
          ku685b: "ui-1spsku0",
          $$css: !0
        },
        hoverGitRemoved: {
          kWkggS: "ui-jbqb8w ui-1uds484",
          ku685b: "ui-1spsku0",
          $$css: !0
        },
        hoverBrand: {
          kWkggS: "ui-jbqb8w ui-1uq3evk",
          ku685b: "ui-1spsku0",
          $$css: !0
        },
        revealSwap: {
          kVAEAm: "ui-10l6tqk",
          kCIrl2: "ui-1s3hisn",
          k87sOh: "ui-wa60dl",
          k3aq6I: "ui-1cb1t30",
          kzqmXN: "ui-q08q9o",
          kZKoxP: "ui-jmh96e",
          kSiTet: "ui-g01cxk ui-108w9d8",
          kfzvcC: "ui-8u565s ui-1s9i1jt",
          kWkggS: "ui-gcd1z6",
          ku685b: null,
          k1ekBW: "ui-19991ni",
          kIyJzY: "ui-gdialr",
          kAMwcw: "ui-6ekqhr",
          $$css: !0
        }
      };
    }
  });
import { jsx as W_e, jsxs as tBs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as auv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as cuv, useState as nBs, useRef as luv } from "./react-runtime/react/esm-index-production.js";
function uuv(e) {
  const t = new Map();
  for (const n of e) t.set(n.id, new Set());
  return t;
}
function duv(e) {
  const t = [];
  for (const [n, i] of e) for (const r of i) t.push({
    kind: "grouped-category",
    groupId: n,
    categoryId: r
  });
  return t;
}
function huv(e) {
  if (typeof window > "u" || window.matchMedia === void 0) return () => {};
  const t = window.matchMedia(rBs);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function puv() {
  return typeof window < "u" && window.matchMedia !== void 0 && window.matchMedia(rBs).matches;
}
function muv() {
  if (!cuv(huv, puv, guv)) return uX() ? "\u2318\u23CE" : "^\u23CE";
}
function guv() {
  return !0;
}
function fuv(e) {
  const t = auv(47),
    {
      dialog: n
    } = e,
    {
      request: i,
      selectedSentiment: r,
      onClose: s,
      onSubmit: o
    } = n,
    a = r !== "up",
    c = a ? i.categoryGroups ?? iBs : iBs,
    l = c.length > 0;
  let u;
  t[0] !== i.categories || t[1] !== a ? (u = a ? i.categories ?? [] : [], t[0] = i.categories, t[1] = a, t[2] = u) : u = t[2];
  const h = u,
    p = (r === "up" ? i.title : i.negativeTitle) ?? "Share feedback",
    [g, f] = nBs(""),
    [v, b] = nBs(_uv);
  let y;
  t[3] !== c ? (y = () => uuv(c), t[3] = c, t[4] = y) : y = t[4];
  const [w, E] = nBs(y),
    x = luv(null),
    A = muv();
  let M;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (M = ce => {
    b(le => {
      const ue = new Set(le);
      return ue.has(ce) ? ue.delete(ce) : ue.add(ce), ue;
    });
  }, t[5] = M) : M = t[5];
  const D = M;
  let L;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (L = (ce, le) => {
    E(ue => {
      const de = new Map(ue),
        pe = new Set(de.get(ce) ?? []),
        fe = !pe.has(le);
      return le === DAn ? fe ? (pe.clear(), pe.add(DAn)) : pe.delete(DAn) : fe ? (pe.delete(DAn), pe.add(le)) : pe.delete(le), de.set(ce, pe), de;
    });
  }, t[6] = L) : L = t[6];
  const O = L;
  let F;
  t[7] !== g || t[8] !== w || t[9] !== o || t[10] !== v || t[11] !== r || t[12] !== l ? (F = () => {
    const ce = l ? duv(w) : Array.from(v, vuv);
    o({
      sentiment: r,
      comment: g.trim(),
      categorySelections: ce
    });
  }, t[7] = g, t[8] = w, t[9] = o, t[10] = v, t[11] = r, t[12] = l, t[13] = F) : F = t[13];
  const H = F;
  let B;
  t[14] !== H ? (B = ce => {
    ce.key === "Enter" && (ce.metaKey || ce.ctrlKey) && (ce.preventDefault(), H());
  }, t[14] = H, t[15] = B) : B = t[15];
  const G = B;
  let j;
  t[16] !== s ? (j = ce => {
    ce || s();
  }, t[16] = s, t[17] = j) : j = t[17];
  let q;
  t[18] === Symbol.for("react.memo_cache_sentinel") ? (q = W_e(Ql.Close, {}), t[18] = q) : q = t[18];
  let z;
  t[19] !== p ? (z = W_e(Ql.Header, {
    title: p,
    children: q
  }), t[19] = p, t[20] = z) : z = t[20];
  let Y;
  t[21] === Symbol.for("react.memo_cache_sentinel") ? (Y = {
    className: "ui-78zum5 ui-dt5ytf ui-1oot3zn"
  }, t[21] = Y) : Y = t[21];
  let Z;
  t[22] !== h || t[23] !== w || t[24] !== c || t[25] !== v || t[26] !== l ? (Z = l ? c.map(ce => {
    const le = w.get(ce.id) ?? new Set();
    return tBs("div", {
      "data-group-id": ce.id,
      className: "ui-78zum5 ui-dt5ytf ui-ehausa",
      children: [W_e("span", {
        className: "ui-1wm8ruf ui-1yl5bsf ui-etkqiv",
        children: ce.prompt
      }), W_e("div", {
        className: "ui-78zum5 ui-1a02dak ui-pkkfsy",
        children: ce.categories.map(ue => W_e(Ode, {
          onClick: () => O(ce.id, ue.id),
          selected: le.has(ue.id),
          size: "md",
          variant: "ghost",
          children: ue.label
        }, ue.id))
      })]
    }, ce.id);
  }) : h.length > 0 ? W_e("div", {
    className: "ui-78zum5 ui-1a02dak ui-pkkfsy",
    children: h.map(ce => W_e(Ode, {
      onClick: () => D(ce.id),
      selected: v.has(ce.id),
      size: "md",
      variant: "ghost",
      children: ce.label
    }, ce.id))
  }) : null, t[22] = h, t[23] = w, t[24] = c, t[25] = v, t[26] = l, t[27] = Z) : Z = t[27];
  let X;
  t[28] !== l ? (X = l ? W_e("span", {
    className: "ui-1wm8ruf ui-1yl5bsf ui-etkqiv",
    children: "Anything else?"
  }) : null, t[28] = l, t[29] = X) : X = t[29];
  let K;
  t[30] === Symbol.for("react.memo_cache_sentinel") ? (K = ce => f(ce.target.value), t[30] = K) : K = t[30];
  const Q = i.commentPlaceholder ?? "Share details... (optional)";
  let te;
  t[31] !== g || t[32] !== G || t[33] !== Q ? (te = W_e(m_, {
    layout: "textarea",
    rootStyle: zuu.textareaGroup,
    size: "md",
    children: W_e(m_.Textarea, {
      "aria-label": "Share details",
      autoResize: !1,
      minRows: 4,
      onChange: K,
      onKeyDown: G,
      placeholder: Q,
      ref: x,
      value: g
    })
  }), t[31] = g, t[32] = G, t[33] = Q, t[34] = te) : te = t[34];
  let ee;
  t[35] !== Z || t[36] !== X || t[37] !== te ? (ee = tBs(Ql.Content, {
    className: Y.className,
    children: [Z, X, te]
  }), t[35] = Z, t[36] = X, t[37] = te, t[38] = ee) : ee = t[38];
  let ne;
  t[39] !== H || t[40] !== A ? (ne = W_e(Ql.Footer, {
    children: W_e(Sr, {
      kbs: A,
      onClick: H,
      size: "md",
      variant: "primary",
      children: "Submit"
    })
  }), t[39] = H, t[40] = A, t[41] = ne) : ne = t[41];
  let oe;
  return t[42] !== ee || t[43] !== ne || t[44] !== j || t[45] !== z ? (oe = tBs(Ql, {
    initialFocus: x,
    onOpenChange: j,
    open: !0,
    size: "lg",
    children: [z, ee, ne]
  }), t[42] = ee, t[43] = ne, t[44] = j, t[45] = z, t[46] = oe) : oe = t[46], oe;
}
function vuv(e) {
  return {
    kind: "category",
    categoryId: e
  };
}
function _uv() {
  return new Set();
}
var DAn,
  iBs,
  zuu,
  rBs,
  buv = W({
    "TurnFeedbackShareDialog.js"() {
      "use strict";

      I(), ODe(), kX(), quu(), Sde(), pw(), DAn = "none", iBs = [], zuu = {
        textareaGroup: {
          kAzted: "ui-1edz59j",
          kskxy: "ui-1xiyphd",
          $$css: !0
        }
      }, rBs = "(hover: none) and (pointer: coarse)";
    }
  });
function PAn(e) {
  return e.kind === "workGroup" && e.presentation === "project" && e.state.kind === "active";
}
function Kuu({
  rows: e,
  status: t,
  expandedActivityGroupRowIds: n
}) {
  const i = oBs(e);
  if (i !== void 0 && PAn(i) && i.precedesSentMessage !== !0) return {
    kind: "statusInProjectGroup",
    rowId: i.rowId
  };
  const r = Cuv(e, n);
  if (r !== void 0 && (t.priority === "running" || t.priority === "generating") && t.sourceIds.some(o => r.sourceIds.includes(o))) return {
    kind: "suppressed"
  };
  const s = wuv(e);
  return s?.presentation === "project" ? {
    kind: "statusInTurnActions",
    rowId: s.rowId
  } : r?.kind === "activityGroup" && t.priority === "planning" ? {
    kind: "planningInGroup",
    rowId: r.rowId
  } : s !== void 0 ? {
    kind: "statusInTurnActions",
    rowId: s.rowId
  } : {
    kind: "tailRow"
  };
}
function yuv(e) {
  return Suv(e).filter(t => !(t.kind === "workGroup" && t.rows.length === 0 && t.tailStatus === void 0));
}
function Suv({
  rows: e,
  status: t,
  expandedActivityGroupRowIds: n
}) {
  const i = Euv(e.filter(c => c.kind !== "tailStatus").map(kuv), t?.isReconnecting === !0);
  if (t === void 0) return Ruv(i);
  const r = Kuu({
      rows: i,
      status: t,
      expandedActivityGroupRowIds: n
    }),
    s = s5i(i),
    o = Tuv(i, n),
    a = {
      ...Yuu(t),
      ...(s === void 0 ? {} : {
        activatesWorkGroup: Xuu(s)
      }),
      ...(o === void 0 ? {} : {
        activatesActivityGroup: Xuu(o)
      })
    };
  switch (r.kind) {
    case "suppressed":
      return i;
    case "statusInProjectGroup":
      return i.map(c => c.rowId === r.rowId && PAn(c) ? {
        ...c,
        tailStatus: Yuu(t)
      } : c);
    case "statusInTurnActions":
      return i.map(c => c.rowId === r.rowId && c.kind === "turnActions" ? {
        ...c,
        tailStatus: a
      } : c);
    case "planningInGroup":
      return i.map(c => c.rowId === r.rowId && c.kind === "activityGroup" ? {
        ...c,
        trailingPlanningStatus: {
          ...a,
          priority: "planning"
        }
      } : c);
    case "tailRow":
      {
        const c = {
          kind: "tailStatus",
          rowId: o5i,
          sourceIds: t.sourceIds,
          status: a
        };
        return Suu(i, [c]);
      }
    default:
      return r;
  }
}
function Yuu(e) {
  return {
    action: e.action,
    loading: !0,
    priority: e.priority,
    ...(e.detail === void 0 ? {} : {
      detail: e.detail
    }),
    ...(e.awaitCountdown === void 0 ? {} : {
      awaitCountdown: e.awaitCountdown
    })
  };
}
function Xuu(e) {
  return {
    rowId: e.rowId,
    sourceIds: e.sourceIds
  };
}
function kuv(e) {
  if (e.kind === "turnActions" && e.tailStatus !== void 0) {
    const {
      tailStatus: t,
      ...n
    } = e;
    return n;
  }
  if (PAn(e) && e.tailStatus !== void 0) {
    const {
      tailStatus: t,
      ...n
    } = e;
    return n;
  }
  return e;
}
function sBs(e) {
  let t = e.length - 1;
  for (; t >= 0 && XBi(e[t]);) t -= 1;
  return t;
}
function wuv(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const n = e[t];
    if (!XBi(n)) return;
    if (n.kind === "turnActions") return n;
  }
}
function oBs(e) {
  const t = sBs(e);
  return t >= 0 ? e[t] : void 0;
}
function s5i(e) {
  for (let t = sBs(e); t >= 0; t -= 1) {
    const n = e[t];
    if (PAn(n)) return n;
    if (pBi(n)) return;
  }
}
function Zuu(e) {
  const t = oBs(e);
  return t?.kind === "activityGroup" && t.isActiveTail === !0 ? t : void 0;
}
function Cuv(e, t) {
  const n = Zuu(e) ?? s5i(e);
  return n !== void 0 && t.has(n.rowId) ? n : void 0;
}
function Tuv(e, t) {
  const n = Zuu(e);
  return n === void 0 || t.has(n.rowId) ? void 0 : n;
}
function Euv(e, t) {
  if (!t) return e;
  const n = [...e],
    i = oBs(n);
  if (i === void 0) return n;
  const r = n.lastIndexOf(i);
  if (r < 0) return n;
  if (Iuv(i)) return n.splice(r, 1), n;
  if (i.kind === "activityGroup") {
    const s = xuv(i.items);
    if (s.length === i.items.length) return n;
    if (s.length === 0) return n.splice(r, 1), n;
    n[r] = {
      ...i,
      items: s,
      sourceIds: s.flatMap(o => [...o.sourceIds]),
      isStreaming: !1
    };
  }
  return n;
}
function Iuv(e) {
  switch (e.kind) {
    case "toolPlaceholder":
      return e.entry.isStreaming === !0;
    case "activity":
      return e.entry.step.type === "tool-call" && e.entry.isStreaming === !0;
    default:
      return !1;
  }
}
function xuv(e) {
  return e.length === 0 || !Auv(e[e.length - 1]) ? e : e.slice(0, -1);
}
function Auv(e) {
  return (e.kind === "toolPlaceholder" || e.step.type === "tool-call") && e.isStreaming === !0;
}
function Ruv(e) {
  const t = sBs(e);
  return e.flatMap((n, i) => i === t && PAn(n) && n.rows.length === 1 ? n.rows : n);
}
var o5i,
  Quu = W({
    "tail-status-placement.js"() {
      "use strict";

      I(), Lde(), RAn(), o5i = "tail-status:current";
    }
  });
function aBs(e) {
  return Juu.has(e.kind);
}
function cBs(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const n = e[t];
    if (n !== void 0 && !aBs(n)) return n;
  }
}
function Muv(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const n = e[t];
    if (n === void 0 || n.kind === "hostRow" || aBs(n)) continue;
    if (!F_e(n)) return lBs;
    const i = e[t - 1];
    return {
      endsInSteerBubble: !0,
      clipRowId: i !== void 0 && i.kind === "assistantMarkdown" && i.entry.isStreaming === !0 ? i.rowId : void 0
    };
  }
  return lBs;
}
var Juu,
  lBs,
  edu = W({
    "transcript-tail-chrome.js"() {
      "use strict";

      I(), Lde(), Juu = new Set(["endOfTurnSummary", "tailStatus", "timeBoundary", "turnActions", "unreadDivider", "workInProgressHeader"]), lBs = {
        endsInSteerBubble: !1,
        clipRowId: void 0
      };
    }
  });
function Duv(e) {
  return e.message === void 0 && !e.isReconnecting ? dBs : {
    visible: !1,
    canCancel: e.canCancel,
    canViewOutput: e.canViewOutput,
    ...(e.message !== void 0 ? {
      message: e.message
    } : {}),
    ...(e.messageUpdatesInPlace ? {
      messageUpdatesInPlace: !0
    } : {}),
    ...(e.isInterrupting ? {
      isInterrupting: !0
    } : {}),
    ...(e.isReconnecting ? {
      isReconnecting: !0
    } : {})
  };
}
function tdu(e, t) {
  if (e === t) return !0;
  if (e === void 0 || t === void 0) return !1;
  const {
    action: n,
    detail: i,
    loading: r,
    priority: s,
    canCancel: o,
    canViewOutput: a,
    sourceIds: c,
    awaitCountdown: l,
    updatesInPlace: u,
    isReconnecting: h,
    ...p
  } = e;
  return n === t.action && i === t.detail && r === t.loading && s === t.priority && o === t.canCancel && a === t.canViewOutput && u === t.updatesInPlace && h === t.isReconnecting && c.length === t.sourceIds.length && c.every((g, f) => g === t.sourceIds[f]) && Puv(l, t.awaitCountdown);
}
function Puv(e, t) {
  if (e === t) return !0;
  if (e === void 0 || t === void 0) return !1;
  const {
    vm: n,
    startedAtMs: i,
    ...r
  } = e;
  return i === t.startedAtMs && tFs(n, t.vm);
}
function pQw(e) {}
function Luv(e) {
  const t = Ouv(e);
  if (t && !Uuv({
    rows: e.rows,
    status: t
  })) return t;
}
function Nuv(e) {
  return e.status?.priority === "planning" && (e.hasActiveWorktreeSetup || e.isCloudAgent && !e.hasStreamedAgentContent && e.hasTrailingSubmittedSteer !== !0);
}
function Ouv({
  isConversationGenerating: e,
  planningSnapshot: t,
  rows: n
}) {
  if (Buv(n)) return;
  const i = ndu(n),
    r = uBs(n, {
      skipSteerAnchors: i
    });
  return t.isInterrupting === !0 && e && r?.priority !== "blocking" || t.isReconnecting === !0 && e && r?.priority !== "blocking" || r !== void 0 && r.priority !== "blocking" && !e ? a5i(t, e) : Fuv(n, r ?? a5i(t, e));
}
function Fuv(e, t) {
  if (t === void 0 || t.priority === "blocking") return t;
  const n = s5i(e);
  if (n?.progressStatus === void 0 || (n.runningTaskCount ?? 0) > 0) return t;
  const {
    detail: i,
    awaitCountdown: r,
    updatesInPlace: s,
    ...o
  } = t;
  return {
    ...o,
    action: n.progressStatus
  };
}
function Buv(e) {
  const t = cBs(e);
  switch (t?.kind) {
    case "assistantMarkdown":
      return t.entry.isStreaming === !0 && t.entry.markdown.trim().length > 0;
    case "statusLine":
      return t.entry.isStreaming === !0;
    default:
      return !1;
  }
}
function ndu(e) {
  const t = cBs(e);
  return t !== void 0 && F_e(t);
}
function Uuv({
  rows: e,
  status: t
}) {
  if (t.sourceIds.length === 0) return !1;
  const n = new Set(t.sourceIds);
  return t.priority === "running" || t.priority === "blocking" ? e.some(i => i.kind !== "activity" || i.entry.step.type !== "tool-call" || i.entry.step.toolCallVm?.case === "taskToolCall" || t.priority === "blocking" && i.entry.step.approval?.status !== "pending" ? !1 : i.entry.sourceIds.some(r => n.has(r))) : t.priority === "generating" ? e.some(i => nau(i) && i.sourceIds.some(r => n.has(r))) : !1;
}
function idu(e, t) {
  return e ? t && hBs[t.priority] > hBs[e.priority] ? t : e : t;
}
function uBs(e, t = {}) {
  let n;
  for (let i = e.length - 1; i >= 0; i -= 1) {
    const r = e[i];
    if (r !== void 0 && pBi(r)) {
      if (t.skipSteerAnchors === !0 && F_e(r)) continue;
      break;
    }
    n = idu(n, $uv(r));
  }
  return n;
}
function $uv(e) {
  switch (e?.kind) {
    case void 0:
      return;
    case "activity":
      return rdu(e.entry);
    case "activityGroup":
      {
        let t;
        for (let n = e.items.length - 1; n >= 0; n -= 1) t = idu(t, rdu(e.items[n]));
        return t;
      }
    case "toolPlaceholder":
      return sdu(e.entry);
    case "workGroup":
      return uBs(e.rows);
    case "notification":
      return uBs(e.collapsedRows);
    case "assistantMarkdown":
    case "human":
    case "subscriptionEvents":
    case "hostRow":
    case "statusLine":
    case "tailStatus":
    case "turnActions":
    case "endOfTurnSummary":
    case "workInProgressHeader":
    case "timeBoundary":
    case "unreadDivider":
      return;
    default:
      {
        const t = e;
        throw new Error(`Unhandled transcript row kind: ${t}`);
      }
  }
}