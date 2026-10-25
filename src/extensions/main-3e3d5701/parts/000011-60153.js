60153(e, t, r) {
      const {
          createReadStream: n
        } = r(73024),
        {
          Writable: s
        } = r(57075),
        {
          toUint8Array: o,
          concatBytes: i
        } = r(96851),
        {
          createHash: a,
          createHmac: c
        } = r(77598),
        l = r(38522);
      async function u(e, t, r = 1048576) {
        const n = e.size;
        let s = 0;
        for (; s < n;) {
          const o = e.slice(s, Math.min(n, s + r));
          t(new Uint8Array(await o.arrayBuffer())), s += o.size;
        }
      }
      class d extends s {
        hash;
        constructor(e, t) {
          super(t), this.hash = e;
        }
        _write(e, t, r) {
          try {
            this.hash.update(o(e));
          } catch (e) {
            return r(e);
          }
          r();
        }
      }
      const p = e => "string" == typeof e.path;
      class m {
        digestLength = 16;
        state = Uint32Array.from(h);
        writeBuffer = new DataView(new ArrayBuffer(64));
        bufferLength = 0;
        bytesHashed = 0;
        update(e) {
          const t = o(e);
          let r = 0,
            n = t.byteLength;
          for (this.bytesHashed += n; n > 0;) this.writeBuffer.setUint8(this.bufferLength++, t[r++]), --n, 64 === this.bufferLength && (w(this.state, this.writeBuffer), this.bufferLength = 0);
        }
        async digest() {
          const e = Uint32Array.from(this.state),
            t = new DataView(this.writeBuffer.buffer.slice(0));
          let r = this.bufferLength;
          const n = 8 * this.bytesHashed;
          if (t.setUint8(r++, 128), this.bufferLength % 64 >= 56) {
            for (let e = r; e < 64; ++e) t.setUint8(e, 0);
            w(e, t), r = 0;
          }
          for (let e = r; e < 56; ++e) t.setUint8(e, 0);
          t.setUint32(56, n >>> 0, !0), t.setUint32(60, Math.floor(n / 2 ** 32), !0), w(e, t);
          const s = new Uint8Array(16),
            o = new DataView(s.buffer);
          for (let t = 0; t < 4; ++t) o.setUint32(4 * t, e[t], !0);
          return s;
        }
        reset() {
          this.state.set(h), this.writeBuffer = new DataView(new ArrayBuffer(64)), this.bufferLength = 0, this.bytesHashed = 0;
        }
      }
      const h = [1732584193, 4023233417, 2562383102, 271733878],
        f = 4294967295,
        g = Uint8Array.of(7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21),
        y = Array.from({
          length: 64
        }, (e, t) => Math.abs(Math.sin(t + 1)) * 2 ** 32 >>> 0);
      function w(e, t) {
        let r = e[0],
          n = e[1],
          s = e[2],
          o = e[3];
        for (let e = 0; e < 64; ++e) {
          let i, a;
          e < 16 ? (i = n & s | ~n & o, a = e) : e < 32 ? (i = o & n | s & ~o, a = (5 * e + 1) % 16) : e < 48 ? (i = n ^ s ^ o, a = (3 * e + 5) % 16) : (i = s ^ (n | ~o), a = 7 * e % 16);
          const c = t.getUint32(4 * a, !0),
            l = o;
          o = s, s = n;
          const u = g[4 * (e >> 4) + (3 & e)],
            d = (r + i & f) + (c + y[e] & f) & f;
          n = n + ((d << u | d >>> 32 - u) >>> 0) & f, r = l;
        }
        e[0] = e[0] + r & f, e[1] = e[1] + n & f, e[2] = e[2] + s & f, e[3] = e[3] + o & f;
      }
      const v = (() => {
        try {
          return a("md5"), !0;
        } catch {
          return !1;
        }
      })() ? class {
        digestLength = 16;
        hash = a("md5");
        update(e) {
          this.hash.update(o(e));
        }
        async digest() {
          const e = this.hash.copy().digest();
          return new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
        }
        reset() {
          this.hash = a("md5");
        }
      } : m;
      const _ = new Uint32Array(256);
      for (let e = 0; e < 256; ++e) {
        let t = e;
        for (let e = 0; e < 8; ++e) t = 1 & t ? 3988292384 ^ t >>> 1 : t >>> 1;
        _[e] = t >>> 0;
      }
      const b = 4294967295;
      class S {
        digestLength = 4;
        checksum = b;
        update(e) {
          for (let t = 0; t < e.length; ++t) this.checksum = this.checksum >>> 8 ^ _[255 & (this.checksum ^ e[t])];
        }
        digestSync() {
          return (this.checksum ^ b) >>> 0;
        }
        async digest() {
          const e = this.digestSync(),
            t = new Uint8Array(4);
          return new DataView(t.buffer).setUint32(0, e, !1), t;
        }
        reset() {
          this.checksum = b;
        }
      }
      const k = "function" == typeof l.crc32 ? l.crc32 : void 0,
        x = k ? (E = k, class {
          digestLength = 4;
          value = 0;
          update(e) {
            this.value = E(e, this.value);
          }
          digestSync() {
            return this.value >>> 0;
          }
          async digest() {
            const e = new Uint8Array(4);
            return new DataView(e.buffer).setUint32(0, this.digestSync(), !1), e;
          }
          reset() {
            this.value = 0;
          }
        }) : S;
      var E;
      const I = 64,
        T = 2 ** 53 - 1;
      class C {
        digestLength = 32;
        state = Int32Array.from(P);
        w;
        buffer = new Uint8Array(64);
        bufferLength = 0;
        bytesHashed = 0;
        finished = !1;
        inner;
        outer;
        constructor(e) {
          if (e) {
            const t = C.normalizeKey(e);
            this.inner = new C(), this.outer = new C();
            const {
                inner: r,
                outer: n
              } = this,
              s = new Uint8Array(128);
            for (let e = 0; e < I; ++e) s[e] = 54 ^ t[e], s[e + I] = 92 ^ t[e];
            r.update(s.subarray(0, I)), n.update(s.subarray(I));
          }
        }
        update(e) {
          if (this.finished) throw new Error("Attempted to update an already finished HMAC.");
          if (this.inner) return void this.inner.update(e);
          const t = o(e);
          let r = 0,
            {
              byteLength: n
            } = t;
          if (this.bytesHashed += n, 8 * this.bytesHashed > T) throw new Error("Cannot hash more than 2^53 - 1 bits");
          for (; n > 0;) this.buffer[this.bufferLength++] = t[r++], n--, this.bufferLength === I && (this.hashBuffer(), this.bufferLength = 0);
        }
        async digest() {
          const {
            inner: e,
            outer: t
          } = this;
          if (e && t) {
            if (this.finished) throw new Error("Attempted to digest an already finished HMAC.");
            this.finished = !0;
            const r = e.digestSync();
            return t.update(r), t.digestSync();
          }
          return this.digestSync();
        }
        reset() {
          this.state = Int32Array.from(P), this.buffer = new Uint8Array(64), this.bufferLength = 0, this.bytesHashed = 0;
        }
        digestSync() {
          const e = this.state.slice(),
            t = this.buffer.slice();
          let r = this.bufferLength;
          const n = 8 * this.bytesHashed,
            s = new DataView(t.buffer, t.byteOffset, t.byteLength);
          if (s.setUint8(r++, 128), (r - 1) % I >= 56) {
            for (let e = r; e < I; ++e) s.setUint8(e, 0);
            this.hashBufferWith(e, t), r = 0;
          }
          for (let e = r; e < 56; ++e) s.setUint8(e, 0);
          s.setUint32(56, Math.floor(n / 4294967296), !1), s.setUint32(60, n, !1), this.hashBufferWith(e, t);
          const o = new Uint8Array(32);
          for (let t = 0; t < 8; ++t) o[4 * t] = e[t] >>> 24 & 255, o[4 * t + 1] = e[t] >>> 16 & 255, o[4 * t + 2] = e[t] >>> 8 & 255, o[4 * t + 3] = e[t] >>> 0 & 255;
          return o;
        }
        static normalizeKey(e) {
          const t = o(e);
          if (t.byteLength > I) {
            const e = new C();
            e.update(t);
            const r = e.digestSync(),
              n = new Uint8Array(I);
            return n.set(r), n;
          }
          if (t.byteLength < I) {
            const e = new Uint8Array(I);
            return e.set(t), e;
          }
          return t;
        }
        hashBuffer() {
          this.hashBufferWith(this.state, this.buffer);
        }
        hashBufferWith(e, t) {
          const r = this.w ??= new Int32Array(64);
          let n = e[0],
            s = e[1],
            o = e[2],
            i = e[3],
            a = e[4],
            c = e[5],
            l = e[6],
            u = e[7];
          for (let e = 0; e < I; ++e) {
            if (e < 16) r[e] = (255 & t[4 * e]) << 24 | (255 & t[4 * e + 1]) << 16 | (255 & t[4 * e + 2]) << 8 | 255 & t[4 * e + 3];else {
              let t = r[e - 2];
              const n = (t >>> 17 | t << 15) ^ (t >>> 19 | t << 13) ^ t >>> 10;
              t = r[e - 15];
              const s = (t >>> 7 | t << 25) ^ (t >>> 18 | t << 14) ^ t >>> 3;
              r[e] = (n + r[e - 7] | 0) + (s + r[e - 16] | 0);
            }
            const d = (((a >>> 6 | a << 26) ^ (a >>> 11 | a << 21) ^ (a >>> 25 | a << 7)) + (a & c ^ ~a & l) | 0) + (u + (A[e] + r[e] | 0) | 0) | 0,
              p = ((n >>> 2 | n << 30) ^ (n >>> 13 | n << 19) ^ (n >>> 22 | n << 10)) + (n & s ^ n & o ^ s & o) | 0;
            u = l, l = c, c = a, a = i + d | 0, i = o, o = s, s = n, n = d + p | 0;
          }
          e[0] += n, e[1] += s, e[2] += o, e[3] += i, e[4] += a, e[5] += c, e[6] += l, e[7] += u;
        }
      }
      const P = new Int32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]),
        A = new Int32Array([1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298]),
        R = (() => {
          try {
            return a("sha256"), !0;
          } catch {
            return !1;
          }
        })() ? class {
          digestLength = 32;
          secret;
          hash;
          isHmac;
          finished = !1;
          constructor(e) {
            this.secret = e, this.isHmac = !!e, this.hash = this.createHash();
          }
          update(e) {
            if (this.finished) throw new Error("Attempted to update an already finished hash.");
            this.hash.update(e);
          }
          async digest() {
            let e;
            return this.isHmac ? (this.finished = !0, e = this.hash.digest()) : e = this.hash.copy().digest(), new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
          }
          reset() {
            this.hash = this.createHash(), this.finished = !1;
          }
          createHash() {
            return this.secret ? c("sha256", "string" == typeof (e = this.secret) ? e : ArrayBuffer.isView(e) ? Buffer.from(e.buffer, e.byteOffset, e.byteLength) : Buffer.from(e)) : a("sha256");
            var e;
          }
        } : C;
      const {
          digest: M,
          sign: J,
          importKey: O
        } = globalThis?.crypto?.subtle ?? {},
        B = "function" == typeof M && "function" == typeof J && "function" == typeof O ? globalThis.crypto.subtle : void 0;
      t.Crc32 = x;
    },
    42997(e, t, r) {
      const {
          hasOwn: n
        } = r(11255),
        {
          getSmithyContext: s,
          normalizeProvider: o
        } = r(11255);
      t.normalizeProvider = o;
      const {
        SMITHY_CONTEXT_KEY: i,
        AlgorithmId: a
      } = r(42909);
      const {
          NormalizedSchema: c
        } = r(93353),
        l = (e, t) => {
          const r = [];
          if (e && r.push(e), t) for (const e of t) r.push(e);
          return r;
        },
        u = (e, t) => `${e || "anonymous"}${t && t.length > 0 ? ` (a.k.a. ${t.join(",")})` : ""}`,
        d = () => {
          let e = [],
            t = [],
            r = !1;
          const n = new Set(),
            s = r => (e.forEach(e => {
              r.add(e.middleware, {
                ...e
              });
            }), t.forEach(e => {
              r.addRelativeTo(e.middleware, {
                ...e
              });
            }), r.identifyOnResolve?.(a.identifyOnResolve()), r),
            o = e => {
              const t = [];
              return e.before.forEach(e => {
                0 === e.before.length && 0 === e.after.length ? t.push(e) : t.push(...o(e));
              }), t.push(e), e.after.reverse().forEach(e => {
                0 === e.before.length && 0 === e.after.length ? t.push(e) : t.push(...o(e));
              }), t;
            },
            i = (r = !1) => {
              const n = [],
                s = [],
                i = {};
              e.forEach(e => {
                const t = {
                  ...e,
                  before: [],
                  after: []
                };
                for (const e of l(t.name, t.aliases)) i[e] = t;
                n.push(t);
              }), t.forEach(e => {
                const t = {
                  ...e,
                  before: [],
                  after: []
                };
                for (const e of l(t.name, t.aliases)) i[e] = t;
                s.push(t);
              }), s.forEach(e => {
                if (e.toMiddleware) {
                  const t = i[e.toMiddleware];
                  if (void 0 === t) {
                    if (r) return;
                    throw new Error(`${e.toMiddleware} is not found when adding ${u(e.name, e.aliases)} middleware ${e.relation} ${e.toMiddleware}`);
                  }
                  "after" === e.relation && t.after.push(e), "before" === e.relation && t.before.push(e);
                }
              });
              var a;
              return (a = n, a.sort((e, t) => p[t.step] - p[e.step] || m[t.priority || "normal"] - m[e.priority || "normal"])).map(o).reduce((e, t) => (e.push(...t), e), []);
            },
            a = {
              add: (t, r = {}) => {
                const {
                    name: s,
                    override: o,
                    aliases: i
                  } = r,
                  a = {
                    step: "initialize",
                    priority: "normal",
                    middleware: t,
                    ...r
                  },
                  c = l(s, i);
                if (c.length > 0) {
                  if (c.some(e => n.has(e))) {
                    if (!o) throw new Error(`Duplicate middleware name '${u(s, i)}'`);
                    for (const t of c) {
                      const r = e.findIndex(e => e.name === t || e.aliases?.some(e => e === t));
                      if (-1 === r) continue;
                      const n = e[r];
                      if (n.step !== a.step || a.priority !== n.priority) throw new Error(`"${u(n.name, n.aliases)}" middleware with ${n.priority} priority in ${n.step} step cannot be overridden by "${u(s, i)}" middleware with ${a.priority} priority in ${a.step} step.`);
                      e.splice(r, 1);
                    }
                  }
                  for (const e of c) n.add(e);
                }
                e.push(a);
              },
              addRelativeTo: (e, r) => {
                const {
                    name: s,
                    override: o,
                    aliases: i
                  } = r,
                  a = {
                    middleware: e,
                    ...r
                  },
                  c = l(s, i);
                if (c.length > 0) {
                  if (c.some(e => n.has(e))) {
                    if (!o) throw new Error(`Duplicate middleware name '${u(s, i)}'`);
                    for (const e of c) {
                      const r = t.findIndex(t => t.name === e || t.aliases?.some(t => t === e));
                      if (-1 === r) continue;
                      const n = t[r];
                      if (n.toMiddleware !== a.toMiddleware || n.relation !== a.relation) throw new Error(`"${u(n.name, n.aliases)}" middleware ${n.relation} "${n.toMiddleware}" middleware cannot be overridden by "${u(s, i)}" middleware ${a.relation} "${a.toMiddleware}" middleware.`);
                      t.splice(r, 1);
                    }
                  }
                  for (const e of c) n.add(e);
                }
                t.push(a);
              },
              clone: () => s(d()),
              use: e => {
                e.applyToStack(a);
              },
              remove: r => "string" == typeof r ? (r => {
                let s = !1;
                const o = e => {
                  const t = l(e.name, e.aliases);
                  if (t.includes(r)) {
                    s = !0;
                    for (const e of t) n.delete(e);
                    return !1;
                  }
                  return !0;
                };
                return e = e.filter(o), t = t.filter(o), s;
              })(r) : (r => {
                let s = !1;
                const o = e => {
                  if (e.middleware === r) {
                    s = !0;
                    for (const t of l(e.name, e.aliases)) n.delete(t);
                    return !1;
                  }
                  return !0;
                };
                return e = e.filter(o), t = t.filter(o), s;
              })(r),
              removeByTag: r => {
                let s = !1;
                const o = e => {
                  const {
                    tags: t,
                    name: o,
                    aliases: i
                  } = e;
                  if (t && t.includes(r)) {
                    const e = l(o, i);
                    for (const t of e) n.delete(t);
                    return s = !0, !1;
                  }
                  return !0;
                };
                return e = e.filter(o), t = t.filter(o), s;
              },
              concat: e => {
                const t = s(d());
                return t.use(e), t.identifyOnResolve(r || t.identifyOnResolve() || (e.identifyOnResolve?.() ?? !1)), t;
              },
              applyToStack: s,
              identify: () => i(!0).map(e => {
                const t = e.step ?? e.relation + " " + e.toMiddleware;
                return u(e.name, e.aliases) + " - " + t;
              }),
              identifyOnResolve: e => ("boolean" == typeof e && (r = e), r),
              resolve: (e, t) => {
                for (const r of i().map(e => e.middleware).reverse()) e = r(e, t);
                return r && console.log(a.identify()), e;
              }
            };
          return a;
        },
        p = {
          initialize: 5,
          serialize: 4,
          build: 3,
          finalizeRequest: 2,
          deserialize: 1
        },
        m = {
          high: 3,
          normal: 2,
          low: 1
        },
        h = () => {
          const e = new WeakSet();
          return (t, r) => {
            if ("object" == typeof r && null !== r) {
              if (e.has(r)) return "[Circular]";
              e.add(r);
            }
            return r;
          };
        },
        f = e => new Promise(t => setTimeout(t, 1e3 * e)),
        g = {
          minDelay: 2,
          maxDelay: 120
        };
      var y;
      !function (e) {
        e.ABORTED = "ABORTED", e.FAILURE = "FAILURE", e.SUCCESS = "SUCCESS", e.RETRY = "RETRY", e.TIMEOUT = "TIMEOUT";
      }(y || (y = {}));
      const w = async ({
          minDelay: e,
          maxDelay: t,
          maxWaitTime: r,
          abortController: n,
          client: s,
          abortSignal: o
        }, i, a) => {
          const c = {},
            [l, u] = [1e3 * e, 1e3 * t];
          let d = 0;
          const p = Date.now() + 1e3 * r,
            m = Date.now() + 6e4;
          let h = !1;
          for (;;) {
            if (d > 0) {
              const e = b(l, u, d, p);
              if (n?.signal?.aborted || o?.aborted) {
                const e = "AbortController signal aborted.";
                return c[e] |= 0, c[e] += 1, {
                  state: y.ABORTED,
                  observedResponses: c
                };
              }
              if (Date.now() + e > p) return {
                state: y.TIMEOUT,
                observedResponses: c
              };
              await f(e / 1e3);
            }
            const {
              state: e,
              reason: t
            } = await a(s, i);
            if (t) {
              const e = _(t);
              c[e] |= 0, c[e] += 1;
            }
            if (e !== y.RETRY) return {
              state: e,
              reason: t,
              final: t,
              observedResponses: c
            };
            d += 1, !h && Date.now() >= m && (v(c, s), h = !0);
          }
        },
        v = (e = {}, t) => {
          const r = Object.keys(e);
          let n = 0;
          for (const t of r) {
            const r = 0 | e[t];
            t.startsWith("403:") && (n += r);
          }
          const s = t?.config?.logger,
            o = "function" != typeof s?.warn || s.constructor?.name?.includes?.("NoOpLogger") ? console : s;
          (n >= 3 || r[r.length - 1]?.startsWith("403:")) && o.warn("@smithy/util-waiter WARN - 403 status code encountered during waiter polling.");
        },
        _ = e => {
          const t = e?.$response?.statusCode ?? e?.$metadata?.httpStatusCode;
          return e?.$responseBodyText ? `${t ? t + ": " : ""}Deserialization error for body: ${e.$responseBodyText}` : t ? e?.$response || e?.message ? `${t ?? "Unknown"}: ${e?.message}` : `${t}: OK` : String(e?.message ?? JSON.stringify(e, h()) ?? "Unknown");
        },
        b = (e, t, r, n) => {
          if (r > Math.log(t / e) / Math.log(2) + 1) return t;
          const s = e * 2 ** (r - 1),
            o = Math.min(s, t),
            i = S(e, o);
          if (Date.now() + i > n) {
            const e = n - Date.now();
            return Math.max(0, e - 500);
          }
          return i;
        },
        S = (e, t) => e + Math.random() * (t - e),
        k = e => {
          let t;
          const r = new Promise(r => {
            t = () => r({
              state: y.ABORTED
            }), "function" == typeof e.addEventListener ? e.addEventListener("abort", t) : e.onabort = t;
          });
          return {
            clearListener() {
              "function" == typeof e.removeEventListener && e.removeEventListener("abort", t);
            },
            aborted: r
          };
        };
      const x = "***SensitiveInformation***";
      function E(e, t) {
        if (null == t) return t;
        const r = c.of(e);
        if (r.getMergedTraits().sensitive) return x;
        if (r.isListSchema()) {
          if (!!r.getValueSchema().getMergedTraits().sensitive) return x;
        } else if (r.isMapSchema()) {
          if (!!r.getKeySchema().getMergedTraits().sensitive || !!r.getValueSchema().getMergedTraits().sensitive) return x;
        } else if (r.isStructSchema() && "object" == typeof t) {
          const e = t,
            n = {};
          for (const [t, s] of r.structIterator()) null != e[t] && (n[t] = E(s, e[t]));
          return n;
        }
        return t;
      }
      class I {
        middlewareStack = d();
        schema;
        static classBuilder() {
          return new T();
        }
        resolveMiddlewareWithContext(e, t, r, {
          middlewareFn: n,
          clientName: s,
          commandName: o,
          inputFilterSensitiveLog: a,
          outputFilterSensitiveLog: c,
          smithyContext: l,
          additionalContext: u,
          CommandCtor: d
        }) {
          for (const s of n.bind(this)(d, e, t, r)) this.middlewareStack.use(s);
          const p = e.concat(this.middlewareStack),
            {
              logger: m
            } = t,
            h = {
              logger: m,
              clientName: s,
              commandName: o,
              inputFilterSensitiveLog: a,
              outputFilterSensitiveLog: c,
              [i]: {
                commandInstance: this,
                ...l
              },
              ...u
            },
            {
              requestHandler: f
            } = t;
          let g = r ?? {};
          return l.eventStream && (g = {
            isEventStream: !0,
            ...g
          }), p.resolve(e => f.handle(e.request, g), h);
        }
      }
      class T {
        _init = () => {};
        _ep = {};
        _middlewareFn = () => [];
        _commandName = "";
        _clientName = "";
        _additionalContext = {};
        _smithyContext = {};
        _inputFilterSensitiveLog = void 0;
        _outputFilterSensitiveLog = void 0;
        _serializer = null;
        _deserializer = null;
        _operationSchema;
        init(e) {
          this._init = e;
        }
        ep(e) {
          return this._ep = e, this;
        }
        m(e) {
          return this._middlewareFn = e, this;
        }
        s(e, t, r = {}) {
          return this._smithyContext = {
            service: e,
            operation: t,
            ...r
          }, this;
        }
        c(e = {}) {
          return this._additionalContext = e, this;
        }
        n(e, t) {
          return this._clientName = e, this._commandName = t, this;
        }
        f(e = e => e, t = e => e) {
          return this._inputFilterSensitiveLog = e, this._outputFilterSensitiveLog = t, this;
        }
        ser(e) {
          return this._serializer = e, this;
        }
        de(e) {
          return this._deserializer = e, this;
        }
        sc(e) {
          return this._operationSchema = e, this._smithyContext.operationSchema = e, this;
        }
        build() {
          const e = this;
          let t;
          return t = class extends I {
            input;
            static getEndpointParameterInstructions() {
              return e._ep;
            }
            constructor(...[t]) {
              super(), this.input = t ?? {}, e._init(this), this.schema = e._operationSchema;
            }
            resolveMiddleware(r, n, s) {
              const o = e._operationSchema,
                i = o?.[4] ?? o?.input,
                a = o?.[5] ?? o?.output;
              return this.resolveMiddlewareWithContext(r, n, s, {
                CommandCtor: t,
                middlewareFn: e._middlewareFn,
                clientName: e._clientName,
                commandName: e._commandName,
                inputFilterSensitiveLog: e._inputFilterSensitiveLog ?? (o ? E.bind(null, i) : e => e),
                outputFilterSensitiveLog: e._outputFilterSensitiveLog ?? (o ? E.bind(null, a) : e => e),
                smithyContext: e._smithyContext,
                additionalContext: e._additionalContext
              });
            }
            serialize = e._serializer;
            deserialize = e._deserializer;
          };
        }
      }
      class C extends Error {
        $fault;
        $response;
        $retryable;
        $metadata;
        constructor(e) {
          super(e.message), Object.setPrototypeOf(this, Object.getPrototypeOf(this).constructor.prototype), this.name = e.name, this.$fault = e.$fault, this.$metadata = e.$metadata;
        }
        static isInstance(e) {
          if (!e) return !1;
          const t = e;
          return C.prototype.isPrototypeOf(t) || Boolean(t.$fault) && Boolean(t.$metadata) && ("client" === t.$fault || "server" === t.$fault);
        }
        static [Symbol.hasInstance](e) {
          if (!e) return !1;
          const t = e;
          return this === C ? C.isInstance(e) : !!C.isInstance(e) && (t.name && this.name ? this.prototype.isPrototypeOf(e) || t.name === this.name : this.prototype.isPrototypeOf(e));
        }
      }
      const P = (e, t = {}) => {
          Object.entries(t).filter(([, e]) => void 0 !== e).forEach(([t, r]) => {
            null != e[t] && "" !== e[t] || (e[t] = r);
          });
          const r = e.message || e.Message || "UnknownError";
          return e.message = r, delete e.Message, e;
        },
        A = ({
          output: e,
          parsedBody: t,
          exceptionCtor: r,
          errorCode: n
        }) => {
          const s = R(e),
            o = s.httpStatusCode ? s.httpStatusCode + "" : void 0,
            i = new r({
              name: t?.code || t?.Code || n || o || "UnknownError",
              $fault: "client",
              $metadata: s
            });
          throw P(i, t);
        },
        R = e => ({
          httpStatusCode: e.statusCode,
          requestId: e.headers["x-amzn-requestid"] ?? e.headers["x-amzn-request-id"] ?? e.headers["x-amz-request-id"],
          extendedRequestId: e.headers["x-amz-id-2"],
          cfId: e.headers["x-amz-cf-id"]
        });
      let M = !1;
      const J = Object.values(a),
        O = e => {
          const t = [];
          for (const r in a) {
            if (!n(a, r)) continue;
            const s = a[r];
            void 0 !== e[s] && t.push({
              algorithmId: () => s,
              checksumConstructor: () => e[s]
            });
          }
          for (const [r, n] of Object.entries(e.checksumAlgorithms ?? {})) t.push({
            algorithmId: () => r,
            checksumConstructor: () => n
          });
          return {
            addChecksumAlgorithm(r) {
              e.checksumAlgorithms = e.checksumAlgorithms ?? {};
              const n = r.algorithmId(),
                s = r.checksumConstructor();
              J.includes(n) ? e.checksumAlgorithms[n.toUpperCase()] = s : e.checksumAlgorithms[n] = s, t.push(r);
            },
            checksumAlgorithms: () => t
          };
        },
        B = e => {
          const t = {};
          return e.checksumAlgorithms().forEach(e => {
            const r = e.algorithmId();
            J.includes(r) && (t[r] = e.checksumConstructor());
          }), t;
        },
        D = e => ({
          setRetryStrategy(t) {
            e.retryStrategy = t;
          },
          retryStrategy: () => e.retryStrategy
        }),
        q = e => {
          const t = {};
          return t.retryStrategy = e.retryStrategy(), t;
        },
        N = e => Object.assign(O(e), D(e)),
        F = N,
        U = e => {
          const t = "#text";
          for (const r in e) n(e, r) && (void 0 !== e[r][t] ? e[r] = e[r][t] : "object" == typeof e[r] && null !== e[r] && (e[r] = U(e[r])));
          return e;
        };
      function L(e, t, r) {
        let s, o, i;
        if (void 0 === t && void 0 === r) s = {}, i = e;else {
          if (s = e, "function" == typeof t) return o = t, i = r, $(s, o, i);
          i = t;
        }
        for (const e in i) n(i, e) && (Array.isArray(i[e]) ? j(s, null, i, e) : s[e] = i[e]);
        return s;
      }
      const $ = (e, t, r) => L(e, Object.entries(r).reduce((e, [r, n]) => (Array.isArray(n) ? e[r] = n : e[r] = "function" == typeof n ? [t, n()] : [t, n], e), {})),
        j = (e, t, r, n) => {
          if (null !== t) {
            let s = r[n];
            "function" == typeof s && (s = [, s]);
            const [o = G, i = z, a = n] = s;
            return void (("function" == typeof o && o(t[a]) || "function" != typeof o && o) && (e[n] = i(t[a])));
          }
          let [s, o] = r[n];
          if ("function" == typeof o) {
            let t;
            const r = void 0 === s && null != (t = o()),
              i = "function" == typeof s && !!s(void 0) || "function" != typeof s && !!s;
            r ? e[n] = t : i && (e[n] = o());
          } else {
            const t = void 0 === s && null != o,
              r = "function" == typeof s && !!s(o) || "function" != typeof s && !!s;
            (t || r) && (e[n] = o);
          }
        },
        G = e => null != e,
        z = e => e,
        W = e => {
          if (null == e) return {};
          if (Array.isArray(e)) return e.filter(e => null != e).map(W);
          if ("object" == typeof e) {
            const t = {};
            for (const r in e) n(e, r) && null != e[r] && (t[r] = W(e[r]));
            return t;
          }
          return e;
        };
      t.NoOpLogger = class {
        trace() {}
        debug() {}
        info() {}
        warn() {}
        error() {}
      }, t.decorateServiceException = P, t.getValueFromTextNode = U;
    }