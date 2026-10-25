var rRr,
  Y_n,
  sRr,
  X_n,
  Kli = L({
    "clipboardUtils.js"() {
      "use strict";

      E(), Ri(), tB(), rRr = class {
        constructor() {
          this._lastState = null;
        }
        set(e, n) {
          this._lastState = {
            lastCopiedValue: e,
            data: n
          };
        }
        get(e) {
          return this._lastState && this._lastState.lastCopiedValue === e ? this._lastState.data : (this._lastState = null, null);
        }
      }, rRr.INSTANCE = new rRr(), Y_n = rRr, sRr = {
        forceCopyWithSyntaxHighlighting: !1
      }, X_n = {
        getTextData(t) {
          const e = t.getData(Zk.text);
          let n = null;
          const i = t.getData("vscode-editor-data");
          if (typeof i == "string") try {
            n = JSON.parse(i), n.version !== 1 && (n = null);
          } catch {}
          return e.length === 0 && n === null && t.files.length > 0 ? [Array.prototype.slice.call(t.files, 0).map(s => s.name).join(`
`), null] : [e, n];
        },
        setTextData(t, e, n, i) {
          t.setData(Zk.text, e), typeof n == "string" && t.setData("text/html", n), t.setData("vscode-editor-data", JSON.stringify(i));
        }
      };
    }
  }),
  jve,
  oRr,
  TZ,
  Dsh = L({
    "textAreaEditContextState.js"() {
      "use strict";

      E(), Da(), jve = !1, oRr = class Qro {
        constructor(e, n, i, r, s) {
          this.value = e, this.selectionStart = n, this.selectionEnd = i, this.selection = r, this.newlineCountBeforeSelection = s;
        }
        toString() {
          return `[ <${this.value}>, selectionStart: ${this.selectionStart}, selectionEnd: ${this.selectionEnd}]`;
        }
        static readFromTextArea(e, n) {
          const i = e.getValue(),
            r = e.getSelectionStart(),
            s = e.getSelectionEnd();
          let o;
          if (n) {
            const a = i.substring(0, r),
              l = n.value.substring(0, n.selectionStart);
            a === l && (o = n.newlineCountBeforeSelection);
          }
          return new Qro(i, r, s, null, o);
        }
        collapseSelection() {
          return this.selectionStart === this.value.length ? this : new Qro(this.value, this.value.length, this.value.length, null, void 0);
        }
        isWrittenToTextArea(e, n) {
          const i = this.value === e.getValue();
          return n ? this.selectionStart === e.getSelectionStart() && this.selectionEnd === e.getSelectionEnd() && i : i;
        }
        writeToTextArea(e, n, i) {
          jve && console.log(`writeToTextArea ${e}: ${this.toString()}`), n.setValue(e, this.value), i && n.setSelectionRange(e, this.selectionStart, this.selectionEnd);
        }
        deduceEditorPosition(e) {
          if (e <= this.selectionStart) {
            const r = this.value.substring(e, this.selectionStart);
            return this._finishDeduceEditorPosition(this.selection?.getStartPosition() ?? null, r, -1);
          }
          if (e >= this.selectionEnd) {
            const r = this.value.substring(this.selectionEnd, e);
            return this._finishDeduceEditorPosition(this.selection?.getEndPosition() ?? null, r, 1);
          }
          const n = this.value.substring(this.selectionStart, e);
          if (n.indexOf("\u2026") === -1) return this._finishDeduceEditorPosition(this.selection?.getStartPosition() ?? null, n, 1);
          const i = this.value.substring(e, this.selectionEnd);
          return this._finishDeduceEditorPosition(this.selection?.getEndPosition() ?? null, i, -1);
        }
        _finishDeduceEditorPosition(e, n, i) {
          let r = 0,
            s = -1;
          for (; (s = n.indexOf(`
`, s + 1)) !== -1;) r++;
          return [e, i * n.length, r];
        }
        static deduceInput(e, n, i) {
          if (!e) return {
            text: "",
            replacePrevCharCnt: 0,
            replaceNextCharCnt: 0,
            positionDelta: 0
          };
          jve && (console.log("------------------------deduceInput"), console.log(`PREVIOUS STATE: ${e.toString()}`), console.log(`CURRENT STATE: ${n.toString()}`));
          const r = Math.min(xke(e.value, n.value), e.selectionStart, n.selectionStart),
            s = Math.min(Upn(e.value, n.value), e.value.length - e.selectionEnd, n.value.length - n.selectionEnd),
            o = e.value.substring(r, e.value.length - s),
            a = n.value.substring(r, n.value.length - s),
            l = e.selectionStart - r,
            c = e.selectionEnd - r,
            u = n.selectionStart - r,
            d = n.selectionEnd - r;
          if (jve && (console.log(`AFTER DIFFING PREVIOUS STATE: <${o}>, selectionStart: ${l}, selectionEnd: ${c}`), console.log(`AFTER DIFFING CURRENT STATE: <${a}>, selectionStart: ${u}, selectionEnd: ${d}`)), u === d) {
            const p = e.selectionStart - r;
            return jve && console.log(`REMOVE PREVIOUS: ${p} chars`), {
              text: a,
              replacePrevCharCnt: p,
              replaceNextCharCnt: 0,
              positionDelta: 0
            };
          }
          const h = c - l;
          return {
            text: a,
            replacePrevCharCnt: h,
            replaceNextCharCnt: 0,
            positionDelta: 0
          };
        }
        static deduceAndroidCompositionInput(e, n) {
          if (!e) return {
            text: "",
            replacePrevCharCnt: 0,
            replaceNextCharCnt: 0,
            positionDelta: 0
          };
          if (jve && (console.log("------------------------deduceAndroidCompositionInput"), console.log(`PREVIOUS STATE: ${e.toString()}`), console.log(`CURRENT STATE: ${n.toString()}`)), e.value === n.value) return {
            text: "",
            replacePrevCharCnt: 0,
            replaceNextCharCnt: 0,
            positionDelta: n.selectionEnd - e.selectionEnd
          };
          const i = Math.min(xke(e.value, n.value), e.selectionEnd),
            r = Math.min(Upn(e.value, n.value), e.value.length - e.selectionEnd),
            s = e.value.substring(i, e.value.length - r),
            o = n.value.substring(i, n.value.length - r),
            a = e.selectionStart - i,
            l = e.selectionEnd - i,
            c = n.selectionStart - i,
            u = n.selectionEnd - i;
          return jve && (console.log(`AFTER DIFFING PREVIOUS STATE: <${s}>, selectionStart: ${a}, selectionEnd: ${l}`), console.log(`AFTER DIFFING CURRENT STATE: <${o}>, selectionStart: ${c}, selectionEnd: ${u}`)), {
            text: o,
            replacePrevCharCnt: l,
            replaceNextCharCnt: s.length - l,
            positionDelta: u - o.length
          };
        }
        static fromScreenReaderContentState(e) {
          return new Qro(e.value, e.selectionStart, e.selectionEnd, e.selection, e.newlineCountBeforeSelection);
        }
      }, oRr.EMPTY = new oRr("", 0, 0, null, void 0), TZ = oRr;
    }
  }),
  aRr,
  Nsh,
  lRr,
  Lsh,
  Osh = L({
    "textAreaEditContextInput.js"() {
      "use strict";

      E(), R_(), qn(), voe(), iT(), SQo(), Xn(), qt(), Oa(), Ve(), Ri(), Da(), wy(), Cy(), Xi(), Kli(), Dsh(), (t => {
        t.Tap = "-monaco-textarea-synthetic-tap";
      })(aRr || (aRr = {})), Nsh = class {
        constructor() {
          this._lastTypeTextLength = 0;
        }
        handleCompositionUpdate(t) {
          t = t || "";
          const e = {
            text: t,
            replacePrevCharCnt: this._lastTypeTextLength,
            replaceNextCharCnt: 0,
            positionDelta: 0
          };
          return this._lastTypeTextLength = t.length, e;
        }
      }, lRr = class extends at {
        constructor(t, e, n, i, r, s) {
          super(), this._host = t, this._textArea = e, this._OS = n, this._browser = i, this._accessibilityService = r, this._logService = s, this._onFocus = this._register(new Ze()), this.onFocus = this._onFocus.event, this._onBlur = this._register(new Ze()), this.onBlur = this._onBlur.event, this._onKeyDown = this._register(new Ze()), this.onKeyDown = this._onKeyDown.event, this._onKeyUp = this._register(new Ze()), this.onKeyUp = this._onKeyUp.event, this._onCut = this._register(new Ze()), this.onCut = this._onCut.event, this._onPaste = this._register(new Ze()), this.onPaste = this._onPaste.event, this._onType = this._register(new Ze()), this.onType = this._onType.event, this._onCompositionStart = this._register(new Ze()), this.onCompositionStart = this._onCompositionStart.event, this._onCompositionUpdate = this._register(new Ze()), this.onCompositionUpdate = this._onCompositionUpdate.event, this._onCompositionEnd = this._register(new Ze()), this.onCompositionEnd = this._onCompositionEnd.event, this._onSelectionChangeRequest = this._register(new Ze()), this.onSelectionChangeRequest = this._onSelectionChangeRequest.event, this._asyncFocusGainWriteScreenReaderContent = this._register(new ei()), this._selectionChangeListener = this._register(new ei()), this._asyncTriggerCut = this._register(new Wu(() => this._onCut.fire(), 0)), this._textAreaState = TZ.EMPTY, this._accessibilityService.isScreenReaderOptimized() && this.writeNativeTextAreaContent("ctor"), this._register(sn.runAndSubscribe(this._accessibilityService.onDidChangeScreenReaderOptimized, () => {
            this._accessibilityService.isScreenReaderOptimized() && !this._asyncFocusGainWriteScreenReaderContent.value ? this._asyncFocusGainWriteScreenReaderContent.value = this._register(new Wu(() => this.writeNativeTextAreaContent("asyncFocusGain"), 0)) : this._asyncFocusGainWriteScreenReaderContent.clear();
          })), this._hasFocus = !1, this._currentComposition = null;
          let o = null;
          this._register(this._textArea.onKeyDown(a => {
            const l = new tv(a);
            (l.keyCode === Xe.KEY_IN_COMPOSITION || this._currentComposition && l.keyCode === Xe.Backspace) && l.stopPropagation(), l.equals(Xe.Escape) && l.preventDefault(), o = l, this._onKeyDown.fire(l);
          })), this._register(this._textArea.onKeyUp(a => {
            const l = new tv(a);
            this._onKeyUp.fire(l);
          })), this._register(this._textArea.onCompositionStart(a => {
            jve && console.log("[compositionstart]", a);
            const l = new Nsh();
            if (this._currentComposition) {
              this._currentComposition = l;
              return;
            }
            if (this._currentComposition = l, this._OS === Ju.Macintosh && o && o.equals(Xe.KEY_IN_COMPOSITION) && this._textAreaState.selectionStart === this._textAreaState.selectionEnd && this._textAreaState.selectionStart > 0 && this._textAreaState.value.substr(this._textAreaState.selectionStart - 1, 1) === a.data && (o.code === "ArrowRight" || o.code === "ArrowLeft")) {
              jve && console.log("[compositionstart] Handling long press case on macOS + arrow key", a), l.handleCompositionUpdate("x"), this._onCompositionStart.fire({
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
            jve && console.log("[compositionupdate]", a);
            const l = this._currentComposition;
            if (!l) return;
            if (this._browser.isAndroid) {
              const u = TZ.readFromTextArea(this._textArea, this._textAreaState),
                d = TZ.deduceAndroidCompositionInput(this._textAreaState, u);
              this._textAreaState = u, this._onType.fire(d), this._onCompositionUpdate.fire(a);
              return;
            }
            const c = l.handleCompositionUpdate(a.data);
            this._textAreaState = TZ.readFromTextArea(this._textArea, this._textAreaState), this._onType.fire(c), this._onCompositionUpdate.fire(a);
          })), this._register(this._textArea.onCompositionEnd(a => {
            jve && console.log("[compositionend]", a);
            const l = this._currentComposition;
            if (!l) return;
            if (this._currentComposition = null, this._browser.isAndroid) {
              const u = TZ.readFromTextArea(this._textArea, this._textAreaState),
                d = TZ.deduceAndroidCompositionInput(this._textAreaState, u);
              this._textAreaState = u, this._onType.fire(d), this._onCompositionEnd.fire();
              return;
            }
            const c = l.handleCompositionUpdate(a.data);
            this._textAreaState = TZ.readFromTextArea(this._textArea, this._textAreaState), this._onType.fire(c), this._onCompositionEnd.fire();
          })), this._register(this._textArea.onInput(a => {
            if (jve && console.log("[input]", a), this._textArea.setIgnoreSelectionChangeTime("received input event"), this._currentComposition) return;
            const l = TZ.readFromTextArea(this._textArea, this._textAreaState),
              c = TZ.deduceInput(this._textAreaState, l, this._OS === Ju.Macintosh);
            c.replacePrevCharCnt === 0 && c.text.length === 1 && (K9(c.text.charCodeAt(0)) || c.text.charCodeAt(0) === 127) || (this._textAreaState = l, (c.text !== "" || c.replacePrevCharCnt !== 0 || c.replaceNextCharCnt !== 0 || c.positionDelta !== 0) && this._onType.fire(c));
          })), this._register(this._textArea.onCut(a => {
            this._textArea.setIgnoreSelectionChangeTime("received cut event"), this._ensureClipboardGetsEditorSelection(a), this._asyncTriggerCut.schedule();
          })), this._register(this._textArea.onCopy(a => {
            this._ensureClipboardGetsEditorSelection(a);
          })), this._register(this._textArea.onPaste(a => {
            if (this._textArea.setIgnoreSelectionChangeTime("received paste event"), a.preventDefault(), !a.clipboardData) return;
            let [l, c] = X_n.getTextData(a.clipboardData);
            l && (c = c || Y_n.INSTANCE.get(l), this._onPaste.fire({
              text: l,
              metadata: c
            }));
          })), this._register(this._textArea.onFocus(() => {
            const a = this._hasFocus;
            this._setHasFocus(!0), this._accessibilityService.isScreenReaderOptimized() && this._browser.isSafari && !a && this._hasFocus && (this._asyncFocusGainWriteScreenReaderContent.value || (this._asyncFocusGainWriteScreenReaderContent.value = new Wu(() => this.writeNativeTextAreaContent("asyncFocusGain"), 0)), this._asyncFocusGainWriteScreenReaderContent.value.schedule());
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
          this._hasFocus = !0, this._textAreaState = TZ.readFromTextArea(this._textArea, null);
        }
        _installSelectionChangeListener() {
          let t = 0;
          return si(this._textArea.ownerDocument, "selectionchange", e => {
            if (T6e.onSelectionChange(), !this._hasFocus || this._currentComposition || !this._browser.isChrome) return;
            const n = Date.now(),
              i = n - t;
            if (t = n, i < 5) return;
            const r = n - this._textArea.getIgnoreSelectionChangeTime();
            if (this._textArea.resetSelectionChangeTime(), r < 100 || !this._textAreaState.selection) return;
            const s = this._textArea.getValue();
            if (this._textAreaState.value !== s) return;
            const o = this._textArea.getSelectionStart(),
              a = this._textArea.getSelectionEnd();
            if (this._textAreaState.selectionStart === o && this._textAreaState.selectionEnd === a) return;
            const l = this._textAreaState.deduceEditorPosition(o),
              c = this._host.deduceModelPosition(l[0], l[1], l[2]),
              u = this._textAreaState.deduceEditorPosition(a),
              d = this._host.deduceModelPosition(u[0], u[1], u[2]),
              h = new _u(c.lineNumber, c.column, d.lineNumber, d.column);
            this._onSelectionChangeRequest.fire(h);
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
        _setHasFocus(t) {
          this._hasFocus !== t && (this._hasFocus = t, this._hasFocus ? this._selectionChangeListener.value = this._installSelectionChangeListener() : this._selectionChangeListener.clear(), this._hasFocus && this.writeNativeTextAreaContent("focusgain"), this._hasFocus ? this._onFocus.fire() : this._onBlur.fire());
        }
        _setAndWriteTextAreaState(t, e) {
          this._hasFocus || (e = e.collapseSelection()), e.isWrittenToTextArea(this._textArea, this._hasFocus) || this._logService.trace(`writeTextAreaState(reason: ${t})`), e.writeToTextArea(t, this._textArea, this._hasFocus), this._textAreaState = e;
        }
        writeNativeTextAreaContent(t) {
          !this._accessibilityService.isScreenReaderOptimized() && t === "render" || this._currentComposition || this._setAndWriteTextAreaState(t, this._host.getScreenReaderContent());
        }
        _ensureClipboardGetsEditorSelection(t) {
          const e = this._host.getDataToCopy(),
            n = {
              version: 1,
              isFromEmptySelection: e.isFromEmptySelection,
              multicursorText: e.multicursorText,
              mode: e.mode
            };
          Y_n.INSTANCE.set(this._browser.isFirefox ? e.text.replace(/\r\n/g, `
`) : e.text, n), t.preventDefault(), t.clipboardData && X_n.setTextData(t.clipboardData, e.text, e.html, n);
        }
      }, lRr = Ae([F(4, Q1), F(5, Ni)], lRr), Lsh = class extends at {
        constructor(t) {
          super(), this._actual = t, this._onSyntheticTap = this._register(new Ze()), this.onSyntheticTap = this._onSyntheticTap.event, this.onKeyDown = this._register(new Yf(this._actual, "keydown")).event, this.onKeyPress = this._register(new Yf(this._actual, "keypress")).event, this.onKeyUp = this._register(new Yf(this._actual, "keyup")).event, this.onCompositionStart = this._register(new Yf(this._actual, "compositionstart")).event, this.onCompositionUpdate = this._register(new Yf(this._actual, "compositionupdate")).event, this.onCompositionEnd = this._register(new Yf(this._actual, "compositionend")).event, this.onBeforeInput = this._register(new Yf(this._actual, "beforeinput")).event, this.onInput = this._register(new Yf(this._actual, "input")).event, this.onCut = this._register(new Yf(this._actual, "cut")).event, this.onCopy = this._register(new Yf(this._actual, "copy")).event, this.onPaste = this._register(new Yf(this._actual, "paste")).event, this.onFocus = this._register(new Yf(this._actual, "focus")).event, this.onBlur = this._register(new Yf(this._actual, "blur")).event, this._ignoreSelectionChangeTime = 0, this._register(this.onKeyDown(() => T6e.onKeyDown())), this._register(this.onBeforeInput(() => T6e.onBeforeInput())), this._register(this.onInput(() => T6e.onInput())), this._register(this.onKeyUp(() => T6e.onKeyUp())), this._register(si(this._actual, aRr.Tap, () => this._onSyntheticTap.fire()));
        }
        get ownerDocument() {
          return this._actual.ownerDocument;
        }
        hasFocus() {
          const t = Lyt(this._actual);
          return t ? t.activeElement === this._actual : this._actual.isConnected ? Y0() === this._actual : !1;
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
        getValue() {
          return this._actual.value;
        }
        setValue(t, e) {
          const n = this._actual;
          n.value !== e && (this.setIgnoreSelectionChangeTime("setValue"), n.value = e);
        }
        getSelectionStart() {
          return this._actual.selectionDirection === "backward" ? this._actual.selectionEnd : this._actual.selectionStart;
        }
        getSelectionEnd() {
          return this._actual.selectionDirection === "backward" ? this._actual.selectionStart : this._actual.selectionEnd;
        }
        setSelectionRange(t, e, n) {
          const i = this._actual;
          let r = null;
          const s = Lyt(i);
          s ? r = s.activeElement : r = Y0();
          const o = Qr(r),
            a = r === i,
            l = i.selectionStart,
            c = i.selectionEnd;
          if (a && l === e && c === n) {
            I8 && o.parent !== o && i.focus();
            return;
          }
          if (a) {
            this.setIgnoreSelectionChangeTime("setSelectionRange"), i.setSelectionRange(e, n), I8 && o.parent !== o && i.focus();
            return;
          }
          try {
            const u = zl1(i);
            this.setIgnoreSelectionChangeTime("setSelectionRange"), i.focus(), i.setSelectionRange(e, n), Vl1(i, u);
          } catch {}
        }
      };
    }
  }),
  Fsh,
  Bsh,
  Ush,
  kp1 = L({
    "pointerHandler.js"() {
      "use strict";

      E(), Eyt(), qn(), lO(), Ns(), Ve(), Ri(), Sp1(), q_n(), Osh(), Fsh = class extends iRr {
        constructor(t, e, n) {
          super(t, e, n), this._register(dM.addTarget(this.viewHelper.linesContentDomNode)), this._register(si(this.viewHelper.linesContentDomNode, m1.Tap, r => this.onTap(r))), this._register(si(this.viewHelper.linesContentDomNode, m1.Change, r => this.onChange(r))), this._register(si(this.viewHelper.linesContentDomNode, m1.Contextmenu, r => this._onContextMenu(new _He(r, !1, this.viewHelper.viewDomNode), !1))), this._lastPointerType = "mouse", this._register(si(this.viewHelper.linesContentDomNode, "pointerdown", r => {
            const s = r.pointerType;
            if (s === "mouse") {
              this._lastPointerType = "mouse";
              return;
            } else s === "touch" ? this._lastPointerType = "touch" : this._lastPointerType = "pen";
          }));
          const i = new tsh(this.viewHelper.viewDomNode);
          this._register(i.onPointerMove(this.viewHelper.viewDomNode, r => this._onMouseMove(r))), this._register(i.onPointerUp(this.viewHelper.viewDomNode, r => this._onMouseUp(r))), this._register(i.onPointerLeave(this.viewHelper.viewDomNode, r => this._onMouseLeave(r))), this._register(i.onPointerDown(this.viewHelper.viewDomNode, (r, s) => this._onMouseDown(r, s)));
        }
        onTap(t) {
          !t.initialTarget || !this.viewHelper.linesContentDomNode.contains(t.initialTarget) || (t.preventDefault(), this.viewHelper.focusTextArea(), this._dispatchGesture(t, !1));
        }
        onChange(t) {
          this._lastPointerType === "touch" && this._context.viewModel.viewLayout.deltaScrollNow(-t.translationX, -t.translationY), this._lastPointerType === "pen" && this._dispatchGesture(t, !0);
        }
        _dispatchGesture(t, e) {
          const n = this._createMouseTarget(new _He(t, !1, this.viewHelper.viewDomNode), !1);
          n.position && this.viewController.dispatchMouse({
            position: n.position,
            mouseColumn: n.position.column,
            startedOnLineNumbers: !1,
            revealType: 1,
            mouseDownCount: t.tapCount,
            inSelectionMode: e,
            altKey: !1,
            ctrlKey: !1,
            metaKey: !1,
            shiftKey: !1,
            leftButton: !1,
            middleButton: !1,
            onInjectedText: n.type === 6 && n.detail.injectedText !== null
          });
        }
        _onMouseDown(t, e) {
          t.browserEvent.pointerType !== "touch" && super._onMouseDown(t, e);
        }
      }, Bsh = class extends iRr {
        constructor(t, e, n) {
          super(t, e, n), this._register(dM.addTarget(this.viewHelper.linesContentDomNode)), this._register(si(this.viewHelper.linesContentDomNode, m1.Tap, i => this.onTap(i))), this._register(si(this.viewHelper.linesContentDomNode, m1.Change, i => this.onChange(i))), this._register(si(this.viewHelper.linesContentDomNode, m1.Contextmenu, i => this._onContextMenu(new _He(i, !1, this.viewHelper.viewDomNode), !1)));
        }
        onTap(t) {
          t.preventDefault(), this.viewHelper.focusTextArea();
          const e = this._createMouseTarget(new _He(t, !1, this.viewHelper.viewDomNode), !1);
          if (e.position) {
            const n = document.createEvent("CustomEvent");
            n.initEvent(aRr.Tap, !1, !0), this.viewHelper.dispatchTextAreaEvent(n), this.viewController.moveTo(e.position, 1);
          }
        }
        onChange(t) {
          this._context.viewModel.viewLayout.deltaScrollNow(-t.translationX, -t.translationY);
        }
      }, Ush = class extends at {
        constructor(t, e, n) {
          super(), (pY || Xpd && pMo) && jte.pointerEvents ? this.handler = this._register(new Fsh(t, e, n)) : Ut.TouchEvent ? this.handler = this._register(new Bsh(t, e, n)) : this.handler = this._register(new iRr(t, e, n));
        }
        getTargetAtClientPoint(t, e) {
          return this.handler.getTargetAtClientPoint(t, e);
        }
      };
    }
  }),
  jsh,
  wp1 = L({
    "viewController.js"() {
      "use strict";

      E(), Zvn(), qc(), Ri(), jsh = class {
        constructor(t, e, n, i) {
          this.configuration = t, this.viewModel = e, this.userInputEvents = n, this.commandDelegate = i;
        }
        paste(t, e, n, i) {
          this.commandDelegate.paste(t, e, n, i);
        }
        type(t) {
          this.commandDelegate.type(t);
        }
        compositionType(t, e, n, i) {
          this.commandDelegate.compositionType(t, e, n, i);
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
        setSelection(t) {
          nB.SetSelection.runCoreEditorCommand(this.viewModel, {
            source: "keyboard",
            selection: t
          });
        }
        _validateViewColumn(t) {
          const e = this.viewModel.getLineMinColumn(t.lineNumber);
          return t.column < e ? new rr(t.lineNumber, e) : t;
        }
        _hasMulticursorModifier(t) {
          switch (this.configuration.options.get(79)) {
            case "altKey":
              return t.altKey;
            case "ctrlKey":
              return t.ctrlKey;
            case "metaKey":
              return t.metaKey;
            default:
              return !1;
          }
        }
        _hasNonMulticursorModifier(t) {
          switch (this.configuration.options.get(79)) {
            case "altKey":
              return t.ctrlKey || t.metaKey;
            case "ctrlKey":
              return t.altKey || t.metaKey;
            case "metaKey":
              return t.ctrlKey || t.altKey;
            default:
              return !1;
          }
        }
        dispatchMouse(t) {
          const e = this.configuration.options,
            n = n_ && e.get(112),
            i = e.get(22);
          t.middleButton && !n ? this._columnSelect(t.position, t.mouseColumn, t.inSelectionMode) : t.startedOnLineNumbers ? this._hasMulticursorModifier(t) ? t.inSelectionMode ? this._lastCursorLineSelect(t.position, t.revealType) : this._createCursor(t.position, !0) : t.inSelectionMode ? this._lineSelectDrag(t.position, t.revealType) : this._lineSelect(t.position, t.revealType) : t.mouseDownCount >= 4 ? this._selectAll() : t.mouseDownCount === 3 ? this._hasMulticursorModifier(t) ? t.inSelectionMode ? this._lastCursorLineSelectDrag(t.position, t.revealType) : this._lastCursorLineSelect(t.position, t.revealType) : t.inSelectionMode ? this._lineSelectDrag(t.position, t.revealType) : this._lineSelect(t.position, t.revealType) : t.mouseDownCount === 2 ? t.onInjectedText || (this._hasMulticursorModifier(t) ? this._lastCursorWordSelect(t.position, t.revealType) : t.inSelectionMode ? this._wordSelectDrag(t.position, t.revealType) : this._wordSelect(t.position, t.revealType)) : this._hasMulticursorModifier(t) ? this._hasNonMulticursorModifier(t) || (t.shiftKey ? this._columnSelect(t.position, t.mouseColumn, !0) : t.inSelectionMode ? this._lastCursorMoveToSelect(t.position, t.revealType) : this._createCursor(t.position, !1)) : t.inSelectionMode ? t.altKey ? this._columnSelect(t.position, t.mouseColumn, !0) : i ? this._columnSelect(t.position, t.mouseColumn, !0) : this._moveToSelect(t.position, t.revealType) : this.moveTo(t.position, t.revealType);
        }
        _usualArgs(t, e) {
          return t = this._validateViewColumn(t), {
            source: "mouse",
            position: this._convertViewToModelPosition(t),
            viewPosition: t,
            revealType: e
          };
        }
        moveTo(t, e) {
          nB.MoveTo.runCoreEditorCommand(this.viewModel, this._usualArgs(t, e));
        }
        _moveToSelect(t, e) {
          nB.MoveToSelect.runCoreEditorCommand(this.viewModel, this._usualArgs(t, e));
        }
        _columnSelect(t, e, n) {
          t = this._validateViewColumn(t), nB.ColumnSelect.runCoreEditorCommand(this.viewModel, {
            source: "mouse",
            position: this._convertViewToModelPosition(t),
            viewPosition: t,
            mouseColumn: e,
            doColumnSelect: n
          });
        }
        _createCursor(t, e) {
          t = this._validateViewColumn(t), nB.CreateCursor.runCoreEditorCommand(this.viewModel, {
            source: "mouse",
            position: this._convertViewToModelPosition(t),
            viewPosition: t,
            wholeLine: e
          });
        }
        _lastCursorMoveToSelect(t, e) {
          nB.LastCursorMoveToSelect.runCoreEditorCommand(this.viewModel, this._usualArgs(t, e));
        }
        _wordSelect(t, e) {
          nB.WordSelect.runCoreEditorCommand(this.viewModel, this._usualArgs(t, e));
        }
        _wordSelectDrag(t, e) {
          nB.WordSelectDrag.runCoreEditorCommand(this.viewModel, this._usualArgs(t, e));
        }
        _lastCursorWordSelect(t, e) {
          nB.LastCursorWordSelect.runCoreEditorCommand(this.viewModel, this._usualArgs(t, e));
        }
        _lineSelect(t, e) {
          nB.LineSelect.runCoreEditorCommand(this.viewModel, this._usualArgs(t, e));
        }
        _lineSelectDrag(t, e) {
          nB.LineSelectDrag.runCoreEditorCommand(this.viewModel, this._usualArgs(t, e));
        }
        _lastCursorLineSelect(t, e) {
          nB.LastCursorLineSelect.runCoreEditorCommand(this.viewModel, this._usualArgs(t, e));
        }
        _lastCursorLineSelectDrag(t, e) {
          nB.LastCursorLineSelectDrag.runCoreEditorCommand(this.viewModel, this._usualArgs(t, e));
        }
        _selectAll() {
          nB.SelectAll.runCoreEditorCommand(this.viewModel, {
            source: "mouse"
          });
        }
        _convertViewToModelPosition(t) {
          return this.viewModel.coordinatesConverter.convertViewPositionToModelPosition(t);
        }
        emitKeyDown(t) {
          this.userInputEvents.emitKeyDown(t);
        }
        emitKeyUp(t) {
          this.userInputEvents.emitKeyUp(t);
        }
        emitContextMenu(t) {
          this.userInputEvents.emitContextMenu(t);
        }
        emitMouseMove(t) {
          this.userInputEvents.emitMouseMove(t);
        }
        emitMouseLeave(t) {
          this.userInputEvents.emitMouseLeave(t);
        }
        emitMouseUp(t) {
          this.userInputEvents.emitMouseUp(t);
        }
        emitMouseDown(t) {
          this.userInputEvents.emitMouseDown(t);
        }
        emitMouseDrag(t) {
          this.userInputEvents.emitMouseDrag(t);
        }
        emitMouseDrop(t) {
          this.userInputEvents.emitMouseDrop(t);
        }
        emitMouseDropCanceled() {
          this.userInputEvents.emitMouseDropCanceled();
        }
        emitMouseWheel(t) {
          this.userInputEvents.emitMouseWheel(t);
        }
      };
    }
  });
function Dnt(t, e) {
  const n = globalThis.MonacoEnvironment;
  if (n?.createTrustedTypesPolicy) try {
    return n.createTrustedTypesPolicy(t, e);
  } catch (i) {
    Sr(i);
    return;
  }
  try {
    return globalThis.trustedTypes?.createPolicy(t, e);
  } catch (i) {
    Sr(i);
    return;
  }
}