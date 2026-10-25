async clearAllTokens() {
          vu("[MCPService] Clearing all OAuth tokens for MCP servers"), this._logOAuth("info", "[MCPService] Clearing OAuth state for all MCP servers (cause=clear_all_tokens)", void 0, {
            cause: "clear_all_tokens"
          });
          try {
            const t = await this.runMcpCommandWithTimeout(CP.ClearAllTokens, {}, this._getMcpIpcTimeouts().lifecycleTimeoutMs);
            if (!t?.success) {
              this.recordOAuthStateClearMetric("clear_all_tokens", "error", {
                errorName: "clear_all_tokens_command_failed"
              }), this._logOAuth("warn", "[MCPService] ClearAllTokens command did not clear OAuth state", void 0, {
                cause: "clear_all_tokens"
              });
              return;
            }
            const e = t.cleared?.length ?? 0;
            this.recordOAuthStateClearMetric("clear_all_tokens", "success", {
              value: e
            }), this._logOAuth("info", `[MCPService] Cleared OAuth state for ${e} server(s) (cause=clear_all_tokens)`, void 0, {
              cause: "clear_all_tokens",
              clearedCount: e
            }), vu("[MCPService] Successfully cleared all OAuth tokens");
          } catch (t) {
            const e = this.getMetricSafeErrorName(t);
            this.recordOAuthStateClearMetric("clear_all_tokens", "error", {
              errorName: e
            }), this._logOAuth("error", `[MCPService] Error clearing all OAuth tokens (cause=clear_all_tokens, error=${e})`, t instanceof Error ? t : void 0, {
              cause: "clear_all_tokens",
              errorName: e
            }), tw("[MCPService] Error clearing all tokens:", t);
          }
        }
        computeServerConfigHash(t) {
          const e = ["command", "args", "env", "envFile", "url", "headers", "auth"],
            n = {};
          for (const r of e) r in t && (n[r] = t[r]);
          const i = JSON.stringify(n);
          return sR(i).toString(16).substring(0, 16);
        }
        computeApprovalKey(t) {
          const e = this.computeServerConfigHash(t);
          return `${t.identifier}:${e}`;
        }
        async loadEnvFile(t, e) {
          try {
            vu(`[MCPService] Loading envFile: ${t}`), vu(`[MCPService] Workspace folder: ${e?.uri.toString() || "none"}`);
            const n = dMe.parse({
                envFile: t
              }),
              r = (await this.configurationResolverService.resolveAsync(e, n)).envFile;
            if (!r) return {};
            let s;
            if (r.startsWith("/") || r.match(/^[a-zA-Z]:/)) s = st.file(r);else {
              let u = e?.uri;
              if (!u) {
                const h = this.composerDataService.selectedComposer?.gitWorktree?.worktreePath;
                h ? u = st.file(h) : u = this.contextService.getWorkspace().folders[0]?.uri;
              }
              if (!u) return Cle(`[MCPService] No workspace folder available to resolve relative envFile path: ${r}`), {};
              s = st.joinPath(u, r);
            }
            const a = (await this.fileService.readFile(s)).value.toString(),
              l = {},
              c = a.split(`
`);
            for (let u = 0; u < c.length; u++) {
              const h = c[u].trim();
              if (!h || h.startsWith("#")) continue;
              const p = h.indexOf("=");
              if (p === -1) continue;
              const f = h.substring(0, p).trim();
              let g = h.substring(p + 1).trim();
              (g.startsWith('"') && g.endsWith('"') || g.startsWith("'") && g.endsWith("'")) && (g = g.slice(1, -1)), f && (l[f] = g);
            }
            return l;
          } catch (n) {
            return Cle(`[MCPService] Failed to load envFile ${t}:`, n), {};
          }
        }
        async resolveServerVariables(t) {
          try {
            const e = t.projectPath ? this.contextService.getWorkspace().folders.find(h => this.folderToKey(h) === t.projectPath) : this.contextService.getWorkspace().folders[0];
            let n = {};
            t.envFile && (n = await this.loadEnvFile(t.envFile, e));
            const i = {
                ...n,
                ...t.env
              },
              r = {
                command: t.command,
                args: t.args,
                env: i,
                url: t.url,
                headers: t.headers,
                envFile: t.envFile,
                auth: t.auth
              },
              s = Lyl(r),
              o = dMe.parse(s),
              a = await this.configurationResolverService.resolveAsync(e, o);
            let l = t.type === "streamableHttp" && a.url ? await this.resolveDefaultAuth(a.url, a.auth) : a.auth;
            const c = Fa0(t.auth?.CLIENT_ID, l?.CLIENT_ID);
            c !== void 0 && c !== l?.CLIENT_ID && (l = {
              ...(l ?? {}),
              CLIENT_ID: c
            });
            const u = t.type === "streamableHttp" ? await this.withRestMcpCursorAuthHeader(a.url, a.headers) : a.headers;
            return {
              ...t,
              command: a.command,
              args: a.args,
              env: a.env,
              url: a.url,
              headers: u,
              envFile: a.envFile,
              auth: l
            };
          } catch (e) {
            return tw(`[MCPService] Failed to resolve variables for server ${t.identifier}:`, e), Ok(this.structuredLogService, "warn", `[MCPService] Failed to resolve variables for server ${t.identifier}`, e instanceof Error ? e : void 0, {
              subkey: "resolve_variables",
              identifier: t.identifier,
              serverName: t.name
            }), t;
          }
        }
        async withRestMcpCursorAuthHeader(t, e) {
          if (t === void 0 || BNo(t) === void 0 || Object.keys(e ?? {}).some(r => r.toLowerCase() === WNo)) return e;
          const i = await this.cursorAuthenticationService.getAccessToken();
          return i ? {
            ...(e ?? {}),
            [WNo]: `Bearer ${i}`
          } : e;
        }
        async disableServersByName(t) {
          if (!t || t.length === 0) return;
          vu("[MCPService] Disabling servers by name:", t);
          const e = this.getServers(),
            n = [];
          for (const i of e) t.includes(i.name) && this.isServerEnabled(i) && (n.push(i), vu(`[MCPService] Found enabled server to disable: ${i.name} (${i.identifier})`));
          if (n.length > 0) {
            const i = [...this.disabledMcpServers.get()],
              r = [...this.disabledGlobalMcpServers.get()];
            let s = !1,
              o = !1;
            for (const a of n) {
              const l = this.useProfileScopedGlobalMcpDisabledState && !a.projectManaged,
                c = l ? r : i;
              c.includes(a.identifier) || (c.push(a.identifier), l ? o = !0 : s = !0), await this.deleteClient(a, "server_disabled_by_name"), vu(`[MCPService] Disabled server: ${a.name} (${a.identifier})`);
            }
            s && this.disabledMcpServers.set(i, void 0), o && this.setDisabledGlobalMcpServers(r), vu(`[MCPService] Successfully disabled ${n.length} server(s)`);
          } else vu("[MCPService] No enabled servers found matching the provided names");
        }
        _emitHostedPlacementRowTransition(t) {
          const {
              server: e,
              resolved: n
            } = t,
            i = this.hostedMcpPlacementService.listedRowFor({
              identifier: n.identifier,
              url: n.url,
              isHttp: n.type === "streamableHttp"
            });
          this.metricsService.increment({
            stat: o5f,
            value: 1,
            tags: {
              from: t.from,
              to: t.to,
              server_status: i?.status ?? "unlisted",
              source: this._deriveServerSource(e),
              scope: dl0(i)
            }
          });
        }
        _deriveServerSource(t) {
          return $pe(t);
        }
        _emitToolCallMetrics({
          durationMs: t,
          status: e,
          source: n,
          transport: i,
          providerHost: r
        }) {
          e === "success" ? this._windowedCounters.toolCallSuccesses++ : this._windowedCounters.toolCallFailures++;
          const s = {
            status: e,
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
            value: t,
            tags: s
          });
        }
        _emitDiscoveryMetrics(t, e) {
          const n = {
            mcp_version: "snapshots"
          };
          this.metricsService.distribution({
            stat: "mcp.discovery.duration_ms",
            value: t,
            tags: n
          }), this.metricsService.distribution({
            stat: "mcp.discovery.tool_count",
            value: e,
            tags: n
          });
        }
        _emitStatusTransitionMetrics(t, e, n) {
          const i = e?.type ?? "none",
            r = n.type;
          r === "disconnected" && i === "connected" && this._windowedCounters.disconnects++, r === "connected" && i !== "connected" && i !== "none" && i !== "initializing" && this._windowedCounters.reconnects++, r === "error" && this._windowedCounters.errors++;
          const s = this._deriveServerSource(t),
            o = V4e(t),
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
            const l = n.type !== "error" ? "unknown" : pl0(n.error) ? "hosted_withheld" : Aie._classifyErrorReason(n.error);
            this.metricsService.increment({
              stat: "mcp.connection.errors",
              value: 1,
              tags: {
                source: s,
                transport: o,
                mcp_version: a,
                error_reason: l
              }
            });
          }
        }
        static _classifyErrorReason(t) {
          const e = t.toLowerCase();
          return e.includes("unauthorized") || e.includes("forbidden") || /\b401\b/.test(e) || /\b403\b/.test(e) ? "auth" : /\b(timeout|timed out|deadline exceeded)\b/.test(e) ? "timeout" : /\bsession\b/.test(e) && (/\b404\b/.test(e) || /invalid|terminat|not found/i.test(e)) ? "session_invalidated" : e.match(/\b(5\d{2})\b/) ? "http_5xx" : e.match(/\b(4\d{2})\b/) && !e.includes("unauthorized") && !e.includes("forbidden") ? "http_4xx" : /\b(econnrefused|econnreset|enotfound|epipe|ehostunreach|enetunreach|fetch failed|network)\b/.test(e) ? "network" : e.includes("client closed") || e.includes("process exited") || e.includes("spawn") || e.includes("enoent") ? "process" : "unknown";
        }