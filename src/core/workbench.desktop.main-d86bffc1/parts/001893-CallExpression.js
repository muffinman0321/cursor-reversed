I(), Sc(), A_(), Fo(), STt(), Ct(), Yfe(), t_(), bu(), gn(), Lr(), we(), Ui(), Qt(), wi(), Sn(), yZ(), Wi(), F3(), tr(), Xa(), tc(), Na(), sd(), qp(), pr(), Xn(), Vn(), ul(), di(), g9(), uz(), FKt(), rl(), DA(), tj(), TTt(), $Z(), OR(), I1(), wo(), O0(), Ks(), fUh(), Tu(), j9n(), ea(), KG(), XUh(), Zbe(), Tp(), Np(), f2_(), X4h(), xNo(), YD(), Snr(), T2_(), r8h(), em(), S1t(), r6n(), b$e(), E2_(), x2_(), NA(), M2_(), p8h(), Pgo(), ti(), W2(), dsr(), ITt(), rEe(), mc(), M8(), f4n(), NA(), VNo = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), qNo = e => {
        throw TypeError(e);
      }, gT = (e, t) => (n, i) => t(n, i, e), HKt = (e, t, n) => {
        if (t != null) {
          typeof t != "object" && typeof t != "function" && qNo("Object expected");
          var i, r;
          n && (i = t[VNo("asyncDispose")]), i === void 0 && (i = t[VNo("dispose")], n && (r = i)), typeof i != "function" && qNo("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), e.push([n, i, t]);
        } else n && e.push([n]);
        return t;
      }, WKt = (e, t, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
            return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
          },
          r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = e.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
            } catch (c) {
              r(c);
            }
            if (n) throw t;
          };
        return s();
      }, A8h = {
        identifier: Ivt.identifier,
        name: "Origin",
        type: "streamableHttp",
        url: Ivt.serverUrl
      }, zNo = "cursor-origin-readonly", KNo = class {
        constructor(e) {
          this.timer = e.timer, this.serverIncarnationId = e.serverIncarnationId, this.baselineSnapshotGeneration = e.baselineSnapshotGeneration, this.attempt = e.attempt, this.startedAtMs = e.startedAtMs, this.reason = e.reason;
        }
        dispose() {
          this.timer.dispose();
        }
      }, _4n = !1, cl = _4n ? console.info : () => {}, VZ = _4n ? console.warn : () => {}, TS = _4n ? console.error : () => {}, R8h = _4n ? (e, t) => {
        cl("[MCPService] Debug: Clearing known server IDs"), e.remove(t, 0);
      } : () => {}, YNo = 6e4, XNo = 3e4, vsr = 1e4, _sr = {
        metadataTimeoutMs: vsr,
        lifecycleTimeoutMs: vsr,
        recoveryPerRetryTimeoutMs: vsr
      }, ZNo = "Cursor MCP extension host restarted; reconnecting", bsr = "mcp.refreshSnapshot", QNo = 4, JNo = "mcp.sharedOAuthFanoutEvent.", e2o = 2e3, M8h = 5 * 6e4, t2o = Symbol("MCP_METADATA_ABORT_ERROR"), n2o = class extends (x8h = Error, I8h = t2o, x8h) {
        constructor(e) {
          super(e), this[I8h] = !0, this.isMcpMetadataAbortError = !0, this.name = "McpMetadataAbortError";
        }
      }, D8h = class extends n2o {
        constructor(e, t) {
          super(`MCP IPC timeout: ${e} exceeded ${t}ms`), this.name = "McpIpcTimeoutError";
        }
      }, i2o = class {
        constructor(e, t, n, i, r, s) {
          this.everythingProviderService = e, this.metricsService = t, this.connectionType = n, this.serverId = i, this.getTimeouts = r, this.serverName = s;
        }
        async getProvider() {
          return await this.everythingProviderService.waitForCommandEverythingProvider(YNo, HI.CreateClient);
        }
        async _timedRunCommand(e, t) {
          var n = [];
          try {
            const s = HKt(n, qv(Vh().withName(`mcp.runCommand.${e}`)));
            return s.span.setAttribute("mcp.ipc.connection_type", this.connectionType), await UNo(s.span, e, this.metricsService, async () => {
              const o = await this.getProvider();
              if (!o) throw new Error("No provider found");
              const a = this.getTimeoutMsForAction(e);
              if (a === void 0) return await o.runCommand(e, t);
              const c = new AbortController();
              return await xTt(async () => await o.runCommand(e, t, c.signal), a, `mcp.runCommand.${e}`, c);
            });
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            WKt(n, i, r);
          }
        }
        getTimeoutMsForAction(e) {
          const t = this.getTimeouts();
          switch (e) {
            case HI.ListOfferings:
            case HI.ListToolsRaw:
            case HI.GetInstructions:
              return t.metadataTimeoutMs;
            case HI.CreateClient:
            case HI.DeleteClient:
            case HI.ReloadClient:
              return t.lifecycleTimeoutMs;
            default:
              return;
          }
        }
        async callTool(e, t, n) {
          var i = [];
          try {
            const {
              abortSignal: o
            } = n;
            o?.throwIfAborted();
            const a = HKt(i, qv(Vh().withName(`mcp.runCommand.${HI.CallTool}`)));
            return a.span.setAttribute("mcp.ipc.connection_type", this.connectionType), a.span.setAttribute("mcp.tool_name", e), await UNo(a.span, HI.CallTool, this.metricsService, async () => {
              const c = await this.getProvider();
              if (!c) throw new Error("No provider found");
              const l = c.runCommand(HI.CallTool, {
                name: e,
                args: t,
                identifier: this.serverId,
                toolCallId: n.toolCallId,
                composerId: n.composerId,
                useLeaseElicitation: n.useLeaseElicitation
              });
              let u;
              return o ? u = await Promise.race([l, new Promise((h, p) => {
                o.addEventListener("abort", () => {
                  p(new Error("Tool call was cancelled"));
                });
              })]) : u = await l, u?.result;
            });
          } catch (o) {
            var r = o,
              s = !0;
          } finally {
            WKt(i, r, s);
          }
        }
        async getPrompt(e, t) {
          return (await this._timedRunCommand(HI.GetPrompt, {
            identifier: this.serverId,
            name: e,
            args: t
          }))?.result;
        }
        async readResource(e) {
          return (await this._timedRunCommand(HI.ReadResource, {
            identifier: this.serverId,
            uri: e
          }))?.result;
        }
        async listOfferings() {
          return this._timedRunCommand(HI.ListOfferings, {
            identifier: this.serverId
          });
        }
        async listToolsRaw() {
          return (await this._timedRunCommand(HI.ListToolsRaw, {
            identifier: this.serverId
          }))?.tools ?? [];
        }
        async createClient(e) {
          return this._timedRunCommand(HI.CreateClient, {
            identifier: this.serverId,
            serverInfo: e,
            serverName: this.serverName
          });
        }
        async deleteClient(e) {
          await this._timedRunCommand(HI.DeleteClient, {
            identifier: this.serverId,
            reason: e
          });
        }
        async reloadClient(e, t) {
          return this._timedRunCommand(HI.ReloadClient, {
            identifier: this.serverId,
            serverInfo: e,
            serverName: this.serverName,
            armLoopback: t === "authenticate"
          });
        }
        async logoutServer() {
          await this._timedRunCommand(HI.LogoutServer, {
            identifier: this.serverId
          });
        }
        async clearAllTokens() {
          await this._timedRunCommand(HI.ClearAllTokens, {});
        }
      }, P8h = class {
        constructor(e, t, n) {
          this.mcpProviderService = e, this.serverId = t, this.getTimeouts = n;
          const i = this.mcpProviderService.getMcpProvider(this.serverId);
          if (!i) throw new Error(`MCP provider with id '${this.serverId}' not found`);
          this.provider = i;
        }
        async callTool(e, t, n) {
          const {
            abortSignal: i
          } = n;
          if (i?.throwIfAborted(), !this.provider) throw new Error(`MCP provider with id '${this.serverId}' not found`);
          const r = this.provider.callTool(e, t, {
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
        async getPrompt(e, t) {}
        async readResource(e) {}
        async listOfferings() {
          if (!this.provider) throw new Error(`MCP provider with id '${this.serverId}' not found`);
          const e = this.getTimeouts().metadataTimeoutMs;
          return xTt(() => this.provider.listOfferings(), e, "mcpProviderServiceClient.listOfferings");
        }
        async listToolsRaw() {
          const e = await this.listOfferings();
          return e?.tools ? e.tools.map(t => ({
            name: t.name,
            description: t.description || void 0,
            inputSchema: t.parameters ? JSON.parse(t.parameters) : void 0
          })) : [];
        }
        async createClient(e) {}
        async deleteClient(e) {}
        async reloadClient(e) {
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
      }, ysr = 3, GKt = "Server is blocked by team admin", jKt = "Server is not on the team network allowlist", VKt = {
        server_placed: Cnr,
        placement_unknown: V9n
      }, L8h = new Set([GKt, jKt, ...Object.values(VKt)]), N8h = "mcp.hosted_placement.row_transition", r2o = "mcp_access_network_allowlist", ATt = "mcp_settings_overhaul", O8h = new Set(["all", "off", "custom"]), b4n = class {
        constructor(e) {
          this.consecutiveFailures = 0, this.client = e.client, this.serverId = e.serverId, this.shouldAttemptRecoveryConservative = e.shouldAttemptRecoveryConservative, this.shouldAttemptRecoveryForToolCall = e.shouldAttemptRecoveryForToolCall, this.getTimeouts = e.getTimeouts, this.recreateClient = e.recreateClient, this.reloadClientAfterFailedRecreate = e.reloadClientAfterFailedRecreate, this.onRecoverySuccess = e.onRecoverySuccess, this.onRecoveryFailure = e.onRecoveryFailure;
        }
        getUnderlyingClient() {
          return this.client;
        }
        isRecoverableEnvironmentError(e) {
          const t = e instanceof Error ? e.message : String(e);
          return t.includes("No server info found") || t.includes("No adapter found") || t.includes("No provider found");
        }
        recordRecoveryFailure() {
          this.consecutiveFailures++, this.consecutiveFailures >= ysr && this.onRecoveryFailure();
        }
        async withRecovery(e, t) {
          try {
            const n = await e();
            return this.consecutiveFailures = 0, n;
          } catch (n) {
            const i = t ? this.shouldAttemptRecoveryForToolCall() : this.shouldAttemptRecoveryConservative();
            if (this.isRecoverableEnvironmentError(n) && i) {
              if (this.consecutiveFailures >= ysr) throw cl(`[MCPService] Server ${this.serverId} has failed recovery ${this.consecutiveFailures} times, backing off`), this.onRecoveryFailure(), n;
              cl(`[MCPService] Server ${this.serverId} missing but was previously working, attempting recovery (attempt ${this.consecutiveFailures + 1}/${ysr})`);
              let r;
              const s = this.getTimeouts().recoveryPerRetryTimeoutMs;
              try {
                r = await xTt(() => this.recreateClient(), s, `mcp.recovery.recreateClient.${this.serverId}`);
              } catch (a) {
                throw this.recordRecoveryFailure(), a;
              }
              const o = this.reloadClientAfterFailedRecreate;
              if (!r && o) try {
                const a = await xTt(() => o(), s, `mcp.recovery.reloadClient.${this.serverId}`);
                r = nO_(a);
              } catch (a) {
                throw this.recordRecoveryFailure(), a;
              }
              if (r) return cl(`[MCPService] Recovery successful for ${this.serverId}, retrying operation`), this.consecutiveFailures = 0, this.onRecoverySuccess(), await e();
              this.recordRecoveryFailure();
            }
            throw n;
          }
        }
        async callTool(e, t, n) {
          return this.withRecovery(() => this.client.callTool(e, t, n), !0);
        }
        async getPrompt(e, t) {
          return this.withRecovery(() => this.client.getPrompt(e, t), !1);
        }
        async readResource(e) {
          return this.withRecovery(() => this.client.readResource(e), !1);
        }
        async listOfferings() {
          return this.withRecovery(() => this.client.listOfferings(), !1);
        }
        async listToolsRaw() {
          return this.withRecovery(() => this.client.listToolsRaw(), !1);
        }
        async createClient(e) {
          return this.client.createClient(e);
        }
        async ensureConnected(e, t) {
          return gsr(this.client) ? this.client.ensureConnected(e, t) : this.client.createClient(e);
        }
        async probeServer(e) {
          gsr(this.client) && this.client.probeServer && (await this.client.probeServer(e));
        }
        async deleteClient(e) {
          return this.client.deleteClient(e);
        }
        async reloadClient(e, t) {
          return this.withRecovery(() => this.client.reloadClient(e, t), !1);
        }
        async logoutServer() {
          return this.client.logoutServer();
        }
        async clearAllTokens() {
          return this.client.clearAllTokens();
        }
      }, F8h = new Map(), B8h = $t({})