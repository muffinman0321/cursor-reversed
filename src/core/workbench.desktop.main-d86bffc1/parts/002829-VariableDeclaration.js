var JSm = vn("composerMigrationService"),
  Lva = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this._reactiveStorageService = e, this._composerModesService = t, this._storageService = n, this._experimentService = i, this._lifecycleService = r, this._remoteAgentService = s, this._composerLogService = o, this.migrations = [];
      const a = this.getComposerMigrationVersion(CTe(this._reactiveStorageService.applicationUserPersistentStorage.composerState));
      this.registerMigration({
        version: 100,
        description: "Example migration",
        migrate: l => l
      }), this.registerMigration({
        version: 101,
        description: "Migrate legacy isWebSearchToolEnabled and isWebSearchToolEnabled2 to isWebSearchToolEnabled3",
        migrate: l => {
          const u = {
            ...bF,
            ...l
          };
          let h = u.isWebSearchToolEnabled3 ?? null;
          return h === null && (u.isWebSearchToolEnabled === !1 ? h = !1 : u.isWebSearchToolEnabled2 === !0 && (h = !0)), {
            ...u,
            isWebSearchToolEnabled3: h
          };
        }
      }), this.registerMigration({
        version: 103,
        description: "Migrate all max models to the new max mode",
        migrate: l => {
          const u = {
            ...bF,
            ...l
          };
          let h = u.modes4;
          return h?.forEach(p => {
            const g = p;
            g.model?.toLowerCase().endsWith("-max") && (g.model = g.model.replace("-max", "")), g.model?.toLowerCase() === "o3" && (g.model = "default");
          }), {
            ...u,
            modes4: h
          };
        }
      }), this.registerMigration({
        version: 106,
        description: "Add background mode to composer modes",
        migrate: l => {
          const u = {
            ...bF,
            ...l
          };
          if (!u.modes4) return u;
          if (!u.modes4?.some(h => h.id === "background")) {
            const h = bF.modes4?.find(p => p.id === "background");
            h && u.modes4?.push(h);
          }
          return u;
        }
      }), this.registerMigration({
        version: 107,
        description: "Remove review mode from composer modes",
        migrate: l => {
          const u = {
            ...bF,
            ...l
          };
          return u.modes4 && (u.modes4 = u.modes4.filter(h => h.id !== "edit")), u;
        }
      }), this.registerMigration({
        version: 109,
        description: "Add review-edits mode to composer modes",
        migrate: l => {
          const u = {
            ...bF,
            ...l
          };
          return u.modes4, u;
        }
      }), this.registerMigration({
        version: 114,
        description: "Rename manual mode to review mode for review-edits",
        migrate: l => {
          const u = {
            ...bF,
            ...l
          };
          if (!u.modes4) return u;
          const h = u.modes4.find(p => p.id === "review-edits");
          return h && h.name && (h.name = "Review"), u;
        }
      }), this.registerMigration({
        version: 115,
        description: "Rename review mode to careful for review-edits",
        migrate: l => {
          const u = {
            ...bF,
            ...l
          };
          if (!u.modes4) return u;
          const h = u.modes4.find(p => p.id === "review-edits");
          return h && h.name && (h.name = "Careful"), u;
        }
      }), this.registerMigration({
        version: 116,
        description: "Migrate codeBlockDisplayPreference from expanded to collapsed (compact mode as default)",
        migrate: l => {
          const u = {
            ...bF,
            ...l
          };
          return u.codeBlockDisplayPreference === "expanded" ? {
            ...u,
            codeBlockDisplayPreference: "collapsed"
          } : u;
        }
      }), this.registerMigration({
        version: 117,
        description: "Add plan mode to composer modes",
        migrate: l => {
          const u = {
            ...bF,
            ...l
          };
          if (!u.modes4) return u;
          if (!u.modes4.some(h => h.id === "plan")) {
            const h = bF.modes4?.find(p => p.id === "plan");
            h && u.modes4.push(h);
          }
          return u;
        }
      }), this.registerMigration({
        version: 118,
        description: "Reorder composer modes to: agent, plan, background, chat",
        migrate: l => {
          const u = {
            ...bF,
            ...l
          };
          if (!u.modes4) return u;
          const h = ["agent", "plan", "background", "chat"],
            p = [];
          for (const g of h) {
            const f = u.modes4.find(v => v.id === g);
            f && p.push(f);
          }
          for (const g of u.modes4) h.includes(g.id) || p.push(g);
          return {
            ...u,
            modes4: p
          };
        }
      }), this.registerMigration({
        version: 119,
        description: "Add spec mode to composer modes",
        migrate: l => {
          const u = {
            ...bF,
            ...l
          };
          if (!u.modes4) return u;
          if (!u.modes4.some(h => h.id === "spec")) {
            const h = bF.modes4?.find(p => p.id === "spec");
            h && u.modes4.push(h);
          }
          return u;
        }
      }), this.registerMigration({
        version: 120,
        description: "Migrate MCP Tools Protection setting to Playwright Protection",
        migrate: l => {
          const u = {
            ...bF,
            ...l
          };
          return u.playwrightProtection === void 0 && u.yoloMcpToolsDisabled !== void 0 ? {
            ...u,
            playwrightProtection: u.yoloMcpToolsDisabled
          } : u;
        }
      }), this.registerMigration({
        version: 121,
        description: "Add triage mode to composer modes",
        migrate: l => {
          const u = {
            ...bF,
            ...l
          };
          if (!u.modes4) return u;
          if (!u.modes4.some(h => h.id === "triage")) {
            const h = bF.modes4?.find(p => p.id === "triage");
            if (h) {
              const p = u.modes4.findIndex(g => g.id === "agent");
              p >= 0 ? u.modes4.splice(p + 1, 0, h) : u.modes4.unshift(h);
            }
          }
          return u;
        }
      }), this.registerMigration({
        version: 122,
        description: "Reset auto format on agent finish override",
        migrate: l => (this._storageService.remove("cursor/autoFormatOnAgentFinish", -1), {
          ...bF,
          ...l
        })
      }), this.registerMigration({
        version: 123,
        description: "Migrate auto-approved mode transitions allowlist to a global toggle",
        migrate: f5_
      }), queueMicrotask(() => {
        this.runMigrations(), this.autoEnableHeuristicsIfNeeded(), this.tryApplyAgentAutorunBrandNewDefault(a);
      }), this._register(this._experimentService.onDidChangeGates(() => {
        this.tryApplyAgentAutorunBrandNewDefault(a);
      })), this._lifecycleService.when(3).then(() => {
        this.tryApplyAgentAutorunBrandNewDefault(a);
      }), this._register(Rh(this._storageService, "sandboxSupported")).recomputeInitiallyAndOnChange(this._store, () => {
        queueMicrotask(() => {
          this.tryApplyAgentAutorunBrandNewDefault(a);
        });
      }), this._remoteAgentService.getEnvironment().then(l => {
        this._executionOS = l?.os ?? dp, this.tryApplyAgentAutorunBrandNewDefault(a);
      }, () => {
        this._executionOS = dp, this.tryApplyAgentAutorunBrandNewDefault(a);
      });
    }
    getComposerMigrationVersion(e) {
      return e.composerMigrationVersion === !1 ? 0 : e.composerMigrationVersion ?? 0;
    }
    tryApplyAgentAutorunBrandNewDefault(e) {
      const t = Rh(this._storageService, "agentAutorunBrandNewDefaultAttempted");
      try {
        if (t.get() === !0) return;
        if (e !== 0) {
          t.set(!0, void 0, void 0);
          return;
        }
        if (this._executionOS === void 0) return;
        const i = CTe(this._reactiveStorageService.applicationUserPersistentStorage.composerState).modes4?.find(l => l.id === "agent"),
          r = this.shouldUseSandboxBackedAutorunDefault(),
          s = v5_({
            initialMigrationVersion: e,
            sandboxBackedAllowlistAvailable: r,
            agentMode: i
          }),
          o = _5_({
            initialMigrationVersion: e,
            agentMode: i
          });
        if (s === void 0) {
          o && t.set(!0, void 0, void 0);
          return;
        }
        const a = !0,
          c = s === "smart_auto_with_sandbox";
        if (this._composerModesService.setComposerAutoRun(!0), this._composerModesService.setComposerFullAutoRun(!1), this._composerModesService.setComposerSmartModeAutoRun(a), c) {
          const l = Rh(this._storageService, "sandboxAutoRunSettingEnabled");
          try {
            l.set(!0, void 0, void 0);
          } finally {
            l.dispose();
          }
        }
        t.set(!0, void 0, void 0);
      } finally {
        t.dispose();
      }
    }
    shouldUseSandboxBackedAutorunDefault() {
      if (this._executionOS === void 0) return !1;
      const e = lE(),
        t = this._reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool ?? !1;
      return Pva({
        settings: e,
        legacyTerminalEnabled: t,
        sandboxSupported: ph(this._storageService, "sandboxSupported") === !0,
        sandboxSettingsGateEnabled: fdm(this._experimentService, this._executionOS, {
          disableExposureLog: !0
        })
      });
    }
    autoEnableHeuristicsIfNeeded() {
      const e = Rh(this._storageService, "composerAutocompleteHeuristicsEnabled"),
        t = Rh(this._storageService, "composerAutocompleteHeuristicsAutoApplied");
      t.get() !== !0 && e.get() !== !0 && (this._composerLogService.info("[composer] Auto-enabling heuristics"), e.set(!0, void 0, void 0), t.set(!0, void 0, void 0)), e.dispose(), t.dispose();
    }
    registerMigration(e) {
      this.migrations.push(e), this.migrations.sort((t, n) => t.version - n.version);
    }
    runMigrations() {
      const e = CTe(this._reactiveStorageService.applicationUserPersistentStorage.composerState),
        t = e.composerMigrationVersion === !1 ? 0 : e.composerMigrationVersion ?? 0,
        n = this.migrations.filter(i => i.version > t);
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
Lva = re([C(0, Co), C(1, PC), C(2, _n), C(3, zr), C(4, Ed), C(5, Jd), C(6, gb)], Lva), un(JSm, Lva, 0), I(), ti(), zy(), qm(), uu(), we(), ni(), wi(), Sn(), Mn(), nt(), ao(), Na(), Vn(), di(), em(), ea(), vB(), wo(), Ks(), ZTt(), Vw(), e9(), g9(), I();
function q$S(e) {
  if (e.isDisabledByAdmin) return "admin-policy";
  switch (e.effectivePermissionsFileApprovalMode) {
    case "unrestricted":
      return;
    case "allowlist":
    case "manual":
      return "permissions-file";
    default:
      break;
  }
  if (e.isAdminControlled) return e.enableRunEverything ? void 0 : "admin-policy";
  if (e.hasAdminConfiguredPermissionsFilePaths || e.permissionsFileConstrainsUnrestrictedMode) return "permissions-file";
}
function z$S(e) {
  if (e.enableSmartAuto && e.smartModeClassifierModelsAvailable) return {
    fullAutoRun: !1,
    smartModeAutoRun: !0
  };
  if (e.enableAllowlistMode) return {
    fullAutoRun: !1,
    smartModeAutoRun: !1
  };
  if (e.enableRunEverything) return {
    fullAutoRun: !0,
    smartModeAutoRun: !1
  };
}
function K$S(e, t) {
  return t.autoRun !== !0 ? !1 : t.fullAutoRun === !0 ? e.enableRunEverything : t.smartModeAutoRun === !0 ? e.enableSmartAuto && e.smartModeClassifierModelsAvailable : e.enableAllowlistMode;
}
function Y$S(e, t) {
  if (K$S(e, t)) return {
    autoRun: !0,
    fullAutoRun: t.fullAutoRun === !0,
    smartModeAutoRun: t.fullAutoRun !== !0 && t.smartModeAutoRun === !0
  };
  const n = z$S(e);
  return n === void 0 ? {
    autoRun: !1,
    fullAutoRun: !1,
    smartModeAutoRun: !1
  } : {
    autoRun: !0,
    ...n
  };
}
kTt(), rl(), irt(), DA(), Tg(), dn(), n7e(), M8(), jr(), EC(), w6n(), I(), uu(), n7e();
function ekm(e) {
  switch (e.tool) {
    case ct.MCP:
    case ct.CALL_MCP_TOOL:
    case ct.READ_MCP_RESOURCE:
      return e.additionalData?.reviewData?.status === pg.REQUESTED && e.additionalData.canAutoApproveInRunEverything === !0;
    case ct.WEB_FETCH:
      return e.additionalData?.reviewData?.status === pg.REQUESTED;
    default:
      return !1;
  }
}
c0();
var X$S = new Set([ct.RUN_TERMINAL_COMMAND_V2, ct.MCP, ct.CALL_MCP_TOOL, ct.READ_MCP_RESOURCE, ct.WEB_FETCH]),
  GSe = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A) {
      super(), this._reactiveStorageService = e, this._composerDataService = t, this._keybindingEditingService = n, this._keybindingService = i, this._configurationService = r, this._backgroundComposerDataService = s, this._modelConfigService = o, this._aiSettingsService = a, this._cursorAuthenticationService = c, this._storageService = l, this._experimentService = u, this._commandService = h, this._instantiationService = p, this._debugServerService = g, this._workspaceContextService = f, this._workbenchEnvironmentService = v, this._structuredLogService = b, this._analyticsService = y, this._composerEffectiveAllowlistService = w, this._workbenchCommandRegistry = E, this._composerEventService = x, this._composerLogService = A, this.modeActionDisposables = this._register(new fo());
      try {
        const D = `${GSe.ACTION_ID_PREFIX}background`,
          L = this._keybindingService.getKeybindings().filter(O => O.command === D);
        for (const O of L) {
          const F = O.resolvedKeybinding?.getUserSettingsLabel()?.toLowerCase();
          (F === "cmd+e" || F === "ctrl+e" || F === "meta+e") && this._keybindingEditingService.removeKeybinding(O).catch(H => this._composerLogService.error("[ChangeManagement] Failed to remove legacy background mode keybinding:", H));
        }
      } catch (D) {
        this._composerLogService.error("[ChangeManagement] Failed to ensure background mode no longer uses Cmd/Ctrl+E:", D);
      }
      this.registerExistingModeActions(), this.maybeRegisterBackgroundModeAction(), this._register(this._cursorAuthenticationService.onDidPotentiallyChangePrivacyMode(() => {
        try {
          this.maybeRegisterBackgroundModeAction();
        } catch (D) {
          this._composerLogService.error("[composerModesService] Failed to (re)register background command on privacy change:", D);
        }
      })), this._register(this._composerDataService.onDidChangeLastFocusedComposerId(D => {
        this.getComposerUnifiedMode(D) === "debug" && this.maybeStartDebugServer();
      }));
      const M = this._composerDataService.selectedComposerId;
      M && this.getComposerUnifiedMode(M) === "debug" && this.maybeStartDebugServer();
    }
    registerExistingModeActions() {
      const e = this.getAllModes();
      for (const t of e) t.actionId && this.registerModeAction(t, t.actionId);
    }
    maybeRegisterBackgroundModeAction() {
      const e = "background",
        t = `${GSe.ACTION_ID_PREFIX}${e}`;
      let i = (this._reactiveStorageService.applicationUserPersistentStorage.composerState?.modes4 ?? []).find(o => o.id === e);
      const r = !!this._keybindingService.lookupKeybinding(t) || !!i?.actionId && !!this._keybindingService.lookupKeybinding(i.actionId);
      !this._cursorAuthenticationService.isBackgroundComposerEnabled() && !r || (i || (i = {
        id: e,
        name: "Cloud",
        actionId: t,
        icon: "cloudTwo",
        enabledTools: [],
        enabledMcpServers: [],
        shouldAutoApplyIfNoEditTool: !1,
        autoFix: !1,
        autoRun: !1,
        thinkingLevel: "none"
      }), !(this.modeActionDisposables.has(e) && i.actionId === t) && (i.actionId !== t && (this.updateModeSetStore(e, o => {
        o("actionId", t);
      }), i = {
        ...i,
        actionId: t
      }), this.registerModeAction(i, t)));
    }
    getEffectiveAdminControlledAutoRunState(e) {
      const t = lE(),
        n = this.getAllModes().find(i => i.id === e);
      return Y$S({
        enableAllowlistMode: t.enableAllowlistMode,
        enableSmartAuto: t.enableSmartAuto,
        enableRunEverything: t.enableRunEverything,
        smartModeClassifierModelsAvailable: this._modelConfigService.hasSmartModeClassifierModel()
      }, {
        autoRun: n?.autoRun ?? !1,
        fullAutoRun: n?.fullAutoRun ?? !1,
        smartModeAutoRun: n?.smartModeAutoRun ?? !1
      });
    }
    getComposerUnifiedMode(e) {
      let t,
        n = !1;
      yr(() => {
        if (t = this._composerDataService.getComposerDataIfLoaded(e), !t) {
          const r = this._composerDataService.allComposersData.allComposers,
            s = xl(r).findIndex(o => o.composerId === e);
          t = s === -1 ? void 0 : r[s];
        }
        n = e ? this._composerDataService.loadedComposers.ids.includes(e) : !1;
      });
      const i = t?.unifiedMode ?? "agent";
      if (this.checkIfModeExists(i)) return i;
      if (n) {
        const r = yr(() => this._composerDataService.getHandleIfLoaded(e));
        r && (this._structuredLogService.info("composer", "Composer unifiedMode invalid; defaulting to agent", {
          subkey: "composer_unified_mode_invalid_defaulted_agent",
          composerId: e,
          before: i,
          after: "agent"
        }), queueMicrotask(() => this.setComposerUnifiedMode(r, "agent")));
      }
      return "agent";
    }
    checkIfModeExists(e) {
      return yr(() => !!(this.getAllModes().some(t => t.id === e) || GSe.PROTECTED_MODE_IDS.includes(e)));
    }
    setComposerUnifiedMode(e, t) {
      if (t === "debug" && this._modelConfigService.getSelectedModelsForComposer(e).length > 1) return;
      const n = this._composerDataService.getComposerData(e),
        i = n?.unifiedMode;
      t !== "chat" && t !== "background" && n?.worktreeStartedReadOnly === !0 && n?.gitWorktree === void 0 && n?.pendingCreateWorktree !== !0 && this._composerDataService.updateComposerDataSetStore(e, s => {
        s("pendingCreateWorktree", !0), s("worktreeStartedReadOnly", !1);
      }), this._composerDataService.updateComposerDataSetStore(e, s => {
        s("unifiedMode", t);
      }), i === "debug" && t !== "debug" && this._composerDataService.getComposerCapability(e, fs.QUEUING)?.retryDispatchHeldForDebugRepro(), t === "debug" && this.maybeStartDebugServer();
    }
    maybeStartDebugServer() {
      this._debugServerService.getConfig({
        surface: kva(this._workbenchEnvironmentService.isGlass)
      }).catch(() => {});
    }
    getAllModes() {
      const e = this._reactiveStorageService.applicationUserPersistentStorage.composerState?.modes4 ?? [],
        t = ["spec"];
      t.push("triage");
      const n = ["agent", "triage", "plan", "spec", "debug", "multitask", "chat"];
      return yr(() => {
        const i = e.slice();
        return i.filter(r => GSe.PROTECTED_MODE_IDS.includes(r.id)).filter(r => !t.includes(r.id)).sort((r, s) => {
          const o = n.indexOf(r.id),
            a = n.indexOf(s.id),
            c = o === -1 ? i.indexOf(r) : o,
            l = a === -1 ? i.indexOf(s) : a;
          return c - l;
        });
      });
    }
    getMode(e) {
      const t = this.getAllModes();
      let n = yr(() => t.find(i => i.id === e));
      if (!n && GSe.PROTECTED_MODE_IDS.includes(e)) {
        const i = this._reactiveStorageService.applicationUserPersistentStorage.composerState?.modes4 ?? [];
        n = yr(() => i.find(r => r.id === e));
      }
      return n || this._composerLogService.error(`[composerModesService] Mode not found: ${e}`), n;
    }
    updateModeSetStore(e, t) {
      t((...n) => {
        this._reactiveStorageService.setApplicationUserPersistentStorage("composerState", "modes4", i => i.id === e, ...n);
      });
    }
    getModeThinkingLevel(e) {
      return this.getAllModes().find(i => i.id === e)?.thinkingLevel ?? "none";
    }
    setModeThinkingLevel(e, t) {
      this.updateModeSetStore(e, n => {
        n("thinkingLevel", t);
      });
    }
    getModeAutoRun(e) {
      const t = lE();
      switch (this._composerEffectiveAllowlistService.getEffectivePermissionsFileApprovalMode()) {
        case "unrestricted":
        case "allowlist":
          return !0;
        case "manual":
          return !1;
        default:
          break;
      }
      return t.isDisabledByAdmin ? !1 : t.isAdminControlled ? this.getEffectiveAdminControlledAutoRunState(e).autoRun : !t.isAdminControlled && this._composerEffectiveAllowlistService.hasAdminConfiguredPermissionsFilePaths() ? !1 : this.getAllModes().find(r => r.id === e)?.autoRun ?? !1;
    }
    setModeAutoRun(e, t) {
      this.updateModeSetStore(e, i => {
        i("autoRun", t);
      });
      const n = this.getModeAutoRun(e);
      this._analyticsService.trackEvent("composer.auto_run_setting_changed", {
        modeId: e,
        settingType: "auto_run",
        requestedValue: t,
        effectiveAutoRun: n,
        effectiveFullAutoRun: this.getModeFullAutoRun(e),
        effectiveSmartAutoRun: this.getModeSmartModeAutoRun(e)
      });
    }
    getModeFullAutoRun(e) {
      const t = lE();
      if (t.isDisabledByAdmin) return !1;
      switch (this._composerEffectiveAllowlistService.getEffectivePermissionsFileApprovalMode()) {
        case "unrestricted":
          return !0;
        case "allowlist":
        case "manual":
          return !1;
        default:
          break;
      }
      return t.isAdminControlled ? this.getEffectiveAdminControlledAutoRunState(e).fullAutoRun : !t.isAdminControlled && this._composerEffectiveAllowlistService.hasAdminConfiguredPermissionsFilePaths() ? !1 : this.getAllModes().find(r => r.id === e)?.fullAutoRun ?? !1;
    }
    getModeSmartModeAutoRun(e) {
      const t = lE();
      if (t.isDisabledByAdmin || !t.isAdminControlled && this._composerEffectiveAllowlistService.hasAdminConfiguredPermissionsFilePaths()) return !1;
      const n = this._composerEffectiveAllowlistService.shouldPermissionsFileConstrainUnrestrictedMode();
      if (t.isAdminControlled) return !n && this.getEffectiveAdminControlledAutoRunState(e).smartModeAutoRun;
      const r = this.getAllModes().find(o => o.id === e),
        s = !t.isAdminControlled || t.enableSmartAuto;
      return fN_({
        autoRun: r?.autoRun ?? !1,
        smartAutoRun: r?.smartModeAutoRun ?? !1,
        fullAutoRun: r?.fullAutoRun ?? !1,
        enableSmartAuto: s,
        smartModeClassifierModelsAvailable: this._modelConfigService.hasSmartModeClassifierModel(),
        isDisabledByAdmin: t.isDisabledByAdmin,
        permissionsFileConstrainsUnrestrictedMode: n
      });
    }
    canUseModeSmartAutoMode() {
      const e = lE(),
        t = !e.isAdminControlled && this._composerEffectiveAllowlistService.shouldPermissionsFileConstrainUnrestrictedMode();
      return ZLo({
        enableSmartAuto: !e.isAdminControlled || e.enableSmartAuto,
        smartModeClassifierModelsAvailable: this._modelConfigService.hasSmartModeClassifierModel(),
        isDisabledByAdmin: e.isDisabledByAdmin,
        permissionsFileConstrainsUnrestrictedMode: t
      });
    }
    setModeFullAutoRun(e, t) {
      this.updateModeSetStore(e, i => {
        i("fullAutoRun", t);
      });
      const n = this.getModeFullAutoRun(e);
      this._analyticsService.trackEvent("composer.auto_run_setting_changed", {
        modeId: e,
        settingType: "full_auto_run",
        requestedValue: t,
        effectiveFullAutoRun: n,
        effectiveAutoRun: this.getModeAutoRun(e),
        effectiveSmartAutoRun: this.getModeSmartModeAutoRun(e)
      }), n && this._autoApproveAllComposersInMode(e);
    }
    setModeSmartModeAutoRun(e, t) {
      this.updateModeSetStore(e, n => {
        n("smartModeAutoRun", t);
      }), this._analyticsService.trackEvent("composer.auto_run_setting_changed", {
        modeId: e,
        settingType: "smart_auto_run",
        requestedValue: t,
        effectiveAutoRun: this.getModeAutoRun(e),
        effectiveFullAutoRun: this.getModeFullAutoRun(e),
        effectiveSmartAutoRun: this.getModeSmartModeAutoRun(e)
      });
    }
    getRunEverythingPolicyBlockReason() {
      const e = lE();
      return q$S({
        isDisabledByAdmin: e.isDisabledByAdmin,
        isAdminControlled: e.isAdminControlled,
        enableRunEverything: e.enableRunEverything,
        effectivePermissionsFileApprovalMode: this._composerEffectiveAllowlistService.getEffectivePermissionsFileApprovalMode(),
        hasAdminConfiguredPermissionsFilePaths: this._composerEffectiveAllowlistService.hasAdminConfiguredPermissionsFilePaths(),
        permissionsFileConstrainsUnrestrictedMode: this._composerEffectiveAllowlistService.shouldPermissionsFileConstrainUnrestrictedMode()
      });
    }
    isTopLevelAskComposer(e) {
      return e?.unifiedMode === "chat" && e.subagentInfo?.parentComposerId === void 0;
    }
    getEffectiveComposerApprovalModeOverride(e) {
      if (e === void 0) return;
      const t = new Set();
      let n = e,
        i = !0;
      for (; !t.has(n);) {
        t.add(n);
        const r = this._composerDataService.getComposerDataIfLoadedReactive(n),
          s = r?.agentApprovalModeOverride,
          o = s === "unrestricted" && (this.getRunEverythingPolicyBlockReason() !== void 0 || this.isTopLevelAskComposer(r)) ? void 0 : s;
        if (o !== void 0) return i || o === "unrestricted" ? o : void 0;
        if (!tKt(r)) return;
        const a = r?.subagentInfo?.parentComposerId;
        if (!a) return;
        n = a, i = !1;
      }
    }
    getComposerAutoRun(e) {
      const t = this.getEffectiveComposerApprovalModeOverride(e);
      return t !== void 0 ? t !== "ask-every-time" : this.getModeAutoRun("agent") ?? !1;
    }
    setComposerAutoRun(e) {
      this.setModeAutoRun("agent", e), e || this.setModeFullAutoRun("agent", !1);
    }
    getComposerFullAutoRun(e) {
      const t = this.getEffectiveComposerApprovalModeOverride(e);
      return t !== void 0 ? t === "unrestricted" : this.getModeFullAutoRun("agent") ?? !1;
    }
    enableComposerRunEverything(e) {
      const t = this.getRunEverythingPolicyBlockReason();
      if (t !== void 0) return {
        kind: "blocked",
        reason: t
      };
      const n = this._composerDataService.getComposerData(e);
      return this.isTopLevelAskComposer(n) ? {
        kind: "blocked",
        reason: "ask-mode"
      } : n?.agentApprovalModeOverride === "unrestricted" ? (this._autoApprovePendingRunEverythingReviews(e.composerId), {
        kind: "already-enabled"
      }) : (this._composerDataService.updateComposerDataSetStore(e, i => {
        i("agentApprovalModeOverride", "unrestricted");
      }), this._composerEventService.fireDidChangeAgentApprovalMode({
        composerId: e.composerId,
        approvalMode: "unrestricted"
      }), this._autoApprovePendingRunEverythingReviews(e.composerId), {
        kind: "enabled"
      });
    }
    setComposerFullAutoRun(e) {
      this.setModeFullAutoRun("agent", e);
    }
    getComposerSmartModeAutoRun(e) {
      return this.getEffectiveComposerApprovalModeOverride(e) !== void 0 ? !1 : this.getModeSmartModeAutoRun("agent") ?? !1;
    }
    getHostedChildSmartModeAutoRun(e) {
      return this.getEffectiveComposerApprovalModeOverride(e) === "unrestricted" ? !1 : this.getModeSmartModeAutoRun("agent") ?? !1;
    }
    canUseComposerSmartAutoMode() {
      return this.canUseModeSmartAutoMode();
    }
    setComposerSmartModeAutoRun(e) {
      this.setModeSmartModeAutoRun("agent", e);
    }
    async _autoApprovePendingRunEverythingReviews(e) {
      const t = this._composerDataService.getHandleIfLoaded(e),
        n = t ? this._composerDataService.getToolFormer(t) : void 0;
      if (!n) return;
      const {
          IToolCallHumanReviewService: i
        } = await Promise.resolve().then(() => (one(), $7h)),
        r = this._instantiationService.invokeFunction(o => o.get(i)),
        s = yr(() => n.pendingDecisions().userInteractionBubbleIds);
      for (const o of s) {
        const a = yr(() => n.getBubbleData(o));
        if (!a) continue;
        if (a.tool === ct.RUN_TERMINAL_COMMAND_V2) {
          if (a.additionalData?.reviewData?.status !== "Requested") continue;
          const l = this._composerDataService.getHandleIfLoaded(e);
          if (!l) continue;
          const u = r.getTerminalReviewModelForBubble(l, o);
          u && (u.updateReviewData({
            approvalType: OCt.FULL_AUTO
          }), u.setSelectedOption(cT.RUN));
          continue;
        }
        if (ekm(a)) {
          const l = yr(() => n.pendingDecisions().pendingDecisions[o]);
          l && n.acceptToolCall(l.toolCallId);
          continue;
        }
        const c = yr(() => n.pendingDecisions().pendingDecisions[o]);
        c !== void 0 && X$S.has(c.clientSideTool) && this._autoApproveProxiedSubagentDecision({
          composerId: e,
          taskBubbleId: o,
          decision: c,
          toolCallHumanReviewService: r
        });
      }
    }
    _autoApproveProxiedSubagentDecision(e) {
      yr(() => {
        const t = new Set([e.composerId]),
          n = [{
            parentComposerId: e.composerId,
            parentBubbleId: e.taskBubbleId
          }];
        for (; n.length > 0;) {
          const i = n.shift();
          for (const r of this._composerDataService.loadedComposers.ids) {
            if (t.has(r)) continue;
            const s = this._composerDataService.getComposerDataIfLoadedReactive(r);
            if (!tKt(s) || s?.subagentInfo?.parentComposerId !== i.parentComposerId || i.parentBubbleId !== void 0 && s?.subagentInfo?.parentBubbleId !== i.parentBubbleId) continue;
            t.add(r);
            const o = this.getComposerFullAutoRun(r) ? this._composerDataService.getHandleIfLoaded(r) : void 0;
            if (o && this._approveRequestedSubagentReviewBubble({
              handle: o,
              decision: e.decision,
              toolCallHumanReviewService: e.toolCallHumanReviewService
            })) return;
            n.push({
              parentComposerId: r
            });
          }
        }
      });
    }
    _approveRequestedSubagentReviewBubble(e) {
      for (const t of this._composerDataService.getLoadedConversation(e.handle)) {
        const n = t.toolFormerData;
        if (!(!n || n.tool !== e.decision.clientSideTool)) {
          if (n.tool === ct.RUN_TERMINAL_COMMAND_V2) {
            if (n.additionalData?.status !== "pending" || n.additionalData.reviewData?.status !== pg.REQUESTED) continue;
            const i = e.toolCallHumanReviewService.getTerminalReviewModelForBubble(e.handle, t.bubbleId);
            if (!i) continue;
            return i.updateReviewData({
              approvalType: OCt.FULL_AUTO
            }), i.setSelectedOption(cT.RUN), !0;
          }
          if (ekm(n)) return e.decision.accept(), !0;
        }
      }
      return !1;
    }
    _autoApproveAllComposersInMode(e) {
      const t = this._composerDataService.loadedComposers.store.ids;
      for (const n of t) this.getComposerUnifiedMode(n) === e && this._autoApprovePendingRunEverythingReviews(n);
    }
    getModeShouldAutoApplyIfNoEditTool(e) {
      return this.getAllModes().find(i => i.id === e)?.shouldAutoApplyIfNoEditTool ?? !1;
    }
    async saveModeKeybinding(e, t) {
      const n = this.getMode(e);
      if (!n) {
        this._composerLogService.error(`[composerModesService] Cannot save keybinding for non-existent mode: ${e}`);
        return;
      }
      const r = this.getAllModes().find(s => {
        if (s.id === e) return !1;
        if (s.actionId) {
          const o = this._keybindingService.lookupKeybinding(s.actionId);
          if (o) return o.getUserSettingsLabel() === t;
        }
        return !1;
      });
      if (r) throw new Error(`[composerModesService] Keybinding "${t}" already used by mode "${r.name}" (${r.id})`);
      try {
        let s = n.actionId;
        if (s || (s = this.generateActionIdForMode(n), this.updateModeSetStore(e, a => {
          a("actionId", s);
        })), this._keybindingService.lookupKeybinding(s)) {
          const a = this._keybindingService.getKeybindings().find(c => c.command === s);
          a ? await this._keybindingEditingService.editKeybinding(a, t, void 0) : await this._keybindingEditingService.addKeybindingRule(s, t);
        } else await this._keybindingEditingService.addKeybindingRule(s, t);
        this.deregisterModeAction(e), this.registerModeAction(n, s);
      } catch (s) {
        throw new Error(`[composerModesService] Failed to save keybinding for mode ${e}:`, s);
      }
    }
    deregisterModeAction(e) {
      this.modeActionDisposables.deleteAndDispose(e);
    }
    registerModeAction(e, t) {
      try {
        this.deregisterModeAction(e.id);
        const n = this,
          i = this._workbenchCommandRegistry.registerAction2(class extends vt {
            constructor() {
              super({
                id: t,
                title: {
                  value: `Open Chat in ${e.name} Mode`,
                  original: `Open Chat in ${e.name} Mode`
                },
                precondition: e.id === "background" ? IV.INSTANCE : void 0,
                f1: !0
              });
            }
            run(s) {
              return s.get(Wn).executeCommand(Vkt, e.id);
            }
          });
        this.modeActionDisposables.set(e.id, i);
      } catch (n) {
        throw new Error(`[composerModesService] Failed to register action for mode ${e.id}:`, n);
      }
    }
    generateActionIdForMode(e) {
      if (!e.name) return `${GSe.ACTION_ID_PREFIX}${e.id}`;
      let t = e.name.toLowerCase().replace(/\s+/g, "_"),
        n = `${GSe.ACTION_ID_PREFIX}${t}`;
      const r = this.getAllModes().filter(o => o.id !== e.id && o.actionId).map(o => o.actionId);
      if (!r.includes(n)) return n;
      let s = 2;
      for (; r.includes(`${n}_${s}`);) s++;
      return `${n}_${s}`;
    }
    getModeActionId(e) {
      return this.getMode(e)?.actionId;
    }
    getModeDescription(e) {
      switch (e) {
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
          return this.getMode(e)?.description;
      }
    }
  };
GSe.ACTION_ID_PREFIX = "composerMode.", GSe.PROTECTED_MODE_IDS = ["agent", "chat", "edit", "background", "plan", "spec", "debug", "multitask", "triage"], GSe = re([C(0, Co), C(1, Qs), C(2, vrt), C(3, Yr), C(4, qt), C(5, iE), C(6, Jy), C(7, oP), C(8, Xs), C(9, _n), C(10, zr), C(11, Wn), C(12, wt), C(13, s1r), C(14, ei), C(15, nr), C(16, Yh), C(17, Yo), C(18, e2e), C(19, f4), C(20, Qy), C(21, gb)], GSe), un(PC, GSe, 1), I(), we(), Na(), sd(), Vn(), ms(), I1(), wo(), I();
function Z$S({
  serverIssuedAtMs: e,
  appliedIssuedAtMs: t,
  smartAutoUsable: n,
  current: i
}) {
  if (e === void 0 || i === void 0 || !n) return {
    kind: "noop"
  };
  if (t !== void 0 && e <= t) return {
    kind: "noop"
  };
  const r = e;
  return i.autoRun && !i.fullAutoRun && i.smartModeAutoRun ? {
    kind: "record",
    issuedAtMs: r
  } : {
    kind: "apply",
    issuedAtMs: r
  };
}
DA();