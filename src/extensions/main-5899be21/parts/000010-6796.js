6796(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      });
      var n = e(7371),
        s = e(7985);
      r.DelayFactory = function (t, r) {
        var e = function (t) {
          if (!t.delayFirstAttempt) return new n.SkipFirstDelay(t);
          return new s.AlwaysDelay(t);
        }(t);
        return e.setAttemptNumber(r), e;
      };
    },
    7371(t, r, e) {
      "use strict";

      var n,
        s = this && this.__extends || (n = function (t, r) {
          return n = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (t, r) {
            t.__proto__ = r;
          } || function (t, r) {
            for (var e in r) r.hasOwnProperty(e) && (t[e] = r[e]);
          }, n(t, r);
        }, function (t, r) {
          function e() {
            this.constructor = t;
          }
          n(t, r), t.prototype = null === r ? Object.create(r) : (e.prototype = r.prototype, new e());
        }),
        i = this && this.__awaiter || function (t, r, e, n) {
          return new (e || (e = Promise))((function (s, i) {
            function o(t) {
              try {
                u(n.next(t));
              } catch (t) {
                i(t);
              }
            }
            function a(t) {
              try {
                u(n.throw(t));
              } catch (t) {
                i(t);
              }
            }
            function u(t) {
              var r;
              t.done ? s(t.value) : (r = t.value, r instanceof e ? r : new e((function (t) {
                t(r);
              }))).then(o, a);
            }
            u((n = n.apply(t, r || [])).next());
          }));
        },
        o = this && this.__generator || function (t, r) {
          var e,
            n,
            s,
            i,
            o = {
              label: 0,
              sent: function () {
                if (1 & s[0]) throw s[1];
                return s[1];
              },
              trys: [],
              ops: []
            };
          return i = {
            next: a(0),
            throw: a(1),
            return: a(2)
          }, "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this;
          }), i;
          function a(i) {
            return function (a) {
              return function (i) {
                if (e) throw new TypeError("Generator is already executing.");
                for (; o;) try {
                  if (e = 1, n && (s = 2 & i[0] ? n.return : i[0] ? n.throw || ((s = n.return) && s.call(n), 0) : n.next) && !(s = s.call(n, i[1])).done) return s;
                  switch (n = 0, s && (i = [2 & i[0], s.value]), i[0]) {
                    case 0:
                    case 1:
                      s = i;
                      break;
                    case 4:
                      return o.label++, {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      o.label++, n = i[1], i = [0];
                      continue;
                    case 7:
                      i = o.ops.pop(), o.trys.pop();
                      continue;
                    default:
                      if (!(s = o.trys, (s = s.length > 0 && s[s.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        o = 0;
                        continue;
                      }
                      if (3 === i[0] && (!s || i[1] > s[0] && i[1] < s[3])) {
                        o.label = i[1];
                        break;
                      }
                      if (6 === i[0] && o.label < s[1]) {
                        o.label = s[1], s = i;
                        break;
                      }
                      if (s && o.label < s[2]) {
                        o.label = s[2], o.ops.push(i);
                        break;
                      }
                      s[2] && o.ops.pop(), o.trys.pop();
                      continue;
                  }
                  i = r.call(t, o);
                } catch (t) {
                  i = [6, t], n = 0;
                } finally {
                  e = s = 0;
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                };
              }([i, a]);
            };
          }
        };
      Object.defineProperty(r, "__esModule", {
        value: !0
      });
      var a = function (t) {
        function r() {
          return null !== t && t.apply(this, arguments) || this;
        }
        return s(r, t), r.prototype.apply = function () {
          return i(this, void 0, void 0, (function () {
            return o(this, (function (r) {
              return [2, !!this.isFirstAttempt || t.prototype.apply.call(this)];
            }));
          }));
        }, Object.defineProperty(r.prototype, "isFirstAttempt", {
          get: function () {
            return 0 === this.attempt;
          },
          enumerable: !0,
          configurable: !0
        }), Object.defineProperty(r.prototype, "numOfDelayedAttempts", {
          get: function () {
            return this.attempt - 1;
          },
          enumerable: !0,
          configurable: !0
        }), r;
      }(e(3201).Delay);
      r.SkipFirstDelay = a;
    },
    8505(t, r) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.fullJitter = function (t) {
        var r = Math.random() * t;
        return Math.round(r);
      };
    },
    1742(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      });
      var n = e(8505),
        s = e(5349);
      r.JitterFactory = function (t) {
        return "full" === t.jitter ? n.fullJitter : s.noJitter;
      };
    },
    5349(t, r) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.noJitter = function (t) {
        return t;
      };
    },
    9569(t, r) {
      "use strict";

      var e = this && this.__assign || function () {
        return e = Object.assign || function (t) {
          for (var r, e = 1, n = arguments.length; e < n; e++) for (var s in r = arguments[e]) Object.prototype.hasOwnProperty.call(r, s) && (t[s] = r[s]);
          return t;
        }, e.apply(this, arguments);
      };
      Object.defineProperty(r, "__esModule", {
        value: !0
      });
      var n = {
        delayFirstAttempt: !1,
        jitter: "none",
        maxDelay: 1 / 0,
        numOfAttempts: 10,
        retry: function () {
          return !0;
        },
        startingDelay: 100,
        timeMultiple: 2
      };
      r.getSanitizedOptions = function (t) {
        var r = e(e({}, n), t);
        return r.numOfAttempts < 1 && (r.numOfAttempts = 1), r;
      };
    }