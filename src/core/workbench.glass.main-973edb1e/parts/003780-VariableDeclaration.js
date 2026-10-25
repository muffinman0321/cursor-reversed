var mio = class extends at {
  constructor(t, e, n, i) {
    super(), this.container = t, this.options = e, this.instantiationService = n, this.contextMenuService = i, this.viewModel = [];
  }
  show() {
    this.isVisible || (this.list || this.createNotificationsList(), this.isVisible = !0);
  }
  createNotificationsList() {
    this.listContainer = wi(".notifications-list-container");
    const t = this._register(this.instantiationService.createInstance(per)),
      e = this.instantiationService.createInstance(IWn, t),
      n = this.listDelegate = new eOx(this.listContainer),
      i = this.options,
      r = this.list = this._register(this.instantiationService.createInstance(nit, "NotificationsList", this.listContainer, n, [e], {
        ...i,
        setRowLineHeight: !1,
        horizontalScrolling: !1,
        overrideStyles: {
          listBackground: AXt
        },
        accessibilityProvider: this.instantiationService.createInstance(_uu, i)
      })),
      s = this._register(this.instantiationService.createInstance(Oan, Oan.ID, Oan.LABEL));
    this._register(r.onContextMenu(a => {
      a.element && this.contextMenuService.showContextMenu({
        getAnchor: () => a.anchor,
        getActions: () => [s],
        getActionsContext: () => a.element,
        actionRunner: t
      });
    })), this._register(r.onMouseDblClick(a => a.element.toggle()));
    const o = this._register(U3(r.getHTMLElement()));
    this._register(o.onDidBlur(() => {
      Qr(this.listContainer).document.hasFocus() && r.setFocus([]);
    })), _Te.bindTo(r.contextKeyService), this._register(r.onDidChangeSelection(a => {
      a.indexes.length > 0 && r.setSelection([]);
    })), this.container.appendChild(this.listContainer);
  }
  updateNotificationsList(t, e, n = []) {
    const [i, r] = wke(this.list, this.listContainer),
      s = ooe(r),
      o = i.getFocus()[0],
      a = this.viewModel[o];
    let l = null;
    if (typeof o == "number" && (l = i.getRelativeTop(o)), this.viewModel.splice(t, e, ...n), i.splice(t, e, n), i.layout(), this.viewModel.length === 0) this.hide();else if (typeof o == "number") {
      let c = 0;
      if (a) {
        let u = this.viewModel.indexOf(a);
        u === -1 && (u = o - 1), u < this.viewModel.length && u >= 0 && (c = u);
      }
      typeof l == "number" && i.reveal(c, l), i.setFocus([c]);
    }
    this.isVisible && s && i.domFocus();
  }
  updateNotificationHeight(t) {
    const e = this.viewModel.indexOf(t);
    if (e === -1) return;
    const [n, i] = wke(this.list, this.listDelegate);
    n.updateElementHeight(e, i.getHeight(t)), n.layout();
  }
  hide() {
    !this.isVisible || !this.list || (this.isVisible = !1, this.list.splice(0, this.viewModel.length), this.viewModel = []);
  }
  focusFirst() {
    this.list && (this.list.focusFirst(), this.list.domFocus());
  }
  hasFocus() {
    return this.listContainer ? ooe(this.listContainer) : !1;
  }
  layout(t, e) {
    this.listContainer && this.list && (this.listContainer.style.width = `${t}px`, typeof e == "number" && (this.list.getHTMLElement().style.maxHeight = `${e}px`), this.list.layout());
  }
  dispose() {
    this.hide(), super.dispose();
  }
};
mio = Ae([F(2, _n), F(3, Og)], mio);
var _uu = class {
  constructor(t, e, n) {
    this._options = t, this._keybindingService = e, this._configurationService = n;
  }
  getAriaLabel(t) {
    let e;
    const n = this._keybindingService.lookupKeybinding("editor.action.accessibleView")?.getAriaLabel();
    return this._configurationService.getValue("accessibility.verbosity.notification") && (e = n ? D(3843, null, n) : D(3844, null)), t.source ? e ? D(3847, null, t.message.raw, t.source, e) : D(3848, null, t.message.raw, t.source) : e ? D(3845, null, t.message.raw, e) : D(3846, null, t.message.raw);
  }
  getWidgetAriaLabel() {
    return this._options.widgetAriaLabel ?? D(3849, null);
  }
  getRole() {
    return "dialog";
  }
};
_uu = Ae([F(1, Nl), F(2, fi)], _uu), kt(), qn(), Ip(), Nd(), Lt(), FT(), gu(), nu(), Eo(), ug(), Gs(), Ns(), wg(), Fci(), p2();
var sft = class extends eRe {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    super(n), this.container = t, this.model = e, this.instantiationService = i, this.layoutService = r, this.editorGroupService = o, this.keybindingService = a, this.notificationService = l, this.accessibilitySignalService = c, this.contextMenuService = u, this._onDidChangeVisibility = this._register(new Ze()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this.notificationsCenterVisibleContextKey = Dgs.bindTo(s), this.registerListeners();
  }
  registerListeners() {
    this._register(this.model.onDidChangeNotification(t => this.onDidChangeNotification(t))), this._register(this.layoutService.onDidLayoutMainContainer(t => this.layout(ed.lift(t)))), this._register(this.notificationService.onDidChangeFilter(() => this.onDidChangeFilter()));
  }
  onDidChangeFilter() {
    this.notificationService.getFilter() === LT.ERROR && this.hide();
  }
  get isVisible() {
    return !!this._isVisible;
  }
  show() {
    if (this._isVisible) {
      const n = Pd(this.notificationsList);
      n.show(), n.focusFirst();
      return;
    }
    this.notificationsCenterContainer || this.create(), this.updateTitle();
    const [t, e] = wke(this.notificationsList, this.notificationsCenterContainer);
    this._isVisible = !0, e.classList.add("visible"), t.show(), this.layout(this.workbenchDimensions), t.updateNotificationsList(0, 0, this.model.notifications), t.focusFirst(), this.updateStyles(), this.model.notifications.forEach(n => n.updateVisibility(!0)), this.notificationsCenterVisibleContextKey.set(!0), this._onDidChangeVisibility.fire();
  }
  updateTitle() {
    const [t, e] = wke(this.notificationsCenterTitle, this.clearAllAction);
    this.model.notifications.length === 0 ? (t.textContent = D(3827, null), e.enabled = !1) : (t.textContent = D(3828, null), e.enabled = this.model.notifications.some(n => !n.hasProgress));
  }
  create() {
    this.notificationsCenterContainer = wi(".notifications-center"), this.notificationsCenterHeader = wi(".notifications-center-header"), this.notificationsCenterContainer.appendChild(this.notificationsCenterHeader), this.notificationsCenterTitle = wi("span.notifications-center-header-title"), this.notificationsCenterHeader.appendChild(this.notificationsCenterTitle);
    const t = wi(".notifications-center-header-toolbar");
    this.notificationsCenterHeader.appendChild(t);
    const e = this._register(this.instantiationService.createInstance(per)),
      n = this,
      i = this._register(new cR(t, {
        ariaLabel: D(3829, null),
        actionRunner: e,
        actionViewItemProvider: (s, o) => {
          if (s.id === TWn.ID) return this._register(this.instantiationService.createInstance(qnt, s, {
            getActions() {
              const a = [Cf({
                  id: wWn.ID,
                  label: n.notificationService.getFilter() === LT.OFF ? D(3830, null) : D(3831, null),
                  run: () => n.notificationService.setFilter(n.notificationService.getFilter() === LT.OFF ? LT.ERROR : LT.OFF)
                })],
                l = n.notificationService.getFilters().sort((c, u) => c.label.localeCompare(u.label));
              for (const c of l.slice(0, sft.MAX_NOTIFICATION_SOURCES)) a.length === 1 && a.push(new Qh()), a.push(Cf({
                id: `${wWn.ID}.${c.id}`,
                label: c.label,
                checked: c.filter !== LT.ERROR,
                run: () => n.notificationService.setFilter({
                  ...c,
                  filter: c.filter === LT.ERROR ? LT.OFF : LT.ERROR
                })
              }));
              return l.length > sft.MAX_NOTIFICATION_SOURCES && (a.push(new Qh()), a.push(n._register(n.instantiationService.createInstance(CWn, CWn.ID, D(3832, null))))), a;
            }
          }, this.contextMenuService, {
            ...o,
            actionRunner: e,
            classNames: s.class,
            keybindingProvider: a => this.keybindingService.lookupKeybinding(a.id)
          }));
        }
      }));
    this.clearAllAction = this._register(this.instantiationService.createInstance(Man, Man.ID, Man.LABEL)), i.push(this.clearAllAction, {
      icon: !0,
      label: !1,
      keybinding: this.getKeybindingLabel(this.clearAllAction)
    }), this.configureDoNotDisturbAction = this._register(this.instantiationService.createInstance(TWn, TWn.ID, TWn.LABEL)), i.push(this.configureDoNotDisturbAction, {
      icon: !0,
      label: !1
    });
    const r = this._register(this.instantiationService.createInstance(Dan, Dan.ID, Dan.LABEL));
    i.push(r, {
      icon: !0,
      label: !1,
      keybinding: this.getKeybindingLabel(r)
    }), this.notificationsList = this.instantiationService.createInstance(mio, this.notificationsCenterContainer, {
      widgetAriaLabel: D(3833, null)
    }), this.container.appendChild(this.notificationsCenterContainer);
  }
  getKeybindingLabel(t) {
    const e = this.keybindingService.lookupKeybinding(t.id);
    return e ? e.getLabel() : null;
  }
  onDidChangeNotification(t) {
    if (!this._isVisible) return;
    let e = !1;
    const [n, i] = wke(this.notificationsList, this.notificationsCenterContainer);
    switch (t.kind) {
      case 0:
        n.updateNotificationsList(t.index, 0, [t.item]), t.item.updateVisibility(!0);
        break;
      case 1:
        switch (t.detail) {
          case 2:
            n.updateNotificationsList(t.index, 1, [t.item]);
            break;
          case 1:
            t.item.expanded && n.updateNotificationHeight(t.item);
            break;
        }
        break;
      case 2:
        n.updateNotificationsList(t.index, 1, [t.item]);
        break;
      case 3:
        e = ooe(i), n.updateNotificationsList(t.index, 1), t.item.updateVisibility(!1);
        break;
    }
    this.updateTitle(), this.model.notifications.length === 0 && (this.hide(), e && this.editorGroupService.activeGroup.focus());
  }
  hide() {
    if (!this._isVisible || !this.notificationsCenterContainer || !this.notificationsList) return;
    const t = ooe(this.notificationsCenterContainer);
    this._isVisible = !1, this.notificationsCenterContainer.classList.remove("visible"), this.notificationsList.hide(), this.model.notifications.forEach(e => e.updateVisibility(!1)), this.notificationsCenterVisibleContextKey.set(!1), this._onDidChangeVisibility.fire(), t && this.editorGroupService.activeGroup.focus();
  }
  updateStyles() {
    if (this.notificationsCenterContainer && this.notificationsCenterHeader) {
      const t = this.getColor(ZAe);
      this.notificationsCenterContainer.style.boxShadow = t ? `0 0 8px 2px ${t}` : "";
      const e = this.getColor(Sng);
      this.notificationsCenterContainer.style.border = e ? `1px solid ${e}` : "";
      const n = this.getColor(wng);
      this.notificationsCenterHeader.style.color = n ?? "";
      const i = this.getColor(qxl);
      this.notificationsCenterHeader.style.background = i ?? "";
    }
  }
  layout(t) {
    if (this.workbenchDimensions = t, this._isVisible && this.notificationsCenterContainer) {
      const e = sft.MAX_DIMENSIONS.width,
        n = sft.MAX_DIMENSIONS.height;
      let i = e,
        r = n;
      this.workbenchDimensions && (i = this.workbenchDimensions.width, i -= 16, r = this.workbenchDimensions.height - 35, this.layoutService.isVisible("workbench.parts.statusbar", Ut) && (r -= 22), this.layoutService.isVisible("workbench.parts.titlebar", Ut) && (r -= 22), r -= 24), Pd(this.notificationsList).layout(Math.min(e, i), Math.min(n, r));
    }
  }
  clearAll() {
    this.hide();
    for (const t of [...this.model.notifications]) t.hasProgress || t.close(), this.accessibilitySignalService.playSignal(Nb.clear);
  }
};
sft.MAX_DIMENSIONS = new ed(450, 400), sft.MAX_NOTIFICATION_SOURCES = 10, sft = Ae([F(2, Ul), F(3, _n), F(4, Td), F(5, Dr), F(6, wa), F(7, Nl), F(8, $r), F(9, Fx), F(10, Og)], sft), E(), fL(), Ve(), Lt(), Gs();
var buu = class extends at {
  constructor(t, e, n) {
    super(), this.model = t, this.statusbarService = e, this.notificationService = n, this.newNotificationsCount = 0, this.isNotificationsCenterVisible = !1, this.isNotificationsToastsVisible = !1, this.updateNotificationsCenterStatusItem(), t.statusMessage && this.doSetStatusMessage(t.statusMessage), this.registerListeners();
  }
  registerListeners() {
    this._register(this.model.onDidChangeNotification(t => this.onDidChangeNotification(t))), this._register(this.model.onDidChangeStatusMessage(t => this.onDidChangeStatusMessage(t))), this._register(this.notificationService.onDidChangeFilter(() => this.updateNotificationsCenterStatusItem()));
  }
  onDidChangeNotification(t) {
    this.isNotificationsCenterVisible || (t.kind === 0 ? this.newNotificationsCount++ : t.kind === 3 && this.newNotificationsCount > 0 && this.newNotificationsCount--), this.updateNotificationsCenterStatusItem();
  }
  updateNotificationsCenterStatusItem() {
    let t = 0;
    if (!this.isNotificationsCenterVisible && !this.isNotificationsToastsVisible) for (const n of this.model.notifications) n.hasProgress && t++;
    let e = {
      name: D(3850, null),
      text: `${t > 0 || this.newNotificationsCount > 0 ? "$(bell-dot)" : "$(bell)"}`,
      ariaLabel: D(3851, null),
      command: this.isNotificationsCenterVisible ? her : muu,
      tooltip: this.getTooltip(t),
      showBeak: this.isNotificationsCenterVisible
    };
    this.notificationService.getFilter() === LT.ERROR && (e = {
      ...e,
      text: `${t > 0 || this.newNotificationsCount > 0 ? "$(bell-slash-dot)" : "$(bell-slash)"}`,
      ariaLabel: D(3852, null),
      tooltip: D(3853, null)
    }), this.notificationsCenterStatusItem ? this.notificationsCenterStatusItem.update(e) : this.notificationsCenterStatusItem = this.statusbarService.addEntry(e, "status.notifications", 1, Number.NEGATIVE_INFINITY);
  }
  getTooltip(t) {
    return this.isNotificationsCenterVisible ? D(3854, null) : this.model.notifications.length === 0 ? D(3855, null) : t === 0 ? this.newNotificationsCount === 0 ? D(3856, null) : this.newNotificationsCount === 1 ? D(3857, null) : D(3858, null, this.newNotificationsCount) : this.newNotificationsCount === 0 ? D(3859, null, t) : this.newNotificationsCount === 1 ? D(3860, null, t) : D(3861, null, this.newNotificationsCount, t);
  }
  update(t, e) {
    let n = !1;
    this.isNotificationsCenterVisible !== t && (this.isNotificationsCenterVisible = t, this.newNotificationsCount = 0, n = !0), this.isNotificationsToastsVisible !== e && (this.isNotificationsToastsVisible = e, n = !0), n && this.updateNotificationsCenterStatusItem();
  }
  onDidChangeStatusMessage(t) {
    const e = t.item;
    switch (t.kind) {
      case 0:
        this.doSetStatusMessage(e);
        break;
      case 1:
        this.currentStatusMessage && this.currentStatusMessage[0] === e && (Bc(this.currentStatusMessage[1]), this.currentStatusMessage = void 0);
        break;
    }
  }
  doSetStatusMessage(t) {
    const e = t.message,
      n = t.options && typeof t.options.showAfter == "number" ? t.options.showAfter : 0,
      i = t.options && typeof t.options.hideAfter == "number" ? t.options.hideAfter : -1;
    this.currentStatusMessage && Bc(this.currentStatusMessage[1]);
    let r,
      s = setTimeout(() => {
        r = this.statusbarService.addEntry({
          name: D(3862, null),
          text: e,
          ariaLabel: e
        }, "status.message", 0, Number.NEGATIVE_INFINITY), s = null;
      }, n),
      o;
    const a = {
      dispose: () => {
        s && clearTimeout(s), o && clearTimeout(o), r?.dispose();
      }
    };
    i > 0 && (o = setTimeout(() => a.dispose(), i)), this.currentStatusMessage = [t, a];
  }
};
buu = Ae([F(1, zD), F(2, $r)], buu), E(), Lt(), Ve(), qn(), kt(), qt(), Iv(), L2(), jl(), Ip(), Nd(), Vi(), Gs(), Xte(), jp(), bd(), Xn(), Eo(), ug(), Ns(), ur();
var IIe = class extends eRe {
  constructor(t, e, n, i, r, s, o, a, l, c) {
    super(r), this.container = t, this.model = e, this.instantiationService = n, this.layoutService = i, this.editorGroupService = s, this.lifecycleService = a, this.hostService = l, this.configurationService = c, this._onDidChangeVisibility = this._register(new Ze()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this._isVisible = !1, this.mapNotificationToToast = new Map(), this.mapNotificationToDisposable = new Map(), this.addedToastsIntervalCounter = new sfd(IIe.SPAM_PROTECTION.interval), this.notificationsToastsVisibleContextKey = vVe.bindTo(o), this.registerListeners();
  }
  get isVisible() {
    return !!this._isVisible;
  }
  registerListeners() {
    this._register(this.layoutService.onDidLayoutMainContainer(t => this.layout(ed.lift(t)))), this.lifecycleService.when(3).then(() => {
      this.model.notifications.forEach(t => this.addToast(t)), this._register(this.model.onDidChangeNotification(t => this.onDidChangeNotification(t)));
    }), this._register(this.model.onDidChangeFilter(({
      global: t,
      sources: e
    }) => {
      if (t === LT.ERROR) this.hide();else if (e) for (const [n] of this.mapNotificationToToast) typeof n.sourceId == "string" && e.get(n.sourceId) === LT.ERROR && n.severity !== ii.Error && n.priority !== $S.URGENT && this.removeToast(n);
    })), this._register(this.configurationService.onDidChangeConfiguration(t => {
      t.affectsConfiguration("workbench.sideBar.location") && this.configureToastContainerPosition();
    })), this.configureToastContainerPosition();
  }
  onDidChangeNotification(t) {
    switch (t.kind) {
      case 0:
        return this.addToast(t.item);
      case 3:
        return this.removeToast(t.item);
    }
  }
  addToast(t) {
    if (this.isNotificationsCenterVisible || t.priority === $S.SILENT) return;
    if (t.priority === $S.OPTIONAL) {
      const n = Y0();
      if (Vc(n) && Gte(n) && this.isElementInNotificationQuarter(n)) return;
    }
    if (this.addedToastsIntervalCounter.increment() > IIe.SPAM_PROTECTION.limit) return;
    const e = new Pt();
    this.mapNotificationToDisposable.set(t, e), e.add(sT(Qr(this.container), () => this.doAddToast(t, e)));
  }
  doAddToast(t, e) {
    if (this.shouldHideUntil && this.shouldHideUntil > Date.now()) return;
    let n = this.notificationsToastsContainer;
    n || (n = this.notificationsToastsContainer = wi(".notifications-toasts"), this.container.appendChild(n), this.configureToastContainerPosition()), n.classList.add("visible");
    const i = wi(".notification-toast-container"),
      r = n.firstChild;
    r ? n.insertBefore(i, r) : n.appendChild(i);
    const s = wi(".notification-toast");
    i.appendChild(s);
    const o = this.instantiationService.createInstance(mio, s, {
      verticalScrollMode: oO.Hidden,
      widgetAriaLabel: t.source ? D(3864, null, t.message.raw, t.source) : D(3863, null, t.message.raw)
    });
    e.add(o);
    const a = {
      item: t,
      list: o,
      container: i,
      toast: s
    };
    this.mapNotificationToToast.set(t, a), e.add(On(() => this.updateToastVisibility(a, !1))), o.show();
    const l = this.computeMaxDimensions();
    this.layoutLists(l.width), o.updateNotificationsList(0, 0, [t]), this.layoutContainer(l.height), e.add(t.onDidChangeExpansion(() => {
      o.updateNotificationsList(0, 1, [t]);
    })), e.add(t.onDidChangeContent(c => {
      switch (c.kind) {
        case 2:
          o.updateNotificationsList(0, 1, [t]);
          break;
        case 1:
          t.expanded && o.updateNotificationHeight(t);
          break;
      }
    })), e.add(sn.once(t.onDidClose)(() => {
      this.removeToast(t);
    })), this.purgeNotification(t, i, o, e), this.updateStyles(), this.notificationsToastsVisibleContextKey.set(!0), s.classList.add("notification-fade-in"), e.add(si(s, "transitionend", () => {
      s.classList.remove("notification-fade-in"), s.classList.add("notification-fade-in-done");
    })), t.updateVisibility(!0), this._isVisible || (this._isVisible = !0, this._onDidChangeVisibility.fire());
  }
  purgeNotification(t, e, n, i) {
    let r = !1;
    i.add(si(e, Mr.MOUSE_OVER, () => r = !0)), i.add(si(e, Mr.MOUSE_OUT, () => r = !1));
    let s, o;
    const a = () => {
      s = setTimeout(() => {
        this.hostService.hasFocus ? t.sticky || n.hasFocus() || r ? a() : this.removeToast(t) : o || (o = this.hostService.onDidChangeFocus(l => {
          l && a();
        }), i.add(o));
      }, IIe.PURGE_TIMEOUT[t.severity]);
    };
    a(), i.add(On(() => clearTimeout(s)));
  }
  removeToast(t) {
    let e = !1;
    const n = this.mapNotificationToToast.get(t);
    n && (ooe(n.container) && (e = !(this.focusNext() || this.focusPrevious())), this.mapNotificationToToast.delete(t));
    const i = this.mapNotificationToDisposable.get(t);
    i && (Bc(i), this.mapNotificationToDisposable.delete(t)), this.mapNotificationToToast.size > 0 ? this.layout(this.workbenchDimensions) : (this.doHide(), e && this.editorGroupService.activeGroup.focus());
  }
  removeToasts() {
    this.mapNotificationToToast.clear(), this.mapNotificationToDisposable.forEach(t => Bc(t)), this.mapNotificationToDisposable.clear(), this.doHide();
  }
  doHide() {
    this.notificationsToastsContainer?.classList.remove("visible"), this.notificationsToastsVisibleContextKey.set(!1), this._isVisible && (this._isVisible = !1, this._onDidChangeVisibility.fire());
  }
  hide() {
    const t = this.notificationsToastsContainer ? ooe(this.notificationsToastsContainer) : !1;
    this.removeToasts(), t && this.editorGroupService.activeGroup.focus();
  }
  hideForMs(t) {
    this.shouldHideUntil = Date.now() + t, this.hide();
  }
  focus() {
    const t = this.getToasts(2);
    return t.length > 0 ? (t[0].list.focusFirst(), !0) : !1;
  }
  focusNext() {
    const t = this.getToasts(2);
    for (let e = 0; e < t.length; e++) if (t[e].list.hasFocus()) {
      const i = t[e + 1];
      if (i) return i.list.focusFirst(), !0;
      break;
    }
    return !1;
  }
  focusPrevious() {
    const t = this.getToasts(2);
    for (let e = 0; e < t.length; e++) if (t[e].list.hasFocus()) {
      const i = t[e - 1];
      if (i) return i.list.focusFirst(), !0;
      break;
    }
    return !1;
  }
  focusFirst() {
    const t = this.getToasts(2)[0];
    return t ? (t.list.focusFirst(), !0) : !1;
  }
  focusLast() {
    const t = this.getToasts(2);
    return t.length > 0 ? (t[t.length - 1].list.focusFirst(), !0) : !1;
  }
  update(t) {
    this.isNotificationsCenterVisible !== t && (this.isNotificationsCenterVisible = t, this.isNotificationsCenterVisible && this.removeToasts());
  }
  updateStyles() {
    this.mapNotificationToToast.forEach(({
      toast: t
    }) => {
      const e = this.getColor(AXt);
      t.style.background = e || "";
      const n = this.getColor(ZAe);
      t.style.boxShadow = n ? `0 0 8px 2px ${n}` : "";
      const i = this.getColor(kng);
      t.style.border = i ? `1px solid ${i}` : "";
    });
  }
  getToasts(t) {
    const e = [];
    return this.mapNotificationToToast.forEach(n => {
      switch (t) {
        case 0:
          e.push(n);
          break;
        case 1:
          this.isToastInDOM(n) || e.push(n);
          break;
        case 2:
          this.isToastInDOM(n) && e.push(n);
          break;
      }
    }), e.reverse();
  }
  layout(t) {
    this.workbenchDimensions = t;
    const e = this.computeMaxDimensions();
    e.height && this.layoutContainer(e.height), this.layoutLists(e.width);
  }
  computeMaxDimensions() {
    const t = IIe.MAX_WIDTH;
    let e = t,
      n;
    return this.workbenchDimensions && (e = this.workbenchDimensions.width, e -= 16, n = this.workbenchDimensions.height, this.layoutService.isVisible("workbench.parts.statusbar", Ut) && (n -= 22), this.layoutService.isVisible("workbench.parts.titlebar", Ut) && (n -= 22), n -= 24), n = typeof n == "number" ? Math.round(n * .618) : 0, new ed(Math.min(t, e), n);
  }
  layoutLists(t) {
    this.mapNotificationToToast.forEach(({
      list: e
    }) => e.layout(t));
  }
  layoutContainer(t) {
    let e = 0;
    for (const n of this.getToasts(0)) {
      if (e === IIe.MAX_NOTIFICATIONS || t < 0) {
        this.updateToastVisibility(n, !1);
        continue;
      }
      n.container.style.opacity = "0", this.updateToastVisibility(n, !0), t -= n.container.offsetHeight;
      const i = t >= 0;
      this.updateToastVisibility(n, i), n.container.style.opacity = "", i && e++;
    }
  }
  updateToastVisibility(t, e) {
    if (this.isToastInDOM(t) === e) return;
    const n = Pd(this.notificationsToastsContainer);
    e ? n.appendChild(t.container) : t.container.remove(), t.item.updateVisibility(e);
  }
  isToastInDOM(t) {
    return !!t.container.parentElement;
  }
  isElementInNotificationQuarter(t) {
    const e = Ox(t),
      n = ehe(this.layoutService.mainContainer);
    return this.layoutService.getSideBarPosition() === 1 ? e.left > n.width / 2 && e.top > n.height / 2 : e.left < n.width / 2 && e.top > n.height / 2;
  }
  configureToastContainerPosition() {
    const t = this.notificationsToastsContainer;
    if (!t) return;
    !(this.layoutService.getSideBarPosition() === 1) ? (t.style.left = "3px", t.style.right = "unset") : (t.style.left = "unset", t.style.right = "3px");
  }
};
IIe.MAX_WIDTH = 450, IIe.MAX_NOTIFICATIONS = 3, IIe.PURGE_TIMEOUT = {
  [ii.Info]: 15e3,
  [ii.Warning]: 18e3,
  [ii.Error]: 2e4,
  [ii.Success]: 15e3
}, IIe.SPAM_PROTECTION = {
  interval: 800,
  limit: IIe.MAX_NOTIFICATIONS
}, IIe = Ae([F(2, _n), F(3, Td), F(4, Ul), F(5, wa), F(6, Dr), F(7, Cp), F(8, Ec), F(9, fi)], IIe), E(), jl(), L2(), Ri(), qn(), R_(), Ip(), Ns(), Yte((t, e) => {
  const n = hbs(t);
  e.addRule(`.monaco-workbench { background-color: ${n}; }`);
  const i = t.getColor(MZd);
  if (i && e.addRule(`.monaco-workbench ::selection { background-color: ${i}; }`), ih) {
    const r = t.getColor(XMn);
    if (r) {
      const s = "monaco-workbench-meta-theme-color";
      let o = Ut.document.getElementById(s);
      o || (o = DXd(), o.name = "theme-color", o.id = s), o.content = r.toString();
    }
  }
  Zke && e.addRule(`
			body.web {
				touch-action: none;
			}
			.monaco-workbench .monaco-editor .view-lines {
				user-select: text;
				-webkit-user-select: text;
			}
		`), pY && Jzo() && e.addRule(`body { background-color: ${n}; }`);
}), E(), ba(), Ve(), Eo(), ym(), g_();
var ity = "disposable_leak_reporting";
function tOx(t, e) {
  return e && t !== "false";
}
function rty() {
  gpd(tOx(localStorage.getItem(R4o), Rl.developmentTooling));
}
function nOx(t, e) {
  const n = oty(t);
  M3(t), ubt(t, {
    "cursor.memory.leak.type": e,
    "cursor.memory.leak.stackKey": n
  });
}
function iOx(t, e) {
  console.warn(`[LEAK REPORT ${e}] stackKey=${oty(t)}
${t.stack ?? t.message}`);
}
function rOx(t) {
  const e = [t.console, t.telemetry].filter(Ym);
  if (e.length !== 0) return (n, i) => {
    for (const r of e) r(n, i);
  };
}
function sty(t) {
  const e = () => {
    const n = t.checkFeatureGate(ity, {
      disableExposureLog: !0
    });
    _pd(rOx({
      console: Rl.developmentTooling ? iOx : void 0,
      telemetry: n ? nOx : void 0
    }));
  };
  return e(), t.onDidChangeGates(n => {
    (!n.changedGates || n.changedGates.has(ity)) && e();
  });
}
function oty(t) {
  const n = (t.stack || "").split(`
`),
    i = [],
    r = new Set();
  for (const s of n) {
    const o = sOx(s);
    if (o && oOx(o)) {
      const a = aOx(o);
      a && !r.has(a) && (i.push(a), r.add(a));
    }
  }
  return i.length > 0 ? i.join("/") : "unknown";
}
function sOx(t) {
  return t.match(/\/out\/(.+?)\.js/)?.[1];
}
function oOx(t) {
  return !["vs/base/common", "external/solid/", "solid-js/", "/tracing/", "/render/", "/reactive/"].some(n => t.includes(n));
}
function aOx(t) {
  const e = t.split("/"),
    n = e[e.length - 1];
  if (n.includes("Component") || n.includes("Modal") || n.includes("Pane") || n.includes("Context")) return n;
  if (t.includes("vs/workbench/contrib/")) {
    const i = e.findIndex(r => r === "contrib");
    if (i >= 0 && i + 1 < e.length) {
      const r = e[i + 1];
      return n.includes("Component") || n.includes("Modal") || n.includes("Pane") ? n : r;
    }
  }
  return n;
}