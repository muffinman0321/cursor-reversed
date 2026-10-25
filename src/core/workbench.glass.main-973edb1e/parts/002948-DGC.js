function DGC(t) {
  return typeof t != "number" || !Number.isFinite(t) ? X9t : Math.max(0, Math.floor(t));
}
var P9s,
  M9s,
  ob_ = L({
    "glass-workspace-lsp-settings-service.js"() {
      "use strict";

      E(), ba(), qt(), Ve(), Qc(), Un(), kt(), wu(), KO(), fu(), P9s = gl("glassWorkspaceLspSettingsService"), M9s = class extends at {
        constructor(t, e) {
          super(), this._configurationService = e, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._enabled = this._register(tp(t, "glassWorkspaceLspEnabled")), this._worktreesEnabled = this._register(tp(t, "glassWorkspaceLspWorktreesEnabled"));
          const n = () => this._onDidChange.fire(this.getSettings());
          this._register(Rve(this._enabled, n)), this._register(Rve(this._worktreesEnabled, n)), this._register(this._configurationService.onDidChangeConfiguration(i => {
            (i.affectsConfiguration(jni) || i.affectsConfiguration($ni)) && n();
          }));
        }
        getSettings() {
          return {
            enabled: this._enabled.get(),
            worktreesEnabled: this._worktreesEnabled.get(),
            maxLocalWorkspaces: this._getUserScopedMaximum(jni),
            maxRemoteWorkspaces: this._getUserScopedMaximum($ni)
          };
        }
        _getUserScopedMaximum(t) {
          const e = this._configurationService.inspect(t);
          return DGC(e.userRemoteValue ?? e.userLocalValue ?? e.applicationValue ?? e.defaultValue ?? X9t);
        }
      }, M9s = Ae([F(0, Vu), F(1, bL)], M9s), Cn(P9s, M9s, 1, 1);
    }
  }),
  FSc,
  D9s,
  NGC = L({
    "glass-workspace-lsp-limit-service.js"() {
      "use strict";

      E(), Ve(), Un(), kt(), ob_(), FSc = gl("glassWorkspaceLspLimitService"), D9s = class extends at {
        constructor(t) {
          super(), this._settingsService = t, this._entries = new Map(), this._register(this._settingsService.onDidChange(() => {
            this._evictWhileOverBudget(void 0, !1), this._evictWhileOverBudget(void 0, !0);
          }));
        }
        register(t) {
          const e = t.isRemote();
          return this._entries.set(t, {
            lastActivity: Date.now(),
            isRemote: e
          }), this._evictWhileOverBudget(t, e), On(() => {
            this._entries.delete(t);
          });
        }
        touch(t) {
          const e = this._entries.get(t);
          e && (e.lastActivity = Date.now());
        }
        _bucketSize(t) {
          let e = 0;
          for (const n of this._entries.values()) n.isRemote === t && e++;
          return e;
        }
        _evictWhileOverBudget(t, e) {
          const n = e ? this._settingsService.getSettings().maxRemoteWorkspaces : this._settingsService.getSettings().maxLocalWorkspaces;
          for (; this._bucketSize(e) > n;) {
            const i = this._pickEvictionVictim(t, e);
            if (!i) return;
            this._entries.delete(i), i.evict().catch(() => {});
          }
        }
        _pickEvictionVictim(t, e) {
          if ((e ? this._settingsService.getSettings().maxRemoteWorkspaces : this._settingsService.getSettings().maxLocalWorkspaces) === 0 && t) return t;
          let i,
            r = 1 / 0,
            s,
            o = 1 / 0;
          for (const [a, l] of this._entries) a === t || l.isRemote !== e || (a.getMountedCodeFileCount() === 0 && l.lastActivity < r && (i = a, r = l.lastActivity), l.lastActivity < o && (s = a, o = l.lastActivity));
          return i ?? s;
        }
      }, D9s = Ae([F(0, P9s)], D9s), Cn(FSc, D9s, 1, 1);
    }
  });
function LGC(t) {
  const {
    name: e,
    displayName: n,
    publisher: i,
    version: r,
    engines: s,
    contributes: o
  } = t.manifest;
  return {
    ...t,
    manifest: {
      name: e,
      displayName: n,
      publisher: i,
      version: r,
      engines: s,
      contributes: Object.fromEntries(Object.entries(o ?? {}).filter(([a]) => wfn.includes(a)))
    }
  };
}
var dnn,
  N9s,
  L9s = L({
    "glass-workspace-lsp-service.js"() {
      "use strict";

      E(), EYe(), _I(), Xn(), mp(), ba(), bi(), qt(), Ve(), Yi(), Lt(), s0(), n5(), Un(), kt(), ims(), MO(), GFi(), FA(), id(), Av(), Dp(), NGC(), ob_(), Cu(), xc(), fu(), dnn = Qn("glassWorkspaceLspService"), us.registerCommand(N2i, t => t.get(dnn).isEnabled()), N9s = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
          super(), this._storageService = e, this._extensionService = n, this._extensionManagementService = i, this._notificationService = r, this._lifecycleService = s, this._workspaceLspLimitService = o, this._environmentService = a, this._settingsService = l, this._aiGenerationRegistryService = c, this._backgroundWorkService = u, this._logService = d, this._extensionEnablementService = h, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._isEnabled = !1, this._idleDisableTimer = this._register(new ei()), this._mountedCodeFileCount = 0, this._declarativeContributionsRegistered = !1, this._limitRegistration = this._register(new ei()), this._evictionRequested = !1, this._settingsReenableRequested = !1, this._limitEntry = {
            isRemote: () => this._environmentService.remoteAuthority !== void 0,
            getMountedCodeFileCount: () => this._mountedCodeFileCount,
            evict: () => this._evict()
          }, this._workspaceLspEnabledContext = t.bindContextKey(XXt), this._storageService.remove(kfn, qo.WORKSPACE), this._register(this._lifecycleService.onWillShutdown(() => {
            this._idleDisableTimer.clear(), this._unregisterFromLspLimit();
          })), this._register(this._extensionService.onDidChangeExtensions(p => {
            if (!this._declarativeContributionsRegistered) return;
            const f = new Set(Dbt);
            if (p.added.length === 0 && p.removed.every(b => f.has(b.identifier.value.toLowerCase()))) return;
            [...p.added, ...p.removed].some(b => {
              const y = b.contributes;
              return !!y && wfn.some(S => S in y);
            }) && (this._declarativeContributionsRegistered = !1, this._logService.info("[GlassWorkspaceLsp] foreign extension delta touched grammars/languages; next enable will fully re-register"));
          })), this._register(this._settingsService.onDidChange(() => {
            this._handleSettingsChange();
          }));
        }
        isEnabled() {
          return this._isEnabled;
        }
        isExplicitlyDisabled() {
          return this._storageService.get(Tni, qo.WORKSPACE) === "true";
        }
        isExplicitlyEnabled() {
          return this._storageService.get(Cni, qo.WORKSPACE) === "true";
        }
        isEnabling() {
          return this._pendingAction === "enable";
        }
        isDisabling() {
          return this._pendingAction === "disable";
        }
        async enableUnlessExplicitlyDisabled() {
          this.isExplicitlyDisabled() || !this._isEffectivelyEligible() || this.isEnabled() || (await this._enable(!1));
        }
        async enable() {
          await this._enable(!0);
        }
        _enabledAllowListedExtensions(t) {
          const e = new Set(Dbt),
            n = [],
            i = [];
          for (const r of t) {
            if (!e.has(r.identifier.id.toLowerCase())) continue;
            const s = this._extensionEnablementService.getEnablementState(r),
              o = s === 1 ? this._extensionEnablementService.getUserEnablementState(r) : s;
            this._extensionEnablementService.isEnabledEnablementState(o) ? n.push(r) : i.push(r.identifier.id);
          }
          return i.length > 0 && this._logService.info(`[GlassWorkspaceLsp] leaving disabled extensions unloaded: ${i.join(", ")}`), n;
        }
        async _enable(t) {
          if (!(!t && !this._isEffectivelyEligible() || this.isEnabled() || this._pendingAction !== void 0)) {
            this._pendingAction = "enable", this._isEnabled = !0, this._workspaceLspEnabledContext.set(!0), this._registerWithLspLimit(), this._onDidChange.fire(), this._storageService.store(kfn, "true", qo.WORKSPACE, qg.USER), t && (this._storageService.store(Cni, "true", qo.WORKSPACE, qg.USER), this._storageService.remove(Tni, qo.WORKSPACE));
            try {
              const e = await this._extensionManagementService.getInstalled(),
                n = this._enabledAllowListedExtensions(e),
                i = this._environmentService.remoteAuthority === void 0 ? n : n.map(l => this._hasHostInRemoteWorkspace(l, n) ? l : LGC(l)),
                r = this._declarativeContributionsRegistered ? wfn : void 0;
              this._logService.info(`[GlassWorkspaceLsp] enabling (${i.length} extensions, ${r ? "keeping grammars/languages registrations" : "fully registering grammars/languages"})`);
              const s = {
                  toAdd: i,
                  toRemove: [],
                  skipExtensionPoints: r
                },
                o = this._environmentService.remoteAuthority === void 0 && i.some(l => Cfn.includes(l.identifier.id.toLowerCase())),
                a = o ? this._describeActiveLocalAgentWork() : void 0;
              o && a === void 0 ? (this._logService.info("[GlassWorkspaceLsp] restarting local extension hosts for TypeScript Native Preview"), await this._extensionService.startExtensionHosts(s)) : (a !== void 0 && this._logService.info(`[GlassWorkspaceLsp] skipping the TypeScript Native Preview extension host restart because ${a}; enabling via the delta path`), await this._extensionService.deltaExtensions(s)), this._declarativeContributionsRegistered = !0, this._logService.info("[GlassWorkspaceLsp] enabled");
            } catch (e) {
              this._logService.error("[GlassWorkspaceLsp] enable failed", e), this._notificationService.notify({
                severity: ii.Error,
                message: D("glassWorkspaceLsp.enableFailed", "Enabled LSP for this workspace, but loading language features failed: {0}", e instanceof Error ? e.message : String(e))
              });
            } finally {
              this._pendingAction = void 0, this._onDidChange.fire(), (this._evictionRequested || !this._isEffectivelyEligible()) && (this._evictionRequested = !1, await this._disable(!1));
            }
          }
        }
        _hasHostInRemoteWorkspace(t, e) {
          const n = r => r.location.scheme === Mt.vscodeRemote;
          return n(t) || e.some(r => n(r) && Yc(r.identifier, t.identifier)) || this._extensionService.canAddExtension(kRn(t));
        }
        async disable() {
          await this._disable(!0);
        }
        dispose() {
          this._unregisterFromLspLimit(), super.dispose();
        }
        _restoreWorkspaceLspEnabledState(t) {
          this._isEnabled = !0, this._workspaceLspEnabledContext.set(!0), this._store.isDisposed || this._registerWithLspLimit(), this._storageService.store(kfn, "true", qo.WORKSPACE, qg.USER), this._storageService.remove(Tni, qo.WORKSPACE), t && this._storageService.store(Cni, "true", qo.WORKSPACE, qg.USER);
        }
        _registerWithLspLimit() {
          this._limitRegistration.value ??= this._workspaceLspLimitService.register(this._limitEntry);
        }
        _unregisterFromLspLimit() {
          this._limitRegistration.clear();
        }
        async _evict() {
          if (this._pendingAction === "enable") {
            this._evictionRequested = !0;
            return;
          }
          await this._disable(!1);
        }
        _isEnabledByDefault() {
          const t = this._settingsService.getSettings();
          return t.enabled && (!this._environmentService.isGlassCursorWorktreeAgentWorkspace || t.worktreesEnabled);
        }
        _isEffectivelyEligible() {
          return this.isExplicitlyEnabled() || this._isEnabledByDefault();
        }
        _handleSettingsChange() {
          if (!this._isEffectivelyEligible()) {
            this._settingsReenableRequested = !1, this._pendingAction !== "enable" && this._disable(!1);
            return;
          }
          if (!(this._mountedCodeFileCount === 0 || this.isExplicitlyDisabled() || this.isEnabled())) {
            if (this._pendingAction === "disable") {
              this._settingsReenableRequested = !0;
              return;
            }
            this.enableUnlessExplicitlyDisabled();
          }
        }
        async _disable(t) {
          if (this._store.isDisposed || !this.isEnabled() || this._pendingAction !== void 0) return;
          const e = this.isExplicitlyEnabled();
          this._pendingAction = "disable", this._isEnabled = !1, this._workspaceLspEnabledContext.set(!1), this._idleDisableTimer.clear(), this._unregisterFromLspLimit(), this._onDidChange.fire(), this._storageService.remove(kfn, qo.WORKSPACE), t && (this._storageService.store(Tni, "true", qo.WORKSPACE, qg.USER), this._storageService.remove(Cni, qo.WORKSPACE));
          try {
            const n = await this._extensionManagementService.getInstalled();
            if (this._store.isDisposed) {
              this._restoreWorkspaceLspEnabledState(e);
              return;
            }
            const i = new Set(_0r),
              r = n.filter(a => i.has(a.identifier.id.toLowerCase())).map(a => a.identifier.id);
            t && (this._declarativeContributionsRegistered = !1), this._logService.info(`[GlassWorkspaceLsp] disabling (${t ? "explicit, tearing down grammars/languages" : "idle, keeping grammars/languages registrations"}, ${r.length} extensions)`);
            const s = {
                toAdd: [],
                toRemove: r,
                skipExtensionPoints: t ? void 0 : wfn,
                forceHandleExtensionPoints: t ? wfn : void 0
              },
              o = this._environmentService.remoteAuthority;
            o === void 0 ? await this._extensionService.startExtensionHosts(s) : (await this._extensionService.deltaExtensions(s), await this._extensionService.repairRemoteExtensionHosts(o)), this._logService.info("[GlassWorkspaceLsp] disabled");
          } catch (n) {
            if (this._store.isDisposed) return;
            if (this._logService.error("[GlassWorkspaceLsp] disable failed", n), this._restoreWorkspaceLspEnabledState(e), this._scheduleIdleDisable(), !Ra(n)) {
              const i = n instanceof Error ? n.message : String(n);
              this._notificationService.notify({
                severity: ii.Error,
                message: t ? D("glassWorkspaceLsp.disableFailed", "Disabled LSP for this workspace, but unloading language features failed: {0}", i) : D("glassWorkspaceLsp.idleDisableFailed", "Turned off LSP for this workspace after inactivity, but unloading language features failed: {0}", i)
              });
            }
          } finally {
            this._pendingAction = void 0, this._onDidChange.fire(), this._settingsReenableRequested && (this._settingsReenableRequested = !1, this.enableUnlessExplicitlyDisabled());
          }
        }
        onCodeFileMount() {
          this._mountedCodeFileCount++, this._idleDisableTimer.clear(), this._workspaceLspLimitService.touch(this._limitEntry);
        }
        onCodeFileActivate() {
          this._workspaceLspLimitService.touch(this._limitEntry);
        }
        onCodeFileUnmount() {
          this._mountedCodeFileCount !== 0 && (this._mountedCodeFileCount--, !(this._mountedCodeFileCount > 0) && this._scheduleIdleDisable());
        }
        _scheduleIdleDisable() {
          this._idleDisableTimer.clear(), !(!this.isEnabled() || this._mountedCodeFileCount > 0) && (this._idleDisableTimer.value = $l(() => {
            this._disableIfIdle();
          }, MTd));
        }
        async _disableIfIdle() {
          if (this._idleDisableTimer.clear(), this._store.isDisposed || !this.isEnabled() || this._pendingAction !== void 0 || this._mountedCodeFileCount > 0) return;
          const t = this._describeActiveLocalAgentWork();
          if (t) {
            this._logService.info(`[GlassWorkspaceLsp] deferring idle disable because ${t}; rescheduling`), this._scheduleIdleDisable();
            return;
          }
          await this._disable(!1);
        }
        _describeActiveLocalAgentWork() {
          const t = this._aiGenerationRegistryService.inprogressAIGenerations.value.length;
          if (t > 0) return `${t} AI generation(s) are in progress`;
          if (this._backgroundWorkService.backgroundWorkItems.value.some(n => n.kind === "shell" || n.kind === "subagent" && !wc(n.subagentComposerId ?? n.id))) return "an agent is waiting on a background task";
        }
      }, N9s = Ae([F(0, QD), F(1, Vu), F(2, nd), F(3, NG), F(4, el), F(5, KBe), F(6, FSc), F(7, jC), F(8, P9s), F(9, jOn), F(10, WD), F(11, Lc), F(12, mU)], N9s), Cn(dnn, N9s, 1);
    }
  });
function OGC(t) {
  switch (t) {
    case "api":
      return 1;
    case "code.navigation":
      return 4;
    case "code.jump":
      return 5;
    default:
      return 2;
  }
}
function FGC(t, e) {
  t.retain(n => Xc(n.editor.resource, e));
}
function BGC(t, e, n) {
  let i = n ? new mxt(new _u(n.startLineNumber, n.startColumn, n.endLineNumber, n.endColumn)) : void 0;
  return {
    input: new lb_(t),
    group: {
      id: cb_
    },
    onDidChangeSelection: sn.None,
    clearPendingInitialSelection() {
      i = void 0;
    },
    getSelection() {
      if (i) return i;
      const r = e.getSelection();
      return r ? new mxt(r) : void 0;
    }
  };
}
function ab_(t) {
  return t || uh;
}
var BSc,
  lb_,
  cb_,
  ub_,
  O9s,
  F9s,
  USc = L({
    "glass-files-navigation-service.js"() {
      "use strict";

      E(), Xn(), qt(), Ve(), Rr(), Sn(), wy(), Un(), kt(), JMn(), BO(), ul(), oS(), WSv(), l_(), dx(), BSc = class Gvu extends MA {
        constructor(e) {
          super(), this._resource = e;
        }
        get typeId() {
          return Gvu.TYPE_ID;
        }
        get resource() {
          return this._resource;
        }
        toUntyped() {
          return {
            resource: this._resource
          };
        }
        matches(e) {
          return e instanceof Gvu ? Xc(this._resource, e._resource) : e instanceof MA ? Xc(this._resource, e.resource) : Xc(this._resource, e.resource);
        }
        getName() {
          return this._resource.path.split("/").pop() ?? "";
        }
      }, BSc.TYPE_ID = "glass.fileEditorInput", lb_ = BSc, cb_ = 99999, ub_ = class {
        constructor() {
          this.tabs = new ua(), this.version = 0, this.pendingNavigation = void 0;
        }
        dispose() {
          this.tabs.dispose();
        }
      }, O9s = Qn("glassFilesNavigationService"), F9s = class extends at {
        constructor(t, e, n) {
          super(), this._instantiationService = t, this._tabPersistenceService = e, this._agentRepositoryService = n, this._agents = this._register(new ua()), this._onDidChangeAgent = this._register(new Ze()), this._register(this._agentRepositoryService.agents.onChange(i => {
            this._releaseRemovedAgents(i);
          })), this._register(On(this._tabPersistenceService.manager.subscribe("tabClosed", ({
            tabId: i,
            isTransfer: r
          }) => {
            if (!r) for (const s of this._agents.values()) s.tabs.deleteAndDispose(i);
          }))), this._register(On(this._tabPersistenceService.manager.subscribe("tabPropsChanged", ({
            groupId: i,
            tabId: r
          }) => {
            const s = this._tabPersistenceService.manager.getTab({
              groupId: i,
              tabId: r
            });
            if (s?.kind !== Ot.File || s.props.preview || !s.props.filePath) return;
            const o = st.parse(s.props.filePath);
            for (const a of this._agents.values()) {
              const l = a.tabs.get(r)?.stacks;
              l && FGC(l, o);
            }
          })));
        }
        _releaseRemovedAgents(t) {
          if (this._agents.size === 0) return;
          const e = new Set(t.map(n => n.id));
          for (const n of [...this._agents.keys()]) lN(n) || e.has(n) || this._releaseAgent(n);
        }
        _releaseAgent(t) {
          this._agents.has(t) && (this._agents.deleteAndDispose(t), this._onDidChangeAgent.fire(t));
        }
        _getOrCreate(t) {
          let e = this._agents.get(t);
          return e || (e = new ub_(), this._agents.set(t, e)), e;
        }
        _getTab({
          agentId: t,
          tabId: e
        }) {
          return this._agents.get(t)?.tabs.get(e);
        }
        _getOrCreateTab(t, {
          agentId: e,
          tabId: n
        }) {
          const i = t.tabs.get(n);
          if (i) return i;
          const r = new Pt(),
            s = r.add(this._instantiationService.createInstance(NJt, 0)),
            o = {
              stacks: s,
              editor: r.add(new ei()),
              isNavigating: !1,
              dispose: () => r.dispose()
            };
          return s.setNavigateHandler(async a => this._handleNavigate(t, n, o, a)), r.add(s.onDidChange(() => {
            const a = this._agents.get(e);
            a && (a.version++, this._onDidChangeAgent.fire(e));
          })), t.tabs.set(n, o), o;
        }
        async _handleNavigate(t, e, n, i) {
          const r = i.editor.resource;
          if (!r) return;
          const s = n.editor.value;
          if (s && Xc(s.uri, r)) {
            if (i.selection instanceof mxt) {
              const c = i.selection.getSelection();
              s.editor.setSelection(c), s.editor.revealRangeInCenterIfOutsideViewport(c);
            }
            return;
          }
          t.pendingNavigation?.settled.complete();
          const o = {
            uri: r,
            settled: new df()
          };
          t.pendingNavigation = o;
          let a;
          if (i.selection instanceof mxt) {
            const c = i.selection.getSelection();
            a = {
              startLineNumber: c.startLineNumber,
              startColumn: c.startColumn,
              endLineNumber: c.endLineNumber,
              endColumn: c.endColumn
            };
          }
          const l = {
            uriString: r.toString(),
            selection: a
          };
          this._tabPersistenceService.showFileInPreviewTab({
            tabId: e,
            ...l
          }) || this._tabPersistenceService.activateFileTab(l), await Xd(o.settled.p, 2e3), t.pendingNavigation === o && (t.pendingNavigation = void 0);
        }
        canGoBack(t) {
          return this._getTab(t)?.stacks.canGoBack() ?? !1;
        }
        canGoForward(t) {
          return this._getTab(t)?.stacks.canGoForward() ?? !1;
        }
        getStateToken({
          agentId: t,
          tabId: e
        }) {
          const n = this._agents.get(t);
          if (!n) return 0;
          const i = n.tabs.get(e)?.stacks;
          return n.version << 2 | (i?.canGoBack() ? 1 : 0) | (i?.canGoForward() ? 2 : 0);
        }
        async goBack(t) {
          const e = this._getTab(t);
          if (!(!e || e.isNavigating)) {
            e.isNavigating = !0;
            try {
              await e.stacks.goBack();
            } finally {
              e.isNavigating = !1;
            }
          }
        }
        async goForward(t) {
          const e = this._getTab(t);
          if (!(!e || e.isNavigating)) {
            e.isNavigating = !0;
            try {
              await e.stacks.goForward();
            } finally {
              e.isNavigating = !1;
            }
          }
        }
        setActiveEditor({
          agentId: t,
          tabId: e,
          uriString: n,
          editor: i,
          initialSelection: r
        }) {
          const s = this._getOrCreate(t),
            o = this._getOrCreateTab(s, {
              agentId: t,
              tabId: e
            }),
            a = st.parse(n),
            l = new Pt(),
            c = BGC(a, i, r);
          l.add(c.input), o.editor.value = {
            editor: i,
            uri: a,
            dispose: () => l.dispose()
          }, o.stacks.handleActiveEditorChange(c), c.clearPendingInitialSelection();
          const u = h => {
            o.stacks.handleActiveEditorSelectionChange(c, {
              reason: h
            });
          };
          l.add(i.onDidChangeCursorPosition(h => {
            u(OGC(h.source));
          })), l.add(i.onDidChangeModelContent(() => {
            u(3);
          }));
          const d = s.pendingNavigation;
          d && Xc(d.uri, a) && (s.pendingNavigation = void 0, d.settled.complete());
        }
        clearActiveEditor(t) {
          this._getTab(t)?.editor.clear();
        }
        getDebugSnapshot(t) {
          return this._getTab(t)?.stacks.getDebugState() ?? {
            entries: [],
            index: -1
          };
        }
        subscribeToAgent(t, e) {
          return this._getOrCreate(t), this._onDidChangeAgent.event(n => {
            n === t && e();
          });
        }
      }, F9s = Ae([F(0, _n), F(1, dh), F(2, oa)], F9s), Cn(O9s, F9s, 1);
    }
  }),
  aji,
  mht,
  B9s = L({
    "glass-permalink-service.js"() {
      "use strict";

      E(), ntn(), Glt(), qt(), Ve(), Qc(), Rr(), Sn(), s0(), Un(), kt(), Mqe(), j1(), Av(), aji = Qn("glassPermalinkService"), mht = class extends at {
        constructor(t, e, n) {
          super(), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._cachedRepositoryLinkData = new Map(), this._repositoryListeners = this._register(new ua()), this._refreshingRepositoryIds = new Set(), this._gitContextService = t, this._scmService = e, this._remoteFileLinkAvailableKey = n.bindContextKey(IRl), this._registerRefreshListeners(), this._initialize();
        }
        resolveRemoteFileUrl(t, e) {
          if (!t) return;
          let n;
          try {
            n = st.parse(t);
          } catch {
            return;
          }
          const i = this._scmService.getRepository(n);
          if (!i || i.provider.contextValue !== "git" || !i.provider.rootUri) return;
          const r = Iu.relativePath(i.provider.rootUri, n);
          if (!r) return;
          const s = this._cachedRepositoryLinkData.get(i.id);
          if (!s) {
            this._queueRepositoryRefresh(i);
            return;
          }
          return mht._buildRemoteFileUrl({
            remoteUrl: s.remoteUrl,
            revision: s.revision,
            relativeFilePath: r,
            lineRange: e
          });
        }
        _registerRefreshListeners() {
          this._register(this._scmService.onDidAddRepository(t => {
            t.provider.contextValue === "git" && (this._trackRepository(t), this._queueRepositoryRefreshAndNotify(t));
          })), this._register(this._scmService.onDidRemoveRepository(t => {
            t.provider.contextValue === "git" && (this._untrackRepository(t), this._deleteCachedRepositoryLinkData(t.id));
          }));
          for (const t of this._scmService.repositories) this._trackRepository(t);
        }
        async _initialize() {
          try {
            await this._gitContextService.waitForGitContextProvider();
          } catch {
            return;
          }
          this._queueAllRepositoryRefreshes();
        }
        _trackRepository(t) {
          if (t.provider.contextValue !== "git" || this._repositoryListeners.has(t.id)) return;
          const e = ea(a => {
              const c = t.provider.historyProvider.read(a)?.historyItemRemoteRef.read(a);
              return c ? `${c.id}:${c.revision ?? ""}` : void 0;
            }),
            n = () => this._queueRepositoryRefreshAndNotify(t),
            i = t.provider.onDidChangeRemotes?.(n),
            r = t.provider.onDidChangeHistoryProvider(n),
            s = lF(e, n),
            o = bS(...[i, r, s].filter(a => a !== void 0));
          this._repositoryListeners.set(t.id, o);
        }
        _untrackRepository(t) {
          this._repositoryListeners.deleteAndDispose(t.id), this._refreshingRepositoryIds.delete(t.id);
        }
        _queueRepositoryRefreshAndNotify(t) {
          this._queueRepositoryRefresh(t), this._onDidChange.fire();
        }
        _deleteCachedRepositoryLinkData(t) {
          this._cachedRepositoryLinkData.delete(t) && (this._updateRemoteFileLinkAvailableKey(), this._onDidChange.fire());
        }
        _updateRemoteFileLinkAvailableKey() {
          this._remoteFileLinkAvailableKey.set(this._cachedRepositoryLinkData.size > 0);
        }
        _queueAllRepositoryRefreshes() {
          for (const t of this._scmService.repositories) this._queueRepositoryRefresh(t);
        }
        _queueRepositoryRefresh(t) {
          t.provider.contextValue !== "git" || this._refreshingRepositoryIds.has(t.id) || (this._refreshingRepositoryIds.add(t.id), this._refreshRepositoryLinkData(t).finally(() => {
            this._refreshingRepositoryIds.delete(t.id);
          }));
        }
        async _refreshRepositoryLinkData(t) {
          if (t.provider.contextValue !== "git" || !t.provider.rootUri) return;
          const {
              id: e,
              provider: n
            } = t,
            i = n.historyProvider.get()?.historyItemRemoteRef.get(),
            r = i?.id.startsWith("refs/remotes/") ? i.id.slice(13).split("/")[0] : void 0,
            s = r ? n.remotes?.find(l => l.name === r)?.fetchUrl : void 0;
          if (!s) {
            this._deleteCachedRepositoryLinkData(e);
            return;
          }
          const o = i?.revision?.trim();
          if (!o) {
            this._deleteCachedRepositoryLinkData(e);
            return;
          }
          if (!mht._isSupportedRemoteUrl(s)) {
            this._deleteCachedRepositoryLinkData(e);
            return;
          }
          const a = this._cachedRepositoryLinkData.get(e);
          a?.remoteUrl === s && a?.revision === o || (this._cachedRepositoryLinkData.set(e, {
            remoteUrl: s,
            revision: o
          }), this._updateRemoteFileLinkAvailableKey(), this._onDidChange.fire());
        }
        static _isSupportedRemoteUrl(t) {
          const e = EO(t);
          if (!e) return !1;
          let n;
          try {
            n = new URL(e);
          } catch {
            return !1;
          }
          return mht._isSupportedRemoteHostname(n.hostname);
        }
        static _isSupportedRemoteHostname(t) {
          const e = t.toLowerCase();
          return e.includes("github") || e.endsWith(".ghe.com");
        }
        static _buildRemoteFileUrl(t) {
          const e = t.revision?.trim(),
            n = t.relativeFilePath?.replace(/^\/+|\/+$/g, "");
          if (!t.remoteUrl || !e || !n) return;
          const i = HPi(t.remoteUrl);
          if (!i) return;
          const r = EO(t.remoteUrl);
          if (!r) return;
          let s;
          try {
            s = new URL(r);
          } catch {
            return;
          }
          if (mht._isSupportedRemoteHostname(s.hostname)) {
            if (s.pathname = `/${i}/blob/${encodeURIComponent(e)}/${mht._encodePathSegments(n)}`, s.search = "", s.hash = "", t.lineRange) {
              const {
                startLine: o,
                endLine: a
              } = t.lineRange;
              s.hash = o === a ? `L${o}` : `L${o}-L${a}`;
            }
            return s.toString();
          }
        }
        static _encodePathSegments(t) {
          return t.replace(/\\/g, "/").split("/").filter(Boolean).map(e => encodeURIComponent(e)).join("/");
        }
        dispose() {
          this._cachedRepositoryLinkData.clear(), this._refreshingRepositoryIds.clear(), this._remoteFileLinkAvailableKey.set(!1), super.dispose();
        }
      }, mht = Ae([F(0, ob), F(1, Q2t), F(2, QD)], mht), Cn(aji, mht, 1);
    }
  });
function UGC({
  editorHandle: t,
  groupId: e,
  manager: n,
  tabId: i,
  tabPersistenceService: r
}) {
  const s = {
      groupId: e,
      tabId: i
    },
    o = {
      onLabelChanged: a => n.setLabel({
        ...s,
        label: a
      }),
      onDirtyChanged: a => {
        if (n.setDirty({
          ...s,
          dirty: a
        }), !a) return;
        const l = r.manager.getTab(s);
        l?.kind !== Ot.File || l.props.preview !== !0 || r.pinTab(i);
      }
    };
  return t.registerTabHandlers(o);
}
var jGC = L({
  "file-tab-chrome-handlers.js"() {
    "use strict";

    E(), l_();
  }
});
function $GC({
  fileService: t,
  resource: e,
  onDeleted: n
}) {
  let i,
    r = !1,
    s = !1;
  const o = new Pt();
  o.add(t.onDidRunOperation(c => {
    c.isOperation(E9t.MOVE) && t2(e, c.resource) && (i = c.target.resource);
  }));
  const a = () => {
      if (i !== void 0) {
        i = void 0;
        return;
      }
      n();
    },
    l = () => {
      if (r || s || !t.hasProvider(e)) return;
      s = !0;
      const c = t.createWatcher(e, {
        recursive: !1,
        excludes: [],
        filter: H3o.DELETED
      });
      o.add(c), o.add(c.onDidChange(u => {
        u.contains(e, hz.DELETED) && a();
      })), o.add(t.onDidFilesChange(u => {
        u.contains(e, hz.DELETED) && a();
      }));
    };
  return l(), s || o.add(t.onDidChangeFileSystemProviderRegistrations(c => {
    c.scheme === e.scheme && c.added && l();
  })), {
    dispose() {
      r = !0, o.dispose();
    }
  };
}
var HGC = L({
  "file-tab-resource-deletion.js"() {
    "use strict";

    E(), Ve(), Rr(), vv();
  }
});
function WGC(t) {
  return t.editorPanelAgentId === uh ? t.agentWorkspaceFolderCount > 0 || t.preferredWorkspaceIdentifier !== void 0 : t.agentWorkspaceFolderCount > 0 || t.rootWorkspaceFolderCount > 0 || t.preferredWorkspaceIdentifier !== void 0;
}
function GGC(t) {
  return t.agentWorkspaceFolderCount;
}
var db_ = L({
  "home-file-tree-workspace.js"() {
    "use strict";

    E(), oS();
  }
});
import { c as qGC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as zGC, useState as jSc, useSyncExternalStore as VGC } from "./react-runtime/react/esm-index-production.js";
function U9s(t) {
  const e = qGC(30),
    {
      editorPanelAgentId: n,
      agentWorkspace: i
    } = t,
    {
      workspace: r,
      workspaceCollectionService: s
    } = ox(),
    o = ji(i, J_),
    a = Qe(J_),
    l = Qe($me),
    [c, u] = jSc(void 0),
    [d, h] = jSc(void 0);
  let p;
  e[0] !== l ? (p = G => {
    const Y = l.onDidChangePreferredWorkspace(G);
    return () => Y.dispose();
  }, e[0] = l, e[1] = p) : p = e[1];
  const f = p;
  let g;
  e[2] !== l ? (g = () => l.getPreferredWorkspaceIdentifier(), e[2] = l, e[3] = g) : g = e[3];
  const b = VGC(f, g),
    y = b;
  let S;
  e[4] !== o || e[5] !== n || e[6] !== b ? (S = GGC({
    editorPanelAgentId: n,
    agentWorkspaceFolderCount: o.getWorkspace().folders.length,
    preferredWorkspaceIdentifier: b
  }), e[4] = o, e[5] = n, e[6] = b, e[7] = S) : S = e[7];
  const k = S;
  let w;
  e[8] !== a ? (w = a.getWorkspace(), e[8] = a, e[9] = w) : w = e[9];
  const T = w.folders.length;
  let I;
  e[10] !== k || e[11] !== y || e[12] !== T ? (I = {
    agentFolderCount: k,
    rootFolderCount: T,
    fallbackWorkspaceIdentifier: y
  }, e[10] = k, e[11] = y, e[12] = T, e[13] = I) : I = e[13];
  const [A, P] = jSc(I);
  (A.agentFolderCount !== k || A.rootFolderCount !== T || A.fallbackWorkspaceIdentifier !== y) && (P({
    agentFolderCount: k,
    rootFolderCount: T,
    fallbackWorkspaceIdentifier: y
  }), u(void 0), h(void 0));
  let M, N;
  e[14] !== k || e[15] !== y || e[16] !== T || e[17] !== s ? (M = () => {
    if (k > 0 || T > 0 || !y) return;
    let G = !1,
      Y;
    return s.createWorkspaceReference(y, Oc.Files).then(Q => {
      Y = Q;
      const X = Q.object;
      G ? Q.dispose() : (h(void 0), u({
        identifier: y,
        agentWorkspace: X
      }));
    }).catch(() => {
      G || (u(void 0), h(y));
    }), () => {
      G = !0, Y?.dispose();
    };
  }, N = [k, y, T, s], e[14] = k, e[15] = y, e[16] = T, e[17] = s, e[18] = M, e[19] = N) : (M = e[18], N = e[19]), zGC(M, N);
  let O;
  e[20] !== y || e[21] !== c ? (O = y && c && KCs(y, c.identifier) ? c.agentWorkspace : void 0, e[20] = y, e[21] = c, e[22] = O) : O = e[22];
  const U = O,
    j = k > 0 ? i : T > 0 ? r : U,
    $ = Np(j, J_);
  let H;
  e[23] !== d || e[24] !== y ? (H = d !== void 0 && y !== void 0 && KCs(d, y), e[23] = d, e[24] = y, e[25] = H) : H = e[25];
  const z = k === 0 && T === 0 && y !== void 0 && U === void 0 && !H;
  let K;
  return e[26] !== j || e[27] !== $ || e[28] !== z ? (K = {
    activeWorkspace: j,
    activeWorkspaceContextService: $,
    isFallbackWorkspaceLoading: z
  }, e[26] = j, e[27] = $, e[28] = z, e[29] = K) : K = e[29], K;
}