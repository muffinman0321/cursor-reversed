var rGE = class extends Wci {
    constructor() {
      super(...arguments), this._checked = !1;
    }
    set checked(t) {
      this._checked !== t && (this._checked = t, this.updateChecked());
    }
    updateChecked() {
      this.element && this.element.classList.toggle("checked", this._checked);
    }
    render(t) {
      super.render(t), this.updateChecked();
    }
  },
  cjc = class extends S4 {
    constructor(t, e, n, i, r) {
      super(), this.options = t, this.instantiationService = e, this.contextViewService = n, this.keybindingService = r, this._onDidChangeFilterText = this._register(new Ze()), this.onDidChangeFilterText = this._onDidChangeFilterText.event, this.isMoreFiltersChecked = !1, this.delayedFilterUpdate = new OI(300), this._register(On(() => this.delayedFilterUpdate.cancel())), t.focusContextKey && (this.focusContextKey = new pn(t.focusContextKey, !1).bindTo(i)), this.element = wi(".viewpane-filter"), [this.filterInputBox, this.focusTracker] = this.createInput(this.element), this._register(this.filterInputBox), this._register(this.focusTracker);
      const s = gr(this.element, wi(".viewpane-filter-controls"));
      this.filterBadge = this.createBadge(s), this.toolbar = this._register(this.createToolBar(s)), this.adjustInputBox();
    }
    get onDidFocus() {
      return this.focusTracker.onDidFocus;
    }
    get onDidBlur() {
      return this.focusTracker.onDidBlur;
    }
    hasFocus() {
      return this.filterInputBox.hasFocus();
    }
    focus() {
      this.filterInputBox.focus();
    }
    blur() {
      this.filterInputBox.blur();
    }
    updateBadge(t) {
      this.filterBadge.classList.toggle("hidden", !t), this.filterBadge.textContent = t || "", this.adjustInputBox();
    }
    setFilterText(t) {
      this.filterInputBox.value = t;
    }
    getFilterText() {
      return this.filterInputBox.value;
    }
    getHistory() {
      return this.filterInputBox.getHistory();
    }
    layout(t) {
      this.element.parentElement?.classList.toggle("grow", t > 700), this.element.classList.toggle("small", t < 400), this.adjustInputBox(), this.lastWidth = t;
    }
    relayout() {
      this.lastWidth && this.layout(this.lastWidth);
    }
    checkMoreFilters(t) {
      this.isMoreFiltersChecked = t, this.moreFiltersActionViewItem && (this.moreFiltersActionViewItem.checked = t);
    }
    createInput(t) {
      const e = this.options.history || [],
        n = this._register(this.instantiationService.createInstance(u0i, t, this.contextViewService, {
          placeholder: this.options.placeholder,
          ariaLabel: this.options.ariaLabel,
          history: new Set(e),
          showHistoryHint: () => p0i(this.keybindingService),
          inputBoxStyles: gRe
        }));
      this.options.text && (n.value = this.options.text), this._register(n.onDidChange(r => this.delayedFilterUpdate.trigger(() => this.onDidInputChange(n)))), this._register(X0(n.inputElement, Mr.KEY_DOWN, r => this.onInputKeyDown(r, n))), this._register(X0(t, Mr.KEY_DOWN, this.handleKeyboardEvent)), this._register(X0(t, Mr.KEY_UP, this.handleKeyboardEvent)), this._register(X0(n.inputElement, Mr.CLICK, r => {
        r.stopPropagation(), r.preventDefault();
      }));
      const i = this._register(U3(n.inputElement));
      return this.focusContextKey && (this._register(i.onDidFocus(() => this.focusContextKey.set(!0))), this._register(i.onDidBlur(() => this.focusContextKey.set(!1))), this._register(On(() => this.focusContextKey.reset()))), [n, i];
    }
    createBadge(t) {
      const e = gr(t, wi(".viewpane-filter-badge.hidden"));
      return e.style.backgroundColor = tl(hnt), e.style.color = tl(Aai), e.style.border = `1px solid ${tl(Id)}`, e;
    }
    createToolBar(t) {
      return this.instantiationService.createInstance(Q1t, t, zkb, {
        hiddenItemStrategy: -1,
        actionViewItemProvider: (e, n) => {
          if (e instanceof mZ && e.item.submenu.id === ljc.id) return this.moreFiltersActionViewItem = this.instantiationService.createInstance(rGE, e, n), this.moreFiltersActionViewItem.checked = this.isMoreFiltersChecked, this.moreFiltersActionViewItem;
        }
      });
    }
    onDidInputChange(t) {
      t.addToHistory(), this._onDidChangeFilterText.fire(t.value);
    }
    adjustInputBox() {
      this.filterInputBox.inputElement.style.paddingRight = this.element.classList.contains("small") || this.filterBadge.classList.contains("hidden") ? "25px" : "150px";
    }
    handleKeyboardEvent(t) {
      (t.equals(Xe.Space) || t.equals(Xe.LeftArrow) || t.equals(Xe.RightArrow) || t.equals(Xe.Home) || t.equals(Xe.End)) && t.stopPropagation();
    }
    onInputKeyDown(t, e) {
      let n = !1;
      t.equals(Xe.Tab) && !this.toolbar.isEmpty() && (this.toolbar.focus(), n = !0), n && (t.stopPropagation(), t.preventDefault());
    }
  };
cjc = Ae([F(1, _n), F(2, XN), F(3, Dr), F(4, Nl)], cjc), xz(), IW(), pM(), ba(), lR(), jp(), f1(), L2(), AW();
var Vkb = (t => (t[t.Default = 0] = "Default", t[t.WhenExpanded = 1] = "WhenExpanded", t[t.Always = 2] = "Always", t))(Vkb || {}),
  ujc = new rl("viewpane.action.filter"),
  sGE = Xa("view-pane-container-expanded", yt.chevronDown, D(4006, null)),
  oGE = Xa("view-pane-container-collapsed", yt.chevronRight, D(4007, null)),
  Kkb = Ui.as(uC.ViewsRegistry),
  djc = class {
    constructor(t, e, n, i, r, s) {
      this.container = t, this.delegate = e, this.instantiationService = n, this.openerService = i, this.contextKeyService = r, this.items = [], this._enabled = !1, this.disposables = new Pt(), this.enabledDisposables = this.disposables.add(new Pt()), this.renderDisposables = this.disposables.add(new Pt()), this.disposables.add(sn.runAndSubscribe(this.delegate.onDidChangeViewWelcomeState, () => this.onDidChangeViewWelcomeState())), this.disposables.add(s.onWillShutdown(() => this.dispose()));
    }
    get enabled() {
      return this._enabled;
    }
    layout(t, e) {
      this._enabled && (this.element.style.height = `${t}px`, this.element.style.width = `${e}px`, this.element.classList.toggle("wide", e > 640), this.scrollableElement.scanDomNode());
    }
    focus() {
      this._enabled && this.element.focus();
    }
    onDidChangeViewWelcomeState() {
      const t = this.delegate.shouldShowWelcome();
      if (this._enabled === t) return;
      if (this._enabled = t, !t) {
        this.enabledDisposables.clear();
        return;
      }
      this.container.classList.add("welcome");
      const e = gr(this.container, wi(".welcome-view"));
      this.element = wi(".welcome-view-content", {
        tabIndex: 0
      }), this.scrollableElement = new f0e(this.element, {
        alwaysConsumeMouseWheel: !0,
        horizontal: oO.Hidden,
        vertical: oO.Visible
      }), gr(e, this.scrollableElement.getDomNode()), this.enabledDisposables.add(On(() => {
        this.container.classList.remove("welcome"), this.scrollableElement.dispose(), e.remove(), this.scrollableElement = void 0, this.element = void 0;
      })), this.contextKeyService.onDidChangeContext(this.onDidChangeContext, this, this.enabledDisposables), sn.chain(Kkb.onDidChangeViewWelcomeContent, n => n.filter(i => i === this.delegate.id))(this.onDidChangeViewWelcomeContent, this, this.enabledDisposables), this.onDidChangeViewWelcomeContent();
    }
    onDidChangeViewWelcomeContent() {
      const t = Kkb.getViewWelcomeContent(this.delegate.id);
      this.items = [];
      for (const e of t) if (e.when === "default") this.defaultItem = {
        descriptor: e,
        visible: !0
      };else {
        const n = e.when ? this.contextKeyService.contextMatchesRules(e.when) : !0;
        this.items.push({
          descriptor: e,
          visible: n
        });
      }
      this.render();
    }
    onDidChangeContext() {
      let t = !1;
      for (const e of this.items) {
        if (!e.descriptor.when || e.descriptor.when === "default") continue;
        const n = this.contextKeyService.contextMatchesRules(e.descriptor.when);
        e.visible !== n && (e.visible = n, t = !0);
      }
      t && this.render();
    }
    render() {
      this.renderDisposables.clear(), this.element.innerText = "";
      const t = this.getContentDescriptors();
      if (t.length === 0) {
        this.container.classList.remove("welcome"), this.scrollableElement.scanDomNode();
        return;
      }
      let e = 0;
      for (const {
        content: n,
        precondition: i,
        renderSecondaryButtons: r
      } of t) {
        const s = n.split(`
`);
        for (let o of s) {
          if (o = o.trim(), !o) continue;
          const a = lNi(o);
          if (a.nodes.length === 1 && typeof a.nodes[0] != "string") {
            const l = a.nodes[0],
              c = gr(this.element, wi(".button-container")),
              u = new yRe(c, {
                title: l.title,
                supportIcons: !0,
                secondary: !!(r && e > 0),
                ...X1t
              });
            if (u.label = l.label, u.onDidClick(d => {
              this.openerService.open(l.href, {
                allowCommands: !0
              });
            }, null, this.renderDisposables), this.renderDisposables.add(u), e++, i) {
              const d = () => u.enabled = this.contextKeyService.contextMatchesRules(i);
              d();
              const h = new Set(i.keys());
              sn.filter(this.contextKeyService.onDidChangeContext, f => f.affectsSome(h))(d, null, this.renderDisposables);
            }
          } else {
            const l = gr(this.element, wi("p"));
            for (const c of a.nodes) if (typeof c == "string") gr(l, ...O6(c));else {
              const u = this.renderDisposables.add(this.instantiationService.createInstance(Dqi, l, c, {}));
              if (i && c.href.startsWith("command:")) {
                const d = () => u.enabled = this.contextKeyService.contextMatchesRules(i);
                d();
                const h = new Set(i.keys());
                sn.filter(this.contextKeyService.onDidChangeContext, f => f.affectsSome(h))(d, null, this.renderDisposables);
              }
            }
          }
        }
      }
      this.container.classList.add("welcome"), this.scrollableElement.scanDomNode();
    }
    getContentDescriptors() {
      const t = this.items.filter(e => e.visible);
      return t.length === 0 && this.defaultItem ? [this.defaultItem.descriptor] : t.map(e => e.descriptor);
    }
    dispose() {
      this.disposables.dispose();
    }
  };
djc = Ae([F(2, _n), F(3, oc), F(4, Dr), F(5, Cp)], djc);
var lQe = class extends eGE {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    super({
      ...t,
      orientation: s.getViewLocationById(t.id) === 1 ? D_.HORIZONTAL : D_.VERTICAL
    }), this.keybindingService = e, this.contextMenuService = n, this.configurationService = i, this.contextKeyService = r, this.viewDescriptorService = s, this.instantiationService = o, this.openerService = a, this.themeService = l, this.hoverService = c, this.accessibleViewInformationService = u, this._onDidFocus = this._register(new Ze()), this.onDidFocus = this._onDidFocus.event, this._onDidBlur = this._register(new Ze()), this.onDidBlur = this._onDidBlur.event, this._onDidChangeBodyVisibility = this._register(new Ze()), this.onDidChangeBodyVisibility = this._onDidChangeBodyVisibility.event, this._onDidChangeTitleArea = this._register(new Ze()), this.onDidChangeTitleArea = this._onDidChangeTitleArea.event, this._onDidChangeViewWelcomeState = this._register(new Ze()), this.onDidChangeViewWelcomeState = this._onDidChangeViewWelcomeState.event, this._isVisible = !1, this.headerActionViewItems = this._register(new ua()), this._renderListeners = this._register(new Pt()), this._headerListeners = this._register(new Pt()), this._isAlone = !1, this._isNaturallyExpanded = !1, this.id = t.id, this._title = t.title, this._titleDescription = t.titleDescription, this._singleViewPaneContainerTitle = t.singleViewPaneContainerTitle, this.showActions = t.showActions ?? 0, this.scopedContextKeyService = this._register(r.createScoped(this.element)), this.scopedContextKeyService.createKey("view", this.id);
    const d = this.scopedContextKeyService.createKey("viewLocation", hVt(s.getViewLocationById(this.id)));
    this._register(sn.filter(s.onDidChangeLocation, p => p.views.some(f => f.id === this.id))(() => d.set(hVt(s.getViewLocationById(this.id)))));
    const h = this._register(this.instantiationService.createChild(new EW([Dr, this.scopedContextKeyService])));
    this.menuActions = this._register(h.createInstance(TUn, t.titleMenuId ?? Nt.ViewTitle, Nt.ViewTitleContext, {
      shouldForwardArgs: !t.donotForwardArgs,
      renderShortTitle: !0
    })), this._register(this.menuActions.onDidChange(() => this.updateActions()));
  }
  get title() {
    return this._title;
  }
  get titleDescription() {
    return this._titleDescription;
  }
  get singleViewPaneContainerTitle() {
    return this._singleViewPaneContainerTitle;
  }
  get headerVisible() {
    return super.headerVisible;
  }
  set headerVisible(t) {
    super.headerVisible = t, this.element.classList.toggle("merged-header", !t);
  }
  setVisible(t) {
    this._isVisible !== t && (this._isVisible = t, this.isExpanded() && this._onDidChangeBodyVisibility.fire(t));
  }
  isVisible() {
    return this._isVisible;
  }
  isBodyVisible() {
    return this._isVisible && this.isExpanded();
  }
  setExpanded(t) {
    this.isAlone() && (t = !0);
    const e = super.setExpanded(t);
    return e && this._onDidChangeBodyVisibility.fire(t), this.updateTwistyIcon(), e;
  }
  setIsAlone(t) {
    const e = this._isAlone;
    t && !e && (this._isNaturallyExpanded = this._expanded), t && this.setExpanded(!0), this._isAlone = t, e && !t && this.setExpanded(this._isNaturallyExpanded), this.updateTwistyIcon();
  }
  isAlone() {
    return this._isAlone;
  }
  render() {
    super.render(), this._renderListeners.clear();
    const t = U3(this.element);
    this._register(t), this._renderListeners.add(t.onDidFocus(() => this._onDidFocus.fire())), this._renderListeners.add(t.onDidBlur(() => this._onDidBlur.fire()));
  }
  renderHeader(t) {
    this._headerListeners.clear(), this.headerContainer = t, this.twistiesContainer = gr(t, wi(`.twisties-container-in-view-pane-header.twisty-container${ni.asCSSSelector(this.getTwistyIcon(this.isExpanded()))}`)), this.updateTwistyIcon(), this.renderHeaderTitle(t, this.title);
    const e = gr(t, wi(".actions"));
    e.classList.toggle("show-always", this.showActions === 2), e.classList.toggle("show-expanded", this.showActions === 1), this.toolbar = this.instantiationService.createInstance(Soe, e, {
      orientation: hM.HORIZONTAL,
      actionViewItemProvider: (r, s) => {
        const o = this.createActionViewItem(r, s);
        return o && this.headerActionViewItems.set(o.action.id, o), o;
      },
      ariaLabel: D(4008, null, this.title),
      getKeyBinding: r => this.keybindingService.lookupKeybinding(r.id),
      renderDropdownAsChildElement: !0,
      actionRunner: this.getActionRunner(),
      resetMenu: this.menuActions.menuId
    }), this._register(this.toolbar), this.setActions(), this._headerListeners.add(si(e, Mr.CLICK, r => r.preventDefault()));
    const n = this.viewDescriptorService.getViewContainerByViewId(this.id);
    n ? this._headerListeners.add(this.viewDescriptorService.getViewContainerModel(n).onDidChangeContainerInfo(({
      title: r
    }) => this.updateTitle(this.title))) : console.error(`View container model not found for view ${this.id}`);
    const i = sn.filter(this.configurationService.onDidChangeConfiguration, r => r.affectsConfiguration(lQe.AlwaysShowActionsConfig));
    this._register(i(this.updateActionsVisibility, this)), this.updateActionsVisibility();
  }
  updateHeader() {
    super.updateHeader(), this.updateTwistyIcon();
  }
  getTwistyIcon(t) {
    return t ? sGE : oGE;
  }
  updateTwistyIcon() {
    this.twistiesContainer && (!this.isAlone() || this.configurationService.getValue(Nbt) === "vertical" ? (this.twistiesContainer.style.width = "", this.twistiesContainer.style.height = "", this.twistiesContainer.classList.remove(...ni.asClassNameArray(this.getTwistyIcon(!this._expanded))), this.twistiesContainer.classList.add(...ni.asClassNameArray(this.getTwistyIcon(this._expanded)))) : (this.twistiesContainer.style.width = "10px", this.twistiesContainer.style.height = "10px", this.twistiesContainer.classList.remove(...ni.asClassNameArray(this.getTwistyIcon(!this._expanded))), this.twistiesContainer.classList.remove(...ni.asClassNameArray(this.getTwistyIcon(this._expanded)))));
  }
  style(t) {
    super.style(t);
    const e = this.getIcon();
    if (this.iconContainer) {
      const n = SHe(t.headerForeground, tl(V_));
      st.isUri(e) ? (this.iconContainer.style.backgroundColor = n, this.iconContainer.style.color = "") : (this.iconContainer.style.color = n, this.iconContainer.style.backgroundColor = "");
    }
  }
  getIcon() {
    return this.viewDescriptorService.getViewDescriptorById(this.id)?.containerIcon || bss;
  }
  renderHeaderTitle(t, e) {
    this.iconContainer = gr(t, wi(".icon", void 0));
    const n = this.getIcon();
    let i;
    if (st.isUri(n)) {
      i = `view-${this.id.replace(/[\.\:]/g, "-")}`;
      const s = `.pane-header .icon.${i}`;
      soe(s, `
				mask: ${Iz(n)} no-repeat 50% 50%;
				mask-size: 24px;
				-webkit-mask: ${Iz(n)} no-repeat 50% 50%;
				-webkit-mask-size: 16px;
			`);
    } else ni.isThemeIcon(n) && (i = ni.asClassName(n));
    i && this.iconContainer.classList.add(...i.split(" "));
    const r = this.calculateTitle(e);
    this.titleContainer = gr(t, wi("h3.title", {}, r)), this.titleContainerHover = this._register(this.hoverService.setupManagedHover(m2("mouse"), this.titleContainer, r)), this._titleDescription && this.setTitleDescription(this._titleDescription), this.iconContainerHover = this._register(this.hoverService.setupManagedHover(m2("mouse"), this.iconContainer, r)), this.iconContainer.setAttribute("aria-label", this._getAriaLabel(r, this._titleDescription));
  }
  _getAriaLabel(t, e) {
    const n = this.viewDescriptorService.getViewDescriptorById(this.id)?.accessibilityHelpContent,
      i = this.accessibleViewInformationService?.hasShownAccessibleView(this.id);
    return !n || i ? e ? `${t} - ${e}` : t : D(4009, null, t);
  }
  updateTitle(t) {
    const e = this.calculateTitle(t);
    this.titleContainer && (this.titleContainer.textContent = e, this.titleContainerHover?.update(e)), this.updateAriaHeaderLabel(e, this._titleDescription), this._title = t, this._onDidChangeTitleArea.fire();
  }
  updateAriaHeaderLabel(t, e) {
    const n = this._getAriaLabel(t, e);
    this.iconContainer && (this.iconContainerHover?.update(t), this.iconContainer.setAttribute("aria-label", n)), this.ariaHeaderLabel = this.getAriaHeaderLabel(n);
  }
  setTitleDescription(t) {
    this.titleDescriptionContainer ? (this.titleDescriptionContainer.textContent = t ?? "", this.titleDescriptionContainerHover?.update(t ?? "")) : t && this.titleContainer && (this.titleDescriptionContainer = jXd(this.titleContainer, wi("span.description", {}, t)), this.titleDescriptionContainerHover = this._register(this.hoverService.setupManagedHover(m2("mouse"), this.titleDescriptionContainer, t)));
  }
  updateTitleDescription(t) {
    this.setTitleDescription(t), this.updateAriaHeaderLabel(this._title, t), this._titleDescription = t, this._onDidChangeTitleArea.fire();
  }
  calculateTitle(t) {
    const e = this.viewDescriptorService.getViewContainerByViewId(this.id),
      n = this.viewDescriptorService.getViewContainerModel(e),
      i = this.viewDescriptorService.getViewDescriptorById(this.id);
    return !(this.viewDescriptorService.getDefaultContainerById(this.id) === e) && i?.containerTitle && n.title !== i.containerTitle ? `${i.containerTitle}: ${t}` : t;
  }
  renderBody(t) {
    this.viewWelcomeController = this._register(this.instantiationService.createInstance(djc, t, this));
  }
  layoutBody(t, e) {
    this.viewWelcomeController.layout(t, e);
  }
  onDidScrollRoot() {}
  getProgressIndicator() {
    if (this.progressBar === void 0 && (this.progressBar = this._register(new yXt(this.element, Rbn)), this.progressBar.hide()), this.progressIndicator === void 0) {
      const t = this;
      this.progressIndicator = this._register(new RIl(Pd(this.progressBar), this._register(new class extends PIl {
        constructor() {
          super(t.id, t.isBodyVisible()), this._register(t.onDidChangeBodyVisibility(e => e ? this.onScopeOpened(t.id) : this.onScopeClosed(t.id)));
        }
      }())));
    }
    return this.progressIndicator;
  }
  getProgressLocation() {
    return aEd + this.id;
  }
  getLocationBasedColors() {
    return hjc(this.viewDescriptorService.getViewLocationById(this.id));
  }
  focus() {
    this.viewWelcomeController.enabled ? this.viewWelcomeController.focus() : this.element && this.element.focus(), (Hte(this.element) || ooe(this.element)) && this._onDidFocus.fire();
  }
  setActions() {
    if (this.toolbar) {
      const t = [...this.menuActions.getPrimaryActions()];
      this.shouldShowFilterInHeader() && t.unshift(ujc), this.toolbar.setActions(phe(t), phe(this.menuActions.getSecondaryActions())), this.toolbar.context = this.getActionsContext();
    }
  }
  updateActionsVisibility() {
    if (!this.headerContainer) return;
    const t = this.configurationService.getValue("workbench.view.alwaysShowHeaderActions");
    this.headerContainer.classList.toggle("actions-always-visible", t);
  }
  updateActions() {
    this.setActions(), this._onDidChangeTitleArea.fire();
  }
  createActionViewItem(t, e) {
    if (t.id === ujc.id) {
      const n = this;
      return new class extends Hj {
        constructor() {
          super(null, t);
        }
        setFocusable() {}
        get trapsArrowNavigation() {
          return !0;
        }
        render(i) {
          i.classList.add("viewpane-filter-container");
          const r = n.getFilterWidget();
          gr(i, r.element), r.relayout();
        }
      }();
    }
    return vRe(this.instantiationService, t, {
      ...e,
      menuAsChild: t instanceof mZ
    });
  }
  getActionsContext() {}
  getActionRunner() {}
  getOptimalWidth() {
    return 0;
  }
  saveState() {}
  shouldShowWelcome() {
    return !1;
  }
  getFilterWidget() {}
  shouldShowFilterInHeader() {
    return !1;
  }
};
lQe.AlwaysShowActionsConfig = "workbench.view.alwaysShowHeaderActions", lQe = Ae([F(1, Nl), F(2, Og), F(3, fi), F(4, Dr), F(5, KS), F(6, _n), F(7, oc), F(8, Ul), F(9, iv)], lQe);
var Ykb = class extends lQe {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    super(t, e, n, i, r, s, o, a, l, c, u);
    const d = this._register(o.createChild(new EW([Dr, this.scopedContextKeyService])));
    this.filterWidget = this._register(d.createInstance(cjc, t.filterOptions));
  }
  getFilterWidget() {
    return this.filterWidget;
  }
  renderBody(t) {
    super.renderBody(t), this.filterContainer = gr(t, wi(".viewpane-filter-container"));
  }
  layoutBody(t, e) {
    super.layoutBody(t, e), this.dimension = new ed(e, t);
    const n = !this.filterContainer?.hasChildNodes(),
      i = this.shouldShowFilterInHeader();
    n !== i && (i && yE(this.filterContainer), this.updateActions(), i || gr(this.filterContainer, this.filterWidget.element)), i || (t = t - 44), this.filterWidget.layout(e), this.layoutBodyContent(t, e);
  }
  shouldShowFilterInHeader() {
    return !(this.dimension && this.dimension.width < 600 && this.dimension.height > 100);
  }
};
Ykb = Ae([F(1, Nl), F(2, Og), F(3, fi), F(4, Dr), F(5, KS), F(6, _n), F(7, oc), F(8, Ul), F(9, iv)], Ykb);
function hjc(t) {
  let e, n, i, r, s;
  switch (t) {
    case 1:
      e = pct, n = ybs, i = lng, r = cng, s = ung;
      break;
    case 0:
    case 2:
    default:
      e = NMe, n = oDi, i = gng, r = vng, s = _ng;
  }
  return {
    background: e,
    overlayBackground: n,
    listOverrideStyles: {
      listBackground: e,
      treeStickyScrollBackground: i,
      treeStickyScrollBorder: r,
      treeStickyScrollShadow: s
    }
  };
}
var Upt = class extends ln {
    constructor(t) {
      super(t), this.desc = t;
    }
    run(t, ...e) {
      const n = t.get(bb).getActiveViewWithId(this.desc.viewId);
      if (n) return this.runInView(t, n, ...e);
    }
  },
  pjc = class extends iTl {
    constructor(t, e, n, i, r, s, o) {
      super(t, i, e), this.storageService = e, this.instantiationService = n, this.contextMenuService = r, this.extensionService = s, this.contextService = o;
    }
    create(t) {
      super.create(t), this.viewPaneContainer = this._register(this.createViewPaneContainer(t)), this._register(this.viewPaneContainer.onTitleAreaUpdate(() => this.updateTitleArea())), this.viewPaneContainer.create(t);
    }
    setVisible(t) {
      super.setVisible(t), this.viewPaneContainer?.setVisible(t);
    }
    layout(t) {
      this.viewPaneContainer?.layout(t);
    }
    setBoundarySashes(t) {
      this.viewPaneContainer?.setBoundarySashes(t);
    }
    getOptimalWidth() {
      return this.viewPaneContainer?.getOptimalWidth() ?? 0;
    }
    openView(t, e) {
      return this.viewPaneContainer?.openView(t, e);
    }
    getViewPaneContainer() {
      return this.viewPaneContainer;
    }
    getActionsContext() {
      return this.getViewPaneContainer()?.getActionsContext();
    }
    getContextMenuActions() {
      return this.viewPaneContainer?.menuActions?.getContextMenuActions() ?? [];
    }
    getMenuIds() {
      const t = [];
      return this.viewPaneContainer?.menuActions && (t.push(this.viewPaneContainer.menuActions.menuId), this.viewPaneContainer.isViewMergedWithContainer() && t.push(this.viewPaneContainer.panes[0].menuActions.menuId)), t;
    }
    getActions() {
      const t = [];
      if (this.viewPaneContainer?.menuActions && (t.push(...this.viewPaneContainer.menuActions.getPrimaryActions()), this.viewPaneContainer.isViewMergedWithContainer())) {
        const e = this.viewPaneContainer.panes[0];
        e.shouldShowFilterInHeader() && t.push(ujc), t.push(...e.menuActions.getPrimaryActions());
      }
      return t;
    }
    getSecondaryActions() {
      if (!this.viewPaneContainer?.menuActions) return [];
      const t = this.viewPaneContainer.isViewMergedWithContainer() ? this.viewPaneContainer.panes[0].menuActions.getSecondaryActions() : [];
      let e = this.viewPaneContainer.menuActions.getSecondaryActions();
      const n = e.findIndex(i => i instanceof mZ && i.item.submenu === WKs);
      if (n !== -1) {
        const i = e[n];
        i.actions.some(({
          enabled: r
        }) => r) ? e.length === 1 && t.length === 0 ? e = i.actions.slice() : n !== 0 && (e = [i, ...e.slice(0, n), ...e.slice(n + 1)]) : e.splice(n, 1);
      }
      return e.length && t.length ? [...e, new Qh(), ...t] : e.length ? e : t;
    }
    getActionViewItem(t, e) {
      return this.viewPaneContainer?.getActionViewItem(t, e);
    }
    getTitle() {
      return this.viewPaneContainer?.getTitle() ?? "";
    }
    focus() {
      super.focus(), this.viewPaneContainer?.focus();
    }
  };
pjc = Ae([F(1, yi), F(2, _n), F(3, Ul), F(4, Og), F(5, nd), F(6, kr)], pjc);
var aGE = class Lmy extends hVf {
    constructor(e, n, i, r, s, o, a) {
      super(e, n, i, r, s, o), this.iconUrl = a;
    }
    static create(e, n, i, r, s, o, a) {
      return new Lmy(e, n, i, r, s, o, a);
    }
  },
  cQe = {
    Viewlets: "workbench.contributions.viewlets",
    Panels: "workbench.contributions.panels",
    Auxiliary: "workbench.contributions.auxiliary"
  },
  mjc = class extends pVf {
    registerPaneComposite(t) {
      super.registerComposite(t);
    }
    deregisterPaneComposite(t) {
      super.deregisterComposite(t);
    }
    getPaneComposite(t) {
      return this.getComposite(t);
    }
    getPaneComposites() {
      return this.getComposites();
    }
  };
Ui.add(cQe.Viewlets, new mjc()), Ui.add(cQe.Panels, new mjc()), Ui.add(cQe.Auxiliary, new mjc()), E(), v0e(), qn(), EZ(), g8t(), FT(), xz(), DHe(), E(), gu(), Lt();
var lGE = class extends rl {
  constructor(t, e) {
    super("vs.tree.collapse", D(43, null), "collapse-all", e), this.viewer = t;
  }
  async run() {
    this.viewer.collapseAll(), this.viewer.setSelection([]), this.viewer.setFocus([]);
  }
};
gu(), Xn(), fo(), vs(), bi(), qt(), hF(), Rk(), Ve(), tB(), Yi(), Rr(), Da(), Eo(), Sn(), ta(), Ynt(), Lt(), RC(), ss(), ds(), ur(), Vi(), wg(), fs(), kt(), nu(), Xf(), g2(), Xi(), Gs(), kc(), sb(), To(), SE(), jl(), na(), PTe(), BXt(), $J(), dk(), id(), f1(), dO(), Kea(), E(), qn(), N6e(), vs(), qt(), Ve(), Lt(), pM();
var cGE = class extends at {
    constructor() {
      super(...arguments), this._onDidChangeCheckboxState = this._register(new Ze()), this.onDidChangeCheckboxState = this._onDidChangeCheckboxState.event;
    }
    setCheckboxState(t) {
      this._onDidChangeCheckboxState.fire([t]);
    }
  },
  Xkb = class Omy extends at {
    constructor(e, n, i, r) {
      super(), this.checkboxStateHandler = n, this.hoverDelegate = i, this.hoverService = r, this.checkboxContainer = e;
    }
    render(e) {
      e.checkbox && (this.toggle ? (this.toggle.checked = e.checkbox.isChecked, this.toggle.setIcon(this.toggle.checked ? yt.check : void 0)) : this.createCheckbox(e));
    }
    createCheckbox(e) {
      e.checkbox && (this.toggle = new fhe({
        isChecked: e.checkbox.isChecked,
        title: "",
        icon: e.checkbox.isChecked ? yt.check : void 0,
        ...CHe
      }), this.setHover(e.checkbox), this.setAccessibilityInformation(e.checkbox), this.toggle.domNode.classList.add(Omy.checkboxClass), this.toggle.domNode.tabIndex = 1, gr(this.checkboxContainer, this.toggle.domNode), this.registerListener(e));
    }
    registerListener(e) {
      this.toggle && (this._register({
        dispose: () => this.removeCheckbox()
      }), this._register(this.toggle), this._register(this.toggle.onChange(() => {
        this.setCheckbox(e);
      })));
    }
    setHover(e) {
      this.toggle && (this.hover ? this.hover.update(e.tooltip) : this.hover = this._register(this.hoverService.setupManagedHover(this.hoverDelegate, this.toggle.domNode, this.checkboxHoverContent(e))));
    }
    setCheckbox(e) {
      this.toggle && e.checkbox && (e.checkbox.isChecked = this.toggle.checked, this.toggle.setIcon(this.toggle.checked ? yt.check : void 0), this.setHover(e.checkbox), this.setAccessibilityInformation(e.checkbox), this.checkboxStateHandler.setCheckboxState(e));
    }
    checkboxHoverContent(e) {
      return e.tooltip ? e.tooltip : e.isChecked ? D(3996, null) : D(3997, null);
    }
    setAccessibilityInformation(e) {
      this.toggle && e.accessibilityInformation && (this.toggle.domNode.ariaLabel = e.accessibilityInformation.label, e.accessibilityInformation.role && (this.toggle.domNode.role = e.accessibilityInformation.role));
    }
    removeCheckbox() {
      const e = this.checkboxContainer.children;
      for (const n of e) n.remove();
    }
  };
Xkb.checkboxClass = "custom-view-tree-node-item-checkbox";
var Qkb = Xkb;
Ri(), Coe(), fQt(), Xnt(), pM(), E(), Ve(), Cy(), kt(), er();
var Zkb = Qn("accessibleViewInformationService"),
  fjc = class extends at {
    constructor(t) {
      super(), this._storageService = t;
    }
    hasShownAccessibleView(t) {
      return this._storageService.getBoolean(`${TZd}${t}`, -1, !1) === !0;
    }
  };
fjc = Ae([F(0, yi)], fjc);
var gjc = class extends lQe {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
    super({
      ...t,
      titleMenuId: Nt.ViewTitle,
      donotForwardArgs: !1
    }, e, n, i, r, s, o, a, l, u, d);
    const {
      treeView: h
    } = Ui.as(uC.ViewsRegistry).getView(t.id);
    this.treeView = h, this._register(this.treeView.onDidChangeActions(() => this.updateActions(), this)), this._register(this.treeView.onDidChangeTitle(p => this.updateTitle(p))), this._register(this.treeView.onDidChangeDescription(p => this.updateTitleDescription(p))), this._register(On(() => {
      this._container && this.treeView.container && this._container === this.treeView.container && this.treeView.setVisibility(!1);
    })), this._register(this.onDidChangeBodyVisibility(() => this.updateTreeVisibility())), this._register(this.treeView.onDidChangeWelcomeState(() => this._onDidChangeViewWelcomeState.fire())), t.title !== this.treeView.title && this.updateTitle(this.treeView.title), t.titleDescription !== this.treeView.description && this.updateTitleDescription(this.treeView.description), this._actionRunner = this._register(new n0b(c, () => this.treeView.getSelection())), this.updateTreeVisibility();
  }
  focus() {
    super.focus(), this.treeView.focus();
  }
  renderBody(t) {
    this._container = t, super.renderBody(t), this.renderTreeView(t);
  }
  shouldShowWelcome() {
    return (this.treeView.dataProvider === void 0 || !!this.treeView.dataProvider.isTreeEmpty) && (this.treeView.message === void 0 || this.treeView.message === "");
  }
  layoutBody(t, e) {
    super.layoutBody(t, e), this.layoutTreeView(t, e);
  }
  getOptimalWidth() {
    return this.treeView.getOptimalWidth();
  }
  renderTreeView(t) {
    this.treeView.show(t);
  }
  layoutTreeView(t, e) {
    this.treeView.layout(t, e);
  }
  updateTreeVisibility() {
    this.treeView.setVisibility(this.isBodyVisible());
  }
  getActionRunner() {
    return this._actionRunner;
  }
  getActionsContext() {
    return {
      $treeViewId: this.id,
      $focusedTreeItem: !0,
      $selectedTreeItems: !0
    };
  }
};
gjc = Ae([F(1, Nl), F(2, Og), F(3, fi), F(4, Dr), F(5, KS), F(6, _n), F(7, oc), F(8, Ul), F(9, $r), F(10, iv), F(11, Zkb)], gjc);
var vjc = class {
  constructor() {
    this.label = {
      label: "root"
    }, this.handle = "0", this.parentHandle = void 0, this.collapsibleState = VB.Expanded, this.children = void 0;
  }
};
function Jkb(t) {
  return Gi.getCommand(t)?.precondition;
}
function e0b(t, e) {
  const n = t.originalId ? t.originalId : t.id,
    i = Jkb(n);
  return i ? e.contextMatchesRules(i) : !0;
}
function t0b(t) {
  return !!t && typeof t != "string" && "element" in t && "disposables" in t;
}