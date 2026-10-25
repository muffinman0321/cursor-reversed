Bna.ID = "workbench.action.toggleSidebarVisibility", Bna.LABEL = k(3047, null);
var fj = Bna;
Ye(fj), Fn.appendMenuItems([{
  id: Le.ViewContainerTitleContext,
  item: {
    group: "3_workbench_layout_move",
    command: {
      id: fj.ID,
      title: k(3051, null)
    },
    when: he.and(xye, he.equals("viewContainerLocation", Unt(0))),
    order: 2
  }
}, {
  id: Le.LayoutControlMenu,
  item: {
    group: "2_pane_toggles",
    command: {
      id: fj.ID,
      title: k(3052, null),
      icon: Cyr,
      toggled: {
        condition: xye,
        icon: wWe
      }
    },
    when: he.and(he.or(he.equals("config.workbench.layoutControl.type", "toggles"), he.equals("config.workbench.layoutControl.type", "both")), zSo),
    order: 0
  }
}, {
  id: Le.LayoutControlMenu,
  item: {
    group: "2_pane_toggles",
    command: {
      id: fj.ID,
      title: k(3053, null),
      icon: Tyr,
      toggled: {
        condition: xye,
        icon: CWe
      }
    },
    when: he.and(he.or(he.equals("config.workbench.layoutControl.type", "toggles"), he.equals("config.workbench.layoutControl.type", "both")), JZi),
    order: 2
  }
}, {
  id: Le.LayoutControlMenu,
  item: {
    group: "2_pane_toggles",
    command: {
      id: yOe,
      title: k(3054, null),
      icon: Cyr,
      toggled: {
        condition: wBn,
        icon: wWe
      }
    },
    when: he.and(he.or(he.equals("config.workbench.layoutControl.type", "toggles"), he.equals("config.workbench.layoutControl.type", "both")), JZi),
    order: 0
  }
}, {
  id: Le.LayoutControlMenu,
  item: {
    group: "2_pane_toggles",
    command: {
      id: yOe,
      title: k(3055, null),
      icon: Tyr,
      toggled: {
        condition: wBn,
        icon: CWe
      }
    },
    when: he.and(he.or(he.equals("config.workbench.layoutControl.type", "toggles"), he.equals("config.workbench.layoutControl.type", "both")), zSo),
    order: 2
  }
}, {
  id: Le.LayoutControlMenu,
  item: {
    group: "2_pane_toggles",
    command: {
      id: xyr.ID,
      title: k(3056, null),
      icon: Oe.maximize,
      toggled: {
        condition: he.equals(ype.key, !0),
        icon: Oe.minimize,
        title: k(3057, null)
      }
    },
    when: he.and(he.or(he.equals("config.workbench.layoutControl.type", "toggles"), he.equals("config.workbench.layoutControl.type", "both")), JZi, Ry.notEqualsTo("empty")),
    order: 0
  }
}, {
  id: Le.LayoutControlMenu,
  item: {
    group: "6_workbench_toggles",
    command: {
      id: Ayr.ID,
      title: k(3058, null),
      icon: Oe.settings
    },
    when: he.and(he.or(he.equals("config.workbench.layoutControl.type", "toggles"), he.equals("config.workbench.layoutControl.type", "both"))),
    order: 7
  }
}]);
var Una = class iLr extends vt {
  constructor() {
    super({
      id: iLr.ID,
      title: {
        ...De(3119, "Toggle Status Bar Visibility"),
        mnemonicTitle: k(3059, null)
      },
      category: Kn.View,
      f1: !0,
      toggled: he.equals("config.workbench.statusBar.visible", !0),
      menu: [{
        id: Le.MenubarAppearanceMenu,
        group: "2_workbench_layout",
        order: 3
      }]
    });
  }
  async run(t) {
    const n = t.get(Vc),
      i = t.get(qt),
      r = t.get(_n),
      o = !n.isVisible("workbench.parts.statusbar", rn);
    return r.store(r7.STATUS_BAR_VISIBLE, o, 1, 0), await i.updateValue(iLr.statusbarVisibleKey, o, 8), i.updateValue(iLr.statusbarVisibleKey, o);
  }
};
Una.ID = "workbench.action.toggleStatusbarVisibility", Una.statusbarVisibleKey = "workbench.statusBar.visible";
var Ryr = Una;
Ye(Ryr);
var YJt = class extends vt {
    constructor(e, t, n, i, r, s) {
      super({
        id: i,
        title: n,
        category: Kn.View,
        precondition: r,
        metadata: s ? {
          description: s
        } : void 0,
        f1: !0
      }), this.settingName = e, this.value = t;
    }
    run(e) {
      return e.get(qt).updateValue(this.settingName, this.value);
    }
  },
  Rjp = class fJm extends YJt {
    constructor() {
      const t = he.and(he.equals("config.workbench.editor.showTabs", "none").negate(), Tz.negate()),
        n = De(3120, "Hide Editor Tabs");
      super("workbench.editor.showTabs", "none", n, fJm.ID, t, De(3121, "Hide Tab Bar"));
    }
  };
Rjp.ID = "workbench.action.hideEditorTabs";
var Mjp = Rjp,
  Djp = class vJm extends YJt {
    constructor() {
      const t = he.and(he.equals("config.zenMode.showTabs", "none").negate(), Tz),
        n = De(3122, "Hide Editor Tabs in Zen Mode");
      super("zenMode.showTabs", "none", n, vJm.ID, t, De(3123, "Hide Tab Bar in Zen Mode"));
    }
  };
Djp.ID = "workbench.action.zenHideEditorTabs";
var Pjp = Djp,
  Ljp = class _Jm extends YJt {
    constructor() {
      const t = he.and(he.equals("config.workbench.editor.showTabs", "multiple").negate(), Tz.negate()),
        n = De(3124, "Show Multiple Editor Tabs");
      super("workbench.editor.showTabs", "multiple", n, _Jm.ID, t, De(3125, "Show Tab Bar with multiple tabs"));
    }
  };
Ljp.ID = "workbench.action.showMultipleEditorTabs";
var Njp = Ljp,
  Ojp = class bJm extends YJt {
    constructor() {
      const t = he.and(he.equals("config.zenMode.showTabs", "multiple").negate(), Tz),
        n = De(3126, "Show Multiple Editor Tabs in Zen Mode");
      super("zenMode.showTabs", "multiple", n, bJm.ID, t, De(3127, "Show Tab Bar in Zen Mode"));
    }
  };
Ojp.ID = "workbench.action.zenShowMultipleEditorTabs";
var Fjp = Ojp,
  Bjp = class yJm extends YJt {
    constructor() {
      const t = he.and(he.equals("config.workbench.editor.showTabs", "single").negate(), Tz.negate()),
        n = De(3128, "Show Single Editor Tab");
      super("workbench.editor.showTabs", "single", n, yJm.ID, t, De(3129, "Show Tab Bar with one Tab"));
    }
  };
Bjp.ID = "workbench.action.showEditorTab";
var Ujp = Bjp,
  $jp = class SJm extends YJt {
    constructor() {
      const t = he.and(he.equals("config.zenMode.showTabs", "single").negate(), Tz),
        n = De(3130, "Show Single Editor Tab in Zen Mode");
      super("zenMode.showTabs", "single", n, SJm.ID, t, De(3131, "Show Tab Bar in Zen Mode with one Tab"));
    }
  };
$jp.ID = "workbench.action.zenShowEditorTab";
var Hjp = $jp;
Ye(Mjp), Ye(Pjp), Ye(Njp), Ye(Fjp), Ye(Ujp), Ye(Hjp), Fn.appendMenuItem(Le.MenubarAppearanceMenu, {
  submenu: Le.EditorTabsBarShowTabsSubmenu,
  title: k(3060, null),
  group: "3_workbench_layout_move",
  order: 10,
  when: Tz.negate()
}), Fn.appendMenuItem(Le.MenubarAppearanceMenu, {
  submenu: Le.EditorTabsBarShowTabsZenModeSubmenu,
  title: k(3061, null),
  group: "3_workbench_layout_move",
  order: 10,
  when: Tz
});
var Wjp = class kJm extends vt {
  constructor() {
    super({
      id: kJm.ID,
      title: De(3132, "Move Editor Actions to Title Bar"),
      category: Kn.View,
      precondition: he.equals("config.workbench.editor.editorActionsLocation", "titleBar").negate(),
      metadata: {
        description: De(3133, "Move Editor Actions from the tab bar to the title bar")
      },
      f1: !0
    });
  }
  run(t) {
    return t.get(qt).updateValue("workbench.editor.editorActionsLocation", "titleBar");
  }
};
Wjp.ID = "workbench.action.editorActionsTitleBar";
var Gjp = Wjp;
Ye(Gjp);
var jjp = class wJm extends vt {
  constructor() {
    super({
      id: wJm.ID,
      title: De(3134, "Move Editor Actions to Tab Bar"),
      category: Kn.View,
      precondition: he.and(he.equals("config.workbench.editor.editorActionsLocation", "default").negate(), he.equals("config.workbench.editor.showTabs", "none").negate()),
      metadata: {
        description: De(3135, "Move Editor Actions from the title bar to the tab bar")
      },
      f1: !0
    });
  }
  run(t) {
    return t.get(qt).updateValue("workbench.editor.editorActionsLocation", "default");
  }
};
jjp.ID = "workbench.action.editorActionsDefault";
var Vjp = jjp;
Ye(Vjp);
var qjp = class CJm extends vt {
  constructor() {
    super({
      id: CJm.ID,
      title: De(3136, "Hide Editor Actions"),
      category: Kn.View,
      precondition: he.equals("config.workbench.editor.editorActionsLocation", "hidden").negate(),
      metadata: {
        description: De(3137, "Hide Editor Actions in the tab and title bar")
      },
      f1: !0
    });
  }
  run(t) {
    return t.get(qt).updateValue("workbench.editor.editorActionsLocation", "hidden");
  }
};
qjp.ID = "workbench.action.hideEditorActions";
var zjp = qjp;
Ye(zjp);
var Kjp = class TJm extends vt {
  constructor() {
    super({
      id: TJm.ID,
      title: De(3138, "Show Editor Actions"),
      category: Kn.View,
      precondition: he.equals("config.workbench.editor.editorActionsLocation", "hidden"),
      metadata: {
        description: De(3139, "Make Editor Actions visible.")
      },
      f1: !0
    });
  }
  run(t) {
    return t.get(qt).updateValue("workbench.editor.editorActionsLocation", "default");
  }
};
Kjp.ID = "workbench.action.showEditorActions";
var tDy = Kjp;
Ye(tDy), Fn.appendMenuItem(Le.MenubarAppearanceMenu, {
  submenu: Le.EditorActionsPositionSubmenu,
  title: k(3062, null),
  group: "3_workbench_layout_move",
  order: 11
});
var Yjp = class EJm extends vt {
  constructor() {
    super({
      id: EJm.ID,
      title: De(3140, "Configure Tabs"),
      category: Kn.View
    });
  }
  run(t) {
    t.get(sg).openSettings({
      jsonEditor: !1,
      query: "workbench.editor tab"
    });
  }
};
Yjp.ID = "workbench.action.configureEditorTabs";
var Xjp = Yjp;
Ye(Xjp);
var Zjp = class IJm extends vt {
  constructor() {
    super({
      id: IJm.ID,
      title: De(3141, "Configure Editors"),
      category: Kn.View
    });
  }
  run(t) {
    t.get(sg).openSettings({
      jsonEditor: !1,
      query: "workbench.editor"
    });
  }
};
Zjp.ID = "workbench.action.configureEditor";
var Qjp = Zjp;
if (Ye(Qjp), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.toggleSeparatePinnedEditorTabs",
      title: De(3142, "Separate Pinned Editor Tabs"),
      category: Kn.View,
      precondition: he.equals("config.workbench.editor.showTabs", "multiple"),
      metadata: {
        description: De(3143, "Toggle whether pinned editor tabs are shown on a separate row above unpinned tabs.")
      },
      f1: !0
    });
  }
  run(e) {
    const t = e.get(qt),
      i = !t.getValue("workbench.editor.pinnedTabsOnSeparateRow");
    return t.updateValue("workbench.editor.pinnedTabsOnSeparateRow", i);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.toggleZenMode",
      title: {
        ...De(3144, "Toggle Zen Mode"),
        mnemonicTitle: k(3063, null)
      },
      precondition: _T.toNegated(),
      category: Kn.View,
      f1: !0,
      keybinding: {
        weight: 200,
        primary: Js(Pd, ve.KeyZ),
        mac: {
          primary: Js(Th, ve.KeyZ)
        }
      },
      toggled: Tz,
      menu: [{
        id: Le.MenubarAppearanceMenu,
        group: "1_toggle_view",
        order: 2
      }]
    });
  }
  run(e) {
    return e.get(Vc).toggleZenMode();
  }
}), rs.registerCommandAndKeybindingRule({
  id: "workbench.action.exitZenMode",
  weight: -900,
  handler(e) {
    const t = e.get(Vc),
      n = e.get(Tn);
    Tz.getValue(n) && t.toggleZenMode();
  },
  when: Tz,
  primary: Js(ve.Escape, ve.Escape)
}), Ho || ff) {
  Ye(class extends vt {
    constructor() {
      super({
        id: "workbench.action.toggleMenuBar",
        title: {
          ...De(3145, "Toggle Menu Bar"),
          mnemonicTitle: k(3064, null)
        },
        category: Kn.View,
        f1: !0,
        toggled: he.and(Ave.toNegated(), he.notEquals("config.window.menuBarVisibility", "hidden"), he.notEquals("config.window.menuBarVisibility", "toggle"), he.notEquals("config.window.menuBarVisibility", "compact")),
        menu: [{
          id: Le.MenubarAppearanceMenu,
          group: "2_workbench_layout",
          order: 0
        }]
      });
    }
    run(t) {
      return t.get(Vc).toggleMenuBar();
    }
  });
  for (const e of [Le.TitleBarContext, Le.TitleBarTitleContext]) Fn.appendMenuItem(e, {
    command: {
      id: "workbench.action.toggleMenuBar",
      title: k(3065, null),
      toggled: he.and(Ave.toNegated(), he.notEquals("config.window.menuBarVisibility", "hidden"), he.notEquals("config.window.menuBarVisibility", "toggle"), he.notEquals("config.window.menuBarVisibility", "compact"))
    },
    when: he.and(_T.toNegated(), he.notEquals(VYt.key, "native"), MUn.negate()),
    group: "2_config",
    order: 0
  });
}
Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.resetViewLocations",
      title: De(3146, "Reset View Locations"),
      category: Kn.View,
      f1: !0
    });
  }
  run(e) {
    return e.get(ah).reset();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.moveView",
      title: De(3147, "Move View"),
      category: Kn.View,
      f1: !0
    });
  }
  async run(e) {
    const t = e.get(ah),
      n = e.get(wt),
      i = e.get(Vs),
      r = e.get(Tn),
      s = e.get(UC),
      o = bT.getValue(r);
    let a;
    if (o && t.getViewDescriptorById(o)?.canMoveView && (a = o), a = await this.getView(i, t, s, a), !a) return;
    const c = new Jjp();
    n.invokeFunction(l => c.run(l, a));
  }
  getViewItems(e, t) {
    const n = [];
    return t.getVisiblePaneCompositeIds(0).forEach(o => {
      const a = e.getViewContainerById(o),
        c = e.getViewContainerModel(a);
      let l = !1;
      c.visibleViewDescriptors.forEach(u => {
        u.canMoveView && (l || (n.push({
          type: "separator",
          label: k(3066, null, c.title)
        }), l = !0), n.push({
          id: u.id,
          label: u.name.value
        }));
      });
    }), t.getPinnedPaneCompositeIds(1).forEach(o => {
      const a = e.getViewContainerById(o),
        c = e.getViewContainerModel(a);
      let l = !1;
      c.visibleViewDescriptors.forEach(u => {
        u.canMoveView && (l || (n.push({
          type: "separator",
          label: k(3067, null, c.title)
        }), l = !0), n.push({
          id: u.id,
          label: u.name.value
        }));
      });
    }), t.getPinnedPaneCompositeIds(2).forEach(o => {
      const a = e.getViewContainerById(o),
        c = e.getViewContainerModel(a);
      let l = !1;
      c.visibleViewDescriptors.forEach(u => {
        u.canMoveView && (l || (n.push({
          type: "separator",
          label: k(3068, null, c.title)
        }), l = !0), n.push({
          id: u.id,
          label: u.name.value
        }));
      });
    }), n;
  }
  async getView(e, t, n, i) {
    const r = new We(),
      s = r.add(e.createQuickPick({
        useSeparators: !0
      }));
    return s.placeholder = k(3069, null), s.items = this.getViewItems(t, n), s.selectedItems = s.items.filter(o => o.id === i), new Promise((o, a) => {
      r.add(s.onDidAccept(() => {
        const c = s.selectedItems[0];
        c.id ? o(c.id) : a(), s.hide();
      })), r.add(s.onDidHide(() => {
        r.dispose(), a();
      })), s.show();
    });
  }
});
var Jjp = class extends vt {
  constructor() {
    super({
      id: "workbench.action.moveFocusedView",
      title: De(3148, "Move Focused View"),
      category: Kn.View,
      precondition: bT.notEqualsTo(""),
      f1: !0
    });
  }
  run(e, t) {
    const n = e.get(ah),
      i = e.get(Oc),
      r = e.get(Vs),
      s = e.get(Tn),
      o = e.get(Mc),
      a = e.get(UC),
      c = t || bT.getValue(s);
    if (c === void 0 || c.trim() === "") {
      o.error(k(3070, null));
      return;
    }
    const l = n.getViewDescriptorById(c);
    if (!l || !l.canMoveView) {
      o.error(k(3071, null));
      return;
    }
    const u = new We(),
      h = u.add(r.createQuickPick({
        useSeparators: !0
      }));
    h.placeholder = k(3072, null), h.title = k(3073, null, l.name.value);
    const p = [],
      g = n.getViewContainerByViewId(c),
      f = n.getViewLocationById(c),
      v = n.getViewContainerModel(g).allViewDescriptors.length === 1;
    v && f === 1 || p.push({
      id: "_.panel.newcontainer",
      label: k(3074, null)
    }), v && f === 0 || p.push({
      id: "_.sidebar.newcontainer",
      label: k(3075, null)
    }), v && f === 2 || p.push({
      id: "_.auxiliarybar.newcontainer",
      label: k(3076, null)
    }), p.push({
      type: "separator",
      label: k(3077, null)
    });
    const b = a.getVisiblePaneCompositeIds(0);
    p.push(...b.filter(E => E === n.getViewContainerByViewId(c).id ? !1 : !n.getViewContainerById(E).rejectAddedViews).map(E => ({
      id: E,
      label: n.getViewContainerModel(n.getViewContainerById(E)).title
    }))), p.push({
      type: "separator",
      label: k(3078, null)
    });
    const y = a.getPinnedPaneCompositeIds(1);
    p.push(...y.filter(E => E === n.getViewContainerByViewId(c).id ? !1 : !n.getViewContainerById(E).rejectAddedViews).map(E => ({
      id: E,
      label: n.getViewContainerModel(n.getViewContainerById(E)).title
    }))), p.push({
      type: "separator",
      label: k(3079, null)
    });
    const w = a.getPinnedPaneCompositeIds(2);
    p.push(...w.filter(E => E === n.getViewContainerByViewId(c).id ? !1 : !n.getViewContainerById(E).rejectAddedViews).map(E => ({
      id: E,
      label: n.getViewContainerModel(n.getViewContainerById(E)).title
    }))), h.items = p, u.add(h.onDidAccept(() => {
      const E = h.selectedItems[0];
      E.id === "_.panel.newcontainer" ? (n.moveViewToLocation(l, 1, this.desc.id), i.openView(c, !0)) : E.id === "_.sidebar.newcontainer" ? (n.moveViewToLocation(l, 0, this.desc.id), i.openView(c, !0)) : E.id === "_.auxiliarybar.newcontainer" ? (n.moveViewToLocation(l, 2, this.desc.id), i.openView(c, !0)) : E.id && (n.moveViewsToContainer([l], n.getViewContainerById(E.id), void 0, this.desc.id), i.openView(c, !0)), h.hide();
    })), u.add(h.onDidHide(() => u.dispose())), h.show();
  }
};
Ye(Jjp), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.resetFocusedViewLocation",
      title: De(3149, "Reset Focused View Location"),
      category: Kn.View,
      f1: !0,
      precondition: bT.notEqualsTo("")
    });
  }
  run(e) {
    const t = e.get(ah),
      n = e.get(Tn),
      i = e.get(Mc),
      r = e.get(Oc),
      s = bT.getValue(n);
    let o = null;
    if (s !== void 0 && s.trim() !== "" && (o = t.getViewDescriptorById(s)), !o) {
      i.error(k(3080, null));
      return;
    }
    const a = t.getDefaultContainerById(o.id);
    !a || a === t.getViewContainerByViewId(o.id) || (t.moveViewsToContainer([o], a, void 0, this.desc.id), r.openView(o.id, !0));
  }
});
var Bne = class extends vt {
  resizePart(e, t, n, i) {
    let r;
    if (i === void 0) {
      const s = n.hasFocus("workbench.parts.editor"),
        o = n.hasFocus("workbench.parts.sidebar"),
        a = n.hasFocus("workbench.parts.panel"),
        c = n.hasFocus("workbench.parts.auxiliarybar");
      o ? r = "workbench.parts.sidebar" : a ? r = "workbench.parts.panel" : s ? r = "workbench.parts.editor" : c && (r = "workbench.parts.auxiliarybar");
    } else r = i;
    r && n.resizePart(r, e, t);
  }
};
Bne.RESIZE_INCREMENT = 60;
var nDy = class extends Bne {
    constructor() {
      super({
        id: "workbench.action.increaseViewSize",
        title: De(3150, "Increase Current View Size"),
        f1: !0,
        precondition: _T.toNegated()
      });
    }
    run(e) {
      this.resizePart(Bne.RESIZE_INCREMENT, Bne.RESIZE_INCREMENT, e.get(Vc));
    }
  },
  iDy = class extends Bne {
    constructor() {
      super({
        id: "workbench.action.increaseViewWidth",
        title: De(3151, "Increase Editor Width"),
        f1: !0,
        precondition: _T.toNegated()
      });
    }
    run(e) {
      this.resizePart(Bne.RESIZE_INCREMENT, 0, e.get(Vc), "workbench.parts.editor");
    }
  },
  rDy = class extends Bne {
    constructor() {
      super({
        id: "workbench.action.increaseViewHeight",
        title: De(3152, "Increase Editor Height"),
        f1: !0,
        precondition: _T.toNegated()
      });
    }
    run(e) {
      this.resizePart(0, Bne.RESIZE_INCREMENT, e.get(Vc), "workbench.parts.editor");
    }
  },
  sDy = class extends Bne {
    constructor() {
      super({
        id: "workbench.action.decreaseViewSize",
        title: De(3153, "Decrease Current View Size"),
        f1: !0,
        precondition: _T.toNegated()
      });
    }
    run(e) {
      this.resizePart(-Bne.RESIZE_INCREMENT, -Bne.RESIZE_INCREMENT, e.get(Vc));
    }
  },
  oDy = class extends Bne {
    constructor() {
      super({
        id: "workbench.action.decreaseViewWidth",
        title: De(3154, "Decrease Editor Width"),
        f1: !0,
        precondition: _T.toNegated()
      });
    }
    run(e) {
      this.resizePart(-Bne.RESIZE_INCREMENT, 0, e.get(Vc), "workbench.parts.editor");
    }
  },
  aDy = class extends Bne {
    constructor() {
      super({
        id: "workbench.action.decreaseViewHeight",
        title: De(3155, "Decrease Editor Height"),
        f1: !0,
        precondition: _T.toNegated()
      });
    }
    run(e) {
      this.resizePart(0, -Bne.RESIZE_INCREMENT, e.get(Vc), "workbench.parts.editor");
    }
  };
Ye(nDy), Ye(iDy), Ye(rDy), Ye(sDy), Ye(oDy), Ye(aDy), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.alignQuickInputTop",
      title: De(3156, "Align Quick Input Top"),
      f1: !1
    });
  }
  run(t) {
    t.get(Vs).setAlignment("top");
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.alignQuickInputCenter",
      title: De(3157, "Align Quick Input Center"),
      f1: !1
    });
  }
  run(t) {
    t.get(Vs).setAlignment("center");
  }
});
function cDy(e) {
  return e.iconA !== void 0;
}
var ZGn = (e, t, n, i) => ({
    id: e,
    active: t,
    label: n,
    visualIcon: i,
    activeIcon: Oe.eye,
    inactiveIcon: Oe.eyeClosed,
    activeAriaLabel: k(3081, null),
    inactiveAriaLabel: k(3082, null),
    useButtons: !0
  }),
  PIe = (e, t, n, i) => ({
    id: e,
    active: t,
    label: n,
    visualIcon: i,
    activeIcon: Oe.check,
    activeAriaLabel: k(3083, null),
    useButtons: !1
  }),
  lDy = he.and(Ave.toNegated(), he.notEquals("config.window.menuBarVisibility", "hidden"), he.notEquals("config.window.menuBarVisibility", "toggle"), he.notEquals("config.window.menuBarVisibility", "compact")),
  Myr = [];
(!Di || !rb) && Myr.push(ZGn("workbench.action.toggleMenuBar", lDy, k(3084, null), $My)), Myr.push(ZGn(fj.ID, xye, k(3085, null), {
  whenA: he.equals("config.workbench.sideBar.location", "left"),
  iconA: wWe,
  iconB: CWe
}), ZGn(KJt.ID, W$e, k(3086, null), {
  whenA: he.equals("config.workbench.sideBar.location", "left"),
  iconA: CWe,
  iconB: wWe
}), ZGn(qJt.ID, Trt, k(3087, null), HMy), ZGn(Ryr.ID, he.equals("config.workbench.statusBar.visible", !0), k(3088, null), WMy));
var eVp = [PIe(Cjp.ID, he.equals("config.workbench.sideBar.location", "left"), k(3089, null), wWe), PIe(kjp.ID, he.equals("config.workbench.sideBar.location", "right"), k(3090, null), CWe)],
  tVp = [PIe("workbench.action.alignPanelLeft", p2e.isEqualTo("left"), k(3091, null), GMy), PIe("workbench.action.alignPanelRight", p2e.isEqualTo("right"), k(3092, null), jMy), PIe("workbench.action.alignPanelCenter", p2e.isEqualTo("center"), k(3093, null), VMy), PIe("workbench.action.alignPanelJustify", p2e.isEqualTo("justify"), k(3094, null), qMy)],
  nVp = [PIe("workbench.action.alignQuickInputTop", Rna.isEqualTo("top"), k(3095, null), zMy), PIe("workbench.action.alignQuickInputCenter", Rna.isEqualTo("center"), k(3096, null), KMy)],
  iVp = [PIe("workbench.action.toggleFullScreen", MUn, k(3097, null), YMy), PIe("workbench.action.toggleZenMode", Tz, k(3098, null), ZMy), PIe("workbench.action.toggleCenteredLayout", Icr, k(3099, null), XMy)],
  rVp = new Set();
for (const {
  active: e
} of [...Myr, ...eVp, ...tVp, ...nVp, ...iVp]) for (const t of e.keys()) rVp.add(t);
Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.customizeLayout",
      title: De(3158, "Customize Layout..."),
      f1: !0,
      icon: Ejp,
      menu: [{
        id: Le.LayoutControlMenuSubmenu,
        group: "z_end"
      }]
    });
  }
  getItems(t, n) {
    const i = r => {
      const s = r.active.evaluate(t.getContext(null));
      let o = r.useButtons ? r.label : r.label + (s && r.activeIcon ? ` $(${r.activeIcon.id})` : !s && r.inactiveIcon ? ` $(${r.inactiveIcon.id})` : "");
      const a = r.label + (s && r.activeAriaLabel ? ` (${r.activeAriaLabel})` : !s && r.inactiveAriaLabel ? ` (${r.inactiveAriaLabel})` : "");
      if (r.visualIcon) {
        let l = r.visualIcon;
        cDy(l) && (l = l.whenA.evaluate(t.getContext(null)) ? l.iconA : l.iconB), o = `$(${l.id}) ${o}`;
      }
      const c = s ? r.activeIcon : r.inactiveIcon;
      return {
        type: "item",
        id: r.id,
        label: o,
        ariaLabel: a,
        keybinding: n.lookupKeybinding(r.id, t),
        buttons: r.useButtons ? [{
          alwaysVisible: !1,
          tooltip: a,
          iconClass: c ? Ft.asClassName(c) : void 0
        }] : void 0
      };
    };
    return [{
      type: "separator",
      label: k(3100, null)
    }, ...Myr.map(i), {
      type: "separator",
      label: k(3101, null)
    }, ...eVp.map(i), {
      type: "separator",
      label: k(3102, null)
    }, ...tVp.map(i), {
      type: "separator",
      label: k(3103, null)
    }, ...nVp.map(i), {
      type: "separator",
      label: k(3104, null)
    }, ...iVp.map(i)];
  }
  run(t) {
    if (this._currentQuickPick) {
      this._currentQuickPick.hide();
      return;
    }
    const n = t.get(qt),
      i = t.get(Tn),
      r = t.get(Wn),
      s = t.get(Vs),
      o = t.get(Yr),
      a = new We(),
      c = a.add(s.createQuickPick({
        useSeparators: !0
      }));
    this._currentQuickPick = c, c.items = this.getItems(i, o), c.ignoreFocusOut = !0, c.hideInput = !0, c.title = k(3105, null);
    const l = {
        alwaysVisible: !0,
        iconClass: Ft.asClassName(Oe.close),
        tooltip: k(3106, null)
      },
      u = {
        alwaysVisible: !0,
        iconClass: Ft.asClassName(Oe.discard),
        tooltip: k(3107, null)
      };
    c.buttons = [u, l];
    let h;
    a.add(i.onDidChangeContext(p => {
      p.affectsSome(rVp) && (c.items = this.getItems(i, o), h && (c.activeItems = c.items.filter(g => g.id === h?.id)), setTimeout(() => s.focus(), 0));
    })), a.add(c.onDidAccept(() => {
      c.selectedItems.length && (h = c.selectedItems[0], r.executeCommand(h.id));
    })), a.add(c.onDidTriggerItemButton(p => {
      p.item && (h = p.item, r.executeCommand(h.id));
    })), a.add(c.onDidTriggerButton(p => {
      if (p === l) c.hide();else if (p === u) {
        const g = f => {
          const v = n.inspect(f);
          n.updateValue(f, v.defaultValue);
        };
        g("workbench.activityBar.location"), g("workbench.sideBar.location"), g("workbench.statusBar.visible"), g("workbench.panel.defaultLocation"), (!Di || !rb) && g("window.menuBarVisibility"), r.executeCommand("workbench.action.alignPanelCenter"), r.executeCommand("workbench.action.alignQuickInputTop");
      }
    })), a.add(c.onDidHide(() => {
      c.dispose();
    })), a.add(c.onDispose(() => {
      this._currentQuickPick = void 0, a.dispose();
    })), c.show();
  }
}), I(), Hr(), ob(), NV(), Em(), qil(), br(), dn(), yps(), Tps(), Vrl(), wi(), ips(), Bue(), Jt(), ni(), Sn(), ut(), yu();
function $na(e) {
  const t = e?.getHTMLElement();
  t && !yD(t) && e?.domFocus();
}
async function uDy(e, t) {
  if (!vvt.getValue(e.contextKeyService)) return t(e);
  const n = e.getFocus(),
    i = e.getSelection();
  await t(e);
  const r = e.getFocus();
  if (i.length > 1 || !nh(n, i) || nh(n, r)) return;
  const s = new KeyboardEvent("keydown");
  e.setSelection(r, s);
}
async function Zae(e, t) {
  if (!e) return;
  await uDy(e, t);
  const n = e.getFocus();
  n.length && e.reveal(n[0]), e.setAnchor(n[0]), $na(e);
}
rs.registerCommandAndKeybindingRule({
  id: "list.focusDown",
  weight: 200,
  when: QC,
  primary: ve.DownArrow,
  mac: {
    primary: ve.DownArrow,
    secondary: [Me.WinCtrl | ve.KeyN]
  },
  handler: (e, t) => {
    Zae(e.get(fu).lastFocusedList, async n => {
      const i = new KeyboardEvent("keydown");
      await n.focusNext(typeof t == "number" ? t : 1, !1, i);
    });
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.focusUp",
  weight: 200,
  when: QC,
  primary: ve.UpArrow,
  mac: {
    primary: ve.UpArrow,
    secondary: [Me.WinCtrl | ve.KeyP]
  },
  handler: (e, t) => {
    Zae(e.get(fu).lastFocusedList, async n => {
      const i = new KeyboardEvent("keydown");
      await n.focusPrevious(typeof t == "number" ? t : 1, !1, i);
    });
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.focusAnyDown",
  weight: 200,
  when: QC,
  primary: Me.Alt | ve.DownArrow,
  mac: {
    primary: Me.Alt | ve.DownArrow,
    secondary: [Me.WinCtrl | Me.Alt | ve.KeyN]
  },
  handler: (e, t) => {
    Zae(e.get(fu).lastFocusedList, async n => {
      const i = new KeyboardEvent("keydown", {
        altKey: !0
      });
      await n.focusNext(typeof t == "number" ? t : 1, !1, i);
    });
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.focusAnyUp",
  weight: 200,
  when: QC,
  primary: Me.Alt | ve.UpArrow,
  mac: {
    primary: Me.Alt | ve.UpArrow,
    secondary: [Me.WinCtrl | Me.Alt | ve.KeyP]
  },
  handler: (e, t) => {
    Zae(e.get(fu).lastFocusedList, async n => {
      const i = new KeyboardEvent("keydown", {
        altKey: !0
      });
      await n.focusPrevious(typeof t == "number" ? t : 1, !1, i);
    });
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.focusPageDown",
  weight: 200,
  when: QC,
  primary: ve.PageDown,
  handler: e => {
    Zae(e.get(fu).lastFocusedList, async t => {
      const n = new KeyboardEvent("keydown");
      await t.focusNextPage(n);
    });
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.focusPageUp",
  weight: 200,
  when: QC,
  primary: ve.PageUp,
  handler: e => {
    Zae(e.get(fu).lastFocusedList, async t => {
      const n = new KeyboardEvent("keydown");
      await t.focusPreviousPage(n);
    });
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.focusFirst",
  weight: 200,
  when: QC,
  primary: ve.Home,
  handler: e => {
    Zae(e.get(fu).lastFocusedList, async t => {
      const n = new KeyboardEvent("keydown");
      await t.focusFirst(n);
    });
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.focusLast",
  weight: 200,
  when: QC,
  primary: ve.End,
  handler: e => {
    Zae(e.get(fu).lastFocusedList, async t => {
      const n = new KeyboardEvent("keydown");
      await t.focusLast(n);
    });
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.focusAnyFirst",
  weight: 200,
  when: QC,
  primary: Me.Alt | ve.Home,
  handler: e => {
    Zae(e.get(fu).lastFocusedList, async t => {
      const n = new KeyboardEvent("keydown", {
        altKey: !0
      });
      await t.focusFirst(n);
    });
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.focusAnyLast",
  weight: 200,
  when: QC,
  primary: Me.Alt | ve.End,
  handler: e => {
    Zae(e.get(fu).lastFocusedList, async t => {
      const n = new KeyboardEvent("keydown", {
        altKey: !0
      });
      await t.focusLast(n);
    });
  }
});
function sVp(e, t) {
  if (e instanceof gR || e instanceof uvt || e instanceof NXe) {
    const n = e,
      i = n.getFocus() ? n.getFocus()[0] : void 0,
      r = n.getSelection();
    r && typeof i == "number" && r.indexOf(i) >= 0 ? n.setSelection(r.filter(s => s !== t)) : typeof i == "number" && n.setSelection(r.concat(i));
  } else if (e instanceof Tee || e instanceof Uue || e instanceof jU) {
    const n = e,
      i = n.getFocus() ? n.getFocus()[0] : void 0;
    if (t === i) return;
    const r = n.getSelection(),
      s = new KeyboardEvent("keydown", {
        shiftKey: !0
      });
    r && r.indexOf(i) >= 0 ? n.setSelection(r.filter(o => o !== t), s) : n.setSelection(r.concat(i), s);
  }
}
function Hna(e, t) {
  const n = e.getStickyScrollFocus();
  if (n.length === 0) throw new Error("StickyScroll has no focus");
  if (n.length > 1) throw new Error("StickyScroll can only have a single focused item");
  e.reveal(n[0]), e.getHTMLElement().focus(), e.setFocus(n), t?.(n[0]);
}
rs.registerCommandAndKeybindingRule({
  id: "list.expandSelectionDown",
  weight: 200,
  when: he.and(QC, FXe),
  primary: Me.Shift | ve.DownArrow,
  handler: (e, t) => {
    const n = e.get(fu).lastFocusedList;
    if (!n) return;
    const i = n.getFocus() ? n.getFocus()[0] : void 0,
      r = new KeyboardEvent("keydown");
    n.focusNext(typeof t == "number" ? t : 1, !1, r), sVp(n, i);
    const s = n.getFocus();
    s.length && n.reveal(s[0]), $na(n);
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.expandSelectionUp",
  weight: 200,
  when: he.and(QC, FXe),
  primary: Me.Shift | ve.UpArrow,
  handler: (e, t) => {
    const n = e.get(fu).lastFocusedList;
    if (!n) return;
    const i = n.getFocus() ? n.getFocus()[0] : void 0,
      r = new KeyboardEvent("keydown");
    n.focusPrevious(typeof t == "number" ? t : 1, !1, r), sVp(n, i);
    const s = n.getFocus();
    s.length && n.reveal(s[0]), $na(n);
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.collapse",
  weight: 200,
  when: he.and(QC, he.or(wkn, Dps)),
  primary: ve.LeftArrow,
  mac: {
    primary: ve.LeftArrow,
    secondary: [Me.CtrlCmd | ve.UpArrow]
  },
  handler: e => {
    const t = e.get(fu).lastFocusedList;
    if (!t || !(t instanceof Tee || t instanceof Uue || t instanceof jU)) return;
    const n = t,
      i = n.getFocus();
    if (i.length === 0) return;
    const r = i[0];
    if (!n.collapse(r)) {
      const s = n.getParentElement(r);
      s && Zae(t, o => {
        const a = new KeyboardEvent("keydown");
        o.setFocus([s], a);
      });
    }
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.stickyScroll.collapse",
  weight: 250,
  when: b9t,
  primary: ve.LeftArrow,
  mac: {
    primary: ve.LeftArrow,
    secondary: [Me.CtrlCmd | ve.UpArrow]
  },
  handler: e => {
    const t = e.get(fu).lastFocusedList;
    !t || !(t instanceof Tee || t instanceof Uue || t instanceof jU) || Hna(t, n => t.collapse(n));
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.collapseAll",
  weight: 200,
  when: QC,
  primary: Me.CtrlCmd | ve.LeftArrow,
  mac: {
    primary: Me.CtrlCmd | ve.LeftArrow,
    secondary: [Me.CtrlCmd | Me.Shift | ve.UpArrow]
  },
  handler: e => {
    const t = e.get(fu).lastFocusedList;
    t && !(t instanceof gR || t instanceof uvt || t instanceof NXe) && t.collapseAll();
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.collapseAllToFocus",
  weight: 200,
  when: QC,
  handler: e => {
    const t = e.get(fu).lastFocusedList,
      n = Rve("keydown", !0);
    if (t instanceof Tee || t instanceof Uue || t instanceof jU) {
      const i = t,
        r = i.getFocus();
      r.length > 0 && i.collapse(r[0], !0), i.setSelection(r, n), i.setAnchor(r[0]);
    }
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.focusParent",
  weight: 200,
  when: QC,
  handler: e => {
    const t = e.get(fu).lastFocusedList;
    if (!t || !(t instanceof Tee || t instanceof Uue || t instanceof jU)) return;
    const n = t,
      i = n.getFocus();
    if (i.length === 0) return;
    const r = i[0],
      s = n.getParentElement(r);
    s && Zae(t, o => {
      const a = new KeyboardEvent("keydown");
      o.setFocus([s], a);
    });
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.expand",
  weight: 200,
  when: he.and(QC, he.or(Ckn, Pps)),
  primary: ve.RightArrow,
  handler: e => {
    const t = e.get(fu).lastFocusedList;
    if (t) {
      if (t instanceof Tee || t instanceof Uue) {
        const n = t.getFocus();
        if (n.length === 0) return;
        const i = n[0];
        if (!t.expand(i)) {
          const r = t.getFirstElementChild(i);
          r && t.getNode(r).visible && Zae(t, o => {
            const a = new KeyboardEvent("keydown");
            o.setFocus([r], a);
          });
        }
      } else if (t instanceof jU) {
        const n = t.getFocus();
        if (n.length === 0) return;
        const i = n[0];
        t.expand(i).then(r => {
          if (i && !r) {
            const s = t.getFirstElementChild(i);
            s && t.getNode(s).visible && Zae(t, a => {
              const c = new KeyboardEvent("keydown");
              a.setFocus([s], c);
            });
          }
        });
      }
    }
  }
});