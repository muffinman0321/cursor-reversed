function V2i({
  content: e,
  showErrorDetails: t = !0,
  isStreaming: n = !1,
  onRenderStateChange: i,
  onNodeLinkClick: r
}) {
  const s = pql(null),
    o = pql(0),
    a = vBf(e),
    [c, l] = oDs(!0),
    [u, h] = oDs(null),
    [p, g] = oDs(!1),
    f = qr({
      rootClass: "ui-mermaid-diagram",
      stylexStyles: iBf()
    }),
    v = Pn(rBf()),
    b = qr({
      rootClass: "ui-mermaid-diagram__error",
      stylexStyles: sBf()
    }),
    y = qr({
      rootClass: "ui-mermaid-diagram__error-header",
      stylexStyles: oBf()
    }),
    w = Pn(aBf()),
    E = Pn(cBf()),
    x = Pn(lBf()),
    A = Pn(uBf()),
    M = qr({
      rootClass: "ui-mermaid-diagram__content",
      stylexStyles: dBf(),
      style: {
        display: c || u ? "none" : void 0
      }
    }),
    D = mql(async () => {
      const O = ++o.current,
        F = () => o.current === O;
      if (!e?.trim() || e.trim().length < 10) {
        const B = "Diagram content is too short or empty";
        l(!1), h(B), i?.({
          status: "error",
          error: B
        });
        return;
      }
      const H = s.current;
      l(!0), h(null), i?.({
        status: "loading"
      });
      try {
        const B = await _Bf();
        if (!F()) return;
        const {
            content: G,
            links: j
          } = mBf(a),
          q = B(G, {
            transparent: !0,
            font: yBf()
          });
        if (!F()) return;
        if (H) {
          H.dataset.renderer = "beautiful-mermaid";
          const z = document.createElement("template");
          qCn(z, q), H.replaceChildren(z.content);
          const Y = H.querySelector("svg");
          Y && (kBf(Y), gBf(Y, j), fBf(Y));
        }
        l(!1), h(null), i?.({
          status: "ready"
        });
      } catch (B) {
        if (!F()) return;
        console.error("[MermaidDiagram] Render error:", B);
        const G = B instanceof Error ? B.message : String(B);
        h(G), l(!1), i?.({
          status: "error",
          error: G
        });
      }
    }, [e, i, a]);
  nBf(() => {
    if (n) {
      o.current++;
      return;
    }
    return D(), () => {
      o.current++;
    };
  }, [D, n]);
  const L = mql(O => {
    const {
      target: F
    } = O;
    if (!(F instanceof Element)) return;
    const H = F.closest(gql);
    if (H === null || !O.currentTarget.contains(H)) return;
    const B = H.getAttribute("href");
    B === null || B === "" || (O.preventDefault(), r && (O.stopPropagation(), r(B)));
  }, [r]);
  return j2i("div", {
    className: f.className,
    contentEditable: !1,
    style: f.style,
    children: [c && v8t("div", {
      className: v.className,
      style: v.style,
      children: "Rendering diagram..."
    }), u && j2i("div", {
      className: b.className,
      style: b.style,
      children: [j2i("div", {
        className: y.className,
        style: y.style,
        children: [v8t("span", {
          className: w.className,
          style: w.style,
          children: "\u26A0\uFE0F"
        }), v8t("span", {
          children: "Mermaid Syntax Error"
        })]
      }), t && j2i("details", {
        className: E.className,
        open: p,
        style: E.style,
        onToggle: O => g(O.target.open),
        children: [v8t("summary", {
          className: x.className,
          style: x.style,
          children: "View diagram source"
        }), v8t("pre", {
          className: A.className,
          style: A.style,
          children: a
        })]
      })]
    }), v8t("div", {
      ref: s,
      className: M.className,
      contentEditable: !1,
      style: M.style,
      onClickCapture: L
    })]
  });
}
var oPe,
  gql,
  fql,
  vql,
  aDs,
  _ql,
  bql,
  q2i,
  DIn,
  z2i,
  cDs,
  lDs = W({
    "MermaidDiagram.js"() {
      "use strict";

      I(), zCn(), Ac(), yh(), oPe = {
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
      }, gql = "a.ui-mermaid-diagram__node-link", fql = /^[ \t]*click[ \t]+(\S+)[ \t]+([^\n]*)$/gm, vql = /^(?:href[ \t]+)?"([^"]*)"/, aDs = "https://mermaid-node-link.invalid/", _ql = new URL(aDs).origin, bql = "http://www.w3.org/2000/svg", q2i = null, DIn = null, z2i = null, cDs = ["var(--cursor-text-cyan-primary)", "var(--cursor-text-magenta-primary)", "var(--cursor-text-green-primary)", "var(--cursor-text-yellow-primary)", "var(--cursor-text-blue-primary)", "var(--cursor-text-purple-primary)", "var(--cursor-text-orange-primary)", "var(--cursor-text-red-primary)"];
    }
  }),
  yql = {};
rc(yql, {
  MermaidCodeBlock: () => IBf
});
import { jsx as G4e, jsxs as uDs, Fragment as wBf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as CBf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Sql, useRef as TBf, useEffect as EBf } from "./react-runtime/react/esm-index-production.js";
function IBf(e) {
  const t = CBf(49),
    {
      content: n,
      isStreaming: i,
      copyText: r,
      onRenderStateChange: s,
      fit: o
    } = e,
    a = i === void 0 ? !1 : i,
    c = o === void 0 ? "scroll" : o,
    [l, u] = Sql(!1),
    [h, p] = Sql(!1),
    g = TBf(void 0);
  let f;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (f = Pn(XGl()), t[0] = f) : f = t[0];
  const v = f;
  let b;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (b = qr({
    rootClass: "ui-code-block",
    stylexStyles: Jxs()
  }), t[1] = b) : b = t[1];
  const y = b;
  let w;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (w = qr({
    rootClass: "ui-code-block-content",
    stylexStyles: eAs()
  }), t[2] = w) : w = t[2];
  const E = w;
  let x;
  t[3] !== c ? (x = qr({
    rootClass: "ui-code-block-copy-overlay",
    stylexStyles: [tAs(), dDs.copyOverlayGap, c === "contain" ? dDs.copyOverlayPinned : null]
  }), t[3] = c, t[4] = x) : x = t[4];
  const A = x;
  let M;
  t[5] !== l ? (M = qr({
    rootClass: "ui-code-block-copy",
    stylexStyles: nAs(l)
  }), t[5] = l, t[6] = M) : M = t[6];
  const D = M;
  let L, O;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (L = () => () => clearTimeout(g.current), O = [], t[7] = L, t[8] = O) : (L = t[7], O = t[8]), EBf(L, O);
  let F;
  t[9] !== n || t[10] !== r ? (F = () => {
    clearTimeout(g.current), u(!0), r?.(n), g.current = setTimeout(() => u(!1), 2e3);
  }, t[9] = n, t[10] = r, t[11] = F) : F = t[11];
  const H = F;
  let B;
  t[12] !== s ? (B = le => {
    switch (le.status) {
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
  }, t[12] = s, t[13] = B) : B = t[13];
  const G = B;
  let j;
  t[14] !== n || t[15] !== G || t[16] !== a ? (j = G4e(V2i, {
    content: n,
    isStreaming: a,
    onRenderStateChange: G
  }), t[14] = n, t[15] = G, t[16] = a, t[17] = j) : j = t[17];
  const q = j;
  let z;
  t[18] === Symbol.for("react.memo_cache_sentinel") ? (z = G4e(rp, {
    "aria-label": "Expand diagram",
    icon: "arrows-expand-simple",
    onClick: () => p(!0),
    rootStyle: uNi(),
    size: "sm",
    variant: "outline"
  }), t[18] = z) : z = t[18];
  let Y;
  t[19] !== l || t[20] !== D || t[21] !== r || t[22] !== H ? (Y = r && G4e("div", {
    className: D.className,
    "data-copied": l || void 0,
    style: D.style,
    children: G4e(SUt, {
      "aria-label": l ? "Copied" : "Copy code",
      tone: l ? "success" : void 0,
      icon: "copy",
      onPressedChange: le => {
        le && H();
      },
      pressed: l,
      pressedIcon: "check",
      rootStyle: uNi(),
      size: "sm",
      variant: "outline"
    })
  }), t[19] = l, t[20] = D, t[21] = r, t[22] = H, t[23] = Y) : Y = t[23];
  let Z;
  t[24] !== A.className || t[25] !== A.style || t[26] !== Y ? (Z = uDs("div", {
    className: A.className,
    style: A.style,
    children: [z, Y]
  }), t[24] = A.className, t[25] = A.style, t[26] = Y, t[27] = Z) : Z = t[27];
  let X;
  t[28] !== q || t[29] !== c ? (X = c === "contain" ? q : G4e(n0, {
    contentStyle: a7l(),
    direction: "horizontal",
    scrollbarVisibility: "hover",
    children: q
  }), t[28] = q, t[29] = c, t[30] = X) : X = t[30];
  let K;
  t[31] !== Z || t[32] !== X ? (K = uDs("div", {
    className: E.className,
    style: E.style,
    children: [Z, X]
  }), t[31] = Z, t[32] = X, t[33] = K) : K = t[33];
  let Q;
  t[34] !== c || t[35] !== K ? (Q = G4e("div", {
    className: y.className,
    "data-fit": c,
    style: y.style,
    children: K
  }), t[34] = c, t[35] = K, t[36] = Q) : Q = t[36];
  let te;
  t[37] === Symbol.for("react.memo_cache_sentinel") ? (te = () => p(!1), t[37] = te) : te = t[37];
  let ee;
  t[38] !== n ? (ee = G4e(V2i, {
    content: n,
    isStreaming: !1
  }), t[38] = n, t[39] = ee) : ee = t[39];
  let ne;
  t[40] !== h || t[41] !== ee ? (ne = G4e(xMs, {
    isActive: h,
    onClose: te,
    children: ee
  }), t[40] = h, t[41] = ee, t[42] = ne) : ne = t[42];
  let oe;
  t[43] !== h || t[44] !== ne ? (oe = G4e(Ql, {
    open: h,
    onOpenChange: p,
    "aria-label": "Mermaid Diagram",
    className: v.className,
    style: v.style,
    children: ne
  }), t[43] = h, t[44] = ne, t[45] = oe) : oe = t[45];
  let ce;
  return t[46] !== Q || t[47] !== oe ? (ce = uDs(wBf, {
    children: [Q, oe]
  }), t[46] = Q, t[47] = oe, t[48] = ce) : ce = t[48], ce;
}
var dDs,
  xBf = W({
    "MermaidCodeBlock.js"() {
      "use strict";

      I(), Ac(), NEn(), kX(), pF(), AMs(), lDs(), kUt(), yh(), RM(), dDs = {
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
  kql,
  ABf = W({
    "base.js"() {
      I(), kql = class {
        diff(e, t, n = {}) {
          let i;
          typeof n == "function" ? (i = n, n = {}) : "callback" in n && (i = n.callback);
          const r = this.castInput(e, n),
            s = this.castInput(t, n),
            o = this.removeEmpty(this.tokenize(r, n)),
            a = this.removeEmpty(this.tokenize(s, n));
          return this.diffWithOptionsObj(o, a, n, i);
        }
        diffWithOptionsObj(e, t, n, i) {
          var r;
          const s = y => {
              if (y = this.postProcess(y, n), i) {
                setTimeout(function () {
                  i(y);
                }, 0);
                return;
              } else return y;
            },
            o = t.length,
            a = e.length;
          let c = 1,
            l = o + a;
          n.maxEditLength != null && (l = Math.min(l, n.maxEditLength));
          const u = (r = n.timeout) !== null && r !== void 0 ? r : 1 / 0,
            h = Date.now() + u,
            p = [{
              oldPos: -1,
              lastComponent: void 0
            }];
          let g = this.extractCommon(p[0], t, e, 0, n);
          if (p[0].oldPos + 1 >= a && g + 1 >= o) return s(this.buildValues(p[0].lastComponent, t, e));
          let f = -1 / 0,
            v = 1 / 0;
          const b = () => {
            for (let y = Math.max(f, -c); y <= Math.min(v, c); y += 2) {
              let w;
              const E = p[y - 1],
                x = p[y + 1];
              E && (p[y - 1] = void 0);
              let A = !1;
              if (x) {
                const D = x.oldPos - y;
                A = x && 0 <= D && D < o;
              }
              const M = E && E.oldPos + 1 < a;
              if (!A && !M) {
                p[y] = void 0;
                continue;
              }
              if (!M || A && E.oldPos < x.oldPos ? w = this.addToPath(x, !0, !1, 0, n) : w = this.addToPath(E, !1, !0, 1, n), g = this.extractCommon(w, t, e, y, n), w.oldPos + 1 >= a && g + 1 >= o) return s(this.buildValues(w.lastComponent, t, e)) || !0;
              p[y] = w, w.oldPos + 1 >= a && (v = Math.min(v, y - 1)), g + 1 >= o && (f = Math.max(f, y + 1));
            }
            c++;
          };
          if (i) (function y() {
            setTimeout(function () {
              if (c > l || Date.now() > h) return i(void 0);
              b() || y();
            }, 0);
          })();else for (; c <= l && Date.now() <= h;) {
            const y = b();
            if (y) return y;
          }
        }
        addToPath(e, t, n, i, r) {
          const s = e.lastComponent;
          return s && !r.oneChangePerToken && s.added === t && s.removed === n ? {
            oldPos: e.oldPos + i,
            lastComponent: {
              count: s.count + 1,
              added: t,
              removed: n,
              previousComponent: s.previousComponent
            }
          } : {
            oldPos: e.oldPos + i,
            lastComponent: {
              count: 1,
              added: t,
              removed: n,
              previousComponent: s
            }
          };
        }
        extractCommon(e, t, n, i, r) {
          const s = t.length,
            o = n.length;
          let a = e.oldPos,
            c = a - i,
            l = 0;
          for (; c + 1 < s && a + 1 < o && this.equals(n[a + 1], t[c + 1], r);) c++, a++, l++, r.oneChangePerToken && (e.lastComponent = {
            count: 1,
            previousComponent: e.lastComponent,
            added: !1,
            removed: !1
          });
          return l && !r.oneChangePerToken && (e.lastComponent = {
            count: l,
            previousComponent: e.lastComponent,
            added: !1,
            removed: !1
          }), e.oldPos = a, c;
        }
        equals(e, t, n) {
          return n.comparator ? n.comparator(e, t) : e === t || !!n.ignoreCase && e.toLowerCase() === t.toLowerCase();
        }
        removeEmpty(e) {
          const t = [];
          for (let n = 0; n < e.length; n++) e[n] && t.push(e[n]);
          return t;
        }
        castInput(e, t) {
          return e;
        }
        tokenize(e, t) {
          return Array.from(e);
        }
        join(e) {
          return e.join("");
        }
        postProcess(e, t) {
          return e;
        }
        get useLongestToken() {
          return !1;
        }
        buildValues(e, t, n) {
          const i = [];
          let r;
          for (; e;) i.push(e), r = e.previousComponent, delete e.previousComponent, e = r;
          i.reverse();
          const s = i.length;
          let o = 0,
            a = 0,
            c = 0;
          for (; o < s; o++) {
            const l = i[o];
            if (l.removed) l.value = this.join(n.slice(c, c + l.count)), c += l.count;else {
              if (!l.added && this.useLongestToken) {
                let u = t.slice(a, a + l.count);
                u = u.map(function (h, p) {
                  const g = n[c + p];
                  return g.length > h.length ? g : h;
                }), l.value = this.join(u);
              } else l.value = this.join(t.slice(a, a + l.count));
              a += l.count, l.added || (c += l.count);
            }
          }
          return i;
        }
      };
    }
  });
function K2i(e, t, n) {
  return Cql.diff(e, t, n);
}
function RBf(e, t) {
  t.stripTrailingCr && (e = e.replace(/\r\n/g, `
`));
  const n = [],
    i = e.split(/(\n|\r\n)/);
  i[i.length - 1] || i.pop();
  for (let r = 0; r < i.length; r++) {
    const s = i[r];
    r % 2 && !t.newlineIsToken ? n[n.length - 1] += s : n.push(s);
  }
  return n;
}
var wql,
  Cql,
  MBf = W({
    "line.js"() {
      I(), ABf(), wql = class extends kql {
        constructor() {
          super(...arguments), this.tokenize = RBf;
        }
        equals(e, t, n) {
          return n.ignoreWhitespace ? ((!n.newlineIsToken || !e.includes(`
`)) && (e = e.trim()), (!n.newlineIsToken || !t.includes(`
`)) && (t = t.trim())) : n.ignoreNewlineAtEof && !n.newlineIsToken && (e.endsWith(`
`) && (e = e.slice(0, -1)), t.endsWith(`
`) && (t = t.slice(0, -1))), super.equals(e, t, n);
        }
      }, Cql = new wql();
    }
  });
function u1e(e) {
  if (e === "") return [];
  const t = e.split(/\r\n|\r|\n/);
  return t[t.length - 1] === "" && t.pop(), t;
}
function hDs(e, t) {
  if (e.length <= t) return !1;
  let n = 0;
  for (let s = 0; s < e.length; s++) {
    const o = e.charCodeAt(s);
    if (o === 13) e.charCodeAt(s + 1) === 10 && s++;else if (o !== 10) continue;
    if (++n > t) return !0;
  }
  const i = e.charCodeAt(e.length - 1);
  return (i === 10 || i === 13 ? n : n + 1) > t;
}
function Tql(e, t) {
  const n = new Map();
  for (const s of u1e(e)) n.set(s, (n.get(s) ?? 0) + 1);
  let i = 0;
  for (const s of u1e(t)) {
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
function Y2i(e) {
  return e.includes("\r") ? e.replace(/\r\n?/g, `
`) : e;
}
function DBf(e) {
  return e.length === 0 || e.trim().length === 0;
}
function Eql(e) {
  if (!e) return fDs;
  let t = 0,
    n = 0;
  for (const i of e.lines) i.type === "added" && t++, i.type === "removed" && n++;
  return {
    additions: t,
    deletions: n
  };
}
function Iql(e, t, n = Z2i) {
  const i = Y2i(e),
    r = Y2i(t),
    s = u1e(i),
    o = u1e(r);
  if (s.length === 0 && o.length === 0) return fDs;
  if (s.length === 0) return {
    additions: o.length,
    deletions: 0
  };
  if (o.length === 0) return {
    additions: 0,
    deletions: s.length
  };
  if (n <= 0 || hDs(i, X2i) || hDs(r, X2i)) return Tql(i, r);
  const a = K2i(i, r, {
    timeout: n
  });
  if (a === void 0) return Tql(i, r);
  let c = 0,
    l = 0;
  for (const u of a) {
    if (!u.added && !u.removed) continue;
    const h = u1e(u.value).length;
    u.added && (c += h), u.removed && (l += h);
  }
  return {
    additions: c,
    deletions: l
  };
}
function xql(e, t) {
  let n = 0;
  const i = Math.min(e.length, t.length);
  for (; n < i && e[n] === t[n];) n++;
  let r = 0;
  for (; r < i - n && e[e.length - 1 - r] === t[t.length - 1 - r];) r++;
  const s = [],
    o = [],
    a = n + 1,
    c = e.length - r + 1,
    l = n + 1,
    u = t.length - r + 1;
  return c > a && s.push({
    startColumn: a,
    endColumn: c
  }), u > l && o.push({
    startColumn: l,
    endColumn: u
  }), {
    oldChanges: s,
    newChanges: o
  };
}
function Aql(e, t, n) {
  const {
      computeInlineChanges: i = !0,
      ignoreWhitespace: r = !1,
      timeoutMs: s
    } = n,
    o = Y2i(e),
    a = Y2i(t),
    c = u1e(o),
    l = u1e(a);
  if (c.length === 0 && l.length === 0) return {
    lines: [],
    hasChanges: !1
  };
  if (c.length === 0) return {
    lines: l.map((v, b) => ({
      type: "added",
      content: v,
      originalLineNumber: void 0,
      modifiedLineNumber: b + 1
    })),
    hasChanges: !0
  };
  if (l.length === 0) return {
    lines: c.map((v, b) => ({
      type: "removed",
      content: v,
      originalLineNumber: b + 1,
      modifiedLineNumber: void 0
    })),
    hasChanges: !0
  };
  const u = s === void 0 ? r ? K2i(o, a, {
    ignoreWhitespace: !0
  }) : K2i(o, a) : K2i(o, a, {
    ignoreWhitespace: r,
    timeout: Math.max(0, s)
  });
  if (u === void 0) return;
  const h = [];
  let p = !1,
    g = 1,
    f = 1;
  for (let v = 0; v < u.length; v++) {
    const b = u[v],
      y = u1e(b.value);
    if (!b.added && !b.removed) {
      for (const w of y) h.push({
        type: "unchanged",
        content: w,
        originalLineNumber: g++,
        modifiedLineNumber: f++,
        originalTokenLineNumber: g - 1,
        modifiedTokenLineNumber: f - 1
      });
      continue;
    }
    if (b.removed) {
      p = !0;
      const w = u[v + 1];
      if (i && y.length === 1 && w?.added) {
        const E = u1e(w.value);
        if (E.length === 1) {
          const {
            oldChanges: x,
            newChanges: A
          } = xql(y[0], E[0]);
          h.push({
            type: "removed",
            content: y[0],
            originalLineNumber: g++,
            modifiedLineNumber: void 0,
            originalTokenLineNumber: g - 1,
            inlineChanges: x.length > 0 ? x : void 0
          }), h.push({
            type: "added",
            content: E[0],
            originalLineNumber: void 0,
            modifiedLineNumber: f++,
            modifiedTokenLineNumber: f - 1,
            inlineChanges: A.length > 0 ? A : void 0
          }), v++;
          continue;
        }
      }
      for (const E of y) h.push({
        type: "removed",
        content: E,
        originalLineNumber: g++,
        modifiedLineNumber: void 0,
        originalTokenLineNumber: g - 1
      });
      continue;
    }
    p = !0;
    for (const w of y) h.push({
      type: "added",
      content: w,
      originalLineNumber: void 0,
      modifiedLineNumber: f++,
      modifiedTokenLineNumber: f - 1
    });
  }
  return {
    lines: h,
    hasChanges: p
  };
}
function pDs(e, t, n = {}) {
  return Aql(e, t, n);
}
function PBf(e, t, n) {
  return Aql(e, t, n);
}
function LBf(e) {
  if (e.length === 0) return {
    lines: [],
    hasChanges: !1
  };
  const t = [];
  let n = !1,
    i = 0;
  for (; i < e.length;) {
    const r = e[i];
    if (r.type !== "removed") {
      r.type === "added" && (n = !0), t.push(r), i++;
      continue;
    }
    let s = i;
    for (; s < e.length && e[s].type === "removed";) s++;
    let o = s;
    for (; o < e.length && e[o].type === "added";) o++;
    const a = e.slice(i, s),
      c = e.slice(s, o),
      l = Math.min(a.length, c.length),
      u = [],
      h = [],
      p = () => {
        for (const f of u) t.push(f);
        for (const f of h) t.push(f);
        u.length = 0, h.length = 0;
      },
      g = Math.max(a.length, c.length);
    for (let f = 0; f < g; f++) {
      const v = f < a.length ? a[f] : void 0,
        b = f < c.length ? c[f] : void 0;
      if (f < l && v !== void 0 && b !== void 0 && v.content.trim() === b.content.trim()) {
        p(), t.push({
          type: "unchanged",
          content: b.content,
          originalLineNumber: v.originalLineNumber,
          modifiedLineNumber: b.modifiedLineNumber,
          originalTokenLineNumber: v.originalTokenLineNumber ?? v.originalLineNumber,
          modifiedTokenLineNumber: b.modifiedTokenLineNumber ?? b.modifiedLineNumber
        });
        continue;
      }
      v !== void 0 && (n = !0, u.push(v)), b !== void 0 && (n = !0, h.push(b));
    }
    p(), i = o;
  }
  return {
    lines: t,
    hasChanges: n
  };
}
function NBf(e) {
  const t = [];
  let n = 0;
  for (; n < e.length;) {
    const i = e[n];
    if ($E(i)) {
      t.push(i), n++;
      continue;
    }
    const r = i;
    if (r.type === "unchanged") {
      t.push({
        type: "pair",
        left: r,
        right: r
      }), n++;
      continue;
    }
    const s = [];
    for (; n < e.length && !$E(e[n]) && e[n].type === "removed";) s.push(e[n]), n++;
    const o = [];
    for (; n < e.length && !$E(e[n]) && e[n].type === "added";) o.push(e[n]), n++;
    const a = Math.max(s.length, o.length);
    for (let c = 0; c < a; c++) t.push({
      type: "pair",
      left: c < s.length ? s[c] : null,
      right: c < o.length ? o[c] : null
    });
  }
  return t;
}
function mDs(e) {
  const t = e.map(r => r.item),
    n = NBf(t),
    i = new Map();
  for (const r of e) $E(r.item) && i.set(r.item, r.key);
  return n.map((r, s) => {
    if ($E(r)) return {
      key: i.get(r) ?? `collapsed-${r.originalStartLine}-${r.modifiedStartLine}-${r.lineCount}`,
      item: r
    };
    const o = r,
      a = o.left?.originalLineNumber ?? "x",
      c = o.right?.modifiedLineNumber ?? "x";
    return {
      key: `split-${s}-${a}-${c}`,
      item: o
    };
  });
}
function $E(e) {
  return e.type === "collapsed";
}
function gDs(e, t = 3) {
  if (e.length === 0) return [];
  const n = [],
    i = new Uint8Array(e.length);
  let r = -1;
  for (let a = 0; a < e.length; a++) e[a].type !== "unchanged" && (r = a), r !== -1 && a - r <= t && !e[a].isSyntheticUnchanged && (i[a] = 1);
  let s = -1;
  for (let a = e.length - 1; a >= 0; a--) e[a].type !== "unchanged" && (s = a), s !== -1 && s - a <= t && !e[a].isSyntheticUnchanged && (i[a] = 1);
  let o = 0;
  for (; o < e.length;) if (i[o]) n.push(e[o]), o++;else {
    const a = o;
    for (; o < e.length && !i[o];) o++;
    const c = o,
      l = c - a;
    if (l > 0) {
      const u = e[a];
      n.push({
        type: "collapsed",
        lineCount: l,
        originalStartLine: u.originalLineNumber ?? 1,
        modifiedStartLine: u.modifiedLineNumber ?? 1,
        linesStartIndex: a,
        linesEndIndex: c
      });
    }
  }
  return n;
}