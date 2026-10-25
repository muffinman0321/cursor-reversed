constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W, z) {
          super(), this.storageService = t, this.everythingProviderService = e, this.reactiveStorageService = n, this.contextService = i, this.fileService = r, this.uriIdentityService = s, this.environmentService = o, this.pathService = a, this.productService = l, this.notificationService = c, this.composerModesService = u, this.adminSettingsService = d, this.commandService = h, this.pluginsProviderService = p, this.analyticsService = f, this.quickInputService = g, this.configurationResolverService = _, this.cursorAuthenticationService = b, this.experimentsService = y, this.mcpProviderService = S, this.appLayoutService = k, this.browserAutomationService = w, this.configurationService = T, this.composerDataService = I, this.loggerService = A, this.metricsService = P, this.mcpWellKnownDetectionService = M, this.structuredLogService = N, this.extensionService = O, this.workbenchCommandRegistry = U, this.mcpConfigService = j, this.mcpProcessSnapshotFanoutService = $, this.aiServerConfigService = H, this.hostedMcpPlacementService = W, this.hostedMcpAccountServersService = z, this.workspaceFolderWatchers = this._register(new Pt()), this.projectManagedServers = [], this.userConfiguredServers = [], this.extensionRegisteredServers = [], this.defaultServers = [], this.originMcpReconcileSequence = Promise.resolve(), this.pluginServers = [], this.accountServers = [], this.accountServersSequence = Promise.resolve(), this.unshadowedAccountServerIdentifiers = new Set(), this.userConfigFileWatcher = this._register(new ei()), this.previouslyKnownServerIds = new Set(), this.KNOWN_SERVER_IDS_KEY = "mcpService.knownServerIds", this.pendingRefreshResolvers = [], this.initializeServersRequestedDuringInit = !1, this.pendingInitializeServersReasons = [], this.createClientPromises = new Map(), this.allServersSignal = Yt([]), this.allServers = this.allServersSignal[0], this.setAllServers = this.allServersSignal[1], this.toolsCacheSignal = Yt({}), this.toolsCache = this.toolsCacheSignal[0], this.setToolsCache = this.toolsCacheSignal[1], this.promptsCacheSignal = Yt({}), this.promptsCache = this.promptsCacheSignal[0], this.setPromptsCache = this.promptsCacheSignal[1], this.resourcesCacheSignal = Yt({}), this.resourcesCache = this.resourcesCacheSignal[0], this.setResourcesCache = this.resourcesCacheSignal[1], this.instructionsCacheSignal = Yt({}), this.instructionsCache = this.instructionsCacheSignal[0], this.setInstructionsCache = this.instructionsCacheSignal[1], this.statusCacheSignal = Yt({}), this.statusCache = this.statusCacheSignal[0], this.setStatusCache = this.statusCacheSignal[1], this.progressCacheSignal = Yt({}), this.progressCache = this.progressCacheSignal[0], this.setProgressCache = this.progressCacheSignal[1], this.parsingErrorsSignal = Yt({}), this.parsingErrors = this.parsingErrorsSignal[0], this.setParsingErrors = this.parsingErrorsSignal[1], this.elicitationRequestsCacheSignal = c5f, this.elicitationRequestsCache = this.elicitationRequestsCacheSignal[0], this.setElicitationRequestsCache = this.elicitationRequestsCacheSignal[1], this.ownedElicitationRequestIds = new Set(), this.ownedLeaseElicitationToolCallIds = new Set(), this.leaseElicitationHandlers = l5f, this._onDidChangeServerStatus = this._register(new Ze()), this.onDidChangeServerStatus = this._onDidChangeServerStatus.event, this.lastReconciledDisabledGlobalMcpServers = [], this._onSettingsChanged = this._register(new Ze()), this.onSettingsChanged = this._onSettingsChanged.event, this._onDidInitialize = this._register(new Ze()), this.onDidInitialize = this._onDidInitialize.event, this._initialized = !1, this.mcpClientProviders = new Map(), this.mcpProcessRoutedServerIds = new Set(), this._durableSnapshots = new Map(), this._onDidChangeMcpSnapshots = this._register(new Ze()), this.onDidChangeMcpSnapshots = this._onDidChangeMcpSnapshots.event, this._durableSnapshotGeneration = 0, this._hasReceivedAnySnapshots = !1, this._cursorMcpDegradedServers = new Set(), this._everythingProviderRehydrateTargetGeneration = 0, this._windowedCounters = Aie._freshWindowedCounters(), this.successfullyInitializedServers = new Set(), this.hasObservedInitialRemoteExtensionRegistration = !1, this.isIgnoringInitialRemoteExtensionHostLifecycleBurst = !1, this.remoteExtensionHostRefreshRequestedWhileRunning = !1, this.snapshotWatchdogs = this._register(new ua()), this.serverIncarnationIds = new Map(), this.lastDeleteReasons = new Map(), this.statusEnteredAtMs = new Map(), this.sharedOAuthFanoutQueues = new Map(), this.recentExternalSharedOAuthFanoutAtMs = new Map(), this.sharedOAuthFanoutServiceInstanceId = `${Date.now()}-${Math.random().toString(36).slice(2)}`, this.hostedMcpPlacementChangedDuringInit = !1, this.mcpWorkbenchServerLoggers = this._register(new ua()), this.defaultAuthResolver = {
            resolve: async se => {
              let oe;
              try {
                oe = new URL(se).hostname;
              } catch {
                return;
              }
              if (oe === "mcp.slack.com") {
                const le = this.experimentsService.getDynamicConfigParam("slack_mcp_client_id", "clientId", {
                  disableExposureLog: !1
                });
                return le ? {
                  CLIENT_ID: le
                } : void 0;
              }
              if (oe === "setup.shopify.com") {
                const le = this.experimentsService.getDynamicConfigParam("shopify_mcp_client_id", "clientId", {
                  disableExposureLog: !1
                });
                return le ? {
                  CLIENT_ID: le
                } : void 0;
              }
            }
          }, this.metricsService.increment({
            stat: "mcp.session_start"
          }), this._shouldEmitCoalesceMetrics = this.experimentsService.checkFeatureGate("mcp_coalesce_metrics_sampling", {
            disableExposureLog: !1
          }), this._metaMcpToolEnabled = this.experimentsService.checkFeatureGate("meta_mcp_tool", {
            disableExposureLog: !1
          }), Vzk(this.experimentsService.checkFeatureGate("mcp_structured_logging", {
            disableExposureLog: !1
          }));
          const K = se => this.workbenchCommandRegistry.registerCommand(se);
          this.whenInitialized = new Promise(se => {
            this._whenInitializedResolve = se;
          }), this.mcpFilesLogger = this._register(this.loggerService.createLogger("workbench.mcp.files", {
            name: "MCP Logs",
            hidden: !1
          })), this.mcpOAuthLogger = this._register(this.loggerService.createLogger("workbench.mcp.oauth", {
            name: "MCP OAuth",
            hidden: !1
          })), this._mcpAllowlistLogger = this._register(this.loggerService.createLogger("workbench.mcp.allowlist", {
            name: "MCP Allowlist",
            hidden: !1
          })), this._logAllowlist("info", "[MCPService] MCP Allowlist logger initialized."), this.adminMcpRuntimePolicyFingerprint = this.getAdminMcpRuntimePolicyFingerprint(), this.disabledMcpServers = this._register(tp(this.storageService, "disabledMcpServers")), this.disabledGlobalMcpServers = this._register(tp(this.storageService, "disabledGlobalMcpServers")), this.migrateLegacyOriginMcpBuiltinIdentifier(), this.approvedProjectMcpServers = this._register(tp(this.storageService, "approvedProjectMcpServers")), this.thirdPartyExtensibilityObservable = this._register(tp(this.storageService, "thirdPartyExtensibilityEnabled")), this.useProfileScopedGlobalMcpDisabledState = this.experimentsService.checkFeatureGate("mcp_profile_scoped_global_disabled_state", {
            disableExposureLog: !1
          }), this.useProfileScopedGlobalMcpDisabledState && (this.dropLegacyWorkspaceDisabledGlobalMcpServers(), this.lastReconciledDisabledGlobalMcpServers = this.disabledGlobalMcpServers.get(), this._register(lF(this.disabledGlobalMcpServers, se => {
            const oe = this.lastReconciledDisabledGlobalMcpServers;
            this.lastReconciledDisabledGlobalMcpServers = se, this.reconcileDisabledGlobalMcpServersChange(oe, se);
          }))), this._register(lF(this.thirdPartyExtensibilityObservable, () => {
            vu("[MCPService] thirdPartyExtensibilityEnabled changed, refreshing plugin servers"), this.refreshPluginServers("third_party_extensibility_changed").then(() => this.initializeServers("third_party_extensibility_changed"));
          })), this.loginChangedListener = se => {
            this.reconcileOriginMcpBuiltinServer(se ? "login_changed_logged_in" : "login_changed_logged_out");
          };
          const G = Ui.as(w8.JSONContribution);
          G.registerSchema(M6f, N6f), G.registerSchema(D6f, L6f), this.initializePlaywrightProtection(), this.initializePreviouslyKnownServerIds(), this._register(this.contextService.onDidChangeWorkspaceFolders(() => this.reset({
            skipUserConfigFile: !0
          }))), this._register(this.fileService.onDidFilesChange(se => this.onDidFilesChange(se))), this._register(this.mcpProviderService.onDidChangeProviders(() => {
            vu("[MCPService] MCP providers changed, refreshing servers and caches"), this.mcpClientProviders.clear(), this.mcpProcessRoutedServerIds.clear(), this.initializeServers("mcp_providers_changed");
          })), this._register(this.everythingProviderService.onDidChangeCommandProvider(se => {
            this._handleEverythingProviderCommandChange(se);
          })), this._register(this.mcpConfigService.onDidChangeSelection(se => {
            const oe = new Set(se.nextSelectedServers.map(le => le.identifier));
            for (const le of se.previousSelectedServers) oe.has(le.identifier) || this.removeHiddenDedupeServerRuntimeState(le, "dedupe_mcp_servers_selection_changed");
            this.getServers();
            for (const le of se.nextSelectedServers) this.isServerEnabled(le) && !this.isServerBlocked(le) && this.createClientIfNotExists(le);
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
          })), this.environmentService.remoteAuthority === void 0 && (this.accountServers = [...this.hostedMcpAccountServersService.servers], this._register(this.hostedMcpAccountServersService.onDidChangeServers(se => {
            this.accountServersSequence = this.accountServersSequence.then(() => this.onDidChangeAccountServers(se)).catch(oe => tw("[MCPService] Error applying account MCP servers:", oe));
          }))), this._register(this.experimentsService.onDidChangeGates(se => {
            (se.changedGates === void 0 || se.changedGates.has(a1l) || se.changedGates.has(kYt)) && this.handleAdminMcpRuntimePolicyChange().catch(() => {}), (se.changedGates === void 0 || se.changedGates.has("meta_mcp_tool")) && (this._metaMcpToolEnabled = this.experimentsService.checkFeatureGate("meta_mcp_tool", {
              disableExposureLog: !1
            })), (se.changedGates === void 0 || se.changedGates.has("origin_mcp")) && this.reconcileOriginMcpBuiltinServer("origin_mcp_gate_changed");
          })), this._register(this.storageService.onDidChangeValue(0, void 0, this._store)(se => {
            se.external && this.handleSharedOAuthFanoutStorageChange(se.key);
          })), this._register(this.extensionService.onDidRegisterExtensions(() => {
            this.handleRemoteExtensionHostLifecycleEvent("register").catch(se => {
              this.logRemoteExtensionHostLifecycleError("register", se);
            });
          })), this._register(this.extensionService.onDidChangeExtensionsStatus(() => {
            this.handleRemoteExtensionHostLifecycleEvent("status").catch(se => {
              this.logRemoteExtensionHostLifecycleError("status", se);
            });
          })), sn.fromObservableLight(this.disabledMcpServers)(() => this._onSettingsChanged.fire()), sn.fromObservableLight(this.disabledGlobalMcpServers)(() => this._onSettingsChanged.fire()), sn.fromObservableLight(this.approvedProjectMcpServers)(() => this._onSettingsChanged.fire()), this._register(K({
            id: "mcp.updateStatus",
            handler: (se, oe) => {
              if (!oe || !oe.identifier || !oe.status) return;
              const le = this.getServers().find(ce => ce.identifier === oe.identifier);
              if (le && !this._isExthostConnectionOwner(le)) {
                this.logMcpServerFile(oe.identifier, "debug", `[MCPService] Ignoring exthost status update for process-routed server: ${oe.identifier}`, oe.status);
                return;
              }
              if (vu(`[MCPService] Received status update from command: ${oe.identifier}`, oe.status), oe.status.type === "needsAuth" && this.statusCache()[oe.identifier]?.type !== "needsAuth") {
                const ae = oe.reason ?? "status_update";
                this.recordOAuthNeedsAuthMetric(ae), this._logOAuth("info", `[MCPService] Server entered needsAuth: ${oe.identifier} (cause=${ae})`, void 0, {
                  identifier: oe.identifier,
                  cause: ae
                });
              }
              this.updateServerStatus(oe.identifier, oe.status);
            }
          }));
          const Y = (se, oe) => {
            this.updateServerStatus(se, oe);
          };
          this._register(K({
            id: "mcp.needsAuth",
            handler: (se, oe) => {
              const le = this.getServers().find(ae => ae.identifier === oe.identifier);
              if (le && !this._isExthostConnectionOwner(le)) {
                this.logMcpServerFile(oe.identifier, "debug", `[MCPService] Ignoring exthost needsAuth update for process-routed server: ${oe.identifier}`);
                return;
              }
              this.statusCache()[oe.identifier]?.type !== "needsAuth" && (this.recordOAuthNeedsAuthMetric("mcp_needs_auth_command"), this._logOAuth("info", `[MCPService] Server entered needsAuth via command: ${oe.identifier} (cause=mcp_needs_auth_command)`, void 0, {
                identifier: oe.identifier,
                cause: "mcp_needs_auth_command"
              })), Y(oe.identifier, {
                type: "needsAuth",
                authorizationUrl: oe.authorizationUrl
              });
            }
          })), this._register(K({
            id: "mcp.oauthStorageCleared",
            handler: (se, oe) => {
              !oe || !oe.identifier || !oe.reason || (this.recordOAuthStateClearMetric("oauth_storage_cleared", "success", {
                detail: oe.reason
              }), this._logOAuth("warn", `[MCPService] OAuth storage cleared for server: ${oe.identifier} (reason=${oe.reason})`, void 0, {
                identifier: oe.identifier,
                reason: oe.reason
              }));
            }
          })), this._register(K({
            id: "mcp.oauthRefreshFailed",
            handler: (se, oe) => {
              !oe || !oe.identifier || !oe.path || (this.metricsService.increment({
                stat: "mcp.oauth_refresh_failed",
                tags: {
                  path: oe.path,
                  error_name: oe.errorName ?? "unknown",
                  is_oauth_error: String(oe.isOAuthError ?? !1)
                }
              }), this._logOAuth("warn", `[MCPService] OAuth refresh failed: ${oe.identifier} (path=${oe.path}, error=${oe.errorName ?? "unknown"}: ${oe.errorMessage ?? "no message"})`, void 0, {
                identifier: oe.identifier,
                path: oe.path,
                errorName: oe.errorName,
                errorMessage: oe.errorMessage,
                isOAuthError: oe.isOAuthError
              }));
            }
          })), this._register(K({
            id: "mcp.diskKVSetIfAbsent",
            handler: async (se, oe, le) => this.storageService.cursorDiskKVSetIfAbsent(oe, le)
          })), this._register(K({
            id: "mcp.diskKVReplaceIfEquals",
            handler: async (se, oe, le, ce) => this.storageService.cursorDiskKVReplaceIfEquals(oe, le, ce)
          })), this._register(K({
            id: "mcp.diskKVDelete",
            handler: async (se, oe, le) => this.storageService.cursorDiskKVDelete(oe, le)
          })), this._register(K({
            id: "mcp.diskKVGet",
            handler: async (se, oe) => this.storageService.cursorDiskKVGet(oe)
          })), this._register(K({
            id: "mcp.reloadClient",
            handler: async (se, oe) => {
              if (!oe || !oe.identifier) {
                tw("[MCPService] mcp.reloadClient called without identifier");
                return;
              }
              vu(`[MCPService] Received reload client command for: ${oe.identifier}`);
              try {
                await this.reloadClient(oe.identifier);
              } catch (le) {
                tw(`[MCPService] Error reloading client ${oe.identifier}:`, le);
              }
            }
          })), this._register(K({
            id: "mcp.progressNotification",
            handler: async (se, oe) => {
              vu(`[MCPService] Received progress notification for: ${oe.progressToken}`, oe.notification), this.setProgressCache(le => ({
                ...le,
                [oe.progressToken]: oe.notification
              }));
            }
          }));
          const Q = async () => {
            vu("[MCPService] plugins changed, refreshing plugin servers");
            try {
              await this.refreshPluginServers("plugins_changed"), await this.initializeServers("plugins_changed");
            } catch (se) {
              Ok(this.structuredLogService, "error", "[MCPService] Error refreshing plugin servers on plugins change", se instanceof Error ? se : void 0);
            }
          };
          this._register(this.pluginsProviderService.onDidPluginsChange(Q)), this._register(this.pluginsProviderService.onDidPluginsChangeWithoutRefetch(Q)), this._register(this.pluginsProviderService.onDidPluginsCacheChange(() => {
            this.mcpWellKnownDetectionService.preResolveServerIcons(this.allServers().filter(se => se.pluginManaged));
          }));
          const {
            dispose: X
          } = Mx(se => (jn(() => {
            this.mcpWellKnownDetectionService.preResolveServerIcons(this.allServers());
          }), {
            dispose: se
          }));
          this._register({
            dispose: X
          }), this._register(K({
            id: "mcp.elicitationRequest",
            handler: async (se, oe) => (vu(`[MCPService] Received elicitation request: ${oe.request.message}`), new Promise(le => {
              const ce = ae => {
                vu(`[MCPService] Sending elicitation response for request ${oe.request.id}: ${ae.action}`), this.commandService.executeCommand("mcp.elicitationResponse", {
                  requestId: oe.request.id,
                  response: ae
                }).catch(de => Cle(`[MCPService] Error sending elicitation response for request ${oe.request.id}: ${de instanceof Error ? de.message : String(de)}`)), le(ae);
              };
              this.storeOwnedElicitationRequest(oe.request.id, {
                ...oe.request,
                resolve: ce
              });
            }))
          })), this._register(K({
            id: "mcp.leaseElicitationRequest",
            handler: async (se, oe) => {
              vu(`[MCPService] Received lease elicitation request for toolCallId: ${oe.toolCallId}`);
              const le = this.leaseElicitationHandlers.get(oe.toolCallId);
              if (!le) return Cle(`[MCPService] No lease handler found for toolCallId: ${oe.toolCallId}, declining`), {
                action: "decline"
              };
              try {
                const ce = {
                    id: `lease-${oe.toolCallId}-${Date.now()}`,
                    message: oe.request.message,
                    requestedSchema: oe.request.requestedSchema
                  },
                  ae = await le(ce);
                return vu(`[MCPService] Lease handler returned: ${ae.action}`), this.leaseElicitationHandlers.has(oe.toolCallId) ? ae : (vu("[MCPService] Handler unregistered during elicitation, returning decline"), {
                  action: "decline"
                });
              } catch (ce) {
                return tw("[MCPService] Lease handler error:", ce), {
                  action: "decline"
                };
              }
            }
          })), this.clearDeprecatedStoredMcpServers(), this.reset();
          let ee;
          const {
            dispose: te
          } = Mx(se => (jn(() => {
            const le = kR().browserFeatures;
            ee !== void 0 && ee !== le && (Ok(this.structuredLogService, "info", "[MCPService] Browser features setting changed", void 0, {
              subkey: "browser_mcp",
              previousValue: String(ee),
              newValue: String(le)
            }), this._onSettingsChanged.fire()), ee = le;
          }), {
            dispose: se
          }));
          this._register({
            dispose: te
          });
          let ie;
          const {
            dispose: re
          } = Mx(se => (jn(() => {
            const oe = this.reactiveStorageService.applicationUserPersistentStorage.lastBrowserConnectionMode;
            ie !== void 0 && ie !== oe && (Ok(this.structuredLogService, "info", "[MCPService] Browser connection mode changed", void 0, {
              subkey: "browser_mcp",
              previousMode: String(ie),
              newMode: String(oe)
            }), this._onSettingsChanged.fire()), ie = oe;
          }), {
            dispose: se
          }));
          this._register({
            dispose: re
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
        getSharedOAuthFanoutStorageKey(t) {
          return `${n1l}${t}`;
        }
        isSharedOAuthFanoutStorageKey(t) {
          return t.startsWith(n1l);
        }
        pruneStaleSharedOAuthFanoutStorageEvents(t = Date.now()) {
          for (const e of this.storageService.keys(0, 1)) {
            if (!this.isSharedOAuthFanoutStorageKey(e)) continue;
            const n = this.parseSharedOAuthFanoutStorageEvent(this.storageService.get(e, 0));
            (!n || t - n.emittedAtMs > n5f) && this.storageService.remove(e, 0);
          }
        }
        publishSharedOAuthFanoutEvent(t) {
          if (this.shouldSuppressSharedOAuthFanoutRebroadcast(t)) {
            this._logOAuth("info", "[MCPService] Shared OAuth fanout rebroadcast suppressed", void 0, {
              serverUrl: YCe(t.serverUrl),
              change: t.change,
              sourceIdentifier: t.sourceIdentifier,
              sourceWorkspaceId: t.sourceWorkspaceId,
              debounceMs: i1l
            });
            return;
          }
          const e = Date.now(),
            n = {
              eventId: `${e}-${Math.random().toString(36).slice(2)}`,
              serverUrl: t.serverUrl,
              change: t.change,
              sourceIdentifier: t.sourceIdentifier,
              sourceWorkspaceId: t.sourceWorkspaceId,
              sourceServiceInstanceId: this.sharedOAuthFanoutServiceInstanceId,
              cause: t.cause,
              saveKind: t.saveKind,
              emittedAtMs: e
            };
          this.lastProcessedSharedOAuthFanoutEventId = n.eventId, this.pruneStaleSharedOAuthFanoutStorageEvents(e), this.storageService.store(this.getSharedOAuthFanoutStorageKey(n.eventId), JSON.stringify(n), 0, 1);
        }
        getSharedOAuthFanoutDebounceKey(t) {
          return `${YCe(t.serverUrl)}::${t.change}`;
        }
        shouldSuppressSharedOAuthFanoutRebroadcast(t) {
          const e = this.getSharedOAuthFanoutDebounceKey(t),
            n = Date.now(),
            i = this.recentExternalSharedOAuthFanoutAtMs.get(e);
          return i === void 0 ? !1 : n - i > i1l ? (this.recentExternalSharedOAuthFanoutAtMs.delete(e), !1) : !0;
        }
        enqueueSharedOAuthFanout(t) {
          const e = YCe(t.serverUrl),
            i = (this.sharedOAuthFanoutQueues.get(e) ?? Promise.resolve()).catch(() => {}).then(async () => {
              this.publishSharedOAuthFanoutEvent(t), await this.handleSharedOAuthStateChanged({
                serverUrl: t.serverUrl,
                change: t.change,
                sourceIdentifier: t.sourceIdentifier,
                sourceWorkspaceId: t.sourceWorkspaceId,
                sourceServiceInstanceId: this.sharedOAuthFanoutServiceInstanceId,
                cause: t.cause,
                saveKind: t.saveKind
              });
            }).catch(r => {
              this._logOAuth("warn", "[MCPService] Shared OAuth fanout queue failed", r, {
                serverUrl: e,
                change: t.change,
                sourceIdentifier: t.sourceIdentifier,
                sourceWorkspaceId: t.sourceWorkspaceId
              });
            });
          this.sharedOAuthFanoutQueues.set(e, i), i.finally(() => {
            this.sharedOAuthFanoutQueues.get(e) === i && this.sharedOAuthFanoutQueues.delete(e);
          });
        }
        parseSharedOAuthFanoutStorageEvent(t) {
          if (t) try {
            const e = JSON.parse(t);
            return typeof e.eventId != "string" || typeof e.serverUrl != "string" || typeof e.change != "string" || typeof e.sourceServiceInstanceId != "string" || typeof e.emittedAtMs != "number" ? void 0 : e;
          } catch {
            return;
          }
        }
        async handleSharedOAuthFanoutStorageChange(t) {
          if (!this.isMcpOAuthFanoutEnabled() || !this.isSharedOAuthFanoutStorageKey(t)) return;
          const e = this.parseSharedOAuthFanoutStorageEvent(this.storageService.get(t, 0));
          if (!(!e || e.eventId === this.lastProcessedSharedOAuthFanoutEventId)) {
            if (e.sourceServiceInstanceId === this.sharedOAuthFanoutServiceInstanceId) {
              this.lastProcessedSharedOAuthFanoutEventId = e.eventId;
              return;
            }
            this.lastProcessedSharedOAuthFanoutEventId = e.eventId, this.recentExternalSharedOAuthFanoutAtMs.set(this.getSharedOAuthFanoutDebounceKey(e), Date.now());
            try {
              await this.handleSharedOAuthStateChanged({
                serverUrl: e.serverUrl,
                change: e.change,
                sourceIdentifier: e.sourceIdentifier,
                sourceWorkspaceId: e.sourceWorkspaceId,
                sourceServiceInstanceId: e.sourceServiceInstanceId,
                cause: e.cause,
                saveKind: e.saveKind
              });
            } catch (n) {
              this._logOAuth("warn", "[MCPService] Shared OAuth fanout storage handler failed", n, {
                serverUrl: YCe(e.serverUrl),
                change: e.change,
                sourceIdentifier: e.sourceIdentifier,
                sourceWorkspaceId: e.sourceWorkspaceId
              });
            }
          }
        }
        initializePlaywrightProtection() {
          const e = !this.experimentsService.checkFeatureGate("playwright_autorun", {
              disableExposureLog: !1
            }),
            n = this.reactiveStorageService.applicationUserPersistentStorage.composerState;
          n.playwrightProtection !== e && !n.userManuallyChangedPlaywrightProtection && this.reactiveStorageService.setApplicationUserPersistentStorage("composerState", "playwrightProtection", e);
        }
        async getProvider() {
          return await this.everythingProviderService.waitForCommandEverythingProvider(Zyl, CP.CreateClient);
        }
        _getMcpIpcTimeouts() {
          const t = this.experimentsService.getDynamicConfig("mcp_ipc_timeouts", {
            disableExposureLog: !1
          });
          return {
            metadataTimeoutMs: $yl(t.metadata_timeout_ms, bps.metadataTimeoutMs),
            lifecycleTimeoutMs: $yl(t.lifecycle_timeout_ms, bps.lifecycleTimeoutMs),
            recoveryPerRetryTimeoutMs: $yl(t.recovery_per_retry_timeout_ms, bps.recoveryPerRetryTimeoutMs)
          };
        }
        isMcpProviderServer(t) {
          return t.url?.startsWith("mcp-provider://") ?? !1;
        }
        shouldSkipBrowserServer(t) {
          const e = t.identifier === jpe,
            n = t.identifier === bX;
          if (!e && !n) return !1;
          const i = this.reactiveStorageService?.applicationUserPersistentStorage?.lastBrowserConnectionMode;
          let r;
          if (n) r = "deprecated";else if (!kR().browserFeatures) r = "browser_features_disabled";else {
            const o = mze(i);
            o === "editor" && e ? r = void 0 : o === "none" && e && (r = `connection_mode_${String(o)}`);
          }
          if (r !== this._lastBrowserSkipReason) {
            const s = this._lastBrowserSkipReason;
            this._lastBrowserSkipReason = r, Ok(this.structuredLogService, "debug", `[MCPService] Browser server skip reason changed: ${s ?? "none"} -> ${r ?? "none"}`, void 0, {
              subkey: "browser_mcp",
              identifier: t.identifier,
              reason: r ?? "none",
              previousReason: s ?? "none"
            });
          }
          return r !== void 0;
        }
        async getMcpClient(t, e, n) {
          const i = () => this._getMcpIpcTimeouts(),
            r = n ?? this.getServers().find(u => u.identifier === t),
            s = this.mcpProviderService.getAllProviders().some(u => u.id === t),
            o = !s && this.shouldUseMcpProcessClient(t, r),
            a = this.mcpClientProviders.get(t);
          if (a) {
            if (!this.mcpProcessRoutedServerIds.has(t) || o) return a;
            this.mcpClientProviders.delete(t), this.createClientPromises.delete(t), this.mcpProcessRoutedServerIds.delete(t), await a.deleteClient("mcp_process_route_disabled");
          }
          let l;
          if (s) {
            vu(`[MCPService] Using MCP provider service for server: ${t}`);
            try {
              l = new r5f(this.mcpProviderService, t, i);
            } catch {
              vu(`[MCPService] Falling back to everything provider service for server: ${t}`), l = new o1l(this.everythingProviderService, this.metricsService, this.environmentService.remoteAuthority ? "remote" : "local", t, i, e);
            }
            this.mcpProcessRoutedServerIds.delete(t);
          } else if (o && this.mcpProcessClientFactory) {
            vu(`[MCPService] Using shared MCP process client for server: ${t}`);
            const u = r?.projectPath ? this.contextService.getWorkspace().folders.find(h => this.folderToKey(h) === r.projectPath) : void 0,
              d = this.contextService.getWorkspace().folders.map(h => h.uri.fsPath);
            l = this.mcpProcessClientFactory({
              serverId: t,
              serverName: e,
              projectScopeHash: this.getMcpProcessProjectScopeHash(r),
              projectFsPath: u?.uri.fsPath,
              workspaceFolderFsPaths: d
            }), this.mcpProcessRoutedServerIds.add(t);
          } else vu(`[MCPService] Using everything provider service for server: ${t}`), l = new o1l(this.everythingProviderService, this.metricsService, this.environmentService.remoteAuthority ? "remote" : "local", t, i, e), this.mcpProcessRoutedServerIds.delete(t);
          const c = new g2i({
            client: l,
            serverId: t,
            shouldAttemptRecoveryConservative: () => this.successfullyInitializedServers.has(t),
            shouldAttemptRecoveryForToolCall: () => this.successfullyInitializedServers.has(t) || this._serverHasDurableSnapshotTools(t),
            getTimeouts: i,
            recreateClient: () => this._selfHealRecreateClient(t),
            reloadClientAfterFailedRecreate: () => this._selfHealReloadAfterFailedRecreate(t, o),
            onRecoverySuccess: () => this.successfullyInitializedServers.add(t),
            onRecoveryFailure: () => this.successfullyInitializedServers.delete(t)
          });
          return this.mcpClientProviders.set(t, c), c;
        }
        async _selfHealRecreateClient(t) {
          const e = this.getServers().find(n => n.identifier === t);
          return e ? this.createClient(e) : !1;
        }
        async _selfHealReloadAfterFailedRecreate(t, e) {
          const n = this.getServers().find(s => s.identifier === t);
          if (!n) return;
          if (this.refuseUserDisabledServer(n, "self_heal")) return {
            success: !1,
            connected: !1,
            statusType: "disconnected",
            error: "Server is disabled"
          };
          const i = await this.resolveServerVariables(n),
            r = this.getResolvedServerBlockMessage(i);
          return r ? (this.updateServerStatus(t, {
            type: "error",
            error: r
          }), {
            success: !1,
            connected: !1,
            statusType: "error",
            error: r
          }) : e ? this._ensureConnectedWithResolvedServer(n, i, "self_healing") : this._reloadClientWithResolvedServer(n, i);
        }
        hasMcpProviderForServerId(t) {
          return this.mcpProviderService.getAllProviders().some(e => e.id === t);
        }
        async _waitForMcpProviderRegistration(t, e) {
          if (this.hasMcpProviderForServerId(t)) return;
          const n = new Pt();
          try {
            await new Promise((i, r) => {
              const s = n.add(Pde(e));
              n.add(s.token.onCancellationRequested(() => r(new Error("Tool call was cancelled")))), n.add(this.mcpProviderService.onDidChangeProviders(() => {
                this.hasMcpProviderForServerId(t) && i();
              })), $l(() => r(new Error(`Server not found: ${t} (MCP provider did not re-register within ${Jyl}ms)`)), Jyl, n);
            });
          } finally {
            n.dispose();
          }
        }
        isMcpSharedProcessTransportEnabled() {
          return this.mcpProcessClientFactory !== void 0;
        }
        isMcpProcessEligibleServer(t) {
          return !!t && !this.environmentService.remoteAuthority && !this.isMcpProviderServer(t) && !this.hasMcpProviderForServerId(t.identifier);
        }
        shouldUseMcpProcessClient(t, e) {
          return this.mcpProcessClientFactory ? (e ??= this.getServers().find(n => n.identifier === t), this.isMcpProcessEligibleServer(e)) : !1;
        }
        shouldUseMcpProcessOutput(t) {
          return this.shouldUseMcpProcessClient(t.identifier, t);
        }
        getHostedMcpWithholdMessage(t, e) {
          const n = t.type === "streamableHttp",
            i = e?.skipUnresolvedUrls && t.url?.includes("${") ? void 0 : t.url,
            r = this.hostedMcpPlacementService.withholdReason({
              identifier: t.identifier,
              url: i,
              isHttp: n,
              declaredPlacement: t.placement
            });
          return r === void 0 ? void 0 : Y2n[r];
        }