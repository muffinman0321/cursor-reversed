async doReEvaluateBlockedServers() {
          const t = this.allServers(),
            e = this.statusCache(),
            n = new Set();
          for (const i of t) try {
            const r = e[i.identifier];
            if (!this.isServerEnabledByUser(i) && !this.isMcpProviderServer(i)) {
              r !== void 0 && r.type !== "disconnected" && !(r.type === "error" && Gyl(r.error)) && (vu(`[MCPService] Server ${i.identifier} is disabled by the user, disconnecting`), await this.deleteClient(i, "server_disabled"), n.add(i.identifier)), r?.type !== "disconnected" ? this.updateServerStatus(i.identifier, {
                type: "disconnected"
              }) : this._onDidChangeServerStatus.fire({
                identifier: i.identifier,
                status: r
              });
              continue;
            }
            const s = await this.resolveServerVariables(i),
              o = this.getResolvedServerBlockMessage(s);
            if (o !== void 0) {
              const l = r === void 0 || r.type === "disconnected" || r.type === "error" && Gyl(r.error);
              l || (vu(`[MCPService] Server ${i.identifier} is now blocked (${o}), disconnecting`), await this.deleteClient(i, "server_blocked"), n.add(i.identifier)), (!l || r?.type === "error" && r.error !== o) && (o === Y2n.server_placed && this._emitHostedPlacementRowTransition({
                server: i,
                resolved: s,
                from: hl0(r),
                to: "server_placed"
              }), this.updateServerStatus(i.identifier, {
                type: "error",
                error: o
              }));
            } else if (r?.type === "error" && Gyl(r.error)) {
              vu(`[MCPService] Server ${i.identifier} is no longer blocked, reconnecting`);
              const l = V6f(r.error);
              l !== void 0 && this._emitHostedPlacementRowTransition({
                server: i,
                resolved: s,
                from: l,
                to: "released"
              }), this.isServerEnabled(i) && (await this.createClientIfNotExists(i));
            }
          } catch (r) {
            tw(`[MCPService] Error re-evaluating blocked status for ${i.identifier}:`, r);
          }
          n.size > 0 && (this.setToolsCache(i => this.omitServerIds(i, n)), this.setPromptsCache(i => this.omitServerIds(i, n)), this.setResourcesCache(i => this.omitServerIds(i, n)), this.setInstructionsCache(i => this.omitServerIds(i, n)), this._onDidChangeMcpSnapshots.fire(Array.from(n)));
        }
        isServerEnabled(t) {
          return this.isServerBlocked(t) || this.shouldSkipBrowserServer(t) ? !1 : this.isServerEnabledByUser(t);
        }
        refuseUserDisabledServer(t, e) {
          return this.isServerEnabledByUser(t) || this.isMcpProviderServer(t) ? !1 : (vu(`[MCPService] Server ${t.identifier} is disabled by the user, not dialing (${e})`), this.statusCache()[t.identifier]?.type !== "disconnected" && this.updateServerStatus(t.identifier, {
            type: "disconnected"
          }), !0);
        }
        isServerEnabledByUser(t) {
          if (t.projectManaged) {
            const n = this.approvedProjectMcpServers.get(),
              i = this.computeApprovalKey(t),
              r = n.includes(i),
              s = n.includes(t.identifier);
            if (!r && !s) return vu(`[MCPService] Server ${t.identifier} not approved with current configuration (no legacy or hash approval), disabling`), !1;
          }
          return !this.getDisabledServersListFor(t).includes(t.identifier);
        }
        getDisabledServersListFor(t) {
          return !this.useProfileScopedGlobalMcpDisabledState || t.projectManaged ? this.disabledMcpServers.get() : this.disabledGlobalMcpServers.get();
        }
        setDisabledServersListFor(t, e) {
          if (!this.useProfileScopedGlobalMcpDisabledState || t.projectManaged) {
            this.disabledMcpServers.set(e, void 0);
            return;
          }
          this.setDisabledGlobalMcpServers(e);
        }
        setDisabledGlobalMcpServers(t) {
          this.lastReconciledDisabledGlobalMcpServers = t, this.disabledGlobalMcpServers.set(t, void 0);
        }
        isProjectManagedIdentifier(t) {
          return t.startsWith("project-");
        }
        dropLegacyWorkspaceDisabledGlobalMcpServers() {
          try {
            const t = this.disabledMcpServers.get(),
              e = t.filter(n => this.isProjectManagedIdentifier(n));
            if (e.length === t.length) return;
            this.disabledMcpServers.set(e, void 0), vu("[MCPService] Dropped legacy workspace-scoped disabled state for global MCP servers:", t.filter(n => !this.isProjectManagedIdentifier(n)));
          } catch (t) {
            tw("[MCPService] Failed to drop legacy workspace-scoped disabled state for global MCP servers", t);
          }
        }
        reconcileDisabledGlobalMcpServersChange(t, e) {
          const n = new Set(t),
            i = new Set(e),
            r = e.filter(a => !n.has(a)),
            s = t.filter(a => !i.has(a));
          if (r.length === 0 && s.length === 0) return;
          vu("[MCPService] Disabled global MCP servers changed externally:", {
            newlyDisabled: r,
            newlyEnabled: s
          });
          const o = new Map(this.allServers().map(a => [a.identifier, a]));
          for (const a of r) {
            const l = o.get(a);
            !l || l.projectManaged || this.deleteClient(l, "shared_server_disabled").then(() => {
              this.successfullyInitializedServers.delete(l.identifier);
            });
          }
          for (const a of s) {
            const l = o.get(a);
            !l || l.projectManaged || !this.isServerEnabled(l) || this.createClientIfNotExists(l).then(c => {
              c ? this.successfullyInitializedServers.add(l.identifier) : this.successfullyInitializedServers.delete(l.identifier);
            });
          }
          this.getServers();
        }
        getServerDisplayName(t) {
          return this.allServers().find(n => n.identifier === t)?.name ?? WFk(this._cursorSubscriptionsMcpCopy(), t) ?? t;
        }
        _cursorSubscriptionsMcpCopy() {
          return Jdf($Of(this.experimentsService));
        }
        getInternalToolTranscriptDisplay(t, e, n) {
          const i = this.allServers().find(s => s.identifier === t);
          return !i || !this.isMcpProviderServer(i) ? ehf(this._cursorSubscriptionsMcpCopy(), t, e, n) : (this._getToolsFromDurableSnapshotLast(i) ?? this.toolsCache()[t])?.find(s => s.name === e)?.meta?.transcriptDisplay;
        }
        get mcpAllowlistLogger() {
          return this._mcpAllowlistLogger;
        }
        toolKey(t, e) {
          return `${t.identifier}|${e}`;
        }
        makeToolDisabledChecker(t) {
          const e = this.reactiveStorageService.applicationUserPersistentStorage,
            n = new Set(e.mcpDisabledTools ?? []),
            i = vps(t.identifier, e.mcpToolGroupPolicy, e.mcpDisabledTools ?? []),
            r = (a, l) => {
              const c = X6f(l),
                u = i[c];
              if (u === "off" || u === "custom" && n.has(this.toolKey(t, a))) return "disabledByUser";
            };
          let s;
          const o = m2i(t, this.adminSettingsService.getCached().allowedMcpConfiguration?.allowedMcpServers ?? []);
          if (o !== void 0) {
            const a = qyl(o);
            a.mode !== "all" && (s = (l, c) => !Zo0(a, {
              name: l,
              annotations: c
            }));
          }
          return (a, l) => {
            if (s?.(a, l)) return "disabledByAdmin";
            const c = r(a, l);
            if (c !== void 0) return c;
          };
        }
        isToolDisabled(t, e, n) {
          return this.makeToolDisabledChecker(t)(e, n ?? Q6f(this, t, e));
        }
        toggleServerEnabled(t) {
          this.setServerEnabled(t, !this.isServerEnabledByUser(t));
        }
        setServerEnabled(t, e) {
          if (this.isServerEnabledByUser(t) === e) return;
          vu(`[MCPService] Setting server enabled state: ${t.identifier} -> ${e}`);
          let n = [...this.getDisabledServersListFor(t)];
          if (e) this.whitelistProjectServer(t), n = n.filter(i => i !== t.identifier);else {
            const i = new Set(n);
            i.add(t.identifier), n = Array.from(i);
          }
          vu("[MCPService] Setting server enabled state:", {
            disabledServers: n
          }), this.setDisabledServersListFor(t, n), this.getServers(), e ? this.createClientIfNotExists(t).then(i => {
            i ? this.successfullyInitializedServers.add(t.identifier) : this.successfullyInitializedServers.delete(t.identifier);
          }) : this.deleteClient(t, "server_disabled").then(() => {
            this.successfullyInitializedServers.delete(t.identifier);
          });
        }
        setSharedServerEnabledState(t, e) {
          if (t.projectManaged) return;
          const n = [...this.getDisabledServersListFor(t)],
            i = n.includes(t.identifier);
          if (e) {
            if (!i) return;
            this.setDisabledServersListFor(t, n.filter(r => r !== t.identifier)), this.getServers();
            return;
          }
          i || (this.setDisabledServersListFor(t, [...n, t.identifier]), this.getServers());
        }
        async reconcileSharedServer(t, e) {
          const n = this.getServers().find(i => i.identifier === t);
          if (!(!n || n.projectManaged)) switch (e) {
            case "enabled":
              {
                this.setSharedServerEnabledState(n, !0), (await this.createClientIfNotExists(n)) ? this.successfullyInitializedServers.add(n.identifier) : this.successfullyInitializedServers.delete(n.identifier);
                return;
              }
            case "disabled":
              {
                this.setSharedServerEnabledState(n, !1), await this.deleteClient(n, "shared_server_disabled"), this.successfullyInitializedServers.delete(n.identifier);
                return;
              }
            case "reload":
              {
                await this.reloadClient(t);
                return;
              }
            case "authChanged":
              {
                n.type === "streamableHttp" && (await this.clearServerOAuthState(t, "manual_or_external", n));
                return;
              }
            default:
              return e;
          }
        }
        toggleToolDisabled(t, e, n) {
          const i = n ?? Q6f(this, t, e),
            r = this.makeToolDisabledChecker(t)(e, i);
          if (r === "disabledByAdmin" || r === "disabledByConfig") return;
          const s = X6f(i),
            o = this.reactiveStorageService.applicationUserPersistentStorage,
            a = vps(t.identifier, o.mcpToolGroupPolicy, o.mcpDisabledTools ?? []);
          if (a[s] === "off") return;
          const l = this.toolKey(t, e),
            c = new Set(o.mcpDisabledTools || []);
          a[s] === "all" ? (this.reactiveStorageService.setApplicationUserPersistentStorage("mcpToolGroupPolicy", {
            ...(o.mcpToolGroupPolicy ?? {}),
            [t.identifier]: {
              ...a,
              [s]: "custom"
            }
          }), c.add(l)) : c.has(l) ? c.delete(l) : c.add(l), this.reactiveStorageService.setApplicationUserPersistentStorage("mcpDisabledTools", [...c]), this._onSettingsChanged.fire();
        }
        setUserToolGroupPolicy(t, e, n) {
          const i = zyl(n),
            r = this.reactiveStorageService.applicationUserPersistentStorage,
            s = vps(t.identifier, r.mcpToolGroupPolicy, r.mcpDisabledTools ?? []);
          s[e] !== i && (this.reactiveStorageService.setApplicationUserPersistentStorage("mcpToolGroupPolicy", {
            ...(r.mcpToolGroupPolicy ?? {}),
            [t.identifier]: {
              ...s,
              [e]: i
            }
          }), this._onSettingsChanged.fire());
        }
        whitelistProjectServer(t) {
          if (!t.projectManaged) return;
          const e = [...this.approvedProjectMcpServers.get()],
            n = this.computeApprovalKey(t);
          e.includes(n) || (e.push(n), this.approvedProjectMcpServers.set(e, void 0));
        }
        removeServerApproval(t) {
          if (!t.projectManaged) return;
          const e = [...this.approvedProjectMcpServers.get()],
            n = e.filter(i => !(i === t.identifier || i.includes(":") && i.startsWith(`${t.identifier}:`)));
          n.length !== e.length && (vu(`[MCPService] Removed approval for server ${t.identifier} due to configuration change`), this.approvedProjectMcpServers.set(n, void 0));
        }
        initializePreviouslyKnownServerIds() {
          t5f(this.storageService, this.KNOWN_SERVER_IDS_KEY);
          const t = this.storageService.get(this.KNOWN_SERVER_IDS_KEY, 0);
          if (t) try {
            const e = JSON.parse(t);
            this.previouslyKnownServerIds = new Set(e), vu(`[MCPService] Loaded ${this.previouslyKnownServerIds.size} known server IDs from storage`);
          } catch (e) {
            tw("[MCPService] Error parsing known server IDs from storage:", e), this.previouslyKnownServerIds = new Set();
          } else this.previouslyKnownServerIds = new Set();
        }
        savePreviouslyKnownServerIds() {
          const t = Array.from(this.previouslyKnownServerIds);
          this.storageService.store(this.KNOWN_SERVER_IDS_KEY, JSON.stringify(t), 0, 1), vu(`[MCPService] Saved ${t.length} known server IDs to storage`);
        }
        async migrateLegacyApprovals() {
          const t = [...this.approvedProjectMcpServers.get()],
            e = t.filter(s => !s.includes(":")),
            n = t.filter(s => s.includes(":"));
          if (e.length === 0) return;
          vu(`[MCPService] Found ${e.length} legacy approvals to migrate`);
          const i = this.getServers().filter(s => s.projectManaged),
            r = [...n];
          for (const s of e) {
            const o = i.find(a => a.identifier === s);
            if (o) {
              const a = this.computeApprovalKey(o);
              r.includes(a) || (r.push(a), vu(`[MCPService] Migrated legacy approval: ${s} -> ${a}`));
            }
          }
          r.length !== n.length && (vu(`[MCPService] Successfully migrated ${r.length} legacy approvals to hash-based system`), this.approvedProjectMcpServers.set(r, void 0));
        }
        dispose() {
          this._clearAllSnapshotWatchdogs("disabled"), this.clearOwnedElicitationState(), this.userConfigFileWatcher.clear(), super.dispose();
        }
        async registerMCPServer(t, e, n) {
          const i = `extension-${wKt(t)}`,
            r = this.computeIdentifier({
              name: i,
              extensionId: n
            });
          if (this.extensionRegisteredServers.some(o => o.identifier === r)) {
            vu(`[MCPService] Server ${r} already registered`);
            return;
          }
          let s;
          if (typeof e == "string" || typeof e == "object" && "url" in e) {
            const o = typeof e == "string" ? e : e.url,
              a = this.ensureUrlHasProtocol(o);
            vu(`[MCPService] Registering extension MCP HTTP/SSE server: ${a} with name: ${t} from extension: ${n}`), s = {
              identifier: r,
              name: i,
              type: "streamableHttp",
              url: a,
              headers: typeof e == "object" && "headers" in e ? e.headers : void 0,
              projectManaged: !1,
              extensionId: n
            };
          } else {
            const o = e;
            vu(`[MCPService] Registering extension MCP stdio server: ${o.command} with name: ${t} from extension: ${n}`), s = {
              identifier: r,
              name: i,
              type: "stdio",
              command: o.command,
              args: o.args,
              env: o.env ?? {},
              projectManaged: !1,
              extensionId: n
            };
          }
          this.extensionRegisteredServers.push(s), this.previouslyKnownServerIds.add(r), this.savePreviouslyKnownServerIds();
          try {
            this.isServerEnabled(s) ? (await this.createClientIfNotExists(s)) ? (vu(`[MCPService] Successfully created client for server: ${s.identifier}`), this.successfullyInitializedServers.add(s.identifier)) : (vu(`[MCPService] Failed to create client for server: ${s.identifier}`), this.successfullyInitializedServers.delete(s.identifier), this.updateServerStatus(s.identifier, {
              type: "error",
              error: "Failed to create client"
            })) : this.updateServerStatus(s.identifier, {
              type: "disconnected"
            });
          } catch (o) {
            tw(`[MCPService] Error initializing extension server ${s.identifier}:`, o), this.successfullyInitializedServers.delete(s.identifier), this.updateServerStatus(s.identifier, {
              type: "error",
              error: o instanceof Error ? o.message : String(o)
            });
          }
        }
        async unregisterMCPServer(t, e) {
          vu(`[MCPService] Unregistering extension MCP server with name: ${t} from extension: ${e}`);
          const n = `extension-${wKt(t)}`,
            i = this.computeIdentifier({
              name: n,
              extensionId: e
            }),
            r = this.extensionRegisteredServers.find(s => s.identifier === i);
          if (!r) {
            vu(`[MCPService] No server found with name: ${t}`);
            return;
          }
          this.extensionRegisteredServers = this.extensionRegisteredServers.filter(s => s !== r);
          try {
            await this.deleteClient(r, "extension_server_unregistered"), r.type === "streamableHttp" && (await this.clearServerOAuthState(r.identifier, "extension_server_unregistered", r));
          } catch (s) {
            tw(`[MCPService] Error deleting client for server ${r.identifier}:`, s);
          }
          this.clearServerStatus(r.identifier), this.setToolsCache(s => {
            const {
              [r.identifier]: o,
              ...a
            } = s;
            return a;
          }), this.setPromptsCache(s => {
            const {
              [r.identifier]: o,
              ...a
            } = s;
            return a;
          }), this.setInstructionsCache(s => {
            const {
              [r.identifier]: o,
              ...a
            } = s;
            return a;
          }), this.clearElicitationRequestsForServer(r.identifier);
        }
        async _handleMcpConfigFileChange(t, e, n) {
          vu(`[MCPService] Handling MCP config file change: ${t.toString()}`, e);
          const i = await this.parseMcpServersFromFile(t, e),
            r = new Map(i.map(l => [l.identifier, l]));
          for (const l of n) {
            const c = r.get(l.identifier);
            if (!c) vu(`[MCPService] Server removed, deleting client: ${l.identifier}`), await this.deleteClient(l, "config_server_removed"), l.type === "streamableHttp" && (await this.clearServerOAuthState(l.identifier, "config_server_removed", l));else {
              let u = !1;
              try {
                const d = this.computeServerConfigHash(l),
                  h = this.computeServerConfigHash(c);
                u = d !== h;
              } catch {
                u = JSON.stringify(l) !== JSON.stringify(c);
              }
              u ? (vu(`[MCPService] Server modified (hash changed), deleting old client and removing approval: ${l.identifier}`), await this.deleteClient(l, "config_server_modified"), l.type === "streamableHttp" && (await this.clearServerOAuthState(l.identifier, "config_server_modified", l)), l.projectManaged && (this.removeServerApproval(l), this.previouslyKnownServerIds.delete(l.identifier))) : l.placement !== c.placement && (vu(`[MCPService] Server placement declaration changed, deleting old client: ${l.identifier}`), await this.deleteClient(l, "config_placement_changed"));
            }
          }
          const s = [];
          for (const l of i) this.previouslyKnownServerIds.has(l.identifier) || (s.push(l), this.previouslyKnownServerIds.add(l.identifier));
          s.length > 0 && this.savePreviouslyKnownServerIds();
          for (const l of s) {
            const c = this.getCommandForLogging(l.command, l.args);
            this.analyticsService.trackEvent("mcp.installed", {
              name: l.name,
              url: l.url,
              command: c,
              deeplink: !1
            });
          }
          const o = v2(this.environmentService.remoteAuthority);
          if (!!0 && !o && !this.environmentService.suppressPopupsOnStartup) for (const l of s) vu(`[MCPService] New server detected: ${l.identifier} (projectManaged: ${e.projectManaged})`), this.isServerEnabled(l) ? vu(`[MCPService] Server ${l.identifier} is already enabled, skipping notification`) : this.notificationService.prompt(ii.Info, `New MCP server detected: ${l.name}`, [{
            label: "Enable",
            run: () => {
              this.isServerEnabled(l) || (this.toggleServerEnabled(l), e.projectManaged && this.reloadClient(l.identifier));
            }
          }, {
            label: "Skip",
            run: () => {}
          }, {
            label: "Ignore",
            isSecondary: !0,
            run: () => {}
          }], {
            sticky: !0
          });else vu("[MCPService] Skipping server detection notifications (disabled or BC/Pod window)");
          return i;
        }
        getMetricSafeErrorName(t) {
          return t instanceof Error && t.name.trim().length > 0 ? t.name : "unknown_error";
        }
        recordOAuthStateClearMetric(t, e, n) {
          const i = {
            cause: t,
            result: e
          };
          n?.errorName !== void 0 && (i.error_name = n.errorName), n?.detail !== void 0 && (i.detail = n.detail), this.metricsService.increment({
            stat: "mcp.oauth_state_cleared",
            value: n?.value,
            tags: i
          });
        }
        recordOAuthNeedsAuthMetric(t) {
          this.metricsService.increment({
            stat: "mcp.oauth_needs_auth",
            tags: {
              cause: t
            }
          });
        }
        async runMcpCommandWithTimeout(t, e, n) {
          const i = await this.getProvider();
          if (!i) throw new Error("No provider found");
          const r = new AbortController();
          return SYt(() => i.runCommand(t, e, r.signal), n, `mcp.runCommand.${t}`, r);
        }
        async clearServerOAuthState(t, e = "manual_or_external", n, i) {
          const r = jyl(e) ? "hard" : "identifier",
            s = r === "hard" ? i?.notifySharedStateChange ?? !0 : !1,
            o = n?.type === "streamableHttp" ? n.url : void 0;
          if (this._logOAuth("info", `[MCPService] OAuth clear candidate for server: ${t} (cause=${e})`, void 0, {
            identifier: t,
            cause: e,
            notifySharedStateChange: s,
            serverType: n?.type,
            dashboardManaged: n?.dashboardManaged ?? !1,
            serverUrl: o
          }), this.shouldUseMcpProcessClient(t, n)) try {
            await (await this.getMcpClient(t, n?.name, n)).logoutServer(), this.recordOAuthStateClearMetric(e, "success", {
              detail: "mcp_process"
            });
            return;
          } catch (c) {
            const u = this.getMetricSafeErrorName(c);
            throw this.recordOAuthStateClearMetric(e, "error", {
              errorName: u,
              detail: "mcp_process"
            }), c;
          }
          const a = r === "identifier" ? {
              identifier: t,
              serverUrl: o,
              mode: "identifier",
              cause: e
            } : {
              identifier: t,
              serverUrl: o,
              mode: "hard",
              deleteSharedOAuthState: s,
              notifySharedStateChange: s,
              cause: e
            },
            l = r === "identifier" ? "clearing identifier-scoped" : "clearing";
          vu(`[MCPService] ${l} OAuth state for server: ${t}`), this._logOAuth("info", `[MCPService] ${l} OAuth state for server: ${t} (cause=${e})`, void 0, {
            identifier: t,
            cause: e,
            clearMode: a.mode,
            serverUrl: o
          });
          try {
            if (!(await this.runMcpCommandWithTimeout(CP.LogoutServer, a, this._getMcpIpcTimeouts().lifecycleTimeoutMs))?.success) {
              this.recordOAuthStateClearMetric(e, "error", {
                errorName: "logout_command_failed",
                detail: r
              }), this._logOAuth("warn", `[MCPService] LogoutServer command did not clear OAuth state for server: ${t} (cause=${e})`, void 0, {
                identifier: t,
                cause: e
              });
              return;
            }
            this.recordOAuthStateClearMetric(e, "success", {
              detail: r
            }), this._logOAuth("info", `[MCPService] ${r === "identifier" ? "Cleared identifier-scoped" : "Cleared"} OAuth state for server: ${t} (cause=${e})`, void 0, {
              identifier: t,
              cause: e,
              clearMode: a.mode,
              serverUrl: o
            }), vu(`[MCPService] Successfully ${r === "identifier" ? "cleared identifier-scoped" : "cleared"} OAuth state for server: ${t}`);
          } catch (c) {
            const u = this.getMetricSafeErrorName(c);
            this.recordOAuthStateClearMetric(e, "error", {
              errorName: u,
              detail: r
            }), this._logOAuth("error", `[MCPService] Error clearing OAuth state for server: ${t} (cause=${e}, error=${u})`, c instanceof Error ? c : void 0, {
              identifier: t,
              cause: e,
              errorName: u
            }), tw(`[MCPService] Error clearing OAuth state for server ${t}:`, c);
          }
        }
        async dashboardMcpSharedOAuthGet(t) {
          return {
            entries: []
          };
        }
        async dashboardMcpSharedOAuthStore(t) {
          return {
            applied: !1,
            skippedBecauseBackendNewer: !1
          };
        }
        async dashboardMcpSharedOAuthDelete(t) {}
        async dashboardMcpOAuthRefreshLockBegin(t) {
          return {
            outcome: "skipped",
            enforce: !1
          };
        }
        async dashboardMcpOAuthRefreshLockRelease(t) {}
        async dashboardMcpSharedOAuthNotifyStateChanged(t) {
          if (!this.isMcpOAuthFanoutEnabled() || !t.serverUrl || !t.change) return;
          const e = YCe(t.serverUrl);
          this._logOAuth("info", "[MCPService] Fanout shared OAuth state change", void 0, {
            serverUrl: e,
            change: t.change,
            sourceIdentifier: t.identifier,
            sourceWorkspaceId: t.sourceWorkspaceId,
            dispatchMode: "queued"
          }), this.enqueueSharedOAuthFanout({
            serverUrl: t.serverUrl,
            change: t.change,
            sourceIdentifier: t.identifier,
            sourceWorkspaceId: t.sourceWorkspaceId,
            cause: t.cause,
            saveKind: t.saveKind
          });
        }
        async handleSharedOAuthStateChanged(t) {
          if (!this.isMcpOAuthFanoutEnabled()) return;
          const e = YCe(t.serverUrl),
            n = this.allServers().filter(i => i.type === "streamableHttp" && typeof i.url == "string" && YCe(i.url) === e);
          for (const i of n) {
            const r = this.statusCache()[i.identifier],
              s = !!(t.sourceIdentifier && i.identifier === t.sourceIdentifier && t.sourceServiceInstanceId !== void 0 && t.sourceServiceInstanceId === this.sharedOAuthFanoutServiceInstanceId),
              o = this.isServerEnabled(i);
            if (!s && t.change !== "client_info_saved") {
              if (t.change === "tokens_saved") {
                if (!o || r?.type === "connected" || r?.type === "degraded") continue;
                if (t.saveKind === "refresh" && r?.type === "needsAuth") {
                  this._logOAuth("info", "[MCPService] Fanout skipped for needsAuth sibling on refresh save", void 0, {
                    event: "mcp_oauth_fanout_skipped_refresh_needs_auth",
                    sourceIdentifier: t.sourceIdentifier,
                    sourceWorkspaceId: t.sourceWorkspaceId,
                    sourceServiceInstanceId: t.sourceServiceInstanceId,
                    serverUrlHost: (() => {
                      try {
                        return new URL(t.serverUrl).host;
                      } catch {
                        return;
                      }
                    })(),
                    targetIdentifier: i.identifier,
                    localServiceInstanceId: this.sharedOAuthFanoutServiceInstanceId
                  });
                  continue;
                }
                this._logOAuth("info", "[MCPService] Fanout applied to sibling server", void 0, {
                  event: "mcp_oauth_fanout_applied",
                  changeKind: t.change,
                  saveKind: t.saveKind,
                  sourceIdentifier: t.sourceIdentifier,
                  sourceWorkspaceId: t.sourceWorkspaceId,
                  sourceServiceInstanceId: t.sourceServiceInstanceId,
                  serverUrlHost: (() => {
                    try {
                      return new URL(t.serverUrl).host;
                    } catch {
                      return;
                    }
                  })(),
                  didOverwriteLocalState: !0,
                  previousStatusType: r?.type,
                  targetIdentifier: i.identifier,
                  localServiceInstanceId: this.sharedOAuthFanoutServiceInstanceId
                });
                try {
                  await this.reloadClient(i.identifier);
                } catch (a) {
                  const l = a instanceof Error ? a.message : String(a);
                  this._logOAuth("warn", "[MCPService] Shared OAuth save fanout reload failed", a, {
                    identifier: i.identifier,
                    serverUrl: e
                  }), this.updateServerStatus(i.identifier, {
                    type: "error",
                    error: `OAuth fanout reload failed: ${l}`
                  });
                }
                continue;
              }
              try {
                const a = t.cause ?? "manual_or_external";
                jyl(a) ? (this._logOAuth("info", "[MCPService] Fanout applied to sibling server", void 0, {
                  event: "mcp_oauth_fanout_applied",
                  changeKind: t.change,
                  sourceIdentifier: t.sourceIdentifier,
                  sourceWorkspaceId: t.sourceWorkspaceId,
                  sourceServiceInstanceId: t.sourceServiceInstanceId,
                  serverUrlHost: (() => {
                    try {
                      return new URL(t.serverUrl).host;
                    } catch {
                      return;
                    }
                  })(),
                  didOverwriteLocalState: !0,
                  previousStatusType: r?.type,
                  targetIdentifier: i.identifier,
                  localServiceInstanceId: this.sharedOAuthFanoutServiceInstanceId
                }), await this.clearServerOAuthState(i.identifier, a, i, {
                  notifySharedStateChange: !1
                })) : this._logOAuth("info", "[MCPService] OAuth clear trigger skipped for shared OAuth fanout clear", void 0, {
                  identifier: i.identifier,
                  cause: a,
                  serverUrl: e,
                  serverType: i.type,
                  dashboardManaged: i.dashboardManaged ?? !1,
                  sourceIdentifier: t.sourceIdentifier,
                  sourceWorkspaceId: t.sourceWorkspaceId,
                  skipped: !0
                }), t.cause !== void 0 && jyl(t.cause) && o && (await this.reloadClient(i.identifier));
              } catch (a) {
                const l = a instanceof Error ? a.message : String(a);
                this._logOAuth("warn", "[MCPService] Shared OAuth clear fanout failed", a, {
                  identifier: i.identifier,
                  serverUrl: e
                }), this.updateServerStatus(i.identifier, {
                  type: "error",
                  error: `OAuth fanout clear failed: ${l}`
                });
              }
            }
          }
        }
        async logoutServer(t) {
          if (vu(`[MCPService] Logging out server: ${t.identifier}`), t.type !== "streamableHttp") {
            Cle(`[MCPService] Logout not applicable for server type: ${t.type}`);
            return;
          }
          try {
            await this.clearServerOAuthState(t.identifier, "user_logout", t), await this.reloadClient(t.identifier), vu(`[MCPService] Successfully logged out server: ${t.identifier}`);
          } catch (e) {
            tw(`[MCPService] Error logging out server ${t.identifier}:`, e), this.updateServerStatus(t.identifier, {
              type: "error",
              error: e instanceof Error ? e.message : String(e)
            });
          }
        }
        async cancelOAuthAuthorization(t) {
          try {
            await this.runMcpCommandWithTimeout(CP.CancelOAuthAuthorization, {
              identifier: t
            }, this._getMcpIpcTimeouts().lifecycleTimeoutMs);
          } catch (e) {
            this._logOAuth("warn", `[MCPService] Failed to cancel OAuth authorization for server: ${t}`, e, {
              identifier: t
            });
          }
        }
        async getConfigFileUri(t) {
          if (t?.projectManaged) {
            const n = this.contextService.getWorkspace().folders.find(i => this.folderToKey(i) === t.projectPath);
            if (n) return this.uriIdentityService.extUri.joinPath(n.uri, ".cursor", "mcp.json");
          }
          return this.getUserConfigFilePath();
        }
        async openConfigFile(t) {
          const e = await this.getConfigFileUri(t);
          t?.projectManaged || (await this.fileService.exists(e)) || (await this.fileService.writeFile(e, Ar.fromString(JSON.stringify({
            mcpServers: {}
          }, null, 2)))), await this.commandService.executeCommand("vscode.open", e);
        }
        async removeServer(t) {
          if (vu(`[MCPService] Removing server: ${t.identifier}`), FGk(t)) {
            Cle(`[MCPService] Cannot remove managed server locally: ${t.identifier}.`);
            return;
          }
          try {
            await this.deleteClient(t, "server_removed"), t.type === "streamableHttp" && (await this.clearServerOAuthState(t.identifier, "server_removed", t)), t.projectManaged && t.projectPath ? await this.removeServerFromProjectConfig(t) : await this.removeServerFromUserConfig(t), vu(`[MCPService] Successfully removed server: ${t.identifier}`);
          } catch (e) {
            throw tw(`[MCPService] Error removing server ${t.identifier}:`, e), e;
          }
        }
        async removeServerFromProjectConfig(t) {
          const n = this.contextService.getWorkspace().folders.find(r => this.folderToKey(r) === t.projectPath);
          if (!n) throw new Error(`Project folder not found for server: ${t.identifier}`);
          const i = this.uriIdentityService.extUri.joinPath(n.uri, ".cursor", "mcp.json");
          await this.removeServerFromConfigFile(t, i);
        }
        async removeServerFromUserConfig(t) {
          const e = await this.getUserConfigFilePath();
          await this.removeServerFromConfigFile(t, e);
        }
        async removeServerFromConfigFile(t, e) {
          try {
            if (!(await this.fileService.exists(e))) {
              vu(`[MCPService] Config file does not exist, server already removed: ${e.toString()}`);
              return;
            }
            const i = await this.fileService.readFile(e),
              r = sIt(i.value.toString());
            r.mcpServers && r.mcpServers[t.name] && (delete r.mcpServers[t.name], await this.fileService.writeFile(e, Ar.fromString(JSON.stringify(r, null, 2))), vu(`[MCPService] Removed server ${t.name} from ${e.toString()}`));
          } catch (n) {
            throw tw(`[MCPService] Error removing server from ${e.toString()}:`, n), n;
          }
        }
        folderToKey(t) {
          return `${t.index}-${t.name}`;
        }
        getCommandForLogging(t, e) {
          if (!t) return "";
          const n = e && e.length > 0 ? `${t} ${e.join(" ")}` : t;
          return n.startsWith("npx") ? n.split(" ").slice(0, 3).join(" ") : n.startsWith("uvx") ? n.split(" ").slice(0, 2).join(" ") : "custom";
        }