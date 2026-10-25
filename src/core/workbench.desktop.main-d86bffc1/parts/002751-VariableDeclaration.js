var Kne = ze,
  Tga = class {
    constructor(e, t, n) {
      this.index = e, this.hasCheckbox = t, this._hidden = !1, this._init = new zf(() => {
        const i = n.label ?? "",
          r = C5t(i).text.trim(),
          s = n.ariaLabel || [i, this.saneDescription, this.saneDetail].map(o => Fus(o)).filter(o => !!o).join(", ");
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
    set element(e) {
      this._element = e;
    }
    get hidden() {
      return this._hidden;
    }
    set hidden(e) {
      this._hidden = e;
    }
    get saneDescription() {
      return this._saneDescription;
    }
    set saneDescription(e) {
      this._saneDescription = e;
    }
    get saneDetail() {
      return this._saneDetail;
    }
    set saneDetail(e) {
      this._saneDetail = e;
    }
    get saneTooltip() {
      return this._saneTooltip;
    }
    set saneTooltip(e) {
      this._saneTooltip = e;
    }
    get labelHighlights() {
      return this._labelHighlights;
    }
    set labelHighlights(e) {
      this._labelHighlights = e;
    }
    get descriptionHighlights() {
      return this._descriptionHighlights;
    }
    set descriptionHighlights(e) {
      this._descriptionHighlights = e;
    }
    get detailHighlights() {
      return this._detailHighlights;
    }
    set detailHighlights(e) {
      this._detailHighlights = e;
    }
  },
  x9 = class extends Tga {
    constructor(e, t, n, i, r, s) {
      super(e, t, r), this.fireButtonTriggered = n, this._onChecked = i, this.item = r, this._separator = s, this._checked = !1, this.onChecked = t ? It.map(It.filter(this._onChecked.event, o => o.element === this), o => o.checked) : It.None, this._saneDetail = r.detail, this._labelHighlights = r.highlights?.label, this._descriptionHighlights = r.highlights?.description, this._detailHighlights = r.highlights?.detail;
    }
    get separator() {
      return this._separator;
    }
    set separator(e) {
      this._separator = e;
    }
    get checked() {
      return this._checked;
    }
    set checked(e) {
      e !== this._checked && (this._checked = e, this._onChecked.fire({
        element: this,
        checked: e
      }));
    }
    get checkboxDisabled() {
      return !!this.item.disabled;
    }
  },
  dRt = class extends Tga {
    constructor(e, t, n) {
      super(e, !1, n), this.fireSeparatorButtonTriggered = t, this.separator = n, this.children = new Array(), this.focusInsideSeparator = 0;
    }
  },
  hRt = class extends Tga {
    constructor(e, t) {
      super(e, !1, t), this.sectionHeader = t;
    }
  },
  QBS = class {
    getHeight(e) {
      const t = n => {
        if (e.item?.customRenderedDom?.domHeight) return e.item.customRenderedDom.domHeight;
        DQ.measureContainer.appendChild(n);
        const i = n.getBoundingClientRect().height;
        return DQ.measureContainer.removeChild(n), i;
      };
      if (e.item?.customRenderedDom) {
        const n = e.item.customRenderedDom.getDom(),
          i = t(n);
        if (i) return i;
      }
      if (e instanceof dRt) return 30;
      if (e instanceof hRt) {
        if (e.sectionHeader.customRenderedDom) {
          const n = e.sectionHeader.customRenderedDom.getDom(),
            i = t(n);
          if (i) return i;
        }
        return e.sectionHeader.isPureDivider ? 5 : 25;
      }
      return e.saneDetail ? 44 : 22;
    }
    getTemplateId(e) {
      return e instanceof x9 ? Ztn.ID : e instanceof hRt ? __m.ID : f_m.ID;
    }
  },
  JBS = class {
    getWidgetAriaLabel() {
      return k(2210, null);
    }
    getAriaLabel(e) {
      return e.separator?.label ? `${e.saneAriaLabel}, ${e.separator.label}` : e.saneAriaLabel;
    }
    getWidgetRole() {
      return "listbox";
    }
    getRole(e) {
      return e.hasCheckbox ? "checkbox" : "option";
    }
    isChecked(e) {
      if (!(!e.hasCheckbox || !(e instanceof x9))) return {
        get value() {
          return e.checked;
        },
        onDidChange: t => e.onChecked(() => t())
      };
    }
  },
  Ega = class {
    constructor(e) {
      this.hoverDelegate = e;
    }
    renderTemplate(e) {
      const t = Object.create(null);
      t.toDisposeElement = new We(), t.toDisposeTemplate = new We(), t.entry = Ze(e, Kne(".quick-input-list-entry"));
      const n = Ze(t.entry, Kne("label.quick-input-list-label"));
      t.toDisposeTemplate.add(Xp(n, On.CLICK, c => {
        t.checkbox.offsetParent || c.preventDefault();
      })), t.checkbox = Ze(n, Kne("input.quick-input-list-checkbox")), t.checkbox.type = "checkbox";
      const i = Ze(n, Kne(".quick-input-list-rows")),
        r = Ze(i, Kne(".quick-input-list-row")),
        s = Ze(i, Kne(".quick-input-list-row"));
      t.label = new oG(r, {
        supportHighlights: !0,
        supportDescriptionHighlights: !0,
        supportIcons: !0,
        hoverDelegate: this.hoverDelegate
      }), t.toDisposeTemplate.add(t.label), t.icon = BCe(t.label.element, Kne(".quick-input-list-icon"));
      const o = Ze(r, Kne(".quick-input-list-entry-keybinding"));
      t.keybinding = new Cve(o, dp), t.toDisposeTemplate.add(t.keybinding);
      const a = Ze(s, Kne(".quick-input-list-label-meta"));
      return t.detail = new oG(a, {
        supportHighlights: !0,
        supportIcons: !0,
        hoverDelegate: this.hoverDelegate
      }), t.toDisposeTemplate.add(t.detail), t.separator = Ze(t.entry, Kne(".quick-input-list-separator")), t.actionBar = new pm(t.entry, this.hoverDelegate ? {
        hoverDelegate: this.hoverDelegate
      } : void 0), t.actionBar.domNode.classList.add("quick-input-list-entry-action-bar"), t.toDisposeTemplate.add(t.actionBar), t;
    }
    disposeTemplate(e) {
      e.toDisposeElement.dispose(), e.toDisposeTemplate.dispose();
    }
    disposeElement(e, t, n) {
      n.toDisposeElement.clear(), n.actionBar.clear();
    }
  },
  Ztn = class extends Ega {
    constructor(e, t) {
      super(e), this.themeService = t, this._itemsWithSeparatorsFrequency = new Map();
    }
    get templateId() {
      return Ztn.ID;
    }
    renderTemplate(e) {
      const t = super.renderTemplate(e);
      return t.toDisposeTemplate.add(Xp(t.checkbox, On.CHANGE, n => {
        t.element.checked = t.checkbox.checked;
      })), t;
    }
    renderElement(e, t, n) {
      const i = e.element;
      n.element = i, i.element = n.entry ?? void 0;
      const r = i.item;
      if (i.item?.customRenderedDom) {
        n.entry.appendChild(i.item.customRenderedDom.getDom()), n.toDisposeElement.add(i.item.customRenderedDom.disposable), n.entry.classList.add("custom-rendered-dom");
        return;
      } else n.entry.classList.remove("custom-rendered-dom");
      i.element.classList.toggle("indented", !!r.indented), i.element.classList.toggle("not-pickable", i.item.pickable === !1), n.checkbox.checked = i.checked, n.toDisposeElement.add(i.onChecked(h => n.checkbox.checked = h)), n.checkbox.disabled = i.checkboxDisabled;
      const {
        labelHighlights: s,
        descriptionHighlights: o,
        detailHighlights: a
      } = i;
      if (r.iconPath) {
        const h = mee(this.themeService.getColorTheme().type) ? r.iconPath.dark : r.iconPath.light ?? r.iconPath.dark,
          p = Ae.revive(h);
        n.icon.className = "quick-input-list-icon", n.icon.style.backgroundImage = PE(p);
      } else n.icon.style.backgroundImage = "", n.icon.className = r.iconClass ? `quick-input-list-icon ${r.iconClass}` : "";
      let c;
      !i.saneTooltip && i.saneDescription && (c = {
        markdown: {
          value: uY(i.saneDescription),
          supportThemeIcons: !0
        },
        markdownNotSupportedFallback: i.saneDescription
      });
      const l = {
        matches: s || [],
        descriptionTitle: c,
        descriptionMatches: o || [],
        labelEscapeNewLines: !0
      };
      if (l.extraClasses = r.iconClasses, l.italic = r.italic, l.strikethrough = r.strikethrough, n.entry.classList.remove("quick-input-list-separator-as-item"), n.label.setLabel(i.saneLabel, i.saneDescription, l), n.keybinding.set(r.keybinding), i.saneDetail) {
        let h;
        i.saneTooltip || (h = {
          markdown: {
            value: uY(i.saneDetail),
            supportThemeIcons: !0
          },
          markdownNotSupportedFallback: i.saneDetail
        }), n.detail.element.style.display = "", n.detail.setLabel(i.saneDetail, void 0, {
          matches: a,
          title: h,
          labelEscapeNewLines: !0
        });
      } else n.detail.element.style.display = "none";
      i.separator?.label ? (n.separator.textContent = i.separator.label, n.separator.style.display = "", this.addItemWithSeparator(i)) : n.separator.style.display = "none", n.entry.classList.toggle("quick-input-list-separator-border", !!i.separator);
      const u = r.buttons;
      u && u.length ? (n.actionBar.push(u.map((h, p) => jJt(h, `id-${p}`, () => i.fireButtonTriggered({
        button: h,
        item: i.item
      }))), {
        icon: !0,
        label: !1
      }), n.entry.classList.add("has-actions")) : n.entry.classList.remove("has-actions");
    }
    disposeElement(e, t, n) {
      this.removeItemWithSeparator(e.element), super.disposeElement(e, t, n);
    }
    isItemWithSeparatorVisible(e) {
      return this._itemsWithSeparatorsFrequency.has(e);
    }
    addItemWithSeparator(e) {
      this._itemsWithSeparatorsFrequency.set(e, (this._itemsWithSeparatorsFrequency.get(e) || 0) + 1);
    }
    removeItemWithSeparator(e) {
      const t = this._itemsWithSeparatorsFrequency.get(e) || 0;
      t > 1 ? this._itemsWithSeparatorsFrequency.set(e, t - 1) : this._itemsWithSeparatorsFrequency.delete(e);
    }
  };
Ztn.ID = "quickpickitem", Ztn = re([C(1, Gr)], Ztn);
var g_m = class Heg extends Ega {
  constructor() {
    super(...arguments), this._visibleSeparatorsFrequency = new Map();
  }
  get templateId() {
    return Heg.ID;
  }
  get visibleSeparators() {
    return [...this._visibleSeparatorsFrequency.keys()];
  }
  isSeparatorVisible(t) {
    return this._visibleSeparatorsFrequency.has(t);
  }
  renderTemplate(t) {
    const n = super.renderTemplate(t);
    return n.checkbox.style.display = "none", n;
  }
  renderElement(t, n, i) {
    const r = t.element;
    i.element = r, r.element = i.entry ?? void 0, r.element.classList.toggle("focus-inside", !!r.focusInsideSeparator);
    const s = r.separator,
      {
        labelHighlights: o,
        descriptionHighlights: a
      } = r;
    i.icon.style.backgroundImage = "", i.icon.className = "";
    let c;
    !r.saneTooltip && r.saneDescription && (c = {
      markdown: {
        value: uY(r.saneDescription),
        supportThemeIcons: !0
      },
      markdownNotSupportedFallback: r.saneDescription
    });
    const l = {
      matches: o || [],
      descriptionTitle: c,
      descriptionMatches: a || [],
      labelEscapeNewLines: !0
    };
    i.entry.classList.add("quick-input-list-separator-as-item"), i.label.setLabel(r.saneLabel, r.saneDescription, l), i.separator.style.display = "none", i.entry.classList.add("quick-input-list-separator-border");
    const u = s.buttons;
    u && u.length ? (i.actionBar.push(u.map((h, p) => jJt(h, `id-${p}`, () => r.fireSeparatorButtonTriggered({
      button: h,
      separator: r.separator
    }))), {
      icon: !0,
      label: !1
    }), i.entry.classList.add("has-actions")) : i.entry.classList.remove("has-actions"), this.addSeparator(r);
  }
  disposeElement(t, n, i) {
    this.removeSeparator(t.element), this.isSeparatorVisible(t.element) || t.element.element?.classList.remove("focus-inside"), super.disposeElement(t, n, i);
  }
  addSeparator(t) {
    this._visibleSeparatorsFrequency.set(t, (this._visibleSeparatorsFrequency.get(t) || 0) + 1);
  }
  removeSeparator(t) {
    const n = this._visibleSeparatorsFrequency.get(t) || 0;
    n > 1 ? this._visibleSeparatorsFrequency.set(t, n - 1) : this._visibleSeparatorsFrequency.delete(t);
  }
};
g_m.ID = "quickpickseparator";
var f_m = g_m,
  v_m = class Weg extends Ega {
    renderTemplate(t) {
      const n = Object.create(null);
      n.toDisposeElement = new We(), n.toDisposeTemplate = new We(), n.entry = Ze(t, Kne(".quick-input-list-entry"));
      const i = Ze(n.entry, Kne("label.quick-input-list-label")),
        r = Ze(i, Kne(".quick-input-list-rows")),
        s = Ze(r, Kne(".quick-input-list-row"));
      return n.label = new oG(s, {
        supportHighlights: !0,
        supportDescriptionHighlights: !0,
        supportIcons: !0,
        hoverDelegate: this.hoverDelegate
      }), n.toDisposeTemplate.add(n.label), n;
    }
    get templateId() {
      return Weg.ID;
    }
    renderElement(t, n, i) {
      const r = t.element;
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
      if (i.label.setLabel(r.saneLabel, "", a), i.actionBar = new pm(i.entry, this.hoverDelegate ? {
        hoverDelegate: this.hoverDelegate
      } : void 0), i.actionBar.domNode.classList.add("quick-input-list-entry-action-bar"), i.toDisposeElement.add(i.actionBar), r.sectionHeader.shouldShowDividerAbove ? i.entry.classList.add("quick-input-list-section-header-divider-above") : i.entry.classList.remove("quick-input-list-section-header-divider-above"), r.sectionHeader.customRenderedDom) {
        i.entry.appendChild(r.sectionHeader.customRenderedDom.getDom()), i.toDisposeElement.add(r.sectionHeader.customRenderedDom.disposable), i.entry.classList.add("custom-rendered-dom");
        return;
      }
      i.entry.classList.remove("custom-rendered-dom");
    }
  };
v_m.ID = "quickpicksectionheader";
var __m = v_m,
  DQ = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.parent = e, this.hoverDelegate = t, this.linkOpenerDelegate = n, this.accessibilityService = s, this._onKeyDown = this._register(new be()), this.onKeyDown = this._onKeyDown.event, this._onLeave = this._register(new be()), this.onLeave = this._onLeave.event, this._visibleCountObservable = Qo("VisibleCount", 0), this.onChangedVisibleCount = It.fromObservable(this._visibleCountObservable, this._store), this._allVisibleCheckedObservable = Qo("AllVisibleChecked", !1), this.onChangedAllVisibleChecked = It.fromObservable(this._allVisibleCheckedObservable, this._store), this._checkedCountObservable = Qo("CheckedCount", 0), this.onChangedCheckedCount = It.fromObservable(this._checkedCountObservable, this._store), this._checkedElementsObservable = cYe({
        equalsFn: nh
      }, new Array()), this.onChangedCheckedElements = It.fromObservable(this._checkedElementsObservable, this._store), this._onButtonTriggered = this._register(new be()), this.onButtonTriggered = this._onButtonTriggered.event, this._onSeparatorButtonTriggered = this._register(new be()), this.onSeparatorButtonTriggered = this._onSeparatorButtonTriggered.event, this._onDidHoverItem = this._register(new be()), this.onDidHoverItem = this._onDidHoverItem.event, this._elementChecked = this._register(new be()), this._elementCheckedEventBufferer = new wFt(), this._hasCheckboxes = !1, this._inputElements = new Array(), this._elementTree = new Array(), this._itemElements = new Array(), this._elementDisposable = this._register(new We()), this._matchOnDescription = !1, this._matchOnDetail = !1, this._matchOnLabel = !0, this._matchOnLabelMode = "fuzzy", this._matchOnMeta = !0, this._sortByLabel = !0, this._shouldLoop = !0, this._container = Ze(this.parent, Kne(".quick-input-list")), this._separatorRenderer = new f_m(t), this._itemRenderer = r.createInstance(Ztn, t), this._sectionHeaderRenderer = r.createInstance(__m, t), this._tree = this._register(r.createInstance(XMe, "QuickInput", this._container, new QBS(), [this._itemRenderer, this._separatorRenderer, this._sectionHeaderRenderer], {
        filter: {
          filter(o) {
            return o.hidden ? bR.Hidden : o instanceof dRt ? bR.Recurse : (o instanceof hRt, bR.Visible);
          }
        },
        sorter: {
          compare: (o, a) => {
            if (!this.sortByLabel || !this._lastQueryString) return 0;
            const c = this._lastQueryString.toLowerCase();
            return t5S(o, a, c);
          }
        },
        accessibilityProvider: new JBS(),
        setRowLineHeight: !1,
        multipleSelectionSupport: !1,
        hideTwistiesOfChildlessElements: !0,
        renderIndentGuides: gvt.None,
        findWidgetEnabled: !1,
        indent: 0,
        horizontalScrolling: !1,
        allowNonCollapsibleParents: !0,
        alwaysConsumeMouseWheel: !0,
        itemGap: 3
      })), this._tree.getHTMLElement().id = i, this._registerListeners(), DQ.measureContainer.style.position = "absolute", DQ.measureContainer.style.visibility = "hidden", DQ.measureContainer.style.pointerEvents = "none", DQ.measureContainer.style.left = "-9999px", DQ.measureContainer.style.top = "-9999px", DQ.measureContainer.style.width = "auto", DQ.measureContainer.style.height = "auto", _C().body.appendChild(DQ.measureContainer);
    }
    get onDidChangeFocus() {
      return It.map(this._tree.onDidChangeFocus, e => e.elements.filter(t => t instanceof x9).map(t => t.item), this._store);
    }
    get onDidChangeSelection() {
      return It.map(this._tree.onDidChangeSelection, e => ({
        items: e.elements.filter(t => t instanceof x9).map(t => t.item),
        event: e.browserEvent
      }), this._store);
    }
    get displayed() {
      return this._container.style.display !== "none";
    }
    set displayed(e) {
      this._container.style.display = e ? "flex" : "none";
    }
    get scrollTop() {
      return this._tree.scrollTop;
    }
    set scrollTop(e) {
      this._tree.scrollTop = e;
    }
    get ariaLabel() {
      return this._tree.ariaLabel;
    }
    set ariaLabel(e) {
      this._tree.ariaLabel = e ?? "";
    }
    set enabled(e) {
      this._tree.getHTMLElement().style.pointerEvents = e ? "" : "none";
    }
    get matchOnDescription() {
      return this._matchOnDescription;
    }
    set matchOnDescription(e) {
      this._matchOnDescription = e;
    }
    get matchOnDetail() {
      return this._matchOnDetail;
    }
    set matchOnDetail(e) {
      this._matchOnDetail = e;
    }
    get matchOnLabel() {
      return this._matchOnLabel;
    }
    set matchOnLabel(e) {
      this._matchOnLabel = e;
    }
    get matchOnLabelMode() {
      return this._matchOnLabelMode;
    }
    set matchOnLabelMode(e) {
      this._matchOnLabelMode = e;
    }
    get matchOnMeta() {
      return this._matchOnMeta;
    }
    set matchOnMeta(e) {
      this._matchOnMeta = e;
    }
    get sortByLabel() {
      return this._sortByLabel;
    }
    set sortByLabel(e) {
      this._sortByLabel = e;
    }
    get shouldLoop() {
      return this._shouldLoop;
    }
    set shouldLoop(e) {
      this._shouldLoop = e;
    }
    _registerListeners() {
      this._registerOnKeyDown(), this._registerOnContainerClick(), this._registerOnMouseMiddleClick(), this._registerOnTreeModelChanged(), this._registerOnElementChecked(), this._registerOnContextMenu(), this._registerHoverListeners(), this._registerSelectionChangeListener(), this._registerSeparatorActionShowingListeners();
    }
    _registerOnKeyDown() {
      this._register(this._tree.onKeyDown(e => {
        const t = new Cu(e);
        switch (t.keyCode) {
          case ve.Space:
            this.toggleCheckbox();
            break;
        }
        this._onKeyDown.fire(t);
      }));
    }
    _registerOnContainerClick() {
      this._register(Yt(this._container, On.CLICK, e => {
        (e.x || e.y) && this._onLeave.fire();
      }));
    }
    _registerOnMouseMiddleClick() {
      this._register(Yt(this._container, On.AUXCLICK, e => {
        e.button === 1 && this._onLeave.fire();
      }));
    }
    _registerOnTreeModelChanged() {
      this._register(this._tree.onDidChangeModel(() => {
        const e = this._itemElements.filter(t => !t.hidden).length;
        this._visibleCountObservable.set(e, void 0), this._hasCheckboxes && this._updateCheckedObservables();
      }));
    }
    _registerOnElementChecked() {
      this._register(this._elementCheckedEventBufferer.wrapEvent(this._elementChecked.event, (e, t) => t)(e => this._updateCheckedObservables()));
    }
    _registerOnContextMenu() {
      this._register(this._tree.onContextMenu(e => {
        e.element && (e.browserEvent.preventDefault(), this._tree.setSelection([e.element]));
      }));
    }
    _registerHoverListeners() {
      const e = this._register(new qO(typeof this.hoverDelegate.delay == "function" ? this.hoverDelegate.delay() : this.hoverDelegate.delay));
      this._register(this._tree.onMouseOver(async t => {
        if (i$c(t.browserEvent.target)) {
          e.cancel(), this._onDidHoverItem.fire(void 0);
          return;
        }
        if (!(!i$c(t.browserEvent.relatedTarget) && lw(t.browserEvent.relatedTarget, t.element?.element))) try {
          await e.trigger(async () => {
            t.element instanceof x9 && (this.showHover(t.element), this._onDidHoverItem.fire(t.element.item));
          });
        } catch (n) {
          if (!Ia(n)) throw n;
        }
      })), this._register(this._tree.onMouseOut(t => {
        lw(t.browserEvent.relatedTarget, t.element?.element) || (e.cancel(), this._onDidHoverItem.fire(void 0));
      }));
    }
    _registerSeparatorActionShowingListeners() {
      this._register(this._tree.onDidChangeFocus(e => {
        const t = e.elements[0] ? this._tree.getParentElement(e.elements[0]) : null;
        for (const n of this._separatorRenderer.visibleSeparators) {
          const i = n === t;
          !!(n.focusInsideSeparator & 2) !== i && (i ? n.focusInsideSeparator |= 2 : n.focusInsideSeparator &= -3, this._tree.rerender(n));
        }
      })), this._register(this._tree.onMouseOver(e => {
        const t = e.element ? this._tree.getParentElement(e.element) : null;
        for (const n of this._separatorRenderer.visibleSeparators) {
          if (n !== t) continue;
          !!(n.focusInsideSeparator & 1) || (n.focusInsideSeparator |= 1, this._tree.rerender(n));
        }
      })), this._register(this._tree.onMouseOut(e => {
        const t = e.element ? this._tree.getParentElement(e.element) : null;
        for (const n of this._separatorRenderer.visibleSeparators) {
          if (n !== t) continue;
          !!(n.focusInsideSeparator & 1) && (n.focusInsideSeparator &= -2, this._tree.rerender(n));
        }
      }));
    }
    _registerSelectionChangeListener() {
      this._register(this._tree.onDidChangeSelection(e => {
        const t = e.elements.filter(n => n instanceof x9);
        if (t.length !== e.elements.length) {
          if (e.elements.length === 1) {
            if (e.elements[0] instanceof dRt) this._tree.setFocus([e.elements[0].children[0]]), this._tree.reveal(e.elements[0], 0);else if (e.elements[0] instanceof hRt) {
              const n = this._elementTree.indexOf(e.elements[0]);
              if (n >= 0 && n < this._elementTree.length - 1) {
                for (let i = n + 1; i < this._elementTree.length; i++) if (this._elementTree[i] instanceof x9) {
                  this._tree.setFocus([this._elementTree[i]]), this._tree.reveal(this._elementTree[i]);
                  break;
                }
              }
            }
          }
          this._tree.setSelection(t);
        }
      }));
    }
    setAllVisibleChecked(e) {
      this._elementCheckedEventBufferer.bufferEvents(() => {
        this._itemElements.forEach(t => {
          !t.hidden && !t.checkboxDisabled && t.item.pickable !== !1 && (t.checked = e);
        });
      });
    }
    setElements(e) {
      this._elementDisposable.clear(), this._lastQueryString = void 0, this._inputElements = e, this._hasCheckboxes = this.parent.classList.contains("show-checkboxes");
      let t;
      this._itemElements = new Array(), this._elementTree = e.reduce((n, i, r) => {
        let s;
        if (i.type === "separator") {
          if (!i.buttons) return n;
          t = new dRt(r, o => this._onSeparatorButtonTriggered.fire(o), i), s = t;
        } else if (i.type === "section") t = void 0, s = new hRt(r, i);else {
          const o = r > 0 ? e[r - 1] : void 0;
          let a;
          o && o.type === "separator" && !o.buttons && (t = void 0, a = o);
          const c = new x9(r, this._hasCheckboxes, l => this._onButtonTriggered.fire(l), this._elementChecked, i, a);
          if (this._itemElements.push(c), t) return t.children.push(c), n;
          s = c;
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
    setFocusedElements(e) {
      const t = e.map(n => this._itemElements.find(i => i.item === n)).filter(n => !!n).filter(n => !n.hidden);
      if (this._tree.setFocus(t), e.length > 0) {
        const n = this._tree.getFocus()[0];
        n && this._tree.reveal(n);
      }
    }
    getActiveDescendant() {
      return this._tree.getHTMLElement().getAttribute("aria-activedescendant");
    }
    setSelectedElements(e) {
      const t = e.map(n => this._itemElements.find(i => i.item === n)).filter(n => !!n);
      this._tree.setSelection(t);
    }
    getCheckedElements() {
      return this._itemElements.filter(e => e.checked).map(e => e.item);
    }
    setCheckedElements(e) {
      this._elementCheckedEventBufferer.bufferEvents(() => {
        const t = new Set();
        for (const n of e) t.add(n);
        for (const n of this._itemElements) n.checked = t.has(n.item);
      });
    }
    focus(e) {
      if (this._itemElements.length) switch (e === g1.Second && this._itemElements.length < 2 && (e = g1.First), e) {
        case g1.First:
          this._tree.scrollTop = 0, this._tree.focusFirst(void 0, t => t.element instanceof x9);
          break;
        case g1.Second:
          {
            this._tree.scrollTop = 0;
            let t = !1;
            this._tree.focusFirst(void 0, n => n.element instanceof x9 ? t ? !0 : (t = !t, !1) : !1);
            break;
          }
        case g1.Last:
          this._tree.scrollTop = this._tree.scrollHeight, this._tree.focusLast(void 0, t => t.element instanceof x9);
          break;
        case g1.Next:
          {
            const t = this._tree.getFocus();
            this._tree.focusNext(void 0, this._shouldLoop, void 0, i => i.element instanceof x9 ? (this._tree.reveal(i.element), !0) : !1);
            const n = this._tree.getFocus();
            t.length && t[0] === n[0] && this._onLeave.fire();
            break;
          }
        case g1.Previous:
          {
            const t = this._tree.getFocus();
            this._tree.focusPrevious(void 0, this._shouldLoop, void 0, i => {
              if (!(i.element instanceof x9)) return !1;
              const r = this._tree.getParentElement(i.element);
              return r === null || r.children[0] !== i.element ? this._tree.reveal(i.element) : this._tree.reveal(r), !0;
            });
            const n = this._tree.getFocus();
            t.length && t[0] === n[0] && this._onLeave.fire();
            break;
          }
        case g1.NextPage:
          this._tree.focusNextPage(void 0, t => t.element instanceof x9 ? (this._tree.reveal(t.element), !0) : !1);
          break;
        case g1.PreviousPage:
          this._tree.focusPreviousPage(void 0, t => {
            if (!(t.element instanceof x9)) return !1;
            const n = this._tree.getParentElement(t.element);
            return n === null || n.children[0] !== t.element ? this._tree.reveal(t.element) : this._tree.reveal(n), !0;
          });
          break;
        case g1.NextSeparator:
          {
            let t = !1;
            const n = this._tree.getFocus()[0];
            this._tree.focusNext(void 0, !0, void 0, r => {
              if (t) return !0;
              if (r.element instanceof dRt) t = !0, this._separatorRenderer.isSeparatorVisible(r.element) ? this._tree.reveal(r.element.children[0]) : this._tree.reveal(r.element, 0);else if (r.element instanceof x9) {
                if (r.element.separator) return this._itemRenderer.isItemWithSeparatorVisible(r.element) ? this._tree.reveal(r.element) : this._tree.reveal(r.element, 0), !0;
                if (r.element === this._elementTree[0]) return this._tree.reveal(r.element, 0), !0;
              }
              return !1;
            });
            const i = this._tree.getFocus()[0];
            n === i && (this._tree.scrollTop = this._tree.scrollHeight, this._tree.focusLast(void 0, r => r.element instanceof x9));
            break;
          }
        case g1.PreviousSeparator:
          {
            let t,
              n = !!this._tree.getFocus()[0]?.separator;
            this._tree.focusPrevious(void 0, !0, void 0, i => {
              if (i.element instanceof dRt) n ? t || (this._separatorRenderer.isSeparatorVisible(i.element) ? this._tree.reveal(i.element) : this._tree.reveal(i.element, 0), t = i.element.children[0]) : n = !0;else if (i.element instanceof x9 && !t) {
                if (i.element.separator) this._itemRenderer.isItemWithSeparatorVisible(i.element) ? this._tree.reveal(i.element) : this._tree.reveal(i.element, 0), t = i.element;else if (i.element === this._elementTree[0]) return this._tree.reveal(i.element, 0), !0;
              }
              return !1;
            }), t && this._tree.setFocus([t]);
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
    layout(e) {
      this._tree.getHTMLElement().style.maxHeight = e ? `${Math.floor(e / 44) * 44 + 6}px` : "", this._tree.layout();
    }
    filter(e) {
      if (this._lastQueryString = e, !(this._sortByLabel || this._matchOnLabel || this._matchOnDescription || this._matchOnDetail)) return this._tree.layout(), !1;
      const t = e;
      if (e = e.trim(), !e || !(this.matchOnLabel || this.matchOnDescription || this.matchOnDetail)) this._itemElements.forEach(n => {
        n.labelHighlights = void 0, n.descriptionHighlights = void 0, n.detailHighlights = void 0, n.hidden = !1;
        const i = n.index && this._inputElements[n.index - 1];
        n.item && (n.separator = i && i.type === "separator" && !i.buttons ? i : void 0);
      });else {
        let n;
        if (this._itemElements.forEach(i => {
          let r;
          this.matchOnLabelMode === "fuzzy" ? r = this.matchOnLabel ? b0i(e, C5t(i.saneLabel)) ?? void 0 : void 0 : r = this.matchOnLabel ? e5S(t, C5t(i.saneLabel)) ?? void 0 : void 0;
          const s = this.matchOnDescription ? b0i(e, C5t(i.saneDescription || "")) ?? void 0 : void 0,
            o = this.matchOnDetail ? b0i(e, C5t(i.saneDetail || "")) ?? void 0 : void 0;
          if (r || s || o ? (i.labelHighlights = r, i.descriptionHighlights = s, i.detailHighlights = o, i.hidden = !1) : (i.labelHighlights = void 0, i.descriptionHighlights = void 0, i.detailHighlights = void 0, i.hidden = i.item ? !i.item.alwaysShow : !0), i.item ? i.separator = void 0 : i.separator && (i.hidden = !0), !this.sortByLabel) {
            const a = i.index && this._inputElements[i.index - 1] || void 0;
            a?.type === "separator" && !a.buttons && (n = a), n && !i.hidden && (i.separator = n, n = void 0);
          }
        }), e) {
          const i = new Set();
          let r = null;
          for (let s = 0; s < this._elementTree.length; s++) {
            const o = this._elementTree[s];
            o instanceof hRt ? r = s : o instanceof x9 && !o.hidden && r !== null && i.add(r);
          }
          for (const s of i) {
            const o = this._elementTree[s];
            o instanceof hRt && (o.hidden = !1);
          }
        }
      }
      return this._setElementsToTree(this._sortByLabel && e ? this._itemElements : this._elementTree), this._tree.layout(), !0;
    }
    toggleCheckbox() {
      this._elementCheckedEventBufferer.bufferEvents(() => {
        const e = this._tree.getFocus().filter(n => n instanceof x9),
          t = this._allVisibleChecked(e);
        for (const n of e) n.checkboxDisabled || (n.checked = !t);
      });
    }
    style(e) {
      this._tree.style(e);
    }
    toggleHover() {
      const e = this._tree.getFocus()[0];
      if (!e?.saneTooltip || !(e instanceof x9)) return;
      this._lastHover && !this._lastHover.isDisposed && (this.hoverDelegate.onDidHideHover?.(), this._lastHover?.dispose()), this.showHover(e);
      const t = new We();
      t.add(this._tree.onDidChangeFocus(n => {
        n.elements[0] instanceof x9 && this.showHover(n.elements[0]);
      })), this._lastHover && t.add(this._lastHover), this._elementDisposable.add(t);
    }
    _setElementsToTree(e) {
      const t = new Array();
      for (const n of e) n instanceof dRt ? t.push({
        element: n,
        collapsible: !1,
        collapsed: !1,
        children: n.children.map(i => ({
          element: i,
          collapsible: !1,
          collapsed: !1
        }))
      }) : t.push({
        element: n,
        collapsible: !1,
        collapsed: !1
      });
      this._tree.setChildren(null, t);
    }
    _allVisibleChecked(e, t = !0) {
      for (let n = 0, i = e.length; n < i; n++) {
        const r = e[n];
        if (!r.hidden && r.item.pickable !== !1) if (r.checked) t = !0;else return !1;
      }
      return t;
    }
    _updateCheckedObservables() {
      Gh(e => {
        this._allVisibleCheckedObservable.set(this._allVisibleChecked(this._itemElements, !1), e);
        const t = this._itemElements.filter(n => n.checked).length;
        this._checkedCountObservable.set(t, e), this._checkedElementsObservable.set(this.getCheckedElements(), e);
      });
    }
    showHover(e) {
      this._lastHover && !this._lastHover.isDisposed && (this.hoverDelegate.onDidHideHover?.(), this._lastHover?.dispose()), !(!e.element || !e.saneTooltip) && (this._lastHover = this.hoverDelegate.showHover({
        content: e.saneTooltip,
        target: e.element,
        linkHandler: t => {
          this.linkOpenerDelegate(t);
        },
        appearance: {
          showPointer: !0
        },
        container: this._container,
        position: {
          hoverPosition: Al.RIGHT
        }
      }, !1));
    }
    getItemElement(e) {
      return this._itemElements.find(n => n.item === e)?.element;
    }
  };
DQ.measureContainer = _C().createElement("div"), re([Po], DQ.prototype, "onDidChangeFocus", null), re([Po], DQ.prototype, "onDidChangeSelection", null), DQ = re([C(4, wt), C(5, Cm)], DQ);
function e5S(e, t) {
  const {
    text: n,
    iconOffsets: i
  } = t;
  if (!i || i.length === 0) return b_m(e, n);
  const r = J5e(n, " "),
    s = n.length - r.length,
    o = b_m(e, r);
  if (o) for (const a of o) {
    const c = i[a.start + s] + s;
    a.start += c, a.end += c;
  }
  return o;
}
function b_m(e, t) {
  const n = t.toLowerCase().indexOf(e.toLowerCase());
  return n !== -1 ? [{
    start: n,
    end: n + e.length
  }] : null;
}
function t5S(e, t, n) {
  const i = e.labelHighlights || [],
    r = t.labelHighlights || [];
  return i.length && !r.length ? -1 : !i.length && r.length ? 1 : i.length === 0 && r.length === 0 ? 0 : qZi(e.saneSortLabel, t.saneSortLabel, n);
}
dn(), I(), Hr(), qn(), ut(), dn(), sf(), ob(), tc();
var y_m = {
  weight: 200,
  when: he.and(he.equals(XGp, "quickPick"), GRy),
  metadata: {
    description: k(2200, null)
  }
};
function PQ(e, t = {}) {
  rs.registerCommandAndKeybindingRule({
    ...y_m,
    ...e,
    secondary: n5S(e.primary, e.secondary ?? [], t)
  });
}
var mzn = Di ? Me.WinCtrl : Me.CtrlCmd;