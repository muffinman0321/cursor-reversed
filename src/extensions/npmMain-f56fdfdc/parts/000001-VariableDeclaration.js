var rc = Object.create;
var $t = Object.defineProperty;
var ic = Object.getOwnPropertyDescriptor;
var oc = Object.getOwnPropertyNames;
var sc = Object.getPrototypeOf,
  ac = Object.prototype.hasOwnProperty;
var H = (e, t) => () => (t || e((t = {
    exports: {}
  }).exports, t), t.exports),
  uc = (e, t) => {
    for (var n in t) $t(e, n, {
      get: t[n],
      enumerable: !0
    });
  },
  Gr = (e, t, n, r) => {
    if (t && typeof t == "object" || typeof t == "function") for (let i of oc(t)) !ac.call(e, i) && i !== n && $t(e, i, {
      get: () => t[i],
      enumerable: !(r = ic(t, i)) || r.enumerable
    });
    return e;
  };
var xe = (e, t, n) => (n = e != null ? rc(sc(e)) : {}, Gr(t || !e || !e.__esModule ? $t(n, "default", {
    value: e,
    enumerable: !0
  }) : n, e)),
  cc = e => Gr($t({}, "__esModule", {
    value: !0
  }), e);