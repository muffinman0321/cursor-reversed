var G0b = W0b,
  JKs = class extends ln {
    constructor(t, e, n) {
      super(t), this.prefix = e, this.itemActivation = n;
    }
    async run(t) {
      const e = t.get(Nl),
        n = t.get(Pl),
        i = e.lookupKeybindings(this.desc.id);
      n.quickAccess.show(this.prefix, {
        quickNavigateConfiguration: {
          keybindings: i
        },
        itemActivation: this.itemActivation
      });
    }
  },
  ezE = class extends JKs {
    constructor() {
      super({
        id: "workbench.action.quickOpenPreviousRecentlyUsedEditor",
        title: xt(3603, "Quick Open Previous Recently Used Editor"),
        f1: !0,
        category: Zi.View
      }, c4e.PREFIX, void 0);
    }
  },
  tzE = class extends JKs {
    constructor() {
      super({
        id: "workbench.action.quickOpenLeastRecentlyUsedEditor",
        title: xt(3604, "Quick Open Least Recently Used Editor"),
        f1: !0,
        category: Zi.View
      }, c4e.PREFIX, void 0);
    }
  },
  nzE = class extends JKs {
    constructor() {
      super({
        id: "workbench.action.quickOpenPreviousRecentlyUsedEditorInGroup",
        title: xt(3605, "Quick Open Previous Recently Used Editor in Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: dt.CtrlCmd | Xe.Tab,
          mac: {
            primary: dt.WinCtrl | Xe.Tab
          }
        },
        precondition: ft.and(YPn.toNegated(), ft.or(ui.focus, X4), ft.or(dVt.agentsPaneFocused.negate(), RUn), ft.or(ft.has("composerFocused").negate(), RUn), gVe.negate(), ft.or(QPi.negate(), is.focus), ft.or(XPi.negate(), RUn)),
        category: Zi.View
      }, l4e.PREFIX, void 0);
    }
  },
  izE = class extends JKs {
    constructor() {
      super({
        id: "workbench.action.quickOpenLeastRecentlyUsedEditorInGroup",
        title: xt(3606, "Quick Open Least Recently Used Editor in Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: dt.CtrlCmd | dt.Shift | Xe.Tab,
          mac: {
            primary: dt.WinCtrl | dt.Shift | Xe.Tab
          }
        },
        precondition: ft.and(YPn.toNegated(), ft.or(ui.focus, X4), ft.or(dVt.agentsPaneFocused.negate(), RUn), ft.or(ft.has("composerFocused").negate(), RUn), gVe.negate(), ft.or(QPi.negate(), is.focus), ft.or(XPi.negate(), RUn)),
        category: Zi.View
      }, l4e.PREFIX, DW.LAST);
    }
  },
  q0b = class p_u extends ln {
    constructor() {
      super({
        id: p_u.ID,
        title: xt(3607, "Quick Open Previous Editor from History"),
        f1: !0
      });
    }
    async run(e) {
      const n = e.get(Nl),
        i = e.get(Pl),
        r = e.get(wa),
        s = n.lookupKeybindings(p_u.ID);
      let o;
      r.activeGroup.count === 0 && (o = DW.FIRST), i.quickAccess.show("", {
        quickNavigateConfiguration: {
          keybindings: s
        },
        itemActivation: o
      });
    }
  };
q0b.ID = "workbench.action.openPreviousEditorFromHistory";
var rzE = q0b,
  szE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.openNextRecentlyUsedEditor",
        title: xt(3608, "Open Next Recently Used Editor"),
        f1: !0,
        category: Zi.View
      });
    }
    async run(t) {
      t.get(hI).openNextRecentlyUsedEditor();
    }
  },
  ozE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.openPreviousRecentlyUsedEditor",
        title: xt(3609, "Open Previous Recently Used Editor"),
        f1: !0,
        category: Zi.View
      });
    }
    async run(t) {
      t.get(hI).openPreviouslyUsedEditor();
    }
  },
  azE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.openNextRecentlyUsedEditorInGroup",
        title: xt(3610, "Open Next Recently Used Editor In Group"),
        f1: !0,
        category: Zi.View
      });
    }
    async run(t) {
      const e = t.get(hI),
        n = t.get(wa);
      e.openNextRecentlyUsedEditor(n.activeGroup.id);
    }
  },
  lzE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.openPreviousRecentlyUsedEditorInGroup",
        title: xt(3611, "Open Previous Recently Used Editor In Group"),
        f1: !0,
        category: Zi.View
      });
    }
    async run(t) {
      const e = t.get(hI),
        n = t.get(wa);
      e.openPreviouslyUsedEditor(n.activeGroup.id);
    }
  },
  czE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.clearEditorHistory",
        title: xt(3612, "Clear Editor History"),
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(ud),
        n = t.get(hI),
        {
          confirmed: i
        } = await e.confirm({
          type: "warning",
          message: D(3533, null),
          detail: D(3534, null),
          primaryButton: D(3535, null)
        });
      i && n.clear();
    }
  },
  uzE = class extends TN {
    constructor() {
      super({
        id: "workbench.action.moveEditorLeftInGroup",
        title: xt(3613, "Move Editor Left"),
        keybinding: {
          weight: 200,
          primary: dt.CtrlCmd | dt.Shift | Xe.PageUp,
          mac: {
            primary: Xl(ag, dt.CtrlCmd | dt.Shift | Xe.LeftArrow)
          }
        },
        f1: !0,
        category: Zi.View
      }, jMe, {
        to: "left"
      });
    }
  },
  dzE = class extends TN {
    constructor() {
      super({
        id: "workbench.action.moveEditorRightInGroup",
        title: xt(3614, "Move Editor Right"),
        keybinding: {
          weight: 200,
          primary: dt.CtrlCmd | dt.Shift | Xe.PageDown,
          mac: {
            primary: Xl(ag, dt.CtrlCmd | dt.Shift | Xe.RightArrow)
          }
        },
        f1: !0,
        category: Zi.View
      }, jMe, {
        to: "right"
      });
    }
  },
  hzE = class extends TN {
    constructor() {
      super({
        id: "workbench.action.moveEditorToPreviousGroup",
        title: xt(3615, "Move Editor into Previous Group"),
        keybinding: {
          weight: 200,
          primary: dt.CtrlCmd | dt.Alt | Xe.LeftArrow,
          mac: {
            primary: dt.CtrlCmd | dt.WinCtrl | Xe.LeftArrow
          }
        },
        f1: !0,
        category: Zi.View
      }, jMe, {
        to: "previous",
        by: "group"
      });
    }
  },
  pzE = class extends TN {
    constructor() {
      super({
        id: "workbench.action.moveEditorToNextGroup",
        title: xt(3616, "Move Editor into Next Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: dt.CtrlCmd | dt.Alt | Xe.RightArrow,
          mac: {
            primary: dt.CtrlCmd | dt.WinCtrl | Xe.RightArrow
          }
        },
        category: Zi.View
      }, jMe, {
        to: "next",
        by: "group"
      });
    }
  },
  mzE = class extends TN {
    constructor() {
      super({
        id: "workbench.action.moveEditorToAboveGroup",
        title: xt(3617, "Move Editor into Group Above"),
        f1: !0,
        category: Zi.View
      }, jMe, {
        to: "up",
        by: "group"
      });
    }
  },
  fzE = class extends TN {
    constructor() {
      super({
        id: "workbench.action.moveEditorToBelowGroup",
        title: xt(3618, "Move Editor into Group Below"),
        f1: !0,
        category: Zi.View
      }, jMe, {
        to: "down",
        by: "group"
      });
    }
  },
  gzE = class extends TN {
    constructor() {
      super({
        id: "workbench.action.moveEditorToLeftGroup",
        title: xt(3619, "Move Editor into Left Group"),
        f1: !0,
        category: Zi.View
      }, jMe, {
        to: "left",
        by: "group"
      });
    }
  },
  vzE = class extends TN {
    constructor() {
      super({
        id: "workbench.action.moveEditorToRightGroup",
        title: xt(3620, "Move Editor into Right Group"),
        f1: !0,
        category: Zi.View
      }, jMe, {
        to: "right",
        by: "group"
      });
    }
  },
  _zE = class extends TN {
    constructor() {
      super({
        id: "workbench.action.moveEditorToFirstGroup",
        title: xt(3621, "Move Editor into First Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: dt.Shift | dt.Alt | Xe.Digit1,
          mac: {
            primary: dt.CtrlCmd | dt.WinCtrl | Xe.Digit1
          }
        },
        category: Zi.View
      }, jMe, {
        to: "first",
        by: "group"
      });
    }
  },
  bzE = class extends TN {
    constructor() {
      super({
        id: "workbench.action.moveEditorToLastGroup",
        title: xt(3622, "Move Editor into Last Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: dt.Shift | dt.Alt | Xe.Digit9,
          mac: {
            primary: dt.CtrlCmd | dt.WinCtrl | Xe.Digit9
          }
        },
        category: Zi.View
      }, jMe, {
        to: "last",
        by: "group"
      });
    }
  },
  yzE = class extends TN {
    constructor() {
      super({
        id: "workbench.action.splitEditorToPreviousGroup",
        title: xt(3623, "Split Editor into Previous Group"),
        f1: !0,
        category: Zi.View
      }, LVe, {
        to: "previous",
        by: "group"
      });
    }
  },
  SzE = class extends TN {
    constructor() {
      super({
        id: "workbench.action.splitEditorToNextGroup",
        title: xt(3624, "Split Editor into Next Group"),
        f1: !0,
        category: Zi.View
      }, LVe, {
        to: "next",
        by: "group"
      });
    }
  },
  kzE = class extends TN {
    constructor() {
      super({
        id: "workbench.action.splitEditorToAboveGroup",
        title: xt(3625, "Split Editor into Group Above"),
        f1: !0,
        category: Zi.View
      }, LVe, {
        to: "up",
        by: "group"
      });
    }
  },
  wzE = class extends TN {
    constructor() {
      super({
        id: "workbench.action.splitEditorToBelowGroup",
        title: xt(3626, "Split Editor into Group Below"),
        f1: !0,
        category: Zi.View
      }, LVe, {
        to: "down",
        by: "group"
      });
    }
  },
  Hjc = class extends TN {
    constructor() {
      super({
        id: "workbench.action.splitEditorToLeftGroup",
        title: xt(3627, "Split Editor into Left Group"),
        f1: !0,
        category: Zi.View
      }, LVe, {
        to: "left",
        by: "group"
      });
    }
  };
Hjc.ID = "workbench.action.splitEditorToLeftGroup", Hjc.LABEL = D(3536, null);
var CzE = class extends TN {
    constructor() {
      super({
        id: "workbench.action.splitEditorToRightGroup",
        title: xt(3628, "Split Editor into Right Group"),
        f1: !0,
        category: Zi.View
      }, LVe, {
        to: "right",
        by: "group"
      });
    }
  },
  TzE = class extends TN {
    constructor() {
      super({
        id: "workbench.action.splitEditorToFirstGroup",
        title: xt(3629, "Split Editor into First Group"),
        f1: !0,
        category: Zi.View
      }, LVe, {
        to: "first",
        by: "group"
      });
    }
  },
  EzE = class extends TN {
    constructor() {
      super({
        id: "workbench.action.splitEditorToLastGroup",
        title: xt(3630, "Split Editor into Last Group"),
        f1: !0,
        category: Zi.View
      }, LVe, {
        to: "last",
        by: "group"
      });
    }
  },
  z0b = class Vmy extends TN {
    constructor() {
      super({
        id: Vmy.ID,
        title: xt(3631, "Single Column Editor Layout"),
        f1: !0,
        category: Zi.View
      }, OVe, {
        groups: [{}],
        orientation: 0
      });
    }
  };
z0b.ID = "workbench.action.editorLayoutSingle";
var V0b = z0b,
  K0b = class Kmy extends TN {
    constructor() {
      super({
        id: Kmy.ID,
        title: xt(3632, "Two Columns Editor Layout"),
        f1: !0,
        category: Zi.View
      }, OVe, {
        groups: [{}, {}],
        orientation: 0
      });
    }
  };
K0b.ID = "workbench.action.editorLayoutTwoColumns";
var Y0b = K0b,
  X0b = class Ymy extends TN {
    constructor() {
      super({
        id: Ymy.ID,
        title: xt(3633, "Three Columns Editor Layout"),
        f1: !0,
        category: Zi.View
      }, OVe, {
        groups: [{}, {}, {}],
        orientation: 0
      });
    }
  };
X0b.ID = "workbench.action.editorLayoutThreeColumns";
var Q0b = X0b,
  Z0b = class Xmy extends TN {
    constructor() {
      super({
        id: Xmy.ID,
        title: xt(3634, "Two Rows Editor Layout"),
        f1: !0,
        category: Zi.View
      }, OVe, {
        groups: [{}, {}],
        orientation: 1
      });
    }
  };
Z0b.ID = "workbench.action.editorLayoutTwoRows";
var J0b = Z0b,
  ewb = class Qmy extends TN {
    constructor() {
      super({
        id: Qmy.ID,
        title: xt(3635, "Three Rows Editor Layout"),
        f1: !0,
        category: Zi.View
      }, OVe, {
        groups: [{}, {}, {}],
        orientation: 1
      });
    }
  };
ewb.ID = "workbench.action.editorLayoutThreeRows";
var twb = ewb,
  nwb = class Zmy extends TN {
    constructor() {
      super({
        id: Zmy.ID,
        title: xt(3636, "Grid Editor Layout (2x2)"),
        f1: !0,
        category: Zi.View
      }, OVe, {
        groups: [{
          groups: [{}, {}]
        }, {
          groups: [{}, {}]
        }],
        orientation: 0
      });
    }
  };
nwb.ID = "workbench.action.editorLayoutTwoByTwoGrid";
var iwb = nwb,
  rwb = class Jmy extends TN {
    constructor() {
      super({
        id: Jmy.ID,
        title: xt(3637, "Two Columns Bottom Editor Layout"),
        f1: !0,
        category: Zi.View
      }, OVe, {
        groups: [{}, {
          groups: [{}, {}]
        }],
        orientation: 1
      });
    }
  };
rwb.ID = "workbench.action.editorLayoutTwoColumnsBottom";
var swb = rwb,
  owb = class efy extends TN {
    constructor() {
      super({
        id: efy.ID,
        title: xt(3638, "Two Rows Right Editor Layout"),
        f1: !0,
        category: Zi.View
      }, OVe, {
        groups: [{}, {
          groups: [{}, {}]
        }],
        orientation: 0
      });
    }
  };
owb.ID = "workbench.action.editorLayoutTwoRowsRight";
var awb = owb,
  eYs = class extends ln {
    constructor(t, e) {
      super(t), this.direction = e;
    }
    async run(t) {
      const e = t.get(wa),
        n = t.get(Td),
        i = bE(),
        r = n.hasFocus("workbench.parts.editor") || i.activeElement === i.body,
        s = e.addGroup(e.activeGroup, this.direction);
      e.activateGroup(s), r && s.focus();
    }
  },
  IzE = class extends eYs {
    constructor() {
      super({
        id: "workbench.action.newGroupLeft",
        title: xt(3639, "New Editor Group to the Left"),
        f1: !0,
        category: Zi.View
      }, 2);
    }
  },
  xzE = class extends eYs {
    constructor() {
      super({
        id: "workbench.action.newGroupRight",
        title: xt(3640, "New Editor Group to the Right"),
        f1: !0,
        category: Zi.View
      }, 3);
    }
  },
  AzE = class extends eYs {
    constructor() {
      super({
        id: "workbench.action.newGroupAbove",
        title: xt(3641, "New Editor Group Above"),
        f1: !0,
        category: Zi.View
      }, 0);
    }
  },
  RzE = class extends eYs {
    constructor() {
      super({
        id: "workbench.action.newGroupBelow",
        title: xt(3642, "New Editor Group Below"),
        f1: !0,
        category: Zi.View
      }, 1);
    }
  },
  PzE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.toggleEditorType",
        title: xt(3643, "Toggle Editor Type"),
        f1: !0,
        category: Zi.View,
        precondition: LIt
      });
    }
    async run(t) {
      const e = t.get(mr),
        n = t.get(NF),
        i = e.activeEditorPane;
      if (!i) return;
      const r = $m.getCanonicalUri(i.input);
      if (!r) return;
      const s = n.getEditors(r).map(o => o.id).filter(o => o !== i.input.editorId);
      s.length !== 0 && (await e.replaceEditors([{
        editor: i.input,
        replacement: {
          resource: r,
          options: {
            override: s[0]
          }
        }
      }], i.group));
    }
  },
  MzE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.reopenTextEditor",
        title: xt(3644, "Reopen Editor with Text Editor"),
        f1: !0,
        category: Zi.View,
        precondition: LIt
      });
    }
    async run(t) {
      const e = t.get(mr),
        n = e.activeEditorPane;
      if (!n) return;
      const i = $m.getCanonicalUri(n.input);
      i && (await e.replaceEditors([{
        editor: n.input,
        replacement: {
          resource: i,
          options: {
            override: lT.id
          }
        }
      }], n.group));
    }
  },
  lwb = class extends ln {
    constructor(t, e, n, i) {
      super({
        id: t,
        title: e,
        category: Zi.View,
        precondition: ft.and(X4, Ih.Scheme.isEqualTo("cursor-browser").negate()),
        keybinding: n,
        f1: !0
      }), this.move = i;
    }
    async run(t, ...e) {
      const n = t.get(wa),
        i = t.get(mr),
        r = t.get(pp),
        s = l7(e, i, n, r);
      if (!s.groupedEditors.length) return;
      const o = await n.createAuxiliaryEditorPart(),
        {
          group: a,
          editors: l
        } = s.groupedEditors[0],
        c = vvs(a, l, s.preserveFocus);
      this.move ? a.moveEditors(c, o.activeGroup) : a.copyEditors(c, o.activeGroup), o.activeGroup.focus();
    }
  },
  DzE = class extends lwb {
    constructor() {
      super(yDi, {
        ...xt(3645, "Move Editor into New Window"),
        mnemonicTitle: D(3537, null)
      }, void 0, !0);
    }
  },
  NzE = class extends lwb {
    constructor() {
      super(Wbs, {
        ...xt(3646, "Copy Editor into New Window"),
        mnemonicTitle: D(3538, null)
      }, {
        primary: Xl(wf, Xe.KeyO),
        weight: 200,
        mac: {
          primary: Xl(ag, Xe.KeyO)
        }
      }, !1);
    }
  },
  cwb = class extends ln {
    constructor(t, e, n) {
      super({
        id: t,
        title: e,
        precondition: Ih.Scheme.isEqualTo("cursor-browser").negate(),
        category: Zi.View,
        f1: !0
      }), this.move = n;
    }
    async run(t) {
      const e = t.get(wa),
        n = e.activeGroup,
        i = await e.createAuxiliaryEditorPart();
      e.mergeGroup(n, i.activeGroup, {
        mode: this.move ? 1 : 0
      }), i.activeGroup.focus();
    }
  },
  LzE = class extends cwb {
    constructor() {
      super(yAl, {
        ...xt(3647, "Move Editor Group into New Window"),
        mnemonicTitle: D(3539, null)
      }, !0);
    }
  },
  OzE = class extends cwb {
    constructor() {
      super(SAl, {
        ...xt(3648, "Copy Editor Group into New Window"),
        mnemonicTitle: D(3540, null)
      }, !1);
    }
  },
  FzE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.restoreEditorsToMainWindow",
        title: {
          ...xt(3649, "Restore Editors into Main Window"),
          mnemonicTitle: D(3541, null)
        },
        f1: !0,
        precondition: FE,
        category: Zi.View
      });
    }
    async run(t) {
      const e = t.get(wa);
      e.mergeAllGroups(e.mainPart.activeGroup);
    }
  },
  BzE = class extends ln {
    constructor() {
      super({
        id: kAl,
        title: {
          ...xt(3650, "New Empty Editor Window"),
          mnemonicTitle: D(3542, null)
        },
        f1: !0,
        category: Zi.View
      });
    }
    async run(t) {
      (await t.get(wa).createAuxiliaryEditorPart()).activeGroup.focus();
    }
  };
$J(), Xng(), _Kt(), NT(), Vi(), Ri(), Fd(), E(), qt(), Ve(), Rr(), A0(), A0e(), AC(), E(), qn(), MY(), qt(), Ve(), RC(), ss(), Vi(), kt(), Ip();
var uwb = class extends S4 {
    constructor(t) {
      super(), this.label = t, this._onClick = this._register(new Ze()), this.onClick = this._onClick.event, this._domNode = wi(".floating-click-widget"), this._domNode.style.padding = "6px 11px", this._domNode.style.borderRadius = "2px", this._domNode.style.cursor = "pointer", this._domNode.style.zIndex = "1";
    }
    getDomNode() {
      return this._domNode;
    }
    render() {
      ay(this._domNode), this._domNode.style.backgroundColor = e_n(aHe, tl(Jk)), this._domNode.style.color = e_n(Zyt, tl(bD)), this._domNode.style.border = `1px solid ${tl(Id)}`, gr(this._domNode, wi("")).textContent = this.label, this.onclick(this._domNode, () => this._onClick.fire());
    }
  },
  dwb = class extends S4 {
    constructor(t) {
      super(), this.buttons = t, this._onButtonClick = this._register(new Ze()), this.onButtonClick = this._onButtonClick.event, this._domNode = wi(".multi-button-floating-widget"), this._domNode.style.display = "flex", this._domNode.style.gap = "8px", this._domNode.style.zIndex = "1";
    }
    getDomNode() {
      return this._domNode;
    }
    render() {
      ay(this._domNode), this.buttons.forEach((t, e) => {
        const n = wi(".floating-click-widget");
        n.style.padding = "6px 11px", n.style.borderRadius = "2px", n.style.cursor = "pointer", n.style.backgroundColor = e_n(aHe, tl(Jk)), n.style.color = e_n(Zyt, tl(bD)), n.style.border = `1px solid ${tl(Id)}`, gr(n, wi("")).textContent = t.label, this.onclick(n, () => this._onButtonClick.fire(e)), this._domNode.appendChild(n);
      });
    }
  },
  tYs = class extends at {
    constructor(t, e, n) {
      super(), this.renderEmitter = this._register(new Ze()), this.onDidRender = this.renderEmitter.event, this.menuChangeDisposables = this._register(new Pt()), this.menu = this._register(e.createMenu(t, n));
    }
    render() {
      this.menuChangeDisposables.clear();
      const t = this._register(new Pt()),
        e = () => {
          if (t.clear(), !this.isVisible()) return;
          let n = Vnt(this.menu.getActions({
            renderShortTitle: !0,
            shouldForwardArgs: !0
          }));
          if (n.length !== 0) if (n.length > 2 && (n = n.slice(0, 2)), n.length === 1) {
            const [i] = n,
              r = this.createWidget(i, t);
            t.add(r), t.add(r.onClick(() => i.run(this.getActionArg()))), r.render();
          } else {
            const i = this.createMultiWidget(n, t);
            t.add(i), t.add(i.onButtonClick(r => {
              n[r].run(this.getActionArg());
            })), i.render();
          }
        };
      this.menuChangeDisposables.add(this.menu.onDidChange(e)), e();
    }
    getActionArg() {}
    isVisible() {
      return !0;
    }
  };
tYs = Ae([F(1, Db), F(2, Dr)], tYs);
var hwb = class extends tYs {
  constructor(t, e, n, i) {
    super(t.menuId, n, i), this.options = t, this.instantiationService = e, this.render();
  }
  createWidget(t, e) {
    const n = this.instantiationService.createInstance(uwb, t.label),
      i = n.getDomNode();
    return this.options.container.appendChild(i), e.add(On(() => i.remove())), n;
  }
  createMultiWidget(t, e) {
    const n = t.map(s => ({
        label: s.label,
        action: s
      })),
      i = this.instantiationService.createInstance(dwb, n),
      r = i.getDomNode();
    return this.options.container.appendChild(r), e.add(On(() => r.remove())), i;
  }
  getActionArg() {
    return this.options.getActionArg();
  }
};
hwb = Ae([F(1, _n), F(2, Db), F(3, Dr)], hwb), ss(), Vi(), kt(), nu(), $o();
var M3t = class extends at {
  constructor(t) {
    super(), this.editorService = t, this._onHighlightRemoved = this._register(new Ze()), this.onHighlightRemoved = this._onHighlightRemoved.event, this.rangeHighlightDecorationId = null, this.editor = null, this.editorDisposables = this._register(new Pt());
  }
  removeHighlightRange() {
    if (this.editor && this.rangeHighlightDecorationId) {
      const t = this.rangeHighlightDecorationId;
      this.editor.changeDecorations(e => {
        e.removeDecoration(t);
      }), this._onHighlightRemoved.fire();
    }
    this.rangeHighlightDecorationId = null;
  }
  highlightRange(t, e) {
    e = e ?? this.getEditor(t), Z1(e) ? this.doHighlightRange(e, t) : Vbn(e) && Z1(e.activeCodeEditor) && this.doHighlightRange(e.activeCodeEditor, t);
  }
  doHighlightRange(t, e) {
    this.removeHighlightRange(), t.changeDecorations(n => {
      this.rangeHighlightDecorationId = n.addDecoration(e.range, this.createRangeHighlightDecoration(e.isWholeLine));
    }), this.setEditor(t);
  }
  getEditor(t) {
    const e = this.editorService.activeEditor?.resource;
    if (e && Xc(e, t.resource) && Z1(this.editorService.activeTextEditorControl)) return this.editorService.activeTextEditorControl;
  }
  setEditor(t) {
    this.editor !== t && (this.editorDisposables.clear(), this.editor = t, this.editorDisposables.add(this.editor.onDidChangeCursorPosition(e => {
      (e.reason === 0 || e.reason === 3 || e.reason === 5 || e.reason === 6) && this.removeHighlightRange();
    })), this.editorDisposables.add(this.editor.onDidChangeModel(() => {
      this.removeHighlightRange();
    })), this.editorDisposables.add(this.editor.onDidDispose(() => {
      this.removeHighlightRange(), this.editor = null;
    })));
  }
  createRangeHighlightDecoration(t = !0) {
    return t ? M3t._WHOLE_LINE_RANGE_HIGHLIGHT : M3t._RANGE_HIGHLIGHT;
  }
  dispose() {
    super.dispose(), this.editor?.getModel() && (this.removeHighlightRange(), this.editor = null);
  }
};
M3t._WHOLE_LINE_RANGE_HIGHLIGHT = eg.register({
  description: "codeeditor-range-highlight-whole",
  stickiness: 1,
  className: "rangeHighlight",
  isWholeLine: !0
}), M3t._RANGE_HIGHLIGHT = eg.register({
  description: "codeeditor-range-highlight",
  stickiness: 1,
  className: "rangeHighlight"
}), M3t = Ae([F(0, mr)], M3t);
var nYs = class extends uwb {
  constructor(t, e, n, i) {
    super(n && i.lookupKeybinding(n) ? `${e} (${i.lookupKeybinding(n).getLabel()})` : e), this.editor = t;
  }
  getId() {
    return "editor.overlayWidget.floatingClickWidget";
  }
  getPosition() {
    return {
      preference: 1
    };
  }
  render() {
    super.render(), this.editor.addOverlayWidget(this);
  }
  dispose() {
    this.editor.removeOverlayWidget(this), super.dispose();
  }
};
nYs = Ae([F(3, Nl)], nYs);
var Wjc = class extends dwb {
  constructor(t, e, n) {
    const i = e.map(r => ({
      ...r,
      label: r.action.id && n.lookupKeybinding(r.action.id) ? `${r.label} (${n.lookupKeybinding(r.action.id).getLabel()})` : r.label
    }));
    super(i), this.editor = t;
  }
  getId() {
    return "editor.overlayWidget.multiButtonFloatingWidget";
  }
  getPosition() {
    return {
      preference: 1
    };
  }
  render() {
    super.render(), this.editor.addOverlayWidget(this);
  }
  dispose() {
    this.editor.removeOverlayWidget(this), super.dispose();
  }
};
Wjc = Ae([F(2, Nl)], Wjc);
var hVi = class extends tYs {
  constructor(t, e, n, i) {
    super(Nt.EditorContent, n, i), this.editor = t, this.instantiationService = e, this.render();
  }
  createWidget(t) {
    return this.instantiationService.createInstance(nYs, this.editor, t.label, t.id);
  }
  createMultiWidget(t) {
    const e = t.map(n => ({
      label: n.label,
      action: n
    }));
    return this.instantiationService.createInstance(Wjc, this.editor, e);
  }
  isVisible() {
    return !(this.editor instanceof Kve) && this.editor?.hasModel() && !this.editor.getOption(63);
  }
  getActionArg() {
    return this.editor.getModel()?.uri;
  }
};
hVi.ID = "editor.contrib.floatingClickMenu", hVi = Ae([F(1, _n), F(2, Db), F(3, Dr)], hVi), sa(), E(), Ve(), ZI(), bd(), $o(), vxt(), Nd(), G4(), Xi(), oT(), hu(), zp();
var pVi = class extends at {
  constructor(t, e, n, i, r, s, o, a) {
    super(), this.filesConfigurationService = t, this.hostService = e, this.editorService = n, this.editorGroupService = i, this.workingCopyService = r, this.logService = s, this.markerService = o, this.uriIdentityService = a, this.scheduledAutoSavesAfterDelay = new Map(), this.lastActiveEditor = void 0, this.lastActiveGroupId = void 0, this.lastActiveEditorControlDisposable = this._register(new Pt()), this.waitingOnConditionAutoSaveWorkingCopies = new od(l => this.uriIdentityService.extUri.getComparisonKey(l)), this.waitingOnConditionAutoSaveEditors = new od(l => this.uriIdentityService.extUri.getComparisonKey(l));
    for (const l of this.workingCopyService.dirtyWorkingCopies) this.onDidRegister(l);
    this.registerListeners();
  }
  registerListeners() {
    this._register(this.hostService.onDidChangeFocus(t => this.onWindowFocusChange(t))), this._register(this.hostService.onDidChangeActiveWindow(() => this.onActiveWindowChange())), this._register(this.editorService.onDidActiveEditorChange(() => this.onDidActiveEditorChange())), this._register(this.filesConfigurationService.onDidChangeAutoSaveConfiguration(() => this.onDidChangeAutoSaveConfiguration())), this._register(this.workingCopyService.onDidRegister(t => this.onDidRegister(t))), this._register(this.workingCopyService.onDidUnregister(t => this.onDidUnregister(t))), this._register(this.workingCopyService.onDidChangeDirty(t => this.onDidChangeDirty(t))), this._register(this.workingCopyService.onDidChangeContent(t => this.onDidChangeContent(t))), this._register(this.markerService.onMarkerChanged(t => this.onConditionChanged(t, 3))), this._register(this.filesConfigurationService.onDidChangeAutoSaveDisabled(t => this.onConditionChanged([t], 4)));
  }
  onConditionChanged(t, e) {
    for (const n of t) {
      const i = this.waitingOnConditionAutoSaveWorkingCopies.get(n);
      if (i?.condition === e) i.workingCopy.isDirty() && this.filesConfigurationService.getAutoSaveMode(i.workingCopy.resource, i.reason).mode !== 0 && (this.discardAutoSave(i.workingCopy), this.logService.trace("[editor auto save] running auto save from condition change event", i.workingCopy.resource.toString(), i.workingCopy.typeId), i.workingCopy.save({
        reason: i.reason
      }));else {
        const r = this.waitingOnConditionAutoSaveEditors.get(n);
        r?.condition === e && !r.editor.editor.isDisposed() && r.editor.editor.isDirty() && this.filesConfigurationService.getAutoSaveMode(r.editor.editor, r.reason).mode !== 0 && (this.waitingOnConditionAutoSaveEditors.delete(n), this.logService.trace(`[editor auto save] running auto save from condition change event with reason ${r.reason}`), this.editorService.save(r.editor, {
          reason: r.reason
        }));
      }
    }
  }
  onWindowFocusChange(t) {
    t || this.maybeTriggerAutoSave(4);
  }
  onActiveWindowChange() {
    this.maybeTriggerAutoSave(4);
  }
  onDidActiveEditorChange() {
    this.lastActiveEditor && typeof this.lastActiveGroupId == "number" && this.maybeTriggerAutoSave(3, {
      groupId: this.lastActiveGroupId,
      editor: this.lastActiveEditor
    });
    const t = tDn(this.editorGroupService),
      e = this.lastActiveEditor = t.activeEditor ?? void 0;
    this.lastActiveGroupId = t.id, this.lastActiveEditorControlDisposable.clear();
    const n = this.editorService.activeEditorPane;
    e && n && this.lastActiveEditorControlDisposable.add(n.onDidBlur(() => {
      this.maybeTriggerAutoSave(3, {
        groupId: t.id,
        editor: e
      });
    }));
  }
  maybeTriggerAutoSave(t, e) {
    if (e) {
      if (!e.editor.isDirty() || e.editor.isReadonly() || e.editor.hasCapability(4)) return;
      const n = this.filesConfigurationService.getAutoSaveMode(e.editor, t);
      n.mode !== 0 ? (t === 4 && (n.mode === 3 || n.mode === 4) || t === 3 && n.mode === 3) && (this.logService.trace(`[editor auto save] triggering auto save with reason ${t}`), this.editorService.save(e, {
        reason: t
      })) : e.editor.resource && (n.reason === 3 || n.reason === 4) && this.waitingOnConditionAutoSaveEditors.set(e.editor.resource, {
        editor: e,
        reason: t,
        condition: n.reason
      });
    } else this.saveAllDirtyAutoSaveables(t);
  }
  onDidChangeAutoSaveConfiguration() {
    let t;
    switch (this.filesConfigurationService.getAutoSaveMode(void 0).mode) {
      case 3:
        t = 3;
        break;
      case 4:
        t = 4;
        break;
      case 1:
      case 2:
        t = 2;
        break;
    }
    t && this.saveAllDirtyAutoSaveables(t);
  }
  saveAllDirtyAutoSaveables(t) {
    for (const e of this.workingCopyService.dirtyWorkingCopies) {
      if (e.capabilities & 2) continue;
      const n = this.filesConfigurationService.getAutoSaveMode(e.resource, t);
      n.mode !== 0 ? e.save({
        reason: t
      }) : (n.reason === 3 || n.reason === 4) && this.waitingOnConditionAutoSaveWorkingCopies.set(e.resource, {
        workingCopy: e,
        reason: t,
        condition: n.reason
      });
    }
  }
  onDidRegister(t) {
    t.isDirty() && this.scheduleAutoSave(t);
  }
  onDidUnregister(t) {
    this.discardAutoSave(t);
  }
  onDidChangeDirty(t) {
    t.isDirty() ? this.scheduleAutoSave(t) : this.discardAutoSave(t);
  }
  onDidChangeContent(t) {
    t.isDirty() && this.scheduleAutoSave(t);
  }
  scheduleAutoSave(t) {
    if (t.capabilities & 2) return;
    const e = this.filesConfigurationService.getAutoSaveConfiguration(t.resource).autoSaveDelay;
    if (typeof e != "number") return;
    this.discardAutoSave(t), this.logService.trace(`[editor auto save] scheduling auto save after ${e}ms`, t.resource.toString(), t.typeId);
    const n = setTimeout(() => {
      if (this.discardAutoSave(t), t.isDirty()) {
        const r = this.filesConfigurationService.getAutoSaveMode(t.resource, 2);
        r.mode !== 0 ? (this.logService.trace("[editor auto save] running auto save", t.resource.toString(), t.typeId), t.save({
          reason: 2
        })) : (r.reason === 3 || r.reason === 4) && this.waitingOnConditionAutoSaveWorkingCopies.set(t.resource, {
          workingCopy: t,
          reason: 2,
          condition: r.reason
        });
      }
    }, e);
    this.scheduledAutoSavesAfterDelay.set(t, On(() => {
      this.logService.trace("[editor auto save] clearing pending auto save", t.resource.toString(), t.typeId), clearTimeout(n);
    }));
  }
  discardAutoSave(t) {
    Bc(this.scheduledAutoSavesAfterDelay.get(t)), this.scheduledAutoSavesAfterDelay.delete(t), this.waitingOnConditionAutoSaveWorkingCopies.delete(t.resource), this.waitingOnConditionAutoSaveEditors.delete(t.resource);
  }
};
pVi.ID = "workbench.contrib.editorAutoSave", pVi = Ae([F(0, gT), F(1, Ec), F(2, mr), F(3, wa), F(4, i5), F(5, Ni), F(6, q3), F(7, rh)], pVi), qqe(), gss(), Yi(), vs(), v_(), E(), Yi(), Ve(), Sn(), E(), qt(), To(), hu(), kt(), cd(), I9e(), Yi(), Fle(), OV(), fxt(), NXt(), Rr(), Sn(), zp(), fs(), LF(), Ve(), Un();