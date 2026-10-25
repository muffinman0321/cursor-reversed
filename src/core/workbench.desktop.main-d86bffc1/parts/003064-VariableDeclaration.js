var kMa = class extends Ee {
  constructor(e, t, n) {
    super(), this._xterm = e, this._configurationService = t, this._logService = n, this._lastCachedMarker = this._register(new on()), this._priorEditorViewportLineCount = 0, this._lines = [], this.bufferToEditorLineMapping = new Map();
  }
  get lines() {
    return this._lines;
  }
  reset() {
    this._lines = [], this._lastCachedMarker.clear(), this.update();
  }
  update() {
    this._lastCachedMarker.value?.isDisposed && (this._lines = [], this._lastCachedMarker.clear()), this._removeViewportContent(), this._updateCachedContent(), this._updateViewportContent(), this._lastCachedMarker.value = this._xterm.raw.registerMarker(), this._logService.debug("Buffer content tracker: set ", this._lines.length, " lines");
  }
  _updateCachedContent() {
    const e = this._xterm.raw.buffer.active,
      t = this._lastCachedMarker.value?.line ? this._lastCachedMarker.value.line - this._xterm.raw.rows + 1 : 0,
      n = e.baseY;
    if (t < 0 || t > n) return;
    const r = this._configurationService.getValue("terminal.integrated.scrollback") + this._xterm.raw.rows - 1,
      s = n - t;
    if (s + this._lines.length > r) {
      const c = s + this._lines.length - r;
      for (let l = 0; l < c; l++) this._lines.shift();
      this._logService.debug("Buffer content tracker: removed ", c, " lines from top of cached lines, now ", this._lines.length, " lines");
    }
    const o = [];
    let a = "";
    for (let c = t; c < n; c++) {
      const l = e.getLine(c);
      if (!l) continue;
      this.bufferToEditorLineMapping.set(c, this._lines.length + o.length);
      const u = e.getLine(c + 1)?.isWrapped;
      a += l.translateToString(!u), (a && !u || c === e.baseY + this._xterm.raw.rows - 1) && l.length && (o.push(a), a = "");
    }
    this._logService.debug("Buffer content tracker:", o.length, " lines cached"), this._lines.push(...o);
  }
  _removeViewportContent() {
    if (!this._lines.length) return;
    let e = this._priorEditorViewportLineCount,
      t = 1;
    for (; e;) this.bufferToEditorLineMapping.forEach((n, i) => {
      n === this._lines.length - t && this.bufferToEditorLineMapping.delete(i);
    }), this._lines.pop(), t++, e--;
    this._logService.debug("Buffer content tracker: removed lines from viewport, now ", this._lines.length, " lines cached");
  }
  _updateViewportContent() {
    const e = this._xterm.raw.buffer.active;
    this._priorEditorViewportLineCount = 0;
    let t = "";
    for (let n = e.baseY; n < e.baseY + this._xterm.raw.rows; n++) {
      const i = e.getLine(n);
      if (!i) continue;
      this.bufferToEditorLineMapping.set(n, this._lines.length);
      const r = e.getLine(n + 1)?.isWrapped;
      t += i.translateToString(!r), (t && !r || n === e.baseY + this._xterm.raw.rows - 1) && t.length && (this._priorEditorViewportLineCount++, this._lines.push(t), t = "");
    }
    this._logService.debug("Viewport content update complete, ", this._lines.length, " lines in the viewport");
  }
};
kMa = re([C(1, qt), C(2, FN)], kMa), I(), we(), ut(), wi(), dn(), Sn(), npe();
var nAr = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this._instance = e, this._commandService = n, this._configurationService = i, this._contextKeyService = r, this.id = "terminal-help", this._hasShellIntegration = !1, this.options = {
      type: "help",
      readMoreUrl: "https://code.visualstudio.com/docs/editor/accessibility#_terminal-accessibility"
    }, this.verbositySettingKey = "accessibility.verbosity.terminal", this._hasShellIntegration = t.shellIntegration.status === 2;
  }
  onClose() {
    he.and(fL, he.equals(c9.key, "terminal-help"))?.evaluate(this._contextKeyService.getContext(null)) ? this._commandService.executeCommand("workbench.action.terminal.focusAccessibleBuffer") : this._instance.focus(), this.dispose();
  }
  provideContent() {
    const e = [k(10656, null, "workbench.action.terminal.focusAccessibleBuffer"), k(10657, null), k(10658, null, "workbench.action.terminal.openDetectedLink"), k(10659, null, "workbench.action.terminal.newWithProfile"), k(10660, null, "terminal.integrated.focusAfterRun")];
    return this._configurationService.getValue("terminal.integrated.accessibleViewFocusOnCommandExecution") || e.push(k(10661, null)), this._configurationService.getValue("terminal.integrated.suggest.enabled") && (e.push(k(10662, null, "workbench.action.terminal.requestCompletions")), e.push(k(10663, null)), e.push(k(10664, null, "workbench.action.terminal.acceptSelectedSuggestion", "workbench.action.terminal.configureSuggestSettings")), e.push(k(10665, null, "workbench.action.terminal.suggestToggleDetails", "workbench.action.terminal.suggestToggleDetailsFocus"))), this._instance.shellType === "cmd" && e.push(k(10666, null)), this._hasShellIntegration ? (e.push(k(10667, null)), e.push("- " + k(10668, null, "workbench.action.terminal.accessibleBufferGoToNextCommand")), e.push("- " + k(10669, null, "workbench.action.terminal.accessibleBufferGoToPreviousCommand")), e.push("- " + k(10670, null, "editor.action.accessibleViewGoToSymbol")), e.push("- " + k(10671, null, "workbench.action.terminal.runRecentCommand")), e.push("- " + k(10672, null, "workbench.action.terminal.goToRecentDirectory"))) : e.push(k(10673, null)), e.join(`
`);
  }
};
nAr = re([C(2, Wn), C(3, qt), C(4, Tn)], nAr), I(), we(), Sn(), K8n();
var wMa = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this._instance = e, this._bufferTracker = t, this.onDidRequestClearLastProvider = i, this.id = "terminal", this.options = {
      type: "view",
      language: "terminal",
      id: "terminal"
    }, this.verbositySettingKey = "accessibility.verbosity.terminal", this.options.customHelp = n, this.options.position = r.getValue("terminal.integrated.accessibleViewPreserveCursorPosition") ? "initial-bottom" : "bottom", this._register(r.onDidChangeConfiguration(s => {
      s.affectsConfiguration("terminal.integrated.accessibleViewPreserveCursorPosition") && (this.options.position = r.getValue("terminal.integrated.accessibleViewPreserveCursorPosition") ? "initial-bottom" : "bottom");
    }));
  }
  onClose() {
    this._instance.focus();
  }
  provideContent() {
    return this._bufferTracker.update(), this._bufferTracker.lines.join(`
`);
  }
  getSymbols() {
    const e = this._getCommandsWithEditorLine() ?? [],
      t = [];
    for (const n of e) {
      const i = n.command.command;
      i && t.push({
        label: i,
        lineNumber: n.lineNumber
      });
    }
    return t;
  }
  _getCommandsWithEditorLine() {
    const e = this._instance.capabilities.get(2),
      t = e?.commands,
      n = e?.currentCommand;
    if (!t?.length) return;
    const i = [];
    for (const r of t) {
      const s = this._getEditorLineForCommand(r);
      s !== void 0 && i.push({
        command: r,
        lineNumber: s,
        exitCode: r.exitCode
      });
    }
    if (n) {
      const r = this._getEditorLineForCommand(n);
      r !== void 0 && i.push({
        command: n,
        lineNumber: r
      });
    }
    return i;
  }
  _getEditorLineForCommand(e) {
    let t;
    if (_He(e) ? t = e.marker?.line : t = e.commandStartMarker?.line, !(t === void 0 || t < 0) && (t = this._bufferTracker.bufferToEditorLineMapping.get(t), t !== void 0)) return t + 1;
  }
};
wMa = re([C(4, qt)], wMa), I(), dw(), Ct(), we(), Hp(), Sn(), Tw();
var MQn = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._capabilities = e, this._accessibilityService = t, this._configurationService = n, this._logService = i, this._listeners = this._register(new on()), this._register(It.runAndSubscribe(It.any(this._capabilities.onDidAddCapability, this._capabilities.onDidRemoveCapability, this._accessibilityService.onDidChangeScreenReaderOptimized), () => {
      this._refreshListeners();
    }));
  }
  activate(e) {
    this._terminal = e, this._refreshListeners();
  }
  _refreshListeners() {
    const e = this._capabilities.get(2);
    if (this._shouldBeActive() && e) {
      if (!this._listeners.value) {
        const t = this._terminal?.textarea;
        t && (this._listeners.value = It.runAndSubscribe(e.promptInputModel.onDidChangeInput, () => this._sync(t)));
      }
    } else this._listeners.clear();
  }
  _shouldBeActive() {
    return this._accessibilityService.isScreenReaderOptimized() || this._configurationService.getValue("terminal.integrated.developer.devMode");
  }
  _sync(e) {
    const t = this._capabilities.get(2);
    t && (e.value = t.promptInputModel.value, e.selectionStart = t.promptInputModel.cursorIndex, e.selectionEnd = t.promptInputModel.cursorIndex, this._logService.debug(`TextAreaSyncAddon#sync: text changed to "${e.value}"`));
  }
};
re([FU(50)], MQn.prototype, "_sync", null), MQn = re([C(1, Cm), C(2, qt), C(3, FN)], MQn), gS();
var vsn = class extends We {
  constructor(e, t) {
    super(), this._ctx = e, this._instantiationService = t;
  }
  static get(e) {
    return e.getContribution(vsn.ID);
  }
  layout(e) {
    this._addon || (this._addon = this.add(this._instantiationService.createInstance(MQn, this._ctx.instance.capabilities)), e.raw.loadAddon(this._addon), this._addon.activate(e.raw));
  }
};
vsn.ID = "terminal.textAreaSync", vsn = re([C(1, wt)], vsn), T4(vsn.ID, vsn);
var kje = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this._ctx = e, this._accessibilitySignalService = t, this._accessibleViewService = n, this._configurationService = i, this._contextKeyService = r, this._instantiationService = s, this._terminalService = o, this._onDidRunCommand = this._register(new on()), this._clearRequestStore = this._register(new We()), this._onDidRequestClearProvider = this._clearRequestStore.add(new be()), this._activeInstanceClearListenerRegistered = !1, this._register(Nxr.addImplementation(90, "terminal", () => this._terminalService.activeInstance !== this._ctx.instance ? !1 : (this.show(), !0), Or.focus)), this._register(this._ctx.instance.onDidExecuteText(() => {
      const a = i.getValue("terminal.integrated.focusAfterRun");
      a === "terminal" ? this._ctx.instance.focus(!0) : a === "accessible-buffer" && this.show();
    })), this._register(this._configurationService.onDidChangeConfiguration(a => {
      a.affectsConfiguration("terminal.integrated.accessibleViewFocusOnCommandExecution") && this._updateCommandExecutedListener();
    })), this._register(this._ctx.instance.capabilities.onDidAddCapability(a => {
      a.capability.type === 2 && this._updateCommandExecutedListener();
    })), this._clearRequestStore.add(It.once(this._ctx.instance.onDisposed)(() => {
      this._onDidRequestClearProvider.fire("terminal");
    }));
  }
  static get(e) {
    return e.getContribution(kje.ID);
  }
  _registerActiveInstanceClearListener() {
    this._activeInstanceClearListenerRegistered || (this._activeInstanceClearListenerRegistered = !0, this._focusedTerminalInstance = this._terminalService.activeInstance, this._clearRequestStore.add(this._terminalService.onDidChangeActiveInstance(() => {
      this._terminalService.activeInstance && this._focusedTerminalInstance?.instanceId !== this._terminalService.activeInstance?.instanceId && (this._onDidRequestClearProvider.fire("terminal"), this._focusedTerminalInstance = this._terminalService.activeInstance);
    })));
  }
  xtermReady(e) {
    const t = this._instantiationService.createInstance(MQn, this._ctx.instance.capabilities);
    e.raw.loadAddon(t), t.activate(e.raw), this._xterm = e, this._register(this._xterm.raw.onWriteParsed(async () => {
      this._terminalService.activeInstance === this._ctx.instance && this._isTerminalAccessibleViewOpen() && this._xterm.raw.buffer.active.baseY === 0 && this.show();
    }));
    const n = It.latch(this._xterm.raw.onScroll);
    this._register(n(() => {
      this._terminalService.activeInstance === this._ctx.instance && this._isTerminalAccessibleViewOpen() && this.show();
    }));
  }
  _updateCommandExecutedListener() {
    if (!this._ctx.instance.capabilities.has(2)) return;
    if (this._configurationService.getValue("terminal.integrated.accessibleViewFocusOnCommandExecution")) {
      if (this._onDidRunCommand.value) return;
    } else {
      this._onDidRunCommand.clear();
      return;
    }
    const e = this._ctx.instance.capabilities.get(2);
    this._onDidRunCommand.value = e.onCommandExecuted(() => {
      this._ctx.instance.hasFocus && this.show();
    });
  }
  _isTerminalAccessibleViewOpen() {
    return c9.getValue(this._contextKeyService) === "terminal";
  }
  show() {
    if (!this._xterm) return;
    this._registerActiveInstanceClearListener(), this._bufferTracker || (this._bufferTracker = this._register(this._instantiationService.createInstance(kMa, this._xterm))), this._bufferProvider || (this._bufferProvider = this._register(this._instantiationService.createInstance(wMa, this._ctx.instance, this._bufferTracker, () => {
      const t = this._instantiationService.createInstance(nAr, this._ctx.instance, this._xterm);
      try {
        return t.provideContent();
      } finally {
        t.dispose();
      }
    }, this._onDidRequestClearProvider.event)));
    const e = this._configurationService.getValue("terminal.integrated.accessibleViewPreserveCursorPosition") ? this._accessibleViewService.getPosition("terminal") : void 0;
    this._accessibleViewService.show(this._bufferProvider, e);
  }
  navigateToCommand(e) {
    const t = this._accessibleViewService.getPosition("terminal")?.lineNumber,
      n = this._getCommandsWithEditorLine();
    if (!n?.length || !t) return;
    const i = e === "previous" ? n.filter(o => o.lineNumber < t).sort((o, a) => a.lineNumber - o.lineNumber) : n.filter(o => o.lineNumber > t).sort((o, a) => o.lineNumber - a.lineNumber);
    if (!i.length) return;
    const r = i[0],
      s = r.command.command;
    !Ho && s ? (this._accessibleViewService.setPosition(new Yn(r.lineNumber, 1), !0), Gy(s)) : this._accessibleViewService.setPosition(new Yn(r.lineNumber, 1), !0, !0), r.exitCode ? this._accessibilitySignalService.playSignal(Of.terminalCommandFailed) : this._accessibilitySignalService.playSignal(Of.terminalCommandSucceeded);
  }
  _getCommandsWithEditorLine() {
    const e = this._ctx.instance.capabilities.get(2),
      t = e?.commands,
      n = e?.currentCommand;
    if (!t?.length) return;
    const i = [];
    for (const r of t) {
      const s = this._getEditorLineForCommand(r);
      s && i.push({
        command: r,
        lineNumber: s,
        exitCode: r.exitCode
      });
    }
    if (n) {
      const r = this._getEditorLineForCommand(n);
      r && i.push({
        command: n,
        lineNumber: r
      });
    }
    return i;
  }
  _getEditorLineForCommand(e) {
    if (!this._bufferTracker) return;
    let t;
    if (_He(e) ? t = e.marker?.line : t = e.commandStartMarker?.line, !(t === void 0 || t < 0) && (t = this._bufferTracker.bufferToEditorLineMapping.get(t), t !== void 0)) return t + 1;
  }
};
kje.ID = "terminal.accessibleBufferProvider", kje = re([C(1, P0), C(2, t7), C(3, qt), C(4, Tn), C(5, wt), C(6, Af)], kje), T4(kje.ID, kje);
var zFm = class extends Ee {
  constructor() {
    super(), this._register(Lxr.addImplementation(105, "terminal", async e => {
      const t = e.get(wt),
        n = e.get(Af),
        i = e.get(t7),
        r = await n.getActiveOrCreateInstance();
      await n.revealActiveTerminal();
      const s = r?.xterm;
      s && i.show(t.createInstance(nAr, r, s));
    }, he.or(Or.focus, he.and(fL, he.equals(c9.key, "terminal")))));
  }
};
T4(zFm.ID, zFm);
var mEk = class extends vt {
  constructor() {
    super({
      id: "workbench.action.terminal.focusAccessibleBuffer",
      title: De(10651, "Focus Accessible Terminal View"),
      precondition: he.or(Or.processSupported, Or.terminalHasBeenCreated),
      keybinding: [{
        primary: Me.Alt | ve.F2,
        secondary: [Me.CtrlCmd | ve.UpArrow],
        linux: {
          primary: Me.Alt | ve.F2 | Me.Shift,
          secondary: [Me.CtrlCmd | ve.UpArrow]
        },
        weight: 200,
        when: he.and(AE, Or.focus)
      }]
    });
  }
  async run(e, ...t) {
    const i = await e.get(Af).getActiveOrCreateInstance();
    i?.xterm && kje.get(i)?.show();
  }
};
Ye(mEk), Yg({
  id: "workbench.action.terminal.accessibleBufferGoToNextCommand",
  title: De(10652, "Accessible Buffer Go to Next Command"),
  precondition: he.or(Or.processSupported, Or.terminalHasBeenCreated, he.and(fL, he.equals(c9.key, "terminal"))),
  keybinding: [{
    primary: Me.Alt | ve.DownArrow,
    when: he.and(he.and(fL, he.equals(c9.key, "terminal"))),
    weight: 202
  }],
  run: async e => {
    const t = e.service.activeInstance;
    t && kje.get(t)?.navigateToCommand("next");
  }
}), Yg({
  id: "workbench.action.terminal.accessibleBufferGoToPreviousCommand",
  title: De(10653, "Accessible Buffer Go to Previous Command"),
  precondition: he.and(he.or(Or.processSupported, Or.terminalHasBeenCreated), he.and(fL, he.equals(c9.key, "terminal"))),
  keybinding: [{
    primary: Me.Alt | ve.UpArrow,
    when: he.and(he.and(fL, he.equals(c9.key, "terminal"))),
    weight: 202
  }],
  run: async e => {
    const t = e.service.activeInstance;
    t && kje.get(t)?.navigateToCommand("previous");
  }
}), Yg({
  id: "workbench.action.terminal.scrollToBottomAccessibleView",
  title: De(10654, "Scroll to Accessible View Bottom"),
  precondition: he.and(he.or(Or.processSupported, Or.terminalHasBeenCreated), he.and(fL, he.equals(c9.key, "terminal"))),
  keybinding: {
    primary: Me.CtrlCmd | ve.End,
    linux: {
      primary: Me.Shift | ve.End
    },
    when: c9.isEqualTo("terminal"),
    weight: 200
  },
  run: (e, t) => {
    const n = t.get(t7),
      i = n.getLastPosition();
    i && n.setPosition(i, !0);
  }
}), Yg({
  id: "workbench.action.terminal.scrollToTopAccessibleView",
  title: De(10655, "Scroll to Accessible View Top"),
  precondition: he.and(he.or(Or.processSupported, Or.terminalHasBeenCreated), he.and(fL, he.equals(c9.key, "terminal"))),
  keybinding: {
    primary: Me.CtrlCmd | ve.Home,
    linux: {
      primary: Me.Shift | ve.Home
    },
    when: c9.isEqualTo("terminal"),
    weight: 200
  },
  run: (e, t) => t.get(t7)?.setPosition(new Yn(1, 1), !0)
}), I(), we(), Sn(), ms(), rg(), fT();
var DQn = class extends Ee {
  constructor(e, t) {
    super(), this._configurationService = e, this._backendListeners = this._register(new fo());
    for (const n of t.getRegisteredBackends()) this._installListenersOnBackend(n);
    this._register(t.onDidRegisterBackend(async n => this._installListenersOnBackend(n)));
  }
  _installListenersOnBackend(e) {
    const t = this._configurationService.getValue(N$e);
    for (const n of Object.keys(t.autoReplies)) {
      const i = t.autoReplies[n];
      i && e.installAutoReply(n, i);
    }
    this._backendListeners.set(e, this._configurationService.onDidChangeConfiguration(async n => {
      if (n.affectsConfiguration("terminal.integrated.autoReplies")) {
        e.uninstallAllAutoReplies();
        const i = this._configurationService.getValue(N$e);
        for (const r of Object.keys(i.autoReplies)) {
          const s = i.autoReplies[r];
          s && e.installAutoReply(r, s);
        }
      }
    }));
  }
};
DQn.ID = "terminalAutoReplies", DQn = re([C(0, qt), C(1, dz)], DQn), ls(DQn.ID, DQn, ds.AfterRestored), I(), gn(), Fo(), Ct(), we(), Qt(), ut(), Uu(), Lp(), wi(), Sn(), dn(), Wi(), lo(), tc(), Tw(), di(), M1(), wB(), E4(), jI(), Yg({
  id: "workbench.action.terminal.showTextureAtlas",
  title: De(10707, "Show Terminal Texture Atlas"),
  category: Kn.Developer,
  precondition: he.or(Or.isOpen),
  run: async (e, t) => {
    const n = t.get(Mi),
      i = t.get(zs),
      r = t.get(ei),
      s = await e.service.activeInstance?.xterm?.textureAtlas;
    if (!s) return;
    const o = r.getWorkspace().folders[0].uri,
      a = Ae.joinPath(o, "textureAtlas.png"),
      c = document.createElement("canvas");
    c.width = s.width, c.height = s.height;
    const l = c.getContext("bitmaprenderer");
    if (!l) return;
    l.transferFromImageBitmap(s);
    const u = await new Promise(h => c.toBlob(h));
    u && (await n.writeFile(a, Ai.wrap(new Uint8Array(await u.arrayBuffer()))), i.open(a));
  }
}), Yg({
  id: "workbench.action.terminal.writeDataToTerminal",
  title: De(10708, "Write Data to Terminal"),
  category: Kn.Developer,
  run: async (e, t) => {
    const n = t.get(Vs),
      i = await e.service.getActiveOrCreateInstance();
    if (await e.service.revealActiveTerminal(), await i.processReady, !i.xterm) throw new Error("Cannot write data to terminal if xterm isn't initialized");
    const r = await n.input({
      value: "",
      placeHolder: "Enter data (supports \\n, \\r, \\xAB)",
      prompt: k(10705, null)
    });
    if (!r) return;
    let s = r.replace(/\\n/g, `
`).replace(/\\r/g, "\r");
    for (;;) {
      const a = s.match(/\\x([0-9a-fA-F]{2})/);
      if (a === null || a.index === void 0 || a.length < 2) break;
      s = s.slice(0, a.index) + String.fromCharCode(parseInt(a[1], 16)) + s.slice(a.index + 4);
    }
    i.xterm._writeText(s);
  }
}), Yg({
  id: "workbench.action.terminal.recordSession",
  title: De(10709, "Record Terminal Session"),
  category: Kn.Developer,
  run: async (e, t) => {
    const n = t.get(Fu),
      i = t.get(Wn),
      r = t.get(CS),
      s = new We(),
      o = k(10706, null),
      a = {
        text: o,
        name: o,
        ariaLabel: o,
        showProgress: !0
      },
      c = r.addEntry(a, "recordSession", 0);
    s.add(c);
    const l = await e.service.createTerminal();
    return e.service.setActiveInstance(l), await e.service.revealActiveTerminal(), await Promise.all([l.processReady, l.focusWhenReady(!0)]), new Promise(u => {
      const h = [],
        p = () => {
          const v = JSON.stringify(h, null, 2);
          n.writeText(v), s.dispose(), u();
        },
        g = s.add(new bg(5e3));
      s.add(It.runAndSubscribe(l.onDimensionsChanged, () => {
        h.push({
          type: "resize",
          cols: l.cols,
          rows: l.rows
        }), g.trigger(p);
      })), s.add(i.onWillExecuteCommand(v => {
        h.push({
          type: "command",
          id: v.commandId
        }), g.trigger(p);
      })), s.add(l.onWillData(v => {
        h.push({
          type: "output",
          data: v
        }), g.trigger(p);
      })), s.add(l.onDidSendText(v => {
        h.push({
          type: "sendText",
          data: v
        }), g.trigger(p);
      })), s.add(l.xterm.raw.onData(v => {
        h.push({
          type: "input",
          data: v
        }), g.trigger(p);
      }));
      let f = !1;
      s.add(It.runAndSubscribe(l.capabilities.onDidAddCapability, v => {
        if (f) return;
        const b = l.capabilities.get(2);
        b && (s.add(b.promptInputModel.onDidChangeInput(y => {
          h.push({
            type: "promptInputChange",
            data: b.promptInputModel.getCombinedString()
          }), g.trigger(p);
        })), f = !0);
      }));
    });
  }
}), Yg({
  id: "workbench.action.terminal.restartPtyHost",
  title: De(10710, "Restart Pty Host"),
  category: Kn.Developer,
  run: async (e, t) => {
    const n = t.get(FN),
      i = Array.from(e.instanceService.getRegisteredBackends()),
      r = i.filter(o => !o.isResponsive),
      s = r.length > 0 ? r : i;
    for (const o of s) n.warn(`Restarting pty host for authority "${o.remoteAuthority}"`), o.restartPtyHost();
  }
});
var _sn = class extends Ee {
  constructor(e, t) {
    super(), this._ctx = e, this._configurationService = t, this._activeDevModeDisposables = this._register(new on()), this._currentColor = 0, this._state = 0, this._register(this._configurationService.onDidChangeConfiguration(n => {
      n.affectsConfiguration("terminal.integrated.developer.devMode") && this._updateDevMode();
    }));
  }
  static get(e) {
    return e.getContribution(_sn.ID);
  }
  xtermReady(e) {
    this._xterm = e, this._updateDevMode();
  }
  _updateDevMode() {
    const e = this._isEnabled();
    this._xterm?.raw.element?.classList.toggle("dev-mode", e);
    const t = this._ctx.instance.capabilities.get(2);
    if (e) {
      if (t) {
        if (this._state === 2) return;
        this._state = 2;
        const n = new fo(),
          i = new We();
        this._activeDevModeDisposables.value = T_(n, i, this._ctx.instance.onDidBlur(() => this._updateDevMode()), this._ctx.instance.onDidFocus(() => this._updateDevMode()), t.promptInputModel.onDidChangeInput(() => this._updateDevMode()), t.onCommandFinished(r => {
          const s = `color-${this._currentColor}`,
            o = [];
          if (n.set(r, T_(...o)), r.promptStartMarker) {
            const a = this._ctx.instance.xterm.raw?.registerDecoration({
              marker: r.promptStartMarker
            });
            a && (o.push(a), i.add(a.onRender(c => {
              c.textContent = "A", c.classList.add("xterm-sequence-decoration", "top", "left", s);
            })));
          }
          if (r.marker) {
            const a = this._ctx.instance.xterm.raw?.registerDecoration({
              marker: r.marker,
              x: r.startX
            });
            a && (o.push(a), i.add(a.onRender(c => {
              c.textContent = "B", c.classList.add("xterm-sequence-decoration", "top", "right", s);
            })));
          }
          if (r.executedMarker) {
            const a = this._ctx.instance.xterm.raw?.registerDecoration({
              marker: r.executedMarker,
              x: r.executedX
            });
            a && (o.push(a), i.add(a.onRender(c => {
              c.textContent = "C", c.classList.add("xterm-sequence-decoration", "bottom", "left", s);
            })));
          }
          if (r.endMarker) {
            const a = this._ctx.instance.xterm.raw?.registerDecoration({
              marker: r.endMarker
            });
            a && (o.push(a), i.add(a.onRender(c => {
              c.textContent = "D", c.classList.add("xterm-sequence-decoration", "bottom", "right", s);
            })));
          }
          this._currentColor = (this._currentColor + 1) % 2;
        }), t.onCommandInvalidated(r => {
          for (const s of r) {
            const o = n.get(s);
            o && Oo(o), n.deleteAndDispose(s);
          }
        }));
      } else {
        if (this._state === 1) return;
        this._state = 1, this._activeDevModeDisposables.value = this._ctx.instance.capabilities.onDidAddCapabilityType(n => {
          n === 2 && this._updateDevMode();
        });
      }
    } else {
      if (this._state === 0) return;
      this._state = 0, this._activeDevModeDisposables.clear();
    }
  }
  _isEnabled() {
    return this._configurationService.getValue("terminal.integrated.developer.devMode") || !1;
  }
};
_sn.ID = "terminal.devMode", _sn = re([C(1, qt)], _sn), T4(_sn.ID, _sn), I(), Qt(), Ct(), Gl(), jl(), ut(), nt(), vop(), wB(), $i(), eC({
  id: "workbench.action.terminal.showEnvironmentContributions",
  title: De(10714, "Show Environment Contributions"),
  run: async (e, t, n, i) => {
    const r = e.extEnvironmentVariableCollection;
    if (r) {
      const s = i,
        a = n.get(wt).createInstance(bsn),
        c = n.get(hn),
        l = new Date().getTime(),
        u = s?.workspaceFolder ? ` - ${s.workspaceFolder.name}` : "",
        h = await a.provideTextContent(Ae.from({
          scheme: bsn.scheme,
          path: `Environment changes${u}`,
          fragment: gEk(r, s),
          query: `environment-collection-${l}`
        }));
      h && (await c.openEditor({
        resource: h.uri
      }));
    }
  }
});
function gEk(e, t) {
  let n = `# ${k(10711, null)}`;
  const i = e.getDescriptionMap(void 0),
    r = e.getDescriptionMap(t);
  for (const [s, o] of e.collections) {
    n += `

## ${k(10712, null, s)}`, n += `
`;
    const a = i.get(s);
    a && (n += `
${a}
`);
    const c = r.get(s);
    if (c) {
      const l = a ? ` (${k(10713, null)})` : "";
      n += `
${c}${l}
`;
    }
    for (const l of o.map.values()) fEk(l, t) !== !1 && (n += `
- \`${vEk(l.type, l.value, l.variable)}\``);
  }
  return n;
}
function fEk(e, t) {
  return !!(!e.scope || e.scope.workspaceFolder && t?.workspaceFolder && e.scope.workspaceFolder.index === t.workspaceFolder.index);
}
function vEk(e, t, n) {
  switch (e) {
    case JEe.Prepend:
      return `${n}=${t}\${env:${n}}`;
    case JEe.Append:
      return `${n}=\${env:${n}}${t}`;
    default:
      return `${n}=${t}`;
  }
}
var bsn = class {
  constructor(e, t) {
    this._modelService = t, e.registerTextModelContentProvider(bsn.scheme, this);
  }
  async provideTextContent(e) {
    const t = this._modelService.getModel(e);
    return t && !t.isDisposed() ? t : this._modelService.createModel(e.fragment, {
      languageId: "markdown",
      onDidChange: It.None
    }, e, !1);
  }
};
bsn.scheme = "ENVIRONMENT_CHANGES_COLLECTION", bsn = re([C(0, wc), C(1, yc)], bsn), I(), Hr(), zC(), we(), ut(), dn(), nt(), rg(), wB(), E4(), jI(), I(), Jt(), rIt(), ka(), dn(), jI(), us(), Sn(), ao(), Ct(), Lp(), we(), yu(), I(), we(), Lp(), nt(), rg(), E4(), I(), Ir(), ut(), Sn(), jc();
async function _Ek(e, t, n) {
  const i = e.get(qt),
    r = e.get(Mc),
    s = t.split(/\r?\n/);
  if (s.length === 1) return !0;
  function o(g) {
    return ns(g) && (g === "auto" || g === "always" || g === "never") ? g : typeof g == "boolean" ? g ? "auto" : "never" : "auto";
  }
  const a = o(i.getValue("terminal.integrated.enableMultiLinePasteWarning"));
  if (a === "never") return !0;
  if (a === "auto") {
    if (n) return !0;
    const g = t.split(/\r?\n/);
    if (g.length === 2 && g[1].trim().length === 0) return !0;
  }
  const c = 3,
    l = 30;
  let u = k(10686, null);
  for (let g = 0; g < Math.min(s.length, c); g++) {
    const f = s[g],
      v = f.length > l ? `${f.slice(0, l)}\u2026` : f;
    u += `
${v}`;
  }
  s.length > c && (u += `
\u2026`);
  const {
    result: h,
    checkboxChecked: p
  } = await r.prompt({
    message: k(10687, null, s.length),
    detail: u,
    type: "warning",
    buttons: [{
      label: k(10688, null),
      run: () => ({
        confirmed: !0,
        singleLine: !1
      })
    }, {
      label: k(10689, null),
      run: () => ({
        confirmed: !0,
        singleLine: !0
      })
    }],
    cancelButton: !0,
    checkbox: {
      label: k(10690, null)
    }
  });
  return h ? (h.confirmed && p && (await i.updateValue("terminal.integrated.enableMultiLinePasteWarning", "never")), h.singleLine ? {
    modifiedText: t.replace(/\r?\n/g, "")
  } : h.confirmed) : !1;
}
Ct(), sMe(), Sn(), qn(), tr(), wB(), ut(), dn(), jI(), Hr(), Mpe(), Ir();
var LFe = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this._ctx = e, this._clipboardService = t, this._configurationService = n, this._instantiationService = i, this._notificationService = r, this._terminalConfigurationService = s, this._overrideCopySelection = void 0, this._onWillPaste = this._register(new be()), this.onWillPaste = this._onWillPaste.event, this._onDidPaste = this._register(new be()), this.onDidPaste = this._onDidPaste.event;
  }
  static get(e) {
    return e.getContribution(LFe.ID);
  }
  xtermReady(e) {
    this._xterm = e, this._register(e.onDidRequestCopyAsHtml(t => this.copySelection(!0, t.command))), this._register(e.raw.onSelectionChange(async () => {
      if (this._configurationService.getValue("terminal.integrated.copyOnSelection")) {
        if (this._overrideCopySelection === !1) return;
        this._ctx.instance.hasSelection() && (await this.copySelection());
      }
    }));
  }
  async copySelection(e, t) {
    this._xterm?.copySelection(e, t);
  }
  async paste() {
    await this._paste(await this._clipboardService.readText());
  }
  async pasteSelection() {
    await this._paste(await this._clipboardService.readText("selection"));
  }
  async _paste(e) {
    if (!this._xterm) return;
    let t = e;
    const n = await this._instantiationService.invokeFunction(_Ek, t, this._xterm?.raw.modes.bracketedPasteMode);
    n && (typeof n == "object" && (t = n.modifiedText), this._ctx.instance.focus(), this._onWillPaste.fire(t), this._xterm.raw.paste(t), this._onDidPaste.fire(t));
  }
  async handleMouseEvent(e) {
    switch (e.button) {
      case 1:
        {
          if (this._terminalConfigurationService.config.middleClickBehavior === "paste") return this.paste(), {
            handled: !0
          };
          break;
        }
      case 2:
        {
          if (e.shiftKey) return;
          const t = this._terminalConfigurationService.config.rightClickBehavior;
          return t !== "copyPaste" && t !== "paste" ? void 0 : (t === "copyPaste" && this._ctx.instance.hasSelection() ? (await this.copySelection(), this._ctx.instance.clearSelection()) : l$.clipboard.readText ? this.paste() : this._notificationService.info(`This browser doesn't support the clipboard.readText API needed to trigger a paste, try ${Di ? "\u2318" : "Ctrl"}+V instead.`), Di && setTimeout(() => this._ctx.instance.clearSelection(), 0), {
            handled: !0
          });
        }
    }
  }
  overrideCopyOnSelection(e) {
    if (this._overrideCopySelection !== void 0) throw new Error("Cannot set a copy on selection override multiple times");
    return this._overrideCopySelection = e, en(() => this._overrideCopySelection = void 0);
  }
};
LFe.ID = "terminal.clipboard", LFe = re([C(1, Fu), C(2, qt), C(3, wt), C(4, pi), C(5, N8)], LFe), T4(LFe.ID, LFe, !1);
var Jct = he.or(Or.processSupported, Or.terminalHasBeenCreated);
eC({
  id: "workbench.action.terminal.copyLastCommand",
  title: De(10678, "Copy Last Command"),
  precondition: Jct,
  run: async (e, t, n) => {
    const i = n.get(Fu),
      r = e.capabilities.get(2)?.commands;
    if (!r || r.length === 0) return;
    const s = r[r.length - 1];
    s.command && (await i.writeText(s.command));
  }
}), eC({
  id: "workbench.action.terminal.copyLastCommandOutput",
  title: De(10679, "Copy Last Command Output"),
  precondition: Jct,
  run: async (e, t, n) => {
    const i = n.get(Fu),
      r = e.capabilities.get(2)?.commands;
    if (!r || r.length === 0) return;
    const s = r[r.length - 1];
    if (!s?.hasOutput()) return;
    const o = s.getOutput();
    ns(o) && (await i.writeText(o));
  }
}), eC({
  id: "workbench.action.terminal.copyLastCommandAndLastCommandOutput",
  title: De(10680, "Copy Last Command and Output"),
  precondition: Jct,
  run: async (e, t, n) => {
    const i = n.get(Fu),
      r = e.capabilities.get(2)?.commands;
    if (!r || r.length === 0) return;
    const s = r[r.length - 1];
    if (!s?.hasOutput()) return;
    const o = s.getOutput();
    ns(o) && (await i.writeText(`${s.command !== "" ? s.command + `
` : ""}${o}`));
  }
}), l$.clipboard.writeText && (z8({
  id: "workbench.action.terminal.copySelection",
  title: De(10681, "Copy Selection"),
  precondition: he.or(Or.textSelectedInFocused, he.and(Jct, Or.textSelected)),
  keybinding: [{
    primary: Me.CtrlCmd | Me.Shift | ve.KeyC,
    mac: {
      primary: Me.CtrlCmd | ve.KeyC
    },
    weight: 200,
    when: he.or(he.and(Or.textSelected, Or.focus), Or.textSelectedInFocused)
  }],
  run: e => e.copySelection()
}), z8({
  id: "workbench.action.terminal.copyAndClearSelection",
  title: De(10682, "Copy and Clear Selection"),
  precondition: he.or(Or.textSelectedInFocused, he.and(Jct, Or.textSelected)),
  keybinding: [{
    win: {
      primary: Me.CtrlCmd | ve.KeyC
    },
    weight: 200,
    when: he.or(he.and(Or.textSelected, Or.focus), Or.textSelectedInFocused)
  }],
  run: async e => {
    await e.copySelection(), e.clearSelection();
  }
}), z8({
  id: "workbench.action.terminal.copySelectionAsHtml",
  title: De(10683, "Copy Selection as HTML"),
  f1: !0,
  category: Bm.actionCategory,
  precondition: he.or(Or.textSelectedInFocused, he.and(Jct, Or.textSelected)),
  run: e => e.copySelection(!0)
})), l$.clipboard.readText && eC({
  id: "workbench.action.terminal.paste",
  title: De(10684, "Paste into Active Terminal"),
  precondition: Jct,
  keybinding: [{
    primary: Me.CtrlCmd | ve.KeyV,
    win: {
      primary: Me.CtrlCmd | ve.KeyV,
      secondary: [Me.CtrlCmd | Me.Shift | ve.KeyV]
    },
    linux: {
      primary: Me.CtrlCmd | Me.Shift | ve.KeyV
    },
    weight: 200,
    when: Or.focus
  }],
  run: e => LFe.get(e)?.paste()
}), l$.clipboard.readText && ff && eC({
  id: "workbench.action.terminal.pasteSelection",
  title: De(10685, "Paste Selection into Active Terminal"),
  precondition: Jct,
  keybinding: [{
    linux: {
      primary: Me.Shift | ve.Insert
    },
    weight: 200,
    when: Or.focus
  }],
  run: e => LFe.get(e)?.pasteSelection()
}), ow();