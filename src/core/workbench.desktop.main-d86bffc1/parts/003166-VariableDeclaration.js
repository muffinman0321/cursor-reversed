var bMr = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.container = e, this.options = t, this.instantiationService = n, this.contextMenuService = i, this.viewModel = [];
  }
  show() {
    this.isVisible || (this.list || this.createNotificationsList(), this.isVisible = !0);
  }
  createNotificationsList() {
    this.listContainer = ze(".notifications-list-container");
    const e = this._register(this.instantiationService.createInstance($ei)),
      t = this.instantiationService.createInstance(Won, e),
      n = this.listDelegate = new oYk(this.listContainer),
      i = this.options,
      r = this.list = this._register(this.instantiationService.createInstance(WV, "NotificationsList", this.listContainer, n, [t], {
        ...i,
        setRowLineHeight: !1,
        horizontalScrolling: !1,
        overrideStyles: {
          listBackground: xEt
        },
        accessibilityProvider: this.instantiationService.createInstance(lFa, i)
      })),
      s = this._register(this.instantiationService.createInstance(IDt, IDt.ID, IDt.LABEL));
    this._register(r.onContextMenu(a => {
      a.element && this.contextMenuService.showContextMenu({
        getAnchor: () => a.anchor,
        getActions: () => [s],
        getActionsContext: () => a.element,
        actionRunner: e
      });
    })), this._register(r.onMouseDblClick(a => a.element.toggle()));
    const o = this._register(uw(r.getHTMLElement()));
    this._register(o.onDidBlur(() => {
      Ii(this.listContainer).document.hasFocus() && r.setFocus([]);
    })), Spe.bindTo(r.contextKeyService), this._register(r.onDidChangeSelection(a => {
      a.indexes.length > 0 && r.setSelection([]);
    })), this.container.appendChild(this.listContainer);
  }
  updateNotificationsList(e, t, n = []) {
    const [i, r] = Qle(this.list, this.listContainer),
      s = SM(r),
      o = i.getFocus()[0],
      a = this.viewModel[o];
    let c = null;
    if (typeof o == "number" && (c = i.getRelativeTop(o)), this.viewModel.splice(e, t, ...n), i.splice(e, t, n), i.layout(), this.viewModel.length === 0) this.hide();else if (typeof o == "number") {
      let l = 0;
      if (a) {
        let u = this.viewModel.indexOf(a);
        u === -1 && (u = o - 1), u < this.viewModel.length && u >= 0 && (l = u);
      }
      typeof c == "number" && i.reveal(l, c), i.setFocus([l]);
    }
    this.isVisible && s && i.domFocus();
  }
  updateNotificationHeight(e) {
    const t = this.viewModel.indexOf(e);
    if (t === -1) return;
    const [n, i] = Qle(this.list, this.listDelegate);
    n.updateElementHeight(t, i.getHeight(e)), n.layout();
  }
  hide() {
    !this.isVisible || !this.list || (this.isVisible = !1, this.list.splice(0, this.viewModel.length), this.viewModel = []);
  }
  focusFirst() {
    this.list && (this.list.focusFirst(), this.list.domFocus());
  }
  hasFocus() {
    return this.listContainer ? SM(this.listContainer) : !1;
  }
  layout(e, t) {
    this.listContainer && this.list && (this.listContainer.style.width = `${e}px`, typeof t == "number" && (this.list.getHTMLElement().style.maxHeight = `${t}px`), this.list.layout());
  }
  dispose() {
    this.hide(), super.dispose();
  }
};
bMr = re([C(2, wt), C(3, Jo)], bMr);
var lFa = class {
  constructor(e, t, n) {
    this._options = e, this._keybindingService = t, this._configurationService = n;
  }
  getAriaLabel(e) {
    let t;
    const n = this._keybindingService.lookupKeybinding("editor.action.accessibleView")?.getAriaLabel();
    return this._configurationService.getValue("accessibility.verbosity.notification") && (t = n ? k(3843, null, n) : k(3844, null)), e.source ? t ? k(3847, null, e.message.raw, e.source, t) : k(3848, null, e.message.raw, e.source) : t ? k(3845, null, e.message.raw, t) : k(3846, null, e.message.raw);
  }
  getWidgetAriaLabel() {
    return this._options.widgetAriaLabel ?? k(3849, null);
  }
  getRole() {
    return "dialog";
  }
};
lFa = re([C(1, Yr), C(2, qt)], lFa), nt(), Jt(), oc(), Gc(), ut(), tg(), zo(), ao(), Ir(), Id(), tr(), ro(), ka(), d0e(), QT();
var qje = class extends GW {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(n), this.container = e, this.model = t, this.instantiationService = i, this.layoutService = r, this.editorGroupService = o, this.keybindingService = a, this.notificationService = c, this.accessibilitySignalService = l, this.contextMenuService = u, this._onDidChangeVisibility = this._register(new be()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this.notificationsCenterVisibleContextKey = xcr.bindTo(s), this.registerListeners();
  }
  registerListeners() {
    this._register(this.model.onDidChangeNotification(e => this.onDidChangeNotification(e))), this._register(this.layoutService.onDidLayoutMainContainer(e => this.layout(Pc.lift(e)))), this._register(this.notificationService.onDidChangeFilter(() => this.onDidChangeFilter()));
  }
  onDidChangeFilter() {
    this.notificationService.getFilter() === Ok.ERROR && this.hide();
  }
  get isVisible() {
    return !!this._isVisible;
  }
  show() {
    if (this._isVisible) {
      const n = al(this.notificationsList);
      n.show(), n.focusFirst();
      return;
    }
    this.notificationsCenterContainer || this.create(), this.updateTitle();
    const [e, t] = Qle(this.notificationsList, this.notificationsCenterContainer);
    this._isVisible = !0, t.classList.add("visible"), e.show(), this.layout(this.workbenchDimensions), e.updateNotificationsList(0, 0, this.model.notifications), e.focusFirst(), this.updateStyles(), this.model.notifications.forEach(n => n.updateVisibility(!0)), this.notificationsCenterVisibleContextKey.set(!0), this._onDidChangeVisibility.fire();
  }
  updateTitle() {
    const [e, t] = Qle(this.notificationsCenterTitle, this.clearAllAction);
    this.model.notifications.length === 0 ? (e.textContent = k(3827, null), t.enabled = !1) : (e.textContent = k(3828, null), t.enabled = this.model.notifications.some(n => !n.hasProgress));
  }
  create() {
    this.notificationsCenterContainer = ze(".notifications-center"), this.notificationsCenterHeader = ze(".notifications-center-header"), this.notificationsCenterContainer.appendChild(this.notificationsCenterHeader), this.notificationsCenterTitle = ze("span.notifications-center-header-title"), this.notificationsCenterHeader.appendChild(this.notificationsCenterTitle);
    const e = ze(".notifications-center-header-toolbar");
    this.notificationsCenterHeader.appendChild(e);
    const t = this._register(this.instantiationService.createInstance($ei)),
      n = this,
      i = this._register(new pm(e, {
        ariaLabel: k(3829, null),
        actionRunner: t,
        actionViewItemProvider: (s, o) => {
          if (s.id === $on.ID) return this._register(this.instantiationService.createInstance(BV, s, {
            getActions() {
              const a = [uh({
                  id: Bon.ID,
                  label: n.notificationService.getFilter() === Ok.OFF ? k(3830, null) : k(3831, null),
                  run: () => n.notificationService.setFilter(n.notificationService.getFilter() === Ok.OFF ? Ok.ERROR : Ok.OFF)
                })],
                c = n.notificationService.getFilters().sort((l, u) => l.label.localeCompare(u.label));
              for (const l of c.slice(0, qje.MAX_NOTIFICATION_SOURCES)) a.length === 1 && a.push(new Jc()), a.push(uh({
                id: `${Bon.ID}.${l.id}`,
                label: l.label,
                checked: l.filter !== Ok.ERROR,
                run: () => n.notificationService.setFilter({
                  ...l,
                  filter: l.filter === Ok.ERROR ? Ok.OFF : Ok.ERROR
                })
              }));
              return c.length > qje.MAX_NOTIFICATION_SOURCES && (a.push(new Jc()), a.push(n._register(n.instantiationService.createInstance(Uon, Uon.ID, k(3832, null))))), a;
            }
          }, this.contextMenuService, {
            ...o,
            actionRunner: t,
            classNames: s.class,
            keybindingProvider: a => this.keybindingService.lookupKeybinding(a.id)
          }));
        }
      }));
    this.clearAllAction = this._register(this.instantiationService.createInstance(wDt, wDt.ID, wDt.LABEL)), i.push(this.clearAllAction, {
      icon: !0,
      label: !1,
      keybinding: this.getKeybindingLabel(this.clearAllAction)
    }), this.configureDoNotDisturbAction = this._register(this.instantiationService.createInstance($on, $on.ID, $on.LABEL)), i.push(this.configureDoNotDisturbAction, {
      icon: !0,
      label: !1
    });
    const r = this._register(this.instantiationService.createInstance(CDt, CDt.ID, CDt.LABEL));
    i.push(r, {
      icon: !0,
      label: !1,
      keybinding: this.getKeybindingLabel(r)
    }), this.notificationsList = this.instantiationService.createInstance(bMr, this.notificationsCenterContainer, {
      widgetAriaLabel: k(3833, null)
    }), this.container.appendChild(this.notificationsCenterContainer);
  }
  getKeybindingLabel(e) {
    const t = this.keybindingService.lookupKeybinding(e.id);
    return t ? t.getLabel() : null;
  }
  onDidChangeNotification(e) {
    if (!this._isVisible) return;
    let t = !1;
    const [n, i] = Qle(this.notificationsList, this.notificationsCenterContainer);
    switch (e.kind) {
      case 0:
        n.updateNotificationsList(e.index, 0, [e.item]), e.item.updateVisibility(!0);
        break;
      case 1:
        switch (e.detail) {
          case 2:
            n.updateNotificationsList(e.index, 1, [e.item]);
            break;
          case 1:
            e.item.expanded && n.updateNotificationHeight(e.item);
            break;
        }
        break;
      case 2:
        n.updateNotificationsList(e.index, 1, [e.item]);
        break;
      case 3:
        t = SM(i), n.updateNotificationsList(e.index, 1), e.item.updateVisibility(!1);
        break;
    }
    this.updateTitle(), this.model.notifications.length === 0 && (this.hide(), t && this.editorGroupService.activeGroup.focus());
  }
  hide() {
    if (!this._isVisible || !this.notificationsCenterContainer || !this.notificationsList) return;
    const e = SM(this.notificationsCenterContainer);
    this._isVisible = !1, this.notificationsCenterContainer.classList.remove("visible"), this.notificationsList.hide(), this.model.notifications.forEach(t => t.updateVisibility(!1)), this.notificationsCenterVisibleContextKey.set(!1), this._onDidChangeVisibility.fire(), e && this.editorGroupService.activeGroup.focus();
  }
  updateStyles() {
    if (this.notificationsCenterContainer && this.notificationsCenterHeader) {
      const e = this.getColor(ive);
      this.notificationsCenterContainer.style.boxShadow = e ? `0 0 8px 2px ${e}` : "";
      const t = this.getColor(Rrp);
      this.notificationsCenterContainer.style.border = t ? `1px solid ${t}` : "";
      const n = this.getColor(Drp);
      this.notificationsCenterHeader.style.color = n ?? "";
      const i = this.getColor(Z6o);
      this.notificationsCenterHeader.style.background = i ?? "";
    }
  }
  layout(e) {
    if (this.workbenchDimensions = e, this._isVisible && this.notificationsCenterContainer) {
      const t = qje.MAX_DIMENSIONS.width,
        n = qje.MAX_DIMENSIONS.height;
      let i = t,
        r = n;
      this.workbenchDimensions && (i = this.workbenchDimensions.width, i -= 16, r = this.workbenchDimensions.height - 35, this.layoutService.isVisible("workbench.parts.statusbar", rn) && (r -= 22), this.layoutService.isVisible("workbench.parts.titlebar", rn) && (r -= 22), r -= 24), al(this.notificationsList).layout(Math.min(t, i), Math.min(n, r));
    }
  }
  clearAll() {
    this.hide();
    for (const e of [...this.model.notifications]) e.hasProgress || e.close(), this.accessibilitySignalService.playSignal(Of.clear);
  }
};
qje.MAX_DIMENSIONS = new Pc(450, 400), qje.MAX_NOTIFICATION_SOURCES = 10, qje = re([C(2, Gr), C(3, wt), C(4, Vc), C(5, Tn), C(6, ys), C(7, Yr), C(8, pi), C(9, P0), C(10, Jo)], qje), I(), M1(), we(), ut(), tr();
var uFa = class extends Ee {
  constructor(e, t, n) {
    super(), this.model = e, this.statusbarService = t, this.notificationService = n, this.newNotificationsCount = 0, this.isNotificationsCenterVisible = !1, this.isNotificationsToastsVisible = !1, this.updateNotificationsCenterStatusItem(), e.statusMessage && this.doSetStatusMessage(e.statusMessage), this.registerListeners();
  }
  registerListeners() {
    this._register(this.model.onDidChangeNotification(e => this.onDidChangeNotification(e))), this._register(this.model.onDidChangeStatusMessage(e => this.onDidChangeStatusMessage(e))), this._register(this.notificationService.onDidChangeFilter(() => this.updateNotificationsCenterStatusItem()));
  }
  onDidChangeNotification(e) {
    this.isNotificationsCenterVisible || (e.kind === 0 ? this.newNotificationsCount++ : e.kind === 3 && this.newNotificationsCount > 0 && this.newNotificationsCount--), this.updateNotificationsCenterStatusItem();
  }
  updateNotificationsCenterStatusItem() {
    let e = 0;
    if (!this.isNotificationsCenterVisible && !this.isNotificationsToastsVisible) for (const n of this.model.notifications) n.hasProgress && e++;
    let t = {
      name: k(3850, null),
      text: `${e > 0 || this.newNotificationsCount > 0 ? "$(bell-dot)" : "$(bell)"}`,
      ariaLabel: k(3851, null),
      command: this.isNotificationsCenterVisible ? Uei : sFa,
      tooltip: this.getTooltip(e),
      showBeak: this.isNotificationsCenterVisible
    };
    this.notificationService.getFilter() === Ok.ERROR && (t = {
      ...t,
      text: `${e > 0 || this.newNotificationsCount > 0 ? "$(bell-slash-dot)" : "$(bell-slash)"}`,
      ariaLabel: k(3852, null),
      tooltip: k(3853, null)
    }), this.notificationsCenterStatusItem ? this.notificationsCenterStatusItem.update(t) : this.notificationsCenterStatusItem = this.statusbarService.addEntry(t, "status.notifications", 1, Number.NEGATIVE_INFINITY);
  }
  getTooltip(e) {
    return this.isNotificationsCenterVisible ? k(3854, null) : this.model.notifications.length === 0 ? k(3855, null) : e === 0 ? this.newNotificationsCount === 0 ? k(3856, null) : this.newNotificationsCount === 1 ? k(3857, null) : k(3858, null, this.newNotificationsCount) : this.newNotificationsCount === 0 ? k(3859, null, e) : this.newNotificationsCount === 1 ? k(3860, null, e) : k(3861, null, this.newNotificationsCount, e);
  }
  update(e, t) {
    let n = !1;
    this.isNotificationsCenterVisible !== e && (this.isNotificationsCenterVisible = e, this.newNotificationsCount = 0, n = !0), this.isNotificationsToastsVisible !== t && (this.isNotificationsToastsVisible = t, n = !0), n && this.updateNotificationsCenterStatusItem();
  }
  onDidChangeStatusMessage(e) {
    const t = e.item;
    switch (e.kind) {
      case 0:
        this.doSetStatusMessage(t);
        break;
      case 1:
        this.currentStatusMessage && this.currentStatusMessage[0] === t && (Oo(this.currentStatusMessage[1]), this.currentStatusMessage = void 0);
        break;
    }
  }
  doSetStatusMessage(e) {
    const t = e.message,
      n = e.options && typeof e.options.showAfter == "number" ? e.options.showAfter : 0,
      i = e.options && typeof e.options.hideAfter == "number" ? e.options.hideAfter : -1;
    this.currentStatusMessage && Oo(this.currentStatusMessage[1]);
    let r,
      s = setTimeout(() => {
        r = this.statusbarService.addEntry({
          name: k(3862, null),
          text: t,
          ariaLabel: t
        }, "status.message", 0, Number.NEGATIVE_INFINITY), s = null;
      }, n),
      o;
    const a = {
      dispose: () => {
        s && clearTimeout(s), o && clearTimeout(o), r?.dispose();
      }
    };
    i > 0 && (o = setTimeout(() => a.dispose(), i)), this.currentStatusMessage = [e, a];
  }
};
uFa = re([C(1, CS), C(2, pi)], uFa), I(), ut(), we(), Jt(), nt(), Ct(), ep(), My(), us(), oc(), Gc(), dn(), tr(), A5(), Nd(), Ul(), gn(), Ir(), Id(), ro(), Sn();
var Jme = class extends GW {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super(r), this.container = e, this.model = t, this.instantiationService = n, this.layoutService = i, this.editorGroupService = s, this.lifecycleService = a, this.hostService = c, this.configurationService = l, this._onDidChangeVisibility = this._register(new be()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this._isVisible = !1, this.mapNotificationToToast = new Map(), this.mapNotificationToDisposable = new Map(), this.addedToastsIntervalCounter = new oUc(Jme.SPAM_PROTECTION.interval), this.notificationsToastsVisibleContextKey = h2e.bindTo(o), this.registerListeners();
  }
  get isVisible() {
    return !!this._isVisible;
  }
  registerListeners() {
    this._register(this.layoutService.onDidLayoutMainContainer(e => this.layout(Pc.lift(e)))), this.lifecycleService.when(3).then(() => {
      this.model.notifications.forEach(e => this.addToast(e)), this._register(this.model.onDidChangeNotification(e => this.onDidChangeNotification(e)));
    }), this._register(this.model.onDidChangeFilter(({
      global: e,
      sources: t
    }) => {
      if (e === Ok.ERROR) this.hide();else if (t) for (const [n] of this.mapNotificationToToast) typeof n.sourceId == "string" && t.get(n.sourceId) === Ok.ERROR && n.severity !== _i.Error && n.priority !== Cy.URGENT && this.removeToast(n);
    })), this._register(this.configurationService.onDidChangeConfiguration(e => {
      e.affectsConfiguration("workbench.sideBar.location") && this.configureToastContainerPosition();
    })), this.configureToastContainerPosition();
  }
  onDidChangeNotification(e) {
    switch (e.kind) {
      case 0:
        return this.addToast(e.item);
      case 3:
        return this.removeToast(e.item);
    }
  }
  addToast(e) {
    if (this.isNotificationsCenterVisible || e.priority === Cy.SILENT) return;
    if (e.priority === Cy.OPTIONAL) {
      const n = mS();
      if (cu(n) && C5(n) && this.isElementInNotificationQuarter(n)) return;
    }
    if (this.addedToastsIntervalCounter.increment() > Jme.SPAM_PROTECTION.limit) return;
    const t = new We();
    this.mapNotificationToDisposable.set(e, t), t.add(E_(Ii(this.container), () => this.doAddToast(e, t)));
  }
  doAddToast(e, t) {
    if (this.shouldHideUntil && this.shouldHideUntil > Date.now()) return;
    let n = this.notificationsToastsContainer;
    n || (n = this.notificationsToastsContainer = ze(".notifications-toasts"), this.container.appendChild(n), this.configureToastContainerPosition()), n.classList.add("visible");
    const i = ze(".notification-toast-container"),
      r = n.firstChild;
    r ? n.insertBefore(i, r) : n.appendChild(i);
    const s = ze(".notification-toast");
    i.appendChild(s);
    const o = this.instantiationService.createInstance(bMr, s, {
      verticalScrollMode: u1.Hidden,
      widgetAriaLabel: e.source ? k(3864, null, e.message.raw, e.source) : k(3863, null, e.message.raw)
    });
    t.add(o);
    const a = {
      item: e,
      list: o,
      container: i,
      toast: s
    };
    this.mapNotificationToToast.set(e, a), t.add(en(() => this.updateToastVisibility(a, !1))), o.show();
    const c = this.computeMaxDimensions();
    this.layoutLists(c.width), o.updateNotificationsList(0, 0, [e]), this.layoutContainer(c.height), t.add(e.onDidChangeExpansion(() => {
      o.updateNotificationsList(0, 1, [e]);
    })), t.add(e.onDidChangeContent(l => {
      switch (l.kind) {
        case 2:
          o.updateNotificationsList(0, 1, [e]);
          break;
        case 1:
          e.expanded && o.updateNotificationHeight(e);
          break;
      }
    })), t.add(It.once(e.onDidClose)(() => {
      this.removeToast(e);
    })), this.purgeNotification(e, i, o, t), this.updateStyles(), this.notificationsToastsVisibleContextKey.set(!0), s.classList.add("notification-fade-in"), t.add(Yt(s, "transitionend", () => {
      s.classList.remove("notification-fade-in"), s.classList.add("notification-fade-in-done");
    })), e.updateVisibility(!0), this._isVisible || (this._isVisible = !0, this._onDidChangeVisibility.fire());
  }
  purgeNotification(e, t, n, i) {
    let r = !1;
    i.add(Yt(t, On.MOUSE_OVER, () => r = !0)), i.add(Yt(t, On.MOUSE_OUT, () => r = !1));
    let s, o;
    const a = () => {
      s = setTimeout(() => {
        this.hostService.hasFocus ? e.sticky || n.hasFocus() || r ? a() : this.removeToast(e) : o || (o = this.hostService.onDidChangeFocus(c => {
          c && a();
        }), i.add(o));
      }, Jme.PURGE_TIMEOUT[e.severity]);
    };
    a(), i.add(en(() => clearTimeout(s)));
  }
  removeToast(e) {
    let t = !1;
    const n = this.mapNotificationToToast.get(e);
    n && (SM(n.container) && (t = !(this.focusNext() || this.focusPrevious())), this.mapNotificationToToast.delete(e));
    const i = this.mapNotificationToDisposable.get(e);
    i && (Oo(i), this.mapNotificationToDisposable.delete(e)), this.mapNotificationToToast.size > 0 ? this.layout(this.workbenchDimensions) : (this.doHide(), t && this.editorGroupService.activeGroup.focus());
  }
  removeToasts() {
    this.mapNotificationToToast.clear(), this.mapNotificationToDisposable.forEach(e => Oo(e)), this.mapNotificationToDisposable.clear(), this.doHide();
  }
  doHide() {
    this.notificationsToastsContainer?.classList.remove("visible"), this.notificationsToastsVisibleContextKey.set(!1), this._isVisible && (this._isVisible = !1, this._onDidChangeVisibility.fire());
  }
  hide() {
    const e = this.notificationsToastsContainer ? SM(this.notificationsToastsContainer) : !1;
    this.removeToasts(), e && this.editorGroupService.activeGroup.focus();
  }
  hideForMs(e) {
    this.shouldHideUntil = Date.now() + e, this.hide();
  }
  focus() {
    const e = this.getToasts(2);
    return e.length > 0 ? (e[0].list.focusFirst(), !0) : !1;
  }
  focusNext() {
    const e = this.getToasts(2);
    for (let t = 0; t < e.length; t++) if (e[t].list.hasFocus()) {
      const i = e[t + 1];
      if (i) return i.list.focusFirst(), !0;
      break;
    }
    return !1;
  }
  focusPrevious() {
    const e = this.getToasts(2);
    for (let t = 0; t < e.length; t++) if (e[t].list.hasFocus()) {
      const i = e[t - 1];
      if (i) return i.list.focusFirst(), !0;
      break;
    }
    return !1;
  }
  focusFirst() {
    const e = this.getToasts(2)[0];
    return e ? (e.list.focusFirst(), !0) : !1;
  }
  focusLast() {
    const e = this.getToasts(2);
    return e.length > 0 ? (e[e.length - 1].list.focusFirst(), !0) : !1;
  }
  update(e) {
    this.isNotificationsCenterVisible !== e && (this.isNotificationsCenterVisible = e, this.isNotificationsCenterVisible && this.removeToasts());
  }
  updateStyles() {
    this.mapNotificationToToast.forEach(({
      toast: e
    }) => {
      const t = this.getColor(xEt);
      e.style.background = t || "";
      const n = this.getColor(ive);
      e.style.boxShadow = n ? `0 0 8px 2px ${n}` : "";
      const i = this.getColor(Mrp);
      e.style.border = i ? `1px solid ${i}` : "";
    });
  }
  getToasts(e) {
    const t = [];
    return this.mapNotificationToToast.forEach(n => {
      switch (e) {
        case 0:
          t.push(n);
          break;
        case 1:
          this.isToastInDOM(n) || t.push(n);
          break;
        case 2:
          this.isToastInDOM(n) && t.push(n);
          break;
      }
    }), t.reverse();
  }
  layout(e) {
    this.workbenchDimensions = e;
    const t = this.computeMaxDimensions();
    t.height && this.layoutContainer(t.height), this.layoutLists(t.width);
  }
  computeMaxDimensions() {
    const e = Jme.MAX_WIDTH;
    let t = e,
      n;
    return this.workbenchDimensions && (t = this.workbenchDimensions.width, t -= 16, n = this.workbenchDimensions.height, this.layoutService.isVisible("workbench.parts.statusbar", rn) && (n -= 22), this.layoutService.isVisible("workbench.parts.titlebar", rn) && (n -= 22), n -= 24), n = typeof n == "number" ? Math.round(n * .618) : 0, new Pc(Math.min(e, t), n);
  }
  layoutLists(e) {
    this.mapNotificationToToast.forEach(({
      list: t
    }) => t.layout(e));
  }
  layoutContainer(e) {
    let t = 0;
    for (const n of this.getToasts(0)) {
      if (t === Jme.MAX_NOTIFICATIONS || e < 0) {
        this.updateToastVisibility(n, !1);
        continue;
      }
      n.container.style.opacity = "0", this.updateToastVisibility(n, !0), e -= n.container.offsetHeight;
      const i = e >= 0;
      this.updateToastVisibility(n, i), n.container.style.opacity = "", i && t++;
    }
  }
  updateToastVisibility(e, t) {
    if (this.isToastInDOM(e) === t) return;
    const n = al(this.notificationsToastsContainer);
    t ? n.appendChild(e.container) : e.container.remove(), e.item.updateVisibility(t);
  }
  isToastInDOM(e) {
    return !!e.container.parentElement;
  }
  isElementInNotificationQuarter(e) {
    const t = Nk(e),
      n = wV(this.layoutService.mainContainer);
    return this.layoutService.getSideBarPosition() === 1 ? t.left > n.width / 2 && t.top > n.height / 2 : t.left < n.width / 2 && t.top > n.height / 2;
  }
  configureToastContainerPosition() {
    const e = this.notificationsToastsContainer;
    if (!e) return;
    !(this.layoutService.getSideBarPosition() === 1) ? (e.style.left = "3px", e.style.right = "unset") : (e.style.left = "unset", e.style.right = "3px");
  }
};
Jme.MAX_WIDTH = 450, Jme.MAX_NOTIFICATIONS = 3, Jme.PURGE_TIMEOUT = {
  [_i.Info]: 15e3,
  [_i.Warning]: 18e3,
  [_i.Error]: 2e4,
  [_i.Success]: 15e3
}, Jme.SPAM_PROTECTION = {
  interval: 800,
  limit: Jme.MAX_NOTIFICATIONS
}, Jme = re([C(2, wt), C(3, Vc), C(4, Gr), C(5, ys), C(6, Tn), C(7, Ed), C(8, ec), C(9, qt)], Jme), I(), us(), My(), qn(), Jt(), e_(), oc(), ro(), yx((e, t) => {
  const n = PXt(e);
  t.addRule(`.monaco-workbench { background-color: ${n}; }`);
  const i = e.getColor(Oss);
  if (i && t.addRule(`.monaco-workbench ::selection { background-color: ${i}; }`), Fl) {
    const r = e.getColor(BXt);
    if (r) {
      const s = "monaco-workbench-meta-theme-color";
      let o = rn.document.getElementById(s);
      o || (o = t$c(), o.name = "theme-color", o.id = s), o.content = r.toString();
    }
  }
  rue && t.addRule(`
			body.web {
				touch-action: none;
			}
			.monaco-workbench .monaco-editor .view-lines {
				user-select: text;
				-webkit-user-select: text;
			}
		`), tN && bns() && t.addRule(`body { background-color: ${n}; }`);
}), I(), xo(), we(), Ir(), hm(), fv();
var f$m = "disposable_leak_reporting";
function aYk(e, t) {
  return t && e !== "false";
}
function cYk() {
  S6c(aYk(localStorage.getItem(Nis), Dc.developmentTooling));
}
function lYk(e, t) {
  const n = v$m(e);
  u2(e), JKe(e, {
    "cursor.memory.leak.type": t,
    "cursor.memory.leak.stackKey": n
  });
}
function uYk(e, t) {
  console.warn(`[LEAK REPORT ${t}] stackKey=${v$m(e)}
${e.stack ?? e.message}`);
}
function dYk(e) {
  const t = [e.console, e.telemetry].filter(Pl);
  if (t.length !== 0) return (n, i) => {
    for (const r of t) r(n, i);
  };
}
function hYk(e) {
  const t = () => {
    const n = e.checkFeatureGate(f$m, {
      disableExposureLog: !0
    });
    w6c(dYk({
      console: Dc.developmentTooling ? uYk : void 0,
      telemetry: n ? lYk : void 0
    }));
  };
  return t(), e.onDidChangeGates(n => {
    (!n.changedGates || n.changedGates.has(f$m)) && t();
  });
}
function v$m(e) {
  const n = (e.stack || "").split(`
`),
    i = [],
    r = new Set();
  for (const s of n) {
    const o = pYk(s);
    if (o && mYk(o)) {
      const a = gYk(o);
      a && !r.has(a) && (i.push(a), r.add(a));
    }
  }
  return i.length > 0 ? i.join("/") : "unknown";
}
function pYk(e) {
  return e.match(/\/out\/(.+?)\.js/)?.[1];
}
function mYk(e) {
  return !["vs/base/common", "external/solid/", "solid-js/", "/tracing/", "/render/", "/reactive/"].some(n => e.includes(n));
}
function gYk(e) {
  const t = e.split("/"),
    n = t[t.length - 1];
  if (n.includes("Component") || n.includes("Modal") || n.includes("Pane") || n.includes("Context")) return n;
  if (e.includes("vs/workbench/contrib/")) {
    const i = t.findIndex(r => r === "contrib");
    if (i >= 0 && i + 1 < t.length) {
      const r = t[i + 1];
      return n.includes("Component") || n.includes("Modal") || n.includes("Pane") ? n : r;
    }
  }
  return n;
}