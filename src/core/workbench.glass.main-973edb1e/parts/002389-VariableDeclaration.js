var eks,
  DRg,
  NRg,
  mNi,
  LRg,
  ORg,
  tks,
  _Qt,
  fNi,
  gNi,
  FRg,
  BRg,
  vNi,
  gNl,
  URg,
  vNl,
  jRg,
  _Nl,
  $Rg,
  bNl,
  HRg,
  nks = L({
    "panelActions.js"() {
      "use strict";

      E(), Ns(), vs(), Oa(), Lt(), Wm(), ss(), Vi(), Gs(), v_(), ug(), dk(), Iv(), r7(), YT(), QSs(), PRg(), DRg = Xa("panel-maximize", yt.chevronUp, D(3879, null)), NRg = Xa("panel-restore", yt.chevronDown, D(3880, null)), mNi = Xa("panel-close", yt.xTwo, D(3881, null)), LRg = Xa("panel-layout-icon", yt.panelFrame, D(3882, null)), ORg = Xa("panel-layout-icon-off", yt.panelFrame, D(3883, null)), tks = class Pvu extends ln {
        constructor() {
          super({
            id: Pvu.ID,
            title: Pvu.LABEL,
            precondition: FE.toNegated(),
            toggled: {
              condition: FIt,
              title: D(3884, null),
              icon: mNi,
              mnemonicTitle: D(3885, null)
            },
            icon: mNi,
            f1: !0,
            category: Zi.View,
            metadata: {
              description: D(3886, null)
            },
            keybinding: {
              primary: dt.CtrlCmd | Xe.KeyJ,
              weight: 200,
              when: FE.toNegated()
            },
            menu: [{
              id: Nt.MenubarAppearanceMenu,
              group: "2_workbench_layout",
              order: 5
            }, {
              id: Nt.LayoutControlMenuSubmenu,
              group: "0_workbench_layout",
              order: 4
            }, {
              id: Nt.PanelTitle,
              group: "navigation",
              order: 2
            }]
          });
        }
        async run(e) {
          const n = e.get(Td),
            i = e.get(Dr),
            r = n.isVisible("workbench.parts.panel"),
            s = i.getContextKeyValue(vTe.key) === !0,
            o = n.isVisible("workbench.parts.editor", Ut);
          if (r && s && !o) {
            await n.setUnifiedMaximizeState(!0, {
              skipHideSidebar: !0
            });
            return;
          }
          if (!r && s) {
            await n.setUnifiedMaximizeState(!1, {
              skipHideSidebar: !0
            }), n.setPartHidden(!1, "workbench.parts.panel");
            return;
          }
          const a = r;
          a && n.isPanelMaximized() && n.toggleMaximizedPanel(), n.setPartHidden(a, "workbench.parts.panel");
        }
      }, tks.ID = "workbench.action.togglePanel", tks.LABEL = xt(3902, "Toggle Panel Visibility"), _Qt = tks, Ht(_Qt), Ht(class extends ln {
        constructor() {
          super({
            id: "workbench.action.closePanel",
            title: xt(3903, "Hide Panel"),
            category: Zi.View,
            precondition: ft.and(FIt, FE.toNegated()),
            f1: !0
          });
        }
        run(t) {
          t.get(Td).setPartHidden(!0, "workbench.parts.panel");
        }
      }), Ht((eks = class extends ln {
        constructor() {
          super({
            id: "workbench.action.focusPanel",
            title: xt(3904, "Focus into Panel"),
            category: Zi.View,
            f1: !0,
            precondition: FE.toNegated()
          });
        }
        async run(t) {
          const e = t.get(Td),
            n = t.get(jO);
          e.isVisible("workbench.parts.panel") || e.setPartHidden(!1, "workbench.parts.panel"), n.getActivePaneComposite(1)?.focus();
        }
      }, eks.ID = "workbench.action.focusPanel", eks.LABEL = D(3887, null), eks)), fNi = {
        LEFT: "workbench.action.positionPanelLeft",
        RIGHT: "workbench.action.positionPanelRight",
        BOTTOM: "workbench.action.positionPanelBottom",
        TOP: "workbench.action.positionPanelTop"
      }, gNi = {
        LEFT: "workbench.action.alignPanelLeft",
        RIGHT: "workbench.action.alignPanelRight",
        CENTER: "workbench.action.alignPanelCenter",
        JUSTIFY: "workbench.action.alignPanelJustify"
      }, FRg = [ZSs(fNi.TOP, xt(3905, "Move Panel To Top"), D(3888, null), 3), ZSs(fNi.LEFT, xt(3906, "Move Panel Left"), D(3889, null), 0), ZSs(fNi.RIGHT, xt(3907, "Move Panel Right"), D(3890, null), 1), ZSs(fNi.BOTTOM, xt(3908, "Move Panel To Bottom"), D(3891, null), 2)], BRg = [JSs(gNi.LEFT, xt(3909, "Set Panel Alignment to Left"), D(3892, null), "left"), JSs(gNi.RIGHT, xt(3910, "Set Panel Alignment to Right"), D(3893, null), "right"), JSs(gNi.CENTER, xt(3911, "Set Panel Alignment to Center"), D(3894, null), "center"), JSs(gNi.JUSTIFY, xt(3912, "Set Panel Alignment to Justify"), D(3895, null), "justify")], Gi.appendMenuItem(Nt.MenubarAppearanceMenu, {
        submenu: Nt.PanelPositionMenu,
        title: D(3896, null),
        group: "3_workbench_layout_move",
        order: 4
      }), FRg.forEach((t, e) => {
        const {
          id: n,
          title: i,
          shortLabel: r,
          value: s,
          when: o
        } = t;
        Ht(class extends ln {
          constructor() {
            super({
              id: n,
              title: i,
              category: Zi.View,
              f1: !0
            });
          }
          run(a) {
            a.get(Td).setPanelPosition(s === void 0 ? 2 : s);
          }
        }), Gi.appendMenuItem(Nt.PanelPositionMenu, {
          command: {
            id: n,
            title: r,
            toggled: o.negate()
          },
          order: 5 + e
        });
      }), Gi.appendMenuItem(Nt.MenubarAppearanceMenu, {
        submenu: Nt.PanelAlignmentMenu,
        title: D(3897, null),
        group: "3_workbench_layout_move",
        order: 5
      }), BRg.forEach(t => {
        const {
          id: e,
          title: n,
          shortLabel: i,
          value: r,
          when: s
        } = t;
        Ht(class extends ln {
          constructor() {
            super({
              id: e,
              title: n,
              category: Zi.View,
              toggled: s.negate(),
              f1: !0
            });
          }
          run(o) {
            o.get(Td).setPanelAlignment(r === void 0 ? "center" : r);
          }
        }), Gi.appendMenuItem(Nt.PanelAlignmentMenu, {
          command: {
            id: e,
            title: i,
            toggled: s.negate()
          },
          order: 5
        });
      }), Ht(class extends vQt {
        constructor() {
          super({
            id: "workbench.action.previousPanelView",
            title: xt(3913, "Previous Panel View"),
            category: Zi.View,
            f1: !0
          }, 1, -1);
        }
      }), Ht(class extends vQt {
        constructor() {
          super({
            id: "workbench.action.nextPanelView",
            title: xt(3914, "Next Panel View"),
            category: Zi.View,
            f1: !0
          }, 1, 1);
        }
      }), Gi.appendMenuItems([{
        id: Nt.LayoutControlMenu,
        item: {
          group: "2_pane_toggles",
          command: {
            id: _Qt.ID,
            title: D(3898, null),
            icon: ORg,
            toggled: {
              condition: FIt,
              icon: LRg
            }
          },
          when: ft.and(ft.or(ft.equals("config.workbench.layoutControl.type", "toggles"), ft.equals("config.workbench.layoutControl.type", "both"))),
          order: 1
        }
      }]), Ht(class extends ln {
        constructor() {
          super({
            id: "workbench.action.toggleMaximizedPanel",
            title: xt(3915, "Toggle Maximized Panel"),
            tooltip: D(3899, null),
            category: Zi.View,
            f1: !0,
            icon: DRg,
            precondition: ft.or(_Ve.isEqualTo("center"), ft.and(OIt.notEqualsTo("bottom"), OIt.notEqualsTo("top"))),
            toggled: {
              condition: ZPn,
              icon: NRg,
              tooltip: D(3900, null)
            },
            menu: [{
              id: Nt.PanelTitle,
              group: "navigation",
              order: 1,
              when: ft.or(_Ve.isEqualTo("center"), ft.and(OIt.notEqualsTo("bottom"), OIt.notEqualsTo("top")))
            }]
          });
        }
        run(t) {
          const e = t.get(Td),
            n = t.get($r);
          if (e.getPanelAlignment() !== "center" && $4(e.getPanelPosition())) {
            n.warn(D(3901, null));
            return;
          }
          e.isVisible("workbench.parts.panel") ? e.toggleMaximizedPanel() : (e.setPartHidden(!1, "workbench.parts.panel"), e.isPanelMaximized() || e.toggleMaximizedPanel());
        }
      }), vNi = class extends ln {
        constructor(t, e, n) {
          super(n), this.source = t, this.destination = e;
        }
        run(t, ...e) {
          const n = t.get(KS),
            i = t.get(Td),
            r = t.get(bb),
            s = n.getViewContainersByLocation(this.source),
            o = n.getViewContainersByLocation(this.destination);
          if (s.length) {
            const a = r.getVisibleViewContainer(this.source);
            s.forEach(l => n.moveViewContainerToLocation(l, this.destination, void 0, this.desc.id)), i.setPartHidden(!1, this.destination === 1 ? "workbench.parts.panel" : "workbench.parts.auxiliarybar"), a && o.length === 0 && r.openViewContainer(a.id, !0);
          }
        }
      }, gNl = class thy extends vNi {
        constructor() {
          super(1, 2, {
            id: thy.ID,
            title: xt(3916, "Move Panel Views To Secondary Side Bar"),
            category: Zi.View,
            f1: !1
          });
        }
      }, gNl.ID = "workbench.action.movePanelToSidePanel", URg = gNl, vNl = class nhy extends vNi {
        constructor() {
          super(1, 2, {
            id: nhy.ID,
            title: xt(3917, "Move Panel Views To Secondary Side Bar"),
            category: Zi.View,
            f1: !0
          });
        }
      }, vNl.ID = "workbench.action.movePanelToSecondarySideBar", jRg = vNl, Ht(URg), Ht(jRg), _Nl = class ihy extends vNi {
        constructor() {
          super(2, 1, {
            id: ihy.ID,
            title: xt(3918, "Move Secondary Side Bar Views To Panel"),
            category: Zi.View,
            f1: !1
          });
        }
      }, _Nl.ID = "workbench.action.moveSidePanelToPanel", $Rg = _Nl, bNl = class rhy extends vNi {
        constructor() {
          super(2, 1, {
            id: rhy.ID,
            title: xt(3919, "Move Secondary Side Bar Views To Panel"),
            category: Zi.View,
            f1: !0
          });
        }
      }, bNl.ID = "workbench.action.moveSecondarySideBarToPanel", HRg = bNl, Ht($Rg), Ht(HRg);
    }
  }),
  c3n,
  iks,
  bQt,
  yNl = L({
    "auxiliaryBarActions.js"() {
      "use strict";

      E(), Oa(), Lt(), Wm(), ss(), ds(), Vi(), er(), ug(), dk(), _L(), g1(), K9e(), Ss(), ao(), bs(), Iv(), r7(), QSs(), nks(), iks = class Mvu extends ln {
        constructor() {
          super({
            id: Mvu.ID,
            title: Mvu.LABEL,
            precondition: FE.toNegated(),
            toggled: {
              condition: Vlt,
              title: D(3255, null),
              icon: mNi,
              mnemonicTitle: D(3256, null)
            },
            icon: mNi,
            category: Zi.View,
            metadata: {
              description: D(3257, null)
            },
            f1: !0,
            keybinding: [{
              weight: 200,
              primary: dt.CtrlCmd | dt.Alt | Xe.KeyB,
              when: FE.toNegated()
            }],
            menu: [{
              id: Nt.LayoutControlMenuSubmenu,
              group: "0_workbench_layout",
              order: 1
            }, {
              id: Nt.MenubarAppearanceMenu,
              group: "2_workbench_layout",
              order: 2
            }]
          });
        }
        async run(e, n) {
          const i = e.get(Td),
            r = e.get(jO),
            s = e.get(Zr),
            o = e.get(ep),
            a = e.get(cs),
            l = e.get(sr);
          if (a.isGlass) {
            await l.executeCommand("glass.togglePanel");
            return;
          }
          const c = e.get(yi),
            u = e.get(Pr),
            d = e.get(zle);
          let h = "other";
          n && n.source ? h = n.source : n === void 0 && (h = "keyboard_shortcut");
          const p = i.isVisible("workbench.parts.auxiliarybar"),
            f = NP(c, u);
          p ? (f ? await d.hideChatEditorGroup() : i.setPartHidden(!0, "workbench.parts.auxiliarybar"), s.trackEvent("ai_pane.closed", {
            source: h
          }), s.trackEvent("ai_pane.state_changed", {
            isOpen: !1,
            source: h
          })) : (s.trackEvent("ai_pane.opened", {
            source: h
          }), s.trackEvent("ai_pane.state_changed", {
            isOpen: !0,
            source: h
          }), f ? await d.ensureChatVisibleOrCreate() : (i.setPartHidden(!1, "workbench.parts.auxiliarybar"), r.getActivePaneComposite(2) || (await o.createComposer({
            view: "pane",
            unifiedMode: "agent",
            openInNewTab: !0
          }))));
        }
      }, iks.ID = "workbench.action.toggleAuxiliaryBar", iks.LABEL = xt(3258, "Toggle Secondary Side Bar Visibility"), bQt = iks, Ht(bQt), Ht(class extends ln {
        constructor() {
          super({
            id: "aichat.close-sidebar",
            title: {
              value: "Hide Chat",
              original: "Hide Chat"
            },
            category: Zi.View,
            precondition: ft.and(Vlt, FE.toNegated()),
            f1: !0
          });
        }
        async run(t) {
          const e = t.get(Td),
            n = t.get(Zr),
            i = t.get(yi),
            r = t.get(Pr),
            s = t.get(zle);
          NP(i, r) ? await s.hideChatEditorGroup() : e.setAuxiliaryBarHiddenWithoutClosingComposite(!0), n.trackEvent("ai_pane.closed", {
            source: "menu"
          }), n.trackEvent("ai_pane.state_changed", {
            isOpen: !1,
            source: "menu"
          });
        }
      }), Ht((c3n = class extends ln {
        constructor() {
          super({
            id: c3n.ID,
            title: c3n.LABEL,
            category: Zi.View,
            f1: !0,
            precondition: FE.toNegated()
          });
        }
        async run(t) {
          const e = t.get(jO),
            n = t.get(Td);
          if (t.get(cs).isGlass) return;
          n.isVisible("workbench.parts.auxiliarybar") || n.setPartHidden(!1, "workbench.parts.auxiliarybar"), e.getActivePaneComposite(2)?.focus();
        }
      }, c3n.ID = "workbench.action.focusAuxiliaryBar", c3n.LABEL = xt(3259, "Focus into Secondary Side Bar"), c3n)), Gi.appendMenuItems([{
        id: Nt.ViewContainerTitleContext,
        item: {
          group: "3_workbench_layout_move",
          command: {
            id: bQt.ID,
            title: xt(3260, "Hide Secondary Side Bar")
          },
          when: ft.and(Vlt, ft.equals("viewContainerLocation", hVt(2))),
          order: 2
        }
      }]), Ht(class extends vQt {
        constructor() {
          super({
            id: "workbench.action.previousAuxiliaryBarView",
            title: xt(3261, "Previous Secondary Side Bar View"),
            category: Zi.View,
            f1: !0
          }, 2, -1);
        }
      }), Ht(class extends vQt {
        constructor() {
          super({
            id: "workbench.action.nextAuxiliaryBarView",
            title: xt(3262, "Next Secondary Side Bar View"),
            category: Zi.View,
            f1: !0
          }, 2, 1);
        }
      });
    }
  }),
  tKe,
  _Ni,
  nKe,
  bNi,
  yNi = L({
    "layoutIcons.js"() {
      "use strict";

      E(), vs(), Lt(), v_(), tKe = Xa("panel-left", yt.panelFrame, D(3159, null)), _Ni = Xa("panel-left-off", yt.panelFrame, D(3160, null)), nKe = Xa("panel-right", yt.panelFrame, D(3161, null)), bNi = Xa("panel-right-off", yt.panelFrame, D(3162, null));
    }
  }),
  rks,
  WRg = L({
    "defaultLayoutPresets.js"() {
      "use strict";

      E(), rks = {
        "default-agent": {
          agentsVisible: !0,
          chatVisible: !0,
          editorsVisible: !0,
          panelVisible: !1,
          sidebarVisible: !1,
          sidebarLocation: "left",
          panelMaximized: !1
        },
        "default-editor": {
          agentsVisible: !1,
          chatVisible: !0,
          editorsVisible: !0,
          panelVisible: !1,
          sidebarVisible: !0,
          sidebarLocation: "right",
          panelMaximized: !1
        }
      };
    }
  });
function CR0(t, e = !1) {
  const n = !e;
  return {
    ...t.state,
    chatVisible: !0,
    agentsVisible: !1,
    ...(t.id === "default-agent" ? {
      sidebarVisible: n ? !0 : t.state.sidebarVisible
    } : {}),
    editorsVisible: n
  };
}
function TR0(t, e, n) {
  const i = e ?? "default-editor",
    r = t.find(a => a.id === i),
    s = Lh(n, "autoHideEditorWhenEmpty"),
    o = r ? CR0(r, s) : void 0;
  return {
    preferredLayoutId: i,
    layout: r,
    autoHideEditorWhenEmpty: s,
    firstOpenLayoutState: o
  };
}
function GRg(t) {
  return {
    ...t,
    partWidths: {}
  };
}
var SNl,
  SNi,
  sks,
  kNi = L({
    "agentLayoutQuickMenuTypes.js"() {
      "use strict";

      E(), Lt(), wu(), WRg(), SNl = "cursor/agentLayout.quickMenu.customLayouts", SNi = "cursor/agentLayout.quickMenu.lastSelectedLayoutId", sks = [{
        id: "default-agent",
        name: D(2948, null),
        state: GRg(rks["default-agent"]),
        type: "default"
      }, {
        id: "default-editor",
        name: D(2949, null),
        state: GRg(rks["default-editor"]),
        type: "default"
      }, {
        id: "default-zen",
        name: D(2950, null),
        state: {
          agentsVisible: !1,
          chatVisible: !1,
          editorsVisible: !0,
          panelVisible: !1,
          sidebarVisible: !1,
          sidebarLocation: "left",
          partWidths: {},
          panelMaximized: !1
        },
        type: "default"
      }, {
        id: "default-browser",
        name: D(2951, null),
        state: {
          agentsVisible: !1,
          chatVisible: !0,
          editorsVisible: !0,
          panelVisible: !1,
          sidebarVisible: !1,
          sidebarLocation: "left",
          partWidths: {},
          panelMaximized: !1
        },
        type: "default"
      }];
    }
  }),
  qRg = L({
    "layoutPreviewIcons.css"() {}
  });
function ER0(t) {
  const e = () => t.size === "large" ? "layout-preview-icon--large" : "";
  return (() => {
    var n = VRg();
    return Wn(() => Lr(n, `layout-preview-icon__container ${e()} ${t.class ?? ""}`)), n;
  })();
}
function zRg(t) {
  const e = () => t.size === "large" ? "layout-preview-icon--large" : "";
  return (() => {
    var n = KRg(),
      i = n.firstChild,
      r = i.firstChild,
      s = r.firstChild,
      o = s.nextSibling,
      a = o.firstChild,
      l = a.nextSibling;
    return je(a, Ie(Nu, {
      each: TNl,
      children: (c, u) => (() => {
        var d = kNl();
        return je(d, Ie(Nu, {
          each: c,
          children: h => (() => {
            var p = wNl();
            return Wn(f => {
              var g = h.width,
                _ = h.color;
              return g !== f.e && ((f.e = g) != null ? p.style.setProperty("width", g) : p.style.removeProperty("width")), _ !== f.t && ((f.t = _) != null ? p.style.setProperty("background-color", _) : p.style.removeProperty("background-color")), f;
            }, {
              e: void 0,
              t: void 0
            }), p;
          })()
        })), Wn(() => Lr(d, `layout-preview-icon__editor-row ${u() > 0 ? `layout-preview-icon__editor-row--indent-${u()}` : ""}`)), d;
      })()
    })), je(l, Ie(Nu, {
      each: n2g,
      children: c => (() => {
        var u = YRg(),
          d = u.firstChild;
        return Wn(h => (h = c.width) != null ? d.style.setProperty("width", h) : d.style.removeProperty("width")), u;
      })()
    })), Wn(() => Lr(n, `layout-preview-icon__container layout-preview-icon__container--editor ${e()} ${t.class ?? ""}`)), n;
  })();
}
function IR0(t) {
  const e = t.partWidths;
  if (!e) return {
    agents: t.agentsVisible ? 1 : 0,
    sidebar: t.sidebarVisible ? .6 : 0,
    center: 2,
    chat: t.chatVisible && t.editorsVisible ? 1 : 0
  };
  let n = 0;
  return t.agentsVisible && e.agents && (n += e.agents), t.sidebarVisible && e.sidebar && (n += e.sidebar), t.editorsVisible && e.editors && (n += e.editors), t.chatVisible && t.editorsVisible && e.chat && (n += e.chat), n === 0 ? {
    agents: t.agentsVisible ? 1 : 0,
    sidebar: t.sidebarVisible ? .6 : 0,
    center: 2,
    chat: t.chatVisible && t.editorsVisible ? 1 : 0
  } : {
    agents: t.agentsVisible && e.agents ? e.agents / n : 0,
    sidebar: t.sidebarVisible && e.sidebar ? e.sidebar / n : 0,
    center: t.editorsVisible && e.editors ? e.editors / n : .5,
    chat: t.chatVisible && t.editorsVisible && e.chat ? e.chat / n : 0
  };
}
function xR0(t) {
  const e = () => t.size === "large" ? "layout-preview-icon--large" : "",
    n = () => t.layoutState.sidebarVisible && t.layoutState.sidebarLocation === "left",
    i = () => t.layoutState.sidebarVisible && t.layoutState.sidebarLocation === "right",
    r = () => IR0(t.layoutState);
  return (() => {
    var s = t2g(),
      o = s.firstChild,
      a = o.firstChild,
      l = a.firstChild;
    return je(a, Ie(Bt, {
      get when() {
        return t.layoutState.agentsVisible;
      },
      get children() {
        var c = XRg();
        return Wn(u => (u = r().agents) != null ? c.style.setProperty("flex", u) : c.style.removeProperty("flex")), c;
      }
    }), l), je(a, Ie(Bt, {
      get when() {
        return n();
      },
      get children() {
        var c = CNl();
        return Wn(u => (u = r().sidebar) != null ? c.style.setProperty("flex", u) : c.style.removeProperty("flex")), c;
      }
    }), l), je(l, Ie(Bt, {
      get when() {
        return !t.layoutState.editorsVisible && t.layoutState.chatVisible;
      },
      get children() {
        return QRg();
      }
    }), null), je(l, Ie(Bt, {
      get when() {
        return t.layoutState.editorsVisible;
      },
      get children() {
        var c = ZRg();
        return je(c, Ie(Nu, {
          each: TNl,
          children: (u, d) => (() => {
            var h = kNl();
            return je(h, Ie(Nu, {
              each: u,
              children: p => (() => {
                var f = wNl();
                return Wn(g => {
                  var _ = p.width,
                    b = p.color;
                  return _ !== g.e && ((g.e = _) != null ? f.style.setProperty("width", _) : f.style.removeProperty("width")), b !== g.t && ((g.t = b) != null ? f.style.setProperty("background-color", b) : f.style.removeProperty("background-color")), g;
                }, {
                  e: void 0,
                  t: void 0
                }), f;
              })()
            })), Wn(() => Lr(h, `layout-preview-icon__editor-row ${d() > 0 ? `layout-preview-icon__editor-row--indent-${d()}` : ""}`)), h;
          })()
        })), c;
      }
    }), null), je(l, Ie(Bt, {
      get when() {
        return t.layoutState.panelVisible;
      },
      get children() {
        return JRg();
      }
    }), null), je(a, Ie(Bt, {
      get when() {
        return i();
      },
      get children() {
        var c = CNl();
        return Wn(u => (u = r().sidebar) != null ? c.style.setProperty("flex", u) : c.style.removeProperty("flex")), c;
      }
    }), null), je(a, Ie(Bt, {
      get when() {
        return t.layoutState.chatVisible && t.layoutState.editorsVisible;
      },
      get children() {
        var c = e2g();
        return Wn(u => (u = r().chat) != null ? c.style.setProperty("flex", u) : c.style.removeProperty("flex")), c;
      }
    }), null), Wn(c => {
      var u = `layout-preview-icon__container ${e()} ${t.class ?? ""}`,
        d = r().center;
      return u !== c.e && Lr(s, c.e = u), d !== c.t && ((c.t = d) != null ? l.style.setProperty("flex", d) : l.style.removeProperty("flex")), c;
    }, {
      e: void 0,
      t: void 0
    }), s;
  })();
}
function AR0(t) {
  return Ie(Bt, {
    get when() {
      return t.layoutState;
    },
    get fallback() {
      return Ie(zRg, t);
    },
    children: e => Ie(xR0, p1(t, {
      get layoutState() {
        return e();
      }
    }))
  });
}
var VRg,
  KRg,
  kNl,
  wNl,
  YRg,
  XRg,
  CNl,
  QRg,
  ZRg,
  JRg,
  e2g,
  t2g,
  TNl,
  n2g,
  RR0 = L({
    "layoutPreviewIcons.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), qRg(), VRg = Ct('<div><div class=layout-preview-icon__wrapper><div class=layout-preview-icon__inner><svg width=14 height=5 viewBox="0 0 18 6"fill=none class="layout-preview-icon__bubble layout-preview-icon__bubble--top"><path opacity=0.55 d="M16.541 5.69629L14.835 4.5H1.5C0.671573 4.5 2.41598e-08 3.82843 0 3V1.5C0 0.671573 0.671573 2.41596e-08 1.5 0H16.5C17.3284 0 18 0.671573 18 1.5V3C18 3.82843 17.3284 4.5 16.5 4.5H16.541V5.69629Z"fill=white></path></svg><svg width=14 height=5 viewBox="0 0 18 6"fill=none class="layout-preview-icon__bubble layout-preview-icon__bubble--bottom"><path opacity=0.55 d="M16.541 5.69629L14.835 4.5H1.5C0.671573 4.5 2.41598e-08 3.82843 0 3V1.5C0 0.671573 0.671573 2.41596e-08 1.5 0H16.5C17.3284 0 18 0.671573 18 1.5V3C18 3.82843 17.3284 4.5 16.5 4.5H16.541V5.69629Z"fill=white></path></svg><div class=layout-preview-icon__pill>'), KRg = Ct('<div><div class=layout-preview-icon__wrapper><div class="layout-preview-icon__inner layout-preview-icon__inner--editor"><div class=layout-preview-icon__editor-sidebar><div class=layout-preview-icon__editor-sidebar-line></div><div class=layout-preview-icon__editor-sidebar-line></div><div class=layout-preview-icon__editor-sidebar-line></div></div><div class=layout-preview-icon__editor-content><div class=layout-preview-icon__editor-panel></div><div class=layout-preview-icon__editor-chat>'), kNl = Ct("<div>"), wNl = Ct("<div class=layout-preview-icon__editor-token>"), YRg = Ct("<div class=layout-preview-icon__editor-chat-line><div class=layout-preview-icon__editor-chat-token>"), XRg = Ct('<div class="layout-preview-icon__dynamic-panel layout-preview-icon__dynamic-panel--agents"><div class=layout-preview-icon__dynamic-agents-bubble></div><div class="layout-preview-icon__dynamic-agents-bubble layout-preview-icon__dynamic-agents-bubble--reply">'), CNl = Ct('<div class="layout-preview-icon__dynamic-panel layout-preview-icon__dynamic-panel--sidebar"><div class=layout-preview-icon__dynamic-sidebar-line></div><div class="layout-preview-icon__dynamic-sidebar-line layout-preview-icon__dynamic-sidebar-line--indent"></div><div class="layout-preview-icon__dynamic-sidebar-line layout-preview-icon__dynamic-sidebar-line--indent">'), QRg = Ct('<div class=layout-preview-icon__dynamic-maximized-chat><div class=layout-preview-icon__dynamic-chat-line></div><div class="layout-preview-icon__dynamic-chat-line layout-preview-icon__dynamic-chat-line--short"></div><div class=layout-preview-icon__dynamic-chat-line>'), ZRg = Ct("<div class=layout-preview-icon__dynamic-editor>"), JRg = Ct("<div class=layout-preview-icon__dynamic-terminal><div class=layout-preview-icon__dynamic-terminal-prompt><div class=layout-preview-icon__dynamic-terminal-prompt-char></div><div class=layout-preview-icon__dynamic-terminal-command></div></div><div class=layout-preview-icon__dynamic-terminal-output>"), e2g = Ct('<div class="layout-preview-icon__dynamic-panel layout-preview-icon__dynamic-panel--chat"><div class=layout-preview-icon__dynamic-chat-line></div><div class="layout-preview-icon__dynamic-chat-line layout-preview-icon__dynamic-chat-line--short">'), t2g = Ct('<div><div class=layout-preview-icon__wrapper><div class="layout-preview-icon__inner layout-preview-icon__inner--dynamic"><div class=layout-preview-icon__dynamic-center>'), TNl = [[{
        width: "5px",
        color: "#31AF85"
      }, {
        width: "2px",
        color: "#7C818E"
      }, {
        width: "2px",
        color: "#DFAF49"
      }], [{
        width: "12px",
        color: "#7C818E"
      }], [{
        width: "5px",
        color: "#31AF85"
      }, {
        width: "2px",
        color: "#ED4E71"
      }, {
        width: "2px",
        color: "#7C818E"
      }], [{
        width: "5px",
        color: "#31AF85"
      }, {
        width: "2px",
        color: "#7C818E"
      }, {
        width: "2px",
        color: "#DFAF49"
      }]], n2g = [{
        width: "12px"
      }, {
        width: "9px"
      }];
    }
  }),
  PR0 = L({
    "layoutSwitcherOverlay.css"() {}
  });
function i2g(t) {
  const e = rks[t];
  return {
    agentsVisible: e.agentsVisible,
    chatVisible: e.chatVisible,
    editorsVisible: e.editorsVisible,
    panelVisible: e.panelVisible,
    sidebarVisible: e.sidebarVisible,
    sidebarLocation: e.sidebarLocation,
    partWidths: {}
  };
}
function MR0(t) {
  const e = as(),
    [n, i] = Yt([]),
    [r, s] = Yt([]),
    [o, a] = Yt(0),
    [l, c] = Yt(!1);
  let u;
  const d = () => {
      if (vw) try {
        const w = vAe.serviceIds.get("nativeHostService");
        return w ? e.instantiationService.invokeFunction(T => T.get(w)) : void 0;
      } catch {
        return;
      }
    },
    h = w => {
      const I = Ut.innerWidth - u2g - (w ? d2g : 0) + 16,
        A = Math.floor(I / c2g);
      return Math.max(INl, A);
    };
  tu(async () => {
    let w = [];
    if (u = d(), u) {
      const G = al().vscodeWindowId;
      w = (await u.getWindows({
        includeAuxiliaryWindows: !1
      })).filter(Q => !xof(Q) && Q.id !== G).map(Q => ({
        id: Q.id,
        name: NR0(Q)
      }));
    }
    const T = r2g(e.storageService),
      I = e.workspaceContextService.getWorkbenchState() === 1,
      A = w.length > 0,
      P = h(A),
      M = I ? [...CNi] : [...CNi, ...T],
      N = Math.min(INl, M.length),
      O = Math.max(0, P - N),
      U = Math.min(w.length, O),
      j = w.slice(0, U),
      $ = Math.max(N, P - U),
      H = Math.min(M.length, $),
      W = M.slice(0, H);
    i(j), s(W);
    const z = BR0(e.workbenchLayoutService, W),
      K = W.findIndex(G => G.id === z);
    K >= 0 ? a(j.length + K) : a(j.length > 0 && W.length === 0 ? 0 : j.length);
  });
  const p = () => n().length + r().length,
    f = () => o() < n().length,
    g = () => {
      if (f()) return n()[o()];
    },
    _ = () => {
      if (!f()) return r()[o() - n().length];
    };
  tu(() => {
    const w = I => {
        if (I.key === "Escape") {
          I.preventDefault(), I.stopPropagation(), t.onClose(!1);
          return;
        }
        if (I.key === "Tab" || I.key === "ArrowRight" || I.key === "ArrowLeft") {
          I.preventDefault(), I.stopPropagation();
          const A = p();
          if (A === 0) return;
          I.shiftKey || I.key === "ArrowLeft" ? a(P => (P - 1 + A) % A) : a(P => (P + 1) % A);
        }
        I.key === "Enter" && (I.preventDefault(), I.stopPropagation(), b());
      },
      T = I => {
        const P = navigator.platform.toLowerCase().includes("mac") ? !I.metaKey : !I.ctrlKey,
          M = !I.altKey;
        P && M && c(!0);
      };
    Ut.document.addEventListener("keydown", w, !0), Ut.document.addEventListener("keyup", T, !0), Zn(() => {
      Ut.document.removeEventListener("keydown", w, !0), Ut.document.removeEventListener("keyup", T, !0);
    });
  });
  const b = () => {
    const w = g();
    if (w && u) {
      u.focusWindow({
        targetWindowId: w.id
      }), t.onClose(!1);
      return;
    }
    const T = _();
    T ? t.onClose(!0, T.id) : t.onClose(!1);
  };
  jn(() => {
    l() && b();
  });
  const y = w => {
      const T = n()[w];
      T && u && (u.focusWindow({
        targetWindowId: T.id
      }), t.onClose(!1));
    },
    S = w => {
      const T = r()[w];
      T && t.onClose(!0, T.id);
    },
    k = () => {
      t.onClose(!1);
    };
  return Ie(Rxn, {
    get mount() {
      return Ut.document.body;
    },
    get children() {
      var w = a2g(),
        T = w.firstChild,
        I = T.nextSibling;
      return T.addEventListener("click", k), je(I, Ie(Bt, {
        get when() {
          return n().length > 0;
        },
        get children() {
          return [Ie(Nu, {
            get each() {
              return n();
            },
            children: (A, P) => (() => {
              var M = ENl(),
                N = M.firstChild,
                O = N.nextSibling;
              return M.addEventListener("click", () => y(P())), je(N, Ie(DR0, {})), je(O, () => A.name), Wn(() => Lr(M, `layout-switcher-overlay__tile ${P() === o() ? "is-selected" : ""}`)), M;
            })()
          }), o2g()];
        }
      }), null), je(I, Ie(Nu, {
        get each() {
          return r();
        },
        children: (A, P) => (() => {
          var M = ENl(),
            N = M.firstChild,
            O = N.nextSibling;
          return M.addEventListener("click", () => S(P())), je(N, (() => {
            var U = Kr(() => A.id === "default-agent");
            return () => U() ? Ie(ER0, {
              size: "large"
            }) : Kr(() => A.id === "default-editor")() ? Ie(zRg, {
              size: "large"
            }) : Ie(AR0, {
              size: "large",
              get layoutState() {
                return FR0(A.state);
              }
            });
          })()), je(O, () => A.name), Wn(() => Lr(M, `layout-switcher-overlay__tile ${P() + n().length === o() ? "is-selected" : ""}`)), M;
        })()
      }), null), w;
    }
  });
}
function DR0() {
  return l2g();
}
function NR0(t) {
  const e = t.workspace;
  if (Kl(e)) return Ta(e.uri) || D(3165, null);
  if (Eh(e)) return Ta(e.configPath).replace(/\.code-workspace$/i, "") || D(3166, null);
  const n = t.title.split(" \u2014 ");
  return n.length >= 2 ? n.length > 2 ? n[n.length - 2] : n[0] : t.title || D(3167, null);
}
function r2g(t) {
  const e = t.get(SNl, -1);
  if (!e) return [];
  try {
    const n = JSON.parse(e);
    if (!Array.isArray(n)) return [];
    const i = new Set(),
      r = new Set();
    for (const o of CNi) i.add(o.id), r.add(o.name.toLowerCase());
    const s = [];
    for (const o of n) {
      const a = LR0(o);
      if (!a) continue;
      const l = a.name.toLowerCase();
      i.has(a.id) || r.has(l) || (i.add(a.id), r.add(l), s.push(a));
    }
    return s;
  } catch {
    return [];
  }
}
function LR0(t) {
  if (!t || typeof t != "object") return;
  const e = t;
  if (typeof e.id != "string" || typeof e.name != "string" || typeof e.state != "object" || !e.state) return;
  const n = e.state,
    i = n.sidebarLocation === "right" ? "right" : "left";
  return {
    id: e.id,
    name: e.name,
    state: {
      agentsVisible: !!n.agentsVisible,
      chatVisible: !!n.chatVisible,
      editorsVisible: !!(n.editorsVisible ?? !0),
      panelVisible: !!n.panelVisible,
      sidebarVisible: !!n.sidebarVisible,
      sidebarLocation: i,
      partWidths: OR0(n.partWidths)
    },
    type: "custom"
  };
}
function OR0(t) {
  if (!t || typeof t != "object") return;
  const e = t,
    n = {
      agents: wNi(e.agents),
      chat: wNi(e.chat),
      editors: wNi(e.editors),
      panel: wNi(e.panel),
      sidebar: wNi(e.sidebar)
    };
  return Object.values(n).some(r => r !== void 0) ? n : void 0;
}
function wNi(t) {
  if (typeof t == "number" && Number.isFinite(t) && t > 0) return Math.round(t);
  if (typeof t == "string") {
    const e = Number(t);
    if (!Number.isNaN(e) && Number.isFinite(e) && e > 0) return Math.round(e);
  }
}
function FR0(t) {
  return {
    agentsVisible: t.agentsVisible,
    chatVisible: t.chatVisible,
    editorsVisible: t.editorsVisible,
    panelVisible: t.panelVisible,
    sidebarVisible: t.sidebarVisible,
    sidebarLocation: t.sidebarLocation,
    partWidths: t.partWidths
  };
}
function BR0(t, e) {
  const n = UR0(t);
  for (const i of e) if (jR0(i.state, n)) return i.id;
}
function UR0(t) {
  const e = t.isVisible("workbench.parts.unifiedsidebar"),
    n = t.isVisible("workbench.parts.auxiliarybar"),
    i = t.isVisible("workbench.parts.editor", Ut),
    r = t.isVisible("workbench.parts.panel"),
    s = t.isVisible("workbench.parts.sidebar"),
    a = t.getSideBarPosition() === 0 ? "right" : "left";
  return {
    agentsVisible: e,
    chatVisible: n,
    editorsVisible: i,
    panelVisible: r,
    sidebarVisible: s,
    sidebarLocation: a
  };
}
function jR0(t, e) {
  return t.agentsVisible === e.agentsVisible && t.chatVisible === e.chatVisible && t.editorsVisible === e.editorsVisible && t.panelVisible === e.panelVisible && t.sidebarVisible === e.sidebarVisible && t.sidebarLocation === e.sidebarLocation;
}