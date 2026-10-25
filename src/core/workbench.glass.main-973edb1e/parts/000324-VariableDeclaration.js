var gah,
  $m1 = L({
    "nativeEditContextUtils.js"() {
      "use strict";

      E(), qn(), Ve(), gah = class extends at {
        constructor(t, e) {
          super(), this._domNode = t, this._onFocusChange = e, this._isFocused = !1, this._isPaused = !1, this._register(si(this._domNode, "focus", () => {
            this._isPaused || this.refreshFocusState();
          })), this._register(si(this._domNode, "blur", () => {
            this._isPaused || this._handleFocusedChanged(!1);
          }));
        }
        pause() {
          this._isPaused = !0;
        }
        resume() {
          this._isPaused = !1, this.refreshFocusState();
        }
        _handleFocusedChanged(t) {
          this._isFocused !== t && (this._isFocused = t, this._onFocusChange(this._isFocused));
        }
        focus() {
          this._domNode.focus(), this.refreshFocusState();
        }
        refreshFocusState() {
          const t = Lyt(this._domNode),
            e = t ? t.activeElement : Y0(),
            n = this._domNode === e;
          this._handleFocusedChanged(n);
        }
        get isFocused() {
          return this._isFocused;
        }
      };
    }
  }),
  kRr,
  Hm1 = L({
    "screenReaderSupport.js"() {
      "use strict";

      E(), qn(), Lt(), Cy(), nu(), wy(), dhe(), mah(), kRr = class {
        constructor(t, e, n, i) {
          this._domNode = t, this._context = e, this._keybindingService = n, this._accessibilityService = i, this._contentLeft = 1, this._contentWidth = 1, this._contentHeight = 1, this._divWidth = 1, this._lineHeight = 1, this._accessibilityPageSize = 1, this._ignoreSelectionChangeTime = 0, this._primarySelection = new _u(1, 1, 1, 1), this._primaryCursorVisibleRange = null, this._updateConfigurationSettings(), this._updateDomAttributes();
        }
        setIgnoreSelectionChangeTime(t) {
          this._ignoreSelectionChangeTime = Date.now();
        }
        getIgnoreSelectionChangeTime() {
          return this._ignoreSelectionChangeTime;
        }
        resetSelectionChangeTime() {
          this._ignoreSelectionChangeTime = 0;
        }
        onConfigurationChanged(t) {
          this._updateConfigurationSettings(), this._updateDomAttributes(), t.hasChanged(2) && this.writeScreenReaderContent();
        }
        _updateConfigurationSettings() {
          const t = this._context.configuration.options,
            e = t.get(151),
            n = e.wrappingColumn;
          this._contentLeft = e.contentLeft, this._contentWidth = e.contentWidth, this._contentHeight = e.height, this._fontInfo = t.get(52), this._lineHeight = t.get(68), this._accessibilityPageSize = t.get(3), this._divWidth = Math.round(n * this._fontInfo.typicalHalfwidthCharacterWidth);
        }
        _updateDomAttributes() {
          const t = this._context.configuration.options;
          this._domNode.domNode.setAttribute("role", "textbox"), this._domNode.domNode.setAttribute("aria-required", t.get(5) ? "true" : "false"), this._domNode.domNode.setAttribute("aria-multiline", "true"), this._domNode.domNode.setAttribute("aria-autocomplete", t.get(96) ? "none" : "both"), this._domNode.domNode.setAttribute("aria-roledescription", D(181, null)), this._domNode.domNode.setAttribute("aria-label", LZo(t, this._keybindingService));
          const e = this._context.viewModel.model.getOptions().tabSize,
            n = t.get(52).spaceWidth;
          this._domNode.domNode.style.tabSize = `${e * n}px`;
          const i = t.get(142),
            r = i !== "inherit" ? i : t.get(137);
          this._domNode.domNode.style.textWrap = r === "off" ? "nowrap" : "wrap";
        }
        onCursorStateChanged(t) {
          this._primarySelection = t.selections[0] ?? new _u(1, 1, 1, 1);
        }
        prepareRender(t) {
          this.writeScreenReaderContent(), this._primaryCursorVisibleRange = t.visibleRangeForPosition(this._primarySelection.getPosition());
        }
        render(t) {
          if (!this._screenReaderContentState) return;
          if (!this._primaryCursorVisibleRange) {
            this._renderAtTopLeft();
            return;
          }
          const e = this._context.viewLayout.getCurrentScrollLeft(),
            n = this._contentLeft + this._primaryCursorVisibleRange.left - e;
          if (n < this._contentLeft || n > this._contentLeft + this._contentWidth) {
            this._renderAtTopLeft();
            return;
          }
          const i = this._context.viewLayout.getCurrentScrollTop(),
            r = this._primarySelection.positionLineNumber,
            s = this._context.viewLayout.getVerticalOffsetForLineNumber(r) - i;
          if (s < 0 || s > this._contentHeight) {
            this._renderAtTopLeft();
            return;
          }
          const o = this._context.viewLayout.getVerticalOffsetForLineNumber(this._screenReaderContentState.startPositionWithinEditor.lineNumber),
            l = this._context.viewLayout.getVerticalOffsetForLineNumber(r) - o;
          this._doRender(l, s, this._contentLeft, this._divWidth, this._lineHeight);
        }
        _renderAtTopLeft() {
          this._doRender(0, 0, 0, this._contentWidth, 1);
        }
        _doRender(t, e, n, i, r) {
          oB(this._domNode, this._fontInfo), this._domNode.setTop(e), this._domNode.setLeft(n), this._domNode.setWidth(i), this._domNode.setHeight(r), this._domNode.domNode.scrollTop = t;
        }
        setAriaOptions(t) {
          t.activeDescendant ? (this._domNode.setAttribute("aria-haspopup", "true"), this._domNode.setAttribute("aria-autocomplete", "list"), this._domNode.setAttribute("aria-activedescendant", t.activeDescendant)) : (this._domNode.setAttribute("aria-haspopup", "false"), this._domNode.setAttribute("aria-autocomplete", "both"), this._domNode.removeAttribute("aria-activedescendant")), t.role && this._domNode.setAttribute("role", t.role);
        }
        writeScreenReaderContent() {
          const t = al().document.activeElement;
          if (!t || t !== this._domNode.domNode) return;
          this._accessibilityService.isScreenReaderOptimized() ? (this._screenReaderContentState = this._getScreenReaderContentState(), this._domNode.domNode.textContent !== this._screenReaderContentState.value && (this.setIgnoreSelectionChangeTime("setValue"), this._domNode.domNode.textContent = this._screenReaderContentState.value), this._setSelectionOfScreenReaderContent(this._screenReaderContentState.selectionStart, this._screenReaderContentState.selectionEnd)) : (this._screenReaderContentState = void 0, this.setIgnoreSelectionChangeTime("setValue"), this._domNode.domNode.textContent = "");
        }
        get screenReaderContentState() {
          return this._screenReaderContentState;
        }
        _getScreenReaderContentState() {
          const t = {
            getLineCount: () => this._context.viewModel.getLineCount(),
            getLineMaxColumn: e => this._context.viewModel.getLineMaxColumn(e),
            getValueInRange: (e, n) => this._context.viewModel.getValueInRange(e, n),
            getValueLengthInRange: (e, n) => this._context.viewModel.getValueLengthInRange(e, n),
            modifyPosition: (e, n) => this._context.viewModel.modifyPosition(e, n)
          };
          return OZo.fromEditorSelection(t, this._primarySelection, this._accessibilityPageSize, this._accessibilityService.getAccessibilitySupport() === 0);
        }
        _setSelectionOfScreenReaderContent(t, e) {
          const i = al().document.getSelection();
          if (!i) return;
          const r = this._domNode.domNode.firstChild;
          if (!r) return;
          const s = new globalThis.Range();
          s.setStart(r, t), s.setEnd(r, e), this.setIgnoreSelectionChangeTime("setRange"), i.removeAllRanges(), i.addRange(s);
        }
      }, kRr = Ae([F(2, Nl), F(3, Q1)], kRr);
    }
  }),
  rbn,
  FZo = L({
    "positionToOffset.js"() {
      "use strict";

      E(), p4(), $3(), qc(), Js(), tRe(), rbn = class {
        constructor(t) {
          this.text = t, this.lineStartOffsetByLineIdx = [], this.lineEndOffsetByLineIdx = [], this.lineStartOffsetByLineIdx.push(0);
          for (let e = 0; e < t.length; e++) t.charAt(e) === `
` && (this.lineStartOffsetByLineIdx.push(e + 1), e > 0 && t.charAt(e - 1) === "\r" ? this.lineEndOffsetByLineIdx.push(e - 1) : this.lineEndOffsetByLineIdx.push(e));
          this.lineEndOffsetByLineIdx.push(t.length);
        }
        getOffset(t) {
          const e = this._validatePosition(t);
          return this.lineStartOffsetByLineIdx[e.lineNumber - 1] + e.column - 1;
        }
        _validatePosition(t) {
          if (t.lineNumber < 1) return new rr(1, 1);
          const e = this.textLength.lineCount + 1;
          if (t.lineNumber > e) {
            const i = this.getLineLength(e);
            return new rr(e, i + 1);
          }
          if (t.column < 1) return new rr(t.lineNumber, 1);
          const n = this.getLineLength(t.lineNumber);
          return t.column - 1 > n ? new rr(t.lineNumber, n + 1) : t;
        }
        getOffsetRange(t) {
          return new km(this.getOffset(t.getStartPosition()), this.getOffset(t.getEndPosition()));
        }
        getPosition(t) {
          const e = Cpn(this.lineStartOffsetByLineIdx, r => r <= t),
            n = e + 1,
            i = t - this.lineStartOffsetByLineIdx[e] + 1;
          return new rr(n, i);
        }
        getRange(t) {
          return zt.fromPositions(this.getPosition(t.start), this.getPosition(t.endExclusive));
        }
        getTextLength(t) {
          return N6.ofRange(this.getRange(t));
        }
        get textLength() {
          const t = this.lineStartOffsetByLineIdx.length - 1;
          return new N6(t, this.text.length - this.lineStartOffsetByLineIdx[t]);
        }
        getLineLength(t) {
          return this.lineEndOffsetByLineIdx[t - 1] - this.lineStartOffsetByLineIdx[t - 1];
        }
      };
    }
  }),
  BZo,
  Wm1 = L({
    "editContextFactory.js"() {
      "use strict";

      E(), (t => {
        function e(n, i) {
          return new n.EditContext(i);
        }
        t.create = e;
      })(BZo || (BZo = {}));
    }
  }),
  vah,
  UZo,
  _ah = L({
    "nativeEditContextRegistry.js"() {
      "use strict";

      E(), vah = class {
        constructor() {
          this._nativeEditContextMapping = new Map();
        }
        register(t, e) {
          return this._nativeEditContextMapping.set(t, e), {
            dispose: () => {
              this._nativeEditContextMapping.delete(t);
            }
          };
        }
        get(t) {
          return this._nativeEditContextMapping.get(t);
        }
      }, UZo = new vah();
    }
  }),
  eci,
  Gm1 = L({
    "nativeEditContext.js"() {
      "use strict";

      E(), jm1(), R_(), qn(), uF(), iT(), Oa(), kt(), Kli(), hah(), $m1(), Hm1(), Js(), wy(), qc(), FZo(), Ve(), Wm1(), Cy(), _ah(), eci = class extends NZo {
        constructor(t, e, n, i, r, s, o) {
          super(e), this._visibleRangeProvider = r, this._accessibilityService = o, this._editContextPrimarySelection = new _u(1, 1, 1, 1), this._decorations = [], this._primarySelection = new _u(1, 1, 1, 1), this._targetWindowId = -1, this._scrollTop = 0, this._scrollLeft = 0, this.domNode = new Oli(document.createElement("div")), this.domNode.setClassName("native-edit-context"), this._textArea = new Oli(document.createElement("textarea")), this._textArea.setClassName("native-edit-context-textarea"), this._textArea.setAttribute("tabindex", "-1"), this.domNode.setAttribute("autocorrect", "off"), this.domNode.setAttribute("autocapitalize", "off"), this.domNode.setAttribute("autocomplete", "off"), this.domNode.setAttribute("spellcheck", "false"), this._updateDomAttributes(), n.appendChild(this.domNode), n.appendChild(this._textArea), this._parent = n.domNode, this._selectionChangeListener = this._register(new ei()), this._focusTracker = this._register(new gah(this.domNode.domNode, l => {
            l ? (this._selectionChangeListener.value = this._setSelectionChangeListener(i), this._screenReaderSupport.setIgnoreSelectionChangeTime("onFocus")) : this._selectionChangeListener.value = void 0, this._context.viewModel.setHasFocus(l);
          }));
          const a = Qr(this.domNode.domNode);
          this._editContext = BZo.create(a), this.setEditContextOnDomNode(), this._screenReaderSupport = s.createInstance(kRr, this.domNode, e), this._register(si(this.domNode.domNode, "copy", l => this._ensureClipboardGetsEditorSelection(l))), this._register(si(this.domNode.domNode, "cut", l => {
            this._screenReaderSupport.setIgnoreSelectionChangeTime("onCut"), this._ensureClipboardGetsEditorSelection(l), i.cut();
          })), this._register(si(this.domNode.domNode, "keyup", l => i.emitKeyUp(new tv(l)))), this._register(si(this.domNode.domNode, "keydown", async l => {
            const c = new tv(l);
            c.keyCode === Xe.KEY_IN_COMPOSITION && c.stopPropagation(), i.emitKeyDown(c);
          })), this._register(si(this.domNode.domNode, "beforeinput", async l => {
            (l.inputType === "insertParagraph" || l.inputType === "insertLineBreak") && this._onType(i, {
              text: `
`,
              replacePrevCharCnt: 0,
              replaceNextCharCnt: 0,
              positionDelta: 0
            });
          })), this._register(Jli(this._editContext, "textformatupdate", l => this._handleTextFormatUpdate(l))), this._register(Jli(this._editContext, "characterboundsupdate", l => this._updateCharacterBounds(l))), this._register(Jli(this._editContext, "textupdate", l => {
            this._emitTypeEvent(i, l);
          })), this._register(Jli(this._editContext, "compositionstart", l => {
            i.compositionStart(), this._context.viewModel.onCompositionStart();
          })), this._register(Jli(this._editContext, "compositionend", l => {
            i.compositionEnd(), this._context.viewModel.onCompositionEnd();
          })), this._register(si(this._textArea.domNode, "paste", l => {
            if (this._screenReaderSupport.setIgnoreSelectionChangeTime("onPaste"), l.preventDefault(), !l.clipboardData) return;
            let [c, u] = X_n.getTextData(l.clipboardData);
            if (!c) return;
            u = u || Y_n.INSTANCE.get(c);
            let d = !1,
              h = null,
              p = null;
            u && (d = this._context.configuration.options.get(38) && !!u.isFromEmptySelection, h = typeof u.multicursorText < "u" ? u.multicursorText : null, p = u.mode), i.paste(c, d, h, p);
          })), this._register(UZo.register(t, this));
        }
        dispose() {
          this.domNode.domNode.blur(), this.domNode.domNode.remove(), this._textArea.domNode.remove(), super.dispose();
        }
        setAriaOptions(t) {
          this._screenReaderSupport.setAriaOptions(t);
        }
        getLastRenderData() {
          return this._primarySelection.getPosition();
        }
        prepareRender(t) {
          this._screenReaderSupport.prepareRender(t), this._updateEditContext(), this._updateSelectionAndControlBounds(t);
        }
        render(t) {
          this._screenReaderSupport.render(t);
        }
        onCursorStateChanged(t) {
          return this._primarySelection = t.modelSelections[0] ?? new _u(1, 1, 1, 1), this._screenReaderSupport.onCursorStateChanged(t), this._updateEditContext(), !0;
        }
        onConfigurationChanged(t) {
          return this._screenReaderSupport.onConfigurationChanged(t), this._updateDomAttributes(), !0;
        }
        onDecorationsChanged(t) {
          return !0;
        }
        onFlushed(t) {
          return !0;
        }
        onLinesChanged(t) {
          return !0;
        }
        onLinesDeleted(t) {
          return !0;
        }
        onLinesInserted(t) {
          return !0;
        }
        onScrollChanged(t) {
          return this._scrollLeft = t.scrollLeft, this._scrollTop = t.scrollTop, !0;
        }
        onZonesChanged(t) {
          return !0;
        }
        executePaste() {
          this._onWillPaste();
          try {
            this._focusTracker.pause(), this._textArea.focus();
            const t = this._textArea.domNode.ownerDocument.execCommand("paste");
            return this._textArea.domNode.textContent = "", this.domNode.focus(), t;
          } finally {
            this._focusTracker.resume();
          }
        }
        _onWillPaste() {
          this._screenReaderSupport.setIgnoreSelectionChangeTime("onWillPaste");
        }
        writeScreenReaderContent() {
          this._screenReaderSupport.writeScreenReaderContent();
        }
        isFocused() {
          return this._focusTracker.isFocused;
        }
        focus() {
          this._focusTracker.focus(), this.refreshFocusState();
        }
        refreshFocusState() {
          this._focusTracker.refreshFocusState();
        }
        setEditContextOnDomNode() {
          const t = Qr(this.domNode.domNode),
            e = fD(t);
          this._targetWindowId !== e && (this.domNode.domNode.editContext = this._editContext, this._targetWindowId = e);
        }
        _updateDomAttributes() {
          const t = this._context.configuration.options;
          this.domNode.domNode.setAttribute("tabindex", String(t.get(129)));
        }
        _updateEditContext() {
          const t = this._getNewEditContextState();
          t && (this._editContext.updateText(0, Number.MAX_SAFE_INTEGER, t.text ?? " "), this._editContext.updateSelection(t.selectionStartOffset, t.selectionEndOffset), this._editContextPrimarySelection = t.editContextPrimarySelection);
        }
        _emitTypeEvent(t, e) {
          if (!this._editContext || !this._editContextPrimarySelection.equalsSelection(this._primarySelection)) return;
          const n = this._context.viewModel.model,
            i = this._editContextStartPosition(),
            r = n.getOffsetAt(i),
            s = n.getOffsetAt(this._primarySelection.getEndPosition()),
            o = n.getOffsetAt(this._primarySelection.getStartPosition()),
            a = s - r,
            l = o - r;
          let c = 0,
            u = 0;
          e.updateRangeEnd > a && (c = e.updateRangeEnd - a), e.updateRangeStart < l && (u = l - e.updateRangeStart);
          let d = "";
          l < e.updateRangeStart && (d += this._editContext.text.substring(l, e.updateRangeStart)), d += e.text, a > e.updateRangeEnd && (d += this._editContext.text.substring(e.updateRangeEnd, a));
          let h = 0;
          e.selectionStart === e.selectionEnd && l === a && (h = e.selectionStart - (e.updateRangeStart + e.text.length));
          const p = {
            text: d,
            replacePrevCharCnt: u,
            replaceNextCharCnt: c,
            positionDelta: h
          };
          this._onType(t, p), this._updateEditContext();
        }
        _onType(t, e) {
          e.replacePrevCharCnt || e.replaceNextCharCnt || e.positionDelta ? t.compositionType(e.text, e.replacePrevCharCnt, e.replaceNextCharCnt, e.positionDelta) : t.type(e.text);
        }
        _getNewEditContextState() {
          const t = this._primarySelection,
            e = this._context.viewModel.model;
          if (!e.isValidRange(t)) return;
          const n = t.startLineNumber,
            i = t.endLineNumber,
            r = e.getLineMaxColumn(i),
            s = new zt(n, 1, i, r),
            o = e.getValueInRange(s, 0),
            a = t.startColumn - 1,
            l = o.length + t.endColumn - r;
          return {
            text: o,
            selectionStartOffset: a,
            selectionEndOffset: l,
            editContextPrimarySelection: t
          };
        }
        _editContextStartPosition() {
          return new rr(this._editContextPrimarySelection.startLineNumber, 1);
        }
        _handleTextFormatUpdate(t) {
          if (!this._editContext) return;
          const e = t.getTextFormats(),
            n = this._editContextStartPosition(),
            i = [];
          e.forEach(r => {
            const s = this._context.viewModel.model,
              o = s.getOffsetAt(n),
              a = s.getPositionAt(o + r.rangeStart),
              l = s.getPositionAt(o + r.rangeEnd),
              c = zt.fromPositions(a, l),
              u = r.underlineThickness.toLowerCase();
            let d = "edit-context-composition-none";
            switch (u) {
              case "thin":
                d = "edit-context-composition-secondary";
                break;
              case "thick":
                d = "edit-context-composition-primary";
                break;
            }
            i.push({
              range: c,
              options: {
                description: "textFormatDecoration",
                inlineClassName: d
              }
            });
          }), this._decorations = this._context.viewModel.model.deltaDecorations(this._decorations, i);
        }
        _updateSelectionAndControlBounds(t) {
          if (!this._parent) return;
          const e = this._context.configuration.options,
            n = e.get(68),
            i = e.get(151).contentLeft,
            r = this._parent.getBoundingClientRect(),
            s = this._primarySelection.getStartPosition(),
            o = this._context.viewModel.coordinatesConverter.convertModelPositionToViewPosition(s),
            a = this._context.viewLayout.getVerticalOffsetForLineNumber(o.lineNumber),
            l = r.top + a - this._scrollTop,
            c = (this._primarySelection.endLineNumber - this._primarySelection.startLineNumber + 1) * n;
          let u = r.left + i - this._scrollLeft,
            d;
          if (this._primarySelection.isEmpty()) {
            const p = t.visibleRangeForPosition(o);
            p && (u += p.left), d = 0;
          } else d = r.width - i;
          const h = new DOMRect(u, l, d, c);
          this._editContext.updateSelectionBounds(h), this._editContext.updateControlBounds(h);
        }
        _updateCharacterBounds(t) {
          if (!this._parent) return;
          const e = this._context.configuration.options,
            n = e.get(52).typicalHalfwidthCharacterWidth,
            i = e.get(68),
            r = e.get(151).contentLeft,
            s = this._parent.getBoundingClientRect(),
            o = [],
            a = new rbn(this._editContext.text);
          for (let l = t.rangeStart; l < t.rangeEnd; l++) {
            const c = a.getPosition(l),
              u = this._editContextPrimarySelection.startLineNumber - 1,
              d = new rr(u + c.lineNumber, c.column),
              h = d.delta(0, 1),
              p = zt.fromPositions(d, h),
              f = this._context.viewModel.coordinatesConverter.convertModelRangeToViewRange(p),
              g = this._visibleRangeProvider.linesVisibleRangesForRange(f, !0) ?? [],
              _ = this._context.viewLayout.getVerticalOffsetForLineNumber(f.startLineNumber),
              b = s.top + _ - this._scrollTop;
            let y = 0,
              S = n;
            if (g.length > 0) for (const k of g[0].ranges) {
              y = k.left, S = k.width;
              break;
            }
            o.push(new DOMRect(s.left + r + y - this._scrollLeft, b, S, i));
          }
          this._editContext.updateCharacterBounds(t.rangeStart, o);
        }
        _ensureClipboardGetsEditorSelection(t) {
          const e = this._context.configuration.options,
            n = e.get(38),
            i = e.get(25),
            r = this._context.viewModel.getCursorStates().map(a => a.modelState.selection),
            s = Msh(this._context.viewModel, r, n, i),
            o = {
              version: 1,
              isFromEmptySelection: s.isFromEmptySelection,
              multicursorText: s.multicursorText,
              mode: s.mode
            };
          Y_n.INSTANCE.set(I8 ? s.text.replace(/\r\n/g, `
`) : s.text, o), t.preventDefault(), t.clipboardData && X_n.setTextData(t.clipboardData, s.text, s.html, o);
        }
        _setSelectionChangeListener(t) {
          let e = 0;
          return si(this.domNode.domNode.ownerDocument, "selectionchange", () => {
            const n = this._accessibilityService.isScreenReaderOptimized();
            if (!this.isFocused() || !n) return;
            const i = this._screenReaderSupport.screenReaderContentState;
            if (!i) return;
            const r = Date.now(),
              s = r - e;
            if (e = r, s < 5) return;
            const o = r - this._screenReaderSupport.getIgnoreSelectionChangeTime();
            if (this._screenReaderSupport.resetSelectionChangeTime(), o < 100) return;
            const l = al().document.getSelection();
            if (!l || l.rangeCount === 0) return;
            const u = l.getRangeAt(0),
              d = this._context.viewModel,
              h = d.model,
              f = d.coordinatesConverter.convertViewPositionToModelPosition(i.startPositionWithinEditor),
              g = h.getOffsetAt(f);
            let _ = u.startOffset + g,
              b = u.endOffset + g;
            if (h.getEndOfLineSequence() === 1) {
              const T = i.value,
                I = new rbn(T),
                A = I.getPosition(u.startOffset),
                P = I.getPosition(u.endOffset);
              _ += A.lineNumber - 1, b += P.lineNumber - 1;
            }
            const S = h.getPositionAt(_),
              k = h.getPositionAt(b),
              w = _u.fromPositions(S, k);
            t.setSelection(w);
          });
        }
      }, eci = Ae([F(5, _n), F(6, Q1)], eci);
    }
  }),
  bah,
  qm1 = L({
    "rulersGpu.js"() {
      "use strict";

      E(), Ez(), pb(), doe(), Qc(), bah = class extends SZ {
        constructor(t, e) {
          super(t), this._viewGpuContext = e, this._gpuShapes = [], this._register(eh(n => this._updateEntries(n)));
        }
        onConfigurationChanged(t) {
          return this._updateEntries(void 0), !0;
        }
        prepareRender(t) {}
        render(t) {}
        _updateEntries(t) {
          const e = this._context.configuration.options,
            n = e.get(107),
            i = e.get(52).typicalHalfwidthCharacterWidth,
            r = this._viewGpuContext.devicePixelRatio.read(t);
          for (let s = 0, o = n.length; s < o; s++) {
            const a = n[s],
              l = this._gpuShapes[s],
              c = a.color ? hs.fromHex(a.color) : this._context.theme.getColor(yth) ?? hs.white,
              u = [a.column * i * r, 0, Math.max(1, Math.ceil(r)), Number.MAX_SAFE_INTEGER, c.rgba.r / 255, c.rgba.g / 255, c.rgba.b / 255, c.rgba.a];
            l ? l.setRaw(u) : this._gpuShapes[s] = this._viewGpuContext.rectangleRenderer.register(...u);
          }
          for (; this._gpuShapes.length > n.length;) this._gpuShapes.splice(-1, 1)[0].dispose();
        }
      };
    }
  }),
  zm1 = L({
    "gpuMark.css"() {}
  }),
  jZo,
  yah,
  Vm1 = L({
    "gpuMark.js"() {
      "use strict";

      E(), A1t(), oZo(), zm1(), jZo = class Pcy extends Lnt {
        constructor(e, n) {
          super(), this._viewGpuContext = n, this._context = e, this._renderResult = null, this._context.addEventHandler(this);
        }
        dispose() {
          this._context.removeEventHandler(this), this._renderResult = null, super.dispose();
        }
        onConfigurationChanged(e) {
          return !0;
        }
        onCursorStateChanged(e) {
          return !0;
        }
        onFlushed(e) {
          return !0;
        }
        onLinesChanged(e) {
          return !0;
        }
        onLinesDeleted(e) {
          return !0;
        }
        onLinesInserted(e) {
          return !0;
        }
        onScrollChanged(e) {
          return e.scrollTopChanged;
        }
        onZonesChanged(e) {
          return !0;
        }
        onDecorationsChanged(e) {
          return !0;
        }
        prepareRender(e) {
          const n = e.visibleRange.startLineNumber,
            i = e.visibleRange.endLineNumber,
            r = e.viewportData,
            s = new Yli(this._context.configuration, this._context.theme.type),
            o = [];
          for (let a = n; a <= i; a++) {
            const l = a - n,
              c = this._viewGpuContext.canRenderDetailed(s, r, a);
            o[l] = c.length ? `<div class="${Pcy.CLASS_NAME}" title="Cannot render on GPU: ${c.join(", ")}"></div>` : "";
          }
          this._renderResult = o;
        }
        render(e, n) {
          if (!this._renderResult) return "";
          const i = n - e;
          return i < 0 || i >= this._renderResult.length ? "" : this._renderResult[i];
        }
      }, jZo.CLASS_NAME = "gpu-mark", yah = jZo;
    }
  });
function M1t(t) {
  try {
    return t();
  } catch (e) {
    return Sr(e), null;
  }
}