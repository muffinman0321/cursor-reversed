var p2g,
  m2g,
  f2g,
  g2g,
  v2g,
  _2g,
  b2g,
  y2g,
  S2g,
  k2g,
  w2g,
  C2g,
  T2g,
  xNl,
  ANl,
  RNl,
  PNl,
  MNl,
  DNl,
  oks,
  rAt,
  aks,
  TNi,
  NNl,
  E2g,
  LNl,
  ONl,
  ENi,
  FNl,
  sAt,
  BNl,
  I2g,
  lks,
  OX,
  cks,
  UNl,
  yQt,
  jNl,
  $Nl,
  HNl,
  WNl,
  GNl,
  qNl,
  zNl,
  VNl,
  KNl,
  YNl,
  XNl,
  QNl,
  ZNl,
  JNl,
  eLl,
  tLl,
  nLl,
  iLl,
  rLl,
  x2g,
  sLl,
  oLl,
  aLl,
  lLl,
  cLl,
  Vle,
  A2g,
  R2g,
  P2g,
  M2g,
  D2g,
  N2g,
  u3n,
  YMe,
  L2g,
  INi,
  uLl,
  dLl,
  hLl,
  pLl,
  mLl,
  oAt = L({
    "layoutActions.js"() {
      "use strict";

      if (E(), ut(), Ns(), vs(), ba(), Oa(), Ve(), Ri(), na(), wPe(), Lt(), Wm(), ss(), ds(), ur(), Vi(), A_(), _d(), kt(), nu(), NT(), dNi(), Gu(), er(), v_(), wr(), ug(), dk(), nme(), l3n(), pNi(), j4(), K9e(), nx(), Ss(), Nd(), $o(), Iv(), r7(), jM(), Yy(), YT(), yNl(), nks(), yNi(), h2g(), p2g = Xa("menuBar", yt.layoutMenubar, D(3022, null)), m2g = Xa("panel-bottom", yt.layoutPanel, D(3023, null)), f2g = Xa("statusBar", yt.layoutStatusbar, D(3024, null)), g2g = Xa("panel-align-left", yt.layoutPanelLeft, D(3025, null)), v2g = Xa("panel-align-right", yt.layoutPanelRight, D(3026, null)), _2g = Xa("panel-align-center", yt.layoutPanelCenter, D(3027, null)), b2g = Xa("panel-align-justify", yt.layoutPanelJustify, D(3028, null)), y2g = Xa("quickInputAlignmentTop", yt.arrowUp, D(3029, null)), S2g = Xa("quickInputAlignmentCenter", yt.circle, D(3030, null)), k2g = Xa("fullscreen", yt.screenFull, D(3031, null)), w2g = Xa("centerLayoutIcon", yt.layoutCentered, D(3032, null)), C2g = Xa("zenMode", yt.target, D(3033, null)), T2g = "workbench.action.toggleActivityBarVisibility", Ht(class extends ln {
        constructor() {
          super({
            id: "workbench.action.toggleCenteredLayout",
            title: {
              ...xt(3108, "Toggle Centered Layout"),
              mnemonicTitle: D(3034, null)
            },
            precondition: FE.toNegated(),
            category: Zi.View,
            f1: !0,
            toggled: Mgs,
            menu: [{
              id: Nt.MenubarAppearanceMenu,
              group: "1_toggle_view",
              order: 3
            }]
          });
        }
        run(t) {
          const e = t.get(Td),
            n = t.get(wa);
          e.centerMainEditorLayout(!e.isMainEditorLayoutCentered()), n.activeGroup.focus();
        }
      }), xNl = "workbench.sideBar.location", ANl = class extends ln {
        constructor(t, e, n) {
          super({
            id: t,
            title: e,
            f1: !1
          }), this.position = n;
        }
        async run(t) {
          const e = t.get(Td),
            n = t.get(fi);
          if (e.getSideBarPosition() !== this.position) return n.updateValue(xNl, a4e(this.position));
        }
      }, RNl = class shy extends ANl {
        constructor() {
          super(shy.ID, xt(3109, "Move Primary Side Bar Right"), 1);
        }
      }, RNl.ID = "workbench.action.moveSideBarRight", PNl = RNl, MNl = class ohy extends ANl {
        constructor() {
          super(ohy.ID, xt(3110, "Move Primary Side Bar Left"), 0);
        }
      }, MNl.ID = "workbench.action.moveSideBarLeft", DNl = MNl, Ht(PNl), Ht(DNl), oks = class ahy extends ln {
        static getLabel(e) {
          return e.getSideBarPosition() === 0 ? D(3036, null) : D(3037, null);
        }
        constructor() {
          super({
            id: ahy.ID,
            title: xt(3111, "Toggle Primary Side Bar Position"),
            category: Zi.View,
            f1: !0
          });
        }
        async run(e) {
          const n = e.get(Td),
            i = e.get(fi),
            r = e.get(yi),
            o = n.getSideBarPosition() === 0 ? "right" : "left",
            a = o === "left" ? "right" : "left";
          r.store(cS.SIDEBAR_LOCATION, a, 1, 1), r.store(cS.SIDEBAR_LOCATION_AGENT_OVERRIDE, a, -1, 0), await i.updateValue(xNl, o, 8);
        }
      }, oks.ID = "workbench.action.toggleSidebarPosition", oks.LABEL = D(3035, null), rAt = oks, Ht(rAt), aks = class Dvu extends ln {
        constructor() {
          super({
            id: Dvu.ID,
            title: Dvu.LABEL,
            icon: yt.minimize,
            toggled: {
              condition: ft.equals(vTe.key, !0),
              title: D(3038, null),
              icon: yt.maximize
            },
            category: Zi.View,
            f1: !1,
            keybinding: {
              weight: 200,
              primary: dt.CtrlCmd | dt.Alt | Xe.KeyE
            },
            metadata: {
              description: D(3039, null)
            }
          });
        }
        async run(e, n) {
          const i = e.get(Td),
            r = e.get(kr),
            s = e.get(Dr),
            o = e.get(Zr);
          if (r.getWorkbenchState() === 1) return;
          const c = !(s.getContextKeyValue(vTe.key) === !0),
            u = n?.source ?? "keybinding";
          o.trackEvent("agent_layout.chat_size_toggle", {
            isMaximized: c,
            triggeredVia: u
          }), await i.toggleUnifiedMaximizeState();
        }
      }, aks.ID = "workbench.action.maximizeChatSize", aks.LABEL = xt(3112, "Maximize Chat Size"), TNi = aks, Ht(TNi), NNl = class lhy extends ln {
        constructor() {
          super({
            id: lhy.ID,
            title: xt(3113, "Toggle Inline Diffs"),
            category: Zi.View,
            f1: !0,
            metadata: {
              description: D(3040, null)
            }
          });
        }
        async run(e) {
          const n = e.get(RCe),
            i = n.getNoInlineDiffsSetting();
          n.setNoInlineDiffsSetting(!i);
        }
      }, NNl.ID = "workbench.action.toggleInlineDiffs", E2g = NNl, Ht(E2g), LNl = Xa("configure-layout-icon", yt.layout, D(3041, null)), Gi.appendMenuItem(Nt.LayoutControlMenu, {
        submenu: Nt.LayoutControlMenuSubmenu,
        title: D(3042, null),
        icon: LNl,
        group: "1_workbench_layout",
        when: ft.equals("config.workbench.layoutControl.type", "menu")
      }), ONl = class chy extends ln {
        constructor() {
          super({
            id: chy.ID,
            title: xt(3114, "Open Layout Settings Menu"),
            icon: yt.settings,
            f1: !1
          });
        }
        async run(e, n) {
          n && (n.preventDefault(), n.stopPropagation());
        }
      }, ONl.ID = "workbench.action.openLayoutSettingsMenu", ENi = ONl, Ht(ENi), FNl = class uhy extends ln {
        constructor() {
          super({
            id: uhy.ID,
            title: xt(3115, "Open Cursor Settings"),
            icon: yt.settingsGear,
            f1: !1
          });
        }
        async run(e) {
          await e.get(sr).executeCommand(hP);
        }
      }, FNl.ID = "workbench.action.openAgentLayoutQuickMenu", sAt = FNl, Ht(sAt), BNl = class dhy extends ln {
        constructor() {
          super({
            id: dhy.ID,
            title: xt(3116, "Switch Layout"),
            category: Zi.View,
            f1: !0,
            keybinding: {
              weight: 200,
              primary: dt.CtrlCmd | dt.Alt | Xe.Tab
            }
          });
        }
        async run(e) {
          const n = e.get(_n),
            i = e.get(Td),
            r = e.get(sr),
            s = e.get(yi),
            o = e.get(E$),
            a = e.get(Y_),
            l = e.get(mr);
          if (a.layoutSwitcherOpen.value) return;
          const c = Ut.document.createElement("div");
          Ut.document.body.appendChild(c);
          let u = !1;
          const d = async (p, f) => {
              u || (u = !0, p && f && (await s2g(f, i, r, s, o, l)), a.setLayoutSwitcherOpen(!1), h.dispose(), c.remove());
            },
            h = mC(() => Ie(MR0, {
              onClose: d
            }), c, n);
          a.setLayoutSwitcherOpen(!0);
        }
      }, BNl.ID = "workbench.action.openLayoutSwitcher", I2g = BNl, Ht(I2g), Gi.appendMenuItem(Nt.MenubarAppearanceMenu, {
        group: "3_workbench_layout_move",
        command: {
          id: rAt.ID,
          title: D(3043, null)
        },
        when: ft.notEquals("config.workbench.sideBar.location", "right"),
        order: 2
      }), Gi.appendMenuItem(Nt.MenubarAppearanceMenu, {
        group: "3_workbench_layout_move",
        command: {
          id: rAt.ID,
          title: D(3044, null)
        },
        when: ft.equals("config.workbench.sideBar.location", "right"),
        order: 2
      }), Ht(class extends ln {
        constructor() {
          super({
            id: "workbench.action.toggleEditorVisibility",
            title: {
              ...xt(3117, "Toggle Editor Area Visibility"),
              mnemonicTitle: D(3045, null)
            },
            category: Zi.View,
            f1: !0,
            toggled: _Cl,
            precondition: ft.and(FE.toNegated(), ft.or(_Ve.isEqualTo("center"), OIt.notEqualsTo("bottom")))
          });
        }
        async run(t) {
          const e = t.get(Td),
            n = t.get(zle),
            i = e.isVisible("workbench.parts.editor", Ut),
            r = e.isVisible("workbench.parts.panel");
          if (i && (await n.ensureChatVisibleOrCreate()), e.setPartHidden(i, "workbench.parts.editor", Ut), !i) {
            const s = e.isVisible("workbench.parts.panel");
            !r && s && e.setPartHidden(!0, "workbench.parts.panel");
          }
        }
      }), Gi.appendMenuItem(Nt.MenubarViewMenu, {
        group: "2_appearance",
        title: D(3046, null),
        submenu: Nt.MenubarAppearanceMenu,
        when: ft.notEquals(BA.key, !0),
        order: 1
      }), lks = class hhy extends ln {
        constructor() {
          super({
            id: hhy.ID,
            title: xt(3118, "Toggle Primary Side Bar Visibility"),
            precondition: FE.toNegated(),
            toggled: {
              condition: wMe,
              title: D(3048, null),
              mnemonicTitle: D(3049, null)
            },
            metadata: {
              description: D(3050, null)
            },
            category: Zi.View,
            f1: !0,
            keybinding: {
              weight: 200,
              when: FE.toNegated(),
              primary: dt.CtrlCmd | Xe.KeyB
            },
            menu: [{
              id: Nt.LayoutControlMenuSubmenu,
              group: "0_workbench_layout",
              order: 0
            }, {
              id: Nt.MenubarAppearanceMenu,
              group: "2_workbench_layout",
              order: 1
            }]
          });
        }
        run(e) {
          const n = e.get(Td);
          n.setPartHidden(n.isVisible("workbench.parts.sidebar"), "workbench.parts.sidebar");
        }
      }, lks.ID = "workbench.action.toggleSidebarVisibility", lks.LABEL = D(3047, null), OX = lks, Ht(OX), Gi.appendMenuItems([{
        id: Nt.ViewContainerTitleContext,
        item: {
          group: "3_workbench_layout_move",
          command: {
            id: OX.ID,
            title: D(3051, null)
          },
          when: ft.and(wMe, ft.equals("viewContainerLocation", hVt(0))),
          order: 2
        }
      }, {
        id: Nt.LayoutControlMenu,
        item: {
          group: "2_pane_toggles",
          command: {
            id: OX.ID,
            title: D(3052, null),
            icon: _Ni,
            toggled: {
              condition: wMe,
              icon: tKe
            }
          },
          when: ft.and(ft.or(ft.equals("config.workbench.layoutControl.type", "toggles"), ft.equals("config.workbench.layoutControl.type", "both")), jil),
          order: 0
        }
      }, {
        id: Nt.LayoutControlMenu,
        item: {
          group: "2_pane_toggles",
          command: {
            id: OX.ID,
            title: D(3053, null),
            icon: bNi,
            toggled: {
              condition: wMe,
              icon: nKe
            }
          },
          when: ft.and(ft.or(ft.equals("config.workbench.layoutControl.type", "toggles"), ft.equals("config.workbench.layoutControl.type", "both")), lss),
          order: 2
        }
      }, {
        id: Nt.LayoutControlMenu,
        item: {
          group: "2_pane_toggles",
          command: {
            id: V9e,
            title: D(3054, null),
            icon: _Ni,
            toggled: {
              condition: VEi,
              icon: tKe
            }
          },
          when: ft.and(ft.or(ft.equals("config.workbench.layoutControl.type", "toggles"), ft.equals("config.workbench.layoutControl.type", "both")), lss),
          order: 0
        }
      }, {
        id: Nt.LayoutControlMenu,
        item: {
          group: "2_pane_toggles",
          command: {
            id: V9e,
            title: D(3055, null),
            icon: bNi,
            toggled: {
              condition: VEi,
              icon: nKe
            }
          },
          when: ft.and(ft.or(ft.equals("config.workbench.layoutControl.type", "toggles"), ft.equals("config.workbench.layoutControl.type", "both")), jil),
          order: 2
        }
      }, {
        id: Nt.LayoutControlMenu,
        item: {
          group: "2_pane_toggles",
          command: {
            id: TNi.ID,
            title: D(3056, null),
            icon: yt.maximize,
            toggled: {
              condition: ft.equals(vTe.key, !0),
              icon: yt.minimize,
              title: D(3057, null)
            }
          },
          when: ft.and(ft.or(ft.equals("config.workbench.layoutControl.type", "toggles"), ft.equals("config.workbench.layoutControl.type", "both")), lss, Y4.notEqualsTo("empty")),
          order: 0
        }
      }, {
        id: Nt.LayoutControlMenu,
        item: {
          group: "6_workbench_toggles",
          command: {
            id: ENi.ID,
            title: D(3058, null),
            icon: yt.settings
          },
          when: ft.and(ft.or(ft.equals("config.workbench.layoutControl.type", "toggles"), ft.equals("config.workbench.layoutControl.type", "both"))),
          order: 7
        }
      }]), cks = class Lso extends ln {
        constructor() {
          super({
            id: Lso.ID,
            title: {
              ...xt(3119, "Toggle Status Bar Visibility"),
              mnemonicTitle: D(3059, null)
            },
            category: Zi.View,
            f1: !0,
            toggled: ft.equals("config.workbench.statusBar.visible", !0),
            menu: [{
              id: Nt.MenubarAppearanceMenu,
              group: "2_workbench_layout",
              order: 3
            }]
          });
        }
        async run(e) {
          const n = e.get(Td),
            i = e.get(fi),
            r = e.get(yi),
            o = !n.isVisible("workbench.parts.statusbar", Ut);
          return r.store($G.STATUS_BAR_VISIBLE, o, 1, 0), await i.updateValue(Lso.statusbarVisibleKey, o, 8), i.updateValue(Lso.statusbarVisibleKey, o);
        }
      }, cks.ID = "workbench.action.toggleStatusbarVisibility", cks.statusbarVisibleKey = "workbench.statusBar.visible", UNl = cks, Ht(UNl), yQt = class extends ln {
        constructor(t, e, n, i, r, s) {
          super({
            id: i,
            title: n,
            category: Zi.View,
            precondition: r,
            metadata: s ? {
              description: s
            } : void 0,
            f1: !0
          }), this.settingName = t, this.value = e;
        }
        run(t) {
          return t.get(fi).updateValue(this.settingName, this.value);
        }
      }, jNl = class phy extends yQt {
        constructor() {
          const e = ft.and(ft.equals("config.workbench.editor.showTabs", "none").negate(), Die.negate()),
            n = xt(3120, "Hide Editor Tabs");
          super("workbench.editor.showTabs", "none", n, phy.ID, e, xt(3121, "Hide Tab Bar"));
        }
      }, jNl.ID = "workbench.action.hideEditorTabs", $Nl = jNl, HNl = class mhy extends yQt {
        constructor() {
          const e = ft.and(ft.equals("config.zenMode.showTabs", "none").negate(), Die),
            n = xt(3122, "Hide Editor Tabs in Zen Mode");
          super("zenMode.showTabs", "none", n, mhy.ID, e, xt(3123, "Hide Tab Bar in Zen Mode"));
        }
      }, HNl.ID = "workbench.action.zenHideEditorTabs", WNl = HNl, GNl = class fhy extends yQt {
        constructor() {
          const e = ft.and(ft.equals("config.workbench.editor.showTabs", "multiple").negate(), Die.negate()),
            n = xt(3124, "Show Multiple Editor Tabs");
          super("workbench.editor.showTabs", "multiple", n, fhy.ID, e, xt(3125, "Show Tab Bar with multiple tabs"));
        }
      }, GNl.ID = "workbench.action.showMultipleEditorTabs", qNl = GNl, zNl = class ghy extends yQt {
        constructor() {
          const e = ft.and(ft.equals("config.zenMode.showTabs", "multiple").negate(), Die),
            n = xt(3126, "Show Multiple Editor Tabs in Zen Mode");
          super("zenMode.showTabs", "multiple", n, ghy.ID, e, xt(3127, "Show Tab Bar in Zen Mode"));
        }
      }, zNl.ID = "workbench.action.zenShowMultipleEditorTabs", VNl = zNl, KNl = class vhy extends yQt {
        constructor() {
          const e = ft.and(ft.equals("config.workbench.editor.showTabs", "single").negate(), Die.negate()),
            n = xt(3128, "Show Single Editor Tab");
          super("workbench.editor.showTabs", "single", n, vhy.ID, e, xt(3129, "Show Tab Bar with one Tab"));
        }
      }, KNl.ID = "workbench.action.showEditorTab", YNl = KNl, XNl = class _hy extends yQt {
        constructor() {
          const e = ft.and(ft.equals("config.zenMode.showTabs", "single").negate(), Die),
            n = xt(3130, "Show Single Editor Tab in Zen Mode");
          super("zenMode.showTabs", "single", n, _hy.ID, e, xt(3131, "Show Tab Bar in Zen Mode with one Tab"));
        }
      }, XNl.ID = "workbench.action.zenShowEditorTab", QNl = XNl, Ht($Nl), Ht(WNl), Ht(qNl), Ht(VNl), Ht(YNl), Ht(QNl), Gi.appendMenuItem(Nt.MenubarAppearanceMenu, {
        submenu: Nt.EditorTabsBarShowTabsSubmenu,
        title: D(3060, null),
        group: "3_workbench_layout_move",
        order: 10,
        when: Die.negate()
      }), Gi.appendMenuItem(Nt.MenubarAppearanceMenu, {
        submenu: Nt.EditorTabsBarShowTabsZenModeSubmenu,
        title: D(3061, null),
        group: "3_workbench_layout_move",
        order: 10,
        when: Die
      }), ZNl = class bhy extends ln {
        constructor() {
          super({
            id: bhy.ID,
            title: xt(3132, "Move Editor Actions to Title Bar"),
            category: Zi.View,
            precondition: ft.equals("config.workbench.editor.editorActionsLocation", "titleBar").negate(),
            metadata: {
              description: xt(3133, "Move Editor Actions from the tab bar to the title bar")
            },
            f1: !0
          });
        }
        run(e) {
          return e.get(fi).updateValue("workbench.editor.editorActionsLocation", "titleBar");
        }
      }, ZNl.ID = "workbench.action.editorActionsTitleBar", JNl = ZNl, Ht(JNl), eLl = class yhy extends ln {
        constructor() {
          super({
            id: yhy.ID,
            title: xt(3134, "Move Editor Actions to Tab Bar"),
            category: Zi.View,
            precondition: ft.and(ft.equals("config.workbench.editor.editorActionsLocation", "default").negate(), ft.equals("config.workbench.editor.showTabs", "none").negate()),
            metadata: {
              description: xt(3135, "Move Editor Actions from the title bar to the tab bar")
            },
            f1: !0
          });
        }
        run(e) {
          return e.get(fi).updateValue("workbench.editor.editorActionsLocation", "default");
        }
      }, eLl.ID = "workbench.action.editorActionsDefault", tLl = eLl, Ht(tLl), nLl = class Shy extends ln {
        constructor() {
          super({
            id: Shy.ID,
            title: xt(3136, "Hide Editor Actions"),
            category: Zi.View,
            precondition: ft.equals("config.workbench.editor.editorActionsLocation", "hidden").negate(),
            metadata: {
              description: xt(3137, "Hide Editor Actions in the tab and title bar")
            },
            f1: !0
          });
        }
        run(e) {
          return e.get(fi).updateValue("workbench.editor.editorActionsLocation", "hidden");
        }
      }, nLl.ID = "workbench.action.hideEditorActions", iLl = nLl, Ht(iLl), rLl = class khy extends ln {
        constructor() {
          super({
            id: khy.ID,
            title: xt(3138, "Show Editor Actions"),
            category: Zi.View,
            precondition: ft.equals("config.workbench.editor.editorActionsLocation", "hidden"),
            metadata: {
              description: xt(3139, "Make Editor Actions visible.")
            },
            f1: !0
          });
        }
        run(e) {
          return e.get(fi).updateValue("workbench.editor.editorActionsLocation", "default");
        }
      }, rLl.ID = "workbench.action.showEditorActions", x2g = rLl, Ht(x2g), Gi.appendMenuItem(Nt.MenubarAppearanceMenu, {
        submenu: Nt.EditorActionsPositionSubmenu,
        title: D(3062, null),
        group: "3_workbench_layout_move",
        order: 11
      }), sLl = class why extends ln {
        constructor() {
          super({
            id: why.ID,
            title: xt(3140, "Configure Tabs"),
            category: Zi.View
          });
        }
        run(e) {
          e.get(xy).openSettings({
            jsonEditor: !1,
            query: "workbench.editor tab"
          });
        }
      }, sLl.ID = "workbench.action.configureEditorTabs", oLl = sLl, Ht(oLl), aLl = class Chy extends ln {
        constructor() {
          super({
            id: Chy.ID,
            title: xt(3141, "Configure Editors"),
            category: Zi.View
          });
        }
        run(e) {
          e.get(xy).openSettings({
            jsonEditor: !1,
            query: "workbench.editor"
          });
        }
      }, aLl.ID = "workbench.action.configureEditor", lLl = aLl, Ht(lLl), Ht(class extends ln {
        constructor() {
          super({
            id: "workbench.action.toggleSeparatePinnedEditorTabs",
            title: xt(3142, "Separate Pinned Editor Tabs"),
            category: Zi.View,
            precondition: ft.equals("config.workbench.editor.showTabs", "multiple"),
            metadata: {
              description: xt(3143, "Toggle whether pinned editor tabs are shown on a separate row above unpinned tabs.")
            },
            f1: !0
          });
        }
        run(t) {
          const e = t.get(fi),
            i = !e.getValue("workbench.editor.pinnedTabsOnSeparateRow");
          return e.updateValue("workbench.editor.pinnedTabsOnSeparateRow", i);
        }
      }), Ht(class extends ln {
        constructor() {
          super({
            id: "workbench.action.toggleZenMode",
            title: {
              ...xt(3144, "Toggle Zen Mode"),
              mnemonicTitle: D(3063, null)
            },
            precondition: FE.toNegated(),
            category: Zi.View,
            f1: !0,
            keybinding: {
              weight: 200,
              primary: Xl(wf, Xe.KeyZ),
              mac: {
                primary: Xl(ag, Xe.KeyZ)
              }
            },
            toggled: Die,
            menu: [{
              id: Nt.MenubarAppearanceMenu,
              group: "1_toggle_view",
              order: 2
            }]
          });
        }
        run(t) {
          return t.get(Td).toggleZenMode();
        }
      }), Ga.registerCommandAndKeybindingRule({
        id: "workbench.action.exitZenMode",
        weight: -900,
        handler(t) {
          const e = t.get(Td),
            n = t.get(Dr);
          Die.getValue(n) && e.toggleZenMode();
        },
        when: Die,
        primary: Xl(Xe.Escape, Xe.Escape)
      }), La || n_) {
        Ht(class extends ln {
          constructor() {
            super({
              id: "workbench.action.toggleMenuBar",
              title: {
                ...xt(3145, "Toggle Menu Bar"),
                mnemonicTitle: D(3064, null)
              },
              category: Zi.View,
              f1: !0,
              toggled: ft.and(uZ.toNegated(), ft.notEquals("config.window.menuBarVisibility", "hidden"), ft.notEquals("config.window.menuBarVisibility", "toggle"), ft.notEquals("config.window.menuBarVisibility", "compact")),
              menu: [{
                id: Nt.MenubarAppearanceMenu,
                group: "2_workbench_layout",
                order: 0
              }]
            });
          }
          run(e) {
            return e.get(Td).toggleMenuBar();
          }
        });
        for (const t of [Nt.TitleBarContext, Nt.TitleBarTitleContext]) Gi.appendMenuItem(t, {
          command: {
            id: "workbench.action.toggleMenuBar",
            title: D(3065, null),
            toggled: ft.and(uZ.toNegated(), ft.notEquals("config.window.menuBarVisibility", "hidden"), ft.notEquals("config.window.menuBarVisibility", "toggle"), ft.notEquals("config.window.menuBarVisibility", "compact"))
          },
          when: ft.and(FE.toNegated(), ft.notEquals(QPn.key, "native"), KPi.negate()),
          group: "2_config",
          order: 0
        });
      }
      Ht(class extends ln {
        constructor() {
          super({
            id: "workbench.action.resetViewLocations",
            title: xt(3146, "Reset View Locations"),
            category: Zi.View,
            f1: !0
          });
        }
        run(t) {
          return t.get(KS).reset();
        }
      }), Ht(class extends ln {
        constructor() {
          super({
            id: "workbench.action.moveView",
            title: xt(3147, "Move View"),
            category: Zi.View,
            f1: !0
          });
        }
        async run(t) {
          const e = t.get(KS),
            n = t.get(_n),
            i = t.get(Pl),
            r = t.get(Dr),
            s = t.get(jO),
            o = s7.getValue(r);
          let a;
          if (o && e.getViewDescriptorById(o)?.canMoveView && (a = o), a = await this.getView(i, e, s, a), !a) return;
          const l = new cLl();
          n.invokeFunction(c => l.run(c, a));
        }
        getViewItems(t, e) {
          const n = [];
          return e.getVisiblePaneCompositeIds(0).forEach(o => {
            const a = t.getViewContainerById(o),
              l = t.getViewContainerModel(a);
            let c = !1;
            l.visibleViewDescriptors.forEach(u => {
              u.canMoveView && (c || (n.push({
                type: "separator",
                label: D(3066, null, l.title)
              }), c = !0), n.push({
                id: u.id,
                label: u.name.value
              }));
            });
          }), e.getPinnedPaneCompositeIds(1).forEach(o => {
            const a = t.getViewContainerById(o),
              l = t.getViewContainerModel(a);
            let c = !1;
            l.visibleViewDescriptors.forEach(u => {
              u.canMoveView && (c || (n.push({
                type: "separator",
                label: D(3067, null, l.title)
              }), c = !0), n.push({
                id: u.id,
                label: u.name.value
              }));
            });
          }), e.getPinnedPaneCompositeIds(2).forEach(o => {
            const a = t.getViewContainerById(o),
              l = t.getViewContainerModel(a);
            let c = !1;
            l.visibleViewDescriptors.forEach(u => {
              u.canMoveView && (c || (n.push({
                type: "separator",
                label: D(3068, null, l.title)
              }), c = !0), n.push({
                id: u.id,
                label: u.name.value
              }));
            });
          }), n;
        }
        async getView(t, e, n, i) {
          const r = new Pt(),
            s = r.add(t.createQuickPick({
              useSeparators: !0
            }));
          return s.placeholder = D(3069, null), s.items = this.getViewItems(e, n), s.selectedItems = s.items.filter(o => o.id === i), new Promise((o, a) => {
            r.add(s.onDidAccept(() => {
              const l = s.selectedItems[0];
              l.id ? o(l.id) : a(), s.hide();
            })), r.add(s.onDidHide(() => {
              r.dispose(), a();
            })), s.show();
          });
        }
      }), cLl = class extends ln {
        constructor() {
          super({
            id: "workbench.action.moveFocusedView",
            title: xt(3148, "Move Focused View"),
            category: Zi.View,
            precondition: s7.notEqualsTo(""),
            f1: !0
          });
        }
        run(t, e) {
          const n = t.get(KS),
            i = t.get(bb),
            r = t.get(Pl),
            s = t.get(Dr),
            o = t.get(ud),
            a = t.get(jO),
            l = e || s7.getValue(s);
          if (l === void 0 || l.trim() === "") {
            o.error(D(3070, null));
            return;
          }
          const c = n.getViewDescriptorById(l);
          if (!c || !c.canMoveView) {
            o.error(D(3071, null));
            return;
          }
          const u = new Pt(),
            d = u.add(r.createQuickPick({
              useSeparators: !0
            }));
          d.placeholder = D(3072, null), d.title = D(3073, null, c.name.value);
          const h = [],
            p = n.getViewContainerByViewId(l),
            f = n.getViewLocationById(l),
            g = n.getViewContainerModel(p).allViewDescriptors.length === 1;
          g && f === 1 || h.push({
            id: "_.panel.newcontainer",
            label: D(3074, null)
          }), g && f === 0 || h.push({
            id: "_.sidebar.newcontainer",
            label: D(3075, null)
          }), g && f === 2 || h.push({
            id: "_.auxiliarybar.newcontainer",
            label: D(3076, null)
          }), h.push({
            type: "separator",
            label: D(3077, null)
          });
          const _ = a.getVisiblePaneCompositeIds(0);
          h.push(..._.filter(S => S === n.getViewContainerByViewId(l).id ? !1 : !n.getViewContainerById(S).rejectAddedViews).map(S => ({
            id: S,
            label: n.getViewContainerModel(n.getViewContainerById(S)).title
          }))), h.push({
            type: "separator",
            label: D(3078, null)
          });
          const b = a.getPinnedPaneCompositeIds(1);
          h.push(...b.filter(S => S === n.getViewContainerByViewId(l).id ? !1 : !n.getViewContainerById(S).rejectAddedViews).map(S => ({
            id: S,
            label: n.getViewContainerModel(n.getViewContainerById(S)).title
          }))), h.push({
            type: "separator",
            label: D(3079, null)
          });
          const y = a.getPinnedPaneCompositeIds(2);
          h.push(...y.filter(S => S === n.getViewContainerByViewId(l).id ? !1 : !n.getViewContainerById(S).rejectAddedViews).map(S => ({
            id: S,
            label: n.getViewContainerModel(n.getViewContainerById(S)).title
          }))), d.items = h, u.add(d.onDidAccept(() => {
            const S = d.selectedItems[0];
            S.id === "_.panel.newcontainer" ? (n.moveViewToLocation(c, 1, this.desc.id), i.openView(l, !0)) : S.id === "_.sidebar.newcontainer" ? (n.moveViewToLocation(c, 0, this.desc.id), i.openView(l, !0)) : S.id === "_.auxiliarybar.newcontainer" ? (n.moveViewToLocation(c, 2, this.desc.id), i.openView(l, !0)) : S.id && (n.moveViewsToContainer([c], n.getViewContainerById(S.id), void 0, this.desc.id), i.openView(l, !0)), d.hide();
          })), u.add(d.onDidHide(() => u.dispose())), d.show();
        }
      }, Ht(cLl), Ht(class extends ln {
        constructor() {
          super({
            id: "workbench.action.resetFocusedViewLocation",
            title: xt(3149, "Reset Focused View Location"),
            category: Zi.View,
            f1: !0,
            precondition: s7.notEqualsTo("")
          });
        }
        run(t) {
          const e = t.get(KS),
            n = t.get(Dr),
            i = t.get(ud),
            r = t.get(bb),
            s = s7.getValue(n);
          let o = null;
          if (s !== void 0 && s.trim() !== "" && (o = e.getViewDescriptorById(s)), !o) {
            i.error(D(3080, null));
            return;
          }
          const a = e.getDefaultContainerById(o.id);
          !a || a === e.getViewContainerByViewId(o.id) || (e.moveViewsToContainer([o], a, void 0, this.desc.id), r.openView(o.id, !0));
        }
      }), Vle = class extends ln {
        resizePart(t, e, n, i) {
          let r;
          if (i === void 0) {
            const s = n.hasFocus("workbench.parts.editor"),
              o = n.hasFocus("workbench.parts.sidebar"),
              a = n.hasFocus("workbench.parts.panel"),
              l = n.hasFocus("workbench.parts.auxiliarybar");
            o ? r = "workbench.parts.sidebar" : a ? r = "workbench.parts.panel" : s ? r = "workbench.parts.editor" : l && (r = "workbench.parts.auxiliarybar");
          } else r = i;
          r && n.resizePart(r, t, e);
        }
      }, Vle.RESIZE_INCREMENT = 60, A2g = class extends Vle {
        constructor() {
          super({
            id: "workbench.action.increaseViewSize",
            title: xt(3150, "Increase Current View Size"),
            f1: !0,
            precondition: FE.toNegated()
          });
        }
        run(t) {
          this.resizePart(Vle.RESIZE_INCREMENT, Vle.RESIZE_INCREMENT, t.get(Td));
        }
      }, R2g = class extends Vle {
        constructor() {
          super({
            id: "workbench.action.increaseViewWidth",
            title: xt(3151, "Increase Editor Width"),
            f1: !0,
            precondition: FE.toNegated()
          });
        }
        run(t) {
          this.resizePart(Vle.RESIZE_INCREMENT, 0, t.get(Td), "workbench.parts.editor");
        }
      }, P2g = class extends Vle {
        constructor() {
          super({
            id: "workbench.action.increaseViewHeight",
            title: xt(3152, "Increase Editor Height"),
            f1: !0,
            precondition: FE.toNegated()
          });
        }
        run(t) {
          this.resizePart(0, Vle.RESIZE_INCREMENT, t.get(Td), "workbench.parts.editor");
        }
      }, M2g = class extends Vle {
        constructor() {
          super({
            id: "workbench.action.decreaseViewSize",
            title: xt(3153, "Decrease Current View Size"),
            f1: !0,
            precondition: FE.toNegated()
          });
        }
        run(t) {
          this.resizePart(-Vle.RESIZE_INCREMENT, -Vle.RESIZE_INCREMENT, t.get(Td));
        }
      }, D2g = class extends Vle {
        constructor() {
          super({
            id: "workbench.action.decreaseViewWidth",
            title: xt(3154, "Decrease Editor Width"),
            f1: !0,
            precondition: FE.toNegated()
          });
        }
        run(t) {
          this.resizePart(-Vle.RESIZE_INCREMENT, 0, t.get(Td), "workbench.parts.editor");
        }
      }, N2g = class extends Vle {
        constructor() {
          super({
            id: "workbench.action.decreaseViewHeight",
            title: xt(3155, "Decrease Editor Height"),
            f1: !0,
            precondition: FE.toNegated()
          });
        }
        run(t) {
          this.resizePart(0, -Vle.RESIZE_INCREMENT, t.get(Td), "workbench.parts.editor");
        }
      }, Ht(A2g), Ht(R2g), Ht(P2g), Ht(M2g), Ht(D2g), Ht(N2g), Ht(class extends ln {
        constructor() {
          super({
            id: "workbench.action.alignQuickInputTop",
            title: xt(3156, "Align Quick Input Top"),
            f1: !1
          });
        }
        run(e) {
          e.get(Pl).setAlignment("top");
        }
      }), Ht(class extends ln {
        constructor() {
          super({
            id: "workbench.action.alignQuickInputCenter",
            title: xt(3157, "Align Quick Input Center"),
            f1: !1
          });
        }
        run(e) {
          e.get(Pl).setAlignment("center");
        }
      }), u3n = (t, e, n, i) => ({
        id: t,
        active: e,
        label: n,
        visualIcon: i,
        activeIcon: yt.eye,
        inactiveIcon: yt.eyeClosed,
        activeAriaLabel: D(3081, null),
        inactiveAriaLabel: D(3082, null),
        useButtons: !0
      }), YMe = (t, e, n, i) => ({
        id: t,
        active: e,
        label: n,
        visualIcon: i,
        activeIcon: yt.check,
        activeAriaLabel: D(3083, null),
        useButtons: !1
      }), L2g = ft.and(uZ.toNegated(), ft.notEquals("config.window.menuBarVisibility", "hidden"), ft.notEquals("config.window.menuBarVisibility", "toggle"), ft.notEquals("config.window.menuBarVisibility", "compact")), INi = [], (!vr || !vw) && INi.push(u3n("workbench.action.toggleMenuBar", L2g, D(3084, null), p2g)), INi.push(u3n(OX.ID, wMe, D(3085, null), {
        whenA: ft.equals("config.workbench.sideBar.location", "left"),
        iconA: tKe,
        iconB: nKe
      }), u3n(bQt.ID, Vlt, D(3086, null), {
        whenA: ft.equals("config.workbench.sideBar.location", "left"),
        iconA: nKe,
        iconB: tKe
      }), u3n(_Qt.ID, FIt, D(3087, null), m2g), u3n(UNl.ID, ft.equals("config.workbench.statusBar.visible", !0), D(3088, null), f2g)), uLl = [YMe(DNl.ID, ft.equals("config.workbench.sideBar.location", "left"), D(3089, null), tKe), YMe(PNl.ID, ft.equals("config.workbench.sideBar.location", "right"), D(3090, null), nKe)], dLl = [YMe("workbench.action.alignPanelLeft", _Ve.isEqualTo("left"), D(3091, null), g2g), YMe("workbench.action.alignPanelRight", _Ve.isEqualTo("right"), D(3092, null), v2g), YMe("workbench.action.alignPanelCenter", _Ve.isEqualTo("center"), D(3093, null), _2g), YMe("workbench.action.alignPanelJustify", _Ve.isEqualTo("justify"), D(3094, null), b2g)], hLl = [YMe("workbench.action.alignQuickInputTop", KSs.isEqualTo("top"), D(3095, null), y2g), YMe("workbench.action.alignQuickInputCenter", KSs.isEqualTo("center"), D(3096, null), S2g)], pLl = [YMe("workbench.action.toggleFullScreen", KPi, D(3097, null), k2g), YMe("workbench.action.toggleZenMode", Die, D(3098, null), C2g), YMe("workbench.action.toggleCenteredLayout", Mgs, D(3099, null), w2g)], mLl = new Set();
      for (const {
        active: t
      } of [...INi, ...uLl, ...dLl, ...hLl, ...pLl]) for (const e of t.keys()) mLl.add(e);
      Ht(class extends ln {
        constructor() {
          super({
            id: "workbench.action.customizeLayout",
            title: xt(3158, "Customize Layout..."),
            f1: !0,
            icon: LNl,
            menu: [{
              id: Nt.LayoutControlMenuSubmenu,
              group: "z_end"
            }]
          });
        }
        getItems(e, n) {
          const i = r => {
            const s = r.active.evaluate(e.getContext(null));
            let o = r.useButtons ? r.label : r.label + (s && r.activeIcon ? ` $(${r.activeIcon.id})` : !s && r.inactiveIcon ? ` $(${r.inactiveIcon.id})` : "");
            const a = r.label + (s && r.activeAriaLabel ? ` (${r.activeAriaLabel})` : !s && r.inactiveAriaLabel ? ` (${r.inactiveAriaLabel})` : "");
            if (r.visualIcon) {
              let c = r.visualIcon;
              GR0(c) && (c = c.whenA.evaluate(e.getContext(null)) ? c.iconA : c.iconB), o = `$(${c.id}) ${o}`;
            }
            const l = s ? r.activeIcon : r.inactiveIcon;
            return {
              type: "item",
              id: r.id,
              label: o,
              ariaLabel: a,
              keybinding: n.lookupKeybinding(r.id, e),
              buttons: r.useButtons ? [{
                alwaysVisible: !1,
                tooltip: a,
                iconClass: l ? ni.asClassName(l) : void 0
              }] : void 0
            };
          };
          return [{
            type: "separator",
            label: D(3100, null)
          }, ...INi.map(i), {
            type: "separator",
            label: D(3101, null)
          }, ...uLl.map(i), {
            type: "separator",
            label: D(3102, null)
          }, ...dLl.map(i), {
            type: "separator",
            label: D(3103, null)
          }, ...hLl.map(i), {
            type: "separator",
            label: D(3104, null)
          }, ...pLl.map(i)];
        }
        run(e) {
          if (this._currentQuickPick) {
            this._currentQuickPick.hide();
            return;
          }
          const n = e.get(fi),
            i = e.get(Dr),
            r = e.get(sr),
            s = e.get(Pl),
            o = e.get(Nl),
            a = new Pt(),
            l = a.add(s.createQuickPick({
              useSeparators: !0
            }));
          this._currentQuickPick = l, l.items = this.getItems(i, o), l.ignoreFocusOut = !0, l.hideInput = !0, l.title = D(3105, null);
          const c = {
              alwaysVisible: !0,
              iconClass: ni.asClassName(yt.close),
              tooltip: D(3106, null)
            },
            u = {
              alwaysVisible: !0,
              iconClass: ni.asClassName(yt.discard),
              tooltip: D(3107, null)
            };
          l.buttons = [u, c];
          let d;
          a.add(i.onDidChangeContext(h => {
            h.affectsSome(mLl) && (l.items = this.getItems(i, o), d && (l.activeItems = l.items.filter(p => p.id === d?.id)), setTimeout(() => s.focus(), 0));
          })), a.add(l.onDidAccept(() => {
            l.selectedItems.length && (d = l.selectedItems[0], r.executeCommand(d.id));
          })), a.add(l.onDidTriggerItemButton(h => {
            h.item && (d = h.item, r.executeCommand(d.id));
          })), a.add(l.onDidTriggerButton(h => {
            if (h === c) l.hide();else if (h === u) {
              const p = f => {
                const g = n.inspect(f);
                n.updateValue(f, g.defaultValue);
              };
              p("workbench.activityBar.location"), p("workbench.sideBar.location"), p("workbench.statusBar.visible"), p("workbench.panel.defaultLocation"), (!vr || !vw) && p("window.menuBarVisibility"), r.executeCommand("workbench.action.alignPanelCenter"), r.executeCommand("workbench.action.alignQuickInputTop");
            }
          })), a.add(l.onDidHide(() => {
            l.dispose();
          })), a.add(l.onDispose(() => {
            this._currentQuickPick = void 0, a.dispose();
          })), l.show();
        }
      });
    }
  });