rc(qLl, {
  HighlightedCodeBlockBody: () => zLl
});
import { useContext as f0f, useState as v0f, useEffect as _0f } from "./react-runtime/react/esm-index-production.js";
import { jsx as b0f } from "./react-runtime/react/esm-jsx-runtime-production.js";
var zLl,
  y0f = W({
    "highlighted-body-KPVGNVTW.js"() {
      I(), bUt(), zLl = ({
        code: e,
        language: t,
        maxHeight: n,
        raw: i,
        className: r,
        startLine: s,
        lineNumbers: o,
        ...a
      }) => {
        let {
            shikiTheme: c
          } = f0f(O$),
          l = qNl(),
          [u, h] = v0f(i);
        return _0f(() => {
          if (!l) {
            h(i);
            return;
          }
          let p = l.highlight({
            code: e,
            language: t,
            themes: c
          }, g => {
            h(g);
          });
          p && h(p);
        }, [e, t, c, l, i]), b0f(BTs, {
          className: r,
          language: t,
          lineNumbers: o,
          maxHeight: n,
          result: u,
          startLine: s,
          ...a
        });
      };
    }
  }),
  KLl = {};
rc(KLl, {
  Mermaid: () => UEs
});
var S0f = W({
  "mermaid-HWGCJPDP.js"() {
    I(), bUt();
  }
});
import { useState as V5, useRef as uF, useMemo as Z3, useEffect as cq, createContext as ybt, useContext as j6, memo as LD, lazy as YLl, Suspense as TTs, useCallback as Vee, isValidElement as Sbt, cloneElement as k0f, useLayoutEffect as XLl, useId as w0f, createElement as ZLl } from "./react-runtime/react/esm-index-production.js";
import { jsx as Lo, jsxs as N0, Fragment as WDe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { createPortal as ETs } from "./react-runtime/react-dom/esm-index-production.js";
function C0f(e = {}) {
  let {
      immediate: t = !1,
      debounceDelay: n = nNl,
      rootMargin: i = iNl,
      idleTimeout: r = rNl
    } = e,
    [s, o] = V5(!1),
    a = uF(null),
    c = uF(null),
    l = uF(null),
    u = Z3(() => g => {
      let f = Date.now();
      return window.setTimeout(() => {
        g({
          didTimeout: !1,
          timeRemaining: () => Math.max(0, 50 - (Date.now() - f))
        });
      }, 1);
    }, []),
    h = Z3(() => typeof window < "u" && window.requestIdleCallback ? (g, f) => window.requestIdleCallback(g, f) : u, [u]),
    p = Z3(() => typeof window < "u" && window.cancelIdleCallback ? g => window.cancelIdleCallback(g) : g => {
      clearTimeout(g);
    }, []);
  return cq(() => {
    if (t) {
      o(!0);
      return;
    }
    let g = a.current;
    if (!g) return;
    c.current && (clearTimeout(c.current), c.current = null), l.current && (p(l.current), l.current = null);
    let f = () => {
        c.current && (clearTimeout(c.current), c.current = null), l.current && (p(l.current), l.current = null);
      },
      v = E => {
        l.current = h(x => {
          x.timeRemaining() > 0 || x.didTimeout ? (o(!0), E.disconnect()) : l.current = h(() => {
            o(!0), E.disconnect();
          }, {
            timeout: r / 2
          });
        }, {
          timeout: r
        });
      },
      b = E => {
        f(), c.current = window.setTimeout(() => {
          var x, A;
          let M = E.takeRecords();
          (M.length === 0 || (A = (x = M.at(-1)) == null ? void 0 : x.isIntersecting) != null && A) && v(E);
        }, n);
      },
      y = (E, x) => {
        E.isIntersecting ? b(x) : f();
      },
      w = new IntersectionObserver(E => {
        for (let x of E) y(x, w);
      }, {
        rootMargin: i,
        threshold: 0
      });
    return w.observe(g), () => {
      c.current && clearTimeout(c.current), l.current && p(l.current), w.disconnect();
    };
  }, [t, n, i, r, p, h]), {
    shouldRender: s,
    containerRef: a
  };
}
function QLl(e) {
  var t, n;
  let i = (t = e?.now) != null ? t : xTs,
    r = (n = e?.maxBacklogMs) != null ? n : sNl,
    s = 0,
    o = 0;
  return {
    now: i,
    beginPass(a) {
      o = Math.min(Math.max(s, a), a + r);
    },
    mark() {
      return o;
    },
    rewind(a) {
      o = a;
    },
    take(a, c, l) {
      if (a <= 0) return {
        baseDelay: 0,
        step: Math.max(0, c)
      };
      let u = Math.max(0, c),
        h = u === 0 ? 0 : Math.min(u, oNl),
        p = Math.max(o, l),
        g = l + r,
        f = p + Math.max(0, a - 1) * u,
        v = u;
      if (f > g && a > 1) if (p < g) {
        let y = g - p;
        v = Math.max(h, y / (a - 1));
      } else v = h;
      let b = Math.max(0, Math.round(p - l));
      return o = p + a * v, {
        baseDelay: b,
        step: v
      };
    },
    commitPass() {
      s = o;
    }
  };
}
function JLl(e) {
  var t, n, i, r, s;
  let o = {
      animation: (t = e?.animation) != null ? t : "fadeIn",
      duration: (n = e?.duration) != null ? n : 150,
      easing: (i = e?.easing) != null ? i : "ease",
      sep: (r = e?.sep) != null ? r : "word",
      stagger: (s = e?.stagger) != null ? s : 40,
      timeline: e?.timeline
    },
    a = {
      committedCharCount: 0,
      prevContentLength: 0,
      lastRenderCharCount: 0,
      pendingMark: null
    },
    c = _Nl++,
    l = () => u => {
      var h;
      let p = {
        count: 0,
        newIndex: 0
      };
      a.prevContentLength = a.committedCharCount;
      let g = o.timeline,
        f = (h = g?.now()) != null ? h : xTs();
      g && (a.pendingMark === null ? a.pendingMark = g.mark() : g.rewind(a.pendingMark));
      let v = g ? g.take(fNl(u, o, a.prevContentLength), o.stagger, f) : {
        baseDelay: 0,
        step: o.stagger
      };
      rTn(u, b => b.type === "text" || DPi(b), (b, y) => {
        if (b.type === "text") return vNl(b, y, o, a, p, v);
        pNl(b, y, o, a, p, v);
      }), a.lastRenderCharCount = p.count, a.prevContentLength = 0;
    };
  return Object.defineProperty(l, "name", {
    value: `rehypeAnimate$${c}`
  }), {
    name: "animate",
    type: "animate",
    rehypePlugin: l,
    setPrevContentLength(u) {
      a.committedCharCount = u, a.prevContentLength = u;
    },
    getLastRenderCharCount() {
      return a.lastRenderCharCount;
    },
    commit() {
      a.committedCharCount = a.lastRenderCharCount, a.pendingMark = null;
    }
  };
}
function ITs(e) {
  var t;
  if (e.nodeType === Node.TEXT_NODE) return (t = e.textContent) != null ? t : "";
  if (e.nodeType !== Node.ELEMENT_NODE) return "";
  let n = e;
  return n.tagName === "BR" ? `
` : Array.from(n.childNodes).map(ITs).join("");
}
function E2(e, t) {
  let n = Object.keys(e);
  if (n.length !== Object.keys(t).length) return !1;
  let i = e,
    r = t;
  for (let s of n) if (s !== r2l && !Object.is(i[s], r[s])) return !1;
  return !0;
}
function T0f(e, t) {
  var n, i;
  return ((n = e?.properties) == null ? void 0 : n.metastring) === ((i = t?.properties) == null ? void 0 : i.metastring);
}
function eNl(e) {
  let t = e.replace(/(```|~~~)[\s\S]*?\1/g, "").replace(/^#{1,6}\s+/gm, "").replace(/(\*{1,3}|_{1,3})/g, "").replace(/`[^`]*`/g, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/^[\s>*\-+\d.]+/gm, ""),
    n,
    i = 0,
    r = 0;
  for (let s of t) {
    if (u2l.test(s)) {
      n != null || (n = "rtl"), r += 1;
      continue;
    }
    d2l.test(s) && (n != null || (n = "ltr"), i += 1);
  }
  return r > i ? "rtl" : i > r ? "ltr" : n ?? "ltr";
}
function tNl(e) {
  return e.children.map(t => t.type === "text" ? t.value : t.type === "element" && !PEs.has(t.tagName) ? tNl(t) : "").join("");
}
function E0f() {
  return e => {
    W0e(e, "element", t => {
      if (PEs.has(t.tagName)) {
        t.properties != null || (t.properties = {}), t.properties.dir = "ltr";
        return;
      }
      H2l.has(t.tagName) && (t.properties != null || (t.properties = {}), typeof t.properties.dir != "string" && (t.properties.dir = eNl(tNl(t))));
    });
  };
}