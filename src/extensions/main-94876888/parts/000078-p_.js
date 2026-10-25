function p_(e, r, n) {
      async function o(e, t) {
        t?.throwIfAborted();
        const r = l_.get(e);
        if (!r) return;
        const n = r.getConnectPromise();
        return n && (await (0, s.gOx)(n, t)), r;
      }
      d_ = n ?? new Wy(r), l_ = new u_(e, d_), r.subscriptions.push(l_), Fg(Zy.CreateClient, async (e, t) => {
        t_(e.identifier).info("[V2] Handling CreateClient action");
        const r = l_.create(e.identifier, e.serverInfo, e.serverName);
        r && (await (0, s.gOx)(r, t.abortSignal));
        const n = l_.get(e.identifier),
          o = n?.getLastStatus(),
          i = r_(n),
          a = o?.type ?? "disconnected",
          c = "error" === o?.type ? o.error : void 0;
        return t_(e.identifier).info(`CreateClient completed, connected: ${i}, statusType: ${a}${c ? `, error=${c}` : ""}`), {
          success: !0,
          connected: i,
          statusType: a,
          error: c
        };
      }), Fg(Zy.DeleteClient, async (e, t) => (t_(e.identifier).info(`[V2] Handling DeleteClient action, reason: ${e.reason ?? "unknown"}`), We(e.identifier), l_.remove(e.identifier), {
        success: !0
      })), Fg(Zy.CancelOAuthAuthorization, async (e, t) => {
        const r = function (e) {
          const t = Um.get(e);
          return !!t && (t.cancelAuthorizationFlow(), !0);
        }(e.identifier);
        return t_(e.identifier).info("[V2] Handling CancelOAuthAuthorization action", {
          cancelled: r
        }), {
          success: r
        };
      }), Fg(Zy.ReloadClient, async (e, t) => {
        var r;
        t_(e.identifier).info("[V2] Handling ReloadClient action"), e.armLoopback && (r = e.identifier, Eg.add(r));
        try {
          const r = l_.reload(e.identifier, e.serverInfo, e.serverName);
          r && (await (0, s.gOx)(r, t.abortSignal));
          const n = l_.get(e.identifier),
            o = n?.getLastStatus(),
            i = r_(n),
            a = o?.type ?? "disconnected",
            c = "error" === o?.type ? o.error : void 0;
          return t_(e.identifier).info(`ReloadClient completed, connected: ${i}, statusType: ${a}${c ? `, error=${c}` : ""}`), {
            success: !0,
            connected: i,
            statusType: a,
            error: c
          };
        } catch (t) {
          return t_(e.identifier).error(`Failed to reload client: ${t instanceof Error ? t.message : String(t)}`, t instanceof Error ? t : void 0), {
            success: !1,
            connected: !1,
            statusType: "error",
            error: t instanceof Error ? t.message : String(t)
          };
        }
      }), Fg(Zy.ListOfferings, async (e, t) => {
        t_(e.identifier).debug("[V2] Handling ListOfferings action"), t.abortSignal?.throwIfAborted();
        const r = await o(e.identifier, t.abortSignal);
        if (!r) return t_(e.identifier).info("Server not yet created, returning empty offerings"), {
          tools: [],
          prompts: [],
          resources: [],
          refreshState: "transient_degraded"
        };
        const n = n_(r);
        if ("needsUserAuth" === n?.type) return t_(e.identifier).debug("Skipping ListOfferings while server is awaiting interactive OAuth"), {
          tools: [],
          prompts: [],
          resources: [],
          refreshState: "transient_degraded"
        };
        const i = r.getAdapter();
        if (!i) return t_(e.identifier).debug("No adapter after connection, returning empty offerings"), {
          tools: [],
          prompts: [],
          resources: [],
          refreshState: "transient_degraded"
        };
        let a;
        try {
          a = await (0, s.gOx)(i.listOfferingsForUI(t.abortSignal), t.abortSignal);
        } catch (r) {
          throw (0, s.zfx)(r, t.abortSignal) && t_(e.identifier).debug("[V2] ListOfferings aborted; leaving lifecycle state unchanged"), r;
        }
        const c = function (e, t) {
            const {
                offerings: r,
                outcomes: n
              } = e,
              s = r.tools.length > 0 || r.prompts.length > 0 || r.resources.length > 0,
              o = Object.entries(n),
              i = o.some(([, e]) => "success" === e.kind),
              a = o.some(([, e]) => "failure" === e.kind),
              c = o.some(([, e]) => "aborted" === e.kind);
            if (i) return {
              hasResults: s,
              hasSuccessfulSubCall: i,
              isAuthoritative: !0,
              wasAborted: c
            };
            const u = o.flatMap(([e, r]) => "failure" === r.kind && function (e, t) {
              return "stdio" !== t && ("network" === e.reason || "timeout" === e.reason || "session_invalidated" === e.reason || 429 === e.httpStatus || 503 === e.httpStatus);
            }(r.failure, t) ? [Mh(e, r)] : []);
            return {
              hasResults: s,
              hasSuccessfulSubCall: i,
              isAuthoritative: !a && !c,
              wasAborted: c,
              degradedReason: u.length > 0 ? u.join(", ") : void 0
            };
          }(a, r.getServerInfo().type),
          u = c.wasAborted && !c.hasSuccessfulSubCall ? "aborted" : c.isAuthoritative ? "authoritative" : "transient_degraded",
          l = n_(r) ?? {
            type: "unknown"
          };
        if (c.degradedReason && r.enqueue([{
          target: "connection",
          kind: "request_degraded",
          reason: c.degradedReason
        }]), c.hasSuccessfulSubCall && "expired" !== l.type && "needsUserAuth" !== l.type) {
          const e = (0, s.yZp)({
            hasResults: c.hasResults,
            authError: void 0,
            authState: l
          });
          e.length > 0 && r.enqueue(e);
        }
        return {
          ...a.offerings,
          refreshState: u
        };
      }), Fg(Zy.ListToolsRaw, async (t, r) => {
        const n = e.getClient(t.identifier);
        if (!n) return {
          tools: []
        };
        return {
          tools: await n.getTools({
            withName: () => ({
              withName: () => ({})
            })
          }, r.abortSignal)
        };
      }), Fg(Zy.CallTool, async (e, r) => {
        const n = await o(e.identifier);
        if (!n) throw new Error("No server info found");
        if (s_(n)) return t_(e.identifier).debug("Skipping CallTool while server is awaiting interactive OAuth"), {
          result: {
            error: "MCP server requires authentication"
          }
        };
        const i = n.getAdapter();
        if (!i) throw new Error("No adapter found after connection");
        let a, c;
        e.toolCallId && e.useLeaseElicitation && (a = {
          async elicit(r) {
            t_(e.identifier).info(`Calling mcp.leaseElicitationRequest for toolCallId: ${e.toolCallId}`);
            try {
              const n = await t.commands.executeCommand("mcp.leaseElicitationRequest", {
                toolCallId: e.toolCallId,
                request: {
                  message: r.message,
                  requestedSchema: r.requestedSchema
                }
              });
              return t_(e.identifier).info(`mcp.leaseElicitationRequest returned: ${n?.action}`), n ?? {
                action: "decline"
              };
            } catch (t) {
              return t_(e.identifier).error(`Error in mcp.leaseElicitationRequest: ${t instanceof Error ? t.message : String(t)}`, t instanceof Error ? t : void 0), {
                action: "decline"
              };
            }
          }
        });
        try {
          c = await i.callToolForUI(e.name, e.args, e.toolCallId, a);
        } catch (t) {
          t_(e.identifier).warn(`callTool failed: ${t instanceof Error ? t.message : String(t)}`);
          const r = n.getAuthState(),
            o = (0, s.nwZ)({
              result: void 0,
              error: t,
              authState: r
            });
          throw o.length > 0 && n.enqueue(o), t;
        }
        const u = c?.result,
          l = null == u || "string" != typeof u.error || u.content ? void 0 : u.error;
        if (void 0 !== l) {
          const e = n.getAuthState(),
            t = (0, s.nwZ)({
              result: void 0,
              error: new Error(l),
              authState: e
            });
          t.length > 0 && n.enqueue(t);
        } else {
          const e = null != u && !0 === u.isError,
            t = n.getAuthState(),
            r = (0, s.nwZ)({
              result: null != u ? {
                content: Array.isArray(u.content) ? u.content : void 0,
                isError: e
              } : void 0,
              error: void 0,
              authState: t
            });
          r.length > 0 && n.enqueue(r);
        }
        return c;
      }), Fg(Zy.GetInstructions, async (e, t) => {
        const r = await o(e.identifier, t.abortSignal);
        if (!r) throw new Error("No server info found");
        if (s_(r)) return t_(e.identifier).debug("Skipping GetInstructions while server is awaiting interactive OAuth"), {
          instructions: void 0
        };
        const n = r.getAdapter();
        if (!n) throw new Error("No adapter found after connection");
        return n.getInstructionsForUI(t.abortSignal);
      }), Fg(Zy.GetPrompt, async (e, t) => {
        const r = await o(e.identifier, t.abortSignal);
        if (!r) throw new Error("No server info found");
        if (s_(r)) return t_(e.identifier).debug("Skipping GetPrompt while server is awaiting interactive OAuth"), {
          result: {
            error: "MCP server requires authentication"
          }
        };
        const n = r.getAdapter();
        if (!n) throw new Error("No adapter found after connection");
        return n.getPromptForUI(e.name, e.args, t.abortSignal);
      }), Fg(Zy.ReadResource, async (e, t) => {
        const r = await o(e.identifier, t.abortSignal);
        if (!r) throw new Error("No server info found");
        if (s_(r)) return t_(e.identifier).debug("Skipping ReadResource while server is awaiting interactive OAuth"), {
          result: {
            error: "MCP server requires authentication"
          }
        };
        const n = r.getAdapter();
        if (!n) throw new Error("No adapter found after connection");
        return n.readResourceForUI(e.uri, t.abortSignal);
      }), Fg(Zy.LogoutServer, async (e, t) => {
        t_(e.identifier).info("[V2] Handling LogoutServer action", {
          cause: e.cause ?? "manual_or_external",
          mode: e.mode ?? "hard",
          deleteSharedOAuthState: e.deleteSharedOAuthState ?? !0,
          notifySharedStateChange: e.notifySharedStateChange ?? !0,
          serverUrlPresent: Boolean(e.serverUrl ?? e.retention?.serverUrl),
          hasRetentionPayload: Boolean(e.retention)
        });
        try {
          const r = e.serverUrl ?? e.retention?.serverUrl ?? t.context.globalState.get(function (e) {
            return "identifier" === e.mode ? Sm({
              baseKey: nm.SERVER_URL,
              identifier: e.identifier
            }) : bm({
              baseKey: nm.SERVER_URL,
              identifier: e.identifier
            });
          }({
            identifier: e.identifier,
            mode: e.mode
          })) ?? "";
          r || t_(e.identifier).warn("No stored server URL for logout");
          const n = new qm({
            oauthContext: d_.getOAuthContext(),
            appRoot: d_.getAppRoot(),
            executeCommand: (e, ...t) => d_.executeCommand(e, ...t),
            mcpSharedOAuth: d_.mcpSharedOAuth,
            serverUrl: r,
            identifier: e.identifier,
            storageScope: "identifier" === e.mode ? "serverIdentifier" : "canonicalServerUrl",
            needsAuthCallback: () => {}
          });
          return "soft" === e.mode && e.retention && e.retention.expiresInMs > 0 ? (await n.softClear({
            expiresInMs: e.retention.expiresInMs,
            serverUrl: e.retention.serverUrl,
            clientId: e.retention.clientId,
            authHash: e.retention.authHash
          }), t_(e.identifier).info("Successfully soft-cleared OAuth tokens for temporary MCP removal")) : "identifier" === e.mode ? (await n.clearIdentifierScopedState(), t_(e.identifier).info("Successfully cleared identifier-scoped OAuth state")) : (await n.clear({
            deleteSharedOAuthState: e.deleteSharedOAuthState,
            notifySharedStateChange: e.notifySharedStateChange,
            cause: e.cause
          }), t_(e.identifier).info("Successfully cleared OAuth tokens")), t_(e.identifier).info("[V2] Removing client, reason: logout_server"), We(e.identifier), l_.remove(e.identifier), {
            success: !0
          };
        } catch (t) {
          return t_(e.identifier).error(`Failed to logout server: ${t instanceof Error ? t.message : String(t)}`, t instanceof Error ? t : void 0), {
            success: !1
          };
        }
      }), Fg(Zy.ClearAllTokens, async (e, t) => {
        p.info("[V2] ClearAllTokens can destructively clear all stored MCP OAuth state");
        const r = new Set(),
          n = new Set(),
          s = t.context.globalState.keys(),
          o = /^\[(.+?)\] mcp_server_url$/;
        for (const e of s) {
          const s = e.match(o);
          if (!s) continue;
          const {
              identifier: i,
              storageScope: a
            } = Xy(s[1]),
            c = t.context.globalState.get(e);
          if (!c) continue;
          const u = Qy({
            identifier: i,
            storageScope: a
          });
          try {
            const e = new qm({
              oauthContext: d_.getOAuthContext(),
              appRoot: d_.getAppRoot(),
              executeCommand: (e, ...t) => d_.executeCommand(e, ...t),
              mcpSharedOAuth: d_.mcpSharedOAuth,
              serverUrl: c,
              identifier: i,
              storageScope: a,
              needsAuthCallback: () => {}
            });
            await e.clear(), t_(i).info("Cleared OAuth tokens"), r.add(u), n.add(i);
          } catch (e) {
            t_(i).error("Failed to clear OAuth tokens", e);
          }
          t_(i).info("[V2] Removing client, reason: clear_all_tokens"), We(i), l_.remove(i);
        }
        const i = /^\[(.+?)\] mcp_oauth_retention$/;
        for (const e of s) {
          const t = e.match(i);
          if (!t) continue;
          const {
              identifier: s,
              storageScope: o
            } = Xy(t[1]),
            a = Qy({
              identifier: s,
              storageScope: o
            });
          if (!r.has(a)) {
            try {
              const e = new qm({
                oauthContext: d_.getOAuthContext(),
                appRoot: d_.getAppRoot(),
                executeCommand: (e, ...t) => d_.executeCommand(e, ...t),
                mcpSharedOAuth: d_.mcpSharedOAuth,
                serverUrl: "",
                identifier: s,
                storageScope: o,
                needsAuthCallback: () => {}
              });
              await e.clear(), t_(s).info("Cleared tombstoned OAuth state"), r.add(a), n.add(s);
            } catch (e) {
              t_(s).error("Failed to clear tombstoned OAuth state", e);
            }
            t_(s).info("[V2] Removing client, reason: clear_all_tokens"), We(s), l_.remove(s);
          }
        }
        return {
          success: !0,
          cleared: [...n]
        };
      });
      const i = t.commands.registerCommand("mcp.probeAllServers", () => {
          l_.probeAllConnected();
        }),
        a = t.commands.registerCommand("mcp.retryExhaustedServers", () => l_.retryExhaustedServers()),
        c = t.commands.registerCommand("mcp.onBrowserConnectivityChanged", e => {
          l_.onBrowserConnectivityChanged(e);
        }),
        u = t.commands.registerCommand("mcp.refreshSnapshot", t => {
          if (!t?.identifier) return;
          const r = l_.get(t.identifier);
          vy(t.identifier, e, r?.getLastStatus());
        }),
        l = t.commands.registerCommand("mcp.elicitationResponse", e => {
          p.debug(`[V2] Received elicitation response for request ${e.requestId}`);
          for (const [, t] of l_.children) if (t.resolveElicitation(e.requestId, e.response)) return void p.debug(`Resolved elicitation request ${e.requestId}`);
          p.debug(`No pending elicitation request found for ID: ${e.requestId}`);
        });
      r.subscriptions.push(l), r.subscriptions.push(i), r.subscriptions.push(a), r.subscriptions.push(c), r.subscriptions.push(u);
    }
    let f_,
      h_ = !1;
    function m_(e, t = 4096) {
      if (void 0 === e || e.length <= t) return e;
      const r = `\n... [truncated ${e.length} characters]`,
        n = Math.max(0, t - r.length),
        s = `\n... [truncated ${e.length - n} characters]`;
      return e.slice(0, Math.max(0, t - s.length)) + s;
    }
    function g_(e) {
      const t = e instanceof Error ? e.message : function (e) {
          if ("string" == typeof e) return e;
          try {
            const t = JSON.stringify(e);
            if (void 0 !== t) return t;
          } catch {}
          return String(e);
        }(e),
        r = new Error(m_(t) ?? "Unknown MCP command error");
      if (e instanceof Error) {
        r.name = m_(e.name, 256) ?? "Error", r.stack = m_(e.stack);
        const t = e;
        if ("string" == typeof t.code) {
          r.code = m_(t.code, 256);
        }
      }
      return r;
    }
    class y_ {
      constructor(e) {
        this.disposables = [];
        const r = {
          supportedCommands: Object.keys(Dg).filter(e => !0),
          runCommand: (t, r, n) => {
            const s = function (e) {
              return Dg[e];
            }(t);
            if (void 0 !== s) try {
              return function (e) {
                return e instanceof Promise ? e.catch(e => {
                  throw g_(e);
                }) : e;
              }(s(r, {
                context: e,
                abortSignal: n
              }));
            } catch (e) {
              throw g_(e);
            }
            return Promise.resolve(void 0);
          }
        };
        e.subscriptions.push(t.cursor.registerEverythingProvider(r));
      }
      dispose() {
        this.disposables.forEach(e => e.dispose());
      }
    }
    new Set(["EACCES", "EPERM", "ENOENT", "ENOTDIR", "EISDIR", "ELOOP", "ENAMETOOLONG"]);
    const __ = "agent.v1.";
    class v_ extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return __;
      }
    }
    class w_ extends v_ {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new w_().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new w_().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new w_().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(w_, e, t);
      }
      static $() {
        return ["NetworkPolicyLoggingConfig|1 decision_log_path 9?|2 log_format 9?"];
      }
    }
    class b_ extends v_ {
      constructor(e) {
        super(), this.deny = [], this.allow = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new b_().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new b_().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new b_().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(b_, e, t);
      }
      static $() {
        return ["NetworkPolicy|1 version 13?|2 default_action #0?|3 deny 9*|4 allow 9*|5 logging #1?", S_, w_];
      }
    }
    var S_ = zr(Fr.proto3, __, "NetworkPolicy.DefaultAction", [[0, "UNSPECIFIED"], [1, "ALLOW"], [2, "DENY"]], 1);
    class k_ extends v_ {
      constructor(e) {
        super(), this.type = E_.UNSPECIFIED, this.additionalReadwritePaths = [], this.additionalReadonlyPaths = [], this.readBoundary = x_.UNSPECIFIED, this.additionalReadPaths = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new k_().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new k_().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new k_().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(k_, e, t);
      }
      static $() {
        return ["SandboxPolicy|1 type #0|2 network_access 8?|3 additional_readwrite_paths 9*|4 additional_readonly_paths 9*|5 debug_output_dir 9?|7 disable_tmp_write 8?|8 allowlist_escalated 8?|9 enable_shared_build_cache 8?|10 network_policy #1?|11 network_policy_strict 8?|12 capture_denies 8?|13 skip_statsig_defaults 8?|14 read_boundary #2|15 additional_read_paths 9*", E_, b_, x_];
      }
    }
    var E_ = zr(Fr.proto3, __, "SandboxPolicy.Type", [[0, "UNSPECIFIED"], [1, "INSECURE_NONE"], [2, "WORKSPACE_READWRITE"], [3, "WORKSPACE_READONLY"]], 1),
      x_ = zr(Fr.proto3, __, "SandboxPolicy.ReadBoundaryMode", [[0, "UNSPECIFIED"], [1, "SYSTEM"], [2, "WORKSPACE"]], 1);
    class T_ extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class I_ extends T_ {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new I_().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new I_().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new I_().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(I_, e, t);
      }
      static $() {
        return ["Range|1 start #0|2 end #0", P_];
      }
    }
    class P_ extends T_ {
      constructor(e) {
        super(), this.line = 0, this.column = 0, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new P_().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new P_().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new P_().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(P_, e, t);
      }
      static $() {
        return ["Position|1 line 13|2 column 13"];
      }
    }
    class O_ extends T_ {
      constructor(e) {
        super(), this.filePath = "", this.sizeBytes = Fr.protoInt64.zero, this.lineCount = Fr.protoInt64.zero, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new O_().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new O_().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new O_().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(O_, e, t);
      }
      static $() {
        return ["OutputLocation|1 file_path 9|2 size_bytes 3|3 line_count 3"];
      }
    }
    class C_ extends T_ {
      constructor(e) {
        super(), this.requestId = "", this.reason = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new C_().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new C_().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new C_().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(C_, e, t);
      }
      static $() {
        return ["SmartModeApproval|1 request_id 9|2 reason 9"];
      }
    }
    class A_ extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class R_ extends A_ {
      constructor(e) {
        super(), this.hookEventName = "", this.content = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new R_().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new R_().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new R_().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(R_, e, t);
      }
      static $() {
        return ["HookAdditionalContext|1 hook_event_name 9|2 content 9"];
      }
    }
    const $_ = "agent.v1.";
    class N_ extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return $_;
      }
    }
    var M_ = zr(Fr.proto3, $_, "TimeoutBehavior", [[0, "UNSPECIFIED"], [1, "CANCEL"], [2, "BACKGROUND"]], 1),
      J_ = zr(Fr.proto3, $_, "ShellBackgroundReason", [[0, "UNSPECIFIED"], [1, "TIMEOUT"], [2, "USER_REQUEST"]], 1),
      j_ = zr(Fr.proto3, $_, "ForceBackgroundShellStatus", [[0, "UNSPECIFIED"], [1, "ACCEPTED"], [2, "NOT_FOUND"]], 1),
      D_ = zr(Fr.proto3, $_, "ShellAbortReason", [[0, "UNSPECIFIED"], [1, "USER_ABORT"], [2, "TIMEOUT"]], 1);
    class F_ extends N_ {
      constructor(e) {
        super(), this.parsingFailed = !1, this.executableCommands = [], this.hasRedirects = !1, this.hasCommandSubstitution = !1, this.redirects = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new F_().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new F_().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new F_().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(F_, e, t);
      }
      static $() {
        return ["ShellCommandParsingResult|1 parsing_failed 8|2 executable_commands #0*|3 has_redirects 8|4 has_command_substitution 8|5 all_redirects_are_dev_null 8?|6 redirects #1*", U_, B_];
      }
    }
    class q_ extends N_ {
      constructor(e) {
        super(), this.type = "", this.value = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new q_().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new q_().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new q_().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(q_, e, t);
      }
      static $() {
        return ["ShellCommandParsingResult.ExecutableCommandArg|1 type 9|2 value 9"];
      }
    }
    class U_ extends N_ {
      constructor(e) {
        super(), this.name = "", this.args = [], this.fullText = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new U_().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new U_().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new U_().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(U_, e, t);
      }
      static $() {
        return ["ShellCommandParsingResult.ExecutableCommand|1 name 9|2 args #0*|3 full_text 9", q_];
      }
    }
    class B_ extends N_ {
      constructor(e) {
        super(), this.operator = "", this.destinationFds = [], this.targetNodeType = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new B_().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new B_().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new B_().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(B_, e, t);
      }
      static $() {
        return ["ShellCommandParsingResult.Redirect|1 operator 9|2 destination_fds 13*|3 target_node_type 9|4 target_text 9?"];
      }
    }
    class z_ extends N_ {
      constructor(e) {
        super(), this.commands = [], this.suggestedSandboxMode = L_.UNSPECIFIED, this.classificationFailed = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new z_().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new z_().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new z_().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(z_, e, t);
      }
      static $() {
        return ["CommandClassifierResult|1 commands #0*|2 suggested_sandbox_mode #1|3 classification_failed 8", V_, L_];
      }
    }
    var L_ = zr(Fr.proto3, $_, "CommandClassifierResult.SuggestedSandboxMode", [[0, "UNSPECIFIED"], [1, "SANDBOX"], [2, "NO_SANDBOX"], [3, "UNDETERMINED"]], 1);
    class V_ extends N_ {
      constructor(e) {
        super(), this.name = "", this.arguments = [], this.subcommandTokens = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new V_().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new V_().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new V_().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(V_, e, t);
      }
      static $() {
        return ["CommandClassifierResult.ClassifiedCommand|1 name 9|2 arguments 9*|3 suggested_allowlist_entry 9?|4 subcommand_tokens 9*"];
      }
    }
    class K_ extends N_ {
      constructor(e) {
        super(), this.pattern = "", this.reason = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new K_().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new K_().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new K_().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(K_, e, t);
      }
      static $() {
        return ["ShellOutputNotificationConfig|1 pattern 9|2 reason 9|3 debounce 1?|4 notification_limit 5?"];
      }
    }
    class W_ extends N_ {
      constructor(e) {
        super(), this.toolCallId = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new W_().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new W_().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new W_().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(W_, e, t);
      }
      static $() {
        return ["ForceBackgroundShellArgs|1 tool_call_id 9"];
      }
    }
    class H_ extends N_ {
      constructor(e) {
        super(), this.status = j_.UNSPECIFIED, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new H_().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new H_().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new H_().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(H_, e, t);
      }
      static $() {
        return ["ForceBackgroundShellResult|1 status #0|2 shell_result #1?", j_, X_];
      }
    }
    class Y_ extends N_ {
      constructor(e) {
        super(), this.kind = Z_.UNSPECIFIED, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Y_().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Y_().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Y_().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Y_, e, t);
      }
      static $() {
        return ["ShellHookApprovalRequirement|1 kind #0|2 reason 9?", Z_];
      }
    }
    var Z_ = zr(Fr.proto3, $_, "ShellHookApprovalRequirement.Kind", [[0, "UNSPECIFIED"], [1, "FORCE_PROMPT"]], 1);
    class G_ extends N_ {
      constructor(e) {
        super(), this.command = "", this.workingDirectory = "", this.timeout = 0, this.toolCallId = "", this.simpleCommands = [], this.hasInputRedirect = !1, this.hasOutputRedirect = !1, this.isBackground = !1, this.skipApproval = !1, this.timeoutBehavior = M_.UNSPECIFIED, this.closeStdin = !1, this.adminCommandDenylist = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new G_().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new G_().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new G_().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(G_, e, t);
      }
      static $() {
        return ["ShellArgs|1 command 9|2 working_directory 9|3 timeout 5|4 tool_call_id 9|5 simple_commands 9*|6 has_input_redirect 8|7 has_output_redirect 8|8 parsing_result #0|9 requested_sandbox_policy #1?|10 file_output_threshold_bytes 4?|11 is_background 8|12 skip_approval 8|13 timeout_behavior #2|14 hard_timeout 5?|15 description 9?|16 classifier_result #3?|17 close_stdin 8|18 output_notification #4?|19 smart_mode_approval #5?|20 hook_approval_requirement #6?|21 conversation_id 9?|22 admin_command_denylist 9*|23 request_id 9?|24 secret_scope_id 9?", F_, k_, M_, z_, K_, C_, Y_];
      }
    }
    class X_ extends N_ {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new X_().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new X_().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new X_().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(X_, e, t);
      }
      static $() {
        return ["ShellResult|1 success #0 result|2 failure #1 result|3 timeout #2 result|4 rejected #3 result|5 spawn_error #4 result|7 permission_denied #5 result|101 sandbox_policy #6?|102 is_background 8?|103 terminals_folder 9?|104 pid 13?", uv, lv, dv, pv, hv, fv, k_];
      }
    }
    class Q_ extends N_ {
      constructor(e) {
        super(), this.kind = ev.UNSPECIFIED, this.memoryLimitBytes = Fr.protoInt64.zero, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Q_().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Q_().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Q_().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Q_, e, t);
      }
      static $() {
        return ["ShellOomKill|1 kind #0|2 memory_limit_bytes 4", ev];
      }
    }
    var ev = zr(Fr.proto3, $_, "ShellOomKill.Kind", [[0, "UNSPECIFIED"], [1, "COMMAND_KILLED"], [2, "COMMAND_FAILED"], [3, "UNCONFIRMED"]], 1);
    class tv extends N_ {
      constructor(e) {
        super(), this.data = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new tv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new tv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new tv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(tv, e, t);
      }
      static $() {
        return ["ShellStreamStdout|1 data 9"];
      }
    }
    class rv extends N_ {
      constructor(e) {
        super(), this.data = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new rv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new rv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new rv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(rv, e, t);
      }
      static $() {
        return ["ShellStreamStderr|1 data 9"];
      }
    }
    class nv extends N_ {
      constructor(e) {
        super(), this.code = 0, this.cwd = "", this.aborted = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new nv().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new nv().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new nv().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(nv, e, t);
      }
      static $() {
        return ["ShellStreamExit|1 code 13|2 cwd 9|3 output_location #0?|4 aborted 8|5 abort_reason #1?|6 local_execution_time_ms 5?|7 oom_kill #2?", O_, D_, Q_];
      }
    }