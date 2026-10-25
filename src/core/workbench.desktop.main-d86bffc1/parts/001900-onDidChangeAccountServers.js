async onDidChangeAccountServers(e) {
          const t = this.accountServers,
            n = [...this.hostedMcpAccountServersService.servers];
          this.accountServers = n;
          const i = new Set(this.resolveLocalServers().map(o => o.identifier)),
            r = new Map(n.map(o => [o.identifier, o])),
            s = new Set(e.unlistedIdentifiers);
          for (const o of t) {
            if (i.has(o.identifier)) continue;
            const a = r.get(o.identifier),
              c = a !== void 0 && this.computeServerConfigHash(a) !== this.computeServerConfigHash(o);
            a !== void 0 && !c || (cl(`[MCPService] Account server ${c ? "changed" : "left"}, deleting its client: ${o.identifier}`), await this.deleteClient(o, c ? "config_server_modified" : "config_server_removed"), (c || s.has(o.identifier)) && (await this.clearServerOAuthState(o.identifier, c ? "config_server_modified" : "config_server_removed", o)));
          }
          this.getServers(), this._onSettingsChanged.fire(), await this.initializeServers("account_servers_changed");
        }
        async deleteShadowedAccountServerClients() {
          const e = this.unshadowedAccountServerIdentifiers,
            t = KUh({
              accountServers: this.accountServers,
              localServers: this.resolveLocalServers()
            });
          this.unshadowedAccountServerIdentifiers = new Set(t.map(n => n.identifier));
          for (const n of this.accountServers) e.has(n.identifier) && !this.unshadowedAccountServerIdentifiers.has(n.identifier) && (cl(`[MCPService] A local definition now runs account server ${n.identifier}; deleting its client`), await this.deleteClient(n, "account_server_shadowed"));
        }
        onDidChangeHostedMcpPlacement() {
          if (!this._initialized) {
            this.hostedMcpPlacementChangedDuringInit = !0;
            return;
          }
          this.reEvaluateBlockedServers().catch(e => {
            TS("[MCPService] Error re-evaluating Hosted MCP placement:", e);
          });
        }
        reconcileHostedMcpPlacementAfterInit() {
          this.hostedMcpPlacementChangedDuringInit && (this.hostedMcpPlacementChangedDuringInit = !1, this.reEvaluateBlockedServers().catch(e => {
            TS("[MCPService] Error re-evaluating Hosted MCP placement after initialization:", e);
          }));
        }
        async refreshHostedMcpPlacementForReload(e) {
          e.type !== "streamableHttp" || !this.hostedMcpPlacementService.isRoutingEnabled() || (await op(this.hostedMcpPlacementService.refresh("mcp_server_reload", {
            force: !0
          }), bz._HOSTED_MCP_PLACEMENT_INITIAL_FETCH_TIMEOUT_MS));
        }
        async awaitHostedMcpPlacement(e) {
          if (!this.hostedMcpPlacementService.isRoutingEnabled()) return;
          const t = this.hostedMcpPlacementService.refresh(`mcp_servers_initialized:${e}`, {
            localHttpRowsKey: iE_(this.resolveEffectiveServers().filter(n => n.accountManaged === void 0).map(n => ({
              identifier: n.identifier,
              url: n.url,
              isHttp: n.type === "streamableHttp" && !this.isMcpProviderServer(n)
            })))
          });
          this.hostedMcpPlacementService.isPlacementKnown || (await op(t, bz._HOSTED_MCP_PLACEMENT_INITIAL_FETCH_TIMEOUT_MS));
        }
        getMcpProcessProjectScopeHash(e) {
          if (!(!e?.projectManaged || !e.projectPath)) return usr(this.contextService.getWorkspace().id, e.projectPath);
        }
        getMcpProcessRouteChangingServerIds() {
          return new Set(this.getServers().filter(e => this.isMcpProcessEligibleServer(e)).map(e => e.identifier));
        }
        setMcpProcessClientFactory(e) {
          this.mcpProcessClientFactory !== e && (this.mcpProcessClientFactory = e, this.resetMcpProcessRouting("mcp_process_client_factory_changed"), this.reconcileOriginMcpBuiltinServer("mcp_process_client_factory_changed"));
        }
        resetMcpProcessRouting(e) {
          const t = new Set([...this.mcpProcessRoutedServerIds, ...this.getMcpProcessRouteChangingServerIds()]);
          if (t.size !== 0) {
            for (const n of t) {
              const i = this.mcpClientProviders.get(n);
              this.mcpProcessRoutedServerIds.delete(n), this.mcpClientProviders.delete(n), this.createClientPromises.delete(n), this.successfullyInitializedServers.delete(n), this._durableSnapshots.delete(n), this._cursorMcpDegradedServers.delete(n), this.statusEnteredAtMs.delete(n), this.lastDeleteReasons.set(n, e), this._nextServerIncarnationId(n), this._clearSnapshotWatchdog(n, "replaced"), this.clearServerStatus(n), i && i.deleteClient(e).catch(r => {
                TS(`[MCPService] Error deleting cached client after MCP process routing reset for ${n}:`, r);
              });
            }
            this.setToolsCache(n => this.omitServerIds(n, t)), this.setPromptsCache(n => this.omitServerIds(n, t)), this.setResourcesCache(n => this.omitServerIds(n, t)), this.setInstructionsCache(n => this.omitServerIds(n, t)), this._onDidChangeMcpSnapshots.fire(Array.from(t)), this._initialized && this.initializeServers(e).catch(n => {
              TS("[MCPService] Error reinitializing servers after MCP process routing reset:", n);
            });
          }
        }
        omitServerIds(e, t) {
          const n = {};
          for (const [i, r] of Object.entries(e)) t.has(i) || (n[i] = r);
          return n;
        }
        cleanupHiddenDedupeServerRuntimeState() {
          const e = [],
            t = new Set();
          for (const r of this.mcpConfigService.getFullMCPServerState()) {
            if (!r.isGrouped) continue;
            const s = new Set(r.selectedServerIdentifiers);
            for (const o of r.servers) s.has(o.identifier) || t.has(o.identifier) || !this.hasMcpServerRuntimeState(o.identifier) || (e.push(o), t.add(o.identifier));
          }
          if (e.length === 0) return;
          const n = "dedupe_mcp_servers_hidden_duplicate",
            i = new Set();
          for (const r of e) this.removeHiddenDedupeServerRuntimeState(r, n), i.add(r.identifier);
          i.size !== 0 && (this.setToolsCache(r => this.omitServerIds(r, i)), this.setPromptsCache(r => this.omitServerIds(r, i)), this.setResourcesCache(r => this.omitServerIds(r, i)), this.setInstructionsCache(r => this.omitServerIds(r, i)), this._onDidChangeMcpSnapshots.fire(Array.from(i)));
        }
        hasMcpServerRuntimeState(e) {
          return this.mcpClientProviders.has(e) || this.createClientPromises.has(e) || this.successfullyInitializedServers.has(e) || this._durableSnapshots.has(e) || this._cursorMcpDegradedServers.has(e) || Object.prototype.hasOwnProperty.call(this.statusCache(), e) || Object.prototype.hasOwnProperty.call(this.toolsCache(), e) || Object.prototype.hasOwnProperty.call(this.promptsCache(), e) || Object.prototype.hasOwnProperty.call(this.resourcesCache(), e) || Object.prototype.hasOwnProperty.call(this.instructionsCache(), e);
        }
        removeHiddenDedupeServerRuntimeState(e, t) {
          const n = this.mcpClientProviders.get(e.identifier);
          this.mcpClientProviders.delete(e.identifier), this.mcpProcessRoutedServerIds.delete(e.identifier), this.createClientPromises.delete(e.identifier), this.successfullyInitializedServers.delete(e.identifier), this._durableSnapshots.delete(e.identifier), this._cursorMcpDegradedServers.delete(e.identifier), this.statusEnteredAtMs.delete(e.identifier), this.lastDeleteReasons.set(e.identifier, t), this._nextServerIncarnationId(e.identifier), this._clearSnapshotWatchdog(e.identifier, "delete_client"), this.clearServerStatus(e.identifier), this.clearElicitationRequestsForServer(e.identifier), n && n.deleteClient(t).catch(i => {
            TS(`[MCPService] Error deleting hidden duplicate MCP client ${e.identifier}:`, i), hy(this.structuredLogService, "error", "[MCPService] Error deleting hidden duplicate MCP client", i instanceof Error ? i : void 0, {
              subkey: "delete_client",
              identifier: e.identifier
            });
          });
        }
        _injectTestClient(e, t, n) {
          this.mcpClientProviders.set(e.identifier, t);
          const i = this.extensionRegisteredServers.findIndex(r => r.identifier === e.identifier);
          i >= 0 ? this.extensionRegisteredServers[i] = e : this.extensionRegisteredServers.push(e), n?.tools && this.setToolsCache(r => ({
            ...r,
            [e.identifier]: n.tools ?? []
          })), n?.prompts && this.setPromptsCache(r => ({
            ...r,
            [e.identifier]: n.prompts ?? []
          })), n?.resources && this.setResourcesCache(r => ({
            ...r,
            [e.identifier]: n.resources ?? []
          })), n?.instructions !== void 0 && this.setInstructionsCache(r => ({
            ...r,
            [e.identifier]: n.instructions ?? ""
          })), this.updateServerStatus(e.identifier, n?.status ?? {
            type: "connected"
          });
        }
        clearDeprecatedStoredMcpServers() {
          const e = this.reactiveStorageService.applicationUserPersistentStorage.mcpServers;
          !e || e.length === 0 || (cl(`[MCPService] Clearing ${e.length} deprecated stored MCP servers`), this.reactiveStorageService.setApplicationUserPersistentStorage("mcpServers", []));
        }
        async getUserConfigFilePath() {
          const e = await this.pathService.userHome({
            preferLocal: !1
          });
          return this.uriIdentityService.extUri.joinPath(e, ".cursor", "mcp.json");
        }
        async initializeUserConfiguredServers() {
          cl("[MCPService] Initializing user-configured servers from file");
          try {
            const e = await this.getUserConfigFilePath();
            if (this._store.isDisposed) return;
            const t = fl(e);
            this.userConfigFileWatcher.value = this.fileService.watch(t);
            const n = [...this.userConfiguredServers];
            this.userConfiguredServers = await this._handleMcpConfigFileChange(e, {
              projectManaged: !1
            }, n), cl(`[MCPService] Loaded ${this.userConfiguredServers.length} user-configured servers from file`);
          } catch (e) {
            TS("[MCPService] Error initializing user-configured servers:", e);
          }
        }
        async reset(e = {}) {
          cl("[MCPService] Resetting MCP service");
          const t = this.contextService.getWorkspace().folders;
          this.workspaceFolderWatchers.clear();
          for (const n of t) {
            const i = this.uriIdentityService.extUri.joinPath(n.uri, ".cursor");
            this.workspaceFolderWatchers.add(this.fileService.watch(i));
          }
          await this.refreshProjectManagedServers(), await this.refreshPluginServers("reset"), e.skipUserConfigFile || (await this.initializeUserConfiguredServers()), await this.initializeServers(e.skipUserConfigFile ? "reset_skip_user_config" : "reset");
        }
        async onDidFilesChange(e) {
          let t = !1;
          const n = [],
            i = this.contextService.getWorkspace().folders;
          for (const s of i) {
            const o = this.uriIdentityService.extUri.joinPath(s.uri, ".cursor", "mcp.json");
            this.eventTouchesConfigFile(e, o) && (await this.handleProjectMcpJsonChange(o, s), t = !0, n.push("project_mcp_json_changed"));
          }
          const r = await this.getUserConfigFilePath();
          this.eventTouchesConfigFile(e, r) && (cl(`[MCPService] User config file changed: ${r.toString()}`), await this.initializeUserConfiguredServers(), t = !0, n.push("user_mcp_config_changed")), t && (this._onSettingsChanged.fire(), await this.initializeServers(n));
        }
        eventTouchesConfigFile(e, t) {
          const n = this.uriIdentityService.extUri;
          for (const i of e.rawAdded) if (i.path.length === t.path.length && n.isEqual(i, t)) return !0;
          for (const i of e.rawUpdated) if (i.path.length === t.path.length && n.isEqual(i, t)) return !0;
          for (const i of e.rawDeleted) if (i.path.length <= t.path.length && n.isEqualOrParent(t, i)) return !0;
          return !1;
        }
        async refreshProjectManagedServers() {
          const e = this.contextService.getWorkspace().folders;
          cl("[MCPService] Refreshing project-managed servers", e);
          for (const t of e) {
            const n = this.uriIdentityService.extUri.joinPath(t.uri, ".cursor", "mcp.json");
            try {
              await this.handleProjectMcpJsonChange(n, t);
            } catch (i) {
              TS(`[MCPService] Error loading MCP config from ${n}:`, i);
            }
          }
        }
        async refreshPluginServers(e) {
          const t = this.thirdPartyExtensibilityObservable.get(),
            n = this.experimentsService.checkFeatureGate("enable_cc_plugin_import", {
              disableExposureLog: !1
            });
          cl("[MCPService] Refreshing plugin servers");
          let i = [],
            r = "ok",
            s = 0;
          try {
            const {
              outcome: o,
              servers: a
            } = await this.pluginsProviderService.getPluginMcpServersWithOutcome();
            r = o, s = a.length, i = a.filter(l => t && n || l.pluginSource !== "claude-plugin").map(l => ({
              identifier: l.identifier,
              name: l.name,
              marketplace: l.marketplace,
              marketplaceId: l.marketplaceId,
              type: l.type,
              url: l.url,
              headers: l.headers,
              auth: l.auth,
              ...(l.type === "streamableHttp" && l.placement !== void 0 ? {
                placement: l.placement
              } : {}),
              command: l.command,
              args: l.args,
              env: l.env,
              envFile: l.envFile,
              cwd: l.cwd,
              enabledTools: l.enabledTools,
              projectManaged: !1,
              pluginManaged: !0,
              pluginName: l.pluginName,
              pluginId: l.pluginId
            })), cl("[MCPService] Loaded plugin servers:", i.map(l => l.identifier));
          } catch (o) {
            r = "error", hy(this.structuredLogService, "error", "[MCPService] Error loading plugin servers", o instanceof Error ? o : void 0);
          }
          this.pluginServers = i, this._reportPluginCensus(e, r, s);
        }
        _reportPluginCensus(e, t, n) {
          const i = this.resolveEffectiveServers(),
            r = this.environmentService.remoteAuthority,
            s = {
              trigger: e,
              providerOutcome: t,
              descriptorsReceived: n,
              pluginServersAssigned: this.pluginServers.length,
              defaultServers: this.defaultServers.length,
              userServers: this.userConfiguredServers.length,
              projectServers: this.projectManagedServers.length,
              extensionServers: this.extensionRegisteredServers.length,
              providerServers: this.mcpProviderService.getAllProviders().length,
              effectiveTotal: i.length,
              enabledTotal: i.filter(a => this.isServerEnabled(a)).length,
              remoteAuthorityPrefix: r !== void 0 ? Ent(r) : "local"
            },
            o = [s.providerOutcome, s.descriptorsReceived, s.pluginServersAssigned, s.defaultServers, s.userServers, s.projectServers, s.extensionServers, s.providerServers, s.effectiveTotal, s.enabledTotal, s.remoteAuthorityPrefix].join("|");
          o !== this._lastPluginCensusSignature && (this._lastPluginCensusSignature = o, this.mcpFilesLogger.info(`[MCPService] Plugin MCP census: ${JSON.stringify(s)}`), hy(this.structuredLogService, "info", "[MCPService] Plugin MCP census", void 0, {
            subkey: "plugin_mcp_census",
            event: "mcp_plugin_resolution_census",
            ...s
          }));
        }
        async handleProjectMcpJsonChange(e, t) {
          cl(`[MCPService] Project MCP JSON changed: ${e.toString()}`);
          const n = this.folderToKey(t);
          try {
            const i = this.projectManagedServers.filter(s => s.projectPath === n),
              r = await this._handleMcpConfigFileChange(e, {
                projectManaged: !0,
                projectPath: n
              }, i);
            this.projectManagedServers = this.projectManagedServers.filter(s => !s.projectPath || s.projectPath !== n), this.projectManagedServers.push(...r);
          } catch (i) {
            TS(`[MCPService] Error parsing MCP JSON file: ${e.toString()}`, i);
          }
        }
        computeIdentifier(e) {
          const t = this.computeIdentifierPrefix(e.projectPath);
          return e.extensionId ? `${t}${e.extensionId}-${e.name}` : `${t}${e.name}`;
        }
        computeIdentifierPrefix(e) {
          return e ? `project-${e}-` : "user-";
        }
        async parseMcpServersFromFile(e, t) {
          if (!(await this.fileService.exists(e))) return cl(`[MCPService] MCP config file does not exist: ${e}`), [];
          const i = this.computeIdentifierPrefix(t.projectPath);
          cl(`[MCPService] Using identifier prefix: ${i}`);
          try {
            const r = await this.fileService.readFile(e),
              s = Qit(r.value.toString()),
              o = [];
            if (!s.mcpServers || typeof s.mcpServers != "object" || Array.isArray(s.mcpServers)) {
              const l = "Invalid config: mcpServers must be an object";
              return cl("[MCPService] " + l, s), cl("[MCPService] Setting parsing error for prefix:", i), this.setParsingErrors(u => {
                const h = {
                  ...u,
                  [i]: l
                };
                return cl("[MCPService] New parsing errors:", h), h;
              }), o;
            }
            this.setParsingErrors(l => {
              const {
                [i]: u,
                ...h
              } = l;
              return cl("[MCPService] Cleared parsing error for prefix:", i), cl("[MCPService] Remaining parsing errors:", h), h;
            });
            for (const [l, u] of Object.entries(s.mcpServers)) {
              const h = this.computeIdentifier({
                name: l,
                ...t
              });
              if (!u.command && !u.url) {
                const g = `Server "${l}" must have either a command (for stdio) or url (for SSE)`;
                cl("[MCPService] " + g), this.setParsingErrors(f => ({
                  ...f,
                  [this.computeIdentifierPrefix(t.projectPath)]: g
                }));
                continue;
              }
              const p = Array.isArray(u.enabledTools) ? u.enabledTools.filter(g => typeof g == "string") : void 0;
              if (u.command) {
                if (typeof u.command != "string" || !u.command.trim()) {
                  const f = `Server "${l}" has an invalid command: must be a non-empty string`;
                  cl("[MCPService] " + f), this.setParsingErrors(v => ({
                    ...v,
                    [this.computeIdentifierPrefix(t.projectPath)]: f
                  }));
                  continue;
                }
                const g = {
                  identifier: h,
                  name: l,
                  type: "stdio",
                  env: u.env,
                  envFile: u.envFile,
                  command: u.command,
                  args: u.args,
                  ...t,
                  enabledTools: p
                };
                cl("[MCPService] Adding stdio server:", g), o.push(g);
              } else if (u.url) {
                if (typeof u.url != "string" || !u.url.trim()) {
                  const b = `Server "${l}" has an invalid url: must be a non-empty string`;
                  cl("[MCPService] " + b), this.setParsingErrors(y => ({
                    ...y,
                    [this.computeIdentifierPrefix(t.projectPath)]: b
                  }));
                  continue;
                }
                const g = this.ensureUrlHasProtocol(u.url),
                  f = tS_(u.placement);
                f === void 0 && u.placement !== void 0 && cl(`[MCPService] Server "${l}" declares an unknown placement, ignoring it:`, u.placement);
                const v = {
                  identifier: h,
                  name: l,
                  type: "streamableHttp",
                  url: g,
                  headers: typeof u == "object" && "headers" in u ? u.headers : void 0,
                  auth: typeof u == "object" && "auth" in u ? u.auth : void 0,
                  ...(f !== void 0 ? {
                    placement: f
                  } : {}),
                  ...t,
                  enabledTools: p
                };
                cl("[MCPService] Adding streamableHttp server:", v), o.push(v);
              }
            }
            const a = this.approvedProjectMcpServers.get(),
              c = a.filter(l => {
                if (!l.startsWith(i)) return !0;
                const u = l.includes(":"),
                  h = u ? l.split(":")[0] : l,
                  p = o.find(f => f.identifier === h);
                if (!p) return !1;
                if (!u) return !0;
                const g = this.computeApprovalKey(p);
                return l === g;
              });
            return c.length !== a.length && this.approvedProjectMcpServers.set(c, void 0), o;
          } catch (r) {
            if (r.code !== "FileNotFound") {
              TS("[MCPService] Error parsing MCP config file:", r);
              const s = r instanceof SyntaxError ? `JSON syntax error: ${r.message}` : r instanceof Error ? r.message : String(r);
              cl("[MCPService] Setting parsing error for prefix:", i, s), this.setParsingErrors(o => {
                const a = {
                  ...o,
                  [i]: s
                };
                return cl("[MCPService] New parsing errors:", a), a;
              });
            }
            return [];
          }
        }
        _normalizeInitializeServerReasons(e) {
          const t = (Array.isArray(e) ? e : [e]).map(n => n.trim()).filter(n => n.length > 0);
          return t.length > 0 ? Array.from(new Set(t)) : ["unspecified"];
        }
        async initializeServers(e = "unspecified") {
          if (this._store.isDisposed) return;
          const t = this._normalizeInitializeServerReasons(e);
          if (this.initializeServersPromise) return this.initializeServersRequestedDuringInit = !0, this.pendingInitializeServersReasons = this._normalizeInitializeServerReasons([...this.pendingInitializeServersReasons, ...t]), hy(this.structuredLogService, "info", "[MCPService] initializeServers requested while initialization already in progress", void 0, {
            subkey: "server_init",
            initializeReason: t[0],
            initializeReasons: JSON.stringify(t),
            queuedReasons: JSON.stringify(this.pendingInitializeServersReasons),
            queuedReasonCount: this.pendingInitializeServersReasons.length
          }), this.initializeServersPromise;
          const n = this._normalizeInitializeServerReasons([...this.pendingInitializeServersReasons, ...t]);
          if (this.pendingInitializeServersReasons = [], this.initializeServersRequestedDuringInit = !1, this.initializeServersPromise = this.doInitializeServers(n).finally(() => {
            this.initializeServersPromise = void 0;
          }), await this.initializeServersPromise, this.initializeServersRequestedDuringInit) {
            const i = this.pendingInitializeServersReasons;
            return this.initializeServersRequestedDuringInit = !1, this.pendingInitializeServersReasons = [], this.initializeServers(i);
          }
          this._reconcileMissingDurableSnapshots("initialize_complete").catch(i => {
            TS("[MCPService] Error reconciling missing durable snapshots after initializeServers:", i);
          }), this._initialized || (this._initialized = !0, this._whenInitializedResolve?.(), this._onDidInitialize.fire()), this.reconcileHostedMcpPlacementAfterInit();
        }
        isInitialized() {
          return this._initialized;
        }
        async doInitializeServers(e) {
          hy(this.structuredLogService, "info", "[MCPService] Starting server initialization", void 0, {
            subkey: "server_init",
            initializeReason: e[0] ?? "unspecified",
            initializeReasons: JSON.stringify(e),
            initializeReasonCount: e.length
          }), await this.awaitHostedMcpPlacement(e[0] ?? "unspecified"), await this.deleteShadowedAccountServerClients();
          const t = this.getServers();
          hy(this.structuredLogService, "info", `[MCPService] Found ${t.length} servers on startup`, void 0, {
            subkey: "server_init",
            serverCount: t.length,
            initializeReason: e[0] ?? "unspecified",
            initializeReasons: JSON.stringify(e),
            initializeReasonCount: e.length
          });
          try {
            await this.migrateLegacyApprovals();
          } catch (s) {
            hy(this.structuredLogService, "error", "[MCPService] Error migrating legacy approvals", s instanceof Error ? s : void 0, {
              subkey: "server_init"
            });
          }
          const n = [];
          for (const s of t) {
            if (this.refuseUserDisabledServer(s, "initialize")) continue;
            const o = this.getServerBlockMessage(s);
            if (o) {
              cl(`[MCPService] Server ${s.identifier} is blocked, skipping`), this.updateServerStatus(s.identifier, {
                type: "error",
                error: o
              });
              continue;
            }
            if (!this.isServerEnabled(s) && !this.isMcpProviderServer(s)) {
              cl(`[MCPService] Server ${s.identifier} is disabled, skipping`), this.updateServerStatus(s.identifier, {
                type: "disconnected"
              });
              continue;
            }
            if (s.type === "stdio" && !s.command) {
              VZ(`[MCPService] Missing command for stdio server ${s.identifier}`), this.updateServerStatus(s.identifier, {
                type: "error",
                error: "Missing command for stdio server"
              });
              continue;
            }
            n.push(s);
          }
          cl(`[MCPService] Initializing ${n.length} servers in parallel`);
          const i = n.map(async s => {
            try {
              cl(`[MCPService] Creating client for server: ${s.identifier}`);
              const o = await this.createClientIfNotExists(s);
              return o ? (cl(`[MCPService] Successfully created client for server: ${s.identifier}`), this.successfullyInitializedServers.add(s.identifier)) : cl(`[MCPService] createClient returned false for server: ${s.identifier} (may already be registered)`), {
                server: s,
                success: o
              };
            } catch (o) {
              return hy(this.structuredLogService, "error", `[MCPService] Error initializing server ${s.identifier}`, o instanceof Error ? o : void 0, {
                subkey: "server_init",
                identifier: s.identifier,
                serverName: s.name
              }), this.updateServerStatus(s.identifier, {
                type: "error",
                error: o instanceof Error ? o.message : String(o)
              }), {
                server: s,
                success: !1,
                error: o
              };
            }
          });
          await Promise.allSettled(i);
          const r = this._getPostInitializeRefreshServerIdentifiers(n);
          if (r === void 0 || r.length > 0) try {
            await this.refreshCaches(r === void 0 ? void 0 : {
              serverIdentifiers: r
            });
          } catch (s) {
            hy(this.structuredLogService, "error", "[MCPService] Error refreshing caches after server init", s instanceof Error ? s : void 0, {
              subkey: "server_init"
            });
          }
        }
        _getPostInitializeRefreshServerIdentifiers(e) {
          return e.filter(t => this.isMcpProviderServer(t) && !this._isBrowserProviderServer(t)).map(t => t.identifier);
        }
        _isBrowserProviderServer(e) {
          return e.identifier === qte || e.identifier === uH;
        }
        async handleRemoteExtensionHostLifecycleEvent(e) {
          if (this.environmentService.remoteAuthority) {
            if (e === "register" && !this.hasObservedInitialRemoteExtensionRegistration) {
              this.hasObservedInitialRemoteExtensionRegistration = !0, this.isIgnoringInitialRemoteExtensionHostLifecycleBurst = !0, queueMicrotask(() => {
                this.isIgnoringInitialRemoteExtensionHostLifecycleBurst = !1;
              });
              return;
            }
            if (this.hasObservedInitialRemoteExtensionRegistration && !this.isIgnoringInitialRemoteExtensionHostLifecycleBurst) return this.remoteExtensionHostRefreshPromise ? (this.remoteExtensionHostRefreshRequestedWhileRunning = !0, this.remoteExtensionHostRefreshPromise) : (this.remoteExtensionHostRefreshPromise = (async () => {
              let t = e;
              do this.remoteExtensionHostRefreshRequestedWhileRunning = !1, cl(`[MCPService] Remote extension host lifecycle event (${t}) detected, refreshing MCP servers`), await this.initializeServers(), t = "coalesced"; while (this.remoteExtensionHostRefreshRequestedWhileRunning);
            })().finally(() => {
              this.remoteExtensionHostRefreshPromise = void 0, this.remoteExtensionHostRefreshRequestedWhileRunning = !1;
            }), this.remoteExtensionHostRefreshPromise);
          }
        }
        logRemoteExtensionHostLifecycleError(e, t) {
          hy(this.structuredLogService, "error", `[MCPService] Error handling remote extension ${e} lifecycle event`, t instanceof Error ? t : void 0, {
            subkey: "remote_extension_lifecycle",
            source: e,
            errorMessage: t instanceof Error ? t.message : String(t)
          });
        }
        migrateLegacyOriginMcpBuiltinIdentifier() {
          for (const e of [this.disabledMcpServers, this.disabledGlobalMcpServers]) {
            const t = e.get();
            if (!t.includes(zNo)) continue;
            const n = t.filter(i => i !== zNo);
            n.includes(Ivt.identifier) || n.push(Ivt.identifier), e.set(n, void 0);
          }
        }
        shouldRegisterOriginMcpBuiltinServer() {
          return this.mcpProcessClientFactory !== void 0 && !this.environmentService.remoteAuthority && this.cursorAuthenticationService.isAuthenticated() && !this.adminSettingsService.isOriginDisabledForTeam() && this.experimentsService.checkFeatureGate("origin_mcp", {
            disableExposureLog: !this.experimentsService.hasAuthenticatedStatsigUser()
          });
        }
        reconcileOriginMcpBuiltinServer(e) {
          return this.originMcpReconcileSequence = this.originMcpReconcileSequence.then(async () => {
            let t = !1;
            try {
              const n = this.defaultServers.find(V2_);
              this.shouldRegisterOriginMcpBuiltinServer() ? n || (this.defaultServers = [...this.defaultServers, A8h], this.getServers(), t = !0) : n && (this.defaultServers = this.defaultServers.filter(i => i !== n), this.getServers(), t = !0, await this.deleteClient(n, "origin_mcp_removed"));
            } catch (n) {
              TS("[MCPService] Failed to reconcile Origin MCP server:", n);
            }
            (t || e.startsWith("login_changed_")) && (await this.initializeServers(e));
          }).catch(t => {
            TS("[MCPService] Failed to reconcile Origin MCP server:", t);
          }), this.originMcpReconcileSequence;
        }
        resolveLocalServers() {
          const t = this.mcpProviderService.getAllProviders().map(n => ({
            identifier: n.id,
            name: n.name?.trim() || n.id,
            type: "streamableHttp",
            url: "mcp-provider://" + n.id,
            projectManaged: !1
          }));
          return [...this.defaultServers, ...this.userConfiguredServers, ...this.projectManagedServers, ...this.extensionRegisteredServers, ...this.pluginServers, ...t];
        }
        resolveEffectiveServers() {
          const e = this.resolveLocalServers(),
            t = [...e, ...KUh({
              accountServers: this.accountServers,
              localServers: e
            })];
          return [...this.mcpConfigService.resolveServers({
            servers: t,
            disabledServerIdentifiers: this.useProfileScopedGlobalMcpDisabledState ? [...this.disabledMcpServers.get().filter(n => this.isProjectManagedIdentifier(n)), ...this.disabledGlobalMcpServers.get()] : this.disabledMcpServers.get()
          })];
        }
        getServers() {
          const e = this.resolveEffectiveServers();
          return cl("[MCPService] Getting servers:", e.map(t => ({
            identifier: t.identifier,
            type: t.type,
            command: t.command,
            url: t.url,
            status: this.statusCache()[t.identifier]
          }))), this.setAllServers(e), this.cleanupHiddenDedupeServerRuntimeState(), e;
        }
        _isEverythingProviderManagedServer(e) {
          return !this.isMcpProviderServer(e);
        }
        _isExthostConnectionOwner(e) {
          return !!(!this.isMcpSharedProcessTransportEnabled() || this.isMcpProviderServer(e));
        }
        _isEverythingProviderExthostManagedServer(e) {
          return this._isEverythingProviderManagedServer(e) && !this.shouldUseMcpProcessClient(e.identifier, e);
        }
        _shouldMutateStatusDuringRefreshCaches(e) {
          return this.isMcpSharedProcessTransportEnabled() ? this._isExthostConnectionOwner(e) : !0;
        }
        _isCursorMcpExthostDegradedStatus(e) {
          return e?.type === "degraded" && e.reason === ZNo;
        }
        _handleEverythingProviderCommandChange(e) {
          if (e.command === HI.CreateClient) {
            if (e.state === "unregistered") {
              this._markEverythingProviderServersDegraded();
              return;
            }
            this._queueEverythingProviderRehydrate(e.generation);
          }
        }
        _markEverythingProviderServersDegraded() {
          for (const e of this.getServers()) {
            if (!this._isEverythingProviderExthostManagedServer(e) || !this.isServerEnabled(e) || this.isServerBlocked(e)) continue;
            const t = this.statusCache()[e.identifier];
            t?.type !== "connected" && t?.type !== "initializing" || (this._cursorMcpDegradedServers.add(e.identifier), this.updateServerStatus(e.identifier, {
              type: "degraded",
              reason: ZNo
            }));
          }
        }
        _getEverythingProviderRehydrateCandidates() {
          return this.getServers().filter(e => !this._cursorMcpDegradedServers.has(e.identifier) || !this._isEverythingProviderExthostManagedServer(e) || !this.isServerEnabled(e) || this.isServerBlocked(e) ? !1 : this._isCursorMcpExthostDegradedStatus(this.statusCache()[e.identifier]));
        }
        _queueEverythingProviderRehydrate(e) {
          this._cursorMcpDegradedServers.size !== 0 && (this._everythingProviderRehydrateTargetGeneration = Math.max(this._everythingProviderRehydrateTargetGeneration, e), !this._everythingProviderRehydratePromise && (this._everythingProviderRehydratePromise = this._runEverythingProviderRehydrateLoop().catch(t => {
            TS("[MCPService] Error rehydrating EverythingProvider-managed servers:", t), hy(this.structuredLogService, "error", "[MCPService] Error rehydrating EverythingProvider-managed servers", t instanceof Error ? t : void 0, {
              subkey: "everything_provider_rehydrate"
            });
          }).finally(() => {
            this._everythingProviderRehydratePromise = void 0;
          })));
        }
        async _runEverythingProviderRehydrateLoop() {
          do {
            const e = this._everythingProviderRehydrateTargetGeneration;
            if (await this._rehydrateEverythingProviderServers(), e === this._everythingProviderRehydrateTargetGeneration) return;
          } while (!0);
        }