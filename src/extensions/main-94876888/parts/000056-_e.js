class _e {
      constructor(e, t) {
        this._hasCompletedAuthFlow = !1, this._url = e, this._resourceMetadataUrl = void 0, this._scope = void 0, this._requestInit = t?.requestInit, this._authProvider = t?.authProvider, this._fetch = t?.fetch, this._fetchWithInit = se(t?.fetch, t?.requestInit), this._sessionId = t?.sessionId, this._reconnectionOptions = t?.reconnectionOptions ?? ge;
      }
      async _authThenStart() {
        if (!this._authProvider) throw new y.D_("No auth provider");
        let e;
        try {
          e = await (0, y.j2)(this._authProvider, {
            serverUrl: this._url,
            resourceMetadataUrl: this._resourceMetadataUrl,
            scope: this._scope,
            fetchFn: this._fetchWithInit
          });
        } catch (e) {
          throw this.onerror?.(e), e;
        }
        if ("AUTHORIZED" !== e) throw new y.D_();
        return this._cursorSseAuthCompleted = !0, await this._startOrAuthSse({
          resumptionToken: void 0
        });
      }
      async _commonHeaders() {
        const e = {};
        if (this._authProvider) {
          const t = await this._authProvider.tokens();
          t && (e.Authorization = `Bearer ${t.access_token}`);
        }
        this._sessionId && (e["mcp-session-id"] = this._sessionId), this._protocolVersion && (e["mcp-protocol-version"] = this._protocolVersion);
        const t = ne(this._requestInit?.headers);
        return new Headers({
          ...e,
          ...t
        });
      }
      async _startOrAuthSse(e) {
        const {
          resumptionToken: t
        } = e;
        try {
          const r = await this._commonHeaders();
          r.set("Accept", "text/event-stream"), t && r.set("last-event-id", t);
          const n = await (this._fetch ?? fetch)(this._url, {
            method: "GET",
            headers: r,
            signal: this._abortController?.signal
          });
          if (!n.ok) {
            if (await n.body?.cancel(), 401 === n.status && this._authProvider) {
              if (this._cursorSseAuthCompleted) return;
              return await this._authThenStart();
            }
            if (405 === n.status) return;
            throw new ye(n.status, `Failed to open SSE stream: ${n.statusText}`);
          }
          this._cursorSseAuthCompleted = !1, this._handleSseStream(n.body, e, !0);
        } catch (e) {
          throw this.onerror?.(e), e;
        }
      }
      _getNextReconnectionDelay(e) {
        if (void 0 !== this._serverRetryMs) return this._serverRetryMs;
        const t = this._reconnectionOptions.initialReconnectionDelay,
          r = this._reconnectionOptions.reconnectionDelayGrowFactor,
          n = this._reconnectionOptions.maxReconnectionDelay;
        return Math.min(t * Math.pow(r, e), n);
      }
      _scheduleReconnection(e, t = 0) {
        const r = this._reconnectionOptions.maxRetries;
        if (t >= r) return void this.onerror?.(new Error(`Maximum reconnection attempts (${r}) exceeded.`));
        const n = this._getNextReconnectionDelay(t);
        this._reconnectionTimeout = setTimeout(() => {
          this._startOrAuthSse(e).catch(r => {
            if (r instanceof Error && "SiblingAlreadyRefreshedError" === r.name) return void this.onerror?.(r);
            const n = new Error(`Failed to reconnect SSE stream: ${r instanceof Error ? r.message : String(r)}`);
            r instanceof Error && (n.cause = r), this.onerror?.(n), this._scheduleReconnection(e, t + 1);
          });
        }, n);
      }
      _handleSseStream(e, t, r) {
        if (!e) return;
        const {
          onresumptiontoken: n,
          replayMessageId: s
        } = t;
        let o,
          i = !1,
          a = !1;
        (async () => {
          try {
            const t = e.pipeThrough(new TextDecoderStream()).pipeThrough(new me({
              onRetry: e => {
                this._serverRetryMs = e;
              }
            })).getReader();
            for (;;) {
              const {
                value: e,
                done: r
              } = await t.read();
              if (r) break;
              if (e.id && (o = e.id, i = !0, n?.(e.id)), e.data && (!e.event || "message" === e.event)) try {
                const t = oe.OR.parse(JSON.parse(e.data));
                (0, oe.ig)(t) && (a = !0, void 0 !== s && (t.id = s)), this.onmessage?.(t);
              } catch (e) {
                this.onerror?.(e);
              }
            }
            (r || i) && !a && this._abortController && !this._abortController.signal.aborted && this._scheduleReconnection({
              resumptionToken: o,
              onresumptiontoken: n,
              replayMessageId: s
            }, 0);
          } catch (e) {
            this.onerror?.(new Error(`SSE stream disconnected: ${e}`));
            if ((r || i) && !a && this._abortController && !this._abortController.signal.aborted) try {
              this._scheduleReconnection({
                resumptionToken: o,
                onresumptiontoken: n,
                replayMessageId: s
              }, 0);
            } catch (e) {
              if (e instanceof Error && "SiblingAlreadyRefreshedError" === e.name) return void this.onerror?.(e);
              const t = new Error(`Failed to reconnect: ${e instanceof Error ? e.message : String(e)}`);
              e instanceof Error && (t.cause = e), this.onerror?.(t);
            }
          }
        })();
      }
      async start() {
        if (this._abortController) throw new Error("StreamableHTTPClientTransport already started! If using Client class, note that connect() calls start() automatically.");
        this._abortController = new AbortController();
      }
      async finishAuth(e) {
        if (!this._authProvider) throw new y.D_("No auth provider");
        if ("AUTHORIZED" !== (await (0, y.j2)(this._authProvider, {
          serverUrl: this._url,
          authorizationCode: e,
          resourceMetadataUrl: this._resourceMetadataUrl,
          scope: this._scope,
          fetchFn: this._fetchWithInit
        }))) throw new y.D_("Failed to authorize");
      }
      async close() {
        this._reconnectionTimeout && (clearTimeout(this._reconnectionTimeout), this._reconnectionTimeout = void 0), this._abortController?.abort(), this.onclose?.();
      }
      async send(e, t) {
        try {
          const {
            resumptionToken: r,
            onresumptiontoken: n
          } = t || {};
          if (r) return void this._startOrAuthSse({
            resumptionToken: r,
            replayMessageId: (0, oe.vo)(e) ? e.id : void 0
          }).catch(e => this.onerror?.(e));
          const s = await this._commonHeaders();
          s.set("content-type", "application/json"), s.set("accept", "application/json, text/event-stream");
          const o = {
              ...this._requestInit,
              method: "POST",
              headers: s,
              body: JSON.stringify(e),
              signal: this._abortController?.signal
            },
            i = await (this._fetch ?? fetch)(this._url, o),
            a = i.headers.get("mcp-session-id");
          if (a && (this._sessionId = a), !i.ok) {
            const t = await i.text().catch(() => null);
            if (401 === i.status && this._authProvider) {
              if (this._hasCompletedAuthFlow) throw new ye(401, "Server returned 401 after successful authentication");
              const {
                resourceMetadataUrl: t,
                scope: r
              } = (0, y.extractWWWAuthenticateParams)(i);
              this._resourceMetadataUrl = t, this._scope = r;
              if ("AUTHORIZED" !== (await (0, y.j2)(this._authProvider, {
                serverUrl: this._url,
                resourceMetadataUrl: this._resourceMetadataUrl,
                scope: this._scope,
                fetchFn: this._fetchWithInit
              }))) throw new y.D_();
              return this._hasCompletedAuthFlow = !0, this.send(e);
            }
            if (403 === i.status && this._authProvider) {
              const {
                resourceMetadataUrl: t,
                scope: r,
                error: n
              } = (0, y.extractWWWAuthenticateParams)(i);
              if ("insufficient_scope" === n) {
                const n = i.headers.get("WWW-Authenticate");
                if (this._lastUpscopingHeader === n) throw new ye(403, "Server returned 403 after trying upscoping");
                r && (this._scope = r), t && (this._resourceMetadataUrl = t), this._lastUpscopingHeader = n ?? void 0;
                if ("AUTHORIZED" !== (await (0, y.j2)(this._authProvider, {
                  serverUrl: this._url,
                  resourceMetadataUrl: this._resourceMetadataUrl,
                  scope: this._scope,
                  fetchFn: this._fetch
                }))) throw new y.D_();
                return this.send(e);
              }
            }
            throw new ye(i.status, `Error POSTing to endpoint: ${t}`);
          }
          if (this._hasCompletedAuthFlow = !1, this._lastUpscopingHeader = void 0, 202 === i.status) return await i.body?.cancel(), void ((0, oe.wU)(e) && this._startOrAuthSse({
            resumptionToken: void 0
          }).catch(e => this.onerror?.(e)));
          const c = (Array.isArray(e) ? e : [e]).filter(e => "method" in e && "id" in e && void 0 !== e.id).length > 0,
            u = i.headers.get("content-type");
          if (c) {
            if (u?.includes("text/event-stream")) this._handleSseStream(i.body, {
              onresumptiontoken: n
            }, !1);else {
              if (!u?.includes("application/json")) throw await i.body?.cancel(), new ye(-1, `Unexpected content type: ${u}`);
              {
                const e = await i.json(),
                  t = Array.isArray(e) ? e.map(e => oe.OR.parse(e)) : [oe.OR.parse(e)];
                for (const e of t) this.onmessage?.(e);
              }
            }
          } else await i.body?.cancel();
        } catch (e) {
          throw this.onerror?.(e), e;
        }
      }
      get sessionId() {
        return this._sessionId;
      }
      async terminateSession() {
        if (this._sessionId) try {
          const e = await this._commonHeaders(),
            t = {
              ...this._requestInit,
              method: "DELETE",
              headers: e,
              signal: this._abortController?.signal
            },
            r = await (this._fetch ?? fetch)(this._url, t);
          if (await r.body?.cancel(), !r.ok && 405 !== r.status) throw new ye(r.status, `Failed to terminate session: ${r.statusText}`);
          this._sessionId = void 0;
        } catch (e) {
          throw this.onerror?.(e), e;
        }
      }
      setProtocolVersion(e) {
        this._protocolVersion = e;
      }
      get protocolVersion() {
        return this._protocolVersion;
      }
      async resumeStream(e, t) {
        await this._startOrAuthSse({
          resumptionToken: e,
          onresumptiontoken: t?.onresumptiontoken
        });
      }
    }
    var ve = r(496),
      we = r(8691),
      be = r(9052);
    const Se = new Set(["api.1inch.com"]);
    function ke(t) {
      let r;
      try {
        r = new URL(t).hostname.toLowerCase();
      } catch {
        return !1;
      }
      return Se.has(r) || !0 === (0, e.TG)(t)?.unauthenticatedConnect;
    }
    var Ee = r(2915),
      xe = r(5553),
      Te = r(8644),
      Ie = r(6078),
      Pe = r(768);
    const Oe = "x-request-id";
    var Ce = r(1195),
      Ae = r(2047),
      Re = r(8228),
      $e = r(3080),
      Ne = r(3168),
      Me = r(1521);
    const Je = {
        classifyBeforeWipe: !1
      },
      je = new Set(["AbortError", "TimeoutError", "TemporarilyUnavailableError"]);
    const De = /net::ERR_(?:CERT_[A-Z_]+|SSL_[A-Z_]+|BAD_SSL_[A-Z_]+|BLOCKED_BY_[A-Z_]+|DISALLOWED_URL_SCHEME|UNKNOWN_URL_SCHEME|INVALID_[A-Z_]+|ACCESS_DENIED|NETWORK_ACCESS_DENIED|PROXY_AUTH_[A-Z_]+|INSUFFICIENT_RESOURCES|OUT_OF_MEMORY)\b/,
      Fe = Ce.qL.filter(e => "fetch failed" !== e.source);
    function qe(e) {
      if (!(e instanceof Error)) return !1;
      if ((0, $e.U)(e, {
        allowInvalidGrantGeneric: !0
      })) return !1;
      if (je.has(e.name)) return !0;
      const t = e.message ?? "";
      if ((0, Ne.v)(t)) return !0;
      const r = (0, Ce.RI)(e);
      if (void 0 !== r && Ce.a6.has(r)) return !0;
      if ((403 === r || 407 === r) && !function (e) {
        if (Me.k_.has(e.name)) return !0;
        const t = e.errorCode;
        return "string" == typeof t && Me.S2.has(t.toLowerCase());
      }(e)) return !0;
      const n = function (e) {
        const t = e.cause,
          r = e.code ?? (t && "object" == typeof t && "code" in t ? t.code : void 0);
        return "string" == typeof r ? r : void 0;
      }(e);
      return !(void 0 === n || !Ce.R0.has(n)) || !!function (e) {
        return !De.test(e) && Fe.some(t => t.test(e));
      }(t);
    }
    function Ue(e, t, r) {
      if ((0, Me.zG)(e)) return !0;
      if (r?.isRetryableOAuthRefreshError?.(e)) return !0;
      if (e instanceof Error) {
        const r = (0, we.FI)(e, t);
        if (r.retryable && ("network" === r.reason || "timeout" === r.reason || "sibling_refreshed" === r.reason)) return !0;
      }
      return !1;
    }
    function Be(e, t, r) {
      if (!function (e) {
        const t = e?.getOAuthRefreshDiagnosticsForLog?.();
        return !0 === t?.refreshRetryClassificationEnabled;
      }(r)) return !1;
      if ((0, we.qw)(e)) return !1;
      if (Ue(e, t, r)) return !0;
      if (e instanceof Error) {
        const n = e.cause;
        if (!(0, we.qw)(n) && Ue(n, t, r)) return !0;
      }
      const n = r?.getOAuthRefreshDiagnosticsForLog?.();
      if (n?.precededByRefreshError) {
        const e = "string" == typeof n.errorMessage ? n.errorMessage : void 0;
        if (e && qe(new Error(e))) return !0;
      }
      return !1;
    }
    var ze = r(4956),
      Le = r(4792);
    const Ve = new Map();
    function Ke(e) {
      const t = Ve.get(e);
      if (void 0 === t) return;
      const r = t - Date.now();
      if (!(r <= 0)) return r;
      Ve.delete(e);
    }
    function We(e) {
      Ve.delete(e);
    }
    function He(e, t) {
      return async (r, n) => {
        if (void 0 !== e) {
          const t = Ve.get(e);
          if (void 0 !== t && Date.now() < t) {
            const e = Math.max(1, Math.ceil((t - Date.now()) / 1e3));
            return new Response(JSON.stringify({
              jsonrpc: "2.0",
              error: {
                code: -32004,
                message: "Too many requests. Please try again later."
              }
            }), {
              status: 429,
              headers: {
                "content-type": "application/json",
                "retry-after": String(e)
              }
            });
          }
        }
        const s = await t(r, n);
        if (void 0 !== e && 429 === s.status) {
          const t = function (e) {
            if (!e) return;
            const t = Number(e);
            if (Number.isFinite(t) && t > 0) return Math.ceil(1e3 * t);
            const r = Date.parse(e);
            return Number.isFinite(r) ? Math.max(0, r - Date.now()) : void 0;
          }(s.headers.get("retry-after"));
          void 0 !== t && t > 0 && Ve.set(e, Date.now() + Math.min(t, 3e5));
        }
        return s;
      };
    }
    function Ye(e) {
      const t = (0, be.KR)(e);
      return {
        debug: (e, r) => t.debug(e, r),
        info: (e, r) => t.info(e, r),
        warn: (e, r) => t.warn(e, r),
        error: (e, r, n) => t.error(e, r instanceof Error ? r : void 0, n)
      };
    }
    function Ze(e) {
      return {
        logger: Ye(e.identifier),
        metadata: {
          identifier: e.identifier,
          source: "mcp-oauth",
          oauthFlow: !0,
          commandsVersion: e.commandsVersion ?? "v2",
          transportType: e.transportType ?? "oauth",
          ...(e.serverUrl ? {
            serverUrl: (0, Le.q2)(e.serverUrl, {
              includePath: !1
            })
          } : {}),
          ...(void 0 !== e.clientSurface ? {
            clientSurface: e.clientSurface
          } : {}),
          ...(void 0 !== e.processRegistryKey ? {
            processRegistryKey: e.processRegistryKey
          } : {}),
          ...(void 0 !== e.resolvedConfigHash ? {
            resolvedConfigHash: e.resolvedConfigHash
          } : {}),
          ...e.extraMetadata
        }
      };
    }
    function Ge(e) {
      const t = Ze(e);
      return (0, ze.jI)({
        fetch: He(e.identifier, e.baseFetch),
        logger: t.logger,
        metadata: t.metadata,
        logSuccessfulExchanges: !1
      });
    }
    function Xe(e) {
      return Ze({
        identifier: e.identifier,
        serverUrl: e.serverUrl,
        transportType: e.transportType,
        commandsVersion: e.commandsVersion,
        clientSurface: e.host ? e.host.isGlass() ? "glass" : "ide" : void 0,
        extraMetadata: {
          source: "cursor-mcp",
          configuredServerType: e.serverInfo?.type,
          ...e.extraMetadata
        }
      });
    }
    function Qe(e, t, r, n) {
      const s = n ?? e?.fetch ?? (globalThis.fetch ? globalThis.fetch.bind(globalThis) : void 0);
      if (void 0 === s) return;
      const o = "string" == typeof r.metadata.identifier ? r.metadata.identifier : void 0;
      if (void 0 === o) return;
      const {
        identifier: i,
        transportType: a,
        commandsVersion: c,
        clientSurface: u,
        ...l
      } = r.metadata;
      return Ge({
        identifier: o,
        baseFetch: s,
        transportType: t,
        commandsVersion: c,
        clientSurface: u,
        extraMetadata: l
      });
    }
    var et = r(4420);
    function tt(e) {
      return (0, be.KR)(e);
    }
    function rt() {
      return (0, be.KR)("mcp-core.transport-factory");
    }
    function nt(e) {
      try {
        return process.kill(e, 0), !0;
      } catch {
        return !1;
      }
    }
    function st(e) {
      const t = e.close.bind(e);
      let r;
      return e.close = async () => {
        if (r) return r;
        const n = e.pid;
        return r = (async () => {
          try {
            await t();
          } finally {
            await async function (e, t = 4500) {
              if (null === e) return;
              const r = Date.now() + t;
              for (; Date.now() < r;) {
                if (!nt(e)) return;
                await new Promise(e => setTimeout(e, 50));
              }
              if (nt(e)) {
                try {
                  process.kill(e, "SIGKILL");
                } catch {
                  return;
                }
                for (; Date.now() < r + 500;) {
                  if (!nt(e)) return;
                  await new Promise(e => setTimeout(e, 50));
                }
              }
            }(n);
          }
        })(), r;
      }, {
        waitForClose: () => r ?? Promise.resolve()
      };
    }
    function ot(e) {
      return e?.length ?? 0;
    }
    function it(e) {
      if (!e) return;
      const t = e.toLowerCase();
      return t.includes("binary") ? "binary_unavailable" : t.includes("kernel") || t.includes("exit code 2") ? "unsupported_kernel" : t.includes("windows") ? "unsupported_platform" : t.includes("preflight") ? "preflight_failed" : "unknown";
    }
    function at(e, t) {
      const r = function (e) {
          return void 0 === e ? "no_config" : !0 === e.enabled ? "sandbox_enabled" : !1 === e.enabled ? "controls_disabled" : "missing_enabled";
        }(t),
        n = void 0 !== (0, Pe.$H)(t),
        s = function (e) {
          if (void 0 !== e) return (0, f.createHash)("sha256").update((0, Te.F)(e)).digest("hex");
        }(t),
        o = ot(t?.mcpNetworkAllowlist),
        i = ot(t?.mcpNetworkDenylist),
        a = ot(t?.localAgentNetworkAllowlist),
        c = {
          event: "mcp_stdio_spawn_policy_decision",
          commandsVersion: "v2",
          sandboxed: n,
          sandboxReason: r,
          networkControlsEnabled: !0 === t?.enabled,
          mcpNetworkMode: t?.mcpNetworkMode,
          mcpNetworkAllowlistCount: o,
          mcpNetworkDenylistCount: i,
          localAgentNetworkAllowlistCount: a,
          sandboxPolicyHash: s,
          hasMcpNetworkAllowlist: o > 0,
          hasMcpNetworkDenylist: i > 0,
          hasLocalAgentNetworkAllowlist: a > 0,
          win32UserExtensionUnsandbox: !0 === t?.win32UserExtensionUnsandbox
        };
      tt(e).info(`MCP stdio spawn policy decision: sandboxed=${String(n)}, sandboxReason=${r}, networkControlsEnabled=${String(!0 === t?.enabled)}, mcpNetworkMode=${t?.mcpNetworkMode ?? "unset"}, mcpNetworkAllowlistCount=${o}, mcpNetworkDenylistCount=${i}, localAgentNetworkAllowlistCount=${a}, sandboxPolicyHash=${s ?? "none"}`, c), (0, Ee.FM)("mcp.ext.stdio_spawn_policy", 1, "increment", ["commands_version:v2", `mcp_version:${(0, Ee.XP)()}`, `sandboxed:${String(n)}`, `sandbox_reason:${r}`, `network_controls_enabled:${String(!0 === t?.enabled)}`]), !0 === t?.win32UserExtensionUnsandbox && (0, Ee.FM)("mcp.ext.win32_user_extension_stdio_unsandbox", 1, "increment", ["commands_version:v2", `mcp_version:${(0, Ee.XP)()}`]);
    }
    let ct;
    function ut(e) {
      if (ct) return ct;
      let t = "unknown";
      try {
        const r = g.join(e, "product.json");
        t = JSON.parse(h.readFileSync(r, "utf8")).version || t;
      } catch (e) {
        rt().warn(`Failed to read Cursor version from product.json, using VSCode version as fallback: ${e instanceof Error ? e.message : String(e)}`);
      }
      const r = `${m.platform()} ${m.arch()}`;
      return ct = `Cursor/${t} (${r})`, ct;
    }
    const lt = e => e.startsWith("./") || e.startsWith(".\\") || "." === e,
      dt = e => e.startsWith("~") || lt(e);
    function pt(e, t) {
      const r = t;
      if (!r || 0 === r.length) return e.split(" ").some(dt) ? rt().warn("No workspace folders found, using current path for . expansion") : rt().debug("No workspace folders found; input has no expandable path segments"), e;
      const n = r[0].uri.fsPath,
        s = e => g.join(n, e.replace(/^\.(?:[\\/])?/, "")),
        o = e.split(" ");
      o[0].startsWith("~") ? o[0] = g.join(m.homedir(), o[0].slice(1)) : lt(o[0]) && (o[0] = s(o[0]));
      for (let e = 1; e < o.length; e++) o[e].startsWith("~") ? o[e] = g.join(m.homedir(), o[e].slice(1)) : lt(o[e]) && (o[e] = s(o[e]));
      return o.join(" ");
    }
    function ft(t) {
      return !0 === (0, e.TG)(t.serverUrl)?.rejectsCustomSchemeRedirects || !0 === t.restMcpProviderMetadata?.rejectsCustomSchemeRedirects;
    }
    function ht(e) {
      if (ft(e)) return !0;
      if (!1 === e.config?.enabled) return !1;
      const t = e.config?.denylist ?? [],
        r = (0, Pe.Yl)(e.serverUrl);
      return !t.some(e => (0, Pe.Yl)(e) === r);
    }
    function mt(e) {
      return Object.entries(e ?? {}).some(([e, t]) => "authorization" === e.toLowerCase() && t.trim().length > 0);
    }
    function gt(e, t, r) {
      if (!t.createHttpFetch) return;
      const n = t.createHttpFetch({
        identifier: e,
        serverUrl: r.serverUrl
      });
      if (n) return n;
      tt(e).warn("Host returned no HTTP fetch for MCP server; falling back to default fetch", {
        serverUrl: r.serverUrl
      });
    }
    function yt(e, t) {
      if (void 0 === e.cursorAuthHeaderValue || void 0 === e.cursorAuthOrigin) return t;
      const r = e.cursorAuthHeaderValue;
      return (0, Ae.u)(() => r, e.cursorAuthOrigin, t ?? globalThis.fetch.bind(globalThis));
    }
    function _t(e, t, r) {
      return e && t ? async (...n) => {
        const s = await e(...n);
        var o;
        return 401 === s.status && !t.firstError && function (e, t) {
          if (!e) return !1;
          try {
            const r = new URL(e),
              n = new URL(t);
            return r.origin === n.origin && r.pathname === n.pathname;
          } catch {
            return !1;
          }
        }("string" == typeof (o = n[0]) ? o : o.href, r) && (t.firstError = function (e) {
          const t = e.statusText.trim(),
            r = t ? ` ${t}` : "",
            n = new Error(`HTTP ${e.status}${r} from MCP server while using configured Authorization header`);
          return n.name = "StaticAuthorizationHeaderUnauthorizedError", n;
        }(s)), s;
      } : e;
    }
    function vt(e) {
      return mt(e) ? {} : void 0;
    }
    function wt(e, t, r, n, s, o = !1) {
      const i = t?.firstError;
      if (i && !r.hadAuthRequiredEvent) return tt(e).error("OAuth fallback failed after MCP server returned 401 for configured Authorization header; surfacing original 401", n instanceof Error ? n : void 0, {
        transportType: s,
        fallback: o,
        oauthFallbackError: n instanceof Error ? n.message : String(n)
      }), {
        connectResult: {
          ok: !1,
          error: i.message,
          isRetryable: !1
        }
      };
    }
    async function bt(e) {
      const {
        identifier: t,
        authProvider: r,
        staticClientInfo: n,
        transportServerUrl: s
      } = e;
      if (!r) return !1;
      if (!n && !ke(s)) return !1;
      try {
        if (await r.tokens()) return !1;
      } catch (r) {
        return tt(t).warn(`Failed to read OAuth tokens after connect; skipping connect-phase auth for static-client server: ${r instanceof Error ? r.message : String(r)}`, {
          transportType: e.transportType
        }), !1;
      }
      try {
        const n = r.getOAuthHttpFetch?.();
        return "REDIRECT" === (await (0, y.j2)(r, {
          serverUrl: s,
          ...(n ? {
            fetchFn: n
          } : {})
        })) && (tt(t).info("Server connected without stored tokens; interactive OAuth required", {
          transportType: e.transportType
        }), !0);
      } catch (r) {
        return tt(t).warn(`Connect-phase OAuth for static-client server failed; keeping unauthenticated connection: ${r instanceof Error ? r.message : String(r)}`, {
          transportType: e.transportType
        }), !1;
      }
    }
    async function St(e, t, r, n, s) {
      let o = !1;
      try {
        const t = await e.tokens();
        o = Boolean(t?.refresh_token);
      } catch (e) {
        rt().warn(`Failed to snapshot OAuth tokens while building needsAuth result: ${e instanceof Error ? e.message : String(e)}`);
      }
      const i = t.authorizationUrl ?? r,
        a = e.getOAuthRefreshDiagnosticsForLog?.();
      return {
        ok: !1,
        needsAuth: !0,
        authorizationUrl: i,
        transport: n,
        refreshTokenPresent: o,
        hadAuthRequiredEvent: t.hadAuthRequiredEvent,
        needsAuthReason: s,
        oauthRefreshDiagnostics: a
      };
    }