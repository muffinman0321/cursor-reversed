60153(e, t, r) {
      const {
          createReadStream: n
        } = r(73024),
        {
          Writable: o
        } = r(57075),
        {
          toUint8Array: s,
          concatBytes: i
        } = r(96851),
        {
          createHash: a,
          createHmac: l
        } = r(77598),
        c = r(38522);
      async function u(e, t, r = 1048576) {
        const n = e.size;
        let o = 0;
        for (; o < n;) {
          const s = e.slice(o, Math.min(n, o + r));
          t(new Uint8Array(await s.arrayBuffer())), o += s.size;
        }
      }
      class d extends o {
        hash;
        constructor(e, t) {
          super(t), this.hash = e;
        }
        _write(e, t, r) {
          try {
            this.hash.update(s(e));
          } catch (e) {
            return r(e);
          }
          r();
        }
      }
      const p = e => "string" == typeof e.path;
      class h {
        digestLength = 16;
        state = Uint32Array.from(m);
        writeBuffer = new DataView(new ArrayBuffer(64));
        bufferLength = 0;
        bytesHashed = 0;
        update(e) {
          const t = s(e);
          let r = 0,
            n = t.byteLength;
          for (this.bytesHashed += n; n > 0;) this.writeBuffer.setUint8(this.bufferLength++, t[r++]), --n, 64 === this.bufferLength && (v(this.state, this.writeBuffer), this.bufferLength = 0);
        }
        async digest() {
          const e = Uint32Array.from(this.state),
            t = new DataView(this.writeBuffer.buffer.slice(0));
          let r = this.bufferLength;
          const n = 8 * this.bytesHashed;
          if (t.setUint8(r++, 128), this.bufferLength % 64 >= 56) {
            for (let e = r; e < 64; ++e) t.setUint8(e, 0);
            v(e, t), r = 0;
          }
          for (let e = r; e < 56; ++e) t.setUint8(e, 0);
          t.setUint32(56, n >>> 0, !0), t.setUint32(60, Math.floor(n / 2 ** 32), !0), v(e, t);
          const o = new Uint8Array(16),
            s = new DataView(o.buffer);
          for (let t = 0; t < 4; ++t) s.setUint32(4 * t, e[t], !0);
          return o;
        }
        reset() {
          this.state.set(m), this.writeBuffer = new DataView(new ArrayBuffer(64)), this.bufferLength = 0, this.bytesHashed = 0;
        }
      }
      const m = [1732584193, 4023233417, 2562383102, 271733878],
        f = 4294967295,
        g = Uint8Array.of(7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21),
        y = Array.from({
          length: 64
        }, (e, t) => Math.abs(Math.sin(t + 1)) * 2 ** 32 >>> 0);
      function v(e, t) {
        let r = e[0],
          n = e[1],
          o = e[2],
          s = e[3];
        for (let e = 0; e < 64; ++e) {
          let i, a;
          e < 16 ? (i = n & o | ~n & s, a = e) : e < 32 ? (i = s & n | o & ~s, a = (5 * e + 1) % 16) : e < 48 ? (i = n ^ o ^ s, a = (3 * e + 5) % 16) : (i = o ^ (n | ~s), a = 7 * e % 16);
          const l = t.getUint32(4 * a, !0),
            c = s;
          s = o, o = n;
          const u = g[4 * (e >> 4) + (3 & e)],
            d = (r + i & f) + (l + y[e] & f) & f;
          n = n + ((d << u | d >>> 32 - u) >>> 0) & f, r = c;
        }
        e[0] = e[0] + r & f, e[1] = e[1] + n & f, e[2] = e[2] + o & f, e[3] = e[3] + s & f;
      }
      const w = (() => {
        try {
          return a("md5"), !0;
        } catch {
          return !1;
        }
      })() ? class {
        digestLength = 16;
        hash = a("md5");
        update(e) {
          this.hash.update(s(e));
        }
        async digest() {
          const e = this.hash.copy().digest();
          return new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
        }
        reset() {
          this.hash = a("md5");
        }
      } : h;
      const b = new Uint32Array(256);
      for (let e = 0; e < 256; ++e) {
        let t = e;
        for (let e = 0; e < 8; ++e) t = 1 & t ? 3988292384 ^ t >>> 1 : t >>> 1;
        b[e] = t >>> 0;
      }
      const _ = 4294967295;
      class S {
        digestLength = 4;
        checksum = _;
        update(e) {
          for (let t = 0; t < e.length; ++t) this.checksum = this.checksum >>> 8 ^ b[255 & (this.checksum ^ e[t])];
        }
        digestSync() {
          return (this.checksum ^ _) >>> 0;
        }
        async digest() {
          const e = this.digestSync(),
            t = new Uint8Array(4);
          return new DataView(t.buffer).setUint32(0, e, !1), t;
        }
        reset() {
          this.checksum = _;
        }
      }
      const x = "function" == typeof c.crc32 ? c.crc32 : void 0,
        k = x ? (T = x, class {
          digestLength = 4;
          value = 0;
          update(e) {
            this.value = T(e, this.value);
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
      var T;
      const E = 64,
        C = 2 ** 53 - 1;
      class I {
        digestLength = 32;
        state = Int32Array.from(A);
        w;
        buffer = new Uint8Array(64);
        bufferLength = 0;
        bytesHashed = 0;
        finished = !1;
        inner;
        outer;
        constructor(e) {
          if (e) {
            const t = I.normalizeKey(e);
            this.inner = new I(), this.outer = new I();
            const {
                inner: r,
                outer: n
              } = this,
              o = new Uint8Array(128);
            for (let e = 0; e < E; ++e) o[e] = 54 ^ t[e], o[e + E] = 92 ^ t[e];
            r.update(o.subarray(0, E)), n.update(o.subarray(E));
          }
        }
        update(e) {
          if (this.finished) throw new Error("Attempted to update an already finished HMAC.");
          if (this.inner) return void this.inner.update(e);
          const t = s(e);
          let r = 0,
            {
              byteLength: n
            } = t;
          if (this.bytesHashed += n, 8 * this.bytesHashed > C) throw new Error("Cannot hash more than 2^53 - 1 bits");
          for (; n > 0;) this.buffer[this.bufferLength++] = t[r++], n--, this.bufferLength === E && (this.hashBuffer(), this.bufferLength = 0);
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
          this.state = Int32Array.from(A), this.buffer = new Uint8Array(64), this.bufferLength = 0, this.bytesHashed = 0;
        }
        digestSync() {
          const e = this.state.slice(),
            t = this.buffer.slice();
          let r = this.bufferLength;
          const n = 8 * this.bytesHashed,
            o = new DataView(t.buffer, t.byteOffset, t.byteLength);
          if (o.setUint8(r++, 128), (r - 1) % E >= 56) {
            for (let e = r; e < E; ++e) o.setUint8(e, 0);
            this.hashBufferWith(e, t), r = 0;
          }
          for (let e = r; e < 56; ++e) o.setUint8(e, 0);
          o.setUint32(56, Math.floor(n / 4294967296), !1), o.setUint32(60, n, !1), this.hashBufferWith(e, t);
          const s = new Uint8Array(32);
          for (let t = 0; t < 8; ++t) s[4 * t] = e[t] >>> 24 & 255, s[4 * t + 1] = e[t] >>> 16 & 255, s[4 * t + 2] = e[t] >>> 8 & 255, s[4 * t + 3] = e[t] >>> 0 & 255;
          return s;
        }
        static normalizeKey(e) {
          const t = s(e);
          if (t.byteLength > E) {
            const e = new I();
            e.update(t);
            const r = e.digestSync(),
              n = new Uint8Array(E);
            return n.set(r), n;
          }
          if (t.byteLength < E) {
            const e = new Uint8Array(E);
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
            o = e[1],
            s = e[2],
            i = e[3],
            a = e[4],
            l = e[5],
            c = e[6],
            u = e[7];
          for (let e = 0; e < E; ++e) {
            if (e < 16) r[e] = (255 & t[4 * e]) << 24 | (255 & t[4 * e + 1]) << 16 | (255 & t[4 * e + 2]) << 8 | 255 & t[4 * e + 3];else {
              let t = r[e - 2];
              const n = (t >>> 17 | t << 15) ^ (t >>> 19 | t << 13) ^ t >>> 10;
              t = r[e - 15];
              const o = (t >>> 7 | t << 25) ^ (t >>> 18 | t << 14) ^ t >>> 3;
              r[e] = (n + r[e - 7] | 0) + (o + r[e - 16] | 0);
            }
            const d = (((a >>> 6 | a << 26) ^ (a >>> 11 | a << 21) ^ (a >>> 25 | a << 7)) + (a & l ^ ~a & c) | 0) + (u + (P[e] + r[e] | 0) | 0) | 0,
              p = ((n >>> 2 | n << 30) ^ (n >>> 13 | n << 19) ^ (n >>> 22 | n << 10)) + (n & o ^ n & s ^ o & s) | 0;
            u = c, c = l, l = a, a = i + d | 0, i = s, s = o, o = n, n = d + p | 0;
          }
          e[0] += n, e[1] += o, e[2] += s, e[3] += i, e[4] += a, e[5] += l, e[6] += c, e[7] += u;
        }
      }
      const A = new Int32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]),
        P = new Int32Array([1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298]),
        M = (() => {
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
            return this.secret ? l("sha256", "string" == typeof (e = this.secret) ? e : ArrayBuffer.isView(e) ? Buffer.from(e.buffer, e.byteOffset, e.byteLength) : Buffer.from(e)) : a("sha256");
            var e;
          }
        } : I;
      const {
          digest: R,
          sign: O,
          importKey: D
        } = globalThis?.crypto?.subtle ?? {},
        N = "function" == typeof R && "function" == typeof O && "function" == typeof D ? globalThis.crypto.subtle : void 0;
      t.Crc32 = k;
    },
    42997(e, t, r) {
      const {
          hasOwn: n
        } = r(11255),
        {
          getSmithyContext: o,
          normalizeProvider: s
        } = r(11255);
      t.normalizeProvider = s;
      const {
        SMITHY_CONTEXT_KEY: i,
        AlgorithmId: a
      } = r(42909);
      const {
          NormalizedSchema: l
        } = r(93353),
        c = (e, t) => {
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
            o = r => (e.forEach(e => {
              r.add(e.middleware, {
                ...e
              });
            }), t.forEach(e => {
              r.addRelativeTo(e.middleware, {
                ...e
              });
            }), r.identifyOnResolve?.(a.identifyOnResolve()), r),
            s = e => {
              const t = [];
              return e.before.forEach(e => {
                0 === e.before.length && 0 === e.after.length ? t.push(e) : t.push(...s(e));
              }), t.push(e), e.after.reverse().forEach(e => {
                0 === e.before.length && 0 === e.after.length ? t.push(e) : t.push(...s(e));
              }), t;
            },
            i = (r = !1) => {
              const n = [],
                o = [],
                i = {};
              e.forEach(e => {
                const t = {
                  ...e,
                  before: [],
                  after: []
                };
                for (const e of c(t.name, t.aliases)) i[e] = t;
                n.push(t);
              }), t.forEach(e => {
                const t = {
                  ...e,
                  before: [],
                  after: []
                };
                for (const e of c(t.name, t.aliases)) i[e] = t;
                o.push(t);
              }), o.forEach(e => {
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
              return (a = n, a.sort((e, t) => p[t.step] - p[e.step] || h[t.priority || "normal"] - h[e.priority || "normal"])).map(s).reduce((e, t) => (e.push(...t), e), []);
            },
            a = {
              add: (t, r = {}) => {
                const {
                    name: o,
                    override: s,
                    aliases: i
                  } = r,
                  a = {
                    step: "initialize",
                    priority: "normal",
                    middleware: t,
                    ...r
                  },
                  l = c(o, i);
                if (l.length > 0) {
                  if (l.some(e => n.has(e))) {
                    if (!s) throw new Error(`Duplicate middleware name '${u(o, i)}'`);
                    for (const t of l) {
                      const r = e.findIndex(e => e.name === t || e.aliases?.some(e => e === t));
                      if (-1 === r) continue;
                      const n = e[r];
                      if (n.step !== a.step || a.priority !== n.priority) throw new Error(`"${u(n.name, n.aliases)}" middleware with ${n.priority} priority in ${n.step} step cannot be overridden by "${u(o, i)}" middleware with ${a.priority} priority in ${a.step} step.`);
                      e.splice(r, 1);
                    }
                  }
                  for (const e of l) n.add(e);
                }
                e.push(a);
              },
              addRelativeTo: (e, r) => {
                const {
                    name: o,
                    override: s,
                    aliases: i
                  } = r,
                  a = {
                    middleware: e,
                    ...r
                  },
                  l = c(o, i);
                if (l.length > 0) {
                  if (l.some(e => n.has(e))) {
                    if (!s) throw new Error(`Duplicate middleware name '${u(o, i)}'`);
                    for (const e of l) {
                      const r = t.findIndex(t => t.name === e || t.aliases?.some(t => t === e));
                      if (-1 === r) continue;
                      const n = t[r];
                      if (n.toMiddleware !== a.toMiddleware || n.relation !== a.relation) throw new Error(`"${u(n.name, n.aliases)}" middleware ${n.relation} "${n.toMiddleware}" middleware cannot be overridden by "${u(o, i)}" middleware ${a.relation} "${a.toMiddleware}" middleware.`);
                      t.splice(r, 1);
                    }
                  }
                  for (const e of l) n.add(e);
                }
                t.push(a);
              },
              clone: () => o(d()),
              use: e => {
                e.applyToStack(a);
              },
              remove: r => "string" == typeof r ? (r => {
                let o = !1;
                const s = e => {
                  const t = c(e.name, e.aliases);
                  if (t.includes(r)) {
                    o = !0;
                    for (const e of t) n.delete(e);
                    return !1;
                  }
                  return !0;
                };
                return e = e.filter(s), t = t.filter(s), o;
              })(r) : (r => {
                let o = !1;
                const s = e => {
                  if (e.middleware === r) {
                    o = !0;
                    for (const t of c(e.name, e.aliases)) n.delete(t);
                    return !1;
                  }
                  return !0;
                };
                return e = e.filter(s), t = t.filter(s), o;
              })(r),
              removeByTag: r => {
                let o = !1;
                const s = e => {
                  const {
                    tags: t,
                    name: s,
                    aliases: i
                  } = e;
                  if (t && t.includes(r)) {
                    const e = c(s, i);
                    for (const t of e) n.delete(t);
                    return o = !0, !1;
                  }
                  return !0;
                };
                return e = e.filter(s), t = t.filter(s), o;
              },
              concat: e => {
                const t = o(d());
                return t.use(e), t.identifyOnResolve(r || t.identifyOnResolve() || (e.identifyOnResolve?.() ?? !1)), t;
              },
              applyToStack: o,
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
        h = {
          high: 3,
          normal: 2,
          low: 1
        },
        m = () => {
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
      const v = async ({
          minDelay: e,
          maxDelay: t,
          maxWaitTime: r,
          abortController: n,
          client: o,
          abortSignal: s
        }, i, a) => {
          const l = {},
            [c, u] = [1e3 * e, 1e3 * t];
          let d = 0;
          const p = Date.now() + 1e3 * r,
            h = Date.now() + 6e4;
          let m = !1;
          for (;;) {
            if (d > 0) {
              const e = _(c, u, d, p);
              if (n?.signal?.aborted || s?.aborted) {
                const e = "AbortController signal aborted.";
                return l[e] |= 0, l[e] += 1, {
                  state: y.ABORTED,
                  observedResponses: l
                };
              }
              if (Date.now() + e > p) return {
                state: y.TIMEOUT,
                observedResponses: l
              };
              await f(e / 1e3);
            }
            const {
              state: e,
              reason: t
            } = await a(o, i);
            if (t) {
              const e = b(t);
              l[e] |= 0, l[e] += 1;
            }
            if (e !== y.RETRY) return {
              state: e,
              reason: t,
              final: t,
              observedResponses: l
            };
            d += 1, !m && Date.now() >= h && (w(l, o), m = !0);
          }
        },
        w = (e = {}, t) => {
          const r = Object.keys(e);
          let n = 0;
          for (const t of r) {
            const r = 0 | e[t];
            t.startsWith("403:") && (n += r);
          }
          const o = t?.config?.logger,
            s = "function" != typeof o?.warn || o.constructor?.name?.includes?.("NoOpLogger") ? console : o;
          (n >= 3 || r[r.length - 1]?.startsWith("403:")) && s.warn("@smithy/util-waiter WARN - 403 status code encountered during waiter polling.");
        },
        b = e => {
          const t = e?.$response?.statusCode ?? e?.$metadata?.httpStatusCode;
          return e?.$responseBodyText ? `${t ? t + ": " : ""}Deserialization error for body: ${e.$responseBodyText}` : t ? e?.$response || e?.message ? `${t ?? "Unknown"}: ${e?.message}` : `${t}: OK` : String(e?.message ?? JSON.stringify(e, m()) ?? "Unknown");
        },
        _ = (e, t, r, n) => {
          if (r > Math.log(t / e) / Math.log(2) + 1) return t;
          const o = e * 2 ** (r - 1),
            s = Math.min(o, t),
            i = S(e, s);
          if (Date.now() + i > n) {
            const e = n - Date.now();
            return Math.max(0, e - 500);
          }
          return i;
        },
        S = (e, t) => e + Math.random() * (t - e),
        x = e => {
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
      const k = "***SensitiveInformation***";
      function T(e, t) {
        if (null == t) return t;
        const r = l.of(e);
        if (r.getMergedTraits().sensitive) return k;
        if (r.isListSchema()) {
          if (!!r.getValueSchema().getMergedTraits().sensitive) return k;
        } else if (r.isMapSchema()) {
          if (!!r.getKeySchema().getMergedTraits().sensitive || !!r.getValueSchema().getMergedTraits().sensitive) return k;
        } else if (r.isStructSchema() && "object" == typeof t) {
          const e = t,
            n = {};
          for (const [t, o] of r.structIterator()) null != e[t] && (n[t] = T(o, e[t]));
          return n;
        }
        return t;
      }
      class E {
        middlewareStack = d();
        schema;
        static classBuilder() {
          return new C();
        }
        resolveMiddlewareWithContext(e, t, r, {
          middlewareFn: n,
          clientName: o,
          commandName: s,
          inputFilterSensitiveLog: a,
          outputFilterSensitiveLog: l,
          smithyContext: c,
          additionalContext: u,
          CommandCtor: d
        }) {
          for (const o of n.bind(this)(d, e, t, r)) this.middlewareStack.use(o);
          const p = e.concat(this.middlewareStack),
            {
              logger: h
            } = t,
            m = {
              logger: h,
              clientName: o,
              commandName: s,
              inputFilterSensitiveLog: a,
              outputFilterSensitiveLog: l,
              [i]: {
                commandInstance: this,
                ...c
              },
              ...u
            },
            {
              requestHandler: f
            } = t;
          let g = r ?? {};
          return c.eventStream && (g = {
            isEventStream: !0,
            ...g
          }), p.resolve(e => f.handle(e.request, g), m);
        }
      }
      class C {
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
          return t = class extends E {
            input;
            static getEndpointParameterInstructions() {
              return e._ep;
            }
            constructor(...[t]) {
              super(), this.input = t ?? {}, e._init(this), this.schema = e._operationSchema;
            }
            resolveMiddleware(r, n, o) {
              const s = e._operationSchema,
                i = s?.[4] ?? s?.input,
                a = s?.[5] ?? s?.output;
              return this.resolveMiddlewareWithContext(r, n, o, {
                CommandCtor: t,
                middlewareFn: e._middlewareFn,
                clientName: e._clientName,
                commandName: e._commandName,
                inputFilterSensitiveLog: e._inputFilterSensitiveLog ?? (s ? T.bind(null, i) : e => e),
                outputFilterSensitiveLog: e._outputFilterSensitiveLog ?? (s ? T.bind(null, a) : e => e),
                smithyContext: e._smithyContext,
                additionalContext: e._additionalContext
              });
            }
            serialize = e._serializer;
            deserialize = e._deserializer;
          };
        }
      }
      class I extends Error {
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
          return I.prototype.isPrototypeOf(t) || Boolean(t.$fault) && Boolean(t.$metadata) && ("client" === t.$fault || "server" === t.$fault);
        }
        static [Symbol.hasInstance](e) {
          if (!e) return !1;
          const t = e;
          return this === I ? I.isInstance(e) : !!I.isInstance(e) && (t.name && this.name ? this.prototype.isPrototypeOf(e) || t.name === this.name : this.prototype.isPrototypeOf(e));
        }
      }
      const A = (e, t = {}) => {
          Object.entries(t).filter(([, e]) => void 0 !== e).forEach(([t, r]) => {
            null != e[t] && "" !== e[t] || (e[t] = r);
          });
          const r = e.message || e.Message || "UnknownError";
          return e.message = r, delete e.Message, e;
        },
        P = ({
          output: e,
          parsedBody: t,
          exceptionCtor: r,
          errorCode: n
        }) => {
          const o = M(e),
            s = o.httpStatusCode ? o.httpStatusCode + "" : void 0,
            i = new r({
              name: t?.code || t?.Code || n || s || "UnknownError",
              $fault: "client",
              $metadata: o
            });
          throw A(i, t);
        },
        M = e => ({
          httpStatusCode: e.statusCode,
          requestId: e.headers["x-amzn-requestid"] ?? e.headers["x-amzn-request-id"] ?? e.headers["x-amz-request-id"],
          extendedRequestId: e.headers["x-amz-id-2"],
          cfId: e.headers["x-amz-cf-id"]
        });
      let R = !1;
      const O = Object.values(a),
        D = e => {
          const t = [];
          for (const r in a) {
            if (!n(a, r)) continue;
            const o = a[r];
            void 0 !== e[o] && t.push({
              algorithmId: () => o,
              checksumConstructor: () => e[o]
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
                o = r.checksumConstructor();
              O.includes(n) ? e.checksumAlgorithms[n.toUpperCase()] = o : e.checksumAlgorithms[n] = o, t.push(r);
            },
            checksumAlgorithms: () => t
          };
        },
        N = e => {
          const t = {};
          return e.checksumAlgorithms().forEach(e => {
            const r = e.algorithmId();
            O.includes(r) && (t[r] = e.checksumConstructor());
          }), t;
        },
        F = e => ({
          setRetryStrategy(t) {
            e.retryStrategy = t;
          },
          retryStrategy: () => e.retryStrategy
        }),
        L = e => {
          const t = {};
          return t.retryStrategy = e.retryStrategy(), t;
        },
        U = e => Object.assign(D(e), F(e)),
        B = U,
        $ = e => {
          const t = "#text";
          for (const r in e) n(e, r) && (void 0 !== e[r][t] ? e[r] = e[r][t] : "object" == typeof e[r] && null !== e[r] && (e[r] = $(e[r])));
          return e;
        };
      function q(e, t, r) {
        let o, s, i;
        if (void 0 === t && void 0 === r) o = {}, i = e;else {
          if (o = e, "function" == typeof t) return s = t, i = r, j(o, s, i);
          i = t;
        }
        for (const e in i) n(i, e) && (Array.isArray(i[e]) ? J(o, null, i, e) : o[e] = i[e]);
        return o;
      }
      const j = (e, t, r) => q(e, Object.entries(r).reduce((e, [r, n]) => (Array.isArray(n) ? e[r] = n : e[r] = "function" == typeof n ? [t, n()] : [t, n], e), {})),
        J = (e, t, r, n) => {
          if (null !== t) {
            let o = r[n];
            "function" == typeof o && (o = [, o]);
            const [s = z, i = H, a = n] = o;
            return void (("function" == typeof s && s(t[a]) || "function" != typeof s && s) && (e[n] = i(t[a])));
          }
          let [o, s] = r[n];
          if ("function" == typeof s) {
            let t;
            const r = void 0 === o && null != (t = s()),
              i = "function" == typeof o && !!o(void 0) || "function" != typeof o && !!o;
            r ? e[n] = t : i && (e[n] = s());
          } else {
            const t = void 0 === o && null != s,
              r = "function" == typeof o && !!o(s) || "function" != typeof o && !!o;
            (t || r) && (e[n] = s);
          }
        },
        z = e => null != e,
        H = e => e,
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
      }, t.decorateServiceException = A, t.getValueFromTextNode = $;
    }