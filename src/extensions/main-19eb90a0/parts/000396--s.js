class $s {
        constructor(e) {
          this.buffer = [], this.sourceIterator = e[Symbol.asyncIterator](), this.retryFinished = !1, this.generation = 0;
        }
        onRetryFinished() {
          this.retryFinished = !0;
        }
        async *[Symbol.asyncIterator]() {
          if (this.retryFinished) throw new Error("No new iterators can be created after retry finished; this is a bug");
          let e = 0;
          const t = this.generation;
          for (this.generation++; t === this.generation - 1;) {
            if (e < this.buffer.length) {
              yield this.buffer[e++];
              continue;
            }
            const r = await this.sourceIterator.next();
            if (r.done) {
              if (e >= this.buffer.length) break;
            } else if (this.retryFinished && t === this.generation - 1) {
              for (; e < this.buffer.length;) yield this.buffer[e], e++;
              yield r.value;
            } else this.buffer.push(r.value);
          }
        }
      }
      async function Ls(e, t, r, n, s) {
        const {
            maxRetries: o,
            baseDelayMs: i,
            maxDelayMs: a
          } = r,
          c = await async function (e, t) {
            try {
              const t = await e.getDynamicConfigValue("retry_interceptor_config");
              return t && "object" == typeof t && "retriableErrors" in t ? t : e.getDynamicConfigFallbackValues("retry_interceptor_config");
            } catch (r) {
              return e.debugLog.error(`[${t}] Failed to fetch retry_interceptor_config, using fallback defaults`, r), e.getDynamicConfigFallbackValues("retry_interceptor_config");
            }
          }(e, n),
          l = t.method.name,
          u = "function" == typeof t.header?.get ? t.header.get("x-request-id") ?? void 0 : void 0;
        let d = 0,
          h = new p.T("executeWithRetry: unknown error", m.C.Unknown);
        for (; d <= o;) try {
          const r = await s();
          return d > 0 && js(e, n, l, d, u), t.message instanceof $s && t.message.onRetryFinished(), r;
        } catch (t) {
          if (h = t, !(t instanceof p.T)) throw t;
          if (!Ns(t.code, t.message, l, c)) throw t;
          const r = (0, Kn.w)(d, i, a);
          d++, d <= o && (Gs(e, n, l, d, o, r, t.code, t.message, u), await Ds(r));
        }
        throw function (e, t, r, n, s, o, i, a) {
          const c = s + 1;
          e.debugLog.warn(`[${t}] Max retries (${n}) exhausted for ${r} after ${c} total requests made, giving up. Error: ${o} - ${i}`), ke.warn("transport", "Retry exhausted", {
            service: "retry_interceptor",
            subkey: "max_retries_exhausted",
            interceptor: t,
            method: r,
            requestId: a,
            retryAttemptNumber: s,
            totalRequestsMade: c,
            errorCode: m.C[o],
            errorMessage: i
          });
        }(e, n, l, o, d, h.code, h.message, u), h;
      }
      function js(e, t, r, n, s) {
        const o = n + 1;
        e.debugLog.info(`[${t}] Successfully completed after ${n} retries (${o} total requests made) for ${r}`), ke.info("transport", "Retry succeeded", {
          service: "retry_interceptor",
          subkey: "retry_success",
          interceptor: t,
          method: r,
          requestId: s,
          retryAttemptNumber: n,
          totalRequestsMade: o
        });
      }
      function Gs(e, t, r, n, s, o, i, a, c) {
        const l = n;
        e.debugLog.info(`[${t}] About to retry ${r} (retry attempt ${n}/${s}, ${l} requests made so far) after ${o}ms delay. Error: ${i} - ${a}`), ke.info("transport", "Retry attempt", {
          service: "retry_interceptor",
          subkey: "retry_attempt",
          interceptor: t,
          method: r,
          requestId: c,
          retryAttemptNumber: n,
          totalRequestsMade: l,
          maxRetries: s,
          delayMs: o,
          errorCode: m.C[i],
          errorMessage: a
        });
      }
      const zs = "x-cursor-team-id",
        Hs = new Set(["authorization", "cf-connecting-ip", "cf-ipcountry", "connection", "content-length", "cookie", "forwarded", "host", "keep-alive", "proxy-authorization", "sec-websocket-accept", "sec-websocket-extensions", "sec-websocket-key", "sec-websocket-protocol", "sec-websocket-version", "te", "trailer", "transfer-encoding", "true-client-ip", "upgrade", "via", "x-client-ip", "x-cursor-cf-origin-secret", "x-forwarded-for", "x-forwarded-host", "x-forwarded-port", "x-forwarded-proto", "x-real-ip"]),
        Ws = ["cf-", "proxy-", "sec-websocket-", "x-forwarded-"];
      function Ks(e) {
        const t = e.toLowerCase();
        return Hs.has(t) || Ws.some(e => t.startsWith(e));
      }
      function Vs(e) {
        const t = new Headers();
        return e.forEach((e, r) => {
          Ks(r) || t.append(r, e);
        }), t;
      }
      class Ys {
        constructor(e, t, r, n, s) {
          this.host = e, this.cookieJar = t, this.getAccessToken = r, this.clientKey = n, this.createAbortAndErrorInterceptor = s, this.dnsOrderCache = new Map(), this.activeAgents = new Set(), this.activeSessionManagers = new Set(), this.retiredSessionManagers = new Map(), this.http2SessionEstablishTimeoutMs = 2e4, this.loggedBlockedRpcs = new Set(), this.debugLog = e.debugLog, this.storedRandomness = (0, $.randomUUID)(), this.privateInferenceEnablement = e.getPrivateInferenceEnablement?.() ?? c, this.systemCertificatesReady = this.loadCertificates();
        }
        getPrivateInferenceEnablement() {
          return this.privateInferenceEnablement;
        }
        onPrivateInferenceBlockedRpc(e, t) {
          const r = `${e}/${t}`;
          this.loggedBlockedRpcs.has(r) || (this.loggedBlockedRpcs.add(r), this.host.log.info(`[TransportFactory] private inference perimeter refused ${r} (state=${this.privateInferenceEnablement.state}; further refusals of this RPC are logged at debug level)`)), this.debugLog.debug(`[TransportFactory] private inference perimeter refused ${r}`);
          try {
            this.host.metricsIncrement({
              stat: "transport.private_inference_perimeter_blocked",
              tags: {
                service: e,
                method: t
              }
            });
          } catch {}
        }
        createPrivateInferencePerimeterInterceptor() {
          return k(this.privateInferenceEnablement, (e, t) => this.onPrivateInferenceBlockedRpc(e, t));
        }
        async loadCertificates() {
          try {
            const e = await this.host.loadSystemCertificates(),
              t = As.rootCertificates;
            this.systemCertificates = [...(e || []), ...(t || [])];
          } catch (e) {
            this.debugLog.error("[TransportFactory] Failed to load system certificates:", e), this.systemCertificates = [...As.rootCertificates];
          }
        }
        getTransportHost(e) {
          try {
            return new URL(e).host;
          } catch {
            return e;
          }
        }
        isLocalBaseUrl(e) {
          return null !== e.match(/(?:[^/]+\.)?lclhst\.build(?::\d+)?(?:\/|$)/) || null !== e.match(/(?:[^/]+\.)?localhost(?::\d+)?(?:\/|$)/);
        }
        applyStandardRequestHeaders(e) {
          const t = (0, $.randomUUID)();
          return this.host.applyRequestHeaders(e, t, this.clientKey.toString("hex")), e.header.set("x-cursor-streaming", "true"), t;
        }
        async applyAuthorization(e, t) {
          if (t.overrideAuthToken) {
            const r = await t.overrideAuthToken();
            if (r) return e.header.set("Authorization", `Bearer ${r}`), void this.addTeamIdHeader(e);
            try {
              this.debugLog.debug("[TransportFactory] overrideAuthToken provided but returned empty; falling back to stored token", e.service?.typeName, e.method?.name), ke.debug("auth", "overrideAuthToken empty; falling back", {
                subkey: "override_token_empty",
                service: e.service?.typeName ?? "unknown",
                method: e.method?.name ?? "unknown"
              });
            } catch {}
          }
          const r = this.getAccessToken();
          if (void 0 !== r) (function (e) {
            try {
              const t = new Date(),
                r = xe(e);
              if (new Date(1e3 * r.exp).getTime() < t.getTime() - 45792e5) return !0;
            } catch (e) {}
            return !1;
          })(r) && this.host.triggerTokenRefresh(), e.header.set("Authorization", `Bearer ${t.maybeUseCppSpoofToken ? this.host.maybeGetSpoofedCppAccessToken(r, t.baseUrl) : r}`), this.addTeamIdHeader(e);else try {
            this.debugLog.warn("[TransportFactory] Authorization header omitted: no access token available", e.service?.typeName, e.method?.name), ke.warn("auth", "Authorization omitted: no access token", {
              subkey: "missing_access_token",
              service: e.service?.typeName ?? "unknown",
              method: e.method?.name ?? "unknown"
            });
          } catch {}
        }
        async applyCookie(e) {
          const t = this.getAccessToken();
          try {
            const r = await this.cookieJar.getCookieString(e.baseUrl);
            if (r.length > 0) e.header.set("Cookie", r);else {
              await this.createCookie(e.baseUrl, e.url, t?.slice(0, 15) ?? this.storedRandomness);
              const r = await this.cookieJar.getCookieString(e.baseUrl);
              e.header.set("Cookie", r);
            }
          } catch {
            this.debugLog.debug("Failed to set cookie");
          }
        }
        async prepareAgentRunRequest(e) {
          e.signal?.throwIfAborted();
          const t = new Headers();
          e.callerHeaders.forEach((e, r) => {
            Ks(r) || t.append(r, e);
          });
          const r = {
              baseUrl: e.baseUrl,
              url: new URL(`/${Ee.N.typeName}/${Ee.N.methods.run.name}`, e.baseUrl).toString(),
              header: t,
              service: Ee.N,
              method: Ee.N.methods.run
            },
            n = this.applyStandardRequestHeaders(r);
          e.signal?.throwIfAborted(), await this.applyAuthorization(r, e), e.signal?.throwIfAborted(), await this.applyCookie(r), e.signal?.throwIfAborted(), await this.systemCertificatesReady, e.signal?.throwIfAborted();
          const s = this.isLocalBaseUrl(e.baseUrl);
          return {
            headers: t,
            credentialFingerprint: (0, An.Hn)(t),
            runHeaders: Vs(t),
            requestId: t.get("x-request-id") ?? n,
            nodeOptions: {
              ...(void 0 !== this.systemCertificates ? {
                ca: this.systemCertificates
              } : {}),
              ...(this.host.isDevelopment() && s ? {
                rejectUnauthorized: !1
              } : {})
            }
          };
        }
        addTeamIdHeader(e) {
          const t = this.host.getTeamId(),
            r = e.header.has(zs) || void 0 !== t ? "present" : "absent";
          e.header.has(zs) || void 0 === t || e.header.set(zs, t.toString());
          try {
            this.host.metricsIncrement({
              stat: "transport.team_id_header",
              tags: {
                status: r
              }
            });
          } catch {}
        }
        createTransport(e) {
          const {
            baseUrl: t,
            useHttp2: r,
            maybeUseCppSpoofToken: o,
            overrideAuthToken: i,
            pingConfig: a,
            getHttp1KeepaliveDisabled: c,
            http1KeepaliveInitialDelayMs: l,
            sendCompression: d = n.JY
          } = e;
          let p;
          p = !r && Js(t) ? new u.Agent({
            keepAlive: !0
          }) : new u.Agent({
            keepAlive: !1
          }), this.activeAgents.add(p);
          const m = {
            agent: p
          };
          let h = t;
          !r && Js(t) && (h = function (e) {
            return (e = (e = (e = e.replace("api3.cursor.sh", "api2.cursor.sh")).replace("api4.cursor.sh", "api2.cursor.sh")).replace(/^https:\/\/.*\.gcpp\.cursor\.sh/, "https://api2.cursor.sh")).replace(/^https:\/\/.*\.api5\.cursor\.sh/, "https://api2.cursor.sh");
          }(t));
          const f = this.getTransportHost(h),
            g = this.isLocalBaseUrl(h),
            y = this.createInterceptors({
              baseUrl: h,
              maybeUseCppSpoofToken: o,
              overrideAuthToken: i
            }),
            w = h.includes("gcpp") || h.includes("api4.cursor.sh") ? {
              lookup: (e, t, r) => {
                s.lookup(e, {
                  ...t,
                  all: !0
                }, (t, n, s) => {
                  if (t || void 0 === n) return r(t, n, s);
                  if ("string" == typeof n) return r(t, n, s);
                  this.dnsOrderCache.has(e) || this.dnsOrderCache.set(e, n);
                  const o = this.dnsOrderCache.get(e),
                    i = n.length === o.length && n.every(e => o.some(t => t.address === e.address));
                  r(t, i ? o : n, s);
                });
              }
            } : void 0,
            v = this.host.isDevelopment() && g ? {
              rejectUnauthorized: !1,
              ALPNProtocols: [r ? "h2" : "http/1.1"]
            } : {},
            _ = {
              baseUrl: h,
              useBinaryFormat: !0,
              interceptors: y,
              sendCompression: d,
              acceptCompression: [n.JY]
            },
            b = null != l ? {
              keepAlive: !0,
              keepAliveInitialDelay: l
            } : {};
          return {
            transport: r ? this.createHttp2Transport({
              commonOptions: _,
              nodeClientAffinityOptions: w,
              nodeInDevOptions: v,
              pingConfig: a,
              usePooledConnections: e.usePooledConnections,
              connectionPoolSize: e.connectionPoolSize,
              onGoaway: e.onGoaway
            }) : this.createHttp1Transport({
              commonOptions: _,
              http1Options: m,
              nodeClientAffinityOptions: w,
              nodeInDevOptions: v,
              http1KeepaliveOptions: b,
              getHttp1KeepaliveDisabled: c
            }),
            isHttp2: r,
            usage: 0,
            host: f
          };
        }
        createHttp2Transport(e) {
          const {
              commonOptions: t,
              nodeClientAffinityOptions: r,
              nodeInDevOptions: s,
              pingConfig: o,
              usePooledConnections: i,
              connectionPoolSize: a,
              onGoaway: c
            } = e,
            l = {
              ...r,
              ...s,
              ca: this.systemCertificates ?? void 0,
              minVersion: "TLSv1.2"
            },
            u = {},
            d = {
              service: "transport_factory",
              subkey: "http2_transport_created",
              httpVersion: "2",
              baseUrl: t.baseUrl,
              compression: {
                sendCompression: t.sendCompression?.name ?? "unknown",
                acceptCompression: t.acceptCompression?.map(e => e.name) ?? []
              },
              tls: {
                minVersion: l.minVersion,
                rejectUnauthorized: l.rejectUnauthorized ?? "default",
                alpnProtocols: l.ALPNProtocols ?? ["h2"],
                hasCustomCA: void 0 !== l.ca && Array.isArray(l.ca) && l.ca.length > 0,
                systemCertCount: this.systemCertificates?.length ?? 0
              },
              http2: {
                pingIdleConnection: o?.pingIdleConnection ?? null,
                pingIntervalMs: o?.pingIntervalMs ?? null,
                pingTimeoutMs: o?.pingTimeoutMs ?? null,
                idleConnectionTimeoutMs: o?.idleConnectionTimeoutMs ?? null,
                settings: {
                  initialWindowSize: u.settings?.initialWindowSize ?? "default",
                  maxFrameSize: u.settings?.maxFrameSize ?? "default",
                  maxConcurrentStreams: u.settings?.maxConcurrentStreams ?? "default",
                  maxHeaderListSize: u.settings?.maxHeaderListSize ?? "default",
                  enablePush: u.settings?.enablePush ?? !0,
                  headerTableSize: u.settings?.headerTableSize ?? "default"
                }
              },
              dnsAffinity: {
                enabled: void 0 !== r?.lookup
              },
              dev: {
                isDevelopment: this.host.isDevelopment(),
                rejectUnauthorized: s.rejectUnauthorized ?? "default"
              }
            };
          ke.info("transport", "HTTP2 transport created with network settings", d);
          const p = {
              pingIntervalMs: o?.pingIntervalMs,
              pingIdleConnection: o?.pingIdleConnection,
              pingTimeoutMs: o?.pingTimeoutMs,
              idleConnectionTimeoutMs: o?.idleConnectionTimeoutMs
            },
            m = {
              ...l,
              ...u
            },
            h = () => new Rs({
              create: () => {
                const e = new n.gE(t.baseUrl, p, m);
                return this.activeSessionManagers.add(e), e;
              },
              onReplaced: (e, r, n) => this.retireSessionManager(e, r, n, t.baseUrl),
              establishTimeoutMs: () => this.http2SessionEstablishTimeoutMs,
              onGoaway: c
            });
          if (i) {
            const e = null != a && a > 0 ? a : 4,
              r = [];
            for (let t = 0; t < e; t++) r.push(h());
            let s = 0;
            const i = new WeakMap();
            return (0, n.wQ)({
              ...t,
              httpVersion: "2",
              sessionManager: {
                get authority() {
                  return new URL(t.baseUrl).origin;
                },
                async request(t, n, o, a) {
                  const c = r[s % e];
                  s++;
                  const l = await c.request(t, n, o, a);
                  return i.set(l, c), l;
                },
                notifyResponseByteRead(e) {
                  const t = i.get(e);
                  if (void 0 === t) for (const t of r) t.notifyResponseByteRead(e);else t.notifyResponseByteRead(e);
                }
              },
              nodeOptions: l,
              http2Options: u,
              pingIdleConnection: o?.pingIdleConnection ?? void 0,
              pingIntervalMs: o?.pingIntervalMs ?? void 0,
              pingTimeoutMs: o?.pingTimeoutMs ?? void 0,
              idleConnectionTimeoutMs: o?.idleConnectionTimeoutMs ?? void 0
            });
          }
          const f = h();
          return (0, n.wQ)({
            ...t,
            httpVersion: "2",
            sessionManager: f,
            nodeOptions: l,
            http2Options: u,
            pingIdleConnection: o?.pingIdleConnection ?? void 0,
            pingIntervalMs: o?.pingIntervalMs ?? void 0,
            pingTimeoutMs: o?.pingTimeoutMs ?? void 0,
            idleConnectionTimeoutMs: o?.idleConnectionTimeoutMs ?? void 0
          });
        }
        createHttp1Transport(e) {
          const {
            commonOptions: t,
            http1Options: r,
            nodeClientAffinityOptions: s,
            nodeInDevOptions: o,
            http1KeepaliveOptions: i,
            getHttp1KeepaliveDisabled: a
          } = e;
          if ("function" == typeof a) {
            this.debugLog.info("[TransportFactory] Creating dynamic HTTP/1 transports with keepalive killswitch");
            const e = (0, n.wQ)({
                ...t,
                httpVersion: "1.1",
                ...r,
                nodeOptions: {
                  ...s,
                  ...o,
                  ...i
                }
              }),
              c = (0, n.wQ)({
                ...t,
                httpVersion: "1.1",
                ...r,
                nodeOptions: {
                  ...s,
                  ...o
                }
              });
            return {
              unary: (t, r, n, s, o, i, l) => (a() ? c : e).unary(t, r, n, s, o, i, l),
              stream: (t, r, n, s, o, i, l) => (a() ? c : e).stream(t, r, n, s, o, i, l)
            };
          }
          const c = {
              ...s,
              ...o,
              ...i
            },
            l = {
              service: "transport_factory",
              subkey: "http1_transport_created",
              httpVersion: "1.1",
              baseUrl: t.baseUrl,
              compression: {
                sendCompression: t.sendCompression?.name ?? "unknown",
                acceptCompression: t.acceptCompression?.map(e => e.name) ?? []
              },
              tls: {
                rejectUnauthorized: c.rejectUnauthorized ?? "default",
                alpnProtocols: c.ALPNProtocols ?? ["http/1.1"]
              },
              http1: {
                keepAlive: r.agent?.keepAlive ?? !1,
                keepAliveInitialDelay: i.keepAliveInitialDelay ?? null
              },
              dnsAffinity: {
                enabled: void 0 !== s?.lookup
              },
              dev: {
                isDevelopment: this.host.isDevelopment(),
                rejectUnauthorized: o.rejectUnauthorized ?? "default"
              }
            };
          return ke.info("transport", "HTTP/1.1 transport created with network settings", l), (0, n.wQ)({
            ...t,
            httpVersion: "1.1",
            ...r,
            nodeOptions: c
          });
        }
        createInterceptors({
          baseUrl: e,
          maybeUseCppSpoofToken: t,
          overrideAuthToken: r
        }) {
          const n = [];
          n.push(this.createPrivateInferencePerimeterInterceptor());
          n.push(e => async t => this.host.runWithNetworkContext(async () => (this.applyStandardRequestHeaders(t), await e(t)))), n.push(Os(this.host)), n.push(function (e, t) {
            const r = {
              maxRetries: t?.maxRetries ?? 3,
              baseDelayMs: t?.baseDelayMs ?? 1e3,
              maxDelayMs: t?.maxDelayMs ?? 3e4
            };
            return t => async n => {
              try {
                if (await e.checkFeatureGate("retry_interceptor_disabled")) return t(n);
              } catch (r) {
                return e.debugLog.warn("[StreamRetryInterceptor] Failed to check feature gate, skipping retry logic", r), t(n);
              }
              if (n.method.kind !== L.MethodKind.BiDiStreaming && n.method.kind !== L.MethodKind.ClientStreaming && n.method.kind !== L.MethodKind.ServerStreaming) return t(n);
              const s = Fs(n, r);
              if (null === s) return t(n);
              if (n.method.kind === L.MethodKind.BiDiStreaming || n.method.kind === L.MethodKind.ClientStreaming) {
                const e = new $s(n.message);
                n = {
                  ...n,
                  message: e
                };
              }
              return Ls(e, n, s, "StreamRetryInterceptor", () => t(n));
            };
          }(this.host, {
            maxRetries: 3,
            baseDelayMs: 1e3,
            maxDelayMs: 3e4
          })), n.push(function (e, t) {
            const r = {
              maxRetries: t?.maxRetries ?? 3,
              baseDelayMs: t?.baseDelayMs ?? 1e3,
              maxDelayMs: t?.maxDelayMs ?? 3e4
            };
            return t => async n => {
              try {
                if (await e.checkFeatureGate("retry_interceptor_disabled")) return t(n);
              } catch (r) {
                return e.debugLog.warn("[UnaryRetryInterceptor] Failed to check feature gate, skipping retry logic", r), t(n);
              }
              if (n.method.kind !== L.MethodKind.Unary) return t(n);
              const s = Fs(n, r);
              return null === s ? t(n) : Ls(e, n, s, "UnaryRetryInterceptor", () => t(n));
            };
          }(this.host, {
            maxRetries: 3,
            baseDelayMs: 1e3,
            maxDelayMs: 3e4
          })), this.host.isDevelopment(), n.push(this.createAbortAndErrorInterceptor());
          n.push(e => async t => {
            try {
              return await e(t);
            } catch (e) {
              const r = e;
              if (r.message?.includes(bs) && t.service.typeName !== $e.typeName) {
                const e = {
                  service: t.service.typeName,
                  method: t.method.name,
                  requestId: t.header.get("x-request-id") ?? void 0
                };
                this.recordHttp2KillSwitchFlip({
                  ...e,
                  action: "disable_http2",
                  reason: "alpn_negotiation_failed",
                  previousMode: this.resolveModeFromSettings()
                }), this.host.setHttp2Disabled().catch(() => {}), r.metadata && "function" == typeof r.metadata.get && r.metadata.get("issuer")?.endsWith("goskope.com") && (this.recordHttp2KillSwitchFlip({
                  ...e,
                  action: "disable_http1_sse",
                  reason: "netskope_issuer",
                  previousMode: Qn({
                    http2Disabled: !0,
                    http1SseDisabled: this.host.isHttp1SseDisabled()
                  })
                }), this.host.setHttp1SseDisabled().catch(() => {}));
              }
              throw e;
            }
          });
          n.push(n => async s => (await this.applyAuthorization(s, {
            baseUrl: e,
            maybeUseCppSpoofToken: t,
            ...(void 0 !== r ? {
              overrideAuthToken: r
            } : {})
          }), await n(s)));
          return n.push(t => async r => {
            await this.applyCookie({
              baseUrl: e,
              url: r.url,
              header: r.header
            });
            const n = await t(r);
            try {
              if (n.header.has("Set-Cookie")) {
                const t = n.header.getSetCookie();
                for (const r of t) await this.cookieJar.setCookie(r, e).catch(e => {});
              }
            } catch (e) {
              this.debugLog.debug("Failed to set cookie");
            }
            return n;
          }), n.push(this.createPrivateInferencePerimeterInterceptor()), n;
        }
        resolveModeFromSettings() {
          return Qn({
            http2Disabled: this.host.isHttp2Disabled(),
            http1SseDisabled: this.host.isHttp1SseDisabled()
          });
        }
        recordHttp2KillSwitchFlip(e) {
          this.debugLog.info(`[TransportFactory] HTTP protocol kill switch flipped: ${e.action} (${e.reason}) after ${e.service}/${e.method} on ${e.previousMode}`), Xn(this.host, "transport.http2_kill_switch", {
            action: e.action,
            reason: e.reason,
            previous_mode: e.previousMode,
            service: e.service,
            method: e.method
          }), es(this.host, {
            level: "warn",
            message: "HTTP protocol kill switch flipped",
            metadata: {
              service: "transport_factory",
              subkey: "http2_kill_switch",
              action: e.action,
              reason: e.reason,
              previousMode: e.previousMode,
              rpcService: e.service,
              rpcMethod: e.method,
              requestId: e.requestId
            }
          });
        }
        async createCookie(e, t, r) {
          const n = new Pn.Hk({
            key: "CursorCookie",
            value: `Cookie-${r}`,
            domain: new URL(e).hostname,
            path: t.replace(e, ""),
            expires: new Date(Date.now() + 864e5),
            httpOnly: !0,
            secure: !0,
            sameSite: "Strict"
          });
          await this.cookieJar.setCookie(n, e).catch(e => {});
        }
        setHttp2SessionEstablishTimeoutMs(e) {
          this.http2SessionEstablishTimeoutMs = e;
        }
        retireSessionManager(e, t, r, n) {
          const s = Date.now();
          this.pruneRetiredSessionManagers(s), this.activeSessionManagers.delete(e), this.retiredSessionManagers.set(e, s);
          const o = this.getTransportHost(n),
            i = Math.round(t / 1e3);
          this.debugLog.info("establish_timeout" === r ? `[TransportFactory] HTTP/2 session abandoned after a request waited ${i}s for it to connect to ${o}` : `[TransportFactory] HTTP/2 session replaced after ${i}s without response data for ${o}`), Xn(this.host, "transport.http2_session_replaced", {
            reason: r
          }), es(this.host, {
            level: "warn",
            message: "establish_timeout" === r ? "HTTP/2 session abandoned while connecting" : "HTTP/2 session replaced after a stream read nothing",
            metadata: {
              service: "transport_factory",
              subkey: "http2_session_replaced",
              reason: r,
              ...("establish_timeout" === r ? {
                waitedMs: Math.round(t)
              } : {
                silentForMs: Math.round(t)
              }),
              host: o
            }
          });
        }
        destroyAllAgents() {
          for (const e of this.activeAgents) e.destroy();
          this.activeAgents.clear();
          const e = Date.now();
          this.pruneRetiredSessionManagers(e);
          for (const t of this.activeSessionManagers) this.retiredSessionManagers.set(t, e);
          this.activeSessionManagers.clear(), this.dnsOrderCache.clear();
        }
        pruneRetiredSessionManagers(e) {
          for (const [t, r] of this.retiredSessionManagers) if (e - r > 6e5) {
            const n = t.state(),
              s = Math.round((e - r) / 1e3);
            if ("open" === n) {
              this.debugLog.info(`[TransportFactory] Deferring abort of retired HTTP/2 session manager with open streams (retired ${s}s ago)`), ke.info("transport", "Retired HTTP/2 session manager abort deferred (open streams)", {
                service: "transport_factory",
                subkey: "retired_session_manager_abort_deferred",
                retiredSeconds: s
              });
              continue;
            }
            this.debugLog.info(`[TransportFactory] Aborting retired HTTP/2 session manager (state=${n}, retired ${s}s ago)`), t.abort(), this.retiredSessionManagers.delete(t);
          }
        }
        abortAllSessionManagers() {
          for (const e of this.activeSessionManagers) e.abort();
          this.activeSessionManagers.clear();
          for (const [e] of this.retiredSessionManagers) e.abort();
          this.retiredSessionManagers.clear();
        }
      }
      var Zs = r(47670);
      const Qs = 5e3,
        Xs = 4,
        eo = 3e4,
        to = "ws_dark_durability_probe_config",
        ro = eo,
        no = Qs,
        so = Xs;
      function oo(e, t, r, n) {
        return "number" == typeof e && Number.isFinite(e) ? Math.min(r, Math.max(t, Math.round(e))) : n;
      }
      async function io(e) {
        let t;
        try {
          t = "function" == typeof e.getDynamicConfigValue ? await e.getDynamicConfigValue(to) : void 0;
        } catch {
          t = void 0;
        }
        if (null == t) try {
          t = "function" == typeof e.getDynamicConfigFallbackValues ? e.getDynamicConfigFallbackValues(to) : void 0;
        } catch {
          t = void 0;
        }
        const r = "object" == typeof t && null !== t ? t : {};
        return {
          holdMs: oo(r.idleHoldMs, 1e3, 4e4, ro),
          echoTimeoutMs: oo(r.echoTimeoutMs, 1e3, 3e4, no),
          concurrency: oo(r.concurrency, 1, 8, so)
        };
      }
      const ao = {
          reachability: {
            state: "idle"
          },
          durability: {
            state: "idle"
          }
        },
        co = [[/netskope|goskope/i, "netskope"], [/zscaler/i, "zscaler"], [/palo\s*alto|globalprotect/i, "paloalto"], [/fortinet|fortigate/i, "fortinet"], [/forcepoint/i, "forcepoint"], [/mcafee|skyhigh/i, "skyhigh"], [/blue\s*coat|symantec|broadcom/i, "broadcom"], [/check\s*point/i, "checkpoint"], [/sophos/i, "sophos"], [/iboss/i, "iboss"], [/menlo/i, "menlo"], [/cato\s*networks/i, "cato"]],
        lo = /let'?s\s*encrypt|amazon|google\s*trust|digicert|globalsign|sectigo|entrust|cloudflare|isrg/i;
      function uo(e, t, r) {
        const n = function (e) {
            if (void 0 === e || 0 === e.length) return "unknown";
            for (const [t, r] of co) if (t.test(e)) return r;
            return lo.test(e) ? "public_ca" : "other";
          }(r.tlsIssuer),
          s = {
            subkey: "ws_reachability_probe",
            outcome: r.outcome,
            httpStatus: r.httpStatus,
            handshakeMs: r.handshakeMs,
            echoRttMs: r.echoRttMs,
            errorCode: r.errorCode,
            http1Reason: t.http1Reason,
            mode: t.mode,
            tlsVendor: n,
            tlsIssuer: r.tlsIssuer
          };
        try {
          ke.info("transport", "WebSocket reachability probe", s);
        } catch (t) {
          e.debugLog.error("[wsReachabilityProbe] failed to emit structured log", t);
        }
        try {
          e.metricsIncrement({
            stat: "transport.ws_reachability_probe",
            tags: {
              outcome: r.outcome,
              http1_reason: t.http1Reason,
              mode: t.mode,
              tls_vendor: n,
              handshake_completed: void 0 !== r.handshakeMs ? "true" : "false"
            }
          });
        } catch (t) {
          e.debugLog.error("[wsReachabilityProbe] failed to emit metric", t);
        }
      }
      function po(e, t = "short") {
        const r = new URL("/ws-reachability-probe", e);
        if ("durability" === t && r.searchParams.set("mode", "durability"), "https:" === r.protocol) r.protocol = "wss:";else {
          if ("http:" !== r.protocol) throw new Error(`unsupported backend protocol: ${r.protocol}`);
          r.protocol = "ws:";
        }
        return r.toString();
      }
      function mo(e) {
        const t = e.code;
        return "string" == typeof t ? t : void 0;
      }