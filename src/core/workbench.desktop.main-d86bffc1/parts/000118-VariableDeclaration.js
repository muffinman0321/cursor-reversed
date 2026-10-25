var HCi,
  c5t,
  WCi,
  l5t,
  oSn = W({
    "clipboardUtils.js"() {
      "use strict";

      I(), qn(), E6(), HCi = class {
        constructor() {
          this._lastState = null;
        }
        set(t, n) {
          this._lastState = {
            lastCopiedValue: t,
            data: n
          };
        }
        get(t) {
          return this._lastState && this._lastState.lastCopiedValue === t ? this._lastState.data : (this._lastState = null, null);
        }
      }, HCi.INSTANCE = new HCi(), c5t = HCi, WCi = {
        forceCopyWithSyntaxHighlighting: !1
      }, l5t = {
        getTextData(e) {
          const t = e.getData(ab.text);
          let n = null;
          const i = e.getData("vscode-editor-data");
          if (typeof i == "string") try {
            n = JSON.parse(i), n.version !== 1 && (n = null);
          } catch {}
          return t.length === 0 && n === null && e.files.length > 0 ? [Array.prototype.slice.call(e.files, 0).map(s => s.name).join(`
`), null] : [t, n];
        },
        setTextData(e, t, n, i) {
          e.setData(ab.text, t), typeof n == "string" && e.setData("text/html", n), e.setData("vscode-editor-data", JSON.stringify(i));
        }
      };
    }
  }),
  gse,
  GCi,
  QW,
  NXc = W({
    "textAreaEditContextState.js"() {
      "use strict";

      I(), Ls(), gse = !1, GCi = class oPr {
        constructor(t, n, i, r, s) {
          this.value = t, this.selectionStart = n, this.selectionEnd = i, this.selection = r, this.newlineCountBeforeSelection = s;
        }
        toString() {
          return `[ <${this.value}>, selectionStart: ${this.selectionStart}, selectionEnd: ${this.selectionEnd}]`;
        }
        static readFromTextArea(t, n) {
          const i = t.getValue(),
            r = t.getSelectionStart(),
            s = t.getSelectionEnd();
          let o;
          if (n) {
            const a = i.substring(0, r),
              c = n.value.substring(0, n.selectionStart);
            a === c && (o = n.newlineCountBeforeSelection);
          }
          return new oPr(i, r, s, null, o);
        }
        collapseSelection() {
          return this.selectionStart === this.value.length ? this : new oPr(this.value, this.value.length, this.value.length, null, void 0);
        }
        isWrittenToTextArea(t, n) {
          const i = this.value === t.getValue();
          return n ? this.selectionStart === t.getSelectionStart() && this.selectionEnd === t.getSelectionEnd() && i : i;
        }
        writeToTextArea(t, n, i) {
          gse && console.log(`writeToTextArea ${t}: ${this.toString()}`), n.setValue(t, this.value), i && n.setSelectionRange(t, this.selectionStart, this.selectionEnd);
        }
        deduceEditorPosition(t) {
          if (t <= this.selectionStart) {
            const r = this.value.substring(t, this.selectionStart);
            return this._finishDeduceEditorPosition(this.selection?.getStartPosition() ?? null, r, -1);
          }
          if (t >= this.selectionEnd) {
            const r = this.value.substring(this.selectionEnd, t);
            return this._finishDeduceEditorPosition(this.selection?.getEndPosition() ?? null, r, 1);
          }
          const n = this.value.substring(this.selectionStart, t);
          if (n.indexOf("\u2026") === -1) return this._finishDeduceEditorPosition(this.selection?.getStartPosition() ?? null, n, 1);
          const i = this.value.substring(t, this.selectionEnd);
          return this._finishDeduceEditorPosition(this.selection?.getEndPosition() ?? null, i, -1);
        }
        _finishDeduceEditorPosition(t, n, i) {
          let r = 0,
            s = -1;
          for (; (s = n.indexOf(`
`, s + 1)) !== -1;) r++;
          return [t, i * n.length, r];
        }
        static deduceInput(t, n, i) {
          if (!t) return {
            text: "",
            replacePrevCharCnt: 0,
            replaceNextCharCnt: 0,
            positionDelta: 0
          };
          gse && (console.log("------------------------deduceInput"), console.log(`PREVIOUS STATE: ${t.toString()}`), console.log(`CURRENT STATE: ${n.toString()}`));
          const r = Math.min(Vre(t.value, n.value), t.selectionStart, n.selectionStart),
            s = Math.min(GKe(t.value, n.value), t.value.length - t.selectionEnd, n.value.length - n.selectionEnd),
            o = t.value.substring(r, t.value.length - s),
            a = n.value.substring(r, n.value.length - s),
            c = t.selectionStart - r,
            l = t.selectionEnd - r,
            u = n.selectionStart - r,
            h = n.selectionEnd - r;
          if (gse && (console.log(`AFTER DIFFING PREVIOUS STATE: <${o}>, selectionStart: ${c}, selectionEnd: ${l}`), console.log(`AFTER DIFFING CURRENT STATE: <${a}>, selectionStart: ${u}, selectionEnd: ${h}`)), u === h) {
            const g = t.selectionStart - r;
            return gse && console.log(`REMOVE PREVIOUS: ${g} chars`), {
              text: a,
              replacePrevCharCnt: g,
              replaceNextCharCnt: 0,
              positionDelta: 0
            };
          }
          const p = l - c;
          return {
            text: a,
            replacePrevCharCnt: p,
            replaceNextCharCnt: 0,
            positionDelta: 0
          };
        }
        static deduceAndroidCompositionInput(t, n) {
          if (!t) return {
            text: "",
            replacePrevCharCnt: 0,
            replaceNextCharCnt: 0,
            positionDelta: 0
          };
          if (gse && (console.log("------------------------deduceAndroidCompositionInput"), console.log(`PREVIOUS STATE: ${t.toString()}`), console.log(`CURRENT STATE: ${n.toString()}`)), t.value === n.value) return {
            text: "",
            replacePrevCharCnt: 0,
            replaceNextCharCnt: 0,
            positionDelta: n.selectionEnd - t.selectionEnd
          };
          const i = Math.min(Vre(t.value, n.value), t.selectionEnd),
            r = Math.min(GKe(t.value, n.value), t.value.length - t.selectionEnd),
            s = t.value.substring(i, t.value.length - r),
            o = n.value.substring(i, n.value.length - r),
            a = t.selectionStart - i,
            c = t.selectionEnd - i,
            l = n.selectionStart - i,
            u = n.selectionEnd - i;
          return gse && (console.log(`AFTER DIFFING PREVIOUS STATE: <${s}>, selectionStart: ${a}, selectionEnd: ${c}`), console.log(`AFTER DIFFING CURRENT STATE: <${o}>, selectionStart: ${l}, selectionEnd: ${u}`)), {
            text: o,
            replacePrevCharCnt: c,
            replaceNextCharCnt: s.length - c,
            positionDelta: u - o.length
          };
        }
        static fromScreenReaderContentState(t) {
          return new oPr(t.value, t.selectionStart, t.selectionEnd, t.selection, t.newlineCountBeforeSelection);
        }
      }, GCi.EMPTY = new GCi("", 0, 0, null, void 0), QW = GCi;
    }
  }),
  jCi,
  OXc,
  VCi,
  FXc,
  BXc = W({
    "textAreaEditContextInput.js"() {
      "use strict";

      I(), e_(), Jt(), f$(), jg(), Zcs(), gn(), Ct(), Hr(), we(), qn(), Ls(), vf(), Hp(), Xn(), oSn(), NXc(), (e => {
        e.Tap = "-monaco-textarea-synthetic-tap";
      })(jCi || (jCi = {})), OXc = class {
        constructor() {
          this._lastTypeTextLength = 0;
        }
        handleCompositionUpdate(e) {
          e = e || "";
          const t = {
            text: e,
            replacePrevCharCnt: this._lastTypeTextLength,
            replaceNextCharCnt: 0,
            positionDelta: 0
          };
          return this._lastTypeTextLength = e.length, t;
        }
      }, VCi = class extends Ee {
        constructor(e, t, n, i, r, s) {
          super(), this._host = e, this._textArea = t, this._OS = n, this._browser = i, this._accessibilityService = r, this._logService = s, this._onFocus = this._register(new be()), this.onFocus = this._onFocus.event, this._onBlur = this._register(new be()), this.onBlur = this._onBlur.event, this._onKeyDown = this._register(new be()), this.onKeyDown = this._onKeyDown.event, this._onKeyUp = this._register(new be()), this.onKeyUp = this._onKeyUp.event, this._onCut = this._register(new be()), this.onCut = this._onCut.event, this._onPaste = this._register(new be()), this.onPaste = this._onPaste.event, this._onType = this._register(new be()), this.onType = this._onType.event, this._onCompositionStart = this._register(new be()), this.onCompositionStart = this._onCompositionStart.event, this._onCompositionUpdate = this._register(new be()), this.onCompositionUpdate = this._onCompositionUpdate.event, this._onCompositionEnd = this._register(new be()), this.onCompositionEnd = this._onCompositionEnd.event, this._onSelectionChangeRequest = this._register(new be()), this.onSelectionChangeRequest = this._onSelectionChangeRequest.event, this._asyncFocusGainWriteScreenReaderContent = this._register(new on()), this._selectionChangeListener = this._register(new on()), this._asyncTriggerCut = this._register(new sc(() => this._onCut.fire(), 0)), this._textAreaState = QW.EMPTY, this._accessibilityService.isScreenReaderOptimized() && this.writeNativeTextAreaContent("ctor"), this._register(It.runAndSubscribe(this._accessibilityService.onDidChangeScreenReaderOptimized, () => {
            this._accessibilityService.isScreenReaderOptimized() && !this._asyncFocusGainWriteScreenReaderContent.value ? this._asyncFocusGainWriteScreenReaderContent.value = this._register(new sc(() => this.writeNativeTextAreaContent("asyncFocusGain"), 0)) : this._asyncFocusGainWriteScreenReaderContent.clear();
          })), this._hasFocus = !1, this._currentComposition = null;
          let o = null;
          this._register(this._textArea.onKeyDown(a => {
            const c = new Cu(a);
            (c.keyCode === ve.KEY_IN_COMPOSITION || this._currentComposition && c.keyCode === ve.Backspace) && c.stopPropagation(), c.equals(ve.Escape) && c.preventDefault(), o = c, this._onKeyDown.fire(c);
          })), this._register(this._textArea.onKeyUp(a => {
            const c = new Cu(a);
            this._onKeyUp.fire(c);
          })), this._register(this._textArea.onCompositionStart(a => {
            gse && console.log("[compositionstart]", a);
            const c = new OXc();
            if (this._currentComposition) {
              this._currentComposition = c;
              return;
            }
            if (this._currentComposition = c, this._OS === Wl.Macintosh && o && o.equals(ve.KEY_IN_COMPOSITION) && this._textAreaState.selectionStart === this._textAreaState.selectionEnd && this._textAreaState.selectionStart > 0 && this._textAreaState.value.substr(this._textAreaState.selectionStart - 1, 1) === a.data && (o.code === "ArrowRight" || o.code === "ArrowLeft")) {
              gse && console.log("[compositionstart] Handling long press case on macOS + arrow key", a), c.handleCompositionUpdate("x"), this._onCompositionStart.fire({
                data: a.data
              });
              return;
            }
            if (this._browser.isAndroid) {
              this._onCompositionStart.fire({
                data: a.data
              });
              return;
            }
            this._onCompositionStart.fire({
              data: a.data
            });
          })), this._register(this._textArea.onCompositionUpdate(a => {
            gse && console.log("[compositionupdate]", a);
            const c = this._currentComposition;
            if (!c) return;
            if (this._browser.isAndroid) {
              const u = QW.readFromTextArea(this._textArea, this._textAreaState),
                h = QW.deduceAndroidCompositionInput(this._textAreaState, u);
              this._textAreaState = u, this._onType.fire(h), this._onCompositionUpdate.fire(a);
              return;
            }
            const l = c.handleCompositionUpdate(a.data);
            this._textAreaState = QW.readFromTextArea(this._textArea, this._textAreaState), this._onType.fire(l), this._onCompositionUpdate.fire(a);
          })), this._register(this._textArea.onCompositionEnd(a => {
            gse && console.log("[compositionend]", a);
            const c = this._currentComposition;
            if (!c) return;
            if (this._currentComposition = null, this._browser.isAndroid) {
              const u = QW.readFromTextArea(this._textArea, this._textAreaState),
                h = QW.deduceAndroidCompositionInput(this._textAreaState, u);
              this._textAreaState = u, this._onType.fire(h), this._onCompositionEnd.fire();
              return;
            }
            const l = c.handleCompositionUpdate(a.data);
            this._textAreaState = QW.readFromTextArea(this._textArea, this._textAreaState), this._onType.fire(l), this._onCompositionEnd.fire();
          })), this._register(this._textArea.onInput(a => {
            if (gse && console.log("[input]", a), this._textArea.setIgnoreSelectionChangeTime("received input event"), this._currentComposition) return;
            const c = QW.readFromTextArea(this._textArea, this._textAreaState),
              l = QW.deduceInput(this._textAreaState, c, this._OS === Wl.Macintosh);
            l.replacePrevCharCnt === 0 && l.text.length === 1 && (jO(l.text.charCodeAt(0)) || l.text.charCodeAt(0) === 127) || (this._textAreaState = c, (l.text !== "" || l.replacePrevCharCnt !== 0 || l.replaceNextCharCnt !== 0 || l.positionDelta !== 0) && this._onType.fire(l));
          })), this._register(this._textArea.onCut(a => {
            this._textArea.setIgnoreSelectionChangeTime("received cut event"), this._ensureClipboardGetsEditorSelection(a), this._asyncTriggerCut.schedule();
          })), this._register(this._textArea.onCopy(a => {
            this._ensureClipboardGetsEditorSelection(a);
          })), this._register(this._textArea.onPaste(a => {
            if (this._textArea.setIgnoreSelectionChangeTime("received paste event"), a.preventDefault(), !a.clipboardData) return;
            let [c, l] = l5t.getTextData(a.clipboardData);
            c && (l = l || c5t.INSTANCE.get(c), this._onPaste.fire({
              text: c,
              metadata: l
            }));
          })), this._register(this._textArea.onFocus(() => {
            const a = this._hasFocus;
            this._setHasFocus(!0), this._accessibilityService.isScreenReaderOptimized() && this._browser.isSafari && !a && this._hasFocus && (this._asyncFocusGainWriteScreenReaderContent.value || (this._asyncFocusGainWriteScreenReaderContent.value = new sc(() => this.writeNativeTextAreaContent("asyncFocusGain"), 0)), this._asyncFocusGainWriteScreenReaderContent.value.schedule());
          })), this._register(this._textArea.onBlur(() => {
            this._currentComposition && (this._currentComposition = null, this.writeNativeTextAreaContent("blurWithoutCompositionEnd"), this._onCompositionEnd.fire()), this._setHasFocus(!1);
          })), this._register(this._textArea.onSyntheticTap(() => {
            this._browser.isAndroid && this._currentComposition && (this._currentComposition = null, this.writeNativeTextAreaContent("tapWithoutCompositionEnd"), this._onCompositionEnd.fire());
          }));
        }
        get textAreaState() {
          return this._textAreaState;
        }
        _initializeFromTest() {
          this._hasFocus = !0, this._textAreaState = QW.readFromTextArea(this._textArea, null);
        }
        _installSelectionChangeListener() {
          let e = 0;
          return Yt(this._textArea.ownerDocument, "selectionchange", t => {
            if (n0e.onSelectionChange(), !this._hasFocus || this._currentComposition || !this._browser.isChrome) return;
            const n = Date.now(),
              i = n - e;
            if (e = n, i < 5) return;
            const r = n - this._textArea.getIgnoreSelectionChangeTime();
            if (this._textArea.resetSelectionChangeTime(), r < 100 || !this._textAreaState.selection) return;
            const s = this._textArea.getValue();
            if (this._textAreaState.value !== s) return;
            const o = this._textArea.getSelectionStart(),
              a = this._textArea.getSelectionEnd();
            if (this._textAreaState.selectionStart === o && this._textAreaState.selectionEnd === a) return;
            const c = this._textAreaState.deduceEditorPosition(o),
              l = this._host.deduceModelPosition(c[0], c[1], c[2]),
              u = this._textAreaState.deduceEditorPosition(a),
              h = this._host.deduceModelPosition(u[0], u[1], u[2]),
              p = new Ja(l.lineNumber, l.column, h.lineNumber, h.column);
            this._onSelectionChangeRequest.fire(p);
          });
        }
        focusTextArea() {
          this._setHasFocus(!0), this.refreshFocusState();
        }
        isFocused() {
          return this._hasFocus;
        }
        refreshFocusState() {
          this._setHasFocus(this._textArea.hasFocus());
        }
        _setHasFocus(e) {
          this._hasFocus !== e && (this._hasFocus = e, this._hasFocus ? this._selectionChangeListener.value = this._installSelectionChangeListener() : this._selectionChangeListener.clear(), this._hasFocus && this.writeNativeTextAreaContent("focusgain"), this._hasFocus ? this._onFocus.fire() : this._onBlur.fire());
        }
        _setAndWriteTextAreaState(e, t) {
          this._hasFocus || (t = t.collapseSelection()), t.isWrittenToTextArea(this._textArea, this._hasFocus) || this._logService.trace(`writeTextAreaState(reason: ${e})`), t.writeToTextArea(e, this._textArea, this._hasFocus), this._textAreaState = t;
        }
        writeNativeTextAreaContent(e) {
          !this._accessibilityService.isScreenReaderOptimized() && e === "render" || this._currentComposition || this._setAndWriteTextAreaState(e, this._host.getScreenReaderContent());
        }
        _ensureClipboardGetsEditorSelection(e) {
          const t = this._host.getDataToCopy(),
            n = {
              version: 1,
              isFromEmptySelection: t.isFromEmptySelection,
              multicursorText: t.multicursorText,
              mode: t.mode
            };
          c5t.INSTANCE.set(this._browser.isFirefox ? t.text.replace(/\r\n/g, `
`) : t.text, n), e.preventDefault(), e.clipboardData && l5t.setTextData(e.clipboardData, t.text, t.html, n);
        }
      }, VCi = re([C(4, Cm), C(5, Gn)], VCi), FXc = class extends Ee {
        constructor(e) {
          super(), this._actual = e, this._onSyntheticTap = this._register(new be()), this.onSyntheticTap = this._onSyntheticTap.event, this.onKeyDown = this._register(new _p(this._actual, "keydown")).event, this.onKeyPress = this._register(new _p(this._actual, "keypress")).event, this.onKeyUp = this._register(new _p(this._actual, "keyup")).event, this.onCompositionStart = this._register(new _p(this._actual, "compositionstart")).event, this.onCompositionUpdate = this._register(new _p(this._actual, "compositionupdate")).event, this.onCompositionEnd = this._register(new _p(this._actual, "compositionend")).event, this.onBeforeInput = this._register(new _p(this._actual, "beforeinput")).event, this.onInput = this._register(new _p(this._actual, "input")).event, this.onCut = this._register(new _p(this._actual, "cut")).event, this.onCopy = this._register(new _p(this._actual, "copy")).event, this.onPaste = this._register(new _p(this._actual, "paste")).event, this.onFocus = this._register(new _p(this._actual, "focus")).event, this.onBlur = this._register(new _p(this._actual, "blur")).event, this._ignoreSelectionChangeTime = 0, this._register(this.onKeyDown(() => n0e.onKeyDown())), this._register(this.onBeforeInput(() => n0e.onBeforeInput())), this._register(this.onInput(() => n0e.onInput())), this._register(this.onKeyUp(() => n0e.onKeyUp())), this._register(Yt(this._actual, jCi.Tap, () => this._onSyntheticTap.fire()));
        }
        get ownerDocument() {
          return this._actual.ownerDocument;
        }
        hasFocus() {
          const e = lYe(this._actual);
          return e ? e.activeElement === this._actual : this._actual.isConnected ? mS() === this._actual : !1;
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
        getValue() {
          return this._actual.value;
        }
        setValue(e, t) {
          const n = this._actual;
          n.value !== t && (this.setIgnoreSelectionChangeTime("setValue"), n.value = t);
        }
        getSelectionStart() {
          return this._actual.selectionDirection === "backward" ? this._actual.selectionEnd : this._actual.selectionStart;
        }
        getSelectionEnd() {
          return this._actual.selectionDirection === "backward" ? this._actual.selectionStart : this._actual.selectionEnd;
        }
        setSelectionRange(e, t, n) {
          const i = this._actual;
          let r = null;
          const s = lYe(i);
          s ? r = s.activeElement : r = mS();
          const o = Ii(r),
            a = r === i,
            c = i.selectionStart,
            l = i.selectionEnd;
          if (a && c === t && l === n) {
            w5 && o.parent !== o && i.focus();
            return;
          }
          if (a) {
            this.setIgnoreSelectionChangeTime("setSelectionRange"), i.setSelectionRange(t, n), w5 && o.parent !== o && i.focus();
            return;
          }
          try {
            const u = _7g(i);
            this.setIgnoreSelectionChangeTime("setSelectionRange"), i.focus(), i.setSelectionRange(t, n), b7g(i, u);
          } catch {}
        }
      };
    }
  }),
  UXc,
  $Xc,
  HXc,
  gjg = W({
    "pointerHandler.js"() {
      "use strict";

      I(), sMe(), Jt(), xI(), ro(), we(), qn(), mjg(), i5t(), BXc(), UXc = class extends $Ci {
        constructor(e, t, n) {
          super(e, t, n), this._register(ZT.addTarget(this.viewHelper.linesContentDomNode)), this._register(Yt(this.viewHelper.linesContentDomNode, sv.Tap, r => this.onTap(r))), this._register(Yt(this.viewHelper.linesContentDomNode, sv.Change, r => this.onChange(r))), this._register(Yt(this.viewHelper.linesContentDomNode, sv.Contextmenu, r => this._onContextMenu(new FMe(r, !1, this.viewHelper.viewDomNode), !1))), this._lastPointerType = "mouse", this._register(Yt(this.viewHelper.linesContentDomNode, "pointerdown", r => {
            const s = r.pointerType;
            if (s === "mouse") {
              this._lastPointerType = "mouse";
              return;
            } else s === "touch" ? this._lastPointerType = "touch" : this._lastPointerType = "pen";
          }));
          const i = new iXc(this.viewHelper.viewDomNode);
          this._register(i.onPointerMove(this.viewHelper.viewDomNode, r => this._onMouseMove(r))), this._register(i.onPointerUp(this.viewHelper.viewDomNode, r => this._onMouseUp(r))), this._register(i.onPointerLeave(this.viewHelper.viewDomNode, r => this._onMouseLeave(r))), this._register(i.onPointerDown(this.viewHelper.viewDomNode, (r, s) => this._onMouseDown(r, s)));
        }
        onTap(e) {
          !e.initialTarget || !this.viewHelper.linesContentDomNode.contains(e.initialTarget) || (e.preventDefault(), this.viewHelper.focusTextArea(), this._dispatchGesture(e, !1));
        }
        onChange(e) {
          this._lastPointerType === "touch" && this._context.viewModel.viewLayout.deltaScrollNow(-e.translationX, -e.translationY), this._lastPointerType === "pen" && this._dispatchGesture(e, !0);
        }
        _dispatchGesture(e, t) {
          const n = this._createMouseTarget(new FMe(e, !1, this.viewHelper.viewDomNode), !1);
          n.position && this.viewController.dispatchMouse({
            position: n.position,
            mouseColumn: n.position.column,
            startedOnLineNumbers: !1,
            revealType: 1,
            mouseDownCount: e.tapCount,
            inSelectionMode: t,
            altKey: !1,
            ctrlKey: !1,
            metaKey: !1,
            shiftKey: !1,
            leftButton: !1,
            middleButton: !1,
            onInjectedText: n.type === 6 && n.detail.injectedText !== null
          });
        }
        _onMouseDown(e, t) {
          e.browserEvent.pointerType !== "touch" && super._onMouseDown(e, t);
        }
      }, $Xc = class extends $Ci {
        constructor(e, t, n) {
          super(e, t, n), this._register(ZT.addTarget(this.viewHelper.linesContentDomNode)), this._register(Yt(this.viewHelper.linesContentDomNode, sv.Tap, i => this.onTap(i))), this._register(Yt(this.viewHelper.linesContentDomNode, sv.Change, i => this.onChange(i))), this._register(Yt(this.viewHelper.linesContentDomNode, sv.Contextmenu, i => this._onContextMenu(new FMe(i, !1, this.viewHelper.viewDomNode), !1)));
        }
        onTap(e) {
          e.preventDefault(), this.viewHelper.focusTextArea();
          const t = this._createMouseTarget(new FMe(e, !1, this.viewHelper.viewDomNode), !1);
          if (t.position) {
            const n = document.createEvent("CustomEvent");
            n.initEvent(jCi.Tap, !1, !0), this.viewHelper.dispatchTextAreaEvent(n), this.viewController.moveTo(t.position, 1);
          }
        }
        onChange(e) {
          this._context.viewModel.viewLayout.deltaScrollNow(-e.translationX, -e.translationY);
        }
      }, HXc = class extends Ee {
        constructor(e, t, n) {
          super(), (tN || Q6c && Sts) && l$.pointerEvents ? this.handler = this._register(new UXc(e, t, n)) : rn.TouchEvent ? this.handler = this._register(new $Xc(e, t, n)) : this.handler = this._register(new $Ci(e, t, n));
        }
        getTargetAtClientPoint(e, t) {
          return this.handler.getTargetAtClientPoint(e, t);
        }
      };
    }
  }),
  WXc,
  fjg = W({
    "viewController.js"() {
      "use strict";

      I(), _Ye(), ya(), qn(), WXc = class {
        constructor(e, t, n, i) {
          this.configuration = e, this.viewModel = t, this.userInputEvents = n, this.commandDelegate = i;
        }
        paste(e, t, n, i) {
          this.commandDelegate.paste(e, t, n, i);
        }
        type(e) {
          this.commandDelegate.type(e);
        }
        compositionType(e, t, n, i) {
          this.commandDelegate.compositionType(e, t, n, i);
        }
        compositionStart() {
          this.commandDelegate.startComposition();
        }
        compositionEnd() {
          this.commandDelegate.endComposition();
        }
        cut() {
          this.commandDelegate.cut();
        }
        setSelection(e) {
          XO.SetSelection.runCoreEditorCommand(this.viewModel, {
            source: "keyboard",
            selection: e
          });
        }
        _validateViewColumn(e) {
          const t = this.viewModel.getLineMinColumn(e.lineNumber);
          return e.column < t ? new Yn(e.lineNumber, t) : e;
        }
        _hasMulticursorModifier(e) {
          switch (this.configuration.options.get(79)) {
            case "altKey":
              return e.altKey;
            case "ctrlKey":
              return e.ctrlKey;
            case "metaKey":
              return e.metaKey;
            default:
              return !1;
          }
        }
        _hasNonMulticursorModifier(e) {
          switch (this.configuration.options.get(79)) {
            case "altKey":
              return e.ctrlKey || e.metaKey;
            case "ctrlKey":
              return e.altKey || e.metaKey;
            case "metaKey":
              return e.ctrlKey || e.altKey;
            default:
              return !1;
          }
        }
        dispatchMouse(e) {
          const t = this.configuration.options,
            n = ff && t.get(112),
            i = t.get(22);
          e.middleButton && !n ? this._columnSelect(e.position, e.mouseColumn, e.inSelectionMode) : e.startedOnLineNumbers ? this._hasMulticursorModifier(e) ? e.inSelectionMode ? this._lastCursorLineSelect(e.position, e.revealType) : this._createCursor(e.position, !0) : e.inSelectionMode ? this._lineSelectDrag(e.position, e.revealType) : this._lineSelect(e.position, e.revealType) : e.mouseDownCount >= 4 ? this._selectAll() : e.mouseDownCount === 3 ? this._hasMulticursorModifier(e) ? e.inSelectionMode ? this._lastCursorLineSelectDrag(e.position, e.revealType) : this._lastCursorLineSelect(e.position, e.revealType) : e.inSelectionMode ? this._lineSelectDrag(e.position, e.revealType) : this._lineSelect(e.position, e.revealType) : e.mouseDownCount === 2 ? e.onInjectedText || (this._hasMulticursorModifier(e) ? this._lastCursorWordSelect(e.position, e.revealType) : e.inSelectionMode ? this._wordSelectDrag(e.position, e.revealType) : this._wordSelect(e.position, e.revealType)) : this._hasMulticursorModifier(e) ? this._hasNonMulticursorModifier(e) || (e.shiftKey ? this._columnSelect(e.position, e.mouseColumn, !0) : e.inSelectionMode ? this._lastCursorMoveToSelect(e.position, e.revealType) : this._createCursor(e.position, !1)) : e.inSelectionMode ? e.altKey ? this._columnSelect(e.position, e.mouseColumn, !0) : i ? this._columnSelect(e.position, e.mouseColumn, !0) : this._moveToSelect(e.position, e.revealType) : this.moveTo(e.position, e.revealType);
        }
        _usualArgs(e, t) {
          return e = this._validateViewColumn(e), {
            source: "mouse",
            position: this._convertViewToModelPosition(e),
            viewPosition: e,
            revealType: t
          };
        }
        moveTo(e, t) {
          XO.MoveTo.runCoreEditorCommand(this.viewModel, this._usualArgs(e, t));
        }
        _moveToSelect(e, t) {
          XO.MoveToSelect.runCoreEditorCommand(this.viewModel, this._usualArgs(e, t));
        }
        _columnSelect(e, t, n) {
          e = this._validateViewColumn(e), XO.ColumnSelect.runCoreEditorCommand(this.viewModel, {
            source: "mouse",
            position: this._convertViewToModelPosition(e),
            viewPosition: e,
            mouseColumn: t,
            doColumnSelect: n
          });
        }
        _createCursor(e, t) {
          e = this._validateViewColumn(e), XO.CreateCursor.runCoreEditorCommand(this.viewModel, {
            source: "mouse",
            position: this._convertViewToModelPosition(e),
            viewPosition: e,
            wholeLine: t
          });
        }
        _lastCursorMoveToSelect(e, t) {
          XO.LastCursorMoveToSelect.runCoreEditorCommand(this.viewModel, this._usualArgs(e, t));
        }
        _wordSelect(e, t) {
          XO.WordSelect.runCoreEditorCommand(this.viewModel, this._usualArgs(e, t));
        }
        _wordSelectDrag(e, t) {
          XO.WordSelectDrag.runCoreEditorCommand(this.viewModel, this._usualArgs(e, t));
        }
        _lastCursorWordSelect(e, t) {
          XO.LastCursorWordSelect.runCoreEditorCommand(this.viewModel, this._usualArgs(e, t));
        }
        _lineSelect(e, t) {
          XO.LineSelect.runCoreEditorCommand(this.viewModel, this._usualArgs(e, t));
        }
        _lineSelectDrag(e, t) {
          XO.LineSelectDrag.runCoreEditorCommand(this.viewModel, this._usualArgs(e, t));
        }
        _lastCursorLineSelect(e, t) {
          XO.LastCursorLineSelect.runCoreEditorCommand(this.viewModel, this._usualArgs(e, t));
        }
        _lastCursorLineSelectDrag(e, t) {
          XO.LastCursorLineSelectDrag.runCoreEditorCommand(this.viewModel, this._usualArgs(e, t));
        }
        _selectAll() {
          XO.SelectAll.runCoreEditorCommand(this.viewModel, {
            source: "mouse"
          });
        }
        _convertViewToModelPosition(e) {
          return this.viewModel.coordinatesConverter.convertViewPositionToModelPosition(e);
        }
        emitKeyDown(e) {
          this.userInputEvents.emitKeyDown(e);
        }
        emitKeyUp(e) {
          this.userInputEvents.emitKeyUp(e);
        }
        emitContextMenu(e) {
          this.userInputEvents.emitContextMenu(e);
        }
        emitMouseMove(e) {
          this.userInputEvents.emitMouseMove(e);
        }
        emitMouseLeave(e) {
          this.userInputEvents.emitMouseLeave(e);
        }
        emitMouseUp(e) {
          this.userInputEvents.emitMouseUp(e);
        }
        emitMouseDown(e) {
          this.userInputEvents.emitMouseDown(e);
        }
        emitMouseDrag(e) {
          this.userInputEvents.emitMouseDrag(e);
        }
        emitMouseDrop(e) {
          this.userInputEvents.emitMouseDrop(e);
        }
        emitMouseDropCanceled() {
          this.userInputEvents.emitMouseDropCanceled();
        }
        emitMouseWheel(e) {
          this.userInputEvents.emitMouseWheel(e);
        }
      };
    }
  });
function i0e(e, t) {
  const n = globalThis.MonacoEnvironment;
  if (n?.createTrustedTypesPolicy) try {
    return n.createTrustedTypesPolicy(e, t);
  } catch (i) {
    Vr(i);
    return;
  }
  try {
    return globalThis.trustedTypes?.createPolicy(e, t);
  } catch (i) {
    Vr(i);
    return;
  }
}