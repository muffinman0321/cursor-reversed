var zbI = async t => {
    const e = t.get(mr),
      i = t.get(xR).getContext(!0);
    await e.openEditors(i.filter(r => !r.isDirectory).map(r => ({
      resource: r.resource,
      options: {
        preserveFocus: !0
      }
    })));
  },
  SQs = class extends ln {
    constructor(t, e, n) {
      super({
        id: t,
        title: e,
        f1: !0,
        category: Zi.File,
        precondition: pCl
      }), this.newReadonlyState = n;
    }
    async run(t) {
      const e = t.get(mr),
        n = t.get(gT),
        i = $m.getOriginalUri(e.activeEditor, {
          supportSideBySide: Mm.PRIMARY
        });
      i && (await n.updateReadonly(i, this.newReadonlyState));
    }
  },
  zYc = class O_u extends SQs {
    constructor() {
      super(O_u.ID, O_u.LABEL, !0);
    }
  };
zYc.ID = "workbench.action.files.setActiveEditorReadonlyInSession", zYc.LABEL = xt(7107, "Set Active Editor Read-only in Session");
var VbI = zYc,
  VYc = class F_u extends SQs {
    constructor() {
      super(F_u.ID, F_u.LABEL, !1);
    }
  };
VYc.ID = "workbench.action.files.setActiveEditorWriteableInSession", VYc.LABEL = xt(7108, "Set Active Editor Writeable in Session");
var KbI = VYc,
  KYc = class B_u extends SQs {
    constructor() {
      super(B_u.ID, B_u.LABEL, "toggle");
    }
  };
KYc.ID = "workbench.action.files.toggleActiveEditorReadonlyInSession", KYc.LABEL = xt(7109, "Toggle Active Editor Read-only in Session");
var YbI = KYc,
  YYc = class U_u extends SQs {
    constructor() {
      super(U_u.ID, U_u.LABEL, "reset");
    }
  };
YYc.ID = "workbench.action.files.resetActiveEditorReadonlyInSession", YYc.LABEL = xt(7110, "Reset Active Editor Read-only in Session");
var XbI = YYc;
ss(), Oa(), E(), Lt(), cd(), OV(), zB(), bd(), kt(), wr(), fU(), M_(), nT(), ds(), Vi(), fs(), NT(), Oa(), Ri(), Pm(), sDe(), Hlt(), fDi(), Yi(), Gs(), hf(), $o(), Nd(), Xf(), Rr(), Ve(), hb(), lf(), A0e(), y_(), zp(), bi(), gu(), dB(), yy(), ur(), _ut(), _d(), g2();
var QbI = (t, e, n) => {
    if (Array.isArray(e)) {
      const i = t.get(Ec),
        r = t.get(oy);
      e = e.map(s => dss(s) && s.workspaceUri.scheme === Mt.untitled ? {
        workspaceUri: js(r.untitledWorkspacesHome, s.workspaceUri.path, v_d)
      } : s), i.openWindow(e, n);
    }
  },
  ZbI = (t, e) => {
    t.get(Ec).openWindow(e);
  };
Ga.registerCommandAndKeybindingRule({
  weight: 200,
  when: Lng,
  primary: dt.CtrlCmd | Xe.Enter,
  mac: {
    primary: dt.WinCtrl | Xe.Enter
  },
  id: sUl,
  handler: async (t, e) => {
    const n = t.get(mr),
      i = t.get(Vr),
      r = t.get(xR),
      s = iut(e, t.get(pp), n, t.get(wa), r);
    if (s.length) {
      const o = s.filter(d => d.scheme === Mt.untitled),
        a = s.filter(d => d.scheme !== Mt.untitled),
        u = (await Promise.all(a.map(async d => {
          const h = r.findClosest(d);
          return h || (await i.stat(d));
        }))).filter(d => !d.isDirectory).map(d => ({
          resource: d.resource,
          options: {
            pinned: !0
          }
        })).concat(...o.map(d => ({
          resource: d,
          options: {
            pinned: !0
          }
        })));
      await n.openEditors(u, _2);
    }
  }
}), Ga.registerCommandAndKeybindingRule({
  weight: 210,
  when: ft.and(BMe, a7.toNegated()),
  primary: Xe.Enter,
  mac: {
    primary: dt.CtrlCmd | Xe.DownArrow
  },
  id: "explorer.openAndPassFocus",
  handler: async (t, e) => {
    const n = t.get(mr),
      r = t.get(xR).getContext(!0);
    r.length && (await n.openEditors(r.map(s => ({
      resource: s.resource,
      options: {
        preserveFocus: !1,
        pinned: !0
      }
    }))));
  }
});
var XYc = "showModifications",
  nNt = [];
Ga.registerCommandAndKeybindingRule({
  id: sEs,
  when: void 0,
  weight: 200,
  primary: Xl(wf, Xe.KeyD),
  mac: {
    primary: Xl(ag, Xe.KeyD)
  },
  handler: async (t, e) => {
    const n = t.get(_n),
      i = t.get(zh),
      r = t.get(mr),
      s = t.get(Vr),
      o = t.get(pp);
    let a = !1;
    if (nNt.length === 0) {
      a = !0;
      const c = n.createInstance(DVe);
      nNt.push(c), nNt.push(i.registerTextModelContentProvider(XYc, c));
    }
    const l = bNn(e, r, o);
    if (l && s.hasProvider(l)) {
      const c = Ta(l),
        u = D(7111, null, c, c);
      try {
        await DVe.open(l, XYc, u, r, {
          pinned: !0
        }), a && nNt.push(r.onDidVisibleEditorsChange(() => {
          r.editors.some(d => !!$m.getCanonicalUri(d, {
            supportSideBySide: Mm.SECONDARY,
            filterByScheme: XYc
          })) || (nNt = Bc(nNt));
        }));
      } catch {
        nNt = Bc(nNt);
      }
    }
  }
});
var QYc, ZYc;
us.registerCommand({
  id: aUl,
  handler: (t, e) => {
    QYc = bNn(e, t.get(mr), t.get(pp)), ZYc || (ZYc = cEs.bindTo(t.get(Dr))), ZYc.set(!0);
  }
}), us.registerCommand({
  id: lUl,
  handler: async (t, e) => {
    const n = t.get(mr),
      i = iut(e, t.get(pp), n, t.get(wa), t.get(xR));
    return i.length === 2 ? n.openEditor({
      original: {
        resource: i[0]
      },
      modified: {
        resource: i[1]
      },
      options: {
        pinned: !0
      }
    }) : !0;
  }
}), us.registerCommand({
  id: cUl,
  handler: (t, e) => {
    const n = t.get(mr),
      i = bNn(e, n, t.get(pp));
    QYc && i && n.openEditor({
      original: {
        resource: QYc
      },
      modified: {
        resource: i
      },
      options: {
        pinned: !0
      }
    });
  }
});
async function JYc(t, e, n, i, r) {
  if (t.length) {
    const s = La ? `\r
` : `
`;
    let o;
    const a = e ? "explorer.copyRelativePathSeparator" : "explorer.copyPathSeparator",
      l = r.getValue(a);
    (l === "/" || l === "\\") && (o = l);
    const c = t.map(u => i.getUriLabel(u, {
      relative: e,
      noPrefix: !0,
      separator: o
    })).join(s);
    await n.writeText(c);
  }
}
var rNb = async (t, e) => {
  const n = iut(e, t.get(pp), t.get(mr), t.get(wa), t.get(xR));
  await JYc(n, !1, t.get(Wf), t.get(Kp), t.get(fi));
};
Ga.registerCommandAndKeybindingRule({
  weight: 200,
  when: ui.focus.toNegated(),
  primary: dt.CtrlCmd | dt.Alt | Xe.KeyC,
  win: {
    primary: dt.Shift | dt.Alt | Xe.KeyC
  },
  id: RZt,
  handler: rNb
}), Ga.registerCommandAndKeybindingRule({
  weight: 200,
  when: ui.focus,
  primary: Xl(wf, dt.CtrlCmd | dt.Alt | Xe.KeyC),
  mac: {
    primary: Xl(ag, dt.CtrlCmd | dt.Alt | Xe.KeyC)
  },
  win: {
    primary: dt.Shift | dt.Alt | Xe.KeyC
  },
  id: RZt,
  handler: rNb
});
var sNb = async (t, e) => {
  const n = iut(e, t.get(pp), t.get(mr), t.get(wa), t.get(xR));
  await JYc(n, !0, t.get(Wf), t.get(Kp), t.get(fi));
};
Ga.registerCommandAndKeybindingRule({
  weight: 200,
  when: ui.focus.toNegated(),
  primary: dt.CtrlCmd | dt.Shift | dt.Alt | Xe.KeyC,
  win: {
    primary: Xl(wf, dt.CtrlCmd | dt.Shift | Xe.KeyC)
  },
  id: vLn,
  handler: sNb
}), Ga.registerCommandAndKeybindingRule({
  weight: 200,
  when: ui.focus,
  primary: Xl(wf, dt.CtrlCmd | dt.Shift | dt.Alt | Xe.KeyC),
  mac: {
    primary: Xl(ag, dt.CtrlCmd | dt.Shift | dt.Alt | Xe.KeyC)
  },
  win: {
    primary: Xl(wf, dt.CtrlCmd | dt.Shift | Xe.KeyC)
  },
  id: vLn,
  handler: sNb
}), Ga.registerCommandAndKeybindingRule({
  weight: 200,
  when: void 0,
  primary: Xl(wf, Xe.KeyP),
  mac: {
    primary: Xl(ag, Xe.KeyP)
  },
  id: "workbench.action.files.copyPathOfActiveFile",
  handler: async t => {
    const n = t.get(mr).activeEditor,
      i = $m.getOriginalUri(n, {
        supportSideBySide: Mm.PRIMARY
      });
    await JYc(i ? [i] : [], !1, t.get(Wf), t.get(Kp), t.get(fi));
  }
}), us.registerCommand({
  id: oUl,
  handler: async (t, e) => {
    const n = t.get(mr),
      i = t.get(pp),
      r = bNn(e, n, i);
    if (r) return n.openEditor({
      resource: r,
      options: {
        override: sit.PICK,
        source: pO.USER
      }
    });
  }
});
async function eXc(t, e) {
  const n = t.get(wa),
    i = t.get(Xu),
    r = t.get(lv);
  let s = c7g(t);
  if (!s) {
    const a = n.activeGroup;
    a.activeEditor && (s = [], a.activeEditor instanceof pC && !e?.saveAs && !(a.activeEditor.primary.hasCapability(4) || a.activeEditor.secondary.hasCapability(4)) && a.activeEditor.secondary.isModified() ? (s.push({
      groupId: a.id,
      editor: a.activeEditor.primary
    }), s.push({
      groupId: a.id,
      editor: a.activeEditor.secondary
    })) : s.push({
      groupId: a.id,
      editor: a.activeEditor
    }));
  }
  if (!s || s.length === 0) return;
  await tXc(t, s, e);
  const o = i.getFocusedCodeEditor();
  if (o instanceof Kve && !o.isSimpleWidget) {
    const a = o.getModel()?.uri;
    a && !s.some(({
      editor: l
    }) => Xc($m.getCanonicalUri(l, {
      supportSideBySide: Mm.PRIMARY
    }), a)) && (r.files.get(a)?.isReadonly() || (await r.save(a, e)));
  }
}
function oNb(t, e, n) {
  const i = [];
  for (const r of e) for (const s of r.getEditors(0)) s.isDirty() && i.push({
    groupId: r.id,
    editor: s
  });
  return tXc(t, i, n);
}
async function tXc(t, e, n) {
  const i = t.get(mr),
    r = t.get($r),
    s = t.get(_n);
  try {
    await i.save(e, n);
  } catch (o) {
    if (!Ra(o)) {
      const a = [Cf({
          id: "workbench.action.files.saveEditors",
          label: D(7112, null),
          run: () => s.invokeFunction(c => tXc(c, e, n))
        })],
        l = e.filter(({
          editor: c
        }) => !c.hasCapability(4));
      l.length > 0 && a.push(Cf({
        id: "workbench.action.files.revertEditors",
        label: l.length > 1 ? D(7113, null) : D(7114, null),
        run: () => i.revert(l)
      })), r.notify({
        id: e.map(({
          editor: c
        }) => sR(c.resource?.toString())).join(),
        severity: ii.Error,
        message: D(7115, null, e.map(({
          editor: c
        }) => c.getName()).join(", "), Gg(o, !1)),
        actions: {
          primary: a
        }
      });
    }
  }
}
Ga.registerCommandAndKeybindingRule({
  when: void 0,
  weight: 200,
  primary: dt.CtrlCmd | Xe.KeyS,
  id: _Ln,
  handler: t => eXc(t, {
    reason: 1,
    force: !0
  })
}), Ga.registerCommandAndKeybindingRule({
  when: void 0,
  weight: 200,
  primary: Xl(wf, Xe.KeyS),
  mac: {
    primary: Xl(ag, Xe.KeyS)
  },
  win: {
    primary: Xl(wf, dt.CtrlCmd | dt.Shift | Xe.KeyS)
  },
  id: hUl,
  handler: t => eXc(t, {
    reason: 1,
    force: !0,
    skipSaveParticipants: !0
  })
}), Ga.registerCommandAndKeybindingRule({
  id: oEs,
  weight: 200,
  when: void 0,
  primary: dt.CtrlCmd | dt.Shift | Xe.KeyS,
  handler: t => eXc(t, {
    reason: 1,
    saveAs: !0
  })
}), Ga.registerCommandAndKeybindingRule({
  when: void 0,
  weight: 200,
  primary: void 0,
  mac: {
    primary: dt.CtrlCmd | dt.Alt | Xe.KeyS
  },
  win: {
    primary: Xl(wf, Xe.KeyS)
  },
  id: aEs,
  handler: t => oNb(t, t.get(wa).getGroups(1), {
    reason: 1
  })
}), us.registerCommand({
  id: v6i,
  handler: (t, e, n) => {
    const i = t.get(wa),
      r = l7([n], t.get(mr), i, t.get(pp));
    let s;
    return r.groupedEditors.length ? s = r.groupedEditors.map(({
      group: o
    }) => o) : s = i.getGroups(1), oNb(t, s, {
      reason: 1
    });
  }
}), us.registerCommand({
  id: pUl,
  handler: async t => (await t.get(mr).saveAll({
    includeUntitled: !1,
    reason: 1
  })).success
}), us.registerCommand({
  id: g6i,
  handler: async t => {
    const e = t.get(wa),
      n = t.get(mr);
    let i = c7g(t);
    if (!i) {
      const r = e.activeGroup;
      r.activeEditor && (i = [{
        groupId: r.id,
        editor: r.activeEditor
      }]);
    }
    if (!(!i || i.length === 0)) try {
      await n.revert(i.filter(({
        editor: r
      }) => !r.hasCapability(4)), {
        force: !0
      });
    } catch (r) {
      t.get($r).error(D(7116, null, i.map(({
        editor: o
      }) => o.getName()).join(", "), Gg(r, !1)));
    }
  }
}), us.registerCommand({
  id: fUl,
  handler: (t, e) => {
    const n = t.get(kr),
      i = t.get(rh),
      r = n.getWorkspace(),
      s = iut(e, t.get(pp), t.get(mr), t.get(wa), t.get(xR)).filter(a => r.folders.some(l => i.extUri.isEqual(l.uri, a)));
    return s.length === 0 ? t.get(sr).executeCommand(Ekb.ID) : t.get(pTe).removeFolders(s);
  }
}), Ga.registerCommandAndKeybindingRule({
  weight: 200,
  when: null,
  primary: ih ? La ? Xl(wf, Xe.KeyN) : dt.CtrlCmd | dt.Alt | Xe.KeyN : dt.CtrlCmd | Xe.KeyN,
  secondary: ih ? [dt.CtrlCmd | Xe.KeyN] : void 0,
  id: MZt,
  metadata: {
    description: gUl,
    args: [{
      isOptional: !0,
      name: "New Untitled Text File arguments",
      description: "The editor view type or language ID if known",
      schema: {
        type: "object",
        properties: {
          viewType: {
            type: "string"
          },
          languageId: {
            type: "string"
          }
        }
      }
    }]
  },
  handler: async (t, e) => {
    await t.get(mr).openEditor({
      resource: void 0,
      options: {
        override: e?.viewType,
        pinned: !0
      },
      languageId: e?.languageId
    });
  }
}), us.registerCommand({
  id: GVg,
  handler: async (t, e) => {
    const n = t.get(mr),
      i = t.get(Zy),
      r = t.get(Vr),
      s = D(7117, null),
      o = js(await i.defaultFilePath(), e?.fileName ?? "Untitled.txt"),
      a = await i.showSaveDialog({
        saveLabel: s,
        title: s,
        defaultUri: o
      });
    a && (await r.createFile(a, void 0, {
      overwrite: !0
    }), await n.openEditor({
      resource: a,
      options: {
        override: e?.viewType,
        pinned: !0
      },
      languageId: e?.languageId
    }));
  }
}), _ut(), ds(), Vi(), NT(), fU(), tDi(), $J(), ZI(), g2(), Yi(), ug(), A_(), sDe(), vs(), Wm(), Bg();
var aNb = "filesExplorer.openFileInBrowser",
  lNb = /^\.(?:html?|xhtml|svg|pdf|txt|md|markdown|json|xml|ya?ml|csv|log|css|[cm]?js|tsx?|jsx|png|jpe?g|gif|webp|bmp|ico|avif)$/i;
Ht(xbI), Ht(AbI), Ht(RbI), Ht(LbI), Ht(NbI), Ht(eNb), Ht(PbI), Ht(VbI), Ht(KbI), Ht(YbI), Ht(XbI), us.registerCommand("_files.windowOpen", QbI), us.registerCommand("_files.newWindow", ZbI);
var hmt = 10,
  cNb = "renameFile";
Ga.registerCommandAndKeybindingRule({
  id: cNb,
  weight: 200 + hmt,
  when: ft.and(BMe, pme.toNegated(), MVe),
  primary: Xe.F2,
  mac: {
    primary: Xe.Enter
  },
  handler: FbI
});
var uNb = "moveFileToTrash";
Ga.registerCommandAndKeybindingRule({
  id: uNb,
  weight: 200 + hmt,
  when: ft.and(BMe, lDi),
  primary: Xe.Delete,
  mac: {
    primary: dt.CtrlCmd | Xe.Backspace,
    secondary: [Xe.Delete]
  },
  handler: UbI
});
var kQs = "deleteFile";
Ga.registerCommandAndKeybindingRule({
  id: kQs,
  weight: 200 + hmt,
  when: BMe,
  primary: dt.Shift | Xe.Delete,
  mac: {
    primary: dt.CtrlCmd | dt.Alt | Xe.Backspace
  },
  handler: iNb
}), Ga.registerCommandAndKeybindingRule({
  id: kQs,
  weight: 200 + hmt,
  when: ft.and(BMe, lDi.toNegated()),
  primary: Xe.Delete,
  mac: {
    primary: dt.CtrlCmd | Xe.Backspace
  },
  handler: iNb
});
var dNb = "filesExplorer.cut";
Ga.registerCommandAndKeybindingRule({
  id: dNb,
  weight: 200 + hmt,
  when: ft.and(BMe, pme.toNegated(), MVe),
  primary: dt.CtrlCmd | Xe.KeyX,
  handler: $bI
});
var hNb = "filesExplorer.copy";
Ga.registerCommandAndKeybindingRule({
  id: hNb,
  weight: 200 + hmt,
  when: ft.and(BMe, pme.toNegated()),
  primary: dt.CtrlCmd | Xe.KeyC,
  handler: jbI
});
var nXc = "filesExplorer.paste";
us.registerCommand(nXc, GbI), Ga.registerKeybindingRule({
  id: `^${nXc}`,
  weight: 200 + hmt,
  when: ft.and(BMe, MVe),
  primary: dt.CtrlCmd | Xe.KeyV
}), Ga.registerCommandAndKeybindingRule({
  id: "filesExplorer.cancelCut",
  weight: 200 + hmt,
  when: ft.and(BMe, Mng),
  primary: Xe.Escape,
  handler: async t => {
    await t.get(xR).setToCopy([], !0);
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "filesExplorer.openFilePreserveFocus",
  weight: 200 + hmt,
  when: ft.and(BMe, a7.toNegated()),
  primary: Xe.Space,
  handler: zbI
});
var iXc = {
    id: RZt,
    title: D(6971, null)
  },
  rXc = {
    id: vLn,
    title: D(6972, null)
  },
  pNb = {
    id: rEs,
    title: D(6973, null)
  };
wQs(RZt, iXc.title, Ih.IsFileSystemResource, "1_cutcopypaste", !0), wQs(vLn, rXc.title, Ih.IsFileSystemResource, "1_cutcopypaste", !0), wQs(pNb.id, pNb.title, Ih.IsFileSystemResource, "2_files", !1, 1);
function wQs(t, e, n, i, r, s) {
  const o = r !== !0 ? QYt.negate() : void 0;
  Gi.appendMenuItem(Nt.EditorTitleContext, {
    command: {
      id: t,
      title: e,
      precondition: o
    },
    when: n,
    group: i,
    order: s
  });
}
mNb("workbench.files.action.acceptLocalChanges", D(6974, null), yt.check, -10, cbI), mNb("workbench.files.action.revertLocalChanges", D(6975, null), yt.discard, -9, ubI);
function mNb(t, e, n, i, r) {
  us.registerCommand(t, r), Gi.appendMenuItem(Nt.EditorTitle, {
    command: {
      id: t,
      title: e,
      icon: n
    },
    when: ft.equals(F3b, !0),
    group: "navigation",
    order: i
  });
}
function hIe({
  id: t,
  title: e,
  category: n,
  metadata: i
}, r) {
  Gi.appendMenuItem(Nt.CommandPalette, {
    command: {
      id: t,
      title: e,
      category: n,
      metadata: i
    },
    when: r
  });
}
hIe({
  id: RZt,
  title: xt(7003, "Copy Path of Active File"),
  category: Zi.File
}), hIe({
  id: vLn,
  title: xt(7004, "Copy Relative Path of Active File"),
  category: Zi.File
}), hIe({
  id: _Ln,
  title: dUl,
  category: Zi.File
}), hIe({
  id: hUl,
  title: $Vg,
  category: Zi.File
}), hIe({
  id: v6i,
  title: xt(7005, "Save All in Group"),
  category: Zi.File
}), hIe({
  id: pUl,
  title: xt(7006, "Save All Files"),
  category: Zi.File
}), hIe({
  id: g6i,
  title: xt(7007, "Revert File"),
  category: Zi.File
}), hIe({
  id: sEs,
  title: xt(7008, "Compare Active File with Saved"),
  category: Zi.File,
  metadata: {
    description: xt(7009, "Opens a new diff editor to compare the active file with the version on disk.")
  }
}), hIe({
  id: oEs,
  title: uUl,
  category: Zi.File
}), hIe({
  id: OYc,
  title: q3b,
  category: Zi.File
}, qPn.notEqualsTo("0")), hIe({
  id: FYc,
  title: z3b,
  category: Zi.File,
  metadata: {
    description: xt(7010, "Create a new folder or directory")
  }
}, qPn.notEqualsTo("0")), hIe({
  id: MZt,
  title: gUl,
  category: Zi.File
});
var sXc = ft.or(Ih.IsFileSystemResource, Ih.Scheme.isEqualTo(Mt.untitled)),
  fNb = {
    id: sUl,
    title: D(6976, null)
  };
Gi.appendMenuItem(Nt.OpenEditorsContext, {
  group: "navigation",
  order: 10,
  command: fNb,
  when: sXc
}), Gi.appendMenuItem(Nt.OpenEditorsContext, {
  group: "1_open",
  order: 10,
  command: {
    id: vDi,
    title: D(6977, null)
  },
  when: ft.and(LIt, PZt.toNegated())
}), Gi.appendMenuItem(Nt.OpenEditorsContext, {
  group: "1_cutcopypaste",
  order: 10,
  command: iXc,
  when: Ih.IsFileSystemResource
}), Gi.appendMenuItem(Nt.OpenEditorsContext, {
  group: "1_cutcopypaste",
  order: 20,
  command: rXc,
  when: Ih.IsFileSystemResource
}), Gi.appendMenuItem(Nt.OpenEditorsContext, {
  group: "2_save",
  order: 10,
  command: {
    id: _Ln,
    title: dUl,
    precondition: lEs
  },
  when: ft.or(Ih.Scheme.isEqualTo(Mt.untitled), ft.and(PZt.toNegated(), mUl.toNegated(), cAi.toNegated()))
}), Gi.appendMenuItem(Nt.OpenEditorsContext, {
  group: "2_save",
  order: 20,
  command: {
    id: g6i,
    title: D(6978, null),
    precondition: lEs
  },
  when: ft.and(PZt.toNegated(), mUl.toNegated(), Ih.Scheme.notEqualsTo(Mt.untitled), cAi.toNegated())
}), Gi.appendMenuItem(Nt.OpenEditorsContext, {
  group: "2_save",
  order: 30,
  command: {
    id: v6i,
    title: D(6979, null),
    precondition: Igs
  },
  when: PZt
}), Gi.appendMenuItem(Nt.OpenEditorsContext, {
  group: "3_compare",
  order: 10,
  command: {
    id: sEs,
    title: D(6980, null),
    precondition: lEs
  },
  when: ft.and(Ih.IsFileSystemResource, cAi.toNegated(), O6e.toNegated())
});
var gNb = {
  id: cUl,
  title: D(6981, null)
};
Gi.appendMenuItem(Nt.OpenEditorsContext, {
  group: "3_compare",
  order: 20,
  command: gNb,
  when: ft.and(Ih.HasResource, cEs, sXc, O6e.toNegated())
});
var vNb = {
  id: aUl,
  title: D(6982, null)
};
Gi.appendMenuItem(Nt.OpenEditorsContext, {
  group: "3_compare",
  order: 30,
  command: vNb,
  when: ft.and(Ih.HasResource, sXc, O6e.toNegated())
});
var oXc = {
  id: lUl,
  title: D(6983, null)
};
Gi.appendMenuItem(Nt.OpenEditorsContext, {
  group: "3_compare",
  order: 30,
  command: oXc,
  when: ft.and(Ih.HasResource, O6e, HVg)
}), Gi.appendMenuItem(Nt.EditorTitleContext, {
  group: "1_compare",
  order: 30,
  command: oXc,
  when: ft.and(Ih.HasResource, gCl, vCl)
});
var JbI = {
  id: YGt,
  title: "Add File to Cursor Chat"
};
Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "3_composer",
  order: 20,
  command: JbI,
  when: ft.and(Ih.HasResource, Ih.IsFileSystemResource, a7.toNegated())
});
var eyI = {
  id: Wki,
  title: "Add File to New Cursor Chat"
};
Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "3_composer",
  order: 25,
  command: eyI,
  when: ft.and(Ih.HasResource, Ih.IsFileSystemResource, a7.toNegated())
});
var tyI = {
  id: YGt,
  title: "Add Directory to Cursor Chat"
};
Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "3_composer",
  order: 21,
  command: tyI,
  when: ft.and(Ih.HasResource, Ih.IsFileSystemResource, a7)
});
var nyI = {
  id: Wki,
  title: "Add Directory to New Cursor Chat"
};
Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "3_composer",
  order: 26,
  command: nyI,
  when: ft.and(Ih.HasResource, Ih.IsFileSystemResource, a7)
});
var iyI = {
    id: aNb,
    title: D(6984, null)
  },
  ryI = async t => {
    const e = t.get(xR),
      n = t.get(sr),
      i = e.getContext(!1).find(o => !o.isDirectory);
    if (!i) return;
    const r = i.resource.path.lastIndexOf("."),
      s = r === -1 ? "" : i.resource.path.slice(r);
    lNb.test(s) && (await n.executeCommand("workbench.action.openBrowserEditor", {
      url: i.resource.toString(),
      trackingId: "context_menu_new_tab"
    }));
  };
us.registerCommand(aNb, ryI), Gi.appendMenuItem(Nt.OpenEditorsContext, {
  group: "4_close",
  order: 10,
  command: {
    id: lye,
    title: D(6985, null)
  },
  when: PZt.toNegated()
}), Gi.appendMenuItem(Nt.OpenEditorsContext, {
  group: "4_close",
  order: 20,
  command: {
    id: gDi,
    title: D(6986, null)
  },
  when: PZt.toNegated()
}), Gi.appendMenuItem(Nt.OpenEditorsContext, {
  group: "4_close",
  order: 30,
  command: {
    id: sDn,
    title: D(6987, null)
  }
}), Gi.appendMenuItem(Nt.OpenEditorsContext, {
  group: "4_close",
  order: 40,
  command: {
    id: Sxt,
    title: D(6988, null)
  }
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "navigation",
  order: 4,
  command: {
    id: OYc,
    title: q3b,
    precondition: MVe
  },
  when: a7
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "navigation",
  order: 6,
  command: {
    id: FYc,
    title: z3b,
    precondition: MVe
  },
  when: a7
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "navigation",
  order: 10,
  command: fNb,
  when: ft.and(a7.toNegated(), Ih.HasResource)
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "navigation",
  order: 15,
  command: iyI,
  when: ft.and(a7.toNegated(), Ih.HasResource, Ih.Scheme.isEqualTo(Mt.file), ft.regex(Ih.Extension.key, lNb))
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "navigation",
  order: 20,
  command: {
    id: oUl,
    title: D(6989, null)
  },
  when: ft.and(a7.toNegated(), Png)
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "3_compare",
  order: 20,
  command: gNb,
  when: ft.and(a7.toNegated(), Ih.HasResource, cEs, O6e.toNegated())
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "3_compare",
  order: 30,
  command: vNb,
  when: ft.and(a7.toNegated(), Ih.HasResource, O6e.toNegated())
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "3_compare",
  order: 30,
  command: oXc,
  when: ft.and(a7.toNegated(), Ih.HasResource, O6e)
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "5_cutcopypaste",
  order: 8,
  command: {
    id: dNb,
    title: D(6990, null)
  },
  when: ft.and(pme.toNegated(), MVe)
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "5_cutcopypaste",
  order: 10,
  command: {
    id: hNb,
    title: _bI
  },
  when: pme.toNegated()
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "5_cutcopypaste",
  order: 20,
  command: {
    id: nXc,
    title: bbI,
    precondition: ft.and(MVe, ybI)
  },
  when: a7
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "5b_importexport",
  order: 10,
  command: {
    id: V3b,
    title: SbI
  },
  when: ft.or(ft.and(vve.toNegated(), Ih.Scheme.notEqualsTo(Mt.file)), ft.and(vve, a7.toNegated(), pme.toNegated()), ft.and(vve, dCl))
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "5b_importexport",
  order: 20,
  command: {
    id: K3b,
    title: kbI
  },
  when: ft.and(vve, a7, MVe)
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "6_copypath",
  order: 10,
  command: iXc,
  when: Ih.IsFileSystemResource
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "6_copypath",
  order: 20,
  command: rXc,
  when: Ih.IsFileSystemResource
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "2_workspace",
  order: 10,
  command: {
    id: eDi,
    title: wxl
  },
  when: ft.and(pme, ft.or(gTe, Y4.isEqualTo("workspace")))
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "2_workspace",
  order: 30,
  command: {
    id: fUl,
    title: WVg
  },
  when: ft.and(pme, a7, ft.and(qPn.notEqualsTo("0"), ft.or(gTe, Y4.isEqualTo("workspace"))))
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "7_modification",
  order: 10,
  command: {
    id: cNb,
    title: gbI,
    precondition: MVe
  },
  when: pme.toNegated()
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "7_modification",
  order: 20,
  command: {
    id: uNb,
    title: vbI
  },
  alt: {
    id: kQs,
    title: D(6991, null)
  },
  when: ft.and(pme.toNegated(), lDi)
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "7_modification",
  order: 20,
  command: {
    id: kQs,
    title: D(6992, null)
  },
  when: ft.and(pme.toNegated(), lDi.toNegated())
});
for (const t of [Nt.EmptyEditorGroupContext, Nt.EditorTabsBarContext]) Gi.appendMenuItem(t, {
  command: {
    id: MZt,
    title: D(6993, null)
  },
  group: "1_file",
  order: 10
}), Gi.appendMenuItem(t, {
  command: {
    id: "workbench.action.quickOpen",
    title: D(6994, null)
  },
  group: "1_file",
  order: 20
});
Gi.appendMenuItem(Nt.MenubarFileMenu, {
  group: "1_new",
  command: {
    id: MZt,
    title: D(6995, null)
  },
  order: 1
}), Gi.appendMenuItem(Nt.MenubarFileMenu, {
  group: "4_save",
  command: {
    id: _Ln,
    title: D(6996, null),
    precondition: ft.or(X4, ft.and(MXt, gVe))
  },
  order: 1
}), Gi.appendMenuItem(Nt.MenubarFileMenu, {
  group: "4_save",
  command: {
    id: oEs,
    title: D(6997, null),
    precondition: ft.or(X4, ft.and(MXt, gVe))
  },
  order: 2
}), Gi.appendMenuItem(Nt.MenubarFileMenu, {
  group: "4_save",
  command: {
    id: aEs,
    title: D(6998, null),
    precondition: Igs
  },
  order: 3
}), Gi.appendMenuItem(Nt.MenubarFileMenu, {
  group: "5_autosave",
  command: {
    id: eNb.ID,
    title: D(6999, null),
    toggled: ft.notEquals("config.files.autoSave", "off")
  },
  order: 1
}), Gi.appendMenuItem(Nt.MenubarFileMenu, {
  group: "6_close",
  command: {
    id: g6i,
    title: D(7e3, null),
    precondition: ft.or(ft.and(mCl), ft.and(Ih.Scheme.notEqualsTo(Mt.untitled), MXt, gVe))
  },
  order: 1
}), Gi.appendMenuItem(Nt.MenubarFileMenu, {
  group: "6_close",
  command: {
    id: lye,
    title: D(7001, null),
    precondition: ft.or(X4, ft.and(MXt, gVe))
  },
  order: 2
}), Gi.appendMenuItem(Nt.MenubarGoMenu, {
  group: "3_global_nav",
  command: {
    id: "workbench.action.quickOpen",
    title: D(7002, null)
  },
  order: 1
}), E(), fo(), Ve(), v8(), hu(), A0(), Wj(), Lt(), ur(), Jf(), _d(), Un(), kt(), Xi(), sb(), To(), rB(), E(), fs(), ur(), Hle(), rB(), kt(), Xi(), fo(), y_(), Yi();
var eXi = class {
    constructor() {
      this.uris = [];
    }
    async perform() {
      return this;
    }
    toString() {
      return "(noop)";
    }
  },
  _Nb = class {
    constructor(t, e, n) {
      this.newUri = t, this.oldUri = e, this.options = n, this.type = "rename";
    }
  },
  CQs = class {
    constructor(t, e, n, i) {
      this._edits = t, this._undoRedoInfo = e, this._workingCopyFileService = n, this._fileService = i;
    }
    get uris() {
      return this._edits.flatMap(t => [t.newUri, t.oldUri]);
    }
    async perform(t) {
      const e = [],
        n = [];
      for (const i of this._edits) i.options.overwrite === void 0 && i.options.ignoreIfExists && (await this._fileService.exists(i.newUri)) || (e.push({
        file: {
          source: i.oldUri,
          target: i.newUri
        },
        overwrite: i.options.overwrite
      }), n.push(new _Nb(i.oldUri, i.newUri, i.options)));
      return e.length === 0 ? new eXi() : (await this._workingCopyFileService.move(e, t, this._undoRedoInfo), new CQs(n, {
        isUndoing: !0
      }, this._workingCopyFileService, this._fileService));
    }
    toString() {
      return `(rename ${this._edits.map(t => `${t.oldUri} to ${t.newUri}`).join(", ")})`;
    }
  };
CQs = Ae([F(2, NX), F(3, Vr)], CQs);
var syI = class {
    constructor(t, e, n) {
      this.newUri = t, this.oldUri = e, this.options = n, this.type = "copy";
    }
  },
  aXc = class {
    constructor(t, e, n, i, r) {
      this._edits = t, this._undoRedoInfo = e, this._workingCopyFileService = n, this._fileService = i, this._instaService = r;
    }
    get uris() {
      return this._edits.flatMap(t => [t.newUri, t.oldUri]);
    }
    async perform(t) {
      const e = [];
      for (const r of this._edits) r.options.overwrite === void 0 && r.options.ignoreIfExists && (await this._fileService.exists(r.newUri)) || e.push({
        file: {
          source: r.oldUri,
          target: r.newUri
        },
        overwrite: r.options.overwrite
      });
      if (e.length === 0) return new eXi();
      const n = await this._workingCopyFileService.copy(e, t, this._undoRedoInfo),
        i = [];
      for (let r = 0; r < n.length; r++) {
        const s = n[r],
          o = this._edits[r];
        i.push(new lXc(s.resource, {
          recursive: !0,
          folder: this._edits[r].options.folder || s.isDirectory,
          ...o.options
        }, !1));
      }
      return this._instaService.createInstance(tXi, i, {
        isUndoing: !0
      });
    }
    toString() {
      return `(copy ${this._edits.map(t => `${t.oldUri} to ${t.newUri}`).join(", ")})`;
    }
  };
aXc = Ae([F(2, NX), F(3, Vr), F(4, _n)], aXc);
var bNb = class {
    constructor(t, e, n) {
      this.newUri = t, this.options = e, this.contents = n, this.type = "create";
    }
  },
  TQs = class {
    constructor(t, e, n, i, r, s) {
      this._edits = t, this._undoRedoInfo = e, this._fileService = n, this._workingCopyFileService = i, this._instaService = r, this._textFileService = s;
    }
    get uris() {
      return this._edits.map(t => t.newUri);
    }
    async perform(t) {
      const e = [],
        n = [],
        i = [];
      for (const r of this._edits) if (r.newUri.scheme !== Mt.untitled && !(r.options.overwrite === void 0 && r.options.ignoreIfExists && (await this._fileService.exists(r.newUri)))) {
        if (r.options.folder) e.push({
          resource: r.newUri
        });else {
          const s = typeof r.contents < "u" ? r.contents : await this._textFileService.getEncodedReadable(r.newUri);
          n.push({
            resource: r.newUri,
            contents: s,
            overwrite: r.options.overwrite
          });
        }
        i.push(new lXc(r.newUri, r.options, !r.options.folder && !r.contents));
      }
      return e.length === 0 && n.length === 0 ? new eXi() : (await this._workingCopyFileService.createFolder(e, t, this._undoRedoInfo), await this._workingCopyFileService.create(n, t, this._undoRedoInfo), this._instaService.createInstance(tXi, i, {
        isUndoing: !0
      }));
    }
    toString() {
      return `(create ${this._edits.map(t => t.options.folder ? `folder ${t.newUri}` : `file ${t.newUri} with ${t.contents?.byteLength || 0} bytes`).join(", ")})`;
    }
  };
TQs = Ae([F(2, Vr), F(3, NX), F(4, _n), F(5, lv)], TQs);
var lXc = class {
    constructor(t, e, n) {
      this.oldUri = t, this.options = e, this.undoesCreate = n, this.type = "delete";
    }
  },
  tXi = class {
    constructor(t, e, n, i, r, s, o) {
      this._edits = t, this._undoRedoInfo = e, this._workingCopyFileService = n, this._fileService = i, this._configurationService = r, this._instaService = s, this._logService = o;
    }
    get uris() {
      return this._edits.map(t => t.oldUri);
    }
    async perform(t) {
      const e = [],
        n = [];
      for (const i of this._edits) {
        let r;
        try {
          r = await this._fileService.resolve(i.oldUri, {
            resolveMetadata: !0
          });
        } catch {
          if (!i.options.ignoreIfNotExists) throw new Error(`${i.oldUri} does not exist and can not be deleted`);
          continue;
        }
        e.push({
          resource: i.oldUri,
          recursive: i.options.recursive,
          useTrash: !i.options.skipTrashBin && this._fileService.hasCapability(i.oldUri, 4096) && this._configurationService.getValue("files.enableTrash")
        });
        let s,
          o = !1;
        if (!i.undoesCreate && !i.options.folder && (o = typeof i.options.maxSize == "number" && r.size > i.options.maxSize, !o)) try {
          s = await this._fileService.readFile(i.oldUri);
        } catch (a) {
          this._logService.error(a);
        }
        o || n.push(new bNb(i.oldUri, i.options, s?.value));
      }
      return e.length === 0 ? new eXi() : (await this._workingCopyFileService.delete(e, t, this._undoRedoInfo), n.length === 0 ? new eXi() : this._instaService.createInstance(TQs, n, {
        isUndoing: !0
      }));
    }
    toString() {
      return `(delete ${this._edits.map(t => t.oldUri).join(", ")})`;
    }
  };
tXi = Ae([F(2, NX), F(3, Vr), F(4, fi), F(5, _n), F(6, Ni)], tXi);
var oyI = class {
    constructor(t, e, n, i) {
      this.label = t, this.code = e, this.operations = n, this.confirmBeforeUndo = i, this.type = 1, this.resources = n.flatMap(r => r.uris);
    }
    async undo() {
      await this._reverse();
    }
    async redo() {
      await this._reverse();
    }
    async _reverse() {
      for (let t = 0; t < this.operations.length; t++) {
        const n = await this.operations[t].perform(Qs.None);
        this.operations[t] = n;
      }
    }
    toString() {
      return this.operations.map(t => String(t)).join(", ");
    }
  },
  cXc = class {
    constructor(t, e, n, i, r, s, o, a, l, c) {
      this._label = t, this._code = e, this._undoRedoGroup = n, this._undoRedoSource = i, this._confirmBeforeUndo = r, this._progress = s, this._token = o, this._edits = a, this._instaService = l, this._undoRedoService = c;
    }
    async apply() {
      const t = [],
        e = {
          undoRedoGroupId: this._undoRedoGroup.id
        },
        n = [];
      for (const s of this._edits) s.newResource && s.oldResource && !s.options?.copy ? n.push(new _Nb(s.newResource, s.oldResource, s.options ?? {})) : s.newResource && s.oldResource && s.options?.copy ? n.push(new syI(s.newResource, s.oldResource, s.options ?? {})) : !s.newResource && s.oldResource ? n.push(new lXc(s.oldResource, s.options ?? {}, !1)) : s.newResource && !s.oldResource && n.push(new bNb(s.newResource, s.options ?? {}, await s.options.contents));
      if (n.length === 0) return [];
      const i = [];
      i[0] = [n[0]];
      for (let s = 1; s < n.length; s++) {
        const o = n[s],
          a = i.at(-1);
        a?.[0].type === o.type ? a.push(o) : i.push([o]);
      }
      for (const s of i) {
        if (this._token.isCancellationRequested) break;
        let o;
        switch (s[0].type) {
          case "rename":
            o = this._instaService.createInstance(CQs, s, e);
            break;
          case "copy":
            o = this._instaService.createInstance(aXc, s, e);
            break;
          case "delete":
            o = this._instaService.createInstance(tXi, s, e);
            break;
          case "create":
            o = this._instaService.createInstance(TQs, s, e);
            break;
        }
        if (o) {
          const a = await o.perform(this._token);
          t.push(a);
        }
        this._progress.report(void 0);
      }
      const r = new oyI(this._label, this._code, t, this._confirmBeforeUndo);
      return this._undoRedoService.pushElement(r, this._undoRedoGroup, this._undoRedoSource), r.resources;
    }
  };