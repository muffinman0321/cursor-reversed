async onDidChangeAccountServers(t) {
          const e = this.accountServers,
            n = [...this.hostedMcpAccountServersService.servers];
          this.accountServers = n;
          const i = new Set(this.resolveLocalServers().map(o => o.identifier)),
            r = new Map(n.map(o => [o.identifier, o])),
            s = new Set(t.unlistedIdentifiers);
          for (const o of e) {
            if (i.has(o.identifier)) continue;
            const a = r.get(o.identifier),
              l = a !== void 0 && this.computeServerConfigHash(a) !== this.computeServerConfigHash(o);
            a !== void 0 && !l || (vu(`[MCPService] Account server ${l ? "changed" : "left"}, deleting its client: ${o.identifier}`), await this.deleteClient(o, l ? "config_server_modified" : "config_server_removed"), (l || s.has(o.identifier)) && (await this.clearServerOAuthState(o.identifier, l ? "config_server_modified" : "config_server_removed", o)));
          }
          this.getServers(), this._onSettingsChanged.fire(), await this.initializeServers("account_servers_changed");
        }
        async deleteShadowedAccountServerClients() {
          const t = this.unshadowedAccountServerIdentifiers,
            e = b6f({
              accountServers: this.accountServers,
              localServers: this.resolveLocalServers()
            });
          this.unshadowedAccountServerIdentifiers = new Set(e.map(n => n.identifier));
          for (const n of this.accountServers) t.has(n.identifier) && !this.unshadowedAccountServerIdentifiers.has(n.identifier) && (vu(`[MCPService] A local definition now runs account server ${n.identifier}; deleting its client`), await this.deleteClient(n, "account_server_shadowed"));
        }
        onDidChangeHostedMcpPlacement() {
          if (!this._initialized) {
            this.hostedMcpPlacementChangedDuringInit = !0;
            return;
          }
          this.reEvaluateBlockedServers().catch(t => {
            tw("[MCPService] Error re-evaluating Hosted MCP placement:", t);
          });
        }
        reconcileHostedMcpPlacementAfterInit() {
          this.hostedMcpPlacementChangedDuringInit && (this.hostedMcpPlacementChangedDuringInit = !1, this.reEvaluateBlockedServers().catch(t => {
            tw("[MCPService] Error re-evaluating Hosted MCP placement after initialization:", t);
          }));
        }
        async refreshHostedMcpPlacementForReload(t) {
          t.type !== "streamableHttp" || !this.hostedMcpPlacementService.isRoutingEnabled() || (await Xd(this.hostedMcpPlacementService.refresh("mcp_server_reload", {
            force: !0
          }), Aie._HOSTED_MCP_PLACEMENT_INITIAL_FETCH_TIMEOUT_MS));
        }
        async awaitHostedMcpPlacement(t) {
          if (!this.hostedMcpPlacementService.isRoutingEnabled()) return;
          const e = this.hostedMcpPlacementService.refresh(`mcp_servers_initialized:${t}`, {
            localHttpRowsKey: RQk(this.resolveEffectiveServers().filter(n => n.accountManaged === void 0).map(n => ({
              identifier: n.identifier,
              url: n.url,
              isHttp: n.type === "streamableHttp" && !this.isMcpProviderServer(n)
            })))
          });
          this.hostedMcpPlacementService.isPlacementKnown || (await Xd(e, Aie._HOSTED_MCP_PLACEMENT_INITIAL_FETCH_TIMEOUT_MS));
        }
        getMcpProcessProjectScopeHash(t) {
          if (!(!t?.projectManaged || !t.projectPath)) return dps(this.contextService.getWorkspace().id, t.projectPath);
        }
        getMcpProcessRouteChangingServerIds() {
          return new Set(this.getServers().filter(t => this.isMcpProcessEligibleServer(t)).map(t => t.identifier));
        }
        setMcpProcessClientFactory(t) {
          this.mcpProcessClientFactory !== t && (this.mcpProcessClientFactory = t, this.resetMcpProcessRouting("mcp_process_client_factory_changed"), this.reconcileOriginMcpBuiltinServer("mcp_process_client_factory_changed"));
        }
        resetMcpProcessRouting(t) {
          const e = new Set([...this.mcpProcessRoutedServerIds, ...this.getMcpProcessRouteChangingServerIds()]);
          if (e.size !== 0) {
            for (const n of e) {
              const i = this.mcpClientProviders.get(n);
              this.mcpProcessRoutedServerIds.delete(n), this.mcpClientProviders.delete(n), this.createClientPromises.delete(n), this.successfullyInitializedServers.delete(n), this._durableSnapshots.delete(n), this._cursorMcpDegradedServers.delete(n), this.statusEnteredAtMs.delete(n), this.lastDeleteReasons.set(n, t), this._nextServerIncarnationId(n), this._clearSnapshotWatchdog(n, "replaced"), this.clearServerStatus(n), i && i.deleteClient(t).catch(r => {
                tw(`[MCPService] Error deleting cached client after MCP process routing reset for ${n}:`, r);
              });
            }
            this.setToolsCache(n => this.omitServerIds(n, e)), this.setPromptsCache(n => this.omitServerIds(n, e)), this.setResourcesCache(n => this.omitServerIds(n, e)), this.setInstructionsCache(n => this.omitServerIds(n, e)), this._onDidChangeMcpSnapshots.fire(Array.from(e)), this._initialized && this.initializeServers(t).catch(n => {
              tw("[MCPService] Error reinitializing servers after MCP process routing reset:", n);
            });
          }
        }
        omitServerIds(t, e) {
          const n = {};
          for (const [i, r] of Object.entries(t)) e.has(i) || (n[i] = r);
          return n;
        }
        cleanupHiddenDedupeServerRuntimeState() {
          const t = [],
            e = new Set();
          for (const r of this.mcpConfigService.getFullMCPServerState()) {
            if (!r.isGrouped) continue;
            const s = new Set(r.selectedServerIdentifiers);
            for (const o of r.servers) s.has(o.identifier) || e.has(o.identifier) || !this.hasMcpServerRuntimeState(o.identifier) || (t.push(o), e.add(o.identifier));
          }
          if (t.length === 0) return;
          const n = "dedupe_mcp_servers_hidden_duplicate",
            i = new Set();
          for (const r of t) this.removeHiddenDedupeServerRuntimeState(r, n), i.add(r.identifier);
          i.size !== 0 && (this.setToolsCache(r => this.omitServerIds(r, i)), this.setPromptsCache(r => this.omitServerIds(r, i)), this.setResourcesCache(r => this.omitServerIds(r, i)), this.setInstructionsCache(r => this.omitServerIds(r, i)), this._onDidChangeMcpSnapshots.fire(Array.from(i)));
        }
        hasMcpServerRuntimeState(t) {
          return this.mcpClientProviders.has(t) || this.createClientPromises.has(t) || this.successfullyInitializedServers.has(t) || this._durableSnapshots.has(t) || this._cursorMcpDegradedServers.has(t) || Object.prototype.hasOwnProperty.call(this.statusCache(), t) || Object.prototype.hasOwnProperty.call(this.toolsCache(), t) || Object.prototype.hasOwnProperty.call(this.promptsCache(), t) || Object.prototype.hasOwnProperty.call(this.resourcesCache(), t) || Object.prototype.hasOwnProperty.call(this.instructionsCache(), t);
        }
        removeHiddenDedupeServerRuntimeState(t, e) {
          const n = this.mcpClientProviders.get(t.identifier);
          this.mcpClientProviders.delete(t.identifier), this.mcpProcessRoutedServerIds.delete(t.identifier), this.createClientPromises.delete(t.identifier), this.successfullyInitializedServers.delete(t.identifier), this._durableSnapshots.delete(t.identifier), this._cursorMcpDegradedServers.delete(t.identifier), this.statusEnteredAtMs.delete(t.identifier), this.lastDeleteReasons.set(t.identifier, e), this._nextServerIncarnationId(t.identifier), this._clearSnapshotWatchdog(t.identifier, "delete_client"), this.clearServerStatus(t.identifier), this.clearElicitationRequestsForServer(t.identifier), n && n.deleteClient(e).catch(i => {
            tw(`[MCPService] Error deleting hidden duplicate MCP client ${t.identifier}:`, i), Ok(this.structuredLogService, "error", "[MCPService] Error deleting hidden duplicate MCP client", i instanceof Error ? i : void 0, {
              subkey: "delete_client",
              identifier: t.identifier
            });
          });
        }
        _injectTestClient(t, e, n) {
          this.mcpClientProviders.set(t.identifier, e);
          const i = this.extensionRegisteredServers.findIndex(r => r.identifier === t.identifier);
          i >= 0 ? this.extensionRegisteredServers[i] = t : this.extensionRegisteredServers.push(t), n?.tools && this.setToolsCache(r => ({
            ...r,
            [t.identifier]: n.tools ?? []
          })), n?.prompts && this.setPromptsCache(r => ({
            ...r,
            [t.identifier]: n.prompts ?? []
          })), n?.resources && this.setResourcesCache(r => ({
            ...r,
            [t.identifier]: n.resources ?? []
          })), n?.instructions !== void 0 && this.setInstructionsCache(r => ({
            ...r,
            [t.identifier]: n.instructions ?? ""
          })), this.updateServerStatus(t.identifier, n?.status ?? {
            type: "connected"
          });
        }
        clearDeprecatedStoredMcpServers() {
          const t = this.reactiveStorageService.applicationUserPersistentStorage.mcpServers;
          !t || t.length === 0 || (vu(`[MCPService] Clearing ${t.length} deprecated stored MCP servers`), this.reactiveStorageService.setApplicationUserPersistentStorage("mcpServers", []));
        }
        async getUserConfigFilePath() {
          const t = await this.pathService.userHome({
            preferLocal: !1
          });
          return this.uriIdentityService.extUri.joinPath(t, ".cursor", "mcp.json");
        }
        async initializeUserConfiguredServers() {
          vu("[MCPService] Initializing user-configured servers from file");
          try {
            const t = await this.getUserConfigFilePath();
            if (this._store.isDisposed) return;
            const e = Dc(t);
            this.userConfigFileWatcher.value = this.fileService.watch(e);
            const n = [...this.userConfiguredServers];
            this.userConfiguredServers = await this._handleMcpConfigFileChange(t, {
              projectManaged: !1
            }, n), vu(`[MCPService] Loaded ${this.userConfiguredServers.length} user-configured servers from file`);
          } catch (t) {
            tw("[MCPService] Error initializing user-configured servers:", t);
          }
        }
        async reset(t = {}) {
          vu("[MCPService] Resetting MCP service");
          const e = this.contextService.getWorkspace().folders;
          this.workspaceFolderWatchers.clear();
          for (const n of e) {
            const i = this.uriIdentityService.extUri.joinPath(n.uri, ".cursor");
            this.workspaceFolderWatchers.add(this.fileService.watch(i));
          }
          await this.refreshProjectManagedServers(), await this.refreshPluginServers("reset"), t.skipUserConfigFile || (await this.initializeUserConfiguredServers()), await this.initializeServers(t.skipUserConfigFile ? "reset_skip_user_config" : "reset");
        }
        async onDidFilesChange(t) {
          let e = !1;
          const n = [],
            i = this.contextService.getWorkspace().folders;
          for (const s of i) {
            const o = this.uriIdentityService.extUri.joinPath(s.uri, ".cursor", "mcp.json");
            this.eventTouchesConfigFile(t, o) && (await this.handleProjectMcpJsonChange(o, s), e = !0, n.push("project_mcp_json_changed"));
          }
          const r = await this.getUserConfigFilePath();
          this.eventTouchesConfigFile(t, r) && (vu(`[MCPService] User config file changed: ${r.toString()}`), await this.initializeUserConfiguredServers(), e = !0, n.push("user_mcp_config_changed")), e && (this._onSettingsChanged.fire(), await this.initializeServers(n));
        }
        eventTouchesConfigFile(t, e) {
          const n = this.uriIdentityService.extUri;
          for (const i of t.rawAdded) if (i.path.length === e.path.length && n.isEqual(i, e)) return !0;
          for (const i of t.rawUpdated) if (i.path.length === e.path.length && n.isEqual(i, e)) return !0;
          for (const i of t.rawDeleted) if (i.path.length <= e.path.length && n.isEqualOrParent(e, i)) return !0;
          return !1;
        }
        async refreshProjectManagedServers() {
          const t = this.contextService.getWorkspace().folders;
          vu("[MCPService] Refreshing project-managed servers", t);
          for (const e of t) {
            const n = this.uriIdentityService.extUri.joinPath(e.uri, ".cursor", "mcp.json");
            try {
              await this.handleProjectMcpJsonChange(n, e);
            } catch (i) {
              tw(`[MCPService] Error loading MCP config from ${n}:`, i);
            }
          }
        }
        async refreshPluginServers(t) {
          const e = this.thirdPartyExtensibilityObservable.get(),
            n = this.experimentsService.checkFeatureGate("enable_cc_plugin_import", {
              disableExposureLog: !1
            });
          vu("[MCPService] Refreshing plugin servers");
          let i = [],
            r = "ok",
            s = 0;
          try {
            const {
              outcome: o,
              servers: a
            } = await this.pluginsProviderService.getPluginMcpServersWithOutcome();
            r = o, s = a.length, i = a.filter(c => e && n || c.pluginSource !== "claude-plugin").map(c => ({
              identifier: c.identifier,
              name: c.name,
              marketplace: c.marketplace,
              marketplaceId: c.marketplaceId,
              type: c.type,
              url: c.url,
              headers: c.headers,
              auth: c.auth,
              ...(c.type === "streamableHttp" && c.placement !== void 0 ? {
                placement: c.placement
              } : {}),
              command: c.command,
              args: c.args,
              env: c.env,
              envFile: c.envFile,
              cwd: c.cwd,
              enabledTools: c.enabledTools,
              projectManaged: !1,
              pluginManaged: !0,
              pluginName: c.pluginName,
              pluginId: c.pluginId
            })), vu("[MCPService] Loaded plugin servers:", i.map(c => c.identifier));
          } catch (o) {
            r = "error", Ok(this.structuredLogService, "error", "[MCPService] Error loading plugin servers", o instanceof Error ? o : void 0);
          }
          this.pluginServers = i, this._reportPluginCensus(t, r, s);
        }
        _reportPluginCensus(t, e, n) {
          const i = this.resolveEffectiveServers(),
            r = this.environmentService.remoteAuthority,
            s = {
              trigger: t,
              providerOutcome: e,
              descriptorsReceived: n,
              pluginServersAssigned: this.pluginServers.length,
              defaultServers: this.defaultServers.length,
              userServers: this.userConfiguredServers.length,
              projectServers: this.projectManagedServers.length,
              extensionServers: this.extensionRegisteredServers.length,
              providerServers: this.mcpProviderService.getAllProviders().length,
              effectiveTotal: i.length,
              enabledTotal: i.filter(a => this.isServerEnabled(a)).length,
              remoteAuthorityPrefix: r !== void 0 ? e4e(r) : "local"
            },
            o = [s.providerOutcome, s.descriptorsReceived, s.pluginServersAssigned, s.defaultServers, s.userServers, s.projectServers, s.extensionServers, s.providerServers, s.effectiveTotal, s.enabledTotal, s.remoteAuthorityPrefix].join("|");
          o !== this._lastPluginCensusSignature && (this._lastPluginCensusSignature = o, this.mcpFilesLogger.info(`[MCPService] Plugin MCP census: ${JSON.stringify(s)}`), Ok(this.structuredLogService, "info", "[MCPService] Plugin MCP census", void 0, {
            subkey: "plugin_mcp_census",
            event: "mcp_plugin_resolution_census",
            ...s
          }));
        }
        async handleProjectMcpJsonChange(t, e) {
          vu(`[MCPService] Project MCP JSON changed: ${t.toString()}`);
          const n = this.folderToKey(e);
          try {
            const i = this.projectManagedServers.filter(s => s.projectPath === n),
              r = await this._handleMcpConfigFileChange(t, {
                projectManaged: !0,
                projectPath: n
              }, i);
            this.projectManagedServers = this.projectManagedServers.filter(s => !s.projectPath || s.projectPath !== n), this.projectManagedServers.push(...r);
          } catch (i) {
            tw(`[MCPService] Error parsing MCP JSON file: ${t.toString()}`, i);
          }
        }
        computeIdentifier(t) {
          const e = this.computeIdentifierPrefix(t.projectPath);
          return t.extensionId ? `${e}${t.extensionId}-${t.name}` : `${e}${t.name}`;
        }
        computeIdentifierPrefix(t) {
          return t ? `project-${t}-` : "user-";
        }
        async parseMcpServersFromFile(t, e) {
          if (!(await this.fileService.exists(t))) return vu(`[MCPService] MCP config file does not exist: ${t}`), [];
          const i = this.computeIdentifierPrefix(e.projectPath);
          vu(`[MCPService] Using identifier prefix: ${i}`);
          try {
            const r = await this.fileService.readFile(t),
              s = sIt(r.value.toString()),
              o = [];
            if (!s.mcpServers || typeof s.mcpServers != "object" || Array.isArray(s.mcpServers)) {
              const c = "Invalid config: mcpServers must be an object";
              return vu("[MCPService] " + c, s), vu("[MCPService] Setting parsing error for prefix:", i), this.setParsingErrors(u => {
                const d = {
                  ...u,
                  [i]: c
                };
                return vu("[MCPService] New parsing errors:", d), d;
              }), o;
            }
            this.setParsingErrors(c => {
              const {
                [i]: u,
                ...d
              } = c;
              return vu("[MCPService] Cleared parsing error for prefix:", i), vu("[MCPService] Remaining parsing errors:", d), d;
            });
            for (const [c, u] of Object.entries(s.mcpServers)) {
              const d = this.computeIdentifier({
                name: c,
                ...e
              });
              if (!u.command && !u.url) {
                const p = `Server "${c}" must have either a command (for stdio) or url (for SSE)`;
                vu("[MCPService] " + p), this.setParsingErrors(f => ({
                  ...f,
                  [this.computeIdentifierPrefix(e.projectPath)]: p
                }));
                continue;
              }
              const h = Array.isArray(u.enabledTools) ? u.enabledTools.filter(p => typeof p == "string") : void 0;
              if (u.command) {
                if (typeof u.command != "string" || !u.command.trim()) {
                  const f = `Server "${c}" has an invalid command: must be a non-empty string`;
                  vu("[MCPService] " + f), this.setParsingErrors(g => ({
                    ...g,
                    [this.computeIdentifierPrefix(e.projectPath)]: f
                  }));
                  continue;
                }
                const p = {
                  identifier: d,
                  name: c,
                  type: "stdio",
                  env: u.env,
                  envFile: u.envFile,
                  command: u.command,
                  args: u.args,
                  ...e,
                  enabledTools: h
                };
                vu("[MCPService] Adding stdio server:", p), o.push(p);
              } else if (u.url) {
                if (typeof u.url != "string" || !u.url.trim()) {
                  const _ = `Server "${c}" has an invalid url: must be a non-empty string`;
                  vu("[MCPService] " + _), this.setParsingErrors(b => ({
                    ...b,
                    [this.computeIdentifierPrefix(e.projectPath)]: _
                  }));
                  continue;
                }
                const p = this.ensureUrlHasProtocol(u.url),
                  f = BGk(u.placement);
                f === void 0 && u.placement !== void 0 && vu(`[MCPService] Server "${c}" declares an unknown placement, ignoring it:`, u.placement);
                const g = {
                  identifier: d,
                  name: c,
                  type: "streamableHttp",
                  url: p,
                  headers: typeof u == "object" && "headers" in u ? u.headers : void 0,
                  auth: typeof u == "object" && "auth" in u ? u.auth : void 0,
                  ...(f !== void 0 ? {
                    placement: f
                  } : {}),
                  ...e,
                  enabledTools: h
                };
                vu("[MCPService] Adding streamableHttp server:", g), o.push(g);
              }
            }
            const a = this.approvedProjectMcpServers.get(),
              l = a.filter(c => {
                if (!c.startsWith(i)) return !0;
                const u = c.includes(":"),
                  d = u ? c.split(":")[0] : c,
                  h = o.find(f => f.identifier === d);
                if (!h) return !1;
                if (!u) return !0;
                const p = this.computeApprovalKey(h);
                return c === p;
              });
            return l.length !== a.length && this.approvedProjectMcpServers.set(l, void 0), o;
          } catch (r) {
            if (r.code !== "FileNotFound") {
              tw("[MCPService] Error parsing MCP config file:", r);
              const s = r instanceof SyntaxError ? `JSON syntax error: ${r.message}` : r instanceof Error ? r.message : String(r);
              vu("[MCPService] Setting parsing error for prefix:", i, s), this.setParsingErrors(o => {
                const a = {
                  ...o,
                  [i]: s
                };
                return vu("[MCPService] New parsing errors:", a), a;
              });
            }
            return [];
          }
        }
        _normalizeInitializeServerReasons(t) {
          const e = (Array.isArray(t) ? t : [t]).map(n => n.trim()).filter(n => n.length > 0);
          return e.length > 0 ? Array.from(new Set(e)) : ["unspecified"];
        }
        async initializeServers(t = "unspecified") {
          if (this._store.isDisposed) return;
          const e = this._normalizeInitializeServerReasons(t);
          if (this.initializeServersPromise) return this.initializeServersRequestedDuringInit = !0, this.pendingInitializeServersReasons = this._normalizeInitializeServerReasons([...this.pendingInitializeServersReasons, ...e]), Ok(this.structuredLogService, "info", "[MCPService] initializeServers requested while initialization already in progress", void 0, {
            subkey: "server_init",
            initializeReason: e[0],
            initializeReasons: JSON.stringify(e),
            queuedReasons: JSON.stringify(this.pendingInitializeServersReasons),
            queuedReasonCount: this.pendingInitializeServersReasons.length
          }), this.initializeServersPromise;
          const n = this._normalizeInitializeServerReasons([...this.pendingInitializeServersReasons, ...e]);
          if (this.pendingInitializeServersReasons = [], this.initializeServersRequestedDuringInit = !1, this.initializeServersPromise = this.doInitializeServers(n).finally(() => {
            this.initializeServersPromise = void 0;
          }), await this.initializeServersPromise, this.initializeServersRequestedDuringInit) {
            const i = this.pendingInitializeServersReasons;
            return this.initializeServersRequestedDuringInit = !1, this.pendingInitializeServersReasons = [], this.initializeServers(i);
          }
          this._reconcileMissingDurableSnapshots("initialize_complete").catch(i => {
            tw("[MCPService] Error reconciling missing durable snapshots after initializeServers:", i);
          }), this._initialized || (this._initialized = !0, this._whenInitializedResolve?.(), this._onDidInitialize.fire()), this.reconcileHostedMcpPlacementAfterInit();
        }
        isInitialized() {
          return this._initialized;
        }
        async doInitializeServers(t) {
          Ok(this.structuredLogService, "info", "[MCPService] Starting server initialization", void 0, {
            subkey: "server_init",
            initializeReason: t[0] ?? "unspecified",
            initializeReasons: JSON.stringify(t),
            initializeReasonCount: t.length
          }), await this.awaitHostedMcpPlacement(t[0] ?? "unspecified"), await this.deleteShadowedAccountServerClients();
          const e = this.getServers();
          Ok(this.structuredLogService, "info", `[MCPService] Found ${e.length} servers on startup`, void 0, {
            subkey: "server_init",
            serverCount: e.length,
            initializeReason: t[0] ?? "unspecified",
            initializeReasons: JSON.stringify(t),
            initializeReasonCount: t.length
          });
          try {
            await this.migrateLegacyApprovals();
          } catch (s) {
            Ok(this.structuredLogService, "error", "[MCPService] Error migrating legacy approvals", s instanceof Error ? s : void 0, {
              subkey: "server_init"
            });
          }
          const n = [];
          for (const s of e) {
            if (this.refuseUserDisabledServer(s, "initialize")) continue;
            const o = this.getServerBlockMessage(s);
            if (o) {
              vu(`[MCPService] Server ${s.identifier} is blocked, skipping`), this.updateServerStatus(s.identifier, {
                type: "error",
                error: o
              });
              continue;
            }
            if (!this.isServerEnabled(s) && !this.isMcpProviderServer(s)) {
              vu(`[MCPService] Server ${s.identifier} is disabled, skipping`), this.updateServerStatus(s.identifier, {
                type: "disconnected"
              });
              continue;
            }
            if (s.type === "stdio" && !s.command) {
              Cle(`[MCPService] Missing command for stdio server ${s.identifier}`), this.updateServerStatus(s.identifier, {
                type: "error",
                error: "Missing command for stdio server"
              });
              continue;
            }
            n.push(s);
          }
          vu(`[MCPService] Initializing ${n.length} servers in parallel`);
          const i = n.map(async s => {
            try {
              vu(`[MCPService] Creating client for server: ${s.identifier}`);
              const o = await this.createClientIfNotExists(s);
              return o ? (vu(`[MCPService] Successfully created client for server: ${s.identifier}`), this.successfullyInitializedServers.add(s.identifier)) : vu(`[MCPService] createClient returned false for server: ${s.identifier} (may already be registered)`), {
                server: s,
                success: o
              };
            } catch (o) {
              return Ok(this.structuredLogService, "error", `[MCPService] Error initializing server ${s.identifier}`, o instanceof Error ? o : void 0, {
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
            Ok(this.structuredLogService, "error", "[MCPService] Error refreshing caches after server init", s instanceof Error ? s : void 0, {
              subkey: "server_init"
            });
          }
        }
        _getPostInitializeRefreshServerIdentifiers(t) {
          return t.filter(e => this.isMcpProviderServer(e) && !this._isBrowserProviderServer(e)).map(e => e.identifier);
        }
        _isBrowserProviderServer(t) {
          return t.identifier === jpe || t.identifier === bX;
        }
        async handleRemoteExtensionHostLifecycleEvent(t) {
          if (this.environmentService.remoteAuthority) {
            if (t === "register" && !this.hasObservedInitialRemoteExtensionRegistration) {
              this.hasObservedInitialRemoteExtensionRegistration = !0, this.isIgnoringInitialRemoteExtensionHostLifecycleBurst = !0, queueMicrotask(() => {
                this.isIgnoringInitialRemoteExtensionHostLifecycleBurst = !1;
              });
              return;
            }
            if (this.hasObservedInitialRemoteExtensionRegistration && !this.isIgnoringInitialRemoteExtensionHostLifecycleBurst) return this.remoteExtensionHostRefreshPromise ? (this.remoteExtensionHostRefreshRequestedWhileRunning = !0, this.remoteExtensionHostRefreshPromise) : (this.remoteExtensionHostRefreshPromise = (async () => {
              let e = t;
              do this.remoteExtensionHostRefreshRequestedWhileRunning = !1, vu(`[MCPService] Remote extension host lifecycle event (${e}) detected, refreshing MCP servers`), await this.initializeServers(), e = "coalesced"; while (this.remoteExtensionHostRefreshRequestedWhileRunning);
            })().finally(() => {
              this.remoteExtensionHostRefreshPromise = void 0, this.remoteExtensionHostRefreshRequestedWhileRunning = !1;
            }), this.remoteExtensionHostRefreshPromise);
          }
        }
        logRemoteExtensionHostLifecycleError(t, e) {
          Ok(this.structuredLogService, "error", `[MCPService] Error handling remote extension ${t} lifecycle event`, e instanceof Error ? e : void 0, {
            subkey: "remote_extension_lifecycle",
            source: t,
            errorMessage: e instanceof Error ? e.message : String(e)
          });
        }
        migrateLegacyOriginMcpBuiltinIdentifier() {
          for (const t of [this.disabledMcpServers, this.disabledGlobalMcpServers]) {
            const e = t.get();
            if (!e.includes(Xyl)) continue;
            const n = e.filter(i => i !== Xyl);
            n.includes(P9t.identifier) || n.push(P9t.identifier), t.set(n, void 0);
          }
        }
        shouldRegisterOriginMcpBuiltinServer() {
          return this.mcpProcessClientFactory !== void 0 && !this.environmentService.remoteAuthority && this.cursorAuthenticationService.isAuthenticated() && !this.adminSettingsService.isOriginDisabledForTeam() && this.experimentsService.checkFeatureGate("origin_mcp", {
            disableExposureLog: !this.experimentsService.hasAuthenticatedStatsigUser()
          });
        }
        reconcileOriginMcpBuiltinServer(t) {
          return this.originMcpReconcileSequence = this.originMcpReconcileSequence.then(async () => {
            let e = !1;
            try {
              const n = this.defaultServers.find(ll0);
              this.shouldRegisterOriginMcpBuiltinServer() ? n || (this.defaultServers = [...this.defaultServers, e5f], this.getServers(), e = !0) : n && (this.defaultServers = this.defaultServers.filter(i => i !== n), this.getServers(), e = !0, await this.deleteClient(n, "origin_mcp_removed"));
            } catch (n) {
              tw("[MCPService] Failed to reconcile Origin MCP server:", n);
            }
            (e || t.startsWith("login_changed_")) && (await this.initializeServers(t));
          }).catch(e => {
            tw("[MCPService] Failed to reconcile Origin MCP server:", e);
          }), this.originMcpReconcileSequence;
        }
        resolveLocalServers() {
          const e = this.mcpProviderService.getAllProviders().map(n => ({
            identifier: n.id,
            name: n.name?.trim() || n.id,
            type: "streamableHttp",
            url: "mcp-provider://" + n.id,
            projectManaged: !1
          }));
          return [...this.defaultServers, ...this.userConfiguredServers, ...this.projectManagedServers, ...this.extensionRegisteredServers, ...this.pluginServers, ...e];
        }
        resolveEffectiveServers() {
          const t = this.resolveLocalServers(),
            e = [...t, ...b6f({
              accountServers: this.accountServers,
              localServers: t
            })];
          return [...this.mcpConfigService.resolveServers({
            servers: e,
            disabledServerIdentifiers: this.useProfileScopedGlobalMcpDisabledState ? [...this.disabledMcpServers.get().filter(n => this.isProjectManagedIdentifier(n)), ...this.disabledGlobalMcpServers.get()] : this.disabledMcpServers.get()
          })];
        }
        getServers() {
          const t = this.resolveEffectiveServers();
          return vu("[MCPService] Getting servers:", t.map(e => ({
            identifier: e.identifier,
            type: e.type,
            command: e.command,
            url: e.url,
            status: this.statusCache()[e.identifier]
          }))), this.setAllServers(t), this.cleanupHiddenDedupeServerRuntimeState(), t;
        }
        _isEverythingProviderManagedServer(t) {
          return !this.isMcpProviderServer(t);
        }
        _isExthostConnectionOwner(t) {
          return !!(!this.isMcpSharedProcessTransportEnabled() || this.isMcpProviderServer(t));
        }
        _isEverythingProviderExthostManagedServer(t) {
          return this._isEverythingProviderManagedServer(t) && !this.shouldUseMcpProcessClient(t.identifier, t);
        }
        _shouldMutateStatusDuringRefreshCaches(t) {
          return this.isMcpSharedProcessTransportEnabled() ? this._isExthostConnectionOwner(t) : !0;
        }
        _isCursorMcpExthostDegradedStatus(t) {
          return t?.type === "degraded" && t.reason === e1l;
        }
        _handleEverythingProviderCommandChange(t) {
          if (t.command === CP.CreateClient) {
            if (t.state === "unregistered") {
              this._markEverythingProviderServersDegraded();
              return;
            }
            this._queueEverythingProviderRehydrate(t.generation);
          }
        }
        _markEverythingProviderServersDegraded() {
          for (const t of this.getServers()) {
            if (!this._isEverythingProviderExthostManagedServer(t) || !this.isServerEnabled(t) || this.isServerBlocked(t)) continue;
            const e = this.statusCache()[t.identifier];
            e?.type !== "connected" && e?.type !== "initializing" || (this._cursorMcpDegradedServers.add(t.identifier), this.updateServerStatus(t.identifier, {
              type: "degraded",
              reason: e1l
            }));
          }
        }
        _getEverythingProviderRehydrateCandidates() {
          return this.getServers().filter(t => !this._cursorMcpDegradedServers.has(t.identifier) || !this._isEverythingProviderExthostManagedServer(t) || !this.isServerEnabled(t) || this.isServerBlocked(t) ? !1 : this._isCursorMcpExthostDegradedStatus(this.statusCache()[t.identifier]));
        }
        _queueEverythingProviderRehydrate(t) {
          this._cursorMcpDegradedServers.size !== 0 && (this._everythingProviderRehydrateTargetGeneration = Math.max(this._everythingProviderRehydrateTargetGeneration, t), !this._everythingProviderRehydratePromise && (this._everythingProviderRehydratePromise = this._runEverythingProviderRehydrateLoop().catch(e => {
            tw("[MCPService] Error rehydrating EverythingProvider-managed servers:", e), Ok(this.structuredLogService, "error", "[MCPService] Error rehydrating EverythingProvider-managed servers", e instanceof Error ? e : void 0, {
              subkey: "everything_provider_rehydrate"
            });
          }).finally(() => {
            this._everythingProviderRehydratePromise = void 0;
          })));
        }
        async _runEverythingProviderRehydrateLoop() {
          do {
            const t = this._everythingProviderRehydrateTargetGeneration;
            if (await this._rehydrateEverythingProviderServers(), t === this._everythingProviderRehydrateTargetGeneration) return;
          } while (!0);
        }