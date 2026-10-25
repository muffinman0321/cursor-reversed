var _tg,
  btg,
  ytg,
  IVe,
  Stg,
  VMn,
  sye,
  y9e,
  yxl,
  Sxl,
  ktg,
  wtg,
  obs,
  S9e = L({
    "timerService.js"() {
      "use strict";

      E(), uP(), Yi(), ba(), kt(), wr(), id(), g$(), jp(), $o(), Cy(), Xn(), fo(), Ve(), hxl(), Iv(), r7(), Ri(), b9e(), _tg = "default", btg = new Set([gEd, vEd, _Ed, bEd, yEd]), ytg = class Fre {
        static classify(e) {
          return e.length === 0 ? "none" : e.every(Fre.isLocalBuiltInTextEditor) ? "localBuiltInText" : e.some(Fre.isExtensionContributedEditor) ? "extensionContributed" : e.some(Fre.isComposerEditor) ? "composer" : "nativeNonText";
        }
        static isLocalBuiltInTextEditor(e) {
          return e.modified && e.original ? Fre.isLocalBuiltInTextEditor(e.modified) && Fre.isLocalBuiltInTextEditor(e.original) : e.primary && e.secondary ? Fre.isLocalBuiltInTextEditor(e.primary) && Fre.isLocalBuiltInTextEditor(e.secondary) : e.editorId === _tg && e.resource !== void 0 && Fre.isLocalEditorResource(e.resource);
        }
        static isExtensionContributedEditor(e) {
          return e.modified && e.original ? Fre.isExtensionContributedEditor(e.modified) || Fre.isExtensionContributedEditor(e.original) : e.primary && e.secondary ? Fre.isExtensionContributedEditor(e.primary) || Fre.isExtensionContributedEditor(e.secondary) : e.typeId !== void 0 && btg.has(e.typeId);
        }
        static isComposerEditor(e) {
          return e.modified && e.original ? Fre.isComposerEditor(e.modified) || Fre.isComposerEditor(e.original) : e.primary && e.secondary ? Fre.isComposerEditor(e.primary) || Fre.isComposerEditor(e.secondary) : e.typeId === iF;
        }
        static isLocalEditorResource(e) {
          return e.scheme === Mt.file || e.scheme === Mt.untitled;
        }
      }, IVe = Qn("timerService"), Stg = class {
        constructor() {
          this._entries = [];
        }
        setMarks(t, e) {
          this._entries.push([t, e]);
        }
        getDuration(t, e) {
          const n = this._findEntry(t);
          if (!n) return 0;
          const i = this._findEntry(e);
          return i ? i.startTime - n.startTime : 0;
        }
        getDurationIfPresent(t, e) {
          const n = this._findEntry(t);
          if (!n) return;
          const i = this._findEntry(e);
          if (i) return i.startTime - n.startTime;
        }
        getStartTime(t) {
          const e = this._findEntry(t);
          return e ? e.startTime : -1;
        }
        getDurationIfPresentForSource(t, e, n) {
          const i = this._findEntryInSource(t, e);
          if (!i) return;
          const r = this._findEntryInSource(t, n);
          if (r) return r.startTime - i.startTime;
        }
        getStartTimeForSource(t, e) {
          const n = this._findEntryInSource(t, e);
          return n ? n.startTime : -1;
        }
        _findEntry(t) {
          for (const [, e] of this._entries) for (let n = e.length - 1; n >= 0; n--) if (e[n].name === t) return e[n];
        }
        _findEntryInSource(t, e) {
          for (const [n, i] of this._entries) if (n === t) {
            for (let r = i.length - 1; r >= 0; r--) if (i[r].name === e) return i[r];
          }
        }
        getEntries() {
          return this._entries.slice(0);
        }
      }, VMn = "glass/willCreateReactRoot", sye = "glass/didPresentShell", y9e = "glass/didPresentUsableShell", yxl = ["ellapsedWorkbenchMainToReactRoot", "ellapsedReactRootToShellPresent", "ellapsedWorkbenchMainToShellPresent"], Sxl = ["ellapsedShellPresentToUsable", "ellapsedWorkbenchMainToShellUsable"], ktg = new Set([VMn, sye, y9e]), wtg = ["ellapsedExtHostBoot", "ellapsedExtHostBundleLoad", "ellapsedExtHostWaitForInit", "ellapsedExtHostInit", "ellapsedExtHostActivation"], obs = class extends at {
        constructor(t, e, n, i, r, s, o, a) {
          super(), this._lifecycleService = t, this._contextService = e, this._extensionService = n, this._updateService = i, this._paneCompositeService = r, this._editorService = s, this._accessibilityService = o, this._barrier = new b8(), this._startupCancellation = new Al(), this._marks = new Stg(), this._terminalBackendReadiness = [], this._extHostTimings = this._register(new rtg(this._marks)), this.onDidObserveExtHostActivationMark = this._extHostTimings.onDidObserveActivationMark, this._register(On(() => this._startupCancellation.dispose(!0)));
          const l = t.when(3).then(() => Promise.all(this._terminalBackendReadiness));
          QE(Promise.all([this._extensionService.whenInstalledExtensionsRegistered(), t.when(3), a.whenRestored, l]), this._startupCancellation.token).then(c => {
            if (c !== void 0) return this.setPerformanceMarks("renderer", rmn()), this._computeStartupMetrics();
          }).then(c => {
            c !== void 0 && (this._startupMetrics = c, this._barrier.open());
          }), this.perfBaseline = this._barrier.wait().then(() => this._lifecycleService.when(4)).then(() => pd(this._startupMetrics.timers.ellapsedRequire)).then(() => {
            const c = (function () {
                let p = !1;
                function f(b) {
                  return p ? 0 : (performance.now() - g >= 1e3 && (p = !0), b <= 2 ? b : f(b - 1) + f(b - 2));
                }
                const g = performance.now();
                f(24);
                const _ = Math.round(performance.now() - g);
                self.postMessage({
                  value: p ? -1 : _
                });
              }).toString(),
              u = new Blob([`(${c})();`], {
                type: "application/javascript"
              }),
              d = URL.createObjectURL(u),
              h = vxl(d, {
                name: "perfBaseline"
              });
            return new Promise(p => {
              h.onmessage = f => p(f.data.value);
            }).finally(() => {
              h.terminate(), URL.revokeObjectURL(d);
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
        registerTerminalBackendReadiness(t) {
          this._terminalBackendReadiness.push(t.catch(() => {}));
        }
        setPerformanceMarks(t, e) {
          const n = e.filter(i => i.name.startsWith("code/") || ktg.has(i.name));
          this._marks.setMarks(t, mC0(n)), this._extHostTimings.observe(t);
        }
        getPerformanceMarks() {
          return this._marks.getEntries();
        }
        getDuration(t, e) {
          return this._marks.getDuration(t, e);
        }
        getStartTime(t) {
          return this._marks.getStartTime(t);
        }
        refreshGlassShellPresentTimers() {
          const t = this._computeGlassShellPresentTimers();
          return this._startupMetrics && Object.assign(this._startupMetrics.timers, t), t;
        }
        refreshGlassShellUsableTimers() {
          const t = this._computeGlassShellUsableTimers();
          return this._startupMetrics && Object.assign(this._startupMetrics.timers, t), t;
        }
        refreshExtHostActivationTimers() {
          const t = this._userHostActivationTimers();
          return this._startupMetrics && Object.assign(this._startupMetrics.timers, t), t;
        }
        getExtHostStartupTimingsByRole() {
          return this._extHostTimings.getTimingsByRole();
        }
        _userHostActivationTimers() {
          const t = this._extHostTimings.getUserHostTimings();
          return {
            ellapsedExtHostBoot: t.boot,
            ellapsedExtHostBundleLoad: t.bundleLoad,
            ellapsedExtHostWaitForInit: t.waitForInit,
            ellapsedExtHostInit: t.init,
            ellapsedExtHostActivation: t.eagerActivation
          };
        }
        async _computeStartupMetrics() {
          const t = this._isInitialStartup();
          let e;
          ih ? e = "code/timeOrigin" : e = t ? "code/didStartMain" : "code/willOpenNewWindow";
          const n = this._paneCompositeService.getActivePaneComposite(0),
            i = this._paneCompositeService.getActivePaneComposite(1),
            r = this._editorService.visibleEditors,
            s = {
              ellapsed: this._marks.getDuration(e, "code/didStartWorkbench"),
              isLatestVersion: !!(await this._updateService.isLatestVersion()),
              didUseCachedData: this._didUseCachedData(),
              windowKind: this._lifecycleService.startupKind,
              windowCount: await this._getWindowCount(),
              viewletId: n?.getId(),
              editorIds: r.map(o => o.typeId),
              editorRestoreKind: ytg.classify(r),
              panelId: i ? i.getId() : void 0,
              timers: {
                ellapsedAppReady: t ? this._marks.getDuration("code/didStartMain", "code/mainAppReady") : void 0,
                ellapsedNlsGeneration: t ? this._marks.getDuration("code/willGenerateNls", "code/didGenerateNls") : void 0,
                ellapsedLoadMainBundle: t ? this._marks.getDuration("code/willLoadMainBundle", "code/didLoadMainBundle") : void 0,
                ellapsedRunMainBundle: t ? this._marks.getDuration("code/didStartMain", "code/didRunMainBundle") : void 0,
                ellapsedCrashReporter: t ? this._marks.getDuration("code/willStartCrashReporter", "code/didStartCrashReporter") : void 0,
                ellapsedMainServer: t ? this._marks.getDuration("code/willStartMainServer", "code/didStartMainServer") : void 0,
                ellapsedWindowCreate: t ? this._marks.getDuration("code/willCreateCodeWindow", "code/didCreateCodeWindow") : void 0,
                ellapsedWindowRestoreState: t ? this._marks.getDuration("code/willRestoreCodeWindowState", "code/didRestoreCodeWindowState") : void 0,
                ellapsedBrowserWindowCreate: t ? this._marks.getDuration("code/willCreateCodeBrowserWindow", "code/didCreateCodeBrowserWindow") : void 0,
                ellapsedWindowMaximize: t ? this._marks.getDuration("code/willMaximizeCodeWindow", "code/didMaximizeCodeWindow") : void 0,
                ellapsedWindowLoad: t ? this._marks.getDuration("code/mainAppReady", "code/willOpenNewWindow") : void 0,
                ellapsedMainProcess: t ? this._marks.getDuration("code/didStartMain", "code/willOpenNewWindow") : void 0,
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
                ellapsedExtensionsReady: this._marks.getDuration(e, "code/didLoadExtensions"),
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
              initialStartup: t,
              hasAccessibilitySupport: this._accessibilityService.isScreenReaderOptimized(),
              emptyWorkbench: this._contextService.getWorkbenchState() === 1
            };
          return await this._extendStartupInfo(s), s;
        }
        _computeGlassShellPresentTimers() {
          return {
            ellapsedWorkbenchMainToReactRoot: this._marks.getDurationIfPresent("code/willLoadWorkbenchMain", VMn),
            ellapsedReactRootToShellPresent: this._marks.getDurationIfPresent(VMn, sye),
            ellapsedWorkbenchMainToShellPresent: this._marks.getDurationIfPresent("code/willLoadWorkbenchMain", sye)
          };
        }
        _computeGlassShellUsableTimers() {
          return {
            ellapsedShellPresentToUsable: this._marks.getDurationIfPresent(sye, y9e),
            ellapsedWorkbenchMainToShellUsable: this._marks.getDurationIfPresent("code/willLoadWorkbenchMain", y9e)
          };
        }
      }, obs = Ae([F(0, Cp), F(1, kr), F(2, nd), F(3, pL), F(4, jO), F(5, mr), F(6, Q1), F(7, Td)], obs);
    }
  });
function RX(t, e, n = !1) {
  cbs.INSTANCE.registerTerminalContribution({
    id: t,
    ctor: e,
    canRunInDetachedTerminals: n
  });
}
var abs,
  lbs,
  cbs,
  PX = L({
    "terminalExtensions.js"() {
      "use strict";

      E(), To(), (t => {
        function e() {
          return cbs.INSTANCE.getTerminalContributions();
        }
        t.getTerminalContributions = e;
      })(abs || (abs = {})), lbs = class {
        constructor() {
          this._terminalContributions = [];
        }
        registerTerminalContribution(e) {
          this._terminalContributions.push(e);
        }
        getTerminalContributions() {
          return this._terminalContributions.slice(0);
        }
      }, lbs.INSTANCE = new lbs(), cbs = lbs, Ui.add("terminal.contributions", cbs.INSTANCE);
    }
  }),
  kxl,
  Ctg = L({
    "widgetManager.js"() {
      "use strict";

      E(), kxl = class {
        constructor() {
          this._attached = new Map();
        }
        attachToElement(t) {
          this._container || (this._container = document.createElement("div"), this._container.classList.add("terminal-widget-container"), t.appendChild(this._container));
        }
        dispose() {
          this._container && (this._container.remove(), this._container = void 0), this._attached.forEach(t => t.dispose()), this._attached.clear();
        }
        attachWidget(t) {
          if (this._container) return this._attached.get(t.id)?.dispose(), t.attach(this._container), this._attached.set(t.id, t), {
            dispose: () => {
              this._attached.get(t.id) === t && (this._attached.delete(t.id), t.dispose());
            }
          };
        }
      };
    }
  }),
  ubs,
  fC0 = L({
    "detachedTerminal.js"() {
      "use strict";

      E(), qn(), Xn(), bi(), Ve(), Iei(), kt(), JMi(), PX(), Ctg(), ubs = class extends at {
        constructor(t, e, n) {
          super(), this._xterm = t, this._widgets = this._register(new kxl()), this._contributions = new Map(), this.capabilities = this._register(new ZMi()), this._register(t), Cke(e.processInfo) && this._register(e.processInfo);
          const i = abs.getTerminalContributions();
          for (const r of i) {
            if (this._contributions.has(r.id)) {
              Sr(new Error(`Cannot have two terminal contributions with the same id ${r.id}`));
              continue;
            }
            if (r.canRunInDetachedTerminals === !1) continue;
            let s;
            try {
              s = n.createInstance(r.ctor, {
                instance: this,
                processManager: e.processInfo,
                widgetManager: this._widgets
              }), this._contributions.set(r.id, s), this._register(s);
            } catch (o) {
              Sr(o);
            }
          }
          this._register(new OI(Ypn)).trigger(() => {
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
        focus(t) {
          (t || !al().getSelection()?.toString()) && this.xterm.focus();
        }
        attachToElement(t, e) {
          this.domElement = t;
          const n = this._xterm.attachToElement(t, e);
          this._widgets.attachToElement(n);
        }
        forceScrollbarVisibility() {
          this.domElement?.classList.add("force-scrollbar");
        }
        resetScrollbarVisibility() {
          this.domElement?.classList.remove("force-scrollbar");
        }
        getContribution(t) {
          return this._contributions.get(t);
        }
      }, ubs = Ae([F(2, _n)], ubs);
    }
  });
function Ttg(t, e) {
  const n = [{
    name: null,
    description: D(2287, null)
  }];
  return n.push(...t.map(i => ({
    name: i.profileName,
    description: gC0(i)
  }))), e && n.push(...e.map(i => ({
    name: i.title,
    description: vC0(i)
  }))), {
    values: n.map(i => i.name),
    markdownDescriptions: n.map(i => i.description)
  };
}
function gC0(t) {
  let e = `$(${ni.isThemeIcon(t.icon) ? t.icon.id : t.icon ? t.icon : yt.terminal.id}) ${t.profileName}
- path: ${t.path}`;
  return t.args && (typeof t.args == "string" ? e += `
- args: "${t.args}"` : e += `
- args: [${t.args.length === 0 ? "" : `'${t.args.join("','")}'`}]`), t.overrideName !== void 0 && (e += `
- overrideName: ${t.overrideName}`), t.color && (e += `
- color: ${t.color}`), t.env && (e += `
- env: ${JSON.stringify(t.env)}`), e;
}
function vC0(t) {
  return `$(${ni.isThemeIcon(t.icon) ? t.icon.id : t.icon ? t.icon : yt.terminal.id}) ${t.title}
- extensionIdentifier: ${t.extensionIdentifier}`;
}
function _C0(t, e) {
  if (!t && !e) return !0;
  if (typeof t == "string" && typeof e == "string") return t === e;
  if (Array.isArray(t) && Array.isArray(e)) {
    if (t.length !== e.length) return !1;
    for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
    return !0;
  }
  return !1;
}
function bC0(t, e) {
  if (!t && !e) return !0;
  if (!t || !e) return !1;
  if (ni.isThemeIcon(t) && ni.isThemeIcon(e)) return t.id === e.id && t.color === e.color;
  if (typeof t == "object" && "light" in t && "dark" in t && typeof e == "object" && "light" in e && "dark" in e) {
    const n = t,
      i = e;
    if ((st.isUri(n.light) || lct(n.light)) && (st.isUri(n.dark) || lct(n.dark)) && (st.isUri(i.light) || lct(i.light)) && (st.isUri(i.dark) || lct(i.dark))) return n.light.path === i.light.path && n.dark.path === i.dark.path;
  }
  if (st.isUri(t) && st.isUri(e) || lct(t) || lct(e)) {
    const n = t,
      i = e;
    return n.path === i.path && n.scheme === i.scheme;
  }
  return !1;
}
function lct(t) {
  return t ? typeof t.path == "string" && typeof t.scheme == "string" : !1;
}
var dbs = L({
  "terminalProfiles.js"() {
    "use strict";

    E(), vs(), Sn(), Lt(), na();
  }
});
async function Etg(t) {
  const e = t.get(Zy),
    n = t.get(yd);
  return await e.showOpenDialog({
    openLabel: $Xr(D(3239, null)),
    title: D(3240, null),
    canSelectFolders: !0,
    canSelectMany: !0,
    defaultUri: await e.defaultFolderPath(),
    availableFileSystems: [n.defaultUriScheme]
  });
}
var eDi,
  wxl,
  Cxl,
  axt,
  tDi = L({
    "workspaceCommands.js"() {
      "use strict";

      E(), Lt(), wr(), Hlt(), Rr(), fo(), jx(), ds(), fs(), Xf(), Gu(), NB(), Ep(), Vp(), _d(), Sn(), Yi(), HD(), sh(), eDi = "addRootFolder", wxl = xt(3242, "Add Folder to Workspace..."), Cxl = "setRootFolder", axt = "_workbench.pickWorkspaceFolder", us.registerCommand({
        id: "workbench.action.files.openFileFolderInNewWindow",
        handler: t => t.get(Zy).pickFileFolderAndOpen({
          forceNewWindow: !0
        })
      }), us.registerCommand({
        id: "_files.pickFolderAndOpen",
        handler: (t, e) => t.get(Zy).pickFolderAndOpen(e)
      }), us.registerCommand({
        id: "workbench.action.files.openFolderInNewWindow",
        handler: t => t.get(Zy).pickFolderAndOpen({
          forceNewWindow: !0
        })
      }), us.registerCommand({
        id: "workbench.action.files.openFileInNewWindow",
        handler: t => t.get(Zy).pickFileAndOpen({
          forceNewWindow: !0
        })
      }), us.registerCommand({
        id: "workbench.action.openWorkspaceInNewWindow",
        handler: t => t.get(Zy).pickWorkspaceAndOpen({
          forceNewWindow: !0
        })
      }), us.registerCommand({
        id: eDi,
        handler: async t => {
          const e = t.get(pTe),
            n = await Etg(t);
          !n || !n.length || (await e.addFolders(n.map(i => ({
            uri: i
          }))));
        }
      }), us.registerCommand({
        id: Cxl,
        handler: async t => {
          const e = t.get(pTe),
            n = t.get(kr),
            i = await Etg(t);
          !i || !i.length || (await e.updateFolders(0, n.getWorkspace().folders.length, i.map(r => ({
            uri: r
          }))));
        }
      }), us.registerCommand(axt, async function (t, e) {
        const n = t.get(Pl),
          i = t.get(Kp),
          r = t.get(kr),
          s = t.get(ld),
          o = t.get(Dh),
          a = r.getWorkspace().folders;
        if (!a.length) return;
        const l = a.map(h => {
            const p = h.name,
              f = i.getUriLabel(Dc(h.uri), {
                relative: !0
              });
            return {
              label: p,
              description: f !== p ? f : void 0,
              folder: h,
              iconClasses: gR(s, o, h.uri, Ek.ROOT_FOLDER)
            };
          }),
          c = (e ? e[0] : void 0) || Object.create(null);
        c.activeItem || (c.activeItem = l[0]), c.placeHolder || (c.placeHolder = D(3241, null)), typeof c.matchOnDescription != "boolean" && (c.matchOnDescription = !0);
        const u = (e ? e[1] : void 0) || Qs.None,
          d = await n.pick(l, c, u);
        if (d) return a[l.indexOf(d)];
      }), us.registerCommand({
        id: "vscode.openFolder",
        handler: (t, e, n) => {
          const i = t.get(sr);
          if (typeof n == "boolean" && (n = {
            forceNewWindow: n
          }), !e) {
            const a = {
              forceNewWindow: n?.forceNewWindow
            };
            return n?.forceLocalWindow && (a.remoteAuthority = null, a.availableFileSystems = ["file"]), i.executeCommand("_files.pickFolderAndOpen", a);
          }
          const r = st.from(e, !0),
            s = {
              forceNewWindow: n?.forceNewWindow,
              cursorForceNewWindow: n?.cursorForceNewWindow,
              forceReuseWindow: n?.forceReuseWindow,
              noRecentEntry: n?.noRecentEntry,
              remoteAuthority: n?.forceLocalWindow ? null : void 0,
              forceProfile: n?.forceProfile,
              forceTempProfile: n?.forceTempProfile
            },
            o = x9t(r) || r.scheme === Mt.untitled ? {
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
            constraint: t => t == null || t instanceof st
          }, {
            name: "options",
            description: "(optional) Options. Object with the following properties: `forceNewWindow`: Whether to open the folder/workspace in a new window or the same. Defaults to opening in the same window. `forceReuseWindow`: Whether to force opening the folder/workspace in the same window.  Defaults to false. `noRecentEntry`: Whether the opened URI will appear in the 'Open Recent' list. Defaults to false. Note, for backward compatibility, options can also be of type boolean, representing the `forceNewWindow` setting.",
            constraint: t => t === void 0 || typeof t == "object" || typeof t == "boolean"
          }]
        }
      }), us.registerCommand({
        id: "vscode.newWindow",
        handler: (t, e) => {
          const n = t.get(sr),
            i = {
              forceReuseWindow: e && e.reuseWindow,
              remoteAuthority: e && e.remoteAuthority
            };
          return n.executeCommand("_files.newWindow", i);
        },
        metadata: {
          description: "Opens an new window depending on the newWindow argument.",
          args: [{
            name: "options",
            description: "(optional) Options. Object with the following properties: `reuseWindow`: Whether to open a new window or the same. Defaults to opening in a new window. ",
            constraint: t => t === void 0 || typeof t == "object"
          }]
        }
      }), us.registerCommand("_workbench.removeFromRecentlyOpened", function (t, e) {
        return t.get(sN).removeRecentlyOpened([e]);
      }), us.registerCommand({
        id: "vscode.removeFromRecentlyOpened",
        handler: (t, e) => {
          const n = t.get(sN);
          return typeof e == "string" ? e = e.match(/^[^:/?#]+:\/\//) ? st.parse(e) : st.file(e) : e = st.revive(e), n.removeRecentlyOpened([e]);
        },
        metadata: {
          description: "Removes an entry with the given path from the recently opened list.",
          args: [{
            name: "path",
            description: "URI or URI string to remove from recently opened.",
            constraint: t => typeof t == "string" || t instanceof st
          }]
        }
      }), us.registerCommand("_workbench.addToRecentlyOpened", async function (t, e) {
        const n = t.get(sN),
          i = e.uri,
          r = e.label,
          s = e.remoteAuthority;
        let o;
        return e.type === "workspace" ? o = {
          workspace: await n.getWorkspaceIdentifier(i),
          label: r,
          remoteAuthority: s
        } : e.type === "folder" ? o = {
          folderUri: i,
          label: r,
          remoteAuthority: s
        } : o = {
          fileUri: i,
          label: r,
          remoteAuthority: s
        }, n.addRecentlyOpened([o]);
      }), us.registerCommand("_workbench.getRecentlyOpened", async function (t) {
        return t.get(sN).getRecentlyOpened();
      });
    }
  }),
  yC0 = L({
    "sidebysideeditor.css"() {}
  });
function hbs(t) {
  switch (t.type) {
    case Lg.LIGHT:
      return hs.fromHex("#F3F3F3");
    case Lg.HIGH_CONTRAST_LIGHT:
      return hs.fromHex("#FFFFFF");
    case Lg.HIGH_CONTRAST_DARK:
      return hs.fromHex("#000000");
    default:
      return hs.fromHex("#252526");
  }
}