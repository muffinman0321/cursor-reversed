mQn.ID = "workbench.contrib.webviewPanel", mQn = re([C(0, hn), C(1, ys)], mQn), ls(mQn.ID, mQn, ds.BlockStartup), yn.as(Bh.EditorFactory).registerEditorSerializer(asn.ID, asn), un(nxt, CZo, 1), Ye(l1k), Ye(u1k), Ye(d1k), Ye(h1k), Ye(p1k), I(), Mn(), un(qQo, e4b, 1), I(), wm(), Mn(), pr(), W0(), ms(), Nc(), I(), we(), hi(), Ui(), Qt(), nt(), ZZ(), rQ();
var gQn = class extends asn {
  constructor(e, t, n) {
    super(e), this._instantiationService = t, this._webviewService = n;
  }
  serialize(e) {
    const t = e.isDirty(),
      n = {
        ...this.toJson(e),
        editorResource: e.resource.toJSON(),
        dirty: t,
        backupId: t ? e.backupId : void 0
      };
    try {
      return JSON.stringify(n);
    } catch {
      return;
    }
  }
  fromJson(e) {
    return {
      ...super.fromJson(e),
      editorResource: Ae.from(e.editorResource),
      dirty: e.dirty
    };
  }
  deserialize(e, t) {
    const n = this.fromJson(JSON.parse(t)),
      i = zOm(this._webviewService, n),
      r = this._instantiationService.createInstance(Z2, {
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
gQn.ID = Z2.typeId, gQn = re([C(0, nxt), C(1, wt), C(2, Hae)], gQn);
function zOm(e, t) {
  const n = e.createWebviewOverlay({
    providedViewType: t.viewType,
    origin: t.origin,
    title: void 0,
    options: {
      purpose: "customEditor",
      enableFindWidget: t.webviewOptions.enableFindWidget,
      retainContextWhenHidden: t.webviewOptions.retainContextWhenHidden
    },
    contentOptions: t.contentOptions,
    extension: t.extension
  });
  return n.state = t.state, n;
}
var fQn = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this._instantiationService = e, this._workingCopyBackupService = n, this._webviewService = i, this._register(t.registerHandler(this));
  }
  handles(e) {
    return e.resource.scheme === ft.vscodeCustomEditor;
  }
  isOpen(e, t) {
    if (!this.handles(e)) return !1;
    if (e.resource.authority === "jupyter-notebook-ipynb" && t instanceof BC) try {
      const n = JSON.parse(e.resource.query),
        i = Ae.from(n);
      return xc(i, t.resource);
    } catch {
      return !1;
    }
    if (!(t instanceof Z2) || e.resource.authority !== t.viewType.replace(/[^a-z0-9\-_]/gi, "-").toLowerCase()) return !1;
    try {
      const n = JSON.parse(e.resource.query),
        i = Ae.from(n);
      return xc(i, t.resource);
    } catch {
      return !1;
    }
  }
  async createEditor(e) {
    const t = await this._workingCopyBackupService.resolve(e);
    if (!t?.meta) throw new Error(`No backup found for custom editor: ${e.resource}`);
    const n = t.meta,
      i = jOm(n.extension?.id, n.extension?.location),
      r = zOm(this._webviewService, {
        viewType: n.viewType,
        origin: n.webview.origin,
        webviewOptions: n.webview.options,
        contentOptions: qOm(n.webview.options),
        state: n.webview.state,
        extension: i
      }),
      s = this._instantiationService.createInstance(Z2, {
        resource: Ae.revive(n.editorResource),
        viewType: n.viewType,
        iconPath: VOm(n.iconPath)
      }, r, {
        backupId: n.backupId
      });
    return s.updateGroup(0), s;
  }
};
fQn.ID = "workbench.contrib.complexCustomWorkingCopyEditorHandler", fQn = re([C(0, wt), C(1, ome), C(2, wH), C(3, Hae), C(4, Dvr)], fQn), I(), br(), Ct(), we(), hi(), Ui(), Ir(), Qt(), Cc(), Wi(), nt(), pr(), Vn(), ul(), Nc(), Rz(), I(), r$();
var g1k = class {
  constructor(e) {
    this._references = new Map(), this._uriIdentityService = e;
  }
  async getAllModels(e) {
    const t = `${e.toString()}@@@`,
      n = [];
    for (const [i, r] of this._references) i.startsWith(t) && r.model && n.push(await r.model);
    return n;
  }
  async get(e, t) {
    const n = this.key(e, t);
    return this._references.get(n)?.model;
  }
  tryRetain(e, t) {
    const n = this.key(e, t),
      i = this._references.get(n);
    if (i) return i.counter++, i.model.then(r => {
      const s = f6(() => {
        --i.counter <= 0 && (i.model.then(o => o.dispose()), this._references.delete(n));
      });
      return {
        object: r,
        dispose: s,
        [Symbol.dispose]: s
      };
    });
  }
  add(e, t, n) {
    const i = this.key(e, t);
    if (this._references.get(i)) throw new Error("Model already exists");
    return this._references.set(i, {
      viewType: t,
      model: n,
      counter: 0
    }), this.tryRetain(e, t);
  }
  disposeAllModelsForView(e) {
    for (const [t, n] of this._references) n.viewType === e && (n.model.then(i => i.dispose()), this._references.delete(t));
  }
  key(e, t) {
    return e = this._uriIdentityService.asCanonicalUri(e), `${e.toString()}@@@${t}`;
  }
};
Gc(), qx(), $i(), I(), Ct(), we(), ut(), Iz(), I(), br(), we(), ut(), wm(), pr();
var Ixe = Object.freeze({
    viewType: "viewType",
    displayName: "displayName",
    selector: "selector",
    priority: "priority"
  }),
  f1k = {
    description: k(5378, null),
    type: "array",
    defaultSnippets: [{
      body: [{
        [Ixe.viewType]: "$1",
        [Ixe.displayName]: "$2",
        [Ixe.selector]: [{
          filenamePattern: "$3"
        }]
      }]
    }],
    items: {
      type: "object",
      required: [Ixe.viewType, Ixe.displayName, Ixe.selector],
      properties: {
        [Ixe.viewType]: {
          type: "string",
          markdownDescription: k(5379, null)
        },
        [Ixe.displayName]: {
          type: "string",
          description: k(5380, null)
        },
        [Ixe.selector]: {
          type: "array",
          description: k(5381, null),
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
                description: k(5382, null)
              }
            }
          }
        },
        [Ixe.priority]: {
          type: "string",
          markdownDeprecationMessage: k(5383, null),
          enum: ["default", "option"],
          markdownEnumDescriptions: [k(5384, null), k(5385, null)],
          default: "default"
        }
      }
    }
  },
  v1k = Iw.registerExtensionPoint({
    extensionPoint: "customEditors",
    deps: [BJt],
    jsonSchema: f1k,
    activationEventsGenerator: (e, t) => {
      for (const n of e) {
        const i = n[Ixe.viewType];
        i && t.push(`onCustomEditor:${i}`);
      }
    }
  }),
  _1k = class extends Ee {
    constructor() {
      super(...arguments), this.type = "table";
    }
    shouldRender(e) {
      return !!e.contributes?.customEditors;
    }
    render(e) {
      const t = e.contributes?.customEditors || [];
      if (!t.length) return {
        data: {
          headers: [],
          rows: []
        },
        dispose: () => {}
      };
      const n = [k(5386, null), k(5387, null), k(5388, null)],
        i = t.map(r => [r.viewType, r.priority ?? "", id(r.selector.map(s => s.filenamePattern)).join(", ")]);
      return {
        data: {
          headers: n,
          rows: i
        },
        dispose: () => {}
      };
    }
  };
yn.as(TL.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "customEditors",
  label: k(5389, null),
  access: {
    canToggle: !1
  },
  renderer: new uc(_1k)
}), qx();
var VAa = class HLr extends Ee {
  constructor(t) {
    super(), this._editors = new Map(), this._onChange = this._register(new be()), this.onChange = this._onChange.event, this._memento = new b9(HLr.CUSTOM_EDITORS_STORAGE_ID, t);
    const n = this._memento.getMemento(0, 1);
    for (const i of n[HLr.CUSTOM_EDITORS_ENTRY_ID] || []) this.add(new _3p(i));
    this._register(v1k.setHandler(i => {
      this.update(i);
    }));
  }
  update(t) {
    this._editors.clear();
    for (const i of t) for (const r of i.value) this.add(new _3p({
      id: r.viewType,
      displayName: r.displayName,
      providerDisplayName: i.description.isBuiltin ? k(5375, null) : i.description.displayName || i.description.identifier.value,
      selector: r.selector || [],
      priority: y1k(r, i.description)
    }));
    const n = this._memento.getMemento(0, 1);
    n[HLr.CUSTOM_EDITORS_ENTRY_ID] = Array.from(this._editors.values()), this._memento.saveMemento(), this._onChange.fire();
  }
  [Symbol.iterator]() {
    return this._editors.values();
  }
  get(t) {
    return this._editors.get(t);
  }
  getContributedEditors(t) {
    return Array.from(this._editors.values()).filter(n => n.matches(t));
  }
  add(t) {
    if (this._editors.has(t.id)) {
      console.error(`Custom editor with id '${t.id}' already registered`);
      return;
    }
    this._editors.set(t.id, t);
  }
};
VAa.CUSTOM_EDITORS_STORAGE_ID = "customEditors", VAa.CUSTOM_EDITORS_ENTRY_ID = "editors";
var b1k = VAa;
function y1k(e, t) {
  switch (e.priority) {
    case _b.default:
    case _b.option:
      return e.priority;
    case _b.builtin:
      return t.isBuiltin ? _b.builtin : _b.default;
    default:
      return _b.default;
  }
}
var qAa = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this.editorService = n, this.editorGroupService = i, this.instantiationService = r, this.uriIdentityService = s, this.editorResolverService = o, this._untitledCounter = 0, this._editorResolverDisposables = this._register(new We()), this._editorCapabilities = new Map(), this._onDidChangeEditorTypes = this._register(new be()), this.onDidChangeEditorTypes = this._onDidChangeEditorTypes.event, this._fileEditorFactory = yn.as(Bh.EditorFactory).getFileEditorFactory(), this._models = new g1k(this.uriIdentityService), this._contributedEditors = this._register(new b1k(t)), this.editorResolverService.bufferChangeEvents(this.registerContributionPoints.bind(this)), this._register(this._contributedEditors.onChange(() => {
      this.editorResolverService.bufferChangeEvents(this.registerContributionPoints.bind(this)), this._onDidChangeEditorTypes.fire();
    }));
    const a = {
        contextKey: Y5b,
        getGroupContextKeyValue: u => this.getActiveCustomEditorId(u),
        onDidChange: this.onDidChangeEditorTypes
      },
      c = {
        contextKey: X5b,
        getGroupContextKeyValue: u => this.getCustomEditorIsEditable(u),
        onDidChange: this.onDidChangeEditorTypes
      };
    this._register(this.editorGroupService.registerContextKeyProvider(a)), this._register(this.editorGroupService.registerContextKeyProvider(c)), e.isDisposed || this._register(e.onDidRunOperation(u => {
      u.isOperation(2) && this.handleMovedFileInOpenedFileEditors(u.resource, this.uriIdentityService.asCanonicalUri(u.target.resource));
    }));
    const l = 105;
    this._register(T9e.addImplementation(l, "custom-editor", () => this.withActiveCustomEditor(u => u.undo()))), this._register(E9e.addImplementation(l, "custom-editor", () => this.withActiveCustomEditor(u => u.redo())));
  }
  getEditorTypes() {
    return [...this._contributedEditors];
  }
  withActiveCustomEditor(e) {
    const t = this.editorService.activeEditor;
    if (t instanceof Z2) {
      const n = e(t);
      return n || !0;
    }
    return !1;
  }
  registerContributionPoints() {
    this._editorResolverDisposables.clear();
    for (const e of this._contributedEditors) for (const t of e.selector) t.filenamePattern && this._editorResolverDisposables.add(this.editorResolverService.registerEditor(t.filenamePattern, {
      id: e.id,
      label: e.displayName,
      detail: e.providerDisplayName,
      priority: e.priority
    }, {
      singlePerResource: () => !(this.getCustomEditorCapabilities(e.id)?.supportsMultipleEditorsPerDocument ?? !1)
    }, {
      createEditorInput: ({
        resource: n
      }, i) => ({
        editor: Z2.create(this.instantiationService, n, e.id, i.id)
      }),
      createUntitledEditorInput: ({
        resource: n
      }, i) => ({
        editor: Z2.create(this.instantiationService, n ?? Ae.from({
          scheme: ft.untitled,
          authority: `Untitled-${this._untitledCounter++}`
        }), e.id, i.id)
      }),
      createDiffEditorInput: (n, i) => ({
        editor: this.createDiffEditorInput(n, e.id, i)
      })
    }));
  }
  createDiffEditorInput(e, t, n) {
    const i = Z2.create(this.instantiationService, al(e.modified.resource), t, n.id, {
        customClasses: "modified"
      }),
      r = Z2.create(this.instantiationService, al(e.original.resource), t, n.id, {
        customClasses: "original"
      });
    return this.instantiationService.createInstance(rI, e.label, e.description, r, i, !0);
  }
  get models() {
    return this._models;
  }
  getCustomEditor(e) {
    return this._contributedEditors.get(e);
  }
  getContributedCustomEditors(e) {
    return new SZo(this._contributedEditors.getContributedEditors(e));
  }
  getUserConfiguredCustomEditors(e) {
    const t = this.editorResolverService.getAssociationsForResource(e);
    return new SZo(id(t.map(n => this._contributedEditors.get(n.viewType))));
  }
  getAllCustomEditors(e) {
    return new SZo([...this.getUserConfiguredCustomEditors(e).allEditors, ...this.getContributedCustomEditors(e).allEditors]);
  }
  registerCustomEditorCapabilities(e, t) {
    if (this._editorCapabilities.has(e)) throw new Error(`Capabilities for ${e} already set`);
    return this._editorCapabilities.set(e, t), en(() => {
      this._editorCapabilities.delete(e);
    });
  }
  getCustomEditorCapabilities(e) {
    return this._editorCapabilities.get(e);
  }
  getActiveCustomEditorId(e) {
    const t = e.activeEditorPane;
    return t?.input?.resource && t?.input instanceof Z2 ? t.input.viewType : "";
  }
  getCustomEditorIsEditable(e) {
    const t = e.activeEditorPane;
    return t?.input?.resource ? t?.input instanceof Z2 : !1;
  }
  async handleMovedFileInOpenedFileEditors(e, t) {
    if (o1(e).toLowerCase() === o1(t).toLowerCase()) return;
    const n = this.getAllCustomEditors(t);
    if (!n.allEditors.some(r => r.priority !== _b.option)) return;
    const i = new Map();
    for (const r of this.editorGroupService.groups) for (const s of r.editors) if (this._fileEditorFactory.isFileEditor(s) && !(s instanceof Z2) && xc(s.resource, t)) {
      let o = i.get(r.id);
      o || (o = [], i.set(r.id, o)), o.push(s);
    }
    if (i.size) for (const [r, s] of i) this.editorService.replaceEditors(s.map(o => {
      let a;
      if (n.defaultEditor) {
        const c = n.defaultEditor.id;
        a = Z2.create(this.instantiationService, t, c, r);
      } else a = {
        resource: t,
        options: {
          override: yS.id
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
qAa = re([C(0, Mi), C(1, _n), C(2, hn), C(3, ys), C(4, wt), C(5, xa), C(6, Vx)], qAa), un(Dvr, qAa, 1), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(oWe, oWe.ID, "Webview Editor"), [new uc(Z2)]), yn.as(Bh.EditorFactory).registerEditorSerializer(gQn.ID, gQn), ls(fQn.ID, fQn, ds.BlockStartup), I(), _h(), Mn(), pr(), un(k_r, WQo, 1), yn.as(gu.Configuration).registerConfiguration(V5p), I(), ut(), Hr(), pr(), ni(), Mn(), Bg(), ES(), ms(), wm(), I(), hi(), Qt(), ut(), Bx(), Xw(), ga(), Si(), hh();
var S1k = Fi("extensions-editor-label-icon", Oe.extensions, k(6840, null)),
  KOm = class y7a extends p0 {
    constructor(t) {
      super(), this._extension = t;
    }
    get typeId() {
      return y7a.ID;
    }
    get capabilities() {
      return 10;
    }
    get resource() {
      return Ae.from({
        scheme: ft.extension,
        path: Lw(this._extension.identifier.id, "extension")
      });
    }
    get extension() {
      return this._extension;
    }
    getName() {
      return k(6841, null, this._extension.displayName);
    }
    getIcon() {
      return S1k;
    }
    matches(t) {
      return super.matches(t) ? !0 : t instanceof y7a && Ao(this._extension.identifier, t._extension.identifier);
    }
  };
KOm.ID = "workbench.extensions.input2";
var csn = KOm;
I(), Jt(), tg(), Ff(), kx(), $U(), zo(), br(), Kvn(), Lr(), ii(), Ct(), Hr(), we(), hi(), qn(), Ir(), Qt(), eo(), wd(), Vp(), El(), ut(), ni(), dn(), ka(), Bg(), Xw(), nt(), tr(), lo(), Vn(), rf(), oc(), us(), BA(), I(), we(), Jt(), Ct(), V_(), I$(), pr(), nt(), ut(), Em(), Xw(), rf(), S$(), ii(), lo(), My(), us(), kx(), jc(), Ar(), Zp(), g0e(), qn(), kg(), Tm(), mc(), Si(), wm(), Xre(), HP(), oc(), yu();
var vQn = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.extensionService = e, this.openerService = t, this.hoverService = n, this.extensionFeaturesManagementService = i, this.type = "element";
  }
  shouldRender(e) {
    const t = new Bu(Joe(e.publisher, e.name));
    return this.extensionService.extensions.some(n => Bu.equals(n.identifier, t)) ? !!e.main || !!e.browser : !1;
  }
  render(e) {
    const t = new We(),
      n = new Bu(Joe(e.publisher, e.name)),
      i = t.add(new be());
    return t.add(this.extensionService.onDidChangeExtensionsStatus(r => {
      r.some(s => Bu.equals(s, n)) && i.fire(this.createElement(e, t));
    })), t.add(this.extensionFeaturesManagementService.onDidChangeAccessData(r => i.fire(this.createElement(e, t)))), {
      onDidChange: i.event,
      data: this.createElement(e, t),
      dispose: () => t.dispose()
    };
  }
  createElement(e, t) {
    const n = ze(".runtime-status"),
      i = new Bu(Joe(e.publisher, e.name)),
      r = this.extensionService.getExtensionsStatus()[i.value];
    if (this.extensionService.extensions.some(o => Bu.equals(o.identifier, i))) {
      const o = new Lc();
      o.appendMarkdown(`### ${k(6259, null)}

`), r.activationTimes ? r.activationTimes.activationReason.startup ? o.appendMarkdown(`Activated on Startup: \`${r.activationTimes.activateCallTime}ms\``) : o.appendMarkdown(`Activated by \`${r.activationTimes.activationReason.activationEvent}\` event: \`${r.activationTimes.activateCallTime}ms\``) : o.appendMarkdown("Not yet activated"), this.renderMarkdown(o, n, t);
    }
    const s = yn.as(TL.ExtensionFeaturesRegistry).getExtensionFeatures();
    for (const o of s) {
      const a = this.extensionFeaturesManagementService.getAccessData(i, o.id);
      if (a) {
        if (this.renderMarkdown(new Lc(`
 ### ${k(6260, null, o.label)}

`), n, t), a.accessTimes.length) {
          const l = Ze(n, ze(".feature-chart-description", void 0, k(6261, null, a?.accessTimes.length, o.accessDataLabel ?? o.label)));
          l.style.marginBottom = "8px", this.renderRequestsChart(n, a.accessTimes, t);
        }
        const c = a?.current?.status;
        if (c) {
          const l = new Lc();
          c?.severity === Ws.Error && l.appendMarkdown(`$(${YSe.id}) ${c.message}

`), c?.severity === Ws.Warning && l.appendMarkdown(`$(${zN.id}) ${c.message}

`), l.value && this.renderMarkdown(l, n, t);
        }
      }
    }
    if (r.runtimeErrors.length || r.messages.length) {
      const o = new Lc();
      if (r.runtimeErrors.length) {
        const c = r.runtimeErrorsTotalCount > r.runtimeErrors.length ? k(6262, null, r.runtimeErrorsTotalCount, r.runtimeErrors.length) : k(6263, null, r.runtimeErrorsTotalCount);
        o.appendMarkdown(`
 ### ${c}
`);
        for (const l of r.runtimeErrors) o.appendMarkdown(`$(${Oe.error.id})&nbsp;${Wm(l)}

`);
      }
      if (r.messages.length) {
        const c = r.messagesTotalCount > r.messages.length ? k(6264, null, r.messagesTotalCount, r.messages.length) : k(6265, null, r.messagesTotalCount);
        o.appendMarkdown(`
 ### ${c}
`);
        for (const l of r.messages) o.appendMarkdown(`$(${(l.type === Ws.Error ? Oe.error : l.type === Ws.Warning ? Oe.warning : Oe.info).id})&nbsp;${l.message}

`);
      }
      o.value && this.renderMarkdown(o, n, t);
    }
    return n;
  }
  renderMarkdown(e, t, n) {
    const {
      element: i,
      dispose: r
    } = a0e({
      value: e.value,
      isTrusted: e.isTrusted,
      supportThemeIcons: !0
    }, {
      actionHandler: {
        callback: s => this.openerService.open(s, {
          allowCommands: !!e.isTrusted
        }).catch(Vr),
        disposables: n
      }
    });
    n.add(en(r)), Ze(t, i);
  }
  renderRequestsChart(e, t, n) {
    const s = {
        top: 0,
        right: 4,
        bottom: 20,
        left: 4
      },
      o = 450 - s.left - s.right,
      a = 250 - s.top - s.bottom,
      c = Ze(e, ze(".feature-chart-container"));
    c.style.position = "relative";
    const l = Ze(c, ze(".feature-chart-tooltip"));
    l.style.position = "absolute", l.style.width = "0px", l.style.height = "0px";
    let u = 100;
    const h = new Map();
    for (const D of t) {
      const L = `${D.getDate()} ${D.toLocaleString("default", {
        month: "short"
      })}`;
      h.set(L, (h.get(L) ?? 0) + 1), u = Math.max(u, h.get(L));
    }
    const p = new Date(),
      g = [];
    for (let D = 0; D <= 30; D++) {
      const L = new Date(p);
      L.setDate(p.getDate() - (30 - D));
      const O = `${L.getDate()} ${L.toLocaleString("default", {
          month: "short"
        })}`,
        F = h.get(O) ?? 0,
        H = D / 30 * o,
        B = a - F / u * a;
      g.push({
        x: H,
        y: B,
        date: O,
        count: F
      });
    }
    const f = Ze(c, ze(".feature-chart")),
      v = Ze(f, ze.SVG("svg"));
    v.setAttribute("width", "450px"), v.setAttribute("height", "250px"), v.setAttribute("viewBox", "0 0 450 250");
    const b = ze.SVG("g");
    b.setAttribute("transform", `translate(${s.left},${s.top})`), v.appendChild(b);
    const y = ze.SVG("line");
    y.setAttribute("x1", "0"), y.setAttribute("y1", `${a}`), y.setAttribute("x2", `${o}`), y.setAttribute("y2", `${a}`), y.setAttribute("stroke", Ps(Bss)), y.setAttribute("stroke-width", "1px"), b.appendChild(y);
    for (let D = 1; D <= 30; D += 7) {
      const L = new Date(p);
      L.setDate(p.getDate() - (30 - D));
      const O = `${L.getDate()} ${L.toLocaleString("default", {
          month: "short"
        })}`,
        F = D / 30 * o,
        H = ze.SVG("line");
      H.setAttribute("x1", `${F}`), H.setAttribute("y1", `${a}`), H.setAttribute("x2", `${F}`), H.setAttribute("y2", `${a + 10}`), H.setAttribute("stroke", Ps(Bss)), H.setAttribute("stroke-width", "1px"), b.appendChild(H);
      const B = ze.SVG("line");
      B.setAttribute("x1", `${F}`), B.setAttribute("y1", "0"), B.setAttribute("x2", `${F}`), B.setAttribute("y2", `${a}`), B.setAttribute("stroke", Ps(VWc)), B.setAttribute("stroke-width", "1px"), b.appendChild(B);
      const G = ze.SVG("text");
      G.setAttribute("x", `${F}`), G.setAttribute("y", "250"), G.setAttribute("text-anchor", "middle"), G.setAttribute("fill", Ps(pd)), G.setAttribute("font-size", "10px"), G.textContent = O, b.appendChild(G);
    }
    const w = ze.SVG("polyline");
    w.setAttribute("fill", "none"), w.setAttribute("stroke", Ps(jWc)), w.setAttribute("stroke-width", "2px"), w.setAttribute("points", g.map(D => `${D.x},${D.y}`).join(" ")), b.appendChild(w);
    const E = ze.SVG("circle");
    E.setAttribute("r", "4px"), E.style.display = "none", b.appendChild(E);
    const x = n.add(new on()),
      A = D => {
        const L = v.getBoundingClientRect(),
          O = D.clientX - L.left - s.left;
        let F,
          H = 1 / 0;
        g.forEach(B => {
          const G = Math.abs(B.x - O);
          G < H && (H = G, F = B);
        }), F ? (E.setAttribute("cx", `${F.x}`), E.setAttribute("cy", `${F.y}`), E.style.display = "block", l.style.left = `${F.x + 24}px`, l.style.top = `${F.y + 14}px`, x.value = this.hoverService.showInstantHover({
          content: new Lc(`${F.date}: ${F.count} requests`),
          target: l,
          appearance: {
            showPointer: !0,
            skipFadeInAnimation: !0
          }
        })) : x.value = void 0;
      };
    v.addEventListener("mousemove", A), n.add(en(() => v.removeEventListener("mousemove", A)));
    const M = () => {
      E.style.display = "none", x.value = void 0;
    };
    v.addEventListener("mouseleave", M), n.add(en(() => v.removeEventListener("mouseleave", M)));
  }
};
vQn.ID = "runtimeStatus", vQn = re([C(0, Ua), C(1, zs), C(2, _a), C(3, _Ie)], vQn);
var zAa = {
    id: vQn.ID,
    label: k(6266, null),
    access: {
      canToggle: !1
    },
    renderer: new uc(vQn)
  },
  KAa = class extends GW {
    constructor(e, t, n, i) {
      super(n), this.manifest = e, this.feature = t, this.instantiationService = i, this.featureView = this._register(new on()), this.layoutParticipants = [], this.extensionId = new Bu(Joe(e.publisher, e.name)), this.domNode = ze("div.subcontent.feature-contributions"), this.create();
    }
    layout(e, t) {
      this.layoutParticipants.forEach(n => n.layout(e, t));
    }
    create() {
      const e = this.getFeatures();
      if (e.length === 0) {
        Ze(ze(".no-features"), this.domNode).textContent = k(6267, null);
        return;
      }
      const t = this._register(new $V(this.domNode, {
        orientation: Ap.HORIZONTAL,
        proportionalLayout: !0
      }));
      this.layoutParticipants.push({
        layout: (o, a) => {
          t.el.style.height = `${o - 14}px`, t.layout(a);
        }
      });
      const n = ze(".features-list-container"),
        i = this._register(this.createFeaturesList(n));
      i.splice(0, i.length, e);
      const r = ze(".feature-view-container");
      this._register(i.onDidChangeSelection(o => {
        const a = o.elements[0];
        a && this.showFeatureView(a, r);
      }));
      const s = this.feature ? e.findIndex(o => o.id === this.feature) : 0;
      i.setSelection([s === -1 ? 0 : s]), t.addView({
        onDidChange: It.None,
        element: n,
        minimumSize: 100,
        maximumSize: Number.POSITIVE_INFINITY,
        layout: (o, a, c) => {
          n.style.width = `${o}px`, i.layout(c, o);
        }
      }, 200, void 0, !0), t.addView({
        onDidChange: It.None,
        element: r,
        minimumSize: 500,
        maximumSize: Number.POSITIVE_INFINITY,
        layout: (o, a, c) => {
          r.style.width = `${o}px`, this.featureViewDimension = {
            height: c,
            width: o
          }, this.layoutFeatureView();
        }
      }, _R.Distribute, void 0, !0), t.style({
        separatorBorder: this.theme.getColor(q6o)
      });
    }
    createFeaturesList(e) {
      const t = this.instantiationService.createInstance(YAa, this.extensionId),
        n = new k1k();
      return this.instantiationService.createInstance(WV, "ExtensionFeaturesList", Ze(e, ze(".features-list-wrapper")), n, [t], {
        multipleSelectionSupport: !1,
        setRowLineHeight: !1,
        horizontalScrolling: !1,
        accessibilityProvider: {
          getAriaLabel(r) {
            return r?.label ?? "";
          },
          getWidgetAriaLabel() {
            return k(6268, null);
          }
        },
        openOnSingleClick: !0
      });
    }
    layoutFeatureView() {
      this.featureView.value?.layout(this.featureViewDimension?.height, this.featureViewDimension?.width);
    }
    showFeatureView(e, t) {
      this.featureView.value?.feature.id !== e.id && (Hd(t), this.featureView.value = this.instantiationService.createInstance(XAa, this.extensionId, this.manifest, e), t.appendChild(this.featureView.value.domNode), this.layoutFeatureView());
    }
    getFeatures() {
      const e = yn.as(TL.ExtensionFeaturesRegistry).getExtensionFeatures().filter(n => {
          const i = this.getRenderer(n),
            r = i?.shouldRender(this.manifest);
          return i?.dispose(), r;
        }).sort((n, i) => n.label.localeCompare(i.label)),
        t = this.getRenderer(zAa);
      return t?.shouldRender(this.manifest) && e.splice(0, 0, zAa), t?.dispose(), e;
    }
    getRenderer(e) {
      return e.renderer ? this.instantiationService.createInstance(e.renderer) : void 0;
    }
  };
KAa = re([C(2, Gr), C(3, wt)], KAa);
var k1k = class {
    getHeight() {
      return 22;
    }
    getTemplateId() {
      return "extensionFeatureDescriptor";
    }
  },
  YAa = class {
    constructor(e, t) {
      this.extensionId = e, this.extensionFeaturesManagementService = t, this.templateId = "extensionFeatureDescriptor";
    }
    renderTemplate(e) {
      e.classList.add("extension-feature-list-item");
      const t = Ze(e, ze(".extension-feature-label")),
        n = Ze(e, ze(".extension-feature-disabled-label"));
      n.textContent = k(6269, null);
      const i = Ze(e, ze(".extension-feature-status"));
      return {
        label: t,
        disabledElement: n,
        statusElement: i,
        disposables: new We()
      };
    }
    renderElement(e, t, n) {
      n.disposables.clear(), n.label.textContent = e.label, n.disabledElement.style.display = e.id === zAa.id || this.extensionFeaturesManagementService.isEnabled(this.extensionId, e.id) ? "none" : "inherit", n.disposables.add(this.extensionFeaturesManagementService.onDidChangeEnablement(({
        extension: s,
        featureId: o,
        enabled: a
      }) => {
        Bu.equals(s, this.extensionId) && o === e.id && (n.disabledElement.style.display = a ? "none" : "inherit");
      }));
      const i = n.statusElement.className,
        r = () => {
          const s = this.extensionFeaturesManagementService.getAccessData(this.extensionId, e.id);
          s?.current?.status ? (n.statusElement.style.display = "inherit", n.statusElement.className = `${i} ${KHe.className(s.current.status.severity)}`) : n.statusElement.style.display = "none";
        };
      r(), n.disposables.add(this.extensionFeaturesManagementService.onDidChangeAccessData(({
        extension: s,
        featureId: o
      }) => {
        Bu.equals(s, this.extensionId) && o === e.id && r();
      }));
    }
    disposeElement(e, t, n, i) {
      n.disposables.dispose();
    }
    disposeTemplate(e) {
      e.disposables.dispose();
    }
  };
YAa = re([C(1, _Ie)], YAa);
var XAa = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this.extensionId = e, this.manifest = t, this.feature = n, this.openerService = i, this.instantiationService = r, this.extensionFeaturesManagementService = s, this.dialogService = o, this.layoutParticipants = [], this._contentChangeListener = this._register(new on()), this.domNode = ze(".extension-feature-content"), this.create(this.domNode);
  }
  create(e) {
    const t = Ze(e, ze(".feature-header")),
      n = Ze(t, ze(".feature-title"));
    if (n.textContent = this.feature.label, this.feature.access.canToggle) {
      const c = Ze(t, ze(".feature-actions")),
        l = new Kx(c, RI);
      this.updateButtonLabel(l), this._register(this.extensionFeaturesManagementService.onDidChangeEnablement(({
        extension: u,
        featureId: h
      }) => {
        Bu.equals(u, this.extensionId) && h === this.feature.id && this.updateButtonLabel(l);
      })), this._register(l.onDidClick(async () => {
        const u = this.extensionFeaturesManagementService.isEnabled(this.extensionId, this.feature.id);
        (await this.dialogService.confirm({
          title: k(6270, null, this.feature.label),
          message: u ? k(6271, null, this.manifest.displayName ?? this.extensionId.value, this.feature.label) : k(6272, null, this.manifest.displayName ?? this.extensionId.value, this.feature.label),
          custom: !0,
          primaryButton: k(u ? 6273 : 6274, null),
          cancelButton: k(6275, null)
        })).confirmed && this.extensionFeaturesManagementService.setEnablement(this.extensionId, this.feature.id, !u);
      }));
    }
    const i = Ze(e, ze(".feature-body")),
      r = ze(".feature-body-content"),
      s = this._register(new JO(r, {}));
    if (Ze(i, s.getDomNode()), this.layoutParticipants.push({
      layout: () => s.scanDomNode()
    }), s.scanDomNode(), this.feature.description) {
      const c = Ze(r, ze(".feature-description"));
      c.textContent = this.feature.description;
    }
    const o = this.extensionFeaturesManagementService.getAccessData(this.extensionId, this.feature.id);
    o?.current?.status && Ze(r, ze(".feature-status", void 0, ze(`span${Ft.asCSSSelector(o.current.status.severity === Ws.Error ? YSe : o.current.status.severity === Ws.Warning ? zN : UQ)}`, void 0), ze("span", void 0, o.current.status.message)));
    const a = Ze(r, ze(".feature-content"));
    if (this.feature.renderer) {
      const c = this.instantiationService.createInstance(this.feature.renderer);
      c.type === "table" ? this.renderTableData(a, c) : c.type === "markdown" ? this.renderMarkdownData(a, c) : c.type === "markdown+table" ? this.renderMarkdownAndTableData(a, c) : c.type === "element" && this.renderElementData(a, c);
    }
  }
  updateButtonLabel(e) {
    e.label = this.extensionFeaturesManagementService.isEnabled(this.extensionId, this.feature.id) ? k(6276, null) : k(6277, null);
  }
  renderTableData(e, t) {
    const n = this._register(t.render(this.manifest)),
      i = this._register(new on());
    n.onDidChange && (this._contentChangeListener.value = n.onDidChange(r => {
      Hd(e), i.value = this.renderTable(r, e);
    })), i.value = this.renderTable(n.data, e);
  }
  renderTable(e, t) {
    const n = new We();
    return Ze(t, ze("table", void 0, ze("tr", void 0, ...e.headers.map(i => ze("th", void 0, i))), ...e.rows.map(i => ze("tr", void 0, ...i.map(r => {
      if (typeof r == "string") return ze("td", void 0, ze("p", void 0, r));
      const s = Array.isArray(r) ? r : [r];
      return ze("td", void 0, ...s.map(o => {
        const a = [];
        if (JT(r)) {
          const c = ze("", void 0);
          this.renderMarkdown(r, c), a.push(c);
        } else if (o instanceof Tns) {
          const c = ze("");
          n.add(new Cve(c, dp, CXe)).set(o), a.push(c);
        } else o instanceof Ri && (a.push(ze("span", {
          class: "colorBox",
          style: "background-color: " + Ri.Format.CSS.format(o)
        }, "")), a.push(ze("code", void 0, Ri.Format.CSS.formatHex(o))));
        return a;
      }).flat());
    }))))), n;
  }
  renderMarkdownAndTableData(e, t) {
    const n = this._register(t.render(this.manifest));
    n.onDidChange && (this._contentChangeListener.value = n.onDidChange(i => {
      Hd(e), this.renderMarkdownAndTable(i, e);
    })), this.renderMarkdownAndTable(n.data, e);
  }
  renderMarkdownData(e, t) {
    e.classList.add("markdown");
    const n = this._register(t.render(this.manifest));
    n.onDidChange && (this._contentChangeListener.value = n.onDidChange(i => {
      Hd(e), this.renderMarkdown(i, e);
    })), this.renderMarkdown(n.data, e);
  }
  renderMarkdown(e, t) {
    const {
      element: n,
      dispose: i
    } = a0e({
      value: e.value,
      isTrusted: e.isTrusted,
      supportThemeIcons: !0
    }, {
      actionHandler: {
        callback: r => this.openerService.open(r, {
          allowCommands: !!e.isTrusted
        }).catch(Vr),
        disposables: this._store
      }
    });
    this._register(en(i)), Ze(t, n);
  }
  renderMarkdownAndTable(e, t) {
    for (const n of e) if (JT(n)) {
      const i = ze("", void 0);
      this.renderMarkdown(n, i), Ze(t, i);
    } else {
      const i = Ze(t, ze("table"));
      this.renderTable(n, i);
    }
  }
  renderElementData(e, t) {
    const n = this._register(t.render(this.manifest));
    n.onDidChange && (this._contentChangeListener.value = n.onDidChange(i => {
      Hd(e), e.appendChild(i);
    })), e.appendChild(n.data);
  }
  layout(e, t) {
    this.layoutParticipants.forEach(n => n.layout(e, t));
  }
};
XAa = re([C(3, zs), C(4, wt), C(5, _Ie), C(6, Mc)], XAa), I(), Jt(), we(), tg(), nt(), Xw(), I(), we(), Jt(), qn(), ut(), ES(), xu(), us(), Ar(), My(), Ct(), nt(), QMe(), Sn(), oc(), yu(), kg(), Qt(), mc(), Xw(), Zp(), Tm(), S$(), lo(), ii(), NE(), jg(), Hr(), rf(), Ff(), di(), pr(), V_(), I(), Si(), ut(), oc(), hh();
var _Qn = Fi("extensions-verified-publisher", Oe.verifiedFilled, k(12661, null)),
  ZAa = Nt("extensionIcon.verifiedForeground", ise, k(12662, null), !1);
ul(), Op(), UA();
var die = class extends Ee {
  constructor() {
    super(...arguments), this._extension = null;
  }
  get extension() {
    return this._extension;
  }
  set extension(e) {
    this._extension = e, this.update();
  }
  update() {
    this.render();
  }
};
function xxe(e, t) {
  const n = new We();
  return n.add(Yt(e, On.CLICK, l$c(t))), n.add(Yt(e, On.KEY_UP, i => {
    const r = new Cu(i);
    (r.equals(ve.Space) || r.equals(ve.Enter)) && (i.preventDefault(), i.stopPropagation(), t());
  })), n;
}