var O0I = bn("terminalSymbolIcon.flagForeground", fta, D(10868, null)),
  F0I = bn("terminalSymbolIcon.aliasForeground", gta, D(10869, null)),
  B0I = bn("terminalSymbolIcon.optionValueForeground", thh, D(10870, null)),
  U0I = bn("terminalSymbolIcon.methodForeground", gta, D(10871, null)),
  j0I = bn("terminalSymbolIcon.argumentForeground", rhh, D(10872, null)),
  $0I = bn("terminalSymbolIcon.optionForeground", fta, D(10873, null)),
  H0I = bn("terminalSymbolIcon.inlineSuggestionForeground", null, D(10874, null)),
  W0I = bn("terminalSymbolIcon.fileForeground", nhh, D(10875, null)),
  G0I = bn("terminalSymbolIcon.folderForeground", ihh, D(10876, null)),
  q0I = Xa("terminal-symbol-flag", yt.flag, D(10877, null), O0I),
  z0I = Xa("terminal-symbol-alias", yt.symbolMethod, D(10878, null), F0I),
  V0I = Xa("terminal-symbol-option-value", yt.symbolEnumMember, D(10879, null), B0I),
  K0I = Xa("terminal-symbol-method", yt.symbolMethod, D(10880, null), U0I),
  Y0I = Xa("terminal-symbol-argument", yt.symbolVariable, D(10881, null), j0I),
  X0I = Xa("terminal-symbol-option", yt.symbolEnum, D(10882, null), $0I),
  HLb = Xa("terminal-symbol-inline-suggestion", yt.star, D(10883, null), H0I),
  Q0I = Xa("terminal-symbol-file", yt.symbolFile, D(10884, null), W0I),
  Z0I = Xa("terminal-symbol-folder", yt.symbolFolder, D(10885, null), G0I),
  aNt = class extends at {
    constructor(t, e, n, i, r, s, o, a) {
      if (super(), this._capabilities = e, this._terminalSuggestWidgetVisibleContextKey = n, this._terminalCompletionService = i, this._configurationService = r, this._instantiationService = s, this._extensionService = o, this._terminalConfigurationService = a, this._promptInputModelSubscriptions = this._register(new ei()), this._enableWidget = !0, this._pathSeparator = yS, this._isFilteringDirectories = !1, this._cursorIndexDelta = 0, this._requestedCompletionsIndex = 0, this._lastUserDataTimestamp = 0, this.isPasting = !1, this._onBell = this._register(new Ze()), this.onBell = this._onBell.event, this._onAcceptedCompletion = this._register(new Ze()), this.onAcceptedCompletion = this._onAcceptedCompletion.event, this._onDidReceiveCompletions = this._register(new Ze()), this.onDidReceiveCompletions = this._onDidReceiveCompletions.event, this._onDidFontConfigurationChange = this._register(new Ze()), this.onDidFontConfigurationChange = this._onDidFontConfigurationChange.event, this._kindToIconMap = new Map([[xg.File, Q0I], [xg.Folder, Z0I], [xg.Method, K0I], [xg.Alias, z0I], [xg.Argument, Y0I], [xg.Option, X0I], [xg.OptionValue, V0I], [xg.Flag, q0I], [xg.InlineSuggestion, HLb], [xg.InlineSuggestionAlwaysOnTop, HLb]]), this._kindToKindLabelMap = new Map([[xg.File, D(10858, null)], [xg.Folder, D(10859, null)], [xg.Method, D(10860, null)], [xg.Alias, D(10861, null)], [xg.Argument, D(10862, null)], [xg.Option, D(10863, null)], [xg.OptionValue, D(10864, null)], [xg.Flag, D(10865, null)], [xg.InlineSuggestion, D(10866, null)], [xg.InlineSuggestionAlwaysOnTop, D(10867, null)]]), this._inlineCompletion = {
        label: "",
        inputData: "\x1B[C",
        replacementIndex: 0,
        replacementLength: 0,
        provider: "core",
        detail: "Inline suggestion",
        kind: xg.InlineSuggestion,
        kindLabel: "Inline suggestion",
        icon: this._kindToIconMap.get(xg.InlineSuggestion)
      }, this._inlineCompletionItem = new V7c(this._inlineCompletion), this._shouldSyncWhenReady = !1, this.shellType = t, this.shellType) this._shellTypeInit = Promise.resolve();else {
        const l = this._register(new JE()),
          c = this._register(new ZE());
        this._shellTypeInit = new Promise(u => {
          l.cancelAndSet(() => {
            this.shellType && u();
          }, 50), c.cancelAndSet(u, 5e3);
        }).then(() => {
          this._store.delete(l), this._store.delete(c);
        });
      }
      this._register(sn.runAndSubscribe(sn.any(this._capabilities.onDidAddCapabilityType, this._capabilities.onDidRemoveCapabilityType), () => {
        const l = this._capabilities.get(2);
        l ? this._promptInputModel !== l.promptInputModel && (this._promptInputModel = l.promptInputModel, this._promptInputModelSubscriptions.value = bS(this._promptInputModel.onDidChangeInput(c => this._sync(c)), this._promptInputModel.onDidFinishInput(() => {
          this.hideSuggestWidget(!0);
        })), this._shouldSyncWhenReady && (this._sync(this._promptInputModel), this._shouldSyncWhenReady = !1)) : this._promptInputModel = void 0;
      })), this._register(this._terminalConfigurationService.onConfigChanged(() => this._cachedFontInfo = void 0)), this._register(sn.runAndSubscribe(this._configurationService.onDidChangeConfiguration, l => {
        if (!l || l.affectsConfiguration("terminal.integrated.suggest.inlineSuggestion")) {
          const c = this._configurationService.getValue(Olt).inlineSuggestion;
          switch (this._inlineCompletionItem.isInvalid = c === "off", c) {
            case "alwaysOnTopExceptExactMatch":
              {
                this._inlineCompletion.kind = xg.InlineSuggestion;
                break;
              }
            case "alwaysOnTop":
            default:
              {
                this._inlineCompletion.kind = xg.InlineSuggestionAlwaysOnTop;
                break;
              }
          }
          this._model?.forceRefilterAll();
        }
      }));
    }
    activate(t) {
      this._terminal = t, this._register(t.onKey(async e => {
        this._lastUserData = e.key, this._lastUserDataTimestamp = Date.now();
      })), this._register(t.onScroll(() => this.hideSuggestWidget(!0)));
    }
    async _handleCompletionProviders(t, e, n) {
      if (!t?.element || !this._enableWidget || !this._promptInputModel || !ooe(t.element) || (await this._shellTypeInit, !this.shellType)) return;
      let i = !1;
      this._lastUserDataTimestamp < aNt.lastAcceptedCompletionTimestamp && (i = !0), i || (await this._extensionService.activateByEvent("onTerminalCompletionsRequested")), this._currentPromptInputState = {
        value: this._promptInputModel.value,
        prefix: this._promptInputModel.prefix,
        suffix: this._promptInputModel.suffix,
        cursorIndex: this._promptInputModel.cursorIndex,
        ghostTextIndex: this._promptInputModel.ghostTextIndex
      }, this._requestedCompletionsIndex = this._currentPromptInputState.cursorIndex;
      const r = this._configurationService.getValue(Olt).quickSuggestions,
        s = n || r.unknown === "on",
        o = await this._terminalCompletionService.provideCompletions(this._currentPromptInputState.prefix, this._currentPromptInputState.cursorIndex, s, this.shellType, this._capabilities, e, i);
      if (e.isCancellationRequested) return;
      this._onDidReceiveCompletions.fire(), this._cursorIndexDelta = this._promptInputModel.cursorIndex - this._requestedCompletionsIndex, this._leadingLineContent = this._promptInputModel.prefix.substring(0, this._requestedCompletionsIndex + this._cursorIndexDelta);
      const a = o?.flat() || [];
      if (!n && !a.length) {
        this.hideSuggestWidget(!0);
        return;
      }
      const l = this._leadingLineContent.length === 0 ? "" : this._leadingLineContent[0];
      (this._leadingLineContent.includes(" ") || l === "[") && (this._leadingLineContent = this._promptInputModel.prefix);
      let c = this._leadingLineContent;
      if (this._isFilteringDirectories = a.some(p => p.kind === xg.Folder), this._isFilteringDirectories) {
        const p = a.find(g => g.kind === xg.Folder),
          f = typeof p?.label == "string" ? p.label : p?.label.label;
        this._pathSeparator = f?.match(/(?<sep>[\\\/])/)?.groups?.sep ?? yS, c = WLb(c, this._pathSeparator);
      }
      this._refreshInlineCompletion(a);
      for (const p of a) !p.icon && p.kind !== void 0 && (p.icon = this._kindToIconMap.get(p.kind), p.kindLabel = this._kindToKindLabelMap.get(p.kind));
      const u = new BLb(c, this._cursorIndexDelta),
        d = J0I(a);
      d.push(this._inlineCompletionItem);
      const h = new D0I(d, u);
      e.isCancellationRequested || this._showCompletions(h, n);
    }
    setContainerWithOverflow(t) {
      this._container = t;
    }
    setScreen(t) {
      this._screen = t;
    }
    toggleExplainMode() {
      this._suggestWidget?.toggleExplainMode();
    }
    toggleSuggestionFocus() {
      this._suggestWidget?.toggleDetailsFocus();
    }
    toggleSuggestionDetails() {
      this._suggestWidget?.toggleDetails();
    }
    resetWidgetSize() {
      this._suggestWidget?.resetWidgetSize();
    }
    async requestCompletions(t) {
      if (!this._promptInputModel) {
        this._shouldSyncWhenReady = !0;
        return;
      }
      if (this.isPasting) return;
      this._cancellationTokenSource && (this._cancellationTokenSource.cancel(), this._cancellationTokenSource.dispose()), this._cancellationTokenSource = new Al();
      const e = this._cancellationTokenSource.token;
      await this._handleCompletionProviders(this._terminal, e, t);
    }
    _addPropertiesToInlineCompletionItem(t) {
      const e = (typeof this._inlineCompletionItem.completion.label == "string" ? this._inlineCompletionItem.completion.label : this._inlineCompletionItem.completion.label.label).trim(),
        n = t.findIndex(i => typeof i.label == "string" ? i.label === e : i.label.label === e);
      if (n !== -1) {
        const i = t.splice(n, 1)[0];
        this._inlineCompletionItem.completion.label = i.label, this._inlineCompletionItem.completion.detail = i.detail, this._inlineCompletionItem.completion.documentation = i.documentation;
      } else this._inlineCompletionItem.completion && (this._inlineCompletionItem.completion.detail = void 0, this._inlineCompletionItem.completion.documentation = void 0);
    }
    _requestTriggerCharQuickSuggestCompletions() {
      return !this._wasLastInputVerticalArrowKey() && (!this._wasLastInputIncludedEscape() || this._terminalSuggestWidgetVisibleContextKey.get()) ? (this.requestCompletions(), !0) : !1;
    }
    _wasLastInputRightArrowKey() {
      return !!this._lastUserData?.match(/^\x1b[\[O]?C$/);
    }
    _wasLastInputVerticalArrowKey() {
      return !!this._lastUserData?.match(/^\x1b[\[O]?[A-B]$/);
    }
    _wasLastInputIncludedEscape() {
      return !!this._lastUserData?.includes("\x1B");
    }
    _wasLastInputArrowKey() {
      return !!this._lastUserData?.match(/^\x1b[\[O]?[A-D]$/);
    }
    _sync(t) {
      const e = this._configurationService.getValue(Olt);
      {
        let s = !1;
        if (!this._mostRecentPromptInputState || t.cursorIndex > this._mostRecentPromptInputState.cursorIndex) {
          if (!this._terminalSuggestWidgetVisibleContextKey.get()) {
            const o = t.prefix.trim().match(/\s/);
            (!o && e.quickSuggestions.commands !== "off" || o && e.quickSuggestions.arguments !== "off") && t.prefix.match(/[^\s]$/) && (s = this._requestTriggerCharQuickSuggestCompletions());
          }
          if (e.suggestOnTriggerCharacters && !s) {
            const o = t.prefix;
            if ((o?.match(/\s[\-]$/) || this._isFilteringDirectories && o?.match(/[\\\/]$/)) && (s = this._requestTriggerCharQuickSuggestCompletions()), !s) {
              for (const a of this._terminalCompletionService.providers) if (a.triggerCharacters) {
                for (const l of a.triggerCharacters) if (o?.endsWith(l)) {
                  s = this._requestTriggerCharQuickSuggestCompletions();
                  break;
                }
              }
            }
          }
        }
        if (this._mostRecentPromptInputState && t.cursorIndex < this._mostRecentPromptInputState.cursorIndex && t.cursorIndex > 0 && this._terminalSuggestWidgetVisibleContextKey.get() && e.suggestOnTriggerCharacters && !s && this._mostRecentPromptInputState.cursorIndex > 0) {
          const o = this._mostRecentPromptInputState.value[this._mostRecentPromptInputState.cursorIndex - 1];
          this._isFilteringDirectories && o.match(/[\\\/]$/) && (s = this._requestTriggerCharQuickSuggestCompletions());
        }
      }
      if (this._wasLastInputRightArrowKey() && this._mostRecentPromptInputState?.ghostTextIndex !== -1 && t.ghostTextIndex === -1 && this._mostRecentPromptInputState?.value === t.value && this.hideSuggestWidget(!1), this._mostRecentPromptInputState = t, !this._promptInputModel || !this._terminal || !this._suggestWidget || this._leadingLineContent === void 0) return;
      const n = this._currentPromptInputState;
      if (this._currentPromptInputState = t, this._currentPromptInputState.cursorIndex > 1 && this._currentPromptInputState.value.at(this._currentPromptInputState.cursorIndex - 1) === " " && !this._wasLastInputArrowKey()) {
        this.hideSuggestWidget(!1);
        return;
      }
      if (this._currentPromptInputState && this._currentPromptInputState.cursorIndex < this._leadingLineContent.length && (this._currentPromptInputState.cursorIndex <= 0 || n?.value[this._currentPromptInputState.cursorIndex]?.match(/[\\\/\s]/))) {
        this.hideSuggestWidget(!1);
        return;
      }
      if (this._terminalSuggestWidgetVisibleContextKey.get()) {
        this._cursorIndexDelta = this._currentPromptInputState.cursorIndex - this._requestedCompletionsIndex;
        let s = this._currentPromptInputState.value.substring(0, this._requestedCompletionsIndex + this._cursorIndexDelta);
        this._isFilteringDirectories && (s = WLb(s, this._pathSeparator));
        const o = new BLb(s, this._cursorIndexDelta);
        this._suggestWidget.setLineContext(o);
      }
      if (this._refreshInlineCompletion(this._model?.items.map(s => s.completion) || []), !this._suggestWidget.hasCompletions()) {
        this.hideSuggestWidget(!1);
        return;
      }
      const i = this._getTerminalDimensions();
      if (!i.width || !i.height) return;
      const r = this._screen.getBoundingClientRect();
      this._suggestWidget.showSuggestions(0, !1, !0, {
        left: r.left + this._terminal.buffer.active.cursorX * i.width,
        top: r.top + this._terminal.buffer.active.cursorY * i.height,
        height: i.height
      });
    }
    _refreshInlineCompletion(t) {
      const e = this._inlineCompletionItem.isInvalid;
      if (!this._currentPromptInputState || this._currentPromptInputState.ghostTextIndex === -1) this._inlineCompletionItem.isInvalid = !0;else {
        this._inlineCompletionItem.isInvalid = !1;
        const n = this._currentPromptInputState.value.lastIndexOf(" ", this._currentPromptInputState.ghostTextIndex - 1),
          i = n === -1 ? 0 : n + 1,
          r = this._currentPromptInputState.value.substring(i);
        this._inlineCompletion.label = r, this._inlineCompletion.replacementIndex = i, this._inlineCompletion.replacementLength = this._currentPromptInputState.cursorIndex - i - this._cursorIndexDelta, this._addPropertiesToInlineCompletionItem(t);
        const s = new V7c(this._inlineCompletion);
        this._inlineCompletionItem.idx = s.idx, this._inlineCompletionItem.score = s.score, this._inlineCompletionItem.labelLow = s.labelLow, this._inlineCompletionItem.textLabel = s.textLabel, this._inlineCompletionItem.fileExtLow = s.fileExtLow, this._inlineCompletionItem.labelLowExcludeFileExt = s.labelLowExcludeFileExt, this._inlineCompletionItem.labelLowNormalizedPath = s.labelLowNormalizedPath, this._inlineCompletionItem.underscorePenalty = s.underscorePenalty, this._inlineCompletionItem.word = s.word, this._model?.forceRefilterAll();
      }
      this._inlineCompletionItem.isInvalid !== e && this._model?.forceRefilterAll();
    }
    _getTerminalDimensions() {
      const t = this._terminal._core._renderService.dimensions.css.cell;
      return {
        width: t.width,
        height: t.height
      };
    }
    _getFontInfo() {
      if (this._cachedFontInfo) return this._cachedFontInfo;
      const t = this._terminal._core,
        e = this._terminalConfigurationService.getFont(al(), t);
      let n = e.lineHeight;
      const i = e.fontSize,
        r = e.fontFamily,
        s = e.letterSpacing,
        o = this._configurationService.getValue("editor.fontWeight");
      n <= 1 ? n = vQo * i : n < e8t && (n = n * i), n = Math.round(n), n < e8t && (n = e8t);
      const a = {
        fontSize: i,
        lineHeight: n,
        fontWeight: o.toString(),
        letterSpacing: s,
        fontFamily: r
      };
      return this._cachedFontInfo = a, a;
    }
    _getAdvancedExplainModeDetails() {
      return `promptInputModel: ${this._promptInputModel?.getCombinedString()}`;
    }
    _showCompletions(t, e) {
      if (!this._terminal?.element || !this._container) return;
      const n = this._ensureSuggestWidget(this._terminal);
      if (n.setCompletionModel(t), !this._promptInputModel || !e && t.items.length === 0) return;
      this._model = t;
      const i = this._getTerminalDimensions();
      if (!i.width || !i.height) return;
      const r = this._screen.getBoundingClientRect();
      n.showSuggestions(0, !1, !e, {
        left: r.left + this._terminal.buffer.active.cursorX * i.width,
        top: r.top + this._terminal.buffer.active.cursorY * i.height,
        height: i.height
      });
    }
    _ensureSuggestWidget(t) {
      return this._suggestWidget || (this._suggestWidget = this._register(this._instantiationService.createInstance(oNt, this._container, this._instantiationService.createInstance(wZc), {
        statusBarMenuId: Nt.MenubarTerminalSuggestStatusMenu,
        showStatusBarSettingId: "terminal.integrated.suggest.showStatusBar"
      }, this._getFontInfo.bind(this), this._onDidFontConfigurationChange.event.bind(this), this._getAdvancedExplainModeDetails.bind(this))), this._suggestWidget.list.style(Y1t({
        listInactiveFocusBackground: VUa,
        listInactiveFocusOutline: xk
      })), this._register(this._suggestWidget.onDidSelect(async n => this.acceptSelectedSuggestion(n))), this._register(this._suggestWidget.onDidHide(() => this._terminalSuggestWidgetVisibleContextKey.reset())), this._register(this._suggestWidget.onDidShow(() => this._terminalSuggestWidgetVisibleContextKey.set(!0))), this._register(this._suggestWidget.onDidFocus(() => this._terminal?.focus())), this._register(this._configurationService.onDidChangeConfiguration(n => {
        (n.affectsConfiguration("terminal.integrated.fontFamily") || n.affectsConfiguration("terminal.integrated.fontSize") || n.affectsConfiguration("terminal.integrated.lineHeight") || n.affectsConfiguration("terminal.integrated.fontFamily") || n.affectsConfiguration("editor.fontSize") || n.affectsConfiguration("editor.fontFamily")) && this._onDidFontConfigurationChange.fire();
      })), this._terminal?.element?.querySelector(".xterm-helper-textarea") && this._register(si(bE(), "click", n => {
        const i = n.target;
        this._terminal?.element?.contains(i) && this._suggestWidget?.hide();
      })), this._register(this._suggestWidget.onDidBlurDetails(n => {
        const i = n.relatedTarget;
        this._terminal?.element?.contains(i) || this._suggestWidget?.hide();
      })), this._terminalSuggestWidgetVisibleContextKey.set(!1)), this._suggestWidget;
    }
    selectPreviousSuggestion() {
      this._suggestWidget?.selectPrevious();
    }
    selectPreviousPageSuggestion() {
      this._suggestWidget?.selectPreviousPage();
    }
    selectNextSuggestion() {
      this._suggestWidget?.selectNext();
    }
    selectNextPageSuggestion() {
      this._suggestWidget?.selectNextPage();
    }
    acceptSelectedSuggestion(t, e) {
      t || (t = this._suggestWidget?.getFocusedItem());
      const n = this._mostRecentPromptInputState;
      if (!t || !n || this._leadingLineContent === void 0 || !this._model) return;
      aNt.lastAcceptedCompletionTimestamp = Date.now(), this._suggestWidget?.hide();
      const i = this._currentPromptInputState ?? n,
        r = i.value.substring(t.item.completion.replacementIndex, i.cursorIndex);
      let s = "";
      if ((i.ghostTextIndex === -1 || i.ghostTextIndex > i.cursorIndex) && i.value.length > i.cursorIndex + 1 && i.value.at(i.cursorIndex) !== " ") {
        const l = i.value.substring(i.cursorIndex, i.ghostTextIndex === -1 ? void 0 : i.ghostTextIndex).indexOf(" ");
        s = i.value.substring(i.cursorIndex, l === -1 ? void 0 : i.cursorIndex + l);
      }
      const o = t.item.completion;
      let a = o.inputData;
      if (a === void 0) {
        let l = typeof o.label == "string" ? o.label : o.label.label;
        (o.kind === xg.Folder || o.isFileOverride) && l.includes(" ") && (l = l.replaceAll(" ", "\\ "));
        let c = !1;
        if (e) switch (this._configurationService.getValue(Olt).runOnEnter) {
          case "always":
            {
              c = !0;
              break;
            }
          case "exactMatch":
            {
              c = r.toLowerCase() === l.toLowerCase();
              break;
            }
          case "exactMatchIgnoreExtension":
            {
              c = r.toLowerCase() === l.toLowerCase(), o.isFileOverride && (c ||= r.toLowerCase() === l.toLowerCase().replace(/\.[^\.]+$/, ""));
              break;
            }
        }
        const u = xke(r, l),
          d = r.substring(r.length - 1 - u, r.length - 1),
          h = l.substring(u);
        i.suffix.length > 0 && i.prefix.endsWith(d) && i.suffix.startsWith(h) ? a = "\x1BOC".repeat(l.length - u) : a = ["\x7F".repeat(r.length - u), "\x1B[3~".repeat(s.length), h, c ? "\r" : ""].join("");
      }
      o.kind === xg.Folder && (aNt.lastAcceptedCompletionTimestamp = 0), this._onAcceptedCompletion.fire(a), this.hideSuggestWidget(!0);
    }
    hideSuggestWidget(t) {
      t && (this._cancellationTokenSource?.cancel(), this._cancellationTokenSource = void 0), this._currentPromptInputState = void 0, this._leadingLineContent = void 0, this._suggestWidget?.hide();
    }
  };
aNt.lastAcceptedCompletionTimestamp = 0, aNt = Ae([F(3, OVs), F(4, fi), F(5, _n), F(6, nd), F(7, IJ)], aNt);
var wZc = class {
  constructor(t) {
    this._storageService = t, this._key = "terminal.integrated.suggestSize";
  }
  restore() {
    const t = this._storageService.get(this._key, 0) ?? "";
    try {
      const e = JSON.parse(t);
      if (ed.is(e)) return ed.lift(e);
    } catch {}
  }
  store(t) {
    this._storageService.store(this._key, JSON.stringify(t), 0, 1);
  }
  reset() {
    this._storageService.remove(this._key, 0);
  }
};
wZc = Ae([F(0, yi)], wZc);
function J0I(t) {
  const e = [];
  for (let n = 0; n < t.length; n++) t[n].label && e.push(new V7c(t[n]));
  return e;
}
function WLb(t, e) {
  return e === "/" ? t.replaceAll("\\", "/") : t.replaceAll("/", "\\");
}
E(), Ve(), qt(), qn(), Gl(), vs(), Qfs(), ur(), Xn();
var m$n = class extends at {
  constructor(t, e) {
    super(), this._configurationService = e, this.id = m$n.ID, this.isBuiltin = !0, this.shellTypes = ["pwsh"], this._lastUserDataTimestamp = 0, this._enableWidget = !0, this.isPasting = !1, this._completionsDeferred = null, this._onDidReceiveCompletions = this._register(new Ze()), this.onDidReceiveCompletions = this._onDidReceiveCompletions.event, this._onDidRequestSendText = this._register(new Ze()), this.onDidRequestSendText = this._onDidRequestSendText.event, this._register(sn.runAndSubscribe(sn.any(t.onDidAddCapabilityType, t.onDidRemoveCapabilityType), () => {
      const n = t.get(2);
      n ? this._promptInputModel !== n.promptInputModel && (this._promptInputModel = n.promptInputModel) : this._promptInputModel = void 0;
    }));
  }
  activate(t) {
    this._terminal = t, this._register(t.onData(() => {
      this._lastUserDataTimestamp = Date.now();
    })), this._configurationService.getValue(Olt).enabled && this._register(t.parser.registerOscHandler(633, i => this._handleVSCodeSequence(i)));
  }
  _handleVSCodeSequence(t) {
    if (!this._terminal) return !1;
    const [e, ...n] = t.split(";");
    switch (e) {
      case "Completions":
        return this._handleCompletionsSequence(this._terminal, t, e, n), !0;
    }
    return !1;
  }
  _handleCompletionsSequence(t, e, n, i) {
    if (this._onDidReceiveCompletions.fire(), !t.element || !this._enableWidget || !this._promptInputModel) {
      this._resolveCompletions(void 0);
      return;
    }
    if (!ooe(t.element)) {
      this._resolveCompletions(void 0);
      return;
    }
    if (i.length === 0) {
      this._resolveCompletions(void 0);
      return;
    }
    let r = 0,
      s = this._promptInputModel.cursorIndex;
    r = parseInt(i[0]), s = parseInt(i[1]);
    const o = e.slice(n.length + i[0].length + i[1].length + i[2].length + 4),
      a = i.length === 0 || o.length === 0 ? void 0 : JSON.parse(o),
      l = ewI(a, r, s);
    this._mostRecentCompletion?.kind === xg.Folder && l.every(c => c.kind === xg.Folder) && l.push(this._mostRecentCompletion), this._mostRecentCompletion = void 0, this._resolveCompletions(l);
  }
  _resolveCompletions(t) {
    this._completionsDeferred && (this._completionsDeferred.complete(t), this._completionsDeferred = null);
  }
  _getCompletionsPromise() {
    return this._completionsDeferred = new df(), this._completionsDeferred.p;
  }
  provideCompletions(t, e, n, i) {
    return t.substring(0, e).trim().indexOf(" ") === -1 || (this._lastUserDataTimestamp > aNt.lastAcceptedCompletionTimestamp && this._onDidRequestSendText.fire("\x1B[24~e"), i.isCancellationRequested) ? Promise.resolve(void 0) : new Promise(r => {
      const s = this._getCompletionsPromise();
      this._register(i.onCancellationRequested(() => {
        this._resolveCompletions(void 0);
      })), s.then(o => {
        i.isCancellationRequested ? r(void 0) : r(o);
      });
    });
  }
};
m$n.ID = "pwsh-shell-integration", m$n = Ae([F(1, fi)], m$n);
function ewI(t, e, n) {
  if (!t) return [];
  let i;
  if (!Array.isArray(t)) i = [t];else {
    if (t.length === 0) return [];
    typeof t[0] == "string" ? i = [t].map(r => ({
      CompletionText: r[0],
      ResultType: r[1],
      ToolTip: r[2],
      CustomIcon: r[3]
    })) : Array.isArray(t[0]) ? i = t.map(r => ({
      CompletionText: r[0],
      ResultType: r[1],
      ToolTip: r[2],
      CustomIcon: r[3]
    })) : i = t;
  }
  return i.map(r => twI(r, e, n));
}
function twI(t, e, n) {
  let i = t.CompletionText;
  if (t.ResultType === 4 && !i.match(/^[\-+]$/) && !i.match(/^\.\.?$/) && !i.match(/[\\\/]$/)) {
    const a = i.match(/(?<sep>[\\\/])/)?.groups?.sep ?? yS;
    i = i + a;
  }
  const r = t.ToolTip ?? i,
    s = nwI(t.ResultType, t.CustomIcon);
  return t.ResultType === 2 && t.CompletionText.match(/\.[a-z0-9]{2,4}$/i) && (t.ResultType = 3), {
    label: i,
    provider: m$n.ID,
    icon: s,
    detail: r,
    kind: rwI[t.ResultType],
    isKeyword: t.ResultType === 12,
    replacementIndex: e,
    replacementLength: n
  };
}
function nwI(t, e) {
  if (e) {
    const n = e in yt ? yt[e] : yt.symbolText;
    if (n) return n;
  }
  return iwI[t] ?? yt.symbolText;
}
var iwI = {
    0: yt.symbolText,
    1: yt.history,
    2: yt.symbolMethod,
    3: yt.symbolFile,
    4: yt.folder,
    5: yt.symbolProperty,
    6: yt.symbolMethod,
    7: yt.symbolVariable,
    8: yt.symbolValue,
    9: yt.symbolVariable,
    10: yt.symbolNamespace,
    11: yt.symbolInterface,
    12: yt.symbolKeyword,
    13: yt.symbolKeyword
  },
  rwI = {
    0: void 0,
    1: void 0,
    2: xg.Method,
    3: xg.File,
    4: xg.Folder,
    5: xg.Argument,
    6: xg.Method,
    7: xg.Argument,
    8: void 0,
    9: void 0,
    10: void 0,
    11: void 0,
    12: void 0,
    13: void 0
  };
Cy(), hf(), ss(), jM(), Cn(OVs, K7c, 1);
var mQ = class extends Pt {
  constructor(t, e, n, i, r) {
    super(), this._ctx = t, this._contextKeyService = e, this._configurationService = n, this._instantiationService = i, this._terminalCompletionService = r, this._addon = new ei(), this._pwshAddon = new ei(), this.add(On(() => {
      this._addon?.dispose(), this._pwshAddon?.dispose();
    })), this._terminalSuggestWidgetVisibleContextKey = is.suggestWidgetVisible.bindTo(this._contextKeyService), this.add(this._configurationService.onDidChangeConfiguration(s => {
      if (s.affectsConfiguration("terminal.integrated.suggest.enabled")) {
        const o = this._configurationService.getValue(Olt).enabled;
        o || (this._addon.clear(), this._pwshAddon.clear());
        const a = this._ctx.instance.xterm?.raw;
        a && o && this._loadAddons(a);
      }
    }));
  }
  static get(t) {
    return t.getContribution(mQ.ID);
  }
  get addon() {
    return this._addon.value;
  }
  get pwshAddon() {
    return this._pwshAddon.value;
  }
  xtermOpen(t) {
    this._configurationService.getValue(Olt).enabled && (this._loadAddons(t.raw), this.add(sn.runAndSubscribe(this._ctx.instance.onDidChangeShellType, async () => {
      this._refreshAddons();
    })));
  }
  async _loadPwshCompletionAddon(t) {
    if (this._ctx.instance.shellType !== "pwsh" || this._ctx.instance.shellLaunchConfig.executable?.endsWith("WindowsPowerShell\\v1.0\\powershell.exe")) {
      this._pwshAddon.clear();
      return;
    }
    await this._ctx.instance.processReady;
    const e = this._ctx.processManager.processTraits;
    if (e?.windowsPty && (e.windowsPty.backend !== "conpty" || e?.windowsPty.buildNumber <= 19045)) return;
    const n = this._pwshAddon.value = this._instantiationService.createInstance(m$n, this._ctx.instance.capabilities);
    if (t.loadAddon(n), this.add(n), this.add(n.onDidRequestSendText(i => {
      this._ctx.instance.sendText(i, !1);
    })), this.add(this._terminalCompletionService.registerTerminalCompletionProvider("builtinPwsh", n.id, n)), !La) {
      let i;
      if (n && this.add(n.onDidRequestSendText(() => {
        i = new Aei(2e3), this._ctx.instance.pauseInputEvents(i);
      })), this._pwshAddon.value) this.add(this._pwshAddon.value.onDidReceiveCompletions(() => {
        i?.open(), i = void 0;
      }));else throw Error("no addon");
    }
  }
  _loadAddons(t) {
    if (this._addon.value) return;
    const e = this._addon.value = this._instantiationService.createInstance(aNt, this._ctx.instance.shellType, this._ctx.instance.capabilities, this._terminalSuggestWidgetVisibleContextKey);
    t.loadAddon(e), this._loadPwshCompletionAddon(t), this._ctx.instance.target === Jb.Editor ? e.setContainerWithOverflow(t.element) : e.setContainerWithOverflow(Bvn(t.element, "panel")), e.setScreen(t.element.querySelector(".xterm-screen")), this.add(si(this._ctx.instance.domElement, Mr.FOCUS_OUT, i => {
      i.relatedTarget?.classList.contains(R0I) || e.hideSuggestWidget(!0);
    })), this.add(e.onAcceptedCompletion(async i => {
      this._ctx.instance.focus(), this._ctx.instance.sendText(i, !1);
    }));
    const n = MQe.get(this._ctx.instance);
    if (this.add(n.onWillPaste(() => e.isPasting = !0)), this.add(n.onDidPaste(() => {
      setTimeout(() => e.isPasting = !1, 100);
    })), !La) {
      let i;
      this.add(e.onDidReceiveCompletions(() => {
        i?.open(), i = void 0;
      }));
    }
  }
  _refreshAddons() {
    const t = this._addon.value;
    t && (t.shellType = this._ctx.instance.shellType, this._ctx.instance.xterm?.raw && this._loadPwshCompletionAddon(this._ctx.instance.xterm.raw));
  }
};