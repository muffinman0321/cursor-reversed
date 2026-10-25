Tsn.ID = "terminal.mouseWheelZoom", Tsn = re([C(1, qt)], Tsn), T4(Tsn.ID, Tsn, !0), Yg({
  id: "workbench.action.terminal.fontZoomIn",
  title: De(10912, "Increase Font Size"),
  run: async (e, t) => {
    const n = t.get(qt),
      i = n.getValue("terminal.integrated.fontSize");
    if (R0(i)) {
      const r = qMa(i + 1);
      await n.updateValue("terminal.integrated.fontSize", r);
    }
  }
}), Yg({
  id: "workbench.action.terminal.fontZoomOut",
  title: De(10913, "Decrease Font Size"),
  run: async (e, t) => {
    const n = t.get(qt),
      i = n.getValue("terminal.integrated.fontSize");
    if (R0(i)) {
      const r = qMa(i - 1);
      await n.updateValue("terminal.integrated.fontSize", r);
    }
  }
}), Yg({
  id: "workbench.action.terminal.fontZoomReset",
  title: De(10914, "Reset Font Size"),
  run: async (e, t) => {
    await t.get(qt).updateValue("terminal.integrated.fontSize", $Fm);
  }
});
function qMa(e) {
  return Math.max(6, Math.min(100, e));
}
I(), ut(), ni(), Sn(), dn(), wB(), E4(), I(), Ct(), we(), Sn(), dn(), nt(), ao(), t7n(), I(), Jt(), dw(), Ct(), we(), Ls(), ut(), ni(), Sn(), dn(), ka(), ao(), K8n(), us(), rg(), BEt(), fT(), Mpe(), I(), ut(), HP();
var aIk = Nt("terminalStickyScroll.background", null, k(10835, null)),
  cIk = Nt("terminalStickyScrollHover.background", {
    dark: "#2A2D2E",
    light: "#F0F0F0",
    hcDark: "#E48B39",
    hcLight: "#0f4a85"
  }, k(10836, null));
Nt("terminalStickyScroll.border", {
  dark: null,
  light: null,
  hcDark: "#6fc3df",
  hcLight: "#0f4a85"
}, k(10837, null)), Hop();
var Esn = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(), this._instance = e, this._xterm = t, this._xtermColorProvider = n, this._commandDetection = i, this._contextMenuService = a, this._keybindingService = c, this._terminalConfigurationService = u, this._themeService = h, this._xtermAddonLoader = new rUo(), this._webglAddon = this._register(new on()), this._refreshListeners = this._register(new on()), this._state = 0, this._isRefreshQueued = !1, this._rawMaxLineCount = 5, this._ignoredCommands = [], this._ignoredCommandIds = new Set(), this._pendingShowOperation = !1, this._contextMenu = this._register(l.createMenu(Le.TerminalStickyScrollContext, o)), this._register(It.runAndSubscribe(this._xterm.raw.buffer.onBufferChange, p => {
      this._setState((p ?? this._xterm.raw.buffer.active).type === "normal" ? 1 : 0);
    })), this._register(It.runAndSubscribe(s.onDidChangeConfiguration, p => {
      (!p || p.affectsConfiguration("terminal.integrated.stickyScroll.maxLineCount")) && (this._rawMaxLineCount = s.getValue("terminal.integrated.stickyScroll.maxLineCount")), (!p || p.affectsConfiguration("terminal.integrated.stickyScroll.ignoredCommands")) && (this._ignoredCommands = s.getValue("terminal.integrated.stickyScroll.ignoredCommands"), this._ignoredCommandIds = lIk(this._ignoredCommands));
    })), this._register(this._instance.onDidChangeTarget(() => this._syncOptions())), r.then(p => {
      this._store.isDisposed || (this._stickyScrollOverlay = this._register(new p({
        rows: 1,
        cols: this._xterm.raw.cols,
        allowProposedApi: !0,
        ...this._getOptions()
      })), this._refreshGpuAcceleration(), this._register(s.onDidChangeConfiguration(g => {
        g.affectsConfiguration(N$e) && this._syncOptions();
      })), this._register(this._themeService.onDidColorThemeChange(() => {
        this._syncOptions();
      })), this._register(this._xterm.raw.onResize(() => {
        this._syncOptions(), this._refresh();
      })), this._register(this._instance.onDidChangeVisibility(g => {
        g && this._refresh();
      })), this._xtermAddonLoader.importAddon("serialize").then(g => {
        this._store.isDisposed || (this._serializeAddon = this._register(new g()), this._xterm.raw.loadAddon(this._serializeAddon), this._refresh());
      }));
    });
  }
  lockHide() {
    this._element?.classList.add("lock-hide");
  }
  unlockHide() {
    this._element?.classList.remove("lock-hide");
  }
  _setState(e) {
    if (this._state !== e) switch (e) {
      case 0:
        {
          this._setVisible(!1), this._uninstallRefreshListeners();
          break;
        }
      case 1:
        {
          this._refresh(), this._installRefreshListeners();
          break;
        }
    }
  }
  _installRefreshListeners() {
    this._refreshListeners.value || (this._refreshListeners.value = T_(It.any(this._xterm.raw.onScroll, this._xterm.raw.onLineFeed, this._xterm.raw.onCursorMove)(() => this._refresh()), Xp(this._xterm.raw.element.querySelector(".xterm-viewport"), "scroll", () => this._refresh())));
  }
  _uninstallRefreshListeners() {
    this._refreshListeners.clear();
  }
  _setVisible(e) {
    e ? (this._pendingShowOperation = !0, this._show()) : this._hide();
  }
  _show() {
    this._pendingShowOperation && (this._ensureElement(), this._element?.classList.toggle("visible", !0)), this._pendingShowOperation = !1;
  }
  _hide() {
    this._pendingShowOperation = !1, this._element?.classList.toggle("visible", !1);
  }
  _refresh() {
    this._isRefreshQueued || (this._isRefreshQueued = !0, queueMicrotask(() => {
      this._refreshNow(), this._isRefreshQueued = !1;
    }));
  }
  _refreshNow() {
    const e = this._commandDetection.getCommandForLine(this._xterm.raw.buffer.active.viewportY);
    if (this._currentStickyCommand = void 0, !e || this._isIgnoredCommand(e)) {
      this._setVisible(!1);
      return;
    }
    if (!_He(e)) {
      const n = this._commandDetection.currentCommand;
      if (n?.commandStartMarker && n.commandExecutedMarker) {
        this._updateContent(n, n.commandStartMarker);
        return;
      }
      this._setVisible(!1);
      return;
    }
    const t = e.marker;
    if (!t || t.line === -1) {
      this._setVisible(!1);
      return;
    }
    this._updateContent(e, t);
  }
  _updateContent(e, t) {
    const n = this._xterm.raw;
    if (!n.element?.parentElement || !this._stickyScrollOverlay || !this._serializeAddon) return;
    if (e.promptStartMarker?.line === -1) {
      this._setVisible(!1);
      return;
    }
    const i = n.buffer.active,
      r = e.getPromptRowCount(),
      s = e.getCommandRowCount(),
      o = t.line - (r - 1),
      a = !_He(e),
      c = !a && e.endMarker ? Math.max(i.viewportY - e.endMarker.line + 1, 0) : 0,
      l = Math.min(this._rawMaxLineCount, Math.floor(n.rows * .4)),
      u = Math.min(r + s - 1, l) - c,
      h = u < r + s - 1;
    if (i.viewportY <= o) {
      this._setVisible(!1);
      return;
    }
    if (a && i.viewportY === i.baseY && i.cursorY === n.rows - 1) {
      const g = i.getLine(i.baseY + n.rows - 1);
      if (i.cursorX === 1 && c3m(g, ":") || i.cursorX === 5 && c3m(g, "(END)")) {
        this._setVisible(!1);
        return;
      }
    }
    const p = this._serializeAddon.serialize({
      range: {
        start: o + c,
        end: o + c + Math.max(u - 1, 0)
      }
    }) + (h ? "\x1B[0m \u2026" : "");
    if (a && tue(p).length === 0) {
      this._setVisible(!1);
      return;
    }
    if ((p && this._currentContent !== p || this._stickyScrollOverlay.cols !== n.cols || this._stickyScrollOverlay.rows !== u) && (this._stickyScrollOverlay.resize(this._stickyScrollOverlay.cols, u), this._stickyScrollOverlay.write("\x1B[0m\x1B[H\x1B[2J"), this._stickyScrollOverlay.write(p), this._currentContent = p), p) {
      if (this._currentStickyCommand = e, this._setVisible(!0), this._element) {
        const g = n.element.getBoundingClientRect();
        if (g.height > 0) {
          const f = g.height / n.rows,
            v = u * f;
          let b = 0;
          if (!a && e.endMarker && e.endMarker.line !== -1) {
            const y = Math.min(e.endMarker.line, i.baseY + i.cursorY);
            i.viewportY + u > y && (b = (i.viewportY + u - y) * f);
          }
          this._element.style.bottom = `${g.height - v + 1 + b}px`;
        }
      }
    } else this._setVisible(!1);
  }
  _ensureElement() {
    if (this._element || !this._stickyScrollOverlay || !this._xterm?.raw.element?.parentElement) return;
    const e = this._stickyScrollOverlay,
      t = ze(".hover-overlay");
    this._element = ze(".terminal-sticky-scroll", void 0, t), this._xterm.raw.element.parentElement.append(this._element), this._register(en(() => this._element?.remove()));
    let n = k(10838, null);
    const i = this._keybindingService.lookupKeybinding("workbench.action.terminal.scrollToPreviousCommand");
    if (i) {
      const o = i.getLabel();
      o && (n += `
` + k(10839, null, Bm.scrollToPreviousCommand.value, o));
    }
    const r = this._keybindingService.lookupKeybinding("workbench.action.terminal.scrollToNextCommand");
    if (r) {
      const o = r.getLabel();
      o && (n += `
` + k(10840, null, Bm.scrollToNextCommand.value, o));
    }
    t.title = n;
    const s = this._xterm.raw._core.viewport?.scrollBarWidth;
    s !== void 0 && (this._element.style.right = `${s}px`), this._stickyScrollOverlay.open(this._element), this._stickyScrollOverlay.attachCustomKeyEventHandler(o => o.key !== "Tab"), this._xtermAddonLoader.importAddon("ligatures").then(o => {
      this._store.isDisposed || !this._stickyScrollOverlay || (this._ligaturesAddon = new o(), this._stickyScrollOverlay.loadAddon(this._ligaturesAddon));
    }), this._register(Xp(t, "click", () => {
      this._xterm && this._currentStickyCommand && (this._xterm.markTracker.revealCommand(this._currentStickyCommand), this._instance.focus());
    })), this._register(Xp(t, "wheel", o => this._xterm?.raw.element?.dispatchEvent(new WheelEvent(o.type, o)))), this._register(Yt(t, "mousedown", o => {
      o.stopImmediatePropagation(), o.preventDefault();
    })), this._register(Yt(t, "contextmenu", o => {
      o.stopImmediatePropagation(), o.preventDefault(), B8n(Ii(t), o, this._instance, this._contextMenu, this._contextMenuService);
    })), this._register(Xp(t, "mouseover", () => e.options.theme = this._getTheme(!0))), this._register(Xp(t, "mouseleave", () => e.options.theme = this._getTheme(!1)));
  }
  _syncOptions() {
    this._stickyScrollOverlay && (this._stickyScrollOverlay.resize(this._xterm.raw.cols, this._stickyScrollOverlay.rows), this._stickyScrollOverlay.options = this._getOptions(), this._refreshGpuAcceleration());
  }
  _getOptions() {
    const e = this._xterm.raw.options;
    return {
      cursorInactiveStyle: "none",
      scrollback: 0,
      logLevel: "off",
      theme: this._getTheme(!1),
      documentOverride: e.documentOverride,
      fontFamily: e.fontFamily,
      fontWeight: e.fontWeight,
      fontWeightBold: e.fontWeightBold,
      fontSize: e.fontSize,
      letterSpacing: e.letterSpacing,
      lineHeight: e.lineHeight,
      drawBoldTextInBrightColors: e.drawBoldTextInBrightColors,
      minimumContrastRatio: e.minimumContrastRatio,
      tabStopWidth: e.tabStopWidth
    };
  }
  async _refreshGpuAcceleration() {
    if (this._shouldLoadWebgl() && (!this._webglAddon.value || this._webglAddonCustomGlyphs !== this._terminalConfigurationService.config.customGlyphs)) {
      const e = await this._xtermAddonLoader.importAddon("webgl");
      if (this._store.isDisposed) return;
      this._webglAddon.value = new e({
        customGlyphs: this._terminalConfigurationService.config.customGlyphs
      }), this._webglAddonCustomGlyphs = this._terminalConfigurationService.config.customGlyphs, this._stickyScrollOverlay?.loadAddon(this._webglAddon.value);
    } else !this._shouldLoadWebgl() && this._webglAddon.value && this._webglAddon.clear();
  }
  _shouldLoadWebgl() {
    return this._terminalConfigurationService.config.gpuAcceleration === "auto" || this._terminalConfigurationService.config.gpuAcceleration === "on";
  }
  _getTheme(e) {
    const t = this._themeService.getColorTheme();
    return {
      ...this._xterm.getXtermTheme(),
      background: e ? t.getColor(cIk)?.toString() ?? this._xtermColorProvider.getBackgroundColor(t)?.toString() : t.getColor(aIk)?.toString() ?? this._xtermColorProvider.getBackgroundColor(t)?.toString(),
      selectionBackground: void 0,
      selectionInactiveBackground: void 0
    };
  }
  _isIgnoredCommand(e) {
    return e.command ? this._ignoredCommandIds.has(e.command.trim().toLowerCase()) : !1;
  }
};
re([FU(100)], Esn.prototype, "_show", null), re([Bft(0)], Esn.prototype, "_syncOptions", null), re([Bft(0)], Esn.prototype, "_refreshGpuAcceleration", null), Esn = re([C(5, qt), C(6, Tn), C(7, Jo), C(8, Yr), C(9, hu), C(10, N8), C(11, Gr)], Esn);
function lIk(e) {
  const t = new Set();
  for (let n = 0; n < e.length; n++) t.add(e[n].toLowerCase());
  return t;
}
function c3m(e, t) {
  if (!e) return !1;
  for (let n = 0; n < t.length; n++) if (e.getCell(n)?.getChars() !== t[n]) return !1;
  return !0;
}
var Isn = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this._ctx = e, this._configurationService = t, this._contextKeyService = n, this._instantiationService = i, this._keybindingService = r, this._overlay = this._register(new on()), this._enableListeners = this._register(new on()), this._disableListeners = this._register(new on()), this._register(It.runAndSubscribe(this._configurationService.onDidChangeConfiguration, s => {
      (!s || s.affectsConfiguration("terminal.integrated.stickyScroll.enabled")) && this._refreshState();
    }));
  }
  static get(e) {
    return e.getContribution(Isn.ID);
  }
  xtermReady(e) {
    this._xterm = e, this._refreshState();
  }
  xtermOpen(e) {
    this._refreshState();
  }
  hideLock() {
    this._overlay.value?.lockHide();
  }
  hideUnlock() {
    this._overlay.value?.unlockHide();
  }
  _refreshState() {
    this._overlay.value ? this._tryDisable() : this._tryEnable(), this._overlay.value ? (this._enableListeners.clear(), this._disableListeners.value || (this._disableListeners.value = this._ctx.instance.capabilities.onDidRemoveCapability(e => {
      e.id === 2 && this._refreshState();
    }))) : (this._disableListeners.clear(), this._enableListeners.value || (this._enableListeners.value = this._ctx.instance.capabilities.onDidAddCapability(e => {
      e.id === 2 && this._refreshState();
    })));
  }
  _tryEnable() {
    if (this._shouldBeEnabled()) {
      const e = S9.getXtermConstructor(this._keybindingService, this._contextKeyService);
      this._overlay.value = this._instantiationService.createInstance(Esn, this._ctx.instance, this._xterm, this._instantiationService.createInstance(e7n, this._ctx.instance.targetRef), this._ctx.instance.capabilities.get(2), e);
    }
  }
  _tryDisable() {
    this._shouldBeEnabled() || this._overlay.clear();
  }
  _shouldBeEnabled() {
    if (this._ctx.instance.shellLaunchConfig.hideFromUser) return !1;
    const e = this._ctx.instance.capabilities.get(2);
    return !!(this._configurationService.getValue("terminal.integrated.stickyScroll.enabled") && e && this._xterm?.raw?.element);
  }
};
Isn.ID = "terminal.stickyScroll", Isn = re([C(1, qt), C(2, Tn), C(3, wt), C(4, Yr)], Isn), T4(Isn.ID, Isn), Yg({
  id: "workbench.action.terminal.toggleStickyScroll",
  title: De(10834, "Toggle Sticky Scroll"),
  toggled: {
    condition: he.equals("config.terminal.integrated.stickyScroll.enabled", !0),
    title: k(10832, null),
    mnemonicTitle: k(10833, null)
  },
  run: (e, t) => {
    const n = t.get(qt),
      i = !n.getValue("terminal.integrated.stickyScroll.enabled");
    return n.updateValue("terminal.integrated.stickyScroll.enabled", i);
  },
  menu: [{
    id: Le.TerminalStickyScrollContext
  }]
}), I(), qn(), Ir(), ut(), tc(), wB();
function uIk(e) {
  return ns(e) ? e : void 0;
}
var l3m = De(10831, "Send Signal");
Yg({
  id: "workbench.action.terminal.sendSignal",
  title: l3m,
  f1: !Ho,
  metadata: {
    description: l3m.value,
    args: [{
      name: "args",
      schema: {
        type: "object",
        required: ["signal"],
        properties: {
          signal: {
            description: k(10817, null),
            type: "string"
          }
        }
      }
    }]
  },
  run: async (e, t, n) => {
    const i = t.get(Vs),
      r = e.service.activeInstance;
    if (!r) return;
    function s(a) {
      return up(a) && "signal" in a;
    }
    let o = s(n) ? uIk(n.signal) : void 0;
    if (!o) {
      const a = [{
          label: "SIGINT",
          description: k(10818, null)
        }, {
          label: "SIGTERM",
          description: k(10819, null)
        }, {
          label: "SIGKILL",
          description: k(10820, null)
        }, {
          label: "SIGSTOP",
          description: k(10821, null)
        }, {
          label: "SIGCONT",
          description: k(10822, null)
        }, {
          label: "SIGHUP",
          description: k(10823, null)
        }, {
          label: "SIGQUIT",
          description: k(10824, null)
        }, {
          label: "SIGUSR1",
          description: k(10825, null)
        }, {
          label: "SIGUSR2",
          description: k(10826, null)
        }, {
          type: "separator"
        }, {
          label: k(10827, null)
        }],
        c = await i.pick(a, {
          placeHolder: k(10828, null)
        });
      if (!c) return;
      if (c.label === k(10829, null)) {
        const l = await i.input({
          prompt: k(10830, null)
        });
        if (!l) return;
        o = l;
      } else o = c.label;
    }
    await r.sendSignal(o);
  }
}), I(), ut(), wi(), dn(), SZ(), tc(), pr(), aEe(), wB(), jI(), I(), ut(), Vhe(), Ky(), rg(), wi(), us(), Ar(), ZXt(), vHe(), Mpe(), Tw(), $i(), nt();
var Axe = [],
  VMt = class extends Ote {
    constructor(e, t, n, i, r, s, o) {
      super(VMt.PREFIX, {
        canAcceptInBackground: !0
      }), this._commandService = e, this._editorService = t, this._instantiationService = n, this._terminalEditorService = i, this._terminalGroupService = r, this._terminalService = s, this._themeService = o;
    }
    _getPicks(e) {
      Axe = [], Axe.push({
        type: "separator",
        label: "panel"
      });
      const t = this._terminalGroupService.groups;
      for (let s = 0; s < t.length; s++) {
        const o = t[s];
        for (let a = 0; a < o.terminalInstances.length; a++) {
          const c = o.terminalInstances[a],
            l = this._createPick(c, a, e, {
              groupIndex: s,
              groupSize: o.terminalInstances.length
            });
          l && Axe.push(l);
        }
      }
      Axe.length > 0 && Axe.push({
        type: "separator",
        label: "editor"
      });
      const n = this._terminalEditorService.instances;
      for (let s = 0; s < n.length; s++) {
        const o = n[s];
        o.target = Mf.Editor;
        const a = this._createPick(o, s, e);
        a && Axe.push(a);
      }
      Axe.length > 0 && Axe.push({
        type: "separator"
      });
      const i = k(10800, null);
      Axe.push({
        label: `$(plus) ${i}`,
        ariaLabel: i,
        accept: () => this._commandService.executeCommand("workbench.action.terminal.new")
      });
      const r = k(10801, null);
      return Axe.push({
        label: `$(plus) ${r}`,
        ariaLabel: r,
        accept: () => this._commandService.executeCommand("workbench.action.terminal.newWithProfile")
      }), Axe;
    }
    _createPick(e, t, n, i) {
      const r = this._instantiationService.invokeFunction(U4o, e),
        s = i ? i.groupSize > 1 ? `${i.groupIndex + 1}.${t + 1}` : `${i.groupIndex + 1}` : `${t + 1}`,
        o = `$(${r}) ${s}: ${e.title}`,
        a = [],
        c = Uye(e);
      c && a.push(c);
      const l = ist(e, this._themeService.getColorTheme().type);
      l && a.push(...l);
      const u = kee(n, o, !0);
      if (u) return {
        label: o,
        description: e.description,
        highlights: {
          label: u
        },
        buttons: [{
          iconClass: Ft.asClassName(Esp),
          tooltip: k(10802, null)
        }, {
          iconClass: Ft.asClassName(H4o),
          tooltip: Bm.kill.value
        }],
        iconClasses: a,
        trigger: h => {
          switch (h) {
            case 0:
              return this._commandService.executeCommand("workbench.action.terminal.rename", e), cH.NO_ACTION;
            case 1:
              return this._terminalService.safeDisposeTerminal(e), cH.REMOVE_ITEM;
          }
          return cH.NO_ACTION;
        },
        accept: (h, p) => {
          if (e.target === Mf.Editor) {
            const g = this._editorService.findEditors(e.resource);
            this._terminalEditorService.openEditor(e, {
              viewColumn: g?.[0].groupId
            }), this._terminalEditorService.setActiveInstance(e);
          } else this._terminalGroupService.showPanel(!p.inBackground), this._terminalGroupService.setActiveInstance(e);
        }
      };
    }
  };
VMt.PREFIX = "term ", VMt = re([C(0, Wn), C(1, hn), C(2, wt), C(3, a$e), C(4, rP), C(5, Af), C(6, Gr)], VMt);
var dIk = yn.as(aH.Quickaccess),
  hIk = "inTerminalPicker";
dIk.registerQuickAccessProvider({
  ctor: VMt,
  prefix: VMt.PREFIX,
  contextKey: hIk,
  placeholder: k(10797, null),
  helpEntries: [{
    description: k(10798, null),
    commandId: "workbench.action.quickOpenTerm"
  }]
});
var u3m = "workbench.action.quickOpenNavigateNextInTerminalPicker";
xi.registerCommand({
  id: u3m,
  handler: tye(u3m, !0)
});
var d3m = "workbench.action.quickOpenNavigatePreviousInTerminalPicker";
xi.registerCommand({
  id: d3m,
  handler: tye(d3m, !1)
}), Yg({
  id: "workbench.action.quickOpenTerm",
  title: De(10799, "Switch Active Terminal"),
  precondition: he.or(Or.processSupported, Or.terminalHasBeenCreated),
  run: (e, t) => t.get(Vs).quickAccess.show(VMt.PREFIX)
}), I(), Hr(), we(), ut(), Mn(), nt(), wB(), E4(), jI(), I(), Ct(), we(), Jt(), br(), ut(), Sn(), lo(), Uop(), ap(), Lr(), mc(), QT(), Mop(), xu(), hi(), Si(), Ar(), wi();
var pIk = ["quick-fix", "codicon", "terminal-command-decoration", "xterm-decoration"],
  zMa = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(), this._aliases = e, this._capabilities = t, this._accessibilitySignalService = n, this._actionWidgetService = i, this._commandService = r, this._configurationService = s, this._extensionService = o, this._labelService = a, this._openerService = c, this._telemetryService = l, this._quickFixService = u, this._commandListeners = new Map(), this._decoration = this._register(new on()), this._decorationDisposables = this._register(new on()), this._registeredSelectors = new Set(), this._didRun = !1, this._onDidRequestRerunCommand = this._register(new be()), this.onDidRequestRerunCommand = this._onDidRequestRerunCommand.event, this._onDidUpdateQuickFixes = this._register(new be()), this.onDidUpdateQuickFixes = this._onDidUpdateQuickFixes.event, this._capabilities.get(2) ? this._registerCommandHandlers() : this._register(this._capabilities.onDidAddCapabilityType(p => {
        p === 2 && this._registerCommandHandlers();
      })), this._register(this._quickFixService.onDidRegisterProvider(p => this.registerCommandFinishedListener(gIk(p))));
      for (const p of this._quickFixService.commandSelectors) this.registerCommandSelector(p);
      this._register(this._quickFixService.onDidRegisterCommandSelector(p => this.registerCommandSelector(p))), this._register(this._quickFixService.onDidUnregisterProvider(p => this._commandListeners.delete(p)));
    }
    activate(e) {
      this._terminal = e;
    }
    showMenu() {
      if (!this._currentRenderContext) return;
      const e = this._currentRenderContext.quickFixes.map(i => new fIk(i, i.type, i.source, i.label, i.kind)),
        t = {
          allActions: e,
          hasAutoFix: !1,
          hasAIFix: !1,
          allAIFixes: !1,
          validActions: e,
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
      this._actionWidgetService.show("quickFixWidget", !1, vIk(t.validActions, !0), n, this._currentRenderContext.anchor, this._currentRenderContext.parentElement);
    }
    registerCommandSelector(e) {
      if (this._registeredSelectors.has(e.id)) return;
      const t = e.commandLineMatcher.toString(),
        n = this._commandListeners.get(t) || [];
      n.push({
        id: e.id,
        type: "unresolved",
        commandLineMatcher: e.commandLineMatcher,
        outputMatcher: e.outputMatcher,
        commandExitResult: e.commandExitResult,
        kind: e.kind
      }), this._registeredSelectors.add(e.id), this._commandListeners.set(t, n);
    }
    registerCommandFinishedListener(e) {
      const t = e.commandLineMatcher.toString();
      let n = this._commandListeners.get(t) || [];
      n = n.filter(i => i.id !== e.id), n.push(e), this._commandListeners.set(t, n);
    }
    _registerCommandHandlers() {
      const e = this._terminal,
        t = this._capabilities.get(2);
      !e || !t || this._register(t.onCommandFinished(async n => await this._resolveQuickFixes(n, this._aliases)));
    }
    async _resolveQuickFixes(e, t) {
      const n = this._terminal;
      if (!n || e.wasReplayed) return;
      e.command !== "" && this._lastQuickFixId && this._disposeQuickFix(e, this._lastQuickFixId);
      const i = async (s, o) => {
          if (o === void 0) return;
          const a = s.id;
          return await this._extensionService.activateByEvent(`onTerminalQuickFixRequest:${a}`), this._quickFixService.providers.get(a)?.provideTerminalQuickFixes(e, o, {
            type: "resolved",
            commandLineMatcher: s.commandLineMatcher,
            outputMatcher: s.outputMatcher,
            commandExitResult: s.commandExitResult,
            kind: s.kind,
            id: s.id
          }, new So().token);
        },
        r = await mIk(t, n, e, this._commandListeners, this._commandService, this._openerService, this._labelService, this._onDidRequestRerunCommand, i);
      r && (this._quickFixes = r, this._lastQuickFixId = this._quickFixes[0].id, this._registerQuickFixDecoration(), this._onDidUpdateQuickFixes.fire({
        command: e,
        actions: this._quickFixes
      }), this._quickFixes = void 0);
    }
    _disposeQuickFix(e, t) {
      this._decoration.clear(), this._decorationDisposables.clear(), this._onDidUpdateQuickFixes.fire({
        command: e,
        actions: this._quickFixes
      }), this._quickFixes = void 0, this._lastQuickFixId = void 0, this._didRun = !1;
    }
    _registerQuickFixDecoration() {
      if (!this._terminal) return;
      this._decoration.clear(), this._decorationDisposables.clear();
      const e = this._quickFixes;
      if (!e || e.length === 0) return;
      const t = this._terminal.registerMarker();
      if (!t) return;
      const n = this._decoration.value = this._terminal.registerDecoration({
        marker: t,
        width: 2,
        layer: "top"
      });
      if (!n) return;
      const i = this._decorationDisposables.value = new We();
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
        r.classList.add(...pIk);
        const a = e.every(l => l.kind === "explain");
        a && r.classList.add("explainOnly"), r.classList.add(...Ft.asClassNameArray(a ? Oe.sparkle : Oe.lightBulb)), Tdr(this._configurationService, r), this._accessibilitySignalService.playSignal(Of.terminalQuickFix);
        const c = r.closest(".xterm")?.parentElement;
        c && (this._currentRenderContext = {
          quickFixes: e,
          anchor: o,
          parentElement: c
        }, i.add(Yt(r, On.CLICK, () => this.showMenu())));
      })), i.add(n.onDispose(() => this._currentRenderContext = void 0));
    }
  };
zMa = re([C(2, P0), C(3, GHe), C(4, Wn), C(5, qt), C(6, Ua), C(7, pc), C(8, zs), C(9, jh), C(10, IQo)], zMa);
async function mIk(e, t, n, i, r, s, o, a, c) {
  const l = new Set(),
    u = new Set(),
    h = [],
    p = n.command;
  for (const g of i.values()) for (const f of g) {
    if (f.commandExitResult === "success" && n.exitCode !== 0 || f.commandExitResult === "error" && n.exitCode === 0) continue;
    let v;
    if (f.type === "resolved") v = await f.getQuickFixes(n, Aop(t.buffer.active, n, t.cols, f.outputMatcher), f, new So().token);else if (f.type === "unresolved") {
      if (!c) throw new Error("No resolved fix provider");
      v = await c(f, f.outputMatcher ? Aop(t.buffer.active, n, t.cols, f.outputMatcher) : void 0);
    } else if (f.type === "internal") {
      const b = p.match(f.commandLineMatcher);
      if (!b) continue;
      const y = f.outputMatcher;
      let w;
      if (y && (w = n.getOutputMatch(y)), !w) continue;
      const E = {
        commandLineMatch: b,
        outputMatch: w,
        commandLine: n.command
      };
      v = f.getQuickFixes(E);
    }
    if (v) for (const b of fV(v)) {
      let y;
      if ("type" in b) {
        switch (b.type) {
          case AB.TerminalCommand:
            {
              const w = b;
              if (l.has(w.terminalCommand)) continue;
              l.add(w.terminalCommand);
              const E = k(10803, null, w.terminalCommand);
              y = {
                type: AB.TerminalCommand,
                kind: f.kind,
                class: void 0,
                source: b.source,
                id: b.id,
                label: E,
                enabled: !0,
                run: () => {
                  a?.fire({
                    command: w.terminalCommand,
                    shouldExecute: w.shouldExecute ?? !0
                  });
                },
                tooltip: E,
                command: w.terminalCommand,
                shouldExecute: w.shouldExecute
              };
              break;
            }
          case AB.Opener:
            {
              const w = b;
              if (!w.uri) return;
              if (u.has(w.uri.toString())) continue;
              u.add(w.uri.toString());
              const x = w.uri.scheme === ft.http || w.uri.scheme === ft.https ? encodeURI(w.uri.toString(!0)) : o.getUriLabel(w.uri),
                A = k(10804, null, x);
              y = {
                source: b.source,
                id: b.id,
                label: A,
                type: AB.Opener,
                kind: f.kind,
                class: void 0,
                enabled: !0,
                run: () => s.open(w.uri),
                tooltip: A,
                uri: w.uri
              };
              break;
            }
          case AB.Port:
            {
              const w = b;
              y = {
                source: "builtin",
                type: w.type,
                kind: f.kind,
                id: w.id,
                label: w.label,
                class: w.class,
                enabled: w.enabled,
                run: () => {
                  w.run();
                },
                tooltip: w.tooltip
              };
              break;
            }
          case AB.VscodeCommand:
            {
              const w = b;
              y = {
                source: b.source,
                type: w.type,
                kind: f.kind,
                id: w.id,
                label: w.title,
                class: void 0,
                enabled: !0,
                run: () => r.executeCommand(w.id),
                tooltip: w.title
              };
              break;
            }
        }
        y && h.push(y);
      }
    }
  }
  return h.length > 0 ? h : void 0;
}
function gIk(e) {
  return {
    id: e.selector.id,
    type: "resolved",
    commandLineMatcher: e.selector.commandLineMatcher,
    outputMatcher: e.selector.outputMatcher,
    commandExitResult: e.selector.commandExitResult,
    kind: e.selector.kind,
    getQuickFixes: e.provider.provideTerminalQuickFixes
  };
}
var fIk = class {
  constructor(e, t, n, i, r = "fix") {
    this.action = e, this.type = t, this.source = n, this.title = i, this.kind = r, this.disabled = !1;
  }
};
function vIk(e, t) {
  const n = [];
  n.push({
    kind: "header",
    group: {
      kind: lv.QuickFix,
      title: k(10805, null)
    }
  });
  for (const i of t ? e : e.filter(r => !!r.action)) !i.disabled && i.action && n.push({
    kind: "action",
    item: i,
    group: {
      kind: lv.QuickFix,
      icon: _Ik(i),
      title: i.action.label
    },
    disabled: !1,
    label: i.title
  });
  return n;
}
function _Ik(e) {
  if (e.kind === "explain") return Oe.sparkle;
  switch (e.type) {
    case AB.Opener:
      if ("uri" in e.action && e.action.uri) return e.action.uri.scheme === ft.http || e.action.uri.scheme === ft.https ? Oe.linkExternal : Oe.goToFile;
    case AB.TerminalCommand:
      return Oe.run;
    case AB.Port:
      return Oe.debugDisconnect;
    case AB.VscodeCommand:
      return Oe.lightbulb;
  }
}
I(), Qt(), ut();
var KMa = /git/,
  bIk = /and can be fast-forwarded/,
  h3m = /git\s+push/,
  yIk = /error: did you mean `--(.+)` \(with two dashes\)\?/,
  SIk = /(?:(most similar commands? (is|are)))/,
  kIk = /(?:address already in use (?:0\.0\.0\.0|127\.0\.0\.1|localhost|::):|Unable to bind [^ ]*:|can't listen on port |listen EADDRINUSE [^ ]*:)(?<portNumber>\d{4,5})/,
  wIk = /git push --set-upstream origin (?<branchName>[^\s]+)/,
  CIk = /remote:\s*(?<link>https:\/\/github\.com\/.+\/.+\/pull\/new\/.+)/,
  p3m = /Suggestion \[General\]:/,
  m3m = /Suggestion \[cmd-not-found\]:/;
function TIk() {
  return {
    id: "Git Similar",
    type: "internal",
    commandLineMatcher: KMa,
    outputMatcher: {
      lineMatcher: SIk,
      anchor: "bottom",
      offset: 0,
      length: 10
    },
    commandExitResult: "error",
    getQuickFixes: e => {
      const t = e.outputMatch?.regexMatch[0];
      if (!t || !e.outputMatch) return;
      const n = [],
        i = e.outputMatch.outputLines.findIndex(s => s.includes(t)) + 1,
        r = e.outputMatch.outputLines.map(s => s.trim());
      for (let s = i; s < r.length; s++) {
        const o = r[s];
        o && n.push({
          id: "Git Similar",
          type: AB.TerminalCommand,
          terminalCommand: e.commandLine.replace(/git\s+[^\s]+/, () => `git ${o}`),
          shouldExecute: !0,
          source: "builtin"
        });
      }
      return n;
    }
  };
}
function EIk() {
  return {
    id: "Git Fast Forward Pull",
    type: "internal",
    commandLineMatcher: KMa,
    outputMatcher: {
      lineMatcher: bIk,
      anchor: "bottom",
      offset: 0,
      length: 8
    },
    commandExitResult: "success",
    getQuickFixes: e => ({
      type: AB.TerminalCommand,
      id: "Git Fast Forward Pull",
      terminalCommand: "git pull",
      shouldExecute: !0,
      source: "builtin"
    })
  };
}
function IIk() {
  return {
    id: "Git Two Dashes",
    type: "internal",
    commandLineMatcher: KMa,
    outputMatcher: {
      lineMatcher: yIk,
      anchor: "bottom",
      offset: 0,
      length: 2
    },
    commandExitResult: "error",
    getQuickFixes: e => {
      const t = e?.outputMatch?.regexMatch?.[1];
      if (t) return {
        type: AB.TerminalCommand,
        id: "Git Two Dashes",
        terminalCommand: e.commandLine.replace(` -${t}`, () => ` --${t}`),
        shouldExecute: !0,
        source: "builtin"
      };
    }
  };
}
function xIk(e) {
  return {
    id: "Free Port",
    type: "internal",
    commandLineMatcher: /.+/,
    outputMatcher: {
      lineMatcher: kIk,
      anchor: "bottom",
      offset: 0,
      length: 30
    },
    commandExitResult: "error",
    getQuickFixes: t => {
      const n = t?.outputMatch?.regexMatch?.groups?.portNumber;
      if (!n) return;
      const i = k(10807, null, n);
      return {
        type: AB.Port,
        class: void 0,
        tooltip: i,
        id: "Free Port",
        label: i,
        enabled: !0,
        source: "builtin",
        run: () => e(n, t.commandLine)
      };
    }
  };
}