var Txa = class extends Ee {
  constructor(e, t, n) {
    super();
    let i;
    const r = s => {
      i && (i.dispose(), i = void 0), s && (i = s.onDidProgressStart(async o => {
        const a = new Promise(l => {
          const u = It.any(It.filter(s.onDidProgressEnd, h => h.body.progressId === o.body.progressId), s.onDidEndAdapter)(() => {
            u.dispose(), l();
          });
        });
        n.isViewContainerVisible(PH) && t.withProgress({
          location: PH
        }, () => a);
        const c = e.getAdapterManager().getDebuggerLabel(s.configuration.type);
        t.withProgress({
          location: 15,
          title: o.body.title,
          cancellable: o.body.cancellable,
          source: c,
          delay: 500
        }, l => {
          let u = 0;
          const h = g => {
            let f;
            typeof g.percentage == "number" && (f = g.percentage - u, u += f), l.report({
              message: g.message,
              increment: f,
              total: typeof f == "number" ? 100 : void 0
            });
          };
          o.body.message && h(o.body);
          const p = s.onDidProgressUpdate(g => {
            g.body.progressId === o.body.progressId && h(g.body);
          });
          return a.then(() => p.dispose());
        }, () => s.cancel(o.body.progressId));
      }));
    };
    this._register(e.getViewModel().onDidFocusSession(r)), r(e.getViewModel().focusedSession), this._register(e.onWillNewSession(s => {
      i || r(s);
    }));
  }
};
Txa = re([C(0, nu), C(1, Om), C(2, Oc)], Txa), I(), Vhe(), ut(), tr(), di(), wi(), Ky(), Ar();
var Exa = class extends Ote {
  constructor(e, t, n, i) {
    super(dwa, {
      noResultsPick: {
        label: k(5764, null)
      }
    }), this.debugService = e, this.contextService = t, this.commandService = n, this.notificationService = i;
  }
  async _getPicks(e) {
    const t = [];
    if (!this.debugService.getAdapterManager().hasEnabledDebuggers()) return [];
    t.push({
      type: "separator",
      label: "launch.json"
    });
    const n = this.debugService.getConfigurationManager(),
      i = n.selectedConfiguration;
    let r;
    for (const a of n.getAllConfigurations()) {
      const c = kee(e, a.name, !0);
      if (c) {
        const l = {
          label: a.name,
          description: this.contextService.getWorkbenchState() === 3 ? a.launch.name : "",
          highlights: {
            label: c
          },
          buttons: [{
            iconClass: Ft.asClassName(jSa),
            tooltip: k(5765, null)
          }],
          trigger: () => (a.launch.openConfigFile({
            preserveFocus: !1
          }), cH.CLOSE_PICKER),
          accept: async () => {
            await n.selectConfiguration(a.launch, a.name);
            try {
              await this.debugService.startDebugging(a.launch, void 0, {
                startedByUser: !0
              });
            } catch (u) {
              this.notificationService.error(u);
            }
          }
        };
        if (i.name === a.name && i.launch === a.launch) {
          const u = {
            type: "separator",
            label: k(5766, null)
          };
          t.unshift(u, l);
          continue;
        }
        r !== a.presentation?.group && (t.push({
          type: "separator"
        }), r = a.presentation?.group), t.push(l);
      }
    }
    const s = await n.getDynamicProviders();
    s.length > 0 && t.push({
      type: "separator",
      label: k(5767, null)
    }), n.getRecentDynamicConfigurations().forEach(({
      name: a,
      type: c
    }) => {
      const l = kee(e, a, !0);
      l && t.push({
        label: a,
        highlights: {
          label: l
        },
        buttons: [{
          iconClass: Ft.asClassName(OQS),
          tooltip: k(5768, null)
        }],
        trigger: () => (n.removeRecentDynamicConfigurations(a, c), cH.CLOSE_PICKER),
        accept: async () => {
          await n.selectConfiguration(void 0, a, void 0, {
            type: c
          });
          try {
            const {
                launch: u,
                getConfig: h
              } = n.selectedConfiguration,
              p = await h();
            await this.debugService.startDebugging(u, p, {
              startedByUser: !0
            });
          } catch (u) {
            this.notificationService.error(u);
          }
        }
      });
    }), s.forEach(a => {
      t.push({
        label: `$(folder) ${a.label}...`,
        ariaLabel: k(5769, null, a.label),
        accept: async () => {
          const c = await a.pick();
          c && (await n.selectConfiguration(c.launch, c.config.name, c.config, {
            type: a.type
          }), this.debugService.startDebugging(c.launch, c.config, {
            startedByUser: !0
          }));
        }
      });
    });
    const o = n.getLaunches().filter(a => !a.hidden);
    o.length > 0 && t.push({
      type: "separator",
      label: k(5770, null)
    });
    for (const a of o) {
      const c = this.contextService.getWorkbenchState() === 3 ? k(5771, null, a.name) : k(5772, null);
      t.push({
        label: c,
        description: this.contextService.getWorkbenchState() === 3 ? a.name : "",
        highlights: {
          label: kee(e, c, !0) ?? void 0
        },
        accept: () => this.commandService.executeCommand(oEr, a.uri.toString())
      });
    }
    return t;
  }
};
Exa = re([C(0, nu), C(1, ei), C(2, Wn), C(3, pi)], Exa), I(), gS(), zo(), br(), gn(), Lr(), GS(), ii(), Ct(), we(), bu(), Zp(), Qt(), eo(), Dv(), ut(), wi(), Sn(), dn(), I(), nt();
var iQn = vn("extensionHostDebugService");
jc(), Wi(), nt(), tr(), tc(), ul(), di(), OC(), bd(), $i(), mc(), ep(), Nd(), Gx(), Op(), UA(), I(), Ct();
var nCk = class {
  constructor() {
    this.stopped = !1, this.stopEmitter = new be(), this.onDidSessionStop = this.stopEmitter.event;
  }
  sessionStopped() {
    this.stopped || (this.stopped = !0, this.stopEmitter.fire());
  }
};
I(), we(), Ya(), Qt(), Xn(), Vn(), ul(), Dg(), bu();
var wxr = "debug.breakpoint",
  Cxr = "debug.functionbreakpoint",
  Txr = "debug.databreakpoint",
  Exr = "debug.exceptionbreakpoint",
  Ixr = "debug.watchexpressions",
  K2m = "debug.chosenenvironment",
  Y2m = "debug.uxstate",
  Ixa = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.storageService = e, this.textFileService = t, this.uriIdentityService = n, this.logService = i, this.breakpoints = Qo(this, this.loadBreakpoints()), this.functionBreakpoints = Qo(this, this.loadFunctionBreakpoints()), this.exceptionBreakpoints = Qo(this, this.loadExceptionBreakpoints()), this.dataBreakpoints = Qo(this, this.loadDataBreakpoints()), this.watchExpressions = Qo(this, this.loadWatchExpressions()), this._register(e.onDidChangeValue(1, void 0, this._store)(r => {
        if (r.external) switch (r.key) {
          case wxr:
            return this.breakpoints.set(this.loadBreakpoints(), void 0);
          case Cxr:
            return this.functionBreakpoints.set(this.loadFunctionBreakpoints(), void 0);
          case Exr:
            return this.exceptionBreakpoints.set(this.loadExceptionBreakpoints(), void 0);
          case Txr:
            return this.dataBreakpoints.set(this.loadDataBreakpoints(), void 0);
          case Ixr:
            return this.watchExpressions.set(this.loadWatchExpressions(), void 0);
        }
      }));
    }
    loadDebugUxState() {
      return this.storageService.get(Y2m, 1, "default");
    }
    storeDebugUxState(e) {
      this.storageService.store(Y2m, e, 1, 1);
    }
    loadBreakpoints() {
      let e;
      try {
        e = JSON.parse(this.storageService.get(wxr, 1, "[]")).map(t => (t.uri = Ae.revive(t.uri), new Hz(t, this.textFileService, this.uriIdentityService, this.logService, t.id)));
      } catch {}
      return e || [];
    }
    loadFunctionBreakpoints() {
      let e;
      try {
        e = JSON.parse(this.storageService.get(Cxr, 1, "[]")).map(t => new Kae(t, t.id));
      } catch {}
      return e || [];
    }
    loadExceptionBreakpoints() {
      let e;
      try {
        e = JSON.parse(this.storageService.get(Exr, 1, "[]")).map(t => new Uot(t, t.id));
      } catch {}
      return e || [];
    }
    loadDataBreakpoints() {
      let e;
      try {
        e = JSON.parse(this.storageService.get(Txr, 1, "[]")).map(t => new nme(t, t.id));
      } catch {}
      return e || [];
    }
    loadWatchExpressions() {
      let e;
      try {
        e = JSON.parse(this.storageService.get(Ixr, 1, "[]")).map(t => new KR(t.name, t.id));
      } catch {}
      return e || [];
    }
    loadChosenEnvironments() {
      const e = JSON.parse(this.storageService.get(K2m, 1, "{}"));
      return qHg(e, t => typeof t == "string" ? {
        type: t
      } : t);
    }
    storeChosenEnvironments(e) {
      this.storageService.store(K2m, JSON.stringify(e), 1, 1);
    }
    storeWatchExpressions(e) {
      e.length ? this.storageService.store(Ixr, JSON.stringify(e.map(t => ({
        name: t.name,
        id: t.getId()
      }))), 1, 1) : this.storageService.remove(Ixr, 1);
    }
    storeBreakpoints(e) {
      const t = e.getBreakpoints();
      t.length ? this.storageService.store(wxr, JSON.stringify(t), 1, 1) : this.storageService.remove(wxr, 1);
      const n = e.getFunctionBreakpoints();
      n.length ? this.storageService.store(Cxr, JSON.stringify(n), 1, 1) : this.storageService.remove(Cxr, 1);
      const i = e.getDataBreakpoints().filter(s => s.canPersist);
      i.length ? this.storageService.store(Txr, JSON.stringify(i), 1, 1) : this.storageService.remove(Txr, 1);
      const r = e.getExceptionBreakpoints();
      r.length ? this.storageService.store(Exr, JSON.stringify(r), 1, 1) : this.storageService.remove(Exr, 1);
    }
  };
Ixa = re([C(0, _n), C(1, tm), C(2, xa), C(3, Gn)], Ixa), I();
var iCk = class {
  constructor(e) {}
  logDebugSessionStart(e, t) {}
  logDebugSessionStop(e, t) {}
};
I(), Ct();
var rCk = class {
  constructor(e) {
    this.contextKeyService = e, this.firstSessionStart = !0, this._onDidFocusSession = new be(), this._onDidFocusThread = new be(), this._onDidFocusStackFrame = new be(), this._onDidSelectExpression = new be(), this._onDidEvaluateLazyExpression = new be(), this._onWillUpdateViews = new be(), this._onDidChangeVisualization = new be(), this.visualized = new WeakMap(), this.preferredVisualizers = new Map(), e.bufferChangeEvents(() => {
      this.expressionSelectedContextKey = jbr.bindTo(e), this.loadedScriptsSupportedContextKey = hWp.bindTo(e), this.stepBackSupportedContextKey = vta.bindTo(e), this.focusedSessionIsAttach = zae.bindTo(e), this.focusedSessionIsNoDebug = PJt.bindTo(e), this.restartFrameSupportedContextKey = pWp.bindTo(e), this.stepIntoTargetsSupported = qbr.bindTo(e), this.jumpToCursorSupported = Vbr.bindTo(e), this.setVariableSupported = _ta.bindTo(e), this.setDataBreakpointAtByteSupported = zbr.bindTo(e), this.setExpressionSupported = bta.bindTo(e), this.multiSessionDebug = yWp.bindTo(e), this.terminateDebuggeeSupported = _Oe.bindTo(e), this.suspendDebuggeeSupported = IGn.bindTo(e), this.disassembleRequestSupported = Xbr.bindTo(e), this.focusedStackFrameHasInstructionPointerReference = kWp.bindTo(e);
    });
  }
  getId() {
    return "root";
  }
  get focusedSession() {
    return this._focusedSession;
  }
  get focusedThread() {
    return this._focusedThread;
  }
  get focusedStackFrame() {
    return this._focusedStackFrame;
  }
  setFocus(e, t, n, i) {
    const r = this._focusedStackFrame !== e,
      s = this._focusedSession !== n,
      o = this._focusedThread !== t;
    this._focusedStackFrame = e, this._focusedThread = t, this._focusedSession = n, this.contextKeyService.bufferChangeEvents(() => {
      this.loadedScriptsSupportedContextKey.set(!!n?.capabilities.supportsLoadedSourcesRequest), this.stepBackSupportedContextKey.set(!!n?.capabilities.supportsStepBack), this.restartFrameSupportedContextKey.set(!!n?.capabilities.supportsRestartFrame), this.stepIntoTargetsSupported.set(!!n?.capabilities.supportsStepInTargetsRequest), this.jumpToCursorSupported.set(!!n?.capabilities.supportsGotoTargetsRequest), this.setVariableSupported.set(!!n?.capabilities.supportsSetVariable), this.setDataBreakpointAtByteSupported.set(!!n?.capabilities.supportsDataBreakpointBytes), this.setExpressionSupported.set(!!n?.capabilities.supportsSetExpression), this.terminateDebuggeeSupported.set(!!n?.capabilities.supportTerminateDebuggee), this.suspendDebuggeeSupported.set(!!n?.capabilities.supportSuspendDebuggee), this.disassembleRequestSupported.set(!!n?.capabilities.supportsDisassembleRequest), this.focusedStackFrameHasInstructionPointerReference.set(!!e?.instructionPointerReference);
      const a = !!n && Qbr(n);
      this.focusedSessionIsAttach.set(a), this.focusedSessionIsNoDebug.set(!!n && !!n.configuration.noDebug);
    }), s && this._onDidFocusSession.fire(n), r ? this._onDidFocusStackFrame.fire({
      stackFrame: e,
      explicit: i,
      session: n
    }) : o && this._onDidFocusThread.fire({
      thread: t,
      explicit: i,
      session: n
    });
  }
  get onDidFocusSession() {
    return this._onDidFocusSession.event;
  }
  get onDidFocusThread() {
    return this._onDidFocusThread.event;
  }
  get onDidFocusStackFrame() {
    return this._onDidFocusStackFrame.event;
  }
  get onDidChangeVisualization() {
    return this._onDidChangeVisualization.event;
  }
  getSelectedExpression() {
    return this.selectedExpression;
  }
  setSelectedExpression(e, t) {
    this.selectedExpression = e ? {
      expression: e,
      settingWatch: t
    } : void 0, this.expressionSelectedContextKey.set(!!e), this._onDidSelectExpression.fire(this.selectedExpression);
  }
  get onDidSelectExpression() {
    return this._onDidSelectExpression.event;
  }
  get onDidEvaluateLazyExpression() {
    return this._onDidEvaluateLazyExpression.event;
  }
  updateViews() {
    this._onWillUpdateViews.fire();
  }
  get onWillUpdateViews() {
    return this._onWillUpdateViews.event;
  }
  isMultiSessionView() {
    return !!this.multiSessionDebug.get();
  }
  setMultiSessionView(e) {
    this.multiSessionDebug.set(e);
  }
  setVisualizedExpression(e, t) {
    const n = this.visualized.get(e) || e,
      i = this.getPreferredVisualizedKey(e);
    t ? (this.visualized.set(e, t), this.preferredVisualizers.set(i, t.treeId)) : (this.visualized.delete(e), this.preferredVisualizers.delete(i)), this._onDidChangeVisualization.fire({
      original: n,
      replacement: t || e
    });
  }
  getVisualizedExpression(e) {
    return this.visualized.get(e) || this.preferredVisualizers.get(this.getPreferredVisualizedKey(e));
  }
  async evaluateLazyExpression(e) {
    await e.evaluateLazy(), this._onDidEvaluateLazyExpression.fire(e);
  }
  getPreferredVisualizedKey(e) {
    return JSON.stringify([e.name, e.type, !!e.memoryReference].join("\0"));
  }
};
I(), gn(), Ct(), we(), Zp(), Ls(), Dv(), El(), ut(), ni(), wi(), Sn(), dn(), jc(), nt(), F3(), tc(), pr(), I(), dn();
var xxa = class {
  constructor(e, t) {
    this.breakpointContribution = e, this.contextKeyService = t, this.breakpointsWhen = typeof e.when == "string" ? he.deserialize(e.when) : void 0;
  }
  get language() {
    return this.breakpointContribution.language;
  }
  get enabled() {
    return !this.breakpointsWhen || this.contextKeyService.contextMatchesRules(this.breakpointsWhen);
  }
};
xxa = re([C(1, Tn)], xxa), I(), ut(), Ir(), Sn(), tj(), I(), ut();
function X2m(e) {
  e.pattern = e.pattern || "^(?!.*\\$\\{(env|config|command)\\.)", e.patternErrorMessage = e.patternErrorMessage || k(12324, null);
}
L_(), Qt(), hi(), _4(), jr(), dn(), bu();
var Axa = class {
  constructor(e, t, n, i, r, s, o, a, c) {
    this.adapterManager = e, this.configurationService = i, this.resourcePropertiesService = r, this.configurationResolverService = s, this.environmentService = o, this.debugService = a, this.contextKeyService = c, this.mergedExtensionDescriptions = [], this.debuggerContribution = {
      type: t.type
    }, this.merge(t, n), this.debuggerWhen = typeof this.debuggerContribution.when == "string" ? he.deserialize(this.debuggerContribution.when) : void 0, this.debuggerHiddenWhen = typeof this.debuggerContribution.hiddenWhen == "string" ? he.deserialize(this.debuggerContribution.hiddenWhen) : void 0;
  }
  merge(e, t) {
    function n(i, r, s, o = 0) {
      return up(i) ? (up(r) && Object.keys(r).forEach(a => {
        a !== "__proto__" && (up(i[a]) && up(r[a]) ? n(i[a], r[a], s, o + 1) : a in i ? s && (o === 0 && a === "type" || (i[a] = r[a])) : i[a] = r[a]);
      }), i) : r;
    }
    this.mergedExtensionDescriptions.indexOf(t) < 0 && (this.mergedExtensionDescriptions.push(t), n(this.debuggerContribution, e, t.isBuiltin), Dxy(e) && (this.mainExtensionDescription = t));
  }
  async startDebugging(e, t) {
    const n = this.debugService.getModel().getSession(t);
    return await this.debugService.startDebugging(void 0, e, {
      parentSession: n
    }, void 0);
  }
  async createDebugAdapter(e) {
    await this.adapterManager.activateDebuggers("onDebugAdapterProtocolTracker", this.type);
    const t = this.adapterManager.createDebugAdapter(e);
    if (t) return Promise.resolve(t);
    throw new Error(k(6104, null, this.type));
  }
  async substituteVariables(e, t) {
    const n = await this.adapterManager.substituteVariables(this.type, e, t);
    return await this.configurationResolverService.resolveWithInteractionReplace(e, n, "launch", this.variables, n.__configurationTarget);
  }
  runInTerminal(e, t) {
    return this.adapterManager.runInTerminal(this.type, e, t);
  }
  get label() {
    return this.debuggerContribution.label || this.debuggerContribution.type;
  }
  get type() {
    return this.debuggerContribution.type;
  }
  get variables() {
    return this.debuggerContribution.variables;
  }
  get configurationSnippets() {
    return this.debuggerContribution.configurationSnippets;
  }
  get languages() {
    return this.debuggerContribution.languages;
  }
  get when() {
    return this.debuggerWhen;
  }
  get hiddenWhen() {
    return this.debuggerHiddenWhen;
  }
  get enabled() {
    return !this.debuggerWhen || this.contextKeyService.contextMatchesRules(this.debuggerWhen);
  }
  get isHiddenFromDropdown() {
    return this.debuggerHiddenWhen ? this.contextKeyService.contextMatchesRules(this.debuggerHiddenWhen) : !1;
  }
  get strings() {
    return this.debuggerContribution.strings ?? this.debuggerContribution.uiMessages;
  }
  interestedInLanguage(e) {
    return !!(this.languages && this.languages.indexOf(e) >= 0);
  }
  hasInitialConfiguration() {
    return !!this.debuggerContribution.initialConfigurations;
  }
  hasDynamicConfigurationProviders() {
    return this.debugService.getConfigurationManager().hasDebugConfigurationProvider(this.type, Oxt.Dynamic);
  }
  hasConfigurationProvider() {
    return this.debugService.getConfigurationManager().hasDebugConfigurationProvider(this.type);
  }
  getInitialConfigurationContent(e) {
    let t = this.debuggerContribution.initialConfigurations || [];
    e && (t = t.concat(e));
    const n = this.resourcePropertiesService.getEOL(Ae.from({
        scheme: ft.untitled,
        path: "1"
      })) === `\r
` ? `\r
` : `
`,
      i = JSON.stringify(t, null, "	").split(`
`).map(l => "	" + l).join(n).trim(),
      r = k(6105, null),
      s = k(6106, null),
      o = k(6107, null, "https://go.microsoft.com/fwlink/?linkid=830387");
    let a = ["{", `	// ${r}`, `	// ${s}`, `	// ${o}`, '	"version": "0.2.0",', `	"configurations": ${i}`, "}"].join(n);
    const c = this.configurationService.getValue();
    return c.editor && c.editor.insertSpaces && (a = a.replace(new RegExp("	", "g"), " ".repeat(c.editor.tabSize))), Promise.resolve(a);
  }
  getMainExtensionDescriptor() {
    return this.mainExtensionDescription || this.mergedExtensionDescriptions[0];
  }
  getCustomTelemetryEndpoint() {
    const e = this.debuggerContribution.aiKey;
    if (!e) return;
    const t = oEe(this.environmentService.remoteAuthority) !== "other";
    return {
      id: `${this.getMainExtensionDescriptor().publisher}.${this.type}`,
      aiKey: e,
      sendErrorTelemetry: t
    };
  }
  getSchemaAttributes(e) {
    return this.debuggerContribution.configurationAttributes ? Object.keys(this.debuggerContribution.configurationAttributes).map(t => {
      const n = `${this.type}:${t}`,
        i = `${this.type}:${t}:platform`,
        r = this.debuggerContribution.configurationAttributes[t],
        s = ["name", "type", "request"];
      r.required = r.required && r.required.length ? s.concat(r.required) : s, r.additionalProperties = !1, r.type = "object", r.properties || (r.properties = {});
      const o = r.properties;
      o.type = {
        enum: [this.type],
        enumDescriptions: [this.label],
        description: k(6108, null),
        pattern: "^(?!node2)",
        deprecationMessage: this.debuggerContribution.deprecated || (this.enabled ? void 0 : wWp(this.type)),
        doNotSuggest: !!this.debuggerContribution.deprecated,
        errorMessage: k(6109, null),
        patternErrorMessage: k(6110, null)
      }, o.request = {
        enum: [t],
        description: k(6111, null)
      };
      for (const c in e.common.properties) o[c] = {
        $ref: `#/definitions/common/properties/${c}`
      };
      Object.keys(o).forEach(c => {
        X2m(o[c]);
      }), e[n] = {
        ...r
      }, e[i] = {
        type: "object",
        additionalProperties: !1,
        properties: Bos(o, c => c !== "type" && c !== "request" && c !== "name")
      };
      const a = {
        ...r
      };
      return a.properties = {
        ...o,
        windows: {
          $ref: `#/definitions/${i}`,
          description: k(6112, null)
        },
        osx: {
          $ref: `#/definitions/${i}`,
          description: k(6113, null)
        },
        linux: {
          $ref: `#/definitions/${i}`,
          description: k(6114, null)
        }
      }, a;
    }) : null;
  }
};
Axa = re([C(3, qt), C(4, Mnt), C(5, _z), C(6, nr), C(7, nu), C(8, Tn)], Axa), I(), ut(), I(), ut();
var Rxa = k(12308, null),
  Mxa = k(12309, null),
  Z2m = k(12310, null),
  Q2m = k(12311, null),
  J2m = {
    definitions: {
      inputs: {
        type: "array",
        description: k(12312, null),
        items: {
          oneOf: [{
            type: "object",
            required: ["id", "type", "description"],
            additionalProperties: !1,
            properties: {
              id: {
                type: "string",
                description: Rxa
              },
              type: {
                type: "string",
                description: Mxa,
                enum: ["promptString"],
                enumDescriptions: [k(12313, null)]
              },
              description: {
                type: "string",
                description: Z2m
              },
              default: {
                type: "string",
                description: Q2m
              },
              password: {
                type: "boolean",
                description: k(12314, null)
              }
            }
          }, {
            type: "object",
            required: ["id", "type", "description", "options"],
            additionalProperties: !1,
            properties: {
              id: {
                type: "string",
                description: Rxa
              },
              type: {
                type: "string",
                description: Mxa,
                enum: ["pickString"],
                enumDescriptions: [k(12315, null)]
              },
              description: {
                type: "string",
                description: Z2m
              },
              default: {
                type: "string",
                description: Q2m
              },
              options: {
                type: "array",
                description: k(12316, null),
                items: {
                  oneOf: [{
                    type: "string"
                  }, {
                    type: "object",
                    required: ["value"],
                    additionalProperties: !1,
                    properties: {
                      label: {
                        type: "string",
                        description: k(12317, null)
                      },
                      value: {
                        type: "string",
                        description: k(12318, null)
                      }
                    }
                  }]
                }
              }
            }
          }, {
            type: "object",
            required: ["id", "type", "command"],
            additionalProperties: !1,
            properties: {
              id: {
                type: "string",
                description: Rxa
              },
              type: {
                type: "string",
                description: Mxa,
                enum: ["command"],
                enumDescriptions: [k(12319, null)]
              },
              command: {
                type: "string",
                description: k(12320, null)
              },
              args: {
                oneOf: [{
                  type: "object",
                  description: k(12321, null)
                }, {
                  type: "array",
                  description: k(12322, null)
                }, {
                  type: "string",
                  description: k(12323, null)
                }]
              }
            }
          }]
        }
      }
    }
  };
we(), wm(), pr();
var sCk = Iw.registerExtensionPoint({
    extensionPoint: "debuggers",
    defaultExtensionKind: ["workspace"],
    jsonSchema: {
      description: k(6125, null),
      type: "array",
      defaultSnippets: [{
        body: [{
          type: ""
        }]
      }],
      items: {
        additionalProperties: !1,
        type: "object",
        defaultSnippets: [{
          body: {
            type: "",
            program: "",
            runtime: ""
          }
        }],
        properties: {
          type: {
            description: k(6126, null),
            type: "string"
          },
          label: {
            description: k(6127, null),
            type: "string"
          },
          program: {
            description: k(6128, null),
            type: "string"
          },
          args: {
            description: k(6129, null),
            type: "array"
          },
          runtime: {
            description: k(6130, null),
            type: "string"
          },
          runtimeArgs: {
            description: k(6131, null),
            type: "array"
          },
          variables: {
            description: k(6132, null),
            type: "object"
          },
          initialConfigurations: {
            description: k(6133, null),
            type: ["array", "string"]
          },
          languages: {
            description: k(6134, null),
            type: "array"
          },
          configurationSnippets: {
            description: k(6135, null),
            type: "array"
          },
          configurationAttributes: {
            description: k(6136, null),
            type: "object"
          },
          when: {
            description: k(6137, null),
            type: "string",
            default: ""
          },
          hiddenWhen: {
            description: k(6138, null),
            type: "string",
            default: ""
          },
          deprecated: {
            description: k(6139, null),
            type: "string",
            default: ""
          },
          windows: {
            description: k(6140, null),
            type: "object",
            properties: {
              runtime: {
                description: k(6141, null),
                type: "string"
              }
            }
          },
          osx: {
            description: k(6142, null),
            type: "object",
            properties: {
              runtime: {
                description: k(6143, null),
                type: "string"
              }
            }
          },
          linux: {
            description: k(6144, null),
            type: "object",
            properties: {
              runtime: {
                description: k(6145, null),
                type: "string"
              }
            }
          },
          strings: {
            description: k(6146, null),
            type: "object",
            properties: {
              unverifiedBreakpoints: {
                description: k(6147, null),
                type: "string"
              }
            }
          }
        }
      }
    }
  }),
  oCk = Iw.registerExtensionPoint({
    extensionPoint: "breakpoints",
    jsonSchema: {
      description: k(6148, null),
      type: "array",
      defaultSnippets: [{
        body: [{
          language: ""
        }]
      }],
      items: {
        type: "object",
        additionalProperties: !1,
        defaultSnippets: [{
          body: {
            language: ""
          }
        }],
        properties: {
          language: {
            description: k(6149, null),
            type: "string"
          },
          when: {
            description: k(6150, null),
            type: "string",
            default: ""
          }
        }
      }
    }
  }),
  eOm = {
    type: "object",
    description: k(6151, null),
    properties: {
      hidden: {
        type: "boolean",
        default: !1,
        description: k(6152, null)
      },
      group: {
        type: "string",
        default: "",
        description: k(6153, null)
      },
      order: {
        type: "number",
        default: 1,
        description: k(6154, null)
      }
    },
    default: {
      hidden: !1,
      group: "",
      order: 1
    }
  },
  tOm = {
    name: "Compound",
    configurations: []
  },
  Krn = {
    id: QJt,
    type: "object",
    title: k(6155, null),
    allowTrailingCommas: !0,
    allowComments: !0,
    required: [],
    default: {
      version: "0.2.0",
      configurations: [],
      compounds: []
    },
    properties: {
      version: {
        type: "string",
        description: k(6156, null),
        default: "0.2.0"
      },
      configurations: {
        type: "array",
        description: k(6157, null),
        items: {
          defaultSnippets: [],
          type: "object",
          oneOf: []
        }
      },
      compounds: {
        type: "array",
        description: k(6158, null),
        items: {
          type: "object",
          required: ["name", "configurations"],
          properties: {
            name: {
              type: "string",
              description: k(6159, null)
            },
            presentation: eOm,
            configurations: {
              type: "array",
              default: [],
              items: {
                oneOf: [{
                  enum: [],
                  description: k(6160, null)
                }, {
                  type: "object",
                  required: ["name"],
                  properties: {
                    name: {
                      enum: [],
                      description: k(6161, null)
                    },
                    folder: {
                      enum: [],
                      description: k(6162, null)
                    }
                  }
                }]
              },
              description: k(6163, null)
            },
            stopAll: {
              type: "boolean",
              default: !1,
              description: k(6164, null)
            },
            preLaunchTask: {
              type: "string",
              default: "",
              description: k(6165, null)
            }
          },
          default: tOm
        },
        default: [tOm]
      },
      inputs: J2m.definitions.inputs
    }
  },
  aCk = class extends Ee {
    constructor() {
      super(...arguments), this.type = "table";
    }
    shouldRender(e) {
      return !!e.contributes?.debuggers;
    }
    render(e) {
      const t = e.contributes?.debuggers || [];
      if (!t.length) return {
        data: {
          headers: [],
          rows: []
        },
        dispose: () => {}
      };
      const n = [k(6166, null), k(6167, null)],
        i = t.map(r => [r.label ?? "", r.type]);
      return {
        data: {
          headers: n,
          rows: i
        },
        dispose: () => {}
      };
    }
  };
yn.as(TL.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "debuggers",
  label: k(6168, null),
  access: {
    canToggle: !1
  },
  renderer: new uc(aCk)
}), $i(), jr(), mc(), Nd();