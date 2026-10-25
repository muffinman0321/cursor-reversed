const t = {};
  function r(n) {
    const s = t[n];
    if (void 0 !== s) return s.exports;
    const o = t[n] = {
      exports: {}
    };
    return e[n].call(o.exports, o, o.exports, r), o.exports;
  }
  (() => {
    const e = Object.getPrototypeOf ? e => Object.getPrototypeOf(e) : e => e.__proto__;
    let t;
    r.t = function (n, s) {
      if (1 & s && (n = this(n)), 8 & s) return n;
      if ("object" == typeof n && n) {
        if (4 & s && n.__esModule) return n;
        if (16 & s && "function" == typeof n.then) return n;
      }
      const o = Object.create(null);
      r.r(o);
      const i = {};
      t = t || [null, e({}), e([]), e(e)];
      for (var a = 2 & s && n; ("object" == typeof a || "function" == typeof a) && !~t.indexOf(a); a = e(a)) Object.getOwnPropertyNames(a).forEach(e => i[e] = () => n[e]);
      return i.default = () => n, r.d(o, i), o;
    };
  })(), r.d = (e, t) => {
    if (Array.isArray(t)) for (var n = 0; n < t.length;) {
      var s = t[n++],
        o = t[n++];
      r.o(e, s) ? 0 === o && n++ : 0 === o ? Object.defineProperty(e, s, {
        enumerable: !0,
        value: t[n++]
      }) : Object.defineProperty(e, s, {
        enumerable: !0,
        get: o
      });
    } else for (var s in t) r.o(t, s) && !r.o(e, s) && Object.defineProperty(e, s, {
      enumerable: !0,
      get: t[s]
    });
  }, r.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t), r.r = e => {
    Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(e, "__esModule", {
      value: !0
    });
  };
  let n = {};