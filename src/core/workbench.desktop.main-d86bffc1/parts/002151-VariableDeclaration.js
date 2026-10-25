var yip,
  Sip,
  kip,
  k2e,
  wip,
  dur,
  MXt,
  y8n,
  C6o,
  T6o,
  Cip,
  Tip,
  hur,
  iHe = W({
    "timerService.js"() {
      "use strict";

      I(), Sx(), hi(), xo(), nt(), di(), mc(), l4(), Nd(), $i(), Hp(), gn(), Lr(), we(), v6o(), ep(), Gx(), qn(), nHe(), yip = "default", Sip = new Set([t7c, n7c, i7c, r7c, s7c]), kip = class bK {
        static classify(t) {
          return t.length === 0 ? "none" : t.every(bK.isLocalBuiltInTextEditor) ? "localBuiltInText" : t.some(bK.isExtensionContributedEditor) ? "extensionContributed" : t.some(bK.isComposerEditor) ? "composer" : "nativeNonText";
        }
        static isLocalBuiltInTextEditor(t) {
          return t.modified && t.original ? bK.isLocalBuiltInTextEditor(t.modified) && bK.isLocalBuiltInTextEditor(t.original) : t.primary && t.secondary ? bK.isLocalBuiltInTextEditor(t.primary) && bK.isLocalBuiltInTextEditor(t.secondary) : t.editorId === yip && t.resource !== void 0 && bK.isLocalEditorResource(t.resource);
        }
        static isExtensionContributedEditor(t) {
          return t.modified && t.original ? bK.isExtensionContributedEditor(t.modified) || bK.isExtensionContributedEditor(t.original) : t.primary && t.secondary ? bK.isExtensionContributedEditor(t.primary) || bK.isExtensionContributedEditor(t.secondary) : t.typeId !== void 0 && Sip.has(t.typeId);
        }
        static isComposerEditor(t) {
          return t.modified && t.original ? bK.isComposerEditor(t.modified) || bK.isComposerEditor(t.original) : t.primary && t.secondary ? bK.isComposerEditor(t.primary) || bK.isComposerEditor(t.secondary) : t.typeId === sN;
        }
        static isLocalEditorResource(t) {
          return t.scheme === ft.file || t.scheme === ft.untitled;
        }
      }, k2e = vn("timerService"), wip = class {
        constructor() {
          this._entries = [];
        }
        setMarks(e, t) {
          this._entries.push([e, t]);
        }
        getDuration(e, t) {
          const n = this._findEntry(e);
          if (!n) return 0;
          const i = this._findEntry(t);
          return i ? i.startTime - n.startTime : 0;
        }
        getDurationIfPresent(e, t) {
          const n = this._findEntry(e);
          if (!n) return;
          const i = this._findEntry(t);
          if (i) return i.startTime - n.startTime;
        }
        getStartTime(e) {
          const t = this._findEntry(e);
          return t ? t.startTime : -1;
        }
        getDurationIfPresentForSource(e, t, n) {
          const i = this._findEntryInSource(e, t);
          if (!i) return;
          const r = this._findEntryInSource(e, n);
          if (r) return r.startTime - i.startTime;
        }
        getStartTimeForSource(e, t) {
          const n = this._findEntryInSource(e, t);
          return n ? n.startTime : -1;
        }
        _findEntry(e) {
          for (const [, t] of this._entries) for (let n = t.length - 1; n >= 0; n--) if (t[n].name === e) return t[n];
        }
        _findEntryInSource(e, t) {
          for (const [n, i] of this._entries) if (n === e) {
            for (let r = i.length - 1; r >= 0; r--) if (i[r].name === t) return i[r];
          }
        }
        getEntries() {
          return this._entries.slice(0);
        }
      }, dur = "glass/willCreateReactRoot", MXt = "glass/didPresentShell", y8n = "glass/didPresentUsableShell", C6o = ["ellapsedWorkbenchMainToReactRoot", "ellapsedReactRootToShellPresent", "ellapsedWorkbenchMainToShellPresent"], T6o = ["ellapsedShellPresentToUsable", "ellapsedWorkbenchMainToShellUsable"], Cip = new Set([dur, MXt, y8n]), Tip = ["ellapsedExtHostBoot", "ellapsedExtHostBundleLoad", "ellapsedExtHostWaitForInit", "ellapsedExtHostInit", "ellapsedExtHostActivation"], hur = class extends Ee {
        constructor(e, t, n, i, r, s, o, a) {
          super(), this._lifecycleService = e, this._contextService = t, this._extensionService = n, this._updateService = i, this._paneCompositeService = r, this._editorService = s, this._accessibilityService = o, this._barrier = new L3(), this._startupCancellation = new So(), this._marks = new wip(), this._terminalBackendReadiness = [], this._extHostTimings = this._register(new aip(this._marks)), this.onDidObserveExtHostActivationMark = this._extHostTimings.onDidObserveActivationMark, this._register(en(() => this._startupCancellation.dispose(!0)));
          const c = e.when(3).then(() => Promise.all(this._terminalBackendReadiness));
          Pk(Promise.all([this._extensionService.whenInstalledExtensionsRegistered(), e.when(3), a.whenRestored, c]), this._startupCancellation.token).then(l => {
            if (l !== void 0) return this.setPerformanceMarks("renderer", jbn()), this._computeStartupMetrics();
          }).then(l => {
            l !== void 0 && (this._startupMetrics = l, this._barrier.open());
          }), this.perfBaseline = this._barrier.wait().then(() => this._lifecycleService.when(4)).then(() => $l(this._startupMetrics.timers.ellapsedRequire)).then(() => {
            const l = (function () {
                let g = !1;
                function f(y) {
                  return g ? 0 : (performance.now() - v >= 1e3 && (g = !0), y <= 2 ? y : f(y - 1) + f(y - 2));
                }
                const v = performance.now();
                f(24);
                const b = Math.round(performance.now() - v);
                self.postMessage({
                  value: g ? -1 : b
                });
              }).toString(),
              u = new Blob([`(${l})();`], {
                type: "application/javascript"
              }),
              h = URL.createObjectURL(u),
              p = _ip(h, {
                name: "perfBaseline"
              });
            return new Promise(g => {
              p.onmessage = f => g(f.data.value);
            }).finally(() => {
              p.terminate(), URL.revokeObjectURL(h);
            });
          });
        }
        whenReady() {
          return this._barrier.wait();
        }
        get startupMetrics() {
          if (!this._startupMetrics) throw new Error("illegal state, MUST NOT access startupMetrics before whenReady has resolved");
          return this._startupMetrics;
        }
        registerTerminalBackendReadiness(e) {
          this._terminalBackendReadiness.push(e.catch(() => {}));
        }
        setPerformanceMarks(e, t) {
          const n = t.filter(i => i.name.startsWith("code/") || Cip.has(i.name));
          this._marks.setMarks(e, dV_(n)), this._extHostTimings.observe(e);
        }
        getPerformanceMarks() {
          return this._marks.getEntries();
        }
        getDuration(e, t) {
          return this._marks.getDuration(e, t);
        }
        getStartTime(e) {
          return this._marks.getStartTime(e);
        }
        refreshGlassShellPresentTimers() {
          const e = this._computeGlassShellPresentTimers();
          return this._startupMetrics && Object.assign(this._startupMetrics.timers, e), e;
        }
        refreshGlassShellUsableTimers() {
          const e = this._computeGlassShellUsableTimers();
          return this._startupMetrics && Object.assign(this._startupMetrics.timers, e), e;
        }
        refreshExtHostActivationTimers() {
          const e = this._userHostActivationTimers();
          return this._startupMetrics && Object.assign(this._startupMetrics.timers, e), e;
        }
        getExtHostStartupTimingsByRole() {
          return this._extHostTimings.getTimingsByRole();
        }
        _userHostActivationTimers() {
          const e = this._extHostTimings.getUserHostTimings();
          return {
            ellapsedExtHostBoot: e.boot,
            ellapsedExtHostBundleLoad: e.bundleLoad,
            ellapsedExtHostWaitForInit: e.waitForInit,
            ellapsedExtHostInit: e.init,
            ellapsedExtHostActivation: e.eagerActivation
          };
        }
        async _computeStartupMetrics() {
          const e = this._isInitialStartup();
          let t;
          Fl ? t = "code/timeOrigin" : t = e ? "code/didStartMain" : "code/willOpenNewWindow";
          const n = this._paneCompositeService.getActivePaneComposite(0),
            i = this._paneCompositeService.getActivePaneComposite(1),
            r = this._editorService.visibleEditors,
            s = {
              ellapsed: this._marks.getDuration(t, "code/didStartWorkbench"),
              isLatestVersion: !!(await this._updateService.isLatestVersion()),
              didUseCachedData: this._didUseCachedData(),
              windowKind: this._lifecycleService.startupKind,
              windowCount: await this._getWindowCount(),
              viewletId: n?.getId(),
              editorIds: r.map(o => o.typeId),
              editorRestoreKind: kip.classify(r),
              panelId: i ? i.getId() : void 0,
              timers: {
                ellapsedAppReady: e ? this._marks.getDuration("code/didStartMain", "code/mainAppReady") : void 0,
                ellapsedNlsGeneration: e ? this._marks.getDuration("code/willGenerateNls", "code/didGenerateNls") : void 0,
                ellapsedLoadMainBundle: e ? this._marks.getDuration("code/willLoadMainBundle", "code/didLoadMainBundle") : void 0,
                ellapsedRunMainBundle: e ? this._marks.getDuration("code/didStartMain", "code/didRunMainBundle") : void 0,
                ellapsedCrashReporter: e ? this._marks.getDuration("code/willStartCrashReporter", "code/didStartCrashReporter") : void 0,
                ellapsedMainServer: e ? this._marks.getDuration("code/willStartMainServer", "code/didStartMainServer") : void 0,
                ellapsedWindowCreate: e ? this._marks.getDuration("code/willCreateCodeWindow", "code/didCreateCodeWindow") : void 0,
                ellapsedWindowRestoreState: e ? this._marks.getDuration("code/willRestoreCodeWindowState", "code/didRestoreCodeWindowState") : void 0,
                ellapsedBrowserWindowCreate: e ? this._marks.getDuration("code/willCreateCodeBrowserWindow", "code/didCreateCodeBrowserWindow") : void 0,
                ellapsedWindowMaximize: e ? this._marks.getDuration("code/willMaximizeCodeWindow", "code/didMaximizeCodeWindow") : void 0,
                ellapsedWindowLoad: e ? this._marks.getDuration("code/mainAppReady", "code/willOpenNewWindow") : void 0,
                ellapsedMainProcess: e ? this._marks.getDuration("code/didStartMain", "code/willOpenNewWindow") : void 0,
                ellapsedWindowLoadToRequire: this._marks.getDuration("code/willOpenNewWindow", "code/willLoadWorkbenchMain"),
                ellapsedRequire: this._marks.getDuration("code/willLoadWorkbenchMain", "code/didLoadWorkbenchMain"),
                ellapsedWaitForWindowConfig: this._marks.getDuration("code/willWaitForWindowConfig", "code/didWaitForWindowConfig"),
                ellapsedStorageInit: this._marks.getDuration("code/willInitStorage", "code/didInitStorage"),
                ellapsedSharedProcesConnected: this._marks.getDuration("code/willConnectSharedProcess", "code/didConnectSharedProcess"),
                ellapsedWorkspaceServiceInit: this._marks.getDuration("code/willInitWorkspaceService", "code/didInitWorkspaceService"),
                ellapsedRequiredUserDataInit: this._marks.getDuration("code/willInitRequiredUserData", "code/didInitRequiredUserData"),
                ellapsedOtherUserDataInit: this._marks.getDuration("code/willInitOtherUserData", "code/didInitOtherUserData"),
                ellapsedExtensions: this._marks.getDuration("code/willLoadExtensions", "code/didLoadExtensions"),
                ellapsedEditorRestore: this._marks.getDuration("code/willRestoreEditors", "code/didRestoreEditors"),
                ellapsedViewletRestore: this._marks.getDuration("code/willRestoreViewlet", "code/didRestoreViewlet"),
                ellapsedPanelRestore: this._marks.getDuration("code/willRestorePanel", "code/didRestorePanel"),
                ellapsedWorkbenchContributions: this._marks.getDuration("code/willCreateWorkbenchContributions/1", "code/didCreateWorkbenchContributions/2"),
                ellapsedWorkbench: this._marks.getDuration("code/willStartWorkbench", "code/didStartWorkbench"),
                ellapsedExtensionsReady: this._marks.getDuration(t, "code/didLoadExtensions"),
                ellapsedRenderer: this._marks.getDuration("code/didStartRenderer", "code/didStartWorkbench"),
                ellapsedPreWorkbenchServices: this._marks.getDuration("code/didLoadWorkbenchMain", "code/willStartWorkbench"),
                ellapsedLayoutReady: this._marks.getDuration("code/didStartRenderer", "code/didLayoutReady"),
                ellapsedMcpProcessConnected: this._marks.getDuration("code/willConnectMcpProcess", "code/didConnectMcpProcess"),
                ellapsedUserConfigurationInit: this._marks.getDuration("code/willInitUserConfiguration", "code/didInitUserConfiguration"),
                ellapsedWorkspaceConfigurationLoad: this._marks.getDuration("code/willInitWorkspaceConfiguration", "code/didInitWorkspaceConfiguration"),
                ellapsedWorkbenchContributionsStarting: this._marks.getDuration("code/willCreateWorkbenchContributions/1", "code/didCreateWorkbenchContributions/1"),
                ellapsedWorkbenchContributionsReady: this._marks.getDuration("code/willCreateWorkbenchContributions/2", "code/didCreateWorkbenchContributions/2"),
                ellapsedLifecycleStartingToReady: this._marks.getDuration("code/willStartWorkbench", "code/LifecyclePhase/Ready"),
                ellapsedLifecycleReadyToRestored: this._marks.getDuration("code/LifecyclePhase/Ready", "code/LifecyclePhase/Restored"),
                ellapsedEditorGroupsReady: this._marks.getDuration("code/willRestoreEditors", "code/restoreEditors/editorGroupsReady"),
                ellapsedEditorsResolve: this._marks.getDuration("code/restoreEditors/editorGroupsReady", "code/restoreEditors/editorsToOpenResolved"),
                ellapsedEditorsOpen: this._marks.getDuration("code/restoreEditors/editorsToOpenResolved", "code/restoreEditors/editorsOpened"),
                ellapsedDesktopOpenSingleWorkspace: this._marks.getDuration("code/willOpenSingleWorkspace", "code/didOpenSingleWorkspace"),
                ...this._computeGlassShellPresentTimers(),
                ...this._computeGlassShellUsableTimers(),
                ...this._userHostActivationTimers()
              },
              platform: void 0,
              release: void 0,
              arch: void 0,
              totalmem: void 0,
              freemem: void 0,
              meminfo: void 0,
              cpus: void 0,
              loadavg: void 0,
              isVMLikelyhood: void 0,
              initialStartup: e,
              hasAccessibilitySupport: this._accessibilityService.isScreenReaderOptimized(),
              emptyWorkbench: this._contextService.getWorkbenchState() === 1
            };
          return await this._extendStartupInfo(s), s;
        }
        _computeGlassShellPresentTimers() {
          return {
            ellapsedWorkbenchMainToReactRoot: this._marks.getDurationIfPresent("code/willLoadWorkbenchMain", dur),
            ellapsedReactRootToShellPresent: this._marks.getDurationIfPresent(dur, MXt),
            ellapsedWorkbenchMainToShellPresent: this._marks.getDurationIfPresent("code/willLoadWorkbenchMain", MXt)
          };
        }
        _computeGlassShellUsableTimers() {
          return {
            ellapsedShellPresentToUsable: this._marks.getDurationIfPresent(MXt, y8n),
            ellapsedWorkbenchMainToShellUsable: this._marks.getDurationIfPresent("code/willLoadWorkbenchMain", y8n)
          };
        }
      }, hur = re([C(0, Ed), C(1, ei), C(2, Ua), C(3, GM), C(4, UC), C(5, hn), C(6, Cm), C(7, Vc)], hur);
    }
  });
function T4(e, t, n = !1) {
  gur.INSTANCE.registerTerminalContribution({
    id: e,
    ctor: t,
    canRunInDetachedTerminals: n
  });
}
var pur,
  mur,
  gur,
  E4 = W({
    "terminalExtensions.js"() {
      "use strict";

      I(), pr(), (e => {
        function t() {
          return gur.INSTANCE.getTerminalContributions();
        }
        e.getTerminalContributions = t;
      })(pur || (pur = {})), mur = class {
        constructor() {
          this._terminalContributions = [];
        }
        registerTerminalContribution(t) {
          this._terminalContributions.push(t);
        }
        getTerminalContributions() {
          return this._terminalContributions.slice(0);
        }
      }, mur.INSTANCE = new mur(), gur = mur, yn.add("terminal.contributions", gur.INSTANCE);
    }
  }),
  E6o,
  Eip = W({
    "widgetManager.js"() {
      "use strict";

      I(), E6o = class {
        constructor() {
          this._attached = new Map();
        }
        attachToElement(e) {
          this._container || (this._container = document.createElement("div"), this._container.classList.add("terminal-widget-container"), e.appendChild(this._container));
        }
        dispose() {
          this._container && (this._container.remove(), this._container = void 0), this._attached.forEach(e => e.dispose()), this._attached.clear();
        }
        attachWidget(e) {
          if (this._container) return this._attached.get(e.id)?.dispose(), e.attach(this._container), this._attached.set(e.id, e), {
            dispose: () => {
              this._attached.get(e.id) === e && (this._attached.delete(e.id), e.dispose());
            }
          };
        }
      };
    }
  }),
  fur,
  Iip,
  xip = W({
    "detachedTerminal.js"() {
      "use strict";

      I(), Jt(), gn(), ii(), we(), WFt(), nt(), AXt(), E4(), Eip(), fur = class extends Ee {
        constructor(e, t, n) {
          super(), this._xterm = e, this._widgets = this._register(new E6o()), this._contributions = new Map(), this.capabilities = this._register(new wEt()), this._register(e), o$(t.processInfo) && this._register(t.processInfo);
          const i = pur.getTerminalContributions();
          for (const r of i) {
            if (this._contributions.has(r.id)) {
              Vr(new Error(`Cannot have two terminal contributions with the same id ${r.id}`));
              continue;
            }
            if (r.canRunInDetachedTerminals === !1) continue;
            let s;
            try {
              s = n.createInstance(r.ctor, {
                instance: this,
                processManager: t.processInfo,
                widgetManager: this._widgets
              }), this._contributions.set(r.id, s), this._register(s);
            } catch (o) {
              Vr(o);
            }
          }
          this._register(new bg(agt)).trigger(() => {
            for (const r of this._contributions.values()) r.xtermReady?.(this._xterm);
          });
        }
        get xterm() {
          return this._xterm;
        }
        get selection() {
          return this._xterm && this.hasSelection() ? this._xterm.raw.getSelection() : void 0;
        }
        hasSelection() {
          return this._xterm.hasSelection();
        }
        clearSelection() {
          this._xterm.clearSelection();
        }
        focus(e) {
          (e || !ua().getSelection()?.toString()) && this.xterm.focus();
        }
        attachToElement(e, t) {
          this.domElement = e;
          const n = this._xterm.attachToElement(e, t);
          this._widgets.attachToElement(n);
        }
        forceScrollbarVisibility() {
          this.domElement?.classList.add("force-scrollbar");
        }
        resetScrollbarVisibility() {
          this.domElement?.classList.remove("force-scrollbar");
        }
        getContribution(e) {
          return this._contributions.get(e);
        }
      }, fur = re([C(2, wt)], fur), Iip = class extends Ee {
        constructor(e) {
          super(), this.processState = 3, this.ptyProcessReady = Promise.resolve(), this.initialCwd = "", this.shouldPersist = !1, this.hasWrittenData = !1, this.hasChildProcesses = !1, this.capabilities = this._register(new wEt()), this.shellIntegrationNonce = "", Object.assign(this, e);
        }
      };
    }
  });
function Aip(e, t) {
  const n = [{
    name: null,
    description: k(2287, null)
  }];
  return n.push(...e.map(i => ({
    name: i.profileName,
    description: hV_(i)
  }))), t && n.push(...t.map(i => ({
    name: i.title,
    description: pV_(i)
  }))), {
    values: n.map(i => i.name),
    markdownDescriptions: n.map(i => i.description)
  };
}
function hV_(e) {
  let t = `$(${Ft.isThemeIcon(e.icon) ? e.icon.id : e.icon ? e.icon : Oe.terminal.id}) ${e.profileName}
- path: ${e.path}`;
  return e.args && (typeof e.args == "string" ? t += `
- args: "${e.args}"` : t += `
- args: [${e.args.length === 0 ? "" : `'${e.args.join("','")}'`}]`), e.overrideName !== void 0 && (t += `
- overrideName: ${e.overrideName}`), e.color && (t += `
- color: ${e.color}`), e.env && (t += `
- env: ${JSON.stringify(e.env)}`), t;
}
function pV_(e) {
  return `$(${Ft.isThemeIcon(e.icon) ? e.icon.id : e.icon ? e.icon : Oe.terminal.id}) ${e.title}
- extensionIdentifier: ${e.extensionIdentifier}`;
}
function mV_(e, t) {
  if (!e && !t) return !0;
  if (typeof e == "string" && typeof t == "string") return e === t;
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
    return !0;
  }
  return !1;
}
function gV_(e, t) {
  if (!e && !t) return !0;
  if (!e || !t) return !1;
  if (Ft.isThemeIcon(e) && Ft.isThemeIcon(t)) return e.id === t.id && e.color === t.color;
  if (typeof e == "object" && "light" in e && "dark" in e && typeof t == "object" && "light" in t && "dark" in t) {
    const n = e,
      i = t;
    if ((Ae.isUri(n.light) || rHe(n.light)) && (Ae.isUri(n.dark) || rHe(n.dark)) && (Ae.isUri(i.light) || rHe(i.light)) && (Ae.isUri(i.dark) || rHe(i.dark))) return n.light.path === i.light.path && n.dark.path === i.dark.path;
  }
  if (Ae.isUri(e) && Ae.isUri(t) || rHe(e) || rHe(t)) {
    const n = e,
      i = t;
    return n.path === i.path && n.scheme === i.scheme;
  }
  return !1;
}
function rHe(e) {
  return e ? typeof e.path == "string" && typeof e.scheme == "string" : !1;
}
var vur = W({
  "terminalProfiles.js"() {
    "use strict";

    I(), Si(), Qt(), ut(), Ar();
  }
});
async function Rip(e) {
  const t = e.get(Uf),
    n = e.get(ql);
  return await t.showOpenDialog({
    openLabel: ALn(k(3239, null)),
    title: k(3240, null),
    canSelectFolders: !0,
    canSelectMany: !0,
    defaultUri: await t.defaultFolderPath(),
    availableFileSystems: [n.defaultUriScheme]
  });
}
var S8n,
  I6o,
  x6o,
  sHe,
  DXt = W({
    "workspaceCommands.js"() {
      "use strict";

      I(), ut(), di(), l2e(), Ui(), Lr(), aT(), wi(), Wi(), xu(), tc(), VD(), Gl(), El(), jc(), Qt(), hi(), FR(), Tu(), S8n = "addRootFolder", I6o = De(3242, "Add Folder to Workspace..."), x6o = "setRootFolder", sHe = "_workbench.pickWorkspaceFolder", xi.registerCommand({
        id: "workbench.action.files.openFileFolderInNewWindow",
        handler: e => e.get(Uf).pickFileFolderAndOpen({
          forceNewWindow: !0
        })
      }), xi.registerCommand({
        id: "_files.pickFolderAndOpen",
        handler: (e, t) => e.get(Uf).pickFolderAndOpen(t)
      }), xi.registerCommand({
        id: "workbench.action.files.openFolderInNewWindow",
        handler: e => e.get(Uf).pickFolderAndOpen({
          forceNewWindow: !0
        })
      }), xi.registerCommand({
        id: "workbench.action.files.openFileInNewWindow",
        handler: e => e.get(Uf).pickFileAndOpen({
          forceNewWindow: !0
        })
      }), xi.registerCommand({
        id: "workbench.action.openWorkspaceInNewWindow",
        handler: e => e.get(Uf).pickWorkspaceAndOpen({
          forceNewWindow: !0
        })
      }), xi.registerCommand({
        id: S8n,
        handler: async e => {
          const t = e.get(bae),
            n = await Rip(e);
          !n || !n.length || (await t.addFolders(n.map(i => ({
            uri: i
          }))));
        }
      }), xi.registerCommand({
        id: x6o,
        handler: async e => {
          const t = e.get(bae),
            n = e.get(ei),
            i = await Rip(e);
          !i || !i.length || (await t.updateFolders(0, n.getWorkspace().folders.length, i.map(r => ({
            uri: r
          }))));
        }
      }), xi.registerCommand(sHe, async function (e, t) {
        const n = e.get(Vs),
          i = e.get(pc),
          r = e.get(ei),
          s = e.get(yc),
          o = e.get(gc),
          a = r.getWorkspace().folders;
        if (!a.length) return;
        const c = a.map(p => {
            const g = p.name,
              f = i.getUriLabel(fl(p.uri), {
                relative: !0
              });
            return {
              label: g,
              description: f !== g ? f : void 0,
              folder: p,
              iconClasses: w1(s, o, p.uri, Mg.ROOT_FOLDER)
            };
          }),
          l = (t ? t[0] : void 0) || Object.create(null);
        l.activeItem || (l.activeItem = c[0]), l.placeHolder || (l.placeHolder = k(3241, null)), typeof l.matchOnDescription != "boolean" && (l.matchOnDescription = !0);
        const u = (t ? t[1] : void 0) || ur.None,
          h = await n.pick(c, l, u);
        if (h) return a[c.indexOf(h)];
      }), xi.registerCommand({
        id: "vscode.openFolder",
        handler: (e, t, n) => {
          const i = e.get(Wn);
          if (typeof n == "boolean" && (n = {
            forceNewWindow: n
          }), !t) {
            const a = {
              forceNewWindow: n?.forceNewWindow
            };
            return n?.forceLocalWindow && (a.remoteAuthority = null, a.availableFileSystems = ["file"]), i.executeCommand("_files.pickFolderAndOpen", a);
          }
          const r = Ae.from(t, !0),
            s = {
              forceNewWindow: n?.forceNewWindow,
              cursorForceNewWindow: n?.cursorForceNewWindow,
              forceReuseWindow: n?.forceReuseWindow,
              noRecentEntry: n?.noRecentEntry,
              remoteAuthority: n?.forceLocalWindow ? null : void 0,
              forceProfile: n?.forceProfile,
              forceTempProfile: n?.forceTempProfile
            },
            o = mBt(r) || r.scheme === ft.untitled ? {
              workspaceUri: r
            } : {
              folderUri: r
            };
          return i.executeCommand("_files.windowOpen", [o], s);
        },
        metadata: {
          description: "Open a folder or workspace in the current window or new window depending on the newWindow argument. Note that opening in the same window will shutdown the current extension host process and start a new one on the given folder/workspace unless the newWindow parameter is set to true.",
          args: [{
            name: "uri",
            description: "(optional) Uri of the folder or workspace file to open. If not provided, a native dialog will ask the user for the folder",
            constraint: e => e == null || e instanceof Ae
          }, {
            name: "options",
            description: "(optional) Options. Object with the following properties: `forceNewWindow`: Whether to open the folder/workspace in a new window or the same. Defaults to opening in the same window. `forceReuseWindow`: Whether to force opening the folder/workspace in the same window.  Defaults to false. `noRecentEntry`: Whether the opened URI will appear in the 'Open Recent' list. Defaults to false. Note, for backward compatibility, options can also be of type boolean, representing the `forceNewWindow` setting.",
            constraint: e => e === void 0 || typeof e == "object" || typeof e == "boolean"
          }]
        }
      }), xi.registerCommand({
        id: "vscode.newWindow",
        handler: (e, t) => {
          const n = e.get(Wn),
            i = {
              forceReuseWindow: t && t.reuseWindow,
              remoteAuthority: t && t.remoteAuthority
            };
          return n.executeCommand("_files.newWindow", i);
        },
        metadata: {
          description: "Opens an new window depending on the newWindow argument.",
          args: [{
            name: "options",
            description: "(optional) Options. Object with the following properties: `reuseWindow`: Whether to open a new window or the same. Defaults to opening in a new window. ",
            constraint: e => e === void 0 || typeof e == "object"
          }]
        }
      }), xi.registerCommand("_workbench.removeFromRecentlyOpened", function (e, t) {
        return e.get(JD).removeRecentlyOpened([t]);
      }), xi.registerCommand({
        id: "vscode.removeFromRecentlyOpened",
        handler: (e, t) => {
          const n = e.get(JD);
          return typeof t == "string" ? t = t.match(/^[^:/?#]+:\/\//) ? Ae.parse(t) : Ae.file(t) : t = Ae.revive(t), n.removeRecentlyOpened([t]);
        },
        metadata: {
          description: "Removes an entry with the given path from the recently opened list.",
          args: [{
            name: "path",
            description: "URI or URI string to remove from recently opened.",
            constraint: e => typeof e == "string" || e instanceof Ae
          }]
        }
      }), xi.registerCommand("_workbench.addToRecentlyOpened", async function (e, t) {
        const n = e.get(JD),
          i = t.uri,
          r = t.label,
          s = t.remoteAuthority;
        let o;
        return t.type === "workspace" ? o = {
          workspace: await n.getWorkspaceIdentifier(i),
          label: r,
          remoteAuthority: s
        } : t.type === "folder" ? o = {
          folderUri: i,
          label: r,
          remoteAuthority: s
        } : o = {
          fileUri: i,
          label: r,
          remoteAuthority: s
        }, n.addRecentlyOpened([o]);
      }), xi.registerCommand("_workbench.getRecentlyOpened", async function (e) {
        return e.get(JD).getRecentlyOpened();
      });
    }
  }),
  fV_ = W({
    "sidebysideeditor.css"() {}
  });
function PXt(e) {
  switch (e.type) {
    case ef.LIGHT:
      return Ri.fromHex("#F3F3F3");
    case ef.HIGH_CONTRAST_LIGHT:
      return Ri.fromHex("#FFFFFF");
    case ef.HIGH_CONTRAST_DARK:
      return Ri.fromHex("#000000");
    default:
      return Ri.fromHex("#252526");
  }
}