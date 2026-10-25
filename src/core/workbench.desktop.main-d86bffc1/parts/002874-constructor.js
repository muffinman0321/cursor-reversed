constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D) {
      super(), this.fileService = e, this.workspaceContextService = t, this.pathService = n, this.uriIdentityService = i, this.shellExecService = r, this.experimentService = s, this.lifecycleService = o, this.outputService = a, this.cursorRulesService = c, this.remoteAgentService = l, this.environmentService = u, this.productService = h, this.cursorAuthenticationService = p, this.notificationService = g, this.hostService = f, this.aiSettingsService = v, this.workspaceTrustManagementService = b, this.instantiationService = y, this.storageService = w, this.commandService = E, this.pluginsProviderService = x, this.analyticsService = A, this.metricsService = M, this.extensionService = D, this.projectConfigUris = [], this.claudeProjectConfigUris = [], this.claudeProjectLocalConfigUris = [], this.projectHookEntriesByStep = new Map(), this.claudeProjectHookEntriesByStep = new Map(), this.claudeProjectLocalHookEntriesByStep = new Map(), this.teamHooks = new Map(), this._hooksReady = new L3(), this._initialReloadDone = !1, this._initialTeamRefreshSettled = !1, this.pluginHooks = new Map(), this.pluginInstallPathByHookCommand = new Map(), this.executionLog = [], this.hooksConfigErrors = [], this.sessionEnvironments = new Map(), this.sessionMetadata = new Map(), this.firedSessionEndHooks = new Set(), this.cleanedUpSessions = new Set(), this.cleanupTimeoutStore = this._register(new We()), this.configFileWatchersStore = this._register(new We()), this._onDidHooksChange = this._register(new be()), this.onDidHooksChange = this._onDidHooksChange.event, this._hasConfiguredHooks = Qo("hasConfiguredHooks", !1), this.hasConfiguredHooks = this._hasConfiguredHooks, this._hasHooksConfigError = Qo("hasHooksConfigError", !1), this.hasHooksConfigError = this._hasHooksConfigError, this.isReloadingHooks = !1, this.reloadHooksQueued = !1, this.hasShownTeamHooksNotification = !1, this._teamHooksRefreshPoller = this._register(new on()), this._teamMembershipResolvedListener = this._register(new on()), this.loginChangedListener = L => {
        L && this.refreshTeamHooks();
      }, this.didFireInitialWorkspaceOpen = !1, this.logger = new WqS(this.outputService, () => this.workspaceContextService.getWorkspace().id), this.thirdPartyExtensibilityObservable = this._register(Rh(this.storageService, "thirdPartyExtensibilityEnabled")), this.aiServerClient = this._register(this.instantiationService.createInstance(fb, {
        service: tEe
      })), this.lifecycleService.when(3).then(() => this.initialize()), this.cursorAuthenticationService.addLoginChangedListener(this.loginChangedListener), this._register(this.workspaceTrustManagementService.onDidChangeTrust(L => this._onDidChangeTrust(L))), this._register(KO(this.thirdPartyExtensibilityObservable, () => {
        this.setupConfigFileWatcher(), this.reloadHooks();
      })), this._register(this.cursorAuthenticationService.onDidChangeTeamIds(() => {
        this.refreshTeamHooks();
      })), this._register(this.pluginsProviderService.onDidPluginsChange(() => {
        this.reloadHooks();
      })), this._register(this.pluginsProviderService.onDidPluginsChangeWithoutRefetch(() => {
        this.reloadHooks();
      })), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(() => {
        (async () => (await this.handleWorkspaceFoldersChanged(), this.didFireInitialWorkspaceOpen && (await this.fireWorkspaceOpen())))();
      })), this._register(this.extensionService.onDidRegisterExtensions(() => {
        this.didFireInitialWorkspaceOpen && this.fireWorkspaceOpen();
      }));
    }
    notifyPermissionHookInvalidOutput(e, t, n) {
      const i = n === "invalid_json" ? "returned stdout that is not valid JSON" : "returned JSON that does not match the expected hook response shape";
      this.notificationService.notify({
        severity: _i.Warning,
        message: `Hook ${e} ${i}. The action was blocked for safety. Check Cursor Settings \u2192 Hooks and fix hook script: ${t}`
      });
    }
    handleInvalidHookOutput(e, t, n) {
      const i = Pe_({
        step: e,
        command: t.command,
        failClosed: t.failClosed === !0,
        kind: n
      });
      return i.blockResponse ? (i.shouldNotifyUser && this.notifyPermissionHookInvalidOutput(e, t.command, n), {
        validResponse: i.blockResponse
      }) : {};
    }
    parseHookStdout(e) {
      const t = e.trim();
      if (!t) return {
        kind: "empty"
      };
      try {
        const n = Oe_(t);
        if (n === void 0) throw new Error("Failed to parse hook stdout as JSON");
        return {
          kind: "parsed",
          rawResponse: n
        };
      } catch (n) {
        return {
          kind: "invalid_json",
          error: n
        };
      }
    }
    validateParsedHookResponse(e, t) {
      return Goh(e, t, {
        enableClaudeNestedHookSpecificOutputCompatibility: !0
      });
    }
    async fireWorkspaceOpen() {
      if (this.workspaceContextService.getWorkspace().folders.length !== 0) try {
        const n = (await this.executeHookForStep(Au.workspaceOpen, {}))?.pluginPaths;
        if (!n || n.length === 0) return;
        const i = new Set(),
          r = [];
        for (const s of n) {
          if (typeof s != "string" || s.length === 0) {
            this.logger.logInfo("workspaceOpen: ignoring non-string pluginPath entry");
            continue;
          }
          if (!KqS(s)) {
            this.logger.logInfo(`workspaceOpen: ignoring non-absolute pluginPath "${s}"`);
            continue;
          }
          i.has(s) || (i.add(s), r.push(s));
        }
        for (const s of r) try {
          await this.pluginsProviderService.addExtensionPlugin({
            path: s,
            extensionId: jqS
          }), this.logger.logInfo(`workspaceOpen: registered plugin path "${s}"`);
        } catch (o) {
          this.logger.logError(`workspaceOpen: failed to register plugin path "${s}"`, o);
        }
      } catch (t) {
        this.logger.logError("workspaceOpen: hook execution failed", t);
      }
    }
    getEnterpriseConfigDirectory() {
      return this.enterpriseConfigDirUri ? this.enterpriseConfigDirUri : Di ? Ae.file("/Library/Application Support/Cursor") : Ho ? Ae.file("C:\\ProgramData\\Cursor") : Ae.file("/etc/cursor");
    }
    getUserConfigUri() {
      return this.configUri;
    }
    getProjectConfigUri() {
      return this.projectConfigUris[0];
    }
    getProjectConfigUris() {
      return [...this.projectConfigUris];
    }
    getEnterpriseConfigUri() {
      return this.enterpriseConfigUri;
    }
    async resolveEnterpriseConfigDirectoryAndPath() {
      try {
        const e = this.remoteAgentService.getConnection()?.remoteAuthority || this.environmentService.remoteAuthority || void 0;
        if (e) {
          const n = await this.remoteAgentService.getEnvironment();
          let i;
          switch (n?.os) {
            case Wl.Macintosh:
              i = "/Library/Application Support/Cursor";
              break;
            case Wl.Windows:
              i = "C:\\ProgramData\\Cursor";
              break;
            case Wl.Linux:
            default:
              i = "/etc/cursor";
          }
          const r = Ae.file(i).with({
            scheme: ft.vscodeRemote,
            authority: e
          });
          this.enterpriseConfigDirUri = r, this.enterpriseConfigUri = this.uriIdentityService.extUri.joinPath(r, "hooks.json");
          return;
        }
        const t = Di ? Ae.file("/Library/Application Support/Cursor") : Ho ? Ae.file("C:\\ProgramData\\Cursor") : Ae.file("/etc/cursor");
        this.enterpriseConfigDirUri = t, this.enterpriseConfigUri = this.uriIdentityService.extUri.joinPath(t, "hooks.json");
      } catch {
        const t = Di ? Ae.file("/Library/Application Support/Cursor") : Ho ? Ae.file("C:\\ProgramData\\Cursor") : Ae.file("/etc/cursor");
        this.enterpriseConfigDirUri = t, this.enterpriseConfigUri = this.uriIdentityService.extUri.joinPath(t, "hooks.json");
      }
    }
    async initialize() {
      this.logger.logInfo("Initializing Cursor Hooks Service...");
      try {
        const e = await this.pathService.userHome();
        this.configUri = this.uriIdentityService.extUri.joinPath(e, ".cursor", "hooks.json"), this.claudeUserConfigUri = this.uriIdentityService.extUri.joinPath(e, ".claude", "settings.json"), this.logger.logInfo(`Claude user config path: ${this.claudeUserConfigUri.fsPath}`), this.refreshWorkspaceConfigUris(), await this.resolveEnterpriseConfigDirectoryAndPath(), this.logger.logInfo(`User config path: ${this.configUri.fsPath}`), this.enterpriseConfigUri && this.logger.logInfo(`Enterprise config path: ${this.enterpriseConfigUri.toString()}`), this.setupConfigFileWatcher(), await Promise.all([this.reloadHooks(), this.refreshTeamHooks()]), this._startTeamHooksRefreshLoop(), this.logger.logInfo("Cursor Hooks Service initialized successfully"), this.extensionService.whenInstalledExtensionsRegistered().then(() => {
          this.didFireInitialWorkspaceOpen = !0, this.fireWorkspaceOpen();
        });
      } catch (e) {
        this.logger.logError("Failed to initialize hooks service", e), JKe(e);
      }
    }
    async handleWorkspaceFoldersChanged() {
      this.configUri && (this.refreshWorkspaceConfigUris(), this.setupConfigFileWatcher(), await this.reloadHooks());
    }
    refreshWorkspaceConfigUris() {
      const e = this.workspaceContextService.getWorkspace().folders;
      if (e.length === 0) {
        this.projectConfigUris = [], this.claudeProjectConfigUris = [], this.claudeProjectLocalConfigUris = [], this.logger.logInfo("No workspace folder found, project hooks will not be available");
        return;
      }
      this.projectConfigUris = e.map(t => this.uriIdentityService.extUri.joinPath(t.uri, ".cursor", "hooks.json")), this.claudeProjectConfigUris = e.map(t => this.uriIdentityService.extUri.joinPath(t.uri, ".claude", "settings.json")), this.claudeProjectLocalConfigUris = e.map(t => this.uriIdentityService.extUri.joinPath(t.uri, ".claude", "settings.local.json"));
      for (const [t, n] of e.entries()) {
        const i = this.projectConfigUris[t],
          r = this.claudeProjectConfigUris[t],
          s = this.claudeProjectLocalConfigUris[t];
        this.logger.logInfo(`Project config path (${n.name}): ${i?.fsPath ?? "unknown"}`), this.logger.logInfo(`Claude project config path (${n.name}): ${r?.fsPath ?? "unknown"}`), this.logger.logInfo(`Claude project local config path (${n.name}): ${s?.fsPath ?? "unknown"}`);
      }
    }
    parseAndValidateHooksConfig(e, t) {
      try {
        const n = Qit(e),
          i = R_o(n);
        if (!i.isValid) {
          const s = `Invalid ${t} config: ${i.errors.join("; ")}`;
          return this.logger.logError(s), {
            error: s
          };
        }
        if (!!!n?.hooks) {
          const s = `Invalid ${t} config: missing 'hooks' property`;
          return this.logger.logError(s), {
            error: s
          };
        }
        return {
          config: n
        };
      } catch (n) {
        const i = `Failed to parse ${t} config JSON: ${String(n)}`;
        return this.logger.logError(i), {
          error: i
        };
      }
    }
    setupConfigFileWatcher() {
      if (this.configUri) {
        this.configFileWatchersStore.clear();
        try {
          const e = this.uriIdentityService.extUri.dirname(this.configUri);
          if (this.configFileWatchersStore.add(this.fileService.watch(e)), this.configFileWatchersStore.add(this.fileService.watch(this.configUri)), this.projectConfigUris.length > 0) for (const t of this.projectConfigUris) {
            const n = this.uriIdentityService.extUri.dirname(t);
            this.configFileWatchersStore.add(this.fileService.watch(n)), this.configFileWatchersStore.add(this.fileService.watch(t));
          }
          if (this.enterpriseConfigUri) {
            const t = this.uriIdentityService.extUri.dirname(this.enterpriseConfigUri);
            this.configFileWatchersStore.add(this.fileService.watch(t)), this.configFileWatchersStore.add(this.fileService.watch(this.enterpriseConfigUri));
          }
          this.setupClaudeConfigFileWatchers(this.configFileWatchersStore), this.configFileWatchersStore.add(It.debounce(It.filter(this.fileService.onDidFilesChange, t => {
            const n = t.contains(this.configUri, 0),
              i = t.contains(this.configUri, 1),
              r = this.projectConfigUris.some(h => t.contains(h, 0) || t.contains(h, 1));
            let s = !1,
              o = !1;
            this.enterpriseConfigUri && (s = t.contains(this.enterpriseConfigUri, 0), o = t.contains(this.enterpriseConfigUri, 1));
            let a = !1,
              c = !1,
              l = !1,
              u = !1;
            return this.isClaudeCodeHooksEnabled() && (this.claudeUserConfigUri && (a = t.contains(this.claudeUserConfigUri, 0), c = t.contains(this.claudeUserConfigUri, 1)), this.claudeProjectConfigUris.length > 0 && (l = this.claudeProjectConfigUris.some(h => t.contains(h, 0) || t.contains(h, 1)), u = this.claudeProjectLocalConfigUris.some(h => t.contains(h, 0) || t.contains(h, 1)))), n || i || r || s || o || a || c || l || u;
          }), () => {}, 1e3)(() => {
            this.reloadHooks();
          }));
        } catch (e) {
          console.error("[HOOKS] Failed to set up config file watcher:", e);
        }
      }
    }
    setupClaudeConfigFileWatchers(e) {
      if (this.isClaudeCodeHooksEnabled()) {
        if (this.claudeUserConfigUri) {
          const t = this.uriIdentityService.extUri.dirname(this.claudeUserConfigUri);
          e.add(this.fileService.watch(t)), e.add(this.fileService.watch(this.claudeUserConfigUri));
        }
        if (this.claudeProjectConfigUris.length > 0) {
          for (const t of this.claudeProjectConfigUris) {
            const n = this.uriIdentityService.extUri.dirname(t);
            e.add(this.fileService.watch(n)), e.add(this.fileService.watch(t));
          }
          for (const t of this.claudeProjectLocalConfigUris) e.add(this.fileService.watch(t));
        }
      }
    }
    _isKnownHookStep(e) {
      return E1r.includes(e);
    }
    _addHookEntriesForConfig(e, t, n) {
      for (const [i, r] of Object.entries(t.hooks)) {
        if (!this._isKnownHookStep(i) || !r?.length) continue;
        const s = e.get(i) ?? [];
        for (const o of r) s.push({
          script: o,
          configUri: n
        });
        e.set(i, s);
      }
    }
    _mergeHookConfigs(e) {
      if (e.length === 0) return;
      const t = {};
      for (const n of e) for (const [i, r] of Object.entries(n.hooks)) {
        if (!this._isKnownHookStep(i) || !r?.length) continue;
        const s = t[i] ?? [];
        s.push(...r), t[i] = s;
      }
      return {
        version: e[0]?.version ?? 1,
        hooks: t
      };
    }
    _getConfigUriForScript(e, t, n, i, r, s = !0) {
      const o = n.get(e);
      if (!o?.length) return s ? i[0] : void 0;
      const a = this._getHookKey(t),
        c = r?.get(a) ?? 0;
      let l = 0,
        u;
      for (const h of o) if (this._getHookKey(h.script) === a) {
        if (l === c) {
          u = h;
          break;
        }
        l += 1;
      }
      return r && r.set(a, c + 1), u?.configUri ? u.configUri : s ? i[0] : void 0;
    }
    _notifyHooksChanged() {
      this._invalidateClaudeHooksDedupeCache(), this._onDidHooksChange.fire(), this._updateHasConfiguredHooks(), this._updateHasHooksConfigError();
    }
    _onDidChangeTrust(e) {
      e || (this._clearProjectHookState(), this._notifyHooksChanged()), this.reloadHooks();
    }
    _clearProjectHookState() {
      this.projectHooks = void 0, this.projectHookEntriesByStep = new Map(), this.claudeProjectHooks = void 0, this.claudeProjectLocalHooks = void 0, this.claudeProjectHookEntriesByStep = new Map(), this.claudeProjectLocalHookEntriesByStep = new Map();
    }
    async reloadHooks() {
      if (!this.configUri) return;
      const e = this.configUri;
      if (this.isReloadingHooks) {
        this.reloadHooksQueued = !0;
        return;
      }
      this.isReloadingHooks = !0, this._reloadSettled = new $p(), this.logger.logInfo("Reloading hooks configuration...");
      try {
        this.hooksConfigErrors = [];
        const t = {
            warn: o => this.logger.logInfo(`[Claude] ${o}`),
            info: o => this.logger.logInfo(`[Claude] ${o}`)
          },
          n = async () => {
            try {
              let o, a, c;
              const l = new Map(),
                u = new Map();
              if (this.isClaudeCodeHooksEnabled()) {
                if (this.claudeUserConfigUri) try {
                  const h = await this._readHooksConfigText(this.claudeUserConfigUri, "claude-user", "Claude user settings.json");
                  if (h !== void 0) {
                    const {
                      config: p,
                      error: g
                    } = this.parseAndValidateClaudeConfig(h, "claude-user", t);
                    p ? (o = p, this.logger.logInfo("Loaded Claude user hooks")) : g && this.hooksConfigErrors.push({
                      source: "claude-user",
                      message: `Claude user settings.json at ${this.claudeUserConfigUri.fsPath}: ${g}`
                    });
                  } else (await this.fileService.exists(this.claudeUserConfigUri)) || this.logger.logInfo("No Claude user settings found");
                } catch (h) {
                  const p = `Error accessing Claude user config file: ${String(h)}`;
                  this.logger.logError(p), this.hooksConfigErrors.push({
                    source: "claude-user",
                    message: p
                  });
                }
                if (this.workspaceTrustManagementService.isWorkspaceTrusted()) {
                  const h = [];
                  for (const g of this.claudeProjectConfigUris) try {
                    const f = await this._readHooksConfigText(g, "claude-project", "Claude project settings.json", this._getProjectRootForHooksConfig(g));
                    if (f !== void 0) {
                      const {
                        config: v,
                        error: b
                      } = this.parseAndValidateClaudeConfig(f, "claude-project", t);
                      v ? (h.push(v), this._addHookEntriesForConfig(l, v, g), this.logger.logInfo("Loaded Claude project hooks")) : b && this.hooksConfigErrors.push({
                        source: "claude-project",
                        message: `Claude project settings.json at ${g.fsPath}: ${b}`
                      });
                    }
                  } catch (f) {
                    const v = `Error accessing Claude project config file: ${String(f)}`;
                    this.logger.logError(v), this.hooksConfigErrors.push({
                      source: "claude-project",
                      message: v
                    });
                  }
                  a = this._mergeHookConfigs(h);
                  const p = [];
                  for (const g of this.claudeProjectLocalConfigUris) try {
                    const f = await this._readHooksConfigText(g, "claude-project-local", "Claude project local settings.json", this._getProjectRootForHooksConfig(g));
                    if (f !== void 0) {
                      const {
                        config: v,
                        error: b
                      } = this.parseAndValidateClaudeConfig(f, "claude-project-local", t);
                      v ? (p.push(v), this._addHookEntriesForConfig(u, v, g), this.logger.logInfo("Loaded Claude project local hooks")) : b && this.hooksConfigErrors.push({
                        source: "claude-project-local",
                        message: `Claude project local settings.json at ${g.fsPath}: ${b}`
                      });
                    }
                  } catch (f) {
                    const v = `Error accessing Claude project local config file: ${String(f)}`;
                    this.logger.logError(v), this.hooksConfigErrors.push({
                      source: "claude-project-local",
                      message: v
                    });
                  }
                  c = this._mergeHookConfigs(p);
                }
              } else this.logger.logInfo("Claude Code hooks disabled (thirdPartyExtensibilityEnabled off)");
              (a || c) && !this.workspaceTrustManagementService.isWorkspaceTrusted() && (a = void 0, c = void 0, l.clear(), u.clear()), this.claudeUserHooks = o, this.claudeProjectHooks = a, this.claudeProjectLocalHooks = c, this.claudeProjectHookEntriesByStep = l, this.claudeProjectLocalHookEntriesByStep = u, this._invalidateClaudeHooksDedupeCache(), await this.loadPluginHooks();
            } catch (o) {
              this.logger.logError("Error loading third-party hooks", o);
            }
          },
          i = async () => {
            let o = !1;
            try {
              let a, c, l;
              const u = new Map();
              if (this.enterpriseConfigUri) try {
                const h = await this._readHooksConfigText(this.enterpriseConfigUri, "enterprise", "Enterprise hooks.json");
                if (h !== void 0) {
                  const {
                    config: p,
                    error: g
                  } = this.parseAndValidateHooksConfig(h, "enterprise");
                  p ? a = p : g && this.hooksConfigErrors.push({
                    source: "enterprise",
                    message: `Enterprise hooks.json at ${this.enterpriseConfigUri.fsPath}: ${g}`
                  }), this.logger.logConfig("enterprise", a);
                } else (await this.fileService.exists(this.enterpriseConfigUri)) || this.logger.logInfo("No enterprise hooks configuration found");
              } catch (h) {
                o = !0;
                const p = `Error accessing enterprise config file: ${String(h)}`;
                this.logger.logError(p), this.hooksConfigErrors.push({
                  source: "enterprise",
                  message: p
                });
              }
              try {
                const h = await this._readHooksConfigText(e, "user", "User hooks.json");
                if (h !== void 0) {
                  const {
                    config: p,
                    error: g
                  } = this.parseAndValidateHooksConfig(h, "user");
                  p ? c = p : g && this.hooksConfigErrors.push({
                    source: "user",
                    message: `User hooks.json at ${e.fsPath}: ${g}`
                  }), this.logger.logConfig("user", c);
                } else (await this.fileService.exists(e)) || this.logger.logInfo("No user hooks configuration found");
              } catch (h) {
                o = !0;
                const p = `Error accessing user config file: ${String(h)}`;
                this.logger.logError(p), this.hooksConfigErrors.push({
                  source: "user",
                  message: p
                });
              }
              if (this.projectConfigUris.length > 0) {
                if (this.workspaceTrustManagementService.isWorkspaceTrusted()) {
                  const h = [];
                  for (const p of this.projectConfigUris) try {
                    const g = await this._readHooksConfigText(p, "project", "Project hooks.json", this._getProjectRootForHooksConfig(p));
                    if (g !== void 0) {
                      const {
                        config: f,
                        error: v
                      } = this.parseAndValidateHooksConfig(g, "project");
                      f ? (h.push(f), this._addHookEntriesForConfig(u, f, p)) : v && this.hooksConfigErrors.push({
                        source: "project",
                        message: `Project hooks.json at ${p.fsPath}: ${v}`
                      });
                    }
                  } catch (g) {
                    o = !0;
                    const f = `Error accessing project config file: ${String(g)}`;
                    this.logger.logError(f), this.hooksConfigErrors.push({
                      source: "project",
                      message: f
                    });
                  }
                  l = this._mergeHookConfigs(h), this.logger.logConfig("project", l), l || this.logger.logInfo("No project hooks configuration found");
                } else this.logger.logInfo("Project hooks disabled in untrusted workspace");
              } else this.logger.logInfo("No workspace project hooks configuration paths found");
              return l && !this.workspaceTrustManagementService.isWorkspaceTrusted() && (l = void 0, u.clear()), this.enterpriseHooks = a, this.userHooks = c, this.projectHooks = l, this.projectHookEntriesByStep = u, !o;
            } catch (a) {
              return this.logger.logError("Error loading Cursor disk hooks", a), !1;
            }
          },
          r = n(),
          s = await i();
        this._notifyHooksChanged(), this._onCursorDiskHooksLoaded(s), await r, this._notifyHooksChanged();
      } catch (t) {
        this.logger.logError("Error loading hooks from config", t), JKe(t), this.userHooks = void 0, this.enterpriseHooks = void 0, this.claudeUserHooks = void 0, this._clearProjectHookState(), this.pluginHooks.clear(), this.pluginInstallPathByHookCommand.clear(), this.hooksConfigErrors = [], this._notifyHooksChanged();
      } finally {
        this.isReloadingHooks = !1;
        const t = this._reloadSettled;
        this._reloadSettled = void 0, this.reloadHooksQueued && (this.reloadHooksQueued = !1, this.reloadHooks()), t?.complete();
      }
    }
    async _waitForInFlightReload(e) {
      if (!this.isReloadingHooks) return;
      const t = qqS,
        n = Date.now() + t;
      for (; this.isReloadingHooks && this._reloadSettled;) {
        const i = n - Date.now();
        if (i <= 0) {
          this.logger.logInfo(`Hooks reload still in flight after ${t}ms; executing step ${e} against the currently loaded configuration`);
          return;
        }
        await op(this._reloadSettled.p, i);
      }
    }
    _invalidateClaudeHooksDedupeCache() {
      this._claudeHooksDedupeCache = void 0;
    }
    _buildCursorHookKeys() {
      const e = new Map(),
        t = [this.enterpriseHooks, this.userHooks, this.projectHooks];
      for (const n of t) if (n?.hooks) for (const [i, r] of Object.entries(n.hooks)) {
        if (!r) continue;
        let s = e.get(i);
        s || (s = new Set(), e.set(i, s));
        for (const o of r) s.add(this._getHookKey(o));
      }
      for (const [n, i] of this.teamHooks.entries()) {
        let r = e.get(n);
        r || (r = new Set(), e.set(n, r));
        for (const s of i) r.add(this._getHookKey(s));
      }
      return e;
    }
    _getDeduplicatedClaudeHooks() {
      if (this._claudeHooksDedupeCache) return this._claudeHooksDedupeCache;
      const e = this._buildCursorHookKeys(),
        t = (n, i) => {
          if (!n?.hooks) return n;
          const r = {};
          let s = !1;
          for (const [o, a] of Object.entries(n.hooks)) {
            if (!a) continue;
            const c = e.get(o);
            if (!c || c.size === 0) {
              r[o] = a;
              continue;
            }
            const l = a.filter(u => {
              const h = this._getHookKey(u);
              return c.has(h) ? (this.logger.logInfo(`Removed duplicate ${i} hook for ${o}: ${h}`), !1) : !0;
            });
            r[o] = l, l.length !== a.length && (s = !0);
          }
          return s ? {
            version: n.version,
            hooks: r
          } : n;
        };
      return this._claudeHooksDedupeCache = {
        claudeUser: t(this.claudeUserHooks, "claude-user"),
        claudeProject: t(this.claudeProjectHooks, "claude-project"),
        claudeProjectLocal: t(this.claudeProjectLocalHooks, "claude-project-local")
      }, this._claudeHooksDedupeCache;
    }
    get _effectiveClaudeUserHooks() {
      return this._getDeduplicatedClaudeHooks().claudeUser;
    }
    get _effectiveClaudeProjectHooks() {
      return this._getDeduplicatedClaudeHooks().claudeProject;
    }
    get _effectiveClaudeProjectLocalHooks() {
      return this._getDeduplicatedClaudeHooks().claudeProjectLocal;
    }
    parseAndValidateClaudeConfig(e, t, n) {
      try {
        const i = JSON.parse(e);
        if (!re_(i, {
          allowMatcherlessStop: !0
        })) return {};
        const r = ie_(e, n);
        if (!r) return {
          error: `Failed to parse ${t} Claude hooks configuration`
        };
        const s = R_o(r);
        return s.isValid ? {
          config: r
        } : {
          error: `Invalid ${t} Claude transformed config: ${s.errors.join("; ")}`
        };
      } catch (i) {
        return {
          error: `Failed to parse ${t} JSON: ${String(i)}`
        };
      }
    }
    async loadPluginHooks() {
      const e = new Map(),
        t = new Map();
      try {
        if (!this.isClaudeCodeHooksEnabled() || !this.experimentService.checkFeatureGate("enable_cc_plugin_import", {
          disableExposureLog: !1
        })) return;
        const n = await this.pluginsProviderService.getPluginHooks(),
          i = new Map();
        try {
          const r = await this.pluginsProviderService.getLoadedPluginsSummary();
          for (const s of r) i.set(s.id, s.name);
        } catch (r) {
          this.logger.logError("Failed to load plugin names for hooks display", r);
        }
        n?.errors?.length && this.hooksConfigErrors.push(...n.errors);
        for (const r of n?.hooks ?? []) {
          const s = r.plugin ?? i.get(r.pluginKey) ?? this._derivePluginDisplayName(r.pluginKey);
          e.set(r.pluginKey, {
            installPath: r.installPath,
            config: r.config,
            displayName: s,
            plugin: r.plugin,
            marketplace: r.marketplace,
            pluginId: r.pluginId,
            marketplaceId: r.marketplaceId
          });
          for (const o of Object.values(r.config.hooks)) if (o) for (const a of o) "command" in a && !t.has(a.command) && t.set(a.command, r.installPath);
        }
      } catch (n) {
        this.logger.logError("Failed to load plugin hooks", n), JKe(n);
      } finally {
        this.pluginHooks = e, this.pluginInstallPathByHookCommand = t;
      }
    }
    _derivePluginDisplayName(e) {
      let t = e.includes("/") ? e.split("/").pop() ?? e : e;
      t = t.replace(/-HEAD$/i, "");
      const n = t.match(/^(.*)-[0-9a-f]{32,}$/i);
      return n?.[1] && (t = n[1]), this._titleCasePluginToken(t);
    }
    _titleCasePluginToken(e) {
      return e.replace(/[_/.-]+/g, " ").trim().split(/\s+/).filter(Boolean).map(t => t.charAt(0).toUpperCase() + t.slice(1)).join(" ");
    }
    _updateHasConfiguredHooks() {
      this._hasConfiguredHooks.set(this.hasAnyHooks(), void 0);
    }
    _updateHasHooksConfigError() {
      this._hasHooksConfigError.set(this.hooksConfigErrors.length > 0, void 0);
    }
    async refreshTeamHooks() {
      try {
        await this._doRefreshTeamHooks();
      } catch (e) {
        this.logger.logError("Error refreshing team hooks", e);
      }
    }
    async _doRefreshTeamHooks() {
      this.logger.logInfo("Refreshing team hooks..."), this._teamMembershipResolvedListener.clear();
      {
        const e = this.cursorAuthenticationService.getTeamId();
        if (!e) {
          this.teamHooks.size > 0 && (this.teamHooks = new Map(), this.teamHooksDir = void 0, this.logger.logInfo("Cleared team hooks - user has no team"), this._onDidHooksChange.fire()), this.cursorAuthenticationService.hasResolvedTeamMembership() || !this.cursorAuthenticationService.getCurrentAuthId() ? this._settleInitialTeamRefresh() : this._teamMembershipResolvedListener.value = this.cursorAuthenticationService.onDidResolveTeamMembership(() => {
            this.refreshTeamHooks();
          });
          return;
        }
        const n = await (await this.cursorAuthenticationService.dashboardClient()).getTeamHooks({
            activeOnly: !0
          }),
          i = await this._getBackendOS(),
          r = i === Wl.Windows ? "Windows" : i === Wl.Macintosh ? "Macintosh" : "Linux",
          s = n.hooks.filter(p => p.operatingSystems && p.operatingSystems.includes(r));
        if (s.length === 0) {
          this.logger.logInfo("No active team hooks found for OS"), this._recordTeamHooksLoad({
            teamId: e,
            hasHooks: !1
          }), this._settleInitialTeamRefresh();
          return;
        }
        const o = await this.pathService.userHome(),
          a = this.uriIdentityService.extUri.joinPath(o, ".cursor", "managed", `team_${e}`, "hooks");
        this.teamHooksDir = a, (await this.fileService.exists(a)) || this.showTeamHooksFirstTimeNotification(e);
        try {
          await this.fileService.createFolder(a);
        } catch {}
        const l = new Map(),
          u = new Set();
        for (const p of s) {
          const g = l.get(p.hookStep) || [];
          if ((p.hookType === "prompt" ? "prompt" : "command") === "prompt") {
            const y = p.promptContent?.trim();
            if (!y) {
              this.logger.logError(`Skipping team prompt hook ${p.scriptName}: missing prompt content`);
              continue;
            }
            g.push({
              type: "prompt",
              prompt: y,
              model: p.promptModel?.trim() || void 0,
              _teamScriptName: p.scriptName,
              _teamHookId: p.id.toString()
            }), l.set(p.hookStep, g);
            continue;
          }
          if (p.scriptContent === void 0) {
            this.logger.logError(`Skipping team command hook ${p.scriptName}: missing script content`);
            continue;
          }
          let v = p.scriptName || `team-hook-${p.id}`;
          i === Wl.Windows && !v.endsWith(".ps1") && !v.endsWith(".bat") && !v.endsWith(".cmd") && (v = `${v}.ps1`);
          let b = this.uriIdentityService.extUri.joinPath(a, v);
          try {
            const y = Ai.fromString(p.scriptContent);
            await this.fileService.writeFile(b, y), i !== Wl.Windows && (await this._makeExecutable(b)), u.add(v), g.push({
              command: await this._getCwdString(b),
              _teamScriptName: p.scriptName,
              _teamHookId: p.id.toString()
            }), l.set(p.hookStep, g);
          } catch (y) {
            this.logger.logError(`Failed to write team hook ${p.scriptName}`, y);
          }
        }
        try {
          const p = await this.fileService.resolve(a);
          if (p.children) {
            for (const g of p.children) if (!g.isDirectory && !u.has(g.name)) try {
              await this.fileService.del(g.resource), this.logger.logInfo(`Cleaned up old team hook: ${g.name}`);
            } catch (f) {
              this.logger.logError(`Failed to delete old team hook ${g.name}`, f);
            }
          }
        } catch (p) {
          p.code !== "FileNotFound" && this.logger.logError("Failed to clean up old team hooks", p);
        }
        !this.mapsEqual(this.teamHooks, l) && (this.teamHooks = l, this.logger.logInfo(`Team hooks updated: ${l.size} hook steps configured`), this._invalidateClaudeHooksDedupeCache(), this._onDidHooksChange.fire()), this._recordTeamHooksLoad({
          teamId: e,
          hasHooks: !0
        }), this._settleInitialTeamRefresh();
      }
    }
    _startTeamHooksRefreshLoop() {
      if (this._store.isDisposed || this._teamHooksRefreshPoller.value) return;
      const e = this._createTeamHooksRefreshPoller();
      this._teamHooksRefreshPoller.value = e, e.notifyExternalTickCompleted(), e.resetBackoff();
    }
    _createTeamHooksRefreshPoller() {
      const e = GqS,
        t = TCm;
      return new qq(() => this._doRefreshTeamHooks(), {
        focusedIntervalMs: e,
        unfocusedIntervalMs: t,
        maxIntervalMs: TCm,
        focus: this.hostService,
        getErrorBackoffMs: n => M7e(n),
        onTickError: n => this.logger.logError("Error refreshing team hooks", n),
        context: rn
      });
    }