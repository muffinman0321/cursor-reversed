constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y, Z) {
          super(), this.storageService = e, this.everythingProviderService = t, this.reactiveStorageService = n, this.contextService = i, this.fileService = r, this.uriIdentityService = s, this.environmentService = o, this.pathService = a, this.productService = c, this.notificationService = l, this.composerModesService = u, this.adminSettingsService = h, this.commandService = p, this.pluginsProviderService = g, this.analyticsService = f, this.quickInputService = v, this.configurationResolverService = b, this.cursorAuthenticationService = y, this.experimentsService = w, this.mcpProviderService = E, this.appLayoutService = x, this.browserAutomationService = A, this.configurationService = M, this.composerDataService = D, this.loggerService = L, this.metricsService = O, this.mcpWellKnownDetectionService = F, this.structuredLogService = H, this.extensionService = B, this.workbenchCommandRegistry = G, this.mcpConfigService = j, this.mcpProcessSnapshotFanoutService = q, this.aiServerConfigService = z, this.hostedMcpPlacementService = Y, this.hostedMcpAccountServersService = Z, this.workspaceFolderWatchers = this._register(new We()), this.projectManagedServers = [], this.userConfiguredServers = [], this.extensionRegisteredServers = [], this.defaultServers = [], this.originMcpReconcileSequence = Promise.resolve(), this.pluginServers = [], this.accountServers = [], this.accountServersSequence = Promise.resolve(), this.unshadowedAccountServerIdentifiers = new Set(), this.userConfigFileWatcher = this._register(new on()), this.previouslyKnownServerIds = new Set(), this.KNOWN_SERVER_IDS_KEY = "mcpService.knownServerIds", this.pendingRefreshResolvers = [], this.initializeServersRequestedDuringInit = !1, this.pendingInitializeServersReasons = [], this.createClientPromises = new Map(), this.allServersSignal = $t([]), this.allServers = this.allServersSignal[0], this.setAllServers = this.allServersSignal[1], this.toolsCacheSignal = $t({}), this.toolsCache = this.toolsCacheSignal[0], this.setToolsCache = this.toolsCacheSignal[1], this.promptsCacheSignal = $t({}), this.promptsCache = this.promptsCacheSignal[0], this.setPromptsCache = this.promptsCacheSignal[1], this.resourcesCacheSignal = $t({}), this.resourcesCache = this.resourcesCacheSignal[0], this.setResourcesCache = this.resourcesCacheSignal[1], this.instructionsCacheSignal = $t({}), this.instructionsCache = this.instructionsCacheSignal[0], this.setInstructionsCache = this.instructionsCacheSignal[1], this.statusCacheSignal = $t({}), this.statusCache = this.statusCacheSignal[0], this.setStatusCache = this.statusCacheSignal[1], this.progressCacheSignal = $t({}), this.progressCache = this.progressCacheSignal[0], this.setProgressCache = this.progressCacheSignal[1], this.parsingErrorsSignal = $t({}), this.parsingErrors = this.parsingErrorsSignal[0], this.setParsingErrors = this.parsingErrorsSignal[1], this.elicitationRequestsCacheSignal = B8h, this.elicitationRequestsCache = this.elicitationRequestsCacheSignal[0], this.setElicitationRequestsCache = this.elicitationRequestsCacheSignal[1], this.ownedElicitationRequestIds = new Set(), this.ownedLeaseElicitationToolCallIds = new Set(), this.leaseElicitationHandlers = F8h, this._onDidChangeServerStatus = this._register(new be()), this.onDidChangeServerStatus = this._onDidChangeServerStatus.event, this.lastReconciledDisabledGlobalMcpServers = [], this._onSettingsChanged = this._register(new be()), this.onSettingsChanged = this._onSettingsChanged.event, this._onDidInitialize = this._register(new be()), this.onDidInitialize = this._onDidInitialize.event, this._initialized = !1, this.mcpClientProviders = new Map(), this.mcpProcessRoutedServerIds = new Set(), this._durableSnapshots = new Map(), this._onDidChangeMcpSnapshots = this._register(new be()), this.onDidChangeMcpSnapshots = this._onDidChangeMcpSnapshots.event, this._durableSnapshotGeneration = 0, this._hasReceivedAnySnapshots = !1, this._cursorMcpDegradedServers = new Set(), this._everythingProviderRehydrateTargetGeneration = 0, this._windowedCounters = bz._freshWindowedCounters(), this.successfullyInitializedServers = new Set(), this.hasObservedInitialRemoteExtensionRegistration = !1, this.isIgnoringInitialRemoteExtensionHostLifecycleBurst = !1, this.remoteExtensionHostRefreshRequestedWhileRunning = !1, this.snapshotWatchdogs = this._register(new fo()), this.serverIncarnationIds = new Map(), this.lastDeleteReasons = new Map(), this.statusEnteredAtMs = new Map(), this.sharedOAuthFanoutQueues = new Map(), this.recentExternalSharedOAuthFanoutAtMs = new Map(), this.sharedOAuthFanoutServiceInstanceId = `${Date.now()}-${Math.random().toString(36).slice(2)}`, this.hostedMcpPlacementChangedDuringInit = !1, this.mcpWorkbenchServerLoggers = this._register(new fo()), this.defaultAuthResolver = {
            resolve: async ue => {
              let de;
              try {
                de = new URL(ue).hostname;
              } catch {
                return;
              }
              if (de === "mcp.slack.com") {
                const pe = this.experimentsService.getDynamicConfigParam("slack_mcp_client_id", "clientId", {
                  disableExposureLog: !1
                });
                return pe ? {
                  CLIENT_ID: pe
                } : void 0;
              }
              if (de === "setup.shopify.com") {
                const pe = this.experimentsService.getDynamicConfigParam("shopify_mcp_client_id", "clientId", {
                  disableExposureLog: !1
                });
                return pe ? {
                  CLIENT_ID: pe
                } : void 0;
              }
            }
          }, this.metricsService.increment({
            stat: "mcp.session_start"
          }), this._shouldEmitCoalesceMetrics = this.experimentsService.checkFeatureGate("mcp_coalesce_metrics_sampling", {
            disableExposureLog: !1
          }), this._metaMcpToolEnabled = this.experimentsService.checkFeatureGate("meta_mcp_tool", {
            disableExposureLog: !1
          }), vw_(this.experimentsService.checkFeatureGate("mcp_structured_logging", {
            disableExposureLog: !1
          }));
          const X = ue => this.workbenchCommandRegistry.registerCommand(ue);
          this.whenInitialized = new Promise(ue => {
            this._whenInitializedResolve = ue;
          }), this.mcpFilesLogger = this._register(this.loggerService.createLogger("workbench.mcp.files", {
            name: "MCP Logs",
            hidden: !1
          })), this.mcpOAuthLogger = this._register(this.loggerService.createLogger("workbench.mcp.oauth", {
            name: "MCP OAuth",
            hidden: !1
          })), this._mcpAllowlistLogger = this._register(this.loggerService.createLogger("workbench.mcp.allowlist", {
            name: "MCP Allowlist",
            hidden: !1
          })), this._logAllowlist("info", "[MCPService] MCP Allowlist logger initialized."), this.adminMcpRuntimePolicyFingerprint = this.getAdminMcpRuntimePolicyFingerprint(), this.disabledMcpServers = this._register(Rh(this.storageService, "disabledMcpServers")), this.disabledGlobalMcpServers = this._register(Rh(this.storageService, "disabledGlobalMcpServers")), this.migrateLegacyOriginMcpBuiltinIdentifier(), this.approvedProjectMcpServers = this._register(Rh(this.storageService, "approvedProjectMcpServers")), this.thirdPartyExtensibilityObservable = this._register(Rh(this.storageService, "thirdPartyExtensibilityEnabled")), this.useProfileScopedGlobalMcpDisabledState = this.experimentsService.checkFeatureGate("mcp_profile_scoped_global_disabled_state", {
            disableExposureLog: !1
          }), this.useProfileScopedGlobalMcpDisabledState && (this.dropLegacyWorkspaceDisabledGlobalMcpServers(), this.lastReconciledDisabledGlobalMcpServers = this.disabledGlobalMcpServers.get(), this._register(KO(this.disabledGlobalMcpServers, ue => {
            const de = this.lastReconciledDisabledGlobalMcpServers;
            this.lastReconciledDisabledGlobalMcpServers = ue, this.reconcileDisabledGlobalMcpServersChange(de, ue);
          }))), this._register(KO(this.thirdPartyExtensibilityObservable, () => {
            cl("[MCPService] thirdPartyExtensibilityEnabled changed, refreshing plugin servers"), this.refreshPluginServers("third_party_extensibility_changed").then(() => this.initializeServers("third_party_extensibility_changed"));
          })), this.loginChangedListener = ue => {
            this.reconcileOriginMcpBuiltinServer(ue ? "login_changed_logged_in" : "login_changed_logged_out");
          };
          const K = yn.as(p2.JSONContribution);
          K.registerSchema(a8h, l8h), K.registerSchema(c8h, u8h), this.initializePlaywrightProtection(), this.initializePreviouslyKnownServerIds(), this._register(this.contextService.onDidChangeWorkspaceFolders(() => this.reset({
            skipUserConfigFile: !0
          }))), this._register(this.fileService.onDidFilesChange(ue => this.onDidFilesChange(ue))), this._register(this.mcpProviderService.onDidChangeProviders(() => {
            cl("[MCPService] MCP providers changed, refreshing servers and caches"), this.mcpClientProviders.clear(), this.mcpProcessRoutedServerIds.clear(), this.initializeServers("mcp_providers_changed");
          })), this._register(this.everythingProviderService.onDidChangeCommandProvider(ue => {
            this._handleEverythingProviderCommandChange(ue);
          })), this._register(this.mcpConfigService.onDidChangeSelection(ue => {
            const de = new Set(ue.nextSelectedServers.map(pe => pe.identifier));
            for (const pe of ue.previousSelectedServers) de.has(pe.identifier) || this.removeHiddenDedupeServerRuntimeState(pe, "dedupe_mcp_servers_selection_changed");
            this.getServers();
            for (const pe of ue.nextSelectedServers) this.isServerEnabled(pe) && !this.isServerBlocked(pe) && this.createClientIfNotExists(pe);
            this._onSettingsChanged.fire();
          })), this.cursorAuthenticationService.addLoginChangedListener(this.loginChangedListener), this._register({
            dispose: () => {
              this.cursorAuthenticationService.removeLoginChangedListener(this.loginChangedListener);
            }
          }), this._register(this.cursorAuthenticationService.onDidChangeTeamIds(() => {
            this.initializeServers("team_ids_changed");
          })), this._register(this.adminSettingsService.onDidChange(() => {
            this.handleAdminMcpRuntimePolicyChange().catch(() => {}), this.reconcileOriginMcpBuiltinServer("admin_settings_changed");
          })), this._register(this.hostedMcpPlacementService.onDidChangeSnapshot(() => {
            this.onDidChangeHostedMcpPlacement();
          })), this.environmentService.remoteAuthority === void 0 && (this.accountServers = [...this.hostedMcpAccountServersService.servers], this._register(this.hostedMcpAccountServersService.onDidChangeServers(ue => {
            this.accountServersSequence = this.accountServersSequence.then(() => this.onDidChangeAccountServers(ue)).catch(de => TS("[MCPService] Error applying account MCP servers:", de));
          }))), this._register(this.experimentsService.onDidChangeGates(ue => {
            (ue.changedGates === void 0 || ue.changedGates.has(r2o) || ue.changedGates.has(ATt)) && this.handleAdminMcpRuntimePolicyChange().catch(() => {}), (ue.changedGates === void 0 || ue.changedGates.has("meta_mcp_tool")) && (this._metaMcpToolEnabled = this.experimentsService.checkFeatureGate("meta_mcp_tool", {
              disableExposureLog: !1
            })), (ue.changedGates === void 0 || ue.changedGates.has("origin_mcp")) && this.reconcileOriginMcpBuiltinServer("origin_mcp_gate_changed");
          })), this._register(this.storageService.onDidChangeValue(0, void 0, this._store)(ue => {
            ue.external && this.handleSharedOAuthFanoutStorageChange(ue.key);
          })), this._register(this.extensionService.onDidRegisterExtensions(() => {
            this.handleRemoteExtensionHostLifecycleEvent("register").catch(ue => {
              this.logRemoteExtensionHostLifecycleError("register", ue);
            });
          })), this._register(this.extensionService.onDidChangeExtensionsStatus(() => {
            this.handleRemoteExtensionHostLifecycleEvent("status").catch(ue => {
              this.logRemoteExtensionHostLifecycleError("status", ue);
            });
          })), It.fromObservableLight(this.disabledMcpServers)(() => this._onSettingsChanged.fire()), It.fromObservableLight(this.disabledGlobalMcpServers)(() => this._onSettingsChanged.fire()), It.fromObservableLight(this.approvedProjectMcpServers)(() => this._onSettingsChanged.fire()), this._register(X({
            id: "mcp.updateStatus",
            handler: (ue, de) => {
              if (!de || !de.identifier || !de.status) return;
              const pe = this.getServers().find(fe => fe.identifier === de.identifier);
              if (pe && !this._isExthostConnectionOwner(pe)) {
                this.logMcpServerFile(de.identifier, "debug", `[MCPService] Ignoring exthost status update for process-routed server: ${de.identifier}`, de.status);
                return;
              }
              if (cl(`[MCPService] Received status update from command: ${de.identifier}`, de.status), de.status.type === "needsAuth" && this.statusCache()[de.identifier]?.type !== "needsAuth") {
                const me = de.reason ?? "status_update";
                this.recordOAuthNeedsAuthMetric(me), this._logOAuth("info", `[MCPService] Server entered needsAuth: ${de.identifier} (cause=${me})`, void 0, {
                  identifier: de.identifier,
                  cause: me
                });
              }
              this.updateServerStatus(de.identifier, de.status);
            }
          }));
          const Q = (ue, de) => {
            this.updateServerStatus(ue, de);
          };
          this._register(X({
            id: "mcp.needsAuth",
            handler: (ue, de) => {
              const pe = this.getServers().find(me => me.identifier === de.identifier);
              if (pe && !this._isExthostConnectionOwner(pe)) {
                this.logMcpServerFile(de.identifier, "debug", `[MCPService] Ignoring exthost needsAuth update for process-routed server: ${de.identifier}`);
                return;
              }
              this.statusCache()[de.identifier]?.type !== "needsAuth" && (this.recordOAuthNeedsAuthMetric("mcp_needs_auth_command"), this._logOAuth("info", `[MCPService] Server entered needsAuth via command: ${de.identifier} (cause=mcp_needs_auth_command)`, void 0, {
                identifier: de.identifier,
                cause: "mcp_needs_auth_command"
              })), Q(de.identifier, {
                type: "needsAuth",
                authorizationUrl: de.authorizationUrl
              });
            }
          })), this._register(X({
            id: "mcp.oauthStorageCleared",
            handler: (ue, de) => {
              !de || !de.identifier || !de.reason || (this.recordOAuthStateClearMetric("oauth_storage_cleared", "success", {
                detail: de.reason
              }), this._logOAuth("warn", `[MCPService] OAuth storage cleared for server: ${de.identifier} (reason=${de.reason})`, void 0, {
                identifier: de.identifier,
                reason: de.reason
              }));
            }
          })), this._register(X({
            id: "mcp.oauthRefreshFailed",
            handler: (ue, de) => {
              !de || !de.identifier || !de.path || (this.metricsService.increment({
                stat: "mcp.oauth_refresh_failed",
                tags: {
                  path: de.path,
                  error_name: de.errorName ?? "unknown",
                  is_oauth_error: String(de.isOAuthError ?? !1)
                }
              }), this._logOAuth("warn", `[MCPService] OAuth refresh failed: ${de.identifier} (path=${de.path}, error=${de.errorName ?? "unknown"}: ${de.errorMessage ?? "no message"})`, void 0, {
                identifier: de.identifier,
                path: de.path,
                errorName: de.errorName,
                errorMessage: de.errorMessage,
                isOAuthError: de.isOAuthError
              }));
            }
          })), this._register(X({
            id: "mcp.diskKVSetIfAbsent",
            handler: async (ue, de, pe) => this.storageService.cursorDiskKVSetIfAbsent(de, pe)
          })), this._register(X({
            id: "mcp.diskKVReplaceIfEquals",
            handler: async (ue, de, pe, fe) => this.storageService.cursorDiskKVReplaceIfEquals(de, pe, fe)
          })), this._register(X({
            id: "mcp.diskKVDelete",
            handler: async (ue, de, pe) => this.storageService.cursorDiskKVDelete(de, pe)
          })), this._register(X({
            id: "mcp.diskKVGet",
            handler: async (ue, de) => this.storageService.cursorDiskKVGet(de)
          })), this._register(X({
            id: "mcp.reloadClient",
            handler: async (ue, de) => {
              if (!de || !de.identifier) {
                TS("[MCPService] mcp.reloadClient called without identifier");
                return;
              }
              cl(`[MCPService] Received reload client command for: ${de.identifier}`);
              try {
                await this.reloadClient(de.identifier);
              } catch (pe) {
                TS(`[MCPService] Error reloading client ${de.identifier}:`, pe);
              }
            }
          })), this._register(X({
            id: "mcp.progressNotification",
            handler: async (ue, de) => {
              cl(`[MCPService] Received progress notification for: ${de.progressToken}`, de.notification), this.setProgressCache(pe => ({
                ...pe,
                [de.progressToken]: de.notification
              }));
            }
          }));
          const te = async () => {
            cl("[MCPService] plugins changed, refreshing plugin servers");
            try {
              await this.refreshPluginServers("plugins_changed"), await this.initializeServers("plugins_changed");
            } catch (ue) {
              hy(this.structuredLogService, "error", "[MCPService] Error refreshing plugin servers on plugins change", ue instanceof Error ? ue : void 0);
            }
          };
          this._register(this.pluginsProviderService.onDidPluginsChange(te)), this._register(this.pluginsProviderService.onDidPluginsChangeWithoutRefetch(te)), this._register(this.pluginsProviderService.onDidPluginsCacheChange(() => {
            this.mcpWellKnownDetectionService.preResolveServerIcons(this.allServers().filter(ue => ue.pluginManaged));
          }));
          const {
            dispose: ee
          } = kD(ue => (sn(() => {
            this.mcpWellKnownDetectionService.preResolveServerIcons(this.allServers());
          }), {
            dispose: ue
          }));
          this._register({
            dispose: ee
          }), this._register(X({
            id: "mcp.elicitationRequest",
            handler: async (ue, de) => (cl(`[MCPService] Received elicitation request: ${de.request.message}`), new Promise(pe => {
              const fe = me => {
                cl(`[MCPService] Sending elicitation response for request ${de.request.id}: ${me.action}`), this.commandService.executeCommand("mcp.elicitationResponse", {
                  requestId: de.request.id,
                  response: me
                }).catch(Ce => VZ(`[MCPService] Error sending elicitation response for request ${de.request.id}: ${Ce instanceof Error ? Ce.message : String(Ce)}`)), pe(me);
              };
              this.storeOwnedElicitationRequest(de.request.id, {
                ...de.request,
                resolve: fe
              });
            }))
          })), this._register(X({
            id: "mcp.leaseElicitationRequest",
            handler: async (ue, de) => {
              cl(`[MCPService] Received lease elicitation request for toolCallId: ${de.toolCallId}`);
              const pe = this.leaseElicitationHandlers.get(de.toolCallId);
              if (!pe) return VZ(`[MCPService] No lease handler found for toolCallId: ${de.toolCallId}, declining`), {
                action: "decline"
              };
              try {
                const fe = {
                    id: `lease-${de.toolCallId}-${Date.now()}`,
                    message: de.request.message,
                    requestedSchema: de.request.requestedSchema
                  },
                  me = await pe(fe);
                return cl(`[MCPService] Lease handler returned: ${me.action}`), this.leaseElicitationHandlers.has(de.toolCallId) ? me : (cl("[MCPService] Handler unregistered during elicitation, returning decline"), {
                  action: "decline"
                });
              } catch (fe) {
                return TS("[MCPService] Lease handler error:", fe), {
                  action: "decline"
                };
              }
            }
          })), this.clearDeprecatedStoredMcpServers(), this.reset();
          let ne;
          const {
            dispose: oe
          } = kD(ue => (sn(() => {
            const pe = lE().browserFeatures;
            ne !== void 0 && ne !== pe && (hy(this.structuredLogService, "info", "[MCPService] Browser features setting changed", void 0, {
              subkey: "browser_mcp",
              previousValue: String(ne),
              newValue: String(pe)
            }), this._onSettingsChanged.fire()), ne = pe;
          }), {
            dispose: ue
          }));
          this._register({
            dispose: oe
          });
          let ce;
          const {
            dispose: le
          } = kD(ue => (sn(() => {
            const de = this.reactiveStorageService.applicationUserPersistentStorage.lastBrowserConnectionMode;
            ce !== void 0 && ce !== de && (hy(this.structuredLogService, "info", "[MCPService] Browser connection mode changed", void 0, {
              subkey: "browser_mcp",
              previousMode: String(ce),
              newMode: String(de)
            }), this._onSettingsChanged.fire()), ce = de;
          }), {
            dispose: ue
          }));
          this._register({
            dispose: le
          });
        }
        static _freshWindowedCounters() {
          return {
            reconnects: 0,
            disconnects: 0,
            errors: 0,
            toolCallSuccesses: 0,
            toolCallFailures: 0
          };
        }
        isMcpOAuthFanoutEnabled() {
          return this.environmentService.remoteAuthority !== void 0 ? !0 : !(this.mcpProcessClientFactory !== void 0 || this.mcpProcessSnapshotFanoutService.isSharedProcessSessionCommitted());
        }
        getSharedOAuthFanoutStorageKey(e) {
          return `${JNo}${e}`;
        }
        isSharedOAuthFanoutStorageKey(e) {
          return e.startsWith(JNo);
        }
        pruneStaleSharedOAuthFanoutStorageEvents(e = Date.now()) {
          for (const t of this.storageService.keys(0, 1)) {
            if (!this.isSharedOAuthFanoutStorageKey(t)) continue;
            const n = this.parseSharedOAuthFanoutStorageEvent(this.storageService.get(t, 0));
            (!n || e - n.emittedAtMs > M8h) && this.storageService.remove(t, 0);
          }
        }
        publishSharedOAuthFanoutEvent(e) {
          if (this.shouldSuppressSharedOAuthFanoutRebroadcast(e)) {
            this._logOAuth("info", "[MCPService] Shared OAuth fanout rebroadcast suppressed", void 0, {
              serverUrl: hEe(e.serverUrl),
              change: e.change,
              sourceIdentifier: e.sourceIdentifier,
              sourceWorkspaceId: e.sourceWorkspaceId,
              debounceMs: e2o
            });
            return;
          }
          const t = Date.now(),
            n = {
              eventId: `${t}-${Math.random().toString(36).slice(2)}`,
              serverUrl: e.serverUrl,
              change: e.change,
              sourceIdentifier: e.sourceIdentifier,
              sourceWorkspaceId: e.sourceWorkspaceId,
              sourceServiceInstanceId: this.sharedOAuthFanoutServiceInstanceId,
              cause: e.cause,
              saveKind: e.saveKind,
              emittedAtMs: t
            };
          this.lastProcessedSharedOAuthFanoutEventId = n.eventId, this.pruneStaleSharedOAuthFanoutStorageEvents(t), this.storageService.store(this.getSharedOAuthFanoutStorageKey(n.eventId), JSON.stringify(n), 0, 1);
        }
        getSharedOAuthFanoutDebounceKey(e) {
          return `${hEe(e.serverUrl)}::${e.change}`;
        }
        shouldSuppressSharedOAuthFanoutRebroadcast(e) {
          const t = this.getSharedOAuthFanoutDebounceKey(e),
            n = Date.now(),
            i = this.recentExternalSharedOAuthFanoutAtMs.get(t);
          return i === void 0 ? !1 : n - i > e2o ? (this.recentExternalSharedOAuthFanoutAtMs.delete(t), !1) : !0;
        }
        enqueueSharedOAuthFanout(e) {
          const t = hEe(e.serverUrl),
            i = (this.sharedOAuthFanoutQueues.get(t) ?? Promise.resolve()).catch(() => {}).then(async () => {
              this.publishSharedOAuthFanoutEvent(e), await this.handleSharedOAuthStateChanged({
                serverUrl: e.serverUrl,
                change: e.change,
                sourceIdentifier: e.sourceIdentifier,
                sourceWorkspaceId: e.sourceWorkspaceId,
                sourceServiceInstanceId: this.sharedOAuthFanoutServiceInstanceId,
                cause: e.cause,
                saveKind: e.saveKind
              });
            }).catch(r => {
              this._logOAuth("warn", "[MCPService] Shared OAuth fanout queue failed", r, {
                serverUrl: t,
                change: e.change,
                sourceIdentifier: e.sourceIdentifier,
                sourceWorkspaceId: e.sourceWorkspaceId
              });
            });
          this.sharedOAuthFanoutQueues.set(t, i), i.finally(() => {
            this.sharedOAuthFanoutQueues.get(t) === i && this.sharedOAuthFanoutQueues.delete(t);
          });
        }
        parseSharedOAuthFanoutStorageEvent(e) {
          if (e) try {
            const t = JSON.parse(e);
            return typeof t.eventId != "string" || typeof t.serverUrl != "string" || typeof t.change != "string" || typeof t.sourceServiceInstanceId != "string" || typeof t.emittedAtMs != "number" ? void 0 : t;
          } catch {
            return;
          }
        }
        async handleSharedOAuthFanoutStorageChange(e) {
          if (!this.isMcpOAuthFanoutEnabled() || !this.isSharedOAuthFanoutStorageKey(e)) return;
          const t = this.parseSharedOAuthFanoutStorageEvent(this.storageService.get(e, 0));
          if (!(!t || t.eventId === this.lastProcessedSharedOAuthFanoutEventId)) {
            if (t.sourceServiceInstanceId === this.sharedOAuthFanoutServiceInstanceId) {
              this.lastProcessedSharedOAuthFanoutEventId = t.eventId;
              return;
            }
            this.lastProcessedSharedOAuthFanoutEventId = t.eventId, this.recentExternalSharedOAuthFanoutAtMs.set(this.getSharedOAuthFanoutDebounceKey(t), Date.now());
            try {
              await this.handleSharedOAuthStateChanged({
                serverUrl: t.serverUrl,
                change: t.change,
                sourceIdentifier: t.sourceIdentifier,
                sourceWorkspaceId: t.sourceWorkspaceId,
                sourceServiceInstanceId: t.sourceServiceInstanceId,
                cause: t.cause,
                saveKind: t.saveKind
              });
            } catch (n) {
              this._logOAuth("warn", "[MCPService] Shared OAuth fanout storage handler failed", n, {
                serverUrl: hEe(t.serverUrl),
                change: t.change,
                sourceIdentifier: t.sourceIdentifier,
                sourceWorkspaceId: t.sourceWorkspaceId
              });
            }
          }
        }
        initializePlaywrightProtection() {
          const t = !this.experimentsService.checkFeatureGate("playwright_autorun", {
              disableExposureLog: !1
            }),
            n = this.reactiveStorageService.applicationUserPersistentStorage.composerState;
          n.playwrightProtection !== t && !n.userManuallyChangedPlaywrightProtection && this.reactiveStorageService.setApplicationUserPersistentStorage("composerState", "playwrightProtection", t);
        }
        async getProvider() {
          return await this.everythingProviderService.waitForCommandEverythingProvider(YNo, HI.CreateClient);
        }
        _getMcpIpcTimeouts() {
          const e = this.experimentsService.getDynamicConfig("mcp_ipc_timeouts", {
            disableExposureLog: !1
          });
          return {
            metadataTimeoutMs: BNo(e.metadata_timeout_ms, _sr.metadataTimeoutMs),
            lifecycleTimeoutMs: BNo(e.lifecycle_timeout_ms, _sr.lifecycleTimeoutMs),
            recoveryPerRetryTimeoutMs: BNo(e.recovery_per_retry_timeout_ms, _sr.recoveryPerRetryTimeoutMs)
          };
        }
        isMcpProviderServer(e) {
          return e.url?.startsWith("mcp-provider://") ?? !1;
        }
        shouldSkipBrowserServer(e) {
          const t = e.identifier === qte,
            n = e.identifier === uH;
          if (!t && !n) return !1;
          const i = this.reactiveStorageService?.applicationUserPersistentStorage?.lastBrowserConnectionMode;
          let r;
          if (n) r = "deprecated";else if (!lE().browserFeatures) r = "browser_features_disabled";else {
            const o = _Ne(i);
            o === "editor" && t ? r = void 0 : o === "none" && t && (r = `connection_mode_${String(o)}`);
          }
          if (r !== this._lastBrowserSkipReason) {
            const s = this._lastBrowserSkipReason;
            this._lastBrowserSkipReason = r, hy(this.structuredLogService, "debug", `[MCPService] Browser server skip reason changed: ${s ?? "none"} -> ${r ?? "none"}`, void 0, {
              subkey: "browser_mcp",
              identifier: e.identifier,
              reason: r ?? "none",
              previousReason: s ?? "none"
            });
          }
          return r !== void 0;
        }
        async getMcpClient(e, t, n) {
          const i = () => this._getMcpIpcTimeouts(),
            r = n ?? this.getServers().find(u => u.identifier === e),
            s = this.mcpProviderService.getAllProviders().some(u => u.id === e),
            o = !s && this.shouldUseMcpProcessClient(e, r),
            a = this.mcpClientProviders.get(e);
          if (a) {
            if (!this.mcpProcessRoutedServerIds.has(e) || o) return a;
            this.mcpClientProviders.delete(e), this.createClientPromises.delete(e), this.mcpProcessRoutedServerIds.delete(e), await a.deleteClient("mcp_process_route_disabled");
          }
          let c;
          if (s) {
            cl(`[MCPService] Using MCP provider service for server: ${e}`);
            try {
              c = new P8h(this.mcpProviderService, e, i);
            } catch {
              cl(`[MCPService] Falling back to everything provider service for server: ${e}`), c = new i2o(this.everythingProviderService, this.metricsService, this.environmentService.remoteAuthority ? "remote" : "local", e, i, t);
            }
            this.mcpProcessRoutedServerIds.delete(e);
          } else if (o && this.mcpProcessClientFactory) {
            cl(`[MCPService] Using shared MCP process client for server: ${e}`);
            const u = r?.projectPath ? this.contextService.getWorkspace().folders.find(p => this.folderToKey(p) === r.projectPath) : void 0,
              h = this.contextService.getWorkspace().folders.map(p => p.uri.fsPath);
            c = this.mcpProcessClientFactory({
              serverId: e,
              serverName: t,
              projectScopeHash: this.getMcpProcessProjectScopeHash(r),
              projectFsPath: u?.uri.fsPath,
              workspaceFolderFsPaths: h
            }), this.mcpProcessRoutedServerIds.add(e);
          } else cl(`[MCPService] Using everything provider service for server: ${e}`), c = new i2o(this.everythingProviderService, this.metricsService, this.environmentService.remoteAuthority ? "remote" : "local", e, i, t), this.mcpProcessRoutedServerIds.delete(e);
          const l = new b4n({
            client: c,
            serverId: e,
            shouldAttemptRecoveryConservative: () => this.successfullyInitializedServers.has(e),
            shouldAttemptRecoveryForToolCall: () => this.successfullyInitializedServers.has(e) || this._serverHasDurableSnapshotTools(e),
            getTimeouts: i,
            recreateClient: () => this._selfHealRecreateClient(e),
            reloadClientAfterFailedRecreate: () => this._selfHealReloadAfterFailedRecreate(e, o),
            onRecoverySuccess: () => this.successfullyInitializedServers.add(e),
            onRecoveryFailure: () => this.successfullyInitializedServers.delete(e)
          });
          return this.mcpClientProviders.set(e, l), l;
        }
        async _selfHealRecreateClient(e) {
          const t = this.getServers().find(n => n.identifier === e);
          return t ? this.createClient(t) : !1;
        }
        async _selfHealReloadAfterFailedRecreate(e, t) {
          const n = this.getServers().find(s => s.identifier === e);
          if (!n) return;
          if (this.refuseUserDisabledServer(n, "self_heal")) return {
            success: !1,
            connected: !1,
            statusType: "disconnected",
            error: "Server is disabled"
          };
          const i = await this.resolveServerVariables(n),
            r = this.getResolvedServerBlockMessage(i);
          return r ? (this.updateServerStatus(e, {
            type: "error",
            error: r
          }), {
            success: !1,
            connected: !1,
            statusType: "error",
            error: r
          }) : t ? this._ensureConnectedWithResolvedServer(n, i, "self_healing") : this._reloadClientWithResolvedServer(n, i);
        }
        hasMcpProviderForServerId(e) {
          return this.mcpProviderService.getAllProviders().some(t => t.id === e);
        }
        async _waitForMcpProviderRegistration(e, t) {
          if (this.hasMcpProviderForServerId(e)) return;
          const n = new We();
          try {
            await new Promise((i, r) => {
              const s = n.add(Wre(t));
              n.add(s.token.onCancellationRequested(() => r(new Error("Tool call was cancelled")))), n.add(this.mcpProviderService.onDidChangeProviders(() => {
                this.hasMcpProviderForServerId(e) && i();
              })), nl(() => r(new Error(`Server not found: ${e} (MCP provider did not re-register within ${XNo}ms)`)), XNo, n);
            });
          } finally {
            n.dispose();
          }
        }
        isMcpSharedProcessTransportEnabled() {
          return this.mcpProcessClientFactory !== void 0;
        }
        isMcpProcessEligibleServer(e) {
          return !!e && !this.environmentService.remoteAuthority && !this.isMcpProviderServer(e) && !this.hasMcpProviderForServerId(e.identifier);
        }
        shouldUseMcpProcessClient(e, t) {
          return this.mcpProcessClientFactory ? (t ??= this.getServers().find(n => n.identifier === e), this.isMcpProcessEligibleServer(t)) : !1;
        }
        shouldUseMcpProcessOutput(e) {
          return this.shouldUseMcpProcessClient(e.identifier, e);
        }
        getHostedMcpWithholdMessage(e, t) {
          const n = e.type === "streamableHttp",
            i = t?.skipUnresolvedUrls && e.url?.includes("${") ? void 0 : e.url,
            r = this.hostedMcpPlacementService.withholdReason({
              identifier: e.identifier,
              url: i,
              isHttp: n,
              declaredPlacement: e.placement
            });
          return r === void 0 ? void 0 : VKt[r];
        }