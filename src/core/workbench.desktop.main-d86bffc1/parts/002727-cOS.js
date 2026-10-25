function cOS(e) {
  return (() => {
    var t = $qn();
    return Fe(t, _e(Y2S, {
      get ids() {
        return e.viewContainers.map(n => n.id);
      },
      get children() {
        return _e(Nm, {
          get each() {
            return e.viewContainers;
          },
          children: (n, i) => _e(oOS, {
            viewContainer: n,
            get extraInfo() {
              return e.viewContainersExtraInfo[i()];
            },
            get selectContainer() {
              return e.selectContainer;
            }
          })
        });
      }
    })), t;
  })();
}
var lOS = Et("<div>"),
  uOS = Et('<div class="cursor-bg-glass cursor-box-shadow-lg update-notification-container"><div class=update-notification-icon><div class=update-notification-icon-decoration><div class=update-notification-icon-decoration-ping></div><div class=update-notification-icon-decoration-line></div></div></div><div class=update-notification-content><p class=update-notification-eyebrow>Update to v</p><p class=update-notification-title></p><div class=update-notification-footer></div></div><div>'),
  dOS = Et("<div class=update-notification-outer-container>"),
  hOS = Et('<div class="cursor-bg-glass cursor-box-shadow-lg minor-version-notification-container"><div class=minor-version-notification-content><span></span><span class=minor-version-notification-text>New update available</span></div><div class=minor-version-notification-trailing-actions><div class=minor-version-notification-buttons>'),
  pOS = Et("<div><div><div class=changelog-notification><div><span>New in </span></div><span></span></div><div>"),
  mOS = {
    width: "340px",
    "background-color": "var(--vscode-editorWidget-background)",
    "backdrop-filter": "blur(40px)",
    "box-shadow": "0 4px 8px var(--vscode-inlineChat-shadow)",
    padding: "8px",
    "padding-top": "6px",
    "border-color": "var(--vscode-notifications-border)",
    "border-radius": "7px",
    "box-sizing": "border-box",
    "border-width": "1px",
    "border-style": "solid",
    display: "flex",
    "flex-direction": "column",
    opacity: "1",
    position: "relative",
    overflow: "hidden",
    isolation: "isolate"
  },
  gOS = {
    display: "flex",
    "align-items": "center",
    "justify-content": "space-between",
    width: "100%"
  },
  fOS = {
    cursor: "pointer",
    "border-radius": "3px",
    "font-size": "12px",
    padding: "2px",
    transition: "background-color 0.1s ease",
    opacity: "0.8"
  },
  bfm = Fi("remove-update-modal", Oe.x, "Icon for removing the update modal.");
function vOS() {
  const e = o0r();
  function t(c, l) {
    if (e) return e.sidebarData.activeComposite ? e.sidebarData.activeComposite.composite.getActionViewItem(c, l) : ED(e.instantiationService, c, l);
  }
  const n = ze(".title-actions"),
    i = e.instantiationService.createInstance(MI, n, {
      actionViewItemProvider: (c, l) => t(c, l),
      orientation: p1.HORIZONTAL,
      getKeyBinding: c => e.keybindingService.lookupKeybinding(c.id),
      anchorAlignmentProvider: () => i7.RIGHT,
      toggleMenuTitle: "Actions..."
    });
  Rn(() => {
    i.dispose();
  });
  const [r, s] = $t(0),
    [o, a] = $t(void 0);
  return sn(() => {
    const c = o();
    if (!c) return;
    const l = c.ownerDocument.body,
      u = l.classList.contains("no-titlebar-layout"),
      h = l.classList.contains("auxiliary-window"),
      p = e.sidebarData.activeViewContainerID === i3t;
    u && !h && p ? (c.style.setProperty("padding-top", "35px", "important"), c.style.boxSizing = "border-box") : (c.style.paddingTop = "", c.style.boxSizing = "");
  }), (() => {
    var c = lOS();
    return ou(l => {
      a(l);
    }, c), c.style.setProperty("position", "relative"), Fe(c, _e(aOS, {
      titleActionsContainer: n,
      toolBar: i,
      setSideBarMenuHeight: s
    }), null), Fe(c, _e(B2S, {
      get show() {
        return e.sidebarData.showComposite;
      },
      compositeCSSClass: "viewlet",
      toolbar: i,
      get sideBarMenuHeight() {
        return r();
      }
    }), null), Dn(l => {
      var u = `${e.sidebarData.dimensionOfEntireSidebar.width}px`,
        h = `${e.sidebarData.dimensionOfEntireSidebar.height}px`;
      return u !== l.e && ((l.e = u) != null ? c.style.setProperty("width", u) : c.style.removeProperty("width")), h !== l.t && ((l.t = h) != null ? c.style.setProperty("height", h) : c.style.removeProperty("height")), l;
    }, {
      e: void 0,
      t: void 0
    }), c;
  })();
}
var _OS = () => {
    const e = xr(),
      t = e.productService.version,
      n = Bk(e.updateNotificationService.version),
      i = () => {
        const w = n();
        if (w) {
          const x = w.split(".");
          return x.length >= 2 ? `${x[0]}.${x[1]}` : w;
        }
        const E = t.split(".");
        return E.length >= 2 ? `${E[0]}.${E[1]}` : t;
      },
      r = He(() => t in Bat ? Bat[t] : i() in Bat ? Bat[i()] : "Update to the latest version of Cursor"),
      s = He(() => r() !== "Update to the latest version of Cursor"),
      o = ufm("workbench.parts.statusbar", e.window, e.workbenchLayoutService),
      a = Bk(e.uiOverlayService.isTestingUpdateButton),
      [c, l] = $t(e.workbenchLayoutService.getSideBarPosition()),
      u = e.configurationService.onDidChangeConfiguration(w => {
        w.affectsConfiguration("workbench.sideBar.location") && l(e.workbenchLayoutService.getSideBarPosition());
      });
    Rn(() => {
      u.dispose();
    });
    const h = He(() => c() === 0 ? "left" : "right"),
      p = He(() => h() === "left"),
      g = Bk(e.updateNotificationService.showing),
      [f] = iZt(e.updateNotificationService.forceUpdate),
      [v, b] = iZt(e.updateNotificationService.lastUpdateHiddenVersion),
      y = w => {
        w.stopPropagation();
        const x = e.experimentService.getDynamicConfig("update_prompt_config", {
            disableExposureLog: !1
          }).snooze_duration_hours ?? 24,
          A = Math.max(1, Math.min(240, Number.isNaN(x) ? 24 : x));
        e.updateNotificationService.setSnooze(A), e.updateNotificationService.setShowing(!1), b(e.productService.version);
      };
    return _e(Dt, {
      get when() {
        return a() || g();
      },
      get children() {
        var w = dOS();
        return Fe(w, _e(Dt, {
          get when() {
            return s() || f();
          },
          get fallback() {
            return (() => {
              var E = hOS(),
                x = E.firstChild,
                A = x.firstChild,
                M = x.nextSibling,
                D = M.firstChild;
              return A.style.setProperty("font-size", "14px"), A.style.setProperty("opacity", "0.8"), Fe(D, _e(Od, {
                variant: "text",
                onClick: y,
                children: "Later"
              }), null), Fe(D, _e(Od, {
                onClick: () => {
                  e.commandService.executeCommand("cursor.doupdate", "notification"), e.updateNotificationService.setShowing(!1);
                },
                children: "Install Now"
              }), null), Dn(() => Ki(A, Ft.asClassName(Oe.gift))), E;
            })();
          },
          get children() {
            var E = uOS(),
              x = E.firstChild,
              A = x.nextSibling,
              M = A.firstChild,
              D = M.firstChild,
              L = M.nextSibling,
              O = L.nextSibling,
              F = A.nextSibling;
            return Fe(M, i, null), Fe(L, r), Fe(O, _e(Od, {
              variant: "text",
              get rightCodicon() {
                return Oe.linkExternal;
              },
              onClick: H => {
                (async () => {
                  let G = Ae.parse("https://changelog.cursor.com");
                  e.productService.version.includes("nightly") && (G = Ae.parse("https://changelog.cursor.com/?nightly=true")), H.stopPropagation(), H.preventDefault();
                  try {
                    await e.openerService.open(G, {
                      fromUserGesture: !0
                    });
                  } catch (j) {
                    console.error(j);
                  }
                })();
              },
              children: "Changelog"
            }), null), Fe(O, _e(Od, {
              isPulsing: !0,
              onClick: () => {
                e.commandService.executeCommand("cursor.doupdate", "notification"), e.updateNotificationService.setShowing(!1);
              },
              children: "Install Now"
            }), null), F.addEventListener("click", y), F.addEventListener("mouseout", H => {
              H.currentTarget.style.background = "transparent", H.currentTarget.style.color = "var(--cursor-icon-secondary)";
            }), F.addEventListener("mouseover", H => {
              H.currentTarget.style.background = "var(--cursor-bg-tertiary)", H.currentTarget.style.color = "var(--cursor-icon-primary)";
            }), F.style.setProperty("font-size", "12px"), Dn(() => Ki(F, "update-notification-xmark " + Ft.asClassName(bfm))), E;
          }
        })), Dn(E => {
          var x = !!p(),
            A = !p(),
            M = o() ? "30px" : "16px";
          return x !== E.e && w.classList.toggle("update-notification-outer-container-left", E.e = x), A !== E.t && w.classList.toggle("update-notification-outer-container-right", E.t = A), M !== E.a && ((E.a = M) != null ? w.style.setProperty("bottom", M) : w.style.removeProperty("bottom")), E;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), w;
      }
    });
  },
  bOS = () => {
    const e = xr(),
      t = e.productService.version,
      n = Bk(e.uiOverlayService.isTestingChangelogComponent),
      i = () => {
        const a = t.split(".");
        return a.length >= 2 ? `${a[0]}.${a[1]}` : t;
      },
      r = He(() => n() ? "Agent is here. New clean look. Sonnet 3.7. MCP and more." : t in Bat ? Bat[t] : i() in Bat ? Bat[i()] : ""),
      s = ufm("workbench.parts.statusbar", e.window, e.workbenchLayoutService),
      o = Bk(e.updateNotificationService.shouldShowReleaseNotes);
    return _e(Dt, {
      get when() {
        return n() || o() && r() !== "";
      },
      get children() {
        var a = pOS(),
          c = a.firstChild,
          l = c.firstChild,
          u = l.firstChild,
          h = u.firstChild,
          p = h.firstChild,
          g = u.nextSibling,
          f = l.nextSibling;
        return Oa(c, mOS), u.style.setProperty("display", "flex"), u.style.setProperty("align-items", "center"), u.style.setProperty("gap", "6px"), h.style.setProperty("white-space", "nowrap"), h.style.setProperty("overflow", "hidden"), h.style.setProperty("text-overflow", "ellipsis"), h.style.setProperty("font-size", "10px"), h.style.setProperty("font-weight", "500"), h.style.setProperty("opacity", "0.5"), h.style.setProperty("color", "var(--vscode-editor-foreground)"), Fe(h, i, null), g.addEventListener("click", v => {
          v.stopPropagation(), e.updateNotificationService.setShouldShowReleaseNotes(!1);
        }), g.addEventListener("mouseout", v => v.currentTarget.style.background = "transparent"), g.addEventListener("mouseover", v => v.currentTarget.style.background = "var(--vscode-toolbar-hoverBackground)"), Oa(g, fOS), f.style.setProperty("font-size", "11px"), f.style.setProperty("color", "var(--vscode-foreground)"), f.style.setProperty("line-height", "135%"), f.style.setProperty("margin-bottom", "6px"), f.style.setProperty("letter-spacing", "0.066px"), f.style.setProperty("user-select", "text"), Fe(f, r), Fe(c, _e(Od, {
          onClick: v => {
            (async () => {
              let y = Ae.parse("https://changelog.cursor.com");
              e.productService.version.includes("nightly") && (y = Ae.parse("https://changelog.cursor.com/?nightly=true")), v.stopPropagation(), v.preventDefault();
              try {
                await e.openerService.open(y, {
                  fromUserGesture: !0
                });
              } catch (w) {
                console.error(w);
              }
              e.updateNotificationService.setShouldShowReleaseNotes(!1);
            })();
          },
          children: "View changelog"
        }), null), Dn(v => {
          var b = s() ? "30px" : "8px",
            y = {
              ...gOS,
              "margin-bottom": "2px"
            },
            w = Ft.asClassName(bfm);
          return b !== v.e && ((v.e = b) != null ? a.style.setProperty("bottom", b) : a.style.removeProperty("bottom")), v.t = Oa(l, y, v.t), w !== v.a && Ki(g, v.a = w), v;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), a;
      }
    });
  };
function yfm(e, t) {
  return IS(() => [_e(_OS, {}), _e(bOS, {})], e, t);
}
function yOS(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M) {
  return IS(() => _e(N2S, {
    sidebarData: t,
    storageService: c,
    setSidebarData: n,
    instantiationService: i,
    compositeRegistry: a,
    viewDescriptorService: r,
    keybindingService: s,
    reactiveStorageService: l,
    openPaneComposite: E,
    hideActivePaneComposite: x,
    contextKeyService: o,
    commandService: u,
    openerService: h,
    workbenchEnvironmentService: p,
    workbenchLayoutService: g,
    configurationService: f,
    backgroundComposerService: v,
    contextMenuService: b,
    authenticationService: y,
    appLayoutService: w,
    composerDataService: A,
    menuService: M,
    get children() {
      return _e(vOS, {});
    }
  }), e, i, {
    restrictToServices: ["productService"]
  });
}
I(), ut(), ni(), dn(), ep(), Hr(), Uu(), Gx(), Id(), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.closeSidebar",
      title: De(3925, "Close Primary Side Bar"),
      category: Kn.View,
      f1: !0,
      precondition: he.and(xye, _T.toNegated())
    });
  }
  run(e) {
    e.get(Vc).setPartHidden(!0, "workbench.parts.sidebar");
  }
});
var SOS = class extends vt {
  constructor() {
    super({
      id: "workbench.action.focusSideBar",
      title: De(3926, "Focus into Primary Side Bar"),
      category: Kn.View,
      f1: !0,
      keybinding: {
        weight: 200,
        when: _T.toNegated(),
        primary: Me.CtrlCmd | ve.Digit0
      },
      precondition: _T.toNegated()
    });
  }
  async run(e) {
    const t = e.get(Vc),
      n = e.get(UC);
    t.isVisible("workbench.parts.sidebar") || t.setPartHidden(!1, "workbench.parts.sidebar"), n.getActivePaneComposite(0)?.focus();
  }
};
Ye(SOS);
var eRt = class extends QAt {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
    super("workbench.parts.sidebar", {
      hasTitle: !0,
      borderWidth: () => this.getColor(C2e) || this.getColor(hc) ? 1 : 0
    }, eRt.activeViewletSettingsKey, GZh.bindTo(l), BEe.bindTo(l), "sideBar", "viewlet", Srp, z6o, e, t, n, i, r, s, o, a, c, l, u, p, g, f, h), this.configurationService = h, this._solidConstantsRenderDisposable = this._register(new on()), this.minimumWidth = 214, this.maximumWidth = Number.POSITIVE_INFINITY, this.minimumHeight = 0, this.maximumHeight = Number.POSITIVE_INFINITY, this.priority = S6e.Low, this.activityBarPart = this._register(this.instantiationService.createInstance(zne, this)), this.rememberActivityBarVisiblePosition(), this._register(h.onDidChangeConfiguration(b => {
      b.affectsConfiguration("workbench.activityBar.location") && this.onDidChangeActivityBarLocation();
    }));
    const v = this.layoutService.onDidLayoutMainContainer(() => {
      this._solidConstantsRenderDisposable.value = yfm(this.layoutService.activeContainer, this.instantiationService), v.dispose();
    });
  }
  get snap() {
    return !0;
  }
  get preferredWidth() {
    const e = this.getActivePaneComposite();
    if (!e) return;
    const t = e.getOptimalWidth();
    if (typeof t == "number") return Math.max(t, 300);
  }
  onDidChangeActivityBarLocation() {
    this.activityBarPart.hide(), this.updateCompositeBar();
    const e = this.getActiveComposite()?.getId();
    e && this.onTitleAreaUpdate(e), this.shouldShowActivityBar() && this.activityBarPart.show(), this.rememberActivityBarVisiblePosition();
  }
  updateStyles() {
    super.updateStyles();
    const e = al(this.getContainer());
    e.style.backgroundColor = this.getColor(cj) || "", e.style.color = this.getColor(FXt) || "";
    const t = this.getColor(C2e) || this.getColor(hc),
      n = this.layoutService.getSideBarPosition() === 0;
    e.style.borderRightWidth = t && n ? "1px" : "", e.style.borderRightStyle = t && n ? "solid" : "", e.style.borderRightColor = n && t || "", e.style.borderLeftWidth = t && !n ? "1px" : "", e.style.borderLeftStyle = t && !n ? "solid" : "", e.style.borderLeftColor = n ? "" : t || "", e.style.outlineColor = this.getColor(IEt) ?? "";
  }
  layout(e, t, n, i) {
    this.layoutService.isVisible("workbench.parts.sidebar") && super.layout(e, t, n, i);
  }
  getTitleAreaDropDownAnchorAlignment() {
    return this.layoutService.getSideBarPosition() === 0 ? i7.LEFT : i7.RIGHT;
  }
  createCompositeBar() {
    return this.instantiationService.createInstance(s0r, this.getCompositeBarOptions(), this.partId, this, !1);
  }
  getCompositeBarOptions() {
    return {
      partContainerClass: "sidebar",
      pinnedViewContainersKey: zne.pinnedViewContainersKey,
      placeholderViewContainersKey: zne.placeholderViewContainersKey,
      viewContainersWorkspaceStateKey: zne.viewContainersWorkspaceStateKey,
      icon: !0,
      orientation: p1.HORIZONTAL,
      recomputeSizes: !0,
      activityHoverOptions: {
        position: () => this.getCompositeBarPosition() === HH.BOTTOM ? Al.ABOVE : Al.BELOW
      },
      fillExtraContextMenuActions: e => {
        if (this.getCompositeBarPosition() === HH.TITLE) {
          const t = this.getViewsSubmenuAction();
          t && (e.push(new Jc()), e.push(t));
        }
      },
      compositeSize: 0,
      iconSize: 16,
      overflowActionSize: 30,
      colors: e => ({
        activeBackgroundColor: e.getColor(cj),
        inactiveBackgroundColor: e.getColor(cj),
        activeBorderBottomColor: e.getColor($6o),
        activeForegroundColor: e.getColor(jrt),
        inactiveForegroundColor: e.getColor(H6o),
        badgeBackground: e.getColor(aHe),
        badgeForeground: e.getColor(cHe),
        dragAndDropBorder: e.getColor(W6o)
      }),
      compact: !0
    };
  }
  shouldShowCompositeBar() {
    const e = this.configurationService.getValue("workbench.activityBar.location");
    return e === "top" || e === "bottom";
  }
  shouldShowActivityBar() {
    return this.shouldShowCompositeBar() ? !1 : this.configurationService.getValue("workbench.activityBar.location") !== "hidden";
  }
  getCompositeBarPosition() {
    switch (this.configurationService.getValue("workbench.activityBar.location")) {
      case "top":
        return HH.TOP;
      case "bottom":
        return HH.BOTTOM;
      case "hidden":
      case "default":
      default:
        return HH.TITLE;
    }
  }
  rememberActivityBarVisiblePosition() {
    const e = this.configurationService.getValue("workbench.activityBar.location");
    e !== "hidden" && this.storageService.store("workbench.activityBar.location", e, 0, 0);
  }
  getRememberedActivityBarVisiblePosition() {
    switch (this.storageService.get("workbench.activityBar.location", 0)) {
      case "top":
        return "top";
      case "bottom":
        return "bottom";
      default:
        return "default";
    }
  }
  getPinnedPaneCompositeIds() {
    return this.shouldShowCompositeBar() ? super.getPinnedPaneCompositeIds() : this.activityBarPart.getPinnedPaneCompositeIds();
  }
  getVisiblePaneCompositeIds() {
    return this.shouldShowCompositeBar() ? super.getVisiblePaneCompositeIds() : this.activityBarPart.getVisiblePaneCompositeIds();
  }
  getPaneCompositeIds() {
    return this.shouldShowCompositeBar() ? super.getPaneCompositeIds() : this.activityBarPart.getPaneCompositeIds();
  }
  async focusActivityBar() {
    this.configurationService.getValue("workbench.activityBar.location") === "hidden" && (await this.configurationService.updateValue("workbench.activityBar.location", this.getRememberedActivityBarVisiblePosition()), this.onDidChangeActivityBarLocation()), this.shouldShowCompositeBar() ? this.focusCompositeBar() : (this.layoutService.isVisible("workbench.parts.activitybar") || this.layoutService.setPartHidden(!1, "workbench.parts.activitybar"), this.activityBarPart.show(!0));
  }
  toJSON() {
    return {
      type: "workbench.parts.sidebar"
    };
  }
};
eRt.activeViewletSettingsKey = "workbench.sidebar.activeviewletid", eRt = re([C(0, pi), C(1, _n), C(2, Jo), C(3, Vc), C(4, Yr), C(5, _a), C(6, wt), C(7, Gr), C(8, ah), C(9, Tn), C(10, Ua), C(11, qt), C(12, hu), C(13, Yo), C(14, zr)], eRt), Ye(class extends vt {
  constructor() {
    super({
      id: QMy,
      title: De(3935, "Toggle Activity Bar Visibility")
    });
  }
  run(e) {
    const t = e.get(Vc),
      n = e.get(qt),
      i = e.get(_n);
    try {
      if (!t.getContainer(rn, "workbench.parts.activitybar")) throw new Error();
    } catch {
      return n.updateValue("workbench.activityBar.location", void 0), e.get(Mc).confirm({
        message: "Please quit and reopen for the activity bar to be displayed vertically.",
        type: "info"
      }), Promise.resolve();
    }
    const r = i.get("workbench.activityBar.location", 0);
    let s;
    switch (r) {
      case "top":
        s = "top";
        break;
      case "bottom":
        s = "bottom";
        break;
      default:
        s = "default";
        break;
    }
    const o = n.getValue("workbench.activityBar.location") === "hidden" ? s : "hidden";
    return n.updateValue("workbench.activityBar.location", o);
  }
}), bd(), Gx(), ep(), we(), Sn(), xo(), I(), Jt(), ro(), xo(), Ct(), we(), wi(), Sn(), dn(), ka(), nt(), ao(), ni(), lo(), Na(), pr(), Vn(), oc(), us(), olr(), My(), bd(), BN(), uz(), DN(), rl(), wo(), jr(), mc(), ep();
var kOS = Math.abs(tQi),
  tRt = class extends nXt {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E) {
      super("workbench.parts.sidebar", e, t), this._storageService = t, this._layoutService = n, this._extensionService = i, this._instantiationService = r, this._viewDescriptorService = s, this._keybindingService = o, this._configurationService = a, this._contextKeyService = c, this._reactiveStorageService = l, this._workbenchEnvironmentService = u, this._workbenchLayoutService = h, this._commandService = p, this._openerService = g, this._backgroundComposerService = f, this._contextMenuService = v, this._authenticationService = b, this._appLayoutService = y, this._composerDataService = w, this._menuService = E, this.partId = "workbench.parts.sidebar", this._onDidVisibilityChange = this._register(new be()), this.onDidVisibilityChange = this._onDidVisibilityChange.event, this.onDidCompositeOpen = this._register(new be()), this.onDidCompositeClose = this._register(new be()), this._solidRenderDisposable = this._register(new on()), this._solidConstantsRenderDisposable = this._register(new on()), this.minimumWidth = 214, this.maximumWidth = Number.POSITIVE_INFINITY, this.minimumHeight = 77, this.maximumHeight = Number.POSITIVE_INFINITY, this._onDidChange = this._register(new be());
      const x = s.getDefaultViewContainer(0).id;
      this._defaultCompositeId = x;
      const A = this._storageService.get(tRt.ACTIVE_VIEWLET_SETTINGS_KEY, 1);
      [this.sidebarData, this.setSidebarData] = L2S(this._storageService, this.getViewContainers(), A || x, this.theme), this.registry = yn.as(OIe.Viewlets), n.registerPart(this), this.registerListeners();
      const M = this._workbenchLayoutService.onDidLayoutMainContainer(() => {
        this._solidConstantsRenderDisposable.value = yfm(this._layoutService.activeContainer, this._instantiationService), M.dispose();
      });
    }
    get dimension() {
      return this.sidebarData.dimensionOfEntireSidebar;
    }
    registerListeners() {
      this._register(this._viewDescriptorService.onDidChangeViewContainers(({
        added: e,
        removed: t
      }) => this.onDidChangeViewContainers(e, t)));
    }
    getViewContainers() {
      return this._viewDescriptorService.getViewContainersByLocation(0).filter(n => !(n && n.hideIfEmpty && !(n.id === i3t && bgt.isBcIdWindow) && this._viewDescriptorService.getViewContainerModel(n).activeViewDescriptors.length === 0));
    }
    onDidChangeViewContainers(e, t) {
      t.filter(({
        location: n
      }) => n === 0).forEach(({
        container: n
      }) => this.onDidDeregisterViewContainer(n)), this.onDidRegisterViewContainers(e.filter(({
        location: n
      }) => n === 0).map(({
        container: n
      }) => n));
    }
    onDidDeregisterViewContainer(e) {
      this.setSidebarData("viewContainers", new Bqn(this.getViewContainers()));
    }
    onDidRegisterViewContainers(e) {
      this.setSidebarData("viewContainers", new Bqn(this.getViewContainers())), setTimeout(() => {
        this.setSidebarData("viewContainers", new Bqn(this.getViewContainers())), setTimeout(() => {
          this.setSidebarData("viewContainers", new Bqn(this.getViewContainers()));
        }, 1e4);
      }, 1e3);
    }
    updateStyles() {
      super.updateStyles();
      const e = this.getContainer();
      if (!e) return;
      e.style.backgroundColor = this.getColor(cj) || "", e.style.color = this.getColor(FXt) || "";
      const t = this.getColor(C2e) || this.getColor(hc),
        n = this._layoutService.getSideBarPosition() === 0;
      e.style.borderRightWidth = t && n ? "1px" : "", e.style.borderRightStyle = t && n ? "solid" : "", e.style.borderRightColor = n && t || "", e.style.borderLeftWidth = t && !n ? "1px" : "", e.style.borderLeftStyle = t && !n ? "solid" : "", e.style.borderLeftColor = n ? "" : t || "", e.style.outlineColor = this.getColor(IEt) ?? "", this.setSidebarData("theme", this.theme);
    }
    create(e, t) {
      this.element = e, this._solidRenderDisposable.value = yOS(this.element, this.sidebarData, this.setSidebarData, this._instantiationService, this._viewDescriptorService, this._keybindingService, this._contextKeyService, this.registry, this._storageService, this._reactiveStorageService, this._commandService, this._openerService, this._workbenchEnvironmentService, this._workbenchLayoutService, this._configurationService, this._backgroundComposerService, this._contextMenuService, this._authenticationService, this._appLayoutService, this.openPaneComposite.bind(this), this.hideActivePaneComposite.bind(this), this._composerDataService, this._menuService), this.updateStyles();
    }
    getContainer() {
      return this.element;
    }
    toJSON() {
      return {
        type: "workbench.parts.sidebar"
      };
    }
    get preferredWidth() {
      const e = this.getActivePaneComposite();
      if (!e) return;
      const t = e.getOptimalWidth();
      if (typeof t == "number") return Math.max(t, 300);
    }
    layout(e, t, n, i) {
      if (!this._layoutService.isVisible("workbench.parts.sidebar")) return;
      const r = this.adjustHeightForNoTitlebarLayout(t);
      this.setSidebarData("dimensionOfEntireSidebar", new Pc(e, r));
    }
    get onDidPaneCompositeOpen() {
      return It.map(this.onDidCompositeOpen.event, e => e.composite);
    }
    get onDidPaneCompositeClose() {
      return this.onDidCompositeClose.event;
    }
    async openPaneComposite(e, t) {
      return this._layoutService.isVisible("workbench.parts.sidebar") || this._layoutService.setPartHidden(!1, "workbench.parts.sidebar"), this.setSidebarData("showComposite", !0), e && (this.setSidebarData("activeViewContainerID", e), e === this._defaultCompositeId ? this._storageService.remove(tRt.ACTIVE_VIEWLET_SETTINGS_KEY, 1) : this._storageService.store(tRt.ACTIVE_VIEWLET_SETTINGS_KEY, e, 1, 1)), t && this.sidebarData.activeComposite?.composite.focus(), this.sidebarData.activeComposite && this.onDidCompositeOpen.fire({
        composite: this.sidebarData.activeComposite.composite,
        focus: t ?? !1
      }), this.sidebarData.activeComposite?.composite;
    }
    getActivePaneComposite() {
      return this.sidebarData.activeComposite?.composite;
    }
    getPaneComposite(e) {
      return this.getPaneComposites().filter(t => t.id === e)[0];
    }
    getPaneComposites() {
      return this.registry.getPaneComposites().sort((e, t) => typeof e.order != "number" ? -1 : typeof t.order != "number" ? 1 : e.order - t.order);
    }
    getProgressIndicator(e) {
      const t = this.sidebarData.activeComposite;
      if (e === t?.composite.getId()) return t.progress;
    }
    getLastActivePaneCompositeId() {
      return this.sidebarData.activeViewContainerID;
    }
    adjustHeightForNoTitlebarLayout(e) {
      return this.shouldApplyNoTitlebarSidebarSpacing() ? Math.max(0, e - kOS) : e;
    }
    shouldApplyNoTitlebarSidebarSpacing() {
      const e = this.getWorkbenchBodyElement();
      return e.classList.contains("no-titlebar-layout") && !e.classList.contains("auxiliary-window");
    }
    getWorkbenchBodyElement() {
      return this.element?.ownerDocument?.body ?? rn.document.body;
    }
    get onDidChange() {
      return this._onDidChange.event;
    }
    hideActivePaneComposite() {
      this._layoutService.isVisible("workbench.parts.sidebar") && this._layoutService.setPartHidden(!0, "workbench.parts.sidebar"), this.sidebarData.activeComposite && this.onDidCompositeClose.fire(this.sidebarData.activeComposite.composite), this.setSidebarData("showComposite", !1), this.setSidebarData("activeComposite", void 0);
    }
    getPinnedPaneCompositeIds() {
      return this.getPaneComposites().map(e => e.id);
    }
    getVisiblePaneCompositeIds() {
      return this.getPaneComposites().map(e => e.id);
    }
    showActivity(e, t, n, i) {
      return en(() => {});
    }
    getPaneCompositeIds() {
      return this.getPaneComposites().map(e => e.id);
    }
  };
tRt.ACTIVE_VIEWLET_SETTINGS_KEY = "workbench.sidebar.activeviewletid", tRt = re([C(0, Gr), C(1, _n), C(2, Vc), C(3, Ua), C(4, wt), C(5, ah), C(6, Yr), C(7, qt), C(8, Tn), C(9, Co), C(10, nr), C(11, Vc), C(12, Wn), C(13, zs), C(14, vT), C(15, Jo), C(16, Xs), C(17, d9), C(18, Qs), C(19, hu)], tRt);
var Wpa = class extends Ee {
  constructor(e, t, n) {
    super(), this.paneCompositeParts = new Map();
    const i = t.getValue(u9e),
      r = new wy([Vc, n]),
      s = this._register(e.createChild(r)),
      o = s.createInstance(Ltn),
      a = s.createInstance(qne),
      c = i === "vertical" ? {
        case: "vertical",
        v: s.createInstance(eRt)
      } : {
        case: "horizontal",
        v: s.createInstance(tRt)
      };
    this.paneCompositeParts.set(1, o), this.paneCompositeParts.set(0, c.v), this.paneCompositeParts.set(2, a);
    const l = this._register(new We());
    this.onDidPaneCompositeOpen = It.any(...eko.map(u => It.map(this.paneCompositeParts.get(u).onDidPaneCompositeOpen, h => ({
      composite: h,
      viewContainerLocation: u
    }), l))), this.onDidPaneCompositeClose = It.any(...eko.map(u => It.map(this.paneCompositeParts.get(u).onDidPaneCompositeClose, h => ({
      composite: h,
      viewContainerLocation: u
    }), l)));
  }
  openPaneComposite(e, t, n) {
    return this.getPartByLocation(t).openPaneComposite(e, n);
  }
  getActivePaneComposite(e) {
    return this.getPartByLocation(e).getActivePaneComposite();
  }
  getPaneComposite(e, t) {
    return this.getPartByLocation(t).getPaneComposite(e);
  }
  getPaneComposites(e) {
    return this.getPartByLocation(e).getPaneComposites();
  }
  getPinnedPaneCompositeIds(e) {
    return this.getPartByLocation(e).getPinnedPaneCompositeIds();
  }
  getVisiblePaneCompositeIds(e) {
    return this.getPartByLocation(e).getVisiblePaneCompositeIds();
  }
  getPaneCompositeIds(e) {
    return this.getPartByLocation(e).getPaneCompositeIds();
  }
  getProgressIndicator(e, t) {
    return this.getPartByLocation(t).getProgressIndicator(e);
  }
  hideActivePaneComposite(e) {
    this.getPartByLocation(e).hideActivePaneComposite();
  }
  getLastActivePaneCompositeId(e) {
    return this.getPartByLocation(e).getLastActivePaneCompositeId();
  }
  getPartByLocation(e) {
    return al(this.paneCompositeParts.get(e));
  }
};
Wpa = re([C(0, wt), C(1, qt), C(2, Vc)], Wpa), un(UC, Wpa, 2), I(), ut(), Jt(), eF(), tg(), Mn(), nt(), Vn(), us(), Ar(), ep(), zo(), Ct(), I(), nt();
var Uat = vn("bannerService");
P5(), ni(), Uu(), ob(), Hr(), dn(), Qt(), hh(), Id();
var Gpa = class extends eat {
  constructor(e, t, n, i, r) {
    super("workbench.parts.banner", {
      hasTitle: !1
    }, e, n, t), this.contextKeyService = i, this.instantiationService = r, this.height = 26, this.minimumWidth = 0, this.maximumWidth = Number.POSITIVE_INFINITY, this._onDidChangeSize = this._register(new be()), this.visible = !1, this.focusedActionIndex = -1, this.markdownRenderer = this.instantiationService.createInstance(b2, {});
  }
  get minimumHeight() {
    return this.visible ? this.height : 0;
  }
  get maximumHeight() {
    return this.visible ? this.height : 0;
  }
  get onDidChange() {
    return this._onDidChangeSize.event;
  }
  createContentArea(e) {
    this.element = e, this.element.tabIndex = 0, this._register(Yt(this.element, On.FOCUS, () => {
      this.focusedActionIndex !== -1 && this.focusActionLink();
    }));
    const t = this._register(this.contextKeyService.createScoped(this.element));
    return PUn.bindTo(t).set(!0), this.element;
  }
  close(e) {
    this.setVisibility(!1), Hd(this.element), typeof e.onClose == "function" && e.onClose(), this.item = void 0;
  }
  focusActionLink() {
    const e = this.item?.actions?.length ?? 0;
    if (this.focusedActionIndex < e) {
      const t = this.messageActionsContainer?.children[this.focusedActionIndex];
      cu(t) && (this.actionBar?.setFocusable(!1), t.focus());
    } else this.actionBar?.focus(0);
  }
  getAriaLabel(e) {
    if (e.ariaLabel) return e.ariaLabel;
    if (typeof e.message == "string") return e.message;
  }
  getBannerMessage(e) {
    if (typeof e == "string") {
      const t = ze("span");
      return t.innerText = e, t;
    }
    return this.markdownRenderer.render(e).element;
  }
  setVisibility(e) {
    e !== this.visible && (this.visible = e, this.focusedActionIndex = -1, this.layoutService.setPartHidden(!e, "workbench.parts.banner"), this._onDidChangeSize.fire(void 0));
  }
  focus() {
    this.focusedActionIndex = -1, this.element.focus();
  }
  focusNextAction() {
    const e = this.item?.actions?.length ?? 0;
    this.focusedActionIndex = this.focusedActionIndex < e ? this.focusedActionIndex + 1 : 0, this.focusActionLink();
  }
  focusPreviousAction() {
    const e = this.item?.actions?.length ?? 0;
    this.focusedActionIndex = this.focusedActionIndex > 0 ? this.focusedActionIndex - 1 : e, this.focusActionLink();
  }
  hide(e) {
    this.item?.id === e && this.setVisibility(!1);
  }
  show(e) {
    if (e.id === this.item?.id) {
      this.setVisibility(!0);
      return;
    }
    Hd(this.element);
    const t = this.getAriaLabel(e);
    t && this.element.setAttribute("aria-label", t);
    const n = Ze(this.element, ze("div.icon-container"));
    n.setAttribute("aria-hidden", "true"), Ft.isThemeIcon(e.icon) ? n.appendChild(ze(`div${Ft.asCSSSelector(e.icon)}`)) : (n.classList.add("custom-icon"), Ae.isUri(e.icon) && (n.style.backgroundImage = PE(e.icon)));
    const i = Ze(this.element, ze("div.message-container"));
    if (i.setAttribute("aria-hidden", "true"), i.appendChild(this.getBannerMessage(e.message)), this.messageActionsContainer = Ze(this.element, ze("div.message-actions-container")), e.actions) for (const a of e.actions) this._register(this.instantiationService.createInstance(Bae, this.messageActionsContainer, {
      ...a,
      tabIndex: -1
    }, {}));
    const r = Ze(this.element, ze("div.action-container"));
    this.actionBar = this._register(new pm(r));
    const s = e.closeLabel ?? "Close Banner",
      o = this._register(new dr("banner.close", s, Ft.asClassName(f6e), !0, () => this.close(e)));
    this.actionBar.push(o, {
      icon: !0,
      label: !1
    }), this.actionBar.setFocusable(!1), this.setVisibility(!0), this.item = e;
  }
  toJSON() {
    return {
      type: "workbench.parts.banner"
    };
  }
};