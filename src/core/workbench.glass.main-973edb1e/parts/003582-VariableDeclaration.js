var fmt = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this._ctx = t, this._accessibilitySignalService = e, this._accessibleViewService = n, this._configurationService = i, this._contextKeyService = r, this._instantiationService = s, this._terminalService = o, this._onDidRunCommand = this._register(new ei()), this._clearRequestStore = this._register(new Pt()), this._onDidRequestClearProvider = this._clearRequestStore.add(new Ze()), this._activeInstanceClearListenerRegistered = !1, this._register(hLb.addImplementation(90, "terminal", () => this._terminalService.activeInstance !== this._ctx.instance ? !1 : (this.show(), !0), is.focus)), this._register(this._ctx.instance.onDidExecuteText(() => {
      const a = i.getValue("terminal.integrated.focusAfterRun");
      a === "terminal" ? this._ctx.instance.focus(!0) : a === "accessible-buffer" && this.show();
    })), this._register(this._configurationService.onDidChangeConfiguration(a => {
      a.affectsConfiguration("terminal.integrated.accessibleViewFocusOnCommandExecution") && this._updateCommandExecutedListener();
    })), this._register(this._ctx.instance.capabilities.onDidAddCapability(a => {
      a.capability.type === 2 && this._updateCommandExecutedListener();
    })), this._clearRequestStore.add(sn.once(this._ctx.instance.onDisposed)(() => {
      this._onDidRequestClearProvider.fire("terminal");
    }));
  }
  static get(t) {
    return t.getContribution(fmt.ID);
  }
  _registerActiveInstanceClearListener() {
    this._activeInstanceClearListenerRegistered || (this._activeInstanceClearListenerRegistered = !0, this._focusedTerminalInstance = this._terminalService.activeInstance, this._clearRequestStore.add(this._terminalService.onDidChangeActiveInstance(() => {
      this._terminalService.activeInstance && this._focusedTerminalInstance?.instanceId !== this._terminalService.activeInstance?.instanceId && (this._onDidRequestClearProvider.fire("terminal"), this._focusedTerminalInstance = this._terminalService.activeInstance);
    })));
  }
  xtermReady(t) {
    const e = this._instantiationService.createInstance(wXi, this._ctx.instance.capabilities);
    t.raw.loadAddon(e), e.activate(t.raw), this._xterm = t, this._register(this._xterm.raw.onWriteParsed(async () => {
      this._terminalService.activeInstance === this._ctx.instance && this._isTerminalAccessibleViewOpen() && this._xterm.raw.buffer.active.baseY === 0 && this.show();
    }));
    const n = sn.latch(this._xterm.raw.onScroll);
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
    const t = this._ctx.instance.capabilities.get(2);
    this._onDidRunCommand.value = t.onCommandExecuted(() => {
      this._ctx.instance.hasFocus && this.show();
    });
  }
  _isTerminalAccessibleViewOpen() {
    return TJ.getValue(this._contextKeyService) === "terminal";
  }
  show() {
    if (!this._xterm) return;
    this._registerActiveInstanceClearListener(), this._bufferTracker || (this._bufferTracker = this._register(this._instantiationService.createInstance(HQc, this._xterm))), this._bufferProvider || (this._bufferProvider = this._register(this._instantiationService.createInstance(WQc, this._ctx.instance, this._bufferTracker, () => {
      const e = this._instantiationService.createInstance(qQs, this._ctx.instance, this._xterm);
      try {
        return e.provideContent();
      } finally {
        e.dispose();
      }
    }, this._onDidRequestClearProvider.event)));
    const t = this._configurationService.getValue("terminal.integrated.accessibleViewPreserveCursorPosition") ? this._accessibleViewService.getPosition("terminal") : void 0;
    this._accessibleViewService.show(this._bufferProvider, t);
  }
  navigateToCommand(t) {
    const e = this._accessibleViewService.getPosition("terminal")?.lineNumber,
      n = this._getCommandsWithEditorLine();
    if (!n?.length || !e) return;
    const i = t === "previous" ? n.filter(o => o.lineNumber < e).sort((o, a) => a.lineNumber - o.lineNumber) : n.filter(o => o.lineNumber > e).sort((o, a) => o.lineNumber - a.lineNumber);
    if (!i.length) return;
    const r = i[0],
      s = r.command.command;
    !La && s ? (this._accessibleViewService.setPosition(new rr(r.lineNumber, 1), !0), R8(s)) : this._accessibleViewService.setPosition(new rr(r.lineNumber, 1), !0, !0), r.exitCode ? this._accessibilitySignalService.playSignal(Nb.terminalCommandFailed) : this._accessibilitySignalService.playSignal(Nb.terminalCommandSucceeded);
  }
  _getCommandsWithEditorLine() {
    const t = this._ctx.instance.capabilities.get(2),
      e = t?.commands,
      n = t?.currentCommand;
    if (!e?.length) return;
    const i = [];
    for (const r of e) {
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
  _getEditorLineForCommand(t) {
    if (!this._bufferTracker) return;
    let e;
    if (wct(t) ? e = t.marker?.line : e = t.commandStartMarker?.line, !(e === void 0 || e < 0) && (e = this._bufferTracker.bufferToEditorLineMapping.get(e), e !== void 0)) return e + 1;
  }
};
fmt.ID = "terminal.accessibleBufferProvider", fmt = Ae([F(1, Fx), F(2, Uee), F(3, fi), F(4, Dr), F(5, _n), F(6, uy)], fmt), RX(fmt.ID, fmt);
var pLb = class extends at {
  constructor() {
    super(), this._register(GQs.addImplementation(105, "terminal", async t => {
      const e = t.get(_n),
        n = t.get(uy),
        i = t.get(Uee),
        r = await n.getActiveOrCreateInstance();
      await n.revealActiveTerminal();
      const s = r?.xterm;
      s && i.show(e.createInstance(qQs, r, s));
    }, ft.or(is.focus, ft.and(q4, ft.equals(TJ.key, "terminal")))));
  }
};
RX(pLb.ID, pLb);
var BSI = class extends ln {
  constructor() {
    super({
      id: "workbench.action.terminal.focusAccessibleBuffer",
      title: xt(10651, "Focus Accessible Terminal View"),
      precondition: ft.or(is.processSupported, is.terminalHasBeenCreated),
      keybinding: [{
        primary: dt.Alt | Xe.F2,
        secondary: [dt.CtrlCmd | Xe.UpArrow],
        linux: {
          primary: dt.Alt | Xe.F2 | dt.Shift,
          secondary: [dt.CtrlCmd | Xe.UpArrow]
        },
        weight: 200,
        when: ft.and(y4, is.focus)
      }]
    });
  }
  async run(t, ...e) {
    const i = await t.get(uy).getActiveOrCreateInstance();
    i?.xterm && fmt.get(i)?.show();
  }
};
Ht(BSI), k_({
  id: "workbench.action.terminal.accessibleBufferGoToNextCommand",
  title: xt(10652, "Accessible Buffer Go to Next Command"),
  precondition: ft.or(is.processSupported, is.terminalHasBeenCreated, ft.and(q4, ft.equals(TJ.key, "terminal"))),
  keybinding: [{
    primary: dt.Alt | Xe.DownArrow,
    when: ft.and(ft.and(q4, ft.equals(TJ.key, "terminal"))),
    weight: 202
  }],
  run: async t => {
    const e = t.service.activeInstance;
    e && fmt.get(e)?.navigateToCommand("next");
  }
}), k_({
  id: "workbench.action.terminal.accessibleBufferGoToPreviousCommand",
  title: xt(10653, "Accessible Buffer Go to Previous Command"),
  precondition: ft.and(ft.or(is.processSupported, is.terminalHasBeenCreated), ft.and(q4, ft.equals(TJ.key, "terminal"))),
  keybinding: [{
    primary: dt.Alt | Xe.UpArrow,
    when: ft.and(ft.and(q4, ft.equals(TJ.key, "terminal"))),
    weight: 202
  }],
  run: async t => {
    const e = t.service.activeInstance;
    e && fmt.get(e)?.navigateToCommand("previous");
  }
}), k_({
  id: "workbench.action.terminal.scrollToBottomAccessibleView",
  title: xt(10654, "Scroll to Accessible View Bottom"),
  precondition: ft.and(ft.or(is.processSupported, is.terminalHasBeenCreated), ft.and(q4, ft.equals(TJ.key, "terminal"))),
  keybinding: {
    primary: dt.CtrlCmd | Xe.End,
    linux: {
      primary: dt.Shift | Xe.End
    },
    when: TJ.isEqualTo("terminal"),
    weight: 200
  },
  run: (t, e) => {
    const n = e.get(Uee),
      i = n.getLastPosition();
    i && n.setPosition(i, !0);
  }
}), k_({
  id: "workbench.action.terminal.scrollToTopAccessibleView",
  title: xt(10655, "Scroll to Accessible View Top"),
  precondition: ft.and(ft.or(is.processSupported, is.terminalHasBeenCreated), ft.and(q4, ft.equals(TJ.key, "terminal"))),
  keybinding: {
    primary: dt.CtrlCmd | Xe.Home,
    linux: {
      primary: dt.Shift | Xe.Home
    },
    when: TJ.isEqualTo("terminal"),
    weight: 200
  },
  run: (t, e) => e.get(Uee)?.setPosition(new rr(1, 1), !0)
}), E(), Ve(), ur(), sa(), xv(), wR();
var CXi = class extends at {
  constructor(t, e) {
    super(), this._configurationService = t, this._backendListeners = this._register(new ua());
    for (const n of e.getRegisteredBackends()) this._installListenersOnBackend(n);
    this._register(e.onDidRegisterBackend(async n => this._installListenersOnBackend(n)));
  }
  _installListenersOnBackend(t) {
    const e = this._configurationService.getValue(Blt);
    for (const n of Object.keys(e.autoReplies)) {
      const i = e.autoReplies[n];
      i && t.installAutoReply(n, i);
    }
    this._backendListeners.set(t, this._configurationService.onDidChangeConfiguration(async n => {
      if (n.affectsConfiguration("terminal.integrated.autoReplies")) {
        t.uninstallAllAutoReplies();
        const i = this._configurationService.getValue(Blt);
        for (const r of Object.keys(i.autoReplies)) {
          const s = i.autoReplies[r];
          s && t.installAutoReply(r, s);
        }
      }
    }));
  }
};
CXi.ID = "terminalAutoReplies", CXi = Ae([F(0, fi), F(1, xJ)], CXi), Wo(CXi.ID, CXi, Ho.AfterRestored), E(), Xn(), za(), qt(), Ve(), Sn(), Lt(), Wm(), M_(), ds(), ur(), Vi(), fs(), kc(), Gu(), UC(), wr(), fL(), jG(), PX(), ex(), k_({
  id: "workbench.action.terminal.showTextureAtlas",
  title: xt(10707, "Show Terminal Texture Atlas"),
  category: Zi.Developer,
  precondition: ft.or(is.isOpen),
  run: async (t, e) => {
    const n = e.get(Vr),
      i = e.get(oc),
      r = e.get(kr),
      s = await t.service.activeInstance?.xterm?.textureAtlas;
    if (!s) return;
    const o = r.getWorkspace().folders[0].uri,
      a = st.joinPath(o, "textureAtlas.png"),
      l = document.createElement("canvas");
    l.width = s.width, l.height = s.height;
    const c = l.getContext("bitmaprenderer");
    if (!c) return;
    c.transferFromImageBitmap(s);
    const u = await new Promise(d => l.toBlob(d));
    u && (await n.writeFile(a, Ar.wrap(new Uint8Array(await u.arrayBuffer()))), i.open(a));
  }
}), k_({
  id: "workbench.action.terminal.writeDataToTerminal",
  title: xt(10708, "Write Data to Terminal"),
  category: Zi.Developer,
  run: async (t, e) => {
    const n = e.get(Pl),
      i = await t.service.getActiveOrCreateInstance();
    if (await t.service.revealActiveTerminal(), await i.processReady, !i.xterm) throw new Error("Cannot write data to terminal if xterm isn't initialized");
    const r = await n.input({
      value: "",
      placeHolder: "Enter data (supports \\n, \\r, \\xAB)",
      prompt: D(10705, null)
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
}), k_({
  id: "workbench.action.terminal.recordSession",
  title: xt(10709, "Record Terminal Session"),
  category: Zi.Developer,
  run: async (t, e) => {
    const n = e.get(Wf),
      i = e.get(sr),
      r = e.get(zD),
      s = new Pt(),
      o = D(10706, null),
      a = {
        text: o,
        name: o,
        ariaLabel: o,
        showProgress: !0
      },
      l = r.addEntry(a, "recordSession", 0);
    s.add(l);
    const c = await t.service.createTerminal();
    return t.service.setActiveInstance(c), await t.service.revealActiveTerminal(), await Promise.all([c.processReady, c.focusWhenReady(!0)]), new Promise(u => {
      const d = [],
        h = () => {
          const g = JSON.stringify(d, null, 2);
          n.writeText(g), s.dispose(), u();
        },
        p = s.add(new OI(5e3));
      s.add(sn.runAndSubscribe(c.onDimensionsChanged, () => {
        d.push({
          type: "resize",
          cols: c.cols,
          rows: c.rows
        }), p.trigger(h);
      })), s.add(i.onWillExecuteCommand(g => {
        d.push({
          type: "command",
          id: g.commandId
        }), p.trigger(h);
      })), s.add(c.onWillData(g => {
        d.push({
          type: "output",
          data: g
        }), p.trigger(h);
      })), s.add(c.onDidSendText(g => {
        d.push({
          type: "sendText",
          data: g
        }), p.trigger(h);
      })), s.add(c.xterm.raw.onData(g => {
        d.push({
          type: "input",
          data: g
        }), p.trigger(h);
      }));
      let f = !1;
      s.add(sn.runAndSubscribe(c.capabilities.onDidAddCapability, g => {
        if (f) return;
        const _ = c.capabilities.get(2);
        _ && (s.add(_.promptInputModel.onDidChangeInput(b => {
          d.push({
            type: "promptInputChange",
            data: _.promptInputModel.getCombinedString()
          }), p.trigger(h);
        })), f = !0);
      }));
    });
  }
}), k_({
  id: "workbench.action.terminal.restartPtyHost",
  title: xt(10710, "Restart Pty Host"),
  category: Zi.Developer,
  run: async (t, e) => {
    const n = e.get(K4),
      i = Array.from(t.instanceService.getRegisteredBackends()),
      r = i.filter(o => !o.isResponsive),
      s = r.length > 0 ? r : i;
    for (const o of s) n.warn(`Restarting pty host for authority "${o.remoteAuthority}"`), o.restartPtyHost();
  }
});
var r$n = class extends at {
  constructor(t, e) {
    super(), this._ctx = t, this._configurationService = e, this._activeDevModeDisposables = this._register(new ei()), this._currentColor = 0, this._state = 0, this._register(this._configurationService.onDidChangeConfiguration(n => {
      n.affectsConfiguration("terminal.integrated.developer.devMode") && this._updateDevMode();
    }));
  }
  static get(t) {
    return t.getContribution(r$n.ID);
  }
  xtermReady(t) {
    this._xterm = t, this._updateDevMode();
  }
  _updateDevMode() {
    const t = this._isEnabled();
    this._xterm?.raw.element?.classList.toggle("dev-mode", t);
    const e = this._ctx.instance.capabilities.get(2);
    if (t) {
      if (e) {
        if (this._state === 2) return;
        this._state = 2;
        const n = new ua(),
          i = new Pt();
        this._activeDevModeDisposables.value = bS(n, i, this._ctx.instance.onDidBlur(() => this._updateDevMode()), this._ctx.instance.onDidFocus(() => this._updateDevMode()), e.promptInputModel.onDidChangeInput(() => this._updateDevMode()), e.onCommandFinished(r => {
          const s = `color-${this._currentColor}`,
            o = [];
          if (n.set(r, bS(...o)), r.promptStartMarker) {
            const a = this._ctx.instance.xterm.raw?.registerDecoration({
              marker: r.promptStartMarker
            });
            a && (o.push(a), i.add(a.onRender(l => {
              l.textContent = "A", l.classList.add("xterm-sequence-decoration", "top", "left", s);
            })));
          }
          if (r.marker) {
            const a = this._ctx.instance.xterm.raw?.registerDecoration({
              marker: r.marker,
              x: r.startX
            });
            a && (o.push(a), i.add(a.onRender(l => {
              l.textContent = "B", l.classList.add("xterm-sequence-decoration", "top", "right", s);
            })));
          }
          if (r.executedMarker) {
            const a = this._ctx.instance.xterm.raw?.registerDecoration({
              marker: r.executedMarker,
              x: r.executedX
            });
            a && (o.push(a), i.add(a.onRender(l => {
              l.textContent = "C", l.classList.add("xterm-sequence-decoration", "bottom", "left", s);
            })));
          }
          if (r.endMarker) {
            const a = this._ctx.instance.xterm.raw?.registerDecoration({
              marker: r.endMarker
            });
            a && (o.push(a), i.add(a.onRender(l => {
              l.textContent = "D", l.classList.add("xterm-sequence-decoration", "bottom", "right", s);
            })));
          }
          this._currentColor = (this._currentColor + 1) % 2;
        }), e.onCommandInvalidated(r => {
          for (const s of r) {
            const o = n.get(s);
            o && Bc(o), n.deleteAndDispose(s);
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
r$n.ID = "terminal.devMode", r$n = Ae([F(1, fi)], r$n), RX(r$n.ID, r$n), E(), Sn(), qt(), Ep(), Pm(), Lt(), kt(), prg(), jG(), $o(), ER({
  id: "workbench.action.terminal.showEnvironmentContributions",
  title: xt(10714, "Show Environment Contributions"),
  run: async (t, e, n, i) => {
    const r = t.extEnvironmentVariableCollection;
    if (r) {
      const s = i,
        a = n.get(_n).createInstance(s$n),
        l = n.get(mr),
        c = new Date().getTime(),
        u = s?.workspaceFolder ? ` - ${s.workspaceFolder.name}` : "",
        d = await a.provideTextContent(st.from({
          scheme: s$n.scheme,
          path: `Environment changes${u}`,
          fragment: USI(r, s),
          query: `environment-collection-${c}`
        }));
      d && (await l.openEditor({
        resource: d.uri
      }));
    }
  }
});
function USI(t, e) {
  let n = `# ${D(10711, null)}`;
  const i = t.getDescriptionMap(void 0),
    r = t.getDescriptionMap(e);
  for (const [s, o] of t.collections) {
    n += `

## ${D(10712, null, s)}`, n += `
`;
    const a = i.get(s);
    a && (n += `
${a}
`);
    const l = r.get(s);
    if (l) {
      const c = a ? ` (${D(10713, null)})` : "";
      n += `
${l}${c}
`;
    }
    for (const c of o.map.values()) jSI(c, e) !== !1 && (n += `
- \`${$SI(c.type, c.value, c.variable)}\``);
  }
  return n;
}
function jSI(t, e) {
  return !!(!t.scope || t.scope.workspaceFolder && e?.workspaceFolder && t.scope.workspaceFolder.index === e.workspaceFolder.index);
}
function $SI(t, e, n) {
  switch (t) {
    case A9e.Prepend:
      return `${n}=${e}\${env:${n}}`;
    case A9e.Append:
      return `${n}=\${env:${n}}${e}`;
    default:
      return `${n}=${e}`;
  }
}
var s$n = class {
  constructor(t, e) {
    this._modelService = e, t.registerTextModelContentProvider(s$n.scheme, this);
  }
  async provideTextContent(t) {
    const e = this._modelService.getModel(t);
    return e && !e.isDisposed() ? e : this._modelService.createModel(t.fragment, {
      languageId: "markdown",
      onDidChange: sn.None
    }, t, !1);
  }
};
s$n.scheme = "ENVIRONMENT_CHANGES_COLLECTION", s$n = Ae([F(0, zh), F(1, ld)], s$n), E(), Oa(), cP(), Ve(), Lt(), Vi(), kt(), E(), Rr(), Lt(), ds(), ur(), g2(), YT(), R6n(), E(), Vi();
var iqR = new pn("inSearchEditor", !1),
  zQs = "search.action.openEditor";
Vi(), ss(), Oa(), w4e(), sDe(), fs(), wr(), fU(), r7(), bi(), E(), qn(), Lt(), oN(), E(), eAn(), Js();
var GQc = -1,
  qQc = -1;
function HSI(t, e, n = "default") {
  if (JEe(t) && ZEe(e)) return 1;
  if (JEe(e) && ZEe(t)) return -1;
  if (ZEe(t) && ZEe(e)) {
    if (GQc = t.index(), qQc = e.index(), GQc !== -1 && qQc !== -1) return GQc - qQc;
    switch (n) {
      case "countDescending":
        return e.count() - t.count();
      case "countAscending":
        return t.count() - e.count();
      case "type":
        return uof(t.name(), e.name());
      case "fileNames":
        return yat(t.name(), e.name());
      default:
        return !t.resource || !e.resource ? 0 : tss(t.resource.fsPath, e.resource.fsPath) || yat(t.name(), e.name());
    }
  }
  if (JEe(t) && JEe(e)) switch (n) {
    case "countDescending":
      return e.count() - t.count();
    case "countAscending":
      return t.count() - e.count();
    case "type":
      return uof(t.name(), e.name());
    case "fileNames":
      return yat(t.name(), e.name());
    case "modified":
      {
        const i = t.fileStat,
          r = e.fileStat;
        if (i && r) return r.mtime - i.mtime;
      }
    default:
      return tss(t.resource.fsPath, e.resource.fsPath) || yat(t.name(), e.name());
  }
  return LBc(t) && LBc(e) ? WSI(t, e) : l3t(t) && l3t(e) ? zt.compareRangesUsingStarts(t.range(), e.range()) : 0;
}
function WSI(t, e) {
  return t.cellIndex === e.cellIndex ? t.webviewIndex !== void 0 && e.webviewIndex !== void 0 ? t.webviewIndex - e.webviewIndex : t.webviewIndex === void 0 && e.webviewIndex === void 0 ? zt.compareRangesUsingStarts(t.range(), e.range()) : t.webviewIndex !== void 0 ? 1 : -1 : t.cellIndex < e.cellIndex ? -1 : 1;
}
function GSI(t, e, n = "default") {
  const i = nfb(t),
    r = nfb(e);
  let s = i.length - 1,
    o = r.length - 1;
  for (; s >= 0 && o >= 0;) {
    if (i[s].id() !== r[o].id()) return HSI(i[s], r[o], n);
    s--, o--;
  }
  const a = s === 0,
    l = o === 0;
  return a && !l ? 1 : !a && l ? -1 : 0;
}
var Cfe = xt(9390, "Search");
function PQe(t) {
  return t.getActiveViewWithId(Sze);
}
function qSI(t, e, n) {
  let i = t.getSelection().filter(r => r !== null).sort((r, s) => GSI(r, s, n.sortOrder));
  return e && !(i.length > 1 && i.includes(e)) && (i = [e]), i;
}
function zQc(t, e) {
  return t.openView(Sze, e).then(n => n ?? void 0);
}
wle(), CV(), Yi(), Nd(), $o(), E(), Lt(), g2(), YT(), E(), vs(), Lt(), v_();
var rqR = Xa("search-details", yt.ellipsis, D(9439, null)),
  sqR = Xa("search-see-more", yt.goToSearch, D(9440, null)),
  oqR = Xa("search-show-context", yt.listSelection, D(9441, null)),
  aqR = Xa("search-hide-replace", yt.chevronRight, D(9442, null)),
  lqR = Xa("search-show-replace", yt.chevronDown, D(9443, null)),
  cqR = Xa("search-replace-all", yt.replaceAll, D(9444, null)),
  uqR = Xa("search-replace", yt.replace, D(9445, null)),
  dqR = Xa("search-remove", yt.close, D(9446, null)),
  zSI = Xa("search-refresh", yt.refresh, D(9447, null)),
  VSI = Xa("search-collapse-results", yt.collapseAll, D(9448, null)),
  KSI = Xa("search-expand-results", yt.expandAll, D(9449, null)),
  YSI = Xa("search-tree", yt.listTree, D(9450, null)),
  XSI = Xa("search-list", yt.listFlat, D(9451, null)),
  QSI = Xa("search-clear-results", yt.clearAll, D(9452, null)),
  ZSI = Xa("search-stop", yt.searchStop, D(9453, null)),
  hqR = Xa("search-view-icon", yt.search, D(9454, null)),
  pqR = Xa("search-new-editor", yt.newFile, D(9455, null)),
  mqR = Xa("search-open-in-file", yt.goToFile, D(9456, null));
R6n(), E(), qt(), er(), Eo(), kt();
var JSI = Qn("searchHistoryService"),
  fIe = class {
    constructor(t) {
      this.storageService = t, this._onDidClearHistory = new Ze(), this.onDidClearHistory = this._onDidClearHistory.event;
    }
    clearHistory() {
      this.storageService.remove(fIe.SEARCH_HISTORY_KEY, 1), this._onDidClearHistory.fire();
    }
    load() {
      let t;
      const e = this.storageService.get(fIe.SEARCH_HISTORY_KEY, 1);
      if (e) try {
        t = fIe.bounded(JSON.parse(e));
      } catch {}
      return t || {};
    }
    save(t) {
      t = fIe.bounded(t), NOe(t) ? this.storageService.remove(fIe.SEARCH_HISTORY_KEY, 1) : this.storageService.store(fIe.SEARCH_HISTORY_KEY, JSON.stringify(t), 1, 0);
    }
    static bounded(t) {
      const e = {};
      for (const n of ["search", "replace", "include", "exclude"]) {
        const i = t[n],
          r = Array.isArray(i) ? i.filter(s => typeof s == "string" && s.length <= fIe.MAX_ENTRY_LENGTH) : void 0;
        r && r.length && (e[n] = r.slice(-fIe.MAX_ENTRIES_PER_KEY));
      }
      return e;
    }
  };
fIe.SEARCH_HISTORY_KEY = "workbench.search.history", fIe.MAX_ENTRY_LENGTH = 2048, fIe.MAX_ENTRIES_PER_KEY = 100, fIe = Ae([F(0, yi)], fIe), oN(), Vi(), ss(), Oa(), lAi(), Ht(class extends ln {
  constructor() {
    super({
      id: sre.ClearSearchHistoryCommandId,
      title: xt(9430, "Clear Search History"),
      category: Cfe,
      f1: !0
    });
  }
  async run(e) {
    ekI(e);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: sre.CancelSearchActionId,
      title: xt(9431, "Cancel Search"),
      icon: ZSI,
      category: Cfe,
      f1: !0,
      precondition: Bcs.isEqualTo(aAi.Idle).negate(),
      keybinding: {
        weight: 200,
        when: ft.and(yI.SearchViewVisibleKey, GI),
        primary: Xe.Escape
      },
      menu: [{
        id: Nt.ViewTitle,
        group: "navigation",
        order: 0,
        when: ft.and(ft.equals("view", Sze), Bcs.isEqualTo(aAi.SlowSearch))
      }]
    });
  }
  run(e) {
    return ikI(e);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: sre.RefreshSearchResultsActionId,
      title: xt(9432, "Refresh"),
      icon: zSI,
      precondition: yI.ViewHasSearchPatternKey,
      category: Cfe,
      f1: !0,
      menu: [{
        id: Nt.ViewTitle,
        group: "navigation",
        order: 0,
        when: ft.and(ft.equals("view", Sze), Bcs.isEqualTo(aAi.SlowSearch).negate())
      }]
    });
  }
  run(e, ...n) {
    return rkI(e);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: sre.CollapseSearchResultsActionId,
      title: xt(9433, "Collapse All"),
      category: Cfe,
      icon: VSI,
      f1: !0,
      precondition: ft.and(yI.HasSearchResults, yI.ViewHasSomeCollapsibleKey),
      menu: [{
        id: Nt.ViewTitle,
        group: "navigation",
        order: 4,
        when: ft.and(ft.equals("view", Sze), ft.or(yI.HasSearchResults.negate(), yI.ViewHasSomeCollapsibleKey))
      }]
    });
  }
  run(e, ...n) {
    return skI(e);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: sre.ExpandSearchResultsActionId,
      title: xt(9434, "Expand All"),
      category: Cfe,
      icon: KSI,
      f1: !0,
      precondition: ft.and(yI.HasSearchResults, yI.ViewHasSomeCollapsibleKey.toNegated()),
      menu: [{
        id: Nt.ViewTitle,
        group: "navigation",
        order: 4,
        when: ft.and(ft.equals("view", Sze), yI.HasSearchResults, yI.ViewHasSomeCollapsibleKey.toNegated())
      }]
    });
  }
  async run(e, ...n) {
    return tkI(e);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: sre.ClearSearchResultsActionId,
      title: xt(9435, "Clear Search Results"),
      category: Cfe,
      icon: QSI,
      f1: !0,
      precondition: ft.or(yI.HasSearchResults, yI.ViewHasSearchPatternKey, yI.ViewHasReplacePatternKey, yI.ViewHasFilePatternKey),
      menu: [{
        id: Nt.ViewTitle,
        group: "navigation",
        order: 1,
        when: ft.equals("view", Sze)
      }]
    });
  }
  run(e, ...n) {
    return nkI(e);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: sre.ViewAsTreeActionId,
      title: xt(9436, "View as Tree"),
      category: Cfe,
      icon: XSI,
      f1: !0,
      precondition: ft.and(yI.HasSearchResults, yI.InTreeViewKey.toNegated()),
      menu: [{
        id: Nt.ViewTitle,
        group: "navigation",
        order: 2,
        when: ft.and(ft.equals("view", Sze), yI.InTreeViewKey.toNegated())
      }]
    });
  }
  async run(e, ...n) {
    const i = PQe(e.get(bb));
    i && (await i.setTreeView(!0));
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: sre.ViewAsListActionId,
      title: xt(9437, "View as List"),
      category: Cfe,
      icon: YSI,
      f1: !0,
      precondition: ft.and(yI.HasSearchResults, yI.InTreeViewKey),
      menu: [{
        id: Nt.ViewTitle,
        group: "navigation",
        order: 2,
        when: ft.and(ft.equals("view", Sze), yI.InTreeViewKey)
      }]
    });
  }
  async run(e, ...n) {
    const i = PQe(e.get(bb));
    i && (await i.setTreeView(!1));
  }
});
var ekI = t => {
  t.get(JSI).clearHistory();
};
async function tkI(t) {
  const e = t.get(bb),
    n = PQe(e);
  if (n) {
    const i = n.getControl();
    await VQc(i, void 0);
  }
}
async function VQc(t, e) {
  if (e) {
    if (!t.hasNode(e)) return;
    await t.expand(e, !0);
  }
  const n = t.getNode(e)?.children;
  if (n) for (const i of n) {
    if (Xqi(i.element)) throw Error("SearchResult should not be a child of a RenderableMatch");
    VQc(t, i.element);
  }
}
function nkI(t) {
  const e = t.get(bb);
  PQe(e)?.clearSearchResults();
}
function ikI(t) {
  const e = t.get(bb);
  PQe(e)?.cancelSearch();
}
function rkI(t) {
  const e = t.get(bb);
  PQe(e)?.triggerQueryChange({
    preserveFocus: !1
  });
}
function skI(t) {
  const e = t.get(bb),
    n = PQe(e);
  if (n) {
    const i = n.getControl(),
      r = i.navigate();
    let s = r.first(),
      o = !1,
      a = !1;
    do s = r.next(); while (a3t(s));
    if (Nzs(s) || n.isTreeLayoutViewVisible) {
      for (; s = r.next();) if (!a3t(s)) {
        if (l3t(s)) {
          o = !0;
          break;
        }
        if (n.isTreeLayoutViewVisible && !a) {
          let c = s;
          if (ZEe(s)) {
            const d = i.getCompressedTreeNode(s)?.elements[0].element;
            c = d && !l3t(d) && !a3t(d) && !Xqi(d) ? d : s;
          }
          const u = c.parent();
          a3t(u) || Nzs(u) || RBc(u) || Xqi(u) || (a = !0);
        }
      }
    }
    if (o) {
      s = r.first();
      do JEe(s) && i.collapse(s); while (s = r.next());
    } else if (a) {
      if (s = r.first(), s) do {
        let c = s;
        if (ZEe(s)) {
          const d = i.getCompressedTreeNode(s)?.elements[0].element;
          c = d && !l3t(d) && !Xqi(d) ? d : s;
        }
        const u = c.parent();
        (Nzs(u) || RBc(u)) && (i.hasNode(s) ? i.collapse(s, !0) : i.collapseAll());
      } while (s = r.next());
    } else if (a3t(r.first())) {
      s = r.first();
      do {
        if (!s) break;
        a3t(i.getParentElement(s)) && i.collapse(s);
      } while (s = r.next());
    } else i.collapseAll();
    const l = i.getFocus()[0]?.parent();
    l && (ZEe(l) || JEe(l)) && i.hasNode(l) && i.isCollapsed(l) && (i.domFocus(), i.focusFirst(), i.setSelection(i.getFocus()));
  }
}
E();
function okI(t) {
  if (!lkI(t)) return t;
  const e = t.getOriginalEditor();
  return e.hasTextFocus() ? e : t.getModifiedEditor();
}
function akI(t, e, n) {
  return typeof e.query == "string" ? !1 : t.updateTextFromFindWidgetOrSelection({
    allowUnselectedWord: typeof e.replace != "string"
  }, n);
}
function lkI(t) {
  const e = t;
  return typeof e?.getOriginalEditor == "function" && typeof e.getModifiedEditor == "function";
}
Ht(class extends ln {
  constructor() {
    super({
      id: sre.RestrictSearchToFolderId,
      title: xt(9399, "Restrict Search to Folder"),
      category: Cfe,
      keybinding: {
        weight: 200,
        when: ft.and(yI.SearchViewVisibleKey, yI.ResourceFolderFocusKey),
        primary: dt.Shift | dt.Alt | Xe.KeyF
      },
      menu: [{
        id: Nt.SearchContext,
        group: "search",
        order: 3,
        when: ft.and(yI.ResourceFolderFocusKey)
      }]
    });
  }
  async run(e, n) {
    await KQc(e, !1, !0, void 0, n);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: sre.ExpandRecursivelyCommandId,
      title: D(9395, null),
      category: Cfe,
      menu: [{
        id: Nt.SearchContext,
        when: ft.and(yI.FolderFocusKey, yI.HasSearchResults),
        group: "search",
        order: 4
      }]
    });
  }
  async run(e) {
    return ckI(e);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: sre.ExcludeFolderFromSearchId,
      title: xt(9400, "Exclude Folder from Search"),
      category: Cfe,
      menu: [{
        id: Nt.SearchContext,
        group: "search",
        order: 4,
        when: ft.and(yI.ResourceFolderFocusKey)
      }]
    });
  }
  async run(e, n) {
    await KQc(e, !1, !1, void 0, n);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: sre.RevealInSideBarForSearchResults,
      title: xt(9401, "Reveal in Explorer View"),
      category: Cfe,
      menu: [{
        id: Nt.SearchContext,
        when: ft.and(yI.FileFocusKey, yI.HasSearchResults),
        group: "search_3",
        order: 1
      }]
    });
  }
  async run(e, n) {
    const i = e.get(jO),
      r = e.get(xR),
      s = e.get(kr),
      o = PQe(e.get(bb));
    if (!o) return;
    let a;
    if (JEe(n)) a = n;else {
      n = o.getControl().getFocus()[0];
      return;
    }
    i.openPaneComposite(FMe, 0, !1).then(l => {
      if (!l) return;
      const c = l.getViewPaneContainer(),
        u = a.resource;
      if (u && s.isInsideWorkspace(u)) {
        const d = c.getExplorerView();
        d.setExpanded(!0), r.select(u, !0).then(() => d.focus(), Sr);
      }
    });
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: sre.FindInFilesActionId,
      title: {
        ...xt(9402, "Find in Files"),
        mnemonicTitle: D(9396, null)
      },
      metadata: {
        description: D(9397, null),
        args: [{
          name: D(9398, null),
          schema: {
            type: "object",
            properties: {
              query: {
                type: "string"
              },
              replace: {
                type: "string"
              },
              preserveCase: {
                type: "boolean"
              },
              triggerSearch: {
                type: "boolean"
              },
              filesToInclude: {
                type: "string"
              },
              filesToExclude: {
                type: "string"
              },
              isRegex: {
                type: "boolean"
              },
              isCaseSensitive: {
                type: "boolean"
              },
              matchWholeWord: {
                type: "boolean"
              },
              useExcludeSettingsAndIgnoreFiles: {
                type: "boolean"
              },
              onlyOpenEditors: {
                type: "boolean"
              },
              showIncludesExcludes: {
                type: "boolean"
              }
            }
          }
        }]
      },
      category: Cfe,
      keybinding: {
        weight: 200,
        primary: dt.CtrlCmd | dt.Shift | Xe.KeyF
      },
      menu: [{
        id: Nt.MenubarEditMenu,
        group: "4_find_global",
        order: 1
      }],
      f1: !0
    });
  }
  async run(e, n = {}) {
    fLb(e, n);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: sre.FindInFolderId,
      title: xt(9403, "Find in Folder..."),
      category: Cfe,
      keybinding: {
        weight: 200,
        when: ft.and(BMe, a7),
        primary: dt.Shift | dt.Alt | Xe.KeyF
      },
      menu: [{
        id: Nt.ExplorerContext,
        group: "4_search",
        order: 10,
        when: ft.and(a7)
      }]
    });
  }
  async run(e, n) {
    await KQc(e, !0, !0, n);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: sre.FindInWorkspaceId,
      title: xt(9404, "Find in Workspace..."),
      category: Cfe,
      menu: [{
        id: Nt.ExplorerContext,
        group: "4_search",
        order: 10,
        when: ft.and(pme, a7.toNegated())
      }]
    });
  }
  async run(e) {
    const i = e.get(fi).getValue().search.mode;
    if (i === "view") (await zQc(e.get(bb), !0))?.searchInFolders();else return e.get(sr).executeCommand(zQs, {
      location: i === "newEditor" ? "new" : "reuse",
      filesToInclude: ""
    });
  }
});
async function ckI(t) {
  const e = t.get(bb),
    n = PQe(e);
  if (n) {
    const i = n.getControl(),
      r = i.getFocus()[0];
    await VQc(i, r);
  }
}