async doReEvaluateBlockedServers() {
          const e = this.allServers(),
            t = this.statusCache(),
            n = new Set();
          for (const i of e) try {
            const r = t[i.identifier];
            if (!this.isServerEnabledByUser(i) && !this.isMcpProviderServer(i)) {
              r !== void 0 && r.type !== "disconnected" && !(r.type === "error" && HNo(r.error)) && (cl(`[MCPService] Server ${i.identifier} is disabled by the user, disconnecting`), await this.deleteClient(i, "server_disabled"), n.add(i.identifier)), r?.type !== "disconnected" ? this.updateServerStatus(i.identifier, {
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
              const c = r === void 0 || r.type === "disconnected" || r.type === "error" && HNo(r.error);
              c || (cl(`[MCPService] Server ${i.identifier} is now blocked (${o}), disconnecting`), await this.deleteClient(i, "server_blocked"), n.add(i.identifier)), (!c || r?.type === "error" && r.error !== o) && (o === VKt.server_placed && this._emitHostedPlacementRowTransition({
                server: i,
                resolved: s,
                from: Y2_(r),
                to: "server_placed"
              }), this.updateServerStatus(i.identifier, {
                type: "error",
                error: o
              }));
            } else if (r?.type === "error" && HNo(r.error)) {
              cl(`[MCPService] Server ${i.identifier} is no longer blocked, reconnecting`);
              const c = k8h(r.error);
              c !== void 0 && this._emitHostedPlacementRowTransition({
                server: i,
                resolved: s,
                from: c,
                to: "released"
              }), this.isServerEnabled(i) && (await this.createClientIfNotExists(i));
            }
          } catch (r) {
            TS(`[MCPService] Error re-evaluating blocked status for ${i.identifier}:`, r);
          }
          n.size > 0 && (this.setToolsCache(i => this.omitServerIds(i, n)), this.setPromptsCache(i => this.omitServerIds(i, n)), this.setResourcesCache(i => this.omitServerIds(i, n)), this.setInstructionsCache(i => this.omitServerIds(i, n)), this._onDidChangeMcpSnapshots.fire(Array.from(n)));
        }
        isServerEnabled(e) {
          return this.isServerBlocked(e) || this.shouldSkipBrowserServer(e) ? !1 : this.isServerEnabledByUser(e);
        }
        refuseUserDisabledServer(e, t) {
          return this.isServerEnabledByUser(e) || this.isMcpProviderServer(e) ? !1 : (cl(`[MCPService] Server ${e.identifier} is disabled by the user, not dialing (${t})`), this.statusCache()[e.identifier]?.type !== "disconnected" && this.updateServerStatus(e.identifier, {
            type: "disconnected"
          }), !0);
        }
        isServerEnabledByUser(e) {
          if (e.projectManaged) {
            const n = this.approvedProjectMcpServers.get(),
              i = this.computeApprovalKey(e),
              r = n.includes(i),
              s = n.includes(e.identifier);
            if (!r && !s) return cl(`[MCPService] Server ${e.identifier} not approved with current configuration (no legacy or hash approval), disabling`), !1;
          }
          return !this.getDisabledServersListFor(e).includes(e.identifier);
        }
        getDisabledServersListFor(e) {
          return !this.useProfileScopedGlobalMcpDisabledState || e.projectManaged ? this.disabledMcpServers.get() : this.disabledGlobalMcpServers.get();
        }
        setDisabledServersListFor(e, t) {
          if (!this.useProfileScopedGlobalMcpDisabledState || e.projectManaged) {
            this.disabledMcpServers.set(t, void 0);
            return;
          }
          this.setDisabledGlobalMcpServers(t);
        }
        setDisabledGlobalMcpServers(e) {
          this.lastReconciledDisabledGlobalMcpServers = e, this.disabledGlobalMcpServers.set(e, void 0);
        }
        isProjectManagedIdentifier(e) {
          return e.startsWith("project-");
        }
        dropLegacyWorkspaceDisabledGlobalMcpServers() {
          try {
            const e = this.disabledMcpServers.get(),
              t = e.filter(n => this.isProjectManagedIdentifier(n));
            if (t.length === e.length) return;
            this.disabledMcpServers.set(t, void 0), cl("[MCPService] Dropped legacy workspace-scoped disabled state for global MCP servers:", e.filter(n => !this.isProjectManagedIdentifier(n)));
          } catch (e) {
            TS("[MCPService] Failed to drop legacy workspace-scoped disabled state for global MCP servers", e);
          }
        }
        reconcileDisabledGlobalMcpServersChange(e, t) {
          const n = new Set(e),
            i = new Set(t),
            r = t.filter(a => !n.has(a)),
            s = e.filter(a => !i.has(a));
          if (r.length === 0 && s.length === 0) return;
          cl("[MCPService] Disabled global MCP servers changed externally:", {
            newlyDisabled: r,
            newlyEnabled: s
          });
          const o = new Map(this.allServers().map(a => [a.identifier, a]));
          for (const a of r) {
            const c = o.get(a);
            !c || c.projectManaged || this.deleteClient(c, "shared_server_disabled").then(() => {
              this.successfullyInitializedServers.delete(c.identifier);
            });
          }
          for (const a of s) {
            const c = o.get(a);
            !c || c.projectManaged || !this.isServerEnabled(c) || this.createClientIfNotExists(c).then(l => {
              l ? this.successfullyInitializedServers.add(c.identifier) : this.successfullyInitializedServers.delete(c.identifier);
            });
          }
          this.getServers();
        }
        getServerDisplayName(e) {
          return this.allServers().find(n => n.identifier === e)?.name ?? Eh_(this._cursorSubscriptionsMcpCopy(), e) ?? e;
        }
        _cursorSubscriptionsMcpCopy() {
          return Q_h(mUh(this.experimentsService));
        }
        getInternalToolTranscriptDisplay(e, t, n) {
          const i = this.allServers().find(s => s.identifier === e);
          return !i || !this.isMcpProviderServer(i) ? J_h(this._cursorSubscriptionsMcpCopy(), e, t, n) : (this._getToolsFromDurableSnapshotLast(i) ?? this.toolsCache()[e])?.find(s => s.name === t)?.meta?.transcriptDisplay;
        }
        get mcpAllowlistLogger() {
          return this._mcpAllowlistLogger;
        }
        toolKey(e, t) {
          return `${e.identifier}|${t}`;
        }
        makeToolDisabledChecker(e) {
          const t = this.reactiveStorageService.applicationUserPersistentStorage,
            n = new Set(t.mcpDisabledTools ?? []),
            i = fsr(e.identifier, t.mcpToolGroupPolicy, t.mcpDisabledTools ?? []),
            r = (a, c) => {
              const l = T8h(c),
                u = i[l];
              if (u === "off" || u === "custom" && n.has(this.toolKey(e, a))) return "disabledByUser";
            };
          let s;
          const o = v4n(e, this.adminSettingsService.getCached().allowedMcpConfiguration?.allowedMcpServers ?? []);
          if (o !== void 0) {
            const a = WNo(o);
            a.mode !== "all" && (s = (c, l) => !NN_(a, {
              name: c,
              annotations: l
            }));
          }
          return (a, c) => {
            if (s?.(a, c)) return "disabledByAdmin";
            const l = r(a, c);
            if (l !== void 0) return l;
          };
        }
        isToolDisabled(e, t, n) {
          return this.makeToolDisabledChecker(e)(t, n ?? E8h(this, e, t));
        }
        toggleServerEnabled(e) {
          this.setServerEnabled(e, !this.isServerEnabledByUser(e));
        }
        setServerEnabled(e, t) {
          if (this.isServerEnabledByUser(e) === t) return;
          cl(`[MCPService] Setting server enabled state: ${e.identifier} -> ${t}`);
          let n = [...this.getDisabledServersListFor(e)];
          if (t) this.whitelistProjectServer(e), n = n.filter(i => i !== e.identifier);else {
            const i = new Set(n);
            i.add(e.identifier), n = Array.from(i);
          }
          cl("[MCPService] Setting server enabled state:", {
            disabledServers: n
          }), this.setDisabledServersListFor(e, n), this.getServers(), t ? this.createClientIfNotExists(e).then(i => {
            i ? this.successfullyInitializedServers.add(e.identifier) : this.successfullyInitializedServers.delete(e.identifier);
          }) : this.deleteClient(e, "server_disabled").then(() => {
            this.successfullyInitializedServers.delete(e.identifier);
          });
        }
        setSharedServerEnabledState(e, t) {
          if (e.projectManaged) return;
          const n = [...this.getDisabledServersListFor(e)],
            i = n.includes(e.identifier);
          if (t) {
            if (!i) return;
            this.setDisabledServersListFor(e, n.filter(r => r !== e.identifier)), this.getServers();
            return;
          }
          i || (this.setDisabledServersListFor(e, [...n, e.identifier]), this.getServers());
        }
        async reconcileSharedServer(e, t) {
          const n = this.getServers().find(i => i.identifier === e);
          if (!(!n || n.projectManaged)) switch (t) {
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
                await this.reloadClient(e);
                return;
              }
            case "authChanged":
              {
                n.type === "streamableHttp" && (await this.clearServerOAuthState(e, "manual_or_external", n));
                return;
              }
            default:
              return t;
          }
        }
        toggleToolDisabled(e, t, n) {
          const i = n ?? E8h(this, e, t),
            r = this.makeToolDisabledChecker(e)(t, i);
          if (r === "disabledByAdmin" || r === "disabledByConfig") return;
          const s = T8h(i),
            o = this.reactiveStorageService.applicationUserPersistentStorage,
            a = fsr(e.identifier, o.mcpToolGroupPolicy, o.mcpDisabledTools ?? []);
          if (a[s] === "off") return;
          const c = this.toolKey(e, t),
            l = new Set(o.mcpDisabledTools || []);
          a[s] === "all" ? (this.reactiveStorageService.setApplicationUserPersistentStorage("mcpToolGroupPolicy", {
            ...(o.mcpToolGroupPolicy ?? {}),
            [e.identifier]: {
              ...a,
              [s]: "custom"
            }
          }), l.add(c)) : l.has(c) ? l.delete(c) : l.add(c), this.reactiveStorageService.setApplicationUserPersistentStorage("mcpDisabledTools", [...l]), this._onSettingsChanged.fire();
        }
        setUserToolGroupPolicy(e, t, n) {
          const i = GNo(n),
            r = this.reactiveStorageService.applicationUserPersistentStorage,
            s = fsr(e.identifier, r.mcpToolGroupPolicy, r.mcpDisabledTools ?? []);
          s[t] !== i && (this.reactiveStorageService.setApplicationUserPersistentStorage("mcpToolGroupPolicy", {
            ...(r.mcpToolGroupPolicy ?? {}),
            [e.identifier]: {
              ...s,
              [t]: i
            }
          }), this._onSettingsChanged.fire());
        }
        whitelistProjectServer(e) {
          if (!e.projectManaged) return;
          const t = [...this.approvedProjectMcpServers.get()],
            n = this.computeApprovalKey(e);
          t.includes(n) || (t.push(n), this.approvedProjectMcpServers.set(t, void 0));
        }
        removeServerApproval(e) {
          if (!e.projectManaged) return;
          const t = [...this.approvedProjectMcpServers.get()],
            n = t.filter(i => !(i === e.identifier || i.includes(":") && i.startsWith(`${e.identifier}:`)));
          n.length !== t.length && (cl(`[MCPService] Removed approval for server ${e.identifier} due to configuration change`), this.approvedProjectMcpServers.set(n, void 0));
        }
        initializePreviouslyKnownServerIds() {
          R8h(this.storageService, this.KNOWN_SERVER_IDS_KEY);
          const e = this.storageService.get(this.KNOWN_SERVER_IDS_KEY, 0);
          if (e) try {
            const t = JSON.parse(e);
            this.previouslyKnownServerIds = new Set(t), cl(`[MCPService] Loaded ${this.previouslyKnownServerIds.size} known server IDs from storage`);
          } catch (t) {
            TS("[MCPService] Error parsing known server IDs from storage:", t), this.previouslyKnownServerIds = new Set();
          } else this.previouslyKnownServerIds = new Set();
        }
        savePreviouslyKnownServerIds() {
          const e = Array.from(this.previouslyKnownServerIds);
          this.storageService.store(this.KNOWN_SERVER_IDS_KEY, JSON.stringify(e), 0, 1), cl(`[MCPService] Saved ${e.length} known server IDs to storage`);
        }
        async migrateLegacyApprovals() {
          const e = [...this.approvedProjectMcpServers.get()],
            t = e.filter(s => !s.includes(":")),
            n = e.filter(s => s.includes(":"));
          if (t.length === 0) return;
          cl(`[MCPService] Found ${t.length} legacy approvals to migrate`);
          const i = this.getServers().filter(s => s.projectManaged),
            r = [...n];
          for (const s of t) {
            const o = i.find(a => a.identifier === s);
            if (o) {
              const a = this.computeApprovalKey(o);
              r.includes(a) || (r.push(a), cl(`[MCPService] Migrated legacy approval: ${s} -> ${a}`));
            }
          }
          r.length !== n.length && (cl(`[MCPService] Successfully migrated ${r.length} legacy approvals to hash-based system`), this.approvedProjectMcpServers.set(r, void 0));
        }
        dispose() {
          this._clearAllSnapshotWatchdogs("disabled"), this.clearOwnedElicitationState(), this.userConfigFileWatcher.clear(), super.dispose();
        }
        async registerMCPServer(e, t, n) {
          const i = `extension-${O1t(e)}`,
            r = this.computeIdentifier({
              name: i,
              extensionId: n
            });
          if (this.extensionRegisteredServers.some(o => o.identifier === r)) {
            cl(`[MCPService] Server ${r} already registered`);
            return;
          }
          let s;
          if (typeof t == "string" || typeof t == "object" && "url" in t) {
            const o = typeof t == "string" ? t : t.url,
              a = this.ensureUrlHasProtocol(o);
            cl(`[MCPService] Registering extension MCP HTTP/SSE server: ${a} with name: ${e} from extension: ${n}`), s = {
              identifier: r,
              name: i,
              type: "streamableHttp",
              url: a,
              headers: typeof t == "object" && "headers" in t ? t.headers : void 0,
              projectManaged: !1,
              extensionId: n
            };
          } else {
            const o = t;
            cl(`[MCPService] Registering extension MCP stdio server: ${o.command} with name: ${e} from extension: ${n}`), s = {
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
            this.isServerEnabled(s) ? (await this.createClientIfNotExists(s)) ? (cl(`[MCPService] Successfully created client for server: ${s.identifier}`), this.successfullyInitializedServers.add(s.identifier)) : (cl(`[MCPService] Failed to create client for server: ${s.identifier}`), this.successfullyInitializedServers.delete(s.identifier), this.updateServerStatus(s.identifier, {
              type: "error",
              error: "Failed to create client"
            })) : this.updateServerStatus(s.identifier, {
              type: "disconnected"
            });
          } catch (o) {
            TS(`[MCPService] Error initializing extension server ${s.identifier}:`, o), this.successfullyInitializedServers.delete(s.identifier), this.updateServerStatus(s.identifier, {
              type: "error",
              error: o instanceof Error ? o.message : String(o)
            });
          }
        }
        async unregisterMCPServer(e, t) {
          cl(`[MCPService] Unregistering extension MCP server with name: ${e} from extension: ${t}`);
          const n = `extension-${O1t(e)}`,
            i = this.computeIdentifier({
              name: n,
              extensionId: t
            }),
            r = this.extensionRegisteredServers.find(s => s.identifier === i);
          if (!r) {
            cl(`[MCPService] No server found with name: ${e}`);
            return;
          }
          this.extensionRegisteredServers = this.extensionRegisteredServers.filter(s => s !== r);
          try {
            await this.deleteClient(r, "extension_server_unregistered"), r.type === "streamableHttp" && (await this.clearServerOAuthState(r.identifier, "extension_server_unregistered", r));
          } catch (s) {
            TS(`[MCPService] Error deleting client for server ${r.identifier}:`, s);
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
        async _handleMcpConfigFileChange(e, t, n) {
          cl(`[MCPService] Handling MCP config file change: ${e.toString()}`, t);
          const i = await this.parseMcpServersFromFile(e, t),
            r = new Map(i.map(c => [c.identifier, c]));
          for (const c of n) {
            const l = r.get(c.identifier);
            if (!l) cl(`[MCPService] Server removed, deleting client: ${c.identifier}`), await this.deleteClient(c, "config_server_removed"), c.type === "streamableHttp" && (await this.clearServerOAuthState(c.identifier, "config_server_removed", c));else {
              let u = !1;
              try {
                const h = this.computeServerConfigHash(c),
                  p = this.computeServerConfigHash(l);
                u = h !== p;
              } catch {
                u = JSON.stringify(c) !== JSON.stringify(l);
              }
              u ? (cl(`[MCPService] Server modified (hash changed), deleting old client and removing approval: ${c.identifier}`), await this.deleteClient(c, "config_server_modified"), c.type === "streamableHttp" && (await this.clearServerOAuthState(c.identifier, "config_server_modified", c)), c.projectManaged && (this.removeServerApproval(c), this.previouslyKnownServerIds.delete(c.identifier))) : c.placement !== l.placement && (cl(`[MCPService] Server placement declaration changed, deleting old client: ${c.identifier}`), await this.deleteClient(c, "config_placement_changed"));
            }
          }
          const s = [];
          for (const c of i) this.previouslyKnownServerIds.has(c.identifier) || (s.push(c), this.previouslyKnownServerIds.add(c.identifier));
          s.length > 0 && this.savePreviouslyKnownServerIds();
          for (const c of s) {
            const l = this.getCommandForLogging(c.command, c.args);
            this.analyticsService.trackEvent("mcp.installed", {
              name: c.name,
              url: c.url,
              command: l,
              deeplink: !1
            });
          }
          const o = yR(this.environmentService.remoteAuthority);
          if (!!0 && !o && !this.environmentService.suppressPopupsOnStartup) for (const c of s) cl(`[MCPService] New server detected: ${c.identifier} (projectManaged: ${t.projectManaged})`), this.isServerEnabled(c) ? cl(`[MCPService] Server ${c.identifier} is already enabled, skipping notification`) : this.notificationService.prompt(_i.Info, `New MCP server detected: ${c.name}`, [{
            label: "Enable",
            run: () => {
              this.isServerEnabled(c) || (this.toggleServerEnabled(c), t.projectManaged && this.reloadClient(c.identifier));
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
          });else cl("[MCPService] Skipping server detection notifications (disabled or BC/Pod window)");
          return i;
        }
        getMetricSafeErrorName(e) {
          return e instanceof Error && e.name.trim().length > 0 ? e.name : "unknown_error";
        }
        recordOAuthStateClearMetric(e, t, n) {
          const i = {
            cause: e,
            result: t
          };
          n?.errorName !== void 0 && (i.error_name = n.errorName), n?.detail !== void 0 && (i.detail = n.detail), this.metricsService.increment({
            stat: "mcp.oauth_state_cleared",
            value: n?.value,
            tags: i
          });
        }
        recordOAuthNeedsAuthMetric(e) {
          this.metricsService.increment({
            stat: "mcp.oauth_needs_auth",
            tags: {
              cause: e
            }
          });
        }
        async runMcpCommandWithTimeout(e, t, n) {
          const i = await this.getProvider();
          if (!i) throw new Error("No provider found");
          const r = new AbortController();
          return xTt(() => i.runCommand(e, t, r.signal), n, `mcp.runCommand.${e}`, r);
        }
        async clearServerOAuthState(e, t = "manual_or_external", n, i) {
          const r = FNo(t) ? "hard" : "identifier",
            s = r === "hard" ? i?.notifySharedStateChange ?? !0 : !1,
            o = n?.type === "streamableHttp" ? n.url : void 0;
          if (this._logOAuth("info", `[MCPService] OAuth clear candidate for server: ${e} (cause=${t})`, void 0, {
            identifier: e,
            cause: t,
            notifySharedStateChange: s,
            serverType: n?.type,
            dashboardManaged: n?.dashboardManaged ?? !1,
            serverUrl: o
          }), this.shouldUseMcpProcessClient(e, n)) try {
            await (await this.getMcpClient(e, n?.name, n)).logoutServer(), this.recordOAuthStateClearMetric(t, "success", {
              detail: "mcp_process"
            });
            return;
          } catch (l) {
            const u = this.getMetricSafeErrorName(l);
            throw this.recordOAuthStateClearMetric(t, "error", {
              errorName: u,
              detail: "mcp_process"
            }), l;
          }
          const a = r === "identifier" ? {
              identifier: e,
              serverUrl: o,
              mode: "identifier",
              cause: t
            } : {
              identifier: e,
              serverUrl: o,
              mode: "hard",
              deleteSharedOAuthState: s,
              notifySharedStateChange: s,
              cause: t
            },
            c = r === "identifier" ? "clearing identifier-scoped" : "clearing";
          cl(`[MCPService] ${c} OAuth state for server: ${e}`), this._logOAuth("info", `[MCPService] ${c} OAuth state for server: ${e} (cause=${t})`, void 0, {
            identifier: e,
            cause: t,
            clearMode: a.mode,
            serverUrl: o
          });
          try {
            if (!(await this.runMcpCommandWithTimeout(HI.LogoutServer, a, this._getMcpIpcTimeouts().lifecycleTimeoutMs))?.success) {
              this.recordOAuthStateClearMetric(t, "error", {
                errorName: "logout_command_failed",
                detail: r
              }), this._logOAuth("warn", `[MCPService] LogoutServer command did not clear OAuth state for server: ${e} (cause=${t})`, void 0, {
                identifier: e,
                cause: t
              });
              return;
            }
            this.recordOAuthStateClearMetric(t, "success", {
              detail: r
            }), this._logOAuth("info", `[MCPService] ${r === "identifier" ? "Cleared identifier-scoped" : "Cleared"} OAuth state for server: ${e} (cause=${t})`, void 0, {
              identifier: e,
              cause: t,
              clearMode: a.mode,
              serverUrl: o
            }), cl(`[MCPService] Successfully ${r === "identifier" ? "cleared identifier-scoped" : "cleared"} OAuth state for server: ${e}`);
          } catch (l) {
            const u = this.getMetricSafeErrorName(l);
            this.recordOAuthStateClearMetric(t, "error", {
              errorName: u,
              detail: r
            }), this._logOAuth("error", `[MCPService] Error clearing OAuth state for server: ${e} (cause=${t}, error=${u})`, l instanceof Error ? l : void 0, {
              identifier: e,
              cause: t,
              errorName: u
            }), TS(`[MCPService] Error clearing OAuth state for server ${e}:`, l);
          }
        }
        async dashboardMcpSharedOAuthGet(e) {
          return {
            entries: []
          };
        }
        async dashboardMcpSharedOAuthStore(e) {
          return {
            applied: !1,
            skippedBecauseBackendNewer: !1
          };
        }
        async dashboardMcpSharedOAuthDelete(e) {}
        async dashboardMcpOAuthRefreshLockBegin(e) {
          return {
            outcome: "skipped",
            enforce: !1
          };
        }
        async dashboardMcpOAuthRefreshLockRelease(e) {}
        async dashboardMcpSharedOAuthNotifyStateChanged(e) {
          if (!this.isMcpOAuthFanoutEnabled() || !e.serverUrl || !e.change) return;
          const t = hEe(e.serverUrl);
          this._logOAuth("info", "[MCPService] Fanout shared OAuth state change", void 0, {
            serverUrl: t,
            change: e.change,
            sourceIdentifier: e.identifier,
            sourceWorkspaceId: e.sourceWorkspaceId,
            dispatchMode: "queued"
          }), this.enqueueSharedOAuthFanout({
            serverUrl: e.serverUrl,
            change: e.change,
            sourceIdentifier: e.identifier,
            sourceWorkspaceId: e.sourceWorkspaceId,
            cause: e.cause,
            saveKind: e.saveKind
          });
        }
        async handleSharedOAuthStateChanged(e) {
          if (!this.isMcpOAuthFanoutEnabled()) return;
          const t = hEe(e.serverUrl),
            n = this.allServers().filter(i => i.type === "streamableHttp" && typeof i.url == "string" && hEe(i.url) === t);
          for (const i of n) {
            const r = this.statusCache()[i.identifier],
              s = !!(e.sourceIdentifier && i.identifier === e.sourceIdentifier && e.sourceServiceInstanceId !== void 0 && e.sourceServiceInstanceId === this.sharedOAuthFanoutServiceInstanceId),
              o = this.isServerEnabled(i);
            if (!s && e.change !== "client_info_saved") {
              if (e.change === "tokens_saved") {
                if (!o || r?.type === "connected" || r?.type === "degraded") continue;
                if (e.saveKind === "refresh" && r?.type === "needsAuth") {
                  this._logOAuth("info", "[MCPService] Fanout skipped for needsAuth sibling on refresh save", void 0, {
                    event: "mcp_oauth_fanout_skipped_refresh_needs_auth",
                    sourceIdentifier: e.sourceIdentifier,
                    sourceWorkspaceId: e.sourceWorkspaceId,
                    sourceServiceInstanceId: e.sourceServiceInstanceId,
                    serverUrlHost: (() => {
                      try {
                        return new URL(e.serverUrl).host;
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
                  changeKind: e.change,
                  saveKind: e.saveKind,
                  sourceIdentifier: e.sourceIdentifier,
                  sourceWorkspaceId: e.sourceWorkspaceId,
                  sourceServiceInstanceId: e.sourceServiceInstanceId,
                  serverUrlHost: (() => {
                    try {
                      return new URL(e.serverUrl).host;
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
                  const c = a instanceof Error ? a.message : String(a);
                  this._logOAuth("warn", "[MCPService] Shared OAuth save fanout reload failed", a, {
                    identifier: i.identifier,
                    serverUrl: t
                  }), this.updateServerStatus(i.identifier, {
                    type: "error",
                    error: `OAuth fanout reload failed: ${c}`
                  });
                }
                continue;
              }
              try {
                const a = e.cause ?? "manual_or_external";
                FNo(a) ? (this._logOAuth("info", "[MCPService] Fanout applied to sibling server", void 0, {
                  event: "mcp_oauth_fanout_applied",
                  changeKind: e.change,
                  sourceIdentifier: e.sourceIdentifier,
                  sourceWorkspaceId: e.sourceWorkspaceId,
                  sourceServiceInstanceId: e.sourceServiceInstanceId,
                  serverUrlHost: (() => {
                    try {
                      return new URL(e.serverUrl).host;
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
                  serverUrl: t,
                  serverType: i.type,
                  dashboardManaged: i.dashboardManaged ?? !1,
                  sourceIdentifier: e.sourceIdentifier,
                  sourceWorkspaceId: e.sourceWorkspaceId,
                  skipped: !0
                }), e.cause !== void 0 && FNo(e.cause) && o && (await this.reloadClient(i.identifier));
              } catch (a) {
                const c = a instanceof Error ? a.message : String(a);
                this._logOAuth("warn", "[MCPService] Shared OAuth clear fanout failed", a, {
                  identifier: i.identifier,
                  serverUrl: t
                }), this.updateServerStatus(i.identifier, {
                  type: "error",
                  error: `OAuth fanout clear failed: ${c}`
                });
              }
            }
          }
        }
        async logoutServer(e) {
          if (cl(`[MCPService] Logging out server: ${e.identifier}`), e.type !== "streamableHttp") {
            VZ(`[MCPService] Logout not applicable for server type: ${e.type}`);
            return;
          }
          try {
            await this.clearServerOAuthState(e.identifier, "user_logout", e), await this.reloadClient(e.identifier), cl(`[MCPService] Successfully logged out server: ${e.identifier}`);
          } catch (t) {
            TS(`[MCPService] Error logging out server ${e.identifier}:`, t), this.updateServerStatus(e.identifier, {
              type: "error",
              error: t instanceof Error ? t.message : String(t)
            });
          }
        }
        async cancelOAuthAuthorization(e) {
          try {
            await this.runMcpCommandWithTimeout(HI.CancelOAuthAuthorization, {
              identifier: e
            }, this._getMcpIpcTimeouts().lifecycleTimeoutMs);
          } catch (t) {
            this._logOAuth("warn", `[MCPService] Failed to cancel OAuth authorization for server: ${e}`, t, {
              identifier: e
            });
          }
        }
        async getConfigFileUri(e) {
          if (e?.projectManaged) {
            const n = this.contextService.getWorkspace().folders.find(i => this.folderToKey(i) === e.projectPath);
            if (n) return this.uriIdentityService.extUri.joinPath(n.uri, ".cursor", "mcp.json");
          }
          return this.getUserConfigFilePath();
        }
        async openConfigFile(e) {
          const t = await this.getConfigFileUri(e);
          e?.projectManaged || (await this.fileService.exists(t)) || (await this.fileService.writeFile(t, Ai.fromString(JSON.stringify({
            mcpServers: {}
          }, null, 2)))), await this.commandService.executeCommand("vscode.open", t);
        }
        async removeServer(e) {
          if (cl(`[MCPService] Removing server: ${e.identifier}`), eS_(e)) {
            VZ(`[MCPService] Cannot remove managed server locally: ${e.identifier}.`);
            return;
          }
          try {
            await this.deleteClient(e, "server_removed"), e.type === "streamableHttp" && (await this.clearServerOAuthState(e.identifier, "server_removed", e)), e.projectManaged && e.projectPath ? await this.removeServerFromProjectConfig(e) : await this.removeServerFromUserConfig(e), cl(`[MCPService] Successfully removed server: ${e.identifier}`);
          } catch (t) {
            throw TS(`[MCPService] Error removing server ${e.identifier}:`, t), t;
          }
        }
        async removeServerFromProjectConfig(e) {
          const n = this.contextService.getWorkspace().folders.find(r => this.folderToKey(r) === e.projectPath);
          if (!n) throw new Error(`Project folder not found for server: ${e.identifier}`);
          const i = this.uriIdentityService.extUri.joinPath(n.uri, ".cursor", "mcp.json");
          await this.removeServerFromConfigFile(e, i);
        }
        async removeServerFromUserConfig(e) {
          const t = await this.getUserConfigFilePath();
          await this.removeServerFromConfigFile(e, t);
        }
        async removeServerFromConfigFile(e, t) {
          try {
            if (!(await this.fileService.exists(t))) {
              cl(`[MCPService] Config file does not exist, server already removed: ${t.toString()}`);
              return;
            }
            const i = await this.fileService.readFile(t),
              r = Qit(i.value.toString());
            r.mcpServers && r.mcpServers[e.name] && (delete r.mcpServers[e.name], await this.fileService.writeFile(t, Ai.fromString(JSON.stringify(r, null, 2))), cl(`[MCPService] Removed server ${e.name} from ${t.toString()}`));
          } catch (n) {
            throw TS(`[MCPService] Error removing server from ${t.toString()}:`, n), n;
          }
        }
        folderToKey(e) {
          return `${e.index}-${e.name}`;
        }
        getCommandForLogging(e, t) {
          if (!e) return "";
          const n = t && t.length > 0 ? `${e} ${t.join(" ")}` : e;
          return n.startsWith("npx") ? n.split(" ").slice(0, 3).join(" ") : n.startsWith("uvx") ? n.split(" ").slice(0, 2).join(" ") : "custom";
        }