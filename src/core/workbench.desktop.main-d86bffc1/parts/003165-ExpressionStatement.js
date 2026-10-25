c$m.EARLY_SIDEBAR_VISUAL_FLIP_WINDOW_MS = 4e3;
var WKk = c$m;
function l$m(e) {
  return e.getValue("zenMode");
}
var u$m = class {
    constructor(e, t, n, i) {
      this.name = e, this.scope = t, this.target = n, this.defaultValue = i;
    }
  },
  fK = class extends u$m {
    constructor(e, t, n, i, r) {
      super(e, t, n, i), this.zenModeIgnore = r, this.runtime = !0;
    }
  },
  pMr = class extends u$m {
    constructor() {
      super(...arguments), this.runtime = !1;
    }
  },
  Sa = {
    MAIN_EDITOR_CENTERED: new fK("editor.centered", 1, 1, !1),
    ZEN_MODE_ACTIVE: new fK("zenMode.active", 1, 1, !1),
    ZEN_MODE_EXIT_INFO: new fK("zenMode.exitInfo", 1, 1, {
      transitionedToCenteredEditorLayout: !1,
      transitionedToFullScreen: !1,
      handleNotificationsDoNotDisturbMode: !1,
      wasVisible: {
        auxiliaryBar: !1,
        panel: !1,
        sideBar: !1
      }
    }),
    SIDEBAR_SIZE: new pMr("sideBar.size", 0, 1, 200),
    UNIFIED_SIDEBAR_SIZE: new pMr("unifiedSidebar.size", 0, 1, 200),
    AUXILIARYBAR_SIZE: new pMr("auxiliaryBar.size", 0, 1, 200),
    PANEL_SIZE: new pMr("panel.size", 0, 1, 300),
    PANEL_LAST_NON_MAXIMIZED_HEIGHT: new fK("panel.lastNonMaximizedHeight", 0, 1, 300),
    PANEL_LAST_NON_MAXIMIZED_WIDTH: new fK("panel.lastNonMaximizedWidth", 0, 1, 300),
    PANEL_WAS_LAST_MAXIMIZED: new fK("panel.wasLastMaximized", 1, 1, !1),
    SIDEBAR_POSITION: new fK("sideBar.position", 1, 1, 1),
    PANEL_POSITION: new fK("panel.position", 1, 1, 2),
    PANEL_ALIGNMENT: new fK("panel.alignment", 0, 0, "center"),
    ACTIVITYBAR_HIDDEN: new fK("activityBar.hidden", 1, 1, !1, !0),
    SIDEBAR_HIDDEN: new fK("sideBar.hidden", 1, 1, !1),
    EDITOR_HIDDEN: new fK("editor.hidden", 1, 1, !1),
    PANEL_HIDDEN: new fK("panel.hidden", 1, 1, !0),
    AUXILIARYBAR_HIDDEN: new fK("auxiliaryBar.hidden", 1, 1, !1),
    STATUSBAR_HIDDEN: new fK("statusBar.hidden", 1, 1, !1, !0)
  },
  d$m = class jLr extends Ee {
    constructor(t, n, i, r, s, o, a) {
      super(), this.storageService = t, this.configurationService = n, this.contextService = i, this.agentLayoutService = r, this.experimentService = s, this.environmentService = o, this.structuredLogService = a, this._onDidChangeState = this._register(new be()), this.onDidChangeState = this._onDidChangeState.event, this.stateCache = new Map(), this._register(this.configurationService.onDidChangeConfiguration(c => this.updateStateFromLegacySettings(c))), this._register(this.storageService.onDidChangeValue(1, $v.SIDEBAR_LOCATION, this._store)(c => {
        c?.external !== !0 && this.updateSidebarPositionFromAgentLayoutStorage();
      }));
    }
    updateSidebarPositionFromAgentLayoutStorage() {
      const t = this.storageService.get($v.SIDEBAR_LOCATION, 1);
      if (t) {
        const n = t === "left" ? 1 : 0;
        this.setRuntimeValueAndFire(Sa.SIDEBAR_POSITION, n);
      }
    }
    updateStateFromLegacySettings(t) {
      if (t.affectsConfiguration("workbench.activityBar.location") && this.setRuntimeValueAndFire(Sa.ACTIVITYBAR_HIDDEN, this.isActivityBarHidden()), t.affectsConfiguration("workbench.statusBar.visible") && this.setRuntimeValueAndFire(Sa.STATUSBAR_HIDDEN, !this.configurationService.getValue("workbench.statusBar.visible")), t.affectsConfiguration("workbench.sideBar.location")) {
        const n = this.storageService.get($v.SIDEBAR_LOCATION, 1),
          r = EBn((n === "left" ? "right" : n === "right" ? "left" : "right") ?? this.configurationService.getValue("workbench.sideBar.location") ?? rYe);
        this.setRuntimeValueAndFire(Sa.SIDEBAR_POSITION, r);
      }
    }
    updateLegacySettingsFromState(t, n) {
      const i = this.getRuntimeValue(Sa.ZEN_MODE_ACTIVE);
      t.zenModeIgnore && i || (t === Sa.ACTIVITYBAR_HIDDEN ? this.configurationService.updateValue("workbench.activityBar.location", n ? "hidden" : void 0) : t === Sa.STATUSBAR_HIDDEN ? this.configurationService.updateValue("workbench.statusBar.visible", !n) : t === Sa.SIDEBAR_POSITION && this.configurationService.updateValue("workbench.sideBar.location", GTe(n)));
    }
    load(t) {
      let n;
      for (n in Sa) {
        const w = Sa[n],
          E = this.loadKeyFromStorage(w);
        E !== void 0 && this.stateCache.set(w.name, E);
      }
      const r = ph(this.storageService, "unifiedAppLayout") === N3.Agent,
        s = this.storageService.get($v.SIDEBAR_LOCATION, 1),
        o = this.storageService.get($v.SIDEBAR_LOCATION_AGENT_OVERRIDE, -1),
        a = this.configurationService.getValue("workbench.sideBar.location") ?? rYe,
        c = o === "left" || o === "right" ? o : a === "left" ? "right" : "left",
        l = r ? s ?? c : void 0,
        u = l ? l === "left" ? "right" : "left" : void 0;
      this.stateCache.set(Sa.ACTIVITYBAR_HIDDEN.name, this.isActivityBarHidden()), this.stateCache.set(Sa.STATUSBAR_HIDDEN.name, !this.configurationService.getValue("workbench.statusBar.visible"));
      const h = this.storageService.get(YGn, -1),
        p = this.stateCache.get(Sa.SIDEBAR_POSITION.name),
        g = !r || p === void 0;
      if (g) {
        const w = EBn(u ?? this.configurationService.getValue("workbench.sideBar.location") ?? rYe);
        this.stateCache.set(Sa.SIDEBAR_POSITION.name, w);
      }
      const f = (o === "left" || o === "right") && (l === "left" || l === "right") && o !== l;
      this.structuredLogService.info("layout", "LayoutStateModel.load sidebar resolution decision", {
        isAgentLayoutMode: r,
        lastSelectedLayoutId: h,
        agentLayoutSidebarLocation: s,
        sidebarLocationAgentOverride: o,
        userPrimarySidebarConfig: a,
        derivedUnifiedLocation: c,
        unifiedSidebarLocation: l,
        primarySidebarPositionOverride: u,
        shouldUseGlobalPosition: g,
        cachedBeforeOverwrite: p,
        resolvedSidebarPosition: this.stateCache.get(Sa.SIDEBAR_POSITION.name),
        hasOverrideUnifiedConflict: f
      }), Sa.PANEL_POSITION.defaultValue = EBn(this.configurationService.getValue("workbench.panel.defaultLocation") ?? "bottom"), Sa.SIDEBAR_SIZE.defaultValue = Math.min(300, t.width / 4), Sa.UNIFIED_SIDEBAR_SIZE.defaultValue = Math.min(300, t.width / 4), Sa.AUXILIARYBAR_SIZE.defaultValue = Math.min(400, t.width / 2.5), Sa.PANEL_SIZE.defaultValue = this.stateCache.get(Sa.PANEL_POSITION.name) ?? U2(Sa.PANEL_POSITION.defaultValue) ? t.height / 3 : t.width / 4;
      const v = this.stateCache.get(Sa.SIDEBAR_HIDDEN.name) === void 0 && this.stateCache.get(Sa.PANEL_HIDDEN.name) === void 0,
        b = this.contextService.getWorkbenchState() !== 1 && v,
        y = this.contextService.getWorkbenchState() === 1;
      if (v && this.structuredLogService.info("layout", "LayoutStateModel.load detected missing workspace layout cache", {
        workbenchState: this.contextService.getWorkbenchState(),
        isAgentLayoutMode: r,
        lastSelectedLayoutId: h,
        agentLayoutSidebarLocation: s,
        sidebarLocationAgentOverride: o,
        userPrimarySidebarConfig: a,
        cachedSidebarPosition: p
      }), r && (b || y && v)) {
        const w = ajp([...Eyr, ...Lfa(this.storageService)], h, this.storageService);
        if (w.layout && w.firstOpenLayoutState) {
          const {
            layout: E,
            firstOpenLayoutState: x,
            preferredLayoutId: A
          } = w;
          this.structuredLogService.info("layout", "LayoutStateModel.load applying startup layout", {
            preferredLayoutId: A,
            layoutId: E.id,
            autoHideEditorWhenEmpty: w.autoHideEditorWhenEmpty,
            layoutSidebarLocation: E.state.sidebarLocation,
            layoutEditorsVisible: E.state.editorsVisible,
            firstOpenEditorsVisible: x.editorsVisible,
            isNewWorkspace: b,
            isEmptyWorkspace: y,
            hasNoLayoutCache: v,
            isAgentLayoutMode: r
          }), Sa.SIDEBAR_HIDDEN.defaultValue = !x.sidebarVisible, Sa.PANEL_HIDDEN.defaultValue = !x.panelVisible, Sa.AUXILIARYBAR_HIDDEN.defaultValue = !x.chatVisible, Sa.EDITOR_HIDDEN.defaultValue = !x.editorsVisible;
          const M = x.sidebarLocation;
          if (M) {
            const O = M === "left" ? 1 : 0;
            this.stateCache.set(Sa.SIDEBAR_POSITION.name, O);
          }
          const D = this.storageService.get("workbench.unifiedSidebar.hidden", 1),
            L = !x.agentsVisible;
          D === void 0 && this.storageService.store("workbench.unifiedSidebar.hidden", L ? "true" : "false", 1, 1);
        } else Sa.SIDEBAR_HIDDEN.defaultValue = !0, Sa.PANEL_HIDDEN.defaultValue = !0, Sa.AUXILIARYBAR_HIDDEN.defaultValue = !1, Sa.EDITOR_HIDDEN.defaultValue = !1;
      } else Sa.SIDEBAR_HIDDEN.defaultValue = this.contextService.getWorkbenchState() === 1;
      for (n in Sa) {
        const w = Sa[n];
        this.stateCache.get(w.name) === void 0 && this.stateCache.set(w.name, w.defaultValue);
      }
      this._register(this.storageService.onDidChangeValue(0, void 0, this._store)(w => {
        let E;
        for (E in Sa) {
          const x = Sa[E];
          if (x instanceof fK && x.scope === 0 && x.target === 0 && `${jLr.STORAGE_PREFIX}${x.name}` === w.key) {
            const A = this.loadKeyFromStorage(x) ?? x.defaultValue;
            this.stateCache.get(x.name) !== A && (this.stateCache.set(x.name, A), this._onDidChangeState.fire({
              key: x,
              value: A
            }));
          }
        }
      }));
    }
    save(t, n) {
      let i;
      const r = this.getRuntimeValue(Sa.ZEN_MODE_ACTIVE);
      for (i in Sa) {
        const s = Sa[i];
        if (t && s.scope === 1 || n && s.scope === 0) {
          if (r && s instanceof fK && s.zenModeIgnore) continue;
          this.saveKeyToStorage(s);
        }
      }
    }
    getInitializationValue(t) {
      return this.stateCache.get(t.name);
    }
    setInitializationValue(t, n) {
      this.stateCache.set(t.name, n);
    }
    getRuntimeValue(t, n) {
      if (n) switch (t) {
        case Sa.ACTIVITYBAR_HIDDEN:
          this.stateCache.set(t.name, this.isActivityBarHidden());
          break;
        case Sa.STATUSBAR_HIDDEN:
          {
            this.stateCache.set(Sa.STATUSBAR_HIDDEN.name, !this.configurationService.getValue("workbench.statusBar.visible"));
            break;
          }
        case Sa.SIDEBAR_POSITION:
          this.stateCache.set(t.name, this.configurationService.getValue("workbench.sideBar.location") ?? rYe);
          break;
      }
      return this.stateCache.get(t.name);
    }
    setRuntimeValue(t, n) {
      this.stateCache.set(t.name, n);
      const i = this.getRuntimeValue(Sa.ZEN_MODE_ACTIVE);
      t.scope === 0 && (!i || !t.zenModeIgnore) && (this.saveKeyToStorage(t), this.updateLegacySettingsFromState(t, n));
    }
    fireChangedState(t) {
      this._onDidChangeState.fire({
        key: t,
        value: this.getRuntimeValue(t, !0)
      });
    }
    isActivityBarHidden() {
      if (this.configurationService.getValue(u9e) === "horizontal") return !0;
      const n = this.configurationService.getValue("workbench.activityBar.visible");
      return n !== void 0 ? !n : this.configurationService.getValue("workbench.activityBar.location") !== "default";
    }
    setRuntimeValueAndFire(t, n) {
      this.stateCache.get(t.name) !== n && (this.setRuntimeValue(t, n), this._onDidChangeState.fire({
        key: t,
        value: n
      }));
    }
    saveKeyToStorage(t) {
      const n = this.stateCache.get(t.name);
      this.storageService.store(`${jLr.STORAGE_PREFIX}${t.name}`, typeof n == "object" ? JSON.stringify(n) : n, t.scope, t.target);
    }
    loadKeyFromStorage(t) {
      let n = this.storageService.get(`${jLr.STORAGE_PREFIX}${t.name}`, t.scope);
      if (n !== void 0) switch (typeof t.defaultValue) {
        case "boolean":
          n = n === "true";
          break;
        case "number":
          n = parseInt(n);
          break;
        case "object":
          n = JSON.parse(n);
          break;
      }
      return n;
    }
  };
d$m.STORAGE_PREFIX = "workbench.";
var GKk = d$m;
I(), Si(), Ar(), ut(), QT(), wi(), Em(), I(), wi(), dn(), ob(), Hr(), ni(), ut(), Em(), Id(), tr(), nt(), zo(), tc(), we(), xo(), QT();
var sFa = "notifications.showList",
  Uei = "notifications.hideList",
  jKk = "notifications.toggleList",
  mMr = "notifications.hideToasts",
  h$m = "notifications.focusToasts",
  VKk = "notifications.focusNextToast",
  qKk = "notifications.focusPreviousToast",
  zKk = "notifications.focusFirstToast",
  KKk = "notifications.focusLastToast",
  oFa = "notification.collapse",
  aFa = "notification.expand",
  p$m = "notification.acceptPrimaryAction",
  YKk = "notification.toggle",
  cFa = "notification.clear",
  gMr = "notifications.clearAll",
  fMr = "notifications.toggleDoNotDisturbMode",
  vMr = "notifications.toggleDoNotDisturbModeBySource";
function SDt(e, t) {
  if (Gra(t)) return t;
  const n = e.lastFocusedList;
  if (n instanceof WV) {
    let i = n.getFocusedElements()[0];
    if (Gra(i) || n.isDOMFocused() && (i = n.element(0)), Gra(i)) return i;
  }
}
function XKk(e, t, n) {
  rs.registerCommandAndKeybindingRule({
    id: sFa,
    weight: 200,
    primary: Js(Pd, Me.CtrlCmd | Me.Shift | ve.KeyN),
    mac: {
      primary: Js(Th, Me.CtrlCmd | Me.Shift | ve.KeyN)
    },
    handler: () => {
      t.hide(), e.show();
    }
  }), rs.registerCommandAndKeybindingRule({
    id: Uei,
    weight: 250,
    when: xcr,
    primary: ve.Escape,
    handler: () => e.hide()
  }), xi.registerCommand(jKk, () => {
    e.isVisible ? e.hide() : (t.hide(), e.show());
  }), xi.registerCommand(vSi, (r, s) => {
    t.hideForMs(s);
  }), rs.registerCommandAndKeybindingRule({
    id: cFa,
    weight: 200,
    when: Spe,
    primary: ve.Delete,
    mac: {
      primary: Me.CtrlCmd | ve.Backspace
    },
    handler: (r, s) => {
      const o = r.get(P0),
        a = SDt(r.get(fu), s);
      a && !a.hasProgress && (a.close(), o.playSignal(Of.clear));
    }
  }), rs.registerCommandAndKeybindingRule({
    id: aFa,
    weight: 200,
    when: Spe,
    primary: ve.RightArrow,
    handler: (r, s) => {
      SDt(r.get(fu), s)?.expand();
    }
  }), rs.registerCommandAndKeybindingRule({
    id: p$m,
    weight: 200,
    when: he.or(Spe, h2e),
    primary: Me.CtrlCmd | Me.Shift | ve.KeyA,
    handler: r => {
      const s = r.get(wt).createInstance($ei),
        o = SDt(r.get(fu)) || n.notifications.at(0);
      if (!o) return;
      const a = o.actions?.primary ? o.actions.primary.at(0) : void 0;
      a && (s.run(a, o), o.close(), s.dispose());
    }
  }), rs.registerCommandAndKeybindingRule({
    id: oFa,
    weight: 200,
    when: Spe,
    primary: ve.LeftArrow,
    handler: (r, s) => {
      SDt(r.get(fu), s)?.collapse();
    }
  }), rs.registerCommandAndKeybindingRule({
    id: YKk,
    weight: 200,
    when: Spe,
    primary: ve.Space,
    secondary: [ve.Enter],
    handler: r => {
      SDt(r.get(fu))?.toggle();
    }
  }), xi.registerCommand(mMr, r => {
    t.hide();
  }), rs.registerKeybindingRule({
    id: mMr,
    weight: 150,
    when: h2e,
    primary: ve.Escape
  }), rs.registerKeybindingRule({
    id: mMr,
    weight: 300,
    when: he.and(h2e, Spe),
    primary: ve.Escape
  }), xi.registerCommand(h$m, () => t.focus()), rs.registerCommandAndKeybindingRule({
    id: VKk,
    weight: 200,
    when: he.and(Spe, h2e),
    primary: ve.DownArrow,
    handler: () => {
      t.focusNext();
    }
  }), rs.registerCommandAndKeybindingRule({
    id: qKk,
    weight: 200,
    when: he.and(Spe, h2e),
    primary: ve.UpArrow,
    handler: () => {
      t.focusPrevious();
    }
  }), rs.registerCommandAndKeybindingRule({
    id: zKk,
    weight: 200,
    when: he.and(Spe, h2e),
    primary: ve.PageUp,
    secondary: [ve.Home],
    handler: () => {
      t.focusFirst();
    }
  }), rs.registerCommandAndKeybindingRule({
    id: KKk,
    weight: 200,
    when: he.and(Spe, h2e),
    primary: ve.PageDown,
    secondary: [ve.End],
    handler: () => {
      t.focusLast();
    }
  }), xi.registerCommand(gMr, () => e.clearAll()), xi.registerCommand(fMr, r => {
    const s = r.get(pi);
    s.setFilter(s.getFilter() === Ok.ERROR ? Ok.OFF : Ok.ERROR);
  }), xi.registerCommand(vMr, r => {
    const s = r.get(pi),
      o = r.get(Vs),
      a = s.getFilters().sort((u, h) => u.label.localeCompare(h.label)),
      c = new We(),
      l = c.add(o.createQuickPick());
    l.items = a.map(u => ({
      id: u.id,
      label: u.label,
      tooltip: `${u.label} (${u.id})`,
      filter: u.filter
    })), l.canSelectMany = !0, l.placeholder = k(3834, null), l.selectedItems = l.items.filter(u => u.filter === Ok.OFF), l.show(), c.add(l.onDidAccept(async () => {
      for (const u of l.items) s.setFilter({
        id: u.id,
        label: u.label,
        filter: l.selectedItems.includes(u) ? Ok.OFF : Ok.ERROR
      });
      l.hide();
    })), c.add(l.onDidHide(() => c.dispose()));
  });
  const i = De(3835, "Notifications");
  Fn.appendMenuItem(Le.CommandPalette, {
    command: {
      id: sFa,
      title: De(3836, "Show Notifications"),
      category: i
    }
  }), Fn.appendMenuItem(Le.CommandPalette, {
    command: {
      id: Uei,
      title: De(3837, "Hide Notifications"),
      category: i
    },
    when: xcr
  }), Fn.appendMenuItem(Le.CommandPalette, {
    command: {
      id: gMr,
      title: De(3838, "Clear All Notifications"),
      category: i
    }
  }), Fn.appendMenuItem(Le.CommandPalette, {
    command: {
      id: p$m,
      title: De(3839, "Accept Notification Primary Action"),
      category: i
    }
  }), Fn.appendMenuItem(Le.CommandPalette, {
    command: {
      id: fMr,
      title: De(3840, "Toggle Do Not Disturb Mode"),
      category: i
    }
  }), Fn.appendMenuItem(Le.CommandPalette, {
    command: {
      id: vMr,
      title: De(3841, "Toggle Do Not Disturb Mode By Source..."),
      category: i
    }
  }), Fn.appendMenuItem(Le.CommandPalette, {
    command: {
      id: h$m,
      title: De(3842, "Focus Notification Toast"),
      category: i
    },
    when: h2e
  });
}
var $ei = class extends fA {
  constructor(e) {
    super(), this.notificationService = e;
  }
  async runAction(e, t) {
    try {
      await super.runAction(e, t);
    } catch (n) {
      this.notificationService.error(n);
    }
  }
};
$ei = re([C(0, pi)], $ei), Id();
var ZKk = class {
  constructor() {
    this.priority = 90, this.name = "notifications", this.when = Spe, this.type = "view";
  }
  getProvider(e) {
    const t = e.get(t7),
      n = e.get(fu),
      i = e.get(Wn),
      r = e.get(P0);
    function s() {
      const o = SDt(n);
      if (!o) return;
      i.executeCommand("notifications.showList");
      let a;
      const c = n.lastFocusedList;
      if (c instanceof WV && (a = c.indexOf(o)), a === void 0) return;
      function l() {
        if (i.executeCommand("notifications.showList"), c && a !== void 0) {
          c.domFocus();
          try {
            c.setFocus([a]);
          } catch {}
        }
      }
      function u() {
        const p = SDt(n),
          g = p?.message.original.toString();
        if (p) return p.source ? k(3803, null, g, p.source) : k(3804, null, g);
      }
      const h = u();
      if (h) return o.onDidClose(() => t.next()), new qpe("notification", {
        type: "view"
      }, () => h, () => l(), "accessibility.verbosity.notification", void 0, QKk(o, r), () => {
        if (c) return l(), c.focusNext(), u();
      }, () => {
        if (c) return l(), c.focusPrevious(), u();
      });
    }
    return s();
  }
};
function QKk(e, t) {
  let n;
  if (e.actions && (n = [], e.actions.primary && n.push(...e.actions.primary), e.actions.secondary && n.push(...e.actions.secondary)), n) for (const r of n) {
    r.class = Ft.asClassName(Oe.bell);
    const s = r.run;
    r.run = () => {
      s(), e.close();
    };
  }
  const i = n?.find(r => r.label.includes("Manage Extension"));
  return i && (i.class = Ft.asClassName(Oe.gear)), n && n.push({
    id: "clearNotification",
    label: k(3805, null),
    tooltip: k(3806, null),
    run: () => {
      e.close(), t.playSignal(Of.clear);
    },
    enabled: !0,
    class: Ft.asClassName(Oe.clearAll)
  }), n;
}
I(), gS(), ut(), we(), GS(), tr(), Ct();
var JKk = class extends Ee {
  constructor(e) {
    super(), this.model = e;
    for (const t of e.notifications) this.triggerAriaAlert(t);
    this.registerListeners();
  }
  registerListeners() {
    this._register(this.model.onDidChangeNotification(e => this.onDidChangeNotification(e)));
  }
  onDidChangeNotification(e) {
    e.kind === 0 && (this.triggerAriaAlert(e.item), e.item.severity === _i.Error && (e.item.message.original instanceof Error ? console.error(e.item.message.original) : console.error(Rg(e.item.message.linkedText.toString(), !0))));
  }
  triggerAriaAlert(e) {
    if (e.priority === Cy.SILENT) return;
    const t = e.onDidChangeContent(n => {
      n.kind === 1 && this.doTriggerAriaAlert(e);
    });
    It.once(e.onDidClose)(() => t.dispose()), this.doTriggerAriaAlert(e);
  }
  doTriggerAriaAlert(e) {
    let t;
    e.severity === _i.Error ? t = k(3824, null, e.message.linkedText.toString()) : e.severity === _i.Warning ? t = k(3825, null, e.message.linkedText.toString()) : t = k(3826, null, e.message.linkedText.toString()), Gy(t);
  }
};
I(), My(), us(), ep(), Ct(), dn(), I(), ut(), Jt(), Em(), nt(), My(), I(), Jt(), lo(), Qt(), ut(), tg(), zo(), nt(), we(), ka(), I(), ut(), zo(), wi(), Lp(), Si(), hh(), Ar();
var eYk = Fi("notifications-clear", Oe.close, k(3807, null)),
  tYk = Fi("notifications-clear-all", Oe.clearAll, k(3808, null)),
  nYk = Fi("notifications-hide", Oe.chevronDown, k(3809, null)),
  iYk = Fi("notifications-expand", Oe.chevronUp, k(3810, null)),
  rYk = Fi("notifications-collapse", Oe.chevronDown, k(3811, null)),
  sYk = Fi("notifications-configure", Oe.gear, k(3812, null)),
  m$m = Fi("notifications-do-not-disturb", Oe.bellSlash, k(3813, null)),
  kDt = class extends dr {
    constructor(e, t, n) {
      super(e, t, Ft.asClassName(eYk)), this.commandService = n;
    }
    async run(e) {
      this.commandService.executeCommand(cFa, e);
    }
  };
kDt.ID = cFa, kDt.LABEL = k(3814, null), kDt = re([C(2, Wn)], kDt);
var wDt = class extends dr {
  constructor(e, t, n) {
    super(e, t, Ft.asClassName(tYk)), this.commandService = n;
  }
  async run() {
    this.commandService.executeCommand(gMr);
  }
};
wDt.ID = gMr, wDt.LABEL = k(3815, null), wDt = re([C(2, Wn)], wDt);
var Bon = class extends dr {
  constructor(e, t, n) {
    super(e, t, Ft.asClassName(m$m)), this.commandService = n;
  }
  async run() {
    this.commandService.executeCommand(fMr);
  }
};
Bon.ID = fMr, Bon.LABEL = k(3816, null), Bon = re([C(2, Wn)], Bon);
var Uon = class extends dr {
  constructor(e, t, n) {
    super(e, t), this.commandService = n;
  }
  async run() {
    this.commandService.executeCommand(vMr);
  }
};
Uon.ID = vMr, Uon.LABEL = k(3817, null), Uon = re([C(2, Wn)], Uon);
var $on = class extends dr {
  constructor(e, t) {
    super(e, t, Ft.asClassName(m$m));
  }
};
$on.ID = "workbench.action.configureDoNotDisturbMode", $on.LABEL = k(3818, null);
var CDt = class extends dr {
  constructor(e, t, n) {
    super(e, t, Ft.asClassName(nYk)), this.commandService = n;
  }
  async run() {
    this.commandService.executeCommand(Uei);
  }
};
CDt.ID = Uei, CDt.LABEL = k(3819, null), CDt = re([C(2, Wn)], CDt);
var TDt = class extends dr {
  constructor(e, t, n) {
    super(e, t, Ft.asClassName(iYk)), this.commandService = n;
  }
  async run(e) {
    this.commandService.executeCommand(aFa, e);
  }
};
TDt.ID = aFa, TDt.LABEL = k(3820, null), TDt = re([C(2, Wn)], TDt);
var EDt = class extends dr {
  constructor(e, t, n) {
    super(e, t, Ft.asClassName(rYk)), this.commandService = n;
  }
  async run(e) {
    this.commandService.executeCommand(oFa, e);
  }
};
EDt.ID = oFa, EDt.LABEL = k(3821, null), EDt = re([C(2, Wn)], EDt);
var Hon = class extends dr {
  constructor(e, t, n) {
    super(e, t, Ft.asClassName(sYk)), this.notification = n;
  }
};
Hon.ID = "workbench.action.configureNotification", Hon.LABEL = k(3822, null);
var IDt = class extends dr {
  constructor(e, t, n) {
    super(e, t), this.clipboardService = n;
  }
  run(e) {
    return this.clipboardService.writeText(e.message.raw);
  }
};
IDt.ID = "workbench.action.copyNotificationMessage", IDt.LABEL = k(3823, null), IDt = re([C(2, Fu)], IDt), ao(), tr(), br(), Si(), Ar(), d0e(), f$(), xI(), Ct(), rf(), Hr(), jg(), Ff(), yu();
var _Mr = class sPt {
  constructor(t) {
    this.container = t, this.offsetHelper = this.createOffsetHelper(t);
  }
  createOffsetHelper(t) {
    return t.appendChild(ze(".notification-offset-helper"));
  }
  getHeight(t) {
    if (!t.expanded) return sPt.ROW_HEIGHT;
    let n = sPt.ROW_HEIGHT;
    const i = this.computePreferredHeight(t);
    if (sPt.LINE_HEIGHT < i) {
      const s = i - sPt.LINE_HEIGHT;
      n += s;
    }
    return (t.source || iy(t.actions && t.actions.primary)) && (n += sPt.ACTIONS_HEIGHT), n === sPt.ROW_HEIGHT && t.collapse(!0), n;
  }
  computePreferredHeight(t) {
    let n = 0;
    t.hasProgress || n++, t.canCollapse && n++, iy(t.actions && t.actions.secondary) && n++;
    const i = this.container.querySelector(".notification-list-item-message"),
      r = 18,
      s = 6,
      o = 16,
      a = 18,
      c = 4;
    this.offsetHelper.style.width = `${i?.clientWidth ?? 340 - (r + s * 2 + o + n * a + Math.max(n, 0) * c)}px`;
    const l = g$m.render(t.message);
    this.offsetHelper.appendChild(l);
    const u = Math.max(this.offsetHelper.offsetHeight, this.offsetHelper.scrollHeight);
    return Hd(this.offsetHelper), u;
  }
  getTemplateId(t) {
    if (t instanceof jra) return Won.TEMPLATE_ID;
    throw new Error("unknown element type: " + t);
  }
};
_Mr.ROW_HEIGHT = 28, _Mr.LINE_HEIGHT = 16, _Mr.ACTIONS_HEIGHT = 36;
var oYk = _Mr,
  g$m = class {
    static render(e, t) {
      const n = ze("span");
      for (const i of e.linkedText.nodes) if (typeof i == "string") n.appendChild(document.createTextNode(i));else {
        let r = i.title;
        !r && i.href.startsWith("command:") ? r = k(3865, null, i.href.substr(8)) : r || (r = i.href);
        const s = ze("a", {
          href: i.href,
          title: r,
          tabIndex: 0
        }, i.label);
        if (t) {
          const o = h => {
              o$c(h) && Xc.stop(h, !0), t.callback(i.href);
            },
            a = t.toDispose.add(new _p(s, On.CLICK)).event,
            c = t.toDispose.add(new _p(s, On.KEY_DOWN)).event,
            l = It.chain(c, h => h.filter(p => {
              const g = new Cu(p);
              return g.equals(ve.Space) || g.equals(ve.Enter);
            }));
          t.toDispose.add(ZT.addTarget(s));
          const u = t.toDispose.add(new _p(s, sv.Tap)).event;
          It.any(a, u, l)(o, null, t.toDispose);
        }
        n.appendChild(s);
      }
      return n;
    }
  },
  Won = class {
    constructor(e, t, n, i) {
      this.actionRunner = e, this.contextMenuService = t, this.instantiationService = n, this.notificationService = i;
    }
    get templateId() {
      return Won.TEMPLATE_ID;
    }
    renderTemplate(e) {
      const t = Object.create(null);
      t.toDispose = new We(), t.container = ze(".notification-list-item"), t.mainRow = ze(".notification-list-item-main-row"), t.icon = ze(".notification-list-item-icon.codicon"), t.message = ze(".notification-list-item-message");
      const n = this,
        i = ze(".notification-list-item-toolbar-container");
      return t.toolbar = new pm(i, {
        ariaLabel: k(3866, null),
        actionViewItemProvider: (r, s) => {
          if (r instanceof Hon) return t.toDispose.add(new BV(r, {
            getActions() {
              const o = [],
                a = {
                  id: r.notification.sourceId,
                  label: r.notification.source
                };
              if (jki(a)) {
                const c = n.notificationService.getFilter(a) === Ok.ERROR;
                o.push(uh({
                  id: a.id,
                  label: k(c ? 3867 : 3868, null, a.label),
                  run: () => n.notificationService.setFilter({
                    ...a,
                    filter: c ? Ok.OFF : Ok.ERROR
                  })
                })), r.notification.actions?.secondary?.length && o.push(new Jc());
              }
              return Array.isArray(r.notification.actions?.secondary) && o.push(...r.notification.actions.secondary), o;
            }
          }, this.contextMenuService, {
            ...s,
            actionRunner: this.actionRunner,
            classNames: r.class
          }));
        },
        actionRunner: this.actionRunner
      }), t.toDispose.add(t.toolbar), t.detailsRow = ze(".notification-list-item-details-row"), t.source = ze(".notification-list-item-source"), t.buttonsContainer = ze(".notification-list-item-buttons-container"), e.appendChild(t.container), t.container.appendChild(t.detailsRow), t.detailsRow.appendChild(t.source), t.detailsRow.appendChild(t.buttonsContainer), t.container.appendChild(t.mainRow), t.mainRow.appendChild(t.icon), t.mainRow.appendChild(t.message), t.mainRow.appendChild(i), t.progress = new vIe(e, p0e), t.toDispose.add(t.progress), t.renderer = this.instantiationService.createInstance(uke, t, this.actionRunner), t.toDispose.add(t.renderer), t;
    }
    renderElement(e, t, n) {
      n.renderer.setInput(e);
    }
    disposeTemplate(e) {
      Oo(e.toDispose);
    }
  };
Won.TEMPLATE_ID = "notification", Won = re([C(1, Jo), C(2, wt), C(3, pi)], Won);
var uke = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this.template = e, this.actionRunner = t, this.openerService = n, this.instantiationService = i, this.keybindingService = r, this.contextMenuService = s, this.hoverService = o, this.inputDisposables = this._register(new We()), uke.closeNotificationAction || (uke.closeNotificationAction = i.createInstance(kDt, kDt.ID, kDt.LABEL), uke.expandNotificationAction = i.createInstance(TDt, TDt.ID, TDt.LABEL), uke.collapseNotificationAction = i.createInstance(EDt, EDt.ID, EDt.LABEL));
  }
  setInput(e) {
    this.inputDisposables.clear(), this.render(e);
  }
  render(e) {
    this.template.container.classList.toggle("expanded", e.expanded), this.inputDisposables.add(Yt(this.template.container, On.MOUSE_UP, r => {
      r.button === 1 && Xc.stop(r, !0);
    })), this.inputDisposables.add(Yt(this.template.container, On.AUXCLICK, r => {
      !e.hasProgress && r.button === 1 && (Xc.stop(r, !0), e.close());
    })), this.renderSeverity(e);
    const t = this.inputDisposables.add(this.hoverService.setupManagedHover(dh("mouse"), this.template.message, "")),
      n = this.renderMessage(e, t);
    this.renderSecondaryActions(e, n);
    const i = this.inputDisposables.add(this.hoverService.setupManagedHover(dh("mouse"), this.template.source, ""));
    this.renderSource(e, i), this.renderButtons(e), this.renderProgress(e), this.inputDisposables.add(e.onDidChangeContent(r => {
      switch (r.kind) {
        case 0:
          this.renderSeverity(e);
          break;
        case 3:
          this.renderProgress(e);
          break;
        case 1:
          this.renderMessage(e, t);
          break;
      }
    }));
  }
  renderSeverity(e) {
    uke.SEVERITIES.forEach(t => {
      e.severity !== t && this.template.icon.classList.remove(...Ft.asClassNameArray(this.toSeverityIcon(t)));
    }), this.template.icon.classList.add(...Ft.asClassNameArray(this.toSeverityIcon(e.severity)));
  }
  renderMessage(e, t) {
    Hd(this.template.message), this.template.message.appendChild(g$m.render(e.message, {
      callback: i => this.openerService.open(Ae.parse(i), {
        allowCommands: !0
      }),
      toDispose: this.inputDisposables
    }));
    const n = e.canCollapse && !e.expanded && this.template.message.scrollWidth > this.template.message.clientWidth;
    return t.update(n ? this.template.message.textContent + "" : ""), n;
  }
  renderSecondaryActions(e, t) {
    const n = [];
    if (iy(e.actions?.secondary)) {
      const r = this.instantiationService.createInstance(Hon, Hon.ID, Hon.LABEL, e);
      n.push(r), this.inputDisposables.add(r);
    }
    let i = !1;
    e.canCollapse && (e.expanded || e.source || t) && (i = !0), i && n.push(e.expanded ? uke.collapseNotificationAction : uke.expandNotificationAction), e.hasProgress || n.push(uke.closeNotificationAction), this.template.toolbar.clear(), this.template.toolbar.context = e, n.forEach(r => this.template.toolbar.push(r, {
      icon: !0,
      label: !1,
      keybinding: this.getKeybindingLabel(r)
    }));
  }
  renderSource(e, t) {
    e.expanded && e.source ? (this.template.source.textContent = k(3869, null, e.source), t.update(e.source)) : (this.template.source.textContent = "", t.update(""));
  }
  renderButtons(e) {
    Hd(this.template.buttonsContainer);
    const t = e.actions ? e.actions.primary : void 0;
    if (e.expanded && iy(t)) {
      const n = this,
        i = this.inputDisposables.add(new class extends fA {
          async runAction(s) {
            n.actionRunner.run(s, e), (!(s instanceof Ajn) || !s.keepOpen) && e.close();
          }
        }()),
        r = this.inputDisposables.add(new EIt(this.template.buttonsContainer));
      for (let s = t.length - 1; s >= 0; s--) {
        const o = t[s],
          c = {
            title: !0,
            secondary: !(s === 0),
            ...RI
          },
          l = o instanceof Ajn ? o.menu : void 0,
          u = this.inputDisposables.add(l ? r.addButtonWithDropdown({
            ...c,
            contextMenuProvider: this.contextMenuService,
            actions: l,
            actionRunner: i
          }) : r.addButton(c));
        u.label = o.label, this.inputDisposables.add(u.onDidClick(h => {
          h && Xc.stop(h, !0), i.run(o);
        }));
      }
    }
  }
  renderProgress(e) {
    if (!e.hasProgress) {
      this.template.progress.stop().hide();
      return;
    }
    const t = e.progress.state;
    t.infinite ? this.template.progress.infinite().show() : typeof t.total == "number" || typeof t.worked == "number" ? (typeof t.total == "number" && !this.template.progress.hasTotal() && this.template.progress.total(t.total), typeof t.worked == "number" && this.template.progress.setWorked(t.worked).show()) : this.template.progress.done().hide();
  }
  toSeverityIcon(e) {
    switch (e) {
      case _i.Warning:
        return Oe.warningTwo;
      case _i.Error:
        return Oe.error;
      case _i.Success:
        return Oe.pass;
    }
    return Oe.infoTwo;
  }
  getKeybindingLabel(e) {
    const t = this.keybindingService.lookupKeybinding(e.id);
    return t ? t.getLabel() : null;
  }
};
uke.SEVERITIES = [_i.Info, _i.Warning, _i.Error], uke = re([C(2, zs), C(3, wt), C(4, Yr), C(5, Jo), C(6, _a)], uke), ka(), Ir(), Id(), we(), ao(), Sn();