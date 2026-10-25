var jXs = "editor.action.toggleWordWrap",
  VhI = class extends xu {
    constructor() {
      super({
        id: jXs,
        label: xt(5014, "View: Toggle Word Wrap"),
        precondition: void 0,
        kbOpts: {
          kbExpr: null,
          primary: dt.Alt | Xe.KeyZ,
          weight: 100
        }
      });
    }
    run(t, e) {
      const n = t.get(Xu),
        i = t.get(_n);
      if (!Cjn(n, e)) return;
      const r = e.getModel(),
        s = dYi(r, n);
      let o;
      s ? o = null : o = {
        wordWrapOverride: e.getOption(152).wrappingColumn === -1 ? "on" : "off"
      }, rmt(r, o, n);
      const a = i.invokeFunction(DhE, e);
      if (a) {
        const l = a.getOriginalEditor(),
          c = a.getModifiedEditor(),
          u = l === e ? c : l;
        Cjn(n, u) && (rmt(u.getModel(), o, n), a.updateOptions({}));
      }
    }
  },
  hYi = class extends at {
    constructor(t, e, n) {
      super(), this._editor = t, this._contextKeyService = e, this._codeEditorService = n;
      const r = this._editor.getOptions().get(152),
        s = this._contextKeyService.createKey(MVc, r.isWordWrapMinified),
        o = this._contextKeyService.createKey(DVc, r.isDominatedByLongLines);
      let a = !1;
      this._register(t.onDidChangeConfiguration(c => {
        if (!c.hasChanged(152)) return;
        const d = this._editor.getOptions().get(152);
        s.set(d.isWordWrapMinified), o.set(d.isDominatedByLongLines), a || l();
      })), this._register(t.onDidChangeModel(c => {
        l();
      })), this._register(n.onDidChangeTransientModelProperty(c => {
        c === this._editor.getModel() && l();
      }));
      const l = () => {
        const c = this._editor.getModel();
        if (!c) return;
        const u = dYi(c, this._codeEditorService),
          d = u ? u.wordWrapOverride : "inherit";
        if ((this._editor.getRawOptions().wordWrapOverride2 ?? "inherit") !== d && Cjn(this._codeEditorService, this._editor)) try {
          a = !0, this._applyWordWrapState(u);
        } finally {
          a = !1;
        }
      };
    }
    _applyWordWrapState(t) {
      const e = t ? t.wordWrapOverride : "inherit";
      this._editor.updateOptions({
        wordWrapOverride2: e
      });
    }
  };
hYi.ID = "editor.contrib.toggleWordWrapController", hYi = Ae([F(1, Dr), F(2, Xu)], hYi);
var pYi = class extends at {
  constructor(t, e) {
    super(), this._diffEditor = t, this._codeEditorService = e, this._register(this._diffEditor.onDidChangeModel(() => {
      this._ensureSyncedWordWrapToggle();
    }));
  }
  _ensureSyncedWordWrapToggle() {
    const t = this._diffEditor.getOriginalEditor(),
      e = this._diffEditor.getModifiedEditor();
    if (!t.hasModel() || !e.hasModel()) return;
    const n = dYi(t.getModel(), this._codeEditorService),
      i = dYi(e.getModel(), this._codeEditorService);
    n && !i && Cjn(this._codeEditorService, t) && (rmt(e.getModel(), n, this._codeEditorService), this._diffEditor.updateOptions({})), !n && i && Cjn(this._codeEditorService, e) && (rmt(t.getModel(), i, this._codeEditorService), this._diffEditor.updateOptions({}));
  }
};
pYi.ID = "diffeditor.contrib.toggleWordWrapController", pYi = Ae([F(1, Xu)], pYi);
function Cjn(t, e) {
  if (!e || e.isSimpleWidget || !e.getModel()) return !1;
  if (e.getOption(63)) {
    for (const i of t.listDiffEditors()) if (i.getOriginalEditor() === e && !i.renderSideBySide) return !1;
  }
  return !0;
}
var mYi = class extends at {
  constructor(t, e, n) {
    super(), this._editorService = t, this._codeEditorService = e, this._contextService = n, this._register(sn.runAndSubscribe(kW, ({
      window: i,
      disposables: r
    }) => {
      r.add(si(i, "focus", () => this._update(), !0)), r.add(si(i, "blur", () => this._update(), !0));
    }, {
      window: Ut,
      disposables: this._store
    })), this._register(this._editorService.onDidActiveEditorChange(() => this._update())), this._canToggleWordWrap = ZPb.bindTo(this._contextService), this._editorWordWrap = JPb.bindTo(this._contextService), this._activeEditor = null, this._activeEditorListener = new Pt(), this._update();
  }
  _update() {
    const t = this._codeEditorService.getFocusedCodeEditor() || this._codeEditorService.getActiveCodeEditor();
    this._activeEditor !== t && (this._activeEditorListener.clear(), this._activeEditor = t, t && (this._activeEditorListener.add(t.onDidChangeModel(() => this._updateFromCodeEditor())), this._activeEditorListener.add(t.onDidChangeConfiguration(e => {
      e.hasChanged(152) && this._updateFromCodeEditor();
    })), this._updateFromCodeEditor()));
  }
  _updateFromCodeEditor() {
    if (Cjn(this._codeEditorService, this._activeEditor)) {
      const t = this._activeEditor.getOption(152);
      this._setValues(!0, t.wrappingColumn !== -1);
    } else return this._setValues(!1, !1);
  }
  _setValues(t, e) {
    this._canToggleWordWrap.set(t), this._editorWordWrap.set(e);
  }
};
mYi.ID = "workbench.contrib.editorWordWrapContextKeyTracker", mYi = Ae([F(0, mr), F(1, Xu), F(2, Dr)], mYi), Wo(mYi.ID, mYi, Ho.AfterRestored), nv(hYi.ID, hYi, 0), oQd(pYi.ID, pYi), Il(VhI), Gi.appendMenuItem(Nt.EditorTitle, {
  command: {
    id: jXs,
    title: D(5011, null),
    icon: yt.wordWrap
  },
  group: "navigation",
  order: 1,
  when: ft.and(ft.has(DVc), ft.has(MVc))
}), Gi.appendMenuItem(Nt.EditorTitle, {
  command: {
    id: jXs,
    title: D(5012, null),
    icon: yt.wordWrap
  },
  group: "navigation",
  order: 1,
  when: ft.and(ui.inDiffEditor.negate(), ft.has(DVc), ft.not(MVc))
}), Gi.appendMenuItem(Nt.MenubarViewMenu, {
  command: {
    id: jXs,
    title: D(5013, null),
    toggled: JPb,
    precondition: ZPb
  },
  when: ft.notEquals(BA.key, !0),
  order: 1,
  group: "6_editor"
}), au(), y_(), $o(), fs(), Xf(), Ri(), ZI(), xv(), mT(), To(), sa(), zPe(), If();
var smt = class {
  constructor(t, e) {
    this._instaService = t, this._inputUri = st.from({
      scheme: "perf",
      path: "Startup Performance"
    }), this._registration = e.registerTextModelContentProvider("perf", t.createInstance(NVc));
  }
  static get() {
    return f9t(smt.ID);
  }
  dispose() {
    this._registration.dispose();
  }
  getInputUri() {
    return this._inputUri;
  }
  getEditorInput() {
    return this._instaService.createInstance(Xsn);
  }
};
smt.ID = "workbench.contrib.perfview", smt = Ae([F(0, _n), F(1, zh)], smt);
var Xsn = class extends T9e {
  get typeId() {
    return Xsn.Id;
  }
  constructor(t, e, n, i, r, s, o, a) {
    super(smt.get().getInputUri(), D(8483, null), void 0, void 0, void 0, t, e, n, i, r, s, o, a);
  }
};
Xsn.Id = "PerfviewInput", Xsn = Ae([F(0, zh), F(1, lv), F(2, mr), F(3, Vr), F(4, Kp), F(5, gT), F(6, ew), F(7, KCe)], Xsn);
var NVc = class {
  constructor(t, e, n, i, r, s, o, a, l) {
    this._modelService = t, this._languageService = e, this._editorService = n, this._lifecycleService = i, this._timerService = r, this._extensionService = s, this._productService = o, this._remoteAgentService = a, this._terminalService = l, this._modelDisposables = new Pt();
  }
  provideTextContent(t) {
    if (!this._model || this._model.isDisposed()) {
      this._modelDisposables.clear();
      const e = this._languageService.createById("markdown");
      this._model = this._modelService.getModel(t) || this._modelService.createModel("Loading...", e, t), this._modelDisposables.add(e.onDidChange(n => {
        this._model?.setLanguage(n);
      })), this._modelDisposables.add(this._extensionService.onDidChangeExtensionsStatus(this._updateModel, this)), rmt(this._model, {
        wordWrapOverride: "off"
      }, this._editorService);
    }
    return this._updateModel(), Promise.resolve(this._model);
  }
  _updateModel() {
    Promise.all([this._timerService.whenReady(), this._lifecycleService.when(4), this._extensionService.whenInstalledExtensionsRegistered(), ih && !this._remoteAgentService.getConnection()?.remoteAuthority ? Promise.resolve() : this._terminalService.whenConnected]).then(() => {
      if (this._model && !this._model.isDisposed()) {
        this._timerService.refreshExtHostActivationTimers();
        const t = new KhI();
        this._addSummary(t), t.blank(), this._addSummaryTable(t), t.blank(), this._addExtensionsTable(t), t.blank(), this._addPerfMarksTable("Terminal Stats", t, this._timerService.getPerformanceMarks().find(e => e[0] === "renderer")?.[1].filter(e => e.name.startsWith("code/terminal/"))), t.blank(), this._addWorkbenchContributionsPerfMarksTable(t), t.blank(), this._addRawPerfMarks(t), t.blank(), this._addResourceTimingStats(t), this._model.setValue(t.value);
      }
    });
  }
  _addSummary(t) {
    const e = this._timerService.startupMetrics;
    t.heading(2, "System Info"), t.li(`${this._productService.nameShort}: ${this._productService.version} (${this._productService.commit || "0000000"})`), t.li(`OS: ${e.platform}(${e.release})`), e.cpus && t.li(`CPUs: ${e.cpus.model}(${e.cpus.count} x ${e.cpus.speed})`), typeof e.totalmem == "number" && typeof e.freemem == "number" && t.li(`Memory(System): ${(e.totalmem / _A.GB).toFixed(2)} GB(${(e.freemem / _A.GB).toFixed(2)}GB free)`), e.meminfo && t.li(`Memory(Process): ${(e.meminfo.workingSetSize / _A.KB).toFixed(2)} MB working set(${(e.meminfo.privateBytes / _A.KB).toFixed(2)}MB private, ${(e.meminfo.sharedBytes / _A.KB).toFixed(2)}MB shared)`), t.li(`VM(likelihood): ${e.isVMLikelyhood}%`), t.li(`Initial Startup: ${e.initialStartup}`), t.li(`Has ${e.windowCount - 1} other windows`), t.li(`Screen Reader Active: ${e.hasAccessibilitySupport}`), t.li(`Empty Workspace: ${e.emptyWorkbench}`);
  }
  _addSummaryTable(t) {
    const e = this._timerService.startupMetrics,
      n = Ui.as(gf.Workbench).timings,
      i = [];
    i.push(["start => app.isReady", e.timers.ellapsedAppReady, "[main]", `initial startup: ${e.initialStartup}`]), i.push(["nls:start => nls:end", e.timers.ellapsedNlsGeneration, "[main]", `initial startup: ${e.initialStartup}`]), i.push(["import(main.js)", e.timers.ellapsedLoadMainBundle, "[main]", `initial startup: ${e.initialStartup}`]), i.push(["run main.js", e.timers.ellapsedRunMainBundle, "[main]", `initial startup: ${e.initialStartup}`]), i.push(["start crash reporter", e.timers.ellapsedCrashReporter, "[main]", `initial startup: ${e.initialStartup}`]), i.push(["serve main IPC handle", e.timers.ellapsedMainServer, "[main]", `initial startup: ${e.initialStartup}`]), i.push(["create window", e.timers.ellapsedWindowCreate, "[main]", `initial startup: ${e.initialStartup}, ${e.initialStartup ? `state: ${e.timers.ellapsedWindowRestoreState}ms, widget: ${e.timers.ellapsedBrowserWindowCreate}ms, show: ${e.timers.ellapsedWindowMaximize}ms` : ""}`]), i.push(["app.isReady => window.loadUrl()", e.timers.ellapsedWindowLoad, "[main]", `initial startup: ${e.initialStartup}`]), i.push(["window.loadUrl() => begin to import(workbench.desktop.main.js)", e.timers.ellapsedWindowLoadToRequire, "[main->renderer]", $fd(e.windowKind)]), i.push(["import(workbench.desktop.main.js)", e.timers.ellapsedRequire, "[renderer]", `cached data: ${e.didUseCachedData ? "YES" : "NO"}`]), i.push(["wait for window config", e.timers.ellapsedWaitForWindowConfig, "[renderer]", void 0]), i.push(["renderer service bootstrap (pre-workbench)", e.timers.ellapsedPreWorkbenchServices, "[renderer]", "umbrella over storage/workspace/shared/mcp init"]), i.push(["init storage (global & workspace)", e.timers.ellapsedStorageInit, "[renderer]", void 0]), i.push(["init workspace service", e.timers.ellapsedWorkspaceServiceInit, "[renderer]", void 0]), i.push(["  \u21B3 init user configuration", e.timers.ellapsedUserConfigurationInit, "[renderer]", void 0]), i.push(["  \u21B3 load workspace configuration", e.timers.ellapsedWorkspaceConfigurationLoad, "[renderer]", void 0]), ih && (i.push(["init settings and global state from settings sync service", e.timers.ellapsedRequiredUserDataInit, "[renderer]", void 0]), i.push(["init keybindings, snippets & extensions from settings sync service", e.timers.ellapsedOtherUserDataInit, "[renderer]", void 0])), i.push(["register extensions & spawn extension host", e.timers.ellapsedExtensions, "[renderer]", void 0]), i.push(["restore viewlet", e.timers.ellapsedViewletRestore, "[renderer]", e.viewletId]), i.push(["restore panel", e.timers.ellapsedPanelRestore, "[renderer]", e.panelId]), i.push(["restore & resolve visible editors", e.timers.ellapsedEditorRestore, "[renderer]", `${e.editorRestoreKind}; ${e.editorIds.length}: ${e.editorIds.join(", ")}`]), i.push(["  \u21B3 editor groups ready", e.timers.ellapsedEditorGroupsReady, "[renderer]", void 0]), i.push(["  \u21B3 resolve editors to open", e.timers.ellapsedEditorsResolve, "[renderer]", void 0]), i.push(["  \u21B3 open editors", e.timers.ellapsedEditorsOpen, "[renderer]", void 0]), i.push(["create workbench contributions", e.timers.ellapsedWorkbenchContributions, "[renderer]", `${(n.get(1)?.length ?? 0) + (n.get(1)?.length ?? 0)} blocking startup`]), i.push(["  \u21B3 contributions (Starting phase)", e.timers.ellapsedWorkbenchContributionsStarting, "[renderer]", void 0]), i.push(["  \u21B3 contributions (Ready phase)", e.timers.ellapsedWorkbenchContributionsReady, "[renderer]", void 0]), i.push(["lifecycle: Starting => Ready", e.timers.ellapsedLifecycleStartingToReady, "[renderer]", void 0]), i.push(["lifecycle: Ready => Restored", e.timers.ellapsedLifecycleReadyToRestored, "[renderer]", void 0]), i.push(["desktop open single workspace", e.timers.ellapsedDesktopOpenSingleWorkspace, "[renderer]", void 0]), i.push(["overall workbench load", e.timers.ellapsedWorkbench, "[renderer]", void 0]), i.push(["workbench ready", e.ellapsed, "[main->renderer]", void 0]), i.push(["renderer ready", e.timers.ellapsedRenderer, "[renderer]", void 0]), i.push(["layout ready", e.timers.ellapsedLayoutReady, "[renderer]", "code/didStartRenderer \u2192 code/didLayoutReady"]), i.push(["shared process connection ready", e.timers.ellapsedSharedProcesConnected, "[renderer->sharedprocess]", void 0]), i.push(["mcp process connection ready", e.timers.ellapsedMcpProcessConnected, "[renderer->mcpprocess]", void 0]), i.push(["extensions registered", e.timers.ellapsedExtensionsReady, "[renderer]", void 0]), i.push(["ext host boot (user)", e.timers.ellapsedExtHostBoot, "[exthost]", "code/timeOrigin \u2192 code/extHost/ready"]), i.push(["  \u21B3 bundle load/eval", e.timers.ellapsedExtHostBundleLoad, "[exthost]", "code/timeOrigin \u2192 code/extHost/willConnectToRenderer"]), i.push(["  \u21B3 connect + wait for init", e.timers.ellapsedExtHostWaitForInit, "[exthost]", "code/extHost/willConnectToRenderer \u2192 code/extHost/didWaitForInitData"]), i.push(["  \u21B3 services + API/proxy init", e.timers.ellapsedExtHostInit, "[exthost]", "code/extHost/didWaitForInitData \u2192 code/extHost/ready"]), i.push(["eager extensions activated (user)", e.timers.ellapsedExtHostActivation, "[exthost]", "code/extHost/ready \u2192 code/extHost/didActivateEagerExtensions"]);
    for (const {
      role: r,
      boot: s,
      bundleLoad: o,
      waitForInit: a,
      init: l,
      eagerActivation: c
    } of this._timerService.getExtHostStartupTimingsByRole()) r !== "user" && (i.push([`ext host boot (${r})`, s, "[exthost]", "code/timeOrigin \u2192 code/extHost/ready"]), i.push(["  \u21B3 bundle load/eval", o, "[exthost]", "code/timeOrigin \u2192 code/extHost/willConnectToRenderer"]), i.push(["  \u21B3 connect + wait for init", a, "[exthost]", "code/extHost/willConnectToRenderer \u2192 code/extHost/didWaitForInitData"]), i.push(["  \u21B3 services + API/proxy init", l, "[exthost]", "code/extHost/didWaitForInitData \u2192 code/extHost/ready"]), i.push([`eager extensions activated (${r})`, c, "[exthost]", "code/extHost/ready \u2192 code/extHost/didActivateEagerExtensions"]));
    t.heading(2, "Performance Marks"), t.table(["What", "Duration", "Process", "Info"], i);
  }
  _addExtensionsTable(t) {
    const e = [],
      n = [],
      i = this._extensionService.getExtensionsStatus();
    for (const s in i) {
      const {
        activationTimes: o
      } = i[s];
      o && (o.activationReason.startup ? e.push([s, o.activationReason.startup, o.codeLoadingTime, o.activateCallTime, o.activateResolvedTime, o.activationReason.activationEvent, o.activationReason.extensionId.value]) : n.push([s, o.activationReason.startup, o.codeLoadingTime, o.activateCallTime, o.activateResolvedTime, o.activationReason.activationEvent, o.activationReason.extensionId.value]));
    }
    const r = e.concat(n);
    r.length > 0 && (t.heading(2, "Extension Activation Stats"), t.table(["Extension", "Eager", "Load Code", "Call Activate", "Finish Activate", "Event", "By"], r));
  }
  _addPerfMarksTable(t, e, n) {
    if (!n) return;
    const i = [];
    let r = -1,
      s = 0;
    for (const {
      name: o,
      startTime: a
    } of n) {
      const l = r !== -1 ? a - r : 0;
      s += l, i.push([o, Math.round(a), Math.round(l), Math.round(s)]), r = a;
    }
    t && e.heading(2, t), e.table(["Name", "Timestamp", "Delta", "Total"], i);
  }
  _addWorkbenchContributionsPerfMarksTable(t) {
    t.heading(2, "Workbench Contributions Blocking Restore");
    const e = Ui.as(gf.Workbench).timings;
    t.li(`Total (LifecyclePhase.Starting): ${e.get(1)?.length} (${e.get(1)?.reduce((i, r) => i + r[1], 0)}ms)`), t.li(`Total (LifecyclePhase.Ready): ${e.get(2)?.length} (${e.get(2)?.reduce((i, r) => i + r[1], 0)}ms)`), t.blank();
    const n = this._timerService.getPerformanceMarks().find(i => i[0] === "renderer")?.[1].filter(i => i.name.startsWith("code/willCreateWorkbenchContribution/1") || i.name.startsWith("code/didCreateWorkbenchContribution/1") || i.name.startsWith("code/willCreateWorkbenchContribution/2") || i.name.startsWith("code/didCreateWorkbenchContribution/2"));
    this._addPerfMarksTable(void 0, t, n);
  }
  _addRawPerfMarks(t) {
    for (const [e, n] of this._timerService.getPerformanceMarks()) {
      t.heading(2, `Raw Perf Marks: ${e}`), t.value += "```\n", t.value += `Name	Timestamp	Delta	Total
`;
      let i = -1,
        r = 0;
      for (const {
        name: s,
        startTime: o
      } of n) {
        const a = i !== -1 ? o - i : 0;
        r += a, t.value += `${s}	${o}	${a}	${r}
`, i = o;
      }
      t.value += "```\n";
    }
  }
  _addResourceTimingStats(t) {
    const e = performance.getEntriesByType("resource").map(n => [n.name, n.duration]);
    e.length && (t.heading(2, "Resource Timing Stats"), t.table(["Name", "Duration"], e));
  }
};
NVc = Ae([F(0, ld), F(1, Dh), F(2, Xu), F(3, Cp), F(4, IVe), F(5, nd), F(6, _c), F(7, Fh), F(8, uy)], NVc);
var KhI = class {
  constructor() {
    this.value = "";
  }
  heading(t, e) {
    return this.value += `${"#".repeat(t)} ${e}

`, this;
  }
  blank() {
    return this.value += `
`, this;
  }
  li(t) {
    return this.value += `* ${t}
`, this;
  }
  table(t, e) {
    this.value += this.toMarkdownTable(t, e);
  }
  toMarkdownTable(t, e) {
    let n = "";
    const i = [];
    return t.forEach((r, s) => {
      i[s] = r.length;
    }), e.forEach(r => {
      r.forEach((s, o) => {
        typeof s > "u" && (s = r[o] = "-");
        const a = s.toString().length;
        i[o] = Math.max(a, i[o]);
      });
    }), t.forEach((r, s) => {
      n += `| ${r + " ".repeat(i[s] - r.toString().length)} `;
    }), n += `|
`, t.forEach((r, s) => {
      n += `| ${"-".repeat(i[s])} `;
    }), n += `|
`, e.forEach(r => {
      r.forEach((s, o) => {
        typeof s < "u" && (n += `| ${s + " ".repeat(i[o] - s.toString().length)} `);
      }), n += `|
`;
    }), n;
  }
};
$o(), E(), Xn(), qt(), bi(), cP(), Ve(), US(), E();
var YhI = class {
    constructor(t, e) {
      this.key = t, this.data = e, this.incoming = new Map(), this.outgoing = new Map();
    }
  },
  eMb = class {
    constructor(t) {
      this._hashFn = t, this._nodes = new Map();
    }
    roots() {
      const t = [];
      for (const e of this._nodes.values()) e.outgoing.size === 0 && t.push(e);
      return t;
    }
    insertEdge(t, e) {
      const n = this.lookupOrInsertNode(t),
        i = this.lookupOrInsertNode(e);
      n.outgoing.set(i.key, i), i.incoming.set(n.key, n);
    }
    removeNode(t) {
      const e = this._hashFn(t);
      this._nodes.delete(e);
      for (const n of this._nodes.values()) n.outgoing.delete(e), n.incoming.delete(e);
    }
    lookupOrInsertNode(t) {
      const e = this._hashFn(t);
      let n = this._nodes.get(e);
      return n || (n = new YhI(e, t), this._nodes.set(e, n)), n;
    }
    lookup(t) {
      return this._nodes.get(this._hashFn(t));
    }
    isEmpty() {
      return this._nodes.size === 0;
    }
    toString() {
      const t = [];
      for (const [e, n] of this._nodes) t.push(`${e}
	(-> incoming)[${[...n.incoming.keys()].join(", ")}]
	(outgoing ->)[${[...n.outgoing.keys()].join(",")}]
`);
      return t.join(`
`);
    }
    findCycleSlow() {
      for (const [t, e] of this._nodes) {
        const n = new Set([t]),
          i = this._findCycle(e, n);
        if (i) return i;
      }
    }
    _findCycle(t, e) {
      for (const [n, i] of t.outgoing) {
        if (e.has(n)) return [...e, n].join(" -> ");
        e.add(n);
        const r = this._findCycle(i, e);
        if (r) return r;
        e.delete(n);
      }
    }
  };
kt(), IW(), v8();
var XhI = class {
    constructor(t) {
      this._lazy = new A1(t);
    }
    get value() {
      return this._lazy.value;
    }
    get isInitialized() {
      return this._lazy.hasValue;
    }
    dispose() {}
  },
  QhI = !1,
  tMb = class extends Error {
    constructor(t, e) {
      super("cyclic dependency between services"), this.message = `REASON: ${e}
` + (t.findCycleSlow() ?? `UNABLE to detect cycle, dumping graph: 
${t.toString()}`);
    }
  },
  LVc = class A_u {
    constructor(e = new EW(), n = !1, i, r = QhI, s = !1, o) {
      this._services = e, this._strict = n, this._parent = i, this._enableTracing = r, this._enableLazyInstantiation = s, this._label = o, this._isDisposed = !1, this._servicesToMaybeDispose = new Set(), this._children = new Set(), this._activeInstantiations = new Set(), this._services.set(_n, this), this._globalGraph = r ? i?._globalGraph ?? new eMb(a => a) : void 0;
    }
    dispose() {
      if (!this._isDisposed) {
        this._isDisposed = !0, this._disposedAt = new Error("InstantiationService disposed here");
        for (const e of [...this._children]) try {
          e.dispose();
        } catch (n) {
          Sr(n);
        }
        this._children.clear();
        for (const e of this._servicesToMaybeDispose) if (Cke(e)) try {
          e.dispose();
        } catch (n) {
          Sr(n);
        }
        this._servicesToMaybeDispose.clear();
      }
    }
    _throwIfDisposed() {
      if (this._isDisposed) {
        const e = this._findLabel();
        let n = e ? `InstantiationService has been disposed (${e})` : "InstantiationService has been disposed";
        throw this._disposedAt?.stack && (n += `
--- disposed at: ---
${this._disposedAt.stack}
---`), new Error(n);
      }
    }
    _findLabel() {
      return this._label ?? this._parent?._findLabel();
    }
    createChild(e, n) {
      this._throwIfDisposed();
      const i = this,
        r = new class extends A_u {
          dispose() {
            i._children.delete(r), super.dispose();
          }
        }(e, this._strict, this, this._enableTracing, this._enableLazyInstantiation);
      return this._children.add(r), n?.add(r), r;
    }
    invokeFunction(e, ...n) {
      this._throwIfDisposed();
      const i = gYi.traceInvocation(this._enableTracing, e);
      let r = !1;
      try {
        return e({
          get: o => {
            if (r) throw EPo("service accessor is only valid during the invocation of its target method");
            const a = this._getOrCreateServiceInstance(o, i);
            if (!a) throw new Error(`[invokeFunction] unknown service '${o}'`);
            return a;
          }
        }, ...n);
      } finally {
        r = !0, i.stop();
      }
    }
    createInstance(e, ...n) {
      this._throwIfDisposed();
      let i, r;
      return e instanceof qp ? (i = gYi.traceCreation(this._enableTracing, e.ctor), r = this._createInstance(e.ctor, e.staticArguments.concat(n), i)) : (i = gYi.traceCreation(this._enableTracing, e), r = this._createInstance(e, n, i)), i.stop(), r;
    }
    _createInstance(e, n = [], i) {
      const r = vAe.getServiceDependencies(e).sort((a, l) => a.index - l.index),
        s = [];
      for (const a of r) {
        const l = this._getOrCreateServiceInstance(a.id, i);
        l || this._throwIfStrict(`[createInstance] ${e.name} depends on UNKNOWN service ${a.id}.`, !1), s.push(l);
      }
      const o = r.length > 0 ? r[0].index : n.length;
      if (n.length !== o) {
        console.trace(`[createInstance] First service dependency of ${e.name} at position ${o + 1} conflicts with ${n.length} static arguments`);
        const a = o - n.length;
        a > 0 ? n = n.concat(new Array(a)) : n = n.slice(0, o);
      }
      return Reflect.construct(e, n.concat(s));
    }
    _setCreatedServiceInstance(e, n) {
      if (this._services.get(e) instanceof qp) this._services.set(e, n);else if (this._parent) this._parent._setCreatedServiceInstance(e, n);else throw new Error("illegalState - setting UNKNOWN service instance");
    }
    _getServiceInstanceOrDescriptor(e) {
      const n = this._services.get(e);
      return !n && this._parent ? this._parent._getServiceInstanceOrDescriptor(e) : n;
    }
    _getOrCreateServiceInstance(e, n) {
      this._globalGraph && this._globalGraphImplicitDependency && this._globalGraph.insertEdge(this._globalGraphImplicitDependency, String(e));
      const i = this._getServiceInstanceOrDescriptor(e);
      return i instanceof qp ? this._safeCreateAndCacheServiceInstance(e, i, n.branch(e, !0)) : (n.branch(e, !1), i);
    }
    _safeCreateAndCacheServiceInstance(e, n, i) {
      if (this._activeInstantiations.has(e)) throw new Error(`illegal state - RECURSIVELY instantiating service '${e}'`);
      this._activeInstantiations.add(e);
      try {
        return this._createAndCacheServiceInstance(e, n, i);
      } finally {
        this._activeInstantiations.delete(e);
      }
    }
    _createAndCacheServiceInstance(e, n, i) {
      const r = new eMb(l => l.id.toString());
      let s = 0;
      const o = [{
          id: e,
          desc: n,
          _trace: i
        }],
        a = new Set();
      for (; o.length;) {
        const l = o.pop();
        if (!a.has(String(l.id))) {
          if (a.add(String(l.id)), r.lookupOrInsertNode(l), s++ > 1e4) throw new tMb(r, "cycle count more than 1000");
          for (const c of vAe.getServiceDependencies(l.desc.ctor)) {
            const u = this._getServiceInstanceOrDescriptor(c.id);
            if (u || this._throwIfStrict(`[createInstance] ${e} depends on ${c.id} which is NOT registered.`, !0), this._globalGraph?.insertEdge(String(l.id), String(c.id)), u instanceof qp) {
              const d = {
                id: c.id,
                desc: u,
                _trace: l._trace.branch(c.id, !0)
              };
              r.insertEdge(l, d), o.push(d);
            }
          }
        }
      }
      for (;;) {
        const l = r.roots();
        if (l.length === 0) {
          if (!r.isEmpty()) throw new tMb(r, "no more roots but still nodes in the graph");
          break;
        }
        for (const {
          data: c
        } of l) {
          if (this._getServiceInstanceOrDescriptor(c.id) instanceof qp) {
            const d = this._createServiceInstanceWithOwner(c.id, c.desc.ctor, c.desc.staticArguments, c.desc.supportsDelayedInstantiation, c.desc.supportsLazyInstantiation, c._trace);
            this._setCreatedServiceInstance(c.id, d);
          }
          r.removeNode(c);
        }
      }
      return this._getServiceInstanceOrDescriptor(e);
    }
    _createServiceInstanceWithOwner(e, n, i = [], r, s, o) {
      if (this._services.get(e) instanceof qp) return this._createServiceInstance(e, n, i, r, s, o, this._servicesToMaybeDispose);
      if (this._parent) return this._parent._createServiceInstanceWithOwner(e, n, i, r, s, o);
      throw new Error(`illegalState - creating UNKNOWN service instance ${n.name}`);
    }
    _createServiceInstance(e, n, i = [], r, s, o, a) {
      if (r) {
        const l = new A_u(void 0, this._strict, this, this._enableTracing, this._enableLazyInstantiation);
        l._globalGraphImplicitDependency = String(e);
        const c = new Map(),
          u = s && this._enableLazyInstantiation,
          d = () => {
            if (this._isDisposed) {
              c.clear();
              return;
            }
            const p = l._createInstance(n, i, o);
            if (this._isDisposed) {
              if (Cke(p)) try {
                p.dispose();
              } catch (f) {
                Sr(f);
              }
              c.clear();
              return;
            }
            for (const [f, g] of c) {
              const _ = p[f];
              if (typeof _ == "function") for (const b of g) b.disposable = _.apply(p, b.listener);
            }
            return c.clear(), a.add(p), p;
          },
          h = u ? new XhI(d) : new Mei(d);
        return a.add(h), new Proxy(Object.create(null), {
          get(p, f) {
            if (!h.isInitialized && typeof f == "string" && (f.startsWith("onDid") || f.startsWith("onWill"))) {
              let b = c.get(f);
              return b || (b = new WN(), c.set(f, b)), (S, k, w) => {
                if (h.isInitialized) {
                  const T = h.value;
                  return T ? T[f](S, k, w) : sn.None(S, k, w);
                } else {
                  const T = {
                      listener: [S, k, w],
                      disposable: void 0
                    },
                    I = b.push(T);
                  return On(() => {
                    I(), T.disposable?.dispose();
                  });
                }
              };
            }
            if (f in p) return p[f];
            const g = h.value;
            if (!g) return;
            let _ = g[f];
            return typeof _ != "function" || (_ = _.bind(g), p[f] = _), _;
          },
          set(p, f, g) {
            const _ = h.value;
            return _ && (_[f] = g), !0;
          },
          getPrototypeOf(p) {
            return n.prototype;
          }
        });
      } else {
        const l = this._createInstance(n, i, o);
        return a.add(l), l;
      }
    }
    _throwIfStrict(e, n) {
      if (n && console.warn(e), this._strict) throw new Error(e);
    }
  },
  fYi = class Rft {
    constructor(e, n) {
      this.type = e, this.name = n, this._start = Date.now(), this._dep = [];
    }
    static traceInvocation(e, n) {
      return e ? new Rft(2, n.name || new Error().stack.split(`
`).slice(3, 4).join(`
`)) : Rft._None;
    }
    static traceCreation(e, n) {
      return e ? new Rft(1, n.name) : Rft._None;
    }
    branch(e, n) {
      const i = new Rft(3, e.toString());
      return this._dep.push([e, n, i]), i;
    }
    stop() {
      const e = Date.now() - this._start;
      Rft._totals += e;
      let n = !1;
      function i(s, o) {
        const a = [],
          l = new Array(s + 1).join("	");
        for (const [c, u, d] of o._dep) if (u && d) {
          n = !0, a.push(`${l}CREATES -> ${c}`);
          const h = i(s + 1, d);
          h && a.push(h);
        } else a.push(`${l}uses -> ${c}`);
        return a.join(`
`);
      }
      const r = [`${this.type === 1 ? "CREATE" : "CALL"} ${this.name}`, `${i(1, this)}`, `DONE, took ${e.toFixed(2)}ms (grand total ${Rft._totals.toFixed(2)}ms)`];
      (e > 2 || n) && Rft.all.add(r.join(`
`));
    }
  };
fYi.all = new Set(), fYi._None = new class extends fYi {
  constructor() {
    super(0, null);
  }
  stop() {}
  branch() {
    return this;
  }
}(), fYi._totals = 0;
var gYi = fYi;
qt(), E(), SQo(), Xn(), qt(), Ve(), rp(), $o(), bs();
var nMb = "editor_input_latency_metrics_config",
  OVc = class extends at {
    constructor(t, e, n) {
      super(), this._editorService = t, this._metricsService = e, this._experimentService = n, this._listener = this._register(new ei()), this._sampledForSession = !1, this._scheduler = this._register(new Wu(() => {
        this._logSamples(), this._setupListener();
      }, 6e4)), this._register(this._experimentService.onDidChangeGates(i => {
        (!i.changedConfigs || i.changedConfigs.has(nMb)) && this._syncSampling();
      })), this._syncSampling();
    }
    _setupListener() {
      const t = this._getConfig();
      if (!this._isSampled(t)) {
        this._listener.clear(), this._scheduler.cancel(), T6e.getAndClearMeasurements();
        return;
      }
      this._listener.value = sn.once(this._editorService.onDidActiveEditorChange)(() => this._scheduler.schedule(t.window_duration_ms));
    }
    _syncSampling() {
      this._listener.clear(), this._scheduler.cancel(), this._setupListener();
    }
    _getConfig() {
      return this._experimentService.getDynamicConfig(nMb, {
        disableExposureLog: !0
      });
    }
    _isSampled(t) {
      return !t.enabled || t.sample_rate <= 0 ? (this._lastSampleRate = void 0, this._sampledForSession = !1, !1) : (this._lastSampleRate !== t.sample_rate && (this._lastSampleRate = t.sample_rate, this._sampledForSession = t.sample_rate >= 1 || Math.random() < t.sample_rate), this._sampledForSession);
    }
    _logSamples() {
      const t = this._getConfig();
      if (!this._isSampled(t)) {
        T6e.getAndClearMeasurements();
        return;
      }
      const e = T6e.getAndClearMeasurements();
      e && (this._emitPhase("keydown", e.keydown), this._emitPhase("input", e.input), this._emitPhase("render", e.render), this._emitTotal(e.total), this._metricsService.distribution({
        stat: "editor.input_latency.sample_count",
        value: e.sampleCount
      }));
    }
    _emitPhase(t, e) {
      for (const n of ["average", "min", "max"]) this._metricsService.distribution({
        stat: "editor.input_latency.phase_ms",
        value: e[n],
        tags: {
          phase: t,
          statistic: n
        }
      });
    }
    _emitTotal(t) {
      for (const e of ["average", "min", "max"]) this._metricsService.distribution({
        stat: "editor.input_latency.total_ms",
        value: t[e],
        tags: {
          statistic: e
        }
      });
    }
  };
OVc = Ae([F(0, mr), F(1, Mh), F(2, Pr)], OVc), Ve(), er(), wu(), Wde(), bs(), ao(), E(), Ve();
var $Xs;
function ZhI() {
  return $Xs;
}