function UoT() {
  if (YP_) return HMt;
  YP_ = 1, Object.defineProperty(HMt, "__esModule", {
    value: !0
  }), HMt.AESECBCipher = HMt.AESEAXCipher = void 0;
  function t(c) {
    "@babel/helpers - typeof";

    return t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (u) {
      return typeof u;
    } : function (u) {
      return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
    }, t(c);
  }
  function e() {
    e = function () {
      return u;
    };
    var c,
      u = {},
      d = Object.prototype,
      h = d.hasOwnProperty,
      p = Object.defineProperty || function (te, ie, re) {
        te[ie] = re.value;
      },
      f = typeof Symbol == "function" ? Symbol : {},
      g = f.iterator || "@@iterator",
      _ = f.asyncIterator || "@@asyncIterator",
      b = f.toStringTag || "@@toStringTag";
    function y(te, ie, re) {
      return Object.defineProperty(te, ie, {
        value: re,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }), te[ie];
    }
    try {
      y({}, "");
    } catch {
      y = function (te, ie, re) {
        return te[ie] = re;
      };
    }
    function S(te, ie, re, se) {
      var oe = ie && ie.prototype instanceof M ? ie : M,
        le = Object.create(oe.prototype),
        ce = new X(se || []);
      return p(le, "_invoke", {
        value: K(te, re, ce)
      }), le;
    }
    function k(te, ie, re) {
      try {
        return {
          type: "normal",
          arg: te.call(ie, re)
        };
      } catch (se) {
        return {
          type: "throw",
          arg: se
        };
      }
    }
    u.wrap = S;
    var w = "suspendedStart",
      T = "suspendedYield",
      I = "executing",
      A = "completed",
      P = {};
    function M() {}
    function N() {}
    function O() {}
    var U = {};
    y(U, g, function () {
      return this;
    });
    var j = Object.getPrototypeOf,
      $ = j && j(j(ee([])));
    $ && $ !== d && h.call($, g) && (U = $);
    var H = O.prototype = M.prototype = Object.create(U);
    function W(te) {
      ["next", "throw", "return"].forEach(function (ie) {
        y(te, ie, function (re) {
          return this._invoke(ie, re);
        });
      });
    }
    function z(te, ie) {
      function re(oe, le, ce, ae) {
        var de = k(te[oe], te, le);
        if (de.type !== "throw") {
          var ue = de.arg,
            pe = ue.value;
          return pe && t(pe) == "object" && h.call(pe, "__await") ? ie.resolve(pe.__await).then(function (me) {
            re("next", me, ce, ae);
          }, function (me) {
            re("throw", me, ce, ae);
          }) : ie.resolve(pe).then(function (me) {
            ue.value = me, ce(ue);
          }, function (me) {
            return re("throw", me, ce, ae);
          });
        }
        ae(de.arg);
      }
      var se;
      p(this, "_invoke", {
        value: function (oe, le) {
          function ce() {
            return new ie(function (ae, de) {
              re(oe, le, ae, de);
            });
          }
          return se = se ? se.then(ce, ce) : ce();
        }
      });
    }
    function K(te, ie, re) {
      var se = w;
      return function (oe, le) {
        if (se === I) throw Error("Generator is already running");
        if (se === A) {
          if (oe === "throw") throw le;
          return {
            value: c,
            done: !0
          };
        }
        for (re.method = oe, re.arg = le;;) {
          var ce = re.delegate;
          if (ce) {
            var ae = G(ce, re);
            if (ae) {
              if (ae === P) continue;
              return ae;
            }
          }
          if (re.method === "next") re.sent = re._sent = re.arg;else if (re.method === "throw") {
            if (se === w) throw se = A, re.arg;
            re.dispatchException(re.arg);
          } else re.method === "return" && re.abrupt("return", re.arg);
          se = I;
          var de = k(te, ie, re);
          if (de.type === "normal") {
            if (se = re.done ? A : T, de.arg === P) continue;
            return {
              value: de.arg,
              done: re.done
            };
          }
          de.type === "throw" && (se = A, re.method = "throw", re.arg = de.arg);
        }
      };
    }
    function G(te, ie) {
      var re = ie.method,
        se = te.iterator[re];
      if (se === c) return ie.delegate = null, re === "throw" && te.iterator.return && (ie.method = "return", ie.arg = c, G(te, ie), ie.method === "throw") || re !== "return" && (ie.method = "throw", ie.arg = new TypeError("The iterator does not provide a '" + re + "' method")), P;
      var oe = k(se, te.iterator, ie.arg);
      if (oe.type === "throw") return ie.method = "throw", ie.arg = oe.arg, ie.delegate = null, P;
      var le = oe.arg;
      return le ? le.done ? (ie[te.resultName] = le.value, ie.next = te.nextLoc, ie.method !== "return" && (ie.method = "next", ie.arg = c), ie.delegate = null, P) : le : (ie.method = "throw", ie.arg = new TypeError("iterator result is not an object"), ie.delegate = null, P);
    }
    function Y(te) {
      var ie = {
        tryLoc: te[0]
      };
      1 in te && (ie.catchLoc = te[1]), 2 in te && (ie.finallyLoc = te[2], ie.afterLoc = te[3]), this.tryEntries.push(ie);
    }
    function Q(te) {
      var ie = te.completion || {};
      ie.type = "normal", delete ie.arg, te.completion = ie;
    }
    function X(te) {
      this.tryEntries = [{
        tryLoc: "root"
      }], te.forEach(Y, this), this.reset(!0);
    }
    function ee(te) {
      if (te || te === "") {
        var ie = te[g];
        if (ie) return ie.call(te);
        if (typeof te.next == "function") return te;
        if (!isNaN(te.length)) {
          var re = -1,
            se = function oe() {
              for (; ++re < te.length;) if (h.call(te, re)) return oe.value = te[re], oe.done = !1, oe;
              return oe.value = c, oe.done = !0, oe;
            };
          return se.next = se;
        }
      }
      throw new TypeError(t(te) + " is not iterable");
    }
    return N.prototype = O, p(H, "constructor", {
      value: O,
      configurable: !0
    }), p(O, "constructor", {
      value: N,
      configurable: !0
    }), N.displayName = y(O, b, "GeneratorFunction"), u.isGeneratorFunction = function (te) {
      var ie = typeof te == "function" && te.constructor;
      return !!ie && (ie === N || (ie.displayName || ie.name) === "GeneratorFunction");
    }, u.mark = function (te) {
      return Object.setPrototypeOf ? Object.setPrototypeOf(te, O) : (te.__proto__ = O, y(te, b, "GeneratorFunction")), te.prototype = Object.create(H), te;
    }, u.awrap = function (te) {
      return {
        __await: te
      };
    }, W(z.prototype), y(z.prototype, _, function () {
      return this;
    }), u.AsyncIterator = z, u.async = function (te, ie, re, se, oe) {
      oe === void 0 && (oe = Promise);
      var le = new z(S(te, ie, re, se), oe);
      return u.isGeneratorFunction(ie) ? le : le.next().then(function (ce) {
        return ce.done ? ce.value : le.next();
      });
    }, W(H), y(H, b, "Generator"), y(H, g, function () {
      return this;
    }), y(H, "toString", function () {
      return "[object Generator]";
    }), u.keys = function (te) {
      var ie = Object(te),
        re = [];
      for (var se in ie) re.push(se);
      return re.reverse(), function oe() {
        for (; re.length;) {
          var le = re.pop();
          if (le in ie) return oe.value = le, oe.done = !1, oe;
        }
        return oe.done = !0, oe;
      };
    }, u.values = ee, X.prototype = {
      constructor: X,
      reset: function (te) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = c, this.done = !1, this.delegate = null, this.method = "next", this.arg = c, this.tryEntries.forEach(Q), !te) for (var ie in this) ie.charAt(0) === "t" && h.call(this, ie) && !isNaN(+ie.slice(1)) && (this[ie] = c);
      },
      stop: function () {
        this.done = !0;
        var te = this.tryEntries[0].completion;
        if (te.type === "throw") throw te.arg;
        return this.rval;
      },
      dispatchException: function (te) {
        if (this.done) throw te;
        var ie = this;
        function re(de, ue) {
          return le.type = "throw", le.arg = te, ie.next = de, ue && (ie.method = "next", ie.arg = c), !!ue;
        }
        for (var se = this.tryEntries.length - 1; se >= 0; --se) {
          var oe = this.tryEntries[se],
            le = oe.completion;
          if (oe.tryLoc === "root") return re("end");
          if (oe.tryLoc <= this.prev) {
            var ce = h.call(oe, "catchLoc"),
              ae = h.call(oe, "finallyLoc");
            if (ce && ae) {
              if (this.prev < oe.catchLoc) return re(oe.catchLoc, !0);
              if (this.prev < oe.finallyLoc) return re(oe.finallyLoc);
            } else if (ce) {
              if (this.prev < oe.catchLoc) return re(oe.catchLoc, !0);
            } else {
              if (!ae) throw Error("try statement without catch or finally");
              if (this.prev < oe.finallyLoc) return re(oe.finallyLoc);
            }
          }
        }
      },
      abrupt: function (te, ie) {
        for (var re = this.tryEntries.length - 1; re >= 0; --re) {
          var se = this.tryEntries[re];
          if (se.tryLoc <= this.prev && h.call(se, "finallyLoc") && this.prev < se.finallyLoc) {
            var oe = se;
            break;
          }
        }
        oe && (te === "break" || te === "continue") && oe.tryLoc <= ie && ie <= oe.finallyLoc && (oe = null);
        var le = oe ? oe.completion : {};
        return le.type = te, le.arg = ie, oe ? (this.method = "next", this.next = oe.finallyLoc, P) : this.complete(le);
      },
      complete: function (te, ie) {
        if (te.type === "throw") throw te.arg;
        return te.type === "break" || te.type === "continue" ? this.next = te.arg : te.type === "return" ? (this.rval = this.arg = te.arg, this.method = "return", this.next = "end") : te.type === "normal" && ie && (this.next = ie), P;
      },
      finish: function (te) {
        for (var ie = this.tryEntries.length - 1; ie >= 0; --ie) {
          var re = this.tryEntries[ie];
          if (re.finallyLoc === te) return this.complete(re.completion, re.afterLoc), Q(re), P;
        }
      },
      catch: function (te) {
        for (var ie = this.tryEntries.length - 1; ie >= 0; --ie) {
          var re = this.tryEntries[ie];
          if (re.tryLoc === te) {
            var se = re.completion;
            if (se.type === "throw") {
              var oe = se.arg;
              Q(re);
            }
            return oe;
          }
        }
        throw Error("illegal catch attempt");
      },
      delegateYield: function (te, ie, re) {
        return this.delegate = {
          iterator: ee(te),
          resultName: ie,
          nextLoc: re
        }, this.method === "next" && (this.arg = c), P;
      }
    }, u;
  }
  function n(c, u, d, h, p, f, g) {
    try {
      var _ = c[f](g),
        b = _.value;
    } catch (y) {
      return void d(y);
    }
    _.done ? u(b) : Promise.resolve(b).then(h, p);
  }
  function i(c) {
    return function () {
      var u = this,
        d = arguments;
      return new Promise(function (h, p) {
        var f = c.apply(u, d);
        function g(b) {
          n(f, h, p, g, _, "next", b);
        }
        function _(b) {
          n(f, h, p, g, _, "throw", b);
        }
        g(void 0);
      });
    };
  }
  function r(c, u) {
    if (!(c instanceof u)) throw new TypeError("Cannot call a class as a function");
  }
  function s(c, u) {
    for (var d = 0; d < u.length; d++) {
      var h = u[d];
      h.enumerable = h.enumerable || !1, h.configurable = !0, "value" in h && (h.writable = !0), Object.defineProperty(c, a(h.key), h);
    }
  }
  function o(c, u, d) {
    return u && s(c.prototype, u), d && s(c, d), Object.defineProperty(c, "prototype", {
      writable: !1
    }), c;
  }
  function a(c) {
    var u = l(c, "string");
    return t(u) == "symbol" ? u : u + "";
  }
  function l(c, u) {
    if (t(c) != "object" || !c) return c;
    var d = c[Symbol.toPrimitive];
    if (d !== void 0) {
      var h = d.call(c, u);
      if (t(h) != "object") return h;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(c);
  }
  return HMt.AESECBCipher = (function () {
    function c() {
      r(this, c), this._key = null;
    }
    return o(c, [{
      key: "algorithm",
      get: function () {
        return {
          name: "AES-ECB"
        };
      }
    }, {
      key: "_importKey",
      value: (function () {
        var u = i(e().mark(function h(p, f, g) {
          return e().wrap(function (_) {
            for (;;) switch (_.prev = _.next) {
              case 0:
                return _.next = 2, window.crypto.subtle.importKey("raw", p, {
                  name: "AES-CBC"
                }, f, g);
              case 2:
                this._key = _.sent;
              case 3:
              case "end":
                return _.stop();
            }
          }, h, this);
        }));
        function d(h, p, f) {
          return u.apply(this, arguments);
        }
        return d;
      })()
    }, {
      key: "encrypt",
      value: (function () {
        var u = i(e().mark(function h(p, f) {
          var g, _, b, y;
          return e().wrap(function (S) {
            for (;;) switch (S.prev = S.next) {
              case 0:
                if (g = new Uint8Array(f), !(g.length % 16 !== 0 || this._key === null)) {
                  S.next = 3;
                  break;
                }
                return S.abrupt("return", null);
              case 3:
                _ = g.length / 16, b = 0;
              case 5:
                if (!(b < _)) {
                  S.next = 15;
                  break;
                }
                return S.t0 = Uint8Array, S.next = 9, window.crypto.subtle.encrypt({
                  name: "AES-CBC",
                  iv: new Uint8Array(16)
                }, this._key, g.slice(b * 16, b * 16 + 16));
              case 9:
                S.t1 = S.sent, y = new S.t0(S.t1).slice(0, 16), g.set(y, b * 16);
              case 12:
                b++, S.next = 5;
                break;
              case 15:
                return S.abrupt("return", g);
              case 16:
              case "end":
                return S.stop();
            }
          }, h, this);
        }));
        function d(h, p) {
          return u.apply(this, arguments);
        }
        return d;
      })()
    }], [{
      key: "importKey",
      value: (function () {
        var u = i(e().mark(function h(p, f, g, _) {
          var b;
          return e().wrap(function (y) {
            for (;;) switch (y.prev = y.next) {
              case 0:
                return b = new c(), y.next = 3, b._importKey(p, g, _);
              case 3:
                return y.abrupt("return", b);
              case 4:
              case "end":
                return y.stop();
            }
          }, h);
        }));
        function d(h, p, f, g) {
          return u.apply(this, arguments);
        }
        return d;
      })()
    }]);
  })(), HMt.AESEAXCipher = (function () {
    function c() {
      r(this, c), this._rawKey = null, this._ctrKey = null, this._cbcKey = null, this._zeroBlock = new Uint8Array(16), this._prefixBlock0 = this._zeroBlock, this._prefixBlock1 = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1]), this._prefixBlock2 = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2]);
    }
    return o(c, [{
      key: "algorithm",
      get: function () {
        return {
          name: "AES-EAX"
        };
      }
    }, {
      key: "_encryptBlock",
      value: (function () {
        var u = i(e().mark(function h(p) {
          var f;
          return e().wrap(function (g) {
            for (;;) switch (g.prev = g.next) {
              case 0:
                return g.next = 2, window.crypto.subtle.encrypt({
                  name: "AES-CBC",
                  iv: this._zeroBlock
                }, this._cbcKey, p);
              case 2:
                return f = g.sent, g.abrupt("return", new Uint8Array(f).slice(0, 16));
              case 4:
              case "end":
                return g.stop();
            }
          }, h, this);
        }));
        function d(h) {
          return u.apply(this, arguments);
        }
        return d;
      })()
    }, {
      key: "_initCMAC",
      value: (function () {
        var u = i(e().mark(function h() {
          var p, f, g, _, b;
          return e().wrap(function (y) {
            for (;;) switch (y.prev = y.next) {
              case 0:
                return y.next = 2, this._encryptBlock(this._zeroBlock);
              case 2:
                for (p = y.sent, f = new Uint8Array(16), g = p[0] >>> 6, _ = 0; _ < 15; _++) f[_] = p[_ + 1] >> 6 | p[_] << 2, p[_] = p[_ + 1] >> 7 | p[_] << 1;
                b = [0, 135, 14, 137], f[14] ^= g >>> 1, f[15] = p[15] << 2 ^ b[g], p[15] = p[15] << 1 ^ b[g >> 1], this._k1 = p, this._k2 = f;
              case 12:
              case "end":
                return y.stop();
            }
          }, h, this);
        }));
        function d() {
          return u.apply(this, arguments);
        }
        return d;
      })()
    }, {
      key: "_encryptCTR",
      value: (function () {
        var u = i(e().mark(function h(p, f) {
          var g;
          return e().wrap(function (_) {
            for (;;) switch (_.prev = _.next) {
              case 0:
                return _.next = 2, window.crypto.subtle.encrypt({
                  name: "AES-CTR",
                  counter: f,
                  length: 128
                }, this._ctrKey, p);
              case 2:
                return g = _.sent, _.abrupt("return", new Uint8Array(g));
              case 4:
              case "end":
                return _.stop();
            }
          }, h, this);
        }));
        function d(h, p) {
          return u.apply(this, arguments);
        }
        return d;
      })()
    }, {
      key: "_decryptCTR",
      value: (function () {
        var u = i(e().mark(function h(p, f) {
          var g;
          return e().wrap(function (_) {
            for (;;) switch (_.prev = _.next) {
              case 0:
                return _.next = 2, window.crypto.subtle.decrypt({
                  name: "AES-CTR",
                  counter: f,
                  length: 128
                }, this._ctrKey, p);
              case 2:
                return g = _.sent, _.abrupt("return", new Uint8Array(g));
              case 4:
              case "end":
                return _.stop();
            }
          }, h, this);
        }));
        function d(h, p) {
          return u.apply(this, arguments);
        }
        return d;
      })()
    }, {
      key: "_computeCMAC",
      value: (function () {
        var u = i(e().mark(function h(p, f) {
          var g, _, b, y, S, k, w, T;
          return e().wrap(function (I) {
            for (;;) switch (I.prev = I.next) {
              case 0:
                if (f.length === 16) {
                  I.next = 2;
                  break;
                }
                return I.abrupt("return", null);
              case 2:
                if (g = Math.floor(p.length / 16), _ = Math.ceil(p.length / 16), b = p.length - g * 16, y = new Uint8Array((_ + 1) * 16), y.set(f), y.set(p, 16), b === 0) for (S = 0; S < 16; S++) y[g * 16 + S] ^= this._k1[S];else for (y[(g + 1) * 16 + b] = 128, k = 0; k < 16; k++) y[(g + 1) * 16 + k] ^= this._k2[k];
                return I.next = 11, window.crypto.subtle.encrypt({
                  name: "AES-CBC",
                  iv: this._zeroBlock
                }, this._cbcKey, y);
              case 11:
                return w = I.sent, w = new Uint8Array(w), T = w.slice(w.length - 32, w.length - 16), I.abrupt("return", T);
              case 15:
              case "end":
                return I.stop();
            }
          }, h, this);
        }));
        function d(h, p) {
          return u.apply(this, arguments);
        }
        return d;
      })()
    }, {
      key: "_importKey",
      value: (function () {
        var u = i(e().mark(function h(p) {
          return e().wrap(function (f) {
            for (;;) switch (f.prev = f.next) {
              case 0:
                return this._rawKey = p, f.next = 3, window.crypto.subtle.importKey("raw", p, {
                  name: "AES-CTR"
                }, !1, ["encrypt", "decrypt"]);
              case 3:
                return this._ctrKey = f.sent, f.next = 6, window.crypto.subtle.importKey("raw", p, {
                  name: "AES-CBC"
                }, !1, ["encrypt"]);
              case 6:
                return this._cbcKey = f.sent, f.next = 9, this._initCMAC();
              case 9:
              case "end":
                return f.stop();
            }
          }, h, this);
        }));
        function d(h) {
          return u.apply(this, arguments);
        }
        return d;
      })()
    }, {
      key: "encrypt",
      value: (function () {
        var u = i(e().mark(function h(p, f) {
          var g, _, b, y, S, k, w, T;
          return e().wrap(function (I) {
            for (;;) switch (I.prev = I.next) {
              case 0:
                return g = p.additionalData, _ = p.iv, I.next = 4, this._computeCMAC(_, this._prefixBlock0);
              case 4:
                return b = I.sent, I.next = 7, this._encryptCTR(f, b);
              case 7:
                return y = I.sent, I.next = 10, this._computeCMAC(g, this._prefixBlock1);
              case 10:
                return S = I.sent, I.next = 13, this._computeCMAC(y, this._prefixBlock2);
              case 13:
                for (k = I.sent, w = 0; w < 16; w++) k[w] ^= b[w] ^ S[w];
                return T = new Uint8Array(16 + y.length), T.set(y), T.set(k, y.length), I.abrupt("return", T);
              case 19:
              case "end":
                return I.stop();
            }
          }, h, this);
        }));
        function d(h, p) {
          return u.apply(this, arguments);
        }
        return d;
      })()
    }, {
      key: "decrypt",
      value: (function () {
        var u = i(e().mark(function h(p, f) {
          var g, _, b, y, S, k, w, T, I, A;
          return e().wrap(function (P) {
            for (;;) switch (P.prev = P.next) {
              case 0:
                return g = f.slice(0, f.length - 16), _ = p.additionalData, b = p.iv, y = f.slice(f.length - 16), P.next = 6, this._computeCMAC(b, this._prefixBlock0);
              case 6:
                return S = P.sent, P.next = 9, this._computeCMAC(_, this._prefixBlock1);
              case 9:
                return k = P.sent, P.next = 12, this._computeCMAC(g, this._prefixBlock2);
              case 12:
                for (w = P.sent, T = 0; T < 16; T++) w[T] ^= S[T] ^ k[T];
                if (w.length === y.length) {
                  P.next = 16;
                  break;
                }
                return P.abrupt("return", null);
              case 16:
                I = 0;
              case 17:
                if (!(I < y.length)) {
                  P.next = 23;
                  break;
                }
                if (w[I] === y[I]) {
                  P.next = 20;
                  break;
                }
                return P.abrupt("return", null);
              case 20:
                I++, P.next = 17;
                break;
              case 23:
                return P.next = 25, this._decryptCTR(g, S);
              case 25:
                return A = P.sent, P.abrupt("return", A);
              case 27:
              case "end":
                return P.stop();
            }
          }, h, this);
        }));
        function d(h, p) {
          return u.apply(this, arguments);
        }
        return d;
      })()
    }], [{
      key: "importKey",
      value: (function () {
        var u = i(e().mark(function h(p, f, g, _) {
          var b;
          return e().wrap(function (y) {
            for (;;) switch (y.prev = y.next) {
              case 0:
                return b = new c(), y.next = 3, b._importKey(p);
              case 3:
                return y.abrupt("return", b);
              case 4:
              case "end":
                return y.stop();
            }
          }, h);
        }));
        function d(h, p, f, g) {
          return u.apply(this, arguments);
        }
        return d;
      })()
    }]);
  })(), HMt;
}
function joT() {
  if (XP_) return WMt;
  XP_ = 1, Object.defineProperty(WMt, "__esModule", {
    value: !0
  }), WMt.DESECBCipher = WMt.DESCBCCipher = void 0;
  function t(A) {
    "@babel/helpers - typeof";

    return t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (P) {
      return typeof P;
    } : function (P) {
      return P && typeof Symbol == "function" && P.constructor === Symbol && P !== Symbol.prototype ? "symbol" : typeof P;
    }, t(A);
  }
  function e(A, P) {
    if (!(A instanceof P)) throw new TypeError("Cannot call a class as a function");
  }
  function n(A, P) {
    for (var M = 0; M < P.length; M++) {
      var N = P[M];
      N.enumerable = N.enumerable || !1, N.configurable = !0, "value" in N && (N.writable = !0), Object.defineProperty(A, r(N.key), N);
    }
  }
  function i(A, P, M) {
    return P && n(A.prototype, P), M && n(A, M), Object.defineProperty(A, "prototype", {
      writable: !1
    }), A;
  }
  function r(A) {
    var P = s(A, "string");
    return t(P) == "symbol" ? P : P + "";
  }
  function s(A, P) {
    if (t(A) != "object" || !A) return A;
    var M = A[Symbol.toPrimitive];
    if (M !== void 0) {
      var N = M.call(A, P);
      if (t(N) != "object") return N;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(A);
  }
  var o = [13, 16, 10, 23, 0, 4, 2, 27, 14, 5, 20, 9, 22, 18, 11, 3, 25, 7, 15, 6, 26, 19, 12, 1, 40, 51, 30, 36, 46, 54, 29, 39, 50, 44, 32, 47, 43, 48, 38, 55, 33, 52, 45, 41, 49, 35, 28, 31],
    a = [1, 2, 4, 6, 8, 10, 12, 14, 15, 17, 19, 21, 23, 25, 27, 28],
    l = 0,
    c,
    u,
    d,
    h,
    p,
    f;
  c = 65536, u = 1 << 24, d = c | u, h = 4, p = 1024, f = h | p;
  var g = [d | p, l | l, c | l, d | f, d | h, c | f, l | h, c | l, l | p, d | p, d | f, l | p, u | f, d | h, u | l, l | h, l | f, u | p, u | p, c | p, c | p, d | l, d | l, u | f, c | h, u | h, u | h, c | h, l | l, l | f, c | f, u | l, c | l, d | f, l | h, d | l, d | p, u | l, u | l, l | p, d | h, c | l, c | p, u | h, l | p, l | h, u | f, c | f, d | f, c | h, d | l, u | f, u | h, l | f, c | f, d | p, l | f, u | p, u | p, l | l, c | h, c | p, l | l, d | h];
  c = 1 << 20, u = 1 << 31, d = c | u, h = 32, p = 32768, f = h | p;
  var _ = [d | f, u | p, l | p, c | f, c | l, l | h, d | h, u | f, u | h, d | f, d | p, u | l, u | p, c | l, l | h, d | h, c | p, c | h, u | f, l | l, u | l, l | p, c | f, d | l, c | h, u | h, l | l, c | p, l | f, d | p, d | l, l | f, l | l, c | f, d | h, c | l, u | f, d | l, d | p, l | p, d | l, u | p, l | h, d | f, c | f, l | h, l | p, u | l, l | f, d | p, c | l, u | h, c | h, u | f, u | h, c | h, c | p, l | l, u | p, l | f, u | l, d | h, d | f, c | p];
  c = 1 << 17, u = 1 << 27, d = c | u, h = 8, p = 512, f = h | p;
  var b = [l | f, d | p, l | l, d | h, u | p, l | l, c | f, u | p, c | h, u | h, u | h, c | l, d | f, c | h, d | l, l | f, u | l, l | h, d | p, l | p, c | p, d | l, d | h, c | f, u | f, c | p, c | l, u | f, l | h, d | f, l | p, u | l, d | p, u | l, c | h, l | f, c | l, d | p, u | p, l | l, l | p, c | h, d | f, u | p, u | h, l | p, l | l, d | h, u | f, c | l, u | l, d | f, l | h, c | f, c | p, u | h, d | l, u | f, l | f, d | l, c | f, l | h, d | h, c | p];
  c = 8192, u = 1 << 23, d = c | u, h = 1, p = 128, f = h | p;
  var y = [d | h, c | f, c | f, l | p, d | p, u | f, u | h, c | h, l | l, d | l, d | l, d | f, l | f, l | l, u | p, u | h, l | h, c | l, u | l, d | h, l | p, u | l, c | h, c | p, u | f, l | h, c | p, u | p, c | l, d | p, d | f, l | f, u | p, u | h, d | l, d | f, l | f, l | l, l | l, d | l, c | p, u | p, u | f, l | h, d | h, c | f, c | f, l | p, d | f, l | f, l | h, c | l, u | h, c | h, d | p, u | f, c | h, c | p, u | l, d | h, l | p, u | l, c | l, d | p];
  c = 1 << 25, u = 1 << 30, d = c | u, h = 256, p = 1 << 19, f = h | p;
  var S = [l | h, c | f, c | p, d | h, l | p, l | h, u | l, c | p, u | f, l | p, c | h, u | f, d | h, d | p, l | f, u | l, c | l, u | p, u | p, l | l, u | h, d | f, d | f, c | h, d | p, u | h, l | l, d | l, c | f, c | l, d | l, l | f, l | p, d | h, l | h, c | l, u | l, c | p, d | h, u | f, c | h, u | l, d | p, c | f, u | f, l | h, c | l, d | p, d | f, l | f, d | l, d | f, c | p, l | l, u | p, d | l, l | f, c | h, u | h, l | p, l | l, u | p, c | f, u | h];
  c = 1 << 22, u = 1 << 29, d = c | u, h = 16, p = 16384, f = h | p;
  var k = [u | h, d | l, l | p, d | f, d | l, l | h, d | f, c | l, u | p, c | f, c | l, u | h, c | h, u | p, u | l, l | f, l | l, c | h, u | f, l | p, c | p, u | f, l | h, d | h, d | h, l | l, c | f, d | p, l | f, c | p, d | p, u | l, u | p, l | h, d | h, c | p, d | f, c | l, l | f, u | h, c | l, u | p, u | l, l | f, u | h, d | f, c | p, d | l, c | f, d | p, l | l, d | h, l | h, l | p, d | l, c | f, l | p, c | h, u | f, l | l, d | p, u | l, c | h, u | f];
  c = 1 << 21, u = 1 << 26, d = c | u, h = 2, p = 2048, f = h | p;
  var w = [c | l, d | h, u | f, l | l, l | p, u | f, c | f, d | p, d | f, c | l, l | l, u | h, l | h, u | l, d | h, l | f, u | p, c | f, c | h, u | p, u | h, d | l, d | p, c | h, d | l, l | p, l | f, d | f, c | p, l | h, u | l, c | p, u | l, c | p, c | l, u | f, u | f, d | h, d | h, l | h, c | h, u | l, u | p, c | l, d | p, l | f, c | f, d | p, l | f, u | h, d | f, d | l, c | p, l | l, l | h, d | f, l | l, c | f, d | l, l | p, u | h, u | p, l | p, c | h];
  c = 1 << 18, u = 1 << 28, d = c | u, h = 64, p = 4096, f = h | p;
  var T = [u | f, l | p, c | l, d | f, u | l, u | f, l | h, u | l, c | h, d | l, d | f, c | p, d | p, c | f, l | p, l | h, d | l, u | h, u | p, l | f, c | p, c | h, d | h, d | p, l | f, l | l, l | l, d | h, u | h, u | p, c | f, c | l, c | f, c | l, d | p, l | p, l | h, d | h, l | p, c | f, u | p, l | h, u | h, d | l, d | h, u | l, c | l, u | f, l | l, d | f, c | h, u | h, d | l, u | p, u | f, l | l, d | f, c | p, c | p, l | f, l | f, c | h, u | l, d | p],
    I = (function () {
      function A(P) {
        e(this, A), this.keys = [];
        for (var M = [], N = [], O = [], U = 0, j = 56; U < 56; ++U, j -= 8) {
          j += j < -5 ? 65 : j < -3 ? 31 : j < -1 ? 63 : j === 27 ? 35 : 0;
          var $ = j & 7;
          M[U] = (P[j >>> 3] & 1 << $) !== 0 ? 1 : 0;
        }
        for (var H = 0; H < 16; ++H) {
          var W = H << 1,
            z = W + 1;
          O[W] = O[z] = 0;
          for (var K = 28; K < 59; K += 28) for (var G = K - 28; G < K; ++G) {
            var Y = G + a[H];
            N[G] = Y < K ? M[Y] : M[Y - 28];
          }
          for (var Q = 0; Q < 24; ++Q) N[o[Q]] !== 0 && (O[W] |= 1 << 23 - Q), N[o[Q + 24]] !== 0 && (O[z] |= 1 << 23 - Q);
        }
        for (var X = 0, ee = 0, te = 0; X < 16; ++X) {
          var ie = O[ee++],
            re = O[ee++];
          this.keys[te] = (ie & 16515072) << 6, this.keys[te] |= (ie & 4032) << 10, this.keys[te] |= (re & 16515072) >>> 10, this.keys[te] |= (re & 4032) >>> 6, ++te, this.keys[te] = (ie & 258048) << 12, this.keys[te] |= (ie & 63) << 16, this.keys[te] |= (re & 258048) >>> 4, this.keys[te] |= re & 63, ++te;
        }
      }
      return i(A, [{
        key: "enc8",
        value: function (P) {
          var M = P.slice(),
            N = 0,
            O,
            U,
            j;
          O = M[N++] << 24 | M[N++] << 16 | M[N++] << 8 | M[N++], U = M[N++] << 24 | M[N++] << 16 | M[N++] << 8 | M[N++], j = (O >>> 4 ^ U) & 252645135, U ^= j, O ^= j << 4, j = (O >>> 16 ^ U) & 65535, U ^= j, O ^= j << 16, j = (U >>> 2 ^ O) & 858993459, O ^= j, U ^= j << 2, j = (U >>> 8 ^ O) & 16711935, O ^= j, U ^= j << 8, U = U << 1 | U >>> 31 & 1, j = (O ^ U) & 2863311530, O ^= j, U ^= j, O = O << 1 | O >>> 31 & 1;
          for (var $ = 0, H = 0; $ < 8; ++$) {
            j = U << 28 | U >>> 4, j ^= this.keys[H++];
            var W = w[j & 63];
            W |= S[j >>> 8 & 63], W |= b[j >>> 16 & 63], W |= g[j >>> 24 & 63], j = U ^ this.keys[H++], W |= T[j & 63], W |= k[j >>> 8 & 63], W |= y[j >>> 16 & 63], W |= _[j >>> 24 & 63], O ^= W, j = O << 28 | O >>> 4, j ^= this.keys[H++], W = w[j & 63], W |= S[j >>> 8 & 63], W |= b[j >>> 16 & 63], W |= g[j >>> 24 & 63], j = O ^ this.keys[H++], W |= T[j & 63], W |= k[j >>> 8 & 63], W |= y[j >>> 16 & 63], W |= _[j >>> 24 & 63], U ^= W;
          }
          for (U = U << 31 | U >>> 1, j = (O ^ U) & 2863311530, O ^= j, U ^= j, O = O << 31 | O >>> 1, j = (O >>> 8 ^ U) & 16711935, U ^= j, O ^= j << 8, j = (O >>> 2 ^ U) & 858993459, U ^= j, O ^= j << 2, j = (U >>> 16 ^ O) & 65535, O ^= j, U ^= j << 16, j = (U >>> 4 ^ O) & 252645135, O ^= j, U ^= j << 4, j = [U, O], N = 0; N < 8; N++) M[N] = (j[N >>> 2] >>> 8 * (3 - N % 4)) % 256, M[N] < 0 && (M[N] += 256);
          return M;
        }
      }]);
    })();
  return WMt.DESECBCipher = (function () {
    function A() {
      e(this, A), this._cipher = null;
    }
    return i(A, [{
      key: "algorithm",
      get: function () {
        return {
          name: "DES-ECB"
        };
      }
    }, {
      key: "_importKey",
      value: function (P, M, N) {
        this._cipher = new I(P);
      }
    }, {
      key: "encrypt",
      value: function (P, M) {
        var N = new Uint8Array(M);
        if (N.length % 8 !== 0 || this._cipher === null) return null;
        for (var O = N.length / 8, U = 0; U < O; U++) N.set(this._cipher.enc8(N.slice(U * 8, U * 8 + 8)), U * 8);
        return N;
      }
    }], [{
      key: "importKey",
      value: function (P, M, N, O) {
        var U = new A();
        return U._importKey(P), U;
      }
    }]);
  })(), WMt.DESCBCCipher = (function () {
    function A() {
      e(this, A), this._cipher = null;
    }
    return i(A, [{
      key: "algorithm",
      get: function () {
        return {
          name: "DES-CBC"
        };
      }
    }, {
      key: "_importKey",
      value: function (P) {
        this._cipher = new I(P);
      }
    }, {
      key: "encrypt",
      value: function (P, M) {
        var N = new Uint8Array(M),
          O = new Uint8Array(P.iv);
        if (N.length % 8 !== 0 || this._cipher === null) return null;
        for (var U = N.length / 8, j = 0; j < U; j++) {
          for (var $ = 0; $ < 8; $++) O[$] ^= M[j * 8 + $];
          O = this._cipher.enc8(O), N.set(O, j * 8);
        }
        return N;
      }
    }], [{
      key: "importKey",
      value: function (P, M, N, O) {
        var U = new A();
        return U._importKey(P), U;
      }
    }]);
  })(), WMt;
}
function pP_() {
  if (QP_) return Xnn;
  QP_ = 1, Object.defineProperty(Xnn, "__esModule", {
    value: !0
  }), Xnn.bigIntToU8Array = e, Xnn.modPow = t, Xnn.u8ArrayToBigInt = n;
  function t(i, r, s) {
    var o = 1n;
    for (i = i % s; r > 0n;) (r & 1n) === 1n && (o = o * i % s), r = r >> 1n, i = i * i % s;
    return o;
  }
  function e(i) {
    var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0,
      s = i.toString(16);
    r === 0 && (r = Math.ceil(s.length / 2)), s = s.padStart(r * 2, "0");
    for (var o = s.length / 2, a = new Uint8Array(o), l = 0; l < o; l++) a[l] = parseInt(s.slice(l * 2, l * 2 + 2), 16);
    return a;
  }
  function n(i) {
    for (var r = "0x", s = 0; s < i.length; s++) r += i[s].toString(16).padStart(2, "0");
    return BigInt(r);
  }
  return Xnn;
}