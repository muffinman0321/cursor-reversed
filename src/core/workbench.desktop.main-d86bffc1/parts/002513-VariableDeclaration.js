var QDy = class extends qMe {
    constructor() {
      super(...arguments), this._checked = !1;
    }
    set checked(e) {
      this._checked !== e && (this._checked = e, this.updateChecked());
    }
    updateChecked() {
      this.element && this.element.classList.toggle("checked", this._checked);
    }
    render(e) {
      super.render(e), this.updateChecked();
    }
  },
  tia = class extends mR {
    constructor(e, t, n, i, r) {
      super(), this.options = e, this.instantiationService = t, this.contextViewService = n, this.keybindingService = r, this._onDidChangeFilterText = this._register(new be()), this.onDidChangeFilterText = this._onDidChangeFilterText.event, this.isMoreFiltersChecked = !1, this.delayedFilterUpdate = new bg(300), this._register(en(() => this.delayedFilterUpdate.cancel())), e.focusContextKey && (this.focusContextKey = new Mt(e.focusContextKey, !1).bindTo(i)), this.element = ze(".viewpane-filter"), [this.filterInputBox, this.focusTracker] = this.createInput(this.element), this._register(this.filterInputBox), this._register(this.focusTracker);
      const s = Ze(this.element, ze(".viewpane-filter-controls"));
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
    updateBadge(e) {
      this.filterBadge.classList.toggle("hidden", !e), this.filterBadge.textContent = e || "", this.adjustInputBox();
    }
    setFilterText(e) {
      this.filterInputBox.value = e;
    }
    getFilterText() {
      return this.filterInputBox.value;
    }
    getHistory() {
      return this.filterInputBox.getHistory();
    }
    layout(e) {
      this.element.parentElement?.classList.toggle("grow", e > 700), this.element.classList.toggle("small", e < 400), this.adjustInputBox(), this.lastWidth = e;
    }
    relayout() {
      this.lastWidth && this.layout(this.lastWidth);
    }
    checkMoreFilters(e) {
      this.isMoreFiltersChecked = e, this.moreFiltersActionViewItem && (this.moreFiltersActionViewItem.checked = e);
    }
    createInput(e) {
      const t = this.options.history || [],
        n = this._register(this.instantiationService.createInstance(PWt, e, this.contextViewService, {
          placeholder: this.options.placeholder,
          ariaLabel: this.options.ariaLabel,
          history: new Set(t),
          showHistoryHint: () => Pet(this.keybindingService),
          inputBoxStyles: uN
        }));
      this.options.text && (n.value = this.options.text), this._register(n.onDidChange(r => this.delayedFilterUpdate.trigger(() => this.onDidInputChange(n)))), this._register(Xp(n.inputElement, On.KEY_DOWN, r => this.onInputKeyDown(r, n))), this._register(Xp(e, On.KEY_DOWN, this.handleKeyboardEvent)), this._register(Xp(e, On.KEY_UP, this.handleKeyboardEvent)), this._register(Xp(n.inputElement, On.CLICK, r => {
        r.stopPropagation(), r.preventDefault();
      }));
      const i = this._register(uw(n.inputElement));
      return this.focusContextKey && (this._register(i.onDidFocus(() => this.focusContextKey.set(!0))), this._register(i.onDidBlur(() => this.focusContextKey.set(!1))), this._register(en(() => this.focusContextKey.reset()))), [n, i];
    }
    createBadge(e) {
      const t = Ze(e, ze(".viewpane-filter-badge.hidden"));
      return t.style.backgroundColor = Ps(rse), t.style.color = Ps(kMe), t.style.border = `1px solid ${Ps(hc)}`, t;
    }
    createToolBar(e) {
      return this.instantiationService.createInstance(UV, e, iqp, {
        hiddenItemStrategy: -1,
        actionViewItemProvider: (t, n) => {
          if (t instanceof d2 && t.item.submenu.id === ySe.id) return this.moreFiltersActionViewItem = this.instantiationService.createInstance(QDy, t, n), this.moreFiltersActionViewItem.checked = this.isMoreFiltersChecked, this.moreFiltersActionViewItem;
        }
      });
    }
    onDidInputChange(e) {
      e.addToHistory(), this._onDidChangeFilterText.fire(e.value);
    }
    adjustInputBox() {
      this.filterInputBox.inputElement.style.paddingRight = this.element.classList.contains("small") || this.filterBadge.classList.contains("hidden") ? "25px" : "150px";
    }
    handleKeyboardEvent(e) {
      (e.equals(ve.Space) || e.equals(ve.LeftArrow) || e.equals(ve.RightArrow) || e.equals(ve.Home) || e.equals(ve.End)) && e.stopPropagation();
    }
    onInputKeyDown(e, t) {
      let n = !1;
      e.equals(ve.Tab) && !this.toolbar.isEmpty() && (this.toolbar.focus(), n = !0), n && (e.stopPropagation(), e.preventDefault());
    }
  };
tia = re([C(1, wt), C(2, Mv), C(3, Tn), C(4, Yr)], tia), OE(), XC(), rf(), xo(), Ff(), Nd(), yu(), My(), NE();
var ijn = (e => (e[e.Default = 0] = "Default", e[e.WhenExpanded = 1] = "WhenExpanded", e[e.Always = 2] = "Always", e))(ijn || {}),
  nia = new dr("viewpane.action.filter"),
  JDy = Fi("view-pane-container-expanded", Oe.chevronDown, k(4006, null)),
  ePy = Fi("view-pane-container-collapsed", Oe.chevronRight, k(4007, null)),
  rqp = yn.as(Am.ViewsRegistry),
  iia = class {
    constructor(e, t, n, i, r, s) {
      this.container = e, this.delegate = t, this.instantiationService = n, this.openerService = i, this.contextKeyService = r, this.items = [], this._enabled = !1, this.disposables = new We(), this.enabledDisposables = this.disposables.add(new We()), this.renderDisposables = this.disposables.add(new We()), this.disposables.add(It.runAndSubscribe(this.delegate.onDidChangeViewWelcomeState, () => this.onDidChangeViewWelcomeState())), this.disposables.add(s.onWillShutdown(() => this.dispose()));
    }
    get enabled() {
      return this._enabled;
    }
    layout(e, t) {
      this._enabled && (this.element.style.height = `${e}px`, this.element.style.width = `${t}px`, this.element.classList.toggle("wide", t > 640), this.scrollableElement.scanDomNode());
    }
    focus() {
      this._enabled && this.element.focus();
    }
    onDidChangeViewWelcomeState() {
      const e = this.delegate.shouldShowWelcome();
      if (this._enabled === e) return;
      if (this._enabled = e, !e) {
        this.enabledDisposables.clear();
        return;
      }
      this.container.classList.add("welcome");
      const t = Ze(this.container, ze(".welcome-view"));
      this.element = ze(".welcome-view-content", {
        tabIndex: 0
      }), this.scrollableElement = new JO(this.element, {
        alwaysConsumeMouseWheel: !0,
        horizontal: u1.Hidden,
        vertical: u1.Visible
      }), Ze(t, this.scrollableElement.getDomNode()), this.enabledDisposables.add(en(() => {
        this.container.classList.remove("welcome"), this.scrollableElement.dispose(), t.remove(), this.scrollableElement = void 0, this.element = void 0;
      })), this.contextKeyService.onDidChangeContext(this.onDidChangeContext, this, this.enabledDisposables), It.chain(rqp.onDidChangeViewWelcomeContent, n => n.filter(i => i === this.delegate.id))(this.onDidChangeViewWelcomeContent, this, this.enabledDisposables), this.onDidChangeViewWelcomeContent();
    }
    onDidChangeViewWelcomeContent() {
      const e = rqp.getViewWelcomeContent(this.delegate.id);
      this.items = [];
      for (const t of e) if (t.when === "default") this.defaultItem = {
        descriptor: t,
        visible: !0
      };else {
        const n = t.when ? this.contextKeyService.contextMatchesRules(t.when) : !0;
        this.items.push({
          descriptor: t,
          visible: n
        });
      }
      this.render();
    }
    onDidChangeContext() {
      let e = !1;
      for (const t of this.items) {
        if (!t.descriptor.when || t.descriptor.when === "default") continue;
        const n = this.contextKeyService.contextMatchesRules(t.descriptor.when);
        t.visible !== n && (t.visible = n, e = !0);
      }
      e && this.render();
    }
    render() {
      this.renderDisposables.clear(), this.element.innerText = "";
      const e = this.getContentDescriptors();
      if (e.length === 0) {
        this.container.classList.remove("welcome"), this.scrollableElement.scanDomNode();
        return;
      }
      let t = 0;
      for (const {
        content: n,
        precondition: i,
        renderSecondaryButtons: r
      } of e) {
        const s = n.split(`
`);
        for (let o of s) {
          if (o = o.trim(), !o) continue;
          const a = DIe(o);
          if (a.nodes.length === 1 && typeof a.nodes[0] != "string") {
            const c = a.nodes[0],
              l = Ze(this.element, ze(".button-container")),
              u = new Kx(l, {
                title: c.title,
                supportIcons: !0,
                secondary: !!(r && t > 0),
                ...RI
              });
            if (u.label = c.label, u.onDidClick(h => {
              this.openerService.open(c.href, {
                allowCommands: !0
              });
            }, null, this.renderDisposables), this.renderDisposables.add(u), t++, i) {
              const h = () => u.enabled = this.contextKeyService.contextMatchesRules(i);
              h();
              const p = new Set(i.keys());
              It.filter(this.contextKeyService.onDidChangeContext, f => f.affectsSome(p))(h, null, this.renderDisposables);
            }
          } else {
            const c = Ze(this.element, ze("p"));
            for (const l of a.nodes) if (typeof l == "string") Ze(c, ...bS(l));else {
              const u = this.renderDisposables.add(this.instantiationService.createInstance(Bae, c, l, {}));
              if (i && l.href.startsWith("command:")) {
                const h = () => u.enabled = this.contextKeyService.contextMatchesRules(i);
                h();
                const p = new Set(i.keys());
                It.filter(this.contextKeyService.onDidChangeContext, f => f.affectsSome(p))(h, null, this.renderDisposables);
              }
            }
          }
        }
      }
      this.container.classList.add("welcome"), this.scrollableElement.scanDomNode();
    }
    getContentDescriptors() {
      const e = this.items.filter(t => t.visible);
      return e.length === 0 && this.defaultItem ? [this.defaultItem.descriptor] : e.map(t => t.descriptor);
    }
    dispose() {
      this.disposables.dispose();
    }
  };
iia = re([C(2, wt), C(3, zs), C(4, Tn), C(5, Ed)], iia);
var KI = class extends KDy {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super({
      ...e,
      orientation: s.getViewLocationById(e.id) === 1 ? Ap.HORIZONTAL : Ap.VERTICAL
    }), this.keybindingService = t, this.contextMenuService = n, this.configurationService = i, this.contextKeyService = r, this.viewDescriptorService = s, this.instantiationService = o, this.openerService = a, this.themeService = c, this.hoverService = l, this.accessibleViewInformationService = u, this._onDidFocus = this._register(new be()), this.onDidFocus = this._onDidFocus.event, this._onDidBlur = this._register(new be()), this.onDidBlur = this._onDidBlur.event, this._onDidChangeBodyVisibility = this._register(new be()), this.onDidChangeBodyVisibility = this._onDidChangeBodyVisibility.event, this._onDidChangeTitleArea = this._register(new be()), this.onDidChangeTitleArea = this._onDidChangeTitleArea.event, this._onDidChangeViewWelcomeState = this._register(new be()), this.onDidChangeViewWelcomeState = this._onDidChangeViewWelcomeState.event, this._isVisible = !1, this.headerActionViewItems = this._register(new fo()), this._renderListeners = this._register(new We()), this._headerListeners = this._register(new We()), this._isAlone = !1, this._isNaturallyExpanded = !1, this.id = e.id, this._title = e.title, this._titleDescription = e.titleDescription, this._singleViewPaneContainerTitle = e.singleViewPaneContainerTitle, this.showActions = e.showActions ?? 0, this.scopedContextKeyService = this._register(r.createScoped(this.element)), this.scopedContextKeyService.createKey("view", this.id);
    const h = this.scopedContextKeyService.createKey("viewLocation", Unt(s.getViewLocationById(this.id)));
    this._register(It.filter(s.onDidChangeLocation, g => g.views.some(f => f.id === this.id))(() => h.set(Unt(s.getViewLocationById(this.id)))));
    const p = this._register(this.instantiationService.createChild(new wy([Tn, this.scopedContextKeyService])));
    this.menuActions = this._register(p.createInstance(een, e.titleMenuId ?? Le.ViewTitle, Le.ViewTitleContext, {
      shouldForwardArgs: !e.donotForwardArgs,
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
  set headerVisible(e) {
    super.headerVisible = e, this.element.classList.toggle("merged-header", !e);
  }
  setVisible(e) {
    this._isVisible !== e && (this._isVisible = e, this.isExpanded() && this._onDidChangeBodyVisibility.fire(e));
  }
  isVisible() {
    return this._isVisible;
  }
  isBodyVisible() {
    return this._isVisible && this.isExpanded();
  }
  setExpanded(e) {
    this.isAlone() && (e = !0);
    const t = super.setExpanded(e);
    return t && this._onDidChangeBodyVisibility.fire(e), this.updateTwistyIcon(), t;
  }
  setIsAlone(e) {
    const t = this._isAlone;
    e && !t && (this._isNaturallyExpanded = this._expanded), e && this.setExpanded(!0), this._isAlone = e, t && !e && this.setExpanded(this._isNaturallyExpanded), this.updateTwistyIcon();
  }
  isAlone() {
    return this._isAlone;
  }
  render() {
    super.render(), this._renderListeners.clear();
    const e = uw(this.element);
    this._register(e), this._renderListeners.add(e.onDidFocus(() => this._onDidFocus.fire())), this._renderListeners.add(e.onDidBlur(() => this._onDidBlur.fire()));
  }
  renderHeader(e) {
    this._headerListeners.clear(), this.headerContainer = e, this.twistiesContainer = Ze(e, ze(`.twisties-container-in-view-pane-header.twisty-container${Ft.asCSSSelector(this.getTwistyIcon(this.isExpanded()))}`)), this.updateTwistyIcon(), this.renderHeaderTitle(e, this.title);
    const t = Ze(e, ze(".actions"));
    t.classList.toggle("show-always", this.showActions === 2), t.classList.toggle("show-expanded", this.showActions === 1), this.toolbar = this.instantiationService.createInstance(MI, t, {
      orientation: p1.HORIZONTAL,
      actionViewItemProvider: (r, s) => {
        const o = this.createActionViewItem(r, s);
        return o && this.headerActionViewItems.set(o.action.id, o), o;
      },
      ariaLabel: k(4008, null, this.title),
      getKeyBinding: r => this.keybindingService.lookupKeybinding(r.id),
      renderDropdownAsChildElement: !0,
      actionRunner: this.getActionRunner(),
      resetMenu: this.menuActions.menuId
    }), this._register(this.toolbar), this.setActions(), this._headerListeners.add(Yt(t, On.CLICK, r => r.preventDefault()));
    const n = this.viewDescriptorService.getViewContainerByViewId(this.id);
    n ? this._headerListeners.add(this.viewDescriptorService.getViewContainerModel(n).onDidChangeContainerInfo(({
      title: r
    }) => this.updateTitle(this.title))) : console.error(`View container model not found for view ${this.id}`);
    const i = It.filter(this.configurationService.onDidChangeConfiguration, r => r.affectsConfiguration(KI.AlwaysShowActionsConfig));
    this._register(i(this.updateActionsVisibility, this)), this.updateActionsVisibility();
  }
  updateHeader() {
    super.updateHeader(), this.updateTwistyIcon();
  }
  getTwistyIcon(e) {
    return e ? JDy : ePy;
  }
  updateTwistyIcon() {
    this.twistiesContainer && (!this.isAlone() || this.configurationService.getValue(u9e) === "vertical" ? (this.twistiesContainer.style.width = "", this.twistiesContainer.style.height = "", this.twistiesContainer.classList.remove(...Ft.asClassNameArray(this.getTwistyIcon(!this._expanded))), this.twistiesContainer.classList.add(...Ft.asClassNameArray(this.getTwistyIcon(this._expanded)))) : (this.twistiesContainer.style.width = "10px", this.twistiesContainer.style.height = "10px", this.twistiesContainer.classList.remove(...Ft.asClassNameArray(this.getTwistyIcon(!this._expanded))), this.twistiesContainer.classList.remove(...Ft.asClassNameArray(this.getTwistyIcon(this._expanded)))));
  }
  style(e) {
    super.style(e);
    const t = this.getIcon();
    if (this.iconContainer) {
      const n = UMe(e.headerForeground, Ps(pd));
      Ae.isUri(t) ? (this.iconContainer.style.backgroundColor = n, this.iconContainer.style.color = "") : (this.iconContainer.style.color = n, this.iconContainer.style.backgroundColor = "");
    }
  }
  getIcon() {
    return this.viewDescriptorService.getViewDescriptorById(this.id)?.containerIcon || uQi;
  }
  renderHeaderTitle(e, t) {
    this.iconContainer = Ze(e, ze(".icon", void 0));
    const n = this.getIcon();
    let i;
    if (Ae.isUri(n)) {
      i = `view-${this.id.replace(/[\.\:]/g, "-")}`;
      const s = `.pane-header .icon.${i}`;
      FW(s, `
				mask: ${PE(n)} no-repeat 50% 50%;
				mask-size: 24px;
				-webkit-mask: ${PE(n)} no-repeat 50% 50%;
				-webkit-mask-size: 16px;
			`);
    } else Ft.isThemeIcon(n) && (i = Ft.asClassName(n));
    i && this.iconContainer.classList.add(...i.split(" "));
    const r = this.calculateTitle(t);
    this.titleContainer = Ze(e, ze("h3.title", {}, r)), this.titleContainerHover = this._register(this.hoverService.setupManagedHover(dh("mouse"), this.titleContainer, r)), this._titleDescription && this.setTitleDescription(this._titleDescription), this.iconContainerHover = this._register(this.hoverService.setupManagedHover(dh("mouse"), this.iconContainer, r)), this.iconContainer.setAttribute("aria-label", this._getAriaLabel(r, this._titleDescription));
  }
  _getAriaLabel(e, t) {
    const n = this.viewDescriptorService.getViewDescriptorById(this.id)?.accessibilityHelpContent,
      i = this.accessibleViewInformationService?.hasShownAccessibleView(this.id);
    return !n || i ? t ? `${e} - ${t}` : e : k(4009, null, e);
  }
  updateTitle(e) {
    const t = this.calculateTitle(e);
    this.titleContainer && (this.titleContainer.textContent = t, this.titleContainerHover?.update(t)), this.updateAriaHeaderLabel(t, this._titleDescription), this._title = e, this._onDidChangeTitleArea.fire();
  }
  updateAriaHeaderLabel(e, t) {
    const n = this._getAriaLabel(e, t);
    this.iconContainer && (this.iconContainerHover?.update(e), this.iconContainer.setAttribute("aria-label", n)), this.ariaHeaderLabel = this.getAriaHeaderLabel(n);
  }
  setTitleDescription(e) {
    this.titleDescriptionContainer ? (this.titleDescriptionContainer.textContent = e ?? "", this.titleDescriptionContainerHover?.update(e ?? "")) : e && this.titleContainer && (this.titleDescriptionContainer = a$c(this.titleContainer, ze("span.description", {}, e)), this.titleDescriptionContainerHover = this._register(this.hoverService.setupManagedHover(dh("mouse"), this.titleDescriptionContainer, e)));
  }
  updateTitleDescription(e) {
    this.setTitleDescription(e), this.updateAriaHeaderLabel(this._title, e), this._titleDescription = e, this._onDidChangeTitleArea.fire();
  }
  calculateTitle(e) {
    const t = this.viewDescriptorService.getViewContainerByViewId(this.id),
      n = this.viewDescriptorService.getViewContainerModel(t),
      i = this.viewDescriptorService.getViewDescriptorById(this.id);
    return !(this.viewDescriptorService.getDefaultContainerById(this.id) === t) && i?.containerTitle && n.title !== i.containerTitle ? `${i.containerTitle}: ${e}` : e;
  }
  renderBody(e) {
    this.viewWelcomeController = this._register(this.instantiationService.createInstance(iia, e, this));
  }
  layoutBody(e, t) {
    this.viewWelcomeController.layout(e, t);
  }
  onDidScrollRoot() {}
  getProgressIndicator() {
    if (this.progressBar === void 0 && (this.progressBar = this._register(new vIe(this.element, p0e)), this.progressBar.hide()), this.progressIndicator === void 0) {
      const e = this;
      this.progressIndicator = this._register(new rYo(al(this.progressBar), this._register(new class extends sYo {
        constructor() {
          super(e.id, e.isBodyVisible()), this._register(e.onDidChangeBodyVisibility(t => t ? this.onScopeOpened(e.id) : this.onScopeClosed(e.id)));
        }
      }())));
    }
    return this.progressIndicator;
  }
  getProgressLocation() {
    return fSi + this.id;
  }
  getLocationBasedColors() {
    return ria(this.viewDescriptorService.getViewLocationById(this.id));
  }
  focus() {
    this.viewWelcomeController.enabled ? this.viewWelcomeController.focus() : this.element && this.element.focus(), (yD(this.element) || SM(this.element)) && this._onDidFocus.fire();
  }
  setActions() {
    if (this.toolbar) {
      const e = [...this.menuActions.getPrimaryActions()];
      this.shouldShowFilterInHeader() && e.unshift(nia), this.toolbar.setActions(OV(e), OV(this.menuActions.getSecondaryActions())), this.toolbar.context = this.getActionsContext();
    }
  }
  updateActionsVisibility() {
    if (!this.headerContainer) return;
    const e = this.configurationService.getValue("workbench.view.alwaysShowHeaderActions");
    this.headerContainer.classList.toggle("actions-always-visible", e);
  }
  updateActions() {
    this.setActions(), this._onDidChangeTitleArea.fire();
  }
  createActionViewItem(e, t) {
    if (e.id === nia.id) {
      const n = this;
      return new class extends YP {
        constructor() {
          super(null, e);
        }
        setFocusable() {}
        get trapsArrowNavigation() {
          return !0;
        }
        render(i) {
          i.classList.add("viewpane-filter-container");
          const r = n.getFilterWidget();
          Ze(i, r.element), r.relayout();
        }
      }();
    }
    return ED(this.instantiationService, e, {
      ...t,
      menuAsChild: e instanceof d2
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
KI.AlwaysShowActionsConfig = "workbench.view.alwaysShowHeaderActions", KI = re([C(1, Yr), C(2, Jo), C(3, qt), C(4, Tn), C(5, ah), C(6, wt), C(7, zs), C(8, Gr), C(9, _a)], KI);
var ten = class extends KI {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(e, t, n, i, r, s, o, a, c, l, u);
    const h = this._register(o.createChild(new wy([Tn, this.scopedContextKeyService])));
    this.filterWidget = this._register(h.createInstance(tia, e.filterOptions));
  }
  getFilterWidget() {
    return this.filterWidget;
  }
  renderBody(e) {
    super.renderBody(e), this.filterContainer = Ze(e, ze(".viewpane-filter-container"));
  }
  layoutBody(e, t) {
    super.layoutBody(e, t), this.dimension = new Pc(t, e);
    const n = !this.filterContainer?.hasChildNodes(),
      i = this.shouldShowFilterInHeader();
    n !== i && (i && Cp(this.filterContainer), this.updateActions(), i || Ze(this.filterContainer, this.filterWidget.element)), i || (e = e - 44), this.filterWidget.layout(t), this.layoutBodyContent(e, t);
  }
  shouldShowFilterInHeader() {
    return !(this.dimension && this.dimension.width < 600 && this.dimension.height > 100);
  }
};
ten = re([C(1, Yr), C(2, Jo), C(3, qt), C(4, Tn), C(5, ah), C(6, wt), C(7, zs), C(8, Gr), C(9, _a)], ten);
function ria(e) {
  let t, n, i, r, s;
  switch (e) {
    case 1:
      t = w2e, n = Cur, i = mrp, r = grp, s = frp;
      break;
    case 0:
    case 2:
    default:
      t = cj, n = IEt, i = Crp, r = Trp, s = Erp;
  }
  return {
    background: t,
    overlayBackground: n,
    listOverrideStyles: {
      listBackground: t,
      treeStickyScrollBackground: i,
      treeStickyScrollBorder: r,
      treeStickyScrollShadow: s
    }
  };
}
var Rm = class extends vt {
    constructor(e) {
      super(e), this.desc = e;
    }
    run(e, ...t) {
      const n = e.get(Oc).getActiveViewWithId(this.desc.viewId);
      if (n) return this.runInView(e, n, ...t);
    }
  },
  sia = class extends b5o {
    constructor(e, t, n, i, r, s, o) {
      super(e, i, t), this.storageService = t, this.instantiationService = n, this.contextMenuService = r, this.extensionService = s, this.contextService = o;
    }
    create(e) {
      super.create(e), this.viewPaneContainer = this._register(this.createViewPaneContainer(e)), this._register(this.viewPaneContainer.onTitleAreaUpdate(() => this.updateTitleArea())), this.viewPaneContainer.create(e);
    }
    setVisible(e) {
      super.setVisible(e), this.viewPaneContainer?.setVisible(e);
    }
    layout(e) {
      this.viewPaneContainer?.layout(e);
    }
    setBoundarySashes(e) {
      this.viewPaneContainer?.setBoundarySashes(e);
    }
    getOptimalWidth() {
      return this.viewPaneContainer?.getOptimalWidth() ?? 0;
    }
    openView(e, t) {
      return this.viewPaneContainer?.openView(e, t);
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
      const e = [];
      return this.viewPaneContainer?.menuActions && (e.push(this.viewPaneContainer.menuActions.menuId), this.viewPaneContainer.isViewMergedWithContainer() && e.push(this.viewPaneContainer.panes[0].menuActions.menuId)), e;
    }
    getActions() {
      const e = [];
      if (this.viewPaneContainer?.menuActions && (e.push(...this.viewPaneContainer.menuActions.getPrimaryActions()), this.viewPaneContainer.isViewMergedWithContainer())) {
        const t = this.viewPaneContainer.panes[0];
        t.shouldShowFilterInHeader() && e.push(nia), e.push(...t.menuActions.getPrimaryActions());
      }
      return e;
    }
    getSecondaryActions() {
      if (!this.viewPaneContainer?.menuActions) return [];
      const e = this.viewPaneContainer.isViewMergedWithContainer() ? this.viewPaneContainer.panes[0].menuActions.getSecondaryActions() : [];
      let t = this.viewPaneContainer.menuActions.getSecondaryActions();
      const n = t.findIndex(i => i instanceof d2 && i.item.submenu === njn);
      if (n !== -1) {
        const i = t[n];
        i.actions.some(({
          enabled: r
        }) => r) ? t.length === 1 && e.length === 0 ? t = i.actions.slice() : n !== 0 && (t = [i, ...t.slice(0, n), ...t.slice(n + 1)]) : t.splice(n, 1);
      }
      return t.length && e.length ? [...t, new Jc(), ...e] : t.length ? t : e;
    }
    getActionViewItem(e, t) {
      return this.viewPaneContainer?.getActionViewItem(e, t);
    }
    getTitle() {
      return this.viewPaneContainer?.getTitle() ?? "";
    }
    focus() {
      super.focus(), this.viewPaneContainer?.focus();
    }
  };
sia = re([C(1, _n), C(2, wt), C(3, Gr), C(4, Jo), C(5, Ua), C(6, ei)], sia);
var tPy = class GJm extends sJh {
    constructor(t, n, i, r, s, o, a) {
      super(t, n, i, r, s, o), this.iconUrl = a;
    }
    static create(t, n, i, r, s, o, a) {
      return new GJm(t, n, i, r, s, o, a);
    }
  },
  OIe = {
    Viewlets: "workbench.contributions.viewlets",
    Panels: "workbench.contributions.panels",
    Auxiliary: "workbench.contributions.auxiliary"
  },
  oia = class extends oJh {
    registerPaneComposite(e) {
      super.registerComposite(e);
    }
    deregisterPaneComposite(e) {
      super.deregisterComposite(e);
    }
    getPaneComposite(e) {
      return this.getComposite(e);
    }
    getPaneComposites() {
      return this.getComposites();
    }
  };
yn.add(OIe.Viewlets, new oia()), yn.add(OIe.Panels, new oia()), yn.add(OIe.Auxiliary, new oia()), I(), BY(), Jt(), eF(), S$(), tg(), OE(), GU(), I(), zo(), ut();
var nPy = class extends dr {
  constructor(e, t) {
    super("vs.tree.collapse", k(43, null), "collapse-all", t), this.viewer = e;
  }
  async run() {
    this.viewer.collapseAll(), this.viewer.setSelection([]), this.viewer.setFocus([]);
  }
};
zo(), gn(), Lr(), Si(), ii(), Ct(), Ky(), kg(), we(), E6(), hi(), Ui(), Ls(), Ir(), Qt(), eo(), ut(), mm(), ni(), wi(), Sn(), dn(), ka(), Wi(), nt(), ao(), xu(), Em(), Xn(), tr(), lo(), bp(), pr(), yC(), us(), Ar(), TH(), x4(), bd(), I(), Si(), nt(), qki();
var MB = vn("activityService"),
  aia = class {
    constructor(e, t) {
      this.descriptorFn = e, this.stylesFn = t;
    }
    getDescription() {
      return this.descriptorFn(null);
    }
    getColors(e) {
      return this.stylesFn?.(e);
    }
  },
  SQ = class extends aia {
    constructor(e, t) {
      super(t, void 0), this.number = e, this.number = e;
    }
    getDescription() {
      return this.descriptorFn(this.number);
    }
  },
  Gyr = class extends aia {
    constructor(e, t, n) {
      super(t, n), this.icon = e;
    }
  },
  nen = class extends aia {
    constructor(e) {
      super(e, void 0);
    }
  },
  iPy = class extends Gyr {
    constructor(e) {
      super(Oe.warning, e, t => ({
        badgeBackground: t.getColor($Wc),
        badgeForeground: t.getColor(UWc),
        badgeBorder: void 0
      }));
    }
  };
mc(), yu(), pN(), I(), Jt(), $U(), Si(), Ct(), we(), ut(), rf();
var rPy = class extends Ee {
    constructor() {
      super(...arguments), this._onDidChangeCheckboxState = this._register(new be()), this.onDidChangeCheckboxState = this._onDidChangeCheckboxState.event;
    }
    setCheckboxState(e) {
      this._onDidChangeCheckboxState.fire([e]);
    }
  },
  sqp = class jJm extends Ee {
    constructor(t, n, i, r) {
      super(), this.checkboxStateHandler = n, this.hoverDelegate = i, this.hoverService = r, this.checkboxContainer = t;
    }
    render(t) {
      t.checkbox && (this.toggle ? (this.toggle.checked = t.checkbox.isChecked, this.toggle.setIcon(this.toggle.checked ? Oe.check : void 0)) : this.createCheckbox(t));
    }
    createCheckbox(t) {
      t.checkbox && (this.toggle = new z3({
        isChecked: t.checkbox.isChecked,
        title: "",
        icon: t.checkbox.isChecked ? Oe.check : void 0,
        ...C$
      }), this.setHover(t.checkbox), this.setAccessibilityInformation(t.checkbox), this.toggle.domNode.classList.add(jJm.checkboxClass), this.toggle.domNode.tabIndex = 1, Ze(this.checkboxContainer, this.toggle.domNode), this.registerListener(t));
    }
    registerListener(t) {
      this.toggle && (this._register({
        dispose: () => this.removeCheckbox()
      }), this._register(this.toggle), this._register(this.toggle.onChange(() => {
        this.setCheckbox(t);
      })));
    }
    setHover(t) {
      this.toggle && (this.hover ? this.hover.update(t.tooltip) : this.hover = this._register(this.hoverService.setupManagedHover(this.hoverDelegate, this.toggle.domNode, this.checkboxHoverContent(t))));
    }
    setCheckbox(t) {
      this.toggle && t.checkbox && (t.checkbox.isChecked = this.toggle.checked, this.toggle.setIcon(this.toggle.checked ? Oe.check : void 0), this.setHover(t.checkbox), this.setAccessibilityInformation(t.checkbox), this.checkboxStateHandler.setCheckboxState(t));
    }
    checkboxHoverContent(t) {
      return t.tooltip ? t.tooltip : t.isChecked ? k(3996, null) : k(3997, null);
    }
    setAccessibilityInformation(t) {
      this.toggle && t.accessibilityInformation && (this.toggle.domNode.ariaLabel = t.accessibilityInformation.label, t.accessibilityInformation.role && (this.toggle.domNode.role = t.accessibilityInformation.role));
    }
    removeCheckbox() {
      const t = this.checkboxContainer.children;
      for (const n of t) n.remove();
    }
  };
sqp.checkboxClass = "custom-view-tree-node-item-checkbox";
var oqp = sqp;
qn(), P5(), rf(), I(), we(), Hp(), nt(), Vn();
var aqp = vn("accessibleViewInformationService"),
  cia = class extends Ee {
    constructor(e) {
      super(), this._storageService = e;
    }
    hasShownAccessibleView(e) {
      return this._storageService.getBoolean(`${Gki}${e}`, -1, !1) === !0;
    }
  };
cia = re([C(0, _n)], cia);
var lia = class extends KI {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super({
      ...e,
      titleMenuId: Le.ViewTitle,
      donotForwardArgs: !1
    }, t, n, i, r, s, o, a, c, u, h);
    const {
      treeView: p
    } = yn.as(Am.ViewsRegistry).getView(e.id);
    this.treeView = p, this._register(this.treeView.onDidChangeActions(() => this.updateActions(), this)), this._register(this.treeView.onDidChangeTitle(g => this.updateTitle(g))), this._register(this.treeView.onDidChangeDescription(g => this.updateTitleDescription(g))), this._register(en(() => {
      this._container && this.treeView.container && this._container === this.treeView.container && this.treeView.setVisibility(!1);
    })), this._register(this.onDidChangeBodyVisibility(() => this.updateTreeVisibility())), this._register(this.treeView.onDidChangeWelcomeState(() => this._onDidChangeViewWelcomeState.fire())), e.title !== this.treeView.title && this.updateTitle(this.treeView.title), e.titleDescription !== this.treeView.description && this.updateTitleDescription(this.treeView.description), this._actionRunner = this._register(new dqp(l, () => this.treeView.getSelection())), this.updateTreeVisibility();
  }
  focus() {
    super.focus(), this.treeView.focus();
  }
  renderBody(e) {
    this._container = e, super.renderBody(e), this.renderTreeView(e);
  }
  shouldShowWelcome() {
    return (this.treeView.dataProvider === void 0 || !!this.treeView.dataProvider.isTreeEmpty) && (this.treeView.message === void 0 || this.treeView.message === "");
  }
  layoutBody(e, t) {
    super.layoutBody(e, t), this.layoutTreeView(e, t);
  }
  getOptimalWidth() {
    return this.treeView.getOptimalWidth();
  }
  renderTreeView(e) {
    this.treeView.show(e);
  }
  layoutTreeView(e, t) {
    this.treeView.layout(e, t);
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
lia = re([C(1, Yr), C(2, Jo), C(3, qt), C(4, Tn), C(5, ah), C(6, wt), C(7, zs), C(8, Gr), C(9, pi), C(10, _a), C(11, aqp)], lia);
var uia = class {
  constructor() {
    this.label = {
      label: "root"
    }, this.handle = "0", this.parentHandle = void 0, this.collapsibleState = RF.Expanded, this.children = void 0;
  }
};
function cqp(e) {
  return Fn.getCommand(e)?.precondition;
}
function lqp(e, t) {
  const n = e.originalId ? e.originalId : e.id,
    i = cqp(n);
  return i ? t.contextMatchesRules(i) : !0;
}
function uqp(e) {
  return !!e && typeof e != "string" && "element" in e && "disposables" in e;
}