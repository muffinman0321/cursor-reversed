Qr(O1r, {
  HighlightedCodeBlockBody: () => z1r
});
var z1r,
  WCi = Te({
    "highlighted-body-KPVGNVTW.js"() {
      "use client";

      JLt(), z1r = i(({
        code: r,
        language: e,
        maxHeight: a,
        raw: s,
        className: l,
        startLine: u,
        lineNumbers: p,
        ...m
      }) => {
        let {
            shikiTheme: b
          } = ffi(Nb),
          g = j0r(),
          [_, k] = hfi(s);
        return gfi(() => {
          if (!g) {
            k(s);
            return;
          }
          let x = g.highlight({
            code: r,
            language: e,
            themes: b
          }, C => {
            k(C);
          });
          x && k(x);
        }, [r, e, b, g, s]), bfi(Kjt, {
          className: l,
          language: e,
          lineNumbers: p,
          maxHeight: a,
          result: _,
          startLine: u,
          ...m
        });
      }, "x");
    }
  }),
  B1r = {};
Qr(B1r, {
  Mermaid: () => YLt
});
var HCi = Te({
  "mermaid-HWGCJPDP.js"() {
    "use client";

    JLt();
  }
});
function q1r(r = {}) {
  let {
      immediate: e = !1,
      debounceDelay: a = W1r,
      rootMargin: s = H1r,
      idleTimeout: l = V1r
    } = r,
    [u, p] = dh(!1),
    m = qm(null),
    b = qm(null),
    g = qm(null),
    _ = Ef(() => C => {
      let E = Date.now();
      return window.setTimeout(() => {
        C({
          didTimeout: !1,
          timeRemaining: i(() => Math.max(0, 50 - (Date.now() - E)), "timeRemaining")
        });
      }, 1);
    }, []),
    k = Ef(() => typeof window < "u" && window.requestIdleCallback ? (C, E) => window.requestIdleCallback(C, E) : _, [_]),
    x = Ef(() => typeof window < "u" && window.cancelIdleCallback ? C => window.cancelIdleCallback(C) : C => {
      clearTimeout(C);
    }, []);
  return f0(() => {
    if (e) {
      p(!0);
      return;
    }
    let C = m.current;
    if (!C) return;
    b.current && (clearTimeout(b.current), b.current = null), g.current && (x(g.current), g.current = null);
    let E = i(() => {
        b.current && (clearTimeout(b.current), b.current = null), g.current && (x(g.current), g.current = null);
      }, "f"),
      A = i(M => {
        g.current = k(P => {
          P.timeRemaining() > 0 || P.didTimeout ? (p(!0), M.disconnect()) : g.current = k(() => {
            p(!0), M.disconnect();
          }, {
            timeout: l / 2
          });
        }, {
          timeout: l
        });
      }, "b"),
      $ = i(M => {
        E(), b.current = window.setTimeout(() => {
          var P, j;
          let L = M.takeRecords();
          (L.length === 0 || (j = (P = L.at(-1)) == null ? void 0 : P.isIntersecting) != null && j) && A(M);
        }, a);
      }, "w"),
      I = i((M, P) => {
        M.isIntersecting ? $(P) : E();
      }, "y"),
      R = new IntersectionObserver(M => {
        for (let P of M) I(P, R);
      }, {
        rootMargin: s,
        threshold: 0
      });
    return R.observe(C), () => {
      b.current && clearTimeout(b.current), g.current && x(g.current), R.disconnect();
    };
  }, [e, a, s, l, x, k]), {
    shouldRender: u,
    containerRef: m
  };
}
function jjt(r) {
  var e, a;
  let s = (e = r?.now) != null ? e : Ojt,
    l = (a = r?.maxBacklogMs) != null ? a : Z1r,
    u = 0,
    p = 0;
  return {
    now: s,
    beginPass(m) {
      p = Math.min(Math.max(u, m), m + l);
    },
    mark() {
      return p;
    },
    rewind(m) {
      p = m;
    },
    take(m, b, g) {
      if (m <= 0) return {
        baseDelay: 0,
        step: Math.max(0, b)
      };
      let _ = Math.max(0, b),
        k = _ === 0 ? 0 : Math.min(_, K1r),
        x = Math.max(p, g),
        C = g + l,
        E = x + Math.max(0, m - 1) * _,
        A = _;
      if (E > C && m > 1) if (x < C) {
        let I = C - x;
        A = Math.max(k, I / (m - 1));
      } else A = k;
      let $ = Math.max(0, Math.round(x - g));
      return p = x + m * A, {
        baseDelay: $,
        step: A
      };
    },
    commitPass() {
      u = p;
    }
  };
}
function Ljt(r) {
  var e, a, s, l, u;
  let p = {
      animation: (e = r?.animation) != null ? e : "fadeIn",
      duration: (a = r?.duration) != null ? a : 150,
      easing: (s = r?.easing) != null ? s : "ease",
      sep: (l = r?.sep) != null ? l : "word",
      stagger: (u = r?.stagger) != null ? u : 40,
      timeline: r?.timeline
    },
    m = {
      committedCharCount: 0,
      prevContentLength: 0,
      lastRenderCharCount: 0,
      pendingMark: null
    },
    b = s0r++,
    g = i(() => _ => {
      var k;
      let x = {
        count: 0,
        newIndex: 0
      };
      m.prevContentLength = m.committedCharCount;
      let C = p.timeline,
        E = (k = C?.now()) != null ? k : Ojt();
      C && (m.pendingMark === null ? m.pendingMark = C.mark() : C.rewind(m.pendingMark));
      let A = C ? C.take(a0r(_, p, m.prevContentLength), p.stagger, E) : {
        baseDelay: 0,
        step: p.stagger
      };
      tJ(_, $ => $.type === "text" || nMe($), ($, I) => {
        if ($.type === "text") return o0r($, I, p, m, x, A);
        n0r($, I, p, m, x, A);
      }), m.lastRenderCharCount = x.count, m.prevContentLength = 0;
    }, "r");
  return Object.defineProperty(g, "name", {
    value: `rehypeAnimate$${b}`
  }), {
    name: "animate",
    type: "animate",
    rehypePlugin: g,
    setPrevContentLength(_) {
      m.committedCharCount = _, m.prevContentLength = _;
    },
    getLastRenderCharCount() {
      return m.lastRenderCharCount;
    },
    commit() {
      m.committedCharCount = m.lastRenderCharCount, m.pendingMark = null;
    }
  };
}
function QRe(r) {
  var e;
  if (r.nodeType === Node.TEXT_NODE) return (e = r.textContent) != null ? e : "";
  if (r.nodeType !== Node.ELEMENT_NODE) return "";
  let a = r;
  return a.tagName === "BR" ? `
` : Array.from(a.childNodes).map(QRe).join("");
}
function Hp(r, e) {
  let a = Object.keys(r);
  if (a.length !== Object.keys(e).length) return !1;
  let s = r,
    l = e;
  for (let u of a) if (u !== V0r && !Object.is(s[u], l[u])) return !1;
  return !0;
}
function U1r(r, e) {
  var a, s;
  return ((a = r?.properties) == null ? void 0 : a.metastring) === ((s = e?.properties) == null ? void 0 : s.metastring);
}
function Djt(r) {
  let e = r.replace(/(```|~~~)[\s\S]*?\1/g, "").replace(/^#{1,6}\s+/gm, "").replace(/(\*{1,3}|_{1,3})/g, "").replace(/`[^`]*`/g, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/^[\s>*\-+\d.]+/gm, ""),
    a,
    s = 0,
    l = 0;
  for (let u of e) {
    if (Q0r.test(u)) {
      a != null || (a = "rtl"), l += 1;
      continue;
    }
    eyr.test(u) && (a != null || (a = "ltr"), s += 1);
  }
  return l > s ? "rtl" : s > l ? "ltr" : a ?? "ltr";
}
function Fjt(r) {
  return r.children.map(e => e.type === "text" ? e.value : e.type === "element" && !WLt.has(e.tagName) ? Fjt(e) : "").join("");
}
function G1r() {
  return r => {
    U4(r, "element", e => {
      if (WLt.has(e.tagName)) {
        e.properties != null || (e.properties = {}), e.properties.dir = "ltr";
        return;
      }
      Iyr.has(e.tagName) && (e.properties != null || (e.properties = {}), typeof e.properties.dir != "string" && (e.properties.dir = Djt(Fjt(e))));
    });
  };
}