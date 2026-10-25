30043(e, t, r) {
    "use strict";

    r.d(t, {
      $: () => m
    });
    var n = r(96851),
      s = r(73931);
    function i(e) {
      const t = e && "object" == typeof e && "reason" in e ? e.reason : void 0;
      if (t) {
        if (t instanceof Error) {
          const e = new Error("Request aborted");
          return e.name = "AbortError", e.cause = t, e;
        }
        const e = new Error(String(t));
        return e.name = "AbortError", e;
      }
      const r = new Error("Request aborted");
      return r.name = "AbortError", r;
    }
    const o = ["ECONNRESET", "EPIPE", "ETIMEDOUT"],
      a = e => {
        const t = {};
        for (const r in e) {
          if (!(0, n.$3)(e, r)) continue;
          const s = e[r];
          t[r] = Array.isArray(s) ? s.join(",") : s;
        }
        return t;
      };
    var c = r(44708),
      l = r.n(c);
    const u = (e, t) => setTimeout(e, t),
      d = e => clearTimeout(e);
    var h = r(57075);
    async function f(e, t, r = 6e3, n = !1) {
      const s = t.headers,
        i = s ? s.Expect || s.expect : void 0;
      let o = -1,
        a = !0;
      n || "100-continue" !== i || (a = await Promise.race([new Promise(e => {
        o = Number(u(() => e(!0), Math.max(6e3, r)));
      }), new Promise(t => {
        e.on("continue", () => {
          d(o), t(!0);
        }), e.on("response", () => {
          d(o), t(!1);
        }), e.on("error", () => {
          d(o), t(!1);
        });
      })])), a && function (e, t) {
        if (t instanceof h.Readable) return void t.pipe(e);
        if (t) {
          const r = Buffer.isBuffer(t);
          if (r || "string" == typeof t) return void (r && 0 === t.byteLength ? e.end() : e.end(t));
          const n = t;
          return "object" == typeof n && n.buffer && "number" == typeof n.byteOffset && "number" == typeof n.byteLength ? void e.end(Buffer.from(n.buffer, n.byteOffset, n.byteLength)) : void e.end(Buffer.from(t));
        }
        e.end();
      }(e, t.body);
    }
    let p, g;
    class m {
      config;
      configProvider;
      socketWarningTimestamp = 0;
      externalAgent = !1;
      metadata = {
        handlerProtocol: "http/1.1"
      };
      static create(e) {
        return "function" == typeof e?.handle ? e : new m(e);
      }
      static checkSocketUsage(e, t, r = console) {
        const {
          sockets: s,
          requests: i,
          maxSockets: o
        } = e;
        if ("number" != typeof o || o === 1 / 0) return t;
        if (Date.now() - 15e3 < t) return t;
        if (s && i) for (const e in s) {
          if (!(0, n.$3)(s, e)) continue;
          const t = s[e]?.length ?? 0,
            a = i[e]?.length ?? 0;
          if (t >= o && a >= 2 * o) return r?.warn?.(`@smithy/node-http-handler:WARN - socket usage at capacity=${t} and ${a} additional requests are enqueued.\nSee https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/node-configuring-maxsockets.html\nor increase socketAcquisitionWarningTimeout=(millis) in the NodeHttpHandler config.`), Date.now();
        }
        return t;
      }
      constructor(e) {
        this.configProvider = new Promise((t, r) => {
          "function" == typeof e ? e().then(e => {
            t(this.resolveDefaultConfig(e));
          }).catch(r) : t(this.resolveDefaultConfig(e));
        });
      }
      destroy() {
        this.config?.httpAgent?.destroy(), this.config?.httpsAgent?.destroy();
      }
      async handle(e, {
        abortSignal: t,
        requestTimeout: r
      } = {}) {
        this.config || (this.config = await this.configProvider);
        const n = this.config,
          c = n.logger,
          h = "https:" === e.protocol;
        return h || this.config.httpAgent || (this.config.httpAgent = await this.config.httpAgentProvider()), new Promise((y, w) => {
          let S,
            b = -1,
            v = -1,
            E = -1,
            x = -1,
            N = -1;
          const T = () => {
              d(b), d(v), d(E), d(x), d(N);
            },
            _ = async e => {
              await S, T(), w(e);
            };
          if (t?.aborted) {
            const e = i(t);
            return void _(e);
          }
          const A = e.headers,
            C = !!A && "100-continue" === (A.Expect ?? A.expect);
          let I = h ? n.httpsAgent : n.httpAgent;
          C && !this.externalAgent && (I = new (h ? l().Agent : p)({
            keepAlive: !1,
            maxSockets: 1 / 0
          })), b = u(() => {
            this.socketWarningTimestamp = m.checkSocketUsage(I, this.socketWarningTimestamp, c);
          }, n.socketAcquisitionWarningTimeout ?? (n.requestTimeout ?? 2e3) + (n.connectionTimeout ?? 1e3));
          const R = e.query ? (0, s.Go)(e.query) : "";
          let k;
          if (null != e.username || null != e.password) {
            k = `${e.username ?? ""}:${e.password ?? ""}`;
          }
          let O = e.path;
          R && (O += `?${R}`), e.fragment && (O += `#${e.fragment}`);
          let D = e.hostname ?? "";
          D = "[" === D[0] && D.endsWith("]") ? e.hostname.slice(1, -1) : e.hostname;
          const M = {
              headers: e.headers,
              host: D,
              method: e.method,
              path: O,
              port: e.port,
              agent: I,
              auth: k
            },
            $ = (h ? l().request : g)(M, e => {
              (async e => {
                await S, T(), y(e);
              })({
                response: new s.HttpResponse({
                  statusCode: e.statusCode || -1,
                  reason: e.statusMessage,
                  headers: a(e.headers),
                  body: e
                })
              });
            });
          if ($.on("error", e => {
            o.includes(e.code) ? _(Object.assign(e, {
              name: "TimeoutError"
            })) : _(e);
          }), t) {
            const e = () => {
              $.destroy();
              const e = i(t);
              _(e);
            };
            if ("function" == typeof t.addEventListener) {
              const r = t;
              r.addEventListener("abort", e, {
                once: !0
              }), $.once("close", () => r.removeEventListener("abort", e));
            } else t.onabort = e;
          }
          const P = r ?? n.requestTimeout;
          v = ((e, t, r = 0) => {
            if (!r) return -1;
            const n = n => {
              const s = u(() => {
                  e.destroy(), t(Object.assign(new Error(`@smithy/node-http-handler - the request socket did not establish a connection with the server within the configured timeout of ${r} ms.`), {
                    name: "TimeoutError"
                  }));
                }, r - n),
                i = e => {
                  e?.connecting ? e.on("connect", () => {
                    d(s);
                  }) : d(s);
                };
              e.socket ? i(e.socket) : e.on("socket", i);
            };
            return r < 2e3 ? (n(0), 0) : u(n.bind(null, 1e3), 1e3);
          })($, _, n.connectionTimeout), E = ((e, t, r = 0, n, s) => r ? u(() => {
            let i = `@smithy/node-http-handler - [${n ? "ERROR" : "WARN"}] a request has exceeded the configured ${r} ms requestTimeout.`;
            if (n) {
              const r = Object.assign(new Error(i), {
                name: "TimeoutError",
                code: "ETIMEDOUT"
              });
              e.destroy(r), t(r);
            } else i += " Init client requestHandler with throwOnRequestTimeout=true to turn this into an error.", s?.warn?.(i);
          }, r) : -1)($, _, P, n.throwOnRequestTimeout, c ?? console), x = ((e, t, r = 0) => {
            const n = n => {
              const s = r - n,
                i = () => {
                  e.destroy(), t(Object.assign(new Error(`@smithy/node-http-handler - the request socket timed out after ${r} ms of inactivity (configured by client requestHandler).`), {
                    name: "TimeoutError"
                  }));
                };
              e.socket ? (e.socket.setTimeout(s, i), e.on("close", () => e.socket?.removeListener("timeout", i))) : e.setTimeout(s, i);
            };
            return 0 < r && r < 6e3 ? (n(0), 0) : u(n.bind(null, 0 === r ? 0 : 3e3), 3e3);
          })($, _, n.socketTimeout);
          const j = M.agent;
          "object" == typeof j && "keepAlive" in j && (N = ((e, {
            keepAlive: t,
            keepAliveMsecs: r
          }, n = 3e3) => {
            if (!0 !== t) return -1;
            const s = () => {
              e.socket ? e.socket.setKeepAlive(t, r || 0) : e.on("socket", e => {
                e.setKeepAlive(t, r || 0);
              });
            };
            return 0 === n ? (s(), 0) : u(s, n);
          })($, {
            keepAlive: j.keepAlive,
            keepAliveMsecs: j.keepAliveMsecs
          })), S = f($, e, P, this.externalAgent).catch(e => (T(), w(e)));
        });
      }
      updateHttpClientConfig(e, t) {
        this.config = void 0, this.configProvider = this.configProvider.then(r => e === Symbol.for("logger") ? {
          ...r,
          logger: r.logger ?? t
        } : {
          ...r,
          [e]: t
        });
      }
      httpHandlerConfigs() {
        return this.config ?? {};
      }
      resolveDefaultConfig(e) {
        const {
            requestTimeout: t,
            connectionTimeout: n,
            socketTimeout: s,
            socketAcquisitionWarningTimeout: i,
            httpAgent: o,
            httpsAgent: a,
            throwOnRequestTimeout: c,
            logger: u
          } = e || {},
          d = !0;
        return {
          connectionTimeout: n,
          requestTimeout: t,
          socketTimeout: s,
          socketAcquisitionWarningTimeout: i,
          throwOnRequestTimeout: c,
          httpAgentProvider: async () => {
            const e = await Promise.resolve().then(r.t.bind(r, 37067, 23)),
              {
                Agent: t,
                request: n
              } = e.default ?? e;
            return g = n, p = t, o instanceof p || "function" == typeof o?.destroy ? (this.externalAgent = !0, o) : new p({
              keepAlive: d,
              maxSockets: 50,
              ...o
            });
          },
          httpsAgent: (() => a instanceof l().Agent || "function" == typeof a?.destroy ? (this.externalAgent = !0, a) : new (l().Agent)({
            keepAlive: d,
            maxSockets: 50,
            ...a
          }))(),
          logger: u
        };
      }
    }
  },
  4644(e, t, r) {
    "use strict";

    r.d(t, ["B", 0, (e, t, r) => {
      let n,
        s,
        i,
        o = !1;
      const a = async () => {
        s || (s = e());
        try {
          n = await s, i = !0, o = !1;
        } finally {
          s = void 0;
        }
        return n;
      };
      return void 0 === t ? async e => (i && !e?.forceRefresh || (n = await a()), n) : async e => (i && !e?.forceRefresh || (n = await a()), o ? n : r && !r(n) ? (o = !0, n) : t(n) ? (await a(), n) : n);
    }]);
  },
  7369(e, t, r) {
    "use strict";

    r.d(t, {
      c: () => n
    });
    class n {
      statusCode;
      reason;
      headers;
      body;
      constructor(e) {
        this.statusCode = e.statusCode, this.reason = e.reason, this.headers = e.headers || {}, this.body = e.body;
      }
      static isInstance(e) {
        if (!e) return !1;
        const t = e;
        return "number" == typeof t.statusCode && "object" == typeof t.headers;
      }
    }
  },
  16182(e, t, r) {
    "use strict";

    r.r(t), r.d(t, {
      Field: () => o,
      Fields: () => a,
      HttpRequest: () => c.K,
      HttpResponse: () => l.c,
      getHttpHandlerExtensionConfiguration: () => n,
      isValidHostname: () => u,
      resolveHttpHandlerRuntimeConfig: () => s
    });
    const n = e => ({
        setHttpHandler(t) {
          e.httpHandler = t;
        },
        httpHandler: () => e.httpHandler,
        updateHttpClientConfig(t, r) {
          e.httpHandler?.updateHttpClientConfig(t, r);
        },
        httpHandlerConfigs: () => e.httpHandler.httpHandlerConfigs()
      }),
      s = e => ({
        httpHandler: e.httpHandler()
      });
    var i;
    !function (e) {
      e[e.HEADER = 0] = "HEADER", e[e.TRAILER = 1] = "TRAILER";
    }(i || (i = {}));
    class o {
      name;
      kind;
      values;
      constructor({
        name: e,
        kind: t = i.HEADER,
        values: r = []
      }) {
        this.name = e, this.kind = t, this.values = r;
      }
      add(e) {
        this.values.push(e);
      }
      set(e) {
        this.values = e;
      }
      remove(e) {
        this.values = this.values.filter(t => t !== e);
      }
      toString() {
        return this.values.map(e => e.includes(",") || e.includes(" ") ? `"${e}"` : e).join(", ");
      }
      get() {
        return this.values;
      }
    }
    class a {
      entries = {};
      encoding;
      constructor({
        fields: e = [],
        encoding: t = "utf-8"
      }) {
        e.forEach(this.setField.bind(this)), this.encoding = t;
      }
      setField(e) {
        this.entries[e.name.toLowerCase()] = e;
      }
      getField(e) {
        return this.entries[e.toLowerCase()];
      }
      removeField(e) {
        delete this.entries[e.toLowerCase()];
      }
      getByType(e) {
        return Object.values(this.entries).filter(t => t.kind === e);
      }
    }
    var c = r(50333),
      l = r(7369);
    function u(e) {
      return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(e);
    }
  },
  7035(e, t, r) {
    "use strict";

    r.d(t, {
      B: () => $
    });
    var n,
      s = r(96851);
    class i {
      format(e) {
        const t = [];
        for (const r of Object.keys(e)) {
          const n = (0, s.fromUtf8)(r);
          t.push(Uint8Array.from([n.byteLength]), n, this.formatHeaderValue(e[r]));
        }
        const r = new Uint8Array(t.reduce((e, t) => e + t.byteLength, 0));
        let n = 0;
        for (const e of t) r.set(e, n), n += e.byteLength;
        return r;
      }
      formatHeaderValue(e) {
        switch (e.type) {
          case "boolean":
            return Uint8Array.from([e.value ? 0 : 1]);
          case "byte":
            return Uint8Array.from([2, e.value]);
          case "short":
            const t = new DataView(new ArrayBuffer(3));
            return t.setUint8(0, 3), t.setInt16(1, e.value, !1), new Uint8Array(t.buffer);
          case "integer":
            const r = new DataView(new ArrayBuffer(5));
            return r.setUint8(0, 4), r.setInt32(1, e.value, !1), new Uint8Array(r.buffer);
          case "long":
            const n = new Uint8Array(9);
            return n[0] = 5, n.set(e.value.bytes, 1), n;
          case "binary":
            const i = new DataView(new ArrayBuffer(3 + e.value.byteLength));
            i.setUint8(0, 6), i.setUint16(1, e.value.byteLength, !1);
            const c = new Uint8Array(i.buffer);
            return c.set(e.value, 3), c;
          case "string":
            const l = (0, s.fromUtf8)(e.value),
              u = new DataView(new ArrayBuffer(3 + l.byteLength));
            u.setUint8(0, 7), u.setUint16(1, l.byteLength, !1);
            const d = new Uint8Array(u.buffer);
            return d.set(l, 3), d;
          case "timestamp":
            const h = new Uint8Array(9);
            return h[0] = 8, h.set(a.fromNumber(e.value.valueOf()).bytes, 1), h;
          case "uuid":
            if (!o.test(e.value)) throw new Error(`Invalid UUID received: ${e.value}`);
            const f = new Uint8Array(17);
            return f[0] = 9, f.set((0, s.fromHex)(e.value.replace(/\-/g, "")), 1), f;
        }
      }
    }
    !function (e) {
      e[e.boolTrue = 0] = "boolTrue", e[e.boolFalse = 1] = "boolFalse", e[e.byte = 2] = "byte", e[e.short = 3] = "short", e[e.integer = 4] = "integer", e[e.long = 5] = "long", e[e.byteArray = 6] = "byteArray", e[e.string = 7] = "string", e[e.timestamp = 8] = "timestamp", e[e.uuid = 9] = "uuid";
    }(n || (n = {}));
    const o = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
    class a {
      bytes;
      constructor(e) {
        if (this.bytes = e, 8 !== e.byteLength) throw new Error("Int64 buffers must be exactly 8 bytes");
      }
      static fromNumber(e) {
        if (e > 0x8000000000000000 || e < -0x8000000000000000) throw new Error(`${e} is too large (or, if negative, too small) to represent as an Int64`);
        const t = new Uint8Array(8);
        for (let r = 7, n = Math.abs(Math.round(e)); r > -1 && n > 0; r--, n /= 256) t[r] = n;
        return e < 0 && c(t), new a(t);
      }
      valueOf() {
        const e = this.bytes.slice(0),
          t = 128 & e[0];
        return t && c(e), parseInt((0, s.toHex)(e), 16) * (t ? -1 : 1);
      }
      toString() {
        return String(this.valueOf());
      }
    }
    function c(e) {
      for (let t = 0; t < 8; t++) e[t] ^= 255;
      for (let t = 7; t > -1 && (e[t]++, 0 === e[t]); t--);
    }
    var l = r(42997),
      u = r(73931);
    const d = "X-Amz-Date",
      h = "X-Amz-Signature",
      f = "X-Amz-Security-Token",
      p = "authorization",
      g = d.toLowerCase(),
      m = [p, g, "date"],
      y = h.toLowerCase(),
      w = "x-amz-content-sha256",
      S = f.toLowerCase(),
      b = {
        authorization: !0,
        "cache-control": !0,
        connection: !0,
        expect: !0,
        from: !0,
        "keep-alive": !0,
        "max-forwards": !0,
        pragma: !0,
        referer: !0,
        te: !0,
        trailer: !0,
        "transfer-encoding": !0,
        upgrade: !0,
        "user-agent": !0,
        "x-amzn-trace-id": !0
      },
      v = /^proxy-/,
      E = /^sec-/,
      x = "AWS4-HMAC-SHA256",
      N = "AWS4-HMAC-SHA256-PAYLOAD",
      T = "aws4_request",
      _ = e => "number" == typeof e ? new Date(1e3 * e) : "string" == typeof e ? Number(e) ? new Date(1e3 * Number(e)) : new Date(e) : e;
    class A {
      service;
      regionProvider;
      credentialProvider;
      sha256;
      uriEscapePath;
      applyChecksum;
      constructor({
        applyChecksum: e,
        credentials: t,
        region: r,
        service: n,
        sha256: s,
        uriEscapePath: i = !0
      }) {
        this.service = n, this.sha256 = s, this.uriEscapePath = i, this.applyChecksum = "boolean" != typeof e || e, this.regionProvider = (0, l.normalizeProvider)(r), this.credentialProvider = (0, l.normalizeProvider)(t);
      }
      createCanonicalRequest(e, t, r) {
        const n = Object.keys(t).sort();
        return `${e.method}\n${this.getCanonicalPath(e)}\n${(({
          query: e = {}
        }) => {
          const t = [],
            r = {};
          for (const n of Object.keys(e)) {
            if (n.toLowerCase() === y) continue;
            const s = (0, u.o$)(n);
            t.push(s);
            const i = e[n];
            "string" == typeof i ? r[s] = `${s}=${(0, u.o$)(i)}` : Array.isArray(i) && (r[s] = i.slice(0).reduce((e, t) => e.concat([`${s}=${(0, u.o$)(t)}`]), []).sort().join("&"));
          }
          return t.sort().map(e => r[e]).filter(e => e).join("&");
        })(e)}\n${n.map(e => `${e}:${t[e]}`).join("\n")}\n\n${n.join(";")}\n${r}`;
      }
      async createStringToSign(e, t, r, n) {
        const i = new this.sha256();
        i.update((0, s.toUint8Array)(r));
        const o = await i.digest();
        return `${n}\n${e}\n${t}\n${(0, s.toHex)(o)}`;
      }
      getCanonicalPath({
        path: e
      }) {
        if (this.uriEscapePath) {
          const t = [];
          for (const r of e.split("/")) 0 !== r?.length && "." !== r && (".." === r ? t.pop() : t.push(r));
          const r = `${e?.startsWith("/") ? "/" : ""}${t.join("/")}${t.length > 0 && e?.endsWith("/") ? "/" : ""}`;
          return (0, u.o$)(r).replace(/%2F/g, "/");
        }
        return e;
      }
      validateResolvedCredentials(e) {
        if ("object" != typeof e || "string" != typeof e.accessKeyId || "string" != typeof e.secretAccessKey) throw new Error("Resolved credential object is not valid");
      }
      formatDate(e) {
        const t = (r = e, _(r).toISOString().replace(/\.\d{3}Z$/, "Z")).replace(/[\-:]/g, "");
        var r;
        return {
          longDate: t,
          shortDate: t.slice(0, 8)
        };
      }
      getCanonicalHeaderList(e) {
        return Object.keys(e).sort().join(";");
      }
    }
    const C = {},
      I = [],
      R = (e, t, r) => `${e}/${t}/${r}/${T}`,
      k = (e, t, r) => {
        const n = new e(t);
        return n.update((0, s.toUint8Array)(r)), n.digest();
      },
      O = ({
        headers: e
      }, t, r) => {
        const n = {};
        for (const s of Object.keys(e).sort()) {
          if (null == e[s]) continue;
          const i = s.toLowerCase();
          (i in b || t?.has(i) || v.test(i) || E.test(i)) && (!r || r && !r.has(i)) || (n[i] = e[s].trim().replace(/\s+/g, " "));
        }
        return n;
      },
      D = async ({
        headers: e,
        body: t
      }, r) => {
        for (const t of Object.keys(e)) if (t.toLowerCase() === w) return e[t];
        if (null == t) return "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
        if ("string" == typeof t || ArrayBuffer.isView(t) || (0, s.mw)(t)) {
          const e = new r();
          return e.update((0, s.toUint8Array)(t)), (0, s.toHex)(await e.digest());
        }
        return "UNSIGNED-PAYLOAD";
      },
      M = e => {
        e = u.HttpRequest.clone(e);
        for (const t of Object.keys(e.headers)) m.indexOf(t.toLowerCase()) > -1 && delete e.headers[t];
        return e;
      };
    class $ extends A {
      headerFormatter = new i();
      constructor({
        applyChecksum: e,
        credentials: t,
        region: r,
        service: n,
        sha256: s,
        uriEscapePath: i = !0
      }) {
        super({
          applyChecksum: e,
          credentials: t,
          region: r,
          service: n,
          sha256: s,
          uriEscapePath: i
        });
      }
      async presign(e, t = {}) {
        const {
            signingDate: r = new Date(),
            expiresIn: n = 3600,
            unsignableHeaders: s,
            unhoistableHeaders: i,
            signableHeaders: o,
            hoistableHeaders: a,
            signingRegion: c,
            signingService: l
          } = t,
          p = await this.credentialProvider();
        this.validateResolvedCredentials(p);
        const g = c ?? (await this.regionProvider()),
          {
            longDate: m,
            shortDate: y
          } = this.formatDate(r);
        if (n > 604800) return Promise.reject("Signature version 4 presigned URLs must have an expiration date less than one week in the future");
        const w = R(y, g, l ?? this.service),
          S = ((e, t = {}) => {
            const {
              headers: r,
              query: n = {}
            } = u.HttpRequest.clone(e);
            for (const e of Object.keys(r)) {
              const s = e.toLowerCase();
              ("x-amz-" === s.slice(0, 6) && !t.unhoistableHeaders?.has(s) || t.hoistableHeaders?.has(s)) && (n[e] = r[e], delete r[e]);
            }
            return {
              ...e,
              headers: r,
              query: n
            };
          })(M(e), {
            unhoistableHeaders: i,
            hoistableHeaders: a
          });
        p.sessionToken && (S.query[f] = p.sessionToken), S.query["X-Amz-Algorithm"] = x, S.query["X-Amz-Credential"] = `${p.accessKeyId}/${w}`, S.query[d] = m, S.query["X-Amz-Expires"] = n.toString(10);
        const b = O(S, s, o);
        return S.query["X-Amz-SignedHeaders"] = this.getCanonicalHeaderList(b), S.query[h] = await this.getSignature(m, w, this.getSigningKey(p, g, y, l), this.createCanonicalRequest(S, b, await D(e, this.sha256))), S;
      }
      async sign(e, t) {
        return "string" == typeof e ? this.signString(e, t) : e.headers && e.payload ? this.signEvent(e, t) : e.message ? this.signMessage(e, t) : this.signRequest(e, t);
      }
      async signEvent({
        headers: e,
        payload: t
      }, {
        signingDate: r = new Date(),
        priorSignature: n,
        signingRegion: i,
        signingService: o,
        eventStreamCredentials: a
      }) {
        const c = i ?? (await this.regionProvider()),
          {
            shortDate: l,
            longDate: u
          } = this.formatDate(r),
          d = R(l, c, o ?? this.service),
          h = await D({
            headers: {},
            body: t
          }, this.sha256),
          f = new this.sha256();
        f.update(e);
        const p = (0, s.toHex)(await f.digest()),
          g = [N, u, d, n, p, h].join("\n");
        return this.signString(g, {
          signingDate: r,
          signingRegion: c,
          signingService: o,
          eventStreamCredentials: a
        });
      }
      async signMessage(e, {
        signingDate: t = new Date(),
        signingRegion: r,
        signingService: n,
        eventStreamCredentials: s
      }) {
        return this.signEvent({
          headers: this.headerFormatter.format(e.message.headers),
          payload: e.message.body
        }, {
          signingDate: t,
          signingRegion: r,
          signingService: n,
          priorSignature: e.priorSignature,
          eventStreamCredentials: s
        }).then(t => ({
          message: e.message,
          signature: t
        }));
      }
      async signString(e, {
        signingDate: t = new Date(),
        signingRegion: r,
        signingService: n,
        eventStreamCredentials: i
      } = {}) {
        const o = i ?? (await this.credentialProvider());
        this.validateResolvedCredentials(o);
        const a = r ?? (await this.regionProvider()),
          {
            shortDate: c
          } = this.formatDate(t),
          l = new this.sha256(await this.getSigningKey(o, a, c, n));
        return l.update((0, s.toUint8Array)(e)), (0, s.toHex)(await l.digest());
      }
      async signRequest(e, {
        signingDate: t = new Date(),
        signableHeaders: r,
        unsignableHeaders: n,
        signingRegion: s,
        signingService: i
      } = {}) {
        const o = await this.credentialProvider();
        this.validateResolvedCredentials(o);
        const a = s ?? (await this.regionProvider()),
          c = M(e),
          {
            longDate: l,
            shortDate: u
          } = this.formatDate(t),
          d = R(u, a, i ?? this.service);
        c.headers[g] = l, o.sessionToken && (c.headers[S] = o.sessionToken);
        const h = await D(c, this.sha256);
        !((e, t) => {
          e = e.toLowerCase();
          for (const r of Object.keys(t)) if (e === r.toLowerCase()) return !0;
          return !1;
        })(w, c.headers) && this.applyChecksum && (c.headers[w] = h);
        const f = O(c, n, r),
          m = await this.getSignature(l, d, this.getSigningKey(o, a, u, i), this.createCanonicalRequest(c, f, h));
        return c.headers[p] = `${x} Credential=${o.accessKeyId}/${d}, SignedHeaders=${this.getCanonicalHeaderList(f)}, Signature=${m}`, c;
      }
      async getSignature(e, t, r, n) {
        const i = await this.createStringToSign(e, t, n, x),
          o = new this.sha256(await r);
        return o.update((0, s.toUint8Array)(i)), (0, s.toHex)(await o.digest());
      }
      getSigningKey(e, t, r, n) {
        return (async (e, t, r, n, i) => {
          const o = await k(e, t.secretAccessKey, t.accessKeyId),
            a = `${r}:${n}:${i}:${(0, s.toHex)(o)}:${t.sessionToken}`;
          if (a in C) return C[a];
          for (I.push(a); I.length > 50;) delete C[I.shift()];
          let c = `AWS4${t.secretAccessKey}`;
          for (const t of [r, n, i, T]) c = await k(e, c, t);
          return C[a] = c;
        })(this.sha256, e, r, t, n || this.service);
      }
    }
  },
  6328(e, t, r) {
    "use strict";

    r.d(t, {
      SignatureV4: () => n.B
    });
    var n = r(7035);
  },
  65844(e, t, r) {
    "use strict";

    r.d(t, {
      N: () => n
    });
    class n {
      trace() {}
      debug() {}
      info() {}
      warn() {}
      error() {}
    }
  }