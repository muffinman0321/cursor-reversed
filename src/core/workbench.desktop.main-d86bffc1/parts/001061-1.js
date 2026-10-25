1: [function (s, o, a) {
          "use strict";

          Object.defineProperty(a, "__esModule", {
            value: !0
          }), a.default = void 0;
          function c(b) {
            "@babel/helpers - typeof";

            return c = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (y) {
              return typeof y;
            } : function (y) {
              return y && typeof Symbol == "function" && y.constructor === Symbol && y !== Symbol.prototype ? "symbol" : typeof y;
            }, c(b);
          }
          function l(b, y) {
            if (!(b instanceof y)) throw new TypeError("Cannot call a class as a function");
          }
          function u(b, y) {
            for (var w = 0; w < y.length; w++) {
              var E = y[w];
              E.enumerable = E.enumerable || !1, E.configurable = !0, "value" in E && (E.writable = !0), Object.defineProperty(b, p(E.key), E);
            }
          }
          function h(b, y, w) {
            return y && u(b.prototype, y), w && u(b, w), Object.defineProperty(b, "prototype", {
              writable: !1
            }), b;
          }
          function p(b) {
            var y = g(b, "string");
            return c(y) == "symbol" ? y : y + "";
          }
          function g(b, y) {
            if (c(b) != "object" || !b) return b;
            var w = b[Symbol.toPrimitive];
            if (w !== void 0) {
              var E = w.call(b, y || "default");
              if (c(E) != "object") return E;
              throw new TypeError("@@toPrimitive must return a primitive value.");
            }
            return (y === "string" ? String : Number)(b);
          }
          var f = a.default = (function () {
              function b() {
                var y = this,
                  w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
                  E = w.defaultLayoutOptions,
                  x = E === void 0 ? {} : E,
                  A = w.algorithms,
                  M = A === void 0 ? ["layered", "stress", "mrtree", "radial", "force", "disco", "sporeOverlap", "sporeCompaction", "rectpacking"] : A,
                  D = w.workerFactory,
                  L = w.workerUrl;
                if (l(this, b), this.defaultLayoutOptions = x, this.initialized = !1, typeof L > "u" && typeof D > "u") throw new Error("Cannot construct an ELK without both 'workerUrl' and 'workerFactory'.");
                var O = D;
                typeof L < "u" && typeof D > "u" && (O = function (B) {
                  return new Worker(B);
                });
                var F = O(L);
                if (typeof F.postMessage != "function") throw new TypeError("Created worker does not provide the required 'postMessage' function.");
                this.worker = new v(F), this.worker.postMessage({
                  cmd: "register",
                  algorithms: M
                }).then(function (H) {
                  return y.initialized = !0;
                }).catch(console.err);
              }
              return h(b, [{
                key: "layout",
                value: function (w) {
                  var E = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                    x = E.layoutOptions,
                    A = x === void 0 ? this.defaultLayoutOptions : x,
                    M = E.logging,
                    D = M === void 0 ? !1 : M,
                    L = E.measureExecutionTime,
                    O = L === void 0 ? !1 : L;
                  return w ? this.worker.postMessage({
                    cmd: "layout",
                    graph: w,
                    layoutOptions: A,
                    options: {
                      logging: D,
                      measureExecutionTime: O
                    }
                  }) : Promise.reject(new Error("Missing mandatory parameter 'graph'."));
                }
              }, {
                key: "knownLayoutAlgorithms",
                value: function () {
                  return this.worker.postMessage({
                    cmd: "algorithms"
                  });
                }
              }, {
                key: "knownLayoutOptions",
                value: function () {
                  return this.worker.postMessage({
                    cmd: "options"
                  });
                }
              }, {
                key: "knownLayoutCategories",
                value: function () {
                  return this.worker.postMessage({
                    cmd: "categories"
                  });
                }
              }, {
                key: "terminateWorker",
                value: function () {
                  this.worker && this.worker.terminate();
                }
              }]);
            })(),
            v = (function () {
              function b(y) {
                var w = this;
                if (l(this, b), y === void 0) throw new Error("Missing mandatory parameter 'worker'.");
                this.resolvers = {}, this.worker = y, this.worker.onmessage = function (E) {
                  setTimeout(function () {
                    w.receive(w, E);
                  }, 0);
                };
              }
              return h(b, [{
                key: "postMessage",
                value: function (w) {
                  var E = this.id || 0;
                  this.id = E + 1, w.id = E;
                  var x = this;
                  return new Promise(function (A, M) {
                    x.resolvers[E] = function (D, L) {
                      D ? (x.convertGwtStyleError(D), M(D)) : A(L);
                    }, x.worker.postMessage(w);
                  });
                }
              }, {
                key: "receive",
                value: function (w, E) {
                  var x = E.data,
                    A = w.resolvers[x.id];
                  A && (delete w.resolvers[x.id], x.error ? A(x.error) : A(null, x.data));
                }
              }, {
                key: "terminate",
                value: function () {
                  this.worker && this.worker.terminate();
                }
              }, {
                key: "convertGwtStyleError",
                value: function (w) {
                  if (w) {
                    var E = w.__java$exception;
                    E && (E.cause && E.cause.backingJsObject && (w.cause = E.cause.backingJsObject, this.convertGwtStyleError(w.cause)), delete w.__java$exception);
                  }
                }
              }]);
            })();
        }, {}]