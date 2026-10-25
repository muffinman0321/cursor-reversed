Uu(), ni(), wm(), Hr(), DN(), I(), Jt(), zo(), Si(), Hr(), qn(), Ar(), ut(), Uu(), ni(), wi(), Sn(), dn(), jI(), wd(), jc(), ao(), Em(), Xn(), bp(), tc(), FR(), Id(), Nc(), j8(), TBn(), DN(), Krt(), Gc(), qx(), $i(), aE(), L8(), ep(), HEe(), x4(), zXt(), aQi();
var aen = he.equals(tNe, !0),
  YR = class extends vt {
    constructor(e, t, n) {
      super(e), this.commandId = t, this.commandArgs = n;
    }
    run(e) {
      return e.get(Wn).executeCommand(this.commandId, this.commandArgs);
    }
  },
  Fqp = class extends vt {
    getDirection(e) {
      return cDe(e);
    }
    async run(e, ...t) {
      const n = e.get(ys),
        i = e.get(qt),
        r = e.get(hn),
        s = e.get(fu),
        o = this.getDirection(i),
        a = K2(t, r, n, s);
      await Gur(e, o, a);
    }
  },
  Bqp = class zJm extends Fqp {
    constructor() {
      super({
        id: zJm.ID,
        title: De(3543, "Split Editor"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Me.CtrlCmd | ve.Backslash
        },
        category: Kn.View
      });
    }
  };
Bqp.ID = N8n;
var ZPy = Bqp,
  QPy = class extends Fqp {
    constructor() {
      super({
        id: "workbench.action.splitEditorOrthogonal",
        title: De(3544, "Split Editor Orthogonal"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Js(Pd, Me.CtrlCmd | ve.Backslash),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.Backslash)
          }
        },
        category: Kn.View
      });
    }
    getDirection(e) {
      return cDe(e) === 3 ? 1 : 3;
    }
  },
  JPy = class extends YR {
    constructor() {
      super({
        id: nst,
        title: De(3545, "Split Editor Left"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Js(Pd, Me.CtrlCmd | ve.Backslash),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.Backslash)
          }
        },
        category: Kn.View
      }, nst);
    }
  },
  eLy = class extends YR {
    constructor() {
      super({
        id: gHe,
        title: De(3546, "Split Editor Right"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Js(Pd, Me.CtrlCmd | ve.Backslash),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.Backslash)
          }
        },
        category: Kn.View
      }, gHe);
    }
  },
  Uqp = class extends YR {
    constructor() {
      super({
        id: tst,
        title: De(3547, "Split Editor Up"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Js(Pd, Me.CtrlCmd | ve.Backslash),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.Backslash)
          }
        },
        category: Kn.View
      }, tst);
    }
  };
Uqp.LABEL = k(3519, null);
var $qp = class extends YR {
  constructor() {
    super({
      id: mHe,
      title: De(3548, "Split Editor Down"),
      f1: !0,
      keybinding: {
        weight: 200,
        primary: Js(Pd, Me.CtrlCmd | ve.Backslash),
        mac: {
          primary: Js(Th, Me.CtrlCmd | ve.Backslash)
        }
      },
      category: Kn.View
    }, mHe);
  }
};
$qp.LABEL = k(3520, null);
var tLy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.joinTwoGroups",
        title: De(3549, "Join Editor Group with Next Group"),
        f1: !0,
        category: Kn.View
      });
    }
    async run(e, t) {
      const n = e.get(ys);
      let i;
      if (t && typeof t.groupId == "number" ? i = n.getGroup(t.groupId) : i = n.activeGroup, i) {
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
  nLy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.joinAllGroups",
        title: De(3550, "Join All Editor Groups"),
        f1: !0,
        category: Kn.View
      });
    }
    async run(e) {
      const t = e.get(ys);
      t.mergeAllGroups(t.activeGroup);
    }
  },
  iLy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.navigateEditorGroups",
        title: De(3551, "Navigate Between Editor Groups"),
        f1: !0,
        category: Kn.View
      });
    }
    async run(e) {
      const t = e.get(ys);
      t.findGroup({
        location: 2
      }, t.activeGroup, !0)?.focus();
    }
  },
  rLy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.focusActiveEditorGroup",
        title: De(3552, "Focus Active Editor Group"),
        f1: !0,
        category: Kn.View
      });
    }
    async run(e) {
      e.get(ys).activeGroup.focus();
    }
  },
  Xot = class extends vt {
    constructor(e, t) {
      super(e), this.scope = t;
    }
    async run(e) {
      const t = e.get(ys);
      t.findGroup(this.scope, t.activeGroup, !0)?.focus();
    }
  },
  sLy = class extends Xot {
    constructor() {
      super({
        id: "workbench.action.focusFirstEditorGroup",
        title: De(3553, "Focus First Editor Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Me.CtrlCmd | ve.Digit1,
          when: he.notEquals(tNe, !0)
        },
        category: Kn.View
      }, {
        location: 0
      });
    }
  },
  oLy = class extends Xot {
    constructor() {
      super({
        id: "workbench.action.focusLastEditorGroup",
        title: De(3554, "Focus Last Editor Group"),
        f1: !0,
        category: Kn.View
      }, {
        location: 1
      });
    }
  },
  aLy = class extends Xot {
    constructor() {
      super({
        id: "workbench.action.focusNextGroup",
        title: De(3555, "Focus Next Editor Group"),
        f1: !0,
        category: Kn.View
      }, {
        location: 2
      });
    }
  },
  cLy = class extends Xot {
    constructor() {
      super({
        id: "workbench.action.focusPreviousGroup",
        title: De(3556, "Focus Previous Editor Group"),
        f1: !0,
        category: Kn.View
      }, {
        location: 3
      });
    }
  },
  lLy = class extends Xot {
    constructor() {
      super({
        id: "workbench.action.focusLeftGroup",
        title: De(3557, "Focus Left Editor Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Js(Pd, Me.CtrlCmd | ve.LeftArrow),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.LeftArrow)
          }
        },
        category: Kn.View
      }, {
        direction: 2
      });
    }
  },
  uLy = class extends Xot {
    constructor() {
      super({
        id: "workbench.action.focusRightGroup",
        title: De(3558, "Focus Right Editor Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Js(Pd, Me.CtrlCmd | ve.RightArrow),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.RightArrow)
          }
        },
        category: Kn.View
      }, {
        direction: 3
      });
    }
  },
  dLy = class extends Xot {
    constructor() {
      super({
        id: "workbench.action.focusAboveGroup",
        title: De(3559, "Focus Editor Group Above"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Js(Pd, Me.CtrlCmd | ve.UpArrow),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.UpArrow)
          }
        },
        category: Kn.View
      }, {
        direction: 0
      });
    }
  },
  hLy = class extends Xot {
    constructor() {
      super({
        id: "workbench.action.focusBelowGroup",
        title: De(3560, "Focus Editor Group Below"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Js(Pd, Me.CtrlCmd | ve.DownArrow),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.DownArrow)
          }
        },
        category: Kn.View
      }, {
        direction: 1
      });
    }
  },
  Qxt = class extends dr {
    constructor(e, t, n) {
      super(e, t, Ft.asClassName(Oe.close)), this.commandService = n;
    }
    run(e) {
      return this.commandService.executeCommand(Iae, void 0, e);
    }
  };
Qxt.ID = "workbench.action.closeActiveEditor", Qxt.LABEL = k(3521, null), Qxt = re([C(2, Wn)], Qxt);
var EOe = class extends dr {
  constructor(e, t, n) {
    super(e, t, Ft.asClassName(Oe.pinned)), this.commandService = n;
  }
  run(e) {
    return this.commandService.executeCommand(est, void 0, e);
  }
};
EOe.ID = "workbench.action.unpinActiveEditor", EOe.LABEL = k(3522, null), EOe = re([C(2, Wn)], EOe);
var Jxt = class extends dr {
  constructor(e, t, n) {
    super(e, t, Ft.asClassName(Oe.close)), this.editorGroupService = n;
  }
  async run(e) {
    const t = e ? this.editorGroupService.getGroup(e.groupId) : this.editorGroupService.activeGroup;
    if (!t) return;
    const n = e?.editorIndex !== void 0 ? t.getEditorByIndex(e.editorIndex) : t.activeEditor;
    if (!n) return;
    const i = [];
    t.isSelected(n) ? i.push(...t.selectedEditors) : i.push(n);
    for (const r of i) await t.closeEditor(r, {
      preserveFocus: e?.preserveFocus
    });
  }
};
Jxt.ID = "workbench.action.closeActiveEditor", Jxt.LABEL = k(3523, null), Jxt = re([C(2, ys)], Jxt);
var pLy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.revertAndCloseActiveEditor",
        title: De(3561, "Revert and Close Editor"),
        f1: !0,
        category: Kn.View
      });
    }
    async run(e) {
      const t = e.get(hn),
        n = e.get(Gn),
        i = t.activeEditorPane;
      if (i) {
        const r = i.input,
          s = i.group;
        try {
          await t.revert({
            editor: r,
            groupId: s.id
          });
        } catch (o) {
          n.error(o), await t.revert({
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
  mLy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.closeEditorsToTheLeft",
        title: De(3562, "Close Editors to the Left in Group"),
        f1: !0,
        category: Kn.View
      });
    }
    async run(e, t) {
      const n = e.get(ys),
        {
          group: i,
          editor: r
        } = this.getTarget(n, t);
      i && r && (await i.closeEditors({
        direction: 0,
        except: r,
        excludeSticky: !0
      }));
    }
    getTarget(e, t) {
      if (t) return {
        editor: t.editor,
        group: e.getGroup(t.groupId)
      };
      const n = GXt(e);
      return {
        group: n,
        editor: n.activeEditor ?? null
      };
    }
  },
  Hqp = class extends vt {
    groupsToClose(e) {
      const t = [],
        n = e.getGroups(2);
      for (let i = n.length - 1; i >= 0; i--) t.push(n[i]);
      return t;
    }
    async run(e) {
      const t = e.get(hn),
        n = e.get(Gn),
        i = e.get(Om),
        r = e.get(ys),
        s = e.get(Zw),
        o = e.get(Uf),
        a = new Set(),
        c = new Set(),
        l = new Set(),
        u = new Map();
      for (const {
        editor: h,
        groupId: p
      } of t.getEditors(1, {
        excludeSticky: this.excludeSticky
      })) {
        let g = !1;
        if (h.closeHandler ? g = h.closeHandler.showConfirm() : g = h.isDirty() && !h.isSaving(), !!g) if (typeof h.closeHandler?.confirm == "function") {
          let f = u.get(h.typeId);
          f || (f = new Set(), u.set(h.typeId, f)), f.add({
            editor: h,
            groupId: p
          });
        } else !h.hasCapability(4) && s.getAutoSaveMode(h).mode === 3 ? c.add({
          editor: h,
          groupId: p
        }) : rb && (Ho || ff) && !h.hasCapability(4) && s.getAutoSaveMode(h).mode === 4 ? l.add({
          editor: h,
          groupId: p
        }) : a.add({
          editor: h,
          groupId: p
        });
      }
      if (a.size > 0) {
        const h = Array.from(a.values());
        switch (await this.revealEditorsToConfirm(h, r), await o.showSaveConfirm(h.map(({
          editor: g
        }) => g instanceof wk ? g.primary.getName() : g.getName()))) {
          case 2:
            return;
          case 1:
            await this.revertEditors(t, n, i, h);
            break;
          case 0:
            await t.save(h, {
              reason: 1
            });
            break;
        }
      }
      for (const [, h] of u) {
        const p = Array.from(h.values());
        await this.revealEditorsToConfirm(p, r);
        const g = await p.at(0)?.editor.closeHandler?.confirm?.(p);
        if (typeof g == "number") switch (g) {
          case 2:
            return;
          case 1:
            await this.revertEditors(t, n, i, p);
            break;
          case 0:
            await t.save(p, {
              reason: 1
            });
            break;
        }
      }
      if (c.size > 0) {
        const h = Array.from(c.values());
        await t.save(h, {
          reason: 3
        });
      }
      if (l.size > 0) {
        const h = Array.from(l.values());
        await t.save(h, {
          reason: 4
        });
      }
      return this.doCloseAll(r);
    }
    revertEditors(e, t, n, i) {
      return n.withProgress({
        location: 10,
        delay: 800,
        title: k(3524, null)
      }, () => this.doRevertEditors(e, t, i));
    }
    async doRevertEditors(e, t, n) {
      try {
        await e.revert(n);
      } catch (i) {
        t.error(i), await e.revert(n, {
          soft: !0
        });
      }
    }
    async revealEditorsToConfirm(e, t) {
      try {
        const n = new Set();
        for (const {
          editor: i,
          groupId: r
        } of e) {
          if (n.has(r)) continue;
          n.add(r), await t.getGroup(r)?.openEditor(i);
        }
      } catch {}
    }
    async doCloseAll(e) {
      await Promise.all(this.groupsToClose(e).map(t => t.closeAllEditors({
        excludeSticky: this.excludeSticky
      })));
    }
  },
  Dia = class y8a extends Hqp {
    constructor() {
      super({
        id: y8a.ID,
        title: y8a.LABEL,
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Js(Pd, Me.CtrlCmd | ve.KeyW),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.KeyW)
          }
        },
        icon: Oe.closeAll,
        category: Kn.View,
        metadata: {
          description: k(3525, null)
        }
      });
    }
    get excludeSticky() {
      return !0;
    }
  };
Dia.ID = "workbench.action.closeAllEditors", Dia.LABEL = De(3563, "Close All Tabs");
var Pia = Dia,
  gLy = class extends Hqp {
    constructor() {
      super({
        id: "workbench.action.closeAllGroups",
        title: De(3564, "Close All Editor Groups"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Js(Pd, Me.CtrlCmd | Me.Shift | ve.KeyW),
          mac: {
            primary: Js(Th, Me.CtrlCmd | Me.Shift | ve.KeyW)
          }
        },
        category: Kn.View
      });
    }
    get excludeSticky() {
      return !1;
    }
    async doCloseAll(e) {
      await super.doCloseAll(e);
      for (const t of this.groupsToClose(e)) e.removeGroup(t);
    }
  },
  fLy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.closeEditorsInOtherGroups",
        title: De(3565, "Close Editors in Other Groups"),
        f1: !0,
        category: Kn.View
      });
    }
    async run(e, t) {
      const n = e.get(ys),
        i = t ? n.getGroup(t.groupId) : n.activeGroup;
      await Promise.all(n.getGroups(1).map(async r => {
        if (!(i && r.id === i.id)) return r.closeAllEditors({
          excludeSticky: !0
        });
      }));
    }
  },
  vLy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.closeEditorInAllGroups",
        title: De(3566, "Close Editor in All Groups"),
        f1: !0,
        category: Kn.View
      });
    }
    async run(e) {
      const t = e.get(hn),
        n = e.get(ys),
        i = t.activeEditor;
      i && (await Promise.all(n.getGroups(1).map(r => r.closeEditor(i))));
    }
  },
  Wqp = class extends vt {
    constructor(e, t, n) {
      super(e), this.direction = t, this.isMove = n;
    }
    async run(e, t) {
      const n = e.get(ys);
      let i;
      if (t && typeof t.groupId == "number" ? i = n.getGroup(t.groupId) : i = n.activeGroup, i) {
        let r;
        if (this.isMove) {
          const s = this.findTargetGroup(n, i);
          s && (r = n.moveGroup(i, s, this.direction));
        } else r = n.copyGroup(i, i, this.direction);
        r && n.activateGroup(r);
      }
    }
    findTargetGroup(e, t) {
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
        const r = e.findGroup({
          direction: i
        }, t);
        if (r) return r;
      }
    }
  },
  Yyr = class extends Wqp {
    constructor(e, t) {
      super(e, t, !0);
    }
  },
  _Ly = class extends Yyr {
    constructor() {
      super({
        id: "workbench.action.moveActiveEditorGroupLeft",
        title: De(3567, "Move Editor Group Left"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Js(Pd, ve.LeftArrow),
          mac: {
            primary: Js(Th, ve.LeftArrow)
          }
        },
        category: Kn.View
      }, 2);
    }
  },
  bLy = class extends Yyr {
    constructor() {
      super({
        id: "workbench.action.moveActiveEditorGroupRight",
        title: De(3568, "Move Editor Group Right"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Js(Pd, ve.RightArrow),
          mac: {
            primary: Js(Th, ve.RightArrow)
          }
        },
        category: Kn.View
      }, 3);
    }
  },
  yLy = class extends Yyr {
    constructor() {
      super({
        id: "workbench.action.moveActiveEditorGroupUp",
        title: De(3569, "Move Editor Group Up"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Js(Pd, ve.UpArrow),
          mac: {
            primary: Js(Th, ve.UpArrow)
          }
        },
        category: Kn.View
      }, 0);
    }
  },
  SLy = class extends Yyr {
    constructor() {
      super({
        id: "workbench.action.moveActiveEditorGroupDown",
        title: De(3570, "Move Editor Group Down"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Js(Pd, ve.DownArrow),
          mac: {
            primary: Js(Th, ve.DownArrow)
          }
        },
        category: Kn.View
      }, 1);
    }
  },
  Xyr = class extends Wqp {
    constructor(e, t) {
      super(e, t, !1);
    }
  },
  kLy = class extends Xyr {
    constructor() {
      super({
        id: "workbench.action.duplicateActiveEditorGroupLeft",
        title: De(3571, "Duplicate Editor Group Left"),
        f1: !0,
        category: Kn.View
      }, 2);
    }
  },
  wLy = class extends Xyr {
    constructor() {
      super({
        id: "workbench.action.duplicateActiveEditorGroupRight",
        title: De(3572, "Duplicate Editor Group Right"),
        f1: !0,
        category: Kn.View
      }, 3);
    }
  },
  CLy = class extends Xyr {
    constructor() {
      super({
        id: "workbench.action.duplicateActiveEditorGroupUp",
        title: De(3573, "Duplicate Editor Group Up"),
        f1: !0,
        category: Kn.View
      }, 0);
    }
  },
  TLy = class extends Xyr {
    constructor() {
      super({
        id: "workbench.action.duplicateActiveEditorGroupDown",
        title: De(3574, "Duplicate Editor Group Down"),
        f1: !0,
        category: Kn.View
      }, 1);
    }
  },
  ELy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.minimizeOtherEditors",
        title: De(3575, "Expand Editor Group"),
        f1: !0,
        category: Kn.View,
        precondition: oj
      });
    }
    async run(e) {
      e.get(ys).arrangeGroups(1);
    }
  },
  ILy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.minimizeOtherEditorsHideSidebar",
        title: De(3576, "Expand Editor Group and Hide Side Bars"),
        f1: !0,
        category: Kn.View,
        precondition: he.or(oj, xye, W$e)
      });
    }
    async run(e) {
      const t = e.get(ys),
        n = e.get(Vc);
      n.setPartHidden(!0, "workbench.parts.sidebar"), n.setPartHidden(!0, "workbench.parts.auxiliarybar"), t.arrangeGroups(1);
    }
  },
  xLy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.evenEditorWidths",
        title: De(3577, "Reset Editor Group Sizes"),
        f1: !0,
        category: Kn.View
      });
    }
    async run(e) {
      e.get(ys).arrangeGroups(2);
    }
  },
  ALy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.toggleEditorWidths",
        title: De(3578, "Toggle Editor Group Sizes"),
        f1: !0,
        category: Kn.View
      });
    }
    async run(e) {
      e.get(ys).toggleExpandGroup();
    }
  },
  RLy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.maximizeEditorHideSidebar",
        title: De(3579, "Maximize Editor Group and Hide Side Bars"),
        f1: !0,
        category: Kn.View,
        precondition: he.or(he.and($$e.negate(), jYt), xye, W$e)
      });
    }
    async run(e) {
      const t = e.get(Vc),
        n = e.get(ys);
      e.get(hn).activeEditor && (t.setPartHidden(!0, "workbench.parts.sidebar"), t.setPartHidden(!0, "workbench.parts.auxiliarybar"), n.arrangeGroups(0));
    }
  },
  MLy = class extends vt {
    constructor() {
      super({
        id: O8n,
        title: De(3580, "Toggle Maximize Editor Group"),
        f1: !0,
        category: Kn.View,
        precondition: he.or(jYt, $$e),
        keybinding: {
          weight: 200,
          primary: Js(Pd, Me.CtrlCmd | ve.KeyM),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.KeyM)
          }
        },
        menu: [{
          id: Le.EditorTitle,
          order: -1e4,
          group: "navigation",
          when: he.and($$e)
        }, {
          id: Le.EmptyEditorGroup,
          order: -1e4,
          group: "navigation",
          when: he.and($$e)
        }],
        icon: Oe.screenFull,
        toggled: $$e
      });
    }
    async run(e, ...t) {
      const n = e.get(ys),
        i = e.get(hn),
        r = e.get(fu),
        s = K2(t, i, n, r);
      s.groupedEditors.length && n.toggleMaximizeGroup(s.groupedEditors[0].group);
    }
  },
  cen = class extends vt {
    async run(e) {
      const t = e.get(ys),
        n = this.navigate(t);
      if (!n) return;
      const {
        groupId: i,
        editor: r
      } = n;
      if (!r) return;
      const s = t.getGroup(i);
      s && (await s.openEditor(r));
    }
  },
  DLy = class extends cen {
    constructor() {
      super({
        id: "workbench.action.nextEditor",
        title: De(3581, "Open Next Editor"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Me.CtrlCmd | ve.PageDown,
          mac: {
            primary: Me.CtrlCmd | Me.Alt | ve.RightArrow,
            secondary: [Me.CtrlCmd | Me.Shift | ve.BracketRight]
          }
        },
        category: Kn.View
      });
    }
    async run(e) {
      return super.run(e);
    }
    navigate(e) {
      const t = e.activeGroup,
        n = t.getEditors(1),
        i = t.activeEditor ? n.indexOf(t.activeEditor) : -1;
      if (i + 1 < n.length) return {
        editor: n[i + 1],
        groupId: t.id
      };
      const r = new Set();
      let s = e.activeGroup;
      for (; s && !r.has(s.id);) if (s = e.findGroup({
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
  PLy = class extends cen {
    constructor() {
      super({
        id: "workbench.action.previousEditor",
        title: De(3582, "Open Previous Editor"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Me.CtrlCmd | ve.PageUp,
          mac: {
            primary: Me.CtrlCmd | Me.Alt | ve.LeftArrow,
            secondary: [Me.CtrlCmd | Me.Shift | ve.BracketLeft]
          }
        },
        category: Kn.View
      });
    }
    async run(e) {
      return super.run(e);
    }
    navigate(e) {
      const t = e.activeGroup,
        n = t.getEditors(1),
        i = t.activeEditor ? n.indexOf(t.activeEditor) : -1;
      if (i > 0) return {
        editor: n[i - 1],
        groupId: t.id
      };
      const r = new Set();
      let s = e.activeGroup;
      for (; s && !r.has(s.id);) if (s = e.findGroup({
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
  LLy = class extends cen {
    constructor() {
      super({
        id: "workbench.action.nextEditorInGroup",
        title: De(3583, "Open Next Editor in Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Js(Pd, Me.CtrlCmd | ve.PageDown),
          mac: {
            primary: Js(Th, Me.CtrlCmd | Me.Alt | ve.RightArrow)
          }
        },
        category: Kn.View
      });
    }
    navigate(e) {
      const t = e.activeGroup,
        n = t.getEditors(1),
        i = t.activeEditor ? n.indexOf(t.activeEditor) : -1;
      return {
        editor: i + 1 < n.length ? n[i + 1] : n[0],
        groupId: t.id
      };
    }
  },
  NLy = class extends cen {
    constructor() {
      super({
        id: "workbench.action.previousEditorInGroup",
        title: De(3584, "Open Previous Editor in Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Js(Pd, Me.CtrlCmd | ve.PageUp),
          mac: {
            primary: Js(Th, Me.CtrlCmd | Me.Alt | ve.LeftArrow)
          }
        },
        category: Kn.View
      });
    }
    navigate(e) {
      const t = e.activeGroup,
        n = t.getEditors(1),
        i = t.activeEditor ? n.indexOf(t.activeEditor) : -1;
      return {
        editor: i > 0 ? n[i - 1] : n[n.length - 1],
        groupId: t.id
      };
    }
  },
  OLy = class extends cen {
    constructor() {
      super({
        id: "workbench.action.firstEditorInGroup",
        title: De(3585, "Open First Editor in Group"),
        f1: !0,
        category: Kn.View
      });
    }
    navigate(e) {
      const t = e.activeGroup;
      return {
        editor: t.getEditors(1)[0],
        groupId: t.id
      };
    }
  },
  FLy = class extends cen {
    constructor() {
      super({
        id: "workbench.action.lastEditorInGroup",
        title: De(3586, "Open Last Editor in Group"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Me.Alt | ve.Digit0,
          secondary: [Me.CtrlCmd | ve.Digit9],
          mac: {
            primary: Me.WinCtrl | ve.Digit0,
            secondary: [Me.CtrlCmd | ve.Digit9]
          }
        },
        category: Kn.View
      });
    }
    navigate(e) {
      const t = e.activeGroup,
        n = t.getEditors(1);
      return {
        editor: n[n.length - 1],
        groupId: t.id
      };
    }
  },
  Lia = class KJm extends vt {
    constructor() {
      super({
        id: KJm.ID,
        title: {
          ...De(3587, "Go Forward"),
          mnemonicTitle: k(3527, null)
        },
        f1: !0,
        icon: Oe.arrowRight,
        precondition: he.has("canNavigateForward"),
        keybinding: {
          weight: 200,
          win: {
            primary: Me.Alt | ve.RightArrow,
            secondary: [ve.BrowserForward]
          },
          mac: {
            primary: Me.WinCtrl | Me.Shift | ve.Minus,
            secondary: [ve.BrowserForward]
          },
          linux: {
            primary: Me.CtrlCmd | Me.Shift | ve.Minus,
            secondary: [ve.BrowserForward]
          }
        },
        menu: [{
          id: Le.MenubarGoMenu,
          group: "1_history_nav",
          order: 2
        }, {
          id: Le.CommandCenter,
          order: 2,
          when: he.has("config.workbench.navigationControl.enabled")
        }]
      });
    }
    async run(t) {
      await t.get(h0).goForward(0);
    }
  };
Lia.ID = "workbench.action.navigateForward", Lia.LABEL = k(3526, null);
var Zot = Lia,
  Nia = class YJm extends vt {
    constructor() {
      super({
        id: YJm.ID,
        title: {
          ...De(3588, "Go Back"),
          mnemonicTitle: k(3529, null)
        },
        f1: !0,
        precondition: he.has("canNavigateBack"),
        icon: Oe.arrowLeft,
        keybinding: {
          weight: 200,
          win: {
            primary: Me.Alt | ve.LeftArrow,
            secondary: [ve.BrowserBack]
          },
          mac: {
            primary: Me.WinCtrl | ve.Minus,
            secondary: [ve.BrowserBack]
          },
          linux: {
            primary: Me.CtrlCmd | Me.Alt | ve.Minus,
            secondary: [ve.BrowserBack]
          }
        },
        menu: [{
          id: Le.MenubarGoMenu,
          group: "1_history_nav",
          order: 1
        }, {
          id: Le.CommandCenter,
          order: 1,
          when: he.has("config.workbench.navigationControl.enabled")
        }]
      });
    }
    async run(t) {
      await t.get(h0).goBack(0);
    }
  };
Nia.ID = "workbench.action.navigateBack", Nia.LABEL = k(3528, null);
var Qot = Nia,
  BLy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.navigateLast",
        title: De(3589, "Go Previous"),
        f1: !0
      });
    }
    async run(e) {
      await e.get(h0).goPrevious(0);
    }
  },
  ULy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.navigateForwardInEditLocations",
        title: De(3590, "Go Forward in Edit Locations"),
        f1: !0
      });
    }
    async run(e) {
      await e.get(h0).goForward(1);
    }
  },
  $Ly = class extends vt {
    constructor() {
      super({
        id: "workbench.action.navigateBackInEditLocations",
        title: De(3591, "Go Back in Edit Locations"),
        f1: !0
      });
    }
    async run(e) {
      await e.get(h0).goBack(1);
    }
  },
  HLy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.navigatePreviousInEditLocations",
        title: De(3592, "Go Previous in Edit Locations"),
        f1: !0
      });
    }
    async run(e) {
      await e.get(h0).goPrevious(1);
    }
  },
  WLy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.navigateToLastEditLocation",
        title: De(3593, "Go to Last Edit Location"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Js(Pd, Me.CtrlCmd | ve.KeyQ),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.KeyQ)
          }
        }
      });
    }
    async run(e) {
      await e.get(h0).goLast(1);
    }
  },
  GLy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.navigateForwardInNavigationLocations",
        title: De(3594, "Go Forward in Navigation Locations"),
        f1: !0
      });
    }
    async run(e) {
      await e.get(h0).goForward(2);
    }
  },
  jLy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.navigateBackInNavigationLocations",
        title: De(3595, "Go Back in Navigation Locations"),
        f1: !0
      });
    }
    async run(e) {
      await e.get(h0).goBack(2);
    }
  },
  VLy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.navigatePreviousInNavigationLocations",
        title: De(3596, "Go Previous in Navigation Locations"),
        f1: !0
      });
    }
    async run(e) {
      await e.get(h0).goPrevious(2);
    }
  },
  qLy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.navigateToLastNavigationLocation",
        title: De(3597, "Go to Last Navigation Location"),
        f1: !0
      });
    }
    async run(e) {
      await e.get(h0).goLast(2);
    }
  },
  Gqp = class XJm extends vt {
    constructor() {
      super({
        id: XJm.ID,
        title: De(3598, "Reopen Closed Editor"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Me.CtrlCmd | Me.Shift | ve.KeyT
        },
        category: Kn.View
      });
    }
    async run(t) {
      await t.get(h0).reopenLastClosedEditor();
    }
  };
Gqp.ID = "workbench.action.reopenClosedEditor";
var jqp = Gqp,
  Vqp = class ZJm extends vt {
    constructor() {
      super({
        id: ZJm.ID,
        title: De(3599, "Clear Recently Opened..."),
        f1: !0,
        category: Kn.File
      });
    }
    async run(t) {
      const n = t.get(Mc),
        i = t.get(JD),
        r = t.get(h0),
        {
          confirmed: s
        } = await n.confirm({
          type: "warning",
          message: k(3530, null),
          detail: k(3531, null),
          primaryButton: k(3532, null)
        });
      s && (i.clearRecentlyOpened(), r.clearRecentlyOpened());
    }
  };
Vqp.ID = "workbench.action.clearRecentFiles";
var qqp = Vqp,
  zqp = class QJm extends vt {
    constructor() {
      super({
        id: QJm.ID,
        title: De(3600, "Show Editors in Active Group By Most Recently Used"),
        f1: !0,
        category: Kn.View
      });
    }
    async run(t) {
      t.get(Vs).quickAccess.show(jTe.PREFIX);
    }
  };
zqp.ID = "workbench.action.showEditorsInActiveGroup";
var Kqp = zqp,
  Yqp = class JJm extends vt {
    constructor() {
      super({
        id: JJm.ID,
        title: De(3601, "Show All Editors By Appearance"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Js(Pd, Me.CtrlCmd | ve.KeyP),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.KeyP)
          }
        },
        category: Kn.File
      });
    }
    async run(t) {
      t.get(Vs).quickAccess.show(Bnt.PREFIX);
    }
  };
Yqp.ID = "workbench.action.showAllEditors";
var Xqp = Yqp,
  Zqp = class eeg extends vt {
    constructor() {
      super({
        id: eeg.ID,
        title: De(3602, "Show All Editors By Most Recently Used"),
        f1: !0,
        category: Kn.View
      });
    }
    async run(t) {
      t.get(Vs).quickAccess.show(VTe.PREFIX);
    }
  };
Zqp.ID = "workbench.action.showAllEditorsByMostRecentlyUsed";