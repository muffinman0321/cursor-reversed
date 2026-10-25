function $oT() {
  if (ZP_) return uBn;
  ZP_ = 1, Object.defineProperty(uBn, "__esModule", {
    value: !0
  }), uBn.RSACipher = void 0;
  var t = n(cP_()),
    e = pP_();
  function n(h) {
    return h && h.__esModule ? h : {
      default: h
    };
  }
  function i(h) {
    "@babel/helpers - typeof";

    return i = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (p) {
      return typeof p;
    } : function (p) {
      return p && typeof Symbol == "function" && p.constructor === Symbol && p !== Symbol.prototype ? "symbol" : typeof p;
    }, i(h);
  }
  function r() {
    r = function () {
      return p;
    };
    var h,
      p = {},
      f = Object.prototype,
      g = f.hasOwnProperty,
      _ = Object.defineProperty || function (se, oe, le) {
        se[oe] = le.value;
      },
      b = typeof Symbol == "function" ? Symbol : {},
      y = b.iterator || "@@iterator",
      S = b.asyncIterator || "@@asyncIterator",
      k = b.toStringTag || "@@toStringTag";
    function w(se, oe, le) {
      return Object.defineProperty(se, oe, {
        value: le,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }), se[oe];
    }
    try {
      w({}, "");
    } catch {
      w = function (se, oe, le) {
        return se[oe] = le;
      };
    }
    function T(se, oe, le, ce) {
      var ae = oe && oe.prototype instanceof U ? oe : U,
        de = Object.create(ae.prototype),
        ue = new ie(ce || []);
      return _(de, "_invoke", {
        value: Q(se, le, ue)
      }), de;
    }
    function I(se, oe, le) {
      try {
        return {
          type: "normal",
          arg: se.call(oe, le)
        };
      } catch (ce) {
        return {
          type: "throw",
          arg: ce
        };
      }
    }
    p.wrap = T;
    var A = "suspendedStart",
      P = "suspendedYield",
      M = "executing",
      N = "completed",
      O = {};
    function U() {}
    function j() {}
    function $() {}
    var H = {};
    w(H, y, function () {
      return this;
    });
    var W = Object.getPrototypeOf,
      z = W && W(W(re([])));
    z && z !== f && g.call(z, y) && (H = z);
    var K = $.prototype = U.prototype = Object.create(H);
    function G(se) {
      ["next", "throw", "return"].forEach(function (oe) {
        w(se, oe, function (le) {
          return this._invoke(oe, le);
        });
      });
    }
    function Y(se, oe) {
      function le(ae, de, ue, pe) {
        var me = I(se[ae], se, de);
        if (me.type !== "throw") {
          var fe = me.arg,
            be = fe.value;
          return be && i(be) == "object" && g.call(be, "__await") ? oe.resolve(be.__await).then(function (ge) {
            le("next", ge, ue, pe);
          }, function (ge) {
            le("throw", ge, ue, pe);
          }) : oe.resolve(be).then(function (ge) {
            fe.value = ge, ue(fe);
          }, function (ge) {
            return le("throw", ge, ue, pe);
          });
        }
        pe(me.arg);
      }
      var ce;
      _(this, "_invoke", {
        value: function (ae, de) {
          function ue() {
            return new oe(function (pe, me) {
              le(ae, de, pe, me);
            });
          }
          return ce = ce ? ce.then(ue, ue) : ue();
        }
      });
    }
    function Q(se, oe, le) {
      var ce = A;
      return function (ae, de) {
        if (ce === M) throw Error("Generator is already running");
        if (ce === N) {
          if (ae === "throw") throw de;
          return {
            value: h,
            done: !0
          };
        }
        for (le.method = ae, le.arg = de;;) {
          var ue = le.delegate;
          if (ue) {
            var pe = X(ue, le);
            if (pe) {
              if (pe === O) continue;
              return pe;
            }
          }
          if (le.method === "next") le.sent = le._sent = le.arg;else if (le.method === "throw") {
            if (ce === A) throw ce = N, le.arg;
            le.dispatchException(le.arg);
          } else le.method === "return" && le.abrupt("return", le.arg);
          ce = M;
          var me = I(se, oe, le);
          if (me.type === "normal") {
            if (ce = le.done ? N : P, me.arg === O) continue;
            return {
              value: me.arg,
              done: le.done
            };
          }
          me.type === "throw" && (ce = N, le.method = "throw", le.arg = me.arg);
        }
      };
    }
    function X(se, oe) {
      var le = oe.method,
        ce = se.iterator[le];
      if (ce === h) return oe.delegate = null, le === "throw" && se.iterator.return && (oe.method = "return", oe.arg = h, X(se, oe), oe.method === "throw") || le !== "return" && (oe.method = "throw", oe.arg = new TypeError("The iterator does not provide a '" + le + "' method")), O;
      var ae = I(ce, se.iterator, oe.arg);
      if (ae.type === "throw") return oe.method = "throw", oe.arg = ae.arg, oe.delegate = null, O;
      var de = ae.arg;
      return de ? de.done ? (oe[se.resultName] = de.value, oe.next = se.nextLoc, oe.method !== "return" && (oe.method = "next", oe.arg = h), oe.delegate = null, O) : de : (oe.method = "throw", oe.arg = new TypeError("iterator result is not an object"), oe.delegate = null, O);
    }
    function ee(se) {
      var oe = {
        tryLoc: se[0]
      };
      1 in se && (oe.catchLoc = se[1]), 2 in se && (oe.finallyLoc = se[2], oe.afterLoc = se[3]), this.tryEntries.push(oe);
    }
    function te(se) {
      var oe = se.completion || {};
      oe.type = "normal", delete oe.arg, se.completion = oe;
    }
    function ie(se) {
      this.tryEntries = [{
        tryLoc: "root"
      }], se.forEach(ee, this), this.reset(!0);
    }
    function re(se) {
      if (se || se === "") {
        var oe = se[y];
        if (oe) return oe.call(se);
        if (typeof se.next == "function") return se;
        if (!isNaN(se.length)) {
          var le = -1,
            ce = function ae() {
              for (; ++le < se.length;) if (g.call(se, le)) return ae.value = se[le], ae.done = !1, ae;
              return ae.value = h, ae.done = !0, ae;
            };
          return ce.next = ce;
        }
      }
      throw new TypeError(i(se) + " is not iterable");
    }
    return j.prototype = $, _(K, "constructor", {
      value: $,
      configurable: !0
    }), _($, "constructor", {
      value: j,
      configurable: !0
    }), j.displayName = w($, k, "GeneratorFunction"), p.isGeneratorFunction = function (se) {
      var oe = typeof se == "function" && se.constructor;
      return !!oe && (oe === j || (oe.displayName || oe.name) === "GeneratorFunction");
    }, p.mark = function (se) {
      return Object.setPrototypeOf ? Object.setPrototypeOf(se, $) : (se.__proto__ = $, w(se, k, "GeneratorFunction")), se.prototype = Object.create(K), se;
    }, p.awrap = function (se) {
      return {
        __await: se
      };
    }, G(Y.prototype), w(Y.prototype, S, function () {
      return this;
    }), p.AsyncIterator = Y, p.async = function (se, oe, le, ce, ae) {
      ae === void 0 && (ae = Promise);
      var de = new Y(T(se, oe, le, ce), ae);
      return p.isGeneratorFunction(oe) ? de : de.next().then(function (ue) {
        return ue.done ? ue.value : de.next();
      });
    }, G(K), w(K, k, "Generator"), w(K, y, function () {
      return this;
    }), w(K, "toString", function () {
      return "[object Generator]";
    }), p.keys = function (se) {
      var oe = Object(se),
        le = [];
      for (var ce in oe) le.push(ce);
      return le.reverse(), function ae() {
        for (; le.length;) {
          var de = le.pop();
          if (de in oe) return ae.value = de, ae.done = !1, ae;
        }
        return ae.done = !0, ae;
      };
    }, p.values = re, ie.prototype = {
      constructor: ie,
      reset: function (se) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = h, this.done = !1, this.delegate = null, this.method = "next", this.arg = h, this.tryEntries.forEach(te), !se) for (var oe in this) oe.charAt(0) === "t" && g.call(this, oe) && !isNaN(+oe.slice(1)) && (this[oe] = h);
      },
      stop: function () {
        this.done = !0;
        var se = this.tryEntries[0].completion;
        if (se.type === "throw") throw se.arg;
        return this.rval;
      },
      dispatchException: function (se) {
        if (this.done) throw se;
        var oe = this;
        function le(me, fe) {
          return de.type = "throw", de.arg = se, oe.next = me, fe && (oe.method = "next", oe.arg = h), !!fe;
        }
        for (var ce = this.tryEntries.length - 1; ce >= 0; --ce) {
          var ae = this.tryEntries[ce],
            de = ae.completion;
          if (ae.tryLoc === "root") return le("end");
          if (ae.tryLoc <= this.prev) {
            var ue = g.call(ae, "catchLoc"),
              pe = g.call(ae, "finallyLoc");
            if (ue && pe) {
              if (this.prev < ae.catchLoc) return le(ae.catchLoc, !0);
              if (this.prev < ae.finallyLoc) return le(ae.finallyLoc);
            } else if (ue) {
              if (this.prev < ae.catchLoc) return le(ae.catchLoc, !0);
            } else {
              if (!pe) throw Error("try statement without catch or finally");
              if (this.prev < ae.finallyLoc) return le(ae.finallyLoc);
            }
          }
        }
      },
      abrupt: function (se, oe) {
        for (var le = this.tryEntries.length - 1; le >= 0; --le) {
          var ce = this.tryEntries[le];
          if (ce.tryLoc <= this.prev && g.call(ce, "finallyLoc") && this.prev < ce.finallyLoc) {
            var ae = ce;
            break;
          }
        }
        ae && (se === "break" || se === "continue") && ae.tryLoc <= oe && oe <= ae.finallyLoc && (ae = null);
        var de = ae ? ae.completion : {};
        return de.type = se, de.arg = oe, ae ? (this.method = "next", this.next = ae.finallyLoc, O) : this.complete(de);
      },
      complete: function (se, oe) {
        if (se.type === "throw") throw se.arg;
        return se.type === "break" || se.type === "continue" ? this.next = se.arg : se.type === "return" ? (this.rval = this.arg = se.arg, this.method = "return", this.next = "end") : se.type === "normal" && oe && (this.next = oe), O;
      },
      finish: function (se) {
        for (var oe = this.tryEntries.length - 1; oe >= 0; --oe) {
          var le = this.tryEntries[oe];
          if (le.finallyLoc === se) return this.complete(le.completion, le.afterLoc), te(le), O;
        }
      },
      catch: function (se) {
        for (var oe = this.tryEntries.length - 1; oe >= 0; --oe) {
          var le = this.tryEntries[oe];
          if (le.tryLoc === se) {
            var ce = le.completion;
            if (ce.type === "throw") {
              var ae = ce.arg;
              te(le);
            }
            return ae;
          }
        }
        throw Error("illegal catch attempt");
      },
      delegateYield: function (se, oe, le) {
        return this.delegate = {
          iterator: re(se),
          resultName: oe,
          nextLoc: le
        }, this.method === "next" && (this.arg = h), O;
      }
    }, p;
  }
  function s(h, p, f, g, _, b, y) {
    try {
      var S = h[b](y),
        k = S.value;
    } catch (w) {
      return void f(w);
    }
    S.done ? p(k) : Promise.resolve(k).then(g, _);
  }
  function o(h) {
    return function () {
      var p = this,
        f = arguments;
      return new Promise(function (g, _) {
        var b = h.apply(p, f);
        function y(k) {
          s(b, g, _, y, S, "next", k);
        }
        function S(k) {
          s(b, g, _, y, S, "throw", k);
        }
        y(void 0);
      });
    };
  }
  function a(h, p) {
    if (!(h instanceof p)) throw new TypeError("Cannot call a class as a function");
  }
  function l(h, p) {
    for (var f = 0; f < p.length; f++) {
      var g = p[f];
      g.enumerable = g.enumerable || !1, g.configurable = !0, "value" in g && (g.writable = !0), Object.defineProperty(h, u(g.key), g);
    }
  }
  function c(h, p, f) {
    return p && l(h.prototype, p), f && l(h, f), Object.defineProperty(h, "prototype", {
      writable: !1
    }), h;
  }
  function u(h) {
    var p = d(h, "string");
    return i(p) == "symbol" ? p : p + "";
  }
  function d(h, p) {
    if (i(h) != "object" || !h) return h;
    var f = h[Symbol.toPrimitive];
    if (f !== void 0) {
      var g = f.call(h, p);
      if (i(g) != "object") return g;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(h);
  }
  return uBn.RSACipher = (function () {
    function h() {
      a(this, h), this._keyLength = 0, this._keyBytes = 0, this._n = null, this._e = null, this._d = null, this._nBigInt = null, this._eBigInt = null, this._dBigInt = null, this._extractable = !1;
    }
    return c(h, [{
      key: "algorithm",
      get: function () {
        return {
          name: "RSA-PKCS1-v1_5"
        };
      }
    }, {
      key: "_base64urlDecode",
      value: function (p) {
        return p = p.replace(/-/g, "+").replace(/_/g, "/"), p = p.padEnd(Math.ceil(p.length / 4) * 4, "="), t.default.decode(p);
      }
    }, {
      key: "_padArray",
      value: function (p, f) {
        var g = new Uint8Array(f);
        return g.set(p, f - p.length), g;
      }
    }, {
      key: "_generateKey",
      value: (function () {
        var p = o(r().mark(function g(_, b) {
          var y, S;
          return r().wrap(function (k) {
            for (;;) switch (k.prev = k.next) {
              case 0:
                return this._keyLength = _.modulusLength, this._keyBytes = Math.ceil(this._keyLength / 8), k.next = 4, window.crypto.subtle.generateKey({
                  name: "RSA-OAEP",
                  modulusLength: _.modulusLength,
                  publicExponent: _.publicExponent,
                  hash: {
                    name: "SHA-256"
                  }
                }, !0, ["encrypt", "decrypt"]);
              case 4:
                return y = k.sent, k.next = 7, window.crypto.subtle.exportKey("jwk", y.privateKey);
              case 7:
                S = k.sent, this._n = this._padArray(this._base64urlDecode(S.n), this._keyBytes), this._nBigInt = (0, e.u8ArrayToBigInt)(this._n), this._e = this._padArray(this._base64urlDecode(S.e), this._keyBytes), this._eBigInt = (0, e.u8ArrayToBigInt)(this._e), this._d = this._padArray(this._base64urlDecode(S.d), this._keyBytes), this._dBigInt = (0, e.u8ArrayToBigInt)(this._d), this._extractable = b;
              case 15:
              case "end":
                return k.stop();
            }
          }, g, this);
        }));
        function f(g, _) {
          return p.apply(this, arguments);
        }
        return f;
      })()
    }, {
      key: "_importKey",
      value: (function () {
        var p = o(r().mark(function g(_, b) {
          var y, S;
          return r().wrap(function (k) {
            for (;;) switch (k.prev = k.next) {
              case 0:
                if (y = _.n, S = _.e, y.length === S.length) {
                  k.next = 4;
                  break;
                }
                throw new Error("the sizes of modulus and public exponent do not match");
              case 4:
                this._keyBytes = y.length, this._keyLength = this._keyBytes * 8, this._n = new Uint8Array(this._keyBytes), this._e = new Uint8Array(this._keyBytes), this._n.set(y), this._e.set(S), this._nBigInt = (0, e.u8ArrayToBigInt)(this._n), this._eBigInt = (0, e.u8ArrayToBigInt)(this._e), this._extractable = b;
              case 13:
              case "end":
                return k.stop();
            }
          }, g, this);
        }));
        function f(g, _) {
          return p.apply(this, arguments);
        }
        return f;
      })()
    }, {
      key: "encrypt",
      value: (function () {
        var p = o(r().mark(function g(_, b) {
          var y, S, k, w, T;
          return r().wrap(function (I) {
            for (;;) switch (I.prev = I.next) {
              case 0:
                if (!(b.length > this._keyBytes - 11)) {
                  I.next = 2;
                  break;
                }
                return I.abrupt("return", null);
              case 2:
                for (y = new Uint8Array(this._keyBytes - b.length - 3), window.crypto.getRandomValues(y), S = 0; S < y.length; S++) y[S] = Math.floor(y[S] * 254 / 255 + 1);
                return k = new Uint8Array(this._keyBytes), k[1] = 2, k.set(y, 2), k.set(b, y.length + 3), w = (0, e.u8ArrayToBigInt)(k), T = (0, e.modPow)(w, this._eBigInt, this._nBigInt), I.abrupt("return", (0, e.bigIntToU8Array)(T, this._keyBytes));
              case 12:
              case "end":
                return I.stop();
            }
          }, g, this);
        }));
        function f(g, _) {
          return p.apply(this, arguments);
        }
        return f;
      })()
    }, {
      key: "decrypt",
      value: (function () {
        var p = o(r().mark(function g(_, b) {
          var y, S, k, w;
          return r().wrap(function (T) {
            for (;;) switch (T.prev = T.next) {
              case 0:
                if (b.length === this._keyBytes) {
                  T.next = 2;
                  break;
                }
                return T.abrupt("return", null);
              case 2:
                if (y = (0, e.u8ArrayToBigInt)(b), S = (0, e.modPow)(y, this._dBigInt, this._nBigInt), k = (0, e.bigIntToU8Array)(S, this._keyBytes), !(k[0] !== 0 || k[1] !== 2)) {
                  T.next = 7;
                  break;
                }
                return T.abrupt("return", null);
              case 7:
                w = 2;
              case 8:
                if (!(w < k.length)) {
                  T.next = 14;
                  break;
                }
                if (k[w] !== 0) {
                  T.next = 11;
                  break;
                }
                return T.abrupt("break", 14);
              case 11:
                w++, T.next = 8;
                break;
              case 14:
                if (w !== k.length) {
                  T.next = 16;
                  break;
                }
                return T.abrupt("return", null);
              case 16:
                return T.abrupt("return", k.slice(w + 1, k.length));
              case 17:
              case "end":
                return T.stop();
            }
          }, g, this);
        }));
        function f(g, _) {
          return p.apply(this, arguments);
        }
        return f;
      })()
    }, {
      key: "exportKey",
      value: (function () {
        var p = o(r().mark(function g() {
          return r().wrap(function (_) {
            for (;;) switch (_.prev = _.next) {
              case 0:
                if (this._extractable) {
                  _.next = 2;
                  break;
                }
                throw new Error("key is not extractable");
              case 2:
                return _.abrupt("return", {
                  n: this._n,
                  e: this._e,
                  d: this._d
                });
              case 3:
              case "end":
                return _.stop();
            }
          }, g, this);
        }));
        function f() {
          return p.apply(this, arguments);
        }
        return f;
      })()
    }], [{
      key: "generateKey",
      value: (function () {
        var p = o(r().mark(function g(_, b, y) {
          var S;
          return r().wrap(function (k) {
            for (;;) switch (k.prev = k.next) {
              case 0:
                return S = new h(), k.next = 3, S._generateKey(_, b);
              case 3:
                return k.abrupt("return", {
                  privateKey: S
                });
              case 4:
              case "end":
                return k.stop();
            }
          }, g);
        }));
        function f(g, _, b) {
          return p.apply(this, arguments);
        }
        return f;
      })()
    }, {
      key: "importKey",
      value: (function () {
        var p = o(r().mark(function g(_, b, y, S) {
          var k;
          return r().wrap(function (w) {
            for (;;) switch (w.prev = w.next) {
              case 0:
                if (!(S.length !== 1 || S[0] !== "encrypt")) {
                  w.next = 2;
                  break;
                }
                throw new Error("only support importing RSA public key");
              case 2:
                return k = new h(), w.next = 5, k._importKey(_, y);
              case 5:
                return w.abrupt("return", k);
              case 6:
              case "end":
                return w.stop();
            }
          }, g);
        }));
        function f(g, _, b, y) {
          return p.apply(this, arguments);
        }
        return f;
      })()
    }]);
  })(), uBn;
}
function HoT() {
  if (JP_) return dBn;
  JP_ = 1, Object.defineProperty(dBn, "__esModule", {
    value: !0
  }), dBn.DHCipher = void 0;
  var t = pP_();
  function e(l) {
    "@babel/helpers - typeof";

    return e = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (c) {
      return typeof c;
    } : function (c) {
      return c && typeof Symbol == "function" && c.constructor === Symbol && c !== Symbol.prototype ? "symbol" : typeof c;
    }, e(l);
  }
  function n(l, c) {
    if (!(l instanceof c)) throw new TypeError("Cannot call a class as a function");
  }
  function i(l, c) {
    for (var u = 0; u < c.length; u++) {
      var d = c[u];
      d.enumerable = d.enumerable || !1, d.configurable = !0, "value" in d && (d.writable = !0), Object.defineProperty(l, s(d.key), d);
    }
  }
  function r(l, c, u) {
    return c && i(l.prototype, c), u && i(l, u), Object.defineProperty(l, "prototype", {
      writable: !1
    }), l;
  }
  function s(l) {
    var c = o(l, "string");
    return e(c) == "symbol" ? c : c + "";
  }
  function o(l, c) {
    if (e(l) != "object" || !l) return l;
    var u = l[Symbol.toPrimitive];
    if (u !== void 0) {
      var d = u.call(l, c);
      if (e(d) != "object") return d;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(l);
  }
  var a = (function () {
    function l(c) {
      n(this, l), this._key = c;
    }
    return r(l, [{
      key: "algorithm",
      get: function () {
        return {
          name: "DH"
        };
      }
    }, {
      key: "exportKey",
      value: function () {
        return this._key;
      }
    }]);
  })();
  return dBn.DHCipher = (function () {
    function l() {
      n(this, l), this._g = null, this._p = null, this._gBigInt = null, this._pBigInt = null, this._privateKey = null;
    }
    return r(l, [{
      key: "algorithm",
      get: function () {
        return {
          name: "DH"
        };
      }
    }, {
      key: "_generateKey",
      value: function (c) {
        var u = c.g,
          d = c.p;
        this._keyBytes = d.length, this._gBigInt = (0, t.u8ArrayToBigInt)(u), this._pBigInt = (0, t.u8ArrayToBigInt)(d), this._privateKey = window.crypto.getRandomValues(new Uint8Array(this._keyBytes)), this._privateKeyBigInt = (0, t.u8ArrayToBigInt)(this._privateKey), this._publicKey = (0, t.bigIntToU8Array)((0, t.modPow)(this._gBigInt, this._privateKeyBigInt, this._pBigInt), this._keyBytes);
      }
    }, {
      key: "deriveBits",
      value: function (c, u) {
        var d = Math.ceil(u / 8),
          h = new Uint8Array(c.public),
          p = d > this._keyBytes ? d : this._keyBytes,
          f = (0, t.modPow)((0, t.u8ArrayToBigInt)(h), this._privateKeyBigInt, this._pBigInt);
        return (0, t.bigIntToU8Array)(f, p).slice(0, p);
      }
    }], [{
      key: "generateKey",
      value: function (c, u) {
        var d = new l();
        return d._generateKey(c), {
          privateKey: d,
          publicKey: new a(d._publicKey)
        };
      }
    }]);
  })(), dBn;
}