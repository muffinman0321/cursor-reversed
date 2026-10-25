var dXi = class {
  constructor(t, e, n) {
    this.fileService = t, this.storageService = e, this.instantiationService = n, this.capabilities = 2, this.onDidChangeCapabilities = sn.None, this.onDidChangeFile = sn.None, this.fileService.registerProvider(M1I, this);
  }
  stat(t) {
    return Promise.resolve(D1I);
  }
  async readFile(t) {
    let e = this.storageService.get(Bds, -1);
    const n = t.fragment,
      {
        defaultTrustedDomains: i,
        trustedDomains: r
      } = await this.instantiationService.invokeFunction(Ki0);
    return (!e || e.indexOf(FNb) === -1 || e.indexOf(BNb) === -1 || e.indexOf(n ?? "") === -1 || [...i, ...r].some(o => !Pd(e).includes(o))) && (e = L1I(i, r, n)), Ar.fromString(e).buffer;
  }
  writeFile(t, e, n) {
    try {
      const i = Ar.wrap(e).toString(),
        r = VT(i);
      this.storageService.store(Bds, i, -1, 0), this.storageService.store(zze, JSON.stringify(r) || "", -1, 0);
    } catch {}
    return Promise.resolve();
  }
  watch(t, e) {
    return {
      dispose() {}
    };
  }
  mkdir(t) {
    return Promise.resolve(void 0);
  }
  readdir(t) {
    return Promise.resolve(void 0);
  }
  delete(t, e) {
    return Promise.resolve(void 0);
  }
  rename(t, e, n) {
    return Promise.resolve(void 0);
  }
};
dXi.ID = "workbench.contrib.trustedDomainsFileSystemProvider", dXi = Ae([F(0, Vr), F(1, yi), F(2, _n)], dXi), E(), Yi(), Ve(), rb(), Sn(), Lt(), M_(), ur(), _d(), kt(), kc(), au(), Gu(), wu(), er(), zv(), qx(), ARi(), $o(), ao();
var PQs = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
    super(), this._openerService = t, this._storageService = e, this._dialogService = n, this._productService = i, this._quickInputService = r, this._editorService = s, this._clipboardService = o, this._telemetryService = a, this._instantiationService = l, this._configurationService = c, this._workspaceTrustService = u, this._trustedDomainService = d, this._workbenchEnvironmentService = h, this.useSimpleTrustAction = !1, this._register(this._openerService.registerValidator({
      shouldOpen: (p, f) => this.validateLink(p, f)
    }));
  }
  async validateLink(t, e) {
    if (!Ake(t, Mt.http) && !Ake(t, Mt.https) || e?.fromWorkspace && this._workspaceTrustService.isWorkspaceTrusted() && !this._configurationService.getValue("workbench.trustedDomains.promptInTrustedWorkspace")) return !0;
    const n = t;
    let i;
    if (typeof t == "string" ? i = st.parse(t) : i = t, this._trustedDomainService.isValid(i)) return !0;
    {
      const {
        scheme: r,
        authority: s,
        path: o,
        query: a,
        fragment: l
      } = i;
      let c = `${r}://${s}${o}`;
      const u = `${a ? "?" + a : ""}${l ? "#" + l : ""}`,
        d = Math.max(0, 60 - c.length),
        h = Math.min(Math.max(5, d), u.length);
      h === u.length ? c += u : c += u.charAt(0) + "..." + u.substring(u.length - h + 1);
      const {
        result: p
      } = await this._dialogService.prompt({
        type: Wa.Info,
        message: D(11454, null, this._productService.nameShort),
        detail: typeof n == "string" ? n : c,
        showOverHiddenWindowInWindow: e?.fromUserGesture === !0 || void 0,
        buttons: [{
          label: D(11455, null),
          run: async () => !(await this._openValidatedGlassBrowserLink(i, e))
        }, {
          label: D(11456, null),
          run: () => (this._clipboardService.writeText(typeof n == "string" ? n : i.toString(!0)), !1)
        }, this._buildTrustButton(r, s, i)],
        cancelButton: {
          run: () => !1
        }
      });
      return p;
    }
  }
  async _openValidatedGlassBrowserLink(t, e) {
    return e?.openExternal === !0 || !this._workbenchEnvironmentService.isGlass || !Lh(this._storageService, "glassOpenWebLinksInBrowser") ? !1 : this._openerService.open(t, {
      ...e,
      skipValidation: !0
    });
  }
  _buildTrustButton(t, e, n) {
    return this.useSimpleTrustAction ? {
      label: D(11457, null),
      run: () => (sMf(this._storageService, `${t}://${e}`), !0)
    } : {
      label: D(11458, null),
      run: async () => {
        const {
            trustedDomains: i
          } = this._instantiationService.invokeFunction(Fds),
          r = `${t}://${e}`,
          s = await Vi0(i, r, n, this._quickInputService, this._storageService, this._editorService, this._telemetryService);
        return !!(s.indexOf("*") !== -1 || Qvb(n, s));
      }
    };
  }
};
PQs = Ae([F(0, oc), F(1, yi), F(2, ud), F(3, _c), F(4, Pl), F(5, mr), F(6, Wf), F(7, Ov), F(8, _n), F(9, fi), F(10, NM), F(11, r8c), F(12, cs)], PQs), Wm(), Jf(), r5(), Un();
var O1I = class extends ln {
  constructor() {
    super({
      id: "workbench.action.url.openUrl",
      title: xt(11461, "Open URL"),
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(t) {
    const e = t.get(Pl),
      n = t.get(Tbe);
    return e.input({
      prompt: D(11459, null)
    }).then(i => {
      if (i) {
        const r = st.parse(i);
        n.open(r, {
          originalUrl: i
        });
      }
    });
  }
};
Ht(O1I), us.registerCommand(Uds), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: Uds.id,
    title: Uds.description.description
  }
}), Ui.as(gf.Workbench).registerWorkbenchContribution(PQs, 3, {
  disableInGlass: !0
}), Wo(dXi.ID, dXi, Ho.BlockRestore), Wo(uXi.ID, uXi, Ho.BlockRestore);
var F1I = Ui.as(_p.Configuration);
F1I.registerConfiguration({
  ...Kpe,
  properties: {
    "workbench.trustedDomains.promptInTrustedWorkspace": {
      scope: 1,
      type: "boolean",
      default: !1,
      description: D(11460, null)
    }
  }
}), Cn(r8c, s8c, 1), E(), qn(), Fd(), Lt(), ss(), Vi(), fye(), $o();
var B1I = 100;
function Jjn(t, e) {
  t?.addImplementation(B1I, "webview", n => {
    const r = n.get(qMe).activeWebview;
    if (r?.isFocused) return e(r), !0;
    if (Y0()?.classList.contains("action-menu-item")) {
      const s = n.get(mr);
      if (s.activeEditor instanceof M7) return e(s.activeEditor.webview), !0;
    }
    return !1;
  });
}
Jjn($vn, t => t.undo()), Jjn(Hvn, t => t.redo()), Jjn(oKo, t => t.selectAll()), Jjn(Iqs, t => t.copy()), Jjn(L8n, t => t.paste()), Jjn(Eqs, t => t.cut());
var YXc = "preventDefaultContextMenuItems";
Eqs && Gi.appendMenuItem(Nt.WebviewContext, {
  command: {
    id: Eqs.id,
    title: D(11595, null)
  },
  group: "5_cutcopypaste",
  order: 1,
  when: ft.not(YXc)
}), Iqs && Gi.appendMenuItem(Nt.WebviewContext, {
  command: {
    id: Iqs.id,
    title: D(11596, null)
  },
  group: "5_cutcopypaste",
  order: 2,
  when: ft.not(YXc)
}), L8n && Gi.appendMenuItem(Nt.WebviewContext, {
  command: {
    id: L8n.id,
    title: D(11597, null)
  },
  group: "5_cutcopypaste",
  order: 3,
  when: ft.not(YXc)
}), E(), Ve(), Lt(), ss(), US(), Un(), To(), Q4(), sa(), cd(), Nd(), E(), Oa(), hf(), Lt(), ss(), Vi(), Wm(), fye(), $o();
var MQs = ft.and(ft.equals("activeEditor", Ipt.ID), ui.focus.toNegated()),
  XXc = class $_u extends ln {
    constructor() {
      super({
        id: $_u.ID,
        title: $_u.LABEL,
        keybinding: {
          when: ft.and(MQs, u2l),
          primary: dt.CtrlCmd | Xe.KeyF,
          weight: 100
        }
      });
    }
    run(e) {
      DQs(e)?.showFind();
    }
  };
XXc.ID = "editor.action.webvieweditor.showFind", XXc.LABEL = D(11604, null);
var U1I = XXc,
  QXc = class H_u extends ln {
    constructor() {
      super({
        id: H_u.ID,
        title: H_u.LABEL,
        keybinding: {
          when: ft.and(MQs, c2l),
          primary: Xe.Escape,
          weight: 100
        }
      });
    }
    run(e) {
      DQs(e)?.hideFind();
    }
  };
QXc.ID = "editor.action.webvieweditor.hideFind", QXc.LABEL = D(11605, null);
var j1I = QXc,
  ZXc = class W_u extends ln {
    constructor() {
      super({
        id: W_u.ID,
        title: W_u.LABEL,
        keybinding: {
          when: ft.and(MQs, E1s),
          primary: Xe.Enter,
          weight: 100
        }
      });
    }
    run(e) {
      DQs(e)?.runFindAction(!1);
    }
  };
ZXc.ID = "editor.action.webvieweditor.findNext", ZXc.LABEL = D(11606, null);
var $1I = ZXc,
  JXc = class G_u extends ln {
    constructor() {
      super({
        id: G_u.ID,
        title: G_u.LABEL,
        keybinding: {
          when: ft.and(MQs, E1s),
          primary: dt.Shift | Xe.Enter,
          weight: 100
        }
      });
    }
    run(e) {
      DQs(e)?.runFindAction(!0);
    }
  };
JXc.ID = "editor.action.webvieweditor.findPrevious", JXc.LABEL = D(11607, null);
var H1I = JXc,
  eQc = class q_u extends ln {
    constructor() {
      super({
        id: q_u.ID,
        title: q_u.LABEL,
        category: Zi.Developer,
        menu: [{
          id: Nt.CommandPalette
        }]
      });
    }
    async run(e) {
      const n = e.get(qMe);
      for (const i of n.webviews) i.reload();
    }
  };
eQc.ID = "workbench.action.webview.reloadWebviewAction", eQc.LABEL = xt(11608, "Reload Webviews");
var W1I = eQc;
function DQs(t) {
  const n = t.get(mr).activeEditor;
  return n instanceof M7 ? n.webview : void 0;
}
E(), Sn(), M0(), na();
var e$n = class {
  constructor(t) {
    this._webviewWorkbenchService = t;
  }
  canSerialize(t) {
    return this._webviewWorkbenchService.shouldPersist(t);
  }
  serialize(t) {
    if (!this.canSerialize(t)) return;
    const e = this.toJson(t);
    try {
      return JSON.stringify(e);
    } catch {
      return;
    }
  }
  deserialize(t, e) {
    const n = this.fromJson(JSON.parse(e));
    return this._webviewWorkbenchService.openRevivedWebview({
      webviewInitInfo: {
        providedViewType: n.providedId,
        origin: n.origin,
        title: n.title,
        options: n.webviewOptions,
        contentOptions: n.contentOptions,
        extension: n.extension
      },
      viewType: n.viewType,
      title: n.title,
      iconPath: n.iconPath,
      state: n.state,
      group: n.group
    });
  }
  fromJson(t) {
    return {
      ...t,
      extension: UNb(t.extensionId, t.extensionLocation),
      iconPath: jNb(t.iconPath),
      state: G1I(t.state),
      webviewOptions: t.options,
      contentOptions: $Nb(t.options)
    };
  }
  toJson(t) {
    return {
      origin: t.webview.origin,
      viewType: t.viewType,
      providedId: t.providedId,
      title: t.getName(),
      options: {
        ...t.webview.options,
        ...t.webview.contentOptions
      },
      extensionLocation: t.extension?.location,
      extensionId: t.extension?.id.value,
      state: t.webview.state,
      iconPath: t.iconPath ? ni.isThemeIcon(t.iconPath) ? t.iconPath : {
        light: t.iconPath.light,
        dark: t.iconPath.dark
      } : void 0,
      group: t.group
    };
  }
};
e$n.ID = M7.typeId, e$n = Ae([F(0, qrn)], e$n);
function UNb(t, e) {
  if (!t) return;
  const n = NQs(e);
  if (n) return {
    id: new am(t),
    location: n
  };
}
function jNb(t) {
  if (!t) return;
  if (ni.isThemeIcon(t)) return t;
  const e = NQs(t.light),
    n = NQs(t.dark);
  return e && n ? {
    light: e,
    dark: n
  } : void 0;
}
function NQs(t) {
  if (t) try {
    return typeof t == "string" ? st.parse(t) : st.from(t);
  } catch {
    return;
  }
}
function G1I(t) {
  return typeof t == "string" ? t : void 0;
}
function KGR(t) {
  return t;
}
function $Nb(t) {
  return {
    ...t,
    forwardUntrustedKeypressEvents: t.forwardUntrustedKeypressEvents ?? !0,
    localResourceRoots: t.localResourceRoots?.map(e => NQs(e))
  };
}
$o(), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(Ipt, Ipt.ID, D(11610, null)), [new qp(M7)]);
var hXi = class extends at {
  constructor(t, e) {
    super(), this.editorGroupService = e, this._register(t.onWillOpenEditor(n => {
      const i = e.getGroup(n.groupId);
      i && this.onEditorOpening(n.editor, i);
    }));
  }
  onEditorOpening(t, e) {
    if (!(t instanceof M7) || t.typeId !== M7.typeId || e.contains(t)) return;
    let n;
    const i = this.editorGroupService.groups;
    for (const r of i) if (r.contains(t)) {
      n = r;
      break;
    }
    n && n.closeEditor(t);
  }
};
hXi.ID = "workbench.contrib.webviewPanel", hXi = Ae([F(0, mr), F(1, wa)], hXi), Wo(hXi.ID, hXi, Ho.BlockStartup), Ui.as(Vv.EditorFactory).registerEditorSerializer(e$n.ID, e$n), Cn(qrn, r7c, 1), Ht(U1I), Ht(j1I), Ht($1I), Ht(H1I), Ht(W1I), E(), qt(), Ve(), Un();
var q1I = class {
  constructor() {
    this.onNewResolverRegistered = sn.None;
  }
  register() {
    return at.None;
  }
  resolve() {
    return Promise.reject(new Error("Webview views are not supported in Glass."));
  }
};
Cn(h8c, q1I, 1), E(), US(), Un(), To(), Q4(), sa(), cd(), E(), Ve(), Yi(), Rr(), Sn(), kt(), AIt(), fye(), oye();
var pXi = class extends e$n {
  constructor(t, e, n) {
    super(t), this._instantiationService = e, this._webviewService = n;
  }
  serialize(t) {
    const e = t.isDirty(),
      n = {
        ...this.toJson(t),
        editorResource: t.resource.toJSON(),
        dirty: e,
        backupId: e ? t.backupId : void 0
      };
    try {
      return JSON.stringify(n);
    } catch {
      return;
    }
  }
  fromJson(t) {
    return {
      ...super.fromJson(t),
      editorResource: st.from(t.editorResource),
      dirty: t.dirty
    };
  }
  deserialize(t, e) {
    const n = this.fromJson(JSON.parse(e)),
      i = HNb(this._webviewService, n),
      r = this._instantiationService.createInstance(p9, {
        resource: n.editorResource,
        viewType: n.viewType,
        iconPath: n.iconPath
      }, i, {
        startsDirty: n.dirty,
        backupId: n.backupId
      });
    return typeof n.group == "number" && r.updateGroup(n.group), r;
  }
};
pXi.ID = p9.typeId, pXi = Ae([F(0, qrn), F(1, _n), F(2, qMe)], pXi);
function HNb(t, e) {
  const n = t.createWebviewOverlay({
    providedViewType: e.viewType,
    origin: e.origin,
    title: void 0,
    options: {
      purpose: "customEditor",
      enableFindWidget: e.webviewOptions.enableFindWidget,
      retainContextWhenHidden: e.webviewOptions.retainContextWhenHidden
    },
    contentOptions: e.contentOptions,
    extension: e.extension
  });
  return n.state = e.state, n;
}
var mXi = class extends at {
  constructor(t, e, n, i, r) {
    super(), this._instantiationService = t, this._workingCopyBackupService = n, this._webviewService = i, this._register(e.registerHandler(this));
  }
  handles(t) {
    return t.resource.scheme === Mt.vscodeCustomEditor;
  }
  isOpen(t, e) {
    if (!this.handles(t)) return !1;
    if (t.resource.authority === "jupyter-notebook-ipynb" && e instanceof DG) try {
      const n = JSON.parse(t.resource.query),
        i = st.from(n);
      return Xc(i, e.resource);
    } catch {
      return !1;
    }
    if (!(e instanceof p9) || t.resource.authority !== e.viewType.replace(/[^a-z0-9\-_]/gi, "-").toLowerCase()) return !1;
    try {
      const n = JSON.parse(t.resource.query),
        i = st.from(n);
      return Xc(i, e.resource);
    } catch {
      return !1;
    }
  }
  async createEditor(t) {
    const e = await this._workingCopyBackupService.resolve(t);
    if (!e?.meta) throw new Error(`No backup found for custom editor: ${t.resource}`);
    const n = e.meta,
      i = UNb(n.extension?.id, n.extension?.location),
      r = HNb(this._webviewService, {
        viewType: n.viewType,
        origin: n.webview.origin,
        webviewOptions: n.webview.options,
        contentOptions: $Nb(n.webview.options),
        state: n.webview.state,
        extension: i
      }),
      s = this._instantiationService.createInstance(p9, {
        resource: st.revive(n.editorResource),
        viewType: n.viewType,
        iconPath: jNb(n.iconPath)
      }, r, {
        backupId: n.backupId
      });
    return s.updateGroup(0), s;
  }
};
mXi.ID = "workbench.contrib.complexCustomWorkingCopyEditorHandler", mXi = Ae([F(0, _n), F(1, Hpt), F(2, mme), F(3, qMe), F(4, Zzs)], mXi), E(), ho(), qt(), Ve(), Yi(), Rr(), Eo(), Sn(), Fd(), fs(), kt(), To(), er(), zp(), cd(), Fle(), E(), Nse();
var z1I = class {
  constructor(t) {
    this._references = new Map(), this._uriIdentityService = t;
  }
  async getAllModels(t) {
    const e = `${t.toString()}@@@`,
      n = [];
    for (const [i, r] of this._references) i.startsWith(e) && r.model && n.push(await r.model);
    return n;
  }
  async get(t, e) {
    const n = this.key(t, e);
    return this._references.get(n)?.model;
  }
  tryRetain(t, e) {
    const n = this.key(t, e),
      i = this._references.get(n);
    if (i) return i.counter++, i.model.then(r => {
      const s = aZ(() => {
        --i.counter <= 0 && (i.model.then(o => o.dispose()), this._references.delete(n));
      });
      return {
        object: r,
        dispose: s,
        [Symbol.dispose]: s
      };
    });
  }
  add(t, e, n) {
    const i = this.key(t, e);
    if (this._references.get(i)) throw new Error("Model already exists");
    return this._references.set(i, {
      viewType: e,
      model: n,
      counter: 0
    }), this.tryRetain(t, e);
  }
  disposeAllModelsForView(t) {
    for (const [e, n] of this._references) n.viewType === t && (n.model.then(i => i.dispose()), this._references.delete(e));
  }
  key(t, e) {
    return t = this._uriIdentityService.asCanonicalUri(t), `${t.toString()}@@@${e}`;
  }
};
Nd(), LF(), $o(), E(), qt(), Ve(), Lt(), l9e(), E(), ho(), Ve(), Lt(), US(), To(), d5();
var N8e = Object.freeze({
    viewType: "viewType",
    displayName: "displayName",
    selector: "selector",
    priority: "priority"
  }),
  V1I = {
    description: D(5378, null),
    type: "array",
    defaultSnippets: [{
      body: [{
        [N8e.viewType]: "$1",
        [N8e.displayName]: "$2",
        [N8e.selector]: [{
          filenamePattern: "$3"
        }]
      }]
    }],
    items: {
      type: "object",
      required: [N8e.viewType, N8e.displayName, N8e.selector],
      properties: {
        [N8e.viewType]: {
          type: "string",
          markdownDescription: D(5379, null)
        },
        [N8e.displayName]: {
          type: "string",
          description: D(5380, null)
        },
        [N8e.selector]: {
          type: "array",
          description: D(5381, null),
          items: {
            type: "object",
            defaultSnippets: [{
              body: {
                filenamePattern: "$1"
              }
            }],
            properties: {
              filenamePattern: {
                type: "string",
                description: D(5382, null)
              }
            }
          }
        },
        [N8e.priority]: {
          type: "string",
          markdownDeprecationMessage: D(5383, null),
          enum: ["default", "option"],
          markdownEnumDescriptions: [D(5384, null), D(5385, null)],
          default: "default"
        }
      }
    }
  },
  K1I = vI.registerExtensionPoint({
    extensionPoint: "customEditors",
    deps: [GUn],
    jsonSchema: V1I,
    activationEventsGenerator: (t, e) => {
      for (const n of t) {
        const i = n[N8e.viewType];
        i && e.push(`onCustomEditor:${i}`);
      }
    }
  }),
  Y1I = class extends at {
    constructor() {
      super(...arguments), this.type = "table";
    }
    shouldRender(t) {
      return !!t.contributes?.customEditors;
    }
    render(t) {
      const e = t.contributes?.customEditors || [];
      if (!e.length) return {
        data: {
          headers: [],
          rows: []
        },
        dispose: () => {}
      };
      const n = [D(5386, null), D(5387, null), D(5388, null)],
        i = e.map(r => [r.viewType, r.priority ?? "", xm(r.selector.map(s => s.filenamePattern)).join(", ")]);
      return {
        data: {
          headers: n,
          rows: i
        },
        dispose: () => {}
      };
    }
  };
Ui.as(wK.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "customEditors",
  label: D(5389, null),
  access: {
    canToggle: !1
  },
  renderer: new qp(Y1I)
}), LF();
var tQc = class Poo extends at {
  constructor(e) {
    super(), this._editors = new Map(), this._onChange = this._register(new Ze()), this.onChange = this._onChange.event, this._memento = new lme(Poo.CUSTOM_EDITORS_STORAGE_ID, e);
    const n = this._memento.getMemento(0, 1);
    for (const i of n[Poo.CUSTOM_EDITORS_ENTRY_ID] || []) this.add(new jfb(i));
    this._register(K1I.setHandler(i => {
      this.update(i);
    }));
  }
  update(e) {
    this._editors.clear();
    for (const i of e) for (const r of i.value) this.add(new jfb({
      id: r.viewType,
      displayName: r.displayName,
      providerDisplayName: i.description.isBuiltin ? D(5375, null) : i.description.displayName || i.description.identifier.value,
      selector: r.selector || [],
      priority: Q1I(r, i.description)
    }));
    const n = this._memento.getMemento(0, 1);
    n[Poo.CUSTOM_EDITORS_ENTRY_ID] = Array.from(this._editors.values()), this._memento.saveMemento(), this._onChange.fire();
  }
  [Symbol.iterator]() {
    return this._editors.values();
  }
  get(e) {
    return this._editors.get(e);
  }
  getContributedEditors(e) {
    return Array.from(this._editors.values()).filter(n => n.matches(e));
  }
  add(e) {
    if (this._editors.has(e.id)) {
      console.error(`Custom editor with id '${e.id}' already registered`);
      return;
    }
    this._editors.set(e.id, e);
  }
};
tQc.CUSTOM_EDITORS_STORAGE_ID = "customEditors", tQc.CUSTOM_EDITORS_ENTRY_ID = "editors";
var X1I = tQc;
function Q1I(t, e) {
  switch (t.priority) {
    case nw.default:
    case nw.option:
      return t.priority;
    case nw.builtin:
      return e.isBuiltin ? nw.builtin : nw.default;
    default:
      return nw.default;
  }
}
var nQc = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this.editorService = n, this.editorGroupService = i, this.instantiationService = r, this.uriIdentityService = s, this.editorResolverService = o, this._untitledCounter = 0, this._editorResolverDisposables = this._register(new Pt()), this._editorCapabilities = new Map(), this._onDidChangeEditorTypes = this._register(new Ze()), this.onDidChangeEditorTypes = this._onDidChangeEditorTypes.event, this._fileEditorFactory = Ui.as(Vv.EditorFactory).getFileEditorFactory(), this._models = new z1I(this.uriIdentityService), this._contributedEditors = this._register(new X1I(e)), this.editorResolverService.bufferChangeEvents(this.registerContributionPoints.bind(this)), this._register(this._contributedEditors.onChange(() => {
      this.editorResolverService.bufferChangeEvents(this.registerContributionPoints.bind(this)), this._onDidChangeEditorTypes.fire();
    }));
    const a = {
        contextKey: KkE,
        getGroupContextKeyValue: u => this.getActiveCustomEditorId(u),
        onDidChange: this.onDidChangeEditorTypes
      },
      l = {
        contextKey: YkE,
        getGroupContextKeyValue: u => this.getCustomEditorIsEditable(u),
        onDidChange: this.onDidChangeEditorTypes
      };
    this._register(this.editorGroupService.registerContextKeyProvider(a)), this._register(this.editorGroupService.registerContextKeyProvider(l)), t.isDisposed || this._register(t.onDidRunOperation(u => {
      u.isOperation(2) && this.handleMovedFileInOpenedFileEditors(u.resource, this.uriIdentityService.asCanonicalUri(u.target.resource));
    }));
    const c = 105;
    this._register($vn.addImplementation(c, "custom-editor", () => this.withActiveCustomEditor(u => u.undo()))), this._register(Hvn.addImplementation(c, "custom-editor", () => this.withActiveCustomEditor(u => u.redo())));
  }
  getEditorTypes() {
    return [...this._contributedEditors];
  }
  withActiveCustomEditor(t) {
    const e = this.editorService.activeEditor;
    if (e instanceof p9) {
      const n = t(e);
      return n || !0;
    }
    return !1;
  }
  registerContributionPoints() {
    this._editorResolverDisposables.clear();
    for (const t of this._contributedEditors) for (const e of t.selector) e.filenamePattern && this._editorResolverDisposables.add(this.editorResolverService.registerEditor(e.filenamePattern, {
      id: t.id,
      label: t.displayName,
      detail: t.providerDisplayName,
      priority: t.priority
    }, {
      singlePerResource: () => !(this.getCustomEditorCapabilities(t.id)?.supportsMultipleEditorsPerDocument ?? !1)
    }, {
      createEditorInput: ({
        resource: n
      }, i) => ({
        editor: p9.create(this.instantiationService, n, t.id, i.id)
      }),
      createUntitledEditorInput: ({
        resource: n
      }, i) => ({
        editor: p9.create(this.instantiationService, n ?? st.from({
          scheme: Mt.untitled,
          authority: `Untitled-${this._untitledCounter++}`
        }), t.id, i.id)
      }),
      createDiffEditorInput: (n, i) => ({
        editor: this.createDiffEditorInput(n, t.id, i)
      })
    }));
  }
  createDiffEditorInput(t, e, n) {
    const i = p9.create(this.instantiationService, Pd(t.modified.resource), e, n.id, {
        customClasses: "modified"
      }),
      r = p9.create(this.instantiationService, Pd(t.original.resource), e, n.id, {
        customClasses: "original"
      });
    return this.instantiationService.createInstance(DP, t.label, t.description, r, i, !0);
  }
  get models() {
    return this._models;
  }
  getCustomEditor(t) {
    return this._contributedEditors.get(t);
  }
  getContributedCustomEditors(t) {
    return new n7c(this._contributedEditors.getContributedEditors(t));
  }
  getUserConfiguredCustomEditors(t) {
    const e = this.editorResolverService.getAssociationsForResource(t);
    return new n7c(xm(e.map(n => this._contributedEditors.get(n.viewType))));
  }
  getAllCustomEditors(t) {
    return new n7c([...this.getUserConfiguredCustomEditors(t).allEditors, ...this.getContributedCustomEditors(t).allEditors]);
  }
  registerCustomEditorCapabilities(t, e) {
    if (this._editorCapabilities.has(t)) throw new Error(`Capabilities for ${t} already set`);
    return this._editorCapabilities.set(t, e), On(() => {
      this._editorCapabilities.delete(t);
    });
  }
  getCustomEditorCapabilities(t) {
    return this._editorCapabilities.get(t);
  }
  getActiveCustomEditorId(t) {
    const e = t.activeEditorPane;
    return e?.input?.resource && e?.input instanceof p9 ? e.input.viewType : "";
  }
  getCustomEditorIsEditable(t) {
    const e = t.activeEditorPane;
    return e?.input?.resource ? e?.input instanceof p9 : !1;
  }
  async handleMovedFileInOpenedFileEditors(t, e) {
    if (n2(t).toLowerCase() === n2(e).toLowerCase()) return;
    const n = this.getAllCustomEditors(e);
    if (!n.allEditors.some(r => r.priority !== nw.option)) return;
    const i = new Map();
    for (const r of this.editorGroupService.groups) for (const s of r.editors) if (this._fileEditorFactory.isFileEditor(s) && !(s instanceof p9) && Xc(s.resource, e)) {
      let o = i.get(r.id);
      o || (o = [], i.set(r.id, o)), o.push(s);
    }
    if (i.size) for (const [r, s] of i) this.editorService.replaceEditors(s.map(o => {
      let a;
      if (n.defaultEditor) {
        const l = n.defaultEditor.id;
        a = p9.create(this.instantiationService, e, l, r);
      } else a = {
        resource: e,
        options: {
          override: lT.id
        }
      };
      return {
        editor: o,
        replacement: a,
        options: {
          preserveFocus: !0
        }
      };
    }), r);
  }
};
nQc = Ae([F(0, Vr), F(1, yi), F(2, mr), F(3, wa), F(4, _n), F(5, rh), F(6, NF)], nQc), Cn(Zzs, nQc, 1), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(Ipt, Ipt.ID, "Webview Editor"), [new qp(p9)]), Ui.as(Vv.EditorFactory).registerEditorSerializer(pXi.ID, pXi), Wo(mXi.ID, mXi, Ho.BlockStartup), E(), Jf(), Un(), To(), Cn(BVs, l8c, 1), Ui.as(_p.Configuration).registerConfiguration(t_b), E(), qt(), Un(), E(), kt();
var WNb = Qn("IExtensionRecommendationNotificationService"),
  Z1I = class {
    constructor() {
      this.ignoredRecommendations = [];
    }
    hasToIgnoreRecommendationNotifications() {
      return !0;
    }
    promptImportantExtensionsInstallNotification(t) {
      return Promise.resolve("ignored");
    }
    promptWorkspaceRecommendations(t) {
      return Promise.resolve();
    }
  },
  J1I = class {
    constructor() {
      this.onDidChangeRecommendations = sn.None;
    }
    getAllRecommendationsWithReason() {
      return Object.create(null);
    }
    getImportantRecommendations() {
      return Promise.resolve([]);
    }
    getOtherRecommendations() {
      return Promise.resolve([]);
    }
    getFileBasedRecommendations() {
      return [];
    }
    getExeBasedRecommendations(t) {
      return Promise.resolve({
        important: [],
        others: []
      });
    }
    getConfigBasedRecommendations() {
      return Promise.resolve({
        important: [],
        others: []
      });
    }
    getWorkspaceRecommendations() {
      return Promise.resolve([]);
    }
    getKeymapRecommendations() {
      return [];
    }
    getLanguageRecommendations() {
      return [];
    }
    getRemoteRecommendations() {
      return [];
    }
  };
Cn(WNb, Z1I, 1), Cn(rXE, J1I, 1), E(), ds(), F$(), E(), Lt(), To(), Un(), By(), FA(), sa(), F$(), Jf(), hW(), E(), Lt(), By();
var GNb = "vscode://schemas/extensions",
  eSI = {
    id: GNb,
    allowComments: !0,
    allowTrailingCommas: !0,
    type: "object",
    title: D(6835, null),
    additionalProperties: !1,
    properties: {
      recommendations: {
        type: "array",
        description: D(6836, null),
        items: {
          type: "string",
          pattern: nVt,
          errorMessage: D(6837, null)
        }
      },
      unwantedRecommendations: {
        type: "array",
        description: D(6838, null),
        items: {
          type: "string",
          pattern: nVt,
          errorMessage: D(6839, null)
        }
      }
    }
  },
  YGR = ["{", "	// See https://go.microsoft.com/fwlink/?LinkId=827846 to learn about workspace recommendations.", "	// Extension identifier format: ${publisher}.${name}. Example: vscode.csharp", "", "	// List of extensions which should be recommended for users of this workspace.", '	"recommendations": [', "		", "	],", "	// List of extensions recommended by VS Code that should not be recommended for users of this workspace.", '	"unwantedRecommendations": [', "		", "	]", "}"].join(`
`);
ds(), n5(), qxt(), Sn(), E(), id(), sb(), Lt(), Xn(), Xi(), fo();
var iQc = class {
  constructor(t, e, n) {
    const i = {
      location: 10,
      title: D(6564, null)
    };
    let r,
      s = 0;
    this._listener = t.onWillActivateByEvent(o => {
      n.trace("onWillActivateByEvent: ", o.event), r || (r = new df(), e.withProgress(i, a => r.p)), s++, Promise.race([o.activation, pd(5e3, Qs.None)]).finally(() => {
        --s === 0 && (r.complete(void 0), r = void 0);
      });
    });
  }
  dispose() {
    this._listener.dispose();
  }
};
iQc = Ae([F(0, nd), F(1, HS), F(2, Ni)], iQc), bi(), E(), F$(), id(), ds(), ss(), Lt(), n5(), Gs(), gu(), bd(), Ve(), fo(), Xn();
var rQc = class extends at {
  constructor(t, e, n, i) {
    super(), this.extensionService = t, this.extensionsWorkbenchService = e, this.notificationService = n, this.hostService = i, us.registerCommand("workbench.extensions.installMissingDependencies", () => this.installMissingDependencies()), Gi.appendMenuItem(Nt.CommandPalette, {
      command: {
        id: "workbench.extensions.installMissingDependencies",
        category: D(6630, null),
        title: D(6631, null)
      }
    });
  }
  async getUninstalledMissingDependencies() {
    const t = await this.getAllMissingDependencies(),
      e = await this.extensionsWorkbenchService.queryLocal();
    return t.filter(n => e.every(i => !Yc(i.identifier, {
      id: n
    })));
  }
  async getAllMissingDependencies() {
    await this.extensionService.whenInstalledExtensionsRegistered();
    const t = this.extensionService.extensions.reduce((n, i) => (n.add(i.identifier.value.toLowerCase()), n), new Set()),
      e = new Set();
    for (const n of this.extensionService.extensions) n.extensionDependencies && n.extensionDependencies.forEach(i => {
      t.has(i.toLowerCase()) || e.add(i);
    });
    return [...e.values()];
  }
  async installMissingDependencies() {
    const t = await this.getUninstalledMissingDependencies();
    if (t.length) {
      const e = await this.extensionsWorkbenchService.getExtensions(t.map(n => ({
        id: n
      })), Qs.None);
      e.length && (await x_.settled(e.map(n => this.extensionsWorkbenchService.install(n))), this.notificationService.notify({
        severity: ii.Info,
        message: D(6632, null),
        actions: {
          primary: [new rl("realod", D(6633, null), "", !0, () => this.hostService.reload())]
        }
      }));
    } else this.notificationService.info(D(6634, null));
  }
};
rQc = Ae([F(0, nd), F(1, O$), F(2, $r), F(3, Ec)], rQc), fo(), Vi(), E(), Lt(), F9e(), qt(), ho(), Xn(), bi(), Ve(), E(), ho(), fo(), bi();
function tSI(t) {
  return {
    firstPage: t,
    total: t.length,
    pageSize: t.length,
    getPage: (e, n) => Promise.resolve(t)
  };
}
By(), FA(), n5(), kt(), ur(), bd(), Sn(), F$(), $o(), EPe(), E(), Yi(), Sn(), Lt(), BO(), n5(), Gl(), vs(), v_();
var nSI = Xa("extensions-editor-label-icon", yt.extensions, D(6840, null)),
  qNb = class z_u extends MA {
    constructor(e) {
      super(), this._extension = e;
    }
    get typeId() {
      return z_u.ID;
    }
    get capabilities() {
      return 10;
    }
    get resource() {
      return st.from({
        scheme: Mt.extension,
        path: MT(this._extension.identifier.id, "extension")
      });
    }
    get extension() {
      return this._extension;
    }
    getName() {
      return D(6841, null, this._extension.displayName);
    }
    getIcon() {
      return nSI;
    }
    matches(e) {
      return super.matches(e) ? !0 : e instanceof z_u && Yc(this._extension.identifier, e._extension.identifier);
    }
  };
qNb.ID = "workbench.extensions.input2";
var iSI = qNb;
Xi(), sb(), Gs(), Rr(), fo(), er(), fs(), M0(), Vp(), au(), Yi(), Vi(), Eo(), NTe(), id(), QMs(), ao(), bs(), kTt(), Rs(), Ri(), jp(), Rw(), Ns(), _d(), g$(), FOn(), zp(), wr(), E();
var zNb = "update.showCurrentReleaseNotes",
  LQs = "update.restartToUpdate";
YT(), Gu(), Rk(), qxt();