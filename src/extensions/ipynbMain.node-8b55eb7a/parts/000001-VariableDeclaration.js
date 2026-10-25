var $t = Object.create;
var f6 = Object.defineProperty;
var qt = Object.getOwnPropertyDescriptor;
var Ht = Object.getOwnPropertyNames;
var Yt = Object.getPrototypeOf,
  Qt = Object.prototype.hasOwnProperty;
var ft = (p, t) => () => (t || p((t = {
    exports: {}
  }).exports, t), t.exports),
  Gt = (p, t) => {
    for (var S in t) f6(p, S, {
      get: t[S],
      enumerable: !0
    });
  },
  mt = (p, t, S, L) => {
    if (t && typeof t == "object" || typeof t == "function") for (let g5 of Ht(t)) !Qt.call(p, g5) && g5 !== S && f6(p, g5, {
      get: () => t[g5],
      enumerable: !(L = qt(t, g5)) || L.enumerable
    });
    return p;
  };
var B3 = (p, t, S) => (S = p != null ? $t(Yt(p)) : {}, mt(t || !p || !p.__esModule ? f6(S, "default", {
    value: p,
    enumerable: !0
  }) : S, p)),
  Xt = p => mt(f6({}, "__esModule", {
    value: !0
  }), p);
var It = ft((ve, Tt) => {
  "use strict";

  var w1 = /^(?:( )+|\t+)/,
    c6 = "space";
  function Dt(p, t) {
    let S = new Map(),
      L = 0,
      g5,
      K;
    for (let k5 of p.split(/\n/g)) {
      if (!k5) continue;
      let u3,
        F5,
        O3,
        P3,
        J3 = k5.match(w1);
      if (J3 === null) L = 0, g5 = "";else {
        if (u3 = J3[0].length, J3[1] ? F5 = c6 : F5 = "tab", t && F5 === c6 && u3 === 1) continue;
        F5 !== g5 && (L = 0), g5 = F5, O3 = 0;
        let F3 = u3 - L;
        if (L = u3, F3 === 0) O3++;else {
          let Y3 = F3 > 0 ? F3 : -F3;
          K = N1(F5, Y3);
        }
        P3 = S.get(K), P3 === void 0 ? P3 = [1, 0] : P3 = [++P3[0], P3[1] + O3], S.set(K, P3);
      }
    }
    return S;
  }
  function N1(p, t) {
    return (p === c6 ? "s" : "t") + String(t);
  }
  function D1(p) {
    let S = p[0] === "s" ? c6 : "tab",
      L = Number(p.slice(1));
    return {
      type: S,
      amount: L
    };
  }
  function T1(p) {
    let t,
      S = 0,
      L = 0;
    for (let [g5, [K, k5]] of p) (K > S || K === S && k5 > L) && (S = K, L = k5, t = g5);
    return t;
  }
  function I1(p, t) {
    return (p === c6 ? " " : "	").repeat(t);
  }
  Tt.exports = p => {
    if (typeof p != "string") throw new TypeError("Expected a string");
    let t = Dt(p, !0);
    t.size === 0 && (t = Dt(p, !1));
    let S = T1(t),
      L,
      g5 = 0,
      K = "";
    return S !== void 0 && ({
      type: L,
      amount: g5
    } = D1(S), K = I1(L, g5)), {
      amount: g5,
      type: L,
      indent: K
    };
  };
});