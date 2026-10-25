function Y$C(t) {
  const e = W$C(43),
    {
      url: n,
      loadError: i,
      loadErrorDetails: r,
      displayedLocalPort: s,
      showErrorDetails: o,
      onShowErrorDetailsChange: a,
      onCopyDetails: l,
      onAskAgent: c,
      onReload: u
    } = t;
  let d, h, p, f, g, _, b, y;
  if (e[0] !== s || e[1] !== i || e[2] !== r || e[3] !== n) {
    const N = r?.startsWith("HTTP ERROR") ?? !1;
    d = G$C(i, r);
    const O = q$C(i, r);
    h = !!r?.trim() && r?.trim() !== d;
    const U = V$C({
      url: n,
      loadErrorCode: d,
      displayedLocalPort: s,
      isHttpError: N
    });
    y = "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-78zum5 glass-6s0dn4 glass-l56j7k glass-1odjw0f glass-jbqb8w glass-1jowytg glass-1o9oefx glass-10ha4xm glass-1cc8a3a glass-9f619", b = "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-2b8uid glass-1lwm3bp glass-1cy49o3 glass-1jlwbde", g = "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-h8yej3 glass-pkkfsy", _ = dht(Jt, {
      as: "h2",
      color: "tertiary",
      size: "2xl",
      className: "glass-193iq5w",
      weight: "regular",
      children: U.title
    }), p = "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-4b2ntj glass-fc7y3v glass-o1l8bm glass-1dbl2gt glass-1bignsj glass-1dt7z5j glass-j0a0fe", f = K$C(U.subtitle, O), e[0] = s, e[1] = i, e[2] = r, e[3] = n, e[4] = d, e[5] = h, e[6] = p, e[7] = f, e[8] = g, e[9] = _, e[10] = b, e[11] = y;
  } else d = e[4], h = e[5], p = e[6], f = e[7], g = e[8], _ = e[9], b = e[10], y = e[11];
  let S;
  e[12] !== p || e[13] !== f ? (S = dht("p", {
    className: p,
    children: f
  }), e[12] = p, e[13] = f, e[14] = S) : S = e[14];
  let k;
  e[15] !== g || e[16] !== _ || e[17] !== S ? (k = _9s("div", {
    className: g,
    children: [_, S]
  }), e[15] = g, e[16] = _, e[17] = S, e[18] = k) : k = e[18];
  let w;
  e[19] !== c ? (w = dht(Fn, {
    onClick: c,
    variant: "outline",
    children: "Ask Agent"
  }), e[19] = c, e[20] = w) : w = e[20];
  let T;
  e[21] !== h || e[22] !== u || e[23] !== a || e[24] !== o ? (T = h ? dht(Fn, {
    onClick: () => a(!o),
    variant: "outline",
    children: o ? "Hide Details" : "Show Details"
  }) : dht(Fn, {
    onClick: u,
    variant: "outline",
    children: "Reload"
  }), e[21] = h, e[22] = u, e[23] = a, e[24] = o, e[25] = T) : T = e[25];
  let I;
  e[26] !== T || e[27] !== w ? (I = _9s("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-1a02dak glass-ehausa",
    children: [w, T]
  }), e[26] = T, e[27] = w, e[28] = I) : I = e[28];
  let A;
  e[29] !== d || e[30] !== h || e[31] !== r || e[32] !== l || e[33] !== o ? (A = o && h && r && dht("div", {
    className: "glass-h8yej3 glass-1lr1uin glass-6fjw03 glass-mkeg23 glass-1y0btm7 glass-1f4weza glass-1043rbw glass-uve7l6 glass-1yxiud8 glass-1rgtt3y glass-yab65l glass-1om1abp glass-1hx0egp glass-dpxx8g",
    children: _9s("div", {
      className: "glass-78zum5 glass-1cy8zhl glass-ehausa",
      children: [dht("div", {
        title: r,
        className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-4b2ntj glass-mpsg8l glass-1wm8ruf glass-o1l8bm glass-37zpob glass-14s4slr glass-dpxx8g glass-126k92a glass-13faqbe glass-j0a0fe",
        children: d ? `${d} \u2014 ${r}` : r
      }), dht(co, {
        "aria-label": "Copy error details",
        icon: "copy",
        onClick: l,
        rootStyle: nv_.copyButton,
        size: "sm"
      })]
    })
  }), e[29] = d, e[30] = h, e[31] = r, e[32] = l, e[33] = o, e[34] = A) : A = e[34];
  let P;
  e[35] !== I || e[36] !== A || e[37] !== b || e[38] !== k ? (P = _9s("div", {
    className: b,
    children: [k, I, A]
  }), e[35] = I, e[36] = A, e[37] = b, e[38] = k, e[39] = P) : P = e[39];
  let M;
  return e[40] !== P || e[41] !== y ? (M = dht("div", {
    className: y,
    children: P
  }), e[40] = P, e[41] = y, e[42] = M) : M = e[42], M;
}
var nv_,
  iv_,
  X$C = L({
    "browser-load-error-page.react.js"() {
      "use strict";

      E(), Rt(), nv_ = {
        copyButton: {
          kmuXW: "glass-2lah0s",
          kSiTet: "glass-190dgpg glass-1o7uuvo",
          $$css: !0
        }
      }, iv_ = new Set(["ERR_CONNECTION_REFUSED", "ERR_CONNECTION_RESET", "ERR_CONNECTION_TIMED_OUT", "ERR_ADDRESS_UNREACHABLE"]);
    }
  });
import { c as Q$C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as Z$C, useState as rv_ } from "./react-runtime/react/esm-index-production.js";
import { createPortal as J$C } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as sv_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function eHC(t) {
  const e = Q$C(36),
    {
      browserId: n,
      browserViewStore: i,
      isActive: r,
      isLocked: s,
      wrapperRef: o
    } = t,
    [a, l] = Yie(500),
    [c, u] = rv_(null),
    [d, h] = rv_(null);
  let p;
  e[0] !== s || e[1] !== l ? (p = () => {
    s && l();
  }, e[0] = s, e[1] = l, e[2] = p) : p = e[2];
  const f = p;
  let g;
  e[3] !== n || e[4] !== i ? (g = H => {
    H.stopPropagation(), i.setLocked(n, !1);
  }, e[3] = n, e[4] = i, e[5] = g) : g = e[5];
  const _ = g,
    b = tHC;
  let y;
  e[6] !== f ? (y = H => {
    H.preventDefault(), f();
  }, e[6] = f, e[7] = y) : y = e[7];
  const S = y;
  let k;
  e[8] !== r || e[9] !== s || e[10] !== o ? (k = () => {
    const H = o.current;
    if (!H || !r || !s) {
      u(null);
      return;
    }
    const W = H.getBoundingClientRect();
    if (W.width <= 0 || W.height <= 0) {
      u(null);
      return;
    }
    u(z => {
      const K = {
        left: W.left,
        top: W.top,
        width: W.width,
        height: W.height
      };
      return z && z.left === K.left && z.top === K.top && z.width === K.width && z.height === K.height ? z : K;
    });
  }, e[8] = r, e[9] = s, e[10] = o, e[11] = k) : k = e[11];
  const w = k;
  let T, I;
  e[12] !== r || e[13] !== s || e[14] !== w || e[15] !== o ? (T = () => {
    if (!s || !r) {
      u(null);
      return;
    }
    const H = o.current;
    if (!H) {
      u(null), h(null);
      return;
    }
    h(H.closest('[data-component="root"]') ?? H.ownerDocument.body), w();
    const W = new ResizeObserver(w);
    W.observe(H);
    const z = H.ownerDocument.defaultView;
    return z?.addEventListener("resize", w), z?.addEventListener("scroll", w, !0), () => {
      W.disconnect(), z?.removeEventListener("resize", w), z?.removeEventListener("scroll", w, !0);
    };
  }, I = [r, s, w, o], e[12] = r, e[13] = s, e[14] = w, e[15] = o, e[16] = T, e[17] = I) : (T = e[16], I = e[17]), Z$C(T, I);
  let A;
  e: {
    if (!c) {
      A = void 0;
      break e;
    }
    let H;
    e[18] !== c.height || e[19] !== c.left || e[20] !== c.top || e[21] !== c.width ? (H = {
      left: c.left,
      top: c.top,
      width: c.width,
      height: c.height
    }, e[18] = c.height, e[19] = c.left, e[20] = c.top, e[21] = c.width, e[22] = H) : H = e[22], A = H;
  }
  const P = A;
  if (!s || !d || !c || !P) return null;
  let M;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (M = {
    0: {
      className: "glass--default-marker glass-ixxii4 glass-18ivbjn glass-78zum5 glass-6s0dn4 glass-l56j7k glass-67bb7w glass-jbqb8w glass-1cpjm7i glass-1hmns74 glass-1y3wzot glass-b0dqd5 glass-hq5o37 glass-1wlytlt glass-kk1bqk glass-1p58mzm glass-124lp2h glass-nsz3kh glass-jku1he glass-18otvig"
    },
    1: {
      className: "glass--default-marker glass-ixxii4 glass-18ivbjn glass-78zum5 glass-6s0dn4 glass-l56j7k glass-67bb7w glass-jbqb8w glass-1cpjm7i glass-1hmns74 glass-1y3wzot glass-b0dqd5 glass-hq5o37 glass-1wlytlt glass-kk1bqk glass-nsz3kh glass-jku1he glass-18otvig glass-xh136z glass-fbg1o9"
    }
  }, e[23] = M) : M = e[23];
  const N = M[!!a << 0],
    O = a || void 0;
  let U;
  e[24] !== _ ? (U = sv_(DD, {
    icon: "pointer-arrow",
    labelStyle: Y1c.takeControlLabel,
    onClick: _,
    onMouseDown: b,
    rootStyle: Y1c.takeControlButton,
    variant: "ghost",
    children: "Take control"
  }), e[24] = _, e[25] = U) : U = e[25];
  let j;
  e[26] !== f || e[27] !== S || e[28] !== P || e[29] !== O || e[30] !== U || e[31] !== N ? (j = sv_("div", {
    ...N,
    "data-browser-lock-overlay": !0,
    "data-component": "browser-lock-overlay",
    "data-feedback-active": O,
    onClick: f,
    onMouseDown: f,
    onWheel: S,
    style: P,
    children: U
  }), e[26] = f, e[27] = S, e[28] = P, e[29] = O, e[30] = U, e[31] = N, e[32] = j) : j = e[32];
  let $;
  return e[33] !== d || e[34] !== j ? ($ = J$C(j, d), e[33] = d, e[34] = j, e[35] = $) : $ = e[35], $;
}
function tHC(t) {
  t.stopPropagation();
}
var Y1c,
  nHC = L({
    "browser-lock-overlay.react.js"() {
      "use strict";

      E(), Rt(), _Be(), Y1c = {
        takeControlButton: {
          kVAEAm: "glass-1n2onr6",
          kY2c9j: "glass-7ve9fu",
          kWkggS: "glass-12peec7 glass-17qml7c",
          kMwMTN: "glass-p1p3u3",
          kEafiO: "glass-178xt8z",
          kWqL5O: "glass-s1s249",
          kt9PQ7: "glass-so031l",
          kZ1KPB: "glass-e0pwq",
          kPef9Z: "glass-13fuv20",
          kSWEuD: "glass-32b0ac",
          kfdmCh: "glass-1q0q8m5",
          k4WBpm: "glass-19ypqd9",
          kLZC3w: "glass-1djdjnu",
          k26BEO: "glass-1mjrfv6",
          kL6WhQ: "glass-29yonx",
          kaZRDh: "glass-tw5fkr",
          kGVxlE: "glass-1nk3xuc glass-yy2r5x",
          kAzted: "glass-1vf2tdm",
          kLKAdn: "glass-13ly8rp",
          kpe85a: "glass-1yraood",
          kGO01o: "glass-1xlntvz",
          kE3dHu: "glass-1jpuwqu",
          kGuDYH: "glass-11wthnw",
          kLWn49: "glass-1ja60sm",
          kOIVth: "glass-11twubx",
          kSiTet: "glass-g01cxk glass-4b9l9n",
          k3aq6I: "glass-1rbuhwb glass-1f3ql1c glass-1xvruvi",
          kfzvcC: "glass-47corl glass-j49l66",
          k1ekBW: "glass-6o7n8i",
          kIyJzY: "glass-qeg5tq",
          kAMwcw: "glass-1jmonln",
          k6sLGO: "glass-6my1t9",
          $$css: !0
        },
        takeControlLabel: {
          k1xSpc: "glass-3nfvp2",
          kGNEyG: "glass-6s0dn4",
          $$css: !0
        }
      };
    }
  });
import { c as ov_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { forwardRef as iHC, useEffect as av_, useImperativeHandle as rHC, useRef as b9s, useState as o9n } from "./react-runtime/react/esm-index-production.js";
import { jsx as cq, jsxs as dMt, Fragment as sHC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function oHC(t) {
  const e = t ? URL.parse(t) : null;
  if (e === null) return {
    protocol: "",
    domain: t || "",
    port: "",
    path: ""
  };
  const n = `${e.protocol}//`,
    i = e.hostname,
    r = e.port ? `:${e.port}` : "",
    s = e.pathname + e.search + e.hash;
  return {
    protocol: n,
    domain: i,
    port: r,
    path: s === "/" ? "" : s
  };
}
function lv_(t, e) {
  const n = e.trim();
  if (!n) return [t];
  const i = t.toLowerCase(),
    r = n.toLowerCase(),
    s = [];
  let o = 0,
    a = i.indexOf(r),
    l = 0;
  for (; a !== -1;) a > o && s.push(t.slice(o, a)), s.push(cq("span", {
    className: "glass-1kjrdcj glass-l1v4ol",
    children: t.slice(a, a + n.length)
  }, l++)), o = a + n.length, a = i.indexOf(r, o);
  return o < t.length && s.push(t.slice(o)), s.length > 0 ? s : [t];
}
function X1c(t, e, n, i) {
  if (t.length === 0 || !n || !i.trim()) return "";
  const r = e >= 0 ? t[e] : t[0];
  if (!r || r.type === "search") return "";
  const s = i.toLowerCase(),
    o = r.url.toLowerCase(),
    a = o.replace(Z1c, "");
  return o.startsWith(s) && o !== s ? r.url.slice(i.length) : a.startsWith(s) && a !== s ? r.url.replace(Z1c, "").slice(s.length) : "";
}
function aHC(t) {
  const e = ov_(38),
    {
      suggestion: n,
      index: i,
      isSelected: r,
      query: s,
      onNavigate: o,
      onHover: a
    } = t,
    [l, c] = o9n(!1);
  let u;
  e[0] !== o || e[1] !== n.url ? (u = N => {
    N.preventDefault(), o(n.url);
  }, e[0] = o, e[1] = n.url, e[2] = u) : u = e[2];
  const d = u;
  let h;
  e[3] !== i || e[4] !== a ? (h = () => {
    a(i);
  }, e[3] = i, e[4] = a, e[5] = h) : h = e[5];
  const p = h;
  let f;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (f = () => {
    c(!0);
  }, e[6] = f) : f = e[6];
  const g = f;
  let _;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    0: {
      className: "glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-h8yej3 glass-uve7l6 glass-1yxiud8 glass-1rgtt3y glass-yab65l glass-dpxx8g glass-1ypdohk glass-jbqb8w glass-1iuyybk glass-18o3ruo glass-972fbf glass-1ejq31n glass-1b4hy2t glass-gfja2r glass-11pwa6s glass-1ws9gjp glass-1qhh985 glass-1sy0etr glass-1tnzt7h glass-yj58a3 glass-1b16gh4 glass-1pjslub glass-1e1y6u3 glass-15406qy glass-7pq1vu glass-6ekqhr glass-1wd3ewq glass-jb2p0i glass-1qlqyl8 glass-1xh6y1q glass-1t35e8 glass-1aazh3f glass-1pd3egz glass-15bjb6t"
    },
    1: {
      className: "glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-h8yej3 glass-uve7l6 glass-1yxiud8 glass-1rgtt3y glass-yab65l glass-dpxx8g glass-1ypdohk glass-18o3ruo glass-972fbf glass-1ejq31n glass-1b4hy2t glass-gfja2r glass-11pwa6s glass-1ws9gjp glass-1qhh985 glass-1sy0etr glass-1tnzt7h glass-yj58a3 glass-1b16gh4 glass-1pjslub glass-1e1y6u3 glass-15406qy glass-7pq1vu glass-6ekqhr glass-1wd3ewq glass-jb2p0i glass-1qlqyl8 glass-1xh6y1q glass-1t35e8 glass-1aazh3f glass-1pd3egz glass-15bjb6t glass-i07v4r glass-1iuyybk"
    }
  }, e[7] = _) : _ = e[7];
  const b = _[!!r << 0];
  let y;
  e[8] !== l || e[9] !== n.favicon || e[10] !== n.type ? (y = cq("div", {
    className: "glass-1pwdyn5 glass-1vatr1o glass-2lah0s glass-78zum5 glass-6s0dn4 glass-l56j7k",
    children: n.favicon && !l ? cq("img", {
      alt: "",
      onError: g,
      src: n.favicon,
      className: "glass-1pwdyn5 glass-1vatr1o glass-19kjcj4 glass-1bl94mz"
    }) : cq($t, {
      color: "tertiary",
      name: n.type === "search" ? "search" : "globe",
      size: 16
    })
  }), e[8] = l, e[9] = n.favicon, e[10] = n.type, e[11] = y) : y = e[11];
  let S;
  e[12] !== n.type ? (S = n.type === "search" && cq("span", {
    className: "glass-4b2ntj",
    children: "Search Google for "
  }), e[12] = n.type, e[13] = S) : S = e[13];
  const k = n.title || n.url;
  let w;
  e[14] !== s || e[15] !== k ? (w = lv_(k, s), e[14] = s, e[15] = k, e[16] = w) : w = e[16];
  let T;
  e[17] !== S || e[18] !== w ? (T = dMt("span", {
    className: "glass-11wthnw glass-1wd3ewq glass-uxw1ft glass-6ikm8r glass-10wlt62 glass-lyipyv",
    children: [S, w]
  }), e[17] = S, e[18] = w, e[19] = T) : T = e[19];
  let I;
  e[20] !== s || e[21] !== n.title || e[22] !== n.type || e[23] !== n.url ? (I = n.type !== "search" && n.title && n.title !== n.url && cq("span", {
    className: "glass-y5h43f glass-4b2ntj glass-uxw1ft glass-6ikm8r glass-10wlt62 glass-lyipyv",
    children: lv_(n.url, s)
  }), e[20] = s, e[21] = n.title, e[22] = n.type, e[23] = n.url, e[24] = I) : I = e[24];
  let A;
  e[25] !== T || e[26] !== I ? (A = dMt("div", {
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-78zum5 glass-dt5ytf glass-5cdhqx",
    children: [T, I]
  }), e[25] = T, e[26] = I, e[27] = A) : A = e[27];
  let P;
  e[28] !== n.isBookmarked ? (P = n.isBookmarked && cq($t, {
    "aria-hidden": !0,
    color: "tertiary",
    name: "star",
    rootStyle: Q1c.bookmarkIndicator,
    size: "sm",
    variant: "filled"
  }), e[28] = n.isBookmarked, e[29] = P) : P = e[29];
  let M;
  return e[30] !== d || e[31] !== p || e[32] !== i || e[33] !== A || e[34] !== P || e[35] !== b || e[36] !== y ? (M = dMt("button", {
    "data-suggestion-index": i,
    onMouseDown: d,
    onMouseEnter: p,
    type: "button",
    ...b,
    children: [y, A, P]
  }), e[30] = d, e[31] = p, e[32] = i, e[33] = A, e[34] = P, e[35] = b, e[36] = y, e[37] = M) : M = e[37], M;
}
function lHC(t) {
  return t > 0 ? t - 1 : -1;
}
var Q1c,
  Z1c,
  cv_,
  cHC = L({
    "browser-omnibar.react.js"() {
      "use strict";

      E(), Rt(), SMi(), qvs(), fu(), Q1c = {
        inputRow: {
          kOIVth: "glass-ehausa",
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          k7Eaqz: "glass-euugli",
          $$css: !0
        },
        bookmarkIndicator: {
          kmuXW: "glass-2lah0s",
          kGuDYH: "glass-1wm8ruf",
          kMwMTN: "glass-1lbmi28",
          $$css: !0
        }
      }, Z1c = /^https?:\/\//i, cv_ = iHC(function (e, n) {
        const i = ov_(64),
          {
            url: r,
            onNavigate: s,
            onEscape: o,
            automationService: a
          } = e,
          l = b9s(null),
          c = b9s(null),
          u = b9s(null),
          [d, h] = o9n(r),
          [p, f] = o9n(!1),
          [g, _] = o9n(!1);
        let b;
        i[0] === Symbol.for("react.memo_cache_sentinel") ? (b = [], i[0] = b) : b = i[0];
        const [y, S] = o9n(b),
          [k, w] = o9n(-1);
        let T;
        i[1] !== r ? (T = () => {
          _(!1), f(!0), h(r), requestAnimationFrame(() => {
            l.current?.focus(), l.current?.select();
          });
        }, i[1] = r, i[2] = T) : T = i[2];
        const I = T;
        let A, P;
        i[3] !== I ? (A = () => ({
          focusAndSelect: I
        }), P = [I], i[3] = I, i[4] = A, i[5] = P) : (A = i[4], P = i[5]), rHC(n, A, P);
        let M, N;
        i[6] !== k ? (M = () => {
          if (k < 0 || !c.current) return;
          const Re = c.current.querySelector(`[data-suggestion-index="${k}"]`);
          Re instanceof HTMLElement && Re.scrollIntoView({
            block: "nearest"
          });
        }, N = [k], i[6] = k, i[7] = M, i[8] = N) : (M = i[7], N = i[8]), av_(M, N);
        let O;
        i[9] !== a ? (O = Re => {
          if (!a || !Re.trim()) {
            S([]), w(-1);
            return;
          }
          const Me = a.getHistory(),
            Fe = a.getBookmarks(qo.PROFILE),
            we = Gvs(Re, Me, Fe);
          S(we), w(-1);
        }, i[9] = a, i[10] = O) : O = i[10];
        const U = O;
        let j;
        i[11] === Symbol.for("react.memo_cache_sentinel") ? (j = () => {
          u.current !== null && (clearTimeout(u.current), u.current = null);
        }, i[11] = j) : j = i[11];
        const $ = j;
        let H, W;
        i[12] === Symbol.for("react.memo_cache_sentinel") ? (W = () => $, H = [$], i[12] = H, i[13] = W) : (H = i[12], W = i[13]), av_(W, H);
        const z = b9s(!1);
        let K;
        i[14] !== d || i[15] !== U ? (K = () => {
          $(), f(!0), z.current = !0, requestAnimationFrame(() => {
            l.current?.select();
          }), U(d);
        }, i[14] = d, i[15] = U, i[16] = K) : K = i[16];
        const G = K;
        let Y;
        i[17] === Symbol.for("react.memo_cache_sentinel") ? (Y = () => {
          z.current && (z.current = !1, l.current?.select());
        }, i[17] = Y) : Y = i[17];
        const Q = Y;
        let X;
        i[18] === Symbol.for("react.memo_cache_sentinel") ? (X = () => {
          $(), u.current = setTimeout(() => {
            u.current = null, f(!1), S([]), w(-1);
          }, 150);
        }, i[18] = X) : X = i[18];
        const ee = X;
        let te;
        i[19] !== s ? (te = Re => {
          $();
          const Me = yMi(Re);
          f(!1), S([]), w(-1), h(Me), s(Me), l.current?.blur();
        }, i[19] = s, i[20] = te) : te = i[20];
        const ie = te;
        let re;
        i[21] !== ie || i[22] !== d || i[23] !== o || i[24] !== k || i[25] !== y || i[26] !== U || i[27] !== r ? (re = Re => {
          if (Re.key === "Enter") Re.preventDefault(), k >= 0 && k < y.length ? ie(y[k].url) : ie(d);else if (Re.key === "ArrowDown") Re.preventDefault(), w(Me => Me < y.length - 1 ? Me + 1 : Me);else if (Re.key === "ArrowUp") Re.preventDefault(), w(lHC);else if (Re.key === "Escape") Re.preventDefault(), f(!1), S([]), w(-1), h(r), l.current?.blur(), o?.();else if (Re.key === "Tab") {
            if (X1c(y, k, !0, d)) {
              Re.preventDefault();
              const Fe = k >= 0 ? y[k] : y[0];
              Fe && (h(Fe.url), U(Fe.url));
            }
          } else if (Re.key === "ArrowRight") {
            const Me = X1c(y, k, !0, d);
            if (Me) {
              const Fe = Re.currentTarget;
              if (Fe.selectionStart === Fe.value.length) {
                Re.preventDefault();
                const we = d + Me;
                h(we), U(we);
              }
            }
          }
        }, i[21] = ie, i[22] = d, i[23] = o, i[24] = k, i[25] = y, i[26] = U, i[27] = r, i[28] = re) : re = i[28];
        const se = re;
        let oe;
        i[29] !== U ? (oe = Re => {
          const Me = Re.target.value;
          h(Me), U(Me);
        }, i[29] = U, i[30] = oe) : oe = i[30];
        const le = oe;
        let ce;
        i[31] !== r ? (ce = () => {
          _(!1), f(!0), h(r);
        }, i[31] = r, i[32] = ce) : ce = i[32];
        const ae = ce;
        let de;
        i[33] === Symbol.for("react.memo_cache_sentinel") ? (de = () => {
          _(!0);
        }, i[33] = de) : de = i[33];
        const ue = de;
        let pe;
        i[34] === Symbol.for("react.memo_cache_sentinel") ? (pe = () => {
          _(!1);
        }, i[34] = pe) : pe = i[34];
        const me = pe,
          fe = p && y.length > 0;
        let be;
        i[35] !== d || i[36] !== p || i[37] !== k || i[38] !== y ? (be = X1c(y, k, p, d), i[35] = d, i[36] = p, i[37] = k, i[38] = y, i[39] = be) : be = i[39];
        const ge = be;
        let _e;
        i[40] !== r ? (_e = oHC(r), i[40] = r, i[41] = _e) : _e = i[41];
        const Ee = _e;
        let ye, Te;
        if (i[42] !== ge || i[43] !== le || i[44] !== ae || i[45] !== G || i[46] !== se || i[47] !== d || i[48] !== p || i[49] !== g || i[50] !== r || i[51] !== Ee) {
          const Re = {
            className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-78zum5 glass-6s0dn4 glass-1n2onr6 glass-f6zju3 glass-1yxiud8 glass-cnij5n glass-yab65l glass-jbqb8w glass-1iuyybk glass-18o3ruo glass-1e1y6u3 glass-1ed109x glass-6ikm8r glass-10wlt62 glass-uxw1ft glass-lyipyv glass-15406qy glass-g3p6pi glass-6ekqhr glass-c342km glass-ng3xce glass-1heor9g glass-dpxx8g glass-jb2p0i glass-1wm8ruf glass-spwq11 glass-14s4slr"
          };
          ye = "glass-1n2onr6 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-78zum5 glass-6s0dn4 glass-1f1oiij", Te = p ? cq(Fu, {
            rootStyle: Q1c.inputRow,
            size: "md",
            variant: "unfilled",
            children: dMt("div", {
              className: "glass-764vg1 glass-ead0dg glass-1n2onr6 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-78zum5 glass-6s0dn4",
              children: [cq(Fu.Input, {
                "aria-label": "Search or enter URL",
                autoFocus: !0,
                className: "glass-h8yej3 glass-f6zju3 glass-196pc8s glass-cnij5n glass-22095l glass-jb2p0i glass-1wm8ruf glass-spwq11 glass-14s4slr",
                onBlur: ee,
                onChange: le,
                onFocus: G,
                onKeyDown: se,
                onMouseUp: Q,
                placeholder: "Search or enter URL",
                ref: l,
                spellCheck: !1,
                type: "text",
                value: d
              }), ge && dMt("span", {
                className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-f6zju3 glass-1yxiud8 glass-cnij5n glass-yab65l glass-47corl glass-6ikm8r glass-10wlt62 glass-78zum5 glass-6s0dn4 glass-uxw1ft glass-jb2p0i glass-1wm8ruf glass-spwq11 glass-14s4slr",
                children: [cq("span", {
                  className: "glass-lshs6z glass-1sdyfia",
                  children: d
                }), cq("span", {
                  className: "glass-4b2ntj glass-byyjgo glass-1sdyfia",
                  children: ge
                })]
              })]
            })
          }) : cq("button", {
            ...Re,
            className: pi("glass-omnibar-display", Re.className),
            onClick: ae,
            onMouseEnter: ue,
            onMouseLeave: me,
            type: "button",
            children: r ? dMt(sHC, {
              children: [g && cq("span", {
                className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-bfkjp0 glass-1arjqg4 glass-1e826z5 glass-fdsagq glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft glass-1wd3ewq glass-47corl glass-78zum5 glass-6s0dn4",
                children: r
              }), dMt("span", {
                "aria-hidden": g ? !0 : void 0,
                ...{
                  0: {
                    className: "glass-78zum5 glass-6s0dn4 glass-6ikm8r glass-10wlt62 glass-euugli glass-19991ni glass-7pq1vu glass-6ekqhr glass-47corl"
                  },
                  1: {
                    className: "glass-78zum5 glass-6s0dn4 glass-6ikm8r glass-10wlt62 glass-euugli glass-19991ni glass-7pq1vu glass-6ekqhr glass-47corl glass-g01cxk"
                  }
                }[!!g << 0],
                children: [cq("span", {
                  className: "glass-4b2ntj glass-byyjgo",
                  children: Ee.protocol
                }), cq("span", {
                  className: "glass-1wd3ewq glass-iiclqw",
                  children: Ee.domain
                }), Ee.port && cq("span", {
                  className: "glass-4b2ntj glass-byyjgo glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft",
                  children: Ee.port
                }), cq("span", {
                  className: "glass-4b2ntj glass-byyjgo glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft",
                  children: Ee.path
                })]
              })]
            }) : cq("span", {
              className: "glass-4b2ntj glass-byyjgo",
              children: "Search or enter URL"
            })
          }), i[42] = ge, i[43] = le, i[44] = ae, i[45] = G, i[46] = se, i[47] = d, i[48] = p, i[49] = g, i[50] = r, i[51] = Ee, i[52] = ye, i[53] = Te;
        } else ye = i[52], Te = i[53];
        let Ce;
        i[54] !== ie || i[55] !== d || i[56] !== k || i[57] !== fe || i[58] !== y ? (Ce = fe && cq("div", {
          ref: c,
          className: "glass-10l6tqk glass-1vknick glass-aow8t4 glass-1kcukb8 glass-1m7fhj7 glass-f1vpex glass-18o3ruo glass-1dcwbjb glass-fo81ep glass-f6zju3 glass-g31tg3 glass-cnij5n glass-43mhey",
          children: cq(Uf, {
            maxHeight: 320,
            scrollbarVisibility: "hover",
            children: y.map((Re, Me) => cq(aHC, {
              index: Me,
              isSelected: Me === k,
              onHover: w,
              onNavigate: ie,
              query: d,
              suggestion: Re
            }, Re.url))
          })
        }), i[54] = ie, i[55] = d, i[56] = k, i[57] = fe, i[58] = y, i[59] = Ce) : Ce = i[59];
        let De;
        return i[60] !== ye || i[61] !== Te || i[62] !== Ce ? (De = dMt("div", {
          className: ye,
          children: [Te, Ce]
        }), i[60] = ye, i[61] = Te, i[62] = Ce, i[63] = De) : De = i[63], De;
      });
    }
  });
import { c as J1c } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as a9n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function uHC(t) {
  return t === r9n ? "arrows-left-right" : t?.startsWith("ipad-") ? "squares" : "mobile";
}
function dHC(t) {
  const e = J1c(8);
  let n, i, r;
  e[0] !== t ? ({
    manager: n,
    variant: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  let s;
  return e[4] !== n || e[5] !== i || e[6] !== r ? (s = r === "annotations" ? a9n(hHC, {
    ...i,
    manager: n
  }) : a9n(uv_, {
    ...i,
    icon: "device-mobile"
  }), e[4] = n, e[5] = i, e[6] = r, e[7] = s) : s = e[7], s;
}
function hHC(t) {
  const e = J1c(12);
  let n, i;
  e[0] !== t ? ({
    manager: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  let r;
  e[3] !== n?.responsiveDesignMode ? (r = n?.responsiveDesignMode.map(pHC), e[3] = n?.responsiveDesignMode, e[4] = r) : r = e[4];
  const s = r;
  let o;
  e[5] !== s ? (o = () => s, e[5] = s, e[6] = o) : o = e[6];
  const a = $M(o);
  let l;
  e[7] !== a ? (l = uHC(a), e[7] = a, e[8] = l) : l = e[8];
  let c;
  return e[9] !== i || e[10] !== l ? (c = a9n(uv_, {
    ...i,
    icon: l,
    pressedStyle: dv_.accentPressed
  }), e[9] = i, e[10] = l, e[11] = c) : c = e[11], c;
}
function pHC(t) {
  return t?.deviceId;
}
function uv_(t) {
  const e = J1c(12),
    {
      active: n,
      disabled: i,
      icon: r,
      onActiveChange: s,
      pressedStyle: o
    } = t,
    a = n ? "Exit Responsive Design Mode" : "Responsive Design Mode";
  let l;
  e[0] !== a ? (l = a9n(to, {
    title: a
  }), e[0] = a, e[1] = l) : l = e[1];
  const c = n ? "Exit responsive design mode" : "Enter responsive design mode",
    u = n ? o : void 0;
  let d;
  e[2] !== n || e[3] !== i || e[4] !== r || e[5] !== s || e[6] !== c || e[7] !== u ? (d = a9n(s2e, {
    "aria-label": c,
    disabled: i,
    icon: r,
    iconSize: "base",
    onPressedChange: s,
    pressed: n,
    rootStyle: u,
    size: "md"
  }), e[2] = n, e[3] = i, e[4] = r, e[5] = s, e[6] = c, e[7] = u, e[8] = d) : d = e[8];
  let h;
  return e[9] !== l || e[10] !== d ? (h = a9n(Cs, {
    content: l,
    placement: "bottom",
    children: d
  }), e[9] = l, e[10] = d, e[11] = h) : h = e[11], h;
}
var dv_,
  mHC = L({
    "browser-responsive-design-mode-toggle.react.js"() {
      "use strict";

      E(), Rt(), h7(), XUi(), dv_ = {
        accentPressed: {
          kWkggS: "glass-tn80vd",
          kMwMTN: "glass-1lcnpwe",
          $$css: !0
        }
      };
    }
  });
import { c as eSc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as fHC, useState as hv_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as lnn, jsxs as gHC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function vHC(t, e) {
  const n = Bi_({
    updatedAt: t,
    now: e
  });
  return n === "today" || n === "yesterday";
}
function _HC(t) {
  return t.length > 0 ? t : _v_;
}
function pv_(t) {
  const e = t.trim();
  if (!e) return;
  const n = URL.parse(e);
  if (n !== null && (n.protocol === "http:" || n.protocol === "https:") && n.host) return n;
}
function mv_(t) {
  return t.pathname === "/" && !t.search && !t.hash ? t.origin : t.href;
}
function bHC(t) {
  return t.startsWith("www.") ? t.slice(4) : t;
}
function yHC(t) {
  const e = t.pathname === "/" ? "" : t.pathname;
  return `${bHC(t.host)}${e}${t.search}${t.hash}`;
}
function SHC(t) {
  const e = t.hostname.toLowerCase();
  return e === "localhost" || e === "127.0.0.1";
}
function fv_(t) {
  return vv_.test(t);
}
function kHC(t) {
  const e = t.trim();
  if (e && !(pv_(e) || fv_(e))) return e;
}
function wHC(t) {
  const e = pv_(t.url);
  if (!e) return;
  const n = yHC(e),
    i = t.title.trim();
  if (fv_(i) || SHC(e)) return {
    id: `history-${t.url}`,
    title: n,
    url: mv_(e),
    leading: {
      type: "favicon",
      src: void 0
    }
  };
  const s = t.favicon.trim() || Ken(t.url) || void 0;
  return {
    id: `history-${t.url}`,
    title: kHC(i),
    host: n,
    url: mv_(e),
    leading: {
      type: "favicon",
      src: s
    }
  };
}
function CHC(t) {
  const e = eSc(4),
    {
      leading: n
    } = t;
  switch (n.type) {
    case "cursor":
      {
        let i;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = lnn($t, {
          color: "primary",
          name: "cursor-logo",
          size: "base",
          variant: "filled"
        }), e[0] = i) : i = e[0], i;
      }
    case "favicon":
      {
        const i = n.src ?? "globe";
        let r;
        return e[1] !== n.src || e[2] !== i ? (r = lnn(auc, {
          size: 14,
          src: n.src
        }, i), e[1] = n.src, e[2] = i, e[3] = r) : r = e[3], r;
      }
    default:
      return n;
  }
}
function THC() {
  const t = eSc(10),
    e = Qe(z4e);
  let n;
  t[0] !== e ? (n = () => e.getHistory(), t[0] = e, t[1] = n) : n = t[1];
  const [i, r] = hv_(n);
  let s, o;
  t[2] !== e ? (s = () => {
    const u = () => {
      r(e.getHistory());
    };
    u();
    const d = e.onDidChangeHistory(u);
    return () => d.dispose();
  }, o = [e], t[2] = e, t[3] = s, t[4] = o) : (s = t[3], o = t[4]), fHC(s, o);
  const a = cN();
  let l;
  if (t[5] !== i || t[6] !== a) {
    let u;
    t[8] !== a ? (u = d => {
      if (!vHC(d.lastVisited, a)) return [];
      const h = wHC(d);
      return h === void 0 ? [] : [h];
    }, t[8] = a, t[9] = u) : u = t[9], l = i.flatMap(u).slice(0, gv_), t[5] = i, t[6] = a, t[7] = l;
  } else l = t[7];
  return l;
}
function EHC(t) {
  const e = eSc(22),
    {
      onNavigate: n
    } = t,
    i = THC();
  let r;
  e[0] !== i ? (r = _HC(i), e[0] = i, e[1] = r) : r = e[1];
  const s = r,
    [o, a] = hv_("");
  let l;
  if (e[2] !== s || e[3] !== o) {
    e: {
      const y = o.trim().toLowerCase();
      if (!y) {
        l = s;
        break e;
      }
      l = s.filter(S => {
        const k = S.title?.toLowerCase() ?? "",
          w = S.host?.toLowerCase() ?? "",
          T = S.url.toLowerCase();
        return k.includes(y) || w.includes(y) || T.includes(y);
      });
    }
    e[2] = s, e[3] = o, e[4] = l;
  } else l = e[4];
  const c = l;
  let u;
  e[5] !== c[0] || e[6] !== n ? (u = y => {
    const S = y.trim();
    if (S) {
      if (Hvs(S)) {
        n(yMi(S));
        return;
      }
      if (c[0]) {
        n(c[0].url);
        return;
      }
      n(yMi(S));
    }
  }, e[5] = c[0], e[6] = n, e[7] = u) : u = e[7];
  const d = u,
    h = o.trim().length > 0;
  let p;
  e[8] !== d || e[9] !== o ? (p = lnn(z_e.Search, {
    "aria-label": "Search history or enter a URL",
    onValueChange: a,
    onSubmit: d,
    placeholder: "Search or enter URL...",
    value: o
  }), e[8] = d, e[9] = o, e[10] = p) : p = e[10];
  const f = h ? "Results" : "Recents";
  let g;
  if (e[11] !== c || e[12] !== n) {
    let y;
    e[14] !== n ? (y = S => lnn(jne.Row, {
      leading: lnn(CHC, {
        leading: S.leading
      }),
      onSelect: () => n(S.url),
      secondaryLabel: S.host,
      title: S.title
    }, S.id), e[14] = n, e[15] = y) : y = e[15], g = c.map(y), e[11] = c, e[12] = n, e[13] = g;
  } else g = e[13];
  let _;
  e[16] !== f || e[17] !== g ? (_ = lnn(z_e.Sections, {
    children: lnn(jne, {
      title: f,
      children: g
    })
  }), e[16] = f, e[17] = g, e[18] = _) : _ = e[18];
  let b;
  return e[19] !== p || e[20] !== _ ? (b = gHC(z_e.Overlay, {
    children: [p, _]
  }), e[19] = p, e[20] = _, e[21] = b) : b = e[21], b;
}
var gv_,
  vv_,
  _v_,
  IHC = L({
    "browser-start-page.react.js"() {
      "use strict";

      E(), Rt(), sTe(), SMi(), MP(), Yn(), Afc(), jWv(), z5n(), gv_ = 5, vv_ = /\bERR_[A-Z0-9_]+\b/, _v_ = [{
        id: "default-cursor-changelog",
        title: "Cursor Changelog",
        host: "cursor.com/changelog",
        url: "https://cursor.com/changelog",
        leading: {
          type: "cursor"
        }
      }, {
        id: "default-cursor-docs",
        title: "Cursor Docs",
        host: "cursor.com/docs",
        url: "https://cursor.com/docs",
        leading: {
          type: "cursor"
        }
      }];
    }
  });
import { c as tSc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as bv_, useState as nSc, createElement as yv_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as l9n, jsxs as Sv_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function xHC(t, e) {
  let n = t,
    i = Dv_,
    r = !1;
  for (const s of e) {
    const o = Math.abs(s - t);
    o <= i && (i = o, n = s, r = !0);
  }
  return {
    position: n,
    snapped: r
  };
}
function AHC(t) {
  return Array.from({
    length: Math.max(0, Math.floor(t / rSc))
  }, (e, n) => (n + 1) * rSc);
}
function RHC(t, e) {
  return `${t === "vertical" ? "Vertical" : "Horizontal"} guide at ${e}px`;
}
function PHC(t) {
  return Q4v(t).map(e => e ? iSc * e.scale : 0);
}