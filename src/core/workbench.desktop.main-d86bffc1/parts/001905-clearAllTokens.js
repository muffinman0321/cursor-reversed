async clearAllTokens() {
          cl("[MCPService] Clearing all OAuth tokens for MCP servers"), this._logOAuth("info", "[MCPService] Clearing OAuth state for all MCP servers (cause=clear_all_tokens)", void 0, {
            cause: "clear_all_tokens"
          });
          try {
            const e = await this.runMcpCommandWithTimeout(HI.ClearAllTokens, {}, this._getMcpIpcTimeouts().lifecycleTimeoutMs);
            if (!e?.success) {
              this.recordOAuthStateClearMetric("clear_all_tokens", "error", {
                errorName: "clear_all_tokens_command_failed"
              }), this._logOAuth("warn", "[MCPService] ClearAllTokens command did not clear OAuth state", void 0, {
                cause: "clear_all_tokens"
              });
              return;
            }
            const t = e.cleared?.length ?? 0;
            this.recordOAuthStateClearMetric("clear_all_tokens", "success", {
              value: t
            }), this._logOAuth("info", `[MCPService] Cleared OAuth state for ${t} server(s) (cause=clear_all_tokens)`, void 0, {
              cause: "clear_all_tokens",
              clearedCount: t
            }), cl("[MCPService] Successfully cleared all OAuth tokens");
          } catch (e) {
            const t = this.getMetricSafeErrorName(e);
            this.recordOAuthStateClearMetric("clear_all_tokens", "error", {
              errorName: t
            }), this._logOAuth("error", `[MCPService] Error clearing all OAuth tokens (cause=clear_all_tokens, error=${t})`, e instanceof Error ? e : void 0, {
              cause: "clear_all_tokens",
              errorName: t
            }), TS("[MCPService] Error clearing all tokens:", e);
          }
        }
        computeServerConfigHash(e) {
          const t = ["command", "args", "env", "envFile", "url", "headers", "auth"],
            n = {};
          for (const r of t) r in e && (n[r] = e[r]);
          const i = JSON.stringify(n);
          return vC(i).toString(16).substring(0, 16);
        }
        computeApprovalKey(e) {
          const t = this.computeServerConfigHash(e);
          return `${e.identifier}:${t}`;
        }
        async loadEnvFile(e, t) {
          try {
            cl(`[MCPService] Loading envFile: ${e}`), cl(`[MCPService] Workspace folder: ${t?.uri.toString() || "none"}`);
            const n = fye.parse({
                envFile: e
              }),
              r = (await this.configurationResolverService.resolveAsync(t, n)).envFile;
            if (!r) return {};
            let s;
            if (r.startsWith("/") || r.match(/^[a-zA-Z]:/)) s = Ae.file(r);else {
              let u = t?.uri;
              if (!u) {
                const p = this.composerDataService.selectedComposer?.gitWorktree?.worktreePath;
                p ? u = Ae.file(p) : u = this.contextService.getWorkspace().folders[0]?.uri;
              }
              if (!u) return VZ(`[MCPService] No workspace folder available to resolve relative envFile path: ${r}`), {};
              s = Ae.joinPath(u, r);
            }
            const a = (await this.fileService.readFile(s)).value.toString(),
              c = {},
              l = a.split(`
`);
            for (let u = 0; u < l.length; u++) {
              const p = l[u].trim();
              if (!p || p.startsWith("#")) continue;
              const g = p.indexOf("=");
              if (g === -1) continue;
              const f = p.substring(0, g).trim();
              let v = p.substring(g + 1).trim();
              (v.startsWith('"') && v.endsWith('"') || v.startsWith("'") && v.endsWith("'")) && (v = v.slice(1, -1)), f && (c[f] = v);
            }
            return c;
          } catch (n) {
            return VZ(`[MCPService] Failed to load envFile ${e}:`, n), {};
          }
        }
        async resolveServerVariables(e) {
          try {
            const t = e.projectPath ? this.contextService.getWorkspace().folders.find(p => this.folderToKey(p) === e.projectPath) : this.contextService.getWorkspace().folders[0];
            let n = {};
            e.envFile && (n = await this.loadEnvFile(e.envFile, t));
            const i = {
                ...n,
                ...e.env
              },
              r = {
                command: e.command,
                args: e.args,
                env: i,
                url: e.url,
                headers: e.headers,
                envFile: e.envFile,
                auth: e.auth
              },
              s = DNo(r),
              o = fye.parse(s),
              a = await this.configurationResolverService.resolveAsync(t, o);
            let c = e.type === "streamableHttp" && a.url ? await this.resolveDefaultAuth(a.url, a.auth) : a.auth;
            const l = y2_(e.auth?.CLIENT_ID, c?.CLIENT_ID);
            l !== void 0 && l !== c?.CLIENT_ID && (c = {
              ...(c ?? {}),
              CLIENT_ID: l
            });
            const u = e.type === "streamableHttp" ? await this.withRestMcpCursorAuthHeader(a.url, a.headers) : a.headers;
            return {
              ...e,
              command: a.command,
              args: a.args,
              env: a.env,
              url: a.url,
              headers: u,
              envFile: a.envFile,
              auth: c
            };
          } catch (t) {
            return TS(`[MCPService] Failed to resolve variables for server ${e.identifier}:`, t), hy(this.structuredLogService, "warn", `[MCPService] Failed to resolve variables for server ${e.identifier}`, t instanceof Error ? t : void 0, {
              subkey: "resolve_variables",
              identifier: e.identifier,
              serverName: e.name
            }), e;
          }
        }
        async withRestMcpCursorAuthHeader(e, t) {
          if (e === void 0 || Jms(e) === void 0 || Object.keys(t ?? {}).some(r => r.toLowerCase() === rgs)) return t;
          const i = await this.cursorAuthenticationService.getAccessToken();
          return i ? {
            ...(t ?? {}),
            [rgs]: `Bearer ${i}`
          } : t;
        }
        async disableServersByName(e) {
          if (!e || e.length === 0) return;
          cl("[MCPService] Disabling servers by name:", e);
          const t = this.getServers(),
            n = [];
          for (const i of t) e.includes(i.name) && this.isServerEnabled(i) && (n.push(i), cl(`[MCPService] Found enabled server to disable: ${i.name} (${i.identifier})`));
          if (n.length > 0) {
            const i = [...this.disabledMcpServers.get()],
              r = [...this.disabledGlobalMcpServers.get()];
            let s = !1,
              o = !1;
            for (const a of n) {
              const c = this.useProfileScopedGlobalMcpDisabledState && !a.projectManaged,
                l = c ? r : i;
              l.includes(a.identifier) || (l.push(a.identifier), c ? o = !0 : s = !0), await this.deleteClient(a, "server_disabled_by_name"), cl(`[MCPService] Disabled server: ${a.name} (${a.identifier})`);
            }
            s && this.disabledMcpServers.set(i, void 0), o && this.setDisabledGlobalMcpServers(r), cl(`[MCPService] Successfully disabled ${n.length} server(s)`);
          } else cl("[MCPService] No enabled servers found matching the provided names");
        }
        _emitHostedPlacementRowTransition(e) {
          const {
              server: t,
              resolved: n
            } = e,
            i = this.hostedMcpPlacementService.listedRowFor({
              identifier: n.identifier,
              url: n.url,
              isHttp: n.type === "streamableHttp"
            });
          this.metricsService.increment({
            stat: N8h,
            value: 1,
            tags: {
              from: e.from,
              to: e.to,
              server_status: i?.status ?? "unlisted",
              source: this._deriveServerSource(t),
              scope: K2_(i)
            }
          });
        }
        _deriveServerSource(e) {
          return zte(e);
        }
        _emitToolCallMetrics({
          durationMs: e,
          status: t,
          source: n,
          transport: i,
          providerHost: r
        }) {
          t === "success" ? this._windowedCounters.toolCallSuccesses++ : this._windowedCounters.toolCallFailures++;
          const s = {
            status: t,
            source: n,
            transport: i ?? "unknown",
            provider_host: r ?? "unknown",
            mcp_version: "snapshots"
          };
          this.metricsService.increment({
            stat: "mcp.tool.calls",
            value: 1,
            tags: s
          }), this.metricsService.distribution({
            stat: "mcp.tool.call_duration_ms",
            value: e,
            tags: s
          });
        }
        _emitDiscoveryMetrics(e, t) {
          const n = {
            mcp_version: "snapshots"
          };
          this.metricsService.distribution({
            stat: "mcp.discovery.duration_ms",
            value: e,
            tags: n
          }), this.metricsService.distribution({
            stat: "mcp.discovery.tool_count",
            value: t,
            tags: n
          });
        }
        _emitStatusTransitionMetrics(e, t, n) {
          const i = t?.type ?? "none",
            r = n.type;
          r === "disconnected" && i === "connected" && this._windowedCounters.disconnects++, r === "connected" && i !== "connected" && i !== "none" && i !== "initializing" && this._windowedCounters.reconnects++, r === "error" && this._windowedCounters.errors++;
          const s = this._deriveServerSource(e),
            o = CEe(e),
            a = "snapshots";
          if (this.metricsService.increment({
            stat: "mcp.connection.state_transitions",
            value: 1,
            tags: {
              source: s,
              transport: o,
              from: i,
              to: r,
              mcp_version: a
            }
          }), r === "disconnected" && i === "connected" && this.metricsService.increment({
            stat: "mcp.connection.disconnects",
            value: 1,
            tags: {
              source: s,
              transport: o,
              mcp_version: a
            }
          }), r === "connected" && i !== "connected" && i !== "none" && i !== "initializing" && this.metricsService.increment({
            stat: "mcp.connection.reconnects",
            value: 1,
            tags: {
              source: s,
              transport: o,
              mcp_version: a
            }
          }), r === "error") {
            const c = n.type !== "error" ? "unknown" : X2_(n.error) ? "hosted_withheld" : bz._classifyErrorReason(n.error);
            this.metricsService.increment({
              stat: "mcp.connection.errors",
              value: 1,
              tags: {
                source: s,
                transport: o,
                mcp_version: a,
                error_reason: c
              }
            });
          }
        }
        static _classifyErrorReason(e) {
          const t = e.toLowerCase();
          return t.includes("unauthorized") || t.includes("forbidden") || /\b401\b/.test(t) || /\b403\b/.test(t) ? "auth" : /\b(timeout|timed out|deadline exceeded)\b/.test(t) ? "timeout" : /\bsession\b/.test(t) && (/\b404\b/.test(t) || /invalid|terminat|not found/i.test(t)) ? "session_invalidated" : t.match(/\b(5\d{2})\b/) ? "http_5xx" : t.match(/\b(4\d{2})\b/) && !t.includes("unauthorized") && !t.includes("forbidden") ? "http_4xx" : /\b(econnrefused|econnreset|enotfound|epipe|ehostunreach|enetunreach|fetch failed|network)\b/.test(t) ? "network" : t.includes("client closed") || t.includes("process exited") || t.includes("spawn") || t.includes("enoent") ? "process" : "unknown";
        }