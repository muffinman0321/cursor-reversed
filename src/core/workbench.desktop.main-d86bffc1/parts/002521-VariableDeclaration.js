var Jot = vn("textEditorService"),
  Uia = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.untitledTextEditorService = e, this.instantiationService = t, this.uriIdentityService = n, this.fileService = i, this.editorResolverService = r, this.editorInputCache = new $c(), this.fileEditorFactory = yn.as(Bh.EditorFactory).getFileEditorFactory(), this.registerDefaultEditor();
    }
    registerDefaultEditor() {
      this._register(this.editorResolverService.registerEditor("*", {
        id: yS.id,
        label: yS.displayName,
        detail: yS.providerDisplayName,
        priority: _b.builtin
      }, {}, {
        createEditorInput: e => ({
          editor: this.createTextEditor(e)
        }),
        createUntitledEditorInput: e => ({
          editor: this.createTextEditor(e)
        }),
        createDiffEditorInput: e => ({
          editor: this.createTextEditor(e)
        })
      }));
    }
    async resolveTextEditor(e) {
      return this.createTextEditor(e);
    }
    createTextEditor(e) {
      if ($ve(e)) return this.createTextEditor(e.result);
      if (VV(e)) {
        const i = this.createTextEditor(e.original),
          r = this.createTextEditor(e.modified);
        return this.instantiationService.createInstance(rI, e.label, e.description, i, r, void 0);
      }
      if (C0e(e)) {
        const i = this.createTextEditor(e.primary),
          r = this.createTextEditor(e.secondary);
        return this.instantiationService.createInstance(wk, e.label, e.description, r, i);
      }
      const t = e;
      if (t.forceUntitled || !t.resource || t.resource.scheme === ft.untitled) {
        const i = {
          languageId: t.languageId,
          initialValue: t.contents,
          encoding: t.encoding
        };
        let r;
        return t.resource?.scheme === ft.untitled ? r = this.untitledTextEditorService.create({
          untitledResource: t.resource,
          ...i
        }) : r = this.untitledTextEditorService.create({
          associatedResource: t.resource,
          ...i
        }), this.createOrGetCached(r.resource, () => this.instantiationService.createInstance(q8, r));
      }
      const n = e;
      if (n.resource instanceof Ae) {
        const i = n.label || _o(n.resource),
          r = n.resource,
          s = this.uriIdentityService.asCanonicalUri(r);
        return this.createOrGetCached(s, () => n.forceFile || this.fileService.hasProvider(s) ? this.fileEditorFactory.createFileEditor(s, r, n.label, n.description, n.encoding, n.languageId, n.contents, this.instantiationService) : this.instantiationService.createInstance(Oye, s, n.label, n.description, n.languageId, n.contents), o => {
          o instanceof q8 || (o instanceof Oye ? (i && o.setName(i), n.description && o.setDescription(n.description), n.languageId && o.setPreferredLanguageId(n.languageId), typeof n.contents == "string" && o.setPreferredContents(n.contents)) : (o.setPreferredResource(r), n.label && o.setPreferredName(n.label), n.description && o.setPreferredDescription(n.description), n.encoding && o.setPreferredEncoding(n.encoding), n.languageId && o.setPreferredLanguageId(n.languageId), typeof n.contents == "string" && o.setPreferredContents(n.contents)));
        });
      }
      throw new Error(`ITextEditorService: Unable to create texteditor from ${JSON.stringify(e)}`);
    }
    createOrGetCached(e, t, n) {
      let i = this.editorInputCache.get(e);
      return i ? (n?.(i), i) : (i = t(), this.editorInputCache.set(e, i), It.once(i.onWillDispose)(() => this.editorInputCache.delete(e)), i);
    }
  };
Uia = re([C(0, Qrt), C(1, wt), C(2, xa), C(3, Mi), C(4, Vx)], Uia), un(Jot, Uia, 0), Ui(), jT(), jr(), aE(), Tu(), PEt(), jXt(), I(), Ct(), nt(), Mn(), we(), $i();
var ome = vn("workingCopyEditorService"),
  $ia = class extends Ee {
    constructor(e) {
      super(), this.editorService = e, this._onDidRegisterHandler = this._register(new be()), this.onDidRegisterHandler = this._onDidRegisterHandler.event, this.handlers = new Set();
    }
    registerHandler(e) {
      return this.handlers.add(e), this._onDidRegisterHandler.fire(e), en(() => this.handlers.delete(e));
    }
    findEditor(e) {
      for (const t of this.editorService.getEditors(0)) if (this.isOpen(e, t.editor)) return t;
    }
    isOpen(e, t) {
      for (const n of this.handlers) if (n.isOpen(e, t)) return !0;
      return !1;
    }
  };
$ia = re([C(0, hn)], $ia), un(ome, $ia, 1), OEt();
var Hia = class {
  constructor(e, t, n) {
    this.filesConfigurationService = e, this.environmentService = t, this.pathService = n;
  }
  canSerialize(e) {
    return this.filesConfigurationService.isHotExitEnabled && !e.isDisposed();
  }
  serialize(e) {
    if (!this.canSerialize(e)) return;
    const t = e;
    let n = t.resource;
    t.hasAssociatedFilePath && (n = rN(n, this.environmentService.remoteAuthority, this.pathService.defaultUriScheme));
    let i;
    const r = t.getLanguageId();
    (r !== ky || t.hasLanguageSetExplicitly) && (i = r);
    const s = {
      resourceJSON: n.toJSON(),
      modeId: i,
      encoding: t.getEncoding()
    };
    return JSON.stringify(s);
  }
  deserialize(e, t) {
    return e.invokeFunction(n => {
      const i = JSON.parse(t),
        r = Ae.revive(i.resourceJSON),
        s = i.modeId,
        o = i.encoding;
      return n.get(Jot).createTextEditor({
        resource: r,
        languageId: s,
        encoding: o,
        forceUntitled: !0
      });
    });
  }
};
Hia = re([C(0, Zw), C(1, nr), C(2, ql)], Hia);
var gjn = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.environmentService = t, this.pathService = n, this.textEditorService = i, this.untitledTextEditorService = r, this._register(e.registerHandler(this));
  }
  handles(e) {
    return e.resource.scheme === ft.untitled && e.typeId === Yrt;
  }
  isOpen(e, t) {
    return this.handles(e) ? t instanceof q8 && xc(e.resource, t.resource) : !1;
  }
  createEditor(e) {
    let t;
    return this.untitledTextEditorService.isUntitledWithAssociatedResource(e.resource) ? t = rN(e.resource, this.environmentService.remoteAuthority, this.pathService.defaultUriScheme) : t = e.resource, this.textEditorService.createTextEditor({
      resource: t,
      forceUntitled: !0
    });
  }
};
gjn.ID = "workbench.contrib.untitledTextEditorWorkingCopyEditorHandler", gjn = re([C(0, ome), C(1, nr), C(2, ql), C(3, Jot), C(4, Qrt)], gjn), I(), ut(), pr(), we(), _h(), Ux(), qx(), mc(), br(), Ct(), jr(), Wi();
var wSe = class extends Ee {
  constructor(e, t, n) {
    super(), this.editorResolverService = e, this.environmentService = n, this.configurationRegistry = yn.as(gu.Configuration), (async () => (await t.whenInstalledExtensionsRegistered(), !this._store.isDisposed && (this.updateDynamicEditorConfigurations(), this.registerListeners())))();
  }
  registerListeners() {
    this._register(It.debounce(this.editorResolverService.onDidChangeEditorRegistrations, (e, t) => t)(() => this.updateDynamicEditorConfigurations()));
  }
  updateDynamicEditorConfigurations() {
    const e = [...this.editorResolverService.getEditors(), ...wSe.AUTO_LOCK_EXTRA_EDITORS].filter(c => !wSe.AUTO_LOCK_REMOVE_EDITORS.has(c.id)),
      t = this.editorResolverService.getEditors().filter(c => c.priority !== _b.exclusive).map(c => c.id),
      n = Object.create(null);
    for (const c of e) n[c.id] = {
      type: "boolean",
      default: wSe.AUTO_LOCK_DEFAULT_ENABLED.has(c.id),
      description: c.label
    };
    const i = Object.create(null);
    for (const c of e) i[c.id] = wSe.AUTO_LOCK_DEFAULT_ENABLED.has(c.id);
    const r = this.autoLockConfigurationNode;
    this.autoLockConfigurationNode = {
      ...lz,
      properties: {
        "workbench.editor.autoLockGroups": {
          type: "object",
          description: k(3672, null),
          properties: n,
          default: i,
          additionalProperties: !1
        }
      }
    };
    const s = this.defaultBinaryEditorConfigurationNode;
    this.defaultBinaryEditorConfigurationNode = {
      ...lz,
      properties: {
        "workbench.editor.defaultBinaryEditor": {
          type: "string",
          default: "",
          enum: [...t, ""],
          description: k(3673, null)
        }
      }
    };
    const o = this.editorAssociationsConfigurationNode;
    this.editorAssociationsConfigurationNode = {
      ...lz,
      properties: {
        "workbench.editorAssociations": {
          type: "object",
          markdownDescription: k(3674, null),
          patternProperties: {
            ".*": {
              type: "string",
              enum: t
            }
          }
        }
      }
    };
    const a = this.editorLargeFileConfirmationConfigurationNode;
    this.editorLargeFileConfirmationConfigurationNode = {
      ...lz,
      properties: {
        "workbench.editorLargeFileConfirmation": {
          type: "number",
          default: Djc(this.environmentService.remoteAuthority) / zT.MB,
          minimum: 1,
          scope: 5,
          markdownDescription: k(3675, null)
        }
      }
    }, this.configurationRegistry.updateConfigurations({
      add: [this.autoLockConfigurationNode, this.defaultBinaryEditorConfigurationNode, this.editorAssociationsConfigurationNode, this.editorLargeFileConfirmationConfigurationNode],
      remove: id([r, s, o, a])
    });
  }
};
wSe.ID = "workbench.contrib.dynamicEditorConfigurations", wSe.AUTO_LOCK_DEFAULT_ENABLED = new Set(["terminalEditor", "mainThreadWebview-browserPreview", "workbench.editor.chatSession"]), wSe.AUTO_LOCK_EXTRA_EDITORS = [{
  id: "workbench.input.interactive",
  label: k(3669, null),
  priority: _b.builtin
}, {
  id: "mainThreadWebview-markdown.preview",
  label: k(3670, null),
  priority: _b.builtin
}, {
  id: "mainThreadWebview-browserPreview",
  label: k(3671, null),
  priority: _b.builtin
}], wSe.AUTO_LOCK_REMOVE_EDITORS = new Set(["vscode-interactive-input", "interactive", "vscode.markdown.preview.editor"]), wSe = re([C(0, Vx), C(1, Ua), C(2, nr)], wSe), wd(), $ft(), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(oen, oen.ID, k(3358, null)), [new uc(q8), new uc(Oye)]), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(XEe, XEe.ID, k(3359, null)), [new uc(rI)]), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(Yot, Yot.ID, k(3360, null)), [new uc(rI)]), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(y9, y9.ID, k(3361, null)), [new uc(wk)]), yn.as(Bh.EditorFactory).registerEditorSerializer(q8.ID, Hia), yn.as(Bh.EditorFactory).registerEditorSerializer(wk.ID, pJh), yn.as(Bh.EditorFactory).registerEditorSerializer(rI.ID, Orp), ls(mjn.ID, mjn, ds.BlockRestore), ls(hjn.ID, hjn, ds.BlockRestore), ls(gjn.ID, gjn, ds.BlockRestore), ls(wSe.ID, wSe, ds.BlockRestore), vp(len.ID, len, 1);
var Wia = yn.as(aH.Quickaccess),
  tSr = "inEditorsPicker",
  yzp = he.and(eae, he.has(tSr)),
  Szp = he.equals(tNe, !0);
Wia.registerQuickAccessProvider({
  ctor: jTe,
  prefix: jTe.PREFIX,
  contextKey: tSr,
  placeholder: k(3362, null),
  helpEntries: [{
    description: k(3363, null),
    commandId: Kqp.ID
  }]
}), Wia.registerQuickAccessProvider({
  ctor: Bnt,
  prefix: Bnt.PREFIX,
  contextKey: tSr,
  placeholder: k(3364, null),
  helpEntries: [{
    description: k(3365, null),
    commandId: Xqp.ID
  }]
}), Wia.registerQuickAccessProvider({
  ctor: VTe,
  prefix: VTe.PREFIX,
  contextKey: tSr,
  placeholder: k(3366, null),
  helpEntries: [{
    description: k(3367, null),
    commandId: Qqp.ID
  }]
}), Ye(KPy), Ye(YPy), Ye(XPy), Ye(Zot), Ye(Qot), Ye(DLy), Ye(PLy), Ye(LLy), Ye(NLy), Ye(OLy), Ye(FLy), Ye(QLy), Ye(JLy), Ye(eNy), Ye(tNy), Ye(jqp), Ye(qqp), Ye(Xqp), Ye(Qqp), Ye(Kqp), Ye(Pia), Ye(gLy), Ye(mLy), Ye(fLy), Ye(vLy), Ye(pLy), Ye(ZPy), Ye(QPy), Ye(JPy), Ye(eLy), Ye(Uqp), Ye($qp), Ye(tLy), Ye(nLy), Ye(iLy), Ye(xLy), Ye(ALy), Ye(RLy), Ye(MLy), Ye(ELy), Ye(ILy), Ye(iNy), Ye(rNy), Ye(_Ly), Ye(bLy), Ye(yLy), Ye(SLy), Ye(kLy), Ye(wLy), Ye(CLy), Ye(TLy), Ye(sNy), Ye(oNy), Ye(dNy), Ye(hNy), Ye(lNy), Ye(uNy), Ye(aNy), Ye(cNy), Ye(pNy), Ye(mNy), Ye(_Ny), Ye(bNy), Ye(Oia), Ye(vNy), Ye(gNy), Ye(fNy), Ye(rLy), Ye(sLy), Ye(oLy), Ye(cLy), Ye(aLy), Ye(lLy), Ye(uLy), Ye(dLy), Ye(hLy), Ye(yNy), Ye(SNy), Ye(kNy), Ye(wNy), Ye(BLy), Ye(ULy), Ye($Ly), Ye(HLy), Ye(WLy), Ye(GLy), Ye(jLy), Ye(VLy), Ye(qLy), Ye(nNy), Ye(tzp), Ye(izp), Ye(szp), Ye(azp), Ye(lzp), Ye(dzp), Ye(gzp), Ye(pzp), Ye(CNy), Ye(TNy), Ye(zLy), Ye(KLy), Ye(YLy), Ye(XLy), Ye(ZLy), Ye(ENy), Ye(INy), Ye(xNy), Ye(ANy), Ye(RNy), Ye(MNy);
var kzp = "workbench.action.quickOpenNavigateNextInEditorPicker";
rs.registerCommandAndKeybindingRule({
  id: kzp,
  weight: 250,
  handler: tye(kzp, !0),
  when: yzp,
  primary: Me.CtrlCmd | ve.Tab,
  mac: {
    primary: Me.WinCtrl | ve.Tab
  }
});
var wzp = "workbench.action.quickOpenNavigatePreviousInEditorPicker";
rs.registerCommandAndKeybindingRule({
  id: wzp,
  weight: 250,
  handler: tye(wzp, !1),
  when: yzp,
  primary: Me.CtrlCmd | Me.Shift | ve.Tab,
  mac: {
    primary: Me.WinCtrl | Me.Shift | ve.Tab
  }
}), $q_(), Di && (Fn.appendMenuItem(Le.TouchBarContext, {
  command: {
    id: Qot.ID,
    title: Qot.LABEL,
    icon: {
      dark: $d.asFileUri("vs/workbench/browser/parts/editor/media/back-tb.png")
    }
  },
  group: "navigation",
  order: 0
}), Fn.appendMenuItem(Le.TouchBarContext, {
  command: {
    id: Zot.ID,
    title: Zot.LABEL,
    icon: {
      dark: $d.asFileUri("vs/workbench/browser/parts/editor/media/forward-tb.png")
    }
  },
  group: "navigation",
  order: 1
})), Fn.appendMenuItem(Le.EmptyEditorGroup, {
  command: {
    id: Yur,
    title: k(3368, null),
    icon: Oe.unlock
  },
  group: "navigation",
  order: 10,
  when: he.and(H$e, Iye.toNegated())
}), Fn.appendMenuItem(Le.EmptyEditorGroup, {
  command: {
    id: FEt,
    title: k(3369, null),
    icon: Oe.lock,
    toggled: he.true()
  },
  group: "navigation",
  order: 10,
  when: Iye
}), Fn.appendMenuItem(Le.EmptyEditorGroup, {
  command: {
    id: qur,
    title: k(3370, null),
    icon: Oe.close
  },
  group: "navigation",
  order: 20,
  when: he.or(H$e, jYt, Szp)
}), Fn.appendMenuItem(Le.EmptyEditorGroupContext, {
  command: {
    id: tst,
    title: k(3371, null)
  },
  group: "2_split",
  order: 10
}), Fn.appendMenuItem(Le.EmptyEditorGroupContext, {
  command: {
    id: mHe,
    title: k(3372, null)
  },
  group: "2_split",
  order: 20
}), Fn.appendMenuItem(Le.EmptyEditorGroupContext, {
  command: {
    id: nst,
    title: k(3373, null)
  },
  group: "2_split",
  order: 30
}), Fn.appendMenuItem(Le.EmptyEditorGroupContext, {
  command: {
    id: gHe,
    title: k(3374, null)
  },
  group: "2_split",
  order: 40
}), Fn.appendMenuItem(Le.EmptyEditorGroupContext, {
  command: {
    id: D4o,
    title: k(3375, null)
  },
  group: "3_window",
  order: 10
}), Fn.appendMenuItem(Le.EmptyEditorGroupContext, {
  command: {
    id: Kur,
    title: k(3376, null),
    toggled: Iye
  },
  group: "4_lock",
  order: 10,
  when: H$e.toNegated()
}), Fn.appendMenuItem(Le.EmptyEditorGroupContext, {
  command: {
    id: qur,
    title: k(3377, null)
  },
  group: "4_lock",
  order: 20,
  when: he.or(oj, H$e, Szp)
}), Fn.appendMenuItem(Le.EditorTabsBarContext, {
  command: {
    id: tst,
    title: k(3378, null)
  },
  group: "2_split",
  order: 10
}), Fn.appendMenuItem(Le.EditorTabsBarContext, {
  command: {
    id: mHe,
    title: k(3379, null)
  },
  group: "2_split",
  order: 20
}), Fn.appendMenuItem(Le.EditorTabsBarContext, {
  command: {
    id: nst,
    title: k(3380, null)
  },
  group: "2_split",
  order: 30
}), Fn.appendMenuItem(Le.EditorTabsBarContext, {
  command: {
    id: gHe,
    title: k(3381, null)
  },
  group: "2_split",
  order: 40
}), Fn.appendMenuItem(Le.EditorTabsBarContext, {
  command: {
    id: R4o,
    title: k(3382, null)
  },
  group: "3_window",
  order: 10,
  when: Ru.Scheme.isEqualTo("cursor-browser").negate()
}), Fn.appendMenuItem(Le.EditorTabsBarContext, {
  command: {
    id: M4o,
    title: k(3383, null)
  },
  group: "3_window",
  order: 20,
  when: Ru.Scheme.isEqualTo("cursor-browser").negate()
}), Fn.appendMenuItem(Le.EditorTabsBarContext, {
  submenu: Le.EditorTabsBarShowTabsSubmenu,
  title: k(3384, null),
  group: "4_config",
  order: 10,
  when: Tz.negate()
}), Fn.appendMenuItem(Le.EditorTabsBarShowTabsSubmenu, {
  command: {
    id: Njp.ID,
    title: k(3385, null),
    toggled: he.equals("config.workbench.editor.showTabs", "multiple")
  },
  group: "1_config",
  order: 10
}), Fn.appendMenuItem(Le.EditorTabsBarShowTabsSubmenu, {
  command: {
    id: Ujp.ID,
    title: k(3386, null),
    toggled: he.equals("config.workbench.editor.showTabs", "single")
  },
  group: "1_config",
  order: 20
}), Fn.appendMenuItem(Le.EditorTabsBarShowTabsSubmenu, {
  command: {
    id: Mjp.ID,
    title: k(3387, null),
    toggled: he.equals("config.workbench.editor.showTabs", "none")
  },
  group: "1_config",
  order: 30
}), Fn.appendMenuItem(Le.EditorTabsBarContext, {
  submenu: Le.EditorTabsBarShowTabsZenModeSubmenu,
  title: k(3388, null),
  group: "4_config",
  order: 10,
  when: Tz
}), Fn.appendMenuItem(Le.EditorTabsBarShowTabsZenModeSubmenu, {
  command: {
    id: Fjp.ID,
    title: k(3389, null),
    toggled: he.equals("config.zenMode.showTabs", "multiple")
  },
  group: "1_config",
  order: 10
}), Fn.appendMenuItem(Le.EditorTabsBarShowTabsZenModeSubmenu, {
  command: {
    id: Hjp.ID,
    title: k(3390, null),
    toggled: he.equals("config.zenMode.showTabs", "single")
  },
  group: "1_config",
  order: 20
}), Fn.appendMenuItem(Le.EditorTabsBarShowTabsZenModeSubmenu, {
  command: {
    id: Pjp.ID,
    title: k(3391, null),
    toggled: he.equals("config.zenMode.showTabs", "none")
  },
  group: "1_config",
  order: 30
}), Fn.appendMenuItem(Le.EditorTabsBarContext, {
  submenu: Le.EditorActionsPositionSubmenu,
  title: k(3392, null),
  group: "4_config",
  order: 20
}), Fn.appendMenuItem(Le.EditorActionsPositionSubmenu, {
  command: {
    id: Vjp.ID,
    title: k(3393, null),
    toggled: he.equals("config.workbench.editor.editorActionsLocation", "default")
  },
  group: "1_config",
  order: 10,
  when: he.equals("config.workbench.editor.showTabs", "none").negate()
}), Fn.appendMenuItem(Le.EditorActionsPositionSubmenu, {
  command: {
    id: Gjp.ID,
    title: k(3394, null),
    toggled: he.or(he.equals("config.workbench.editor.editorActionsLocation", "titleBar"), he.and(he.equals("config.workbench.editor.showTabs", "none"), he.equals("config.workbench.editor.editorActionsLocation", "default")))
  },
  group: "1_config",
  order: 20
}), Fn.appendMenuItem(Le.EditorActionsPositionSubmenu, {
  command: {
    id: zjp.ID,
    title: k(3395, null),
    toggled: he.equals("config.workbench.editor.editorActionsLocation", "hidden")
  },
  group: "1_config",
  order: 30
}), Fn.appendMenuItem(Le.EditorTabsBarContext, {
  command: {
    id: Xjp.ID,
    title: k(3396, null)
  },
  group: "9_configure",
  order: 10
}), Fn.appendMenuItem(Le.EditorTitleContext, {
  command: {
    id: Iae,
    title: k(3397, null)
  },
  group: "1_close",
  order: 10
}), Fn.appendMenuItem(Le.EditorTitleContext, {
  command: {
    id: P8n,
    title: k(3398, null),
    precondition: BBo.notEqualsTo("1")
  },
  group: "1_close",
  order: 20
}), Fn.appendMenuItem(Le.EditorTitleContext, {
  command: {
    id: Vur,
    title: k(3399, null),
    precondition: he.and(DUn.toNegated(), tEt.negate())
  },
  group: "1_close",
  order: 30,
  when: nEt
}), Fn.appendMenuItem(Le.EditorTitleContext, {
  command: {
    id: KXt,
    title: k(3400, null)
  },
  group: "1_close",
  order: 40
}), Fn.appendMenuItem(Le.EditorTitleContext, {
  command: {
    id: Jrt,
    title: k(3401, null)
  },
  group: "1_close",
  order: 50
}), Fn.appendMenuItem(Le.EditorTitleContext, {
  command: {
    id: L8n,
    title: k(3402, null)
  },
  group: "1_open",
  order: 10,
  when: krt
}), Fn.appendMenuItem(Le.EditorTitleContext, {
  command: {
    id: zur,
    title: k(3403, null),
    precondition: wcr.toNegated()
  },
  group: "3_preview",
  order: 10,
  when: he.has("config.workbench.editor.enablePreview")
}), Fn.appendMenuItem(Le.EditorTitleContext, {
  command: {
    id: Xur,
    title: k(3404, null)
  },
  group: "3_preview",
  order: 20,
  when: FEe.toNegated()
}), Fn.appendMenuItem(Le.EditorTitleContext, {
  command: {
    id: est,
    title: k(3405, null)
  },
  group: "3_preview",
  order: 20,
  when: FEe
}), Fn.appendMenuItem(Le.EditorTitleContext, {
  command: {
    id: tst,
    title: k(3406, null)
  },
  group: "5_split",
  order: 10
}), Fn.appendMenuItem(Le.EditorTitleContext, {
  command: {
    id: mHe,
    title: k(3407, null)
  },
  group: "5_split",
  order: 20
}), Fn.appendMenuItem(Le.EditorTitleContext, {
  command: {
    id: nst,
    title: k(3408, null)
  },
  group: "5_split",
  order: 30
}), Fn.appendMenuItem(Le.EditorTitleContext, {
  command: {
    id: gHe,
    title: k(3409, null)
  },
  group: "5_split",
  order: 40
}), Fn.appendMenuItem(Le.EditorTitleContext, {
  command: {
    id: Zur,
    title: k(3410, null),
    precondition: tEt.negate()
  },
  group: "6_split_in_group",
  order: 10,
  when: Srt
}), Fn.appendMenuItem(Le.EditorTitleContext, {
  command: {
    id: Qur,
    title: k(3411, null),
    precondition: tEt.negate()
  },
  group: "6_split_in_group",
  order: 10,
  when: une
}), Fn.appendMenuItem(Le.EditorTitleContext, {
  command: {
    id: F8n,
    title: k(3412, null)
  },
  group: "7_new_window",
  order: 10,
  when: he.and(Ru.Scheme.isEqualTo(ft.composer).negate(), Ru.Scheme.isEqualTo("cursor-browser").negate())
}), Fn.appendMenuItem(Le.EditorTitleContext, {
  command: {
    id: Jur,
    title: k(3413, null)
  },
  group: "7_new_window",
  order: 20,
  when: he.and(Ru.Scheme.isEqualTo(ft.composer).negate(), Ru.Scheme.isEqualTo("cursor-browser").negate())
}), Fn.appendMenuItem(Le.EditorTitleContext, {
  submenu: Le.EditorTitleContextShare,
  title: k(3414, null),
  group: "11_share",
  order: -1,
  when: tEt.negate()
}), Fn.appendMenuItem(Le.EditorTitle, {
  command: {
    id: Uur,
    title: k(3415, null),
    toggled: he.equals("config.diffEditor.renderSideBySide", !1)
  },
  group: "1_diff",
  order: 10,
  when: he.has("isInDiffEditor")
}), Fn.appendMenuItem(Le.EditorTitle, {
  command: {
    id: T4o,
    title: k(3416, null)
  },
  group: "3_open",
  order: 10
}), Fn.appendMenuItem(Le.EditorTitle, {
  command: {
    id: Jrt,
    title: k(3417, null)
  },
  group: "5_close",
  order: 10
}), Fn.appendMenuItem(Le.EditorTitle, {
  command: {
    id: KXt,
    title: k(3418, null)
  },
  group: "5_close",
  order: 20
}), Fn.appendMenuItem(Le.EditorTitle, {
  command: {
    id: C4o,
    title: k(3419, null),
    toggled: he.has("config.workbench.editor.enablePreview")
  },
  group: "7_settings",
  order: 10
}), Fn.appendMenuItem(Le.EditorTitle, {
  command: {
    id: O8n,
    title: k(3420, null)
  },
  group: "8_group_operations",
  order: 5,
  when: he.and($$e.negate(), jYt)
}), Fn.appendMenuItem(Le.EditorTitle, {
  command: {
    id: O8n,
    title: k(3421, null)
  },
  group: "8_group_operations",
  order: 5,
  when: he.and($$e)
}), Fn.appendMenuItem(Le.EditorTitle, {
  command: {
    id: Kur,
    title: k(3422, null),
    toggled: Iye
  },
  group: "8_group_operations",
  order: 10,
  when: he.and(H$e.toNegated())
}), Fn.appendMenuItem(Le.EditorTitle, {
  command: {
    id: Qjp.ID,
    title: k(3423, null)
  },
  group: "9_configure",
  order: 10
}), Fn.appendMenuItem(Le.EditorTitle, {
  command: {
    id: "workbench.action.openBrowserEditor",
    title: k(3424, null),
    icon: Oe.globe
  },
  group: "0_global"
});
function CSe(e, t, n, i, r) {
  const s = {
    command: {
      id: e.id,
      title: e.title,
      icon: e.icon,
      toggled: e.toggled,
      precondition: r
    },
    group: "navigation",
    when: t,
    order: n
  };
  i && (s.alt = {
    id: i.id,
    title: i.title,
    icon: i.icon
  }), Fn.appendMenuItem(Le.EditorTitle, s);
}
var Gia = 1e5,
  uen = 1e6;
CSe({
  id: N8n,
  title: k(3425, null),
  icon: Oe.splitHorizontal
}, he.and(he.not("splitEditorsVertically"), he.notEquals("activeEditor", "workbench.editor.composer"), Tcr.negate()), Gia, {
  id: mHe,
  title: k(3426, null),
  icon: Oe.splitVertical
}), CSe({
  id: N8n,
  title: k(3427, null),
  icon: Oe.splitVertical
}, he.and(he.has("splitEditorsVertically"), he.notEquals("activeEditor", "workbench.editor.composer"), Tcr.negate()), Gia, {
  id: gHe,
  title: k(3428, null),
  icon: Oe.splitHorizontal
}), CSe({
  id: E4o,
  title: k(3429, null),
  icon: Oe.editorLayout
}, he.and(une, he.notEquals("activeEditor", "workbench.editor.composer")), Gia - 1), CSe({
  id: Iae,
  title: k(3430, null),
  icon: Oe.close
}, he.and(nEt.toNegated(), WYt.toNegated(), FEe.toNegated()), uen, {
  id: Jrt,
  title: k(3431, null),
  icon: Oe.closeAll
}), CSe({
  id: Iae,
  title: k(3432, null),
  icon: Oe.closeDirty
}, he.and(nEt.toNegated(), WYt, FEe.toNegated()), uen, {
  id: Jrt,
  title: k(3433, null),
  icon: Oe.closeAll
}), CSe({
  id: est,
  title: k(3434, null),
  icon: Oe.pinned
}, he.and(nEt.toNegated(), WYt.toNegated(), FEe), uen, {
  id: Iae,
  title: k(3435, null),
  icon: Oe.close
}), CSe({
  id: est,
  title: k(3436, null),
  icon: Oe.pinnedDirty
}, he.and(nEt.toNegated(), WYt, FEe), uen, {
  id: Iae,
  title: k(3437, null),
  icon: Oe.close
}), CSe({
  id: Yur,
  title: k(3438, null),
  icon: Oe.unlock
}, he.and(H$e, Iye.toNegated()), uen - 1), CSe({
  id: FEt,
  title: k(3439, null),
  icon: Oe.lock,
  toggled: he.true()
}, Iye, uen - 1);
var DNy = Fi("diff-editor-previous-change", Oe.arrowUp, k(3440, null));
CSe({
  id: Hur,
  title: k(3441, null),
  icon: DNy
}, sj, 10, void 0, mn.hasChanges);
var PNy = Fi("diff-editor-next-change", Oe.arrowDown, k(3442, null));
CSe({
  id: $ur,
  title: k(3443, null),
  icon: PNy
}, sj, 11, void 0, mn.hasChanges), CSe({
  id: Wur,
  title: k(3444, null),
  icon: Oe.arrowSwap
}, he.and(sj, Ccr), 15, void 0, void 0);
var LNy = Fi("diff-editor-toggle-whitespace", Oe.whitespace, k(3445, null));
Fn.appendMenuItem(Le.EditorTitle, {
  command: {
    id: S4o,
    title: k(3446, null),
    icon: LNy,
    precondition: sj,
    toggled: he.equals("config.diffEditor.ignoreTrimWhitespace", !1)
  },
  group: "navigation",
  when: sj,
  order: 20
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: zur,
    title: De(3491, "Keep Editor"),
    category: Kn.View
  },
  when: he.has("config.workbench.editor.enablePreview")
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: Xur,
    title: De(3492, "Pin Editor"),
    category: Kn.View
  }
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: est,
    title: De(3493, "Unpin Editor"),
    category: Kn.View
  }
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: Iae,
    title: De(3494, "Close Editor"),
    category: Kn.View
  }
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: w4o,
    title: De(3495, "Close Pinned Editor"),
    category: Kn.View
  }
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: Jrt,
    title: De(3496, "Close All Editors in Group"),
    category: Kn.View
  }
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: KXt,
    title: De(3497, "Close Saved Editors in Group"),
    category: Kn.View
  }
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: P8n,
    title: De(3498, "Close Other Editors in Group"),
    category: Kn.View
  }
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: Vur,
    title: De(3499, "Close Editors to the Right in Group"),
    category: Kn.View
  },
  when: DUn.toNegated()
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: jur,
    title: De(3500, "Close Editor Group"),
    category: Kn.View
  },
  when: oj
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: L8n,
    title: De(3501, "Reopen Editor With..."),
    category: Kn.View
  },
  when: krt
}), Fn.appendMenuItem(Le.MenubarRecentMenu, {
  group: "1_editor",
  command: {
    id: jqp.ID,
    title: k(3447, null),
    precondition: he.has("canReopenClosedEditor")
  },
  order: 1
}), Fn.appendMenuItem(Le.MenubarRecentMenu, {
  group: "z_clear",
  command: {
    id: qqp.ID,
    title: k(3448, null)
  },
  order: 1
}), Fn.appendMenuItem(Le.MenubarFileMenu, {
  title: k(3449, null),
  submenu: Le.MenubarShare,
  group: "45_share",
  order: 1
}), Fn.appendMenuItem(Le.MenubarViewMenu, {
  group: "2_appearance",
  title: k(3450, null),
  submenu: Le.MenubarLayoutMenu,
  when: he.notEquals(nI.key, !0),
  order: 2
}), Fn.appendMenuItem(Le.MenubarLayoutMenu, {
  group: "1_split",
  command: {
    id: tst,
    title: {
      ...De(3502, "Split Up"),
      mnemonicTitle: k(3451, null)
    }
  },
  order: 1
}), Fn.appendMenuItem(Le.MenubarLayoutMenu, {
  group: "1_split",
  command: {
    id: mHe,
    title: {
      ...De(3503, "Split Down"),
      mnemonicTitle: k(3452, null)
    }
  },
  order: 2
}), Fn.appendMenuItem(Le.MenubarLayoutMenu, {
  group: "1_split",
  command: {
    id: nst,
    title: {
      ...De(3504, "Split Left"),
      mnemonicTitle: k(3453, null)
    }
  },
  order: 3
}), Fn.appendMenuItem(Le.MenubarLayoutMenu, {
  group: "1_split",
  command: {
    id: gHe,
    title: {
      ...De(3505, "Split Right"),
      mnemonicTitle: k(3454, null)
    }
  },
  order: 4
}), Fn.appendMenuItem(Le.MenubarLayoutMenu, {
  group: "2_split_in_group",
  command: {
    id: Zur,
    title: {
      ...De(3506, "Split in Group"),
      mnemonicTitle: k(3455, null)
    }
  },
  when: Srt,
  order: 1
}), Fn.appendMenuItem(Le.MenubarLayoutMenu, {
  group: "2_split_in_group",
  command: {
    id: Qur,
    title: {
      ...De(3507, "Join in Group"),
      mnemonicTitle: k(3456, null)
    }
  },
  when: une,
  order: 1
}), Fn.appendMenuItem(Le.MenubarLayoutMenu, {
  group: "3_new_window",
  command: {
    id: F8n,
    title: {
      ...De(3508, "Move Editor into New Window"),
      mnemonicTitle: k(3457, null)
    }
  },
  order: 1
}), Fn.appendMenuItem(Le.MenubarLayoutMenu, {
  group: "3_new_window",
  command: {
    id: Jur,
    title: {
      ...De(3509, "Copy Editor into New Window"),
      mnemonicTitle: k(3458, null)
    }
  },
  order: 2
}), Fn.appendMenuItem(Le.MenubarLayoutMenu, {
  group: "4_layouts",
  command: {
    id: tzp.ID,
    title: {
      ...De(3510, "Single"),
      mnemonicTitle: k(3459, null)
    }
  },
  order: 1
}), Fn.appendMenuItem(Le.MenubarLayoutMenu, {
  group: "4_layouts",
  command: {
    id: izp.ID,
    title: {
      ...De(3511, "Two Columns"),
      mnemonicTitle: k(3460, null)
    }
  },
  order: 3
}), Fn.appendMenuItem(Le.MenubarLayoutMenu, {
  group: "4_layouts",
  command: {
    id: szp.ID,
    title: {
      ...De(3512, "Three Columns"),
      mnemonicTitle: k(3461, null)
    }
  },
  order: 4
}), Fn.appendMenuItem(Le.MenubarLayoutMenu, {
  group: "4_layouts",
  command: {
    id: azp.ID,
    title: {
      ...De(3513, "Two Rows"),
      mnemonicTitle: k(3462, null)
    }
  },
  order: 5
}), Fn.appendMenuItem(Le.MenubarLayoutMenu, {
  group: "4_layouts",
  command: {
    id: lzp.ID,
    title: {
      ...De(3514, "Three Rows"),
      mnemonicTitle: k(3463, null)
    }
  },
  order: 6
}), Fn.appendMenuItem(Le.MenubarLayoutMenu, {
  group: "4_layouts",
  command: {
    id: dzp.ID,
    title: {
      ...De(3515, "Grid (2x2)"),
      mnemonicTitle: k(3464, null)
    }
  },
  order: 7
}), Fn.appendMenuItem(Le.MenubarLayoutMenu, {
  group: "4_layouts",
  command: {
    id: gzp.ID,
    title: {
      ...De(3516, "Two Rows Right"),
      mnemonicTitle: k(3465, null)
    }
  },
  order: 8
}), Fn.appendMenuItem(Le.MenubarLayoutMenu, {
  group: "4_layouts",
  command: {
    id: pzp.ID,
    title: {
      ...De(3517, "Two Columns Bottom"),
      mnemonicTitle: k(3466, null)
    }
  },
  order: 9
}), Fn.appendMenuItem(Le.MenubarGoMenu, {
  group: "1_history_nav",
  command: {
    id: "workbench.action.navigateToLastEditLocation",
    title: k(3467, null),
    precondition: he.has("canNavigateToLastEditLocation")
  },
  order: 3
}), Fn.appendMenuItem(Le.MenubarSwitchEditorMenu, {
  group: "1_sideBySide",
  command: {
    id: I4o,
    title: k(3468, null)
  },
  when: he.or(une, sj),
  order: 1
}), Fn.appendMenuItem(Le.MenubarSwitchEditorMenu, {
  group: "1_sideBySide",
  command: {
    id: x4o,
    title: k(3469, null)
  },
  when: he.or(une, sj),
  order: 2
}), Fn.appendMenuItem(Le.MenubarSwitchEditorMenu, {
  group: "2_any",
  command: {
    id: "workbench.action.nextEditor",
    title: k(3470, null)
  },
  order: 1
}), Fn.appendMenuItem(Le.MenubarSwitchEditorMenu, {
  group: "2_any",
  command: {
    id: "workbench.action.previousEditor",
    title: k(3471, null)
  },
  order: 2
}), Fn.appendMenuItem(Le.MenubarSwitchEditorMenu, {
  group: "3_any_used",
  command: {
    id: "workbench.action.openNextRecentlyUsedEditor",
    title: k(3472, null)
  },
  order: 1
}), Fn.appendMenuItem(Le.MenubarSwitchEditorMenu, {
  group: "3_any_used",
  command: {
    id: "workbench.action.openPreviousRecentlyUsedEditor",
    title: k(3473, null)
  },
  order: 2
}), Fn.appendMenuItem(Le.MenubarSwitchEditorMenu, {
  group: "4_group",
  command: {
    id: "workbench.action.nextEditorInGroup",
    title: k(3474, null)
  },
  order: 1
}), Fn.appendMenuItem(Le.MenubarSwitchEditorMenu, {
  group: "4_group",
  command: {
    id: "workbench.action.previousEditorInGroup",
    title: k(3475, null)
  },
  order: 2
}), Fn.appendMenuItem(Le.MenubarSwitchEditorMenu, {
  group: "5_group_used",
  command: {
    id: "workbench.action.openNextRecentlyUsedEditorInGroup",
    title: k(3476, null)
  },
  order: 1
}), Fn.appendMenuItem(Le.MenubarSwitchEditorMenu, {
  group: "5_group_used",
  command: {
    id: "workbench.action.openPreviousRecentlyUsedEditorInGroup",
    title: k(3477, null)
  },
  order: 2
}), Fn.appendMenuItem(Le.MenubarGoMenu, {
  group: "2_editor_nav",
  title: k(3478, null),
  submenu: Le.MenubarSwitchEditorMenu,
  order: 1
}), Fn.appendMenuItem(Le.MenubarSwitchGroupMenu, {
  group: "1_focus_index",
  command: {
    id: "workbench.action.focusFirstEditorGroup",
    title: k(3479, null)
  },
  order: 1
}), Fn.appendMenuItem(Le.MenubarSwitchGroupMenu, {
  group: "1_focus_index",
  command: {
    id: "workbench.action.focusSecondEditorGroup",
    title: k(3480, null)
  },
  order: 2
}), Fn.appendMenuItem(Le.MenubarSwitchGroupMenu, {
  group: "1_focus_index",
  command: {
    id: "workbench.action.focusThirdEditorGroup",
    title: k(3481, null),
    precondition: oj
  },
  order: 3
}), Fn.appendMenuItem(Le.MenubarSwitchGroupMenu, {
  group: "1_focus_index",
  command: {
    id: "workbench.action.focusFourthEditorGroup",
    title: k(3482, null),
    precondition: oj
  },
  order: 4
}), Fn.appendMenuItem(Le.MenubarSwitchGroupMenu, {
  group: "1_focus_index",
  command: {
    id: "workbench.action.focusFifthEditorGroup",
    title: k(3483, null),
    precondition: oj
  },
  order: 5
}), Fn.appendMenuItem(Le.MenubarSwitchGroupMenu, {
  group: "2_next_prev",
  command: {
    id: "workbench.action.focusNextGroup",
    title: k(3484, null),
    precondition: oj
  },
  order: 1
}), Fn.appendMenuItem(Le.MenubarSwitchGroupMenu, {
  group: "2_next_prev",
  command: {
    id: "workbench.action.focusPreviousGroup",
    title: k(3485, null),
    precondition: oj
  },
  order: 2
}), Fn.appendMenuItem(Le.MenubarSwitchGroupMenu, {
  group: "3_directional",
  command: {
    id: "workbench.action.focusLeftGroup",
    title: k(3486, null),
    precondition: oj
  },
  order: 1
}), Fn.appendMenuItem(Le.MenubarSwitchGroupMenu, {
  group: "3_directional",
  command: {
    id: "workbench.action.focusRightGroup",
    title: k(3487, null),
    precondition: oj
  },
  order: 2
}), Fn.appendMenuItem(Le.MenubarSwitchGroupMenu, {
  group: "3_directional",
  command: {
    id: "workbench.action.focusAboveGroup",
    title: k(3488, null),
    precondition: oj
  },
  order: 3
}), Fn.appendMenuItem(Le.MenubarSwitchGroupMenu, {
  group: "3_directional",
  command: {
    id: "workbench.action.focusBelowGroup",
    title: k(3489, null),
    precondition: oj
  },
  order: 4
}), Fn.appendMenuItem(Le.MenubarGoMenu, {
  group: "2_editor_nav",
  title: k(3490, null),
  submenu: Le.MenubarSwitchGroupMenu,
  order: 2
}), U1b(Wls), I(), ni(), I(), xo(), ut(), Uu(), ni(), Gc();