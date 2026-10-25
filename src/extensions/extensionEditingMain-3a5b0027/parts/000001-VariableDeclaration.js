var O0 = Object.create;
var nt = Object.defineProperty;
var k0 = Object.getOwnPropertyDescriptor;
var I0 = Object.getOwnPropertyNames;
var C0 = Object.getPrototypeOf,
  v0 = Object.prototype.hasOwnProperty;
var S = (t, e) => () => (e || t((e = {
    exports: {}
  }).exports, e), e.exports),
  R0 = (t, e) => {
    for (var r in e) nt(t, r, {
      get: e[r],
      enumerable: !0
    });
  },
  on = (t, e, r, n) => {
    if (e && typeof e == "object" || typeof e == "function") for (let i of I0(e)) !v0.call(t, i) && i !== r && nt(t, i, {
      get: () => e[i],
      enumerable: !(n = k0(e, i)) || n.enumerable
    });
    return t;
  };
var xe = (t, e, r) => (r = t != null ? O0(C0(t)) : {}, on(e || !t || !t.__esModule ? nt(r, "default", {
    value: t,
    enumerable: !0
  }) : r, t)),
  x0 = t => on(nt({}, "__esModule", {
    value: !0
  }), t);