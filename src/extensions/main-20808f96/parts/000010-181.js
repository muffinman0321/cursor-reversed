181(e, t, n) {
      t.computeLinesDiff = async function (e) {
        const t = i.linesDiffComputers.getDefault().computeDiff(e.original, e.modified, {
          ignoreTrimWhitespace: e.ignoreTrimWhitespace,
          computeMoves: !1,
          maxComputationTimeMs: e.maxComputationTimeMs,
          shouldGracefullyFallBackOnTimeout: !0,
          skipDiffRefinement: e.skipDiffRefinement
        });
        return {
          changes: t.changes.map(e => ({
            originalRange: {
              startLineNumberOneIndexed: e.original.startLineNumber,
              endLineNumberExclusiveOneIndexed: e.original.endLineNumberExclusive
            },
            modifiedRange: {
              startLineNumberOneIndexed: e.modified.startLineNumber,
              endLineNumberExclusiveOneIndexed: e.modified.endLineNumberExclusive
            }
          })),
          timedOut: t.hitTimeout
        };
      };
      const i = n(648);
    },
    834(e, t, n) {
      t.numberComparator = void 0, t.equals = function (e, t, n = (e, t) => e === t) {
        if (e === t) return !0;
        if (!e || !t) return !1;
        if (e.length !== t.length) return !1;
        for (let i = 0, r = e.length; i < r; i++) if (!n(e[i], t[i])) return !1;
        return !0;
      }, t.groupAdjacentBy = function* (e, t) {
        let n, i;
        for (const r of e) void 0 !== i && t(i, r) ? n.push(r) : (n && (yield n), n = [r]), i = r;
        n && (yield n);
      }, t.forEachAdjacent = function (e, t) {
        for (let n = 0; n <= e.length; n++) t(0 === n ? void 0 : e[n - 1], n === e.length ? void 0 : e[n]);
      }, t.forEachWithNeighbors = function (e, t) {
        for (let n = 0; n < e.length; n++) t(0 === n ? void 0 : e[n - 1], e[n], n + 1 === e.length ? void 0 : e[n + 1]);
      }, t.pushMany = function (e, t) {
        for (const n of t) e.push(n);
      }, t.compareBy = function (e, t) {
        return (n, i) => t(e(n), e(i));
      }, t.reverseOrder = function (e) {
        return (t, n) => -e(t, n);
      };
      const i = n(969),
        r = n(59);
      function s(e, t) {
        let n = 0,
          i = e - 1;
        for (; n <= i;) {
          const e = (n + i) / 2 | 0,
            r = t(e);
          if (r < 0) n = e + 1;else {
            if (!(r > 0)) return e;
            i = e - 1;
          }
        }
        return -(n + 1);
      }
      function o(e, t, n) {
        const i = [];
        function r(e, t, n) {
          if (0 === t && 0 === n.length) return;
          const r = i[i.length - 1];
          r && r.start + r.deleteCount === e ? (r.deleteCount += t, r.toInsert.push(...n)) : i.push({
            start: e,
            deleteCount: t,
            toInsert: n
          });
        }
        let s = 0,
          o = 0;
        for (;;) {
          if (s === e.length) {
            r(s, 0, t.slice(o));
            break;
          }
          if (o === t.length) {
            r(s, e.length - s, []);
            break;
          }
          const i = e[s],
            a = t[o],
            u = n(i, a);
          0 === u ? (s += 1, o += 1) : u < 0 ? (r(s, 1, []), s += 1) : u > 0 && (r(s, 0, [a]), o += 1);
        }
        return i;
      }
      function a(e, t, n, r, s) {
        for (const o = n.length; r < s; r++) {
          const s = e[r];
          if (t(s, n[o - 1]) < 0) {
            n.pop();
            const e = (0, i.findFirstIdxMonotonousOrArrLen)(n, e => t(s, e) < 0);
            n.splice(e, 0, s);
          }
        }
      }
      function u(e, t) {
        const n = e.indexOf(t);
        if (n > -1) return e.splice(n, 1), t;
      }
      function l(e, t, n) {
        const i = h(e, t),
          r = e.length,
          s = n.length;
        e.length = r + s;
        for (let t = r - 1; t >= i; t--) e[t + s] = e[t];
        for (let t = 0; t < s; t++) e[t + i] = n[t];
      }
      function h(e, t) {
        return t < 0 ? Math.max(t + e.length, 0) : Math.min(t, e.length);
      }
      var c;
      !function (e) {
        e.isLessThan = function (e) {
          return e < 0;
        }, e.isLessThanOrEqual = function (e) {
          return e <= 0;
        }, e.isGreaterThan = function (e) {
          return e > 0;
        }, e.isNeitherLessOrGreaterThan = function (e) {
          return 0 === e;
        }, e.greaterThan = 1, e.lessThan = -1, e.neitherLessOrGreaterThan = 0;
      }(c || (c = {}));
      t.numberComparator = (e, t) => e - t;
      class f {
        static {
          this.empty = new f(e => {});
        }
        constructor(e) {
          this.iterate = e;
        }
        forEach(e) {
          this.iterate(t => (e(t), !0));
        }
        toArray() {
          const e = [];
          return this.iterate(t => (e.push(t), !0)), e;
        }
        filter(e) {
          return new f(t => this.iterate(n => !e(n) || t(n)));
        }
        map(e) {
          return new f(t => this.iterate(n => t(e(n))));
        }
        some(e) {
          let t = !1;
          return this.iterate(n => (t = e(n), !t)), t;
        }
        findFirst(e) {
          let t;
          return this.iterate(n => !e(n) || (t = n, !1)), t;
        }
        findLast(e) {
          let t;
          return this.iterate(n => (e(n) && (t = n), !0)), t;
        }
        findLastMaxBy(e) {
          let t,
            n = !0;
          return this.iterate(i => ((n || c.isGreaterThan(e(i, t))) && (n = !1, t = i), !0)), t;
        }
      }
      class d {
        constructor(e) {
          this._indexMap = e;
        }
        static createSortPermutation(e, t) {
          const n = Array.from(e.keys()).sort((n, i) => t(e[n], e[i]));
          return new d(n);
        }
        apply(e) {
          return e.map((t, n) => e[this._indexMap[n]]);
        }
        inverse() {
          const e = this._indexMap.slice();
          for (let t = 0; t < this._indexMap.length; t++) e[this._indexMap[t]] = t;
          return new d(e);
        }
      }
    },
    969(e, t) {
      function n(e, t, n = e.length - 1) {
        for (let i = n; i >= 0; i--) {
          if (t(e[i])) return i;
        }
        return -1;
      }
      function i(e, t, n = 0, i = e.length) {
        let r = n,
          s = i;
        for (; r < s;) {
          const n = Math.floor((r + s) / 2);
          t(e[n]) ? r = n + 1 : s = n;
        }
        return r - 1;
      }
      function r(e, t, n = 0, i = e.length) {
        let r = n,
          s = i;
        for (; r < s;) {
          const n = Math.floor((r + s) / 2);
          t(e[n]) ? s = n : r = n + 1;
        }
        return r;
      }
      t.MonotonousArray = void 0, t.findLastMonotonous = function (e, t) {
        const n = i(e, t);
        return -1 === n ? void 0 : e[n];
      }, t.findLastIdxMonotonous = i, t.findFirstMonotonous = function (e, t) {
        const n = r(e, t);
        return n === e.length ? void 0 : e[n];
      }, t.findFirstIdxMonotonousOrArrLen = r;
      class s {
        static {
          this.assertInvariants = !1;
        }
        constructor(e) {
          this._array = e, this._findLastMonotonousLastIdx = 0;
        }
        findLastMonotonous(e) {
          if (s.assertInvariants) {
            if (this._prevFindLastPredicate) for (const t of this._array) if (this._prevFindLastPredicate(t) && !e(t)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
            this._prevFindLastPredicate = e;
          }
          const t = i(this._array, e, this._findLastMonotonousLastIdx);
          return this._findLastMonotonousLastIdx = t + 1, -1 === t ? void 0 : this._array[t];
        }
      }
      function o(e, t) {
        if (0 === e.length) return;
        let n = e[0];
        for (let i = 1; i < e.length; i++) {
          const r = e[i];
          t(r, n) > 0 && (n = r);
        }
        return n;
      }
      t.MonotonousArray = s;
    },
    862(e, t, n) {
      t.assert = function (e, t = "unexpected state") {
        if (!e) {
          throw "string" == typeof t ? new i.BugIndicatingError(`Assertion Failed: ${t}`) : t;
        }
      }, t.assertFn = function (e) {
        e() || (e(), (0, i.onUnexpectedError)(new i.BugIndicatingError("Assertion Failed")));
      }, t.checkAdjacentItems = function (e, t) {
        let n = 0;
        for (; n < e.length - 1;) {
          if (!t(e[n], e[n + 1])) return !1;
          n++;
        }
        return !0;
      };
      const i = n(59);
    },
    270(e, t, n) {
      var i,
        r = this && this.__createBinding || (Object.create ? function (e, t, n, i) {
          void 0 === i && (i = n);
          var r = Object.getOwnPropertyDescriptor(t, n);
          r && !("get" in r ? !t.__esModule : r.writable || r.configurable) || (r = {
            enumerable: !0,
            get: function () {
              return t[n];
            }
          }), Object.defineProperty(e, i, r);
        } : function (e, t, n, i) {
          void 0 === i && (i = n), e[i] = t[n];
        }),
        s = this && this.__setModuleDefault || (Object.create ? function (e, t) {
          Object.defineProperty(e, "default", {
            enumerable: !0,
            value: t
          });
        } : function (e, t) {
          e.default = t;
        }),
        o = this && this.__importStar || (i = function (e) {
          return i = Object.getOwnPropertyNames || function (e) {
            var t = [];
            for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (t[t.length] = n);
            return t;
          }, i(e);
        }, function (e) {
          if (e && e.__esModule) return e;
          var t = {};
          if (null != e) for (var n = i(e), o = 0; o < n.length; o++) "default" !== n[o] && r(t, e, n[o]);
          return s(t, e), t;
        });
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.VSBuffer = void 0, t.withVSBufferDecodeContext = function (e, t) {
        const n = m;
        m = e;
        try {
          return t();
        } finally {
          m = n;
        }
      }, t.getCurrentVSBufferDecodeContext = function () {
        return m;
      }, t.setOversizeVSBufferDecodeThreshold = function (e) {
        _ = e;
      }, t.setOversizeVSBufferDecodeHandler = function (e) {
        d = e;
      }, t.setLargeVSBufferAllocationThreshold = function (e) {
        v = e;
      }, t.setLargeVSBufferAllocationHandler = function (e) {
        g = e;
      }, t.binaryIndexOf = N, t.readUInt16LE = function (e, t) {
        return (e[t + 0] | 0) >>> 0 | e[t + 1] << 8 >>> 0;
      }, t.writeUInt16LE = function (e, t, n) {
        e[n + 0] = 255 & t, t >>>= 8, e[n + 1] = 255 & t;
      }, t.readUInt32BE = R, t.writeUInt32BE = C, t.readUInt32LE = y, t.writeUInt32LE = x, t.readUInt8 = S, t.writeUInt8 = D, t.readableToBuffer = function (e) {
        return u.consumeReadable(e, e => w.concat(e));
      }, t.bufferToReadable = function (e) {
        return u.toReadable(e);
      }, t.streamToBuffer = A, t.bufferedStreamToBuffer = async function (e) {
        if (e.ended) return w.concat(e.buffer);
        return w.concat([...e.buffer, await A(e.stream)]);
      }, t.bufferToStream = function (e) {
        return u.toStream(e, e => w.concat(e));
      }, t.streamToBufferReadableStream = function (e) {
        return u.transform(e, {
          data: e => "string" == typeof e ? w.fromString(e) : w.wrap(e)
        }, e => w.concat(e));
      }, t.newWriteableBufferStream = function (e) {
        return u.newWriteableStream(e => w.concat(e), e);
      }, t.prefixedBufferReadable = function (e, t) {
        return u.prefixedReadable(e, t, e => w.concat(e));
      }, t.prefixedBufferStream = function (e, t) {
        return u.prefixedStream(e, t, e => w.concat(e));
      }, t.decodeBase64 = M, t.decodeJwt = function (e) {
        const t = M(e.split(".")[1]);
        return JSON.parse(t.toString());
      }, t.encodeBase64 = function ({
        buffer: e
      }, t = !0, n = !1) {
        const i = e.toBase64;
        if ("function" == typeof i) return i.call(e, {
          alphabet: n ? "base64url" : "base64",
          omitPadding: !t
        });
        const r = n ? "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_" : "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
        let s = "";
        const o = e.byteLength % 3;
        let a = 0;
        for (; a < e.byteLength - o; a += 3) {
          const t = e[a + 0],
            n = e[a + 1],
            i = e[a + 2];
          s += r[t >>> 2], s += r[63 & (t << 4 | n >>> 4)], s += r[63 & (n << 2 | i >>> 6)], s += r[63 & i];
        }
        if (1 === o) {
          const n = e[a + 0];
          s += r[n >>> 2], s += r[n << 4 & 63], t && (s += "==");
        } else if (2 === o) {
          const n = e[a + 0],
            i = e[a + 1];
          s += r[n >>> 2], s += r[63 & (n << 4 | i >>> 4)], s += r[i << 2 & 63], t && (s += "=");
        }
        return s;
      };
      const a = n(642),
        u = o(n(656)),
        l = "undefined" != typeof Buffer,
        h = new a.Lazy(() => new Uint8Array(256));
      let c, f;
      let d,
        g,
        m,
        p = null,
        b = !1,
        L = !1,
        _ = 1 / 0,
        v = 1 / 0;
      function E(e, t) {
        if (g && e.byteLength >= v) try {
          g({
            buffer: e,
            byteLength: e.byteLength,
            source: t
          });
        } catch {}
      }
      class w {
        static alloc(e) {
          let t;
          return t = new w(l ? Buffer.allocUnsafe(e) : new Uint8Array(e)), E(t, "alloc"), t;
        }
        static wrap(e) {
          l && !Buffer.isBuffer(e) && (e = Buffer.from(e.buffer, e.byteOffset, e.byteLength));
          const t = new w(e);
          return E(t, "wrap"), t;
        }
        static fromString(e, t) {
          return !(t?.dontUseNodeBuffer || !1) && l ? new w(Buffer.from(e)) : (c || (c = new TextEncoder()), new w(c.encode(e)));
        }
        static withPooledString(e, t) {
          if (l) return t(w.fromString(e));
          if (b) return L || (L = !0, console.warn("VSBuffer.withPooledString: nested call while the pooled scratch is in use; falling back to a fresh allocation. Restructure the caller to avoid nesting.")), t(w.fromString(e));
          const n = 3 * e.length;
          if (n > 524288) return t(w.fromString(e));
          if (c || (c = new TextEncoder()), !p || p.byteLength < n) {
            let e = p ? 2 * p.byteLength : 16384;
            for (; e < n;) e *= 2;
            p = new Uint8Array(e);
          }
          const i = c.encodeInto(e, p).written;
          b = !0;
          try {
            return t(new w(p.subarray(0, i)));
          } finally {
            b = !1;
          }
        }
        static fromByteArray(e) {
          const t = w.alloc(e.length);
          for (let n = 0, i = e.length; n < i; n++) t.buffer[n] = e[n];
          return t;
        }
        static concat(e, t) {
          if (void 0 === t) {
            t = 0;
            for (let n = 0, i = e.length; n < i; n++) t += e[n].byteLength;
          }
          const n = w.alloc(t);
          let i = 0;
          for (let t = 0, r = e.length; t < r; t++) {
            const r = e[t];
            n.set(r, i), i += r.byteLength;
          }
          return n;
        }
        constructor(e) {
          this.buffer = e, this.byteLength = this.buffer.byteLength;
        }
        clone() {
          const e = w.alloc(this.byteLength);
          return e.set(this), e;
        }
        toString() {
          if (l) return this.buffer.toString();
          if (d && this.buffer.byteLength > _) try {
            d(this.buffer.byteLength);
          } catch {}
          return f || (f = new TextDecoder()), f.decode(this.buffer);
        }
        slice(e, t) {
          return new w(this.buffer.subarray(e, t));
        }
        set(e, t) {
          if (e instanceof w) this.buffer.set(e.buffer, t);else if (e instanceof Uint8Array) this.buffer.set(e, t);else if (e instanceof ArrayBuffer) this.buffer.set(new Uint8Array(e), t);else {
            if (!ArrayBuffer.isView(e)) throw new Error("Unknown argument 'array'");
            this.buffer.set(new Uint8Array(e.buffer, e.byteOffset, e.byteLength), t);
          }
        }
        readUInt32BE(e) {
          return R(this.buffer, e);
        }
        writeUInt32BE(e, t) {
          C(this.buffer, e, t);
        }
        readUInt32LE(e) {
          return y(this.buffer, e);
        }
        writeUInt32LE(e, t) {
          x(this.buffer, e, t);
        }
        readUInt8(e) {
          return S(this.buffer, e);
        }
        writeUInt8(e, t) {
          D(this.buffer, e, t);
        }
        indexOf(e, t = 0) {
          return N(this.buffer, e instanceof w ? e.buffer : e, t);
        }
        equals(e) {
          return this === e || this.byteLength === e.byteLength && this.buffer.every((t, n) => t === e.buffer[n]);
        }
      }
      function N(e, t, n = 0) {
        const i = t.byteLength,
          r = e.byteLength;
        if (0 === i) return 0;
        if (1 === i) return e.indexOf(t[0]);
        if (i > r - n) return -1;
        const s = h.value;
        s.fill(t.length);
        for (let e = 0; e < t.length; e++) s[t[e]] = t.length - e - 1;
        let o = n + t.length - 1,
          a = o,
          u = -1;
        for (; o < r;) if (e[o] === t[a]) {
          if (0 === a) {
            u = o;
            break;
          }
          o--, a--;
        } else o += Math.max(t.length - a, s[e[o]]), a = t.length - 1;
        return u;
      }
      function R(e, t) {
        return e[t] * 2 ** 24 + 65536 * e[t + 1] + 256 * e[t + 2] + e[t + 3];
      }
      function C(e, t, n) {
        e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t;
      }
      function y(e, t) {
        return (e[t + 0] | 0) >>> 0 | e[t + 1] << 8 >>> 0 | e[t + 2] << 16 >>> 0 | e[t + 3] << 24 >>> 0;
      }
      function x(e, t, n) {
        e[n + 0] = 255 & t, t >>>= 8, e[n + 1] = 255 & t, t >>>= 8, e[n + 2] = 255 & t, t >>>= 8, e[n + 3] = 255 & t;
      }
      function S(e, t) {
        return e[t];
      }
      function D(e, t, n) {
        e[n] = t;
      }
      function A(e) {
        return u.consumeStream(e, e => 1 === e.length ? e[0] : w.concat(e));
      }
      function M(e) {
        let t = 0,
          n = 0,
          i = 0;
        const r = new Uint8Array(Math.floor(e.length / 4 * 3)),
          s = e => {
            switch (n) {
              case 3:
                r[i++] = t | e, n = 0;
                break;
              case 2:
                r[i++] = t | e >>> 2, t = e << 6, n = 3;
                break;
              case 1:
                r[i++] = t | e >>> 4, t = e << 4, n = 2;
                break;
              default:
                t = e << 2, n = 1;
            }
          };
        for (let t = 0; t < e.length; t++) {
          const n = e.charCodeAt(t);
          if (n >= 65 && n <= 90) s(n - 65);else if (n >= 97 && n <= 122) s(n - 97 + 26);else if (n >= 48 && n <= 57) s(n - 48 + 52);else if (43 === n || 45 === n) s(62);else {
            if (47 !== n && 95 !== n) {
              if (61 === n) break;
              throw new SyntaxError(`Unexpected base64 character ${e[t]}`);
            }
            s(63);
          }
        }
        const o = i;
        for (; n > 0;) s(0);
        return w.wrap(r).slice(0, o);
      }
      t.VSBuffer = w;
    },
    267(e, t, n) {
      t.LRUCachedFunction = void 0;
      const i = n(659);
      function r(e) {
        return e;
      }
      t.LRUCachedFunction = class {
        constructor(e, t) {
          this.lastCache = void 0, this.lastArgKey = void 0, "function" == typeof e ? (this._fn = e, this._computeKey = r) : (this._fn = t, this._computeKey = e.getCacheKey);
        }
        get(e) {
          const t = this._computeKey(e);
          return this.lastArgKey !== t && (this.lastArgKey = t, this.lastCache = this._fn(e)), this.lastCache;
        }
      };
    },
    659(e, t, n) {
      t.CancellationTokenSource = void 0;
      const i = n(66),
        r = Object.freeze((function (e, t) {
          const n = setTimeout(e.bind(t), 0);
          return {
            dispose() {
              clearTimeout(n);
            }
          };
        }));
      var s;
      !function (e) {
        e.isCancellationToken = function (t) {
          return t === e.None || t === e.Cancelled || t instanceof o || !(!t || "object" != typeof t) && "boolean" == typeof t.isCancellationRequested && "function" == typeof t.onCancellationRequested;
        }, e.None = Object.freeze({
          isCancellationRequested: !1,
          onCancellationRequested: i.Event.None
        }), e.Cancelled = Object.freeze({
          isCancellationRequested: !0,
          onCancellationRequested: r
        });
      }(s || (s = {}));
      class o {
        constructor() {
          this._isCancelled = !1, this._emitter = null;
        }
        cancel() {
          this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
        }
        get isCancellationRequested() {
          return this._isCancelled;
        }
        get onCancellationRequested() {
          return this._isCancelled ? r : (this._emitter || (this._emitter = new i.Emitter()), this._emitter.event);
        }
        dispose() {
          this._emitter && (this._emitter.dispose(), this._emitter = null);
        }
      }
      class a {
        constructor(e) {
          this._token = void 0, this._parentListener = void 0, this._parentListener = e && e.onCancellationRequested(this.cancel, this);
        }
        get token() {
          return this._token || (this._token = new o()), this._token;
        }
        cancel() {
          this._token ? this._token instanceof o && this._token.cancel() : this._token = s.Cancelled;
        }
        dispose(e = !1) {
          e && this.cancel(), this._parentListener?.dispose(), this._token ? this._token instanceof o && this._token.dispose() : this._token = s.None;
        }
      }
      t.CancellationTokenSource = a;
    },
    347(e, t) {
      var n;
      t.groupBy = function (e, t) {
        const n = Object.create(null);
        for (const i of e) {
          const e = t(i);
          let r = n[e];
          r || (r = n[e] = []), r.push(i);
        }
        return n;
      }, t.diffSets = function (e, t) {
        const n = [],
          i = [];
        for (const i of e) t.has(i) || n.push(i);
        for (const n of t) e.has(n) || i.push(n);
        return {
          removed: n,
          added: i
        };
      };
      class i {
        static {
          n = Symbol.toStringTag;
        }
        constructor(e, t) {
          this.toKey = t, this._map = new Map(), this[n] = "SetWithKey";
          for (const t of e) this.add(t);
        }
        get size() {
          return this._map.size;
        }
        add(e) {
          const t = this.toKey(e);
          return this._map.set(t, e), this;
        }
        delete(e) {
          return this._map.delete(this.toKey(e));
        }
        has(e) {
          return this._map.has(this.toKey(e));
        }
        *entries() {
          for (const e of this._map.values()) yield [e, e];
        }
        keys() {
          return this.values();
        }
        *values() {
          for (const e of this._map.values()) yield e;
        }
        clear() {
          this._map.clear();
        }
        forEach(e, t) {
          this._map.forEach(n => e.call(t, n, n, this));
        }
        [Symbol.iterator]() {
          return this.values();
        }
      }
    }