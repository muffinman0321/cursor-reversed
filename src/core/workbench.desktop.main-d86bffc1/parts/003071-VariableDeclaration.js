var jIk = Nt("terminalSymbolIcon.flagForeground", xMp, k(10868, null)),
  VIk = Nt("terminalSymbolIcon.aliasForeground", AMp, k(10869, null)),
  qIk = Nt("terminalSymbolIcon.optionValueForeground", Y1b, k(10870, null)),
  zIk = Nt("terminalSymbolIcon.methodForeground", AMp, k(10871, null)),
  KIk = Nt("terminalSymbolIcon.argumentForeground", Q1b, k(10872, null)),
  YIk = Nt("terminalSymbolIcon.optionForeground", xMp, k(10873, null)),
  XIk = Nt("terminalSymbolIcon.inlineSuggestionForeground", null, k(10874, null)),
  ZIk = Nt("terminalSymbolIcon.fileForeground", X1b, k(10875, null)),
  QIk = Nt("terminalSymbolIcon.folderForeground", Z1b, k(10876, null)),
  JIk = Fi("terminal-symbol-flag", Oe.flag, k(10877, null), jIk),
  exk = Fi("terminal-symbol-alias", Oe.symbolMethod, k(10878, null), VIk),
  txk = Fi("terminal-symbol-option-value", Oe.symbolEnumMember, k(10879, null), qIk),
  nxk = Fi("terminal-symbol-method", Oe.symbolMethod, k(10880, null), zIk),
  ixk = Fi("terminal-symbol-argument", Oe.symbolVariable, k(10881, null), KIk),
  rxk = Fi("terminal-symbol-option", Oe.symbolEnum, k(10882, null), YIk),
  y3m = Fi("terminal-symbol-inline-suggestion", Oe.star, k(10883, null), XIk),
  sxk = Fi("terminal-symbol-file", Oe.symbolFile, k(10884, null), ZIk),
  oxk = Fi("terminal-symbol-folder", Oe.symbolFolder, k(10885, null), QIk),
  nlt = class extends Ee {
    constructor(e, t, n, i, r, s, o, a) {
      if (super(), this._capabilities = t, this._terminalSuggestWidgetVisibleContextKey = n, this._terminalCompletionService = i, this._configurationService = r, this._instantiationService = s, this._extensionService = o, this._terminalConfigurationService = a, this._promptInputModelSubscriptions = this._register(new on()), this._enableWidget = !0, this._pathSeparator = hS, this._isFilteringDirectories = !1, this._cursorIndexDelta = 0, this._requestedCompletionsIndex = 0, this._lastUserDataTimestamp = 0, this.isPasting = !1, this._onBell = this._register(new be()), this.onBell = this._onBell.event, this._onAcceptedCompletion = this._register(new be()), this.onAcceptedCompletion = this._onAcceptedCompletion.event, this._onDidReceiveCompletions = this._register(new be()), this.onDidReceiveCompletions = this._onDidReceiveCompletions.event, this._onDidFontConfigurationChange = this._register(new be()), this.onDidFontConfigurationChange = this._onDidFontConfigurationChange.event, this._kindToIconMap = new Map([[_m.File, sxk], [_m.Folder, oxk], [_m.Method, nxk], [_m.Alias, exk], [_m.Argument, ixk], [_m.Option, rxk], [_m.OptionValue, txk], [_m.Flag, JIk], [_m.InlineSuggestion, y3m], [_m.InlineSuggestionAlwaysOnTop, y3m]]), this._kindToKindLabelMap = new Map([[_m.File, k(10858, null)], [_m.Folder, k(10859, null)], [_m.Method, k(10860, null)], [_m.Alias, k(10861, null)], [_m.Argument, k(10862, null)], [_m.Option, k(10863, null)], [_m.OptionValue, k(10864, null)], [_m.Flag, k(10865, null)], [_m.InlineSuggestion, k(10866, null)], [_m.InlineSuggestionAlwaysOnTop, k(10867, null)]]), this._inlineCompletion = {
        label: "",
        inputData: "\x1B[C",
        replacementIndex: 0,
        replacementLength: 0,
        provider: "core",
        detail: "Inline suggestion",
        kind: _m.InlineSuggestion,
        kindLabel: "Inline suggestion",
        icon: this._kindToIconMap.get(_m.InlineSuggestion)
      }, this._inlineCompletionItem = new xQo(this._inlineCompletion), this._shouldSyncWhenReady = !1, this.shellType = e, this.shellType) this._shellTypeInit = Promise.resolve();else {
        const c = this._register(new CI()),
          l = this._register(new IE());
        this._shellTypeInit = new Promise(u => {
          c.cancelAndSet(() => {
            this.shellType && u();
          }, 50), l.cancelAndSet(u, 5e3);
        }).then(() => {
          this._store.delete(c), this._store.delete(l);
        });
      }
      this._register(It.runAndSubscribe(It.any(this._capabilities.onDidAddCapabilityType, this._capabilities.onDidRemoveCapabilityType), () => {
        const c = this._capabilities.get(2);
        c ? this._promptInputModel !== c.promptInputModel && (this._promptInputModel = c.promptInputModel, this._promptInputModelSubscriptions.value = T_(this._promptInputModel.onDidChangeInput(l => this._sync(l)), this._promptInputModel.onDidFinishInput(() => {
          this.hideSuggestWidget(!0);
        })), this._shouldSyncWhenReady && (this._sync(this._promptInputModel), this._shouldSyncWhenReady = !1)) : this._promptInputModel = void 0;
      })), this._register(this._terminalConfigurationService.onConfigChanged(() => this._cachedFontInfo = void 0)), this._register(It.runAndSubscribe(this._configurationService.onDidChangeConfiguration, c => {
        if (!c || c.affectsConfiguration("terminal.integrated.suggest.inlineSuggestion")) {
          const l = this._configurationService.getValue(P$e).inlineSuggestion;
          switch (this._inlineCompletionItem.isInvalid = l === "off", l) {
            case "alwaysOnTopExceptExactMatch":
              {
                this._inlineCompletion.kind = _m.InlineSuggestion;
                break;
              }
            case "alwaysOnTop":
            default:
              {
                this._inlineCompletion.kind = _m.InlineSuggestionAlwaysOnTop;
                break;
              }
          }
          this._model?.forceRefilterAll();
        }
      }));
    }
    activate(e) {
      this._terminal = e, this._register(e.onKey(async t => {
        this._lastUserData = t.key, this._lastUserDataTimestamp = Date.now();
      })), this._register(e.onScroll(() => this.hideSuggestWidget(!0)));
    }
    async _handleCompletionProviders(e, t, n) {
      if (!e?.element || !this._enableWidget || !this._promptInputModel || !SM(e.element) || (await this._shellTypeInit, !this.shellType)) return;
      let i = !1;
      this._lastUserDataTimestamp < nlt.lastAcceptedCompletionTimestamp && (i = !0), i || (await this._extensionService.activateByEvent("onTerminalCompletionsRequested")), this._currentPromptInputState = {
        value: this._promptInputModel.value,
        prefix: this._promptInputModel.prefix,
        suffix: this._promptInputModel.suffix,
        cursorIndex: this._promptInputModel.cursorIndex,
        ghostTextIndex: this._promptInputModel.ghostTextIndex
      }, this._requestedCompletionsIndex = this._currentPromptInputState.cursorIndex;
      const r = this._configurationService.getValue(P$e).quickSuggestions,
        s = n || r.unknown === "on",
        o = await this._terminalCompletionService.provideCompletions(this._currentPromptInputState.prefix, this._currentPromptInputState.cursorIndex, s, this.shellType, this._capabilities, t, i);
      if (t.isCancellationRequested) return;
      this._onDidReceiveCompletions.fire(), this._cursorIndexDelta = this._promptInputModel.cursorIndex - this._requestedCompletionsIndex, this._leadingLineContent = this._promptInputModel.prefix.substring(0, this._requestedCompletionsIndex + this._cursorIndexDelta);
      const a = o?.flat() || [];
      if (!n && !a.length) {
        this.hideSuggestWidget(!0);
        return;
      }
      const c = this._leadingLineContent.length === 0 ? "" : this._leadingLineContent[0];
      (this._leadingLineContent.includes(" ") || c === "[") && (this._leadingLineContent = this._promptInputModel.prefix);
      let l = this._leadingLineContent;
      if (this._isFilteringDirectories = a.some(g => g.kind === _m.Folder), this._isFilteringDirectories) {
        const g = a.find(v => v.kind === _m.Folder),
          f = typeof g?.label == "string" ? g.label : g?.label.label;
        this._pathSeparator = f?.match(/(?<sep>[\\\/])/)?.groups?.sep ?? hS, l = S3m(l, this._pathSeparator);
      }
      this._refreshInlineCompletion(a);
      for (const g of a) !g.icon && g.kind !== void 0 && (g.icon = this._kindToIconMap.get(g.kind), g.kindLabel = this._kindToKindLabelMap.get(g.kind));
      const u = new f3m(l, this._cursorIndexDelta),
        h = axk(a);
      h.push(this._inlineCompletionItem);
      const p = new HIk(h, u);
      t.isCancellationRequested || this._showCompletions(p, n);
    }
    setContainerWithOverflow(e) {
      this._container = e;
    }
    setScreen(e) {
      this._screen = e;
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
    async requestCompletions(e) {
      if (!this._promptInputModel) {
        this._shouldSyncWhenReady = !0;
        return;
      }
      if (this.isPasting) return;
      this._cancellationTokenSource && (this._cancellationTokenSource.cancel(), this._cancellationTokenSource.dispose()), this._cancellationTokenSource = new So();
      const t = this._cancellationTokenSource.token;
      await this._handleCompletionProviders(this._terminal, t, e);
    }
    _addPropertiesToInlineCompletionItem(e) {
      const t = (typeof this._inlineCompletionItem.completion.label == "string" ? this._inlineCompletionItem.completion.label : this._inlineCompletionItem.completion.label.label).trim(),
        n = e.findIndex(i => typeof i.label == "string" ? i.label === t : i.label.label === t);
      if (n !== -1) {
        const i = e.splice(n, 1)[0];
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
    _sync(e) {
      const t = this._configurationService.getValue(P$e);
      {
        let s = !1;
        if (!this._mostRecentPromptInputState || e.cursorIndex > this._mostRecentPromptInputState.cursorIndex) {
          if (!this._terminalSuggestWidgetVisibleContextKey.get()) {
            const o = e.prefix.trim().match(/\s/);
            (!o && t.quickSuggestions.commands !== "off" || o && t.quickSuggestions.arguments !== "off") && e.prefix.match(/[^\s]$/) && (s = this._requestTriggerCharQuickSuggestCompletions());
          }
          if (t.suggestOnTriggerCharacters && !s) {
            const o = e.prefix;
            if ((o?.match(/\s[\-]$/) || this._isFilteringDirectories && o?.match(/[\\\/]$/)) && (s = this._requestTriggerCharQuickSuggestCompletions()), !s) {
              for (const a of this._terminalCompletionService.providers) if (a.triggerCharacters) {
                for (const c of a.triggerCharacters) if (o?.endsWith(c)) {
                  s = this._requestTriggerCharQuickSuggestCompletions();
                  break;
                }
              }
            }
          }
        }
        if (this._mostRecentPromptInputState && e.cursorIndex < this._mostRecentPromptInputState.cursorIndex && e.cursorIndex > 0 && this._terminalSuggestWidgetVisibleContextKey.get() && t.suggestOnTriggerCharacters && !s && this._mostRecentPromptInputState.cursorIndex > 0) {
          const o = this._mostRecentPromptInputState.value[this._mostRecentPromptInputState.cursorIndex - 1];
          this._isFilteringDirectories && o.match(/[\\\/]$/) && (s = this._requestTriggerCharQuickSuggestCompletions());
        }
      }
      if (this._wasLastInputRightArrowKey() && this._mostRecentPromptInputState?.ghostTextIndex !== -1 && e.ghostTextIndex === -1 && this._mostRecentPromptInputState?.value === e.value && this.hideSuggestWidget(!1), this._mostRecentPromptInputState = e, !this._promptInputModel || !this._terminal || !this._suggestWidget || this._leadingLineContent === void 0) return;
      const n = this._currentPromptInputState;
      if (this._currentPromptInputState = e, this._currentPromptInputState.cursorIndex > 1 && this._currentPromptInputState.value.at(this._currentPromptInputState.cursorIndex - 1) === " " && !this._wasLastInputArrowKey()) {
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
        this._isFilteringDirectories && (s = S3m(s, this._pathSeparator));
        const o = new f3m(s, this._cursorIndexDelta);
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
    _refreshInlineCompletion(e) {
      const t = this._inlineCompletionItem.isInvalid;
      if (!this._currentPromptInputState || this._currentPromptInputState.ghostTextIndex === -1) this._inlineCompletionItem.isInvalid = !0;else {
        this._inlineCompletionItem.isInvalid = !1;
        const n = this._currentPromptInputState.value.lastIndexOf(" ", this._currentPromptInputState.ghostTextIndex - 1),
          i = n === -1 ? 0 : n + 1,
          r = this._currentPromptInputState.value.substring(i);
        this._inlineCompletion.label = r, this._inlineCompletion.replacementIndex = i, this._inlineCompletion.replacementLength = this._currentPromptInputState.cursorIndex - i - this._cursorIndexDelta, this._addPropertiesToInlineCompletionItem(e);
        const s = new xQo(this._inlineCompletion);
        this._inlineCompletionItem.idx = s.idx, this._inlineCompletionItem.score = s.score, this._inlineCompletionItem.labelLow = s.labelLow, this._inlineCompletionItem.textLabel = s.textLabel, this._inlineCompletionItem.fileExtLow = s.fileExtLow, this._inlineCompletionItem.labelLowExcludeFileExt = s.labelLowExcludeFileExt, this._inlineCompletionItem.labelLowNormalizedPath = s.labelLowNormalizedPath, this._inlineCompletionItem.underscorePenalty = s.underscorePenalty, this._inlineCompletionItem.word = s.word, this._model?.forceRefilterAll();
      }
      this._inlineCompletionItem.isInvalid !== t && this._model?.forceRefilterAll();
    }
    _getTerminalDimensions() {
      const e = this._terminal._core._renderService.dimensions.css.cell;
      return {
        width: e.width,
        height: e.height
      };
    }
    _getFontInfo() {
      if (this._cachedFontInfo) return this._cachedFontInfo;
      const e = this._terminal._core,
        t = this._terminalConfigurationService.getFont(ua(), e);
      let n = t.lineHeight;
      const i = t.fontSize,
        r = t.fontFamily,
        s = t.letterSpacing,
        o = this._configurationService.getValue("editor.fontWeight");
      n <= 1 ? n = Kcs * i : n < Rft && (n = n * i), n = Math.round(n), n < Rft && (n = Rft);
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
    _showCompletions(e, t) {
      if (!this._terminal?.element || !this._container) return;
      const n = this._ensureSuggestWidget(this._terminal);
      if (n.setCompletionModel(e), !this._promptInputModel || !t && e.items.length === 0) return;
      this._model = e;
      const i = this._getTerminalDimensions();
      if (!i.width || !i.height) return;
      const r = this._screen.getBoundingClientRect();
      n.showSuggestions(0, !1, !t, {
        left: r.left + this._terminal.buffer.active.cursorX * i.width,
        top: r.top + this._terminal.buffer.active.cursorY * i.height,
        height: i.height
      });
    }
    _ensureSuggestWidget(e) {
      return this._suggestWidget || (this._suggestWidget = this._register(this._instantiationService.createInstance(tlt, this._container, this._instantiationService.createInstance(JMa), {
        statusBarMenuId: Le.MenubarTerminalSuggestStatusMenu,
        showStatusBarSettingId: "terminal.integrated.suggest.showStatusBar"
      }, this._getFontInfo.bind(this), this._onDidFontConfigurationChange.event.bind(this), this._getAdvancedExplainModeDetails.bind(this))), this._suggestWidget.list.style(h0e({
        listInactiveFocusBackground: WDp,
        listInactiveFocusOutline: qb
      })), this._register(this._suggestWidget.onDidSelect(async n => this.acceptSelectedSuggestion(n))), this._register(this._suggestWidget.onDidHide(() => this._terminalSuggestWidgetVisibleContextKey.reset())), this._register(this._suggestWidget.onDidShow(() => this._terminalSuggestWidgetVisibleContextKey.set(!0))), this._register(this._suggestWidget.onDidFocus(() => this._terminal?.focus())), this._register(this._configurationService.onDidChangeConfiguration(n => {
        (n.affectsConfiguration("terminal.integrated.fontFamily") || n.affectsConfiguration("terminal.integrated.fontSize") || n.affectsConfiguration("terminal.integrated.lineHeight") || n.affectsConfiguration("terminal.integrated.fontFamily") || n.affectsConfiguration("editor.fontSize") || n.affectsConfiguration("editor.fontFamily")) && this._onDidFontConfigurationChange.fire();
      })), this._terminal?.element?.querySelector(".xterm-helper-textarea") && this._register(Yt(_C(), "click", n => {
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
    acceptSelectedSuggestion(e, t) {
      e || (e = this._suggestWidget?.getFocusedItem());
      const n = this._mostRecentPromptInputState;
      if (!e || !n || this._leadingLineContent === void 0 || !this._model) return;
      nlt.lastAcceptedCompletionTimestamp = Date.now(), this._suggestWidget?.hide();
      const i = this._currentPromptInputState ?? n,
        r = i.value.substring(e.item.completion.replacementIndex, i.cursorIndex);
      let s = "";
      if ((i.ghostTextIndex === -1 || i.ghostTextIndex > i.cursorIndex) && i.value.length > i.cursorIndex + 1 && i.value.at(i.cursorIndex) !== " ") {
        const c = i.value.substring(i.cursorIndex, i.ghostTextIndex === -1 ? void 0 : i.ghostTextIndex).indexOf(" ");
        s = i.value.substring(i.cursorIndex, c === -1 ? void 0 : i.cursorIndex + c);
      }
      const o = e.item.completion;
      let a = o.inputData;
      if (a === void 0) {
        let c = typeof o.label == "string" ? o.label : o.label.label;
        (o.kind === _m.Folder || o.isFileOverride) && c.includes(" ") && (c = c.replaceAll(" ", "\\ "));
        let l = !1;
        if (t) switch (this._configurationService.getValue(P$e).runOnEnter) {
          case "always":
            {
              l = !0;
              break;
            }
          case "exactMatch":
            {
              l = r.toLowerCase() === c.toLowerCase();
              break;
            }
          case "exactMatchIgnoreExtension":
            {
              l = r.toLowerCase() === c.toLowerCase(), o.isFileOverride && (l ||= r.toLowerCase() === c.toLowerCase().replace(/\.[^\.]+$/, ""));
              break;
            }
        }
        const u = Vre(r, c),
          h = r.substring(r.length - 1 - u, r.length - 1),
          p = c.substring(u);
        i.suffix.length > 0 && i.prefix.endsWith(h) && i.suffix.startsWith(p) ? a = "\x1BOC".repeat(c.length - u) : a = ["\x7F".repeat(r.length - u), "\x1B[3~".repeat(s.length), p, l ? "\r" : ""].join("");
      }
      o.kind === _m.Folder && (nlt.lastAcceptedCompletionTimestamp = 0), this._onAcceptedCompletion.fire(a), this.hideSuggestWidget(!0);
    }
    hideSuggestWidget(e) {
      e && (this._cancellationTokenSource?.cancel(), this._cancellationTokenSource = void 0), this._currentPromptInputState = void 0, this._leadingLineContent = void 0, this._suggestWidget?.hide();
    }
  };
nlt.lastAcceptedCompletionTimestamp = 0, nlt = re([C(3, S_r), C(4, qt), C(5, wt), C(6, Ua), C(7, N8)], nlt);
var JMa = class {
  constructor(e) {
    this._storageService = e, this._key = "terminal.integrated.suggestSize";
  }
  restore() {
    const e = this._storageService.get(this._key, 0) ?? "";
    try {
      const t = JSON.parse(e);
      if (Pc.is(t)) return Pc.lift(t);
    } catch {}
  }
  store(e) {
    this._storageService.store(this._key, JSON.stringify(e), 0, 1);
  }
  reset() {
    this._storageService.remove(this._key, 0);
  }
};
JMa = re([C(0, _n)], JMa);
function axk(e) {
  const t = [];
  for (let n = 0; n < e.length; n++) e[n].label && t.push(new xQo(e[n]));
  return t;
}
function S3m(e, t) {
  return t === "/" ? e.replaceAll("\\", "/") : e.replaceAll("/", "\\");
}
I(), we(), Ct(), Jt(), ga(), Si(), $ar(), Sn(), gn();
var xsn = class extends Ee {
  constructor(e, t) {
    super(), this._configurationService = t, this.id = xsn.ID, this.isBuiltin = !0, this.shellTypes = ["pwsh"], this._lastUserDataTimestamp = 0, this._enableWidget = !0, this.isPasting = !1, this._completionsDeferred = null, this._onDidReceiveCompletions = this._register(new be()), this.onDidReceiveCompletions = this._onDidReceiveCompletions.event, this._onDidRequestSendText = this._register(new be()), this.onDidRequestSendText = this._onDidRequestSendText.event, this._register(It.runAndSubscribe(It.any(e.onDidAddCapabilityType, e.onDidRemoveCapabilityType), () => {
      const n = e.get(2);
      n ? this._promptInputModel !== n.promptInputModel && (this._promptInputModel = n.promptInputModel) : this._promptInputModel = void 0;
    }));
  }
  activate(e) {
    this._terminal = e, this._register(e.onData(() => {
      this._lastUserDataTimestamp = Date.now();
    })), this._configurationService.getValue(P$e).enabled && this._register(e.parser.registerOscHandler(633, i => this._handleVSCodeSequence(i)));
  }
  _handleVSCodeSequence(e) {
    if (!this._terminal) return !1;
    const [t, ...n] = e.split(";");
    switch (t) {
      case "Completions":
        return this._handleCompletionsSequence(this._terminal, e, t, n), !0;
    }
    return !1;
  }
  _handleCompletionsSequence(e, t, n, i) {
    if (this._onDidReceiveCompletions.fire(), !e.element || !this._enableWidget || !this._promptInputModel) {
      this._resolveCompletions(void 0);
      return;
    }
    if (!SM(e.element)) {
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
    const o = t.slice(n.length + i[0].length + i[1].length + i[2].length + 4),
      a = i.length === 0 || o.length === 0 ? void 0 : JSON.parse(o),
      c = cxk(a, r, s);
    this._mostRecentCompletion?.kind === _m.Folder && c.every(l => l.kind === _m.Folder) && c.push(this._mostRecentCompletion), this._mostRecentCompletion = void 0, this._resolveCompletions(c);
  }
  _resolveCompletions(e) {
    this._completionsDeferred && (this._completionsDeferred.complete(e), this._completionsDeferred = null);
  }
  _getCompletionsPromise() {
    return this._completionsDeferred = new $p(), this._completionsDeferred.p;
  }
  provideCompletions(e, t, n, i) {
    return e.substring(0, t).trim().indexOf(" ") === -1 || (this._lastUserDataTimestamp > nlt.lastAcceptedCompletionTimestamp && this._onDidRequestSendText.fire("\x1B[24~e"), i.isCancellationRequested) ? Promise.resolve(void 0) : new Promise(r => {
      const s = this._getCompletionsPromise();
      this._register(i.onCancellationRequested(() => {
        this._resolveCompletions(void 0);
      })), s.then(o => {
        i.isCancellationRequested ? r(void 0) : r(o);
      });
    });
  }
};
xsn.ID = "pwsh-shell-integration", xsn = re([C(1, qt)], xsn);
function cxk(e, t, n) {
  if (!e) return [];
  let i;
  if (!Array.isArray(e)) i = [e];else {
    if (e.length === 0) return [];
    typeof e[0] == "string" ? i = [e].map(r => ({
      CompletionText: r[0],
      ResultType: r[1],
      ToolTip: r[2],
      CustomIcon: r[3]
    })) : Array.isArray(e[0]) ? i = e.map(r => ({
      CompletionText: r[0],
      ResultType: r[1],
      ToolTip: r[2],
      CustomIcon: r[3]
    })) : i = e;
  }
  return i.map(r => lxk(r, t, n));
}
function lxk(e, t, n) {
  let i = e.CompletionText;
  if (e.ResultType === 4 && !i.match(/^[\-+]$/) && !i.match(/^\.\.?$/) && !i.match(/[\\\/]$/)) {
    const a = i.match(/(?<sep>[\\\/])/)?.groups?.sep ?? hS;
    i = i + a;
  }
  const r = e.ToolTip ?? i,
    s = uxk(e.ResultType, e.CustomIcon);
  return e.ResultType === 2 && e.CompletionText.match(/\.[a-z0-9]{2,4}$/i) && (e.ResultType = 3), {
    label: i,
    provider: xsn.ID,
    icon: s,
    detail: r,
    kind: hxk[e.ResultType],
    isKeyword: e.ResultType === 12,
    replacementIndex: t,
    replacementLength: n
  };
}
function uxk(e, t) {
  if (t) {
    const n = t in Oe ? Oe[t] : Oe.symbolText;
    if (n) return n;
  }
  return dxk[e] ?? Oe.symbolText;
}
var dxk = {
    0: Oe.symbolText,
    1: Oe.history,
    2: Oe.symbolMethod,
    3: Oe.symbolFile,
    4: Oe.folder,
    5: Oe.symbolProperty,
    6: Oe.symbolMethod,
    7: Oe.symbolVariable,
    8: Oe.symbolValue,
    9: Oe.symbolVariable,
    10: Oe.symbolNamespace,
    11: Oe.symbolInterface,
    12: Oe.symbolKeyword,
    13: Oe.symbolKeyword
  },
  hxk = {
    0: void 0,
    1: void 0,
    2: _m.Method,
    3: _m.File,
    4: _m.Folder,
    5: _m.Argument,
    6: _m.Method,
    7: _m.Argument,
    8: void 0,
    9: void 0,
    10: void 0,
    11: void 0,
    12: void 0,
    13: void 0
  };
Hp(), wd(), ni(), QS(), un(S_r, AQo, 1);
var VH = class extends We {
  constructor(e, t, n, i, r) {
    super(), this._ctx = e, this._contextKeyService = t, this._configurationService = n, this._instantiationService = i, this._terminalCompletionService = r, this._addon = new on(), this._pwshAddon = new on(), this.add(en(() => {
      this._addon?.dispose(), this._pwshAddon?.dispose();
    })), this._terminalSuggestWidgetVisibleContextKey = Or.suggestWidgetVisible.bindTo(this._contextKeyService), this.add(this._configurationService.onDidChangeConfiguration(s => {
      if (s.affectsConfiguration("terminal.integrated.suggest.enabled")) {
        const o = this._configurationService.getValue(P$e).enabled;
        o || (this._addon.clear(), this._pwshAddon.clear());
        const a = this._ctx.instance.xterm?.raw;
        a && o && this._loadAddons(a);
      }
    }));
  }
  static get(e) {
    return e.getContribution(VH.ID);
  }
  get addon() {
    return this._addon.value;
  }
  get pwshAddon() {
    return this._pwshAddon.value;
  }
  xtermOpen(e) {
    this._configurationService.getValue(P$e).enabled && (this._loadAddons(e.raw), this.add(It.runAndSubscribe(this._ctx.instance.onDidChangeShellType, async () => {
      this._refreshAddons();
    })));
  }
  async _loadPwshCompletionAddon(e) {
    if (this._ctx.instance.shellType !== "pwsh" || this._ctx.instance.shellLaunchConfig.executable?.endsWith("WindowsPowerShell\\v1.0\\powershell.exe")) {
      this._pwshAddon.clear();
      return;
    }
    await this._ctx.instance.processReady;
    const t = this._ctx.processManager.processTraits;
    if (t?.windowsPty && (t.windowsPty.backend !== "conpty" || t?.windowsPty.buildNumber <= 19045)) return;
    const n = this._pwshAddon.value = this._instantiationService.createInstance(xsn, this._ctx.instance.capabilities);
    if (e.loadAddon(n), this.add(n), this.add(n.onDidRequestSendText(i => {
      this._ctx.instance.sendText(i, !1);
    })), this.add(this._terminalCompletionService.registerTerminalCompletionProvider("builtinPwsh", n.id, n)), !Ho) {
      let i;
      if (n && this.add(n.onDidRequestSendText(() => {
        i = new t_n(2e3), this._ctx.instance.pauseInputEvents(i);
      })), this._pwshAddon.value) this.add(this._pwshAddon.value.onDidReceiveCompletions(() => {
        i?.open(), i = void 0;
      }));else throw Error("no addon");
    }
  }
  _loadAddons(e) {
    if (this._addon.value) return;
    const t = this._addon.value = this._instantiationService.createInstance(nlt, this._ctx.instance.shellType, this._ctx.instance.capabilities, this._terminalSuggestWidgetVisibleContextKey);
    e.loadAddon(t), this._loadPwshCompletionAddon(e), this._ctx.instance.target === Mf.Editor ? t.setContainerWithOverflow(e.element) : t.setContainerWithOverflow(uue(e.element, "panel")), t.setScreen(e.element.querySelector(".xterm-screen")), this.add(Yt(this._ctx.instance.domElement, On.FOCUS_OUT, i => {
      i.relatedTarget?.classList.contains(BIk) || t.hideSuggestWidget(!0);
    })), this.add(t.onAcceptedCompletion(async i => {
      this._ctx.instance.focus(), this._ctx.instance.sendText(i, !1);
    }));
    const n = LFe.get(this._ctx.instance);
    if (this.add(n.onWillPaste(() => t.isPasting = !0)), this.add(n.onDidPaste(() => {
      setTimeout(() => t.isPasting = !1, 100);
    })), !Ho) {
      let i;
      this.add(t.onDidReceiveCompletions(() => {
        i?.open(), i = void 0;
      }));
    }
  }
  _refreshAddons() {
    const e = this._addon.value;
    e && (e.shellType = this._ctx.instance.shellType, this._ctx.instance.xterm?.raw && this._loadPwshCompletionAddon(this._ctx.instance.xterm.raw));
  }
};