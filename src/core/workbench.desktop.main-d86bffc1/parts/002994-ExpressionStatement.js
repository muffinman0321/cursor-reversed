rs.registerCommandAndKeybindingRule({
  weight: 200,
  when: mn.focus.toNegated(),
  primary: Me.CtrlCmd | Me.Shift | Me.Alt | ve.KeyC,
  win: {
    primary: Js(Pd, Me.CtrlCmd | Me.Shift | ve.KeyC)
  },
  id: CVn,
  handler: OLm
}), rs.registerCommandAndKeybindingRule({
  weight: 200,
  when: mn.focus,
  primary: Js(Pd, Me.CtrlCmd | Me.Shift | Me.Alt | ve.KeyC),
  mac: {
    primary: Js(Th, Me.CtrlCmd | Me.Shift | Me.Alt | ve.KeyC)
  },
  win: {
    primary: Js(Pd, Me.CtrlCmd | Me.Shift | ve.KeyC)
  },
  id: CVn,
  handler: OLm
}), rs.registerCommandAndKeybindingRule({
  weight: 200,
  when: void 0,
  primary: Js(Pd, ve.KeyP),
  mac: {
    primary: Js(Th, ve.KeyP)
  },
  id: "workbench.action.files.copyPathOfActiveFile",
  handler: async e => {
    const n = e.get(hn).activeEditor,
      i = Cd.getOriginalUri(n, {
        supportSideBySide: Qd.PRIMARY
      });
    await SEa(i ? [i] : [], !1, e.get(Fu), e.get(pc), e.get(qt));
  }
}), xi.registerCommand({
  id: enm,
  handler: async (e, t) => {
    const n = e.get(hn),
      i = e.get(fu),
      r = fen(t, n, i);
    if (r) return n.openEditor({
      resource: r,
      options: {
        override: x6e.PICK,
        source: SR.USER
      }
    });
  }
});
async function kEa(e, t) {
  const n = e.get(ys),
    i = e.get(ic),
    r = e.get(tm);
  let s = uKp(e);
  if (!s) {
    const a = n.activeGroup;
    a.activeEditor && (s = [], a.activeEditor instanceof wk && !t?.saveAs && !(a.activeEditor.primary.hasCapability(4) || a.activeEditor.secondary.hasCapability(4)) && a.activeEditor.secondary.isModified() ? (s.push({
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
  await wEa(e, s, t);
  const o = i.getFocusedCodeEditor();
  if (o instanceof M6 && !o.isSimpleWidget) {
    const a = o.getModel()?.uri;
    a && !s.some(({
      editor: c
    }) => xc(Cd.getCanonicalUri(c, {
      supportSideBySide: Qd.PRIMARY
    }), a)) && (r.files.get(a)?.isReadonly() || (await r.save(a, t)));
  }
}
function FLm(e, t, n) {
  const i = [];
  for (const r of t) for (const s of r.getEditors(0)) s.isDirty() && i.push({
    groupId: r.id,
    editor: s
  });
  return wEa(e, i, n);
}
async function wEa(e, t, n) {
  const i = e.get(hn),
    r = e.get(pi),
    s = e.get(wt);
  try {
    await i.save(t, n);
  } catch (o) {
    if (!Ia(o)) {
      const a = [uh({
          id: "workbench.action.files.saveEditors",
          label: k(7112, null),
          run: () => s.invokeFunction(l => wEa(l, t, n))
        })],
        c = t.filter(({
          editor: l
        }) => !l.hasCapability(4));
      c.length > 0 && a.push(uh({
        id: "workbench.action.files.revertEditors",
        label: c.length > 1 ? k(7113, null) : k(7114, null),
        run: () => i.revert(c)
      })), r.notify({
        id: t.map(({
          editor: l
        }) => vC(l.resource?.toString())).join(),
        severity: _i.Error,
        message: k(7115, null, t.map(({
          editor: l
        }) => l.getName()).join(", "), Rg(o, !1)),
        actions: {
          primary: a
        }
      });
    }
  }
}
rs.registerCommandAndKeybindingRule({
  when: void 0,
  weight: 200,
  primary: Me.CtrlCmd | ve.KeyS,
  id: zkr,
  handler: e => kEa(e, {
    reason: 1,
    force: !0
  })
}), rs.registerCommandAndKeybindingRule({
  when: void 0,
  weight: 200,
  primary: Js(Pd, ve.KeyS),
  mac: {
    primary: Js(Th, ve.KeyS)
  },
  win: {
    primary: Js(Pd, Me.CtrlCmd | Me.Shift | ve.KeyS)
  },
  id: onm,
  handler: e => kEa(e, {
    reason: 1,
    force: !0,
    skipSaveParticipants: !0
  })
}), rs.registerCommandAndKeybindingRule({
  id: $aa,
  weight: 200,
  when: void 0,
  primary: Me.CtrlCmd | Me.Shift | ve.KeyS,
  handler: e => kEa(e, {
    reason: 1,
    saveAs: !0
  })
}), rs.registerCommandAndKeybindingRule({
  when: void 0,
  weight: 200,
  primary: void 0,
  mac: {
    primary: Me.CtrlCmd | Me.Alt | ve.KeyS
  },
  win: {
    primary: Js(Pd, ve.KeyS)
  },
  id: Haa,
  handler: e => FLm(e, e.get(ys).getGroups(1), {
    reason: 1
  })
}), xi.registerCommand({
  id: Kkr,
  handler: (e, t, n) => {
    const i = e.get(ys),
      r = K2([n], e.get(hn), i, e.get(fu));
    let s;
    return r.groupedEditors.length ? s = r.groupedEditors.map(({
      group: o
    }) => o) : s = i.getGroups(1), FLm(e, s, {
      reason: 1
    });
  }
}), xi.registerCommand({
  id: anm,
  handler: async e => (await e.get(hn).saveAll({
    includeUntitled: !1,
    reason: 1
  })).success
}), xi.registerCommand({
  id: qkr,
  handler: async e => {
    const t = e.get(ys),
      n = e.get(hn);
    let i = uKp(e);
    if (!i) {
      const r = t.activeGroup;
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
      e.get(pi).error(k(7116, null, i.map(({
        editor: o
      }) => o.getName()).join(", "), Rg(r, !1)));
    }
  }
}), xi.registerCommand({
  id: lnm,
  handler: (e, t) => {
    const n = e.get(ei),
      i = e.get(xa),
      r = n.getWorkspace(),
      s = LWe(t, e.get(fu), e.get(hn), e.get(ys), e.get(tk)).filter(a => r.folders.some(c => i.extUri.isEqual(c.uri, a)));
    return s.length === 0 ? e.get(Wn).executeCommand(OVp.ID) : e.get(bae).removeFolders(s);
  }
}), rs.registerCommandAndKeybindingRule({
  weight: 200,
  when: null,
  primary: Fl ? Ho ? Js(Pd, ve.KeyN) : Me.CtrlCmd | Me.Alt | ve.KeyN : Me.CtrlCmd | ve.KeyN,
  secondary: Fl ? [Me.CtrlCmd | ve.KeyN] : void 0,
  id: wAt,
  metadata: {
    description: unm,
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
  handler: async (e, t) => {
    await e.get(hn).openEditor({
      resource: void 0,
      options: {
        override: t?.viewType,
        pinned: !0
      },
      languageId: t?.languageId
    });
  }
}), xi.registerCommand({
  id: yZy,
  handler: async (e, t) => {
    const n = e.get(hn),
      i = e.get(Uf),
      r = e.get(Mi),
      s = k(7117, null),
      o = Zr(await i.defaultFilePath(), t?.fileName ?? "Untitled.txt"),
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
        override: t?.viewType,
        pinned: !0
      },
      languageId: t?.languageId
    }));
  }
}), wi(), dn(), ob(), UA(), DXt(), x4(), aE(), Em(), hi(), Id(), sf(), Si(), Uu(), Tg();
var BLm = "filesExplorer.openFileInBrowser",
  ULm = /^\.(?:html?|xhtml|svg|pdf|txt|md|markdown|json|xml|ya?ml|csv|log|css|[cm]?js|tsx?|jsx|png|jpe?g|gif|webp|bmp|ico|avif)$/i;
Ye(mbk), Ye(gbk), Ye(fbk), Ye(Sbk), Ye(ybk), Ye(SLm), Ye(vbk), Ye(Pbk), Ye(Lbk), Ye(Nbk), Ye(Obk), xi.registerCommand("_files.windowOpen", uyk), xi.registerCommand("_files.newWindow", dyk);
var hje = 10,
  $Lm = "renameFile";
rs.registerCommandAndKeybindingRule({
  id: $Lm,
  weight: 200 + hje,
  when: he.and(iQ, nQ.toNegated(), ZEe),
  primary: ve.F2,
  mac: {
    primary: ve.Enter
  },
  handler: wbk
});
var HLm = "moveFileToTrash";
rs.registerCommandAndKeybindingRule({
  id: HLm,
  weight: 200 + hje,
  when: he.and(iQ, HXt),
  primary: ve.Delete,
  mac: {
    primary: Me.CtrlCmd | ve.Backspace,
    secondary: [ve.Delete]
  },
  handler: Tbk
});
var oxr = "deleteFile";
rs.registerCommandAndKeybindingRule({
  id: oxr,
  weight: 200 + hje,
  when: iQ,
  primary: Me.Shift | ve.Delete,
  mac: {
    primary: Me.CtrlCmd | Me.Alt | ve.Backspace
  },
  handler: wLm
}), rs.registerCommandAndKeybindingRule({
  id: oxr,
  weight: 200 + hje,
  when: he.and(iQ, HXt.toNegated()),
  primary: ve.Delete,
  mac: {
    primary: Me.CtrlCmd | ve.Backspace
  },
  handler: wLm
});
var WLm = "filesExplorer.cut";
rs.registerCommandAndKeybindingRule({
  id: WLm,
  weight: 200 + hje,
  when: he.and(iQ, nQ.toNegated(), ZEe),
  primary: Me.CtrlCmd | ve.KeyX,
  handler: Ibk
});
var GLm = "filesExplorer.copy";
rs.registerCommandAndKeybindingRule({
  id: GLm,
  weight: 200 + hje,
  when: he.and(iQ, nQ.toNegated()),
  primary: Me.CtrlCmd | ve.KeyC,
  handler: Ebk
});
var CEa = "filesExplorer.paste";
xi.registerCommand(CEa, Rbk), rs.registerKeybindingRule({
  id: `^${CEa}`,
  weight: 200 + hje,
  when: he.and(iQ, ZEe),
  primary: Me.CtrlCmd | ve.KeyV
}), rs.registerCommandAndKeybindingRule({
  id: "filesExplorer.cancelCut",
  weight: 200 + hje,
  when: he.and(iQ, l4o),
  primary: ve.Escape,
  handler: async e => {
    await e.get(tk).setToCopy([], !0);
  }
}), rs.registerCommandAndKeybindingRule({
  id: "filesExplorer.openFilePreserveFocus",
  weight: 200 + hje,
  when: he.and(iQ, lP.toNegated()),
  primary: ve.Space,
  handler: Dbk
});
var TEa = {
    id: zen,
    title: k(6971, null)
  },
  EEa = {
    id: CVn,
    title: k(6972, null)
  },
  jLm = {
    id: Vkr,
    title: k(6973, null)
  };
axr(zen, TEa.title, Ru.IsFileSystemResource, "1_cutcopypaste", !0), axr(CVn, EEa.title, Ru.IsFileSystemResource, "1_cutcopypaste", !0), axr(jLm.id, jLm.title, Ru.IsFileSystemResource, "2_files", !1, 1);
function axr(e, t, n, i, r, s) {
  const o = r !== !0 ? tEt.negate() : void 0;
  Fn.appendMenuItem(Le.EditorTitleContext, {
    command: {
      id: e,
      title: t,
      precondition: o
    },
    when: n,
    group: i,
    order: s
  });
}
VLm("workbench.files.action.acceptLocalChanges", k(6974, null), Oe.check, -10, Yvk), VLm("workbench.files.action.revertLocalChanges", k(6975, null), Oe.discard, -9, Xvk);
function VLm(e, t, n, i, r) {
  xi.registerCommand(e, r), Fn.appendMenuItem(Le.EditorTitle, {
    command: {
      id: e,
      title: t,
      icon: n
    },
    when: he.equals($Pm, !0),
    group: "navigation",
    order: i
  });
}
function Fme({
  id: e,
  title: t,
  category: n,
  metadata: i
}, r) {
  Fn.appendMenuItem(Le.CommandPalette, {
    command: {
      id: e,
      title: t,
      category: n,
      metadata: i
    },
    when: r
  });
}
Fme({
  id: zen,
  title: De(7003, "Copy Path of Active File"),
  category: Kn.File
}), Fme({
  id: CVn,
  title: De(7004, "Copy Relative Path of Active File"),
  category: Kn.File
}), Fme({
  id: zkr,
  title: snm,
  category: Kn.File
}), Fme({
  id: onm,
  title: pZy,
  category: Kn.File
}), Fme({
  id: Kkr,
  title: De(7005, "Save All in Group"),
  category: Kn.File
}), Fme({
  id: anm,
  title: De(7006, "Save All Files"),
  category: Kn.File
}), Fme({
  id: qkr,
  title: De(7007, "Revert File"),
  category: Kn.File
}), Fme({
  id: Uaa,
  title: De(7008, "Compare Active File with Saved"),
  category: Kn.File,
  metadata: {
    description: De(7009, "Opens a new diff editor to compare the active file with the version on disk.")
  }
}), Fme({
  id: $aa,
  title: rnm,
  category: Kn.File
}), Fme({
  id: kZn,
  title: hLm,
  category: Kn.File
}, eEt.notEqualsTo("0")), Fme({
  id: JIr,
  title: pLm,
  category: Kn.File,
  metadata: {
    description: De(7010, "Create a new folder or directory")
  }
}, eEt.notEqualsTo("0")), Fme({
  id: wAt,
  title: unm,
  category: Kn.File
});
var IEa = he.or(Ru.IsFileSystemResource, Ru.Scheme.isEqualTo(ft.untitled)),
  qLm = {
    id: Jtm,
    title: k(6976, null)
  };
Fn.appendMenuItem(Le.OpenEditorsContext, {
  group: "navigation",
  order: 10,
  command: qLm,
  when: IEa
}), Fn.appendMenuItem(Le.OpenEditorsContext, {
  group: "1_open",
  order: 10,
  command: {
    id: L8n,
    title: k(6977, null)
  },
  when: he.and(krt, kAt.toNegated())
}), Fn.appendMenuItem(Le.OpenEditorsContext, {
  group: "1_cutcopypaste",
  order: 10,
  command: TEa,
  when: Ru.IsFileSystemResource
}), Fn.appendMenuItem(Le.OpenEditorsContext, {
  group: "1_cutcopypaste",
  order: 20,
  command: EEa,
  when: Ru.IsFileSystemResource
}), Fn.appendMenuItem(Le.OpenEditorsContext, {
  group: "2_save",
  order: 10,
  command: {
    id: zkr,
    title: snm,
    precondition: Ykr
  },
  when: he.or(Ru.Scheme.isEqualTo(ft.untitled), he.and(kAt.toNegated(), Waa.toNegated(), I9n.toNegated()))
}), Fn.appendMenuItem(Le.OpenEditorsContext, {
  group: "2_save",
  order: 20,
  command: {
    id: qkr,
    title: k(6978, null),
    precondition: Ykr
  },
  when: he.and(kAt.toNegated(), Waa.toNegated(), Ru.Scheme.notEqualsTo(ft.untitled), I9n.toNegated())
}), Fn.appendMenuItem(Le.OpenEditorsContext, {
  group: "2_save",
  order: 30,
  command: {
    id: Kkr,
    title: k(6979, null),
    precondition: kcr
  },
  when: kAt
}), Fn.appendMenuItem(Le.OpenEditorsContext, {
  group: "3_compare",
  order: 10,
  command: {
    id: Uaa,
    title: k(6980, null),
    precondition: Ykr
  },
  when: he.and(Ru.IsFileSystemResource, I9n.toNegated(), v0e.toNegated())
});
var zLm = {
  id: inm,
  title: k(6981, null)
};
Fn.appendMenuItem(Le.OpenEditorsContext, {
  group: "3_compare",
  order: 20,
  command: zLm,
  when: he.and(Ru.HasResource, Gaa, IEa, v0e.toNegated())
});
var KLm = {
  id: tnm,
  title: k(6982, null)
};
Fn.appendMenuItem(Le.OpenEditorsContext, {
  group: "3_compare",
  order: 30,
  command: KLm,
  when: he.and(Ru.HasResource, IEa, v0e.toNegated())
});
var xEa = {
  id: nnm,
  title: k(6983, null)
};
Fn.appendMenuItem(Le.OpenEditorsContext, {
  group: "3_compare",
  order: 30,
  command: xEa,
  when: he.and(Ru.HasResource, v0e, cnm)
}), Fn.appendMenuItem(Le.EditorTitleContext, {
  group: "1_compare",
  order: 30,
  command: xEa,
  when: he.and(Ru.HasResource, UBo, $Bo)
});
var hyk = {
  id: qkt,
  title: "Add File to Cursor Chat"
};
Fn.appendMenuItem(Le.ExplorerContext, {
  group: "3_composer",
  order: 20,
  command: hyk,
  when: he.and(Ru.HasResource, Ru.IsFileSystemResource, lP.toNegated())
});
var pyk = {
  id: sLn,
  title: "Add File to New Cursor Chat"
};
Fn.appendMenuItem(Le.ExplorerContext, {
  group: "3_composer",
  order: 25,
  command: pyk,
  when: he.and(Ru.HasResource, Ru.IsFileSystemResource, lP.toNegated())
});
var myk = {
  id: qkt,
  title: "Add Directory to Cursor Chat"
};
Fn.appendMenuItem(Le.ExplorerContext, {
  group: "3_composer",
  order: 21,
  command: myk,
  when: he.and(Ru.HasResource, Ru.IsFileSystemResource, lP)
});
var gyk = {
  id: sLn,
  title: "Add Directory to New Cursor Chat"
};
Fn.appendMenuItem(Le.ExplorerContext, {
  group: "3_composer",
  order: 26,
  command: gyk,
  when: he.and(Ru.HasResource, Ru.IsFileSystemResource, lP)
});
var fyk = {
    id: BLm,
    title: k(6984, null)
  },
  vyk = async e => {
    const t = e.get(tk),
      n = e.get(Wn),
      i = t.getContext(!1).find(o => !o.isDirectory);
    if (!i) return;
    const r = i.resource.path.lastIndexOf("."),
      s = r === -1 ? "" : i.resource.path.slice(r);
    ULm.test(s) && (await n.executeCommand("workbench.action.openBrowserEditor", {
      url: i.resource.toString(),
      trackingId: "context_menu_new_tab"
    }));
  };
xi.registerCommand(BLm, vyk), Fn.appendMenuItem(Le.OpenEditorsContext, {
  group: "4_close",
  order: 10,
  command: {
    id: Iae,
    title: k(6985, null)
  },
  when: kAt.toNegated()
}), Fn.appendMenuItem(Le.OpenEditorsContext, {
  group: "4_close",
  order: 20,
  command: {
    id: P8n,
    title: k(6986, null)
  },
  when: kAt.toNegated()
}), Fn.appendMenuItem(Le.OpenEditorsContext, {
  group: "4_close",
  order: 30,
  command: {
    id: KXt,
    title: k(6987, null)
  }
}), Fn.appendMenuItem(Le.OpenEditorsContext, {
  group: "4_close",
  order: 40,
  command: {
    id: Jrt,
    title: k(6988, null)
  }
}), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "navigation",
  order: 4,
  command: {
    id: kZn,
    title: hLm,
    precondition: ZEe
  },
  when: lP
}), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "navigation",
  order: 6,
  command: {
    id: JIr,
    title: pLm,
    precondition: ZEe
  },
  when: lP
}), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "navigation",
  order: 10,
  command: qLm,
  when: he.and(lP.toNegated(), Ru.HasResource)
}), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "navigation",
  order: 15,
  command: fyk,
  when: he.and(lP.toNegated(), Ru.HasResource, Ru.Scheme.isEqualTo(ft.file), he.regex(Ru.Extension.key, ULm))
}), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "navigation",
  order: 20,
  command: {
    id: enm,
    title: k(6989, null)
  },
  when: he.and(lP.toNegated(), c4o)
}), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "3_compare",
  order: 20,
  command: zLm,
  when: he.and(lP.toNegated(), Ru.HasResource, Gaa, v0e.toNegated())
}), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "3_compare",
  order: 30,
  command: KLm,
  when: he.and(lP.toNegated(), Ru.HasResource, v0e.toNegated())
}), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "3_compare",
  order: 30,
  command: xEa,
  when: he.and(lP.toNegated(), Ru.HasResource, v0e)
}), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "5_cutcopypaste",
  order: 8,
  command: {
    id: WLm,
    title: k(6990, null)
  },
  when: he.and(nQ.toNegated(), ZEe)
}), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "5_cutcopypaste",
  order: 10,
  command: {
    id: GLm,
    title: sbk
  },
  when: nQ.toNegated()
}), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "5_cutcopypaste",
  order: 20,
  command: {
    id: CEa,
    title: obk,
    precondition: he.and(ZEe, mLm)
  },
  when: lP
}), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "5b_importexport",
  order: 10,
  command: {
    id: gLm,
    title: abk
  },
  when: he.or(he.and(HV.toNegated(), Ru.Scheme.notEqualsTo(ft.file)), he.and(HV, lP.toNegated(), nQ.toNegated()), he.and(HV, LBo))
}), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "5b_importexport",
  order: 20,
  command: {
    id: fLm,
    title: cbk
  },
  when: he.and(HV, lP, ZEe)
}), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "6_copypath",
  order: 10,
  command: TEa,
  when: Ru.IsFileSystemResource
}), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "6_copypath",
  order: 20,
  command: EEa,
  when: Ru.IsFileSystemResource
}), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "2_workspace",
  order: 10,
  command: {
    id: S8n,
    title: I6o
  },
  when: he.and(nQ, he.or(bpe, Ry.isEqualTo("workspace")))
}), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "2_workspace",
  order: 30,
  command: {
    id: lnm,
    title: gZy
  },
  when: he.and(nQ, lP, he.and(eEt.notEqualsTo("0"), he.or(bpe, Ry.isEqualTo("workspace"))))
}), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "7_modification",
  order: 10,
  command: {
    id: $Lm,
    title: ibk,
    precondition: ZEe
  },
  when: nQ.toNegated()
}), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "7_modification",
  order: 20,
  command: {
    id: HLm,
    title: rbk
  },
  alt: {
    id: oxr,
    title: k(6991, null)
  },
  when: he.and(nQ.toNegated(), HXt)
}), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "7_modification",
  order: 20,
  command: {
    id: oxr,
    title: k(6992, null)
  },
  when: he.and(nQ.toNegated(), HXt.toNegated())
});
for (const e of [Le.EmptyEditorGroupContext, Le.EditorTabsBarContext]) Fn.appendMenuItem(e, {
  command: {
    id: wAt,
    title: k(6993, null)
  },
  group: "1_file",
  order: 10
}), Fn.appendMenuItem(e, {
  command: {
    id: "workbench.action.quickOpen",
    title: k(6994, null)
  },
  group: "1_file",
  order: 20
});
Fn.appendMenuItem(Le.MenubarFileMenu, {
  group: "1_new",
  command: {
    id: wAt,
    title: k(6995, null)
  },
  order: 1
}), Fn.appendMenuItem(Le.MenubarFileMenu, {
  group: "4_save",
  command: {
    id: zkr,
    title: k(6996, null),
    precondition: he.or(Uv, he.and(qrt, BEe))
  },
  order: 1
}), Fn.appendMenuItem(Le.MenubarFileMenu, {
  group: "4_save",
  command: {
    id: $aa,
    title: k(6997, null),
    precondition: he.or(Uv, he.and(qrt, BEe))
  },
  order: 2
}), Fn.appendMenuItem(Le.MenubarFileMenu, {
  group: "4_save",
  command: {
    id: Haa,
    title: k(6998, null),
    precondition: kcr
  },
  order: 3
}), Fn.appendMenuItem(Le.MenubarFileMenu, {
  group: "5_autosave",
  command: {
    id: SLm.ID,
    title: k(6999, null),
    toggled: he.notEquals("config.files.autoSave", "off")
  },
  order: 1
}), Fn.appendMenuItem(Le.MenubarFileMenu, {
  group: "6_close",
  command: {
    id: qkr,
    title: k(7e3, null),
    precondition: he.or(he.and(FBo), he.and(Ru.Scheme.notEqualsTo(ft.untitled), qrt, BEe))
  },
  order: 1
}), Fn.appendMenuItem(Le.MenubarFileMenu, {
  group: "6_close",
  command: {
    id: Iae,
    title: k(7001, null),
    precondition: he.or(Uv, he.and(qrt, BEe))
  },
  order: 2
}), Fn.appendMenuItem(Le.MenubarGoMenu, {
  group: "3_global_nav",
  command: {
    id: "workbench.action.quickOpen",
    title: k(7002, null)
  },
  order: 1
}), I(), Lr(), we(), l2(), lc(), Dv(), ut(), Sn(), _h(), jc(), Mn(), nt(), Xn(), bp(), pr(), zP(), I(), Wi(), Sn(), zP(), nt(), Xn(), Lr(), Dg(), hi();
var EZn = class {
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
  YLm = class {
    constructor(e, t, n) {
      this.newUri = e, this.oldUri = t, this.options = n, this.type = "rename";
    }
  },
  cxr = class {
    constructor(e, t, n, i) {
      this._edits = e, this._undoRedoInfo = t, this._workingCopyFileService = n, this._fileService = i;
    }
    get uris() {
      return this._edits.flatMap(e => [e.newUri, e.oldUri]);
    }
    async perform(e) {
      const t = [],
        n = [];
      for (const i of this._edits) i.options.overwrite === void 0 && i.options.ignoreIfExists && (await this._fileService.exists(i.newUri)) || (t.push({
        file: {
          source: i.oldUri,
          target: i.newUri
        },
        overwrite: i.options.overwrite
      }), n.push(new YLm(i.oldUri, i.newUri, i.options)));
      return t.length === 0 ? new EZn() : (await this._workingCopyFileService.move(t, e, this._undoRedoInfo), new cxr(n, {
        isUndoing: !0
      }, this._workingCopyFileService, this._fileService));
    }
    toString() {
      return `(rename ${this._edits.map(e => `${e.oldUri} to ${e.newUri}`).join(", ")})`;
    }
  };
cxr = re([C(2, RH), C(3, Mi)], cxr);
var _yk = class {
    constructor(e, t, n) {
      this.newUri = e, this.oldUri = t, this.options = n, this.type = "copy";
    }
  },
  AEa = class {
    constructor(e, t, n, i, r) {
      this._edits = e, this._undoRedoInfo = t, this._workingCopyFileService = n, this._fileService = i, this._instaService = r;
    }
    get uris() {
      return this._edits.flatMap(e => [e.newUri, e.oldUri]);
    }
    async perform(e) {
      const t = [];
      for (const r of this._edits) r.options.overwrite === void 0 && r.options.ignoreIfExists && (await this._fileService.exists(r.newUri)) || t.push({
        file: {
          source: r.oldUri,
          target: r.newUri
        },
        overwrite: r.options.overwrite
      });
      if (t.length === 0) return new EZn();
      const n = await this._workingCopyFileService.copy(t, e, this._undoRedoInfo),
        i = [];
      for (let r = 0; r < n.length; r++) {
        const s = n[r],
          o = this._edits[r];
        i.push(new REa(s.resource, {
          recursive: !0,
          folder: this._edits[r].options.folder || s.isDirectory,
          ...o.options
        }, !1));
      }
      return this._instaService.createInstance(IZn, i, {
        isUndoing: !0
      });
    }
    toString() {
      return `(copy ${this._edits.map(e => `${e.oldUri} to ${e.newUri}`).join(", ")})`;
    }
  };
AEa = re([C(2, RH), C(3, Mi), C(4, wt)], AEa);
var XLm = class {
    constructor(e, t, n) {
      this.newUri = e, this.options = t, this.contents = n, this.type = "create";
    }
  },
  lxr = class {
    constructor(e, t, n, i, r, s) {
      this._edits = e, this._undoRedoInfo = t, this._fileService = n, this._workingCopyFileService = i, this._instaService = r, this._textFileService = s;
    }
    get uris() {
      return this._edits.map(e => e.newUri);
    }
    async perform(e) {
      const t = [],
        n = [],
        i = [];
      for (const r of this._edits) if (r.newUri.scheme !== ft.untitled && !(r.options.overwrite === void 0 && r.options.ignoreIfExists && (await this._fileService.exists(r.newUri)))) {
        if (r.options.folder) t.push({
          resource: r.newUri
        });else {
          const s = typeof r.contents < "u" ? r.contents : await this._textFileService.getEncodedReadable(r.newUri);
          n.push({
            resource: r.newUri,
            contents: s,
            overwrite: r.options.overwrite
          });
        }
        i.push(new REa(r.newUri, r.options, !r.options.folder && !r.contents));
      }
      return t.length === 0 && n.length === 0 ? new EZn() : (await this._workingCopyFileService.createFolder(t, e, this._undoRedoInfo), await this._workingCopyFileService.create(n, e, this._undoRedoInfo), this._instaService.createInstance(IZn, i, {
        isUndoing: !0
      }));
    }
    toString() {
      return `(create ${this._edits.map(e => e.options.folder ? `folder ${e.newUri}` : `file ${e.newUri} with ${e.contents?.byteLength || 0} bytes`).join(", ")})`;
    }
  };
lxr = re([C(2, Mi), C(3, RH), C(4, wt), C(5, tm)], lxr);
var REa = class {
    constructor(e, t, n) {
      this.oldUri = e, this.options = t, this.undoesCreate = n, this.type = "delete";
    }
  },
  IZn = class {
    constructor(e, t, n, i, r, s, o) {
      this._edits = e, this._undoRedoInfo = t, this._workingCopyFileService = n, this._fileService = i, this._configurationService = r, this._instaService = s, this._logService = o;
    }
    get uris() {
      return this._edits.map(e => e.oldUri);
    }
    async perform(e) {
      const t = [],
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
        t.push({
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
        o || n.push(new XLm(i.oldUri, i.options, s?.value));
      }
      return t.length === 0 ? new EZn() : (await this._workingCopyFileService.delete(t, e, this._undoRedoInfo), n.length === 0 ? new EZn() : this._instaService.createInstance(lxr, n, {
        isUndoing: !0
      }));
    }
    toString() {
      return `(delete ${this._edits.map(e => e.oldUri).join(", ")})`;
    }
  };
IZn = re([C(2, RH), C(3, Mi), C(4, qt), C(5, wt), C(6, Gn)], IZn);
var byk = class {
    constructor(e, t, n, i) {
      this.label = e, this.code = t, this.operations = n, this.confirmBeforeUndo = i, this.type = 1, this.resources = n.flatMap(r => r.uris);
    }
    async undo() {
      await this._reverse();
    }
    async redo() {
      await this._reverse();
    }
    async _reverse() {
      for (let e = 0; e < this.operations.length; e++) {
        const n = await this.operations[e].perform(ur.None);
        this.operations[e] = n;
      }
    }
    toString() {
      return this.operations.map(e => String(e)).join(", ");
    }
  },
  MEa = class {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      this._label = e, this._code = t, this._undoRedoGroup = n, this._undoRedoSource = i, this._confirmBeforeUndo = r, this._progress = s, this._token = o, this._edits = a, this._instaService = c, this._undoRedoService = l;
    }
    async apply() {
      const e = [],
        t = {
          undoRedoGroupId: this._undoRedoGroup.id
        },
        n = [];
      for (const s of this._edits) s.newResource && s.oldResource && !s.options?.copy ? n.push(new YLm(s.newResource, s.oldResource, s.options ?? {})) : s.newResource && s.oldResource && s.options?.copy ? n.push(new _yk(s.newResource, s.oldResource, s.options ?? {})) : !s.newResource && s.oldResource ? n.push(new REa(s.oldResource, s.options ?? {}, !1)) : s.newResource && !s.oldResource && n.push(new XLm(s.newResource, s.options ?? {}, await s.options.contents));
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
            o = this._instaService.createInstance(cxr, s, t);
            break;
          case "copy":
            o = this._instaService.createInstance(AEa, s, t);
            break;
          case "delete":
            o = this._instaService.createInstance(IZn, s, t);
            break;
          case "create":
            o = this._instaService.createInstance(lxr, s, t);
            break;
        }
        if (o) {
          const a = await o.perform(this._token);
          e.push(a);
        }
        this._progress.report(void 0);
      }
      const r = new byk(this._label, this._code, e, this._confirmBeforeUndo);
      return this._undoRedoService.pushElement(r, this._undoRedoGroup, this._undoRedoSource), r.resources;
    }
  };
MEa = re([C(8, wt), C(9, qP)], MEa), I(), we(), hR(), rr(), jl(), TD(), zP(), pyn(), lc(), Gl();
var ZLm = class {
    constructor(e) {
      this._modelReference = e, this.model = this._modelReference.object.textEditorModel, this._edits = [];
    }
    dispose() {
      this._modelReference.dispose();
    }
    isNoOp() {
      return !(this._edits.length > 0 || this._newEol !== void 0 && this._newEol !== this.model.getEndOfLineSequence());
    }
    addEdit(e) {
      this._expectedModelVersionId = e.versionId;
      const {
        textEdit: t
      } = e;
      if (typeof t.eol == "number" && (this._newEol = t.eol), !t.range && !t.text || _t.isEmpty(t.range) && !t.text) return;
      let n;
      t.range ? n = _t.lift(t.range) : n = this.model.getFullModelRange(), this._edits.push({
        ...Iv.replaceMove(n, t.text),
        insertAsSnippet: t.insertAsSnippet,
        keepWhitespace: t.keepWhitespace
      });
    }
    validate() {
      return typeof this._expectedModelVersionId > "u" || this.model.getVersionId() === this._expectedModelVersionId ? {
        canApply: !0
      } : {
        canApply: !1,
        reason: this.model.uri
      };
    }
    getBeforeCursorState() {
      return null;
    }
    apply() {
      this._edits.length > 0 && (this._edits = this._edits.map(this._transformSnippetStringToInsertText, this).sort((e, t) => _t.compareRangesUsingStarts(e.range, t.range)), this.model.pushEditOperations(null, this._edits, () => null)), this._newEol !== void 0 && this.model.pushEOL(this._newEol);
    }
    _transformSnippetStringToInsertText(e) {
      if (!e.insertAsSnippet || !e.text) return e;
      const t = Lae.asInsertText(e.text);
      return {
        ...e,
        insertAsSnippet: !1,
        text: t
      };
    }
  },
  yyk = class extends ZLm {
    constructor(e, t) {
      super(e), this._editor = t;
    }
    getBeforeCursorState() {
      return this._canUseEditor() ? this._editor.getSelections() : null;
    }
    apply() {
      if (!this._canUseEditor()) {
        super.apply();
        return;
      }
      if (this._edits.length > 0) {
        const e = Ew.get(this._editor);
        if (e && this._edits.some(t => t.insertAsSnippet)) {
          const t = [];
          for (const n of this._edits) n.range && n.text !== null && t.push({
            range: _t.lift(n.range),
            template: n.insertAsSnippet ? n.text : Lae.escape(n.text),
            keepWhitespace: n.keepWhitespace
          });
          e.apply(t, {
            undoStopBefore: !1,
            undoStopAfter: !1
          });
        } else this._edits = this._edits.map(this._transformSnippetStringToInsertText, this).sort((t, n) => _t.compareRangesUsingStarts(t.range, n.range)), this._editor.executeEdits("", this._edits);
      }
      this._newEol !== void 0 && this._editor.hasModel() && this._editor.getModel().pushEOL(this._newEol);
    }
    _canUseEditor() {
      return this._editor?.getModel()?.uri.toString() === this.model.uri.toString();
    }
  },
  DEa = class {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
      this._label = e, this._code = t, this._editor = n, this._undoRedoGroup = i, this._undoRedoSource = r, this._progress = s, this._token = o, this._editorWorker = c, this._modelService = l, this._textModelResolverService = u, this._undoRedoService = h, this._edits = new $c();
      for (const p of a) {
        let g = this._edits.get(p.resource);
        g || (g = [], this._edits.set(p.resource, g)), g.push(p);
      }
    }
    _validateBeforePrepare() {
      for (const e of this._edits.values()) for (const t of e) if (typeof t.versionId == "number") {
        const n = this._modelService.getModel(t.resource);
        if (n && n.getVersionId() !== t.versionId) throw new Error(`${n.uri.toString()} has changed in the meantime`);
      }
    }
    async _createEditsTasks() {
      const e = [],
        t = [];
      for (const [n, i] of this._edits) {
        const r = this._textModelResolverService.createModelReference(n).then(async s => {
          let o,
            a = !1;
          if (this._editor?.getModel()?.uri.toString() === s.object.textEditorModel.uri.toString() ? (o = new yyk(s, this._editor), a = !0) : o = new ZLm(s), e.push(o), !a) {
            i.forEach(o.addEdit, o);
            return;
          }
          const c = async (h, p) => {
            const g = i.slice(h, p),
              f = await this._editorWorker.computeMoreMinimalEdits(s.object.textEditorModel.uri, g.map(v => v.textEdit), !1);
            f ? f.forEach(v => o.addEdit(new zM(s.object.textEditorModel.uri, v, void 0, void 0))) : g.forEach(o.addEdit, o);
          };
          let l = 0,
            u = 0;
          for (; u < i.length; u++) (i[u].textEdit.insertAsSnippet || i[u].metadata) && (await c(l, u), o.addEdit(i[u]), l = u + 1);
          await c(l, u);
        });
        t.push(r);
      }
      return await Promise.all(t), e;
    }
    _validateTasks(e) {
      for (const t of e) {
        const n = t.validate();
        if (!n.canApply) return n;
      }
      return {
        canApply: !0
      };
    }
    async apply() {
      this._validateBeforePrepare();
      const e = await this._createEditsTasks();
      try {
        if (this._token.isCancellationRequested) return [];
        const t = [],
          n = this._validateTasks(e);
        if (!n.canApply) throw new Error(`${n.reason.toString()} has changed in the meantime`);
        if (e.length === 1) {
          const i = e[0];
          if (!i.isNoOp()) {
            const r = new z9e(this._label, this._code, i.model, i.getBeforeCursorState());
            this._undoRedoService.pushElement(r, this._undoRedoGroup, this._undoRedoSource), i.apply(), r.close(), t.push(i.model.uri);
          }
          this._progress.report(void 0);
        } else {
          const i = new mft(this._label, this._code, e.map(r => new z9e(this._label, this._code, r.model, r.getBeforeCursorState())));
          this._undoRedoService.pushElement(i, this._undoRedoGroup, this._undoRedoSource);
          for (const r of e) r.apply(), this._progress.report(void 0), t.push(r.model.uri);
          i.close();
        }
        return t;
      } finally {
        Oo(e);
      }
    }
  };
DEa = re([C(8, ZC), C(9, yc), C(10, wc), C(11, qP)], DEa), $i(), Nd(), gL(), I(), Ir(), zP();