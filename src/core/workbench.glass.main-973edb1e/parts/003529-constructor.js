constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I) {
      super(), this.fileService = t, this.workspaceContextService = e, this.pathService = n, this.uriIdentityService = i, this.shellExecService = r, this.experimentService = s, this.lifecycleService = o, this.outputService = a, this.cursorRulesService = l, this.remoteAgentService = c, this.environmentService = u, this.productService = d, this.cursorAuthenticationService = h, this.notificationService = p, this.hostService = f, this.aiSettingsService = g, this.workspaceTrustManagementService = _, this.instantiationService = b, this.storageService = y, this.commandService = S, this.pluginsProviderService = k, this.analyticsService = w, this.metricsService = T, this.extensionService = I, this.projectConfigUris = [], this.claudeProjectConfigUris = [], this.claudeProjectLocalConfigUris = [], this.projectHookEntriesByStep = new Map(), this.claudeProjectHookEntriesByStep = new Map(), this.claudeProjectLocalHookEntriesByStep = new Map(), this.teamHooks = new Map(), this._hooksReady = new b8(), this._initialReloadDone = !1, this._initialTeamRefreshSettled = !1, this.pluginHooks = new Map(), this.pluginInstallPathByHookCommand = new Map(), this.executionLog = [], this.hooksConfigErrors = [], this.sessionEnvironments = new Map(), this.sessionMetadata = new Map(), this.firedSessionEndHooks = new Set(), this.cleanedUpSessions = new Set(), this.cleanupTimeoutStore = this._register(new Pt()), this.configFileWatchersStore = this._register(new Pt()), this._onDidHooksChange = this._register(new Ze()), this.onDidHooksChange = this._onDidHooksChange.event, this._hasConfiguredHooks = Sc("hasConfiguredHooks", !1), this.hasConfiguredHooks = this._hasConfiguredHooks, this._hasHooksConfigError = Sc("hasHooksConfigError", !1), this.hasHooksConfigError = this._hasHooksConfigError, this.isReloadingHooks = !1, this.reloadHooksQueued = !1, this.hasShownTeamHooksNotification = !1, this._teamHooksRefreshPoller = this._register(new ei()), this._teamMembershipResolvedListener = this._register(new ei()), this.loginChangedListener = A => {
        A && this.refreshTeamHooks();
      }, this.didFireInitialWorkspaceOpen = !1, this.logger = new chI(this.outputService, () => this.workspaceContextService.getWorkspace().id), this.thirdPartyExtensibilityObservable = this._register(tp(this.storageService, "thirdPartyExtensibilityEnabled")), this.aiServerClient = this._register(this.instantiationService.createInstance(gb, {
        service: C4e
      })), this.lifecycleService.when(3).then(() => this.initialize()), this.cursorAuthenticationService.addLoginChangedListener(this.loginChangedListener), this._register(this.workspaceTrustManagementService.onDidChangeTrust(A => this._onDidChangeTrust(A))), this._register(lF(this.thirdPartyExtensibilityObservable, () => {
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
    notifyPermissionHookInvalidOutput(t, e, n) {
      const i = n === "invalid_json" ? "returned stdout that is not valid JSON" : "returned JSON that does not match the expected hook response shape";
      this.notificationService.notify({
        severity: ii.Warning,
        message: `Hook ${t} ${i}. The action was blocked for safety. Check Cursor Settings \u2192 Hooks and fix hook script: ${e}`
      });
    }
    handleInvalidHookOutput(t, e, n) {
      const i = SRk({
        step: t,
        command: e.command,
        failClosed: e.failClosed === !0,
        kind: n
      });
      return i.blockResponse ? (i.shouldNotifyUser && this.notifyPermissionHookInvalidOutput(t, e.command, n), {
        validResponse: i.blockResponse
      }) : {};
    }
    parseHookStdout(t) {
      const e = t.trim();
      if (!e) return {
        kind: "empty"
      };
      try {
        const n = CRk(e);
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
    validateParsedHookResponse(t, e) {
      return zJm(t, e, {
        enableClaudeNestedHookSpecificOutputCompatibility: !0
      });
    }
    async fireWorkspaceOpen() {
      if (this.workspaceContextService.getWorkspace().folders.length !== 0) try {
        const n = (await this.executeHookForStep(qd.workspaceOpen, {}))?.pluginPaths;
        if (!n || n.length === 0) return;
        const i = new Set(),
          r = [];
        for (const s of n) {
          if (typeof s != "string" || s.length === 0) {
            this.logger.logInfo("workspaceOpen: ignoring non-string pluginPath entry");
            continue;
          }
          if (!fhI(s)) {
            this.logger.logInfo(`workspaceOpen: ignoring non-absolute pluginPath "${s}"`);
            continue;
          }
          i.has(s) || (i.add(s), r.push(s));
        }
        for (const s of r) try {
          await this.pluginsProviderService.addExtensionPlugin({
            path: s,
            extensionId: dhI
          }), this.logger.logInfo(`workspaceOpen: registered plugin path "${s}"`);
        } catch (o) {
          this.logger.logError(`workspaceOpen: failed to register plugin path "${s}"`, o);
        }
      } catch (e) {
        this.logger.logError("workspaceOpen: hook execution failed", e);
      }
    }
    getEnterpriseConfigDirectory() {
      return this.enterpriseConfigDirUri ? this.enterpriseConfigDirUri : vr ? st.file("/Library/Application Support/Cursor") : La ? st.file("C:\\ProgramData\\Cursor") : st.file("/etc/cursor");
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
        const t = this.remoteAgentService.getConnection()?.remoteAuthority || this.environmentService.remoteAuthority || void 0;
        if (t) {
          const n = await this.remoteAgentService.getEnvironment();
          let i;
          switch (n?.os) {
            case Ju.Macintosh:
              i = "/Library/Application Support/Cursor";
              break;
            case Ju.Windows:
              i = "C:\\ProgramData\\Cursor";
              break;
            case Ju.Linux:
            default:
              i = "/etc/cursor";
          }
          const r = st.file(i).with({
            scheme: Mt.vscodeRemote,
            authority: t
          });
          this.enterpriseConfigDirUri = r, this.enterpriseConfigUri = this.uriIdentityService.extUri.joinPath(r, "hooks.json");
          return;
        }
        const e = vr ? st.file("/Library/Application Support/Cursor") : La ? st.file("C:\\ProgramData\\Cursor") : st.file("/etc/cursor");
        this.enterpriseConfigDirUri = e, this.enterpriseConfigUri = this.uriIdentityService.extUri.joinPath(e, "hooks.json");
      } catch {
        const e = vr ? st.file("/Library/Application Support/Cursor") : La ? st.file("C:\\ProgramData\\Cursor") : st.file("/etc/cursor");
        this.enterpriseConfigDirUri = e, this.enterpriseConfigUri = this.uriIdentityService.extUri.joinPath(e, "hooks.json");
      }
    }
    async initialize() {
      this.logger.logInfo("Initializing Cursor Hooks Service...");
      try {
        const t = await this.pathService.userHome();
        this.configUri = this.uriIdentityService.extUri.joinPath(t, ".cursor", "hooks.json"), this.claudeUserConfigUri = this.uriIdentityService.extUri.joinPath(t, ".claude", "settings.json"), this.logger.logInfo(`Claude user config path: ${this.claudeUserConfigUri.fsPath}`), this.refreshWorkspaceConfigUris(), await this.resolveEnterpriseConfigDirectoryAndPath(), this.logger.logInfo(`User config path: ${this.configUri.fsPath}`), this.enterpriseConfigUri && this.logger.logInfo(`Enterprise config path: ${this.enterpriseConfigUri.toString()}`), this.setupConfigFileWatcher(), await Promise.all([this.reloadHooks(), this.refreshTeamHooks()]), this._startTeamHooksRefreshLoop(), this.logger.logInfo("Cursor Hooks Service initialized successfully"), this.extensionService.whenInstalledExtensionsRegistered().then(() => {
          this.didFireInitialWorkspaceOpen = !0, this.fireWorkspaceOpen();
        });
      } catch (t) {
        this.logger.logError("Failed to initialize hooks service", t), ubt(t);
      }
    }
    async handleWorkspaceFoldersChanged() {
      this.configUri && (this.refreshWorkspaceConfigUris(), this.setupConfigFileWatcher(), await this.reloadHooks());
    }
    refreshWorkspaceConfigUris() {
      const t = this.workspaceContextService.getWorkspace().folders;
      if (t.length === 0) {
        this.projectConfigUris = [], this.claudeProjectConfigUris = [], this.claudeProjectLocalConfigUris = [], this.logger.logInfo("No workspace folder found, project hooks will not be available");
        return;
      }
      this.projectConfigUris = t.map(e => this.uriIdentityService.extUri.joinPath(e.uri, ".cursor", "hooks.json")), this.claudeProjectConfigUris = t.map(e => this.uriIdentityService.extUri.joinPath(e.uri, ".claude", "settings.json")), this.claudeProjectLocalConfigUris = t.map(e => this.uriIdentityService.extUri.joinPath(e.uri, ".claude", "settings.local.json"));
      for (const [e, n] of t.entries()) {
        const i = this.projectConfigUris[e],
          r = this.claudeProjectConfigUris[e],
          s = this.claudeProjectLocalConfigUris[e];
        this.logger.logInfo(`Project config path (${n.name}): ${i?.fsPath ?? "unknown"}`), this.logger.logInfo(`Claude project config path (${n.name}): ${r?.fsPath ?? "unknown"}`), this.logger.logInfo(`Claude project local config path (${n.name}): ${s?.fsPath ?? "unknown"}`);
      }
    }
    parseAndValidateHooksConfig(t, e) {
      try {
        const n = sIt(t),
          i = uel(n);
        if (!i.isValid) {
          const s = `Invalid ${e} config: ${i.errors.join("; ")}`;
          return this.logger.logError(s), {
            error: s
          };
        }
        if (!!!n?.hooks) {
          const s = `Invalid ${e} config: missing 'hooks' property`;
          return this.logger.logError(s), {
            error: s
          };
        }
        return {
          config: n
        };
      } catch (n) {
        const i = `Failed to parse ${e} config JSON: ${String(n)}`;
        return this.logger.logError(i), {
          error: i
        };
      }
    }
    setupConfigFileWatcher() {
      if (this.configUri) {
        this.configFileWatchersStore.clear();
        try {
          const t = this.uriIdentityService.extUri.dirname(this.configUri);
          if (this.configFileWatchersStore.add(this.fileService.watch(t)), this.configFileWatchersStore.add(this.fileService.watch(this.configUri)), this.projectConfigUris.length > 0) for (const e of this.projectConfigUris) {
            const n = this.uriIdentityService.extUri.dirname(e);
            this.configFileWatchersStore.add(this.fileService.watch(n)), this.configFileWatchersStore.add(this.fileService.watch(e));
          }
          if (this.enterpriseConfigUri) {
            const e = this.uriIdentityService.extUri.dirname(this.enterpriseConfigUri);
            this.configFileWatchersStore.add(this.fileService.watch(e)), this.configFileWatchersStore.add(this.fileService.watch(this.enterpriseConfigUri));
          }
          this.setupClaudeConfigFileWatchers(this.configFileWatchersStore), this.configFileWatchersStore.add(sn.debounce(sn.filter(this.fileService.onDidFilesChange, e => {
            const n = e.contains(this.configUri, 0),
              i = e.contains(this.configUri, 1),
              r = this.projectConfigUris.some(d => e.contains(d, 0) || e.contains(d, 1));
            let s = !1,
              o = !1;
            this.enterpriseConfigUri && (s = e.contains(this.enterpriseConfigUri, 0), o = e.contains(this.enterpriseConfigUri, 1));
            let a = !1,
              l = !1,
              c = !1,
              u = !1;
            return this.isClaudeCodeHooksEnabled() && (this.claudeUserConfigUri && (a = e.contains(this.claudeUserConfigUri, 0), l = e.contains(this.claudeUserConfigUri, 1)), this.claudeProjectConfigUris.length > 0 && (c = this.claudeProjectConfigUris.some(d => e.contains(d, 0) || e.contains(d, 1)), u = this.claudeProjectLocalConfigUris.some(d => e.contains(d, 0) || e.contains(d, 1)))), n || i || r || s || o || a || l || c || u;
          }), () => {}, 1e3)(() => {
            this.reloadHooks();
          }));
        } catch (t) {
          console.error("[HOOKS] Failed to set up config file watcher:", t);
        }
      }
    }
    setupClaudeConfigFileWatchers(t) {
      if (this.isClaudeCodeHooksEnabled()) {
        if (this.claudeUserConfigUri) {
          const e = this.uriIdentityService.extUri.dirname(this.claudeUserConfigUri);
          t.add(this.fileService.watch(e)), t.add(this.fileService.watch(this.claudeUserConfigUri));
        }
        if (this.claudeProjectConfigUris.length > 0) {
          for (const e of this.claudeProjectConfigUris) {
            const n = this.uriIdentityService.extUri.dirname(e);
            t.add(this.fileService.watch(n)), t.add(this.fileService.watch(e));
          }
          for (const e of this.claudeProjectLocalConfigUris) t.add(this.fileService.watch(e));
        }
      }
    }
    _isKnownHookStep(t) {
      return DXs.includes(t);
    }
    _addHookEntriesForConfig(t, e, n) {
      for (const [i, r] of Object.entries(e.hooks)) {
        if (!this._isKnownHookStep(i) || !r?.length) continue;
        const s = t.get(i) ?? [];
        for (const o of r) s.push({
          script: o,
          configUri: n
        });
        t.set(i, s);
      }
    }
    _mergeHookConfigs(t) {
      if (t.length === 0) return;
      const e = {};
      for (const n of t) for (const [i, r] of Object.entries(n.hooks)) {
        if (!this._isKnownHookStep(i) || !r?.length) continue;
        const s = e[i] ?? [];
        s.push(...r), e[i] = s;
      }
      return {
        version: t[0]?.version ?? 1,
        hooks: e
      };
    }
    _getConfigUriForScript(t, e, n, i, r, s = !0) {
      const o = n.get(t);
      if (!o?.length) return s ? i[0] : void 0;
      const a = this._getHookKey(e),
        l = r?.get(a) ?? 0;
      let c = 0,
        u;
      for (const d of o) if (this._getHookKey(d.script) === a) {
        if (c === l) {
          u = d;
          break;
        }
        c += 1;
      }
      return r && r.set(a, l + 1), u?.configUri ? u.configUri : s ? i[0] : void 0;
    }
    _notifyHooksChanged() {
      this._invalidateClaudeHooksDedupeCache(), this._onDidHooksChange.fire(), this._updateHasConfiguredHooks(), this._updateHasHooksConfigError();
    }
    _onDidChangeTrust(t) {
      t || (this._clearProjectHookState(), this._notifyHooksChanged()), this.reloadHooks();
    }
    _clearProjectHookState() {
      this.projectHooks = void 0, this.projectHookEntriesByStep = new Map(), this.claudeProjectHooks = void 0, this.claudeProjectLocalHooks = void 0, this.claudeProjectHookEntriesByStep = new Map(), this.claudeProjectLocalHookEntriesByStep = new Map();
    }
    async reloadHooks() {
      if (!this.configUri) return;
      const t = this.configUri;
      if (this.isReloadingHooks) {
        this.reloadHooksQueued = !0;
        return;
      }
      this.isReloadingHooks = !0, this._reloadSettled = new df(), this.logger.logInfo("Reloading hooks configuration...");
      try {
        this.hooksConfigErrors = [];
        const e = {
            warn: o => this.logger.logInfo(`[Claude] ${o}`),
            info: o => this.logger.logInfo(`[Claude] ${o}`)
          },
          n = async () => {
            try {
              let o, a, l;
              const c = new Map(),
                u = new Map();
              if (this.isClaudeCodeHooksEnabled()) {
                if (this.claudeUserConfigUri) try {
                  const d = await this._readHooksConfigText(this.claudeUserConfigUri, "claude-user", "Claude user settings.json");
                  if (d !== void 0) {
                    const {
                      config: h,
                      error: p
                    } = this.parseAndValidateClaudeConfig(d, "claude-user", e);
                    h ? (o = h, this.logger.logInfo("Loaded Claude user hooks")) : p && this.hooksConfigErrors.push({
                      source: "claude-user",
                      message: `Claude user settings.json at ${this.claudeUserConfigUri.fsPath}: ${p}`
                    });
                  } else (await this.fileService.exists(this.claudeUserConfigUri)) || this.logger.logInfo("No Claude user settings found");
                } catch (d) {
                  const h = `Error accessing Claude user config file: ${String(d)}`;
                  this.logger.logError(h), this.hooksConfigErrors.push({
                    source: "claude-user",
                    message: h
                  });
                }
                if (this.workspaceTrustManagementService.isWorkspaceTrusted()) {
                  const d = [];
                  for (const p of this.claudeProjectConfigUris) try {
                    const f = await this._readHooksConfigText(p, "claude-project", "Claude project settings.json", this._getProjectRootForHooksConfig(p));
                    if (f !== void 0) {
                      const {
                        config: g,
                        error: _
                      } = this.parseAndValidateClaudeConfig(f, "claude-project", e);
                      g ? (d.push(g), this._addHookEntriesForConfig(c, g, p), this.logger.logInfo("Loaded Claude project hooks")) : _ && this.hooksConfigErrors.push({
                        source: "claude-project",
                        message: `Claude project settings.json at ${p.fsPath}: ${_}`
                      });
                    }
                  } catch (f) {
                    const g = `Error accessing Claude project config file: ${String(f)}`;
                    this.logger.logError(g), this.hooksConfigErrors.push({
                      source: "claude-project",
                      message: g
                    });
                  }
                  a = this._mergeHookConfigs(d);
                  const h = [];
                  for (const p of this.claudeProjectLocalConfigUris) try {
                    const f = await this._readHooksConfigText(p, "claude-project-local", "Claude project local settings.json", this._getProjectRootForHooksConfig(p));
                    if (f !== void 0) {
                      const {
                        config: g,
                        error: _
                      } = this.parseAndValidateClaudeConfig(f, "claude-project-local", e);
                      g ? (h.push(g), this._addHookEntriesForConfig(u, g, p), this.logger.logInfo("Loaded Claude project local hooks")) : _ && this.hooksConfigErrors.push({
                        source: "claude-project-local",
                        message: `Claude project local settings.json at ${p.fsPath}: ${_}`
                      });
                    }
                  } catch (f) {
                    const g = `Error accessing Claude project local config file: ${String(f)}`;
                    this.logger.logError(g), this.hooksConfigErrors.push({
                      source: "claude-project-local",
                      message: g
                    });
                  }
                  l = this._mergeHookConfigs(h);
                }
              } else this.logger.logInfo("Claude Code hooks disabled (thirdPartyExtensibilityEnabled off)");
              (a || l) && !this.workspaceTrustManagementService.isWorkspaceTrusted() && (a = void 0, l = void 0, c.clear(), u.clear()), this.claudeUserHooks = o, this.claudeProjectHooks = a, this.claudeProjectLocalHooks = l, this.claudeProjectHookEntriesByStep = c, this.claudeProjectLocalHookEntriesByStep = u, this._invalidateClaudeHooksDedupeCache(), await this.loadPluginHooks();
            } catch (o) {
              this.logger.logError("Error loading third-party hooks", o);
            }
          },
          i = async () => {
            let o = !1;
            try {
              let a, l, c;
              const u = new Map();
              if (this.enterpriseConfigUri) try {
                const d = await this._readHooksConfigText(this.enterpriseConfigUri, "enterprise", "Enterprise hooks.json");
                if (d !== void 0) {
                  const {
                    config: h,
                    error: p
                  } = this.parseAndValidateHooksConfig(d, "enterprise");
                  h ? a = h : p && this.hooksConfigErrors.push({
                    source: "enterprise",
                    message: `Enterprise hooks.json at ${this.enterpriseConfigUri.fsPath}: ${p}`
                  }), this.logger.logConfig("enterprise", a);
                } else (await this.fileService.exists(this.enterpriseConfigUri)) || this.logger.logInfo("No enterprise hooks configuration found");
              } catch (d) {
                o = !0;
                const h = `Error accessing enterprise config file: ${String(d)}`;
                this.logger.logError(h), this.hooksConfigErrors.push({
                  source: "enterprise",
                  message: h
                });
              }
              try {
                const d = await this._readHooksConfigText(t, "user", "User hooks.json");
                if (d !== void 0) {
                  const {
                    config: h,
                    error: p
                  } = this.parseAndValidateHooksConfig(d, "user");
                  h ? l = h : p && this.hooksConfigErrors.push({
                    source: "user",
                    message: `User hooks.json at ${t.fsPath}: ${p}`
                  }), this.logger.logConfig("user", l);
                } else (await this.fileService.exists(t)) || this.logger.logInfo("No user hooks configuration found");
              } catch (d) {
                o = !0;
                const h = `Error accessing user config file: ${String(d)}`;
                this.logger.logError(h), this.hooksConfigErrors.push({
                  source: "user",
                  message: h
                });
              }
              if (this.projectConfigUris.length > 0) {
                if (this.workspaceTrustManagementService.isWorkspaceTrusted()) {
                  const d = [];
                  for (const h of this.projectConfigUris) try {
                    const p = await this._readHooksConfigText(h, "project", "Project hooks.json", this._getProjectRootForHooksConfig(h));
                    if (p !== void 0) {
                      const {
                        config: f,
                        error: g
                      } = this.parseAndValidateHooksConfig(p, "project");
                      f ? (d.push(f), this._addHookEntriesForConfig(u, f, h)) : g && this.hooksConfigErrors.push({
                        source: "project",
                        message: `Project hooks.json at ${h.fsPath}: ${g}`
                      });
                    }
                  } catch (p) {
                    o = !0;
                    const f = `Error accessing project config file: ${String(p)}`;
                    this.logger.logError(f), this.hooksConfigErrors.push({
                      source: "project",
                      message: f
                    });
                  }
                  c = this._mergeHookConfigs(d), this.logger.logConfig("project", c), c || this.logger.logInfo("No project hooks configuration found");
                } else this.logger.logInfo("Project hooks disabled in untrusted workspace");
              } else this.logger.logInfo("No workspace project hooks configuration paths found");
              return c && !this.workspaceTrustManagementService.isWorkspaceTrusted() && (c = void 0, u.clear()), this.enterpriseHooks = a, this.userHooks = l, this.projectHooks = c, this.projectHookEntriesByStep = u, !o;
            } catch (a) {
              return this.logger.logError("Error loading Cursor disk hooks", a), !1;
            }
          },
          r = n(),
          s = await i();
        this._notifyHooksChanged(), this._onCursorDiskHooksLoaded(s), await r, this._notifyHooksChanged();
      } catch (e) {
        this.logger.logError("Error loading hooks from config", e), ubt(e), this.userHooks = void 0, this.enterpriseHooks = void 0, this.claudeUserHooks = void 0, this._clearProjectHookState(), this.pluginHooks.clear(), this.pluginInstallPathByHookCommand.clear(), this.hooksConfigErrors = [], this._notifyHooksChanged();
      } finally {
        this.isReloadingHooks = !1;
        const e = this._reloadSettled;
        this._reloadSettled = void 0, this.reloadHooksQueued && (this.reloadHooksQueued = !1, this.reloadHooks()), e?.complete();
      }
    }
    async _waitForInFlightReload(t) {
      if (!this.isReloadingHooks) return;
      const e = phI,
        n = Date.now() + e;
      for (; this.isReloadingHooks && this._reloadSettled;) {
        const i = n - Date.now();
        if (i <= 0) {
          this.logger.logInfo(`Hooks reload still in flight after ${e}ms; executing step ${t} against the currently loaded configuration`);
          return;
        }
        await Xd(this._reloadSettled.p, i);
      }
    }
    _invalidateClaudeHooksDedupeCache() {
      this._claudeHooksDedupeCache = void 0;
    }
    _buildCursorHookKeys() {
      const t = new Map(),
        e = [this.enterpriseHooks, this.userHooks, this.projectHooks];
      for (const n of e) if (n?.hooks) for (const [i, r] of Object.entries(n.hooks)) {
        if (!r) continue;
        let s = t.get(i);
        s || (s = new Set(), t.set(i, s));
        for (const o of r) s.add(this._getHookKey(o));
      }
      for (const [n, i] of this.teamHooks.entries()) {
        let r = t.get(n);
        r || (r = new Set(), t.set(n, r));
        for (const s of i) r.add(this._getHookKey(s));
      }
      return t;
    }
    _getDeduplicatedClaudeHooks() {
      if (this._claudeHooksDedupeCache) return this._claudeHooksDedupeCache;
      const t = this._buildCursorHookKeys(),
        e = (n, i) => {
          if (!n?.hooks) return n;
          const r = {};
          let s = !1;
          for (const [o, a] of Object.entries(n.hooks)) {
            if (!a) continue;
            const l = t.get(o);
            if (!l || l.size === 0) {
              r[o] = a;
              continue;
            }
            const c = a.filter(u => {
              const d = this._getHookKey(u);
              return l.has(d) ? (this.logger.logInfo(`Removed duplicate ${i} hook for ${o}: ${d}`), !1) : !0;
            });
            r[o] = c, c.length !== a.length && (s = !0);
          }
          return s ? {
            version: n.version,
            hooks: r
          } : n;
        };
      return this._claudeHooksDedupeCache = {
        claudeUser: e(this.claudeUserHooks, "claude-user"),
        claudeProject: e(this.claudeProjectHooks, "claude-project"),
        claudeProjectLocal: e(this.claudeProjectLocalHooks, "claude-project-local")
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
    parseAndValidateClaudeConfig(t, e, n) {
      try {
        const i = JSON.parse(t);
        if (!zAk(i, {
          allowMatcherlessStop: !0
        })) return {};
        const r = qAk(t, n);
        if (!r) return {
          error: `Failed to parse ${e} Claude hooks configuration`
        };
        const s = uel(r);
        return s.isValid ? {
          config: r
        } : {
          error: `Invalid ${e} Claude transformed config: ${s.errors.join("; ")}`
        };
      } catch (i) {
        return {
          error: `Failed to parse ${e} JSON: ${String(i)}`
        };
      }
    }
    async loadPluginHooks() {
      const t = new Map(),
        e = new Map();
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
          t.set(r.pluginKey, {
            installPath: r.installPath,
            config: r.config,
            displayName: s,
            plugin: r.plugin,
            marketplace: r.marketplace,
            pluginId: r.pluginId,
            marketplaceId: r.marketplaceId
          });
          for (const o of Object.values(r.config.hooks)) if (o) for (const a of o) "command" in a && !e.has(a.command) && e.set(a.command, r.installPath);
        }
      } catch (n) {
        this.logger.logError("Failed to load plugin hooks", n), ubt(n);
      } finally {
        this.pluginHooks = t, this.pluginInstallPathByHookCommand = e;
      }
    }
    _derivePluginDisplayName(t) {
      let e = t.includes("/") ? t.split("/").pop() ?? t : t;
      e = e.replace(/-HEAD$/i, "");
      const n = e.match(/^(.*)-[0-9a-f]{32,}$/i);
      return n?.[1] && (e = n[1]), this._titleCasePluginToken(e);
    }
    _titleCasePluginToken(t) {
      return t.replace(/[_/.-]+/g, " ").trim().split(/\s+/).filter(Boolean).map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ");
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
      } catch (t) {
        this.logger.logError("Error refreshing team hooks", t);
      }
    }
    async _doRefreshTeamHooks() {
      this.logger.logInfo("Refreshing team hooks..."), this._teamMembershipResolvedListener.clear();
      {
        const t = this.cursorAuthenticationService.getTeamId();
        if (!t) {
          this.teamHooks.size > 0 && (this.teamHooks = new Map(), this.teamHooksDir = void 0, this.logger.logInfo("Cleared team hooks - user has no team"), this._onDidHooksChange.fire()), this.cursorAuthenticationService.hasResolvedTeamMembership() || !this.cursorAuthenticationService.getCurrentAuthId() ? this._settleInitialTeamRefresh() : this._teamMembershipResolvedListener.value = this.cursorAuthenticationService.onDidResolveTeamMembership(() => {
            this.refreshTeamHooks();
          });
          return;
        }
        const n = await (await this.cursorAuthenticationService.dashboardClient()).getTeamHooks({
            activeOnly: !0
          }),
          i = await this._getBackendOS(),
          r = i === Ju.Windows ? "Windows" : i === Ju.Macintosh ? "Macintosh" : "Linux",
          s = n.hooks.filter(h => h.operatingSystems && h.operatingSystems.includes(r));
        if (s.length === 0) {
          this.logger.logInfo("No active team hooks found for OS"), this._recordTeamHooksLoad({
            teamId: t,
            hasHooks: !1
          }), this._settleInitialTeamRefresh();
          return;
        }
        const o = await this.pathService.userHome(),
          a = this.uriIdentityService.extUri.joinPath(o, ".cursor", "managed", `team_${t}`, "hooks");
        this.teamHooksDir = a, (await this.fileService.exists(a)) || this.showTeamHooksFirstTimeNotification(t);
        try {
          await this.fileService.createFolder(a);
        } catch {}
        const c = new Map(),
          u = new Set();
        for (const h of s) {
          const p = c.get(h.hookStep) || [];
          if ((h.hookType === "prompt" ? "prompt" : "command") === "prompt") {
            const b = h.promptContent?.trim();
            if (!b) {
              this.logger.logError(`Skipping team prompt hook ${h.scriptName}: missing prompt content`);
              continue;
            }
            p.push({
              type: "prompt",
              prompt: b,
              model: h.promptModel?.trim() || void 0,
              _teamScriptName: h.scriptName,
              _teamHookId: h.id.toString()
            }), c.set(h.hookStep, p);
            continue;
          }
          if (h.scriptContent === void 0) {
            this.logger.logError(`Skipping team command hook ${h.scriptName}: missing script content`);
            continue;
          }
          let g = h.scriptName || `team-hook-${h.id}`;
          i === Ju.Windows && !g.endsWith(".ps1") && !g.endsWith(".bat") && !g.endsWith(".cmd") && (g = `${g}.ps1`);
          let _ = this.uriIdentityService.extUri.joinPath(a, g);
          try {
            const b = Ar.fromString(h.scriptContent);
            await this.fileService.writeFile(_, b), i !== Ju.Windows && (await this._makeExecutable(_)), u.add(g), p.push({
              command: await this._getCwdString(_),
              _teamScriptName: h.scriptName,
              _teamHookId: h.id.toString()
            }), c.set(h.hookStep, p);
          } catch (b) {
            this.logger.logError(`Failed to write team hook ${h.scriptName}`, b);
          }
        }
        try {
          const h = await this.fileService.resolve(a);
          if (h.children) {
            for (const p of h.children) if (!p.isDirectory && !u.has(p.name)) try {
              await this.fileService.del(p.resource), this.logger.logInfo(`Cleaned up old team hook: ${p.name}`);
            } catch (f) {
              this.logger.logError(`Failed to delete old team hook ${p.name}`, f);
            }
          }
        } catch (h) {
          h.code !== "FileNotFound" && this.logger.logError("Failed to clean up old team hooks", h);
        }
        !this.mapsEqual(this.teamHooks, c) && (this.teamHooks = c, this.logger.logInfo(`Team hooks updated: ${c.size} hook steps configured`), this._invalidateClaudeHooksDedupeCache(), this._onDidHooksChange.fire()), this._recordTeamHooksLoad({
          teamId: t,
          hasHooks: !0
        }), this._settleInitialTeamRefresh();
      }
    }
    _startTeamHooksRefreshLoop() {
      if (this._store.isDisposed || this._teamHooksRefreshPoller.value) return;
      const t = this._createTeamHooksRefreshPoller();
      this._teamHooksRefreshPoller.value = t, t.notifyExternalTickCompleted(), t.resetBackoff();
    }
    _createTeamHooksRefreshPoller() {
      const t = uhI,
        e = qPb;
      return new pX(() => this._doRefreshTeamHooks(), {
        focusedIntervalMs: t,
        unfocusedIntervalMs: e,
        maxIntervalMs: qPb,
        focus: this.hostService,
        getErrorBackoffMs: n => Jqe(n),
        onTickError: n => this.logger.logError("Error refreshing team hooks", n),
        context: Ut
      });
    }