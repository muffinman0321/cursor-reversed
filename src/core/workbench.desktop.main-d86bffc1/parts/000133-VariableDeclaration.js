var _Qc,
  LVg = W({
    "nativeEditContextUtils.js"() {
      "use strict";

      I(), Jt(), we(), _Qc = class extends Ee {
        constructor(e, t) {
          super(), this._domNode = e, this._onFocusChange = t, this._isFocused = !1, this._isPaused = !1, this._register(Yt(this._domNode, "focus", () => {
            this._isPaused || this.refreshFocusState();
          })), this._register(Yt(this._domNode, "blur", () => {
            this._isPaused || this._handleFocusedChanged(!1);
          }));
        }
        pause() {
          this._isPaused = !0;
        }
        resume() {
          this._isPaused = !1, this.refreshFocusState();
        }
        _handleFocusedChanged(e) {
          this._isFocused !== e && (this._isFocused = e, this._onFocusChange(this._isFocused));
        }
        focus() {
          this._domNode.focus(), this.refreshFocusState();
        }
        refreshFocusState() {
          const e = lYe(this._domNode),
            t = e ? e.activeElement : mS(),
            n = this._domNode === t;
          this._handleFocusedChanged(n);
        }
        get isFocused() {
          return this._isFocused;
        }
      };
    }
  }),
  r0i,
  NVg = W({
    "screenReaderSupport.js"() {
      "use strict";

      I(), Jt(), ut(), Hp(), ao(), vf(), NY(), fQc(), r0i = class {
        constructor(e, t, n, i) {
          this._domNode = e, this._context = t, this._keybindingService = n, this._accessibilityService = i, this._contentLeft = 1, this._contentWidth = 1, this._contentHeight = 1, this._divWidth = 1, this._lineHeight = 1, this._accessibilityPageSize = 1, this._ignoreSelectionChangeTime = 0, this._primarySelection = new Ja(1, 1, 1, 1), this._primaryCursorVisibleRange = null, this._updateConfigurationSettings(), this._updateDomAttributes();
        }
        setIgnoreSelectionChangeTime(e) {
          this._ignoreSelectionChangeTime = Date.now();
        }
        getIgnoreSelectionChangeTime() {
          return this._ignoreSelectionChangeTime;
        }
        resetSelectionChangeTime() {
          this._ignoreSelectionChangeTime = 0;
        }
        onConfigurationChanged(e) {
          this._updateConfigurationSettings(), this._updateDomAttributes(), e.hasChanged(2) && this.writeScreenReaderContent();
        }
        _updateConfigurationSettings() {
          const e = this._context.configuration.options,
            t = e.get(151),
            n = t.wrappingColumn;
          this._contentLeft = t.contentLeft, this._contentWidth = t.contentWidth, this._contentHeight = t.height, this._fontInfo = e.get(52), this._lineHeight = e.get(68), this._accessibilityPageSize = e.get(3), this._divWidth = Math.round(n * this._fontInfo.typicalHalfwidthCharacterWidth);
        }
        _updateDomAttributes() {
          const e = this._context.configuration.options;
          this._domNode.domNode.setAttribute("role", "textbox"), this._domNode.domNode.setAttribute("aria-required", e.get(5) ? "true" : "false"), this._domNode.domNode.setAttribute("aria-multiline", "true"), this._domNode.domNode.setAttribute("aria-autocomplete", e.get(96) ? "none" : "both"), this._domNode.domNode.setAttribute("aria-roledescription", k(181, null)), this._domNode.domNode.setAttribute("aria-label", uus(e, this._keybindingService));
          const t = this._context.viewModel.model.getOptions().tabSize,
            n = e.get(52).spaceWidth;
          this._domNode.domNode.style.tabSize = `${t * n}px`;
          const i = e.get(142),
            r = i !== "inherit" ? i : e.get(137);
          this._domNode.domNode.style.textWrap = r === "off" ? "nowrap" : "wrap";
        }
        onCursorStateChanged(e) {
          this._primarySelection = e.selections[0] ?? new Ja(1, 1, 1, 1);
        }
        prepareRender(e) {
          this.writeScreenReaderContent(), this._primaryCursorVisibleRange = e.visibleRangeForPosition(this._primarySelection.getPosition());
        }
        render(e) {
          if (!this._screenReaderContentState) return;
          if (!this._primaryCursorVisibleRange) {
            this._renderAtTopLeft();
            return;
          }
          const t = this._context.viewLayout.getCurrentScrollLeft(),
            n = this._contentLeft + this._primaryCursorVisibleRange.left - t;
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
            c = this._context.viewLayout.getVerticalOffsetForLineNumber(r) - o;
          this._doRender(c, s, this._contentLeft, this._divWidth, this._lineHeight);
        }
        _renderAtTopLeft() {
          this._doRender(0, 0, 0, this._contentWidth, 1);
        }
        _doRender(e, t, n, i, r) {
          v2(this._domNode, this._fontInfo), this._domNode.setTop(t), this._domNode.setLeft(n), this._domNode.setWidth(i), this._domNode.setHeight(r), this._domNode.domNode.scrollTop = e;
        }
        setAriaOptions(e) {
          e.activeDescendant ? (this._domNode.setAttribute("aria-haspopup", "true"), this._domNode.setAttribute("aria-autocomplete", "list"), this._domNode.setAttribute("aria-activedescendant", e.activeDescendant)) : (this._domNode.setAttribute("aria-haspopup", "false"), this._domNode.setAttribute("aria-autocomplete", "both"), this._domNode.removeAttribute("aria-activedescendant")), e.role && this._domNode.setAttribute("role", e.role);
        }
        writeScreenReaderContent() {
          const e = ua().document.activeElement;
          if (!e || e !== this._domNode.domNode) return;
          this._accessibilityService.isScreenReaderOptimized() ? (this._screenReaderContentState = this._getScreenReaderContentState(), this._domNode.domNode.textContent !== this._screenReaderContentState.value && (this.setIgnoreSelectionChangeTime("setValue"), this._domNode.domNode.textContent = this._screenReaderContentState.value), this._setSelectionOfScreenReaderContent(this._screenReaderContentState.selectionStart, this._screenReaderContentState.selectionEnd)) : (this._screenReaderContentState = void 0, this.setIgnoreSelectionChangeTime("setValue"), this._domNode.domNode.textContent = "");
        }
        get screenReaderContentState() {
          return this._screenReaderContentState;
        }
        _getScreenReaderContentState() {
          const e = {
            getLineCount: () => this._context.viewModel.getLineCount(),
            getLineMaxColumn: t => this._context.viewModel.getLineMaxColumn(t),
            getValueInRange: (t, n) => this._context.viewModel.getValueInRange(t, n),
            getValueLengthInRange: (t, n) => this._context.viewModel.getValueLengthInRange(t, n),
            modifyPosition: (t, n) => this._context.viewModel.modifyPosition(t, n)
          };
          return dus.fromEditorSelection(e, this._primarySelection, this._accessibilityPageSize, this._accessibilityService.getAccessibilitySupport() === 0);
        }
        _setSelectionOfScreenReaderContent(e, t) {
          const i = ua().document.getSelection();
          if (!i) return;
          const r = this._domNode.domNode.firstChild;
          if (!r) return;
          const s = new globalThis.Range();
          s.setStart(r, e), s.setEnd(r, t), this.setIgnoreSelectionChangeTime("setRange"), i.removeAllRanges(), i.addRange(s);
        }
      }, r0i = re([C(2, Yr), C(3, Cm)], r0i);
    }
  }),
  b5t,
  hus = W({
    "positionToOffset.js"() {
      "use strict";

      I(), HT(), uR(), ya(), rr(), lve(), b5t = class {
        constructor(e) {
          this.text = e, this.lineStartOffsetByLineIdx = [], this.lineEndOffsetByLineIdx = [], this.lineStartOffsetByLineIdx.push(0);
          for (let t = 0; t < e.length; t++) e.charAt(t) === `
` && (this.lineStartOffsetByLineIdx.push(t + 1), t > 0 && e.charAt(t - 1) === "\r" ? this.lineEndOffsetByLineIdx.push(t - 1) : this.lineEndOffsetByLineIdx.push(t));
          this.lineEndOffsetByLineIdx.push(e.length);
        }
        getOffset(e) {
          const t = this._validatePosition(e);
          return this.lineStartOffsetByLineIdx[t.lineNumber - 1] + t.column - 1;
        }
        _validatePosition(e) {
          if (e.lineNumber < 1) return new Yn(1, 1);
          const t = this.textLength.lineCount + 1;
          if (e.lineNumber > t) {
            const i = this.getLineLength(t);
            return new Yn(t, i + 1);
          }
          if (e.column < 1) return new Yn(e.lineNumber, 1);
          const n = this.getLineLength(e.lineNumber);
          return e.column - 1 > n ? new Yn(e.lineNumber, n + 1) : e;
        }
        getOffsetRange(e) {
          return new Oh(this.getOffset(e.getStartPosition()), this.getOffset(e.getEndPosition()));
        }
        getPosition(e) {
          const t = gFt(this.lineStartOffsetByLineIdx, r => r <= e),
            n = t + 1,
            i = e - this.lineStartOffsetByLineIdx[t] + 1;
          return new Yn(n, i);
        }
        getRange(e) {
          return _t.fromPositions(this.getPosition(e.start), this.getPosition(e.endExclusive));
        }
        getTextLength(e) {
          return jP.ofRange(this.getRange(e));
        }
        get textLength() {
          const e = this.lineStartOffsetByLineIdx.length - 1;
          return new jP(e, this.text.length - this.lineStartOffsetByLineIdx[e]);
        }
        getLineLength(e) {
          return this.lineEndOffsetByLineIdx[e - 1] - this.lineStartOffsetByLineIdx[e - 1];
        }
      };
    }
  }),
  pus,
  OVg = W({
    "editContextFactory.js"() {
      "use strict";

      I(), (e => {
        function t(n, i) {
          return new n.EditContext(i);
        }
        e.create = t;
      })(pus || (pus = {}));
    }
  }),
  bQc,
  mus,
  yQc = W({
    "nativeEditContextRegistry.js"() {
      "use strict";

      I(), bQc = class {
        constructor() {
          this._nativeEditContextMapping = new Map();
        }
        register(e, t) {
          return this._nativeEditContextMapping.set(e, t), {
            dispose: () => {
              this._nativeEditContextMapping.delete(e);
            }
          };
        }
        get(e) {
          return this._nativeEditContextMapping.get(e);
        }
      }, mus = new bQc();
    }
  }),
  dSn,
  FVg = W({
    "nativeEditContext.js"() {
      "use strict";

      I(), PVg(), e_(), Jt(), II(), jg(), Hr(), nt(), oSn(), mQc(), LVg(), NVg(), rr(), vf(), ya(), hus(), we(), OVg(), Hp(), yQc(), dSn = class extends lus {
        constructor(e, t, n, i, r, s, o) {
          super(t), this._visibleRangeProvider = r, this._accessibilityService = o, this._editContextPrimarySelection = new Ja(1, 1, 1, 1), this._decorations = [], this._primarySelection = new Ja(1, 1, 1, 1), this._targetWindowId = -1, this._scrollTop = 0, this._scrollLeft = 0, this.domNode = new KW(document.createElement("div")), this.domNode.setClassName("native-edit-context"), this._textArea = new KW(document.createElement("textarea")), this._textArea.setClassName("native-edit-context-textarea"), this._textArea.setAttribute("tabindex", "-1"), this.domNode.setAttribute("autocorrect", "off"), this.domNode.setAttribute("autocapitalize", "off"), this.domNode.setAttribute("autocomplete", "off"), this.domNode.setAttribute("spellcheck", "false"), this._updateDomAttributes(), n.appendChild(this.domNode), n.appendChild(this._textArea), this._parent = n.domNode, this._selectionChangeListener = this._register(new on()), this._focusTracker = this._register(new _Qc(this.domNode.domNode, c => {
            c ? (this._selectionChangeListener.value = this._setSelectionChangeListener(i), this._screenReaderSupport.setIgnoreSelectionChangeTime("onFocus")) : this._selectionChangeListener.value = void 0, this._context.viewModel.setHasFocus(c);
          }));
          const a = Ii(this.domNode.domNode);
          this._editContext = pus.create(a), this.setEditContextOnDomNode(), this._screenReaderSupport = s.createInstance(r0i, this.domNode, t), this._register(Yt(this.domNode.domNode, "copy", c => this._ensureClipboardGetsEditorSelection(c))), this._register(Yt(this.domNode.domNode, "cut", c => {
            this._screenReaderSupport.setIgnoreSelectionChangeTime("onCut"), this._ensureClipboardGetsEditorSelection(c), i.cut();
          })), this._register(Yt(this.domNode.domNode, "keyup", c => i.emitKeyUp(new Cu(c)))), this._register(Yt(this.domNode.domNode, "keydown", async c => {
            const l = new Cu(c);
            l.keyCode === ve.KEY_IN_COMPOSITION && l.stopPropagation(), i.emitKeyDown(l);
          })), this._register(Yt(this.domNode.domNode, "beforeinput", async c => {
            (c.inputType === "insertParagraph" || c.inputType === "insertLineBreak") && this._onType(i, {
              text: `
`,
              replacePrevCharCnt: 0,
              replaceNextCharCnt: 0,
              positionDelta: 0
            });
          })), this._register(uSn(this._editContext, "textformatupdate", c => this._handleTextFormatUpdate(c))), this._register(uSn(this._editContext, "characterboundsupdate", c => this._updateCharacterBounds(c))), this._register(uSn(this._editContext, "textupdate", c => {
            this._emitTypeEvent(i, c);
          })), this._register(uSn(this._editContext, "compositionstart", c => {
            i.compositionStart(), this._context.viewModel.onCompositionStart();
          })), this._register(uSn(this._editContext, "compositionend", c => {
            i.compositionEnd(), this._context.viewModel.onCompositionEnd();
          })), this._register(Yt(this._textArea.domNode, "paste", c => {
            if (this._screenReaderSupport.setIgnoreSelectionChangeTime("onPaste"), c.preventDefault(), !c.clipboardData) return;
            let [l, u] = l5t.getTextData(c.clipboardData);
            if (!l) return;
            u = u || c5t.INSTANCE.get(l);
            let h = !1,
              p = null,
              g = null;
            u && (h = this._context.configuration.options.get(38) && !!u.isFromEmptySelection, p = typeof u.multicursorText < "u" ? u.multicursorText : null, g = u.mode), i.paste(l, h, p, g);
          })), this._register(mus.register(e, this));
        }
        dispose() {
          this.domNode.domNode.blur(), this.domNode.domNode.remove(), this._textArea.domNode.remove(), super.dispose();
        }
        setAriaOptions(e) {
          this._screenReaderSupport.setAriaOptions(e);
        }
        getLastRenderData() {
          return this._primarySelection.getPosition();
        }
        prepareRender(e) {
          this._screenReaderSupport.prepareRender(e), this._updateEditContext(), this._updateSelectionAndControlBounds(e);
        }
        render(e) {
          this._screenReaderSupport.render(e);
        }
        onCursorStateChanged(e) {
          return this._primarySelection = e.modelSelections[0] ?? new Ja(1, 1, 1, 1), this._screenReaderSupport.onCursorStateChanged(e), this._updateEditContext(), !0;
        }
        onConfigurationChanged(e) {
          return this._screenReaderSupport.onConfigurationChanged(e), this._updateDomAttributes(), !0;
        }
        onDecorationsChanged(e) {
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
          return this._scrollLeft = e.scrollLeft, this._scrollTop = e.scrollTop, !0;
        }
        onZonesChanged(e) {
          return !0;
        }
        executePaste() {
          this._onWillPaste();
          try {
            this._focusTracker.pause(), this._textArea.focus();
            const e = this._textArea.domNode.ownerDocument.execCommand("paste");
            return this._textArea.domNode.textContent = "", this.domNode.focus(), e;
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
          const e = Ii(this.domNode.domNode),
            t = CU(e);
          this._targetWindowId !== t && (this.domNode.domNode.editContext = this._editContext, this._targetWindowId = t);
        }
        _updateDomAttributes() {
          const e = this._context.configuration.options;
          this.domNode.domNode.setAttribute("tabindex", String(e.get(129)));
        }
        _updateEditContext() {
          const e = this._getNewEditContextState();
          e && (this._editContext.updateText(0, Number.MAX_SAFE_INTEGER, e.text ?? " "), this._editContext.updateSelection(e.selectionStartOffset, e.selectionEndOffset), this._editContextPrimarySelection = e.editContextPrimarySelection);
        }
        _emitTypeEvent(e, t) {
          if (!this._editContext || !this._editContextPrimarySelection.equalsSelection(this._primarySelection)) return;
          const n = this._context.viewModel.model,
            i = this._editContextStartPosition(),
            r = n.getOffsetAt(i),
            s = n.getOffsetAt(this._primarySelection.getEndPosition()),
            o = n.getOffsetAt(this._primarySelection.getStartPosition()),
            a = s - r,
            c = o - r;
          let l = 0,
            u = 0;
          t.updateRangeEnd > a && (l = t.updateRangeEnd - a), t.updateRangeStart < c && (u = c - t.updateRangeStart);
          let h = "";
          c < t.updateRangeStart && (h += this._editContext.text.substring(c, t.updateRangeStart)), h += t.text, a > t.updateRangeEnd && (h += this._editContext.text.substring(t.updateRangeEnd, a));
          let p = 0;
          t.selectionStart === t.selectionEnd && c === a && (p = t.selectionStart - (t.updateRangeStart + t.text.length));
          const g = {
            text: h,
            replacePrevCharCnt: u,
            replaceNextCharCnt: l,
            positionDelta: p
          };
          this._onType(e, g), this._updateEditContext();
        }
        _onType(e, t) {
          t.replacePrevCharCnt || t.replaceNextCharCnt || t.positionDelta ? e.compositionType(t.text, t.replacePrevCharCnt, t.replaceNextCharCnt, t.positionDelta) : e.type(t.text);
        }
        _getNewEditContextState() {
          const e = this._primarySelection,
            t = this._context.viewModel.model;
          if (!t.isValidRange(e)) return;
          const n = e.startLineNumber,
            i = e.endLineNumber,
            r = t.getLineMaxColumn(i),
            s = new _t(n, 1, i, r),
            o = t.getValueInRange(s, 0),
            a = e.startColumn - 1,
            c = o.length + e.endColumn - r;
          return {
            text: o,
            selectionStartOffset: a,
            selectionEndOffset: c,
            editContextPrimarySelection: e
          };
        }
        _editContextStartPosition() {
          return new Yn(this._editContextPrimarySelection.startLineNumber, 1);
        }
        _handleTextFormatUpdate(e) {
          if (!this._editContext) return;
          const t = e.getTextFormats(),
            n = this._editContextStartPosition(),
            i = [];
          t.forEach(r => {
            const s = this._context.viewModel.model,
              o = s.getOffsetAt(n),
              a = s.getPositionAt(o + r.rangeStart),
              c = s.getPositionAt(o + r.rangeEnd),
              l = _t.fromPositions(a, c),
              u = r.underlineThickness.toLowerCase();
            let h = "edit-context-composition-none";
            switch (u) {
              case "thin":
                h = "edit-context-composition-secondary";
                break;
              case "thick":
                h = "edit-context-composition-primary";
                break;
            }
            i.push({
              range: l,
              options: {
                description: "textFormatDecoration",
                inlineClassName: h
              }
            });
          }), this._decorations = this._context.viewModel.model.deltaDecorations(this._decorations, i);
        }
        _updateSelectionAndControlBounds(e) {
          if (!this._parent) return;
          const t = this._context.configuration.options,
            n = t.get(68),
            i = t.get(151).contentLeft,
            r = this._parent.getBoundingClientRect(),
            s = this._primarySelection.getStartPosition(),
            o = this._context.viewModel.coordinatesConverter.convertModelPositionToViewPosition(s),
            a = this._context.viewLayout.getVerticalOffsetForLineNumber(o.lineNumber),
            c = r.top + a - this._scrollTop,
            l = (this._primarySelection.endLineNumber - this._primarySelection.startLineNumber + 1) * n;
          let u = r.left + i - this._scrollLeft,
            h;
          if (this._primarySelection.isEmpty()) {
            const g = e.visibleRangeForPosition(o);
            g && (u += g.left), h = 0;
          } else h = r.width - i;
          const p = new DOMRect(u, c, h, l);
          this._editContext.updateSelectionBounds(p), this._editContext.updateControlBounds(p);
        }
        _updateCharacterBounds(e) {
          if (!this._parent) return;
          const t = this._context.configuration.options,
            n = t.get(52).typicalHalfwidthCharacterWidth,
            i = t.get(68),
            r = t.get(151).contentLeft,
            s = this._parent.getBoundingClientRect(),
            o = [],
            a = new b5t(this._editContext.text);
          for (let c = e.rangeStart; c < e.rangeEnd; c++) {
            const l = a.getPosition(c),
              u = this._editContextPrimarySelection.startLineNumber - 1,
              h = new Yn(u + l.lineNumber, l.column),
              p = h.delta(0, 1),
              g = _t.fromPositions(h, p),
              f = this._context.viewModel.coordinatesConverter.convertModelRangeToViewRange(g),
              v = this._visibleRangeProvider.linesVisibleRangesForRange(f, !0) ?? [],
              b = this._context.viewLayout.getVerticalOffsetForLineNumber(f.startLineNumber),
              y = s.top + b - this._scrollTop;
            let w = 0,
              E = n;
            if (v.length > 0) for (const x of v[0].ranges) {
              w = x.left, E = x.width;
              break;
            }
            o.push(new DOMRect(s.left + r + w - this._scrollLeft, y, E, i));
          }
          this._editContext.updateCharacterBounds(e.rangeStart, o);
        }
        _ensureClipboardGetsEditorSelection(e) {
          const t = this._context.configuration.options,
            n = t.get(38),
            i = t.get(25),
            r = this._context.viewModel.getCursorStates().map(a => a.modelState.selection),
            s = LXc(this._context.viewModel, r, n, i),
            o = {
              version: 1,
              isFromEmptySelection: s.isFromEmptySelection,
              multicursorText: s.multicursorText,
              mode: s.mode
            };
          c5t.INSTANCE.set(w5 ? s.text.replace(/\r\n/g, `
`) : s.text, o), e.preventDefault(), e.clipboardData && l5t.setTextData(e.clipboardData, s.text, s.html, o);
        }
        _setSelectionChangeListener(e) {
          let t = 0;
          return Yt(this.domNode.domNode.ownerDocument, "selectionchange", () => {
            const n = this._accessibilityService.isScreenReaderOptimized();
            if (!this.isFocused() || !n) return;
            const i = this._screenReaderSupport.screenReaderContentState;
            if (!i) return;
            const r = Date.now(),
              s = r - t;
            if (t = r, s < 5) return;
            const o = r - this._screenReaderSupport.getIgnoreSelectionChangeTime();
            if (this._screenReaderSupport.resetSelectionChangeTime(), o < 100) return;
            const c = ua().document.getSelection();
            if (!c || c.rangeCount === 0) return;
            const u = c.getRangeAt(0),
              h = this._context.viewModel,
              p = h.model,
              f = h.coordinatesConverter.convertViewPositionToModelPosition(i.startPositionWithinEditor),
              v = p.getOffsetAt(f);
            let b = u.startOffset + v,
              y = u.endOffset + v;
            if (p.getEndOfLineSequence() === 1) {
              const M = i.value,
                D = new b5t(M),
                L = D.getPosition(u.startOffset),
                O = D.getPosition(u.endOffset);
              b += L.lineNumber - 1, y += O.lineNumber - 1;
            }
            const E = p.getPositionAt(b),
              x = p.getPositionAt(y),
              A = Ja.fromPositions(E, x);
            e.setSelection(A);
          });
        }
      }, dSn = re([C(5, wt), C(6, Cm)], dSn);
    }
  }),
  SQc,
  BVg = W({
    "rulersGpu.js"() {
      "use strict";

      I(), OU(), Tm(), RV(), Ya(), SQc = class extends YW {
        constructor(e, t) {
          super(e), this._viewGpuContext = t, this._gpuShapes = [], this._register(Kc(n => this._updateEntries(n)));
        }
        onConfigurationChanged(e) {
          return this._updateEntries(void 0), !0;
        }
        prepareRender(e) {}
        render(e) {}
        _updateEntries(e) {
          const t = this._context.configuration.options,
            n = t.get(107),
            i = t.get(52).typicalHalfwidthCharacterWidth,
            r = this._viewGpuContext.devicePixelRatio.read(e);
          for (let s = 0, o = n.length; s < o; s++) {
            const a = n[s],
              c = this._gpuShapes[s],
              l = a.color ? Ri.fromHex(a.color) : this._context.theme.getColor(aqc) ?? Ri.white,
              u = [a.column * i * r, 0, Math.max(1, Math.ceil(r)), Number.MAX_SAFE_INTEGER, l.rgba.r / 255, l.rgba.g / 255, l.rgba.b / 255, l.rgba.a];
            c ? c.setRaw(u) : this._gpuShapes[s] = this._viewGpuContext.rectangleRenderer.register(...u);
          }
          for (; this._gpuShapes.length > n.length;) this._gpuShapes.splice(-1, 1)[0].dispose();
        }
      };
    }
  }),
  UVg = W({
    "gpuMark.css"() {}
  }),
  gus,
  kQc,
  $Vg = W({
    "gpuMark.js"() {
      "use strict";

      I(), rXe(), Nls(), UVg(), gus = class fYm extends r6e {
        constructor(t, n) {
          super(), this._viewGpuContext = n, this._context = t, this._renderResult = null, this._context.addEventHandler(this);
        }
        dispose() {
          this._context.removeEventHandler(this), this._renderResult = null, super.dispose();
        }
        onConfigurationChanged(t) {
          return !0;
        }
        onCursorStateChanged(t) {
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
          return t.scrollTopChanged;
        }
        onZonesChanged(t) {
          return !0;
        }
        onDecorationsChanged(t) {
          return !0;
        }
        prepareRender(t) {
          const n = t.visibleRange.startLineNumber,
            i = t.visibleRange.endLineNumber,
            r = t.viewportData,
            s = new aSn(this._context.configuration, this._context.theme.type),
            o = [];
          for (let a = n; a <= i; a++) {
            const c = a - n,
              l = this._viewGpuContext.canRenderDetailed(s, r, a);
            o[c] = l.length ? `<div class="${fYm.CLASS_NAME}" title="Cannot render on GPU: ${l.join(", ")}"></div>` : "";
          }
          this._renderResult = o;
        }
        render(t, n) {
          if (!this._renderResult) return "";
          const i = n - t;
          return i < 0 || i >= this._renderResult.length ? "" : this._renderResult[i];
        }
      }, gus.CLASS_NAME = "gpu-mark", kQc = gus;
    }
  });
function oXe(e) {
  try {
    return e();
  } catch (t) {
    return Vr(t), null;
  }
}