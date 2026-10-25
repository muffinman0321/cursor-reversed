var rs = Object.create;
var et = Object.defineProperty;
var ns = Object.getOwnPropertyDescriptor;
var ss = Object.getOwnPropertyNames;
var ls = Object.getPrototypeOf,
  is = Object.prototype.hasOwnProperty;
var fn = (x, T) => () => (T || x((T = {
    exports: {}
  }).exports, T), T.exports),
  os = (x, T) => {
    for (var N in T) et(x, N, {
      get: T[N],
      enumerable: !0
    });
  },
  pn = (x, T, N, k) => {
    if (T && typeof T == "object" || typeof T == "function") for (let O of ss(T)) !is.call(x, O) && O !== N && et(x, O, {
      get: () => T[O],
      enumerable: !(k = ns(T, O)) || k.enumerable
    });
    return x;
  };
var as = (x, T, N) => (N = x != null ? rs(ls(x)) : {}, pn(T || !x || !x.__esModule ? et(N, "default", {
    value: x,
    enumerable: !0
  }) : N, x)),
  cs = x => pn(et({}, "__esModule", {
    value: !0
  }), x);