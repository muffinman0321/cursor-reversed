var e3t = class extends at {
  static get(t) {
    return t.getContribution(e3t.ID);
  }
  constructor(t, e, n) {
    super(), this.editor = t, this.model = this._register(new epb(t, n.signatureHelpProvider)), this._register(this.model.onChangedHints(i => {
      i ? (this.widget.value.show(), this.widget.value.render(i)) : this.widget.rawValue?.hide();
    })), this.widget = new A1(() => this._register(e.createInstance(Mqi, this.editor, this.model)));
  }
  cancel() {
    this.model.cancel();
  }
  previous() {
    this.widget.rawValue?.previous();
  }
  next() {
    this.widget.rawValue?.next();
  }
  trigger(t) {
    this.model.trigger(t, 0);
  }
};
e3t.ID = "editor.controller.parameterHints", e3t = Ae([F(1, _n), F(2, Dd)], e3t);
var HvE = class extends xu {
  constructor() {
    super({
      id: "editor.action.triggerParameterHints",
      label: xt(1453, "Trigger Parameter Hints"),
      precondition: ui.hasSignatureHelpProvider,
      kbOpts: {
        kbExpr: ui.editorTextFocus,
        primary: dt.CtrlCmd | dt.Shift | Xe.Space,
        weight: 100
      }
    });
  }
  run(t, e) {
    e3t.get(e)?.trigger({
      triggerKind: dHe.Invoke
    });
  }
};
nv(e3t.ID, e3t, 2), Il(HvE);
var K4c = 175,
  Y4c = Uj.bindToContribution(e3t.get);
Zc(new Y4c({
  id: "closeParameterHints",
  precondition: Orn.Visible,
  handler: t => t.cancel(),
  kbOpts: {
    weight: K4c,
    kbExpr: ui.focus,
    primary: Xe.Escape,
    secondary: [dt.Shift | Xe.Escape]
  }
})), Zc(new Y4c({
  id: "showPrevParameterHint",
  precondition: ft.and(Orn.Visible, Orn.MultipleSignatures),
  handler: t => t.previous(),
  kbOpts: {
    weight: K4c,
    kbExpr: ui.focus,
    primary: Xe.UpArrow,
    secondary: [dt.Alt | Xe.UpArrow],
    mac: {
      primary: Xe.UpArrow,
      secondary: [dt.Alt | Xe.UpArrow, dt.WinCtrl | Xe.KeyP]
    }
  }
})), Zc(new Y4c({
  id: "showNextParameterHint",
  precondition: ft.and(Orn.Visible, Orn.MultipleSignatures),
  handler: t => t.next(),
  kbOpts: {
    weight: K4c,
    kbExpr: ui.focus,
    primary: Xe.DownArrow,
    secondary: [dt.Alt | Xe.DownArrow],
    mac: {
      primary: Xe.DownArrow,
      secondary: [dt.Alt | Xe.DownArrow, dt.WinCtrl | Xe.KeyN]
    }
  }
})), E(), Fd(), doe(), Lt(), iB(), E(), qn(), x8(), Ve(), Qc(), AZ();
var tpb = class Vpy extends at {
  constructor(e) {
    super(), this._editor = e, this._editorObs = G3(this._editor), this._placeholderText = this._editorObs.getOption(92), this._state = A8({
      owner: this,
      equalsFn: bW
    }, n => {
      const i = this._placeholderText.read(n);
      if (i && this._editorObs.valueIsEmpty.read(n)) return {
        placeholder: i
      };
    }), this._shouldViewBeAlive = WvE(this, n => this._state.read(n)?.placeholder !== void 0), this._view = Jde((n, i) => {
      if (!this._shouldViewBeAlive.read(n)) return;
      const r = wv("div.editorPlaceholder");
      i.add(eh(s => {
        const o = this._state.read(s),
          a = o?.placeholder !== void 0;
        r.root.style.display = a ? "block" : "none", r.root.innerText = o?.placeholder ?? "";
      })), i.add(eh(s => {
        const o = this._editorObs.layoutInfo.read(s);
        r.root.style.left = `${o.contentLeft}px`, r.root.style.width = o.contentWidth - o.verticalScrollbarWidth + "px", r.root.style.top = `${this._editor.getTopForLineNumber(0)}px`;
      })), i.add(eh(s => {
        r.root.style.fontFamily = this._editorObs.getOption(51).read(s), r.root.style.fontSize = this._editorObs.getOption(54).read(s) + "px", r.root.style.lineHeight = this._editorObs.getOption(68).read(s) + "px";
      })), i.add(this._editorObs.createOverlayWidget({
        allowEditorOverflow: !1,
        minContentWidthInPx: _E(0),
        position: _E(null),
        domNode: r.root
      }));
    }), this._view.recomputeInitiallyAndOnChange(this._store);
  }
  static get(e) {
    return e.getContribution(Vpy.ID);
  }
};
tpb.ID = "editor.contrib.placeholderText";
var X4c = tpb;
function WvE(t, e) {
  return int(t, (n, i) => i === !0 ? !0 : e(n));
}
E(), qZo(), Fnt(), Ve(), Qc(), kt();
function GvE(t) {
  return h8t() ? ipb(t, Q4c) : t();
}
var npb = class extends at {
  constructor(t) {
    super(), this.instantiationService = t, this._autorun = this._register(new ei());
  }
  init(...t) {}
};
function ipb(t, e) {
  return class extends e {
    init(...i) {
      this._autorun.value = BI((r, s) => {
        const o = g0e(t(), r);
        s.add(this.instantiationService.createInstance(o, ...i));
      });
    }
  };
}
var Q4c = class extends npb {
  constructor(t) {
    super(t), this.init();
  }
};
Q4c = Ae([F(0, _n)], Q4c);
function qvE(t) {
  return h8t() ? ipb(t, Z4c) : t();
}
var Z4c = class extends npb {
  constructor(t, e) {
    super(e), this.init(t);
  }
};
Z4c = Ae([F(1, _n)], Z4c), nv(X4c.ID, qvE(() => X4c), 0), bn("editor.placeholder.foreground", wth, D(1475, null)), E(), gD(), Xn(), fo(), bi(), Rk(), Oa(), Ve(), Eo(), Sn(), Fd(), Wj(), lf(), qc(), Js(), hf(), Ey(), Bf(), mT(), M6e(), eui(), Lt(), ss(), Jf(), Vi(), kt(), Xi(), Gs(), sb(), To(), zv(), E(), qn(), iT(), gD(), RW(), AW(), mRe(), ho(), Xn(), fo(), vs(), qt(), Oa(), Ve(), GN(), Eo(), dhe(), qc(), Js(), Ey(), Lt(), Vi(), nu(), Xi(), pM(), Ip(), jl();
var zvE = !1,
  q8n = new pn("renameInputVisible", !1, D(1525, null)),
  gjR = new pn("renameInputFocused", !1, D(1526, null)),
  J4c = class {
    constructor(t, e, n, i, r, s) {
      this._editor = t, this._acceptKeybindings = e, this._themeService = n, this._keybindingService = i, this._logService = s, this.allowEditorOverflow = !0, this._disposables = new Pt(), this._visibleContextKey = q8n.bindTo(r), this._isEditingRenameCandidate = !1, this._nRenameSuggestionsInvocations = 0, this._hadAutomaticRenameSuggestionsInvocation = !1, this._candidates = new Set(), this._beforeFirstInputFieldEditSW = new eT(), this._inputWithButton = new KvE(), this._disposables.add(this._inputWithButton), this._editor.addContentWidget(this), this._disposables.add(this._editor.onDidChangeConfiguration(o => {
        o.hasChanged(52) && this._updateFont();
      })), this._disposables.add(n.onDidColorThemeChange(this._updateStyles, this));
    }
    dispose() {
      this._disposables.dispose(), this._editor.removeContentWidget(this);
    }
    getId() {
      return "__renameInputWidget";
    }
    getDomNode() {
      return this._domNode || (this._domNode = document.createElement("div"), this._domNode.className = "monaco-editor rename-box", this._domNode.appendChild(this._inputWithButton.domNode), this._renameCandidateListView = this._disposables.add(new VvE(this._domNode, {
        fontInfo: this._editor.getOption(52),
        onFocusChange: t => {
          this._inputWithButton.input.value = t, this._isEditingRenameCandidate = !1;
        },
        onSelectionChange: () => {
          this._isEditingRenameCandidate = !1, this.acceptInput(!1);
        }
      })), this._disposables.add(this._inputWithButton.onDidInputChange(() => {
        this._renameCandidateListView?.focusedCandidate !== void 0 && (this._isEditingRenameCandidate = !0), this._timeBeforeFirstInputFieldEdit ??= this._beforeFirstInputFieldEditSW.elapsed(), this._renameCandidateProvidersCts?.token.isCancellationRequested === !1 && this._renameCandidateProvidersCts.cancel(), this._renameCandidateListView?.clearFocus();
      })), this._label = document.createElement("div"), this._label.className = "rename-label", this._domNode.appendChild(this._label), this._updateFont(), this._updateStyles(this._themeService.getColorTheme())), this._domNode;
    }
    _updateStyles(t) {
      if (!this._domNode) return;
      const e = t.getColor(ZAe),
        n = t.getColor(Yyt);
      this._domNode.style.backgroundColor = String(t.getColor(_Z) ?? ""), this._domNode.style.boxShadow = e ? ` 0 0 8px 2px ${e}` : "", this._domNode.style.border = n ? `1px solid ${n}` : "", this._domNode.style.color = String(t.getColor(Uai) ?? "");
      const i = t.getColor(Qyt);
      this._inputWithButton.domNode.style.backgroundColor = String(t.getColor(a_n) ?? ""), this._inputWithButton.input.style.backgroundColor = String(t.getColor(a_n) ?? ""), this._inputWithButton.domNode.style.borderWidth = i ? "1px" : "0px", this._inputWithButton.domNode.style.borderStyle = i ? "solid" : "none", this._inputWithButton.domNode.style.borderColor = i?.toString() ?? "none";
    }
    _updateFont() {
      if (this._domNode === void 0) return;
      Gv(this._label !== void 0, "RenameWidget#_updateFont: _label must not be undefined given _domNode is defined"), this._editor.applyFontInfo(this._inputWithButton.input);
      const t = this._editor.getOption(52);
      this._label.style.fontSize = `${this._computeLabelFontSize(t.fontSize)}px`;
    }
    _computeLabelFontSize(t) {
      return t * .8;
    }
    getPosition() {
      if (!this._visible || !this._editor.hasModel() || !this._editor.getDomNode()) return null;
      const t = ehe(this.getDomNode().ownerDocument.body),
        e = Ox(this._editor.getDomNode()),
        n = this._getTopForPosition();
      this._nPxAvailableAbove = n + e.top, this._nPxAvailableBelow = t.height - this._nPxAvailableAbove;
      const i = this._editor.getOption(68),
        {
          totalHeight: r
        } = e9c.getLayoutInfo({
          lineHeight: i
        }),
        s = this._nPxAvailableBelow > r * 6 ? [2, 1] : [1, 2];
      return {
        position: this._position,
        preference: s
      };
    }
    beforeRender() {
      const [t, e] = this._acceptKeybindings;
      return this._label.innerText = D(1527, null, this._keybindingService.lookupKeybinding(t)?.getLabel(), this._keybindingService.lookupKeybinding(e)?.getLabel()), this._domNode.style.minWidth = "200px", null;
    }
    afterRender(t) {
      if (t === null) {
        this.cancelInput(!0, "afterRender (because position is null)");
        return;
      }
      if (!this._editor.hasModel() || !this._editor.getDomNode()) return;
      Gv(this._renameCandidateListView), Gv(this._nPxAvailableAbove !== void 0), Gv(this._nPxAvailableBelow !== void 0);
      const e = YAe(this._inputWithButton.domNode),
        n = YAe(this._label);
      let i;
      t === 2 ? i = this._nPxAvailableBelow : i = this._nPxAvailableAbove, this._renameCandidateListView.layout({
        height: i - n - e,
        width: Bj(this._inputWithButton.domNode)
      });
    }
    acceptInput(t) {
      this._trace("invoking acceptInput"), this._currentAcceptInput?.(t);
    }
    cancelInput(t, e) {
      this._currentCancelInput?.(t);
    }
    focusNextRenameSuggestion() {
      this._renameCandidateListView?.focusNext() || (this._inputWithButton.input.value = this._currentName);
    }
    focusPreviousRenameSuggestion() {
      this._renameCandidateListView?.focusPrevious() || (this._inputWithButton.input.value = this._currentName);
    }
    getInput(t, e, n, i, r) {
      const {
        start: s,
        end: o
      } = this._getSelection(t, e);
      this._renameCts = r;
      const a = new Pt();
      this._nRenameSuggestionsInvocations = 0, this._hadAutomaticRenameSuggestionsInvocation = !1, i === void 0 ? this._inputWithButton.button.style.display = "none" : (this._inputWithButton.button.style.display = "flex", this._requestRenameCandidatesOnce = i, this._requestRenameCandidates(e, !1), a.add(si(this._inputWithButton.button, "click", () => this._requestRenameCandidates(e, !0))), a.add(si(this._inputWithButton.button, Mr.KEY_DOWN, c => {
        const u = new tv(c);
        (u.equals(Xe.Enter) || u.equals(Xe.Space)) && (u.stopPropagation(), u.preventDefault(), this._requestRenameCandidates(e, !0));
      }))), this._isEditingRenameCandidate = !1, this._domNode.classList.toggle("preview", n), this._position = new rr(t.startLineNumber, t.startColumn), this._currentName = e, this._inputWithButton.input.value = e, this._inputWithButton.input.setAttribute("selectionStart", s.toString()), this._inputWithButton.input.setAttribute("selectionEnd", o.toString()), this._inputWithButton.input.size = Math.max((t.endColumn - t.startColumn) * 1.1, 20), this._beforeFirstInputFieldEditSW.reset(), a.add(On(() => {
        this._renameCts = void 0, r.dispose(!0);
      })), a.add(On(() => {
        this._renameCandidateProvidersCts !== void 0 && (this._renameCandidateProvidersCts.dispose(!0), this._renameCandidateProvidersCts = void 0);
      })), a.add(On(() => this._candidates.clear()));
      const l = new df();
      return l.p.finally(() => {
        a.dispose(), this._hide();
      }), this._currentCancelInput = c => (this._trace("invoking _currentCancelInput"), this._currentAcceptInput = void 0, this._currentCancelInput = void 0, this._renameCandidateListView?.clearCandidates(), l.complete(c), !0), this._currentAcceptInput = c => {
        this._trace("invoking _currentAcceptInput"), Gv(this._renameCandidateListView !== void 0);
        const u = this._renameCandidateListView.nCandidates;
        let d, h;
        const p = this._renameCandidateListView.focusedCandidate;
        if (p !== void 0 ? (this._trace("using new name from renameSuggestion"), d = p, h = {
          k: "renameSuggestion"
        }) : (this._trace("using new name from inputField"), d = this._inputWithButton.input.value, h = this._isEditingRenameCandidate ? {
          k: "userEditedRenameSuggestion"
        } : {
          k: "inputField"
        }), d === e || d.trim().length === 0) {
          this.cancelInput(!0, "_currentAcceptInput (because newName === value || newName.trim().length === 0)");
          return;
        }
        this._currentAcceptInput = void 0, this._currentCancelInput = void 0, this._renameCandidateListView.clearCandidates(), l.complete({
          newName: d,
          wantsPreview: n && c,
          stats: {
            source: h,
            nRenameSuggestions: u,
            timeBeforeFirstInputFieldEdit: this._timeBeforeFirstInputFieldEdit,
            nRenameSuggestionsInvocations: this._nRenameSuggestionsInvocations,
            hadAutomaticRenameSuggestionsInvocation: this._hadAutomaticRenameSuggestionsInvocation
          }
        });
      }, a.add(r.token.onCancellationRequested(() => this.cancelInput(!0, "cts.token.onCancellationRequested"))), zvE || a.add(this._editor.onDidBlurEditorWidget(() => this.cancelInput(!this._domNode?.ownerDocument.hasFocus(), "editor.onDidBlurEditorWidget"))), this._show(), l.p;
    }
    _requestRenameCandidates(t, e) {
      if (this._requestRenameCandidatesOnce !== void 0 && (this._renameCandidateProvidersCts !== void 0 && this._renameCandidateProvidersCts.dispose(!0), Gv(this._renameCts), this._inputWithButton.buttonState !== "stop")) {
        this._renameCandidateProvidersCts = new Al();
        const n = e ? _li.Invoke : _li.Automatic,
          i = this._requestRenameCandidatesOnce(n, this._renameCandidateProvidersCts.token);
        if (i.length === 0) {
          this._inputWithButton.setSparkleButton();
          return;
        }
        e || (this._hadAutomaticRenameSuggestionsInvocation = !0), this._nRenameSuggestionsInvocations += 1, this._inputWithButton.setStopButton(), this._updateRenameCandidates(i, t, this._renameCts.token);
      }
    }
    _getSelection(t, e) {
      Gv(this._editor.hasModel());
      const n = this._editor.getSelection();
      let i = 0,
        r = e.length;
      return !zt.isEmpty(n) && !zt.spansMultipleLines(n) && zt.containsRange(t, n) && (i = Math.max(0, n.startColumn - t.startColumn), r = Math.min(t.endColumn, n.endColumn) - t.startColumn), {
        start: i,
        end: r
      };
    }
    _show() {
      this._trace("invoking _show"), this._editor.revealLineInCenterIfOutsideViewport(this._position.lineNumber, 0), this._visible = !0, this._visibleContextKey.set(!0), this._editor.layoutContentWidget(this), setTimeout(() => {
        this._inputWithButton.input.focus(), this._inputWithButton.input.setSelectionRange(parseInt(this._inputWithButton.input.getAttribute("selectionStart")), parseInt(this._inputWithButton.input.getAttribute("selectionEnd")));
      }, 100);
    }
    async _updateRenameCandidates(t, e, n) {
      const i = (...l) => this._trace("_updateRenameCandidates", ...l);
      i("start");
      const r = await QE(Promise.allSettled(t), n);
      if (this._inputWithButton.setSparkleButton(), r === void 0) {
        i("returning early - received updateRenameCandidates results - undefined");
        return;
      }
      const s = r.flatMap(l => l.status === "fulfilled" && Ym(l.value) ? l.value : []);
      i(`received updateRenameCandidates results - total (unfiltered) ${s.length} candidates.`);
      const o = Tk(s, l => l.newSymbolName);
      i(`distinct candidates - ${o.length} candidates.`);
      const a = o.filter(({
        newSymbolName: l
      }) => l.trim().length > 0 && l !== this._inputWithButton.input.value && l !== e && !this._candidates.has(l));
      if (i(`valid distinct candidates - ${s.length} candidates.`), a.forEach(l => this._candidates.add(l.newSymbolName)), a.length < 1) {
        i("returning early - no valid distinct candidates");
        return;
      }
      i("setting candidates"), this._renameCandidateListView.setCandidates(a), i("asking editor to re-layout"), this._editor.layoutContentWidget(this);
    }
    _hide() {
      this._trace("invoked _hide"), this._visible = !1, this._visibleContextKey.reset(), this._editor.layoutContentWidget(this);
    }
    _getTopForPosition() {
      const t = this._editor.getVisibleRanges();
      let e;
      return t.length > 0 ? e = t[0].startLineNumber : (this._logService.warn("RenameWidget#_getTopForPosition: this should not happen - visibleRanges is empty"), e = Math.max(1, this._position.lineNumber - 5)), this._editor.getTopForLineNumber(this._position.lineNumber) - this._editor.getTopForLineNumber(e);
    }
    _trace(...t) {
      this._logService.trace("RenameWidget", ...t);
    }
  };
J4c = Ae([F(2, Ul), F(3, Nl), F(4, Dr), F(5, Ni)], J4c);
var VvE = class Kpy {
    constructor(e, n) {
      this._disposables = new Pt(), this._availableHeight = 0, this._minimumWidth = 0, this._lineHeight = n.fontInfo.lineHeight, this._typicalHalfwidthCharacterWidth = n.fontInfo.typicalHalfwidthCharacterWidth, this._listContainer = document.createElement("div"), this._listContainer.className = "rename-box rename-candidate-list-container", e.appendChild(this._listContainer), this._listWidget = Kpy._createListWidget(this._listContainer, this._candidateViewHeight, n.fontInfo), this._listWidget.onDidChangeFocus(i => {
        i.elements.length === 1 && n.onFocusChange(i.elements[0].newSymbolName);
      }, this._disposables), this._listWidget.onDidChangeSelection(i => {
        i.elements.length === 1 && n.onSelectionChange();
      }, this._disposables), this._disposables.add(this._listWidget.onDidBlur(i => {
        this._listWidget.setFocus([]);
      })), this._listWidget.style(Y1t({
        listInactiveFocusForeground: p_n,
        listInactiveFocusBackground: m_n
      }));
    }
    dispose() {
      this._listWidget.dispose(), this._disposables.dispose();
    }
    layout({
      height: e,
      width: n
    }) {
      this._availableHeight = e, this._minimumWidth = n;
    }
    setCandidates(e) {
      this._listWidget.splice(0, 0, e);
      const n = this._pickListHeight(this._listWidget.length),
        i = this._pickListWidth(e);
      this._listWidget.layout(n, i), this._listContainer.style.height = `${n}px`, this._listContainer.style.width = `${i}px`, nhe(D(1528, null, e.length));
    }
    clearCandidates() {
      this._listContainer.style.height = "0px", this._listContainer.style.width = "0px", this._listWidget.splice(0, this._listWidget.length, []);
    }
    get nCandidates() {
      return this._listWidget.length;
    }
    get focusedCandidate() {
      if (this._listWidget.length === 0) return;
      const e = this._listWidget.getSelectedElements()[0];
      if (e !== void 0) return e.newSymbolName;
      const n = this._listWidget.getFocusedElements()[0];
      if (n !== void 0) return n.newSymbolName;
    }
    focusNext() {
      if (this._listWidget.length === 0) return !1;
      const e = this._listWidget.getFocus();
      if (e.length === 0) return this._listWidget.focusFirst(), this._listWidget.reveal(0), !0;
      if (e[0] === this._listWidget.length - 1) return this._listWidget.setFocus([]), this._listWidget.reveal(0), !1;
      {
        this._listWidget.focusNext();
        const n = this._listWidget.getFocus()[0];
        return this._listWidget.reveal(n), !0;
      }
    }
    focusPrevious() {
      if (this._listWidget.length === 0) return !1;
      const e = this._listWidget.getFocus();
      if (e.length === 0) {
        this._listWidget.focusLast();
        const n = this._listWidget.getFocus()[0];
        return this._listWidget.reveal(n), !0;
      } else {
        if (e[0] === 0) return this._listWidget.setFocus([]), !1;
        {
          this._listWidget.focusPrevious();
          const n = this._listWidget.getFocus()[0];
          return this._listWidget.reveal(n), !0;
        }
      }
    }
    clearFocus() {
      this._listWidget.setFocus([]);
    }
    get _candidateViewHeight() {
      const {
        totalHeight: e
      } = e9c.getLayoutInfo({
        lineHeight: this._lineHeight
      });
      return e;
    }
    _pickListHeight(e) {
      const n = this._candidateViewHeight * e;
      return Math.min(n, this._availableHeight, this._candidateViewHeight * 7);
    }
    _pickListWidth(e) {
      const n = Math.ceil(Math.max(...e.map(r => r.newSymbolName.length)) * this._typicalHalfwidthCharacterWidth);
      return Math.max(this._minimumWidth, 25 + n + 10);
    }
    static _createListWidget(e, n, i) {
      const r = new class {
          getTemplateId(o) {
            return "candidate";
          }
          getHeight(o) {
            return n;
          }
        }(),
        s = new class {
          constructor() {
            this.templateId = "candidate";
          }
          renderTemplate(o) {
            return new e9c(o, i);
          }
          renderElement(o, a, l) {
            l.populate(o);
          }
          disposeTemplate(o) {
            o.dispose();
          }
        }();
      return new F6("NewSymbolNameCandidates", e, r, [s], {
        keyboardSupport: !1,
        mouseSupport: !0,
        multipleSelectionSupport: !1
      });
    }
  },
  KvE = class {
    constructor() {
      this._buttonHoverContent = "", this._onDidInputChange = new Ze(), this.onDidInputChange = this._onDidInputChange.event, this._disposables = new Pt();
    }
    get domNode() {
      return this._domNode || (this._domNode = document.createElement("div"), this._domNode.className = "rename-input-with-button", this._domNode.style.display = "flex", this._domNode.style.flexDirection = "row", this._domNode.style.alignItems = "center", this._inputNode = document.createElement("input"), this._inputNode.className = "rename-input", this._inputNode.type = "text", this._inputNode.style.border = "none", this._inputNode.setAttribute("aria-label", D(1529, null)), this._domNode.appendChild(this._inputNode), this._buttonNode = document.createElement("div"), this._buttonNode.className = "rename-suggestions-button", this._buttonNode.setAttribute("tabindex", "0"), this._buttonGenHoverText = D(1530, null), this._buttonCancelHoverText = D(1531, null), this._buttonHoverContent = this._buttonGenHoverText, this._disposables.add(lB().setupDelayedHover(this._buttonNode, () => ({
        content: this._buttonHoverContent,
        appearance: {
          showPointer: !0,
          compact: !0
        }
      }))), this._domNode.appendChild(this._buttonNode), this._disposables.add(si(this.input, Mr.INPUT, () => this._onDidInputChange.fire())), this._disposables.add(si(this.input, Mr.KEY_DOWN, t => {
        const e = new tv(t);
        (e.keyCode === Xe.LeftArrow || e.keyCode === Xe.RightArrow) && this._onDidInputChange.fire();
      })), this._disposables.add(si(this.input, Mr.CLICK, () => this._onDidInputChange.fire())), this._disposables.add(si(this.input, Mr.FOCUS, () => {
        this.domNode.style.outlineWidth = "1px", this.domNode.style.outlineStyle = "solid", this.domNode.style.outlineOffset = "-1px", this.domNode.style.outlineColor = "var(--vscode-focusBorder)";
      })), this._disposables.add(si(this.input, Mr.BLUR, () => {
        this.domNode.style.outline = "none";
      }))), this._domNode;
    }
    get input() {
      return Gv(this._inputNode), this._inputNode;
    }
    get button() {
      return Gv(this._buttonNode), this._buttonNode;
    }
    get buttonState() {
      return this._buttonState;
    }
    setSparkleButton() {
      this._buttonState = "sparkle", this._sparkleIcon ??= Hve(yt.sparkle), ay(this.button), this.button.appendChild(this._sparkleIcon), this.button.setAttribute("aria-label", "Generating new name suggestions"), this._buttonHoverContent = this._buttonGenHoverText, this.input.focus();
    }
    setStopButton() {
      this._buttonState = "stop", this._stopIcon ??= Hve(yt.stopCircle), ay(this.button), this.button.appendChild(this._stopIcon), this.button.setAttribute("aria-label", "Cancel generating new name suggestions"), this._buttonHoverContent = this._buttonCancelHoverText, this.input.focus();
    }
    dispose() {
      this._disposables.dispose();
    }
  },
  rpb = class e_u {
    constructor(e, n) {
      this._domNode = document.createElement("div"), this._domNode.className = "rename-box rename-candidate", this._domNode.style.display = "flex", this._domNode.style.columnGap = "5px", this._domNode.style.alignItems = "center", this._domNode.style.height = `${n.lineHeight}px`, this._domNode.style.padding = `${e_u._PADDING}px`;
      const i = document.createElement("div");
      i.style.display = "flex", i.style.alignItems = "center", i.style.width = i.style.height = `${n.lineHeight * .8}px`, this._domNode.appendChild(i), this._icon = Hve(yt.sparkle), this._icon.style.display = "none", i.appendChild(this._icon), this._label = document.createElement("div"), oB(this._label, n), this._domNode.appendChild(this._label), e.appendChild(this._domNode);
    }
    populate(e) {
      this._updateIcon(e), this._updateLabel(e);
    }
    _updateIcon(e) {
      const n = !!e.tags?.includes(_Xo.AIGenerated);
      this._icon.style.display = n ? "inherit" : "none";
    }
    _updateLabel(e) {
      this._label.innerText = e.newSymbolName;
    }
    static getLayoutInfo({
      lineHeight: e
    }) {
      return {
        totalHeight: e + e_u._PADDING * 2
      };
    }
    dispose() {}
  };
rpb._PADDING = 2;
var e9c = rpb,
  t9c = class {
    constructor(t, e, n) {
      this.model = t, this.position = e, this._providerRenameIdx = 0, this._providers = n.ordered(t);
    }
    hasProvider() {
      return this._providers.length > 0;
    }
    async resolveRenameLocation(t) {
      const e = [];
      for (this._providerRenameIdx = 0; this._providerRenameIdx < this._providers.length; this._providerRenameIdx++) {
        const i = this._providers[this._providerRenameIdx];
        if (!i.resolveRenameLocation) break;
        const r = await i.resolveRenameLocation(this.model, this.position, t);
        if (r) {
          if (r.rejectReason) {
            e.push(r.rejectReason);
            continue;
          }
          return r;
        }
      }
      this._providerRenameIdx = 0;
      const n = this.model.getWordAtPosition(this.position);
      return n ? {
        range: new zt(this.position.lineNumber, n.startColumn, this.position.lineNumber, n.endColumn),
        text: n.word,
        rejectReason: e.length > 0 ? e.join(`
`) : void 0
      } : {
        range: zt.fromPositions(this.position),
        text: "",
        rejectReason: e.length > 0 ? e.join(`
`) : void 0
      };
    }
    async provideRenameEdits(t, e) {
      return this._provideRenameEdits(t, this._providerRenameIdx, [], e);
    }
    async _provideRenameEdits(t, e, n, i) {
      const r = this._providers[e];
      if (!r) return {
        edits: [],
        rejectReason: n.join(`
`)
      };
      const s = await r.provideRenameEdits(this.model, this.position, t, i);
      if (s) {
        if (s.rejectReason) return this._provideRenameEdits(t, e + 1, n.concat(s.rejectReason), i);
      } else return this._provideRenameEdits(t, e + 1, n.concat(D(1514, null)), i);
      return s;
    }
  };
async function YvE(t, e, n, i) {
  const r = new t9c(e, n, t),
    s = await r.resolveRenameLocation(Qs.None);
  return s?.rejectReason ? {
    edits: [],
    rejectReason: s.rejectReason
  } : r.provideRenameEdits(i, Qs.None);
}
var XXe = class {
  constructor(t, e, n, i, r, s, o, a, l) {
    this.editor = t, this._instaService = e, this._notificationService = n, this._bulkEditService = i, this._progressService = r, this._logService = s, this._configService = o, this._languageFeaturesService = a, this._telemetryService = l, this._disposableStore = new Pt(), this._cts = new Al(), this._renameWidget = this._disposableStore.add(this._instaService.createInstance(J4c, this.editor, ["acceptRenameInput", "acceptRenameInputWithPreview"]));
  }
  static get(t) {
    return t.getContribution(XXe.ID);
  }
  dispose() {
    this._disposableStore.dispose(), this._cts.dispose(!0);
  }
  async run() {
    const t = this._logService.trace.bind(this._logService, "[rename]");
    if (this._cts.dispose(!0), this._cts = new Al(), !this.editor.hasModel()) {
      t("editor has no model");
      return;
    }
    const e = this.editor.getPosition(),
      n = new t9c(this.editor.getModel(), e, this._languageFeaturesService.renameProvider);
    if (!n.hasProvider()) {
      t("skeleton has no provider");
      return;
    }
    const i = new RHe(this.editor, 5, void 0, this._cts.token);
    let r;
    try {
      t("resolving rename location");
      const p = n.resolveRenameLocation(i.token);
      this._progressService.showWhile(p, 250), r = await p, t("resolved rename location");
    } catch (p) {
      p instanceof Mc ? t("resolve rename location cancelled", JSON.stringify(p, null, "	")) : (t("resolve rename location failed", p instanceof Error ? p : JSON.stringify(p, null, "	")), (typeof p == "string" || cO(p)) && Rz.get(this.editor)?.showMessage(p || D(1515, null), e));
      return;
    } finally {
      i.dispose();
    }
    if (!r) {
      t("returning early - no loc");
      return;
    }
    if (r.rejectReason) {
      t(`returning early - rejected with reason: ${r.rejectReason}`, r.rejectReason), Rz.get(this.editor)?.showMessage(r.rejectReason, e);
      return;
    }
    if (i.token.isCancellationRequested) {
      t("returning early - cts1 cancelled");
      return;
    }
    const s = new RHe(this.editor, 5, r.range, this._cts.token),
      o = this.editor.getModel(),
      a = this._languageFeaturesService.newSymbolNamesProvider.all(o),
      l = await Promise.all(a.map(async p => [p, (await p.supportsAutomaticNewSymbolNamesTriggerKind) ?? !1])),
      c = (p, f) => {
        let g = l.slice();
        return p === _li.Automatic && (g = g.filter(([_, b]) => b)), g.map(([_]) => _.provideNewSymbolNames(o, r.range, p, f));
      };
    t("creating rename input field and awaiting its result");
    const u = this._bulkEditService.hasPreviewHandler() && this._configService.getValue(this.editor.getModel().uri, "editor.rename.enablePreview"),
      d = await this._renameWidget.getInput(r.range, r.text, u, a.length > 0 ? c : void 0, s);
    if (t("received response from rename input field"), typeof d == "boolean") {
      t(`returning early - rename input field response - ${d}`), d && this.editor.focus(), s.dispose();
      return;
    }
    this.editor.focus(), t("requesting rename edits");
    const h = QE(n.provideRenameEdits(d.newName, s.token), s.token).then(async p => {
      if (!p) {
        t("returning early - no rename edits result");
        return;
      }
      if (!this.editor.hasModel()) {
        t("returning early - no model after rename edits are provided");
        return;
      }
      if (p.rejectReason) {
        t(`returning early - rejected with reason: ${p.rejectReason}`), this._notificationService.info(p.rejectReason);
        return;
      }
      this.editor.setSelection(zt.fromPositions(this.editor.getSelection().getPosition())), t("applying edits"), this._bulkEditService.apply(p, {
        editor: this.editor,
        showPreview: d.wantsPreview,
        label: D(1516, null, r?.text, d.newName),
        code: "undoredo.rename",
        quotableLabel: D(1517, null, r?.text, d.newName),
        respectAutoSaveConfig: !0
      }).then(f => {
        t("edits applied"), f.ariaSummary && R8(D(1518, null, r.text, d.newName, f.ariaSummary));
      }).catch(f => {
        t(`error when applying edits ${JSON.stringify(f, null, "	")}`), this._notificationService.error(D(1519, null)), this._logService.error(f);
      });
    }, p => {
      t("error when providing rename edits", JSON.stringify(p, null, "	")), this._notificationService.error(D(1520, null)), this._logService.error(p);
    }).finally(() => {
      s.dispose();
    });
    return t("returning rename operation"), this._progressService.showWhile(h, 250), h;
  }
  acceptRenameInput(t) {
    this._renameWidget.acceptInput(t);
  }
  cancelRenameInput() {
    this._renameWidget.cancelInput(!0, "cancelRenameInput command");
  }
  focusNextRenameSuggestion() {
    this._renameWidget.focusNextRenameSuggestion();
  }
  focusPreviousRenameSuggestion() {
    this._renameWidget.focusPreviousRenameSuggestion();
  }
};
XXe.ID = "editor.contrib.renameController", XXe = Ae([F(1, _n), F(2, $r), F(3, R6e), F(4, Jte), F(5, Ni), F(6, ew), F(7, Dd), F(8, Ov)], XXe);
var XvE = class extends xu {
  constructor() {
    super({
      id: "editor.action.rename",
      label: xt(1522, "Rename Symbol"),
      precondition: ft.and(ui.writable, ui.hasRenameProvider),
      kbOpts: {
        kbExpr: ui.editorTextFocus,
        primary: Xe.F2,
        weight: 100
      },
      contextMenuOpts: {
        group: "1_modification",
        order: 1.1
      }
    });
  }
  runCommand(t, e) {
    const n = t.get(Xu),
      [i, r] = Array.isArray(e) && e || [void 0, void 0];
    return st.isUri(i) && rr.isIPosition(r) ? n.openCodeEditor({
      resource: i
    }, n.getActiveCodeEditor()).then(s => {
      s && (s.setPosition(r), s.invokeWithinContext(o => (this.reportTelemetry(o, s), this.run(o, s))));
    }, Sr) : super.runCommand(t, e);
  }
  run(t, e) {
    const n = t.get(Ni),
      i = XXe.get(e);
    return i ? (n.trace("[RenameAction] got controller, running..."), i.run()) : (n.trace("[RenameAction] returning early - controller missing"), Promise.resolve());
  }
};
nv(XXe.ID, XXe, 4), Il(XvE);
var n9c = Uj.bindToContribution(XXe.get);