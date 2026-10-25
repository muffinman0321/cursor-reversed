const r = {};
  function e(n) {
    const o = r[n];
    if (void 0 !== o) return o.exports;
    const i = r[n] = {
      exports: {}
    };
    return t[n].call(i.exports, i, i.exports, e), i.exports;
  }
  e.d = (t, r) => {
    if (Array.isArray(r)) for (var n = 0; n < r.length;) {
      var o = r[n++],
        i = r[n++];
      e.o(t, o) ? 0 === i && n++ : 0 === i ? Object.defineProperty(t, o, {
        enumerable: !0,
        value: r[n++]
      }) : Object.defineProperty(t, o, {
        enumerable: !0,
        get: i
      });
    } else for (var o in r) e.o(r, o) && !e.o(t, o) && Object.defineProperty(t, o, {
      enumerable: !0,
      get: r[o]
    });
  }, e.o = (t, r) => Object.prototype.hasOwnProperty.call(t, r), e.r = t => {
    Symbol.toStringTag && Object.defineProperty(t, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(t, "__esModule", {
      value: !0
    });
  };
  let n = {};
  e.r(n), e.d(n, {
    activate: () => i,
    deactivate: () => a
  });
  e(1422), e(9055), e(8559), e(4558), e(6465), e(3851), e(1871), e(407), e(8372), e(1965), e(6988), e(229), e(4079), e(5544), e(209), e(611), e(9220), e(7251), e(5154), e(4787), e(3367), e(3794);
  const o = require("os");
  if (!("navigator" in globalThis)) {
    const t = process.version.match(/^v(\d+)/)?.[1] || "0",
      r = "function" == typeof o.availableParallelism ? o.availableParallelism() : o.cpus().length;
    let e = "en-US";
    try {
      const t = Intl.DateTimeFormat().resolvedOptions().locale;
      t && (e = t);
    } catch {}
    const n = process.platform,
      i = `Node.js/${t}`;
    Object.defineProperty(globalThis, "navigator", {
      value: {
        hardwareConcurrency: r,
        language: e,
        languages: [e],
        platform: n,
        userAgent: i
      },
      writable: !1,
      configurable: !1,
      enumerable: !0
    });
  }
  function i(t) {}
  function a() {}
  const s = exports;
  for (var u in n) s[u] = n[u];
  n.__esModule && Object.defineProperty(s, "__esModule", {
    value: !0
  });