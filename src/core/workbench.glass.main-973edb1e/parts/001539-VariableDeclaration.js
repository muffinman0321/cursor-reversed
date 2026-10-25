var pCt,
  LEn,
  TJp = L({
    "suggestModel.js"() {
      "use strict";

      E(), Xn(), fo(), bi(), qt(), Ve(), Da(), wy(), PW(), wJp(), M_(), ur(), Vi(), Xi(), zv(), CJp(), vot(), Bf(), hF(), Eo(), y0i(), tCe(), hb(), g_(), i9t(), pCt = class {
        static shouldAutoTrigger(t) {
          if (!t.hasModel()) return !1;
          const e = t.getModel(),
            n = t.getPosition();
          e.tokenization.tokenizeIfCheap(n.lineNumber);
          const i = e.getWordAtPosition(n);
          return !(!i || i.endColumn !== n.column && i.startColumn + 1 !== n.column || !isNaN(Number(i.word)));
        }
        constructor(t, e, n) {
          this.leadingLineContent = t.getLineContent(e.lineNumber).substr(0, e.column - 1), this.leadingWord = t.getWordUntilPosition(e), this.lineNumber = e.lineNumber, this.column = e.column, this.triggerOptions = n;
        }
      }, LEn = class {
        constructor(t, e, n, i, r, s, o, a, l) {
          this._editor = t, this._editorWorkerService = e, this._clipboardService = n, this._telemetryService = i, this._logService = r, this._contextKeyService = s, this._configurationService = o, this._languageFeaturesService = a, this._envService = l, this._toDispose = new Pt(), this._triggerCharacterListener = new Pt(), this._triggerQuickSuggest = new ZE(), this._triggerState = void 0, this._completionDisposables = new Pt(), this._onDidCancel = new Ze(), this._onDidTrigger = new Ze(), this._onDidSuggest = new Ze(), this.onDidCancel = this._onDidCancel.event, this.onDidTrigger = this._onDidTrigger.event, this.onDidSuggest = this._onDidSuggest.event, this._currentSelection = this._editor.getSelection() || new _u(1, 1, 1, 1), this._toDispose.add(this._editor.onDidChangeModel(() => {
            this._updateTriggerCharacters(), this.cancel();
          })), this._toDispose.add(this._editor.onDidChangeModelLanguage(() => {
            this._updateTriggerCharacters(), this.cancel();
          })), this._toDispose.add(this._editor.onDidChangeConfiguration(() => {
            this._updateTriggerCharacters();
          })), this._toDispose.add(this._languageFeaturesService.completionProvider.onDidChange(() => {
            this._updateTriggerCharacters(), this._updateActiveSuggestSession();
          }));
          let c = !1;
          this._toDispose.add(this._editor.onDidCompositionStart(() => {
            c = !0;
          })), this._toDispose.add(this._editor.onDidCompositionEnd(() => {
            c = !1, this._onCompositionEnd();
          })), this._toDispose.add(this._editor.onDidChangeCursorSelection(u => {
            c || this._onCursorChange(u);
          })), this._toDispose.add(this._editor.onDidChangeModelContent(() => {
            !c && this._triggerState !== void 0 && this._refilterCompletionItems();
          })), this._updateTriggerCharacters();
        }
        dispose() {
          Bc(this._triggerCharacterListener), Bc([this._onDidCancel, this._onDidSuggest, this._onDidTrigger, this._triggerQuickSuggest]), this._toDispose.dispose(), this._completionDisposables.dispose(), this.cancel();
        }
        _updateTriggerCharacters() {
          if (this._triggerCharacterListener.clear(), this._editor.getOption(96) || !this._editor.hasModel() || !this._editor.getOption(126)) return;
          const t = new Map();
          for (const n of this._languageFeaturesService.completionProvider.all(this._editor.getModel())) for (const i of n.triggerCharacters || []) {
            let r = t.get(i);
            if (!r) {
              r = new Set();
              const s = YZp();
              s && r.add(s), t.set(i, r);
            }
            r.add(n);
          }
          const e = n => {
            if (!gvk(this._editor, this._contextKeyService, this._configurationService) || pCt.shouldAutoTrigger(this._editor)) return;
            if (!n) {
              const s = this._editor.getPosition();
              n = this._editor.getModel().getLineContent(s.lineNumber).substr(0, s.column - 1);
            }
            let i = "";
            Z4t(n.charCodeAt(n.length - 1)) ? K9(n.charCodeAt(n.length - 2)) && (i = n.substr(n.length - 2)) : i = n.charAt(n.length - 1);
            const r = t.get(i);
            if (r) {
              const s = new Map();
              if (this._completionModel) for (const [o, a] of this._completionModel.getItemsByProvider()) r.has(o) || s.set(o, a);
              this.trigger({
                auto: !0,
                triggerKind: 1,
                triggerCharacter: i,
                retrigger: !!this._completionModel,
                clipboardText: this._completionModel?.clipboardText,
                completionOptions: {
                  providerFilter: r,
                  providerItemsToReuse: s
                }
              });
            }
          };
          this._triggerCharacterListener.add(this._editor.onDidType(e)), this._triggerCharacterListener.add(this._editor.onDidCompositionEnd(() => e()));
        }
        get state() {
          return this._triggerState ? this._triggerState.auto ? 2 : 1 : 0;
        }
        cancel(t = !1) {
          this._triggerState !== void 0 && (this._triggerQuickSuggest.cancel(), this._requestToken?.cancel(), this._requestToken = void 0, this._triggerState = void 0, this._completionModel = void 0, this._context = void 0, this._onDidCancel.fire({
            retrigger: t
          }));
        }
        clear() {
          this._completionDisposables.clear();
        }
        _updateActiveSuggestSession() {
          this._triggerState !== void 0 && (!this._editor.hasModel() || !this._languageFeaturesService.completionProvider.has(this._editor.getModel()) ? this.cancel() : this.trigger({
            auto: this._triggerState.auto,
            retrigger: !0
          }));
        }
        _onCursorChange(t) {
          if (!this._editor.hasModel()) return;
          const e = this._currentSelection;
          if (this._currentSelection = this._editor.getSelection(), !t.selection.isEmpty() || t.reason !== 0 && t.reason !== 3 || t.source !== "keyboard" && t.source !== "deleteLeft") {
            this.cancel();
            return;
          }
          this._triggerState === void 0 && t.reason === 0 ? (e.containsRange(this._currentSelection) || e.getEndPosition().isBeforeOrEqual(this._currentSelection.getPosition())) && this._doTriggerQuickSuggest() : this._triggerState !== void 0 && t.reason === 3 && this._refilterCompletionItems();
        }
        _onCompositionEnd() {
          this._triggerState === void 0 ? this._doTriggerQuickSuggest() : this._refilterCompletionItems();
        }
        _doTriggerQuickSuggest() {
          sqt.isAllOff(this._editor.getOption(94)) || this._editor.getOption(123).snippetsPreventQuickSuggestions && $x.get(this._editor)?.isInSnippet() || (this.cancel(), this._triggerQuickSuggest.cancelAndSet(() => {
            if (this._triggerState !== void 0 || !pCt.shouldAutoTrigger(this._editor) || !this._editor.hasModel() || !this._editor.hasWidgetFocus()) return;
            const t = this._editor.getModel(),
              e = this._editor.getPosition(),
              n = this._editor.getOption(94);
            if (!sqt.isAllOff(n)) {
              if (!sqt.isAllOn(n)) {
                t.tokenization.tokenizeIfCheap(e.lineNumber);
                const i = t.tokenization.getLineTokens(e.lineNumber),
                  r = i.getStandardTokenType(i.findTokenIndexAtOffset(Math.max(e.column - 1 - 1, 0)));
                if (sqt.valueFor(n, r) !== "on") return;
              }
              fvk(this._editor, this._contextKeyService, this._configurationService) && this._languageFeaturesService.completionProvider.has(t) && this.trigger({
                auto: !0
              });
            }
          }, this._editor.getOption(95)));
        }
        _refilterCompletionItems() {
          Gv(this._editor.hasModel()), Gv(this._triggerState !== void 0);
          const t = this._editor.getModel(),
            e = this._editor.getPosition(),
            n = new pCt(t, e, {
              ...this._triggerState,
              refilter: !0
            });
          this._onNewContext(n);
        }
        trigger(t) {
          if (!this._editor.hasModel()) return;
          const e = this._editor.getModel(),
            n = new pCt(e, this._editor.getPosition(), t);
          this.cancel(t.retrigger), this._triggerState = t, this._onDidTrigger.fire({
            auto: t.auto,
            shy: t.shy ?? !1,
            position: this._editor.getPosition()
          }), this._context = n;
          let i = {
            triggerKind: t.triggerKind ?? 0
          };
          t.triggerCharacter && (i = {
            triggerKind: 1,
            triggerCharacter: t.triggerCharacter
          }), this._requestToken = new Al();
          const r = this._editor.getOption(117);
          let s = 1;
          switch (r) {
            case "top":
              s = 0;
              break;
            case "bottom":
              s = 2;
              break;
          }
          const {
              itemKind: o,
              showDeprecated: a
            } = LEn.createSuggestFilter(this._editor),
            l = new jXr(s, t.completionOptions?.kindFilter ?? o, t.completionOptions?.providerFilter, t.completionOptions?.providerItemsToReuse, a),
            c = jUa.create(this._editorWorkerService, this._editor),
            u = this._editor.getPosition(),
            d = this._requestToken.token,
            h = fAe(fA("suggest.provideSuggestionItems"), async () => gUa(this._languageFeaturesService.completionProvider, e, u, l, i, d));
          Promise.all([h, c]).then(async ([p, f]) => {
            if (this._requestToken?.dispose(), !this._editor.hasModel()) {
              p.disposable.dispose();
              return;
            }
            let g = t?.clipboardText;
            if (!g && p.needsClipboard && (g = await this._clipboardService.readText()), this._triggerState === void 0) {
              p.disposable.dispose();
              return;
            }
            const _ = this._editor.getModel(),
              b = new pCt(_, this._editor.getPosition(), t),
              y = {
                ...cbn.default,
                firstMatchCanBeWeak: !this._editor.getOption(123).matchOnWordStartOnly
              };
            if (this._completionModel = new HUa(p.items, this._context.column, {
              leadingLineContent: b.leadingLineContent,
              characterCountDelta: b.column - this._context.column
            }, f, this._editor.getOption(123), this._editor.getOption(117), y, g), this._completionDisposables.add(p.disposable), this._onNewContext(b), this._reportDurationsTelemetry(p.durations), !this._envService.isBuilt || this._envService.isExtensionDevelopment) for (const S of p.items) S.isInvalid && this._logService.warn(`[suggest] did IGNORE invalid completion item from ${S.provider._debugDisplayName}`, S.completion);
          }).catch(Sr);
        }
        _reportDurationsTelemetry(t) {
          Math.random() > 1e-4 || setTimeout(() => {
            this._logService.debug("suggest.durations.json", t);
          });
        }
        static createSuggestFilter(t) {
          const e = new Set();
          t.getOption(117) === "none" && e.add(27);
          const i = t.getOption(123);
          return i.showMethods || e.add(0), i.showFunctions || e.add(1), i.showConstructors || e.add(2), i.showFields || e.add(3), i.showVariables || e.add(4), i.showClasses || e.add(5), i.showStructs || e.add(6), i.showInterfaces || e.add(7), i.showModules || e.add(8), i.showProperties || e.add(9), i.showEvents || e.add(10), i.showOperators || e.add(11), i.showUnits || e.add(12), i.showValues || e.add(13), i.showConstants || e.add(14), i.showEnums || e.add(15), i.showEnumMembers || e.add(16), i.showKeywords || e.add(17), i.showWords || e.add(18), i.showColors || e.add(19), i.showFiles || e.add(20), i.showReferences || e.add(21), i.showColors || e.add(22), i.showFolders || e.add(23), i.showTypeParameters || e.add(24), i.showSnippets || e.add(27), i.showUsers || e.add(25), i.showIssues || e.add(26), {
            itemKind: e,
            showDeprecated: i.showDeprecated
          };
        }
        _onNewContext(t) {
          if (this._context) {
            if (t.lineNumber !== this._context.lineNumber) {
              this.cancel();
              return;
            }
            if (LI(t.leadingLineContent) !== LI(this._context.leadingLineContent)) {
              this.cancel();
              return;
            }
            if (t.column < this._context.column) {
              t.leadingWord.word ? this.trigger({
                auto: this._context.triggerOptions.auto,
                retrigger: !0
              }) : this.cancel();
              return;
            }
            if (this._completionModel) {
              if (t.leadingWord.word.length !== 0 && t.leadingWord.startColumn > this._context.leadingWord.startColumn) {
                if (pCt.shouldAutoTrigger(this._editor) && this._context) {
                  const n = this._completionModel.getItemsByProvider();
                  this.trigger({
                    auto: this._context.triggerOptions.auto,
                    retrigger: !0,
                    clipboardText: this._completionModel.clipboardText,
                    completionOptions: {
                      providerItemsToReuse: n
                    }
                  });
                }
                return;
              }
              if (t.column > this._context.column && this._completionModel.getIncompleteProvider().size > 0 && t.leadingWord.word.length !== 0) {
                const e = new Map(),
                  n = new Set();
                for (const [i, r] of this._completionModel.getItemsByProvider()) r.length > 0 && r[0].container.incomplete ? n.add(i) : e.set(i, r);
                this.trigger({
                  auto: this._context.triggerOptions.auto,
                  triggerKind: 2,
                  retrigger: !0,
                  clipboardText: this._completionModel.clipboardText,
                  completionOptions: {
                    providerFilter: n,
                    providerItemsToReuse: e
                  }
                });
              } else {
                const e = this._completionModel.lineContext;
                let n = !1;
                if (this._completionModel.lineContext = {
                  leadingLineContent: t.leadingLineContent,
                  characterCountDelta: t.column - this._context.column
                }, this._completionModel.items.length === 0) {
                  const i = pCt.shouldAutoTrigger(this._editor);
                  if (!this._context) {
                    this.cancel();
                    return;
                  }
                  if (i && this._context.leadingWord.endColumn < t.leadingWord.startColumn) {
                    this.trigger({
                      auto: this._context.triggerOptions.auto,
                      retrigger: !0
                    });
                    return;
                  }
                  if (this._context.triggerOptions.auto) {
                    this.cancel();
                    return;
                  } else if (this._completionModel.lineContext = e, n = this._completionModel.items.length > 0, n && t.leadingWord.word.length === 0) {
                    this.cancel();
                    return;
                  }
                }
                this._onDidSuggest.fire({
                  completionModel: this._completionModel,
                  triggerOptions: t.triggerOptions,
                  isFrozen: n
                });
              }
            }
          }
        }
      }, LEn = Ae([F(1, CD), F(2, Wf), F(3, Ov), F(4, Ni), F(5, Dr), F(6, fi), F(7, Dd), F(8, oy)], LEn);
    }
  }),
  WUa,
  EJp,
  vvk = L({
    "suggestOvertypingCapturer.js"() {
      "use strict";

      E(), Ve(), WUa = class sdy {
        constructor(e, n) {
          this._disposables = new Pt(), this._lastOvertyped = [], this._locked = !1, this._disposables.add(e.onWillType(() => {
            if (this._locked || !e.hasModel()) return;
            const i = e.getSelections(),
              r = i.length;
            let s = !1;
            for (let a = 0; a < r; a++) if (!i[a].isEmpty()) {
              s = !0;
              break;
            }
            if (!s) {
              this._lastOvertyped.length !== 0 && (this._lastOvertyped.length = 0);
              return;
            }
            this._lastOvertyped = [];
            const o = e.getModel();
            for (let a = 0; a < r; a++) {
              const l = i[a];
              if (o.getValueLengthInRange(l) > sdy._maxSelectionLength) return;
              this._lastOvertyped[a] = {
                value: o.getValueInRange(l),
                multiline: l.startLineNumber !== l.endLineNumber
              };
            }
          })), this._disposables.add(n.onDidTrigger(i => {
            this._locked = !0;
          })), this._disposables.add(n.onDidCancel(i => {
            this._locked = !1;
          }));
        }
        getLastOvertypedInfo(e) {
          if (e >= 0 && e < this._lastOvertyped.length) return this._lastOvertyped[e];
        }
        dispose() {
          this._disposables.dispose();
        }
      }, WUa._maxSelectionLength = 51200, EJp = WUa;
    }
  }),
  _vk = L({
    "suggest.css"() {}
  }),
  OEn,
  IJp = L({
    "suggestWidgetStatus.js"() {
      "use strict";

      E(), qn(), FT(), Ve(), RC(), ss(), Vi(), kt(), OEn = class {
        constructor(t, e, n, i, r) {
          this._menuId = e, this._menuService = i, this._contextKeyService = r, this._menuDisposables = new Pt(), this.element = gr(t, wi(".suggest-status-bar"));
          const s = o => o instanceof cF ? n.createInstance(kdh, o, {
            useComma: !0
          }) : void 0;
          this._leftActions = new cR(this.element, {
            actionViewItemProvider: s
          }), this._rightActions = new cR(this.element, {
            actionViewItemProvider: s
          }), this._leftActions.domNode.classList.add("left"), this._rightActions.domNode.classList.add("right");
        }
        dispose() {
          this._menuDisposables.dispose(), this._leftActions.dispose(), this._rightActions.dispose(), this.element.remove();
        }
        show() {
          const t = this._menuService.createMenu(this._menuId, this._contextKeyService),
            e = () => {
              const n = [],
                i = [];
              for (const [r, s] of t.getActions()) r === "left" ? n.push(...s) : i.push(...s);
              this._leftActions.clear(), this._leftActions.push(n), this._rightActions.clear(), this._rightActions.push(i);
            };
          this._menuDisposables.add(t.onDidChange(() => e())), this._menuDisposables.add(t);
        }
        hide() {
          this._menuDisposables.clear();
        }
      }, OEn = Ae([F(2, _n), F(3, Db), F(4, Dr)], OEn);
    }
  });
function GUa(t) {
  return !!t && !!(t.completion.documentation || t.completion.detail && t.completion.detail !== t.completion.label);
}
var XXr,
  xJp,
  AJp = L({
    "suggestWidgetDetails.js"() {
      "use strict";

      E(), qn(), aB(), vs(), na(), qt(), Rk(), Ve(), Coe(), rui(), Lt(), kt(), XXr = class {
        constructor(t, e) {
          this._editor = t, this._onDidClose = new Ze(), this.onDidClose = this._onDidClose.event, this._onDidChangeContents = new Ze(), this.onDidChangeContents = this._onDidChangeContents.event, this._disposables = new Pt(), this._renderDisposeable = new Pt(), this._borderWidth = 1, this._size = new ed(330, 0), this.domNode = wi(".suggest-details"), this.domNode.classList.add("no-docs"), this._markdownRenderer = e.createInstance(FY, {
            editor: t
          }), this._body = wi(".body"), this._scrollbar = new f0e(this._body, {
            alwaysConsumeMouseWheel: !0
          }), gr(this.domNode, this._scrollbar.getDomNode()), this._disposables.add(this._scrollbar), this._header = gr(this._body, wi(".header")), this._close = gr(this._header, wi("span" + ni.asCSSSelector(yt.close))), this._close.title = D(1624, null), this._close.role = "button", this._close.tabIndex = -1, this._type = gr(this._header, wi("p.type")), this._docs = gr(this._body, wi("p.docs")), this._configureFont(), this._disposables.add(this._editor.onDidChangeConfiguration(n => {
            n.hasChanged(52) && this._configureFont();
          }));
        }
        dispose() {
          this._disposables.dispose(), this._renderDisposeable.dispose(), this._onDidClose.dispose(), this._onDidChangeContents.dispose();
        }
        _configureFont() {
          const t = this._editor.getOptions(),
            e = t.get(52),
            n = e.getMassagedFontFamily(),
            i = t.get(124) || e.fontSize,
            r = t.get(125) || e.lineHeight,
            s = e.fontWeight,
            o = `${i}px`,
            a = `${r}px`;
          this.domNode.style.fontSize = o, this.domNode.style.lineHeight = `${r / i}`, this.domNode.style.fontWeight = s, this.domNode.style.fontFeatureSettings = e.fontFeatureSettings, this._type.style.fontFamily = n, this._close.style.height = a, this._close.style.width = a;
        }
        getLayoutInfo() {
          const t = this._editor.getOption(125) || this._editor.getOption(52).lineHeight,
            e = this._borderWidth,
            n = e * 2;
          return {
            lineHeight: t,
            borderWidth: e,
            borderHeight: n,
            verticalPadding: 22,
            horizontalPadding: 14
          };
        }
        renderLoading() {
          this._type.textContent = D(1625, null), this._docs.textContent = "", this.domNode.classList.remove("no-docs", "no-type"), this.layout(this.size.width, this.getLayoutInfo().lineHeight * 2), this._onDidChangeContents.fire(this);
        }
        renderItem(t, e) {
          this._renderDisposeable.clear();
          let {
            detail: n,
            documentation: i
          } = t.completion;
          if (e) {
            let r = "";
            r += `score: ${t.score[0]}
`, r += `prefix: ${t.word ?? "(no prefix)"}
`, r += `word: ${t.completion.filterText ? t.completion.filterText + " (filterText)" : t.textLabel}
`, r += `distance: ${t.distance} (localityBonus-setting)
`, r += `index: ${t.idx}, based on ${t.completion.sortText && `sortText: "${t.completion.sortText}"` || "label"}
`, r += `commit_chars: ${t.completion.commitCharacters?.join("")}
`, i = new zg().appendCodeblock("empty", r), n = `Provider: ${t.provider._debugDisplayName}`;
          }
          if (!e && !GUa(t)) {
            this.clearContents();
            return;
          }
          if (this.domNode.classList.remove("no-docs", "no-type"), n) {
            const r = n.length > 1e5 ? `${n.substr(0, 1e5)}\u2026` : n;
            this._type.textContent = r, this._type.title = r, bw(this._type), this._type.classList.toggle("auto-wrap", !/\r?\n^\s+/gmi.test(r));
          } else ay(this._type), this._type.title = "", P1(this._type), this.domNode.classList.add("no-type");
          if (ay(this._docs), typeof i == "string") this._docs.classList.remove("markdown-docs"), this._docs.textContent = i;else if (i) {
            this._docs.classList.add("markdown-docs"), ay(this._docs);
            const r = this._markdownRenderer.render(i, {
              asyncRenderCallback: () => {
                this.layout(this._size.width, this._type.clientHeight + this._docs.clientHeight), this._onDidChangeContents.fire(this);
              }
            });
            this._docs.appendChild(r.element), this._renderDisposeable.add(r);
          }
          this.domNode.classList.toggle("detail-and-doc", !!n && !!i), this.domNode.style.userSelect = "text", this.domNode.tabIndex = -1, this._close.onmousedown = r => {
            r.preventDefault(), r.stopPropagation();
          }, this._close.onclick = r => {
            r.preventDefault(), r.stopPropagation(), this._onDidClose.fire();
          }, this._body.scrollTop = 0, this.layout(this._size.width, this._type.clientHeight + this._docs.clientHeight), this._onDidChangeContents.fire(this);
        }
        clearContents() {
          this.domNode.classList.add("no-docs"), this._type.textContent = "", this._docs.textContent = "";
        }
        get isEmpty() {
          return this.domNode.classList.contains("no-docs");
        }
        get size() {
          return this._size;
        }
        layout(t, e) {
          const n = new ed(t, e);
          ed.equals(n, this._size) || (this._size = n, Qoi(this.domNode, t, e)), this._scrollbar.scanDomNode();
        }
        scrollDown(t = 8) {
          this._body.scrollTop += t;
        }
        scrollUp(t = 8) {
          this._body.scrollTop -= t;
        }
        scrollTop() {
          this._body.scrollTop = 0;
        }
        scrollBottom() {
          this._body.scrollTop = this._body.scrollHeight;
        }
        pageDown() {
          this.scrollDown(80);
        }
        pageUp() {
          this.scrollUp(80);
        }
        set borderWidth(t) {
          this._borderWidth = t;
        }
        get borderWidth() {
          return this._borderWidth;
        }
        focus() {
          this.domNode.focus();
        }
      }, XXr = Ae([F(1, _n)], XXr), xJp = class {
        constructor(t, e) {
          this.widget = t, this._editor = e, this.allowEditorOverflow = !0, this._disposables = new Pt(), this._added = !1, this._preferAlignAtTop = !0, this._resizable = new Wbn(), this._resizable.domNode.classList.add("suggest-details-container"), this._resizable.domNode.appendChild(t.domNode), this._resizable.enableSashes(!1, !0, !0, !1);
          let n,
            i,
            r = 0,
            s = 0;
          this._disposables.add(this._resizable.onDidWillResize(() => {
            n = this._topLeft, i = this._resizable.size;
          })), this._disposables.add(this._resizable.onDidResize(o => {
            if (n && i) {
              this.widget.layout(o.dimension.width, o.dimension.height);
              let a = !1;
              o.west && (s = i.width - o.dimension.width, a = !0), o.north && (r = i.height - o.dimension.height, a = !0), a && this._applyTopLeft({
                top: n.top + r,
                left: n.left + s
              });
            }
            o.done && (n = void 0, i = void 0, r = 0, s = 0, this._userSize = o.dimension);
          })), this._disposables.add(this.widget.onDidChangeContents(() => {
            this._anchorBox && this._placeAtAnchor(this._anchorBox, this._userSize ?? this.widget.size, this._preferAlignAtTop);
          }));
        }
        dispose() {
          this._resizable.dispose(), this._disposables.dispose(), this.hide();
        }
        getId() {
          return "suggest.details";
        }
        getDomNode() {
          return this._resizable.domNode;
        }
        getPosition() {
          return this._topLeft ? {
            preference: this._topLeft
          } : null;
        }
        show() {
          this._added || (this._editor.addOverlayWidget(this), this._added = !0);
        }
        hide(t = !1) {
          this._resizable.clearSashHoverState(), this._added && (this._editor.removeOverlayWidget(this), this._added = !1, this._anchorBox = void 0, this._topLeft = void 0), t && (this._userSize = void 0, this.widget.clearContents());
        }
        placeAtAnchor(t, e) {
          const n = t.getBoundingClientRect();
          this._anchorBox = n, this._preferAlignAtTop = e, this._placeAtAnchor(this._anchorBox, this._userSize ?? this.widget.size, e);
        }
        _placeAtAnchor(t, e, n) {
          const i = ehe(this.getDomNode().ownerDocument.body),
            r = this.widget.getLayoutInfo(),
            s = new ed(220, 2 * r.lineHeight),
            o = t.top,
            a = (function () {
              const k = i.width - (t.left + t.width + r.borderWidth + r.horizontalPadding),
                w = -r.borderWidth + t.left + t.width,
                T = new ed(k, i.height - t.top - r.borderHeight - r.verticalPadding),
                I = T.with(void 0, t.top + t.height - r.borderHeight - r.verticalPadding);
              return {
                top: o,
                left: w,
                fit: k - e.width,
                maxSizeTop: T,
                maxSizeBottom: I,
                minSize: s.with(Math.min(k, s.width))
              };
            })(),
            l = (function () {
              const k = t.left - r.borderWidth - r.horizontalPadding,
                w = Math.max(r.horizontalPadding, t.left - e.width - r.borderWidth),
                T = new ed(k, i.height - t.top - r.borderHeight - r.verticalPadding),
                I = T.with(void 0, t.top + t.height - r.borderHeight - r.verticalPadding);
              return {
                top: o,
                left: w,
                fit: k - e.width,
                maxSizeTop: T,
                maxSizeBottom: I,
                minSize: s.with(Math.min(k, s.width))
              };
            })(),
            c = (function () {
              const k = t.left,
                w = -r.borderWidth + t.top + t.height,
                T = new ed(t.width - r.borderHeight, i.height - t.top - t.height - r.verticalPadding);
              return {
                top: w,
                left: k,
                fit: T.height - e.height,
                maxSizeBottom: T,
                maxSizeTop: T,
                minSize: s.with(T.width)
              };
            })(),
            u = [a, l, c],
            d = u.find(k => k.fit >= 0) ?? u.sort((k, w) => w.fit - k.fit)[0],
            h = t.top + t.height - r.borderHeight;
          let p,
            f = e.height;
          const g = Math.max(d.maxSizeTop.height, d.maxSizeBottom.height);
          f > g && (f = g);
          let _;
          n ? f <= d.maxSizeTop.height ? (p = !0, _ = d.maxSizeTop) : (p = !1, _ = d.maxSizeBottom) : f <= d.maxSizeBottom.height ? (p = !1, _ = d.maxSizeBottom) : (p = !0, _ = d.maxSizeTop);
          let {
            top: b,
            left: y
          } = d;
          !p && f > t.height && (b = h - f);
          const S = this._editor.getDomNode();
          if (S) {
            const k = S.getBoundingClientRect();
            b -= k.top, y -= k.left;
          }
          this._applyTopLeft({
            left: y,
            top: b
          }), this._resizable.enableSashes(!p, d === a, p, d !== a), this._resizable.minSize = d.minSize, this._resizable.maxSize = _, this._resizable.layout(f, Math.min(_.width, e.width)), this.widget.layout(this._resizable.size.width, this._resizable.size.height);
        }
        _applyTopLeft(t) {
          this._topLeft = t, this._editor.layoutOverlayWidget(this);
        }
      };
    }
  });
function gR(t, e, n, i, r) {
  if (i === Ek.PULL_REQUEST) return ["codicon-git-pull-request", "predefined-file-icon"];
  if (ni.isThemeIcon(r)) return [`codicon-${r.id}`, "predefined-file-icon"];
  if (st.isUri(r)) return [];
  const s = i === Ek.ROOT_FOLDER ? ["rootfolder-icon"] : i === Ek.FOLDER ? ["folder-icon"] : ["file-icon"];
  if (n) {
    let o;
    if (n.scheme === Mt.data) o = lbt.parseMetaData(n).get(lbt.META_DATA_LABEL);else {
      const a = n.path.match(RJp);
      a ? (o = FEn(a[2].toLowerCase()), a[1] && s.push(`${FEn(a[1].toLowerCase())}-name-dir-icon`)) : o = FEn(n.authority.toLowerCase());
    }
    if (i === Ek.ROOT_FOLDER) s.push(`${o}-root-name-folder-icon`);else if (i === Ek.FOLDER) s.push(`${o}-name-folder-icon`);else {
      if (o) {
        if (s.push(`${o}-name-file-icon`), s.push("name-file-icon"), o.length <= 255) {
          const l = o.split(".");
          for (let c = 1; c < l.length; c++) s.push(`${l.slice(c).join(".")}-ext-file-icon`);
        }
        s.push("ext-file-icon");
      }
      let a = bvk(t, e, n);
      a && a.startsWith("worktree-") && (a = a.substring(9)), a && s.push(`${FEn(a)}-lang-file-icon`);
    }
  }
  return n && yvk(n) && s.push("plan-file-icon"), s;
}
function qUa(t) {
  return ["file-icon", `${FEn(t)}-lang-file-icon`];
}
function bvk(t, e, n) {
  if (!n) return null;
  let i = null;
  if (n.scheme === Mt.data) {
    const s = lbt.parseMetaData(n).get(lbt.META_DATA_MIME);
    s && (i = e.getLanguageIdByMimeType(s));
  } else {
    if (n.scheme === Mt.aiChat) return "cursor-ai";
    {
      const r = t.getModel(n);
      r && (i = r.getLanguageId());
    }
  }
  return i && i !== oR ? i : e.guessLanguageIdByFilepathOrFirstLine(n);
}
function FEn(t) {
  return t.replace(/[\s]/g, "/");
}
function yvk(t) {
  return !!(t.scheme === Mt.cursorPlan || t.path.toLowerCase().endsWith(".plan.md"));
}
var RJp,
  NB = L({
    "getIconClasses.js"() {
      "use strict";

      E(), Yi(), Rr(), Sn(), b4(), fs(), na(), RJp = /(?:\/|^)(?:([^\/]+)\/)?([^\/]+)$/;
    }
  });
function zUa(t) {
  return t.replace(/\r\n|\r|\n/g, "");
}