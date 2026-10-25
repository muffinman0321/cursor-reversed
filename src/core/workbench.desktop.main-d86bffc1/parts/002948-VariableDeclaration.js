var ZGe = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.editor = e, this.debugService = t, this.instantiationService = n, this.menuService = i, this.contextKeyService = r, this.contextMenuService = s, this.allowEditorOverflow = !0, this.isUpdatingTree = !1, this.highlightDecorations = this.editor.createDecorationsCollection(), this.showAtPosition = null, this.positionPreference = [1, 2], this.debugHoverComputer = this.instantiationService.createInstance(SCa, this.editor), this.expressionRenderer = this.instantiationService.createInstance(nMt);
  }
  get isShowingComplexValue() {
    return this.complexValueContainer?.hidden === !1;
  }
  create() {
    this.domNode = kin(".debug-hover-widget"), this.complexValueContainer = Ze(this.domNode, kin(".complex-value")), this.complexValueTitle = Ze(this.complexValueContainer, kin(".title")), this.treeContainer = Ze(this.complexValueContainer, kin(".debug-hover-tree")), this.treeContainer.setAttribute("role", "tree");
    const e = Ze(this.complexValueContainer, kin(".tip"));
    e.textContent = k(5702, null, Di ? "Option" : "Alt");
    const t = this.instantiationService.createInstance(Qik);
    this.tree = this.instantiationService.createInstance(qU, "DebugHover", this.treeContainer, new Jik(), [this.instantiationService.createInstance(vFe, this.expressionRenderer), this.instantiationService.createInstance(Ime, this.expressionRenderer)], t, {
      accessibilityProvider: new Zik(),
      mouseSupport: !1,
      horizontalScrolling: !0,
      useShadows: !1,
      keyboardNavigationLabelProvider: {
        getKeyboardNavigationLabel: n => n.name
      },
      overrideStyles: {
        listBackground: wYe
      }
    }), this._register(Ime.rendererOnVisualizationRange(this.debugService.getViewModel(), this.tree)), this.valueContainer = kin(".value"), this.valueContainer.tabIndex = 0, this.valueContainer.setAttribute("role", "tooltip"), this.scrollbar = new JO(this.valueContainer, {
      horizontal: u1.Hidden
    }), this.domNode.appendChild(this.scrollbar.getDomNode()), this._register(this.scrollbar), this.editor.applyFontInfo(this.domNode), this.domNode.style.backgroundColor = Ps(wYe), this.domNode.style.border = `1px solid ${Ps(Dbn)}`, this.domNode.style.color = Ps(zki), this._register(this.tree.onContextMenu(async n => await this.onContextMenu(n))), this._register(this.tree.onDidChangeContentHeight(() => {
      this.isUpdatingTree || this.layoutTreeAndContainer();
    })), this._register(this.tree.onDidChangeContentWidth(() => {
      this.isUpdatingTree || this.layoutTreeAndContainer();
    })), this.registerListeners(), this.editor.addContentWidget(this);
  }
  async onContextMenu(e) {
    const t = e.element;
    if (!(!(t instanceof Yx) || !t.value)) return sxm(this.contextKeyService, this.menuService, this.contextMenuService, Le.DebugHoverContext, e);
  }
  registerListeners() {
    this._register(Xp(this.domNode, "keydown", e => {
      e.equals(ve.Escape) && this.hide();
    })), this._register(this.editor.onDidChangeConfiguration(e => {
      e.hasChanged(52) && this.editor.applyFontInfo(this.domNode);
    })), this._register(this.debugService.getViewModel().onDidEvaluateLazyExpression(async e => {
      e instanceof Yx && this.tree.hasNode(e) && (await this.tree.updateChildren(e, !1, !0), await this.tree.expand(e));
    }));
  }
  isHovered() {
    return !!this.domNode?.matches(":hover");
  }
  isVisible() {
    return !!this._isVisible;
  }
  willBeVisible() {
    return !!this.showCancellationSource;
  }
  getId() {
    return ZGe.ID;
  }
  getDomNode() {
    return this.domNode;
  }
  isInSafeTriangle(e, t) {
    return this._isVisible && !!this.safeTriangle?.contains(e, t);
  }
  async showAt(e, t, n) {
    this.showCancellationSource?.dispose(!0);
    const i = this.showCancellationSource = new So(),
      r = this.debugService.getViewModel().focusedSession;
    if (!r || !this.editor.hasModel()) return this.hide(), 1;
    const s = await this.debugHoverComputer.compute(e, i.token);
    if (i.token.isCancellationRequested) return this.hide(), 2;
    if (!s.range) return this.hide(), 1;
    if (this.isVisible() && !s.rangeChanged) return 0;
    const o = await this.debugHoverComputer.evaluate(r);
    return i.token.isCancellationRequested ? (this.hide(), 2) : !o || o instanceof KR && !o.available ? (this.hide(), 1) : (this.highlightDecorations.set([{
      range: s.range,
      options: ZGe._HOVER_HIGHLIGHT_DECORATION_OPTIONS
    }]), this.doShow(r, s.range.getStartPosition(), o, t, n));
  }
  async doShow(e, t, n, i, r) {
    this.domNode || this.create(), this.showAtPosition = t;
    const s = new We();
    if (this._isVisible = {
      store: s
    }, !n.hasChildren) {
      this.complexValueContainer.hidden = !0, this.valueContainer.hidden = !1, s.add(this.expressionRenderer.renderValue(this.valueContainer, n, {
        showChanged: !1,
        colorize: !0,
        hover: !1,
        session: e
      })), this.valueContainer.title = "", this.editor.layoutContentWidget(this), this.safeTriangle = r && new wrs(r.posx, r.posy, this.domNode), this.scrollbar.scanDomNode(), i && (this.editor.render(), this.valueContainer.focus());
      return;
    }
    this.valueContainer.hidden = !0, this.expressionToRender = n, s.add(this.expressionRenderer.renderValue(this.complexValueTitle, n, {
      hover: !1,
      session: e
    })), this.editor.layoutContentWidget(this), this.safeTriangle = r && new wrs(r.posx, r.posy, this.domNode), this.tree.scrollTop = 0, this.tree.scrollLeft = 0, this.complexValueContainer.hidden = !1, i && (this.editor.render(), this.tree.domFocus());
  }
  layoutTreeAndContainer() {
    this.layoutTree(), this.editor.layoutContentWidget(this);
  }
  layoutTree() {
    let t = 1 / 0;
    if (this.showAtPosition) {
      const s = this.editor.getDomNode()?.offsetTop || 0,
        o = this.treeContainer.offsetTop + s,
        a = this.editor.getTopForLineNumber(this.showAtPosition.lineNumber, !0) - this.editor.getScrollTop();
      o < a && (t = a + s - 22);
    }
    const n = Math.min(Math.max(266, this.editor.getLayoutInfo().height * .55), this.tree.contentHeight + 10, t),
      i = this.tree.contentWidth,
      r = H_(i, 400, 550);
    this.tree.layout(n, r), this.treeContainer.style.height = `${n}px`, this.scrollbar.scanDomNode();
  }
  beforeRender() {
    if (this.expressionToRender) {
      const e = this.expressionToRender;
      this.expressionToRender = void 0, this.isUpdatingTree = !0, this.tree.setInput(e).finally(() => {
        this.isUpdatingTree = !1;
      });
    }
    return null;
  }
  afterRender(e) {
    e && (this.positionPreference = [e]);
  }
  hide() {
    this.showCancellationSource && (this.showCancellationSource.dispose(!0), this.showCancellationSource = void 0), this._isVisible && (SM(this.domNode) && this.editor.focus(), this._isVisible.store.dispose(), this._isVisible = void 0, this.highlightDecorations.clear(), this.editor.layoutContentWidget(this), this.positionPreference = [1, 2]);
  }
  getPosition() {
    return this._isVisible ? {
      position: this.showAtPosition,
      preference: this.positionPreference
    } : null;
  }
};
ZGe.ID = "debug.hoverWidget", ZGe._HOVER_HIGHLIGHT_DECORATION_OPTIONS = Zd.register({
  description: "bdebug-hover-highlight",
  className: "hoverHighlight"
}), ZGe = re([C(1, nu), C(2, wt), C(3, hu), C(4, Tn), C(5, Jo)], ZGe);
var Zik = class {
    getWidgetAriaLabel() {
      return k(5703, null);
    }
    getAriaLabel(e) {
      return k(5704, null, e.name, e.value);
    }
  },
  Qik = class extends BYn {
    hasChildren(e) {
      return e.hasChildren;
    }
    doGetChildren(e) {
      return e.getChildren();
    }
  },
  Jik = class {
    getHeight(e) {
      return 18;
    }
    getTemplateId(e) {
      return e instanceof Bot ? Ime.ID : vFe.ID;
    }
  },
  SCa = class {
    constructor(e, t, n, i) {
      this.editor = e, this.debugService = t, this.languageFeaturesService = n, this.logService = i;
    }
    async compute(e, t) {
      if (!this.debugService.getViewModel().focusedSession || !this.editor.hasModel()) return {
        rangeChanged: !1
      };
      const i = this.editor.getModel(),
        r = await EWp(this.languageFeaturesService, i, e, t);
      if (!r) return {
        rangeChanged: !1
      };
      const {
          range: s,
          matchingExpression: o
        } = r,
        a = !this._current?.range.equalsRange(s);
      return this._current = {
        expression: o,
        range: _t.lift(s)
      }, {
        rangeChanged: a,
        range: this._current.range
      };
    }
    async evaluate(e) {
      if (!this._current) {
        this.logService.error("No expression to evaluate");
        return;
      }
      const t = this.editor.getModel(),
        n = t && e.getSourceForUri(t?.uri);
      if (e.capabilities.supportsEvaluateForHovers) {
        const i = new KR(this._current.expression);
        return await i.evaluate(e, this.debugService.getViewModel().focusedStackFrame, "hover", void 0, n ? {
          line: this._current.range.startLineNumber,
          column: this._current.range.startColumn,
          source: n.raw
        } : void 0), i;
      } else {
        const i = this.debugService.getViewModel().focusedStackFrame;
        if (i) return await Xik(i, id(this._current.expression.split(".").map(r => r.trim())));
      }
    }
  };
SCa = re([C(1, nu), C(2, sl), C(3, Gn)], SCa), I(), ut(), Jt(), mkn(), gn(), us(), Ar(), oc(), nt(), tg(), zo(), hh();
var uXn = ze,
  erk = Nt("debugExceptionWidget.border", "#a31515", k(5876, null)),
  trk = Nt("debugExceptionWidget.background", {
    dark: "#420b0d",
    light: "#f1dfde",
    hcDark: "#420b0d",
    hcLight: "#f1dfde"
  }, k(5877, null)),
  kCa = class extends c9t {
    constructor(e, t, n, i, r) {
      super(e, {
        showFrame: !0,
        showArrow: !0,
        isAccessible: !0,
        frameWidth: 1,
        className: "exception-widget-container"
      }), this.exceptionInfo = t, this.debugSession = n, this.instantiationService = r, this.applyTheme(i.getColorTheme()), this._disposables.add(i.onDidColorThemeChange(this.applyTheme.bind(this))), this.create();
      const s = new sc(() => this._doLayout(void 0, void 0), 50);
      this._disposables.add(this.editor.onDidLayoutChange(() => s.schedule())), this._disposables.add(s);
    }
    applyTheme(e) {
      this.backgroundColor = e.getColor(trk);
      const t = e.getColor(erk);
      this.style({
        arrowColor: t,
        frameColor: t
      });
    }
    _applyStyles() {
      this.container && (this.container.style.backgroundColor = this.backgroundColor ? this.backgroundColor.toString() : ""), super._applyStyles();
    }
    _fillContainer(e) {
      this.setCssClass("exception-widget");
      const t = this.editor.getOption(52);
      e.style.fontSize = `${t.fontSize}px`, e.style.lineHeight = `${t.lineHeight}px`, e.tabIndex = 0;
      const n = uXn(".title"),
        i = uXn(".label");
      Ze(n, i);
      const r = uXn(".actions");
      Ze(n, r), i.textContent = this.exceptionInfo.id ? k(5878, null, this.exceptionInfo.id) : k(5879, null);
      let s = i.textContent;
      if (new pm(r).push(new dr("editor.closeExceptionWidget", k(5880, null), Ft.asClassName(f6e), !0, async () => {
        this.editor.getContribution(OJt)?.closeExceptionWidget();
      }), {
        label: !1,
        icon: !0
      }), Ze(e, n), this.exceptionInfo.description) {
        const a = uXn(".description");
        a.textContent = this.exceptionInfo.description, s += ", " + this.exceptionInfo.description, Ze(e, a);
      }
      if (this.exceptionInfo.details && this.exceptionInfo.details.stackTrace) {
        const a = uXn(".stack-trace"),
          l = this.instantiationService.createInstance(pEr).linkify(this.exceptionInfo.details.stackTrace, !0, this.debugSession ? this.debugSession.root : void 0, void 0, {
            type: 0,
            store: this._disposables
          });
        a.appendChild(l), Ze(e, a), s += ", " + this.exceptionInfo.details.stackTrace;
      }
      e.setAttribute("aria-label", s);
    }
    _doLayout(e, t) {
      this.container.style.height = "initial";
      const n = this.editor.getOption(68),
        i = Math.round(n / 3),
        r = Math.ceil((this.container.offsetHeight + i) / n);
      this._relayout(r);
    }
    focus() {
      this.container?.focus();
    }
    hasFocus() {
      return this.container ? SM(this.container) : !1;
    }
  };
kCa = re([C(3, Gr), C(4, wt)], kCa), Ul(), kg();
var nrk = 100,
  irk = 150,
  rrk = 500,
  mxm = 200,
  SAC = Nt("editor.inlineValuesForeground", {
    dark: "#ffffff80",
    light: "#00000080",
    hcDark: "#ffffff80",
    hcLight: "#00000080"
  }, k(5700, null)),
  kAC = Nt("editor.inlineValuesBackground", "#ffc80033", k(5701, null)),
  srk = class {
    constructor(e, t) {
      this.column = e, this.text = t;
    }
  };
function ork(e) {
  if (e.includes(",") && e.includes("=")) {
    const i = (r => {
      const s = [];
      let o = 0,
        a = 0;
      for (let u = 0; u < r.length; u++) if (r[u] === "=") {
        if (o === 0) {
          o++;
          continue;
        }
        const h = r.lastIndexOf(",", u);
        h !== -1 && h >= a && (s.push(h), a = h + 1), o++;
      }
      const c = [];
      let l = 0;
      for (const u of s) c.push(r.substring(l, u).trim()), l = u + 1;
      return l < r.length && c.push(r.substring(l).trim()), c;
    })(e).map(r => {
      const s = r.indexOf("=");
      if (s !== -1) {
        const o = " ".repeat(s + 2),
          [a, ...c] = r.split(/\r?\n/);
        return [a, ...c.map(l => o + l)].join(`
`);
      }
      return r;
    });
    return new Lc().appendCodeblock("", i.join(`,
`));
  }
  return new Lc().appendCodeblock("", e);
}
function win(e, t, n, i = Sy.MAX_SAFE_SMALL_INTEGER, r = irk) {
  const s = t;
  return t.length > r && (t = t.substring(0, r) + "..."), [{
    range: {
      startLineNumber: e,
      endLineNumber: e,
      startColumn: i,
      endColumn: i
    },
    options: {
      description: `${n}-inline-value-decoration-spacer`,
      after: {
        content: qKe,
        cursorStops: jW.None
      },
      showIfCollapsed: !0
    }
  }, {
    range: {
      startLineNumber: e,
      endLineNumber: e,
      startColumn: i,
      endColumn: i
    },
    options: {
      description: `${n}-inline-value-decoration`,
      after: {
        content: ark(t),
        inlineClassName: `${n}-inline-value`,
        inlineClassNameAffectsLetterSpacing: !0,
        cursorStops: jW.None
      },
      showIfCollapsed: !0,
      hoverMessage: ork(s)
    }
  }];
}
function ark(e) {
  return e.replace(/[ \t\n]/g, qKe);
}
function crk(e, t, n, i) {
  const r = new Map();
  for (const o of e) if (r.set(o.name, o.value), r.size >= nrk) break;
  const s = new Map();
  return r.forEach((o, a) => {
    const c = i.get(a);
    if (c) for (const l of c) t.some(u => l >= u.startLineNumber && l <= u.endLineNumber) && (s.has(l) || s.set(l, []), s.get(l).indexOf(a) === -1 && s.get(l).push(a));
  }), [...s].map(([o, a]) => ({
    line: o,
    variables: a.sort((c, l) => {
      const u = n.getLineContent(o);
      return u.indexOf(c) - u.indexOf(l);
    }).map(c => ({
      name: c,
      value: r.get(c)
    }))
  }));
}
function lrk(e, t, n) {
  if (e.getLineLength(t) > rrk) return;
  const r = e.getLineContent(t);
  e.tokenization.forceTokenization(t);
  const s = e.tokenization.getLineTokens(t);
  for (let o = 0, a = s.getCount(); o < a; o++) if (s.getStandardTokenType(o) === 0) {
    N3t.lastIndex = 0;
    const l = s.getStartOffset(o),
      u = s.getEndOffset(o),
      h = r.substring(l, u),
      p = N3t.exec(h);
    if (p) {
      const g = p[0];
      n.has(g) || n.set(g, []), n.get(g).push(t);
    }
  }
}
var Cin = class {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    this.editor = e, this.debugService = t, this.instantiationService = n, this.commandService = i, this.configurationService = r, this.hostService = s, this.uriIdentityService = o, this.languageFeaturesService = c, this.toDispose = new We(), this.mouseDown = !1, this.gutterIsHovered = !1, this.altListener = new on(), this.altPressed = !1, this.displayedStore = new We(), this.defaultHoverLockout = new on(), this.oldDecorations = this.editor.createDecorationsCollection(), this.debounceInfo = l.for(c.inlineValuesProvider, "InlineValues", {
      min: mxm
    }), this.hoverWidget = this.instantiationService.createInstance(ZGe, this.editor), this.toDispose.add(this.defaultHoverLockout), this.toDispose.add(this.altListener), this.toDispose.add(this.displayedStore), this.registerListeners(), this.exceptionWidgetVisible = _Wp.bindTo(a), this.toggleExceptionWidget();
  }
  registerListeners() {
    this.toDispose.add(this.debugService.getViewModel().onDidFocusStackFrame(e => this.onFocusStackFrame(e.stackFrame))), this.toDispose.add(this.editor.onMouseDown(e => this.onEditorMouseDown(e))), this.toDispose.add(this.editor.onMouseUp(() => this.mouseDown = !1)), this.toDispose.add(this.editor.onMouseMove(e => this.onEditorMouseMove(e))), this.toDispose.add(this.editor.onMouseLeave(e => {
      const t = this.hoverWidget.getDomNode();
      if (!t) return;
      const n = t.getBoundingClientRect();
      (e.event.posx < n.left || e.event.posx > n.right || e.event.posy < n.top || e.event.posy > n.bottom) && this.hideHoverWidget();
    })), this.toDispose.add(this.editor.onKeyDown(e => this.onKeyDown(e))), this.toDispose.add(this.editor.onDidChangeModelContent(() => {
      this._wordToLineNumbersMap = void 0, this.updateInlineValuesScheduler.schedule();
    })), this.toDispose.add(this.debugService.getViewModel().onWillUpdateViews(() => this.updateInlineValuesScheduler.schedule())), this.toDispose.add(this.debugService.getViewModel().onDidEvaluateLazyExpression(() => this.updateInlineValuesScheduler.schedule())), this.toDispose.add(this.editor.onDidChangeModel(async () => {
      this.addDocumentListeners(), this.toggleExceptionWidget(), this.hideHoverWidget(), this._wordToLineNumbersMap = void 0;
      const e = this.debugService.getViewModel().focusedStackFrame;
      await this.updateInlineValueDecorations(e);
    })), this.toDispose.add(this.editor.onDidScrollChange(() => {
      this.hideHoverWidget();
      const e = this.editor.getModel();
      e && this.languageFeaturesService.inlineValuesProvider.has(e) && this.updateInlineValuesScheduler.schedule();
    })), this.toDispose.add(this.configurationService.onDidChangeConfiguration(e => {
      e.affectsConfiguration("editor.hover") && this.updateHoverConfiguration();
    })), this.toDispose.add(this.debugService.onDidChangeState(e => {
      e !== 2 && this.toggleExceptionWidget();
    })), this.updateHoverConfiguration();
  }
  updateHoverConfiguration() {
    const e = this.editor.getModel();
    e && (this.editorHoverOptions = this.configurationService.getValue("editor.hover", {
      resource: e.uri,
      overrideIdentifier: e.getLanguageId()
    }));
  }
  addDocumentListeners() {
    const e = this.debugService.getViewModel().focusedStackFrame,
      t = this.editor.getModel();
    t && this.applyDocumentListeners(t, e);
  }
  applyDocumentListeners(e, t) {
    if (!t || !this.uriIdentityService.extUri.isEqual(e.uri, t.source.uri)) {
      this.altListener.clear();
      return;
    }
    const n = this.editor.getContainerDomNode().ownerDocument;
    this.altListener.value = Yt(n, "keydown", i => {
      if (new Cu(i).keyCode === ve.Alt) {
        this.altPressed = !0;
        const s = this.hoverWidget.isVisible();
        this.hoverWidget.hide(), this.defaultHoverLockout.clear(), s && this.hoverPosition && this.showEditorHover(this.hoverPosition.position, !1);
        const o = new _p(n, "keyup"),
          a = It.any(this.hostService.onDidChangeFocus, o.event)(c => {
            let l;
            CV(c) && (l = new Cu(c)), (!l || l.keyCode === ve.Alt) && (this.altPressed = !1, this.preventDefaultEditorHover(), a.dispose(), o.dispose());
          });
      }
    });
  }
  async showHover(e, t, n) {
    this.preventDefaultEditorHover();
    const i = this.debugService.getViewModel().focusedStackFrame,
      r = this.editor.getModel();
    i && r && this.uriIdentityService.extUri.isEqual(i.source.uri, r.uri) ? (await this.hoverWidget.showAt(e, t, n)) === 1 && this.showEditorHover(e, t) : this.showEditorHover(e, t);
  }
  preventDefaultEditorHover() {
    if (this.defaultHoverLockout.value || this.editorHoverOptions?.enabled === !1) return;
    this.editor.getContribution(FI.ID)?.hideContentHover(), this.editor.updateOptions({
      hover: {
        enabled: !1
      }
    }), this.defaultHoverLockout.value = {
      dispose: () => {
        this.editor.updateOptions({
          hover: {
            enabled: this.editorHoverOptions?.enabled ?? !0
          }
        });
      }
    };
  }
  showEditorHover(e, t) {
    const n = this.editor.getContribution(FI.ID),
      i = new _t(e.lineNumber, e.column, e.lineNumber, e.column);
    this.defaultHoverLockout.clear(), n?.showContentHover(i, 1, 0, t);
  }
  async onFocusStackFrame(e) {
    const t = this.editor.getModel();
    t && (this.applyDocumentListeners(t, e), e && this.uriIdentityService.extUri.isEqual(e.source.uri, t.uri) ? await this.toggleExceptionWidget() : this.hideHoverWidget()), await this.updateInlineValueDecorations(e);
  }
  get hoverDelay() {
    const e = this.editorHoverOptions?.delay || 0,
      t = H_(2 - (e - 300) / 600, 1, 2);
    return e * t;
  }
  get showHoverScheduler() {
    const e = new sc(() => {
      this.hoverPosition && !this.altPressed && this.showHover(this.hoverPosition.position, !1, this.hoverPosition.event);
    }, this.hoverDelay);
    return this.toDispose.add(e), e;
  }
  hideHoverWidget() {
    this.hoverWidget.willBeVisible() && this.hoverWidget.hide(), this.showHoverScheduler.cancel(), this.defaultHoverLockout.clear();
  }
  onEditorMouseDown(e) {
    this.mouseDown = !0, !(e.target.type === 9 && e.target.detail === ZGe.ID) && this.hideHoverWidget();
  }
  onEditorMouseMove(e) {
    if (this.debugService.state !== 2) return;
    const t = e.target,
      n = Di ? "metaKey" : "ctrlKey";
    this.altPressed || (t.type === 2 ? (this.defaultHoverLockout.clear(), this.gutterIsHovered = !0) : this.gutterIsHovered && (this.gutterIsHovered = !1, this.updateHoverConfiguration())), !((t.type === 9 && t.detail === ZGe.ID || this.hoverWidget.isInSafeTriangle(e.event.posx, e.event.posy)) && ((this.editorHoverOptions?.sticky ?? !0) || this.hoverWidget.isShowingComplexValue || e.event[n])) && (t.type === 6 ? t.position && !Yn.equals(t.position, this.hoverPosition?.position || null) && !this.hoverWidget.isInSafeTriangle(e.event.posx, e.event.posy) && (this.hoverPosition = {
      position: t.position,
      event: e.event
    }, this.preventDefaultEditorHover(), this.showHoverScheduler.schedule(this.hoverDelay)) : this.mouseDown || this.hideHoverWidget());
  }
  onKeyDown(e) {
    const t = Di ? ve.Meta : ve.Ctrl;
    e.keyCode !== t && e.keyCode !== ve.Alt && this.hideHoverWidget();
  }
  async toggleExceptionWidget() {
    const e = this.editor.getModel(),
      t = this.debugService.getViewModel().focusedStackFrame,
      n = t ? t.thread.getCallStack() : null;
    if (!e || !t || !n || n.length === 0) {
      this.closeExceptionWidget();
      return;
    }
    const i = n.find(s => !!(s && s.source && s.source.available && s.source.presentationHint !== "deemphasize"));
    if (!i || i !== t) {
      this.closeExceptionWidget();
      return;
    }
    const r = this.uriIdentityService.extUri.isEqual(i.source.uri, e.uri);
    if (this.exceptionWidget && !r) this.closeExceptionWidget();else if (r) {
      const s = await t.thread.exceptionInfo;
      s && this.showExceptionWidget(s, this.debugService.getViewModel().focusedSession, i.range.startLineNumber, i.range.startColumn);
    }
  }
  showExceptionWidget(e, t, n, i) {
    this.exceptionWidget && this.exceptionWidget.dispose(), this.exceptionWidget = this.instantiationService.createInstance(kCa, this.editor, e, t), this.exceptionWidget.show({
      lineNumber: n,
      column: i
    }, 0), this.exceptionWidget.focus(), this.editor.revealRangeInCenter({
      startLineNumber: n,
      startColumn: i,
      endLineNumber: n,
      endColumn: i
    }), this.exceptionWidgetVisible.set(!0);
  }
  closeExceptionWidget() {
    if (this.exceptionWidget) {
      const e = this.exceptionWidget.hasFocus();
      this.exceptionWidget.dispose(), this.exceptionWidget = void 0, this.exceptionWidgetVisible.set(!1), e && this.editor.focus();
    }
  }
  async addLaunchConfiguration() {
    const e = this.editor.getModel();
    if (!e) return;
    let t, n;
    const i = () => {
      let s = 0;
      Nnt(e.getValue(), {
        onObjectProperty: o => {
          n = o;
        },
        onArrayBegin: o => {
          n === "configurations" && s === 0 && (t = e.getPositionAt(o + 1)), s++;
        },
        onArrayEnd: () => {
          s--;
        }
      });
    };
    if (i(), !t) {
      const {
          tabSize: s,
          insertSpaces: o
        } = e.getOptions(),
        a = e.getEOL(),
        c = du(e.uri.fsPath) === "launch.json" ? Yq(e.getValue(), ["configurations"], [], {
          tabSize: s,
          insertSpaces: o,
          eol: a
        })[0] : Yq(e.getValue(), ["launch"], {
          configurations: []
        }, {
          tabSize: s,
          insertSpaces: o,
          eol: a
        })[0],
        l = e.getPositionAt(c.offset),
        u = l.lineNumber,
        h = new _t(u, l.column, u, e.getLineMaxColumn(u));
      e.pushEditOperations(null, [Iv.replace(h, c.content)], () => null), i();
    }
    if (!t) return;
    this.editor.focus(), await (s => (e.getLineLastNonWhitespaceColumn(s.lineNumber) > s.column && (this.editor.setPosition(s), SMe.LineBreakInsert.runEditorCommand(null, this.editor, null)), this.editor.setPosition(s), this.commandService.executeCommand("editor.action.insertLineAfter")))(t), await this.commandService.executeCommand("editor.action.triggerSuggest");
  }
  get removeInlineValuesScheduler() {
    return new sc(() => {
      this.displayedStore.clear(), this.oldDecorations.clear();
    }, 100);
  }
  get updateInlineValuesScheduler() {
    const e = this.editor.getModel();
    return new sc(async () => await this.updateInlineValueDecorations(this.debugService.getViewModel().focusedStackFrame), e ? this.debounceInfo.get(e) : mxm);
  }
  async updateInlineValueDecorations(e) {
    const t = "{0} = {1}",
      i = this.editor.getModel(),
      r = this.configurationService.getValue("debug").inlineValues;
    if (!(r === !0 || r === "on" || r === "auto" && i && this.languageFeaturesService.inlineValuesProvider.has(i)) || !i || !e || i.uri.toString() !== e.source.uri.toString()) {
      this.removeInlineValuesScheduler.isScheduled() || this.removeInlineValuesScheduler.schedule();
      return;
    }
    this.removeInlineValuesScheduler.cancel(), this.displayedStore.clear();
    const o = this.editor.getVisibleRangesPlusViewportAboveBelow();
    let a;
    const c = new So();
    if (this.displayedStore.add(en(() => c.dispose(!0))), this.languageFeaturesService.inlineValuesProvider.has(i)) {
      const u = async (b, y) => {
          const w = await e.getMostSpecificScopes(e.range),
            E = y ? b : b.toLowerCase();
          for (const x of w) {
            const M = (await x.getChildren()).find(D => y ? D.name === E : D.name.toLowerCase() === E);
            if (M) return M.value;
          }
        },
        h = {
          frameId: e.frameId,
          stoppedLocation: new _t(e.range.startLineNumber, e.range.startColumn + 1, e.range.endLineNumber, e.range.endColumn + 1)
        },
        p = this.languageFeaturesService.inlineValuesProvider.ordered(i).reverse();
      a = [];
      const g = new Map(),
        f = p.flatMap(b => o.map(y => Promise.resolve(b.provideInlineValues(i, y, h, c.token)).then(async w => {
          if (w) for (const E of w) {
            let x;
            switch (E.type) {
              case "text":
                x = E.text;
                break;
              case "variable":
                {
                  let A = E.variableName;
                  A || (A = i.getLineContent(E.range.startLineNumber).substring(E.range.startColumn - 1, E.range.endColumn - 1));
                  const M = await u(A, E.caseSensitiveLookup);
                  M && (x = GO(t, A, M));
                  break;
                }
              case "expression":
                {
                  let A = E.expression;
                  if (A || (A = i.getLineContent(E.range.startLineNumber).substring(E.range.startColumn - 1, E.range.endColumn - 1)), A) {
                    const M = new KR(A);
                    await M.evaluate(e.thread.session, e, "watch", !0), M.available && (x = GO(t, A, M.value));
                  }
                  break;
                }
            }
            if (x) {
              const A = E.range.startLineNumber;
              let M = g.get(A);
              M || (M = [], g.set(A, M)), M.some(D => D.text === x) || M.push(new srk(E.range.startColumn, x));
            }
          }
        }, w => {
          s1(w);
        }))),
        v = Date.now();
      await Promise.all(f), this.updateInlineValuesScheduler.delay = this.debounceInfo.update(i, Date.now() - v), g.forEach((b, y) => {
        if (b.length > 0) {
          b = b.sort((M, D) => M.column - D.column);
          const w = b.map(M => M.text).join(", "),
            E = this.editor.getLayoutInfo().width,
            x = this.editor.getOption(52),
            A = Math.floor((E - 50) / x.typicalHalfwidthCharacterWidth);
          a.push(...win(y, w, "debug", void 0, A));
        }
      });
    } else {
      const u = await e.getMostSpecificScopes(e.range),
        h = await Promise.all(u.map(async g => ({
          scope: g,
          variables: await g.getChildren()
        }))),
        p = new Map();
      for (const {
        scope: g,
        variables: f
      } of h) {
        let v = new _t(0, 0, e.range.startLineNumber, e.range.startColumn);
        g.range && (v = v.setStartPosition(g.range.startLineNumber, g.range.startColumn));
        const b = o.map(w => w.intersectRanges(v)).filter(Pl);
        this._wordToLineNumbersMap ??= new urk(i);
        for (const w of b) this._wordToLineNumbersMap.ensureRangePopulated(w);
        const y = crk(f, b, i, this._wordToLineNumbersMap.value);
        for (const {
          line: w,
          variables: E
        } of y) {
          let x = p.get(w);
          x || (x = new Map(), p.set(w, x));
          for (const {
            name: A,
            value: M
          } of E) x.has(A) || x.set(A, M);
        }
      }
      a = [...p.entries()].flatMap(([g, f]) => {
        const v = [...f].map(([E, x]) => `${E} = ${x}`).join(", "),
          b = this.editor.getLayoutInfo().width,
          y = this.editor.getOption(52),
          w = Math.floor((b - 50) / y.typicalHalfwidthCharacterWidth);
        return win(g, v, "debug", void 0, w);
      });
    }
    if (c.token.isCancellationRequested) return;
    let l;
    if (this.editor.getOption(137) !== "off") {
      const u = this.editor.getPosition();
      u && this.editor.getVisibleRanges().some(h => h.containsPosition(u)) && (l = {
        position: u,
        top: this.editor.getTopForPosition(u.lineNumber, u.column)
      });
    }
    if (this.oldDecorations.set(a), l) {
      const u = this.editor.getTopForPosition(l.position.lineNumber, l.position.column);
      this.editor.setScrollTop(this.editor.getScrollTop() - (l.top - u), 1);
    }
  }
  dispose() {
    this.hoverWidget && this.hoverWidget.dispose(), this.configurationWidget && this.configurationWidget.dispose(), this.toDispose.dispose();
  }
};
re([Po], Cin.prototype, "showHoverScheduler", null), re([Po], Cin.prototype, "removeInlineValuesScheduler", null), re([Po], Cin.prototype, "updateInlineValuesScheduler", null), Cin = re([C(1, nu), C(2, wt), C(3, Wn), C(4, qt), C(5, ec), C(6, xa), C(7, Tn), C(8, sl), C(9, Cee)], Cin);
var urk = class {
  constructor(e) {
    this.model = e, this.value = new Map(), this.intervals = new Uint8Array(Math.ceil(e.getLineCount() / 8));
  }
  ensureRangePopulated(e) {
    for (let t = e.startLineNumber; t <= e.endLineNumber; t++) {
      const n = t >> 3,
        i = 1 << (t & 7);
      this.intervals[n] & i || (lrk(this.model, t, this.value), this.intervals[n] |= i);
    }
  }
};
xi.registerCommand("_executeInlineValueProvider", async (e, t, n, i) => {
  if (Pm(Ae.isUri(t)), Pm(_t.isIRange(n)), !i || typeof i.frameId != "number" || !_t.isIRange(i.stoppedLocation)) throw C_("context");
  const r = e.get(yc).getModel(t);
  if (!r) throw C_("uri");
  const s = _t.lift(n),
    {
      inlineValuesProvider: o
    } = e.get(sl),
    a = o.ordered(r);
  return (await Promise.all(a.map(l => l.provideInlineValues(r, s, i, ur.None)))).flat().filter(Pl);
}), dd();