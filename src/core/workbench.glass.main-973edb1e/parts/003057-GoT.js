function GoT() {
  return nM_ || (nM_ = 1, (function (t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = void 0;
    var e = oP_(),
      n = r(lP_()),
      i = r(mP_());
    function r(T) {
      return T && T.__esModule ? T : {
        default: T
      };
    }
    function s(T, I, A) {
      return I = c(I), o(T, l() ? Reflect.construct(I, [], c(T).constructor) : I.apply(T, A));
    }
    function o(T, I) {
      if (I && (h(I) == "object" || typeof I == "function")) return I;
      if (I !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
      return a(T);
    }
    function a(T) {
      if (T === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return T;
    }
    function l() {
      try {
        var T = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
      } catch {}
      return (l = function () {
        return !!T;
      })();
    }
    function c(T) {
      return c = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (I) {
        return I.__proto__ || Object.getPrototypeOf(I);
      }, c(T);
    }
    function u(T, I) {
      if (typeof I != "function" && I !== null) throw new TypeError("Super expression must either be null or a function");
      T.prototype = Object.create(I && I.prototype, {
        constructor: {
          value: T,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(T, "prototype", {
        writable: !1
      }), I && d(T, I);
    }
    function d(T, I) {
      return d = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (A, P) {
        return A.__proto__ = P, A;
      }, d(T, I);
    }
    function h(T) {
      "@babel/helpers - typeof";

      return h = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (I) {
        return typeof I;
      } : function (I) {
        return I && typeof Symbol == "function" && I.constructor === Symbol && I !== Symbol.prototype ? "symbol" : typeof I;
      }, h(T);
    }
    function p() {
      p = function () {
        return I;
      };
      var T,
        I = {},
        A = Object.prototype,
        P = A.hasOwnProperty,
        M = Object.defineProperty || function (be, ge, _e) {
          be[ge] = _e.value;
        },
        N = typeof Symbol == "function" ? Symbol : {},
        O = N.iterator || "@@iterator",
        U = N.asyncIterator || "@@asyncIterator",
        j = N.toStringTag || "@@toStringTag";
      function $(be, ge, _e) {
        return Object.defineProperty(be, ge, {
          value: _e,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }), be[ge];
      }
      try {
        $({}, "");
      } catch {
        $ = function (be, ge, _e) {
          return be[ge] = _e;
        };
      }
      function H(be, ge, _e, Ee) {
        var ye = ge && ge.prototype instanceof X ? ge : X,
          Te = Object.create(ye.prototype),
          Ce = new me(Ee || []);
        return M(Te, "_invoke", {
          value: ae(be, _e, Ce)
        }), Te;
      }
      function W(be, ge, _e) {
        try {
          return {
            type: "normal",
            arg: be.call(ge, _e)
          };
        } catch (Ee) {
          return {
            type: "throw",
            arg: Ee
          };
        }
      }
      I.wrap = H;
      var z = "suspendedStart",
        K = "suspendedYield",
        G = "executing",
        Y = "completed",
        Q = {};
      function X() {}
      function ee() {}
      function te() {}
      var ie = {};
      $(ie, O, function () {
        return this;
      });
      var re = Object.getPrototypeOf,
        se = re && re(re(fe([])));
      se && se !== A && P.call(se, O) && (ie = se);
      var oe = te.prototype = X.prototype = Object.create(ie);
      function le(be) {
        ["next", "throw", "return"].forEach(function (ge) {
          $(be, ge, function (_e) {
            return this._invoke(ge, _e);
          });
        });
      }
      function ce(be, ge) {
        function _e(ye, Te, Ce, De) {
          var Re = W(be[ye], be, Te);
          if (Re.type !== "throw") {
            var Me = Re.arg,
              Fe = Me.value;
            return Fe && h(Fe) == "object" && P.call(Fe, "__await") ? ge.resolve(Fe.__await).then(function (we) {
              _e("next", we, Ce, De);
            }, function (we) {
              _e("throw", we, Ce, De);
            }) : ge.resolve(Fe).then(function (we) {
              Me.value = we, Ce(Me);
            }, function (we) {
              return _e("throw", we, Ce, De);
            });
          }
          De(Re.arg);
        }
        var Ee;
        M(this, "_invoke", {
          value: function (ye, Te) {
            function Ce() {
              return new ge(function (De, Re) {
                _e(ye, Te, De, Re);
              });
            }
            return Ee = Ee ? Ee.then(Ce, Ce) : Ce();
          }
        });
      }
      function ae(be, ge, _e) {
        var Ee = z;
        return function (ye, Te) {
          if (Ee === G) throw Error("Generator is already running");
          if (Ee === Y) {
            if (ye === "throw") throw Te;
            return {
              value: T,
              done: !0
            };
          }
          for (_e.method = ye, _e.arg = Te;;) {
            var Ce = _e.delegate;
            if (Ce) {
              var De = de(Ce, _e);
              if (De) {
                if (De === Q) continue;
                return De;
              }
            }
            if (_e.method === "next") _e.sent = _e._sent = _e.arg;else if (_e.method === "throw") {
              if (Ee === z) throw Ee = Y, _e.arg;
              _e.dispatchException(_e.arg);
            } else _e.method === "return" && _e.abrupt("return", _e.arg);
            Ee = G;
            var Re = W(be, ge, _e);
            if (Re.type === "normal") {
              if (Ee = _e.done ? Y : K, Re.arg === Q) continue;
              return {
                value: Re.arg,
                done: _e.done
              };
            }
            Re.type === "throw" && (Ee = Y, _e.method = "throw", _e.arg = Re.arg);
          }
        };
      }
      function de(be, ge) {
        var _e = ge.method,
          Ee = be.iterator[_e];
        if (Ee === T) return ge.delegate = null, _e === "throw" && be.iterator.return && (ge.method = "return", ge.arg = T, de(be, ge), ge.method === "throw") || _e !== "return" && (ge.method = "throw", ge.arg = new TypeError("The iterator does not provide a '" + _e + "' method")), Q;
        var ye = W(Ee, be.iterator, ge.arg);
        if (ye.type === "throw") return ge.method = "throw", ge.arg = ye.arg, ge.delegate = null, Q;
        var Te = ye.arg;
        return Te ? Te.done ? (ge[be.resultName] = Te.value, ge.next = be.nextLoc, ge.method !== "return" && (ge.method = "next", ge.arg = T), ge.delegate = null, Q) : Te : (ge.method = "throw", ge.arg = new TypeError("iterator result is not an object"), ge.delegate = null, Q);
      }
      function ue(be) {
        var ge = {
          tryLoc: be[0]
        };
        1 in be && (ge.catchLoc = be[1]), 2 in be && (ge.finallyLoc = be[2], ge.afterLoc = be[3]), this.tryEntries.push(ge);
      }
      function pe(be) {
        var ge = be.completion || {};
        ge.type = "normal", delete ge.arg, be.completion = ge;
      }
      function me(be) {
        this.tryEntries = [{
          tryLoc: "root"
        }], be.forEach(ue, this), this.reset(!0);
      }
      function fe(be) {
        if (be || be === "") {
          var ge = be[O];
          if (ge) return ge.call(be);
          if (typeof be.next == "function") return be;
          if (!isNaN(be.length)) {
            var _e = -1,
              Ee = function ye() {
                for (; ++_e < be.length;) if (P.call(be, _e)) return ye.value = be[_e], ye.done = !1, ye;
                return ye.value = T, ye.done = !0, ye;
              };
            return Ee.next = Ee;
          }
        }
        throw new TypeError(h(be) + " is not iterable");
      }
      return ee.prototype = te, M(oe, "constructor", {
        value: te,
        configurable: !0
      }), M(te, "constructor", {
        value: ee,
        configurable: !0
      }), ee.displayName = $(te, j, "GeneratorFunction"), I.isGeneratorFunction = function (be) {
        var ge = typeof be == "function" && be.constructor;
        return !!ge && (ge === ee || (ge.displayName || ge.name) === "GeneratorFunction");
      }, I.mark = function (be) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(be, te) : (be.__proto__ = te, $(be, j, "GeneratorFunction")), be.prototype = Object.create(oe), be;
      }, I.awrap = function (be) {
        return {
          __await: be
        };
      }, le(ce.prototype), $(ce.prototype, U, function () {
        return this;
      }), I.AsyncIterator = ce, I.async = function (be, ge, _e, Ee, ye) {
        ye === void 0 && (ye = Promise);
        var Te = new ce(H(be, ge, _e, Ee), ye);
        return I.isGeneratorFunction(ge) ? Te : Te.next().then(function (Ce) {
          return Ce.done ? Ce.value : Te.next();
        });
      }, le(oe), $(oe, j, "Generator"), $(oe, O, function () {
        return this;
      }), $(oe, "toString", function () {
        return "[object Generator]";
      }), I.keys = function (be) {
        var ge = Object(be),
          _e = [];
        for (var Ee in ge) _e.push(Ee);
        return _e.reverse(), function ye() {
          for (; _e.length;) {
            var Te = _e.pop();
            if (Te in ge) return ye.value = Te, ye.done = !1, ye;
          }
          return ye.done = !0, ye;
        };
      }, I.values = fe, me.prototype = {
        constructor: me,
        reset: function (be) {
          if (this.prev = 0, this.next = 0, this.sent = this._sent = T, this.done = !1, this.delegate = null, this.method = "next", this.arg = T, this.tryEntries.forEach(pe), !be) for (var ge in this) ge.charAt(0) === "t" && P.call(this, ge) && !isNaN(+ge.slice(1)) && (this[ge] = T);
        },
        stop: function () {
          this.done = !0;
          var be = this.tryEntries[0].completion;
          if (be.type === "throw") throw be.arg;
          return this.rval;
        },
        dispatchException: function (be) {
          if (this.done) throw be;
          var ge = this;
          function _e(Re, Me) {
            return Te.type = "throw", Te.arg = be, ge.next = Re, Me && (ge.method = "next", ge.arg = T), !!Me;
          }
          for (var Ee = this.tryEntries.length - 1; Ee >= 0; --Ee) {
            var ye = this.tryEntries[Ee],
              Te = ye.completion;
            if (ye.tryLoc === "root") return _e("end");
            if (ye.tryLoc <= this.prev) {
              var Ce = P.call(ye, "catchLoc"),
                De = P.call(ye, "finallyLoc");
              if (Ce && De) {
                if (this.prev < ye.catchLoc) return _e(ye.catchLoc, !0);
                if (this.prev < ye.finallyLoc) return _e(ye.finallyLoc);
              } else if (Ce) {
                if (this.prev < ye.catchLoc) return _e(ye.catchLoc, !0);
              } else {
                if (!De) throw Error("try statement without catch or finally");
                if (this.prev < ye.finallyLoc) return _e(ye.finallyLoc);
              }
            }
          }
        },
        abrupt: function (be, ge) {
          for (var _e = this.tryEntries.length - 1; _e >= 0; --_e) {
            var Ee = this.tryEntries[_e];
            if (Ee.tryLoc <= this.prev && P.call(Ee, "finallyLoc") && this.prev < Ee.finallyLoc) {
              var ye = Ee;
              break;
            }
          }
          ye && (be === "break" || be === "continue") && ye.tryLoc <= ge && ge <= ye.finallyLoc && (ye = null);
          var Te = ye ? ye.completion : {};
          return Te.type = be, Te.arg = ge, ye ? (this.method = "next", this.next = ye.finallyLoc, Q) : this.complete(Te);
        },
        complete: function (be, ge) {
          if (be.type === "throw") throw be.arg;
          return be.type === "break" || be.type === "continue" ? this.next = be.arg : be.type === "return" ? (this.rval = this.arg = be.arg, this.method = "return", this.next = "end") : be.type === "normal" && ge && (this.next = ge), Q;
        },
        finish: function (be) {
          for (var ge = this.tryEntries.length - 1; ge >= 0; --ge) {
            var _e = this.tryEntries[ge];
            if (_e.finallyLoc === be) return this.complete(_e.completion, _e.afterLoc), pe(_e), Q;
          }
        },
        catch: function (be) {
          for (var ge = this.tryEntries.length - 1; ge >= 0; --ge) {
            var _e = this.tryEntries[ge];
            if (_e.tryLoc === be) {
              var Ee = _e.completion;
              if (Ee.type === "throw") {
                var ye = Ee.arg;
                pe(_e);
              }
              return ye;
            }
          }
          throw Error("illegal catch attempt");
        },
        delegateYield: function (be, ge, _e) {
          return this.delegate = {
            iterator: fe(be),
            resultName: ge,
            nextLoc: _e
          }, this.method === "next" && (this.arg = T), Q;
        }
      }, I;
    }
    function f(T, I, A, P, M, N, O) {
      try {
        var U = T[N](O),
          j = U.value;
      } catch ($) {
        return void A($);
      }
      U.done ? I(j) : Promise.resolve(j).then(P, M);
    }
    function g(T) {
      return function () {
        var I = this,
          A = arguments;
        return new Promise(function (P, M) {
          var N = T.apply(I, A);
          function O(j) {
            f(N, P, M, O, U, "next", j);
          }
          function U(j) {
            f(N, P, M, O, U, "throw", j);
          }
          O(void 0);
        });
      };
    }
    function _(T, I) {
      if (!(T instanceof I)) throw new TypeError("Cannot call a class as a function");
    }
    function b(T, I) {
      for (var A = 0; A < I.length; A++) {
        var P = I[A];
        P.enumerable = P.enumerable || !1, P.configurable = !0, "value" in P && (P.writable = !0), Object.defineProperty(T, S(P.key), P);
      }
    }
    function y(T, I, A) {
      return I && b(T.prototype, I), Object.defineProperty(T, "prototype", {
        writable: !1
      }), T;
    }
    function S(T) {
      var I = k(T, "string");
      return h(I) == "symbol" ? I : I + "";
    }
    function k(T, I) {
      if (h(T) != "object" || !T) return T;
      var A = T[Symbol.toPrimitive];
      if (A !== void 0) {
        var P = A.call(T, I);
        if (h(P) != "object") return P;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return String(T);
    }
    var w = (function () {
      function T() {
        _(this, T), this._cipher = null, this._counter = new Uint8Array(16);
      }
      return y(T, [{
        key: "setKey",
        value: (function () {
          var I = g(p().mark(function P(M) {
            return p().wrap(function (N) {
              for (;;) switch (N.prev = N.next) {
                case 0:
                  return N.next = 2, i.default.importKey("raw", M, {
                    name: "AES-EAX"
                  }, !1, ["encrypt, decrypt"]);
                case 2:
                  this._cipher = N.sent;
                case 3:
                case "end":
                  return N.stop();
              }
            }, P, this);
          }));
          function A(P) {
            return I.apply(this, arguments);
          }
          return A;
        })()
      }, {
        key: "makeMessage",
        value: (function () {
          var I = g(p().mark(function P(M) {
            var N, O, U, j;
            return p().wrap(function ($) {
              for (;;) switch ($.prev = $.next) {
                case 0:
                  return N = new Uint8Array([(M.length & 65280) >>> 8, M.length & 255]), $.next = 3, i.default.encrypt({
                    name: "AES-EAX",
                    iv: this._counter,
                    additionalData: N
                  }, this._cipher, M);
                case 3:
                  for (O = $.sent, U = 0; U < 16 && this._counter[U]++ === 255; U++);
                  return j = new Uint8Array(M.length + 2 + 16), j.set(N), j.set(O, 2), $.abrupt("return", j);
                case 9:
                case "end":
                  return $.stop();
              }
            }, P, this);
          }));
          function A(P) {
            return I.apply(this, arguments);
          }
          return A;
        })()
      }, {
        key: "receiveMessage",
        value: (function () {
          var I = g(p().mark(function P(M, N) {
            var O, U, j;
            return p().wrap(function ($) {
              for (;;) switch ($.prev = $.next) {
                case 0:
                  return O = new Uint8Array([(M & 65280) >>> 8, M & 255]), $.next = 3, i.default.decrypt({
                    name: "AES-EAX",
                    iv: this._counter,
                    additionalData: O
                  }, this._cipher, N);
                case 3:
                  for (U = $.sent, j = 0; j < 16 && this._counter[j]++ === 255; j++);
                  return $.abrupt("return", U);
                case 6:
                case "end":
                  return $.stop();
              }
            }, P, this);
          }));
          function A(P, M) {
            return I.apply(this, arguments);
          }
          return A;
        })()
      }]);
    })();
    t.default = (function (T) {
      function I(A, P) {
        var M;
        return _(this, I), M = s(this, I), M._hasStarted = !1, M._checkSock = null, M._checkCredentials = null, M._approveServerResolve = null, M._sockReject = null, M._credentialsReject = null, M._approveServerReject = null, M._sock = A, M._getCredentials = P, M;
      }
      return u(I, T), y(I, [{
        key: "_waitSockAsync",
        value: function (A) {
          var P = this;
          return new Promise(function (M, N) {
            var O = function () {
              return !P._sock.rQwait("RA2", A);
            };
            O() ? M() : (P._checkSock = function () {
              O() && (M(), P._checkSock = null, P._sockReject = null);
            }, P._sockReject = N);
          });
        }
      }, {
        key: "_waitApproveKeyAsync",
        value: function () {
          var A = this;
          return new Promise(function (P, M) {
            A._approveServerResolve = P, A._approveServerReject = M;
          });
        }
      }, {
        key: "_waitCredentialsAsync",
        value: function (A) {
          var P = this,
            M = function () {
              return A === 1 && P._getCredentials().username !== void 0 && P._getCredentials().password !== void 0 ? !0 : A === 2 && P._getCredentials().password !== void 0;
            };
          return new Promise(function (N, O) {
            M() ? N() : (P._checkCredentials = function () {
              M() && (N(), P._checkCredentials = null, P._credentialsReject = null);
            }, P._credentialsReject = O);
          });
        }
      }, {
        key: "checkInternalEvents",
        value: function () {
          this._checkSock !== null && this._checkSock(), this._checkCredentials !== null && this._checkCredentials();
        }
      }, {
        key: "approveServer",
        value: function () {
          this._approveServerResolve !== null && (this._approveServerResolve(), this._approveServerResolve = null);
        }
      }, {
        key: "disconnect",
        value: function () {
          this._sockReject !== null && (this._sockReject(new Error("disconnect normally")), this._sockReject = null), this._credentialsReject !== null && (this._credentialsReject(new Error("disconnect normally")), this._credentialsReject = null), this._approveServerReject !== null && (this._approveServerReject(new Error("disconnect normally")), this._approveServerReject = null);
        }
      }, {
        key: "negotiateRA2neAuthAsync",
        value: (function () {
          var A = g(p().mark(function M() {
            var N, O, U, j, $, H, W, z, K, G, Y, Q, X, ee, te, ie, re, se, oe, le, ce, ae, de, ue, pe, me, fe, be, ge, _e, Ee, ye, Te, Ce, De;
            return p().wrap(function (Re) {
              for (;;) switch (Re.prev = Re.next) {
                case 0:
                  return this._hasStarted = !0, Re.next = 3, this._waitSockAsync(4);
                case 3:
                  if (N = this._sock.rQpeekBytes(4), O = this._sock.rQshift32(), !(O < 1024)) {
                    Re.next = 9;
                    break;
                  }
                  throw new Error("RA2: server public key is too short: " + O);
                case 9:
                  if (!(O > 8192)) {
                    Re.next = 11;
                    break;
                  }
                  throw new Error("RA2: server public key is too long: " + O);
                case 11:
                  return U = Math.ceil(O / 8), Re.next = 14, this._waitSockAsync(U * 2);
                case 14:
                  return j = this._sock.rQshiftBytes(U), $ = this._sock.rQshiftBytes(U), Re.next = 18, i.default.importKey("raw", {
                    n: j,
                    e: $
                  }, {
                    name: "RSA-PKCS1-v1_5"
                  }, !1, ["encrypt"]);
                case 18:
                  return H = Re.sent, W = new Uint8Array(4 + U * 2), W.set(N), W.set(j, 4), W.set($, 4 + U), z = this._waitApproveKeyAsync(), this.dispatchEvent(new CustomEvent("serververification", {
                    detail: {
                      type: "RSA",
                      publickey: W
                    }
                  })), Re.next = 27, z;
                case 27:
                  return K = 2048, G = Math.ceil(K / 8), Re.next = 31, i.default.generateKey({
                    name: "RSA-PKCS1-v1_5",
                    modulusLength: K,
                    publicExponent: new Uint8Array([1, 0, 1])
                  }, !0, ["encrypt"]);
                case 31:
                  return Y = Re.sent.privateKey, Re.next = 34, i.default.exportKey("raw", Y);
                case 34:
                  return Q = Re.sent, X = Q.n, ee = Q.e, te = new Uint8Array(4 + G * 2), te[0] = (K & 4278190080) >>> 24, te[1] = (K & 16711680) >>> 16, te[2] = (K & 65280) >>> 8, te[3] = K & 255, te.set(X, 4), te.set(ee, 4 + G), this._sock.sQpushBytes(te), this._sock.flush(), ie = new Uint8Array(16), window.crypto.getRandomValues(ie), Re.next = 50, i.default.encrypt({
                    name: "RSA-PKCS1-v1_5"
                  }, H, ie);
                case 50:
                  return re = Re.sent, se = new Uint8Array(2 + U), se[0] = (U & 65280) >>> 8, se[1] = U & 255, se.set(re, 2), this._sock.sQpushBytes(se), this._sock.flush(), Re.next = 59, this._waitSockAsync(2);
                case 59:
                  if (this._sock.rQshift16() === G) {
                    Re.next = 61;
                    break;
                  }
                  throw new Error("RA2: wrong encrypted message length");
                case 61:
                  return oe = this._sock.rQshiftBytes(G), Re.next = 64, i.default.decrypt({
                    name: "RSA-PKCS1-v1_5"
                  }, Y, oe);
                case 64:
                  if (le = Re.sent, !(le === null || le.length !== 16)) {
                    Re.next = 67;
                    break;
                  }
                  throw new Error("RA2: corrupted server encrypted random");
                case 67:
                  return ce = new Uint8Array(32), ae = new Uint8Array(32), ce.set(le), ce.set(ie, 16), ae.set(ie), ae.set(le, 16), Re.next = 75, window.crypto.subtle.digest("SHA-1", ce);
                case 75:
                  return ce = Re.sent, ce = new Uint8Array(ce).slice(0, 16), Re.next = 79, window.crypto.subtle.digest("SHA-1", ae);
                case 79:
                  return ae = Re.sent, ae = new Uint8Array(ae).slice(0, 16), de = new w(), Re.next = 84, de.setKey(ce);
                case 84:
                  return ue = new w(), Re.next = 87, ue.setKey(ae);
                case 87:
                  return pe = new Uint8Array(8 + U * 2 + G * 2), me = new Uint8Array(8 + U * 2 + G * 2), pe.set(W), pe.set(te, 4 + U * 2), me.set(te), me.set(W, 4 + G * 2), Re.next = 95, window.crypto.subtle.digest("SHA-1", pe);
                case 95:
                  return pe = Re.sent, Re.next = 98, window.crypto.subtle.digest("SHA-1", me);
                case 98:
                  return me = Re.sent, pe = new Uint8Array(pe), me = new Uint8Array(me), Re.t0 = this._sock, Re.next = 104, de.makeMessage(me);
                case 104:
                  return Re.t1 = Re.sent, Re.t0.sQpushBytes.call(Re.t0, Re.t1), this._sock.flush(), Re.next = 109, this._waitSockAsync(38);
                case 109:
                  if (this._sock.rQshift16() === 20) {
                    Re.next = 111;
                    break;
                  }
                  throw new Error("RA2: wrong server hash");
                case 111:
                  return Re.next = 113, ue.receiveMessage(20, this._sock.rQshiftBytes(36));
                case 113:
                  if (fe = Re.sent, fe !== null) {
                    Re.next = 116;
                    break;
                  }
                  throw new Error("RA2: failed to authenticate the message");
                case 116:
                  be = 0;
                case 117:
                  if (!(be < 20)) {
                    Re.next = 123;
                    break;
                  }
                  if (fe[be] === pe[be]) {
                    Re.next = 120;
                    break;
                  }
                  throw new Error("RA2: wrong server hash");
                case 120:
                  be++, Re.next = 117;
                  break;
                case 123:
                  return Re.next = 125, this._waitSockAsync(19);
                case 125:
                  if (this._sock.rQshift16() === 1) {
                    Re.next = 127;
                    break;
                  }
                  throw new Error("RA2: wrong subtype");
                case 127:
                  return Re.next = 129, ue.receiveMessage(1, this._sock.rQshiftBytes(17));
                case 129:
                  if (ge = Re.sent, ge !== null) {
                    Re.next = 132;
                    break;
                  }
                  throw new Error("RA2: failed to authenticate the message");
                case 132:
                  if (ge = ge[0], _e = this._waitCredentialsAsync(ge), ge !== 1) {
                    Re.next = 138;
                    break;
                  }
                  (this._getCredentials().username === void 0 || this._getCredentials().password === void 0) && this.dispatchEvent(new CustomEvent("credentialsrequired", {
                    detail: {
                      types: ["username", "password"]
                    }
                  })), Re.next = 143;
                  break;
                case 138:
                  if (ge !== 2) {
                    Re.next = 142;
                    break;
                  }
                  this._getCredentials().password === void 0 && this.dispatchEvent(new CustomEvent("credentialsrequired", {
                    detail: {
                      types: ["password"]
                    }
                  })), Re.next = 143;
                  break;
                case 142:
                  throw new Error("RA2: wrong subtype");
                case 143:
                  return Re.next = 145, _e;
                case 145:
                  for (ge === 1 ? Ee = (0, e.encodeUTF8)(this._getCredentials().username).slice(0, 255) : Ee = "", ye = (0, e.encodeUTF8)(this._getCredentials().password).slice(0, 255), Te = new Uint8Array(Ee.length + ye.length + 2), Te[0] = Ee.length, Te[Ee.length + 1] = ye.length, Ce = 0; Ce < Ee.length; Ce++) Te[Ce + 1] = Ee.charCodeAt(Ce);
                  for (De = 0; De < ye.length; De++) Te[Ee.length + 2 + De] = ye.charCodeAt(De);
                  return Re.t2 = this._sock, Re.next = 155, de.makeMessage(Te);
                case 155:
                  Re.t3 = Re.sent, Re.t2.sQpushBytes.call(Re.t2, Re.t3), this._sock.flush();
                case 158:
                case "end":
                  return Re.stop();
              }
            }, M, this);
          }));
          function P() {
            return A.apply(this, arguments);
          }
          return P;
        })()
      }, {
        key: "hasStarted",
        get: function () {
          return this._hasStarted;
        },
        set: function (A) {
          this._hasStarted = A;
        }
      }]);
    })(n.default);
  })(SEc)), SEc;
}
function qoT() {
  return iM_ || (iM_ = 1, (function (t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = void 0;
    function e(a) {
      "@babel/helpers - typeof";

      return e = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (l) {
        return typeof l;
      } : function (l) {
        return l && typeof Symbol == "function" && l.constructor === Symbol && l !== Symbol.prototype ? "symbol" : typeof l;
      }, e(a);
    }
    function n(a, l) {
      if (!(a instanceof l)) throw new TypeError("Cannot call a class as a function");
    }
    function i(a, l) {
      for (var c = 0; c < l.length; c++) {
        var u = l[c];
        u.enumerable = u.enumerable || !1, u.configurable = !0, "value" in u && (u.writable = !0), Object.defineProperty(a, s(u.key), u);
      }
    }
    function r(a, l, c) {
      return l && i(a.prototype, l), Object.defineProperty(a, "prototype", {
        writable: !1
      }), a;
    }
    function s(a) {
      var l = o(a, "string");
      return e(l) == "symbol" ? l : l + "";
    }
    function o(a, l) {
      if (e(a) != "object" || !a) return a;
      var c = a[Symbol.toPrimitive];
      if (c !== void 0) {
        var u = c.call(a, l);
        if (e(u) != "object") return u;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return String(a);
    }
    t.default = (function () {
      function a() {
        n(this, a), this._lines = 0;
      }
      return r(a, [{
        key: "decodeRect",
        value: function (l, c, u, d, h, p, f) {
          if (u === 0 || d === 0) return !0;
          this._lines === 0 && (this._lines = d);
          for (var g = f == 8 ? 1 : 4, _ = u * g; this._lines > 0;) {
            if (h.rQwait("RAW", _)) return !1;
            var b = c + (d - this._lines),
              y = h.rQshiftBytes(_, !1);
            if (f == 8) {
              for (var S = new Uint8Array(u * 4), k = 0; k < u; k++) S[k * 4 + 0] = (y[k] >> 0 & 3) * 255 / 3, S[k * 4 + 1] = (y[k] >> 2 & 3) * 255 / 3, S[k * 4 + 2] = (y[k] >> 4 & 3) * 255 / 3, S[k * 4 + 3] = 255;
              y = S;
            }
            for (var w = 0; w < u; w++) y[w * 4 + 3] = 255;
            p.blitImage(l, b, u, 1, y, 0), this._lines--;
          }
          return !0;
        }
      }]);
    })();
  })(wEc)), wEc;
}
function zoT() {
  return rM_ || (rM_ = 1, (function (t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = void 0;
    function e(a) {
      "@babel/helpers - typeof";

      return e = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (l) {
        return typeof l;
      } : function (l) {
        return l && typeof Symbol == "function" && l.constructor === Symbol && l !== Symbol.prototype ? "symbol" : typeof l;
      }, e(a);
    }
    function n(a, l) {
      if (!(a instanceof l)) throw new TypeError("Cannot call a class as a function");
    }
    function i(a, l) {
      for (var c = 0; c < l.length; c++) {
        var u = l[c];
        u.enumerable = u.enumerable || !1, u.configurable = !0, "value" in u && (u.writable = !0), Object.defineProperty(a, s(u.key), u);
      }
    }
    function r(a, l, c) {
      return l && i(a.prototype, l), Object.defineProperty(a, "prototype", {
        writable: !1
      }), a;
    }
    function s(a) {
      var l = o(a, "string");
      return e(l) == "symbol" ? l : l + "";
    }
    function o(a, l) {
      if (e(a) != "object" || !a) return a;
      var c = a[Symbol.toPrimitive];
      if (c !== void 0) {
        var u = c.call(a, l);
        if (e(u) != "object") return u;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return String(a);
    }
    t.default = (function () {
      function a() {
        n(this, a);
      }
      return r(a, [{
        key: "decodeRect",
        value: function (l, c, u, d, h, p, f) {
          if (h.rQwait("COPYRECT", 4)) return !1;
          var g = h.rQshift16(),
            _ = h.rQshift16();
          return u === 0 || d === 0 || p.copyImage(g, _, l, c, u, d), !0;
        }
      }]);
    })();
  })(CEc)), CEc;
}
function VoT() {
  return sM_ || (sM_ = 1, (function (t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = void 0;
    function e(a) {
      "@babel/helpers - typeof";

      return e = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (l) {
        return typeof l;
      } : function (l) {
        return l && typeof Symbol == "function" && l.constructor === Symbol && l !== Symbol.prototype ? "symbol" : typeof l;
      }, e(a);
    }
    function n(a, l) {
      if (!(a instanceof l)) throw new TypeError("Cannot call a class as a function");
    }
    function i(a, l) {
      for (var c = 0; c < l.length; c++) {
        var u = l[c];
        u.enumerable = u.enumerable || !1, u.configurable = !0, "value" in u && (u.writable = !0), Object.defineProperty(a, s(u.key), u);
      }
    }
    function r(a, l, c) {
      return l && i(a.prototype, l), Object.defineProperty(a, "prototype", {
        writable: !1
      }), a;
    }
    function s(a) {
      var l = o(a, "string");
      return e(l) == "symbol" ? l : l + "";
    }
    function o(a, l) {
      if (e(a) != "object" || !a) return a;
      var c = a[Symbol.toPrimitive];
      if (c !== void 0) {
        var u = c.call(a, l);
        if (e(u) != "object") return u;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return String(a);
    }
    t.default = (function () {
      function a() {
        n(this, a), this._subrects = 0;
      }
      return r(a, [{
        key: "decodeRect",
        value: function (l, c, u, d, h, p, f) {
          if (this._subrects === 0) {
            if (h.rQwait("RRE", 8)) return !1;
            this._subrects = h.rQshift32();
            var g = h.rQshiftBytes(4);
            p.fillRect(l, c, u, d, g);
          }
          for (; this._subrects > 0;) {
            if (h.rQwait("RRE", 12)) return !1;
            var _ = h.rQshiftBytes(4),
              b = h.rQshift16(),
              y = h.rQshift16(),
              S = h.rQshift16(),
              k = h.rQshift16();
            p.fillRect(l + b, c + y, S, k, _), this._subrects--;
          }
          return !0;
        }
      }]);
    })();
  })(TEc)), TEc;
}