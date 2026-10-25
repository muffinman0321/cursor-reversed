var rkb = "inRecentFilesPicker",
  skb = class extends ln {
    constructor(t) {
      super(t), this.removeFromRecentlyOpened = {
        iconClass: ni.asClassName(yt.removeClose),
        tooltip: D(3189, null)
      }, this.dirtyRecentlyOpenedFolder = {
        iconClass: "dirty-workspace " + ni.asClassName(yt.closeDirty),
        tooltip: D(3190, null),
        alwaysVisible: !0
      }, this.dirtyRecentlyOpenedWorkspace = {
        ...this.dirtyRecentlyOpenedFolder,
        tooltip: D(3191, null)
      };
    }
    async run(t) {
      const e = t.get(sN),
        n = t.get(Pl),
        i = t.get(kr),
        r = t.get(Kp),
        s = t.get(Nl),
        o = t.get(ld),
        a = t.get(Dh),
        l = t.get(Ec),
        c = t.get(ud),
        u = await e.getRecentlyOpened(),
        d = await e.getDirtyWorkspaces();
      let h = !1;
      const p = new od(),
        f = new od();
      for (const M of d) ikb(M) ? p.set(M.folderUri, !0) : (f.set(M.workspace.configPath, M.workspace), h = !0);
      const g = new od(),
        _ = new od();
      for (const M of u.workspaces) zqe(M) ? g.set(M.folderUri, !0) : (_.set(M.workspace.configPath, M.workspace), h = !0);
      const b = [];
      for (const M of u.workspaces) {
        const N = zqe(M) ? p.has(M.folderUri) : f.has(M.workspace.configPath);
        b.push(this.toQuickPick(o, a, r, M, N));
      }
      for (const M of d) ikb(M) && !g.has(M.folderUri) ? b.push(this.toQuickPick(o, a, r, M, !0)) : CWE(M) && !_.has(M.workspace.configPath) && b.push(this.toQuickPick(o, a, r, M, !0));
      const y = u.files.map(M => this.toQuickPick(o, a, r, M, !1)),
        S = u.workspaces[0],
        k = S && i.isCurrentWorkspace(jEi(S) ? S.workspace : S.folderUri);
      let w;
      const T = {
          type: "separator",
          label: D(h ? 3192 : 3193, null)
        },
        I = {
          type: "separator",
          label: D(3194, null)
        },
        A = [T, ...b, I, ...y],
        P = await n.pick(A, {
          contextKey: rkb,
          activeItem: [...b, ...y][k ? 1 : 0],
          placeHolder: D(vr ? 3195 : 3196, null),
          matchOnDescription: !0,
          onKeyMods: M => w = M,
          quickNavigate: this.isQuickNavigate() ? {
            keybindings: s.lookupKeybindings(this.desc.id)
          } : void 0,
          hideInput: this.isQuickNavigate(),
          onDidTriggerItemButton: async M => {
            if (M.button === this.removeFromRecentlyOpened) await e.removeRecentlyOpened([M.item.resource]), M.removeItem();else if (M.button === this.dirtyRecentlyOpenedFolder || M.button === this.dirtyRecentlyOpenedWorkspace) {
              const N = M.button === this.dirtyRecentlyOpenedWorkspace,
                {
                  confirmed: O
                } = await c.confirm({
                  title: D(N ? 3197 : 3198, null),
                  message: D(N ? 3199 : 3200, null),
                  detail: D(N ? 3201 : 3202, null)
                });
              O && (l.openWindow([M.item.openable], {
                remoteAuthority: M.item.remoteAuthority || null
              }), n.cancel());
            }
          }
        });
      if (P) return l.openWindow([P.openable], {
        forceNewWindow: w?.ctrlCmd,
        forceReuseWindow: w?.alt,
        remoteAuthority: P.remoteAuthority || null
      });
    }
    toQuickPick(t, e, n, i, r) {
      let s,
        o,
        a,
        l,
        c = !1;
      zqe(i) ? (l = i.folderUri, o = gR(t, e, l, Ek.FOLDER), s = {
        folderUri: l
      }, a = i.label || n.getWorkspaceLabel(l, {
        verbose: 2
      })) : jEi(i) ? (l = i.workspace.configPath, o = gR(t, e, l, Ek.ROOT_FOLDER), s = {
        workspaceUri: l
      }, a = i.label || n.getWorkspaceLabel(i.workspace, {
        verbose: 2
      }), c = !0) : (l = i.fileUri, o = gR(t, e, l, Ek.FILE), s = {
        fileUri: l
      }, a = i.label || n.getUriLabel(l, {
        appendWorkspaceSuffix: !0
      }));
      const {
        name: u,
        parentPath: d
      } = eJp(a);
      return {
        iconClasses: o,
        label: u,
        ariaLabel: r ? D(c ? 3203 : 3204, null, u) : u,
        description: d,
        buttons: r ? [c ? this.dirtyRecentlyOpenedWorkspace : this.dirtyRecentlyOpenedFolder] : [this.removeFromRecentlyOpened],
        openable: s,
        resource: l,
        remoteAuthority: i.remoteAuthority
      };
    }
  },
  okb = class Smy extends skb {
    constructor() {
      super({
        id: Smy.ID,
        title: {
          ...xt(3211, "Open Recent..."),
          mnemonicTitle: D(3205, null)
        },
        category: Zi.File,
        f1: !0,
        keybinding: {
          weight: 200,
          primary: dt.CtrlCmd | Xe.KeyR,
          mac: {
            primary: dt.WinCtrl | Xe.KeyR
          }
        },
        menu: {
          id: Nt.MenubarRecentMenu,
          group: "y_more",
          order: 1
        }
      });
    }
    isQuickNavigate() {
      return !1;
    }
  };
okb.ID = "workbench.action.openRecent";
var FKs = okb,
  TWE = class extends skb {
    constructor() {
      super({
        id: "workbench.action.quickOpenRecent",
        title: xt(3212, "Quick Open Recent..."),
        category: Zi.File,
        f1: !1
      });
    }
    isQuickNavigate() {
      return !0;
    }
  },
  EWE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.toggleFullScreen",
        title: {
          ...xt(3213, "Toggle Full Screen"),
          mnemonicTitle: D(3206, null)
        },
        category: Zi.View,
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Xe.F11,
          mac: {
            primary: dt.CtrlCmd | dt.WinCtrl | Xe.KeyF
          }
        },
        precondition: TFo.toNegated(),
        toggled: KPi,
        menu: [{
          id: Nt.MenubarAppearanceMenu,
          group: "1_toggle_view",
          order: 1
        }]
      });
    }
    async run(t) {
      const e = t.get(cs),
        n = t.get(Ec);
      if (pF(e.remoteAuthority)) {
        const i = t.get(XS),
          r = await i.getMainWindowInWindow();
        if (r) {
          await i.runActionInWindow({
            windowId: r.windowId,
            actionId: "workbench.action.toggleFullScreen",
            args: {}
          });
          return;
        }
      }
      return n.toggleFullScreen(al());
    }
  },
  akb = class kmy extends ln {
    constructor() {
      super({
        id: kmy.ID,
        title: xt(3214, "Reload Window"),
        category: Zi.Developer,
        f1: !0,
        keybinding: {
          weight: 250,
          when: ch,
          primary: dt.CtrlCmd | dt.Shift | Xe.KeyR
        }
      });
    }
    async run(e) {
      return e.get(Ec).reload();
    }
  };
akb.ID = "workbench.action.reloadWindow";
var lkb = akb,
  IWE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.showAboutDialog",
        title: {
          ...xt(3215, "About"),
          mnemonicTitle: D(3207, null)
        },
        category: Zi.Help,
        f1: !0,
        menu: {
          id: Nt.MenubarHelpMenu,
          group: "z_about",
          order: 1,
          when: uZ.toNegated()
        }
      });
    }
    run(t) {
      return t.get(ud).about();
    }
  },
  xWE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.newWindow",
        title: {
          ...xt(3216, "New Window"),
          mnemonicTitle: D(3208, null)
        },
        f1: !0,
        keybinding: {
          weight: 200,
          primary: ih ? La ? Xl(wf, dt.Shift | Xe.KeyN) : dt.CtrlCmd | dt.Alt | dt.Shift | Xe.KeyN : dt.CtrlCmd | dt.Shift | Xe.KeyN,
          secondary: ih ? [dt.CtrlCmd | dt.Shift | Xe.KeyN] : void 0
        },
        menu: {
          id: Nt.MenubarFileMenu,
          group: "1_new",
          order: 3
        }
      });
    }
    run(t) {
      return t.get(Ec).openWindow({
        remoteAuthority: null
      });
    }
  },
  AWE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.blur",
        title: xt(3217, "Remove keyboard focus from focused element")
      });
    }
    run() {
      const t = Y0();
      Vc(t) && t.blur();
    }
  };
Ht(xWE), Ht(EWE), Ht(TWE), Ht(FKs), Ht(lkb), Ht(IWE), Ht(AWE);
var ckb = ft.and(GPe, ft.has(rkb)),
  ukb = "workbench.action.quickOpenNavigateNextInRecentFilesPicker";
Ga.registerCommandAndKeybindingRule({
  id: ukb,
  weight: 250,
  handler: EEt(ukb, !0),
  when: ckb,
  primary: dt.CtrlCmd | Xe.KeyR,
  mac: {
    primary: dt.WinCtrl | Xe.KeyR
  }
});
var dkb = "workbench.action.quickOpenNavigatePreviousInRecentFilesPicker";
Ga.registerCommandAndKeybindingRule({
  id: dkb,
  weight: 250,
  handler: EEt(dkb, !1),
  when: ckb,
  primary: dt.CtrlCmd | dt.Shift | Xe.KeyR,
  mac: {
    primary: dt.WinCtrl | dt.Shift | Xe.KeyR
  }
}), us.registerCommand("workbench.action.toggleConfirmBeforeClose", t => {
  const e = t.get(fi),
    n = e.inspect("window.confirmBeforeClose").userValue;
  return e.updateValue("window.confirmBeforeClose", n === "never" ? "keyboardOnly" : "never");
}), Gi.appendMenuItem(Nt.MenubarFileMenu, {
  group: "z_ConfirmClose",
  command: {
    id: "workbench.action.toggleConfirmBeforeClose",
    title: D(3209, null),
    toggled: ft.notEquals("config.window.confirmBeforeClose", "never")
  },
  order: 1,
  when: vve
}), Gi.appendMenuItem(Nt.MenubarFileMenu, {
  title: D(3210, null),
  submenu: Nt.MenubarRecentMenu,
  group: "2_open",
  order: 5
});
var hkb = class a_u extends ln {
  constructor() {
    super({
      id: a_u.ID,
      title: {
        value: "Keychord leader keybinding",
        original: "Keychord leader keybinding"
      },
      precondition: ft.false(),
      keybinding: {
        primary: wf,
        mac: {
          primary: ag
        },
        weight: 200,
        when: ft.false()
      }
    });
  }
  run(e) {
    e.get(ud).info(`Go to the keyboard shortcut settings and change the value of ${a_u.ID} to change the keychord leader keybinding`);
  }
};
hkb.ID = "workbench.action.keychord.leader";
var BKs = hkb;
Ht(BKs), E(), Lt(), wr(), Hlt(), $o(), ds(), tDi(), _d(), ss(), ug(), bd(), Oa(), Vi(), ao(), HD(), A_(), Wm();
var CUn = xt(3228, "Workspaces"),
  pkb = class wmy extends ln {
    constructor() {
      super({
        id: wmy.ID,
        title: xt(3229, "Open File..."),
        category: Zi.File,
        f1: !0,
        keybinding: {
          when: uZ.toNegated(),
          weight: 200,
          primary: dt.CtrlCmd | Xe.KeyO
        }
      });
    }
    async run(e, n) {
      return e.get(Zy).pickFileAndOpen({
        forceNewWindow: !1,
        telemetryExtraData: n
      });
    }
  };
pkb.ID = "workbench.action.files.openFile";
var mkb = pkb,
  fkb = class Cmy extends ln {
    constructor() {
      super({
        id: Cmy.ID,
        title: xt(3230, "Open Folder..."),
        category: Zi.File,
        f1: !0,
        precondition: DIt,
        keybinding: {
          weight: 200,
          primary: void 0,
          linux: {
            primary: Xl(wf, dt.CtrlCmd | Xe.KeyO)
          },
          win: {
            primary: Xl(wf, dt.CtrlCmd | Xe.KeyO)
          }
        }
      });
    }
    async run(e, n) {
      return e.get(Zy).pickFolderAndOpen({
        forceNewWindow: !1,
        telemetryExtraData: n
      });
    }
  };
fkb.ID = "workbench.action.files.openFolder";
var gkb = fkb,
  vkb = class Tmy extends ln {
    constructor() {
      super({
        id: Tmy.ID,
        title: xt(3231, "Open Folder..."),
        category: Zi.File,
        f1: !0,
        precondition: ft.and(DIt.toNegated(), Y4.isEqualTo("workspace")),
        keybinding: {
          weight: 200,
          primary: dt.CtrlCmd | Xe.KeyO
        }
      });
    }
    run(e) {
      return e.get(sr).executeCommand(Cxl);
    }
  };
vkb.ID = "workbench.action.files.openFolderViaWorkspace";
var _kb = vkb,
  ZUc = class l_u extends ln {
    constructor() {
      super({
        id: l_u.ID,
        title: l_u.LABEL,
        category: Zi.File,
        f1: !0,
        precondition: ft.and(uZ, DIt),
        keybinding: {
          weight: 200,
          primary: dt.CtrlCmd | Xe.KeyO
        }
      });
    }
    async run(e, n) {
      return e.get(Zy).pickFileFolderAndOpen({
        forceNewWindow: !1,
        telemetryExtraData: n
      });
    }
  };
ZUc.ID = "workbench.action.files.openFileFolder", ZUc.LABEL = xt(3232, "Open...");
var bkb = ZUc,
  ykb = class Emy extends ln {
    constructor() {
      super({
        id: Emy.ID,
        title: xt(3233, "Open Workspace from File..."),
        category: Zi.File,
        f1: !0,
        precondition: gTe
      });
    }
    async run(e, n) {
      return e.get(Zy).pickWorkspaceAndOpen({
        telemetryExtraData: n
      });
    }
  };
ykb.ID = "workbench.action.openWorkspace";
var Skb = ykb,
  kkb = class Imy extends ln {
    constructor() {
      super({
        id: Imy.ID,
        title: xt(3234, "Close Workspace"),
        category: CUn,
        f1: !0,
        precondition: ft.and(Y4.notEqualsTo("empty"), zPn),
        keybinding: {
          weight: 200,
          primary: Xl(wf, Xe.KeyF),
          mac: {
            primary: Xl(ag, Xe.KeyF)
          }
        }
      });
    }
    async run(e) {
      const n = e.get(Ec),
        i = e.get(cs);
      return n.openWindow({
        forceReuseWindow: !0,
        remoteAuthority: i.remoteAuthority
      });
    }
  };
kkb.ID = "workbench.action.closeFolder";
var JUc = kkb,
  wkb = class xmy extends ln {
    constructor() {
      super({
        id: xmy.ID,
        title: xt(3235, "Open Workspace Configuration File"),
        category: CUn,
        f1: !0,
        precondition: Y4.isEqualTo("workspace")
      });
    }
    async run(e) {
      const n = e.get(kr),
        i = e.get(mr),
        r = n.getWorkspace().configuration;
      r && (await i.openEditor({
        resource: r,
        options: {
          pinned: !0
        }
      }));
    }
  };
wkb.ID = "workbench.action.openWorkspaceConfigFile";
var RWE = wkb,
  Ckb = class Amy extends ln {
    constructor() {
      super({
        id: Amy.ID,
        title: wxl,
        category: CUn,
        f1: !0,
        precondition: ft.or(gTe, Y4.isEqualTo("workspace")),
        keybinding: {
          weight: 200,
          primary: dt.CtrlCmd | dt.Alt | Xe.KeyA,
          when: Y4.isEqualTo("folder")
        }
      });
    }
    run(e) {
      return e.get(sr).executeCommand(eDi);
    }
  };
Ckb.ID = "workbench.action.addRootFolder";
var PWE = Ckb,
  Tkb = class Rmy extends ln {
    constructor() {
      super({
        id: Rmy.ID,
        title: xt(3236, "Remove Folder from Workspace..."),
        category: CUn,
        f1: !0,
        precondition: ft.and(qPn.notEqualsTo("0"), ft.or(gTe, Y4.isEqualTo("workspace")))
      });
    }
    async run(e) {
      const n = e.get(sr),
        i = e.get(pTe),
        r = await n.executeCommand(axt);
      r && (await i.removeFolders([r.uri]));
    }
  };
Tkb.ID = "workbench.action.removeRootFolder";
var Ekb = Tkb,
  Ikb = class Pmy extends ln {
    constructor() {
      super({
        id: Pmy.ID,
        title: xt(3237, "Save Workspace As..."),
        category: CUn,
        f1: !0,
        precondition: gTe
      });
    }
    async run(e) {
      const n = e.get(pTe),
        i = e.get(kr),
        r = await n.pickNewWorkspacePath();
      if (r && x9t(r)) switch (i.getWorkbenchState()) {
        case 1:
        case 2:
          {
            const s = i.getWorkspace().folders.map(o => ({
              uri: o.uri
            }));
            return n.createAndEnterWorkspace(s, r);
          }
        case 3:
          return n.saveAndEnterWorkspace(r);
      }
    }
  };
Ikb.ID = "workbench.action.saveWorkspaceAs";
var xkb = Ikb,
  Akb = class Mmy extends ln {
    constructor() {
      super({
        id: Mmy.ID,
        title: xt(3238, "Duplicate As Workspace in New Window"),
        category: CUn,
        f1: !0,
        precondition: gTe
      });
    }
    async run(e) {
      const n = e.get(kr),
        i = e.get(pTe),
        r = e.get(Ec),
        s = e.get(sN),
        o = e.get(cs),
        a = n.getWorkspace().folders,
        l = o.remoteAuthority,
        c = await s.createUntitledWorkspace(a, l);
      return await i.copyWorkspaceSettings(c), r.openWindow([{
        workspaceUri: c.configPath
      }], {
        forceNewWindow: !0,
        remoteAuthority: l
      });
    }
  };
Akb.ID = "workbench.action.duplicateWorkspaceInNewWindow";
var Rkb = Akb;
Ht(PWE), Ht(Ekb), Ht(mkb), Ht(gkb), Ht(_kb), Ht(bkb), Ht(Skb), Ht(RWE), Ht(JUc), Ht(xkb), Ht(Rkb), Gi.appendMenuItem(Nt.MenubarFileMenu, {
  group: "2_open",
  command: {
    id: mkb.ID,
    title: D(3218, null)
  },
  order: 1,
  when: uZ.toNegated()
}), Gi.appendMenuItem(Nt.MenubarFileMenu, {
  group: "2_open",
  command: {
    id: gkb.ID,
    title: D(3219, null)
  },
  order: 2,
  when: DIt
}), Gi.appendMenuItem(Nt.MenubarFileMenu, {
  group: "2_open",
  command: {
    id: _kb.ID,
    title: D(3220, null)
  },
  order: 2,
  when: ft.and(DIt.toNegated(), Y4.isEqualTo("workspace"))
}), Gi.appendMenuItem(Nt.MenubarFileMenu, {
  group: "2_open",
  command: {
    id: bkb.ID,
    title: D(3221, null)
  },
  order: 1,
  when: ft.and(uZ, DIt)
}), Gi.appendMenuItem(Nt.MenubarFileMenu, {
  group: "2_open",
  command: {
    id: Skb.ID,
    title: D(3222, null)
  },
  order: 4,
  when: gTe
}), Gi.appendMenuItem(Nt.MenubarFileMenu, {
  group: "3_workspace",
  command: {
    id: eDi,
    title: D(3223, null)
  },
  when: ft.or(gTe, Y4.isEqualTo("workspace")),
  order: 1
}), Gi.appendMenuItem(Nt.MenubarFileMenu, {
  group: "3_workspace",
  command: {
    id: xkb.ID,
    title: D(3224, null)
  },
  order: 2,
  when: gTe
}), Gi.appendMenuItem(Nt.MenubarFileMenu, {
  group: "3_workspace",
  command: {
    id: Rkb.ID,
    title: D(3225, null)
  },
  order: 3,
  when: gTe
}), Gi.appendMenuItem(Nt.MenubarFileMenu, {
  group: "6_close",
  command: {
    id: JUc.ID,
    title: D(3226, null)
  },
  order: 3,
  when: ft.and(Y4.isEqualTo("folder"), zPn)
}), Gi.appendMenuItem(Nt.MenubarFileMenu, {
  group: "6_close",
  command: {
    id: JUc.ID,
    title: D(3227, null)
  },
  order: 3,
  when: ft.and(Y4.isEqualTo("workspace"), zPn)
}), tDi(), E(), Lt(), ss(), Oa(), NT(), Gu(), nu(), ds(), _Kt(), vs();
var Npt = {
  primary: dt.CtrlCmd | Xe.KeyP,
  secondary: [dt.CtrlCmd | Xe.KeyE],
  mac: {
    primary: dt.CtrlCmd | Xe.KeyP,
    secondary: void 0
  }
};
Ga.registerCommandAndKeybindingRule({
  id: "workbench.action.closeQuickOpen",
  weight: 200,
  when: GPe,
  primary: Xe.Escape,
  secondary: [dt.Shift | Xe.Escape],
  handler: t => t.get(Pl).cancel()
}), Ga.registerCommandAndKeybindingRule({
  id: "workbench.action.acceptSelectedQuickOpenItem",
  weight: 200,
  when: GPe,
  primary: 0,
  handler: t => t.get(Pl).accept()
}), Ga.registerCommandAndKeybindingRule({
  id: "workbench.action.alternativeAcceptSelectedQuickOpenItem",
  weight: 200,
  when: GPe,
  primary: 0,
  handler: t => t.get(Pl).accept({
    ctrlCmd: !0,
    alt: !1,
    shift: !1
  })
}), Ga.registerCommandAndKeybindingRule({
  id: "workbench.action.focusQuickOpen",
  weight: 200,
  when: GPe,
  primary: 0,
  handler: t => {
    t.get(Pl).focus();
  }
});
var Pkb = "workbench.action.quickOpenNavigateNextInFilePicker";
Ga.registerCommandAndKeybindingRule({
  id: Pkb,
  weight: 250,
  handler: EEt(Pkb, !0),
  when: Hpl,
  primary: Npt.primary,
  secondary: Npt.secondary,
  mac: Npt.mac
});
var Mkb = "workbench.action.quickOpenNavigatePreviousInFilePicker";
Ga.registerCommandAndKeybindingRule({
  id: Mkb,
  weight: 250,
  handler: EEt(Mkb, !1),
  when: Hpl,
  primary: Npt.primary | dt.Shift,
  secondary: [Npt.secondary[0] | dt.Shift],
  mac: {
    primary: Npt.mac.primary | dt.Shift,
    secondary: void 0
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "workbench.action.quickPickManyToggle",
  weight: 200,
  when: GPe,
  primary: 0,
  handler: t => {
    t.get(Pl).toggle();
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "workbench.action.quickInputBack",
  weight: 250,
  when: GPe,
  primary: 0,
  win: {
    primary: dt.Alt | Xe.LeftArrow
  },
  mac: {
    primary: dt.WinCtrl | Xe.Minus
  },
  linux: {
    primary: dt.CtrlCmd | dt.Alt | Xe.Minus
  },
  handler: t => {
    t.get(Pl).back();
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.quickOpen",
      title: xt(3178, "Go to File..."),
      metadata: {
        description: "Quick access",
        args: [{
          name: "prefix",
          schema: {
            type: "string"
          }
        }]
      },
      keybinding: {
        weight: 200,
        primary: Npt.primary,
        secondary: Npt.secondary,
        mac: Npt.mac
      },
      f1: !0
    });
  }
  run(e, n) {
    e.get(Pl).quickAccess.show(typeof n == "string" ? n : void 0, {
      preserveValue: typeof n == "string"
    });
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.quickOpenWithModes",
      title: D(3177, null),
      icon: yt.search,
      menu: {
        id: Nt.CommandCenterCenter,
        order: 100
      }
    });
  }
  run(e) {
    const n = e.get(Pl),
      i = {
        includeHelp: !0,
        from: "commandCenter"
      };
    n.quickAccess.show(void 0, {
      preserveValue: !0,
      providerOptions: i
    });
  }
}), us.registerCommand("workbench.action.quickOpenPreviousEditor", async t => {
  t.get(Pl).quickAccess.show("", {
    itemActivation: DW.SECOND
  });
});
var UKs = class extends ln {
    constructor(t, e, n, i, r) {
      super({
        id: t,
        title: e,
        f1: !0,
        keybinding: r
      }), this.id = t, this.next = n, this.quickNavigate = i;
    }
    async run(t) {
      const e = t.get(Nl),
        n = t.get(Pl),
        i = e.lookupKeybindings(this.id),
        r = this.quickNavigate ? {
          keybindings: i
        } : void 0;
      n.navigate(this.next, r);
    }
  },
  MWE = class extends UKs {
    constructor() {
      super("workbench.action.quickOpenNavigateNext", xt(3179, "Navigate Next in Quick Open"), !0, !0);
    }
  },
  DWE = class extends UKs {
    constructor() {
      super("workbench.action.quickOpenNavigatePrevious", xt(3180, "Navigate Previous in Quick Open"), !1, !0);
    }
  },
  NWE = class extends UKs {
    constructor() {
      super("workbench.action.quickOpenSelectNext", xt(3181, "Select Next in Quick Open"), !0, !1, {
        weight: 250,
        when: GPe,
        primary: 0,
        mac: {
          primary: dt.WinCtrl | Xe.KeyN
        }
      });
    }
  },
  LWE = class extends UKs {
    constructor() {
      super("workbench.action.quickOpenSelectPrevious", xt(3182, "Select Previous in Quick Open"), !1, !1, {
        weight: 250,
        when: GPe,
        primary: 0,
        mac: {
          primary: dt.WinCtrl | Xe.KeyP
        }
      });
    }
  };
Ht(NWE), Ht(LWE), Ht(MWE), Ht(DWE), E(), Oa(), Vi(), NT(), g2(), Ve(), sa(), Xi(), ur();
function OWE(t, e, n) {
  const i = new Set();
  return bS(...t.map((r, s) => bS(r.onDidFocus(() => {
    n?.(s, "focus"), i.size || e(!0), i.add(s);
  }), r.onDidBlur(() => {
    n?.(s, "blur"), i.delete(s), i.size || e(!1);
  }))));
}
var ejc = new pn("navigableContainerFocused", !1),
  Lpt = class {
    constructor(t, e, n) {
      this.logService = e, this.configurationService = n, this.containers = new Set(), this.focused = ejc.bindTo(t), Lpt.INSTANCE = this;
    }
    dispose() {
      this.containers.clear(), this.focused.reset(), Lpt.INSTANCE = void 0;
    }
    get debugEnabled() {
      return this.configurationService.getValue("workbench.navigibleContainer.enableDebug");
    }
    log(t, ...e) {
      this.debugEnabled && this.logService.debug(t, ...e);
    }
    static register(t) {
      const e = this.INSTANCE;
      return e ? (e.containers.add(t), e.log("NavigableContainerManager.register", t.name), bS(OWE(t.focusNotifiers, n => {
        n ? (e.log("NavigableContainerManager.focus", t.name), e.focused.set(!0), e.lastContainer = t) : (e.log("NavigableContainerManager.blur", t.name, e.lastContainer?.name), e.lastContainer === t && (e.focused.set(!1), e.lastContainer = void 0));
      }, (n, i) => {
        e.log("NavigableContainerManager.partFocusChange", t.name, n, i);
      }), On(() => {
        e.containers.delete(t), e.log("NavigableContainerManager.unregister", t.name, e.lastContainer?.name), e.lastContainer === t && (e.focused.set(!1), e.lastContainer = void 0);
      }))) : at.None;
    }
    static getActive() {
      return this.INSTANCE?.lastContainer;
    }
  };
Lpt.ID = "workbench.contrib.navigableContainerManager", Lpt = Ae([F(0, Dr), F(1, Ni), F(2, fi)], Lpt), Wo(Lpt.ID, Lpt, Ho.BlockStartup), Ga.registerCommandAndKeybindingRule({
  id: "widgetNavigation.focusPrevious",
  weight: 200,
  when: ft.and(ejc, ft.or(GI?.negate(), Tna)),
  primary: dt.CtrlCmd | Xe.UpArrow,
  handler: () => {
    Lpt.getActive()?.focusPreviousWidget();
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "widgetNavigation.focusNext",
  weight: 200,
  when: ft.and(ejc, ft.or(GI?.negate(), Ena)),
  primary: dt.CtrlCmd | Xe.DownArrow,
  handler: () => {
    Lpt.getActive()?.focusNextWidget();
  }
}), E(), Lt(), Da(), Rr(), d5(), Vi(), ss(), Ve(), na(), ho(), id(), To(), US(), mY(), Rk(), nu();
var FWE = (t, e) => (n, i) => e(n, i, t),
  Dkb = [{
    key: "commandPalette",
    id: Nt.CommandPalette,
    description: D(12077, null),
    supportsSubmenus: !1
  }, {
    key: "touchBar",
    id: Nt.TouchBarContext,
    description: D(12078, null),
    supportsSubmenus: !1
  }, {
    key: "editor/title",
    id: Nt.EditorTitle,
    description: D(12079, null)
  }, {
    key: "editor/title/run",
    id: Nt.EditorTitleRun,
    description: D(12080, null)
  }, {
    key: "editor/context",
    id: Nt.EditorContext,
    description: D(12081, null)
  }, {
    key: "editor/context/copy",
    id: Nt.EditorContextCopy,
    description: D(12082, null)
  }, {
    key: "editor/context/share",
    id: Nt.EditorContextShare,
    description: D(12083, null),
    proposed: "contribShareMenu"
  }, {
    key: "explorer/context",
    id: Nt.ExplorerContext,
    description: D(12084, null)
  }, {
    key: "explorer/context/share",
    id: Nt.ExplorerContextShare,
    description: D(12085, null),
    proposed: "contribShareMenu"
  }, {
    key: "editor/title/context",
    id: Nt.EditorTitleContext,
    description: D(12086, null)
  }, {
    key: "editor/title/context/share",
    id: Nt.EditorTitleContextShare,
    description: D(12087, null),
    proposed: "contribShareMenu"
  }, {
    key: "debug/callstack/context",
    id: Nt.DebugCallStackContext,
    description: D(12088, null)
  }, {
    key: "debug/variables/context",
    id: Nt.DebugVariablesContext,
    description: D(12089, null)
  }, {
    key: "debug/toolBar",
    id: Nt.DebugToolBar,
    description: D(12090, null)
  }, {
    key: "debug/createConfiguration",
    id: Nt.DebugCreateConfiguration,
    proposed: "contribDebugCreateConfiguration",
    description: D(12091, null)
  }, {
    key: "notebook/variables/context",
    id: Nt.NotebookVariablesContext,
    description: D(12092, null)
  }, {
    key: "menuBar/home",
    id: Nt.MenubarHomeMenu,
    description: D(12093, null),
    proposed: "contribMenuBarHome",
    supportsSubmenus: !1
  }, {
    key: "menuBar/edit/copy",
    id: Nt.MenubarCopy,
    description: D(12094, null)
  }, {
    key: "scm/title",
    id: Nt.SCMTitle,
    description: D(12095, null)
  }, {
    key: "scm/sourceControl",
    id: Nt.SCMSourceControl,
    description: D(12096, null)
  }, {
    key: "scm/sourceControl/title",
    id: Nt.SCMSourceControlTitle,
    description: D(12097, null),
    proposed: "contribSourceControlTitleMenu"
  }, {
    key: "scm/resourceState/context",
    id: Nt.SCMResourceContext,
    description: D(12098, null)
  }, {
    key: "scm/resourceFolder/context",
    id: Nt.SCMResourceFolderContext,
    description: D(12099, null)
  }, {
    key: "scm/resourceGroup/context",
    id: Nt.SCMResourceGroupContext,
    description: D(12100, null)
  }, {
    key: "scm/change/title",
    id: Nt.SCMChangeContext,
    description: D(12101, null)
  }, {
    key: "scm/inputBox",
    id: Nt.SCMInputBox,
    description: D(12102, null),
    proposed: "contribSourceControlInputBoxMenu"
  }, {
    key: "scm/history/title",
    id: Nt.SCMHistoryTitle,
    description: D(12103, null),
    proposed: "contribSourceControlHistoryTitleMenu"
  }, {
    key: "scm/historyItem/context",
    id: Nt.SCMHistoryItemContext,
    description: D(12104, null),
    proposed: "contribSourceControlHistoryItemMenu"
  }, {
    key: "scm/historyItem/hover",
    id: Nt.SCMHistoryItemHover,
    description: D(12105, null),
    proposed: "contribSourceControlHistoryItemMenu"
  }, {
    key: "scm/historyItemRef/context",
    id: Nt.SCMHistoryItemRefContext,
    description: D(12106, null),
    proposed: "contribSourceControlHistoryItemMenu"
  }, {
    key: "statusBar/remoteIndicator",
    id: Nt.StatusBarRemoteIndicatorMenu,
    description: D(12107, null),
    supportsSubmenus: !1
  }, {
    key: "terminal/context",
    id: Nt.TerminalInstanceContext,
    description: D(12108, null)
  }, {
    key: "terminal/title/context",
    id: Nt.TerminalTabContext,
    description: D(12109, null)
  }, {
    key: "view/title",
    id: Nt.ViewTitle,
    description: D(12110, null)
  }, {
    key: "viewContainer/title",
    id: Nt.ViewContainerTitle,
    description: D(12111, null),
    proposed: "contribViewContainerTitle"
  }, {
    key: "view/item/context",
    id: Nt.ViewItemContext,
    description: D(12112, null)
  }, {
    key: "comments/comment/editorActions",
    id: Nt.CommentEditorActions,
    description: D(12113, null),
    proposed: "contribCommentEditorActionsMenu"
  }, {
    key: "comments/commentThread/title",
    id: Nt.CommentThreadTitle,
    description: D(12114, null)
  }, {
    key: "comments/commentThread/context",
    id: Nt.CommentThreadActions,
    description: D(12115, null),
    supportsSubmenus: !1
  }, {
    key: "comments/commentThread/additionalActions",
    id: Nt.CommentThreadAdditionalActions,
    description: D(12116, null),
    supportsSubmenus: !0,
    proposed: "contribCommentThreadAdditionalMenu"
  }, {
    key: "comments/commentThread/title/context",
    id: Nt.CommentThreadTitleContext,
    description: D(12117, null),
    proposed: "contribCommentPeekContext"
  }, {
    key: "comments/comment/title",
    id: Nt.CommentTitle,
    description: D(12118, null)
  }, {
    key: "comments/comment/context",
    id: Nt.CommentActions,
    description: D(12119, null),
    supportsSubmenus: !1
  }, {
    key: "comments/commentThread/comment/context",
    id: Nt.CommentThreadCommentContext,
    description: D(12120, null),
    proposed: "contribCommentPeekContext"
  }, {
    key: "commentsView/commentThread/context",
    id: Nt.CommentsViewThreadActions,
    description: D(12121, null),
    proposed: "contribCommentsViewThreadMenus"
  }, {
    key: "notebook/toolbar",
    id: Nt.NotebookToolbar,
    description: D(12122, null)
  }, {
    key: "notebook/kernelSource",
    id: Nt.NotebookKernelSource,
    description: D(12123, null),
    proposed: "notebookKernelSource"
  }, {
    key: "notebook/cell/title",
    id: Nt.NotebookCellTitle,
    description: D(12124, null)
  }, {
    key: "notebook/cell/execute",
    id: Nt.NotebookCellExecute,
    description: D(12125, null)
  }, {
    key: "interactive/toolbar",
    id: Nt.InteractiveToolbar,
    description: D(12126, null)
  }, {
    key: "interactive/cell/title",
    id: Nt.InteractiveCellTitle,
    description: D(12127, null)
  }, {
    key: "testing/item/context",
    id: Nt.TestItem,
    description: D(12128, null)
  }, {
    key: "testing/item/gutter",
    id: Nt.TestItemGutter,
    description: D(12129, null)
  }, {
    key: "testing/profiles/context",
    id: Nt.TestProfilesContext,
    description: D(12130, null)
  }, {
    key: "testing/item/result",
    id: Nt.TestPeekElement,
    description: D(12131, null)
  }, {
    key: "testing/message/context",
    id: Nt.TestMessageContext,
    description: D(12132, null)
  }, {
    key: "testing/message/content",
    id: Nt.TestMessageContent,
    description: D(12133, null)
  }, {
    key: "extension/context",
    id: Nt.ExtensionContext,
    description: D(12134, null)
  }, {
    key: "timeline/title",
    id: Nt.TimelineTitle,
    description: D(12135, null)
  }, {
    key: "timeline/item/context",
    id: Nt.TimelineItemContext,
    description: D(12136, null)
  }, {
    key: "ports/item/context",
    id: Nt.TunnelContext,
    description: D(12137, null)
  }, {
    key: "ports/item/origin/inline",
    id: Nt.TunnelOriginInline,
    description: D(12138, null)
  }, {
    key: "ports/item/port/inline",
    id: Nt.TunnelPortInline,
    description: D(12139, null)
  }, {
    key: "file/newFile",
    id: Nt.NewFile,
    description: D(12140, null),
    supportsSubmenus: !1
  }, {
    key: "webview/context",
    id: Nt.WebviewContext,
    description: D(12141, null)
  }, {
    key: "file/share",
    id: Nt.MenubarShare,
    description: D(12142, null),
    proposed: "contribShareMenu"
  }, {
    key: "editor/inlineCompletions/actions",
    id: Nt.InlineCompletionsActions,
    description: D(12143, null),
    supportsSubmenus: !1,
    proposed: "inlineCompletionsAdditions"
  }, {
    key: "editor/content",
    id: Nt.EditorContent,
    description: D(12144, null),
    proposed: "contribEditorContentMenu"
  }, {
    key: "editor/lineNumber/context",
    id: Nt.EditorLineNumberContext,
    description: D(12145, null)
  }, {
    key: "mergeEditor/result/title",
    id: Nt.MergeInputResultToolbar,
    description: D(12146, null),
    proposed: "contribMergeEditorMenus"
  }, {
    key: "multiDiffEditor/resource/title",
    id: Nt.MultiDiffEditorFileToolbar,
    description: D(12147, null),
    proposed: "contribMultiDiffEditorMenus"
  }, {
    key: "diffEditor/gutter/hunk",
    id: Nt.DiffEditorHunkToolbar,
    description: D(12148, null),
    proposed: "contribDiffEditorGutterToolBarMenus"
  }, {
    key: "diffEditor/gutter/selection",
    id: Nt.DiffEditorSelectionToolbar,
    description: D(12149, null),
    proposed: "contribDiffEditorGutterToolBarMenus"
  }, {
    key: "searchPanel/aiResults/commands",
    id: Nt.SearchActionMenu,
    description: D(12150, null)
  }, {
    key: "chat/modelPicker",
    id: Nt.ChatModelPicker,
    description: D(12151, null),
    supportsSubmenus: !1,
    proposed: "chatParticipantPrivate"
  }],
  Opt;