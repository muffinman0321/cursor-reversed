var ZOp,
  W2e,
  JOp,
  x6a = L({
    "PromptInputHeaderTray.js"() {
      "use strict";

      E(), rv(), yWt(), Zu(), ZOp = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, W2e = {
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
      }, JOp = 12;
    }
  });
import { jsx as L1i, jsxs as LzS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as OzS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Children as FzS, isValidElement as A6a, cloneElement as BzS } from "./react-runtime/react/esm-index-production.js";
function UzS(t) {
  return {
    root: e6p.base,
    indicator: jzS(t),
    inner: $zS(t)
  };
}
function jzS({
  hasBorder: t,
  isInteractive: e,
  position: n,
  shape: i,
  size: r
}) {
  return [Zhe.base, HzS(r), WzS(n), GzS(i, r), t && Zhe.hasBorder, e && [Wui.root, Zhe.interactive]];
}
function $zS({
  color: t,
  isDot: e,
  isIcon: n,
  isInteractive: i,
  isSingle: r,
  shape: s,
  size: o
}) {
  return [wM.base, qzS(o), s === "pill" ? wM.shapePill : wM.shapeRounded, e && [wM.dot, zzS(o)], r && [wM.single, VzS(o)], n && [wM.icon, KzS(o)], i && wM.interactive, XzS(t), i && t === "overlay" && wM.colorOverlayInteractive];
}
function HzS(t) {
  switch (t) {
    case "xs":
      return Zhe.sizeXs;
    case "sm":
      return Zhe.sizeSm;
    case "md":
      return Zhe.sizeMd;
  }
}
function WzS(t) {
  switch (t) {
    case "top-right":
      return Zhe.positionTopRight;
    case "top-left":
      return Zhe.positionTopLeft;
    case "bottom-right":
      return Zhe.positionBottomRight;
    case "bottom-left":
      return Zhe.positionBottomLeft;
  }
}
function GzS(t, e) {
  if (t === "pill") return Zhe.shapePill;
  switch (e) {
    case "xs":
      return Zhe.shapeRoundedXs;
    case "sm":
      return Zhe.shapeRoundedSm;
    case "md":
      return Zhe.shapeRoundedMd;
  }
}
function qzS(t) {
  switch (t) {
    case "xs":
      return wM.sizeXs;
    case "sm":
      return wM.sizeSm;
    case "md":
      return wM.sizeMd;
  }
}
function zzS(t) {
  switch (t) {
    case "xs":
      return wM.dotSizeXs;
    case "sm":
      return wM.dotSizeSm;
    case "md":
      return wM.dotSizeMd;
  }
}
function VzS(t) {
  switch (t) {
    case "xs":
      return wM.singleSizeXs;
    case "sm":
      return wM.singleSizeSm;
    case "md":
      return wM.singleSizeMd;
  }
}
function KzS(t) {
  switch (t) {
    case "xs":
      return wM.iconSizeXs;
    case "sm":
      return wM.iconSizeSm;
    case "md":
      return wM.iconSizeMd;
  }
}
function YzS(t) {
  switch (t) {
    case "xs":
      return Ezr.sizeXs;
    case "sm":
      return Ezr.sizeSm;
    case "md":
      return Ezr.sizeMd;
  }
}
function XzS(t) {
  switch (t) {
    case "primary":
      return wM.colorPrimary;
    case "secondary":
      return wM.colorSecondary;
    case "tertiary":
      return wM.colorTertiary;
    case "quaternary":
      return wM.colorQuaternary;
    case "cyan":
      return wM.colorCyan;
    case "blue":
      return wM.colorBlue;
    case "red":
      return wM.colorRed;
    case "green":
      return wM.colorGreen;
    case "yellow":
      return wM.colorYellow;
    case "accent":
      return wM.colorAccent;
    case "overlay":
      return wM.colorOverlay;
  }
}
function R6a(t) {
  const e = OzS(33),
    {
      children: n,
      content: i,
      position: r,
      color: s,
      shape: o,
      size: a,
      hidden: l,
      onClick: c,
      "aria-label": u,
      rootStyle: d,
      indicatorStyle: h,
      innerStyle: p,
      borderColor: f,
      ref: g,
      ..._
    } = t,
    b = r === void 0 ? "top-right" : r,
    y = s === void 0 ? "cyan" : s,
    S = o === void 0 ? "rounded" : o,
    k = a === void 0 ? "md" : a,
    w = l === void 0 ? !1 : l,
    T = FzS.only(n),
    A = (A6a(T) ? T.props : null)?.ref ?? null,
    P = H6([g ?? null, A]);
  if (!A6a(T)) return n;
  const M = i == null,
    N = typeof i == "string" && i.length === 1 || typeof i == "number" && i >= 0 && i <= 9,
    O = A6a(i),
    U = c !== void 0;
  let j;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (j = {
    xs: "xs",
    sm: "xs",
    md: "xs"
  }, e[0] = j) : j = e[0];
  const H = j[k],
    W = typeof i == "string" || typeof i == "number",
    z = BzS(T, {
      ..._,
      ref: P
    }),
    K = UzS({
      color: y,
      hasBorder: !!f,
      isDot: M,
      isIcon: O,
      isInteractive: U,
      isSingle: N,
      position: b,
      shape: S,
      size: k
    }),
    G = yr({
      rootClass: "ui-badge",
      stylexStyles: [K.root, d]
    }),
    Y = yr({
      rootClass: "ui-badge-indicator",
      stylexStyles: [K.indicator, h],
      style: f ? {
        "--ui-badge-border-color": f
      } : void 0
    }),
    Q = yr({
      rootClass: "ui-badge-indicator-inner",
      stylexStyles: [K.inner, p]
    }),
    X = M || void 0,
    ee = N || void 0,
    te = O || void 0,
    ie = U || void 0,
    re = f ? !0 : void 0;
  let se;
  e[1] !== y || e[2] !== b || e[3] !== S || e[4] !== k || e[5] !== ie || e[6] !== re || e[7] !== X || e[8] !== ee || e[9] !== te ? (se = {
    "data-position": b,
    "data-color": y,
    "data-shape": S,
    "data-size": k,
    "data-dot": X,
    "data-single": ee,
    "data-icon": te,
    "data-interactive": ie,
    "data-has-border": re
  }, e[1] = y, e[2] = b, e[3] = S, e[4] = k, e[5] = ie, e[6] = re, e[7] = X, e[8] = ee, e[9] = te, e[10] = se) : se = e[10];
  const oe = se;
  let le;
  e[11] !== i || e[12] !== W || e[13] !== k || e[14] !== H ? (le = W ? L1i(Jt, {
    rootStyle: YzS(k),
    size: H,
    weight: "medium",
    children: i
  }) : i, e[11] = i, e[12] = W, e[13] = k, e[14] = H, e[15] = le) : le = e[15];
  let ce;
  e[16] !== Q.className || e[17] !== Q.style || e[18] !== le ? (ce = L1i(yw, {
    iconSize: "sm",
    children: L1i("span", {
      className: Q.className,
      style: Q.style,
      children: le
    })
  }), e[16] = Q.className, e[17] = Q.style, e[18] = le, e[19] = ce) : ce = e[19];
  const ae = ce;
  let de = null;
  if (!w) {
    let pe;
    e[20] !== u || e[21] !== Y.className || e[22] !== Y.style || e[23] !== ae || e[24] !== oe || e[25] !== U || e[26] !== c ? (pe = U ? L1i(gyn, {
      className: Y.className,
      ...oe,
      "aria-label": u,
      onClick: c,
      style: Y.style,
      children: ae
    }) : L1i("span", {
      className: Y.className,
      ...oe,
      "aria-hidden": !0,
      style: Y.style,
      children: ae
    }), e[20] = u, e[21] = Y.className, e[22] = Y.style, e[23] = ae, e[24] = oe, e[25] = U, e[26] = c, e[27] = pe) : pe = e[27], de = pe;
  }
  let ue;
  return e[28] !== z || e[29] !== de || e[30] !== G.className || e[31] !== G.style ? (ue = LzS("div", {
    className: G.className,
    style: G.style,
    children: [z, de]
  }), e[28] = z, e[29] = de, e[30] = G.className, e[31] = G.style, e[32] = ue) : ue = e[32], ue;
}
var e6p,
  Zhe,
  wM,
  Ezr,
  P6a = L({
    "OverlayBadge.js"() {
      "use strict";

      E(), W6(), VMr(), Zu(), Ob(), uR(), WMr(), e6p = {
        base: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-3nfvp2",
          $$css: !0
        }
      }, Zhe = {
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
      }, wM = {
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
      }, Ezr = {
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
function t6p(t) {
  return Math.max(o6p, t * s6p);
}
function n6p(t, e, n, i) {
  if (e.length !== 0) {
    t.beginPath(), t.moveTo(e[0].x * n, e[0].y * i);
    for (let r = 1; r < e.length; r++) t.lineTo(e[r].x * n, e[r].y * i);
    e.length === 1 && t.lineTo(e[0].x * n, e[0].y * i), t.stroke();
  }
}
function Izr(t, e, n, i) {
  t.strokeStyle = a6p, t.lineWidth = t6p(n), t.lineCap = "round", t.lineJoin = "round";
  for (const r of e) n6p(t, r, n, i);
}
function O1i(t, e) {
  const n = e.getBoundingClientRect();
  if (!(n.width <= 0 || n.height <= 0)) return {
    x: Math.min(Math.max((t.clientX - n.left) / n.width, 0), 1),
    y: Math.min(Math.max((t.clientY - n.top) / n.height, 0), 1)
  };
}
async function M6a(t) {
  const {
      image: e,
      strokes: n
    } = t,
    i = e.naturalWidth,
    r = e.naturalHeight;
  if (i <= 0 || r <= 0) throw new Error("Image is not ready to export");
  const s = e.ownerDocument.createElement("canvas");
  s.width = i, s.height = r;
  const o = s.getContext("2d");
  if (!o) throw new Error("Could not create annotation export context");
  o.drawImage(e, 0, 0, i, r), Izr(o, n, i, r);
  const a = await new Promise(l => {
    s.toBlob(l, "image/png");
  });
  if (!a) throw new Error("Could not encode annotated image");
  return {
    bytes: new Uint8Array(await a.arrayBuffer()),
    width: i,
    height: r
  };
}
function i6p(t) {
  const e = t?.trim() ?? "";
  return e === "" ? "annotated.png" : `${e.replace(/\.[^./\\]+$/, "") || "annotated"}.png`;
}
function r6p(t, e) {
  const n = new ArrayBuffer(t.byteLength);
  return new Uint8Array(n).set(t), new File([n], i6p(e), {
    type: "image/png"
  });
}
var s6p,
  o6p,
  a6p,
  D6a = L({
    "image-annotation.js"() {
      "use strict";

      E(), s6p = 1 / 200, o6p = 2, a6p = "#ff0000";
    }
  });
import { jsx as Ust, jsxs as QzS, Fragment as ZzS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as JzS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function eVS(t) {
  const e = JzS(37),
    {
      attachment: n,
      thumbnailHeight: i,
      onClick: r,
      onRemove: s,
      onBeforeRemove: o
    } = t;
  let a;
  e[0] !== i ? (a = tVS(i, u6p), e[0] = i, e[1] = a) : a = e[1];
  const c = `${a}px`;
  let u;
  if (e[2] !== c) {
    const K = {
      "--ui-prompt-input-attachment-tile-width": `${c6p}px`,
      "--ui-prompt-input-attachment-tile-height": c
    };
    u = yr({
      rootClass: "ui-prompt-input-attachment-preview",
      stylexStyles: [pGt.preview, l6p],
      style: K
    }), e[2] = c, e[3] = u;
  } else u = e[3];
  const d = u,
    h = r ? pGt.buttonTile : null;
  let p;
  e[4] !== h ? (p = yr({
    rootClass: "ui-prompt-input-attachment-tile",
    stylexStyles: [pGt.tile, pGt.videoTile, h]
  }), e[4] = h, e[5] = p) : p = e[5];
  const f = p;
  let g;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    className: "ui-10l6tqk ui-10a8y8t ui-h8yej3 ui-5yr21d ui-l1xv1r ui-1lliihq"
  }, e[6] = g) : g = e[6];
  const _ = g;
  let b;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    className: "ui-vbrbi7 ui-10l6tqk ui-wa60dl ui-1nrll8i ui-1vjfegm ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1fxahjc ui-10yevjz ui-2lah0s ui-c8ce4q ui-j5toj7 ui-16ti9za ui-11hym3f ui-3mhq3d ui-1e8dspq ui-11lhmoz"
  }, e[7] = b) : b = e[7];
  const y = b;
  let S;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (S = {
    className: "ui-2lah0s ui-1ox8vmk ui-5m6it2 ui-1y30pys"
  }, e[8] = S) : S = e[8];
  const k = S;
  let w;
  e[9] !== n.id || e[10] !== o || e[11] !== s ? (w = K => {
    o?.(`video:${n.id}`, K), s?.(n.id);
  }, e[9] = n.id, e[10] = o, e[11] = s, e[12] = w) : w = e[12];
  const T = w;
  let I;
  e[13] !== n || e[14] !== r ? (I = () => {
    r?.(n);
  }, e[13] = n, e[14] = r, e[15] = I) : I = e[15];
  const A = I,
    P = n.name ?? "Attached video";
  let M;
  e[16] !== n.url ? (M = n.url ? Ust("video", {
    className: _.className,
    style: _.style,
    muted: !0,
    playsInline: !0,
    preload: "metadata",
    src: n.url
  }) : null, e[16] = n.url, e[17] = M) : M = e[17];
  let N;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (N = Ust("span", {
    className: y.className,
    style: y.style,
    children: Ust("svg", {
      className: k.className,
      style: k.style,
      fill: "currentColor",
      viewBox: "0 0 24 24",
      "aria-hidden": "true",
      children: Ust("path", {
        d: "M8 5v14l11-7z"
      })
    })
  }), e[18] = N) : N = e[18];
  let O;
  e[19] !== M ? (O = QzS(ZzS, {
    children: [M, N]
  }), e[19] = M, e[20] = O) : O = e[20];
  const U = O;
  let j;
  e[21] !== A || e[22] !== P || e[23] !== r || e[24] !== f.className || e[25] !== f.style || e[26] !== U ? (j = r ? Ust("button", {
    type: "button",
    "aria-label": `Open video ${P}`,
    className: f.className,
    style: f.style,
    onClick: A,
    title: P,
    children: U
  }) : Ust("div", {
    role: "img",
    "aria-label": P,
    className: f.className,
    style: f.style,
    title: P,
    children: U
  }), e[21] = A, e[22] = P, e[23] = r, e[24] = f.className, e[25] = f.style, e[26] = U, e[27] = j) : j = e[27];
  const $ = j,
    H = `video:${n.id}`;
  let W;
  e[28] !== T || e[29] !== s || e[30] !== $ ? (W = s ? Ust(R6a, {
    content: Ust($t, {
      name: "close",
      size: 9
    }),
    position: "top-right",
    color: "overlay",
    shape: "pill",
    size: "sm",
    onClick: T,
    "aria-label": "Remove video",
    borderColor: "var(--prompt-input-container-bg)",
    rootStyle: pGt.badgeRoot,
    indicatorStyle: pGt.badgeIndicator,
    children: $
  }) : $, e[28] = T, e[29] = s, e[30] = $, e[31] = W) : W = e[31];
  let z;
  return e[32] !== d.className || e[33] !== d.style || e[34] !== H || e[35] !== W ? (z = Ust("div", {
    className: d.className,
    style: d.style,
    "data-media-preview": "",
    "data-attachment-id": H,
    children: W
  }), e[32] = d.className, e[33] = d.style, e[34] = H, e[35] = W, e[36] = z) : z = e[36], z;
}
function tVS(t, e) {
  return typeof t == "number" && Number.isFinite(t) ? Math.max(1, t) : e;
}
var l6p,
  pGt,
  c6p,
  u6p,
  nVS = L({
    "PromptInputVideoPreview.js"() {
      "use strict";

      E(), P6a(), Zu(), xd(), l6p = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, pGt = {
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
      }, c6p = 96, u6p = 60;
    }
  });
import { jsxs as iVS, jsx as d6p } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useRef as N6a, useEffect as h6p } from "./react-runtime/react/esm-index-production.js";
function ZCn(t, e, n) {
  if (!t || t.width <= 0 || t.height <= 0) return;
  const i = t.getContext("2d");
  i && (i.clearRect(0, 0, t.width, t.height), Izr(i, n.length > 0 ? [...e, n] : e, t.width, t.height));
}
function rVS(t) {
  const e = t.parentElement?.parentElement,
    n = t.naturalWidth,
    i = t.naturalHeight;
  if (!e || e.clientWidth <= 0 || e.clientHeight <= 0 || n <= 0 || i <= 0) return;
  const r = Math.max(n, i),
    s = r <= L6a ? L6a / r : 1;
  let o = n * s,
    a = i * s;
  const l = Math.min(e.clientWidth / o, e.clientHeight / a, 1);
  o *= l, a *= l, t.style.width = `${Math.max(1, Math.round(o))}px`, t.style.height = `${Math.max(1, Math.round(a))}px`, t.style.imageRendering = o > n ? "pixelated" : "auto";
}
function sVS(t, e, n, i) {
  if (!t || !e) return;
  const r = Math.round(e.clientWidth),
    s = Math.round(e.clientHeight);
  r <= 0 || s <= 0 || ((t.width !== r || t.height !== s) && (t.width = r, t.height = s), ZCn(t, n, i));
}
function oVS({
  image: t,
  imageRef: e,
  strokes: n,
  disabled: i,
  onStrokesChange: r,
  onContextMenu: s
}) {
  const o = N6a(null),
    a = N6a([]),
    l = N6a(n);
  l.current = n, h6p(() => {
    const f = e.current;
    if (!f) return;
    const g = () => {
      rVS(f), sVS(o.current, f, l.current, a.current);
    };
    g();
    const _ = new ResizeObserver(g);
    _.observe(f);
    const b = f.parentElement?.parentElement;
    return b && _.observe(b), f.addEventListener("load", g), () => {
      _.disconnect(), f.removeEventListener("load", g);
    };
  }, [e]), h6p(() => {
    ZCn(o.current, n, a.current);
  }, [n]);
  const c = f => f.isPrimary && f.button === 0,
    u = f => {
      if (i || !c(f)) return;
      f.preventDefault(), f.stopPropagation();
      const g = o.current;
      if (!g) return;
      const _ = O1i(f.nativeEvent, g);
      _ && (g.setPointerCapture(f.pointerId), a.current = [_], ZCn(g, l.current, a.current));
    },
    d = f => {
      if (i || a.current.length === 0) return;
      f.preventDefault(), f.stopPropagation();
      const g = o.current;
      if (!g) return;
      const _ = O1i(f.nativeEvent, g);
      _ && (a.current.push(_), ZCn(g, l.current, a.current));
    },
    h = f => {
      if (i || a.current.length === 0) return;
      f.preventDefault(), f.stopPropagation();
      const g = o.current,
        _ = g ? O1i(f.nativeEvent, g) : void 0,
        b = _ ? [...a.current, _] : a.current,
        y = [...l.current, b];
      l.current = y, a.current = [], r(y), ZCn(g, y, []), g?.releasePointerCapture(f.pointerId);
    },
    p = f => {
      a.current.length !== 0 && (f.preventDefault(), f.stopPropagation(), a.current = [], ZCn(o.current, l.current, []), o.current?.releasePointerCapture(f.pointerId));
    };
  return iVS("div", {
    "data-component": "prompt-input-image-annotation",
    className: "ui-1n2onr6 ui-1rg5ohu ui-193iq5w ui-mz0i5r",
    children: [d6p("img", {
      alt: t.alt ?? "Attached image",
      "data-component": "prompt-input-image-annotation-image",
      draggable: !1,
      ref: e,
      src: t.url,
      className: "ui-1lliihq ui-193iq5w ui-mz0i5r ui-14atkfc ui-t7dq6l ui-19kjcj4 ui-87ps6o"
    }), d6p("canvas", {
      "data-component": "prompt-input-image-annotation-canvas",
      onContextMenu: s,
      onPointerCancel: p,
      onPointerDown: u,
      onPointerMove: d,
      onPointerUp: h,
      ref: o,
      className: "ui-10l6tqk ui-13vifvy ui-3m8u43 ui-1ey2m1c ui-u96u03 ui-h8yej3 ui-5yr21d ui-5ve5x3 ui-sid9ct"
    })]
  });
}
var L6a,
  aVS = L({
    "PromptInputImageAnnotation.js"() {
      "use strict";

      E(), D6a(), L6a = 200;
    }
  });
import { jsxs as JCn, jsx as s$, Fragment as lVS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as O6a } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as F1i, useRef as F6a, useCallback as xzr } from "./react-runtime/react/esm-index-production.js";
function cVS() {
  return xae.grid;
}
function uVS() {
  return {
    root: xae.root,
    lightboxItem: xae.lightboxItem,
    image: xae.image,
    fullscreenContent: xae.fullscreenContent,
    fullscreenActions: xae.fullscreenActions,
    fullscreenAction: xae.fullscreenAction,
    fullscreenActionIcon: xae.fullscreenActionIcon,
    fullscreenActionLabel: xae.fullscreenActionLabel,
    fullscreenImage: xae.fullscreenImage,
    fullscreenStage: xae.fullscreenStage
  };
}
function dVS(t, e) {
  ((e === void 0 ? void 0 : Array.from(t.querySelectorAll("[data-attachment-id]")).find(r => r.dataset.attachmentId === e))?.querySelector('button[aria-label^="Remove"]') ?? t.querySelector(".ProseMirror"))?.focus();
}
function p6p(t) {
  const e = O6a(71),
    {
      images: n,
      videos: i,
      thumbnailHeight: r,
      onRemove: s,
      onVideoClick: o,
      onVideoRemove: a,
      onImageClick: l,
      getFullscreenActions: c,
      onFullscreenContextMenu: u,
      onSaveDrawing: d,
      className: h
    } = t;
  let p;
  e[0] !== i ? (p = i === void 0 ? [] : i, e[0] = i, e[1] = p) : p = e[1];
  const f = p,
    g = r === void 0 ? 64 : r;
  let _;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (_ = {}, e[2] = _) : _ = e[2];
  const [b, y] = F1i(_),
    [S, k] = F1i(null),
    {
      schedule: w
    } = Q8();
  let T;
  e[3] !== n || e[4] !== s || e[5] !== a || e[6] !== f ? (T = (ue, pe) => {
    if (pe.detail !== 0 || pe.button !== 0) return;
    const me = pe.currentTarget,
      fe = [...(s ? n.map(pVS) : []), ...(a ? f.map(hVS) : [])],
      be = fe.indexOf(ue),
      ge = be === -1 ? void 0 : fe[be + 1] ?? fe[be - 1],
      _e = me.closest(".ui-prompt-input") ?? me.ownerDocument;
    window.setTimeout(() => dVS(_e, ge), 0);
  }, e[3] = n, e[4] = s, e[5] = a, e[6] = f, e[7] = T) : T = e[7];
  const I = T;
  let A;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (A = (ue, pe) => {
    y(me => me[ue] === pe ? me : {
      ...me,
      [ue]: pe
    });
  }, e[8] = A) : A = e[8];
  const P = A,
    M = uVS(),
    N = V3p();
  let O;
  e[9] !== h || e[10] !== N ? (O = yr({
    rootClass: "ui-prompt-input-image-grid",
    stylexStyles: [cVS(), N?.variant === "dynamic-island" && xae.gridDynamicIsland, N?.variant === "dynamic-island" && !N.isDynamicIslandActive && xae.gridDynamicIslandInactive],
    className: h
  }), e[9] = h, e[10] = N, e[11] = O) : O = e[11];
  const U = O,
    j = yn(M.fullscreenContent),
    $ = yn(M.fullscreenActions),
    H = yn(M.fullscreenAction),
    W = yn(M.fullscreenActionIcon),
    z = yn(M.fullscreenActionLabel),
    K = yn(M.fullscreenImage),
    G = yn(M.fullscreenStage);
  let Y;
  e[12] !== w ? (Y = async (ue, pe) => {
    (await ue.run()) && (k(pe), w(() => {
      k(null);
    }, g6p));
  }, e[12] = w, e[13] = Y) : Y = e[13];
  const Q = Y;
  let X;
  e[14] !== H.className || e[15] !== H.style || e[16] !== W.className || e[17] !== W.style || e[18] !== z.className || e[19] !== z.style || e[20] !== Q ? (X = (ue, pe, me) => {
    const fe = ue.id === "copyImage",
      be = gVS(ue.id, me),
      ge = fe && me ? "Copied" : ue.label;
    return JCn("button", {
      type: "button",
      className: H.className,
      style: H.style,
      "aria-label": ge,
      onClick: () => {
        if (fe) {
          Q(ue, pe);
          return;
        }
        ue.run();
      },
      children: [s$($t, {
        name: be,
        size: 14,
        className: W.className,
        style: W.style
      }), s$("span", {
        className: z.className,
        style: z.style,
        children: ge
      })]
    }, ue.id);
  }, e[14] = H.className, e[15] = H.style, e[16] = W.className, e[17] = W.style, e[18] = z.className, e[19] = z.style, e[20] = Q, e[21] = X) : X = e[21];
  const ee = X;
  if (n.length === 0 && f.length === 0) return null;
  const te = U.className,
    ie = U.style;
  let re;
  if (e[22] !== b || e[23] !== M || e[24] !== n || e[25] !== I || e[26] !== l || e[27] !== s || e[28] !== g) {
    let ue;
    e[30] !== b || e[31] !== M || e[32] !== I || e[33] !== l || e[34] !== s || e[35] !== g ? (ue = (pe, me) => s$(vVS, {
      image: pe,
      itemIndex: me,
      thumbnailHeight: g,
      aspectRatio: b[pe.id],
      styles: M,
      onAspectRatioChange: P,
      onRemove: s,
      onBeforeRemove: I,
      onClick: l
    }, pe.id), e[30] = b, e[31] = M, e[32] = I, e[33] = l, e[34] = s, e[35] = g, e[36] = ue) : ue = e[36], re = n.map(ue), e[22] = b, e[23] = M, e[24] = n, e[25] = I, e[26] = l, e[27] = s, e[28] = g, e[29] = re;
  } else re = e[29];
  let se;
  if (e[37] !== I || e[38] !== o || e[39] !== a || e[40] !== g || e[41] !== f) {
    let ue;
    e[43] !== I || e[44] !== o || e[45] !== a || e[46] !== g ? (ue = pe => s$(eVS, {
      attachment: pe,
      thumbnailHeight: g,
      onClick: o,
      onRemove: a,
      onBeforeRemove: I
    }, pe.id), e[43] = I, e[44] = o, e[45] = a, e[46] = g, e[47] = ue) : ue = e[47], se = f.map(ue), e[37] = I, e[38] = o, e[39] = a, e[40] = g, e[41] = f, e[42] = se;
  } else se = e[42];
  let oe;
  e[48] !== U.className || e[49] !== U.style || e[50] !== re || e[51] !== se ? (oe = JCn(yM.Grid, {
    className: te,
    "data-component": "prompt-input-image-grid",
    style: ie,
    children: [re, se]
  }), e[48] = U.className, e[49] = U.style, e[50] = re, e[51] = se, e[52] = oe) : oe = e[52];
  const le = oe;
  if (n.length === 0) return le;
  let ce;
  e[53] === Symbol.for("react.memo_cache_sentinel") ? (ce = s$(yM.Backdrop, {}), e[53] = ce) : ce = e[53];
  let ae;
  e[54] !== S || e[55] !== H || e[56] !== z || e[57] !== $ || e[58] !== j || e[59] !== K || e[60] !== G || e[61] !== c || e[62] !== n || e[63] !== u || e[64] !== d || e[65] !== ee ? (ae = JCn(yM.Portal, {
    children: [ce, s$(mVS, {
      copiedImageId: S,
      fullscreenActionAttrs: H,
      fullscreenActionLabelAttrs: z,
      fullscreenActionsAttrs: $,
      fullscreenContentAttrs: j,
      fullscreenImageAttrs: K,
      fullscreenStageAttrs: G,
      getFullscreenActions: c,
      images: n,
      onFullscreenContextMenu: u,
      onSaveDrawing: d,
      renderFullscreenAction: ee
    })]
  }), e[54] = S, e[55] = H, e[56] = z, e[57] = $, e[58] = j, e[59] = K, e[60] = G, e[61] = c, e[62] = n, e[63] = u, e[64] = d, e[65] = ee, e[66] = ae) : ae = e[66];
  let de;
  return e[67] !== n.length || e[68] !== le || e[69] !== ae ? (de = JCn(yM.Root, {
    itemCount: n.length,
    children: [le, ae]
  }), e[67] = n.length, e[68] = le, e[69] = ae, e[70] = de) : de = e[70], de;
}
function hVS(t) {
  return `video:${t.id}`;
}
function pVS(t) {
  return `image:${t.id}`;
}
function m6p(t) {
  return t.length === 0 ? t : [];
}