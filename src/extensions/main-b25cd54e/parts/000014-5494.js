5494(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.VirtualAction = a.VirtualTimeScheduler = void 0;
      const s = n(9651),
        o = n(1078),
        r = n(5488);
      class t extends r.AsyncScheduler {
        maxFrames;
        static frameTimeFactor = 10;
        frame = 0;
        index = -1;
        constructor(e = i, a = 1 / 0) {
          super(e, () => this.frame), this.maxFrames = a;
        }
        flush() {
          const {
            actions: e,
            maxFrames: a
          } = this;
          let n, s;
          for (; (s = e[0]) && s.delay <= a && (e.shift(), this.frame = s.delay, !(n = s.execute(s.state, s.delay))););
          if (n) {
            for (; s = e.shift();) s.unsubscribe();
            throw n;
          }
        }
      }
      a.VirtualTimeScheduler = t;
      class i extends s.AsyncAction {
        scheduler;
        work;
        index;
        active = !0;
        constructor(e, a, n = e.index += 1) {
          super(e, a), this.scheduler = e, this.work = a, this.index = n, this.index = e.index = n;
        }
        schedule(e, a = 0) {
          if (Number.isFinite(a)) {
            if (!this.id) return super.schedule(e, a);
            this.active = !1;
            const n = new i(this.scheduler, this.work);
            return this.add(n), n.schedule(e, a);
          }
          return o.Subscription.EMPTY;
        }
        requestAsyncId(e, a, n = 0) {
          this.delay = e.frame + n;
          const {
            actions: s
          } = e;
          return s.push(this), s.sort(i.sortActions), 1;
        }
        recycleAsyncId(e, a, n = 0) {}
        _execute(e, a) {
          if (!0 === this.active) return super._execute(e, a);
        }
        static sortActions(e, a) {
          return e.delay === a.delay ? e.index === a.index ? 0 : e.index > a.index ? 1 : -1 : e.delay > a.delay ? 1 : -1;
        }
      }
      a.VirtualAction = i;
    },
    5174(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.animationFrameScheduler = void 0;
      const s = n(1140),
        o = n(9309);
      a.animationFrameScheduler = new o.AnimationFrameScheduler(s.AnimationFrameAction);
    },
    8019(e, a, n) {
      a.animationFrameProvider = void 0;
      const s = n(1078);
      a.animationFrameProvider = {
        schedule(e) {
          let n = requestAnimationFrame,
            o = cancelAnimationFrame;
          const {
            delegate: r
          } = a.animationFrameProvider;
          r && (n = r.requestAnimationFrame, o = r.cancelAnimationFrame);
          const t = n(a => {
            o = void 0, e(a);
          });
          return new s.Subscription(() => o?.(t));
        },
        requestAnimationFrame(...e) {
          const {
            delegate: n
          } = a.animationFrameProvider;
          return (n?.requestAnimationFrame || requestAnimationFrame)(...e);
        },
        cancelAnimationFrame(...e) {
          const {
            delegate: n
          } = a.animationFrameProvider;
          return (n?.cancelAnimationFrame || cancelAnimationFrame)(...e);
        },
        delegate: void 0
      };
    },
    5372(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.asapScheduler = void 0;
      const s = n(8190),
        o = n(5067);
      a.asapScheduler = new o.AsapScheduler(s.AsapAction);
    },
    2665(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.asyncScheduler = void 0;
      const s = n(9651),
        o = n(5488);
      a.asyncScheduler = new o.AsyncScheduler(s.AsyncAction);
    },
    6256(e, a) {
      a.dateTimestampProvider = void 0, a.dateTimestampProvider = {
        now: () => (a.dateTimestampProvider.delegate || Date).now(),
        delegate: void 0
      };
    },
    2997(e, a, n) {
      a.immediateProvider = void 0;
      const s = n(2301),
        {
          setImmediate: o,
          clearImmediate: r
        } = s.Immediate;
      a.immediateProvider = {
        setImmediate(...e) {
          const {
            delegate: n
          } = a.immediateProvider;
          return (n?.setImmediate || o)(...e);
        },
        clearImmediate(e) {
          const {
            delegate: n
          } = a.immediateProvider;
          return (n?.clearImmediate || r)(e);
        },
        delegate: void 0
      };
    },
    3553(e, a) {
      a.intervalProvider = void 0, a.intervalProvider = {
        setInterval(e, n, ...s) {
          const {
            delegate: o
          } = a.intervalProvider;
          return o?.setInterval ? o.setInterval(e, n, ...s) : setInterval(e, n, ...s);
        },
        clearInterval(e) {
          const {
            delegate: n
          } = a.intervalProvider;
          return (n?.clearInterval || clearInterval)(e);
        },
        delegate: void 0
      };
    },
    9034(e, a) {
      a.performanceTimestampProvider = void 0, a.performanceTimestampProvider = {
        now: () => (a.performanceTimestampProvider.delegate || performance).now(),
        delegate: void 0
      };
    },
    4534(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.queueScheduler = void 0;
      const s = n(3780),
        o = n(6845);
      a.queueScheduler = new o.QueueScheduler(s.QueueAction);
    },
    5292(e, a) {
      function n() {
        return "function" == typeof Symbol && Symbol.iterator ? Symbol.iterator : "@@iterator";
      }
      a.iterator = void 0, a.iterator = n();
    },
    7270(e, a) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      });
    },
    6129(e, a) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.ArgumentOutOfRangeError = void 0;
      class n extends Error {
        constructor() {
          super("argument out of range"), this.name = "ArgumentOutOfRangeError";
        }
      }
      a.ArgumentOutOfRangeError = n;
    },
    231(e, a) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.EmptyError = void 0;
      class n extends Error {
        constructor() {
          super("no elements in sequence"), this.name = "EmptyError";
        }
      }
      a.EmptyError = n;
    },
    2301(e, a) {
      a.Immediate = void 0;
      let n,
        s = 1;
      const o = {};
      function r(e) {
        return e in o && (delete o[e], !0);
      }
      a.Immediate = {
        setImmediate(e) {
          const a = s++;
          return o[a] = !0, n || (n = Promise.resolve()), n.then(() => r(a) && e()), a;
        },
        clearImmediate(e) {
          r(e);
        }
      };
    },
    5007(e, a) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.NotFoundError = void 0;
      class n extends Error {
        constructor(e) {
          super(e), this.name = "NotFoundError";
        }
      }
      a.NotFoundError = n;
    },
    5841(e, a) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.SequenceError = void 0;
      class n extends Error {
        constructor(e) {
          super(e), this.name = "SequenceError";
        }
      }
      a.SequenceError = n;
    },
    5619(e, a, n) {
      a.popNumber = a.popScheduler = a.popResultSelector = void 0;
      const s = n(1078),
        o = n(2901);
      function r(e) {
        return e[e.length - 1];
      }
      a.popResultSelector = function (e) {
        return (0, s.isFunction)(r(e)) ? e.pop() : void 0;
      }, a.popScheduler = function (e) {
        return (0, o.isScheduler)(r(e)) ? e.pop() : void 0;
      }, a.popNumber = function (e, a) {
        return "number" == typeof r(e) ? e.pop() : a;
      };
    },
    6800(e, a) {
      a.arrayOrObject = a.argsArgArrayOrObject = void 0;
      const {
          isArray: n
        } = Array,
        {
          getPrototypeOf: s,
          prototype: o,
          keys: r
        } = Object;
      function t(e) {
        if (n(e)) return {
          args: e,
          keys: null
        };
        if ((a = e) && "object" == typeof a && s(a) === o) {
          const a = r(e);
          return {
            args: a.map(a => e[a]),
            keys: a
          };
        }
        var a;
        return null;
      }
      a.argsArgArrayOrObject = function (e) {
        if (1 === e.length) {
          const a = t(e[0]);
          if (a) return a;
        }
        return {
          args: e,
          keys: null
        };
      }, a.arrayOrObject = t;
    },
    9031(e, a) {
      a.argsOrArgArray = void 0;
      const {
        isArray: n
      } = Array;
      a.argsOrArgArray = function (e) {
        return 1 === e.length && n(e[0]) ? e[0] : e;
      };
    },
    5143(e, a) {
      a.arrRemove = void 0, a.arrRemove = function (e, a) {
        if (e) {
          const n = e.indexOf(a);
          0 <= n && e.splice(n, 1);
        }
      };
    },
    845(e, a) {
      a.createObject = void 0, a.createObject = function (e, a) {
        return e.reduce((e, n, s) => (e[n] = a[s], e), {});
      };
    },
    5830(e, a) {
      a.executeSchedule = void 0, a.executeSchedule = function (e, a, n, s = 0, o = !1) {
        if (!e.closed) {
          const r = a.schedule((function () {
            n(), o ? e.add(this.schedule(null, s)) : this.unsubscribe();
          }), s);
          if (e.add(r), !o) return r;
        }
      };
    },
    4896(e, a) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.identity = void 0, a.identity = function (e) {
        return e;
      };
    },
    7842(e, a) {
      a.isValidDate = void 0, a.isValidDate = function (e) {
        return e instanceof Date && !isNaN(e);
      };
    },
    2901(e, a, n) {
      a.isScheduler = void 0;
      const s = n(1078);
      a.isScheduler = function (e) {
        return e && (0, s.isFunction)(e.schedule);
      };
    },
    5683(e, a, n) {
      a.mapOneOrManyArgs = void 0;
      const s = n(8143),
        {
          isArray: o
        } = Array;
      a.mapOneOrManyArgs = function (e) {
        return (0, s.map)(a => function (e, a) {
          return o(a) ? e(...a) : e(a);
        }(e, a));
      };
    },
    4462(e, a) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.noop = void 0, a.noop = function () {};
    },
    7029(e, a) {
      a.not = void 0, a.not = function (e, a) {
        return (n, s) => !e.call(a, n, s);
      };
    },
    7410(e, a) {
      function n(e, a) {
        return a(e);
      }
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.pipe = void 0, a.pipe = function (...e) {
        return 1 === e.length ? e[0] : a => e.reduce(n, a);
      };
    },
    7996(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.rx = void 0;
      const s = n(1078);
      function o(e, a) {
        return a(e);
      }
      a.rx = function (e, ...a) {
        return a.reduce(o, (0, s.from)(e));
      };
    },
    4526(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.BinaryReader = a.BinaryWriter = a.WireType = void 0;
      const s = n(5629),
        o = n(3401),
        r = n(7727);
      var t;
      !function (e) {
        e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32";
      }(t || (a.WireType = t = {}));
      a.BinaryWriter = class {
        constructor(e) {
          this.stack = [], this.textEncoder = null != e ? e : new TextEncoder(), this.chunks = [], this.buf = [];
        }
        finish() {
          this.chunks.push(new Uint8Array(this.buf));
          let e = 0;
          for (let a = 0; a < this.chunks.length; a++) e += this.chunks[a].length;
          let a = new Uint8Array(e),
            n = 0;
          for (let e = 0; e < this.chunks.length; e++) a.set(this.chunks[e], n), n += this.chunks[e].length;
          return this.chunks = [], a;
        }
        fork() {
          return this.stack.push({
            chunks: this.chunks,
            buf: this.buf
          }), this.chunks = [], this.buf = [], this;
        }
        join() {
          let e = this.finish(),
            a = this.stack.pop();
          if (!a) throw new Error("invalid state, fork stack empty");
          return this.chunks = a.chunks, this.buf = a.buf, this.uint32(e.byteLength), this.raw(e);
        }
        tag(e, a) {
          return this.uint32((e << 3 | a) >>> 0);
        }
        raw(e) {
          return this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []), this.chunks.push(e), this;
        }
        uint32(e) {
          for ((0, o.assertUInt32)(e); e > 127;) this.buf.push(127 & e | 128), e >>>= 7;
          return this.buf.push(e), this;
        }
        int32(e) {
          return (0, o.assertInt32)(e), (0, s.varint32write)(e, this.buf), this;
        }
        bool(e) {
          return this.buf.push(e ? 1 : 0), this;
        }
        bytes(e) {
          return this.uint32(e.byteLength), this.raw(e);
        }
        string(e) {
          let a = this.textEncoder.encode(e);
          return this.uint32(a.byteLength), this.raw(a);
        }
        float(e) {
          (0, o.assertFloat32)(e);
          let a = new Uint8Array(4);
          return new DataView(a.buffer).setFloat32(0, e, !0), this.raw(a);
        }
        double(e) {
          let a = new Uint8Array(8);
          return new DataView(a.buffer).setFloat64(0, e, !0), this.raw(a);
        }
        fixed32(e) {
          (0, o.assertUInt32)(e);
          let a = new Uint8Array(4);
          return new DataView(a.buffer).setUint32(0, e, !0), this.raw(a);
        }
        sfixed32(e) {
          (0, o.assertInt32)(e);
          let a = new Uint8Array(4);
          return new DataView(a.buffer).setInt32(0, e, !0), this.raw(a);
        }
        sint32(e) {
          return (0, o.assertInt32)(e), e = (e << 1 ^ e >> 31) >>> 0, (0, s.varint32write)(e, this.buf), this;
        }
        sfixed64(e) {
          let a = new Uint8Array(8),
            n = new DataView(a.buffer),
            s = r.protoInt64.enc(e);
          return n.setInt32(0, s.lo, !0), n.setInt32(4, s.hi, !0), this.raw(a);
        }
        fixed64(e) {
          let a = new Uint8Array(8),
            n = new DataView(a.buffer),
            s = r.protoInt64.uEnc(e);
          return n.setInt32(0, s.lo, !0), n.setInt32(4, s.hi, !0), this.raw(a);
        }
        int64(e) {
          let a = r.protoInt64.enc(e);
          return (0, s.varint64write)(a.lo, a.hi, this.buf), this;
        }
        sint64(e) {
          let a = r.protoInt64.enc(e),
            n = a.hi >> 31,
            o = a.lo << 1 ^ n,
            t = (a.hi << 1 | a.lo >>> 31) ^ n;
          return (0, s.varint64write)(o, t, this.buf), this;
        }
        uint64(e) {
          let a = r.protoInt64.uEnc(e);
          return (0, s.varint64write)(a.lo, a.hi, this.buf), this;
        }
      };
      a.BinaryReader = class {
        constructor(e, a) {
          this.varint64 = s.varint64read, this.uint32 = s.varint32read, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = null != a ? a : new TextDecoder();
        }
        tag() {
          let e = this.uint32(),
            a = e >>> 3,
            n = 7 & e;
          if (a <= 0 || n < 0 || n > 5) throw new Error("illegal tag: field no " + a + " wire type " + n);
          return [a, n];
        }
        skip(e, a) {
          let n = this.pos;
          switch (e) {
            case t.Varint:
              for (; 128 & this.buf[this.pos++];);
              break;
            case t.Bit64:
              this.pos += 4;
            case t.Bit32:
              this.pos += 4;
              break;
            case t.LengthDelimited:
              let n = this.uint32();
              this.pos += n;
              break;
            case t.StartGroup:
              for (;;) {
                const [e, n] = this.tag();
                if (n === t.EndGroup) {
                  if (void 0 !== a && e !== a) throw new Error("invalid end group tag");
                  break;
                }
                this.skip(n, e);
              }
              break;
            default:
              throw new Error("cant skip wire type " + e);
          }
          return this.assertBounds(), this.buf.subarray(n, this.pos);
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
          return r.protoInt64.dec(...this.varint64());
        }
        uint64() {
          return r.protoInt64.uDec(...this.varint64());
        }
        sint64() {
          let [e, a] = this.varint64(),
            n = -(1 & e);
          return e = (e >>> 1 | (1 & a) << 31) ^ n, a = a >>> 1 ^ n, r.protoInt64.dec(e, a);
        }
        bool() {
          let [e, a] = this.varint64();
          return 0 !== e || 0 !== a;
        }
        fixed32() {
          return this.view.getUint32((this.pos += 4) - 4, !0);
        }
        sfixed32() {
          return this.view.getInt32((this.pos += 4) - 4, !0);
        }
        fixed64() {
          return r.protoInt64.uDec(this.sfixed32(), this.sfixed32());
        }
        sfixed64() {
          return r.protoInt64.dec(this.sfixed32(), this.sfixed32());
        }
        float() {
          return this.view.getFloat32((this.pos += 4) - 4, !0);
        }
        double() {
          return this.view.getFloat64((this.pos += 8) - 8, !0);
        }
        bytes() {
          let e = this.uint32(),
            a = this.pos;
          return this.pos += e, this.assertBounds(), this.buf.subarray(a, a + e);
        }
        string() {
          return this.textDecoder.decode(this.bytes());
        }
      };
    },
    6667(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.codegenInfo = void 0;
      const s = n(2883),
        o = n(3721),
        r = n(4498),
        t = n(9125),
        i = "@bufbuild/protobuf";
      a.codegenInfo = {
        packageName: "@bufbuild/protobuf",
        localName: s.localName,
        reifyWkt: t.reifyWkt,
        getUnwrappedFieldType: o.getUnwrappedFieldType,
        scalarDefaultValue: r.scalarZeroValue,
        scalarZeroValue: r.scalarZeroValue,
        safeIdentifier: s.safeIdentifier,
        safeObjectProperty: s.safeObjectProperty,
        symbols: {
          proto2: {
            typeOnly: !1,
            privateImportPath: "./proto2.js",
            publicImportPath: i
          },
          proto3: {
            typeOnly: !1,
            privateImportPath: "./proto3.js",
            publicImportPath: i
          },
          Message: {
            typeOnly: !1,
            privateImportPath: "./message.js",
            publicImportPath: i
          },
          PartialMessage: {
            typeOnly: !0,
            privateImportPath: "./message.js",
            publicImportPath: i
          },
          PlainMessage: {
            typeOnly: !0,
            privateImportPath: "./message.js",
            publicImportPath: i
          },
          FieldList: {
            typeOnly: !0,
            privateImportPath: "./field-list.js",
            publicImportPath: i
          },
          MessageType: {
            typeOnly: !0,
            privateImportPath: "./message-type.js",
            publicImportPath: i
          },
          Extension: {
            typeOnly: !0,
            privateImportPath: "./extension.js",
            publicImportPath: i
          },
          BinaryReadOptions: {
            typeOnly: !0,
            privateImportPath: "./binary-format.js",
            publicImportPath: i
          },
          BinaryWriteOptions: {
            typeOnly: !0,
            privateImportPath: "./binary-format.js",
            publicImportPath: i
          },
          JsonReadOptions: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: i
          },
          JsonWriteOptions: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: i
          },
          JsonValue: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: i
          },
          JsonObject: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: i
          },
          protoDouble: {
            typeOnly: !1,
            privateImportPath: "./proto-double.js",
            publicImportPath: i
          },
          protoInt64: {
            typeOnly: !1,
            privateImportPath: "./proto-int64.js",
            publicImportPath: i
          },
          ScalarType: {
            typeOnly: !1,
            privateImportPath: "./scalar.js",
            publicImportPath: i
          },
          LongType: {
            typeOnly: !1,
            privateImportPath: "./scalar.js",
            publicImportPath: i
          },
          MethodKind: {
            typeOnly: !1,
            privateImportPath: "./service-type.js",
            publicImportPath: i
          },
          MethodIdempotency: {
            typeOnly: !1,
            privateImportPath: "./service-type.js",
            publicImportPath: i
          },
          IMessageTypeRegistry: {
            typeOnly: !0,
            privateImportPath: "./type-registry.js",
            publicImportPath: i
          }
        },
        wktSourceFiles: ["google/protobuf/compiler/plugin.proto", "google/protobuf/any.proto", "google/protobuf/api.proto", "google/protobuf/descriptor.proto", "google/protobuf/duration.proto", "google/protobuf/empty.proto", "google/protobuf/field_mask.proto", "google/protobuf/source_context.proto", "google/protobuf/struct.proto", "google/protobuf/timestamp.proto", "google/protobuf/type.proto", "google/protobuf/wrappers.proto"]
      };
    }