"use strict";

exports.id = 355, exports.ids = [355, 736], exports.modules = {
  93355(e, t, o) {
    o.d(t, {
      fromHttp: () => A
    });
    var r = o(97464),
      n = o(30043),
      s = o(63725),
      i = o(51455),
      a = o.n(i);
    var c = o(50333),
      u = o(96851),
      h = o(90443),
      d = o(2203),
      l = o(55936),
      f = o(2909),
      m = o(86507);
    const p = e => "function" == typeof ReadableStream && (e?.constructor?.name === ReadableStream.name || e instanceof ReadableStream),
      g = "The stream has already been transformed.",
      y = e => {
        if (!w(e) && !p(e)) {
          throw new Error(`Unexpected stream implementation, expect Blob or ReadableStream, got ${e?.__proto__?.constructor?.name || e}`);
        }
        let t = !1;
        const o = async () => {
          if (t) throw new Error(g);
          return t = !0, await (0, u.kv)(e);
        };
        return Object.assign(e, {
          transformToByteArray: o,
          transformToString: async e => {
            const t = await o();
            if ("base64" === e) return (0, l.n)(t);
            if ("hex" === e) return (0, f.n)(t);
            if (void 0 === e || "utf8" === e || "utf-8" === e) return (0, m.P)(t);
            if ("function" == typeof TextDecoder) return new TextDecoder(e).decode(t);
            throw new Error("TextDecoder is not available, please make sure polyfill is provided.");
          },
          transformToWebStream: () => {
            if (t) throw new Error(g);
            if (t = !0, w(e)) return (e => {
              if ("function" != typeof e.stream) throw new Error("Cannot transform payload Blob to web stream. Please make sure the Blob.stream() is polyfilled.\nIf you are using React Native, this API is not yet supported, see: https://react-native.canny.io/feature-requests/p/fetch-streaming-body");
              return e.stream();
            })(e);
            if (p(e)) return e;
            throw new Error(`Cannot transform payload to web stream, got ${e}`);
          }
        });
      },
      w = e => "function" == typeof Blob && e instanceof Blob,
      b = "The stream has already been transformed.";
    async function T(e, t) {
      const o = (e => {
          if (!(e instanceof d.Readable)) try {
            return y(e);
          } catch (t) {
            throw new Error(`Unexpected stream implementation, expect Stream.Readable instance, got ${e?.__proto__?.constructor?.name || e}`);
          }
          let t = !1;
          const o = async () => {
            if (t) throw new Error(b);
            return t = !0, await (0, u.kv)(e);
          };
          return Object.assign(e, {
            transformToByteArray: o,
            transformToString: async e => {
              const t = await o();
              return void 0 === e || Buffer.isEncoding(e) ? (0, h.Q)(t.buffer, t.byteOffset, t.byteLength).toString(e) : new TextDecoder(e).decode(t);
            },
            transformToWebStream: () => {
              if (t) throw new Error(b);
              if (null !== e.readableFlowing) throw new Error("The stream has been consumed by other callbacks.");
              if ("function" != typeof d.Readable.toWeb) throw new Error("Readable.toWeb() is not supported. Please ensure a polyfill is available.");
              return t = !0, d.Readable.toWeb(e);
            }
          });
        })(e.body),
        r = await o.transformToString();
      if (200 === e.statusCode) {
        const e = JSON.parse(r);
        if ("string" != typeof e.AccessKeyId || "string" != typeof e.SecretAccessKey || "string" != typeof e.Token || "string" != typeof e.Expiration) throw new s.C("HTTP credential provider response not of the required format, an object matching: { AccessKeyId: string, SecretAccessKey: string, Token: string, Expiration: string(rfc3339) }", {
          logger: t
        });
        return {
          accessKeyId: e.AccessKeyId,
          secretAccessKey: e.SecretAccessKey,
          sessionToken: e.Token,
          expiration: (0, u.EI)(e.Expiration)
        };
      }
      if (e.statusCode >= 400 && e.statusCode < 500) {
        let o = {};
        try {
          o = JSON.parse(r);
        } catch (e) {}
        throw Object.assign(new s.C(`Server responded with status: ${e.statusCode}`, {
          logger: t
        }), {
          Code: o.Code,
          Message: o.Message
        });
      }
      throw new s.C(`Server responded with status: ${e.statusCode}`, {
        logger: t
      });
    }
    const A = (e = {}) => {
      let t;
      e.logger?.debug("@aws-sdk/credential-provider-http - fromHttp");
      const o = e.awsContainerCredentialsRelativeUri ?? process.env.AWS_CONTAINER_CREDENTIALS_RELATIVE_URI,
        i = e.awsContainerCredentialsFullUri ?? process.env.AWS_CONTAINER_CREDENTIALS_FULL_URI,
        u = e.awsContainerAuthorizationToken ?? process.env.AWS_CONTAINER_AUTHORIZATION_TOKEN,
        h = e.awsContainerAuthorizationTokenFile ?? process.env.AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE,
        d = "NoOpLogger" !== e.logger?.constructor?.name && e.logger?.warn ? e.logger.warn.bind(e.logger) : console.warn;
      if (o && i && (d("@aws-sdk/credential-provider-http: you have set both awsContainerCredentialsRelativeUri and awsContainerCredentialsFullUri."), d("awsContainerCredentialsFullUri will take precedence.")), u && h && (d("@aws-sdk/credential-provider-http: you have set both awsContainerAuthorizationToken and awsContainerAuthorizationTokenFile."), d("awsContainerAuthorizationToken will take precedence.")), i) t = i;else {
        if (!o) throw new s.C("No HTTP credential provider host provided.\nSet AWS_CONTAINER_CREDENTIALS_FULL_URI or AWS_CONTAINER_CREDENTIALS_RELATIVE_URI.", {
          logger: e.logger
        });
        t = `http://169.254.170.2${o}`;
      }
      const l = new URL(t);
      ((e, t) => {
        if ("https:" !== e.protocol && "169.254.170.2" !== e.hostname && "169.254.170.23" !== e.hostname && "[fd00:ec2::23]" !== e.hostname) {
          if (e.hostname.includes("[")) {
            if ("[::1]" === e.hostname || "[0000:0000:0000:0000:0000:0000:0000:0001]" === e.hostname) return;
          } else {
            if ("localhost" === e.hostname) return;
            const t = e.hostname.split("."),
              o = e => {
                const t = parseInt(e, 10);
                return 0 <= t && t <= 255;
              };
            if ("127" === t[0] && o(t[1]) && o(t[2]) && o(t[3]) && 4 === t.length) return;
          }
          throw new s.C("URL not accepted. It must either be HTTPS or match one of the following:\n  - loopback CIDR 127.0.0.0/8 or [::1/128]\n  - ECS container host 169.254.170.2\n  - EKS container host 169.254.170.23 or [fd00:ec2::23]", {
            logger: t
          });
        }
      })(l, e.logger);
      const f = n.$.create({
        requestTimeout: e.timeout ?? 1e3,
        connectionTimeout: e.timeout ?? 1e3
      });
      return m = async () => {
        const t = function (e) {
          return new c.K({
            protocol: e.protocol,
            hostname: e.hostname,
            port: Number(e.port),
            path: e.pathname,
            query: Array.from(e.searchParams.entries()).reduce((e, [t, o]) => (e[t] = o, e), {}),
            fragment: e.hash
          });
        }(l);
        u ? t.headers.Authorization = u : h && (t.headers.Authorization = (await a().readFile(h)).toString());
        try {
          return T((await f.handle(t)).response).then(e => (0, r.setCredentialFeature)(e, "CREDENTIALS_HTTP", "z"));
        } catch (t) {
          throw new s.C(String(t), {
            logger: e.logger
          });
        }
      }, p = e.maxRetries ?? 3, g = e.timeout ?? 1e3, async () => {
        for (let e = 0; e < p; ++e) try {
          return await m();
        } catch (e) {
          await new Promise(e => setTimeout(e, g));
        }
        return await m();
      };
      var m, p, g;
    };
  },
  30043(e, t, o) {
    o.d(t, {
      $: () => g
    });
    var r = o(96851),
      n = o(73931);
    function s(e) {
      const t = e && "object" == typeof e && "reason" in e ? e.reason : void 0;
      if (t) {
        if (t instanceof Error) {
          const e = new Error("Request aborted");
          return e.name = "AbortError", e.cause = t, e;
        }
        const e = new Error(String(t));
        return e.name = "AbortError", e;
      }
      const o = new Error("Request aborted");
      return o.name = "AbortError", o;
    }
    const i = ["ECONNRESET", "EPIPE", "ETIMEDOUT"],
      a = e => {
        const t = {};
        for (const o in e) {
          if (!(0, r.$3)(e, o)) continue;
          const n = e[o];
          t[o] = Array.isArray(n) ? n.join(",") : n;
        }
        return t;
      };
    var c = o(44708),
      u = o.n(c);
    const h = (e, t) => setTimeout(e, t),
      d = e => clearTimeout(e);
    var l = o(57075);
    async function f(e, t, o = 6e3, r = !1) {
      const n = t.headers,
        s = n ? n.Expect || n.expect : void 0;
      let i = -1,
        a = !0;
      r || "100-continue" !== s || (a = await Promise.race([new Promise(e => {
        i = Number(h(() => e(!0), Math.max(6e3, o)));
      }), new Promise(t => {
        e.on("continue", () => {
          d(i), t(!0);
        }), e.on("response", () => {
          d(i), t(!1);
        }), e.on("error", () => {
          d(i), t(!1);
        });
      })])), a && function (e, t) {
        if (t instanceof l.Readable) return void t.pipe(e);
        if (t) {
          const o = Buffer.isBuffer(t);
          if (o || "string" == typeof t) return void (o && 0 === t.byteLength ? e.end() : e.end(t));
          const r = t;
          return "object" == typeof r && r.buffer && "number" == typeof r.byteOffset && "number" == typeof r.byteLength ? void e.end(Buffer.from(r.buffer, r.byteOffset, r.byteLength)) : void e.end(Buffer.from(t));
        }
        e.end();
      }(e, t.body);
    }
    let m, p;
    class g {
      config;
      configProvider;
      socketWarningTimestamp = 0;
      externalAgent = !1;
      metadata = {
        handlerProtocol: "http/1.1"
      };
      static create(e) {
        return "function" == typeof e?.handle ? e : new g(e);
      }
      static checkSocketUsage(e, t, o = console) {
        const {
          sockets: n,
          requests: s,
          maxSockets: i
        } = e;
        if ("number" != typeof i || i === 1 / 0) return t;
        if (Date.now() - 15e3 < t) return t;
        if (n && s) for (const e in n) {
          if (!(0, r.$3)(n, e)) continue;
          const t = n[e]?.length ?? 0,
            a = s[e]?.length ?? 0;
          if (t >= i && a >= 2 * i) return o?.warn?.(`@smithy/node-http-handler:WARN - socket usage at capacity=${t} and ${a} additional requests are enqueued.\nSee https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/node-configuring-maxsockets.html\nor increase socketAcquisitionWarningTimeout=(millis) in the NodeHttpHandler config.`), Date.now();
        }
        return t;
      }
      constructor(e) {
        this.configProvider = new Promise((t, o) => {
          "function" == typeof e ? e().then(e => {
            t(this.resolveDefaultConfig(e));
          }).catch(o) : t(this.resolveDefaultConfig(e));
        });
      }
      destroy() {
        this.config?.httpAgent?.destroy(), this.config?.httpsAgent?.destroy();
      }
      async handle(e, {
        abortSignal: t,
        requestTimeout: o
      } = {}) {
        this.config || (this.config = await this.configProvider);
        const r = this.config,
          c = r.logger,
          l = "https:" === e.protocol;
        return l || this.config.httpAgent || (this.config.httpAgent = await this.config.httpAgentProvider()), new Promise((y, w) => {
          let b,
            T = -1,
            A = -1,
            v = -1,
            E = -1,
            k = -1;
          const C = () => {
              d(T), d(A), d(v), d(E), d(k);
            },
            R = async e => {
              await b, C(), w(e);
            };
          if (t?.aborted) {
            const e = s(t);
            return void R(e);
          }
          const S = e.headers,
            q = !!S && "100-continue" === (S.Expect ?? S.expect);
          let I = l ? r.httpsAgent : r.httpAgent;
          q && !this.externalAgent && (I = new (l ? u().Agent : m)({
            keepAlive: !1,
            maxSockets: 1 / 0
          })), T = h(() => {
            this.socketWarningTimestamp = g.checkSocketUsage(I, this.socketWarningTimestamp, c);
          }, r.socketAcquisitionWarningTimeout ?? (r.requestTimeout ?? 2e3) + (r.connectionTimeout ?? 1e3));
          const O = e.query ? (0, n.Go)(e.query) : "";
          let x;
          if (null != e.username || null != e.password) {
            x = `${e.username ?? ""}:${e.password ?? ""}`;
          }
          let N = e.path;
          O && (N += `?${O}`), e.fragment && (N += `#${e.fragment}`);
          let _ = e.hostname ?? "";
          _ = "[" === _[0] && _.endsWith("]") ? e.hostname.slice(1, -1) : e.hostname;
          const P = {
              headers: e.headers,
              host: _,
              method: e.method,
              path: N,
              port: e.port,
              agent: I,
              auth: x
            },
            L = (l ? u().request : p)(P, e => {
              (async e => {
                await b, C(), y(e);
              })({
                response: new n.HttpResponse({
                  statusCode: e.statusCode || -1,
                  reason: e.statusMessage,
                  headers: a(e.headers),
                  body: e
                })
              });
            });
          if (L.on("error", e => {
            i.includes(e.code) ? R(Object.assign(e, {
              name: "TimeoutError"
            })) : R(e);
          }), t) {
            const e = () => {
              L.destroy();
              const e = s(t);
              R(e);
            };
            if ("function" == typeof t.addEventListener) {
              const o = t;
              o.addEventListener("abort", e, {
                once: !0
              }), L.once("close", () => o.removeEventListener("abort", e));
            } else t.onabort = e;
          }
          const U = o ?? r.requestTimeout;
          A = ((e, t, o = 0) => {
            if (!o) return -1;
            const r = r => {
              const n = h(() => {
                  e.destroy(), t(Object.assign(new Error(`@smithy/node-http-handler - the request socket did not establish a connection with the server within the configured timeout of ${o} ms.`), {
                    name: "TimeoutError"
                  }));
                }, o - r),
                s = e => {
                  e?.connecting ? e.on("connect", () => {
                    d(n);
                  }) : d(n);
                };
              e.socket ? s(e.socket) : e.on("socket", s);
            };
            return o < 2e3 ? (r(0), 0) : h(r.bind(null, 1e3), 1e3);
          })(L, R, r.connectionTimeout), v = ((e, t, o = 0, r, n) => o ? h(() => {
            let s = `@smithy/node-http-handler - [${r ? "ERROR" : "WARN"}] a request has exceeded the configured ${o} ms requestTimeout.`;
            if (r) {
              const o = Object.assign(new Error(s), {
                name: "TimeoutError",
                code: "ETIMEDOUT"
              });
              e.destroy(o), t(o);
            } else s += " Init client requestHandler with throwOnRequestTimeout=true to turn this into an error.", n?.warn?.(s);
          }, o) : -1)(L, R, U, r.throwOnRequestTimeout, c ?? console), E = ((e, t, o = 0) => {
            const r = r => {
              const n = o - r,
                s = () => {
                  e.destroy(), t(Object.assign(new Error(`@smithy/node-http-handler - the request socket timed out after ${o} ms of inactivity (configured by client requestHandler).`), {
                    name: "TimeoutError"
                  }));
                };
              e.socket ? (e.socket.setTimeout(n, s), e.on("close", () => e.socket?.removeListener("timeout", s))) : e.setTimeout(n, s);
            };
            return 0 < o && o < 6e3 ? (r(0), 0) : h(r.bind(null, 0 === o ? 0 : 3e3), 3e3);
          })(L, R, r.socketTimeout);
          const $ = P.agent;
          "object" == typeof $ && "keepAlive" in $ && (k = ((e, {
            keepAlive: t,
            keepAliveMsecs: o
          }, r = 3e3) => {
            if (!0 !== t) return -1;
            const n = () => {
              e.socket ? e.socket.setKeepAlive(t, o || 0) : e.on("socket", e => {
                e.setKeepAlive(t, o || 0);
              });
            };
            return 0 === r ? (n(), 0) : h(n, r);
          })(L, {
            keepAlive: $.keepAlive,
            keepAliveMsecs: $.keepAliveMsecs
          })), b = f(L, e, U, this.externalAgent).catch(e => (C(), w(e)));
        });
      }
      updateHttpClientConfig(e, t) {
        this.config = void 0, this.configProvider = this.configProvider.then(o => e === Symbol.for("logger") ? {
          ...o,
          logger: o.logger ?? t
        } : {
          ...o,
          [e]: t
        });
      }
      httpHandlerConfigs() {
        return this.config ?? {};
      }
      resolveDefaultConfig(e) {
        const {
            requestTimeout: t,
            connectionTimeout: r,
            socketTimeout: n,
            socketAcquisitionWarningTimeout: s,
            httpAgent: i,
            httpsAgent: a,
            throwOnRequestTimeout: c,
            logger: h
          } = e || {},
          d = !0;
        return {
          connectionTimeout: r,
          requestTimeout: t,
          socketTimeout: n,
          socketAcquisitionWarningTimeout: s,
          throwOnRequestTimeout: c,
          httpAgentProvider: async () => {
            const e = await Promise.resolve().then(o.t.bind(o, 37067, 23)),
              {
                Agent: t,
                request: r
              } = e.default ?? e;
            return p = r, m = t, i instanceof m || "function" == typeof i?.destroy ? (this.externalAgent = !0, i) : new m({
              keepAlive: d,
              maxSockets: 50,
              ...i
            });
          },
          httpsAgent: (() => a instanceof u().Agent || "function" == typeof a?.destroy ? (this.externalAgent = !0, a) : new (u().Agent)({
            keepAlive: d,
            maxSockets: 50,
            ...a
          }))(),
          logger: h
        };
      }
    }
  },
  50333(e, t, o) {
    o.d(t, {
      K: () => r
    });
    class r {
      method;
      protocol;
      hostname;
      port;
      path;
      query;
      headers;
      username;
      password;
      fragment;
      body;
      constructor(e) {
        this.method = e.method || "GET", this.hostname = e.hostname || "localhost", this.port = e.port, this.query = e.query || {}, this.headers = e.headers || {}, this.body = e.body, this.protocol = e.protocol ? ":" !== e.protocol.slice(-1) ? `${e.protocol}:` : e.protocol : "https:", this.path = e.path ? "/" !== e.path.charAt(0) ? `/${e.path}` : e.path : "/", this.username = e.username, this.password = e.password, this.fragment = e.fragment;
      }
      static clone(e) {
        const t = new r({
          ...e,
          headers: {
            ...e.headers
          }
        });
        var o;
        return t.query && (t.query = (o = t.query, Object.keys(o).reduce((e, t) => {
          const r = o[t];
          return {
            ...e,
            [t]: Array.isArray(r) ? [...r] : r
          };
        }, {}))), t;
      }
      static isInstance(e) {
        if (!e) return !1;
        const t = e;
        return "method" in t && "protocol" in t && "hostname" in t && "path" in t && "object" == typeof t.query && "object" == typeof t.headers;
      }
      clone() {
        return r.clone(this);
      }
    }
  },
  55936(e, t, o) {
    var r = o(90443),
      n = o(6846);
    o.d(t, ["n", 0, e => {
      let t;
      if (t = "string" == typeof e ? (0, n.a)(e) : e, "object" != typeof t || "number" != typeof t.byteOffset || "number" != typeof t.byteLength) throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
      return (0, r.Q)(t.buffer, t.byteOffset, t.byteLength).toString("base64");
    }]);
  }
};
//# sourceMappingURL=http://go/sourcemap/sourcemaps/f0df777c412b670d09e3eaf214967d779e67c080/extensions/cursor-local-agent-runtime/dist/355.js.map
