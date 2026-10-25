var MRb = Qn("composerMigrationService"),
  ZGc = class extends at {
    constructor(t, e, n, i, r, s, o) {
      super(), this._reactiveStorageService = t, this._composerModesService = e, this._storageService = n, this._experimentService = i, this._lifecycleService = r, this._remoteAgentService = s, this._composerLogService = o, this.migrations = [];
      const a = this.getComposerMigrationVersion($Fe(this._reactiveStorageService.applicationUserPersistentStorage.composerState));
      this.registerMigration({
        version: 100,
        description: "Example migration",
        migrate: c => c
      }), this.registerMigration({
        version: 101,
        description: "Migrate legacy isWebSearchToolEnabled and isWebSearchToolEnabled2 to isWebSearchToolEnabled3",
        migrate: c => {
          const u = {
            ...LB,
            ...c
          };
          let d = u.isWebSearchToolEnabled3 ?? null;
          return d === null && (u.isWebSearchToolEnabled === !1 ? d = !1 : u.isWebSearchToolEnabled2 === !0 && (d = !0)), {
            ...u,
            isWebSearchToolEnabled3: d
          };
        }
      }), this.registerMigration({
        version: 103,
        description: "Migrate all max models to the new max mode",
        migrate: c => {
          const u = {
            ...LB,
            ...c
          };
          let d = u.modes4;
          return d?.forEach(h => {
            const p = h;
            p.model?.toLowerCase().endsWith("-max") && (p.model = p.model.replace("-max", "")), p.model?.toLowerCase() === "o3" && (p.model = "default");
          }), {
            ...u,
            modes4: d
          };
        }
      }), this.registerMigration({
        version: 106,
        description: "Add background mode to composer modes",
        migrate: c => {
          const u = {
            ...LB,
            ...c
          };
          if (!u.modes4) return u;
          if (!u.modes4?.some(d => d.id === "background")) {
            const d = LB.modes4?.find(h => h.id === "background");
            d && u.modes4?.push(d);
          }
          return u;
        }
      }), this.registerMigration({
        version: 107,
        description: "Remove review mode from composer modes",
        migrate: c => {
          const u = {
            ...LB,
            ...c
          };
          return u.modes4 && (u.modes4 = u.modes4.filter(d => d.id !== "edit")), u;
        }
      }), this.registerMigration({
        version: 109,
        description: "Add review-edits mode to composer modes",
        migrate: c => {
          const u = {
            ...LB,
            ...c
          };
          return u.modes4, u;
        }
      }), this.registerMigration({
        version: 114,
        description: "Rename manual mode to review mode for review-edits",
        migrate: c => {
          const u = {
            ...LB,
            ...c
          };
          if (!u.modes4) return u;
          const d = u.modes4.find(h => h.id === "review-edits");
          return d && d.name && (d.name = "Review"), u;
        }
      }), this.registerMigration({
        version: 115,
        description: "Rename review mode to careful for review-edits",
        migrate: c => {
          const u = {
            ...LB,
            ...c
          };
          if (!u.modes4) return u;
          const d = u.modes4.find(h => h.id === "review-edits");
          return d && d.name && (d.name = "Careful"), u;
        }
      }), this.registerMigration({
        version: 116,
        description: "Migrate codeBlockDisplayPreference from expanded to collapsed (compact mode as default)",
        migrate: c => {
          const u = {
            ...LB,
            ...c
          };
          return u.codeBlockDisplayPreference === "expanded" ? {
            ...u,
            codeBlockDisplayPreference: "collapsed"
          } : u;
        }
      }), this.registerMigration({
        version: 117,
        description: "Add plan mode to composer modes",
        migrate: c => {
          const u = {
            ...LB,
            ...c
          };
          if (!u.modes4) return u;
          if (!u.modes4.some(d => d.id === "plan")) {
            const d = LB.modes4?.find(h => h.id === "plan");
            d && u.modes4.push(d);
          }
          return u;
        }
      }), this.registerMigration({
        version: 118,
        description: "Reorder composer modes to: agent, plan, background, chat",
        migrate: c => {
          const u = {
            ...LB,
            ...c
          };
          if (!u.modes4) return u;
          const d = ["agent", "plan", "background", "chat"],
            h = [];
          for (const p of d) {
            const f = u.modes4.find(g => g.id === p);
            f && h.push(f);
          }
          for (const p of u.modes4) d.includes(p.id) || h.push(p);
          return {
            ...u,
            modes4: h
          };
        }
      }), this.registerMigration({
        version: 119,
        description: "Add spec mode to composer modes",
        migrate: c => {
          const u = {
            ...LB,
            ...c
          };
          if (!u.modes4) return u;
          if (!u.modes4.some(d => d.id === "spec")) {
            const d = LB.modes4?.find(h => h.id === "spec");
            d && u.modes4.push(d);
          }
          return u;
        }
      }), this.registerMigration({
        version: 120,
        description: "Migrate MCP Tools Protection setting to Playwright Protection",
        migrate: c => {
          const u = {
            ...LB,
            ...c
          };
          return u.playwrightProtection === void 0 && u.yoloMcpToolsDisabled !== void 0 ? {
            ...u,
            playwrightProtection: u.yoloMcpToolsDisabled
          } : u;
        }
      }), this.registerMigration({
        version: 121,
        description: "Add triage mode to composer modes",
        migrate: c => {
          const u = {
            ...LB,
            ...c
          };
          if (!u.modes4) return u;
          if (!u.modes4.some(d => d.id === "triage")) {
            const d = LB.modes4?.find(h => h.id === "triage");
            if (d) {
              const h = u.modes4.findIndex(p => p.id === "agent");
              h >= 0 ? u.modes4.splice(h + 1, 0, d) : u.modes4.unshift(d);
            }
          }
          return u;
        }
      }), this.registerMigration({
        version: 122,
        description: "Reset auto format on agent finish override",
        migrate: c => (this._storageService.remove("cursor/autoFormatOnAgentFinish", -1), {
          ...LB,
          ...c
        })
      }), this.registerMigration({
        version: 123,
        description: "Migrate auto-approved mode transitions allowlist to a global toggle",
        migrate: yh0
      }), queueMicrotask(() => {
        this.runMigrations(), this.autoEnableHeuristicsIfNeeded(), this.tryApplyAgentAutorunBrandNewDefault(a);
      }), this._register(this._experimentService.onDidChangeGates(() => {
        this.tryApplyAgentAutorunBrandNewDefault(a);
      })), this._lifecycleService.when(3).then(() => {
        this.tryApplyAgentAutorunBrandNewDefault(a);
      }), this._register(tp(this._storageService, "sandboxSupported")).recomputeInitiallyAndOnChange(this._store, () => {
        queueMicrotask(() => {
          this.tryApplyAgentAutorunBrandNewDefault(a);
        });
      }), this._remoteAgentService.getEnvironment().then(c => {
        this._executionOS = c?.os ?? Hf, this.tryApplyAgentAutorunBrandNewDefault(a);
      }, () => {
        this._executionOS = Hf, this.tryApplyAgentAutorunBrandNewDefault(a);
      });
    }
    getComposerMigrationVersion(t) {
      return t.composerMigrationVersion === !1 ? 0 : t.composerMigrationVersion ?? 0;
    }
    tryApplyAgentAutorunBrandNewDefault(t) {
      const e = tp(this._storageService, "agentAutorunBrandNewDefaultAttempted");
      try {
        if (e.get() === !0) return;
        if (t !== 0) {
          e.set(!0, void 0, void 0);
          return;
        }
        if (this._executionOS === void 0) return;
        const i = $Fe(this._reactiveStorageService.applicationUserPersistentStorage.composerState).modes4?.find(c => c.id === "agent"),
          r = this.shouldUseSandboxBackedAutorunDefault(),
          s = Sh0({
            initialMigrationVersion: t,
            sandboxBackedAllowlistAvailable: r,
            agentMode: i
          }),
          o = kh0({
            initialMigrationVersion: t,
            agentMode: i
          });
        if (s === void 0) {
          o && e.set(!0, void 0, void 0);
          return;
        }
        const a = !0,
          l = s === "smart_auto_with_sandbox";
        if (this._composerModesService.setComposerAutoRun(!0), this._composerModesService.setComposerFullAutoRun(!1), this._composerModesService.setComposerSmartModeAutoRun(a), l) {
          const c = tp(this._storageService, "sandboxAutoRunSettingEnabled");
          try {
            c.set(!0, void 0, void 0);
          } finally {
            c.dispose();
          }
        }
        e.set(!0, void 0, void 0);
      } finally {
        e.dispose();
      }
    }
    shouldUseSandboxBackedAutorunDefault() {
      if (this._executionOS === void 0) return !1;
      const t = kR(),
        e = this._reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool ?? !1;
      return CZl({
        settings: t,
        legacyTerminalEnabled: e,
        sandboxSupported: Lh(this._storageService, "sandboxSupported") === !0,
        sandboxSettingsGateEnabled: _fv(this._experimentService, this._executionOS, {
          disableExposureLog: !0
        })
      });
    }
    autoEnableHeuristicsIfNeeded() {
      const t = tp(this._storageService, "composerAutocompleteHeuristicsEnabled"),
        e = tp(this._storageService, "composerAutocompleteHeuristicsAutoApplied");
      e.get() !== !0 && t.get() !== !0 && (this._composerLogService.info("[composer] Auto-enabling heuristics"), t.set(!0, void 0, void 0), e.set(!0, void 0, void 0)), t.dispose(), e.dispose();
    }
    registerMigration(t) {
      this.migrations.push(t), this.migrations.sort((e, n) => e.version - n.version);
    }
    runMigrations() {
      const t = $Fe(this._reactiveStorageService.applicationUserPersistentStorage.composerState),
        e = t.composerMigrationVersion === !1 ? 0 : t.composerMigrationVersion ?? 0,
        n = this.migrations.filter(i => i.version > e);
      if (n.length !== 0) {
        this._composerLogService.info(`[composer] Running ${n.length} composer migrations`);
        for (const i of n) try {
          this._composerLogService.info(`[composer] Running migration ${i.version}: ${i.description}`), this._reactiveStorageService.setApplicationUserPersistentStorage("composerState", r => {
            const s = i.migrate(r);
            return s.composerMigrationVersion = i.version, s;
          }), this._composerLogService.info(`[composer] Migration ${i.version} completed successfully`);
        } catch (r) {
          this._composerLogService.error(`[composer] Error running migration ${i.version}:`, r);
          break;
        }
      }
    }
  };
ZGc = Ae([F(0, ia), F(1, hk), F(2, yi), F(3, Pr), F(4, Cp), F(5, Fh), F(6, ES)], ZGc), Cn(MRb, ZGc, 0), E(), _i(), D1(), og(), Lu(), Ve(), ss(), ds(), ur(), Un(), kt(), nu(), Ja(), er(), wr(), jm(), Ss(), NA(), Rs(), bs(), jPn(), qf(), jB(), x$(), E();
function koI(t) {
  if (t.isDisabledByAdmin) return "admin-policy";
  switch (t.effectivePermissionsFileApprovalMode) {
    case "unrestricted":
      return;
    case "allowlist":
    case "manual":
      return "permissions-file";
    default:
      break;
  }
  if (t.isAdminControlled) return t.enableRunEverything ? void 0 : "admin-policy";
  if (t.hasAdminConfiguredPermissionsFilePaths || t.permissionsFileConstrainsUnrestrictedMode) return "permissions-file";
}
function woI(t) {
  if (t.enableSmartAuto && t.smartModeClassifierModelsAvailable) return {
    fullAutoRun: !1,
    smartModeAutoRun: !0
  };
  if (t.enableAllowlistMode) return {
    fullAutoRun: !1,
    smartModeAutoRun: !1
  };
  if (t.enableRunEverything) return {
    fullAutoRun: !0,
    smartModeAutoRun: !1
  };
}
function CoI(t, e) {
  return e.autoRun !== !0 ? !1 : e.fullAutoRun === !0 ? t.enableRunEverything : e.smartModeAutoRun === !0 ? t.enableSmartAuto && t.smartModeClassifierModelsAvailable : t.enableAllowlistMode;
}
function ToI(t, e) {
  if (CoI(t, e)) return {
    autoRun: !0,
    fullAutoRun: e.fullAutoRun === !0,
    smartModeAutoRun: e.fullAutoRun !== !0 && e.smartModeAutoRun === !0
  };
  const n = woI(t);
  return n === void 0 ? {
    autoRun: !1,
    fullAutoRun: !1,
    smartModeAutoRun: !1
  } : {
    autoRun: !0,
    ...n
  };
}
vYt(), Hl(), hIt(), ME(), Bg(), Vi(), Dqe(), yX(), ao(), iS(), hRi(), E(), Lu(), Dqe();
function DRb(t) {
  switch (t.tool) {
    case St.MCP:
    case St.CALL_MCP_TOOL:
    case St.READ_MCP_RESOURCE:
      return t.additionalData?.reviewData?.status === fv.REQUESTED && t.additionalData.canAutoApproveInRunEverything === !0;
    case St.WEB_FETCH:
      return t.additionalData?.reviewData?.status === fv.REQUESTED;
    default:
      return !1;
  }
}
cI();
var EoI = new Set([St.RUN_TERMINAL_COMMAND_V2, St.MCP, St.CALL_MCP_TOOL, St.READ_MCP_RESOURCE, St.WEB_FETCH]),
  J3e = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w) {
      super(), this._reactiveStorageService = t, this._composerDataService = e, this._keybindingEditingService = n, this._keybindingService = i, this._configurationService = r, this._backgroundComposerDataService = s, this._modelConfigService = o, this._aiSettingsService = a, this._cursorAuthenticationService = l, this._storageService = c, this._experimentService = u, this._commandService = d, this._instantiationService = h, this._debugServerService = p, this._workspaceContextService = f, this._workbenchEnvironmentService = g, this._structuredLogService = _, this._analyticsService = b, this._composerEffectiveAllowlistService = y, this._workbenchCommandRegistry = S, this._composerEventService = k, this._composerLogService = w, this.modeActionDisposables = this._register(new ua());
      try {
        const I = `${J3e.ACTION_ID_PREFIX}background`,
          A = this._keybindingService.getKeybindings().filter(P => P.command === I);
        for (const P of A) {
          const M = P.resolvedKeybinding?.getUserSettingsLabel()?.toLowerCase();
          (M === "cmd+e" || M === "ctrl+e" || M === "meta+e") && this._keybindingEditingService.removeKeybinding(P).catch(N => this._composerLogService.error("[ChangeManagement] Failed to remove legacy background mode keybinding:", N));
        }
      } catch (I) {
        this._composerLogService.error("[ChangeManagement] Failed to ensure background mode no longer uses Cmd/Ctrl+E:", I);
      }
      this.registerExistingModeActions(), this.maybeRegisterBackgroundModeAction(), this._register(this._cursorAuthenticationService.onDidPotentiallyChangePrivacyMode(() => {
        try {
          this.maybeRegisterBackgroundModeAction();
        } catch (I) {
          this._composerLogService.error("[composerModesService] Failed to (re)register background command on privacy change:", I);
        }
      })), this._register(this._composerDataService.onDidChangeLastFocusedComposerId(I => {
        this.getComposerUnifiedMode(I) === "debug" && this.maybeStartDebugServer();
      }));
      const T = this._composerDataService.selectedComposerId;
      T && this.getComposerUnifiedMode(T) === "debug" && this.maybeStartDebugServer();
    }
    registerExistingModeActions() {
      const t = this.getAllModes();
      for (const e of t) e.actionId && this.registerModeAction(e, e.actionId);
    }
    maybeRegisterBackgroundModeAction() {
      const t = "background",
        e = `${J3e.ACTION_ID_PREFIX}${t}`;
      let i = (this._reactiveStorageService.applicationUserPersistentStorage.composerState?.modes4 ?? []).find(o => o.id === t);
      const r = !!this._keybindingService.lookupKeybinding(e) || !!i?.actionId && !!this._keybindingService.lookupKeybinding(i.actionId);
      !this._cursorAuthenticationService.isBackgroundComposerEnabled() && !r || (i || (i = {
        id: t,
        name: "Cloud",
        actionId: e,
        icon: "cloudTwo",
        enabledTools: [],
        enabledMcpServers: [],
        shouldAutoApplyIfNoEditTool: !1,
        autoFix: !1,
        autoRun: !1,
        thinkingLevel: "none"
      }), !(this.modeActionDisposables.has(t) && i.actionId === e) && (i.actionId !== e && (this.updateModeSetStore(t, o => {
        o("actionId", e);
      }), i = {
        ...i,
        actionId: e
      }), this.registerModeAction(i, e)));
    }
    getEffectiveAdminControlledAutoRunState(t) {
      const e = kR(),
        n = this.getAllModes().find(i => i.id === t);
      return ToI({
        enableAllowlistMode: e.enableAllowlistMode,
        enableSmartAuto: e.enableSmartAuto,
        enableRunEverything: e.enableRunEverything,
        smartModeClassifierModelsAvailable: this._modelConfigService.hasSmartModeClassifierModel()
      }, {
        autoRun: n?.autoRun ?? !1,
        fullAutoRun: n?.fullAutoRun ?? !1,
        smartModeAutoRun: n?.smartModeAutoRun ?? !1
      });
    }
    getComposerUnifiedMode(t) {
      let e,
        n = !1;
      ws(() => {
        if (e = this._composerDataService.getComposerDataIfLoaded(t), !e) {
          const r = this._composerDataService.allComposersData.allComposers,
            s = Jc(r).findIndex(o => o.composerId === t);
          e = s === -1 ? void 0 : r[s];
        }
        n = t ? this._composerDataService.loadedComposers.ids.includes(t) : !1;
      });
      const i = e?.unifiedMode ?? "agent";
      if (this.checkIfModeExists(i)) return i;
      if (n) {
        const r = ws(() => this._composerDataService.getHandleIfLoaded(t));
        r && (this._structuredLogService.info("composer", "Composer unifiedMode invalid; defaulting to agent", {
          subkey: "composer_unified_mode_invalid_defaulted_agent",
          composerId: t,
          before: i,
          after: "agent"
        }), queueMicrotask(() => this.setComposerUnifiedMode(r, "agent")));
      }
      return "agent";
    }
    checkIfModeExists(t) {
      return ws(() => !!(this.getAllModes().some(e => e.id === t) || J3e.PROTECTED_MODE_IDS.includes(t)));
    }
    setComposerUnifiedMode(t, e) {
      if (e === "debug" && this._modelConfigService.getSelectedModelsForComposer(t).length > 1) return;
      const n = this._composerDataService.getComposerData(t),
        i = n?.unifiedMode;
      e !== "chat" && e !== "background" && n?.worktreeStartedReadOnly === !0 && n?.gitWorktree === void 0 && n?.pendingCreateWorktree !== !0 && this._composerDataService.updateComposerDataSetStore(t, s => {
        s("pendingCreateWorktree", !0), s("worktreeStartedReadOnly", !1);
      }), this._composerDataService.updateComposerDataSetStore(t, s => {
        s("unifiedMode", e);
      }), i === "debug" && e !== "debug" && this._composerDataService.getComposerCapability(t, lo.QUEUING)?.retryDispatchHeldForDebugRepro(), e === "debug" && this.maybeStartDebugServer();
    }
    maybeStartDebugServer() {
      this._debugServerService.getConfig({
        surface: $Gc(this._workbenchEnvironmentService.isGlass)
      }).catch(() => {});
    }
    getAllModes() {
      const t = this._reactiveStorageService.applicationUserPersistentStorage.composerState?.modes4 ?? [],
        e = ["spec"];
      e.push("triage");
      const n = ["agent", "triage", "plan", "spec", "debug", "multitask", "chat"];
      return ws(() => {
        const i = t.slice();
        return i.filter(r => J3e.PROTECTED_MODE_IDS.includes(r.id)).filter(r => !e.includes(r.id)).sort((r, s) => {
          const o = n.indexOf(r.id),
            a = n.indexOf(s.id),
            l = o === -1 ? i.indexOf(r) : o,
            c = a === -1 ? i.indexOf(s) : a;
          return l - c;
        });
      });
    }
    getMode(t) {
      const e = this.getAllModes();
      let n = ws(() => e.find(i => i.id === t));
      if (!n && J3e.PROTECTED_MODE_IDS.includes(t)) {
        const i = this._reactiveStorageService.applicationUserPersistentStorage.composerState?.modes4 ?? [];
        n = ws(() => i.find(r => r.id === t));
      }
      return n || this._composerLogService.error(`[composerModesService] Mode not found: ${t}`), n;
    }
    updateModeSetStore(t, e) {
      e((...n) => {
        this._reactiveStorageService.setApplicationUserPersistentStorage("composerState", "modes4", i => i.id === t, ...n);
      });
    }
    getModeThinkingLevel(t) {
      return this.getAllModes().find(i => i.id === t)?.thinkingLevel ?? "none";
    }
    setModeThinkingLevel(t, e) {
      this.updateModeSetStore(t, n => {
        n("thinkingLevel", e);
      });
    }
    getModeAutoRun(t) {
      const e = kR();
      switch (this._composerEffectiveAllowlistService.getEffectivePermissionsFileApprovalMode()) {
        case "unrestricted":
        case "allowlist":
          return !0;
        case "manual":
          return !1;
        default:
          break;
      }
      return e.isDisabledByAdmin ? !1 : e.isAdminControlled ? this.getEffectiveAdminControlledAutoRunState(t).autoRun : !e.isAdminControlled && this._composerEffectiveAllowlistService.hasAdminConfiguredPermissionsFilePaths() ? !1 : this.getAllModes().find(r => r.id === t)?.autoRun ?? !1;
    }
    setModeAutoRun(t, e) {
      this.updateModeSetStore(t, i => {
        i("autoRun", e);
      });
      const n = this.getModeAutoRun(t);
      this._analyticsService.trackEvent("composer.auto_run_setting_changed", {
        modeId: t,
        settingType: "auto_run",
        requestedValue: e,
        effectiveAutoRun: n,
        effectiveFullAutoRun: this.getModeFullAutoRun(t),
        effectiveSmartAutoRun: this.getModeSmartModeAutoRun(t)
      });
    }
    getModeFullAutoRun(t) {
      const e = kR();
      if (e.isDisabledByAdmin) return !1;
      switch (this._composerEffectiveAllowlistService.getEffectivePermissionsFileApprovalMode()) {
        case "unrestricted":
          return !0;
        case "allowlist":
        case "manual":
          return !1;
        default:
          break;
      }
      return e.isAdminControlled ? this.getEffectiveAdminControlledAutoRunState(t).fullAutoRun : !e.isAdminControlled && this._composerEffectiveAllowlistService.hasAdminConfiguredPermissionsFilePaths() ? !1 : this.getAllModes().find(r => r.id === t)?.fullAutoRun ?? !1;
    }
    getModeSmartModeAutoRun(t) {
      const e = kR();
      if (e.isDisabledByAdmin || !e.isAdminControlled && this._composerEffectiveAllowlistService.hasAdminConfiguredPermissionsFilePaths()) return !1;
      const n = this._composerEffectiveAllowlistService.shouldPermissionsFileConstrainUnrestrictedMode();
      if (e.isAdminControlled) return !n && this.getEffectiveAdminControlledAutoRunState(t).smartModeAutoRun;
      const r = this.getAllModes().find(o => o.id === t),
        s = !e.isAdminControlled || e.enableSmartAuto;
      return Do0({
        autoRun: r?.autoRun ?? !1,
        smartAutoRun: r?.smartModeAutoRun ?? !1,
        fullAutoRun: r?.fullAutoRun ?? !1,
        enableSmartAuto: s,
        smartModeClassifierModelsAvailable: this._modelConfigService.hasSmartModeClassifierModel(),
        isDisabledByAdmin: e.isDisabledByAdmin,
        permissionsFileConstrainsUnrestrictedMode: n
      });
    }
    canUseModeSmartAutoMode() {
      const t = kR(),
        e = !t.isAdminControlled && this._composerEffectiveAllowlistService.shouldPermissionsFileConstrainUnrestrictedMode();
      return Zbl({
        enableSmartAuto: !t.isAdminControlled || t.enableSmartAuto,
        smartModeClassifierModelsAvailable: this._modelConfigService.hasSmartModeClassifierModel(),
        isDisabledByAdmin: t.isDisabledByAdmin,
        permissionsFileConstrainsUnrestrictedMode: e
      });
    }
    setModeFullAutoRun(t, e) {
      this.updateModeSetStore(t, i => {
        i("fullAutoRun", e);
      });
      const n = this.getModeFullAutoRun(t);
      this._analyticsService.trackEvent("composer.auto_run_setting_changed", {
        modeId: t,
        settingType: "full_auto_run",
        requestedValue: e,
        effectiveFullAutoRun: n,
        effectiveAutoRun: this.getModeAutoRun(t),
        effectiveSmartAutoRun: this.getModeSmartModeAutoRun(t)
      }), n && this._autoApproveAllComposersInMode(t);
    }
    setModeSmartModeAutoRun(t, e) {
      this.updateModeSetStore(t, n => {
        n("smartModeAutoRun", e);
      }), this._analyticsService.trackEvent("composer.auto_run_setting_changed", {
        modeId: t,
        settingType: "smart_auto_run",
        requestedValue: e,
        effectiveAutoRun: this.getModeAutoRun(t),
        effectiveFullAutoRun: this.getModeFullAutoRun(t),
        effectiveSmartAutoRun: this.getModeSmartModeAutoRun(t)
      });
    }
    getRunEverythingPolicyBlockReason() {
      const t = kR();
      return koI({
        isDisabledByAdmin: t.isDisabledByAdmin,
        isAdminControlled: t.isAdminControlled,
        enableRunEverything: t.enableRunEverything,
        effectivePermissionsFileApprovalMode: this._composerEffectiveAllowlistService.getEffectivePermissionsFileApprovalMode(),
        hasAdminConfiguredPermissionsFilePaths: this._composerEffectiveAllowlistService.hasAdminConfiguredPermissionsFilePaths(),
        permissionsFileConstrainsUnrestrictedMode: this._composerEffectiveAllowlistService.shouldPermissionsFileConstrainUnrestrictedMode()
      });
    }
    isTopLevelAskComposer(t) {
      return t?.unifiedMode === "chat" && t.subagentInfo?.parentComposerId === void 0;
    }
    getEffectiveComposerApprovalModeOverride(t) {
      if (t === void 0) return;
      const e = new Set();
      let n = t,
        i = !0;
      for (; !e.has(n);) {
        e.add(n);
        const r = this._composerDataService.getComposerDataIfLoadedReactive(n),
          s = r?.agentApprovalModeOverride,
          o = s === "unrestricted" && (this.getRunEverythingPolicyBlockReason() !== void 0 || this.isTopLevelAskComposer(r)) ? void 0 : s;
        if (o !== void 0) return i || o === "unrestricted" ? o : void 0;
        if (!t2n(r)) return;
        const a = r?.subagentInfo?.parentComposerId;
        if (!a) return;
        n = a, i = !1;
      }
    }
    getComposerAutoRun(t) {
      const e = this.getEffectiveComposerApprovalModeOverride(t);
      return e !== void 0 ? e !== "ask-every-time" : this.getModeAutoRun("agent") ?? !1;
    }
    setComposerAutoRun(t) {
      this.setModeAutoRun("agent", t), t || this.setModeFullAutoRun("agent", !1);
    }
    getComposerFullAutoRun(t) {
      const e = this.getEffectiveComposerApprovalModeOverride(t);
      return e !== void 0 ? e === "unrestricted" : this.getModeFullAutoRun("agent") ?? !1;
    }
    enableComposerRunEverything(t) {
      const e = this.getRunEverythingPolicyBlockReason();
      if (e !== void 0) return {
        kind: "blocked",
        reason: e
      };
      const n = this._composerDataService.getComposerData(t);
      return this.isTopLevelAskComposer(n) ? {
        kind: "blocked",
        reason: "ask-mode"
      } : n?.agentApprovalModeOverride === "unrestricted" ? (this._autoApprovePendingRunEverythingReviews(t.composerId), {
        kind: "already-enabled"
      }) : (this._composerDataService.updateComposerDataSetStore(t, i => {
        i("agentApprovalModeOverride", "unrestricted");
      }), this._composerEventService.fireDidChangeAgentApprovalMode({
        composerId: t.composerId,
        approvalMode: "unrestricted"
      }), this._autoApprovePendingRunEverythingReviews(t.composerId), {
        kind: "enabled"
      });
    }
    setComposerFullAutoRun(t) {
      this.setModeFullAutoRun("agent", t);
    }
    getComposerSmartModeAutoRun(t) {
      return this.getEffectiveComposerApprovalModeOverride(t) !== void 0 ? !1 : this.getModeSmartModeAutoRun("agent") ?? !1;
    }
    getHostedChildSmartModeAutoRun(t) {
      return this.getEffectiveComposerApprovalModeOverride(t) === "unrestricted" ? !1 : this.getModeSmartModeAutoRun("agent") ?? !1;
    }
    canUseComposerSmartAutoMode() {
      return this.canUseModeSmartAutoMode();
    }
    setComposerSmartModeAutoRun(t) {
      this.setModeSmartModeAutoRun("agent", t);
    }
    async _autoApprovePendingRunEverythingReviews(t) {
      const e = this._composerDataService.getHandleIfLoaded(t),
        n = e ? this._composerDataService.getToolFormer(e) : void 0;
      if (!n) return;
      const {
          IToolCallHumanReviewService: i
        } = await Promise.resolve().then(() => (Pie(), mFf)),
        r = this._instantiationService.invokeFunction(o => o.get(i)),
        s = ws(() => n.pendingDecisions().userInteractionBubbleIds);
      for (const o of s) {
        const a = ws(() => n.getBubbleData(o));
        if (!a) continue;
        if (a.tool === St.RUN_TERMINAL_COMMAND_V2) {
          if (a.additionalData?.reviewData?.status !== "Requested") continue;
          const c = this._composerDataService.getHandleIfLoaded(t);
          if (!c) continue;
          const u = r.getTerminalReviewModelForBubble(c, o);
          u && (u.updateReviewData({
            approvalType: _zt.FULL_AUTO
          }), u.setSelectedOption(EA.RUN));
          continue;
        }
        if (DRb(a)) {
          const c = ws(() => n.pendingDecisions().pendingDecisions[o]);
          c && n.acceptToolCall(c.toolCallId);
          continue;
        }
        const l = ws(() => n.pendingDecisions().pendingDecisions[o]);
        l !== void 0 && EoI.has(l.clientSideTool) && this._autoApproveProxiedSubagentDecision({
          composerId: t,
          taskBubbleId: o,
          decision: l,
          toolCallHumanReviewService: r
        });
      }
    }
    _autoApproveProxiedSubagentDecision(t) {
      ws(() => {
        const e = new Set([t.composerId]),
          n = [{
            parentComposerId: t.composerId,
            parentBubbleId: t.taskBubbleId
          }];
        for (; n.length > 0;) {
          const i = n.shift();
          for (const r of this._composerDataService.loadedComposers.ids) {
            if (e.has(r)) continue;
            const s = this._composerDataService.getComposerDataIfLoadedReactive(r);
            if (!t2n(s) || s?.subagentInfo?.parentComposerId !== i.parentComposerId || i.parentBubbleId !== void 0 && s?.subagentInfo?.parentBubbleId !== i.parentBubbleId) continue;
            e.add(r);
            const o = this.getComposerFullAutoRun(r) ? this._composerDataService.getHandleIfLoaded(r) : void 0;
            if (o && this._approveRequestedSubagentReviewBubble({
              handle: o,
              decision: t.decision,
              toolCallHumanReviewService: t.toolCallHumanReviewService
            })) return;
            n.push({
              parentComposerId: r
            });
          }
        }
      });
    }
    _approveRequestedSubagentReviewBubble(t) {
      for (const e of this._composerDataService.getLoadedConversation(t.handle)) {
        const n = e.toolFormerData;
        if (!(!n || n.tool !== t.decision.clientSideTool)) {
          if (n.tool === St.RUN_TERMINAL_COMMAND_V2) {
            if (n.additionalData?.status !== "pending" || n.additionalData.reviewData?.status !== fv.REQUESTED) continue;
            const i = t.toolCallHumanReviewService.getTerminalReviewModelForBubble(t.handle, e.bubbleId);
            if (!i) continue;
            return i.updateReviewData({
              approvalType: _zt.FULL_AUTO
            }), i.setSelectedOption(EA.RUN), !0;
          }
          if (DRb(n)) return t.decision.accept(), !0;
        }
      }
      return !1;
    }
    _autoApproveAllComposersInMode(t) {
      const e = this._composerDataService.loadedComposers.store.ids;
      for (const n of e) this.getComposerUnifiedMode(n) === t && this._autoApprovePendingRunEverythingReviews(n);
    }
    getModeShouldAutoApplyIfNoEditTool(t) {
      return this.getAllModes().find(i => i.id === t)?.shouldAutoApplyIfNoEditTool ?? !1;
    }
    async saveModeKeybinding(t, e) {
      const n = this.getMode(t);
      if (!n) {
        this._composerLogService.error(`[composerModesService] Cannot save keybinding for non-existent mode: ${t}`);
        return;
      }
      const r = this.getAllModes().find(s => {
        if (s.id === t) return !1;
        if (s.actionId) {
          const o = this._keybindingService.lookupKeybinding(s.actionId);
          if (o) return o.getUserSettingsLabel() === e;
        }
        return !1;
      });
      if (r) throw new Error(`[composerModesService] Keybinding "${e}" already used by mode "${r.name}" (${r.id})`);
      try {
        let s = n.actionId;
        if (s || (s = this.generateActionIdForMode(n), this.updateModeSetStore(t, a => {
          a("actionId", s);
        })), this._keybindingService.lookupKeybinding(s)) {
          const a = this._keybindingService.getKeybindings().find(l => l.command === s);
          a ? await this._keybindingEditingService.editKeybinding(a, e, void 0) : await this._keybindingEditingService.addKeybindingRule(s, e);
        } else await this._keybindingEditingService.addKeybindingRule(s, e);
        this.deregisterModeAction(t), this.registerModeAction(n, s);
      } catch (s) {
        throw new Error(`[composerModesService] Failed to save keybinding for mode ${t}:`, s);
      }
    }
    deregisterModeAction(t) {
      this.modeActionDisposables.deleteAndDispose(t);
    }
    registerModeAction(t, e) {
      try {
        this.deregisterModeAction(t.id);
        const n = this,
          i = this._workbenchCommandRegistry.registerAction2(class extends ln {
            constructor() {
              super({
                id: e,
                title: {
                  value: `Open Chat in ${t.name} Mode`,
                  original: `Open Chat in ${t.name} Mode`
                },
                precondition: t.id === "background" ? xte.INSTANCE : void 0,
                f1: !0
              });
            }
            run(s) {
              return s.get(sr).executeCommand(KGt, t.id);
            }
          });
        this.modeActionDisposables.set(t.id, i);
      } catch (n) {
        throw new Error(`[composerModesService] Failed to register action for mode ${t.id}:`, n);
      }
    }
    generateActionIdForMode(t) {
      if (!t.name) return `${J3e.ACTION_ID_PREFIX}${t.id}`;
      let e = t.name.toLowerCase().replace(/\s+/g, "_"),
        n = `${J3e.ACTION_ID_PREFIX}${e}`;
      const r = this.getAllModes().filter(o => o.id !== t.id && o.actionId).map(o => o.actionId);
      if (!r.includes(n)) return n;
      let s = 2;
      for (; r.includes(`${n}_${s}`);) s++;
      return `${n}_${s}`;
    }
    getModeActionId(t) {
      return this.getMode(t)?.actionId;
    }
    getModeDescription(t) {
      switch (t) {
        case "agent":
          return "Plan, search, build anything";
        case "chat":
          return "Ask Cursor questions about your codebase";
        case "edit":
          return "Manually decide what gets added to the context (no tools)";
        case "plan":
          return "Create detailed plans for accomplishing tasks";
        case "spec":
          return "Create structured plans with implementation steps";
        case "multitask":
          return "Run and coordinate multiple tasks in parallel";
        case "triage":
          return "Coordinate long-horizon tasks with delegated subagents";
        default:
          return this.getMode(t)?.description;
      }
    }
  };
J3e.ACTION_ID_PREFIX = "composerMode.", J3e.PROTECTED_MODE_IDS = ["agent", "chat", "edit", "background", "plan", "spec", "debug", "multitask", "triage"], J3e = Ae([F(0, ia), F(1, no), F(2, VYt), F(3, Nl), F(4, fi), F(5, RA), F(6, Om), F(7, LE), F(8, ts), F(9, yi), F(10, Pr), F(11, sr), F(12, _n), F(13, hXs), F(14, kr), F(15, cs), F(16, qh), F(17, Zr), F(18, rVe), F(19, yV), F(20, Xb), F(21, ES)], J3e), Cn(hk, J3e, 1), E(), Ve(), Ja(), wu(), er(), sa(), Jy(), Rs(), E();
function IoI({
  serverIssuedAtMs: t,
  appliedIssuedAtMs: e,
  smartAutoUsable: n,
  current: i
}) {
  if (t === void 0 || i === void 0 || !n) return {
    kind: "noop"
  };
  if (e !== void 0 && t <= e) return {
    kind: "noop"
  };
  const r = t;
  return i.autoRun && !i.fullAutoRun && i.smartModeAutoRun ? {
    kind: "record",
    issuedAtMs: r
  } : {
    kind: "apply",
    issuedAtMs: r
  };
}
ME();