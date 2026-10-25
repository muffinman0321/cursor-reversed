class R8t {
      constructor(t) {
        this.buffer = [], this.sourceIterator = t[Symbol.asyncIterator](), this.retryFinished = !1, this.generation = 0;
      }
      onRetryFinished() {
        this.retryFinished = !0;
      }
      async *[Symbol.asyncIterator]() {
        if (this.retryFinished) throw new Error("No new iterators can be created after retry finished; this is a bug");
        let t = 0;
        const r = this.generation;
        for (this.generation++; r === this.generation - 1;) {
          if (t < this.buffer.length) {
            yield this.buffer[t++];
            continue;
          }
          const e = await this.sourceIterator.next();
          if (e.done) {
            if (t >= this.buffer.length) break;
          } else if (this.retryFinished && r === this.generation - 1) {
            for (; t < this.buffer.length;) yield this.buffer[t], t++;
            yield e.value;
          } else this.buffer.push(e.value);
        }
      }
    }
    async function C8t(t, r, e, n, s) {
      const {
          maxRetries: i,
          baseDelayMs: o,
          maxDelayMs: a
        } = e,
        u = await async function (t, r) {
          try {
            const r = await t.getDynamicConfigValue("retry_interceptor_config");
            return r && "object" == typeof r && "retriableErrors" in r ? r : t.getDynamicConfigFallbackValues("retry_interceptor_config");
          } catch (e) {
            return t.debugLog.error(`[${r}] Failed to fetch retry_interceptor_config, using fallback defaults`, e), t.getDynamicConfigFallbackValues("retry_interceptor_config");
          }
        }(t, n),
        c = r.method.name,
        l = "function" == typeof r.header?.get ? r.header.get("x-request-id") ?? void 0 : void 0;
      let m = 0,
        d = new V.T("executeWithRetry: unknown error", H.C.Unknown);
      for (; m <= i;) try {
        const e = await s();
        return m > 0 && U8t(t, n, c, m, l), r.message instanceof R8t && r.message.onRetryFinished(), e;
      } catch (r) {
        if (d = r, !(r instanceof V.T)) throw r;
        if (!T8t(r.code, r.message, c, u)) throw r;
        const e = D4t(m, o, a);
        m++, m <= i && (A8t(t, n, c, m, i, e, r.code, r.message, l), await I8t(e));
      }
      throw function (t, r, e, n, s, i, o, a) {
        const u = s + 1;
        t.debugLog.warn(`[${r}] Max retries (${n}) exhausted for ${e} after ${u} total requests made, giving up. Error: ${i} - ${o}`), en.warn("transport", "Retry exhausted", {
          service: "retry_interceptor",
          subkey: "max_retries_exhausted",
          interceptor: r,
          method: e,
          requestId: a,
          retryAttemptNumber: s,
          totalRequestsMade: u,
          errorCode: H.C[i],
          errorMessage: o
        });
      }(t, n, c, i, m, d.code, d.message, l), d;
    }
    function U8t(t, r, e, n, s) {
      const i = n + 1;
      t.debugLog.info(`[${r}] Successfully completed after ${n} retries (${i} total requests made) for ${e}`), en.info("transport", "Retry succeeded", {
        service: "retry_interceptor",
        subkey: "retry_success",
        interceptor: r,
        method: e,
        requestId: s,
        retryAttemptNumber: n,
        totalRequestsMade: i
      });
    }
    function A8t(t, r, e, n, s, i, o, a, u) {
      const c = n;
      t.debugLog.info(`[${r}] About to retry ${e} (retry attempt ${n}/${s}, ${c} requests made so far) after ${i}ms delay. Error: ${o} - ${a}`), en.info("transport", "Retry attempt", {
        service: "retry_interceptor",
        subkey: "retry_attempt",
        interceptor: r,
        method: e,
        requestId: u,
        retryAttemptNumber: n,
        totalRequestsMade: c,
        maxRetries: s,
        delayMs: i,
        errorCode: H.C[o],
        errorMessage: a
      });
    }
    const O8t = "x-cursor-team-id",
      N8t = new Set(["authorization", "cf-connecting-ip", "cf-ipcountry", "connection", "content-length", "cookie", "forwarded", "host", "keep-alive", "proxy-authorization", "sec-websocket-accept", "sec-websocket-extensions", "sec-websocket-key", "sec-websocket-protocol", "sec-websocket-version", "te", "trailer", "transfer-encoding", "true-client-ip", "upgrade", "via", "x-client-ip", "x-cursor-cf-origin-secret", "x-forwarded-for", "x-forwarded-host", "x-forwarded-port", "x-forwarded-proto", "x-real-ip"]),
      M8t = ["cf-", "proxy-", "sec-websocket-", "x-forwarded-"];
    function $8t(t) {
      const r = t.toLowerCase();
      return N8t.has(r) || M8t.some(t => r.startsWith(t));
    }
    function D8t(t) {
      const r = new Headers();
      return t.forEach((t, e) => {
        $8t(e) || r.append(e, t);
      }), r;
    }
    class F8t {
      constructor(t, r, e, n, s) {
        this.host = t, this.cookieJar = r, this.getAccessToken = e, this.clientKey = n, this.createAbortAndErrorInterceptor = s, this.dnsOrderCache = new Map(), this.activeAgents = new Set(), this.activeSessionManagers = new Set(), this.retiredSessionManagers = new Map(), this.http2SessionEstablishTimeoutMs = 2e4, this.loggedBlockedRpcs = new Set(), this.debugLog = t.debugLog, this.storedRandomness = (0, qe.randomUUID)(), this.privateInferenceEnablement = t.getPrivateInferenceEnablement?.() ?? Hr, this.systemCertificatesReady = this.loadCertificates();
      }
      getPrivateInferenceEnablement() {
        return this.privateInferenceEnablement;
      }
      onPrivateInferenceBlockedRpc(t, r) {
        const e = `${t}/${r}`;
        this.loggedBlockedRpcs.has(e) || (this.loggedBlockedRpcs.add(e), this.host.log.info(`[TransportFactory] private inference perimeter refused ${e} (state=${this.privateInferenceEnablement.state}; further refusals of this RPC are logged at debug level)`)), this.debugLog.debug(`[TransportFactory] private inference perimeter refused ${e}`);
        try {
          this.host.metricsIncrement({
            stat: "transport.private_inference_perimeter_blocked",
            tags: {
              service: t,
              method: r
            }
          });
        } catch {}
      }
      createPrivateInferencePerimeterInterceptor() {
        return ae(this.privateInferenceEnablement, (t, r) => this.onPrivateInferenceBlockedRpc(t, r));
      }
      async loadCertificates() {
        try {
          const t = await this.host.loadSystemCertificates(),
            r = S8t.rootCertificates;
          this.systemCertificates = [...(t || []), ...(r || [])];
        } catch (t) {
          this.debugLog.error("[TransportFactory] Failed to load system certificates:", t), this.systemCertificates = [...S8t.rootCertificates];
        }
      }
      getTransportHost(t) {
        try {
          return new URL(t).host;
        } catch {
          return t;
        }
      }
      isLocalBaseUrl(t) {
        return null !== t.match(/(?:[^/]+\.)?lclhst\.build(?::\d+)?(?:\/|$)/) || null !== t.match(/(?:[^/]+\.)?localhost(?::\d+)?(?:\/|$)/);
      }
      applyStandardRequestHeaders(t) {
        const r = (0, qe.randomUUID)();
        return this.host.applyRequestHeaders(t, r, this.clientKey.toString("hex")), t.header.set("x-cursor-streaming", "true"), r;
      }
      async applyAuthorization(t, r) {
        if (r.overrideAuthToken) {
          const e = await r.overrideAuthToken();
          if (e) return t.header.set("Authorization", `Bearer ${e}`), void this.addTeamIdHeader(t);
          try {
            this.debugLog.debug("[TransportFactory] overrideAuthToken provided but returned empty; falling back to stored token", t.service?.typeName, t.method?.name), en.debug("auth", "overrideAuthToken empty; falling back", {
              subkey: "override_token_empty",
              service: t.service?.typeName ?? "unknown",
              method: t.method?.name ?? "unknown"
            });
          } catch {}
        }
        const e = this.getAccessToken();
        if (void 0 !== e) (function (t) {
          try {
            const r = new Date(),
              e = sn(t);
            if (new Date(1e3 * e.exp).getTime() < r.getTime() - 45792e5) return !0;
          } catch (t) {}
          return !1;
        })(e) && this.host.triggerTokenRefresh(), t.header.set("Authorization", `Bearer ${r.maybeUseCppSpoofToken ? this.host.maybeGetSpoofedCppAccessToken(e, r.baseUrl) : e}`), this.addTeamIdHeader(t);else try {
          this.debugLog.warn("[TransportFactory] Authorization header omitted: no access token available", t.service?.typeName, t.method?.name), en.warn("auth", "Authorization omitted: no access token", {
            subkey: "missing_access_token",
            service: t.service?.typeName ?? "unknown",
            method: t.method?.name ?? "unknown"
          });
        } catch {}
      }
      async applyCookie(t) {
        const r = this.getAccessToken();
        try {
          const e = await this.cookieJar.getCookieString(t.baseUrl);
          if (e.length > 0) t.header.set("Cookie", e);else {
            await this.createCookie(t.baseUrl, t.url, r?.slice(0, 15) ?? this.storedRandomness);
            const e = await this.cookieJar.getCookieString(t.baseUrl);
            t.header.set("Cookie", e);
          }
        } catch {
          this.debugLog.debug("Failed to set cookie");
        }
      }
      async prepareAgentRunRequest(t) {
        t.signal?.throwIfAborted();
        const r = new Headers();
        t.callerHeaders.forEach((t, e) => {
          $8t(e) || r.append(e, t);
        });
        const e = {
            baseUrl: t.baseUrl,
            url: new URL(`/${RT.typeName}/${RT.methods.run.name}`, t.baseUrl).toString(),
            header: r,
            service: RT,
            method: RT.methods.run
          },
          n = this.applyStandardRequestHeaders(e);
        t.signal?.throwIfAborted(), await this.applyAuthorization(e, t), t.signal?.throwIfAborted(), await this.applyCookie(e), t.signal?.throwIfAborted(), await this.systemCertificatesReady, t.signal?.throwIfAborted();
        const s = this.isLocalBaseUrl(t.baseUrl);
        return {
          headers: r,
          credentialFingerprint: (0, B4t.Hn)(r),
          runHeaders: D8t(r),
          requestId: r.get("x-request-id") ?? n,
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
      addTeamIdHeader(t) {
        const r = this.host.getTeamId(),
          e = t.header.has(O8t) || void 0 !== r ? "present" : "absent";
        t.header.has(O8t) || void 0 === r || t.header.set(O8t, r.toString());
        try {
          this.host.metricsIncrement({
            stat: "transport.team_id_header",
            tags: {
              status: e
            }
          });
        } catch {}
      }
      createTransport(t) {
        const {
          baseUrl: r,
          useHttp2: e,
          maybeUseCppSpoofToken: n,
          overrideAuthToken: s,
          pingConfig: i,
          getHttp1KeepaliveDisabled: o,
          http1KeepaliveInitialDelayMs: a,
          sendCompression: u = Rt
        } = t;
        let c;
        c = !e && B8t(r) ? new Qr.Agent({
          keepAlive: !0
        }) : new Qr.Agent({
          keepAlive: !1
        }), this.activeAgents.add(c);
        const l = {
          agent: c
        };
        let m = r;
        !e && B8t(r) && (m = function (t) {
          return (t = (t = (t = t.replace("api3.cursor.sh", "api2.cursor.sh")).replace("api4.cursor.sh", "api2.cursor.sh")).replace(/^https:\/\/.*\.gcpp\.cursor\.sh/, "https://api2.cursor.sh")).replace(/^https:\/\/.*\.api5\.cursor\.sh/, "https://api2.cursor.sh");
        }(r));
        const d = this.getTransportHost(m),
          f = this.isLocalBaseUrl(m),
          p = this.createInterceptors({
            baseUrl: m,
            maybeUseCppSpoofToken: n,
            overrideAuthToken: s
          }),
          h = m.includes("gcpp") || m.includes("api4.cursor.sh") ? {
            lookup: (t, r, e) => {
              zr.lookup(t, {
                ...r,
                all: !0
              }, (r, n, s) => {
                if (r || void 0 === n) return e(r, n, s);
                if ("string" == typeof n) return e(r, n, s);
                this.dnsOrderCache.has(t) || this.dnsOrderCache.set(t, n);
                const i = this.dnsOrderCache.get(t),
                  o = n.length === i.length && n.every(t => i.some(r => r.address === t.address));
                e(r, o ? i : n, s);
              });
            }
          } : void 0,
          g = this.host.isDevelopment() && f ? {
            rejectUnauthorized: !1,
            ALPNProtocols: [e ? "h2" : "http/1.1"]
          } : {},
          _ = {
            baseUrl: m,
            useBinaryFormat: !0,
            interceptors: p,
            sendCompression: u,
            acceptCompression: [Rt]
          },
          y = null != a ? {
            keepAlive: !0,
            keepAliveInitialDelay: a
          } : {};
        return {
          transport: e ? this.createHttp2Transport({
            commonOptions: _,
            nodeClientAffinityOptions: h,
            nodeInDevOptions: g,
            pingConfig: i,
            usePooledConnections: t.usePooledConnections,
            connectionPoolSize: t.connectionPoolSize,
            onGoaway: t.onGoaway
          }) : this.createHttp1Transport({
            commonOptions: _,
            http1Options: l,
            nodeClientAffinityOptions: h,
            nodeInDevOptions: g,
            http1KeepaliveOptions: y,
            getHttp1KeepaliveDisabled: o
          }),
          isHttp2: e,
          usage: 0,
          host: d
        };
      }
      createHttp2Transport(t) {
        const {
            commonOptions: r,
            nodeClientAffinityOptions: e,
            nodeInDevOptions: n,
            pingConfig: s,
            usePooledConnections: i,
            connectionPoolSize: o,
            onGoaway: a
          } = t,
          u = {
            ...e,
            ...n,
            ca: this.systemCertificates ?? void 0,
            minVersion: "TLSv1.2"
          },
          c = {},
          l = {
            service: "transport_factory",
            subkey: "http2_transport_created",
            httpVersion: "2",
            baseUrl: r.baseUrl,
            compression: {
              sendCompression: r.sendCompression?.name ?? "unknown",
              acceptCompression: r.acceptCompression?.map(t => t.name) ?? []
            },
            tls: {
              minVersion: u.minVersion,
              rejectUnauthorized: u.rejectUnauthorized ?? "default",
              alpnProtocols: u.ALPNProtocols ?? ["h2"],
              hasCustomCA: void 0 !== u.ca && Array.isArray(u.ca) && u.ca.length > 0,
              systemCertCount: this.systemCertificates?.length ?? 0
            },
            http2: {
              pingIdleConnection: s?.pingIdleConnection ?? null,
              pingIntervalMs: s?.pingIntervalMs ?? null,
              pingTimeoutMs: s?.pingTimeoutMs ?? null,
              idleConnectionTimeoutMs: s?.idleConnectionTimeoutMs ?? null,
              settings: {
                initialWindowSize: c.settings?.initialWindowSize ?? "default",
                maxFrameSize: c.settings?.maxFrameSize ?? "default",
                maxConcurrentStreams: c.settings?.maxConcurrentStreams ?? "default",
                maxHeaderListSize: c.settings?.maxHeaderListSize ?? "default",
                enablePush: c.settings?.enablePush ?? !0,
                headerTableSize: c.settings?.headerTableSize ?? "default"
              }
            },
            dnsAffinity: {
              enabled: void 0 !== e?.lookup
            },
            dev: {
              isDevelopment: this.host.isDevelopment(),
              rejectUnauthorized: n.rejectUnauthorized ?? "default"
            }
          };
        en.info("transport", "HTTP2 transport created with network settings", l);
        const m = {
            pingIntervalMs: s?.pingIntervalMs,
            pingIdleConnection: s?.pingIdleConnection,
            pingTimeoutMs: s?.pingTimeoutMs,
            idleConnectionTimeoutMs: s?.idleConnectionTimeoutMs
          },
          d = {
            ...u,
            ...c
          },
          f = () => new q8t({
            create: () => {
              const t = new Lt(r.baseUrl, m, d);
              return this.activeSessionManagers.add(t), t;
            },
            onReplaced: (t, e, n) => this.retireSessionManager(t, e, n, r.baseUrl),
            establishTimeoutMs: () => this.http2SessionEstablishTimeoutMs,
            onGoaway: a
          });
        if (i) {
          const t = null != o && o > 0 ? o : 4,
            e = [];
          for (let r = 0; r < t; r++) e.push(f());
          let n = 0;
          const i = new WeakMap();
          return Er({
            ...r,
            httpVersion: "2",
            sessionManager: {
              get authority() {
                return new URL(r.baseUrl).origin;
              },
              async request(r, s, o, a) {
                const u = e[n % t];
                n++;
                const c = await u.request(r, s, o, a);
                return i.set(c, u), c;
              },
              notifyResponseByteRead(t) {
                const r = i.get(t);
                if (void 0 === r) for (const r of e) r.notifyResponseByteRead(t);else r.notifyResponseByteRead(t);
              }
            },
            nodeOptions: u,
            http2Options: c,
            pingIdleConnection: s?.pingIdleConnection ?? void 0,
            pingIntervalMs: s?.pingIntervalMs ?? void 0,
            pingTimeoutMs: s?.pingTimeoutMs ?? void 0,
            idleConnectionTimeoutMs: s?.idleConnectionTimeoutMs ?? void 0
          });
        }
        const p = f();
        return Er({
          ...r,
          httpVersion: "2",
          sessionManager: p,
          nodeOptions: u,
          http2Options: c,
          pingIdleConnection: s?.pingIdleConnection ?? void 0,
          pingIntervalMs: s?.pingIntervalMs ?? void 0,
          pingTimeoutMs: s?.pingTimeoutMs ?? void 0,
          idleConnectionTimeoutMs: s?.idleConnectionTimeoutMs ?? void 0
        });
      }
      createHttp1Transport(t) {
        const {
          commonOptions: r,
          http1Options: e,
          nodeClientAffinityOptions: n,
          nodeInDevOptions: s,
          http1KeepaliveOptions: i,
          getHttp1KeepaliveDisabled: o
        } = t;
        if ("function" == typeof o) {
          this.debugLog.info("[TransportFactory] Creating dynamic HTTP/1 transports with keepalive killswitch");
          const t = Er({
              ...r,
              httpVersion: "1.1",
              ...e,
              nodeOptions: {
                ...n,
                ...s,
                ...i
              }
            }),
            a = Er({
              ...r,
              httpVersion: "1.1",
              ...e,
              nodeOptions: {
                ...n,
                ...s
              }
            });
          return {
            unary: (r, e, n, s, i, u, c) => (o() ? a : t).unary(r, e, n, s, i, u, c),
            stream: (r, e, n, s, i, u, c) => (o() ? a : t).stream(r, e, n, s, i, u, c)
          };
        }
        const a = {
            ...n,
            ...s,
            ...i
          },
          u = {
            service: "transport_factory",
            subkey: "http1_transport_created",
            httpVersion: "1.1",
            baseUrl: r.baseUrl,
            compression: {
              sendCompression: r.sendCompression?.name ?? "unknown",
              acceptCompression: r.acceptCompression?.map(t => t.name) ?? []
            },
            tls: {
              rejectUnauthorized: a.rejectUnauthorized ?? "default",
              alpnProtocols: a.ALPNProtocols ?? ["http/1.1"]
            },
            http1: {
              keepAlive: e.agent?.keepAlive ?? !1,
              keepAliveInitialDelay: i.keepAliveInitialDelay ?? null
            },
            dnsAffinity: {
              enabled: void 0 !== n?.lookup
            },
            dev: {
              isDevelopment: this.host.isDevelopment(),
              rejectUnauthorized: s.rejectUnauthorized ?? "default"
            }
          };
        return en.info("transport", "HTTP/1.1 transport created with network settings", u), Er({
          ...r,
          httpVersion: "1.1",
          ...e,
          nodeOptions: a
        });
      }
      createInterceptors({
        baseUrl: t,
        maybeUseCppSpoofToken: r,
        overrideAuthToken: e
      }) {
        const n = [];
        n.push(this.createPrivateInferencePerimeterInterceptor());
        n.push(t => async r => this.host.runWithNetworkContext(async () => (this.applyStandardRequestHeaders(r), await t(r)))), n.push(P8t(this.host)), n.push(function (t, r) {
          const e = {
            maxRetries: r?.maxRetries ?? 3,
            baseDelayMs: r?.baseDelayMs ?? 1e3,
            maxDelayMs: r?.maxDelayMs ?? 3e4
          };
          return r => async n => {
            try {
              if (await t.checkFeatureGate("retry_interceptor_disabled")) return r(n);
            } catch (e) {
              return t.debugLog.warn("[StreamRetryInterceptor] Failed to check feature gate, skipping retry logic", e), r(n);
            }
            if (n.method.kind !== a.MethodKind.BiDiStreaming && n.method.kind !== a.MethodKind.ClientStreaming && n.method.kind !== a.MethodKind.ServerStreaming) return r(n);
            const s = E8t(n, e);
            if (null === s) return r(n);
            if (n.method.kind === a.MethodKind.BiDiStreaming || n.method.kind === a.MethodKind.ClientStreaming) {
              const t = new R8t(n.message);
              n = {
                ...n,
                message: t
              };
            }
            return C8t(t, n, s, "StreamRetryInterceptor", () => r(n));
          };
        }(this.host, {
          maxRetries: 3,
          baseDelayMs: 1e3,
          maxDelayMs: 3e4
        })), n.push(function (t, r) {
          const e = {
            maxRetries: r?.maxRetries ?? 3,
            baseDelayMs: r?.baseDelayMs ?? 1e3,
            maxDelayMs: r?.maxDelayMs ?? 3e4
          };
          return r => async n => {
            try {
              if (await t.checkFeatureGate("retry_interceptor_disabled")) return r(n);
            } catch (e) {
              return t.debugLog.warn("[UnaryRetryInterceptor] Failed to check feature gate, skipping retry logic", e), r(n);
            }
            if (n.method.kind !== a.MethodKind.Unary) return r(n);
            const s = E8t(n, e);
            return null === s ? r(n) : C8t(t, n, s, "UnaryRetryInterceptor", () => r(n));
          };
        }(this.host, {
          maxRetries: 3,
          baseDelayMs: 1e3,
          maxDelayMs: 3e4
        })), this.host.isDevelopment(), n.push(this.createAbortAndErrorInterceptor());
        n.push(t => async r => {
          try {
            return await t(r);
          } catch (t) {
            const e = t;
            if (e.message?.includes(d8t) && r.service.typeName !== U1t.typeName) {
              const t = {
                service: r.service.typeName,
                method: r.method.name,
                requestId: r.header.get("x-request-id") ?? void 0
              };
              this.recordHttp2KillSwitchFlip({
                ...t,
                action: "disable_http2",
                reason: "alpn_negotiation_failed",
                previousMode: this.resolveModeFromSettings()
              }), this.host.setHttp2Disabled().catch(() => {}), e.metadata && "function" == typeof e.metadata.get && e.metadata.get("issuer")?.endsWith("goskope.com") && (this.recordHttp2KillSwitchFlip({
                ...t,
                action: "disable_http1_sse",
                reason: "netskope_issuer",
                previousMode: G4t({
                  http2Disabled: !0,
                  http1SseDisabled: this.host.isHttp1SseDisabled()
                })
              }), this.host.setHttp1SseDisabled().catch(() => {}));
            }
            throw t;
          }
        });
        n.push(n => async s => (await this.applyAuthorization(s, {
          baseUrl: t,
          maybeUseCppSpoofToken: r,
          ...(void 0 !== e ? {
            overrideAuthToken: e
          } : {})
        }), await n(s)));
        return n.push(r => async e => {
          await this.applyCookie({
            baseUrl: t,
            url: e.url,
            header: e.header
          });
          const n = await r(e);
          try {
            if (n.header.has("Set-Cookie")) {
              const r = n.header.getSetCookie();
              for (const e of r) await this.cookieJar.setCookie(e, t).catch(t => {});
            }
          } catch (t) {
            this.debugLog.debug("Failed to set cookie");
          }
          return n;
        }), n.push(this.createPrivateInferencePerimeterInterceptor()), n;
      }
      resolveModeFromSettings() {
        return G4t({
          http2Disabled: this.host.isHttp2Disabled(),
          http1SseDisabled: this.host.isHttp1SseDisabled()
        });
      }
      recordHttp2KillSwitchFlip(t) {
        this.debugLog.info(`[TransportFactory] HTTP protocol kill switch flipped: ${t.action} (${t.reason}) after ${t.service}/${t.method} on ${t.previousMode}`), z4t(this.host, "transport.http2_kill_switch", {
          action: t.action,
          reason: t.reason,
          previous_mode: t.previousMode,
          service: t.service,
          method: t.method
        }), K4t(this.host, {
          level: "warn",
          message: "HTTP protocol kill switch flipped",
          metadata: {
            service: "transport_factory",
            subkey: "http2_kill_switch",
            action: t.action,
            reason: t.reason,
            previousMode: t.previousMode,
            rpcService: t.service,
            rpcMethod: t.method,
            requestId: t.requestId
          }
        });
      }
      async createCookie(t, r, e) {
        const n = new S4t.Hk({
          key: "CursorCookie",
          value: `Cookie-${e}`,
          domain: new URL(t).hostname,
          path: r.replace(t, ""),
          expires: new Date(Date.now() + 864e5),
          httpOnly: !0,
          secure: !0,
          sameSite: "Strict"
        });
        await this.cookieJar.setCookie(n, t).catch(t => {});
      }
      setHttp2SessionEstablishTimeoutMs(t) {
        this.http2SessionEstablishTimeoutMs = t;
      }
      retireSessionManager(t, r, e, n) {
        const s = Date.now();
        this.pruneRetiredSessionManagers(s), this.activeSessionManagers.delete(t), this.retiredSessionManagers.set(t, s);
        const i = this.getTransportHost(n),
          o = Math.round(r / 1e3);
        this.debugLog.info("establish_timeout" === e ? `[TransportFactory] HTTP/2 session abandoned after a request waited ${o}s for it to connect to ${i}` : `[TransportFactory] HTTP/2 session replaced after ${o}s without response data for ${i}`), z4t(this.host, "transport.http2_session_replaced", {
          reason: e
        }), K4t(this.host, {
          level: "warn",
          message: "establish_timeout" === e ? "HTTP/2 session abandoned while connecting" : "HTTP/2 session replaced after a stream read nothing",
          metadata: {
            service: "transport_factory",
            subkey: "http2_session_replaced",
            reason: e,
            ...("establish_timeout" === e ? {
              waitedMs: Math.round(r)
            } : {
              silentForMs: Math.round(r)
            }),
            host: i
          }
        });
      }
      destroyAllAgents() {
        for (const t of this.activeAgents) t.destroy();
        this.activeAgents.clear();
        const t = Date.now();
        this.pruneRetiredSessionManagers(t);
        for (const r of this.activeSessionManagers) this.retiredSessionManagers.set(r, t);
        this.activeSessionManagers.clear(), this.dnsOrderCache.clear();
      }
      pruneRetiredSessionManagers(t) {
        for (const [r, e] of this.retiredSessionManagers) if (t - e > 6e5) {
          const n = r.state(),
            s = Math.round((t - e) / 1e3);
          if ("open" === n) {
            this.debugLog.info(`[TransportFactory] Deferring abort of retired HTTP/2 session manager with open streams (retired ${s}s ago)`), en.info("transport", "Retired HTTP/2 session manager abort deferred (open streams)", {
              service: "transport_factory",
              subkey: "retired_session_manager_abort_deferred",
              retiredSeconds: s
            });
            continue;
          }
          this.debugLog.info(`[TransportFactory] Aborting retired HTTP/2 session manager (state=${n}, retired ${s}s ago)`), r.abort(), this.retiredSessionManagers.delete(r);
        }
      }
      abortAllSessionManagers() {
        for (const t of this.activeSessionManagers) t.abort();
        this.activeSessionManagers.clear();
        for (const [t] of this.retiredSessionManagers) t.abort();
        this.retiredSessionManagers.clear();
      }
    }
    var L8t = e(7670);
    const G8t = 5e3,
      z8t = 4,
      K8t = 3e4,
      j8t = "ws_dark_durability_probe_config",
      V8t = K8t,
      H8t = G8t,
      W8t = z8t;
    function Q8t(t, r, e, n) {
      return "number" == typeof t && Number.isFinite(t) ? Math.min(e, Math.max(r, Math.round(t))) : n;
    }
    async function Y8t(t) {
      let r;
      try {
        r = "function" == typeof t.getDynamicConfigValue ? await t.getDynamicConfigValue(j8t) : void 0;
      } catch {
        r = void 0;
      }
      if (null == r) try {
        r = "function" == typeof t.getDynamicConfigFallbackValues ? t.getDynamicConfigFallbackValues(j8t) : void 0;
      } catch {
        r = void 0;
      }
      const e = "object" == typeof r && null !== r ? r : {};
      return {
        holdMs: Q8t(e.idleHoldMs, 1e3, 4e4, V8t),
        echoTimeoutMs: Q8t(e.echoTimeoutMs, 1e3, 3e4, H8t),
        concurrency: Q8t(e.concurrency, 1, 8, W8t)
      };
    }
    const X8t = {
        reachability: {
          state: "idle"
        },
        durability: {
          state: "idle"
        }
      },
      Z8t = [[/netskope|goskope/i, "netskope"], [/zscaler/i, "zscaler"], [/palo\s*alto|globalprotect/i, "paloalto"], [/fortinet|fortigate/i, "fortinet"], [/forcepoint/i, "forcepoint"], [/mcafee|skyhigh/i, "skyhigh"], [/blue\s*coat|symantec|broadcom/i, "broadcom"], [/check\s*point/i, "checkpoint"], [/sophos/i, "sophos"], [/iboss/i, "iboss"], [/menlo/i, "menlo"], [/cato\s*networks/i, "cato"]],
      t6t = /let'?s\s*encrypt|amazon|google\s*trust|digicert|globalsign|sectigo|entrust|cloudflare|isrg/i;
    function r6t(t, r, e) {
      const n = function (t) {
          if (void 0 === t || 0 === t.length) return "unknown";
          for (const [r, e] of Z8t) if (r.test(t)) return e;
          return t6t.test(t) ? "public_ca" : "other";
        }(e.tlsIssuer),
        s = {
          subkey: "ws_reachability_probe",
          outcome: e.outcome,
          httpStatus: e.httpStatus,
          handshakeMs: e.handshakeMs,
          echoRttMs: e.echoRttMs,
          errorCode: e.errorCode,
          http1Reason: r.http1Reason,
          mode: r.mode,
          tlsVendor: n,
          tlsIssuer: e.tlsIssuer
        };
      try {
        en.info("transport", "WebSocket reachability probe", s);
      } catch (r) {
        t.debugLog.error("[wsReachabilityProbe] failed to emit structured log", r);
      }
      try {
        t.metricsIncrement({
          stat: "transport.ws_reachability_probe",
          tags: {
            outcome: e.outcome,
            http1_reason: r.http1Reason,
            mode: r.mode,
            tls_vendor: n,
            handshake_completed: void 0 !== e.handshakeMs ? "true" : "false"
          }
        });
      } catch (r) {
        t.debugLog.error("[wsReachabilityProbe] failed to emit metric", r);
      }
    }
    function e6t(t, r = "short") {
      const e = new URL("/ws-reachability-probe", t);
      if ("durability" === r && e.searchParams.set("mode", "durability"), "https:" === e.protocol) e.protocol = "wss:";else {
        if ("http:" !== e.protocol) throw new Error(`unsupported backend protocol: ${e.protocol}`);
        e.protocol = "ws:";
      }
      return e.toString();
    }
    function n6t(t) {
      const r = t.code;
      return "string" == typeof r ? r : void 0;
    }
    async function s6t(t) {
      const {
        backendUrl: r,
        accessToken: e,
        signal: n,
        holdMs: s = K8t,
        timeoutMs: i = G8t,
        concurrency: o = z8t
      } = t;
      let a = 0,
        u = 0;
      const c = Array.from({
          length: o
        }, (t, r) => r),
        l = await Promise.all(c.map(() => function (t) {
          const {
            backendUrl: r,
            accessToken: e,
            holdMs: n,
            timeoutMs: s,
            signal: i,
            onOpen: o,
            onFinish: a
          } = t;
          return new Promise(t => {
            if (i.aborted) return void t(void 0);
            let u;
            try {
              u = new L8t.kb(e6t(r, "durability"), {
                followRedirects: !1,
                perMessageDeflate: !1,
                headers: {
                  Authorization: `Bearer ${e}`
                }
              });
            } catch {
              return void t("network_error");
            }
            let c,
              l,
              m = "handshake",
              d = !1,
              f = !1;
            const p = (t, r) => {
                void 0 !== l && clearTimeout(l), l = setTimeout(t, r), l.unref();
              },
              h = r => {
                f || (f = !0, void 0 !== l && clearTimeout(l), i.removeEventListener("abort", g), u.removeAllListeners(), u.on("error", () => {}), u.terminate(), d && a(), t(r));
              },
              g = () => h(void 0);
            i.addEventListener("abort", g, {
              once: !0
            });
            const _ = t => {
              m = t, c = (0, qe.randomBytes)(16), p(() => h("initial" === t ? "initial_echo_timeout" : "final_echo_timeout"), s);
              try {
                u.send(c);
              } catch {
                h("network_error");
              }
            };
            p(() => h("handshake_timeout"), s), u.once("unexpected-response", (t, r) => {
              r.resume(), h("rejected");
            }), u.once("error", () => h("network_error")), u.once("close", () => h("closed_early")), u.once("open", () => {
              d = !0, o(), _("initial");
            }), u.on("message", t => {
              if ("initial" !== m && "final" !== m) return void h("echo_mismatch");
              const r = Array.isArray(t) ? Buffer.concat(t) : Buffer.isBuffer(t) ? t : Buffer.from(t);
              void 0 !== c && r.equals(c) ? "initial" === m ? (m = "idle", c = void 0, p(() => _("final"), n)) : h("success") : h("echo_mismatch");
            });
          });
        }({
          backendUrl: r,
          accessToken: e,
          holdMs: s,
          timeoutMs: i,
          signal: n,
          onOpen: () => {
            a += 1, u = Math.max(u, a);
          },
          onFinish: () => {
            a -= 1;
          }
        })));
      if (n.aborted || l.some(t => void 0 === t)) return;
      const m = l.filter(t => void 0 !== t),
        d = m.filter(t => "success" === t).length,
        f = m.find(t => "success" !== t) ?? "none";
      return {
        outcome: d === o ? "success" : 0 === d ? "failure" : "partial",
        achievedConcurrency: u,
        firstFailureBySocketIndex: f,
        socketOutcomes: m
      };
    }