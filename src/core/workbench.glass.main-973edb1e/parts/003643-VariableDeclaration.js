var h3I = t => ({
    type: "string",
    enum: ["always", "explicit", "never", !0, !1],
    enumDescriptions: [D(4928, null), D(4929, null), D(4930, null), D(4931, null), D(4932, null)],
    default: "explicit",
    description: t
  }),
  p3I = t => ({
    type: ["string", "boolean"],
    enum: ["explicit", "never", !0, !1],
    enumDescriptions: [D(4933, null), D(4934, null), D(4935, null), D(4936, null)],
    default: "explicit",
    description: t
  }),
  Wtu = {
    oneOf: [{
      type: "object",
      additionalProperties: {
        type: "string"
      }
    }, {
      type: "array",
      items: {
        type: "string"
      }
    }],
    markdownDescription: D(4937, null, "`#files.autoSave#`"),
    type: ["object", "array"],
    additionalProperties: {
      type: "string",
      enum: ["always", "explicit", "never", !0, !1]
    },
    default: {},
    scope: 6
  },
  Y4b = Object.freeze({
    ...c8e,
    properties: {
      "editor.codeActionsOnSave": Wtu
    }
  }),
  Gtu = {
    oneOf: [{
      type: "object",
      additionalProperties: {
        type: "string"
      }
    }, {
      type: "array",
      items: {
        type: "string"
      }
    }],
    markdownDescription: D(4938, null, "`#files.autoSave#`"),
    type: "object",
    additionalProperties: {
      type: ["string", "boolean"],
      enum: ["explicit", "never", !0, !1]
    },
    default: {}
  },
  m3I = Object.freeze({
    ...c8e,
    properties: {
      "notebook.codeActionsOnSave": Gtu
    }
  }),
  qtu = class extends at {
    constructor(t, e) {
      super(), this.languageFeatures = e, this._onDidChangeSchemaContributions = this._register(new Ze()), this._allProvidedCodeActionKinds = [], this._register(sn.runAndSubscribe(sn.debounce(e.codeActionProvider.onDidChange, () => {}, 1e3), () => {
        this._allProvidedCodeActionKinds = this.getAllProvidedCodeActionKinds(), this.updateConfigurationSchema(this._allProvidedCodeActionKinds), this._onDidChangeSchemaContributions.fire();
      })), this._register(t.registerSchemaContribution({
        getSchemaAdditions: () => this.getKeybindingSchemaAdditions(),
        onDidChange: this._onDidChangeSchemaContributions.event
      }));
    }
    getAllProvidedCodeActionKinds() {
      const t = new Map();
      for (const e of this.languageFeatures.codeActionProvider.allNoModel()) for (const n of e.providedCodeActionKinds ?? []) t.set(n, new PC(n));
      return Array.from(t.values());
    }
    updateConfigurationSchema(t) {
      const e = {
          ...Wtu.properties
        },
        n = {
          ...Gtu.properties
        };
      for (const i of t) dS.Source.contains(i) && !e[i.value] && (e[i.value] = h3I(D(4939, null, i.value)), n[i.value] = p3I(D(4940, null, i.value)));
      Wtu.properties = e, Gtu.properties = n, Ui.as(_p.Configuration).notifyConfigurationSchemaUpdated(Y4b);
    }
    getKeybindingSchemaAdditions() {
      const t = (n, i) => ({
          if: {
            required: ["command"],
            properties: {
              command: {
                const: n
              }
            }
          },
          then: {
            properties: {
              args: {
                required: ["kind"],
                properties: {
                  kind: {
                    anyOf: [{
                      enum: Array.from(i)
                    }, {
                      type: "string"
                    }]
                  }
                }
              }
            }
          }
        }),
        e = n => {
          const i = new Set();
          for (const r of this._allProvidedCodeActionKinds) n.contains(r) && i.add(r.value);
          return Array.from(i);
        };
      return [t(AFc, e(PC.Empty)), t(PFc, e(dS.Refactor)), t(MFc, e(dS.Source))];
    }
  };
qtu = Ae([F(0, Nl), F(1, Dd)], qtu), Ui.as(_p.Configuration).registerConfiguration(Y4b), Ui.as(_p.Configuration).registerConfiguration(m3I), Ui.as(gf.Workbench).registerWorkbenchContribution(qtu, 4), E(), qt(), Ve(), Un();
var f3I = class {
  constructor() {
    this.onDidChangeProviders = sn.None, this.onDidChangeTimeline = sn.None, this.onDidChangeUri = sn.None;
  }
  registerTimelineProvider() {
    return at.None;
  }
  unregisterTimelineProvider() {}
  getSources() {
    return [];
  }
  getTimeline() {}
  setUri(t) {}
};
Cn(xUc, f3I, 1), E(), E(), Lt(), Sn(), qt(), Yi(), nT(), fo(), E(), kt();
var xfe = Qn("workingCopyHistoryService"),
  tJs = 20;
$J(), E(), qt(), Ve(), Sn(), fs(), Rr(), za();
var Con = class UGn {
  constructor(e) {
    this.fileService = e, this.mapSchemeToProvider = new Map(), this.onDidChangeCapabilities = sn.None, this.onDidChangeFile = sn.None;
  }
  static toLocalHistoryFileSystem(e) {
    const n = {
      location: e.location.toString(!0),
      associatedResource: e.associatedResource.toString(!0)
    };
    return e.associatedResource.with({
      scheme: UGn.SCHEMA,
      query: JSON.stringify(n)
    });
  }
  static fromLocalHistoryFileSystem(e) {
    const n = JSON.parse(e.query);
    return {
      location: st.parse(n.location),
      associatedResource: st.parse(n.associatedResource)
    };
  }
  get capabilities() {
    return 2050;
  }
  async withProvider(e) {
    const n = e.scheme;
    let i = this.mapSchemeToProvider.get(n);
    if (!i) {
      const r = this.fileService.getProvider(n);
      r ? i = Promise.resolve(r) : i = new Promise(s => {
        const o = this.fileService.onDidChangeFileSystemProviderRegistrations(a => {
          a.added && a.provider && a.scheme === n && (o.dispose(), s(a.provider));
        });
      }), this.mapSchemeToProvider.set(n, i);
    }
    return i;
  }
  async stat(e) {
    const n = UGn.fromLocalHistoryFileSystem(e).location;
    return Xc(UGn.EMPTY_RESOURCE, n) ? {
      type: R6.File,
      ctime: 0,
      mtime: 0,
      size: 0
    } : (await this.withProvider(n)).stat(n);
  }
  async readFile(e) {
    const n = UGn.fromLocalHistoryFileSystem(e).location;
    if (Xc(UGn.EMPTY_RESOURCE, n)) return Ar.fromString("").buffer;
    const i = await this.withProvider(n);
    if (Lke(i)) return i.readFile(n);
    throw new Error("Unsupported");
  }
  async writeFile(e, n, i) {}
  async mkdir(e) {}
  async readdir(e) {
    return [];
  }
  async rename(e, n, i) {}
  async delete(e, n) {}
  watch(e, n) {
    return at.None;
  }
};
Con.SCHEMA = "vscode-local-history", Con.EMPTY_RESOURCE = st.from({
  scheme: Con.SCHEMA,
  path: "/empty"
}), Con.EMPTY = {
  location: Con.EMPTY_RESOURCE,
  associatedResource: Con.EMPTY_RESOURCE
};
var HQe = Con;
Vi(), ss(), Rr(), ds(), cd(), fs(), G4(), _d(), $o(), ug(), Gu(), NB(), Ep(), Vp(), Xf(), ho(), E(), Lt(), vs(), Ri(), Vi(), v_(), xY();
var ztu = void 0;
function X4b() {
  if (!ztu) {
    const t = {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "numeric"
      },
      e = C7t.DateTimeFormat(oM, t);
    ztu = {
      format: n => e.format(n)
    };
  }
  return ztu;
}
var Q4b = "localHistory:item",
  Amt = ft.equals("timelineItem", Q4b),
  g3I = Xa("localHistory-icon", yt.circleOutline, D(7477, null)),
  v3I = Xa("localHistory-restore", yt.check, D(7478, null));
sh(), hu(), CV(), Ve();
var Vtu = xt(7499, "Local History"),
  nJs = ft.has("config.workbench.localHistory.enabled"),
  Z4b = xt(7500, "Compare with File");
Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.localHistory.compareWithFile",
      title: Z4b,
      menu: {
        id: Nt.TimelineItemContext,
        group: "1_compare",
        order: 1,
        when: Amt
      }
    });
  }
  async run(t, e) {
    const n = t.get(sr),
      i = t.get(xfe),
      {
        entry: r
      } = await WQe(i, e);
    if (r) return n.executeCommand(Sct, ...MQi(r, r.workingCopy.resource));
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.localHistory.compareWithPrevious",
      title: xt(7501, "Compare with Previous"),
      menu: {
        id: Nt.TimelineItemContext,
        group: "1_compare",
        order: 2,
        when: Amt
      }
    });
  }
  async run(t, e) {
    const n = t.get(sr),
      i = t.get(xfe),
      r = t.get(mr),
      {
        entry: s,
        previous: o
      } = await WQe(i, e);
    if (s) return o ? n.executeCommand(Sct, ...MQi(o, s)) : Ytu(s, r);
  }
});
var Ktu = void 0,
  J4b = new pn("localHistoryItemSelectedForCompare", !1, !0);
Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.localHistory.selectForCompare",
      title: xt(7502, "Select for Compare"),
      menu: {
        id: Nt.TimelineItemContext,
        group: "2_compare_with",
        order: 2,
        when: Amt
      }
    });
  }
  async run(t, e) {
    const n = t.get(xfe),
      i = t.get(Dr),
      {
        entry: r
      } = await WQe(n, e);
    r && (Ktu = e, J4b.bindTo(i).set(!0));
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.localHistory.compareWithSelected",
      title: xt(7503, "Compare with Selected"),
      menu: {
        id: Nt.TimelineItemContext,
        group: "2_compare_with",
        order: 1,
        when: ft.and(Amt, J4b)
      }
    });
  }
  async run(t, e) {
    const n = t.get(xfe),
      i = t.get(sr);
    if (!Ktu) return;
    const r = (await WQe(n, Ktu)).entry;
    if (!r) return;
    const {
      entry: s
    } = await WQe(n, e);
    if (s) return i.executeCommand(Sct, ...MQi(r, s));
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.localHistory.open",
      title: xt(7504, "Show Contents"),
      menu: {
        id: Nt.TimelineItemContext,
        group: "3_contents",
        order: 1,
        when: Amt
      }
    });
  }
  async run(t, e) {
    const n = t.get(xfe),
      i = t.get(mr),
      {
        entry: r
      } = await WQe(n, e);
    if (r) return Ytu(r, i);
  }
});
var e9b = xt(7505, "Restore Contents");
Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.localHistory.restoreViaEditor",
      title: e9b,
      menu: {
        id: Nt.EditorTitle,
        group: "navigation",
        order: -10,
        when: Ih.Scheme.isEqualTo(HQe.SCHEMA)
      },
      icon: v3I
    });
  }
  async run(t, e) {
    const {
      associatedResource: n,
      location: i
    } = HQe.fromLocalHistoryFileSystem(e);
    return t9b(t, {
      uri: n,
      handle: _8(i)
    });
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.localHistory.restore",
      title: e9b,
      menu: {
        id: Nt.TimelineItemContext,
        group: "3_contents",
        order: 2,
        when: Amt
      }
    });
  }
  async run(t, e) {
    return t9b(t, e);
  }
});
var _3I = NW.registerSource("localHistoryRestore.source", D(7479, null));
async function t9b(t, e) {
  const n = t.get(Vr),
    i = t.get(ud),
    r = t.get(i5),
    s = t.get(xfe),
    o = t.get(mr),
    {
      entry: a
    } = await WQe(s, e);
  if (a) {
    const {
      confirmed: l
    } = await i.confirm({
      type: "warning",
      message: D(7480, null, Ta(a.workingCopy.resource)),
      detail: D(7481, null),
      primaryButton: D(7482, null)
    });
    if (!l) return;
    const c = r.getAll(a.workingCopy.resource);
    if (c) for (const u of c) u.isDirty() && (await u.revert({
      soft: !0
    }));
    try {
      await n.cloneFile(a.location, a.workingCopy.resource);
    } catch (u) {
      await i.error(D(7483, null, Ta(a.workingCopy.resource)), Gg(u));
      return;
    }
    if (c) for (const u of c) await u.revert({
      force: !0
    });
    await o.openEditor({
      resource: a.workingCopy.resource
    }), await s.addEntry({
      resource: a.workingCopy.resource,
      source: _3I
    }, Qs.None), await n9b(a, o);
  }
}
Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.localHistory.restoreViaPicker",
      title: xt(7506, "Find Entry to Restore"),
      f1: !0,
      category: Vtu,
      precondition: nJs
    });
  }
  async run(t) {
    const e = t.get(xfe),
      n = t.get(Pl),
      i = t.get(ld),
      r = t.get(Dh),
      s = t.get(Kp),
      o = t.get(mr),
      a = t.get(Vr),
      l = t.get(sr),
      c = t.get(hI),
      u = new Pt(),
      d = u.add(n.createQuickPick());
    let h = new Al();
    u.add(d.onDidHide(() => h.dispose(!0))), d.busy = !0, d.show();
    const p = new lZ(await e.getAll(h.token)),
      f = new lZ(xm(c.getHistory().map(({
        resource: k
      }) => k))),
      g = [];
    for (const k of f) p.has(k) && (g.push(k), p.delete(k));
    g.push(...[...p].sort((k, w) => k.fsPath < w.fsPath ? -1 : 1)), d.busy = !1, d.placeholder = D(7484, null), d.matchOnLabel = !0, d.matchOnDescription = !0, d.items = [...g].map(k => ({
      resource: k,
      label: _8(k),
      description: s.getUriLabel(Dc(k), {
        relative: !0
      }),
      iconClasses: gR(i, r, k)
    })), await sn.toPromise(d.onDidAccept), u.dispose();
    const _ = d.selectedItems.at(0)?.resource;
    if (!_) return;
    const b = new Pt(),
      y = b.add(n.createQuickPick());
    h = new Al(), b.add(y.onDidHide(() => h.dispose(!0))), y.busy = !0, y.show();
    const S = await e.getEntries(_, h.token);
    y.busy = !1, y.canAcceptInBackground = !0, y.placeholder = D(7485, null), y.matchOnLabel = !0, y.matchOnDescription = !0, y.items = Array.from(S).reverse().map(k => ({
      entry: k,
      label: `$(circle-outline) ${NW.getSourceLabel(k.source)}`,
      description: q$n(k.timestamp)
    })), b.add(y.onDidAccept(async k => {
      k.inBackground || b.dispose();
      const w = y.selectedItems.at(0);
      return w ? (await a.exists(w.entry.workingCopy.resource)) ? l.executeCommand(Sct, ...MQi(w.entry, w.entry.workingCopy.resource, {
        preserveFocus: k.inBackground
      })) : Ytu(w.entry, o, {
        preserveFocus: k.inBackground
      }) : void 0;
    }));
  }
}), Gi.appendMenuItem(Nt.TimelineTitle, {
  command: {
    id: "workbench.action.localHistory.restoreViaPicker",
    title: xt(7507, "Local History: Find Entry to Restore...")
  },
  group: "submenu",
  order: 1,
  when: nJs
}), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.localHistory.rename",
      title: xt(7508, "Rename"),
      menu: {
        id: Nt.TimelineItemContext,
        group: "5_edit",
        order: 1,
        when: Amt
      }
    });
  }
  async run(t, e) {
    const n = t.get(xfe),
      i = t.get(Pl),
      {
        entry: r
      } = await WQe(n, e);
    if (r) {
      const s = new Pt(),
        o = s.add(i.createInputBox());
      o.title = D(7486, null), o.ignoreFocusOut = !0, o.placeholder = D(7487, null), o.value = NW.getSourceLabel(r.source), o.show(), s.add(o.onDidAccept(() => {
        o.value && n.updateEntry(r, {
          source: o.value
        }, Qs.None), s.dispose();
      }));
    }
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.localHistory.delete",
      title: xt(7509, "Delete"),
      menu: {
        id: Nt.TimelineItemContext,
        group: "5_edit",
        order: 2,
        when: Amt
      }
    });
  }
  async run(t, e) {
    const n = t.get(xfe),
      i = t.get(mr),
      r = t.get(ud),
      {
        entry: s
      } = await WQe(n, e);
    if (s) {
      const {
        confirmed: o
      } = await r.confirm({
        type: "warning",
        message: D(7488, null, s.workingCopy.name, q$n(s.timestamp)),
        detail: D(7489, null),
        primaryButton: D(7490, null)
      });
      if (!o) return;
      await n.removeEntry(s, Qs.None), await n9b(s, i);
    }
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.localHistory.deleteAll",
      title: xt(7510, "Delete All"),
      f1: !0,
      category: Vtu,
      precondition: nJs
    });
  }
  async run(t) {
    const e = t.get(ud),
      n = t.get(xfe),
      {
        confirmed: i
      } = await e.confirm({
        type: "warning",
        message: D(7491, null),
        detail: D(7492, null),
        primaryButton: D(7493, null)
      });
    i && (await n.removeAll(Qs.None));
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.localHistory.create",
      title: xt(7511, "Create Entry"),
      f1: !0,
      category: Vtu,
      precondition: ft.and(nJs, X4)
    });
  }
  async run(t) {
    const e = t.get(xfe),
      n = t.get(Pl),
      i = t.get(mr),
      r = t.get(Kp),
      s = t.get(yd),
      o = $m.getOriginalUri(i.activeEditor, {
        supportSideBySide: Mm.PRIMARY
      });
    if (o?.scheme !== s.defaultUriScheme && o?.scheme !== Mt.vscodeUserData) return;
    const a = new Pt(),
      l = a.add(n.createInputBox());
    l.title = D(7494, null), l.ignoreFocusOut = !0, l.placeholder = D(7495, null, r.getUriBasenameLabel(o)), l.show(), a.add(l.onDidAccept(async () => {
      const c = l.value;
      a.dispose(), c && (await e.addEntry({
        resource: o,
        source: l.value
      }, Qs.None));
    }));
  }
});
async function Ytu(t, e, n) {
  const i = HQe.toLocalHistoryFileSystem({
    location: t.location,
    associatedResource: t.workingCopy.resource
  });
  await e.openEditor({
    resource: i,
    label: D(7496, null, t.workingCopy.name, NW.getSourceLabel(t.source), q$n(t.timestamp)),
    options: n
  });
}
async function n9b(t, e) {
  const n = HQe.toLocalHistoryFileSystem({
      location: t.location,
      associatedResource: t.workingCopy.resource
    }),
    i = e.findEditors(n, {
      supportSideBySide: Mm.ANY
    });
  await e.closeEditors(i, {
    preserveFocus: !0
  });
}
function MQi(t, e, n) {
  const i = HQe.toLocalHistoryFileSystem({
    location: t.location,
    associatedResource: t.workingCopy.resource
  });
  let r, s;
  if (st.isUri(e)) s = e, r = D(7497, null, t.workingCopy.name, NW.getSourceLabel(t.source), q$n(t.timestamp), t.workingCopy.name);else {
    const o = e;
    s = HQe.toLocalHistoryFileSystem({
      location: o.location,
      associatedResource: o.workingCopy.resource
    }), r = D(7498, null, t.workingCopy.name, NW.getSourceLabel(t.source), q$n(t.timestamp), o.workingCopy.name, NW.getSourceLabel(o.source), q$n(o.timestamp));
  }
  return [i, s, r, n ? [void 0, n] : void 0];
}
async function WQe(t, e) {
  const n = await t.getEntries(e.uri, Qs.None);
  let i, r;
  for (let s = 0; s < n.length; s++) {
    const o = n[s];
    if (o.id === e.handle) {
      i = o, r = n[s - 1];
      break;
    }
  }
  return {
    entry: i,
    previous: r
  };
}
var b3I = /\//g;
function q$n(t) {
  return `${X4b().format(t).replace(b3I, "-")}`;
}
sa(), E(), Lt(), qt(), Ve(), Sn(), sh(), $J(), fs(), ao(), cd(), ur(), Rk(), Yi(), wr(), Hqe();
var SNt = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this.timelineService = t, this.workingCopyHistoryService = e, this.pathService = n, this.fileService = i, this.environmentService = r, this.configurationService = s, this.contextService = o, this.id = "timeline.localHistory", this.label = D(7512, null), this.scheme = "*", this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.timelineProviderDisposable = this._register(new ei()), this.registerComponents(), this.registerListeners();
  }
  registerComponents() {
    this.updateTimelineRegistration(), this._register(this.fileService.registerProvider(HQe.SCHEMA, new HQe(this.fileService)));
  }
  updateTimelineRegistration() {
    this.configurationService.getValue(SNt.LOCAL_HISTORY_ENABLED_SETTINGS_KEY) ? this.timelineProviderDisposable.value = this.timelineService.registerTimelineProvider(this) : this.timelineProviderDisposable.clear();
  }
  registerListeners() {
    this._register(this.workingCopyHistoryService.onDidAddEntry(t => this.onDidChangeWorkingCopyHistoryEntry(t.entry))), this._register(this.workingCopyHistoryService.onDidChangeEntry(t => this.onDidChangeWorkingCopyHistoryEntry(t.entry))), this._register(this.workingCopyHistoryService.onDidReplaceEntry(t => this.onDidChangeWorkingCopyHistoryEntry(t.entry))), this._register(this.workingCopyHistoryService.onDidRemoveEntry(t => this.onDidChangeWorkingCopyHistoryEntry(t.entry))), this._register(this.workingCopyHistoryService.onDidRemoveEntries(() => this.onDidChangeWorkingCopyHistoryEntry(void 0))), this._register(this.workingCopyHistoryService.onDidMoveEntries(() => this.onDidChangeWorkingCopyHistoryEntry(void 0))), this._register(this.configurationService.onDidChangeConfiguration(t => {
      t.affectsConfiguration(SNt.LOCAL_HISTORY_ENABLED_SETTINGS_KEY) && this.updateTimelineRegistration();
    }));
  }
  onDidChangeWorkingCopyHistoryEntry(t) {
    this._onDidChange.fire({
      id: this.id,
      uri: t?.workingCopy.resource,
      reset: !0
    });
  }
  async provideTimeline(t, e, n) {
    const i = [];
    let r;
    if (t.scheme === HQe.SCHEMA ? r = HQe.fromLocalHistoryFileSystem(t).associatedResource : t.scheme === this.pathService.defaultUriScheme || t.scheme === Mt.vscodeUserData ? r = t : this.fileService.hasProvider(t) && (r = st.from({
      scheme: this.pathService.defaultUriScheme,
      authority: this.environmentService.remoteAuthority ?? w3k(this.contextService.getWorkspace()),
      path: t.path
    })), r) {
      const s = await this.workingCopyHistoryService.getEntries(r, n);
      for (const o of s) i.push(this.toTimelineItem(o));
    }
    return {
      source: this.id,
      items: i
    };
  }
  toTimelineItem(t) {
    return {
      handle: t.id,
      label: NW.getSourceLabel(t.source),
      tooltip: new zg(`$(history) ${X4b().format(t.timestamp)}

${NW.getSourceLabel(t.source)}${t.sourceDescription ? ` (${t.sourceDescription})` : ""}`, {
        supportThemeIcons: !0
      }),
      source: this.id,
      timestamp: t.timestamp,
      themeIcon: g3I,
      contextValue: Q4b,
      command: {
        id: Sct,
        title: Z4b.value,
        arguments: MQi(t, t.workingCopy.resource)
      }
    };
  }
};
SNt.ID = "workbench.contrib.localHistoryTimeline", SNt.LOCAL_HISTORY_ENABLED_SETTINGS_KEY = "workbench.localHistory.enabled", SNt = Ae([F(0, xUc), F(1, xfe), F(2, yd), F(3, Vr), F(4, cs), F(5, fi), F(6, kr)], SNt), Wo(SNt.ID, SNt, Ho.BlockRestore, {
  disableInGlass: !0
}), E(), Ve(), Lt(), ss(), Jf(), Vi(), kt(), To(), qx(), r5(), sa(), $o(), jM(), E(), vs(), Yi(), Sn(), Lt(), v_(), BO();
var y3I = Xa("workspace-trust-editor-label-icon", yt.shield, D(13520, null)),
  i9b = class ibu extends MA {
    constructor() {
      super(...arguments), this.resource = st.from({
        scheme: Mt.vscodeWorkspaceTrust,
        path: "workspaceTrustEditor"
      });
    }
    get capabilities() {
      return 10;
    }
    get typeId() {
      return ibu.ID;
    }
    matches(e) {
      return super.matches(e) || e instanceof ibu;
    }
    getName() {
      return D(13521, null);
    }
    getIcon() {
      return y3I;
    }
  };
i9b.ID = "workbench.input.workspaceTrust";
var S3I = i9b;
S3i(), E(), Lt(), Vi();
var iJs = {
    IsEnabled: new pn("isWorkspaceTrustEnabled", !1, D(11892, null)),
    IsTrusted: new pn("isWorkspaceTrusted", !1, D(11893, null))
  },
  k3I = "workbench.trust.manage";
E(), Ve(), fs(), Xi(), wr(), sa(), sh(), A2();
var DQi = class extends at {
  constructor(t, e, n, i) {
    super(), this.fileService = t, this.pathService = e, this.workspaceContextService = n, this.logService = i, this.provisionQueue = Promise.resolve(), this.scheduleProvision(), this._register(this.workspaceContextService.onDidChangeWorkbenchState(() => this.scheduleProvision())), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(() => this.scheduleProvision()));
  }
  scheduleProvision() {
    this.provisionQueue = this.provisionQueue.then(async () => {
      try {
        await this.provisionManagedWorkspacePaths();
      } catch (t) {
        this.logService.warn("[WorkspaceProjectProvisioningContribution] Failed to provision managed workspace paths", t);
      }
    });
  }
  async provisionManagedWorkspacePaths() {
    const t = this.workspaceContextService.getWorkspace(),
      e = await SX(t, this.pathService),
      n = [e, BZk(e)];
    for (const i of n) await this.fileService.createFolder(i);
  }
};
DQi.ID = "workbench.contrib.workspaceProjectProvisioning", DQi = Ae([F(0, Vr), F(1, yd), F(2, kr), F(3, Ni)], DQi), Wo(DQi.ID, DQi, Ho.BlockRestore);
var Xtu = class extends at {
  constructor(t, e, n) {
    super(), this._ctxWorkspaceTrustEnabled = iJs.IsEnabled.bindTo(t), this._ctxWorkspaceTrustEnabled.set(e.isWorkspaceTrustEnabled()), this._ctxWorkspaceTrustState = iJs.IsTrusted.bindTo(t), this._ctxWorkspaceTrustState.set(n.isWorkspaceTrusted()), this._register(n.onDidChangeTrust(i => this._ctxWorkspaceTrustState.set(i)));
  }
};
Xtu = Ae([F(0, Dr), F(1, vKt), F(2, NM)], Xtu), Ui.as(gf.Workbench).registerWorkbenchContribution(Xtu, 3);
var w3I = "workbench.trust.configure",
  r9b = xt(11767, "Workspaces");
Ht(class extends ln {
  constructor() {
    super({
      id: w3I,
      title: xt(11768, "Configure Workspace Trust Settings"),
      precondition: ft.and(iJs.IsEnabled, ft.equals(`config.${b3i}`, !0)),
      category: r9b,
      f1: !0
    });
  }
  run(t) {
    t.get(xy).openUserSettings({
      jsonEditor: !1,
      query: `@tag:${tUn}`
    });
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: k3I,
      title: xt(11769, "Manage Workspace Trust"),
      precondition: ft.and(iJs.IsEnabled, ft.equals(`config.${b3i}`, !0)),
      category: r9b,
      f1: !0
    });
  }
  run(t) {
    const e = t.get(mr),
      i = t.get(_n).createInstance(S3I);
    e.openEditor(i, {
      pinned: !0
    });
  }
}), Ui.as(_p.Configuration).registerConfiguration({
  ...Wcs,
  title: D(11751, null),
  properties: {
    [b3i]: {
      type: "boolean",
      default: !1,
      description: D(11752, null),
      tags: [tUn],
      scope: 1,
      policy: {
        name: "WorkspaceTrustEnabled",
        minimumVersion: "1.99",
        description: D(11753, null)
      }
    },
    [p2l]: {
      type: "string",
      default: "once",
      description: D(11754, null),
      tags: [tUn],
      scope: 1,
      enum: ["always", "once", "never"],
      enumDescriptions: [D(11755, null), D(11756, null), D(11757, null)]
    },
    [Aag]: {
      type: "string",
      default: "untilDismissed",
      description: D(11758, null),
      tags: [tUn],
      scope: 1,
      enum: ["always", "untilDismissed", "never"],
      enumDescriptions: [D(11759, null), D(11760, null), D(11761, null)]
    },
    [y3i]: {
      type: "string",
      default: "prompt",
      markdownDescription: D(11762, null, A1s),
      tags: [tUn],
      scope: 1,
      enum: ["prompt", "open", "newWindow"],
      enumDescriptions: [D(11763, null), D(11764, null), D(11765, null)]
    },
    [A1s]: {
      type: "boolean",
      default: !0,
      markdownDescription: D(11766, null, y3i),
      tags: [tUn],
      scope: 1
    }
  }
}), E(), Lt(), To(), sa(), wr(), Ve(), fs(), Gs(), Rr(), bd(), Gu(), er(), Hqe(), ss(), ug(), Vi(), fU();
var Qtu = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this.contextService = t, this.notificationService = e, this.fileService = n, this.quickInputService = i, this.hostService = r, this.storageService = s, this.findWorkspaces();
  }
  async findWorkspaces() {
    const t = this.contextService.getWorkspace().folders[0];
    if (!t || this.contextService.getWorkbenchState() !== 2 || xnl(this.contextService.getWorkspace())) return;
    const e = (await this.fileService.resolve(t.uri)).children?.map(n => n.name);
    if (Array.isArray(e)) {
      const n = e.filter(x9t);
      n.length > 0 && this.doHandleWorkspaceFiles(t.uri, n);
    }
  }
  doHandleWorkspaceFiles(t, e) {
    const n = {
      id: "workspaces.dontPromptToOpen",
      scope: Vte.WORKSPACE,
      isSecondary: !0
    };
    if (e.length === 1) {
      const i = e[0];
      this.notificationService.prompt(ii.Info, D(11894, null, i, "https://go.microsoft.com/fwlink/?linkid=2025315"), [{
        label: D(11895, null),
        run: () => this.hostService.openWindow([{
          workspaceUri: js(t, i)
        }])
      }], {
        neverShowAgain: n,
        priority: this.storageService.isNew(1) ? void 0 : $S.SILENT
      });
    } else e.length > 1 && this.notificationService.prompt(ii.Info, D(11896, null, "https://go.microsoft.com/fwlink/?linkid=2025315"), [{
      label: D(11897, null),
      run: () => {
        this.quickInputService.pick(e.map(i => ({
          label: i
        })), {
          placeHolder: D(11898, null)
        }).then(i => {
          i && this.hostService.openWindow([{
            workspaceUri: js(t, i.label)
          }]);
        });
      }
    }], {
      neverShowAgain: n,
      priority: this.storageService.isNew(1) ? void 0 : $S.SILENT
    });
  }
};
Qtu = Ae([F(0, kr), F(1, $r), F(2, Vr), F(3, Pl), F(4, Ec), F(5, yi)], Qtu), Ui.as(gf.Workbench).registerWorkbenchContribution(Qtu, 4), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.openWorkspaceFromEditor",
      title: xt(11900, "Open Workspace"),
      f1: !1,
      menu: {
        id: Nt.EditorContent,
        when: ft.and(Ih.Extension.isEqualTo(VOe), X4.isEqualTo(cDi), uCl.toNegated())
      }
    });
  }
  async run(t, e) {
    const n = t.get(Ec),
      i = t.get(kr),
      r = t.get($r);
    if (i.getWorkbenchState() === 3) {
      const s = i.getWorkspace().configuration;
      if (s && Xc(s, e)) {
        r.info(D(11899, null));
        return;
      }
    }
    return n.openWindow([{
      workspaceUri: e
    }]);
  }
}), E(), Vi(), sa(), ss(), E(), E(), Ve(), Lt(), Gu();
var Ztu = class extends at {
  constructor(t, e) {
    super(), this._table = t, this._quickInputService = e;
  }
  async show() {
    const t = [];
    this._table.getColumnLabels().forEach((r, s) => {
      r && t.push({
        label: r,
        index: s
      });
    });
    const e = await this._quickInputService.pick(t, {
      placeHolder: D(7472, null)
    });
    if (!e) return;
    const n = await this._quickInputService.input({
        placeHolder: D(7473, null),
        prompt: D(7474, null, e.label),
        validateInput: r => this._validateColumnResizeValue(r)
      }),
      i = n ? Number.parseInt(n) : void 0;
    i && this._table.resizeColumn(e.index, i);
  }
  async _validateColumnResizeValue(t) {
    const e = Number.parseInt(t);
    return t && !Number.isInteger(e) ? D(7475, null) : e < 0 || e > 100 ? D(7476, null) : null;
  }
};
Ztu = Ae([F(1, Pl)], Ztu), Zta(), kt(), g2(), ss(), Lt();
var C3I = class extends ln {
    constructor() {
      super({
        id: "list.resizeColumn",
        title: {
          value: D(7470, null),
          original: "Resize Column"
        },
        category: {
          value: D(7471, null),
          original: "List"
        },
        precondition: GI,
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(pp),
        n = t.get(_n),
        i = e.lastFocusedList;
      i instanceof oSt && (await n.createInstance(Ztu, i).show());
    }
  },
  NQi = class {
    constructor(t) {
      t.createKey("listSupportsTypeNavigation", !0), t.createKey("listSupportsKeyboardNavigation", !0);
    }
  };
NQi.ID = "workbench.contrib.listContext", NQi = Ae([F(0, Dr)], NQi), Wo(NQi.ID, NQi, Ho.BlockStartup), Ht(C3I), E(), p2(), ss(), Un(), sa(), E(), Ve(), Qc(), p2();
var Jtu = class extends at {
  constructor(t, e) {
    super(), this.accessibilitySignalService = e;
    const n = qv(this, e.onSoundEnabledChanged(Nb.onDebugBreak), () => e.isSoundEnabled(Nb.onDebugBreak));
    this._register(BI((i, r) => {
      if (!n.read(i)) return;
      const s = new Map();
      r.add(On(() => {
        s.forEach(o => o.dispose()), s.clear();
      })), r.add(t.onDidNewSession(o => s.set(o, this.handleSession(o)))), r.add(t.onDidEndSession(({
        session: o
      }) => {
        s.get(o)?.dispose(), s.delete(o);
      })), t.getModel().getSessions().forEach(o => s.set(o, this.handleSession(o)));
    }));
  }
  handleSession(t) {
    return t.onDidChangeState(e => {
      const n = t.getStoppedDetails();
      n && n.reason === "breakpoint" && this.accessibilitySignalService.playSignal(Nb.onDebugBreak);
    });
  }
};
Jtu = Ae([F(0, zzi), F(1, Fx)], Jtu), E(), vs(), na(), Lt(), Cy(), ss(), p2(), ur(), Gu(), jM(), Ve();
var s9b = class dgy extends ln {
  constructor() {
    super({
      id: dgy.ID,
      title: xt(4721, "Help: List Signal Sounds"),
      f1: !0,
      metadata: {
        description: D(4714, null)
      }
    });
  }
  async run(e) {
    const n = e.get(Fx),
      i = e.get(Pl),
      r = e.get(fi),
      s = e.get(Q1),
      o = e.get(xy),
      a = [Nb.save, Nb.format],
      l = Nb.allAccessibilitySignals.map((d, h) => ({
        label: a.includes(d) ? `${d.name} (${r.getValue(d.settingsKey + ".sound")})` : d.name,
        signal: d,
        buttons: a.includes(d) ? [{
          iconClass: ni.asClassName(yt.settingsGear),
          tooltip: D(4715, null),
          alwaysVisible: !0
        }] : []
      })).sort((d, h) => d.label.localeCompare(h.label)),
      c = new Pt(),
      u = c.add(i.createQuickPick());
    u.items = l, u.selectedItems = l.filter(d => n.isSoundEnabled(d.signal) || a.includes(d.signal) && r.getValue(d.signal.settingsKey + ".sound") !== "never"), c.add(u.onDidAccept(() => {
      const d = u.selectedItems.map(p => p.signal),
        h = u.items.map(p => p.signal).filter(p => !d.includes(p));
      for (const p of d) {
        let {
          sound: f,
          announcement: g
        } = r.getValue(p.settingsKey);
        f = a.includes(p) ? "userGesture" : s.isScreenReaderOptimized() ? "auto" : "on", g ? r.updateValue(p.settingsKey, {
          sound: f,
          announcement: g
        }) : r.updateValue(p.settingsKey, {
          sound: f
        });
      }
      for (const p of h) {
        const f = r.getValue(p.settingsKey + ".announcement"),
          g = o9b(a.includes(p), s.isScreenReaderOptimized()),
          _ = f ? {
            sound: g,
            announcement: f
          } : {
            sound: g
          };
        r.updateValue(p.settingsKey, _);
      }
      u.hide();
    })), c.add(u.onDidTriggerItemButton(d => {
      o.openUserSettings({
        jsonEditor: !0,
        revealSetting: {
          key: d.item.signal.settingsKey,
          edit: !0
        }
      });
    })), c.add(u.onDidChangeActive(() => {
      n.playSound(u.activeItems[0].signal.sound.getSound(!0), !0, sbn);
    })), c.add(u.onDidHide(() => c.dispose())), u.placeholder = D(4716, null), u.canSelectMany = !0, await u.show();
  }
};
s9b.ID = "signals.sounds.help";
var T3I = s9b;
function o9b(t, e) {
  return e ? t ? "never" : "off" : t ? "never" : "auto";
}