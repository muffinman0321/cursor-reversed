function vgi({
  content: t,
  showErrorDetails: e = !0,
  isStreaming: n = !1,
  onRenderStateChange: i,
  onNodeLinkClick: r
}) {
  const s = KXh(null),
    o = KXh(0),
    a = DX1(t),
    [l, c] = aSa(!0),
    [u, d] = aSa(null),
    [h, p] = aSa(!1),
    f = yr({
      rootClass: "ui-mermaid-diagram",
      stylexStyles: bX1()
    }),
    g = yn(yX1()),
    _ = yr({
      rootClass: "ui-mermaid-diagram__error",
      stylexStyles: SX1()
    }),
    b = yr({
      rootClass: "ui-mermaid-diagram__error-header",
      stylexStyles: kX1()
    }),
    y = yn(wX1()),
    S = yn(CX1()),
    k = yn(TX1()),
    w = yn(EX1()),
    T = yr({
      rootClass: "ui-mermaid-diagram__content",
      stylexStyles: IX1(),
      style: {
        display: l || u ? "none" : void 0
      }
    }),
    I = YXh(async () => {
      const P = ++o.current,
        M = () => o.current === P;
      if (!t?.trim() || t.trim().length < 10) {
        const O = "Diagram content is too short or empty";
        c(!1), d(O), i?.({
          status: "error",
          error: O
        });
        return;
      }
      const N = s.current;
      c(!0), d(null), i?.({
        status: "loading"
      });
      try {
        const O = await NX1();
        if (!M()) return;
        const {
            content: U,
            links: j
          } = RX1(a),
          $ = O(U, {
            transparent: !0,
            font: OX1()
          });
        if (!M()) return;
        if (N) {
          N.dataset.renderer = "beautiful-mermaid";
          const H = document.createElement("template");
          Gyn(H, $), N.replaceChildren(H.content);
          const W = N.querySelector("svg");
          W && (BX1(W), PX1(W, j), MX1(W));
        }
        c(!1), d(null), i?.({
          status: "ready"
        });
      } catch (O) {
        if (!M()) return;
        console.error("[MermaidDiagram] Render error:", O);
        const U = O instanceof Error ? O.message : String(O);
        d(U), c(!1), i?.({
          status: "error",
          error: U
        });
      }
    }, [t, i, a]);
  _X1(() => {
    if (n) {
      o.current++;
      return;
    }
    return I(), () => {
      o.current++;
    };
  }, [I, n]);
  const A = YXh(P => {
    const {
      target: M
    } = P;
    if (!(M instanceof Element)) return;
    const N = M.closest(XXh);
    if (N === null || !P.currentTarget.contains(N)) return;
    const O = N.getAttribute("href");
    O === null || O === "" || (P.preventDefault(), r && (P.stopPropagation(), r(O)));
  }, [r]);
  return M9r("div", {
    className: f.className,
    contentEditable: !1,
    style: f.style,
    children: [l && wkn("div", {
      className: g.className,
      style: g.style,
      children: "Rendering diagram..."
    }), u && M9r("div", {
      className: _.className,
      style: _.style,
      children: [M9r("div", {
        className: b.className,
        style: b.style,
        children: [wkn("span", {
          className: y.className,
          style: y.style,
          children: "\u26A0\uFE0F"
        }), wkn("span", {
          children: "Mermaid Syntax Error"
        })]
      }), e && M9r("details", {
        className: S.className,
        open: h,
        style: S.style,
        onToggle: P => p(P.target.open),
        children: [wkn("summary", {
          className: k.className,
          style: k.style,
          children: "View diagram source"
        }), wkn("pre", {
          className: w.className,
          style: w.style,
          children: a
        })]
      })]
    }), wkn("div", {
      ref: s,
      className: T.className,
      contentEditable: !1,
      style: T.style,
      onClickCapture: A
    })]
  });
}
var zWe,
  XXh,
  QXh,
  ZXh,
  lSa,
  JXh,
  eQh,
  D9r,
  _gi,
  N9r,
  cSa,
  uSa = L({
    "MermaidDiagram.js"() {
      "use strict";

      E(), qyn(), Za(), Zu(), zWe = {
        root: {
          kVAEAm: "ui-1n2onr6",
          kzqmXN: "ui-h8yej3",
          knGrYV: "ui-zx44go",
          kfSwDN: "ui-1hx0egp",
          $$css: !0
        },
        loading: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kLKAdn: "ui-1avjwpx",
          kpe85a: "ui-10cfkro",
          kGO01o: "ui-ab0n8b",
          kE3dHu: "ui-193t4r6",
          kMwMTN: "ui-4b2ntj",
          kGuDYH: "ui-11wthnw",
          kKX8nH: "ui-1k4tb9n",
          $$css: !0
        },
        error: {
          kLKAdn: "ui-1t8xvyj",
          kpe85a: "ui-1jkygx",
          kGO01o: "ui-usxwy5",
          kE3dHu: "ui-1o7kk3e",
          kWkggS: "ui-1xnwcy6",
          kaIpWk: "ui-1043rbw",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-ehausa",
          $$css: !0
        },
        errorHeader: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-pkkfsy",
          kMwMTN: "ui-1jh5svw",
          k63SB2: "ui-1yl5bsf",
          kGuDYH: "ui-fc7y3v",
          $$css: !0
        },
        errorIcon: {
          kGuDYH: "ui-fc7y3v",
          $$css: !0
        },
        errorDetails: {
          keoZOQ: "ui-1om1abp",
          $$css: !0
        },
        errorDetailsSummary: {
          kkrTdU: "ui-1ypdohk",
          kMwMTN: "ui-1d0l12",
          kGuDYH: "ui-11wthnw",
          kfSwDN: "ui-87ps6o",
          kMnn75: "ui-krqix3 ui-1sur9pj",
          $$css: !0
        },
        errorSource: {
          keoZOQ: "ui-1e66mq1",
          kLKAdn: "ui-1t8xvyj",
          kpe85a: "ui-1jkygx",
          kGO01o: "ui-usxwy5",
          kE3dHu: "ui-1o7kk3e",
          kWkggS: "ui-59yu97",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-1aeic0j",
          kWqL5O: "ui-s1s249",
          kSWEuD: "ui-32b0ac",
          k26BEO: "ui-141kqco",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-17fyfba",
          kZ1KPB: "ui-e0pwq",
          k4WBpm: "ui-19ypqd9",
          kaZRDh: "ui-1arpupx",
          kaIpWk: "ui-1e1y6u3",
          khDVqt: "ui-126k92a",
          kMv6JI: "ui-1dxl8qv",
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-1evy7pa",
          kXHlph: "ui-w2csxc",
          kMwMTN: "ui-1wd3ewq",
          $$css: !0
        },
        content: {
          k1xSpc: "ui-78zum5",
          kjj79g: "ui-l56j7k",
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-1uhho1l",
          kGz5aQ: "ui-1l2wm4q",
          kKiNUR: "ui-ngyayp",
          kTn8FI: "ui-fwpr6d",
          k9YE0c: "ui-ulwhhz",
          konh6h: "ui-60gtn5",
          kPEr7q: "ui-n4ses",
          kTUM2a: "ui-16q83f0",
          $$css: !0
        }
      }, XXh = "a.ui-mermaid-diagram__node-link", QXh = /^[ \t]*click[ \t]+(\S+)[ \t]+([^\n]*)$/gm, ZXh = /^(?:href[ \t]+)?"([^"]*)"/, lSa = "https://mermaid-node-link.invalid/", JXh = new URL(lSa).origin, eQh = "http://www.w3.org/2000/svg", D9r = null, _gi = null, N9r = null, cSa = ["var(--cursor-text-cyan-primary)", "var(--cursor-text-magenta-primary)", "var(--cursor-text-green-primary)", "var(--cursor-text-yellow-primary)", "var(--cursor-text-blue-primary)", "var(--cursor-text-purple-primary)", "var(--cursor-text-orange-primary)", "var(--cursor-text-red-primary)"];
    }
  }),
  tQh = {};
fa(tQh, {
  MermaidCodeBlock: () => WX1
});
import { jsx as xrt, jsxs as dSa, Fragment as UX1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as jX1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as nQh, useRef as $X1, useEffect as HX1 } from "./react-runtime/react/esm-index-production.js";
function WX1(t) {
  const e = jX1(49),
    {
      content: n,
      isStreaming: i,
      copyText: r,
      onRenderStateChange: s,
      fit: o
    } = t,
    a = i === void 0 ? !1 : i,
    l = o === void 0 ? "scroll" : o,
    [c, u] = nQh(!1),
    [d, h] = nQh(!1),
    p = $X1(void 0);
  let f;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (f = yn(PKh()), e[0] = f) : f = e[0];
  const g = f;
  let _;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (_ = yr({
    rootClass: "ui-code-block",
    stylexStyles: q_a()
  }), e[1] = _) : _ = e[1];
  const b = _;
  let y;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (y = yr({
    rootClass: "ui-code-block-content",
    stylexStyles: z_a()
  }), e[2] = y) : y = e[2];
  const S = y;
  let k;
  e[3] !== l ? (k = yr({
    rootClass: "ui-code-block-copy-overlay",
    stylexStyles: [V_a(), hSa.copyOverlayGap, l === "contain" ? hSa.copyOverlayPinned : null]
  }), e[3] = l, e[4] = k) : k = e[4];
  const w = k;
  let T;
  e[5] !== c ? (T = yr({
    rootClass: "ui-code-block-copy",
    stylexStyles: K_a(c)
  }), e[5] = c, e[6] = T) : T = e[6];
  const I = T;
  let A, P;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (A = () => () => clearTimeout(p.current), P = [], e[7] = A, e[8] = P) : (A = e[7], P = e[8]), HX1(A, P);
  let M;
  e[9] !== n || e[10] !== r ? (M = () => {
    clearTimeout(p.current), u(!0), r?.(n), p.current = setTimeout(() => u(!1), 2e3);
  }, e[9] = n, e[10] = r, e[11] = M) : M = e[11];
  const N = M;
  let O;
  e[12] !== s ? (O = re => {
    switch (re.status) {
      case "loading":
        {
          s?.({
            contentType: "mermaid",
            state: "attempt"
          });
          return;
        }
      case "ready":
        {
          s?.({
            contentType: "mermaid",
            state: "success"
          });
          return;
        }
      case "error":
        {
          s?.({
            contentType: "mermaid",
            state: "error"
          });
          return;
        }
      default:
        return;
    }
  }, e[12] = s, e[13] = O) : O = e[13];
  const U = O;
  let j;
  e[14] !== n || e[15] !== U || e[16] !== a ? (j = xrt(vgi, {
    content: n,
    isStreaming: a,
    onRenderStateChange: U
  }), e[14] = n, e[15] = U, e[16] = a, e[17] = j) : j = e[17];
  const $ = j;
  let H;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (H = xrt(co, {
    "aria-label": "Expand diagram",
    icon: "arrows-expand-simple",
    onClick: () => h(!0),
    rootStyle: XFr(),
    size: "sm",
    variant: "outline"
  }), e[18] = H) : H = e[18];
  let W;
  e[19] !== c || e[20] !== I || e[21] !== r || e[22] !== N ? (W = r && xrt("div", {
    className: I.className,
    "data-copied": c || void 0,
    style: I.style,
    children: xrt(s2e, {
      "aria-label": c ? "Copied" : "Copy code",
      tone: c ? "success" : void 0,
      icon: "copy",
      onPressedChange: re => {
        re && N();
      },
      pressed: c,
      pressedIcon: "check",
      rootStyle: XFr(),
      size: "sm",
      variant: "outline"
    })
  }), e[19] = c, e[20] = I, e[21] = r, e[22] = N, e[23] = W) : W = e[23];
  let z;
  e[24] !== w.className || e[25] !== w.style || e[26] !== W ? (z = dSa("div", {
    className: w.className,
    style: w.style,
    children: [H, W]
  }), e[24] = w.className, e[25] = w.style, e[26] = W, e[27] = z) : z = e[27];
  let K;
  e[28] !== $ || e[29] !== l ? (K = l === "contain" ? $ : xrt(Uf, {
    contentStyle: AWh(),
    direction: "horizontal",
    scrollbarVisibility: "hover",
    children: $
  }), e[28] = $, e[29] = l, e[30] = K) : K = e[30];
  let G;
  e[31] !== z || e[32] !== K ? (G = dSa("div", {
    className: S.className,
    style: S.style,
    children: [z, K]
  }), e[31] = z, e[32] = K, e[33] = G) : G = e[33];
  let Y;
  e[34] !== l || e[35] !== G ? (Y = xrt("div", {
    className: b.className,
    "data-fit": l,
    style: b.style,
    children: G
  }), e[34] = l, e[35] = G, e[36] = Y) : Y = e[36];
  let Q;
  e[37] === Symbol.for("react.memo_cache_sentinel") ? (Q = () => h(!1), e[37] = Q) : Q = e[37];
  let X;
  e[38] !== n ? (X = xrt(vgi, {
    content: n,
    isStreaming: !1
  }), e[38] = n, e[39] = X) : X = e[39];
  let ee;
  e[40] !== d || e[41] !== X ? (ee = xrt(v9r, {
    isActive: d,
    onClose: Q,
    children: X
  }), e[40] = d, e[41] = X, e[42] = ee) : ee = e[42];
  let te;
  e[43] !== d || e[44] !== ee ? (te = xrt(xr, {
    open: d,
    onOpenChange: h,
    "aria-label": "Mermaid Diagram",
    className: g.className,
    style: g.style,
    children: ee
  }), e[43] = d, e[44] = ee, e[45] = te) : te = e[45];
  let ie;
  return e[46] !== Y || e[47] !== te ? (ie = dSa(UX1, {
    children: [Y, te]
  }), e[46] = Y, e[47] = te, e[48] = ie) : ie = e[48], ie;
}
var hSa,
  GX1 = L({
    "MermaidCodeBlock.js"() {
      "use strict";

      E(), Za(), _fi(), HZ(), nL(), R1a(), uSa(), qjt(), Zu(), y2(), hSa = {
        copyOverlayGap: {
          kOIVth: "ui-1jnr06f",
          $$css: !0
        },
        copyOverlayPinned: {
          kSiTet: "ui-1hc1fzr",
          $$css: !0
        }
      };
    }
  }),
  iQh,
  qX1 = L({
    "base.js"() {
      E(), iQh = class {
        diff(t, e, n = {}) {
          let i;
          typeof n == "function" ? (i = n, n = {}) : "callback" in n && (i = n.callback);
          const r = this.castInput(t, n),
            s = this.castInput(e, n),
            o = this.removeEmpty(this.tokenize(r, n)),
            a = this.removeEmpty(this.tokenize(s, n));
          return this.diffWithOptionsObj(o, a, n, i);
        }
        diffWithOptionsObj(t, e, n, i) {
          var r;
          const s = b => {
              if (b = this.postProcess(b, n), i) {
                setTimeout(function () {
                  i(b);
                }, 0);
                return;
              } else return b;
            },
            o = e.length,
            a = t.length;
          let l = 1,
            c = o + a;
          n.maxEditLength != null && (c = Math.min(c, n.maxEditLength));
          const u = (r = n.timeout) !== null && r !== void 0 ? r : 1 / 0,
            d = Date.now() + u,
            h = [{
              oldPos: -1,
              lastComponent: void 0
            }];
          let p = this.extractCommon(h[0], e, t, 0, n);
          if (h[0].oldPos + 1 >= a && p + 1 >= o) return s(this.buildValues(h[0].lastComponent, e, t));
          let f = -1 / 0,
            g = 1 / 0;
          const _ = () => {
            for (let b = Math.max(f, -l); b <= Math.min(g, l); b += 2) {
              let y;
              const S = h[b - 1],
                k = h[b + 1];
              S && (h[b - 1] = void 0);
              let w = !1;
              if (k) {
                const I = k.oldPos - b;
                w = k && 0 <= I && I < o;
              }
              const T = S && S.oldPos + 1 < a;
              if (!w && !T) {
                h[b] = void 0;
                continue;
              }
              if (!T || w && S.oldPos < k.oldPos ? y = this.addToPath(k, !0, !1, 0, n) : y = this.addToPath(S, !1, !0, 1, n), p = this.extractCommon(y, e, t, b, n), y.oldPos + 1 >= a && p + 1 >= o) return s(this.buildValues(y.lastComponent, e, t)) || !0;
              h[b] = y, y.oldPos + 1 >= a && (g = Math.min(g, b - 1)), p + 1 >= o && (f = Math.max(f, b + 1));
            }
            l++;
          };
          if (i) (function b() {
            setTimeout(function () {
              if (l > c || Date.now() > d) return i(void 0);
              _() || b();
            }, 0);
          })();else for (; l <= c && Date.now() <= d;) {
            const b = _();
            if (b) return b;
          }
        }
        addToPath(t, e, n, i, r) {
          const s = t.lastComponent;
          return s && !r.oneChangePerToken && s.added === e && s.removed === n ? {
            oldPos: t.oldPos + i,
            lastComponent: {
              count: s.count + 1,
              added: e,
              removed: n,
              previousComponent: s.previousComponent
            }
          } : {
            oldPos: t.oldPos + i,
            lastComponent: {
              count: 1,
              added: e,
              removed: n,
              previousComponent: s
            }
          };
        }
        extractCommon(t, e, n, i, r) {
          const s = e.length,
            o = n.length;
          let a = t.oldPos,
            l = a - i,
            c = 0;
          for (; l + 1 < s && a + 1 < o && this.equals(n[a + 1], e[l + 1], r);) l++, a++, c++, r.oneChangePerToken && (t.lastComponent = {
            count: 1,
            previousComponent: t.lastComponent,
            added: !1,
            removed: !1
          });
          return c && !r.oneChangePerToken && (t.lastComponent = {
            count: c,
            previousComponent: t.lastComponent,
            added: !1,
            removed: !1
          }), t.oldPos = a, l;
        }
        equals(t, e, n) {
          return n.comparator ? n.comparator(t, e) : t === e || !!n.ignoreCase && t.toLowerCase() === e.toLowerCase();
        }
        removeEmpty(t) {
          const e = [];
          for (let n = 0; n < t.length; n++) t[n] && e.push(t[n]);
          return e;
        }
        castInput(t, e) {
          return t;
        }
        tokenize(t, e) {
          return Array.from(t);
        }
        join(t) {
          return t.join("");
        }
        postProcess(t, e) {
          return t;
        }
        get useLongestToken() {
          return !1;
        }
        buildValues(t, e, n) {
          const i = [];
          let r;
          for (; t;) i.push(t), r = t.previousComponent, delete t.previousComponent, t = r;
          i.reverse();
          const s = i.length;
          let o = 0,
            a = 0,
            l = 0;
          for (; o < s; o++) {
            const c = i[o];
            if (c.removed) c.value = this.join(n.slice(l, l + c.count)), l += c.count;else {
              if (!c.added && this.useLongestToken) {
                let u = e.slice(a, a + c.count);
                u = u.map(function (d, h) {
                  const p = n[l + h];
                  return p.length > d.length ? p : d;
                }), c.value = this.join(u);
              } else c.value = this.join(e.slice(a, a + c.count));
              a += c.count, c.added || (l += c.count);
            }
          }
          return i;
        }
      };
    }
  });
function L9r(t, e, n) {
  return sQh.diff(t, e, n);
}
function zX1(t, e) {
  e.stripTrailingCr && (t = t.replace(/\r\n/g, `
`));
  const n = [],
    i = t.split(/(\n|\r\n)/);
  i[i.length - 1] || i.pop();
  for (let r = 0; r < i.length; r++) {
    const s = i[r];
    r % 2 && !e.newlineIsToken ? n[n.length - 1] += s : n.push(s);
  }
  return n;
}
var rQh,
  sQh,
  VX1 = L({
    "line.js"() {
      E(), qX1(), rQh = class extends iQh {
        constructor() {
          super(...arguments), this.tokenize = zX1;
        }
        equals(t, e, n) {
          return n.ignoreWhitespace ? ((!n.newlineIsToken || !t.includes(`
`)) && (t = t.trim()), (!n.newlineIsToken || !e.includes(`
`)) && (e = e.trim())) : n.ignoreNewlineAtEof && !n.newlineIsToken && (t.endsWith(`
`) && (t = t.slice(0, -1)), e.endsWith(`
`) && (e = e.slice(0, -1))), super.equals(t, e, n);
        }
      }, sQh = new rQh();
    }
  });
function J0e(t) {
  if (t === "") return [];
  const e = t.split(/\r\n|\r|\n/);
  return e[e.length - 1] === "" && e.pop(), e;
}
function Art(t, e) {
  if (t.length <= e) return !1;
  let n = 0;
  for (let s = 0; s < t.length; s++) {
    const o = t.charCodeAt(s);
    if (o === 13) t.charCodeAt(s + 1) === 10 && s++;else if (o !== 10) continue;
    if (++n > e) return !0;
  }
  const i = t.charCodeAt(t.length - 1);
  return (i === 10 || i === 13 ? n : n + 1) > e;
}
function oQh(t, e) {
  const n = new Map();
  for (const s of J0e(t)) n.set(s, (n.get(s) ?? 0) + 1);
  let i = 0;
  for (const s of J0e(e)) {
    const o = n.get(s);
    o === void 0 || o === 0 ? i++ : n.set(s, o - 1);
  }
  let r = 0;
  for (const s of n.values()) r += s;
  return {
    additions: i,
    deletions: r
  };
}
function bgi(t) {
  return t.includes("\r") ? t.replace(/\r\n?/g, `
`) : t;
}
function KX1(t) {
  return t.length === 0 || t.trim().length === 0;
}
function aQh(t) {
  if (!t) return fSa;
  let e = 0,
    n = 0;
  for (const i of t.lines) i.type === "added" && e++, i.type === "removed" && n++;
  return {
    additions: e,
    deletions: n
  };
}
function pSa(t, e, n = F9r) {
  const i = bgi(t),
    r = bgi(e),
    s = J0e(i),
    o = J0e(r);
  if (s.length === 0 && o.length === 0) return fSa;
  if (s.length === 0) return {
    additions: o.length,
    deletions: 0
  };
  if (o.length === 0) return {
    additions: 0,
    deletions: s.length
  };
  if (n <= 0 || Art(i, VWe) || Art(r, VWe)) return oQh(i, r);
  const a = L9r(i, r, {
    timeout: n
  });
  if (a === void 0) return oQh(i, r);
  let l = 0,
    c = 0;
  for (const u of a) {
    if (!u.added && !u.removed) continue;
    const d = J0e(u.value).length;
    u.added && (l += d), u.removed && (c += d);
  }
  return {
    additions: l,
    deletions: c
  };
}
function mSa(t, e) {
  let n = 0;
  const i = Math.min(t.length, e.length);
  for (; n < i && t[n] === e[n];) n++;
  let r = 0;
  for (; r < i - n && t[t.length - 1 - r] === e[e.length - 1 - r];) r++;
  const s = [],
    o = [],
    a = n + 1,
    l = t.length - r + 1,
    c = n + 1,
    u = e.length - r + 1;
  return l > a && s.push({
    startColumn: a,
    endColumn: l
  }), u > c && o.push({
    startColumn: c,
    endColumn: u
  }), {
    oldChanges: s,
    newChanges: o
  };
}
function lQh(t, e, n) {
  const {
      computeInlineChanges: i = !0,
      ignoreWhitespace: r = !1,
      timeoutMs: s
    } = n,
    o = bgi(t),
    a = bgi(e),
    l = J0e(o),
    c = J0e(a);
  if (l.length === 0 && c.length === 0) return {
    lines: [],
    hasChanges: !1
  };
  if (l.length === 0) return {
    lines: c.map((g, _) => ({
      type: "added",
      content: g,
      originalLineNumber: void 0,
      modifiedLineNumber: _ + 1
    })),
    hasChanges: !0
  };
  if (c.length === 0) return {
    lines: l.map((g, _) => ({
      type: "removed",
      content: g,
      originalLineNumber: _ + 1,
      modifiedLineNumber: void 0
    })),
    hasChanges: !0
  };
  const u = s === void 0 ? r ? L9r(o, a, {
    ignoreWhitespace: !0
  }) : L9r(o, a) : L9r(o, a, {
    ignoreWhitespace: r,
    timeout: Math.max(0, s)
  });
  if (u === void 0) return;
  const d = [];
  let h = !1,
    p = 1,
    f = 1;
  for (let g = 0; g < u.length; g++) {
    const _ = u[g],
      b = J0e(_.value);
    if (!_.added && !_.removed) {
      for (const y of b) d.push({
        type: "unchanged",
        content: y,
        originalLineNumber: p++,
        modifiedLineNumber: f++,
        originalTokenLineNumber: p - 1,
        modifiedTokenLineNumber: f - 1
      });
      continue;
    }
    if (_.removed) {
      h = !0;
      const y = u[g + 1];
      if (i && b.length === 1 && y?.added) {
        const S = J0e(y.value);
        if (S.length === 1) {
          const {
            oldChanges: k,
            newChanges: w
          } = mSa(b[0], S[0]);
          d.push({
            type: "removed",
            content: b[0],
            originalLineNumber: p++,
            modifiedLineNumber: void 0,
            originalTokenLineNumber: p - 1,
            inlineChanges: k.length > 0 ? k : void 0
          }), d.push({
            type: "added",
            content: S[0],
            originalLineNumber: void 0,
            modifiedLineNumber: f++,
            modifiedTokenLineNumber: f - 1,
            inlineChanges: w.length > 0 ? w : void 0
          }), g++;
          continue;
        }
      }
      for (const S of b) d.push({
        type: "removed",
        content: S,
        originalLineNumber: p++,
        modifiedLineNumber: void 0,
        originalTokenLineNumber: p - 1
      });
      continue;
    }
    h = !0;
    for (const y of b) d.push({
      type: "added",
      content: y,
      originalLineNumber: void 0,
      modifiedLineNumber: f++,
      modifiedTokenLineNumber: f - 1
    });
  }
  return {
    lines: d,
    hasChanges: h
  };
}
function p2e(t, e, n = {}) {
  return lQh(t, e, n);
}
function cQh(t, e, n) {
  return lQh(t, e, n);
}
function O9r(t) {
  if (t.length === 0) return {
    lines: [],
    hasChanges: !1
  };
  const e = [];
  let n = !1,
    i = 0;
  for (; i < t.length;) {
    const r = t[i];
    if (r.type !== "removed") {
      r.type === "added" && (n = !0), e.push(r), i++;
      continue;
    }
    let s = i;
    for (; s < t.length && t[s].type === "removed";) s++;
    let o = s;
    for (; o < t.length && t[o].type === "added";) o++;
    const a = t.slice(i, s),
      l = t.slice(s, o),
      c = Math.min(a.length, l.length),
      u = [],
      d = [],
      h = () => {
        for (const f of u) e.push(f);
        for (const f of d) e.push(f);
        u.length = 0, d.length = 0;
      },
      p = Math.max(a.length, l.length);
    for (let f = 0; f < p; f++) {
      const g = f < a.length ? a[f] : void 0,
        _ = f < l.length ? l[f] : void 0;
      if (f < c && g !== void 0 && _ !== void 0 && g.content.trim() === _.content.trim()) {
        h(), e.push({
          type: "unchanged",
          content: _.content,
          originalLineNumber: g.originalLineNumber,
          modifiedLineNumber: _.modifiedLineNumber,
          originalTokenLineNumber: g.originalTokenLineNumber ?? g.originalLineNumber,
          modifiedTokenLineNumber: _.modifiedTokenLineNumber ?? _.modifiedLineNumber
        });
        continue;
      }
      g !== void 0 && (n = !0, u.push(g)), _ !== void 0 && (n = !0, d.push(_));
    }
    h(), i = o;
  }
  return {
    lines: e,
    hasChanges: n
  };
}
function YX1(t) {
  const e = [];
  let n = 0;
  for (; n < t.length;) {
    const i = t[n];
    if (kw(i)) {
      e.push(i), n++;
      continue;
    }
    const r = i;
    if (r.type === "unchanged") {
      e.push({
        type: "pair",
        left: r,
        right: r
      }), n++;
      continue;
    }
    const s = [];
    for (; n < t.length && !kw(t[n]) && t[n].type === "removed";) s.push(t[n]), n++;
    const o = [];
    for (; n < t.length && !kw(t[n]) && t[n].type === "added";) o.push(t[n]), n++;
    const a = Math.max(s.length, o.length);
    for (let l = 0; l < a; l++) e.push({
      type: "pair",
      left: l < s.length ? s[l] : null,
      right: l < o.length ? o[l] : null
    });
  }
  return e;
}
function ygi(t) {
  const e = t.map(r => r.item),
    n = YX1(e),
    i = new Map();
  for (const r of t) kw(r.item) && i.set(r.item, r.key);
  return n.map((r, s) => {
    if (kw(r)) return {
      key: i.get(r) ?? `collapsed-${r.originalStartLine}-${r.modifiedStartLine}-${r.lineCount}`,
      item: r
    };
    const o = r,
      a = o.left?.originalLineNumber ?? "x",
      l = o.right?.modifiedLineNumber ?? "x";
    return {
      key: `split-${s}-${a}-${l}`,
      item: o
    };
  });
}
function kw(t) {
  return t.type === "collapsed";
}
function Ckn(t, e = 3) {
  if (t.length === 0) return [];
  const n = [],
    i = new Uint8Array(t.length);
  let r = -1;
  for (let a = 0; a < t.length; a++) t[a].type !== "unchanged" && (r = a), r !== -1 && a - r <= e && !t[a].isSyntheticUnchanged && (i[a] = 1);
  let s = -1;
  for (let a = t.length - 1; a >= 0; a--) t[a].type !== "unchanged" && (s = a), s !== -1 && s - a <= e && !t[a].isSyntheticUnchanged && (i[a] = 1);
  let o = 0;
  for (; o < t.length;) if (i[o]) n.push(t[o]), o++;else {
    const a = o;
    for (; o < t.length && !i[o];) o++;
    const l = o,
      c = l - a;
    if (c > 0) {
      const u = t[a];
      n.push({
        type: "collapsed",
        lineCount: c,
        originalStartLine: u.originalLineNumber ?? 1,
        modifiedStartLine: u.modifiedLineNumber ?? 1,
        linesStartIndex: a,
        linesEndIndex: l
      });
    }
  }
  return n;
}
function Tkn(t) {
  return !t.lines.some(e => e.type === "unchanged" && e.isSyntheticUnchanged === !0);
}
function uQh(t, e) {
  const n = t.lines.find(a => a.originalLineNumber !== void 0)?.originalLineNumber,
    i = t.lines.find(a => a.modifiedLineNumber !== void 0)?.modifiedLineNumber,
    r = n !== void 0 && i !== void 0 && n > 1 && i > 1;
  let s = 0;
  for (let a = t.lines.length - 1; a >= 0; a--) {
    const l = t.lines[a];
    if (l.type !== "unchanged" || l.isSyntheticUnchanged) break;
    s++;
  }
  const o = e > 0 && s >= e;
  return r && o ? "both" : r ? "before" : o ? "after" : void 0;
}
function Vkt(t) {
  for (const e of t.lines) {
    if (e.type === "added" && e.modifiedLineNumber !== void 0) return e.modifiedLineNumber;
    if (e.type === "removed") return e.originalLineNumber ?? 1;
  }
}