fa(v6h, {
  HighlightedCodeBlockBody: () => _6h
});
import { useContext as g41, useState as v41, useEffect as _41 } from "./react-runtime/react/esm-index-production.js";
import { jsx as b41 } from "./react-runtime/react/esm-jsx-runtime-production.js";
var _6h,
  y41 = L({
    "highlighted-body-KPVGNVTW.js"() {
      E(), ASn(), _6h = ({
        code: t,
        language: e,
        maxHeight: n,
        raw: i,
        className: r,
        startLine: s,
        lineNumbers: o,
        ...a
      }) => {
        let {
            shikiTheme: l
          } = g41(KY),
          c = v5h(),
          [u, d] = v41(i);
        return _41(() => {
          if (!c) {
            d(i);
            return;
          }
          let h = c.highlight({
            code: t,
            language: e,
            themes: l
          }, p => {
            d(p);
          });
          h && d(h);
        }, [t, e, l, c, i]), b41(gfa, {
          className: r,
          language: e,
          lineNumbers: o,
          maxHeight: n,
          result: u,
          startLine: s,
          ...a
        });
      };
    }
  }),
  b6h = {};
fa(b6h, {
  Mermaid: () => vga
});
var S41 = L({
  "mermaid-HWGCJPDP.js"() {
    E(), ASn();
  }
});
import { useState as e$, useRef as _B, useMemo as z8, useEffect as kne, createContext as jjt, useContext as WW, memo as _O, lazy as y6h, Suspense as ifa, useCallback as Dhe, isValidElement as $jt, cloneElement as k41, useLayoutEffect as S6h, useId as w41, createElement as k6h } from "./react-runtime/react/esm-index-production.js";
import { jsx as Va, jsxs as zI, Fragment as xWe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { createPortal as rfa } from "./react-runtime/react-dom/esm-index-production.js";
function C41(t = {}) {
  let {
      immediate: e = !1,
      debounceDelay: n = I6h,
      rootMargin: i = x6h,
      idleTimeout: r = A6h
    } = t,
    [s, o] = e$(!1),
    a = _B(null),
    l = _B(null),
    c = _B(null),
    u = z8(() => p => {
      let f = Date.now();
      return window.setTimeout(() => {
        p({
          didTimeout: !1,
          timeRemaining: () => Math.max(0, 50 - (Date.now() - f))
        });
      }, 1);
    }, []),
    d = z8(() => typeof window < "u" && window.requestIdleCallback ? (p, f) => window.requestIdleCallback(p, f) : u, [u]),
    h = z8(() => typeof window < "u" && window.cancelIdleCallback ? p => window.cancelIdleCallback(p) : p => {
      clearTimeout(p);
    }, []);
  return kne(() => {
    if (e) {
      o(!0);
      return;
    }
    let p = a.current;
    if (!p) return;
    l.current && (clearTimeout(l.current), l.current = null), c.current && (h(c.current), c.current = null);
    let f = () => {
        l.current && (clearTimeout(l.current), l.current = null), c.current && (h(c.current), c.current = null);
      },
      g = S => {
        c.current = d(k => {
          k.timeRemaining() > 0 || k.didTimeout ? (o(!0), S.disconnect()) : c.current = d(() => {
            o(!0), S.disconnect();
          }, {
            timeout: r / 2
          });
        }, {
          timeout: r
        });
      },
      _ = S => {
        f(), l.current = window.setTimeout(() => {
          var k, w;
          let T = S.takeRecords();
          (T.length === 0 || (w = (k = T.at(-1)) == null ? void 0 : k.isIntersecting) != null && w) && g(S);
        }, n);
      },
      b = (S, k) => {
        S.isIntersecting ? _(k) : f();
      },
      y = new IntersectionObserver(S => {
        for (let k of S) b(k, y);
      }, {
        rootMargin: i,
        threshold: 0
      });
    return y.observe(p), () => {
      l.current && clearTimeout(l.current), c.current && h(c.current), y.disconnect();
    };
  }, [e, n, i, r, h, d]), {
    shouldRender: s,
    containerRef: a
  };
}
function w6h(t) {
  var e, n;
  let i = (e = t?.now) != null ? e : ofa,
    r = (n = t?.maxBacklogMs) != null ? n : R6h,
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
    take(a, l, c) {
      if (a <= 0) return {
        baseDelay: 0,
        step: Math.max(0, l)
      };
      let u = Math.max(0, l),
        d = u === 0 ? 0 : Math.min(u, P6h),
        h = Math.max(o, c),
        p = c + r,
        f = h + Math.max(0, a - 1) * u,
        g = u;
      if (f > p && a > 1) if (h < p) {
        let b = p - h;
        g = Math.max(d, b / (a - 1));
      } else g = d;
      let _ = Math.max(0, Math.round(h - c));
      return o = h + a * g, {
        baseDelay: _,
        step: g
      };
    },
    commitPass() {
      s = o;
    }
  };
}
function C6h(t) {
  var e, n, i, r, s;
  let o = {
      animation: (e = t?.animation) != null ? e : "fadeIn",
      duration: (n = t?.duration) != null ? n : 150,
      easing: (i = t?.easing) != null ? i : "ease",
      sep: (r = t?.sep) != null ? r : "word",
      stagger: (s = t?.stagger) != null ? s : 40,
      timeline: t?.timeline
    },
    a = {
      committedCharCount: 0,
      prevContentLength: 0,
      lastRenderCharCount: 0,
      pendingMark: null
    },
    l = W6h++,
    c = () => u => {
      var d;
      let h = {
        count: 0,
        newIndex: 0
      };
      a.prevContentLength = a.committedCharCount;
      let p = o.timeline,
        f = (d = p?.now()) != null ? d : ofa();
      p && (a.pendingMark === null ? a.pendingMark = p.mark() : p.rewind(a.pendingMark));
      let g = p ? p.take($6h(u, o, a.prevContentLength), o.stagger, f) : {
        baseDelay: 0,
        step: o.stagger
      };
      Gpi(u, _ => _.type === "text" || m5r(_), (_, b) => {
        if (_.type === "text") return H6h(_, b, o, a, h, g);
        B6h(_, b, o, a, h, g);
      }), a.lastRenderCharCount = h.count, a.prevContentLength = 0;
    };
  return Object.defineProperty(c, "name", {
    value: `rehypeAnimate$${l}`
  }), {
    name: "animate",
    type: "animate",
    rehypePlugin: c,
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
function sfa(t) {
  var e;
  if (t.nodeType === Node.TEXT_NODE) return (e = t.textContent) != null ? e : "";
  if (t.nodeType !== Node.ELEMENT_NODE) return "";
  let n = t;
  return n.tagName === "BR" ? `
` : Array.from(n.childNodes).map(sfa).join("");
}
function E4(t, e) {
  let n = Object.keys(t);
  if (n.length !== Object.keys(e).length) return !1;
  let i = t,
    r = e;
  for (let s of n) if (s !== A5h && !Object.is(i[s], r[s])) return !1;
  return !0;
}
function T41(t, e) {
  var n, i;
  return ((n = t?.properties) == null ? void 0 : n.metastring) === ((i = e?.properties) == null ? void 0 : i.metastring);
}
function T6h(t) {
  let e = t.replace(/(```|~~~)[\s\S]*?\1/g, "").replace(/^#{1,6}\s+/gm, "").replace(/(\*{1,3}|_{1,3})/g, "").replace(/`[^`]*`/g, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/^[\s>*\-+\d.]+/gm, ""),
    n,
    i = 0,
    r = 0;
  for (let s of e) {
    if (L5h.test(s)) {
      n != null || (n = "rtl"), r += 1;
      continue;
    }
    O5h.test(s) && (n != null || (n = "ltr"), i += 1);
  }
  return r > i ? "rtl" : i > r ? "ltr" : n ?? "ltr";
}
function E6h(t) {
  return t.children.map(e => e.type === "text" ? e.value : e.type === "element" && !dga.has(e.tagName) ? E6h(e) : "").join("");
}
function E41() {
  return t => {
    c5e(t, "element", e => {
      if (dga.has(e.tagName)) {
        e.properties != null || (e.properties = {}), e.properties.dir = "ltr";
        return;
      }
      hFh.has(e.tagName) && (e.properties != null || (e.properties = {}), typeof e.properties.dir != "string" && (e.properties.dir = T6h(E6h(e))));
    });
  };
}