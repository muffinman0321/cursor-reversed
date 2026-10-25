Wm(), ss(), US(), Oa(), j4(), E(), qn(), gu(), vs(), Oa(), Ri(), na(), Lt(), Wm(), ss(), ds(), ur(), Vi(), ex(), hf(), _d(), nu(), g2(), Xi(), sb(), Gu(), HD(), ug(), cd(), OV(), uss(), j4(), vxt(), Nd(), LF(), $o(), ZI(), CV(), Iv(), c9e(), $J(), fDi(), gss();
var RUn = ft.equals(Vqe, !0),
  TN = class extends ln {
    constructor(t, e, n) {
      super(t), this.commandId = e, this.commandArgs = n;
    }
    run(t) {
      return t.get(sr).executeCommand(this.commandId, this.commandArgs);
    }
  },
  A0b = class extends ln {
    getDirection(t) {
      return BHe(t);
    }
    async run(t, ...e) {
      const n = t.get(wa),
        i = t.get(fi),
        r = t.get(mr),
        s = t.get(pp),
        o = this.getDirection(i),
        a = l7(e, r, n, s);
      await Dbs(t, o, a);
    }
  },
  R0b = class Umy extends A0b {
    constructor() {
      super({
        id: Umy.ID,
        title: xt(3543, "Split Editor"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: dt.CtrlCmd | Xe.Backslash
        },
        category: Zi.View
      });
    }
  };
R0b.ID = _Di;
var iqE = R0b,
  rqE = class extends A0b {
    constructor() {
      super({
        id: "workbench.action.splitEditorOrthogonal",
        title: xt(3544, "Split Editor Orthogonal"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Xl(wf, dt.CtrlCmd | Xe.Backslash),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.Backslash)
          }
        },
        category: Zi.View
      });
    }
    getDirection(t) {
      return BHe(t) === 3 ? 1 : 3;
    }
  },
  sqE = class extends TN {
    constructor() {
      super({
        id: Cxt,
        title: xt(3545, "Split Editor Left"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Xl(wf, dt.CtrlCmd | Xe.Backslash),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.Backslash)
          }
        },
        category: Zi.View
      }, Cxt);
    }
  },
  oqE = class extends TN {
    constructor() {
      super({
        id: bct,
        title: xt(3546, "Split Editor Right"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Xl(wf, dt.CtrlCmd | Xe.Backslash),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.Backslash)
          }
        },
        category: Zi.View
      }, bct);
    }
  },
  P0b = class extends TN {
    constructor() {
      super({
        id: wxt,
        title: xt(3547, "Split Editor Up"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Xl(wf, dt.CtrlCmd | Xe.Backslash),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.Backslash)
          }
        },
        category: Zi.View
      }, wxt);
    }
  };
P0b.LABEL = D(3519, null);
var M0b = class extends TN {
  constructor() {
    super({
      id: _ct,
      title: xt(3548, "Split Editor Down"),
      f1: !0,
      keybinding: {
        weight: 200,
        primary: Xl(wf, dt.CtrlCmd | Xe.Backslash),
        mac: {
          primary: Xl(ag, dt.CtrlCmd | Xe.Backslash)
        }
      },
      category: Zi.View
    }, _ct);
  }
};
M0b.LABEL = D(3520, null);
var aqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.joinTwoGroups",
        title: xt(3549, "Join Editor Group with Next Group"),
        f1: !0,
        category: Zi.View
      });
    }
    async run(t, e) {
      const n = t.get(wa);
      let i;
      if (e && typeof e.groupId == "number" ? i = n.getGroup(e.groupId) : i = n.activeGroup, i) {
        const r = [3, 1, 2, 0];
        for (const s of r) {
          const o = n.findGroup({
            direction: s
          }, i);
          if (o && i !== o) {
            n.mergeGroup(i, o);
            break;
          }
        }
      }
    }
  },
  lqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.joinAllGroups",
        title: xt(3550, "Join All Editor Groups"),
        f1: !0,
        category: Zi.View
      });
    }
    async run(t) {
      const e = t.get(wa);
      e.mergeAllGroups(e.activeGroup);
    }
  },
  cqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.navigateEditorGroups",
        title: xt(3551, "Navigate Between Editor Groups"),
        f1: !0,
        category: Zi.View
      });
    }
    async run(t) {
      const e = t.get(wa);
      e.findGroup({
        location: 2
      }, e.activeGroup, !0)?.focus();
    }
  },
  uqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.focusActiveEditorGroup",
        title: xt(3552, "Focus Active Editor Group"),
        f1: !0,
        category: Zi.View
      });
    }
    async run(t) {
      t.get(wa).activeGroup.focus();
    }
  },
  A3t = class extends ln {
    constructor(t, e) {
      super(t), this.scope = e;
    }
    async run(t) {
      const e = t.get(wa);
      e.findGroup(this.scope, e.activeGroup, !0)?.focus();
    }
  },
  dqE = class extends A3t {
    constructor() {
      super({
        id: "workbench.action.focusFirstEditorGroup",
        title: xt(3553, "Focus First Editor Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: dt.CtrlCmd | Xe.Digit1,
          when: ft.notEquals(Vqe, !0)
        },
        category: Zi.View
      }, {
        location: 0
      });
    }
  },
  hqE = class extends A3t {
    constructor() {
      super({
        id: "workbench.action.focusLastEditorGroup",
        title: xt(3554, "Focus Last Editor Group"),
        f1: !0,
        category: Zi.View
      }, {
        location: 1
      });
    }
  },
  pqE = class extends A3t {
    constructor() {
      super({
        id: "workbench.action.focusNextGroup",
        title: xt(3555, "Focus Next Editor Group"),
        f1: !0,
        category: Zi.View
      }, {
        location: 2
      });
    }
  },
  mqE = class extends A3t {
    constructor() {
      super({
        id: "workbench.action.focusPreviousGroup",
        title: xt(3556, "Focus Previous Editor Group"),
        f1: !0,
        category: Zi.View
      }, {
        location: 3
      });
    }
  },
  fqE = class extends A3t {
    constructor() {
      super({
        id: "workbench.action.focusLeftGroup",
        title: xt(3557, "Focus Left Editor Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Xl(wf, dt.CtrlCmd | Xe.LeftArrow),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.LeftArrow)
          }
        },
        category: Zi.View
      }, {
        direction: 2
      });
    }
  },
  gqE = class extends A3t {
    constructor() {
      super({
        id: "workbench.action.focusRightGroup",
        title: xt(3558, "Focus Right Editor Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Xl(wf, dt.CtrlCmd | Xe.RightArrow),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.RightArrow)
          }
        },
        category: Zi.View
      }, {
        direction: 3
      });
    }
  },
  vqE = class extends A3t {
    constructor() {
      super({
        id: "workbench.action.focusAboveGroup",
        title: xt(3559, "Focus Editor Group Above"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Xl(wf, dt.CtrlCmd | Xe.UpArrow),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.UpArrow)
          }
        },
        category: Zi.View
      }, {
        direction: 0
      });
    }
  },
  _qE = class extends A3t {
    constructor() {
      super({
        id: "workbench.action.focusBelowGroup",
        title: xt(3560, "Focus Editor Group Below"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Xl(wf, dt.CtrlCmd | Xe.DownArrow),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.DownArrow)
          }
        },
        category: Zi.View
      }, {
        direction: 1
      });
    }
  },
  XKs = class extends rl {
    constructor(t, e, n) {
      super(t, e, ni.asClassName(yt.close)), this.commandService = n;
    }
    run(t) {
      return this.commandService.executeCommand(lye, void 0, t);
    }
  };
XKs.ID = "workbench.action.closeActiveEditor", XKs.LABEL = D(3521, null), XKs = Ae([F(2, sr)], XKs);
var bsn = class extends rl {
  constructor(t, e, n) {
    super(t, e, ni.asClassName(yt.pinned)), this.commandService = n;
  }
  run(t) {
    return this.commandService.executeCommand(kxt, void 0, t);
  }
};
bsn.ID = "workbench.action.unpinActiveEditor", bsn.LABEL = D(3522, null), bsn = Ae([F(2, sr)], bsn);
var ysn = class extends rl {
  constructor(t, e, n) {
    super(t, e, ni.asClassName(yt.close)), this.editorGroupService = n;
  }
  async run(t) {
    const e = t ? this.editorGroupService.getGroup(t.groupId) : this.editorGroupService.activeGroup;
    if (!e) return;
    const n = t?.editorIndex !== void 0 ? e.getEditorByIndex(t.editorIndex) : e.activeEditor;
    if (!n) return;
    const i = [];
    e.isSelected(n) ? i.push(...e.selectedEditors) : i.push(n);
    for (const r of i) await e.closeEditor(r, {
      preserveFocus: t?.preserveFocus
    });
  }
};
ysn.ID = "workbench.action.closeActiveEditor", ysn.LABEL = D(3523, null), ysn = Ae([F(2, wa)], ysn);
var bqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.revertAndCloseActiveEditor",
        title: xt(3561, "Revert and Close Editor"),
        f1: !0,
        category: Zi.View
      });
    }
    async run(t) {
      const e = t.get(mr),
        n = t.get(Ni),
        i = e.activeEditorPane;
      if (i) {
        const r = i.input,
          s = i.group;
        try {
          await e.revert({
            editor: r,
            groupId: s.id
          });
        } catch (o) {
          n.error(o), await e.revert({
            editor: r,
            groupId: s.id
          }, {
            soft: !0
          });
        }
        await s.closeEditor(r);
      }
    }
  },
  yqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.closeEditorsToTheLeft",
        title: xt(3562, "Close Editors to the Left in Group"),
        f1: !0,
        category: Zi.View
      });
    }
    async run(t, e) {
      const n = t.get(wa),
        {
          group: i,
          editor: r
        } = this.getTarget(n, e);
      i && r && (await i.closeEditors({
        direction: 0,
        except: r,
        excludeSticky: !0
      }));
    }
    getTarget(t, e) {
      if (e) return {
        editor: e.editor,
        group: t.getGroup(e.groupId)
      };
      const n = tDn(t);
      return {
        group: n,
        editor: n.activeEditor ?? null
      };
    }
  },
  D0b = class extends ln {
    groupsToClose(t) {
      const e = [],
        n = t.getGroups(2);
      for (let i = n.length - 1; i >= 0; i--) e.push(n[i]);
      return e;
    }
    async run(t) {
      const e = t.get(mr),
        n = t.get(Ni),
        i = t.get(HS),
        r = t.get(wa),
        s = t.get(gT),
        o = t.get(Zy),
        a = new Set(),
        l = new Set(),
        c = new Set(),
        u = new Map();
      for (const {
        editor: d,
        groupId: h
      } of e.getEditors(1, {
        excludeSticky: this.excludeSticky
      })) {
        let p = !1;
        if (d.closeHandler ? p = d.closeHandler.showConfirm() : p = d.isDirty() && !d.isSaving(), !!p) if (typeof d.closeHandler?.confirm == "function") {
          let f = u.get(d.typeId);
          f || (f = new Set(), u.set(d.typeId, f)), f.add({
            editor: d,
            groupId: h
          });
        } else !d.hasCapability(4) && s.getAutoSaveMode(d).mode === 3 ? l.add({
          editor: d,
          groupId: h
        }) : vw && (La || n_) && !d.hasCapability(4) && s.getAutoSaveMode(d).mode === 4 ? c.add({
          editor: d,
          groupId: h
        }) : a.add({
          editor: d,
          groupId: h
        });
      }
      if (a.size > 0) {
        const d = Array.from(a.values());
        switch (await this.revealEditorsToConfirm(d, r), await o.showSaveConfirm(d.map(({
          editor: p
        }) => p instanceof pC ? p.primary.getName() : p.getName()))) {
          case 2:
            return;
          case 1:
            await this.revertEditors(e, n, i, d);
            break;
          case 0:
            await e.save(d, {
              reason: 1
            });
            break;
        }
      }
      for (const [, d] of u) {
        const h = Array.from(d.values());
        await this.revealEditorsToConfirm(h, r);
        const p = await h.at(0)?.editor.closeHandler?.confirm?.(h);
        if (typeof p == "number") switch (p) {
          case 2:
            return;
          case 1:
            await this.revertEditors(e, n, i, h);
            break;
          case 0:
            await e.save(h, {
              reason: 1
            });
            break;
        }
      }
      if (l.size > 0) {
        const d = Array.from(l.values());
        await e.save(d, {
          reason: 3
        });
      }
      if (c.size > 0) {
        const d = Array.from(c.values());
        await e.save(d, {
          reason: 4
        });
      }
      return this.doCloseAll(r);
    }
    revertEditors(t, e, n, i) {
      return n.withProgress({
        location: 10,
        delay: 800,
        title: D(3524, null)
      }, () => this.doRevertEditors(t, e, i));
    }
    async doRevertEditors(t, e, n) {
      try {
        await t.revert(n);
      } catch (i) {
        e.error(i), await t.revert(n, {
          soft: !0
        });
      }
    }
    async revealEditorsToConfirm(t, e) {
      try {
        const n = new Set();
        for (const {
          editor: i,
          groupId: r
        } of t) {
          if (n.has(r)) continue;
          n.add(r), await e.getGroup(r)?.openEditor(i);
        }
      } catch {}
    }
    async doCloseAll(t) {
      await Promise.all(this.groupsToClose(t).map(e => e.closeAllEditors({
        excludeSticky: this.excludeSticky
      })));
    }
  },
  Ujc = class h_u extends D0b {
    constructor() {
      super({
        id: h_u.ID,
        title: h_u.LABEL,
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Xl(wf, dt.CtrlCmd | Xe.KeyW),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.KeyW)
          }
        },
        icon: yt.closeAll,
        category: Zi.View,
        metadata: {
          description: D(3525, null)
        }
      });
    }
    get excludeSticky() {
      return !0;
    }
  };
Ujc.ID = "workbench.action.closeAllEditors", Ujc.LABEL = xt(3563, "Close All Tabs");
var SqE = Ujc,
  kqE = class extends D0b {
    constructor() {
      super({
        id: "workbench.action.closeAllGroups",
        title: xt(3564, "Close All Editor Groups"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Xl(wf, dt.CtrlCmd | dt.Shift | Xe.KeyW),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | dt.Shift | Xe.KeyW)
          }
        },
        category: Zi.View
      });
    }
    get excludeSticky() {
      return !1;
    }
    async doCloseAll(t) {
      await super.doCloseAll(t);
      for (const e of this.groupsToClose(t)) t.removeGroup(e);
    }
  },
  wqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.closeEditorsInOtherGroups",
        title: xt(3565, "Close Editors in Other Groups"),
        f1: !0,
        category: Zi.View
      });
    }
    async run(t, e) {
      const n = t.get(wa),
        i = e ? n.getGroup(e.groupId) : n.activeGroup;
      await Promise.all(n.getGroups(1).map(async r => {
        if (!(i && r.id === i.id)) return r.closeAllEditors({
          excludeSticky: !0
        });
      }));
    }
  },
  CqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.closeEditorInAllGroups",
        title: xt(3566, "Close Editor in All Groups"),
        f1: !0,
        category: Zi.View
      });
    }
    async run(t) {
      const e = t.get(mr),
        n = t.get(wa),
        i = e.activeEditor;
      i && (await Promise.all(n.getGroups(1).map(r => r.closeEditor(i))));
    }
  },
  N0b = class extends ln {
    constructor(t, e, n) {
      super(t), this.direction = e, this.isMove = n;
    }
    async run(t, e) {
      const n = t.get(wa);
      let i;
      if (e && typeof e.groupId == "number" ? i = n.getGroup(e.groupId) : i = n.activeGroup, i) {
        let r;
        if (this.isMove) {
          const s = this.findTargetGroup(n, i);
          s && (r = n.moveGroup(i, s, this.direction));
        } else r = n.copyGroup(i, i, this.direction);
        r && n.activateGroup(r);
      }
    }
    findTargetGroup(t, e) {
      const n = [this.direction];
      switch (this.direction) {
        case 2:
        case 3:
          n.push(0, 1);
          break;
        case 0:
        case 1:
          n.push(2, 3);
          break;
      }
      for (const i of n) {
        const r = t.findGroup({
          direction: i
        }, e);
        if (r) return r;
      }
    }
  },
  QKs = class extends N0b {
    constructor(t, e) {
      super(t, e, !0);
    }
  },
  TqE = class extends QKs {
    constructor() {
      super({
        id: "workbench.action.moveActiveEditorGroupLeft",
        title: xt(3567, "Move Editor Group Left"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Xl(wf, Xe.LeftArrow),
          mac: {
            primary: Xl(ag, Xe.LeftArrow)
          }
        },
        category: Zi.View
      }, 2);
    }
  },
  EqE = class extends QKs {
    constructor() {
      super({
        id: "workbench.action.moveActiveEditorGroupRight",
        title: xt(3568, "Move Editor Group Right"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Xl(wf, Xe.RightArrow),
          mac: {
            primary: Xl(ag, Xe.RightArrow)
          }
        },
        category: Zi.View
      }, 3);
    }
  },
  IqE = class extends QKs {
    constructor() {
      super({
        id: "workbench.action.moveActiveEditorGroupUp",
        title: xt(3569, "Move Editor Group Up"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Xl(wf, Xe.UpArrow),
          mac: {
            primary: Xl(ag, Xe.UpArrow)
          }
        },
        category: Zi.View
      }, 0);
    }
  },
  xqE = class extends QKs {
    constructor() {
      super({
        id: "workbench.action.moveActiveEditorGroupDown",
        title: xt(3570, "Move Editor Group Down"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Xl(wf, Xe.DownArrow),
          mac: {
            primary: Xl(ag, Xe.DownArrow)
          }
        },
        category: Zi.View
      }, 1);
    }
  },
  ZKs = class extends N0b {
    constructor(t, e) {
      super(t, e, !1);
    }
  },
  AqE = class extends ZKs {
    constructor() {
      super({
        id: "workbench.action.duplicateActiveEditorGroupLeft",
        title: xt(3571, "Duplicate Editor Group Left"),
        f1: !0,
        category: Zi.View
      }, 2);
    }
  },
  RqE = class extends ZKs {
    constructor() {
      super({
        id: "workbench.action.duplicateActiveEditorGroupRight",
        title: xt(3572, "Duplicate Editor Group Right"),
        f1: !0,
        category: Zi.View
      }, 3);
    }
  },
  PqE = class extends ZKs {
    constructor() {
      super({
        id: "workbench.action.duplicateActiveEditorGroupUp",
        title: xt(3573, "Duplicate Editor Group Up"),
        f1: !0,
        category: Zi.View
      }, 0);
    }
  },
  MqE = class extends ZKs {
    constructor() {
      super({
        id: "workbench.action.duplicateActiveEditorGroupDown",
        title: xt(3574, "Duplicate Editor Group Down"),
        f1: !0,
        category: Zi.View
      }, 1);
    }
  },
  DqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.minimizeOtherEditors",
        title: xt(3575, "Expand Editor Group"),
        f1: !0,
        category: Zi.View,
        precondition: Mie
      });
    }
    async run(t) {
      t.get(wa).arrangeGroups(1);
    }
  },
  NqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.minimizeOtherEditorsHideSidebar",
        title: xt(3576, "Expand Editor Group and Hide Side Bars"),
        f1: !0,
        category: Zi.View,
        precondition: ft.or(Mie, wMe, Vlt)
      });
    }
    async run(t) {
      const e = t.get(wa),
        n = t.get(Td);
      n.setPartHidden(!0, "workbench.parts.sidebar"), n.setPartHidden(!0, "workbench.parts.auxiliarybar"), e.arrangeGroups(1);
    }
  },
  LqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.evenEditorWidths",
        title: xt(3577, "Reset Editor Group Sizes"),
        f1: !0,
        category: Zi.View
      });
    }
    async run(t) {
      t.get(wa).arrangeGroups(2);
    }
  },
  OqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.toggleEditorWidths",
        title: xt(3578, "Toggle Editor Group Sizes"),
        f1: !0,
        category: Zi.View
      });
    }
    async run(t) {
      t.get(wa).toggleExpandGroup();
    }
  },
  FqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.maximizeEditorHideSidebar",
        title: xt(3579, "Maximize Editor Group and Hide Side Bars"),
        f1: !0,
        category: Zi.View,
        precondition: ft.or(ft.and(qlt.negate(), XPn), wMe, Vlt)
      });
    }
    async run(t) {
      const e = t.get(Td),
        n = t.get(wa);
      t.get(mr).activeEditor && (e.setPartHidden(!0, "workbench.parts.sidebar"), e.setPartHidden(!0, "workbench.parts.auxiliarybar"), n.arrangeGroups(0));
    }
  },
  BqE = class extends ln {
    constructor() {
      super({
        id: bDi,
        title: xt(3580, "Toggle Maximize Editor Group"),
        f1: !0,
        category: Zi.View,
        precondition: ft.or(XPn, qlt),
        keybinding: {
          weight: 200,
          primary: Xl(wf, dt.CtrlCmd | Xe.KeyM),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.KeyM)
          }
        },
        menu: [{
          id: Nt.EditorTitle,
          order: -1e4,
          group: "navigation",
          when: ft.and(qlt)
        }, {
          id: Nt.EmptyEditorGroup,
          order: -1e4,
          group: "navigation",
          when: ft.and(qlt)
        }],
        icon: yt.screenFull,
        toggled: qlt
      });
    }
    async run(t, ...e) {
      const n = t.get(wa),
        i = t.get(mr),
        r = t.get(pp),
        s = l7(e, i, n, r);
      s.groupedEditors.length && n.toggleMaximizeGroup(s.groupedEditors[0].group);
    }
  },
  PUn = class extends ln {
    async run(t) {
      const e = t.get(wa),
        n = this.navigate(e);
      if (!n) return;
      const {
        groupId: i,
        editor: r
      } = n;
      if (!r) return;
      const s = e.getGroup(i);
      s && (await s.openEditor(r));
    }
  },
  UqE = class extends PUn {
    constructor() {
      super({
        id: "workbench.action.nextEditor",
        title: xt(3581, "Open Next Editor"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: dt.CtrlCmd | Xe.PageDown,
          mac: {
            primary: dt.CtrlCmd | dt.Alt | Xe.RightArrow,
            secondary: [dt.CtrlCmd | dt.Shift | Xe.BracketRight]
          }
        },
        category: Zi.View
      });
    }
    async run(t) {
      return super.run(t);
    }
    navigate(t) {
      const e = t.activeGroup,
        n = e.getEditors(1),
        i = e.activeEditor ? n.indexOf(e.activeEditor) : -1;
      if (i + 1 < n.length) return {
        editor: n[i + 1],
        groupId: e.id
      };
      const r = new Set();
      let s = t.activeGroup;
      for (; s && !r.has(s.id);) if (s = t.findGroup({
        location: 2
      }, s, !0), s) {
        r.add(s.id);
        const o = s.getEditors(1);
        if (o.length > 0) return {
          editor: o[0],
          groupId: s.id
        };
      }
    }
  },
  jqE = class extends PUn {
    constructor() {
      super({
        id: "workbench.action.previousEditor",
        title: xt(3582, "Open Previous Editor"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: dt.CtrlCmd | Xe.PageUp,
          mac: {
            primary: dt.CtrlCmd | dt.Alt | Xe.LeftArrow,
            secondary: [dt.CtrlCmd | dt.Shift | Xe.BracketLeft]
          }
        },
        category: Zi.View
      });
    }
    async run(t) {
      return super.run(t);
    }
    navigate(t) {
      const e = t.activeGroup,
        n = e.getEditors(1),
        i = e.activeEditor ? n.indexOf(e.activeEditor) : -1;
      if (i > 0) return {
        editor: n[i - 1],
        groupId: e.id
      };
      const r = new Set();
      let s = t.activeGroup;
      for (; s && !r.has(s.id);) if (s = t.findGroup({
        location: 3
      }, s, !0), s) {
        r.add(s.id);
        const o = s.getEditors(1);
        if (o.length > 0) return {
          editor: o[o.length - 1],
          groupId: s.id
        };
      }
    }
  },
  $qE = class extends PUn {
    constructor() {
      super({
        id: "workbench.action.nextEditorInGroup",
        title: xt(3583, "Open Next Editor in Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Xl(wf, dt.CtrlCmd | Xe.PageDown),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | dt.Alt | Xe.RightArrow)
          }
        },
        category: Zi.View
      });
    }
    navigate(t) {
      const e = t.activeGroup,
        n = e.getEditors(1),
        i = e.activeEditor ? n.indexOf(e.activeEditor) : -1;
      return {
        editor: i + 1 < n.length ? n[i + 1] : n[0],
        groupId: e.id
      };
    }
  },
  HqE = class extends PUn {
    constructor() {
      super({
        id: "workbench.action.previousEditorInGroup",
        title: xt(3584, "Open Previous Editor in Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Xl(wf, dt.CtrlCmd | Xe.PageUp),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | dt.Alt | Xe.LeftArrow)
          }
        },
        category: Zi.View
      });
    }
    navigate(t) {
      const e = t.activeGroup,
        n = e.getEditors(1),
        i = e.activeEditor ? n.indexOf(e.activeEditor) : -1;
      return {
        editor: i > 0 ? n[i - 1] : n[n.length - 1],
        groupId: e.id
      };
    }
  },
  WqE = class extends PUn {
    constructor() {
      super({
        id: "workbench.action.firstEditorInGroup",
        title: xt(3585, "Open First Editor in Group"),
        f1: !0,
        category: Zi.View
      });
    }
    navigate(t) {
      const e = t.activeGroup;
      return {
        editor: e.getEditors(1)[0],
        groupId: e.id
      };
    }
  },
  GqE = class extends PUn {
    constructor() {
      super({
        id: "workbench.action.lastEditorInGroup",
        title: xt(3586, "Open Last Editor in Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: dt.Alt | Xe.Digit0,
          secondary: [dt.CtrlCmd | Xe.Digit9],
          mac: {
            primary: dt.WinCtrl | Xe.Digit0,
            secondary: [dt.CtrlCmd | Xe.Digit9]
          }
        },
        category: Zi.View
      });
    }
    navigate(t) {
      const e = t.activeGroup,
        n = e.getEditors(1);
      return {
        editor: n[n.length - 1],
        groupId: e.id
      };
    }
  },
  jjc = class jmy extends ln {
    constructor() {
      super({
        id: jmy.ID,
        title: {
          ...xt(3587, "Go Forward"),
          mnemonicTitle: D(3527, null)
        },
        f1: !0,
        icon: yt.arrowRight,
        precondition: ft.has("canNavigateForward"),
        keybinding: {
          weight: 200,
          win: {
            primary: dt.Alt | Xe.RightArrow,
            secondary: [Xe.BrowserForward]
          },
          mac: {
            primary: dt.WinCtrl | dt.Shift | Xe.Minus,
            secondary: [Xe.BrowserForward]
          },
          linux: {
            primary: dt.CtrlCmd | dt.Shift | Xe.Minus,
            secondary: [Xe.BrowserForward]
          }
        },
        menu: [{
          id: Nt.MenubarGoMenu,
          group: "1_history_nav",
          order: 2
        }, {
          id: Nt.CommandCenter,
          order: 2,
          when: ft.has("config.workbench.navigationControl.enabled")
        }]
      });
    }
    async run(e) {
      await e.get(hI).goForward(0);
    }
  };
jjc.ID = "workbench.action.navigateForward", jjc.LABEL = D(3526, null);
var R3t = jjc,
  $jc = class $my extends ln {
    constructor() {
      super({
        id: $my.ID,
        title: {
          ...xt(3588, "Go Back"),
          mnemonicTitle: D(3529, null)
        },
        f1: !0,
        precondition: ft.has("canNavigateBack"),
        icon: yt.arrowLeft,
        keybinding: {
          weight: 200,
          win: {
            primary: dt.Alt | Xe.LeftArrow,
            secondary: [Xe.BrowserBack]
          },
          mac: {
            primary: dt.WinCtrl | Xe.Minus,
            secondary: [Xe.BrowserBack]
          },
          linux: {
            primary: dt.CtrlCmd | dt.Alt | Xe.Minus,
            secondary: [Xe.BrowserBack]
          }
        },
        menu: [{
          id: Nt.MenubarGoMenu,
          group: "1_history_nav",
          order: 1
        }, {
          id: Nt.CommandCenter,
          order: 1,
          when: ft.has("config.workbench.navigationControl.enabled")
        }]
      });
    }
    async run(e) {
      await e.get(hI).goBack(0);
    }
  };
$jc.ID = "workbench.action.navigateBack", $jc.LABEL = D(3528, null);
var P3t = $jc,
  qqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.navigateLast",
        title: xt(3589, "Go Previous"),
        f1: !0
      });
    }
    async run(t) {
      await t.get(hI).goPrevious(0);
    }
  },
  zqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.navigateForwardInEditLocations",
        title: xt(3590, "Go Forward in Edit Locations"),
        f1: !0
      });
    }
    async run(t) {
      await t.get(hI).goForward(1);
    }
  },
  VqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.navigateBackInEditLocations",
        title: xt(3591, "Go Back in Edit Locations"),
        f1: !0
      });
    }
    async run(t) {
      await t.get(hI).goBack(1);
    }
  },
  KqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.navigatePreviousInEditLocations",
        title: xt(3592, "Go Previous in Edit Locations"),
        f1: !0
      });
    }
    async run(t) {
      await t.get(hI).goPrevious(1);
    }
  },
  YqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.navigateToLastEditLocation",
        title: xt(3593, "Go to Last Edit Location"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Xl(wf, dt.CtrlCmd | Xe.KeyQ),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.KeyQ)
          }
        }
      });
    }
    async run(t) {
      await t.get(hI).goLast(1);
    }
  },
  XqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.navigateForwardInNavigationLocations",
        title: xt(3594, "Go Forward in Navigation Locations"),
        f1: !0
      });
    }
    async run(t) {
      await t.get(hI).goForward(2);
    }
  },
  QqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.navigateBackInNavigationLocations",
        title: xt(3595, "Go Back in Navigation Locations"),
        f1: !0
      });
    }
    async run(t) {
      await t.get(hI).goBack(2);
    }
  },
  ZqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.navigatePreviousInNavigationLocations",
        title: xt(3596, "Go Previous in Navigation Locations"),
        f1: !0
      });
    }
    async run(t) {
      await t.get(hI).goPrevious(2);
    }
  },
  JqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.navigateToLastNavigationLocation",
        title: xt(3597, "Go to Last Navigation Location"),
        f1: !0
      });
    }
    async run(t) {
      await t.get(hI).goLast(2);
    }
  },
  L0b = class Hmy extends ln {
    constructor() {
      super({
        id: Hmy.ID,
        title: xt(3598, "Reopen Closed Editor"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: dt.CtrlCmd | dt.Shift | Xe.KeyT
        },
        category: Zi.View
      });
    }
    async run(e) {
      await e.get(hI).reopenLastClosedEditor();
    }
  };
L0b.ID = "workbench.action.reopenClosedEditor";
var O0b = L0b,
  F0b = class Wmy extends ln {
    constructor() {
      super({
        id: Wmy.ID,
        title: xt(3599, "Clear Recently Opened..."),
        f1: !0,
        category: Zi.File
      });
    }
    async run(e) {
      const n = e.get(ud),
        i = e.get(sN),
        r = e.get(hI),
        {
          confirmed: s
        } = await n.confirm({
          type: "warning",
          message: D(3530, null),
          detail: D(3531, null),
          primaryButton: D(3532, null)
        });
      s && (i.clearRecentlyOpened(), r.clearRecentlyOpened());
    }
  };
F0b.ID = "workbench.action.clearRecentFiles";
var B0b = F0b,
  U0b = class Gmy extends ln {
    constructor() {
      super({
        id: Gmy.ID,
        title: xt(3600, "Show Editors in Active Group By Most Recently Used"),
        f1: !0,
        category: Zi.View
      });
    }
    async run(e) {
      e.get(Pl).quickAccess.show(l4e.PREFIX);
    }
  };
U0b.ID = "workbench.action.showEditorsInActiveGroup";
var j0b = U0b,
  $0b = class qmy extends ln {
    constructor() {
      super({
        id: qmy.ID,
        title: xt(3601, "Show All Editors By Appearance"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Xl(wf, dt.CtrlCmd | Xe.KeyP),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.KeyP)
          }
        },
        category: Zi.File
      });
    }
    async run(e) {
      e.get(Pl).quickAccess.show(WTt.PREFIX);
    }
  };
$0b.ID = "workbench.action.showAllEditors";
var H0b = $0b,
  W0b = class zmy extends ln {
    constructor() {
      super({
        id: zmy.ID,
        title: xt(3602, "Show All Editors By Most Recently Used"),
        f1: !0,
        category: Zi.View
      });
    }
    async run(e) {
      e.get(Pl).quickAccess.show(c4e.PREFIX);
    }
  };
W0b.ID = "workbench.action.showAllEditorsByMostRecentlyUsed";