var mLp = class _Qm extends Ee {
  constructor(t, n, i = _Qm.DEFAULT_DELAY) {
    super(), this._onChangedHints = this._register(new be()), this.onChangedHints = this._onChangedHints.event, this.triggerOnType = !1, this._state = not.Default, this._pendingTriggers = [], this._lastSignatureHelpResult = this._register(new on()), this.triggerChars = new sbn(), this.retriggerChars = new sbn(), this.triggerId = 0, this.editor = t, this.providers = n, this.throttledDelayer = new bg(i), this._register(this.editor.onDidBlurEditorWidget(() => this.cancel())), this._register(this.editor.onDidChangeConfiguration(() => this.onEditorConfigurationChange())), this._register(this.editor.onDidChangeModel(r => this.onModelChanged())), this._register(this.editor.onDidChangeModelLanguage(r => this.onModelChanged())), this._register(this.editor.onDidChangeCursorSelection(r => this.onCursorChange(r))), this._register(this.editor.onDidChangeModelContent(r => this.onModelContentChange())), this._register(this.providers.onDidChange(this.onModelChanged, this)), this._register(this.editor.onDidType(r => this.onDidType(r))), this.onEditorConfigurationChange(), this.onModelChanged();
  }
  get state() {
    return this._state;
  }
  set state(t) {
    this._state.type === 2 && this._state.request.cancel(), this._state = t;
  }
  cancel(t = !1) {
    this.state = not.Default, this.throttledDelayer.cancel(), t || this._onChangedHints.fire(void 0);
  }
  trigger(t, n) {
    const i = this.editor.getModel();
    if (!i || !this.providers.has(i)) return;
    const r = ++this.triggerId;
    this._pendingTriggers.push(t), this.throttledDelayer.trigger(() => this.doTrigger(r), n).catch(Vr);
  }
  next() {
    if (this.state.type !== 1) return;
    const t = this.state.hints.signatures.length,
      n = this.state.hints.activeSignature,
      i = n % t === t - 1,
      r = this.editor.getOption(90).cycle;
    if ((t < 2 || i) && !r) {
      this.cancel();
      return;
    }
    this.updateActiveSignature(i && r ? 0 : n + 1);
  }
  previous() {
    if (this.state.type !== 1) return;
    const t = this.state.hints.signatures.length,
      n = this.state.hints.activeSignature,
      i = n === 0,
      r = this.editor.getOption(90).cycle;
    if ((t < 2 || i) && !r) {
      this.cancel();
      return;
    }
    this.updateActiveSignature(i && r ? t - 1 : n - 1);
  }
  updateActiveSignature(t) {
    this.state.type === 1 && (this.state = new not.Active({
      ...this.state.hints,
      activeSignature: t
    }), this._onChangedHints.fire(this.state.hints));
  }
  async doTrigger(t) {
    const n = this.state.type === 1 || this.state.type === 2,
      i = this.getLastActiveHints();
    if (this.cancel(!0), this._pendingTriggers.length === 0) return !1;
    const r = this._pendingTriggers.reduce(_Rb);
    this._pendingTriggers = [];
    const s = {
      triggerKind: r.triggerKind,
      triggerCharacter: r.triggerCharacter,
      isRetrigger: n,
      activeSignatureHelp: i
    };
    if (!this.editor.hasModel()) return !1;
    const o = this.editor.getModel(),
      a = this.editor.getPosition();
    this.state = new not.Pending(Vb(c => pLp(this.providers, o, a, s, c)), i);
    try {
      const c = await this.state.request;
      return t !== this.triggerId ? (c?.dispose(), !1) : !c || !c.value.signatures || c.value.signatures.length === 0 ? (c?.dispose(), this._lastSignatureHelpResult.clear(), this.cancel(), !1) : (this.state = new not.Active(c.value), this._lastSignatureHelpResult.value = c, this._onChangedHints.fire(this.state.hints), !0);
    } catch (c) {
      return t === this.triggerId && (this.state = not.Default), Vr(c), !1;
    }
  }
  getLastActiveHints() {
    switch (this.state.type) {
      case 1:
        return this.state.hints;
      case 2:
        return this.state.previouslyActiveHints;
      default:
        return;
    }
  }
  get isTriggered() {
    return this.state.type === 1 || this.state.type === 2 || this.throttledDelayer.isTriggered();
  }
  onModelChanged() {
    this.cancel(), this.triggerChars.clear(), this.retriggerChars.clear();
    const t = this.editor.getModel();
    if (t) for (const n of this.providers.ordered(t)) {
      for (const i of n.signatureHelpTriggerCharacters || []) if (i.length) {
        const r = i.charCodeAt(0);
        this.triggerChars.add(r), this.retriggerChars.add(r);
      }
      for (const i of n.signatureHelpRetriggerCharacters || []) i.length && this.retriggerChars.add(i.charCodeAt(0));
    }
  }
  onDidType(t) {
    if (!this.triggerOnType) return;
    const n = t.length - 1,
      i = t.charCodeAt(n);
    (this.triggerChars.has(i) || this.isTriggered && this.retriggerChars.has(i)) && this.trigger({
      triggerKind: RMe.TriggerCharacter,
      triggerCharacter: t.charAt(n)
    });
  }
  onCursorChange(t) {
    t.source === "mouse" ? this.cancel() : this.isTriggered && this.trigger({
      triggerKind: RMe.ContentChange
    });
  }
  onModelContentChange() {
    this.isTriggered && this.trigger({
      triggerKind: RMe.ContentChange
    });
  }
  onEditorConfigurationChange() {
    this.triggerOnType = this.editor.getOption(90).enabled, this.triggerOnType || this.cancel();
  }
  dispose() {
    this.cancel(!0), super.dispose();
  }
};
mLp.DEFAULT_DELAY = 120;
var gLp = mLp;
function _Rb(e, t) {
  switch (t.triggerKind) {
    case RMe.Invoke:
      return t;
    case RMe.ContentChange:
      return e;
    case RMe.TriggerCharacter:
    default:
      return t;
  }
}
ut(), dn(), nt(), I(), Jt(), gS(), kx(), Si(), Ct(), we(), Ls(), Ir(), d1(), El(), P5(), ut(), dn(), lo(), oc(), hh(), Ar();
var Fae = ze,
  bRb = Fi("parameter-hints-next", Oe.chevronDown, k(1454, null)),
  yRb = Fi("parameter-hints-previous", Oe.chevronUp, k(1455, null)),
  MHn = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.editor = e, this.model = t, this.renderDisposeables = this._register(new We()), this.visible = !1, this.announcedLabel = null, this.allowEditorOverflow = !0, this.markdownRenderer = new b2({
        editor: e
      }, r, i), this.keyVisible = FIt.Visible.bindTo(n), this.keyMultipleSignatures = FIt.MultipleSignatures.bindTo(n);
    }
    createParameterHintDOMNodes() {
      const e = Fae(".editor-widget.parameter-hints-widget"),
        t = Ze(e, Fae(".phwrapper"));
      t.tabIndex = -1;
      const n = Ze(t, Fae(".controls")),
        i = Ze(n, Fae(".button" + Ft.asCSSSelector(yRb))),
        r = Ze(n, Fae(".overloads")),
        s = Ze(n, Fae(".button" + Ft.asCSSSelector(bRb)));
      this._register(Yt(i, "click", h => {
        Xc.stop(h), this.previous();
      })), this._register(Yt(s, "click", h => {
        Xc.stop(h), this.next();
      }));
      const o = Fae(".body"),
        a = new JO(o, {
          alwaysConsumeMouseWheel: !0
        });
      this._register(a), t.appendChild(a.getDomNode());
      const c = Ze(o, Fae(".signature")),
        l = Ze(o, Fae(".docs"));
      e.style.userSelect = "text", this.domNodes = {
        element: e,
        signature: c,
        overloads: r,
        docs: l,
        scrollbar: a
      }, this.editor.addContentWidget(this), this.hide(), this._register(this.editor.onDidChangeCursorSelection(h => {
        this.visible && this.editor.layoutContentWidget(this);
      }));
      const u = () => {
        if (!this.domNodes) return;
        const h = this.editor.getOption(52),
          p = this.domNodes.element;
        p.style.fontSize = `${h.fontSize}px`, p.style.lineHeight = `${h.lineHeight / h.fontSize}`, p.style.setProperty("--vscode-parameterHintsWidget-editorFontFamily", h.fontFamily), p.style.setProperty("--vscode-parameterHintsWidget-editorFontFamilyDefault", _A.fontFamily);
      };
      u(), this._register(It.chain(this.editor.onDidChangeConfiguration.bind(this.editor), h => h.filter(p => p.hasChanged(52)))(u)), this._register(this.editor.onDidLayoutChange(h => this.updateMaxHeight())), this.updateMaxHeight();
    }
    show() {
      this.visible || (this.domNodes || this.createParameterHintDOMNodes(), this.keyVisible.set(!0), this.visible = !0, setTimeout(() => {
        this.domNodes?.element.classList.add("visible");
      }, 100), this.editor.layoutContentWidget(this));
    }
    hide() {
      this.renderDisposeables.clear(), this.visible && (this.keyVisible.reset(), this.visible = !1, this.announcedLabel = null, this.domNodes?.element.classList.remove("visible"), this.editor.layoutContentWidget(this));
    }
    getPosition() {
      return this.visible ? {
        position: this.editor.getPosition(),
        preference: [1, 2]
      } : null;
    }
    render(e) {
      if (this.renderDisposeables.clear(), !this.domNodes) return;
      const t = e.signatures.length > 1;
      this.domNodes.element.classList.toggle("multiple", t), this.keyMultipleSignatures.set(t), this.domNodes.signature.innerText = "", this.domNodes.docs.innerText = "";
      const n = e.signatures[e.activeSignature];
      if (!n) return;
      const i = Ze(this.domNodes.signature, Fae(".code")),
        r = n.parameters.length > 0,
        s = n.activeParameter ?? e.activeParameter;
      if (r) this.renderParameters(i, n, s);else {
        const c = Ze(i, Fae("span"));
        c.textContent = n.label;
      }
      const o = n.parameters[s];
      if (o?.documentation) {
        const c = Fae("span.documentation");
        if (typeof o.documentation == "string") c.textContent = o.documentation;else {
          const l = this.renderMarkdownDocs(o.documentation);
          c.appendChild(l.element);
        }
        Ze(this.domNodes.docs, Fae("p", {}, c));
      }
      if (n.documentation !== void 0) if (typeof n.documentation == "string") Ze(this.domNodes.docs, Fae("p", {}, n.documentation));else {
        const c = this.renderMarkdownDocs(n.documentation);
        Ze(this.domNodes.docs, c.element);
      }
      const a = this.hasDocs(n, o);
      if (this.domNodes.signature.classList.toggle("has-docs", a), this.domNodes.docs.classList.toggle("empty", !a), this.domNodes.overloads.textContent = String(e.activeSignature + 1).padStart(e.signatures.length.toString().length, "0") + "/" + e.signatures.length, o) {
        let c = "";
        const l = n.parameters[s];
        Array.isArray(l.label) ? c = n.label.substring(l.label[0], l.label[1]) : c = l.label, l.documentation && (c += typeof l.documentation == "string" ? `, ${l.documentation}` : `, ${l.documentation.value}`), n.documentation && (c += typeof n.documentation == "string" ? `, ${n.documentation}` : `, ${n.documentation.value}`), this.announcedLabel !== c && (Gy(k(1456, null, c)), this.announcedLabel = c);
      }
      this.editor.layoutContentWidget(this), this.domNodes.scrollbar.scanDomNode();
    }
    renderMarkdownDocs(e) {
      const t = this.renderDisposeables.add(this.markdownRenderer.render(e, {
        asyncRenderCallback: () => {
          this.domNodes?.scrollbar.scanDomNode();
        }
      }));
      return t.element.classList.add("markdown-docs"), t;
    }
    hasDocs(e, t) {
      return !!(t && typeof t.documentation == "string" && al(t.documentation).length > 0 || t && typeof t.documentation == "object" && al(t.documentation).value.length > 0 || e.documentation && typeof e.documentation == "string" && al(e.documentation).length > 0 || e.documentation && typeof e.documentation == "object" && al(e.documentation.value).length > 0);
    }
    renderParameters(e, t, n) {
      const [i, r] = this.getParameterLabelOffsets(t, n),
        s = document.createElement("span");
      s.textContent = t.label.substring(0, i);
      const o = document.createElement("span");
      o.textContent = t.label.substring(i, r), o.className = "parameter active";
      const a = document.createElement("span");
      a.textContent = t.label.substring(r), Ze(e, s, o, a);
    }
    getParameterLabelOffsets(e, t) {
      const n = e.parameters[t];
      if (n) {
        if (Array.isArray(n.label)) return n.label;
        if (n.label.length) {
          const i = new RegExp(`(\\W|^)${KC(n.label)}(?=\\W|$)`, "g");
          i.test(e.label);
          const r = i.lastIndex - n.label.length;
          return r >= 0 ? [r, i.lastIndex] : [0, 0];
        } else return [0, 0];
      } else return [0, 0];
    }
    next() {
      this.editor.focus(), this.model.next();
    }
    previous() {
      this.editor.focus(), this.model.previous();
    }
    getDomNode() {
      return this.domNodes || this.createParameterHintDOMNodes(), this.domNodes.element;
    }
    getId() {
      return MHn.ID;
    }
    updateMaxHeight() {
      if (!this.domNodes) return;
      const t = `${Math.max(this.editor.getLayoutInfo().height / 4, 250)}px`;
      this.domNodes.element.style.maxHeight = t;
      const n = this.domNodes.element.getElementsByClassName("phwrapper");
      n.length && (n[0].style.maxHeight = t);
    }
  };
MHn.ID = "editor.widget.parameterHintsWidget", MHn = re([C(2, Tn), C(3, zs), C(4, gc)], MHn), Nt("editorHoverWidget.highlightForeground", oft, k(1457, null));
var ZHe = class extends Ee {
  static get(e) {
    return e.getContribution(ZHe.ID);
  }
  constructor(e, t, n) {
    super(), this.editor = e, this.model = this._register(new gLp(e, n.signatureHelpProvider)), this._register(this.model.onChangedHints(i => {
      i ? (this.widget.value.show(), this.widget.value.render(i)) : this.widget.rawValue?.hide();
    })), this.widget = new zf(() => this._register(t.createInstance(MHn, this.editor, this.model)));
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
  trigger(e) {
    this.model.trigger(e, 0);
  }
};
ZHe.ID = "editor.controller.parameterHints", ZHe = re([C(1, wt), C(2, sl)], ZHe);
var SRb = class extends Ka {
  constructor() {
    super({
      id: "editor.action.triggerParameterHints",
      label: De(1453, "Trigger Parameter Hints"),
      precondition: mn.hasSignatureHelpProvider,
      kbOpts: {
        kbExpr: mn.editorTextFocus,
        primary: Me.CtrlCmd | Me.Shift | ve.Space,
        weight: 100
      }
    });
  }
  run(e, t) {
    ZHe.get(t)?.trigger({
      triggerKind: RMe.Invoke
    });
  }
};
vp(ZHe.ID, ZHe, 2), vo(SRb);
var Yzo = 175,
  Xzo = h2.bindToContribution(ZHe.get);
Hc(new Xzo({
  id: "closeParameterHints",
  precondition: FIt.Visible,
  handler: e => e.cancel(),
  kbOpts: {
    weight: Yzo,
    kbExpr: mn.focus,
    primary: ve.Escape,
    secondary: [Me.Shift | ve.Escape]
  }
})), Hc(new Xzo({
  id: "showPrevParameterHint",
  precondition: he.and(FIt.Visible, FIt.MultipleSignatures),
  handler: e => e.previous(),
  kbOpts: {
    weight: Yzo,
    kbExpr: mn.focus,
    primary: ve.UpArrow,
    secondary: [Me.Alt | ve.UpArrow],
    mac: {
      primary: ve.UpArrow,
      secondary: [Me.Alt | ve.UpArrow, Me.WinCtrl | ve.KeyP]
    }
  }
})), Hc(new Xzo({
  id: "showNextParameterHint",
  precondition: he.and(FIt.Visible, FIt.MultipleSignatures),
  handler: e => e.next(),
  kbOpts: {
    weight: Yzo,
    kbExpr: mn.focus,
    primary: ve.DownArrow,
    secondary: [Me.Alt | ve.DownArrow],
    mac: {
      primary: ve.DownArrow,
      secondary: [Me.Alt | ve.DownArrow, Me.WinCtrl | ve.KeyN]
    }
  }
})), I(), Cc(), RV(), ut(), HP(), I(), Jt(), Jre(), we(), Ya(), iG();
var fLp = class bQm extends Ee {
  constructor(t) {
    super(), this._editor = t, this._editorObs = fR(this._editor), this._placeholderText = this._editorObs.getOption(92), this._state = O3({
      owner: this,
      equalsFn: h9e
    }, n => {
      const i = this._placeholderText.read(n);
      if (i && this._editorObs.valueIsEmpty.read(n)) return {
        placeholder: i
      };
    }), this._shouldViewBeAlive = kRb(this, n => this._state.read(n)?.placeholder !== void 0), this._view = lee((n, i) => {
      if (!this._shouldViewBeAlive.read(n)) return;
      const r = _u("div.editorPlaceholder");
      i.add(Kc(s => {
        const o = this._state.read(s),
          a = o?.placeholder !== void 0;
        r.root.style.display = a ? "block" : "none", r.root.innerText = o?.placeholder ?? "";
      })), i.add(Kc(s => {
        const o = this._editorObs.layoutInfo.read(s);
        r.root.style.left = `${o.contentLeft}px`, r.root.style.width = o.contentWidth - o.verticalScrollbarWidth + "px", r.root.style.top = `${this._editor.getTopForLineNumber(0)}px`;
      })), i.add(Kc(s => {
        r.root.style.fontFamily = this._editorObs.getOption(51).read(s), r.root.style.fontSize = this._editorObs.getOption(54).read(s) + "px", r.root.style.lineHeight = this._editorObs.getOption(68).read(s) + "px";
      })), i.add(this._editorObs.createOverlayWidget({
        allowEditorOverflow: !1,
        minContentWidthInPx: Nw(0),
        position: Nw(null),
        domNode: r.root
      }));
    }), this._view.recomputeInitiallyAndOnChange(this._store);
  }
  static get(t) {
    return t.getContribution(bQm.ID);
  }
};
fLp.ID = "editor.contrib.placeholderText";
var ofr = fLp;
function kRb(e, t) {
  return v9e(e, (n, i) => i === !0 ? !0 : t(n));
}
I(), yus(), a6e(), we(), Ya(), nt();
function wRb(e) {
  return Gft() ? _Lp(e, Zzo) : e();
}
var vLp = class extends Ee {
  constructor(e) {
    super(), this.instantiationService = e, this._autorun = this._register(new on());
  }
  init(...e) {}
};
function _Lp(e, t) {
  return class extends t {
    init(...i) {
      this._autorun.value = aw((r, s) => {
        const o = Eue(e(), r);
        s.add(this.instantiationService.createInstance(o, ...i));
      });
    }
  };
}
var Zzo = class extends vLp {
  constructor(e) {
    super(e), this.init();
  }
};
Zzo = re([C(0, wt)], Zzo);
function CRb(e) {
  return Gft() ? _Lp(e, Qzo) : e();
}
var Qzo = class extends vLp {
  constructor(e, t) {
    super(t), this.init(e);
  }
};
Qzo = re([C(1, wt)], Qzo), vp(ofr.ID, CRb(() => ofr), 0), Nt("editor.placeholder.foreground", uqc, k(1475, null)), I(), gS(), gn(), Lr(), ii(), kg(), Hr(), we(), Ir(), Qt(), Cc(), kd(), ya(), rr(), wd(), Vp(), Ih(), L_(), wve(), IXe(), ut(), ni(), _h(), dn(), nt(), Xn(), tr(), bp(), pr(), ap(), I(), Jt(), jg(), gS(), BU(), NE(), NV(), br(), gn(), Lr(), Si(), Ct(), Hr(), we(), sR(), Ir(), NY(), ya(), rr(), Vp(), ut(), dn(), ao(), Xn(), rf(), oc(), us();
var TRb = !1,
  NQt = new Mt("renameInputVisible", !1, k(1525, null)),
  _vC = new Mt("renameInputFocused", !1, k(1526, null)),
  Jzo = class {
    constructor(e, t, n, i, r, s) {
      this._editor = e, this._acceptKeybindings = t, this._themeService = n, this._keybindingService = i, this._logService = s, this.allowEditorOverflow = !0, this._disposables = new We(), this._visibleContextKey = NQt.bindTo(r), this._isEditingRenameCandidate = !1, this._nRenameSuggestionsInvocations = 0, this._hadAutomaticRenameSuggestionsInvocation = !1, this._candidates = new Set(), this._beforeFirstInputFieldEditSW = new Dk(), this._inputWithButton = new IRb(), this._disposables.add(this._inputWithButton), this._editor.addContentWidget(this), this._disposables.add(this._editor.onDidChangeConfiguration(o => {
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
      return this._domNode || (this._domNode = document.createElement("div"), this._domNode.className = "monaco-editor rename-box", this._domNode.appendChild(this._inputWithButton.domNode), this._renameCandidateListView = this._disposables.add(new ERb(this._domNode, {
        fontInfo: this._editor.getOption(52),
        onFocusChange: e => {
          this._inputWithButton.input.value = e, this._isEditingRenameCandidate = !1;
        },
        onSelectionChange: () => {
          this._isEditingRenameCandidate = !1, this.acceptInput(!1);
        }
      })), this._disposables.add(this._inputWithButton.onDidInputChange(() => {
        this._renameCandidateListView?.focusedCandidate !== void 0 && (this._isEditingRenameCandidate = !0), this._timeBeforeFirstInputFieldEdit ??= this._beforeFirstInputFieldEditSW.elapsed(), this._renameCandidateProvidersCts?.token.isCancellationRequested === !1 && this._renameCandidateProvidersCts.cancel(), this._renameCandidateListView?.clearFocus();
      })), this._label = document.createElement("div"), this._label.className = "rename-label", this._domNode.appendChild(this._label), this._updateFont(), this._updateStyles(this._themeService.getColorTheme())), this._domNode;
    }
    _updateStyles(e) {
      if (!this._domNode) return;
      const t = e.getColor(ive),
        n = e.getColor(D9e);
      this._domNode.style.backgroundColor = String(e.getColor(B3) ?? ""), this._domNode.style.boxShadow = t ? ` 0 0 8px 2px ${t}` : "", this._domNode.style.border = n ? `1px solid ${n}` : "", this._domNode.style.color = String(e.getColor(CYe) ?? "");
      const i = e.getColor(WCe);
      this._inputWithButton.domNode.style.backgroundColor = String(e.getColor(L9e) ?? ""), this._inputWithButton.input.style.backgroundColor = String(e.getColor(L9e) ?? ""), this._inputWithButton.domNode.style.borderWidth = i ? "1px" : "0px", this._inputWithButton.domNode.style.borderStyle = i ? "solid" : "none", this._inputWithButton.domNode.style.borderColor = i?.toString() ?? "none";
    }
    _updateFont() {
      if (this._domNode === void 0) return;
      Pm(this._label !== void 0, "RenameWidget#_updateFont: _label must not be undefined given _domNode is defined"), this._editor.applyFontInfo(this._inputWithButton.input);
      const e = this._editor.getOption(52);
      this._label.style.fontSize = `${this._computeLabelFontSize(e.fontSize)}px`;
    }
    _computeLabelFontSize(e) {
      return e * .8;
    }
    getPosition() {
      if (!this._visible || !this._editor.hasModel() || !this._editor.getDomNode()) return null;
      const e = wV(this.getDomNode().ownerDocument.body),
        t = Nk(this._editor.getDomNode()),
        n = this._getTopForPosition();
      this._nPxAvailableAbove = n + t.top, this._nPxAvailableBelow = e.height - this._nPxAvailableAbove;
      const i = this._editor.getOption(68),
        {
          totalHeight: r
        } = eKo.getLayoutInfo({
          lineHeight: i
        }),
        s = this._nPxAvailableBelow > r * 6 ? [2, 1] : [1, 2];
      return {
        position: this._position,
        preference: s
      };
    }
    beforeRender() {
      const [e, t] = this._acceptKeybindings;
      return this._label.innerText = k(1527, null, this._keybindingService.lookupKeybinding(e)?.getLabel(), this._keybindingService.lookupKeybinding(t)?.getLabel()), this._domNode.style.minWidth = "200px", null;
    }
    afterRender(e) {
      if (e === null) {
        this.cancelInput(!0, "afterRender (because position is null)");
        return;
      }
      if (!this._editor.hasModel() || !this._editor.getDomNode()) return;
      Pm(this._renameCandidateListView), Pm(this._nPxAvailableAbove !== void 0), Pm(this._nPxAvailableBelow !== void 0);
      const t = uee(this._inputWithButton.domNode),
        n = uee(this._label);
      let i;
      e === 2 ? i = this._nPxAvailableBelow : i = this._nPxAvailableAbove, this._renameCandidateListView.layout({
        height: i - n - t,
        width: $P(this._inputWithButton.domNode)
      });
    }
    acceptInput(e) {
      this._trace("invoking acceptInput"), this._currentAcceptInput?.(e);
    }
    cancelInput(e, t) {
      this._currentCancelInput?.(e);
    }
    focusNextRenameSuggestion() {
      this._renameCandidateListView?.focusNext() || (this._inputWithButton.input.value = this._currentName);
    }
    focusPreviousRenameSuggestion() {
      this._renameCandidateListView?.focusPrevious() || (this._inputWithButton.input.value = this._currentName);
    }
    getInput(e, t, n, i, r) {
      const {
        start: s,
        end: o
      } = this._getSelection(e, t);
      this._renameCts = r;
      const a = new We();
      this._nRenameSuggestionsInvocations = 0, this._hadAutomaticRenameSuggestionsInvocation = !1, i === void 0 ? this._inputWithButton.button.style.display = "none" : (this._inputWithButton.button.style.display = "flex", this._requestRenameCandidatesOnce = i, this._requestRenameCandidates(t, !1), a.add(Yt(this._inputWithButton.button, "click", () => this._requestRenameCandidates(t, !0))), a.add(Yt(this._inputWithButton.button, On.KEY_DOWN, l => {
        const u = new Cu(l);
        (u.equals(ve.Enter) || u.equals(ve.Space)) && (u.stopPropagation(), u.preventDefault(), this._requestRenameCandidates(t, !0));
      }))), this._isEditingRenameCandidate = !1, this._domNode.classList.toggle("preview", n), this._position = new Yn(e.startLineNumber, e.startColumn), this._currentName = t, this._inputWithButton.input.value = t, this._inputWithButton.input.setAttribute("selectionStart", s.toString()), this._inputWithButton.input.setAttribute("selectionEnd", o.toString()), this._inputWithButton.input.size = Math.max((e.endColumn - e.startColumn) * 1.1, 20), this._beforeFirstInputFieldEditSW.reset(), a.add(en(() => {
        this._renameCts = void 0, r.dispose(!0);
      })), a.add(en(() => {
        this._renameCandidateProvidersCts !== void 0 && (this._renameCandidateProvidersCts.dispose(!0), this._renameCandidateProvidersCts = void 0);
      })), a.add(en(() => this._candidates.clear()));
      const c = new $p();
      return c.p.finally(() => {
        a.dispose(), this._hide();
      }), this._currentCancelInput = l => (this._trace("invoking _currentCancelInput"), this._currentAcceptInput = void 0, this._currentCancelInput = void 0, this._renameCandidateListView?.clearCandidates(), c.complete(l), !0), this._currentAcceptInput = l => {
        this._trace("invoking _currentAcceptInput"), Pm(this._renameCandidateListView !== void 0);
        const u = this._renameCandidateListView.nCandidates;
        let h, p;
        const g = this._renameCandidateListView.focusedCandidate;
        if (g !== void 0 ? (this._trace("using new name from renameSuggestion"), h = g, p = {
          k: "renameSuggestion"
        }) : (this._trace("using new name from inputField"), h = this._inputWithButton.input.value, p = this._isEditingRenameCandidate ? {
          k: "userEditedRenameSuggestion"
        } : {
          k: "inputField"
        }), h === t || h.trim().length === 0) {
          this.cancelInput(!0, "_currentAcceptInput (because newName === value || newName.trim().length === 0)");
          return;
        }
        this._currentAcceptInput = void 0, this._currentCancelInput = void 0, this._renameCandidateListView.clearCandidates(), c.complete({
          newName: h,
          wantsPreview: n && l,
          stats: {
            source: p,
            nRenameSuggestions: u,
            timeBeforeFirstInputFieldEdit: this._timeBeforeFirstInputFieldEdit,
            nRenameSuggestionsInvocations: this._nRenameSuggestionsInvocations,
            hadAutomaticRenameSuggestionsInvocation: this._hadAutomaticRenameSuggestionsInvocation
          }
        });
      }, a.add(r.token.onCancellationRequested(() => this.cancelInput(!0, "cts.token.onCancellationRequested"))), TRb || a.add(this._editor.onDidBlurEditorWidget(() => this.cancelInput(!this._domNode?.ownerDocument.hasFocus(), "editor.onDidBlurEditorWidget"))), this._show(), c.p;
    }
    _requestRenameCandidates(e, t) {
      if (this._requestRenameCandidatesOnce !== void 0 && (this._renameCandidateProvidersCts !== void 0 && this._renameCandidateProvidersCts.dispose(!0), Pm(this._renameCts), this._inputWithButton.buttonState !== "stop")) {
        this._renameCandidateProvidersCts = new So();
        const n = t ? Tyn.Invoke : Tyn.Automatic,
          i = this._requestRenameCandidatesOnce(n, this._renameCandidateProvidersCts.token);
        if (i.length === 0) {
          this._inputWithButton.setSparkleButton();
          return;
        }
        t || (this._hadAutomaticRenameSuggestionsInvocation = !0), this._nRenameSuggestionsInvocations += 1, this._inputWithButton.setStopButton(), this._updateRenameCandidates(i, e, this._renameCts.token);
      }
    }
    _getSelection(e, t) {
      Pm(this._editor.hasModel());
      const n = this._editor.getSelection();
      let i = 0,
        r = t.length;
      return !_t.isEmpty(n) && !_t.spansMultipleLines(n) && _t.containsRange(e, n) && (i = Math.max(0, n.startColumn - e.startColumn), r = Math.min(e.endColumn, n.endColumn) - e.startColumn), {
        start: i,
        end: r
      };
    }
    _show() {
      this._trace("invoking _show"), this._editor.revealLineInCenterIfOutsideViewport(this._position.lineNumber, 0), this._visible = !0, this._visibleContextKey.set(!0), this._editor.layoutContentWidget(this), setTimeout(() => {
        this._inputWithButton.input.focus(), this._inputWithButton.input.setSelectionRange(parseInt(this._inputWithButton.input.getAttribute("selectionStart")), parseInt(this._inputWithButton.input.getAttribute("selectionEnd")));
      }, 100);
    }
    async _updateRenameCandidates(e, t, n) {
      const i = (...c) => this._trace("_updateRenameCandidates", ...c);
      i("start");
      const r = await Pk(Promise.allSettled(e), n);
      if (this._inputWithButton.setSparkleButton(), r === void 0) {
        i("returning early - received updateRenameCandidates results - undefined");
        return;
      }
      const s = r.flatMap(c => c.status === "fulfilled" && Pl(c.value) ? c.value : []);
      i(`received updateRenameCandidates results - total (unfiltered) ${s.length} candidates.`);
      const o = eg(s, c => c.newSymbolName);
      i(`distinct candidates - ${o.length} candidates.`);
      const a = o.filter(({
        newSymbolName: c
      }) => c.trim().length > 0 && c !== this._inputWithButton.input.value && c !== t && !this._candidates.has(c));
      if (i(`valid distinct candidates - ${s.length} candidates.`), a.forEach(c => this._candidates.add(c.newSymbolName)), a.length < 1) {
        i("returning early - no valid distinct candidates");
        return;
      }
      i("setting candidates"), this._renameCandidateListView.setCandidates(a), i("asking editor to re-layout"), this._editor.layoutContentWidget(this);
    }
    _hide() {
      this._trace("invoked _hide"), this._visible = !1, this._visibleContextKey.reset(), this._editor.layoutContentWidget(this);
    }
    _getTopForPosition() {
      const e = this._editor.getVisibleRanges();
      let t;
      return e.length > 0 ? t = e[0].startLineNumber : (this._logService.warn("RenameWidget#_getTopForPosition: this should not happen - visibleRanges is empty"), t = Math.max(1, this._position.lineNumber - 5)), this._editor.getTopForLineNumber(this._position.lineNumber) - this._editor.getTopForLineNumber(t);
    }
    _trace(...e) {
      this._logService.trace("RenameWidget", ...e);
    }
  };
Jzo = re([C(2, Gr), C(3, Yr), C(4, Tn), C(5, Gn)], Jzo);