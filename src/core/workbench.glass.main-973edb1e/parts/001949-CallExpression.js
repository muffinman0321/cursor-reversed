E(), _a(), mp(), za(), gYt(), qt(), VAe(), yy(), sp(), Xn(), fo(), Ve(), Rr(), Sn(), ds(), ur(), Kae(), fs(), hW(), Gs(), au(), Gu(), Ja(), wu(), Hm(), To(), Xi(), er(), zp(), wr(), x$(), ple(), sTe(), Hl(), ME(), wle(), bYt(), _le(), AM(), Jy(), Rs(), Lk(), bs(), wyl(), sh(), AAi(), Ss(), EJ(), S6f(), jCe(), rp(), Ef(), Da0(), wOf(), Pyl(), TP(), nus(), Ha0(), A6f(), jm(), sKt(), $Ai(), Yze(), Wa0(), qa0(), I2(), Ka0(), B6f(), UZa(), _i(), yR(), hps(), aIt(), WPe(), id(), yX(), p2i(), I2(), Kyl = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), Yyl = t => {
        throw TypeError(t);
      }, LA = (t, e) => (n, i) => e(n, i, t), q2n = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && Yyl("Object expected");
          var i, r;
          n && (i = e[Kyl("asyncDispose")]), i === void 0 && (i = e[Kyl("dispose")], n && (r = i)), typeof i != "function" && Yyl("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, z2n = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      }, e5f = {
        identifier: P9t.identifier,
        name: "Origin",
        type: "streamableHttp",
        url: P9t.serverUrl
      }, Xyl = "cursor-origin-readonly", Qyl = class {
        constructor(t) {
          this.timer = t.timer, this.serverIncarnationId = t.serverIncarnationId, this.baselineSnapshotGeneration = t.baselineSnapshotGeneration, this.attempt = t.attempt, this.startedAtMs = t.startedAtMs, this.reason = t.reason;
        }
        dispose() {
          this.timer.dispose();
        }
      }, f2i = !1, vu = f2i ? console.info : () => {}, Cle = f2i ? console.warn : () => {}, tw = f2i ? console.error : () => {}, t5f = f2i ? (t, e) => {
        vu("[MCPService] Debug: Clearing known server IDs"), t.remove(e, 0);
      } : () => {}, Zyl = 6e4, Jyl = 3e4, _ps = 1e4, bps = {
        metadataTimeoutMs: _ps,
        lifecycleTimeoutMs: _ps,
        recoveryPerRetryTimeoutMs: _ps
      }, e1l = "Cursor MCP extension host restarted; reconnecting", yps = "mcp.refreshSnapshot", t1l = 4, n1l = "mcp.sharedOAuthFanoutEvent.", i1l = 2e3, n5f = 5 * 6e4, r1l = Symbol("MCP_METADATA_ABORT_ERROR"), s1l = class extends (J6f = Error, Z6f = r1l, J6f) {
        constructor(t) {
          super(t), this[Z6f] = !0, this.isMcpMetadataAbortError = !0, this.name = "McpMetadataAbortError";
        }
      }, i5f = class extends s1l {
        constructor(t, e) {
          super(`MCP IPC timeout: ${t} exceeded ${e}ms`), this.name = "McpIpcTimeoutError";
        }
      }, o1l = class {
        constructor(t, e, n, i, r, s) {
          this.everythingProviderService = t, this.metricsService = e, this.connectionType = n, this.serverId = i, this.getTimeouts = r, this.serverName = s;
        }
        async getProvider() {
          return await this.everythingProviderService.waitForCommandEverythingProvider(Zyl, CP.CreateClient);
        }
        async _timedRunCommand(t, e) {
          var n = [];
          try {
            const s = q2n(n, Oy(Yp().withName(`mcp.runCommand.${t}`)));
            return s.span.setAttribute("mcp.ipc.connection_type", this.connectionType), await Hyl(s.span, t, this.metricsService, async () => {
              const o = await this.getProvider();
              if (!o) throw new Error("No provider found");
              const a = this.getTimeoutMsForAction(t);
              if (a === void 0) return await o.runCommand(t, e);
              const l = new AbortController();
              return await SYt(async () => await o.runCommand(t, e, l.signal), a, `mcp.runCommand.${t}`, l);
            });
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            z2n(n, i, r);
          }
        }
        getTimeoutMsForAction(t) {
          const e = this.getTimeouts();
          switch (t) {
            case CP.ListOfferings:
            case CP.ListToolsRaw:
            case CP.GetInstructions:
              return e.metadataTimeoutMs;
            case CP.CreateClient:
            case CP.DeleteClient:
            case CP.ReloadClient:
              return e.lifecycleTimeoutMs;
            default:
              return;
          }
        }
        async callTool(t, e, n) {
          var i = [];
          try {
            const {
              abortSignal: o
            } = n;
            o?.throwIfAborted();
            const a = q2n(i, Oy(Yp().withName(`mcp.runCommand.${CP.CallTool}`)));
            return a.span.setAttribute("mcp.ipc.connection_type", this.connectionType), a.span.setAttribute("mcp.tool_name", t), await Hyl(a.span, CP.CallTool, this.metricsService, async () => {
              const l = await this.getProvider();
              if (!l) throw new Error("No provider found");
              const c = l.runCommand(CP.CallTool, {
                name: t,
                args: e,
                identifier: this.serverId,
                toolCallId: n.toolCallId,
                composerId: n.composerId,
                useLeaseElicitation: n.useLeaseElicitation
              });
              let u;
              return o ? u = await Promise.race([c, new Promise((d, h) => {
                o.addEventListener("abort", () => {
                  h(new Error("Tool call was cancelled"));
                });
              })]) : u = await c, u?.result;
            });
          } catch (o) {
            var r = o,
              s = !0;
          } finally {
            z2n(i, r, s);
          }
        }
        async getPrompt(t, e) {
          return (await this._timedRunCommand(CP.GetPrompt, {
            identifier: this.serverId,
            name: t,
            args: e
          }))?.result;
        }
        async readResource(t) {
          return (await this._timedRunCommand(CP.ReadResource, {
            identifier: this.serverId,
            uri: t
          }))?.result;
        }
        async listOfferings() {
          return this._timedRunCommand(CP.ListOfferings, {
            identifier: this.serverId
          });
        }
        async listToolsRaw() {
          return (await this._timedRunCommand(CP.ListToolsRaw, {
            identifier: this.serverId
          }))?.tools ?? [];
        }
        async createClient(t) {
          return this._timedRunCommand(CP.CreateClient, {
            identifier: this.serverId,
            serverInfo: t,
            serverName: this.serverName
          });
        }
        async deleteClient(t) {
          await this._timedRunCommand(CP.DeleteClient, {
            identifier: this.serverId,
            reason: t
          });
        }
        async reloadClient(t, e) {
          return this._timedRunCommand(CP.ReloadClient, {
            identifier: this.serverId,
            serverInfo: t,
            serverName: this.serverName,
            armLoopback: e === "authenticate"
          });
        }
        async logoutServer() {
          await this._timedRunCommand(CP.LogoutServer, {
            identifier: this.serverId
          });
        }
        async clearAllTokens() {
          await this._timedRunCommand(CP.ClearAllTokens, {});
        }
      }, r5f = class {
        constructor(t, e, n) {
          this.mcpProviderService = t, this.serverId = e, this.getTimeouts = n;
          const i = this.mcpProviderService.getMcpProvider(this.serverId);
          if (!i) throw new Error(`MCP provider with id '${this.serverId}' not found`);
          this.provider = i;
        }
        async callTool(t, e, n) {
          const {
            abortSignal: i
          } = n;
          if (i?.throwIfAborted(), !this.provider) throw new Error(`MCP provider with id '${this.serverId}' not found`);
          const r = this.provider.callTool(t, e, {
            toolCallId: n.toolCallId,
            conversationId: n.conversationId,
            composerId: n.composerId
          });
          return i ? Promise.race([r, new Promise((s, o) => {
            i.addEventListener("abort", () => {
              o(new Error("Tool call was cancelled"));
            });
          })]) : r;
        }
        async getPrompt(t, e) {}
        async readResource(t) {}
        async listOfferings() {
          if (!this.provider) throw new Error(`MCP provider with id '${this.serverId}' not found`);
          const t = this.getTimeouts().metadataTimeoutMs;
          return SYt(() => this.provider.listOfferings(), t, "mcpProviderServiceClient.listOfferings");
        }
        async listToolsRaw() {
          const t = await this.listOfferings();
          return t?.tools ? t.tools.map(e => ({
            name: e.name,
            description: e.description || void 0,
            inputSchema: e.parameters ? JSON.parse(e.parameters) : void 0
          })) : [];
        }
        async createClient(t) {}
        async deleteClient(t) {}
        async reloadClient(t) {
          return {
            success: !0,
            connected: !0,
            statusType: "connected"
          };
        }
        async logoutServer() {}
        async clearAllTokens() {}
        getInstructions() {
          return this.provider.instructions;
        }
      }, Sps = 3, V2n = "Server is blocked by team admin", K2n = "Server is not on the team network allowlist", Y2n = {
        server_placed: sus,
        placement_unknown: RAi
      }, s5f = new Set([V2n, K2n, ...Object.values(Y2n)]), o5f = "mcp.hosted_placement.row_transition", a1l = "mcp_access_network_allowlist", kYt = "mcp_settings_overhaul", a5f = new Set(["all", "off", "custom"]), g2i = class {
        constructor(t) {
          this.consecutiveFailures = 0, this.client = t.client, this.serverId = t.serverId, this.shouldAttemptRecoveryConservative = t.shouldAttemptRecoveryConservative, this.shouldAttemptRecoveryForToolCall = t.shouldAttemptRecoveryForToolCall, this.getTimeouts = t.getTimeouts, this.recreateClient = t.recreateClient, this.reloadClientAfterFailedRecreate = t.reloadClientAfterFailedRecreate, this.onRecoverySuccess = t.onRecoverySuccess, this.onRecoveryFailure = t.onRecoveryFailure;
        }
        getUnderlyingClient() {
          return this.client;
        }
        isRecoverableEnvironmentError(t) {
          const e = t instanceof Error ? t.message : String(t);
          return e.includes("No server info found") || e.includes("No adapter found") || e.includes("No provider found");
        }
        recordRecoveryFailure() {
          this.consecutiveFailures++, this.consecutiveFailures >= Sps && this.onRecoveryFailure();
        }
        async withRecovery(t, e) {
          try {
            const n = await t();
            return this.consecutiveFailures = 0, n;
          } catch (n) {
            const i = e ? this.shouldAttemptRecoveryForToolCall() : this.shouldAttemptRecoveryConservative();
            if (this.isRecoverableEnvironmentError(n) && i) {
              if (this.consecutiveFailures >= Sps) throw vu(`[MCPService] Server ${this.serverId} has failed recovery ${this.consecutiveFailures} times, backing off`), this.onRecoveryFailure(), n;
              vu(`[MCPService] Server ${this.serverId} missing but was previously working, attempting recovery (attempt ${this.consecutiveFailures + 1}/${Sps})`);
              let r;
              const s = this.getTimeouts().recoveryPerRetryTimeoutMs;
              try {
                r = await SYt(() => this.recreateClient(), s, `mcp.recovery.recreateClient.${this.serverId}`);
              } catch (a) {
                throw this.recordRecoveryFailure(), a;
              }
              const o = this.reloadClientAfterFailedRecreate;
              if (!r && o) try {
                const a = await SYt(() => o(), s, `mcp.recovery.reloadClient.${this.serverId}`);
                r = bl0(a);
              } catch (a) {
                throw this.recordRecoveryFailure(), a;
              }
              if (r) return vu(`[MCPService] Recovery successful for ${this.serverId}, retrying operation`), this.consecutiveFailures = 0, this.onRecoverySuccess(), await t();
              this.recordRecoveryFailure();
            }
            throw n;
          }
        }
        async callTool(t, e, n) {
          return this.withRecovery(() => this.client.callTool(t, e, n), !0);
        }
        async getPrompt(t, e) {
          return this.withRecovery(() => this.client.getPrompt(t, e), !1);
        }
        async readResource(t) {
          return this.withRecovery(() => this.client.readResource(t), !1);
        }
        async listOfferings() {
          return this.withRecovery(() => this.client.listOfferings(), !1);
        }
        async listToolsRaw() {
          return this.withRecovery(() => this.client.listToolsRaw(), !1);
        }
        async createClient(t) {
          return this.client.createClient(t);
        }
        async ensureConnected(t, e) {
          return gps(this.client) ? this.client.ensureConnected(t, e) : this.client.createClient(t);
        }
        async probeServer(t) {
          gps(this.client) && this.client.probeServer && (await this.client.probeServer(t));
        }
        async deleteClient(t) {
          return this.client.deleteClient(t);
        }
        async reloadClient(t, e) {
          return this.withRecovery(() => this.client.reloadClient(t, e), !1);
        }
        async logoutServer() {
          return this.client.logoutServer();
        }
        async clearAllTokens() {
          return this.client.clearAllTokens();
        }
      }, l5f = new Map(), c5f = Yt({})