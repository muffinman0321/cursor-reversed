var g4 = class {
    constructor(e) {
      this.delegate = e;
    }
    getHeight(e) {
      return this.delegate.getHeight(e.element);
    }
    getTemplateId(e) {
      return this.delegate.getTemplateId(e.element);
    }
    hasDynamicHeight(e) {
      return !!this.delegate.hasDynamicHeight && this.delegate.hasDynamicHeight(e.element);
    }
    setDynamicHeight(e, t) {
      this.delegate.setDynamicHeight?.(e.element, t);
    }
  },
  m4 = class wr {
    static lift(t) {
      return t instanceof wr ? t : new wr(t);
    }
    static empty(t = 0) {
      return new wr({
        focus: [],
        selection: [],
        expanded: Object.create(null),
        scrollTop: t
      });
    }
    constructor(t) {
      if (this.focus = new Set(t.focus), this.selection = new Set(t.selection), t.expanded instanceof Array) {
        this.expanded = Object.create(null);
        for (const i of t.expanded) this.expanded[i] = 1;
      } else this.expanded = t.expanded;
      this.expanded = t.expanded, this.scrollTop = t.scrollTop;
    }
    toJSON() {
      return {
        focus: Array.from(this.focus),
        selection: Array.from(this.selection),
        expanded: this.expanded,
        scrollTop: this.scrollTop
      };
    }
  },
  v4 = class {
    constructor(e, t = []) {
      this._elements = t, this.disposables = new q(), this.onDidChange = x.forEach(e, i => this._elements = i, this.disposables);
    }
    get elements() {
      return this._elements;
    }
    dispose() {
      this.disposables.dispose();
    }
  },
  su = class el {
    constructor(t, i, s, n, r, o = {}) {
      this.renderer = t, this.model = i, this.activeNodes = n, this.renderedIndentGuides = r, this.renderedElements = new Map(), this.renderedNodes = new Map(), this.indent = el.DefaultIndent, this.hideTwistiesOfChildlessElements = !1, this.shouldRenderIndentGuides = !1, this.activeIndentNodes = new Set(), this.disposables = new q(), this.indentGuidesDisposable = this.disposables.add(new De()), this.templateId = t.templateId, this.updateOptions(o), x.map(s, a => a.node)(this.onDidChangeNodeTwistieState, this, this.disposables), t.onDidChangeTwistieState?.(this.onDidChangeTwistieState, this, this.disposables);
    }
    updateOptions(t = {}) {
      if (typeof t.indent < "u") {
        const i = Un(t.indent, 0, 40);
        if (i !== this.indent) {
          this.indent = i;
          for (const [s, n] of this.renderedNodes) this.renderTreeElement(s, n);
        }
      }
      if (typeof t.renderIndentGuides < "u") {
        const i = t.renderIndentGuides !== "none";
        if (i !== this.shouldRenderIndentGuides) {
          this.shouldRenderIndentGuides = i;
          for (const [s, n] of this.renderedNodes) this._renderIndentGuides(s, n);
          if (this.indentGuidesDisposable.clear(), i) {
            const s = new q();
            this.activeNodes.onDidChange(this._onDidChangeActiveNodes, this, s), this.indentGuidesDisposable.value = s, this._onDidChangeActiveNodes(this.activeNodes.elements);
          }
        }
      }
      typeof t.hideTwistiesOfChildlessElements < "u" && (this.hideTwistiesOfChildlessElements = t.hideTwistiesOfChildlessElements);
    }
    renderTemplate(t) {
      const i = Z(t, ie(".monaco-tl-row")),
        s = Z(i, ie(".monaco-tl-indent")),
        n = Z(i, ie(".monaco-tl-twistie")),
        r = Z(i, ie(".monaco-tl-contents")),
        o = this.renderer.renderTemplate(r);
      return {
        container: t,
        indent: s,
        twistie: n,
        indentGuidesDisposable: ee.None,
        templateData: o
      };
    }
    renderElement(t, i, s, n) {
      this.renderedNodes.set(t, s), this.renderedElements.set(t.element, t), this.renderTreeElement(t, s), this.renderer.renderElement(t, i, s.templateData, n);
    }
    disposeElement(t, i, s, n) {
      s.indentGuidesDisposable.dispose(), this.renderer.disposeElement?.(t, i, s.templateData, n), typeof n == "number" && (this.renderedNodes.delete(t), this.renderedElements.delete(t.element));
    }
    disposeTemplate(t) {
      this.renderer.disposeTemplate(t.templateData);
    }
    onDidChangeTwistieState(t) {
      const i = this.renderedElements.get(t);
      i && this.onDidChangeNodeTwistieState(i);
    }
    onDidChangeNodeTwistieState(t) {
      const i = this.renderedNodes.get(t);
      i && (this._onDidChangeActiveNodes(this.activeNodes.elements), this.renderTreeElement(t, i));
    }
    renderTreeElement(t, i) {
      const s = el.DefaultIndent + (t.depth - 1) * this.indent;
      i.twistie.style.paddingLeft = `${s}px`, i.indent.style.width = `${s + this.indent - 16}px`, t.collapsible ? i.container.setAttribute("aria-expanded", String(!t.collapsed)) : i.container.removeAttribute("aria-expanded"), i.twistie.classList.remove(...we.asClassNameArray(be.treeItemExpanded));
      let n = !1;
      this.renderer.renderTwistie && (n = this.renderer.renderTwistie(t.element, i.twistie)), t.collapsible && (!this.hideTwistiesOfChildlessElements || t.visibleChildrenCount > 0) ? (n || i.twistie.classList.add(...we.asClassNameArray(be.treeItemExpanded)), i.twistie.classList.add("collapsible"), i.twistie.classList.toggle("collapsed", t.collapsed)) : i.twistie.classList.remove("collapsible", "collapsed"), this._renderIndentGuides(t, i);
    }
    _renderIndentGuides(t, i) {
      if (pi(i.indent), i.indentGuidesDisposable.dispose(), !this.shouldRenderIndentGuides) return;
      const s = new q();
      for (;;) {
        const n = this.model.getNodeLocation(t),
          r = this.model.getParentNodeLocation(n);
        if (!r) break;
        const o = this.model.getNode(r),
          a = ie(".indent-guide", {
            style: `width: ${this.indent}px`
          });
        this.activeIndentNodes.has(o) && a.classList.add("active"), i.indent.childElementCount === 0 ? i.indent.appendChild(a) : i.indent.insertBefore(a, i.indent.firstElementChild), this.renderedIndentGuides.add(o, a), s.add(re(() => this.renderedIndentGuides.delete(o, a))), t = o;
      }
      i.indentGuidesDisposable = s;
    }
    _onDidChangeActiveNodes(t) {
      if (!this.shouldRenderIndentGuides) return;
      const i = new Set();
      t.forEach(s => {
        const n = this.model.getNodeLocation(s);
        try {
          const r = this.model.getParentNodeLocation(n);
          s.collapsible && s.children.length > 0 && !s.collapsed ? i.add(s) : r && i.add(this.model.getNode(r));
        } catch {}
      }), this.activeIndentNodes.forEach(s => {
        i.has(s) || this.renderedIndentGuides.forEach(s, n => n.classList.remove("active"));
      }), i.forEach(s => {
        this.activeIndentNodes.has(s) || this.renderedIndentGuides.forEach(s, n => n.classList.add("active"));
      }), this.activeIndentNodes = i;
    }
    dispose() {
      this.renderedNodes.clear(), this.renderedElements.clear(), nt(this.disposables);
    }
  };
su.DefaultIndent = 8;
var b4 = su;
function y4(e, t) {
  const i = t.toLowerCase().indexOf(e);
  let s;
  if (i > -1) {
    s = [Number.MAX_SAFE_INTEGER, 0];
    for (let n = e.length; n > 0; n--) s.push(i + n - 1);
  }
  return s;
}
var w4 = class {
    constructor(e, t, i) {
      this._keyboardNavigationLabelProvider = e, this._filter = t, this._defaultFindVisibility = i, this._totalCount = 0, this._matchCount = 0, this._findMatchType = 0, this._findMode = 0, this._pattern = "", this._lowercasePattern = "", this.disposables = new q();
    }
    get totalCount() {
      return this._totalCount;
    }
    get matchCount() {
      return this._matchCount;
    }
    set findMatchType(e) {
      this._findMatchType = e;
    }
    get findMatchType() {
      return this._findMatchType;
    }
    set findMode(e) {
      this._findMode = e;
    }
    get findMode() {
      return this._findMode;
    }
    set pattern(e) {
      this._pattern = e, this._lowercasePattern = e.toLowerCase();
    }
    filter(e, t) {
      let i = 1;
      if (this._filter) {
        const r = this._filter.filter(e, t);
        if (typeof r == "boolean" ? i = r ? 1 : 0 : iu(r) ? i = Sa(r.visibility) : i = r, i === 0) return !1;
      }
      if (this._totalCount++, !this._pattern) return this._matchCount++, {
        data: mi.Default,
        visibility: i
      };
      const s = this._keyboardNavigationLabelProvider.getKeyboardNavigationLabel(e),
        n = Array.isArray(s) ? s : [s];
      for (const r of n) {
        const o = r && r.toString();
        if (typeof o > "u") return {
          data: mi.Default,
          visibility: i
        };
        let a;
        if (this._findMatchType === 1 ? a = y4(this._lowercasePattern, o.toLowerCase()) : a = sd(this._pattern, this._lowercasePattern, 0, o, o.toLowerCase(), 0, {
          firstMatchCanBeWeak: !0,
          boostFullMatch: !0
        }), a) return this._matchCount++, n.length === 1 ? {
          data: a,
          visibility: i
        } : {
          data: {
            label: o,
            score: a
          },
          visibility: i
        };
      }
      return this._findMode === 1 ? typeof this._defaultFindVisibility == "number" ? this._defaultFindVisibility : this._defaultFindVisibility ? this._defaultFindVisibility(e) : 2 : {
        data: mi.Default,
        visibility: i
      };
    }
    reset() {
      this._totalCount = 0, this._matchCount = 0;
    }
    dispose() {
      nt(this.disposables);
    }
  },
  _4 = class extends js {
    constructor(e, t, i) {
      super({
        icon: e.icon,
        title: e.title,
        isChecked: e.isChecked,
        inputActiveOptionBorder: t.inputActiveOptionBorder,
        inputActiveOptionForeground: t.inputActiveOptionForeground,
        inputActiveOptionBackground: t.inputActiveOptionBackground,
        hoverDelegate: i
      }), this.id = e.id;
    }
  },
  S4 = class {
    constructor(e) {
      this.stateMap = new Map(e.map(t => [t.id, {
        ...t
      }]));
    }
    states() {
      return Array.from(this.stateMap.values());
    }
    get(e) {
      const t = this.stateMap.get(e);
      if (t === void 0) throw new Error(`No state found for toggle id ${e}`);
      return t.isChecked;
    }
    set(e, t) {
      const i = this.stateMap.get(e);
      if (i === void 0) throw new Error(`No state found for toggle id ${e}`);
      return i.isChecked === t ? !1 : (i.isChecked = t, !0);
    }
  },
  C4 = {
    inputBoxStyles: o4,
    toggleStyles: Jd,
    listFilterWidgetBackground: void 0,
    listFilterWidgetNoMatchesOutline: void 0,
    listFilterWidgetOutline: void 0,
    listFilterWidgetShadow: void 0
  },
  D4 = class extends ee {
    constructor(e, t, i, s, n = [], r) {
      super(), this.tree = t, this.elements = Bo(".monaco-tree-type-filter", [Bo(".monaco-tree-type-filter-input@findInput"), Bo(".monaco-tree-type-filter-actionbar@actionbar")]), this.toggles = [], this._onDidDisable = this._register(new L()), this.onDidDisable = this._onDidDisable.event, e.appendChild(this.elements.root), this._register(re(() => this.elements.root.remove()));
      const o = r?.styles ?? C4;
      o.listFilterWidgetBackground && (this.elements.root.style.backgroundColor = o.listFilterWidgetBackground), o.listFilterWidgetShadow && (this.elements.root.style.boxShadow = `0 0 8px 2px ${o.listFilterWidgetShadow}`);
      const a = this._register($o());
      this.toggles = n.map(f => this._register(new _4(f, o.toggleStyles, a))), this.onDidToggleChange = x.any(...this.toggles.map(f => x.map(f.onChange, () => ({
        id: f.id,
        isChecked: f.checked
      }))));
      const c = r?.history || [];
      this.findInput = this._register(new eu(this.elements.findInput, i, {
        label: W(31, null),
        placeholder: s,
        additionalToggles: this.toggles,
        showCommonFindToggles: !1,
        inputBoxStyles: o.inputBoxStyles,
        toggleStyles: o.toggleStyles,
        history: new Set(c)
      })), this.actionbar = this._register(new Qd(this.elements.actionbar));
      const h = this._register(new ce(this.findInput.inputBox.inputElement, "keydown")),
        d = x.chain(h.event, f => f.map(p => new Oe(p)));
      this._register(d(f => {
        if (f.equals(3)) {
          f.preventDefault(), f.stopPropagation(), this.findInput.inputBox.addToHistory(), this.tree.domFocus();
          return;
        }
        if (f.equals(18)) {
          f.preventDefault(), f.stopPropagation(), this.findInput.inputBox.isAtLastInHistory() || this.findInput.inputBox.isNowhereInHistory() ? (this.findInput.inputBox.addToHistory(), this.tree.domFocus()) : this.findInput.inputBox.showNextValue();
          return;
        }
        if (f.equals(16)) {
          f.preventDefault(), f.stopPropagation(), this.findInput.inputBox.showPreviousValue();
          return;
        }
      }));
      const u = this._register(new _a("close", W(32, null), "codicon codicon-close", !0, () => this.dispose()));
      this.actionbar.push(u, {
        icon: !0,
        label: !1
      }), this.onDidChangeValue = this.findInput.onDidChange;
    }
    get value() {
      return this.findInput.inputBox.value;
    }
    set value(e) {
      this.findInput.inputBox.value = e;
    }
    setToggleState(e, t) {
      const i = this.toggles.find(s => s.id === e);
      i && (i.checked = t);
    }
    setPlaceHolder(e) {
      this.findInput.inputBox.setPlaceHolder(e);
    }
    getHistory() {
      return this.findInput.inputBox.getHistory();
    }
    focus() {
      this.findInput.focus();
    }
    select() {
      this.findInput.select(), this.findInput.inputBox.addToHistory(!0);
    }
    showMessage(e) {
      this.findInput.showMessage(e);
    }
    clearMessage() {
      this.findInput.clearMessage();
    }
    async dispose() {
      this._onDidDisable.fire(), this.elements.root.classList.add("disabled"), await Pn(300), super.dispose();
    }
  },
  E4 = class {
    constructor(e, t, i, s = {}) {
      this.tree = e, this.filter = t, this.contextViewProvider = i, this.options = s, this._pattern = "", this.previousPattern = "", this._onDidChangePattern = new L(), this.onDidChangePattern = this._onDidChangePattern.event, this._onDidChangeOpenState = new L(), this.onDidChangeOpenState = this._onDidChangeOpenState.event, this.enabledDisposables = new q(), this.disposables = new q(), this.toggles = new S4(s.toggles ?? []), this._placeholder = s.placeholder ?? W(33, null);
    }
    get pattern() {
      return this._pattern;
    }
    get placeholder() {
      return this._placeholder;
    }
    set placeholder(e) {
      this._placeholder = e, this.widget?.setPlaceHolder(e);
    }
    isOpened() {
      return !!this.widget;
    }
    open() {
      if (this.widget) {
        this.widget.focus(), this.widget.select();
        return;
      }
      this.tree.updateOptions({
        paddingTop: 30
      }), this.widget = new D4(this.tree.getHTMLElement(), this.tree, this.contextViewProvider, this.placeholder, this.toggles.states(), {
        ...this.options,
        history: this._history
      }), this.enabledDisposables.add(this.widget), this.widget.onDidChangeValue(this.onDidChangeValue, this, this.enabledDisposables), this.widget.onDidDisable(this.close, this, this.enabledDisposables), this.widget.onDidToggleChange(this.onDidToggleChange, this, this.enabledDisposables), this.widget.focus(), this.widget.value = this.previousPattern, this.widget.select(), this._onDidChangeOpenState.fire(!0);
    }
    close() {
      this.widget && (this.tree.updateOptions({
        paddingTop: 0
      }), this._history = this.widget.getHistory(), this.widget = void 0, this.enabledDisposables.clear(), this.previousPattern = this.pattern, this.onDidChangeValue(""), this.tree.domFocus(), this._onDidChangeOpenState.fire(!1));
    }
    onDidChangeValue(e) {
      this._pattern = e, this._onDidChangePattern.fire(e), this.filter.pattern = e, this.applyPattern(e);
    }
    onDidToggleChange(e) {
      this.toggles.set(e.id, e.isChecked);
    }
    updateToggleState(e, t) {
      this.toggles.set(e, t), this.widget?.setToggleState(e, t);
    }
    renderMessage(e, t) {
      e ? this.tree.options.showNotFoundMessage ?? !0 ? this.widget?.showMessage({
        type: 2,
        content: t ?? W(34, null)
      }) : this.widget?.showMessage({
        type: 2
      }) : this.widget?.clearMessage();
    }
    alertResults(e) {
      zs(e ? W(36, null, e) : W(35, null));
    }
    dispose() {
      this._history = void 0, this._onDidChangePattern.dispose(), this.enabledDisposables.dispose(), this.disposables.dispose();
    }
  },
  k4 = class extends E4 {
    constructor(e, t, i, s = {}) {
      const n = s.defaultFindMode ?? 0,
        r = s.defaultFindMatchType ?? 0,
        o = [{
          id: "mode",
          icon: be.listFilter,
          title: W(39, null),
          isChecked: n === 1
        }, {
          id: "matchType",
          icon: be.searchFuzzy,
          title: W(40, null),
          isChecked: r === 0
        }];
      t.findMatchType = r, t.findMode = n, super(e, t, i, {
        ...s,
        toggles: o
      }), this.filter = t, this._onDidChangeMode = new L(), this.onDidChangeMode = this._onDidChangeMode.event, this._onDidChangeMatchType = new L(), this.onDidChangeMatchType = this._onDidChangeMatchType.event, this.disposables.add(this.tree.onDidChangeModel(() => {
        this.isOpened() && (this.pattern.length !== 0 && this.tree.refilter(), this.render());
      })), this.disposables.add(this.tree.onWillRefilter(() => this.filter.reset()));
    }
    get mode() {
      return this.toggles.get("mode") ? 1 : 0;
    }
    set mode(e) {
      if (e === this.mode) return;
      const t = e === 1;
      this.updateToggleState("mode", t), this.placeholder = W(t ? 37 : 38, null), this.filter.findMode = e, this.tree.refilter(), this.render(), this._onDidChangeMode.fire(e);
    }
    get matchType() {
      return this.toggles.get("matchType") ? 0 : 1;
    }
    set matchType(e) {
      e !== this.matchType && (this.updateToggleState("matchType", e === 0), this.filter.findMatchType = e, this.tree.refilter(), this.render(), this._onDidChangeMatchType.fire(e));
    }
    updateOptions(e = {}) {
      e.defaultFindMode !== void 0 && (this.mode = e.defaultFindMode), e.defaultFindMatchType !== void 0 && (this.matchType = e.defaultFindMatchType);
    }
    applyPattern(e) {
      this.tree.refilter(), e && this.tree.focusNext(0, !0, void 0, i => !mi.isDefault(i.filterData));
      const t = this.tree.getFocus();
      if (t.length > 0) {
        const i = t[0];
        this.tree.getRelativeTop(i) === null && this.tree.reveal(i, .5);
      }
      this.render();
    }
    shouldAllowFocus(e) {
      return !this.isOpened() || !this.pattern || this.filter.totalCount > 0 && this.filter.matchCount <= 1 ? !0 : !mi.isDefault(e.filterData);
    }
    onDidToggleChange(e) {
      e.id === "mode" ? this.mode = e.isChecked ? 1 : 0 : e.id === "matchType" && (this.matchType = e.isChecked ? 0 : 1);
    }
    render() {
      const t = this.filter.matchCount === 0 && this.filter.totalCount > 0 && this.pattern.length > 0;
      this.renderMessage(t), this.pattern.length && this.alertResults(this.filter.matchCount);
    }
  };
function T4(e, t) {
  return e.position === t.position && nu(e, t);
}
function nu(e, t) {
  return e.node.element === t.node.element && e.startIndex === t.startIndex && e.height === t.height && e.endIndex === t.endIndex;
}