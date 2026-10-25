var Z1r = "editor.action.toggleWordWrap",
  FYS = class extends Ka {
    constructor() {
      super({
        id: Z1r,
        label: De(5014, "View: Toggle Word Wrap"),
        precondition: void 0,
        kbOpts: {
          kbExpr: null,
          primary: Me.Alt | ve.KeyZ,
          weight: 100
        }
      });
    }
    run(e, t) {
      const n = e.get(ic),
        i = e.get(wt);
      if (!Enn(n, t)) return;
      const r = t.getModel(),
        s = Tnn(r, n);
      let o;
      s ? o = null : o = {
        wordWrapOverride: t.getOption(152).wrappingColumn === -1 ? "on" : "off"
      }, aFe(r, o, n);
      const a = i.invokeFunction(c1b, t);
      if (a) {
        const c = a.getOriginalEditor(),
          l = a.getModifiedEditor(),
          u = c === t ? l : c;
        Enn(n, u) && (aFe(u.getModel(), o, n), a.updateOptions({}));
      }
    }
  },
  QKn = class extends Ee {
    constructor(e, t, n) {
      super(), this._editor = e, this._contextKeyService = t, this._codeEditorService = n;
      const r = this._editor.getOptions().get(152),
        s = this._contextKeyService.createKey(Wya, r.isWordWrapMinified),
        o = this._contextKeyService.createKey(Gya, r.isDominatedByLongLines);
      let a = !1;
      this._register(e.onDidChangeConfiguration(l => {
        if (!l.hasChanged(152)) return;
        const h = this._editor.getOptions().get(152);
        s.set(h.isWordWrapMinified), o.set(h.isDominatedByLongLines), a || c();
      })), this._register(e.onDidChangeModel(l => {
        c();
      })), this._register(n.onDidChangeTransientModelProperty(l => {
        l === this._editor.getModel() && c();
      }));
      const c = () => {
        const l = this._editor.getModel();
        if (!l) return;
        const u = Tnn(l, this._codeEditorService),
          h = u ? u.wordWrapOverride : "inherit";
        if ((this._editor.getRawOptions().wordWrapOverride2 ?? "inherit") !== h && Enn(this._codeEditorService, this._editor)) try {
          a = !0, this._applyWordWrapState(u);
        } finally {
          a = !1;
        }
      };
    }
    _applyWordWrapState(e) {
      const t = e ? e.wordWrapOverride : "inherit";
      this._editor.updateOptions({
        wordWrapOverride2: t
      });
    }
  };
QKn.ID = "editor.contrib.toggleWordWrapController", QKn = re([C(1, Tn), C(2, ic)], QKn);
var JKn = class extends Ee {
  constructor(e, t) {
    super(), this._diffEditor = e, this._codeEditorService = t, this._register(this._diffEditor.onDidChangeModel(() => {
      this._ensureSyncedWordWrapToggle();
    }));
  }
  _ensureSyncedWordWrapToggle() {
    const e = this._diffEditor.getOriginalEditor(),
      t = this._diffEditor.getModifiedEditor();
    if (!e.hasModel() || !t.hasModel()) return;
    const n = Tnn(e.getModel(), this._codeEditorService),
      i = Tnn(t.getModel(), this._codeEditorService);
    n && !i && Enn(this._codeEditorService, e) && (aFe(t.getModel(), n, this._codeEditorService), this._diffEditor.updateOptions({})), !n && i && Enn(this._codeEditorService, t) && (aFe(e.getModel(), i, this._codeEditorService), this._diffEditor.updateOptions({}));
  }
};
JKn.ID = "diffeditor.contrib.toggleWordWrapController", JKn = re([C(1, ic)], JKn);
function Enn(e, t) {
  if (!t || t.isSimpleWidget || !t.getModel()) return !1;
  if (t.getOption(63)) {
    for (const i of e.listDiffEditors()) if (i.getOriginalEditor() === t && !i.renderSideBySide) return !1;
  }
  return !0;
}
var eYn = class extends Ee {
  constructor(e, t, n) {
    super(), this._editorService = e, this._codeEditorService = t, this._contextService = n, this._register(It.runAndSubscribe(TU, ({
      window: i,
      disposables: r
    }) => {
      r.add(Yt(i, "focus", () => this._update(), !0)), r.add(Yt(i, "blur", () => this._update(), !0));
    }, {
      window: rn,
      disposables: this._store
    })), this._register(this._editorService.onDidActiveEditorChange(() => this._update())), this._canToggleWordWrap = J0m.bindTo(this._contextService), this._editorWordWrap = e1m.bindTo(this._contextService), this._activeEditor = null, this._activeEditorListener = new We(), this._update();
  }
  _update() {
    const e = this._codeEditorService.getFocusedCodeEditor() || this._codeEditorService.getActiveCodeEditor();
    this._activeEditor !== e && (this._activeEditorListener.clear(), this._activeEditor = e, e && (this._activeEditorListener.add(e.onDidChangeModel(() => this._updateFromCodeEditor())), this._activeEditorListener.add(e.onDidChangeConfiguration(t => {
      t.hasChanged(152) && this._updateFromCodeEditor();
    })), this._updateFromCodeEditor()));
  }
  _updateFromCodeEditor() {
    if (Enn(this._codeEditorService, this._activeEditor)) {
      const e = this._activeEditor.getOption(152);
      this._setValues(!0, e.wrappingColumn !== -1);
    } else return this._setValues(!1, !1);
  }
  _setValues(e, t) {
    this._canToggleWordWrap.set(e), this._editorWordWrap.set(t);
  }
};
eYn.ID = "workbench.contrib.editorWordWrapContextKeyTracker", eYn = re([C(0, hn), C(1, ic), C(2, Tn)], eYn), ls(eYn.ID, eYn, ds.AfterRestored), vp(QKn.ID, QKn, 0), J$c(JKn.ID, JKn), vo(FYS), Fn.appendMenuItem(Le.EditorTitle, {
  command: {
    id: Z1r,
    title: k(5011, null),
    icon: Oe.wordWrap
  },
  group: "navigation",
  order: 1,
  when: he.and(he.has(Gya), he.has(Wya))
}), Fn.appendMenuItem(Le.EditorTitle, {
  command: {
    id: Z1r,
    title: k(5012, null),
    icon: Oe.wordWrap
  },
  group: "navigation",
  order: 1,
  when: he.and(mn.inDiffEditor.negate(), he.has(Gya), he.not(Wya))
}), Fn.appendMenuItem(Le.MenubarViewMenu, {
  command: {
    id: Z1r,
    title: k(5013, null),
    toggled: e1m,
    precondition: J0m
  },
  when: he.notEquals(nI.key, !0),
  order: 1,
  group: "6_editor"
}), Xa(), Dg(), $i(), Wi(), xu(), qn(), aE(), rg(), L_(), pr(), ms(), ipe(), Mp();
var NGe = class {
  constructor(e, t) {
    this._instaService = e, this._inputUri = Ae.from({
      scheme: "perf",
      path: "Startup Performance"
    }), this._registration = t.registerTextModelContentProvider("perf", e.createInstance(jya));
  }
  static get() {
    return dEt(NGe.ID);
  }
  dispose() {
    this._registration.dispose();
  }
  getInputUri() {
    return this._inputUri;
  }
  getEditorInput() {
    return this._instaService.createInstance(MRt);
  }
};
NGe.ID = "workbench.contrib.perfview", NGe = re([C(0, wt), C(1, wc)], NGe);
var MRt = class extends Oye {
  get typeId() {
    return MRt.Id;
  }
  constructor(e, t, n, i, r, s, o, a) {
    super(NGe.get().getInputUri(), k(8483, null), void 0, void 0, void 0, e, t, n, i, r, s, o, a);
  }
};
MRt.Id = "PerfviewInput", MRt = re([C(0, wc), C(1, tm), C(2, hn), C(3, Mi), C(4, pc), C(5, Zw), C(6, Fv), C(7, iae)], MRt);
var jya = class {
  constructor(e, t, n, i, r, s, o, a, c) {
    this._modelService = e, this._languageService = t, this._editorService = n, this._lifecycleService = i, this._timerService = r, this._extensionService = s, this._productService = o, this._remoteAgentService = a, this._terminalService = c, this._modelDisposables = new We();
  }
  provideTextContent(e) {
    if (!this._model || this._model.isDisposed()) {
      this._modelDisposables.clear();
      const t = this._languageService.createById("markdown");
      this._model = this._modelService.getModel(e) || this._modelService.createModel("Loading...", t, e), this._modelDisposables.add(t.onDidChange(n => {
        this._model?.setLanguage(n);
      })), this._modelDisposables.add(this._extensionService.onDidChangeExtensionsStatus(this._updateModel, this)), aFe(this._model, {
        wordWrapOverride: "off"
      }, this._editorService);
    }
    return this._updateModel(), Promise.resolve(this._model);
  }
  _updateModel() {
    Promise.all([this._timerService.whenReady(), this._lifecycleService.when(4), this._extensionService.whenInstalledExtensionsRegistered(), Fl && !this._remoteAgentService.getConnection()?.remoteAuthority ? Promise.resolve() : this._terminalService.whenConnected]).then(() => {
      if (this._model && !this._model.isDisposed()) {
        this._timerService.refreshExtHostActivationTimers();
        const e = new BYS();
        this._addSummary(e), e.blank(), this._addSummaryTable(e), e.blank(), this._addExtensionsTable(e), e.blank(), this._addPerfMarksTable("Terminal Stats", e, this._timerService.getPerformanceMarks().find(t => t[0] === "renderer")?.[1].filter(t => t.name.startsWith("code/terminal/"))), e.blank(), this._addWorkbenchContributionsPerfMarksTable(e), e.blank(), this._addRawPerfMarks(e), e.blank(), this._addResourceTimingStats(e), this._model.setValue(e.value);
      }
    });
  }
  _addSummary(e) {
    const t = this._timerService.startupMetrics;
    e.heading(2, "System Info"), e.li(`${this._productService.nameShort}: ${this._productService.version} (${this._productService.commit || "0000000"})`), e.li(`OS: ${t.platform}(${t.release})`), t.cpus && e.li(`CPUs: ${t.cpus.model}(${t.cpus.count} x ${t.cpus.speed})`), typeof t.totalmem == "number" && typeof t.freemem == "number" && e.li(`Memory(System): ${(t.totalmem / zT.GB).toFixed(2)} GB(${(t.freemem / zT.GB).toFixed(2)}GB free)`), t.meminfo && e.li(`Memory(Process): ${(t.meminfo.workingSetSize / zT.KB).toFixed(2)} MB working set(${(t.meminfo.privateBytes / zT.KB).toFixed(2)}MB private, ${(t.meminfo.sharedBytes / zT.KB).toFixed(2)}MB shared)`), e.li(`VM(likelihood): ${t.isVMLikelyhood}%`), e.li(`Initial Startup: ${t.initialStartup}`), e.li(`Has ${t.windowCount - 1} other windows`), e.li(`Screen Reader Active: ${t.hasAccessibilitySupport}`), e.li(`Empty Workspace: ${t.emptyWorkbench}`);
  }
  _addSummaryTable(e) {
    const t = this._timerService.startupMetrics,
      n = yn.as(Mu.Workbench).timings,
      i = [];
    i.push(["start => app.isReady", t.timers.ellapsedAppReady, "[main]", `initial startup: ${t.initialStartup}`]), i.push(["nls:start => nls:end", t.timers.ellapsedNlsGeneration, "[main]", `initial startup: ${t.initialStartup}`]), i.push(["import(main.js)", t.timers.ellapsedLoadMainBundle, "[main]", `initial startup: ${t.initialStartup}`]), i.push(["run main.js", t.timers.ellapsedRunMainBundle, "[main]", `initial startup: ${t.initialStartup}`]), i.push(["start crash reporter", t.timers.ellapsedCrashReporter, "[main]", `initial startup: ${t.initialStartup}`]), i.push(["serve main IPC handle", t.timers.ellapsedMainServer, "[main]", `initial startup: ${t.initialStartup}`]), i.push(["create window", t.timers.ellapsedWindowCreate, "[main]", `initial startup: ${t.initialStartup}, ${t.initialStartup ? `state: ${t.timers.ellapsedWindowRestoreState}ms, widget: ${t.timers.ellapsedBrowserWindowCreate}ms, show: ${t.timers.ellapsedWindowMaximize}ms` : ""}`]), i.push(["app.isReady => window.loadUrl()", t.timers.ellapsedWindowLoad, "[main]", `initial startup: ${t.initialStartup}`]), i.push(["window.loadUrl() => begin to import(workbench.desktop.main.js)", t.timers.ellapsedWindowLoadToRequire, "[main->renderer]", Lrh(t.windowKind)]), i.push(["import(workbench.desktop.main.js)", t.timers.ellapsedRequire, "[renderer]", `cached data: ${t.didUseCachedData ? "YES" : "NO"}`]), i.push(["wait for window config", t.timers.ellapsedWaitForWindowConfig, "[renderer]", void 0]), i.push(["renderer service bootstrap (pre-workbench)", t.timers.ellapsedPreWorkbenchServices, "[renderer]", "umbrella over storage/workspace/shared/mcp init"]), i.push(["init storage (global & workspace)", t.timers.ellapsedStorageInit, "[renderer]", void 0]), i.push(["init workspace service", t.timers.ellapsedWorkspaceServiceInit, "[renderer]", void 0]), i.push(["  \u21B3 init user configuration", t.timers.ellapsedUserConfigurationInit, "[renderer]", void 0]), i.push(["  \u21B3 load workspace configuration", t.timers.ellapsedWorkspaceConfigurationLoad, "[renderer]", void 0]), Fl && (i.push(["init settings and global state from settings sync service", t.timers.ellapsedRequiredUserDataInit, "[renderer]", void 0]), i.push(["init keybindings, snippets & extensions from settings sync service", t.timers.ellapsedOtherUserDataInit, "[renderer]", void 0])), i.push(["register extensions & spawn extension host", t.timers.ellapsedExtensions, "[renderer]", void 0]), i.push(["restore viewlet", t.timers.ellapsedViewletRestore, "[renderer]", t.viewletId]), i.push(["restore panel", t.timers.ellapsedPanelRestore, "[renderer]", t.panelId]), i.push(["restore & resolve visible editors", t.timers.ellapsedEditorRestore, "[renderer]", `${t.editorRestoreKind}; ${t.editorIds.length}: ${t.editorIds.join(", ")}`]), i.push(["  \u21B3 editor groups ready", t.timers.ellapsedEditorGroupsReady, "[renderer]", void 0]), i.push(["  \u21B3 resolve editors to open", t.timers.ellapsedEditorsResolve, "[renderer]", void 0]), i.push(["  \u21B3 open editors", t.timers.ellapsedEditorsOpen, "[renderer]", void 0]), i.push(["create workbench contributions", t.timers.ellapsedWorkbenchContributions, "[renderer]", `${(n.get(1)?.length ?? 0) + (n.get(1)?.length ?? 0)} blocking startup`]), i.push(["  \u21B3 contributions (Starting phase)", t.timers.ellapsedWorkbenchContributionsStarting, "[renderer]", void 0]), i.push(["  \u21B3 contributions (Ready phase)", t.timers.ellapsedWorkbenchContributionsReady, "[renderer]", void 0]), i.push(["lifecycle: Starting => Ready", t.timers.ellapsedLifecycleStartingToReady, "[renderer]", void 0]), i.push(["lifecycle: Ready => Restored", t.timers.ellapsedLifecycleReadyToRestored, "[renderer]", void 0]), i.push(["desktop open single workspace", t.timers.ellapsedDesktopOpenSingleWorkspace, "[renderer]", void 0]), i.push(["overall workbench load", t.timers.ellapsedWorkbench, "[renderer]", void 0]), i.push(["workbench ready", t.ellapsed, "[main->renderer]", void 0]), i.push(["renderer ready", t.timers.ellapsedRenderer, "[renderer]", void 0]), i.push(["layout ready", t.timers.ellapsedLayoutReady, "[renderer]", "code/didStartRenderer \u2192 code/didLayoutReady"]), i.push(["shared process connection ready", t.timers.ellapsedSharedProcesConnected, "[renderer->sharedprocess]", void 0]), i.push(["mcp process connection ready", t.timers.ellapsedMcpProcessConnected, "[renderer->mcpprocess]", void 0]), i.push(["extensions registered", t.timers.ellapsedExtensionsReady, "[renderer]", void 0]), i.push(["ext host boot (user)", t.timers.ellapsedExtHostBoot, "[exthost]", "code/timeOrigin \u2192 code/extHost/ready"]), i.push(["  \u21B3 bundle load/eval", t.timers.ellapsedExtHostBundleLoad, "[exthost]", "code/timeOrigin \u2192 code/extHost/willConnectToRenderer"]), i.push(["  \u21B3 connect + wait for init", t.timers.ellapsedExtHostWaitForInit, "[exthost]", "code/extHost/willConnectToRenderer \u2192 code/extHost/didWaitForInitData"]), i.push(["  \u21B3 services + API/proxy init", t.timers.ellapsedExtHostInit, "[exthost]", "code/extHost/didWaitForInitData \u2192 code/extHost/ready"]), i.push(["eager extensions activated (user)", t.timers.ellapsedExtHostActivation, "[exthost]", "code/extHost/ready \u2192 code/extHost/didActivateEagerExtensions"]);
    for (const {
      role: r,
      boot: s,
      bundleLoad: o,
      waitForInit: a,
      init: c,
      eagerActivation: l
    } of this._timerService.getExtHostStartupTimingsByRole()) r !== "user" && (i.push([`ext host boot (${r})`, s, "[exthost]", "code/timeOrigin \u2192 code/extHost/ready"]), i.push(["  \u21B3 bundle load/eval", o, "[exthost]", "code/timeOrigin \u2192 code/extHost/willConnectToRenderer"]), i.push(["  \u21B3 connect + wait for init", a, "[exthost]", "code/extHost/willConnectToRenderer \u2192 code/extHost/didWaitForInitData"]), i.push(["  \u21B3 services + API/proxy init", c, "[exthost]", "code/extHost/didWaitForInitData \u2192 code/extHost/ready"]), i.push([`eager extensions activated (${r})`, l, "[exthost]", "code/extHost/ready \u2192 code/extHost/didActivateEagerExtensions"]));
    e.heading(2, "Performance Marks"), e.table(["What", "Duration", "Process", "Info"], i);
  }
  _addExtensionsTable(e) {
    const t = [],
      n = [],
      i = this._extensionService.getExtensionsStatus();
    for (const s in i) {
      const {
        activationTimes: o
      } = i[s];
      o && (o.activationReason.startup ? t.push([s, o.activationReason.startup, o.codeLoadingTime, o.activateCallTime, o.activateResolvedTime, o.activationReason.activationEvent, o.activationReason.extensionId.value]) : n.push([s, o.activationReason.startup, o.codeLoadingTime, o.activateCallTime, o.activateResolvedTime, o.activationReason.activationEvent, o.activationReason.extensionId.value]));
    }
    const r = t.concat(n);
    r.length > 0 && (e.heading(2, "Extension Activation Stats"), e.table(["Extension", "Eager", "Load Code", "Call Activate", "Finish Activate", "Event", "By"], r));
  }
  _addPerfMarksTable(e, t, n) {
    if (!n) return;
    const i = [];
    let r = -1,
      s = 0;
    for (const {
      name: o,
      startTime: a
    } of n) {
      const c = r !== -1 ? a - r : 0;
      s += c, i.push([o, Math.round(a), Math.round(c), Math.round(s)]), r = a;
    }
    e && t.heading(2, e), t.table(["Name", "Timestamp", "Delta", "Total"], i);
  }
  _addWorkbenchContributionsPerfMarksTable(e) {
    e.heading(2, "Workbench Contributions Blocking Restore");
    const t = yn.as(Mu.Workbench).timings;
    e.li(`Total (LifecyclePhase.Starting): ${t.get(1)?.length} (${t.get(1)?.reduce((i, r) => i + r[1], 0)}ms)`), e.li(`Total (LifecyclePhase.Ready): ${t.get(2)?.length} (${t.get(2)?.reduce((i, r) => i + r[1], 0)}ms)`), e.blank();
    const n = this._timerService.getPerformanceMarks().find(i => i[0] === "renderer")?.[1].filter(i => i.name.startsWith("code/willCreateWorkbenchContribution/1") || i.name.startsWith("code/didCreateWorkbenchContribution/1") || i.name.startsWith("code/willCreateWorkbenchContribution/2") || i.name.startsWith("code/didCreateWorkbenchContribution/2"));
    this._addPerfMarksTable(void 0, e, n);
  }
  _addRawPerfMarks(e) {
    for (const [t, n] of this._timerService.getPerformanceMarks()) {
      e.heading(2, `Raw Perf Marks: ${t}`), e.value += "```\n", e.value += `Name	Timestamp	Delta	Total
`;
      let i = -1,
        r = 0;
      for (const {
        name: s,
        startTime: o
      } of n) {
        const a = i !== -1 ? o - i : 0;
        r += a, e.value += `${s}	${o}	${a}	${r}
`, i = o;
      }
      e.value += "```\n";
    }
  }
  _addResourceTimingStats(e) {
    const t = performance.getEntriesByType("resource").map(n => [n.name, n.duration]);
    t.length && (e.heading(2, "Resource Timing Stats"), e.table(["Name", "Duration"], t));
  }
};
jya = re([C(0, yc), C(1, gc), C(2, ic), C(3, Ed), C(4, k2e), C(5, Ua), C(6, Ko), C(7, Jd), C(8, Af)], jya);
var BYS = class {
  constructor() {
    this.value = "";
  }
  heading(e, t) {
    return this.value += `${"#".repeat(e)} ${t}

`, this;
  }
  blank() {
    return this.value += `
`, this;
  }
  li(e) {
    return this.value += `* ${e}
`, this;
  }
  table(e, t) {
    this.value += this.toMarkdownTable(e, t);
  }
  toMarkdownTable(e, t) {
    let n = "";
    const i = [];
    return e.forEach((r, s) => {
      i[s] = r.length;
    }), t.forEach(r => {
      r.forEach((s, o) => {
        typeof s > "u" && (s = r[o] = "-");
        const a = s.toString().length;
        i[o] = Math.max(a, i[o]);
      });
    }), e.forEach((r, s) => {
      n += `| ${r + " ".repeat(i[s] - r.toString().length)} `;
    }), n += `|
`, e.forEach((r, s) => {
      n += `| ${"-".repeat(i[s])} `;
    }), n += `|
`, t.forEach(r => {
      r.forEach((s, o) => {
        typeof s < "u" && (n += `| ${s + " ".repeat(i[o] - s.toString().length)} `);
      }), n += `|
`;
    }), n;
  }
};
$i(), I(), gn(), Ct(), ii(), zC(), we(), wm(), I();
var UYS = class {
    constructor(e, t) {
      this.key = e, this.data = t, this.incoming = new Map(), this.outgoing = new Map();
    }
  },
  t1m = class {
    constructor(e) {
      this._hashFn = e, this._nodes = new Map();
    }
    roots() {
      const e = [];
      for (const t of this._nodes.values()) t.outgoing.size === 0 && e.push(t);
      return e;
    }
    insertEdge(e, t) {
      const n = this.lookupOrInsertNode(e),
        i = this.lookupOrInsertNode(t);
      n.outgoing.set(i.key, i), i.incoming.set(n.key, n);
    }
    removeNode(e) {
      const t = this._hashFn(e);
      this._nodes.delete(t);
      for (const n of this._nodes.values()) n.outgoing.delete(t), n.incoming.delete(t);
    }
    lookupOrInsertNode(e) {
      const t = this._hashFn(e);
      let n = this._nodes.get(t);
      return n || (n = new UYS(t, e), this._nodes.set(t, n)), n;
    }
    lookup(e) {
      return this._nodes.get(this._hashFn(e));
    }
    isEmpty() {
      return this._nodes.size === 0;
    }
    toString() {
      const e = [];
      for (const [t, n] of this._nodes) e.push(`${t}
	(-> incoming)[${[...n.incoming.keys()].join(", ")}]
	(outgoing ->)[${[...n.outgoing.keys()].join(",")}]
`);
      return e.join(`
`);
    }
    findCycleSlow() {
      for (const [e, t] of this._nodes) {
        const n = new Set([e]),
          i = this._findCycle(t, n);
        if (i) return i;
      }
    }
    _findCycle(e, t) {
      for (const [n, i] of e.outgoing) {
        if (t.has(n)) return [...t, n].join(" -> ");
        t.add(n);
        const r = this._findCycle(i, t);
        if (r) return r;
        t.delete(n);
      }
    }
  };
nt(), XC(), l2();
var $YS = class {
    constructor(e) {
      this._lazy = new zf(e);
    }
    get value() {
      return this._lazy.value;
    }
    get isInitialized() {
      return this._lazy.hasValue;
    }
    dispose() {}
  },
  HYS = !1,
  n1m = class extends Error {
    constructor(e, t) {
      super("cyclic dependency between services"), this.message = `REASON: ${t}
` + (e.findCycleSlow() ?? `UNABLE to detect cycle, dumping graph: 
${e.toString()}`);
    }
  },
  i1m = class j8a {
    constructor(t = new wy(), n = !1, i, r = HYS, s = !1, o) {
      this._services = t, this._strict = n, this._parent = i, this._enableTracing = r, this._enableLazyInstantiation = s, this._label = o, this._isDisposed = !1, this._servicesToMaybeDispose = new Set(), this._children = new Set(), this._activeInstantiations = new Set(), this._services.set(wt, this), this._globalGraph = r ? i?._globalGraph ?? new t1m(a => a) : void 0;
    }
    dispose() {
      if (!this._isDisposed) {
        this._isDisposed = !0, this._disposedAt = new Error("InstantiationService disposed here");
        for (const t of [...this._children]) try {
          t.dispose();
        } catch (n) {
          Vr(n);
        }
        this._children.clear();
        for (const t of this._servicesToMaybeDispose) if (o$(t)) try {
          t.dispose();
        } catch (n) {
          Vr(n);
        }
        this._servicesToMaybeDispose.clear();
      }
    }
    _throwIfDisposed() {
      if (this._isDisposed) {
        const t = this._findLabel();
        let n = t ? `InstantiationService has been disposed (${t})` : "InstantiationService has been disposed";
        throw this._disposedAt?.stack && (n += `
--- disposed at: ---
${this._disposedAt.stack}
---`), new Error(n);
      }
    }
    _findLabel() {
      return this._label ?? this._parent?._findLabel();
    }
    createChild(t, n) {
      this._throwIfDisposed();
      const i = this,
        r = new class extends j8a {
          dispose() {
            i._children.delete(r), super.dispose();
          }
        }(t, this._strict, this, this._enableTracing, this._enableLazyInstantiation);
      return this._children.add(r), n?.add(r), r;
    }
    invokeFunction(t, ...n) {
      this._throwIfDisposed();
      const i = nYn.traceInvocation(this._enableTracing, t);
      let r = !1;
      try {
        return t({
          get: o => {
            if (r) throw Fes("service accessor is only valid during the invocation of its target method");
            const a = this._getOrCreateServiceInstance(o, i);
            if (!a) throw new Error(`[invokeFunction] unknown service '${o}'`);
            return a;
          }
        }, ...n);
      } finally {
        r = !0, i.stop();
      }
    }
    createInstance(t, ...n) {
      this._throwIfDisposed();
      let i, r;
      return t instanceof uc ? (i = nYn.traceCreation(this._enableTracing, t.ctor), r = this._createInstance(t.ctor, t.staticArguments.concat(n), i)) : (i = nYn.traceCreation(this._enableTracing, t), r = this._createInstance(t, n, i)), i.stop(), r;
    }
    _createInstance(t, n = [], i) {
      const r = Zfe.getServiceDependencies(t).sort((a, c) => a.index - c.index),
        s = [];
      for (const a of r) {
        const c = this._getOrCreateServiceInstance(a.id, i);
        c || this._throwIfStrict(`[createInstance] ${t.name} depends on UNKNOWN service ${a.id}.`, !1), s.push(c);
      }
      const o = r.length > 0 ? r[0].index : n.length;
      if (n.length !== o) {
        console.trace(`[createInstance] First service dependency of ${t.name} at position ${o + 1} conflicts with ${n.length} static arguments`);
        const a = o - n.length;
        a > 0 ? n = n.concat(new Array(a)) : n = n.slice(0, o);
      }
      return Reflect.construct(t, n.concat(s));
    }
    _setCreatedServiceInstance(t, n) {
      if (this._services.get(t) instanceof uc) this._services.set(t, n);else if (this._parent) this._parent._setCreatedServiceInstance(t, n);else throw new Error("illegalState - setting UNKNOWN service instance");
    }
    _getServiceInstanceOrDescriptor(t) {
      const n = this._services.get(t);
      return !n && this._parent ? this._parent._getServiceInstanceOrDescriptor(t) : n;
    }
    _getOrCreateServiceInstance(t, n) {
      this._globalGraph && this._globalGraphImplicitDependency && this._globalGraph.insertEdge(this._globalGraphImplicitDependency, String(t));
      const i = this._getServiceInstanceOrDescriptor(t);
      return i instanceof uc ? this._safeCreateAndCacheServiceInstance(t, i, n.branch(t, !0)) : (n.branch(t, !1), i);
    }
    _safeCreateAndCacheServiceInstance(t, n, i) {
      if (this._activeInstantiations.has(t)) throw new Error(`illegal state - RECURSIVELY instantiating service '${t}'`);
      this._activeInstantiations.add(t);
      try {
        return this._createAndCacheServiceInstance(t, n, i);
      } finally {
        this._activeInstantiations.delete(t);
      }
    }
    _createAndCacheServiceInstance(t, n, i) {
      const r = new t1m(c => c.id.toString());
      let s = 0;
      const o = [{
          id: t,
          desc: n,
          _trace: i
        }],
        a = new Set();
      for (; o.length;) {
        const c = o.pop();
        if (!a.has(String(c.id))) {
          if (a.add(String(c.id)), r.lookupOrInsertNode(c), s++ > 1e4) throw new n1m(r, "cycle count more than 1000");
          for (const l of Zfe.getServiceDependencies(c.desc.ctor)) {
            const u = this._getServiceInstanceOrDescriptor(l.id);
            if (u || this._throwIfStrict(`[createInstance] ${t} depends on ${l.id} which is NOT registered.`, !0), this._globalGraph?.insertEdge(String(c.id), String(l.id)), u instanceof uc) {
              const h = {
                id: l.id,
                desc: u,
                _trace: c._trace.branch(l.id, !0)
              };
              r.insertEdge(c, h), o.push(h);
            }
          }
        }
      }
      for (;;) {
        const c = r.roots();
        if (c.length === 0) {
          if (!r.isEmpty()) throw new n1m(r, "no more roots but still nodes in the graph");
          break;
        }
        for (const {
          data: l
        } of c) {
          if (this._getServiceInstanceOrDescriptor(l.id) instanceof uc) {
            const h = this._createServiceInstanceWithOwner(l.id, l.desc.ctor, l.desc.staticArguments, l.desc.supportsDelayedInstantiation, l.desc.supportsLazyInstantiation, l._trace);
            this._setCreatedServiceInstance(l.id, h);
          }
          r.removeNode(l);
        }
      }
      return this._getServiceInstanceOrDescriptor(t);
    }
    _createServiceInstanceWithOwner(t, n, i = [], r, s, o) {
      if (this._services.get(t) instanceof uc) return this._createServiceInstance(t, n, i, r, s, o, this._servicesToMaybeDispose);
      if (this._parent) return this._parent._createServiceInstanceWithOwner(t, n, i, r, s, o);
      throw new Error(`illegalState - creating UNKNOWN service instance ${n.name}`);
    }
    _createServiceInstance(t, n, i = [], r, s, o, a) {
      if (r) {
        const c = new j8a(void 0, this._strict, this, this._enableTracing, this._enableLazyInstantiation);
        c._globalGraphImplicitDependency = String(t);
        const l = new Map(),
          u = s && this._enableLazyInstantiation,
          h = () => {
            if (this._isDisposed) {
              l.clear();
              return;
            }
            const g = c._createInstance(n, i, o);
            if (this._isDisposed) {
              if (o$(g)) try {
                g.dispose();
              } catch (f) {
                Vr(f);
              }
              l.clear();
              return;
            }
            for (const [f, v] of l) {
              const b = g[f];
              if (typeof b == "function") for (const y of v) y.disposable = b.apply(g, y.listener);
            }
            return l.clear(), a.add(g), g;
          },
          p = u ? new $YS(h) : new r_n(h);
        return a.add(p), new Proxy(Object.create(null), {
          get(g, f) {
            if (!p.isInitialized && typeof f == "string" && (f.startsWith("onDid") || f.startsWith("onWill"))) {
              let y = l.get(f);
              return y || (y = new hA(), l.set(f, y)), (E, x, A) => {
                if (p.isInitialized) {
                  const M = p.value;
                  return M ? M[f](E, x, A) : It.None(E, x, A);
                } else {
                  const M = {
                      listener: [E, x, A],
                      disposable: void 0
                    },
                    D = y.push(M);
                  return en(() => {
                    D(), M.disposable?.dispose();
                  });
                }
              };
            }
            if (f in g) return g[f];
            const v = p.value;
            if (!v) return;
            let b = v[f];
            return typeof b != "function" || (b = b.bind(v), g[f] = b), b;
          },
          set(g, f, v) {
            const b = p.value;
            return b && (b[f] = v), !0;
          },
          getPrototypeOf(g) {
            return n.prototype;
          }
        });
      } else {
        const c = this._createInstance(n, i, o);
        return a.add(c), c;
      }
    }
    _throwIfStrict(t, n) {
      if (n && console.warn(t), this._strict) throw new Error(t);
    }
  },
  tYn = class vVe {
    constructor(t, n) {
      this.type = t, this.name = n, this._start = Date.now(), this._dep = [];
    }
    static traceInvocation(t, n) {
      return t ? new vVe(2, n.name || new Error().stack.split(`
`).slice(3, 4).join(`
`)) : vVe._None;
    }
    static traceCreation(t, n) {
      return t ? new vVe(1, n.name) : vVe._None;
    }
    branch(t, n) {
      const i = new vVe(3, t.toString());
      return this._dep.push([t, n, i]), i;
    }
    stop() {
      const t = Date.now() - this._start;
      vVe._totals += t;
      let n = !1;
      function i(s, o) {
        const a = [],
          c = new Array(s + 1).join("	");
        for (const [l, u, h] of o._dep) if (u && h) {
          n = !0, a.push(`${c}CREATES -> ${l}`);
          const p = i(s + 1, h);
          p && a.push(p);
        } else a.push(`${c}uses -> ${l}`);
        return a.join(`
`);
      }
      const r = [`${this.type === 1 ? "CREATE" : "CALL"} ${this.name}`, `${i(1, this)}`, `DONE, took ${t.toFixed(2)}ms (grand total ${vVe._totals.toFixed(2)}ms)`];
      (t > 2 || n) && vVe.all.add(r.join(`
`));
    }
  };
tYn.all = new Set(), tYn._None = new class extends tYn {
  constructor() {
    super(0, null);
  }
  stop() {}
  branch() {
    return this;
  }
}(), tYn._totals = 0;
var nYn = tYn;
Ct(), I(), Zcs(), gn(), Ct(), we(), Tp(), $i(), Ks();
var r1m = "editor_input_latency_metrics_config",
  Vya = class extends Ee {
    constructor(e, t, n) {
      super(), this._editorService = e, this._metricsService = t, this._experimentService = n, this._listener = this._register(new on()), this._sampledForSession = !1, this._scheduler = this._register(new sc(() => {
        this._logSamples(), this._setupListener();
      }, 6e4)), this._register(this._experimentService.onDidChangeGates(i => {
        (!i.changedConfigs || i.changedConfigs.has(r1m)) && this._syncSampling();
      })), this._syncSampling();
    }
    _setupListener() {
      const e = this._getConfig();
      if (!this._isSampled(e)) {
        this._listener.clear(), this._scheduler.cancel(), n0e.getAndClearMeasurements();
        return;
      }
      this._listener.value = It.once(this._editorService.onDidActiveEditorChange)(() => this._scheduler.schedule(e.window_duration_ms));
    }
    _syncSampling() {
      this._listener.clear(), this._scheduler.cancel(), this._setupListener();
    }
    _getConfig() {
      return this._experimentService.getDynamicConfig(r1m, {
        disableExposureLog: !0
      });
    }
    _isSampled(e) {
      return !e.enabled || e.sample_rate <= 0 ? (this._lastSampleRate = void 0, this._sampledForSession = !1, !1) : (this._lastSampleRate !== e.sample_rate && (this._lastSampleRate = e.sample_rate, this._sampledForSession = e.sample_rate >= 1 || Math.random() < e.sample_rate), this._sampledForSession);
    }
    _logSamples() {
      const e = this._getConfig();
      if (!this._isSampled(e)) {
        n0e.getAndClearMeasurements();
        return;
      }
      const t = n0e.getAndClearMeasurements();
      t && (this._emitPhase("keydown", t.keydown), this._emitPhase("input", t.input), this._emitPhase("render", t.render), this._emitTotal(t.total), this._metricsService.distribution({
        stat: "editor.input_latency.sample_count",
        value: t.sampleCount
      }));
    }
    _emitPhase(e, t) {
      for (const n of ["average", "min", "max"]) this._metricsService.distribution({
        stat: "editor.input_latency.phase_ms",
        value: t[n],
        tags: {
          phase: e,
          statistic: n
        }
      });
    }
    _emitTotal(e) {
      for (const t of ["average", "min", "max"]) this._metricsService.distribution({
        stat: "editor.input_latency.total_ms",
        value: e[t],
        tags: {
          statistic: t
        }
      });
    }
  };
Vya = re([C(0, hn), C(1, yp), C(2, zr)], Vya), we(), Vn(), sd(), Lhe(), Ks(), jr(), I(), we();