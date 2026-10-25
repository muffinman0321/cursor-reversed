function yJk() {
  const e = xr(),
    {
      showHover: t,
      hideHover: n
    } = SB(100),
    i = Ug();
  i.set(_3a, yr(() => mBn(e.updateService.state)));
  const r = $a(i, v3a),
    s = f => i.set(v3a, f),
    o = $a(i, _3a),
    a = f => i.set(_3a, f),
    c = e.updateService.onStateChange(f => {
      a(mBn(f));
    });
  Rn(() => {
    c.dispose();
  });
  const l = He(() => o() !== void 0),
    u = _Et("ide_update_ux_exp", "variant", () => l()),
    h = He(() => l() && u() === "non_sidebar");
  sn(() => {
    if (!r()) return;
    const f = e.lifecycleService.onShutdownVeto(() => s(!1)),
      v = e.lifecycleService.onBeforeShutdownError(() => s(!1));
    Rn(() => {
      f.dispose(), v.dispose();
    });
  });
  let p = !1;
  Rn(() => {
    p = !0;
    const f = i.get(sti);
    f !== void 0 && (clearTimeout(f), i.set(sti, void 0));
  });
  const g = f => {
    f.stopPropagation(), f.preventDefault(), !r() && (i.set(bJk, {
      armRestartTimer: () => setTimeout(() => {
        p || (i.set(sti, void 0), e.commandService.executeCommand(MRa, "titlebar").then(v => {
          v === "restartSkipped" && !p && s(!1);
        }).catch(() => {
          p || s(!1);
        }));
      }, _Jk)
    }), n());
  };
  return _e(Dt, {
    get when() {
      return h();
    },
    get children() {
      var f = mJk(),
        v = f.firstChild;
      return f.addEventListener("click", g), f.addEventListener("mouseleave", () => n()), f.addEventListener("mouseenter", b => {
        t({
          target: b.currentTarget,
          content: r() ? vJk : fJk(o()),
          appearance: {
            compact: !0,
            showPointer: !0
          },
          position: {
            hoverPosition: Al.BELOW
          }
        });
      }), Fe(f, _e(Dt, {
        get when() {
          return r();
        },
        get children() {
          return pJk();
        }
      }), v), Fe(v, () => r() ? DHm : MHm), Dn(b => {
        var y = r() ? "true" : "false",
          w = r() ? DHm : MHm,
          E = r() ? "true" : "false";
        return y !== b.e && Bs(f, "data-installing", b.e = y), w !== b.t && Bs(f, "aria-label", b.t = w), E !== b.a && Bs(f, "aria-busy", b.a = E), b;
      }, {
        e: void 0,
        t: void 0,
        a: void 0
      }), f;
    }
  });
}
I(), Ve(), ti(), Rb(), ho(), kB(), ZYt();
var SJk = Et("<div class=upgrade-pro-button aria-label=Upgrade><span class=upgrade-pro-button-text>Upgrade"),
  kJk = "Upgrade for extended limits and full model access";
function wJk() {
  const {
      showHover: e,
      hideHover: t
    } = SB(100),
    [n, i] = $t(!1),
    r = xr(),
    s = He(() => _oa(r.usageDataService.planInfo()?.isMerged, r.usageDataService.nextUpgrade())),
    o = async a => {
      if (a.stopPropagation(), a.preventDefault(), !n()) {
        r.analyticsService.trackEvent("titlebar.upgrade_pro_clicked", {}), i(!0);
        try {
          await boa(s(), {
            usageDataService: r.usageDataService,
            unifiedSkuBillingService: r.unifiedSkuBillingService,
            startStripePro: () => oEt("pro", {
              cursorAuthenticationService: r.cursorAuthenticationService,
              uiOverlayService: r.uiOverlayService
            }, c => r.cursorAuthenticationService.pay(c, !1))
          });
        } finally {
          i(!1);
        }
      }
    };
  return (() => {
    var a = SJk();
    return a.addEventListener("click", o), a.addEventListener("mouseleave", () => t()), a.addEventListener("mouseenter", c => {
      e({
        target: c.currentTarget,
        content: kJk,
        appearance: {
          compact: !0,
          showPointer: !0
        },
        position: {
          hoverPosition: Al.BELOW
        }
      });
    }), a;
  })();
}
ea(), Gc(), $i(), $Z(), M8(), wo(), Ks(), Ul(), ep(), x4(), BA(), I(), Jt(), OE(), Ff(), NE(), zo(), Si(), Ct(), we(), ut(), mm(), ID(), ni(), yu(), nt(), ao(), tc(), Gc();
var b3a = class {
  constructor(e, t, n, i, r) {
    this._disposables = new We(), this._onDidChangeVisibility = this._disposables.add(new be()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this.element = document.createElement("div"), this.element.classList.add("command-center");
    const s = n.createInstance(UV, this.element, Le.CommandCenter, {
      contextMenu: Le.TitleBarContext,
      hiddenItemStrategy: -1,
      toolbarOptions: {
        primaryGroup: () => !0
      },
      getKeyBinding: o => {
        if (o.id !== "cursor.toggleAgentWindowIDEUnification") return r.lookupKeybinding(o.id);
      },
      telemetrySource: "commandCenter",
      actionViewItemProvider: (o, a) => o instanceof d2 && o.item.submenu === Le.CommandCenterCenter ? n.createInstance(oti, o, e, {
        ...a,
        hoverDelegate: t
      }) : ED(n, o, {
        ...a,
        hoverDelegate: t
      })
    });
    this._disposables.add(It.filter(i.onShow, () => e$c(this.element), this._disposables)(this._setVisibility.bind(this, !1))), this._disposables.add(i.onHide(this._setVisibility.bind(this, !0))), this._disposables.add(s);
  }
  _setVisibility(e) {
    this.element.classList.toggle("hide", !e), this._onDidChangeVisibility.fire();
  }
  dispose() {
    this._disposables.dispose();
  }
};
b3a = re([C(2, wt), C(3, Vs), C(4, Yr)], b3a);
var oti = class extends YP {
  constructor(e, t, n, i, r, s, o) {
    super(void 0, e.actions.find(a => a.id === "workbench.action.quickOpenWithModes") ?? e.actions[0], n), this._submenu = e, this._windowTitle = t, this._hoverService = i, this._keybindingService = r, this._instaService = s, this._editorGroupService = o, this._hoverDelegate = n.hoverDelegate ?? dh("mouse");
  }
  render(e) {
    super.render(e), e.classList.add("command-center-center"), e.classList.toggle("multiple", this._submenu.actions.length > 1);
    const t = this._store.add(this._hoverService.setupManagedHover(this._hoverDelegate, e, this.getTooltip()));
    this._store.add(this._windowTitle.onDidChange(() => {
      t.update(this.getTooltip());
    }));
    const n = [];
    for (const i of this._submenu.actions) i instanceof oN ? n.push(i.actions) : n.push([i]);
    for (let i = 0; i < n.length; i++) {
      const r = n[i],
        s = this._instaService.createInstance(MI, e, {
          hiddenItemStrategy: -1,
          telemetrySource: "commandCenterCenter",
          actionViewItemProvider: (o, a) => {
            if (a = {
              ...a,
              hoverDelegate: this._hoverDelegate
            }, o.id !== oti._quickOpenCommandId) return ED(this._instaService, o, a);
            const c = this;
            return this._instaService.createInstance(class extends YP {
              constructor() {
                super(void 0, o, a);
              }
              render(u) {
                super.render(u), u.classList.toggle("command-center-quick-pick"), u.role = "button";
                const h = this.action,
                  p = document.createElement("span");
                p.ariaHidden = "true", p.className = h.class ?? "", p.classList.add("search-icon");
                const g = this._getLabel(),
                  f = document.createElement("span");
                f.classList.add("search-label"), f.innerText = g, Cp(u, p, f);
                const v = this._store.add(c._hoverService.setupManagedHover(c._hoverDelegate, u, this.getTooltip()));
                this._store.add(c._windowTitle.onDidChange(() => {
                  v.update(this.getTooltip()), f.innerText = this._getLabel();
                })), this._store.add(c._editorGroupService.onDidChangeEditorPartOptions(({
                  newPartOptions: b,
                  oldPartOptions: y
                }) => {
                  b.showTabs !== y.showTabs && (v.update(this.getTooltip()), f.innerText = this._getLabel());
                }));
              }
              getTooltip() {
                return c.getTooltip();
              }
              _getLabel() {
                const {
                  prefix: u,
                  suffix: h
                } = c._windowTitle.getTitleDecorations();
                let p = c._windowTitle.workspaceName;
                return c._windowTitle.isCustomTitleFormat() ? p = c._windowTitle.getWindowTitle() : c._editorGroupService.partOptions.showTabs === "none" && (p = c._windowTitle.fileName ?? p), p || (p = k(3940, null)), u && (p = k(3941, null, u, p)), h && (p = k(3942, null, p, h)), p.replaceAll(/\r\n|\r|\n/g, "\u23CE");
              }
            });
          }
        });
      if (s.setActions(r), this._store.add(s), i < n.length - 1) {
        const o = D5(Oe.circleSmallFilled);
        o.style.padding = "0 12px", o.style.height = "100%", o.style.opacity = "0.5", e.appendChild(o);
      }
    }
  }
  getTooltip() {
    const e = this._keybindingService.lookupKeybinding(this.action.id)?.getLabel();
    return e ? k(3943, null, this._windowTitle.workspaceName, e, this._windowTitle.value) : k(3944, null, this._windowTitle.workspaceName, this._windowTitle.value);
  }
};
oti._quickOpenCommandId = "workbench.action.quickOpenWithModes", oti = re([C(3, _a), C(4, Yr), C(5, wt), C(6, ys)], oti), Fn.appendMenuItem(Le.CommandCenter, {
  submenu: Le.CommandCenterCenter,
  title: k(3945, null),
  icon: Oe.shield,
  order: 101
}), I(), qn(), ut(), ni(), Sn(), dn(), Vn(), Id();
var DMr,
  nge,
  y3a = class extends vt {
    constructor(e, t, n, i, r, s) {
      s = he.and(r ? _T.toNegated() : he.true(), s), super({
        id: `toggle.${e}`,
        title: t,
        metadata: n ? {
          description: n
        } : void 0,
        toggled: he.equals(`config.${e}`, !0),
        menu: [{
          id: Le.TitleBarContext,
          when: s,
          order: i,
          group: "2_config"
        }, {
          id: Le.TitleBarTitleContext,
          when: s,
          order: i,
          group: "2_config"
        }]
      }), this.section = e;
    }
    run(e, ...t) {
      const n = e.get(qt),
        i = n.getValue(this.section);
      n.updateValue(this.section, !i);
    }
  };
Ye(class extends y3a {
  constructor() {
    super("workbench.navigationControl.enabled", k(3964, null), k(3965, null), 2, !1, he.has("config.window.commandCenter"));
  }
}), Ye(class extends y3a {
  constructor() {
    super("workbench.layoutControl.enabled", k(3966, null), k(3967, null), 4, !0);
  }
}), Ye((DMr = class extends y3a {
  constructor() {
    super(DMr.SETTING, k(3968, null), k(3969, null), 5, !0);
  }
}, DMr.SETTING = "workbench.agentsWindowButton.enabled", DMr)), Ye((nge = class extends vt {
  constructor() {
    const e = he.and(he.equals("config.workbench.editor.showTabs", "none").negate(), he.equals(`config.${nge.settingsID}`, "default"))?.negate();
    super({
      id: `toggle.${nge.settingsID}`,
      title: k(3970, null),
      toggled: he.equals(`config.${nge.settingsID}`, "hidden").negate(),
      menu: [{
        id: Le.TitleBarContext,
        order: 3,
        when: e,
        group: "2_config"
      }, {
        id: Le.TitleBarTitleContext,
        order: 3,
        when: e,
        group: "2_config"
      }]
    });
  }
  run(e, ...t) {
    const n = e.get(qt),
      i = e.get(_n),
      r = n.getValue(nge.settingsID);
    if (r === "hidden") {
      if (n.getValue("workbench.editor.showTabs") !== "none") n.updateValue(nge.settingsID, "titleBar");else {
        const o = i.get(nge.settingsID, 0);
        n.updateValue(nge.settingsID, o ?? "default");
      }
      i.remove(nge.settingsID, 0);
    } else n.updateValue(nge.settingsID, "hidden"), i.store(nge.settingsID, r, 0, 0);
  }
}, nge.settingsID = "workbench.editor.editorActionsLocation", nge)), ff && rb && Ye(class extends vt {
  constructor() {
    super({
      id: "toggle.window.titleBarStyle",
      title: k(3971, null),
      menu: [{
        id: Le.TitleBarContext,
        order: 0,
        when: he.equals(VYt.key, "custom"),
        group: "4_restore_native_title"
      }, {
        id: Le.TitleBarTitleContext,
        order: 0,
        when: he.equals(VYt.key, "custom"),
        group: "4_restore_native_title"
      }]
    });
  }
  run(t) {
    t.get(qt).updateValue("window.titleBarStyle", "native");
  }
});
var CJk = {
    id: dGe,
    label: k(3972, null),
    tooltip: k(3973, null),
    class: void 0,
    enabled: !0,
    run: function () {}
  },
  TJk = {
    id: uGe,
    label: k(3974, null),
    tooltip: k(3975, null),
    class: void 0,
    enabled: !0,
    run: function () {}
  };
xo(), qp(), sd(), uz(), DN(), m9(), Tg(), rNe(), I(), zo(), Ar(), Tg(), m9();
var ati = "cursor.titlebar.upgradeToPro",
  PMr = "cursor.titlebar.chatMaximizedMoreActions",
  LMr = "cursor.titlebar.installUpdate";
function PHm(e) {
  return e.chatEditorGroupEnabled ? !1 : e.isAgent && e.noTitlebarLayoutActive && e.isChatMaximized;
}
function S3a(e, t = {}) {
  if (!PHm(e)) return !1;
  const n = t.hideWhenUnifiedVisibleAlways || t.hideWhenUnifiedVisibleOnRight && e.unifiedSidebarPosition !== "left";
  return e.unifiedSidebarPosition === "left" ? !(e.primarySidebarVisible || n && e.unifiedSidebarVisible) : !(n && e.unifiedSidebarVisible);
}
function EJk(e) {
  return PHm(e) && (e.unifiedSidebarPosition === "left" || !e.unifiedSidebarVisible);
}
function LHm(e) {
  return e.isAgent;
}
function IJk(e) {
  return !(!e.isAgent || e.unifiedSidebarPosition !== "right");
}
function xJk(e) {
  return e.isAgent && e.unifiedSidebarPosition === "right" ? !e.auxBarVisible && !e.unifiedSidebarVisible : !1;
}
function AJk(e) {
  return e.shouldPromptUpgrade ? !1 : e.openAgentsTitlebarButtonEnabled && e.isAgent && !e.isGlassWindow;
}
function RJk(e) {
  return e.ideUpdateAvailable && !e.isGlassWindow;
}
function NHm(e) {
  if (!e.isAgent || e.unifiedSidebarPosition !== "left") return !1;
  const t = e.isAuxiliary;
  return !e.isOnboardingActive || t;
}
function OHm(e) {
  if (!e.isAgent || e.unifiedSidebarPosition !== "right") return !1;
  const t = e.isAuxiliary;
  return !e.isOnboardingActive || t;
}
function MJk(e) {
  return NHm(e) && !e.unifiedSidebarVisible && !e.auxBarVisible;
}
function FHm(e) {
  return e.navigationControlsEnabled && e.isAgent && !e.commandCenterVisible;
}
var DJk = [{
    id: ati,
    toolbar: "right",
    order: 0,
    isVisible: e => e.shouldPromptUpgrade
  }, {
    id: rbe,
    toolbar: "right",
    order: 100,
    isVisible: e => xJk(e) || S3a(e, {
      hideWhenUnifiedVisibleOnRight: !0
    })
  }, {
    id: xq,
    toolbar: "right",
    order: 110,
    isVisible: e => S3a(e, {
      hideWhenUnifiedVisibleAlways: !0
    })
  }, {
    id: hae,
    toolbar: "right",
    order: 226,
    isVisible: e => AJk(e)
  }, {
    id: PMr,
    toolbar: "right",
    order: 120,
    isVisible: e => S3a(e, {
      hideWhenUnifiedVisibleOnRight: !0
    })
  }, {
    id: jxt.ID,
    toolbar: "right",
    order: 225,
    isVisible: () => !0
  }, {
    id: fj.ID,
    toolbar: "right",
    order: e => e.unifiedSidebarPosition === "left" ? 210 : 200,
    isVisible: e => LHm(e) && !OHm(e)
  }, {
    id: "workbench.action.togglePanel",
    toolbar: "right",
    order: e => e.unifiedSidebarPosition === "left" ? 200 : 210,
    isVisible: e => LHm(e)
  }, {
    id: yOe,
    toolbar: "right",
    order: 220,
    isVisible: e => IJk(e)
  }, {
    id: dGe,
    toolbar: "right",
    order: 900,
    isVisible: e => e.activityActionsEnabled && e.accountsActionVisible
  }, {
    id: uGe,
    toolbar: "right",
    order: 910,
    isVisible: e => e.activityActionsEnabled
  }],
  PJk = [{
    id: yOe,
    toolbar: "left",
    order: 100,
    isVisible: e => NHm(e)
  }, {
    id: fj.ID,
    toolbar: "left",
    order: 110,
    isVisible: e => OHm(e)
  }, {
    id: rbe,
    toolbar: "left",
    order: 120,
    isVisible: e => MJk(e)
  }, {
    id: LMr,
    toolbar: "left",
    order: 130,
    isVisible: e => RJk(e)
  }, {
    id: Qot.ID,
    toolbar: "left",
    order: 200,
    isVisible: e => FHm(e)
  }, {
    id: Zot.ID,
    toolbar: "left",
    order: 210,
    isVisible: e => FHm(e)
  }],
  LJk = new Set([rbe, xq, PMr]);
function cti(e, t) {
  return typeof e.order == "function" ? e.order(t) : e.order;
}
function BHm(e, t) {
  return e.separatorBefore === void 0 ? !1 : typeof e.separatorBefore == "function" ? e.separatorBefore(t) : e.separatorBefore;
}
function NJk(e) {
  const t = e.unifiedSidebarPosition === "left",
    n = e.primarySidebarVisible ? t ? CWe : wWe : t ? Tyr : Cyr;
  return Ft.asClassName(n);
}
function OJk(e, t) {
  return {
    ...e,
    class: t,
    run: (...n) => e.run(...n)
  };
}
function FJk(e, t, n) {
  const i = [];
  let r;
  const s = DJk.filter(h => h.isVisible(e)).sort((h, p) => cti(h, e) - cti(p, e)),
    o = new Set(s.map(h => h.id));
  let a = !1;
  const c = EJk(e);
  for (const h of s) {
    const p = cti(h, e);
    if (h.id === ati) {
      r = t(h.id, e);
      continue;
    }
    if (!a && c && e.isChatMaximized && !LJk.has(h.id) && p >= 200 && (i.push(new Jc()), a = !0), BHm(h, e) && i.push(new Jc()), h.id === fj.ID || h.id === "workbench.action.togglePanel" || h.id === KJt.ID) {
      const f = n.primary.find(b => b.id === h.id),
        v = h.id === fj.ID ? NJk(e) : void 0;
      if (f) if (h.id === fj.ID && v !== void 0) {
        const b = OJk(f, v);
        i.push(b);
      } else i.push(f);
      continue;
    }
    const g = t(h.id, e);
    g && i.push(g);
  }
  const l = n.primary.filter(h => !o.has(h.id) && h.id !== xyr.ID && h.id !== Ayr.ID && h.id !== fj.ID && h.id !== yOe && h.id !== KJt.ID),
    u = [];
  return r && u.push(r), u.push(...l, ...i), u;
}
function BJk(e, t) {
  const n = PJk.filter(r => r.isVisible(e)).sort((r, s) => cti(r, e) - cti(s, e)),
    i = [];
  for (const r of n) {
    BHm(r, e) && i.push(new Jc());
    const s = t(r.id, e);
    s && i.push(s);
  }
  return i;
}
function k3a(e, t, n = "") {
  return JSON.stringify([n, UHm(e), UHm(t)]);
}
function UHm(e) {
  return e.map(w3a);
}
function w3a(e) {
  return [e.id, e.label, e.tooltip, e.class, e.enabled, e.checked, e.hideActions?.isHidden, e.actions?.map(w3a), e.alt ? w3a(e.alt) : void 0];
}
function $Hm(e, t, n, i) {
  e.isDisposed || (t.value = BF(n, void 0, i));
}
var UJk = class extends YP {
    constructor(e, t, n) {
      super(null, e, t), this.instantiationService = n;
    }
    render(e) {
      for (super.render(e); e.firstChild;) e.removeChild(e.firstChild);
      this.disposable = IS(() => hJk(), e, this.instantiationService);
    }
    dispose() {
      this.disposable?.dispose(), super.dispose();
    }
  },
  $Jk = class extends YP {
    constructor(e, t, n) {
      super(null, e, t), this.instantiationService = n;
    }
    render(e) {
      for (super.render(e); e.firstChild;) e.removeChild(e.firstChild);
      this.disposable = IS(() => yJk(), e, this.instantiationService);
    }
    dispose() {
      this.disposable?.dispose(), super.dispose();
    }
  },
  HJk = class extends YP {
    constructor(e, t, n) {
      super(null, e, t), this.instantiationService = n;
    }
    render(e) {
      for (super.render(e); e.firstChild;) e.removeChild(e.firstChild);
      this.disposable = IS(() => wJk(), e, this.instantiationService);
    }
    dispose() {
      this.disposable?.dispose(), super.dispose();
    }
  },
  HHm = class extends TM {
    render(e) {
      super.render(e), e.setAttribute("data-command-id", this._action.id), this.element && this.element.setAttribute("data-command-id", this._action.id);
    }
  },
  C3a = class extends jia {
    constructor(e, t, n, i) {
      super("workbench.titleService", n, t), this.instantiationService = e, this.workbenchCommandRegistry = i, this.properties = void 0, this.variables = new Map(), this.mainPart = this._register(this.createMainTitlebarPart()), this.onMenubarVisibilityChange = this.mainPart.onMenubarVisibilityChange, this._register(this.registerPart(this.mainPart)), this.registerActions(), this.registerAPICommands();
    }
    createMainTitlebarPart() {
      return this.instantiationService.createInstance(T3a);
    }
    registerActions() {
      const e = this;
      this._register(this.workbenchCommandRegistry.registerAction2(class extends vt {
        constructor() {
          super({
            id: "workbench.action.focusTitleBar",
            title: De(3992, "Focus Title Bar"),
            category: Kn.View,
            f1: !0,
            precondition: WBo
          });
        }
        run() {
          e.getPartByDocument(_C())?.focus();
        }
      }));
    }
    registerAPICommands() {
      this._register(this.workbenchCommandRegistry.registerCommand({
        id: "registerWindowTitleVariable",
        handler: (e, t, n) => {
          this.registerVariables([{
            name: t,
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
    createAuxiliaryTitlebarPart(e, t) {
      const n = ze(".part.titlebar", {
        role: "none"
      });
      n.style.position = "relative", e.insertBefore(n, e.firstChild);
      const i = new We(),
        r = this.doCreateAuxiliaryTitlebarPart(n, t);
      return i.add(this.registerPart(r)), i.add(It.runAndSubscribe(r.onDidChange, () => n.style.height = `${r.height}px`)), r.create(n), this.properties && r.updateProperties(this.properties), this.variables.size && r.registerVariables(Array.from(this.variables.values())), It.once(r.onWillDispose)(() => i.dispose()), r;
    }
    doCreateAuxiliaryTitlebarPart(e, t) {
      return this.instantiationService.createInstance(uti, e, t, this.mainPart);
    }
    updateProperties(e) {
      this.properties = e;
      for (const t of this.parts) t.updateProperties(e);
    }
    registerVariables(e) {
      const t = [];
      for (const n of e) this.variables.has(n.name) || (this.variables.set(n.name, n), t.push(n));
      for (const n of this.parts) n.registerVariables(t);
    }
    resetAgentWindowTitle() {
      for (const e of this.parts) e.resetAgentWindowTitle();
    }
  };
C3a = re([C(0, wt), C(1, _n), C(2, Gr), C(3, f4)], C3a);