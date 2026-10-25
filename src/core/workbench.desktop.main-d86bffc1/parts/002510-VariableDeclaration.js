var _Vp = "inRecentFilesPicker",
  bVp = class extends vt {
    constructor(e) {
      super(e), this.removeFromRecentlyOpened = {
        iconClass: Ft.asClassName(Oe.removeClose),
        tooltip: k(3189, null)
      }, this.dirtyRecentlyOpenedFolder = {
        iconClass: "dirty-workspace " + Ft.asClassName(Oe.closeDirty),
        tooltip: k(3190, null),
        alwaysVisible: !0
      }, this.dirtyRecentlyOpenedWorkspace = {
        ...this.dirtyRecentlyOpenedFolder,
        tooltip: k(3191, null)
      };
    }
    async run(e) {
      const t = e.get(JD),
        n = e.get(Vs),
        i = e.get(ei),
        r = e.get(pc),
        s = e.get(Yr),
        o = e.get(yc),
        a = e.get(gc),
        c = e.get(ec),
        l = e.get(Mc),
        u = await t.getRecentlyOpened(),
        h = await t.getDirtyWorkspaces();
      let p = !1;
      const g = new $c(),
        f = new $c();
      for (const F of h) vVp(F) ? g.set(F.folderUri, !0) : (f.set(F.workspace.configPath, F.workspace), p = !0);
      const v = new $c(),
        b = new $c();
      for (const F of u.workspaces) WTe(F) ? v.set(F.folderUri, !0) : (b.set(F.workspace.configPath, F.workspace), p = !0);
      const y = [];
      for (const F of u.workspaces) {
        const H = WTe(F) ? g.has(F.folderUri) : f.has(F.workspace.configPath);
        y.push(this.toQuickPick(o, a, r, F, H));
      }
      for (const F of h) vVp(F) && !v.has(F.folderUri) ? y.push(this.toQuickPick(o, a, r, F, !0)) : kDy(F) && !b.has(F.workspace.configPath) && y.push(this.toQuickPick(o, a, r, F, !0));
      const w = u.files.map(F => this.toQuickPick(o, a, r, F, !1)),
        E = u.workspaces[0],
        x = E && i.isCurrentWorkspace(N0t(E) ? E.workspace : E.folderUri);
      let A;
      const M = {
          type: "separator",
          label: k(p ? 3192 : 3193, null)
        },
        D = {
          type: "separator",
          label: k(3194, null)
        },
        L = [M, ...y, D, ...w],
        O = await n.pick(L, {
          contextKey: _Vp,
          activeItem: [...y, ...w][x ? 1 : 0],
          placeHolder: k(Di ? 3195 : 3196, null),
          matchOnDescription: !0,
          onKeyMods: F => A = F,
          quickNavigate: this.isQuickNavigate() ? {
            keybindings: s.lookupKeybindings(this.desc.id)
          } : void 0,
          hideInput: this.isQuickNavigate(),
          onDidTriggerItemButton: async F => {
            if (F.button === this.removeFromRecentlyOpened) await t.removeRecentlyOpened([F.item.resource]), F.removeItem();else if (F.button === this.dirtyRecentlyOpenedFolder || F.button === this.dirtyRecentlyOpenedWorkspace) {
              const H = F.button === this.dirtyRecentlyOpenedWorkspace,
                {
                  confirmed: B
                } = await l.confirm({
                  title: k(H ? 3197 : 3198, null),
                  message: k(H ? 3199 : 3200, null),
                  detail: k(H ? 3201 : 3202, null)
                });
              B && (c.openWindow([F.item.openable], {
                remoteAuthority: F.item.remoteAuthority || null
              }), n.cancel());
            }
          }
        });
      if (O) return c.openWindow([O.openable], {
        forceNewWindow: A?.ctrlCmd,
        forceReuseWindow: A?.alt,
        remoteAuthority: O.remoteAuthority || null
      });
    }
    toQuickPick(e, t, n, i, r) {
      let s,
        o,
        a,
        c,
        l = !1;
      WTe(i) ? (c = i.folderUri, o = w1(e, t, c, Mg.FOLDER), s = {
        folderUri: c
      }, a = i.label || n.getWorkspaceLabel(c, {
        verbose: 2
      })) : N0t(i) ? (c = i.workspace.configPath, o = w1(e, t, c, Mg.ROOT_FOLDER), s = {
        workspaceUri: c
      }, a = i.label || n.getWorkspaceLabel(i.workspace, {
        verbose: 2
      }), l = !0) : (c = i.fileUri, o = w1(e, t, c, Mg.FILE), s = {
        fileUri: c
      }, a = i.label || n.getUriLabel(c, {
        appendWorkspaceSuffix: !0
      }));
      const {
        name: u,
        parentPath: h
      } = UXs(a);
      return {
        iconClasses: o,
        label: u,
        ariaLabel: r ? k(l ? 3203 : 3204, null, u) : u,
        description: h,
        buttons: r ? [l ? this.dirtyRecentlyOpenedWorkspace : this.dirtyRecentlyOpenedFolder] : [this.removeFromRecentlyOpened],
        openable: s,
        resource: c,
        remoteAuthority: i.remoteAuthority
      };
    }
  },
  yVp = class AJm extends bVp {
    constructor() {
      super({
        id: AJm.ID,
        title: {
          ...De(3211, "Open Recent..."),
          mnemonicTitle: k(3205, null)
        },
        category: Kn.File,
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Me.CtrlCmd | ve.KeyR,
          mac: {
            primary: Me.WinCtrl | ve.KeyR
          }
        },
        menu: {
          id: Le.MenubarRecentMenu,
          group: "y_more",
          order: 1
        }
      });
    }
    isQuickNavigate() {
      return !1;
    }
  };
yVp.ID = "workbench.action.openRecent";
var qxt = yVp,
  wDy = class extends bVp {
    constructor() {
      super({
        id: "workbench.action.quickOpenRecent",
        title: De(3212, "Quick Open Recent..."),
        category: Kn.File,
        f1: !1
      });
    }
    isQuickNavigate() {
      return !0;
    }
  },
  CDy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.toggleFullScreen",
        title: {
          ...De(3213, "Toggle Full Screen"),
          mnemonicTitle: k(3206, null)
        },
        category: Kn.View,
        f1: !0,
        keybinding: {
          weight: 200,
          primary: ve.F11,
          mac: {
            primary: Me.CtrlCmd | Me.WinCtrl | ve.KeyF
          }
        },
        precondition: xps.toNegated(),
        toggled: MUn,
        menu: [{
          id: Le.MenubarAppearanceMenu,
          group: "1_toggle_view",
          order: 1
        }]
      });
    }
    async run(e) {
      const t = e.get(nr),
        n = e.get(ec);
      if (aG(t.remoteAuthority)) {
        const i = e.get(vT),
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
      return n.toggleFullScreen(ua());
    }
  },
  SVp = class RJm extends vt {
    constructor() {
      super({
        id: RJm.ID,
        title: De(3214, "Reload Window"),
        category: Kn.Developer,
        f1: !0,
        keybinding: {
          weight: 250,
          when: wg,
          primary: Me.CtrlCmd | Me.Shift | ve.KeyR
        }
      });
    }
    async run(t) {
      return t.get(ec).reload();
    }
  };
SVp.ID = "workbench.action.reloadWindow";
var kVp = SVp,
  TDy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.showAboutDialog",
        title: {
          ...De(3215, "About"),
          mnemonicTitle: k(3207, null)
        },
        category: Kn.Help,
        f1: !0,
        menu: {
          id: Le.MenubarHelpMenu,
          group: "z_about",
          order: 1,
          when: Ave.toNegated()
        }
      });
    }
    run(e) {
      return e.get(Mc).about();
    }
  },
  EDy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.newWindow",
        title: {
          ...De(3216, "New Window"),
          mnemonicTitle: k(3208, null)
        },
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Fl ? Ho ? Js(Pd, Me.Shift | ve.KeyN) : Me.CtrlCmd | Me.Alt | Me.Shift | ve.KeyN : Me.CtrlCmd | Me.Shift | ve.KeyN,
          secondary: Fl ? [Me.CtrlCmd | Me.Shift | ve.KeyN] : void 0
        },
        menu: {
          id: Le.MenubarFileMenu,
          group: "1_new",
          order: 3
        }
      });
    }
    run(e) {
      return e.get(ec).openWindow({
        remoteAuthority: null
      });
    }
  },
  IDy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.blur",
        title: De(3217, "Remove keyboard focus from focused element")
      });
    }
    run() {
      const e = mS();
      cu(e) && e.blur();
    }
  };
Ye(EDy), Ye(CDy), Ye(wDy), Ye(qxt), Ye(kVp), Ye(TDy), Ye(IDy);
var wVp = he.and(eae, he.has(_Vp)),
  CVp = "workbench.action.quickOpenNavigateNextInRecentFilesPicker";
rs.registerCommandAndKeybindingRule({
  id: CVp,
  weight: 250,
  handler: tye(CVp, !0),
  when: wVp,
  primary: Me.CtrlCmd | ve.KeyR,
  mac: {
    primary: Me.WinCtrl | ve.KeyR
  }
});
var TVp = "workbench.action.quickOpenNavigatePreviousInRecentFilesPicker";
rs.registerCommandAndKeybindingRule({
  id: TVp,
  weight: 250,
  handler: tye(TVp, !1),
  when: wVp,
  primary: Me.CtrlCmd | Me.Shift | ve.KeyR,
  mac: {
    primary: Me.WinCtrl | Me.Shift | ve.KeyR
  }
}), xi.registerCommand("workbench.action.toggleConfirmBeforeClose", e => {
  const t = e.get(qt),
    n = t.inspect("window.confirmBeforeClose").userValue;
  return t.updateValue("window.confirmBeforeClose", n === "never" ? "keyboardOnly" : "never");
}), Fn.appendMenuItem(Le.MenubarFileMenu, {
  group: "z_ConfirmClose",
  command: {
    id: "workbench.action.toggleConfirmBeforeClose",
    title: k(3209, null),
    toggled: he.notEquals("config.window.confirmBeforeClose", "never")
  },
  order: 1,
  when: HV
}), Fn.appendMenuItem(Le.MenubarFileMenu, {
  title: k(3210, null),
  submenu: Le.MenubarRecentMenu,
  group: "2_open",
  order: 5
});
var EVp = class g8a extends vt {
  constructor() {
    super({
      id: g8a.ID,
      title: {
        value: "Keychord leader keybinding",
        original: "Keychord leader keybinding"
      },
      precondition: he.false(),
      keybinding: {
        primary: Pd,
        mac: {
          primary: Th
        },
        weight: 200,
        when: he.false()
      }
    });
  }
  run(t) {
    t.get(Mc).info(`Go to the keyboard shortcut settings and change the value of ${g8a.ID} to change the keychord leader keybinding`);
  }
};
EVp.ID = "workbench.action.keychord.leader";
var Pyr = EVp;
Ye(Pyr), I(), ut(), di(), l2e(), $i(), wi(), DXt(), jc(), ni(), Id(), Ul(), Hr(), dn(), jr(), FR(), sf(), Uu();
var XJt = De(3228, "Workspaces"),
  IVp = class MJm extends vt {
    constructor() {
      super({
        id: MJm.ID,
        title: De(3229, "Open File..."),
        category: Kn.File,
        f1: !0,
        keybinding: {
          when: Ave.toNegated(),
          weight: 200,
          primary: Me.CtrlCmd | ve.KeyO
        }
      });
    }
    async run(t, n) {
      return t.get(Uf).pickFileAndOpen({
        forceNewWindow: !1,
        telemetryExtraData: n
      });
    }
  };
IVp.ID = "workbench.action.files.openFile";
var qna = IVp,
  xVp = class DJm extends vt {
    constructor() {
      super({
        id: DJm.ID,
        title: De(3230, "Open Folder..."),
        category: Kn.File,
        f1: !0,
        precondition: u2e,
        keybinding: {
          weight: 200,
          primary: void 0,
          linux: {
            primary: Js(Pd, Me.CtrlCmd | ve.KeyO)
          },
          win: {
            primary: Js(Pd, Me.CtrlCmd | ve.KeyO)
          }
        }
      });
    }
    async run(t, n) {
      return t.get(Uf).pickFolderAndOpen({
        forceNewWindow: !1,
        telemetryExtraData: n
      });
    }
  };
xVp.ID = "workbench.action.files.openFolder";
var ZJt = xVp,
  AVp = class PJm extends vt {
    constructor() {
      super({
        id: PJm.ID,
        title: De(3231, "Open Folder..."),
        category: Kn.File,
        f1: !0,
        precondition: he.and(u2e.toNegated(), Ry.isEqualTo("workspace")),
        keybinding: {
          weight: 200,
          primary: Me.CtrlCmd | ve.KeyO
        }
      });
    }
    run(t) {
      return t.get(Wn).executeCommand(x6o);
    }
  };
AVp.ID = "workbench.action.files.openFolderViaWorkspace";
var Lyr = AVp,
  zna = class f8a extends vt {
    constructor() {
      super({
        id: f8a.ID,
        title: f8a.LABEL,
        category: Kn.File,
        f1: !0,
        precondition: he.and(Ave, u2e),
        keybinding: {
          weight: 200,
          primary: Me.CtrlCmd | ve.KeyO
        }
      });
    }
    async run(t, n) {
      return t.get(Uf).pickFileFolderAndOpen({
        forceNewWindow: !1,
        telemetryExtraData: n
      });
    }
  };
zna.ID = "workbench.action.files.openFileFolder", zna.LABEL = De(3232, "Open...");
var zxt = zna,
  RVp = class LJm extends vt {
    constructor() {
      super({
        id: LJm.ID,
        title: De(3233, "Open Workspace from File..."),
        category: Kn.File,
        f1: !0,
        precondition: bpe
      });
    }
    async run(t, n) {
      return t.get(Uf).pickWorkspaceAndOpen({
        telemetryExtraData: n
      });
    }
  };
RVp.ID = "workbench.action.openWorkspace";
var MVp = RVp,
  DVp = class NJm extends vt {
    constructor() {
      super({
        id: NJm.ID,
        title: De(3234, "Close Workspace"),
        category: XJt,
        f1: !0,
        precondition: he.and(Ry.notEqualsTo("empty"), HYt),
        keybinding: {
          weight: 200,
          primary: Js(Pd, ve.KeyF),
          mac: {
            primary: Js(Th, ve.KeyF)
          }
        }
      });
    }
    async run(t) {
      const n = t.get(ec),
        i = t.get(nr);
      return n.openWindow({
        forceReuseWindow: !0,
        remoteAuthority: i.remoteAuthority
      });
    }
  };
DVp.ID = "workbench.action.closeFolder";
var Kna = DVp,
  PVp = class OJm extends vt {
    constructor() {
      super({
        id: OJm.ID,
        title: De(3235, "Open Workspace Configuration File"),
        category: XJt,
        f1: !0,
        precondition: Ry.isEqualTo("workspace")
      });
    }
    async run(t) {
      const n = t.get(ei),
        i = t.get(hn),
        r = n.getWorkspace().configuration;
      r && (await i.openEditor({
        resource: r,
        options: {
          pinned: !0
        }
      }));
    }
  };
PVp.ID = "workbench.action.openWorkspaceConfigFile";
var xDy = PVp,
  LVp = class FJm extends vt {
    constructor() {
      super({
        id: FJm.ID,
        title: I6o,
        category: XJt,
        f1: !0,
        precondition: he.or(bpe, Ry.isEqualTo("workspace")),
        keybinding: {
          weight: 200,
          primary: Me.CtrlCmd | Me.Alt | ve.KeyA,
          when: Ry.isEqualTo("folder")
        }
      });
    }
    run(t) {
      return t.get(Wn).executeCommand(S8n);
    }
  };
LVp.ID = "workbench.action.addRootFolder";
var Yna = LVp,
  NVp = class BJm extends vt {
    constructor() {
      super({
        id: BJm.ID,
        title: De(3236, "Remove Folder from Workspace..."),
        category: XJt,
        f1: !0,
        precondition: he.and(eEt.notEqualsTo("0"), he.or(bpe, Ry.isEqualTo("workspace")))
      });
    }
    async run(t) {
      const n = t.get(Wn),
        i = t.get(bae),
        r = await n.executeCommand(sHe);
      r && (await i.removeFolders([r.uri]));
    }
  };
NVp.ID = "workbench.action.removeRootFolder";
var OVp = NVp,
  FVp = class UJm extends vt {
    constructor() {
      super({
        id: UJm.ID,
        title: De(3237, "Save Workspace As..."),
        category: XJt,
        f1: !0,
        precondition: bpe
      });
    }
    async run(t) {
      const n = t.get(bae),
        i = t.get(ei),
        r = await n.pickNewWorkspacePath();
      if (r && mBt(r)) switch (i.getWorkbenchState()) {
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
FVp.ID = "workbench.action.saveWorkspaceAs";
var BVp = FVp,
  UVp = class $Jm extends vt {
    constructor() {
      super({
        id: $Jm.ID,
        title: De(3238, "Duplicate As Workspace in New Window"),
        category: XJt,
        f1: !0,
        precondition: bpe
      });
    }
    async run(t) {
      const n = t.get(ei),
        i = t.get(bae),
        r = t.get(ec),
        s = t.get(JD),
        o = t.get(nr),
        a = n.getWorkspace().folders,
        c = o.remoteAuthority,
        l = await s.createUntitledWorkspace(a, c);
      return await i.copyWorkspaceSettings(l), r.openWindow([{
        workspaceUri: l.configPath
      }], {
        forceNewWindow: !0,
        remoteAuthority: c
      });
    }
  };
UVp.ID = "workbench.action.duplicateWorkspaceInNewWindow";
var $Vp = UVp;
Ye(Yna), Ye(OVp), Ye(qna), Ye(ZJt), Ye(Lyr), Ye(zxt), Ye(MVp), Ye(xDy), Ye(Kna), Ye(BVp), Ye($Vp), Fn.appendMenuItem(Le.MenubarFileMenu, {
  group: "2_open",
  command: {
    id: qna.ID,
    title: k(3218, null)
  },
  order: 1,
  when: Ave.toNegated()
}), Fn.appendMenuItem(Le.MenubarFileMenu, {
  group: "2_open",
  command: {
    id: ZJt.ID,
    title: k(3219, null)
  },
  order: 2,
  when: u2e
}), Fn.appendMenuItem(Le.MenubarFileMenu, {
  group: "2_open",
  command: {
    id: Lyr.ID,
    title: k(3220, null)
  },
  order: 2,
  when: he.and(u2e.toNegated(), Ry.isEqualTo("workspace"))
}), Fn.appendMenuItem(Le.MenubarFileMenu, {
  group: "2_open",
  command: {
    id: zxt.ID,
    title: k(3221, null)
  },
  order: 1,
  when: he.and(Ave, u2e)
}), Fn.appendMenuItem(Le.MenubarFileMenu, {
  group: "2_open",
  command: {
    id: MVp.ID,
    title: k(3222, null)
  },
  order: 4,
  when: bpe
}), Fn.appendMenuItem(Le.MenubarFileMenu, {
  group: "3_workspace",
  command: {
    id: S8n,
    title: k(3223, null)
  },
  when: he.or(bpe, Ry.isEqualTo("workspace")),
  order: 1
}), Fn.appendMenuItem(Le.MenubarFileMenu, {
  group: "3_workspace",
  command: {
    id: BVp.ID,
    title: k(3224, null)
  },
  order: 2,
  when: bpe
}), Fn.appendMenuItem(Le.MenubarFileMenu, {
  group: "3_workspace",
  command: {
    id: $Vp.ID,
    title: k(3225, null)
  },
  order: 3,
  when: bpe
}), Fn.appendMenuItem(Le.MenubarFileMenu, {
  group: "6_close",
  command: {
    id: Kna.ID,
    title: k(3226, null)
  },
  order: 3,
  when: he.and(Ry.isEqualTo("folder"), HYt)
}), Fn.appendMenuItem(Le.MenubarFileMenu, {
  group: "6_close",
  command: {
    id: Kna.ID,
    title: k(3227, null)
  },
  order: 3,
  when: he.and(Ry.isEqualTo("workspace"), HYt)
}), DXt(), I(), ut(), ni(), Hr(), ob(), tc(), ao(), wi(), aEe(), Si();
var TWe = {
  primary: Me.CtrlCmd | ve.KeyP,
  secondary: [Me.CtrlCmd | ve.KeyE],
  mac: {
    primary: Me.CtrlCmd | ve.KeyP,
    secondary: void 0
  }
};
rs.registerCommandAndKeybindingRule({
  id: "workbench.action.closeQuickOpen",
  weight: 200,
  when: eae,
  primary: ve.Escape,
  secondary: [Me.Shift | ve.Escape],
  handler: e => e.get(Vs).cancel()
}), rs.registerCommandAndKeybindingRule({
  id: "workbench.action.acceptSelectedQuickOpenItem",
  weight: 200,
  when: eae,
  primary: 0,
  handler: e => e.get(Vs).accept()
}), rs.registerCommandAndKeybindingRule({
  id: "workbench.action.alternativeAcceptSelectedQuickOpenItem",
  weight: 200,
  when: eae,
  primary: 0,
  handler: e => e.get(Vs).accept({
    ctrlCmd: !0,
    alt: !1,
    shift: !1
  })
}), rs.registerCommandAndKeybindingRule({
  id: "workbench.action.focusQuickOpen",
  weight: 200,
  when: eae,
  primary: 0,
  handler: e => {
    e.get(Vs).focus();
  }
});
var HVp = "workbench.action.quickOpenNavigateNextInFilePicker";
rs.registerCommandAndKeybindingRule({
  id: HVp,
  weight: 250,
  handler: tye(HVp, !0),
  when: _Ao,
  primary: TWe.primary,
  secondary: TWe.secondary,
  mac: TWe.mac
});
var WVp = "workbench.action.quickOpenNavigatePreviousInFilePicker";
rs.registerCommandAndKeybindingRule({
  id: WVp,
  weight: 250,
  handler: tye(WVp, !1),
  when: _Ao,
  primary: TWe.primary | Me.Shift,
  secondary: [TWe.secondary[0] | Me.Shift],
  mac: {
    primary: TWe.mac.primary | Me.Shift,
    secondary: void 0
  }
}), rs.registerCommandAndKeybindingRule({
  id: "workbench.action.quickPickManyToggle",
  weight: 200,
  when: eae,
  primary: 0,
  handler: e => {
    e.get(Vs).toggle();
  }
}), rs.registerCommandAndKeybindingRule({
  id: "workbench.action.quickInputBack",
  weight: 250,
  when: eae,
  primary: 0,
  win: {
    primary: Me.Alt | ve.LeftArrow
  },
  mac: {
    primary: Me.WinCtrl | ve.Minus
  },
  linux: {
    primary: Me.CtrlCmd | Me.Alt | ve.Minus
  },
  handler: e => {
    e.get(Vs).back();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.quickOpen",
      title: De(3178, "Go to File..."),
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
        primary: TWe.primary,
        secondary: TWe.secondary,
        mac: TWe.mac
      },
      f1: !0
    });
  }
  run(t, n) {
    t.get(Vs).quickAccess.show(typeof n == "string" ? n : void 0, {
      preserveValue: typeof n == "string"
    });
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.quickOpenWithModes",
      title: k(3177, null),
      icon: Oe.search,
      menu: {
        id: Le.CommandCenterCenter,
        order: 100
      }
    });
  }
  run(t) {
    const n = t.get(Vs),
      i = {
        includeHelp: !0,
        from: "commandCenter"
      };
    n.quickAccess.show(void 0, {
      preserveValue: !0,
      providerOptions: i
    });
  }
}), xi.registerCommand("workbench.action.quickOpenPreviousEditor", async e => {
  e.get(Vs).quickAccess.show("", {
    itemActivation: rG.SECOND
  });
});
var Nyr = class extends vt {
    constructor(e, t, n, i, r) {
      super({
        id: e,
        title: t,
        f1: !0,
        keybinding: r
      }), this.id = e, this.next = n, this.quickNavigate = i;
    }
    async run(e) {
      const t = e.get(Yr),
        n = e.get(Vs),
        i = t.lookupKeybindings(this.id),
        r = this.quickNavigate ? {
          keybindings: i
        } : void 0;
      n.navigate(this.next, r);
    }
  },
  ADy = class extends Nyr {
    constructor() {
      super("workbench.action.quickOpenNavigateNext", De(3179, "Navigate Next in Quick Open"), !0, !0);
    }
  },
  RDy = class extends Nyr {
    constructor() {
      super("workbench.action.quickOpenNavigatePrevious", De(3180, "Navigate Previous in Quick Open"), !1, !0);
    }
  },
  MDy = class extends Nyr {
    constructor() {
      super("workbench.action.quickOpenSelectNext", De(3181, "Select Next in Quick Open"), !0, !1, {
        weight: 250,
        when: eae,
        primary: 0,
        mac: {
          primary: Me.WinCtrl | ve.KeyN
        }
      });
    }
  },
  DDy = class extends Nyr {
    constructor() {
      super("workbench.action.quickOpenSelectPrevious", De(3182, "Select Previous in Quick Open"), !1, !1, {
        weight: 250,
        when: eae,
        primary: 0,
        mac: {
          primary: Me.WinCtrl | ve.KeyP
        }
      });
    }
  };
Ye(MDy), Ye(DDy), Ye(ADy), Ye(RDy), I(), ut(), Ls(), Ui(), dn(), ni(), we(), Ar(), br(), mc(), pr(), wm(), PW(), kg(), ao();
var PDy = (e, t) => (n, i) => t(n, i, e),
  GVp = [{
    key: "commandPalette",
    id: Le.CommandPalette,
    description: k(12077, null),
    supportsSubmenus: !1
  }, {
    key: "touchBar",
    id: Le.TouchBarContext,
    description: k(12078, null),
    supportsSubmenus: !1
  }, {
    key: "editor/title",
    id: Le.EditorTitle,
    description: k(12079, null)
  }, {
    key: "editor/title/run",
    id: Le.EditorTitleRun,
    description: k(12080, null)
  }, {
    key: "editor/context",
    id: Le.EditorContext,
    description: k(12081, null)
  }, {
    key: "editor/context/copy",
    id: Le.EditorContextCopy,
    description: k(12082, null)
  }, {
    key: "editor/context/share",
    id: Le.EditorContextShare,
    description: k(12083, null),
    proposed: "contribShareMenu"
  }, {
    key: "explorer/context",
    id: Le.ExplorerContext,
    description: k(12084, null)
  }, {
    key: "explorer/context/share",
    id: Le.ExplorerContextShare,
    description: k(12085, null),
    proposed: "contribShareMenu"
  }, {
    key: "editor/title/context",
    id: Le.EditorTitleContext,
    description: k(12086, null)
  }, {
    key: "editor/title/context/share",
    id: Le.EditorTitleContextShare,
    description: k(12087, null),
    proposed: "contribShareMenu"
  }, {
    key: "debug/callstack/context",
    id: Le.DebugCallStackContext,
    description: k(12088, null)
  }, {
    key: "debug/variables/context",
    id: Le.DebugVariablesContext,
    description: k(12089, null)
  }, {
    key: "debug/toolBar",
    id: Le.DebugToolBar,
    description: k(12090, null)
  }, {
    key: "debug/createConfiguration",
    id: Le.DebugCreateConfiguration,
    proposed: "contribDebugCreateConfiguration",
    description: k(12091, null)
  }, {
    key: "notebook/variables/context",
    id: Le.NotebookVariablesContext,
    description: k(12092, null)
  }, {
    key: "menuBar/home",
    id: Le.MenubarHomeMenu,
    description: k(12093, null),
    proposed: "contribMenuBarHome",
    supportsSubmenus: !1
  }, {
    key: "menuBar/edit/copy",
    id: Le.MenubarCopy,
    description: k(12094, null)
  }, {
    key: "scm/title",
    id: Le.SCMTitle,
    description: k(12095, null)
  }, {
    key: "scm/sourceControl",
    id: Le.SCMSourceControl,
    description: k(12096, null)
  }, {
    key: "scm/sourceControl/title",
    id: Le.SCMSourceControlTitle,
    description: k(12097, null),
    proposed: "contribSourceControlTitleMenu"
  }, {
    key: "scm/resourceState/context",
    id: Le.SCMResourceContext,
    description: k(12098, null)
  }, {
    key: "scm/resourceFolder/context",
    id: Le.SCMResourceFolderContext,
    description: k(12099, null)
  }, {
    key: "scm/resourceGroup/context",
    id: Le.SCMResourceGroupContext,
    description: k(12100, null)
  }, {
    key: "scm/change/title",
    id: Le.SCMChangeContext,
    description: k(12101, null)
  }, {
    key: "scm/inputBox",
    id: Le.SCMInputBox,
    description: k(12102, null),
    proposed: "contribSourceControlInputBoxMenu"
  }, {
    key: "scm/history/title",
    id: Le.SCMHistoryTitle,
    description: k(12103, null),
    proposed: "contribSourceControlHistoryTitleMenu"
  }, {
    key: "scm/historyItem/context",
    id: Le.SCMHistoryItemContext,
    description: k(12104, null),
    proposed: "contribSourceControlHistoryItemMenu"
  }, {
    key: "scm/historyItem/hover",
    id: Le.SCMHistoryItemHover,
    description: k(12105, null),
    proposed: "contribSourceControlHistoryItemMenu"
  }, {
    key: "scm/historyItemRef/context",
    id: Le.SCMHistoryItemRefContext,
    description: k(12106, null),
    proposed: "contribSourceControlHistoryItemMenu"
  }, {
    key: "statusBar/remoteIndicator",
    id: Le.StatusBarRemoteIndicatorMenu,
    description: k(12107, null),
    supportsSubmenus: !1
  }, {
    key: "terminal/context",
    id: Le.TerminalInstanceContext,
    description: k(12108, null)
  }, {
    key: "terminal/title/context",
    id: Le.TerminalTabContext,
    description: k(12109, null)
  }, {
    key: "view/title",
    id: Le.ViewTitle,
    description: k(12110, null)
  }, {
    key: "viewContainer/title",
    id: Le.ViewContainerTitle,
    description: k(12111, null),
    proposed: "contribViewContainerTitle"
  }, {
    key: "view/item/context",
    id: Le.ViewItemContext,
    description: k(12112, null)
  }, {
    key: "comments/comment/editorActions",
    id: Le.CommentEditorActions,
    description: k(12113, null),
    proposed: "contribCommentEditorActionsMenu"
  }, {
    key: "comments/commentThread/title",
    id: Le.CommentThreadTitle,
    description: k(12114, null)
  }, {
    key: "comments/commentThread/context",
    id: Le.CommentThreadActions,
    description: k(12115, null),
    supportsSubmenus: !1
  }, {
    key: "comments/commentThread/additionalActions",
    id: Le.CommentThreadAdditionalActions,
    description: k(12116, null),
    supportsSubmenus: !0,
    proposed: "contribCommentThreadAdditionalMenu"
  }, {
    key: "comments/commentThread/title/context",
    id: Le.CommentThreadTitleContext,
    description: k(12117, null),
    proposed: "contribCommentPeekContext"
  }, {
    key: "comments/comment/title",
    id: Le.CommentTitle,
    description: k(12118, null)
  }, {
    key: "comments/comment/context",
    id: Le.CommentActions,
    description: k(12119, null),
    supportsSubmenus: !1
  }, {
    key: "comments/commentThread/comment/context",
    id: Le.CommentThreadCommentContext,
    description: k(12120, null),
    proposed: "contribCommentPeekContext"
  }, {
    key: "commentsView/commentThread/context",
    id: Le.CommentsViewThreadActions,
    description: k(12121, null),
    proposed: "contribCommentsViewThreadMenus"
  }, {
    key: "notebook/toolbar",
    id: Le.NotebookToolbar,
    description: k(12122, null)
  }, {
    key: "notebook/kernelSource",
    id: Le.NotebookKernelSource,
    description: k(12123, null),
    proposed: "notebookKernelSource"
  }, {
    key: "notebook/cell/title",
    id: Le.NotebookCellTitle,
    description: k(12124, null)
  }, {
    key: "notebook/cell/execute",
    id: Le.NotebookCellExecute,
    description: k(12125, null)
  }, {
    key: "interactive/toolbar",
    id: Le.InteractiveToolbar,
    description: k(12126, null)
  }, {
    key: "interactive/cell/title",
    id: Le.InteractiveCellTitle,
    description: k(12127, null)
  }, {
    key: "testing/item/context",
    id: Le.TestItem,
    description: k(12128, null)
  }, {
    key: "testing/item/gutter",
    id: Le.TestItemGutter,
    description: k(12129, null)
  }, {
    key: "testing/profiles/context",
    id: Le.TestProfilesContext,
    description: k(12130, null)
  }, {
    key: "testing/item/result",
    id: Le.TestPeekElement,
    description: k(12131, null)
  }, {
    key: "testing/message/context",
    id: Le.TestMessageContext,
    description: k(12132, null)
  }, {
    key: "testing/message/content",
    id: Le.TestMessageContent,
    description: k(12133, null)
  }, {
    key: "extension/context",
    id: Le.ExtensionContext,
    description: k(12134, null)
  }, {
    key: "timeline/title",
    id: Le.TimelineTitle,
    description: k(12135, null)
  }, {
    key: "timeline/item/context",
    id: Le.TimelineItemContext,
    description: k(12136, null)
  }, {
    key: "ports/item/context",
    id: Le.TunnelContext,
    description: k(12137, null)
  }, {
    key: "ports/item/origin/inline",
    id: Le.TunnelOriginInline,
    description: k(12138, null)
  }, {
    key: "ports/item/port/inline",
    id: Le.TunnelPortInline,
    description: k(12139, null)
  }, {
    key: "file/newFile",
    id: Le.NewFile,
    description: k(12140, null),
    supportsSubmenus: !1
  }, {
    key: "webview/context",
    id: Le.WebviewContext,
    description: k(12141, null)
  }, {
    key: "file/share",
    id: Le.MenubarShare,
    description: k(12142, null),
    proposed: "contribShareMenu"
  }, {
    key: "editor/inlineCompletions/actions",
    id: Le.InlineCompletionsActions,
    description: k(12143, null),
    supportsSubmenus: !1,
    proposed: "inlineCompletionsAdditions"
  }, {
    key: "editor/content",
    id: Le.EditorContent,
    description: k(12144, null),
    proposed: "contribEditorContentMenu"
  }, {
    key: "editor/lineNumber/context",
    id: Le.EditorLineNumberContext,
    description: k(12145, null)
  }, {
    key: "mergeEditor/result/title",
    id: Le.MergeInputResultToolbar,
    description: k(12146, null),
    proposed: "contribMergeEditorMenus"
  }, {
    key: "multiDiffEditor/resource/title",
    id: Le.MultiDiffEditorFileToolbar,
    description: k(12147, null),
    proposed: "contribMultiDiffEditorMenus"
  }, {
    key: "diffEditor/gutter/hunk",
    id: Le.DiffEditorHunkToolbar,
    description: k(12148, null),
    proposed: "contribDiffEditorGutterToolBarMenus"
  }, {
    key: "diffEditor/gutter/selection",
    id: Le.DiffEditorSelectionToolbar,
    description: k(12149, null),
    proposed: "contribDiffEditorGutterToolBarMenus"
  }, {
    key: "searchPanel/aiResults/commands",
    id: Le.SearchActionMenu,
    description: k(12150, null)
  }, {
    key: "chat/modelPicker",
    id: Le.ChatModelPicker,
    description: k(12151, null),
    supportsSubmenus: !1,
    proposed: "chatParticipantPrivate"
  }],
  EWe;