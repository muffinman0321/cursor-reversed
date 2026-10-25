"use strict";

exports.id = 736, exports.ids = [736], exports.modules = {
  93355(e, t, o) {
    o.d(t, {
      fromHttp: () => A
    });
    var n = o(97464),
      r = o(30043),
      s = o(63725),
      i = o(51455),
      a = o.n(i);
    var c = o(50333),
      u = o(96851),
      f = o(90443),
      d = o(2203),
      l = o(55936),
      h = o(2909),
      m = o(86507);
    const g = e => "function" == typeof ReadableStream && (e?.constructor?.name === ReadableStream.name || e instanceof ReadableStream),
      p = "The stream has already been transformed.",
      w = e => {
        if (!y(e) && !g(e)) {
          throw new Error(`Unexpected stream implementation, expect Blob or ReadableStream, got ${e?.__proto__?.constructor?.name || e}`);
        }
        let t = !1;
        const o = async () => {
          if (t) throw new Error(p);
          return t = !0, await (0, u.kv)(e);
        };
        return Object.assign(e, {
          transformToByteArray: o,
          transformToString: async e => {
            const t = await o();
            if ("base64" === e) return (0, l.n)(t);
            if ("hex" === e) return (0, h.n)(t);
            if (void 0 === e || "utf8" === e || "utf-8" === e) return (0, m.P)(t);
            if ("function" == typeof TextDecoder) return new TextDecoder(e).decode(t);
            throw new Error("TextDecoder is not available, please make sure polyfill is provided.");
          },
          transformToWebStream: () => {
            if (t) throw new Error(p);
            if (t = !0, y(e)) return (e => {
              if ("function" != typeof e.stream) throw new Error("Cannot transform payload Blob to web stream. Please make sure the Blob.stream() is polyfilled.\nIf you are using React Native, this API is not yet supported, see: https://react-native.canny.io/feature-requests/p/fetch-streaming-body");
              return e.stream();
            })(e);
            if (g(e)) return e;
            throw new Error(`Cannot transform payload to web stream, got ${e}`);
          }
        });
      },
      y = e => "function" == typeof Blob && e instanceof Blob,
      b = "The stream has already been transformed.";
    async function T(e, t) {
      const o = (e => {
          if (!(e instanceof d.Readable)) try {
            return w(e);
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
              return void 0 === e || Buffer.isEncoding(e) ? (0, f.Q)(t.buffer, t.byteOffset, t.byteLength).toString(e) : new TextDecoder(e).decode(t);
            },
            transformToWebStream: () => {
              if (t) throw new Error(b);
              if (null !== e.readableFlowing) throw new Error("The stream has been consumed by other callbacks.");
              if ("function" != typeof d.Readable.toWeb) throw new Error("Readable.toWeb() is not supported. Please ensure a polyfill is available.");
              return t = !0, d.Readable.toWeb(e);
            }
          });
        })(e.body),
        n = await o.transformToString();
      if (200 === e.statusCode) {
        const e = JSON.parse(n);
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
          o = JSON.parse(n);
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
        f = e.awsContainerAuthorizationTokenFile ?? process.env.AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE,
        d = "NoOpLogger" !== e.logger?.constructor?.name && e.logger?.warn ? e.logger.warn.bind(e.logger) : console.warn;
      if (o && i && (d("@aws-sdk/credential-provider-http: you have set both awsContainerCredentialsRelativeUri and awsContainerCredentialsFullUri."), d("awsContainerCredentialsFullUri will take precedence.")), u && f && (d("@aws-sdk/credential-provider-http: you have set both awsContainerAuthorizationToken and awsContainerAuthorizationTokenFile."), d("awsContainerAuthorizationToken will take precedence.")), i) t = i;else {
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
      const h = r.$.create({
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
        u ? t.headers.Authorization = u : f && (t.headers.Authorization = (await a().readFile(f)).toString());
        try {
          return T((await h.handle(t)).response).then(e => (0, n.setCredentialFeature)(e, "CREDENTIALS_HTTP", "z"));
        } catch (t) {
          throw new s.C(String(t), {
            logger: e.logger
          });
        }
      }, g = e.maxRetries ?? 3, p = e.timeout ?? 1e3, async () => {
        for (let e = 0; e < g; ++e) try {
          return await m();
        } catch (e) {
          await new Promise(e => setTimeout(e, p));
        }
        return await m();
      };
      var m, g, p;
    };
  },
  30043(e, t, o) {
    o.d(t, {
      $: () => p
    });
    var n = o(96851),
      r = o(73931);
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
          if (!(0, n.$3)(e, o)) continue;
          const r = e[o];
          t[o] = Array.isArray(r) ? r.join(",") : r;
        }
        return t;
      };
    var c = o(44708),
      u = o.n(c);
    const f = (e, t) => setTimeout(e, t),
      d = e => clearTimeout(e);
    var l = o(57075);
    async function h(e, t, o = 6e3, n = !1) {
      const r = t.headers,
        s = r ? r.Expect || r.expect : void 0;
      let i = -1,
        a = !0;
      n || "100-continue" !== s || (a = await Promise.race([new Promise(e => {
        i = Number(f(() => e(!0), Math.max(6e3, o)));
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
          const n = t;
          return "object" == typeof n && n.buffer && "number" == typeof n.byteOffset && "number" == typeof n.byteLength ? void e.end(Buffer.from(n.buffer, n.byteOffset, n.byteLength)) : void e.end(Buffer.from(t));
        }
        e.end();
      }(e, t.body);
    }
    let m, g;
    class p {
      config;
      configProvider;
      socketWarningTimestamp = 0;
      externalAgent = !1;
      metadata = {
        handlerProtocol: "http/1.1"
      };
      static create(e) {
        return "function" == typeof e?.handle ? e : new p(e);
      }
      static checkSocketUsage(e, t, o = console) {
        const {
          sockets: r,
          requests: s,
          maxSockets: i
        } = e;
        if ("number" != typeof i || i === 1 / 0) return t;
        if (Date.now() - 15e3 < t) return t;
        if (r && s) for (const e in r) {
          if (!(0, n.$3)(r, e)) continue;
          const t = r[e]?.length ?? 0,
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
        const n = this.config,
          c = n.logger,
          l = "https:" === e.protocol;
        return l || this.config.httpAgent || (this.config.httpAgent = await this.config.httpAgentProvider()), new Promise((w, y) => {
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
              await b, C(), y(e);
            };
          if (t?.aborted) {
            const e = s(t);
            return void R(e);
          }
          const S = e.headers,
            I = !!S && "100-continue" === (S.Expect ?? S.expect);
          let O = l ? n.httpsAgent : n.httpAgent;
          I && !this.externalAgent && (O = new (l ? u().Agent : m)({
            keepAlive: !1,
            maxSockets: 1 / 0
          })), T = f(() => {
            this.socketWarningTimestamp = p.checkSocketUsage(O, this.socketWarningTimestamp, c);
          }, n.socketAcquisitionWarningTimeout ?? (n.requestTimeout ?? 2e3) + (n.connectionTimeout ?? 1e3));
          const x = e.query ? (0, r.Go)(e.query) : "";
          let N;
          if (null != e.username || null != e.password) {
            N = `${e.username ?? ""}:${e.password ?? ""}`;
          }
          let q = e.path;
          x && (q += `?${x}`), e.fragment && (q += `#${e.fragment}`);
          let _ = e.hostname ?? "";
          _ = "[" === _[0] && _.endsWith("]") ? e.hostname.slice(1, -1) : e.hostname;
          const P = {
              headers: e.headers,
              host: _,
              method: e.method,
              path: q,
              port: e.port,
              agent: O,
              auth: N
            },
            L = (l ? u().request : g)(P, e => {
              (async e => {
                await b, C(), w(e);
              })({
                response: new r.HttpResponse({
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
          const U = o ?? n.requestTimeout;
          A = ((e, t, o = 0) => {
            if (!o) return -1;
            const n = n => {
              const r = f(() => {
                  e.destroy(), t(Object.assign(new Error(`@smithy/node-http-handler - the request socket did not establish a connection with the server within the configured timeout of ${o} ms.`), {
                    name: "TimeoutError"
                  }));
                }, o - n),
                s = e => {
                  e?.connecting ? e.on("connect", () => {
                    d(r);
                  }) : d(r);
                };
              e.socket ? s(e.socket) : e.on("socket", s);
            };
            return o < 2e3 ? (n(0), 0) : f(n.bind(null, 1e3), 1e3);
          })(L, R, n.connectionTimeout), v = ((e, t, o = 0, n, r) => o ? f(() => {
            let s = `@smithy/node-http-handler - [${n ? "ERROR" : "WARN"}] a request has exceeded the configured ${o} ms requestTimeout.`;
            if (n) {
              const o = Object.assign(new Error(s), {
                name: "TimeoutError",
                code: "ETIMEDOUT"
              });
              e.destroy(o), t(o);
            } else s += " Init client requestHandler with throwOnRequestTimeout=true to turn this into an error.", r?.warn?.(s);
          }, o) : -1)(L, R, U, n.throwOnRequestTimeout, c ?? console), E = ((e, t, o = 0) => {
            const n = n => {
              const r = o - n,
                s = () => {
                  e.destroy(), t(Object.assign(new Error(`@smithy/node-http-handler - the request socket timed out after ${o} ms of inactivity (configured by client requestHandler).`), {
                    name: "TimeoutError"
                  }));
                };
              e.socket ? (e.socket.setTimeout(r, s), e.on("close", () => e.socket?.removeListener("timeout", s))) : e.setTimeout(r, s);
            };
            return 0 < o && o < 6e3 ? (n(0), 0) : f(n.bind(null, 0 === o ? 0 : 3e3), 3e3);
          })(L, R, n.socketTimeout);
          const W = P.agent;
          "object" == typeof W && "keepAlive" in W && (k = ((e, {
            keepAlive: t,
            keepAliveMsecs: o
          }, n = 3e3) => {
            if (!0 !== t) return -1;
            const r = () => {
              e.socket ? e.socket.setKeepAlive(t, o || 0) : e.on("socket", e => {
                e.setKeepAlive(t, o || 0);
              });
            };
            return 0 === n ? (r(), 0) : f(r, n);
          })(L, {
            keepAlive: W.keepAlive,
            keepAliveMsecs: W.keepAliveMsecs
          })), b = h(L, e, U, this.externalAgent).catch(e => (C(), y(e)));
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
            connectionTimeout: n,
            socketTimeout: r,
            socketAcquisitionWarningTimeout: s,
            httpAgent: i,
            httpsAgent: a,
            throwOnRequestTimeout: c,
            logger: f
          } = e || {},
          d = !0;
        return {
          connectionTimeout: n,
          requestTimeout: t,
          socketTimeout: r,
          socketAcquisitionWarningTimeout: s,
          throwOnRequestTimeout: c,
          httpAgentProvider: async () => {
            const e = await Promise.resolve().then(o.t.bind(o, 37067, 23)),
              {
                Agent: t,
                request: n
              } = e.default ?? e;
            return g = n, m = t, i instanceof m || "function" == typeof i?.destroy ? (this.externalAgent = !0, i) : new m({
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
          logger: f
        };
      }
    }
  },
  55936(e, t, o) {
    var n = o(90443),
      r = o(6846);
    o.d(t, ["n", 0, e => {
      let t;
      if (t = "string" == typeof e ? (0, r.a)(e) : e, "object" != typeof t || "number" != typeof t.byteOffset || "number" != typeof t.byteLength) throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
      return (0, n.Q)(t.buffer, t.byteOffset, t.byteLength).toString("base64");
    }]);
  }
};
//# sourceMappingURL=http://go/sourcemap/sourcemaps/f0df777c412b670d09e3eaf214967d779e67c080/extensions/cursor-local-agent-runtime/dist/736.js.map
