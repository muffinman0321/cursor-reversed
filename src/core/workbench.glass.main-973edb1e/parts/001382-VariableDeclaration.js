var wvp,
  bP,
  Cvp,
  Tvp,
  Evp,
  Qjr,
  XZ,
  Ivp = L({
    "Pill.js"() {
      "use strict";

      E(), Za(), VMr(), rv(), Zu(), xd(), wvp = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, bP = {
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
      }, Cvp = {
        base: {
          kmuXW: "ui-2lah0s",
          kMwMTN: "ui-1heor9g",
          $$css: !0
        }
      }, Tvp = {
        base: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, Evp = {
        base: {
          kmuXW: "ui-2lah0s",
          kMwMTN: "ui-1heor9g",
          $$css: !0
        }
      }, Qjr = {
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
      }, XZ = {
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
import { jsx as R2e, jsxs as YAa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as M0S } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as D0S, useState as XAa, useRef as N0S } from "./react-runtime/react/esm-index-production.js";
function L0S(t) {
  const e = new Map();
  for (const n of t) e.set(n.id, new Set());
  return e;
}
function O0S(t) {
  const e = [];
  for (const [n, i] of t) for (const r of i) e.push({
    kind: "grouped-category",
    groupId: n,
    categoryId: r
  });
  return e;
}
function F0S(t) {
  if (typeof window > "u" || window.matchMedia === void 0) return () => {};
  const e = window.matchMedia(ZAa);
  return e.addEventListener("change", t), () => e.removeEventListener("change", t);
}
function B0S() {
  return typeof window < "u" && window.matchMedia !== void 0 && window.matchMedia(ZAa).matches;
}
function U0S() {
  if (!D0S(F0S, B0S, j0S)) return VY() ? "\u2318\u23CE" : "^\u23CE";
}
function j0S() {
  return !0;
}
function xvp(t) {
  const e = M0S(47),
    {
      dialog: n
    } = t,
    {
      request: i,
      selectedSentiment: r,
      onClose: s,
      onSubmit: o
    } = n,
    a = r !== "up",
    l = a ? i.categoryGroups ?? QAa : QAa,
    c = l.length > 0;
  let u;
  e[0] !== i.categories || e[1] !== a ? (u = a ? i.categories ?? [] : [], e[0] = i.categories, e[1] = a, e[2] = u) : u = e[2];
  const d = u,
    h = (r === "up" ? i.title : i.negativeTitle) ?? "Share feedback",
    [p, f] = XAa(""),
    [g, _] = XAa(H0S);
  let b;
  e[3] !== l ? (b = () => L0S(l), e[3] = l, e[4] = b) : b = e[4];
  const [y, S] = XAa(b),
    k = N0S(null),
    w = U0S();
  let T;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (T = ie => {
    _(re => {
      const se = new Set(re);
      return se.has(ie) ? se.delete(ie) : se.add(ie), se;
    });
  }, e[5] = T) : T = e[5];
  const I = T;
  let A;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (A = (ie, re) => {
    S(se => {
      const oe = new Map(se),
        le = new Set(oe.get(ie) ?? []),
        ce = !le.has(re);
      return re === W_i ? ce ? (le.clear(), le.add(W_i)) : le.delete(W_i) : ce ? (le.delete(W_i), le.add(re)) : le.delete(re), oe.set(ie, le), oe;
    });
  }, e[6] = A) : A = e[6];
  const P = A;
  let M;
  e[7] !== p || e[8] !== y || e[9] !== o || e[10] !== g || e[11] !== r || e[12] !== c ? (M = () => {
    const ie = c ? O0S(y) : Array.from(g, $0S);
    o({
      sentiment: r,
      comment: p.trim(),
      categorySelections: ie
    });
  }, e[7] = p, e[8] = y, e[9] = o, e[10] = g, e[11] = r, e[12] = c, e[13] = M) : M = e[13];
  const N = M;
  let O;
  e[14] !== N ? (O = ie => {
    ie.key === "Enter" && (ie.metaKey || ie.ctrlKey) && (ie.preventDefault(), N());
  }, e[14] = N, e[15] = O) : O = e[15];
  const U = O;
  let j;
  e[16] !== s ? (j = ie => {
    ie || s();
  }, e[16] = s, e[17] = j) : j = e[17];
  let $;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? ($ = R2e(xr.Close, {}), e[18] = $) : $ = e[18];
  let H;
  e[19] !== h ? (H = R2e(xr.Header, {
    title: h,
    children: $
  }), e[19] = h, e[20] = H) : H = e[20];
  let W;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (W = {
    className: "ui-78zum5 ui-dt5ytf ui-1oot3zn"
  }, e[21] = W) : W = e[21];
  let z;
  e[22] !== d || e[23] !== y || e[24] !== l || e[25] !== g || e[26] !== c ? (z = c ? l.map(ie => {
    const re = y.get(ie.id) ?? new Set();
    return YAa("div", {
      "data-group-id": ie.id,
      className: "ui-78zum5 ui-dt5ytf ui-ehausa",
      children: [R2e("span", {
        className: "ui-1wm8ruf ui-1yl5bsf ui-etkqiv",
        children: ie.prompt
      }), R2e("div", {
        className: "ui-78zum5 ui-1a02dak ui-pkkfsy",
        children: ie.categories.map(se => R2e(DD, {
          onClick: () => P(ie.id, se.id),
          selected: re.has(se.id),
          size: "md",
          variant: "ghost",
          children: se.label
        }, se.id))
      })]
    }, ie.id);
  }) : d.length > 0 ? R2e("div", {
    className: "ui-78zum5 ui-1a02dak ui-pkkfsy",
    children: d.map(ie => R2e(DD, {
      onClick: () => I(ie.id),
      selected: g.has(ie.id),
      size: "md",
      variant: "ghost",
      children: ie.label
    }, ie.id))
  }) : null, e[22] = d, e[23] = y, e[24] = l, e[25] = g, e[26] = c, e[27] = z) : z = e[27];
  let K;
  e[28] !== c ? (K = c ? R2e("span", {
    className: "ui-1wm8ruf ui-1yl5bsf ui-etkqiv",
    children: "Anything else?"
  }) : null, e[28] = c, e[29] = K) : K = e[29];
  let G;
  e[30] === Symbol.for("react.memo_cache_sentinel") ? (G = ie => f(ie.target.value), e[30] = G) : G = e[30];
  const Y = i.commentPlaceholder ?? "Share details... (optional)";
  let Q;
  e[31] !== p || e[32] !== U || e[33] !== Y ? (Q = R2e(Fu, {
    layout: "textarea",
    rootStyle: Avp.textareaGroup,
    size: "md",
    children: R2e(Fu.Textarea, {
      "aria-label": "Share details",
      autoResize: !1,
      minRows: 4,
      onChange: G,
      onKeyDown: U,
      placeholder: Y,
      ref: k,
      value: p
    })
  }), e[31] = p, e[32] = U, e[33] = Y, e[34] = Q) : Q = e[34];
  let X;
  e[35] !== z || e[36] !== K || e[37] !== Q ? (X = YAa(xr.Content, {
    className: W.className,
    children: [z, K, Q]
  }), e[35] = z, e[36] = K, e[37] = Q, e[38] = X) : X = e[38];
  let ee;
  e[39] !== N || e[40] !== w ? (ee = R2e(xr.Footer, {
    children: R2e(Fn, {
      kbs: w,
      onClick: N,
      size: "md",
      variant: "primary",
      children: "Submit"
    })
  }), e[39] = N, e[40] = w, e[41] = ee) : ee = e[41];
  let te;
  return e[42] !== X || e[43] !== ee || e[44] !== j || e[45] !== H ? (te = YAa(xr, {
    initialFocus: k,
    onOpenChange: j,
    open: !0,
    size: "lg",
    children: [H, X, ee]
  }), e[42] = X, e[43] = ee, e[44] = j, e[45] = H, e[46] = te) : te = e[46], te;
}
function $0S(t) {
  return {
    kind: "category",
    categoryId: t
  };
}
function H0S() {
  return new Set();
}
var W_i,
  QAa,
  Avp,
  ZAa,
  W0S = L({
    "TurnFeedbackShareDialog.js"() {
      "use strict";

      E(), JRe(), HZ(), Ivp(), Uhe(), Sw(), W_i = "none", QAa = [], Avp = {
        textareaGroup: {
          kAzted: "ui-1edz59j",
          kskxy: "ui-1xiyphd",
          $$css: !0
        }
      }, ZAa = "(hover: none) and (pointer: coarse)";
    }
  });
function G_i(t) {
  return t.kind === "workGroup" && t.presentation === "project" && t.state.kind === "active";
}
function JAa({
  rows: t,
  status: e,
  expandedActivityGroupRowIds: n
}) {
  const i = tRa(t);
  if (i !== void 0 && G_i(i) && i.precedesSentMessage !== !0) return {
    kind: "statusInProjectGroup",
    rowId: i.rowId
  };
  const r = V0S(t, n);
  if (r !== void 0 && (e.priority === "running" || e.priority === "generating") && e.sourceIds.some(o => r.sourceIds.includes(o))) return {
    kind: "suppressed"
  };
  const s = z0S(t);
  return s?.presentation === "project" ? {
    kind: "statusInTurnActions",
    rowId: s.rowId
  } : r?.kind === "activityGroup" && e.priority === "planning" ? {
    kind: "planningInGroup",
    rowId: r.rowId
  } : s !== void 0 ? {
    kind: "statusInTurnActions",
    rowId: s.rowId
  } : {
    kind: "tailRow"
  };
}
function Rvp(t) {
  return G0S(t).filter(e => !(e.kind === "workGroup" && e.rows.length === 0 && e.tailStatus === void 0));
}
function G0S({
  rows: t,
  status: e,
  expandedActivityGroupRowIds: n
}) {
  const i = Y0S(t.filter(l => l.kind !== "tailStatus").map(q0S), e?.isReconnecting === !0);
  if (e === void 0) return J0S(i);
  const r = JAa({
      rows: i,
      status: e,
      expandedActivityGroupRowIds: n
    }),
    s = q_i(i),
    o = K0S(i, n),
    a = {
      ...Pvp(e),
      ...(s === void 0 ? {} : {
        activatesWorkGroup: Mvp(s)
      }),
      ...(o === void 0 ? {} : {
        activatesActivityGroup: Mvp(o)
      })
    };
  switch (r.kind) {
    case "suppressed":
      return i;
    case "statusInProjectGroup":
      return i.map(l => l.rowId === r.rowId && G_i(l) ? {
        ...l,
        tailStatus: Pvp(e)
      } : l);
    case "statusInTurnActions":
      return i.map(l => l.rowId === r.rowId && l.kind === "turnActions" ? {
        ...l,
        tailStatus: a
      } : l);
    case "planningInGroup":
      return i.map(l => l.rowId === r.rowId && l.kind === "activityGroup" ? {
        ...l,
        trailingPlanningStatus: {
          ...a,
          priority: "planning"
        }
      } : l);
    case "tailRow":
      {
        const l = {
          kind: "tailStatus",
          rowId: z_i,
          sourceIds: e.sourceIds,
          status: a
        };
        return NAa(i, [l]);
      }
    default:
      return r;
  }
}
function Pvp(t) {
  return {
    action: t.action,
    loading: !0,
    priority: t.priority,
    ...(t.detail === void 0 ? {} : {
      detail: t.detail
    }),
    ...(t.awaitCountdown === void 0 ? {} : {
      awaitCountdown: t.awaitCountdown
    })
  };
}
function Mvp(t) {
  return {
    rowId: t.rowId,
    sourceIds: t.sourceIds
  };
}
function q0S(t) {
  if (t.kind === "turnActions" && t.tailStatus !== void 0) {
    const {
      tailStatus: e,
      ...n
    } = t;
    return n;
  }
  if (G_i(t) && t.tailStatus !== void 0) {
    const {
      tailStatus: e,
      ...n
    } = t;
    return n;
  }
  return t;
}
function eRa(t) {
  let e = t.length - 1;
  for (; e >= 0 && B_i(t[e]);) e -= 1;
  return e;
}
function z0S(t) {
  for (let e = t.length - 1; e >= 0; e -= 1) {
    const n = t[e];
    if (!B_i(n)) return;
    if (n.kind === "turnActions") return n;
  }
}
function tRa(t) {
  const e = eRa(t);
  return e >= 0 ? t[e] : void 0;
}
function q_i(t) {
  for (let e = eRa(t); e >= 0; e -= 1) {
    const n = t[e];
    if (G_i(n)) return n;
    if (v_i(n)) return;
  }
}
function Dvp(t) {
  const e = tRa(t);
  return e?.kind === "activityGroup" && e.isActiveTail === !0 ? e : void 0;
}
function V0S(t, e) {
  const n = Dvp(t) ?? q_i(t);
  return n !== void 0 && e.has(n.rowId) ? n : void 0;
}
function K0S(t, e) {
  const n = Dvp(t);
  return n === void 0 || e.has(n.rowId) ? void 0 : n;
}
function Y0S(t, e) {
  if (!e) return t;
  const n = [...t],
    i = tRa(n);
  if (i === void 0) return n;
  const r = n.lastIndexOf(i);
  if (r < 0) return n;
  if (X0S(i)) return n.splice(r, 1), n;
  if (i.kind === "activityGroup") {
    const s = Q0S(i.items);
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
function X0S(t) {
  switch (t.kind) {
    case "toolPlaceholder":
      return t.entry.isStreaming === !0;
    case "activity":
      return t.entry.step.type === "tool-call" && t.entry.isStreaming === !0;
    default:
      return !1;
  }
}
function Q0S(t) {
  return t.length === 0 || !Z0S(t[t.length - 1]) ? t : t.slice(0, -1);
}
function Z0S(t) {
  return (t.kind === "toolPlaceholder" || t.step.type === "tool-call") && t.isStreaming === !0;
}
function J0S(t) {
  const e = eRa(t);
  return t.flatMap((n, i) => i === e && G_i(n) && n.rows.length === 1 ? n.rows : n);
}
var z_i,
  Nvp = L({
    "tail-status-placement.js"() {
      "use strict";

      E(), kwe(), U_i(), z_i = "tail-status:current";
    }
  });
function Zjr(t) {
  return Ovp.has(t.kind);
}
function Jjr(t) {
  for (let e = t.length - 1; e >= 0; e -= 1) {
    const n = t[e];
    if (n !== void 0 && !Zjr(n)) return n;
  }
}
function Lvp(t) {
  for (let e = t.length - 1; e >= 0; e -= 1) {
    const n = t[e];
    if (n === void 0 || n.kind === "hostRow" || Zjr(n)) continue;
    if (!A_e(n)) return nRa;
    const i = t[e - 1];
    return {
      endsInSteerBubble: !0,
      clipRowId: i !== void 0 && i.kind === "assistantMarkdown" && i.entry.isStreaming === !0 ? i.rowId : void 0
    };
  }
  return nRa;
}
var Ovp,
  nRa,
  Fvp = L({
    "transcript-tail-chrome.js"() {
      "use strict";

      E(), kwe(), Ovp = new Set(["endOfTurnSummary", "tailStatus", "timeBoundary", "turnActions", "unreadDivider", "workInProgressHeader"]), nRa = {
        endsInSteerBubble: !1,
        clipRowId: void 0
      };
    }
  });
function Bvp(t) {
  return t.message === void 0 && !t.isReconnecting ? V_i : {
    visible: !1,
    canCancel: t.canCancel,
    canViewOutput: t.canViewOutput,
    ...(t.message !== void 0 ? {
      message: t.message
    } : {}),
    ...(t.messageUpdatesInPlace ? {
      messageUpdatesInPlace: !0
    } : {}),
    ...(t.isInterrupting ? {
      isInterrupting: !0
    } : {}),
    ...(t.isReconnecting ? {
      isReconnecting: !0
    } : {})
  };
}
function iRa(t, e) {
  if (t === e) return !0;
  if (t === void 0 || e === void 0) return !1;
  const {
    action: n,
    detail: i,
    loading: r,
    priority: s,
    canCancel: o,
    canViewOutput: a,
    sourceIds: l,
    awaitCountdown: c,
    updatesInPlace: u,
    isReconnecting: d,
    ...h
  } = t;
  return n === e.action && i === e.detail && r === e.loading && s === e.priority && o === e.canCancel && a === e.canViewOutput && u === e.updatesInPlace && d === e.isReconnecting && l.length === e.sourceIds.length && l.every((p, f) => p === e.sourceIds[f]) && ewS(c, e.awaitCountdown);
}
function ewS(t, e) {
  if (t === e) return !0;
  if (t === void 0 || e === void 0) return !1;
  const {
    vm: n,
    startedAtMs: i,
    ...r
  } = t;
  return i === e.startedAtMs && RUr(n, e.vm);
}
function nFA(t) {}
function rRa(t) {
  const e = jvp(t);
  if (e && !iwS({
    rows: t.rows,
    status: e
  })) return e;
}
function Uvp(t) {
  return t.status?.priority === "planning" && (t.hasActiveWorktreeSetup || t.isCloudAgent && !t.hasStreamedAgentContent && t.hasTrailingSubmittedSteer !== !0);
}
function jvp({
  isConversationGenerating: t,
  planningSnapshot: e,
  rows: n
}) {
  if (nwS(n)) return;
  const i = sRa(n),
    r = oRa(n, {
      skipSteerAnchors: i
    });
  return e.isInterrupting === !0 && t && r?.priority !== "blocking" || e.isReconnecting === !0 && t && r?.priority !== "blocking" || r !== void 0 && r.priority !== "blocking" && !t ? e$r(e, t) : twS(n, r ?? e$r(e, t));
}
function twS(t, e) {
  if (e === void 0 || e.priority === "blocking") return e;
  const n = q_i(t);
  if (n?.progressStatus === void 0 || (n.runningTaskCount ?? 0) > 0) return e;
  const {
    detail: i,
    awaitCountdown: r,
    updatesInPlace: s,
    ...o
  } = e;
  return {
    ...o,
    action: n.progressStatus
  };
}
function nwS(t) {
  const e = Jjr(t);
  switch (e?.kind) {
    case "assistantMarkdown":
      return e.entry.isStreaming === !0 && e.entry.markdown.trim().length > 0;
    case "statusLine":
      return e.entry.isStreaming === !0;
    default:
      return !1;
  }
}
function sRa(t) {
  const e = Jjr(t);
  return e !== void 0 && A_e(e);
}
function iwS({
  rows: t,
  status: e
}) {
  if (e.sourceIds.length === 0) return !1;
  const n = new Set(e.sourceIds);
  return e.priority === "running" || e.priority === "blocking" ? t.some(i => i.kind !== "activity" || i.entry.step.type !== "tool-call" || i.entry.step.toolCallVm?.case === "taskToolCall" || e.priority === "blocking" && i.entry.step.approval?.status !== "pending" ? !1 : i.entry.sourceIds.some(r => n.has(r))) : e.priority === "generating" ? t.some(i => exa(i) && i.sourceIds.some(r => n.has(r))) : !1;
}
function $vp(t, e) {
  return t ? e && aRa[e.priority] > aRa[t.priority] ? e : t : e;
}
function oRa(t, e = {}) {
  let n;
  for (let i = t.length - 1; i >= 0; i -= 1) {
    const r = t[i];
    if (r !== void 0 && v_i(r)) {
      if (e.skipSteerAnchors === !0 && A_e(r)) continue;
      break;
    }
    n = $vp(n, rwS(r));
  }
  return n;
}
function rwS(t) {
  switch (t?.kind) {
    case void 0:
      return;
    case "activity":
      return Hvp(t.entry);
    case "activityGroup":
      {
        let e;
        for (let n = t.items.length - 1; n >= 0; n -= 1) e = $vp(e, Hvp(t.items[n]));
        return e;
      }
    case "toolPlaceholder":
      return Wvp(t.entry);
    case "workGroup":
      return oRa(t.rows);
    case "notification":
      return oRa(t.collapsedRows);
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
        const e = t;
        throw new Error(`Unhandled transcript row kind: ${e}`);
      }
  }
}
function Hvp(t) {
  if (!t) return;
  if (t.kind === "toolPlaceholder") return Wvp(t);
  if (t.step.type === "tool-call" && t.step.approval?.status === "pending") return YHt("Waiting for approval", "blocking", t.sourceIds, {
    detail: Gvp(t.step.toolCallVm, t.lane, t.step.mcpToolDisplay)
  });
  const e = t.step.type === "tool-call" && t.step.toolCallVm.case === "taskToolCall" ? t.step.toolCallVm.subagentPendingApproval : void 0;
  if (e !== void 0) return YHt(e.kind === "question" ? "Waiting for response" : "Waiting for approval", "blocking", t.sourceIds, e.summary === void 0 ? {} : {
    detail: e.summary
  });
  if (t.isStreaming === !0 || t.step.status === "generating") switch (t.step.type) {
    case "thinking":
      return YHt("Thinking", "generating", t.sourceIds);
    case "tool-call":
      {
        const i = t.step.toolCallVm;
        if (i?.case === "askQuestionToolCall" && i.isSettled) return;
        const r = i?.case === "awaitToolCall" ? i : void 0,
          s = r !== void 0 ? {
            vm: r,
            ...(t.step.startedAtMs === void 0 ? {} : {
              startedAtMs: t.step.startedAtMs
            })
          } : void 0;
        return YHt(Gvp(i, t.lane, t.step.mcpToolDisplay), "running", t.sourceIds, s === void 0 ? {} : {
          awaitCountdown: s
        });
      }
    default:
      {
        const i = t.step;
        throw new Error(`Unhandled activity step: ${i}`);
      }
  }
}
function Wvp(t) {
  if (t.reason === "unsupported-interactive") return YHt("Waiting for response", "blocking", t.sourceIds, {
    detail: t.label
  });
  if (t.isStreaming === !0) return YHt(swS(t), "running", t.sourceIds);
}
function e$r(t, e) {
  if (!(!t.visible && !e)) return YHt(t.message ?? "Planning next moves", "planning", [], {
    ...(t.canCancel ? {
      canCancel: !0
    } : {}),
    ...(t.canViewOutput ? {
      canViewOutput: !0
    } : {}),
    ...(t.messageUpdatesInPlace ? {
      updatesInPlace: !0
    } : {}),
    ...(t.isReconnecting ? {
      isReconnecting: !0
    } : {})
  });
}
function YHt(t, e, n, i = {}) {
  return {
    action: t,
    loading: !0,
    priority: e,
    sourceIds: n,
    ...i
  };
}
function swS(t) {
  return owS(t) ? "Waiting for subagent" : t.lane ? qvp(t.lane) : `Running ${t.label.toLowerCase()}`;
}
function Gvp(t, e, n) {
  return t?.case === "taskToolCall" ? (t.agentTool === void 0 ? void 0 : h8r(t.agentTool)?.loading) ?? "Waiting for subagent" : n ? n.loading : (t ? Fvi({
    vm: t,
    loading: !0
  }) : void 0) ?? qvp(e);
}
function owS(t) {
  return t.label === "Task";
}
function qvp(t) {
  switch (t) {
    case "shell":
      return "Running shell command";
    case "fileChange":
      return zvp;
    case "browser":
      return "Using browser";
    case "waiting":
      return "Waiting";
    case "default":
    case void 0:
      return "Running tool";
    default:
      {
        const e = t;
        throw new Error(`Unhandled activity lane: ${e}`);
      }
  }
}
var zvp,
  V_i,
  aRa,
  awS = L({
    "tail-status-from-rows.js"() {
      "use strict";

      E(), pHt(), ehp(), E_e(), kwe(), Nvp(), Fvp(), zvp = "Editing file", V_i = {
        visible: !1,
        canCancel: !1,
        canViewOutput: !1
      }, aRa = {
        blocking: 3,
        running: 2,
        generating: 1,
        planning: 0
      };
    }
  });
function yae(t) {
  return {
    kind: "settled-measured",
    stateKey: t
  };
}
function own(t) {
  return {
    kind: "monotonic-streaming",
    stateKey: t
  };
}
function K_i(t) {
  switch (t.kind) {
    case "human":
      {
        const {
            sender: e,
            attachments: n
          } = t.entry.message,
          i = (n ?? []).map(r => r.kind).join(",");
        return yae(`${e === void 0 ? "" : "sender"}:${i}`);
      }
    case "subscriptionEvents":
      return yae(`subscription-events:${t.events.length}`);
    case "assistantMarkdown":
      return t.entry.isStreaming === !0 ? own("streaming") : yae("");
    case "activity":
      {
        const e = t.entry.step;
        if (e.type === "thinking") return t.entry.isStreaming === !0 ? own("thinking:streaming") : yae("thinking");
        const n = `tool:${e.status}:${e.error === !0 ? "error" : "ok"}:${e.approval === void 0 ? "none" : e.approval.status}`;
        return e.status === "generating" ? own(n) : yae(n);
      }
    case "activityGroup":
      {
        const e = `group:${t.isStreaming ? "streaming" : "settled"}:${t.isActiveTail === !0 ? "tail" : "body"}`;
        return t.isStreaming ? own(e) : yae(e);
      }
    case "toolPlaceholder":
      {
        const e = `placeholder:${t.entry.isStreaming === !0 ? "streaming" : "settled"}:${t.entry.hasError === !0 ? "error" : "ok"}`;
        return t.entry.isStreaming === !0 ? own(e) : yae(e);
      }
    case "hostRow":
      return yae(t.entry.geometryKey ?? "");
    case "statusLine":
      return t.entry.isStreaming === !0 ? own("status:streaming") : yae("status");
    case "tailStatus":
      return yae(`tail:${t.status.priority}:${t.status.action}`);
    case "workInProgressHeader":
      return yae("");
    case "workGroup":
      return yae(`work-group:${t.state.kind}:${t.defaultOpen === !0 ? "default-open" : "default-folded"}`);
    case "timeBoundary":
    case "unreadDivider":
      return yae("");
    case "turnActions":
      return yae(t.isPending === !0 ? "pending" : "");
    case "endOfTurnSummary":
      return yae(t.isPending === !0 ? "pending" : "");
    case "notification":
      return yae(`notification:${t.collapsedRows.length > 0 ? "expandable" : "compact"}`);
    default:
      {
        const e = t;
        throw new TypeError(`unhandled transcript row geometry: ${JSON.stringify(e)}`);
      }
  }
}
var lwS = L({
  "transcript-geometry.js"() {
    "use strict";

    E();
  }
});
function Vvp(t, e) {
  return t.kind === "human" && (e.steersPin || t.entry.steer !== !0) && t.entry.hidden !== !0 && t.entry.message.eventNotification !== !0;
}
function Kvp(t, e) {
  return j0n(t, e) && t.entry.loadFailed !== !0 && t.entry.reservedMinHeight === void 0 && t.entry.markdown.trim().length === 0;
}
function Yvp(t, e) {
  const {
    isRowOpen: n,
    needsMemberLoad: i
  } = e;
  if (lRa.has(t.kind)) return [];
  if (t.kind === "activityGroup") return n(t.rowId) || !$0n(t) ? [...t.sourceIds] : i === void 0 ? [] : t.sourceIds.filter(r => i(r));
  if (t.kind === "notification") {
    if (n(t.rowId)) return [...t.sourceIds];
    const r = new Set(t.collapsedRows.flatMap(s => [...s.sourceIds]));
    return t.sourceIds.filter(s => !r.has(s));
  }
  return [...t.sourceIds];
}
function Xvp(t) {
  return t.kind === "workGroup" && t.defaultOpen === !0;
}
function Qvp(t, e, n) {
  switch (t.kind) {
    case "human":
      return t.entry.message.eventNotification === !0 ? e.singleLinePx : e.humanPx;
    case "assistantMarkdown":
      return t.entry.isStreaming === !0 ? e.assistantMarkdownPx : Math.max(e.assistantMarkdownPx, n ?? t.entry.reservedMinHeight ?? 0);
    case "activity":
      return t.entry.step.type === "thinking" ? e.thinkingPx : e.toolPx;
    case "activityGroup":
      return $0n(t) ? e.singleLinePx : 0;
    case "notification":
    case "subscriptionEvents":
    case "tailStatus":
    case "toolPlaceholder":
    case "workInProgressHeader":
      return e.singleLinePx;
    case "workGroup":
      return e.workGroupHeaderPx;
    case "hostRow":
    case "statusLine":
      return e.hostRowPx;
    case "timeBoundary":
      return IAa;
    case "unreadDivider":
      return RAa;
    case "turnActions":
      return qjr;
    case "endOfTurnSummary":
      return Gjr;
    default:
      {
        const i = t;
        throw new TypeError(`Unhandled transcript row height estimate: ${JSON.stringify(i)}`);
      }
  }
}
var lRa,
  cwS = L({
    "transcript-row-policies.js"() {
      "use strict";

      E(), __i(), xAa(), PAa(), kwe(), U_i(), lRa = new Set(["workGroup", "subscriptionEvents", "turnActions", "endOfTurnSummary", "timeBoundary", "unreadDivider"]);
    }
  });
function Zvp({
  finalText: t,
  turnBubbleIds: e,
  getFallbackText: n
}) {
  if (t.trim().length > 0) return t;
  for (let i = e.length - 1; i >= 0; i -= 1) {
    const r = n(e[i]);
    if (r !== void 0 && r.trim().length > 0) return r;
  }
  return t;
}
function Jvp({
  conversationTurnIndex: t,
  continuationTurnIndices: e = []
}) {
  if (!(!e_p(t) || !e.every(e_p))) return Math.max(t, ...e) + 1;
}
function e_p(t) {
  return t !== void 0 && Number.isInteger(t) && t >= 0;
}