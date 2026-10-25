function r7x() {
  const t = as(),
    {
      showHover: e,
      hideHover: n
    } = OF(100),
    i = Hp();
  i.set(chu, ws(() => Qxn(t.updateService.state)));
  const r = ja(i, lhu),
    s = f => i.set(lhu, f),
    o = ja(i, chu),
    a = f => i.set(chu, f),
    l = t.updateService.onStateChange(f => {
      a(Qxn(f));
    });
  Zn(() => {
    l.dispose();
  });
  const c = vt(() => o() !== void 0),
    u = pXt("ide_update_ux_exp", "variant", () => c()),
    d = vt(() => c() && u() === "non_sidebar");
  jn(() => {
    if (!r()) return;
    const f = t.lifecycleService.onShutdownVeto(() => s(!1)),
      g = t.lifecycleService.onBeforeShutdownError(() => s(!1));
    Zn(() => {
      f.dispose(), g.dispose();
    });
  });
  let h = !1;
  Zn(() => {
    h = !0;
    const f = i.get(Oer);
    f !== void 0 && (clearTimeout(f), i.set(Oer, void 0));
  });
  const p = f => {
    f.stopPropagation(), f.preventDefault(), !r() && (i.set(i7x, {
      armRestartTimer: () => setTimeout(() => {
        h || (i.set(Oer, void 0), t.commandService.executeCommand(LQs, "titlebar").then(g => {
          g === "restartSkipped" && !h && s(!1);
        }).catch(() => {
          h || s(!1);
        }));
      }, n7x)
    }), n());
  };
  return Ie(Bt, {
    get when() {
      return d();
    },
    get children() {
      var f = ZBx(),
        g = f.firstChild;
      return f.addEventListener("click", p), f.addEventListener("mouseleave", () => n()), f.addEventListener("mouseenter", _ => {
        e({
          target: _.currentTarget,
          content: r() ? t7x : e7x(o()),
          appearance: {
            compact: !0,
            showPointer: !0
          },
          position: {
            hoverPosition: $u.BELOW
          }
        });
      }), je(f, Ie(Bt, {
        get when() {
          return r();
        },
        get children() {
          return QBx();
        }
      }), g), je(g, () => r() ? Siy : yiy), Wn(_ => {
        var b = r() ? "true" : "false",
          y = r() ? Siy : yiy,
          S = r() ? "true" : "false";
        return b !== _.e && So(f, "data-installing", _.e = b), y !== _.t && So(f, "aria-label", _.t = y), S !== _.a && So(f, "aria-busy", _.a = S), _;
      }, {
        e: void 0,
        t: void 0,
        a: void 0
      }), f;
    }
  });
}
E(), ut(), _i(), x0(), WTe(), Vo(), FF(), nMn();
var s7x = Ct("<div class=upgrade-pro-button aria-label=Upgrade><span class=upgrade-pro-button-text>Upgrade"),
  o7x = "Upgrade for extended limits and full model access";
function a7x() {
  const {
      showHover: t,
      hideHover: e
    } = OF(100),
    [n, i] = Yt(!1),
    r = as(),
    s = vt(() => Gws(r.usageDataService.planInfo()?.isMerged, r.usageDataService.nextUpgrade())),
    o = async a => {
      if (a.stopPropagation(), a.preventDefault(), !n()) {
        r.analyticsService.trackEvent("titlebar.upgrade_pro_clicked", {}), i(!0);
        try {
          await qws(s(), {
            usageDataService: r.usageDataService,
            unifiedSkuBillingService: r.unifiedSkuBillingService,
            startStripePro: () => nXt("pro", {
              cursorAuthenticationService: r.cursorAuthenticationService,
              uiOverlayService: r.uiOverlayService
            }, l => r.cursorAuthenticationService.pay(l, !1))
          });
        } finally {
          i(!1);
        }
      }
    };
  return (() => {
    var a = s7x();
    return a.addEventListener("click", o), a.addEventListener("mouseleave", () => e()), a.addEventListener("mouseenter", l => {
      t({
        target: l.currentTarget,
        content: o7x,
        appearance: {
          compact: !0,
          showPointer: !0
        },
        position: {
          hoverPosition: $u.BELOW
        }
      });
    }), a;
  })();
}
Ss(), Nd(), $o(), _le(), yX(), Rs(), bs(), bd(), Iv(), $J(), BJ(), E(), qn(), xz(), lR(), AW(), gu(), vs(), qt(), Ve(), Lt(), RC(), C0e(), ss(), f1(), kt(), nu(), Gu(), Nd();
var uhu = class {
  constructor(t, e, n, i, r) {
    this._disposables = new Pt(), this._onDidChangeVisibility = this._disposables.add(new Ze()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this.element = document.createElement("div"), this.element.classList.add("command-center");
    const s = n.createInstance(Q1t, this.element, Nt.CommandCenter, {
      contextMenu: Nt.TitleBarContext,
      hiddenItemStrategy: -1,
      toolbarOptions: {
        primaryGroup: () => !0
      },
      getKeyBinding: o => {
        if (o.id !== "cursor.toggleAgentWindowIDEUnification") return r.lookupKeybinding(o.id);
      },
      telemetrySource: "commandCenter",
      actionViewItemProvider: (o, a) => o instanceof mZ && o.item.submenu === Nt.CommandCenterCenter ? n.createInstance(Fer, o, t, {
        ...a,
        hoverDelegate: e
      }) : vRe(n, o, {
        ...a,
        hoverDelegate: e
      })
    });
    this._disposables.add(sn.filter(i.onShow, () => MXd(this.element), this._disposables)(this._setVisibility.bind(this, !1))), this._disposables.add(i.onHide(this._setVisibility.bind(this, !0))), this._disposables.add(s);
  }
  _setVisibility(t) {
    this.element.classList.toggle("hide", !t), this._onDidChangeVisibility.fire();
  }
  dispose() {
    this._disposables.dispose();
  }
};
uhu = Ae([F(2, _n), F(3, Pl), F(4, Nl)], uhu);
var Fer = class extends Hj {
  constructor(t, e, n, i, r, s, o) {
    super(void 0, t.actions.find(a => a.id === "workbench.action.quickOpenWithModes") ?? t.actions[0], n), this._submenu = t, this._windowTitle = e, this._hoverService = i, this._keybindingService = r, this._instaService = s, this._editorGroupService = o, this._hoverDelegate = n.hoverDelegate ?? m2("mouse");
  }
  render(t) {
    super.render(t), t.classList.add("command-center-center"), t.classList.toggle("multiple", this._submenu.actions.length > 1);
    const e = this._store.add(this._hoverService.setupManagedHover(this._hoverDelegate, t, this.getTooltip()));
    this._store.add(this._windowTitle.onDidChange(() => {
      e.update(this.getTooltip());
    }));
    const n = [];
    for (const i of this._submenu.actions) i instanceof yz ? n.push(i.actions) : n.push([i]);
    for (let i = 0; i < n.length; i++) {
      const r = n[i],
        s = this._instaService.createInstance(Soe, t, {
          hiddenItemStrategy: -1,
          telemetrySource: "commandCenterCenter",
          actionViewItemProvider: (o, a) => {
            if (a = {
              ...a,
              hoverDelegate: this._hoverDelegate
            }, o.id !== Fer._quickOpenCommandId) return vRe(this._instaService, o, a);
            const l = this;
            return this._instaService.createInstance(class extends Hj {
              constructor() {
                super(void 0, o, a);
              }
              render(u) {
                super.render(u), u.classList.toggle("command-center-quick-pick"), u.role = "button";
                const d = this.action,
                  h = document.createElement("span");
                h.ariaHidden = "true", h.className = d.class ?? "", h.classList.add("search-icon");
                const p = this._getLabel(),
                  f = document.createElement("span");
                f.classList.add("search-label"), f.innerText = p, yE(u, h, f);
                const g = this._store.add(l._hoverService.setupManagedHover(l._hoverDelegate, u, this.getTooltip()));
                this._store.add(l._windowTitle.onDidChange(() => {
                  g.update(this.getTooltip()), f.innerText = this._getLabel();
                })), this._store.add(l._editorGroupService.onDidChangeEditorPartOptions(({
                  newPartOptions: _,
                  oldPartOptions: b
                }) => {
                  _.showTabs !== b.showTabs && (g.update(this.getTooltip()), f.innerText = this._getLabel());
                }));
              }
              getTooltip() {
                return l.getTooltip();
              }
              _getLabel() {
                const {
                  prefix: u,
                  suffix: d
                } = l._windowTitle.getTitleDecorations();
                let h = l._windowTitle.workspaceName;
                return l._windowTitle.isCustomTitleFormat() ? h = l._windowTitle.getWindowTitle() : l._editorGroupService.partOptions.showTabs === "none" && (h = l._windowTitle.fileName ?? h), h || (h = D(3940, null)), u && (h = D(3941, null, u, h)), d && (h = D(3942, null, h, d)), h.replaceAll(/\r\n|\r|\n/g, "\u23CE");
              }
            });
          }
        });
      if (s.setActions(r), this._store.add(s), i < n.length - 1) {
        const o = Hve(yt.circleSmallFilled);
        o.style.padding = "0 12px", o.style.height = "100%", o.style.opacity = "0.5", t.appendChild(o);
      }
    }
  }
  getTooltip() {
    const t = this._keybindingService.lookupKeybinding(this.action.id)?.getLabel();
    return t ? D(3943, null, this._windowTitle.workspaceName, t, this._windowTitle.value) : D(3944, null, this._windowTitle.workspaceName, this._windowTitle.value);
  }
};
Fer._quickOpenCommandId = "workbench.action.quickOpenWithModes", Fer = Ae([F(3, iv), F(4, Nl), F(5, _n), F(6, wa)], Fer), Gi.appendMenuItem(Nt.CommandCenter, {
  submenu: Nt.CommandCenterCenter,
  title: D(3945, null),
  icon: yt.shield,
  order: 101
}), E(), Ri(), Lt(), ss(), ur(), Vi(), er(), ug();
var Bio,
  RIe,
  dhu = class extends ln {
    constructor(t, e, n, i, r, s) {
      s = ft.and(r ? FE.toNegated() : ft.true(), s), super({
        id: `toggle.${t}`,
        title: e,
        metadata: n ? {
          description: n
        } : void 0,
        toggled: ft.equals(`config.${t}`, !0),
        menu: [{
          id: Nt.TitleBarContext,
          when: s,
          order: i,
          group: "2_config"
        }, {
          id: Nt.TitleBarTitleContext,
          when: s,
          order: i,
          group: "2_config"
        }]
      }), this.section = t;
    }
    run(t, ...e) {
      const n = t.get(fi),
        i = n.getValue(this.section);
      n.updateValue(this.section, !i);
    }
  };
Ht(class extends dhu {
  constructor() {
    super("workbench.navigationControl.enabled", D(3964, null), D(3965, null), 2, !1, ft.has("config.window.commandCenter"));
  }
}), Ht(class extends dhu {
  constructor() {
    super("workbench.layoutControl.enabled", D(3966, null), D(3967, null), 4, !0);
  }
}), Ht((Bio = class extends dhu {
  constructor() {
    super(Bio.SETTING, D(3968, null), D(3969, null), 5, !0);
  }
}, Bio.SETTING = "workbench.agentsWindowButton.enabled", Bio)), Ht((RIe = class extends ln {
  constructor() {
    const t = ft.and(ft.equals("config.workbench.editor.showTabs", "none").negate(), ft.equals(`config.${RIe.settingsID}`, "default"))?.negate();
    super({
      id: `toggle.${RIe.settingsID}`,
      title: D(3970, null),
      toggled: ft.equals(`config.${RIe.settingsID}`, "hidden").negate(),
      menu: [{
        id: Nt.TitleBarContext,
        order: 3,
        when: t,
        group: "2_config"
      }, {
        id: Nt.TitleBarTitleContext,
        order: 3,
        when: t,
        group: "2_config"
      }]
    });
  }
  run(t, ...e) {
    const n = t.get(fi),
      i = t.get(yi),
      r = n.getValue(RIe.settingsID);
    if (r === "hidden") {
      if (n.getValue("workbench.editor.showTabs") !== "none") n.updateValue(RIe.settingsID, "titleBar");else {
        const o = i.get(RIe.settingsID, 0);
        n.updateValue(RIe.settingsID, o ?? "default");
      }
      i.remove(RIe.settingsID, 0);
    } else n.updateValue(RIe.settingsID, "hidden"), i.store(RIe.settingsID, r, 0, 0);
  }
}, RIe.settingsID = "workbench.editor.editorActionsLocation", RIe)), n_ && vw && Ht(class extends ln {
  constructor() {
    super({
      id: "toggle.window.titleBarStyle",
      title: D(3971, null),
      menu: [{
        id: Nt.TitleBarContext,
        order: 0,
        when: ft.equals(QPn.key, "custom"),
        group: "4_restore_native_title"
      }, {
        id: Nt.TitleBarTitleContext,
        order: 0,
        when: ft.equals(QPn.key, "custom"),
        group: "4_restore_native_title"
      }]
    });
  }
  run(e) {
    e.get(fi).updateValue("window.titleBarStyle", "native");
  }
});
var l7x = {
    id: vLt,
    label: D(3972, null),
    tooltip: D(3973, null),
    class: void 0,
    enabled: !0,
    run: function () {}
  },
  c7x = {
    id: gLt,
    label: D(3974, null),
    tooltip: D(3975, null),
    class: void 0,
    enabled: !0,
    run: function () {}
  };
ba(), Hm(), wu(), l3n(), ple(), j4(), zx(), Bg(), _L(), oAt(), yNi(), Yqe(), E(), gu(), na(), Bg(), l3n(), zx(), oAt(), yNi(), yNl();
var Ber = "cursor.titlebar.upgradeToPro",
  Uio = "cursor.titlebar.chatMaximizedMoreActions",
  jio = "cursor.titlebar.installUpdate";
function kiy(t) {
  return t.chatEditorGroupEnabled ? !1 : t.isAgent && t.noTitlebarLayoutActive && t.isChatMaximized;
}
function hhu(t, e = {}) {
  if (!kiy(t)) return !1;
  const n = e.hideWhenUnifiedVisibleAlways || e.hideWhenUnifiedVisibleOnRight && t.unifiedSidebarPosition !== "left";
  return t.unifiedSidebarPosition === "left" ? !(t.primarySidebarVisible || n && t.unifiedSidebarVisible) : !(n && t.unifiedSidebarVisible);
}
function u7x(t) {
  return kiy(t) && (t.unifiedSidebarPosition === "left" || !t.unifiedSidebarVisible);
}
function wiy(t) {
  return t.isAgent;
}
function d7x(t) {
  return !(!t.isAgent || t.unifiedSidebarPosition !== "right");
}
function h7x(t) {
  return t.isAgent && t.unifiedSidebarPosition === "right" ? !t.auxBarVisible && !t.unifiedSidebarVisible : !1;
}
function p7x(t) {
  return t.shouldPromptUpgrade ? !1 : t.openAgentsTitlebarButtonEnabled && t.isAgent && !t.isGlassWindow;
}
function m7x(t) {
  return t.ideUpdateAvailable && !t.isGlassWindow;
}
function Ciy(t) {
  if (!t.isAgent || t.unifiedSidebarPosition !== "left") return !1;
  const e = t.isAuxiliary;
  return !t.isOnboardingActive || e;
}
function Tiy(t) {
  if (!t.isAgent || t.unifiedSidebarPosition !== "right") return !1;
  const e = t.isAuxiliary;
  return !t.isOnboardingActive || e;
}
function f7x(t) {
  return Ciy(t) && !t.unifiedSidebarVisible && !t.auxBarVisible;
}
function Eiy(t) {
  return t.navigationControlsEnabled && t.isAgent && !t.commandCenterVisible;
}
var g7x = [{
    id: Ber,
    toolbar: "right",
    order: 0,
    isVisible: t => t.shouldPromptUpgrade
  }, {
    id: Q2e,
    toolbar: "right",
    order: 100,
    isVisible: t => h7x(t) || hhu(t, {
      hideWhenUnifiedVisibleOnRight: !0
    })
  }, {
    id: Jne,
    toolbar: "right",
    order: 110,
    isVisible: t => hhu(t, {
      hideWhenUnifiedVisibleAlways: !0
    })
  }, {
    id: ime,
    toolbar: "right",
    order: 226,
    isVisible: t => p7x(t)
  }, {
    id: Uio,
    toolbar: "right",
    order: 120,
    isVisible: t => hhu(t, {
      hideWhenUnifiedVisibleOnRight: !0
    })
  }, {
    id: sAt.ID,
    toolbar: "right",
    order: 225,
    isVisible: () => !0
  }, {
    id: OX.ID,
    toolbar: "right",
    order: t => t.unifiedSidebarPosition === "left" ? 210 : 200,
    isVisible: t => wiy(t) && !Tiy(t)
  }, {
    id: "workbench.action.togglePanel",
    toolbar: "right",
    order: t => t.unifiedSidebarPosition === "left" ? 200 : 210,
    isVisible: t => wiy(t)
  }, {
    id: V9e,
    toolbar: "right",
    order: 220,
    isVisible: t => d7x(t)
  }, {
    id: vLt,
    toolbar: "right",
    order: 900,
    isVisible: t => t.activityActionsEnabled && t.accountsActionVisible
  }, {
    id: gLt,
    toolbar: "right",
    order: 910,
    isVisible: t => t.activityActionsEnabled
  }],
  v7x = [{
    id: V9e,
    toolbar: "left",
    order: 100,
    isVisible: t => Ciy(t)
  }, {
    id: OX.ID,
    toolbar: "left",
    order: 110,
    isVisible: t => Tiy(t)
  }, {
    id: Q2e,
    toolbar: "left",
    order: 120,
    isVisible: t => f7x(t)
  }, {
    id: jio,
    toolbar: "left",
    order: 130,
    isVisible: t => m7x(t)
  }, {
    id: P3t.ID,
    toolbar: "left",
    order: 200,
    isVisible: t => Eiy(t)
  }, {
    id: R3t.ID,
    toolbar: "left",
    order: 210,
    isVisible: t => Eiy(t)
  }],
  _7x = new Set([Q2e, Jne, Uio]);
function Uer(t, e) {
  return typeof t.order == "function" ? t.order(e) : t.order;
}
function Iiy(t, e) {
  return t.separatorBefore === void 0 ? !1 : typeof t.separatorBefore == "function" ? t.separatorBefore(e) : t.separatorBefore;
}
function b7x(t) {
  const e = t.unifiedSidebarPosition === "left",
    n = t.primarySidebarVisible ? e ? nKe : tKe : e ? bNi : _Ni;
  return ni.asClassName(n);
}
function y7x(t, e) {
  return {
    ...t,
    class: e,
    run: (...n) => t.run(...n)
  };
}
function S7x(t, e, n) {
  const i = [];
  let r;
  const s = g7x.filter(d => d.isVisible(t)).sort((d, h) => Uer(d, t) - Uer(h, t)),
    o = new Set(s.map(d => d.id));
  let a = !1;
  const l = u7x(t);
  for (const d of s) {
    const h = Uer(d, t);
    if (d.id === Ber) {
      r = e(d.id, t);
      continue;
    }
    if (!a && l && t.isChatMaximized && !_7x.has(d.id) && h >= 200 && (i.push(new Qh()), a = !0), Iiy(d, t) && i.push(new Qh()), d.id === OX.ID || d.id === "workbench.action.togglePanel" || d.id === bQt.ID) {
      const f = n.primary.find(_ => _.id === d.id),
        g = d.id === OX.ID ? b7x(t) : void 0;
      if (f) if (d.id === OX.ID && g !== void 0) {
        const _ = y7x(f, g);
        i.push(_);
      } else i.push(f);
      continue;
    }
    const p = e(d.id, t);
    p && i.push(p);
  }
  const c = n.primary.filter(d => !o.has(d.id) && d.id !== TNi.ID && d.id !== ENi.ID && d.id !== OX.ID && d.id !== V9e && d.id !== bQt.ID),
    u = [];
  return r && u.push(r), u.push(...c, ...i), u;
}
function k7x(t, e) {
  const n = v7x.filter(r => r.isVisible(t)).sort((r, s) => Uer(r, t) - Uer(s, t)),
    i = [];
  for (const r of n) {
    Iiy(r, t) && i.push(new Qh());
    const s = e(r.id, t);
    s && i.push(s);
  }
  return i;
}
function phu(t, e, n = "") {
  return JSON.stringify([n, xiy(t), xiy(e)]);
}
function xiy(t) {
  return t.map(mhu);
}
function mhu(t) {
  return [t.id, t.label, t.tooltip, t.class, t.enabled, t.checked, t.hideActions?.isHidden, t.actions?.map(mhu), t.alt ? mhu(t.alt) : void 0];
}
function Aiy(t, e, n, i) {
  t.isDisposed || (e.value = H1(n, void 0, i));
}
var w7x = class extends Hj {
    constructor(t, e, n) {
      super(null, t, e), this.instantiationService = n;
    }
    render(t) {
      for (super.render(t); t.firstChild;) t.removeChild(t.firstChild);
      this.disposable = mC(() => XBx(), t, this.instantiationService);
    }
    dispose() {
      this.disposable?.dispose(), super.dispose();
    }
  },
  C7x = class extends Hj {
    constructor(t, e, n) {
      super(null, t, e), this.instantiationService = n;
    }
    render(t) {
      for (super.render(t); t.firstChild;) t.removeChild(t.firstChild);
      this.disposable = mC(() => r7x(), t, this.instantiationService);
    }
    dispose() {
      this.disposable?.dispose(), super.dispose();
    }
  },
  T7x = class extends Hj {
    constructor(t, e, n) {
      super(null, t, e), this.instantiationService = n;
    }
    render(t) {
      for (super.render(t); t.firstChild;) t.removeChild(t.firstChild);
      this.disposable = mC(() => a7x(), t, this.instantiationService);
    }
    dispose() {
      this.disposable?.dispose(), super.dispose();
    }
  },
  Riy = class extends Gve {
    render(t) {
      super.render(t), t.setAttribute("data-command-id", this._action.id), this.element && this.element.setAttribute("data-command-id", this._action.id);
    }
  },
  fhu = class extends vwb {
    constructor(t, e, n, i) {
      super("workbench.titleService", n, e), this.instantiationService = t, this.workbenchCommandRegistry = i, this.properties = void 0, this.variables = new Map(), this.mainPart = this._register(this.createMainTitlebarPart()), this.onMenubarVisibilityChange = this.mainPart.onMenubarVisibilityChange, this._register(this.registerPart(this.mainPart)), this.registerActions(), this.registerAPICommands();
    }
    createMainTitlebarPart() {
      return this.instantiationService.createInstance(ghu);
    }
    registerActions() {
      const t = this;
      this._register(this.workbenchCommandRegistry.registerAction2(class extends ln {
        constructor() {
          super({
            id: "workbench.action.focusTitleBar",
            title: xt(3992, "Focus Title Bar"),
            category: Zi.View,
            f1: !0,
            precondition: bCl
          });
        }
        run() {
          t.getPartByDocument(bE())?.focus();
        }
      }));
    }
    registerAPICommands() {
      this._register(this.workbenchCommandRegistry.registerCommand({
        id: "registerWindowTitleVariable",
        handler: (t, e, n) => {
          this.registerVariables([{
            name: e,
            contextKey: n
          }]);
        },
        metadata: {
          description: "Registers a new title variable",
          args: [{
            name: "name",
            schema: {
              type: "string"
            },
            description: "The name of the variable to register"
          }, {
            name: "contextKey",
            schema: {
              type: "string"
            },
            description: "The context key to use for the value of the variable"
          }]
        }
      }));
    }
    createAuxiliaryTitlebarPart(t, e) {
      const n = wi(".part.titlebar", {
        role: "none"
      });
      n.style.position = "relative", t.insertBefore(n, t.firstChild);
      const i = new Pt(),
        r = this.doCreateAuxiliaryTitlebarPart(n, e);
      return i.add(this.registerPart(r)), i.add(sn.runAndSubscribe(r.onDidChange, () => n.style.height = `${r.height}px`)), r.create(n), this.properties && r.updateProperties(this.properties), this.variables.size && r.registerVariables(Array.from(this.variables.values())), sn.once(r.onWillDispose)(() => i.dispose()), r;
    }
    doCreateAuxiliaryTitlebarPart(t, e) {
      return this.instantiationService.createInstance($er, t, e, this.mainPart);
    }
    updateProperties(t) {
      this.properties = t;
      for (const e of this.parts) e.updateProperties(t);
    }
    registerVariables(t) {
      const e = [];
      for (const n of t) this.variables.has(n.name) || (this.variables.set(n.name, n), e.push(n));
      for (const n of this.parts) n.registerVariables(e);
    }
    resetAgentWindowTitle() {
      for (const t of this.parts) t.resetAgentWindowTitle();
    }
  };
fhu = Ae([F(0, _n), F(1, yi), F(2, Ul), F(3, yV)], fhu);