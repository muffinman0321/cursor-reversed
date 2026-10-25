var JDa = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.logService = t, this.metricsService = n, this.aiServerConfigService = i, this._channel = e, this._isDevUser = this.aiServerConfigService.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers, this._subscribeToPushEvents();
  }
  _subscribeToPushEvents() {
    const e = this._channel.listen("onDidCollectMetrics");
    this._register(e(t => {
      for (const n of t.readings) this._handlePerformanceReading(n);
    }));
  }
  _handlePerformanceReading(e) {
    if (this._isDevUser) xE("cursor.remote.performance.reading", this._flattenPerformanceReading(e));else {
      const {
          process: t,
          memory: n,
          cpuPct: i,
          tags: r
        } = e,
        s = `cursor.remote.${t}`;
      if (n) {
        const {
          rssMB: o,
          heapUsedMB: a,
          heapTotalMB: c,
          externalMB: l,
          arrayBuffersMB: u
        } = n;
        o && this.metricsService.distribution({
          stat: `${s}.memory.rssMB`,
          value: o,
          tags: r
        }), a && this.metricsService.distribution({
          stat: `${s}.memory.heapUsedMB`,
          value: a,
          tags: r
        }), c && this.metricsService.distribution({
          stat: `${s}.memory.heapTotalMB`,
          value: c,
          tags: r
        }), l && this.metricsService.distribution({
          stat: `${s}.memory.externalMB`,
          value: l,
          tags: r
        }), u && this.metricsService.distribution({
          stat: `${s}.memory.arrayBuffersMB`,
          value: u,
          tags: r
        });
      }
      i && this.metricsService.distribution({
        stat: `${s}.cpuPct`,
        value: i,
        tags: r
      });
    }
  }
  _flattenPerformanceReading(e) {
    const {
      memory: t,
      cpuPct: n,
      tags: i
    } = e;
    return {
      "memory.rssMB": t?.rssMB,
      "memory.heapUsedMB": t?.heapUsedMB,
      "memory.heapTotalMB": t?.heapTotalMB,
      "memory.externalMB": t?.externalMB,
      "memory.arrayBuffersMB": t?.arrayBuffersMB,
      cpuPct: n,
      ...i
    };
  }
  async startCollection() {
    try {
      await this._channel.call("startCollection");
    } catch (e) {
      this.logService.error("[RemotePerformance] Failed to start remote performance monitoring:", e);
    }
  }
  async stopCollection() {
    try {
      await this._channel.call("stopCollection");
    } catch (e) {
      this.logService.error("[RemotePerformance] Failed to stop remote performance monitoring:", e);
    }
  }
  async pushReading(e) {
    try {
      await this._channel.call("pushReading", e);
    } catch (t) {
      this.logService.error("[RemotePerformance] Failed to record reading:", t);
    }
  }
};
JDa = re([C(1, Gn), C(2, yp), C(3, KS)], JDa), Tp(), O0();
var rJn = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.remoteAgentService = e, this.logService = t, this.metricsService = n, this.aiServerConfigService = i, this._initializeRemotePerformanceTelemetry();
  }
  async _initializeRemotePerformanceTelemetry() {
    const e = this.remoteAgentService.getConnection();
    if (e) try {
      const t = e.getChannel("remotePerformanceTelemetry");
      this._telemetryClient = this._register(new JDa(t, this.logService, this.metricsService, this.aiServerConfigService)), await this._telemetryClient.startCollection();
    } catch (t) {
      this.logService.error("[RemotePerformanceTelemetryContribution] Failed to initialize remote performance telemetry:", t);
    }
  }
  dispose() {
    this._telemetryClient && this._telemetryClient.stopCollection().catch(e => this.logService.error("Error stopping performance telemetry collection:", e)), super.dispose();
  }
};
rJn.ID = "workbench.contrib.remotePerformanceTelemetry", rJn = re([C(0, Jd), C(1, Gn), C(2, yp), C(3, KS)], rJn), ls(rJn.ID, rJn, ds.AfterRestored), I(), I(), ut(), I(), Cc(), mc(), wi();
var jBm = class WLr {
  constructor(t) {
    Object.keys(WLr._grammars).length || this.fillModeScopeMap(t);
  }
  fillModeScopeMap(t) {
    t.forEach(n => {
      n.value.forEach(i => {
        i.language && i.scopeName && (WLr._grammars[i.language] = i.scopeName);
      });
    });
  }
  getGrammar(t) {
    return WLr._grammars[t];
  }
};
jBm._grammars = {};
var yRk = jBm,
  VBm = class Eng extends Ka {
    constructor(t) {
      super(t), this._lastGrammarContributions = null, this._lastExtensionService = null, this.emmetActionName = t.actionName;
    }
    _withGrammarContributions(t) {
      return this._lastExtensionService !== t && (this._lastExtensionService = t, this._lastGrammarContributions = t.readExtensionPointContributions(SGe).then(n => new yRk(n))), this._lastGrammarContributions || Promise.resolve(null);
    }
    run(t, n) {
      const i = t.get(Ua),
        r = t.get(Wn);
      return this._withGrammarContributions(i).then(s => {
        if (this.id === "editor.emmet.action.expandAbbreviation" && s) return r.executeCommand("emmet.expandAbbreviation", Eng.getLanguage(n, s));
      });
    }
    static getLanguage(t, n) {
      const i = t.getModel(),
        r = t.getSelection();
      if (!i || !r) return null;
      const s = r.getStartPosition();
      i.tokenization.tokenizeIfCheap(s.lineNumber);
      const a = i.getLanguageIdAtPosition(s.lineNumber, s.column).split(".").pop();
      return a ? {
        language: a,
        parentMode: (() => {
          const l = n.getGrammar(a);
          if (!l) return a;
          const u = l.split(".");
          if (u.length < 2) return a;
          for (let h = 1; h < u.length; h++) {
            const p = u[u.length - h];
            if (this.emmetSupportedModes.indexOf(p) !== -1) return p;
          }
          return a;
        })()
      } : null;
    }
  };
VBm.emmetSupportedModes = ["html", "css", "xml", "xsl", "haml", "jade", "jsx", "slim", "scss", "sass", "less", "stylus", "styl", "svg"];
var SRk = VBm;
Cc(), wd(), Hr(), dn(), ni();
var kRk = class extends SRk {
  constructor() {
    super({
      id: "editor.emmet.action.expandAbbreviation",
      label: De(6189, "Emmet: Expand Abbreviation"),
      precondition: mn.writable,
      actionName: "expand_abbreviation",
      kbOpts: {
        primary: ve.Tab,
        kbExpr: he.and(mn.editorTextFocus, mn.tabDoesNotMoveFocus, he.has("config.emmet.triggerExpansionOnTab")),
        weight: 100
      },
      menuOpts: {
        menuId: Le.MenubarEditMenu,
        group: "5_insert",
        title: k(6188, null),
        order: 3
      }
    });
  }
};
vo(kRk), I(), pr(), ms(), I(), we(), rr(), Ih(), nt(), W_(), wi(), Ty();
var qBm = "editor.action.fixInAgent",
  ePa = class {
    constructor(e) {
      this._markerService = e;
    }
    provideCodeActions(e, t, n, i) {
      if (n.only !== lv.QuickFix.value && n.only !== void 0) return;
      const r = this._markerService.read({
        resource: e.uri
      }).filter(o => {
        if (o.severity !== ac.Error) return !1;
        const a = new _t(o.startLineNumber, o.startColumn, o.endLineNumber, o.endColumn);
        return _t.areIntersectingOrTouching(a, t);
      });
      if (r.length === 0) return;
      const s = [];
      for (const o of r) {
        const a = new _t(o.startLineNumber, o.startColumn, o.endLineNumber, o.endColumn);
        s.push({
          title: "Fix in Agent",
          kind: lv.QuickFix.value,
          diagnostics: [{
            severity: o.severity,
            message: o.message,
            startLineNumber: o.startLineNumber,
            startColumn: o.startColumn,
            endLineNumber: o.endLineNumber,
            endColumn: o.endColumn,
            source: o.source,
            code: o.code
          }],
          command: {
            id: qBm,
            title: "Fix in Agent",
            arguments: [e.uri.toString(), o.message, a]
          }
        });
      }
      return {
        actions: s,
        dispose() {}
      };
    }
  };
ePa = re([C(0, tT)], ePa);
var IAr = class {
  constructor(e, t, n) {
    this._disposables = new We(), this._disposables.add(xi.registerCommand(qBm, (i, r, s, o) => {
      n.fixLinterErrorWithAI({
        errorMessage: s,
        editorUri: r,
        range: o,
        addToCurrent: !0
      });
    })), this._disposables.add(t.codeActionProvider.register("*", e.createInstance(ePa)));
  }
  dispose() {
    this._disposables.dispose();
  }
};
IAr.ID = "workbench.contrib.aiFixCodeActions", IAr = re([C(0, wt), C(1, sl), C(2, Hh)], IAr), I(), ut(), Sn(), Hp(), ni(), npe(), Hr(), gS();
var wRk = class extends vt {
  constructor() {
    super({
      id: "editor.action.toggleScreenReaderAccessibilityMode",
      title: De(4941, "Toggle Screen Reader Accessibility Mode"),
      metadata: {
        description: De(4942, "Toggles an optimized mode for usage with screen readers, braille devices, and other assistive technologies.")
      },
      f1: !0,
      keybinding: [{
        primary: Me.CtrlCmd | ve.KeyE,
        weight: 210,
        when: tae
      }, {
        primary: Me.Alt | ve.F1 | Me.Shift,
        linux: {
          primary: Me.Alt | ve.F4 | Me.Shift
        },
        weight: 210
      }]
    });
  }
  async run(e) {
    const t = e.get(Cm),
      n = e.get(qt),
      i = t.isScreenReaderOptimized();
    n.updateValue("editor.accessibilitySupport", i ? "off" : "on", 2), Gy(i ? oI.screenReaderModeDisabled : oI.screenReaderModeEnabled);
  }
};
Ye(wRk), I(), we(), Ya(), Cc(), L_(), ut(), nt(), tr(), pr(), Ux(), I(), kd(), Sse(), ut(), dn(), ao(), I(), we(), kd(), wi(), dn(), nt(), ao(), Hp(), Sn();
var CRk = class extends Ee {
    constructor() {
      super(), this._register(Lxr.addImplementation(90, "editor", async e => {
        const t = e.get(ic),
          n = e.get(t7),
          i = e.get(wt),
          r = e.get(Wn);
        let s = t.getActiveCodeEditor() || t.getFocusedCodeEditor();
        s || (await r.executeCommand(wAt), s = t.getActiveCodeEditor()), n.show(i.createInstance(tPa, s));
      }));
    }
  },
  tPa = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this._editor = e, this._keybindingService = t, this._contextKeyService = n, this.accessibilityService = i, this._configurationService = r, this.id = "editor", this.options = {
        type: "help",
        readMoreUrl: "https://go.microsoft.com/fwlink/?linkid=851010"
      }, this.verbositySettingKey = "accessibility.verbosity.editor";
    }
    onClose() {
      this._editor.focus();
    }
    provideContent() {
      const e = this._editor.getOptions(),
        t = [];
      e.get(63) ? e.get(96) ? t.push(oI.readonlyDiffEditor) : t.push(oI.editableDiffEditor) : e.get(96) ? t.push(oI.readonlyEditor) : t.push(oI.editableEditor), this.accessibilityService.isScreenReaderOptimized() && this._configurationService.getValue("accessibility.windowTitleOptimized") ? t.push(oI.defaultWindowTitleIncludesEditorState) : t.push(oI.defaultWindowTitleExcludingEditorState), t.push(oI.toolbar), t.push(oI.listSignalSounds), t.push(oI.listAlerts);
      const n = zBm(this._keybindingService, this._contextKeyService, this._editor);
      return n && t.push(n), t.push(oI.suggestActions), t.push(oI.acceptSuggestAction), t.push(oI.toggleSuggestionFocus), e.get(120).enabled && t.push(oI.stickScroll), e.get(150) ? t.push(oI.tabFocusModeOnMsg) : t.push(oI.tabFocusModeOffMsg), t.push(oI.codeFolding), t.push(oI.intellisense), t.push(oI.showOrFocusHover), t.push(oI.goToSymbol), t.push(oI.startDebugging), t.push(oI.setBreakpoint), t.push(oI.debugExecuteSelection), t.push(oI.addToWatch), t.join(`
`);
    }
  };
tPa = re([C(1, Yr), C(2, Tn), C(3, Cm), C(4, qt)], tPa);
function zBm(e, t, n) {
  if (t.getContext(n.getDomNode()).getValue(zI.activeEditorHasCommentingRange.key)) return [uie.intro, uie.addComment, uie.nextCommentThread, uie.previousCommentThread, uie.nextRange, uie.previousRange].join(`
`);
}
$i();
var TRk = class {
    constructor() {
      this.priority = 105, this.name = "diff-editor", this.when = Bgt.create("isInDiffEditor", !0), this.type = "help";
    }
    getProvider(e) {
      const t = e.get(hn),
        n = e.get(ic),
        i = e.get(Yr),
        r = e.get(Tn);
      if (!(t.activeTextEditorControl instanceof hN)) return;
      const s = n.getActiveCodeEditor() || n.getFocusedCodeEditor();
      if (!s) return;
      const o = k(4948, null, "<keybinding:diffEditor.switchSide>"),
        a = k(4949, null),
        c = ["accessibility.signals.diffLineDeleted", "accessibility.signals.diffLineInserted", "accessibility.signals.diffLineModified"],
        l = [k(4950, null), k(4951, null, "<keybinding:" + pgr.id + ">", "<keybinding:" + rqo.id + ">"), o, a, k(4952, null, c.join(", "))],
        u = zBm(i, r, s);
      return u && l.push(u), new qpe("diffEditor", {
        type: "help"
      }, () => l.join(`
`), () => s.focus(), "accessibility.verbosity.diffEditor");
    }
  },
  sJn = class extends Ee {
    constructor(e, t, n, i) {
      if (super(), this._diffEditor = e, this._instantiationService = t, this._textResourceConfigurationService = n, this._notificationService = i, !(this._diffEditor instanceof hMt)) {
        const o = Yp(this, a => this._diffEditor.onDidUpdateDiff(a), () => this._diffEditor.getDiffComputationResult()).map(a => a && !a.identical && a.changes2.length === 0);
        this._register(aw((a, c) => {
          if (o.read(a)) {
            const l = c.add(this._instantiationService.createInstance(eSr, this._diffEditor.getModifiedEditor(), k(4953, null), null));
            c.add(l.onClick(() => {
              this._textResourceConfigurationService.updateValue(this._diffEditor.getModel().modified.uri, "diffEditor.ignoreTrimWhitespace", !1);
            })), l.render();
          }
        })), this._register(this._diffEditor.onDidUpdateDiff(() => {
          const a = this._diffEditor.getDiffComputationResult();
          a && a.quitEarly && this._notificationService.prompt(_i.Warning, k(4954, null, this._diffEditor.maxComputationTime), [{
            label: k(4955, null),
            run: () => {
              this._textResourceConfigurationService.updateValue(this._diffEditor.getModel().modified.uri, "diffEditor.maxComputationTime", 0);
            }
          }], {});
        }));
      }
    }
  };
sJn.ID = "editor.contrib.diffEditorHelper", sJn = re([C(1, wt), C(2, Fv), C(3, pi)], sJn), J$c(sJn.ID, sJn), yn.as(j2.ConfigurationMigration).registerConfigurationMigrations([{
  key: "diffEditor.experimental.collapseUnchangedRegions",
  migrateFn: (e, t) => [["diffEditor.hideUnchangedRegions.enabled", {
    value: e
  }], ["diffEditor.experimental.collapseUnchangedRegions", {
    value: void 0
  }]]
}]), TB.register(new TRk()), I(), ii(), we(), kd(), nt(), ms();
var oJn = class extends Ee {
  constructor(e, t) {
    super(), this._instantiationService = t, this._instantiated = !1, this._register(e.onWillCreateCodeEditor(() => this._instantiate())), this._register(e.onWillCreateDiffEditor(() => this._instantiate())), (e.listCodeEditors().length > 0 || e.listDiffEditors().length > 0) && this._instantiate();
  }
  _instantiate() {
    if (this._instantiated) return;
    this._instantiated = !0;
    const e = pTb();
    for (const t of e) try {
      const n = this._instantiationService.createInstance(t);
      typeof n.dispose == "function" && this._register(n);
    } catch (n) {
      Vr(n);
    }
  }
};
oJn.ID = "workbench.contrib.editorFeaturesInstantiator", oJn = re([C(0, ic), C(1, wt)], oJn), ls(oJn.ID, oJn, ds.BlockRestore), I(), pr(), KYc(), Ux(), yn.as(j2.ConfigurationMigration).registerConfigurationMigrations(Zyn.items.map(e => ({
  key: `editor.${e.key}`,
  migrateFn: (t, n) => {
    const i = [],
      r = (s, o) => i.push([`editor.${s}`, {
        value: o
      }]);
    return e.migrate(t, s => n(`editor.${s}`), r), i;
  }
}))), I(), ut(), ao(), $i(), Uu(), ni();
var ERk = class extends vt {
  constructor() {
    super({
      id: "workbench.action.inspectKeyMappings",
      title: De(4973, "Inspect Key Mappings"),
      category: Kn.Developer,
      f1: !0
    });
  }
  run(e, t) {
    const n = e.get(Yr);
    e.get(hn).openEditor({
      resource: void 0,
      contents: n._dumpDebugInfo(),
      options: {
        pinned: !0
      }
    });
  }
};
Ye(ERk);
var IRk = class extends vt {
  constructor() {
    super({
      id: "workbench.action.inspectKeyMappingsJSON",
      title: De(4974, "Inspect Key Mappings (JSON)"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(e) {
    const t = e.get(hn),
      n = e.get(Yr);
    await t.openEditor({
      resource: void 0,
      contents: n._dumpDebugInfoJSON(),
      options: {
        pinned: !0
      }
    });
  }
};
Ye(IRk), I(), ut(), ga(), we(), Cc(), Sn(), tr();
var aJn = class extends Ee {
  constructor(e, t, n) {
    super(), this._editor = e, this._notificationService = t, this._configurationService = n, this._register(this._editor.onDidChangeModel(i => this._update())), this._update();
  }
  _update() {
    const e = this._editor.getModel();
    if (e && e.isTooLargeForTokenization()) {
      const t = k(4975, null, du(e.uri.path));
      this._notificationService.prompt(_i.Info, t, [{
        label: k(4976, null),
        run: () => {
          this._configurationService.updateValue("editor.largeFileOptimizations", !1).then(() => {
            this._notificationService.info(k(4977, null));
          }, n => {
            this._notificationService.error(n);
          });
        }
      }], {
        neverShowAgain: {
          id: "editor.contrib.largeFileOptimizationsWarner"
        }
      });
    }
  }
};
aJn.ID = "editor.contrib.largeFileOptimizationsWarner", aJn = re([C(1, pi), C(2, qt)], aJn), vp(aJn.ID, aJn, 1), I(), ut(), Jt(), jy(), Tm(), Hr(), we(), Cc(), rr(), Vp(), x9e(), El(), tr(), I();
function KBm(e, t, n = !0) {
  for (let i = t.length - 1; i >= 0; i--) {
    const r = t.slice(0, i),
      s = t[i],
      o = xRk(e, s, r, n);
    if (o) return o;
  }
  return null;
}
function xRk(e, t, n, i) {
  let r = null;
  for (let s = e.tokenColors.length - 1; s >= 0; s--) {
    const o = e.tokenColors[s];
    if (i && !o.settings.foreground) continue;
    let a;
    if (typeof o.scope == "string") a = o.scope.split(/,/).map(c => c.trim());else if (Array.isArray(o.scope)) a = o.scope;else continue;
    for (let c = 0, l = a.length; c < l; c++) {
      const u = a[c],
        h = new ARk(u, o.settings);
      h.matches(t, n) && h.isMoreSpecific(r) && (r = h);
    }
  }
  return r;
}
var ARk = class C7a {
  constructor(t, n) {
    this.rawSelector = t, this.settings = n;
    const i = this.rawSelector.split(/ /);
    this.scope = i[i.length - 1], this.parentScopes = i.slice(0, i.length - 1);
  }
  matches(t, n) {
    return C7a._matches(this.scope, this.parentScopes, t, n);
  }
  static _cmp(t, n) {
    if (t === null && n === null) return 0;
    if (t === null) return -1;
    if (n === null) return 1;
    if (t.scope.length !== n.scope.length) return t.scope.length - n.scope.length;
    const i = t.parentScopes.length,
      r = n.parentScopes.length;
    if (i !== r) return i - r;
    for (let s = 0; s < i; s++) {
      const o = t.parentScopes[s].length,
        a = n.parentScopes[s].length;
      if (o !== a) return o - a;
    }
    return 0;
  }
  isMoreSpecific(t) {
    return C7a._cmp(this, t) > 0;
  }
  static _matchesOne(t, n) {
    const i = t + ".";
    return t === n || n.substring(0, i.length) === i;
  }
  static _matches(t, n, i, r) {
    if (!this._matchesOne(t, i)) return !1;
    let s = n.length - 1,
      o = r.length - 1;
    for (; s >= 0 && o >= 0;) this._matchesOne(n[s], r[o]) && s--, o--;
    return s === -1;
  }
};
w4(), Lr(), Sn(), hi(), Ih();
var cg = ze,
  slt = class extends Ee {
    static get(e) {
      return e.getContribution(slt.ID);
    }
    constructor(e, t, n, i, r, s, o, a) {
      super(), this._editor = e, this._textMateService = t, this._treeSitterService = n, this._themeService = r, this._languageService = i, this._notificationService = s, this._configurationService = o, this._languageFeaturesService = a, this._widget = null, this._register(this._editor.onDidChangeModel(c => this.stop())), this._register(this._editor.onDidChangeModelLanguage(c => this.stop())), this._register(this._editor.onKeyUp(c => c.keyCode === ve.Escape && this.stop()));
    }
    dispose() {
      this.stop(), super.dispose();
    }
    launch() {
      this._widget || this._editor.hasModel() && this._editor.getModel().uri.scheme !== ft.vscodeNotebookCell && (this._widget = new MRk(this._editor, this._textMateService, this._treeSitterService, this._languageService, this._themeService, this._notificationService, this._configurationService, this._languageFeaturesService));
    }
    stop() {
      this._widget && (this._widget.dispose(), this._widget = null);
    }
    toggle() {
      this._widget ? this.stop() : this.launch();
    }
  };
slt.ID = "editor.contrib.inspectEditorTokens", slt = re([C(1, Jtn), C(2, bRt), C(3, gc), C(4, OF), C(5, pi), C(6, qt), C(7, sl)], slt);
var RRk = class extends Ka {
  constructor() {
    super({
      id: "editor.action.inspectTMScopes",
      label: De(4972, "Developer: Inspect Editor Tokens and Scopes"),
      precondition: void 0
    });
  }
  run(e, t) {
    slt.get(t)?.toggle();
  }
};
function YBm(e) {
  e.length > 40 && (e = e.substr(0, 20) + "\u2026" + e.substr(e.length - 20));
  let t = "";
  for (let n = 0, i = e.length; n < i; n++) {
    const r = e.charCodeAt(n);
    switch (r) {
      case Cn.Tab:
        t += "\u2192";
        break;
      case Cn.Space:
        t += "\xB7";
        break;
      default:
        t += String.fromCharCode(r);
    }
  }
  return t;
}
var XBm = class Ing extends Ee {
  constructor(t, n, i, r, s, o, a, c) {
    super(), this.allowEditorOverflow = !0, this._isDisposed = !1, this._editor = t, this._languageService = r, this._themeService = s, this._textMateService = n, this._treeSitterService = i, this._notificationService = o, this._configurationService = a, this._languageFeaturesService = c, this._model = this._editor.getModel(), this._domNode = document.createElement("div"), this._domNode.className = "token-inspect-widget", this._currentRequestCancellationTokenSource = new So(), this._beginCompute(this._editor.getPosition()), this._register(this._editor.onDidChangeCursorPosition(l => this._beginCompute(this._editor.getPosition()))), this._register(s.onDidColorThemeChange(l => this._beginCompute(this._editor.getPosition()))), this._register(a.onDidChangeConfiguration(l => l.affectsConfiguration("editor.semanticHighlighting.enabled") && this._beginCompute(this._editor.getPosition()))), this._editor.addContentWidget(this);
  }
  dispose() {
    this._isDisposed = !0, this._editor.removeContentWidget(this), this._currentRequestCancellationTokenSource.cancel(), super.dispose();
  }
  getId() {
    return Ing._ID;
  }
  _beginCompute(t) {
    const n = this._textMateService.createTokenizer(this._model.getLanguageId()),
      i = this._computeSemanticTokens(t),
      r = this._treeSitterService.getParseResult(this._model);
    Hd(this._domNode), this._domNode.appendChild(document.createTextNode(k(4971, null))), Promise.all([n, i]).then(([s, o]) => {
      this._isDisposed || (this._compute(s, o, r, t), this._domNode.style.maxWidth = `${Math.max(this._editor.getLayoutInfo().width * .66, 500)}px`, this._editor.layoutContentWidget(this));
    }, s => {
      this._notificationService.warn(s), setTimeout(() => {
        slt.get(this._editor)?.stop();
      });
    });
  }
  _isSemanticColoringEnabled() {
    const t = this._configurationService.getValue(ufr, {
      overrideIdentifier: this._model.getLanguageId(),
      resource: this._model.uri
    })?.enabled;
    return typeof t == "boolean" ? t : this._themeService.getColorTheme().semanticHighlighting;
  }
  _compute(t, n, i, r) {
    const s = t && this._getTokensAtPosition(t, r),
      o = n && this._getSemanticTokenAtPosition(n, r),
      a = i && this._getTreeSitterTokenAtPosition(i, r);
    if (!s && !o && !a) {
      Cp(this._domNode, "No grammar or semantic tokens available.");
      return;
    }
    const c = s?.metadata,
      l = o?.metadata,
      u = o && YBm(this._model.getValueInRange(o.range)),
      h = s && YBm(this._model.getLineContent(r.lineNumber).substring(s.token.startIndex, s.token.endIndex)),
      p = u || h || "";
    if (Cp(this._domNode, cg("h2.tiw-token", void 0, p, cg("span.tiw-token-length", void 0, `${p.length} ${p.length === 1 ? "char" : "chars"}`))), Ze(this._domNode, cg("hr.tiw-metadata-separator", {
      style: "clear:both"
    })), Ze(this._domNode, cg("table.tiw-metadata-table", void 0, cg("tbody", void 0, cg("tr", void 0, cg("td.tiw-metadata-key", void 0, "language"), cg("td.tiw-metadata-value", void 0, c?.languageId || "")), cg("tr", void 0, cg("td.tiw-metadata-key", void 0, "standard token type"), cg("td.tiw-metadata-value", void 0, this._tokenTypeToString(c?.tokenType || 0))), ...this._formatMetadata(l, c)))), o) {
      Ze(this._domNode, cg("hr.tiw-metadata-separator"));
      const g = Ze(this._domNode, cg("table.tiw-metadata-table", void 0)),
        f = Ze(g, cg("tbody", void 0, cg("tr", void 0, cg("td.tiw-metadata-key", void 0, "semantic token type"), cg("td.tiw-metadata-value", void 0, o.type))));
      if (o.modifiers.length && Ze(f, cg("tr", void 0, cg("td.tiw-metadata-key", void 0, "modifiers"), cg("td.tiw-metadata-value", void 0, o.modifiers.join(" ")))), o.metadata) {
        const v = ["foreground", "bold", "italic", "underline", "strikethrough"],
          b = {},
          y = new Array();
        for (const w of v) if (o.metadata[w] !== void 0) {
          const E = o.definitions[w],
            x = this._renderTokenStyleDefinition(E, w),
            A = x.map(D => cu(D) ? D.outerHTML : D).join();
          let M = b[A];
          M || (b[A] = M = [], y.push([x, A])), M.push(w);
        }
        for (const [w, E] of y) Ze(f, cg("tr", void 0, cg("td.tiw-metadata-key", void 0, b[E].join(", ")), cg("td.tiw-metadata-value", void 0, ...w)));
      }
    }
    if (s) {
      const g = this._themeService.getColorTheme();
      Ze(this._domNode, cg("hr.tiw-metadata-separator"));
      const f = Ze(this._domNode, cg("table.tiw-metadata-table")),
        v = Ze(f, cg("tbody"));
      h && h !== p && Ze(v, cg("tr", void 0, cg("td.tiw-metadata-key", void 0, "textmate token"), cg("td.tiw-metadata-value", void 0, `${h} (${h.length})`)));
      const b = new Array();
      for (let E = s.token.scopes.length - 1; E >= 0; E--) b.push(s.token.scopes[E]), E > 0 && b.push(cg("br"));
      Ze(v, cg("tr", void 0, cg("td.tiw-metadata-key", void 0, "textmate scopes"), cg("td.tiw-metadata-value.tiw-metadata-scopes", void 0, ...b)));
      const y = KBm(g, s.token.scopes, !1),
        w = o?.metadata?.foreground;
      if (y) {
        if (w !== s.metadata.foreground) {
          let E = cg("code.tiw-theme-selector", void 0, y.rawSelector, cg("br"), JSON.stringify(y.settings, null, "	"));
          w && (E = cg("s", void 0, E)), Ze(v, cg("tr", void 0, cg("td.tiw-metadata-key", void 0, "foreground"), cg("td.tiw-metadata-value", void 0, E)));
        }
      } else w || Ze(v, cg("tr", void 0, cg("td.tiw-metadata-key", void 0, "foreground"), cg("td.tiw-metadata-value", void 0, "No theme selector")));
    }
    if (a) {
      const g = a[a.length - 1];
      Ze(this._domNode, cg("hr.tiw-metadata-separator"));
      const f = Ze(this._domNode, cg("table.tiw-metadata-table")),
        v = Ze(f, cg("tbody"));
      Ze(v, cg("tr", void 0, cg("td.tiw-metadata-key", void 0, `tree-sitter token ${g.id}`), cg("td.tiw-metadata-value", void 0, `${g.text}`)));
      const b = new Array();
      let y = a.length - 1,
        w = a[y];
      for (; w.parent || y > 0;) b.push(w.type), w = w.parent ?? a[--y], w && b.push(cg("br"));
      Ze(v, cg("tr", void 0, cg("td.tiw-metadata-key", void 0, "tree-sitter tree"), cg("td.tiw-metadata-value.tiw-metadata-scopes", void 0, ...b)));
      const x = ZCe.get(this._model.getLanguageId())?.captureAtPosition(r.lineNumber, r.column, this._model);
      x && x.length > 0 && Ze(v, cg("tr", void 0, cg("td.tiw-metadata-key", void 0, "foreground"), cg("td.tiw-metadata-value", void 0, x.map(A => A.name).join(" "))));
    }
  }
  _formatMetadata(t, n) {
    const i = new Array();
    function r(l) {
      const u = t?.[l] || n?.[l];
      if (u !== void 0) {
        const h = t?.[l] ? "tiw-metadata-semantic" : "";
        i.push(cg("tr", void 0, cg("td.tiw-metadata-key", void 0, l), cg(`td.tiw-metadata-value.${h}`, void 0, u)));
      }
      return u;
    }
    const s = r("foreground"),
      o = r("background");
    if (s && o) {
      const l = Ri.fromHex(o),
        u = Ri.fromHex(s);
      l.isOpaque() ? i.push(cg("tr", void 0, cg("td.tiw-metadata-key", void 0, "contrast ratio"), cg("td.tiw-metadata-value", void 0, l.getContrastRatio(u.makeOpaque(l)).toFixed(2)))) : i.push(cg("tr", void 0, cg("td.tiw-metadata-key", void 0, "Contrast ratio cannot be precise for background colors that use transparency"), cg("td.tiw-metadata-value")));
    }
    const a = new Array();
    function c(l) {
      let u;
      t && t[l] ? u = cg("span.tiw-metadata-semantic", void 0, l) : n && n[l] && (u = l), u && (a.length && a.push(" "), a.push(u));
    }
    return c("bold"), c("italic"), c("underline"), c("strikethrough"), a.length && i.push(cg("tr", void 0, cg("td.tiw-metadata-key", void 0, "font style"), cg("td.tiw-metadata-value", void 0, ...a))), i;
  }
  _decodeMetadata(t) {
    const n = this._themeService.getColorTheme().tokenColorMap,
      i = m2.getLanguageId(t),
      r = m2.getTokenType(t),
      s = m2.getFontStyle(t),
      o = m2.getForeground(t),
      a = m2.getBackground(t);
    return {
      languageId: this._languageService.languageIdCodec.decodeLanguageId(i),
      tokenType: r,
      bold: s & 2 ? !0 : void 0,
      italic: s & 1 ? !0 : void 0,
      underline: s & 4 ? !0 : void 0,
      strikethrough: s & 8 ? !0 : void 0,
      foreground: n[o],
      background: n[a]
    };
  }
  _tokenTypeToString(t) {
    switch (t) {
      case 0:
        return "Other";
      case 1:
        return "Comment";
      case 2:
        return "String";
      case 3:
        return "RegEx";
      default:
        return "??";
    }
  }
  _getTokensAtPosition(t, n) {
    const i = n.lineNumber,
      r = this._getStateBeforeLine(t, i),
      s = t.tokenizeLine(this._model.getLineContent(i), r),
      o = t.tokenizeLine2(this._model.getLineContent(i), r);
    let a = 0;
    for (let l = s.tokens.length - 1; l >= 0; l--) {
      const u = s.tokens[l];
      if (n.column - 1 >= u.startIndex) {
        a = l;
        break;
      }
    }
    let c = 0;
    for (let l = o.tokens.length >>> 1; l >= 0; l--) if (n.column - 1 >= o.tokens[l << 1]) {
      c = l;
      break;
    }
    return {
      token: s.tokens[a],
      metadata: this._decodeMetadata(o.tokens[(c << 1) + 1])
    };
  }
  _getStateBeforeLine(t, n) {
    let i = null;
    for (let r = 1; r < n; r++) i = t.tokenizeLine(this._model.getLineContent(r), i).ruleStack;
    return i;
  }
  isSemanticTokens(t) {
    return t && t.data;
  }
  async _computeSemanticTokens(t) {
    if (!this._isSemanticColoringEnabled()) return null;
    const n = this._languageFeaturesService.documentSemanticTokensProvider.ordered(this._model);
    if (n.length) {
      const r = n[0],
        s = await Promise.resolve(r.provideDocumentSemanticTokens(this._model, null, this._currentRequestCancellationTokenSource.token));
      if (this.isSemanticTokens(s)) return {
        tokens: s,
        legend: r.getLegend()
      };
    }
    const i = this._languageFeaturesService.documentRangeSemanticTokensProvider.ordered(this._model);
    if (i.length) {
      const r = i[0],
        s = t.lineNumber,
        o = new _t(s, 1, s, this._model.getLineMaxColumn(s)),
        a = await Promise.resolve(r.provideDocumentRangeSemanticTokens(this._model, o, this._currentRequestCancellationTokenSource.token));
      if (this.isSemanticTokens(a)) return {
        tokens: a,
        legend: r.getLegend()
      };
    }
    return null;
  }
  _getSemanticTokenAtPosition(t, n) {
    const i = t.tokens.data,
      r = this._model.getLanguageId();
    let s = 0,
      o = 0;
    const a = n.lineNumber - 1,
      c = n.column - 1;
    for (let l = 0; l < i.length; l += 5) {
      const u = i[l],
        h = i[l + 1],
        p = i[l + 2],
        g = i[l + 3],
        f = i[l + 4],
        v = s + u,
        b = u === 0 ? o + h : h;
      if (a === v && b <= c && c < b + p) {
        const y = t.legend.tokenTypes[g] || "not in legend (ignored)",
          w = [];
        let E = f;
        for (let F = 0; E > 0 && F < t.legend.tokenModifiers.length; F++) E & 1 && w.push(t.legend.tokenModifiers[F]), E = E >> 1;
        E > 0 && w.push("not in legend (ignored)");
        const x = new _t(v + 1, b + 1, v + 1, b + 1 + p),
          A = {},
          M = this._themeService.getColorTheme().tokenColorMap,
          L = this._themeService.getColorTheme().getTokenStyleMetadata(y, w, r, !0, A);
        let O;
        return L && (O = {
          languageId: void 0,
          tokenType: 0,
          bold: L?.bold,
          italic: L?.italic,
          underline: L?.underline,
          strikethrough: L?.strikethrough,
          foreground: M[L?.foreground || 0],
          background: void 0
        }), {
          type: y,
          modifiers: w,
          range: x,
          metadata: O,
          definitions: A
        };
      }
      s = v, o = b;
    }
    return null;
  }
  _walkTreeforPosition(t, n) {
    const i = this._model.getOffsetAt(n);
    t.gotoFirstChild();
    let r = !1,
      s = null;
    do t.currentNode.startIndex <= i && i < t.currentNode.endIndex ? (r = !0, s = t.currentNode) : r = !1; while (r ? t.gotoFirstChild() : t.gotoNextSibling());
    return s;
  }
  _getTreeSitterTokenAtPosition(t, n) {
    let i = t.parseResult;
    if (!i?.tree) return null;
    const r = [];
    do {
      const s = i.tree.walk(),
        o = this._walkTreeforPosition(s, n);
      o ? (r.push(o), i = t.getInjection(o.startIndex, i.languageId)) : i = void 0;
    } while (i?.tree);
    return r.length > 0 ? r : null;
  }
  _renderTokenStyleDefinition(t, n) {
    const i = new Array();
    if (t === void 0) return i;
    const r = this._themeService.getColorTheme();
    if (Array.isArray(t)) {
      const s = {};
      r.resolveScopes(t, s);
      const o = s[n];
      if (o && s.scope) {
        const a = cg("ul.tiw-metadata-values"),
          c = Array.isArray(o.scope) ? o.scope : [String(o.scope)];
        for (const l of c) a.appendChild(cg("li.tiw-metadata-value.tiw-metadata-scopes", void 0, l));
        return i.push(s.scope.join(" "), a, cg("code.tiw-theme-selector", void 0, JSON.stringify(o.settings, null, "	"))), i;
      }
      return i;
    } else if (KHn.is(t)) {
      const s = r.getTokenStylingRuleScope(t);
      return s === "setting" ? (i.push(`User settings: ${t.selector.id} - ${this._renderStyleProperty(t.style, n)}`), i) : (s === "theme" && i.push(`Color theme: ${t.selector.id} - ${this._renderStyleProperty(t.style, n)}`), i);
    } else {
      const s = r.resolveTokenStyleValue(t);
      return i.push(`Default: ${s ? this._renderStyleProperty(s, n) : ""}`), i;
    }
  }
  _renderStyleProperty(t, n) {
    switch (n) {
      case "foreground":
        return t.foreground ? Ri.Format.CSS.formatHexA(t.foreground, !0) : "";
      default:
        return t[n] !== void 0 ? String(t[n]) : "";
    }
  }
  getDomNode() {
    return this._domNode;
  }
  getPosition() {
    return {
      position: this._editor.getPosition(),
      preference: [2, 1]
    };
  }
};
XBm._ID = "editor.contrib.inspectEditorTokensWidget";
var MRk = XBm;
vp(slt.ID, slt, 4), vo(RRk), I(), ut(), tc(), $i(), pr(), SZ(), Sn(), ni(), Hr(), Gc();