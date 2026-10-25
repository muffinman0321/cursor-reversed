var S0u,
  X_e,
  k0u,
  w0u = W({
    "PromptInputHeaderTray.js"() {
      "use strict";

      I(), Tf(), L7t(), yh(), S0u = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, X_e = {
        root: {
          kVAEAm: "ui-1n2onr6",
          kzqmXN: "ui-h8yej3",
          $$css: !0
        },
        trigger: {
          kSiTet: "ui-1hc1fzr",
          ku685b: "ui-kcp37y",
          k3aq6I: "ui-3oybdh",
          k1ekBW: "ui-6o7n8i ui-y7ptad",
          kIyJzY: "ui-g3p6pi ui-14eer9u",
          kAMwcw: "ui-9lcvmn ui-t9xzes",
          kIr0Dl: "ui-1ahifba ui-1hfk4jr",
          k6sLGO: "ui-6my1t9",
          kfzvcC: "ui-67bb7w",
          kVAEAm: "ui-1uhb9sk",
          $$css: !0
        },
        triggerVisible: {
          kSiTet: "ui-g01cxk",
          k3aq6I: "ui-1jec706",
          kfzvcC: "ui-47corl",
          kVAEAm: "ui-10l6tqk",
          k3nNDw: "ui-18ouj0k",
          $$css: !0
        },
        footerTriggerVisible: {
          k3nNDw: "ui-1dp6rp6",
          $$css: !0
        },
        tray: {
          kVAEAm: "ui-1uhb9sk",
          krVfgx: "ui-1ey2m1c",
          kbCHJM: "ui-u96u03",
          kCIrl2: "ui-3m8u43",
          kfzvcC: "ui-47corl",
          $$css: !0
        },
        trayVisible: {
          kVAEAm: "ui-1uhb9sk",
          kfzvcC: "ui-67bb7w",
          $$css: !0
        },
        trayHidden: {
          kVAEAm: "ui-10l6tqk",
          $$css: !0
        },
        overlayTriggerVisible: {
          kVAEAm: "ui-1uhb9sk",
          $$css: !0
        },
        overlayTray: {
          kVAEAm: "ui-10l6tqk",
          kY2c9j: "ui-1vjfegm",
          $$css: !0
        },
        overlayHeaderTray: {
          k87sOh: "ui-80663w",
          krVfgx: "ui-1ey2m1c",
          $$css: !0
        },
        overlayFooterTray: {
          k87sOh: "ui-13vifvy",
          krVfgx: "ui-dd4er5",
          $$css: !0
        }
      }, k0u = 12;
    }
  });
import { jsx as SMn, jsxs as oMv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as aMv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Children as cMv, isValidElement as qUs, cloneElement as lMv } from "./react-runtime/react/esm-index-production.js";
function uMv(e) {
  return {
    root: T0u.base,
    indicator: dMv(e),
    inner: hMv(e)
  };
}
function dMv({
  hasBorder: e,
  isInteractive: t,
  position: n,
  shape: i,
  size: r
}) {
  return [ate.base, pMv(r), mMv(n), gMv(i, r), e && ate.hasBorder, t && [uCn.root, ate.interactive]];
}
function hMv({
  color: e,
  isDot: t,
  isIcon: n,
  isInteractive: i,
  isSingle: r,
  shape: s,
  size: o
}) {
  return [Mx.base, fMv(o), s === "pill" ? Mx.shapePill : Mx.shapeRounded, t && [Mx.dot, vMv(o)], r && [Mx.single, _Mv(o)], n && [Mx.icon, bMv(o)], i && Mx.interactive, SMv(e), i && e === "overlay" && Mx.colorOverlayInteractive];
}
function pMv(e) {
  switch (e) {
    case "xs":
      return ate.sizeXs;
    case "sm":
      return ate.sizeSm;
    case "md":
      return ate.sizeMd;
  }
}
function mMv(e) {
  switch (e) {
    case "top-right":
      return ate.positionTopRight;
    case "top-left":
      return ate.positionTopLeft;
    case "bottom-right":
      return ate.positionBottomRight;
    case "bottom-left":
      return ate.positionBottomLeft;
  }
}
function gMv(e, t) {
  if (e === "pill") return ate.shapePill;
  switch (t) {
    case "xs":
      return ate.shapeRoundedXs;
    case "sm":
      return ate.shapeRoundedSm;
    case "md":
      return ate.shapeRoundedMd;
  }
}
function fMv(e) {
  switch (e) {
    case "xs":
      return Mx.sizeXs;
    case "sm":
      return Mx.sizeSm;
    case "md":
      return Mx.sizeMd;
  }
}
function vMv(e) {
  switch (e) {
    case "xs":
      return Mx.dotSizeXs;
    case "sm":
      return Mx.dotSizeSm;
    case "md":
      return Mx.dotSizeMd;
  }
}
function _Mv(e) {
  switch (e) {
    case "xs":
      return Mx.singleSizeXs;
    case "sm":
      return Mx.singleSizeSm;
    case "md":
      return Mx.singleSizeMd;
  }
}
function bMv(e) {
  switch (e) {
    case "xs":
      return Mx.iconSizeXs;
    case "sm":
      return Mx.iconSizeSm;
    case "md":
      return Mx.iconSizeMd;
  }
}
function yMv(e) {
  switch (e) {
    case "xs":
      return w4i.sizeXs;
    case "sm":
      return w4i.sizeSm;
    case "md":
      return w4i.sizeMd;
  }
}
function SMv(e) {
  switch (e) {
    case "primary":
      return Mx.colorPrimary;
    case "secondary":
      return Mx.colorSecondary;
    case "tertiary":
      return Mx.colorTertiary;
    case "quaternary":
      return Mx.colorQuaternary;
    case "cyan":
      return Mx.colorCyan;
    case "blue":
      return Mx.colorBlue;
    case "red":
      return Mx.colorRed;
    case "green":
      return Mx.colorGreen;
    case "yellow":
      return Mx.colorYellow;
    case "accent":
      return Mx.colorAccent;
    case "overlay":
      return Mx.colorOverlay;
  }
}
function C0u(e) {
  const t = aMv(33),
    {
      children: n,
      content: i,
      position: r,
      color: s,
      shape: o,
      size: a,
      hidden: c,
      onClick: l,
      "aria-label": u,
      rootStyle: h,
      indicatorStyle: p,
      innerStyle: g,
      borderColor: f,
      ref: v,
      ...b
    } = e,
    y = r === void 0 ? "top-right" : r,
    w = s === void 0 ? "cyan" : s,
    E = o === void 0 ? "rounded" : o,
    x = a === void 0 ? "md" : a,
    A = c === void 0 ? !1 : c,
    M = cMv.only(n),
    L = (qUs(M) ? M.props : null)?.ref ?? null,
    O = sq([v ?? null, L]);
  if (!qUs(M)) return n;
  const F = i == null,
    H = typeof i == "string" && i.length === 1 || typeof i == "number" && i >= 0 && i <= 9,
    B = qUs(i),
    G = l !== void 0;
  let j;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (j = {
    xs: "xs",
    sm: "xs",
    md: "xs"
  }, t[0] = j) : j = t[0];
  const z = j[x],
    Y = typeof i == "string" || typeof i == "number",
    Z = lMv(M, {
      ...b,
      ref: O
    }),
    X = uMv({
      color: w,
      hasBorder: !!f,
      isDot: F,
      isIcon: B,
      isInteractive: G,
      isSingle: H,
      position: y,
      shape: E,
      size: x
    }),
    K = qr({
      rootClass: "ui-badge",
      stylexStyles: [X.root, h]
    }),
    Q = qr({
      rootClass: "ui-badge-indicator",
      stylexStyles: [X.indicator, p],
      style: f ? {
        "--ui-badge-border-color": f
      } : void 0
    }),
    te = qr({
      rootClass: "ui-badge-indicator-inner",
      stylexStyles: [X.inner, g]
    }),
    ee = F || void 0,
    ne = H || void 0,
    oe = B || void 0,
    ce = G || void 0,
    le = f ? !0 : void 0;
  let ue;
  t[1] !== w || t[2] !== y || t[3] !== E || t[4] !== x || t[5] !== ce || t[6] !== le || t[7] !== ee || t[8] !== ne || t[9] !== oe ? (ue = {
    "data-position": y,
    "data-color": w,
    "data-shape": E,
    "data-size": x,
    "data-dot": ee,
    "data-single": ne,
    "data-icon": oe,
    "data-interactive": ce,
    "data-has-border": le
  }, t[1] = w, t[2] = y, t[3] = E, t[4] = x, t[5] = ce, t[6] = le, t[7] = ee, t[8] = ne, t[9] = oe, t[10] = ue) : ue = t[10];
  const de = ue;
  let pe;
  t[11] !== i || t[12] !== Y || t[13] !== x || t[14] !== z ? (pe = Y ? SMn($s, {
    rootStyle: yMv(x),
    size: z,
    weight: "medium",
    children: i
  }) : i, t[11] = i, t[12] = Y, t[13] = x, t[14] = z, t[15] = pe) : pe = t[15];
  let fe;
  t[16] !== te.className || t[17] !== te.style || t[18] !== pe ? (fe = SMn(LI, {
    iconSize: "sm",
    children: SMn("span", {
      className: te.className,
      style: te.style,
      children: pe
    })
  }), t[16] = te.className, t[17] = te.style, t[18] = pe, t[19] = fe) : fe = t[19];
  const me = fe;
  let Ce = null;
  if (!A) {
    let ke;
    t[20] !== u || t[21] !== Q.className || t[22] !== Q.style || t[23] !== me || t[24] !== de || t[25] !== G || t[26] !== l ? (ke = G ? SMn(u6t, {
      className: Q.className,
      ...de,
      "aria-label": u,
      onClick: l,
      style: Q.style,
      children: me
    }) : SMn("span", {
      className: Q.className,
      ...de,
      "aria-hidden": !0,
      style: Q.style,
      children: me
    }), t[20] = u, t[21] = Q.className, t[22] = Q.style, t[23] = me, t[24] = de, t[25] = G, t[26] = l, t[27] = ke) : ke = t[27], Ce = ke;
  }
  let ye;
  return t[28] !== Z || t[29] !== Ce || t[30] !== K.className || t[31] !== K.style ? (ye = oMv("div", {
    className: K.className,
    style: K.style,
    children: [Z, Ce]
  }), t[28] = Z, t[29] = Ce, t[30] = K.className, t[31] = K.style, t[32] = ye) : ye = t[32], ye;
}
var T0u,
  ate,
  Mx,
  w4i,
  E0u = W({
    "OverlayBadge.js"() {
      "use strict";

      I(), G5(), mIi(), yh(), mw(), xM(), uIi(), T0u = {
        base: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-3nfvp2",
          $$css: !0
        }
      }, ate = {
        base: {
          kVAEAm: "ui-10l6tqk",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kfzvcC: "ui-47corl",
          kY2c9j: "ui-1vjfegm",
          kB7OPa: "ui-9f619",
          kWkggS: "ui-jbqb8w",
          "--ui-badge-translate": "ui-19t1blb",
          k3aq6I: "ui-ejwwo0",
          $$css: !0
        },
        sizeXs: {
          kLKAdn: "ui-5pb957",
          kpe85a: "ui-1op6l6i",
          kGO01o: "ui-1mmyrcj",
          kE3dHu: "ui-1vd3t3d",
          $$css: !0
        },
        sizeSm: {
          kLKAdn: "ui-5pb957",
          kpe85a: "ui-1op6l6i",
          kGO01o: "ui-1mmyrcj",
          kE3dHu: "ui-1vd3t3d",
          $$css: !0
        },
        sizeMd: {
          kLKAdn: "ui-493x5y",
          kpe85a: "ui-14ndyrl",
          kGO01o: "ui-b6dno7",
          kE3dHu: "ui-1e7ydrk",
          $$css: !0
        },
        hasBorder: {
          kWkggS: "ui-8poole",
          kHBbk8: "ui-c8icb0",
          kgeoSG: "ui-1cpjm7i",
          kEoFBp: "ui-1hmns74",
          k96MEf: "ui-1y3wzot",
          kLBHJ3: "ui-b0dqd5",
          k5Ofw7: "ui-hq5o37",
          k75S9Q: "ui-1wlytlt",
          kLkRvE: "ui-1reom5w",
          kxmVGU: "ui-y5mcqj",
          km8f2m: "ui-kk1bqk",
          kGBI9E: "ui-xc9crc",
          ks091d: "ui-1l2sk6m",
          k9BEaU: "ui-16x9sn7",
          kLSKZI: "ui-138qj6v",
          $$css: !0
        },
        interactive: {
          kfzvcC: "ui-67bb7w",
          kkrTdU: "ui-1ypdohk",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          $$css: !0
        },
        positionTopRight: {
          k87sOh: "ui-13vifvy",
          kCIrl2: "ui-3m8u43",
          "--ui-badge-translate": "ui-1o96ux5",
          $$css: !0
        },
        positionTopLeft: {
          k87sOh: "ui-13vifvy",
          kbCHJM: "ui-u96u03",
          "--ui-badge-translate": "ui-11infsu",
          $$css: !0
        },
        positionBottomRight: {
          krVfgx: "ui-1ey2m1c",
          kCIrl2: "ui-3m8u43",
          "--ui-badge-translate": "ui-gj2826",
          $$css: !0
        },
        positionBottomLeft: {
          krVfgx: "ui-1ey2m1c",
          kbCHJM: "ui-u96u03",
          "--ui-badge-translate": "ui-1aniuts",
          $$css: !0
        },
        shapeRoundedXs: {
          kIxVMA: "ui-1i1il7b",
          ksF3WI: "ui-1bgcwpo",
          kYm2EN: "ui-r77goo",
          kqGeR4: "ui-5zafji",
          $$css: !0
        },
        shapeRoundedSm: {
          kIxVMA: "ui-1i1il7b",
          ksF3WI: "ui-1bgcwpo",
          kYm2EN: "ui-r77goo",
          kqGeR4: "ui-5zafji",
          $$css: !0
        },
        shapeRoundedMd: {
          kIxVMA: "ui-6ndm3t",
          ksF3WI: "ui-fq34tk",
          kYm2EN: "ui-1m72fpy",
          kqGeR4: "ui-1o5m7a",
          $$css: !0
        },
        shapePill: {
          kIxVMA: "ui-c8ce4q",
          ksF3WI: "ui-j5toj7",
          kYm2EN: "ui-16ti9za",
          kqGeR4: "ui-11hym3f",
          $$css: !0
        }
      }, Mx = {
        base: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kMv6JI: "ui-1acoasx",
          k63SB2: "ui-1yl5bsf",
          khDVqt: "ui-uxw1ft",
          kB7OPa: "ui-9f619",
          $$css: !0
        },
        sizeXs: {
          k7Eaqz: "ui-dgo85a",
          kAzted: "ui-170g3hd",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-14ndyrl",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1e7ydrk",
          kGuDYH: "ui-6ijxsv",
          kLWn49: "ui-o5v014",
          kb6lSQ: "ui-1clpfr8",
          $$css: !0
        },
        sizeSm: {
          k7Eaqz: "ui-dgo85a",
          kAzted: "ui-1ogyy3n",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-14ndyrl",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1e7ydrk",
          kGuDYH: "ui-vwhms9",
          kLWn49: "ui-o5v014",
          kb6lSQ: "ui-o2cfqc",
          $$css: !0
        },
        sizeMd: {
          k7Eaqz: "ui-aonyeg",
          kAzted: "ui-1nz2qy3",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1jg1sa",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1rplcre",
          kGuDYH: "ui-1k6wstc",
          kLWn49: "ui-o5v014",
          kb6lSQ: "ui-1b4dsll",
          $$css: !0
        },
        shapeRounded: {
          kIxVMA: "ui-1rlb8dw",
          ksF3WI: "ui-tg4lcy",
          kYm2EN: "ui-10zfh2d",
          kqGeR4: "ui-ipogy4",
          $$css: !0
        },
        shapePill: {
          kIxVMA: "ui-c8ce4q",
          ksF3WI: "ui-j5toj7",
          kYm2EN: "ui-16ti9za",
          kqGeR4: "ui-11hym3f",
          $$css: !0
        },
        dot: {
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          $$css: !0
        },
        dotSizeXs: {
          k7Eaqz: "ui-1m4fdu7",
          kzqmXN: "ui-nythym",
          kAzted: "ui-au3if4",
          kZKoxP: "ui-1gc0yls",
          $$css: !0
        },
        dotSizeSm: {
          k7Eaqz: "ui-1hxuvat",
          kzqmXN: "ui-19j8p08",
          kAzted: "ui-3lpazl",
          kZKoxP: "ui-1feg4er",
          $$css: !0
        },
        dotSizeMd: {
          k7Eaqz: "ui-1oe4tq5",
          kzqmXN: "ui-d5ft5l",
          kAzted: "ui-1q9h4mq",
          kZKoxP: "ui-1q8rfgd",
          $$css: !0
        },
        single: {
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          $$css: !0
        },
        singleSizeXs: {
          kzqmXN: "ui-1uubs1q",
          $$css: !0
        },
        singleSizeSm: {
          kzqmXN: "ui-ncpac4",
          $$css: !0
        },
        singleSizeMd: {
          k7Eaqz: "ui-aonyeg",
          kzqmXN: "ui-ek66a6",
          $$css: !0
        },
        icon: {
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kOBAk4: "ui-1plog1",
          $$css: !0
        },
        iconSizeXs: {
          k7Eaqz: "ui-knug6d",
          kzqmXN: "ui-ek66a6",
          kZKoxP: "ui-1q5geii",
          $$css: !0
        },
        iconSizeSm: {
          k7Eaqz: "ui-80aoqz",
          kzqmXN: "ui-1pwdyn5",
          kZKoxP: "ui-1vatr1o",
          $$css: !0
        },
        iconSizeMd: {
          k7Eaqz: "ui-cbmsab",
          kzqmXN: "ui-16bvwqk",
          kZKoxP: "ui-1a6rlst",
          $$css: !0
        },
        interactive: {
          k1ekBW: "ui-6o7n8i",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-6ekqhr",
          kSiTet: "ui-1wp52aj",
          k3aq6I: "ui-ge28op ui-irb9do",
          $$css: !0
        },
        colorPrimary: {
          kWkggS: "ui-1gsaa2a",
          kMwMTN: "ui-70xvah",
          $$css: !0
        },
        colorSecondary: {
          kWkggS: "ui-1wwcp47",
          kMwMTN: "ui-70xvah",
          $$css: !0
        },
        colorTertiary: {
          kWkggS: "ui-jwq3wt",
          kMwMTN: "ui-70xvah",
          $$css: !0
        },
        colorQuaternary: {
          kWkggS: "ui-h2p6ru",
          kMwMTN: "ui-70xvah",
          $$css: !0
        },
        colorCyan: {
          kWkggS: "ui-1hnk832",
          kMwMTN: "ui-70xvah",
          $$css: !0
        },
        colorBlue: {
          kWkggS: "ui-1hnk832",
          kMwMTN: "ui-70xvah",
          $$css: !0
        },
        colorRed: {
          kWkggS: "ui-1szgyur",
          kMwMTN: "ui-70xvah",
          $$css: !0
        },
        colorGreen: {
          kWkggS: "ui-15xcjd2",
          kMwMTN: "ui-70xvah",
          $$css: !0
        },
        colorYellow: {
          kWkggS: "ui-1lrqy4w",
          kMwMTN: "ui-70xvah",
          $$css: !0
        },
        colorAccent: {
          kWkggS: "ui-1nawb4t",
          kMwMTN: "ui-70xvah",
          $$css: !0
        },
        colorOverlay: {
          kWkggS: "ui-1jd2zeb",
          kMwMTN: "ui-fungia",
          $$css: !0
        },
        colorOverlayInteractive: {
          kWkggS: "ui-1jd2zeb ui-e5oc39",
          $$css: !0
        }
      }, w4i = {
        sizeXs: {
          kGuDYH: "ui-6ijxsv",
          kLWn49: "ui-o5v014",
          kb6lSQ: "ui-1clpfr8",
          $$css: !0
        },
        sizeSm: {
          kGuDYH: "ui-vwhms9",
          kLWn49: "ui-o5v014",
          kb6lSQ: "ui-o2cfqc",
          $$css: !0
        },
        sizeMd: {
          kGuDYH: "ui-1k6wstc",
          kLWn49: "ui-o5v014",
          kb6lSQ: "ui-1b4dsll",
          $$css: !0
        }
      };
    }
  });
function kMv(e) {
  return Math.max(A0u, e * x0u);
}
function wMv(e, t, n, i) {
  if (t.length !== 0) {
    e.beginPath(), e.moveTo(t[0].x * n, t[0].y * i);
    for (let r = 1; r < t.length; r++) e.lineTo(t[r].x * n, t[r].y * i);
    t.length === 1 && e.lineTo(t[0].x * n, t[0].y * i), e.stroke();
  }
}
function zUs(e, t, n, i) {
  e.strokeStyle = R0u, e.lineWidth = kMv(n), e.lineCap = "round", e.lineJoin = "round";
  for (const r of t) wMv(e, r, n, i);
}
function C4i(e, t) {
  const n = t.getBoundingClientRect();
  if (!(n.width <= 0 || n.height <= 0)) return {
    x: Math.min(Math.max((e.clientX - n.left) / n.width, 0), 1),
    y: Math.min(Math.max((e.clientY - n.top) / n.height, 0), 1)
  };
}
async function I0u(e) {
  const {
      image: t,
      strokes: n
    } = e,
    i = t.naturalWidth,
    r = t.naturalHeight;
  if (i <= 0 || r <= 0) throw new Error("Image is not ready to export");
  const s = t.ownerDocument.createElement("canvas");
  s.width = i, s.height = r;
  const o = s.getContext("2d");
  if (!o) throw new Error("Could not create annotation export context");
  o.drawImage(t, 0, 0, i, r), zUs(o, n, i, r);
  const a = await new Promise(c => {
    s.toBlob(c, "image/png");
  });
  if (!a) throw new Error("Could not encode annotated image");
  return {
    bytes: new Uint8Array(await a.arrayBuffer()),
    width: i,
    height: r
  };
}
function CMv(e) {
  const t = e?.trim() ?? "";
  return t === "" ? "annotated.png" : `${t.replace(/\.[^./\\]+$/, "") || "annotated"}.png`;
}
function TMv(e, t) {
  const n = new ArrayBuffer(e.byteLength);
  return new Uint8Array(n).set(e), new File([n], CMv(t), {
    type: "image/png"
  });
}
var x0u,
  A0u,
  R0u,
  KUs = W({
    "image-annotation.js"() {
      "use strict";

      I(), x0u = 1 / 200, A0u = 2, R0u = "#ff0000";
    }
  });
import { jsx as DUe, jsxs as EMv, Fragment as IMv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as xMv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function AMv(e) {
  const t = xMv(37),
    {
      attachment: n,
      thumbnailHeight: i,
      onClick: r,
      onRemove: s,
      onBeforeRemove: o
    } = e;
  let a;
  t[0] !== i ? (a = RMv(i, P0u), t[0] = i, t[1] = a) : a = t[1];
  const l = `${a}px`;
  let u;
  if (t[2] !== l) {
    const X = {
      "--ui-prompt-input-attachment-tile-width": `${D0u}px`,
      "--ui-prompt-input-attachment-tile-height": l
    };
    u = qr({
      rootClass: "ui-prompt-input-attachment-preview",
      stylexStyles: [rkt.preview, M0u],
      style: X
    }), t[2] = l, t[3] = u;
  } else u = t[3];
  const h = u,
    p = r ? rkt.buttonTile : null;
  let g;
  t[4] !== p ? (g = qr({
    rootClass: "ui-prompt-input-attachment-tile",
    stylexStyles: [rkt.tile, rkt.videoTile, p]
  }), t[4] = p, t[5] = g) : g = t[5];
  const f = g;
  let v;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (v = {
    className: "ui-10l6tqk ui-10a8y8t ui-h8yej3 ui-5yr21d ui-l1xv1r ui-1lliihq"
  }, t[6] = v) : v = t[6];
  const b = v;
  let y;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (y = {
    className: "ui-vbrbi7 ui-10l6tqk ui-wa60dl ui-1nrll8i ui-1vjfegm ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1fxahjc ui-10yevjz ui-2lah0s ui-c8ce4q ui-j5toj7 ui-16ti9za ui-11hym3f ui-3mhq3d ui-1e8dspq ui-11lhmoz"
  }, t[7] = y) : y = t[7];
  const w = y;
  let E;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (E = {
    className: "ui-2lah0s ui-1ox8vmk ui-5m6it2 ui-1y30pys"
  }, t[8] = E) : E = t[8];
  const x = E;
  let A;
  t[9] !== n.id || t[10] !== o || t[11] !== s ? (A = X => {
    o?.(`video:${n.id}`, X), s?.(n.id);
  }, t[9] = n.id, t[10] = o, t[11] = s, t[12] = A) : A = t[12];
  const M = A;
  let D;
  t[13] !== n || t[14] !== r ? (D = () => {
    r?.(n);
  }, t[13] = n, t[14] = r, t[15] = D) : D = t[15];
  const L = D,
    O = n.name ?? "Attached video";
  let F;
  t[16] !== n.url ? (F = n.url ? DUe("video", {
    className: b.className,
    style: b.style,
    muted: !0,
    playsInline: !0,
    preload: "metadata",
    src: n.url
  }) : null, t[16] = n.url, t[17] = F) : F = t[17];
  let H;
  t[18] === Symbol.for("react.memo_cache_sentinel") ? (H = DUe("span", {
    className: w.className,
    style: w.style,
    children: DUe("svg", {
      className: x.className,
      style: x.style,
      fill: "currentColor",
      viewBox: "0 0 24 24",
      "aria-hidden": "true",
      children: DUe("path", {
        d: "M8 5v14l11-7z"
      })
    })
  }), t[18] = H) : H = t[18];
  let B;
  t[19] !== F ? (B = EMv(IMv, {
    children: [F, H]
  }), t[19] = F, t[20] = B) : B = t[20];
  const G = B;
  let j;
  t[21] !== L || t[22] !== O || t[23] !== r || t[24] !== f.className || t[25] !== f.style || t[26] !== G ? (j = r ? DUe("button", {
    type: "button",
    "aria-label": `Open video ${O}`,
    className: f.className,
    style: f.style,
    onClick: L,
    title: O,
    children: G
  }) : DUe("div", {
    role: "img",
    "aria-label": O,
    className: f.className,
    style: f.style,
    title: O,
    children: G
  }), t[21] = L, t[22] = O, t[23] = r, t[24] = f.className, t[25] = f.style, t[26] = G, t[27] = j) : j = t[27];
  const q = j,
    z = `video:${n.id}`;
  let Y;
  t[28] !== M || t[29] !== s || t[30] !== q ? (Y = s ? DUe(C0u, {
    content: DUe(ki, {
      name: "close",
      size: 9
    }),
    position: "top-right",
    color: "overlay",
    shape: "pill",
    size: "sm",
    onClick: M,
    "aria-label": "Remove video",
    borderColor: "var(--prompt-input-container-bg)",
    rootStyle: rkt.badgeRoot,
    indicatorStyle: rkt.badgeIndicator,
    children: q
  }) : q, t[28] = M, t[29] = s, t[30] = q, t[31] = Y) : Y = t[31];
  let Z;
  return t[32] !== h.className || t[33] !== h.style || t[34] !== z || t[35] !== Y ? (Z = DUe("div", {
    className: h.className,
    style: h.style,
    "data-media-preview": "",
    "data-attachment-id": z,
    children: Y
  }), t[32] = h.className, t[33] = h.style, t[34] = z, t[35] = Y, t[36] = Z) : Z = t[36], Z;
}
function RMv(e, t) {
  return typeof e == "number" && Number.isFinite(e) ? Math.max(1, e) : t;
}
var M0u,
  rkt,
  D0u,
  P0u,
  MMv = W({
    "PromptInputVideoPreview.js"() {
      "use strict";

      I(), E0u(), yh(), ip(), M0u = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, rkt = {
        preview: {
          "--ui-prompt-input-attachment-tile-width": "ui-r1fuv6",
          "--ui-prompt-input-attachment-tile-height": "ui-63hrp1",
          kVAEAm: "ui-1n2onr6",
          kzqmXN: "ui-1v9gn24",
          kZKoxP: "ui-19ez2tf",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        badgeRoot: {
          k1xSpc: "ui-78zum5",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-5yr21d",
          $$css: !0
        },
        badgeIndicator: {
          kSiTet: "ui-g01cxk ui-na0hbv ui-jl3rpq",
          k1ekBW: "ui-19991ni",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-wji4o3",
          $$css: !0
        },
        tile: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-5yr21d",
          kB7OPa: "ui-9f619",
          kEafiO: "ui-178xt8z",
          kWqL5O: "ui-s1s249",
          kt9PQ7: "ui-so031l",
          kZ1KPB: "ui-e0pwq",
          kPef9Z: "ui-13fuv20",
          kSWEuD: "ui-32b0ac",
          kfdmCh: "ui-1q0q8m5",
          k4WBpm: "ui-19ypqd9",
          kLZC3w: "ui-1sfsec8",
          k26BEO: "ui-4iup6o",
          kL6WhQ: "ui-1beuf8l",
          kaZRDh: "ui-1jucmkn",
          kIxVMA: "ui-1vb4fzf",
          ksF3WI: "ui-14gibnr",
          kYm2EN: "ui-1u51yxl",
          kqGeR4: "ui-10a2chs",
          kWkggS: "ui-1xsaq9l",
          kMwMTN: "ui-19aaqeu",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        },
        buttonTile: {
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kkrTdU: "ui-1ypdohk",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          $$css: !0
        },
        videoTile: {
          kWkggS: "ui-16tb57e",
          $$css: !0
        }
      }, D0u = 96, P0u = 60;
    }
  });
import { jsxs as DMv, jsx as L0u } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useRef as YUs, useEffect as N0u } from "./react-runtime/react/esm-index-production.js";
function $$t(e, t, n) {
  if (!e || e.width <= 0 || e.height <= 0) return;
  const i = e.getContext("2d");
  i && (i.clearRect(0, 0, e.width, e.height), zUs(i, n.length > 0 ? [...t, n] : t, e.width, e.height));
}
function PMv(e) {
  const t = e.parentElement?.parentElement,
    n = e.naturalWidth,
    i = e.naturalHeight;
  if (!t || t.clientWidth <= 0 || t.clientHeight <= 0 || n <= 0 || i <= 0) return;
  const r = Math.max(n, i),
    s = r <= XUs ? XUs / r : 1;
  let o = n * s,
    a = i * s;
  const c = Math.min(t.clientWidth / o, t.clientHeight / a, 1);
  o *= c, a *= c, e.style.width = `${Math.max(1, Math.round(o))}px`, e.style.height = `${Math.max(1, Math.round(a))}px`, e.style.imageRendering = o > n ? "pixelated" : "auto";
}
function LMv(e, t, n, i) {
  if (!e || !t) return;
  const r = Math.round(t.clientWidth),
    s = Math.round(t.clientHeight);
  r <= 0 || s <= 0 || ((e.width !== r || e.height !== s) && (e.width = r, e.height = s), $$t(e, n, i));
}
function NMv({
  image: e,
  imageRef: t,
  strokes: n,
  disabled: i,
  onStrokesChange: r,
  onContextMenu: s
}) {
  const o = YUs(null),
    a = YUs([]),
    c = YUs(n);
  c.current = n, N0u(() => {
    const f = t.current;
    if (!f) return;
    const v = () => {
      PMv(f), LMv(o.current, f, c.current, a.current);
    };
    v();
    const b = new ResizeObserver(v);
    b.observe(f);
    const y = f.parentElement?.parentElement;
    return y && b.observe(y), f.addEventListener("load", v), () => {
      b.disconnect(), f.removeEventListener("load", v);
    };
  }, [t]), N0u(() => {
    $$t(o.current, n, a.current);
  }, [n]);
  const l = f => f.isPrimary && f.button === 0,
    u = f => {
      if (i || !l(f)) return;
      f.preventDefault(), f.stopPropagation();
      const v = o.current;
      if (!v) return;
      const b = C4i(f.nativeEvent, v);
      b && (v.setPointerCapture(f.pointerId), a.current = [b], $$t(v, c.current, a.current));
    },
    h = f => {
      if (i || a.current.length === 0) return;
      f.preventDefault(), f.stopPropagation();
      const v = o.current;
      if (!v) return;
      const b = C4i(f.nativeEvent, v);
      b && (a.current.push(b), $$t(v, c.current, a.current));
    },
    p = f => {
      if (i || a.current.length === 0) return;
      f.preventDefault(), f.stopPropagation();
      const v = o.current,
        b = v ? C4i(f.nativeEvent, v) : void 0,
        y = b ? [...a.current, b] : a.current,
        w = [...c.current, y];
      c.current = w, a.current = [], r(w), $$t(v, w, []), v?.releasePointerCapture(f.pointerId);
    },
    g = f => {
      a.current.length !== 0 && (f.preventDefault(), f.stopPropagation(), a.current = [], $$t(o.current, c.current, []), o.current?.releasePointerCapture(f.pointerId));
    };
  return DMv("div", {
    "data-component": "prompt-input-image-annotation",
    className: "ui-1n2onr6 ui-1rg5ohu ui-193iq5w ui-mz0i5r",
    children: [L0u("img", {
      alt: e.alt ?? "Attached image",
      "data-component": "prompt-input-image-annotation-image",
      draggable: !1,
      ref: t,
      src: e.url,
      className: "ui-1lliihq ui-193iq5w ui-mz0i5r ui-14atkfc ui-t7dq6l ui-19kjcj4 ui-87ps6o"
    }), L0u("canvas", {
      "data-component": "prompt-input-image-annotation-canvas",
      onContextMenu: s,
      onPointerCancel: g,
      onPointerDown: u,
      onPointerMove: h,
      onPointerUp: p,
      ref: o,
      className: "ui-10l6tqk ui-13vifvy ui-3m8u43 ui-1ey2m1c ui-u96u03 ui-h8yej3 ui-5yr21d ui-5ve5x3 ui-sid9ct"
    })]
  });
}
var XUs,
  OMv = W({
    "PromptInputImageAnnotation.js"() {
      "use strict";

      I(), KUs(), XUs = 200;
    }
  });
import { jsxs as H$t, jsx as Y5, Fragment as FMv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ZUs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as kMn, useRef as QUs, useCallback as T4i } from "./react-runtime/react/esm-index-production.js";
function BMv() {
  return KX.grid;
}
function UMv() {
  return {
    root: KX.root,
    lightboxItem: KX.lightboxItem,
    image: KX.image,
    fullscreenContent: KX.fullscreenContent,
    fullscreenActions: KX.fullscreenActions,
    fullscreenAction: KX.fullscreenAction,
    fullscreenActionIcon: KX.fullscreenActionIcon,
    fullscreenActionLabel: KX.fullscreenActionLabel,
    fullscreenImage: KX.fullscreenImage,
    fullscreenStage: KX.fullscreenStage
  };
}
function $Mv(e, t) {
  ((t === void 0 ? void 0 : Array.from(e.querySelectorAll("[data-attachment-id]")).find(r => r.dataset.attachmentId === t))?.querySelector('button[aria-label^="Remove"]') ?? e.querySelector(".ProseMirror"))?.focus();
}
function HMv(e) {
  const t = ZUs(71),
    {
      images: n,
      videos: i,
      thumbnailHeight: r,
      onRemove: s,
      onVideoClick: o,
      onVideoRemove: a,
      onImageClick: c,
      getFullscreenActions: l,
      onFullscreenContextMenu: u,
      onSaveDrawing: h,
      className: p
    } = e;
  let g;
  t[0] !== i ? (g = i === void 0 ? [] : i, t[0] = i, t[1] = g) : g = t[1];
  const f = g,
    v = r === void 0 ? 64 : r;
  let b;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (b = {}, t[2] = b) : b = t[2];
  const [y, w] = kMn(b),
    [E, x] = kMn(null),
    {
      schedule: A
    } = bJe();
  let M;
  t[3] !== n || t[4] !== s || t[5] !== a || t[6] !== f ? (M = (ye, ke) => {
    if (ke.detail !== 0 || ke.button !== 0) return;
    const Re = ke.currentTarget,
      Ne = [...(s ? n.map(GMv) : []), ...(a ? f.map(WMv) : [])],
      Ke = Ne.indexOf(ye),
      qe = Ke === -1 ? void 0 : Ne[Ke + 1] ?? Ne[Ke - 1],
      je = Re.closest(".ui-prompt-input") ?? Re.ownerDocument;
    window.setTimeout(() => $Mv(je, qe), 0);
  }, t[3] = n, t[4] = s, t[5] = a, t[6] = f, t[7] = M) : M = t[7];
  const D = M;
  let L;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (L = (ye, ke) => {
    w(Re => Re[ye] === ke ? Re : {
      ...Re,
      [ye]: ke
    });
  }, t[8] = L) : L = t[8];
  const O = L,
    F = UMv(),
    H = MIv();
  let B;
  t[9] !== p || t[10] !== H ? (B = qr({
    rootClass: "ui-prompt-input-image-grid",
    stylexStyles: [BMv(), H?.variant === "dynamic-island" && KX.gridDynamicIsland, H?.variant === "dynamic-island" && !H.isDynamicIslandActive && KX.gridDynamicIslandInactive],
    className: p
  }), t[9] = p, t[10] = H, t[11] = B) : B = t[11];
  const G = B,
    j = Pn(F.fullscreenContent),
    q = Pn(F.fullscreenActions),
    z = Pn(F.fullscreenAction),
    Y = Pn(F.fullscreenActionIcon),
    Z = Pn(F.fullscreenActionLabel),
    X = Pn(F.fullscreenImage),
    K = Pn(F.fullscreenStage);
  let Q;
  t[12] !== A ? (Q = async (ye, ke) => {
    (await ye.run()) && (x(ke), A(() => {
      x(null);
    }, B0u));
  }, t[12] = A, t[13] = Q) : Q = t[13];
  const te = Q;
  let ee;
  t[14] !== z.className || t[15] !== z.style || t[16] !== Y.className || t[17] !== Y.style || t[18] !== Z.className || t[19] !== Z.style || t[20] !== te ? (ee = (ye, ke, Re) => {
    const Ne = ye.id === "copyImage",
      Ke = qMv(ye.id, Re),
      qe = Ne && Re ? "Copied" : ye.label;
    return H$t("button", {
      type: "button",
      className: z.className,
      style: z.style,
      "aria-label": qe,
      onClick: () => {
        if (Ne) {
          te(ye, ke);
          return;
        }
        ye.run();
      },
      children: [Y5(ki, {
        name: Ke,
        size: 14,
        className: Y.className,
        style: Y.style
      }), Y5("span", {
        className: Z.className,
        style: Z.style,
        children: qe
      })]
    }, ye.id);
  }, t[14] = z.className, t[15] = z.style, t[16] = Y.className, t[17] = Y.style, t[18] = Z.className, t[19] = Z.style, t[20] = te, t[21] = ee) : ee = t[21];
  const ne = ee;
  if (n.length === 0 && f.length === 0) return null;
  const oe = G.className,
    ce = G.style;
  let le;
  if (t[22] !== y || t[23] !== F || t[24] !== n || t[25] !== D || t[26] !== c || t[27] !== s || t[28] !== v) {
    let ye;
    t[30] !== y || t[31] !== F || t[32] !== D || t[33] !== c || t[34] !== s || t[35] !== v ? (ye = (ke, Re) => Y5(zMv, {
      image: ke,
      itemIndex: Re,
      thumbnailHeight: v,
      aspectRatio: y[ke.id],
      styles: F,
      onAspectRatioChange: O,
      onRemove: s,
      onBeforeRemove: D,
      onClick: c
    }, ke.id), t[30] = y, t[31] = F, t[32] = D, t[33] = c, t[34] = s, t[35] = v, t[36] = ye) : ye = t[36], le = n.map(ye), t[22] = y, t[23] = F, t[24] = n, t[25] = D, t[26] = c, t[27] = s, t[28] = v, t[29] = le;
  } else le = t[29];
  let ue;
  if (t[37] !== D || t[38] !== o || t[39] !== a || t[40] !== v || t[41] !== f) {
    let ye;
    t[43] !== D || t[44] !== o || t[45] !== a || t[46] !== v ? (ye = ke => Y5(AMv, {
      attachment: ke,
      thumbnailHeight: v,
      onClick: o,
      onRemove: a,
      onBeforeRemove: D
    }, ke.id), t[43] = D, t[44] = o, t[45] = a, t[46] = v, t[47] = ye) : ye = t[47], ue = f.map(ye), t[37] = D, t[38] = o, t[39] = a, t[40] = v, t[41] = f, t[42] = ue;
  } else ue = t[42];
  let de;
  t[48] !== G.className || t[49] !== G.style || t[50] !== le || t[51] !== ue ? (de = H$t(AX.Grid, {
    className: oe,
    "data-component": "prompt-input-image-grid",
    style: ce,
    children: [le, ue]
  }), t[48] = G.className, t[49] = G.style, t[50] = le, t[51] = ue, t[52] = de) : de = t[52];
  const pe = de;
  if (n.length === 0) return pe;
  let fe;
  t[53] === Symbol.for("react.memo_cache_sentinel") ? (fe = Y5(AX.Backdrop, {}), t[53] = fe) : fe = t[53];
  let me;
  t[54] !== E || t[55] !== z || t[56] !== Z || t[57] !== q || t[58] !== j || t[59] !== X || t[60] !== K || t[61] !== l || t[62] !== n || t[63] !== u || t[64] !== h || t[65] !== ne ? (me = H$t(AX.Portal, {
    children: [fe, Y5(jMv, {
      copiedImageId: E,
      fullscreenActionAttrs: z,
      fullscreenActionLabelAttrs: Z,
      fullscreenActionsAttrs: q,
      fullscreenContentAttrs: j,
      fullscreenImageAttrs: X,
      fullscreenStageAttrs: K,
      getFullscreenActions: l,
      images: n,
      onFullscreenContextMenu: u,
      onSaveDrawing: h,
      renderFullscreenAction: ne
    })]
  }), t[54] = E, t[55] = z, t[56] = Z, t[57] = q, t[58] = j, t[59] = X, t[60] = K, t[61] = l, t[62] = n, t[63] = u, t[64] = h, t[65] = ne, t[66] = me) : me = t[66];
  let Ce;
  return t[67] !== n.length || t[68] !== pe || t[69] !== me ? (Ce = H$t(AX.Root, {
    itemCount: n.length,
    children: [pe, me]
  }), t[67] = n.length, t[68] = pe, t[69] = me, t[70] = Ce) : Ce = t[70], Ce;
}
function WMv(e) {
  return `video:${e.id}`;
}
function GMv(e) {
  return `image:${e.id}`;
}
function O0u(e) {
  return e.length === 0 ? e : [];
}