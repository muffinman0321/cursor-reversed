var o0I = ["quick-fix", "codicon", "terminal-command-decoration", "xterm-decoration"],
  _Zc = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u) {
      super(), this._aliases = t, this._capabilities = e, this._accessibilitySignalService = n, this._actionWidgetService = i, this._commandService = r, this._configurationService = s, this._extensionService = o, this._labelService = a, this._openerService = l, this._telemetryService = c, this._quickFixService = u, this._commandListeners = new Map(), this._decoration = this._register(new ei()), this._decorationDisposables = this._register(new ei()), this._registeredSelectors = new Set(), this._didRun = !1, this._onDidRequestRerunCommand = this._register(new Ze()), this.onDidRequestRerunCommand = this._onDidRequestRerunCommand.event, this._onDidUpdateQuickFixes = this._register(new Ze()), this.onDidUpdateQuickFixes = this._onDidUpdateQuickFixes.event, this._capabilities.get(2) ? this._registerCommandHandlers() : this._register(this._capabilities.onDidAddCapabilityType(h => {
        h === 2 && this._registerCommandHandlers();
      })), this._register(this._quickFixService.onDidRegisterProvider(h => this.registerCommandFinishedListener(l0I(h))));
      for (const h of this._quickFixService.commandSelectors) this.registerCommandSelector(h);
      this._register(this._quickFixService.onDidRegisterCommandSelector(h => this.registerCommandSelector(h))), this._register(this._quickFixService.onDidUnregisterProvider(h => this._commandListeners.delete(h)));
    }
    activate(t) {
      this._terminal = t;
    }
    showMenu() {
      if (!this._currentRenderContext) return;
      const t = this._currentRenderContext.quickFixes.map(i => new c0I(i, i.type, i.source, i.label, i.kind)),
        e = {
          allActions: t,
          hasAutoFix: !1,
          hasAIFix: !1,
          allAIFixes: !1,
          validActions: t,
          dispose: () => {}
        },
        n = {
          onSelect: async i => {
            i.action?.run(), this._actionWidgetService.hide();
          },
          onHide: () => {
            this._terminal?.focus();
          }
        };
      this._actionWidgetService.show("quickFixWidget", !1, u0I(e.validActions, !0), n, this._currentRenderContext.anchor, this._currentRenderContext.parentElement);
    }
    registerCommandSelector(t) {
      if (this._registeredSelectors.has(t.id)) return;
      const e = t.commandLineMatcher.toString(),
        n = this._commandListeners.get(e) || [];
      n.push({
        id: t.id,
        type: "unresolved",
        commandLineMatcher: t.commandLineMatcher,
        outputMatcher: t.outputMatcher,
        commandExitResult: t.commandExitResult,
        kind: t.kind
      }), this._registeredSelectors.add(t.id), this._commandListeners.set(e, n);
    }
    registerCommandFinishedListener(t) {
      const e = t.commandLineMatcher.toString();
      let n = this._commandListeners.get(e) || [];
      n = n.filter(i => i.id !== t.id), n.push(t), this._commandListeners.set(e, n);
    }
    _registerCommandHandlers() {
      const t = this._terminal,
        e = this._capabilities.get(2);
      !t || !e || this._register(e.onCommandFinished(async n => await this._resolveQuickFixes(n, this._aliases)));
    }
    async _resolveQuickFixes(t, e) {
      const n = this._terminal;
      if (!n || t.wasReplayed) return;
      t.command !== "" && this._lastQuickFixId && this._disposeQuickFix(t, this._lastQuickFixId);
      const i = async (s, o) => {
          if (o === void 0) return;
          const a = s.id;
          return await this._extensionService.activateByEvent(`onTerminalQuickFixRequest:${a}`), this._quickFixService.providers.get(a)?.provideTerminalQuickFixes(t, o, {
            type: "resolved",
            commandLineMatcher: s.commandLineMatcher,
            outputMatcher: s.outputMatcher,
            commandExitResult: s.commandExitResult,
            kind: s.kind,
            id: s.id
          }, new Al().token);
        },
        r = await a0I(e, n, t, this._commandListeners, this._commandService, this._openerService, this._labelService, this._onDidRequestRerunCommand, i);
      r && (this._quickFixes = r, this._lastQuickFixId = this._quickFixes[0].id, this._registerQuickFixDecoration(), this._onDidUpdateQuickFixes.fire({
        command: t,
        actions: this._quickFixes
      }), this._quickFixes = void 0);
    }
    _disposeQuickFix(t, e) {
      this._decoration.clear(), this._decorationDisposables.clear(), this._onDidUpdateQuickFixes.fire({
        command: t,
        actions: this._quickFixes
      }), this._quickFixes = void 0, this._lastQuickFixId = void 0, this._didRun = !1;
    }
    _registerQuickFixDecoration() {
      if (!this._terminal) return;
      this._decoration.clear(), this._decorationDisposables.clear();
      const t = this._quickFixes;
      if (!t || t.length === 0) return;
      const e = this._terminal.registerMarker();
      if (!e) return;
      const n = this._decoration.value = this._terminal.registerDecoration({
        marker: e,
        width: 2,
        layer: "top"
      });
      if (!n) return;
      const i = this._decorationDisposables.value = new Pt();
      i.add(n.onRender(r => {
        const s = r.getBoundingClientRect(),
          o = {
            x: s.x,
            y: s.y,
            width: s.width,
            height: s.height
          };
        if (r.classList.contains("quick-fix")) {
          this._currentRenderContext && (this._currentRenderContext.anchor = o);
          return;
        }
        r.classList.add(...o0I);
        const a = t.every(c => c.kind === "explain");
        a && r.classList.add("explainOnly"), r.classList.add(...ni.asClassNameArray(a ? yt.sparkle : yt.lightBulb)), mys(this._configurationService, r), this._accessibilitySignalService.playSignal(Nb.terminalQuickFix);
        const l = r.closest(".xterm")?.parentElement;
        l && (this._currentRenderContext = {
          quickFixes: t,
          anchor: o,
          parentElement: l
        }, i.add(si(r, Mr.CLICK, () => this.showMenu())));
      })), i.add(n.onDispose(() => this._currentRenderContext = void 0));
    }
  };
_Zc = Ae([F(2, Fx), F(3, PHe), F(4, sr), F(5, fi), F(6, nd), F(7, Kp), F(8, oc), F(9, Ov), F(10, z7c)], _Zc);
async function a0I(t, e, n, i, r, s, o, a, l) {
  const c = new Set(),
    u = new Set(),
    d = [],
    h = n.command;
  for (const p of i.values()) for (const f of p) {
    if (f.commandExitResult === "success" && n.exitCode !== 0 || f.commandExitResult === "error" && n.exitCode === 0) continue;
    let g;
    if (f.type === "resolved") g = await f.getQuickFixes(n, Trg(e.buffer.active, n, e.cols, f.outputMatcher), f, new Al().token);else if (f.type === "unresolved") {
      if (!l) throw new Error("No resolved fix provider");
      g = await l(f, f.outputMatcher ? Trg(e.buffer.active, n, e.cols, f.outputMatcher) : void 0);
    } else if (f.type === "internal") {
      const _ = h.match(f.commandLineMatcher);
      if (!_) continue;
      const b = f.outputMatcher;
      let y;
      if (b && (y = n.getOutputMatch(b)), !y) continue;
      const S = {
        commandLineMatch: _,
        outputMatch: y,
        commandLine: n.command
      };
      g = f.getQuickFixes(S);
    }
    if (g) for (const _ of Tte(g)) {
      let b;
      if ("type" in _) {
        switch (_.type) {
          case qU.TerminalCommand:
            {
              const y = _;
              if (c.has(y.terminalCommand)) continue;
              c.add(y.terminalCommand);
              const S = D(10803, null, y.terminalCommand);
              b = {
                type: qU.TerminalCommand,
                kind: f.kind,
                class: void 0,
                source: _.source,
                id: _.id,
                label: S,
                enabled: !0,
                run: () => {
                  a?.fire({
                    command: y.terminalCommand,
                    shouldExecute: y.shouldExecute ?? !0
                  });
                },
                tooltip: S,
                command: y.terminalCommand,
                shouldExecute: y.shouldExecute
              };
              break;
            }
          case qU.Opener:
            {
              const y = _;
              if (!y.uri) return;
              if (u.has(y.uri.toString())) continue;
              u.add(y.uri.toString());
              const k = y.uri.scheme === Mt.http || y.uri.scheme === Mt.https ? encodeURI(y.uri.toString(!0)) : o.getUriLabel(y.uri),
                w = D(10804, null, k);
              b = {
                source: _.source,
                id: _.id,
                label: w,
                type: qU.Opener,
                kind: f.kind,
                class: void 0,
                enabled: !0,
                run: () => s.open(y.uri),
                tooltip: w,
                uri: y.uri
              };
              break;
            }
          case qU.Port:
            {
              const y = _;
              b = {
                source: "builtin",
                type: y.type,
                kind: f.kind,
                id: y.id,
                label: y.label,
                class: y.class,
                enabled: y.enabled,
                run: () => {
                  y.run();
                },
                tooltip: y.tooltip
              };
              break;
            }
          case qU.VscodeCommand:
            {
              const y = _;
              b = {
                source: _.source,
                type: y.type,
                kind: f.kind,
                id: y.id,
                label: y.title,
                class: void 0,
                enabled: !0,
                run: () => r.executeCommand(y.id),
                tooltip: y.title
              };
              break;
            }
        }
        b && d.push(b);
      }
    }
  }
  return d.length > 0 ? d : void 0;
}
function l0I(t) {
  return {
    id: t.selector.id,
    type: "resolved",
    commandLineMatcher: t.selector.commandLineMatcher,
    outputMatcher: t.selector.outputMatcher,
    commandExitResult: t.selector.commandExitResult,
    kind: t.selector.kind,
    getQuickFixes: t.provider.provideTerminalQuickFixes
  };
}
var c0I = class {
  constructor(t, e, n, i, r = "fix") {
    this.action = t, this.type = e, this.source = n, this.title = i, this.kind = r, this.disabled = !1;
  }
};
function u0I(t, e) {
  const n = [];
  n.push({
    kind: "header",
    group: {
      kind: dS.QuickFix,
      title: D(10805, null)
    }
  });
  for (const i of e ? t : t.filter(r => !!r.action)) !i.disabled && i.action && n.push({
    kind: "action",
    item: i,
    group: {
      kind: dS.QuickFix,
      icon: d0I(i),
      title: i.action.label
    },
    disabled: !1,
    label: i.title
  });
  return n;
}
function d0I(t) {
  if (t.kind === "explain") return yt.sparkle;
  switch (t.type) {
    case qU.Opener:
      if ("uri" in t.action && t.action.uri) return t.action.uri.scheme === Mt.http || t.action.uri.scheme === Mt.https ? yt.linkExternal : yt.goToFile;
    case qU.TerminalCommand:
      return yt.run;
    case qU.Port:
      return yt.debugDisconnect;
    case qU.VscodeCommand:
      return yt.lightbulb;
  }
}
E(), Sn(), Lt();
var bZc = /git/,
  h0I = /and can be fast-forwarded/,
  NLb = /git\s+push/,
  p0I = /error: did you mean `--(.+)` \(with two dashes\)\?/,
  m0I = /(?:(most similar commands? (is|are)))/,
  f0I = /(?:address already in use (?:0\.0\.0\.0|127\.0\.0\.1|localhost|::):|Unable to bind [^ ]*:|can't listen on port |listen EADDRINUSE [^ ]*:)(?<portNumber>\d{4,5})/,
  g0I = /git push --set-upstream origin (?<branchName>[^\s]+)/,
  v0I = /remote:\s*(?<link>https:\/\/github\.com\/.+\/.+\/pull\/new\/.+)/,
  LLb = /Suggestion \[General\]:/,
  OLb = /Suggestion \[cmd-not-found\]:/;
function _0I() {
  return {
    id: "Git Similar",
    type: "internal",
    commandLineMatcher: bZc,
    outputMatcher: {
      lineMatcher: m0I,
      anchor: "bottom",
      offset: 0,
      length: 10
    },
    commandExitResult: "error",
    getQuickFixes: t => {
      const e = t.outputMatch?.regexMatch[0];
      if (!e || !t.outputMatch) return;
      const n = [],
        i = t.outputMatch.outputLines.findIndex(s => s.includes(e)) + 1,
        r = t.outputMatch.outputLines.map(s => s.trim());
      for (let s = i; s < r.length; s++) {
        const o = r[s];
        o && n.push({
          id: "Git Similar",
          type: qU.TerminalCommand,
          terminalCommand: t.commandLine.replace(/git\s+[^\s]+/, () => `git ${o}`),
          shouldExecute: !0,
          source: "builtin"
        });
      }
      return n;
    }
  };
}
function b0I() {
  return {
    id: "Git Fast Forward Pull",
    type: "internal",
    commandLineMatcher: bZc,
    outputMatcher: {
      lineMatcher: h0I,
      anchor: "bottom",
      offset: 0,
      length: 8
    },
    commandExitResult: "success",
    getQuickFixes: t => ({
      type: qU.TerminalCommand,
      id: "Git Fast Forward Pull",
      terminalCommand: "git pull",
      shouldExecute: !0,
      source: "builtin"
    })
  };
}
function y0I() {
  return {
    id: "Git Two Dashes",
    type: "internal",
    commandLineMatcher: bZc,
    outputMatcher: {
      lineMatcher: p0I,
      anchor: "bottom",
      offset: 0,
      length: 2
    },
    commandExitResult: "error",
    getQuickFixes: t => {
      const e = t?.outputMatch?.regexMatch?.[1];
      if (e) return {
        type: qU.TerminalCommand,
        id: "Git Two Dashes",
        terminalCommand: t.commandLine.replace(` -${e}`, () => ` --${e}`),
        shouldExecute: !0,
        source: "builtin"
      };
    }
  };
}
function S0I(t) {
  return {
    id: "Free Port",
    type: "internal",
    commandLineMatcher: /.+/,
    outputMatcher: {
      lineMatcher: f0I,
      anchor: "bottom",
      offset: 0,
      length: 30
    },
    commandExitResult: "error",
    getQuickFixes: e => {
      const n = e?.outputMatch?.regexMatch?.groups?.portNumber;
      if (!n) return;
      const i = D(10807, null, n);
      return {
        type: qU.Port,
        class: void 0,
        tooltip: i,
        id: "Free Port",
        label: i,
        enabled: !0,
        source: "builtin",
        run: () => t(n, e.commandLine)
      };
    }
  };
}
function k0I() {
  return {
    id: "Git Push Set Upstream",
    type: "internal",
    commandLineMatcher: NLb,
    outputMatcher: {
      lineMatcher: g0I,
      anchor: "bottom",
      offset: 0,
      length: 8
    },
    commandExitResult: "error",
    getQuickFixes: t => {
      const e = t.outputMatch,
        n = "git push --set-upstream origin ${group:branchName}";
      if (!e) return;
      const i = e.regexMatch.groups;
      if (!i) return;
      const r = [];
      let s = n;
      for (const [o, a] of Object.entries(i)) {
        const l = `\${group:${o}}`;
        if (!n.includes(l)) return [];
        s = s.replaceAll(l, () => a);
      }
      if (s) return r.push({
        type: qU.TerminalCommand,
        id: "Git Push Set Upstream",
        terminalCommand: s,
        shouldExecute: !0,
        source: "builtin"
      }), r;
    }
  };
}
function w0I() {
  return {
    id: "Git Create Pr",
    type: "internal",
    commandLineMatcher: NLb,
    outputMatcher: {
      lineMatcher: v0I,
      anchor: "bottom",
      offset: 4,
      length: 12
    },
    commandExitResult: "success",
    getQuickFixes: t => {
      const e = t?.outputMatch?.regexMatch?.groups?.link?.trimEnd();
      return e ? {
        id: "Git Create Pr",
        label: D(10808, null, e),
        enabled: !0,
        type: qU.Opener,
        uri: st.parse(e),
        source: "builtin"
      } : void 0;
    }
  };
}
function C0I() {
  return {
    id: "Pwsh General Error",
    type: "internal",
    commandLineMatcher: /.+/,
    outputMatcher: {
      lineMatcher: LLb,
      anchor: "bottom",
      offset: 0,
      length: 10
    },
    commandExitResult: "error",
    getQuickFixes: t => {
      const e = t.outputMatch?.regexMatch.input?.split(`
`);
      if (!e) return;
      let n = 0,
        i = !1;
      for (; n < e.length; n++) if (e[n].match(LLb)) {
        i = !0;
        break;
      }
      if (!i) return;
      const r = e[n + 1].match(/The most similar commands are: (?<values>.+)./)?.groups?.values?.split(", ");
      if (!r) return;
      const s = [];
      for (const o of r) s.push({
        id: "Pwsh General Error",
        type: qU.TerminalCommand,
        terminalCommand: o,
        source: "builtin"
      });
      return s;
    }
  };
}
function T0I() {
  return {
    id: "Unix Command Not Found",
    type: "internal",
    commandLineMatcher: /.+/,
    outputMatcher: {
      lineMatcher: OLb,
      anchor: "bottom",
      offset: 0,
      length: 10
    },
    commandExitResult: "error",
    getQuickFixes: t => {
      const e = t.outputMatch?.regexMatch.input?.split(`
`);
      if (!e) return;
      let n = 0,
        i = !1;
      for (; n < e.length; n++) if (e[n].match(OLb)) {
        i = !0;
        break;
      }
      if (!i) return;
      const r = [];
      let s = !1;
      for (; n < e.length; n++) {
        const o = e[n].trim();
        if (o.length === 0) break;
        const a = o.match(/You also have .+ installed, you can run '(?<command>.+)' instead./)?.groups?.command;
        if (a) {
          r.push({
            id: "Pwsh Unix Command Not Found Error",
            type: qU.TerminalCommand,
            terminalCommand: a,
            source: "builtin"
          }), s = !1;
          continue;
        }
        if (o.match(/Command '.+' not found, but can be installed with:/)) {
          s = !0;
          continue;
        }
        s && r.push({
          id: "Pwsh Unix Command Not Found Error",
          type: qU.TerminalCommand,
          terminalCommand: o.trim(),
          source: "builtin"
        });
      }
      return r;
    }
  };
}
E(), qt(), Ve(), Lt(), id(), d5();
var E0I = class extends at {
    constructor() {
      super(), this._selectors = new Map(), this._providers = new Map(), this._pendingProviders = new Map(), this._onDidRegisterProvider = this._register(new Ze()), this.onDidRegisterProvider = this._onDidRegisterProvider.event, this._onDidRegisterCommandSelector = this._register(new Ze()), this.onDidRegisterCommandSelector = this._onDidRegisterCommandSelector.event, this._onDidUnregisterProvider = this._register(new Ze()), this.onDidUnregisterProvider = this._onDidUnregisterProvider.event, this.extensionQuickFixes = new Promise(t => {
        this._register(I0I.setHandler(e => {
          t(e.filter(n => nlt(n.description, "terminalQuickFixProvider")).map(n => n.value ? n.value.map(i => ({
            ...i,
            extensionIdentifier: n.description.identifier.value
          })) : []).flat());
        }));
      }), this.extensionQuickFixes.then(t => {
        for (const e of t) this.registerCommandSelector(e);
      });
    }
    get providers() {
      return this._providers;
    }
    get commandSelectors() {
      return this._selectors.values();
    }
    registerCommandSelector(t) {
      this._selectors.set(t.id, t), this._onDidRegisterCommandSelector.fire(t);
      const e = this._pendingProviders.get(t.id);
      e && (this._pendingProviders.delete(t.id), this._providers.set(t.id, e), this._onDidRegisterProvider.fire({
        selector: t,
        provider: e
      }));
    }
    registerQuickFixProvider(t, e) {
      let n = !1;
      return this.extensionQuickFixes.then(() => {
        if (n) return;
        const i = this._selectors.get(t);
        i ? (this._providers.set(t, e), this._onDidRegisterProvider.fire({
          selector: i,
          provider: e
        })) : this._pendingProviders.set(t, e);
      }), On(() => {
        n = !0, this._providers.delete(t), this._pendingProviders.delete(t);
        const i = this._selectors.get(t);
        i && (this._selectors.delete(t), this._onDidUnregisterProvider.fire(i.id));
      });
    }
  },
  I0I = vI.registerExtensionPoint({
    extensionPoint: "terminalQuickFixes",
    defaultExtensionKind: ["workspace"],
    activationEventsGenerator: function* (t) {
      for (const e of t ?? []) yield `onTerminalQuickFixRequest:${e.id}`;
    },
    jsonSchema: {
      description: D(10809, null),
      type: "array",
      items: {
        type: "object",
        additionalProperties: !1,
        required: ["id", "commandLineMatcher", "outputMatcher", "commandExitResult"],
        defaultSnippets: [{
          body: {
            id: "$1",
            commandLineMatcher: "$2",
            outputMatcher: "$3",
            exitStatus: "$4"
          }
        }],
        properties: {
          id: {
            description: D(10810, null),
            type: "string"
          },
          commandLineMatcher: {
            description: D(10811, null),
            type: "string"
          },
          outputMatcher: {
            markdownDescription: D(10812, null),
            type: "object",
            required: ["lineMatcher", "anchor", "offset", "length"],
            properties: {
              lineMatcher: {
                description: "A regular expression or string to test the command line against",
                type: "string"
              },
              anchor: {
                description: "Where the search should begin in the buffer",
                enum: ["top", "bottom"]
              },
              offset: {
                description: "The number of lines vertically from the anchor in the buffer to start matching against",
                type: "number"
              },
              length: {
                description: "The number of rows to match against, this should be as small as possible for performance reasons",
                type: "number"
              }
            }
          },
          commandExitResult: {
            description: D(10813, null),
            enum: ["success", "error"],
            enumDescriptions: ["The command exited with an exit code of zero.", "The command exited with a non-zero exit code."]
          },
          kind: {
            description: D(10814, null, '`"fix"`'),
            enum: ["default", "explain"],
            enumDescriptions: ["A high confidence quick fix.", "An explanation of the problem."]
          }
        }
      }
    }
  });
Cn(z7c, E0I, 1);
var uon = class extends Pt {
  constructor(t, e) {
    super(), this._ctx = t, this._instantiationService = e, this._quickFixMenuItems = this.add(new ei());
  }
  static get(t) {
    return t.getContribution(uon.ID);
  }
  get addon() {
    return this._addon;
  }
  xtermReady(t) {
    this._addon = this._instantiationService.createInstance(_Zc, void 0, this._ctx.instance.capabilities), t.raw.loadAddon(this._addon), this.add(this._addon.onDidRequestRerunCommand(e => this._ctx.instance.runCommand(e.command, e.shouldExecute || !1))), this.add(this._addon.onDidUpdateQuickFixes(e => {
      this._quickFixMenuItems.value = e.actions ? t.decorationAddon.registerMenuItems(e.command, e.actions) : void 0;
    }));
    for (const e of [y0I(), b0I(), S0I((n, i) => this._ctx.instance.freePortKillProcess(n, i)), _0I(), k0I(), w0I(), T0I(), C0I()]) this._addon.registerCommandFinishedListener(e);
  }
};
uon.ID = "quickFix", uon = Ae([F(1, _n)], uon), RX(uon.ID, uon), ER({
  id: "workbench.action.terminal.showQuickFixes",
  title: xt(10806, "Show Terminal Quick Fixes"),
  precondition: is.focus,
  keybinding: {
    primary: dt.CtrlCmd | Xe.Period,
    weight: 200
  },
  run: t => uon.get(t)?.addon?.showMenu()
}), E(), Oa(), Yi(), Ri(), Eo(), Lt(), Cy(), Vi(), NT(), Gu(), wr(), wle(), CV(), xv(), jG(), ex(), cye();
function x0I(t) {
  return Zo(t) ? t : void 0;
}
var FLb = async (t, e) => {
  const n = t.get(Pl),
    i = t.get(rme),
    r = t.get(kr),
    s = t.get(hI),
    a = t.get(uy).activeInstance;
  if (a) {
    let c = function (f) {
      return Sg(f) && "text" in f;
    };
    var l = c;
    let u = c(e) ? x0I(e.text) : void 0;
    if (!u) {
      if (u = await n.input({
        value: "",
        placeHolder: "Enter sequence to send (supports \\n, \\r, \\xAB)",
        prompt: D(10815, null)
      }), !u) return;
      let f = u.replace(/\\n/g, `
`).replace(/\\r/g, "\r");
      for (;;) {
        const g = f.match(/\\x([0-9a-fA-F]{2})/);
        if (g === null || g.index === void 0 || g.length < 2) break;
        f = f.slice(0, g.index) + String.fromCharCode(parseInt(g[1], 16)) + f.slice(g.index + 4);
      }
      u = f;
    }
    const d = s.getLastActiveWorkspaceRoot(a.isRemote ? Mt.vscodeRemote : Mt.file),
      h = d ? r.getWorkspaceFolder(d) ?? void 0 : void 0,
      p = await i.resolveAsync(h, u);
    a.sendText(p, !1);
  }
};
k_({
  id: "workbench.action.terminal.sendSequence",
  title: jg.sendSequence,
  f1: !1,
  metadata: {
    description: jg.sendSequence.value,
    args: [{
      name: "args",
      schema: {
        type: "object",
        required: ["text"],
        properties: {
          text: {
            description: D(10816, null),
            type: "string"
          }
        }
      }
    }]
  },
  run: (t, e, n) => FLb(e, n)
});
function bH(t, e) {
  Ga.registerCommandAndKeybindingRule({
    id: "workbench.action.terminal.sendSequence",
    weight: 200,
    when: e.when || is.focus,
    primary: e.primary,
    mac: e.mac,
    linux: e.linux,
    win: e.win,
    handler: FLb,
    args: {
      text: t
    }
  });
}
La && bH("", {
  when: ft.and(is.focus, ft.equals("terminalShellType", "pwsh"), y4.negate()),
  primary: dt.CtrlCmd | Xe.KeyV
}), bH("\x1B[24~a", {
  when: ft.and(is.focus, ft.equals("terminalShellType", "pwsh"), is.terminalShellIntegrationEnabled, ft.equals("config.terminal.integrated.enableWin32InputMode", !1), y4.negate()),
  primary: dt.CtrlCmd | Xe.Space,
  mac: {
    primary: dt.WinCtrl | Xe.Space
  }
}), bH("\x1B[24~b", {
  when: ft.and(is.focus, ft.equals("terminalShellType", "pwsh"), is.terminalShellIntegrationEnabled, ft.equals("config.terminal.integrated.enableWin32InputMode", !1), y4.negate()),
  primary: dt.Alt | Xe.Space
}), bH("\x1B[24~c", {
  when: ft.and(is.focus, ft.equals("terminalShellType", "pwsh"), is.terminalShellIntegrationEnabled, ft.equals("config.terminal.integrated.enableWin32InputMode", !1), y4.negate()),
  primary: dt.Shift | Xe.Enter
}), bH("\x1B[24~d", {
  when: ft.and(is.focus, ft.equals("terminalShellType", "pwsh"), is.terminalShellIntegrationEnabled, ft.equals("config.terminal.integrated.enableWin32InputMode", !1), y4.negate()),
  mac: {
    primary: dt.Shift | dt.CtrlCmd | Xe.RightArrow
  }
}), bH("\x1B[1;2H", {
  when: ft.and(is.focus, ft.equals("terminalShellType", "pwsh"), ft.equals("config.terminal.integrated.enableWin32InputMode", !1)),
  mac: {
    primary: dt.Shift | dt.CtrlCmd | Xe.LeftArrow
  }
}), bH("\x1B[1;5A", {
  when: ft.and(is.focus),
  primary: dt.Alt | Xe.UpArrow
}), bH("\x1B[1;5B", {
  when: ft.and(is.focus),
  primary: dt.Alt | Xe.DownArrow
}), bH("\x1B" + (vr ? "f" : "[1;5C"), {
  when: ft.and(is.focus),
  primary: dt.Alt | Xe.RightArrow
}), bH("\x1B" + (vr ? "b" : "[1;5D"), {
  when: ft.and(is.focus),
  primary: dt.Alt | Xe.LeftArrow
}), bH("", {
  when: ft.and(is.focus, y4),
  primary: dt.CtrlCmd | dt.Alt | Xe.KeyR,
  mac: {
    primary: dt.WinCtrl | dt.Alt | Xe.KeyR
  }
}), bH("\x07", {
  when: is.focus,
  primary: dt.CtrlCmd | dt.Alt | Xe.KeyG,
  mac: {
    primary: dt.WinCtrl | dt.Alt | Xe.KeyG
  }
}), pY && bH("", {
  when: ft.and(is.focus),
  primary: dt.WinCtrl | Xe.KeyC
}), bH("", {
  primary: dt.CtrlCmd | Xe.Backspace,
  mac: {
    primary: dt.Alt | Xe.Backspace
  }
}), La && bH("\b", {
  when: ft.and(is.focus, ft.equals("terminalShellType", "cmd")),
  primary: dt.CtrlCmd | Xe.Backspace
}), bH("\x1Bd", {
  primary: dt.CtrlCmd | Xe.Delete,
  mac: {
    primary: dt.Alt | Xe.Delete
  }
}), bH("", {
  mac: {
    primary: dt.CtrlCmd | Xe.Backspace
  }
}), bH("", {
  mac: {
    primary: dt.CtrlCmd | Xe.LeftArrow
  }
}), bH("", {
  mac: {
    primary: dt.CtrlCmd | Xe.RightArrow
  }
}), bH("\0", {
  primary: dt.CtrlCmd | dt.Shift | Xe.Digit2,
  mac: {
    primary: dt.WinCtrl | dt.Shift | Xe.Digit2
  }
}), bH("", {
  primary: dt.CtrlCmd | dt.Shift | Xe.Digit6,
  mac: {
    primary: dt.WinCtrl | dt.Shift | Xe.Digit6
  }
}), E(), qn(), Xn(), qt(), Oa(), Ve(), Ri(), Lt(), ur(), Vi(), kt(), UC(), jG(), PX(), ex(), Qfs(), Un(), E(), qn(), qt(), Ve(), Gl(), Da(), OJp(), ur(), kt(), er(), pM(), Ip(), Qfs(), E(), ho(), T0(), hF();
var BLb = class {
    constructor(t, e) {
      this.leadingLineContent = t, this.characterCountDelta = e;
    }
  },
  A0I = class {
    constructor(t, e, n) {
      this._items = t, this._lineContext = e, this._rawCompareFn = n, this._refilterKind = 1, this._fuzzyScoreOptions = {
        ...cbn.default,
        firstMatchCanBeWeak: !0
      }, this._options = {};
    }
    get items() {
      return this._ensureCachedState(), this._filteredItems;
    }
    get stats() {
      return this._ensureCachedState(), this._stats;
    }
    get lineContext() {
      return this._lineContext;
    }
    set lineContext(t) {
      (this._lineContext.leadingLineContent !== t.leadingLineContent || this._lineContext.characterCountDelta !== t.characterCountDelta) && (this._refilterKind = this._lineContext.characterCountDelta < t.characterCountDelta && this._filteredItems ? 2 : 1, this._lineContext = t);
    }
    forceRefilterAll() {
      this._refilterKind = 1;
    }
    _ensureCachedState() {
      this._refilterKind !== 0 && this._createCachedState();
    }
    _createCachedState() {
      const t = [],
        {
          leadingLineContent: e,
          characterCountDelta: n
        } = this._lineContext;
      let i = "",
        r = "";
      const s = this._refilterKind === 1 ? this._items : this._filteredItems,
        o = [],
        a = !this._options.filterGraceful || s.length > 2e3 ? jnt : llh;
      for (let l = 0; l < s.length; l++) {
        const c = s[l];
        if (c.isInvalid) continue;
        const u = c.completion.replacementLength,
          d = u + n;
        if (i.length !== d && (i = d === 0 ? "" : e.slice(-d), r = i.toLowerCase()), c.word = i, d === 0) c.score = ene.Default;else {
          let h = 0;
          for (; h < u;) {
            const p = i.charCodeAt(h);
            if (p === li.Space || p === li.Tab) h += 1;else break;
          }
          if (h >= d) c.score = ene.Default;else {
            const p = a(i, r, h, c.textLabel, c.labelLow, 0, this._fuzzyScoreOptions);
            if (!p && i !== "") continue;
            c.score = p || ene.Default;
          }
        }
        c.idx = l, o.push(c), t.push(c.textLabel.length);
      }
      this._filteredItems = o.sort(this._rawCompareFn?.bind(void 0, e)), this._refilterKind = 0, this._stats = {
        pLabelLen: t.length ? Abr(t.length - .85, t, (l, c) => l - c) : 0
      };
    }
  };
E(), qn(), mRe(), rui(), E(), qn(), rit(), vs(), qt(), hF(), Ve(), na(), jl(), Ep(), Vp(), NB(), Sn(), fs();
function ULb(t) {
  return `simple-suggest-aria-id-${t}`;
}
var yZc = class {
  constructor(t, e, n, i, r) {
    this._getFontInfo = t, this._onDidFontConfigurationChange = e, this._themeService = n, this._modelService = i, this._languageService = r, this._onDidToggleDetails = new Ze(), this.onDidToggleDetails = this._onDidToggleDetails.event, this._disposables = new Pt(), this.templateId = "suggestion";
  }
  dispose() {
    this._onDidToggleDetails.dispose(), this._disposables.dispose();
  }
  renderTemplate(t) {
    const e = new Pt(),
      n = t;
    n.classList.add("show-file-icons");
    const i = gr(t, wi(".icon")),
      r = gr(i, wi("span.colorspan")),
      s = gr(t, wi(".contents")),
      o = gr(s, wi(".main")),
      a = gr(o, wi(".icon-label.codicon")),
      l = gr(o, wi("span.left")),
      c = gr(o, wi("span.right")),
      u = new ERe(l, {
        supportHighlights: !0,
        supportIcons: !0
      });
    e.add(u);
    const d = gr(l, wi("span.signature-label")),
      h = gr(l, wi("span.qualifier-label")),
      p = gr(c, wi("span.details-label")),
      f = () => {
        const {
            fontFamily: _,
            fontSize: b,
            lineHeight: y,
            fontWeight: S,
            letterSpacing: k
          } = this._getFontInfo(),
          w = `${b}px`,
          T = `${y}px`,
          I = `${k}px`;
        n.style.fontSize = w, n.style.fontWeight = S, n.style.letterSpacing = I, o.style.fontFamily = _, o.style.fontFeatureSettings = "", o.style.lineHeight = T, i.style.height = T, i.style.width = T;
      };
    return f(), this._disposables.add(this._onDidFontConfigurationChange(() => f())), {
      root: n,
      left: l,
      right: c,
      icon: i,
      colorspan: r,
      iconLabel: u,
      iconContainer: a,
      parametersLabel: d,
      qualifierLabel: h,
      detailsLabel: p,
      disposables: e
    };
  }
  renderElement(t, e, n) {
    const {
      completion: i
    } = t;
    n.root.id = ULb(e), n.colorspan.style.backgroundColor = "";
    const r = {
      labelEscapeNewLines: !0,
      matches: _0e(t.score)
    };
    if (i.kindLabel === "File" && this._themeService.getFileIconTheme().hasFileIcons) {
      n.icon.className = "icon hide", n.iconContainer.className = "icon hide";
      const s = gR(this._modelService, this._languageService, st.from({
          scheme: "fake",
          path: t.textLabel
        }), Ek.FILE),
        o = gR(this._modelService, this._languageService, st.from({
          scheme: "fake",
          path: i.detail
        }), Ek.FILE);
      r.extraClasses = s.length > o.length ? s : o;
    } else i.kindLabel === "Folder" && this._themeService.getFileIconTheme().hasFolderIcons ? (n.icon.className = "icon hide", n.iconContainer.className = "icon hide", r.extraClasses = [gR(this._modelService, this._languageService, st.from({
      scheme: "fake",
      path: t.textLabel
    }), Ek.FOLDER), gR(this._modelService, this._languageService, st.from({
      scheme: "fake",
      path: i.detail
    }), Ek.FOLDER)].flat()) : (n.icon.className = "icon hide", n.iconContainer.className = "", n.iconContainer.classList.add("suggest-icon", ...ni.asClassNameArray(i.icon || yt.symbolText)));
    n.iconLabel.setLabel(t.textLabel, void 0, r), typeof i.label == "string" ? (n.parametersLabel.textContent = "", n.detailsLabel.textContent = SZc(i.detail || ""), n.root.classList.add("string-label")) : (n.parametersLabel.textContent = SZc(i.label.detail || ""), n.detailsLabel.textContent = SZc(i.label.description || ""), n.root.classList.remove("string-label")), bw(n.detailsLabel), n.right.classList.remove("can-expand-details");
  }
  disposeTemplate(t) {
    t.disposables.dispose();
  }
};
yZc = Ae([F(2, Ul), F(3, ld), F(4, Dh)], yZc);
function SZc(t) {
  return t.replace(/\r\n|\r|\n/g, "");
}
Xn(), qt(), Ve(), aF(), Lt(), kt(), IJp(), ur(), er(), E(), qn(), aB(), vs(), na(), qt(), Ve(), rui(), Lt(), Rk(), Coe(), kt();
function jLb(t) {
  return !!t && !!(t.completion.documentation || t.completion.detail && t.completion.detail !== t.completion.label);
}