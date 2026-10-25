var kXs,
  wXs,
  CXs,
  TXs,
  EXs,
  PHi,
  LHi,
  P5u,
  L5u,
  N5u,
  O5u,
  F5u,
  B5u,
  U5u,
  $5u,
  H5u,
  W5u,
  G5u,
  j5u,
  V5u,
  NHi,
  nwt,
  Z1e,
  q5u,
  z5u,
  FWt,
  K5u,
  IXs,
  xXs,
  OHi,
  AXs,
  Y5u,
  iZ,
  FHi = W({
    "findWidget.js"() {
      "use strict";

      I(), Jt(), gS(), $U(), UY(), QO(), gn(), Si(), ii(), Ct(), Hr(), we(), qn(), Ls(), i7v(), rr(), a8e(), ut(), X1e(), OWt(), oc(), hh(), us(), Ar(), yC(), Ir(), rf(), Ff(), kXs = Fi("find-collapsed", Oe.chevronRight, k(1092, null)), wXs = Fi("find-expanded", Oe.chevronDown, k(1093, null)), CXs = Fi("find-selection", Oe.selection, k(1094, null)), TXs = Fi("find-replace", Oe.replace, k(1095, null)), EXs = Fi("find-replace-all", Oe.replaceAll, k(1096, null)), PHi = Fi("find-previous-match", Oe.arrowUp, k(1097, null)), LHi = Fi("find-next-match", Oe.arrowDown, k(1098, null)), P5u = k(1099, null), L5u = k(1100, null), N5u = k(1101, null), O5u = k(1102, null), F5u = k(1103, null), B5u = k(1104, null), U5u = k(1105, null), $5u = k(1106, null), H5u = k(1107, null), W5u = k(1108, null), G5u = k(1109, null), j5u = k(1110, null), V5u = k(1111, null, rLe), NHi = k(1112, null), nwt = k(1113, null), Z1e = 419, q5u = 275, z5u = q5u - 54, FWt = 69, K5u = 33, IXs = "ctrlEnterReplaceAll.windows.donotask", xXs = Di ? Me.WinCtrl : Me.CtrlCmd, OHi = class {
        constructor(e) {
          this.afterLineNumber = e, this.heightInPx = K5u, this.suppressMouseDown = !1, this.domNode = document.createElement("div"), this.domNode.className = "dock-find-viewzone";
        }
      }, AXs = class RXm extends mR {
        constructor(t, n, i, r, s, o, a, c, l, u, h, p) {
          super(), this._hoverService = u, this._findWidgetSearchHistory = h, this._replaceWidgetHistory = p, this._cachedHeight = null, this._onDidChangeHeight = this._register(new be()), this.onDidChangeHeight = this._onDidChangeHeight.event, this._revealTimeouts = [], this._codeEditor = t, this._controller = n, this._state = i, this._contextViewProvider = r, this._keybindingService = s, this._contextKeyService = o, this._storageService = c, this._notificationService = l, this._ctrlEnterReplaceAllWarningPrompted = !!c.getBoolean(IXs, 0), this._isVisible = !1, this._isReplaceVisible = !1, this._ignoreChangeEvent = !1, this._updateHistoryDelayer = new bg(500), this._register(en(() => this._updateHistoryDelayer.cancel())), this._register(this._state.onFindReplaceStateChange(g => this._onStateChanged(g))), this._buildDomNode(), this._updateButtons(), this._tryUpdateWidgetWidth(), this._findInput.inputBox.layout(), this._register(this._codeEditor.onDidChangeConfiguration(g => {
            if (g.hasChanged(96) && (this._codeEditor.getOption(96) && this._state.change({
              isReplaceRevealed: !1
            }, !1), this._updateButtons()), g.hasChanged(151) && this._tryUpdateWidgetWidth(), g.hasChanged(2) && this.updateAccessibilitySupport(), g.hasChanged(43)) {
              const f = this._codeEditor.getOption(43).loop;
              this._state.change({
                loop: f
              }, !1);
              const v = this._codeEditor.getOption(43).addExtraSpaceOnTop;
              v && !this._viewZone && (this._viewZone = new OHi(0), this._showViewZone()), !v && this._viewZone && this._removeViewZone();
            }
          })), this.updateAccessibilitySupport(), this._register(this._codeEditor.onDidChangeCursorSelection(() => {
            this._isVisible && this._updateToggleSelectionFindButton();
          })), this._register(this._codeEditor.onDidFocusEditorWidget(async () => {
            if (this._isVisible) {
              const g = await this._controller.getGlobalBufferTerm();
              g && g !== this._state.searchString && (this._state.change({
                searchString: g
              }, !1), this._findInput.select());
            }
          })), this._findInputFocused = CLn.bindTo(o), this._findFocusTracker = this._register(uw(this._findInput.inputBox.inputElement)), this._register(this._findFocusTracker.onDidFocus(() => {
            this._findInputFocused.set(!0), this._updateSearchScope();
          })), this._register(this._findFocusTracker.onDidBlur(() => {
            this._findInputFocused.set(!1);
          })), this._replaceInputFocused = xHi.bindTo(o), this._replaceFocusTracker = this._register(uw(this._replaceInput.inputBox.inputElement)), this._register(this._replaceFocusTracker.onDidFocus(() => {
            this._replaceInputFocused.set(!0), this._updateSearchScope();
          })), this._register(this._replaceFocusTracker.onDidBlur(() => {
            this._replaceInputFocused.set(!1);
          })), this._codeEditor.addOverlayWidget(this), this._codeEditor.getOption(43).addExtraSpaceOnTop && (this._viewZone = new OHi(0)), this._register(this._codeEditor.onDidChangeModel(() => {
            this._isVisible && (this._viewZoneId = void 0);
          })), this._register(this._codeEditor.onDidScrollChange(g => {
            if (g.scrollTopChanged) {
              this._layoutViewZone();
              return;
            }
            setTimeout(() => {
              this._layoutViewZone();
            }, 0);
          }));
        }
        getId() {
          return RXm.ID;
        }
        getDomNode() {
          return this._domNode;
        }
        getPosition() {
          return this._isVisible ? {
            preference: 0
          } : null;
        }
        _onStateChanged(t) {
          if (t.searchString) {
            try {
              this._ignoreChangeEvent = !0, this._findInput.setValue(this._state.searchString);
            } finally {
              this._ignoreChangeEvent = !1;
            }
            this._updateButtons();
          }
          if (t.replaceString && (this._replaceInput.inputBox.value = this._state.replaceString), t.isRevealed && (this._state.isRevealed ? this._reveal() : this._hide(!0)), t.isReplaceRevealed && (this._state.isReplaceRevealed ? !this._codeEditor.getOption(96) && !this._isReplaceVisible && (this._isReplaceVisible = !0, this._replaceInput.width = $P(this._findInput.domNode), this._updateButtons(), this._replaceInput.inputBox.layout()) : this._isReplaceVisible && (this._isReplaceVisible = !1, this._updateButtons())), (t.isRevealed || t.isReplaceRevealed) && (this._state.isRevealed || this._state.isReplaceRevealed) && this._tryUpdateHeight() && this._showViewZone(), t.isRegex && this._findInput.setRegex(this._state.isRegex), t.wholeWord && this._findInput.setWholeWords(this._state.wholeWord), t.matchCase && this._findInput.setCaseSensitive(this._state.matchCase), t.preserveCase && this._replaceInput.setPreserveCase(this._state.preserveCase), t.searchScope && (this._state.searchScope ? this._toggleSelectionFind.checked = !0 : this._toggleSelectionFind.checked = !1, this._updateToggleSelectionFindButton()), t.searchString || t.matchesCount || t.matchesPosition) {
            const n = this._state.searchString.length > 0 && this._state.matchesCount === 0;
            this._domNode.classList.toggle("no-results", n), this._updateMatchesCount(), this._updateButtons();
          }
          (t.searchString || t.currentMatch) && this._layoutViewZone(), t.updateHistory && this._delayedUpdateHistory(), t.loop && this._updateButtons();
        }
        _delayedUpdateHistory() {
          this._updateHistoryDelayer.trigger(this._updateHistory.bind(this)).then(void 0, Vr);
        }
        _updateHistory() {
          this._state.searchString && this._findInput.inputBox.addToHistory(), this._state.replaceString && this._replaceInput.inputBox.addToHistory();
        }
        _updateMatchesCount() {
          this._matchesCount.style.minWidth = FWt + "px", this._state.matchesCount >= rLe ? this._matchesCount.title = V5u : this._matchesCount.title = "";
          let t;
          if (this._state.matchesCount > 0) {
            let n = String(this._state.matchesCount);
            this._state.matchesCount >= rLe && (n += "+");
            let i = String(this._state.matchesPosition);
            i === "0" && (i = "?"), t = GO(NHi, i, n);
          } else t = nwt;
          this._matchesCount.textContent !== t && (this._matchesCount.firstChild?.remove(), this._matchesCount.appendChild(document.createTextNode(t))), Gy(this._getAriaLabel(t, this._state.currentMatch, this._state.searchString)), FWt = Math.max(FWt, this._matchesCount.clientWidth);
        }
        _getAriaLabel(t, n, i) {
          if (t === nwt) return i === "" ? k(1114, null, t) : k(1115, null, t, i);
          if (n) {
            const r = k(1116, null, t, i, n.startLineNumber + ":" + n.startColumn),
              s = this._codeEditor.getModel();
            if (s && n.startLineNumber <= s.getLineCount() && n.startLineNumber >= 1) {
              const o = Math.min(s.getLineMaxColumn(n.startLineNumber), VSi + 1);
              return `${s.getValueInRange(new _t(n.startLineNumber, 1, n.startLineNumber, o))}, ${r}`;
            }
            return r;
          }
          return k(1117, null, t, i);
        }
        _updateToggleSelectionFindButton() {
          const t = this._codeEditor.getSelection(),
            n = t ? t.startLineNumber !== t.endLineNumber || t.startColumn !== t.endColumn : !1,
            i = this._toggleSelectionFind.checked;
          this._isVisible && (i || n) ? this._toggleSelectionFind.enable() : this._toggleSelectionFind.disable();
        }
        _updateButtons() {
          this._findInput.setEnabled(this._isVisible), this._replaceInput.setEnabled(this._isVisible && this._isReplaceVisible), this._updateToggleSelectionFindButton(), this._closeBtn.setEnabled(this._isVisible);
          const t = this._state.searchString.length > 0,
            n = !!this._state.matchesCount;
          this._prevBtn.setEnabled(this._isVisible && t && n && this._state.canNavigateBack()), this._nextBtn.setEnabled(this._isVisible && t && n && this._state.canNavigateForward()), this._replaceBtn.setEnabled(this._isVisible && this._isReplaceVisible && t), this._replaceAllBtn.setEnabled(this._isVisible && this._isReplaceVisible && t), this._domNode.classList.toggle("replaceToggled", this._isReplaceVisible), this._toggleReplaceBtn.setExpanded(this._isReplaceVisible);
          const i = !this._codeEditor.getOption(96);
          this._toggleReplaceBtn.setEnabled(this._isVisible && i);
        }
        _reveal() {
          if (this._revealTimeouts.forEach(t => {
            clearTimeout(t);
          }), this._revealTimeouts = [], !this._isVisible) {
            this._isVisible = !0;
            const t = this._codeEditor.getSelection();
            switch (this._codeEditor.getOption(43).autoFindInSelection) {
              case "always":
                this._toggleSelectionFind.checked = !0;
                break;
              case "never":
                this._toggleSelectionFind.checked = !1;
                break;
              case "multiline":
                {
                  const i = !!t && t.startLineNumber !== t.endLineNumber;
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
            if (this._codeEditor.getOption(43).seedSearchStringFromSelection && t) {
              const i = this._codeEditor.getDomNode();
              if (i) {
                const r = Nk(i),
                  s = this._codeEditor.getScrolledVisiblePosition(t.getStartPosition()),
                  o = r.left + (s ? s.left : 0),
                  a = s ? s.top : 0;
                if (this._viewZone && a < this._viewZone.heightInPx) {
                  t.endLineNumber > t.startLineNumber && (n = !1);
                  const c = Dgt(this._domNode).left;
                  o > c && (n = !1);
                  const l = this._codeEditor.getScrolledVisiblePosition(t.getEndPosition());
                  r.left + (l ? l.left : 0) > c && (n = !1);
                }
              }
            }
            this._showViewZone(n);
          }
        }
        _hide(t) {
          this._revealTimeouts.forEach(n => {
            clearTimeout(n);
          }), this._revealTimeouts = [], this._isVisible && (this._isVisible = !1, this._updateButtons(), this._domNode.classList.remove("visible"), this._domNode.setAttribute("aria-hidden", "true"), this._findInput.clearMessage(), t && this._codeEditor.focus(), this._codeEditor.layoutOverlayWidget(this), this._removeViewZone());
        }
        _layoutViewZone(t) {
          if (!this._codeEditor.getOption(43).addExtraSpaceOnTop) {
            this._removeViewZone();
            return;
          }
          if (!this._isVisible) return;
          const i = this._viewZone;
          this._viewZoneId !== void 0 || !i || this._codeEditor.changeViewZones(r => {
            i.heightInPx = this._getHeight(), this._viewZoneId = r.addZone(i), this._codeEditor.setScrollTop(t || this._codeEditor.getScrollTop() + i.heightInPx);
          });
        }
        _showViewZone(t = !0) {
          if (!this._isVisible || !this._codeEditor.getOption(43).addExtraSpaceOnTop) return;
          this._viewZone === void 0 && (this._viewZone = new OHi(0));
          const i = this._viewZone;
          this._codeEditor.changeViewZones(r => {
            if (this._viewZoneId !== void 0) {
              const s = this._getHeight();
              if (s === i.heightInPx) return;
              const o = s - i.heightInPx;
              i.heightInPx = s, r.layoutZone(this._viewZoneId), t && this._codeEditor.setScrollTop(this._codeEditor.getScrollTop() + o);
              return;
            } else {
              let s = this._getHeight();
              if (s -= this._codeEditor.getOption(88).top, s <= 0) return;
              i.heightInPx = s, this._viewZoneId = r.addZone(i), t && this._codeEditor.setScrollTop(this._codeEditor.getScrollTop() + s);
            }
          });
        }
        _removeViewZone() {
          this._codeEditor.changeViewZones(t => {
            this._viewZoneId !== void 0 && (t.removeZone(this._viewZoneId), this._viewZoneId = void 0, this._viewZone && (this._codeEditor.setScrollTop(this._codeEditor.getScrollTop() - this._viewZone.heightInPx), this._viewZone = void 0));
          });
        }
        _tryUpdateWidgetWidth() {
          if (!this._isVisible || !this._domNode.isConnected) return;
          const t = this._codeEditor.getLayoutInfo();
          if (t.contentWidth <= 0) {
            this._domNode.classList.add("hiddenEditor");
            return;
          } else this._domNode.classList.contains("hiddenEditor") && this._domNode.classList.remove("hiddenEditor");
          const i = t.width,
            r = t.minimap.minimapWidth;
          let s = !1,
            o = !1,
            a = !1;
          if (this._resized && $P(this._domNode) > Z1e) {
            this._domNode.style.maxWidth = `${i - 28 - r - 15}px`, this._replaceInput.width = $P(this._findInput.domNode);
            return;
          }
          if (Z1e + 28 + r >= i && (o = !0), Z1e + 28 + r - FWt >= i && (a = !0), Z1e + 28 + r - FWt >= i + 50 && (s = !0), this._domNode.classList.toggle("collapsed-find-widget", s), this._domNode.classList.toggle("narrow-find-widget", a), this._domNode.classList.toggle("reduced-find-widget", o), !a && !s && (this._domNode.style.maxWidth = `${i - 28 - r - 15}px`), this._findInput.layout({
            collapsedFindWidget: s,
            narrowFindWidget: a,
            reducedFindWidget: o
          }), this._resized) {
            const c = this._findInput.inputBox.element.clientWidth;
            c > 0 && (this._replaceInput.width = c);
          } else this._isReplaceVisible && (this._replaceInput.width = $P(this._findInput.domNode));
        }
        _getHeight() {
          let t = 0;
          return t += 4, t += this._findInput.inputBox.height + 2, this._isReplaceVisible && (t += 4, t += this._replaceInput.inputBox.height + 2), t += 4, t;
        }
        _tryUpdateHeight() {
          const t = this._getHeight();
          return this._cachedHeight !== null && this._cachedHeight === t ? !1 : (this._cachedHeight = t, this._domNode.style.height = `${t}px`, this._onDidChangeHeight.fire(t), !0);
        }
        focusFindInput() {
          this._findInput.select(), this._findInput.focus();
        }
        focusFindInputWithoutSelecting() {
          this._findInput.focus();
        }
        isActive() {
          return this._domNode.contains(Ii(this._domNode).document.activeElement);
        }
        focusReplaceInput() {
          this._replaceInput.select(), this._replaceInput.focus();
        }
        highlightFindOptions() {
          this._findInput.highlightFindOptions();
        }
        _updateSearchScope() {
          if (this._codeEditor.hasModel() && this._toggleSelectionFind.checked) {
            const t = this._codeEditor.getSelections();
            t.map(n => {
              n.endColumn === 1 && n.endLineNumber > n.startLineNumber && (n = n.setEndPosition(n.endLineNumber - 1, this._codeEditor.getModel().getLineMaxColumn(n.endLineNumber - 1)));
              const i = this._state.currentMatch;
              return n.startLineNumber !== n.endLineNumber && !_t.equalsRange(n, i) ? n : null;
            }).filter(n => !!n), t.length && this._state.change({
              searchScope: t
            }, !0);
          }
        }
        _onFindInputMouseDown(t) {
          t.middleButton && t.stopPropagation();
        }
        _onFindInputKeyDown(t) {
          const n = t.browserEvent.isComposing;
          if (t.equals(ve.Escape) && !n) {
            if (this._keybindingService.dispatchEvent(t, t.target)) {
              t.preventDefault();
              return;
            }
            this._codeEditor.trigger("findWidget", bw.CloseFindWidgetCommand, null), t.preventDefault();
            return;
          }
          if (t.equals(xXs | ve.Enter)) if (this._keybindingService.dispatchEvent(t, t.target)) {
            t.preventDefault();
            return;
          } else {
            this._findInput.inputBox.insertAtCursor(`
`), t.preventDefault();
            return;
          }
          if (t.equals(ve.Tab)) {
            this._isReplaceVisible ? this._replaceInput.focus() : this._findInput.focusOnCaseSensitive(), t.preventDefault();
            return;
          }
          if (t.equals(Me.CtrlCmd | ve.DownArrow)) {
            this._codeEditor.focus(), t.preventDefault();
            return;
          }
          if (t.equals(ve.UpArrow)) return M5u(t, this._findInput.getValue(), this._findInput.domNode.querySelector("textarea"));
          if (t.equals(ve.DownArrow)) return D5u(t, this._findInput.getValue(), this._findInput.domNode.querySelector("textarea"));
        }
        _onReplaceInputKeyDown(t) {
          const n = t.browserEvent.isComposing;
          if (t.equals(ve.Escape) && !n) {
            if (this._keybindingService.dispatchEvent(t, t.target)) {
              t.preventDefault();
              return;
            }
            this._codeEditor.trigger("findWidget", bw.CloseFindWidgetCommand, null), t.preventDefault();
            return;
          }
          if (!n && t.equals(ve.Enter)) {
            if (this._keybindingService.dispatchEvent(t, t.target)) {
              t.preventDefault();
              return;
            }
            this._codeEditor.trigger("findWidget", bw.ReplaceOneAction, null), t.preventDefault();
            return;
          }
          if (!n && Di && t.equals(Me.CtrlCmd | ve.Enter)) {
            if (this._keybindingService.dispatchEvent(t, t.target)) {
              t.preventDefault();
              return;
            }
            this._codeEditor.trigger("findWidget", bw.ReplaceAllAction, null), t.preventDefault();
            return;
          }
          if (t.equals(xXs | ve.Enter)) if (this._keybindingService.dispatchEvent(t, t.target)) {
            t.preventDefault();
            return;
          } else {
            Ho && rb && !this._ctrlEnterReplaceAllWarningPrompted && (this._notificationService.info(k(1118, null)), this._ctrlEnterReplaceAllWarningPrompted = !0, this._storageService.store(IXs, !0, 0, 0)), this._replaceInput.inputBox.insertAtCursor(`
`), t.preventDefault();
            return;
          }
          if (t.equals(ve.Tab)) {
            this._findInput.focusOnCaseSensitive(), t.preventDefault();
            return;
          }
          if (t.equals(Me.Shift | ve.Tab)) {
            this._findInput.focus(), t.preventDefault();
            return;
          }
          if (t.equals(Me.CtrlCmd | ve.DownArrow)) {
            this._codeEditor.focus(), t.preventDefault();
            return;
          }
          if (t.equals(ve.UpArrow)) return M5u(t, this._replaceInput.inputBox.value, this._replaceInput.inputBox.element.querySelector("textarea"));
          if (t.equals(ve.DownArrow)) return D5u(t, this._replaceInput.inputBox.value, this._replaceInput.inputBox.element.querySelector("textarea"));
        }
        getVerticalSashLeft(t) {
          return 0;
        }
        _keybindingLabelFor(t) {
          const n = this._keybindingService.lookupKeybinding(t);
          return n ? ` (${n.getLabel()})` : "";
        }
        _buildDomNode() {
          const i = this._codeEditor.getOption(43).history,
            r = this._codeEditor.getOption(43).replaceHistory;
          this._findInput = this._register(new LWt(null, this._contextViewProvider, {
            width: z5u,
            label: L5u,
            placeholder: N5u,
            appendCaseSensitiveLabel: this._keybindingLabelFor(bw.ToggleCaseSensitiveCommand),
            appendWholeWordsLabel: this._keybindingLabelFor(bw.ToggleWholeWordCommand),
            appendRegexLabel: this._keybindingLabelFor(bw.ToggleRegexCommand),
            validation: p => {
              if (p.length === 0 || !this._findInput.getRegex()) return null;
              try {
                return new RegExp(p, "gu"), null;
              } catch (g) {
                return {
                  content: g.message
                };
              }
            },
            flexibleHeight: !0,
            flexibleWidth: !0,
            flexibleMaxHeight: 118,
            showCommonFindToggles: !0,
            showHistoryHint: () => Pet(this._keybindingService),
            inputBoxStyles: uN,
            toggleStyles: C$,
            history: i === "workspace" ? this._findWidgetSearchHistory : new Set([])
          }, this._contextKeyService)), this._findInput.setRegex(!!this._state.isRegex), this._findInput.setCaseSensitive(!!this._state.matchCase), this._findInput.setWholeWords(!!this._state.wholeWord), this._register(this._findInput.onKeyDown(p => this._onFindInputKeyDown(p))), this._register(this._findInput.inputBox.onDidChange(() => {
            this._ignoreChangeEvent || this._state.change({
              searchString: this._findInput.getValue()
            }, !0);
          })), this._register(this._findInput.onDidOptionChange(() => {
            this._state.change({
              isRegex: this._findInput.getRegex(),
              wholeWord: this._findInput.getWholeWords(),
              matchCase: this._findInput.getCaseSensitive()
            }, !0);
          })), this._register(this._findInput.onCaseSensitiveKeyDown(p => {
            p.equals(Me.Shift | ve.Tab) && this._isReplaceVisible && (this._replaceInput.focus(), p.preventDefault());
          })), this._register(this._findInput.onRegexKeyDown(p => {
            p.equals(ve.Tab) && this._isReplaceVisible && (this._replaceInput.focusOnPreserve(), p.preventDefault());
          })), this._register(this._findInput.inputBox.onDidHeightChange(p => {
            this._tryUpdateHeight() && this._showViewZone();
          })), ff && this._register(this._findInput.onMouseDown(p => this._onFindInputMouseDown(p))), this._matchesCount = document.createElement("div"), this._matchesCount.className = "matchesCount", this._updateMatchesCount();
          const s = this._register(PV());
          this._prevBtn = this._register(new iZ({
            label: O5u + this._keybindingLabelFor(bw.PreviousMatchFindAction),
            icon: PHi,
            hoverDelegate: s,
            onTrigger: () => {
              al(this._codeEditor.getAction(bw.PreviousMatchFindAction)).run().then(void 0, Vr);
            }
          }, this._hoverService)), this._nextBtn = this._register(new iZ({
            label: F5u + this._keybindingLabelFor(bw.NextMatchFindAction),
            icon: LHi,
            hoverDelegate: s,
            onTrigger: () => {
              al(this._codeEditor.getAction(bw.NextMatchFindAction)).run().then(void 0, Vr);
            }
          }, this._hoverService));
          const o = document.createElement("div");
          o.className = "find-part", o.appendChild(this._findInput.domNode);
          const a = document.createElement("div");
          a.className = "find-actions", o.appendChild(a), a.appendChild(this._matchesCount), a.appendChild(this._prevBtn.domNode), a.appendChild(this._nextBtn.domNode), this._toggleSelectionFind = this._register(new z3({
            icon: CXs,
            title: B5u + this._keybindingLabelFor(bw.ToggleSearchScopeCommand),
            isChecked: !1,
            hoverDelegate: s,
            inputActiveOptionBackground: Ps(TYe),
            inputActiveOptionBorder: Ps(tft),
            inputActiveOptionForeground: Ps(nft)
          })), this._register(this._toggleSelectionFind.onChange(() => {
            if (this._toggleSelectionFind.checked) {
              if (this._codeEditor.hasModel()) {
                let p = this._codeEditor.getSelections();
                p = p.map(g => (g.endColumn === 1 && g.endLineNumber > g.startLineNumber && (g = g.setEndPosition(g.endLineNumber - 1, this._codeEditor.getModel().getLineMaxColumn(g.endLineNumber - 1))), g.isEmpty() ? null : g)).filter(g => !!g), p.length && this._state.change({
                  searchScope: p
                }, !0);
              }
            } else this._state.change({
              searchScope: null
            }, !0);
          })), a.appendChild(this._toggleSelectionFind.domNode), this._closeBtn = this._register(new iZ({
            label: U5u + this._keybindingLabelFor(bw.CloseFindWidgetCommand),
            icon: f6e,
            hoverDelegate: s,
            onTrigger: () => {
              this._state.change({
                isRevealed: !1,
                searchScope: null
              }, !1);
            },
            onKeyDown: p => {
              p.equals(ve.Tab) && this._isReplaceVisible && (this._replaceBtn.isEnabled() ? this._replaceBtn.focus() : this._codeEditor.focus(), p.preventDefault());
            }
          }, this._hoverService)), this._replaceInput = this._register(new NWt(null, void 0, {
            label: $5u,
            placeholder: H5u,
            appendPreserveCaseLabel: this._keybindingLabelFor(bw.TogglePreserveCaseCommand),
            history: r === "workspace" ? this._replaceWidgetHistory : new Set([]),
            flexibleHeight: !0,
            flexibleWidth: !0,
            flexibleMaxHeight: 118,
            showHistoryHint: () => Pet(this._keybindingService),
            inputBoxStyles: uN,
            toggleStyles: C$
          }, this._contextKeyService, !0)), this._replaceInput.setPreserveCase(!!this._state.preserveCase), this._register(this._replaceInput.onKeyDown(p => this._onReplaceInputKeyDown(p))), this._register(this._replaceInput.inputBox.onDidChange(() => {
            this._state.change({
              replaceString: this._replaceInput.inputBox.value
            }, !1);
          })), this._register(this._replaceInput.inputBox.onDidHeightChange(p => {
            this._isReplaceVisible && this._tryUpdateHeight() && this._showViewZone();
          })), this._register(this._replaceInput.onDidOptionChange(() => {
            this._state.change({
              preserveCase: this._replaceInput.getPreserveCase()
            }, !0);
          })), this._register(this._replaceInput.onPreserveCaseKeyDown(p => {
            p.equals(ve.Tab) && (this._prevBtn.isEnabled() ? this._prevBtn.focus() : this._nextBtn.isEnabled() ? this._nextBtn.focus() : this._toggleSelectionFind.enabled ? this._toggleSelectionFind.focus() : this._closeBtn.isEnabled() && this._closeBtn.focus(), p.preventDefault());
          }));
          const c = this._register(PV());
          this._replaceBtn = this._register(new iZ({
            label: W5u + this._keybindingLabelFor(bw.ReplaceOneAction),
            icon: TXs,
            hoverDelegate: c,
            onTrigger: () => {
              this._controller.replace();
            },
            onKeyDown: p => {
              p.equals(Me.Shift | ve.Tab) && (this._closeBtn.focus(), p.preventDefault());
            }
          }, this._hoverService)), this._replaceAllBtn = this._register(new iZ({
            label: G5u + this._keybindingLabelFor(bw.ReplaceAllAction),
            icon: EXs,
            hoverDelegate: c,
            onTrigger: () => {
              this._controller.replaceAll();
            }
          }, this._hoverService));
          const l = document.createElement("div");
          l.className = "replace-part", l.appendChild(this._replaceInput.domNode);
          const u = document.createElement("div");
          u.className = "replace-actions", l.appendChild(u), u.appendChild(this._replaceBtn.domNode), u.appendChild(this._replaceAllBtn.domNode), this._toggleReplaceBtn = this._register(new iZ({
            label: j5u,
            className: "codicon toggle left",
            onTrigger: () => {
              this._state.change({
                isReplaceRevealed: !this._isReplaceVisible
              }, !1), this._isReplaceVisible && (this._replaceInput.width = $P(this._findInput.domNode), this._replaceInput.inputBox.layout()), this._showViewZone();
            }
          }, this._hoverService)), this._toggleReplaceBtn.setExpanded(this._isReplaceVisible), this._domNode = document.createElement("div"), this._domNode.className = "editor-widget find-widget", this._domNode.setAttribute("aria-hidden", "true"), this._domNode.ariaLabel = P5u, this._domNode.role = "dialog", this._domNode.style.width = `${Z1e}px`, this._domNode.appendChild(this._toggleReplaceBtn.domNode), this._domNode.appendChild(o), this._domNode.appendChild(this._closeBtn.domNode), this._domNode.appendChild(l), this._resizeSash = this._register(new bve(this._domNode, this, {
            orientation: Ap.VERTICAL,
            size: 2
          })), this._resized = !1;
          let h = Z1e;
          this._register(this._resizeSash.onDidStart(() => {
            h = $P(this._domNode);
          })), this._register(this._resizeSash.onDidChange(p => {
            this._resized = !0;
            const g = h + p.startX - p.currentX;
            if (g < Z1e) return;
            const f = parseFloat(Mgt(this._domNode).maxWidth) || 0;
            g > f || (this._domNode.style.width = `${g}px`, this._isReplaceVisible && (this._replaceInput.width = $P(this._findInput.domNode)), this._findInput.inputBox.layout(), this._tryUpdateHeight());
          })), this._register(this._resizeSash.onDidReset(() => {
            const p = $P(this._domNode);
            if (p < Z1e) return;
            let g = Z1e;
            if (!this._resized || p === Z1e) {
              const f = this._codeEditor.getLayoutInfo();
              g = f.width - 28 - f.minimap.minimapWidth - 15, this._resized = !0;
            }
            this._domNode.style.width = `${g}px`, this._isReplaceVisible && (this._replaceInput.width = $P(this._findInput.domNode)), this._findInput.inputBox.layout();
          }));
        }
        updateAccessibilitySupport() {
          const t = this._codeEditor.getOption(2);
          this._findInput.setFocusInputOnOptionClick(t !== 2);
        }
        getViewState() {
          let t = !1;
          return this._viewZone && this._viewZoneId && (t = this._viewZone.heightInPx > this._codeEditor.getScrollTop()), {
            widgetViewZoneVisible: t,
            scrollTop: this._codeEditor.getScrollTop()
          };
        }
        setViewState(t) {
          t && t.widgetViewZoneVisible && this._layoutViewZone(t.scrollTop);
        }
      }, AXs.ID = "editor.contrib.findWidget", Y5u = AXs, iZ = class extends mR {
        constructor(e, t) {
          super(), this._opts = e;
          let n = "button";
          this._opts.className && (n = n + " " + this._opts.className), this._opts.icon && (n = n + " " + Ft.asClassName(this._opts.icon)), this._domNode = document.createElement("div"), this._domNode.tabIndex = 0, this._domNode.className = n, this._domNode.setAttribute("role", "button"), this._domNode.setAttribute("aria-label", this._opts.label), this._register(t.setupManagedHover(e.hoverDelegate ?? dh("element"), this._domNode, this._opts.label)), this.onclick(this._domNode, i => {
            this._opts.onTrigger(), i.preventDefault();
          }), this.onkeydown(this._domNode, i => {
            if (i.equals(ve.Space) || i.equals(ve.Enter)) {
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
        setEnabled(e) {
          this._domNode.classList.toggle("disabled", !e), this._domNode.setAttribute("aria-disabled", String(!e)), this._domNode.tabIndex = e ? 0 : -1;
        }
        setExpanded(e) {
          this._domNode.setAttribute("aria-expanded", String(!!e)), e ? (this._domNode.classList.remove(...Ft.asClassNameArray(kXs)), this._domNode.classList.add(...Ft.asClassNameArray(wXs))) : (this._domNode.classList.remove(...Ft.asClassNameArray(wXs)), this._domNode.classList.add(...Ft.asClassNameArray(kXs)));
        }
      }, yx((e, t) => {
        const n = e.getColor(M9e);
        n && t.addRule(`.monaco-editor .findMatch { border: 1px ${ase(e.type) ? "dotted" : "solid"} ${n}; box-sizing: border-box; }`);
        const i = e.getColor(tGc);
        i && t.addRule(`.monaco-editor .findScope { border: 1px ${ase(e.type) ? "dashed" : "solid"} ${i}; }`);
        const r = e.getColor(hc);
        r && t.addRule(`.monaco-editor .find-widget { border: 1px solid ${r}; }`);
        const s = e.getColor(QWc);
        s && t.addRule(`.monaco-editor .findMatchInline { color: ${s}; }`);
        const o = e.getColor(JWc);
        o && t.addRule(`.monaco-editor .currentFindMatchInline { color: ${o}; }`);
      });
    }
  }),
  sbe,
  s7v = W({
    "findWidgetSearchHistory.js"() {
      "use strict";

      I(), Ct(), Vn(), sbe = class {
        constructor(e) {
          this.storageService = e, this.inMemoryValues = new Set(), this._onDidChangeEmitter = new be(), this.onDidChange = this._onDidChangeEmitter.event, this.load();
        }
        static getOrCreate(e) {
          return sbe._instance || (sbe._instance = new sbe(e)), sbe._instance;
        }
        delete(e) {
          const t = this.inMemoryValues.delete(e);
          return this.save(), t;
        }
        add(e) {
          return this.inMemoryValues.add(e), this.save(), this;
        }
        has(e) {
          return this.inMemoryValues.has(e);
        }
        clear() {
          this.inMemoryValues.clear(), this.save();
        }
        forEach(e, t) {
          return this.load(), this.inMemoryValues.forEach(e);
        }
        replace(e) {
          this.inMemoryValues = new Set(e), this.save();
        }
        load() {
          let e;
          const t = this.storageService.get(sbe.FIND_HISTORY_KEY, 1);
          if (t) try {
            e = JSON.parse(t);
          } catch {}
          this.inMemoryValues = new Set(e || []);
        }
        save() {
          const e = [];
          return this.inMemoryValues.forEach(t => e.push(t)), new Promise(t => {
            this.storageService.store(sbe.FIND_HISTORY_KEY, JSON.stringify(e), 1, 0), this._onDidChangeEmitter.fire(e), t();
          });
        }
      }, sbe.FIND_HISTORY_KEY = "workbench.find.history", sbe._instance = null, sbe = re([C(0, _n)], sbe);
    }
  }),
  obe,
  o7v = W({
    "replaceWidgetHistory.js"() {
      "use strict";

      I(), Ct(), Vn(), obe = class {
        constructor(e) {
          this.storageService = e, this.inMemoryValues = new Set(), this._onDidChangeEmitter = new be(), this.onDidChange = this._onDidChangeEmitter.event, this.load();
        }
        static getOrCreate(e) {
          return obe._instance || (obe._instance = new obe(e)), obe._instance;
        }
        delete(e) {
          const t = this.inMemoryValues.delete(e);
          return this.save(), t;
        }
        add(e) {
          return this.inMemoryValues.add(e), this.save(), this;
        }
        has(e) {
          return this.inMemoryValues.has(e);
        }
        clear() {
          this.inMemoryValues.clear(), this.save();
        }
        forEach(e, t) {
          return this.load(), this.inMemoryValues.forEach(e);
        }
        replace(e) {
          this.inMemoryValues = new Set(e), this.save();
        }
        load() {
          let e;
          const t = this.storageService.get(obe.FIND_HISTORY_KEY, 1);
          if (t) try {
            e = JSON.parse(t);
          } catch {}
          this.inMemoryValues = new Set(e || []);
        }
        save() {
          const e = [];
          return this.inMemoryValues.forEach(t => e.push(t)), new Promise(t => {
            this.storageService.store(obe.FIND_HISTORY_KEY, JSON.stringify(e), 1, 0), this._onDidChangeEmitter.fire(e), t();
          });
        }
      }, obe.FIND_HISTORY_KEY = "workbench.replace.history", obe._instance = null, obe = re([C(0, _n)], obe);
    }
  });