mQ.ID = "terminal.suggest", mQ = Ae([F(1, Dr), F(2, fi), F(3, _n), F(4, OVs)], mQ), RX(mQ.ID, mQ), bH("\x1B[24~e", {
  when: ft.and(is.focus, ft.equals("terminalShellType", "pwsh"), is.terminalShellIntegrationEnabled, y4.negate(), ft.equals("config.terminal.integrated.suggest.enabled", !0)),
  primary: dt.CtrlCmd | Xe.Space,
  mac: {
    primary: dt.WinCtrl | Xe.Space
  }
}), k_({
  id: "workbench.action.terminal.configureSuggestSettings",
  title: xt(10844, "Configure"),
  f1: !1,
  precondition: ft.and(ft.or(is.processSupported, is.terminalHasBeenCreated), is.focus, is.isOpen, is.suggestWidgetVisible),
  keybinding: {
    primary: dt.CtrlCmd | dt.Shift | Xe.Comma,
    weight: 200
  },
  menu: {
    id: Nt.MenubarTerminalSuggestStatusMenu,
    group: "right",
    order: 1
  },
  run: (t, e) => e.get(xy).openSettings({
    query: Olt
  })
}), ER({
  id: "workbench.action.terminal.requestCompletions",
  title: xt(10845, "Request Completions"),
  keybinding: {
    primary: dt.CtrlCmd | Xe.Space,
    mac: {
      primary: dt.WinCtrl | Xe.Space
    },
    weight: 201,
    when: ft.and(is.focus, is.suggestWidgetVisible.negate(), ft.equals("config.terminal.integrated.suggest.enabled", !0))
  },
  run: t => mQ.get(t)?.addon?.requestCompletions(!0)
}), ER({
  id: "workbench.action.terminal.resetSuggestWidgetSize",
  title: xt(10846, "Reset Suggest Widget Size"),
  run: t => mQ.get(t)?.addon?.resetWidgetSize()
}), ER({
  id: "workbench.action.terminal.selectPrevSuggestion",
  title: xt(10847, "Select the Previous Suggestion"),
  f1: !1,
  precondition: ft.and(ft.or(is.processSupported, is.terminalHasBeenCreated), is.focus, is.isOpen, is.suggestWidgetVisible),
  keybinding: {
    primary: Xe.UpArrow,
    weight: 201,
    when: ft.or(AXi.HasNavigated, ft.equals("config.terminal.integrated.suggest.upArrowNavigatesHistory", !1))
  },
  run: t => mQ.get(t)?.addon?.selectPreviousSuggestion()
}), ER({
  id: "workbench.action.terminal.selectPrevPageSuggestion",
  title: xt(10848, "Select the Previous Page Suggestion"),
  f1: !1,
  precondition: ft.and(ft.or(is.processSupported, is.terminalHasBeenCreated), is.focus, is.isOpen, is.suggestWidgetVisible),
  keybinding: {
    primary: Xe.PageUp,
    weight: 201
  },
  run: t => mQ.get(t)?.addon?.selectPreviousPageSuggestion()
}), ER({
  id: "workbench.action.terminal.selectNextSuggestion",
  title: xt(10849, "Select the Next Suggestion"),
  f1: !1,
  precondition: ft.and(ft.or(is.processSupported, is.terminalHasBeenCreated), is.focus, is.isOpen, is.suggestWidgetVisible),
  keybinding: {
    primary: Xe.DownArrow,
    weight: 201
  },
  run: t => mQ.get(t)?.addon?.selectNextSuggestion()
}), ER({
  id: "terminalSuggestToggleExplainMode",
  title: xt(10850, "Suggest Toggle Explain Modes"),
  f1: !1,
  precondition: ft.and(ft.or(is.processSupported, is.terminalHasBeenCreated), is.focus, is.isOpen, is.suggestWidgetVisible),
  keybinding: {
    weight: 201,
    primary: dt.CtrlCmd | Xe.Slash
  },
  run: t => mQ.get(t)?.addon?.toggleExplainMode()
}), ER({
  id: "workbench.action.terminal.suggestToggleDetailsFocus",
  title: xt(10851, "Suggest Toggle Suggestion Focus"),
  f1: !1,
  precondition: ui.textInputFocus.negate(),
  keybinding: {
    weight: 200,
    primary: dt.CtrlCmd | dt.Alt | Xe.Space,
    mac: {
      primary: dt.WinCtrl | dt.Alt | Xe.Space
    }
  },
  run: t => mQ.get(t)?.addon?.toggleSuggestionFocus()
}), ER({
  id: "workbench.action.terminal.suggestToggleDetails",
  title: xt(10852, "Suggest Toggle Details"),
  f1: !1,
  precondition: ft.and(ft.or(is.processSupported, is.terminalHasBeenCreated), is.isOpen, is.focus, is.suggestWidgetVisible, AXi.HasFocusedSuggestion),
  keybinding: {
    weight: 402,
    primary: dt.CtrlCmd | Xe.Space,
    secondary: [dt.CtrlCmd | Xe.KeyI],
    mac: {
      primary: dt.WinCtrl | Xe.Space,
      secondary: [dt.CtrlCmd | Xe.KeyI]
    }
  },
  run: t => mQ.get(t)?.addon?.toggleSuggestionDetails()
}), ER({
  id: "workbench.action.terminal.selectNextPageSuggestion",
  title: xt(10853, "Select the Next Page Suggestion"),
  f1: !1,
  precondition: ft.and(ft.or(is.processSupported, is.terminalHasBeenCreated), is.focus, is.isOpen, is.suggestWidgetVisible),
  keybinding: {
    primary: Xe.PageDown,
    weight: 201
  },
  run: t => mQ.get(t)?.addon?.selectNextPageSuggestion()
}), ER({
  id: "workbench.action.terminal.acceptSelectedSuggestion",
  title: xt(10854, "Insert"),
  f1: !1,
  precondition: ft.and(ft.or(is.processSupported, is.terminalHasBeenCreated), is.focus, is.isOpen, is.suggestWidgetVisible),
  keybinding: {
    primary: Xe.Tab,
    weight: 201
  },
  menu: {
    id: Nt.MenubarTerminalSuggestStatusMenu,
    order: 1,
    group: "left"
  },
  run: t => mQ.get(t)?.addon?.acceptSelectedSuggestion()
}), ER({
  id: "workbench.action.terminal.acceptSelectedSuggestionEnter",
  title: xt(10855, "Accept Selected Suggestion (Enter)"),
  f1: !1,
  precondition: ft.and(ft.or(is.processSupported, is.terminalHasBeenCreated), is.focus, is.isOpen, is.suggestWidgetVisible),
  keybinding: {
    primary: Xe.Enter,
    weight: 201,
    when: ft.notEquals("config.terminal.integrated.suggest.runOnEnter", "ignore")
  },
  run: async t => mQ.get(t)?.addon?.acceptSelectedSuggestion(void 0, !0)
}), ER({
  id: "workbench.action.terminal.hideSuggestWidget",
  title: xt(10856, "Hide Suggest Widget"),
  f1: !1,
  precondition: ft.and(ft.or(is.processSupported, is.terminalHasBeenCreated), is.focus, is.isOpen, is.suggestWidgetVisible),
  keybinding: {
    primary: Xe.Escape,
    weight: 201
  },
  run: t => mQ.get(t)?.addon?.hideSuggestWidget(!0)
}), ER({
  id: "workbench.action.terminal.hideSuggestWidgetAndNavigateHistory",
  title: xt(10857, "Hide Suggest Widget and Navigate History"),
  f1: !1,
  precondition: ft.and(ft.or(is.processSupported, is.terminalHasBeenCreated), is.focus, is.isOpen, is.suggestWidgetVisible),
  keybinding: {
    primary: Xe.UpArrow,
    when: ft.and(AXi.HasNavigated.negate(), ft.equals("config.terminal.integrated.suggest.upArrowNavigatesHistory", !0)),
    weight: 202
  },
  run: t => {
    mQ.get(t)?.addon?.hideSuggestWidget(!0), t.sendText("\x1B[A", !1);
  }
}), E(), Ve(), Gl(), Ri(), Lt(), ds(), By(), Gs(), au(), sa(), F$(), xv();
var RXi = class extends at {
  constructor(t, e, n, i, r) {
    if (super(), !La) return;
    const s = i.exeBasedExtensionTips;
    if (!s || !s.wsl) return;
    let o = r.onDidCreateInstance(async a => {
      async function l(u) {
        return (await t.getInstalled()).some(h => h.identifier.id === u);
      }
      if (!a.shellLaunchConfig.executable || Yu(a.shellLaunchConfig.executable).toLowerCase() !== "wsl.exe") return;
      o?.dispose(), o = void 0;
      const c = Object.keys(s.wsl.recommendations).find(u => s.wsl.recommendations[u].important);
      !c || (await l(c)) || n.prompt(ii.Info, D(10910, null, s.wsl.friendlyName), [{
        label: D(10911, null),
        run: () => {
          e.executeCommand(E3i, c);
        }
      }], {
        priority: $S.OPTIONAL,
        neverShowAgain: {
          id: "terminalConfigHelper/launchRecommendationsIgnore",
          scope: Vte.APPLICATION
        },
        onCancel: () => {}
      });
    });
  }
};
RXi.ID = "terminalWslRecommendation", RXi = Ae([F(0, hL), F(1, sr), F(2, $r), F(3, _c), F(4, uy)], RXi), Wo(RXi.ID, RXi, Ho.Eventually), E(), Ri(), Lt(), Gs(), Ja(), UC(), jG(), PX(), cye(), E(), Ve(), gDn(), Ja(), E();
function swI(t, e, n = Date.now()) {
  if (!t?.enabled || !t.message || e?.actionTaken) return !1;
  const i = t.showCount ?? 0;
  if (i > 0 && e && e.shownCount >= i) return !1;
  const s = (t.showEveryHours ?? 0) * 60 * 60 * 1e3;
  return !(s > 0 && e && e.lastShownAtMs > 0 && n - e.lastShownAtMs < s);
}
function owI(t, e = Date.now()) {
  return {
    shownCount: (t?.shownCount ?? 0) + 1,
    lastShownAtMs: e
  };
}
function awI(t, e = Date.now()) {
  return {
    shownCount: t?.shownCount ?? 0,
    lastShownAtMs: t?.lastShownAtMs ?? e,
    actionTaken: !0
  };
}
function lwI(t, e) {
  return e ? `${t} [Shift+Tab]` : t;
}
bs(), Ss();
var f$n = class extends at {
  constructor(t, e, n, i) {
    super(), this._ctx = t, this._analyticsService = e, this._experimentService = n, this._reactiveStorageService = i, this._hintShown = !1, this._isFirstKeyPress = !0, this._decorationDisposable = this._register(new ei());
  }
  static get(t) {
    return t.getContribution(f$n.ID);
  }
  xtermOpen(t) {
    const e = this._ctx.instance instanceof gU ? this._ctx.instance : void 0;
    e && (e.shellLaunchConfig.isExtensionOwnedTerminal || e.shellLaunchConfig.isFeatureTerminal || (this._xterm = t, this._setupPromptListener()));
  }
  _setupPromptListener() {
    const t = this._ctx.instance.capabilities.get(2);
    t ? this._register(t.promptInputModel.onDidStartInput(() => this._onFirstPrompt())) : this._register(this._ctx.instance.capabilities.onDidAddCapability(e => {
      e.id === 2 && this._register(e.capability.promptInputModel.onDidStartInput(() => this._onFirstPrompt()));
    }));
  }
  _onFirstPrompt() {
    this._hintShown || setTimeout(() => this._tryShowHint(), 100);
  }
  _tryShowHint() {
    if (!this._hintShown) {
      if (this._xterm && this._xterm.raw.buffer.active.cursorX > 30) {
        this._hintShown = !0;
        return;
      }
      this._showHint();
    }
  }
  _getTipConfig() {
    return {
      enabled: this._experimentService.getExperimentParam("terminal_tip", "enabled", {
        disableExposureLog: !1
      }),
      message: this._experimentService.getExperimentParam("terminal_tip", "message", {
        disableExposureLog: !1
      }),
      action: this._experimentService.getExperimentParam("terminal_tip", "action", {
        disableExposureLog: !1
      }),
      showCount: this._experimentService.getExperimentParam("terminal_tip", "show_count", {
        disableExposureLog: !1
      }),
      showEveryHours: this._experimentService.getExperimentParam("terminal_tip", "show_every_hours", {
        disableExposureLog: !1
      })
    };
  }
  _userQualifiesForExperiment() {
    const t = this._reactiveStorageService.applicationUserPersistentStorage.cliDetectionStatus;
    if (!t) return !1;
    const e = t.claudeStatus === "installed" || t.codexStatus === "installed",
      n = t.agentStatus === "installed";
    return e && !n;
  }
  _shouldShowTip() {
    if (!this._userQualifiesForExperiment()) return !1;
    const t = this._getTipConfig(),
      e = this._reactiveStorageService.applicationUserPersistentStorage.terminalTipState;
    return swI(t, e);
  }
  _updateTipState() {
    const t = this._reactiveStorageService.applicationUserPersistentStorage.terminalTipState,
      e = owI(t);
    this._reactiveStorageService.setApplicationUserPersistentStorage("terminalTipState", e);
  }
  _showHint() {
    if (!this._shouldShowTip()) {
      this._hintShown = !0;
      return;
    }
    const t = this._getTipConfig(),
      e = t.message;
    if (!this._xterm || !e) {
      this._hintShown = !0;
      return;
    }
    const n = !!t.action,
      i = lwI(e, n),
      r = this._xterm.raw.registerMarker();
    if (!r) {
      this._hintShown = !0;
      return;
    }
    if (this._register(r), this._decoration = this._xterm.raw.registerDecoration({
      marker: r,
      x: this._xterm.raw.buffer.active.cursorX + 1
    }), !this._decoration) {
      this._hintShown = !0;
      return;
    }
    this._decorationDisposable.value = this._decoration, this._register(this._decoration.onRender(o => {
      if (!this._hintElement && this._xterm) {
        this._hintElement = document.createElement("span"), this._hintElement.textContent = i, this._hintElement.style.opacity = "0.6", this._hintElement.style.fontStyle = "italic", this._hintElement.style.whiteSpace = "nowrap", this._hintElement.style.pointerEvents = "none", o.appendChild(this._hintElement);
        const a = this._xterm.getFont();
        a && (o.style.fontFamily = a.fontFamily, o.style.fontSize = a.fontSize + "px");
      }
    })), this._register(this._xterm.raw.onKey(() => {
      this._disposeDecoration();
    })), this._updateTipState();
    const s = this._reactiveStorageService.applicationUserPersistentStorage.terminalTipState;
    this._analyticsService.trackEvent("terminal_tip.shown", {
      message: e,
      hasAction: n,
      shownCount: s?.shownCount ?? 1
    }), t.action && (this._pendingAction = t.action, this._setupActionKeyListener()), this._hintShown = !0;
  }
  _disposeDecoration() {
    this._decorationDisposable.clear(), this._decoration = void 0, this._hintElement = void 0;
  }
  _setupActionKeyListener() {
    this._xterm && (this._isFirstKeyPress = !0, this._register(this._xterm.raw.onKey(({
      domEvent: t
    }) => {
      if (this._pendingAction) if (t.key === "Tab" && t.shiftKey && this._isFirstKeyPress) {
        t.preventDefault();
        const e = this._ctx.instance instanceof gU ? this._ctx.instance : void 0;
        e && (e.sendText(this._pendingAction, !1), this._markActionTaken(this._pendingAction)), this._pendingAction = void 0, this._isFirstKeyPress = !1;
      } else (t.key !== "Tab" || !t.shiftKey) && (this._analyticsService.trackEvent("terminal_tip.dismissed", {}), this._pendingAction = void 0, this._isFirstKeyPress = !1);
    })));
  }
  _markActionTaken(t) {
    const e = this._reactiveStorageService.applicationUserPersistentStorage.terminalTipState,
      n = awI(e);
    this._reactiveStorageService.setApplicationUserPersistentStorage("terminalTipState", n), this._analyticsService.trackEvent("terminal_tip.action_taken", {
      action: t
    });
  }
};
f$n.ID = "terminal.cursorCliPrompt", f$n = Ae([F(1, Zr), F(2, Pr), F(3, ia)], f$n), RX(f$n.ID, f$n), k_({
  id: "cursor.installCli",
  title: xt(10694, "Install Cursor CLI"),
  f1: !La,
  category: jg.actionCategory,
  run: async (t, e) => {
    const n = e.get(ia),
      i = e.get($r);
    if (n.applicationUserPersistentStorage.cliDetectionStatus?.agentStatus === "installed") {
      i.info(D(10693, null));
      return;
    }
    const s = await t.service.createTerminal({
      location: Jb.Panel
    });
    t.service.setActiveInstance(s), await t.groupService.showPanel(!0), await s.focusWhenReady(), await s.runCommand("curl https://cursor.com/install -fsS | bash", !0);
  }
}), E(), PX(), Owl(), E(), qn(), pb(), Ve(), ds(), nu(), jl(), d0e(), AJ(), ao(), g1(), Hl(), iS(), tMn(), Bg(), Owl(), xv(), Txt();
var g$n = "error",
  PXi = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u) {
      super(), this._ctx = t, this._commandService = e, this._keybindingService = n, this._themeService = i, this._composerService = r, this._composerDataService = s, this._composerEventService = o, this._composerStorageService = a, this._workbenchEnvironmentService = l, this._tooltipService = c, this._terminalService = u, this._tooltipHintLifecycle = this._register(new ei()), this._overlayForCommand = new Map(), this._commands = [], this._selectedBlock = -1, this._latestLastCommand = -1;
      const d = this._ctx.instance.domElement,
        h = d?.querySelector(".xterm-wrapper");
      if (!d || !h) return;
      this._xtermWrapperElement = h, this._blocksOverlay = gr(this._xtermWrapperElement, wi("div.blocks-overlay"));
      const p = wi("div.cursor-debug-hint"),
        f = gr(p, wi("button.terminalButton"));
      gr(f, wi("span")), gr(f, wi("span.commandHelpText")), this._cursorHint = p, this._insertComposerButton = f;
      const g = wi("div.cursor-debug-hint"),
        _ = gr(g, wi("button.terminalButton"));
      gr(_, wi("span")), gr(_, wi("span.commandHelpText")), this._hoverCursorHint = g, this._tooltipHint = wi("div.tooltip-hint"), this._hoverCursorHint.style.display = "flex", this._cursorHint.style.display = "flex", this._register(this._keybindingService.onDidUpdateKeybindings(() => this._updateCursorHint())), this._register(this._composerEventService.onDidChangeUnifiedMode(() => this._updateCursorHint())), this._register(Uvn(f, async S => {
        S.preventDefault(), S.stopPropagation(), await this._insertSelectionIntoComposer(S.ctrlKey || S.metaKey);
      })), this._register(Uvn(_, async S => {
        S.preventDefault(), S.stopPropagation(), await this._insertSelectionIntoComposer(S.ctrlKey || S.metaKey);
      })), this._register(X0(d, "mousemove", S => {
        this._lastMouseEvent = S, this._mouseDownLocation || this._updateBlockHovering(), this._setSelectionClass();
      })), this._register(X0(d, "mouseleave", () => {
        for (const S of this._overlayForCommand.values()) S.classList.remove("hover");
        this._updateCursorHint();
      }));
      let b;
      this._register(si(d, "mousedown", S => {
        this._lastMouseEvent = S, this._mouseDownLocation = S, b = setTimeout(() => {
          this._cursorHint?.classList.add("hidden"), this._hoverCursorHint?.classList.add("hidden"), b = void 0;
        }, 100), this._setSelectionClass();
      })), this._register(si(d, "mouseup", S => {
        this._lastMouseEvent = S, this._mouseDownLocation && Math.abs(this._mouseDownLocation.clientX - S.clientX) <= 2 && Math.abs(this._mouseDownLocation.clientY - S.clientY) <= 2 && this._updateBlockSelection(), this._mouseDownLocation = void 0;
      })), this._register(si(Qr(d), "mouseup", () => {
        b && (clearTimeout(b), b = void 0), this._cursorHint?.classList.remove("hidden"), this._hoverCursorHint?.classList.remove("hidden"), this._setSelectionClass(), this._updateCursorHint();
      }));
      let y;
      this._register(On(() => {
        y && (clearTimeout(y), y = void 0);
      })), this._register(si(d, "scroll", () => {
        y && (clearTimeout(y), y = void 0), this._cursorHint?.classList.add("noevents"), this._hoverCursorHint?.classList.add("noevents"), y = setTimeout(() => {
          this._cursorHint?.classList.remove("noevents"), this._hoverCursorHint?.classList.remove("noevents"), y = void 0;
        }, 1e3);
      }, {
        capture: !0
      })), this._register(si(this._xtermWrapperElement, "copy", () => {
        if (this._tooltipService.registerEvent("terminal.copy"), !this._ctx.instance.hasSelection() && this._selectedBlock !== -1) {
          const S = this.selectedCommand(),
            k = S?.executedMarker?.line,
            w = S?.endMarker?.line;
          if (k === void 0 || w === void 0) return;
          const T = this._ctx.instance.xterm?.getBufferLines(k - 1, w);
          if (!T) return;
          this._ctx.instance.sendText(T.join(`
`), !1);
        }
      })), this._updateBlockOverlay(), this._updateCursorHint();
    }
    static get(t) {
      return t.getContribution(PXi.ID);
    }
    xtermReady() {
      const t = this._ctx.instance.xterm;
      t && (this._register(t.raw.onSelectionChange(() => this._updateCursorHint())), this._register(t.raw.onRender(() => this._updateBlockOverlay())), this._updateBlockOverlay(), this._updateCursorHint());
    }
    dispose() {
      this._overlayForCommand.clear(), this._blocksOverlay?.remove(), this._cursorHint?.remove(), this._hoverCursorHint?.remove(), this._tooltipHint?.remove(), super.dispose();
    }
    showTooltipHint(t) {
      if (!this._tooltipHint || !this._xtermWrapperElement) return;
      for (; this._tooltipHint.firstChild;) this._tooltipHint.removeChild(this._tooltipHint.firstChild);
      const e = () => {
        this._tooltipHint?.remove();
      };
      this._tooltipHintLifecycle.value = Fpb(t, this._tooltipHint, this._commandService, e), this._tooltipHint.style.position = "absolute", this._tooltipHint.style.right = "24px", this._tooltipHint.style.top = "32px", this._tooltipHint.style.zIndex = "100000", this._tooltipHint.parentElement || this._xtermWrapperElement.appendChild(this._tooltipHint);
    }
    selectedCommand() {
      if (this._selectedBlock !== -1) return this._commands.find(t => t.marker?.id === this._selectedBlock);
    }
    setSelectedBlock(t) {
      this._selectedBlock = t, this._updateCursorHint();
    }
    clearSelectedBlock() {
      this._selectedBlock = -1, this._updateCursorHint();
    }
    async _insertSelectionIntoComposer(t) {
      const e = !t,
        n = this._composerStorageService.state.value.unifiedMode === "chat";
      if (this._terminalService.setActiveInstance(this._ctx.instance), e && this._workbenchEnvironmentService.isGlass) {
        await this._commandService.executeCommand(mle, {
          terminalInstanceId: this._ctx.instance.instanceId
        });
        return;
      }
      if (!e) {
        await this._composerService.createComposer({
          insertSelection: !0,
          unifiedMode: n ? "chat" : "agent"
        });
        return;
      }
      const i = this._composerDataService.selectedComposerId;
      await this._composerService.openComposer(i, {
        insertSelection: !0,
        view: "pane"
      });
    }
    _updateCursorHint() {
      if (!this._cursorHint || !this._insertComposerButton || !this._xtermWrapperElement || this._ctx.instance.shellLaunchConfig.hideFromUser) return;
      if (this._ctx.instance.cursorAttachOptions?.enableAddToChat === !1) {
        this._cursorHint.remove();
        return;
      }
      const t = this._insertComposerButton.querySelector("span"),
        e = this._insertComposerButton.querySelector("span.commandHelpText");
      if (t && e) {
        t.textContent !== "Add to Chat" && (t.textContent = "Add to Chat");
        const i = this._keybindingService.lookupKeybinding(Gki)?.getLabel() || "";
        e.textContent !== i && (e.textContent = i);
      }
      let n;
      if (this._ctx.instance.hasSelection()) {
        const i = this._ctx.instance.xterm?.selectionRange?.selectionStartLineNumber,
          r = this._ctx.instance.xterm?.raw.textarea?.clientHeight,
          s = this._ctx.instance.xterm?.getFirstLine(),
          o = this._xtermWrapperElement.getBoundingClientRect().top,
          a = this._ctx.instance.xterm?.raw.element?.getBoundingClientRect().top;
        if (i === void 0 || r === void 0 || s === void 0 || a === void 0) return;
        const l = (i - s - 1) * r;
        this._cursorHint.style.top = `${Math.max(0, a - o + l - 25)}px`, this._cursorHint.classList.remove(g$n), this._cursorHint.parentElement || this._xtermWrapperElement.appendChild(this._cursorHint), this._hoverCursorHint?.remove();
      } else if (this._overlayForCommand.has(this._selectedBlock)) {
        if (n = this._overlayForCommand.get(this._selectedBlock), !n) return;
        n.classList.contains(g$n) ? this._cursorHint.classList.add(g$n) : this._cursorHint.classList.remove(g$n);
        const i = this._xtermWrapperElement.getBoundingClientRect().top,
          r = n.getBoundingClientRect().top;
        this._cursorHint.style.top = `${Math.max(r - i + 5, 5)}px`, this._cursorHint.parentElement || this._xtermWrapperElement.appendChild(this._cursorHint);
      } else this._cursorHint.style.top = "0", this._cursorHint.remove();
      n && this._updateOverlayBlockBackground(n);
    }
    _updateOverlayBlockBackground(t) {
      let e;
      t.classList.contains(g$n) ? e = new ca(255, 0, 0, .05) : e = this._themeService.getColorTheme().getColor(EAl)?.rgba, t.style.backgroundColor = e ? `rgba(${e.r}, ${e.g}, ${e.b}, 0.05)` : "rgba(255, 255, 255, 0.05)";
    }
    _updateBlockHovering() {
      const t = this._lastMouseEvent?.clientX,
        e = this._lastMouseEvent?.clientY;
      for (const n of this._overlayForCommand.values()) {
        const i = n.getBoundingClientRect();
        t && e && t >= i.left && t <= i.right && e >= i.top && e <= i.bottom ? n.classList.add("hover") : n.classList.remove("hover");
      }
      this._updateCursorHint();
    }
    _updateBlockSelection() {
      const t = this._selectedBlock;
      this._selectedBlock = -1;
      const e = this._lastMouseEvent?.clientX,
        n = this._lastMouseEvent?.clientY;
      for (const [i, r] of this._overlayForCommand.entries()) {
        const s = r.getBoundingClientRect();
        e && n && e >= s.left && e <= s.right && n >= s.top && n <= s.bottom && t !== i ? (r.classList.add("selected"), this._selectedBlock = i) : r.classList.remove("selected");
      }
      this._updateCursorHint();
    }
    _updateBlockOverlay() {
      if (!this._blocksOverlay) return;
      const t = this._ctx.instance.xterm?.shellIntegration.capabilities.get(2);
      if (!t) return;
      const e = t.commands;
      this._commands = [...e];
      const n = e[e.length - 1];
      if (n?.marker?.line !== void 0) {
        const b = n.marker.id;
        b !== this._latestLastCommand && (this._latestLastCommand = b, this._selectedBlock = n.exitCode ? b : -1);
      }
      const i = this._ctx.instance.xterm?.raw.element?.clientHeight ?? 0,
        r = this._ctx.instance.xterm?.raw.rows ?? 1;
      if (i <= 0 || r <= 0) return;
      const s = i / r,
        o = this._ctx.instance.xterm?.getFirstLine(),
        a = this._ctx.instance.xterm?.raw.rows,
        l = this._xtermWrapperElement?.getBoundingClientRect(),
        c = this._ctx.instance.xterm?.raw.element?.getBoundingClientRect();
      if (o === void 0 || a === void 0 || !l || !c) return;
      const u = o + a - 1,
        d = this._workbenchEnvironmentService.isGlass,
        h = Math.max(c.top - l.top, 0),
        p = Math.max(l.bottom - c.bottom, 0),
        f = [];
      let g = `${o},${u},${s},${h},${p},${this._selectedBlock}`;
      for (let b = 0; b < e.length; b++) {
        const y = e[b],
          S = y.marker?.line,
          k = b < e.length - 1 ? e[b + 1].marker?.line : t.currentCommand?.commandStartMarker?.line,
          w = y.marker?.id;
        if (S === void 0 || S === -1 || k === void 0 || k === -1 || w === void 0 || y.exitCode === void 0) continue;
        const T = k - 1;
        T < o || S > u || (f.push([w, S, T, y]), g += `;${w}:${S}:${T}:${y.exitCode}`);
      }
      if (g === this._renderedBlocksKey) {
        this._updateCursorHint();
        return;
      }
      this._renderedBlocksKey = g;
      const _ = [];
      for (const [b, y, S, k] of f) {
        const w = wi("div.block"),
          T = Math.max(y, o),
          I = Math.min(S, u);
        d ? w.style.top = `${h + (T - o) * s + 2}px` : w.style.bottom = `${p + (u - I) * s - 2}px`, w.style.height = `${(I - T + 1) * s}px`, y >= o && w.classList.add("border-top"), S <= u && w.classList.add("border-bottom"), k.exitCode && w.classList.add(g$n);
        const A = this._blocksOverlay.appendChild(w);
        this._selectedBlock === b && A.classList.add("selected"), _.push([b, A]);
      }
      for (const b of this._overlayForCommand.values()) b.remove();
      this._overlayForCommand.clear();
      for (const [b, y] of _) this._overlayForCommand.set(b, y);
      this._updateCursorHint();
    }
    _setSelectionClass() {
      this._ctx.instance.domElement?.classList.toggle("withselection", this._ctx.instance.hasSelection());
    }
  };
PXi.ID = GYt, PXi = Ae([F(1, sr), F(2, Nl), F(3, Ul), F(4, ep), F(5, no), F(6, Xb), F(7, tXt), F(8, cs), F(9, ohe), F(10, uy)], PXi), RX(GYt, PXi, !1), E(), Lt(), ss(), Gs(), UC(), KIt(), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.terminal.debugCheckExecutionServiceVersion",
      title: xt(10695, "Debug: Check Terminal Execution Service Version"),
      f1: !0
    });
  }
  async run(t) {
    const e = t.get(VIt),
      n = t.get(K4),
      i = t.get($r),
      s = `Terminal Execution Service is using version: ${e.getServiceVersion()}`;
    i.info(s), n.info(`[Terminal Debug] ${s}`);
  }
}), E(), Ve(), ta(), Lt(), ss(), Vi(), kt(), Jy(), Ss(), qf(), IM(), Hl(), g1(), LC(), bs(), sh(), jG(), xv(), PX(), wR(), ex(), E(), Ve(), Abn(), Un(), kt();
var CZc = "workbench.action.togglePanel",
  GLb = {
    value: "",
    backgroundColor: "var(--vscode-charts-blue)"
  },
  qLb = Qn("externalAgentAttentionService"),
  TZc = class extends at {
    constructor(t) {
      super(), this._actionBadgeService = t, this._attentionSources = new Set();
    }
    showAttention() {
      const t = {};
      return this._attentionSources.add(t), this._attentionSources.size === 1 && this._actionBadgeService.setBadge(CZc, GLb), On(() => {
        this._attentionSources.delete(t) && this._attentionSources.size === 0 && this._clearBadge();
      });
    }
    dispose() {
      this._attentionSources.size > 0 && (this._attentionSources.clear(), this._clearBadge()), super.dispose();
    }
    _clearBadge() {
      this._actionBadgeService.getBadge(CZc) === GLb && this._actionBadgeService.clearBadge(CZc);
    }
  };
TZc = Ae([F(0, C8t)], TZc), Cn(qLb, TZc, 1), E();
function cwI(t) {
  return t === "claude" || t === "codex" || t === "amp" || t === "gemini" || t === "agent";
}
function uwI(t) {
  const e = t.trim(),
    n = [];
  return /(?:^|[;&|\(])\s*claude(\s|$|[<>|&;\)])/.test(e) && n.push("claude"), /(?:^|[;&|\(])\s*codex(\s|$|[<>|&;\)])/.test(e) && n.push("codex"), /(?:^|[;&|\(])\s*amp(\s|$|[<>|&;\)])/.test(e) && n.push("amp"), /(?:^|[;&|\(])\s*gemini(\s|$|[<>|&;\)])/.test(e) && n.push("gemini"), /(?:^|[;&|\(])\s*agent(?:-cli)?(\s|$|[<>|&;\)])/.test(e) && n.push("agent"), n;
}
E();
var dwI = "terminal_agent_integration";
function hwI(t, e) {
  return t.getExperimentParam(dwI, "enabled", e) === !0;
}
E(), E(), Yi(), cM(), SE(), E(), Sn(), yy();
var zLb = 80,
  EZc = 100,
  pwI = {
    tool: "claude",
    watchRoots: ({
      userHome: t,
      cwd: e
    }) => {
      const n = KLb(t, e);
      return n ? [n] : [];
    },
    async findCandidates({
      userHome: t,
      cwd: e,
      fileService: n,
      watchDirectory: i
    }) {
      const r = KLb(t, e);
      if (!r) return [];
      i(r);
      let s;
      try {
        s = await n.resolve(r, {
          resolveMetadata: !0
        });
      } catch {
        return [];
      }
      return (s.children ?? []).filter(o => o.isFile && o.name.endsWith(".jsonl")).map(o => ({
        resource: o.resource,
        mtime: o.mtime,
        ctime: o.ctime,
        size: o.size
      }));
    },
    parse: gwI
  },
  mwI = {
    tool: "codex",
    selectionOptions: {
      requireRecentCreationTime: !0
    },
    suppressInitialWaitingForUserUntilInput: !0,
    allowTranscriptRebinding: !0,
    watchRoots: ({
      userHome: t
    }) => [VLb(t)],
    async findCandidates({
      userHome: t,
      fileService: e,
      watchDirectory: n
    }) {
      const i = [];
      return await YLb(VLb(t), 3, i, {
        visitedDirectories: 0,
        fileService: e,
        watchDirectory: n
      }), i;
    },
    parse: vwI
  };
function VLb(t) {
  return st.joinPath(t, ".codex", "sessions");
}
function KLb(t, e) {
  if (e) return st.joinPath(t, ".claude", "projects", fwI(e));
}
function fwI(t) {
  return t.replace(/[\\/]/g, "-");
}
async function YLb(t, e, n, i) {
  if (i.visitedDirectories >= zLb || n.length >= EZc) return;
  i.visitedDirectories++, i.watchDirectory(t);
  let r;
  try {
    r = await i.fileService.resolve(t, {
      resolveMetadata: !0
    });
  } catch {
    return;
  }
  const s = [...(r.children ?? [])].sort((o, a) => a.mtime - o.mtime);
  for (const o of s) {
    if (n.length >= EZc) return;
    o.isFile && o.name.endsWith(".jsonl") && n.push({
      resource: o.resource,
      mtime: o.mtime,
      ctime: o.ctime,
      size: o.size
    });
  }
  if (!(e <= 0)) for (const o of s) {
    if (i.visitedDirectories >= zLb || n.length >= EZc) return;
    o.isDirectory && (await YLb(o.resource, e - 1, n, i));
  }
}
function gwI(t) {
  let e, n;
  return QLb(t, (i, r, s) => {
    const o = ywI(i);
    o && (e = o, n = XLb(r, s));
  }), _wI(e, n);
}
function vwI(t) {
  let e, n;
  return QLb(t, (i, r, s) => {
    const o = SwI(i);
    o && (e = o, n = XLb(r, s));
  }), e ? {
    state: e,
    marker: n
  } : {
    state: "responding",
    marker: void 0
  };
}
function XLb(t, e) {
  return `${t}:${e.length}:${sR(e)}`;
}
function _wI(t, e) {
  return t ? "state" in t ? {
    state: t.state,
    marker: e
  } : t.role === "user" ? {
    state: "responding",
    marker: e
  } : {
    state: t.hasToolUse ? "responding" : "waitingForUser",
    marker: e
  } : {
    state: "responding",
    marker: void 0
  };
}
function QLb(t, e) {
  const n = t.split(/\r?\n/);
  for (let i = 0; i < n.length; i++) {
    const r = n[i].trim();
    if (!r) continue;
    const s = bwI(r);
    s && e(s, i, r);
  }
}
function bwI(t) {
  try {
    const e = JSON.parse(t);
    return eZs(e);
  } catch {}
}
function eZs(t) {
  if (t && typeof t == "object" && !Array.isArray(t)) return t;
}
function ywI(t) {
  if (t.type === "summary" || t.type === "system") return;
  if (t.type === "error") return {
    state: "error"
  };
  if (t.type === "result") return t.subtype === "error" ? {
    state: "error"
  } : {
    state: "waitingForUser"
  };
  if (t.type !== "user" && t.type !== "assistant") return;
  const e = eZs(t.message);
  if (!e) return;
  const n = e.role;
  if (!(n !== "user" && n !== "assistant")) return {
    role: n,
    hasToolUse: wwI(e.content)
  };
}
function SwI(t) {
  const e = t.type,
    n = eZs(t.payload),
    i = n?.type;
  if (e === "event_msg") {
    if (i === "task_started" || i === "turn_started") return "responding";
    if (i === "task_complete" || i === "turn_complete") return "waitingForUser";
    if (i === "error") return "error";
  }
  if (e === "agent_message" && t.phase === "final_answer") return "waitingForUser";
  if (e === "response_item") return t.phase === "final_answer" ? "waitingForUser" : kwI(n);
}
function kwI(t) {
  if (!t) return;
  const e = t.type;
  if (e === "message") {
    if (t.role === "user") return "responding";
    if (t.role === "assistant") return "waitingForUser";
  }
  if (e === "function_call" || e === "function_call_output" || e === "local_shell_call" || e === "reasoning") return "responding";
}
function wwI(t) {
  return Array.isArray(t) ? t.some(e => eZs(e)?.type === "tool_use") : !1;
}
var ZLb = [{
    id: "claude",
    commandName: "claude",
    productLabel: "Claude Code",
    secondOpinionLatestAlias: "gpt-latest",
    secondOpinionTargetVendor: yvn.OPENAI,
    transcriptProvider: pwI,
    getIconUri: t => Gp.asFileUri(she(t) ? "vs/workbench/contrib/terminal/browser/media/external-agent-icons/claude_light.svg" : "vs/workbench/contrib/terminal/browser/media/external-agent-icons/claude_dark.svg")
  }, {
    id: "codex",
    commandName: "codex",
    productLabel: "Codex",
    secondOpinionLatestAlias: "opus-latest",
    secondOpinionTargetVendor: yvn.ANTHROPIC,
    transcriptProvider: mwI,
    getIconUri: t => Gp.asFileUri(she(t) ? "vs/workbench/contrib/terminal/browser/media/external-agent-icons/codex_light.svg" : "vs/workbench/contrib/terminal/browser/media/external-agent-icons/codex_dark.svg")
  }],
  CwI = new Map(ZLb.map(t => [t.id, t]));
function TwI(t) {
  return ZLb.some(e => e.id === t);
}
function tZs(t) {
  const e = CwI.get(t);
  if (!e) throw new Error(`Unknown external agent tool: ${t}`);
  return e;
}
function EwI(t, e) {
  return tZs(t).getIconUri(e);
}
function IwI(t, e, n = {}) {
  const i = tZs(t),
    r = i.secondOpinionTargetVendor,
    s = i.secondOpinionLatestAlias,
    o = e.find(l => IZc(l, r, n) && l.idAliases?.includes(s));
  return o ? o.name : e.find(l => IZc(l, r, n) && l.namedModelSectionIndex !== void 0)?.name ?? e.find(l => IZc(l, r, n))?.name;
}
function xwI(t) {
  return {
    modelName: t,
    selectedModels: [{
      modelId: t,
      parameters: []
    }],
    maxMode: !1
  };
}
function IZc(t, e, n) {
  return t.name !== "default" && t.vendor?.id === e && t.defaultOn !== !1 && t.supportsAgent !== !1 && t.supportsNonMaxMode !== !1 && !AwI(t, n);
}
function AwI(t, e) {
  const n = e.isModelBlocked;
  if (n === void 0) return !1;
  const i = new Set();
  MXi(i, t.name), MXi(i, t.serverModelName), MXi(i, t.clientDisplayName);
  for (const r of t.idAliases ?? []) MXi(i, r);
  for (const r of t.legacySlugs ?? []) MXi(i, r);
  for (const r of i) if (n(r)) return !0;
  return !1;
}
function MXi(t, e) {
  const n = e?.trim();
  n && t.add(n);
}
E(), Xn(), qt(), Ve(), fs(), Xi(), E();
function JLb(t, e, n = 2e3, i = new Set(), r = {}) {
  const s = e - n;
  let o,
    a,
    l = 0;
  for (const c of t) {
    if (i.has(c.resource.toString()) || c.mtime < s) continue;
    const u = c.ctime >= s;
    if (r.requireRecentCreationTime && !u) continue;
    const d = c.mtime >= e;
    if (!u && !d) continue;
    const h = RwI(c, e, s);
    if (!a) {
      o = c, a = h, l = 1;
      continue;
    }
    const p = PwI(h, a);
    p < 0 ? (o = c, a = h, l = 1) : p === 0 && l++;
  }
  if (!(l > 1)) return o;
}
function RwI(t, e, n) {
  const i = t.ctime >= n ? t.ctime : t.mtime;
  return {
    timestampBeforeRun: i < e ? 1 : 0,
    timestampDistanceMs: Math.abs(i - e),
    mtime: t.mtime
  };
}