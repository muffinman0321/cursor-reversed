var eUa,
  tUa,
  cZp,
  uZp,
  dZp,
  nUa,
  iUa,
  hZp,
  pZp,
  mZp,
  fZp,
  gZp,
  vZp,
  _Zp,
  bZp,
  yZp,
  SZp,
  kZp,
  wZp,
  CZp,
  rUa,
  m0i,
  IFe,
  TZp,
  EZp,
  IEn,
  IZp,
  sUa,
  oUa,
  OXr,
  aUa,
  xZp,
  oqe,
  AZp = L({
    "findWidget.js"() {
      "use strict";

      E(), qn(), gD(), N6e(), w0e(), MY(), Xn(), vs(), bi(), qt(), Oa(), Ve(), Ri(), Da(), Fgk(), Js(), hCt(), Lt(), h0i(), LXr(), Ip(), v_(), jl(), na(), SE(), Eo(), pM(), lR(), eUa = Xa("find-collapsed", yt.chevronRight, D(1092, null)), tUa = Xa("find-expanded", yt.chevronDown, D(1093, null)), cZp = Xa("find-selection", yt.selection, D(1094, null)), uZp = Xa("find-replace", yt.replace, D(1095, null)), dZp = Xa("find-replace-all", yt.replaceAll, D(1096, null)), nUa = Xa("find-previous-match", yt.arrowUp, D(1097, null)), iUa = Xa("find-next-match", yt.arrowDown, D(1098, null)), hZp = D(1099, null), pZp = D(1100, null), mZp = D(1101, null), fZp = D(1102, null), gZp = D(1103, null), vZp = D(1104, null), _Zp = D(1105, null), bZp = D(1106, null), yZp = D(1107, null), SZp = D(1108, null), kZp = D(1109, null), wZp = D(1110, null), CZp = D(1111, null, fot), rUa = D(1112, null), m0i = D(1113, null), IFe = 419, TZp = 275, EZp = TZp - 54, IEn = 69, IZp = 33, sUa = "ctrlEnterReplaceAll.windows.donotask", oUa = vr ? dt.WinCtrl : dt.CtrlCmd, OXr = class {
        constructor(t) {
          this.afterLineNumber = t, this.heightInPx = IZp, this.suppressMouseDown = !1, this.domNode = document.createElement("div"), this.domNode.className = "dock-find-viewzone";
        }
      }, aUa = class ndy extends S4 {
        constructor(e, n, i, r, s, o, a, l, c, u, d, h) {
          super(), this._hoverService = u, this._findWidgetSearchHistory = d, this._replaceWidgetHistory = h, this._cachedHeight = null, this._onDidChangeHeight = this._register(new Ze()), this.onDidChangeHeight = this._onDidChangeHeight.event, this._revealTimeouts = [], this._codeEditor = e, this._controller = n, this._state = i, this._contextViewProvider = r, this._keybindingService = s, this._contextKeyService = o, this._storageService = l, this._notificationService = c, this._ctrlEnterReplaceAllWarningPrompted = !!l.getBoolean(sUa, 0), this._isVisible = !1, this._isReplaceVisible = !1, this._ignoreChangeEvent = !1, this._updateHistoryDelayer = new OI(500), this._register(On(() => this._updateHistoryDelayer.cancel())), this._register(this._state.onFindReplaceStateChange(p => this._onStateChanged(p))), this._buildDomNode(), this._updateButtons(), this._tryUpdateWidgetWidth(), this._findInput.inputBox.layout(), this._register(this._codeEditor.onDidChangeConfiguration(p => {
            if (p.hasChanged(96) && (this._codeEditor.getOption(96) && this._state.change({
              isReplaceRevealed: !1
            }, !1), this._updateButtons()), p.hasChanged(151) && this._tryUpdateWidgetWidth(), p.hasChanged(2) && this.updateAccessibilitySupport(), p.hasChanged(43)) {
              const f = this._codeEditor.getOption(43).loop;
              this._state.change({
                loop: f
              }, !1);
              const g = this._codeEditor.getOption(43).addExtraSpaceOnTop;
              g && !this._viewZone && (this._viewZone = new OXr(0), this._showViewZone()), !g && this._viewZone && this._removeViewZone();
            }
          })), this.updateAccessibilitySupport(), this._register(this._codeEditor.onDidChangeCursorSelection(() => {
            this._isVisible && this._updateToggleSelectionFindButton();
          })), this._register(this._codeEditor.onDidFocusEditorWidget(async () => {
            if (this._isVisible) {
              const p = await this._controller.getGlobalBufferTerm();
              p && p !== this._state.searchString && (this._state.change({
                searchString: p
              }, !1), this._findInput.select());
            }
          })), this._findInputFocused = nqt.bindTo(o), this._findFocusTracker = this._register(U3(this._findInput.inputBox.inputElement)), this._register(this._findFocusTracker.onDidFocus(() => {
            this._findInputFocused.set(!0), this._updateSearchScope();
          })), this._register(this._findFocusTracker.onDidBlur(() => {
            this._findInputFocused.set(!1);
          })), this._replaceInputFocused = RXr.bindTo(o), this._replaceFocusTracker = this._register(U3(this._replaceInput.inputBox.inputElement)), this._register(this._replaceFocusTracker.onDidFocus(() => {
            this._replaceInputFocused.set(!0), this._updateSearchScope();
          })), this._register(this._replaceFocusTracker.onDidBlur(() => {
            this._replaceInputFocused.set(!1);
          })), this._codeEditor.addOverlayWidget(this), this._codeEditor.getOption(43).addExtraSpaceOnTop && (this._viewZone = new OXr(0)), this._register(this._codeEditor.onDidChangeModel(() => {
            this._isVisible && (this._viewZoneId = void 0);
          })), this._register(this._codeEditor.onDidScrollChange(p => {
            if (p.scrollTopChanged) {
              this._layoutViewZone();
              return;
            }
            setTimeout(() => {
              this._layoutViewZone();
            }, 0);
          }));
        }
        getId() {
          return ndy.ID;
        }
        getDomNode() {
          return this._domNode;
        }
        getPosition() {
          return this._isVisible ? {
            preference: 0
          } : null;
        }
        _onStateChanged(e) {
          if (e.searchString) {
            try {
              this._ignoreChangeEvent = !0, this._findInput.setValue(this._state.searchString);
            } finally {
              this._ignoreChangeEvent = !1;
            }
            this._updateButtons();
          }
          if (e.replaceString && (this._replaceInput.inputBox.value = this._state.replaceString), e.isRevealed && (this._state.isRevealed ? this._reveal() : this._hide(!0)), e.isReplaceRevealed && (this._state.isReplaceRevealed ? !this._codeEditor.getOption(96) && !this._isReplaceVisible && (this._isReplaceVisible = !0, this._replaceInput.width = Bj(this._findInput.domNode), this._updateButtons(), this._replaceInput.inputBox.layout()) : this._isReplaceVisible && (this._isReplaceVisible = !1, this._updateButtons())), (e.isRevealed || e.isReplaceRevealed) && (this._state.isRevealed || this._state.isReplaceRevealed) && this._tryUpdateHeight() && this._showViewZone(), e.isRegex && this._findInput.setRegex(this._state.isRegex), e.wholeWord && this._findInput.setWholeWords(this._state.wholeWord), e.matchCase && this._findInput.setCaseSensitive(this._state.matchCase), e.preserveCase && this._replaceInput.setPreserveCase(this._state.preserveCase), e.searchScope && (this._state.searchScope ? this._toggleSelectionFind.checked = !0 : this._toggleSelectionFind.checked = !1, this._updateToggleSelectionFindButton()), e.searchString || e.matchesCount || e.matchesPosition) {
            const n = this._state.searchString.length > 0 && this._state.matchesCount === 0;
            this._domNode.classList.toggle("no-results", n), this._updateMatchesCount(), this._updateButtons();
          }
          (e.searchString || e.currentMatch) && this._layoutViewZone(), e.updateHistory && this._delayedUpdateHistory(), e.loop && this._updateButtons();
        }
        _delayedUpdateHistory() {
          this._updateHistoryDelayer.trigger(this._updateHistory.bind(this)).then(void 0, Sr);
        }
        _updateHistory() {
          this._state.searchString && this._findInput.inputBox.addToHistory(), this._state.replaceString && this._replaceInput.inputBox.addToHistory();
        }
        _updateMatchesCount() {
          this._matchesCount.style.minWidth = IEn + "px", this._state.matchesCount >= fot ? this._matchesCount.title = CZp : this._matchesCount.title = "";
          let e;
          if (this._state.matchesCount > 0) {
            let n = String(this._state.matchesCount);
            this._state.matchesCount >= fot && (n += "+");
            let i = String(this._state.matchesPosition);
            i === "0" && (i = "?"), e = gY(rUa, i, n);
          } else e = m0i;
          this._matchesCount.textContent !== e && (this._matchesCount.firstChild?.remove(), this._matchesCount.appendChild(document.createTextNode(e))), R8(this._getAriaLabel(e, this._state.currentMatch, this._state.searchString)), IEn = Math.max(IEn, this._matchesCount.clientWidth);
        }
        _getAriaLabel(e, n, i) {
          if (e === m0i) return i === "" ? D(1114, null, e) : D(1115, null, e, i);
          if (n) {
            const r = D(1116, null, e, i, n.startLineNumber + ":" + n.startColumn),
              s = this._codeEditor.getModel();
            if (s && n.startLineNumber <= s.getLineCount() && n.startLineNumber >= 1) {
              const o = Math.min(s.getLineMaxColumn(n.startLineNumber), FIr + 1);
              return `${s.getValueInRange(new zt(n.startLineNumber, 1, n.startLineNumber, o))}, ${r}`;
            }
            return r;
          }
          return D(1117, null, e, i);
        }
        _updateToggleSelectionFindButton() {
          const e = this._codeEditor.getSelection(),
            n = e ? e.startLineNumber !== e.endLineNumber || e.startColumn !== e.endColumn : !1,
            i = this._toggleSelectionFind.checked;
          this._isVisible && (i || n) ? this._toggleSelectionFind.enable() : this._toggleSelectionFind.disable();
        }
        _updateButtons() {
          this._findInput.setEnabled(this._isVisible), this._replaceInput.setEnabled(this._isVisible && this._isReplaceVisible), this._updateToggleSelectionFindButton(), this._closeBtn.setEnabled(this._isVisible);
          const e = this._state.searchString.length > 0,
            n = !!this._state.matchesCount;
          this._prevBtn.setEnabled(this._isVisible && e && n && this._state.canNavigateBack()), this._nextBtn.setEnabled(this._isVisible && e && n && this._state.canNavigateForward()), this._replaceBtn.setEnabled(this._isVisible && this._isReplaceVisible && e), this._replaceAllBtn.setEnabled(this._isVisible && this._isReplaceVisible && e), this._domNode.classList.toggle("replaceToggled", this._isReplaceVisible), this._toggleReplaceBtn.setExpanded(this._isReplaceVisible);
          const i = !this._codeEditor.getOption(96);
          this._toggleReplaceBtn.setEnabled(this._isVisible && i);
        }
        _reveal() {
          if (this._revealTimeouts.forEach(e => {
            clearTimeout(e);
          }), this._revealTimeouts = [], !this._isVisible) {
            this._isVisible = !0;
            const e = this._codeEditor.getSelection();
            switch (this._codeEditor.getOption(43).autoFindInSelection) {
              case "always":
                this._toggleSelectionFind.checked = !0;
                break;
              case "never":
                this._toggleSelectionFind.checked = !1;
                break;
              case "multiline":
                {
                  const i = !!e && e.startLineNumber !== e.endLineNumber;
                  this._toggleSelectionFind.checked = i;
                  break;
                }
              default:
                break;
            }
            this._tryUpdateWidgetWidth(), this._updateButtons(), this._revealTimeouts.push(setTimeout(() => {
              this._domNode.classList.add("visible"), this._domNode.setAttribute("aria-hidden", "false");
            }, 0)), this._revealTimeouts.push(setTimeout(() => {
              this._findInput.validate();
            }, 200)), this._codeEditor.layoutOverlayWidget(this);
            let n = !0;
            if (this._codeEditor.getOption(43).seedSearchStringFromSelection && e) {
              const i = this._codeEditor.getDomNode();
              if (i) {
                const r = Ox(i),
                  s = this._codeEditor.getScrolledVisiblePosition(e.getStartPosition()),
                  o = r.left + (s ? s.left : 0),
                  a = s ? s.top : 0;
                if (this._viewZone && a < this._viewZone.heightInPx) {
                  e.endLineNumber > e.startLineNumber && (n = !1);
                  const l = f7t(this._domNode).left;
                  o > l && (n = !1);
                  const c = this._codeEditor.getScrolledVisiblePosition(e.getEndPosition());
                  r.left + (c ? c.left : 0) > l && (n = !1);
                }
              }
            }
            this._showViewZone(n);
          }
        }
        _hide(e) {
          this._revealTimeouts.forEach(n => {
            clearTimeout(n);
          }), this._revealTimeouts = [], this._isVisible && (this._isVisible = !1, this._updateButtons(), this._domNode.classList.remove("visible"), this._domNode.setAttribute("aria-hidden", "true"), this._findInput.clearMessage(), e && this._codeEditor.focus(), this._codeEditor.layoutOverlayWidget(this), this._removeViewZone());
        }
        _layoutViewZone(e) {
          if (!this._codeEditor.getOption(43).addExtraSpaceOnTop) {
            this._removeViewZone();
            return;
          }
          if (!this._isVisible) return;
          const i = this._viewZone;
          this._viewZoneId !== void 0 || !i || this._codeEditor.changeViewZones(r => {
            i.heightInPx = this._getHeight(), this._viewZoneId = r.addZone(i), this._codeEditor.setScrollTop(e || this._codeEditor.getScrollTop() + i.heightInPx);
          });
        }
        _showViewZone(e = !0) {
          if (!this._isVisible || !this._codeEditor.getOption(43).addExtraSpaceOnTop) return;
          this._viewZone === void 0 && (this._viewZone = new OXr(0));
          const i = this._viewZone;
          this._codeEditor.changeViewZones(r => {
            if (this._viewZoneId !== void 0) {
              const s = this._getHeight();
              if (s === i.heightInPx) return;
              const o = s - i.heightInPx;
              i.heightInPx = s, r.layoutZone(this._viewZoneId), e && this._codeEditor.setScrollTop(this._codeEditor.getScrollTop() + o);
              return;
            } else {
              let s = this._getHeight();
              if (s -= this._codeEditor.getOption(88).top, s <= 0) return;
              i.heightInPx = s, this._viewZoneId = r.addZone(i), e && this._codeEditor.setScrollTop(this._codeEditor.getScrollTop() + s);
            }
          });
        }
        _removeViewZone() {
          this._codeEditor.changeViewZones(e => {
            this._viewZoneId !== void 0 && (e.removeZone(this._viewZoneId), this._viewZoneId = void 0, this._viewZone && (this._codeEditor.setScrollTop(this._codeEditor.getScrollTop() - this._viewZone.heightInPx), this._viewZone = void 0));
          });
        }
        _tryUpdateWidgetWidth() {
          if (!this._isVisible || !this._domNode.isConnected) return;
          const e = this._codeEditor.getLayoutInfo();
          if (e.contentWidth <= 0) {
            this._domNode.classList.add("hiddenEditor");
            return;
          } else this._domNode.classList.contains("hiddenEditor") && this._domNode.classList.remove("hiddenEditor");
          const i = e.width,
            r = e.minimap.minimapWidth;
          let s = !1,
            o = !1,
            a = !1;
          if (this._resized && Bj(this._domNode) > IFe) {
            this._domNode.style.maxWidth = `${i - 28 - r - 15}px`, this._replaceInput.width = Bj(this._findInput.domNode);
            return;
          }
          if (IFe + 28 + r >= i && (o = !0), IFe + 28 + r - IEn >= i && (a = !0), IFe + 28 + r - IEn >= i + 50 && (s = !0), this._domNode.classList.toggle("collapsed-find-widget", s), this._domNode.classList.toggle("narrow-find-widget", a), this._domNode.classList.toggle("reduced-find-widget", o), !a && !s && (this._domNode.style.maxWidth = `${i - 28 - r - 15}px`), this._findInput.layout({
            collapsedFindWidget: s,
            narrowFindWidget: a,
            reducedFindWidget: o
          }), this._resized) {
            const l = this._findInput.inputBox.element.clientWidth;
            l > 0 && (this._replaceInput.width = l);
          } else this._isReplaceVisible && (this._replaceInput.width = Bj(this._findInput.domNode));
        }
        _getHeight() {
          let e = 0;
          return e += 4, e += this._findInput.inputBox.height + 2, this._isReplaceVisible && (e += 4, e += this._replaceInput.inputBox.height + 2), e += 4, e;
        }
        _tryUpdateHeight() {
          const e = this._getHeight();
          return this._cachedHeight !== null && this._cachedHeight === e ? !1 : (this._cachedHeight = e, this._domNode.style.height = `${e}px`, this._onDidChangeHeight.fire(e), !0);
        }
        focusFindInput() {
          this._findInput.select(), this._findInput.focus();
        }
        focusFindInputWithoutSelecting() {
          this._findInput.focus();
        }
        isActive() {
          return this._domNode.contains(Qr(this._domNode).document.activeElement);
        }
        focusReplaceInput() {
          this._replaceInput.select(), this._replaceInput.focus();
        }
        highlightFindOptions() {
          this._findInput.highlightFindOptions();
        }
        _updateSearchScope() {
          if (this._codeEditor.hasModel() && this._toggleSelectionFind.checked) {
            const e = this._codeEditor.getSelections();
            e.map(n => {
              n.endColumn === 1 && n.endLineNumber > n.startLineNumber && (n = n.setEndPosition(n.endLineNumber - 1, this._codeEditor.getModel().getLineMaxColumn(n.endLineNumber - 1)));
              const i = this._state.currentMatch;
              return n.startLineNumber !== n.endLineNumber && !zt.equalsRange(n, i) ? n : null;
            }).filter(n => !!n), e.length && this._state.change({
              searchScope: e
            }, !0);
          }
        }
        _onFindInputMouseDown(e) {
          e.middleButton && e.stopPropagation();
        }
        _onFindInputKeyDown(e) {
          const n = e.browserEvent.isComposing;
          if (e.equals(Xe.Escape) && !n) {
            if (this._keybindingService.dispatchEvent(e, e.target)) {
              e.preventDefault();
              return;
            }
            this._codeEditor.trigger("findWidget", NC.CloseFindWidgetCommand, null), e.preventDefault();
            return;
          }
          if (e.equals(oUa | Xe.Enter)) if (this._keybindingService.dispatchEvent(e, e.target)) {
            e.preventDefault();
            return;
          } else {
            this._findInput.inputBox.insertAtCursor(`
`), e.preventDefault();
            return;
          }
          if (e.equals(Xe.Tab)) {
            this._isReplaceVisible ? this._replaceInput.focus() : this._findInput.focusOnCaseSensitive(), e.preventDefault();
            return;
          }
          if (e.equals(dt.CtrlCmd | Xe.DownArrow)) {
            this._codeEditor.focus(), e.preventDefault();
            return;
          }
          if (e.equals(Xe.UpArrow)) return aZp(e, this._findInput.getValue(), this._findInput.domNode.querySelector("textarea"));
          if (e.equals(Xe.DownArrow)) return lZp(e, this._findInput.getValue(), this._findInput.domNode.querySelector("textarea"));
        }
        _onReplaceInputKeyDown(e) {
          const n = e.browserEvent.isComposing;
          if (e.equals(Xe.Escape) && !n) {
            if (this._keybindingService.dispatchEvent(e, e.target)) {
              e.preventDefault();
              return;
            }
            this._codeEditor.trigger("findWidget", NC.CloseFindWidgetCommand, null), e.preventDefault();
            return;
          }
          if (!n && e.equals(Xe.Enter)) {
            if (this._keybindingService.dispatchEvent(e, e.target)) {
              e.preventDefault();
              return;
            }
            this._codeEditor.trigger("findWidget", NC.ReplaceOneAction, null), e.preventDefault();
            return;
          }
          if (!n && vr && e.equals(dt.CtrlCmd | Xe.Enter)) {
            if (this._keybindingService.dispatchEvent(e, e.target)) {
              e.preventDefault();
              return;
            }
            this._codeEditor.trigger("findWidget", NC.ReplaceAllAction, null), e.preventDefault();
            return;
          }
          if (e.equals(oUa | Xe.Enter)) if (this._keybindingService.dispatchEvent(e, e.target)) {
            e.preventDefault();
            return;
          } else {
            La && vw && !this._ctrlEnterReplaceAllWarningPrompted && (this._notificationService.info(D(1118, null)), this._ctrlEnterReplaceAllWarningPrompted = !0, this._storageService.store(sUa, !0, 0, 0)), this._replaceInput.inputBox.insertAtCursor(`
`), e.preventDefault();
            return;
          }
          if (e.equals(Xe.Tab)) {
            this._findInput.focusOnCaseSensitive(), e.preventDefault();
            return;
          }
          if (e.equals(dt.Shift | Xe.Tab)) {
            this._findInput.focus(), e.preventDefault();
            return;
          }
          if (e.equals(dt.CtrlCmd | Xe.DownArrow)) {
            this._codeEditor.focus(), e.preventDefault();
            return;
          }
          if (e.equals(Xe.UpArrow)) return aZp(e, this._replaceInput.inputBox.value, this._replaceInput.inputBox.element.querySelector("textarea"));
          if (e.equals(Xe.DownArrow)) return lZp(e, this._replaceInput.inputBox.value, this._replaceInput.inputBox.element.querySelector("textarea"));
        }
        getVerticalSashLeft(e) {
          return 0;
        }
        _keybindingLabelFor(e) {
          const n = this._keybindingService.lookupKeybinding(e);
          return n ? ` (${n.getLabel()})` : "";
        }
        _buildDomNode() {
          const i = this._codeEditor.getOption(43).history,
            r = this._codeEditor.getOption(43).replaceHistory;
          this._findInput = this._register(new d0i(null, this._contextViewProvider, {
            width: EZp,
            label: pZp,
            placeholder: mZp,
            appendCaseSensitiveLabel: this._keybindingLabelFor(NC.ToggleCaseSensitiveCommand),
            appendWholeWordsLabel: this._keybindingLabelFor(NC.ToggleWholeWordCommand),
            appendRegexLabel: this._keybindingLabelFor(NC.ToggleRegexCommand),
            validation: h => {
              if (h.length === 0 || !this._findInput.getRegex()) return null;
              try {
                return new RegExp(h, "gu"), null;
              } catch (p) {
                return {
                  content: p.message
                };
              }
            },
            flexibleHeight: !0,
            flexibleWidth: !0,
            flexibleMaxHeight: 118,
            showCommonFindToggles: !0,
            showHistoryHint: () => p0i(this._keybindingService),
            inputBoxStyles: gRe,
            toggleStyles: CHe,
            history: i === "workspace" ? this._findWidgetSearchHistory : new Set([])
          }, this._contextKeyService)), this._findInput.setRegex(!!this._state.isRegex), this._findInput.setCaseSensitive(!!this._state.matchCase), this._findInput.setWholeWords(!!this._state.wholeWord), this._register(this._findInput.onKeyDown(h => this._onFindInputKeyDown(h))), this._register(this._findInput.inputBox.onDidChange(() => {
            this._ignoreChangeEvent || this._state.change({
              searchString: this._findInput.getValue()
            }, !0);
          })), this._register(this._findInput.onDidOptionChange(() => {
            this._state.change({
              isRegex: this._findInput.getRegex(),
              wholeWord: this._findInput.getWholeWords(),
              matchCase: this._findInput.getCaseSensitive()
            }, !0);
          })), this._register(this._findInput.onCaseSensitiveKeyDown(h => {
            h.equals(dt.Shift | Xe.Tab) && this._isReplaceVisible && (this._replaceInput.focus(), h.preventDefault());
          })), this._register(this._findInput.onRegexKeyDown(h => {
            h.equals(Xe.Tab) && this._isReplaceVisible && (this._replaceInput.focusOnPreserve(), h.preventDefault());
          })), this._register(this._findInput.inputBox.onDidHeightChange(h => {
            this._tryUpdateHeight() && this._showViewZone();
          })), n_ && this._register(this._findInput.onMouseDown(h => this._onFindInputMouseDown(h))), this._matchesCount = document.createElement("div"), this._matchesCount.className = "matchesCount", this._updateMatchesCount();
          const s = this._register(yHe());
          this._prevBtn = this._register(new oqe({
            label: fZp + this._keybindingLabelFor(NC.PreviousMatchFindAction),
            icon: nUa,
            hoverDelegate: s,
            onTrigger: () => {
              Pd(this._codeEditor.getAction(NC.PreviousMatchFindAction)).run().then(void 0, Sr);
            }
          }, this._hoverService)), this._nextBtn = this._register(new oqe({
            label: gZp + this._keybindingLabelFor(NC.NextMatchFindAction),
            icon: iUa,
            hoverDelegate: s,
            onTrigger: () => {
              Pd(this._codeEditor.getAction(NC.NextMatchFindAction)).run().then(void 0, Sr);
            }
          }, this._hoverService));
          const o = document.createElement("div");
          o.className = "find-part", o.appendChild(this._findInput.domNode);
          const a = document.createElement("div");
          a.className = "find-actions", o.appendChild(a), a.appendChild(this._matchesCount), a.appendChild(this._prevBtn.domNode), a.appendChild(this._nextBtn.domNode), this._toggleSelectionFind = this._register(new fhe({
            icon: cZp,
            title: vZp + this._keybindingLabelFor(NC.ToggleSearchScopeCommand),
            isChecked: !1,
            hoverDelegate: s,
            inputActiveOptionBackground: tl(U7t),
            inputActiveOptionBorder: tl(l_n),
            inputActiveOptionForeground: tl(c_n)
          })), this._register(this._toggleSelectionFind.onChange(() => {
            if (this._toggleSelectionFind.checked) {
              if (this._codeEditor.hasModel()) {
                let h = this._codeEditor.getSelections();
                h = h.map(p => (p.endColumn === 1 && p.endLineNumber > p.startLineNumber && (p = p.setEndPosition(p.endLineNumber - 1, this._codeEditor.getModel().getLineMaxColumn(p.endLineNumber - 1))), p.isEmpty() ? null : p)).filter(p => !!p), h.length && this._state.change({
                  searchScope: h
                }, !0);
              }
            } else this._state.change({
              searchScope: null
            }, !0);
          })), a.appendChild(this._toggleSelectionFind.domNode), this._closeBtn = this._register(new oqe({
            label: _Zp + this._keybindingLabelFor(NC.CloseFindWidgetCommand),
            icon: g2r,
            hoverDelegate: s,
            onTrigger: () => {
              this._state.change({
                isRevealed: !1,
                searchScope: null
              }, !1);
            },
            onKeyDown: h => {
              h.equals(Xe.Tab) && this._isReplaceVisible && (this._replaceBtn.isEnabled() ? this._replaceBtn.focus() : this._codeEditor.focus(), h.preventDefault());
            }
          }, this._hoverService)), this._replaceInput = this._register(new NXr(null, void 0, {
            label: bZp,
            placeholder: yZp,
            appendPreserveCaseLabel: this._keybindingLabelFor(NC.TogglePreserveCaseCommand),
            history: r === "workspace" ? this._replaceWidgetHistory : new Set([]),
            flexibleHeight: !0,
            flexibleWidth: !0,
            flexibleMaxHeight: 118,
            showHistoryHint: () => p0i(this._keybindingService),
            inputBoxStyles: gRe,
            toggleStyles: CHe
          }, this._contextKeyService, !0)), this._replaceInput.setPreserveCase(!!this._state.preserveCase), this._register(this._replaceInput.onKeyDown(h => this._onReplaceInputKeyDown(h))), this._register(this._replaceInput.inputBox.onDidChange(() => {
            this._state.change({
              replaceString: this._replaceInput.inputBox.value
            }, !1);
          })), this._register(this._replaceInput.inputBox.onDidHeightChange(h => {
            this._isReplaceVisible && this._tryUpdateHeight() && this._showViewZone();
          })), this._register(this._replaceInput.onDidOptionChange(() => {
            this._state.change({
              preserveCase: this._replaceInput.getPreserveCase()
            }, !0);
          })), this._register(this._replaceInput.onPreserveCaseKeyDown(h => {
            h.equals(Xe.Tab) && (this._prevBtn.isEnabled() ? this._prevBtn.focus() : this._nextBtn.isEnabled() ? this._nextBtn.focus() : this._toggleSelectionFind.enabled ? this._toggleSelectionFind.focus() : this._closeBtn.isEnabled() && this._closeBtn.focus(), h.preventDefault());
          }));
          const l = this._register(yHe());
          this._replaceBtn = this._register(new oqe({
            label: SZp + this._keybindingLabelFor(NC.ReplaceOneAction),
            icon: uZp,
            hoverDelegate: l,
            onTrigger: () => {
              this._controller.replace();
            },
            onKeyDown: h => {
              h.equals(dt.Shift | Xe.Tab) && (this._closeBtn.focus(), h.preventDefault());
            }
          }, this._hoverService)), this._replaceAllBtn = this._register(new oqe({
            label: kZp + this._keybindingLabelFor(NC.ReplaceAllAction),
            icon: dZp,
            hoverDelegate: l,
            onTrigger: () => {
              this._controller.replaceAll();
            }
          }, this._hoverService));
          const c = document.createElement("div");
          c.className = "replace-part", c.appendChild(this._replaceInput.domNode);
          const u = document.createElement("div");
          u.className = "replace-actions", c.appendChild(u), u.appendChild(this._replaceBtn.domNode), u.appendChild(this._replaceAllBtn.domNode), this._toggleReplaceBtn = this._register(new oqe({
            label: wZp,
            className: "codicon toggle left",
            onTrigger: () => {
              this._state.change({
                isReplaceRevealed: !this._isReplaceVisible
              }, !1), this._isReplaceVisible && (this._replaceInput.width = Bj(this._findInput.domNode), this._replaceInput.inputBox.layout()), this._showViewZone();
            }
          }, this._hoverService)), this._toggleReplaceBtn.setExpanded(this._isReplaceVisible), this._domNode = document.createElement("div"), this._domNode.className = "editor-widget find-widget", this._domNode.setAttribute("aria-hidden", "true"), this._domNode.ariaLabel = hZp, this._domNode.role = "dialog", this._domNode.style.width = `${IFe}px`, this._domNode.appendChild(this._toggleReplaceBtn.domNode), this._domNode.appendChild(o), this._domNode.appendChild(this._closeBtn.domNode), this._domNode.appendChild(c), this._resizeSash = this._register(new A6e(this._domNode, this, {
            orientation: D_.VERTICAL,
            size: 2
          })), this._resized = !1;
          let d = IFe;
          this._register(this._resizeSash.onDidStart(() => {
            d = Bj(this._domNode);
          })), this._register(this._resizeSash.onDidChange(h => {
            this._resized = !0;
            const p = d + h.startX - h.currentX;
            if (p < IFe) return;
            const f = parseFloat(Dyt(this._domNode).maxWidth) || 0;
            p > f || (this._domNode.style.width = `${p}px`, this._isReplaceVisible && (this._replaceInput.width = Bj(this._findInput.domNode)), this._findInput.inputBox.layout(), this._tryUpdateHeight());
          })), this._register(this._resizeSash.onDidReset(() => {
            const h = Bj(this._domNode);
            if (h < IFe) return;
            let p = IFe;
            if (!this._resized || h === IFe) {
              const f = this._codeEditor.getLayoutInfo();
              p = f.width - 28 - f.minimap.minimapWidth - 15, this._resized = !0;
            }
            this._domNode.style.width = `${p}px`, this._isReplaceVisible && (this._replaceInput.width = Bj(this._findInput.domNode)), this._findInput.inputBox.layout();
          }));
        }
        updateAccessibilitySupport() {
          const e = this._codeEditor.getOption(2);
          this._findInput.setFocusInputOnOptionClick(e !== 2);
        }
        getViewState() {
          let e = !1;
          return this._viewZone && this._viewZoneId && (e = this._viewZone.heightInPx > this._codeEditor.getScrollTop()), {
            widgetViewZoneVisible: e,
            scrollTop: this._codeEditor.getScrollTop()
          };
        }
        setViewState(e) {
          e && e.widgetViewZoneVisible && this._layoutViewZone(e.scrollTop);
        }
      }, aUa.ID = "editor.contrib.findWidget", xZp = aUa, oqe = class extends S4 {
        constructor(t, e) {
          super(), this._opts = t;
          let n = "button";
          this._opts.className && (n = n + " " + this._opts.className), this._opts.icon && (n = n + " " + ni.asClassName(this._opts.icon)), this._domNode = document.createElement("div"), this._domNode.tabIndex = 0, this._domNode.className = n, this._domNode.setAttribute("role", "button"), this._domNode.setAttribute("aria-label", this._opts.label), this._register(e.setupManagedHover(t.hoverDelegate ?? m2("element"), this._domNode, this._opts.label)), this.onclick(this._domNode, i => {
            this._opts.onTrigger(), i.preventDefault();
          }), this.onkeydown(this._domNode, i => {
            if (i.equals(Xe.Space) || i.equals(Xe.Enter)) {
              this._opts.onTrigger(), i.preventDefault();
              return;
            }
            this._opts.onKeyDown?.(i);
          });
        }
        get domNode() {
          return this._domNode;
        }
        isEnabled() {
          return this._domNode.tabIndex >= 0;
        }
        focus() {
          this._domNode.focus();
        }
        setEnabled(t) {
          this._domNode.classList.toggle("disabled", !t), this._domNode.setAttribute("aria-disabled", String(!t)), this._domNode.tabIndex = t ? 0 : -1;
        }
        setExpanded(t) {
          this._domNode.setAttribute("aria-expanded", String(!!t)), t ? (this._domNode.classList.remove(...ni.asClassNameArray(eUa)), this._domNode.classList.add(...ni.asClassNameArray(tUa))) : (this._domNode.classList.remove(...ni.asClassNameArray(tUa)), this._domNode.classList.add(...ni.asClassNameArray(eUa)));
        }
      }, Yte((t, e) => {
        const n = t.getColor(pnt);
        n && e.addRule(`.monaco-editor .findMatch { border: 1px ${JAe(t.type) ? "dotted" : "solid"} ${n}; box-sizing: border-box; }`);
        const i = t.getColor(WZd);
        i && e.addRule(`.monaco-editor .findScope { border: 1px ${JAe(t.type) ? "dashed" : "solid"} ${i}; }`);
        const r = t.getColor(Id);
        r && e.addRule(`.monaco-editor .find-widget { border: 1px solid ${r}; }`);
        const s = t.getColor(jZd);
        s && e.addRule(`.monaco-editor .findMatchInline { color: ${s}; }`);
        const o = t.getColor($Zd);
        o && e.addRule(`.monaco-editor .currentFindMatchInline { color: ${o}; }`);
      });
    }
  }),
  J2e,
  Ugk = L({
    "findWidgetSearchHistory.js"() {
      "use strict";

      E(), qt(), er(), J2e = class {
        constructor(t) {
          this.storageService = t, this.inMemoryValues = new Set(), this._onDidChangeEmitter = new Ze(), this.onDidChange = this._onDidChangeEmitter.event, this.load();
        }
        static getOrCreate(t) {
          return J2e._instance || (J2e._instance = new J2e(t)), J2e._instance;
        }
        delete(t) {
          const e = this.inMemoryValues.delete(t);
          return this.save(), e;
        }
        add(t) {
          return this.inMemoryValues.add(t), this.save(), this;
        }
        has(t) {
          return this.inMemoryValues.has(t);
        }
        clear() {
          this.inMemoryValues.clear(), this.save();
        }
        forEach(t, e) {
          return this.load(), this.inMemoryValues.forEach(t);
        }
        replace(t) {
          this.inMemoryValues = new Set(t), this.save();
        }
        load() {
          let t;
          const e = this.storageService.get(J2e.FIND_HISTORY_KEY, 1);
          if (e) try {
            t = JSON.parse(e);
          } catch {}
          this.inMemoryValues = new Set(t || []);
        }
        save() {
          const t = [];
          return this.inMemoryValues.forEach(e => t.push(e)), new Promise(e => {
            this.storageService.store(J2e.FIND_HISTORY_KEY, JSON.stringify(t), 1, 0), this._onDidChangeEmitter.fire(t), e();
          });
        }
      }, J2e.FIND_HISTORY_KEY = "workbench.find.history", J2e._instance = null, J2e = Ae([F(0, yi)], J2e);
    }
  }),
  ePe,
  jgk = L({
    "replaceWidgetHistory.js"() {
      "use strict";

      E(), qt(), er(), ePe = class {
        constructor(t) {
          this.storageService = t, this.inMemoryValues = new Set(), this._onDidChangeEmitter = new Ze(), this.onDidChange = this._onDidChangeEmitter.event, this.load();
        }
        static getOrCreate(t) {
          return ePe._instance || (ePe._instance = new ePe(t)), ePe._instance;
        }
        delete(t) {
          const e = this.inMemoryValues.delete(t);
          return this.save(), e;
        }
        add(t) {
          return this.inMemoryValues.add(t), this.save(), this;
        }
        has(t) {
          return this.inMemoryValues.has(t);
        }
        clear() {
          this.inMemoryValues.clear(), this.save();
        }
        forEach(t, e) {
          return this.load(), this.inMemoryValues.forEach(t);
        }
        replace(t) {
          this.inMemoryValues = new Set(t), this.save();
        }
        load() {
          let t;
          const e = this.storageService.get(ePe.FIND_HISTORY_KEY, 1);
          if (e) try {
            t = JSON.parse(e);
          } catch {}
          this.inMemoryValues = new Set(t || []);
        }
        save() {
          const t = [];
          return this.inMemoryValues.forEach(e => t.push(e)), new Promise(e => {
            this.storageService.store(ePe.FIND_HISTORY_KEY, JSON.stringify(t), 1, 0), this._onDidChangeEmitter.fire(t), e();
          });
        }
      }, ePe.FIND_HISTORY_KEY = "workbench.replace.history", ePe._instance = null, ePe = Ae([F(0, yi)], ePe);
    }
  });