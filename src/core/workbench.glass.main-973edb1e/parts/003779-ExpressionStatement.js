Yey.EARLY_SIDEBAR_VISUAL_FLIP_WINDOW_MS = 4e3;
var OLx = Yey;
function Xey(t) {
  return t.getValue("zenMode");
}
var Qey = class {
    constructor(t, e, n, i) {
      this.name = t, this.scope = e, this.target = n, this.defaultValue = i;
    }
  },
  Nre = class extends Qey {
    constructor(t, e, n, i, r) {
      super(t, e, n, i), this.zenModeIgnore = r, this.runtime = !0;
    }
  },
  lio = class extends Qey {
    constructor() {
      super(...arguments), this.runtime = !1;
    }
  },
  Yl = {
    MAIN_EDITOR_CENTERED: new Nre("editor.centered", 1, 1, !1),
    ZEN_MODE_ACTIVE: new Nre("zenMode.active", 1, 1, !1),
    ZEN_MODE_EXIT_INFO: new Nre("zenMode.exitInfo", 1, 1, {
      transitionedToCenteredEditorLayout: !1,
      transitionedToFullScreen: !1,
      handleNotificationsDoNotDisturbMode: !1,
      wasVisible: {
        auxiliaryBar: !1,
        panel: !1,
        sideBar: !1
      }
    }),
    SIDEBAR_SIZE: new lio("sideBar.size", 0, 1, 200),
    UNIFIED_SIDEBAR_SIZE: new lio("unifiedSidebar.size", 0, 1, 200),
    AUXILIARYBAR_SIZE: new lio("auxiliaryBar.size", 0, 1, 200),
    PANEL_SIZE: new lio("panel.size", 0, 1, 300),
    PANEL_LAST_NON_MAXIMIZED_HEIGHT: new Nre("panel.lastNonMaximizedHeight", 0, 1, 300),
    PANEL_LAST_NON_MAXIMIZED_WIDTH: new Nre("panel.lastNonMaximizedWidth", 0, 1, 300),
    PANEL_WAS_LAST_MAXIMIZED: new Nre("panel.wasLastMaximized", 1, 1, !1),
    SIDEBAR_POSITION: new Nre("sideBar.position", 1, 1, 1),
    PANEL_POSITION: new Nre("panel.position", 1, 1, 2),
    PANEL_ALIGNMENT: new Nre("panel.alignment", 0, 0, "center"),
    ACTIVITYBAR_HIDDEN: new Nre("activityBar.hidden", 1, 1, !1, !0),
    SIDEBAR_HIDDEN: new Nre("sideBar.hidden", 1, 1, !1),
    EDITOR_HIDDEN: new Nre("editor.hidden", 1, 1, !1),
    PANEL_HIDDEN: new Nre("panel.hidden", 1, 1, !0),
    AUXILIARYBAR_HIDDEN: new Nre("auxiliaryBar.hidden", 1, 1, !1),
    STATUSBAR_HIDDEN: new Nre("statusBar.hidden", 1, 1, !1, !0)
  },
  Zey = class Foo extends at {
    constructor(e, n, i, r, s, o, a) {
      super(), this.storageService = e, this.configurationService = n, this.contextService = i, this.agentLayoutService = r, this.experimentService = s, this.environmentService = o, this.structuredLogService = a, this._onDidChangeState = this._register(new Ze()), this.onDidChangeState = this._onDidChangeState.event, this.stateCache = new Map(), this._register(this.configurationService.onDidChangeConfiguration(l => this.updateStateFromLegacySettings(l))), this._register(this.storageService.onDidChangeValue(1, cS.SIDEBAR_LOCATION, this._store)(l => {
        l?.external !== !0 && this.updateSidebarPositionFromAgentLayoutStorage();
      }));
    }
    updateSidebarPositionFromAgentLayoutStorage() {
      const e = this.storageService.get(cS.SIDEBAR_LOCATION, 1);
      if (e) {
        const n = e === "left" ? 1 : 0;
        this.setRuntimeValueAndFire(Yl.SIDEBAR_POSITION, n);
      }
    }
    updateStateFromLegacySettings(e) {
      if (e.affectsConfiguration("workbench.activityBar.location") && this.setRuntimeValueAndFire(Yl.ACTIVITYBAR_HIDDEN, this.isActivityBarHidden()), e.affectsConfiguration("workbench.statusBar.visible") && this.setRuntimeValueAndFire(Yl.STATUSBAR_HIDDEN, !this.configurationService.getValue("workbench.statusBar.visible")), e.affectsConfiguration("workbench.sideBar.location")) {
        const n = this.storageService.get(cS.SIDEBAR_LOCATION, 1),
          r = KEi((n === "left" ? "right" : n === "right" ? "left" : "right") ?? this.configurationService.getValue("workbench.sideBar.location") ?? Lbt);
        this.setRuntimeValueAndFire(Yl.SIDEBAR_POSITION, r);
      }
    }
    updateLegacySettingsFromState(e, n) {
      const i = this.getRuntimeValue(Yl.ZEN_MODE_ACTIVE);
      e.zenModeIgnore && i || (e === Yl.ACTIVITYBAR_HIDDEN ? this.configurationService.updateValue("workbench.activityBar.location", n ? "hidden" : void 0) : e === Yl.STATUSBAR_HIDDEN ? this.configurationService.updateValue("workbench.statusBar.visible", !n) : e === Yl.SIDEBAR_POSITION && this.configurationService.updateValue("workbench.sideBar.location", a4e(n)));
    }
    load(e) {
      let n;
      for (n in Yl) {
        const y = Yl[n],
          S = this.loadKeyFromStorage(y);
        S !== void 0 && this.stateCache.set(y.name, S);
      }
      const r = Lh(this.storageService, "unifiedAppLayout") === Mj.Agent,
        s = this.storageService.get(cS.SIDEBAR_LOCATION, 1),
        o = this.storageService.get(cS.SIDEBAR_LOCATION_AGENT_OVERRIDE, -1),
        a = this.configurationService.getValue("workbench.sideBar.location") ?? Lbt,
        l = o === "left" || o === "right" ? o : a === "left" ? "right" : "left",
        c = r ? s ?? l : void 0,
        u = c ? c === "left" ? "right" : "left" : void 0;
      this.stateCache.set(Yl.ACTIVITYBAR_HIDDEN.name, this.isActivityBarHidden()), this.stateCache.set(Yl.STATUSBAR_HIDDEN.name, !this.configurationService.getValue("workbench.statusBar.visible"));
      const d = this.storageService.get(SNi, -1),
        h = this.stateCache.get(Yl.SIDEBAR_POSITION.name),
        p = !r || h === void 0;
      if (p) {
        const y = KEi(u ?? this.configurationService.getValue("workbench.sideBar.location") ?? Lbt);
        this.stateCache.set(Yl.SIDEBAR_POSITION.name, y);
      }
      const f = (o === "left" || o === "right") && (c === "left" || c === "right") && o !== c;
      this.structuredLogService.info("layout", "LayoutStateModel.load sidebar resolution decision", {
        isAgentLayoutMode: r,
        lastSelectedLayoutId: d,
        agentLayoutSidebarLocation: s,
        sidebarLocationAgentOverride: o,
        userPrimarySidebarConfig: a,
        derivedUnifiedLocation: l,
        unifiedSidebarLocation: c,
        primarySidebarPositionOverride: u,
        shouldUseGlobalPosition: p,
        cachedBeforeOverwrite: h,
        resolvedSidebarPosition: this.stateCache.get(Yl.SIDEBAR_POSITION.name),
        hasOverrideUnifiedConflict: f
      }), Yl.PANEL_POSITION.defaultValue = KEi(this.configurationService.getValue("workbench.panel.defaultLocation") ?? "bottom"), Yl.SIDEBAR_SIZE.defaultValue = Math.min(300, e.width / 4), Yl.UNIFIED_SIDEBAR_SIZE.defaultValue = Math.min(300, e.width / 4), Yl.AUXILIARYBAR_SIZE.defaultValue = Math.min(400, e.width / 2.5), Yl.PANEL_SIZE.defaultValue = this.stateCache.get(Yl.PANEL_POSITION.name) ?? $4(Yl.PANEL_POSITION.defaultValue) ? e.height / 3 : e.width / 4;
      const g = this.stateCache.get(Yl.SIDEBAR_HIDDEN.name) === void 0 && this.stateCache.get(Yl.PANEL_HIDDEN.name) === void 0,
        _ = this.contextService.getWorkbenchState() !== 1 && g,
        b = this.contextService.getWorkbenchState() === 1;
      if (g && this.structuredLogService.info("layout", "LayoutStateModel.load detected missing workspace layout cache", {
        workbenchState: this.contextService.getWorkbenchState(),
        isAgentLayoutMode: r,
        lastSelectedLayoutId: d,
        agentLayoutSidebarLocation: s,
        sidebarLocationAgentOverride: o,
        userPrimarySidebarConfig: a,
        cachedSidebarPosition: h
      }), r && (_ || b && g)) {
        const y = TR0([...sks, ...vIb(this.storageService)], d, this.storageService);
        if (y.layout && y.firstOpenLayoutState) {
          const {
            layout: S,
            firstOpenLayoutState: k,
            preferredLayoutId: w
          } = y;
          this.structuredLogService.info("layout", "LayoutStateModel.load applying startup layout", {
            preferredLayoutId: w,
            layoutId: S.id,
            autoHideEditorWhenEmpty: y.autoHideEditorWhenEmpty,
            layoutSidebarLocation: S.state.sidebarLocation,
            layoutEditorsVisible: S.state.editorsVisible,
            firstOpenEditorsVisible: k.editorsVisible,
            isNewWorkspace: _,
            isEmptyWorkspace: b,
            hasNoLayoutCache: g,
            isAgentLayoutMode: r
          }), Yl.SIDEBAR_HIDDEN.defaultValue = !k.sidebarVisible, Yl.PANEL_HIDDEN.defaultValue = !k.panelVisible, Yl.AUXILIARYBAR_HIDDEN.defaultValue = !k.chatVisible, Yl.EDITOR_HIDDEN.defaultValue = !k.editorsVisible;
          const T = k.sidebarLocation;
          if (T) {
            const P = T === "left" ? 1 : 0;
            this.stateCache.set(Yl.SIDEBAR_POSITION.name, P);
          }
          const I = this.storageService.get("workbench.unifiedSidebar.hidden", 1),
            A = !k.agentsVisible;
          I === void 0 && this.storageService.store("workbench.unifiedSidebar.hidden", A ? "true" : "false", 1, 1);
        } else Yl.SIDEBAR_HIDDEN.defaultValue = !0, Yl.PANEL_HIDDEN.defaultValue = !0, Yl.AUXILIARYBAR_HIDDEN.defaultValue = !1, Yl.EDITOR_HIDDEN.defaultValue = !1;
      } else Yl.SIDEBAR_HIDDEN.defaultValue = this.contextService.getWorkbenchState() === 1;
      for (n in Yl) {
        const y = Yl[n];
        this.stateCache.get(y.name) === void 0 && this.stateCache.set(y.name, y.defaultValue);
      }
      this._register(this.storageService.onDidChangeValue(0, void 0, this._store)(y => {
        let S;
        for (S in Yl) {
          const k = Yl[S];
          if (k instanceof Nre && k.scope === 0 && k.target === 0 && `${Foo.STORAGE_PREFIX}${k.name}` === y.key) {
            const w = this.loadKeyFromStorage(k) ?? k.defaultValue;
            this.stateCache.get(k.name) !== w && (this.stateCache.set(k.name, w), this._onDidChangeState.fire({
              key: k,
              value: w
            }));
          }
        }
      }));
    }
    save(e, n) {
      let i;
      const r = this.getRuntimeValue(Yl.ZEN_MODE_ACTIVE);
      for (i in Yl) {
        const s = Yl[i];
        if (e && s.scope === 1 || n && s.scope === 0) {
          if (r && s instanceof Nre && s.zenModeIgnore) continue;
          this.saveKeyToStorage(s);
        }
      }
    }
    getInitializationValue(e) {
      return this.stateCache.get(e.name);
    }
    setInitializationValue(e, n) {
      this.stateCache.set(e.name, n);
    }
    getRuntimeValue(e, n) {
      if (n) switch (e) {
        case Yl.ACTIVITYBAR_HIDDEN:
          this.stateCache.set(e.name, this.isActivityBarHidden());
          break;
        case Yl.STATUSBAR_HIDDEN:
          {
            this.stateCache.set(Yl.STATUSBAR_HIDDEN.name, !this.configurationService.getValue("workbench.statusBar.visible"));
            break;
          }
        case Yl.SIDEBAR_POSITION:
          this.stateCache.set(e.name, this.configurationService.getValue("workbench.sideBar.location") ?? Lbt);
          break;
      }
      return this.stateCache.get(e.name);
    }
    setRuntimeValue(e, n) {
      this.stateCache.set(e.name, n);
      const i = this.getRuntimeValue(Yl.ZEN_MODE_ACTIVE);
      e.scope === 0 && (!i || !e.zenModeIgnore) && (this.saveKeyToStorage(e), this.updateLegacySettingsFromState(e, n));
    }
    fireChangedState(e) {
      this._onDidChangeState.fire({
        key: e,
        value: this.getRuntimeValue(e, !0)
      });
    }
    isActivityBarHidden() {
      if (this.configurationService.getValue(Nbt) === "horizontal") return !0;
      const n = this.configurationService.getValue("workbench.activityBar.visible");
      return n !== void 0 ? !n : this.configurationService.getValue("workbench.activityBar.location") !== "default";
    }
    setRuntimeValueAndFire(e, n) {
      this.stateCache.get(e.name) !== n && (this.setRuntimeValue(e, n), this._onDidChangeState.fire({
        key: e,
        value: n
      }));
    }
    saveKeyToStorage(e) {
      const n = this.stateCache.get(e.name);
      this.storageService.store(`${Foo.STORAGE_PREFIX}${e.name}`, typeof n == "object" ? JSON.stringify(n) : n, e.scope, e.target);
    }
    loadKeyFromStorage(e) {
      let n = this.storageService.get(`${Foo.STORAGE_PREFIX}${e.name}`, e.scope);
      if (n !== void 0) switch (typeof e.defaultValue) {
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
Zey.STORAGE_PREFIX = "workbench.";
var FLx = Zey;
E(), vs(), na(), Lt(), p2(), ds(), g2(), E(), ds(), Vi(), NT(), Oa(), AQt(), ss(), Lt(), g2(), ug(), Gs(), kt(), gu(), Gu(), Ve(), ba(), p2();
var muu = "notifications.showList",
  her = "notifications.hideList",
  BLx = "notifications.toggleList",
  cio = "notifications.hideToasts",
  Jey = "notifications.focusToasts",
  ULx = "notifications.focusNextToast",
  jLx = "notifications.focusPreviousToast",
  $Lx = "notifications.focusFirstToast",
  HLx = "notifications.focusLastToast",
  fuu = "notification.collapse",
  guu = "notification.expand",
  ety = "notification.acceptPrimaryAction",
  WLx = "notification.toggle",
  vuu = "notification.clear",
  uio = "notifications.clearAll",
  dio = "notifications.toggleDoNotDisturbMode",
  hio = "notifications.toggleDoNotDisturbModeBySource";
function Ran(t, e) {
  if (IQt(e)) return e;
  const n = t.lastFocusedList;
  if (n instanceof nit) {
    let i = n.getFocusedElements()[0];
    if (IQt(i) || n.isDOMFocused() && (i = n.element(0)), IQt(i)) return i;
  }
}
function GLx(t, e, n) {
  Ga.registerCommandAndKeybindingRule({
    id: muu,
    weight: 200,
    primary: Xl(wf, dt.CtrlCmd | dt.Shift | Xe.KeyN),
    mac: {
      primary: Xl(ag, dt.CtrlCmd | dt.Shift | Xe.KeyN)
    },
    handler: () => {
      e.hide(), t.show();
    }
  }), Ga.registerCommandAndKeybindingRule({
    id: her,
    weight: 250,
    when: Dgs,
    primary: Xe.Escape,
    handler: () => t.hide()
  }), us.registerCommand(BLx, () => {
    t.isVisible ? t.hide() : (e.hide(), t.show());
  }), us.registerCommand(I0r, (r, s) => {
    e.hideForMs(s);
  }), Ga.registerCommandAndKeybindingRule({
    id: vuu,
    weight: 200,
    when: _Te,
    primary: Xe.Delete,
    mac: {
      primary: dt.CtrlCmd | Xe.Backspace
    },
    handler: (r, s) => {
      const o = r.get(Fx),
        a = Ran(r.get(pp), s);
      a && !a.hasProgress && (a.close(), o.playSignal(Nb.clear));
    }
  }), Ga.registerCommandAndKeybindingRule({
    id: guu,
    weight: 200,
    when: _Te,
    primary: Xe.RightArrow,
    handler: (r, s) => {
      Ran(r.get(pp), s)?.expand();
    }
  }), Ga.registerCommandAndKeybindingRule({
    id: ety,
    weight: 200,
    when: ft.or(_Te, vVe),
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyA,
    handler: r => {
      const s = r.get(_n).createInstance(per),
        o = Ran(r.get(pp)) || n.notifications.at(0);
      if (!o) return;
      const a = o.actions?.primary ? o.actions.primary.at(0) : void 0;
      a && (s.run(a, o), o.close(), s.dispose());
    }
  }), Ga.registerCommandAndKeybindingRule({
    id: fuu,
    weight: 200,
    when: _Te,
    primary: Xe.LeftArrow,
    handler: (r, s) => {
      Ran(r.get(pp), s)?.collapse();
    }
  }), Ga.registerCommandAndKeybindingRule({
    id: WLx,
    weight: 200,
    when: _Te,
    primary: Xe.Space,
    secondary: [Xe.Enter],
    handler: r => {
      Ran(r.get(pp))?.toggle();
    }
  }), us.registerCommand(cio, r => {
    e.hide();
  }), Ga.registerKeybindingRule({
    id: cio,
    weight: 150,
    when: vVe,
    primary: Xe.Escape
  }), Ga.registerKeybindingRule({
    id: cio,
    weight: 300,
    when: ft.and(vVe, _Te),
    primary: Xe.Escape
  }), us.registerCommand(Jey, () => e.focus()), Ga.registerCommandAndKeybindingRule({
    id: ULx,
    weight: 200,
    when: ft.and(_Te, vVe),
    primary: Xe.DownArrow,
    handler: () => {
      e.focusNext();
    }
  }), Ga.registerCommandAndKeybindingRule({
    id: jLx,
    weight: 200,
    when: ft.and(_Te, vVe),
    primary: Xe.UpArrow,
    handler: () => {
      e.focusPrevious();
    }
  }), Ga.registerCommandAndKeybindingRule({
    id: $Lx,
    weight: 200,
    when: ft.and(_Te, vVe),
    primary: Xe.PageUp,
    secondary: [Xe.Home],
    handler: () => {
      e.focusFirst();
    }
  }), Ga.registerCommandAndKeybindingRule({
    id: HLx,
    weight: 200,
    when: ft.and(_Te, vVe),
    primary: Xe.PageDown,
    secondary: [Xe.End],
    handler: () => {
      e.focusLast();
    }
  }), us.registerCommand(uio, () => t.clearAll()), us.registerCommand(dio, r => {
    const s = r.get($r);
    s.setFilter(s.getFilter() === LT.ERROR ? LT.OFF : LT.ERROR);
  }), us.registerCommand(hio, r => {
    const s = r.get($r),
      o = r.get(Pl),
      a = s.getFilters().sort((u, d) => u.label.localeCompare(d.label)),
      l = new Pt(),
      c = l.add(o.createQuickPick());
    c.items = a.map(u => ({
      id: u.id,
      label: u.label,
      tooltip: `${u.label} (${u.id})`,
      filter: u.filter
    })), c.canSelectMany = !0, c.placeholder = D(3834, null), c.selectedItems = c.items.filter(u => u.filter === LT.OFF), c.show(), l.add(c.onDidAccept(async () => {
      for (const u of c.items) s.setFilter({
        id: u.id,
        label: u.label,
        filter: c.selectedItems.includes(u) ? LT.OFF : LT.ERROR
      });
      c.hide();
    })), l.add(c.onDidHide(() => l.dispose()));
  });
  const i = xt(3835, "Notifications");
  Gi.appendMenuItem(Nt.CommandPalette, {
    command: {
      id: muu,
      title: xt(3836, "Show Notifications"),
      category: i
    }
  }), Gi.appendMenuItem(Nt.CommandPalette, {
    command: {
      id: her,
      title: xt(3837, "Hide Notifications"),
      category: i
    },
    when: Dgs
  }), Gi.appendMenuItem(Nt.CommandPalette, {
    command: {
      id: uio,
      title: xt(3838, "Clear All Notifications"),
      category: i
    }
  }), Gi.appendMenuItem(Nt.CommandPalette, {
    command: {
      id: ety,
      title: xt(3839, "Accept Notification Primary Action"),
      category: i
    }
  }), Gi.appendMenuItem(Nt.CommandPalette, {
    command: {
      id: dio,
      title: xt(3840, "Toggle Do Not Disturb Mode"),
      category: i
    }
  }), Gi.appendMenuItem(Nt.CommandPalette, {
    command: {
      id: hio,
      title: xt(3841, "Toggle Do Not Disturb Mode By Source..."),
      category: i
    }
  }), Gi.appendMenuItem(Nt.CommandPalette, {
    command: {
      id: Jey,
      title: xt(3842, "Focus Notification Toast"),
      category: i
    },
    when: vVe
  });
}
var per = class extends EY {
  constructor(t) {
    super(), this.notificationService = t;
  }
  async runAction(t, e) {
    try {
      await super.runAction(t, e);
    } catch (n) {
      this.notificationService.error(n);
    }
  }
};
per = Ae([F(0, $r)], per), ug();
var qLx = class {
  constructor() {
    this.priority = 90, this.name = "notifications", this.when = _Te, this.type = "view";
  }
  getProvider(t) {
    const e = t.get(Uee),
      n = t.get(pp),
      i = t.get(sr),
      r = t.get(Fx);
    function s() {
      const o = Ran(n);
      if (!o) return;
      i.executeCommand("notifications.showList");
      let a;
      const l = n.lastFocusedList;
      if (l instanceof nit && (a = l.indexOf(o)), a === void 0) return;
      function c() {
        if (i.executeCommand("notifications.showList"), l && a !== void 0) {
          l.domFocus();
          try {
            l.setFocus([a]);
          } catch {}
        }
      }
      function u() {
        const h = Ran(n),
          p = h?.message.original.toString();
        if (h) return h.source ? D(3803, null, p, h.source) : D(3804, null, p);
      }
      const d = u();
      if (d) return o.onDidClose(() => e.next()), new Xqs("notification", {
        type: "view"
      }, () => d, () => c(), "accessibility.verbosity.notification", void 0, zLx(o, r), () => {
        if (l) return c(), l.focusNext(), u();
      }, () => {
        if (l) return c(), l.focusPrevious(), u();
      });
    }
    return s();
  }
};
function zLx(t, e) {
  let n;
  if (t.actions && (n = [], t.actions.primary && n.push(...t.actions.primary), t.actions.secondary && n.push(...t.actions.secondary)), n) for (const r of n) {
    r.class = ni.asClassName(yt.bell);
    const s = r.run;
    r.run = () => {
      s(), t.close();
    };
  }
  const i = n?.find(r => r.label.includes("Manage Extension"));
  return i && (i.class = ni.asClassName(yt.gear)), n && n.push({
    id: "clearNotification",
    label: D(3805, null),
    tooltip: D(3806, null),
    run: () => {
      t.close(), e.playSignal(Nb.clear);
    },
    enabled: !0,
    class: ni.asClassName(yt.clearAll)
  }), n;
}
E(), gD(), Lt(), Ve(), nT(), Gs(), qt();
var VLx = class extends at {
  constructor(t) {
    super(), this.model = t;
    for (const e of t.notifications) this.triggerAriaAlert(e);
    this.registerListeners();
  }
  registerListeners() {
    this._register(this.model.onDidChangeNotification(t => this.onDidChangeNotification(t)));
  }
  onDidChangeNotification(t) {
    t.kind === 0 && (this.triggerAriaAlert(t.item), t.item.severity === ii.Error && (t.item.message.original instanceof Error ? console.error(t.item.message.original) : console.error(Gg(t.item.message.linkedText.toString(), !0))));
  }
  triggerAriaAlert(t) {
    if (t.priority === $S.SILENT) return;
    const e = t.onDidChangeContent(n => {
      n.kind === 1 && this.doTriggerAriaAlert(t);
    });
    sn.once(t.onDidClose)(() => e.dispose()), this.doTriggerAriaAlert(t);
  }
  doTriggerAriaAlert(t) {
    let e;
    t.severity === ii.Error ? e = D(3824, null, t.message.linkedText.toString()) : t.severity === ii.Warning ? e = D(3825, null, t.message.linkedText.toString()) : e = D(3826, null, t.message.linkedText.toString()), R8(e);
  }
};
E(), L2(), jl(), Iv(), qt(), Vi(), E(), Lt(), qn(), g2(), kt(), L2(), E(), qn(), kc(), Sn(), Lt(), Xnt(), FT(), gu(), kt(), Ve(), wg(), AQt(), E(), Lt(), gu(), ds(), M_(), vs(), v_(), na();
var KLx = Xa("notifications-clear", yt.close, D(3807, null)),
  YLx = Xa("notifications-clear-all", yt.clearAll, D(3808, null)),
  XLx = Xa("notifications-hide", yt.chevronDown, D(3809, null)),
  QLx = Xa("notifications-expand", yt.chevronUp, D(3810, null)),
  ZLx = Xa("notifications-collapse", yt.chevronDown, D(3811, null)),
  JLx = Xa("notifications-configure", yt.gear, D(3812, null)),
  tty = Xa("notifications-do-not-disturb", yt.bellSlash, D(3813, null)),
  Pan = class extends rl {
    constructor(t, e, n) {
      super(t, e, ni.asClassName(KLx)), this.commandService = n;
    }
    async run(t) {
      this.commandService.executeCommand(vuu, t);
    }
  };
Pan.ID = vuu, Pan.LABEL = D(3814, null), Pan = Ae([F(2, sr)], Pan);
var Man = class extends rl {
  constructor(t, e, n) {
    super(t, e, ni.asClassName(YLx)), this.commandService = n;
  }
  async run() {
    this.commandService.executeCommand(uio);
  }
};
Man.ID = uio, Man.LABEL = D(3815, null), Man = Ae([F(2, sr)], Man);
var wWn = class extends rl {
  constructor(t, e, n) {
    super(t, e, ni.asClassName(tty)), this.commandService = n;
  }
  async run() {
    this.commandService.executeCommand(dio);
  }
};
wWn.ID = dio, wWn.LABEL = D(3816, null), wWn = Ae([F(2, sr)], wWn);
var CWn = class extends rl {
  constructor(t, e, n) {
    super(t, e), this.commandService = n;
  }
  async run() {
    this.commandService.executeCommand(hio);
  }
};
CWn.ID = hio, CWn.LABEL = D(3817, null), CWn = Ae([F(2, sr)], CWn);
var TWn = class extends rl {
  constructor(t, e) {
    super(t, e, ni.asClassName(tty));
  }
};
TWn.ID = "workbench.action.configureDoNotDisturbMode", TWn.LABEL = D(3818, null);
var Dan = class extends rl {
  constructor(t, e, n) {
    super(t, e, ni.asClassName(XLx)), this.commandService = n;
  }
  async run() {
    this.commandService.executeCommand(her);
  }
};
Dan.ID = her, Dan.LABEL = D(3819, null), Dan = Ae([F(2, sr)], Dan);
var Nan = class extends rl {
  constructor(t, e, n) {
    super(t, e, ni.asClassName(QLx)), this.commandService = n;
  }
  async run(t) {
    this.commandService.executeCommand(guu, t);
  }
};
Nan.ID = guu, Nan.LABEL = D(3820, null), Nan = Ae([F(2, sr)], Nan);
var Lan = class extends rl {
  constructor(t, e, n) {
    super(t, e, ni.asClassName(ZLx)), this.commandService = n;
  }
  async run(t) {
    this.commandService.executeCommand(fuu, t);
  }
};
Lan.ID = fuu, Lan.LABEL = D(3821, null), Lan = Ae([F(2, sr)], Lan);
var EWn = class extends rl {
  constructor(t, e, n) {
    super(t, e, ni.asClassName(JLx)), this.notification = n;
  }
};
EWn.ID = "workbench.action.configureNotification", EWn.LABEL = D(3822, null);
var Oan = class extends rl {
  constructor(t, e, n) {
    super(t, e), this.clipboardService = n;
  }
  run(t) {
    return this.clipboardService.writeText(t.message.raw);
  }
};
Oan.ID = "workbench.action.copyNotificationMessage", Oan.LABEL = D(3823, null), Oan = Ae([F(2, Wf)], Oan), nu(), SXt(), Gs(), ho(), vs(), na(), Fci(), voe(), lO(), qt(), pM(), Oa(), iT(), lR(), f1();
var pio = class mln {
  constructor(e) {
    this.container = e, this.offsetHelper = this.createOffsetHelper(e);
  }
  createOffsetHelper(e) {
    return e.appendChild(wi(".notification-offset-helper"));
  }
  getHeight(e) {
    if (!e.expanded) return mln.ROW_HEIGHT;
    let n = mln.ROW_HEIGHT;
    const i = this.computePreferredHeight(e);
    if (mln.LINE_HEIGHT < i) {
      const s = i - mln.LINE_HEIGHT;
      n += s;
    }
    return (e.source || TC(e.actions && e.actions.primary)) && (n += mln.ACTIONS_HEIGHT), n === mln.ROW_HEIGHT && e.collapse(!0), n;
  }
  computePreferredHeight(e) {
    let n = 0;
    e.hasProgress || n++, e.canCollapse && n++, TC(e.actions && e.actions.secondary) && n++;
    const i = this.container.querySelector(".notification-list-item-message"),
      r = 18,
      s = 6,
      o = 16,
      a = 18,
      l = 4;
    this.offsetHelper.style.width = `${i?.clientWidth ?? 340 - (r + s * 2 + o + n * a + Math.max(n, 0) * l)}px`;
    const c = nty.render(e.message);
    this.offsetHelper.appendChild(c);
    const u = Math.max(this.offsetHelper.offsetHeight, this.offsetHelper.scrollHeight);
    return ay(this.offsetHelper), u;
  }
  getTemplateId(e) {
    if (e instanceof xks) return IWn.TEMPLATE_ID;
    throw new Error("unknown element type: " + e);
  }
};
pio.ROW_HEIGHT = 28, pio.LINE_HEIGHT = 16, pio.ACTIONS_HEIGHT = 36;
var eOx = pio,
  nty = class {
    static render(t, e) {
      const n = wi("span");
      for (const i of t.linkedText.nodes) if (typeof i == "string") n.appendChild(document.createTextNode(i));else {
        let r = i.title;
        !r && i.href.startsWith("command:") ? r = D(3865, null, i.href.substr(8)) : r || (r = i.href);
        const s = wi("a", {
          href: i.href,
          title: r,
          tabIndex: 0
        }, i.label);
        if (e) {
          const o = d => {
              UXd(d) && Md.stop(d, !0), e.callback(i.href);
            },
            a = e.toDispose.add(new Yf(s, Mr.CLICK)).event,
            l = e.toDispose.add(new Yf(s, Mr.KEY_DOWN)).event,
            c = sn.chain(l, d => d.filter(h => {
              const p = new tv(h);
              return p.equals(Xe.Space) || p.equals(Xe.Enter);
            }));
          e.toDispose.add(dM.addTarget(s));
          const u = e.toDispose.add(new Yf(s, m1.Tap)).event;
          sn.any(a, u, c)(o, null, e.toDispose);
        }
        n.appendChild(s);
      }
      return n;
    }
  },
  IWn = class {
    constructor(t, e, n, i) {
      this.actionRunner = t, this.contextMenuService = e, this.instantiationService = n, this.notificationService = i;
    }
    get templateId() {
      return IWn.TEMPLATE_ID;
    }
    renderTemplate(t) {
      const e = Object.create(null);
      e.toDispose = new Pt(), e.container = wi(".notification-list-item"), e.mainRow = wi(".notification-list-item-main-row"), e.icon = wi(".notification-list-item-icon.codicon"), e.message = wi(".notification-list-item-message");
      const n = this,
        i = wi(".notification-list-item-toolbar-container");
      return e.toolbar = new cR(i, {
        ariaLabel: D(3866, null),
        actionViewItemProvider: (r, s) => {
          if (r instanceof EWn) return e.toDispose.add(new qnt(r, {
            getActions() {
              const o = [],
                a = {
                  id: r.notification.sourceId,
                  label: r.notification.source
                };
              if (NKo(a)) {
                const l = n.notificationService.getFilter(a) === LT.ERROR;
                o.push(Cf({
                  id: a.id,
                  label: D(l ? 3867 : 3868, null, a.label),
                  run: () => n.notificationService.setFilter({
                    ...a,
                    filter: l ? LT.OFF : LT.ERROR
                  })
                })), r.notification.actions?.secondary?.length && o.push(new Qh());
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
      }), e.toDispose.add(e.toolbar), e.detailsRow = wi(".notification-list-item-details-row"), e.source = wi(".notification-list-item-source"), e.buttonsContainer = wi(".notification-list-item-buttons-container"), t.appendChild(e.container), e.container.appendChild(e.detailsRow), e.detailsRow.appendChild(e.source), e.detailsRow.appendChild(e.buttonsContainer), e.container.appendChild(e.mainRow), e.mainRow.appendChild(e.icon), e.mainRow.appendChild(e.message), e.mainRow.appendChild(i), e.progress = new yXt(t, Rbn), e.toDispose.add(e.progress), e.renderer = this.instantiationService.createInstance(bNe, e, this.actionRunner), e.toDispose.add(e.renderer), e;
    }
    renderElement(t, e, n) {
      n.renderer.setInput(t);
    }
    disposeTemplate(t) {
      Bc(t.toDispose);
    }
  };
IWn.TEMPLATE_ID = "notification", IWn = Ae([F(1, Og), F(2, _n), F(3, $r)], IWn);
var bNe = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this.template = t, this.actionRunner = e, this.openerService = n, this.instantiationService = i, this.keybindingService = r, this.contextMenuService = s, this.hoverService = o, this.inputDisposables = this._register(new Pt()), bNe.closeNotificationAction || (bNe.closeNotificationAction = i.createInstance(Pan, Pan.ID, Pan.LABEL), bNe.expandNotificationAction = i.createInstance(Nan, Nan.ID, Nan.LABEL), bNe.collapseNotificationAction = i.createInstance(Lan, Lan.ID, Lan.LABEL));
  }
  setInput(t) {
    this.inputDisposables.clear(), this.render(t);
  }
  render(t) {
    this.template.container.classList.toggle("expanded", t.expanded), this.inputDisposables.add(si(this.template.container, Mr.MOUSE_UP, r => {
      r.button === 1 && Md.stop(r, !0);
    })), this.inputDisposables.add(si(this.template.container, Mr.AUXCLICK, r => {
      !t.hasProgress && r.button === 1 && (Md.stop(r, !0), t.close());
    })), this.renderSeverity(t);
    const e = this.inputDisposables.add(this.hoverService.setupManagedHover(m2("mouse"), this.template.message, "")),
      n = this.renderMessage(t, e);
    this.renderSecondaryActions(t, n);
    const i = this.inputDisposables.add(this.hoverService.setupManagedHover(m2("mouse"), this.template.source, ""));
    this.renderSource(t, i), this.renderButtons(t), this.renderProgress(t), this.inputDisposables.add(t.onDidChangeContent(r => {
      switch (r.kind) {
        case 0:
          this.renderSeverity(t);
          break;
        case 3:
          this.renderProgress(t);
          break;
        case 1:
          this.renderMessage(t, e);
          break;
      }
    }));
  }
  renderSeverity(t) {
    bNe.SEVERITIES.forEach(e => {
      t.severity !== e && this.template.icon.classList.remove(...ni.asClassNameArray(this.toSeverityIcon(e)));
    }), this.template.icon.classList.add(...ni.asClassNameArray(this.toSeverityIcon(t.severity)));
  }
  renderMessage(t, e) {
    ay(this.template.message), this.template.message.appendChild(nty.render(t.message, {
      callback: i => this.openerService.open(st.parse(i), {
        allowCommands: !0
      }),
      toDispose: this.inputDisposables
    }));
    const n = t.canCollapse && !t.expanded && this.template.message.scrollWidth > this.template.message.clientWidth;
    return e.update(n ? this.template.message.textContent + "" : ""), n;
  }
  renderSecondaryActions(t, e) {
    const n = [];
    if (TC(t.actions?.secondary)) {
      const r = this.instantiationService.createInstance(EWn, EWn.ID, EWn.LABEL, t);
      n.push(r), this.inputDisposables.add(r);
    }
    let i = !1;
    t.canCollapse && (t.expanded || t.source || e) && (i = !0), i && n.push(t.expanded ? bNe.collapseNotificationAction : bNe.expandNotificationAction), t.hasProgress || n.push(bNe.closeNotificationAction), this.template.toolbar.clear(), this.template.toolbar.context = t, n.forEach(r => this.template.toolbar.push(r, {
      icon: !0,
      label: !1,
      keybinding: this.getKeybindingLabel(r)
    }));
  }
  renderSource(t, e) {
    t.expanded && t.source ? (this.template.source.textContent = D(3869, null, t.source), e.update(t.source)) : (this.template.source.textContent = "", e.update(""));
  }
  renderButtons(t) {
    ay(this.template.buttonsContainer);
    const e = t.actions ? t.actions.primary : void 0;
    if (t.expanded && TC(e)) {
      const n = this,
        i = this.inputDisposables.add(new class extends EY {
          async runAction(s) {
            n.actionRunner.run(s, t), (!(s instanceof xQt) || !s.keepOpen) && t.close();
          }
        }()),
        r = this.inputDisposables.add(new aPr(this.template.buttonsContainer));
      for (let s = e.length - 1; s >= 0; s--) {
        const o = e[s],
          l = {
            title: !0,
            secondary: !(s === 0),
            ...X1t
          },
          c = o instanceof xQt ? o.menu : void 0,
          u = this.inputDisposables.add(c ? r.addButtonWithDropdown({
            ...l,
            contextMenuProvider: this.contextMenuService,
            actions: c,
            actionRunner: i
          }) : r.addButton(l));
        u.label = o.label, this.inputDisposables.add(u.onDidClick(d => {
          d && Md.stop(d, !0), i.run(o);
        }));
      }
    }
  }
  renderProgress(t) {
    if (!t.hasProgress) {
      this.template.progress.stop().hide();
      return;
    }
    const e = t.progress.state;
    e.infinite ? this.template.progress.infinite().show() : typeof e.total == "number" || typeof e.worked == "number" ? (typeof e.total == "number" && !this.template.progress.hasTotal() && this.template.progress.total(e.total), typeof e.worked == "number" && this.template.progress.setWorked(e.worked).show()) : this.template.progress.done().hide();
  }
  toSeverityIcon(t) {
    switch (t) {
      case ii.Warning:
        return yt.warningTwo;
      case ii.Error:
        return yt.error;
      case ii.Success:
        return yt.pass;
    }
    return yt.infoTwo;
  }
  getKeybindingLabel(t) {
    const e = this.keybindingService.lookupKeybinding(t.id);
    return e ? e.getLabel() : null;
  }
};
bNe.SEVERITIES = [ii.Info, ii.Warning, ii.Error], bNe = Ae([F(2, oc), F(3, _n), F(4, Nl), F(5, Og), F(6, iv)], bNe), wg(), Eo(), ug(), Ve(), nu(), ur();