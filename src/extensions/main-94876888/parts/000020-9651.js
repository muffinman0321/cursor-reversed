9651(e, t, r) {
      "use strict";

      t.AsyncAction = void 0;
      const n = r(2591),
        s = r(3553),
        o = r(5143);
      class i extends n.Action {
        scheduler;
        work;
        id;
        state;
        delay;
        pending = !1;
        constructor(e, t) {
          super(e, t), this.scheduler = e, this.work = t;
        }
        schedule(e, t = 0) {
          if (this.closed) return this;
          this.state = e;
          const r = this.id,
            n = this.scheduler;
          return null != r && (this.id = this.recycleAsyncId(n, r, t)), this.pending = !0, this.delay = t, this.id = this.id ?? this.requestAsyncId(n, this.id, t), this;
        }
        requestAsyncId(e, t, r = 0) {
          return s.intervalProvider.setInterval(e.flush.bind(e, this), r);
        }
        recycleAsyncId(e, t, r = 0) {
          if (null != r && this.delay === r && !1 === this.pending) return t;
          null != t && s.intervalProvider.clearInterval(t);
        }
        execute(e, t) {
          if (this.closed) return new Error("executing a cancelled action");
          this.pending = !1;
          const r = this._execute(e, t);
          if (r) return r;
          !1 === this.pending && null != this.id && (this.id = this.recycleAsyncId(this.scheduler, this.id, null));
        }
        _execute(e, t) {
          let r,
            n = !1;
          try {
            this.work(e);
          } catch (e) {
            n = !0, r = e || new Error("Scheduled action threw falsy error");
          }
          if (n) return this.unsubscribe(), r;
        }
        unsubscribe() {
          if (!this.closed) {
            const {
                id: e,
                scheduler: t
              } = this,
              {
                actions: r
              } = t;
            this.work = this.state = this.scheduler = null, this.pending = !1, (0, o.arrRemove)(r, this), null != e && (this.id = this.recycleAsyncId(t, e, null)), this.delay = null, super.unsubscribe();
          }
        }
      }
      t.AsyncAction = i;
    },
    5488(e, t, r) {
      "use strict";

      t.AsyncScheduler = void 0;
      const n = r(4458);
      class s extends n.Scheduler {
        actions = [];
        _active = !1;
        _scheduled;
        constructor(e, t = n.Scheduler.now) {
          super(e, t);
        }
        flush(e) {
          const {
            actions: t
          } = this;
          if (this._active) return void t.push(e);
          let r;
          this._active = !0;
          do {
            if (r = e.execute(e.state, e.delay)) break;
          } while (e = t.shift());
          if (this._active = !1, r) {
            for (; e = t.shift();) e.unsubscribe();
            throw r;
          }
        }
      }
      t.AsyncScheduler = s;
    },
    3780(e, t, r) {
      "use strict";

      t.QueueAction = void 0;
      const n = r(9651);
      class s extends n.AsyncAction {
        scheduler;
        work;
        constructor(e, t) {
          super(e, t), this.scheduler = e, this.work = t;
        }
        schedule(e, t = 0) {
          return t > 0 ? super.schedule(e, t) : (this.delay = t, this.state = e, this.scheduler.flush(this), this);
        }
        execute(e, t) {
          return t > 0 || this.closed ? super.execute(e, t) : this._execute(e, t);
        }
        requestAsyncId(e, t, r = 0) {
          return null != r && r > 0 || null == r && this.delay > 0 ? super.requestAsyncId(e, t, r) : (e.flush(this), 0);
        }
      }
      t.QueueAction = s;
    },
    6845(e, t, r) {
      "use strict";

      t.QueueScheduler = void 0;
      const n = r(5488);
      class s extends n.AsyncScheduler {}
      t.QueueScheduler = s;
    },
    5494(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.VirtualAction = t.VirtualTimeScheduler = void 0;
      const n = r(9651),
        s = r(1078),
        o = r(5488);
      class i extends o.AsyncScheduler {
        maxFrames;
        static frameTimeFactor = 10;
        frame = 0;
        index = -1;
        constructor(e = a, t = 1 / 0) {
          super(e, () => this.frame), this.maxFrames = t;
        }
        flush() {
          const {
            actions: e,
            maxFrames: t
          } = this;
          let r, n;
          for (; (n = e[0]) && n.delay <= t && (e.shift(), this.frame = n.delay, !(r = n.execute(n.state, n.delay))););
          if (r) {
            for (; n = e.shift();) n.unsubscribe();
            throw r;
          }
        }
      }
      t.VirtualTimeScheduler = i;
      class a extends n.AsyncAction {
        scheduler;
        work;
        index;
        active = !0;
        constructor(e, t, r = e.index += 1) {
          super(e, t), this.scheduler = e, this.work = t, this.index = r, this.index = e.index = r;
        }
        schedule(e, t = 0) {
          if (Number.isFinite(t)) {
            if (!this.id) return super.schedule(e, t);
            this.active = !1;
            const r = new a(this.scheduler, this.work);
            return this.add(r), r.schedule(e, t);
          }
          return s.Subscription.EMPTY;
        }
        requestAsyncId(e, t, r = 0) {
          this.delay = e.frame + r;
          const {
            actions: n
          } = e;
          return n.push(this), n.sort(a.sortActions), 1;
        }
        recycleAsyncId(e, t, r = 0) {}
        _execute(e, t) {
          if (!0 === this.active) return super._execute(e, t);
        }
        static sortActions(e, t) {
          return e.delay === t.delay ? e.index === t.index ? 0 : e.index > t.index ? 1 : -1 : e.delay > t.delay ? 1 : -1;
        }
      }
      t.VirtualAction = a;
    },
    5174(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.animationFrameScheduler = void 0;
      const n = r(1140),
        s = r(9309);
      t.animationFrameScheduler = new s.AnimationFrameScheduler(n.AnimationFrameAction);
    },
    8019(e, t, r) {
      "use strict";

      t.animationFrameProvider = void 0;
      const n = r(1078);
      t.animationFrameProvider = {
        schedule(e) {
          let r = requestAnimationFrame,
            s = cancelAnimationFrame;
          const {
            delegate: o
          } = t.animationFrameProvider;
          o && (r = o.requestAnimationFrame, s = o.cancelAnimationFrame);
          const i = r(t => {
            s = void 0, e(t);
          });
          return new n.Subscription(() => s?.(i));
        },
        requestAnimationFrame(...e) {
          const {
            delegate: r
          } = t.animationFrameProvider;
          return (r?.requestAnimationFrame || requestAnimationFrame)(...e);
        },
        cancelAnimationFrame(...e) {
          const {
            delegate: r
          } = t.animationFrameProvider;
          return (r?.cancelAnimationFrame || cancelAnimationFrame)(...e);
        },
        delegate: void 0
      };
    },
    5372(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.asapScheduler = void 0;
      const n = r(8190),
        s = r(5067);
      t.asapScheduler = new s.AsapScheduler(n.AsapAction);
    },
    2665(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.asyncScheduler = void 0;
      const n = r(9651),
        s = r(5488);
      t.asyncScheduler = new s.AsyncScheduler(n.AsyncAction);
    },
    6256(e, t) {
      "use strict";

      t.dateTimestampProvider = void 0, t.dateTimestampProvider = {
        now: () => (t.dateTimestampProvider.delegate || Date).now(),
        delegate: void 0
      };
    },
    2997(e, t, r) {
      "use strict";

      t.immediateProvider = void 0;
      const n = r(2301),
        {
          setImmediate: s,
          clearImmediate: o
        } = n.Immediate;
      t.immediateProvider = {
        setImmediate(...e) {
          const {
            delegate: r
          } = t.immediateProvider;
          return (r?.setImmediate || s)(...e);
        },
        clearImmediate(e) {
          const {
            delegate: r
          } = t.immediateProvider;
          return (r?.clearImmediate || o)(e);
        },
        delegate: void 0
      };
    },
    3553(e, t) {
      "use strict";

      t.intervalProvider = void 0, t.intervalProvider = {
        setInterval(e, r, ...n) {
          const {
            delegate: s
          } = t.intervalProvider;
          return s?.setInterval ? s.setInterval(e, r, ...n) : setInterval(e, r, ...n);
        },
        clearInterval(e) {
          const {
            delegate: r
          } = t.intervalProvider;
          return (r?.clearInterval || clearInterval)(e);
        },
        delegate: void 0
      };
    },
    9034(e, t) {
      "use strict";

      t.performanceTimestampProvider = void 0, t.performanceTimestampProvider = {
        now: () => (t.performanceTimestampProvider.delegate || performance).now(),
        delegate: void 0
      };
    },
    4534(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.queueScheduler = void 0;
      const n = r(3780),
        s = r(6845);
      t.queueScheduler = new s.QueueScheduler(n.QueueAction);
    },
    5292(e, t) {
      "use strict";

      function r() {
        return "function" == typeof Symbol && Symbol.iterator ? Symbol.iterator : "@@iterator";
      }
      t.iterator = void 0, t.iterator = r();
    },
    7270(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      });
    },
    6129(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.ArgumentOutOfRangeError = void 0;
      class r extends Error {
        constructor() {
          super("argument out of range"), this.name = "ArgumentOutOfRangeError";
        }
      }
      t.ArgumentOutOfRangeError = r;
    },
    231(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.EmptyError = void 0;
      class r extends Error {
        constructor() {
          super("no elements in sequence"), this.name = "EmptyError";
        }
      }
      t.EmptyError = r;
    },
    2301(e, t) {
      "use strict";

      t.Immediate = void 0;
      let r,
        n = 1;
      const s = {};
      function o(e) {
        return e in s && (delete s[e], !0);
      }
      t.Immediate = {
        setImmediate(e) {
          const t = n++;
          return s[t] = !0, r || (r = Promise.resolve()), r.then(() => o(t) && e()), t;
        },
        clearImmediate(e) {
          o(e);
        }
      };
    },
    5007(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.NotFoundError = void 0;
      class r extends Error {
        constructor(e) {
          super(e), this.name = "NotFoundError";
        }
      }
      t.NotFoundError = r;
    },
    5841(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.SequenceError = void 0;
      class r extends Error {
        constructor(e) {
          super(e), this.name = "SequenceError";
        }
      }
      t.SequenceError = r;
    },
    5619(e, t, r) {
      "use strict";

      t.popNumber = t.popScheduler = t.popResultSelector = void 0;
      const n = r(1078),
        s = r(2901);
      function o(e) {
        return e[e.length - 1];
      }
      t.popResultSelector = function (e) {
        return (0, n.isFunction)(o(e)) ? e.pop() : void 0;
      }, t.popScheduler = function (e) {
        return (0, s.isScheduler)(o(e)) ? e.pop() : void 0;
      }, t.popNumber = function (e, t) {
        return "number" == typeof o(e) ? e.pop() : t;
      };
    },
    6800(e, t) {
      "use strict";

      t.arrayOrObject = t.argsArgArrayOrObject = void 0;
      const {
          isArray: r
        } = Array,
        {
          getPrototypeOf: n,
          prototype: s,
          keys: o
        } = Object;
      function i(e) {
        if (r(e)) return {
          args: e,
          keys: null
        };
        if ((t = e) && "object" == typeof t && n(t) === s) {
          const t = o(e);
          return {
            args: t.map(t => e[t]),
            keys: t
          };
        }
        var t;
        return null;
      }
      t.argsArgArrayOrObject = function (e) {
        if (1 === e.length) {
          const t = i(e[0]);
          if (t) return t;
        }
        return {
          args: e,
          keys: null
        };
      }, t.arrayOrObject = i;
    },
    9031(e, t) {
      "use strict";

      t.argsOrArgArray = void 0;
      const {
        isArray: r
      } = Array;
      t.argsOrArgArray = function (e) {
        return 1 === e.length && r(e[0]) ? e[0] : e;
      };
    },
    5143(e, t) {
      "use strict";

      t.arrRemove = void 0, t.arrRemove = function (e, t) {
        if (e) {
          const r = e.indexOf(t);
          0 <= r && e.splice(r, 1);
        }
      };
    },
    845(e, t) {
      "use strict";

      t.createObject = void 0, t.createObject = function (e, t) {
        return e.reduce((e, r, n) => (e[r] = t[n], e), {});
      };
    },
    5830(e, t) {
      "use strict";

      t.executeSchedule = void 0, t.executeSchedule = function (e, t, r, n = 0, s = !1) {
        if (!e.closed) {
          const o = t.schedule((function () {
            r(), s ? e.add(this.schedule(null, n)) : this.unsubscribe();
          }), n);
          if (e.add(o), !s) return o;
        }
      };
    },
    4896(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.identity = void 0, t.identity = function (e) {
        return e;
      };
    },
    7842(e, t) {
      "use strict";

      t.isValidDate = void 0, t.isValidDate = function (e) {
        return e instanceof Date && !isNaN(e);
      };
    },
    2901(e, t, r) {
      "use strict";

      t.isScheduler = void 0;
      const n = r(1078);
      t.isScheduler = function (e) {
        return e && (0, n.isFunction)(e.schedule);
      };
    },
    5683(e, t, r) {
      "use strict";

      t.mapOneOrManyArgs = void 0;
      const n = r(8143),
        {
          isArray: s
        } = Array;
      t.mapOneOrManyArgs = function (e) {
        return (0, n.map)(t => function (e, t) {
          return s(t) ? e(...t) : e(t);
        }(e, t));
      };
    },
    4462(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.noop = void 0, t.noop = function () {};
    },
    7029(e, t) {
      "use strict";

      t.not = void 0, t.not = function (e, t) {
        return (r, n) => !e.call(t, r, n);
      };
    },
    7410(e, t) {
      "use strict";

      function r(e, t) {
        return t(e);
      }
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.pipe = void 0, t.pipe = function (...e) {
        return 1 === e.length ? e[0] : t => e.reduce(r, t);
      };
    },
    7996(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.rx = void 0;
      const n = r(1078);
      function s(e, t) {
        return t(e);
      }
      t.rx = function (e, ...t) {
        return t.reduce(s, (0, n.from)(e));
      };
    },
    91(e, t, r) {
      "use strict";

      t.Tj = void 0, t.L5 = t.TS = void 0;
      var n = r(2698);
      var s = r(7199);
      var o = r(8607);
      var i = r(2868);
      var a = r(2986);
      var c = r(4003);
      var u = r(9007);
      var l = r(3222);
      var d = r(568);
      var p = r(9455);
      var f = r(3006);
      var h = r(5663);
      var m = r(3474);
      var g = r(3301);
      var y = r(427);
      var _ = r(8254);
      var v = r(5722);
      var w = r(9263);
      var b = r(778);
      var S = r(9074);
      var k = r(7662);
      var E = r(3761);
      var x = r(6645);
      var T = r(7529);
      var I = r(9964);
      var P = r(8520);
      var O = r(1488);
      var C = r(7145);
      var A = r(3360);
      var R = r(7041);
      var $ = r(8157);
      var N = r(4591);
      var M = r(1587);
      var J = r(9730);
      var j = r(188);
      var D = r(4179);
      var F = r(6807);
      var q = r(6426);
      var U = r(9084);
      var B = r(1453);
      var z = r(8143);
      Object.defineProperty(t, "Tj", {
        enumerable: !0,
        get: function () {
          return z.map;
        }
      });
      var L = r(5250);
      var V = r(2744);
      var K = r(2279);
      var W = r(6102);
      var H = r(1207);
      var Y = r(6266);
      var Z = r(8440);
      var G = r(1261);
      var X = r(7837);
      var Q = r(6448);
      var ee = r(8442);
      var te = r(4801);
      var re = r(4171);
      var ne = r(3424);
      var se = r(8339);
      Object.defineProperty(t, "TS", {
        enumerable: !0,
        get: function () {
          return se.reduce;
        }
      });
      var oe = r(1018);
      var ie = r(3190);
      var ae = r(283);
      Object.defineProperty(t, "L5", {
        enumerable: !0,
        get: function () {
          return ae.retry;
        }
      });
      var ce = r(707);
      var ue = r(2227);
      var le = r(1334);
      var de = r(4480);
      var pe = r(9782);
      var fe = r(3054);
      var he = r(109);
      var me = r(8809);
      var ge = r(3950);
      var ye = r(3882);
      var _e = r(2572);
      var ve = r(4609);
      var we = r(4925);
      var be = r(4464);
      var Se = r(3110);
      var ke = r(711);
      var Ee = r(9402);
      var xe = r(2120);
      var Te = r(7742);
      var Ie = r(3786);
      var Pe = r(9148);
      var Oe = r(1185);
      var Ce = r(2044);
      var Ae = r(8733);
      var Re = r(5320);
      var $e = r(8613);
      var Ne = r(409);
      var Me = r(2402);
      var Je = r(5310);
      var je = r(793);
      var De = r(2471);
      var Fe = r(6661);
      var qe = r(6842);
      var Ue = r(1376);
      var Be = r(6349);
      var ze = r(8885);
      var Le = r(5826);
      var Ve = r(235);
      var Ke = r(8634);
    },
    597(e, t, r) {
      "use strict";

      const n = r(5336);
      e.exports = (e = "") => {
        const t = e.match(n);
        if (!t) return null;
        const [r, s] = t[0].replace(/#! ?/, "").split(" "),
          o = r.split("/").pop();
        return "env" === o ? s : s ? `${o} ${s}` : o;
      };
    },
    5336(e) {
      "use strict";

      e.exports = /^#!(.*)/;
    },
    8796(e, t, r) {
      const n = "win32" === process.platform || "cygwin" === process.env.OSTYPE || "msys" === process.env.OSTYPE,
        s = r(6928),
        o = n ? ";" : ":",
        i = r(6181),
        a = e => Object.assign(new Error(`not found: ${e}`), {
          code: "ENOENT"
        }),
        c = (e, t) => {
          const r = t.colon || o,
            s = e.match(/\//) || n && e.match(/\\/) ? [""] : [...(n ? [process.cwd()] : []), ...(t.path || process.env.PATH || "").split(r)],
            i = n ? t.pathExt || process.env.PATHEXT || ".EXE;.CMD;.BAT;.COM" : "",
            a = n ? i.split(r) : [""];
          return n && -1 !== e.indexOf(".") && "" !== a[0] && a.unshift(""), {
            pathEnv: s,
            pathExt: a,
            pathExtExe: i
          };
        },
        u = (e, t, r) => {
          "function" == typeof t && (r = t, t = {}), t || (t = {});
          const {
              pathEnv: n,
              pathExt: o,
              pathExtExe: u
            } = c(e, t),
            l = [],
            d = r => new Promise((o, i) => {
              if (r === n.length) return t.all && l.length ? o(l) : i(a(e));
              const c = n[r],
                u = /^".*"$/.test(c) ? c.slice(1, -1) : c,
                d = s.join(u, e),
                f = !u && /^\.[\\\/]/.test(e) ? e.slice(0, 2) + d : d;
              o(p(f, r, 0));
            }),
            p = (e, r, n) => new Promise((s, a) => {
              if (n === o.length) return s(d(r + 1));
              const c = o[n];
              i(e + c, {
                pathExt: u
              }, (o, i) => {
                if (!o && i) {
                  if (!t.all) return s(e + c);
                  l.push(e + c);
                }
                return s(p(e, r, n + 1));
              });
            });
          return r ? d(0).then(e => r(null, e), r) : d(0);
        };
      e.exports = u, u.sync = (e, t) => {
        t = t || {};
        const {
            pathEnv: r,
            pathExt: n,
            pathExtExe: o
          } = c(e, t),
          u = [];
        for (let a = 0; a < r.length; a++) {
          const c = r[a],
            l = /^".*"$/.test(c) ? c.slice(1, -1) : c,
            d = s.join(l, e),
            p = !l && /^\.[\\\/]/.test(e) ? e.slice(0, 2) + d : d;
          for (let e = 0; e < n.length; e++) {
            const r = p + n[e];
            try {
              if (i.sync(r, {
                pathExt: o
              })) {
                if (!t.all) return r;
                u.push(r);
              }
            } catch (e) {}
          }
        }
        if (t.all && u.length) return u;
        if (t.nothrow) return null;
        throw a(e);
      };
    },
    5317(e) {
      "use strict";

      e.exports = require("child_process");
    },
    6982(e) {
      "use strict";

      e.exports = require("crypto");
    },
    9896(e) {
      "use strict";

      e.exports = require("fs");
    },
    1421(e) {
      "use strict";

      e.exports = require("node:child_process");
    },
    7598(e) {
      "use strict";

      e.exports = require("node:crypto");
    },
    3024(e) {
      "use strict";

      e.exports = require("node:fs");
    },
    1455(e) {
      "use strict";

      e.exports = require("node:fs/promises");
    },
    8161(e) {
      "use strict";

      e.exports = require("node:os");
    },
    6760(e) {
      "use strict";

      e.exports = require("node:path");
    },
    7075(e) {
      "use strict";

      e.exports = require("node:stream");
    },
    6928(e) {
      "use strict";

      e.exports = require("path");
    },
    4526(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.BinaryReader = t.BinaryWriter = t.WireType = void 0;
      const n = r(5629),
        s = r(3401),
        o = r(7727);
      var i;
      !function (e) {
        e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32";
      }(i || (t.WireType = i = {}));
      t.BinaryWriter = class {
        constructor(e) {
          this.stack = [], this.textEncoder = null != e ? e : new TextEncoder(), this.chunks = [], this.buf = [];
        }
        finish() {
          this.chunks.push(new Uint8Array(this.buf));
          let e = 0;
          for (let t = 0; t < this.chunks.length; t++) e += this.chunks[t].length;
          let t = new Uint8Array(e),
            r = 0;
          for (let e = 0; e < this.chunks.length; e++) t.set(this.chunks[e], r), r += this.chunks[e].length;
          return this.chunks = [], t;
        }
        fork() {
          return this.stack.push({
            chunks: this.chunks,
            buf: this.buf
          }), this.chunks = [], this.buf = [], this;
        }
        join() {
          let e = this.finish(),
            t = this.stack.pop();
          if (!t) throw new Error("invalid state, fork stack empty");
          return this.chunks = t.chunks, this.buf = t.buf, this.uint32(e.byteLength), this.raw(e);
        }
        tag(e, t) {
          return this.uint32((e << 3 | t) >>> 0);
        }
        raw(e) {
          return this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []), this.chunks.push(e), this;
        }
        uint32(e) {
          for ((0, s.assertUInt32)(e); e > 127;) this.buf.push(127 & e | 128), e >>>= 7;
          return this.buf.push(e), this;
        }
        int32(e) {
          return (0, s.assertInt32)(e), (0, n.varint32write)(e, this.buf), this;
        }
        bool(e) {
          return this.buf.push(e ? 1 : 0), this;
        }
        bytes(e) {
          return this.uint32(e.byteLength), this.raw(e);
        }
        string(e) {
          let t = this.textEncoder.encode(e);
          return this.uint32(t.byteLength), this.raw(t);
        }
        float(e) {
          (0, s.assertFloat32)(e);
          let t = new Uint8Array(4);
          return new DataView(t.buffer).setFloat32(0, e, !0), this.raw(t);
        }
        double(e) {
          let t = new Uint8Array(8);
          return new DataView(t.buffer).setFloat64(0, e, !0), this.raw(t);
        }
        fixed32(e) {
          (0, s.assertUInt32)(e);
          let t = new Uint8Array(4);
          return new DataView(t.buffer).setUint32(0, e, !0), this.raw(t);
        }
        sfixed32(e) {
          (0, s.assertInt32)(e);
          let t = new Uint8Array(4);
          return new DataView(t.buffer).setInt32(0, e, !0), this.raw(t);
        }
        sint32(e) {
          return (0, s.assertInt32)(e), e = (e << 1 ^ e >> 31) >>> 0, (0, n.varint32write)(e, this.buf), this;
        }
        sfixed64(e) {
          let t = new Uint8Array(8),
            r = new DataView(t.buffer),
            n = o.protoInt64.enc(e);
          return r.setInt32(0, n.lo, !0), r.setInt32(4, n.hi, !0), this.raw(t);
        }
        fixed64(e) {
          let t = new Uint8Array(8),
            r = new DataView(t.buffer),
            n = o.protoInt64.uEnc(e);
          return r.setInt32(0, n.lo, !0), r.setInt32(4, n.hi, !0), this.raw(t);
        }
        int64(e) {
          let t = o.protoInt64.enc(e);
          return (0, n.varint64write)(t.lo, t.hi, this.buf), this;
        }
        sint64(e) {
          let t = o.protoInt64.enc(e),
            r = t.hi >> 31,
            s = t.lo << 1 ^ r,
            i = (t.hi << 1 | t.lo >>> 31) ^ r;
          return (0, n.varint64write)(s, i, this.buf), this;
        }
        uint64(e) {
          let t = o.protoInt64.uEnc(e);
          return (0, n.varint64write)(t.lo, t.hi, this.buf), this;
        }
      };
      t.BinaryReader = class {
        constructor(e, t) {
          this.varint64 = n.varint64read, this.uint32 = n.varint32read, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = null != t ? t : new TextDecoder();
        }
        tag() {
          let e = this.uint32(),
            t = e >>> 3,
            r = 7 & e;
          if (t <= 0 || r < 0 || r > 5) throw new Error("illegal tag: field no " + t + " wire type " + r);
          return [t, r];
        }
        skip(e, t) {
          let r = this.pos;
          switch (e) {
            case i.Varint:
              for (; 128 & this.buf[this.pos++];);
              break;
            case i.Bit64:
              this.pos += 4;
            case i.Bit32:
              this.pos += 4;
              break;
            case i.LengthDelimited:
              let r = this.uint32();
              this.pos += r;
              break;
            case i.StartGroup:
              for (;;) {
                const [e, r] = this.tag();
                if (r === i.EndGroup) {
                  if (void 0 !== t && e !== t) throw new Error("invalid end group tag");
                  break;
                }
                this.skip(r, e);
              }
              break;
            default:
              throw new Error("cant skip wire type " + e);
          }
          return this.assertBounds(), this.buf.subarray(r, this.pos);
        }
        assertBounds() {
          if (this.pos > this.len) throw new RangeError("premature EOF");
        }
        int32() {
          return 0 | this.uint32();
        }
        sint32() {
          let e = this.uint32();
          return e >>> 1 ^ -(1 & e);
        }
        int64() {
          return o.protoInt64.dec(...this.varint64());
        }
        uint64() {
          return o.protoInt64.uDec(...this.varint64());
        }
        sint64() {
          let [e, t] = this.varint64(),
            r = -(1 & e);
          return e = (e >>> 1 | (1 & t) << 31) ^ r, t = t >>> 1 ^ r, o.protoInt64.dec(e, t);
        }
        bool() {
          let [e, t] = this.varint64();
          return 0 !== e || 0 !== t;
        }
        fixed32() {
          return this.view.getUint32((this.pos += 4) - 4, !0);
        }
        sfixed32() {
          return this.view.getInt32((this.pos += 4) - 4, !0);
        }
        fixed64() {
          return o.protoInt64.uDec(this.sfixed32(), this.sfixed32());
        }
        sfixed64() {
          return o.protoInt64.dec(this.sfixed32(), this.sfixed32());
        }
        float() {
          return this.view.getFloat32((this.pos += 4) - 4, !0);
        }
        double() {
          return this.view.getFloat64((this.pos += 8) - 8, !0);
        }
        bytes() {
          let e = this.uint32(),
            t = this.pos;
          return this.pos += e, this.assertBounds(), this.buf.subarray(t, t + e);
        }
        string() {
          return this.textDecoder.decode(this.bytes());
        }
      };
    },
    6667(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.codegenInfo = void 0;
      const n = r(2883),
        s = r(3721),
        o = r(4498),
        i = r(9125),
        a = "@bufbuild/protobuf";
      t.codegenInfo = {
        packageName: "@bufbuild/protobuf",
        localName: n.localName,
        reifyWkt: i.reifyWkt,
        getUnwrappedFieldType: s.getUnwrappedFieldType,
        scalarDefaultValue: o.scalarZeroValue,
        scalarZeroValue: o.scalarZeroValue,
        safeIdentifier: n.safeIdentifier,
        safeObjectProperty: n.safeObjectProperty,
        symbols: {
          proto2: {
            typeOnly: !1,
            privateImportPath: "./proto2.js",
            publicImportPath: a
          },
          proto3: {
            typeOnly: !1,
            privateImportPath: "./proto3.js",
            publicImportPath: a
          },
          Message: {
            typeOnly: !1,
            privateImportPath: "./message.js",
            publicImportPath: a
          },
          PartialMessage: {
            typeOnly: !0,
            privateImportPath: "./message.js",
            publicImportPath: a
          },
          PlainMessage: {
            typeOnly: !0,
            privateImportPath: "./message.js",
            publicImportPath: a
          },
          FieldList: {
            typeOnly: !0,
            privateImportPath: "./field-list.js",
            publicImportPath: a
          },
          MessageType: {
            typeOnly: !0,
            privateImportPath: "./message-type.js",
            publicImportPath: a
          },
          Extension: {
            typeOnly: !0,
            privateImportPath: "./extension.js",
            publicImportPath: a
          },
          BinaryReadOptions: {
            typeOnly: !0,
            privateImportPath: "./binary-format.js",
            publicImportPath: a
          },
          BinaryWriteOptions: {
            typeOnly: !0,
            privateImportPath: "./binary-format.js",
            publicImportPath: a
          },
          JsonReadOptions: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: a
          },
          JsonWriteOptions: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: a
          },
          JsonValue: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: a
          },
          JsonObject: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: a
          },
          protoDouble: {
            typeOnly: !1,
            privateImportPath: "./proto-double.js",
            publicImportPath: a
          },
          protoInt64: {
            typeOnly: !1,
            privateImportPath: "./proto-int64.js",
            publicImportPath: a
          },
          ScalarType: {
            typeOnly: !1,
            privateImportPath: "./scalar.js",
            publicImportPath: a
          },
          LongType: {
            typeOnly: !1,
            privateImportPath: "./scalar.js",
            publicImportPath: a
          },
          MethodKind: {
            typeOnly: !1,
            privateImportPath: "./service-type.js",
            publicImportPath: a
          },
          MethodIdempotency: {
            typeOnly: !1,
            privateImportPath: "./service-type.js",
            publicImportPath: a
          },
          IMessageTypeRegistry: {
            typeOnly: !0,
            privateImportPath: "./type-registry.js",
            publicImportPath: a
          }
        },
        wktSourceFiles: ["google/protobuf/compiler/plugin.proto", "google/protobuf/any.proto", "google/protobuf/api.proto", "google/protobuf/descriptor.proto", "google/protobuf/duration.proto", "google/protobuf/empty.proto", "google/protobuf/field_mask.proto", "google/protobuf/source_context.proto", "google/protobuf/struct.proto", "google/protobuf/timestamp.proto", "google/protobuf/type.proto", "google/protobuf/wrappers.proto"]
      };
    }