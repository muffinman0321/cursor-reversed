var qme = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super(), this._ctx = e, this._reactiveStorageService = t, this._instantiationService = n, this._aiContextSessionService = i, this._cmdKService2 = r, this._configurationService = s, this._workspaceContextService = o, this._composerDataService = a, this._keybindingService = c, this._terminalLogService = l, this._hintDisposableStore = this._register(new We()), this._promptBarDisposable = this._register(new on()), this._promptBarStoreDisposable = this._register(new on()), this._promptBarContainer = ze("div.prompt-bar-container"), this._ctx.instance.domElement.appendChild(this._promptBarContainer), this._promptBarContainer.style.display = "none", this._register(this._reactiveStorageService.onChangeEffectManuallyDisposed({
      onChange: () => {
        this.isVisible() || this._renderPromptBarHint();
      },
      deps: [() => this._reactiveStorageService.applicationUserPersistentStorage.hideTerminalTooltip],
      runNowToo: !1
    })), this._register(this._keybindingService.onDidUpdateKeybindings(() => {
      this.isVisible() || this._renderPromptBarHint();
    })), this._renderPromptBarHint();
  }
  static get(e) {
    return e.getContribution(qme.ID);
  }
  dispose() {
    this._setTopUiContributionHeight(0), this._hintDisposableStore.clear(), this._promptBarDisposable.clear(), this._promptBarStoreDisposable.clear(), this._promptBarContainer.remove(), super.dispose();
  }
  show() {
    if (this._isFeatureEnabled() && !this._isReadOnlyTerminal()) {
      if (this._promptBarDisposable.value && this._promptBarData) {
        this._promptBarData.inputBoxDelegate.focus();
        return;
      }
      this.hide({
        focus: !1,
        renderHint: !1
      }), this._clearPromptBarContainer(), this._promptBarStoreDisposable.value = this._reactiveStorageService.manuallyDisposedWrapper(() => {
        const e = {
            uuid: zn(),
            instanceId: this._ctx.instance.instanceId,
            plainText: "",
            richText: "",
            chatResponse: void 0,
            forceRerenderInputBox: 1,
            queryHistory: void 0,
            chatHistory: void 0,
            isFocused: !1,
            suggestedCommand: "",
            commandLine: 1,
            abortController: void 0,
            previousStructuredTextsNewestFirst: [],
            contextSessionUuid: this._aiContextSessionService.createContextSession(oZh()).uuid,
            delegate: new W9e(),
            inputBoxDelegate: new hbe()
          },
          [t, n] = DV(e, {});
        this._promptBarData = t, this._setPromptBarData = n;
      }), this._promptBarContainer.style.display = "block", this._promptBarContainer.style.top = "20px", this._promptBarContainer.style.width = "100%", this._promptBarContainer.style.zIndex = "10000", this._promptBarDisposable.value = kxk(this._promptBarContainer, this._instantiationService, {
        terminalInstance: this._ctx.instance,
        terminalLogService: this._terminalLogService,
        onDidChangeHeight: e => {
          this._setTopUiContributionHeight(e), setTimeout(() => {
            this._ctx.instance.scrollToBottom();
          }, 100);
        },
        data: this._promptBarData,
        setData: this._setPromptBarData,
        onClose: () => this.close()
      });
    }
  }
  hide(e) {
    const t = e?.focus ?? !1,
      n = e?.renderHint ?? !0;
    this._promptBarData = void 0, this._setPromptBarData = void 0, this._promptBarStoreDisposable.clear(), this._promptBarDisposable.clear(), this._promptBarContainer.style.display = "none", this._clearPromptBarContainer(), this._setTopUiContributionHeight(0), n && this._renderPromptBarHint(), setTimeout(() => {
      this._ctx.instance.scrollToBottom(), t && this._ctx.instance.focus(!0);
    }, 100);
  }
  close() {
    this.cancel(), this.hide({
      focus: !0,
      renderHint: !0
    });
  }
  cancel() {
    this._promptBarData?.abortController?.abort();
  }
  accept() {
    this.hide({
      focus: !0,
      renderHint: !0
    });
  }
  acceptAndRun() {
    this._ctx.instance.scrollToBottom(), this._configurationService.getValue(T_n) ? this._ctx.instance.runCommand(this._promptBarData?.suggestedCommand ?? "", !0) : this._ctx.instance.sendText("\r", !1), bh(() => {
      this._setPromptBarData?.("suggestedCommand", ""), this._setPromptBarData?.("commandLine", e => e + 1);
    });
  }
  reject() {
    !this._promptBarData || !this._setPromptBarData || this._promptBarData.queryHistory !== void 0 && (this._promptBarData.plainText.length ?? 1) > 0 || (this._setPromptBarData("suggestedCommand", ""), this._cmdKService2.removeTerminalFollowup({
      data: this._promptBarData,
      setData: this._setPromptBarData
    }));
  }
  isVisible() {
    return this._promptBarData !== void 0;
  }
  canCancel() {
    return this._promptBarData?.abortController?.signal.aborted === !1;
  }
  canReject() {
    return this._promptBarData ? this._promptBarData.abortController?.signal.aborted !== !1 && this._promptBarData.suggestedCommand.length > 0 && !(this._promptBarData.queryHistory !== void 0 && (this._promptBarData.plainText.length ?? 1) > 0) : !1;
  }
  _renderPromptBarHint() {
    if (this._hintDisposableStore.clear(), !this._isFeatureEnabled()) {
      this._hidePromptBarHint();
      return;
    }
    const e = this._isReadOnlyTerminal();
    if (!e && (this._reactiveStorageService.applicationUserPersistentStorage.hideTerminalTooltip !== !1 || this._ctx.instance.shellLaunchConfig.hideFromUser)) {
      this._hidePromptBarHint();
      return;
    }
    this._clearPromptBarContainer();
    const t = ze("div.prompt-bar-hint");
    if (t.style.textAlign = "center", t.style.opacity = "1", t.style.color = "var(--vscode-input-placeholderForeground)", t.style.fontSize = "10px", t.style.height = "20px", e) {
      t.textContent = "Agent terminals are read-only", this._showPromptBarHint(t);
      return;
    }
    try {
      const i = typeof this._ctx.instance.shellLaunchConfig.cwd == "object" ? this._ctx.instance.shellLaunchConfig.cwd : void 0,
        r = typeof this._ctx.instance.shellLaunchConfig.cwd == "string" ? this._ctx.instance.shellLaunchConfig.cwd : void 0,
        o = this._workspaceContextService.getWorkspace().folders[0]?.uri,
        a = this._getEffectiveComposerWorktreePathForHint();
      let c = !1;
      o && (i ? c = i.scheme === "file" && i.fsPath === o.fsPath : r ? c = r === o.fsPath : c = !0);
      const l = !!(a && o && a !== o.fsPath);
      if (c && l) {
        const u = document.createElement("div");
        u.className = "prompt-bar-hint", u.style.textAlign = "center", u.style.opacity = "1", u.style.color = "var(--vscode-input-placeholderForeground)", u.style.fontSize = "10px", u.style.height = "20px", u.style.display = "flex", u.style.alignItems = "center", u.style.justifyContent = "center";
        const h = document.createElement("a");
        h.href = "#", h.style.color = "var(--vscode-input-placeholderForeground)", h.style.textDecoration = "underline", h.style.fontSize = "10px", h.style.cursor = "pointer", h.tabIndex = -1, h.textContent = "Open worktree", this._hintDisposableStore.add(S9e(h, async p => {
          p.stopPropagation(), p.preventDefault(), await this._ctx.instance.focusWhenReady(!0), await this._cdToComposerWorktree(), this._hidePromptBarHint();
        })), u.appendChild(h), this._showPromptBarHint(u), setTimeout(() => {
          this._ctx.instance.focusWhenReady(!0);
        }, 0);
        return;
      }
    } catch {}
    const n = this._keybindingService.lookupKeybinding(y_n);
    if (!n) {
      this._hidePromptBarHint();
      return;
    }
    t.textContent = `${n.getLabel()} to generate command`, this._showPromptBarHint(t);
  }
  _clearPromptBarContainer() {
    for (; this._promptBarContainer.firstChild;) this._promptBarContainer.removeChild(this._promptBarContainer.firstChild);
  }
  _showPromptBarHint(e) {
    this._promptBarContainer.style.display = "block", this._promptBarContainer.appendChild(e), this._setTopUiContributionHeight(20);
  }
  _hidePromptBarHint() {
    this._promptBarContainer.style.display = "none", this._setTopUiContributionHeight(0);
  }
  async _cdToComposerWorktree() {
    const e = this._getEffectiveComposerWorktreePathForHint();
    if (!e) return;
    const t = await this._ctx.instance.preparePathForShell(e);
    await this._ctx.instance.sendText(`cd ${t}`, !0);
  }
  _getEffectiveComposerWorktreePathForHint() {
    const e = this._composerDataService.selectedComposerId,
      t = e ? this._composerDataService.getComposerDataIfLoaded(e) : void 0;
    if (!t) return;
    const n = typeof t.selectedSubComposerId == "string" ? t.selectedSubComposerId : void 0;
    if (n) {
      const i = this._composerDataService.getComposerDataIfLoaded(n);
      if (i?.isBestOfNSubcomposer === !0 && i?.gitWorktree?.worktreePath) return i.gitWorktree.worktreePath;
    }
    return t.gitWorktree?.worktreePath;
  }
  _isReadOnlyTerminal() {
    const e = this._ctx.instance.shellLaunchConfig.customPtyImplementation !== void 0,
      t = this._ctx.instance.shellLaunchConfig.name?.startsWith("Cursor (") === !0 || this._ctx.instance.shellLaunchConfig.name?.startsWith("Agent Terminal") === !0,
      n = this._ctx.instance.shellLaunchConfig.icon === Oe.infinity;
    return e && (t || n);
  }
  _getTerminalInstance() {
    return this._ctx.instance instanceof S9 ? this._ctx.instance : void 0;
  }
  _isFeatureEnabled() {
    return this._getTerminalInstance()?.cursorAttachOptions?.enablePromptBar ?? !0;
  }
  _setTopUiContributionHeight(e) {
    this._getTerminalInstance()?.setTopUiContributionHeight(qme.ID, e);
  }
};
qme.ID = "terminal.promptBar", qme = re([C(1, Co), C(2, wt), C(3, XTt), C(4, frt), C(5, qt), C(6, ei), C(7, Qs), C(8, Yr), C(9, FN)], qme), I(), xo(), Hr(), dn(), hm(), tr(), lse(), ea(), Sc(), qE(), t9(), wB(), jI();
var Rsn = he.or(Or.processSupported, Or.terminalHasBeenCreated);
eC({
  id: y_n,
  title: {
    value: "Generate in Terminal",
    original: "Generate in Terminal"
  },
  keybinding: {
    primary: Me.CtrlCmd | ve.KeyK,
    when: he.or(Or.focus, uK.promptBarVisible),
    weight: 10200
  },
  precondition: Rsn,
  run: async (e, t, n) => {
    if (Dc.localMode) return;
    if (!XD(n.get(A1), "cmdk")) {
      n.get(pi).info(`Cmd-K: ${xvt}`);
      return;
    }
    const r = n.get(Tn);
    if (uK.promptBarVisible.getValue(r)) {
      e.focus();
      return;
    }
    n.get(EY).registerEvent("terminal.cmdk.show"), qme.get(e)?.show(), n.get(Yo).trackEvent("terminal.cmdk.show");
  }
}), eC({
  id: sis,
  title: {
    value: "Hide Prompt Bar",
    original: "Hide Prompt Bar"
  },
  keybinding: {
    primary: ve.Escape,
    when: he.and(Or.focus, uK.promptBarVisible),
    weight: 10200
  },
  precondition: he.and(Rsn, uK.promptBarVisible),
  run: async e => {
    qme.get(e)?.hide();
  }
}), eC({
  id: S_n,
  title: {
    value: "Cancel Generation",
    original: "Cancel Generation"
  },
  precondition: he.and(Rsn, uK.promptBarCanCancelGeneration),
  keybinding: {
    primary: Me.CtrlCmd | ve.Backspace,
    when: he.and(Or.focus, uK.promptBarCanCancelGeneration),
    weight: 10200
  },
  run: async e => {
    qme.get(e)?.cancel();
  }
}), eC({
  id: C8c,
  title: {
    value: "Accept Generated Command",
    original: "Accept Generated Command"
  },
  precondition: he.and(Rsn, uK.promptBarVisible),
  keybinding: {
    primary: Me.CtrlCmd | ve.Enter,
    when: he.and(Or.focus, uK.promptBarVisible),
    weight: 10200
  },
  run: async e => {
    qme.get(e)?.accept();
  }
}), eC({
  id: aSi,
  title: {
    value: "Accept & Run Generated Command",
    original: "Accept & Run Generated Command"
  },
  precondition: he.and(Rsn, uK.promptBarVisible),
  keybinding: {
    primary: Me.CtrlCmd | ve.Enter,
    when: he.and(Or.focus, uK.promptBarVisible),
    weight: 10201
  },
  run: async e => {
    qme.get(e)?.acceptAndRun();
  }
}), eC({
  id: cSi,
  title: {
    value: "Reject Generated Command",
    original: "Reject Generated Command"
  },
  precondition: he.and(Rsn, uK.promptBarCanRejectGeneration),
  keybinding: {
    primary: Me.CtrlCmd | ve.Backspace,
    when: he.and(Or.focus, uK.promptBarCanRejectGeneration),
    weight: 10201
  },
  run: async e => {
    qme.get(e)?.reject();
  }
}), T4(qme.ID, qme, !1), I(), E4(), sBo(), I(), Jt(), Tm(), we(), wi(), ao(), us(), lse(), YG(), jr(), Ty(), rl(), EC(), XYt(), Tg(), sBo(), rg(), fHe();
var Msn = "error",
  UQn = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(), this._ctx = e, this._commandService = t, this._keybindingService = n, this._themeService = i, this._composerService = r, this._composerDataService = s, this._composerEventService = o, this._composerStorageService = a, this._workbenchEnvironmentService = c, this._tooltipService = l, this._terminalService = u, this._tooltipHintLifecycle = this._register(new on()), this._overlayForCommand = new Map(), this._commands = [], this._selectedBlock = -1, this._latestLastCommand = -1;
      const h = this._ctx.instance.domElement,
        p = h?.querySelector(".xterm-wrapper");
      if (!h || !p) return;
      this._xtermWrapperElement = p, this._blocksOverlay = Ze(this._xtermWrapperElement, ze("div.blocks-overlay"));
      const g = ze("div.cursor-debug-hint"),
        f = Ze(g, ze("button.terminalButton"));
      Ze(f, ze("span")), Ze(f, ze("span.commandHelpText")), this._cursorHint = g, this._insertComposerButton = f;
      const v = ze("div.cursor-debug-hint"),
        b = Ze(v, ze("button.terminalButton"));
      Ze(b, ze("span")), Ze(b, ze("span.commandHelpText")), this._hoverCursorHint = v, this._tooltipHint = ze("div.tooltip-hint"), this._hoverCursorHint.style.display = "flex", this._cursorHint.style.display = "flex", this._register(this._keybindingService.onDidUpdateKeybindings(() => this._updateCursorHint())), this._register(this._composerEventService.onDidChangeUnifiedMode(() => this._updateCursorHint())), this._register(S9e(f, async E => {
        E.preventDefault(), E.stopPropagation(), await this._insertSelectionIntoComposer(E.ctrlKey || E.metaKey);
      })), this._register(S9e(b, async E => {
        E.preventDefault(), E.stopPropagation(), await this._insertSelectionIntoComposer(E.ctrlKey || E.metaKey);
      })), this._register(Xp(h, "mousemove", E => {
        this._lastMouseEvent = E, this._mouseDownLocation || this._updateBlockHovering(), this._setSelectionClass();
      })), this._register(Xp(h, "mouseleave", () => {
        for (const E of this._overlayForCommand.values()) E.classList.remove("hover");
        this._updateCursorHint();
      }));
      let y;
      this._register(Yt(h, "mousedown", E => {
        this._lastMouseEvent = E, this._mouseDownLocation = E, y = setTimeout(() => {
          this._cursorHint?.classList.add("hidden"), this._hoverCursorHint?.classList.add("hidden"), y = void 0;
        }, 100), this._setSelectionClass();
      })), this._register(Yt(h, "mouseup", E => {
        this._lastMouseEvent = E, this._mouseDownLocation && Math.abs(this._mouseDownLocation.clientX - E.clientX) <= 2 && Math.abs(this._mouseDownLocation.clientY - E.clientY) <= 2 && this._updateBlockSelection(), this._mouseDownLocation = void 0;
      })), this._register(Yt(Ii(h), "mouseup", () => {
        y && (clearTimeout(y), y = void 0), this._cursorHint?.classList.remove("hidden"), this._hoverCursorHint?.classList.remove("hidden"), this._setSelectionClass(), this._updateCursorHint();
      }));
      let w;
      this._register(en(() => {
        w && (clearTimeout(w), w = void 0);
      })), this._register(Yt(h, "scroll", () => {
        w && (clearTimeout(w), w = void 0), this._cursorHint?.classList.add("noevents"), this._hoverCursorHint?.classList.add("noevents"), w = setTimeout(() => {
          this._cursorHint?.classList.remove("noevents"), this._hoverCursorHint?.classList.remove("noevents"), w = void 0;
        }, 1e3);
      }, {
        capture: !0
      })), this._register(Yt(this._xtermWrapperElement, "copy", () => {
        if (this._tooltipService.registerEvent("terminal.copy"), !this._ctx.instance.hasSelection() && this._selectedBlock !== -1) {
          const E = this.selectedCommand(),
            x = E?.executedMarker?.line,
            A = E?.endMarker?.line;
          if (x === void 0 || A === void 0) return;
          const M = this._ctx.instance.xterm?.getBufferLines(x - 1, A);
          if (!M) return;
          this._ctx.instance.sendText(M.join(`
`), !1);
        }
      })), this._updateBlockOverlay(), this._updateCursorHint();
    }
    static get(e) {
      return e.getContribution(UQn.ID);
    }
    xtermReady() {
      const e = this._ctx.instance.xterm;
      e && (this._register(e.raw.onSelectionChange(() => this._updateCursorHint())), this._register(e.raw.onRender(() => this._updateBlockOverlay())), this._updateBlockOverlay(), this._updateCursorHint());
    }
    dispose() {
      this._overlayForCommand.clear(), this._blocksOverlay?.remove(), this._cursorHint?.remove(), this._hoverCursorHint?.remove(), this._tooltipHint?.remove(), super.dispose();
    }
    showTooltipHint(e) {
      if (!this._tooltipHint || !this._xtermWrapperElement) return;
      for (; this._tooltipHint.firstChild;) this._tooltipHint.removeChild(this._tooltipHint.firstChild);
      const t = () => {
        this._tooltipHint?.remove();
      };
      this._tooltipHintLifecycle.value = uNp(e, this._tooltipHint, this._commandService, t), this._tooltipHint.style.position = "absolute", this._tooltipHint.style.right = "24px", this._tooltipHint.style.top = "32px", this._tooltipHint.style.zIndex = "100000", this._tooltipHint.parentElement || this._xtermWrapperElement.appendChild(this._tooltipHint);
    }
    selectedCommand() {
      if (this._selectedBlock !== -1) return this._commands.find(e => e.marker?.id === this._selectedBlock);
    }
    setSelectedBlock(e) {
      this._selectedBlock = e, this._updateCursorHint();
    }
    clearSelectedBlock() {
      this._selectedBlock = -1, this._updateCursorHint();
    }
    async _insertSelectionIntoComposer(e) {
      const t = !e,
        n = this._composerStorageService.state.value.unifiedMode === "chat";
      if (this._terminalService.setActiveInstance(this._ctx.instance), t && this._workbenchEnvironmentService.isGlass) {
        await this._commandService.executeCommand(h6n, {
          terminalInstanceId: this._ctx.instance.instanceId
        });
        return;
      }
      if (!t) {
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
      const e = this._insertComposerButton.querySelector("span"),
        t = this._insertComposerButton.querySelector("span.commandHelpText");
      if (e && t) {
        e.textContent !== "Add to Chat" && (e.textContent = "Add to Chat");
        const i = this._keybindingService.lookupKeybinding(oLn)?.getLabel() || "";
        t.textContent !== i && (t.textContent = i);
      }
      let n;
      if (this._ctx.instance.hasSelection()) {
        const i = this._ctx.instance.xterm?.selectionRange?.selectionStartLineNumber,
          r = this._ctx.instance.xterm?.raw.textarea?.clientHeight,
          s = this._ctx.instance.xterm?.getFirstLine(),
          o = this._xtermWrapperElement.getBoundingClientRect().top,
          a = this._ctx.instance.xterm?.raw.element?.getBoundingClientRect().top;
        if (i === void 0 || r === void 0 || s === void 0 || a === void 0) return;
        const c = (i - s - 1) * r;
        this._cursorHint.style.top = `${Math.max(0, a - o + c - 25)}px`, this._cursorHint.classList.remove(Msn), this._cursorHint.parentElement || this._xtermWrapperElement.appendChild(this._cursorHint), this._hoverCursorHint?.remove();
      } else if (this._overlayForCommand.has(this._selectedBlock)) {
        if (n = this._overlayForCommand.get(this._selectedBlock), !n) return;
        n.classList.contains(Msn) ? this._cursorHint.classList.add(Msn) : this._cursorHint.classList.remove(Msn);
        const i = this._xtermWrapperElement.getBoundingClientRect().top,
          r = n.getBoundingClientRect().top;
        this._cursorHint.style.top = `${Math.max(r - i + 5, 5)}px`, this._cursorHint.parentElement || this._xtermWrapperElement.appendChild(this._cursorHint);
      } else this._cursorHint.style.top = "0", this._cursorHint.remove();
      n && this._updateOverlayBlockBackground(n);
    }
    _updateOverlayBlockBackground(e) {
      let t;
      e.classList.contains(Msn) ? t = new Gs(255, 0, 0, .05) : t = this._themeService.getColorTheme().getColor(N4o)?.rgba, e.style.backgroundColor = t ? `rgba(${t.r}, ${t.g}, ${t.b}, 0.05)` : "rgba(255, 255, 255, 0.05)";
    }
    _updateBlockHovering() {
      const e = this._lastMouseEvent?.clientX,
        t = this._lastMouseEvent?.clientY;
      for (const n of this._overlayForCommand.values()) {
        const i = n.getBoundingClientRect();
        e && t && e >= i.left && e <= i.right && t >= i.top && t <= i.bottom ? n.classList.add("hover") : n.classList.remove("hover");
      }
      this._updateCursorHint();
    }
    _updateBlockSelection() {
      const e = this._selectedBlock;
      this._selectedBlock = -1;
      const t = this._lastMouseEvent?.clientX,
        n = this._lastMouseEvent?.clientY;
      for (const [i, r] of this._overlayForCommand.entries()) {
        const s = r.getBoundingClientRect();
        t && n && t >= s.left && t <= s.right && n >= s.top && n <= s.bottom && e !== i ? (r.classList.add("selected"), this._selectedBlock = i) : r.classList.remove("selected");
      }
      this._updateCursorHint();
    }
    _updateBlockOverlay() {
      if (!this._blocksOverlay) return;
      const e = this._ctx.instance.xterm?.shellIntegration.capabilities.get(2);
      if (!e) return;
      const t = e.commands;
      this._commands = [...t];
      const n = t[t.length - 1];
      if (n?.marker?.line !== void 0) {
        const y = n.marker.id;
        y !== this._latestLastCommand && (this._latestLastCommand = y, this._selectedBlock = n.exitCode ? y : -1);
      }
      const i = this._ctx.instance.xterm?.raw.element?.clientHeight ?? 0,
        r = this._ctx.instance.xterm?.raw.rows ?? 1;
      if (i <= 0 || r <= 0) return;
      const s = i / r,
        o = this._ctx.instance.xterm?.getFirstLine(),
        a = this._ctx.instance.xterm?.raw.rows,
        c = this._xtermWrapperElement?.getBoundingClientRect(),
        l = this._ctx.instance.xterm?.raw.element?.getBoundingClientRect();
      if (o === void 0 || a === void 0 || !c || !l) return;
      const u = o + a - 1,
        h = this._workbenchEnvironmentService.isGlass,
        p = Math.max(l.top - c.top, 0),
        g = Math.max(c.bottom - l.bottom, 0),
        f = [];
      let v = `${o},${u},${s},${p},${g},${this._selectedBlock}`;
      for (let y = 0; y < t.length; y++) {
        const w = t[y],
          E = w.marker?.line,
          x = y < t.length - 1 ? t[y + 1].marker?.line : e.currentCommand?.commandStartMarker?.line,
          A = w.marker?.id;
        if (E === void 0 || E === -1 || x === void 0 || x === -1 || A === void 0 || w.exitCode === void 0) continue;
        const M = x - 1;
        M < o || E > u || (f.push([A, E, M, w]), v += `;${A}:${E}:${M}:${w.exitCode}`);
      }
      if (v === this._renderedBlocksKey) {
        this._updateCursorHint();
        return;
      }
      this._renderedBlocksKey = v;
      const b = [];
      for (const [y, w, E, x] of f) {
        const A = ze("div.block"),
          M = Math.max(w, o),
          D = Math.min(E, u);
        h ? A.style.top = `${p + (M - o) * s + 2}px` : A.style.bottom = `${g + (u - D) * s - 2}px`, A.style.height = `${(D - M + 1) * s}px`, w >= o && A.classList.add("border-top"), E <= u && A.classList.add("border-bottom"), x.exitCode && A.classList.add(Msn);
        const L = this._blocksOverlay.appendChild(A);
        this._selectedBlock === y && L.classList.add("selected"), b.push([y, L]);
      }
      for (const y of this._overlayForCommand.values()) y.remove();
      this._overlayForCommand.clear();
      for (const [y, w] of b) this._overlayForCommand.set(y, w);
      this._updateCursorHint();
    }
    _setSelectionClass() {
      this._ctx.instance.domElement?.classList.toggle("withselection", this._ctx.instance.hasSelection());
    }
  };
UQn.ID = zTt, UQn = re([C(1, Wn), C(2, Yr), C(3, Gr), C(4, Hh), C(5, Qs), C(6, Qy), C(7, sEt), C(8, nr), C(9, EY), C(10, Af)], UQn), T4(zTt, UQn, !1), I(), ut(), ni(), tr(), Tw(), Urt(), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.terminal.debugCheckExecutionServiceVersion",
      title: De(10695, "Debug: Check Terminal Execution Service Version"),
      f1: !0
    });
  }
  async run(e) {
    const t = e.get(Brt),
      n = e.get(FN),
      i = e.get(pi),
      s = `Terminal Execution Service is using version: ${t.getServiceVersion()}`;
    i.info(s), n.info(`[Terminal Debug] ${s}`);
  }
}), I(), we(), eo(), ut(), ni(), dn(), nt(), I1(), ea(), Vw(), lL(), rl(), Ty(), CC(), Ks(), Tu(), wB(), rg(), E4(), fT(), jI(), I(), we(), _6e(), Mn(), nt();
var rDa = "workbench.action.togglePanel",
  T3m = {
    value: "",
    backgroundColor: "var(--vscode-charts-blue)"
  },
  E3m = vn("externalAgentAttentionService"),
  sDa = class extends Ee {
    constructor(e) {
      super(), this._actionBadgeService = e, this._attentionSources = new Set();
    }
    showAttention() {
      const e = {};
      return this._attentionSources.add(e), this._attentionSources.size === 1 && this._actionBadgeService.setBadge(rDa, T3m), en(() => {
        this._attentionSources.delete(e) && this._attentionSources.size === 0 && this._clearBadge();
      });
    }
    dispose() {
      this._attentionSources.size > 0 && (this._attentionSources.clear(), this._clearBadge()), super.dispose();
    }
    _clearBadge() {
      this._actionBadgeService.getBadge(rDa) === T3m && this._actionBadgeService.clearBadge(rDa);
    }
  };
sDa = re([C(0, Sve)], sDa), un(E3m, sDa, 1), I();
function Cxk(e) {
  return e === "claude" || e === "codex" || e === "amp" || e === "gemini" || e === "agent";
}
function Txk(e) {
  const t = e.trim(),
    n = [];
  return /(?:^|[;&|\(])\s*claude(\s|$|[<>|&;\)])/.test(t) && n.push("claude"), /(?:^|[;&|\(])\s*codex(\s|$|[<>|&;\)])/.test(t) && n.push("codex"), /(?:^|[;&|\(])\s*amp(\s|$|[<>|&;\)])/.test(t) && n.push("amp"), /(?:^|[;&|\(])\s*gemini(\s|$|[<>|&;\)])/.test(t) && n.push("gemini"), /(?:^|[;&|\(])\s*agent(?:-cli)?(\s|$|[<>|&;\)])/.test(t) && n.push("agent"), n;
}
I();
var Exk = "terminal_agent_integration";
function Ixk(e, t) {
  return e.getExperimentParam(Exk, "enabled", t) === !0;
}
I(), I(), hi(), RA(), yC(), I(), Qt(), t_();
var I3m = 80,
  oDa = 100,
  xxk = {
    tool: "claude",
    watchRoots: ({
      userHome: e,
      cwd: t
    }) => {
      const n = A3m(e, t);
      return n ? [n] : [];
    },
    async findCandidates({
      userHome: e,
      cwd: t,
      fileService: n,
      watchDirectory: i
    }) {
      const r = A3m(e, t);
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
    parse: Mxk
  },
  Axk = {
    tool: "codex",
    selectionOptions: {
      requireRecentCreationTime: !0
    },
    suppressInitialWaitingForUserUntilInput: !0,
    allowTranscriptRebinding: !0,
    watchRoots: ({
      userHome: e
    }) => [x3m(e)],
    async findCandidates({
      userHome: e,
      fileService: t,
      watchDirectory: n
    }) {
      const i = [];
      return await R3m(x3m(e), 3, i, {
        visitedDirectories: 0,
        fileService: t,
        watchDirectory: n
      }), i;
    },
    parse: Dxk
  };
function x3m(e) {
  return Ae.joinPath(e, ".codex", "sessions");
}
function A3m(e, t) {
  if (t) return Ae.joinPath(e, ".claude", "projects", Rxk(t));
}
function Rxk(e) {
  return e.replace(/[\\/]/g, "-");
}
async function R3m(e, t, n, i) {
  if (i.visitedDirectories >= I3m || n.length >= oDa) return;
  i.visitedDirectories++, i.watchDirectory(e);
  let r;
  try {
    r = await i.fileService.resolve(e, {
      resolveMetadata: !0
    });
  } catch {
    return;
  }
  const s = [...(r.children ?? [])].sort((o, a) => a.mtime - o.mtime);
  for (const o of s) {
    if (n.length >= oDa) return;
    o.isFile && o.name.endsWith(".jsonl") && n.push({
      resource: o.resource,
      mtime: o.mtime,
      ctime: o.ctime,
      size: o.size
    });
  }
  if (!(t <= 0)) for (const o of s) {
    if (i.visitedDirectories >= I3m || n.length >= oDa) return;
    o.isDirectory && (await R3m(o.resource, t - 1, n, i));
  }
}
function Mxk(e) {
  let t, n;
  return D3m(e, (i, r, s) => {
    const o = Nxk(i);
    o && (t = o, n = M3m(r, s));
  }), Pxk(t, n);
}
function Dxk(e) {
  let t, n;
  return D3m(e, (i, r, s) => {
    const o = Oxk(i);
    o && (t = o, n = M3m(r, s));
  }), t ? {
    state: t,
    marker: n
  } : {
    state: "responding",
    marker: void 0
  };
}
function M3m(e, t) {
  return `${e}:${t.length}:${vC(t)}`;
}
function Pxk(e, t) {
  return e ? "state" in e ? {
    state: e.state,
    marker: t
  } : e.role === "user" ? {
    state: "responding",
    marker: t
  } : {
    state: e.hasToolUse ? "responding" : "waitingForUser",
    marker: t
  } : {
    state: "responding",
    marker: void 0
  };
}
function D3m(e, t) {
  const n = e.split(/\r?\n/);
  for (let i = 0; i < n.length; i++) {
    const r = n[i].trim();
    if (!r) continue;
    const s = Lxk(r);
    s && t(s, i, r);
  }
}
function Lxk(e) {
  try {
    const t = JSON.parse(e);
    return uAr(t);
  } catch {}
}
function uAr(e) {
  if (e && typeof e == "object" && !Array.isArray(e)) return e;
}
function Nxk(e) {
  if (e.type === "summary" || e.type === "system") return;
  if (e.type === "error") return {
    state: "error"
  };
  if (e.type === "result") return e.subtype === "error" ? {
    state: "error"
  } : {
    state: "waitingForUser"
  };
  if (e.type !== "user" && e.type !== "assistant") return;
  const t = uAr(e.message);
  if (!t) return;
  const n = t.role;
  if (!(n !== "user" && n !== "assistant")) return {
    role: n,
    hasToolUse: Bxk(t.content)
  };
}
function Oxk(e) {
  const t = e.type,
    n = uAr(e.payload),
    i = n?.type;
  if (t === "event_msg") {
    if (i === "task_started" || i === "turn_started") return "responding";
    if (i === "task_complete" || i === "turn_complete") return "waitingForUser";
    if (i === "error") return "error";
  }
  if (t === "agent_message" && e.phase === "final_answer") return "waitingForUser";
  if (t === "response_item") return e.phase === "final_answer" ? "waitingForUser" : Fxk(n);
}
function Fxk(e) {
  if (!e) return;
  const t = e.type;
  if (t === "message") {
    if (e.role === "user") return "responding";
    if (e.role === "assistant") return "waitingForUser";
  }
  if (t === "function_call" || t === "function_call_output" || t === "local_shell_call" || t === "reasoning") return "responding";
}
function Bxk(e) {
  return Array.isArray(e) ? e.some(t => uAr(t)?.type === "tool_use") : !1;
}
var P3m = [{
    id: "claude",
    commandName: "claude",
    productLabel: "Claude Code",
    secondOpinionLatestAlias: "gpt-latest",
    secondOpinionTargetVendor: rjt.OPENAI,
    transcriptProvider: xxk,
    getIconUri: e => $d.asFileUri(mee(e) ? "vs/workbench/contrib/terminal/browser/media/external-agent-icons/claude_light.svg" : "vs/workbench/contrib/terminal/browser/media/external-agent-icons/claude_dark.svg")
  }, {
    id: "codex",
    commandName: "codex",
    productLabel: "Codex",
    secondOpinionLatestAlias: "opus-latest",
    secondOpinionTargetVendor: rjt.ANTHROPIC,
    transcriptProvider: Axk,
    getIconUri: e => $d.asFileUri(mee(e) ? "vs/workbench/contrib/terminal/browser/media/external-agent-icons/codex_light.svg" : "vs/workbench/contrib/terminal/browser/media/external-agent-icons/codex_dark.svg")
  }],
  Uxk = new Map(P3m.map(e => [e.id, e]));
function $xk(e) {
  return P3m.some(t => t.id === e);
}
function dAr(e) {
  const t = Uxk.get(e);
  if (!t) throw new Error(`Unknown external agent tool: ${e}`);
  return t;
}
function Hxk(e, t) {
  return dAr(e).getIconUri(t);
}
function Wxk(e, t, n = {}) {
  const i = dAr(e),
    r = i.secondOpinionTargetVendor,
    s = i.secondOpinionLatestAlias,
    o = t.find(c => aDa(c, r, n) && c.idAliases?.includes(s));
  return o ? o.name : t.find(c => aDa(c, r, n) && c.namedModelSectionIndex !== void 0)?.name ?? t.find(c => aDa(c, r, n))?.name;
}
function Gxk(e) {
  return {
    modelName: e,
    selectedModels: [{
      modelId: e,
      parameters: []
    }],
    maxMode: !1
  };
}
function aDa(e, t, n) {
  return e.name !== "default" && e.vendor?.id === t && e.defaultOn !== !1 && e.supportsAgent !== !1 && e.supportsNonMaxMode !== !1 && !jxk(e, n);
}
function jxk(e, t) {
  const n = t.isModelBlocked;
  if (n === void 0) return !1;
  const i = new Set();
  $Qn(i, e.name), $Qn(i, e.serverModelName), $Qn(i, e.clientDisplayName);
  for (const r of e.idAliases ?? []) $Qn(i, r);
  for (const r of e.legacySlugs ?? []) $Qn(i, r);
  for (const r of i) if (n(r)) return !0;
  return !1;
}
function $Qn(e, t) {
  const n = t?.trim();
  n && e.add(n);
}
I(), gn(), Ct(), we(), Wi(), Xn(), I();
function L3m(e, t, n = 2e3, i = new Set(), r = {}) {
  const s = t - n;
  let o,
    a,
    c = 0;
  for (const l of e) {
    if (i.has(l.resource.toString()) || l.mtime < s) continue;
    const u = l.ctime >= s;
    if (r.requireRecentCreationTime && !u) continue;
    const h = l.mtime >= t;
    if (!u && !h) continue;
    const p = Vxk(l, t, s);
    if (!a) {
      o = l, a = p, c = 1;
      continue;
    }
    const g = qxk(p, a);
    g < 0 ? (o = l, a = p, c = 1) : g === 0 && c++;
  }
  if (!(c > 1)) return o;
}
function Vxk(e, t, n) {
  const i = e.ctime >= n ? e.ctime : e.mtime;
  return {
    timestampBeforeRun: i < t ? 1 : 0,
    timestampDistanceMs: Math.abs(i - t),
    mtime: e.mtime
  };
}
function qxk(e, t) {
  return e.timestampBeforeRun !== t.timestampBeforeRun ? e.timestampBeforeRun - t.timestampBeforeRun : e.timestampDistanceMs !== t.timestampDistanceMs ? e.timestampDistanceMs - t.timestampDistanceMs : e.mtime !== t.mtime ? t.mtime - e.mtime : 0;
}