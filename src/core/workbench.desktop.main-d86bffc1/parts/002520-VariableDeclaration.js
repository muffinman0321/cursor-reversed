var Qqp = Zqp,
  Zyr = class extends vt {
    constructor(e, t, n) {
      super(e), this.prefix = t, this.itemActivation = n;
    }
    async run(e) {
      const t = e.get(Yr),
        n = e.get(Vs),
        i = t.lookupKeybindings(this.desc.id);
      n.quickAccess.show(this.prefix, {
        quickNavigateConfiguration: {
          keybindings: i
        },
        itemActivation: this.itemActivation
      });
    }
  },
  zLy = class extends Zyr {
    constructor() {
      super({
        id: "workbench.action.quickOpenPreviousRecentlyUsedEditor",
        title: De(3603, "Quick Open Previous Recently Used Editor"),
        f1: !0,
        category: Kn.View
      }, VTe.PREFIX, void 0);
    }
  },
  KLy = class extends Zyr {
    constructor() {
      super({
        id: "workbench.action.quickOpenLeastRecentlyUsedEditor",
        title: De(3604, "Quick Open Least Recently Used Editor"),
        f1: !0,
        category: Kn.View
      }, VTe.PREFIX, void 0);
    }
  },
  YLy = class extends Zyr {
    constructor() {
      super({
        id: "workbench.action.quickOpenPreviousRecentlyUsedEditorInGroup",
        title: De(3605, "Quick Open Previous Recently Used Editor in Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Me.CtrlCmd | ve.Tab,
          mac: {
            primary: Me.WinCtrl | ve.Tab
          }
        },
        precondition: he.and(GYt.toNegated(), he.or(mn.focus, Uv), he.or(iNe.agentsPaneFocused.negate(), aen), he.or(he.has("composerFocused").negate(), aen), BEe.negate(), he.or(wrt.negate(), Or.focus), he.or(LUn.negate(), aen)),
        category: Kn.View
      }, jTe.PREFIX, void 0);
    }
  },
  XLy = class extends Zyr {
    constructor() {
      super({
        id: "workbench.action.quickOpenLeastRecentlyUsedEditorInGroup",
        title: De(3606, "Quick Open Least Recently Used Editor in Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Me.CtrlCmd | Me.Shift | ve.Tab,
          mac: {
            primary: Me.WinCtrl | Me.Shift | ve.Tab
          }
        },
        precondition: he.and(GYt.toNegated(), he.or(mn.focus, Uv), he.or(iNe.agentsPaneFocused.negate(), aen), he.or(he.has("composerFocused").negate(), aen), BEe.negate(), he.or(wrt.negate(), Or.focus), he.or(LUn.negate(), aen)),
        category: Kn.View
      }, jTe.PREFIX, rG.LAST);
    }
  },
  Jqp = class S8a extends vt {
    constructor() {
      super({
        id: S8a.ID,
        title: De(3607, "Quick Open Previous Editor from History"),
        f1: !0
      });
    }
    async run(t) {
      const n = t.get(Yr),
        i = t.get(Vs),
        r = t.get(ys),
        s = n.lookupKeybindings(S8a.ID);
      let o;
      r.activeGroup.count === 0 && (o = rG.FIRST), i.quickAccess.show("", {
        quickNavigateConfiguration: {
          keybindings: s
        },
        itemActivation: o
      });
    }
  };
Jqp.ID = "workbench.action.openPreviousEditorFromHistory";
var ZLy = Jqp,
  QLy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.openNextRecentlyUsedEditor",
        title: De(3608, "Open Next Recently Used Editor"),
        f1: !0,
        category: Kn.View
      });
    }
    async run(e) {
      e.get(h0).openNextRecentlyUsedEditor();
    }
  },
  JLy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.openPreviousRecentlyUsedEditor",
        title: De(3609, "Open Previous Recently Used Editor"),
        f1: !0,
        category: Kn.View
      });
    }
    async run(e) {
      e.get(h0).openPreviouslyUsedEditor();
    }
  },
  eNy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.openNextRecentlyUsedEditorInGroup",
        title: De(3610, "Open Next Recently Used Editor In Group"),
        f1: !0,
        category: Kn.View
      });
    }
    async run(e) {
      const t = e.get(h0),
        n = e.get(ys);
      t.openNextRecentlyUsedEditor(n.activeGroup.id);
    }
  },
  tNy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.openPreviousRecentlyUsedEditorInGroup",
        title: De(3611, "Open Previous Recently Used Editor In Group"),
        f1: !0,
        category: Kn.View
      });
    }
    async run(e) {
      const t = e.get(h0),
        n = e.get(ys);
      t.openPreviouslyUsedEditor(n.activeGroup.id);
    }
  },
  nNy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.clearEditorHistory",
        title: De(3612, "Clear Editor History"),
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(Mc),
        n = e.get(h0),
        {
          confirmed: i
        } = await t.confirm({
          type: "warning",
          message: k(3533, null),
          detail: k(3534, null),
          primaryButton: k(3535, null)
        });
      i && n.clear();
    }
  },
  iNy = class extends YR {
    constructor() {
      super({
        id: "workbench.action.moveEditorLeftInGroup",
        title: De(3613, "Move Editor Left"),
        keybinding: {
          weight: 200,
          primary: Me.CtrlCmd | Me.Shift | ve.PageUp,
          mac: {
            primary: Js(Th, Me.CtrlCmd | Me.Shift | ve.LeftArrow)
          }
        },
        f1: !0,
        category: Kn.View
      }, Fye, {
        to: "left"
      });
    }
  },
  rNy = class extends YR {
    constructor() {
      super({
        id: "workbench.action.moveEditorRightInGroup",
        title: De(3614, "Move Editor Right"),
        keybinding: {
          weight: 200,
          primary: Me.CtrlCmd | Me.Shift | ve.PageDown,
          mac: {
            primary: Js(Th, Me.CtrlCmd | Me.Shift | ve.RightArrow)
          }
        },
        f1: !0,
        category: Kn.View
      }, Fye, {
        to: "right"
      });
    }
  },
  sNy = class extends YR {
    constructor() {
      super({
        id: "workbench.action.moveEditorToPreviousGroup",
        title: De(3615, "Move Editor into Previous Group"),
        keybinding: {
          weight: 200,
          primary: Me.CtrlCmd | Me.Alt | ve.LeftArrow,
          mac: {
            primary: Me.CtrlCmd | Me.WinCtrl | ve.LeftArrow
          }
        },
        f1: !0,
        category: Kn.View
      }, Fye, {
        to: "previous",
        by: "group"
      });
    }
  },
  oNy = class extends YR {
    constructor() {
      super({
        id: "workbench.action.moveEditorToNextGroup",
        title: De(3616, "Move Editor into Next Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Me.CtrlCmd | Me.Alt | ve.RightArrow,
          mac: {
            primary: Me.CtrlCmd | Me.WinCtrl | ve.RightArrow
          }
        },
        category: Kn.View
      }, Fye, {
        to: "next",
        by: "group"
      });
    }
  },
  aNy = class extends YR {
    constructor() {
      super({
        id: "workbench.action.moveEditorToAboveGroup",
        title: De(3617, "Move Editor into Group Above"),
        f1: !0,
        category: Kn.View
      }, Fye, {
        to: "up",
        by: "group"
      });
    }
  },
  cNy = class extends YR {
    constructor() {
      super({
        id: "workbench.action.moveEditorToBelowGroup",
        title: De(3618, "Move Editor into Group Below"),
        f1: !0,
        category: Kn.View
      }, Fye, {
        to: "down",
        by: "group"
      });
    }
  },
  lNy = class extends YR {
    constructor() {
      super({
        id: "workbench.action.moveEditorToLeftGroup",
        title: De(3619, "Move Editor into Left Group"),
        f1: !0,
        category: Kn.View
      }, Fye, {
        to: "left",
        by: "group"
      });
    }
  },
  uNy = class extends YR {
    constructor() {
      super({
        id: "workbench.action.moveEditorToRightGroup",
        title: De(3620, "Move Editor into Right Group"),
        f1: !0,
        category: Kn.View
      }, Fye, {
        to: "right",
        by: "group"
      });
    }
  },
  dNy = class extends YR {
    constructor() {
      super({
        id: "workbench.action.moveEditorToFirstGroup",
        title: De(3621, "Move Editor into First Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Me.Shift | Me.Alt | ve.Digit1,
          mac: {
            primary: Me.CtrlCmd | Me.WinCtrl | ve.Digit1
          }
        },
        category: Kn.View
      }, Fye, {
        to: "first",
        by: "group"
      });
    }
  },
  hNy = class extends YR {
    constructor() {
      super({
        id: "workbench.action.moveEditorToLastGroup",
        title: De(3622, "Move Editor into Last Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Me.Shift | Me.Alt | ve.Digit9,
          mac: {
            primary: Me.CtrlCmd | Me.WinCtrl | ve.Digit9
          }
        },
        category: Kn.View
      }, Fye, {
        to: "last",
        by: "group"
      });
    }
  },
  pNy = class extends YR {
    constructor() {
      super({
        id: "workbench.action.splitEditorToPreviousGroup",
        title: De(3623, "Split Editor into Previous Group"),
        f1: !0,
        category: Kn.View
      }, A2e, {
        to: "previous",
        by: "group"
      });
    }
  },
  mNy = class extends YR {
    constructor() {
      super({
        id: "workbench.action.splitEditorToNextGroup",
        title: De(3624, "Split Editor into Next Group"),
        f1: !0,
        category: Kn.View
      }, A2e, {
        to: "next",
        by: "group"
      });
    }
  },
  gNy = class extends YR {
    constructor() {
      super({
        id: "workbench.action.splitEditorToAboveGroup",
        title: De(3625, "Split Editor into Group Above"),
        f1: !0,
        category: Kn.View
      }, A2e, {
        to: "up",
        by: "group"
      });
    }
  },
  fNy = class extends YR {
    constructor() {
      super({
        id: "workbench.action.splitEditorToBelowGroup",
        title: De(3626, "Split Editor into Group Below"),
        f1: !0,
        category: Kn.View
      }, A2e, {
        to: "down",
        by: "group"
      });
    }
  },
  Oia = class extends YR {
    constructor() {
      super({
        id: "workbench.action.splitEditorToLeftGroup",
        title: De(3627, "Split Editor into Left Group"),
        f1: !0,
        category: Kn.View
      }, A2e, {
        to: "left",
        by: "group"
      });
    }
  };
Oia.ID = "workbench.action.splitEditorToLeftGroup", Oia.LABEL = k(3536, null);
var vNy = class extends YR {
    constructor() {
      super({
        id: "workbench.action.splitEditorToRightGroup",
        title: De(3628, "Split Editor into Right Group"),
        f1: !0,
        category: Kn.View
      }, A2e, {
        to: "right",
        by: "group"
      });
    }
  },
  _Ny = class extends YR {
    constructor() {
      super({
        id: "workbench.action.splitEditorToFirstGroup",
        title: De(3629, "Split Editor into First Group"),
        f1: !0,
        category: Kn.View
      }, A2e, {
        to: "first",
        by: "group"
      });
    }
  },
  bNy = class extends YR {
    constructor() {
      super({
        id: "workbench.action.splitEditorToLastGroup",
        title: De(3630, "Split Editor into Last Group"),
        f1: !0,
        category: Kn.View
      }, A2e, {
        to: "last",
        by: "group"
      });
    }
  },
  ezp = class teg extends YR {
    constructor() {
      super({
        id: teg.ID,
        title: De(3631, "Single Column Editor Layout"),
        f1: !0,
        category: Kn.View
      }, R2e, {
        groups: [{}],
        orientation: 0
      });
    }
  };
ezp.ID = "workbench.action.editorLayoutSingle";
var tzp = ezp,
  nzp = class neg extends YR {
    constructor() {
      super({
        id: neg.ID,
        title: De(3632, "Two Columns Editor Layout"),
        f1: !0,
        category: Kn.View
      }, R2e, {
        groups: [{}, {}],
        orientation: 0
      });
    }
  };
nzp.ID = "workbench.action.editorLayoutTwoColumns";
var izp = nzp,
  rzp = class ieg extends YR {
    constructor() {
      super({
        id: ieg.ID,
        title: De(3633, "Three Columns Editor Layout"),
        f1: !0,
        category: Kn.View
      }, R2e, {
        groups: [{}, {}, {}],
        orientation: 0
      });
    }
  };
rzp.ID = "workbench.action.editorLayoutThreeColumns";
var szp = rzp,
  ozp = class reg extends YR {
    constructor() {
      super({
        id: reg.ID,
        title: De(3634, "Two Rows Editor Layout"),
        f1: !0,
        category: Kn.View
      }, R2e, {
        groups: [{}, {}],
        orientation: 1
      });
    }
  };
ozp.ID = "workbench.action.editorLayoutTwoRows";
var azp = ozp,
  czp = class seg extends YR {
    constructor() {
      super({
        id: seg.ID,
        title: De(3635, "Three Rows Editor Layout"),
        f1: !0,
        category: Kn.View
      }, R2e, {
        groups: [{}, {}, {}],
        orientation: 1
      });
    }
  };
czp.ID = "workbench.action.editorLayoutThreeRows";
var lzp = czp,
  uzp = class oeg extends YR {
    constructor() {
      super({
        id: oeg.ID,
        title: De(3636, "Grid Editor Layout (2x2)"),
        f1: !0,
        category: Kn.View
      }, R2e, {
        groups: [{
          groups: [{}, {}]
        }, {
          groups: [{}, {}]
        }],
        orientation: 0
      });
    }
  };
uzp.ID = "workbench.action.editorLayoutTwoByTwoGrid";
var dzp = uzp,
  hzp = class aeg extends YR {
    constructor() {
      super({
        id: aeg.ID,
        title: De(3637, "Two Columns Bottom Editor Layout"),
        f1: !0,
        category: Kn.View
      }, R2e, {
        groups: [{}, {
          groups: [{}, {}]
        }],
        orientation: 1
      });
    }
  };
hzp.ID = "workbench.action.editorLayoutTwoColumnsBottom";
var pzp = hzp,
  mzp = class ceg extends YR {
    constructor() {
      super({
        id: ceg.ID,
        title: De(3638, "Two Rows Right Editor Layout"),
        f1: !0,
        category: Kn.View
      }, R2e, {
        groups: [{}, {
          groups: [{}, {}]
        }],
        orientation: 0
      });
    }
  };
mzp.ID = "workbench.action.editorLayoutTwoRowsRight";
var gzp = mzp,
  Qyr = class extends vt {
    constructor(e, t) {
      super(e), this.direction = t;
    }
    async run(e) {
      const t = e.get(ys),
        n = e.get(Vc),
        i = _C(),
        r = n.hasFocus("workbench.parts.editor") || i.activeElement === i.body,
        s = t.addGroup(t.activeGroup, this.direction);
      t.activateGroup(s), r && s.focus();
    }
  },
  yNy = class extends Qyr {
    constructor() {
      super({
        id: "workbench.action.newGroupLeft",
        title: De(3639, "New Editor Group to the Left"),
        f1: !0,
        category: Kn.View
      }, 2);
    }
  },
  SNy = class extends Qyr {
    constructor() {
      super({
        id: "workbench.action.newGroupRight",
        title: De(3640, "New Editor Group to the Right"),
        f1: !0,
        category: Kn.View
      }, 3);
    }
  },
  kNy = class extends Qyr {
    constructor() {
      super({
        id: "workbench.action.newGroupAbove",
        title: De(3641, "New Editor Group Above"),
        f1: !0,
        category: Kn.View
      }, 0);
    }
  },
  wNy = class extends Qyr {
    constructor() {
      super({
        id: "workbench.action.newGroupBelow",
        title: De(3642, "New Editor Group Below"),
        f1: !0,
        category: Kn.View
      }, 1);
    }
  },
  CNy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.toggleEditorType",
        title: De(3643, "Toggle Editor Type"),
        f1: !0,
        category: Kn.View,
        precondition: krt
      });
    }
    async run(e) {
      const t = e.get(hn),
        n = e.get(Vx),
        i = t.activeEditorPane;
      if (!i) return;
      const r = Cd.getCanonicalUri(i.input);
      if (!r) return;
      const s = n.getEditors(r).map(o => o.id).filter(o => o !== i.input.editorId);
      s.length !== 0 && (await t.replaceEditors([{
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
  TNy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.reopenTextEditor",
        title: De(3644, "Reopen Editor with Text Editor"),
        f1: !0,
        category: Kn.View,
        precondition: krt
      });
    }
    async run(e) {
      const t = e.get(hn),
        n = t.activeEditorPane;
      if (!n) return;
      const i = Cd.getCanonicalUri(n.input);
      i && (await t.replaceEditors([{
        editor: n.input,
        replacement: {
          resource: i,
          options: {
            override: yS.id
          }
        }
      }], n.group));
    }
  },
  fzp = class extends vt {
    constructor(e, t, n, i) {
      super({
        id: e,
        title: t,
        category: Kn.View,
        precondition: he.and(Uv, Ru.Scheme.isEqualTo("cursor-browser").negate()),
        keybinding: n,
        f1: !0
      }), this.move = i;
    }
    async run(e, ...t) {
      const n = e.get(ys),
        i = e.get(hn),
        r = e.get(fu),
        s = K2(t, i, n, r);
      if (!s.groupedEditors.length) return;
      const o = await n.createAuxiliaryEditorPart(),
        {
          group: a,
          editors: c
        } = s.groupedEditors[0],
        l = clr(a, c, s.preserveFocus);
      this.move ? a.moveEditors(l, o.activeGroup) : a.copyEditors(l, o.activeGroup), o.activeGroup.focus();
    }
  },
  ENy = class extends fzp {
    constructor() {
      super(F8n, {
        ...De(3645, "Move Editor into New Window"),
        mnemonicTitle: k(3537, null)
      }, void 0, !0);
    }
  },
  INy = class extends fzp {
    constructor() {
      super(Jur, {
        ...De(3646, "Copy Editor into New Window"),
        mnemonicTitle: k(3538, null)
      }, {
        primary: Js(Pd, ve.KeyO),
        weight: 200,
        mac: {
          primary: Js(Th, ve.KeyO)
        }
      }, !1);
    }
  },
  vzp = class extends vt {
    constructor(e, t, n) {
      super({
        id: e,
        title: t,
        precondition: Ru.Scheme.isEqualTo("cursor-browser").negate(),
        category: Kn.View,
        f1: !0
      }), this.move = n;
    }
    async run(e) {
      const t = e.get(ys),
        n = t.activeGroup,
        i = await t.createAuxiliaryEditorPart();
      t.mergeGroup(n, i.activeGroup, {
        mode: this.move ? 1 : 0
      }), i.activeGroup.focus();
    }
  },
  xNy = class extends vzp {
    constructor() {
      super(R4o, {
        ...De(3647, "Move Editor Group into New Window"),
        mnemonicTitle: k(3539, null)
      }, !0);
    }
  },
  ANy = class extends vzp {
    constructor() {
      super(M4o, {
        ...De(3648, "Copy Editor Group into New Window"),
        mnemonicTitle: k(3540, null)
      }, !1);
    }
  },
  RNy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.restoreEditorsToMainWindow",
        title: {
          ...De(3649, "Restore Editors into Main Window"),
          mnemonicTitle: k(3541, null)
        },
        f1: !0,
        precondition: _T,
        category: Kn.View
      });
    }
    async run(e) {
      const t = e.get(ys);
      t.mergeAllGroups(t.mainPart.activeGroup);
    }
  },
  MNy = class extends vt {
    constructor() {
      super({
        id: D4o,
        title: {
          ...De(3650, "New Empty Editor Window"),
          mnemonicTitle: k(3542, null)
        },
        f1: !0,
        category: Kn.View
      });
    }
    async run(e) {
      (await e.get(ys).createAuxiliaryEditorPart()).activeGroup.focus();
    }
  };
x4(), nsp(), aEe(), ob(), dn(), qn(), Cc(), I(), Ct(), we(), Ui(), Dv(), E$(), Av(), I(), Jt(), QO(), Ct(), we(), mm(), ni(), dn(), nt(), oc();
var _zp = class extends mR {
    constructor(e) {
      super(), this.label = e, this._onClick = this._register(new be()), this.onClick = this._onClick.event, this._domNode = ze(".floating-click-widget"), this._domNode.style.padding = "6px 11px", this._domNode.style.borderRadius = "2px", this._domNode.style.cursor = "pointer", this._domNode.style.zIndex = "1";
    }
    getDomNode() {
      return this._domNode;
    }
    render() {
      Hd(this._domNode), this._domNode.style.backgroundColor = Kgt(pee, Ps(Fh)), this._domNode.style.color = Kgt(vue, Ps(l1)), this._domNode.style.border = `1px solid ${Ps(hc)}`, Ze(this._domNode, ze("")).textContent = this.label, this.onclick(this._domNode, () => this._onClick.fire());
    }
  },
  bzp = class extends mR {
    constructor(e) {
      super(), this.buttons = e, this._onButtonClick = this._register(new be()), this.onButtonClick = this._onButtonClick.event, this._domNode = ze(".multi-button-floating-widget"), this._domNode.style.display = "flex", this._domNode.style.gap = "8px", this._domNode.style.zIndex = "1";
    }
    getDomNode() {
      return this._domNode;
    }
    render() {
      Hd(this._domNode), this.buttons.forEach((e, t) => {
        const n = ze(".floating-click-widget");
        n.style.padding = "6px 11px", n.style.borderRadius = "2px", n.style.cursor = "pointer", n.style.backgroundColor = Kgt(pee, Ps(Fh)), n.style.color = Kgt(vue, Ps(l1)), n.style.border = `1px solid ${Ps(hc)}`, Ze(n, ze("")).textContent = e.label, this.onclick(n, () => this._onButtonClick.fire(t)), this._domNode.appendChild(n);
      });
    }
  },
  Jyr = class extends Ee {
    constructor(e, t, n) {
      super(), this.renderEmitter = this._register(new be()), this.onDidRender = this.renderEmitter.event, this.menuChangeDisposables = this._register(new We()), this.menu = this._register(t.createMenu(e, n));
    }
    render() {
      this.menuChangeDisposables.clear();
      const e = this._register(new We()),
        t = () => {
          if (e.clear(), !this.isVisible()) return;
          let n = HY(this.menu.getActions({
            renderShortTitle: !0,
            shouldForwardArgs: !0
          }));
          if (n.length !== 0) if (n.length > 2 && (n = n.slice(0, 2)), n.length === 1) {
            const [i] = n,
              r = this.createWidget(i, e);
            e.add(r), e.add(r.onClick(() => i.run(this.getActionArg()))), r.render();
          } else {
            const i = this.createMultiWidget(n, e);
            e.add(i), e.add(i.onButtonClick(r => {
              n[r].run(this.getActionArg());
            })), i.render();
          }
        };
      this.menuChangeDisposables.add(this.menu.onDidChange(t)), t();
    }
    getActionArg() {}
    isVisible() {
      return !0;
    }
  };
Jyr = re([C(1, hu), C(2, Tn)], Jyr);
var Fia = class extends Jyr {
  constructor(e, t, n, i) {
    super(e.menuId, n, i), this.options = e, this.instantiationService = t, this.render();
  }
  createWidget(e, t) {
    const n = this.instantiationService.createInstance(_zp, e.label),
      i = n.getDomNode();
    return this.options.container.appendChild(i), t.add(en(() => i.remove())), n;
  }
  createMultiWidget(e, t) {
    const n = e.map(s => ({
        label: s.label,
        action: s
      })),
      i = this.instantiationService.createInstance(bzp, n),
      r = i.getDomNode();
    return this.options.container.appendChild(r), t.add(en(() => r.remove())), i;
  }
  getActionArg() {
    return this.options.getActionArg();
  }
};
Fia = re([C(1, wt), C(2, hu), C(3, Tn)], Fia), ni(), dn(), nt(), ao(), $i();
var RWe = class extends Ee {
  constructor(e) {
    super(), this.editorService = e, this._onHighlightRemoved = this._register(new be()), this.onHighlightRemoved = this._onHighlightRemoved.event, this.rangeHighlightDecorationId = null, this.editor = null, this.editorDisposables = this._register(new We());
  }
  removeHighlightRange() {
    if (this.editor && this.rangeHighlightDecorationId) {
      const e = this.rangeHighlightDecorationId;
      this.editor.changeDecorations(t => {
        t.removeDecoration(e);
      }), this._onHighlightRemoved.fire();
    }
    this.rangeHighlightDecorationId = null;
  }
  highlightRange(e, t) {
    t = t ?? this.getEditor(e), Wp(t) ? this.doHighlightRange(t, e) : a9t(t) && Wp(t.activeCodeEditor) && this.doHighlightRange(t.activeCodeEditor, e);
  }
  doHighlightRange(e, t) {
    this.removeHighlightRange(), e.changeDecorations(n => {
      this.rangeHighlightDecorationId = n.addDecoration(t.range, this.createRangeHighlightDecoration(t.isWholeLine));
    }), this.setEditor(e);
  }
  getEditor(e) {
    const t = this.editorService.activeEditor?.resource;
    if (t && xc(t, e.resource) && Wp(this.editorService.activeTextEditorControl)) return this.editorService.activeTextEditorControl;
  }
  setEditor(e) {
    this.editor !== e && (this.editorDisposables.clear(), this.editor = e, this.editorDisposables.add(this.editor.onDidChangeCursorPosition(t => {
      (t.reason === 0 || t.reason === 3 || t.reason === 5 || t.reason === 6) && this.removeHighlightRange();
    })), this.editorDisposables.add(this.editor.onDidChangeModel(() => {
      this.removeHighlightRange();
    })), this.editorDisposables.add(this.editor.onDidDispose(() => {
      this.removeHighlightRange(), this.editor = null;
    })));
  }
  createRangeHighlightDecoration(e = !0) {
    return e ? RWe._WHOLE_LINE_RANGE_HIGHLIGHT : RWe._RANGE_HIGHLIGHT;
  }
  dispose() {
    super.dispose(), this.editor?.getModel() && (this.removeHighlightRange(), this.editor = null);
  }
};
RWe._WHOLE_LINE_RANGE_HIGHLIGHT = Zd.register({
  description: "codeeditor-range-highlight-whole",
  stickiness: 1,
  className: "rangeHighlight",
  isWholeLine: !0
}), RWe._RANGE_HIGHLIGHT = Zd.register({
  description: "codeeditor-range-highlight",
  stickiness: 1,
  className: "rangeHighlight"
}), RWe = re([C(0, hn)], RWe);
var eSr = class extends _zp {
  constructor(e, t, n, i) {
    super(n && i.lookupKeybinding(n) ? `${t} (${i.lookupKeybinding(n).getLabel()})` : t), this.editor = e;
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
eSr = re([C(3, Yr)], eSr);
var Bia = class extends bzp {
  constructor(e, t, n) {
    const i = t.map(r => ({
      ...r,
      label: r.action.id && n.lookupKeybinding(r.action.id) ? `${r.label} (${n.lookupKeybinding(r.action.id).getLabel()})` : r.label
    }));
    super(i), this.editor = e;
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
Bia = re([C(2, Yr)], Bia);
var len = class extends Jyr {
  constructor(e, t, n, i) {
    super(Le.EditorContent, n, i), this.editor = e, this.instantiationService = t, this.render();
  }
  createWidget(e) {
    return this.instantiationService.createInstance(eSr, this.editor, e.label, e.id);
  }
  createMultiWidget(e) {
    const t = e.map(n => ({
      label: n.label,
      action: n
    }));
    return this.instantiationService.createInstance(Bia, this.editor, t);
  }
  isVisible() {
    return !(this.editor instanceof M6) && this.editor?.hasModel() && !this.editor.getOption(63);
  }
  getActionArg() {
    return this.editor.getModel()?.uri;
  }
};
len.ID = "editor.contrib.floatingClickMenu", len = re([C(1, wt), C(2, hu), C(3, Tn)], len), ms(), I(), we(), aE(), Ul(), $i(), Krt(), Gc(), gL(), Xn(), W_(), lc(), ul();
var mjn = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.filesConfigurationService = e, this.hostService = t, this.editorService = n, this.editorGroupService = i, this.workingCopyService = r, this.logService = s, this.markerService = o, this.uriIdentityService = a, this.scheduledAutoSavesAfterDelay = new Map(), this.lastActiveEditor = void 0, this.lastActiveGroupId = void 0, this.lastActiveEditorControlDisposable = this._register(new We()), this.waitingOnConditionAutoSaveWorkingCopies = new $c(c => this.uriIdentityService.extUri.getComparisonKey(c)), this.waitingOnConditionAutoSaveEditors = new $c(c => this.uriIdentityService.extUri.getComparisonKey(c));
    for (const c of this.workingCopyService.dirtyWorkingCopies) this.onDidRegister(c);
    this.registerListeners();
  }
  registerListeners() {
    this._register(this.hostService.onDidChangeFocus(e => this.onWindowFocusChange(e))), this._register(this.hostService.onDidChangeActiveWindow(() => this.onActiveWindowChange())), this._register(this.editorService.onDidActiveEditorChange(() => this.onDidActiveEditorChange())), this._register(this.filesConfigurationService.onDidChangeAutoSaveConfiguration(() => this.onDidChangeAutoSaveConfiguration())), this._register(this.workingCopyService.onDidRegister(e => this.onDidRegister(e))), this._register(this.workingCopyService.onDidUnregister(e => this.onDidUnregister(e))), this._register(this.workingCopyService.onDidChangeDirty(e => this.onDidChangeDirty(e))), this._register(this.workingCopyService.onDidChangeContent(e => this.onDidChangeContent(e))), this._register(this.markerService.onMarkerChanged(e => this.onConditionChanged(e, 3))), this._register(this.filesConfigurationService.onDidChangeAutoSaveDisabled(e => this.onConditionChanged([e], 4)));
  }
  onConditionChanged(e, t) {
    for (const n of e) {
      const i = this.waitingOnConditionAutoSaveWorkingCopies.get(n);
      if (i?.condition === t) i.workingCopy.isDirty() && this.filesConfigurationService.getAutoSaveMode(i.workingCopy.resource, i.reason).mode !== 0 && (this.discardAutoSave(i.workingCopy), this.logService.trace("[editor auto save] running auto save from condition change event", i.workingCopy.resource.toString(), i.workingCopy.typeId), i.workingCopy.save({
        reason: i.reason
      }));else {
        const r = this.waitingOnConditionAutoSaveEditors.get(n);
        r?.condition === t && !r.editor.editor.isDisposed() && r.editor.editor.isDirty() && this.filesConfigurationService.getAutoSaveMode(r.editor.editor, r.reason).mode !== 0 && (this.waitingOnConditionAutoSaveEditors.delete(n), this.logService.trace(`[editor auto save] running auto save from condition change event with reason ${r.reason}`), this.editorService.save(r.editor, {
          reason: r.reason
        }));
      }
    }
  }
  onWindowFocusChange(e) {
    e || this.maybeTriggerAutoSave(4);
  }
  onActiveWindowChange() {
    this.maybeTriggerAutoSave(4);
  }
  onDidActiveEditorChange() {
    this.lastActiveEditor && typeof this.lastActiveGroupId == "number" && this.maybeTriggerAutoSave(3, {
      groupId: this.lastActiveGroupId,
      editor: this.lastActiveEditor
    });
    const e = GXt(this.editorGroupService),
      t = this.lastActiveEditor = e.activeEditor ?? void 0;
    this.lastActiveGroupId = e.id, this.lastActiveEditorControlDisposable.clear();
    const n = this.editorService.activeEditorPane;
    t && n && this.lastActiveEditorControlDisposable.add(n.onDidBlur(() => {
      this.maybeTriggerAutoSave(3, {
        groupId: e.id,
        editor: t
      });
    }));
  }
  maybeTriggerAutoSave(e, t) {
    if (t) {
      if (!t.editor.isDirty() || t.editor.isReadonly() || t.editor.hasCapability(4)) return;
      const n = this.filesConfigurationService.getAutoSaveMode(t.editor, e);
      n.mode !== 0 ? (e === 4 && (n.mode === 3 || n.mode === 4) || e === 3 && n.mode === 3) && (this.logService.trace(`[editor auto save] triggering auto save with reason ${e}`), this.editorService.save(t, {
        reason: e
      })) : t.editor.resource && (n.reason === 3 || n.reason === 4) && this.waitingOnConditionAutoSaveEditors.set(t.editor.resource, {
        editor: t,
        reason: e,
        condition: n.reason
      });
    } else this.saveAllDirtyAutoSaveables(e);
  }
  onDidChangeAutoSaveConfiguration() {
    let e;
    switch (this.filesConfigurationService.getAutoSaveMode(void 0).mode) {
      case 3:
        e = 3;
        break;
      case 4:
        e = 4;
        break;
      case 1:
      case 2:
        e = 2;
        break;
    }
    e && this.saveAllDirtyAutoSaveables(e);
  }
  saveAllDirtyAutoSaveables(e) {
    for (const t of this.workingCopyService.dirtyWorkingCopies) {
      if (t.capabilities & 2) continue;
      const n = this.filesConfigurationService.getAutoSaveMode(t.resource, e);
      n.mode !== 0 ? t.save({
        reason: e
      }) : (n.reason === 3 || n.reason === 4) && this.waitingOnConditionAutoSaveWorkingCopies.set(t.resource, {
        workingCopy: t,
        reason: e,
        condition: n.reason
      });
    }
  }
  onDidRegister(e) {
    e.isDirty() && this.scheduleAutoSave(e);
  }
  onDidUnregister(e) {
    this.discardAutoSave(e);
  }
  onDidChangeDirty(e) {
    e.isDirty() ? this.scheduleAutoSave(e) : this.discardAutoSave(e);
  }
  onDidChangeContent(e) {
    e.isDirty() && this.scheduleAutoSave(e);
  }
  scheduleAutoSave(e) {
    if (e.capabilities & 2) return;
    const t = this.filesConfigurationService.getAutoSaveConfiguration(e.resource).autoSaveDelay;
    if (typeof t != "number") return;
    this.discardAutoSave(e), this.logService.trace(`[editor auto save] scheduling auto save after ${t}ms`, e.resource.toString(), e.typeId);
    const n = setTimeout(() => {
      if (this.discardAutoSave(e), e.isDirty()) {
        const r = this.filesConfigurationService.getAutoSaveMode(e.resource, 2);
        r.mode !== 0 ? (this.logService.trace("[editor auto save] running auto save", e.resource.toString(), e.typeId), e.save({
          reason: 2
        })) : (r.reason === 3 || r.reason === 4) && this.waitingOnConditionAutoSaveWorkingCopies.set(e.resource, {
          workingCopy: e,
          reason: 2,
          condition: r.reason
        });
      }
    }, t);
    this.scheduledAutoSavesAfterDelay.set(e, en(() => {
      this.logService.trace("[editor auto save] clearing pending auto save", e.resource.toString(), e.typeId), clearTimeout(n);
    }));
  }
  discardAutoSave(e) {
    Oo(this.scheduledAutoSavesAfterDelay.get(e)), this.scheduledAutoSavesAfterDelay.delete(e), this.waitingOnConditionAutoSaveWorkingCopies.delete(e.resource), this.waitingOnConditionAutoSaveEditors.delete(e.resource);
  }
};
mjn.ID = "workbench.contrib.editorAutoSave", mjn = re([C(0, Zw), C(1, ec), C(2, hn), C(3, ys), C(4, VM), C(5, Gn), C(6, tT), C(7, xa)], mjn), SZ(), aQi(), hi(), Si(), hh(), I(), hi(), we(), Qt(), I(), Ct(), pr(), lc(), nt(), Nc(), OEt(), hi(), Rz(), j8(), hHe(), PEt(), Ui(), Qt(), ul(), Wi(), qx(), we(), Mn();