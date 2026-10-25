var eFs,
  sev = W({
    "task-followup-utils.js"() {
      "use strict";

      I(), eFs = "Follow up task ";
    }
  });
function Ysu(e) {
  return Object.keys(e).filter(t => e[t] !== void 0);
}
function tFs(e, t) {
  if (e === t) return !0;
  if (e === null || t === null) return !1;
  if (typeof e != "object" || typeof t != "object") return Object.is(e, t);
  const n = Array.isArray(e);
  if (n !== Array.isArray(t)) return !1;
  if (n) {
    const a = e,
      c = t;
    if (a.length !== c.length) return !1;
    for (let l = 0; l < a.length; l++) if (!tFs(a[l], c[l])) return !1;
    return !0;
  }
  const i = e,
    r = t,
    s = Ysu(i),
    o = new Set(Ysu(r));
  if (s.length !== o.size) return !1;
  for (const a of s) if (!o.has(a) || !tFs(i[a], r[a])) return !1;
  return !0;
}
var oev = W({
  "tool-call-view-model.js"() {
    "use strict";

    I();
  }
});
import { jsx as kG, jsxs as Zse, Fragment as aev } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as nBi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as nAn } from "./react-runtime/react/esm-index-production.js";
function Xsu(e) {
  const t = nBi(11),
    {
      cursorPosition: n,
      renderedWidth: i,
      naturalWidth: r,
      renderedHeight: s,
      naturalHeight: o
    } = e,
    a = n.x / r * 100,
    c = n.y / o * 100,
    l = i / r,
    u = s / o,
    h = (l + u) / 2,
    p = Math.max(24, 32 * h);
  let g;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    className: "ui-10l6tqk ui-47corl ui-ewr88n"
  }, t[0] = g) : g = t[0];
  const f = g;
  let v;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (v = {
    className: "ui-10l6tqk ui-u96u03 ui-13vifvy ui-16rqkct ui-dh2fpr ui-1y0btm7 ui-1rwoj0y ui-11lhmoz ui-1isz15 ui-1m9vv7p ui-a3vuyk ui-a4qsjk"
  }, t[1] = v) : v = t[1];
  const b = v,
    y = `${a}%`,
    w = `${c}%`;
  let E;
  t[2] !== y || t[3] !== w ? (E = {
    ...f.style,
    left: y,
    top: w
  }, t[2] = y, t[3] = w, t[4] = E) : E = t[4];
  let x;
  t[5] !== n.type || t[6] !== p ? (x = n.type === "click" && kG("div", {
    className: b.className,
    style: {
      ...b.style,
      width: p,
      height: p
    }
  }), t[5] = n.type, t[6] = p, t[7] = x) : x = t[7];
  let A;
  return t[8] !== E || t[9] !== x ? (A = Zse("div", {
    className: f.className,
    style: E,
    children: [Zsu, x]
  }), t[8] = E, t[9] = x, t[10] = A) : A = t[10], A;
}
function cev(e) {
  const t = nBi(11),
    {
      screenshotDataUri: n,
      cursorPosition: i
    } = e,
    [r, s] = nAn(null),
    [o, a] = nAn(null);
  let c;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = v => {
    if (!v) return;
    const b = new ResizeObserver(y => {
      for (const w of y) {
        const {
          width: E,
          height: x
        } = w.contentRect;
        a({
          w: E,
          h: x
        });
      }
    });
    return b.observe(v), () => b.disconnect();
  }, t[0] = c) : c = t[0];
  const l = c;
  let u;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (u = v => {
    const b = v.currentTarget;
    s({
      w: b.naturalWidth,
      h: b.naturalHeight
    }), a({
      w: b.clientWidth,
      h: b.clientHeight
    });
  }, t[1] = u) : u = t[1];
  const h = u;
  let p;
  t[2] !== n ? (p = kG("img", {
    ref: l,
    src: n,
    alt: "Computer use screenshot",
    className: "ui-h8yej3 ui-5yr21d ui-l1xv1r ui-1lliihq ui-1e1y6u3",
    onLoad: h
  }), t[2] = n, t[3] = p) : p = t[3];
  let g;
  t[4] !== i || t[5] !== r || t[6] !== o ? (g = i && r && o && kG(Xsu, {
    cursorPosition: i,
    renderedWidth: o.w,
    naturalWidth: r.w,
    renderedHeight: o.h,
    naturalHeight: r.h
  }), t[4] = i, t[5] = r, t[6] = o, t[7] = g) : g = t[7];
  let f;
  return t[8] !== p || t[9] !== g ? (f = Zse("div", {
    "data-computer-use-screenshot": "",
    className: "ui-1n2onr6 ui-2lah0s ui-1lliihq ui-upz64d ui-1mm9u0k ui-pgsqhg ui-h2ylfo ui-11fneen ui-1mds6oj ui-1e1y6u3 ui-b3r6kr ui-i07v4r",
    children: [p, g]
  }), t[8] = p, t[9] = g, t[10] = f) : f = t[10], f;
}
function lev(e) {
  const t = nBi(19),
    {
      screenshotDataUri: n,
      cursorPosition: i,
      isOpen: r,
      onOpenChange: s,
      children: o
    } = e,
    [a, c] = nAn(null),
    [l, u] = nAn(null);
  let h;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (h = A => {
    if (!A) return;
    const M = new ResizeObserver(D => {
      for (const L of D) {
        const {
          width: O,
          height: F
        } = L.contentRect;
        u({
          w: O,
          h: F
        });
      }
    });
    return M.observe(A), () => M.disconnect();
  }, t[0] = h) : h = t[0];
  const p = h;
  let g;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (g = A => {
    const M = A.currentTarget;
    c({
      w: M.naturalWidth,
      h: M.naturalHeight
    }), u({
      w: M.clientWidth,
      h: M.clientHeight
    });
  }, t[1] = g) : g = t[1];
  const f = g;
  let v;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (v = Zse(Ql.Header, {
    children: [kG(Ql.Title, {
      children: "Screenshot"
    }), kG(Ql.Close, {})]
  }), t[2] = v) : v = t[2];
  let b;
  t[3] !== n ? (b = kG("img", {
    ref: p,
    src: n,
    alt: "Computer use screenshot (full)",
    className: "ui-193iq5w ui-t7dq6l ui-1lliihq",
    onLoad: f
  }), t[3] = n, t[4] = b) : b = t[4];
  let y;
  t[5] !== i || t[6] !== a || t[7] !== l ? (y = i && a && l && kG(Xsu, {
    cursorPosition: i,
    renderedWidth: l.w,
    naturalWidth: a.w,
    renderedHeight: l.h,
    naturalHeight: a.h
  }), t[5] = i, t[6] = a, t[7] = l, t[8] = y) : y = t[8];
  let w;
  t[9] !== b || t[10] !== y ? (w = Zse("div", {
    className: "ui-1n2onr6 ui-1rg5ohu",
    children: [b, y]
  }), t[9] = b, t[10] = y, t[11] = w) : w = t[11];
  let E;
  t[12] !== o || t[13] !== w ? (E = kG(Ql.Content, {
    children: Zse("div", {
      className: "ui-78zum5 ui-dt5ytf ui-167g77z ui-t970qd ui-13e3tqs",
      children: [o, w]
    })
  }), t[12] = o, t[13] = w, t[14] = E) : E = t[14];
  let x;
  return t[15] !== r || t[16] !== s || t[17] !== E ? (x = Zse(Ql, {
    open: r,
    onOpenChange: s,
    size: "xl",
    children: [v, E]
  }), t[15] = r, t[16] = s, t[17] = E, t[18] = x) : x = t[18], x;
}
function uev(e) {
  const t = nBi(37),
    {
      action: n,
      details: i,
      loading: r,
      screenshotDataUri: s,
      error: o,
      actions: a,
      durationMs: c,
      cursorPosition: l
    } = e,
    [u, h] = nAn(!1),
    p = s != null && s !== "",
    g = o ?? i,
    f = p && r !== !0,
    v = p ? "row" : "stack";
  let b;
  t[0] !== f ? (b = f ? () => h(!0) : void 0, t[0] = f, t[1] = b) : b = t[1];
  const y = f ? n : void 0;
  let w;
  t[2] !== l || t[3] !== p || t[4] !== s ? (w = p ? kG(Qu.Media, {
    rootStyle: iBi.mediaPad,
    children: kG(cev, {
      screenshotDataUri: s,
      cursorPosition: l
    })
  }) : null, t[2] = l, t[3] = p, t[4] = s, t[5] = w) : w = t[5];
  const E = p ? iBi.headerInRow : void 0,
    x = r === !0;
  let A;
  t[6] !== n || t[7] !== x ? (A = kG(Qu.HeaderTitle, {
    shimmer: x,
    tone: "primary",
    truncate: !0,
    children: n
  }), t[6] = n, t[7] = x, t[8] = A) : A = t[8];
  let M;
  t[9] !== g ? (M = g ? kG(Qu.HeaderDescription, {
    children: g
  }) : null, t[9] = g, t[10] = M) : M = t[10];
  let D;
  t[11] !== A || t[12] !== M ? (D = Zse(Qu.HeaderContent, {
    children: [A, M]
  }), t[11] = A, t[12] = M, t[13] = D) : D = t[13];
  let L;
  t[14] !== f ? (L = f ? kG(Qu.HeaderTrailing, {
    children: kG("span", {
      className: "ui-9f619 ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-1th6cxs ui-exx8yu ui-1jkygx ui-18d9i69 ui-1o7kk3e ui-jb2p0i ui-11wthnw ui-k50ysn ui-o5v014 ui-1wd3ewq ui-i07v4r ui-1kj6vsg ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-1i4c3av ui-1ypdohk ui-s2xxs2 ui-g3p6pi ui-1bt1wk1",
      "aria-hidden": "true",
      children: "Open"
    })
  }) : null, t[14] = f, t[15] = L) : L = t[15];
  let O;
  t[16] !== L || t[17] !== E || t[18] !== D ? (O = Zse(Qu.Header, {
    variant: "flat",
    rootStyle: E,
    children: [D, L]
  }), t[16] = L, t[17] = E, t[18] = D, t[19] = O) : O = t[19];
  let F;
  t[20] !== v || t[21] !== O || t[22] !== b || t[23] !== y || t[24] !== w ? (F = Zse(Qu.Root, {
    dataTestId: "computer-use-card",
    layout: v,
    outdent: !1,
    rootStyle: iBi.cardLayout,
    onClick: b,
    ariaLabel: y,
    children: [w, O]
  }), t[20] = v, t[21] = O, t[22] = b, t[23] = y, t[24] = w, t[25] = F) : F = t[25];
  let H;
  t[26] !== a || t[27] !== l || t[28] !== c || t[29] !== o || t[30] !== p || t[31] !== u || t[32] !== s ? (H = p ? Zse(lev, {
    screenshotDataUri: s,
    cursorPosition: l,
    isOpen: u,
    onOpenChange: h,
    children: [o ? kG("div", {
      className: "ui-hwpfco ui-1bcdmom ui-1jh5svw ui-126k92a ui-13faqbe",
      children: o
    }) : null, a !== void 0 && a.length > 1 ? kG("div", {
      className: "ui-78zum5 ui-dt5ytf ui-195vfkc",
      children: a.map(dev)
    }) : null, c !== void 0 ? Zse("div", {
      className: "ui-1j6dyjg ui-4b2ntj",
      children: ["Completed in ", c, "ms"]
    }) : null]
  }) : null, t[26] = a, t[27] = l, t[28] = c, t[29] = o, t[30] = p, t[31] = u, t[32] = s, t[33] = H) : H = t[33];
  let B;
  return t[34] !== F || t[35] !== H ? (B = Zse(aev, {
    children: [F, H]
  }), t[34] = F, t[35] = H, t[36] = B) : B = t[36], B;
}
function dev(e, t) {
  const n = `${e.description}-${t}`;
  return Zse("div", {
    className: "ui-hwpfco ui-1bcdmom ui-19aaqeu",
    children: [Zse("span", {
      className: "ui-4b2ntj",
      children: [t + 1, "."]
    }), " ", e.description]
  }, n);
}
var iBi,
  Zsu,
  hev = W({
    "ComputerUseToolCallView.js"() {
      "use strict";

      I(), kX(), Ade(), iBi = {
        cardLayout: {
          kMv6JI: "ui-111yc6f",
          kaIpWk: "ui-1pkpdue",
          k1C7PZ: "ui-vptqrk",
          khm7nJ: "ui-ub5gp9",
          $$css: !0
        },
        mediaPad: {
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-yab65l",
          kIxVMA: "ui-1ia1hqs",
          ksF3WI: "ui-1a2w583",
          kqGeR4: "ui-frllxf",
          kYm2EN: "ui-jppbhk",
          kVQacm: "ui-1rea2x4",
          $$css: !0
        },
        headerInRow: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1t1x2f9",
          k7Eaqz: "ui-euugli",
          kzqmXN: "ui-14atkfc",
          kGNEyG: "ui-6s0dn4",
          kSGwAc: "ui-kh2ocl",
          kE3dHu: "ui-1uhho1l",
          $$css: !0
        }
      }, Zsu = kG("svg", {
        viewBox: "0 0 24 24",
        xmlns: "http://www.w3.org/2000/svg",
        className: "ui-1kky2od ui-lup9mm ui-1lliihq",
        role: "img",
        "aria-label": "Cursor position",
        children: kG("path", {
          d: "M2.002 9.63c-.023.411.207.794.581.966l7.504 3.442 3.442 7.503c.164.356.52.583.909.583l.057-.002a1 1 0 0 0 .894-.686l5.595-17.032c.117-.358.023-.753-.243-1.02s-.66-.358-1.02-.243L2.688 8.736a1 1 0 0 0-.686.894z",
          fill: "#fb9240",
          fillOpacity: "1"
        })
      });
    }
  });
import { useState as pev, useEffect as mev } from "./react-runtime/react/esm-index-production.js";
function gev(e) {
  const {
      resolveGenerateImageFileUrl: t
    } = HE(),
    n = Hzf(e.imageData),
    i = e.filePath?.trim() || void 0,
    [r, s] = pev(() => n ? {
      status: "ready",
      src: n
    } : i ? {
      status: "loading"
    } : {
      status: "idle"
    });
  return mev(() => {
    if (n) {
      s({
        status: "ready",
        src: n
      });
      return;
    }
    if (!i || !t) {
      s({
        status: "idle"
      });
      return;
    }
    const o = new AbortController();
    let a;
    return s({
      status: "loading"
    }), (async () => {
      try {
        const c = await t(i, o.signal);
        if (o.signal.aborted) return;
        if (!c?.url) {
          s({
            status: "error"
          });
          return;
        }
        s({
          status: "ready",
          src: c.url
        }), c.onDidChange && (a = c.onDidChange(l => {
          o.signal.aborted || s({
            status: "ready",
            src: l
          });
        }));
      } catch {
        o.signal.aborted || s({
          status: "error"
        });
      }
    })(), () => {
      o.abort(), a?.();
    };
  }, [n, i, t]), n ? {
    status: "ready",
    src: n
  } : r;
}
var fev = W({
  "use-generate-image-src.js"() {
    "use strict";

    I(), yN(), Wzf();
  }
});
import { jsx as iAn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as vev } from "./react-runtime/react/esm-compiler-runtime-production.js";
function _ev(e) {
  const t = vev(32),
    {
      loading: n,
      hasError: i,
      defaultExpanded: r,
      vm: s
    } = e,
    o = r === void 0 ? !1 : r;
  let a;
  t[0] !== s.prompt ? (a = s.prompt?.trim() ?? "", t[0] = s.prompt, t[1] = a) : a = t[1];
  const c = a;
  let l;
  t[2] !== s.filePath || t[3] !== s.imageData ? (l = {
    imageData: s.imageData,
    filePath: s.filePath
  }, t[2] = s.filePath, t[3] = s.imageData, t[4] = l) : l = t[4];
  const h = gev(l);
  let p;
  t[5] !== i || t[6] !== n || t[7] !== s ? (p = N_e({
    vm: s,
    loading: n,
    hasError: i
  }), t[5] = i, t[6] = n, t[7] = s, t[8] = p) : p = t[8];
  const g = p,
    f = h.status === "ready" ? h.src : void 0,
    v = !!f && !n && !i,
    [b, y] = Kse(o && v);
  let w;
  t[9] !== v || t[10] !== b || t[11] !== y ? (w = () => {
    v && y(!b);
  }, t[9] = v, t[10] = b, t[11] = y, t[12] = w) : w = t[12];
  const E = w,
    x = n || h.status === "loading";
  let A;
  t[13] !== g.action || t[14] !== g.details || t[15] !== x ? (A = iAn(r0, {
    action: g.action,
    details: g.details,
    loading: x
  }), t[13] = g.action, t[14] = g.details, t[15] = x, t[16] = A) : A = t[16];
  const M = A;
  let D;
  t[17] !== M || t[18] !== c ? (D = c ? iAn(Zh, {
    content: iAn("span", {
      className: "ui-126k92a ui-j0a0fe",
      children: c
    }),
    maxWidth: 360,
    placement: "top",
    children: M
  }) : M, t[17] = M, t[18] = c, t[19] = D) : D = t[19];
  const L = D,
    O = n || h.status === "loading",
    F = b && v,
    H = v ? E : void 0;
  let B;
  t[20] !== v || t[21] !== c || t[22] !== f ? (B = v && f ? iAn("img", {
    className: "ui-1lliihq ui-h8yej3 ui-1rq5m6k ui-t7dq6l ui-19kjcj4",
    src: f,
    alt: c || "Generated image"
  }) : null, t[20] = v, t[21] = c, t[22] = f, t[23] = B) : B = t[23];
  let G;
  return t[24] !== v || t[25] !== L || t[26] !== y || t[27] !== F || t[28] !== H || t[29] !== B || t[30] !== O ? (G = iAn(q8t, {
    header: L,
    loading: O,
    expandable: v,
    expanded: F,
    onExpandChange: y,
    onHeaderClick: H,
    children: B
  }), t[24] = v, t[25] = L, t[26] = y, t[27] = F, t[28] = H, t[29] = B, t[30] = O, t[31] = G) : G = t[31], G;
}
var bev = W({
  "GenerateImageToolCallView.js"() {
    "use strict";

    I(), Lxn(), Yse(), xde(), M_e(), fev(), C2();
  }
});
import { jsx as rAn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as yev } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as Qsu, useEffect as Sev } from "./react-runtime/react/esm-index-production.js";
function kev(e, t, n, i, r) {
  return `M${e + r} ${t}H${n - r}A${r} ${r} 0 0 1 ${n} ${t + r}V${i - r}A${r} ${r} 0 0 1 ${n - r} ${i}H${e + r}A${r} ${r} 0 0 1 ${e} ${i - r}V${t + r}A${r} ${r} 0 0 1 ${e + r} ${t}Z`;
}
function wev() {
  const e = rBi - sSt - u7t,
    t = rBi + u7t,
    n = -u7t,
    i = sSt + u7t,
    r = kev(e, n, t, i, iFs + u7t);
  return {
    clipPath: `path(evenodd, "${`M0 0H${sSt}V${sSt}H0Z`} ${r}")`
  };
}
function Cev(e) {
  const t = yev(14),
    {
      server: n,
      index: i,
      total: r,
      animate: s
    } = e;
  let o;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    0: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s"
    },
    1: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-t45xpk ui-1aquc0h ui-llfotl ui-rmiu4m ui-1u6ievf"
    }
  }, t[0] = o) : o = t[0];
  const a = o[!!s << 0],
    c = i === 0 ? 0 : `-${rBi}px`,
    l = r - i;
  let u;
  t[1] !== i ? (u = i === 0 ? void 0 : wev(), t[1] = i, t[2] = u) : u = t[2];
  let h;
  t[3] !== a.style || t[4] !== c || t[5] !== l || t[6] !== u ? (h = {
    ...a.style,
    marginLeft: c,
    zIndex: l,
    ...u
  }, t[3] = a.style, t[4] = c, t[5] = l, t[6] = u, t[7] = h) : h = t[7];
  let p;
  t[8] !== n.id ? (p = rAn(vsu, {
    size: sSt,
    radius: iFs,
    children: rAn(gsu, {
      serverId: n.id,
      glyphSize: eou,
      faviconSize: Jsu
    })
  }), t[8] = n.id, t[9] = p) : p = t[9];
  let g;
  return t[10] !== a.className || t[11] !== h || t[12] !== p ? (g = rAn("span", {
    className: a.className,
    style: h,
    children: p
  }), t[10] = a.className, t[11] = h, t[12] = p, t[13] = g) : g = t[13], g;
}
function Tev({
  servers: e
}) {
  const t = e.slice(0, nFs),
    n = Qsu(new Set()),
    i = Qsu(!1),
    r = n.current,
    s = i.current;
  if (Sev(() => {
    for (const a of e.slice(0, nFs)) n.current.add(a.id);
    i.current = !0;
  }, [e]), t.length === 0) return null;
  const o = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-xymvpz ui-1uqg51p ui-7y29xt"
  };
  return rAn("span", {
    className: o.className,
    style: o.style,
    "aria-hidden": !0,
    "data-mcp-server-icon-stack": !0,
    children: t.map((a, c) => rAn(Cev, {
      server: a,
      index: c,
      total: t.length,
      animate: s && !r.has(a.id)
    }, a.id))
  });
}
var nFs,
  sSt,
  iFs,
  Jsu,
  eou,
  rBi,
  u7t,
  Eev = W({
    "McpServerIconStack.js"() {
      "use strict";

      I(), fsu(), _su(), nFs = 3, sSt = 16, iFs = jOs, Jsu = sSt - 2, eou = 10, rBi = 5, u7t = 1;
    }
  });
import { jsx as cJe, jsxs as d7t, Fragment as rFs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Iev } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as xev, useId as Aev, useRef as sFs, useState as Rev, useLayoutEffect as Mev } from "./react-runtime/react/esm-index-production.js";
function Dev(e) {
  if (!e || e.additions === 0 && e.deletions === 0) return;
  const t = [];
  return e.additions > 0 && t.push(`+${e.additions}`), e.deletions > 0 && t.push(`-${e.deletions}`), t.join(" ");
}
function Pev({
  parts: e,
  fallbackDetails: t,
  pendingText: n,
  fileChangeStats: i
}) {
  const r = e ? e.map(a => a.text).join(", ") : t,
    s = n ? r ? `${r}, ${n}` : n : r,
    o = Dev(i);
  return o ? s ? `${s} ${o}` : o : s;
}
function Lev(e, t) {
  const n = t.length > 0 ? cJe(Tev, {
      servers: t
    }) : null,
    i = new Map();
  return e.map((r, s) => {
    const o = i.get(r.kind) ?? 0;
    return i.set(r.kind, o + 1), d7t(xev, {
      children: [s > 0 ? ", " : "", r.kind === "mcpTools" ? n : null, r.kind === "file" && r.compactText !== void 0 ? d7t(rFs, {
        children: [cJe("span", {
          className: "ui-t0psk2",
          "data-summary-variant": "expanded",
          children: r.text
        }), cJe("span", {
          className: "ui-1s85apg",
          "data-summary-variant": "compact",
          children: r.compactText
        })]
      }) : r.text]
    }, `${r.kind}:${o}`);
  });
}
function Nev({
  line: e,
  header: t,
  chromeDetails: n,
  summaryDetails: i,
  chevron: r
}) {
  const s = t.getBoundingClientRect(),
    o = n.getBoundingClientRect(),
    a = e.getBoundingClientRect(),
    c = i.getBoundingClientRect(),
    l = r.getBoundingClientRect(),
    u = e.lastElementChild,
    h = c.left - a.left + (u && u !== i ? u.getBoundingClientRect().right - c.right : 0),
    p = o.left - s.left,
    g = l.right - o.right;
  return i.scrollWidth + h + p + g + tou;
}
function Oev(e) {
  const t = Iev(53),
    {
      action: n,
      parts: i,
      fallbackDetails: r,
      pendingText: s,
      mcpServers: o,
      fileChangeStats: a,
      chromeRefs: c,
      chromeReadyVersion: l
    } = e,
    u = Aev(),
    h = sFs(null),
    p = sFs(null),
    g = sFs(null),
    [f, v] = Rev(void 0);
  let b;
  t[0] !== r || t[1] !== a || t[2] !== i || t[3] !== s ? (b = Pev({
    parts: i,
    fallbackDetails: r,
    pendingText: s,
    fileChangeStats: a
  }), t[0] = r, t[1] = a, t[2] = i, t[3] = s, t[4] = b) : b = t[4];
  const y = b;
  let w;
  t[5] !== i ? (w = i?.some(Bev), t[5] = i, t[6] = w) : w = t[6];
  const E = w === !0;
  let x;
  t[7] !== n || t[8] !== a || t[9] !== E || t[10] !== o || t[11] !== i || t[12] !== s ? (x = E ? JSON.stringify({
    action: n,
    parts: i,
    pendingText: s,
    fileChangeStats: a,
    mcpServerIds: o.map(Fev)
  }) : void 0, t[7] = n, t[8] = a, t[9] = E, t[10] = o, t[11] = i, t[12] = s, t[13] = x) : x = t[13];
  const A = x,
    M = A === void 0 ? void 0 : f;
  let D, L;
  if (t[14] !== l || t[15] !== c || t[16] !== A || t[17] !== u ? (D = () => {
    if (A === void 0 || l === 0) return;
    const me = h.current,
      Ce = p.current,
      ye = c.header.current,
      ke = c.details.current,
      Re = g.current,
      Ne = c.chevron.current;
    if (!me || !Ce || !ye || !ke || !Re || !Ne) return;
    me.removeAttribute("data-activity-group-summary-id");
    const Ke = Nev({
      line: Ce,
      header: ye,
      chromeDetails: ke,
      summaryDetails: Re,
      chevron: Ne
    });
    me.setAttribute("data-activity-group-summary-id", u), v(Ke);
  }, L = [l, c, A, u], t[14] = l, t[15] = c, t[16] = A, t[17] = u, t[18] = D, t[19] = L) : (D = t[18], L = t[19]), Mev(D, L), !y) return;
  const O = M === void 0 ? void 0 : `[data-activity-group-summary-id="${u}"] [data-summary-variant="expanded"] { display: none; }
[data-activity-group-summary-id="${u}"] [data-summary-variant="compact"] { display: inline; }
@container (min-width: ${M}px) {
  [data-activity-group-summary-id="${u}"] [data-summary-variant="expanded"] { display: inline; }
  [data-activity-group-summary-id="${u}"] [data-summary-variant="compact"] { display: none; }
}`;
  let F;
  t[20] === Symbol.for("react.memo_cache_sentinel") ? (F = {
    className: "ui-1lliihq ui-193iq5w ui-euugli ui-6ikm8r ui-10wlt62"
  }, t[20] = F) : F = t[20];
  const H = F;
  let B;
  t[21] === Symbol.for("react.memo_cache_sentinel") ? (B = {
    className: "ui-1pha0wt ui-78zum5 ui-euugli ui-6ikm8r ui-10wlt62"
  }, t[21] = B) : B = t[21];
  const G = B;
  let j;
  t[22] === Symbol.for("react.memo_cache_sentinel") ? (j = {
    className: "ui-1lliihq ui-s83m0k ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-jlip5 ui-kyw5k8"
  }, t[22] = j) : j = t[22];
  const q = j;
  let z;
  t[23] === Symbol.for("react.memo_cache_sentinel") ? (z = {
    className: "ui-3nfvp2 ui-2lah0s"
  }, t[23] = z) : z = t[23];
  const Y = z;
  let Z;
  t[24] === Symbol.for("react.memo_cache_sentinel") ? (Z = {
    className: "ui-10l6tqk ui-1i1rx1s ui-jm9jq1 ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-6ikm8r ui-10wlt62 ui-1hyvwdk ui-1qty7v1 ui-jlip5"
  }, t[24] = Z) : Z = t[24];
  const X = Z;
  let K;
  t[25] !== r || t[26] !== o || t[27] !== i ? (K = i ? Lev(i, o) : r, t[25] = r, t[26] = o, t[27] = i, t[28] = K) : K = t[28];
  const Q = K;
  let te;
  t[29] !== Q || t[30] !== s ? (te = s ? d7t(rFs, {
    children: [Q, Q ? `, ${s}` : s]
  }) : Q, t[29] = Q, t[30] = s, t[31] = te) : te = t[31];
  const ee = te,
    ne = a !== void 0 && (a.additions > 0 || a.deletions > 0);
  let oe;
  t[32] !== O || t[33] !== u ? (oe = O ? cJe("style", {
    "data-activity-group-summary-style": u,
    children: O
  }) : null, t[32] = O, t[33] = u, t[34] = oe) : oe = t[34];
  let ce;
  t[35] !== y ? (ce = cJe("span", {
    className: X.className,
    style: X.style,
    "data-activity-group-summary-accessible": !0,
    children: y
  }), t[35] = y, t[36] = ce) : ce = t[36];
  let le;
  t[37] !== ee ? (le = cJe("span", {
    ref: g,
    className: q.className,
    style: q.style,
    "data-activity-group-summary-details": !0,
    children: ee
  }), t[37] = ee, t[38] = le) : le = t[38];
  let ue;
  t[39] !== a || t[40] !== ne ? (ue = ne ? cJe("span", {
    className: Y.className,
    style: Y.style,
    "data-activity-group-summary-file-change-stats": !0,
    children: cJe(Snu, {
      additions: a.additions,
      deletions: a.deletions
    })
  }) : null, t[39] = a, t[40] = ne, t[41] = ue) : ue = t[41];
  let de;
  t[42] !== le || t[43] !== ue ? (de = d7t("span", {
    ref: p,
    className: G.className,
    style: G.style,
    "aria-hidden": !0,
    "data-activity-group-summary-line": !0,
    children: [le, ue]
  }), t[42] = le, t[43] = ue, t[44] = de) : de = t[44];
  let pe;
  t[45] !== M || t[46] !== u || t[47] !== ce || t[48] !== de ? (pe = d7t("span", {
    ref: h,
    className: H.className,
    style: H.style,
    "data-activity-group-summary": !0,
    "data-activity-group-summary-id": u,
    "data-expanded-min-width": M,
    children: [ce, de]
  }), t[45] = M, t[46] = u, t[47] = ce, t[48] = de, t[49] = pe) : pe = t[49];
  let fe;
  return t[50] !== oe || t[51] !== pe ? (fe = d7t(rFs, {
    children: [oe, pe]
  }), t[50] = oe, t[51] = pe, t[52] = fe) : fe = t[52], fe;
}
function Fev(e) {
  return e.id;
}
function Bev(e) {
  return e.kind === "file" && e.compactText !== void 0;
}
var tou,
  nou,
  iou,
  Uev = W({
    "AgentTranscriptActivityGroupSummary.js"() {
      "use strict";

      I(), Eev(), xnu(), tou = .5, nou = {
        headerContainer: {
          k9g6sI: "ui-12h1iku",
          $$css: !0
        }
      }, iou = nou.headerContainer;
    }
  });
import { jsx as sAn, jsxs as $ev } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as rou } from "./react-runtime/react/esm-compiler-runtime-production.js";
function sou(e) {
  const t = rou(12),
    n = e.awaitCountdown,
    i = n?.vm.blockUntilMs,
    r = e.loading === !0 && n !== void 0 && i !== void 0 && i > 0,
    s = ZOs(r),
    o = QOs(r, n?.startedAtMs);
  if (e.updatesInPlace === !0) {
    const l = e.detail ? `${e.action} ${e.detail}` : e.action;
    let u;
    return t[0] !== l ? (u = {
      statusText: l,
      updatesInPlace: !0
    }, t[0] = l, t[1] = u) : u = t[1], u;
  }
  if (r && n) {
    let l;
    t[2] !== n.vm || t[3] !== s || t[4] !== o || t[5] !== e.action || t[6] !== e.detail ? (l = a2s({
      vm: n.vm,
      loading: !0,
      nowMs: s,
      startedAtMs: o
    }) ?? (e.detail ? `${e.action} ${e.detail}` : e.action), t[2] = n.vm, t[3] = s, t[4] = o, t[5] = e.action, t[6] = e.detail, t[7] = l) : l = t[7];
    let u;
    return t[8] !== l ? (u = {
      statusText: l,
      updatesInPlace: !0
    }, t[8] = l, t[9] = u) : u = t[9], u;
  }
  const a = e.detail ? `${e.action} ${e.detail}` : e.action;
  let c;
  return t[10] !== a ? (c = {
    statusText: a,
    updatesInPlace: !1
  }, t[10] = a, t[11] = c) : c = t[11], c;
}
function oFs(e) {
  const t = rou(32),
    {
      status: n
    } = e,
    {
      statusText: i,
      updatesInPlace: r
    } = sou(n),
    s = n.onActivate !== void 0;
  let o;
  t[0] !== s ? (o = qr({
    rootClass: "agent-transcript-tail-status",
    stylexStyles: s ? [oAn.tailStatus, oAn.activatable] : oAn.tailStatus
  }), t[0] = s, t[1] = o) : o = t[1];
  const a = o;
  let c;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (c = qr({
    rootClass: "agent-transcript-tail-status-cancel",
    stylexStyles: oAn.cancel
  }), t[2] = c) : c = t[2];
  const l = c;
  let u;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "ui-1c4vz4f ui-dl72j9 ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1ejq31n ui-11pwa6s ui-1sy0etr ui-1b16gh4 ui-1b4hy2t ui-1ws9gjp ui-1tnzt7h ui-1pjslub ui-jbqb8w ui-1ypdohk ui-ln7xf2 ui-15bjb6t ui-s83m0k ui-euugli ui-1bl94mz ui-1heor9g ui-7gh5u8 ui-4xl6zf ui-9v5kkp ui-1725o6r ui-13iak60"
  }, t[3] = u) : u = t[3];
  const h = u;
  let p;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    className: "ui-euugli ui-ln7xf2 ui-15bjb6t"
  }, t[4] = p) : p = t[4];
  let g;
  t[5] !== n.loading || t[6] !== i || t[7] !== r ? (g = sAn(sJe, {
    className: p.className,
    clipping: "fade",
    disabled: r,
    minHoldMs: MOs,
    shimmer: n.loading,
    size: "inherit",
    text: i,
    textKey: i
  }), t[5] = n.loading, t[6] = i, t[7] = r, t[8] = g) : g = t[8];
  const f = g;
  let v;
  t[9] !== n ? (v = () => {
    n.onActivate?.();
  }, t[9] = n, t[10] = v) : v = t[10];
  const b = v,
    y = s ? 0 : void 0,
    w = s ? `${i}. Open activity` : void 0;
  let E;
  t[11] !== b || t[12] !== s ? (E = s ? L => {
    L.preventDefault(), b();
  } : void 0, t[11] = b, t[12] = s, t[13] = E) : E = t[13];
  let x;
  t[14] !== b || t[15] !== s ? (x = s ? L => {
    L.target === L.currentTarget && (L.key !== "Enter" && L.key !== " " || (L.preventDefault(), b()));
  } : void 0, t[14] = b, t[15] = s, t[16] = x) : x = t[16];
  let A;
  t[17] !== n || t[18] !== f ? (A = n.onViewOutput ? sAn(Zh, {
    content: sAn(cy, {
      title: "View Details"
    }),
    placement: "top",
    children: sAn("button", {
      "aria-label": "View Details",
      className: h.className,
      onClick: L => {
        L.preventDefault(), L.stopPropagation(), n.onViewOutput?.();
      },
      style: h.style,
      type: "button",
      children: f
    })
  }) : f, t[17] = n, t[18] = f, t[19] = A) : A = t[19];
  let M;
  t[20] !== n ? (M = n.onCancel ? sAn("button", {
    className: l.className,
    style: l.style,
    onClick: L => {
      L.preventDefault(), L.stopPropagation(), n.onCancel?.();
    },
    type: "button",
    children: "Cancel"
  }) : null, t[20] = n, t[21] = M) : M = t[21];
  let D;
  return t[22] !== a.className || t[23] !== a.style || t[24] !== n.priority || t[25] !== x || t[26] !== A || t[27] !== M || t[28] !== y || t[29] !== w || t[30] !== E ? (D = $ev("div", {
    className: a.className,
    style: a.style,
    "data-priority": n.priority,
    role: "status",
    tabIndex: y,
    "aria-label": w,
    onClick: E,
    onKeyDown: x,
    children: [A, M]
  }), t[22] = a.className, t[23] = a.style, t[24] = n.priority, t[25] = x, t[26] = A, t[27] = M, t[28] = y, t[29] = w, t[30] = E, t[31] = D) : D = t[31], D;
}
var oAn,
  aFs = W({
    "AgentTranscriptTailStatus.js"() {
      "use strict";

      I(), xde(), JOs(), yh(), D3i(), C2(), oAn = {
        tailStatus: {
          k1xSpc: "ui-78zum5",
          k7Eaqz: "ui-euugli",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-ehausa",
          kGuDYH: "ui-hwpfco",
          kLWn49: "ui-1bcdmom",
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        activatable: {
          kkrTdU: "ui-1ypdohk",
          kMwMTN: "ui-19aaqeu ui-7gh5u8",
          $$css: !0
        },
        cancel: {
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-2lah0s",
          kCS8Yb: "ui-dl72j9",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          kLZC3w: "ui-1b4hy2t",
          k26BEO: "ui-1ws9gjp",
          kL6WhQ: "ui-1tnzt7h",
          kaZRDh: "ui-1pjslub",
          kWkggS: "ui-jbqb8w",
          kMwMTN: "ui-4b2ntj ui-7gh5u8",
          kkrTdU: "ui-1ypdohk",
          kVVagm: "ui-ln7xf2",
          kLWn49: "ui-15bjb6t",
          $$css: !0
        }
      };
    }
  });
import { jsx as $X, jsxs as sBi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as cFs } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Hev(e) {
  if (e.length <= lFs) return e;
  const t = e.slice(-lFs),
    n = t.indexOf(`
`);
  return `[... earlier setup log output omitted ...]
${n === -1 || n === t.length - 1 ? t : t.slice(n + 1)}`;
}
function aAn(e) {
  const t = cFs(7),
    {
      code: n,
      title: i
    } = e;
  let r;
  t[0] !== i ? (r = $X($s, {
    as: "div",
    color: "secondary",
    size: "sm",
    weight: "medium",
    children: i
  }), t[0] = i, t[1] = r) : r = t[1];
  let s;
  t[2] !== n ? (s = $X(LEn, {
    scrollMaxHeight: "6rem",
    showIndentGuides: !1,
    wordWrap: !0,
    children: n
  }), t[2] = n, t[3] = s) : s = t[3];
  let o;
  return t[4] !== r || t[5] !== s ? (o = sBi("section", {
    className: "ui-78zum5 ui-dt5ytf ui-11twubx",
    children: [r, s]
  }), t[4] = r, t[5] = s, t[6] = o) : o = t[6], o;
}
function Wev(e) {
  const t = cFs(16),
    {
      hasError: n,
      loading: i,
      vm: r
    } = e,
    s = n ? "Failed to set up environment" : "Set up environment";
  if (!r.installCommand && !r.dockerfileContents) {
    let h;
    return t[0] !== s || t[1] !== i ? (h = $X(r0, {
      action: s,
      loading: i
    }), t[0] = s, t[1] = i, t[2] = h) : h = t[2], h;
  }
  let o;
  t[3] !== s || t[4] !== i ? (o = $X(r0, {
    action: s,
    loading: i,
    tone: "dimmed"
  }), t[3] = s, t[4] = i, t[5] = o) : o = t[5];
  let a;
  t[6] !== r.dockerfileContents ? (a = r.dockerfileContents ? $X(aAn, {
    code: r.dockerfileContents,
    title: "Suggested Dockerfile"
  }) : null, t[6] = r.dockerfileContents, t[7] = a) : a = t[7];
  let c;
  t[8] !== r.installCommand ? (c = r.installCommand ? $X(aAn, {
    code: r.installCommand,
    title: "Suggested install script"
  }) : null, t[8] = r.installCommand, t[9] = c) : c = t[9];
  let l;
  t[10] !== a || t[11] !== c ? (l = sBi("div", {
    className: "ui-78zum5 ui-dt5ytf ui-ehausa ui-13ly8rp ui-1yxiud8 ui-1xlntvz ui-yab65l",
    children: [a, c]
  }), t[10] = a, t[11] = c, t[12] = l) : l = t[12];
  let u;
  return t[13] !== o || t[14] !== l ? (u = $X(q8t, {
    defaultExpanded: !0,
    expandable: !1,
    header: o,
    children: l
  }), t[13] = o, t[14] = l, t[15] = u) : u = t[15], u;
}
function Gev(e) {
  switch (e) {
    case "custom":
      return "Custom install override";
    case "cleanSlate":
      return "Clean base image with no install script or existing environment config";
    case "default":
      return "Re-provision from the repo or saved environment config";
  }
}
function jev(e) {
  const t = cFs(27),
    {
      hasError: n,
      loading: i,
      vm: r
    } = e,
    s = i ? "Replacing environment" : n ? "Failed to replace environment" : "Replaced environment",
    o = r.result;
  if (!(r.mode !== "custom" || !!r.installScript || !!r.dockerfileContents || o.resultCase !== "none" && (!!o.setupLogs || o.resultCase === "failure" && !!o.errorMessage))) {
    let b;
    return t[0] !== s || t[1] !== i ? (b = $X(r0, {
      action: s,
      loading: i
    }), t[0] = s, t[1] = i, t[2] = b) : b = t[2], b;
  }
  let c;
  t[3] !== s || t[4] !== i ? (c = $X(r0, {
    action: s,
    loading: i,
    tone: "dimmed"
  }), t[3] = s, t[4] = i, t[5] = c) : c = t[5];
  let l;
  t[6] !== r.mode ? (l = r.mode !== "custom" ? sBi("section", {
    className: "ui-78zum5 ui-dt5ytf ui-11twubx",
    children: [$X($s, {
      as: "div",
      color: "secondary",
      size: "sm",
      weight: "medium",
      children: "Environment mode"
    }), $X($s, {
      as: "div",
      color: "secondary",
      size: "sm",
      children: Gev(r.mode)
    })]
  }) : null, t[6] = r.mode, t[7] = l) : l = t[7];
  let u;
  t[8] !== r.dockerfileContents ? (u = r.dockerfileContents ? $X(aAn, {
    code: r.dockerfileContents,
    title: "Dockerfile"
  }) : null, t[8] = r.dockerfileContents, t[9] = u) : u = t[9];
  let h;
  t[10] !== r.installScript ? (h = r.installScript ? $X(aAn, {
    code: r.installScript,
    title: "Install script"
  }) : null, t[10] = r.installScript, t[11] = h) : h = t[11];
  let p;
  t[12] !== o.errorMessage || t[13] !== o.resultCase ? (p = o.resultCase === "failure" && o.errorMessage ? $X($s, {
    as: "div",
    color: "red",
    size: "sm",
    children: o.errorMessage
  }) : null, t[12] = o.errorMessage, t[13] = o.resultCase, t[14] = p) : p = t[14];
  let g;
  t[15] !== o.resultCase || t[16] !== o.setupLogs ? (g = o.resultCase !== "none" && o.setupLogs ? $X(aAn, {
    code: Hev(o.setupLogs),
    title: "Setup logs"
  }) : null, t[15] = o.resultCase, t[16] = o.setupLogs, t[17] = g) : g = t[17];
  let f;
  t[18] !== l || t[19] !== u || t[20] !== h || t[21] !== p || t[22] !== g ? (f = sBi("div", {
    className: "ui-78zum5 ui-dt5ytf ui-ehausa ui-13ly8rp ui-1yxiud8 ui-1xlntvz ui-yab65l",
    children: [l, u, h, p, g]
  }), t[18] = l, t[19] = u, t[20] = h, t[21] = p, t[22] = g, t[23] = f) : f = t[23];
  let v;
  return t[24] !== c || t[25] !== f ? (v = $X(q8t, {
    defaultExpanded: !0,
    expandable: !1,
    header: c,
    children: f
  }), t[24] = c, t[25] = f, t[26] = v) : v = t[26], v;
}