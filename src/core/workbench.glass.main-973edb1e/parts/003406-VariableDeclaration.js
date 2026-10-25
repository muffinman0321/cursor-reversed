var bfe = wi,
  qHc = class {
    constructor(t, e, n) {
      this.index = t, this.hasCheckbox = e, this._hidden = !1, this._init = new A1(() => {
        const i = n.label ?? "",
          r = ubn(i).text.trim(),
          s = n.ariaLabel || [i, this.saneDescription, this.saneDetail].map(o => sJo(o)).filter(o => !!o).join(", ");
        return {
          saneLabel: i,
          saneSortLabel: r,
          saneAriaLabel: s
        };
      }), this._saneDescription = n.description, this._saneTooltip = n.tooltip;
    }
    get saneLabel() {
      return this._init.value.saneLabel;
    }
    get saneSortLabel() {
      return this._init.value.saneSortLabel;
    }
    get saneAriaLabel() {
      return this._init.value.saneAriaLabel;
    }
    get element() {
      return this._element;
    }
    set element(t) {
      this._element = t;
    }
    get hidden() {
      return this._hidden;
    }
    set hidden(t) {
      this._hidden = t;
    }
    get saneDescription() {
      return this._saneDescription;
    }
    set saneDescription(t) {
      this._saneDescription = t;
    }
    get saneDetail() {
      return this._saneDetail;
    }
    set saneDetail(t) {
      this._saneDetail = t;
    }
    get saneTooltip() {
      return this._saneTooltip;
    }
    set saneTooltip(t) {
      this._saneTooltip = t;
    }
    get labelHighlights() {
      return this._labelHighlights;
    }
    set labelHighlights(t) {
      this._labelHighlights = t;
    }
    get descriptionHighlights() {
      return this._descriptionHighlights;
    }
    set descriptionHighlights(t) {
      this._descriptionHighlights = t;
    }
    get detailHighlights() {
      return this._detailHighlights;
    }
    set detailHighlights(t) {
      this._detailHighlights = t;
    }
  },
  _H = class extends qHc {
    constructor(t, e, n, i, r, s) {
      super(t, e, r), this.fireButtonTriggered = n, this._onChecked = i, this.item = r, this._separator = s, this._checked = !1, this.onChecked = e ? sn.map(sn.filter(this._onChecked.event, o => o.element === this), o => o.checked) : sn.None, this._saneDetail = r.detail, this._labelHighlights = r.highlights?.label, this._descriptionHighlights = r.highlights?.description, this._detailHighlights = r.highlights?.detail;
    }
    get separator() {
      return this._separator;
    }
    set separator(t) {
      this._separator = t;
    }
    get checked() {
      return this._checked;
    }
    set checked(t) {
      t !== this._checked && (this._checked = t, this._onChecked.fire({
        element: this,
        checked: t
      }));
    }
    get checkboxDisabled() {
      return !!this.item.disabled;
    }
  },
  Nsn = class extends qHc {
    constructor(t, e, n) {
      super(t, !1, n), this.fireSeparatorButtonTriggered = e, this.separator = n, this.children = new Array(), this.focusInsideSeparator = 0;
    }
  },
  Lsn = class extends qHc {
    constructor(t, e) {
      super(t, !1, e), this.sectionHeader = e;
    }
  },
  KXE = class {
    getHeight(t) {
      const e = n => {
        if (t.item?.customRenderedDom?.domHeight) return t.item.customRenderedDom.domHeight;
        oue.measureContainer.appendChild(n);
        const i = n.getBoundingClientRect().height;
        return oue.measureContainer.removeChild(n), i;
      };
      if (t.item?.customRenderedDom) {
        const n = t.item.customRenderedDom.getDom(),
          i = e(n);
        if (i) return i;
      }
      if (t instanceof Nsn) return 30;
      if (t instanceof Lsn) {
        if (t.sectionHeader.customRenderedDom) {
          const n = t.sectionHeader.customRenderedDom.getDom(),
            i = e(n);
          if (i) return i;
        }
        return t.sectionHeader.isPureDivider ? 5 : 25;
      }
      return t.saneDetail ? 44 : 22;
    }
    getTemplateId(t) {
      return t instanceof _H ? XUn.ID : t instanceof Lsn ? PTb.ID : ATb.ID;
    }
  },
  YXE = class {
    getWidgetAriaLabel() {
      return D(2210, null);
    }
    getAriaLabel(t) {
      return t.separator?.label ? `${t.saneAriaLabel}, ${t.separator.label}` : t.saneAriaLabel;
    }
    getWidgetRole() {
      return "listbox";
    }
    getRole(t) {
      return t.hasCheckbox ? "checkbox" : "option";
    }
    isChecked(t) {
      if (!(!t.hasCheckbox || !(t instanceof _H))) return {
        get value() {
          return t.checked;
        },
        onDidChange: e => t.onChecked(() => e())
      };
    }
  },
  zHc = class {
    constructor(t) {
      this.hoverDelegate = t;
    }
    renderTemplate(t) {
      const e = Object.create(null);
      e.toDisposeElement = new Pt(), e.toDisposeTemplate = new Pt(), e.entry = gr(t, bfe(".quick-input-list-entry"));
      const n = gr(e.entry, bfe("label.quick-input-list-label"));
      e.toDisposeTemplate.add(X0(n, Mr.CLICK, l => {
        e.checkbox.offsetParent || l.preventDefault();
      })), e.checkbox = gr(n, bfe("input.quick-input-list-checkbox")), e.checkbox.type = "checkbox";
      const i = gr(n, bfe(".quick-input-list-rows")),
        r = gr(i, bfe(".quick-input-list-row")),
        s = gr(i, bfe(".quick-input-list-row"));
      e.label = new ERe(r, {
        supportHighlights: !0,
        supportDescriptionHighlights: !0,
        supportIcons: !0,
        hoverDelegate: this.hoverDelegate
      }), e.toDisposeTemplate.add(e.label), e.icon = eHe(e.label.element, bfe(".quick-input-list-icon"));
      const o = gr(r, bfe(".quick-input-list-entry-keybinding"));
      e.keybinding = new eSt(o, Hf), e.toDisposeTemplate.add(e.keybinding);
      const a = gr(s, bfe(".quick-input-list-label-meta"));
      return e.detail = new ERe(a, {
        supportHighlights: !0,
        supportIcons: !0,
        hoverDelegate: this.hoverDelegate
      }), e.toDisposeTemplate.add(e.detail), e.separator = gr(e.entry, bfe(".quick-input-list-separator")), e.actionBar = new cR(e.entry, this.hoverDelegate ? {
        hoverDelegate: this.hoverDelegate
      } : void 0), e.actionBar.domNode.classList.add("quick-input-list-entry-action-bar"), e.toDisposeTemplate.add(e.actionBar), e;
    }
    disposeTemplate(t) {
      t.toDisposeElement.dispose(), t.toDisposeTemplate.dispose();
    }
    disposeElement(t, e, n) {
      n.toDisposeElement.clear(), n.actionBar.clear();
    }
  },
  XUn = class extends zHc {
    constructor(t, e) {
      super(t), this.themeService = e, this._itemsWithSeparatorsFrequency = new Map();
    }
    get templateId() {
      return XUn.ID;
    }
    renderTemplate(t) {
      const e = super.renderTemplate(t);
      return e.toDisposeTemplate.add(X0(e.checkbox, Mr.CHANGE, n => {
        e.element.checked = e.checkbox.checked;
      })), e;
    }
    renderElement(t, e, n) {
      const i = t.element;
      n.element = i, i.element = n.entry ?? void 0;
      const r = i.item;
      if (i.item?.customRenderedDom) {
        n.entry.appendChild(i.item.customRenderedDom.getDom()), n.toDisposeElement.add(i.item.customRenderedDom.disposable), n.entry.classList.add("custom-rendered-dom");
        return;
      } else n.entry.classList.remove("custom-rendered-dom");
      i.element.classList.toggle("indented", !!r.indented), i.element.classList.toggle("not-pickable", i.item.pickable === !1), n.checkbox.checked = i.checked, n.toDisposeElement.add(i.onChecked(d => n.checkbox.checked = d)), n.checkbox.disabled = i.checkboxDisabled;
      const {
        labelHighlights: s,
        descriptionHighlights: o,
        detailHighlights: a
      } = i;
      if (r.iconPath) {
        const d = she(this.themeService.getColorTheme().type) ? r.iconPath.dark : r.iconPath.light ?? r.iconPath.dark,
          h = st.revive(d);
        n.icon.className = "quick-input-list-icon", n.icon.style.backgroundImage = Iz(h);
      } else n.icon.style.backgroundImage = "", n.icon.className = r.iconClass ? `quick-input-list-icon ${r.iconClass}` : "";
      let l;
      !i.saneTooltip && i.saneDescription && (l = {
        markdown: {
          value: oW(i.saneDescription),
          supportThemeIcons: !0
        },
        markdownNotSupportedFallback: i.saneDescription
      });
      const c = {
        matches: s || [],
        descriptionTitle: l,
        descriptionMatches: o || [],
        labelEscapeNewLines: !0
      };
      if (c.extraClasses = r.iconClasses, c.italic = r.italic, c.strikethrough = r.strikethrough, n.entry.classList.remove("quick-input-list-separator-as-item"), n.label.setLabel(i.saneLabel, i.saneDescription, c), n.keybinding.set(r.keybinding), i.saneDetail) {
        let d;
        i.saneTooltip || (d = {
          markdown: {
            value: oW(i.saneDetail),
            supportThemeIcons: !0
          },
          markdownNotSupportedFallback: i.saneDetail
        }), n.detail.element.style.display = "", n.detail.setLabel(i.saneDetail, void 0, {
          matches: a,
          title: d,
          labelEscapeNewLines: !0
        });
      } else n.detail.element.style.display = "none";
      i.separator?.label ? (n.separator.textContent = i.separator.label, n.separator.style.display = "", this.addItemWithSeparator(i)) : n.separator.style.display = "none", n.entry.classList.toggle("quick-input-list-separator-border", !!i.separator);
      const u = r.buttons;
      u && u.length ? (n.actionBar.push(u.map((d, h) => o3n(d, `id-${h}`, () => i.fireButtonTriggered({
        button: d,
        item: i.item
      }))), {
        icon: !0,
        label: !1
      }), n.entry.classList.add("has-actions")) : n.entry.classList.remove("has-actions");
    }
    disposeElement(t, e, n) {
      this.removeItemWithSeparator(t.element), super.disposeElement(t, e, n);
    }
    isItemWithSeparatorVisible(t) {
      return this._itemsWithSeparatorsFrequency.has(t);
    }
    addItemWithSeparator(t) {
      this._itemsWithSeparatorsFrequency.set(t, (this._itemsWithSeparatorsFrequency.get(t) || 0) + 1);
    }
    removeItemWithSeparator(t) {
      const e = this._itemsWithSeparatorsFrequency.get(t) || 0;
      e > 1 ? this._itemsWithSeparatorsFrequency.set(t, e - 1) : this._itemsWithSeparatorsFrequency.delete(t);
    }
  };
XUn.ID = "quickpickitem", XUn = Ae([F(1, Ul)], XUn);
var xTb = class rfy extends zHc {
  constructor() {
    super(...arguments), this._visibleSeparatorsFrequency = new Map();
  }
  get templateId() {
    return rfy.ID;
  }
  get visibleSeparators() {
    return [...this._visibleSeparatorsFrequency.keys()];
  }
  isSeparatorVisible(e) {
    return this._visibleSeparatorsFrequency.has(e);
  }
  renderTemplate(e) {
    const n = super.renderTemplate(e);
    return n.checkbox.style.display = "none", n;
  }
  renderElement(e, n, i) {
    const r = e.element;
    i.element = r, r.element = i.entry ?? void 0, r.element.classList.toggle("focus-inside", !!r.focusInsideSeparator);
    const s = r.separator,
      {
        labelHighlights: o,
        descriptionHighlights: a
      } = r;
    i.icon.style.backgroundImage = "", i.icon.className = "";
    let l;
    !r.saneTooltip && r.saneDescription && (l = {
      markdown: {
        value: oW(r.saneDescription),
        supportThemeIcons: !0
      },
      markdownNotSupportedFallback: r.saneDescription
    });
    const c = {
      matches: o || [],
      descriptionTitle: l,
      descriptionMatches: a || [],
      labelEscapeNewLines: !0
    };
    i.entry.classList.add("quick-input-list-separator-as-item"), i.label.setLabel(r.saneLabel, r.saneDescription, c), i.separator.style.display = "none", i.entry.classList.add("quick-input-list-separator-border");
    const u = s.buttons;
    u && u.length ? (i.actionBar.push(u.map((d, h) => o3n(d, `id-${h}`, () => r.fireSeparatorButtonTriggered({
      button: d,
      separator: r.separator
    }))), {
      icon: !0,
      label: !1
    }), i.entry.classList.add("has-actions")) : i.entry.classList.remove("has-actions"), this.addSeparator(r);
  }
  disposeElement(e, n, i) {
    this.removeSeparator(e.element), this.isSeparatorVisible(e.element) || e.element.element?.classList.remove("focus-inside"), super.disposeElement(e, n, i);
  }
  addSeparator(e) {
    this._visibleSeparatorsFrequency.set(e, (this._visibleSeparatorsFrequency.get(e) || 0) + 1);
  }
  removeSeparator(e) {
    const n = this._visibleSeparatorsFrequency.get(e) || 0;
    n > 1 ? this._visibleSeparatorsFrequency.set(e, n - 1) : this._visibleSeparatorsFrequency.delete(e);
  }
};
xTb.ID = "quickpickseparator";
var ATb = xTb,
  RTb = class sfy extends zHc {
    renderTemplate(e) {
      const n = Object.create(null);
      n.toDisposeElement = new Pt(), n.toDisposeTemplate = new Pt(), n.entry = gr(e, bfe(".quick-input-list-entry"));
      const i = gr(n.entry, bfe("label.quick-input-list-label")),
        r = gr(i, bfe(".quick-input-list-rows")),
        s = gr(r, bfe(".quick-input-list-row"));
      return n.label = new ERe(s, {
        supportHighlights: !0,
        supportDescriptionHighlights: !0,
        supportIcons: !0,
        hoverDelegate: this.hoverDelegate
      }), n.toDisposeTemplate.add(n.label), n;
    }
    get templateId() {
      return sfy.ID;
    }
    renderElement(e, n, i) {
      const r = e.element;
      i.element = r, r.element = i.entry ?? void 0, i.entry.classList.add("quick-input-list-section-header");
      const s = i.entry.closest(".monaco-list-row");
      s && (s.style.pointerEvents = "none", s.classList.add("quick-input-list-section-header-parent"));
      const {
          labelHighlights: o
        } = r,
        a = {
          matches: o || [],
          labelEscapeNewLines: !0
        };
      if (i.label.setLabel(r.saneLabel, "", a), i.actionBar = new cR(i.entry, this.hoverDelegate ? {
        hoverDelegate: this.hoverDelegate
      } : void 0), i.actionBar.domNode.classList.add("quick-input-list-entry-action-bar"), i.toDisposeElement.add(i.actionBar), r.sectionHeader.shouldShowDividerAbove ? i.entry.classList.add("quick-input-list-section-header-divider-above") : i.entry.classList.remove("quick-input-list-section-header-divider-above"), r.sectionHeader.customRenderedDom) {
        i.entry.appendChild(r.sectionHeader.customRenderedDom.getDom()), i.toDisposeElement.add(r.sectionHeader.customRenderedDom.disposable), i.entry.classList.add("custom-rendered-dom");
        return;
      }
      i.entry.classList.remove("custom-rendered-dom");
    }
  };
RTb.ID = "quickpicksectionheader";
var PTb = RTb,
  oue = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this.parent = t, this.hoverDelegate = e, this.linkOpenerDelegate = n, this.accessibilityService = s, this._onKeyDown = this._register(new Ze()), this.onKeyDown = this._onKeyDown.event, this._onLeave = this._register(new Ze()), this.onLeave = this._onLeave.event, this._visibleCountObservable = Sc("VisibleCount", 0), this.onChangedVisibleCount = sn.fromObservable(this._visibleCountObservable, this._store), this._allVisibleCheckedObservable = Sc("AllVisibleChecked", !1), this.onChangedAllVisibleChecked = sn.fromObservable(this._allVisibleCheckedObservable, this._store), this._checkedCountObservable = Sc("CheckedCount", 0), this.onChangedCheckedCount = sn.fromObservable(this._checkedCountObservable, this._store), this._checkedElementsObservable = Ryt({
        equalsFn: dm
      }, new Array()), this.onChangedCheckedElements = sn.fromObservable(this._checkedElementsObservable, this._store), this._onButtonTriggered = this._register(new Ze()), this.onButtonTriggered = this._onButtonTriggered.event, this._onSeparatorButtonTriggered = this._register(new Ze()), this.onSeparatorButtonTriggered = this._onSeparatorButtonTriggered.event, this._onDidHoverItem = this._register(new Ze()), this.onDidHoverItem = this._onDidHoverItem.event, this._elementChecked = this._register(new Ze()), this._elementCheckedEventBufferer = new Ppn(), this._hasCheckboxes = !1, this._inputElements = new Array(), this._elementTree = new Array(), this._itemElements = new Array(), this._elementDisposable = this._register(new Pt()), this._matchOnDescription = !1, this._matchOnDetail = !1, this._matchOnLabel = !0, this._matchOnLabelMode = "fuzzy", this._matchOnMeta = !0, this._sortByLabel = !0, this._shouldLoop = !0, this._container = gr(this.parent, bfe(".quick-input-list")), this._separatorRenderer = new ATb(e), this._itemRenderer = r.createInstance(XUn, e), this._sectionHeaderRenderer = r.createInstance(PTb, e), this._tree = this._register(r.createInstance(JPr, "QuickInput", this._container, new KXE(), [this._itemRenderer, this._separatorRenderer, this._sectionHeaderRenderer], {
        filter: {
          filter(o) {
            return o.hidden ? Zbn.Hidden : o instanceof Nsn ? Zbn.Recurse : (o instanceof Lsn, Zbn.Visible);
          }
        },
        sorter: {
          compare: (o, a) => {
            if (!this.sortByLabel || !this._lastQueryString) return 0;
            const l = this._lastQueryString.toLowerCase();
            return QXE(o, a, l);
          }
        },
        accessibilityProvider: new YXE(),
        setRowLineHeight: !1,
        multipleSelectionSupport: !1,
        hideTwistiesOfChildlessElements: !0,
        renderIndentGuides: una.None,
        findWidgetEnabled: !1,
        indent: 0,
        horizontalScrolling: !1,
        allowNonCollapsibleParents: !0,
        alwaysConsumeMouseWheel: !0,
        itemGap: 3
      })), this._tree.getHTMLElement().id = i, this._registerListeners(), oue.measureContainer.style.position = "absolute", oue.measureContainer.style.visibility = "hidden", oue.measureContainer.style.pointerEvents = "none", oue.measureContainer.style.left = "-9999px", oue.measureContainer.style.top = "-9999px", oue.measureContainer.style.width = "auto", oue.measureContainer.style.height = "auto", bE().body.appendChild(oue.measureContainer);
    }
    get onDidChangeFocus() {
      return sn.map(this._tree.onDidChangeFocus, t => t.elements.filter(e => e instanceof _H).map(e => e.item), this._store);
    }
    get onDidChangeSelection() {
      return sn.map(this._tree.onDidChangeSelection, t => ({
        items: t.elements.filter(e => e instanceof _H).map(e => e.item),
        event: t.browserEvent
      }), this._store);
    }
    get displayed() {
      return this._container.style.display !== "none";
    }
    set displayed(t) {
      this._container.style.display = t ? "flex" : "none";
    }
    get scrollTop() {
      return this._tree.scrollTop;
    }
    set scrollTop(t) {
      this._tree.scrollTop = t;
    }
    get ariaLabel() {
      return this._tree.ariaLabel;
    }
    set ariaLabel(t) {
      this._tree.ariaLabel = t ?? "";
    }
    set enabled(t) {
      this._tree.getHTMLElement().style.pointerEvents = t ? "" : "none";
    }
    get matchOnDescription() {
      return this._matchOnDescription;
    }
    set matchOnDescription(t) {
      this._matchOnDescription = t;
    }
    get matchOnDetail() {
      return this._matchOnDetail;
    }
    set matchOnDetail(t) {
      this._matchOnDetail = t;
    }
    get matchOnLabel() {
      return this._matchOnLabel;
    }
    set matchOnLabel(t) {
      this._matchOnLabel = t;
    }
    get matchOnLabelMode() {
      return this._matchOnLabelMode;
    }
    set matchOnLabelMode(t) {
      this._matchOnLabelMode = t;
    }
    get matchOnMeta() {
      return this._matchOnMeta;
    }
    set matchOnMeta(t) {
      this._matchOnMeta = t;
    }
    get sortByLabel() {
      return this._sortByLabel;
    }
    set sortByLabel(t) {
      this._sortByLabel = t;
    }
    get shouldLoop() {
      return this._shouldLoop;
    }
    set shouldLoop(t) {
      this._shouldLoop = t;
    }
    _registerListeners() {
      this._registerOnKeyDown(), this._registerOnContainerClick(), this._registerOnMouseMiddleClick(), this._registerOnTreeModelChanged(), this._registerOnElementChecked(), this._registerOnContextMenu(), this._registerHoverListeners(), this._registerSelectionChangeListener(), this._registerSeparatorActionShowingListeners();
    }
    _registerOnKeyDown() {
      this._register(this._tree.onKeyDown(t => {
        const e = new tv(t);
        switch (e.keyCode) {
          case Xe.Space:
            this.toggleCheckbox();
            break;
        }
        this._onKeyDown.fire(e);
      }));
    }
    _registerOnContainerClick() {
      this._register(si(this._container, Mr.CLICK, t => {
        (t.x || t.y) && this._onLeave.fire();
      }));
    }
    _registerOnMouseMiddleClick() {
      this._register(si(this._container, Mr.AUXCLICK, t => {
        t.button === 1 && this._onLeave.fire();
      }));
    }
    _registerOnTreeModelChanged() {
      this._register(this._tree.onDidChangeModel(() => {
        const t = this._itemElements.filter(e => !e.hidden).length;
        this._visibleCountObservable.set(t, void 0), this._hasCheckboxes && this._updateCheckedObservables();
      }));
    }
    _registerOnElementChecked() {
      this._register(this._elementCheckedEventBufferer.wrapEvent(this._elementChecked.event, (t, e) => e)(t => this._updateCheckedObservables()));
    }
    _registerOnContextMenu() {
      this._register(this._tree.onContextMenu(t => {
        t.element && (t.browserEvent.preventDefault(), this._tree.setSelection([t.element]));
      }));
    }
    _registerHoverListeners() {
      const t = this._register(new lW(typeof this.hoverDelegate.delay == "function" ? this.hoverDelegate.delay() : this.hoverDelegate.delay));
      this._register(this._tree.onMouseOver(async e => {
        if (LXd(e.browserEvent.target)) {
          t.cancel(), this._onDidHoverItem.fire(void 0);
          return;
        }
        if (!(!LXd(e.browserEvent.relatedTarget) && iI(e.browserEvent.relatedTarget, e.element?.element))) try {
          await t.trigger(async () => {
            e.element instanceof _H && (this.showHover(e.element), this._onDidHoverItem.fire(e.element.item));
          });
        } catch (n) {
          if (!Ra(n)) throw n;
        }
      })), this._register(this._tree.onMouseOut(e => {
        iI(e.browserEvent.relatedTarget, e.element?.element) || (t.cancel(), this._onDidHoverItem.fire(void 0));
      }));
    }
    _registerSeparatorActionShowingListeners() {
      this._register(this._tree.onDidChangeFocus(t => {
        const e = t.elements[0] ? this._tree.getParentElement(t.elements[0]) : null;
        for (const n of this._separatorRenderer.visibleSeparators) {
          const i = n === e;
          !!(n.focusInsideSeparator & 2) !== i && (i ? n.focusInsideSeparator |= 2 : n.focusInsideSeparator &= -3, this._tree.rerender(n));
        }
      })), this._register(this._tree.onMouseOver(t => {
        const e = t.element ? this._tree.getParentElement(t.element) : null;
        for (const n of this._separatorRenderer.visibleSeparators) {
          if (n !== e) continue;
          !!(n.focusInsideSeparator & 1) || (n.focusInsideSeparator |= 1, this._tree.rerender(n));
        }
      })), this._register(this._tree.onMouseOut(t => {
        const e = t.element ? this._tree.getParentElement(t.element) : null;
        for (const n of this._separatorRenderer.visibleSeparators) {
          if (n !== e) continue;
          !!(n.focusInsideSeparator & 1) && (n.focusInsideSeparator &= -2, this._tree.rerender(n));
        }
      }));
    }
    _registerSelectionChangeListener() {
      this._register(this._tree.onDidChangeSelection(t => {
        const e = t.elements.filter(n => n instanceof _H);
        if (e.length !== t.elements.length) {
          if (t.elements.length === 1) {
            if (t.elements[0] instanceof Nsn) this._tree.setFocus([t.elements[0].children[0]]), this._tree.reveal(t.elements[0], 0);else if (t.elements[0] instanceof Lsn) {
              const n = this._elementTree.indexOf(t.elements[0]);
              if (n >= 0 && n < this._elementTree.length - 1) {
                for (let i = n + 1; i < this._elementTree.length; i++) if (this._elementTree[i] instanceof _H) {
                  this._tree.setFocus([this._elementTree[i]]), this._tree.reveal(this._elementTree[i]);
                  break;
                }
              }
            }
          }
          this._tree.setSelection(e);
        }
      }));
    }
    setAllVisibleChecked(t) {
      this._elementCheckedEventBufferer.bufferEvents(() => {
        this._itemElements.forEach(e => {
          !e.hidden && !e.checkboxDisabled && e.item.pickable !== !1 && (e.checked = t);
        });
      });
    }
    setElements(t) {
      this._elementDisposable.clear(), this._lastQueryString = void 0, this._inputElements = t, this._hasCheckboxes = this.parent.classList.contains("show-checkboxes");
      let e;
      this._itemElements = new Array(), this._elementTree = t.reduce((n, i, r) => {
        let s;
        if (i.type === "separator") {
          if (!i.buttons) return n;
          e = new Nsn(r, o => this._onSeparatorButtonTriggered.fire(o), i), s = e;
        } else if (i.type === "section") e = void 0, s = new Lsn(r, i);else {
          const o = r > 0 ? t[r - 1] : void 0;
          let a;
          o && o.type === "separator" && !o.buttons && (e = void 0, a = o);
          const l = new _H(r, this._hasCheckboxes, c => this._onButtonTriggered.fire(c), this._elementChecked, i, a);
          if (this._itemElements.push(l), e) return e.children.push(l), n;
          s = l;
        }
        return n.push(s), n;
      }, new Array()), this._setElementsToTree(this._elementTree), this.accessibilityService.isScreenReaderOptimized() && setTimeout(() => {
        const n = this._tree.getHTMLElement().querySelector(".monaco-list-row.focused"),
          i = n?.parentNode;
        if (n && i) {
          const r = n.nextSibling;
          n.remove(), i.insertBefore(n, r);
        }
      }, 0);
    }
    setFocusedElements(t) {
      const e = t.map(n => this._itemElements.find(i => i.item === n)).filter(n => !!n).filter(n => !n.hidden);
      if (this._tree.setFocus(e), t.length > 0) {
        const n = this._tree.getFocus()[0];
        n && this._tree.reveal(n);
      }
    }
    getActiveDescendant() {
      return this._tree.getHTMLElement().getAttribute("aria-activedescendant");
    }
    setSelectedElements(t) {
      const e = t.map(n => this._itemElements.find(i => i.item === n)).filter(n => !!n);
      this._tree.setSelection(e);
    }
    getCheckedElements() {
      return this._itemElements.filter(t => t.checked).map(t => t.item);
    }
    setCheckedElements(t) {
      this._elementCheckedEventBufferer.bufferEvents(() => {
        const e = new Set();
        for (const n of t) e.add(n);
        for (const n of this._itemElements) n.checked = e.has(n.item);
      });
    }
    focus(t) {
      if (this._itemElements.length) switch (t === Q0.Second && this._itemElements.length < 2 && (t = Q0.First), t) {
        case Q0.First:
          this._tree.scrollTop = 0, this._tree.focusFirst(void 0, e => e.element instanceof _H);
          break;
        case Q0.Second:
          {
            this._tree.scrollTop = 0;
            let e = !1;
            this._tree.focusFirst(void 0, n => n.element instanceof _H ? e ? !0 : (e = !e, !1) : !1);
            break;
          }
        case Q0.Last:
          this._tree.scrollTop = this._tree.scrollHeight, this._tree.focusLast(void 0, e => e.element instanceof _H);
          break;
        case Q0.Next:
          {
            const e = this._tree.getFocus();
            this._tree.focusNext(void 0, this._shouldLoop, void 0, i => i.element instanceof _H ? (this._tree.reveal(i.element), !0) : !1);
            const n = this._tree.getFocus();
            e.length && e[0] === n[0] && this._onLeave.fire();
            break;
          }
        case Q0.Previous:
          {
            const e = this._tree.getFocus();
            this._tree.focusPrevious(void 0, this._shouldLoop, void 0, i => {
              if (!(i.element instanceof _H)) return !1;
              const r = this._tree.getParentElement(i.element);
              return r === null || r.children[0] !== i.element ? this._tree.reveal(i.element) : this._tree.reveal(r), !0;
            });
            const n = this._tree.getFocus();
            e.length && e[0] === n[0] && this._onLeave.fire();
            break;
          }
        case Q0.NextPage:
          this._tree.focusNextPage(void 0, e => e.element instanceof _H ? (this._tree.reveal(e.element), !0) : !1);
          break;
        case Q0.PreviousPage:
          this._tree.focusPreviousPage(void 0, e => {
            if (!(e.element instanceof _H)) return !1;
            const n = this._tree.getParentElement(e.element);
            return n === null || n.children[0] !== e.element ? this._tree.reveal(e.element) : this._tree.reveal(n), !0;
          });
          break;
        case Q0.NextSeparator:
          {
            let e = !1;
            const n = this._tree.getFocus()[0];
            this._tree.focusNext(void 0, !0, void 0, r => {
              if (e) return !0;
              if (r.element instanceof Nsn) e = !0, this._separatorRenderer.isSeparatorVisible(r.element) ? this._tree.reveal(r.element.children[0]) : this._tree.reveal(r.element, 0);else if (r.element instanceof _H) {
                if (r.element.separator) return this._itemRenderer.isItemWithSeparatorVisible(r.element) ? this._tree.reveal(r.element) : this._tree.reveal(r.element, 0), !0;
                if (r.element === this._elementTree[0]) return this._tree.reveal(r.element, 0), !0;
              }
              return !1;
            });
            const i = this._tree.getFocus()[0];
            n === i && (this._tree.scrollTop = this._tree.scrollHeight, this._tree.focusLast(void 0, r => r.element instanceof _H));
            break;
          }
        case Q0.PreviousSeparator:
          {
            let e,
              n = !!this._tree.getFocus()[0]?.separator;
            this._tree.focusPrevious(void 0, !0, void 0, i => {
              if (i.element instanceof Nsn) n ? e || (this._separatorRenderer.isSeparatorVisible(i.element) ? this._tree.reveal(i.element) : this._tree.reveal(i.element, 0), e = i.element.children[0]) : n = !0;else if (i.element instanceof _H && !e) {
                if (i.element.separator) this._itemRenderer.isItemWithSeparatorVisible(i.element) ? this._tree.reveal(i.element) : this._tree.reveal(i.element, 0), e = i.element;else if (i.element === this._elementTree[0]) return this._tree.reveal(i.element, 0), !0;
              }
              return !1;
            }), e && this._tree.setFocus([e]);
            break;
          }
      }
    }
    clearFocus() {
      this._tree.setFocus([]);
    }
    domFocus() {
      this._tree.domFocus();
    }
    layout(t) {
      this._tree.getHTMLElement().style.maxHeight = t ? `${Math.floor(t / 44) * 44 + 6}px` : "", this._tree.layout();
    }
    filter(t) {
      if (this._lastQueryString = t, !(this._sortByLabel || this._matchOnLabel || this._matchOnDescription || this._matchOnDetail)) return this._tree.layout(), !1;
      const e = t;
      if (t = t.trim(), !t || !(this.matchOnLabel || this.matchOnDescription || this.matchOnDetail)) this._itemElements.forEach(n => {
        n.labelHighlights = void 0, n.descriptionHighlights = void 0, n.detailHighlights = void 0, n.hidden = !1;
        const i = n.index && this._inputElements[n.index - 1];
        n.item && (n.separator = i && i.type === "separator" && !i.buttons ? i : void 0);
      });else {
        let n;
        if (this._itemElements.forEach(i => {
          let r;
          this.matchOnLabelMode === "fuzzy" ? r = this.matchOnLabel ? BRr(t, ubn(i.saneLabel)) ?? void 0 : void 0 : r = this.matchOnLabel ? XXE(e, ubn(i.saneLabel)) ?? void 0 : void 0;
          const s = this.matchOnDescription ? BRr(t, ubn(i.saneDescription || "")) ?? void 0 : void 0,
            o = this.matchOnDetail ? BRr(t, ubn(i.saneDetail || "")) ?? void 0 : void 0;
          if (r || s || o ? (i.labelHighlights = r, i.descriptionHighlights = s, i.detailHighlights = o, i.hidden = !1) : (i.labelHighlights = void 0, i.descriptionHighlights = void 0, i.detailHighlights = void 0, i.hidden = i.item ? !i.item.alwaysShow : !0), i.item ? i.separator = void 0 : i.separator && (i.hidden = !0), !this.sortByLabel) {
            const a = i.index && this._inputElements[i.index - 1] || void 0;
            a?.type === "separator" && !a.buttons && (n = a), n && !i.hidden && (i.separator = n, n = void 0);
          }
        }), t) {
          const i = new Set();
          let r = null;
          for (let s = 0; s < this._elementTree.length; s++) {
            const o = this._elementTree[s];
            o instanceof Lsn ? r = s : o instanceof _H && !o.hidden && r !== null && i.add(r);
          }
          for (const s of i) {
            const o = this._elementTree[s];
            o instanceof Lsn && (o.hidden = !1);
          }
        }
      }
      return this._setElementsToTree(this._sortByLabel && t ? this._itemElements : this._elementTree), this._tree.layout(), !0;
    }
    toggleCheckbox() {
      this._elementCheckedEventBufferer.bufferEvents(() => {
        const t = this._tree.getFocus().filter(n => n instanceof _H),
          e = this._allVisibleChecked(t);
        for (const n of t) n.checkboxDisabled || (n.checked = !e);
      });
    }
    style(t) {
      this._tree.style(t);
    }
    toggleHover() {
      const t = this._tree.getFocus()[0];
      if (!t?.saneTooltip || !(t instanceof _H)) return;
      this._lastHover && !this._lastHover.isDisposed && (this.hoverDelegate.onDidHideHover?.(), this._lastHover?.dispose()), this.showHover(t);
      const e = new Pt();
      e.add(this._tree.onDidChangeFocus(n => {
        n.elements[0] instanceof _H && this.showHover(n.elements[0]);
      })), this._lastHover && e.add(this._lastHover), this._elementDisposable.add(e);
    }
    _setElementsToTree(t) {
      const e = new Array();
      for (const n of t) n instanceof Nsn ? e.push({
        element: n,
        collapsible: !1,
        collapsed: !1,
        children: n.children.map(i => ({
          element: i,
          collapsible: !1,
          collapsed: !1
        }))
      }) : e.push({
        element: n,
        collapsible: !1,
        collapsed: !1
      });
      this._tree.setChildren(null, e);
    }
    _allVisibleChecked(t, e = !0) {
      for (let n = 0, i = t.length; n < i; n++) {
        const r = t[n];
        if (!r.hidden && r.item.pickable !== !1) if (r.checked) e = !0;else return !1;
      }
      return e;
    }
    _updateCheckedObservables() {
      vf(t => {
        this._allVisibleCheckedObservable.set(this._allVisibleChecked(this._itemElements, !1), t);
        const e = this._itemElements.filter(n => n.checked).length;
        this._checkedCountObservable.set(e, t), this._checkedElementsObservable.set(this.getCheckedElements(), t);
      });
    }
    showHover(t) {
      this._lastHover && !this._lastHover.isDisposed && (this.hoverDelegate.onDidHideHover?.(), this._lastHover?.dispose()), !(!t.element || !t.saneTooltip) && (this._lastHover = this.hoverDelegate.showHover({
        content: t.saneTooltip,
        target: t.element,
        linkHandler: e => {
          this.linkOpenerDelegate(e);
        },
        appearance: {
          showPointer: !0
        },
        container: this._container,
        position: {
          hoverPosition: $u.RIGHT
        }
      }, !1));
    }
    getItemElement(t) {
      return this._itemElements.find(n => n.item === t)?.element;
    }
  };
oue.measureContainer = bE().createElement("div"), Ae([cl], oue.prototype, "onDidChangeFocus", null), Ae([cl], oue.prototype, "onDidChangeSelection", null), oue = Ae([F(4, _n), F(5, Q1)], oue);
function XXE(t, e) {
  const {
    text: n,
    iconOffsets: i
  } = e;
  if (!i || i.length === 0) return MTb(t, n);
  const r = Sei(n, " "),
    s = n.length - r.length,
    o = MTb(t, r);
  if (o) for (const a of o) {
    const l = i[a.start + s] + s;
    a.start += l, a.end += l;
  }
  return o;
}
function MTb(t, e) {
  const n = e.toLowerCase().indexOf(t.toLowerCase());
  return n !== -1 ? [{
    start: n,
    end: n + t.length
  }] : null;
}
function QXE(t, e, n) {
  const i = t.labelHighlights || [],
    r = e.labelHighlights || [];
  return i.length && !r.length ? -1 : !i.length && r.length ? 1 : i.length === 0 && r.length === 0 ? 0 : nss(t.saneSortLabel, e.saneSortLabel, n);
}
Vi(), E(), Oa(), Ri(), Lt(), Vi(), A_(), NT(), dNi(), Gu();
var DTb = {
  weight: 200,
  when: ft.and(ft.equals(dNl, "quickPick"), wRg),
  metadata: {
    description: D(2200, null)
  }
};
function aue(t, e = {}) {
  Ga.registerCommandAndKeybindingRule({
    ...DTb,
    ...t,
    secondary: ZXE(t.primary, t.secondary ?? [], e)
  });
}
var BVi = vr ? dt.WinCtrl : dt.CtrlCmd;