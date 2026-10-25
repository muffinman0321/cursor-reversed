var D3t = Qn("textEditorService"),
  Gjc = class extends at {
    constructor(t, e, n, i, r) {
      super(), this.untitledTextEditorService = t, this.instantiationService = e, this.uriIdentityService = n, this.fileService = i, this.editorResolverService = r, this.editorInputCache = new od(), this.fileEditorFactory = Ui.as(Vv.EditorFactory).getFileEditorFactory(), this.registerDefaultEditor();
    }
    registerDefaultEditor() {
      this._register(this.editorResolverService.registerEditor("*", {
        id: lT.id,
        label: lT.displayName,
        detail: lT.providerDisplayName,
        priority: nw.builtin
      }, {}, {
        createEditorInput: t => ({
          editor: this.createTextEditor(t)
        }),
        createUntitledEditorInput: t => ({
          editor: this.createTextEditor(t)
        }),
        createDiffEditorInput: t => ({
          editor: this.createTextEditor(t)
        })
      }));
    }
    async resolveTextEditor(t) {
      return this.createTextEditor(t);
    }
    createTextEditor(t) {
      if (RRe(t)) return this.createTextEditor(t.result);
      if (sne(t)) {
        const i = this.createTextEditor(t.original),
          r = this.createTextEditor(t.modified);
        return this.instantiationService.createInstance(DP, t.label, t.description, i, r, void 0);
      }
      if (U6e(t)) {
        const i = this.createTextEditor(t.primary),
          r = this.createTextEditor(t.secondary);
        return this.instantiationService.createInstance(pC, t.label, t.description, r, i);
      }
      const e = t;
      if (e.forceUntitled || !e.resource || e.resource.scheme === Mt.untitled) {
        const i = {
          languageId: e.languageId,
          initialValue: e.contents,
          encoding: e.encoding
        };
        let r;
        return e.resource?.scheme === Mt.untitled ? r = this.untitledTextEditorService.create({
          untitledResource: e.resource,
          ...i
        }) : r = this.untitledTextEditorService.create({
          associatedResource: e.resource,
          ...i
        }), this.createOrGetCached(r.resource, () => this.instantiationService.createInstance(BV, r));
      }
      const n = t;
      if (n.resource instanceof st) {
        const i = n.label || Ta(n.resource),
          r = n.resource,
          s = this.uriIdentityService.asCanonicalUri(r);
        return this.createOrGetCached(s, () => n.forceFile || this.fileService.hasProvider(s) ? this.fileEditorFactory.createFileEditor(s, r, n.label, n.description, n.encoding, n.languageId, n.contents, this.instantiationService) : this.instantiationService.createInstance(T9e, s, n.label, n.description, n.languageId, n.contents), o => {
          o instanceof BV || (o instanceof T9e ? (i && o.setName(i), n.description && o.setDescription(n.description), n.languageId && o.setPreferredLanguageId(n.languageId), typeof n.contents == "string" && o.setPreferredContents(n.contents)) : (o.setPreferredResource(r), n.label && o.setPreferredName(n.label), n.description && o.setPreferredDescription(n.description), n.encoding && o.setPreferredEncoding(n.encoding), n.languageId && o.setPreferredLanguageId(n.languageId), typeof n.contents == "string" && o.setPreferredContents(n.contents)));
        });
      }
      throw new Error(`ITextEditorService: Unable to create texteditor from ${JSON.stringify(t)}`);
    }
    createOrGetCached(t, e, n) {
      let i = this.editorInputCache.get(t);
      return i ? (n?.(i), i) : (i = e(), this.editorInputCache.set(t, i), sn.once(i.onWillDispose)(() => this.editorInputCache.delete(t)), i);
    }
  };
Gjc = Ae([F(0, E9e), F(1, _n), F(2, rh), F(3, Vr), F(4, NF)], Gjc), Cn(D3t, Gjc, 0), Rr(), b4(), ao(), ZI(), sh(), NXt(), nDn(), E(), qt(), kt(), Un(), Ve(), $o();
var Hpt = Qn("workingCopyEditorService"),
  qjc = class extends at {
    constructor(t) {
      super(), this.editorService = t, this._onDidRegisterHandler = this._register(new Ze()), this.onDidRegisterHandler = this._onDidRegisterHandler.event, this.handlers = new Set();
    }
    registerHandler(t) {
      return this.handlers.add(t), this._onDidRegisterHandler.fire(t), On(() => this.handlers.delete(t));
    }
    findEditor(t) {
      for (const e of this.editorService.getEditors(0)) if (this.isOpen(t, e.editor)) return e;
    }
    isOpen(t, e) {
      for (const n of this.handlers) if (n.isOpen(t, e)) return !0;
      return !1;
    }
  };
qjc = Ae([F(0, mr)], qjc), Cn(Hpt, qjc, 1), I9e();
var zjc = class {
  constructor(t, e, n) {
    this.filesConfigurationService = t, this.environmentService = e, this.pathService = n;
  }
  canSerialize(t) {
    return this.filesConfigurationService.isHotExitEnabled && !t.isDisposed();
  }
  serialize(t) {
    if (!this.canSerialize(t)) return;
    const e = t;
    let n = e.resource;
    e.hasAssociatedFilePath && (n = A6(n, this.environmentService.remoteAuthority, this.pathService.defaultUriScheme));
    let i;
    const r = e.getLanguageId();
    (r !== oR || e.hasLanguageSetExplicitly) && (i = r);
    const s = {
      resourceJSON: n.toJSON(),
      modeId: i,
      encoding: e.getEncoding()
    };
    return JSON.stringify(s);
  }
  deserialize(t, e) {
    return t.invokeFunction(n => {
      const i = JSON.parse(e),
        r = st.revive(i.resourceJSON),
        s = i.modeId,
        o = i.encoding;
      return n.get(D3t).createTextEditor({
        resource: r,
        languageId: s,
        encoding: o,
        forceUntitled: !0
      });
    });
  }
};
zjc = Ae([F(0, gT), F(1, cs), F(2, yd)], zjc);
var mVi = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.environmentService = e, this.pathService = n, this.textEditorService = i, this.untitledTextEditorService = r, this._register(t.registerHandler(this));
  }
  handles(t) {
    return t.resource.scheme === Mt.untitled && t.typeId === _xt;
  }
  isOpen(t, e) {
    return this.handles(t) ? e instanceof BV && Xc(t.resource, e.resource) : !1;
  }
  createEditor(t) {
    let e;
    return this.untitledTextEditorService.isUntitledWithAssociatedResource(t.resource) ? e = A6(t.resource, this.environmentService.remoteAuthority, this.pathService.defaultUriScheme) : e = t.resource, this.textEditorService.createTextEditor({
      resource: e,
      forceUntitled: !0
    });
  }
};
mVi.ID = "workbench.contrib.untitledTextEditorWorkingCopyEditorHandler", mVi = Ae([F(0, Hpt), F(1, cs), F(2, yd), F(3, D3t), F(4, E9e)], mVi), E(), Lt(), To(), Ve(), Jf(), r5(), LF(), id(), ho(), qt(), ao(), fs();
var q3e = class extends at {
  constructor(t, e, n) {
    super(), this.editorResolverService = t, this.environmentService = n, this.configurationRegistry = Ui.as(_p.Configuration), (async () => (await e.whenInstalledExtensionsRegistered(), !this._store.isDisposed && (this.updateDynamicEditorConfigurations(), this.registerListeners())))();
  }
  registerListeners() {
    this._register(sn.debounce(this.editorResolverService.onDidChangeEditorRegistrations, (t, e) => e)(() => this.updateDynamicEditorConfigurations()));
  }
  updateDynamicEditorConfigurations() {
    const t = [...this.editorResolverService.getEditors(), ...q3e.AUTO_LOCK_EXTRA_EDITORS].filter(l => !q3e.AUTO_LOCK_REMOVE_EDITORS.has(l.id)),
      e = this.editorResolverService.getEditors().filter(l => l.priority !== nw.exclusive).map(l => l.id),
      n = Object.create(null);
    for (const l of t) n[l.id] = {
      type: "boolean",
      default: q3e.AUTO_LOCK_DEFAULT_ENABLED.has(l.id),
      description: l.label
    };
    const i = Object.create(null);
    for (const l of t) i[l.id] = q3e.AUTO_LOCK_DEFAULT_ENABLED.has(l.id);
    const r = this.autoLockConfigurationNode;
    this.autoLockConfigurationNode = {
      ...Kpe,
      properties: {
        "workbench.editor.autoLockGroups": {
          type: "object",
          description: D(3672, null),
          properties: n,
          default: i,
          additionalProperties: !1
        }
      }
    };
    const s = this.defaultBinaryEditorConfigurationNode;
    this.defaultBinaryEditorConfigurationNode = {
      ...Kpe,
      properties: {
        "workbench.editor.defaultBinaryEditor": {
          type: "string",
          default: "",
          enum: [...e, ""],
          description: D(3673, null)
        }
      }
    };
    const o = this.editorAssociationsConfigurationNode;
    this.editorAssociationsConfigurationNode = {
      ...Kpe,
      properties: {
        "workbench.editorAssociations": {
          type: "object",
          markdownDescription: D(3674, null),
          patternProperties: {
            ".*": {
              type: "string",
              enum: e
            }
          }
        }
      }
    };
    const a = this.editorLargeFileConfirmationConfigurationNode;
    this.editorLargeFileConfirmationConfigurationNode = {
      ...Kpe,
      properties: {
        "workbench.editorLargeFileConfirmation": {
          type: "number",
          default: d_d(this.environmentService.remoteAuthority) / _A.MB,
          minimum: 1,
          scope: 5,
          markdownDescription: D(3675, null)
        }
      }
    }, this.configurationRegistry.updateConfigurations({
      add: [this.autoLockConfigurationNode, this.defaultBinaryEditorConfigurationNode, this.editorAssociationsConfigurationNode, this.editorLargeFileConfirmationConfigurationNode],
      remove: xm([r, s, o, a])
    });
  }
};
q3e.ID = "workbench.contrib.dynamicEditorConfigurations", q3e.AUTO_LOCK_DEFAULT_ENABLED = new Set(["terminalEditor", "mainThreadWebview-browserPreview", "workbench.editor.chatSession"]), q3e.AUTO_LOCK_EXTRA_EDITORS = [{
  id: "workbench.input.interactive",
  label: D(3669, null),
  priority: nw.builtin
}, {
  id: "mainThreadWebview-markdown.preview",
  label: D(3670, null),
  priority: nw.builtin
}, {
  id: "mainThreadWebview-browserPreview",
  label: D(3671, null),
  priority: nw.builtin
}], q3e.AUTO_LOCK_REMOVE_EDITORS = new Set(["vscode-interactive-input", "interactive", "vscode.markdown.preview.editor"]), q3e = Ae([F(0, NF), F(1, nd), F(2, cs)], q3e), oAt(), hf(), u8t(), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(AUn, AUn.ID, D(3358, null)), [new qp(BV), new qp(T9e)]), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(C9e, C9e.ID, D(3359, null)), [new qp(DP)]), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(x3t, x3t.ID, D(3360, null)), [new qp(DP)]), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(L$, L$.ID, D(3361, null)), [new qp(pC)]), Ui.as(Vv.EditorFactory).registerEditorSerializer(BV.ID, zjc), Ui.as(Vv.EditorFactory).registerEditorSerializer(pC.ID, yVf), Ui.as(Vv.EditorFactory).registerEditorSerializer(DP.ID, Ing), Wo(pVi.ID, pVi, Ho.BlockRestore), Wo(uVi.ID, uVi, Ho.BlockRestore), Wo(mVi.ID, mVi, Ho.BlockRestore), Wo(q3e.ID, q3e, Ho.BlockRestore), nv(hVi.ID, hVi, 1);
var Vjc = Ui.as(r4e.Quickaccess),
  iYs = "inEditorsPicker",
  pwb = ft.and(GPe, ft.has(iYs)),
  mwb = ft.equals(Vqe, !0);
Vjc.registerQuickAccessProvider({
  ctor: l4e,
  prefix: l4e.PREFIX,
  contextKey: iYs,
  placeholder: D(3362, null),
  helpEntries: [{
    description: D(3363, null),
    commandId: j0b.ID
  }]
}), Vjc.registerQuickAccessProvider({
  ctor: WTt,
  prefix: WTt.PREFIX,
  contextKey: iYs,
  placeholder: D(3364, null),
  helpEntries: [{
    description: D(3365, null),
    commandId: H0b.ID
  }]
}), Vjc.registerQuickAccessProvider({
  ctor: c4e,
  prefix: c4e.PREFIX,
  contextKey: iYs,
  placeholder: D(3366, null),
  helpEntries: [{
    description: D(3367, null),
    commandId: G0b.ID
  }]
}), Ht(eqE), Ht(tqE), Ht(nqE), Ht(R3t), Ht(P3t), Ht(UqE), Ht(jqE), Ht($qE), Ht(HqE), Ht(WqE), Ht(GqE), Ht(szE), Ht(ozE), Ht(azE), Ht(lzE), Ht(O0b), Ht(B0b), Ht(H0b), Ht(G0b), Ht(j0b), Ht(SqE), Ht(kqE), Ht(yqE), Ht(wqE), Ht(CqE), Ht(bqE), Ht(iqE), Ht(rqE), Ht(sqE), Ht(oqE), Ht(P0b), Ht(M0b), Ht(aqE), Ht(lqE), Ht(cqE), Ht(LqE), Ht(OqE), Ht(FqE), Ht(BqE), Ht(DqE), Ht(NqE), Ht(uzE), Ht(dzE), Ht(TqE), Ht(EqE), Ht(IqE), Ht(xqE), Ht(AqE), Ht(RqE), Ht(PqE), Ht(MqE), Ht(hzE), Ht(pzE), Ht(_zE), Ht(bzE), Ht(gzE), Ht(vzE), Ht(mzE), Ht(fzE), Ht(yzE), Ht(SzE), Ht(TzE), Ht(EzE), Ht(Hjc), Ht(CzE), Ht(kzE), Ht(wzE), Ht(uqE), Ht(dqE), Ht(hqE), Ht(mqE), Ht(pqE), Ht(fqE), Ht(gqE), Ht(vqE), Ht(_qE), Ht(IzE), Ht(xzE), Ht(AzE), Ht(RzE), Ht(qqE), Ht(zqE), Ht(VqE), Ht(KqE), Ht(YqE), Ht(XqE), Ht(QqE), Ht(ZqE), Ht(JqE), Ht(czE), Ht(V0b), Ht(Y0b), Ht(Q0b), Ht(J0b), Ht(twb), Ht(iwb), Ht(awb), Ht(swb), Ht(PzE), Ht(MzE), Ht(ezE), Ht(tzE), Ht(nzE), Ht(izE), Ht(rzE), Ht(DzE), Ht(NzE), Ht(LzE), Ht(OzE), Ht(FzE), Ht(BzE);
var fwb = "workbench.action.quickOpenNavigateNextInEditorPicker";
Ga.registerCommandAndKeybindingRule({
  id: fwb,
  weight: 250,
  handler: EEt(fwb, !0),
  when: pwb,
  primary: dt.CtrlCmd | Xe.Tab,
  mac: {
    primary: dt.WinCtrl | Xe.Tab
  }
});
var gwb = "workbench.action.quickOpenNavigatePreviousInEditorPicker";
Ga.registerCommandAndKeybindingRule({
  id: gwb,
  weight: 250,
  handler: EEt(gwb, !1),
  when: pwb,
  primary: dt.CtrlCmd | dt.Shift | Xe.Tab,
  mac: {
    primary: dt.WinCtrl | dt.Shift | Xe.Tab
  }
}), oE0(), vr && (Gi.appendMenuItem(Nt.TouchBarContext, {
  command: {
    id: P3t.ID,
    title: P3t.LABEL,
    icon: {
      dark: Gp.asFileUri("vs/workbench/browser/parts/editor/media/back-tb.png")
    }
  },
  group: "navigation",
  order: 0
}), Gi.appendMenuItem(Nt.TouchBarContext, {
  command: {
    id: R3t.ID,
    title: R3t.LABEL,
    icon: {
      dark: Gp.asFileUri("vs/workbench/browser/parts/editor/media/forward-tb.png")
    }
  },
  group: "navigation",
  order: 1
})), Gi.appendMenuItem(Nt.EmptyEditorGroup, {
  command: {
    id: Ubs,
    title: D(3368, null),
    icon: yt.unlock
  },
  group: "navigation",
  order: 10,
  when: ft.and(zlt, kMe.toNegated())
}), Gi.appendMenuItem(Nt.EmptyEditorGroup, {
  command: {
    id: FXt,
    title: D(3369, null),
    icon: yt.lock,
    toggled: ft.true()
  },
  group: "navigation",
  order: 10,
  when: kMe
}), Gi.appendMenuItem(Nt.EmptyEditorGroup, {
  command: {
    id: Obs,
    title: D(3370, null),
    icon: yt.close
  },
  group: "navigation",
  order: 20,
  when: ft.or(zlt, XPn, mwb)
}), Gi.appendMenuItem(Nt.EmptyEditorGroupContext, {
  command: {
    id: wxt,
    title: D(3371, null)
  },
  group: "2_split",
  order: 10
}), Gi.appendMenuItem(Nt.EmptyEditorGroupContext, {
  command: {
    id: _ct,
    title: D(3372, null)
  },
  group: "2_split",
  order: 20
}), Gi.appendMenuItem(Nt.EmptyEditorGroupContext, {
  command: {
    id: Cxt,
    title: D(3373, null)
  },
  group: "2_split",
  order: 30
}), Gi.appendMenuItem(Nt.EmptyEditorGroupContext, {
  command: {
    id: bct,
    title: D(3374, null)
  },
  group: "2_split",
  order: 40
}), Gi.appendMenuItem(Nt.EmptyEditorGroupContext, {
  command: {
    id: kAl,
    title: D(3375, null)
  },
  group: "3_window",
  order: 10
}), Gi.appendMenuItem(Nt.EmptyEditorGroupContext, {
  command: {
    id: Bbs,
    title: D(3376, null),
    toggled: kMe
  },
  group: "4_lock",
  order: 10,
  when: zlt.toNegated()
}), Gi.appendMenuItem(Nt.EmptyEditorGroupContext, {
  command: {
    id: Obs,
    title: D(3377, null)
  },
  group: "4_lock",
  order: 20,
  when: ft.or(Mie, zlt, mwb)
}), Gi.appendMenuItem(Nt.EditorTabsBarContext, {
  command: {
    id: wxt,
    title: D(3378, null)
  },
  group: "2_split",
  order: 10
}), Gi.appendMenuItem(Nt.EditorTabsBarContext, {
  command: {
    id: _ct,
    title: D(3379, null)
  },
  group: "2_split",
  order: 20
}), Gi.appendMenuItem(Nt.EditorTabsBarContext, {
  command: {
    id: Cxt,
    title: D(3380, null)
  },
  group: "2_split",
  order: 30
}), Gi.appendMenuItem(Nt.EditorTabsBarContext, {
  command: {
    id: bct,
    title: D(3381, null)
  },
  group: "2_split",
  order: 40
}), Gi.appendMenuItem(Nt.EditorTabsBarContext, {
  command: {
    id: yAl,
    title: D(3382, null)
  },
  group: "3_window",
  order: 10,
  when: Ih.Scheme.isEqualTo("cursor-browser").negate()
}), Gi.appendMenuItem(Nt.EditorTabsBarContext, {
  command: {
    id: SAl,
    title: D(3383, null)
  },
  group: "3_window",
  order: 20,
  when: Ih.Scheme.isEqualTo("cursor-browser").negate()
}), Gi.appendMenuItem(Nt.EditorTabsBarContext, {
  submenu: Nt.EditorTabsBarShowTabsSubmenu,
  title: D(3384, null),
  group: "4_config",
  order: 10,
  when: Die.negate()
}), Gi.appendMenuItem(Nt.EditorTabsBarShowTabsSubmenu, {
  command: {
    id: qNl.ID,
    title: D(3385, null),
    toggled: ft.equals("config.workbench.editor.showTabs", "multiple")
  },
  group: "1_config",
  order: 10
}), Gi.appendMenuItem(Nt.EditorTabsBarShowTabsSubmenu, {
  command: {
    id: YNl.ID,
    title: D(3386, null),
    toggled: ft.equals("config.workbench.editor.showTabs", "single")
  },
  group: "1_config",
  order: 20
}), Gi.appendMenuItem(Nt.EditorTabsBarShowTabsSubmenu, {
  command: {
    id: $Nl.ID,
    title: D(3387, null),
    toggled: ft.equals("config.workbench.editor.showTabs", "none")
  },
  group: "1_config",
  order: 30
}), Gi.appendMenuItem(Nt.EditorTabsBarContext, {
  submenu: Nt.EditorTabsBarShowTabsZenModeSubmenu,
  title: D(3388, null),
  group: "4_config",
  order: 10,
  when: Die
}), Gi.appendMenuItem(Nt.EditorTabsBarShowTabsZenModeSubmenu, {
  command: {
    id: VNl.ID,
    title: D(3389, null),
    toggled: ft.equals("config.zenMode.showTabs", "multiple")
  },
  group: "1_config",
  order: 10
}), Gi.appendMenuItem(Nt.EditorTabsBarShowTabsZenModeSubmenu, {
  command: {
    id: QNl.ID,
    title: D(3390, null),
    toggled: ft.equals("config.zenMode.showTabs", "single")
  },
  group: "1_config",
  order: 20
}), Gi.appendMenuItem(Nt.EditorTabsBarShowTabsZenModeSubmenu, {
  command: {
    id: WNl.ID,
    title: D(3391, null),
    toggled: ft.equals("config.zenMode.showTabs", "none")
  },
  group: "1_config",
  order: 30
}), Gi.appendMenuItem(Nt.EditorTabsBarContext, {
  submenu: Nt.EditorActionsPositionSubmenu,
  title: D(3392, null),
  group: "4_config",
  order: 20
}), Gi.appendMenuItem(Nt.EditorActionsPositionSubmenu, {
  command: {
    id: tLl.ID,
    title: D(3393, null),
    toggled: ft.equals("config.workbench.editor.editorActionsLocation", "default")
  },
  group: "1_config",
  order: 10,
  when: ft.equals("config.workbench.editor.showTabs", "none").negate()
}), Gi.appendMenuItem(Nt.EditorActionsPositionSubmenu, {
  command: {
    id: JNl.ID,
    title: D(3394, null),
    toggled: ft.or(ft.equals("config.workbench.editor.editorActionsLocation", "titleBar"), ft.and(ft.equals("config.workbench.editor.showTabs", "none"), ft.equals("config.workbench.editor.editorActionsLocation", "default")))
  },
  group: "1_config",
  order: 20
}), Gi.appendMenuItem(Nt.EditorActionsPositionSubmenu, {
  command: {
    id: iLl.ID,
    title: D(3395, null),
    toggled: ft.equals("config.workbench.editor.editorActionsLocation", "hidden")
  },
  group: "1_config",
  order: 30
}), Gi.appendMenuItem(Nt.EditorTabsBarContext, {
  command: {
    id: oLl.ID,
    title: D(3396, null)
  },
  group: "9_configure",
  order: 10
}), Gi.appendMenuItem(Nt.EditorTitleContext, {
  command: {
    id: lye,
    title: D(3397, null)
  },
  group: "1_close",
  order: 10
}), Gi.appendMenuItem(Nt.EditorTitleContext, {
  command: {
    id: gDi,
    title: D(3398, null),
    precondition: fCl.notEqualsTo("1")
  },
  group: "1_close",
  order: 20
}), Gi.appendMenuItem(Nt.EditorTitleContext, {
  command: {
    id: Lbs,
    title: D(3399, null),
    precondition: ft.and(YPi.toNegated(), QYt.negate())
  },
  group: "1_close",
  order: 30,
  when: ZYt
}), Gi.appendMenuItem(Nt.EditorTitleContext, {
  command: {
    id: sDn,
    title: D(3400, null)
  },
  group: "1_close",
  order: 40
}), Gi.appendMenuItem(Nt.EditorTitleContext, {
  command: {
    id: Sxt,
    title: D(3401, null)
  },
  group: "1_close",
  order: 50
}), Gi.appendMenuItem(Nt.EditorTitleContext, {
  command: {
    id: vDi,
    title: D(3402, null)
  },
  group: "1_open",
  order: 10,
  when: LIt
}), Gi.appendMenuItem(Nt.EditorTitleContext, {
  command: {
    id: Fbs,
    title: D(3403, null),
    precondition: xgs.toNegated()
  },
  group: "3_preview",
  order: 10,
  when: ft.has("config.workbench.editor.enablePreview")
}), Gi.appendMenuItem(Nt.EditorTitleContext, {
  command: {
    id: jbs,
    title: D(3404, null)
  },
  group: "3_preview",
  order: 20,
  when: r9e.toNegated()
}), Gi.appendMenuItem(Nt.EditorTitleContext, {
  command: {
    id: kxt,
    title: D(3405, null)
  },
  group: "3_preview",
  order: 20,
  when: r9e
}), Gi.appendMenuItem(Nt.EditorTitleContext, {
  command: {
    id: wxt,
    title: D(3406, null)
  },
  group: "5_split",
  order: 10
}), Gi.appendMenuItem(Nt.EditorTitleContext, {
  command: {
    id: _ct,
    title: D(3407, null)
  },
  group: "5_split",
  order: 20
}), Gi.appendMenuItem(Nt.EditorTitleContext, {
  command: {
    id: Cxt,
    title: D(3408, null)
  },
  group: "5_split",
  order: 30
}), Gi.appendMenuItem(Nt.EditorTitleContext, {
  command: {
    id: bct,
    title: D(3409, null)
  },
  group: "5_split",
  order: 40
}), Gi.appendMenuItem(Nt.EditorTitleContext, {
  command: {
    id: $bs,
    title: D(3410, null),
    precondition: QYt.negate()
  },
  group: "6_split_in_group",
  order: 10,
  when: NIt
}), Gi.appendMenuItem(Nt.EditorTitleContext, {
  command: {
    id: Hbs,
    title: D(3411, null),
    precondition: QYt.negate()
  },
  group: "6_split_in_group",
  order: 10,
  when: ame
}), Gi.appendMenuItem(Nt.EditorTitleContext, {
  command: {
    id: yDi,
    title: D(3412, null)
  },
  group: "7_new_window",
  order: 10,
  when: ft.and(Ih.Scheme.isEqualTo(Mt.composer).negate(), Ih.Scheme.isEqualTo("cursor-browser").negate())
}), Gi.appendMenuItem(Nt.EditorTitleContext, {
  command: {
    id: Wbs,
    title: D(3413, null)
  },
  group: "7_new_window",
  order: 20,
  when: ft.and(Ih.Scheme.isEqualTo(Mt.composer).negate(), Ih.Scheme.isEqualTo("cursor-browser").negate())
}), Gi.appendMenuItem(Nt.EditorTitleContext, {
  submenu: Nt.EditorTitleContextShare,
  title: D(3414, null),
  group: "11_share",
  order: -1,
  when: QYt.negate()
}), Gi.appendMenuItem(Nt.EditorTitle, {
  command: {
    id: Abs,
    title: D(3415, null),
    toggled: ft.equals("config.diffEditor.renderSideBySide", !1)
  },
  group: "1_diff",
  order: 10,
  when: ft.has("isInDiffEditor")
}), Gi.appendMenuItem(Nt.EditorTitle, {
  command: {
    id: fAl,
    title: D(3416, null)
  },
  group: "3_open",
  order: 10
}), Gi.appendMenuItem(Nt.EditorTitle, {
  command: {
    id: Sxt,
    title: D(3417, null)
  },
  group: "5_close",
  order: 10
}), Gi.appendMenuItem(Nt.EditorTitle, {
  command: {
    id: sDn,
    title: D(3418, null)
  },
  group: "5_close",
  order: 20
}), Gi.appendMenuItem(Nt.EditorTitle, {
  command: {
    id: mAl,
    title: D(3419, null),
    toggled: ft.has("config.workbench.editor.enablePreview")
  },
  group: "7_settings",
  order: 10
}), Gi.appendMenuItem(Nt.EditorTitle, {
  command: {
    id: bDi,
    title: D(3420, null)
  },
  group: "8_group_operations",
  order: 5,
  when: ft.and(qlt.negate(), XPn)
}), Gi.appendMenuItem(Nt.EditorTitle, {
  command: {
    id: bDi,
    title: D(3421, null)
  },
  group: "8_group_operations",
  order: 5,
  when: ft.and(qlt)
}), Gi.appendMenuItem(Nt.EditorTitle, {
  command: {
    id: Bbs,
    title: D(3422, null),
    toggled: kMe
  },
  group: "8_group_operations",
  order: 10,
  when: ft.and(zlt.toNegated())
}), Gi.appendMenuItem(Nt.EditorTitle, {
  command: {
    id: lLl.ID,
    title: D(3423, null)
  },
  group: "9_configure",
  order: 10
}), Gi.appendMenuItem(Nt.EditorTitle, {
  command: {
    id: "workbench.action.openBrowserEditor",
    title: D(3424, null),
    icon: yt.globe
  },
  group: "0_global"
});
function z3e(t, e, n, i, r) {
  const s = {
    command: {
      id: t.id,
      title: t.title,
      icon: t.icon,
      toggled: t.toggled,
      precondition: r
    },
    group: "navigation",
    when: e,
    order: n
  };
  i && (s.alt = {
    id: i.id,
    title: i.title,
    icon: i.icon
  }), Gi.appendMenuItem(Nt.EditorTitle, s);
}
var Kjc = 1e5,
  MUn = 1e6;
z3e({
  id: _Di,
  title: D(3425, null),
  icon: yt.splitHorizontal
}, ft.and(ft.not("splitEditorsVertically"), ft.notEquals("activeEditor", "workbench.editor.composer"), Rgs.negate()), Kjc, {
  id: _ct,
  title: D(3426, null),
  icon: yt.splitVertical
}), z3e({
  id: _Di,
  title: D(3427, null),
  icon: yt.splitVertical
}, ft.and(ft.has("splitEditorsVertically"), ft.notEquals("activeEditor", "workbench.editor.composer"), Rgs.negate()), Kjc, {
  id: bct,
  title: D(3428, null),
  icon: yt.splitHorizontal
}), z3e({
  id: gAl,
  title: D(3429, null),
  icon: yt.editorLayout
}, ft.and(ame, ft.notEquals("activeEditor", "workbench.editor.composer")), Kjc - 1), z3e({
  id: lye,
  title: D(3430, null),
  icon: yt.close
}, ft.and(ZYt.toNegated(), KPn.toNegated(), r9e.toNegated()), MUn, {
  id: Sxt,
  title: D(3431, null),
  icon: yt.closeAll
}), z3e({
  id: lye,
  title: D(3432, null),
  icon: yt.closeDirty
}, ft.and(ZYt.toNegated(), KPn, r9e.toNegated()), MUn, {
  id: Sxt,
  title: D(3433, null),
  icon: yt.closeAll
}), z3e({
  id: kxt,
  title: D(3434, null),
  icon: yt.pinned
}, ft.and(ZYt.toNegated(), KPn.toNegated(), r9e), MUn, {
  id: lye,
  title: D(3435, null),
  icon: yt.close
}), z3e({
  id: kxt,
  title: D(3436, null),
  icon: yt.pinnedDirty
}, ft.and(ZYt.toNegated(), KPn, r9e), MUn, {
  id: lye,
  title: D(3437, null),
  icon: yt.close
}), z3e({
  id: Ubs,
  title: D(3438, null),
  icon: yt.unlock
}, ft.and(zlt, kMe.toNegated()), MUn - 1), z3e({
  id: FXt,
  title: D(3439, null),
  icon: yt.lock,
  toggled: ft.true()
}, kMe, MUn - 1);
var UzE = Xa("diff-editor-previous-change", yt.arrowUp, D(3440, null));
z3e({
  id: Pbs,
  title: D(3441, null),
  icon: UzE
}, FJ, 10, void 0, ui.hasChanges);
var jzE = Xa("diff-editor-next-change", yt.arrowDown, D(3442, null));
z3e({
  id: Rbs,
  title: D(3443, null),
  icon: jzE
}, FJ, 11, void 0, ui.hasChanges), z3e({
  id: Mbs,
  title: D(3444, null),
  icon: yt.arrowSwap
}, ft.and(FJ, Ags), 15, void 0, void 0);
var $zE = Xa("diff-editor-toggle-whitespace", yt.whitespace, D(3445, null));
Gi.appendMenuItem(Nt.EditorTitle, {
  command: {
    id: dAl,
    title: D(3446, null),
    icon: $zE,
    precondition: FJ,
    toggled: ft.equals("config.diffEditor.ignoreTrimWhitespace", !1)
  },
  group: "navigation",
  when: FJ,
  order: 20
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: Fbs,
    title: xt(3491, "Keep Editor"),
    category: Zi.View
  },
  when: ft.has("config.workbench.editor.enablePreview")
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: jbs,
    title: xt(3492, "Pin Editor"),
    category: Zi.View
  }
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: kxt,
    title: xt(3493, "Unpin Editor"),
    category: Zi.View
  }
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: lye,
    title: xt(3494, "Close Editor"),
    category: Zi.View
  }
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: pAl,
    title: xt(3495, "Close Pinned Editor"),
    category: Zi.View
  }
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: Sxt,
    title: xt(3496, "Close All Editors in Group"),
    category: Zi.View
  }
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: sDn,
    title: xt(3497, "Close Saved Editors in Group"),
    category: Zi.View
  }
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: gDi,
    title: xt(3498, "Close Other Editors in Group"),
    category: Zi.View
  }
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: Lbs,
    title: xt(3499, "Close Editors to the Right in Group"),
    category: Zi.View
  },
  when: YPi.toNegated()
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: Nbs,
    title: xt(3500, "Close Editor Group"),
    category: Zi.View
  },
  when: Mie
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: vDi,
    title: xt(3501, "Reopen Editor With..."),
    category: Zi.View
  },
  when: LIt
}), Gi.appendMenuItem(Nt.MenubarRecentMenu, {
  group: "1_editor",
  command: {
    id: O0b.ID,
    title: D(3447, null),
    precondition: ft.has("canReopenClosedEditor")
  },
  order: 1
}), Gi.appendMenuItem(Nt.MenubarRecentMenu, {
  group: "z_clear",
  command: {
    id: B0b.ID,
    title: D(3448, null)
  },
  order: 1
}), Gi.appendMenuItem(Nt.MenubarFileMenu, {
  title: D(3449, null),
  submenu: Nt.MenubarShare,
  group: "45_share",
  order: 1
}), Gi.appendMenuItem(Nt.MenubarViewMenu, {
  group: "2_appearance",
  title: D(3450, null),
  submenu: Nt.MenubarLayoutMenu,
  when: ft.notEquals(BA.key, !0),
  order: 2
}), Gi.appendMenuItem(Nt.MenubarLayoutMenu, {
  group: "1_split",
  command: {
    id: wxt,
    title: {
      ...xt(3502, "Split Up"),
      mnemonicTitle: D(3451, null)
    }
  },
  order: 1
}), Gi.appendMenuItem(Nt.MenubarLayoutMenu, {
  group: "1_split",
  command: {
    id: _ct,
    title: {
      ...xt(3503, "Split Down"),
      mnemonicTitle: D(3452, null)
    }
  },
  order: 2
}), Gi.appendMenuItem(Nt.MenubarLayoutMenu, {
  group: "1_split",
  command: {
    id: Cxt,
    title: {
      ...xt(3504, "Split Left"),
      mnemonicTitle: D(3453, null)
    }
  },
  order: 3
}), Gi.appendMenuItem(Nt.MenubarLayoutMenu, {
  group: "1_split",
  command: {
    id: bct,
    title: {
      ...xt(3505, "Split Right"),
      mnemonicTitle: D(3454, null)
    }
  },
  order: 4
}), Gi.appendMenuItem(Nt.MenubarLayoutMenu, {
  group: "2_split_in_group",
  command: {
    id: $bs,
    title: {
      ...xt(3506, "Split in Group"),
      mnemonicTitle: D(3455, null)
    }
  },
  when: NIt,
  order: 1
}), Gi.appendMenuItem(Nt.MenubarLayoutMenu, {
  group: "2_split_in_group",
  command: {
    id: Hbs,
    title: {
      ...xt(3507, "Join in Group"),
      mnemonicTitle: D(3456, null)
    }
  },
  when: ame,
  order: 1
}), Gi.appendMenuItem(Nt.MenubarLayoutMenu, {
  group: "3_new_window",
  command: {
    id: yDi,
    title: {
      ...xt(3508, "Move Editor into New Window"),
      mnemonicTitle: D(3457, null)
    }
  },
  order: 1
}), Gi.appendMenuItem(Nt.MenubarLayoutMenu, {
  group: "3_new_window",
  command: {
    id: Wbs,
    title: {
      ...xt(3509, "Copy Editor into New Window"),
      mnemonicTitle: D(3458, null)
    }
  },
  order: 2
}), Gi.appendMenuItem(Nt.MenubarLayoutMenu, {
  group: "4_layouts",
  command: {
    id: V0b.ID,
    title: {
      ...xt(3510, "Single"),
      mnemonicTitle: D(3459, null)
    }
  },
  order: 1
}), Gi.appendMenuItem(Nt.MenubarLayoutMenu, {
  group: "4_layouts",
  command: {
    id: Y0b.ID,
    title: {
      ...xt(3511, "Two Columns"),
      mnemonicTitle: D(3460, null)
    }
  },
  order: 3
}), Gi.appendMenuItem(Nt.MenubarLayoutMenu, {
  group: "4_layouts",
  command: {
    id: Q0b.ID,
    title: {
      ...xt(3512, "Three Columns"),
      mnemonicTitle: D(3461, null)
    }
  },
  order: 4
}), Gi.appendMenuItem(Nt.MenubarLayoutMenu, {
  group: "4_layouts",
  command: {
    id: J0b.ID,
    title: {
      ...xt(3513, "Two Rows"),
      mnemonicTitle: D(3462, null)
    }
  },
  order: 5
}), Gi.appendMenuItem(Nt.MenubarLayoutMenu, {
  group: "4_layouts",
  command: {
    id: twb.ID,
    title: {
      ...xt(3514, "Three Rows"),
      mnemonicTitle: D(3463, null)
    }
  },
  order: 6
}), Gi.appendMenuItem(Nt.MenubarLayoutMenu, {
  group: "4_layouts",
  command: {
    id: iwb.ID,
    title: {
      ...xt(3515, "Grid (2x2)"),
      mnemonicTitle: D(3464, null)
    }
  },
  order: 7
}), Gi.appendMenuItem(Nt.MenubarLayoutMenu, {
  group: "4_layouts",
  command: {
    id: awb.ID,
    title: {
      ...xt(3516, "Two Rows Right"),
      mnemonicTitle: D(3465, null)
    }
  },
  order: 8
}), Gi.appendMenuItem(Nt.MenubarLayoutMenu, {
  group: "4_layouts",
  command: {
    id: swb.ID,
    title: {
      ...xt(3517, "Two Columns Bottom"),
      mnemonicTitle: D(3466, null)
    }
  },
  order: 9
}), Gi.appendMenuItem(Nt.MenubarGoMenu, {
  group: "1_history_nav",
  command: {
    id: "workbench.action.navigateToLastEditLocation",
    title: D(3467, null),
    precondition: ft.has("canNavigateToLastEditLocation")
  },
  order: 3
}), Gi.appendMenuItem(Nt.MenubarSwitchEditorMenu, {
  group: "1_sideBySide",
  command: {
    id: vAl,
    title: D(3468, null)
  },
  when: ft.or(ame, FJ),
  order: 1
}), Gi.appendMenuItem(Nt.MenubarSwitchEditorMenu, {
  group: "1_sideBySide",
  command: {
    id: _Al,
    title: D(3469, null)
  },
  when: ft.or(ame, FJ),
  order: 2
}), Gi.appendMenuItem(Nt.MenubarSwitchEditorMenu, {
  group: "2_any",
  command: {
    id: "workbench.action.nextEditor",
    title: D(3470, null)
  },
  order: 1
}), Gi.appendMenuItem(Nt.MenubarSwitchEditorMenu, {
  group: "2_any",
  command: {
    id: "workbench.action.previousEditor",
    title: D(3471, null)
  },
  order: 2
}), Gi.appendMenuItem(Nt.MenubarSwitchEditorMenu, {
  group: "3_any_used",
  command: {
    id: "workbench.action.openNextRecentlyUsedEditor",
    title: D(3472, null)
  },
  order: 1
}), Gi.appendMenuItem(Nt.MenubarSwitchEditorMenu, {
  group: "3_any_used",
  command: {
    id: "workbench.action.openPreviousRecentlyUsedEditor",
    title: D(3473, null)
  },
  order: 2
}), Gi.appendMenuItem(Nt.MenubarSwitchEditorMenu, {
  group: "4_group",
  command: {
    id: "workbench.action.nextEditorInGroup",
    title: D(3474, null)
  },
  order: 1
}), Gi.appendMenuItem(Nt.MenubarSwitchEditorMenu, {
  group: "4_group",
  command: {
    id: "workbench.action.previousEditorInGroup",
    title: D(3475, null)
  },
  order: 2
}), Gi.appendMenuItem(Nt.MenubarSwitchEditorMenu, {
  group: "5_group_used",
  command: {
    id: "workbench.action.openNextRecentlyUsedEditorInGroup",
    title: D(3476, null)
  },
  order: 1
}), Gi.appendMenuItem(Nt.MenubarSwitchEditorMenu, {
  group: "5_group_used",
  command: {
    id: "workbench.action.openPreviousRecentlyUsedEditorInGroup",
    title: D(3477, null)
  },
  order: 2
}), Gi.appendMenuItem(Nt.MenubarGoMenu, {
  group: "2_editor_nav",
  title: D(3478, null),
  submenu: Nt.MenubarSwitchEditorMenu,
  order: 1
}), Gi.appendMenuItem(Nt.MenubarSwitchGroupMenu, {
  group: "1_focus_index",
  command: {
    id: "workbench.action.focusFirstEditorGroup",
    title: D(3479, null)
  },
  order: 1
}), Gi.appendMenuItem(Nt.MenubarSwitchGroupMenu, {
  group: "1_focus_index",
  command: {
    id: "workbench.action.focusSecondEditorGroup",
    title: D(3480, null)
  },
  order: 2
}), Gi.appendMenuItem(Nt.MenubarSwitchGroupMenu, {
  group: "1_focus_index",
  command: {
    id: "workbench.action.focusThirdEditorGroup",
    title: D(3481, null),
    precondition: Mie
  },
  order: 3
}), Gi.appendMenuItem(Nt.MenubarSwitchGroupMenu, {
  group: "1_focus_index",
  command: {
    id: "workbench.action.focusFourthEditorGroup",
    title: D(3482, null),
    precondition: Mie
  },
  order: 4
}), Gi.appendMenuItem(Nt.MenubarSwitchGroupMenu, {
  group: "1_focus_index",
  command: {
    id: "workbench.action.focusFifthEditorGroup",
    title: D(3483, null),
    precondition: Mie
  },
  order: 5
}), Gi.appendMenuItem(Nt.MenubarSwitchGroupMenu, {
  group: "2_next_prev",
  command: {
    id: "workbench.action.focusNextGroup",
    title: D(3484, null),
    precondition: Mie
  },
  order: 1
}), Gi.appendMenuItem(Nt.MenubarSwitchGroupMenu, {
  group: "2_next_prev",
  command: {
    id: "workbench.action.focusPreviousGroup",
    title: D(3485, null),
    precondition: Mie
  },
  order: 2
}), Gi.appendMenuItem(Nt.MenubarSwitchGroupMenu, {
  group: "3_directional",
  command: {
    id: "workbench.action.focusLeftGroup",
    title: D(3486, null),
    precondition: Mie
  },
  order: 1
}), Gi.appendMenuItem(Nt.MenubarSwitchGroupMenu, {
  group: "3_directional",
  command: {
    id: "workbench.action.focusRightGroup",
    title: D(3487, null),
    precondition: Mie
  },
  order: 2
}), Gi.appendMenuItem(Nt.MenubarSwitchGroupMenu, {
  group: "3_directional",
  command: {
    id: "workbench.action.focusAboveGroup",
    title: D(3488, null),
    precondition: Mie
  },
  order: 3
}), Gi.appendMenuItem(Nt.MenubarSwitchGroupMenu, {
  group: "3_directional",
  command: {
    id: "workbench.action.focusBelowGroup",
    title: D(3489, null),
    precondition: Mie
  },
  order: 4
}), Gi.appendMenuItem(Nt.MenubarGoMenu, {
  group: "2_editor_nav",
  title: D(3490, null),
  submenu: Nt.MenubarSwitchGroupMenu,
  order: 2
}), KhE(mZo), E(), ss(), E(), ba(), Lt(), Wm(), ss(), Nd();